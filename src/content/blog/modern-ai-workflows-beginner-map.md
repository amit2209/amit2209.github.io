---
title: "A Beginner's Map of Modern AI Workflows (and Why SKILL.md Outlives Every New Model)"
description: "A plain-English map of prompts, skills, agent loops, harnesses, and swarms — and why SKILL.md is the highest-leverage habit that outlives every new model."
pubDate: 2026-12-22
category: modern-ways
tags:
  - modern-ways
  - skills
  - agent-loops
  - workflows
  - cursor
draft: false
heroImage: /images/blog/modern-ai-workflows-beginner-map/header.jpg
heroImageAlt: "Header illustration for A Beginner's Map of Modern AI Workflows"
---

*Modern Ways of Working · Part 1 · ~7 min read*

If you open your feed on any given Tuesday, there is a new frontier model, a new benchmark chart, and three new buzzwords people are using as if everyone already agreed on what they mean: *skills*, *agent loops*, *harnesses*, *swarms*.

It is exhausting. Even if you have been writing production code for years, it is easy to feel like you blinked for two weeks and fell behind.

Here is the relief: **you do not need to chase every model release.** Models are engines. They get faster and smarter every few months, and you can swap them out with a dropdown. What actually changes how you work — and stays useful next year — are the **workflows** you build around them.

This is the first post in **Modern Ways of Working**, a plain-English series for engineers who want practical AI habits they can actually use at work, starting from scratch. No hype, no assumptions that you already know the vocabulary.

Today we will draw a simple map of five terms you keep hearing, zoom in on `SKILL.md`, and build your first working skill in Cursor in about five minutes.

---

## The Five Building Blocks, in Plain English

Almost everything people call "modern AI engineering" fits into five layers. You do not need all five on day one. Most useful work happens in the first three.

![Five Building Blocks of Modern AI Workflows](/images/blog/modern-ai-workflows-beginner-map/diagram-workflow-map.png)

Let's walk through each one with a tiny example.

### 1. Prompt — *a one-off request*
A **prompt** is a single message you type to an AI to get an answer right now.

> *Tiny example:* "Explain why this Go function leaks a goroutine when the client disconnects."

Prompts are great for quick questions and one-time tasks. The downside is that a good prompt lives in your head (or buried in last week's chat history). Next time you need the same result, you end up typing the same instructions all over again.

### 2. Skill (`SKILL.md`) — *a reusable playbook*
A **skill** is a plain Markdown file — usually named `SKILL.md` — that captures how you want a repeatable task done. Instead of re-explaining your rules in every chat, you save them once in a folder in your repo.

> *Tiny example:* A `pr-summary` skill that always reads your git diff and writes a pull request description with the exact four sections your team expects.

We will zoom in on `SKILL.md` in a moment, because it is the single highest-leverage habit a beginner can adopt.

### 3. Loop — *a self-checking cycle*
In early AI chat tools, you asked a question and got one shot at an answer. If the code did not compile, *you* had to copy the error, paste it back, and ask again.

An **agent loop** automates that back-and-forth. The agent works in a cycle: **Plan → Act → Check → Repeat**. It makes a change, runs a real check (like your test suite or linter), reads the failure if there is one, and keeps iterating until the check actually passes.

![Animated diagram showing an agent loop fixing a bug across two passes: Plan, Act, Check, Repeat](/images/blog/modern-ai-workflows-beginner-map/agent-loop.gif)

Notice why a loop beats a smarter model answering in one shot: **real feedback fixes mistakes.** Even a great engineer runs `go test` before opening a PR. A loop lets the agent do the same thing.

### 4. Harness — *the workshop and guardrails*
A model by itself is just text in, text out. A **harness** is everything wrapped around the model so it can do safe, reliable work: the editor or CLI, access to your files, the terminal commands it is allowed to run, your test suite, and permissions that stop it from doing something destructive.

> *Tiny example:* Giving an agent access to a local repo, a test runner, and read-only logs — while blocking it from pushing straight to `main` or touching production databases.

When people say "the harness matters more than the model," they mean this: a good model inside a messy environment guesses blindly; a decent model inside a clear workshop with fast tests gets real work done.

### 5. Agent Swarm — *a small team of specialists*
A **swarm** (or multi-agent workflow) is simply more than one agent working on a larger job — either in parallel or by handing work off from one role to the next.

> *Tiny example:* After a feature branch is ready, one agent writes edge-case unit tests, a second updates the README, and a third reviews the diff for security issues.

A quick word of honesty: **you do not need swarms to start.** Just like in human engineering, splitting work across multiple people only helps once the task is big enough to justify the coordination. Start with one agent, clear skills, and a tight loop.

---

## Zooming In: What `SKILL.md` Actually Is

If you have heard engineers mention `SKILL.md` recently, it can sound like a complicated framework. It is not. It is literally a folder containing one Markdown file.

![Diagram showing how SKILL.md works from saving the file to consistent output, with progressive disclosure](/images/blog/modern-ai-workflows-beginner-map/diagram-skill-flow.png)

A `SKILL.md` file has two parts:

1. **A tiny YAML header at the top** with two required fields:
   - `name`: a short lowercase identifier (like `pr-summary`) that matches the folder name.
   - `description`: one or two sentences explaining *what* the skill does and *when* the agent should use it.
2. **Plain Markdown instructions below it** — written the same way you would onboard a new teammate.

Why does this matter so much? Two reasons:

- **Progressive disclosure keeps things fast.** You might eventually have twenty skills in a repo. Cursor does not dump all twenty files into every chat. At startup, the agent only sees each skill's short `name` and `description`. When your request matches a skill, the agent opens that full `SKILL.md` and follows it.
- **It outlives today's model.** Because a skill is just a plain text file in Git (following the open Agent Skills format), it does not break when a better model arrives next quarter. You keep your playbook; the newer model just executes it even better.

---

## Try It in 5 Minutes: Your First `SKILL.md` in Cursor

The best way to understand skills is to build one for a small, boring task you already do every week. Let's build a `pr-summary` skill that turns your current branch changes into a clean pull request description.

### Step 1: Create the skill folder in your project

In your project root, create this folder and file:

```text
.cursor/
└── skills/
    └── pr-summary/
        └── SKILL.md
```

*(Tip: Cursor automatically discovers project skills in `.cursor/skills/` as well as `.agents/skills/`. Using `.cursor/skills/` inside a repo lets you commit the skill to Git so teammates get it too.)*

### Step 2: Paste your playbook into `SKILL.md`

```markdown
---
name: pr-summary
description: Drafts a concise, structured pull request summary from the current git diff. Use when the user asks for a PR description, PR summary, or change summary before opening a pull request.
---

# PR Summary

Write a clear, honest pull request description based on the actual diff in this branch.

## Steps

1. Inspect the git diff against the base branch (do not guess what changed).
2. Summarize the changes using the exact four headings below.
3. Keep each section short and scannable. Avoid filler words.

## Output Format

### Summary
One or two plain sentences explaining *why* this change exists.

### What Changed
- Bullet list of the concrete code or config changes.

### How It Was Tested
- List the exact tests or checks that were run (or clearly state "Not yet run").

### Risks & Rollback
- Note any edge cases, migrations, or how to safely revert if needed.
```

Notice how readable that is. There is no special programming language to learn — just clear instructions and a crisp `description` so the agent knows when to reach for it.

### Step 3: Use it in Cursor

Open your project in Cursor, make a small edit on a branch (or use any existing branch with uncommitted or recent changes), and ask the agent in plain English:

> "Write a PR summary for my current branch."

Because your request matches the `description`, Cursor's agent can pick up `pr-summary` automatically. If you want to trigger it explicitly, you can also type `/pr-summary` directly in chat.

### Step 4: Notice what changed

The first time you run it, you get a clean PR description. The *fifth* time you run it — or the first time a teammate runs it on a different model six months from now — you get the **same** clean PR description, without anyone hunting through Notion or pasting a giant prompt from Slack.

If you do not like one detail (say, you want a "Screenshots" section for UI changes), you edit one line in `SKILL.md`. Now your workflow is permanently upgraded.

---

## Where to Start This Week

If all of this feels new, keep your first week deliberately small:

1. **Keep using prompts** for quick questions and exploration.
2. **Pick one repeatable annoyance** — writing PR summaries, reviewing error handling, drafting release notes, writing table-driven Go tests — and turn it into a single `SKILL.md`.
3. **Give your agent a real check** (a test command or linter) so it can work in a loop instead of guessing once.

Ignore the noise about complex swarms until you have felt how much calmer work gets with just **Skills + Loops**.

In the next post in **Modern Ways of Working**, we will look closer at **Loops and Harnesses** — how to structure your repo and tests so an agent can verify its own work reliably without going off the rails.