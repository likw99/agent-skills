# Hook & Cliff: AI drama showrunner

A free agent skill for making AI short dramas (vertical micro dramas) with your own video tool. Version 2026.48.1.

It picks a story lane from this week's counts of what AI-drama channels post, writes a series bible with a locked cast, plans the season with a cliffhanger every episode, writes the shots for your tool, prices each episode before anything is generated, and keeps a continuity file so faces hold across episodes. It never generates video, images or audio: your own tool does that, with your own credits.

[繁體中文說明](README.zh-Hant.md)

## Install

**Claude Code (plugin, with the live-data connector):**

```
/plugin marketplace add likw99/agent-skills
/plugin install hookcliff@likw99-skills
```

**Any agent that reads skills (Claude Code, Codex, Cursor and others):**

```
npx skills add likw99/agent-skills --skill hookcliff
```

**Claude apps:** download the zip from https://www.hookandcliff.com/skill?utm_source=github and upload it under Settings, Capabilities, Skills.

Then say "plan an AI drama series".

## Live data (optional)

The Hook & Cliff connector adds this week's lanes, a premise check, prices and (on the Creator plan) a series and its continuity kept between chats. In Claude: Settings, Connectors, add custom connector `https://www.hookandcliff.com/api/app/mcp`. The plugin adds it for Claude Code. What it does and stores: https://www.hookandcliff.com/connector

## What is inside

- `skills/hookcliff/`: the skill in English; `skills/hookcliff-zh/`: in Traditional Chinese.
- References: season formulas, the trope vocabulary, this week's lanes, a dated price table for seven tools, notes for each video tool, the shot spec, a publishing checklist.
- Pricing through the connector's `estimate_cost` tool, or from the dated price table. (The `skills/` copy and the download add three Node.js scripts that check the bible and shots and price an episode offline.)

The lanes and prices are rebuilt every week. Prices are read from each vendor's page on the date shown; the vendor's page wins. Lanes are counts of what was posted, not a forecast of views.

## Support and privacy

- Support: support@hookandcliff.com or https://www.hookandcliff.com/support
- Privacy policy: https://www.hookandcliff.com/privacy
- What the connector does and stores: https://www.hookandcliff.com/connector

The skill runs in your agent and sends nothing anywhere itself.

## License

MIT. See NOTICE.md for the open-source projects whose ideas we learned from.
