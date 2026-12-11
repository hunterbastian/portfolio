#!/usr/bin/env node
// Lighthouse 12+ dropped `--budgets-path`, so budgets in .lighthousebudgets.json
// were never enforced. This script runs Lighthouse against each URL (median of
// N runs to damp CI noise), compares the result with the budgets, prints a
// table, and exits non-zero on any breach.
//
// Usage: node scripts/check-lighthouse-budgets.mjs [--runs 3] [--out dir] URL...
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
let runs = 3
let outDir = 'lighthouse-reports'
const urls = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--runs') runs = Number(args[++i])
  else if (args[i] === '--out') outDir = args[++i]
  else urls.push(args[i])
}
if (urls.length === 0) {
  console.error('Pass at least one URL, e.g. http://localhost:3000/')
  process.exit(2)
}

const budgets = JSON.parse(readFileSync('.lighthousebudgets.json', 'utf8'))
mkdirSync(outDir, { recursive: true })

// Lighthouse budget semantics: a budget's `path` matches any URL path that starts with it.
function budgetFor(urlPath) {
  return budgets
    .filter((b) => urlPath.startsWith(b.path ?? '/'))
    .sort((a, b) => (b.path ?? '/').length - (a.path ?? '/').length)[0]
}

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}

function runLighthouse(url, index) {
  const slug = new URL(url).pathname.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'
  const outputPath = path.join(outDir, `${slug}-${index}.json`)
  execFileSync(
    'npx',
    [
      '-y', 'lighthouse@12', url,
      '--only-categories=performance,accessibility,seo,best-practices',
      '--chrome-flags=--headless=new --no-sandbox',
      '--output=json', `--output-path=${outputPath}`, '--quiet',
    ],
    { stdio: 'inherit' },
  )
  return JSON.parse(readFileSync(outputPath, 'utf8'))
}

let failed = false
const summary = []

for (const url of urls) {
  const urlPath = new URL(url).pathname
  const budget = budgetFor(urlPath)
  if (!budget) {
    console.log(`No budget matches ${urlPath}; skipping.`)
    continue
  }

  const reports = Array.from({ length: runs }, (_, i) => runLighthouse(url, i + 1))
  const rows = []

  for (const { metric, budget: limit } of budget.timings ?? []) {
    const actual = median(reports.map((r) => r.audits[metric]?.numericValue ?? Number.NaN))
    rows.push({ check: metric, actual, limit, unit: metric === 'cumulative-layout-shift' ? '' : 'ms' })
  }
  for (const { resourceType, budget: limitKb } of budget.resourceSizes ?? []) {
    const actual = median(
      reports.map((r) => {
        const item = r.audits['resource-summary']?.details?.items?.find((i) => i.resourceType === resourceType)
        return (item?.transferSize ?? 0) / 1024
      }),
    )
    rows.push({ check: `${resourceType} size`, actual, limit: limitKb, unit: 'KB' })
  }

  console.log(`\n${url} (median of ${runs} run${runs === 1 ? '' : 's'})`)
  for (const row of rows) {
    const over = !(row.actual <= row.limit)
    if (over) failed = true
    const fmt = (n) => (row.unit === '' ? n.toFixed(3) : Math.round(n).toString()) + row.unit
    console.log(`  ${over ? 'FAIL' : 'ok  '}  ${row.check.padEnd(26)} ${fmt(row.actual).padStart(9)}  / ${fmt(row.limit)}`)
    summary.push({ url, ...row, over })
  }
  const scores = Object.fromEntries(
    Object.entries(reports[0].categories).map(([k, c]) => [k, Math.round((c.score ?? 0) * 100)]),
  )
  console.log(`  scores (run 1): ${JSON.stringify(scores)}`)
}

writeFileSync(path.join(outDir, 'budget-summary.json'), JSON.stringify(summary, null, 2))
if (failed) {
  console.error('\nLighthouse budget exceeded. See the table above and .lighthousebudgets.json.')
  process.exit(1)
}
console.log('\nAll Lighthouse budgets met.')
