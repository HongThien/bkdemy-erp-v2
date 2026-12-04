// ============================================================================
// k6-chia-du-ly-thuyet.mjs — viết lại lý thuyết + ví dụ nhóm NNB00932 / dạng NDB04104 theo CÁCH TRÊN BẢNG (04/12).
// Lý thuyết (không chứa ví dụ) ghi vào nhóm VÀ dạng · ví dụ ghi ở ô ví dụ của dạng. Bản cũ lưu vào _luu-tru/du-lieu/.
//
//   node scripts/kho/clone/k6-chia-du-ly-thuyet.mjs         → chạy thử (ROLLBACK)
//   node scripts/kho/clone/k6-chia-du-ly-thuyet.mjs --ghi   → ghi thật
// ============================================================================
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import pg from 'pg'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const GHI = process.argv.includes('--ghi')
const NHOM = 'NNB00932', DANG = 'NDB04104'
const R = String.raw

const LY_THUYET = [
  '##TC',
  R`**Số dư.** Số tự nhiên $a$ chia cho $b$ dư $m$ nghĩa là $a=b.p+m$ với $p\in\mathbb{N}$, $0\le m<b$.`,
  R`**Đưa về bội chung nhỏ nhất.** Cần tìm $a$ chia $b$ dư $m$ và chia $c$ dư $n$.`,
  R`Đặt $L=\text{BCNN}(b,c)$ và coi $a$ chia $L$ dư $q$.`,
  R`Khi đó $a=L.k+q$ với $k\in\mathbb{N}$, $0\le q\le L-1$.`,
  R`**Số dư $q$.** Vì $L.k\vdots b$ nên $a$ và $q$ chia cho $b$ có cùng số dư.`,
  R`Tương tự, vì $L.k\vdots c$ nên $a$ và $q$ chia cho $c$ có cùng số dư.`,
  R`Do đó $q$ chia $b$ dư $m$ và chia $c$ dư $n$.`,
  '',
  '##PP',
  R`Gọi số cần tìm là $a$, tính $L=\text{BCNN}(b,c)$.`,
  R`Coi $a$ chia $L$ dư $q$, viết $a=L.k+q$ với $k\in\mathbb{N}$, $0\le q\le L-1$.`,
  R`Vì $q$ chia $b$ dư $m$ nên liệt kê tập các giá trị của $q$ (từ $m$, mỗi lần cộng thêm $b$).`,
  R`Vì $q$ chia $c$ dư $n$ nên liệt kê tập các giá trị của $q$ (từ $n$, mỗi lần cộng thêm $c$).`,
  R`Lấy giá trị $q$ có mặt trong cả hai tập, viết lại $a=L.k+q$.`,
  R`Số nhỏ nhất thì lấy $k$ nhỏ nhất thỏa mãn đề; số lớn nhất trong một giới hạn thì lấy $k$ lớn nhất thỏa mãn đề.`,
  R`Kết luận số cần tìm.`,
  '',
  '##CY',
  R`Số dư $q$ luôn nhỏ hơn $L$, không liệt kê quá $L-1$.`,
  R`Điều kiện về số chữ số chỉ dùng khi chọn $k$: giá trị chưa đủ hoặc vượt số chữ số thì loại.`,
  R`Nếu hai tập giá trị của $q$ không có số chung thì không có số nào thỏa mãn.`,
  R`Nên thử lại bằng cách chia số tìm được cho $b$ và cho $c$.`,
].join('\n')

// [đề, số chia b, dư m, số chia c, dư n, các dòng cuối chọn k, đáp số]
const VD = [
  {
    b: 5, m: 2, c: 7, n: 3, kieu: 'nhỏ', lo: 0, hi: 1000, dap: 17,
    de: R`Tìm số tự nhiên nhỏ nhất, biết số đó chia cho $5$ dư $2$ và chia cho $7$ dư $3$.`,
    chonK: [R`Để $a$ nhỏ nhất thì $k$ nhỏ nhất.`, R`Với $k=0$ thì $a=17$ (thỏa mãn).`],
  },
  {
    b: 6, m: 4, c: 10, n: 8, kieu: 'lớn', lo: 100, hi: 999, dap: 988,
    de: R`Tìm số tự nhiên lớn nhất có ba chữ số, biết số đó chia cho $6$ dư $4$ và chia cho $10$ dư $8$.`,
    chonK: [R`Để $a$ lớn nhất thì $k$ lớn nhất.`, R`Với $k\ge 33$ thì $a\ge 1018$ (loại).`, R`Với $k=32$ thì $a=988$ (thỏa mãn).`],
  },
]

const gcd = (x, y) => (y ? gcd(y, x % y) : x)
function soanVD({ b, m, c, n, kieu, lo, hi, dap, de, chonK }) {
  const L = (b * c) / gcd(b, c)
  const day = (d, r) => Array.from({ length: L }, (_, i) => i).filter((i) => i % d === r)
  const B = day(b, m), C = day(c, n), chung = B.filter((x) => C.includes(x))
  const hop = []
  for (let x = lo; x <= hi; x++) if (x % b === m && x % c === n) hop.push(x)
  const dung = kieu === 'nhỏ' ? hop[0] : hop[hop.length - 1]
  if (chung.length !== 1 || dung !== dap) throw new Error(`ví dụ ${b},${c}: đáp số ${dap} ≠ ${dung}`)
  for (const dong of chonK) {
    const x = dong.match(/k(?:=|\\ge )\s*(\d+)\$ thì \$a(?:=|\\ge )\s*(\d+)\$/)
    if (x && L * +x[1] + chung[0] !== +x[2]) throw new Error('sai giá trị a theo k: ' + dong)
  }
  const q = chung[0], tap = (s) => R`\{` + s.join(';') + R`\}`
  return ['##VD', de, '**Hướng dẫn giải:**',
    R`Gọi số cần tìm là $a$ ($a\in\mathbb{N}$).`,
    R`Ta có $\text{BCNN}(${b},${c})=${L}$.`,
    R`Coi $a$ chia $${L}$ dư $q$.`,
    R`Suy ra $a=${L}k+q$ với $k\in\mathbb{N}$, $0\le q\le ${L - 1}$.`,
    R`Vì $a$ chia $${b}$ dư $${m}$ mà $${L}k\vdots ${b}$`,
    R`nên $q$ chia $${b}$ dư $${m}$.`,
    R`Suy ra $q\in${tap(B)}$.`,
    R`Vì $a$ chia $${c}$ dư $${n}$ mà $${L}k\vdots ${c}$`,
    R`nên $q$ chia $${c}$ dư $${n}$.`,
    R`Suy ra $q\in${tap(C)}$.`,
    R`Do đó $q=${q}$.`,
    R`Suy ra $a=${L}k+${q}$.`,
    ...chonK,
    R`Vậy số cần tìm là $${dap}$.`,
  ].join('\n')
}
const VI_DU = VD.map(soanVD).join('\n\n')

// luật spec-ban-do-toan §8.2: mọi đoạn mở bằng thẻ
for (const [ten, s] of [['lý thuyết', LY_THUYET], ['ví dụ', VI_DU]])
  for (const doan of s.split('\n\n')) if (!/^##(ĐN|ĐL|TC|CY|PP|VD)\n/.test(doan)) throw new Error(`${ten}: đoạn thiếu thẻ: ${doan.slice(0, 60)}`)

console.log(LY_THUYET + '\n\n' + VI_DU + '\n')

const env = Object.fromEntries(readFileSync(join(root, '.env'), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const db = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await db.connect()
let ma = 0
try {
  await db.query('begin')
  const { rows: [nhom] } = await db.query(`select ly_thuyet from dai_bdm_nhom where id = $1 for update`, [NHOM])
  const { rows: [dang] } = await db.query(`select ly_thuyet, vi_du from dai_bdm_dang_bai where id = $1 and nhom_id = $2 for update`, [DANG, NHOM])
  if (!nhom || !dang) throw new Error('không thấy nhóm / dạng')
  if (GHI && nhom.ly_thuyet !== LY_THUYET)
    writeFileSync(join(root, '_luu-tru/du-lieu/k6-nnb00932-ly-thuyet-cu-04-12.md'),
      `# Bản cũ trước khi viết lại 04/12\n\n## ${NHOM}.ly_thuyet\n\n${nhom.ly_thuyet}\n\n## ${DANG}.ly_thuyet\n\n${dang.ly_thuyet}\n\n## ${DANG}.vi_du\n\n${dang.vi_du}\n`, { flag: 'wx' })
  const a = await db.query(`update dai_bdm_nhom set ly_thuyet = $2 where id = $1`, [NHOM, LY_THUYET])
  const b = await db.query(`update dai_bdm_dang_bai set ly_thuyet = $2, vi_du = $3 where id = $1`, [DANG, LY_THUYET, VI_DU])
  if (a.rowCount !== 1 || b.rowCount !== 1) throw new Error(`ghi ${a.rowCount}/${b.rowCount} dòng`)
  console.log(GHI ? '■ GHI THẬT' : '□ CHẠY THỬ (ROLLBACK)', '· nhóm 1 · dạng 1')
  await db.query(GHI ? 'commit' : 'rollback')
} catch (e) { ma = 1; await db.query('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message) } finally { await db.end() }
process.exit(ma)
