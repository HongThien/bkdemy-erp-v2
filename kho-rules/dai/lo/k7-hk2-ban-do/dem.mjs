// Đếm đề Hà Nội hỏi từng dạng: gộp kết quả bước 2 + câu người đã gán + câu máy đề xuất mức cao (không vào lô) → cau-dang.json, hk1.json.
// node kho-rules/dai/lo/k7-hk2-ban-do/dem.mjs   (chạy sau buoc2-gop). Không đụng DB.
import fs from 'node:fs'
const O = 'kho-rules/dai/lo/', D = O + 'k7-hk2-ban-do/', doc = (f) => JSON.parse(fs.readFileSync(f, 'utf8'))
const cau = doc(O + 'k7-hk2-loc-trung/cau.json'), nguoi = doc(D + 'mau-nguoi.json'), cao = doc(D + 'mau-cao.json'), bd = new Set(doc(D + 'ban-do.json').map((x) => x.dang))
const sua = fs.existsSync(D + 'sua-tay.json') ? doc(D + 'sua-tay.json') : {}   // {ma: {dang, y, ly_do}} em đọc lại và chốt
const kq = new Map(), thu = new Map()
for (const k of doc(D + 'ket_qua.json')) kq.set(k.ma_cau, { dang: k.dang_bai_id, chac: k.chac, dang2: k.dang_bai_id_2, ly_do: k.ly_do, cd: k.cd })
// `y` (dạng của từng ý) không qua buoc2-gop nên đọc lại từ tệp ra; lai- ghi đè lo-
for (const cd of fs.readdirSync(D).filter((x) => /^NCD\d+$/.test(x))) for (const f of fs.readdirSync(D + cd).filter((x) => /\.out\.json$/.test(x)).sort((a, b) => a.startsWith('lai') - b.startsWith('lai'))) for (const r of doc(`${D}${cd}/${f}`)) {
  thu.set(r.ma_cau, { cd, y: r.y ?? null })
  if (cd === 'NCD00151') kq.set(r.ma_cau, { dang: r.dang, chac: r.chac, ly_do: r.ly_do, cd })
}
// lượt 2 (31 tài liệu 2023–2024): them/*.out.json, cùng khuôn {ma_cau, dang, chac, y, ly_do}; dang nhận cả NDB… và TK…
for (const f of fs.existsSync(D + 'them') ? fs.readdirSync(D + 'them').filter((x) => /\.out\.json$/.test(x)) : []) for (const r of doc(D + 'them/' + f)) { kq.set(r.ma_cau, { dang: r.dang, chac: r.chac, ly_do: r.ly_do, cd: f }); thu.set(r.ma_cau, { cd: f, y: r.y ?? null }) }
const THK = (m) => (/^TK/.test(m ?? '') ? 'NDB01349' : m)
const ra = cau.filter((x) => !x.hk1).map((x) => {
  const ma = [x.id, ...(x.ban ?? [])], lay = (f) => ma.map(f).find((v) => v !== undefined)   // nhóm trùng có thể đổi mã đại diện khi thêm nguồn
  const k = lay((i) => kq.get(i)), n = lay((i) => nguoi[i]), s = lay((i) => sua[i])
  let dang = k ? k.dang : x.dx, chac = k ? k.chac : 'cao', ly = k?.ly_do ?? '', y = lay((i) => thu.get(i))?.y ?? null
  if (/^(NCD|THIEU|KHAC)/.test(dang ?? '')) dang = null
  if (n) { if (THK(dang) !== n) dang = n; chac = 'cao' } // giữ TK… của trạm khi cùng là NDB01349
  if (s) { if ('dang' in s) dang = s.dang; if ('y' in s) y = s.y; chac = s.chac ?? 'cao'; ly = s.ly_do ?? ly }
  // ý hỏi cả tổng lẫn hiệu thì trạm chỉ ghi dạng trừ; đề có phép cộng hai đa thức thì tính thêm dạng cộng
  if ([dang, ...(y ?? [])].includes('NDB03996') && /[A-Z]\s*\((x|y|t)\)\s*\+\s*[A-Z]\s*\(/i.test(x.de)) y = [...(y ?? []), 'NDB03995']
  const tk = [...new Set([dang, ...(y ?? [])].filter((m) => /^TK/.test(m ?? '')))], tho = [dang, ...(y ?? [])].map(THK).filter((m) => /^NDB/.test(m ?? ''))
  dang = THK(dang); const trong = [...new Set(tho)].filter((m) => bd.has(m)), ngoai = [...new Set(tho)].filter((m) => !bd.has(m))
  const nhan = !trong.length && (ngoai.length || /^NGOAI/.test(ly)) ? 'NGOAI' : null
  return { ...x, dang: trong.includes(dang) ? dang : trong[0] ?? null, y: trong, tk, ngoai, chac: dang ? chac : null, ly_do: ly, nhan, nguoi: !!n }
})
fs.writeFileSync(D + 'cau-dang.json', JSON.stringify(ra))
fs.writeFileSync(D + 'hk1.json', JSON.stringify([...cau.filter((x) => x.hk1), ...ra.filter((x) => x.nhan)], null, 1))
const so = (f) => ra.filter(f).length
console.log('câu', ra.length, 'có dạng', so((x) => x.dang), 'ngoài phạm vi', so((x) => x.nhan), 'chưa có dạng', so((x) => !x.dang && !x.nhan), 'nhiều dạng', so((x) => x.y.length > 1))
// đo: trạm xếp so với người gán, so với máy mức cao
for (const [t, m] of [['người gán', nguoi], ['máy mức cao', cao]]) { const v = Object.entries(m).filter(([i]) => kq.has(i)), d = v.filter(([i, g]) => THK(kq.get(i).dang) === g || (thu.get(i)?.y ?? []).map(THK).includes(g)); console.log(`khớp ${t}: ${d.length}/${v.length}`, 'lệch:', v.filter((z) => !d.includes(z)).map(([i, g]) => `${i} ${g}→${kq.get(i).dang}`).join(' · ')) }
