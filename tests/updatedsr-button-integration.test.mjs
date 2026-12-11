import assert from "node:assert/strict"
import fs from "node:fs/promises"
import test from "node:test"

async function read(relativePath) {
  return fs.readFile(new URL(`../${relativePath}`, import.meta.url), "utf8")
}

test("UpdateDSRButton imported in upload-client", async () => {
  const uploadClient = await read("app/rpl_terjadwal/upload-client.jsx")

  assert.match(uploadClient, /import UpdateDSRButton from \"@\/components\/UpdateDSRButton\"/)
})

test("UpdateDSRButton rendered with period and ukerId", async () => {
  const uploadClient = await read("app/rpl_terjadwal/upload-client.jsx")

  assert.match(uploadClient, /UpdateDSRButton/)
  assert.match(uploadClient, /period=\{period\}/)
  assert.match(uploadClient, /ukerId=\{selectedUker\.value\}/)
  assert.match(uploadClient, /selectedUker \&\& period/)
})