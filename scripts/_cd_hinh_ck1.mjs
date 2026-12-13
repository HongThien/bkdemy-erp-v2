// "Chuyên đề tuyển tập Hình 7 — Cuối kì 1" (Thùy 12/12: "làm 1 file chuyên đề tuyển tập hình cho khối 7 … nhớ lọc trùng theo quy tắc";
// "làm file chuyên đề trước, sau đó t mới chọn bài rồi làm sổ tay").
// Nguồn = MỌI bài Hình TỰ LUẬN (kho Hình học, mã HHC) của đề thi 2024-2025 · 2025-2026 + đề cương 2025-2026 · 2026-2027 cuối học kì 1 khối 7
// (cùng bộ đề với chuyên đề nâng cao Đại 7 cuối kì 1). Câu Hình K7 nằm ở kho Hình học (chưa duyệt sang Hình–Luyện) ⇒ dựng bằng phần
// "Học" của chuyên đề Hình (tai_lieu_phan 'dang', ref_ma = bài học hinh_hoc_bai) qua đúng RPC builder fn_tl_hh_dat_bai / fn_tl_hh_dat_cau.
// Phần (buổi) = chủ đề của bài học; trong bài học giữ thứ tự theo đề. Không duyệt, không gán dạng, không sửa câu.
// Lọc trùng (spec-kho-cau-hoi §20): ${OUT}/trung.json — nhóm trùng do Claude đọc từng cặp; mỗi nhóm giữ MỘT bản (bản có hình).
//   node scripts/_cd_hinh_ck1.mjs [--khoi 9] --thu   → ROLLBACK, in kết quả
//   node scripts/_cd_hinh_ck1.mjs [--khoi 9]         → ghi thật (từ chối nếu đã có chuyên đề cùng tên + khối)
// 13/12 — thêm KHỐI 9 ("Chuyên đề nâng cao Hình 9 — Cuối kì 1", Thùy: "làm tiếp chuyên đề nâng cao Hình và Đại cuối kì 1 lớp 9"), file đổi tên từ
// _cd_hinh_tuyen_tap_ck1_7.mjs. Khối 9 chỉ lấy BÀI HÌNH CHỨNG MINH tổng hợp (câu hình nhiều ý của đề, bài "Hình tổng hợp" / phần Nâng cao của đề cương):
// trung.json có thêm `loai_tru` { mã: lí do } = bài toán thực tế / tính đo lường + bài luyện cơ bản. Bài học gom "Ôn thi …" (không chủ đề) ⇒ phần "Bài chưa phân dạng".
// Bộ đề khối 9: đề cương tên "ôn tập học kì I" không ghi năm ⇒ đọc cau_hinh.deThi.nam (cùng bộ lọc với _cd_nang_cao_dai7.mjs --khoi 9).
// 13/12 — --them (Thùy: "đọc các đề cương mới update hôm nay và bổ sung vào file chuyên đề"): chuyên đề ĐÃ CÓ ⇒ chỉ THÊM bài của đề mới vào bộ đề
// (bài chưa nằm trong chuyên đề, sau lọc trùng / loại trừ ở trung.json), nối vào cuối đúng bài học đang có; không đụng bài đã có, không bỏ bài nào.
// Khối 7 dùng chung bộ lọc đề với khối 9 (nhận cả đề cương tên "ôn tập học kì I" — ALPHA 26-27 trước đó bị sót).
//   node scripts/_cd_hinh_ck1.mjs [--khoi 9] --them [--thu]
import pg from 'pg'
import fs from 'node:fs'
const url = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: url }); await c.connect()
const q = async (s, a) => (await c.query(s, a)).rows
const THU = process.argv.includes('--thu')
const THEM = process.argv.includes('--them')
const iK = process.argv.indexOf('--khoi')
const KHOI = iK > 0 ? process.argv[iK + 1] : '7'
const CFG = { 7: ['Chuyên đề tuyển tập Hình 7 — Cuối kì 1', 'kho-rules/hinh/lo/cd-tuyen-tap-hinh7-ck1'], 9: ['Chuyên đề nâng cao Hình 9 — Cuối kì 1', 'kho-rules/hinh/lo/cd-nang-cao-hinh9-ck1'] }[KHOI]
if (!CFG) { console.error('Chưa khai báo khối', KHOI); process.exit(1) }
const [TEN, OUT] = CFG
const trung = JSON.parse(fs.readFileSync(`${OUT}/trung.json`, 'utf8'))
const BO = new Map(trung.nhom.flatMap((g) => g.bo.map((m) => [m, g.giu])))
const LOAI = new Set(Object.keys(trung.loai_tru ?? {}))
try {
  await q('begin')
  const [ad] = await q("select tk.id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where lower(ns.email) = 'admin@gmail.com' limit 1")
  await q("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: ad.id, role: 'authenticated' })])
  const [daCo] = await q(`select id from tai_lieu where loai = 'chuyen_de' and ten = $1 and khoi = $2`, [TEN, KHOI])
  if (daCo && !THEM) throw new Error(`Đã có "${TEN}" khối ${KHOI} (${daCo.id}) — không tạo bản thứ 2 (thêm bài của đề mới: --them).`)
  if (!daCo && THEM) throw new Error(`Chưa có "${TEN}" khối ${KHOI} — chạy không cờ --them để tạo.`)
  const des = await q(`select id, ten from tai_lieu where loai = 'de_thi' and mon = 'Toán' and khoi = $1 and ten not ilike '%giữa%'
               and ((coalesce(cau_hinh->'deThi'->>'kieu', 'de_thi') = 'de_thi' and ten ~* 'cuối học kì (1|I)\\M' and ten ~ '(2024 *[-–] *2025|2025 *[-–] *2026)')
                 or (cau_hinh->'deThi'->>'kieu' = 'de_cuong' and ten ~* '(cuối|ôn tập) học kì (1|I)\\M'
                     and (ten ~ '(2025 *[-–] *2026|2026 *[-–] *2027)' or (ten !~ '20[0-9]{2} *[-–] *20[0-9]{2}' and cau_hinh->'deThi'->>'nam' in ('2025', '2026')))))
             order by created_at`, [KHOI])
  const thuTu = new Map()   // ma_cau → thứ tự lần đầu gặp (theo đề, theo stt)
  for (const d of des) for (const x of await q(`select ma_cau from fn_de_thi_cau($1) where kho = 'hinh_hoc' and not xoa and loai_cau = 'tu_luan' order by stt`, [d.id]))
    if (!thuTu.has(x.ma_cau)) thuTu.set(x.ma_cau, thuTu.size)
  const tatCa = [...thuTu.keys()]
  const lech = [...BO.keys(), ...LOAI].filter((m) => !thuTu.has(m)).concat([...new Set(BO.values())].filter((m) => !thuTu.has(m) || LOAI.has(m)))
  if (lech.length) throw new Error(`trung.json có mã không nằm trong bộ đề: ${lech.join(', ')}`)
  const con = tatCa.filter((m) => !BO.has(m) && !LOAI.has(m))
  const cau = await q(`select q.ma_cau, q.dang_chinh, b.ten_bai, b.thu_tu btt, cd.id cd_id, cd.ten cd_ten, cd.thu_tu cd_tt
                         from hinh_hoc_cau_hoi q join hinh_hoc_bai b on b.ma_bai = q.dang_chinh left join dai_bdm_chu_de cd on cd.id = b.chu_de_id
                        where q.ma_cau = any($1) and q.xoa_at is null`, [con])
  if (cau.length !== con.length) throw new Error(`Thiếu câu trong kho Hình học: ${con.length - cau.length}`)
  console.log(`${des.length} đề · ${tatCa.length} bài Hình tự luận · loại ${LOAI.size} (không thuộc phạm vi) · bỏ ${BO.size} bản trùng · còn ${con.length}`)
  const chuaPhan = (r) => /^HH\d{2}000000$/.test(r.dang_chinh) || (!r.cd_id && /^Ôn thi/i.test(r.ten_bai ?? ''))
  // phần: chủ đề (theo thứ tự bản đồ) · bài học không chủ đề ⇒ phần riêng theo tên bài học · "Chưa phân dạng" cuối
  const phanCua = (r) => chuaPhan(r) ? { k: 'zz', ten: 'Bài chưa phân dạng' } : r.cd_id ? { k: `b${String(r.cd_tt ?? 0).padStart(4, '0')}`, ten: r.cd_ten }   : { k: `a${String(r.btt ?? 0).padStart(4, '0')}`, ten: r.ten_bai }
  const phan = new Map()
  for (const r of cau) { const p = phanCua(r); if (!phan.has(p.k)) phan.set(p.k, { ten: p.ten, bai: new Map() }); const P = phan.get(p.k)
    if (!P.bai.has(r.dang_chinh)) P.bai.set(r.dang_chinh, { btt: r.btt ?? 0, ma: [] }); P.bai.get(r.dang_chinh).ma.push(r.ma_cau) }
  if (THEM) {
    const dang = await q(`select p.id, p.ref_ma, array(select c.ma_cau from tai_lieu_cau c where c.phan_id = p.id order by c.thu_tu) caus
                            from tai_lieu_phan p where p.tai_lieu_id = $1 and p.loai_phan = 'dang' order by p.thu_tu`, [daCo.id])
    const coSan = new Set(dang.flatMap((d) => d.caus))
    const moi = cau.filter((r) => !coSan.has(r.ma_cau)).sort((x, y) => thuTu.get(x.ma_cau) - thuTu.get(y.ma_cau))
    const ngoai = [...coSan].filter((m) => !con.includes(m))
    console.log(`--them: chuyên đề đang có ${coSan.size} bài · bài mới ${moi.length}` + (ngoai.length ? ` · ${ngoai.length} bài đang có nằm ngoài danh sách (giữ nguyên): ${ngoai.join(', ')}` : ''))
    const theoBai = new Map()
    for (const r of moi) { if (!theoBai.has(r.dang_chinh)) theoBai.set(r.dang_chinh, []); theoBai.get(r.dang_chinh).push(r.ma_cau) }
    for (const [bai, mas] of theoBai) {
      const d = dang.find((x) => x.ref_ma === bai)
      if (!d) throw new Error(`Bài học ${bai} chưa có trong chuyên đề (${mas.join(', ')}) — --them chỉ nối vào bài học đang có.`)
      await q(`select fn_tl_hh_dat_cau($1, $2)`, [d.id, [...d.caus, ...mas]])
      console.log(`• ${bai}: ${d.caus.length} → ${d.caus.length + mas.length} bài (+ ${mas.join(', ')})`)
    }
    const [{ n }] = await q(`select count(*)::int n from tai_lieu_cau c join tai_lieu_phan p on p.id = c.phan_id where p.tai_lieu_id = $1`, [daCo.id])
    console.log(`Tổng ${n} bài (trước ${coSan.size} + mới ${moi.length}) · tai_lieu ${daCo.id}`)
    if (n !== coSan.size + moi.length) throw new Error('Số bài sau khi thêm lệch — dừng, không ghi.')
    if (THU) { await q('rollback'); console.log('--thu ⇒ ROLLBACK, không ghi gì') } else { await q('commit'); console.log('ĐÃ GHI.') }
    await c.end(); process.exit(0)
  }
  const [tl] = await q(`insert into tai_lieu (loai, ten, khoi, mon, nhanh, ban_do) values ('chuyen_de', $1, $2, 'Toán', 'hinh', 'moi') returning id`, [TEN, KHOI])
  const sau = async () => (await q(`select coalesce(max(thu_tu), -1) + 1 m from tai_lieu_phan where tai_lieu_id = $1`, [tl.id]))[0].m
  for (const [, P] of [...phan.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    const [p] = await q(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de) values ($1, $2, 'buoi', $3) returning id`, [tl.id, await sau(), P.ten])
    const bais = [...P.bai.entries()].sort((a, b) => a[1].btt - b[1].btt || a[0].localeCompare(b[0]))
    const [{ nd }] = await q(`select fn_tl_hh_dat_bai($1, $2, $3, 0, 0) nd`, [tl.id, p.id, bais.map(([m]) => m)])
    for (const h of nd.buoi[0].hoc) {
      const ma = P.bai.get(h.ma_bai).ma.sort((a, b) => thuTu.get(a) - thuTu.get(b))
      await q(`select fn_tl_hh_dat_cau($1, $2)`, [h.phan_id, ma])
      if (h.btvn?.phan_id) await q(`select fn_tl_hh_dat_cau($1, '{}')`, [h.btvn.phan_id])
      await q(`update tai_lieu_phan set hien_lt = false where id = $1`, [h.phan_id])
    }
  }
  const [{ kq }] = await q(`select fn_tl_hl_noi_dung($1) kq`, [tl.id])
  let tong = 0
  for (const p of kq.buoi) {
    const n = p.hoc.reduce((s, h) => s + h.caus.length, 0); tong += n
    console.log(`• ${p.tieu_de} — ${n} bài: ${p.hoc.map((h) => `${h.ten} (${h.caus.length})`).join(' · ')}`)
  }
  console.log(`Tổng ${tong}/${con.length} bài · tai_lieu ${tl.id}`)
  if (tong !== con.length) throw new Error('Số bài trong chuyên đề khác số bài sau lọc trùng — dừng, không ghi.')
  if (THU) { await q('rollback'); console.log('--thu ⇒ ROLLBACK, không ghi gì') } else { await q('commit'); console.log('ĐÃ GHI.') }
} catch (e) { await q('rollback'); console.error('✘', e.message); process.exitCode = 1 } finally { await c.end() }
