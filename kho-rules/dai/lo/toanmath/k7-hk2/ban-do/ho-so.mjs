// ho-so.mjs — CHỈ ĐỌC DB. Dựng hồ sơ cho trạm soạn lý thuyết + ví dụ bản đồ mới KHỐI 7 (mọi dạng nhánh toán).
//   node kho-rules/dai/lo/toanmath/k7-hk2/ban-do/ho-so.mjs            (chạy từ thư mục Repo)
// Ra: <LV>/dang.json (cây + mô tả + ô đang có) · <LV>/<NDB>.md (hồ sơ dạng CẦN SOẠN: mô tả = đích, lý thuyết nhóm, dạng anh em, câu đề thật đã giải)
//     <LV>/nhom-<NNB>.md (lý thuyết nhóm đang có) · <LV>/can-soan.txt (bảng dạng cần soạn).   <LV> = <BK_LV>/bdm/k7
// Cùng cách với K9 (kho-rules/dai/lo/k9/ban-do/, ho-so-k9.mjs). Câu đề thật lấy từ tệp soạn K7 học kì II (trường dang= ở dòng tiêu đề câu).
import fs from 'node:fs'; import path from 'node:path'
import { createRequire } from 'node:module'
const pg = createRequire(path.join(process.cwd(), 'package.json'))('pg')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const LV = path.join(process.env.BK_LV ?? 'C:/Users/WBPC/bk-kho-lam-viec', 'bdm/k7')
fs.mkdirSync(LV, { recursive: true })
const db = new pg.Client({ connectionString: env.DATABASE_URL_RO ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await db.connect(); await db.query('begin read only')
const { rows: cay } = await db.query(`
  select cd.id cd_id, cd.ten cd_ten, cd.nhanh, ch.id ch_id, ch.ten ch_ten, n.id n_id, n.ten n_ten, coalesce(n.mo_ta,'') n_mo_ta, coalesce(n.ly_thuyet,'') n_lt,
         d.id d_id, d.ten d_ten, coalesce(d.mo_ta,'') d_mo_ta, coalesce(d.ly_thuyet,'') d_lt, coalesce(d.vi_du,'') d_vd
  from dai_bdm_chu_de cd join dai_bdm_o o on o.chu_de_id = cd.id join dai_bdm_chuyen_de ch on ch.id = o.chuyen_de_id
  join dai_bdm_nhom n on n.chu_de_id = cd.id and n.chuyen_de_id = ch.id join dai_bdm_dang_bai d on d.nhom_id = n.id
  where cd.khoi = '7' order by cd.thu_tu, o.thu_tu, n.thu_tu, d.thu_tu`)
await db.query('rollback'); await db.end()
const co = (s) => !!s.trim()
// đúng điều kiện cổng B3 (scripts/bdm-b3-xuat-lo.mjs): mô tả · lý thuyết (dạng HOẶC nhóm) · ví dụ
for (const r of cay) r.thieu = [!co(r.d_mo_ta) && 'mô tả', !co(r.d_lt) && !co(r.n_lt) && 'lý thuyết', !co(r.d_vd) && 'ví dụ'].filter(Boolean)
fs.writeFileSync(path.join(LV, 'dang.json'), JSON.stringify(cay, null, 1))

// câu đề thật: tệp soạn K7 học kì II
const B = 'kho-rules/dai/lo/toanmath/batch'; const cau = {}
for (const lo of ['B076', 'B079', 'B080', 'B019', 'B022', 'B023']) for (const f of fs.readdirSync(path.join(B, lo)).filter((x) => /^B\d+-\d+\.soan\.md$/.test(x)).sort()) {
  const s = fs.readFileSync(path.join(B, lo, f), 'utf8').replace(/\r\n/g, '\n')
  const ten = (s.match(/^# ĐỀ \| (.+)$/m) || [])[1] || f
  const iGc = s.search(/^## GHI CHÚ/m); const than = iGc >= 0 ? s.slice(0, iGc) : s
  for (const k of than.split(/^### /m).slice(1)) {
    const dau = k.slice(0, k.indexOf('\n')); const m = dau.match(/dang=(NDB\d+)/); if (!m) continue
    const chac = (dau.match(/chac=([^\s|]+)/) || [])[1] || ''; const loai = (dau.match(/loai=([^\s|]+)/) || [])[1] || ''
    const noi = k.slice(k.indexOf('\n') + 1).split(/^## /m)[0].trim()
    ;(cau[m[1]] = cau[m[1]] || []).push({ nguon: `${f.replace('.soan.md', '')} · ${ten} · ${dau.split('|')[0].trim()} · ${loai} · chac=${chac}`, noi, coHinh: /\*\*Hình/.test(noi), chac, loai })
  }
}
const diem = (c) => (c.chac === 'cao' ? 4 : 0) + (c.coHinh ? 0 : 2) + (c.loai === 'tu_luan' ? 1 : 0)
const bang = []; let soHs = 0
for (const [nid, n] of Object.entries(Object.fromEntries(cay.map((r) => [r.n_id, r])))) if (co(n.n_lt)) fs.writeFileSync(path.join(LV, `nhom-${nid}.md`), `# Lý thuyết NHÓM ${nid} — ${n.n_ten} (đã có trên bản đồ, KHÔNG sửa)\n\n\`\`\`\n${n.n_lt.trim()}\n\`\`\`\n`)
for (const r of cay) {
  const canLt = !co(r.d_lt) && !co(r.n_lt), canVd = !co(r.d_vd)
  if (!canLt && !canVd && co(r.d_mo_ta)) continue
  const anhEm = cay.filter((x) => x.n_id === r.n_id && x.d_id !== r.d_id)
  const ds = (cau[r.d_id] || []).slice().sort((a, b) => diem(b) - diem(a)).slice(0, 5)
  const o = [`### ${r.d_id} — ${r.d_ten}`, `Chủ đề: ${r.cd_id} ${r.cd_ten} › Chuyên đề: ${r.ch_ten} › Nhóm: ${r.n_id} ${r.n_ten}`, '',
    co(r.d_mo_ta) ? `**Mô tả dạng (ĐÍCH):** ${r.d_mo_ta.trim()}` : '**Mô tả dạng: TRỐNG — cần soạn `@mo_ta:` (một câu nhận biết dạng).**', '',
    canLt ? '**Lý thuyết dạng: TRỐNG, lý thuyết nhóm cũng TRỐNG — cần soạn `@ly_thuyet:`.**' : co(r.d_lt) ? `**Lý thuyết dạng ĐÃ CÓ (không viết lại):**\n\n\`\`\`\n${r.d_lt.trim()}\n\`\`\`` : `**Lý thuyết dạng trống nhưng NHÓM đã có lý thuyết (tệp nhom-${r.n_id}.md) — KHÔNG soạn \`@ly_thuyet:\`.**`, '',
    canVd ? '**Ví dụ: TRỐNG — cần soạn `@vi_du:` (2 ví dụ).**' : `**Ví dụ ĐÃ CÓ (không viết lại):**\n\n\`\`\`\n${r.d_vd.trim()}\n\`\`\``, '',
    `**Dạng anh em cùng nhóm (đừng lạc sang):**`, ...anhEm.map((x) => `- ${x.d_id} ${x.d_ten}${co(x.d_mo_ta) ? ' — ' + x.d_mo_ta.trim().replace(/\n/g, ' ').slice(0, 220) : ''}`), '',
    '---', '## CÂU ĐỀ THI THẬT đã giải và kiểm (đề / đề cương giữa kì II, cuối kì II Hà Nội; trạm phân dạng đã xếp vào dạng này)',
    ds.length ? 'Dùng làm NGUỒN ví dụ (đề thật). Lời giải ở đây theo khuôn đề thi (hai phần) — ví dụ của bản đồ phải viết lại theo khuôn `##VD` … `Bài giải:` liền dòng. Bài có hình thì chỉ lấy khi đề hiểu được không cần hình.' : `(Không có câu nào được xếp vào dạng này${(cau[r.d_id] || []).length ? '' : ''}.)`,
    ...ds.map((c) => `\n### ${c.nguon}${c.coHinh ? ' · CÓ HÌNH' : ''}\n\n${c.noi.slice(0, 3800)}`)]
  fs.writeFileSync(path.join(LV, `${r.d_id}.md`), o.join('\n') + '\n'); soHs++
  bang.push(`${r.cd_id} | ${r.n_id} ${r.n_ten} | ${r.d_id} ${r.d_ten} | soạn: ${[!co(r.d_mo_ta) && 'mô tả', canLt && 'lý thuyết', canVd && 'ví dụ'].filter(Boolean).join(' + ')} | câu đề thật ${(cau[r.d_id] || []).length}`)
}
fs.writeFileSync(path.join(LV, 'can-soan.txt'), bang.join('\n') + '\n')
const toan = cay.filter((r) => r.nhanh === 'toan')
console.log(`khối 7: ${cay.length} dạng (nhánh toán ${toan.length}) · cổng B3 đang thiếu ${toan.filter((r) => r.thieu.length).length} dạng · hồ sơ cần soạn ${soHs} → ${LV}`)
const theoCd = {}
for (const r of cay) { const k = `${r.cd_id} ${r.cd_ten} [${r.nhanh}]`; const t = (theoCd[k] = theoCd[k] || { dang: 0, thieu_mo_ta: 0, thieu_lt: 0, thieu_vd: 0, nhom: new Set(), nhom_co_lt: new Set() }); t.dang++; if (!co(r.d_mo_ta)) t.thieu_mo_ta++; if (!co(r.d_lt) && !co(r.n_lt)) t.thieu_lt++; if (!co(r.d_vd)) t.thieu_vd++; t.nhom.add(r.n_id); if (co(r.n_lt)) t.nhom_co_lt.add(r.n_id) }
console.table(Object.fromEntries(Object.entries(theoCd).map(([k, t]) => [k, { dang: t.dang, thieu_mo_ta: t.thieu_mo_ta, thieu_lt: t.thieu_lt, thieu_vd: t.thieu_vd, nhom: t.nhom.size, nhom_co_lt: t.nhom_co_lt.size }])))
