// rut-de.mjs — rút bản CHỈ-ĐỀ (spec-giai-bai §C0 bước 1) từ tệp soạn CŨ đã có lời giải (toanmath HK2 K7 · K8), không đụng tệp gốc.
//   node kho-rules/dai/lo/dot-1219-hk2/rut-de.mjs <MA> …   ⇒ soan/<MA>.soan.md
// Bỏ: Phần 1 / Phần 2 / Sơ đồ tư duy / Hình giải / dap_an / dang / chac; Đúng–Sai ⇒ tu_luan (nguyên văn). Ghi chú có nhắc đáp án, lời giải, phân dạng ⇒ bỏ.
import fs from 'node:fs'
const REPO = new URL('../../../../', import.meta.url), T = new URL('kho-rules/dai/lo/toanmath/batch/', REPO), RA = new URL('soan/', import.meta.url)
export const rut = (md) => {
  md = md.replace(/\r\n/g, '\n'); const ig = md.search(/^## GHI CHÚ/m); if (ig >= 0) md = md.slice(0, ig)
  const kh = md.split(/^(?=#{2,3} )/m), ra = []
  for (const [i, k] of kh.entries()) {
    if (i === 0) { ra.push(k.replace(/^luat:.*\n/m, '').replace(/^\s+/, 'luat: chi-de-11-12\n')); if (!/^luat:/.test(ra[0])) ra[0] = 'luat: chi-de-11-12\n' + ra[0]; continue }
    if (k.startsWith('## PHẦN')) { ra.push(k.replace(/^(## PHẦN .*)\| dung_sai/, '$1| tu_luan')); continue }
    if (k.startsWith('## ')) continue
    const [dau, ...than] = k.split('\n'); const p = dau.split('|').map((x) => x.trim())
    const kho = p.find((x) => /^kho=/.test(x)), loai = p.find((x) => /^loai=/.test(x)).replace('dung_sai', 'tu_luan'), diem = p.find((x) => /^diem=/.test(x))
    const cat = than.findIndex((l) => /^\*\*(Phần [12]\.|Sơ đồ tư duy|Hình giải:|Mấu chốt:)/.test(l))
    const de = (cat >= 0 ? than.slice(0, cat) : than).filter((l) => !(/^\*\*(Ghi chú|Chưa chắc):/.test(l) && /đáp án|đáp số|lời giải|hướng dẫn chấm|dang2|phân dạng|dạng|chọn [A-D]\b|kết quả/i.test(l)))
    ra.push([[p[0], kho, loai, diem].filter(Boolean).join(' | '), ...de].join('\n').trimEnd() + '\n\n')
  }
  return ra.join('').trimEnd() + '\n\n## GHI CHÚ CHO NGƯỜI DUYỆT\nChỉ có đề bài. Lời giải đã soát của đề này có sẵn trong repo, đưa vào ở bước 3.\n'
}
for (const ma of process.argv.slice(2)) fs.writeFileSync(new URL(ma + '.soan.md', RA), rut(fs.readFileSync(new URL(`${ma.split('-')[0]}/${ma}.soan.md`, T), 'utf8')))
