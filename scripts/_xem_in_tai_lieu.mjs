// Dựng bản in 1 tài liệu y như worker gen-link (dist/ + Chrome headless + #pvjob), KHÔNG upload — chỉ đếm câu + chụp vài trang để kiểm.
// node scripts/_xem_in_tai_lieu.mjs <tai_lieu_id> <loai> <thư mục ảnh>
import { readFileSync, existsSync } from 'node:fs'
import { createServer } from 'node:http'
import { join, extname } from 'node:path'
import puppeteer from 'puppeteer-core'
import { createClient } from '@supabase/supabase-js'
const [id, loai = 'chuyen_de', outDir = '.'] = process.argv.slice(2)
const envRaw = readFileSync('.env.local', 'utf8')
const env = (k) => envRaw.match(new RegExp(`^\\s*${k}\\s*=\\s*(.+?)\\s*$`, 'm'))?.[1]?.replace(/^["']|["']$/g, '')
const [, EM, PW] = (env('VITE_DEV_ACCOUNTS') ?? '').split(',')[0].split('|').map((s) => s.trim())
const auth = createClient(env('VITE_SUPABASE_URL'), env('VITE_SUPABASE_KEY'))
const { data: si, error } = await auth.auth.signInWithPassword({ email: EM, password: PW }); if (error) throw error
const dist = join(process.cwd(), 'dist'), PORT = 4611
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.json': 'application/json' }
const srv = createServer((req, res) => { const p = decodeURIComponent((req.url ?? '/').split('?')[0]); const f = join(dist, p === '/' ? 'index.html' : p)
  res.writeHead(200, { 'content-type': MIME[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f.startsWith(dist) && existsSync(f) ? f : join(dist, 'index.html'))) }).listen(PORT)
const br = await puppeteer.launch({ channel: 'chrome', headless: true })
const page = await br.newPage(); await page.setViewport({ width: 1100, height: 1400 })
page.on('console', (m) => { if (m.type() === 'error') console.log('[console]', m.text().slice(0, 200)) })
await page.goto(`http://localhost:${PORT}/#pvjob=${id}&loai=${loai}&at=${encodeURIComponent(si.session.access_token)}&rt=${encodeURIComponent(si.session.refresh_token)}`)
await page.waitForFunction(() => window.__pvState !== undefined, { timeout: 120000 }).catch(() => {})
const r = await page.evaluate(() => ({ state: window.__pvState, trang: document.querySelectorAll('.pagedjs_page').length,
  cauNo: [...document.querySelectorAll('.pagedjs_page .pv-cau-no')].length, the: [...document.querySelectorAll('.pagedjs_page .gtbk-card-title')].map((e) => e.textContent).slice(0, 40),
  dau: (document.querySelector('.pagedjs_pages')?.innerText ?? document.body.innerText).slice(0, 1500) }))
console.log(JSON.stringify(r, null, 1))
if (process.argv.includes('--pdf')) await page.pdf({ path: join(outDir, 'ban-in.pdf'), printBackground: true, preferCSSPageSize: true, format: 'a4', margin: { top: 0, right: 0, bottom: 0, left: 0 } })
const ps = await page.$$('.pagedjs_page'); for (let i = 0; i < Math.min(3, ps.length); i++) await ps[i].screenshot({ path: join(outDir, `trang-${i + 1}.png`) })
await br.close(); srv.close(); await auth.auth.signOut().catch(() => {})
