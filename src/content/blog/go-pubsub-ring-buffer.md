---
title: "One Slow Consumer Shouldn't Freeze Everyone: Building a Pub/Sub Bus in Go, Part 1"
description: "A step-by-step walk from a five-line pub/sub loop to a ring buffer and a per-subscriber pump, so one slow consumer can never block the publisher or starve the others."
pubDate: 2026-12-21
category: golang
tags: [concurrency, channels, pub-sub, ring-buffer, design, staff-engineering]
draft: false
heroImage: /images/blog/go-pubsub-ring-buffer/header.jpg
heroImageAlt: "Header illustration for One Slow Consumer Shouldn't Freeze Everyone: Building a Pub/Sub Bus in Go, Part 1"
---

*Part 1 of 2 · For senior and lead engineers moving toward staff · About a 9-minute read*

## The problem, in one picture

Imagine a backend service that reports what just changed: a user logged in, a device went offline, a setting was updated. Three other parts of the same program want to hear about every change:

- a **metrics counter**, which is fast,
- an **audit writer**, which saves each event to a database and is sometimes slow,
- a **network pusher**, which sends updates to other machines and sometimes hangs completely.

This is **pub/sub**: one publisher produces events, and many subscribers each get a copy.

Now the network pusher hangs. What should happen? Ideally, nothing anyone else notices. The publisher keeps going, and the metrics counter and audit writer keep getting events.

The whole design comes down to one sentence: **one slow consumer must never block the publisher, and must never starve the others.**

Let's get there one small step at a time, starting with the simplest code we could write.

## Step 1: the obvious code, and how it breaks

The simplest version gives each subscriber a channel and sends every event to each one:

```go
func publish(subs []chan Event, ev Event) {
	for _, ch := range subs {
		ch <- ev // waits until this subscriber receives
	}
}
```

A send on a channel waits until someone receives. So if the network pusher stops receiving, the send to its channel waits. The publisher is now stuck, and every subscriber after the pusher in the list gets nothing.

One hung consumer has frozen the whole service. That is exactly what we promised would never happen.

## Step 2: don't wait, drop

If waiting is the problem, let's not wait. Go gives us a non-blocking send:

```go
select {
case ch <- ev: // delivered
default:       // subscriber's buffer is full: drop this event
}
```

Now the publisher never waits. If a subscriber can't keep up, its buffer fills and new events for that subscriber are thrown away. The others are unaffected.

Throwing away the *new* event when the buffer is full is called **DropNewest**. For metrics and audit logs, that's often fine: you lose some events, but you keep the ones you already had, in order.

But think about the network pusher. It sends *state*, like "device X is offline". If it falls behind, the most useful event is the newest one, because it tells the pusher what is true *right now*. Old events are the ones worth throwing away. That policy is called **DropOldest**: when the buffer is full, remove the oldest event to make room for the new one.

So can a Go channel do DropOldest? Not cleanly. A channel only lets you take items from the front by receiving them. To drop the oldest, you would receive it and then send the new one. Between those two steps, the subscriber might receive an event, or another publisher might send one. You could drop the wrong event, or your send could block because the slot you freed is already taken again. A channel is great for handing things over, but it isn't a queue you can edit.

We need a small queue of our own.

## Step 3: the ring buffer

A **ring buffer** is an array of fixed size that we treat like a circle. We keep two bookmarks:

- **head**: where the next event will be read from (the oldest event),
- **tail**: where the next event will be written.

When a bookmark reaches the end of the array, it wraps around to the start. Nothing ever moves in memory. Only the bookmarks move. We also keep a count of how many slots are in use, so we can tell "full" from "empty".

Here is a 3-slot buffer that is full: `[#1, #2, #3]`. Now `#4` arrives.

![DropOldest versus DropNewest in a full 3-slot ring buffer](/images/blog/go-pubsub-ring-buffer/ring-drop-policies.png)

*Figure: the same full ring and the same arriving event, `#4`. DropOldest keeps the newest events, DropNewest keeps the oldest.*

Same buffer, same moment, two different choices. The subscriber decides which one it wants when it subscribes.

```go
func (r *ringBuffer) push(e Event) bool {
	if r.full() {
		if r.policy == DropOldest {
			r.buf[r.head] = Event{} // clear the old event
			r.head = (r.head + 1) % len(r.buf)
			r.count--
			r.dropped++
		} else { // DropNewest: throw the incoming event away
			r.dropped++
			return false
		}
	}
	r.buf[r.tail] = e
	r.tail = (r.tail + 1) % len(r.buf)
	r.count++
	return true
}

func (r *ringBuffer) pop() (Event, bool) {
	if r.empty() {
		return Event{}, false
	}
	e := r.buf[r.head]
	r.buf[r.head] = Event{} // clear the popped slot
	r.head = (r.head + 1) % len(r.buf)
	r.count--
	return e, true
}
```

You may have noticed a line that looks unnecessary: `r.buf[r.head] = Event{}`. If we just move `head` forward, does Go's garbage collector free the old payload?

No. Each `Event` holds a `Payload []byte`, and a slice is a pointer to bytes on the heap. The ring's array still holds that pointer after the event is "removed", so the garbage collector still sees the payload as in use. A subscriber that goes quiet after a burst can hold on to all of that memory. Writing the zero value into the slot drops the pointer, and the memory can be freed.

![Animation: packets flowing from the publisher through the bus to a fast subscriber and a stalled slow subscriber](/images/blog/go-pubsub-ring-buffer/pubsub-packets-flow.gif)

*Figure: the publisher sends events at a steady pace. The fast subscriber (metrics) takes each event right away. The slow subscriber (network pusher) is stalled, so its 3-slot ring fills, and each new event pushes the oldest one out (DropOldest). The publisher and the fast subscriber never slow down.*

## Step 4: who moves events from the ring to the consumer?

The ring stores events, but the consumer wants to read them from a channel, the usual Go way. Something has to carry events from one to the other.

If the publisher did that carrying, it would have to wait for the consumer again, and we're back to Step 1.

So we give each subscriber its own small goroutine, called the **pump**. The publisher only puts the event into that subscriber's ring and moves on. The pump takes events out of the ring and sends them to the consumer's channel. If the consumer is slow, only its own pump waits. The publisher never does.

## Step 5: how does the pump know there is work?

The pump shouldn't spin in a loop checking the ring, because that wastes CPU. It should sleep until there is something to do.

So each subscriber gets a **doorbell**: a channel called `notify` with room for one signal. After putting an event in the ring, the publisher rings the doorbell. The sleeping pump wakes up, empties the ring, and goes back to sleep.

```go
func (s *subscriber) offer(e Event) bool {
	s.mu.Lock()
	stored := s.rb.push(e)
	s.mu.Unlock()
	if stored {
		s.poke() // ring the doorbell, never blocks
	}
	return stored
}

func (s *subscriber) poke() {
	select {
	case s.notify <- struct{}{}:
	default: // doorbell already rung: nothing to do
	}
}

func (s *subscriber) pump() {
	defer close(s.done)
	defer close(s.ch) // only the pump closes ch

	for {
		select {
		case <-s.stopCh:
			return
		case <-s.notify:
		}
		if !s.drain() {
			return
		}
	}
}

func (s *subscriber) drain() bool {
	for {
		select {
		case <-s.stopCh:
			return false
		default:
		}

		s.mu.Lock()
		e, ok := s.rb.pop()
		s.mu.Unlock() // unlock BEFORE sending to the consumer

		if !ok {
			return true // ring is empty
		}
		select {
		case s.ch <- e:
		case <-s.stopCh:
			return false
		}
	}
}
```

![Sequence diagram of the four-step handoff: push event, ring doorbell, pop event, deliver](/images/blog/go-pubsub-ring-buffer/handoff-sequence.png)

*Figure: the four-step handoff. The publisher is done after step 2.*

Why is one slot enough for the doorbell? Because the doorbell doesn't carry events. It only says "there is work". If it has already been rung and nobody has answered yet, ringing it again adds nothing: when the pump wakes, it empties the whole ring anyway. And because the ring remembers the signal until the pump reads it, a doorbell rung just before the pump goes to sleep is never lost.

Look at the comment `// unlock BEFORE sending to the consumer`. Sending to the consumer can wait. If the pump held the lock while waiting, the publisher's `offer` would wait for that lock too, and we'd be back to the slow consumer blocking the publisher. **Never hold a lock while waiting on someone else.**

## Step 6: what if the consumer leaves?

Subscribers come and go. A subscriber calls `cancel()` when it no longer wants events. That should stop its pump and close its channel, without hanging or crashing.

Here is the trap. A consumer often reads like this:

```go
for ev := range ch {
	if finished(ev) {
		cancel() // called from inside its own loop
		return
	}
}
```

While the consumer is inside `cancel()`, it is not receiving from `ch`. If the pump is in the middle of sending an event, nobody will take it. And if `cancel()` waits for the pump to finish, both sides wait forever.

The fix is a **stop signal**, `stopCh`. Cancelling closes it. Every place the pump can wait, it also listens for `stopCh`:

```go
select {
case s.ch <- e:   // consumer took the event
case <-s.stopCh:  // cancelled: stop waiting
	return false
}
```

Closing a channel wakes everyone waiting on it, so the pump always gets unstuck.

Two more details make shutdown safe:

- **Only the pump closes `ch`.** If `cancel()` closed it while the pump was still sending, the send would panic. One owner means no double close and no send on a closed channel.
- **The pump closes `done` when it exits.** `cancel()` waits on `done`, so when `cancel()` returns, the pump goroutine is really gone. No leaked goroutines.

`stopCh` is closed through `sync.Once`, so calling `cancel()` twice, even from two goroutines, is safe.

## Step 7: putting it together in the Bus

The **Bus** is just a directory: for each topic, it remembers which subscribers are listening.

```go
func (b *Bus) Publish(topic string, payload []byte) {
	b.mu.Lock()
	if b.closed {
		b.mu.Unlock()
		return
	}
	var snapshot []*subscriber
	if subs := b.subsByTopic[topic]; len(subs) > 0 {
		snapshot = make([]*subscriber, 0, len(subs))
		for sub := range subs {
			snapshot = append(snapshot, sub)
		}
	}
	b.mu.Unlock()

	ev := Event{Topic: topic, Payload: payload}
	for _, sub := range snapshot {
		sub.offer(ev) // each subscriber decides: store or drop
	}
}
```

`Publish` holds the bus lock only long enough to copy the list of subscribers. Then it lets go and calls `offer` on each one. Since `offer` never waits for a consumer, publishing stays fast no matter how slow any subscriber is.

The animation in Step 3 shows this split in motion: the slow subscriber drops events inside its own ring, while the publisher and the fast subscriber carry on.

`Subscribe` adds a subscriber to the directory and starts its pump. `cancel` removes it and stops the pump. `Close` does the same for everyone, and later calls to `Publish` quietly do nothing.

## Three staff-level gotchas

**1. Everyone shares the same payload bytes.** Copying an `Event` copies the slice header, not the bytes. So the publisher and every subscriber point at the same `Payload` memory. If the publisher reuses its buffer, or one consumer changes the bytes, everyone else sees the change. Either copy the payload once per publish, or document clearly that payloads must never be changed after publishing.

**2. Bad settings should fail loudly.** The code quietly turns a buffer size of zero or less into 1000, and treats an unknown drop policy as DropNewest. The subscriber then runs with settings nobody chose. Return an error from `Subscribe`, or panic on clearly wrong input, so the mistake shows up immediately.

**3. Don't lose drop counts when a subscriber leaves.** Drops are on purpose, so drop counts are how operators learn a consumer is falling behind. Today a cancelled subscriber disappears from `Stats` and takes its count with it. Keep running totals per topic, or save a subscriber's final numbers when it cancels.

## Up next: the dispatcher (Part 2)

The ring and the pump keep slow consumers from hurting anyone else. The next part looks at how the bus decides who gets what, and in which order:

1. Two goroutines publish to the same topic at almost the same time. Can a subscriber see the later event first?
2. Every topic shares one bus lock. How could different topics publish in parallel without breaking order within a topic?
3. Each `Publish` copies the subscriber list into a new slice. Can it read that list without allocating?

---

*Part of a series on designing small backend systems in Go from first principles, for engineers growing from senior and lead roles toward staff.*
