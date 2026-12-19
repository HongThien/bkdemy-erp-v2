// ============================================================================
// ghi.mjs — GHI 1 đề đã bóc (`de.json`) vào ERP (spec-de-thi.md §10.3 bước 5–6).
//
//   node scripts/kho/de-thi/ghi.mjs <thư mục làm việc>           # CHẠY THỬ: ghi trong transaction rồi ROLLBACK, in tóm tắt
//   node scripts/kho/de-thi/ghi.mjs <thư mục làm việc> --ghi     # ghi thật
//
// Thư mục làm việc: de.json (từ boc-word.mjs, Claude đã điền `kho` + `dang` từng câu và xử lý cảnh báo) · img/ · goc.pdf (nếu có).
// Ghi 1 TRANSACTION: câu → <kho>_cau_hoi (da_duyet=false, nguon='de_thi'; trùng câu đã có ⇒ trỏ về câu cũ, không đẻ bản sao)
//   · đề → tai_lieu(loai='de_thi') + tai_lieu_phan(custom) + tai_lieu_cau (đường A)
//   · nhap_kho_log (sha256 ⇒ chạy lại không nhân đôi).
// Ảnh câu → bucket kho-anh · PDF gốc → bucket kho-tailieu (ngoài transaction; chỉ khi --ghi).
// Dạng: câu không có `dang` ⇒ dạng chờ của kho + khối (đề VẪN vào — CEO 01/10: đề luôn dùng được, chỉ cảnh báo).
// ⭐ 26/10 BẢN ĐỒ MỚI (Đại/HGT khối K6–12 — luật ở đầu _kho_insert.mjs): KHÔNG điền `dang` (mã cũ) nữa — câu luôn vào dạng chờ;
//   câu thường điền `dang_bai` (NDB…) ⇒ ĐỀ XUẤT chờ duyệt (`dang_bai_chac` 'cao'|'vua', `dang_bai_ly_do`); câu Đ/S điền `chu_de`
//   (NCD…) ⇒ kho Đ/S của chủ đề, mệnh đề KHÔNG điền `dang`. Người đã chốt trong chat ⇒ `dang_bai_chot`/`chu_de_chot: true`.
// Cảnh báo từng câu (đáp án 2 nguồn lệch, hình thiếu…) lưu vào cau_hinh.deThi.canhBaoCau[ma_cau] cho người duyệt đọc.
// ⭐ 13/12 (Thùy — "Sửa script"): ĐIỂM — de.phan[].diem_moi_cau ⇒ tai_lieu_phan.diem_moi_cau · câu có `diem` ⇒ tai_lieu_cau.diem (trước đây không ghi ⇒
//   ERP lấy mặc định TN 0,25 / TL 0,5, đề K4 Tây Mỗ phải vá tay). In tổng điểm đọc lại qua fn_de_thi_cau, lệch thang điểm ⇒ cảnh báo.
// ============================================================================
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { randomUUID, createHash } from 'node:crypto'
import pg from 'pg'
import { createClient } from '@supabase/supabase-js'
import { insertCauBatch, laDangCho } from '../../_kho_insert.mjs'
import { bien, docEnv, GOC_REPO } from '../cau-hinh.mjs'
import { tinhNhomBai } from './nhom-bai.mjs'

const args = process.argv.slice(2)
const dir = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--model-lam')
const GHI = args.includes('--ghi')
// --chi-cau (21/11, CLC6): CHỈ ghi câu vào kho, KHÔNG dựng đề (đề còn thiếu hình ⇒ chưa dựng được). Câu trùng (theo nội dung) ⇒ lần dựng đề sau trỏ về câu cũ.
const CHI_CAU = args.includes('--chi-cau')
// Q9 (Thùy chốt 17/11): đề thi do dây chuyền Claude giải ⇒ nhãn 'ai' + 'claude_code', không còn ghi cứng 'nguoi'. Model làm bài khai bằng
// --model-lam <id>; không khai thì để trống (§1.5: không đoán nhãn). Câu cũ vá riêng, chỉ với đề có tệp .soan.md làm nhân chứng.
const iModel = args.indexOf('--model-lam')
const MODEL_LAM = iModel >= 0 ? args[iModel + 1] : null
// --lo-mau (21/11, spec-giai-bai §C3/§C6): đề này là LÔ MẪU của (khối × loại kì) ⇒ khai báo vào kho_lo_mau TRƯỚC khi chèn câu, để trigger tự duyệt
// bỏ qua câu của đề (mẫu = tên đề). Quản lý môn duyệt mẫu sau bằng fn_kho_lo_mau_duyet. --loai-ki "Cuối kì I" chỉ để ghi chú.
const LO_MAU = args.includes('--lo-mau')
const iLoaiKi = args.indexOf('--loai-ki')
const LOAI_KI = iLoaiKi >= 0 ? args[iLoaiKi + 1] : null
if (!dir || !existsSync(join(dir, 'de.json'))) { console.error('Dùng: node scripts/kho/de-thi/ghi.mjs <thư mục có de.json> [--ghi]'); process.exit(2) }
const de = JSON.parse(readFileSync(join(dir, 'de.json'), 'utf8'))
// 01/12: de.json dựng bằng `dung-de-tu-soan.mjs --bo-cau-thieu-hinh` đã BỎ bớt câu (thiếu hình) ⇒ dựng thành đề sẽ thiếu câu — chỉ cho ghi câu.
if (de.thieu_cau_do_hinh && !CHI_CAU) { console.error(`❌ de.json thiếu ${de.thieu_cau_do_hinh} câu (bỏ vì thiếu hình) — chỉ ghi được bằng --chi-cau; muốn dựng đề thì chạy lại cổng không có --bo-cau-thieu-hinh.`); process.exit(2) }
const url = process.env.DATABASE_URL_RW ?? bien('DATABASE_URL')?.gia_tri
if (!url) { console.error('❌ Không có chuỗi kết nối GHI (DATABASE_URL_RW hoặc DATABASE_URL).'); process.exit(2) }

// ── kiểm trước khi đụng DB ───────────────────────────────────────────────────
const loi = []
if (!de.khoi) loi.push('thiếu khoi')
if (!de.ten) loi.push('thiếu ten')
de.cau.forEach((q) => {
  const ten = `P${q.phan} câu ${q.so}`
  if (!['dai', 'hgt', 'hinh_hoc'].includes(q.kho)) loi.push(`${ten}: chưa chọn kho (dai / hgt / hinh_hoc)`)
  if (q.loai_cau === 'trac_nghiem') {
    if (!Array.isArray(q.lua_chon) || q.lua_chon.length !== 4 || q.lua_chon.some((x) => !x)) loi.push(`${ten}: trắc nghiệm phải đủ 4 phương án`)
    if (q.dap_an != null && !/^[ABCD]$/.test(q.dap_an)) loi.push(`${ten}: đáp án TN phải là A/B/C/D`)
  }
  if (q.loai_cau === 'dung_sai' && (!q.menh_de?.length || q.menh_de.some((m) => !['D', 'S'].includes(m.dap_an)))) loi.push(`${ten}: mệnh đề Đúng/Sai thiếu đáp án`)
  // [[so-do:nK]] = dòng mở khúc của lời giải chia theo sơ đồ tư duy (14/11) — hợp lệ khi câu có so_do chứa ô nK
  if (/\[\[(?!u\]\]|\/u\]\]|so-do:n\d+\]\])/.test(JSON.stringify([q.noi_dung, q.lua_chon, q.menh_de, q.loi_giai]))) loi.push(`${ten}: còn ký hiệu [[…]] chưa xử lý trong nội dung`)
  const moc = [...(q.loi_giai ?? '').matchAll(/\[\[so-do:(n\d+)\]\]/g)].map((m) => m[1])
  if (moc.length && !q.so_do) loi.push(`${ten}: lời giải có [[so-do:…]] mà câu không có sơ đồ tư duy`)
  if (q.so_do && q.kho !== 'hinh_hoc') loi.push(`${ten}: sơ đồ tư duy chỉ cho kho hinh_hoc`)
  if (q.so_do && moc.join() !== q.so_do.nut.map((o) => o.k).join()) loi.push(`${ten}: khúc lời giải không khớp ô sơ đồ — chạy lại dung-de-tu-soan`)
})
if (loi.length) { console.error('❌ de.json chưa ghi được:\n  ' + loi.join('\n  ')); process.exit(3) }

// ── upload (chỉ khi ghi thật) ────────────────────────────────────────────────
const envLocal = docEnv(join(GOC_REPO, '.env.local'))
let sb = null
// DB đọc `deThi.nam` bằng ::int ⇒ chuỗi "2024 - 2025" làm CẢ màn Kho đề thi chết. Khoảng năm → `namHoc` (năm đầu), `nam` chỉ nhận 4 chữ số.
function namDeThi(nam) {
  const s = String(nam ?? '').trim()
  if (/^\d{4}$/.test(s)) return { nam: Number(s) }
  const m = s.match(/^(\d{4})\s*[-–]\s*\d{4}$/)
  return m ? { nam: null, namHoc: Number(m[1]) } : { nam: null }
}

function storage() {
  if (!sb) {
    const u = envLocal.VITE_SUPABASE_URL, k = envLocal.SUPABASE_SERVICE_ROLE
    if (!u || !k) throw new Error('thiếu VITE_SUPABASE_URL / SUPABASE_SERVICE_ROLE trong .env.local')
    sb = createClient(u, k, { auth: { persistSession: false, autoRefreshToken: false } })
  }
  return sb
}
async function up(bucket, path, buf, contentType) {
  if (!GHI) return `dry://${bucket}/${path}`
  const { error } = await storage().storage.from(bucket).upload(path, buf, { contentType, upsert: false })
  if (error) throw new Error(`upload ${path}: ${error.message}`)
  return storage().storage.from(bucket).getPublicUrl(path).data.publicUrl
}
const sha8 = de.sha256.slice(0, 8)
const thang = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` })()
async function upAnh(f, nhan) {
  const p = join(dir, 'img', f)
  if (!existsSync(p)) throw new Error(`thiếu file ảnh ${p}`)
  const ext = f.split('.').pop().toLowerCase()
  return up('kho-anh', `nhap_kho/${thang}/${randomUUID()}_${sha8}_${nhan}.${ext}`, readFileSync(p), ext === 'png' ? 'image/png' : ext === 'svg' ? 'image/svg+xml' : 'image/jpeg')
}
const laAnhDuoc = (f) => /\.(png|jpe?g|svg)$/i.test(f)  // svg = sơ đồ máy vẽ (CLC6, 21/11)

// ── chạy ─────────────────────────────────────────────────────────────────────
const c = new pg.Client({ connectionString: url })
await c.connect()
let ma = 0
try {
  // đã nhập chưa (theo sha256 file gốc)
  const { rows: da } = await c.query(
    `select id, ten from tai_lieu where loai = 'de_thi' and cau_hinh -> 'deThi' ->> 'sha256' = $1`, [de.sha256])
  if (da.length) { console.error(`❌ Đề này đã có trên ERP: "${da[0].ten}" (tai_lieu ${da[0].id}) — không nhập lần hai.`); process.exit(4) }

  // ảnh + PDF gốc (ngoài transaction)
  const canhBaoThem = new Map() // q → [..]
  const anhCua = new Map()
  for (const q of de.cau) {
    if (q.co_san) { anhCua.set(q, [null, null]); continue } // câu đã có trong kho ⇒ dùng hình của câu cũ
    const nhan = `p${q.phan}c${q.so}`
    const a = q.anh.filter(laAnhDuoc), g = q.anh_giai.filter(laAnhDuoc)
    const cb = []
    if (a.length > 1) cb.push(`đề có ${a.length} hình, chỉ giữ hình đầu (${a[0]})`)
    if (g.length > 1) cb.push(`lời giải có ${g.length} hình, chỉ giữ hình đầu`)
    anhCua.set(q, [a[0] ? await upAnh(a[0], nhan) : null, g[0] ? await upAnh(g[0], nhan + 'g') : null])
    if (cb.length) canhBaoThem.set(q, cb)
  }
  let pdfGocUrl = null
  const pdf = join(dir, 'goc.pdf')
  if (existsSync(pdf)) pdfGocUrl = await up('kho-tailieu', `de_thi/${thang}/${randomUUID()}_${sha8}.pdf`, readFileSync(pdf), 'application/pdf')

  await c.query('begin')
  if (LO_MAU) {
    for (const kho of new Set(de.cau.map((q) => q.kho))) {
      if (kho !== 'dai' && kho !== 'hgt') continue   // trigger tự duyệt chỉ có ở kho có bảng gán dạng (dai / hgt / khtn…)
      await c.query(`insert into kho_lo_mau (bang_cau, mau, khoi, loai_ki, ghi_chu) values ($1, $2, $3, $4, 'khai báo bởi ghi.mjs --lo-mau') on conflict (bang_cau, mau) do nothing`,
        [`${kho}_cau_hoi`, de.ten, de.khoi, LOAI_KI])
    }
    console.log('  ⚑ LÔ MẪU: câu của đề này KHÔNG tự vào kho tới khi quản lý môn duyệt mẫu (kho_lo_mau).')
  }
  const maCua = new Map() // q → { ma_cau, kho, trung }
  const tk = { moi: 0, trung: 0, dang_cho: 0, menh_de_cho: 0, de_xuat: 0, gan: 0, kho_ds: 0, ds_de_xuat: 0, doi_dang_cu: 0 }
  for (const kho of ['dai', 'hgt', 'hinh_hoc']) { // hinh_hoc = hình phẳng THCS (K8 10/10), mã câu do DB cấp
    // ⭐ 19/12: câu khai `co_san=HHC…` ⇒ trỏ thẳng về câu Hình đã có (kho mỗi bài một bản, nhiều nguồn); mã không còn ⇒ dừng cả đề
    for (const q of de.cau.filter((x) => x.kho === kho && x.co_san)) {
      const { rows } = await c.query(`select 1 from hinh_hoc_cau_hoi where ma_cau = $1 and xoa_at is null`, [q.co_san])
      if (!rows.length) throw new Error(`co_san=${q.co_san} không có trong kho Hình`)
      maCua.set(q, { ma_cau: q.co_san, kho, trung: true }); tk.trung++
    }
    const grp = de.cau.filter((q) => q.kho === kho && !q.co_san)
    if (!grp.length) continue
    const cauList = grp.map((q) => {
      const [anhDe, anhGiai] = anhCua.get(q)
      const base = { dang_chinh: q.dang || 'CHUA', khoi: String(de.khoi), loai_cau: q.loai_cau, noi_dung: q.noi_dung,
        nguon: 'de_thi', nguon_giai: 'ai', giai_method: de.chi_de ? null : 'claude_code', ai_model: de.chi_de ? null : MODEL_LAM,
        ten_de_goc: q.ten_de_goc ?? de.ten, anh_de: anhDe, anh_dap_an: anhGiai, // chi_de (11/12, spec §C0 bước 1): chưa giải ⇒ không nhãn cách giải. ⚠ 11/12 tối: comment này từng nằm GIỮA dòng ⇒ nuốt ten_de_goc + anh_de của 66 đề (vá bằng kho-rules/dai/lo/dot-1112-chi-de/va-hinh.mjs)
        anh_nguon: q.anh_nguon ?? null, // nhãn nguồn hình do _kho_insert.mjs ghi cùng transaction (mặc định 'goc' — Q10)
        dang_bai: q.dang_bai ?? null, dang_bai_chac: q.dang_bai_chac, dang_bai_ly_do: q.dang_bai_ly_do, dang_bai_chot: q.dang_bai_chot,
        dang_bai_2: q.dang_bai_2 ?? null, dang_bai_ly_do_2: q.dang_bai_ly_do_2, // phân vân hai dạng (spec-giai-bai §A10 `dang2=`)
        // câu Đ/S: chu_de chỉ là ĐỀ XUẤT (bảng bdm_ds_de_xuat) — người duyệt mới đưa câu vào kho Đ/S; chu_de_chot = người đã chốt sẵn
        chu_de: q.chu_de ?? null, chu_de_chot: q.chu_de_chot, chu_de_chac: q.chu_de_chac, chu_de_ly_do: q.chu_de_ly_do,
        chu_de_2: q.chu_de_2 ?? null, chu_de_ly_do_2: q.chu_de_ly_do_2,
        // luật duyệt 13/11: câu có `**Chưa chắc:**` ⇒ kiem_may='nghi' (không tự duyệt, vào danh sách người kiểm)
        kiem_may_nghi: (q.canh_bao ?? []).filter((x) => /^CHƯA CHẮC/.test(x)).join(' · ') || null }
      if (q.loai_cau === 'trac_nghiem') return { ...base, lua_chon: q.lua_chon, dap_an: q.dap_an ?? null, loi_giai: q.loi_giai ?? null }
      if (q.loai_cau === 'dung_sai') return { ...base, dap_an: null, loi_giai: q.loi_giai ?? null,
        menh_de: q.menh_de.map((m) => ({ noi_dung: m.noi_dung, dap_an: m.dap_an, ma_dang: m.dang || 'CHUA', loi_giai: m.loi_giai ?? null })) }
      return { ...base, dap_an: q.dap_an ?? null, loi_giai: q.loi_giai ?? null }
    })
    const r = await insertCauBatch({ client: c, subject: kho, cauList })
    if (r.bdm) for (const k of ['de_xuat', 'gan', 'kho_ds', 'ds_de_xuat']) tk[k] += r.bdm[k] ?? 0
    if (r.bdm) tk.doi_dang_cu += r.bdm.doi_dang_cu.length
    const trung = new Map(r.trung.map((t) => [t.idx, t]))
    grp.forEach((q, i) => {
      maCua.set(q, { ma_cau: r.maCauList[i], kho, trung: trung.has(i) })
      if (trung.has(i)) tk.trung++; else tk.moi++
      if (laDangCho(cauList[i].dang_chinh)) tk.dang_cho++
      if (cauList[i].menh_de) tk.menh_de_cho += cauList[i].menh_de.filter((m) => laDangCho(m.ma_dang)).length
    })
    // sơ đồ tư duy (14/11): lưu RIÊNG, cùng transaction. Câu trùng câu cũ ⇒ câu cũ giữ lời giải của nó ⇒ KHÔNG gắn sơ đồ (khúc sẽ không khớp)
    for (const [i, q] of grp.entries()) {
      if (!q.so_do) continue
      if (trung.has(i)) { console.log(`  ⚠ P${q.phan} câu ${q.so}: trùng câu cũ ${r.maCauList[i]} — bỏ sơ đồ tư duy`); continue }
      await c.query(`insert into hinh_hoc_cau_so_do (ma_cau, mau_chot, nut, nguon) values ($1, $2, $3::jsonb, 'claude')`,
        [r.maCauList[i], q.so_do.mau_chot, JSON.stringify(q.so_do.nut)])
      tk.so_do = (tk.so_do ?? 0) + 1
    }
    // nhãn NGUỒN hình đề (spec-giai-bai §A8.4, Q10): insertCauBatch đã ghi cùng transaction (câu trùng câu cũ ⇒ không ghi). Đếm lại để in tóm tắt.
    tk.nhan_hinh = (tk.nhan_hinh ?? 0) + (r.nhan_hinh ?? 0)
  }

  if (CHI_CAU) {
    console.log(`\n${GHI ? 'GHI THẬT (chỉ câu)' : 'CHẠY THỬ (chỉ câu, sẽ ROLLBACK)'} — "${de.ten}" · ${de.cau.length} câu`)
    console.log(`  câu mới ${tk.moi} · trùng câu đã có ${tk.trung} · ở dạng chờ ${tk.dang_cho} · ảnh ${[...anhCua.values()].flat().filter(Boolean).length}`)
    console.log(JSON.stringify({ ma_cau: de.cau.map((q) => ({ n: q.ma_nguon ?? `P${q.phan}.${q.so}`, ma: maCua.get(q).ma_cau })) }))
    if (GHI) { await c.query('commit'); console.log('✔ Đã ghi câu.') } else { await c.query('rollback'); console.log('Đã ROLLBACK — DB không đổi.') }
    await c.end(); process.exit(0)
  }
  // đề
  const nhanhByCau = {}, canhBaoCau = {}, nhanCau = {} // nhanCau: nhãn GỐC của câu trên đề (vd "Bài 2a") — để đối chiếu đề gốc khi câu đã tách ý
  for (const q of de.cau) {
    const m = maCua.get(q)
    if (q.nhan && !nhanCau[m.ma_cau]) nhanCau[m.ma_cau] = q.nhan
    if (m.kho === 'hgt') nhanhByCau[m.ma_cau] = 'hinh_gt'
    else if (m.kho === 'hinh_hoc') nhanhByCau[m.ma_cau] = 'hinh_hoc'
    const cb = [...(q.canh_bao ?? []), ...(canhBaoThem.get(q) ?? [])]
    if (cb.length) canhBaoCau[m.ma_cau] = cb
  }
  const { nhomBai, canhBao: cbNhom } = tinhNhomBai(de.cau.map((q) => ({ nhan: q.nhan, noi_dung: q.noi_dung, ma_cau: maCua.get(q).ma_cau })))
  cbNhom.forEach((w) => console.log("  ⚠ " + w))
  const cauHinh = {
    // `kieu: 'de_cuong'` ⇒ tab "Đề cương" của Kho đề thi (không lẫn Chờ duyệt / Sẵn sàng / Đã giao); đề cương không có thời gian làm bài (null)
    // `ky` đặt tay (gk1/ck1/…) khi tên đề không nói kỳ (vd "Đề ôn tập số 4" K5, 27/10); vắng ⇒ DB suy từ tên (_de_thi_ky_doan)
    deThi: { ...(de.kieu ? { kieu: de.kieu } : {}), ...(de.ky ? { ky: de.ky } : {}), nguon: de.nguon ?? 'le', ...namDeThi(de.nam),
      thoiGianPhut: de.thoi_gian_phut === null ? null : (de.thoi_gian_phut ?? 90), thangDiem: de.thang_diem ?? 10,
      sha256: de.sha256, file: de.file, pdfGocUrl, phan: de.phan.map(({ thu_tu, ten, dang_thuc, diem_moi_cau }) => ({ thu_tu, ten, dang_thuc, diem_moi_cau })),
      ...(Object.keys(canhBaoCau).length ? { canhBaoCau } : {}),
      ...(Object.keys(nhanCau).length ? { nhanCau } : {}),
      // nhomBai: các câu đã tách ý của CÙNG một bài đề gốc (Bài 2a–2d) — đề hiển thị / in giữ cấu trúc gốc, kho vẫn là câu riêng
      ...(nhomBai.length ? { nhomBai } : {}) },
    ...(Object.keys(nhanhByCau).length ? { nhanhByCau } : {}),
  }
  const { rows: [tl] } = await c.query(
    `insert into tai_lieu (loai, ten, khoi, mon, cau_hinh, file_url) values ('de_thi', $1, $2, $3, $4::jsonb, $5) returning id`,
    [de.ten, String(de.khoi), de.mon ?? 'Toán', JSON.stringify(cauHinh), pdfGocUrl])
  for (let pi = 0; pi < de.phan.length; pi++) {
    const p = de.phan[pi]
    const { rows: [ph] } = await c.query(
      `insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, ref_ma, tieu_de, noi_dung, diem_moi_cau) values ($1, $2, 'custom', null, $3, null, $4) returning id`,
      [tl.id, pi, `Phần ${p.thu_tu}: ${p.ten}`, p.diem_moi_cau ?? null])
    let tt = 0
    for (const q of de.cau.filter((x) => x.phan === p.thu_tu).sort((a, b) => a.so - b.so)) {
      // điểm RIÊNG câu (`diem=` ở dòng câu của tệp soạn) ⇒ tai_lieu_cau.diem; vắng ⇒ null, DB lấy điểm phần (fn_de_thi_cau)
      await c.query(`insert into tai_lieu_cau (phan_id, ma_cau, thu_tu, diem) values ($1, $2, $3, $4)`, [ph.id, maCua.get(q).ma_cau, tt++, q.diem ?? null])
    }
  }
  const maList = de.cau.map((q) => maCua.get(q).ma_cau)
  await c.query(
    `insert into nhap_kho_log (file_name, folder, sha256, so_cau_moi, ma_cau_list, ghi_chu) values ($1, 'co_giai', $2, $3, $4::jsonb, $5)`,
    [de.file, de.sha256, tk.moi, JSON.stringify(maList), `de_thi:${tl.id}`])

  // đọc lại qua đúng hàm ERP dùng — bằng chứng đề hiện đủ, đúng thứ tự
  const { rows: doc } = await c.query(`select stt, phan_thu_tu, ma_cau, kho, loai_cau, dang_chinh, dap_an, diem, xoa from fn_de_thi_cau($1) order by stt`, [tl.id])
  const { rows: thieu } = await c.query(`select * from fn_de_thi_thieu($1)`, [tl.id]).catch((e) => ({ rows: [{ loi: e.message }] }))

  console.log(`\n${GHI ? 'GHI THẬT' : 'CHẠY THỬ (sẽ ROLLBACK)'} — "${de.ten}" · khối ${de.khoi} · ${de.cau.length} câu`)
  console.log(`  câu mới ${tk.moi} · trùng câu đã có (trỏ về câu cũ) ${tk.trung} · câu ở dạng chờ ${tk.dang_cho} · mệnh đề ở dạng chờ ${tk.menh_de_cho}${tk.so_do ? ` · sơ đồ tư duy ${tk.so_do}` : ''} · nhãn nguồn hình ${tk.nhan_hinh ?? 0}/${de.cau.filter((q) => q.anh?.length).length}`)
  if (tk.de_xuat + tk.gan + tk.kho_ds + tk.ds_de_xuat + tk.doi_dang_cu) console.log(`  bản đồ mới: đề xuất dạng bài ${tk.de_xuat} · đề xuất chủ đề câu Đúng/Sai ${tk.ds_de_xuat} (chờ người duyệt) · người đã chốt sẵn: dạng ${tk.gan}, chủ đề Đúng/Sai ${tk.kho_ds}${tk.doi_dang_cu ? ` · ⚠ ${tk.doi_dang_cu} câu truyền mã dạng CŨ ⇒ vào dạng chờ` : ''}`)
  console.log(`  ảnh: ${[...anhCua.values()].flat().filter(Boolean).length} · PDF gốc: ${pdfGocUrl ? 'có' : 'không'} · tai_lieu ${tl.id}`)
  console.log('  STT | phần | kho | loại          | mã câu          | dạng         | đáp án | điểm | ghi chú')
  for (const r of doc) {
    const q = de.cau.find((x) => maCua.get(x).ma_cau === r.ma_cau && x.phan === r.phan_thu_tu + 1) ?? de.cau.find((x) => maCua.get(x).ma_cau === r.ma_cau)
    const m = maCua.get(q)
    console.log(`  ${String(r.stt).padStart(3)} | ${String(r.phan_thu_tu + 1).padStart(4)} | ${r.kho.padEnd(3)} | ${r.loai_cau.padEnd(13)} | ${r.ma_cau.padEnd(15)} | ${(laDangCho(r.dang_chinh) ? 'CHỜ' : r.dang_chinh).padEnd(12)} | ${(r.dap_an ?? (r.loai_cau === 'dung_sai' ? q.menh_de.map((x) => x.dap_an).join('') : '—')).padEnd(6)} | ${String(r.diem).padStart(4)} | ${[m.trung ? 'TRÙNG câu cũ' : '', ...(canhBaoCau[r.ma_cau] ?? [])].filter(Boolean).join(' · ').slice(0, 110)}`)
  }
  const tongDiem = doc.reduce((t, r) => t + Number(r.diem ?? 0), 0) // đọc lại từ fn_de_thi_cau — đúng con số ERP hiện
  console.log(`  tổng điểm (fn_de_thi_cau): ${+tongDiem.toFixed(2)}/${de.thang_diem ?? 10}${Math.abs(tongDiem - (de.thang_diem ?? 10)) > 1e-9 ? ' ⚠ LỆCH thang điểm — khai diem= ở tệp soạn rồi dựng lại de.json' : ''}`)
  console.log(`  fn_de_thi_thieu: ${thieu.length} dòng` + (thieu.length ? ' — ' + JSON.stringify(thieu.slice(0, 4)).slice(0, 400) : ''))

  if (GHI) { await c.query('commit'); console.log(`\n✔ Đã ghi. Đề: tai_lieu ${tl.id}`) }
  else { await c.query('rollback'); console.log('\nĐã ROLLBACK — DB không đổi. Thêm --ghi để ghi thật.') }
} catch (e) {
  ma = 1
  try { await c.query('rollback') } catch {}
  console.error('✘ LỖI — đã rollback:', e.message)
} finally { await c.end() }
process.exit(ma)
