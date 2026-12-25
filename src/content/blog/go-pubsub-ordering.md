---
title: "Did the Later Update Arrive First? Ordering in a Go Pub/Sub Bus, Part 2"
description: "The pub/sub follow-up on ordering: why the bus lock does not decide the order a subscriber sees, how two subscribers of one topic can disagree, how per-topic locks keep order while topics run in parallel, and how to read the subscriber list without allocating."
pubDate: 2026-12-25
category: golang
tags: [concurrency, pub-sub, ordering, mutex, allocations, design]
draft: false
heroImage: /images/blog/go-pubsub-ordering/header.jpg
heroImageAlt: "Header illustration for Did the Later Update Arrive First? Ordering in a Go Pub/Sub Bus, Part 2"
---

*Golang Niche Findings · Pub/Sub Part 2: Ordering · For engineers, senior engineers, and leads · About a 10-minute read*

In [Part 1](/blog/go-pubsub-ring-buffer/) we built a pub/sub bus where one slow consumer can never block the publisher or starve the others. Each subscriber got its own ring buffer and its own pump, and `Publish` never waits for anyone.

That post ended with three questions about order:

1. Two goroutines publish to the same topic at almost the same time. Can a subscriber see the later event first?
2. Every topic shares one bus lock. How could different topics publish in parallel without breaking order within a topic?
3. Each `Publish` copies the subscriber list into a new slice. Can it read that list without allocating?

This post answers them in that order, one small step at a time. I rebuilt the Part 1 bus from the code in that post, ran it under Go's race detector, and every claim below comes from those runs.

## A small story: offline, then online

A device sends two status updates, one right after the other:

- first, **#1: "offline"**
- then, **#2: "online"**

Two different goroutines in our service publish these updates to the topic `device`. A dashboard subscribes to that topic and shows the latest status it received.

If the dashboard sees #1 and then #2, it ends on "online". Correct.

If it sees #2 and then #1, it ends on "offline". The device is online, but the dashboard says offline, and it will keep saying that until the next update arrives.

So the question is simple: **can the later update reach the subscriber first?**

## What "later" means here

Before we answer, we need to agree on what "later" means. If two goroutines call `Publish` at almost the same moment, the wall clock does not give a clean answer about who called first.

The bus has its own answer. It gives every event a number, `Seq`, counted per topic. The number is handed out under the bus lock, so two publishes can never get the same number, and the one that takes the lock first gets the smaller number. (Part 1 did not show this counter in its code excerpts. It is part of the bus design: consumers use gaps in `Seq` to notice dropped events.)

So in this post, **"#1 is earlier" means "#1 got the smaller `Seq`"**. The question becomes: can a subscriber receive `Seq` 2 before `Seq` 1?

## Step 1: where does `Publish` let go of the lock?

Here is `Publish` from Part 1, with the `Seq` stamp included:

```go
func (b *Bus) Publish(topic string, payload []byte) {
	b.mu.Lock()
	if b.closed {
		b.mu.Unlock()
		return
	}
	b.seqByTopic[topic]++
	seq := b.seqByTopic[topic]
	var snapshot []*subscriber
	if subs := b.subsByTopic[topic]; len(subs) > 0 {
		snapshot = make([]*subscriber, 0, len(subs))
		for sub := range subs {
			snapshot = append(snapshot, sub)
		}
	}
	b.mu.Unlock() // the lock ends here...

	ev := Event{Topic: topic, Seq: seq, Payload: payload}
	for _, sub := range snapshot {
		sub.offer(ev) // ...but the event is stored in each ring here
	}
}
```

Look at the two comments. The lock decides the `Seq`. But the event is placed into each subscriber's ring *after* the lock is released.

Between those two moments, the publisher is holding a numbered event and has not delivered it yet. Another publisher can take the lock, get the next number, and deliver *its* event first.

The ring does not fix this. The ring is FIFO: it hands events out in the order they were put in. If #2 is put in first, the ring faithfully delivers #2 first.

![Animation: two publishers send offline and online; with the lock released before offer the subscriber sees the later update first, and with a per-topic lock held across offers it sees them in order](/images/blog/go-pubsub-ordering/ordering-flow.gif)

*Figure 1: Part A shows today's bus. Publisher 1 stamps #1 and releases the lock, then pauses before `offer`. Publisher 2 stamps #2 and offers it first, so the subscriber sees #2, then #1. Part B shows the fix from Step 4: the topic lock is held until #1 has been offered, so Publisher 2 waits and the subscriber sees #1, then #2.*

## Step 2: question 1, can the later event arrive first?

Yes.

To see it clearly, I added a pause in the gap, right after `Publish` releases the bus lock. The pause does not change what the code is allowed to do. It only makes one possible timing happen every time, instead of sometimes.

1. Publisher 1 takes the lock, gets `Seq` 1, copies the subscriber list, unlocks, and pauses.
2. Publisher 2 takes the lock, gets `Seq` 2, unlocks, offers #2 to the subscriber, and finishes.
3. Publisher 1 wakes up and offers #1.

The subscriber received:

```
subscriber received [2 1]
```

Then I removed the pause and let the scheduler decide. Two goroutines each published 50 events to the same topic, over 300 rounds:

```
Q1 stress: 46/300 rounds delivered events out of seq order; 50 inversions; 30000/30000 events delivered
```

About one round in six came out of order, with no artificial pause. Nothing was lost: all 30,000 events arrived, just not always in `Seq` order. With a single publisher, 1,000 events arrived with zero inversions. The problem only appears when publishers run at the same time.

![Timeline: Publisher 1 stamps #1 and unlocks, Publisher 2 stamps #2 and offers it, then Publisher 1 offers #1, so the subscriber reads #2 before #1](/images/blog/go-pubsub-ordering/diagram-lock-released-before-offer.png)

*Figure 2: the bus lock is held by P1, then by P2, in the right order. But the ring is filled in the opposite order, because P2 reaches `offer` first.*

The lesson of this step: **a lock only protects the order of the steps inside it.** The `Seq` stamp is inside the lock, so stamps are in order. The `offer` calls are outside the lock, so offers can happen in any order.

## Step 3: two subscribers can disagree

There is a second surprise. `Publish` offers the event to subscribers one at a time, in a loop. So two publishers can interleave their loops like this:

1. Publisher 1 offers #1 to subscriber A.
2. Publisher 2 offers #2 to subscriber A.
3. Publisher 2 offers #2 to subscriber B.
4. Publisher 1 offers #1 to subscriber B.

Subscriber A got #1 first. Subscriber B got #2 first. I forced this interleaving with a pause before Publisher 1's second offer:

```
subscriber #1 received [1 2], subscriber #2 received [2 1]
```

Without any pause, with two publishers and three subscribers on the same topic, the subscribers disagreed in 297 of 300 rounds. Here is one round, showing the first place where they differ:

```
subscriber 1, positions 0..7: [2 1 3 4 5 7 6 8]
subscriber 2, positions 0..7: [1 3 4 5 2 7 6 8]
subscriber 3, positions 0..7: [1 3 4 5 2 7 6 8]
```

Subscriber 1 saw `2 1`. Subscribers 2 and 3 saw `1 ... 2`.

![Two subscribers of the same topic: A receives #1 then #2, B receives #2 then #1, because the offers interleave differently](/images/blog/go-pubsub-ordering/diagram-subscribers-disagree.png)

*Figure 3: the same two events on the same topic. Subscriber A saw them in order, subscriber B saw them reversed.*

This matters because it breaks a common assumption: "all subscribers of a topic see the same stream". On this bus, they see the same events, but not always in the same order. Two dashboards watching the same device could briefly disagree about whether it is online.

**What about dropped events?** Dropping is loss, not reordering. The ring hands out whatever it still holds from front to back, so the events that survive stay in the order they were put in. I checked with a 3-slot ring, a subscriber that was not reading, and 10 events from one publisher. DropOldest delivered `[8 9 10]`, or sometimes `[1 8 9 10]` or `[2 8 9 10]`: the pump had already taken an early event out of the ring and was holding it for the slow consumer, so that event was safe from dropping. DropNewest delivered `[1 2 3]`, or sometimes `[1 2 3 10]`, when the pump freed a slot before the last event arrived. Every result was in increasing order. Drops make gaps. They do not swap events. The swaps come from concurrent publishers, as in Steps 2 and 3.

## Step 4: question 2, one lock per topic, held across the offers

The cause is the gap between stamping and offering. The fix is to close the gap: **keep a lock held from the moment the `Seq` is assigned until the event has been offered to every subscriber.**

Could we simply hold the existing bus lock across the offers? That would restore order, because the next publisher could not start until the previous one had offered to everyone. But the bus lock is shared by *every* topic. A publish on `payments` would have to wait for a publish on `device` to finish offering. I checked: while one publish held a single global lock in the middle of its work, a publish on another topic was still waiting 200 ms later.

So we give each topic its own lock:

```go
type topicState struct {
	mu   sync.Mutex // held from seq stamp through every offer
	seq  uint64
	subs map[*subscriber]struct{}
}

func (b *TopicBus) Publish(topic string, payload []byte) {
	ts := b.topic(topic) // bus lock held only to find this topic's state
	ts.mu.Lock()
	ts.seq++
	ev := Event{Topic: topic, Seq: ts.seq, Payload: payload}
	for sub := range ts.subs { // offered while the topic lock is held
		sub.offer(ev)
	}
	ts.mu.Unlock()
}
```

Now the next publisher on the same topic cannot stamp its event until the previous event is in every subscriber's ring. Publishers on other topics use other locks, so they carry on.

![Two topics side by side, each with its own lock: within a topic the second publisher waits, across topics publishes run in parallel](/images/blog/go-pubsub-ordering/diagram-per-topic-locks.png)

*Figure 4: publishers of the same topic take turns from stamp to last offer. Publishers of different topics never wait for each other.*

What the runs showed, with 4 publishers, 3 subscribers, and 50 events per publisher, over 300 rounds:

```
per-topic lock (iterate set):   0/300 rounds out of order, 0/300 rounds subscribers disagreed
per-topic lock (copy slice):    0/300 rounds out of order, 0/300 rounds subscribers disagreed
per-topic lock (copy-on-write): 0/300 rounds out of order, 0/300 rounds subscribers disagreed
original bus:                   1/300 rounds out of order, 1/300 rounds subscribers disagreed
```

And for parallelism: while a publish on topic `a` was held in the middle of its offers, a publish on topic `b` finished.

### Is it safe to hold the topic lock while calling `offer`?

Yes, because of a promise from Part 1: **`offer` never waits for the consumer.** It locks the subscriber's mutex, pushes into the ring, unlocks, and rings the doorbell. If the ring is full, it drops an event. It never waits for the pump or the consumer.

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
```

I published 10,000 events to a subscriber that never read anything, with the topic lock held across offers. All 10,000 publishes finished. The slow consumer caused drops, as designed, but it did not hold up the publishers.

If `offer` could block, holding the topic lock would be dangerous: one slow subscriber would stall every publisher on that topic.

### Lock ordering: how to avoid a deadlock

Now two locks can be held at the same time: the topic lock and a subscriber's lock. Deadlocks happen when different parts of the code take the same locks in different orders. So we pick one order and keep it everywhere:

**Always take the topic lock first, and only then a subscriber's lock. Never take a topic lock while holding a subscriber's lock.**

In the per-topic version:

- `Publish` takes the topic lock, then `offer` takes and releases `sub.mu`.
- The pump takes and releases `sub.mu` to pop, and never touches the topic lock.
- `Subscribe` and `cancel` take the topic lock to add or remove the subscriber, and release it before `cancel` waits for the pump to stop.

That last point matters. `cancel` waits for the pump to exit. If it waited while still holding the topic lock, publishers on that topic would be stuck until the pump finished, and if the pump ever needed the topic lock, both would wait forever. Releasing first avoids that.

I ran publishers, subscribers, and cancels at the same time on three topics, including consumers that cancel from inside their own read loop. Under the race detector, everything finished with no deadlock and no race reported.

## Step 5: question 3, can `Publish` read the subscriber list without allocating?

Yes. But first, why does the copy exist?

In Part 1, the snapshot is there so that `Publish` can **release the bus lock before calling `offer`**. Once the lock is released, another goroutine could `Subscribe` or `cancel` and change the set. Ranging over a map while another goroutine changes it is a data race. So `Publish` copies the pointers into a slice of its own, unlocks, and walks the copy.

That copy costs memory. With 100 subscribers, the original `Publish` allocated once per call:

```
original bus, snapshot copy:        896 B/op    1 allocs/op
topic lock, copy into a slice:      896 B/op    1 allocs/op
topic lock, iterate the set:          0 B/op    0 allocs/op
topic lock, copy-on-write slice:      0 B/op    0 allocs/op
```

Once the topic lock is held across the offers, the reason for the copy is gone. `Subscribe` and `cancel` change the set under the same topic lock, so while `Publish` holds it, nobody can change the set. `Publish` can range over the set directly, with no copy and no allocation.

The order in which a map is ranged does not matter here. It only changes which subscriber is offered the event first, and every subscriber gets the same event.

**Copy-on-write** is another way to avoid the allocation. The topic keeps a ready-made slice of its subscribers. `Subscribe` and `cancel` build a new slice and swap it in. `Publish` just loads the current slice and walks it, without building anything:

```go
for _, sub := range *ts.subsCOW.Load() {
	sub.offer(ev)
}
```

Copy-on-write moves the copying to `Subscribe` and `cancel`, which happen rarely, and away from `Publish`, which happens all the time.

But copy-on-write is about allocation, not order. If `Publish` loads the slice and offers *after* releasing the lock, two publishers can still interleave their offers, just as before. I tried exactly that shape, and 207 of 300 rounds came out of order. **Copy-on-write avoids the copy. The lock held across the offers is what keeps the order.**

## What a lead should take from this

- **A lock protects only what happens inside it.** If you number events under a lock but deliver them after releasing it, the numbers are in order and the deliveries may not be.
- **Decide what "order" means, and write it down.** Here it means the `Seq` order, which is the order publishes took the lock. Without that sentence, "later event" is not even well defined.
- **Same events does not mean same order.** Two subscribers of one topic can see the same events in different orders. If consumers compare notes, that matters.
- **Parallel across keys, ordered within a key.** One lock per topic, held through the handoff, gives order inside a topic and parallelism across topics. It is the same idea as the per-switch queues in the dispatcher post.
- **Separate the allocation question from the ordering question.** The snapshot existed to let `Publish` drop the lock. Holding the lock removes the need for the snapshot. Copy-on-write removes the allocation, but on its own it does not restore order.
- **Holding a lock across a call is fine only if that call never waits.** `offer` never waits for a consumer, and that is what makes the fix safe.
- **Keep one lock order.** Topic lock first, then subscriber lock. Never the reverse.

---

*Part of a series on designing small backend systems in Go from first principles.*
