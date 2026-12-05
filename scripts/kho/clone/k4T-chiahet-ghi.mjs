// ============================================================================
// k4T-chiahet-ghi.mjs — GHI lô 4T «Dấu hiệu chia hết» (NCH00512) + «Phép chia có dư» (NCH00513) (k4T-chiahet-sinh.mjs, 15 dạng) vào kho Đại QUA CỔNG GHI (cong-ghi.mjs).
// (chép từ k4T-chiahet-ghi.mjs.) Thùy 05/12: "Có, làm tiếp" — clone đủ 30 câu / dạng cho 2 chuyên đề này.
//
//   node scripts/kho/clone/k4T-chiahet-ghi.mjs <lo.json> --mu <mu.json> [--ghi]
//
//   lo.json = lô máy sinh (mỗi câu có `id`) · mu.json = [{ id, dap_an }] bản giải MÙ của model khác (không thấy đáp số máy); lệch ⇒ KHÔNG ghi.
// Câu vào DẠNG CHỜ của khối (T14T000000, nguon='clone'), MỌI câu đều ghi `dai_bdm_gan_cau` nguon 'ai' cho chính nó ⇒ trigger
// `_bdm_tu_duyet_sau_gan` tự duyệt (spec-giai-bai §C6/§C13: đủ đáp án + kiem_may khác 'nghi' + bộ kiểm độc lập + nhân chứng thứ hai).
// Câu có gốc (parent): kiểm gốc còn trong kho, đã gán ĐÚNG dạng lô ghi, không có hình đề.
// Biên bản: kiem-doc (code: khuôn đề/lời giải) · kiem-dap-so (code: k4T-chiahet-kiem vét cạn từ chữ của đề + bản giải mù khớp).
// Chống nhân đôi: ten_de_goc = "Clone 4T CHD c1 · <mẫu> #<id>". Không --ghi: chèn trong transaction rồi ROLLBACK.
// ============================================================================
import { readFileSync } from 'node:fs'
import pg from 'pg'
import { xetGoi, bamNoiDung } from '../cong-ghi.mjs'
import { insertCauBatch } from '../../_kho_insert.mjs'
import { kiemCau } from './k4T-chiahet-kiem.mjs'

const GHI = process.argv.includes('--ghi')
const a = process.argv.slice(2), lay = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null }
const loTep = a[0], muTep = lay('--mu')
if (!loTep || !muTep) { console.error('Dùng: node scripts/kho/clone/k4T-chiahet-ghi.mjs <lo.json> --mu <mu.json> [--ghi]'); process.exit(2) }

const KHOI_CHO = 'T14T000000', TIEN_TO = 'Clone 4T CHD c1'
const MODEL_LAM = 'claude-opus-5-5 (máy sinh theo mẫu k4T-chiahet-sinh.mjs)', LAN_LAM = 'chd-c1-sinh', LAN_CODE = 'chd-c1-kiem-code'
const lo = JSON.parse(readFileSync(loTep, 'utf8'))
const mu = new Map(JSON.parse(readFileSync(muTep, 'utf8')).map((x) => [x.id, x.dap_an]))

const docEnv = (f) => Object.fromEntries(readFileSync(new URL(f, import.meta.url), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const env = docEnv('../../../.env')
const chuan = (s) => String(s).replace(/\$|\s|\\,/g, '').toLowerCase()
const so = (s) => (String(s).match(/\d+/g) || []).join(',')
// Khớp bản giải mù: trùng nguyên văn (bỏ $ và dấu cách, không phân biệt hoa thường). Đáp án SỐ (bắt đầu bằng $) cho lệch cách ghi cùng
// dãy số ("$10$" ↔ "$10$ số" · "$a=7$" ↔ "$7$"). Đáp án CHỮ (Có/Không/Đúng/Sai, chữ cái, màu, "Chia hết cho …") phải trùng nguyên văn.
// Mù ghi KHÔNG CÓ / MƠ HỒ ⇒ lệch.
function khopMu(m, c) {
  if (chuan(m) === chuan(c.dap_an)) return true
  if (c.mau === 'sao-6') {                                // mù ghi chữ số điền vào *, máy ghi cả số: so chữ số ở đúng vị trí dấu *
    const k = c.noi_dung.match(/\\overline\{([\d*]+)\}/), d = chuan(m)
    return !!k && /^\d$/.test(d) && String(c.dap_an).replace(/\$/g, '')[k[1].indexOf('*')] === d
  }
  if (/không có|mơ hồ/i.test(m) || !String(c.dap_an).trim().startsWith('$')) return false
  return so(m) !== '' && so(m) === so(c.dap_an)
}

const tuChoi = [], giu = []
const db = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } }); await db.connect()
try {
  const { rows: goc } = await db.query(`select g.ma_cau, g.anh_de, gc.dang_bai_id from dai_cau_hoi g left join dai_bdm_gan_cau gc on gc.ma_cau = g.ma_cau where g.ma_cau = any($1) and g.xoa_at is null`, [[...new Set(lo.map((c) => c.parent).filter(Boolean))]])
  const gocMap = new Map(goc.map((g) => [g.ma_cau, g]))
  const { rows: daCo } = await db.query(`select ten_de_goc from dai_cau_hoi where ten_de_goc like $1 and xoa_at is null`, [`${TIEN_TO} · %`])
  const daCoSet = new Set(daCo.map((r) => r.ten_de_goc))

  for (const c of lo) {
    const ten = `${TIEN_TO} · ${c.mau} #${c.id}`, ly = []
    if (daCoSet.has(ten)) continue
    const loiKiem = kiemCau(c); if (loiKiem.length) ly.push(`bộ kiểm: ${loiKiem.join(' | ')}`)
    if (!mu.has(c.id)) ly.push('thiếu bản giải mù')
    else if (!khopMu(mu.get(c.id), c)) ly.push(`bản giải mù lệch: mù=${mu.get(c.id)} · máy=${c.dap_an}`)
    if (c.parent) {
      const g = gocMap.get(c.parent)
      if (!g) ly.push(`câu gốc ${c.parent} không còn trong kho`)
      else if (g.dang_bai_id !== c.dang) ly.push(`câu gốc ${c.parent} chưa gán đúng dạng ${c.dang} (đang: ${g.dang_bai_id ?? 'chưa gán'})`)
      else if (g.anh_de) ly.push('câu gốc có hình đề — không clone đổi số')
    }
    if (ly.length) { tuChoi.push({ c, ly_do: ly }); continue }
    giu.push({ c, ten })
  }

  const qua = []
  for (const { c, ten } of giu) {
    const cau = { dang_chinh: KHOI_CHO, loai_cau: c.loai_cau, noi_dung: c.noi_dung, lua_chon: null, menh_de: null, dap_an: c.dap_an, loi_giai: c.loi_giai,
      anh_de: null, anh_dap_an: null, ma_cum: null, nguon_giai: 'ai', hinh_do_may_ve: false }
    const bam = bamNoiDung(cau), kiem = []
    const bb = (tram, cach, kq, lan) => kiem.push({ tram, lan_chay: lan, cach, ket_qua: kq.ket_qua, ghi_chu: kq.ghi_chu, bam_noi_dung: bam })
    bb('kiem-doc', 'code', { ket_qua: 'dat', ghi_chu: `câu clone dựng từ mẫu ${c.mau}${c.parent ? ` (gốc ${c.parent})` : ' (dạng chưa có câu gốc — soạn theo tên dạng)'}; khuôn đề/lời giải 2 phần đạt` }, LAN_CODE)
    bb('kiem-dap-so', 'code', { ket_qua: 'dat', ghi_chu: 'bộ kiểm vét cạn từ chữ của đề ra đúng một đáp số trùng đáp án + mọi phép tính trong lời giải đúng + bản giải mù (model khác) khớp' }, LAN_CODE)
    const kq = xetGoi({ cau, vet: { lam: { tram: 'giai', lan_chay: LAN_LAM, model: MODEL_LAM }, kiem } })
    if (!kq.duoc_ghi) { tuChoi.push({ c, ly_do: kq.ly_do }); continue }
    qua.push({ c, ten, cau, kq })
  }

  await db.query('begin')
  const dem = {}; let trung = 0
  const moi = []
  if (qua.length) {
    const cauList = qua.map(({ ten, cau }) => ({ ...cau, nguon: 'clone', giai_method: 'claude_code', ai_model: 'claude-opus-5-5', ten_de_goc: ten }))
    const { maCauList, trung: tr } = await insertCauBatch({ client: db, subject: 'dai', cauList })
    const laTrung = new Set(tr.map((t) => t.idx)); trung = laTrung.size
    for (const t of tr) console.log(`  ≈ trùng đề: #${qua[t.idx].c.id} ${qua[t.idx].c.mau} ↔ ${t.ma_cau_cu ?? 'câu khác trong lô'}`)
    for (let i = 0; i < qua.length; i++) {
      if (laTrung.has(i)) continue
      const { c, kq } = qua[i], ma = maCauList[i]
      await db.query(`update dai_cau_hoi set parent_ma_cau = $2, clone_method = 'may_sinh_theo_mau', kiem_may = $3, kiem_may_at = now(), kiem_may_boi = 'claude_code', kiem_may_ghi = $4 where ma_cau = $1`,
        [ma, c.parent ?? null, kq.kiem_may, kq.kiem_may_ghi.slice(0, 1500)])
      await db.query(`insert into dai_bdm_gan_cau (ma_cau, dang_bai_id, nguon) values ($1, $2, 'ai')`, [ma, c.dang])
      dem[c.dang] = (dem[c.dang] || 0) + 1; moi.push(ma)
    }
  }
  const { rows: [d] } = await db.query(`select count(*)::int n, count(*) filter (where da_duyet)::int duyet, count(*) filter (where kho_chuan)::int chuan from dai_cau_hoi where ma_cau = any($1)`, [moi])
  const tong = Object.values(dem).reduce((s, x) => s + x, 0)
  console.log(GHI ? '■ GHI THẬT' : '□ CHẠY THỬ (sẽ ROLLBACK)', `· lô ${lo.length} · qua cổng ${qua.length} · chèn mới ${tong} (tự duyệt ${d.duyet} · kho chuẩn ${d.chuan}) · trùng đề ${trung} · đã có từ trước ${daCoSet.size} · cổng từ chối ${tuChoi.length}`)
  console.table(dem)
  for (const t of tuChoi.slice(0, 40)) console.log(`  ✘ #${t.c.id} ${t.c.mau}: ${t.ly_do.join(' | ').slice(0, 300)}`)
  await db.query(GHI ? 'commit' : 'rollback')
} catch (e) { await db.query('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message); process.exitCode = 1 } finally { await db.end() }
