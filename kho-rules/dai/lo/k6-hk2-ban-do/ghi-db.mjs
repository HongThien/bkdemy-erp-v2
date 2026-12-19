// GHI bản đồ Đại 6 HK2 lên ERP. Thùy 19/12: "Ghi lên ERP" (câu hỏi: ghi bản đồ này, gồm cả xoá 3 dạng trống).
//   node ghi-db.mjs          thử trong giao dịch rồi ROLLBACK
//   node ghi-db.mjs --ghi    COMMIT (sao lưu db-truoc.json, mã mới ở ma-moi.json)
// Không chuyển câu nào. Lý thuyết + ví dụ của 3 dạng bỏ nối vào dạng nhận, không mất chữ.
import fs from 'node:fs'; import pg from 'pg'; import { PHAN_SO, BO } from './ban-do-moi.mjs'; import { CHU_DE, DANG } from './cay-moi.mjs'
const GHI = process.argv.includes('--ghi'), U = f => new URL(f, import.meta.url), dung = (dk, l) => { if (!dk) throw new Error(l) }
const PS = 'NCD00288', XOA = Object.keys(BO)
const env = fs.readFileSync(U('../../../../.env'), 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: env }); await c.connect(); const q = async (s, p = []) => (await c.query(s, p)).rows, t0 = Date.now()
await c.query('begin'); await c.query("set local statement_timeout='30s'"); await c.query("set local lock_timeout='5s'")
dung(!fs.existsSync(U('ma-moi.json')), 'đã ghi rồi (ma-moi.json)')
const doc = () => q(`select d.*, n.chuyen_de_id from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id where n.chu_de_id = $1 order by n.chuyen_de_id, n.thu_tu, d.thu_tu`, [PS]), docNhom = () => q(`select * from dai_bdm_nhom where chu_de_id = $1 order by chuyen_de_id, thu_tu`, [PS])
const cau = async ids => ({ gan: await q(`select * from dai_bdm_gan_cau where dang_bai_id = any($1) order by ma_cau`, [ids]), dx: await q(`select * from dai_bdm_de_xuat where dang_bai_id = any($1) or dang_bai_id_2 = any($1) order by ma_cau`, [ids]) })
const truoc = await doc(), nhomTruoc = await docNhom(), T = new Map(truoc.map(d => [d.id, d])), cauTruoc = await cau([...T.keys()])
const k6 = () => q(`select id, ten, thu_tu from dai_bdm_chu_de where khoi = '6' and kho = 'dai' order by thu_tu, id`), cdTruoc = await k6()
for (const x of CHU_DE) dung(!cdTruoc.some(c => c.ten === x.ten), 'đã có chủ đề ' + x.ten)
// bản đồ trên ERP phải còn y như lúc chụp
const chup = JSON.parse(fs.readFileSync(U('../k6-hk2-nguon/cay.json'), 'utf8')).filter(b => b.cd === PS && b.dang); dung(chup.length === truoc.length, `số dạng ${chup.length} ≠ ${truoc.length}`)
for (const b of chup) dung(T.get(b.dang)?.ten === b.dang_ten && T.get(b.dang).nhom_id === b.nhom && T.get(b.dang).mo_ta === (b.mo_ta || ''), b.dang + ' đã đổi trên ERP từ lúc chụp')
// dạng sắp xoá: không câu, không đề xuất, không chỗ nào trỏ tới (mọi cột chữ tên có "dang", ref_ma, nut)
const troi = async () => { const cot = await q(`select c.table_name t, c.column_name k from information_schema.columns c join information_schema.tables b using (table_schema, table_name) where c.table_schema = 'public' and b.table_type = 'BASE TABLE' and (c.column_name ~ 'dang' or c.column_name in ('ref_ma', 'nut')) and c.data_type in ('text', 'character varying', 'ARRAY') and c.table_name !~ '^(dai_bdm_dang_bai|.*log)$'`), ra = []
  for (const x of cot) { const r = await q(`select count(*)::int n from "${x.t}" where "${x.k}"::text ~ $1`, [XOA.join('|')]); if (r[0].n) ra.push(`${x.t}.${x.k}: ${r[0].n}`) } return [cot.length, ra] }
if (!GHI) { const [n, ra] = await troi(); console.log('soát', n, 'cột, chỗ còn trỏ dạng sắp xoá:', ra.join(' · ') || 'không'); dung(!ra.length, 'còn chỗ trỏ') }
if (GHI) fs.writeFileSync(U('db-truoc.json'), JSON.stringify({ luc: new Date().toISOString(), chu_de: cdTruoc, nhom: nhomTruoc, dang: truoc, ...cauTruoc }, null, 1))
const t1 = Date.now(), ma = {}, them = async (nhom, ten, mt, tt) => { dung(!/\$/.test(ten) && mt && !/STP-|DL-|PSX/.test(mt), 'tên / mô tả ' + ten + ': ' + mt); return (await q(`insert into dai_bdm_dang_bai(nhom_id, ten, mo_ta, thu_tu) values ($1,$2,$3,$4) returning id`, [nhom, ten, mt, tt]))[0].id }
// 1. nội dung của dạng bỏ nối vào dạng nhận, rồi xoá dạng bỏ
for (const [tu, den] of Object.entries(BO)) { const a = T.get(den), b = T.get(tu); dung(!['vi_du_file_url', 'ly_thuyet_file_url'].some(k => b[k]), tu + ' có tệp kèm'); const noi = k => [a[k].trim(), b[k].trim()].filter(Boolean).join('\n\n'); await q(`update dai_bdm_dang_bai set ly_thuyet = $2, vi_du = $3 where id = $1`, [den, noi('ly_thuyet'), noi('vi_du')]) }
{ const con = await cau(XOA); dung(!con.gan.length && !con.dx.length, 'còn câu ở dạng sắp xoá'); const r = await q(`delete from dai_bdm_dang_bai where id = any($1) returning id, ten`, [XOA]); dung(r.length === XOA.length, 'xoá thiếu'); console.log('xoá', r.map(x => x.id + ' ' + x.ten).join(' · ')) }
// 2. Phân số: nhóm (tên, thứ tự), dạng (thêm, tên, mô tả, thứ tự)
for (const ch of PHAN_SO) { const ncu = nhomTruoc.find(n => n.id === ch.nhom[0].ma); dung(ncu, ch.ten); let i = 0
  for (const n of ch.nhom) { i++; const cu = nhomTruoc.find(x => x.id === n.ma); let id = n.ma
    if (!cu) { id = (await q(`insert into dai_bdm_nhom(chu_de_id, chuyen_de_id, ten, thu_tu) values ($1,$2,$3,$4) returning id`, [PS, ncu.chuyen_de_id, n.ten, i]))[0].id; ma[n.ma] = id; console.log('nhóm thêm', id, n.ten) }
    else { dung(cu.chuyen_de_id === ncu.chuyen_de_id, n.ma + ' khác chuyên đề'); if (cu.thu_tu !== i || (n.ten && n.ten !== cu.ten)) { await q(`update dai_bdm_nhom set ten = $2, thu_tu = $3 where id = $1`, [id, n.ten || cu.ten, i]); console.log('nhóm sửa', id, cu.ten, n.ten && n.ten !== cu.ten ? '→ ' + n.ten : '', 'thứ tự', cu.thu_tu, '→', i) } }
    let j = 0; for (const [d, ten, mt] of n.dang) { j++; const e = T.get(d)
      if (!e) { ma[d] = await them(id, ten, mt, j); console.log('thêm', ma[d], ten); continue }
      dung(e.nhom_id === id, d + ' khác nhóm'); const s = [ten || e.ten, mt || e.mo_ta, j]; if (s[0] !== e.ten || s[1] !== e.mo_ta || s[2] !== e.thu_tu) { await q(`update dai_bdm_dang_bai set ten = $2, mo_ta = $3, thu_tu = $4 where id = $1`, [d, ...s]); if (s[0] !== e.ten) console.log('tên', d, '«' + e.ten + '» → «' + s[0] + '»') } } } }
// 3. hai chủ đề mới
const TEN = new Map(DANG.map(d => [d.ma, d.ten])), gon = s => s.replace(/(STP-[A-D]\d\.\d)/g, m => { dung(TEN.has(m), 'mã lạ ' + m); return TEN.get(m) }).replace('nhóm STP-A3', 'nhóm Làm tròn và ước lượng')
let tt = Math.max(...cdTruoc.map(x => x.thu_tu))
for (const cd of CHU_DE) { const id = (await q(`insert into dai_bdm_chu_de(khoi, ten, thu_tu, nhanh) values ('6',$1,$2,'toan') returning id`, [cd.ten, ++tt]))[0].id; ma[cd.ma] = id; console.log('chủ đề', id, cd.ten); let a = 0
  for (const ch of cd.chuyen_de) { const h = (await q(`insert into dai_bdm_chuyen_de(ten) values ($1) returning id`, [ch.ten]))[0].id; ma[`${cd.ma}/${ch.ten}`] = h; await q(`insert into dai_bdm_o(chu_de_id, chuyen_de_id, thu_tu) values ($1,$2,$3)`, [id, h, ++a]); let b = 0
    for (const n of ch.nhom) { const ni = (await q(`insert into dai_bdm_nhom(chu_de_id, chuyen_de_id, ten, thu_tu) values ($1,$2,$3,$4) returning id`, [id, h, n.ten, ++b]))[0].id; ma[n.ma] = ni; let k = 0
      for (const [m, ten, nhan, khac] of n.dang) ma[m] = await them(ni, ten, gon([nhan, khac].filter(Boolean).join(' ')), ++k) } } }
// kiểm
const sau = await doc(), cauSau = await cau(sau.map(d => d.id)), soMoi = PHAN_SO.flatMap(h => h.nhom.flatMap(n => n.dang)).length; dung(sau.length === soMoi, `Phân số ${sau.length} ≠ ${soMoi}`)
for (const k of ['gan', 'dx']) dung(JSON.stringify(cauSau[k]) === JSON.stringify(cauTruoc[k]), 'câu đổi ở ' + k)
const chu = l => l.reduce((t, d) => t + (d.ly_thuyet + d.vi_du).replace(/\s/g, '').length, 0); dung(chu(sau) === chu(truoc), 'lý thuyết / ví dụ bị hụt')
const cay = await q(`select c.ten cd, h.ten ch, n.ten nh, d.ten, d.id from dai_bdm_o o join dai_bdm_chu_de c on c.id = o.chu_de_id join dai_bdm_chuyen_de h on h.id = o.chuyen_de_id join dai_bdm_nhom n on n.chu_de_id = c.id and n.chuyen_de_id = h.id join dai_bdm_dang_bai d on d.nhom_id = n.id where c.id = any($1) order by c.thu_tu, o.thu_tu, n.thu_tu, d.thu_tu`, [[PS, ma.STP, ma.DL]])
const can = [...PHAN_SO.flatMap(h => h.nhom.flatMap(n => n.dang.map(d => ma[d[0]] || d[0]))), ...DANG.map(d => ma[d.ma])]; dung(JSON.stringify(cay.map(x => x.id)) === JSON.stringify(can), 'thứ tự cây khác bản duyệt')
console.log('Phân số', truoc.length, '→', sau.length, '· hai chủ đề mới', DANG.length, 'dạng · gán', cauSau.gan.length, '· đề xuất', cauSau.dx.length)
await c.query('set constraints all immediate'); console.log('ghi mất', Date.now() - t1, 'ms')
await c.query(GHI ? 'commit' : 'rollback'); if (GHI) fs.writeFileSync(U('ma-moi.json'), JSON.stringify(ma, null, 1)); console.log(GHI ? 'ĐÃ GHI' : 'THỬ (rollback)'); await c.end()
