#!/usr/bin/env node
// Check an episode's shot list against the shot spec and the bible's cast.
// Usage: node scripts/validate_shots.mjs series/<slug>/shots/NN.json series/<slug>/bible.json
import { readFileSync } from "node:fs"

const [shotsFile, bibleFile] = process.argv.slice(2)
if (!shotsFile) { console.error("Usage: node scripts/validate_shots.mjs <shots.json> [bible.json]"); process.exit(1) }
const read = (f) => { try { return JSON.parse(readFileSync(f, "utf8")) } catch (e) { console.error(`${f}: not readable JSON (${e.message})`); process.exit(1) } }
const shots = read(shotsFile)
const bible = bibleFile ? read(bibleFile) : null
const cast = new Set((bible?.cast ?? []).map((c) => String(c.name ?? "").trim().toLowerCase()).filter(Boolean))

const RATIOS = ["9:16", "16:9", "1:1", "4:3", "3:4", "21:9"]
const errors = []
const warnings = []
if (!Array.isArray(shots) || shots.length === 0) errors.push("The shot list is not a non-empty list.")
else shots.forEach((s, i) => {
  const at = `shot ${s?.id ?? i + 1}`
  if (typeof s !== "object" || s === null) { errors.push(`${at}: not an object.`); return }
  for (const key of ["action", "environment", "camera", "style"]) {
    if (typeof s[key] !== "string" || !s[key].trim()) errors.push(`${at}: "${key}" is required.`)
    else if (s[key].length > 600) errors.push(`${at}: "${key}" is over 600 characters.`)
  }
  if (!Array.isArray(s.characters)) errors.push(`${at}: "characters" must be a list of names.`)
  else {
    if (s.characters.length > 6) errors.push(`${at}: at most 6 characters in a shot.`)
    if (s.characters.length > 2) warnings.push(`${at}: ${s.characters.length} characters in one shot; faces blend more often with more than two.`)
    for (const name of s.characters) if (cast.size && !cast.has(String(name).trim().toLowerCase())) errors.push(`${at}: "${name}" is not in the bible's cast.`)
    const refs = new Set((Array.isArray(s.references) ? s.references : []).map((r) => String(r?.character ?? "").trim().toLowerCase()))
    for (const name of s.characters) if (!refs.has(String(name).trim().toLowerCase())) warnings.push(`${at}: no reference for ${name}; attach the locked reference so the face holds.`)
  }
  if (!RATIOS.includes(s.ratio)) errors.push(`${at}: "ratio" must be one of ${RATIOS.join(", ")}.`)
  else if (s.ratio !== "9:16") warnings.push(`${at}: ratio ${s.ratio}; vertical drama is 9:16.`)
  const d = s.durationSec
  if (!Number.isInteger(d) || d < 1 || d > 30) errors.push(`${at}: "durationSec" must be a whole number of seconds, 1 to 30.`)
  else if (d > 15) warnings.push(`${at}: ${d} s is long for one generation; keep to 15 s unless it is one continuous exchange of lines.`)
  if (s.dialogue !== undefined) {
    if (!Array.isArray(s.dialogue) || s.dialogue.length > 8) errors.push(`${at}: "dialogue" must be a list of at most 8 lines.`)
    else for (const line of s.dialogue) {
      if (!line || typeof line.speaker !== "string" || typeof line.text !== "string" || !line.text.trim()) errors.push(`${at}: each dialogue line needs a speaker and text.`)
      else if (line.text.length > 240) errors.push(`${at}: a line is over 240 characters.`)
    }
  }
})

for (const w of warnings) console.log(`warning: ${w}`)
for (const e of errors) console.log(`error: ${e}`)
if (errors.length) process.exit(1)
const seconds = Array.isArray(shots) ? shots.reduce((n, s) => n + (Number(s.durationSec) || 0), 0) : 0
console.log(`${shots.length} shots, ${seconds} seconds, pass${warnings.length ? ", with the warnings above" : ""}.`)
