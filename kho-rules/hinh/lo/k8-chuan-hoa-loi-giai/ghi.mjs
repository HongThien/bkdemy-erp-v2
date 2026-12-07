// Ghi lời giải chuẩn hoá khuôn Bước của MỘT bài nhiều ý (nguồn <BAI>.md, khối "=== <ma_cau>") vào hinh_hoc_cau_hoi.loi_giai.
// Mặc định CHẠY THỬ (chỉ kiểm). --ghi: một transaction; lời giải cũ lưu biên bản TRƯỚC khi đè; bump updated_at của bài (hinh_hoc_bai_y).
// Chạy từ gốc repo: node kho-rules/hinh/lo/k8-chuan-hoa-loi-giai/ghi.mjs HHB000941 [--ghi]
import pg from 'pg'
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const BAI = process.argv[2]
const GHI = process.argv.includes('--ghi')
// DON-<dạng> = các câu ĐƠN của dạng (không thuộc bài nhiều ý, không phải câu gốc): tệp DON-<dạng>.md, không ghép câu gốc.
if (!BAI || !/^(HHB\d+|DON-HH\d+)$/.test(BAI)) { console.error('Dùng: ghi.mjs <HHB…|DON-HH…> [--ghi]'); process.exit(2) }
const DON = BAI.startsWith('DON-') ? BAI.slice(4) : null
const thuMuc = dirname(fileURLToPath(import.meta.url))
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.startsWith('#'))
  .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))

const nguon = fs.readFileSync(join(thuMuc, `${BAI}.md`), 'utf8').replace(/\r\n/g, '\n')
const moi = {}
for (const k of nguon.split(/^=== /m).slice(1)) { const i = k.indexOf('\n'); moi[k.slice(0, i).trim()] = k.slice(i + 1).trim() }

// Thùy 07/12: CHỈ sửa Phần 2 (lời giải), KHÔNG đụng Phần 1 (Hướng dẫn). Mỗi khối trong tệp nguồn = "**Phần 2. Trình bày**" + nội dung;
// khi ghi, Phần 1 lấy NGUYÊN từ lời giải đang có trên ERP.
// kiểm khuôn: khối mở bằng Phần 2, có dòng "Bước N:", có dòng "Vậy", số $ chẵn, không ký tự điều khiển
const P1 = '**Phần 1. Hướng dẫn**', P2 = '**Phần 2. Trình bày**', NL = '\n'
const loi = []
for (const [ma, lg] of Object.entries(moi)) {
  if (!lg.startsWith(P2)) loi.push(`${ma}: khối phải mở bằng "${P2}" (Phần 1 giữ nguyên trên ERP, không soạn lại)`)
  if (!/^Bước\s*\d+\s*:/m.test(lg)) loi.push(`${ma}: Phần 2 không có dòng "Bước N:"`)
  if (!/^Vậy\s/m.test(lg)) loi.push(`${ma}: Phần 2 không có dòng "Vậy …"`)
  if ((lg.match(/(?<!\\)\$/g) || []).length % 2) loi.push(`${ma}: số dấu $ lẻ`)
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(lg)) loi.push(`${ma}: có ký tự điều khiển (LaTeX bị hỏng?)`)
}

const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
const cu = (await c.query(`select ma_cau, bai_y, nhan_y, dang_chinh, loi_giai, exists(select 1 from hinh_hoc_bai_y x where x.ma_cau_goc = q.ma_cau) la_goc
  from hinh_hoc_cau_hoi q where ma_cau = any($1) and xoa_at is null`, [Object.keys(moi)])).rows
for (const ma of Object.keys(moi)) {
  const r = cu.find((x) => x.ma_cau === ma)
  if (!r) loi.push(`${ma}: không có trong kho (hoặc đã xoá)`)
  else if (DON ? (r.bai_y || r.la_goc || r.dang_chinh !== DON) : r.bai_y !== BAI) loi.push(`${ma}: không thuộc ${BAI} (bai_y=${r.bai_y}, gốc=${r.la_goc}, dạng=${r.dang_chinh})`)
}
for (const r of cu) { delete r.la_goc; delete r.dang_chinh; delete r.nhan_y }
// ghép: Phần 1 CŨ (nguyên văn, từ DB) + Phần 2 MỚI
const p2moi = { ...moi }
const p1Cu = (lg) => { const k = (lg || '').indexOf(P2); return lg && lg.startsWith(P1) && k > 0 ? lg.slice(0, k).trimEnd() : null }
for (const r of cu) { const a = p1Cu(r.loi_giai); if (!a) loi.push(`${r.ma_cau}: lời giải hiện có trên ERP không có đủ Phần 1 + Phần 2 — không biết giữ Phần 1 nào`); else moi[r.ma_cau] = a + NL + NL + p2moi[r.ma_cau] }
// CÂU GỐC (đề đủ các ý, bai_y null): lời giải GHÉP từ lời giải các ý theo nhãn ý — một nguồn duy nhất, không soạn tay hai lần.
// Phần 1 = mỗi ý một khối "a)" + Phần 1 của ý; Phần 2 = mỗi ý một dòng "a)" + Phần 2 của ý (trình hiển thị tách khối theo dòng nhãn đứng một mình).
const bai = DON ? null : (await c.query(`select ma_cau_goc from hinh_hoc_bai_y where ma_bai_y = $1`, [BAI])).rows[0]
const tatCaY = DON ? [] : (await c.query(`select ma_cau, nhan_y from hinh_hoc_cau_hoi where bai_y = $1 and xoa_at is null order by nhan_y`, [BAI])).rows
if (tatCaY.some((y) => !moi[y.ma_cau])) loi.push(`thiếu lời giải mới cho ý: ${tatCaY.filter((y) => !moi[y.ma_cau]).map((y) => y.ma_cau).join(", ")}`)
const goc = bai?.ma_cau_goc ? (await c.query(`select ma_cau, bai_y, loi_giai from hinh_hoc_cau_hoi where ma_cau = $1 and xoa_at is null`, [bai.ma_cau_goc])).rows[0] : null
if (goc && goc.bai_y) loi.push(`câu gốc ${goc.ma_cau} lại có bai_y=${goc.bai_y}`)
if (goc && !p1Cu(goc.loi_giai)) loi.push(`câu gốc ${goc.ma_cau}: lời giải hiện có không có đủ Phần 1 + Phần 2`)
if (goc && !loi.length) {
  // câu gốc: Phần 1 = của chính câu gốc (giữ nguyên); Phần 2 = GHÉP từ Phần 2 các ý, mỗi ý một dòng nhãn "a)" / "1)" đứng một mình
  moi[goc.ma_cau] = p1Cu(goc.loi_giai) + NL + NL + P2 + NL + tatCaY.map((y) => y.nhan_y + ')' + NL + p2moi[y.ma_cau].slice(P2.length).trim()).join(NL)
  cu.push(goc)
}
if (loi.length) { console.error('❌ Dừng:\n  ' + loi.join('\n  ')); await c.end(); process.exit(1) }
for (const r of cu) console.log(`  ${r.ma_cau}: ${r.loi_giai === moi[r.ma_cau] ? 'không đổi' : `${(r.loi_giai || '').length} → ${moi[r.ma_cau].length} ký tự`}`)
if (goc) console.log(`  (câu gốc ${goc.ma_cau} ghép từ ${tatCaY.length} ý; anh_dap_an của câu gốc giữ nguyên)`)
if (!GHI) { console.log(`CHẠY THỬ ${cu.length} câu — thêm --ghi để ghi.`); await c.end(); process.exit(0) }

const bb = join(thuMuc, 'bien-ban'); fs.mkdirSync(bb, { recursive: true })
const tep = join(bb, `${BAI}-${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
fs.writeFileSync(tep, JSON.stringify(cu.map((r) => ({ ma_cau: r.ma_cau, loi_giai_cu: r.loi_giai })), null, 1))
try {
  await c.query('begin')
  for (const r of cu) await c.query(`update hinh_hoc_cau_hoi set loi_giai = $2 where ma_cau = $1`, [r.ma_cau, moi[r.ma_cau]])
  if (!DON) await c.query(`update hinh_hoc_bai_y set updated_at = now() where ma_bai_y = $1`, [BAI])
  const kt = (await c.query(`select count(*)::int n from hinh_hoc_cau_hoi where ma_cau = any($1) and loi_giai like '%Bước 1:%'`, [cu.map((r) => r.ma_cau)])).rows[0].n
  if (kt !== cu.length) throw new Error(`kiểm sau ghi: ${kt}/${cu.length} câu có khuôn Bước`)
  await c.query('commit')
  console.log(`✔ Đã ghi ${cu.length} câu · biên bản lời giải cũ: ${tep}`)
} catch (e) { await c.query('rollback'); console.error('❌ Huỷ, không ghi gì:', e.message); process.exitCode = 1 }
await c.end()
