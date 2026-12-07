// Ghi kết quả phân dạng K7 cuối kì 1 (Thùy 07/12: "Ghi đi"). Mặc định chạy thử rồi ROLLBACK; --ghi để commit.
//   node kho-rules/dai/lo/b3/k7-ck1/ghi.mjs [--ghi]
// Đại (kho-rules/dai/lo/b3/k7-ck1/ket_qua.json):
//   khop_cao2 + khop_co_vua (hai trạm cùng dạng) ⇒ dai_bdm_gan_cau nguon 'ai' + rút dòng đề xuất (trigger tự duyệt nếu đủ đáp án)
//   lech + moi_vua ⇒ dai_bdm_de_xuat chac 'vua' (dạng của trạm B3, lý do ghi cả dạng cũ) — hàng duyệt
//   trong ⇒ dai_bdm_cau_thieu_dang + rút đề xuất
// Hình (kho-rules/dai/lo/b3/h7-ck1/ket_qua.json): mức cao ⇒ hinh_hoc_cau_hoi.dang_chinh = bài, CHỈ câu đang ở HH07000000, chưa tách ý.
//   KHÔNG ghi: 3 bài Thẳng hàng (HH00170/171/172 — luật 23/11 phải tách bài–ý trước) · câu Opus kiểm lệch · bản trùng đề · câu máy nghi.
// Bản lùi: ghi-ban-lui.json (trạng thái trước khi ghi của mọi câu bị đụng).
import pg from 'pg'
import fs from 'node:fs'
const GHI = process.argv.includes('--ghi')
const D = 'kho-rules/dai/lo/b3/k7-ck1', H = 'kho-rules/dai/lo/b3/h7-ck1'
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const kd = JSON.parse(fs.readFileSync(`${D}/ket_qua.json`, 'utf8')).cau
const kh = JSON.parse(fs.readFileSync(`${H}/ket_qua.json`, 'utf8')).cau
const kiem = Object.fromEntries(JSON.parse(fs.readFileSync(`${H}/kiem/lo-k1.out.json`, 'utf8')).map((x) => [x.ma_cau, x]))

const gan = kd.filter((x) => x.nhom === 'khop_cao2' || x.nhom === 'khop_co_vua')
const vua = kd.filter((x) => x.nhom === 'lech' || x.nhom === 'moi_vua')
const trong = kd.filter((x) => x.nhom === 'trong')
const THANG_HANG = new Set(['HH00170', 'HH00171', 'HH00172'])
const TRUNG = new Set(['HHC021165', 'HHC015145']) // trùng đề HHC015148 · HHC015073 — giữ bản cũ
const boH = {}
const hinh = kh.filter((x) => {
  if (x.chac !== 'cao') return false
  const ly = THANG_HANG.has(x.dang_bai_id) ? 'bài Thẳng hàng — cần tách bài–ý trước'
    : kiem[x.ma_cau] && kiem[x.ma_cau].dang_bai_id !== x.dang_bai_id ? `Opus kiểm lệch (${kiem[x.ma_cau].dang_bai_id})`
    : TRUNG.has(x.ma_cau) ? 'trùng đề, giữ bản cũ'
    : x.ma_cau === 'HHC015210' ? 'máy kiểm nghi' : null
  if (ly) { boH[x.ma_cau] = ly; return false }
  return true
})

const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env }); await c.connect()
try {
  await c.query('begin')
  // Bản lùi
  const tatD = kd.map((x) => x.ma_cau), tatH = hinh.map((x) => x.ma_cau)
  const lui = {
    at: new Date().toISOString(),
    gan_cau: (await c.query(`select * from dai_bdm_gan_cau where ma_cau = any($1)`, [tatD])).rows,
    de_xuat: (await c.query(`select * from dai_bdm_de_xuat where ma_cau = any($1)`, [tatD])).rows,
    thieu: (await c.query(`select * from dai_bdm_cau_thieu_dang where ma_cau = any($1)`, [tatD])).rows,
    dai_duyet: (await c.query(`select ma_cau, da_duyet, duyet_nguon from dai_cau_hoi where ma_cau = any($1)`, [tatD])).rows,
    hinh: (await c.query(`select ma_cau, dang_chinh, da_duyet from hinh_hoc_cau_hoi where ma_cau = any($1)`, [tatH])).rows,
  }
  if (lui.gan_cau.length) throw new Error(`${lui.gan_cau.length} câu Đại đã có gán (người khác vừa gán?) — dừng`)

  // ĐẠI
  const g = await c.query(`insert into dai_bdm_gan_cau (ma_cau, dang_bai_id, nguon)
    select t.ma, t.db, 'ai' from unnest($1::text[], $2::text[]) t(ma, db) on conflict (ma_cau) do nothing returning ma_cau`,
    [gan.map((x) => x.ma_cau), gan.map((x) => x.dang_bai_id)])
  const r1 = await c.query(`delete from dai_bdm_de_xuat where ma_cau = any($1)`, [g.rows.map((x) => x.ma_cau)])
  const v = await c.query(`insert into dai_bdm_de_xuat (ma_cau, dang_bai_id, chac, ly_do, nguon)
    select t.ma, t.db, 'vua', t.ly, 'ai' from unnest($1::text[], $2::text[], $3::text[]) t(ma, db, ly)
    on conflict (ma_cau) do update set dang_bai_id = excluded.dang_bai_id, chac = 'vua', ly_do = excluded.ly_do, nguon = 'ai', at = now()`,
    [vua.map((x) => x.ma_cau), vua.map((x) => x.dang_bai_id),
     vua.map((x) => (x.cu ? `[CK1 07/12] trạm soạn ${x.cu.dang_bai_id} (${x.cu.chac}) ≠ B3 mù ${x.dang_bai_id} (${x.chac}): ` : '[CK1 07/12] ') + x.ly_do)])
  const t = await c.query(`insert into dai_bdm_cau_thieu_dang (ma_cau, ly_do, nguon)
    select t.ma, t.ly, 'ai' from unnest($1::text[], $2::text[]) t(ma, ly) on conflict (ma_cau) do update set ly_do = excluded.ly_do`,
    [trong.map((x) => x.ma_cau), trong.map((x) => x.ly_do)])
  const r2 = await c.query(`delete from dai_bdm_de_xuat where ma_cau = any($1)`, [trong.map((x) => x.ma_cau)])

  // HÌNH — LUẬT DỜI BÀI (spec-ban-do-toan §9): câu gốc đã tách ý ⇒ dời THẺ Ý trước (trigger trg_hh_bai_y_lan lan sang mọi ý), rồi câu gốc cho khớp
  const ty = await c.query(`update hinh_hoc_bai_y y set dang_chinh = t.bai
      from unnest($1::text[], $2::text[]) t(ma, bai)
     where y.ma_cau_goc = t.ma and y.dang_chinh = 'HH07000000' and y.xoa_at is null returning y.ma_bai_y, y.dang_chinh`,
    [hinh.map((x) => x.ma_cau), hinh.map((x) => x.dang_bai_id)])
  const yDoi = ty.rows.length ? (await c.query(`select count(*)::int n, count(*) filter (where q.dang_chinh = y.dang_chinh)::int khop from hinh_hoc_cau_hoi q join hinh_hoc_bai_y y on y.ma_bai_y = q.bai_y where q.bai_y = any($1) and q.xoa_at is null`, [ty.rows.map((x) => x.ma_bai_y)])).rows[0] : { n: 0, khop: 0 }
  console.log(`HÌNH thẻ ý dời ${ty.rowCount} (${ty.rows.map((x) => x.ma_bai_y + '→' + x.dang_chinh).join(', ')}) · ý theo thẻ ${yDoi.khop}/${yDoi.n}`)
  if (yDoi.khop !== yDoi.n) throw new Error('ý chưa theo thẻ')
  const h = await c.query(`update hinh_hoc_cau_hoi q set dang_chinh = t.bai
      from unnest($1::text[], $2::text[]) t(ma, bai)
     where q.ma_cau = t.ma and q.dang_chinh = 'HH07000000' and q.xoa_at is null and q.bai_y is null
       and coalesce(q.kiem_may, '') <> 'nghi'
    returning q.ma_cau, q.dang_chinh`, [hinh.map((x) => x.ma_cau), hinh.map((x) => x.dang_bai_id)])

  // Đọc lại
  const dGan = (await c.query(`select count(*)::int n from dai_bdm_gan_cau g where g.ma_cau = any($1)`, [gan.map((x) => x.ma_cau)])).rows[0].n
  const dDuyet = (await c.query(`select count(*) filter (where da_duyet)::int n from dai_cau_hoi where ma_cau = any($1)`, [gan.map((x) => x.ma_cau)])).rows[0].n
  const dDuyetTruoc = lui.dai_duyet.filter((x) => gan.some((y) => y.ma_cau === x.ma_cau) && x.da_duyet).length
  const theoBai = h.rows.reduce((m, x) => ((m[x.dang_chinh] = (m[x.dang_chinh] ?? 0) + 1), m), {})
  console.log(`ĐẠI: gán ${g.rowCount}/${gan.length} (rút đề xuất ${r1.rowCount}) · đã duyệt ${dDuyetTruoc} → ${dDuyet} · hàng vừa ${v.rowCount}/${vua.length} · thiếu dạng ${t.rowCount}/${trong.length} (rút đề xuất ${r2.rowCount}) · đọc lại gán ${dGan}`)
  console.log(`HÌNH: dời ${h.rowCount}/${hinh.length}`, theoBai)
  console.log('HÌNH không ghi:', Object.entries(boH).reduce((m, [, ly]) => ((m[ly.replace(/\(.*\)/, '')] = (m[ly.replace(/\(.*\)/, '')] ?? 0) + 1), m), {}))
  if (g.rowCount !== gan.length || dGan !== gan.length || v.rowCount !== vua.length || t.rowCount !== trong.length || h.rowCount !== hinh.length) throw new Error('lệch số dòng')
  if (GHI) fs.writeFileSync(`${D}/ghi-ban-lui.json`, JSON.stringify({ ...lui, hinh_khong_ghi: boH }, null, 1))
  await c.query(GHI ? 'commit' : 'rollback')
  console.log(GHI ? '✔ ĐÃ GHI' : '↩ ROLLBACK (chạy thử)')
} catch (e) { await c.query('rollback'); console.error('LỖI → rollback:', e.message); process.exitCode = 1 }
await c.end()
