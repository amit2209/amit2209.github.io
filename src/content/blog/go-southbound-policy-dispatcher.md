---
title: "Per-Switch Order, Global Limit: A Concurrent Southbound Policy Dispatcher in Go"
description: "Build an SDN southbound policy dispatcher step by step: per-switch FIFO queues, a ready list and inFlight map that keep one drainer per switch, a bounded worker pool, retries with backoff, and a shutdown that drains queued work."
pubDate: 2026-12-24
category: golang
tags: [concurrency, worker-pool, ordering, graceful-shutdown, sdn, design]
draft: false
heroImage: /images/blog/go-southbound-policy-dispatcher/header.jpg
heroImageAlt: "Header illustration for Per-Switch Order, Global Limit: A Concurrent Southbound Policy Dispatcher in Go"
---

*Golang Niche Findings · For engineers, senior engineers, and leads · About a 12-minute read*

## The problem, in one picture

An SDN controller decides policy: which VLAN a port belongs to, which ACL rules a switch applies, which security group tag a flow carries. Those decisions have to reach the switches, over a southbound protocol such as gNMI or NETCONF. The piece that sends them is the **southbound policy dispatcher**.

It sounds like a queue with workers. It is, until you read the constraints together:

1. **Global bound.** At most `maxWorkers` rules may be in flight across the whole system, so we don't overwhelm sockets or CPU.
2. **Per-switch order.** Rules for different switches may run in parallel, but rules for the *same* switch must be pushed strictly in the order they were submitted. Switches have TCAM and config locks, and applying "remove rule X" before "add rule X" leaves the wrong state.
3. **Retries.** A failed push is retried up to `maxRetries` times with a short backoff, unless the context is canceled.
4. **Lifecycle.** Producers submit without blocking, consumers read outcomes from a channel, and shutdown stops new submissions, finishes queued work, and closes the results channel.

Each constraint is easy on its own. The design work is holding all of them at once.

![Overall flow: producers submit rules to the dispatcher, workers push them through a driver to access switches, and results flow back to a consumer](/images/blog/go-southbound-policy-dispatcher/diagram-dispatcher-flow.png)

*Figure 1: producers submit rules, the dispatcher orders and bounds the work, workers push through the driver, and outcomes come back on `Results()`.*

## The data model

The types are small, and they set the boundaries of the design:

```go
type PolicyRule struct {
	RuleID        string
	SwitchID      string
	Action        string
	MatchCriteria string
	Priority      int
}

type SouthboundDriver interface {
	PushRule(ctx context.Context, rule PolicyRule) error
}

type PushResult struct {
	RuleID   string
	SwitchID string
	Success  bool
	Err      error
	Attempts int
}
```

`SouthboundDriver` is the seam that matters. The dispatcher never knows whether it is talking gNMI, NETCONF, or a fake in a test. That is what let me test ordering, the concurrency bound, retries, and shutdown with a fake driver that records every call. `SwitchID` is the ordering key: it decides which rules must be serialized and which may run in parallel.

## Step 1: one goroutine per rule

The shortest version starts a goroutine for every submitted rule:

```go
func Submit(rule PolicyRule) {
	go driver.PushRule(ctx, rule) // fast to write, impossible to control
}
```

It breaks two requirements at once. Nothing limits how many pushes run, so a burst of a thousand rules becomes a thousand concurrent network calls. And nothing orders them: if A1 and A2 are both destined for switch A, A2 can reach the switch first, because the Go scheduler decides who runs when.

## Step 2: one global queue with a worker pool

The usual fix is a bounded worker pool: one channel, and `maxWorkers` goroutines reading from it.

```go
func worker(jobs <-chan PolicyRule) {
	for rule := range jobs {
		driver.PushRule(ctx, rule)
	}
}
```

The bound is now exact: at most `maxWorkers` pushes run at once. But order is still lost. If A1 and A2 sit next to each other in the queue, two workers can pick them up and push them to switch A at the same time.

You could fix order by running a single worker. Then everything is FIFO, but nothing runs in parallel, and one slow switch holds up every other switch behind it. You could fix it by giving each switch its own worker. Then order holds and switches run in parallel, but the number of concurrent pushes grows with the number of switches, which breaks the global bound.

So the two constraints pull in opposite directions: **ordering wants one worker per switch, and the bound wants a fixed number of workers for everyone.**

![Three designs compared: one goroutine per rule, one global FIFO queue, and per-switch queues with a ready list](/images/blog/go-southbound-policy-dispatcher/diagram-naive-vs-design.png)

*Figure 2: the same rules under three designs. Only per-switch queues with a shared worker pool keep order and the bound together.*

## Step 3: a queue per switch

The way out is to separate *where work waits* from *who does the work*.

Work waits in one FIFO queue per switch. Workers are a fixed pool of `maxWorkers` goroutines, shared by all switches. A worker does not pick a *rule*. It picks a *switch*, and then works through that switch's queue from front to back.

That gives us ordering inside a switch and parallelism across switches. It leaves one question: what stops two workers from picking the same switch?

## Step 4: the ready list and inFlight

The answer is two small pieces of state next to the queues:

```go
	queues   map[string][]PolicyRule // per-switch FIFO
	ready    []string                // switches with queued work, not being drained
	inFlight map[string]bool         // switches currently being drained by a worker
```

The rule that ties them together is an invariant: **a switch is never in `ready` and `inFlight` at the same time, and never in `ready` twice.** As long as that holds, at most one worker can be draining a switch, because a worker only ever gets a switch by taking it off `ready`.

![Internal state of the dispatcher: per-switch queues, the ready list, the inFlight map, the invariant, and the steps Submit takes](/images/blog/go-southbound-policy-dispatcher/diagram-dispatcher-state.png)

*Figure 3: the three pieces of state. sw-A and sw-B are being drained, so they are in `inFlight`. sw-C and sw-D have work but no drainer, so they wait in `ready`.*

Here is how `Submit` keeps the invariant:

```go
func (d *Dispatcher) Submit(rule PolicyRule) error {
	d.mu.Lock()
	if d.closed {
		d.mu.Unlock()
		return ErrShuttingDown
	}
	d.queues[rule.SwitchID] = append(d.queues[rule.SwitchID], rule)

	// If this switch has work and is not currently being drained, add it
	// to the ready list so a worker picks it up.
	if !d.inFlight[rule.SwitchID] {
		d.addReadyLocked(rule.SwitchID)
	}
	d.mu.Unlock()

	d.poke() // wake a worker to process the rule
	return nil
}
```

If the switch is already being drained, `Submit` only appends. The worker that owns the switch will reach the new rule when it gets there, so nothing needs to be signaled for ordering. If the switch is idle, it goes on `ready`, and `addReadyLocked` scans the list so the same switch is never listed twice.

Two design notes for reviewers:

- **`Submit` never waits for a worker or a switch.** It takes the mutex, appends, maybe updates `ready`, and returns. Producers stay fast no matter how slow the switches are.
- **The mutex protects only in-memory state.** No network call happens while it is held.

![Animation of rules arriving for four switches, queued per switch, picked up by two workers, and delivered in FIFO order per switch](/images/blog/go-southbound-policy-dispatcher/dispatcher-flow.gif)

*Figure 4: rules for sw-A, sw-B, sw-C, and sw-D arrive and line up in their own queues. Two workers take ready switches and drain them front to back. sw-C and sw-D wait in `ready` while both workers are busy, the "pushes in flight" counter never goes above 2, and C1 fails once and is retried before C2 is pushed.*

## Step 5: the worker loop

A worker repeats two steps: get a ready switch, then drain it.

```go
func (d *Dispatcher) worker(ctx context.Context) {
	defer d.wg.Done()

	for {
		sw, ok := d.nextSwitch(ctx)
		if !ok {
			return // context done or dispatcher closed with no work
		}
		d.drainSwitch(ctx, sw)
	}
}
```

`nextSwitch` is where a worker waits when there is nothing to do:

```go
		if len(d.ready) > 0 {
			sw := d.ready[0]
			d.ready = d.ready[1:]
			d.inFlight[sw] = true // mark the switch as being drained
			d.mu.Unlock()
			return sw, true
		}
		// No ready work. If closed and queue empty, exit.
		if d.closed && len(d.queues) == 0 {
			d.mu.Unlock()
			return "", false
		}
		d.mu.Unlock()

		// Wait for wake or ctx cancel.
		select {
		case <-ctx.Done():
			return "", false
		case <-d.wake:
			// loop and re-check
		}
```

Taking a switch off `ready` and marking it `inFlight` happens under the same lock, so no other worker can see it as available in between.

The `wake` channel is a doorbell with room for one signal, the same pattern as the pump in [the pub/sub post](/blog/go-pubsub-ring-buffer/). `poke` never blocks: if the doorbell is already rung, ringing it again does nothing. That is safe for new work, because a worker always checks `ready` before it sleeps, and a worker that finishes a switch loops back and checks again. I tested this with 3,000 runs of four producers submitting at once to two workers, and no submitted rule was ever left waiting.

`drainSwitch` is the FIFO part:

```go
		rule := q[0]
		d.queues[sw] = q[1:]

		res := d.pushWithRetry(ctx, rule)
		d.emit(ctx, res)
```

The rule is removed from the queue under the lock, and the push happens outside it. The worker keeps the switch until its queue is empty, and only then clears `inFlight`. That is what keeps a switch's rules in order even when retries make one rule take longer.

**What I measured.** With 3 workers, 5 switches, and 6 rules per switch submitted from 5 concurrent producers, every switch received its rules in submission order, and the highest number of concurrent `PushRule` calls was exactly 3.

## Step 6: retries with backoff and cancellation

```go
	for attempt := 1; attempt <= 1+d.maxRetries; attempt++ {
		if ctx.Err() != nil {
			return PushResult{..., Success: false, Err: ctx.Err(), Attempts: attempt - 1}
		}
		err := d.driver.PushRule(ctx, rule)
		if err == nil {
			return PushResult{..., Success: true, Attempts: attempt}
		}
		lastErr = err
		if attempt <= d.maxRetries {
			delay := d.retryDelay * time.Duration(attempt)
			select {
			case <-ctx.Done():
				return PushResult{..., Success: false, Err: ctx.Err(), Attempts: attempt}
			case <-time.After(delay):
			}
		}
	}
```

A rule gets one try plus `maxRetries` retries. The backoff grows with the attempt number (linear, despite the "exponential-ish" comment), and the wait itself can be cut short by cancellation.

Retries happen *inside* the drain of one switch, so a rule that is being retried still holds its switch. Later rules for that switch wait behind it. That is the price of ordering: a switch with a failing rule is slow for its own later rules, but other switches keep moving on other workers.

In a test with `maxRetries = 2`, a rule that failed twice and then succeeded came back with `Success=true, Attempts=3`, and a rule that always failed came back with `Success=false, Attempts=3` and the driver's error.

One thing to know before relying on retries: the dispatcher retries *every* error. A driver that returns "invalid rule" will be retried just like a timeout. If some errors are permanent, the driver or a wrapper should classify them.

## Step 7: results

Each finished rule becomes a `PushResult` on a buffered channel, exposed read-only:

```go
func (d *Dispatcher) emit(ctx context.Context, res PushResult) {
	select {
	case d.results <- res:
	case <-ctx.Done():
		// On cancellation, drop the result. Caller gets partial results.
	}
}
```

The buffer holds `maxWorkers*2` results. If the consumer keeps up, `emit` never waits. If it does not, workers block in `emit`, which is backpressure: the dispatcher slows down instead of growing memory.

The tradeoff is worth stating plainly. A results consumer that stops reading can stall the whole dispatcher, and because a blocked worker still owns its switch, that switch stops too. Whoever owns the dispatcher must also own a reader of `Results()`. In a test where nobody read results, only 5 of 20 rules were pushed with 2 workers, and the rest waited behind the full results buffer.

## Step 8: shutdown and draining

```go
func (d *Dispatcher) Shutdown(ctx context.Context) error {
	d.mu.Lock()
	if d.closed {
		d.mu.Unlock()
		return nil
	}
	d.closed = true
	d.mu.Unlock()

	d.poke()

	select {
	case <-d.done:
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}
```

The intent is right: mark the dispatcher closed so `Submit` returns `ErrShuttingDown`, wake idle workers so they notice, let them finish what is queued, and wait until the closer goroutine closes `done` and `Results()`. Draining happens because a worker exits only when `closed` is set *and* `queues` is empty.

In my tests, the draining part worked: all 20 queued rules were pushed and all 20 results were delivered, and a `Submit` after `Shutdown` returned `dispatcher shutting down`. The waiting part did not. That brings us to the caveats.

## Caveats found by running the code

I compiled the code unchanged, ran it under the race detector with a fake driver, and wrote targeted tests for each point below. The race detector reported no data races.

**1. `Shutdown` can hang when there is more than one worker.** This is the one to fix before production. `Shutdown` rings the doorbell once, but the doorbell holds one signal, and it wakes one worker. A worker that exits because the dispatcher is closed does not ring the doorbell for the others. So with `maxWorkers = 1`, `Shutdown` returned `nil` every time. With 2, 3, or 4 workers, it returned `context deadline exceeded` even after all work was done and all results were delivered, and `Results()` never closed. In a stress run of 40 rounds with 4 workers, `Shutdown` timed out in all 40. The workers are not stuck on work; they are asleep, waiting for a wake-up that never comes. The usual fix is to wake everyone: close a broadcast channel when closing, or use `sync.Cond`. As a workaround, canceling the context passed to `Start` releases the sleeping workers, and in my test `Results()` closed afterwards.

**2. `Shutdown` after a timed-out `Shutdown` returns `nil`.** The second call sees `closed` already set and returns success without checking whether the workers have actually stopped.

**3. If `Start` was never called, `Shutdown` waits until its context expires.** `done` is closed only by the closer goroutine, which `Start` launches. Confirmed: `Shutdown` returned `context deadline exceeded`.

**4. `Shutdown` does not cancel in-flight pushes.** Its context only limits how long it waits. A driver call that ignores its own context, or hangs, keeps the worker busy, and `Shutdown` returns the deadline error. The fix belongs in the driver: honor `ctx`.

**5. Canceling the `Start` context stops the dispatcher but does not close it.** Workers exit, and `Results()` closes. But `closed` stays false, so later calls to `Submit` still return `nil` and queue rules that nobody will push. Also, the comment in `drainSwitch` says remaining rules are left queued, but in practice they are not: when a drain stops, it puts the switch back on `ready`, and `nextSwitch` hands out ready switches before it checks for cancellation. The remaining rules are popped one by one and reported as failed with `context canceled` and `Attempts: 0`, without calling the driver. Some of those results are then dropped, because `emit` may pick the canceled context over sending. In one deterministic run, 4 rules were submitted, 2 results were delivered, and nothing was left in the queue.

**6. `ErrQueueFull` is declared but never returned, and the queues have no limit.** `Submit` accepted 100,000 rules while no worker was running. For a controller that can receive bursts, consider a bound per switch or in total, and decide whether a full queue should reject or block.

**7. Smaller points.** `Submit` takes no context, so a producer cannot wait for space or give up. `Priority` is stored but never used; ordering is purely by arrival. `retryDelay` is fixed at 50 ms inside `NewDispatcher`. And `addReadyLocked` scans the ready list, which is fine for modest numbers of switches but linear in the number of ready switches.

None of these change the core design. The per-switch queues, the ready list, and `inFlight` do what they are meant to do. The gaps are in the lifecycle edges, which is where concurrent code usually hides its bugs.

## What a lead should take from this

- **Separate where work waits from who does the work.** Per-key queues plus a shared pool is a general pattern for "parallel across keys, ordered within a key".
- **Write down the invariant.** "A switch is never in ready and inFlight at once" is the sentence that makes the ordering guarantee reviewable.
- **Wake-ups are part of the design.** A one-slot doorbell is elegant for new work, but shutdown needs every waiter to hear that it is time to leave.
- **Test the lifecycle, not just the happy path.** Ordering and the bound passed easily. The failures showed up in shutdown, cancellation, and slow consumers.

---

*Part of a series on designing small backend systems in Go from first principles.*
