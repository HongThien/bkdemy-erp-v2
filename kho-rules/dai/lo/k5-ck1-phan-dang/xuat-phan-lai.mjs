// XUẤT câu để PHÂN LẠI sau khi bản đồ khối 5 tách 18 dạng (15/12). CHỈ ĐỌC DB.
//   node kho-rules/dai/lo/k5-ck1-phan-dang/xuat-phan-lai.mjs [cỡ lô = 70]
// Lấy: dòng dai_bdm_de_xuat nguon='ai' đang trỏ (ứng viên 1 hoặc 2) vào một trong 18 dạng đã tách — câu chưa xoá, CHƯA có dòng gán (người / máy / đối ứng).
// Ghi (thư mục phan-lai/, khuôn đúng của scripts/kho/so-phan-dang/buoc2-*.mjs + kiem-mu.mjs):
//   cu.json            dòng đề xuất CŨ nguyên văn (bản lùi) + cd = chủ đề của dạng cha
//   goc/lo-NN.json     mọi câu (cho kiểm mù)
//   <NCD>/lo-NN.json   câu theo chủ đề của dạng cha (trạm bước 2 đọc)
//   b1-ket_qua.json    chủ đề từng câu (thay bước 1: chủ đề = chủ đề của dạng đang đề xuất)
//   mau.json           {} (lượt này không có mẫu nhãn người ở cấp dạng tách)
import fs from 'node:fs'
import path from 'node:path'
import pg from 'pg'
const co = +(process.argv[2] ?? 70)
const dir = path.join('kho-rules', 'dai', 'lo', 'k5-ck1-phan-dang'), ra = path.join(dir, 'phan-lai')
const IDS = JSON.parse(fs.readFileSync(path.join(dir, 'ban-do-ids.json'), 'utf8'))
const cha = [...new Set(IDS.dang.map((r) => r.tach_tu).filter(Boolean))]
if (fs.existsSync(path.join(ra, 'cu.json'))) throw new Error('phan-lai/cu.json đã có — lượt này đã xuất; không ghi đè bản lùi')
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only'); await c.query(`set local statement_timeout = '120s'`)
const rows = (await c.query(`
  select x.ma_cau, x.dang_bai_id, x.chac, x.ly_do, x.nguon, x.at, x.kho, x.dang_bai_id_2, x.ly_do_2,
         n.chu_de_id cd, (x.dang_bai_id = any($1)) cha_1, q.da_duyet,
         exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = x.ma_cau) co_gan,
         q.loai_cau loai, q.noi_dung de, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, (q.anh_de is not null) co_hinh
    from dai_bdm_de_xuat x
    join dai_cau_hoi q on q.ma_cau = x.ma_cau and q.xoa_at is null
    join dai_bdm_dang_bai d on d.id = case when x.dang_bai_id = any($1) then x.dang_bai_id else x.dang_bai_id_2 end
    join dai_bdm_nhom n on n.id = d.nhom_id
   where x.nguon = 'ai' and (x.dang_bai_id = any($1) or x.dang_bai_id_2 = any($1))
   order by x.ma_cau`, [cha])).rows
await c.query('rollback'); await c.end()

const lay = rows.filter((r) => !r.co_gan)
const CU = ['ma_cau', 'dang_bai_id', 'chac', 'ly_do', 'nguon', 'at', 'kho', 'dang_bai_id_2', 'ly_do_2', 'cd', 'cha_1', 'da_duyet']
fs.mkdirSync(ra, { recursive: true })
fs.writeFileSync(path.join(ra, 'cu.json'), JSON.stringify(lay.map((r) => Object.fromEntries(CU.map((k) => [k, r[k]]))), null, 1))
const gon = (r) => {
  const o = { ma_cau: r.ma_cau, loai: r.loai, de: r.de }
  if (r.lua_chon) o.lua_chon = r.lua_chon
  if (r.menh_de) o.menh_de = r.menh_de
  if (r.dap_an) o.dap_an = r.dap_an
  o.loi_giai = r.loi_giai
  if (r.co_hinh) o.co_hinh = true
  return o
}
const xuat = (ds, thuMuc) => { fs.mkdirSync(thuMuc, { recursive: true }); let n = 0; for (let i = 0; i < ds.length; i += co) fs.writeFileSync(path.join(thuMuc, `lo-${String(++n).padStart(2, '0')}.json`), JSON.stringify(ds.slice(i, i + co), null, 1)); return n }
xuat(lay.map(gon), path.join(ra, 'goc'))
const theoCd = {}
for (const r of lay) (theoCd[r.cd] ??= []).push(r)
fs.writeFileSync(path.join(ra, 'b1-ket_qua.json'), JSON.stringify(lay.map((r) => ({ ma_cau: r.ma_cau, cd: r.cd, chac: 'cao', ly_do: 'chủ đề của dạng đang đề xuất' })), null, 1))
fs.writeFileSync(path.join(ra, 'mau.json'), '{}')
console.log(`đề xuất máy đang trỏ vào 18 dạng đã tách: ${rows.length} dòng · bỏ ${rows.length - lay.length} (câu đã có dòng gán) · xuất ${lay.length} (ứng viên 1 là dạng cha: ${lay.filter((r) => r.cha_1).length} · chỉ ứng viên 2: ${lay.filter((r) => !r.cha_1).length}) · đã duyệt ${lay.filter((r) => r.da_duyet).length}`)
for (const [cd, ds] of Object.entries(theoCd).sort()) console.log(`  ${cd}: ${ds.length} câu → ${xuat(ds.map(gon), path.join(ra, cd))} lô · ${(ds.reduce((s, r) => s + JSON.stringify(gon(r)).length, 0) / 1024).toFixed(0)} KB`)
