// ============================================================================
// k5-dt-chung-cao-ghi.mjs — GHI lô K5 "Diện tích các hình" (Thùy 01/12): hai dạng NDB03603 · NDB03604 đang trống.
//   node scripts/kho/clone/k5-dt-chung-cao-ghi.mjs [--ghi] [--bat-chap]
// Một transaction, mặc định CHẠY THỬ (ROLLBACK); --ghi mới ghi thật.
//   (1) mô tả nhận biết · lý thuyết · ví dụ của 2 dạng — CHỈ ô đang rỗng (coalesce(btrim(col),'')='' ngay trong UPDATE; spec-ban-do-toan §2.8)
//   (2) 60 câu bài lẻ (nguon='le', giai_method='claude_code'), dạng gán CHỈ ĐỊNH (dang_bai_chot), kèm hình đề vẽ bằng code (nhãn nguồn 've_moi')
//       mỗi câu qua: bộ kiểm độc lập k5-dt-chung-cao-kiem.mjs → cổng cong-ghi.xetGoi (kiem-doc · kiem-dang · kiem-dap-so · kiem-hinh-a · kiem-hinh-b)
//       → insertCauBatch (lọc trùng đề cả kho) → tự duyệt đường §C13/§C11 (da_duyet=true, duyet_nguon='ai').
// Hình: <LV>/k5-dt-chung-cao/hinh/<id>.png (k5-dt-chung-cao-hinh.mjs); --ghi mới upload bucket kho-anh (khoá trong .env.local), chạy thử dùng URL giả.
// kiem-hinh-b = biên bản của MODEL KHÁC soi hình với đề: kho-rules/dai/clone/k5-dt-chung-cao-kiem-hinh.json { model, dat: [id…], khong_dat: {id: lý do} }.
// --ghi: giữ khoá <LV>/ghi.lock suốt lượt; từ chối trong khung 17–22 h VN (K22) trừ khi có --bat-chap (chỉ khi Thùy cho phép).
// ============================================================================
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { randomUUID } from 'node:crypto'
import pg from 'pg'
import { xetGoi, bamNoiDung } from '../cong-ghi.mjs'
import { insertCauBatch } from '../../_kho_insert.mjs'
import { kiemCau } from './k5-dt-chung-cao-kiem.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const docEnv = (f) => Object.fromEntries(readFileSync(join(root, f), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const env = docEnv('.env')
const GHI = process.argv.includes('--ghi')
const LV = process.env.BK_LV ?? 'C:/Users/WBPC/bk-kho-lam-viec'
const DIR_HINH = join(LV, 'k5-dt-chung-cao', 'hinh')
const TEP = (t) => join(root, 'kho-rules/dai/clone', t)
const MODEL = 'claude-fable-5-2'

const lo = JSON.parse(readFileSync(TEP('k5-dt-chung-cao.json'), 'utf8'))
const lt = JSON.parse(readFileSync(TEP('k5-dt-chung-cao-ly-thuyet.json'), 'utf8'))
const kh = existsSync(TEP('k5-dt-chung-cao-kiem-hinh.json')) ? JSON.parse(readFileSync(TEP('k5-dt-chung-cao-kiem-hinh.json'), 'utf8')) : null

// ── kiểm trước khi mở DB ──
const dung = []
for (const c of lo) { const l = kiemCau(c); if (l.length) dung.push(`${c.id}: ${l.join(' · ')}`); if (!existsSync(join(DIR_HINH, `${c.id}.png`))) dung.push(`${c.id}: thiếu hình ${c.id}.png`) }
if (!kh) dung.push('thiếu biên bản soi hình của model khác (k5-dt-chung-cao-kiem-hinh.json)')
else { if (!kh.model || kh.model === MODEL) dung.push('biên bản soi hình phải do MODEL KHÁC lập'); for (const c of lo) if (!kh.dat?.includes(c.id)) dung.push(`${c.id}: hình chưa được model khác xác nhận${kh.khong_dat?.[c.id] ? ' — ' + kh.khong_dat[c.id] : ''}`) }
if (dung.length) { console.error('✘ KHÔNG chạy:\n  ' + dung.slice(0, 30).join('\n  ')); process.exit(1) }
const gio = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', hour12: false }).format(new Date()))
if (GHI && gio >= 17 && gio < 22 && !process.argv.includes('--bat-chap')) { console.error('✘ 17–22 h VN: không chạy lượt ghi (K22). Chạy sau 22 h, hoặc --bat-chap khi Thùy cho phép.'); process.exit(3) }
const khoa = join(LV, 'ghi.lock')
if (GHI) { try { writeFileSync(khoa, `k5-dt-chung-cao ${new Date().toISOString()}\n`, { flag: 'wx' }) } catch { console.error('✘ có ghi.lock — một lượt ghi khác đang chạy (hoặc bỏ sót): ' + khoa); process.exit(2) } }

const db = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
let ma = 0
try {
  await db.connect()
  // ── hình: upload (chỉ khi --ghi) ──
  const url = new Map()
  if (GHI) {
    const { createClient } = await import('@supabase/supabase-js')
    const el = docEnv('.env.local')
    const sb = createClient(el.VITE_SUPABASE_URL, el.SUPABASE_SERVICE_ROLE, { auth: { persistSession: false, autoRefreshToken: false } })
    const thang = new Date().toISOString().slice(0, 7)
    for (const c of lo) {
      const p = `hinh_hoc/${thang}/T-${randomUUID()}.png`
      const { error } = await sb.storage.from('kho-anh').upload(p, readFileSync(join(DIR_HINH, `${c.id}.png`)), { contentType: 'image/png', upsert: false })
      if (error) throw new Error(`upload ${c.id}.png: ${error.message} (DB chưa đổi)`)
      url.set(c.id, sb.storage.from('kho-anh').getPublicUrl(p).data.publicUrl)
    }
    console.log(`✔ đã upload ${url.size} hình lên kho-anh`)
  } else for (const c of lo) url.set(c.id, `https://thu.rollback/k5-dt-chung-cao/${c.id}.png`)

  await db.query('begin')
  // ── (1) mô tả · lý thuyết · ví dụ: chỉ ô rỗng ──
  for (const [dang, o] of Object.entries(lt)) for (const cot of ['mo_ta', 'ly_thuyet', 'vi_du']) {
    const r = await db.query(`update dai_bdm_dang_bai set ${cot} = $1 where id = $2 and coalesce(btrim(${cot}), '') = ''`, [o[cot], dang])
    console.log(`  ${dang}.${cot}: ${r.rowCount ? 'điền ô rỗng' : 'ĐÃ CÓ NỘI DUNG — giữ nguyên, không đè'}`)
  }
  // ── (2) câu ──
  const qua = [], loai = []
  for (const c of lo) {
    const cau = { khoi: '5', loai_cau: c.loai_cau, noi_dung: c.noi_dung, lua_chon: null, menh_de: null, dap_an: c.dap_an, loi_giai: c.loi_giai, anh_de: url.get(c.id), anh_dap_an: null, ma_cum: null, nguon_giai: 'ai' }
    const goi = { ...cau, dang_chinh: 'cho', dang_bai: c.dang, hinh_do_may_ve: true }
    const bam = bamNoiDung(goi)
    const mk = (tram, lan_chay, cach, ghi, them = {}) => ({ tram, lan_chay, cach, ket_qua: 'dat', ghi_chu: ghi, bam_noi_dung: bam, ...them })
    const kq = xetGoi({ cau: goi, vet: { lam: { tram: 'giai', lan_chay: 'k5-dt-chung-cao-sinh', model: `${MODEL} (bộ sinh bằng code)` }, kiem: [
      mk('kiem-doc', 'k5-dt-chung-cao-kiem', 'code', `bài lẻ soạn bù dạng ${c.dang}: khuôn hai phần, có "(như hình vẽ)", bảng cấm lớp 5`),
      mk('kiem-dang', 'k5-dt-chung-cao-kiem', 'code', `dạng ${c.dang} do Thùy chỉ định 01/12 (§C11), mẫu ${c.mau}`),
      mk('kiem-dap-so', 'k5-dt-chung-cao-kiem', 'code', 'bộ kiểm độc lập đọc lại đề từ chữ, giải lại bằng phân số BigInt theo quan hệ chung chiều cao, tính lại từng dòng Phần 2, khớp đáp án'),
      mk('kiem-hinh-a', 'k5-dt-chung-cao-hinh', 'code', 'dựng hình bằng toạ độ từ số liệu đề (tỉ lệ đáy, chiều cao, thẳng hàng ✔); nhãn hình chỉ là dữ kiện đề cho'),
      mk('kiem-hinh-b', `soi-hinh-${kh.luc ?? '0112'}`, 'model_khac', 'model khác soi từng hình với đề: đúng tên đỉnh, đúng nhãn, đúng phần tô, không lộ đáp số', { model: kh.model })] } })
    if (!kq.duoc_ghi) { loai.push(`✘ cổng ${c.id}: ${kq.ly_do.join(' | ')}`); continue }
    qua.push({ c, cau, kq })
  }
  if (loai.length) throw new Error('cổng từ chối:\n  ' + loai.join('\n  '))
  const cauList = qua.map(({ c, cau }) => ({ ...cau, anh_nguon: { nguon: 've_moi' }, nguon: 'le', giai_method: 'claude_code', ai_model: MODEL, dang_bai: c.dang, dang_bai_chot: true, ten_de_goc: `Soạn bù ${c.dang} · K5 diện tích 01/12` }))
  const { maCauList, trung } = await insertCauBatch({ client: db, subject: 'dai', cauList })
  const laTrung = new Set(trung.map((t) => t.idx)), dem = {}, daGhi = []
  for (let i = 0; i < qua.length; i++) {
    const { c, kq } = qua[i]
    if (laTrung.has(i)) { console.log(`  ≈ trùng đề, bỏ qua: ${c.id} ↔ ${maCauList[i]}`); continue }
    await db.query(`update dai_cau_hoi set kiem_may = $2, kiem_may_at = now(), kiem_may_boi = 'claude_code', kiem_may_ghi = $3, da_duyet = true, duyet_nguon = 'ai', duyet_at = now() where ma_cau = $1`, [maCauList[i], kq.kiem_may, kq.kiem_may_ghi.slice(0, 1500)])
    dem[c.dang] = (dem[c.dang] || 0) + 1; daGhi.push({ id: c.id, ma_cau: maCauList[i], dang: c.dang, anh_de: url.get(c.id) })
  }
  // đọc lại trong transaction: câu có đúng dạng, có hình, đã duyệt
  const { rows } = await db.query(`select g.dang_bai_id dang, g.nguon, count(*)::int n, count(*) filter (where c.anh_de is not null)::int co_hinh, count(*) filter (where c.da_duyet)::int duyet,
      count(*) filter (where c.kho_chuan)::int kho_chuan, (select count(*)::int from kho_hinh_nguon h where h.kho = 'dai' and h.ma_cau = any($1) and h.nguon = 've_moi') nhan_hinh
    from dai_cau_hoi c join dai_bdm_gan_cau g on g.ma_cau = c.ma_cau where c.ma_cau = any($1) group by 1, 2 order by 1`, [daGhi.map((x) => x.ma_cau)])
  console.log(GHI ? '■ GHI THẬT' : '□ CHẠY THỬ (sẽ ROLLBACK)', '· câu mới', daGhi.length)
  console.table(rows)
  await db.query(GHI ? 'commit' : 'rollback')
  if (GHI) { writeFileSync(TEP('k5-dt-chung-cao-da-ghi.json'), JSON.stringify(daGhi, null, 1)); console.log('✔ đã ghi · sổ mã câu → kho-rules/dai/clone/k5-dt-chung-cao-da-ghi.json') }
} catch (e) { ma = 1; await db.query('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message) } finally { await db.end().catch(() => {}); if (GHI && existsSync(khoa)) unlinkSync(khoa) }
process.exit(ma)
