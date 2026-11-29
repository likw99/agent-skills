# Hook & Cliff, through its MCP server

This one does not generate video. It gives Claude this week's lanes, the season formulas, episode prices, and (on the Creator plan) a place to keep the series and its continuity between chats and machines.

- **Claude apps:** Settings → Connectors → add a custom connector with the URL `https://www.hookandcliff.com/api/app/mcp`, then sign in with your Hook & Cliff account. Sign in once on the website first if you never have.
- **Claude Code:** with a Hook & Cliff API key (create one under your account's profile, API Keys), run `claude mcp add --transport http hookcliff https://www.hookandcliff.com/api/app/mcp --header "Authorization: Bearer <your key>"`.
- **Tools:** `find_lanes`, `check_premise`, `season_formulas`, `estimate_cost` (everyone; Free gets the top lanes and starter formulas), `list_series`, `get_series`, `start_series`, `save_continuity` (keeping a series needs the Creator plan).
- **Continuity:** read the series with `get_series` at the start of a session; save each episode's state with `save_continuity`, passing the version you read. If it says another session saved since, read again, merge, save.
- Nothing here spends your video credits.
