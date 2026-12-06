// ============================================================================
// k5T-tg-A-so-do.mjs — xuất ẢNH mọi sơ đồ đoạn thẳng của lô k5T-tg-A (trạm A) để model khác soi (kiem-hinh-b).
//   node scripts/kho/clone/k5T-tg-A-so-do.mjs [kho-rules/dai/clone/k5T-tg-A.json] [--ra C:/Users/WBPC/bk-kho-lam-viec/k5T-tg/so-do] [--khong-png]
// Ghi <ra>/<id>.svg (đúng chuỗi veSoDo sẽ lên kho) + <ra>/<id>.png (2x, như k4T-tbc-anh-so-do.mjs) + <ra>/bang-ke.json
//   = [{ id, svg, png, de, mo_ta_so_do, loi_giai_phan_2, dap_an }]. Không gọi AI, không đụng DB.
// ============================================================================
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { veSoDo } from '../so-do-doan-thang.mjs'

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const a = process.argv.slice(2), lay = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null }
const tep = a.find((x, i) => !x.startsWith('--') && a[i - 1] !== '--ra') ?? 'kho-rules/dai/clone/k5T-tg-A.json'
const RA = lay('--ra') ?? 'C:/Users/WBPC/bk-kho-lam-viec/k5T-tg/so-do'
const lo = JSON.parse(readFileSync(tep, 'utf8'))
mkdirSync(RA, { recursive: true })
const ds = []
for (const c of lo.filter((x) => x.so_do)) {
  const svg = veSoDo(c.so_do), fSvg = join(RA, `${c.id}.svg`).split('\\').join('/'), fPng = fSvg.replace(/\.svg$/, '.png')
  writeFileSync(fSvg, svg)
  const p2 = c.loi_giai.slice(c.loi_giai.indexOf('**Phần 2. Trình bày**'))
  ds.push({ svg, w: Math.ceil(Number(svg.match(/width="([\d.]+)"/)[1])), h: Math.ceil(Number(svg.match(/height="([\d.]+)"/)[1])),
    muc: { id: c.id, svg: fSvg, png: a.includes('--khong-png') ? null : fPng, de: c.noi_dung, mo_ta_so_do: (p2.match(/Ta có sơ đồ:\n\n(\([^\n]*\))/) ?? [])[1] ?? null, loi_giai_phan_2: p2, dap_an: c.dap_an } })
}
if (!a.includes('--khong-png')) {
  const { default: puppeteer } = await import('puppeteer-core')
  const br = await puppeteer.launch({ executablePath: CHROME, headless: 'new' })
  try {
    const pg = await br.newPage()
    for (const x of ds) {
      await pg.setViewport({ width: x.w, height: x.h, deviceScaleFactor: 2 })
      await pg.setContent(`<body style="margin:0;background:#fff">${x.svg}</body>`)
      await pg.screenshot({ path: x.muc.png, clip: { x: 0, y: 0, width: x.w, height: x.h } })
    }
  } finally { await br.close() }
}
writeFileSync(join(RA, 'bang-ke.json'), JSON.stringify(ds.map((x) => x.muc), null, 1))
console.log(`✔ ${ds.length} sơ đồ → ${RA} (svg${a.includes('--khong-png') ? '' : ' + png'} + bang-ke.json)`)
