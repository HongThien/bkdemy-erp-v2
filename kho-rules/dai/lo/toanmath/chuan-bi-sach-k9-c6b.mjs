// chuan-bi-sach-k9-c6b.mjs — như chuan-bi-sach-k9-c6.mjs nhưng cho lô B121: Bài 20, Bài 21, Luyện tập chung 18&19 / 20&21, Ôn tập cuối chương 6. CHỈ GHI TỆP, không DB.
//   BK_TXT_C6=<thư mục doc-docx.mjs đã trích> node kho-rules/dai/lo/toanmath/chuan-bi-sach-k9-c6b.mjs
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { spawnSync } from 'node:child_process'
const SRC = process.env.BK_SRC || 'E:/BK ACADEMY/Năm học 2025 - 2026/Tài liệu tham khảo/Lớp 9/Chương 6_Hàm số y=ax^2 và phương trình bậc hai_Toán 9_KNTT/Chương 6_Hàm số y=ax^2 và phương trình bậc hai'
const TXT = process.env.BK_TXT_C6
if (!TXT) { console.error('Đặt BK_TXT_C6 = thư mục đã trích (mỗi tệp docx một thư mục con, doc-docx.mjs --ra)'); process.exit(2) }
const LVG = `${process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec'}/de-thi/toanmath/B121`
const NGUON = {
  b20: { de: 'Bài 20_Định lý Vi-et và ứng dụng_Đề bài', lg: 'Bài 20_Định lý Vi-et và ứng dụng_Lời giải' },
  b21: { de: 'Bài 21_Giải bài toán bằng cách lập phương trình_Đề bài', lg: 'Bài 21_Giải bài toán bằng cách lập phương trình_Lời giải' },
  lt1819: { de: 'LUYỆN TẬP CHUNG SAU KHI HỌC XONG BÀI 18&19_Đề bài', lg: 'LUYỆN TẬP CHUNG SAU KHI HỌC XONG BÀI 18&19_Lời giải' },
  lt2021: { de: 'LUYỆN TẬP CHUNG SAU KHI HỌC XONG BÀI 20&21_Đề bài', lg: 'LUYỆN TẬP CHUNG SAU KHI HỌC XONG BÀI 20&21_Lời giải' },
  on: { de: 'ÔN TẬP CUỐI CHƯƠNG 6_ĐỀ BÀI', lg: 'ÔN TẬP CUỐI CHƯƠNG 6_LỜI GIẢI' },
}
// [từ, đến] theo SỐ DÒNG của tệp .txt (1-based, gồm cả hai đầu)
export const DE = [
  { ma: 'B121-01', nguon: 'b20', ten: 'Ví dụ theo dạng (Dạng 1–5)', d: [37, 98], g: [37, 173] },
  { ma: 'B121-02', nguon: 'b20', ten: 'Ví dụ theo dạng (Dạng 6–9)', d: [99, 163], g: [174, 385] },
  { ma: 'B121-03', nguon: 'b20', ten: 'Bài tập trắc nghiệm', d: [164, 202], g: [386, 519] },
  { ma: 'B121-04', nguon: 'b20', ten: 'Bài tập tự luyện', d: [203, 264], g: [520, 728] },
  { ma: 'B121-05', nguon: 'b21', ten: 'Ví dụ theo dạng', d: [34, 85], g: [34, 245] },
  { ma: 'B121-06', nguon: 'b21', ten: 'Bài tập trắc nghiệm', d: [86, 142], g: [246, 542] },
  { ma: 'B121-07', nguon: 'b21', ten: 'Bài tập tự luyện', d: [143, 161], g: [543, 643] },
  { ma: 'B121-08', nguon: 'lt1819', ten: 'Luyện tập chung sau Bài 18 và 19', d: [1, 91], g: [1, 359] },
  { ma: 'B121-09', nguon: 'lt2021', ten: 'Luyện tập chung sau Bài 20 và 21', d: [1, 42], g: [1, 276] },
  { ma: 'B121-10', nguon: 'on', ten: 'Ôn tập cuối chương 6 — Phần 1 trắc nghiệm', d: [1, 122], g: [1, 354] },
  { ma: 'B121-11', nguon: 'on', ten: 'Ôn tập cuối chương 6 — Phần 2 tự luận', d: [123, 170], g: [355, 634] },
]
const doc = (ten) => fs.readFileSync(`${TXT}/${ten}/${ten}.txt`, 'utf8').split(/\r?\n/)
const dang = (b) => {
  if (b[0] === 0x89 && b[1] === 0x50) return 'png'; if (b[0] === 0xff && b[1] === 0xd8) return 'jpeg'; if (b.slice(0, 3).toString() === 'GIF') return 'gif'
  if (b[0] === 0x01 && b[1] === 0 && b[2] === 0 && b[3] === 0) return 'emf'; return null }
const tmp = fs.mkdtempSync(path.join(process.env.TEMP || '/tmp', 'c6b-'))
const giaiNen = (ten) => {
  const dir = `${tmp}/${ten}`; fs.mkdirSync(dir, { recursive: true })
  const r = spawnSync('unzip', ['-o', '-q', `${SRC}/${ten}.docx`, 'word/media/*', '-d', dir]); if (r.status > 1) throw new Error('unzip ' + ten)
  return `${dir}/word/media` }
const nen = {}
for (const [n, t] of Object.entries(NGUON)) { nen[n] = { de: giaiNen(t.de), lg: giaiNen(t.lg) } }
for (const e of DE) {
  const LV = `${LVG}/${e.ma}`; fs.mkdirSync(`${LV}/img`, { recursive: true }); fs.mkdirSync(`${LV}/tam`, { recursive: true })
  const t = NGUON[e.nguon], out = {}
  for (const [k, ten, r] of [['de', t.de, e.d], ['lg', t.lg, e.g]]) {
    const dong = doc(ten).slice(r[0] - 1, r[1])
    fs.writeFileSync(`${LV}/${k === 'de' ? 'de-trich' : 'loi-giai-trich'}.txt`, dong.join('\n') + '\n')
    const ten_anh = [...new Set(dong.join('\n').match(/\[\[img:[^\]]+\]\]/g)?.map((s) => s.slice(6, -2)) ?? [])]
    const thuMuc = `${LV}/img-${k}`; fs.mkdirSync(thuMuc, { recursive: true })
    let ok = 0; const bo = []
    for (const a of ten_anh) {
      const goc = `${nen[e.nguon][k]}/${a}`; if (!fs.existsSync(goc)) { bo.push(a + ' (không có trong docx)'); continue }
      const buf = fs.readFileSync(goc), d = dang(buf) ?? (/\.(emf|wmf)$/i.test(a) ? 'emf' : null); if (!d) { bo.push(`${a} (không rõ loại)`); continue }
      if (d === 'emf') {
        const dEmf = `${tmp}/emf-${e.ma}-${k}`; fs.mkdirSync(dEmf, { recursive: true }); fs.writeFileSync(`${dEmf}/${a.replace(/\.[^.]+$/, '')}.emf`, buf)
        const ps = `Add-Type -AssemblyName System.Drawing; Get-ChildItem '${dEmf}' -File | ForEach-Object { $i=[System.Drawing.Image]::FromFile($_.FullName); $w=[Math]::Max(60,[int]($i.Width*3)); $h=[Math]::Max(30,[int]($i.Height*3)); $b=New-Object System.Drawing.Bitmap $w,$h; $g=[System.Drawing.Graphics]::FromImage($b); $g.Clear([System.Drawing.Color]::White); $g.SmoothingMode='AntiAlias'; $g.DrawImage($i,0,0,$w,$h); $g.Dispose(); $b.Save('${thuMuc}/'+$_.BaseName+'.png',[System.Drawing.Imaging.ImageFormat]::Png); $b.Dispose(); $i.Dispose() }`
        const rr = spawnSync('powershell', ['-NoProfile', '-Command', ps], { encoding: 'utf8' })
        if (fs.existsSync(`${thuMuc}/${a.replace(/\.[^.]+$/, '')}.png`)) ok++; else bo.push(`${a} (emf không đổi được: ${(rr.stderr || rr.stdout || '').slice(0, 80)})`)
        continue }
      fs.writeFileSync(`${thuMuc}/${a.replace(/\.[^.]+$/, '')}.${d}`, buf); ok++ }
    out[k] = { dong: dong.length, anh: ten_anh.length, chep: ok, bo }
  }
  const sha = crypto.createHash('sha256').update(fs.readFileSync(`${SRC}/${t.de}.docx`)).update(`|${e.ma}`).digest('hex')
  fs.writeFileSync(`${LV}/de.boc.json`, JSON.stringify({ file: `${t.de}.docx (${e.ten})`, sha256: sha }, null, 1))
  console.log(e.ma, `${e.nguon} · ${e.ten}`, JSON.stringify(out))
}
fs.rmSync(tmp, { recursive: true, force: true })
