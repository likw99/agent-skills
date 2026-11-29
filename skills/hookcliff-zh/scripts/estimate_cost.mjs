#!/usr/bin/env node
// Price one usable episode before generating it. Reads ../assets/prices.json (dated; the vendor's page wins).
//   node scripts/estimate_cost.mjs --tool higgsfield --plan plus --model seedance-2.5 --resolution 720p --seconds 90 --takes 3
//   node scripts/estimate_cost.mjs --model seedance-2.5 --resolution 720p --seconds 90 --takes 3 --compare
//   --shot <seconds> sets the shot length (default 10); --json gives machine-readable output; --list shows every tool, plan and model.
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const { version, vendors } = JSON.parse(readFileSync(join(here, "..", "assets", "prices.json"), "utf8"))

const args = {}
const argv = process.argv.slice(2)
for (let i = 0; i < argv.length; i++) {
  const a = argv[i]
  if (!a.startsWith("--")) continue
  const next = argv[i + 1]
  if (next === undefined || next.startsWith("--")) args[a.slice(2)] = true
  else { args[a.slice(2)] = next; i++ }
}

const round = (n, p = 2) => Math.round(n * 10 ** p) / 10 ** p

export function episodeCost(vendor, plan, rate, input) {
  const seconds = Math.max(1, Math.round(input.episodeSeconds))
  const takes = Math.max(1, input.takesPerShot)
  const shotSeconds = Math.max(1, Math.min(input.shotSeconds ?? rate.clipSec, rate.clipSec))
  const shots = Math.ceil(seconds / shotSeconds)
  const generations = shots * takes
  const chargedSeconds = rate.unit === "per-clip" ? rate.clipSec : shotSeconds
  const generatedSeconds = generations * chargedSeconds
  const units = rate.unit === "per-clip" ? generations : generatedSeconds
  if (vendor.kind === "api" || !plan) {
    return { vendor: vendor.key, plan: null, model: rate.model, resolution: rate.resolution, shots, generations, generatedSeconds: round(generatedSeconds, 1), credits: null, usd: round(units * (rate.usd ?? 0)), episodesPerMonth: null }
  }
  const credits = units * (rate.credits ?? 0)
  const usdPerCredit = plan.credits > 0 ? plan.usdMonthly / plan.credits : 0
  return { vendor: vendor.key, plan: plan.key, model: rate.model, resolution: rate.resolution, shots, generations, generatedSeconds: round(generatedSeconds, 1), credits: round(credits, 1), usd: round(credits * usdPerCredit), episodesPerMonth: credits > 0 ? Math.floor(plan.credits / credits) : null }
}

export function compareVendors(list, model, resolution, input) {
  const best = []
  for (const vendor of list) {
    const rates = vendor.rates.filter((r) => r.model === model && r.resolution === resolution)
    const plans = vendor.kind === "api" ? [null] : vendor.plans
    let cheapest = null
    const covers = (c) => c.episodesPerMonth !== 0
    for (const rate of rates) for (const plan of plans) {
      const cost = episodeCost(vendor, plan, rate, input)
      if (!cheapest || (covers(cost) && !covers(cheapest)) || (covers(cost) === covers(cheapest) && cost.usd < cheapest.usd)) cheapest = cost
    }
    if (cheapest) best.push(cheapest)
  }
  return best.sort((a, b) => a.usd - b.usd)
}

function fail(message) {
  console.error(message)
  process.exit(1)
}

function main() {
  if (args.list) {
    for (const v of vendors) {
      console.log(`${v.key} (${v.name}, read ${v.checked})`)
      for (const p of v.plans) console.log(`  plan ${p.key}: $${p.usdMonthly}/month, ${p.credits} credits`)
      for (const r of v.rates) console.log(`  model ${r.model} ${r.resolution}${r.secondary ? " (third-party figure)" : ""}`)
    }
    return
  }
  const input = { episodeSeconds: Number(args.seconds ?? 90), takesPerShot: Number(args.takes ?? 3), shotSeconds: Number(args.shot ?? 10) }
  if (!(input.episodeSeconds > 0) || !(input.takesPerShot >= 1)) fail("--seconds must be above 0 and --takes at least 1.")
  const model = args.model ?? "seedance-2.5"
  const resolution = args.resolution ?? "720p"
  let result
  if (args.compare || !args.tool) {
    result = compareVendors(vendors, model, resolution, input)
    if (!result.length) fail(`No tool in prices.json prices ${model} at ${resolution}. Try --list.`)
  } else {
    const vendor = vendors.find((v) => v.key === args.tool)
    if (!vendor) fail(`Unknown tool "${args.tool}". Try --list.`)
    const rate = vendor.rates.find((r) => r.model === model && r.resolution === resolution)
    if (!rate) fail(`${vendor.name} has no price for ${model} at ${resolution} in prices.json. Try --list.`)
    const plan = vendor.kind === "api" ? null : vendor.plans.find((p) => p.key === (args.plan ?? vendor.plans[0]?.key))
    if (vendor.kind !== "api" && !plan) fail(`Unknown plan "${args.plan}" for ${vendor.name}. Try --list.`)
    result = [episodeCost(vendor, plan, rate, input)]
  }
  if (args.json) {
    console.log(JSON.stringify({ prices: version, input, results: result }, null, 2))
    return
  }
  console.log(`One usable ${input.episodeSeconds}-second episode, ${input.takesPerShot} takes a shot, ${model} at ${resolution} (prices ${version}):`)
  for (const c of result) {
    const v = vendors.find((x) => x.key === c.vendor)
    const plan = c.plan ? ` ${v.plans.find((p) => p.key === c.plan).name}` : ""
    const credits = c.credits === null ? "" : `, ${c.credits} credits`
    const month = c.episodesPerMonth === null ? "" : c.episodesPerMonth === 0 ? ", more than the plan's monthly credits" : `, ${c.episodesPerMonth} such episode${c.episodesPerMonth === 1 ? "" : "s"} a month`
    console.log(`- ${v.name}${plan}: about $${c.usd.toFixed(2)}${credits} (${c.shots} shots, ${c.generations} generations${month})`)
  }
  console.log("Estimates from dated prices; your tool's own page wins. Ask before generating.")
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main()
