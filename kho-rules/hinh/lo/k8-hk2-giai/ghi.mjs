// Ghi lời giải 125 bài (433 ý) Hình 8 HK2 vào kho, bài chờ HH08000000, CHỜ DUYỆT (Thùy 19/12 "Ghi vào kho").
// 9 bài mới đã tách ý (k8-hk2-vao-kho/ma.json) ⇒ điền loi_giai vào từng ý. 116 bài có sẵn trong đề thi là MỘT câu cả bài ⇒ dựng bài nhiều ý trỏ về câu đó (ma_cau_goc), mỗi ý một câu kèm lời giải;
// câu gốc không sửa (cùng cách với Hình 7 HK2; luật tách ý spec-giai-bai "Tách ý — mô hình bài–ý", luật số 0 spec-hinh §A3).
// node --env-file=.env kho-rules/hinh/lo/k8-hk2-giai/ghi.mjs [--ghi]   (mặc định chạy thử, hoàn lại) · SOAT=<tệp> lưu đề đã ghép để đọc mắt. Hình gắn riêng: xuat-hinh.mjs + scripts/anh/gan_hinh.mjs
import fs from 'node:fs'
import pg from 'pg'
import { MA9, GIAI, BAI_GOC, soi } from './de-kho.mjs'
const GHI = process.argv.includes('--ghi'), DICH = 'HH08000000', TEP = new URL('ma-tach.json', import.meta.url), CAN = 433
const dung = (m) => { console.error('❌', m); process.exit(1) }
if (GHI && fs.existsSync(TEP)) dung('đã có ma-tach.json — lô này đã ghi rồi')
const K = (id, y) => id + '.' + y, lg = new Map(GIAI.map((g) => [K(g.id, g.y), g.chu]))
if (GIAI.length !== CAN || lg.size !== CAN) dung(`có ${lg.size} lời giải, cần ${CAN}`)
for (const g of GIAI) if (!g.chu || /[\x00-\x08\x0b-\x1f]/.test(g.chu) || g.ghi.some((x) => /^(Chưa chắc|Đề sai)/i.test(x))) dung('chưa ghi được ' + K(g.id, g.y))
const nhac = BAI_GOC.flatMap((b) => soi(b).map((l) => b.id + ': ' + l)); if (nhac.length) dung(nhac.join('\n'))
const dem = MA9.reduce((s, m) => s + Object.keys(m.y).length, 0) + BAI_GOC.reduce((s, b) => s + b.y.length, 0)
if (dem !== CAN || BAI_GOC.some((b) => b.y.some((v) => !lg.has(K(b.id, v.nhan)))) || MA9.some((m) => Object.keys(m.y).some((y) => !lg.has(K(m.id, y))))) dung('số ý của đề lệch số lời giải')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect(); await c.query('begin')
try {
  const goc = new Map((await c.query(`select c.ma_cau, c.dang_chinh, c.bai_y, c.da_duyet, c.loi_giai, c.xoa_at, c.loai_cau, c.rut_khoi_kho, (select ma_bai_y from hinh_hoc_bai_y y where y.ma_cau_goc = c.ma_cau and y.xoa_at is null) da_tach
    from hinh_hoc_cau_hoi c where c.ma_cau = any($1) for update`, [BAI_GOC.map((b) => b.goc)])).rows.map((r) => [r.ma_cau, r]))
  let tt = (await c.query('select coalesce(max(thu_tu),0)::int n from hinh_hoc_bai_y where dang_chinh = $1', [DICH])).rows[0].n
  const ma = [], mong = new Map()
  for (const b of BAI_GOC) {
    const g = goc.get(b.goc)
    if (!g || g.xoa_at || g.bai_y || g.da_tach || g.da_duyet || g.loi_giai || g.rut_khoi_kho || g.loai_cau !== 'tu_luan' || g.dang_chinh !== DICH) throw new Error(`${b.id}: câu gốc ${b.goc} không còn ở trạng thái lúc đối chiếu ${JSON.stringify(g)}`)
    const by = (await c.query('insert into hinh_hoc_bai_y (dang_chinh, loi_dan, ma_cau_goc, thu_tu) values ($1,$2,$3,$4) returning ma_bai_y', [DICH, b.loi_dan, b.goc, ++tt])).rows[0].ma_bai_y, y = {}
    for (const [i, v] of b.y.entries()) {
      const chu = lg.get(K(b.id, v.nhan)), m = (await c.query(`insert into hinh_hoc_cau_hoi (dang_chinh, bai_y, nhan_y, cau_hoi_y, da_biet, noi_dung, thu_tu, loai_cau, nguon, nguon_giai, da_duyet, loi_giai)
        values ($1,$2,$3,$4,$5,$4,$6,'tu_luan','de_thi','ai',false,$7) returning ma_cau`, [DICH, by, v.nhan, v.hoi, v.da_biet ?? null, i + 1, chu])).rows[0].ma_cau
      y[v.nhan] = m; mong.set(m, { id: b.id, bai: by, chu, hoi: v.hoi, dan: b.loi_dan, goc: b.goc })
    }
    ma.push({ id: b.id, bai: by, goc: b.goc, nhom: b.nhom, y })
  }
  for (const m of MA9) for (const [y, hhc] of Object.entries(m.y)) {
    const chu = lg.get(K(m.id, y)), u = await c.query(`update hinh_hoc_cau_hoi set loi_giai = $1, nguon_giai = 'ai' where ma_cau = $2 and bai_y = $3 and nhan_y = $4 and xoa_at is null and not da_duyet and (loi_giai is null or loi_giai = $1)`, [chu, hhc, m.bai, y])
    if (u.rowCount !== 1) throw new Error(`${hhc}: đã đổi từ lúc nhập, không đè`)
    mong.set(hhc, { id: m.id, bai: m.bai, chu })
  }
  await c.query('update hinh_hoc_bai_y set updated_at = now() where ma_bai_y = any($1)', [MA9.map((m) => m.bai)])
  const r = (await c.query('select c.*, b.loi_dan, b.ma_cau_goc from hinh_hoc_cau_hoi c join hinh_hoc_bai_y b on b.ma_bai_y = c.bai_y where c.bai_y = any($1) and c.xoa_at is null order by c.bai_y, c.thu_tu', [[...ma.map((m) => m.bai), ...MA9.map((m) => m.bai)]])).rows
  const loi = r.filter((x) => { const v = mong.get(x.ma_cau); return !v || x.da_duyet || x.loi_giai !== v.chu || x.bai_y !== v.bai || x.dang_chinh !== DICH || !x.noi_dung.startsWith(x.loi_dan) || !x.noi_dung.endsWith(x.cau_hoi_y) || (v.goc && (x.cau_hoi_y !== v.hoi || x.loi_dan !== v.dan || x.ma_cau_goc !== v.goc)) }).map((x) => x.ma_cau)
  if (loi.length || r.length !== CAN) throw new Error(`đọc lại lệch: ${r.length}/${CAN} ý, sai: ${loi.join(',')}`)
  if (process.env.SOAT) fs.writeFileSync(process.env.SOAT, r.filter((x) => x.ma_cau_goc).map((x) => `[${mong.get(x.ma_cau).id}.${x.nhan_y}] ${x.noi_dung.replace(/\n/g, ' ⏎ ')}`).join('\n'))
  if (GHI) { await c.query('commit'); fs.writeFileSync(TEP, JSON.stringify(ma, null, 1)) } else await c.query('rollback')
  console.log(`${GHI ? 'ĐÃ GHI' : 'CHẠY THỬ (đã hoàn lại)'}: ${ma.length} bài tách ý từ câu có sẵn + ${MA9.length} bài mới = ${r.length} ý có lời giải, đều chờ duyệt`)
} catch (e) { await c.query('rollback'); console.error('❌', e.message); process.exitCode = 1 } finally { await c.end() }
