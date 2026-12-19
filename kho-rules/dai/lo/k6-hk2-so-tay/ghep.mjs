// Ghép nguồn gọn (p*.md) thành nguồn đủ của sổ tay: tên chuyên đề, nhóm, dạng lấy từ bản đồ; đề bài lấy từ câu gốc (không chép tay).
// Ký hiệu nguồn gọn: "@nhóm 1.1" · "@dạng NDB…" · "@câu <mã>" rồi các dòng lời giải. Câu có dòng "Bài giải:" = đề viết lại (đề gốc kèm ảnh, bảng).
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cay, cau } from './chon.mjs'
const DAY = dirname(fileURLToPath(import.meta.url))
export const CAY = cay(), CAU = new Map(cau().map((q) => [q.id, q]))
export const PHAN = ['', 'PHÂN SỐ', 'SỐ THẬP PHÂN', 'DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM'], TEP = ['p1a-phan-so.md', 'p1b-nang-cao.md', 'p2-so-thap-phan.md', 'p3-du-lieu-xac-suat.md']
// làm sạch đề gốc: dấu nhân, số thập phân, tiền tố "a)" / "1)" của câu lẻ, phương án viết liền một dòng
const hangNghin = (n) => n.replace(/\B(?=(\d{3})+$)/g, '\\,')
// sửa tay vài chỗ gõ lỗi của đề gốc (không đổi số liệu)
// tên nơi ra đề in ra giấy: bỏ phần trong ngoặc, quận; đề không ghi trường thì ghi "Đề Hà Nội" (dùng chung với sách bài tập)
export const tenTruong = (s) => { const t = s.replace(/\s*\(.*?\)/g, '').replace(/^Trường (?=THCS|THPT|TH )/, '').split(',')[0].trim().replace(/^phòng/, 'Phòng').replace('Bình Khiêm', 'Bỉnh Khiêm'); return t === 'THCS' || /^không ghi/.test(t) ? 'Đề Hà Nội' : t.endsWith('…') ? t.replace('…', 'Thanh Trì') : t }
export const SUA = { 'n17.1': [['các biểu thức', 'biểu thức']], 'n34.66': [['các phân số', 'phân số']], 'g221.10': [['các phép', 'phép'], ['hợp lý', 'hợp lí']], 'vPX02.11': [['các phép', 'phép']], 'c002.9': [['các phép', 'phép'], ['hợp lý', 'hợp lí']], 'c093.9': [['$ và $B', '$\nvà $B']], 'vNL02.14': [['rằng: $P', 'rằng:\n$P'], ['$, $Q', '$,\n$Q']], 'm018.16': [['1-5', '$1/5$']], 'c080.17': [['\\dfrac{1}{3.4.5}...', '\\dfrac{1}{3.4.5}+...']], 'n28.13': [['bình chọn Hỏi', 'bình chọn. Hỏi']], 'vNBK02.37': [['9.8', '9 . 8']], 'g187.19': [['CMR:', 'Chứng minh rằng']], 'n39.54': [['để A là', 'để $A$ là']], 'n35.108': [['biểu thức A', 'biểu thức $A$']], 'n27.48': [['x, y $\\in Z$ biết', '$x,y\\in\\mathbb{Z}$ biết']], 'c023.8': [['15. 23', '$15.23$'], ['15 - 23', '$15-23$'], ['15 + 23', '$15+23$'], ['15: 23', '$15:23$']], 'B081-08.002': [['là?', 'là:']], 'B085-04.103': [['còn lại, Ngày III đọc nốt $90$ trang, Hỏi', 'còn lại. Ngày III đọc nốt $90$ trang. Hỏi']], 'B086-01.069': [['$6A$', '6A'], ['$6A$', '6A']] }
export const sachDe = (de, ma) => {
  for (const [a, b] of SUA[ma] ?? []) { if (!de.includes(a)) throw new Error(ma + ' không có "' + a + '"'); de = de.replace(a, () => b) }
  let s = de.replace(/\r/g, '').split('\n').map((l) => l.trim()).filter(Boolean).join('\n')
  s = s.replace(/\$([^$]*)\$/g, (m, t) => '$' + t.replace(/\\cdots|\\ldots/g, '\\dots').replace(/\s*\\cdot\s*/g, '.').replace(/\\in Z/g, '\\in\\mathbb{Z}').replace(/(?<![\d}])\d{5,}(?!\d)/g, hangNghin).replace(/\.{3,}/g, '\\dots ').replace(/([\d}])(cm|dm|kg|m)(?![a-z])/g, '$1\\text{ $2}').replace(/\\ +kg/g, '\\text{ kg}').replace(/(\{,\}\d+|\)|\b\d+)\.(?=\d+\{,\})/g, '$1 . ').replace(/(\{,\}\d+)\.(?=[\d(\\x])/g, '$1 . ') + '$')
  const ngoai = (f) => { s = s.split(/(\$[^$]*\$)/).map((x, i) => (i % 2 ? x : f(x))).join('') }
  ngoai((x) => x.replace(/(?<=^|[\s(])([xyn])(?=$|[\s,:.])/g, '§$1§').replace(/(\d)(kg|km|dm|cm|m)(?![\p{L}])/gu, '$1 $2'))
  ngoai((x) => x.replace(/(-?\d{1,3}(?: \d{3})+|-?\d+)(,\d+)?( ?%)?(?![\d\p{L}/])/gu, (m, a, b = '', c = '') => '$' + (/\d{5}/.test(a) ? hangNghin(a) : a.replace(/ /g, '\\,')) + (b ? b.replace(',', '{,}') : '') + (c ? '\\%' : '') + '$'))
  s = s.replace(/§/g, '$').replace(/\$(kg|m)(?![\p{L}])/gu, '$ $1')
  if ((s.match(/^\(?[a-d][.)] /gm) ?? []).length === 1) s = s.replace(/^\(?[a-d][.)] /m, '')
  s = s.replace(/^(Câu \S+[.:]|\(?[a-d\d]\)) ?/i, '').replace(/([^\n])\s+([B-D])[.)] (?=\S)/g, (m, a, b) => `${a}\n${b}. `).replace(/^([A-D])\) /gm, '$1. ').replace(/ \?/g, '?').replace(/ ?kg\$/g, ' kg$')
  return s
}
const gonPP = (k) => (k.startsWith('##PP') && !k.split('\n').slice(1).every((l) => /^Bước\s*\d+\s*:/.test(l)) ? k.replace('##PP', '##TC Phương pháp').replace(/^(Cách \d+): /gm, '$1 :: ') : k)
export const ghep = () => {
  let i = -1, phan = 0, cd = '', nhom = '', ra = []; const dung = []
  for (const khoi of TEP.map((t) => readFileSync(join(DAY, t), 'utf8').replace(/\r\n/g, '\n')).join('\n\n').split(/\n\s*\n/).map((k) => k.trim()).filter(Boolean)) {
    let m
    if ((m = khoi.match(/^@nhóm (\S+)$/))) { nhom = m[1]; const d = CAY[i + 1]; if (d?.nso !== nhom) throw new Error(`nhóm ${nhom}, bản đồ là ${d?.nso}`); if (d.phan !== phan) { phan = d.phan; cd = ''; ra.push(`# PHẦN ${phan}. ${PHAN[phan]}`) } if (d.cd !== cd) ra.push(`## ${(cd = d.cd)}`); ra.push(`### ${d.nso}. ${d.nhom}`) }
    else if ((m = khoi.match(/^@dạng (\S+)$/))) { const d = CAY[++i]; if (d.ma !== m[1] || d.nso !== nhom) throw new Error(`dạng ${m[1]}, bản đồ là ${d.so} ${d.ma}`); ra.push(`#### ${d.so}. ${d.ten}`) }
    else if ((m = khoi.match(/^@câu (\S+)\n([\s\S]+)$/))) {
      const q = CAU.get(m[1]); if (!q) throw new Error('không có câu ' + m[1])
      const rieng = m[2].includes('\nBài giải:\n'), [de, giai] = rieng ? m[2].split('\nBài giải:\n') : [sachDe(q.de, m[1]), m[2]]
      dung.push({ ma: m[1], dang: CAY[i].ma, so: CAY[i].so, rieng, de, giai, q }); ra.push(`##VD\n@nguồn ${m[1]}\n${de}\nBài giải:\n${giai}`)
    } else ra.push(gonPP(khoi))
  }
  if (i !== CAY.length - 1) throw new Error(`mới có ${i + 1}/${CAY.length} dạng`)
  return { md: ra.join('\n\n'), dung }
}
if (process.argv[1]?.endsWith('ghep.mjs')) for (const d of ghep().dung) console.log(`${d.so} ${d.ma}${d.q.dangs.includes(d.dang) ? '' : ' ✗KHÁC DẠNG ' + d.q.dangs}${d.rieng ? ' [đề viết lại]' : ''}: ${d.de.replace(/\n/g, ' / ')}`)
