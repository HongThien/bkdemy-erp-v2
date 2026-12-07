// Xuất đầu vào phân dạng HÌNH K8 — câu đề thi/đề cương cuối kì I còn ở HH08000000 (CHỈ ĐỌC DB). 07/12.
//   node --input-type=module < kho-rules/hinh/lo/k8-ck0712/xuat.mjs   (cwd = repo; đọc ma-cau.json cùng thư mục)
import pg from 'pg'; import fs from 'node:fs'; import path from 'node:path'
const GOC = 'kho-rules/hinh/lo/k8-ck0712'
const env = fs.readFileSync('.env','utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g,'')
const c = new pg.Client({connectionString: process.env.DATABASE_URL_RO ?? env}); await c.connect(); await c.query('begin read only')
const ma = JSON.parse(fs.readFileSync(path.join(GOC,'ma-cau.json'),'utf8'))
const bai = (await c.query(`select b.ma_bai, b.ten_bai, cd.ten chu_de, b.mo_ta, b.vi_du, l.noi_dung lt
  from hinh_hoc_bai b left join dai_bdm_chu_de cd on cd.id=b.chu_de_id left join hinh_hoc_bai_ly_thuyet l on l.ma_bai=b.ma_bai
  where b.khoi='8' and b.ma_bai not in ('HH08000000','HH00066','HH00139','HH00111') order by cd.thu_tu nulls last, b.thu_tu, b.ma_bai`)).rows
const cat = (s,n) => { s=(s??'').replace(/\s+\n/g,'\n').trim(); return s.length>n ? s.slice(0,n)+' …' : s }
let md = `# Bảng đích Hình khối 8 — ${bai.length} bài (Hình–Học)\n\n> Không có trong bảng: HH00139 "Ôn thi giữa kì I", HH00111 "Ôn tập chương Tứ giác" (bài gom, không phải đích).\n\n`
let cd0
for (const b of bai) {
  if (b.chu_de !== cd0) { md += `\n## Chủ đề: ${b.chu_de}\n\n`; cd0 = b.chu_de }
  md += `### ${b.ma_bai} · ${b.ten_bai.trim()}\n\n- Mô tả: ${cat(b.mo_ta,1500) || '(trống)'}\n- Lý thuyết: ${cat(b.lt,4000) || '(trống)'}\n- Ví dụ: ${cat(b.vi_du,1200) || '(trống)'}\n\n`
}
fs.writeFileSync(path.join(GOC,'dich.md'), md)
const cau = (await c.query(`select q.ma_cau, q.loai_cau loai, q.noi_dung de, q.lua_chon, q.dap_an, q.loi_giai, (q.anh_de is not null) co_hinh,
   (select t.ten from tai_lieu_cau tc join tai_lieu_phan p on p.id=tc.phan_id join tai_lieu t on t.id=p.tai_lieu_id where tc.ma_cau=q.ma_cau order by t.created_at limit 1) nguon
  from hinh_hoc_cau_hoi q where q.ma_cau = any($1) and q.dang_chinh='HH08000000' and q.xoa_at is null order by q.ma_cau`, [ma])).rows
await c.query('rollback'); await c.end()
const ra = cau.map(r => ({ ma_cau: r.ma_cau, loai: r.loai, nguon: r.nguon, de: r.de, ...(r.lua_chon ? {lua_chon: r.lua_chon} : {}), dap_an: cat(r.dap_an,400), loi_giai: cat(r.loi_giai,2500), co_hinh: r.co_hinh }))
const LO = 64
for (let i=0;i*LO<ra.length;i++) fs.writeFileSync(path.join(GOC,`lo-${String(i+1).padStart(2,'0')}.json`), JSON.stringify(ra.slice(i*LO,(i+1)*LO),null,1))
console.log('bài đích', bai.length, '· câu', ra.length, '· lô', Math.ceil(ra.length/LO))
