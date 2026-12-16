// Chạy: node scripts/in/repro-khoi-nguyen-tu.mjs  (cần Chrome). So cấu trúc cũ (khối nguyên tử ôm lời giải) với cấu trúc sửa 16/12.
// Dựng lại lỗi trang trắng bằng paged.js 0.4.3 thật: Nhóm (avoid) → đầu card (avoid) → .pv-bt-dau (avoid) chứa câu đầu + lời giải GV dài > 1 trang.
import puppeteer from 'puppeteer-core'
import { readFileSync } from 'node:fs'
const paged = readFileSync(new URL('../../node_modules/pagedjs/dist/paged.js', import.meta.url), 'utf8')
const p = (n) => Array.from({ length: n }, (_, i) => `<div class="ln">Dòng lời giải ${i + 1}: biến đổi biểu thức, suy ra kết quả, kiểm tra điều kiện xác định.</div>`).join('')
const de = (k) => `<div class="pv-math"><span class="no">Câu ${k}.</span> Một trang trại nuôi 100 con gà, mỗi con đẻ 250 quả trứng mỗi năm. Hỏi nên bổ sung bao nhiêu con để doanh thu lớn nhất? Đề bài dài vài dòng để có chiều cao thật.</div>`
const lg = (n) => `<div class="pv-loigiai"><b>Lời giải:</b>${p(n)}</div>`
const cap = `<div class="pv-bt-cap">Bài tập tự luyện</div>`
// cu = cấu trúc hiện tại (cả câu 1 + lời giải trong khối avoid) · moi = chỉ đỉnh khung + đề trong khối avoid, lời giải chảy ngoài
const card = (k, n, kieu) => kieu === 'cu'
  ? `<div class="pv-bt-dau">${cap}<div class="pv-cau">${de(k)}${lg(n)}</div></div>`
  : `<div class="pv-bt-dau">${cap}<div class="pv-cau pv-cau-dau">${de(k)}</div></div><div class="pv-cau pv-cau-duoi">${lg(n)}</div>`
const nhom = (i, n, kieu) => `<section class="pv-sec"><h2 class="pv-h-lt">Nhóm ${i}: tiêu đề nhóm</h2></section>
<div class="gtbk-card"><div class="gtbk-card-head">${i}.1 Tên dạng bài</div><div class="gtbk-card-body"><div class="pv-caulist">${card(i, n, kieu)}<div class="pv-cau">${de(i + 100)}${lg(6)}</div></div></div></div>`
const css = `@page{size:A4;margin:20mm 15mm}
body{font:16px/1.5 serif}
.pv-h-lt{font-size:21px;margin:0 0 5px;break-after:avoid}
.gtbk-card{border:1px solid #ccc;margin:0 0 4mm;break-inside:auto}
.gtbk-card-head{padding:8px;background:#eef;break-after:avoid;break-inside:avoid}
.gtbk-card-body{padding:8px}
.pv-cau{margin:12px 0;break-inside:avoid}
.gtbk-card-body .pv-cau{break-inside:auto}
.gtbk-card-body .pv-cau .pv-math:first-child{break-after:avoid}
.pv-bt-dau{break-inside:avoid}
.pv-bt-cap{height:26px;margin-top:30px;border:2px solid #4c6fff;border-bottom:none}
.pv-cau-dau{margin-bottom:0}.pv-cau-duoi{margin-top:0}
.pv-loigiai{margin-top:7px;padding:9px;background:#f6f7f8;font-size:14px}`
async function chay(br, kieu, dsN) {
  const page = await br.newPage()
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"></head><body><div id="out"></div><script>${paged}</script></body></html>`)
  const html = `<p style="height:120mm">Phần mở đầu chiếm gần nửa trang.</p>` + dsN.map((n, i) => nhom(i + 1, n, kieu)).join('')
  const r = await page.evaluate(async (html, css) => {
    const url = URL.createObjectURL(new Blob([css], { type: 'text/css' }))
    await new Paged.Previewer().preview(html, [url], document.getElementById('out'))
    return [...document.querySelectorAll('.pagedjs_page')].map((pg) => {
      const a = pg.querySelector('.pagedjs_page_content'); const t = (a.textContent || '').trim()
      const r0 = a.getBoundingClientRect(); let maxB = r0.top
      a.querySelectorAll('*').forEach((e) => { if (!e.children.length && (e.textContent || '').trim()) maxB = Math.max(maxB, e.getBoundingClientRect().bottom) })
      return { dau: t.slice(0, 38).replace(/\s+/g, ' '), dung: Math.round((maxB - r0.top) / r0.height * 100) + '%' }
    })
  }, html, css)
  await page.close(); return r
}
const br = await puppeteer.launch({ channel: 'chrome', headless: true })
for (const kieu of ['cu', 'moi']) {
  // lời giải câu đầu: 60 dòng (> 1 trang, như Câu 5 / Câu 16) · 25 dòng (~ nửa trang, như Câu 11)
  const r = await chay(br, kieu, [60, 25, 60])
  console.log(`\n== ${kieu === 'cu' ? 'CẤU TRÚC HIỆN TẠI' : 'CẤU TRÚC SỬA'}: ${r.length} trang`)
  r.forEach((x, i) => console.log(`  tr.${i + 1}  dùng ${x.dung.padStart(4)}  | ${x.dau}`))
}
await br.close()
