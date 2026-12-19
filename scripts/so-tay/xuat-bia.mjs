// XUẤT BÌA SỔ TAY KIẾN THỨC — mỗi bìa MỘT file PDF A4 riêng (Thùy 13/12: "bìa in riêng").
// Nguồn thiết kế: mockups/bia-so-tay-kien-thuc.html (chế độ một bìa ?khoi=…&loai=…). Dùng Chrome có sẵn qua puppeteer-core; cần mạng (phông Be Vietnam Pro).
//
// Chạy từ gốc repo:
//   node scripts/so-tay/xuat-bia.mjs                         → cả bộ: lớp 1–12 × (cơ bản, nâng cao) = 24 file
//   node scripts/so-tay/xuat-bia.mjs --khoi 6,9              → chỉ lớp 6 và 9 (cả hai loại)
//   node scripts/so-tay/xuat-bia.mjs --khoi 9 --loai nc      → chỉ bìa nâng cao lớp 9
//   node scripts/so-tay/xuat-bia.mjs --khoi 8 --loai cb --mon "Đại số" --phu "Học kì 2" --tua "Sách|bài tập" --nhan "916 bài" --mota "Đề Hà Nội · Xếp theo từng dạng" --cua "Sách này của" --ten Bia-Sach-bai-tap-Dai-so-8-Hoc-ki-2
//     (tua / nhan / mota / cua: chữ thay trên bìa cho cuốn khác; ten: tên file ra, chỉ dùng khi xuất đúng một bìa)
//   node scripts/so-tay/xuat-bia.mjs --khoi 9 --phu "Học kì 1" --mon Toán --dich reports/bia-so-tay
// File ra: <dich>/Bia-So-tay-<Mon>-<khối>[-<dòng thêm>]-co-ban.pdf · …-nang-cao.pdf
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const GOC_REPO = join(dirname(fileURLToPath(import.meta.url)), '../..')
const NGUON = join(GOC_REPO, 'mockups/bia-so-tay-kien-thuc.html')
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync)

const thamSo = ten => { const i = process.argv.indexOf('--' + ten); return i > 0 ? process.argv[i + 1] : undefined }
const KHOI = (thamSo('khoi') ?? '1,2,3,4,5,6,7,8,9,10,11,12').split(',').map(Number)
const LOAI = thamSo('loai') ? [thamSo('loai')] : ['cb', 'nc']
const MON = thamSo('mon') ?? 'Toán'
const PHU = thamSo('phu') ?? ''
const CHU = Object.fromEntries(['tua', 'nhan', 'mota', 'cua'].map(k => [k, thamSo(k)]).filter(x => x[1]))
const TEN = thamSo('ten')
if (TEN && KHOI.length * LOAI.length !== 1) throw new Error('--ten chỉ dùng khi xuất đúng một bìa (một --khoi và một --loai)')
const DICH = resolve(GOC_REPO, thamSo('dich') ?? 'reports/bia-so-tay')

if (!CHROME) throw new Error('Không thấy Chrome / Edge trên máy')
if (KHOI.some(k => !Number.isInteger(k) || k < 1 || k > 12)) throw new Error('--khoi phải là các số 1–12, cách nhau dấu phẩy')
if (LOAI.some(l => l !== 'cb' && l !== 'nc')) throw new Error('--loai chỉ nhận cb (cơ bản) hoặc nc (nâng cao)')

// Tên file không dấu: "Học kì 1" → "Hoc-ki-1"
const khongDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '')

mkdirSync(DICH, { recursive: true })
const trinhDuyet = await puppeteer.launch({ executablePath: CHROME, headless: 'new' })
try {
  const trang = await trinhDuyet.newPage()
  for (const khoi of KHOI) for (const loai of LOAI) {
    const q = new URLSearchParams({ khoi, loai, mon: MON, phu: PHU, ...CHU })
    await trang.goto(pathToFileURL(NGUON).href + '?' + q, { waitUntil: 'networkidle0' })
    await trang.evaluate(() => document.fonts.ready)
    // Soát trước khi xuất: phông đã tải, logo đã hiện, đúng một bìa — thiếu là dừng, không xuất bìa hỏng.
    const loi = await trang.evaluate(() => {
      const l = []
      if (document.querySelectorAll('.bia').length !== 1) l.push('không ra đúng một bìa')
      if (!document.fonts.check("900 20px 'Be Vietnam Pro'")) l.push('chưa tải được phông Be Vietnam Pro (kiểm tra mạng)')
      const logo = document.querySelector('.bia .logo img')
      if (!logo || !logo.complete || !logo.naturalWidth) l.push('không tải được logo')
      return l
    })
    if (loi.length) throw new Error(`Lớp ${khoi} ${loai}: ${loi.join(' · ')}`)
    const ten = TEN ? TEN + '.pdf' : ['Bia-So-tay', khongDau(MON), khoi, khongDau(PHU), loai === 'nc' ? 'nang-cao' : 'co-ban'].filter(Boolean).join('-') + '.pdf'
    const file = join(DICH, ten)
    await trang.pdf({ path: file, preferCSSPageSize: true, printBackground: true })
    const soTrang = (readFileSync(file).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length
    if (soTrang !== 1) throw new Error(`${ten}: ra ${soTrang} trang, phải đúng 1 trang`)
    console.log('✔', ten, `(${Math.round(readFileSync(file).length / 1024)} KB)`)
  }
} finally { await trinhDuyet.close() }
console.log('Đã xuất vào', DICH)
