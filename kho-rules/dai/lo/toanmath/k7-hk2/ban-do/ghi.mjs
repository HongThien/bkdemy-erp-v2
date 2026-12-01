// ghi.mjs — ghi mô tả + lý thuyết + ví dụ đã soạn / soát vào bản đồ mới KHỐI 7 (dai_bdm_dang_bai).
//   node kho-rules/dai/lo/toanmath/k7-hk2/ban-do/ghi.mjs <tệp ra.txt…>            # chạy thử: ghi trong transaction rồi ROLLBACK
//   node kho-rules/dai/lo/toanmath/k7-hk2/ban-do/ghi.mjs <tệp ra.txt…> --ghi      # ghi thật (CHỈ khi người dùng cho phép đúng việc này)
// RÀO: chỉ ghi vào ô đang TRỐNG (mo_ta / ly_thuyet / vi_du = '') — không bao giờ đè nội dung đã có; tệp nào còn lỗi khuôn thì không ghi gì;
// lý thuyết chỉ ghi khi cả DẠNG lẫn NHÓM đều trống lý thuyết. Mỗi dạng một câu UPDATE riêng (trigger dai_bdm_log tự lưu lịch sử từng dòng).
// --ghi giữ khoá <BK_LV>/ghi.lock (wx) suốt lượt ghi — một lượt một lô.
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import path from 'node:path'
import pg from 'pg'
import { bien } from '../../../../../../scripts/kho/cau-hinh.mjs'
import { docTep, kiemKhoi, LV } from './kiem.mjs'

const args = process.argv.slice(2)
const GHI = args.includes('--ghi')
const teps = args.filter((a) => !a.startsWith('--'))
const url = process.env.DATABASE_URL_RW ?? bien('DATABASE_URL')?.gia_tri
if (!teps.length || !url) { console.error('Dùng: node …/ghi.mjs <tệp ra.txt…> [--ghi]  (cần DATABASE_URL)'); process.exit(2) }
const khoa = path.join(process.env.BK_LV ?? 'C:/Users/WBPC/bk-kho-lam-viec', 'ghi.lock')
if (GHI) { try { writeFileSync(khoa, `k7-ban-do ${new Date().toISOString()}\n`, { flag: 'wx' }) } catch { console.error('✘ có ghi.lock — một lượt ghi khác đang chạy (hoặc bỏ sót): ' + khoa); process.exit(2) } }

const c = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } })
await c.connect()
let ma = 0
try {
  const khoi = teps.flatMap((t) => docTep(readFileSync(t, 'utf8')).map((k) => ({ ...k, tep: t })))
  const { rows: hien } = await c.query(`select d.id, d.mo_ta, d.ly_thuyet, d.vi_du, n.ly_thuyet n_lt from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id where cd.khoi = '7' and d.id = any($1)`, [khoi.map((k) => k.id)])
  const loi = []
  const thay = new Set(khoi.map((k) => k.id)); if (thay.size !== khoi.length) loi.push('có mã dạng lặp lại giữa các tệp')
  for (const k of khoi) {
    const h = hien.find((x) => x.id === k.id)
    if (!h) { loi.push(`${k.id}: không phải dạng của bản đồ mới khối 7`); continue }
    for (const l of kiemKhoi(k, { moTa: !h.mo_ta.trim(), lt: !h.ly_thuyet.trim() && !h.n_lt.trim(), vd: !h.vi_du.trim() })) loi.push(`${k.id}: ${l}`)
  }
  if (loi.length) { console.error('❌ còn lỗi khuôn — không ghi gì:\n  ' + loi.join('\n  ')); process.exitCode = 3; throw new Error('khuon') }
  await c.query('begin')
  let nMt = 0, nLt = 0, nVd = 0; const bo = []
  for (const k of khoi) {
    if (k.mo_ta) { const r = await c.query(`update dai_bdm_dang_bai set mo_ta = $2, updated_at = now() where id = $1 and mo_ta = ''`, [k.id, k.mo_ta]); if (r.rowCount) nMt++; else bo.push(`${k.id} mô tả (ô không còn trống)`) }
    if (k.lt) { const r = await c.query(`update dai_bdm_dang_bai set ly_thuyet = $2, updated_at = now() where id = $1 and ly_thuyet = ''`, [k.id, k.lt]); if (r.rowCount) nLt++; else bo.push(`${k.id} lý thuyết (ô không còn trống)`) }
    if (k.vd) { const r = await c.query(`update dai_bdm_dang_bai set vi_du = $2, updated_at = now() where id = $1 and vi_du = ''`, [k.id, k.vd]); if (r.rowCount) nVd++; else bo.push(`${k.id} ví dụ (ô không còn trống)`) }
  }
  console.log(`${GHI ? 'GHI THẬT' : 'CHẠY THỬ (sẽ ROLLBACK)'} — ${khoi.length} dạng · ghi mô tả ${nMt} · lý thuyết ${nLt} · ví dụ ${nVd}${bo.length ? ' · BỎ QUA ' + bo.length + ': ' + bo.join('; ') : ''}`)
  await c.query(GHI ? 'commit' : 'rollback')
  console.log(GHI ? '✔ Đã ghi.' : 'Đã ROLLBACK — DB không đổi. Thêm --ghi để ghi thật.')
} catch (e) {
  if (e.message !== 'khuon') { ma = 1; try { await c.query('rollback') } catch {} ; console.error('✘ LỖI — đã rollback:', e.message) }
} finally { await c.end(); if (GHI) { try { unlinkSync(khoa) } catch {} } }
process.exit(ma || process.exitCode || 0)
