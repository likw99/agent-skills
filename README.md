# Agent Skills

This repository contains skills for Agents.

## Installation

Install all skills from this repository:

```bash
npx skills add likw99/agent-skills
```

General form:

```bash
npx skills add <owner/repo>
```

Install one skill, or install a skill as a Claude Code plugin from this repository's marketplace:

```bash
npx skills add likw99/agent-skills --skill hookcliff
```

```text
/plugin marketplace add likw99/agent-skills
/plugin install hookcliff@likw99-skills
```

After installation, invoke a skill by name in your agent prompt, for example:

```text
Use $domain-research to find available domains for my startup idea.
```

## Available Skills

### [llm-daily](skills/llm-daily/SKILL.md)
**Description:** Generates and publishes a daily AI/LLM newsletter by curating research, open-source trends, product launches, and industry news from multiple sources.

**Usage:**
- "Give me today's LLM briefing."
- "Publish today's LLM Daily newsletter."

### [geo](skills/geo/SKILL.md)
**Description:** Optimizes websites, docs, products, and brands for AI answer engines, citations, crawler access, llms.txt, structured data, and GEO/AEO visibility.

**Usage:**
- "Audit my site for GEO."
- "Make our docs show up better in ChatGPT Search and Perplexity."

### [sync-trending](skills/sync-trending/SKILL.md)
**Description:** Monitors technology trends (GitHub, etc.), contextualizes them against the user's project, and autonomously verifies them through installation and testing.

**Usage:**
- "What are trending repos this week?"
- "Sync me on trending tech."

### [domain-research](skills/domain-research/SKILL.md)
**Description:** Researches and ranks available domain names for a business idea using Cloudflare availability/pricing checks, search-engine signal/noise, traffic-intent analysis, and brand-risk diligence.

**Usage:**
- "Find me the best available domains for this startup idea."
- "Check whether these domains are worth buying."

### [seedance-2-0-prompt-guide](skills/seedance-2-0-prompt-guide/SKILL.md)
**Description:** Drafts, improves, and reviews BytePlus Dreamina Seedance 2.0 video-generation prompts using the official prompt guide patterns.

**Usage:**
- "Write a Seedance 2.0 prompt for this product video."
- "Improve this Seedance prompt with image and video references."

### [code-roast](skills/code-roast/SKILL.md)
**Description:** Roasts a codebase with a brutally honest, funny audit and shareable report card. Grades it A+ to F across 9 shame categories with wit, specific file callouts, and actionable fixes.

**Usage:**
- "Roast my code."
- "How bad is my codebase?"

### [dev-card](skills/dev-card/SKILL.md)
**Description:** Generates a shareable Developer Identity Card from any git repo. Analyzes commit history, language breakdown, and coding patterns to assign a developer archetype (e.g. "The Midnight Architect", "The Dawn Deployer") with a personality tagline and stats.

**Usage:**
- "Make my dev card."
- "What's my developer archetype?"

### [trustskills](skills/trustskills/SKILL.md)
**Description:** Provides a trust decision before installing a skill from a URL or repository by checking against a list of trusted distribution channels and official roots.

**Usage:**
- "/trustskills https://github.com/likw99/agent-skills"
- "Is this skill source official?"

### [hookcliff](skills/hookcliff/SKILL.md)
**Description:** Plans and runs an AI short drama (vertical micro drama) series with your own video tool: picks a story lane from this week's data, writes a series bible with a locked cast, plans the season, writes shots for Higgsfield, OpenArt, Pollo, Dreamina or the Seedance API, and prices each episode before anything is generated. Plans only; never generates video. Traditional Chinese: [hookcliff-zh](skills/hookcliff-zh/SKILL.md). Also a Claude Code plugin with a live-data connector: see [plugins/hookcliff](plugins/hookcliff/README.md).

**Usage:**
- "Plan an AI drama series."
- "What will a 90-second episode cost on Higgsfield?"

## Structure
- `skills/`: Source code for skills.
- `plugins/`: Skills packaged as Claude Code plugins (listed in `.claude-plugin/marketplace.json`).
- `specs/`: Design specifications for skills.
