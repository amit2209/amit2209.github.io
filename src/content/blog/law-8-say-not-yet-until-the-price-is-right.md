---
title: "Law 8: Say \"Not Yet\" Until the Price Is Right"
description: "Every feature is paid for twice: once when you build it, and every day after by everyone who must read it."
pubDate: 2026-12-07
category: ai-era
tags:
  - when-code-is-cheap
  - ai-era
  - engineering
  - golang
  - product-judgment
heroImage: /images/blog/law-08-header.png
heroImageAlt: "Abstract header illustration for Law 8 — Say Not Yet Until the Price Is Right"
---

*Every feature is paid for twice: once when you build it, and every day after by everyone who must read it.*

Picture a small café on a busy corner. It has six tables, one oven and a menu that fits on a postcard. The owner is proud of that menu. Every dish on it can leave the kitchen in under ten minutes, even on a Saturday morning.

Then the customers start asking. "Why no pizza?" "My cousin's place does burgers." "You'd make a fortune with pasta." They are not wrong. Some of them stop coming. A friend tells her she is being stubborn.

She knows something they cannot see from their tables. With one oven, a pizza done badly would hold up every other order. Each new dish needs new stock, new steps, new things to go wrong. So she says, "Not yet." Two years later she finds a flatbread that uses the same dough and the same oven, and cooks in four minutes. It goes on the postcard. It sells out every day.

That is the problem in plain words. The thing people ask for most loudly is usually something real. But the cheapest-looking answer can quietly raise the cost of everything else, forever. Saying no is easy. Saying "not yet, and here is what would make it yes" is hard, and it can take years. A programming language once did exactly that.

The language was Go, released by Google on 10 November 2009. Its designers wanted something plain and fast for writing large server programs that many people would maintain for years. They left a lot out on purpose. One missing thing was *generics*: a way to write one function, such as "reverse this list," that works for lists of any kind of item, instead of writing it again for numbers, then for names, then for devices.

Most modern languages had generics. Users noticed at once. Ian Lance Taylor, one of the Go team, later wrote that less than 24 hours after the release, the first comment about generics arrived. In the Go team's surveys, he added, lack of generics was always among the top three problems users wanted fixed.

The expert view was simple: every serious language has them, so add them. The Go team did not dispute the need. Their question was price. On 3 December 2009, less than a month after launch, Russ Cox set out the trade-off in a short post called "The Generic Dilemma." Every known way of building generics, he argued, made someone pay. You could leave them out and make programmers repeat themselves. You could copy the code for every type, which slows the compiler and bloats the program. Or you could share one copy, which slows the program when it runs. His summary: "do you want slow programmers, slow compilers and bloated binaries, or slow execution times?"

So the team kept saying "not yet." It was not a shrug. They kept working on it in public. In April 2016, an issue on the Go tracker proposed that Go should support some form of generic programming. With it came a document by Taylor that, in the issue's own words, "includes four specific flawed proposals." The point was "not to add generics to Go at this time," but to show what a complete proposal would have to answer.

In 2018 Taylor and Robert Griesemer presented a design built around *contracts*, a new piece of syntax for saying what a type must be able to do. The community pushed back. People "had a hard time," the team later wrote, understanding how contracts differed from Go's existing *interfaces*, which already describe what a type can do by listing its methods. Then came the turn. Contracts, it emerged, "could be represented as a set of corresponding interfaces." The new idea could be folded into an old one that every Go programmer already understood. In 2020 Griesemer and Taylor joined programming-language researchers, including Philip Wadler, on a paper called "Featherweight Go," which put the design on a formal footing.

On 12 January 2021 the final proposal was filed. It was accepted. On 15 March 2022, with Go 1.18, generics shipped. The release announcement called it "our biggest change ever to the language," and said its design "started over a decade ago." The Go FAQ now explains the wait in one line: "It took a while to develop a design that we believe gives value proportionate to the complexity."

Here is the payoff. The version that shipped was smaller than many early proposals, and it was built from a part of the language people already knew. The decade of "not yet" was not wasted time. It was the time it took to find the flatbread.

### From another field: the theory kept in a drawer

By the early 1840s, Charles Darwin had the outline of his theory of evolution by natural selection. He did not publish it. He believed a claim that large needed a mountain of evidence behind it, so he spent years on barnacles, pigeons and seeds, and from 1856 began writing what he called his "big book." That year, friends urged him to publish a short version first. He resisted.

Then, in June 1858, a letter arrived from Alfred Russel Wallace, a naturalist working in the Malay Archipelago. It held an essay that set out almost the same theory. Darwin wrote to the geologist Charles Lyell in dismay: "if Wallace had my M.S. sketch written out in 1842 he could not have made a better short abstract!" Lyell and Joseph Hooker arranged for both men's work to be read together at the Linnean Society of London on 1 July 1858. Darwin then raced to write a shorter "abstract." It was published in November 1859 as *On the Origin of Species*.

The two stories share a lesson and a warning. Darwin's years of evidence are why his book carried the argument. But his "not yet" nearly cost him the credit. Waiting is a bet, not a free pass. Go's team paid too, in more than a decade of complaints. "Not yet" works only when you keep working, keep explaining, and know what would make it "yes."

### Why this law bites harder now

When code is cheap, saying yes costs almost nothing on the day. Ask a machine for a plugin system, a config language or a generic framework, and it appears by lunch. The bill comes later: every reader, every reviewer and every on-call engineer pays it, for as long as the code lives. The judgment that matters is no longer "can we build it?" It is "is this the right shape, and is now the right time?" The team that says "not yet" with a reason will keep a system people can still understand.

### How to practise it

- **Name the price out loud.** For every big feature, write down who pays and how: readers, compile time, run time, operations. If you cannot name the cost, you are not ready to decide.
- **Say what would make it "yes."** A "not yet" should come with conditions, such as three real use cases or a design that reuses something people already know.
- **Work on it in public.** Publish the flawed drafts. Let people break them. Visible progress is what keeps a "not yet" from sounding like "never."
- **Prefer folding in to bolting on.** The best answer often extends an idea you already have, as Go's constraints extended interfaces.

### At your desk

In broadband access and control-plane work, the loud request is often "make it generic": one abstract driver framework for every device vendor, or a rule engine so anyone can change behaviour without code. Before you build it, write the second and third concrete adaptors by hand and look at what they truly share. Use small, plain tools where the shape is already clear, such as a typed cache, a retry helper or a worker pool. Hold the grand framework until real devices have shown you its true shape. When you say "not yet," write the conditions in the design doc, so the team knows what would change your mind.

### Sources

- Russ Cox, "The Generic Dilemma," 3 December 2009: https://research.swtch.com/generic
- Ian Lance Taylor, "Why Generics?", The Go Blog, 31 July 2019: https://go.dev/blog/why-generics
- The Go Team, "Go 1.18 is released!", The Go Blog, 15 March 2022: https://go.dev/blog/go1.18
- Darwin Correspondence Project, "Darwin in letters, 1858–1859: Origin": https://www.darwinproject.ac.uk/letters/darwins-life-letters/darwin-letters-1858-1859-origin


*This is Law 8 of "When Code Is Cheap," a 15-part series on the ideas that won and lost in networks and software, and what they teach engineers when code is no longer the hard part. Follow along for Law 9: "Never Build What Must Win Everywhere," how a network built to carry every kind of traffic perfectly lost to one that carried most traffic well enough.*
