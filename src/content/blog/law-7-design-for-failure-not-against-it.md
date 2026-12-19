---
title: "Law 7: Design for Failure, Not Against It"
description: "You cannot stop every mistake. You can stop one mistake from becoming everyone's."
pubDate: 2026-12-06
category: ai-era
tags:
  - when-code-is-cheap
  - ai-era
  - engineering
  - reliability
  - erlang
heroImage: /images/blog/law-07-header.png
heroImageAlt: "Abstract header illustration for Law 7 — Design for Failure, Not Against It"
---

*You cannot stop every mistake. You can stop one mistake from becoming everyone's.*

Picture a busy kitchen on a Saturday night. A young cook, three weeks into the job, burns a pancake. He freezes. He starts scraping at it, trying to save it, while four more orders pile up behind him. The old cook at the next station leans over, tips the pancake into the bin, wipes the pan and says, "Pour another one." Twenty seconds later the plate goes out. Nobody in the dining room ever knows.

The head chef never watched that pancake. She watches the stations. If one cook goes to pieces, she sends him for a glass of water and puts someone fresh on the stove. The dinner service carries on.

That is the whole problem, in plain words. Wherever many things happen at once, something will go wrong. Try to make every pancake perfect and the line slows down, and something still burns. The question that matters is not "how do we stop every mistake?" It is "how do we stop one mistake from ruining the whole dinner?" In the 1980s, a telephone company decided its software should work like that kitchen.

A telephone exchange is the building-sized machine that connects your call to the person you dialled. Thousands of calls pass through it at the same moment, each a small, separate conversation, and the machine is expected never to stop. You do not get to switch off a city's phones for an upgrade.

In 1986, at the Ericsson Computer Science Laboratory in Stockholm, Joe Armstrong began work on a language with a narrow aim, in the team's words: "to provide a better way of programming telephony applications." With Robert Virding, Mike Williams and colleagues, it became Erlang. The big idea was not clever syntax. It was an attitude towards failure.

The fashionable view was different. Concurrent programs, ones that do many things at once, were mostly built with *threads* sharing memory: many workers reaching into the same data, with locks to keep them from colliding. It was fast. It was also fragile, because one worker who crashed mid-change could leave the shared data broken for everyone else. Armstrong later recalled conferences where he and Virding took turns asking one question: "What happens if one of the nodes crashes?" The usual answer, he wrote, was that "the system won't work" or "our model assumes that there are no failures."

Erlang assumed the opposite. Its programs were made of tiny *processes*, each a self-contained worker with its own memory, which talk only by sending messages, the way cooks call out orders instead of grabbing each other's pans. Nothing was shared, so a crash in one process could not corrupt another. At a conference in Bournemouth in 1989, Armstrong wrote, "everybody told us we were wrong and that data must be shared for efficiency." His reply: "better a slow system that can recover from errors than a fast system that cannot handle failures."

The second idea was the head chef. In Erlang's libraries, later called OTP, some processes do no real work at all. They are *supervisors*: their only job is to watch other processes and restart them when they die. Supervisors can watch other supervisors, building a *supervision tree*. So the advice to programmers became, roughly, don't write piles of defensive code for every case you can imagine. Write the normal path clearly. If something truly unexpected happens, let that one process crash, and let its supervisor start a clean one. Erlang folk later shortened this to "let it crash."

The road was not smooth. In December 1995 Ericsson's huge AXE-N project, a next-generation switch built in C++, collapsed. Armstrong called it "the single most important event in the history of Erlang." From the wreck came a new ATM switch, the AXD301, with its control software written mainly in Erlang. Its programs used, by one count, 20 supervision trees. It was built by about 60 programmers, most with no previous experience of functional or concurrent languages. It was announced in March 1998. By Armstrong's 2007 account, it had grown to 2.6 million lines of Erlang, was "highly reliable," and took code changes without stopping.

Here is the irony. In February 1998, a month before that launch, Erlang was banned inside Ericsson Radio Systems. In December it was released as open source, and most of its creators left to start their own company. The language their employer had sidelined went on to carry message brokers and chat services far beyond telephones. And the head chef idea is now everywhere: the platform that restarts your crashed container without asking is the same lesson in different clothes.

### From another field: the car that was meant to crumple

For the first half of the twentieth century, the common belief about car safety was simple: make the body as rigid as possible. A stronger car, surely, was a safer car. The trouble was physics. In a crash, a rigid car stops almost instantly, and so does everything inside it, including the people.

Béla Barényi, an engineer at Mercedes-Benz, broke with that belief. On 23 January 1951, a patent was filed for his idea: divide the car into zones with different jobs. The front and rear would be built to crush in a controlled way, soaking up the energy of the crash. Between them sat a very rigid cell for the passengers. In 1959 the design reached series production in the Mercedes "Fintail" saloons, and the principle went on to become an industry standard.

Barényi did not try to make crashes impossible. He accepted that they would happen and decided in advance what should break, and what must not. Erlang did the same. The process is the crumple zone. The supervisor and the rest of the system are the passenger cell.

### Why this law bites harder now

When code is cheap, the amount of code grows faster than anyone can review it. More services, more generated glue, more paths no human has walked. You will not inspect your way to zero bugs. The judgment that matters is the one Barényi and Armstrong made: where are the boundaries, what is allowed to fail, who notices, and what gets restarted from a known good state. A machine can write the handler. Deciding the shape of the failure is still your job.

### How to practise it

- **Draw the crumple zones first.** Before writing code, mark which components may fail and restart freely, and which must never lose state.
- **Isolate by default.** Prefer workers that share nothing and talk through messages or queues, so one fault cannot corrupt its neighbours.
- **Give every worker a supervisor.** Something outside the worker must notice the failure and restart it, with limits so a crash loop escalates instead of spinning forever.
- **Make restarts cheap and boring.** Keep start-up fast and idempotent, so a clean restart is the normal path, not a crisis.

### At your desk

In broadband access and control-plane work, a single misbehaving device adaptor, a slow device link or a malformed config push should never take down the controller for thousands of subscribers. Run each device session or southbound connection in its own isolated worker, with a supervisor that restarts it with back-off and reports the restart as a metric. Keep the real state, such as intended configuration, in a durable store, so a restarted worker can rebuild from it rather than from memory. Then test it the honest way: kill workers on purpose in staging and watch whether anyone downstream notices.

### Sources

- J. Armstrong, "A History of Erlang," HOPL III, 2007: https://www.labouseur.com/courses/erlang/history-of-erlang-armstrong.pdf
- J. Armstrong, *Making Reliable Distributed Systems in the Presence of Software Errors*, PhD thesis, KTH, 2003: https://erlang.org/download/armstrong_thesis_2003.pdf
- Erlang/OTP documentation, "Supervisor Behaviour": https://www.erlang.org/doc/system/sup_princ.html
- Mercedes-Benz Classic Notes 1/2026, "Barényi patent for the safety bodywork": https://media.mercedes-benz.com/en/article/a46ba4bd-44a0-4e65-98b6-6ac83a38ff20


*This is Law 7 of "When Code Is Cheap," a 15-part series on the ideas that won and lost in networks and software, and what they teach engineers when code is no longer the hard part. Follow along for Law 8: "Say 'Not Yet' Until the Price Is Right," how a language's designers refused the feature everyone demanded for more than a decade, and why the wait made the answer better.*
