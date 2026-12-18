// Gom mọi bài Hình 9 về một danh sách để lọc trùng — CHỈ ĐỌC DB (begin read only), ghi ra bai.json.
//   node kho-rules/hinh/lo/k9-hk2-loc-trung/gom.mjs   (chạy từ gốc repo)
// Đơn vị = BÀI (cả đề dẫn + mọi ý). Nguồn: g (kho ERP, đề GK2 + thi thử) · k (kho máy) · b (Bộ đề 9) · w (mạng) · d (các bài Hình 9 khác đang ở ERP).
import fs from 'node:fs'
import pg from 'pg'
const D = 'kho-rules/hinh/lo/k9-hk2-mo-hinh/', R = 'kho-rules/hinh/lo/k9-hk2-loc-trung/'
const doc = (f) => JSON.parse(fs.readFileSync(D + f, 'utf8'))
const tach = (s) => { // tách "a) … b) …" khỏi đề dẫn
  s = s.replace(/\\\[/g, '$').replace(/\r/g, '')
  const m = [...s.matchAll(/(^|\n)\s*(?:\*\*)?(?:[a-h]|[1-9])[).]/g)]
  if (!m.length) return { gt: s.trim(), y: [] }
  const cat = m.map((x) => x.index); return { gt: s.slice(0, cat[0]).trim(), y: cat.map((c, i) => s.slice(c, cat[i + 1]).trim()) }
}
const url = fs.readFileSync('.env', 'utf8').match(/^DATABASE_URL=(.*)$/m)[1].trim().replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } }); await c.connect(); await c.query('begin read only')
const db = (await c.query(`select c.ma_cau, c.noi_dung, c.dang_chinh, c.loai_cau, c.anh_de, c.da_duyet, c.rut_khoi_kho, b.ma_bai_y,
   (select bool_or(x.da_duyet) from hinh_hoc_cau_hoi x where x.bai_y=b.ma_bai_y and x.xoa_at is null) y_duyet,
   (select array_agg(distinct t.ten) from tai_lieu_cau tc join tai_lieu_phan p on p.id=tc.phan_id join tai_lieu t on t.id=p.tai_lieu_id
      where t.loai='de_thi' and (tc.ma_cau=c.ma_cau or tc.ma_cau in (select x.ma_cau from hinh_hoc_cau_hoi x where x.bai_y=b.ma_bai_y))) de
 from hinh_hoc_cau_hoi c join hinh_hoc_bai h on h.ma_bai=c.dang_chinh left join hinh_hoc_bai_y b on b.ma_cau_goc=c.ma_cau and b.xoa_at is null
 where h.khoi='9' and c.xoa_at is null and c.bai_y is null and c.parent_ma_cau is null order by c.ma_cau`)).rows
await c.query('rollback'); await c.end()
const dbMa = new Map(db.map((x) => [x.ma_cau, x])), bai = [], gMa = new Set()
doc('nguon-kho.json').forEach((x, i) => { gMa.add(x.ma); const r = dbMa.get(x.ma); bai.push({ id: `g${i + 1}`, ma: x.ma, bai_y: r?.ma_bai_y ?? null, dang: r?.dang_chinh ?? x.dang, duyet: !!(r?.da_duyet || r?.y_duyet), nguon: r?.de?.length ? r.de : [x.de], anh: !!r?.anh_de, con: !!r, ...tach(x.nd) }) })
const rieng = (f, p) => doc(f).forEach((x, i) => bai.push({ id: p + (i + 1), nguon: [`${x.nguon}${x.vi_tri ? ' — ' + x.vi_tri : ''}`, ...(x.trung ?? [])], loai: x.loai, gt: x.gia_thiet, y: x.y ?? [] }))
rieng('nguon-kho-may.json', 'k'); rieng('nguon-bo-de-9.json', 'b'); rieng('nguon-web.json', 'w')
for (const x of db) if (!gMa.has(x.ma_cau)) bai.push({ id: 'd' + x.ma_cau.slice(3), ma: x.ma_cau, bai_y: x.ma_bai_y, dang: x.dang_chinh, duyet: !!(x.da_duyet || x.y_duyet), rut: x.rut_khoi_kho && !x.ma_bai_y, nguon: x.de ?? [], anh: !!x.anh_de, ...tach(x.noi_dung) })
fs.writeFileSync(R + 'bai.json', JSON.stringify(bai, null, 1))
const dem = {}; for (const b of bai) dem[b.id[0]] = (dem[b.id[0]] ?? 0) + 1
console.log(bai.length, dem, 'g mất khỏi DB:', bai.filter((b) => b.id[0] === 'g' && !b.con).map((b) => b.id).join(' '), '· không tách được ý:', bai.filter((b) => !b.y.length).length)
