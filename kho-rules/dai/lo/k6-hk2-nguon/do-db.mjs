// Đo DB cho Đại 6 HK2 (chỉ đọc). node --env-file=.env kho-rules/dai/lo/k6-hk2-nguon/do-db.mjs
import pg from 'pg'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO || process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect()
await c.query('set default_transaction_read_only=on')
const q = async (t, s, p) => { console.log('\n## ' + t); console.log((await c.query(s, p)).rows.map(r => Object.values(r).join(' | ')).join('\n')) }
await q('cột', `select table_name, string_agg(column_name, ',' order by ordinal_position) from information_schema.columns where table_name in ('dai_bdm_chu_de','dai_bdm_chuyen_de','dai_bdm_o','dai_bdm_nhom','dai_bdm_dang_bai','dai_bdm_dang','dai_bdm_gan_cau','dai_bdm_de_xuat','dai_bdm_cau_thieu_dang','tai_lieu','dai_cau_hoi','tai_lieu_cau','tai_lieu_phan') group by 1`)
await q('chủ đề K6', `select * from dai_bdm_chu_de where khoi like '6%'`)
await q('đề K6 học kì 2', `select id, ten, created_at::date from tai_lieu where khoi like '6%' and mon='Toán' and ten ~* 'kì (2|ii)|kỳ (2|ii)|HK ?(2|II)|GK ?II|CK ?II|giữa kì 2' order by ten`)
await c.end()
