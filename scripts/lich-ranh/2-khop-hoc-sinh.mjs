// Khớp (lớp, tên) trong bảng với hoc_sinh — CHỈ ĐỌC. Khớp khi trong ĐÚNG lớp đó có đúng MỘT em trùng tên đầy đủ,
// hoặc đúng MỘT em có tên kết thúc bằng tên trong bảng (bảng hay ghi tên gọi: "Minh Khôi"). Còn lại ⇒ không ghi.
import fs from 'node:fs'
import pg from 'pg'
process.loadEnvFile('.env')
const S = process.env.LR_DIR
const { ds } = JSON.parse(fs.readFileSync(`${S}/lr.json`, 'utf8'))
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO || process.env.DATABASE_URL })
await c.connect()
const ch = (s) => s.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim()
const { rows: hl } = await c.query(`
  select distinct l.ten_lop, l.mon, h.id, h.ho_ten, h.ma_hs, h.trang_thai
    from hoc_sinh_lop hl join lop l on l.id = hl.lop_id join hoc_sinh h on h.id = hl.hoc_sinh_id
   where hl.trang_thai = 'dang_hoc' and l.trang_thai = 'dang_hoc'`)
const theoLop = {}
for (const r of hl) (theoLop[ch(r.ten_lop)] ??= new Map()).set(r.id, r)
const co = ds.filter((e) => e.khung.length)
const kq = [], treo = []
for (const e of co) {
  const lop = theoLop[ch(e.lop)]
  if (!lop) { treo.push({ ...e, vi: `không thấy lớp ${e.lop} đang học` }); continue }
  const t = ch(e.ten); const ung = [...lop.values()]
  let m = ung.filter((h) => ch(h.ho_ten) === t), kieu = 'đủ tên'
  if (!m.length) { m = ung.filter((h) => ch(h.ho_ten).endsWith(' ' + t)); kieu = 'tên gọi' }
  if (m.length === 1) kq.push({ ...e, hs: m[0].id, ho_ten: m[0].ho_ten, ma_hs: m[0].ma_hs, tt: m[0].trang_thai, kieu })
  else treo.push({ ...e, vi: m.length ? `trùng ${m.length} em: ${m.map((h) => h.ho_ten).join(' | ')}` : `lớp ${e.lop} không có em tên này`, lopCo: ung.map((h) => h.ho_ten).sort() })
}
// một em DB bị hai dòng bảng trỏ tới ⇒ nghi khớp sai
const dem = {}; for (const k of kq) (dem[k.hs] ??= []).push(k)
const trung = Object.values(dem).filter((a) => a.length > 1)
fs.writeFileSync(`${S}/lr_khop.json`, JSON.stringify({ kq, treo }, null, 1))
console.log(`em có khung ${co.length} → khớp ${kq.length} (đủ tên ${kq.filter((k) => k.kieu === 'đủ tên').length} · tên gọi ${kq.filter((k) => k.kieu === 'tên gọi').length}) · chưa khớp ${treo.length} · khung khớp ${kq.reduce((s, k) => s + k.khung.length, 0)}`)
console.log('— khớp theo tên gọi:'); for (const k of kq.filter((x) => x.kieu === 'tên gọi')) console.log(`  ${k.lop} "${k.ten}" → ${k.ho_ten} (${k.ma_hs})`)
console.log('— trạng thái khác dang_hoc:', kq.filter((k) => k.tt !== 'dang_hoc').map((k) => `${k.ho_ten}:${k.tt}`).join(', ') || 'không')
console.log('— một em bị 2 dòng trỏ:', trung.map((a) => a.map((k) => `${k.lop} ${k.ten}`).join(' = ')).join(' ; ') || 'không')
console.log('— CHƯA KHỚP:'); for (const t of treo) console.log(`  dòng ${t.dong} ${t.lop} "${t.ten}" (${t.khung.length} khung): ${t.vi}${t.lopCo ? '\n      lớp có: ' + t.lopCo.join(', ') : ''}`)
const { rows: [so] } = await c.query(`select count(*)::int n, count(*) filter (where dong_at is null)::int mo from hs_lich_ranh`)
console.log('— sổ hiện có:', so)
await c.end()
