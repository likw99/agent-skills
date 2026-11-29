# Hook & Cliff showrunner skill

Version 2026.48.1. Plan an AI drama series with your own Claude and your own video tool; price every episode before you generate it.

## Install

- **Claude Code:** unzip into `~/.claude/skills/` (all your projects) or `.claude/skills/` in one project, so you have `.claude/skills/hookcliff/SKILL.md`. Start Claude Code and say "plan an AI drama series".
- **Claude apps:** Settings → Capabilities → Skills → upload this zip (where your plan offers skills).
- The scripts need Node.js 18 or later.

## Connect your video tool (optional)

See `references/renderers/`. With a tool's MCP server connected, Claude can send each approved batch for you; without one, it writes the prompts and you paste them.

## Updates

The lanes and prices are rebuilt weekly. Download the latest from https://www.hookandcliff.com/skill.
