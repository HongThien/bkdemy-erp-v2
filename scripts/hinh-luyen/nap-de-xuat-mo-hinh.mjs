// Nạp ĐỀ XUẤT mô hình luyện của Claude cho câu Hình (bảng hinh_cau_de_xuat_mo_hinh, mig 202612111722) — Thùy 11/12.
// Chỉ ghi đề xuất: không gán mô hình, không duyệt. Người duyệt bấm ✓ Duyệt trên bảng duyệt câu Hình ở Kho đề thi.
//
//   node scripts/hinh-luyen/nap-de-xuat-mo-hinh.mjs <thư mục lô> <khối> <tên lô> [--ghi]
//   vd: node scripts/hinh-luyen/nap-de-xuat-mo-hinh.mjs kho-rules/hinh/lo/k9-ck1-mo-hinh 9 k9-ck1-mo-hinh-1112 --ghi
//
// Đọc mọi kq-*.json trong thư mục: [{ ma_cau, mo_hinh: 'MH.x', mo_hinh_2: 'MH.y'|null, chac: 'cao'|'vua', ly_do }].
// Kiểm: mã mô hình là mô hình LUYỆN gốc của đúng khối · câu còn sống ở hinh_hoc_cau_hoi · câu tự luận / trả lời ngắn · luật cao/vừa.
// Không --ghi ⇒ chỉ in kết quả kiểm. Câu đã có đề xuất ⇒ ghi đè bằng đề xuất mới (lô mới thay lô cũ).
import pg from 'pg'
import fs from 'fs'
import path from 'path'

const [dir, khoi, lo] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const ghi = process.argv.includes('--ghi')
if (!dir || !khoi || !lo) { console.error('Cần: <thư mục lô> <khối> <tên lô> [--ghi]'); process.exit(1) }

const env = fs.readFileSync('.env', 'utf8')
const url = (env.match(/^DATABASE_URL=(.*)$/m) ?? [])[1]?.trim()
const c = new pg.Client({ connectionString: url }); await c.connect()
const q = async (s, p) => (await c.query(s, p)).rows

const kq = fs.readdirSync(dir).filter((f) => /^kq-\d+\.json$/.test(f)).sort()
  .flatMap((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).map((x) => ({ ...x, _f: f })))
const mh = new Map((await q(`select ma, id from hinh_mo_hinh where phan = 'luyen' and khoi = $1 and la_mo_hinh and neo_baitoan_id is null`, [khoi])).map((r) => [r.ma, r.id]))
const cau = new Map((await q(`select ma_cau, loai_cau from hinh_hoc_cau_hoi where ma_cau = any($1) and xoa_at is null`, [kq.map((x) => x.ma_cau)])).map((r) => [r.ma_cau, r.loai_cau]))

const loi = [], tot = [], thay = new Set()
for (const x of kq) {
  const e = !cau.has(x.ma_cau) ? 'câu không còn trong kho Hình'
    : !['tu_luan', 'tra_loi_ngan'].includes(cau.get(x.ma_cau)) ? `câu ${cau.get(x.ma_cau)} không vào được Hình luyện`
    : !mh.has(x.mo_hinh) ? `mô hình ${x.mo_hinh} không phải mô hình luyện gốc khối ${khoi}`
    : x.chac === 'cao' ? (x.mo_hinh_2 ? 'chắc mà có mô hình thứ hai' : null)
    : x.chac === 'vua' ? (!mh.has(x.mo_hinh_2) || x.mo_hinh_2 === x.mo_hinh ? 'phân vân phải có mô hình thứ hai hợp lệ' : null)
    : `mức "${x.chac}" lạ`
  if (e) loi.push(`${x._f} ${x.ma_cau}: ${e}`)
  else if (thay.has(x.ma_cau)) loi.push(`${x._f} ${x.ma_cau}: trùng`)
  else { thay.add(x.ma_cau); tot.push(x) }
}
const dem = tot.reduce((a, x) => { a[x.chac] = (a[x.chac] ?? 0) + 1; a[x.mo_hinh] = (a[x.mo_hinh] ?? 0) + 1; return a }, {})
console.log(`đọc ${kq.length} dòng · hợp lệ ${tot.length} · lỗi ${loi.length}`, dem)
for (const l of loi) console.log('  ✗', l)

if (ghi && tot.length) {
  try {
    await q('begin')
    for (const x of tot) {
      await q(`insert into hinh_cau_de_xuat_mo_hinh (ma_cau, mo_hinh_id, mo_hinh_id_2, chac, ly_do, lo) values ($1, $2, $3, $4, $5, $6)
               on conflict (ma_cau) do update set mo_hinh_id = excluded.mo_hinh_id, mo_hinh_id_2 = excluded.mo_hinh_id_2, chac = excluded.chac,
                 ly_do = excluded.ly_do, lo = excluded.lo, tao_at = now()`,
        [x.ma_cau, mh.get(x.mo_hinh), x.chac === 'vua' ? mh.get(x.mo_hinh_2) : null, x.chac, x.ly_do ?? null, lo])
    }
    await q('commit'); console.log(`đã ghi ${tot.length} đề xuất, lô ${lo}`)
  } catch (e) { await q('rollback'); console.error('LỖI — không ghi gì:', e.message); process.exitCode = 1 }
}
await c.end()
