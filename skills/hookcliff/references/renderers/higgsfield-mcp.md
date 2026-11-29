# Higgsfield, through its MCP server

- Connect: add `https://mcp.higgsfield.ai/mcp` as a custom connector in Claude (Settings → Connectors) and sign in. Generations made through MCP spend your Higgsfield credits, like the web app.
- References: upload each character's reference sheet once and reuse it by name in every shot (Higgsfield calls reusable references Elements). Record the element name in `continuity.md`.
- Prompt: one shot per generation. Start with the characters and their outfits, then the action, the environment and light, the camera, and the series look. Add the dialogue lines in quotes with the speaker, if the model you chose speaks.
- Batches: ask for a yes before every batch (step 7). Generate one shot first in a new set or with a new character, check it, then the rest.
- Check the model's clip lengths and credit cost in Higgsfield before a batch; `references/prices.md` is dated.
