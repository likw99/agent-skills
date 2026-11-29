# Shot spec

One shot is one generation in the user's tool. `shots/NN.json` is a list of these objects:

| Field | Required | Rule |
|---|---|---|
| `id` | yes | `NN-SS`, episode and shot number, e.g. `03-07` |
| `characters` | yes | Names exactly as in `bible.json`; at most 6, ideally 1 or 2 |
| `action` | yes | What happens, in the present tense, one or two sentences, at most 600 characters |
| `environment` | yes | Where, and the light |
| `camera` | yes | Framing and movement: close-up, push in, over the shoulder, handheld |
| `style` | yes | The series look from the bible, the same for every shot |
| `ratio` | yes | `9:16` for vertical drama |
| `durationSec` | yes | 5 to 15 for a single generation; 20 or 30 only for a continuous exchange of lines, where the tool allows it |
| `dialogue` | no | At most 8 lines, each `{ speaker, text, delivery }`, each line at most 240 characters |
| `references` | when a character is on screen | `{ character, image }`: the reference recorded in `continuity.md` |
| `avoid` | no | What must not appear |

Habits that save credits:
- One idea per shot. A shot that asks for three actions usually gets one.
- Name the emotion with a visible action ("she grips the table edge"), not an adjective.
- Repeat the outfit and the set in words even when a reference is attached.
- Put the hook's image in the first shot of episode 1, in the first two seconds.
