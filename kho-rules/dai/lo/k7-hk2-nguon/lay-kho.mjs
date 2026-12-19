// Lấy mọi câu Đại của đề giữa kì 2, cuối kì 2, đề cương kì 2 Toán 7 HÀ NỘI (từ năm học 2023–2024) ở Kho đề thi ERP. CHỈ ĐỌC.
// node kho-rules/dai/lo/k7-hk2-nguon/lay-kho.mjs  → tai-lieu.json (mọi đề kì 2, có cờ ha_noi) + kho.json (câu của đề Hà Nội) + khac.json (câu của đề ngoài Hà Nội, chỉ dùng khi dạng thiếu câu)
import fs from 'node:fs'; import pg from 'pg'
const O = 'kho-rules/dai/lo/k7-hk2-nguon/'
const url = process.env.DATABASE_URL_RO ?? fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: url, statement_timeout: 120000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
// Đề Hà Nội mà tên không có chữ "Hà Nội" (đối chiếu quận / huyện trong tên)
const HN_THEM = new Set(['51a893d5', '1362a3cf', '429ed196', 'e1bd69bf', '2c9761d9', 'c295119a', '4ff4be68', '19714802', '9a6fce18', '75f2462c'])
const tl = (await c.query(`select id, ten, public._de_thi_nam_hoc(cau_hinh, ten) nam, cau_hinh->'deThi'->>'file' file, cau_hinh->'deThi'->>'kieu' kieu from tai_lieu where loai='de_thi' and mon='Toán' and khoi='7' order by ten`)).rows
  .filter((t) => /(kì|kỳ) (2|II)\b/.test(t.ten))
  .map((t) => ({ ...t, ma: t.id.slice(0, 8), loai: /đề cương|ôn tập/i.test(t.ten) && !/^Đề (kiểm|thi|khảo)/i.test(t.ten) ? 'DC' : /giữa/i.test(t.ten) ? 'GK2' : 'CK2', cuoi: /giữa/i.test(t.ten) ? 'GK2' : 'CK2', ha_noi: /Hà Nội|Amsterdam/i.test(t.ten) || HN_THEM.has(t.id.slice(0, 8)) }))
for (const t of tl) t.dung = t.ha_noi && t.nam >= 2023
const cau = (await c.query(`select t.id de, x.stt, x.phan_tieu_de, x.kho, x.ma_cau, x.da_duyet, q.loai_cau, q.noi_dung, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, q.anh_de, q.bai_y, q.muc_cau,
    (select string_agg(m.id, ',') from public._de_thi_dang_moi('dai', x.ma_cau) m) dang,
    g.nguon gan_nguon, g.dang_bai_id gan, d.dang_bai_id dx, d.chac dx_chac, d.dang_bai_id_2 dx2, th.ly_do thieu, k.nhom nhom_trung, s.chu_de_id ds_cd
  from unnest($1::uuid[]) t(id) cross join lateral public.fn_de_thi_cau(t.id) x left join dai_cau_hoi q on q.ma_cau=x.ma_cau and x.kho='dai'
  left join dai_bdm_gan_cau g on g.ma_cau=q.ma_cau left join dai_bdm_de_xuat d on d.ma_cau=q.ma_cau left join dai_bdm_cau_thieu_dang th on th.ma_cau=q.ma_cau
  left join kho_cau_trung k on k.kho='dai' and k.ma_cau=q.ma_cau and k.go_at is null left join dai_bdm_kho_ds s on s.ma_cau=q.ma_cau
  where not x.xoa order by t.id, x.stt`, [tl.map((t) => t.id)])).rows
await c.end()
const D = new Map(tl.map((t) => [t.id, t]))
for (const t of tl) { const a = cau.filter((x) => x.de === t.id); t.so_dai = a.filter((x) => x.kho === 'dai').length; t.so_khac = a.length - t.so_dai }
const dai = cau.filter((x) => x.kho === 'dai').map((x) => ({ ...x, de: D.get(x.de).ma }))
const hn = new Set(tl.filter((t) => t.dung).map((t) => t.ma))
fs.writeFileSync(O + 'tai-lieu.json', JSON.stringify(tl, null, 1))
fs.writeFileSync(O + 'kho.json', JSON.stringify(dai.filter((x) => hn.has(x.de)), null, 1))
fs.writeFileSync(O + 'khac.json', JSON.stringify(dai.filter((x) => !hn.has(x.de)).map(({ loi_giai, ...x }) => x)))
const a = dai.filter((x) => hn.has(x.de)), m = new Map(a.map((x) => [x.ma_cau, x]))
console.log(`${tl.length} tài liệu kì 2 · Hà Nội từ 2023: ${hn.size} · lượt câu Đại ${a.length} · mã khác nhau ${m.size} · có dạng ${[...m.values()].filter((x) => x.dang).length} · đã duyệt ${[...m.values()].filter((x) => x.da_duyet).length}`)
const b = {}; for (const t of tl.filter((t) => t.dung)) { const k = `${t.loai}·${t.cuoi}·${t.nam}`; b[k] ??= [0, 0]; b[k][0]++; b[k][1] += t.so_dai } console.table(b)
// đối chiếu PDF ở Downloads
const G = 'C:/Users/Admin/Downloads/', co = new Set(tl.map((t) => (t.file ?? '').split('/').pop())); const thieu = []
for (const f of ['GKII', 'CKII', 'Đề cương/GKII', 'Đề cương/CKII']) for (const n of fs.readdirSync(G + f).filter((x) => /toan-7.*\.pdf$/.test(x))) if (!co.has(n)) thieu.push(f + '/' + n)
console.log('PDF chưa thấy theo tên tệp:', thieu.length); console.log(thieu.join('\n'))
