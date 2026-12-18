// ============================================================================
// npm run do:tai — ĐỌC SỔ ĐO TẢI (spec-kien-truc.md §15, Thùy 19/12/2026). Chỉ ĐỌC DB + hỏi GitHub danh sách deployment.
//
//   npm run do:tai                 → 24 giờ gần nhất
//   npm run do:tai -- --gio 168    → 7 ngày
//   npm run do:tai -- --ghi        → ghi thêm reports/do-tai/do-tai-YYYY-MM-DD.md
//   npm run do:tai -- --bo-vercel  → bỏ phần đếm build Vercel (máy không có gh)
//
// Sổ do job cron `tai-chup-mau` ghi mỗi 10 phút (hàm public._tai_chup, mig 202612190022). Lệnh này KHÔNG đo gì — chỉ đọc sổ và so ngưỡng.
// Thoát mã 1 khi có mục ở mức BÁO ĐỘNG hoặc máy đo ngừng chạy.
// ============================================================================
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const argv = process.argv.slice(2)
const GIO = Number(argv[argv.indexOf('--gio') + 1]) > 0 && argv.includes('--gio') ? Number(argv[argv.indexOf('--gio') + 1]) : 24
const GHI = argv.includes('--ghi'), BO_VERCEL = argv.includes('--bo-vercel')
const VERCEL_TRAN = 100, VERCEL_CANH_BAO = 50, VERCEL_BAO_DONG = 80   // lượt build / ngày, gói đang dùng (DEVLOG: đã vượt 1 lần)

const env = fs.existsSync(path.join(root, '.env'))
  ? Object.fromEntries(fs.readFileSync(path.join(root, '.env'), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#'))
      .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
  : {}
const URL_DB = process.env.DATABASE_URL_RO || env.DATABASE_URL_RO || process.env.DATABASE_URL || env.DATABASE_URL
if (!URL_DB) { console.error('❌ Thiếu DATABASE_URL_RO / DATABASE_URL trong .env'); process.exit(1) }

const gioVN = (d) => new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(d))
const ngayVN = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(d))
const so = (x, le = 0) => Number(x ?? 0).toLocaleString('vi-VN', { maximumFractionDigits: le })
const dong = []
const in_ = (s = '') => { console.log(s); dong.push(s) }
const bang = (cot, hang) => {
  if (!hang.length) { in_('  (không có dòng nào)'); return }
  in_('| ' + cot.join(' | ') + ' |'); in_('|' + cot.map(() => '---').join('|') + '|')
  for (const h of hang) in_('| ' + h.join(' | ') + ' |')
}

const { default: pg } = await import('pg')
const c = new pg.Client({ connectionString: URL_DB, ssl: { rejectUnauthorized: false }, statement_timeout: 15000 })
await c.connect()
await c.query('set default_transaction_read_only = on')
let tt, mang, ham
try {
  tt = (await c.query('select public.fn_tai_tinh_trang($1) r', [GIO])).rows[0].r
  mang = (await c.query('select * from public.fn_tai_theo_mang($1)', [GIO])).rows
  ham = (await c.query('select * from public.fn_tai_ham_nong($1, 15)', [GIO])).rows
} catch (e) { console.error('❌ Không đọc được sổ đo tải (đã áp mig 202612190022 chưa?): ' + e.message); await c.end(); process.exit(1) }
await c.end()

const ng = Object.fromEntries(tt.nguong.map((n) => [n.ma, n]))
let baoDong = 0, canhBao = 0
const muc = (ma, giaTri, ghiChu = '') => {
  const n = ng[ma]; if (!n) return ['?', ma, '-', '-', '-', ghiChu]
  if (giaTri == null) return ['·', n.ten, 'chưa có số', `${so(n.canh_bao, 1)} / ${so(n.bao_dong, 1)} ${n.don_vi}`, ghiChu]
  const m = giaTri >= Number(n.bao_dong) ? '✗ BÁO ĐỘNG' : giaTri >= Number(n.canh_bao) ? '! cảnh báo' : '✔'
  if (m.startsWith('✗')) baoDong++; else if (m.startsWith('!')) canhBao++
  return [m, n.ten, `${so(giaTri, 2)} ${n.don_vi}`, `${so(n.canh_bao, 1)} / ${so(n.bao_dong, 1)}`, ghiChu]
}

in_(`# Sổ đo tải — ${GIO} giờ gần nhất (in lúc ${gioVN(Date.now())} giờ VN)`)
in_()
// ── 1. Máy đo còn chạy không
const cuoi = tt.mau_cuoi
const tuoiPhut = cuoi ? Math.round((Date.now() - new Date(cuoi.luc).getTime()) / 60000) : null
let mayNgung = false
if (!cuoi) { in_('✗ Sổ CHƯA có mẫu nào — job cron `tai-chup-mau` chưa bật (chạy file supabase/migrations/202612190023_tai_do_luong_cron_sql_editor.sql ở SQL Editor).'); mayNgung = true }
else if (tuoiPhut > 25) { in_(`✗ MÁY ĐO NGỪNG: mẫu cuối lúc ${gioVN(cuoi.luc)} (${tuoiPhut} phút trước). Job \`tai-chup-mau\` không chạy — số dưới đây đã cũ.`); mayNgung = true }
else in_(`✔ Máy đo đang chạy: ${tt.so_mau} mẫu trong khoảng, mẫu cuối ${gioVN(cuoi.luc)} (${tuoiPhut} phút trước, mỗi lượt chụp ${cuoi.chup_ms} ms).`)
in_()

// ── 2. So ngưỡng
in_('## So với ngưỡng (đỉnh trong khoảng xem)')
const hamLuot = ham.reduce((a, h) => (Number(h.dinh_10p_luot) > Number(a?.dinh_10p_luot ?? -1) && h.doi_tuong !== '(khác)' && !['claude', 'he_thong', 'viec_nen'].includes(h.mang) ? h : a), null)
const g7 = tt.game_7_ngay
bang(['', 'Chỉ số', 'Đo được', 'Ngưỡng cảnh báo / báo động', 'Ghi chú'], [
  muc('ket_noi_pt', tt.ket_noi_dinh ? (100 * tt.ket_noi_dinh.ket_noi) / tt.ket_noi_dinh.ket_noi_tran : null, tt.ket_noi_dinh ? `${tt.ket_noi_dinh.ket_noi} / ${tt.ket_noi_dinh.ket_noi_tran} lúc ${gioVN(tt.ket_noi_dinh.luc)}` : ''),
  muc('tai_tong', tt.tai_dinh?.nhan ?? null, tt.tai_dinh ? `lúc ${gioVN(tt.tai_dinh.luc)}` : ''),
  muc('tai_nguoi_dung', tt.tai_nguoi_dung_dinh?.nhan ?? null, tt.tai_nguoi_dung_dinh ? `lúc ${gioVN(tt.tai_nguoi_dung_dinh.luc)}` : ''),
  muc('ham_nong_luot', hamLuot ? Number(hamLuot.dinh_10p_luot) : null, hamLuot ? `${hamLuot.doi_tuong} lúc ${gioVN(hamLuot.dinh_luc)}` : ''),
  muc('gd_dai_s', cuoi?.gd_dai_nhat_s ?? null, 'mẫu cuối'),
  muc('deadlock', Number(tt.deadlock) < Number(ng.deadlock?.canh_bao ?? 0) ? Number(tt.deadlock) : null, `cả khoảng: ${so(tt.deadlock)} lần khoá chéo · ${so(tt.rollback)} giao dịch huỷ`),
  muc('game_ti_trong', Number(g7.nguoi_dung_giay) >= 60 ? (100 * Number(g7.game_giay)) / Number(g7.nguoi_dung_giay) : null, `${g7.so_ngay} ngày đã gom: game ${so(g7.game_giay)} / ${so(g7.nguoi_dung_giay)} giây DB giờ cao điểm`),
  muc('co_db_mb', cuoi?.co_db_mb ?? null),
])
in_()

// ── 3. Tải theo mảng
in_('## Tải theo mảng')
bang(['Mảng', 'Lượt gọi', 'Giây DB', 'Tỉ trọng', 'Đỉnh 10 phút (giây DB)', 'Lúc đỉnh'],
  mang.map((m) => [m.mang, so(m.luot), so(m.giay, 1), so(m.ti_trong_pt, 1) + ' %', so(m.dinh_10p_giay, 1), m.dinh_luc ? gioVN(m.dinh_luc) : '']))
in_()

// ── 4. Hàm / bảng nóng
in_('## 15 hàm / bảng tốn nhất')
bang(['Đối tượng', 'Mảng', 'Vai', 'Lượt', 'Giây DB', 'TB ms', 'Đỉnh lượt / 10 phút', 'Lúc đỉnh'],
  ham.map((h) => [h.doi_tuong, h.mang, h.vai, so(h.luot), so(h.giay, 1), so(h.tb_ms), so(h.dinh_10p_luot), h.dinh_luc ? gioVN(h.dinh_luc) : '']))
in_()

// ── 5. Cảnh báo đã ghi
in_(`## Cảnh báo máy đã ghi (${tt.canh_bao.length})`)
bang(['Lúc', 'Mức', 'Chỉ số', 'Giá trị', 'Chi tiết'],
  tt.canh_bao.map((x) => [gioVN(x.luc), x.muc === 'bao_dong' ? '✗ BÁO ĐỘNG' : '! cảnh báo', x.ten, `${so(x.gia_tri, 2)} ${x.don_vi}`, x.chi_tiet ?? '']))
baoDong += tt.canh_bao.filter((x) => x.muc === 'bao_dong').length
in_()

// ── 6. Vercel: số lượt build mỗi ngày (GitHub giữ một bản ghi cho mỗi lượt Vercel build)
if (!BO_VERCEL) {
  in_('## Vercel — số lượt build mỗi ngày (trần gói: ' + VERCEL_TRAN + ' / ngày, tính chung mọi project)')
  try {
    const remote = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: root, encoding: 'utf8' }).trim().replace(/^.*github\.com[:/]/, '').replace(/\.git$/, '')
    const raw = execFileSync('gh', ['api', `repos/${remote}/deployments?per_page=100`, '--jq', '.[] | [.created_at, .environment] | @tsv'], { cwd: root, encoding: 'utf8' })
    const theoNgay = new Map()
    for (const l of raw.split('\n').filter(Boolean)) { const [luc, moi] = l.split('\t'); const k = ngayVN(luc); const o = theoNgay.get(k) ?? { n: 0, pj: new Map() }; o.n++; o.pj.set(moi, (o.pj.get(moi) ?? 0) + 1); theoNgay.set(k, o) }
    const ngay = [...theoNgay.keys()].sort().slice(-7)
    bang(['Ngày (giờ VN)', '', 'Lượt build', 'Theo project'], ngay.map((k) => { const o = theoNgay.get(k); const m = o.n >= VERCEL_BAO_DONG ? '✗ BÁO ĐỘNG' : o.n >= VERCEL_CANH_BAO ? '! cảnh báo' : '✔'; if (m.startsWith('✗')) baoDong++; else if (m.startsWith('!')) canhBao++; return [k, m, String(o.n), [...o.pj].map(([p, n]) => `${p.replace(/^Production – /, '')} ${n}`).join(' · ')] }))
    in_('  (Chỉ đếm repo này và 100 lượt gần nhất. Số request / băng thông / lượt chạy hàm của Vercel KHÔNG đọc được từ đây — xem tab Usage trên Vercel.)')
  } catch (e) { in_('  Không đếm được (cần `gh` đã đăng nhập): ' + String(e.message).split('\n')[0]) }
  in_()
}

in_(mayNgung ? '✗ Máy đo không chạy — sửa trước, rồi mới tin các số trên.' : baoDong ? `✗ ${baoDong} mục BÁO ĐỘNG — làm theo spec-kien-truc.md §15.3.` : canhBao ? `! ${canhBao} mục cảnh báo — xem spec-kien-truc.md §15.3.` : '✔ Không mục nào chạm ngưỡng.')

if (GHI) {
  const dir = path.join(root, 'reports', 'do-tai'); fs.mkdirSync(dir, { recursive: true })
  const f = path.join(dir, `do-tai-${ngayVN(Date.now())}.md`); fs.writeFileSync(f, dong.join('\n') + '\n', 'utf8'); console.log('\nĐã ghi ' + path.relative(root, f))
}
process.exit(mayNgung || baoDong ? 1 : 0)
