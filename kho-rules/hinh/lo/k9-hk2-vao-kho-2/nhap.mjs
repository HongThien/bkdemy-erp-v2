// Nhập lô 2 (bai/p1…p7.json) vào ERP: mỗi bài 1 dòng hinh_hoc_bai_y + mỗi ý 1 dòng hinh_hoc_cau_hoi, bài đích HH00190 (chờ phân loại), CHỜ DUYỆT, KHÔNG lời giải (Thùy 19/12).
// Mặc định chạy thử (rollback). --ghi: ghi thật + lưu ma.json (mã bài quyển ↔ HHB/HHC). Chạy từ gốc repo: node --env-file=.env kho-rules/hinh/lo/k9-hk2-vao-kho-2/nhap.mjs [--ghi]
import fs from 'node:fs'
import pg from 'pg'
const DAY = new URL('./', import.meta.url), GHI = process.argv.includes('--ghi'), DICH = 'HH00190'
const PHAN = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'], TEP = new URL('ma.json', DAY)
const B = PHAN.flatMap((x) => JSON.parse(fs.readFileSync(new URL(`bai/${x}.json`, DAY), 'utf8')))
if (new Set(B.map((b) => b.id)).size !== B.length) throw new Error('trùng mã bài')
if (GHI && fs.existsSync(TEP)) { console.error('❌ đã có ma.json — lô này đã ghi rồi'); process.exit(1) }
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect()
await c.query('begin')
try {
  const trung = (await c.query('select ma_bai_y, loi_dan from hinh_hoc_bai_y where xoa_at is null and loi_dan = any($1)', [B.map((b) => b.loi_dan)])).rows
  for (const r of trung) console.log('· lời dẫn giống hệt bài đã có:', r.ma_bai_y, '—', B.filter((b) => b.loi_dan === r.loi_dan).map((b) => b.id).join(','))
  let tt = (await c.query('select coalesce(max(thu_tu),0)::int n from hinh_hoc_bai_y where dang_chinh=$1', [DICH])).rows[0].n
  const ma = []
  for (const b of B) {
    const by = (await c.query('insert into hinh_hoc_bai_y (dang_chinh, loi_dan, thu_tu) values ($1,$2,$3) returning ma_bai_y', [DICH, b.loi_dan, ++tt])).rows[0].ma_bai_y, y = {}
    for (const [i, v] of b.y.entries()) y[v.nhan] = (await c.query(`insert into hinh_hoc_cau_hoi (dang_chinh, bai_y, nhan_y, cau_hoi_y, da_biet, noi_dung, thu_tu, loai_cau, nguon, nguon_giai, da_duyet)
      values ($1,$2,$3,$4,$5,$4,$6,'tu_luan','de_thi','ai',false) returning ma_cau`, [DICH, by, v.nhan, v.hoi, v.da_biet ?? null, i + 1])).rows[0].ma_cau
    ma.push({ id: b.id, bai: by, nhom: b.nhom, nguon: b.nguon, y })
  }
  // đọc lại: đủ dòng, đủ chữ, chờ duyệt, chưa giải
  const r = (await c.query('select c.*, b.loi_dan from hinh_hoc_cau_hoi c join hinh_hoc_bai_y b on b.ma_bai_y=c.bai_y where b.ma_bai_y = any($1) order by c.bai_y, c.thu_tu', [ma.map((m) => m.bai)])).rows
  const loi = []
  for (const x of r) if (x.da_duyet || x.loi_giai || x.dap_an || x.dang_chinh !== DICH || !x.noi_dung.includes(x.loi_dan) || !x.noi_dung.includes(x.cau_hoi_y)) loi.push(x.ma_cau)
  const can = B.reduce((s, b) => s + b.y.length, 0)
  if (loi.length || r.length !== can) throw new Error(`đọc lại lệch: ${r.length}/${can} ý, sai: ${loi.join(',')}`)
  if (process.env.SOAT) fs.writeFileSync(process.env.SOAT, JSON.stringify(r.map((x) => ({ id: ma.find((m) => m.bai === x.bai_y).id, y: x.nhan_y, hoi: x.cau_hoi_y, gt: x.gia_thiet_them, de: x.noi_dung })), null, 1))
  if (GHI) { await c.query('commit'); fs.writeFileSync(TEP, JSON.stringify(ma, null, 1)) } else await c.query('rollback')
  console.log(`${GHI ? 'ĐÃ GHI' : 'CHẠY THỬ (đã hoàn lại)'}: ${ma.length} bài, ${r.length} ý → ${DICH}`)
} catch (e) { await c.query('rollback'); console.error('❌', e.message); process.exitCode = 1 } finally { await c.end() }
