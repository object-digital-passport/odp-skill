<p align="center"><img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" width="160" alt="ODP mark"></p>

# ODP skill

**🇬🇧 English** · [🇷🇺 Русский](https://github.com/object-digital-passport/odp-skill/blob/main/README.ru.md)

[Install](https://github.com/object-digital-passport/odp-skill#install) · [Skill file](https://github.com/object-digital-passport/odp-skill/blob/main/skills/odp-skill/SKILL.md) · [ODP overview](https://github.com/object-digital-passport)

Give an AI agent a map of the [Object Digital Passport specification](https://github.com/object-digital-passport/specifications): which text is normative, which generation applies, where each rule lives and how to cite it. Copy `skills/odp-skill/` into your agent's skills directory to start.

This repository is not the specification and not an ODP service. The skill is a navigation aid and copies no specification text. The English [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md) on the `main` branch of the specifications repository is the source of truth; if the skill disagrees with it, the specification wins.

## What does the skill help with?

| Question | Where the skill points |
| --- | --- |
| Is this text normative? | Order of authority and claim labels |
| Which generation is this record from? | `chain/generations.json`, never the Passport ID or version byte |
| Where is the rule? | Section index of SPEC.md with "read when" hints |
| How do I cite and check it? | Citation form and a verification checklist |

## Install

Copy `skills/odp-skill/` into `.claude/skills/` (project) or `~/.claude/skills/` (user), or use any Agent Skills installer that accepts a GitHub repository. The skill follows the [Agent Skills](https://agentskills.io) layout: `SKILL.md` plus `references/` loaded on demand.

## Keep it current

```bash
git clone --depth 1 https://github.com/object-digital-passport/specifications /tmp/specifications
node skills/odp-skill/scripts/check-links.mjs /tmp/specifications
```

The script checks that the listed SPEC sections, statuses, `CA-` labels and repository paths still exist. It does not check that the descriptions are still accurate, so re-read changed sections.

## Boundaries

- The skill is a navigation aid. It does not replace reading the specification, and it does not show that any client implements a rule.
- A match with a registry record shows that data matches a registered commitment. Authenticity, ownership and real-world identity need independent evidence.
- Generation facts come from the deployment manifest and independent chain checks, not from this repository.
- The skill was written with AI assistance and has not been independently audited.

## Contribute and license

Open an issue or pull request with the exact section or path that is wrong. Licensed under [MIT](https://github.com/object-digital-passport/odp-skill/blob/main/LICENSE).
