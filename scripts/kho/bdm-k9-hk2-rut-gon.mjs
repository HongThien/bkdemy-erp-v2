// Rút gọn bản đồ K9 học kì II theo Thùy 30/11: dạng chỉ để "học biết" (SGK) thì bỏ, chỉ giữ dạng có trong đề thi.
//   · CĐ "Phương trình bậc hai một ẩn": bỏ cả nhóm 1 (nhận biết + dạng đặc biệt, 3 dạng); nhóm 2 chỉ giữ "Giải phương trình bậc hai bằng công thức nghiệm".
//   · CĐ "Định lí Viète và ứng dụng" nhóm 1: chỉ giữ "Biết một nghiệm, tìm nghiệm còn lại (và tham số)" và "Tìm hai số khi biết tổng và tích".
//   node --input-type=module - < scripts/kho/bdm-k9-hk2-rut-gon.mjs          (thử: ROLLBACK)
//   node --input-type=module - --ghi < scripts/kho/bdm-k9-hk2-rut-gon.mjs    (COMMIT)
// Chỉ xoá dạng/nhóm do bdm-k9-hk2-dung.mjs tạo (id đọc từ batch/k9-hk2-ban-do-ids.json), kiểm tên khớp + chưa có câu nào gán.
import pg from 'pg'; import fs from 'fs'
const GHI = process.argv.includes('--ghi')
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const ids = JSON.parse(fs.readFileSync('kho-rules/dai/lo/toanmath/batch/k9-hk2-ban-do-ids.json', 'utf8'))
const B = (n) => ids.nhom.find((x) => x.bang === n)
const b4 = B(4), b5 = B(5), b7 = B(7)
// [id dạng, tên phải khớp] cần xoá
const XOA = [
  ...b4.dang.map((id, i) => [id, ['Nhận biết phương trình bậc hai, xác định hệ số a, b, c', 'Giải phương trình khuyết hạng tử tự do (c = 0)', 'Giải phương trình khuyết b hoặc dạng (x+m)² = k'][i]]),
  [b5.dang[0], 'Tính biệt thức Δ (Δ′) và xác định số nghiệm'],
  [b5.dang[2], 'Giải phương trình bậc hai có hệ số vô tỉ / thập phân'],
  [b5.dang[3], 'Bài toán thực tế quy về phương trình bậc hai'],
  [b7.dang[0], 'Tính tổng và tích hai nghiệm không giải phương trình'],
  [b7.dang[1], 'Nhẩm nghiệm khi a + b + c = 0 hoặc a − b + c = 0'],
  [b7.dang[4], 'Phân tích tam thức bậc hai thành nhân tử'],
]
const GIU = [[b5.dang[1], 'Giải phương trình bậc hai bằng công thức nghiệm (Δ, Δ′)'], [b7.dang[2], 'Biết một nghiệm, tìm nghiệm còn lại (và tham số)'], [b7.dang[3], 'Tìm hai số khi biết tổng và tích']]
const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
await c.query('begin'); await c.query("set statement_timeout='60s'")
const q = async (s, p = []) => (await c.query(s, p)).rows
for (const [id, ten] of [...XOA, ...GIU]) {
  const r = (await q(`select ten from dai_bdm_dang_bai where id=$1`, [id]))[0]
  if (!r || r.ten !== ten) throw new Error(`dạng ${id}: tên "${r?.ten}" ≠ "${ten}" — dừng`)
}
// chưa có câu nào gán vào dạng sắp xoá
// câu đã được MÁY (nguon='ai') gán vào dạng sắp xoá (vd 29/11 máy gán "x²+7x=0" vào dạng khuyết c) ⇒ chuyển sang dạng chính còn lại
// "Giải phương trình bậc hai bằng công thức nghiệm"; dòng do NGƯỜI gán (nguon<>'ai') ⇒ dừng, không đụng.
const gan = await q(`select ma_cau, dang_bai_id, nguon from dai_bdm_gan_cau where dang_bai_id = any($1)`, [XOA.map((x) => x[0])])
const nguoi = gan.filter((g) => g.nguon !== 'ai')
if (nguoi.length) throw new Error('có câu do người gán vào dạng sắp xoá: ' + JSON.stringify(nguoi))
for (const g of gan) await c.query(`update dai_bdm_gan_cau set dang_bai_id=$2 where ma_cau=$1`, [g.ma_cau, b5.dang[1]])
if (gan.length) console.log('chuyển', gan.length, 'câu do máy gán:', gan.map((g) => g.ma_cau + ' ' + g.dang_bai_id + '→' + b5.dang[1]).join(' · '))
for (const [id] of XOA) await c.query(`delete from dai_bdm_dang_bai where id=$1`, [id])
const nhomXoa = b4.nhom
const con = (await q(`select count(*)::int n from dai_bdm_dang_bai where nhom_id=$1`, [nhomXoa]))[0].n
if (con !== 0) throw new Error('nhóm đặc biệt còn dạng: ' + con)
await c.query(`delete from dai_bdm_nhom where id=$1`, [nhomXoa])
// đánh lại thứ tự dạng 1..n cho nhóm còn lại
for (const nid of [b5.nhom, b7.nhom]) {
  const rows = await q(`select id from dai_bdm_dang_bai where nhom_id=$1 order by thu_tu, id`, [nid])
  for (const [i, r] of rows.entries()) await c.query(`update dai_bdm_dang_bai set thu_tu=$2, updated_at=now() where id=$1`, [r.id, i + 1])
}
await c.query(`update dai_bdm_nhom set ten='Định lí Viète: tìm nghiệm còn lại, tìm hai số', updated_at=now() where id=$1`, [b7.nhom])
const kq = await q(`select n.id, n.ten, (select count(*)::int from dai_bdm_dang_bai d where d.nhom_id=n.id) nd from dai_bdm_nhom n where n.id = any($1)`, [[b5.nhom, b7.nhom]])
console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'}: xoá ${XOA.length} dạng + 1 nhóm · còn:`, JSON.stringify(kq))
if (GHI) await c.query('commit'); else await c.query('rollback')
await c.end()
