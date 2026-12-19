// va-4168-01.mjs [--ghi] — đề T4168-01 đã ghi khi cắt thiếu trang 3: thêm ý c, d của Bài 3, thêm Bài 4, thay PDF gốc. Chạy MỘT lần.
import fs from 'node:fs'; import { randomUUID } from 'node:crypto'
import pg from 'pg'; import { createClient } from '@supabase/supabase-js'
import { insertCauBatch } from '../../../../scripts/_kho_insert.mjs'
const GHI = process.argv.includes('--ghi'), ID = 'dbafa1b7-461e-41c4-80bb-e13b1e944afa'
const de = JSON.parse(fs.readFileSync('C:/Users/Admin/bk-kho-lam-viec/de-thi/tailieumontoan/de/T4168-01/de.json', 'utf8'))
const b3 = de.cau.find((q) => q.nhan === 'Bài 3'), b4 = de.cau.find((q) => q.nhan === 'Bài 4')
if (!b4 || !/MN/.test(b3.noi_dung)) throw new Error('de.json chưa dựng lại từ tệp soạn mới')
const pdf = fs.readFileSync('C:/Users/Admin/bk-kho-lam-viec/de-thi/tailieumontoan/de/T4168-01/goc.pdf'), sha = de.sha256
const c = new pg.Client({ connectionString: process.env.DATABASE_URL }); await c.connect(); await c.query('begin')
try {
  const { rows: [t] } = await c.query(`select cau_hinh from tai_lieu where id=$1 for update`, [ID]); const h = t.cau_hinh
  if (Object.values(h.deThi.nhanCau).includes('Bài 4')) throw new Error('đã vá rồi')
  const u = await c.query(`update hinh_hoc_cau_hoi set noi_dung=$1 where ma_cau='HHC025752' and not da_duyet and noi_dung like '%$AB=MB$.'`, [b3.noi_dung]); if (u.rowCount !== 1) throw new Error('Bài 3 không khớp')
  const r = await insertCauBatch({ client: c, subject: 'dai', cauList: [{ dang_chinh: 'CHUA', khoi: '7', loai_cau: b4.loai_cau, noi_dung: b4.noi_dung, nguon: 'de_thi', nguon_giai: 'ai', giai_method: null, ai_model: null, ten_de_goc: de.ten, anh_de: null, anh_dap_an: null, dap_an: null, loi_giai: null }] })
  const ma = r.maCauList[0]
  await c.query(`insert into tai_lieu_cau (phan_id, ma_cau, thu_tu, diem) values ('1c02aca3-1dbb-4eeb-a1a0-d9e40cdd35c7', $1, 5, 0.5)`, [ma])
  let url = h.deThi.pdfGocUrl
  if (GHI) { const L = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter((x) => /^\w+=/.test(x)).map((x) => [x.slice(0, x.indexOf('=')), x.slice(x.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
    const s = createClient(L.VITE_SUPABASE_URL, L.SUPABASE_SERVICE_ROLE, { auth: { persistSession: false } }).storage.from('kho-tailieu'), p = `de_thi/2026-12/${randomUUID()}_${sha.slice(0, 8)}.pdf`
    const { error } = await s.upload(p, pdf, { contentType: 'application/pdf' }); if (error) throw error; url = s.getPublicUrl(p).data.publicUrl }
  h.deThi = { ...h.deThi, sha256: sha, pdfGocUrl: url, file: 'tailieumontoan 4168 (trang 2-4)', nhanCau: { ...h.deThi.nhanCau, [ma]: 'Bài 4' } }
  await c.query(`update tai_lieu set cau_hinh=$2::jsonb, file_url=$3, updated_at=now() where id=$1`, [ID, JSON.stringify(h), url])
  const { rows: [k] } = await c.query(`select count(*) n, sum(coalesce(c.diem,p.diem_moi_cau)) d from tai_lieu_phan p join tai_lieu_cau c on c.phan_id=p.id where p.tai_lieu_id=$1`, [ID])
  console.log('Bài 4 =', ma, '· trùng', r.trung.length, '· câu', k.n, '· điểm', k.d)
  await c.query(GHI ? 'commit' : 'rollback'); console.log(GHI ? '✔ đã ghi' : 'thử, đã rollback')
} catch (e) { await c.query('rollback'); console.error('❌', e.message); process.exitCode = 1 } finally { await c.end() }
