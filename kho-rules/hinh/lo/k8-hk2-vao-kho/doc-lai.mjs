// Đọc lại DB sau khi ghi: chữ từng ý, ảnh từng byte, chờ duyệt. --nhan: ghi nhãn nguồn hình ve_moi cho ý chưa có nhãn (gan_hinh không tự ghi khi gắn vào bài nhiều ý).
import fs from 'node:fs'
import pg from 'pg'
import { ghiNhanHinh } from '../../../../scripts/kho/so-hinh.mjs'
const DAY = new URL('./', import.meta.url), J = (f) => JSON.parse(fs.readFileSync(new URL(f, DAY), 'utf8')), M = J('ma.json'), B = J('bai.json'), L = []
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, statement_timeout: 30000 }); await c.connect(); if (!process.argv.includes('--nhan')) await c.query('set default_transaction_read_only=on')
const doc = async () => (await c.query(`select c.*, b.loi_dan, b.anh_de ab, (select string_agg(n.nguon, ',') from kho_hinh_nguon n where n.kho='hinh_hoc' and n.ma_cau=c.ma_cau and n.url=c.anh_de) nhan from hinh_hoc_cau_hoi c join hinh_hoc_bai_y b on b.ma_bai_y=c.bai_y where c.bai_y=any($1) and c.xoa_at is null order by c.ma_cau`, [M.map((m) => m.bai)])).rows
let r = await doc()
if (process.argv.includes('--nhan')) { await c.query('begin'); for (const x of r) if (!x.nhan && x.anh_de) await ghiNhanHinh(c, { kho: 'hinh_hoc', ma_cau: x.ma_cau, url: x.anh_de, nguon: 've_moi' }); await c.query('commit'); r = await doc() }
for (const m of M) { const b = B.find((x) => x.id === m.id), k = r.filter((x) => x.bai_y === m.bai); if (k.length !== b.y.length) L.push(m.id + ' số ý')
  for (const x of k) { const y = b.y.find((v) => v.nhan === x.nhan_y); if (m.y[x.nhan_y] !== x.ma_cau || x.loi_dan !== b.loi_dan || x.cau_hoi_y !== y.hoi || !x.noi_dung.startsWith(b.loi_dan) || !x.noi_dung.endsWith(y.hoi)) L.push(x.ma_cau + ' chữ'); if (x.da_duyet || x.loi_giai || x.dap_an || x.dang_chinh !== 'HH08000000') L.push(x.ma_cau + ' trạng thái'); if (!x.anh_de || x.anh_de !== x.ab) L.push(x.ma_cau + ' ảnh'); if (x.nhan !== 've_moi') L.push(x.ma_cau + ' nhãn hình ' + x.nhan) }
  if (k[0]?.ab) { const a = Buffer.from(await (await fetch(k[0].ab)).arrayBuffer()); if (!a.equals(fs.readFileSync(new URL(`anh/${m.id}.png`, DAY)))) L.push(m.bai + ' ảnh lệch byte') } }
console.log(M.length, 'bài ·', r.length, 'ý · lệch:', L.length ? L : 0); console.log(M.map((m) => `${m.id} ${m.bai} ${Object.values(m.y).join(' ')}`).join('\n')); await c.end()
