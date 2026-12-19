// Xuất mọi bài Hình 7 đang có trong ERP (chỉ đọc) → kho.json, để lấy bài kì 2 và để so trùng. node --env-file=.env kho-rules/hinh/lo/k7-hk2-nguon/lay-kho.mjs
import fs from 'node:fs'; import pg from 'pg'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO || process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
const r = (await c.query(`select c.ma_cau, c.dang_chinh, c.loai_cau, c.noi_dung, c.da_duyet, c.bai_y, c.nhan_y, c.cau_hoi_y, b.loi_dan, (c.anh_de is not null) co_anh, (c.loi_giai is not null) co_giai,
  (select string_agg(distinct t.ten, ' ; ') from tai_lieu_cau x join tai_lieu_phan p on p.id=x.phan_id join tai_lieu t on t.id=p.tai_lieu_id where x.ma_cau=c.ma_cau and t.loai='de_thi') de
  from hinh_hoc_cau_hoi c join hinh_hoc_bai h on h.ma_bai=c.dang_chinh left join hinh_hoc_bai_y b on b.ma_bai_y=c.bai_y where h.khoi like '7%' and c.xoa_at is null order by c.ma_cau`)).rows
fs.writeFileSync(new URL('kho.json', import.meta.url), JSON.stringify(r)); await c.end()
const k2 = r.filter(x => /giữa học kì 2|cuối học kì 2|học kì 2/i.test(x.de || '')); console.log(r.length, 'câu · thuộc đề kì 2:', k2.length, '· tự luận', k2.filter(x => x.loai_cau === 'tu_luan').length); for (const x of k2.filter(x => x.loai_cau === 'tu_luan')) console.log('-', x.ma_cau, x.de.slice(0, 90), '|', x.noi_dung.slice(0, 160).replace(/\n/g, ' '))
