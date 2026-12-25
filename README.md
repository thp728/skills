# skills

My agent skills. Each one is a copy of another author's skill that I've edited, a merge of several,
or one I wrote because nothing existing fit. The workflows in
[looped-in](https://github.com/thp728/looped-in) run these skills one at a time, and each skill
also works on its own.

## Install

```sh
npx skills add thp728/skills
```

Update later with `npx skills update`. A skill here keeps its source's name, so installing it
replaces any skill of the same name you already have, such as one of Matt Pocock's.

## Where a new skill goes

Ask these in order and stop at the first yes:

1. Is it an ordering of other skills for a bigger job? It's a workflow in looped-in.
2. Does it only make sense inside one repo? It goes in that repo's `.agents/skills/`.
3. Does it name specific machines, accounts or private paths? It goes in dotfiles or machine
   settings.
4. Otherwise it goes here.

If a portable skill carries one personal path, split it. Put the method here and the path in
dotfiles or machine settings.

## Layout

- `skills/<name>/` holds one skill, laid out as the
  [Agent Skills specification](https://agentskills.io/specification) describes: its `SKILL.md`,
  the files it links to, and host metadata such as `agents/openai.yaml`.
- [SOURCES.md](SOURCES.md) records where each skill came from: repo, path, commit, what it took and
  the author's copyright line.
- [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) holds each source repo's license once.
- `scripts/` holds the repo check.

Provenance stays at the root, so an agent running a skill never reads it by accident. The repo
keeps no copies of the originals, and nothing syncs from upstream. I review upstream changes and
port the useful ones by hand.

## Checks

`node --test` runs the official [Agent Skills](https://agentskills.io) validator over every skill
folder. It needs Node 22 or later and [uv](https://docs.astral.sh/uv/). The first run downloads
the validator.

## License

My own work is [MIT](LICENSE). Parts copied from other authors stay under their licenses, listed in
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
