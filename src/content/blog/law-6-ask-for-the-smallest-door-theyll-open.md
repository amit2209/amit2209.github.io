---
title: "Law 6: Ask for the Smallest Door They'll Open"
description: "Nobody hands over the house. Plenty of people will lend you a key to one room."
pubDate: 2026-12-05
category: ai-era
tags:
  - when-code-is-cheap
  - ai-era
  - engineering
  - sdn
  - adoption
heroImage: /images/blog/law-06-header.png
heroImageAlt: "Abstract header illustration for Law 6 — Ask for the Smallest Door They'll Open"
---

*Nobody hands over the house. Plenty of people will lend you a key to one room.*

Picture a girl of twelve who wants to learn the piano. Her family cannot afford one. Next door lives an old man with a beautiful piano in his front room, polished, closed, and never played. Everyone on the street knows he does not like visitors.

Her brother tells her to ask whether she can have lessons there every evening. She knows the answer to that. So she asks for something much smaller: may she play for twenty minutes on Sunday afternoon, while he is home, and she will not touch anything else? He thinks about it. Twenty minutes. He is there anyway. He says yes.

A year later she plays there three times a week, and he has started turning the pages.

The problem is an old one. You need something that belongs to someone else, and they have every reason to say no. Ask for everything and you lose before you start. Ask for the smallest thing that still lets you begin, and the door opens. The law has a second half, too, which the girl will discover when she wants to practise on Wednesdays: a small door gets you in, but sooner or later it is too small. Now the history, which is the same front room, full of network switches.

By the mid-2000s, the internet's routers and switches were closed boxes. A *switch* is the box that receives packets of data and sends each one out of the right port. Inside each box, the vendor's own software decided how traffic should move, and customers could only adjust the settings the vendor chose to offer. Researchers who invented better ways to route traffic had no way to try them on a real network. Nobody would let a graduate student load experimental code onto the switches that carried a university's email.

Big proposals to fix this already existed. In the mid-1990s, *active networking* imagined packets that carried their own programs, which the network would run. Others proposed redesigning network control from a clean slate. In 2004 the internet's standards body, the IETF, published ForCES, a careful framework for splitting a router's "brain" from its "muscle." These were serious, intelligent ideas. Each asked the equipment makers, in effect, to open the whole house. None became the way the industry worked. My read, not a documented verdict, is that none of them offered vendors an ask small enough to say yes to.

At Stanford, Nick McKeown and his colleagues were facing the same locked front room. In 2007 his student Martin Casado, with Scott Shenker and others, had built Ethane, a research system in which a central program decided which computers could talk to which, and the switches simply obeyed. It worked on part of the Stanford campus. But to go further, they needed vendors to cooperate.

So in 2008 McKeown and seven co-authors published a short paper, about six pages, called "OpenFlow: Enabling Innovation in Campus Networks." Its trick was an observation. Almost every switch already contains a *flow table*: a list of rules of the form "packets that look like this, send them there." Vendors would never publish their secret software. But they might let an outside program add and remove rules in that one table, through a standard, open interface. The paper called this, in its own words, "a pragmatic compromise": researchers could run experiments at full speed on many brands of switch, while "vendors do not need to expose the internal workings of their switches."

That was the smallest door. Not "give us your box." Just "let us write to one table." The program that writes those rules is called a *controller*, and the whole approach became known as *software-defined networking*, or SDN: network behaviour decided by software you own, not by firmware the vendor ships.

The small ask worked spectacularly. On 21 March 2011, six companies that ran some of the world's largest networks, Deutsche Telekom, Facebook, Google, Microsoft, Verizon and Yahoo!, founded the Open Networking Foundation to promote SDN and the OpenFlow standard. Note who they were: buyers of network equipment, not sellers. In 2012 Google said its internal network between data centres had been redesigned to run on OpenFlow. That July, VMware agreed to buy Nicira, the start-up Casado, McKeown and Shenker had founded, for about $1.26 billion.

Then came the girl's Wednesday problem. The door was a fixed list of header fields a rule could match. Every new protocol meant a new version of the specification, then new switch software. Real switch chips did not look like the tidy tables the standard described, so profiles had to be bolted on to say which switch could do what. The standard's public versions stopped at 1.5.1. Its successors went to bigger doors: languages such as P4, which describe the switch's processing itself, and plain model-driven configuration.

Here is the irony. OpenFlow "lost" as the universal switch protocol and won as an idea almost everywhere. And the small door is still in use. In fibre broadband today, an open-source layer called VOLTHA presents a whole fibre access system to its controller as one OpenFlow switch, and vendor-specific adaptors translate underneath. The narrow ask outlived the grand plans it was competing with.

### From another field: the borrowed book

In 1736, a young Philadelphia printer named Benjamin Franklin was chosen clerk of the Pennsylvania Assembly. The job mattered to him: it paid, and it helped him win the profitable work of printing the Assembly's votes, laws and paper money. The next year, when he stood again, a new member, a wealthy and educated man who looked set for influence, made a long speech against him.

Franklin won anyway, but he did not want an enemy. He refused to flatter the man. Instead, hearing that this rival owned "a certain very scarce and curious book," he wrote asking to borrow it for a few days. The book arrived at once. Franklin returned it in about a week with a note of thanks. The next time they met in the House, the man spoke to him for the first time, "with great civility." They became friends for the rest of the man's life. Franklin credited an old maxim: someone who has once done you a kindness is readier to do you another.

Franklin did not ask for an alliance. McKeown did not ask for the source code. Both found the one request so small and so safe that saying yes cost nothing, and both understood that the first yes was the real prize. What came after was built on it.

### Why this law bites harder now

When code is cheap, the grand version is easy to write. You can generate a whole new platform, a full rewrite, a sweeping interface, in an afternoon. What you cannot generate is the other side's yes. Adoption runs on trust, budgets and risk, and those still move at human speed. The scarce skill is finding the narrowest change that another team, vendor or customer can accept today, and designing it so it can widen tomorrow without a new treaty.

### How to practise it

- **Price your ask from their side.** List what saying yes costs the other party: exposure, risk, work, status. Cut until that list is short.
- **Ask for the table, not the box.** Find the one surface they already have and can share safely, as OpenFlow did with the flow table.
- **Plan the second door on day one.** Add versioning, capability discovery or an extension point, so growing the interface does not mean renegotiating it.
- **Measure the first yes, not the finish line.** The first adopter, the first vendor and the first production path are the milestones that matter.

### At your desk

In access and control-plane work, you often need something from a team or vendor you do not control: a device adaptor, a northbound API, an inventory feed. The tempting proposal is a redesign of their interface. The one that ships is narrower: "expose this one read-only status field," "accept this one idempotent config call," "emit this one event when the device reboots." Get that in, run it in production, and let real use show where the next door belongs. Build capability negotiation in from the start, because different hardware will always want different doors.

### Sources

- N. McKeown et al., "OpenFlow: Enabling Innovation in Campus Networks," ACM CCR, 2008: http://ccr.sigcomm.org/online/files/p69-v38n2n-mckeown.pdf
- Open Networking Foundation, "Open Networking Foundation Formed to Speed Network Innovation," 21 March 2011: https://opennetworking.org/news-and-events/press-releases/onf-formed-to-speed-network-innovation/
- L. Peterson et al., *Software-Defined Networks: A Systems Approach*, "Access Networks" (VOLTHA): https://sdn.systemsapproach.org/access.html
- B. Franklin, *Autobiography* (Project Gutenberg): https://www.gutenberg.org/files/20203/20203-h/20203-h.htm


*This is Law 6 of "When Code Is Cheap," a 15-part series on the ideas that won and lost in networks and software, and what they teach engineers when code is no longer the hard part. Follow along for Law 7: "Design for Failure, Not Against It," how a telephone company decided its software should crash on purpose, and ran some of the world's most reliable switches.*
