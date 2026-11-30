// bo-sung-ho-so.mjs — KHÔNG đọc DB, KHÔNG ghi repo. Thêm vào hồ sơ 43 dạng HK2 K9 (bdm/k9/<NDB>.md) các CÂU ĐỀ THI THẬT đã giải + Opus kiểm
// (tệp soạn GKII B055–B057, trường dang=<mã> do trạm soạn phân) để trạm lý thuyết lấy làm nguồn ví dụ. Chạy lại an toàn (cắt phần đã thêm rồi thêm lại).
//   node C:/Users/WBPC/bk-kho-lam-viec/bdm/k9hk2/bo-sung-ho-so.mjs
import fs from 'node:fs'; import path from 'node:path'
const REPO = 'C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2'
const HS = 'C:/Users/WBPC/bk-kho-lam-viec/bdm/k9'
const ids = JSON.parse(fs.readFileSync(path.join(REPO, 'kho-rules/dai/lo/toanmath/batch/k9-hk2-ban-do-ids.json'), 'utf8'))
const dang = JSON.parse(fs.readFileSync(path.join(HS, 'dang.json'), 'utf8'))
const HK2 = ids.nhom.flatMap((x) => x.dang).filter((id) => dang.some((d) => d.d_id === id))
const cau = {} // mã dạng → [{nguon, khoi}]
for (const B of ['B055', 'B056', 'B057']) {
  const dir = path.join(REPO, 'kho-rules/dai/lo/toanmath/batch', B)
  for (const f of fs.readdirSync(dir).filter((f) => /^B\d+-\d+\.soan\.md$/.test(f))) {
    const s = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n')
    const ten = (s.match(/^# ĐỀ \| (.+)$/m) || [])[1] || f
    const iGc = s.search(/^## GHI CHÚ/m); const than = iGc >= 0 ? s.slice(0, iGc) : s
    for (const k of than.split(/^### /m).slice(1)) {
      const dau = k.slice(0, k.indexOf('\n')); const m = dau.match(/dang=(NDB\d+)/); if (!m) continue
      const chac = (dau.match(/chac=([^\s|]+)/) || [])[1] || ''
      const noi = k.slice(k.indexOf('\n') + 1).split(/^## /m)[0].trim()
      ;(cau[m[1]] = cau[m[1]] || []).push({ nguon: `${f.replace('.soan.md', '')} · ${ten} · ${dau.split('|')[0].trim()} · chac=${chac}`, noi })
    }
  }
}
const MOC = '\n\n---\n## CÂU ĐỀ THI THẬT đã giải và kiểm (đề giữa kì II Hà Nội 2024–2026; trạm soạn đề đã xếp vào dạng này)\n'
let tong = 0; const bang = []
for (const id of HK2) {
  const f = path.join(HS, id + '.md'); let s = fs.readFileSync(f, 'utf8'); const i = s.indexOf(MOC); if (i >= 0) s = s.slice(0, i)
  const ds = (cau[id] || []).sort((a, b) => (b.nguon.includes('chac=cao') ? 1 : 0) - (a.nguon.includes('chac=cao') ? 1 : 0)).slice(0, 4)
  if (ds.length) {
    s += MOC + 'Dùng làm NGUỒN ví dụ (đề thật). Lời giải ở đây theo khuôn đề thi (hai phần) — ví dụ của bản đồ phải viết lại theo khuôn `##VD` … `Bài giải:` liền dòng. Bài có hình thì chỉ lấy khi đề hiểu được không cần hình.\n'
    for (const c of ds) s += `\n### ${c.nguon}\n\n${c.noi.slice(0, 4200)}\n`
    tong += ds.length
  } else s += MOC + '(Không có câu nào trong 38 đề giữa kì II được xếp vào dạng này.)\n'
  fs.writeFileSync(f, s)
  const d = dang.find((x) => x.d_id === id); bang.push(`${id} | ${d.n_id} | ${d.d_ten} | câu đề thật: ${(cau[id] || []).length}`)
}
fs.writeFileSync('C:/Users/WBPC/bk-kho-lam-viec/bdm/k9hk2/ds-dang.txt', bang.join('\n') + '\n')
console.log(`${HK2.length} dạng HK2 · đã thêm ${tong} câu đề thật · dạng không có câu: ${HK2.filter((id) => !(cau[id] || []).length).length}`)
console.log(bang.join('\n'))
