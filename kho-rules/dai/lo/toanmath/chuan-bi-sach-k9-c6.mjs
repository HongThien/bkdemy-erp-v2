// chuan-bi-sach-k9-c6.mjs — dựng THƯ MỤC LÀM VIỆC cho lô sách K9 Chương 6 (KNTT, Word: Bài 18 + Bài 19), batch B120. CHỈ GHI TỆP, không DB.
//   node kho-rules/dai/lo/toanmath/chuan-bi-sach-k9-c6.mjs
// Mỗi "đề" B120-NN = MỘT phần của sách (ví dụ theo dạng / trắc nghiệm / tự luyện) của một bài:
//   <LV>\de-trich.txt        trích từ tệp Đề bài (đã đổi công thức MathType ra LaTeX bởi mathtype-thu/doc-docx.mjs)
//   <LV>\loi-giai-trich.txt  trích từ tệp Lời giải (cùng phần) — NHÂN CHỨNG, không phải nguồn chép
//   <LV>\img-de\ · img-lg\   ảnh (png/jpeg/gif) nhúng trong Word, đúng tên imageN trong [[img:imageN.ext]]
//   <LV>\de.boc.json         { file, sha256 } cho cổng dung-de-tu-soan.mjs
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { spawnSync } from 'node:child_process'
const SRC = process.env.BK_SRC || 'E:/BK ACADEMY/Năm học 2025 - 2026/Tài liệu tham khảo/Lớp 9/Chương 6_Hàm số y=ax^2 và phương trình bậc hai_Toán 9_KNTT/Chương 6_Hàm số y=ax^2 và phương trình bậc hai'
const TXT = process.env.BK_TXT_C6 // thư mục chứa <tên>/<tên>.txt do doc-docx.mjs trích
if (!TXT) { console.error('Đặt BK_TXT_C6 = thư mục đã trích (mỗi tệp docx một thư mục con, doc-docx.mjs --ra)'); process.exit(2) }
const LVG = `${process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec'}/de-thi/toanmath/B120`
const BAI = {
  18: { de: 'Bài 18_Hàm số y=ax^2_Đề bài', lg: 'Bài 18_Hàm số y=ax^2_Lời giải' },
  19: { de: 'Bài 19_Phương trình bậc hai một ẩn_Đề bài', lg: 'Bài 19_Phương trình bậc hai một ẩn_Lời giải' },
}
// [từ, đến] theo SỐ DÒNG của tệp .txt (1-based, gồm cả hai đầu)
const DE = [
  { ma: 'B120-01', bai: 18, ten: 'Ví dụ theo dạng', d: [98, 235], g: [98, 478] },
  { ma: 'B120-02', bai: 18, ten: 'Bài tập trắc nghiệm', d: [236, 334], g: [479, 766] },
  { ma: 'B120-03', bai: 18, ten: 'Bài tập tự luyện', d: [335, 420], g: [767, 1053] },
  { ma: 'B120-04', bai: 19, ten: 'Ví dụ theo dạng', d: [111, 208], g: [111, 495] },
  { ma: 'B120-05', bai: 19, ten: 'Bài tập trắc nghiệm', d: [209, 269], g: [496, 634] },
  { ma: 'B120-06', bai: 19, ten: 'Bài tập tự luyện', d: [270, 363], g: [635, 1031] },
]
const doc = (ten) => fs.readFileSync(`${TXT}/${ten}/${ten}.txt`, 'utf8').split(/\r?\n/)
const dang = (b) => { // magic bytes ⇒ đuôi thật (các tệp .tmp trong Word là ảnh)
  if (b[0] === 0x89 && b[1] === 0x50) return 'png'; if (b[0] === 0xff && b[1] === 0xd8) return 'jpeg'; if (b.slice(0, 3).toString() === 'GIF') return 'gif'
  if (b[0] === 0x01 && b[1] === 0 && b[2] === 0 && b[3] === 0) return 'emf'; return null }
const tmp = fs.mkdtempSync(path.join(process.env.TEMP || '/tmp', 'c6-'))
const giaiNen = (ten) => { // unzip word/media 1 lần cho mỗi docx
  const dir = `${tmp}/${ten}`; fs.mkdirSync(dir, { recursive: true })
  const r = spawnSync('unzip', ['-o', '-q', `${SRC}/${ten}.docx`, 'word/media/*', '-d', dir]); if (r.status > 1) throw new Error('unzip ' + ten)
  return `${dir}/word/media` }
const nen = {}
for (const [n, t] of Object.entries(BAI)) { nen[n] = { de: giaiNen(t.de), lg: giaiNen(t.lg) } }
for (const e of DE) {
  const LV = `${LVG}/${e.ma}`; fs.mkdirSync(`${LV}/img`, { recursive: true }); fs.mkdirSync(`${LV}/tam`, { recursive: true })
  const t = BAI[e.bai], out = {}
  for (const [k, ten, r] of [['de', t.de, e.d], ['lg', t.lg, e.g]]) {
    const dong = doc(ten).slice(r[0] - 1, r[1])
    fs.writeFileSync(`${LV}/${k === 'de' ? 'de-trich' : 'loi-giai-trich'}.txt`, dong.join('\n') + '\n')
    const ten_anh = [...new Set(dong.join('\n').match(/\[\[img:[^\]]+\]\]/g)?.map((s) => s.slice(6, -2)) ?? [])]
    const thuMuc = `${LV}/img-${k}`; fs.mkdirSync(thuMuc, { recursive: true })
    let ok = 0, bo = []
    for (const a of ten_anh) {
      const goc = `${nen[e.bai][k]}/${a}`; if (!fs.existsSync(goc)) { bo.push(a + ' (không có trong docx)'); continue }
      const buf = fs.readFileSync(goc), d = dang(buf) ?? (/\.(emf|wmf)$/i.test(a) ? 'emf' : null); if (!d) { bo.push(`${a} (không rõ loại)`); continue }
      if (d === 'emf') { // vector ⇒ PNG bằng wmf_sang_png.ps1 (System.Drawing)
        const dEmf = `${tmp}/emf-${e.ma}-${k}`; fs.mkdirSync(dEmf, { recursive: true }); fs.writeFileSync(`${dEmf}/${a.replace(/\.[^.]+$/, '')}.emf`, buf)
        // lệnh System.Drawing tại chỗ (cùng cách của scripts/anh/wmf_sang_png.ps1; máy này chặn chạy tệp .ps1 theo ExecutionPolicy)
        const ps = `Add-Type -AssemblyName System.Drawing; Get-ChildItem '${dEmf}' -File | ForEach-Object { $i=[System.Drawing.Image]::FromFile($_.FullName); $w=[Math]::Max(60,[int]($i.Width*3)); $h=[Math]::Max(30,[int]($i.Height*3)); $b=New-Object System.Drawing.Bitmap $w,$h; $g=[System.Drawing.Graphics]::FromImage($b); $g.Clear([System.Drawing.Color]::White); $g.SmoothingMode='AntiAlias'; $g.DrawImage($i,0,0,$w,$h); $g.Dispose(); $b.Save('${thuMuc}/'+$_.BaseName+'.png',[System.Drawing.Imaging.ImageFormat]::Png); $b.Dispose(); $i.Dispose() }`
        const r = spawnSync('powershell', ['-NoProfile', '-Command', ps], { encoding: 'utf8' })
        if (fs.existsSync(`${thuMuc}/${a.replace(/\.[^.]+$/, '')}.png`)) ok++; else bo.push(`${a} (emf không đổi được: ${(r.stderr || r.stdout || '').slice(0, 80)})`)
        continue }
      fs.writeFileSync(`${thuMuc}/${a.replace(/\.[^.]+$/, '')}.${d}`, buf); ok++ }
    out[k] = { dong: dong.length, anh: ten_anh.length, chep: ok, bo }
  }
  const sha = crypto.createHash('sha256').update(fs.readFileSync(`${SRC}/${t.de}.docx`)).update(`|${e.ma}`).digest('hex')
  fs.writeFileSync(`${LV}/de.boc.json`, JSON.stringify({ file: `${t.de}.docx (${e.ten})`, sha256: sha }, null, 1))
  console.log(e.ma, `Bài ${e.bai} · ${e.ten}`, JSON.stringify(out))
}
fs.rmSync(tmp, { recursive: true, force: true })
