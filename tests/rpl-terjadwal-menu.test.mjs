import assert from "node:assert/strict"
import fs from "node:fs/promises"
import test from "node:test"

async function read(relativePath) {
  return fs.readFile(new URL(`../${relativePath}`, import.meta.url), "utf8")
}

test("RPL Terjadwal tersedia sebagai halaman dengan desain aplikasi", async () => {
  const page = await read("app/rpl_terjadwal/upload-client.jsx")
  const routes = await read("lib/routes.js")

  assert.match(page, /RPL Terjadwal/)
  assert.match(page, /page-heading-card/)
  assert.match(page, /settings-card/)
  assert.match(routes, /path: "\/rpl_terjadwal"/)
})

test("RPL Terjadwal permission includes PROJECT MANAGER", async () => {
  const migration = await read("scripts/migrations/062-rpl-terjadwal-project-manager.sql")

  assert.match(migration, /PROJECT_MANAGER/)
  assert.match(migration, /PROJECT MANAGER/)
  assert.match(migration, /can_create = 1/)
  assert.match(migration, /can_view = 1/)
  assert.match(migration, /THROW 55405/)
})

test("RPL Terjadwal layout uses requireMenuAccess", async () => {
  const layout = await read("app/rpl_terjadwal/layout.jsx")

  assert.match(layout, /requireMenuAccess\(MENU_HREF\)/)
})

test("isSuperAdmin includes PROJECT MANAGER", async () => {
  const accessControl = await read("lib/access-control.js")

  assert.match(accessControl, /isSuperAdmin/)
  assert.match(accessControl, /PROJECT MANAGER/)
})
