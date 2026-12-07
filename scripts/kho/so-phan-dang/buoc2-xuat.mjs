// SỔ PHÂN DẠNG — BƯỚC 2 (phân dạng trong một chủ đề): gom câu theo chủ đề bước 1 đã gán. Không đụng DB.
//   node scripts/kho/so-phan-dang/buoc2-xuat.mjs <thư mục lô gốc> <thư mục lượt> [cỡ lô=70] [--chi ma1,ma2,…]
// Đọc <lượt>/b1-NN.out.json (+ <lượt>/chuyen.json nếu có: {ma_cau: NCD} — câu bước 2 trả về "KHÔNG THUỘC CHỦ ĐỀ" đã xếp lại).
// Ghi <lượt>/<NCD>/lo-NN.json (câu đầy đủ, bỏ nhan_cu) + <lượt>/b1-ket_qua.json. HINH / KHAC không sang bước 2.
// --chi: chỉ xuất các câu này (lượt xếp lại) vào <lượt>/<NCD>/lai-NN.json.
import fs from 'node:fs'
import path from 'node:path'
const args = process.argv.slice(2)
const iChi = args.indexOf('--chi')
const chi = iChi >= 0 ? new Set(args[iChi + 1].split(',')) : null
const [nguon, luot, coArg] = args.filter((a, i) => !a.startsWith('--') && (iChi < 0 || i !== iChi + 1))
const co = +(coArg ?? 70)
const cau = new Map()
for (const f of fs.readdirSync(nguon).filter((x) => /^lo-\d+\.json$/.test(x)).sort()) for (const c of JSON.parse(fs.readFileSync(path.join(nguon, f), 'utf8'))) { delete c.nhan_cu; cau.set(c.ma_cau, c) }

const loi = [], b1 = []
for (const f of fs.readdirSync(luot).filter((x) => /^b1-\d+\.json$/.test(x)).sort()) {
  const vao = JSON.parse(fs.readFileSync(path.join(luot, f), 'utf8'))
  const fo = path.join(luot, f.replace('.json', '.out.json'))
  if (!fs.existsSync(fo)) { loi.push(`${f}: chưa có .out.json`); continue }
  const ra = new Map(JSON.parse(fs.readFileSync(fo, 'utf8')).map((r) => [r.ma_cau, r]))
  for (const v of vao) {
    const r = ra.get(v.ma_cau)
    if (!r || !/^(NCD\d+|HINH|KHAC)$/.test(r.cd ?? '')) { loi.push(`${f}: ${v.ma_cau} thiếu / cd lạ "${r?.cd}"`); continue }
    b1.push({ ma_cau: v.ma_cau, cd: r.cd, chac: r.chac === 'vua' ? 'vua' : 'cao', ly_do: r.ly_do ?? '' })
  }
}
if (loi.length) { console.error(loi.slice(0, 20).join('\n')); console.error(`✖ ${loi.length} lỗi — chưa xuất bước 2`); process.exit(1) }
const fChuyen = path.join(luot, 'chuyen.json')
const chuyen = fs.existsSync(fChuyen) ? JSON.parse(fs.readFileSync(fChuyen, 'utf8')) : {}
for (const r of b1) if (chuyen[r.ma_cau]) { r.cd_b1 = r.cd; r.cd = chuyen[r.ma_cau] }
fs.writeFileSync(path.join(luot, 'b1-ket_qua.json'), JSON.stringify(b1, null, 1))

const nhom = {}
for (const r of b1) if (/^NCD/.test(r.cd) && (!chi || chi.has(r.ma_cau))) (nhom[r.cd] ??= []).push(cau.get(r.ma_cau))
const dem = {}
for (const r of b1) dem[r.cd] = (dem[r.cd] ?? 0) + 1
for (const [cd, ds] of Object.entries(nhom)) {
  const d = path.join(luot, cd)
  fs.mkdirSync(d, { recursive: true })
  const tien = chi ? 'lai' : 'lo'
  for (let i = 0, n = 0; i < ds.length; i += co) fs.writeFileSync(path.join(d, `${tien}-${String(++n).padStart(2, '0')}.json`), JSON.stringify(ds.slice(i, i + co), null, 1))
}
console.log(`✔ bước 1: ${b1.length} câu · vừa ${b1.filter((r) => r.chac === 'vua').length}`)
console.log(Object.entries(dem).sort().map(([k, v]) => `${k} ${v}${nhom[k] ? ` → ${Math.ceil(nhom[k].length / co)} lô` : ''}`).join('\n'))
