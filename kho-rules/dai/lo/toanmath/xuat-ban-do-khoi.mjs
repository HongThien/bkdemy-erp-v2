// xuat-ban-do-khoi.mjs — CHỈ ĐỌC DB. Xuất bản đồ mới (Đại + hgt) + danh sách bài Hình của MỘT khối cho trạm soạn phân dạng (spec-giai-bai §A3:
// truy vấn bản đồ ĐẦU batch, không dùng danh sách của phiên trước).
//   node --env-file=.env kho-rules/dai/lo/toanmath/xuat-ban-do-khoi.mjs <khối>      vd: 7
// Ra: <LV>/de-thi/toanmath/_ban-do-k<khối>/ban-do-k<khối>-muc-luc.md  (mục lục: chủ đề > chuyên đề > nhóm > dạng, 1 dòng mô tả)
//     <LV>/de-thi/toanmath/_ban-do-k<khối>/ban-do-k<khối>-chi-tiet.txt (đủ lý thuyết nhóm + mô tả + lý thuyết + ví dụ từng dạng; tìm theo [NDB…])
//     <LV>/de-thi/toanmath/_ban-do-k<khối>/hinh-k<khối>.md               (bài Hình HH… của khối: mã · tên · mô tả + lý thuyết)
import pg from 'pg'
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
const K = process.argv[2]
if (!K) { console.error('Dùng: xuat-ban-do-khoi.mjs <khối>'); process.exit(2) }
const LV = process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec'
const RA = path.join(LV, 'de-thi/toanmath', `_ban-do-k${K}`)
mkdirSync(RA, { recursive: true })
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO || process.env.DATABASE_URL })
await c.connect()
await c.query('begin read only')
const { rows } = await c.query(`
  select cd.id cd_id, cd.ten cd_ten, cd.thu_tu cd_tt, cd.nhanh,
         ch.id ch_id, ch.ten ch_ten, coalesce(o.thu_tu, 0) ch_tt,
         n.id n_id, n.ten n_ten, n.thu_tu n_tt, n.ly_thuyet n_lt,
         d.id d_id, d.ten d_ten, d.thu_tu d_tt, d.mo_ta, d.ly_thuyet, d.vi_du, d.muc_do, d.kho
    from dai_bdm_dang_bai d
    join dai_bdm_nhom n on n.id = d.nhom_id
    join dai_bdm_chu_de cd on cd.id = n.chu_de_id
    left join dai_bdm_chuyen_de ch on ch.id = n.chuyen_de_id
    left join dai_bdm_o o on o.chu_de_id = n.chu_de_id and o.chuyen_de_id = n.chuyen_de_id
   where cd.khoi = $1 and cd.nhanh = any(array['toan','hgt'])
   order by cd.thu_tu, coalesce(o.thu_tu, 0), n.thu_tu, d.thu_tu`, [K])
const hinh = (await c.query(`
  select b.ma_bai, b.ten_bai, b.thu_tu, b.mo_ta,
         (select string_agg(coalesce(l.noi_dung, ''), E'\n') from hinh_hoc_bai_ly_thuyet l where l.ma_bai = b.ma_bai) lt
    from hinh_hoc_bai b where b.khoi = $1 order by b.thu_tu, b.ma_bai`, [K]).catch(async (e) => {
  await c.query('rollback'); await c.query('begin read only')
  return c.query(`select ma_bai, ten_bai, thu_tu, mo_ta, null lt from hinh_hoc_bai where khoi = $1 order by thu_tu, ma_bai`, [K])
})).rows
await c.query('rollback'); await c.end()

const mot = (s, n) => (s || '').replace(/\s+/g, ' ').trim().slice(0, n)
let ml = `# MỤC LỤC BẢN ĐỒ K${K} (Đại + hgt) — xuất từ DB lúc ${new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}. Chi tiết: ban-do-k${K}-chi-tiet.txt (tìm theo [NDB…]). Bài Hình: hinh-k${K}.md\n`
let ct = ''
let cd0 = '', ch0 = '', n0 = ''
for (const r of rows) {
  if (r.cd_id !== cd0) { cd0 = r.cd_id; ch0 = ''; n0 = ''; const t = `\n######## CHỦ ĐỀ ${r.cd_tt}. ${r.cd_ten} [${r.cd_id}] (nhánh ${r.nhanh})\n`; ml += t; ct += t }
  if ((r.ch_id || '') !== ch0) { ch0 = r.ch_id || ''; n0 = ''; const t = `==== Chuyên đề ${r.ch_tt}. ${r.ch_ten || '(không chuyên đề)'}\n`; ml += t; ct += '\n' + t }
  if (r.n_id !== n0) { n0 = r.n_id; ml += `--- Nhóm ${r.n_tt}. ${r.n_ten} [${r.n_id}]\n`; ct += `\n--- Nhóm ${r.n_tt}. ${r.n_ten} [${r.n_id}]\n${r.n_lt ? 'LÝ THUYẾT NHÓM:\n' + r.n_lt.trim() + '\n' : ''}` }
  ml += `  · Dạng ${r.d_tt}. ${r.d_ten} [${r.d_id}]${r.kho !== 'dai' ? ` (kho ${r.kho})` : ''} — ${mot(r.mo_ta, 200)}\n`
  ct += `\n  · Dạng ${r.d_tt}. ${r.d_ten} [${r.d_id}]${r.kho !== 'dai' ? ` (kho ${r.kho})` : ''} · độ khó ${r.muc_do ?? '?'}\n    MÔ TẢ: ${(r.mo_ta || '').trim()}\n    LT: ${(r.ly_thuyet || '(chưa có)').trim()}\n    VÍ DỤ: ${(r.vi_du || '(chưa có)').trim()}\n`
}
let hh = `# BÀI HÌNH KHỐI ${K} (kho hinh_hoc) — mã bài HH = "dạng" của câu Hình (spec §A3). Thứ tự = thứ tự học; whitelist = lý thuyết bài đó + mọi bài đứng trước.\n`
for (const b of hinh) hh += `\n## ${b.ma_bai} · ${b.ten_bai} (thứ tự ${b.thu_tu})\n${b.mo_ta ? 'MÔ TẢ: ' + b.mo_ta.trim() + '\n' : ''}${b.lt ? 'LÝ THUYẾT:\n' + b.lt.trim() + '\n' : ''}`
writeFileSync(path.join(RA, `ban-do-k${K}-muc-luc.md`), ml)
writeFileSync(path.join(RA, `ban-do-k${K}-chi-tiet.txt`), ct)
writeFileSync(path.join(RA, `hinh-k${K}.md`), hh)
console.log(`K${K}: ${rows.length} dạng · ${new Set(rows.map((r) => r.n_id)).size} nhóm · ${hinh.length} bài Hình → ${RA}`)
