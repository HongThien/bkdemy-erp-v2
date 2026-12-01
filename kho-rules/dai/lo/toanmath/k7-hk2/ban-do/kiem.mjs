// kiem.mjs — máy kiểm KHUÔN tệp soạn mô tả / lý thuyết / ví dụ cho bản đồ mới KHỐI 7. KHÔNG đọc DB (đọc <LV>/dang.json do ho-so.mjs dựng).
//   node kho-rules/dai/lo/toanmath/k7-hk2/ban-do/kiem.mjs <tệp ra.txt> [<NDB…,NDB…>]      (chạy từ thư mục Repo)
// Khuôn tệp:   === NDB03977
//              @mo_ta:        (CHỈ khi dạng đang trống mô tả)   một đoạn 1–3 dòng
//              @ly_thuyet:    (CHỈ khi dạng VÀ nhóm đều trống lý thuyết)   ##TC / ##PP / ##CY / ##DN / ##DL / ##NX
//              @vi_du:        (CHỈ khi dạng đang trống ví dụ)   ##VD …đề… ⏎⏎ Bài giải: ⏎ …lời giải liền dòng… (1–3 ví dụ)
// Dùng lại luật khuôn của khối 9 (kho-rules/dai/lo/k9/ban-do/kiem.mjs: docTep + kiemKhoi) — ở đây chỉ thêm phần RIÊNG khối 7:
// ô nào được soạn theo tình trạng từng dạng · @mo_ta · số ví dụ 1–3 (luật K7) · dấu nhân là dấu chấm.
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { docTep as docTepK9, kiemKhoi as kiemKhoiK9 } from '../../../k9/ban-do/kiem.mjs'

export const LV = path.join(process.env.BK_LV ?? 'C:/Users/WBPC/bk-kho-lam-viec', 'bdm/k7')
const VD_GIA = '##VD\nx\n\nBài giải:\nx\nVậy x.\n\n##VD\nx\n\nBài giải:\nx\nVậy x.' // lấp chỗ khi dạng không cần ví dụ / chỉ có 1 ví dụ, để dùng lại kiemKhoi của khối 9

export function docTep(txt) {
  let t = txt.replace(/\r\n/g, '\n'); const iGc = t.search(/^## GHI CHÚ/m); if (iGc >= 0) t = t.slice(0, iGc)
  const moTa = {}
  for (const k of t.split(/^=== /m).slice(1)) {
    const id = k.slice(0, k.indexOf('\n')).trim(); const than = k.slice(k.indexOf('\n') + 1)
    const m = than.match(/^@mo_ta:[ \t]*\n([\s\S]*?)(?=^@ly_thuyet:|^@vi_du:|(?![\s\S]))/m)
    moTa[id] = m ? m[1].trim() : null
  }
  return docTepK9(txt).map((k) => ({ ...k, mo_ta: moTa[k.id] ?? null }))
}

// can = { moTa, lt, vd } — ô nào của dạng đang trống (được phép và phải soạn)
export function kiemKhoi(k, can) {
  const loi = []
  if (can.moTa && !k.mo_ta) loi.push('thiếu @mo_ta (dạng đang trống mô tả)')
  if (!can.moTa && k.mo_ta) loi.push('dạng ĐÃ CÓ mô tả — không được viết @mo_ta')
  if (k.mo_ta) {
    if (k.mo_ta.split('\n').length > 3 || k.mo_ta.length > 420) loi.push(`mô tả dài quá (${k.mo_ta.length} chữ) — 1–3 dòng, ≤ 420 chữ`)
    if (/^##|^@/m.test(k.mo_ta)) loi.push('mô tả không dùng thẻ ##')
    if (/\n[ \t]*\n/.test(k.mo_ta)) loi.push('mô tả không có dòng trống')
  }
  if (!can.vd && k.vd) loi.push('dạng ĐÃ CÓ ví dụ — không được viết @vi_du')
  if (can.vd && !k.vd) loi.push('thiếu @vi_du (dạng đang trống ví dụ) — không có nguồn thì ghi dạng vào mục THIẾU NGUỒN và báo điều phối')
  const soVd = ((k.vd ?? '').match(/^##VD/gm) || []).length
  if (k.vd && soVd > 3) loi.push(`ví dụ: tối đa 3 ##VD (có ${soVd})`)
  // dùng lại luật khối 9; khối 7 cho 1–3 ví dụ ⇒ có đúng 1 thì thêm 1 ví dụ giả để qua mức "≥ 2" của khối 9
  const vdKiem = !k.vd ? VD_GIA : soVd === 1 ? k.vd + '\n\n' + VD_GIA.split('\n\n').slice(0, 2).join('\n\n') : k.vd
  for (const l of kiemKhoiK9({ ...k, vd: vdKiem }, { canLt: can.lt })) loi.push(l)
  const tat = [k.mo_ta, k.lt, k.vd].filter(Boolean).join('\n')
  for (const m of tat.matchAll(/\$([^$]+)\$/g)) {
    if (/\\cdot|\\times/.test(m[1])) loi.push(`dấu nhân khối 7 là dấu chấm (cấm \\cdot, \\times): «${m[1].slice(0, 40)}»`)
    if (/\{,\}/.test(m[1])) loi.push(`số thập phân khối 7 viết 0,25 (không {,}): «${m[1].slice(0, 40)}»`)
  }
  if (/Hướng dẫn giải/.test(k.vd ?? '')) loi.push('ví dụ: nhãn lời giải là "Bài giải:" (app chỉ tách được nhãn này)')
  return loi
}

export const canCua = (d) => ({ moTa: !d.d_mo_ta.trim(), lt: !d.d_lt.trim() && !d.n_lt.trim(), vd: !d.d_vd.trim() })

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [tep, dsArg] = process.argv.slice(2)
  if (!tep) { console.error('Dùng: node …/kiem.mjs <tệp ra.txt> [<NDB…,NDB…>]'); process.exit(2) }
  const dang = JSON.parse(readFileSync(path.join(LV, 'dang.json'), 'utf8'))
  const khoi = docTep(readFileSync(tep, 'utf8'))
  const loi = []
  const ds = dsArg ? dsArg.split(',') : khoi.map((k) => k.id)
  for (const id of ds) if (!khoi.some((k) => k.id === id)) loi.push(`${id}: THIẾU khối`)
  if (new Set(khoi.map((k) => k.id)).size !== khoi.length) loi.push('có mã dạng lặp lại trong tệp')
  for (const k of khoi) {
    const d = dang.find((x) => x.d_id === k.id)
    if (!d) { loi.push(`${k.id}: không phải dạng của bản đồ mới khối 7`); continue }
    if (dsArg && !ds.includes(k.id)) loi.push(`${k.id}: không thuộc danh sách giao`)
    for (const l of kiemKhoi(k, canCua(d))) loi.push(`${k.id}: ${l}`)
  }
  for (const l of loi) console.log('✖ ' + l)
  console.log(`${tep.split(/[\\/]/).pop()}: ${khoi.length} khối · mô tả ${khoi.filter((k) => k.mo_ta).length} · lý thuyết ${khoi.filter((k) => k.lt).length} · ví dụ ${khoi.reduce((s, k) => s + ((k.vd ?? '').match(/^##VD/gm) || []).length, 0)} · lỗi ${loi.length}`)
  process.exit(loi.length ? 1 : 0)
}
