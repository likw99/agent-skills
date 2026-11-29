# Series bible

`bible.json` follows `../assets/bible.schema.json`; `scripts/validate_bible.mjs` checks it. Every later step reads it.

- **cast:** 2 to 8 characters, each with a unique `name` and a `look` written to be drawn (age, face, hair, build, one signature outfit) and a `voice` (pitch, pace, accent, manner). The look is what the reference sheet is generated from.
- **episodes:** at least 3 rows of `{ number, title, beat, cliffhanger }`; the season plan in `season.md` can be longer.
- **paywallEpisode:** the first episode behind the paywall. The strongest cliffhanger goes on the episode before it.
- **hook:** the image of episode 1's first three seconds.
- **look:** one line that every shot's `style` repeats.
