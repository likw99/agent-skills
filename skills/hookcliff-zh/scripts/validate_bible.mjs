#!/usr/bin/env node
// Check bible.json the way the Hook & Cliff app does. Usage: node scripts/validate_bible.mjs series/<slug>/bible.json
import { readFileSync } from "node:fs"

const file = process.argv[2]
if (!file) { console.error("Usage: node scripts/validate_bible.mjs <bible.json>"); process.exit(1) }
let bible
try { bible = JSON.parse(readFileSync(file, "utf8")) } catch (e) { console.error(`Not readable JSON: ${e.message}`); process.exit(1) }

const errors = []
const warnings = []
const isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v)
const text = (v) => (typeof v === "string" ? v.trim() : "")
const max = (field, value, n) => { if (text(value).length > n) warnings.push(`${field} is over ${n} characters and will be cut.`) }

if (!isObj(bible)) errors.push("The bible is not an object.")
else {
  if (!text(bible.title)) errors.push("title is missing.")
  max("title", bible.title, 120)
  if (!text(bible.logline)) warnings.push("logline is empty.")
  max("logline", bible.logline, 600)
  if (!text(bible.hook)) warnings.push("hook is empty: what does the viewer see in the first three seconds?")
  if (!text(bible.look)) warnings.push("look is empty: every shot's style repeats it.")
  const cast = Array.isArray(bible.cast) ? bible.cast.filter(isObj) : []
  const named = cast.filter((c) => text(c.name) && text(c.look))
  if (named.length < 2 || named.length > 8) errors.push("The bible needs 2 to 8 cast members, each with a name and a look.")
  const names = named.map((c) => text(c.name).toLowerCase())
  if (new Set(names).size !== names.length) errors.push("Two cast members share a name.")
  for (const c of named) {
    if (!text(c.voice)) warnings.push(`${c.name} has no voice: pitch, pace, accent, manner.`)
    if (text(c.look).split(/\s+/).length < 8) warnings.push(`${c.name}'s look is short: age, face, hair, build and one signature outfit.`)
    max(`${c.name}'s look`, c.look, 500)
  }
  const episodes = Array.isArray(bible.episodes) ? bible.episodes.filter((e) => isObj(e) && text(e.beat)) : []
  if (episodes.length < 3) errors.push("The season grid needs at least 3 episodes with a beat.")
  for (const e of episodes) if (!text(e.cliffhanger)) warnings.push(`Episode ${e.number ?? "?"} has no cliffhanger.`)
  const paywall = Number(bible.paywallEpisode)
  if (!Number.isInteger(paywall) || paywall < 1) warnings.push("paywallEpisode is not set; the app would use episode 9.")
}

for (const w of warnings) console.log(`warning: ${w}`)
for (const e of errors) console.log(`error: ${e}`)
if (errors.length) process.exit(1)
console.log(warnings.length ? "The bible passes, with the warnings above." : "The bible passes.")
