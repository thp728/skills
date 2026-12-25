# Sources

Where each skill in this repo came from. Every skill has a section here, named after its folder in
`skills/`. A skill I wrote from scratch says so in one line.

Each source gets one entry:

```md
## <skill-name>

- <owner>/<repo>, `<path to the file or folder>` at commit `<full 40-character SHA>`
  - Taken: <what this skill took from it, and what it changed>
  - Copyright: <the copyright line from that repo's license, copied exactly>
```

Recording the full commit means an upstream change can be reviewed by fetching the source at that
commit and at the new one and comparing. The license text for each source repo is in
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## domain-modeling

- mattpocock/skills, `skills/engineering/domain-modeling/` at commit `688f28b1fffc493a91d0d92f4a41ec1a8a853194`
  - Taken: `SKILL.md`, `GLOSSARY-FORMAT.md`, `ADR-FORMAT.md` and `agents/openai.yaml`. Added
    `license`, `compatibility` and `metadata.project-files` to the frontmatter. Everything else is
    unchanged.
  - Copyright: Copyright (c) 2026 Matt Pocock

## grilling

- mattpocock/skills, `skills/productivity/grilling/` at commit `688f28b1fffc493a91d0d92f4a41ec1a8a853194`
  - Taken: `SKILL.md` and `agents/openai.yaml`. Kept the design tree, rounds, frontier, fact
    finding and done rule. Changed the round format to a heading per question, with options and a
    recommendation on their own lines, `---` between questions, no emojis, numbers that run across
    the session, and answers by "yes" or an option's letter. Added the opening docs question, which
    writes the glossary and ADRs when the session shapes software in a code repository, and
    otherwise the place's own format, including an issue or task outside the filesystem; the
    "I don't know" research step, which asks the question again with pros and cons; section
    headings; a description that mentions the docs; and `license` and `compatibility` in the
    frontmatter. `agents/openai.yaml` is unchanged.
  - Copyright: Copyright (c) 2026 Matt Pocock
- mattpocock/skills, `skills/engineering/grill-with-docs/` at commit `688f28b1fffc493a91d0d92f4a41ec1a8a853194`
  - Taken: loading `domain-modeling` alongside grilling, which became the "yes" answer to the
    opening docs question. The skill itself isn't copied.
  - Copyright: Copyright (c) 2026 Matt Pocock
- mattpocock/skills, `skills/productivity/grill-me/` at commit `688f28b1fffc493a91d0d92f4a41ec1a8a853194`
  - Taken: grilling without docs, which became the "no" answer to the opening docs question. The
    skill itself isn't copied.
  - Copyright: Copyright (c) 2026 Matt Pocock
