---
title: "Law 9: Never Build What Must Win Everywhere"
description: "A design that is worth something only when everyone adopts it is a bet against the whole world."
pubDate: 2026-12-08
category: ai-era
tags:
  - when-code-is-cheap
  - ai-era
  - engineering
  - networking
  - adoption
heroImage: /images/blog/law-09-header.png
heroImageAlt: "Abstract header illustration for Law 9 — Never Build What Must Win Everywhere"
---

*A design that is worth something only when everyone adopts it is a bet against the whole world.*

Picture a housing society with forty flats and one tired security guard. The new secretary has a plan. She buys a smart intercom: video calls from the gate, delivery logs, visitor passes, an emergency button, all on one panel in every flat. On paper it fixes everything at once.

There is a catch. The system only works if every flat installs a panel and every resident learns it. Half the flats do. The rest say they will, next month. So when a courier arrives for a flat without a panel, the guard does what he always did. He picks up his phone and messages the society's group chat. Within a year, the group chat is how the building really runs. The panels sit on the walls, beautiful and mostly silent.

That is the problem in plain words. Some ideas are useful the day one person picks them up. Others are useful only when everyone has picked them up. The second kind can be brilliant and still lose, because while it waits for the whole world, something simpler is already working in one corner, then the next. In the 1990s the world's phone companies built the second kind of network.

It was called ATM, short for Asynchronous Transfer Mode, nothing to do with cash machines. The dream behind it was simple. Phone companies ran separate networks for voice calls, private business lines, video and data, each with its own equipment and staff. Why not one network that carried everything, and gave each kind of traffic exactly the quality it needed? In 1988 the international phone standards body, then called the CCITT, picked ATM as the basis for this future public network.

ATM chopped all traffic into tiny fixed-size pieces called *cells*: 53 bytes each, 5 for the address label and 48 for the data. Before sending anything, it set up a *virtual circuit*, a reserved path through the network, so every switch along the way knew what was coming and could promise a level of service. A voice call would never stutter behind a big file download. For phone engineers who had spent decades making calls that never dropped, this was the right answer.

Even the cell size showed the cost of trying to please everyone. French engineers wanted 32 bytes, small enough to keep voice delay low. American engineers wanted 64, better for data. The committee split the difference at 48. An early ATM FAQ answered the question "why 53 bytes?" with: "because it seemed like a good idea at the time!"

The money was real. Telecom giants and computer makers backed ATM. An industry group, the ATM Forum, was founded in October 1991 to speed it up. In 1999 the British firm GEC, soon renamed Marconi, paid about $4.5 billion for FORE Systems, a company built on ATM switches.

But ATM had a hidden condition. Its great promise, guaranteed quality from one end to the other, held only if the whole path was ATM: the computer's network card, the office network, the carrier's core. Charles Kalmanek of AT&T Labs, looking back in 2002, called this "the law of network externalities". In plain words, the network was only valuable once everyone else was on it. And getting everyone on it was expensive. Kalmanek recorded ATM network cards at around $1,000 in the mid-1990s, when Ethernet cards cost about $100.

Meanwhile the Internet ran on IP, which simply sent each packet on its way with no reservation at all. Ethernet, the cheap office network, went from 10 to 100 to 1,000 megabits. Bandwidth got cheap enough that buying more of it beat managing small slices of it. Terry Gray of the University of Washington put the whole argument in one sentence: "The basic question is whether the resource you are trying to manage costs more or less than the mechanism intended to manage it."

In February 1996, at a meeting of Internet operators, a Pacific Bell engineer announced plans to upgrade an Internet exchange with ATM. As *Wired* reported that October, laughter kept erupting from a small cluster in the room. It included Sean Doran of Sprint, John Curran of BBN Planet and Yakov Rekhter of Cisco.

Here is the irony. The laughing engineers did not throw ATM away. They kept its best idea. Rekhter was among the main people behind Cisco's Tag Switching, described in RFC 2105 in 1997, which kept the short labels and pre-set paths but dropped the cells and the demand to own every link. It became MPLS, standardised in 2001, and it still carries traffic across carrier networks today. Kalmanek's explanation of why it worked is the law in a single line: "MPLS doesn't need to be ubiquitous to be successful." It paid off inside one provider's network on day one.

ATM did not vanish overnight. It held on where one operator controlled the whole path, such as early DSL broadband. Even there, Ethernet replaced it in time. In 2005 the ATM Forum merged into a line of groups that became today's Broadband Forum.

### From another field: the hopeful doctor

In 1887 an eye doctor in Warsaw named Ludwik Zamenhof published a small book in Russian. He had grown up in Białystok, a town where several languages lived side by side, and often clashed. His book set out a new language, simple and regular, meant to be everyone's second tongue. He signed it with a pen name, Doktoro Esperanto, "the hopeful doctor," and the language took the name.

It was a fine design and a noble aim. It spread to clubs and congresses across the world. After the First World War, a proposal at the League of Nations backed it for international use. Ten delegates accepted it. One voted against: the French delegate, Gabriel Hanotaux. The push stalled.

Esperanto still lives, with a devoted community; estimates of its speakers vary widely, and two put them at around 100,000. But it carried ATM's hidden condition. A second language is worth learning only if the person across the table learned it too. Each new speaker had to wait for the rest of the world. Like ATM, it found a loyal home where its people already were, and never became the layer everyone shared.

### Why this law bites harder now

When code is cheap, building the grand platform is the easy part. A machine can write the shared SDK, the universal schema or the company-wide workflow engine in days. What stays expensive is adoption: every team migrating, every client upgrading, every person learning. That cost does not shrink when code does. The judgment that matters is choosing designs that pay back where they land first, and spread because people want them, not because a roadmap says everyone must.

### How to practise it

- **Ask the one-domain question.** Before you build, ask: "Does this help if only one team, one service or one device uses it?" If the honest answer is no, you are making ATM's bet.
- **Keep the good idea, drop the demand.** MPLS kept ATM's labels and dropped the need to own every link. Look for the piece of a grand design that works alone.
- **Price adoption, not just building.** Count the migrations, upgrades and training the design needs before it delivers anything.
- **Put clever things inside the box.** An optimisation can be great inside one component and ruinous as a contract everyone must speak.

### At your desk

In broadband access and control-plane work, the tempting design is the universal one: one service model that every OLT, every BNG and every backend team must adopt before it delivers any value. Start instead with a controller feature that pays off on one device family or one subscriber flow, and leaves the boxes around it untouched. Express per-service intent as configuration your control plane writes onto simple, standard equipment, rather than as a new encapsulation every node must understand. When a proposal only works "once everyone is on it," ask what its MPLS version looks like.

### Sources

- Charles Kalmanek, "A Retrospective View of ATM," *ACM SIGCOMM CCR*, November 2002: http://ccr.sigcomm.org/archive/2002/nov02/ccr-2002-5-atm-kalmanek.pdf
- Steve G. Steinberg, "Netheads vs Bellheads," *Wired*, October 1996: https://www.wired.com/1996/10/atm-3/
- Terry Gray, "Why Not ATM?", University of Washington: http://staff.washington.edu/gray/papers/whynotatm.html
- Wikipedia, "Esperanto": https://en.wikipedia.org/wiki/Esperanto


*This is Law 9 of "When Code Is Cheap," a 15-part series on the ideas that won and lost in networks and software, and what they teach engineers when code is no longer the hard part. Follow along for Law 10: "Keep the Middle Dumb," why the network that promised to do the least ended up carrying the most.*
