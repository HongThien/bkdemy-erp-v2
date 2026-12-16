// Chạy: npx vite build && node scripts/in/kiem-in-gv.mjs <tai_lieu_id giáo trình> <thư mục ra>  — in bảng độ đầy từng trang (⚠ < 45%) + PDF bản GV.
// Dựng bản in GIÁO VIÊN của 1 giáo trình bằng dist/ + Chrome headless (như _xem_in_tai_lieu.mjs), đo độ đầy từng trang, xuất PDF.
import { readFileSync, existsSync } from 'node:fs'
import { createServer } from 'node:http'
import { join, extname } from 'node:path'
import puppeteer from 'puppeteer-core'
import { createClient } from '@supabase/supabase-js'
const [id, outDir = '.'] = process.argv.slice(2)
const envRaw = readFileSync('.env.local', 'utf8')
const env = (k) => envRaw.match(new RegExp(`^\\s*${k}\\s*=\\s*(.+?)\\s*$`, 'm'))?.[1]?.replace(/^["']|["']$/g, '')
const [, EM, PW] = (env('VITE_DEV_ACCOUNTS') ?? '').split(',')[0].split('|').map((s) => s.trim())
const auth = createClient(env('VITE_SUPABASE_URL'), env('VITE_SUPABASE_KEY'))
const { data: si, error } = await auth.auth.signInWithPassword({ email: EM, password: PW }); if (error) throw error
const dist = join(process.cwd(), 'dist'), PORT = 4612
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.json': 'application/json' }
const srv = createServer((req, res) => { const p = decodeURIComponent((req.url ?? '/').split('?')[0]); const f = join(dist, p === '/' ? 'index.html' : p)
  res.writeHead(200, { 'content-type': MIME[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f.startsWith(dist) && existsSync(f) ? f : join(dist, 'index.html'))) }).listen(PORT)
const br = await puppeteer.launch({ channel: 'chrome', headless: true })
const page = await br.newPage(); await page.setViewport({ width: 1100, height: 1400 })
page.on('console', (m) => { const t = m.text(); if (m.type() === 'error' || t.startsWith('[in]')) console.log('[console]', t.slice(0, 200)) })
await page.goto(`http://localhost:${PORT}/#pvjob=${id}&loai=giao_trinh&at=${encodeURIComponent(si.session.access_token)}&rt=${encodeURIComponent(si.session.refresh_token)}`)
await page.waitForFunction(() => window.__pvState !== undefined, { timeout: 180000 })
console.log('HS:', await page.evaluate(() => window.__pvState))
await page.evaluate(() => { window.__pvState = undefined; [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Bản giáo viên').click() })
await page.waitForFunction(() => window.__pvState !== undefined, { timeout: 180000 })
console.log('GV:', await page.evaluate(() => window.__pvState))
const r = await page.evaluate(() => {
  const vis = [...document.querySelectorAll('.pagedjs_pages')].filter((x) => x.offsetParent !== null || getComputedStyle(x.parentElement).display !== 'none')
  const pages = [...document.querySelectorAll('.pagedjs_page')].filter((p) => p.closest('div[class^="pv-scope-"]')?.style.display !== 'none')
  return pages.map((pg, i) => {
    const a = pg.querySelector('.pagedjs_page_content'); const r0 = a.getBoundingClientRect(); let maxB = r0.top
    a.querySelectorAll('*').forEach((e) => { if ((!e.children.length && (e.textContent || '').trim()) || e.tagName === 'IMG') maxB = Math.max(maxB, e.getBoundingClientRect().bottom) })
    return { tr: i + 1, dung: Math.round((maxB - r0.top) / r0.height * 100), dau: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60) }
  })
})
console.log('Tổng trang:', r.length)
r.forEach((x) => console.log(`${x.dung < 45 ? '⚠' : ' '} tr.${String(x.tr).padStart(3)} ${String(x.dung).padStart(3)}% | ${x.dau}`))
await page.emulateMediaType('print')
await page.pdf({ path: join(outDir, 'ban-gv-sau-sua.pdf'), printBackground: true, preferCSSPageSize: true, format: 'a4', margin: { top: 0, right: 0, bottom: 0, left: 0 } })
await br.close(); srv.close(); await auth.auth.signOut().catch(() => {})
