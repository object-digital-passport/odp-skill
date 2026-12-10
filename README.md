# ODP spec navigator

A public [Agent Skill](https://agentskills.io) that helps AI agents find their way around the [Object Digital Passport specification](https://github.com/object-digital-passport/specifications): what is normative, where things live, how generations differ, and how to cite and verify.

It is a **navigation aid only**. It copies no specification text. The `main` branch of the specifications repository and the approved specification there are the source of truth; if this skill disagrees with them, they win.

## Install

Copy `skills/odp-spec-navigator/` into your agent's skills directory (for example `.claude/skills/` or `~/.claude/skills/`), or use any Agent Skills installer that accepts a GitHub repository.

## Keep it current

```bash
git clone https://github.com/object-digital-passport/specifications /tmp/specifications
node skills/odp-spec-navigator/scripts/check-links.mjs /tmp/specifications
```

The script checks that listed SPEC sections and paths still exist. It does not check that descriptions are still accurate.

## License

MIT, see [LICENSE](LICENSE).
