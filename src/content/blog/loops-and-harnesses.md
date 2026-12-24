---
title: "Loops and Harnesses: Let the Agent Check Its Own Work"
description: "A plain-English guide to agent loops and harnesses — how to give an AI a real check so it can verify its own work, and the workshop rules that keep it safe."
pubDate: 2026-12-24
category: modern-ways
tags:
  - modern-ways
  - loops
  - harnesses
  - agent-loops
  - cursor
draft: false
heroImage: /images/blog/loops-and-harnesses/header.jpg
heroImageAlt: "Header illustration for Loops and Harnesses: Let the Agent Check Its Own Work"
---

*Modern Ways of Working · Part 2 · ~8 min read*

In [Part 1](/blog/modern-ai-workflows-beginner-map/), we drew a map of five building blocks — prompt, skill, loop, harness, and swarm — and built a first `SKILL.md`. Today we zoom in on the two in the middle: **loops** and **harnesses**.

If you have ever asked an AI to fix a bug, read its confident "Done! I fixed the issue," and then watched your build fail, you already know why these two matter. The agent was not lying on purpose. It simply had no way to *know* whether the fix worked.

A **loop** gives the agent that way of knowing. A **harness** is the safe, well-lit workshop around the loop. Together, they are the difference between an assistant that guesses and one that verifies.

As in Part 1, we will use Cursor for the hands-on part. *(A naming note: Cursor's coding app was renamed **Grok Build** at the end of November 2026. The core experience and the `.cursor/` folders are the same, so everything below applies whichever name your app shows.)*

---

## Part A: What a Loop Really Is

Think about how *you* fix a bug. You rarely get it right in one edit. You change something, run the tests, read what failed, and try again. That cycle is the loop:

**Plan → Act → Check → Repeat**

The important word is **Check**. Without a check, the loop has nothing to react to, and the agent can only report what it *intended* to do.

### A tiny example: a price calculator

Here is a small Go function that is supposed to apply a percentage discount:

```go
// Total returns the price for qty items after a percentage discount.
func Total(price float64, qty int, discountPct float64) float64 {
	return price*float64(qty) - discountPct
}
```

And here are the tests that describe what "correct" means:

```go
func TestTotal(t *testing.T) {
	cases := []struct {
		name        string
		price       float64
		qty         int
		discountPct float64
		want        float64
	}{
		{"no discount", 100, 2, 0, 200},
		{"ten percent off", 100, 2, 10, 180},
		{"full discount", 50, 3, 100, 0},
		{"negative quantity", 100, -1, 0, 0},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			if got := Total(c.price, c.qty, c.discountPct); got != c.want {
				t.Errorf("Total(%v, %v, %v) = %v, want %v", c.price, c.qty, c.discountPct, got, c.want)
			}
		})
	}
}
```

You do not need to know Go to follow along. The tests just say: two items at 100 with no discount should be 200, with 10% off should be 180, and so on.

Now watch what happens when the agent is allowed to run `go test ./...` after each change:

![Animation of an agent looping through three passes on a small Go price function: the first check fails with three failing tests, the second fails with one, and the third passes](/images/blog/loops-and-harnesses/loop-iterations.gif)

- **Pass 1 — Check fails.** Three tests fail. The output literally says `Total(100, 2, 10) = 190, want 180`. The discount was *subtracted* instead of applied as a percentage.
- **Pass 2 — Check fails again, but less.** The agent fixes the percentage math. Now only one test fails: `Total(100, -1, 0) = -100, want 0`. A negative quantity slipped through.
- **Pass 3 — Check passes.** The agent adds a guard for negative quantities. All four tests pass, and the loop stops.

*(I ran these three versions myself with Go, so the outputs in the animation are the real test results.)*

Notice what made this work: the failing test output is **specific**. It names the input, what came out, and what was expected. That is exactly the feedback the agent needs to plan its next move.

---

## Part B: What Makes a Good Check

A loop is only as good as its check. A good check has three properties:

1. **It is a command, not an opinion.** `go test ./...`, `npm test`, `pytest`, `cargo test`, `golangci-lint run`, or even `make build`. The result is pass or fail, not "looks good to me."
2. **It fails loudly and specifically.** Good failure messages tell the agent *where* and *why*. A vague failure leads to vague fixes.
3. **It is fast.** If the check takes ten minutes, the loop crawls. A quick unit test suite that runs in seconds lets the agent iterate freely.

If your project has no tests yet, that is okay. Ask the agent to **write the tests first** for the behavior you care about, review them yourself, and only then ask it to make them pass. You stay the judge of what "correct" means; the agent does the grinding.

![Diagram comparing a weak check with a strong check, and listing three ways a loop can cheat](/images/blog/loops-and-harnesses/diagram-good-check.png)

### Three ways a loop can go wrong

Loops are powerful, but they can be gamed or wander off. Watch for these:

- **Editing the test instead of the code.** The easiest way to make a failing test pass is to change the expected value. Tell the agent not to, and glance at the diff to confirm the tests were not weakened.
- **Declaring victory without running anything.** If the agent says "all tests should pass now" but never shows the command output, ask it to run the check and paste the result.
- **Looping forever on the same mistake.** Sometimes the agent keeps trying small variations of a fix that does not work. A sensible limit — "if it still fails after a few attempts, stop and explain what you tried" — saves time and credits.

---

## Part C: The Harness — the Workshop Around the Loop

A model on its own is text in, text out. The **harness** is everything around it: the editor, access to your files, the terminal, your tests, your project instructions, and the rules about which commands may run without asking you.

![Diagram of the harness as layers around the model: project instructions, real checks, command approvals, and you reviewing the diff](/images/blog/loops-and-harnesses/diagram-harness.png)

Here is a simple way to picture it as layers:

| Layer | What it does | Where it lives in Cursor |
| --- | --- | --- |
| **Project instructions** | Tells the agent how this repo works and how to verify its work | `AGENTS.md` in the project root, or rules in `.cursor/rules/` |
| **Real checks** | Gives the loop something objective to pass or fail | Your tests, linter, and build commands |
| **Command approvals** | Decides which terminal commands run automatically and which wait for you | Run Modes, plus an optional `.cursor/permissions.json` |
| **You** | The final reviewer of the diff before anything is committed or merged | Your git history and pull request review |

You do not need every layer on day one. Instructions plus a real check already get you most of the benefit.

---

## Try It: A Loop and Harness Walkthrough in Cursor

Let's set this up on the tiny price calculator. The same steps work on a real project.

### Step 1: Start with a check that fails

Put the buggy `Total` function and the tests above in a small folder with a `go.mod`. Run the check once yourself so you know the starting point:

```bash
go test ./...
```

You should see three failing subtests. That failure is not a problem — it is the starting line of the loop.

### Step 2: Write down the workshop rules in `AGENTS.md`

Create a file named `AGENTS.md` in your project root. It is plain Markdown, with no special format, and Cursor reads it automatically:

```markdown
# Project instructions

## How to verify your work
- After changing code, run: go test ./...
- Keep going until all tests pass, then show me the final test output.
- If tests still fail after 4 attempts, stop and explain what you tried.

## Guardrails
- Do not edit, delete, or skip tests to make them pass. If a test looks wrong, ask me first.
- Do not run git commit, git push, or any command that changes files outside this project.
- Keep changes small and focused on the failing tests.
```

If you prefer Cursor's structured rules, you can put the same text in a file under `.cursor/rules/` instead. One detail to know: project rules there must end in `.mdc` (for example `.cursor/rules/verify.mdc`) and start with a small frontmatter block such as `alwaysApply: true`. A plain `.md` file in that folder is ignored by the editor. For a beginner, `AGENTS.md` is the simpler choice.

### Step 3: Decide which commands may run on their own

By default, terminal commands the agent wants to run need your approval. That is a good default while you are learning, because you see every command before it runs.

As you get comfortable, Cursor's **Run Modes** (in **Settings > Agents > Approvals & Execution**) let you choose how much runs automatically:

- **Auto-review** runs allowlisted commands right away, runs other shell commands in a restricted sandbox when it can, and uses an automatic reviewer for the rest.
- **Allowlist** only runs commands you have explicitly allowed without asking.
- **Run Everything** runs every tool call automatically. Skip this one for now.

For a tight, predictable loop, a small allowlist is easy to reason about. You can keep it in a file at `.cursor/permissions.json` and commit it so teammates get the same setup:

```json
{
  "terminalAllowlist": [
    "go test",
    "go vet",
    "git diff",
    "git status"
  ]
}
```

This says: running tests and reading the diff can happen without interrupting you. Anything else still waits for your approval. Cursor also has separate protections that ask before the agent deletes files or writes outside your project, which is worth leaving on.

### Step 4: Ask for the fix, and ask for the loop

Open the project in Cursor and ask the agent in plain English:

> "The tests in price_test.go are failing. Fix Total so they pass. After each change, run go test ./... and use the failures to decide your next edit. Do not change the tests. When everything passes, show me the final test output and a summary of what you changed."

Because `AGENTS.md` already contains your verification rules, you can also keep the request short: *"Fix the failing tests in price_test.go."* The saved instructions fill in the rest — the same idea as the `SKILL.md` playbook from Part 1.

### Step 5: Watch the loop, then review like an engineer

As the agent works, you will see it edit the file, run `go test ./...`, read the failures, and edit again — the three passes from the animation. When it finishes, do not just trust the green result. Check three things:

1. **Did the tests actually run?** Look for the real `PASS` output, not just a claim.
2. **Did the tests stay the same?** The diff should change `price.go`, not quietly rewrite `price_test.go`.
3. **Is the fix sensible?** A guard like `if qty < 0 { return 0 }` makes sense. A strange special case that only satisfies one test deserves a question.

If something is off, you can undo the agent's edits with Cursor's checkpoints, or simply use git, which remains your permanent safety net.

---

## Common Beginner Mistakes

- **No check at all.** "Make this better" gives the loop nothing to measure. Name the command that proves success.
- **A check that is too slow or too broad.** Start with the tests for the part you are changing, then run the full suite at the end.
- **Huge instructions files.** Keep `AGENTS.md` short. Add a rule only when you notice the agent making the same mistake twice.
- **Approving everything blindly.** Approvals are there so you stay in control. Loosen them gradually, for commands you understand.

---

## Where to Start This Week

1. **Pick one small task** in a project that already has tests.
2. **Add a short `AGENTS.md`** with the command that verifies your work and a rule not to edit tests.
3. **Ask the agent to fix or build something and to keep going until the check passes.**
4. **Review the diff**, paying attention to whether the tests changed.

Once you have watched a loop fix its own mistake using real test output, the buzzwords stop feeling mysterious. You are simply giving a capable assistant the same habit every good engineer already has: run the check before you say "done."

In the next post in **Modern Ways of Working**, we will look at how skills, loops, and harnesses fit together into a repeatable daily workflow — and when it finally makes sense to bring in more than one agent.