// ============================================================================
// noctorium_bo_sung.mjs — BỔ SUNG câu còn thiếu cho đề Noctorium ĐÃ CÓ trên Kho đề thi.
//
// Vì sao có file này (01/12): bộ Word nhập 24/09 ("7449 câu") chỉ có MỘT PHẦN câu của mỗi đề khảo sát / thi thử lớp 12
// (trung bình 14 / 22 câu). Bản tải lại 22/10 ("4026 câu") đủ 22 câu, nhưng noctorium_insert.mjs bỏ qua đề TRÙNG TÊN
// (chặn nhập trùng cả đề, 02/10) ⇒ bản đủ câu không bao giờ vào kho. File này nối đề DB ↔ file mới, tìm câu thiếu,
// chèn câu vào kho rồi chèn vào ĐÚNG vị trí trong đề (thứ tự theo file gốc).
//
//   node scripts/noctorium_bo_sung.mjs --in <outdir của noctorium_parse> --khoi 12 [--bao-cao <file.html>] [--chi "<chữ trong tên đề>"] [--limit N]
//        (mặc định)  CHỈ ĐỌC: transaction read only, in kế hoạch + viết báo cáo, không ghi gì
//        --thu       chạy lệnh GHI thật trên DB nhưng ROLLBACK từng đề, không tải ảnh (để lộ lỗi ràng buộc / trigger)
//        --ghi       ghi thật (mỗi đề 1 transaction, tải ảnh lên kho-anh) — chỉ chạy khi Thùy cho phép
//        --giu-duyet không gỡ dấu "đã duyệt" của đề (mặc định GỠ: đề có thêm câu chưa duyệt ⇒ về lại hàng chờ duyệt)
//
// Luật áp dụng:
//   · Danh tính bám KHOÁ TỰ NHIÊN (nội dung câu), không bám vị trí (CLAUDE.md §2). Nối đề: tên → tiền tố duy nhất → nội dung.
//     Nối câu: nội dung + phương án + mệnh đề → chỉ nội dung (duy nhất hai phía) → gần giống (cùng phần, cùng loại, duy nhất hai phía).
//   · Đề còn câu DB KHÔNG nối được với câu nào của file (mồ côi) ⇒ KHÔNG tự ghi, đưa vào danh sách "xem tay" (thà bỏ trống còn hơn đánh sai).
//   · Câu mới: da_duyet=false, dạng chờ của khối (đi luồng phân dạng sau), đáp án lấy bản GẠCH CHÂN của nhà cung cấp trước, máy tự rút sau.
//   · Kho của câu mới: file mới không có nhãn chương ⇒ theo nội dung (khoCua) — phương pháp toạ độ Oxyz ⇒ hgt, còn lại ⇒ dai,
//     đúng quy ước lượt nhập 24/09 (chương V ⇒ hgt). Chế độ đọc tự ĐO luật này trên các câu đã có nhãn kho trong DB.
// ============================================================================
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { randomUUID } from 'node:crypto'
import pg from 'pg'
import { createClient } from '@supabase/supabase-js'
import { insertCauBatch } from './_kho_insert.mjs'

const A = {}; { const v = process.argv.slice(2); for (let i = 0; i < v.length; i++) if (v[i].startsWith('--')) { A[v[i].slice(2)] = v[i + 1] && !v[i + 1].startsWith('--') ? v[++i] : true } }
if (!A.in || !A.khoi) { console.error('Cần --in <dir> --khoi <12> [--thu | --ghi] [--bao-cao file.html] [--chi "chữ"] [--limit N] [--giu-duyet]'); process.exit(2) }
const GHI = !!A.ghi, THU = !!A.thu && !GHI, DOC = !GHI && !THU
const KHOI = String(A.khoi)
const env = {}
for (const f of ['.env', '.env.local']) if (existsSync(f)) for (const l of readFileSync(f, 'utf8').split(/\r?\n/)) { const i = l.indexOf('='); if (i > 0 && !l.trim().startsWith('#')) env[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^["']|["']$/g, '') }
const DB = process.env.DATABASE_URL_RW ?? env.DATABASE_URL
if (!DB) { console.error('Thiếu DATABASE_URL (hoặc DATABASE_URL_RW)'); process.exit(2) }

// ── chuẩn hoá ────────────────────────────────────────────────────────────────
const BS = String.fromCharCode(92)
const nfc = (s) => String(s ?? '').normalize('NFC')
const chTen = (t) => nfc(t).toLowerCase().replace(/\.docx$/, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const norm = (s) => nfc(s).toLowerCase().replace(new RegExp(BS + BS + '(left|right|dfrac|tfrac|frac|displaystyle|limits|mathrm|text|,|;|!)', 'g'), '').replace(/[^\p{L}\p{N}]/gu, '')
const mdTxt = (md) => (Array.isArray(md) ? md.map((m) => m?.noi_dung ?? '').join('') : '')
const k1 = (q) => norm((q.noi_dung ?? '') + (Array.isArray(q.lua_chon) ? q.lua_chon.join('') : '') + mdTxt(q.menh_de))
const k2 = (q) => norm(q.noi_dung ?? '')
const bo3 = (s) => { const o = new Set(); for (let i = 0; i + 3 <= s.length; i++) o.add(s.slice(i, i + 3)); return o }
const giong = (a, b) => { if (!a.size || !b.size) return 0; let n = 0; for (const x of a) if (b.has(x)) n++; return (2 * n) / (a.size + b.size) }
const NGUONG_GAN = 0.8
const laMa = (q) => !(q.noi_dung ?? '').trim() && !q.y?.length && !q.lua_chon?.length && !q.menh_de?.length && !q.anh?.length && !(q.loi_giai ?? '').trim()

// ── kho của câu mới (file không có nhãn chương) ──────────────────────────────
// hgt = phương pháp toạ độ trong không gian (chương V): phương trình mặt phẳng / đường thẳng / mặt cầu trong Oxyz. Vectơ – toạ độ
// vectơ (chương II), hình không gian thuần, và mọi thứ khác ⇒ dai (đúng quy ước lượt nhập 24/09: chỉ chương V vào hgt).
const RE_OXYZ = /o\s*xyz|hệ (trục )?t[oọ]a độ[^.]{0,40}không gian|không gian[^.]{0,60}t[oọ]a độ/i
const RE_PTKG = /mặt phẳng|mặt cầu|đường thẳng|pháp tuyến|chỉ phương|phương trình (tham số|chính tắc)/i
function khoCua(q) {
  const t = nfc((q.noi_dung ?? '') + ' ' + (Array.isArray(q.lua_chon) ? q.lua_chon.join(' ') : '') + ' ' + (Array.isArray(q.menh_de) ? q.menh_de.map((m) => m?.noi_dung ?? '').join(' ') : ''))
  return RE_OXYZ.test(t) && RE_PTKG.test(t) ? 'hgt' : 'dai'
}
const KHO_CUA_MA = (ma) => (ma.startsWith('T3') ? 'hgt' : ma.startsWith('HH') ? 'hinh_hoc' : 'dai')

// ── payload câu (như noctorium_insert, thêm: đáp án GẠCH CHÂN / đáp án ghi trong đề đi trước đáp án máy tự rút) ─────────────
function payload(q, de, anhDe, anhGiai) {
  let noiDung = (q.noi_dung ?? '').trim()
  if (!noiDung) noiDung = q.loai_cau === 'tu_luan' && q.y?.length ? q.y.join('\n') : q.loai_cau === 'dung_sai' ? 'Xét tính đúng sai của các khẳng định sau:' : noiDung
  const base = { dang_chinh: 'CHUA', khoi: String(de.khoi), loai_cau: q.loai_cau, noi_dung: noiDung, nguon: 'de_thi', nguon_giai: 'nguoi',
    ten_de_goc: de.file.replace(/\.docx$/i, ''), anh_de: anhDe ?? null, anh_dap_an: anhGiai ?? null }
  if (q.loai_cau === 'trac_nghiem') return { ...base, lua_chon: q.lua_chon, dap_an: q.dap_an_gach ?? q.dap_an ?? null, loi_giai: q.loi_giai || null }
  if (q.loai_cau === 'dung_sai') return { ...base, menh_de: q.menh_de.map((m) => ({ noi_dung: m.noi_dung, dap_an: m.dap_an_gach ?? m.dap_an, ma_dang: 'CHUA', loi_giai: m.loi_giai ?? null })), dap_an: null, loi_giai: null }
  if (q.loai_cau === 'tra_loi_ngan') return { ...base, dap_an: q.dap_an_de ?? q.dap_an ?? null, loi_giai: q.loi_giai || null }
  return { ...base, dap_an: null, loi_giai: [q.y?.length && noiDung !== q.y.join('\n') ? q.y.join('\n') : '', q.loi_giai || ''].filter(Boolean).join('\n\n') || null }
}

// ── ảnh (chỉ --ghi) ──────────────────────────────────────────────────────────
let sb = null
async function upAnh(pngPath, ten) {
  if (!GHI) return `dry://${ten}`
  if (!sb) { if (!env.VITE_SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE) throw new Error('thiếu VITE_SUPABASE_URL / SUPABASE_SERVICE_ROLE (.env.local)'); sb = createClient(env.VITE_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE, { auth: { persistSession: false, autoRefreshToken: false } }) }
  const d = new Date(); const thang = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
  const path = `nhap_kho/${thang}/${randomUUID()}_${ten.replace(/[^a-zA-Z0-9_-]/g, '')}.png`
  const { error } = await sb.storage.from('kho-anh').upload(path, readFileSync(pngPath), { contentType: 'image/png', upsert: false })
  if (error) throw new Error(`upload ảnh ${ten}: ${error.message}`)
  return sb.storage.from('kho-anh').getPublicUrl(path).data.publicUrl
}

// ── đọc file mới + DB ────────────────────────────────────────────────────────
const dir = join(A.in, 'de'); const imgDir = join(A.in, 'img')
const moi = readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8'))).filter((d) => String(d.khoi) === KHOI)
for (const d of moi) d.cau = d.cau.filter((q) => !laMa(q))

const client = new pg.Client({ connectionString: DB })
await client.connect()
const Q = async (sql, p = []) => (await client.query(sql, p)).rows
if (DOC) await client.query('begin transaction read only')

const deDb = await Q(`
  select t.id, t.ten, t.cau_hinh -> 'deThi' ->> 'file' file, t.cau_hinh -> 'deThi' ->> 'sha256' sha, t.duyet_at is not null da_duyet,
         t.cau_hinh -> 'deThi' ? 'boSung' da_bo_sung,
         (select count(*)::int from bai_test b where b.nguon_tai_lieu_id = t.id) + (select count(*)::int from tai_lieu g where g.nguon_id = t.id) da_dung
    from tai_lieu t
   where t.loai = 'de_thi' and t.khoi = $1 and t.mon = 'Toán' and t.cau_hinh -> 'deThi' ->> 'nguon' = 'noctorium'`, [KHOI])
const phanDb = await Q(`select p.id, p.tai_lieu_id, p.thu_tu, p.tieu_de from tai_lieu_phan p where p.tai_lieu_id = any($1::uuid[]) order by p.tai_lieu_id, p.thu_tu`, [deDb.map((d) => d.id)])
const cauDb = await Q(`
  select x.id row_id, x.phan_id, x.thu_tu, x.ma_cau, c.loai_cau, c.noi_dung, c.lua_chon, c.menh_de, c.xoa, c.co
    from tai_lieu_cau x
    left join lateral (
      select loai_cau, noi_dung, lua_chon, menh_de, xoa_at is not null xoa, true co from dai_cau_hoi where ma_cau = x.ma_cau
      union all select loai_cau, noi_dung, lua_chon, menh_de, xoa_at is not null, true from hgt_cau_hoi where ma_cau = x.ma_cau
      union all select loai_cau, noi_dung, lua_chon, menh_de, xoa_at is not null, true from hinh_hoc_cau_hoi where ma_cau = x.ma_cau
      limit 1) c on true
   where x.phan_id = any($1::uuid[]) order by x.phan_id, x.thu_tu, x.id`, [phanDb.map((p) => p.id)])
const phanCua = new Map(); for (const p of phanDb) { if (!phanCua.has(p.tai_lieu_id)) phanCua.set(p.tai_lieu_id, []); phanCua.get(p.tai_lieu_id).push({ ...p, cau: [] }) }
{ const byId = new Map(); for (const ps of phanCua.values()) for (const p of ps) byId.set(p.id, p); for (const c of cauDb) byId.get(c.phan_id).cau.push(c) }
for (const d of deDb) { d.phan = phanCua.get(d.id) ?? []; d.cau = d.phan.flatMap((p, pi) => p.cau.map((c) => ({ ...c, pi, k1: k1(c), k2: k2(c) }))) }

// ── nối đề DB ↔ file mới ─────────────────────────────────────────────────────
for (const m of moi) { m._ten = [chTen(m.ten), chTen(m.file)]; m._k2 = new Set(m.cau.map(k2)) }
const daDung = new Set(); const noi = new Map()   // de.id → { m, cach }
// lượt 1: tên trùng khít · lượt 2: tiền tố DUY NHẤT hai phía (tên file tải lại bị cụt đuôi tỉnh) · lượt 3: nội dung (≥ 60% câu DB nằm trong file, file tốt nhất duy nhất)
for (const d of deDb) { const a = [chTen(d.ten), chTen(d.file)].filter(Boolean); const m = moi.find((x) => !daDung.has(x) && x._ten.some((k) => a.includes(k))); if (m) { daDung.add(m); noi.set(d.id, { m, cach: 'tên' }) } }
for (const d of deDb) {
  if (noi.has(d.id)) continue
  const a = [chTen(d.ten), chTen(d.file)].filter(Boolean)
  const ung = moi.filter((x) => !daDung.has(x) && x._ten.some((k) => k && a.some((y) => y.startsWith(k) || k.startsWith(y))))
  if (ung.length !== 1) continue
  const nguoc = deDb.filter((y) => !noi.has(y.id) && [chTen(y.ten), chTen(y.file)].filter(Boolean).some((t) => ung[0]._ten.some((k) => k && (t.startsWith(k) || k.startsWith(t)))))
  if (nguoc.length === 1) { daDung.add(ung[0]); noi.set(d.id, { m: ung[0], cach: 'tiền tố tên' }) }
}
for (const d of deDb) {
  if (noi.has(d.id) || !d.cau.length) continue
  const diem = moi.filter((x) => !daDung.has(x)).map((x) => ({ x, n: d.cau.filter((c) => x._k2.has(c.k2)).length })).sort((u, v) => v.n - u.n)
  if (diem[0] && diem[0].n >= Math.max(3, Math.ceil(d.cau.length * 0.6)) && (!diem[1] || diem[1].n < diem[0].n * 0.5)) { daDung.add(diem[0].x); noi.set(d.id, { m: diem[0].x, cach: `nội dung (${diem[0].n}/${d.cau.length} câu)` }) }
}

// ── kế hoạch từng đề ─────────────────────────────────────────────────────────
const tk = { de_db: deDb.length, file_moi: moi.length, noi_duoc: 0, noi_theo: {}, khong_co_file: 0, de_du: 0, de_bo_sung: 0, de_xem_tay: 0, de_da_bo_sung: 0,
  cau_them: 0, cau_them_theo_loai: {}, cau_them_theo_kho: {}, cau_them_co_anh: 0, cau_them_thieu_dap_an: 0, cau_noi_khit: 0, cau_noi_noi_dung: 0, cau_noi_gan: 0, cau_db_mo_coi: 0, de_tao_phan: 0, de_dao_thu_tu: 0, de_bo_duyet: 0 }
const doKho = { dung: 0, sai: [] }   // đo luật kho trên câu ĐÃ có nhãn kho trong DB
const keHoach = []
for (const d of deDb) {
  const n = noi.get(d.id)
  if (!n) { tk.khong_co_file++; continue }
  tk.noi_duoc++; tk.noi_theo[n.cach.replace(/ \(.*/, '')] = (tk.noi_theo[n.cach.replace(/ \(.*/, '')] ?? 0) + 1
  const m = n.m
  // phần: nối theo TÊN ("Phần 1: Trắc nghiệm" ↔ ten), thiếu ⇒ tạo mới ở đúng thứ tự file
  const phanMap = m.phan.map((p) => d.phan.findIndex((x) => chTen(String(x.tieu_de ?? '').replace(/^Phần\s*\d+\s*:/i, '')) === chTen(p.ten)))
  const coTruocFile = new Map(m.phan.map((p, i) => [p.thu_tu, i]))
  // câu: 3 lượt, mỗi câu DB dùng tối đa 1 lần
  const dbCon = new Set(d.cau); const cap = new Map()   // q (file) → { c (DB), cach }
  const tim = (fn, cach) => { for (const q of m.cau) { if (cap.has(q)) continue; const c = fn(q); if (c) { cap.set(q, { c, cach }); dbCon.delete(c) } } }
  tim((q) => { const k = k1(q); return [...dbCon].find((c) => c.k1 === k) }, 'khit')
  tim((q) => { const k = k2(q); if (!k) return null; const u = [...dbCon].filter((c) => c.k2 === k); const v = m.cau.filter((y) => !cap.has(y) && k2(y) === k); return u.length === 1 && v.length === 1 ? u[0] : null }, 'noi_dung')
  { // gần giống: cùng loại, tốt nhất HAI PHÍA, ≥ ngưỡng
    const fq = m.cau.filter((q) => !cap.has(q)).map((q) => ({ q, b: bo3(k2(q)) })); const dq = [...dbCon].map((c) => ({ c, b: bo3(c.k2) }))
    const cap2 = []
    for (const f of fq) { let tot = null; for (const x of dq) { if (x.c.loai_cau !== f.q.loai_cau) continue; const s = giong(f.b, x.b); if (!tot || s > tot.s) tot = { x, s } } if (tot && tot.s >= NGUONG_GAN) cap2.push({ f, x: tot.x, s: tot.s }) }
    for (const p of cap2) { const kh = cap2.filter((y) => y.x === p.x); if (kh.length === 1 || kh.every((y) => y === p || y.s < p.s)) { if (dbCon.has(p.x.c)) { cap.set(p.f.q, { c: p.x.c, cach: 'gan', s: p.s }); dbCon.delete(p.x.c) } } }
  }
  const moCoi = [...dbCon]
  const them = m.cau.filter((q) => !cap.has(q))
  for (const [q, v] of cap) { tk[v.cach === 'khit' ? 'cau_noi_khit' : v.cach === 'noi_dung' ? 'cau_noi_noi_dung' : 'cau_noi_gan']++; if (v.c.co && !v.c.xoa) { const that = KHO_CUA_MA(v.c.ma_cau), doan = khoCua(q); if (that === doan) doKho.dung++; else doKho.sai.push({ ma: v.c.ma_cau, that, doan, nd: q.noi_dung.replace(/\s+/g, ' ').slice(0, 140) }) } }
  tk.cau_db_mo_coi += moCoi.length
  const lechPhan = [...cap].filter(([q, v]) => phanMap[coTruocFile.get(q.phan)] !== v.c.pi)
  // thứ tự hiện tại của các câu đã nối có đúng thứ tự file không (chỉ để báo)
  const daoThuTu = m.phan.some((p) => { const ds = m.cau.filter((q) => q.phan === p.thu_tu && cap.has(q)).map((q) => cap.get(q).c); return ds.some((c, i) => i > 0 && (ds[i - 1].thu_tu > c.thu_tu)) })
  const lyDoTay = []
  if (moCoi.length) lyDoTay.push(`${moCoi.length} câu trên DB không nối được với câu nào của file mới`)
  if (lechPhan.length) lyDoTay.push(`${lechPhan.length} câu nằm khác phần so với file mới`)
  if (d.da_dung) lyDoTay.push('đề đã giao lớp / đã có bài test')
  if (d.da_bo_sung) { tk.de_da_bo_sung++; continue }
  const trangThai = !them.length && !moCoi.length ? 'du' : lyDoTay.length ? 'xem_tay' : them.length ? 'bo_sung' : 'du'
  if (trangThai === 'du') tk.de_du++; else if (trangThai === 'xem_tay') tk.de_xem_tay++; else tk.de_bo_sung++
  const kh = { d, m, cach: n.cach, phanMap, cap, them, moCoi, lechPhan, daoThuTu, lyDoTay, trangThai }
  keHoach.push(kh)
  if (trangThai === 'bo_sung') {
    tk.cau_them += them.length
    if (phanMap.includes(-1)) tk.de_tao_phan++
    if (daoThuTu) tk.de_dao_thu_tu++
    if (d.da_duyet && !A['giu-duyet']) tk.de_bo_duyet++
    for (const q of them) {
      tk.cau_them_theo_loai[q.loai_cau] = (tk.cau_them_theo_loai[q.loai_cau] ?? 0) + 1
      const k = khoCua(q); tk.cau_them_theo_kho[k] = (tk.cau_them_theo_kho[k] ?? 0) + 1
      if (q.anh?.length || q.anh_giai?.length) tk.cau_them_co_anh++
      const p = payload(q, m)
      if ((q.loai_cau === 'trac_nghiem' && !/^[ABCD]$/.test(p.dap_an ?? '')) || (q.loai_cau === 'tra_loi_ngan' && !(p.dap_an ?? '').trim()) || (q.loai_cau === 'dung_sai' && p.menh_de.some((x) => x.dap_an !== 'D' && x.dap_an !== 'S'))) { tk.cau_them_thieu_dap_an++; q._thieu_dap_an = true }
    }
  }
}
tk.do_luat_kho = { dung: doKho.dung, sai: doKho.sai.length, sai_that_hgt: doKho.sai.filter((x) => x.that === 'hgt').length, sai_that_dai: doKho.sai.filter((x) => x.that === 'dai').length }

// ── ghi / thử ────────────────────────────────────────────────────────────────
const kq = { de_xong: 0, cau_chen_kho: 0, cau_dung_lai: 0, cau_vao_de: 0, cau_trung_trong_de: 0, loi: [] }
if (!DOC) {
  let ds = keHoach.filter((k) => k.trangThai === 'bo_sung')
  if (A.chi) ds = ds.filter((k) => chTen(k.d.ten).includes(chTen(A.chi)))
  if (A.limit) ds = ds.slice(0, +A.limit)
  const t0 = Date.now()
  for (const k of ds) {
    const { d, m, phanMap, cap, them } = k
    try {
      const anh = new Map()   // ngoài transaction (như noctorium_insert): lỡ rollback thì ảnh mồ côi trên storage, chấp nhận
      for (const q of them) {
        const ten = `${m.sha256.slice(0, 8)}_c${q.phan}_${q.thu_tu}`
        if (q.anh?.[0] || q.anh_giai?.[0]) anh.set(q, [q.anh?.[0] ? await upAnh(join(imgDir, q.anh[0]), ten) : null, q.anh_giai?.[0] ? await upAnh(join(imgDir, q.anh_giai[0]), ten + 'g') : null])
      }
      await client.query('begin')
      // khoá đề + kiểm đề không đổi từ lúc lập kế hoạch
      await client.query(`select id from tai_lieu where id = $1 for update`, [d.id])
      const hien = (await client.query(`select x.id from tai_lieu_cau x join tai_lieu_phan p on p.id = x.phan_id where p.tai_lieu_id = $1`, [d.id])).rows.map((r) => r.id).sort().join()
      if (hien !== d.cau.map((c) => c.row_id).sort().join()) throw new Error('đề vừa đổi sau khi lập kế hoạch — bỏ qua, chạy lại')
      // 1) câu mới vào kho (trùng nội dung với câu sẵn trong kho ⇒ dùng lại mã cũ)
      const maCua = new Map()
      for (const subject of ['dai', 'hgt']) {
        const grp = them.filter((q) => khoCua(q) === subject)
        if (!grp.length) continue
        const r = await insertCauBatch({ client, subject, cauList: grp.map((q) => payload(q, m, ...(anh.get(q) ?? [null, null]))) })
        grp.forEach((q, i) => maCua.set(q, { ma_cau: r.maCauList[i], subject }))
        kq.cau_dung_lai += r.trung.length; kq.cau_chen_kho += grp.length - r.trung.length
      }
      // 2) phần thiếu ⇒ tạo; thứ tự phần theo file
      const phanId = []
      for (let i = 0; i < m.phan.length; i++) {
        if (phanMap[i] >= 0) { const p = d.phan[phanMap[i]]; phanId.push(p.id); if (p.thu_tu !== i) await client.query(`update tai_lieu_phan set thu_tu = $2 where id = $1`, [p.id, i]) }
        else phanId.push((await client.query(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, ref_ma, tieu_de, noi_dung) values ($1, $2, 'custom', null, $3, null) returning id`, [d.id, i, `Phần ${m.phan[i].thu_tu}: ${m.phan[i].ten}`])).rows[0].id)
      }
      // 3) câu trong đề: thứ tự = thứ tự file; câu đã có ⇒ chỉ đổi thu_tu, câu mới ⇒ chèn
      const maTrongDe = new Set(d.cau.map((c) => c.ma_cau)); const maMoi = []
      for (let i = 0; i < m.phan.length; i++) {
        let tt = 0
        for (const q of m.cau.filter((x) => x.phan === m.phan[i].thu_tu)) {
          const c = cap.get(q)?.c
          if (c) { if (c.thu_tu !== tt) await client.query(`update tai_lieu_cau set thu_tu = $2 where id = $1`, [c.row_id, tt]); tt++; continue }
          const v = maCua.get(q)
          if (maTrongDe.has(v.ma_cau)) { kq.cau_trung_trong_de++; continue }   // câu "mới" hoá ra trùng nội dung với câu đã nằm trong chính đề này
          await client.query(`insert into tai_lieu_cau (phan_id, ma_cau, thu_tu) values ($1, $2, $3)`, [phanId[i], v.ma_cau, tt++])
          maTrongDe.add(v.ma_cau); maMoi.push(v); kq.cau_vao_de++
        }
      }
      // 4) cha: cau_hinh (vết bổ sung, nhánh câu hgt, danh sách phần theo file) + updated_at + gỡ duyệt
      const nhanh = {}; for (const v of maMoi) if (v.subject === 'hgt') nhanh[v.ma_cau] = 'hinh_gt'
      const boSung = { sha256: m.sha256, file: m.file, at: new Date().toISOString(), so_cau_them: maMoi.length }
      await client.query(
        `update tai_lieu set cau_hinh = jsonb_set(jsonb_set(jsonb_set(cau_hinh, '{deThi,boSung}', $2::jsonb), '{deThi,phan}', $3::jsonb), '{nhanhByCau}', coalesce(cau_hinh -> 'nhanhByCau', '{}'::jsonb) || $4::jsonb),
                updated_at = now()${A['giu-duyet'] ? '' : ', duyet_at = null, duyet_boi = null'} where id = $1`,
        [d.id, JSON.stringify(boSung), JSON.stringify(m.phan), JSON.stringify(nhanh)])
      // 5) sổ nhập: vân tay file MỚI (noctorium_insert đọc sổ này để bỏ qua file đã xử lý)
      await client.query(`insert into nhap_kho_log (file_name, folder, sha256, so_cau_moi, ma_cau_list, ghi_chu) values ($1, 'co_giai', $2, $3, $4::jsonb, $5)`,
        [m.file, m.sha256, maMoi.length, JSON.stringify(maMoi.map((v) => v.ma_cau)), `noctorium bo_sung de_thi:${d.id}`])
      // kiểm cuối TRONG transaction: số câu của đề = số câu file (trừ câu trùng trong đề)
      const sau = (await client.query(`select count(*)::int n from tai_lieu_cau x join tai_lieu_phan p on p.id = x.phan_id where p.tai_lieu_id = $1`, [d.id])).rows[0].n
      if (sau !== d.cau.length + maMoi.length) throw new Error(`kiểm cuối lệch: ${sau} câu, chờ ${d.cau.length + maMoi.length}`)
      k.sau = sau
      await client.query(GHI ? 'commit' : 'rollback')
      kq.de_xong++
      if (kq.de_xong % 20 === 0) console.error(`  … ${kq.de_xong}/${ds.length} đề, ${Math.round((Date.now() - t0) / 1000)} giây`)
    } catch (e) {
      try { await client.query('rollback') } catch {}
      kq.loi.push(`${d.ten.slice(0, 80)}: ${e.message}`); console.error(`✗ ${d.ten.slice(0, 80)}: ${e.message}`)
    }
  }
  kq.giay = Math.round((Date.now() - t0) / 1000)
}
if (DOC) await client.query('rollback')
await client.end()

// ── báo cáo ──────────────────────────────────────────────────────────────────
console.log(JSON.stringify({ che_do: GHI ? 'GHI' : THU ? 'THỬ (rollback)' : 'CHỈ ĐỌC', ...tk, ...(DOC ? {} : { ket_qua: kq }) }, null, 1))
if (doKho.sai.length) { console.log(`\nLuật kho đoán lệch ${doKho.sai.length} / ${doKho.dung + doKho.sai.length} câu đã có nhãn — 12 câu đầu:`); for (const x of doKho.sai.slice(0, 12)) console.log(`  ${x.ma} thật ${x.that} · đoán ${x.doan} | ${x.nd}`) }
if (A['bao-cao']) {
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const NH = { trac_nghiem: 'TN', dung_sai: 'Đ/S', tra_loi_ngan: 'TLN', tu_luan: 'TL' }
  const khoi = (k) => {
    const dong = []
    for (const p of k.m.phan) {
      dong.push(`<tr class="ph"><td colspan="5">Phần ${p.thu_tu}: ${esc(p.ten)}${k.phanMap[k.m.phan.indexOf(p)] < 0 ? ' — <b>phần này chưa có trên DB, sẽ tạo</b>' : ''}</td></tr>`)
      for (const q of k.m.cau.filter((x) => x.phan === p.thu_tu)) {
        const c = k.cap.get(q)
        dong.push(c
          ? `<tr class="co"><td>${q.thu_tu}</td><td>${NH[q.loai_cau]}</td><td>đã có${c.cach === 'gan' ? ` (chữ lệch, giống ${Math.round(c.s * 100)}%)` : c.cach === 'noi_dung' ? ' (phương án lệch)' : ''}</td><td>${esc(c.c.ma_cau)}</td><td>${esc(q.noi_dung.replace(/\s+/g, ' ').slice(0, 150))}</td></tr>`
          : `<tr class="them"><td>${q.thu_tu}</td><td>${NH[q.loai_cau]}</td><td><b>THÊM</b> → ${khoCua(q) === 'hgt' ? 'Hình giải tích' : 'Đại'}${q._thieu_dap_an ? ' · <span class="canh">thiếu đáp án</span>' : ''}${q.anh?.length ? ' · có hình' : ''}</td><td></td><td>${esc(q.noi_dung.replace(/\s+/g, ' ').slice(0, 150))}</td></tr>`)
      }
    }
    for (const c of k.moCoi) dong.push(`<tr class="mo"><td>?</td><td>${NH[c.loai_cau] ?? ''}</td><td><b>trên DB, không thấy trong file mới</b>${c.xoa ? ' (câu đã ở kho rác)' : ''}</td><td>${esc(c.ma_cau)}</td><td>${esc(String(c.noi_dung ?? '').replace(/\s+/g, ' ').slice(0, 150))}</td></tr>`)
    return `<details${k.trangThai === 'xem_tay' ? ' open' : ''}><summary>${esc(k.d.ten)} — DB ${k.d.cau.length} câu · file ${k.m.cau.length} · thêm ${k.them.length}${k.d.da_duyet ? ' · đã duyệt' : ''}${k.cach !== 'tên' ? ` · nối theo ${esc(k.cach)}` : ''}${k.lyDoTay.length ? ` · <span class="canh">${esc(k.lyDoTay.join('; '))}</span>` : ''}</summary><table>${dong.join('')}</table></details>`
  }
  const nhom = (tt) => keHoach.filter((k) => k.trangThai === tt).sort((a, b) => a.d.ten.localeCompare(b.d.ten, 'vi'))
  const khongNoi = deDb.filter((d) => !noi.has(d.id) && !d.da_bo_sung)
  const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><title>Bổ sung câu thiếu — đề Noctorium khối ${KHOI}</title>
<style>body{font:14px/1.5 system-ui,sans-serif;max-width:1100px;margin:24px auto;padding:0 16px;color:#222}h1{font-size:20px}h2{font-size:16px;margin-top:28px}
details{border:1px solid #ddd;border-radius:6px;margin:6px 0;padding:4px 10px}summary{cursor:pointer;font-weight:600}table{border-collapse:collapse;width:100%;margin:6px 0;font-size:13px}
td{border-top:1px solid #eee;padding:3px 6px;vertical-align:top}tr.ph td{background:#f3f4f6;font-weight:600}tr.them td{background:#ecfdf5}tr.mo td{background:#fef2f2}tr.co td{color:#666}.canh{color:#b45309}</style>
<h1>Bổ sung câu thiếu — đề Noctorium khối ${KHOI} (kế hoạch, CHƯA GHI)</h1>
<p>Lập lúc ${new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}. Dòng xanh = câu sẽ thêm (đúng vị trí theo file gốc). Dòng xám = câu đã có, giữ nguyên mã. Dòng đỏ = câu trên DB không thấy trong file mới.</p>
<ul><li>Đề tự bổ sung được: <b>${tk.de_bo_sung}</b> đề, thêm <b>${tk.cau_them}</b> câu (${Object.entries(tk.cau_them_theo_loai).map(([a, b]) => `${NH[a]} ${b}`).join(' · ')}; kho Đại ${tk.cau_them_theo_kho.dai ?? 0} · Hình giải tích ${tk.cau_them_theo_kho.hgt ?? 0}; ${tk.cau_them_co_anh} câu có hình; ${tk.cau_them_thieu_dap_an} câu thiếu đáp án).</li>
<li>Đề cần xem tay (không tự ghi): <b>${tk.de_xem_tay}</b>. Đề đã đủ câu: ${tk.de_du}. Đề DB không có file mới tương ứng: ${khongNoi.length}.</li></ul>
<h2>A. Đề cần xem tay (${tk.de_xem_tay})</h2>${nhom('xem_tay').map(khoi).join('') || '<p>Không có.</p>'}
<h2>B. Đề tự bổ sung (${tk.de_bo_sung})</h2>${nhom('bo_sung').map(khoi).join('')}
<h2>C. Đề trên DB không có file mới tương ứng (${khongNoi.length})</h2><ul>${khongNoi.map((d) => `<li>${esc(d.ten)} — ${d.cau.length} câu</li>`).join('')}</ul></html>`
  mkdirSync(dirname(A['bao-cao']), { recursive: true }); writeFileSync(A['bao-cao'], html)
  console.log('báo cáo:', A['bao-cao'])
}
