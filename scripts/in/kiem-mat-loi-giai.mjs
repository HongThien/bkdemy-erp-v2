// Chạy: npx vite build && node scripts/in/kiem-mat-loi-giai.mjs <tai_lieu_id giáo trình> [tai_lieu_phan.id buổi]
// Dựng bản in GIÁO VIÊN bằng dist/ + Chrome headless rồi SO CHỮ từng câu (.pv-cau) giữa NGUỒN (.pv-src) và bản đã dàn trang:
// câu nào trong bản dàn trang thiếu chữ so với nguồn ⇒ in ra (mất một phần lời giải / đề). So NỘI DUNG, không so số trang.
import { readFileSync, existsSync } from 'node:fs'
import { createServer } from 'node:http'
import { join, extname } from 'node:path'
import puppeteer from 'puppeteer-core'
import { createClient } from '@supabase/supabase-js'
const [id, buoi] = process.argv.slice(2)   // buoi (tuỳ chọn) = tai_lieu_phan.id của 1 buổi ⇒ dựng như nút "Xem buổi"
const envRaw = readFileSync('.env.local', 'utf8')
const env = (k) => envRaw.match(new RegExp(`^\\s*${k}\\s*=\\s*(.+?)\\s*$`, 'm'))?.[1]?.replace(/^["']|["']$/g, '')
const [, EM, PW] = (env('VITE_DEV_ACCOUNTS') ?? '').split(',')[0].split('|').map((s) => s.trim())
const auth = createClient(env('VITE_SUPABASE_URL'), env('VITE_SUPABASE_KEY'))
const { data: si, error } = await auth.auth.signInWithPassword({ email: EM, password: PW }); if (error) throw error
const dist = join(process.cwd(), 'dist'), PORT = 4613
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.json': 'application/json' }
const srv = createServer((req, res) => { const p = decodeURIComponent((req.url ?? '/').split('?')[0]); const f = join(dist, p === '/' ? 'index.html' : p)
  res.writeHead(200, { 'content-type': MIME[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f.startsWith(dist) && existsSync(f) ? f : join(dist, 'index.html'))) }).listen(PORT)
const br = await puppeteer.launch({ channel: 'chrome', headless: true })
const page = await br.newPage(); await page.setViewport({ width: 1100, height: 1400 })
page.on('console', (m) => { const t = m.text(); if (m.type() === 'error' || t.startsWith('[in]')) console.log('[console]', t.slice(0, 200)) })
await page.goto(`http://localhost:${PORT}/#pvjob=${id}&loai=giao_trinh${buoi ? '&buoi=' + buoi : ''}&at=${encodeURIComponent(si.session.access_token)}&rt=${encodeURIComponent(si.session.refresh_token)}`)
await page.waitForFunction(() => window.__pvState !== undefined, { timeout: 180000 })
await page.evaluate(() => { window.__pvState = undefined; [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Bản giáo viên').click() })
await page.waitForFunction(() => window.__pvState !== undefined, { timeout: 180000 })
const r = await page.evaluate((FIND) => {
  const norm = (s) => (s || '').replace(/\s+/g, '')
  const src = document.querySelector('.pv-src')
  const scope = [...document.querySelectorAll('div[class^="pv-scope-"]')].find((d) => d.style.display !== 'none' && d.querySelector('.pagedjs_page'))
  // Chữ bản dàn trang: nối nội dung các trang theo thứ tự (bỏ chrome trang: chỉ lấy .pagedjs_page_content)
  const out = norm([...scope.querySelectorAll('.pagedjs_page_content')].map((a) => a.textContent).join(''))
  const caus = [...src.querySelectorAll('.pv-loigiai')]
  const thieu = []
  caus.forEach((lg, i) => {
    const t = norm(lg.textContent); if (!t) return
    if (out.includes(t)) return
    // Lời giải bị xé ngang trang thì chữ vẫn liền nhau (chrome trang không nằm trong page_content) ⇒ không có trong out = mất thật.
    let lo = 0, hi = t.length; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (out.includes(t.slice(0, m))) lo = m; else hi = m - 1 }
    const cau = lg.closest('.pv-cau, .pv-cau-duoi')?.previousElementSibling?.textContent ?? ''
    const no = (lg.closest('.pv-caulist') ? [...lg.closest('.pv-caulist').querySelectorAll('.pv-cau-no')].map((x) => x.textContent).join(' ') : '')
    thieu.push({ i, dai: t.length, conDuoc: lo, doanMat: t.slice(lo, lo + 80), dau: t.slice(0, 60), cum: no.slice(0, 80) })
  })
  // Chữ CÓ trong DOM nhưng NẰM NGOÀI vùng trang ⇒ bị cắt khi in (mất trên giấy dù DOM đủ). paged.js đo tràn bằng CỘT:
  // phần tràn bị đẩy sang cột bên PHẢI vùng trang (tràn NGANG, không phải tràn đáy) — 16/12 Hình: dòng "Suy ra ODF=OCF" lệch phải 1846px.
  const tran = []
  scope.querySelectorAll('.pagedjs_page').forEach((pg, k) => {
    const A = pg.querySelector('.pagedjs_area').getBoundingClientRect()
    const w = document.createTreeWalker(pg.querySelector('.pagedjs_page_content'), NodeFilter.SHOW_TEXT); let n
    const ds = []
    while ((n = w.nextNode())) {
      if (!n.textContent.trim()) continue
      const rg = document.createRange(); rg.selectNodeContents(n); const b = rg.getBoundingClientRect(); if (!b.width && !b.height) continue
      if (b.left > A.right + 2 || b.right < A.left - 2 || b.top > A.bottom + 2 || b.bottom > A.bottom + 4) ds.push(n.textContent.trim())
    }
    pg.querySelectorAll('.pagedjs_page_content img').forEach((im) => { const b = im.getBoundingClientRect(); if (b.left > A.right + 2 || b.bottom > A.bottom + 4) ds.push('[ảnh]') })
    if (ds.length) tran.push({ tr: k + 1, du: ds.length, mau: ds.join(' ').replace(/\s+/g, ' ').slice(0, 120) })
  })
  const imgSrc = src.querySelectorAll('.pv-loigiai img').length, imgOut = scope.querySelectorAll('.pv-loigiai img').length
  const tim = FIND ? caus.map((x) => [...x.querySelectorAll('div,p,br')].length ? x.textContent : x.textContent).filter((t) => t.replace(/\s+/g, '').includes(FIND)) : []
  return { tim, soLoiGiai: caus.length, thieu, tran, imgSrc, imgOut, trang: scope.querySelectorAll('.pagedjs_page').length }
}, process.env.FIND ?? '')
console.log(`Trang: ${r.trang} · lời giải trong nguồn: ${r.soLoiGiai} · thiếu chữ: ${r.thieu.length}`)
r.tim?.forEach((t) => console.log('--- NGUỒN:\n' + t))
console.log(`Ảnh trong lời giải: nguồn ${r.imgSrc} · bản in ${r.imgOut}`)
console.log(`Trang có chữ/ảnh nằm NGOÀI vùng trang (bị cắt khi in): ${r.tran.length}`)
r.tran.forEach((x) => console.log(`✗ tr.${x.tr} (${x.du} mẩu) | ${x.mau}`))
r.thieu.forEach((x) => console.log(`✗ #${x.i} [${x.cum}] dài ${x.dai}, khớp ${x.conDuoc} ký tự đầu\n   đầu: ${x.dau}\n   MẤT từ: ${x.doanMat}`))
await br.close(); srv.close(); await auth.auth.signOut().catch(() => {})
