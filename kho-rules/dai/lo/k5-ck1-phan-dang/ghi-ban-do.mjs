// GHI các dạng TÁCH + dạng MỚI của trang kho-rules/dai/k5-ck1-phan-dang-de-xuat.html vào bản đồ khối 5 — Thùy 15/12 "Có, ghi bản đồ".
//   node kho-rules/dai/lo/k5-ck1-phan-dang/ghi-ban-do.mjs          (thử: chạy trong transaction rồi ROLLBACK, in kế hoạch)
//   node kho-rules/dai/lo/k5-ck1-phan-dang/ghi-ban-do.mjs --ghi    (COMMIT, ghi mã vào ban-do-ids.json)
// Nguồn: tach.json (dung.mjs xuất, đúng các dòng trang hiện). CHỈ THÊM nhóm + dạng mới:
//   · không xoá, không đổi tên, không sửa dòng nào có sẵn — 18 dạng cha GIỮ NGUYÊN (mã, tên, câu đang gán / đề xuất);
//   · không gán, không chuyển câu nào (việc đó là lượt phân dạng lại, cần lệnh riêng — spec-ban-do-toan.md §3.4);
//   · dạng tách nằm cùng nhóm với dạng cha, xếp cuối nhóm, thừa hưởng mức độ + bậc lớp của dạng cha; dạng mới để trống hai ô đó.
// Ba chỗ khác với bảng trên trang (để không ghi hai dạng trùng nhau):
//   1. "Quan hệ giữa thành phần và kết quả phép tính" có ở cả mục 2 (tách NDB02115) lẫn mục 3 ⇒ ghi MỘT dạng.
//   2. Tìm x với số thập phân: mục 3 đề một dạng, mục 2 đã tách sẵn hai dạng con của nó ⇒ ghi nhóm mới gồm 3 dạng
//      (cộng trừ · nhân chia · vế còn lại là biểu thức), không ghi thêm dạng trùm.
//   3. "So sánh không tính trực tiếp" (2 câu, hai cách làm, một câu số tự nhiên một câu phân số) ⇒ ghi 2 dạng, mỗi dạng ở chuyên đề của nó.
import fs from 'node:fs'
import pg from 'pg'
const GHI = process.argv.includes('--ghi')
const dir = new URL('./', import.meta.url)
const IDS = new URL('ban-do-ids.json', dir)
if (fs.existsSync(IDS)) throw new Error('ban-do-ids.json đã có — lượt này đã ghi rồi, không ghi lần hai')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const { tach, moi } = JSON.parse(fs.readFileSync(new URL('tach.json', dir), 'utf8'))
const clean = (s) => s.replace(/\s+/g, ' ').trim()
const dung = (dk, loi) => { if (!dk) throw new Error(loi) }
dung(tach.length === 18 && tach.reduce((s, d) => s + d.nhom.length, 0) === 69 && moi.length === 10, 'tach.json không còn 18 dạng → 69 dạng tách + 10 dạng mới — dựng lại trang rồi soát trước khi ghi')

// ───────── nhóm mới
const CDE = 'NCD00228'   // Phép toán với các số
const NHOM_MOI = {
  timx: { chuyen_de: 'NCH00582', ten: 'Tìm thành phần chưa biết của phép tính số thập phân', mo_ta: 'Đề có chỗ trống hoặc chữ x trong phép tính số thập phân và yêu cầu tìm số đó; công cụ: quy tắc tìm số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia.' },
  day: { chuyen_de: 'NCH00582', ten: 'Nâng cao — dãy số thập phân', mo_ta: 'Dãy số thập phân viết theo quy luật: tìm số tiếp theo, tính tổng dãy cách đều. Thường là câu cuối đề.' },
  ss_tn: { chuyen_de: 'NCH00579', ten: 'Nâng cao — so sánh không tính trực tiếp', mo_ta: 'So sánh hai biểu thức số tự nhiên mà không tính ra kết quả từng vế.' },
  ss_ps: { chuyen_de: 'NCH00580', ten: 'Nâng cao — so sánh không tính trực tiếp', mo_ta: 'So sánh một tổng nhiều phân số với một số mà không quy đồng tính cả tổng.' },
}

// ───────── kế hoạch: mỗi dòng = { ten, mo_ta, nhom (mã có sẵn) | nhom_moi (khoá NHOM_MOI), cha? (dạng tách từ), cau? (câu chứng) }
const KH = []
const SANG_NHOM_TIMX = { NDB02109: /^Tìm thành phần chưa biết của phép nhân, phép chia/, NDB02110: /^Tìm x khi vế còn lại/ }
let boQuaTrung = 0
for (const d of tach) for (const n of d.nhom) {
  if (d.id === 'NDB02115' && /^Quan hệ giữa thành phần và kết quả/.test(n.ten)) { boQuaTrung++; continue }   // ghi một lần ở phần dạng mới
  const r = { ten: clean(n.ten), mo_ta: clean(`${n.mo} Tách từ dạng ${d.id} «${d.ten}».`), cha: d.id, so_cau_may_dem: n.so_cau }
  if (SANG_NHOM_TIMX[d.id]?.test(n.ten)) r.nhom_moi = 'timx'; else r.nhom_cua_cha = true
  KH.push(r)
}
dung(boQuaTrung === 1 && KH.filter((r) => r.nhom_moi === 'timx').length === 2, 'không tìm thấy đủ 3 dòng đặc biệt (quan hệ thành phần · tìm x nhân chia · tìm x biểu thức) trong tach.json')

const M = (dau) => { const m = moi.filter((x) => x.ten.startsWith(dau)); dung(m.length === 1, `dạng mới "${dau}…": thấy ${m.length} dòng`); return m[0] }
const them = (m, o) => KH.push({ ten: clean(o.ten ?? m.ten), mo_ta: clean(o.mo_ta ?? m.mo), cau: o.cau ?? m.cau, ...(o.nhom ? { nhom: o.nhom } : { nhom_moi: o.nhom_moi }) })
them(M('Tìm thành phần chưa biết của phép tính (tìm x) — phân số'), { nhom: 'NNB01882' })
{
  M('Tìm thành phần chưa biết của phép tính (tìm x) — số thập phân')   // chỉ để chắc dòng này còn trên trang; câu chứng của nó thuộc hai dạng nhân chia / biểu thức
  KH.unshift({ ten: 'Tìm thành phần chưa biết của phép cộng, phép trừ số thập phân', mo_ta: 'Đề có chỗ trống hoặc chữ x trong phép cộng / trừ số thập phân: "… + 14,25 = 38,6", "x - 2,75 = 4,5". Giải bằng quy tắc tìm số hạng, số bị trừ, số trừ.', cau: ['T1050000002040'], nhom_moi: 'timx' })
}
them(M('Tính thuận tiện chỉ có phép nhân số tự nhiên'), { nhom: 'NNB01880' })
them(M('Quan hệ giữa thành phần và kết quả phép tính'), { nhom: 'NNB01888' })
them(M('Tìm số thập phân thoả điều kiện về chữ số'), { nhom: 'NNB01887' })
them(M('Lập hỗn số lớn nhất / bé nhất từ các thẻ số'), { nhom: 'NNB01885' })
them(M('Dãy số thập phân'), { nhom_moi: 'day' })
{
  const m = M('So sánh không tính trực tiếp'); dung(m.cau.length === 2, 'dạng so sánh không tính trực tiếp không còn đúng 2 câu chứng')
  them(m, { ten: 'So sánh hai tích không tính trực tiếp', mo_ta: '"So sánh A = 1995 × 1995 và B = 1994 × 1996": tách một thừa số thành tổng / hiệu rồi so phần chênh, không nhân ra kết quả.', cau: [m.cau[0]], nhom_moi: 'ss_tn' })
  them(m, { ten: 'So sánh tổng dãy phân số với một số', mo_ta: '"So sánh 1/9 + 1/16 + … + 1/400 với 1": thay mỗi phân số bằng phân số lớn hơn (hoặc bé hơn) tách được thành hiệu để các số hạng triệt tiêu.', cau: [m.cau[1]], nhom_moi: 'ss_ps' })
}
them(M('Chu vi hình tam giác'), { nhom: 'NNB02083' })
them(M('Điền chữ số còn thiếu vào phép tính số thập phân'), { nhom: 'NNB01888' })
// dạng tìm x cộng trừ đứng đầu nhóm tìm x: đưa hai dạng tìm x còn lại lên sát sau nó
KH.sort((a, b) => (b.nhom_moi === 'timx') - (a.nhom_moi === 'timx'))

// ───────── ghi
const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
await c.query('begin'); await c.query("set local statement_timeout='60s'")
const q = async (s, p = []) => (await c.query(s, p)).rows
const k5 = `from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id where cd.khoi = '5'`
const truoc = await q(`select d.id, d.nhom_id, d.ten, d.mo_ta, d.thu_tu, d.muc_do, d.bac_toi_thieu, d.updated_at ${k5} order by d.id`)
const cha = new Map(truoc.map((r) => [r.id, r]))
for (const d of tach) dung(cha.get(d.id)?.ten === d.ten, `dạng cha ${d.id} đã đổi tên / không còn ở khối 5 — chụp lại (chup.mjs) rồi soát`)
const nhomCo = new Map((await q(`select n.id, n.chu_de_id, n.chuyen_de_id, n.ten from dai_bdm_nhom n join dai_bdm_chu_de cd on cd.id = n.chu_de_id where cd.khoi = '5'`)).map((r) => [r.id, r]))
for (const r of KH) if (r.nhom) dung(nhomCo.has(r.nhom), `nhóm ${r.nhom} không thuộc khối 5`)
for (const [key, n] of Object.entries(NHOM_MOI)) {
  dung((await q(`select 1 from dai_bdm_o where chu_de_id = $1 and chuyen_de_id = $2`, [CDE, n.chuyen_de])).length === 1, `ô ${CDE} × ${n.chuyen_de} không có`)
  dung(![...nhomCo.values()].some((x) => x.chuyen_de_id === n.chuyen_de && x.ten === n.ten), `nhóm «${n.ten}» đã có ở ${n.chuyen_de} (${key})`)
}
// tên dạng sắp thêm không được trùng tên dạng đang có ở khối 5, cũng không trùng nhau
const tenCo = new Set(truoc.map((r) => r.ten))
dung(new Set(KH.map((r) => r.ten)).size === KH.length, 'kế hoạch có hai dạng trùng tên: ' + KH.map((r) => r.ten).filter((t, i, a) => a.indexOf(t) !== i).join(' · '))
dung(!KH.some((r) => tenCo.has(r.ten)), 'tên đã có trong bản đồ khối 5: ' + KH.filter((r) => tenCo.has(r.ten)).map((r) => r.ten).join(' · '))

const ra = { ghi_luc: null, nhom_moi: {}, dang: [] }
for (const [key, n] of Object.entries(NHOM_MOI)) {
  const r = (await q(`insert into dai_bdm_nhom(chu_de_id, chuyen_de_id, ten, mo_ta) values ($1,$2,$3,$4) returning id, thu_tu`, [CDE, n.chuyen_de, n.ten, n.mo_ta]))[0]
  ra.nhom_moi[key] = { id: r.id, chuyen_de: n.chuyen_de, thu_tu: r.thu_tu, ten: n.ten }
}
for (const r of KH) {
  const p = r.cha ? cha.get(r.cha) : null
  const nhom = r.nhom ?? (r.nhom_moi ? ra.nhom_moi[r.nhom_moi].id : p.nhom_id)
  const x = (await q(`insert into dai_bdm_dang_bai(nhom_id, ten, mo_ta, muc_do, bac_toi_thieu) values ($1,$2,$3,$4,$5) returning id, thu_tu`, [nhom, r.ten, r.mo_ta, p?.muc_do ?? null, p?.bac_toi_thieu ?? null]))[0]
  ra.dang.push({ id: x.id, nhom, thu_tu: x.thu_tu, ten: r.ten, ...(r.cha ? { tach_tu: r.cha, so_cau_may_dem: r.so_cau_may_dem } : { moi: true, cau_chung: r.cau }) })
}
// soát trong transaction: dòng cũ không đổi gì (so mọi cột đã đọc, kể cả updated_at), số dạng tăng đúng bằng số dòng thêm
const sau = await q(`select d.id, d.nhom_id, d.ten, d.mo_ta, d.thu_tu, d.muc_do, d.bac_toi_thieu, d.updated_at ${k5} order by d.id`)
const moiId = new Set(ra.dang.map((r) => r.id))
const cuSau = sau.filter((r) => !moiId.has(r.id))
dung(JSON.stringify(cuSau) === JSON.stringify(truoc), 'dòng dạng có sẵn bị đổi — DỪNG')
dung(sau.length === truoc.length + KH.length, `số dạng khối 5: ${truoc.length} → ${sau.length}, lẽ ra +${KH.length}`)

console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'}: +${Object.keys(NHOM_MOI).length} nhóm · +${ra.dang.length} dạng (${ra.dang.filter((r) => r.tach_tu).length} dạng tách · ${ra.dang.filter((r) => r.moi).length} dạng mới) · dạng khối 5: ${truoc.length} → ${sau.length} · dòng cũ không đổi ✔`)
for (const [key, n] of Object.entries(ra.nhom_moi)) console.log(`  nhóm mới ${n.id} (${n.chuyen_de}, thứ tự ${n.thu_tu}) «${n.ten}» [${key}]`)
let cu = ''
for (const r of ra.dang) {
  const dau = r.tach_tu ? `tách ${r.tach_tu} «${cha.get(r.tach_tu).ten}»` : 'DẠNG MỚI'
  if (dau !== cu) { console.log(`  ── ${dau}`); cu = dau }
  console.log(`     ${r.id}  ${r.nhom} #${r.thu_tu}  ${r.ten}${r.tach_tu ? `  (~${r.so_cau_may_dem} câu)` : `  [${r.cau_chung.join(', ')}]`}`)
}
if (GHI) {
  await c.query('commit'); ra.ghi_luc = new Date().toISOString()
  fs.writeFileSync(IDS, JSON.stringify(ra, null, 1)); console.log('đã COMMIT · mã → kho-rules/dai/lo/k5-ck1-phan-dang/ban-do-ids.json')
} else await c.query('rollback')
await c.end()
