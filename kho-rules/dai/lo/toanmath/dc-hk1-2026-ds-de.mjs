// dc-hk1-2026-ds-de.mjs — KHÔNG đọc DB. Dựng batch/DC<k>/ds-de.json + <LV>/<MA>/de.boc.json cho 7 đề cương HK1 2026–2027 (batch DC6–DC9)
// để anh-batch.mjs / ghi-batch.sh / dung-de-tu-soan.mjs chạy được như batch toanmath thường. goc.pdf = NGUYÊN file tải về (sha256 = file gốc).
//   node kho-rules/dai/lo/toanmath/dc-hk1-2026-ds-de.mjs        (chạy lại an toàn: de.boc.json đã có thì giữ)
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import path from 'node:path'
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const LV0 = `${process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec'}/de-thi/toanmath`
const DS = [
  ['DC6', 'DC6-01', 'de-cuong-hoc-ki-1-toan-6-nam-2026-2027-truong-archimedes-dong-anh-ha-noi', 'Trường Tiểu học, THCS & THPT Archimedes Đông Anh, Hà Nội'],
  ['DC6', 'DC6-02', 'de-cuong-hoc-ki-1-toan-6-nam-2026-2027-truong-ngoi-sao-hoang-mai-ha-noi', 'Trường Ngôi Sao Hoàng Mai, Hà Nội'],
  ['DC7', 'DC7-01', 'de-cuong-hoc-ki-1-toan-7-nam-2026-2027-he-thong-gd-archimedes-school-ha-noi', 'Hệ thống Giáo dục Archimedes School, Hà Nội'],
  ['DC7', 'DC7-02', 'de-cuong-cuoi-ky-1-toan-7-nam-2026-2027-truong-thcs-nguyen-truong-to-ha-noi', 'THCS Nguyễn Trường Tộ, Hà Nội'],
  ['DC8', 'DC8-01', 'de-cuong-hoc-ki-1-toan-8-nam-2026-2027-truong-thcs-trung-vuong-ha-noi', 'THCS Trưng Vương, Hà Nội'],
  ['DC8', 'DC8-02', 'de-cuong-hoc-ky-1-toan-8-nam-2026-2027-truong-thcs-nguyen-truong-to-ha-noi', 'THCS Nguyễn Trường Tộ, Hà Nội'],
  ['DC9', 'DC9-01', 'de-cuong-hoc-ki-1-toan-9-nam-2026-2027-he-thong-gd-archimedes-school-ha-noi', 'Hệ thống Giáo dục Archimedes School, Hà Nội'],
]
const theoB = {}
for (const [B, ma, ten_bai, don_vi] of DS) {
  (theoB[B] ||= []).push({ ma, ten_bai, don_vi, nam: 2026, de: '', hd: '' })
  const LV = path.join(LV0, B, ma), f = path.join(LV, 'de.boc.json')
  if (existsSync(f)) { console.log(`· ${ma}: de.boc.json đã có`); continue }
  const sha256 = createHash('sha256').update(readFileSync(path.join(LV, 'goc.pdf'))).digest('hex')
  writeFileSync(f, JSON.stringify({ file: `toanmath ${ten_bai}.pdf`, sha256, ten: ma, khoi: B.slice(2) }, null, 1))
  console.log(`✔ ${ma}: de.boc.json sha ${sha256.slice(0, 12)}`)
}
for (const [B, ds] of Object.entries(theoB)) writeFileSync(path.join(HERE, 'batch', B, 'ds-de.json'), '[\n' + ds.map((d) => ' ' + JSON.stringify(d)).join(',\n') + '\n]\n')
console.log('✔ ds-de.json: ' + Object.keys(theoB).join(' '))
