import { readFile } from "node:fs/promises"
import { readXlsxWorkbook, parseWorkbook } from "./modules/rpl-terjadwal/workbook.js"
import { getParameterMaster } from "./modules/rpl-terjadwal/parameter-database.js"
import { tidKey } from "./modules/rpl-terjadwal/calculations.js"

// Usage: node debug-missing-denom.mjs <file.xlsx> <period> <uker_id>
// Run this after VPN connected & DB available

const filePath = process.argv[2]
const period = process.argv[3]
const ukerId = process.argv[4] ? Number(process.argv[4]) : null

if (!filePath || !period) {
  console.log("Usage: node debug-missing-denom.mjs <file.xlsx> <period> [uker_id]")
  process.exit(1)
}

const buffer = await readFile(filePath)
const data = parseWorkbook(buffer, period)

console.log("=== TIDs dari Planning sheet ===")
const allTids = new Map()
for (const r of data.planning.rows) {
  const key = tidKey(r.tid)
  if (!allTids.has(key)) allTids.set(key, { tid: r.tid, denom: r.denom, source: "planning" })
}

for (const r of data.dsr.rows) {
  const key = tidKey(r.tid)
  if (!allTids.has(key)) allTids.set(key, { tid: r.tid, denom: r.denom, source: "dsr" })
}

console.log(`Total unique TIDs: ${allTids.size}`)

const missingBeforeMaster = [...allTids.values()].filter(r => !r.denom)
console.log(`\nTIDs tanpa Denom di Excel (sebelum master): ${missingBeforeMaster.length}`)
for (const t of missingBeforeMaster) console.log(`  - ${t.tid} (${t.source})`)

if (ukerId) {
  try {
    const master = await getParameterMaster(ukerId)
    const masterMap = new Map(master.items.map(p => [tidKey(p.tid), p]))
    
    console.log(`\nMaster parameter count untuk uker_id=${ukerId}: ${master.items.length}`)
    
    let missingAfterMaster = 0
    console.log("\n=== Setelah merge dengan Master ===")
    for (const [key, val] of allTids) {
      const m = masterMap.get(key)
      if (m) {
        val.denom = m.denom
        val.metadata_source = "Master Parameter TID"
      }
      if (!val.denom) {
        missingAfterMaster++
        console.log(`  MISSING DENOM: ${val.tid}`)
      }
    }
    console.log(`\nTotal TIDs masih missing Denom: ${missingAfterMaster}`)
  } catch (e) {
    console.log("\nGagal ambil master dari DB:", e.message)
  }
}
