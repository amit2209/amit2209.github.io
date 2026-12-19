---
title: "Law 3: Volume Beats Elegance"
description: "The best design wins the argument. The cheapest good-enough design wins the street."
pubDate: 2026-12-10
category: ai-era
tags:
  - ai
  - skills
  - generative-ai-era
  - job-hunting
  - when-code-is-cheap
  - ai-era
  - engineering
heroImage: /images/blog/law-03-header.png
heroImageAlt: "Abstract header illustration for Law 3 — Volume Beats Elegance"
canonicalUrl: "https://medium.com/@amitverma_76256/law-3-volume-beats-elegance-97f7a13a3292"
---

*The best design wins the argument. The cheapest good-enough design wins the street.*

Picture a quiet street of forty houses. Every family wants faster internet. A crew can run one thin glass thread down the street, but at the end of each driveway, on each living-room wall, there has to be a small box that turns light into a signal the family’s router understands. One box per home. Forty boxes on this street, millions across the country.

Now someone in an office has to choose which box. One design is clever and flexible and costs a little more. The other is plain, a bit rigid, and costs a little less. On one street the difference is lunch money. Across a country it decides whether the project happens at all. And here is the twist that catches smart people again and again: the price of a box is not fixed. It falls as more of them are made. So the box that gets bought first gets cheaper, and the box that gets cheaper gets bought more. The plain design does not just win once. It keeps on winning.

That is the whole law in one street. Now the history.

In October 1990, British Telecom began a trial in the town of Bishop’s Stortford to bring fibre all the way to a few hundred homes. Part of it used an idea called a passive optical network, or PON: one fibre leaves the telephone exchange, and an unpowered glass splitter in the street shares its light among up to 32 homes. Nothing in the street needs electricity, so nothing in the street breaks. The architecture was right in 1990, and it is still the shape of most home fibre today. But as *New Scientist* reported that month, “the stumbling block is the high cost of the optoelectronic components… Every home would need a network terminator box.” The idea was ready. The box on the wall was not.

For the next decade, the big telephone companies did something unusual: they shopped together. In 1995 a group of operators, including BT, Deutsche Telekom and NTT, formed FSAN, the Full Service Access Network group. Their logic was simple. If every operator wrote its own specification, every vendor would build small batches of custom kit, and nothing would ever get cheap. One shared standard meant one big order book. Out of this came GPON, approved by the ITU in March 2003, which became the fibre standard for much of Europe, North America and India.

GPON’s box was expensive at first. Its timing rules were strict, which meant pricier optics in every home unit. A rival standard from the Ethernet world, EPON, loosened those rules to allow cheaper parts and won early in Japan. But the incumbents kept buying GPON in huge numbers, and the volume did its work. At the 2017 Broadband World Forum, Nokia’s Ana Pesovic put the curve in one sentence: “More than ten years ago the ONT was $700, and today we are at $50. As the volumes have been growing, the price of the ONT has been declining.” (An ONT, optical network terminal, is that box on the living-room wall.)

Then came the next generation, and the elegant answer showed up. NG-PON2 was designed, in *Light Reading’s* words, to carry “between four and eight 10Gbit/s wavelengths over a single fiber.” Each home box would have a tunable laser, a light source that can switch colour on command, so the operator could move a customer from one wavelength to another in software, mix homes, businesses and mobile towers on one fibre, and in principle let different vendors share it. It was the design an architect dreams about.

Its competitor, XGS-PON, approved in June 2016, was almost boring: roughly 10 Gbit/s each way on fixed wavelengths, with optics close to parts the industry already made.

The expert view was principled. At the Broadband World Forum in London in October 2016, Verizon’s Vincent O’Byrne explained why his company would skip the interim step: “We are going straight to NGPON2 because it’s a lot of effort to upgrade the platform and hard to convince anyone to go to a technology knowing you will replace it in a couple of years.” Hard to argue with. Why buy something you know you will replace?

But in the same report, cost concerns were pushing AT&T and Vodafone toward XGS-PON “as an interim move.” O’Byrne himself named the fault line: “With business services this is a no-brainer but residential services are a bit more sensitive to cost.” A year later, in Berlin, Vodafone’s Marco Boselli called NG-PON2 equipment prices “prohibitive” while shipment volumes stayed low, and Adtran’s CTO Ronan Kelly said transceiver shipments would need to reach a “tens of millions” mark to bring costs where some operators wanted them.

That is the trap. Tunable optics get cheap only with volume. Operators buy in volume only when optics are cheap. GPON had escaped that loop because incumbents committed together. NG-PON2 never did. Every operator that picked XGS-PON “for now” made it cheaper for the next one. NG-PON2 was deployed, by Verizon among others, and kept its place in business and backhaul niches. But home fibre largely went the plain way, and the next standard, 50G-PON, came back to one faster, fixed wavelength. The elegant design did not lose an argument. It lost a cost curve.

### From another field: the car that was not the best car

In October 1908, Ford began building the Model T. It was not the most refined car on the road. It was simple, tough, and easy to repair, and Henry Ford spent the next years making it the same, over and over, faster and faster. From 1913, Ford moved to the moving assembly line. Ford’s production figures show the runabout’s price falling from $825 in 1909 to $440 in 1914, while yearly production rose from about 10,000 to over 200,000. By 1925 the factories were turning out more than 9,000 cars a day, and the price had dropped to $260. By 1918, half of all the cars in the United States were Model Ts. Ford’s famous line, as he recalled it in his autobiography, captures the bargain: “Any customer can have a car painted any color that he wants so long as it is black.”

More than 15 million were built before production ended in May 1927. Finer cars existed throughout. They simply could not reach the price that volume made possible.

The Model T and GPON won the same way. Neither was the most elegant option. Each was good enough, chosen early, and repeated at a scale that turned a cost problem into a footnote. And the Model T carries the warning too: the line ended in 1927 when the market shifted. Volume wins a cycle, not forever.

### Why this law bites harder now

When code is cheap, every team can produce a beautiful bespoke design: a custom protocol, a clever framework, a perfectly fitted internal tool. Generating it costs almost nothing. What still costs a great deal is everything around it: the people who know it, the libraries that support it, the bugs already found by thousands of other users. Those come only from volume. The boring, widely used choice has been tested by the world. Your elegant one has been tested by you.

### How to practise it

- Price on the curve, not the snapshot. Ask what a choice will cost when it is everywhere, and who will be buying it alongside you to push that price down.
- Ask who else is betting. A design that only your team adopts carries the whole cost of its own maturity. Count the other users before you count the features.
- Save elegance for the niche that pays for it. NG-PON2 made sense for business links. Use the rich option where its flexibility earns money, and the plain one everywhere else.
- Distrust “skip the interim step.” It is sometimes right. But check whether the interim step is about to become the default because everyone else is taking it.

### Sources

- [Iain Morris, “Service Provider Split Emerges Over NG-PON2 Upgrade,” *Light Reading*, Oct 2016](https://www.lightreading.com/fttx/service-provider-split-emerges-over-ng-pon2-upgrade)
- [Iain Morris, “Verizon & Vodafone Challenge NG-PON2 Vendors on Price,” *Light Reading*, Oct 2017](https://www.lightreading.com/fttx/verizon-vodafone-challenge-ng-pon2-vendors-on-price)
- [ITU-T G.9807.1 (06/2016), XGS-PON](https://www.itu.int/rec/T-REC-G.9807.1-201606-S)
- [Wikipedia, Ford Model T (production and price table)](https://en.wikipedia.org/wiki/Ford_Model_T)

*This is Law 3 of “When Code Is Cheap,” a 15-part series on the ideas that won and lost in networks and software, and what they teach engineers when code is no longer the hard part. Follow along for Law 4: “Ship Running Code Before the Standard,” how a loose band of researchers with working software beat a world-backed committee with a perfect plan.*
