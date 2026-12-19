// Chụp bản đồ các chủ đề học kì 2 lớp 8 từ DB (CHỈ ĐỌC) → ban-do.json
import fs from 'node:fs'; import pg from 'pg'
const url = process.env.DATABASE_URL_RO ?? fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: url, statement_timeout: 60000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
const r = (await c.query(`select cd.id cd, cd.ten cd_ten, cd.thu_tu cd_tt, ch.id ch, ch.ten ch_ten, o.thu_tu ch_tt, n.id nhom, n.ten nhom_ten, n.thu_tu n_tt, n.mo_ta n_mo_ta, n.ly_thuyet n_ly_thuyet, d.id dang, d.ten, d.thu_tu d_tt, d.mo_ta, d.ly_thuyet, d.vi_du, d.muc_do
 from dai_bdm_nhom n join dai_bdm_chu_de cd on cd.id=n.chu_de_id join dai_bdm_chuyen_de ch on ch.id=n.chuyen_de_id left join dai_bdm_o o on o.chu_de_id=n.chu_de_id and o.chuyen_de_id=n.chuyen_de_id left join dai_bdm_dang_bai d on d.nhom_id=n.id
 where cd.id = any($1) order by array_position(array['NCD00280','NCD00281','NCD00282','NCD00283','NCD00279'], cd.id::text), o.thu_tu, n.thu_tu, d.thu_tu`, [['NCD00280', 'NCD00281', 'NCD00282', 'NCD00283', 'NCD00279']])).rows
await c.end(); fs.writeFileSync('kho-rules/dai/lo/k8-hk2-ban-do/ban-do.json', JSON.stringify(r, null, 1)); console.log(r.length, 'dạng')
