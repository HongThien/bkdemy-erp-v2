// Chuyên đề "Chuyên đề nâng cao Đại số 7" (Thùy 21/10): gom CÂU NÂNG CAO CUỐI của đề thi + đề cương Toán 7 GIỮA KÌ trong Kho đề thi,
// THAM CHIẾU TỪ KHO (câu phải ở kho chuẩn + đã xếp dạng bài bản đồ mới — đúng tập builder dùng: _tl_bdm_cau_vi_tri). Câu chưa vào kho
// (chưa duyệt / chưa xếp dạng bài) KHÔNG đưa vào — liệt kê cho Thùy.
//   Câu nâng cao: đề cương = mọi câu Đại trong phần tên có "nâng cao"; đề thi = câu Đại cuối đề (+ các ý cùng bài nếu là bài nhiều ý).
// Khối: --khoi 8 (mặc định 7) — Thùy 21/10 "tương tự với lớp 8". Tên + thư mục kết quả theo khối.
// Chạy: node scripts/_cd_nang_cao_dai7.mjs            → chỉ đọc, in báo cáo + ghi kho-rules/dai/lo/cd-nang-cao-dai7/ket-qua.json
//       node scripts/_cd_nang_cao_dai7.mjs --tao      → tạo chuyên đề (tai_lieu loai chuyen_de) qua đúng RPC builder
//       node scripts/_cd_nang_cao_dai7.mjs --them     → chuyên đề đã có: chỉ THÊM câu mới vào kho (sau khi Thùy duyệt đề), giữ chỗ đã sửa
//       thêm --thu để chạy thử trong ROLLBACK (giả lập mọi câu đã duyệt)
//       --them --tat-ca (Thùy 21/10: chuyên đề ÔN TẬP ⇒ không cần duyệt): đưa HẾT câu nâng cao vào — dạng bài đã gán → đề xuất → khối chưa khớp
//       --chi-de <id,id…> (13/12, K7: "đọc các đề cương mới update hôm nay và bổ sung vào file chuyên đề"): chỉ xét các đề này — dùng với --them để
//       nối câu nâng cao của đề MỚI vào chuyên đề đã có mà không đưa lại câu Thùy đã rút. Kết quả ghi ket-qua-bo-sung.json (không đè ket-qua.json).
import pg from 'pg'
import fs from 'node:fs'
const url = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: url }); await c.connect()
const q = async (s, a) => (await c.query(s, a)).rows
const TAO = process.argv.includes('--tao')
const KHOI = process.argv.includes('--khoi') ? process.argv[process.argv.indexOf('--khoi') + 1] : '7'
// --ki ck1 (Thùy 09/12, K8): CUỐI KÌ 1 — đề thi năm 2024-2025 · 2025-2026 + đề cương năm 2025-2026 · 2026-2027. Không cờ ⇒ giữa kì như cũ.
const KI = process.argv.includes('--ki') ? process.argv[process.argv.indexOf('--ki') + 1] : 'gk'
if (!['gk', 'ck1'].includes(KI)) throw new Error(`--ki ${KI} không hỗ trợ (gk | ck1)`)
const TEN = KI === 'ck1' ? `Chuyên đề nâng cao Đại số ${KHOI} — Cuối kì 1` : `Chuyên đề nâng cao Đại số ${KHOI}`
const OUT = KI === 'ck1' ? `kho-rules/dai/lo/cd-nang-cao-dai${KHOI}-ck1` : `kho-rules/dai/lo/cd-nang-cao-dai${KHOI}`

await q('begin')
const [ad] = await q("select tk.id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where lower(ns.email) = 'admin@gmail.com' limit 1")
await q("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: ad.id, role: 'authenticated' })])

// CHỈ đề GIỮA KÌ (đề kiểm tra giữa kì + đề cương ôn tập giữa kì) — Thùy 21/10 "chỉ tính đề giữa kì thôi"
const des = KI === 'ck1'
  // 13/12 (K9): đề cương "ôn tập học kì I" cũng là cuối kì 1; tên KHÔNG ghi năm (52 đề cương K9 "… · phần Đại số / phần Hình") ⇒ đọc năm ở cau_hinh.deThi.nam (năm đầu của năm học).
  ? await q(`select id, ten, cau_hinh from tai_lieu where loai = 'de_thi' and mon = 'Toán' and khoi = $1 and ten not ilike '%giữa%'
               and ((coalesce(cau_hinh->'deThi'->>'kieu', 'de_thi') = 'de_thi' and ten ~* 'cuối học kì (1|I)\\M' and ten ~ '(2024 *[-–] *2025|2025 *[-–] *2026)')
                 or (cau_hinh->'deThi'->>'kieu' = 'de_cuong' and ten ~* '(cuối|ôn tập) học kì (1|I)\\M'
                     and (ten ~ '(2025 *[-–] *2026|2026 *[-–] *2027)' or (ten !~ '20[0-9]{2} *[-–] *20[0-9]{2}' and cau_hinh->'deThi'->>'nam' in ('2025', '2026')))))
             order by created_at`, [KHOI])
  : await q(`select id, ten, cau_hinh from tai_lieu where loai = 'de_thi' and mon = 'Toán' and khoi = $1 and ten ilike '%giữa%' order by created_at`, [KHOI])
const CHI_DE = process.argv.includes('--chi-de') ? process.argv[process.argv.indexOf('--chi-de') + 1].split(',') : null
if (CHI_DE) {
  const la = CHI_DE.filter((id) => !des.some((d) => d.id === id))
  if (la.length) { console.log('--chi-de có đề không thuộc bộ đề của chuyên đề:', la.join(', ')); await q('rollback'); process.exit(1) }
  des.splice(0, des.length, ...des.filter((d) => CHI_DE.includes(d.id)))
}
const chon = []   // { ma_cau, de, ly_do }
for (const d of des) {
  const cs = await q(`select stt, ma_cau, kho, phan_tieu_de, xoa from fn_de_thi_cau($1) order by stt`, [d.id])
  const dai = cs.filter((x) => x.kho === 'dai' && !x.xoa)
  const laDeCuong = d.cau_hinh?.deThi?.kieu === 'de_cuong'
  // --de-trong (13/12, K9): phần "dành cho học sinh khá giỏi" cũng là phần nâng cao; đề cương kèm ĐỀ THAM KHẢO bên trong ("ĐỀ SỐ 01", "Đề kiểm tra
  // tham khảo", "Đề ôn tập — … tự luận") ⇒ lấy thêm câu Đại cuối của TỪNG đề tham khảo (cùng luật "câu Đại cuối đề"). Cờ riêng để không đổi kết quả khối đã làm.
  const DE_TRONG = process.argv.includes('--de-trong')
  let lay = dai.filter((x) => (DE_TRONG ? /nâng cao|khá giỏi/i : /nâng cao/i).test(x.phan_tieu_de ?? ''))
  let ly = 'phần nâng cao'
  if (DE_TRONG && laDeCuong) {
    const theoPhan = new Map()
    for (const x of dai) if (/đề (số|tham khảo|ôn tập|kiểm tra|minh ho[ạa])/i.test(x.phan_tieu_de ?? '') && !/trắc nghiệm/i.test(x.phan_tieu_de ?? '')) theoPhan.set(x.phan_tieu_de, x)   // giữ câu Đại cuối của phần
    for (const cuoi of theoPhan.values()) if (!lay.some((y) => y.ma_cau === cuoi.ma_cau)) {
      const nhom = (d.cau_hinh?.deThi?.nhomBai ?? []).find((g) => Array.isArray(g.cau) && g.cau.some((y) => y.ma_cau === cuoi.ma_cau))
      for (const y of nhom ? dai.filter((z) => nhom.cau.some((w) => w.ma_cau === z.ma_cau)) : [cuoi]) chon.push({ ma_cau: y.ma_cau, de: d.ten, ly_do: 'câu Đại cuối đề tham khảo trong đề cương' })
    }
  }
  if (!lay.length) {
    const cuoi = dai[dai.length - 1]
    if (!cuoi) continue
    const nhom = (d.cau_hinh?.deThi?.nhomBai ?? []).find((g) => Array.isArray(g.cau) && g.cau.some((x) => x.ma_cau === cuoi.ma_cau))
    lay = nhom ? dai.filter((x) => nhom.cau.some((y) => y.ma_cau === x.ma_cau)) : [cuoi]
    ly = laDeCuong ? 'câu Đại cuối đề cương (không có phần nâng cao)' : 'câu Đại cuối đề'
  }
  for (const x of lay) chon.push({ ma_cau: x.ma_cau, de: d.ten, ly_do: ly })
}
// bỏ trùng (1 câu dùng ở nhiều đề) — giữ lần đầu, ghi thêm đề
const theoMa = new Map()
for (const x of chon) { const o = theoMa.get(x.ma_cau); if (o) o.de2.push(x.de); else theoMa.set(x.ma_cau, { ...x, de2: [] }) }
// Câu Thùy đã bỏ khỏi chuyên đề — không đưa lại khi chạy --them (21/10: T107000000294 là câu cuối đề GK nhưng KHÔNG phải nâng cao)
const LOAI_TRU = new Set(KHOI === '7' ? ['T107000000294'] : [])
const ds = [...theoMa.values()].filter((x) => !LOAI_TRU.has(x.ma_cau))

// --thu: THỬ (ROLLBACK cuối) — giả lập mọi câu nâng cao đã duyệt nội dung để kiểm đường --them, không ghi gì
const THU = process.argv.includes('--thu')
if (THU) { await q(`select set_config('kho.duyet_noi_dung', 'on', true)`); await q(`update dai_cau_hoi set da_duyet = true where ma_cau = any($1) and not da_duyet`, [ds.map((x) => x.ma_cau)]) }
const vt = new Map((await q(`select x.ma_cau, x.dang_bai_id, x.nhom_id from _tl_bdm_cau_vi_tri($2) x where x.ma_cau = any($1)`, [ds.map((x) => x.ma_cau), KHOI])).map((r) => [r.ma_cau, r]))
const info = new Map((await q(`select c.ma_cau, c.da_duyet, c.kho_chuan, c.dang_chinh, left(regexp_replace(c.noi_dung, '\\s+', ' ', 'g'), 140) nd,
    exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = c.ma_cau) gan, exists (select 1 from dai_bdm_de_xuat x where x.ma_cau = c.ma_cau) de_xuat,
    exists (select 1 from dai_bdm_cau_thieu_dang t where t.ma_cau = c.ma_cau) thieu
  from dai_cau_hoi c where c.ma_cau = any($1)`, [ds.map((x) => x.ma_cau)])).map((r) => [r.ma_cau, r]))
const vao = [], khongVao = []
for (const x of ds) {
  const v = vt.get(x.ma_cau), i = info.get(x.ma_cau)
  if (v?.dang_bai_id) { vao.push({ ...x, dang_bai_id: v.dang_bai_id, nhom_id: v.nhom_id }); continue }
  const vi = !i ? 'không có trong kho Đại'
    : !i.kho_chuan ? (i.da_duyet ? 'chưa vào kho chuẩn' : 'CHƯA DUYỆT (đề chưa duyệt)')
    : v?.nhom_id ? 'đã vào kho, có nhóm nhưng CHƯA CÓ DẠNG BÀI'
    : i.de_xuat ? 'đã vào kho, dạng bài đang CHỜ DUYỆT (đề xuất)'
    : i.thieu ? 'đã vào kho, bản đồ THIẾU DẠNG cho câu này'
    : 'đã vào kho, CHƯA XẾP vào bản đồ mới'
  khongVao.push({ ...x, vi_sao: vi, nd: i?.nd ?? '' })
}
// --tat-ca (Thùy 21/10: "chuyên đề để ÔN TẬP, không dùng đánh giá ⇒ không cần duyệt, đưa hết vào"): bỏ điều kiện kho chuẩn/duyệt.
// Chỗ của câu: (1) dạng bài đã gán (_bdm_cau_giai, không lọc kho chuẩn) · (2) dạng bài ĐỀ XUẤT chờ duyệt (tạm theo đề xuất, báo Thùy)
// · (3) không có dạng bài ⇒ khối "chưa khớp" của chủ đề (thiếu dạng / chưa khớp) — người kéo vào sau.
const TAT_CA = process.argv.includes('--tat-ca')
const khop = []   // { ma_cau, chu_de_id }
if (TAT_CA) {
  const mas = ds.map((x) => x.ma_cau)
  const cg = new Map((await q(`select g.ma_cau, g.dang_bai_id from _bdm_cau_giai(array(select b.ma_dang from dai_ban_do b where b.khoi = $2 union select unnest(_bdm_dang_cu_cua_khoi($2)))) g
                                where g.ma_cau = any($1) and g.dang_bai_id is not null`, [mas, KHOI])).map((r) => [r.ma_cau, r.dang_bai_id]))
  const dx = new Map((await q(`select ma_cau, dang_bai_id from dai_bdm_de_xuat where ma_cau = any($1)`, [mas])).map((r) => [r.ma_cau, r.dang_bai_id]))
  const cd = new Map((await q(`select ma_cau, chu_de_id from dai_bdm_cau_thieu_dang where ma_cau = any($1) and chu_de_id is not null
                               union all select ma_cau, chu_de_id from dai_bdm_cau_chua_khop where ma_cau = any($1)`, [mas])).map((r) => [r.ma_cau, r.chu_de_id]))
  vao.length = 0; khongVao.length = 0
  for (const x of ds) {
    const db = cg.get(x.ma_cau) ?? dx.get(x.ma_cau)
    if (db) vao.push({ ...x, dang_bai_id: db, nguon: cg.has(x.ma_cau) ? 'gan' : 'de_xuat', nd: info.get(x.ma_cau)?.nd ?? '' })
    else { khop.push({ ...x, chu_de_id: cd.get(x.ma_cau) ?? null, nd: info.get(x.ma_cau)?.nd ?? '' }); khongVao.push({ ...x, vi_sao: 'chưa có dạng bài ⇒ khối chưa khớp', nd: info.get(x.ma_cau)?.nd ?? '' }) }
  }
  console.log(`--tat-ca: dạng bài đã gán ${vao.filter((x) => x.nguon === 'gan').length} · theo ĐỀ XUẤT ${vao.filter((x) => x.nguon === 'de_xuat').length} · chưa khớp ${khop.length}`)
  fs.mkdirSync(OUT, { recursive: true })
  fs.writeFileSync(`${OUT}/tat-ca.json`, JSON.stringify({ vao, khop }, null, 1))
}
// --xep (09/12, K8 cuối kì 1): dạng bài lấy từ ${OUT}/xep.json do Claude xếp tay — CHỈ là chỗ đặt câu trong chuyên đề, KHÔNG gán dạng ở kho
// (luồng kho 08/12 chỉ ghi đề xuất). loai_tru = câu Đại cuối đề nhưng không phải nâng cao. Mọi câu còn lại phải có chỗ, thiếu ⇒ dừng.
if (process.argv.includes('--xep')) {
  const xep = JSON.parse(fs.readFileSync(`${OUT}/xep.json`, 'utf8'))
  const bo = new Set(xep.loai_tru ?? [])
  const con = ds.filter((x) => !bo.has(x.ma_cau))
  const thieu = con.filter((x) => !xep.dang[x.ma_cau]).map((x) => x.ma_cau)
  if (thieu.length) { console.log('Câu chưa có chỗ trong xep.json:', thieu.join(', ')); await q('rollback'); process.exit(1) }
  vao.length = 0; khongVao.length = 0; khop.length = 0
  for (const x of con) vao.push({ ...x, dang_bai_id: xep.dang[x.ma_cau], nguon: 'xep' })
  console.log(`--xep: ${vao.length} câu theo xep.json · loại ${ds.length - con.length}`)
}
// --chi-gan (Thùy 09/12 "bài nào đã được phân dạng mới đưa vào dạng, còn chưa phân dạng thì hiện ở nhóm chưa phân dạng"):
// dạng bài CHỈ lấy từ gán thật ở kho (_bdm_cau_giai — không đề xuất, không xếp tay); còn lại ⇒ phần "Chưa phân dạng" (khối chua_khop),
// giữ thứ tự theo đề. Câu loại trừ đọc ${OUT}/xep.json (loai_tru) nếu có.
const CHI_GAN = process.argv.includes('--chi-gan')
if (CHI_GAN) {
  // xep.json: loai_tru = câu không phải nâng cao · trung[] = nhóm câu trùng (§20), giữ `giu`, bỏ các `bo` (13/12, K9)
  const xepCG = fs.existsSync(`${OUT}/xep.json`) ? JSON.parse(fs.readFileSync(`${OUT}/xep.json`, 'utf8')) : {}
  const bo = new Set([...(xepCG.loai_tru ?? []), ...(xepCG.trung ?? []).flatMap((g) => g.bo)])
  const lac = [...bo, ...(xepCG.trung ?? []).map((g) => g.giu)].filter((m) => !ds.some((x) => x.ma_cau === m))
  if (lac.length && !CHI_DE) { console.log('xep.json có mã không nằm trong danh sách câu nâng cao:', lac.join(', ')); await q('rollback'); process.exit(1) }
  const con = ds.filter((x) => !bo.has(x.ma_cau))
  const cg = new Map((await q(`select g.ma_cau, g.dang_bai_id from _bdm_cau_giai(array(select b.ma_dang from dai_ban_do b where b.khoi = $2 union select unnest(_bdm_dang_cu_cua_khoi($2)))) g
                                where g.ma_cau = any($1) and g.dang_bai_id is not null`, [con.map((x) => x.ma_cau), KHOI])).map((r) => [r.ma_cau, r.dang_bai_id]))
  vao.length = 0; khongVao.length = 0; khop.length = 0
  for (const x of con) if (cg.has(x.ma_cau)) vao.push({ ...x, dang_bai_id: cg.get(x.ma_cau), nguon: 'gan' }); else khop.push(x)
  console.log(`--chi-gan: ${vao.length} câu đã phân dạng · ${khop.length} câu chưa phân dạng · loại ${ds.length - con.length}`)
}
console.log(`${des.length} đề · ${ds.length} câu nâng cao (sau bỏ trùng) · vào chuyên đề ${vao.length} · chưa vào ${khongVao.length}`)
const dem = {}; for (const x of khongVao) dem[x.vi_sao] = (dem[x.vi_sao] ?? 0) + 1
console.log(dem)
fs.mkdirSync(OUT, { recursive: true })
if (!THU && !TAT_CA) fs.writeFileSync(`${OUT}/${CHI_DE ? 'ket-qua-bo-sung' : 'ket-qua'}.json`, JSON.stringify({ vao, khongVao, khop }, null, 1))   // --thu: số liệu giả lập, không ghi đè kết quả thật

// --them: chuyên đề ĐÃ CÓ (Thùy có thể đã sửa) ⇒ chỉ THÊM câu nâng cao mới vào kho từ lần trước (vd sau khi duyệt đề), không đụng phần đã có.
if (process.argv.includes('--them')) {
  const [tl] = await q(`select id from tai_lieu where loai = 'chuyen_de' and khoi = $2 and ten = $1 order by created_at limit 1`, [TEN, KHOI])
  if (!tl) { console.log('Chưa có chuyên đề — chạy --tao trước.'); await q('rollback'); process.exit(1) }
  const [{ nd }] = await q(`select fn_tl_bdm_noi_dung($1) nd`, [tl.id])
  const daCo = new Set(nd.buoi.flatMap((b) => [...b.nhom.flatMap((n) => [...n.dang_bai.flatMap((d) => d.caus), ...(n.btvn?.caus ?? []), ...(n.chua_phan?.caus ?? [])]), ...(b.chua_khop?.caus ?? [])]))
  const moi = vao.filter((x) => !daCo.has(x.ma_cau))
  console.log(`--them: chuyên đề đang có ${daCo.size} câu · câu mới vào kho ${moi.length}`)
  const khopMoi = khop.filter((x) => !daCo.has(x.ma_cau))
  if (!moi.length && !khopMoi.length) { await q('rollback'); await c.end(); process.exit(0) }
  const db = await q(`select d.id, d.nhom_id, n.chu_de_id, cd.ten chu_de, cd.thu_tu cd_tt, n.thu_tu n_tt, d.thu_tu d_tt
                        from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id where d.id = any($1)`, [[...new Set(moi.map((x) => x.dang_bai_id))]])
  for (const cdTen of [...new Set(db.map((r) => r.chu_de))]) {
    let b = nd.buoi.find((x) => x.tieu_de === cdTen)
    let bId = b?.id
    if (!bId) { const [{ m }] = await q(`select coalesce(max(thu_tu), -1) + 1 m from tai_lieu_phan where tai_lieu_id = $1`, [tl.id]); bId = (await q(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de) values ($1, $2, 'buoi', $3) returning id`, [tl.id, m, cdTen]))[0].id }
    const cu = (b?.nhom ?? []).map((n) => ({ nhom: n.id, dang_bai: n.dang_bai.map((d) => d.id) }))
    const cuDb = new Set(cu.flatMap((x) => x.dang_bai)), cuNhom = new Set(cu.map((x) => x.nhom))
    for (const r of db.filter((r) => r.chu_de === cdTen).sort((a, b2) => a.n_tt - b2.n_tt || a.d_tt - b2.d_tt)) {
      let x = cu.find((y) => y.nhom === r.nhom_id); if (!x) { x = { nhom: r.nhom_id, dang_bai: [] }; cu.push(x) }
      if (!x.dang_bai.includes(r.id)) x.dang_bai.push(r.id)
    }
    const [{ nd: nd2 }] = await q(`select fn_tl_bdm_dat_buoi($1, $2, $3::jsonb) nd`, [tl.id, bId, JSON.stringify(cu)])
    for (const n of nd2.buoi[0].nhom) {
      if (!cuNhom.has(n.id) && n.btvn) await q(`select fn_tl_bdm_dat_cau($1, '{}'::text[])`, [n.btvn.phan_id])
      for (const d of n.dang_bai) {
        const them = moi.filter((x) => x.dang_bai_id === d.id).map((x) => x.ma_cau)
        const giu = cuDb.has(d.id) ? d.caus : []                       // dạng bài mới tạo: bỏ câu gợi ý, chỉ giữ câu nâng cao
        if (them.length || !cuDb.has(d.id)) await q(`select fn_tl_bdm_dat_cau($1, $2)`, [d.phan_id, [...giu, ...them.filter((m) => !giu.includes(m))]])
      }
    }
  }
  // câu chưa có dạng bài (--tat-ca) ⇒ khối "chưa khớp" của phần chủ đề (không có chủ đề ⇒ phần "Chưa xếp chủ đề")
  const TEN_KHOP = CHI_GAN ? 'Chưa phân dạng' : 'Chưa xếp chủ đề'
  if (khopMoi.length) {
    const tenCd = new Map((await q(`select id, ten from dai_bdm_chu_de where id = any($1)`, [[...new Set(khopMoi.map((x) => x.chu_de_id).filter(Boolean))]])).map((r) => [r.id, r.ten]))
    const [{ nd: ndK }] = await q(`select fn_tl_bdm_noi_dung($1) nd`, [tl.id])
    for (const tenPhan of [...new Set(khopMoi.map((x) => tenCd.get(x.chu_de_id) ?? TEN_KHOP))]) {
      const mas = khopMoi.filter((x) => (tenCd.get(x.chu_de_id) ?? TEN_KHOP) === tenPhan).map((x) => x.ma_cau)
      const b = ndK.buoi.find((x) => x.tieu_de === tenPhan)
      let bId = b?.id
      if (!bId) { const [{ m }] = await q(`select coalesce(max(thu_tu), -1) + 1 m from tai_lieu_phan where tai_lieu_id = $1`, [tl.id]); bId = (await q(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de) values ($1, $2, 'buoi', $3) returning id`, [tl.id, m, tenPhan]))[0].id }
      let pk = b?.chua_khop?.phan_id
      if (!pk) {   // khối chưa khớp đứng cuối phần (sau nhóm, trước phần kế)
        const [{ m }] = await q(`select coalesce(max(thu_tu), -1) + 1 m from tai_lieu_phan where tai_lieu_id = $1`, [tl.id])
        pk = (await q(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, cha_id) values ($1, $2, 'chua_khop', $3) returning id`, [tl.id, m, bId]))[0].id
      }
      await q(`select fn_tl_bdm_dat_cau($1, $2)`, [pk, [...(b?.chua_khop?.caus ?? []), ...mas]])
      if (!CHI_GAN) await q(`select fn_tl_bdm_dat_buoi($1, $2, $3::jsonb)`, [tl.id, bId, JSON.stringify((ndK.buoi.find((x) => x.id === bId)?.nhom ?? []).map((n) => ({ nhom: n.id, dang_bai: n.dang_bai.map((d) => d.id) })))])   // xếp lại thứ tự phần con
    }
  }
  const [{ n }] = await q(`select count(*)::int n from tai_lieu_cau tc join tai_lieu_phan p on p.id = tc.phan_id where p.tai_lieu_id = $1`, [tl.id])
  console.log(`Sau khi thêm: ${n} câu (trước ${daCo.size} + mới ${moi.length} + chưa khớp ${khopMoi.length})`)
  if (n !== daCo.size + moi.length + khopMoi.length) { await q('rollback'); console.log('LỆCH ⇒ ROLLBACK'); process.exit(1) }
  if (THU) { const [{ nd: ndThu }] = await q(`select fn_tl_bdm_noi_dung($1) nd`, [tl.id]); console.log('THỬ — phần:', ndThu.buoi.map((b) => `${b.tieu_de} (${b.nhom.length} nhóm)`).join(' · ')); await q('rollback'); console.log('--thu ⇒ ROLLBACK, không ghi gì'); await c.end(); process.exit(0) }
  await q('commit'); await c.end(); process.exit(0)
}

if (TAO && vao.length) {
  const [daTao] = await q(`select id from tai_lieu where loai = 'chuyen_de' and khoi = $2 and ten = $1 limit 1`, [TEN, KHOI])
  if (daTao) { console.log(`Đã có "${TEN}" (${daTao.id}) — dùng --them để thêm câu mới, không tạo bản thứ 2.`); await q('rollback'); process.exit(1) }
  // dạng bài → nhóm → chủ đề (thứ tự bản đồ)
  const db = await q(`select d.id, d.nhom_id, n.chu_de_id, cd.ten chu_de, cd.thu_tu cd_tt, n.thu_tu n_tt, d.thu_tu d_tt
                        from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id
                       where d.id = any($1)`, [[...new Set(vao.map((x) => x.dang_bai_id))]])
  const dbMap = new Map(db.map((r) => [r.id, r]))
  const chuDe = [...new Map(db.sort((a, b) => a.cd_tt - b.cd_tt).map((r) => [r.chu_de_id, r.chu_de])).entries()]
  // Chuyên đề CHỈ in bài tập — không lý thuyết, không ví dụ (Thùy 09/12)
  const [tl] = await q(`insert into tai_lieu (loai, ten, khoi, mon, nhanh, ban_do, created_by, cau_hinh) values ('chuyen_de', $1, $3, 'Toán', null, 'moi', $2, '{"inLyThuyet":false,"inViDu":false}'::jsonb) returning id`, [TEN, ad.id, KHOI])
  // thu_tu phần mới = max + 1 SAU khi phần trước đã có nhóm / dạng (09/12: cấp 0,1,2 trước ⇒ 3 phần đứng liền nhau, con dồn xuống cuối
  // ⇒ "xem phần" (sliceBuoi lấy các dòng liền sau mốc phần) nạp không ra câu, thẻ in rỗng).
  const ttMoi = async () => (await q(`select coalesce(max(thu_tu), -1) + 1 m from tai_lieu_phan where tai_lieu_id = $1`, [tl.id]))[0].m
  for (const [cdId, cdTen] of chuDe) {
    const [b] = await q(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de) values ($1, $2, 'buoi', $3) returning id`, [tl.id, await ttMoi(), cdTen])
    const dbs = db.filter((r) => r.chu_de_id === cdId).sort((a, b) => a.n_tt - b.n_tt || a.d_tt - b.d_tt)
    const nhoms = [...new Set(dbs.map((r) => r.nhom_id))]
    const chonBuoi = nhoms.map((n) => ({ nhom: n, dang_bai: dbs.filter((r) => r.nhom_id === n).map((r) => r.id) }))
    const [{ nd }] = await q(`select fn_tl_bdm_dat_buoi($1, $2, $3::jsonb) nd`, [tl.id, b.id, JSON.stringify(chonBuoi)])
    for (const n of nd.buoi[0].nhom) {
      if (n.btvn) await q(`select fn_tl_bdm_dat_cau($1, '{}'::text[])`, [n.btvn.phan_id])            // chuyên đề nâng cao: không BTVN tự gợi ý
      for (const d of n.dang_bai) await q(`select fn_tl_bdm_dat_cau($1, '{}'::text[])`, [d.phan_id])  // xoá câu gợi ý trước…
    }
    for (const n of nd.buoi[0].nhom) for (const d of n.dang_bai) {                                       // …rồi đặt đúng câu nâng cao
      const mas = vao.filter((x) => x.dang_bai_id === d.id).map((x) => x.ma_cau)
      await q(`select fn_tl_bdm_dat_cau($1, $2)`, [d.phan_id, mas])
    }
  }
  if (CHI_GAN && khop.length) {   // phần cuối "Chưa phân dạng": một khối chua_khop, câu theo thứ tự đề
    const [b] = await q(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de) values ($1, $2, 'buoi', 'Chưa phân dạng') returning id`, [tl.id, await ttMoi()])
    const [pk] = await q(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, cha_id) values ($1, $2, 'chua_khop', $3) returning id`, [tl.id, await ttMoi(), b.id])
    await q(`select fn_tl_bdm_dat_cau($1, $2)`, [pk.id, khop.map((x) => x.ma_cau)])
  }
  const tong = vao.length + (CHI_GAN ? khop.length : 0)
  const [{ n }] = await q(`select count(*)::int n from tai_lieu_cau tc join tai_lieu_phan p on p.id = tc.phan_id where p.tai_lieu_id = $1`, [tl.id])
  console.log(`TẠO "${TEN}" id=${tl.id}: ${chuDe.length} phần dạng · ${n} câu (phải = ${tong})`)
  const ttSai = await q(`select p.tieu_de from tai_lieu_phan p where p.tai_lieu_id = $1 and p.loai_phan = 'buoi'
                           and exists (select 1 from tai_lieu_phan x where x.tai_lieu_id = p.tai_lieu_id and x.cha_id = p.id and x.thu_tu < p.thu_tu)`, [tl.id])
  if (ttSai.length) { await q('rollback'); console.log('THỨ TỰ PHẦN SAI (con đứng trước mốc phần) ⇒ ROLLBACK:', ttSai.map((r) => r.tieu_de).join(', ')); process.exit(1) }
  if (n !== tong) { await q('rollback'); console.log('LỆCH SỐ CÂU ⇒ ROLLBACK, không tạo gì'); process.exit(1) }
  const [{ nd: ndTao }] = await q(`select fn_tl_bdm_noi_dung($1) nd`, [tl.id])
  for (const b of ndTao.buoi) console.log(`  ${b.tieu_de}: ` + b.nhom.map((nh) => `${nh.ten ?? nh.id} [${nh.dang_bai.map((d) => d.caus.length).join('+')}]`).join(' · '))
  if (THU) { await q('rollback'); console.log('--tao --thu ⇒ ROLLBACK, không tạo gì') } else await q('commit')
} else await q('rollback')
await c.end()
