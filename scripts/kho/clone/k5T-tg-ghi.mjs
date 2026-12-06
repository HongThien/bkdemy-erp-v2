// ============================================================================
// k5T-tg-ghi.mjs — GHI lô 5T chuyên đề "Tam giác và hình thang" NCH00664 (Thùy 06/12: "mỗi dạng clone thành 15 câu") — 13 dạng × 15 câu.
//   node scripts/kho/clone/k5T-tg-ghi.mjs [A|B|C|all] [--ghi] [--bat-chap]
// Một transaction, mặc định CHẠY THỬ (ROLLBACK); --ghi mới ghi thật.
//   Lô A (lời văn, không hình) · B (chung đáy – chung đường cao, có hình) · C (diện tích gián tiếp, có hình): kho-rules/dai/clone/k5T-tg-<X>.json
//   Mỗi câu: bộ kiểm độc lập k5T-tg-<X>-kiem.mjs → cổng cong-ghi.xetGoi (kiem-doc · kiem-dang · kiem-dap-so [+ kiem-hinh-a · kiem-hinh-b nếu có hình])
//   → insertCauBatch (khối 5T, lọc trùng đề cả kho) → tự duyệt đường §C13/§C11 (da_duyet=true, duyet_nguon='ai'), nguon='le', giai_method='claude_code'.
// Sơ đồ đoạn thẳng (lô A, câu tổng–hiệu / tổng–tỉ / hiệu–tỉ): `so_do` → veSoDo → SVG → anh_dap_an (như 4T); cũng phải qua kiem-hinh-a/b.
// Hình: <LV>/k5T-tg/hinh/<id>.png (k5T-tg-<X>-hinh.mjs); --ghi mới upload bucket kho-anh (khoá trong .env.local), chạy thử dùng URL giả.
// kiem-hinh-b = biên bản của MODEL KHÁC soi hình với đề: kho-rules/dai/clone/k5T-tg-kiem-hinh.json { model, luc, dat: [id…], khong_dat: {id: lý do} }.
// --ghi: giữ khoá <LV>/ghi.lock suốt lượt; từ chối trong khung 17–22 h VN (K22) trừ khi có --bat-chap (chỉ khi Thùy cho phép).
// ============================================================================
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'
import { randomUUID } from 'node:crypto'
import pg from 'pg'
import { xetGoi, bamNoiDung } from '../cong-ghi.mjs'
import { insertCauBatch } from '../../_kho_insert.mjs'
import { veSoDo } from '../so-do-doan-thang.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const docEnv = (f) => Object.fromEntries(readFileSync(join(root, f), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const env = docEnv('.env')
const args = process.argv.slice(2)
const GHI = args.includes('--ghi')
const chon = (args.find((x) => !x.startsWith('--')) ?? 'all').toUpperCase()
const LO = chon === 'ALL' ? ['A', 'B', 'C'] : [chon]
const LV = process.env.BK_LV ?? 'C:/Users/WBPC/bk-kho-lam-viec'
const DIR_HINH = join(LV, 'k5T-tg', 'hinh')
const TEP = (t) => join(root, 'kho-rules/dai/clone', t)
const MODEL = 'claude-opus-5-5'
const CHUYEN_DE = ['NDB03021', 'NDB03022', 'NDB03023', 'NDB03024', 'NDB03025', 'NDB03026', 'NDB03027', 'NDB03362', 'NDB03028', 'NDB03029', 'NDB03030', 'NDB03031', 'NDB03557']

// ── nạp lô + kiểm trước khi mở DB ──
const kh = existsSync(TEP('k5T-tg-kiem-hinh.json')) ? JSON.parse(readFileSync(TEP('k5T-tg-kiem-hinh.json'), 'utf8')) : null
const lo = [], dung = []
for (const x of LO) {
  const { kiemCau } = await import(pathToFileURL(join(root, `scripts/kho/clone/k5T-tg-${x}-kiem.mjs`)).href)
  for (const c of JSON.parse(readFileSync(TEP(`k5T-tg-${x}.json`), 'utf8'))) {
    lo.push({ ...c, lo: x })
    if (!CHUYEN_DE.includes(c.dang)) dung.push(`${c.id}: dạng ${c.dang} không thuộc chuyên đề NCH00664`)
    const l = kiemCau(c); if (l.length) dung.push(`${c.id}: ${l.join(' · ')}`)
    if (c.so_do) { try { veSoDo(c.so_do) } catch (e) { dung.push(`${c.id}: sơ đồ: ${e.message}`) } if (kh && !kh.dat?.includes(c.id)) dung.push(`${c.id}: sơ đồ chưa được model khác xác nhận`) }
    if (c.hinh) {
      if (!existsSync(join(DIR_HINH, `${c.id}.png`))) dung.push(`${c.id}: thiếu hình ${c.id}.png`)
      if (!kh) continue
      if (!kh.dat?.includes(c.id)) dung.push(`${c.id}: hình chưa được model khác xác nhận${kh.khong_dat?.[c.id] ? ' — ' + kh.khong_dat[c.id] : ''}`)
    }
  }
}
if (lo.some((c) => c.hinh || c.so_do)) { if (!kh) dung.push('thiếu biên bản soi hình của model khác (k5T-tg-kiem-hinh.json)'); else if (!kh.model || kh.model === MODEL) dung.push('biên bản soi hình phải do MODEL KHÁC lập') }
if (new Set(lo.map((c) => c.id)).size !== lo.length) dung.push('trùng id trong lô')
if (dung.length) { console.error('✘ KHÔNG chạy:\n  ' + dung.slice(0, 40).join('\n  ') + (dung.length > 40 ? `\n  … và ${dung.length - 40} dòng` : '')); process.exit(1) }
const gio = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', hour12: false }).format(new Date()))
if (GHI && gio >= 17 && gio < 22 && !args.includes('--bat-chap')) { console.error('✘ 17–22 h VN: không chạy lượt ghi (K22). Chạy sau 22 h, hoặc --bat-chap khi Thùy cho phép.'); process.exit(3) }
const khoa = join(LV, 'ghi.lock')
if (GHI) { try { writeFileSync(khoa, `k5T-tg ${new Date().toISOString()}\n`, { flag: 'wx' }) } catch { console.error('✘ có ghi.lock — một lượt ghi khác đang chạy (hoặc bỏ sót): ' + khoa); process.exit(2) } }

const db = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
let ma = 0
try {
  await db.connect()
  // ── hình: upload (chỉ khi --ghi) ──
  const url = new Map()
  const coHinh = lo.filter((c) => c.hinh)
  if (GHI && coHinh.length) {
    const { createClient } = await import('@supabase/supabase-js')
    const el = docEnv('.env.local')
    const sb = createClient(el.VITE_SUPABASE_URL, el.SUPABASE_SERVICE_ROLE, { auth: { persistSession: false, autoRefreshToken: false } })
    const thang = new Date().toISOString().slice(0, 7)
    for (const c of coHinh) {
      const p = `hinh_hoc/${thang}/T-${randomUUID()}.png`
      const { error } = await sb.storage.from('kho-anh').upload(p, readFileSync(join(DIR_HINH, `${c.id}.png`)), { contentType: 'image/png', upsert: false })
      if (error) throw new Error(`upload ${c.id}.png: ${error.message} (DB chưa đổi)`)
      url.set(c.id, sb.storage.from('kho-anh').getPublicUrl(p).data.publicUrl)
    }
    console.log(`✔ đã upload ${url.size} hình lên kho-anh`)
  } else for (const c of coHinh) url.set(c.id, `https://thu.rollback/k5T-tg/${c.id}.png`)
  const urlSd = new Map()
  for (const c of lo.filter((x) => x.so_do)) {
    if (!GHI) { urlSd.set(c.id, `https://thu.rollback/k5T-tg/so-do-${c.id}.svg`); continue }
    const { createClient } = await import('@supabase/supabase-js')
    const el = docEnv('.env.local')
    const sb = createClient(el.VITE_SUPABASE_URL, el.SUPABASE_SERVICE_ROLE, { auth: { persistSession: false, autoRefreshToken: false } })
    const p = `clone/${new Date().toISOString().slice(0, 7)}/${randomUUID()}_k5T-tg-${c.id}.svg`
    const { error } = await sb.storage.from('kho-anh').upload(p, Buffer.from(veSoDo(c.so_do)), { contentType: 'image/svg+xml', upsert: false })
    if (error) throw new Error(`upload sơ đồ ${c.id}: ${error.message} (DB chưa đổi)`)
    urlSd.set(c.id, sb.storage.from('kho-anh').getPublicUrl(p).data.publicUrl)
  }

  await db.query('begin')
  const qua = [], loai = []
  for (const c of lo) {
    const cau = { khoi: '5T', loai_cau: c.loai_cau, noi_dung: c.noi_dung, lua_chon: null, menh_de: null, dap_an: c.dap_an, loi_giai: c.loi_giai, anh_de: c.hinh ? url.get(c.id) : null, anh_dap_an: c.so_do ? urlSd.get(c.id) : null, ma_cum: null, nguon_giai: 'ai' }
    const veMay = !!(c.hinh || c.so_do)
    const goi = { ...cau, dang_chinh: 'cho', dang_bai: c.dang, ...(veMay ? { hinh_do_may_ve: true } : {}) }
    const bam = bamNoiDung(goi)
    const lk = `k5T-tg-${c.lo}-kiem`
    const mk = (tram, lan_chay, cach, ghi, them = {}) => ({ tram, lan_chay, cach, ket_qua: 'dat', ghi_chu: ghi, bam_noi_dung: bam, ...them })
    const kiem = [
      mk('kiem-doc', lk, 'code', `bài lẻ soạn bù dạng ${c.dang}: khuôn hai phần, bảng cấm tiểu học${c.hinh ? ', có "(như hình vẽ)"' : ''}`),
      mk('kiem-dang', lk, 'code', `dạng ${c.dang} do Thùy chỉ định 06/12 (chuyên đề NCH00664, §C11), mẫu ${c.mau}`),
      mk('kiem-dap-so', lk, 'code', 'bộ kiểm độc lập đọc lại đề từ chữ, giải lại bằng phân số BigInt, tính lại từng dòng Phần 2, khớp đáp án')]
    if (veMay) kiem.push(
      mk('kiem-hinh-a', c.hinh ? `k5T-tg-${c.lo}-hinh` : `k5T-tg-${c.lo}-kiem`, 'code', c.hinh ? 'dựng hình bằng toạ độ từ số liệu đề (tỉ lệ đoạn, song song, thẳng hàng, giao điểm ✔); nhãn hình chỉ là dữ kiện đề cho' : 'sơ đồ đoạn thẳng: số phần = tỉ số đề cho, nhãn tổng/hiệu = dữ kiện đề hoặc dòng tính trước, veSoDo dựng được'),
      mk('kiem-hinh-b', `soi-hinh-${kh.luc ?? '0612'}`, 'model_khac', c.hinh ? 'model khác soi từng hình với đề: đúng tên điểm, đúng nhãn, đúng phần tô, không lộ đáp số' : 'model khác soi sơ đồ với đề + lời giải: đúng số phần, đúng nhãn, không lộ đáp số', { model: kh.model }))
    const kq = xetGoi({ cau: goi, vet: { lam: { tram: 'giai', lan_chay: `k5T-tg-${c.lo}-sinh`, model: `${MODEL} (bộ sinh bằng code)` }, kiem } })
    if (!kq.duoc_ghi) { loai.push(`✘ cổng ${c.id}: ${kq.ly_do.join(' | ')}`); continue }
    qua.push({ c, cau, kq })
  }
  if (loai.length) throw new Error('cổng từ chối:\n  ' + loai.join('\n  '))
  const cauList = qua.map(({ c, cau }) => ({ ...cau, ...(c.hinh ? { anh_nguon: { nguon: 've_moi' } } : {}), nguon: 'le', giai_method: 'claude_code', ai_model: MODEL, dang_bai: c.dang, dang_bai_chot: true, ten_de_goc: `Soạn bù ${c.dang} · 5T tam giác–hình thang 06/12` }))
  const { maCauList, trung } = await insertCauBatch({ client: db, subject: 'dai', cauList })
  const laTrung = new Set(trung.map((t) => t.idx)), daGhi = []
  for (let i = 0; i < qua.length; i++) {
    const { c, kq } = qua[i]
    if (laTrung.has(i)) { console.log(`  ≈ trùng đề, bỏ qua: ${c.id} ↔ ${maCauList[i]}`); continue }
    await db.query(`update dai_cau_hoi set kiem_may = $2, kiem_may_at = now(), kiem_may_boi = 'claude_code', kiem_may_ghi = $3, da_duyet = true, duyet_nguon = 'ai', duyet_at = now() where ma_cau = $1`, [maCauList[i], kq.kiem_may, kq.kiem_may_ghi.slice(0, 1500)])
    daGhi.push({ id: c.id, ma_cau: maCauList[i], dang: c.dang, anh_de: c.hinh ? url.get(c.id) : null })
  }
  // đọc lại trong transaction: câu có đúng dạng, đã duyệt, đủ hình
  const { rows } = await db.query(`select g.dang_bai_id dang, count(*)::int n, count(*) filter (where c.anh_de is not null)::int co_hinh, count(*) filter (where c.da_duyet)::int duyet,
      count(*) filter (where c.kho_chuan)::int kho_chuan, count(*) filter (where c.kiem_may = 'khop')::int khop
    from dai_cau_hoi c join dai_bdm_gan_cau g on g.ma_cau = c.ma_cau where c.ma_cau = any($1) group by 1 order by 1`, [daGhi.map((x) => x.ma_cau)])
  console.log(GHI ? '■ GHI THẬT' : '□ CHẠY THỬ (sẽ ROLLBACK)', '· câu mới', daGhi.length, '/', lo.length)
  console.table(rows)
  await db.query(GHI ? 'commit' : 'rollback')
  if (GHI) { writeFileSync(TEP(`k5T-tg-da-ghi-${LO.join('')}.json`), JSON.stringify(daGhi, null, 1)); console.log(`✔ đã ghi · sổ mã câu → kho-rules/dai/clone/k5T-tg-da-ghi-${LO.join('')}.json`) }
} catch (e) { ma = 1; await db.query('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message) } finally { await db.end().catch(() => {}); if (GHI && existsSync(khoa)) unlinkSync(khoa) }
process.exit(ma)
