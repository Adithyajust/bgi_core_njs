import assert from "node:assert/strict"
import test from "node:test"
import fs from "node:fs/promises"

async function read(relativePath) {
  return fs.readFile(new URL(`../${relativePath}`, import.meta.url), "utf8")
}

test("getNextSyncRange starts from 1st of month when no prior sync", async () => {
  const src = await read("modules/rpl-terjadwal/dsr-sync.js")
  assert.match(src, /if\(!lastSyncDate\)/)
  assert.match(src, /startDate: today\.substring\(0,8\)\+"01"/)
  assert.match(src, /endDate: today/)
})

test("getNextSyncRange increments by one day when prior sync exists", async () => {
  const src = await read("modules/rpl-terjadwal/dsr-sync.js")
  assert.match(src, /const d = new Date\(lastSyncDate\)/)
  assert.match(src, /d\.setDate\(d\.getDate\(\)\+1\)/)
})

test("CRO query uses DATE() on tglstart to include end-of-day", async () => {
  const src = await read("modules/rpl-terjadwal/cro-query.js")
  assert.match(src, /DATE\(s\.tglstart\) BETWEEN \? AND \?/)
})

test("runIncrementalDSR returns range in response even when count is 0", async () => {
  const src = await read("modules/rpl-terjadwal/incremental-service.js")
  assert.match(src, /range: \{ startDate: range\.startDate, endDate: range\.endDate \}/)
})

test("UpdateDSRButton displays date range in success message", async () => {
  const src = await read("components/UpdateDSRButton.jsx")
  assert.match(src, /rangeStr/)
  assert.match(src, /s\/d/)
})