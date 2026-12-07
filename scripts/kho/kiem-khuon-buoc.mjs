// kiem-khuon-buoc.mjs — kiểm KHUÔN BƯỚC của Phần 2 lời giải Hình K7 · K8 · K9 (spec-giai-bai.md §A6b, Thùy 07/12).
//
//   import { kiemKhuonBuoc } from '../kiem-khuon-buoc.mjs'
//   const { loi, nhac } = kiemKhuonBuoc(phan2, { loai: 'tu_luan' })   // loi = chặn; nhac = nhắc, không chặn
//
// Luật kiểm (đúng như §A6b.1):
//   · có dòng "Bước N: <đích>" (N = 1, 2, … liên tục, đích sau dấu ":" không rỗng); không dòng nào đứng trước "Bước 1:" (trừ "Lưu ý:");
//   · dòng cuối mỗi ý (hoặc cả lời giải nếu không chia ý) là "Vậy …" / "Do đó …" / "Chọn X." — kết luận nằm NGOÀI các bước;
//   · Phần 2 có nhãn ý "a)" / "1)" đứng một mình ⇒ mỗi ý đánh số Bước lại từ 1, mỗi ý đủ khuôn;
//   · không móc sơ đồ "[[so-do:nK]]" (sơ đồ tư duy chỉ còn K6, K11–K12);
//   · loai = tu_luan mà không có dòng Bước nào ⇒ lỗi. Câu trắc nghiệm / trả lời ngắn một phép tính không có Bước thì được (§A6b.1) —
//     nhưng đã có Bước thì phải đúng khuôn.
// Chỉ nhắc (không chặn): một ý chỉ 1 Bước (tu_luan); quá 8 Bước.
const BUOC = /^Bước\s*(\d+)\s*:\s*(.*)$/
const NHAN_Y = /^(?:[a-h]|\d{1,2})\)\s*$/
const KET = /^(?:Vậy|Do đó|Chọn)\b/

export function kiemKhuonBuoc(phan2, { loai = 'tu_luan' } = {}) {
  const loi = [], nhac = []
  const dong = String(phan2 || '').replace(/\r\n/g, '\n').split('\n').map((s) => s.trim()).filter(Boolean)
    .filter((s) => !/^\*\*Phần 2\. Trình bày\*\*$/.test(s))
  if (dong.some((d) => /\[\[so-do:/.test(d))) loi.push('có móc sơ đồ [[so-do:…]] — K7–K9 dùng khuôn Bước, không sơ đồ tư duy')
  if (!dong.some((d) => BUOC.test(d))) {
    if (loai === 'tu_luan') loi.push('chưa chia Bước: cần các dòng "Bước 1: <đích>" … rồi "Vậy …"')
    return { loi, nhac }
  }
  const doan = []
  let cur = { nhan: null, dong: [] }
  for (const d of dong) {
    if (NHAN_Y.test(d)) { doan.push(cur); cur = { nhan: d, dong: [] } } else cur.dong.push(d)
  }
  doan.push(cur)
  for (const o of doan) {
    if (!o.dong.length) continue
    const ten = o.nhan ? `ý ${o.nhan}` : 'lời giải'
    let cho = 1, truoc = true, n = 0
    for (const d of o.dong) {
      const m = d.match(BUOC)
      if (m) {
        truoc = false; n++
        if (Number(m[1]) !== cho) loi.push(`${ten}: «Bước ${m[1]}» sai thứ tự (cần Bước ${cho})`)
        cho = Number(m[1]) + 1
        if (!m[2].trim()) loi.push(`${ten}: Bước ${m[1]} thiếu đích sau dấu ":"`)
      } else if (truoc && !/^Lưu ý:/.test(d)) loi.push(`${ten}: dòng đứng trước "Bước 1:" — «${d.slice(0, 40)}»`)
    }
    if (!n) { loi.push(`${ten}: không có dòng "Bước N:" (ý khác đã chia Bước)`); continue }
    const cuoi = o.dong[o.dong.length - 1]
    if (!KET.test(cuoi)) loi.push(`${ten}: dòng cuối phải là "Vậy …" / "Do đó …" / "Chọn X." (gặp «${cuoi.slice(0, 40)}»)`)
    if (n === 1 && loai === 'tu_luan') nhac.push(`${ten}: chỉ 1 Bước — xem lại có cần chia không`)
    if (n > 8) nhac.push(`${ten}: ${n} Bước (> 8) — gộp bớt mốc`)
  }
  return { loi, nhac }
}
