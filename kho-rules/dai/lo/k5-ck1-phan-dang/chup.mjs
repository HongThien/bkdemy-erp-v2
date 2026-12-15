// CHỤP dữ liệu (CHỈ ĐỌC DB) cho trang đề xuất phân dạng kì 1 lớp 5: câu của đề ⭐ Standard khối 5 kì "cuối kì I" + bản đồ mới K5.
//   node kho-rules/dai/lo/k5-ck1-phan-dang/chup.mjs      (cwd = gốc repo)  ⇒ cau.json · ban-do.json cạnh file này
import pg from 'pg'
import fs from 'node:fs'
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only'); await c.query(`set local statement_timeout = '300s'`)
const q = async (s, p = []) => (await c.query(s, p)).rows

const de = await q(`
  select t.id, t.ten, t.cau_hinh->'deThi'->'nhanCau' nhan
    from tai_lieu t join tai_lieu_tag g on g.tai_lieu_id = t.id and g.tag = 'standard'
   where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = '5' and public._de_thi_ky(t.cau_hinh, t.ten) = 'ck1' order by t.ten`)
const nguon = (ten) => /Qbooks/i.test(ten) ? 'Sách Qbooks (15 đề cuối kì, học kì 1)' : /bộ đề lớp 5A/.test(ten) ? (/ôn luyện/.test(ten) ? 'Bộ đề lớp 5A — đề ôn luyện' : 'Bộ đề lớp 5A — đề kiểm tra') : /Tây Mỗ/.test(ten) ? 'Đề cương TH Tây Mỗ' : 'Đề của trường (Tân Lãng · Trần Quốc Toản)'
const thay = new Set(), cau = [], deRa = []
for (const d of de) {
  const rs = await q(`
    select c.ma_cau, c.loai_cau, q.noi_dung, q.anh_de is not null co_hinh, q.da_duyet, q.loi_giai is not null co_lg, q.kiem_may,
           m.id dang_id, x.dang_bai_id dx, x.chac dx_chac, x.ly_do dx_ly_do, x.dang_bai_id_2 dx2, td.ly_do thieu,
           exists (select 1 from kho_cau_trung_v v where v.kho = 'dai' and v.ma_cau = c.ma_cau and v.da_co) trung_da_co
      from public.fn_de_thi_cau($1) c join dai_cau_hoi q on q.ma_cau = c.ma_cau
      left join lateral public._de_thi_dang_moi(c.kho, c.ma_cau) m on true
      left join dai_bdm_de_xuat x on x.ma_cau = c.ma_cau
      left join dai_bdm_cau_thieu_dang td on td.ma_cau = c.ma_cau
     where not c.xoa order by c.stt`, [d.id])
  deRa.push({ ten: d.ten, nguon: nguon(d.ten), so_cau: rs.length })
  for (const r of rs) if (!thay.has(r.ma_cau)) { thay.add(r.ma_cau); cau.push({ ...r, nhan: d.nhan?.[r.ma_cau] ?? '', de: d.ten, nguon: nguon(d.ten) }) }
}
const bd = await q(`
  select cd.id chu_de_id, cd.ten chu_de, ch.id chuyen_de_id, ch.ten chuyen_de, n.id nhom_id, n.ten nhom, d.id dang_id, d.ten dang
    from dai_bdm_chu_de cd join dai_bdm_o o on o.chu_de_id = cd.id join dai_bdm_chuyen_de ch on ch.id = o.chuyen_de_id
    join dai_bdm_nhom n on n.chu_de_id = cd.id and n.chuyen_de_id = ch.id join dai_bdm_dang_bai d on d.nhom_id = n.id
   where cd.khoi = '5' order by cd.thu_tu, o.thu_tu, n.thu_tu, d.thu_tu`)
await c.query('rollback'); await c.end()
const dir = new URL('./', import.meta.url)
fs.writeFileSync(new URL('cau.json', dir), JSON.stringify({ chup_luc: new Date().toISOString(), de: deRa, cau }, null, 1))
fs.writeFileSync(new URL('ban-do.json', dir), JSON.stringify(bd, null, 1))
console.log(`✔ ${deRa.length} đề cuối kì I ⭐ · ${cau.length} câu khác nhau · bản đồ K5 ${bd.length} dạng`)
