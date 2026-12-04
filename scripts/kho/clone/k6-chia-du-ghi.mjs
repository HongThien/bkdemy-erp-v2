// ============================================================================
// k6-chia-du-ghi.mjs — K6 · "Tìm số tự nhiên nhỏ nhất chia a dư m và chia b dư n" (nhóm NNB00932):
// 1 bài gốc (bảng lớp, 04/12) + 10 bài clone. Lời giải theo CÁCH TRÊN BẢNG: BCNN → a = BCNN.k + q → liệt kê q → chọn k.
// Nhóm chưa có dạng bài ⇒ tạo MỘT dạng bài cùng tên nhóm rồi gắn câu vào.
//
//   node scripts/kho/clone/k6-chia-du-ghi.mjs            → chạy thử (ROLLBACK)
//   node scripts/kho/clone/k6-chia-du-ghi.mjs --ghi      → ghi thật
//   node scripts/kho/clone/k6-chia-du-ghi.mjs --in       → chỉ in đề + lời giải, không đụng DB
// ============================================================================
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import pg from 'pg'
import { xetGoi, bamNoiDung } from '../cong-ghi.mjs'
import { insertCauBatch } from '../../_kho_insert.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const GHI = process.argv.includes('--ghi')
const NHOM = 'NNB00932'
const CHU = { 3: 'ba', 4: 'bốn' }

// [kiểu, số chữ số, số chia a, dư m, số chia b, dư n] — dòng đầu là bài gốc trên bảng
const THAM_SO = [
  ['nhỏ', 3, 8, 7, 13, 3],
  ['nhỏ', 3, 7, 3, 11, 5],
  ['nhỏ', 3, 9, 4, 11, 3],
  ['nhỏ', 3, 8, 5, 11, 2],
  ['nhỏ', 3, 7, 5, 12, 1],
  ['nhỏ', 3, 9, 7, 13, 4],
  ['nhỏ', 3, 6, 1, 11, 7],
  ['nhỏ', 4, 8, 3, 15, 7],
  ['lớn', 3, 7, 4, 13, 6],
  ['lớn', 3, 11, 8, 12, 5],
  ['lớn', 3, 9, 2, 14, 11],
]

const gcd = (x, y) => (y ? gcd(y, x % y) : x)
const tap = (s) => `\\{${s.join(';')}\\}`

function soan([kieu, cs, a, m, b, n]) {
  const L = (a * b) / gcd(a, b)
  const day = (d, r) => Array.from({ length: L }, (_, i) => i).filter((i) => i % d === r)
  const A = day(a, m), B = day(b, n)
  const chung = A.filter((x) => B.includes(x))
  if (chung.length !== 1) throw new Error(`tham số ${a},${m},${b},${n}: số dư q không duy nhất`)
  const q = chung[0], lo = 10 ** (cs - 1), hi = 10 ** cs - 1
  const gt = (k) => L * k + q
  const dongK = []
  let k, dap
  if (kieu === 'nhỏ') {
    k = 0; while (gt(k) < lo) k++
    dap = gt(k)
    dongK.push('Để $a$ nhỏ nhất thì $k$ nhỏ nhất.')
    if (k <= 3) for (let i = 0; i < k; i++) dongK.push(`Với $k=${i}$ thì $a=${gt(i)}$ (loại).`)
    else dongK.push(`Với $k\\le ${k - 1}$ thì $a\\le ${gt(k - 1)}$ (loại).`)
    dongK.push(`Với $k=${k}$ thì $a=${dap}$ (thỏa mãn).`)
  } else {
    k = 0; while (gt(k + 1) <= hi) k++
    dap = gt(k)
    dongK.push('Để $a$ lớn nhất thì $k$ lớn nhất.', `Với $k\\ge ${k + 1}$ thì $a\\ge ${gt(k + 1)}$ (loại).`, `Với $k=${k}$ thì $a=${dap}$ (thỏa mãn).`)
  }
  const noi_dung = `Tìm số tự nhiên ${kieu} nhất có ${CHU[cs]} chữ số, biết rằng số đó chia $${a}$ dư $${m}$ và chia $${b}$ dư $${n}$.`
  const buoc = [
    `Tính $\\text{BCNN}(${a},${b})$, gọi $q$ là số dư khi chia số cần tìm $a$ cho bội chung nhỏ nhất đó, rồi viết $a$ theo $k$ và $q$.`,
    `Số hạng chứa $k$ chia hết cho $${a}$ nên $q$ chia $${a}$ cũng dư $${m}$: liệt kê các giá trị $q$ có thể.`,
    `Làm tương tự với số chia $${b}$, rồi chọn giá trị $q$ có mặt trong cả hai tập hợp.`,
    kieu === 'nhỏ'
      ? `Cho $k$ nhận các giá trị từ nhỏ đến lớn, lấy số đầu tiên có đủ ${CHU[cs]} chữ số.`
      : `Tìm $k$ lớn nhất sao cho số tìm được vẫn chỉ có ${CHU[cs]} chữ số.`,
  ]
  const trinhBay = [
    'Gọi số cần tìm là $a$ ($a\\in\\mathbb{N}$).',
    `Ta có $\\text{BCNN}(${a},${b})=${L}$.`,
    `Coi $a$ chia $${L}$ dư $q$.`,
    `Suy ra $a=${L}k+q$ với $k\\in\\mathbb{N}$, $0\\le q\\le ${L - 1}$.`,
    `Vì $a$ chia $${a}$ dư $${m}$ mà $${L}k\\vdots ${a}$`,
    `nên $q$ chia $${a}$ dư $${m}$.`,
    `Suy ra $q\\in${tap(A)}$.`,
    `Vì $a$ chia $${b}$ dư $${n}$ mà $${L}k\\vdots ${b}$`,
    `nên $q$ chia $${b}$ dư $${n}$.`,
    `Suy ra $q\\in${tap(B)}$.`,
    `Do đó $q=${q}$.`,
    `Suy ra $a=${L}k+${q}$.`,
    ...dongK,
    `Vậy số cần tìm là $${dap}$.`,
  ]
  const loi_giai = `**Phần 1. Hướng dẫn**\n\n**Mấu chốt:** đưa số cần tìm về dạng bội của $\\text{BCNN}(${a},${b})$ cộng với một số dư $q$ rồi đi tìm $q$.\n\n${buoc.map((x, i) => `**Bước ${i + 1}.** ${x}`).join('\n\n')}\n\n**Chú ý:** số dư $q$ phải nhỏ hơn số chia $${L}$; số tìm được phải có đúng ${CHU[cs]} chữ số.\n\n**Phần 2. Trình bày**\n\n${trinhBay.join('\n\n')}`
  return { noi_dung, dap_an: String(dap), loi_giai }
}

// Bộ kiểm: CHỈ đọc chữ của đề + lời giải, tính lại bằng vét cạn (không dùng tham số lúc soạn)
function kiem(c) {
  const loi = []
  const d = c.noi_dung.match(/(nhỏ|lớn) nhất có (ba|bốn) chữ số.*?chia \$(\d+)\$ dư \$(\d+)\$ và chia \$(\d+)\$ dư \$(\d+)\$/)
  if (!d) return ['không đọc được đề']
  const [, kieu, chu] = d
  const [a, m, b, n] = d.slice(3, 7).map(Number)
  if (m >= a || n >= b) loi.push('số dư không nhỏ hơn số chia')
  const cs = chu === 'ba' ? 3 : 4
  const hop = []
  for (let x = 10 ** (cs - 1); x < 10 ** cs; x++) if (x % a === m && x % b === n) hop.push(x)
  const dung = kieu === 'nhỏ' ? hop[0] : hop[hop.length - 1]
  if (String(dung) !== c.dap_an) loi.push(`đáp án ${c.dap_an} ≠ ${dung}`)
  let L = a; while (L % b) L += a
  if (!c.loi_giai.includes(`\\text{BCNN}(${a},${b})=${L}$`)) loi.push('sai BCNN')
  const cac = [...c.loi_giai.matchAll(/q\\in\\\{([\d;]+)\\\}/g)].map((x) => x[1])
  const can = [[a, m], [b, n]].map(([s, r]) => Array.from({ length: L }, (_, i) => i).filter((i) => i % s === r).join(';'))
  if (cac.length !== 2 || cac[0] !== can[0] || cac[1] !== can[1]) loi.push('sai tập giá trị của q')
  const q = Number(c.loi_giai.match(/Do đó \$q=(\d+)\$/)?.[1])
  if (!(q >= 0 && q < L && q % a === m && q % b === n)) loi.push('sai q')
  for (const x of c.loi_giai.matchAll(/Với \$k=(\d+)\$ thì \$a=(\d+)\$ \((loại|thỏa mãn)\)/g)) {
    const [, k, v, kl] = x
    if (L * +k + q !== +v) loi.push(`sai giá trị tại k=${k}`)
    if ((kl === 'thỏa mãn') !== (+v === dung)) loi.push(`sai kết luận tại k=${k}`)
  }
  if (!c.loi_giai.endsWith(`Vậy số cần tìm là $${dung}$.`)) loi.push('sai câu kết')
  return loi
}

const cacCau = THAM_SO.map(soan)
for (const [i, c] of cacCau.entries()) {
  const l = kiem(c)
  if (l.length) throw new Error(`câu ${i}: ${l.join(' · ')}`)
  // tự thử: cố tình sai đáp án thì bộ kiểm phải bắt được
  if (!kiem({ ...c, dap_an: String(+c.dap_an + 1) }).length) throw new Error(`câu ${i}: bộ kiểm không bắt được đáp án sai`)
}
console.log(`Bộ kiểm: ${cacCau.length}/${cacCau.length} câu đạt`)
for (const [i, c] of cacCau.entries()) console.log(`${i ? 'clone ' + i : 'gốc'}: ${c.noi_dung}  → ${c.dap_an}`)
if (process.argv.includes('--in')) { console.log('\n' + cacCau[0].loi_giai + '\n\n----\n' + cacCau[8].loi_giai); process.exit(0) }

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
    ({ rows: [dang] } = await db.query(`insert into dai_bdm_dang_bai (nhom_id, ten, muc_do, bac_toi_thieu, kho) values ($1, $2, 4, 'A', 'dai') returning id`, [NHOM, nhom.ten]))
    console.log('Tạo dạng bài mới', dang.id, '—', nhom.ten)
  }

  const goi = cacCau.map((c, i) => {
    const cau = { khoi: '6', loai_cau: 'tra_loi_ngan', ...c, lua_chon: null, menh_de: null, anh_de: null, anh_dap_an: null, ma_cum: null, nguon_giai: 'ai' }
    const bam = bamNoiDung({ ...cau, dang_chinh: 'cho' })
    const mk = (tram, ghi) => ({ tram, lan_chay: 'k6-chia-du-kiem', cach: 'code', ket_qua: 'dat', ghi_chu: ghi, bam_noi_dung: bam })
    const kq = xetGoi({ cau: { ...cau, dang_chinh: 'cho' }, vet: { lam: { tram: 'giai', lan_chay: 'k6-chia-du-sinh', model: 'bộ sinh bằng code' }, kiem: [
      mk('kiem-doc', i ? 'clone từ bài gốc trên bảng: giữ khuôn đề, đổi số' : 'bài gốc chép từ ảnh bảng lớp, bản "nhỏ nhất"'),
      mk('kiem-dang', `dạng ${dang.id} do người dùng chỉ định`),
      mk('kiem-dap-so', 'bộ kiểm đọc lại đề từ chữ, vét cạn mọi số, so đáp án, tập q và kết luận')] } })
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
  const { rows } = await db.query(`select c.ma_cau, c.nguon, c.da_duyet, c.dap_an, g.dang_bai_id from dai_cau_hoi c join dai_bdm_gan_cau g using (ma_cau) where g.dang_bai_id = $1 and c.xoa_at is null order by 1`, [dang.id])
  console.table(rows)
  console.log(GHI ? '■ GHI THẬT' : '□ CHẠY THỬ (ROLLBACK)', '· số câu trong dạng:', rows.length)
  await db.query(GHI ? 'commit' : 'rollback')
} catch (e) { ma = 1; await db.query('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message) } finally { await db.end() }
process.exit(ma)
