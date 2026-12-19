---
title: "Law 2: What Can’t Be Explained Won’t Spread"
description: "Being right is the price of entry. Being understood is the price of influence."
pubDate: 2026-12-01
category: ai-era
tags:
  - when-code-is-cheap
  - ai-era
  - engineering
  - understandability
  - consensus
heroImage: /images/blog/law-02-header.jpg
heroImageAlt: "Abstract header illustration for Law 2 — What Can't Be Explained Won't Spread"
canonicalUrl: "https://medium.com/@amitverma_76256/law-2-what-cant-be-explained-won-t-spread-1ea72d18760c"
---

*Being right is the price of entry. Being understood is the price of influence.*

Three friends are trying to pick a restaurant over a group chat that keeps dropping messages. One phone dies mid-conversation. Another sends “book the Italian place” and never sees the reply. A third is sure they already agreed on the Thai place, because that was the last message that reached them. By dinner time, two of them are standing outside different doors, and the third is still at home, convinced the plan was cancelled.

Scale that up, and you have one of the central problems in computing. Several machines hold copies of the same data. They have to agree on what happened, and in what order, even when some crash or some messages never arrive. That agreement is what every bank balance, every config store, and every Kubernetes cluster depends on. The name for this problem is consensus: a way for unreliable machines to agree on a decision and never take it back.

In 1990, Leslie Lamport submitted a paper claiming to have solved one of computing’s hardest problems — and wrapped the proof in a joke. He described a part-time parliament on a lost Greek island called Paxos. Its legislators constantly wandered in and out of the chamber, forgot what they had heard, and passed notes through messengers who might never arrive. It was a metaphor for a network of unreliable computers trying to agree on a single truth. Yet, against all odds, Lamport proved his fictional parliament could never pass two contradictory laws.

The secret wasn’t faster messengers or stricter attendance; it was simple math. To pass any law, a legislator needed votes from more than half the parliament. Because any two majorities must overlap by at least one person, there was always someone in the room who remembered the last decision and prevented the group from contradicting itself. Even if the network froze or machines crashed, the system could never lie or overwrite its own history.

Lamport had invented a mathematically bulletproof way to keep chaotic computers in sync. He was already one of the most respected minds in computer science. By every measure the industry valued, Paxos should have swept the tech world overnight.

It did not. The paper finally appeared in *ACM Transactions on Computer Systems* in 1998, eight years after submission; Lamport’s own publication list calls it a personal record for delay. In 2001 he tried again with “Paxos Made Simple,” whose abstract opens with a sentence that became a running joke among engineers: “The Paxos algorithm, when presented in plain English, is very simple.” It was simple for one decision. A real system needs a log, a numbered list of thousands of decisions kept in the same order on every machine. It also needs a stable leader, one machine chosen to propose the next entry so the others are not all talking at once, plus membership changes, snapshots, and disks that lie. Those parts were sketched, not specified.

The people who tried to build it found out. In 2007, a Google team (Tushar Chandra, Robert Griesemer and Joshua Redstone) described their Paxos-based log for the Chubby lock service, and wrote: “There are significant gaps between the description of the Paxos algorithm and the needs of a real-world system… the final system will be based on an unproven protocol.” Other serious teams looked at Paxos and then wrote something else. Yahoo!’s ZooKeeper ran on its own protocol, Zab.

Then, at Stanford, a PhD student named Diego Ongaro and his advisor John Ousterhout did something unusual for systems research. They did not claim their algorithm was faster or tolerated more failures. Their stated primary goal was *understandability*. In their 2014 paper, they admitted, “We struggled with Paxos ourselves,” and reported an informal survey at NSDI 2012 that found few people comfortable with Paxos, “even among seasoned researchers.”

Whenever Raft faced a design choice, they picked the option easier to explain. Consensus was split into three named parts: leader election, log replication, safety. Data flows only from leader to followers. The log may not have holes. Split votes are broken with randomised timeouts instead of clever ranking. Each rule gave up a little theoretical freedom and removed whole families of states a reader had to hold in their head. Then they measured it: in a study with 43 students at two universities, 33 answered questions about Raft better than questions about Paxos.

The expert objection was fair. Raft was not more powerful; later analysis by Heidi Howard and Richard Mortier argued the two are very similar. But that was the point. The bottleneck had never been the mathematics. It was the explanation. CoreOS built etcd on Raft in Go in 2013, Kubernetes chose etcd, and an algorithm a graduate student could implement from one figure ended up underneath most of the cloud.

### From another field: the doctor who was right too early

In 1847, mothers were dying of childbed fever in the First Obstetrical Clinic of the Vienna General Hospital. Ignaz Semmelweis, a young assistant there, noticed that in the Second Clinic, run by midwives, far fewer women died. The difference, he came to believe, was the path the doctors walked: from the autopsy room to the delivery room, with unwashed hands. After his friend Jakob Kolletschka died from a scalpel cut during an autopsy, showing a pathology much like the dying women’s, Semmelweis proposed that “cadaverous material” on doctors’ hands was the cause. He ordered hand-washing in chlorinated lime, and mortality in his clinic fell sharply.

He had the data. What he could not offer was a mechanism. Germ theory was not yet accepted; disease was explained by humours and personal imbalance, and many physicians took his claim as an insult. He waited until 1861 to publish his main book, then answered critics with angry open letters calling them murderers. In 1865 he was committed to an asylum and died there within two weeks.

Two years later Joseph Lister, building on Louis Pasteur’s germ theory, began publishing on antiseptic surgery in *The Lancet*. Lister’s idea was close kin to Semmelweis’s. The difference was that Lister arrived with a story others could reason from: invisible living organisms, and a way to kill them.

Paxos and Semmelweis were both right, and both stalled for the same reason. A result that people cannot rebuild in their own heads cannot be defended, extended, or taught. Raft and Lister won not by being more correct, but by being *transmissible*.

### Why this law bites harder now

When a machine can generate a working module in minutes, the cost of producing a design falls to almost nothing. The cost of *understanding* it does not. Every opaque system someone generates is debt for the team that must debug it at 3 a.m. Code that nobody can explain becomes code nobody dares change. The engineers who matter will be the ones who turn a working thing into a thing others can reason about.

### How to practise it

- Write the one-page version first. If a new engineer cannot re-derive your design from a single page, the design is not finished, however well it works.
- Trade freedom for fewer states. Like Raft’s no-holes log, look for constraints you can add that remove whole classes of reasoning at a small cost.
- Specify the boring parts. Upgrades, membership changes, partial failure, data repair. That is where Paxos left its readers alone, and where real systems live.
- Measure understanding, not just performance. Ask a colleague to explain your design back to you. Their mistakes are your bug report.

### Sources

- [Diego Ongaro and John Ousterhout, “In Search of an Understandable Consensus Algorithm,” USENIX ATC 2014](https://raft.github.io/raft.pdf)
- [Leslie Lamport, list of writings (notes on “The Part-Time Parliament” and “Paxos Made Simple”)](https://lamport.azurewebsites.net/pubs/pubs.html)
- [Chandra, Griesemer, Redstone, “Paxos Made Live: An Engineering Perspective” (Google)](https://research.google.com/archive/paxos_made_live.html)
- [Wikipedia, Ignaz Semmelweis](https://en.wikipedia.org/wiki/Ignaz_Semmelweis)

*This is Law 2 of “When Code Is Cheap,” a 15-part series on the ideas that won and lost in networks and software, and what they teach engineers when code is no longer the hard part. Follow along for Law 3: “Volume Beats Elegance,” how the cheaper, cruder fibre standard beat the beautiful one, and why the market rarely rewards the best design.*
