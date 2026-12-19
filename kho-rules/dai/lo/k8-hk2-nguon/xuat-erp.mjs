// BƯỚC 2 — câu ĐẠI (và câu HÌNH CHÓP nằm ở kho Hình) của mọi đề / đề cương HÀ NỘI lớp 8 học kì 2 trong Kho đề thi. CHỈ ĐỌC DB.
//   node kho-rules/dai/lo/k8-hk2-nguon/xuat-erp.mjs   ⇒ de.json (danh sách đề) + erp.json (mỗi mã câu một dòng, đủ nguồn)
import pg from 'pg'
import fs from 'node:fs'
const R = 'kho-rules/dai/lo/k8-hk2-nguon/'
// Đề lấy từ tuyển tập tailieumontoan (tên không ghi "ha-noi" trong tệp) mà trường chắc chắn ở Hà Nội
const THEM = ['56225cd7', '8ca7ced3', '9c5ce6fc', '0a0ee900', '406ebec7', '33b4440b', '59902bc6', 'fbc0316c']
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only'); await c.query(`set local statement_timeout='180s'`)
const q = async (s, p) => (await c.query(s, p)).rows
const tl = await q(`select id, ten, cau_hinh->'deThi'->>'file' tep, public._de_thi_nam_hoc(cau_hinh,ten) nam from tai_lieu where loai='de_thi' and mon='Toán' and khoi='8' and xoa_at is null`).catch(async () => { await c.query('rollback'); await c.query('begin read only'); return q(`select id, ten, cau_hinh->'deThi'->>'file' tep, public._de_thi_nam_hoc(cau_hinh,ten) nam from tai_lieu where loai='de_thi' and mon='Toán' and khoi='8'`) })
const HK1 = /hoc-k[iy]-1|giua-k[iy]-1|cuoi-k[iy]-1|-hki-|-k[iy]-1-/
const de = tl.filter((t) => (/toanmath .*(CKII|GKII)\//.test(t.tep ?? '') && /ha-noi/.test(t.tep) && !HK1.test(t.tep)) || THEM.includes(t.id.slice(0, 8)))
  .map((t) => { const dc = /Đề cương|ôn tập|Hướng dẫn|Nội dung/i.test(t.ten) && !/Đề ôn tập kiểm tra|Đề kiểm tra/.test(t.ten); const giua = /giữa/i.test(t.ten)
    return { id: t.id, ten: t.ten, tep: t.tep, nam: t.nam, loai: (dc ? 'dc-' : 'de-') + (giua ? 'gk2' : 'ck2') } }).sort((a, b) => a.loai.localeCompare(b.loai) || a.nam - b.nam || a.ten.localeCompare(b.ten))
const CAU = new Map(), hinhKhac = {}
for (const d of de) {
  const ds = await q(`select c.stt, c.phan_tieu_de, c.ma_cau, c.kho, c.diem from fn_de_thi_cau($1) c where not c.xoa`, [d.id])
  d.so_cau = ds.length; d.dai = ds.filter((x) => x.kho === 'dai').length
  for (const x of ds) { if (x.kho !== 'dai' && x.kho !== 'hinh_hoc') { hinhKhac[x.kho] = (hinhKhac[x.kho] ?? 0) + 1; continue }
    const o = CAU.get(x.ma_cau) ?? { ma_cau: x.ma_cau, kho: x.kho, nguon: [] }; o.nguon.push({ de: d.id.slice(0, 8), stt: x.stt, phan: x.phan_tieu_de }); CAU.set(x.ma_cau, o) }
}
for (const kho of ['dai', 'hinh_hoc']) { const ma = [...CAU.values()].filter((x) => x.kho === kho).map((x) => x.ma_cau)
  for (const r of await q(`select to_jsonb(q) j from ${kho}_cau_hoi q where ma_cau = any($1)`, [ma])) { const j = r.j, o = CAU.get(j.ma_cau)
    Object.assign(o, { loai: j.loai_cau, de: j.noi_dung, lua_chon: j.lua_chon ?? undefined, menh_de: j.menh_de ?? undefined, dap_an: j.dap_an ?? undefined, loi_giai: j.loi_giai ?? undefined, anh_de: j.anh_de ?? undefined, da_duyet: j.da_duyet, dang_cu: j.dang_chinh ?? undefined }) } }
const dai = [...CAU.values()].filter((x) => x.kho === 'dai').map((x) => x.ma_cau)
for (const r of await q(`select x.ma, m.id, m.loai, (select g.nguon from dai_bdm_gan_cau g where g.ma_cau=x.ma) nguon from unnest($1::text[]) x(ma) cross join lateral public._de_thi_dang_moi('dai', x.ma) m where m.id is not null`, [dai])) Object.assign(CAU.get(r.ma), { da_gan: r.id, gan_nguon: r.nguon ?? 'doi_ung' })
for (const r of await q(`select * from dai_bdm_de_xuat where ma_cau = any($1)`, [dai])) CAU.get(r.ma_cau).de_xuat_cu = { ...r, ma_cau: undefined }
for (const r of await q(`select * from kho_cau_trung where kho in ('dai','hinh_hoc') and ma_cau = any($1) and go_at is null`, [[...CAU.keys()]])) CAU.get(r.ma_cau).nhom_trung = r.nhom
await c.query('rollback'); await c.end()
// kho Hình: chỉ giữ câu có hình chóp
const ra = [...CAU.values()].filter((x) => x.kho === 'dai' || /chóp/i.test([x.de, JSON.stringify(x.lua_chon ?? ''), JSON.stringify(x.menh_de ?? '')].join(' ')))
fs.writeFileSync(R + 'de.json', JSON.stringify(de, null, 1)); fs.writeFileSync(R + 'erp.json', JSON.stringify(ra, null, 1))
const T = {}; for (const d of de) { const k = `${d.loai} ${d.nam}`; T[k] ??= [0, 0]; T[k][0]++; T[k][1] += d.dai }
console.log(de.length, 'đề', T, '· câu Đại', ra.filter((x) => x.kho === 'dai').length, '· câu chóp ở kho Hình', ra.filter((x) => x.kho !== 'dai').length, '· kho khác', hinhKhac)
console.log('đã có dạng', ra.filter((x) => x.da_gan).length, '· theo nguồn', Object.entries(Object.groupBy(ra.filter((x) => x.da_gan), (x) => x.gan_nguon)).map(([k, v]) => k + ' ' + v.length).join(', '), '· đề xuất cũ', ra.filter((x) => x.de_xuat_cu).length, '· có nhóm trùng', ra.filter((x) => x.nhom_trung).length, '· có ảnh đề', ra.filter((x) => x.anh_de).length)
console.log('loại', Object.entries(Object.groupBy(ra, (x) => x.loai)).map(([k, v]) => k + ' ' + v.length).join(', '))
