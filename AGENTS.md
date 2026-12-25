# Working on skills

This repo holds the maintainer's public agent skills, installed with `npx skills add thp728/skills`.
[README.md](README.md) covers the layout, and its "Where a new skill goes" section decides whether a
skill belongs here at all. Run that test before adding one.

## Adding a skill

1. Copy and edit. Find an existing skill that does the job and copy it into `skills/<name>/`, or
   merge several. Write a skill from scratch only when no source fits, and say which sources you
   checked.
2. Keep the source's name. Rename a copy only when the maintainer asks you to.
3. Record each source in [SOURCES.md](SOURCES.md), and add its repo's license to
   [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) if that repo isn't there yet. Both files open
   with their entry format. Use the full commit SHA you copied from.
4. Show the maintainer the full text of every skill you copied or wrote, and commit it only after
   they have read it all and said yes. Keep each review batch to about 3,000 words, what they can
   read in one sitting.

## Skill folders

- A skill folder holds its `SKILL.md` and the files it links to. Provenance and licenses live at
  the repo root, so an agent running the skill reads only its instructions.
- No file named `metadata.json`. `npx skills` drops it on install.
- A skill links only to skills in this repo, by name. By default it ends by naming the next skill
  to run. It loads another skill inside its own run only when that skill is small and stable.
- Skills never name looped-in. Looped-in depends on these skills, never the reverse.
- Skills name no machines, accounts or private paths. Those go in dotfiles or machine settings.
- Write in plain words and active voice, with no em dashes.

## Upstream changes

Nothing updates automatically. To review an upstream change, fetch the source at the commit
SOURCES.md records and at the new one, compare them, port what's useful by hand, and update the
recorded commit. The repo stores no original source files.

## Checks

`node --test` runs `scripts/check.test.mjs`, which runs the official Agent Skills validator, pinned
there, over every folder in `skills/`. It needs Node 22 or later and
[uv](https://docs.astral.sh/uv/).
