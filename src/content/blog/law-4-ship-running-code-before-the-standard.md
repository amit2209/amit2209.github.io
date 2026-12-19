---
title: "Law 4: Ship Running Code Before the Standard"
description: "A perfect plan on paper loses to a working thing in people’s hands."
pubDate: 2026-12-10
category: ai-era
tags:
  - leadership-coaching
  - ai
  - skills-for-the-ai-era
  - future-of-coding
  - when-code-is-cheap
  - ai-era
  - engineering
heroImage: /images/blog/law-04-header.png
heroImageAlt: "Abstract header illustration for Law 4 — Ship Running Code Before the Standard"
canonicalUrl: "https://medium.com/@amitverma_76256/law-4-ship-running-code-before-the-standard-661f3fbb884b"
---

*A perfect plan on paper loses to a working thing in people’s hands.*

Picture a street where the neighbours decide to share their tools. Nobody needs to own a ladder, a drill and a hedge trimmer if they can borrow them. So a committee forms. It meets on Sunday evenings to write the rules: who may borrow what, for how long, what happens if a drill comes back broken, how disputes are settled. Every family gets a voice, so every family’s worry goes into the rulebook. The rulebook grows thick and careful.

Meanwhile, one woman clears a shelf in her garage, puts out her own tools, and hangs a notebook on a nail: write your name, take the tool, bring it back. It is crude. It has no rule for broken drills. But by the time the committee finishes its rulebook, the whole street is already using the shelf. Nobody wants to switch. The shelf works, it costs nothing, and everyone knows how to use it.

The problem here is not who has the better rules. It is that people need to borrow a ladder *this weekend*, and whatever lets them do that first becomes the habit. Habits are very hard to change. That is the law. Now the history, which is the same story with computers.

In the 1970s, computers from different companies could not easily talk to each other. An IBM machine and a Honeywell machine spoke different languages over the wire. Everyone agreed the world needed one common set of rules for computer networks, called *protocols*: agreed formats and steps that let two machines exchange data, the way a postal address format lets any letter reach any house.

Two camps set out to write those rules.

The first camp was official and global. In 1977, as the historian Andrew Russell tells it in *IEEE Spectrum*, representatives from the British computer industry proposed a new committee inside the International Organization for Standardization, ISO, devoted to networks. The effort became OSI, Open Systems Interconnection. It was meant to be complete: a *reference model* (a map dividing networking into seven layers, from the physical cable up to the application) and a full set of protocols for each layer. Big computer makers backed it: Digital Equipment, Honeywell, IBM. So did the European Economic Community and national governments.

Its first chairman, Charles Bachman, saw the danger early. In a 1978 talk he asked: “Can you imagine trying to get the representatives from ten major and competing computer corporations, and ten telephone companies and PTTs, and the technical experts from ten different nations to come to any agreement within the foreseeable future?”

The second camp was small and American. Vint Cerf, Bob Kahn and their colleagues, funded by the US defence research agency ARPA, had designed TCP/IP, the protocols behind a research network that would become the internet. Their design was less complete. But ARPA did two practical things. It paid researchers to build TCP/IP into popular operating systems, including the University of California, Berkeley’s version of Unix. And on 1 January 1983 it stopped supporting the ARPANET’s old host protocol, so every connected site had to switch to TCP/IP if it wanted to stay online. That date is now called the birth of the internet.

For most of the 1980s, the expert view was clear: OSI was the future and TCP/IP was a research toy. In 1985 the US National Research Council recommended that the Department of Defense migrate gradually from TCP/IP to OSI. In 1988 the US Department of Commerce told government agencies to buy OSI-compliant products. The world’s institutions had chosen.

But OSI was being written the committee way. Hundreds of engineers attended its meetings. Computer people wanted one kind of network design; telephone people wanted another. Instead of choosing, OSI included both, which made it bigger and harder to build. Russell notes that even the difference between “you will comply” and “you should comply” could trigger complaints. And to read an OSI standard, a company had to buy paper copies from ISO, one at a time. TCP/IP’s specifications were free, and so was working code you could just load.

An IBM France engineer, Marc Levilion, put the choice plainly in a 2012 interview with Russell: “On one side you have something that’s free, available, you just have to load it. And on the other side, you have something which is much more architectured, much more complete, much more elaborate, but it is expensive. If you are a director of computation in a company, what do you choose?”

By 1989 the mood had turned. At a conference in Europe, Brian Carpenter, an OSI supporter, gave a talk titled “Is OSI Too Late?” He recalled it as the only time he got a standing ovation at a technical conference. By the mid-1990s TCP/IP was the world’s network.

The internet community even turned its method into a creed. In a 1992 plenary talk, David Clark summed up how the Internet Engineering Task Force decides: “We reject: kings, presidents and voting. We believe in: rough consensus and running code.”

And here is the irony. That same year, internet leaders proposed borrowing an OSI addressing protocol to fix IP’s growing limits. The engineers revolted and rejected it. Some of OSI’s ideas were good. The seven-layer model is still how most textbooks teach networking. OSI did not lose because it thought badly. It lost because it was late, and working code had already become the habit.

### From another field: the flying machine in the river

In 1898, the US Army paid $50,000 toward a flying machine designed by Samuel Langley, Secretary of the Smithsonian Institution and one of America’s most respected scientists. Langley had already flown small unmanned models successfully. His full-size Aerodrome had a powerful engine, about four times the horsepower of a rival’s. On 7 October 1903, it launched from a houseboat catapult on the Potomac River and dropped straight into the water. On 8 December it tried again, collapsed on launch, and fell into the river again. Both times its pilot was pulled out unhurt.

Nine days later, on 17 December 1903, near Kitty Hawk, North Carolina, two bicycle makers from Ohio, Orville and Wilbur Wright, flew. Orville’s first flight lasted 12 seconds and covered 120 feet. By the day’s fourth flight, Wilbur stayed up 59 seconds. The Wrights had no grand mandate. They had spent years testing gliders, building small things, learning by flying.

Langley and OSI had authority, funding and a complete plan. The Wrights and TCP/IP had something that worked, even if crudely, and they improved it in the open air. The world followed the thing that flew.

### Why this law bites harder now

When code is cheap, a working prototype takes an afternoon, not a quarter. That makes the old excuse, “we must agree on the design first,” far more expensive. While one team debates the perfect interface in documents, another team ships a rough version, gets users, and sets the habit. Judgment now lies in knowing which decisions truly need agreement before building, and which are better settled by putting something real in front of people.

### How to practise it

- Build the smallest thing that runs, then argue. A working demo ends debates that a design document only prolongs.
- Make adoption free. Free specs, easy installs and copyable examples spread faster than complete but costly ones.
- Create your own flag day. ARPA set a hard date to switch. A clear cutover moves a migration further than years of recommendations.
- Steal from the loser. Don’t repeat the 1992 mistake. The slow, careful design often holds ideas worth taking once your code is winning.

### Sources

- [Andrew L. Russell, “OSI: The Internet That Wasn’t,” *IEEE Spectrum*, Jul 2013](https://spectrum.ieee.org/osi-the-internet-that-wasnt)
- [RFC 7282, “On Consensus and Humming in the IETF” (quotes Clark’s 1992 plenary)](https://www.rfc-editor.org/rfc/rfc7282)
- [Wikipedia, Langley Aerodrome](https://en.wikipedia.org/wiki/Langley_Aerodrome)
- [Wikipedia, Wright Flyer](https://en.wikipedia.org/wiki/Wright_Flyer)

*This is Law 4 of “When Code Is Cheap,” a 15-part series on the ideas that won and lost in networks and software, and what they teach engineers when code is no longer the hard part. Follow along for Law 5: “Let the System Choose the How,” how the same Charles Bachman lost another great argument, to a mathematician who said users should ask for what they want, not how to find it.*
