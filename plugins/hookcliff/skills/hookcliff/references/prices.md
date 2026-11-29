# Prices

Read from each vendor's own page on the date shown (`secondary` marks a third-party page). Prices change often: the vendor's page wins. `scripts/estimate_cost.mjs` reads `../assets/prices.json`, the same table.

## Higgsfield

Read 2026-11-27 (primary) from https://higgsfield.ai/pricing. Monthly credits do not roll over.

MCP server: `https://mcp.higgsfield.ai/mcp`

| Plan | Per month | Credits | Per credit |
|---|---:|---:|---:|
| Plus (`plus`) | $59 | 1,200 | $0.049 |
| Ultra (`ultra`) | $129 | 3,000 | $0.043 |

| Model | Resolution | Charge | Longest clip | Sound |
|---|---|---|---:|---|
| Seedance 2.5 (`seedance-2.5`) | 720p | 7 credits a second | 30 s | yes |
| Seedance 2.5 (`seedance-2.5`) | 480p | 3 credits a second | 30 s | yes |
| Seedance 2.0 (`seedance-2.0`) | 720p | 6 credits a second | 15 s | yes |

- Seedance 2.5 needs Plus or above, per Higgsfield's help centre (2026-11-17); Starter ($19, 270 credits) is left out.

- Annual billing is cheaper per credit (Plus $30 a month billed yearly); the table uses monthly billing.

## OpenArt

Read 2026-11-27 (primary) from https://openart.ai/pricing. Monthly credits do not roll over.

| Plan | Per month | Credits | Per credit |
|---|---:|---:|---:|
| Starter (`starter`) | $14 | 4,000 | $0.0035 |
| Plus (`plus`) | $34 | 12,000 | $0.00283 |
| Pro (`pro`) | $56 | 24,000 | $0.00233 |

| Model | Resolution | Charge | Longest clip | Sound |
|---|---|---|---:|---|
| Seedance 2.5 (`seedance-2.5`) | 720p | 130 credits a second (third-party figure*) | 10 s | yes |
| Seedance 2.0 (`seedance-2.0`) | 720p | 80 credits a second (third-party figure*) | 10 s | yes |

*Seedance 2.5 720p: 1,300 credits for a 10 s clip, as quoted by a competitor's blog; OpenArt shows costs only in its generator; source https://higgsfield.ai/blog/seedance-2-5-pricing-2026. Check it in OpenArt before a batch.

*Seedance 2.0 720p: 800 credits for a 10 s clip, as quoted by a competitor's blog; source https://higgsfield.ai/blog/seedance-2-5-pricing-2026. Check it in OpenArt before a batch.

## Dreamina

Read 2026-11-27 (primary) from https://dreamina.capcut.com/seedance/seedance-2-0-pricing.

| Plan | Per month | Credits | Per credit |
|---|---:|---:|---:|
| Basic (`basic`) | $15 | 1,575 | $0.00952 |

| Model | Resolution | Charge | Longest clip | Sound |
|---|---|---|---:|---|
| Seedance 2.0 (`seedance-2.0`) | 720p | 17 credits a second | 15 s | yes |
| Seedance 2.0 Fast (`seedance-2.0-fast`) | 720p | 8 credits a second | 15 s | yes |
| Seedance 2.0 Mini (`seedance-2.0-mini`) | 720p | 5 credits a second | 15 s | yes |
| Seedance 2.5 (`seedance-2.5`) | 720p | 37 credits a second (third-party figure*) | 30 s | yes |

*Seedance 2.5 720p: 370 credits for 10 s, as quoted by a competitor's blog; source https://higgsfield.ai/blog/seedance-2-5-pricing-2026. Check it in Dreamina before a batch.

- Basic renews at $15 a month; the page states 1,575 credits for the first month and does not restate the credits on renewal, so the table assumes the same.

## Kling AI

Read 2026-11-27 (primary) from https://kling.ai/blog/kling-video-3-0-credit-cost-guide.

| Plan | Per month | Credits | Per credit |
|---|---:|---:|---:|
| Standard (`standard`) | $8.8 | 660 | $0.013 |
| Pro (`pro`) | $32.56 | 3,000 | $0.011 |
| Premier (`premier`) | $80.96 | 8,000 | $0.010 |

| Model | Resolution | Charge | Longest clip | Sound |
|---|---|---|---:|---|
| Kling 3.0 (`kling-3.0`) | 720p | 9 credits a second (third-party figure*) | 15 s | yes |

*Kling 3.0 720p: 45 credits for a 5 s clip with sound, from an undated third-party page; source https://www.atlascloud.ai. Check it in Kling AI before a batch.

- Plan prices are the renewal prices on Kling's own blog (2026-07-28); first months are discounted.

## Runway

Read 2026-11-27 (primary) from https://runway.com/pricing. Monthly credits do not roll over.

| Plan | Per month | Credits | Per credit |
|---|---:|---:|---:|
| Standard (`standard`) | $15 | 625 | $0.024 |
| Pro (`pro`) | $35 | 2,250 | $0.016 |
| Max (`max`) | $95 | 9,500 | $0.010 |

| Model | Resolution | Charge | Longest clip | Sound |
|---|---|---|---:|---|
| Seedance 2.0 Pro (`seedance-2.0`) | 1080p | 40 credits a second | 15 s | yes |

## BytePlus ModelArk (API)

Read 2026-11-27 (primary) from https://docs.byteplus.com/docs/en/modelark/model-pricing.md.

| Model | Resolution | Charge | Longest clip | Sound |
|---|---|---|---:|---|
| Seedance 2.5 (`seedance-2.5`) | 720p | $0.231 a second | 30 s | yes |
| Seedance 2.5 (`seedance-2.5`) | 1080p | $0.569 a second | 30 s | yes |
| Seedance 2.0 (`seedance-2.0`) | 720p | $0.151 a second | 15 s | yes |
| Seedance 2.0 (`seedance-2.0`) | 1080p | $0.374 a second | 15 s | yes |
| Seedance 2.0 Fast (`seedance-2.0-fast`) | 720p | $0.121 a second | 15 s | yes |
| Seedance 2.0 Mini (`seedance-2.0-mini`) | 720p | $0.076 a second | 15 s | yes |

- Priced per million tokens; seconds are converted at 24 frames a second (21,600 tokens a second at 720p, 48,600 at 1080p), which matches BytePlus's own example of $0.35 for 5 s of Seedance 2.0 at 480p.

- Needs a BytePlus account and, for some models, a prepaid pack.

## fal (API)

Read 2026-11-27 (primary) from https://fal.ai/models/bytedance/seedance-2.5/text-to-video.

| Model | Resolution | Charge | Longest clip | Sound |
|---|---|---|---:|---|
| Seedance 2.5 (`seedance-2.5`) | 720p | $0.473 a second | 30 s | yes |
| Seedance 2.5 (`seedance-2.5`) | 480p | $0.221 a second | 30 s | yes |
| Seedance 2.0 (`seedance-2.0`) | 720p | $0.303 a second | 15 s | yes |
| Seedance 2.0 (`seedance-2.0`) | 1080p | $0.682 a second | 15 s | yes |
| Seedance 2.0 Fast (`seedance-2.0-fast`) | 720p | $0.242 a second | 15 s | yes |
