// ĐIỀN ô LÝ THUYẾT đang trống của dạng vừa thêm (ban-do-ids.json) mà NHÓM cũng chưa có lý thuyết — 15/12.
//   node kho-rules/dai/lo/k5-ck1-phan-dang/ghi-ly-thuyet.mjs [--ghi]      (mặc định thử rồi ROLLBACK)
// Vì sao: dạng không có lý thuyết (dạng lẫn nhóm) bị sổ phân dạng đánh cờ ⚠ ⇒ câu xếp vào chỉ được mức "phân vân".
// Dạng TÁCH: chép nguyên lý thuyết của dạng cha (cùng một kiến thức). Dạng tìm x + dạng mới: lý thuyết ngắn ở bảng LT dưới.
// CHỈ sửa cột ly_thuyet của dạng trong ban-do-ids.json đang rỗng; dạng thuộc nhóm đã có lý thuyết nhóm thì để nguyên.
import fs from 'node:fs'
import pg from 'pg'
const GHI = process.argv.includes('--ghi')
const dir = new URL('./', import.meta.url)
const IDS = JSON.parse(fs.readFileSync(new URL('ban-do-ids.json', dir), 'utf8'))
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const R = String.raw
const LT = {
  'Tìm thành phần chưa biết của phép cộng, phép trừ số thập phân': R`##PP Tìm thành phần chưa biết của phép cộng, phép trừ
Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết.
Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ.
Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu.
Thử lại: thay số vừa tìm vào phép tính ban đầu.`,
  'Tìm thành phần chưa biết của phép nhân, phép chia số thập phân': R`##PP Tìm thành phần chưa biết của phép nhân, phép chia
Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số đã biết.
Muốn tìm số bị chia, ta lấy thương nhân với số chia.
Muốn tìm số chia, ta lấy số bị chia chia cho thương.
Thử lại: thay số vừa tìm vào phép tính ban đầu.`,
  'Tìm x khi vế còn lại là một biểu thức': R`##PP Tìm x khi vế còn lại là một biểu thức
Tính giá trị của vế không chứa $x$ trước, để đưa về phép tính chỉ còn một phép.
Xác định $x$ là thành phần nào của phép tính (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).
Áp dụng quy tắc tìm thành phần chưa biết tương ứng rồi thử lại.`,
  'Dãy số thập phân: tìm quy luật, tính tổng dãy cách đều': R`##PP Tìm quy luật của dãy số
So sánh hai số đứng liền nhau: nếu hiệu không đổi thì mỗi số bằng số liền trước cộng với cùng một số (dãy cách đều); nếu thương không đổi thì mỗi số bằng số liền trước nhân với cùng một số.
Dùng quy luật vừa tìm để viết số tiếp theo.
##PP Tính tổng dãy số cách đều
Số số hạng bằng (số cuối trừ số đầu) chia cho khoảng cách rồi cộng $1$.
Tổng bằng (số đầu cộng số cuối) nhân với số số hạng rồi chia cho $2$.`,
  'So sánh hai tích không tính trực tiếp': R`##PP So sánh hai tích không tính trực tiếp
Tách một thừa số của mỗi tích thành một tổng (hoặc hiệu) để hai tích có chung một phần giống nhau: $a \times (b + 1) = a \times b + a$.
Bỏ phần giống nhau, so sánh phần còn lại rồi kết luận.`,
  'So sánh tổng dãy phân số với một số': R`##PP So sánh tổng dãy phân số với một số
Thay mỗi phân số bằng một phân số lớn hơn (hoặc bé hơn) mà tách được thành hiệu hai phân số: $\dfrac{1}{n \times n} < \dfrac{1}{(n - 1) \times n} = \dfrac{1}{n - 1} - \dfrac{1}{n}$.
Cộng các hiệu: các số hạng ở giữa triệt tiêu nhau, chỉ còn số đầu và số cuối.
So sánh kết quả với số đã cho.`,
  'Chu vi hình tam giác': R`##PP Tính chu vi hình tam giác
Đổi độ dài ba cạnh về cùng một đơn vị đo.
Chu vi hình tam giác bằng tổng độ dài ba cạnh.`,
}
const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
await c.query('begin'); await c.query("set local statement_timeout='60s'")
const ids = IDS.dang.map((r) => r.id)
const can = (await c.query(`select d.id, d.ten from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id where d.id = any($1) and btrim(d.ly_thuyet) = '' and btrim(n.ly_thuyet) = '' order by d.id`, [ids])).rows
const chaLt = new Map((await c.query(`select id, ly_thuyet from dai_bdm_dang_bai where id = any($1)`, [[...new Set(IDS.dang.map((r) => r.tach_tu).filter(Boolean))]])).rows.map((r) => [r.id, r.ly_thuyet]))
const kh = []
for (const d of can) {
  const r = IDS.dang.find((x) => x.id === d.id)
  const lt = LT[d.ten] ?? (r.tach_tu ? chaLt.get(r.tach_tu) : null)
  if (!lt || !lt.trim()) throw new Error(`chưa có lý thuyết cho ${d.id} «${d.ten}»`)
  kh.push({ id: d.id, lt, nguon: LT[d.ten] ? 'viết mới' : `chép ${r.tach_tu}` })
}
const u = await c.query(`update dai_bdm_dang_bai d set ly_thuyet = t.lt from unnest($1::text[], $2::text[]) t(id, lt) where d.id = t.id and btrim(d.ly_thuyet) = ''`, [kh.map((x) => x.id), kh.map((x) => x.lt)])
const khac = (await c.query(`select count(*)::int n from dai_bdm_dang_bai where not id = any($1) and updated_at = now()`, [ids])).rows[0].n
const dem = {}; for (const x of kh) dem[x.nguon] = (dem[x.nguon] ?? 0) + 1
console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'}: ${can.length} dạng mới thiếu lý thuyết (dạng lẫn nhóm đều trống) → điền ${u.rowCount} · dạng khác bị đổi: ${khac}`)
console.log('  ' + Object.entries(dem).map(([k, v]) => `${k}: ${v}`).join(' · '))
if (khac || u.rowCount !== can.length) throw new Error('số dòng không khớp — DỪNG')
await c.query(GHI ? 'commit' : 'rollback'); await c.end()
