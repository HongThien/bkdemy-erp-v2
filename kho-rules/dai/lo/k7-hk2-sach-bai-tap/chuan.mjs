// Sửa chữ nhỏ, không đổi đề: tên biến gõ ngoài công thức thì đưa vào công thức;
// đề tách từ bài nhiều ý còn chữ "các … sau" mà chỉ có một biểu thức thì bỏ "các".
const ROI = new Set('ns23g-001 ns23g-002 pda23dg-002 ns23g-007 ns23g-008 yh23dg-001 ns23g-004 bt23g-010 dtd23dg-016 dtd23dg-030 dtd23dg-045 dtd23dg-043 tc23dc-017 hht23dc-027 tc23dc-077 hht23dc-026 hht23dc-021 hht23dc-022 hht23dc-023 cva23dc-027'.split(' '))
const MOT = new Set('vp23dc-021 pda23dg-002 vp23dc-038 tl24-038 vp23dc-078 cd23c-007 tc23dc-072 cva23dc-033 cva23dc-034'.split(' '))
const BIEN = /([fg])\(x\)|(?<![\p{L}\d])([a-dhnxyzS])(?![\p{L}\d)])/gu
export const chuan = (m, de) => {
  let s = de
  if (m === 'ns23g-007') s = s.replace('x, y, z', 'x')
  if (m === 'dtd23dg-043') s = s.replace('CMR:', 'Chứng minh rằng:')
  if (m === 'ntc25-017') s = s.replace(/^[^\n]*\n/, 'Tính hợp lí giá trị của biểu thức:\n')
  if (m === 'dtd23dg-030') s = s.replace('a = b = c = d', '$a=b=c=d$')
  if (MOT.has(m)) s = s.replace(/các (tỉ lệ thức|đa thức|biểu thức) sau/, '$1 sau')
  if (!ROI.has(m)) return s
  return s.split('$').map((p, i) => (i % 2 ? p : p.replace(BIEN, (k) => '$' + k + '$'))).join('$')
}
