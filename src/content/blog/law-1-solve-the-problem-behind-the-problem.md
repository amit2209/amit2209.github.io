---
title: "Law 1: Solve the Problem Behind the Problem"
description: "The request always arrives dressed in the clothes of the old system. Undress it."
pubDate: 2026-11-30
category: ai-era
tags:
  - when-code-is-cheap
  - ai-era
  - engineering
  - problem-framing
  - mental-models
heroImage: /images/blog/law-01-header.jpg
heroImageAlt: "Abstract header illustration for Law 1 — Solve the Problem Behind the Problem"
canonicalUrl: "https://medium.com/@amitverma_76256/law-1-solve-the-problem-behind-the-problem-f82cf92405d4"
---

*The request always arrives dressed in the clothes of the old system. Undress it.*

In 1960, the most powerful communications company on earth was certain it understood the problem.

AT&T ran the American telephone network. It was a cathedral of circuits: every call got a dedicated path, central offices did the switching, and the engineering was some of the finest in the world. When the US Air Force began worrying that a Soviet first strike could cut command and control, the question looked like one AT&T had already answered. Harden the switches, bury the cables, add redundancy. The problem as stated was to *make the phone network survive*.

Paul Baran, an engineer at RAND, took the brief and did something that senior engineers rarely do with a well-funded, well-specified request. He refused to accept its nouns.

The brief said *network*, *switches*, *circuits*. Baran asked what the Air Force actually needed. The answer was not a sturdier telephone system. It was messages that keep arriving after a large part of the network has been destroyed. Once the problem was phrased that way, the central switch stopped looking like the thing to protect. It looked like the thing to remove.

His RAND series *On Distributed Communications* (1964) described a mesh in which every node links to a few neighbours. A message is broken into small blocks, each block carries its own address, and each node forwards it to whichever neighbour seems closest to the destination at that moment. Kill half the nodes and the blocks route around the holes. There is no headquarters to bomb, because nothing is in charge. Survivability stops being a feature you bolt on and becomes a property of the shape.

AT&T’s engineers were not fools. They were experts, and that was the trap. Through their lens, chopping a conversation into scraps that wander by different paths was a misunderstanding of what communication *is*. Their objections were real (latency, ordering, quality), but they were objections from inside the old frame. AT&T declined to build it.

Meanwhile in Britain, Donald Davies at the National Physical Laboratory arrived at nearly the same design from a completely different starting problem. He wasn’t trying to survive a war. He wanted many users to share expensive computers without each one holding an idle line open. Two different stated problems led to one underlying answer. Davies named the blocks *packets*. ARPANET adopted the approach in 1969, and the rest you have lived inside your whole career. The irony landed decades later, when voice itself, the traffic AT&T had built its cathedral for, ended up riding as packets.

### From another field: the box that wasn’t about the ship

In the 1950s, shipping cargo was slow because loading was slow. Longshoremen moved sacks, barrels and crates by hand, and a freighter could spend as long in port as at sea. Moving goods across the ocean often cost 15 or even 20 percent of their value. The industry’s stated problem was *how to load ships faster*: better cranes, better nets, better labour practice.

Malcom McLean was a trucking man, not a shipping man, and he wasn’t bound by the industry’s norms. His question was why anyone was handling the cargo at all. On April 26, 1956, his converted tanker *Ideal X* sailed from Newark carrying 58 containers that were lifted on and off whole, and arrived in Houston five days later. The problem was never loading. It was *touching the goods*. Once the box became the unit, ports, ships, trucks and trains reorganised around it.

Baran and McLean made the same move. Each took a request framed by the dominant system (better switches, faster loading) and found the need underneath (messages that survive, goods that move untouched). The solution to the real problem made the stated problem disappear.

### Why this law bites harder now

When code is cheap, a capable agent will solve exactly the problem you typed, quickly and well. That is the danger. Execution used to be the bottleneck and gave you time to notice you were building the wrong thing. That buffer is gone. The scarce skill moves upstream, to the person who decides *which* problem is worth solving. A senior engineer who just turns tickets into code is competing with the machine. One who rewrites the ticket is not.

### How to practise it

- Strip the nouns. Restate the request without naming any component of the current system. “Faster config push to OLTs” becomes “the device’s actual state should match the intended state, and we should know when it doesn’t.”
- Ask where the requester sits. Requests are framed by whoever owns the current architecture. Find out whose world the phrasing protects.
- Look for a second problem that shares the answer. Davies reached packets from cost, not war. If two unrelated needs point to the same design, you’ve probably found the real problem.
- Treat “that’s not how it’s done” as data, not a verdict. Check whether the objection is about physics or about the incumbent’s habits.

### Sources

- [RAND, On Distributed Communications (Paul Baran, 1964)](https://www.rand.org/pubs/research_memoranda/RM3420.html)
- [Internet Hall of Fame, Donald Davies](https://www.internethalloffame.org/inductee/donald-davies/)
- [Smithsonian, “The Now-Ubiquitous Shipping Container Was an Idea Before Its Time” (Marc Levinson, 2017)](https://www.smithsonianmag.com/innovation/shipping-container-idea-before-time-180963730/)

*This is Law 1 of “When Code Is Cheap,” a 15-part series on the ideas that won and lost in networks and software, and what they teach engineers when code is no longer the hard part. Follow along for Law 2: “What Can’t Be Explained Won’t Spread,” the story of how Paxos sat unused for years until Raft made consensus something engineers could actually build.*
