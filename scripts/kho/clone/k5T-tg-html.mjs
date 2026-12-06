// k5T-tg-html.mjs — trang HTML cho Thùy xem lô 5T "Tam giác và hình thang" (NCH00664, Thùy 06/12): 13 dạng × 15 câu (đề · hình · đáp án · lời giải).
//   node scripts/kho/clone/k5T-tg-html.mjs [<thư mục hình>] [<ra.html>]
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { veSoDo } from '../so-do-doan-thang.mjs'
const dirHinh = process.argv[2] ?? 'C:/Users/WBPC/bk-kho-lam-viec/k5T-tg/hinh'
const ra = process.argv[3] ?? 'kho-rules/dai/clone/k5T-tg-xem.html'
const TEN = {
  NDB03021: 'Nhận biết các dạng tam giác / hình thang', NDB03022: 'Tính diện tích tam giác / hình thang', NDB03023: 'Suy ngược đáy / chiều cao từ diện tích',
  NDB03024: 'Hình chữ nhật, vuông, bình hành, thoi', NDB03025: 'Tính diện tích tam giác dùng tỉ lệ cạnh', NDB03026: 'Tính diện tích tam giác dùng tỉ lệ đường cao',
  NDB03027: 'Trung điểm / điểm chia cạnh theo tỉ số', NDB03362: 'Hình thang có hai đường chéo cắt nhau (cánh bướm)', NDB03028: 'Chia hình thành các miếng ghép',
  NDB03029: 'Quy về phần bằng nhau bằng sơ đồ phần', NDB03030: 'Hai đoạn nối đỉnh cắt nhau trong tam giác', NDB03031: 'Hình thang: kéo dài cạnh, thay đổi đáy',
  NDB03557: 'Diện tích hình trong tam giác / hình thang = hình lớn trừ các miếng góc',
}
const lo = ['A', 'B', 'C'].flatMap((x) => existsSync(`kho-rules/dai/clone/k5T-tg-${x}.json`) ? JSON.parse(readFileSync(`kho-rules/dai/clone/k5T-tg-${x}.json`, 'utf8')) : [])
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n\n/g, '<br>').replace(/\n/g, '<br>')
const phan = Object.keys(TEN).filter((d) => lo.some((c) => c.dang === d)).map((dang) => {
  const ds = lo.filter((c) => c.dang === dang)
  const cau = ds.map((c, i) => {
    const svg = c.hinh && existsSync(`${dirHinh}/${c.id}.svg`) ? readFileSync(`${dirHinh}/${c.id}.svg`, 'utf8') : c.hinh ? '<i>(thiếu hình)</i>' : ''
    return `<div class="cau"><div class="dau"><span class="stt">${i + 1}</span> <span class="mau">${esc(c.id)} · ${esc(c.mau)}</span></div>
<div class="de">${md(c.noi_dung)}</div>${svg ? `<div class="hinh">${svg}</div>` : ''}
${c.so_do ? `<div class="hinh sodo">${veSoDo(c.so_do)}</div>` : ''}
<div class="da">Đáp án: ${esc(c.dap_an)}</div><details><summary>Lời giải 2 phần</summary><div class="lg">${md(c.loi_giai)}</div></details></div>`
  }).join('')
  return `<h2>${esc(TEN[dang])} <small>${dang} · ${ds.length} câu</small></h2><div class="luoi">${cau}</div>`
}).join('')
writeFileSync(ra, `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>5T Tam giác và hình thang — lô clone 06/12</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<style>body{font:15px/1.55 system-ui,sans-serif;margin:0 auto;padding:16px;color:#1b1f23;background:#f3f4f6}h1{font-size:20px}h2{font-size:17px;margin:30px 0 8px;padding:9px 12px;background:#fff;border-left:5px solid #2f6fdb;border-radius:6px}h2 small{color:#667;font-weight:400}
.luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(380px,1fr));gap:10px}.cau{background:#fff;border-radius:10px;padding:10px 12px;border:1px solid #e3e6ea}.dau{margin-bottom:4px}.stt{display:inline-block;min-width:24px;color:#fff;background:#2f6fdb;border-radius:10px;text-align:center;font-size:12px;padding:0 5px}.mau{font-size:12px;color:#667}
.hinh{text-align:center;margin:6px 0}.hinh svg{max-width:100%;height:auto;max-height:260px}.da{color:#0a6b3d;font-weight:600}details{margin-top:4px}summary{cursor:pointer;color:#2f6fdb;font-size:13px}.lg{background:#f7f8fa;border-radius:6px;padding:8px 10px;margin-top:4px;font-size:14px}</style></head><body>
<h1>Toán 5T · Hình học › Tam giác và hình thang — ${lo.length} câu soạn mới (bản xem trước, CHƯA ghi vào kho)</h1>
<p>13 dạng × 15 câu. Đáp số và từng phép tính đã được bộ kiểm độc lập giải lại; hình vẽ bằng code đúng tỉ lệ số liệu, chỉ ghi dữ kiện đề cho.</p>
${phan}
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false})"></script>
</body></html>`)
console.log('✔', ra, `(${lo.length} câu)`)
