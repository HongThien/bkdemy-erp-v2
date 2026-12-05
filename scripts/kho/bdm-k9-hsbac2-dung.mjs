// Dựng 5 dạng K9 từ đề xuất kho-rules/dai/ban-do-k9-hsbac2-dang-thieu.html (mục A) — Thùy 05/12: "Thêm cả 5 dạng".
//   node scripts/kho/bdm-k9-hsbac2-dung.mjs          (thử: chạy trong transaction rồi ROLLBACK)
//   node scripts/kho/bdm-k9-hsbac2-dung.mjs --ghi    (COMMIT)
// Chỉ THÊM: 3 nhóm (Chủ đề 2 NCD00159 › chuyên đề lập phương trình NCH00308) + 5 dạng (4 vào nhóm mới, 1 vào NNB02332).
// KHÔNG gán / đề xuất câu nào, không sửa dạng có sẵn. Dừng nếu tên nhóm / dạng đã tồn tại (chạy lại không nhân đôi).
import pg from 'pg'; import fs from 'fs'
const GHI = process.argv.includes('--ghi')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const CDE = 'NCD00159', CD = 'NCH00308', NHOM_PARABOL = 'NNB02332'
const NHOM_MOI = [
  { ten: 'Bài toán Hình học', dang: [
    { ten: 'Hình biết diện tích - Tìm kích thước', mo_ta: 'Dạng bài hình chữ nhật, tam giác, thùng, khu vườn cho biết diện tích (hoặc diện tích thay đổi khi tăng / giảm cạnh), đặt MỘT cạnh làm ẩn và giải bằng phương trình bậc hai một ẩn; gồm cả câu chỉ hỏi phương trình lập được. Bài cho chu vi và giải bằng hệ phương trình bậc nhất thuộc chủ đề lập hệ.' },
    { ten: 'Hình biết đường chéo (Pythagore) - Tìm kích thước', mo_ta: 'Dạng bài cho đường chéo hình chữ nhật (hoặc cạnh huyền) và hiệu hoặc tổng hai cạnh, dùng định lí Pythagore lập phương trình bậc hai một ẩn.' },
  ] },
  { ten: 'Bài toán Chia đều', dang: [
    { ten: 'Số phần thay đổi làm mỗi phần thay đổi (số xe, dãy ghế, số cây)', mo_ta: 'Dạng bài có một tổng cố định chia đều (hàng chở trên xe, ghế trong các dãy, cây mỗi người trồng, vòng quay trên quãng đường); số xe / số dãy / số người thay đổi làm mỗi phần thay đổi, lập phương trình chứa ẩn ở mẫu quy về bậc hai.' },
  ] },
  { ten: 'Bài toán về Số', dang: [
    { ten: 'Tìm số - Lập phương trình bậc hai', mo_ta: 'Dạng bài tìm số khi biết tổng, hiệu, tích hoặc tổng bình phương; hai số liên tiếp; số có hai chữ số, giải bằng phương trình bậc hai một ẩn. Bài giải bằng hệ phương trình bậc nhất thuộc chủ đề lập hệ.' },
  ] },
]
const DANG_PARABOL = { ten: 'Tìm m theo số giao điểm của (P) và (d)', mo_ta: 'Tìm tham số để đường thẳng cắt parabol tại hai điểm phân biệt, tiếp xúc hoặc không cắt (xét Δ của phương trình hoành độ giao điểm). Có thêm hệ thức giữa hai hoành độ thì thuộc dạng Tìm m để (d) cắt (P) thoả hệ thức hoành độ.' }

const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
await c.query('begin'); await c.query("set local statement_timeout='60s'")
const q = async (s, p = []) => (await c.query(s, p)).rows
try {
  const o = await q('select 1 from dai_bdm_o where chu_de_id=$1 and chuyen_de_id=$2', [CDE, CD])
  const par = await q('select id, ten, chu_de_id from dai_bdm_nhom where id=$1', [NHOM_PARABOL])
  if (!o.length || par[0]?.chu_de_id !== 'NCD00161') throw new Error('bản đồ đã đổi: không thấy ô lập phương trình hoặc nhóm parabol')
  const tenNhom = await q('select ten from dai_bdm_nhom where chu_de_id=$1 and chuyen_de_id=$2', [CDE, CD])
  console.log('nhóm đang có:', tenNhom.map((r) => r.ten).join(' · '))
  const trungNhom = NHOM_MOI.filter((n) => tenNhom.some((r) => r.ten.toLowerCase() === n.ten.toLowerCase()))
  if (trungNhom.length) throw new Error('nhóm đã tồn tại: ' + trungNhom.map((n) => n.ten))
  const tenDang = [...NHOM_MOI.flatMap((n) => n.dang), DANG_PARABOL].map((d) => d.ten.toLowerCase())
  const trungDang = await q(`select d.id, d.ten from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id=d.nhom_id where n.chu_de_id in ($1, 'NCD00161') and lower(d.ten) = any($2)`, [CDE, tenDang])
  if (trungDang.length) throw new Error('dạng đã tồn tại: ' + JSON.stringify(trungDang))

  const ra = { nhom: [], dang: [] }
  for (const n of NHOM_MOI) {
    const [{ t }] = await q('select coalesce(max(thu_tu),0)+1 t from dai_bdm_nhom where chu_de_id=$1 and chuyen_de_id=$2', [CDE, CD])
    const [{ id }] = await q('insert into dai_bdm_nhom(chu_de_id, chuyen_de_id, ten, thu_tu) values ($1,$2,$3,$4) returning id', [CDE, CD, n.ten, t])
    ra.nhom.push({ id, ten: n.ten })
    for (const [k, d] of n.dang.entries()) {
      const [r] = await q('insert into dai_bdm_dang_bai(nhom_id, ten, mo_ta, thu_tu) values ($1,$2,$3,$4) returning id', [id, d.ten, d.mo_ta, k + 1])
      ra.dang.push({ id: r.id, nhom: id, ten: d.ten })
    }
  }
  const [{ t }] = await q('select coalesce(max(thu_tu),0)+1 t from dai_bdm_dang_bai where nhom_id=$1', [NHOM_PARABOL])
  const [r] = await q('insert into dai_bdm_dang_bai(nhom_id, ten, mo_ta, thu_tu) values ($1,$2,$3,$4) returning id', [NHOM_PARABOL, DANG_PARABOL.ten, DANG_PARABOL.mo_ta, t])
  ra.dang.push({ id: r.id, nhom: NHOM_PARABOL, ten: DANG_PARABOL.ten })

  console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'}: +${ra.nhom.length} nhóm · +${ra.dang.length} dạng`)
  for (const n of ra.nhom) console.log(`  nhóm ${n.id} «${n.ten}»`)
  for (const d of ra.dang) console.log(`  dạng ${d.id} (${d.nhom}) «${d.ten}»`)
  if (GHI) { await c.query('commit'); console.log('đã COMMIT') } else { await c.query('rollback'); console.log('đã ROLLBACK — DB không đổi') }
} catch (e) { await c.query('rollback'); console.error('✘ LỖI — đã rollback:', e.message); process.exitCode = 1 }
await c.end()
