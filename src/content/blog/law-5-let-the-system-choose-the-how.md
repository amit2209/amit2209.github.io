---
title: "Law 5: Let the System Choose the How"
description: "Say where you want to go. Let whoever knows the roads pick the route."
pubDate: 2026-12-04
category: ai-era
tags:
  - when-code-is-cheap
  - ai-era
  - engineering
  - databases
  - data-independence
heroImage: /images/blog/law-05-header.png
heroImageAlt: "Abstract header illustration for Law 5 — Let the System Choose the How"
---

*Say where you want to go. Let whoever knows the roads pick the route.*

Picture two people getting into a taxi on a busy evening. The first says, "Railway station, please," and sits back. The second leans forward and gives orders: left at the temple, straight past the market, right at the second signal, then the flyover. The driver shrugs and does as he is told.

Halfway there, the flyover is closed for repairs. The first passenger never notices. The driver takes another road, and she arrives on time. The second passenger's directions are now useless. The taxi sits at a barricade while he tries to remember another way through streets he does not really know.

The problem is not who gives better directions. It is who should decide the route at all. The person who knows the destination is not always the person who knows the roads, and the roads keep changing. If you bake the route into the request, every closed road breaks it. If you say only where you want to go, the request keeps working long after the roads have changed. That is the law. Now the history, which is the same taxi ride with data.

In the early 1960s, companies began moving their records from magnetic tape to disk. A disk let a computer jump straight to any record, instead of reading a tape from start to end. At General Electric, an engineer named Charles Bachman used this to build the Integrated Data Store, IDS, working by 1963. IDS kept one shared set of files that many programs could use. It also stored the links between records, so a customer record could point straight at that customer's orders. A *database* is just this: one organised store of data that many programs share.

Bachman's design was brilliant, and it spread. A standards committee called CODASYL, best known for the COBOL language, built its database model largely on his ideas. IBM had its own system, IMS, which arranged records in a tree. In both, the same rule held: to answer a question, a programmer wrote a program that walked the links, one record at a time, in an order the programmer chose. In 1973 Bachman won computing's highest honour, the Turing Award. His lecture was titled "The Programmer as Navigator," and it described the programmer as "a mobile navigator who is able to probe and traverse a database at will."

Three years earlier, a quiet IBM mathematician named Edgar "Ted" Codd had published an eleven-page paper arguing nearly the opposite. Its first sentence read: "Future users of large data banks must be protected from having to know how the data is organized in the machine." Codd had watched IBM's programmers spend huge amounts of time fixing programs whenever someone changed how the data was stored. Every walking program was a passenger shouting turn-by-turn directions. Change the roads and the programs broke.

His fix had three parts. Keep data in simple *tables*, rows and columns like a spreadsheet. Let people ask for a whole set of results at once, by describing what they want. And say nothing at all, in the model, about how the data sits on disk. Connections between records stop being stored pointers and become shared values, matched up at question time. He called this the *relational model*, and the freedom it gave, *data independence*: you can change how data is stored without breaking the programs that use it.

The experts were not impressed. At a 1974 workshop, Codd and Bachman met in a public debate. Bachman's side, mostly working engineers, argued that ordinary COBOL programmers could never learn Codd's mathematical languages, and that such a system could never run fast enough. Michael Stonebraker, a young Berkeley professor in the audience, later wrote that neither side explained itself clearly, so neither could hear the other. And in 1974 the practical objection was fair. Nobody had built a fast relational system.

So people built them. At IBM, Don Chamberlin and Ray Boyce turned Codd's maths into a language that read almost like English. It became SQL. Boyce died suddenly in 1974, at 26, about a month after presenting it. IBM's System R project, and Stonebraker's INGRES at Berkeley, answered the speed objection with a *query optimiser*: a part of the system that looks at the question and the data and chooses the fastest way to fetch the answer. In other words, the taxi driver. Stonebraker's later verdict was that optimisers could beat all but the best hand-written navigation programs.

The market finished the argument. Oracle shipped what it describes as the first commercial SQL database in 1979. IBM, after years of internal resistance, launched DB2 in the early 1980s. SQL became a national and international standard in 1986.

Here is the irony. Bachman did not really lose. The shared database, managed as one service, was his invention, and every database since follows that template. His links returned as foreign keys. But the part he was proudest of, the programmer as navigator, turned out to be exactly the part worth giving away.

### From another field: the riders in the night

On the night of 2 July 1866, the Prussian army was closing on the Austrian army near the town of Königgrätz, in what is now the Czech Republic. Its chief of staff, Helmuth von Moltke, needed his Second Army, under Crown Prince Frederick William, to join the other two armies where the Austrians stood. The telegraph lines to the Second Army were down. So two mounted officers rode about 32 kilometres through the dark, arriving at 4 a.m.

The order told the Second Army where to go and why. It did not lay out each road and turning. The Crown Prince's chief of staff, Leonhard von Blumenthal, an able planner, reworked the army's routes himself. The next day Prussia won the decisive battle of the war.

This habit of command later got a name: *Auftragstaktik*, or mission command. A leader gives the goal and the reason, and leaves the method to the people closest to the ground. Moltke held that no plan survived first contact with the enemy's main force. Codd held that no access path survived the next change to the storage. Both reached the same answer: put the intent in the order, and let whoever can see the terrain choose the how.

### Why this law bites harder now

When code is cheap, anyone can generate a thousand lines that walk a structure in a fixed order. That code works today and quietly freezes today's assumptions into tomorrow. The scarce skill is drawing the line well: what the caller must say, and what the system must stay free to decide. A clear statement of intent outlives every implementation behind it, including the ones a machine rewrites next year.

### How to practise it

- **Ask "who chooses the path?" before "which model?"** Check whether callers of your API say *what* they want or *how* to get it.
- **Make intent the request.** "All devices where X" ages well. "Fetch this list, then each child, in this order" does not.
- **Keep the how replaceable.** Put storage layout, caching and ordering behind a boundary that can change without callers noticing.
- **Keep the navigator's best ideas.** Bachman's links became foreign keys. Hand over the route, not the integrity.

### At your desk

In access and control-plane services, configuration often lives as device trees, and business questions get answered by fetching those trees and walking them in loops. "Every subscriber on profile P with a pending config push" then becomes a hand-written route through other people's hierarchies, and every model revision closes a flyover. Flip it. Keep subscribers, profiles, inventory and push state as queryable records. Expose selectors like "devices where..." instead of traversal APIs. Render the device tree from that intent, rather than treating the tree as the map you navigate.

### Sources

- E. F. Codd, "A Relational Model of Data for Large Shared Data Banks," *CACM*, June 1970: https://www.seas.upenn.edu/~zives/03f/cis550/codd.pdf
- M. Stonebraker and J. M. Hellerstein, "What Goes Around Comes Around" (2005): https://people.cs.umass.edu/~yanlei/courses/CS691LL-f06/papers/SH05.pdf
- T. Haigh, "Charles W. Bachman," ACM Turing Award biography: https://amturing.acm.org/award_winners/bachman_1896680.cfm
- Wikipedia, Battle of Königgrätz: https://en.wikipedia.org/wiki/Battle_of_K%C3%B6niggr%C3%A4tz and Mission-type tactics: https://en.wikipedia.org/wiki/Mission-type_tactics


*This is Law 5 of "When Code Is Cheap," a 15-part series on the ideas that won and lost in networks and software, and what they teach engineers when code is no longer the hard part. Follow along for Law 6: "Ask for the Smallest Door They'll Open," why the boldest plan to rebuild network control won by asking vendors for almost nothing.*
