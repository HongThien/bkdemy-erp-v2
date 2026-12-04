// ============================================================================
// k6-chia-du-3-ghi.mjs — K6 · "Tìm số tự nhiên nhỏ nhất chia a dư m, chia b dư n, chia c dư p" (nhóm NNB00933):
// 1 bài gốc (bảng lớp, 04/12) + 10 bài clone. Lời giải theo CÁCH TRÊN BẢNG: phần còn thiếu bằng nhau s → a+s ∈ BC → chọn → trừ s.
// Khác bảng đúng một chỗ: bảng liệt kê a ∈ {-2; 103; …}, ở đây a ∈ N nên chọn thẳng trên a+s.
//
//   node scripts/kho/clone/k6-chia-du-3-ghi.mjs         → chạy thử (ROLLBACK)
//   node scripts/kho/clone/k6-chia-du-3-ghi.mjs --ghi   → ghi thật
//   node scripts/kho/clone/k6-chia-du-3-ghi.mjs --in    → chỉ in đề + lời giải, không đụng DB
// ============================================================================
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import pg from 'pg'
import { xetGoi, bamNoiDung } from '../cong-ghi.mjs'
import { insertCauBatch } from '../../_kho_insert.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const GHI = process.argv.includes('--ghi')
const NHOM = 'NNB00933'
const CHU = { 3: 'ba', 4: 'bốn' }

// [số chữ số, [ba số chia], phần còn thiếu s] — dòng đầu là bài gốc trên bảng; số dư = số chia − s
const THAM_SO = [
  [3, [3, 5, 7], 2],
  [3, [4, 5, 7], 3],
  [3, [3, 4, 5], 2],
  [3, [5, 6, 7], 4],
  [3, [4, 7, 9], 3],
  [3, [6, 10, 15], 5],
  [3, [8, 10, 12], 3],
  [3, [5, 8, 12], 4],
  [3, [9, 10, 12], 7],
  [4, [8, 12, 15], 5],
  [4, [7, 9, 10], 6],
]

const gcd = (x, y) => (y ? gcd(y, x % y) : x)
const phanTich = (n) => {
  const f = []
  for (let p = 2, m = n; m > 1; p++) { let e = 0; while (m % p === 0) { m /= p; e++ } if (e) f.push(e > 1 ? `${p}^${e}` : `${p}`) }
  return f.join('.')
}

function soan([cs, B, s]) {
  const L = B.reduce((x, y) => (x * y) / gcd(x, y))
  const du = B.map((b) => b - s)
  if (du.some((r) => r <= 0)) throw new Error(`số dư không dương: ${B} s=${s}`)
  const lo = 10 ** (cs - 1)
  let k = 1; while (k * L - s < lo) k++
  const T = k * L, dap = T - s
  const ds = B.join(',')
  const liet = [0, ...Array.from({ length: Math.max(3, k + 1) }, (_, i) => (i + 1) * L)]
  const tap = `\\{${(k > 6 ? [0, L, 2 * L, '\\dots', (k - 1) * L, T, '\\dots'] : [...liet, '\\dots']).join(';')}\\}`
  const noi_dung = `Tìm số tự nhiên nhỏ nhất có ${CHU[cs]} chữ số, biết rằng số đó chia $${B[0]}$ dư $${du[0]}$, chia $${B[1]}$ dư $${du[1]}$ và chia $${B[2]}$ dư $${du[2]}$.`
  const buoc = [
    `Lấy từng số chia trừ đi số dư tương ứng: cả ba phép chia đều thiếu cùng $${s}$ đơn vị.`,
    `Cộng thêm $${s}$ vào số cần tìm $a$ thì được số chia hết cho cả ba số chia, tức là một bội chung của chúng.`,
    `Tính $\\text{BCNN}(${ds})$ rồi viết tập hợp các bội chung.`,
    `Chọn bội chung nhỏ nhất sao cho $a$ có đủ ${CHU[cs]} chữ số, sau đó trừ đi phần đã cộng thêm.`,
  ]
  const nhieuThuaSo = B.some((b) => phanTich(b) !== String(b))
  const trinhBay = [
    'Gọi số cần tìm là $a$ ($a\\in\\mathbb{N}$).',
    ...B.map((b, i) => `Vì $a$ chia $${b}$ dư $${du[i]}$ nên $a+${s}\\vdots ${b}$.`),
    `Suy ra $a+${s}\\in\\text{BC}(${ds})$.`,
    ...(nhieuThuaSo ? [`Ta có ${B.map((b) => (phanTich(b) === String(b) ? `$${b}=${b}$` : `$${b}=${phanTich(b)}$`)).join(', ')}.`] : []),
    `${nhieuThuaSo ? 'Suy ra' : 'Mà'} $\\text{BCNN}(${ds})=${nhieuThuaSo ? `${phanTich(L)}=` : ''}${L}$.`,
    `Suy ra $\\text{BC}(${ds})=\\text{B}(${L})=${tap}$`,
    `Do đó $a+${s}\\in${tap}$`,
    `Vì $a$ có ${CHU[cs]} chữ số nên $a\\ge ${lo}$, suy ra $a+${s}\\ge ${lo + s}$.`,
    `Mà $a$ nhỏ nhất nên $a+${s}=${T}$.`,
    `$a=${T}-${s}$`,
    `$a=${dap}$`,
    `Vậy số cần tìm là $${dap}$.`,
  ]
  const loi_giai = `**Phần 1. Hướng dẫn**\n\n**Mấu chốt:** cộng thêm cùng một số vào số cần tìm thì được số chia hết cho cả $${B[0]}$, $${B[1]}$ và $${B[2]}$.\n\n${buoc.map((x, i) => `**Bước ${i + 1}.** ${x}`).join('\n\n')}\n\n**Chú ý:** điều kiện ${CHU[cs]} chữ số là của $a$, không phải của $a+${s}$.\n\n**Phần 2. Trình bày**\n\n${trinhBay.join('\n\n')}`
  return { noi_dung, dap_an: String(dap), loi_giai }
}

// Bộ kiểm: CHỈ đọc chữ của đề + lời giải, tính lại bằng vét cạn (không dùng tham số lúc soạn)
function kiem(c) {
  const loi = []
  const d = c.noi_dung.match(/nhỏ nhất có (ba|bốn) chữ số.*?chia \$(\d+)\$ dư \$(\d+)\$, chia \$(\d+)\$ dư \$(\d+)\$ và chia \$(\d+)\$ dư \$(\d+)\$/)
  if (!d) return ['không đọc được đề']
  const so = d.slice(2).map(Number)
  const cap = [[so[0], so[1]], [so[2], so[3]], [so[4], so[5]]]
  if (cap.some(([b, r]) => r <= 0 || r >= b)) loi.push('số dư sai khoảng')
  const lo = 10 ** (d[1] === 'ba' ? 2 : 3)
  let dung = lo; while (dung < lo * 10 && !cap.every(([b, r]) => dung % b === r)) dung++
  if (String(dung) !== c.dap_an) loi.push(`đáp án ${c.dap_an} ≠ ${dung}`)
  const s = cap[0][0] - cap[0][1]
  if (cap.some(([b, r]) => b - r !== s)) loi.push('phần còn thiếu không bằng nhau')
  let L = cap[0][0]; while (cap.some(([b]) => L % b)) L++
  const m = c.loi_giai.match(/\\text\{BCNN\}\([\d,]+\)=([\d.^=]+)\$/)
  const ve = m?.[1].split('=') ?? []
  if (Number(ve.at(-1)) !== L) loi.push('sai BCNN')
  if (ve.length === 2 && ve[0].split('.').reduce((t, x) => { const [p, e] = x.split('^').map(Number); return t * p ** (e || 1) }, 1) !== L) loi.push('sai phân tích BCNN')
  for (const x of c.loi_giai.matchAll(/\$(\d+)=(\d[\d.^]*)\$/g))
    if (x[2].split('.').reduce((t, y) => { const [p, e] = y.split('^').map(Number); return t * p ** (e || 1) }, 1) !== +x[1]) loi.push('sai phân tích ' + x[1])
  const T = Number(c.loi_giai.match(new RegExp(`nhỏ nhất nên \\$a\\+${s}=(\\d+)\\$`))?.[1])
  if (T !== dung + s) loi.push('sai bội chung được chọn')
  for (const x of c.loi_giai.matchAll(/\\\{0;([^}]*)\\\}/g))
    if (x[1].split(';').filter((v) => /^\d+$/.test(v)).some((v) => +v % L)) loi.push('sai tập bội')
  if (!c.loi_giai.includes(`;${T};`)) loi.push('tập bội thiếu số được chọn')
  if (!c.loi_giai.endsWith(`Vậy số cần tìm là $${dung}$.`)) loi.push('sai câu kết')
  return loi
}

const cacCau = THAM_SO.map(soan)
for (const [i, c] of cacCau.entries()) {
  const l = kiem(c)
  if (l.length) throw new Error(`câu ${i}: ${l.join(' · ')}`)
  if (!kiem({ ...c, dap_an: String(+c.dap_an + 1) }).length) throw new Error(`câu ${i}: bộ kiểm không bắt được đáp án sai`)
}
if (new Set(cacCau.map((c) => c.noi_dung)).size !== cacCau.length) throw new Error('trùng đề trong lô')
console.log(`Bộ kiểm: ${cacCau.length}/${cacCau.length} câu đạt`)
for (const [i, c] of cacCau.entries()) console.log(`${i ? 'clone ' + i : 'gốc'}: ${c.noi_dung}  → ${c.dap_an}`)
if (process.argv.includes('--in')) { console.log('\n' + cacCau[0].loi_giai + '\n\n----\n' + cacCau[10].loi_giai); process.exit(0) }

const env = Object.fromEntries(readFileSync(join(root, '.env'), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const db = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await db.connect()
let ma = 0
try {
  await db.query('begin')
  const { rows: [nhom] } = await db.query(`select id, ten from dai_bdm_nhom where id = $1`, [NHOM])
  if (!nhom) throw new Error('không thấy nhóm ' + NHOM)
  let { rows: [dang] } = await db.query(`select id from dai_bdm_dang_bai where nhom_id = $1 and ten = $2`, [NHOM, nhom.ten])
  if (!dang) {
    ({ rows: [dang] } = await db.query(`insert into dai_bdm_dang_bai (nhom_id, ten, muc_do, bac_toi_thieu, kho) values ($1, $2, 5, 'S', 'dai') returning id`, [NHOM, nhom.ten]))
    console.log('Tạo dạng bài mới', dang.id, '—', nhom.ten)
  }

  const goi = cacCau.map((c, i) => {
    const cau = { khoi: '6', loai_cau: 'tra_loi_ngan', ...c, lua_chon: null, menh_de: null, anh_de: null, anh_dap_an: null, ma_cum: null, nguon_giai: 'ai' }
    const bam = bamNoiDung({ ...cau, dang_chinh: 'cho' })
    const mk = (tram, ghi) => ({ tram, lan_chay: 'k6-chia-du-3-kiem', cach: 'code', ket_qua: 'dat', ghi_chu: ghi, bam_noi_dung: bam })
    const kq = xetGoi({ cau: { ...cau, dang_chinh: 'cho' }, vet: { lam: { tram: 'giai', lan_chay: 'k6-chia-du-3-sinh', model: 'bộ sinh bằng code' }, kiem: [
      mk('kiem-doc', i ? 'clone từ bài gốc trên bảng: giữ khuôn đề, đổi số' : 'bài gốc chép từ ảnh bảng lớp'),
      mk('kiem-dang', `dạng ${dang.id} do người dùng chỉ định`),
      mk('kiem-dap-so', 'bộ kiểm đọc lại đề từ chữ, vét cạn, so đáp án, BCNN, tập bội và kết luận')] } })
    if (!kq.duoc_ghi) throw new Error(`cổng câu ${i}: ${kq.ly_do.join(' | ')}`)
    return { cau, kq }
  })

  const cauList = goi.map(({ cau }, i) => ({ ...cau, nguon: i ? 'clone' : 'le', giai_method: i ? 'clone_doi_so' : 'claude_code', ai_model: 'claude-code (bộ sinh bằng code)', dang_bai: dang.id, dang_bai_chot: true, ten_de_goc: i ? null : 'Bài mẫu trên bảng lớp (04/12)' }))
  const { maCauList, trung } = await insertCauBatch({ client: db, subject: 'dai', cauList })
  if (trung.length) throw new Error('trùng đề với kho: ' + JSON.stringify(trung))
  for (const [i, { kq }] of goi.entries()) {
    await db.query(`update dai_cau_hoi set parent_ma_cau = $2, clone_method = $3, kiem_may = $4, kiem_may_at = now(), kiem_may_boi = 'claude_code', kiem_may_ghi = $5, da_duyet = true, duyet_nguon = 'ai', duyet_at = now() where ma_cau = $1`,
      [maCauList[i], i ? maCauList[0] : null, i ? 'claude_code_batch' : null, kq.kiem_may, kq.kiem_may_ghi.slice(0, 1500)])
  }
  const { rows } = await db.query(`select c.ma_cau, c.nguon, c.da_duyet, c.kho_chuan, c.dap_an from dai_cau_hoi c join dai_bdm_gan_cau g using (ma_cau) where g.dang_bai_id = $1 and c.xoa_at is null order by 1`, [dang.id])
  console.table(rows)
  console.log(GHI ? '■ GHI THẬT' : '□ CHẠY THỬ (ROLLBACK)', '· số câu trong dạng:', rows.length)
  await db.query(GHI ? 'commit' : 'rollback')
} catch (e) { ma = 1; await db.query('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message) } finally { await db.end() }
process.exit(ma)
