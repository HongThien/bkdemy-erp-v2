// k5-dt-chung-cao-html.mjs — trang HTML cho Thùy xem lô K5 "Diện tích các hình" (NDB03603 · NDB03604): lý thuyết + ví dụ + 60 câu (đề · hình · đáp án · lời giải).
//   node scripts/kho/clone/k5-dt-chung-cao-html.mjs [<thư mục hình>] [<ra.html>]
import { readFileSync, writeFileSync } from 'node:fs'
const dirHinh = process.argv[2] ?? 'C:/Users/WBPC/bk-kho-lam-viec/k5-dt-chung-cao/hinh'
const ra = process.argv[3] ?? 'kho-rules/dai/clone/k5-dt-chung-cao-xem.html'
const lo = JSON.parse(readFileSync('kho-rules/dai/clone/k5-dt-chung-cao.json', 'utf8'))
const lt = JSON.parse(readFileSync('kho-rules/dai/clone/k5-dt-chung-cao-ly-thuyet.json', 'utf8'))
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n\n/g, '<br>').replace(/\n/g, '<br>')
const THE = { TC: ['Tính chất', '#2D9CDB'], PP: ['Phương pháp', '#6b7280'], CY: ['Chú ý', '#e08a1e'], VD: ['Ví dụ', '#b23a72'], ĐN: ['Định nghĩa', '#c89b52'], ĐL: ['Định lý', '#7c5cbf'] }
/** dựng gần giống parser thẻ của app: khối = từ dòng thẻ tới dòng trống; ##PP mỗi dòng một bước; ##VD chỉ đề trong khung */
function the(s) {
  let nVD = 0
  return s.split(/\n\s*\n/).map((khoi) => {
    const dong = khoi.split('\n'), m = /^##(\S+)\s*(.*)$/.exec(dong[0])
    if (!m) return `<div class="tron">${dong.map(esc).join('<br>')}</div>`
    const [ten, mau] = THE[m[1]] ?? [m[1], '#888'], than = dong.slice(1)
    const nd = m[1] === 'PP' ? `<ol>${than.map((d) => `<li>${esc(d)}</li>`).join('')}</ol>` : m[1] === 'CY' ? `<ul>${than.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : than.map(esc).join('<br>')
    return `<div class="the" style="border-color:${mau}"><span class="nhan" style="background:${mau}">${m[1] === 'VD' ? `Ví dụ ${++nVD}` : ten}</span>${m[2] ? ` <b>${esc(m[2])}</b>` : ''}<div>${nd}</div></div>`
  }).join('')
}
const TEN_MAU = {
  tg_S_kia: 'cho 2 đoạn + S một tam giác nhỏ → S tam giác nhỏ kia', tg_S_ca: 'cho 2 đoạn + S một tam giác nhỏ → S tam giác lớn', tg_ca_ra_nho: 'cho 2 đoạn + S tam giác lớn → S một tam giác nhỏ',
  tg_bc_ca_ra_kia: 'cho 1 đoạn + cả cạnh + S lớn → S tam giác phía bên kia', tg_tim_day: 'cho S hai tam giác nhỏ + 1 đoạn → đoạn kia', tg_tim_day_ca: 'cho cả cạnh + S lớn + S một tam giác nhỏ → đáy của nó',
  tg_gap_lan: 'đoạn này GẤP k lần đoạn kia (không cho độ dài)', tg_phan_so: 'đoạn này BẰNG p/q đoạn kia', tg_trung_diem: 'trung điểm', tg_phan_bc: 'đoạn bằng p/q CẢ cạnh (2 ý)',
  tg_vuon_S_kia: 'thực tế — hỏi phần kia', tg_vuon_S_ca: 'thực tế — hỏi cả mảnh', tg_vuon_tim_day: 'thực tế — hỏi đoạn', tg_hai_y: '2 ý: chiều cao chung · hai diện tích',
  th_tim_day_lon: 'mẫu của Thùy: đáy bé + S thang + đoạn + S tam giác → đáy lớn', th_S_thang: 'hai đáy + đoạn + S tam giác → S hình thang', th_S_tg: 'hai đáy + đoạn + S thang → S tam giác thêm',
  th_tim_doan: 'hai đáy + S thang + S tam giác → đoạn kéo dài', th_S_moi: 'hai đáy + đoạn + S tam giác → S hình thang MỚI', th_tim_day_be: 'đáy lớn + S thang + đoạn + S tam giác → đáy bé',
  th_van_S: 'lời văn — hỏi diện tích lúc đầu', th_van_day: 'lời văn — hỏi đáy lớn', th_tu_moi: 'hai đáy + đoạn + S thang MỚI → S tam giác thêm', th_keo_day_be: 'kéo dài ĐÁY BÉ', th_hai_y: '2 ý: chiều cao · diện tích',
}
const phan = Object.keys(lt).map((dang) => {
  const ds = lo.filter((c) => c.dang === dang)
  const cau = ds.map((c, i) => `<div class="cau"><div class="dau"><span class="stt">${i + 1}</span> <span class="mau">${esc(TEN_MAU[c.mau] ?? c.mau)}</span></div>
<div class="de">${md(c.noi_dung)}</div><div class="hinh">${readFileSync(`${dirHinh}/${c.id}.svg`, 'utf8')}</div>
<div class="da">Đáp án: ${esc(c.dap_an)}</div><details><summary>Lời giải 2 phần</summary><div class="lg">${md(c.loi_giai)}</div></details></div>`).join('')
  return `<h2>${esc(lt[dang].ten)} <small>${dang} · ${ds.length} câu</small></h2>
<h3>Mô tả nhận biết</h3><p class="mota">${esc(lt[dang].mo_ta)}</p><h3>Lý thuyết</h3>${the(lt[dang].ly_thuyet)}<h3>Ví dụ</h3>${the(lt[dang].vi_du)}<h3>${ds.length} câu soạn mới</h3><div class="luoi">${cau}</div>`
}).join('')
writeFileSync(ra, `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>K5 Diện tích — 2 dạng mới</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<style>body{font:15px/1.55 system-ui,sans-serif;max-width:1180px;margin:0 auto;padding:16px;color:#1b1f23;background:#f3f4f6}h1{font-size:20px}h2{font-size:17px;margin:30px 0 8px;padding:9px 12px;background:#fff;border-left:5px solid #2f6fdb;border-radius:6px}h2 small{color:#667;font-weight:400}h3{font-size:14px;margin:16px 0 6px;color:#445}
.mota{background:#fff;border-radius:8px;padding:10px 12px;margin:0}.the{background:#fff;border-left:4px solid;border-radius:6px;padding:8px 12px;margin:8px 0}.nhan{color:#fff;border-radius:10px;font-size:12px;padding:1px 8px}.the ol,.the ul{margin:4px 0 0 0;padding-left:22px}.tron{background:#fff;border-radius:6px;padding:8px 12px;margin:8px 0}
.luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:10px}.cau{background:#fff;border-radius:10px;padding:10px 12px;border:1px solid #e3e6ea}.dau{margin-bottom:4px}.stt{display:inline-block;min-width:24px;color:#fff;background:#2f6fdb;border-radius:10px;text-align:center;font-size:12px;padding:0 5px}.mau{font-size:12px;color:#667}
.hinh{text-align:center;margin:6px 0}.hinh svg{max-width:100%;height:auto;max-height:260px}.da{color:#0a6b3d;font-weight:600}details{margin-top:4px}summary{cursor:pointer;color:#2f6fdb;font-size:13px}.lg{background:#f7f8fa;border-radius:6px;padding:8px 10px;margin-top:4px;font-size:14px}</style></head><body>
<h1>Toán 5 · Diện tích các hình › Tính diện tích các hình — 2 dạng mới (bản xem trước, CHƯA ghi vào kho)</h1>
<p>Mỗi dạng: mô tả nhận biết → lý thuyết → 2 ví dụ → 30 câu (đề, hình vẽ bằng code đúng tỉ lệ số liệu, đáp án, lời giải). Đáp số và từng phép tính đã được bộ kiểm độc lập giải lại; hình chỉ ghi dữ kiện đề cho.</p>
${phan}
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false})"></script>
</body></html>`)
console.log('✔', ra, `(${lo.length} câu)`)
