// Cây bản đồ Đại lớp 6 + số câu đã gán (chỉ đọc) → cay.json. node --env-file=.env kho-rules/dai/lo/k6-hk2-nguon/cay.mjs
import fs from 'node:fs'; import pg from 'pg'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO || process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
const r = (await c.query(`select cd.id cd, cd.ten cd_ten, cd.thu_tu cd_tt, o.thu_tu o_tt, ch.id ch, ch.ten ch_ten, n.id nhom, n.ten nhom_ten, n.thu_tu n_tt, n.mo_ta nhom_mo_ta, length(coalesce(n.ly_thuyet,'')) nhom_lt, d.id dang, d.ten dang_ten, d.thu_tu d_tt, d.mo_ta, d.muc_do, d.bac_toi_thieu, length(coalesce(d.ly_thuyet,'')) lt, length(coalesce(d.vi_du,'')) vd,
 (select count(*)::int from dai_bdm_gan_cau g where g.dang_bai_id=d.id) gan, (select count(*)::int from dai_bdm_de_xuat g where g.dang_bai_id=d.id) de_xuat
 from dai_bdm_chu_de cd join dai_bdm_o o on o.chu_de_id=cd.id join dai_bdm_chuyen_de ch on ch.id=o.chuyen_de_id left join dai_bdm_nhom n on n.chu_de_id=cd.id and n.chuyen_de_id=ch.id left join dai_bdm_dang_bai d on d.nhom_id=n.id
 where cd.khoi='6' and cd.nhanh='toan' order by cd.thu_tu, o.thu_tu, n.thu_tu, d.thu_tu`)).rows
fs.writeFileSync(new URL('cay.json', import.meta.url), JSON.stringify(r)); await c.end()
let a = '', b = '', k = ''
for (const x of r) { if (x.cd !== a) console.log('\n# ' + x.cd, x.cd_ten), a = x.cd; if (x.cd !== 'NCD00288') { if (x.ch + x.cd !== b) console.log('  ', x.ch, x.ch_ten), b = x.ch + x.cd; continue }
  if (x.ch !== b) console.log('## ' + x.ch, x.ch_ten), b = x.ch; if (x.nhom !== k) console.log('  - ' + x.nhom, x.nhom_ten, '· lt', x.nhom_lt), k = x.nhom; console.log('      ' + x.dang, x.dang_ten, '·', x.muc_do, '· lt', x.lt, 'vd', x.vd, 'gán', x.gan, 'đx', x.de_xuat) }
