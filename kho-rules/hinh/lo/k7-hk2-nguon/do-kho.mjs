// Đo nguồn Hình 7 học kì 2 đang có trong ERP (chỉ đọc). node --env-file=.env kho-rules/hinh/lo/k7-hk2-nguon/do-kho.mjs
import pg from 'pg'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO || process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect()
await c.query('set default_transaction_read_only=on')
const q = async (t, s, p) => { console.log('\n## ' + t); console.table((await c.query(s, p)).rows) }
await q('bài học Hình 7', `select b.ma_bai, left(b.ten_bai,60) ten, b.chu_de_id cd, (select count(*) from hinh_hoc_cau_hoi c where c.dang_chinh=b.ma_bai and c.xoa_at is null and c.bai_y is null)::int cau_don, (select count(*) from hinh_hoc_bai_y y where y.dang_chinh=b.ma_bai and y.xoa_at is null)::int bai_y, (select count(*) from hinh_hoc_cau_hoi c where c.dang_chinh=b.ma_bai and c.xoa_at is null and c.bai_y is not null)::int y, (select length(noi_dung) from hinh_hoc_bai_ly_thuyet l where l.ma_bai=b.ma_bai) lt from hinh_hoc_bai b where b.khoi like '7%' order by 1`)
const HK2 = `(trọng tâm|trung tuyến|trực tâm|đồng quy|cách đều|đường xiên|hình chiếu|đường cao|bất đẳng thức|ba đường|so sánh|giao điểm (của )?(ba|các|hai) (đường|tia))`
await q('HH07000000: dấu hiệu kì 2', `select (bai_y is not null) co_bai_y, loai_cau, da_duyet, count(*)::int n, count(*) filter (where noi_dung ~* $1)::int hk2 from hinh_hoc_cau_hoi where dang_chinh='HH07000000' and xoa_at is null group by 1,2,3 order by 1,2,3`, [HK2])
await q('đề / đề cương Toán 7 theo tên', `select loai, cau_hinh->>'kieu' kieu, count(*)::int n, count(*) filter (where ten ~* 'học kì (2|ii)|học kỳ (2|ii)|HK ?(2|II)|GK ?II|CK ?II|kì 2')::int hk2 from tai_lieu where khoi like '7%' and mon='Toán' and loai in ('de_thi','chuyen_de') group by 1,2`)
await q('tên đề kì 2', `select id, left(ten,110) ten, created_at::date d from tai_lieu where khoi like '7%' and loai='de_thi' and ten ~* 'học kì (2|ii)|học kỳ (2|ii)|HK ?(2|II)|GK ?II|CK ?II|kì 2' order by ten`)
await q('mô hình 7', `select ma, left(ten,70) ten, phan, vai, la_mo_hinh from hinh_mo_hinh where khoi='7' order by ma limit 80`)
await c.end()
