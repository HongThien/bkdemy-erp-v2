// ghi-dot.mjs — BƯỚC 1 (spec-giai-bai §C0, Thùy 11/12): ghi các đề CHỈ-ĐỀ của đợt 11/12 vào Kho đề thi.
//
//   node kho-rules/dai/lo/dot-1112-chi-de/ghi-dot.mjs <NHOM> [<MA> …] [--ghi]
//     NHOM = K5OL | K5CK | TM5 | LTV6 | NTL6 | A7 | K3 | K3L5 | A9 | LMN6 | TM7 · không --ghi ⇒ cổng + ghi.mjs chạy thử (ROLLBACK)
//
// Mỗi đề: tệp soạn kho-rules/dai/lo/dot-1112-chi-de/<NHOM>/<MA>.soan.md · thư mục làm việc <LAM>/<NHOM>/<MA>/ (img/).
// Script dựng de.boc.json (file + sha256 = vân tay tệp gốc nối mã đề ⇒ mỗi đề con một vân tay, chạy lại báo "đã có"),
// chép PDF gốc (đề con của PDF nhiều đề ⇒ chỉ các trang của đề, khai "Trang nguồn: x–y" trong GHI CHÚ), rồi
// dung-de-tu-soan.mjs --chi-de → ghi.mjs. Chạy tuần tự (ghi.mjs không chạy song song).
import { readFileSync, writeFileSync, existsSync, readdirSync, copyFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { join, basename } from 'node:path'

const REPO = 'C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2'
const LAM = 'C:/Users/WBPC/bk-kho-lam-viec/de-thi/_dot-1112'
const ZIP = `${LAM}/zip5a/Bộ đề Toán Kì 1 5A`
const args = process.argv.slice(2), GHI = args.includes('--ghi')
const [NHOM, ...chon] = args.filter((a) => !a.startsWith('--'))
const NGUON = {
  K5OL: { khoi: 5, goc: (ma) => `${ZIP}/Toan-5-Đề số ${ma.slice(-2)}.docx` },
  K5CK: { khoi: 5, goc: () => `${ZIP}/Toán_Đề kiểm tra cuối kì 1_Lớp 5.docx` },
  TM5: { khoi: 5, goc: () => `${LAM}/TM6/goc.pdf`, tachTrang: true },
  LTV6: { khoi: 6, goc: () => `${LAM}/LTV6/goc.pdf` },
  NTL6: { khoi: 6, goc: () => `${LAM}/NTL6/goc.pdf` },
  A7: { khoi: 7, goc: () => `${LAM}/A7/goc.pdf` },
  // lượt 2 (11/12 tối): đề cương K3 nhiều đề · Alpha Toán 9 · Lômônôxốp Tây Hà Nội 6
  K3: { khoi: 3, goc: () => `${LAM}/K3/goc.pdf`, tachTrang: true },
  A9: { khoi: 9, goc: () => `${LAM}/K9/goc.pdf`, env: { DANG_HINH_K9: 'HH00105' } }, // K9 không có bài "chưa phân dạng" ⇒ câu Hình tạm ở HH00105 Đường tròn, chưa duyệt
  K3L5: { khoi: 5, goc: () => `${LAM}/K3/goc.pdf`, tachTrang: true }, // tệp K3 kẹp 2 đề lớp 5 ở trang 15–19 ⇒ ghi khối 5
  LMN6: { khoi: 6, goc: () => `${LAM}/LMN6/goc.pdf` },
  TM7: { khoi: 7, goc: () => `${LAM}/TM7/goc.pdf` }, // 13/12: Tay_Mo_7.pdf tải cùng đợt 11/12 nhưng bị sót, Thùy hỏi
}[NHOM]
if (!NGUON) { console.error('NHOM phải là K5OL | K5CK | TM5 | LTV6 | NTL6 | A7 | K3 | K3L5 | A9 | LMN6 | TM7'); process.exit(2) }
const thuMucSoan = `${REPO}/kho-rules/dai/lo/dot-1112-chi-de/${NHOM}`
const ds = readdirSync(thuMucSoan).filter((f) => f.endsWith('.soan.md')).map((f) => f.replace('.soan.md', '')).sort()
  .filter((ma) => !chon.length || chon.includes(ma))
const sha = (b) => createHash('sha256').update(b).digest('hex')
const chay = (lenh, ts) => execFileSync(lenh, ts, { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...(NGUON.env ?? {}) } })

let loi = 0
for (const ma of ds) {
  const soan = `${thuMucSoan}/${ma}.soan.md`, lv = `${LAM}/${NHOM}/${ma}`
  mkdirSync(join(lv, 'img'), { recursive: true })
  const goc = NGUON.goc(ma), shaGoc = sha(readFileSync(goc))
  writeFileSync(join(lv, 'de.boc.json'), JSON.stringify({ file: `${basename(goc)} — ${ma}`, sha256: sha(`${shaGoc}:${ma}`) }, null, 1))
  if (goc.endsWith('.pdf')) {
    if (NGUON.tachTrang) {
      const m = readFileSync(soan, 'utf8').match(/Trang nguồn:\s*(\d+)\s*[–-]\s*(\d+)/)
      if (!m) { console.error(`✘ ${ma}: thiếu "Trang nguồn: x–y" trong GHI CHÚ`); loi++; continue }
      chay('pdfseparate', ['-f', m[1], '-l', m[2], goc, join(lv, 'tr-%d.pdf')])
      const tr = []; for (let p = +m[1]; p <= +m[2]; p++) tr.push(join(lv, `tr-${p}.pdf`))
      chay('pdfunite', [...tr, join(lv, 'goc.pdf')])
    } else copyFileSync(goc, join(lv, 'goc.pdf'))
  }
  try {
    const o1 = chay('node', ['scripts/kho/de-thi/dung-de-tu-soan.mjs', soan, '--lam-viec', lv, '--khoi', String(NGUON.khoi), '--chi-de'])
    console.log(o1.trim().split('\n')[0])
    const o2 = chay('node', ['--env-file=.env', 'scripts/kho/de-thi/ghi.mjs', lv, ...(GHI ? ['--ghi'] : [])])
    const dong = o2.trim().split('\n')
    console.log('  ' + dong.filter((x) => /CHẠY THỬ|GHI THẬT|câu mới|tai_lieu|✔|ROLLBACK|⚠|❌/.test(x)).slice(0, 8).join('\n  '))
  } catch (e) { loi++; console.error(`✘ ${ma}:\n${(e.stdout ?? '') + (e.stderr ?? e.message)}`.slice(0, 2500)) }
}
console.log(`\n${NHOM}: ${ds.length} đề · lỗi ${loi} · ${GHI ? 'ĐÃ GHI' : 'chạy thử'}`)
process.exit(loi ? 1 : 0)
