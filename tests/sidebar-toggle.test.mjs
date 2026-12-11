import assert from "node:assert/strict"
import fs from "node:fs/promises"
import test from "node:test"

async function read(relativePath) {
  return fs.readFile(new URL(`../${relativePath}`, import.meta.url), "utf8")
}

test("AppShell owns sidebar collapse state and passes toggle to Header", async () => {
  const source = await read("components/app-shell.jsx")

  assert.match(source, /isSidebarCollapsed/)
  assert.match(source, /setIsSidebarCollapsed/)
  assert.match(source, /sidebar-collapsed/)
  assert.match(source, /onToggleSidebar=\{\(\) => setIsSidebarCollapsed/)
})

test("Header exposes an accessible sidebar toggle button", async () => {
  const source = await read("components/header.jsx")

  assert.match(source, /onToggleSidebar/)
  assert.match(source, /Sembunyikan sidebar|Tampilkan sidebar/)
  assert.match(source, /aria-expanded=\{!isSidebarCollapsed\}/)
})

test("global styles resize the workspace when sidebar is collapsed", async () => {
  const css = await read("app/globals.css")

  assert.match(css, /\.app-shell\.sidebar-collapsed/)
  assert.match(css, /grid-template-columns: 92px minmax\(0, 1fr\)/)
  assert.match(css, /\.sidebar-collapsed \.brand-block div/)
  assert.match(css, /\.sidebar-collapsed \.nav-item span/)
})

test("AppShell hydrates sidebar collapse state from localStorage", async () => {
  const source = await read("components/app-shell.jsx")

  assert.match(source, /localStorage\.getItem.*sidebarCollapsed/)
  assert.match(source, /JSON\.parse.*stored/)
  assert.match(source, /localStorage\.setItem.*sidebarCollapsed/)
})

test("AppShell persists sidebar state to localStorage on change", async () => {
  const source = await read("components/app-shell.jsx")

  assert.match(source, /localStorage\.setItem.*sidebarCollapsed/)
})

test("Sidebar exposes a visible collapse control", async () => {
  const source = await read("components/sidebar.jsx")

  assert.match(source, /onToggleSidebar/)
  assert.match(source, /sidebar-collapse-button/)
  assert.match(source, /Sembunyikan sidebar|Tampilkan sidebar/)
})

test("AppShell passes the sidebar toggle handler to Sidebar", async () => {
  const source = await read("components/app-shell.jsx")

  assert.match(source, /<Sidebar[^>]+onToggleSidebar=\{\(\) => setIsSidebarCollapsed/)
})
