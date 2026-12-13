// Vá điểm cho 9 đề K4 CKI Tây Mỗ VỪA GHI (ghi.mjs không ghi diem_moi_cau vào tai_lieu_phan ⇒ DB lấy mặc định TN 0,25 / TL 0,5).
// Đề in: Phần I 8 câu × 0,5 · Bài 1 (4 ý × 0,5) · Bài 2 1đ · Bài 3 1đ · Bài 4 1,5đ · Bài 5 0,5đ = 10.
//   node kho-rules/dai/lo/k4-cki-tay-mo/tam/vá-diem.mjs [--ghi]     (không --ghi ⇒ ROLLBACK)
import fs from 'node:fs'
import pg from 'pg'
process.loadEnvFile('.env')
const GHI = process.argv.includes('--ghi')
const K = 'C:/Users/WBPC/bk-kho-lam-viec/de-thi/K4-cki-tay-mo'
const ids = ['01', '02', '03', '04', '05', '06', '07', '08', '10'].map((n) => fs.readFileSync(`${K}/TM-CK1-D${n}/da-ghi.txt`, 'utf8').trim().split(' ')[1])
const BAI = { 'Bài 2': 1, 'Bài 3': 1, 'Bài 4': 1.5, 'Bài 5': 0.5 }
const c = new pg.Client({ connectionString: process.env.DATABASE_URL }); await c.connect()
await c.query('begin')
for (const id of ids) {
  const tl = (await c.query(`select ten, cau_hinh->'deThi'->'nhanCau' nhan from tai_lieu where id = $1 and loai = 'de_thi' and khoi = '4'`, [id])).rows[0]
  if (!tl || !/cuối học kì I số \d+ — Toán 4 \(TH Tây Mỗ\)/.test(tl.ten)) throw new Error('không đúng đề: ' + id)
  await c.query(`update tai_lieu_phan set diem_moi_cau = 0.5 where tai_lieu_id = $1`, [id])
  const cs = (await c.query(`select tc.id, tc.ma_cau from tai_lieu_cau tc join tai_lieu_phan p on p.id = tc.phan_id where p.tai_lieu_id = $1 and p.thu_tu = 1`, [id])).rows
  for (const r of cs) {
    const nhan = tl.nhan?.[r.ma_cau]
    if (!nhan) throw new Error(`thiếu nhãn ${r.ma_cau} (${tl.ten})`)
    const d = BAI[nhan] // Bài 2a/2b, Bài 1a… ⇒ không khớp ⇒ giữ 0,5 của phần
    if (d != null) await c.query(`update tai_lieu_cau set diem = $2 where id = $1`, [r.id, d])
  }
  await c.query(`update tai_lieu set updated_at = now() where id = $1`, [id])
  const tong = (await c.query(`select sum(diem) s, count(*) n from fn_de_thi_cau($1)`, [id])).rows[0]
  console.log(tl.ten.replace('Đề ôn tập cuối học kì I ', ''), '· câu', tong.n, '· tổng điểm', Number(tong.s))
}
await c.query(GHI ? 'commit' : 'rollback'); await c.end()
console.log(GHI ? '✔ đã ghi' : 'ROLLBACK — thêm --ghi để ghi thật')
