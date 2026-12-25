---
name: grilling
description: Grill the user relentlessly about a plan, decision, or idea, and write down the decisions as you go when the user wants them. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
license: MIT
compatibility: Designed for agents that can run sub-agents and search the web.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

## Docs

Before the first round, settle whether this session also writes down its settled terms and decisions as they land, and where:

- If the user, or the skill that loaded this one, already said whether to write docs, follow that.
- If there's nowhere to write, neither a folder nor an issue tracker or task app the host can reach, don't write docs and don't ask.
- Otherwise ask it alone, as Q1, in the question format below but without the round intro, and wait for the answer. An "I don't know" here takes your recommendation.

The docs take the form that fits the topic and the place. Read the place's `AGENTS.md`, `README` or existing notes to find where it keeps plans and decisions, which may be outside the filesystem, and in what format:

- **The session shapes software in a code repository**, such as a feature, a domain concept or an architecture choice: the glossary and ADRs. On a yes, load the `domain-modeling` skill and follow it for the rest of the session.
- **Anything else**, such as a personal goal in a notes vault, a piece of writing, or a non-software topic raised inside a code repository: the place's own format for plans and decisions, such as a note for the goal with its decisions and open questions. A notes vault kept in git is still not a code repository. If the place has no convention, propose one Markdown file named for the topic. Update it as each decision lands.
- **A record outside the filesystem**, such as an issue in GitHub, Azure DevOps or Jira, or a task in a to-do app: its description or a comment, in the format the place uses. Use a tool or connection the host already has, and if none can write to it, propose a local file instead. Write it once, when the session is done, and show the user the text first: every remote edit can notify people.

Name the target, the file or record, and its format in the question, so a yes accepts a concrete target.

Recommend yes when the session settles something the user will come back to, such as a feature, a domain concept, an architecture choice, or a goal or plan they'll act on over weeks, or when the place already keeps records like these. When the session is about an existing issue or task, recommend recording it there. Recommend no for a quick one-off choice, or when the result is a message the user will send.

## Rounds

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question, give its options and your recommended answer. Then wait for the user's answers before the next round.

Number questions across the whole session, so each number names one question. Open every round with a line reminding the user that "I don't know" is a valid answer. Format a round like so:

```
**Round <n>.** Answer each question by number: "yes" takes my recommendation, or name another option's letter. "I don't know" is a fine answer: I'll look up standard practice for this case and bring back a recommendation.

### Q1. <question title>

<question body, one or more paragraphs, ending in the question>

- **A. <option>.** <what it gives, and what it costs>
- **B. <option>.** <what it gives, and what it costs>

**Recommendation:** <option letter>. <why>

---

### Q2. <question title>

<question body>

- **A. <option>.** <what it gives, and what it costs>
- **B. <option>.** <what it gives, and what it costs>

**Recommendation:** <option letter>. <why>
```

Put the title, the body, each option and the recommendation on their own lines, and separate questions with `---`. Write plain text, with no emojis.

Word each question so "yes" accepts your recommended answer. The user can also answer with another option's letter.

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

## Facts

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent with a fresh context window to find it; don't ask the user for anything you could look up yourself. The _decisions_ are the user's: put each to them and wait.

When the user answers "I don't know", dispatch a research sub-agent with a fresh context window, or do the research yourself if the host can't run sub-agents. It searches the web for the standard practice in this case and returns what it found with its sources. If the host has no web search, say so and work from what you already know. Ask the question again in the next round, adding what the research found and its sources to the body, listing each option's pros and cons, and ending with your recommendation:

```
- **A. <option>.**
  Pros: <what it gives>
  Cons: <what it costs>
- **B. <option>.**
  Pros: <what it gives>
  Cons: <what it costs>

**Recommendation:** <option letter>. <why, in light of the research>
```

## Done

The session is done when the frontier is empty: every branch of the design tree visited, every fact looked up, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.
