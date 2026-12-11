import assert from "node:assert/strict"
import fs from "node:fs/promises"
import test from "node:test"

async function read(relativePath) {
  return fs.readFile(new URL(`../${relativePath}`, import.meta.url), "utf8")
}

test("Posisi kas ATM/CRM menu tersedia di fallback routes", async () => {
  const routes = await read("lib/routes.js")

  assert.match(routes, /sidebarRoutes/)
  assert.match(routes, /label: "Posisi kas ATM\/CRM"/)
  assert.match(routes, /href: "\/posisi_kas"/)
  assert.match(routes, /icon: IconATM/)
})

test("Sanggahan menu tersedia di fallback routes", async () => {
  const routes = await read("lib/routes.js")

  assert.match(routes, /label: "Sanggahan"/)
  assert.match(routes, /href: "\/sanggahan"/)
  assert.match(routes, /icon: IconReport/)
})

test("Posisi kas ATM/CRM halaman under construction", async () => {
  const page = await read("app/posisi_kas/page.jsx")

  assert.match(page, /Posisi kas ATM\/CRM/)
  assert.match(page, /under-construction-page/)
  assert.match(page, /under-construction-card/)
  assert.match(page, /Segera Hadir/)
  assert.match(page, /pengembangan/)
  assert.match(page, /Kembali ke Dashboard/)
})

test("Posisi kas ATM/CRM layout dengan AccessGuard", async () => {
  const layout = await read("app/posisi_kas/layout.jsx")

  assert.match(layout, /AccessGuard/)
  assert.match(layout, /menuHref="\/posisi_kas"/)
})

test("Sanggahan halaman under construction (updated theme)", async () => {
  const page = await read("app/sanggahan/page.jsx")

  assert.match(page, /Sanggahan/)
  assert.match(page, /under-construction-page/)
  assert.match(page, /under-construction-card/)
  assert.match(page, /Segera Hadir/)
  assert.match(page, /pengembangan/)
  assert.match(page, /Kembali ke Dashboard/)
  assert.doesNotMatch(page, /bg-white/)
  assert.doesNotMatch(page, /text-gray-800/)
})

test("Migration 061 menambah menu Posisi kas ATM/CRM dan Sanggahan", async () => {
  const migration = await read("scripts/migrations/061-posisi-kas-sanggahan-menu.sql")

  assert.match(migration, /'Posisi kas ATM\/CRM'/)
  assert.match(migration, /'\/posisi_kas'/)
  assert.match(migration, /'IconATM'/)
  assert.match(migration, /'Sanggahan'/)
  assert.match(migration, /'\/sanggahan'/)
  assert.match(migration, /'IconReport'/)
  assert.match(migration, /SUPER_ADMIN/)
  assert.match(migration, /MANAGER/)
  assert.match(migration, /THROW 55404/)
  assert.match(migration, /THROW 55406/)
})

test("IconATM tersedia di components/icons.jsx", async () => {
  const icons = await read("components/icons.jsx")

  assert.match(icons, /export function IconATM/)
  assert.match(icons, /viewBox="0 0 24 24"/)
  assert.match(icons, /stroke="currentColor"/)
})

test("IconATM dimasukkan ke iconMap di lib/routes.js", async () => {
  const routes = await read("lib/routes.js")

  assert.match(routes, /IconATM/)
  assert.match(routes, /iconMap.*IconATM/)
})