// Sửa chữ nhỏ, không đổi đề: tên biến gõ ngoài công thức thì đưa vào công thức;
// đề tách từ bài nhiều ý còn chữ "các … sau" mà chỉ có một biểu thức thì bỏ "các".
const ROI = new Set('ns23g-001 ns23g-002 pda23dg-002 ns23g-007 ns23g-008 yh23dg-001 ns23g-004 bt23g-010 dtd23dg-016 dtd23dg-030 dtd23dg-045 dtd23dg-043 tc23dc-017 hht23dc-027 tc23dc-077 hht23dc-026 hht23dc-021 hht23dc-022 hht23dc-023 cva23dc-027 dtd23dg-002 bt23g-009 ns23g-015 yh23dg-002 bt23g-006 tc23dc-003 hht23dc-042 tc23dc-081 cva23dc-026 hht23dc-043 hht23dc-024 hht23dc-025 pt23dc-040 tc23dc-078 pt23dc-035 pda23dg-005 pda23dg-006 pda23dg-008 ns23g-018 ns23g-019 dtd23dg-026'.split(' '))
const MOT = new Set('vp23dc-021 pda23dg-002 vp23dc-038 tl24-038 vp23dc-078 cd23c-007 tc23dc-072 cva23dc-033 cva23dc-034 pda23dg-020 vp23dc-073 gt24-031 gt24-029 vp23dc-081 yh23dg-042 yh23dg-041 yh23dg-039 tl24-039 cva23dc-032 nl23dc-039 nl23dc-038 tc23dc-071 tc23dc-073 tc23dc-043 tc23dc-049 tc23dc-046 cva23dc-024 cva23dc-022 tc23dc-075 nl23dc-046 nl23dc-047'.split(' '))
// [mã câu, chữ trong đề, chữ sửa]: lỗi gõ, đề ghi thừa ẩn, biến chưa nằm trong công thức
const DOI = [["ns23g-018","Tìm a, b, c biết","Tìm a biết"],
  ["pda23dg-005","x; y; z","x, y"],
  ["pda23dg-006","x; y; z","x, y"],
  ["pda23dg-008","x; y; z","x, y"],
  ["dtd23dg-026","Tìm a, b, c (hoặc x; y; z) biết","Tìm x, y, z biết"],
  ["dtd23dg-007","5a = 7b và b − a = −12","$5a=7b$ và $b-a=-12$"],
  ["dtd23dg-007","hai số a, b","hai số $a$, $b$"],
  ["bt23g-006","y = 8","$y=8$"],
  ["dtd23dg-033","Cho ba tỉ bằng","Cho ba tỉ số bằng"],
  ["dtd23dg-033","(Xét a + b + c ≠ 0 và a + b + c = 0)","(Xét $a+b+c\\ne 0$ và $a+b+c=0$.)"],
  ["tc23dc-009","của A tại","của $A$ tại"],
  ["pda23dg-023","Thu gọn M.","Thu gọn $M$."],
  ["pda23dg-023","bậc của M.","bậc của $M$."],
  ["pda23dg-023","trị của M tại","trị của $M$ tại"],
  ["yh23dg-037","x = 1,5","$x=1,5$"],
  ["yh23dg-037","x = − 1","$x=-1$"],
  ["pt23dc-021","Tìm đa thức C(x) biết C(x)= A(x)+B(x)","Tìm đa thức $C(x)$ biết $C(x)=A(x)+B(x)$"],
  ["pt23dc-021","của đa thức C(x)","của đa thức $C(x)$"],
  ["pt23dc-021","Tìm đa thức D(x) biết C(x)+D(x)=3x+2","Tìm đa thức $D(x)$ biết $C(x)+D(x)=3x+2$"],
  ["tc23dc-075","x = -7","$x=-7$"],
  ["tc23dc-078","f(1) = f(-2)","$f(1)=f(-2)$"],
  ["ck23g-002","tập hợp A","tập hợp $A$"],
  ["pt23dc-014","1, 2, 2,…, 29, 30","1, 2, 3, …, 29, 30"],
  ["pt23dc-014","tập hợp A","tập hợp $A$"],
  ["pt23dc-014","số nguyên có hai","số có hai"],
  ["pt23dc-014","xay ra","xảy ra"],
  ["pt23dc-015","tập hợp A","tập hợp $A$"],
  ["vh23dg-012","tập hợp C","tập hợp $C$"],
  ["vh23dg-012","1,2,3,...,99,100","1; 2; 3; …; 99; 100"],
  ["dtd23dg-009","Tam giác ABC có số đo các góc A, B, C","Tam giác $ABC$ có số đo các góc $A$, $B$, $C$"],
  ["gv23g-004","từ A đến B","từ $A$ đến $B$"],
  ["gv23g-004","từ B về A","từ $B$ về $A$"],
  ["yh23dg-027","tỉnh A đến tỉnh B","tỉnh $A$ đến tỉnh $B$"],
  ["yh23dg-027","quãng đường AB","quãng đường $AB$"],
  ["nl23c-022","sắp xếp đa thức P(x)","sắp xếp đa thức $Q(x)$"],
  ["nl23c-022","sắp xếp đa thức $P(x)$","sắp xếp đa thức $Q(x)$"],
  ["nl23c-034","sắp xếp đa thức $P(x)$","sắp xếp đa thức $B(x)$"],
  ["nl23c-027","$ :","$ là:"],
  ["nl23c-027","đa thức: ","đa thức "],
  ["nl23c-004","đa thức là: ","đa thức "],
  ["nl23c-004","$ :","$ là:"],
  ["5792","đa thức là: ","đa thức "],
  ["5174","sắp sếp","sắp xếp"],
  ["bt23g-011","một Huyện","một huyện"],
  ["bt23g-011","có tất cả có","có tất cả"]]
const BIEN = /([fg])\(x\)|(?<![\p{L}\d])([a-dhnxyzS])(?![\p{L}\d)])/gu
export const chuan = (m, de) => {
  let s = de
  for (const [k, a, b] of DOI) if (k === m) s = s.replaceAll(a, () => b)
  if (m === 'ns23g-007') s = s.replace('x, y, z', 'x')
  if (m === 'dtd23dg-043') s = s.replace('CMR:', 'Chứng minh rằng:')
  if (m === 'ntc25-017') s = s.replace(/^[^\n]*\n/, 'Tính hợp lí giá trị của biểu thức:\n')
  if (m === 'dtd23dg-030') s = s.replace('a = b = c = d', '$a=b=c=d$')
  if (MOT.has(m)) s = s.replace(/các (tỉ lệ thức|đa thức|biểu thức đại số|biểu thức|phép nhân|phép chia) sau/, '$1 sau')
  if (/^yh23dg-03[1-5]$/.test(m)) s = s.replace('của các đơn thức nhận được', 'của đơn thức nhận được')
  if (/^ntc25-0(32|15)$/.test(m)) s = s.replace(/^[^\n]*\n/, 'Tính hợp lí giá trị của biểu thức:\n')
  if (!ROI.has(m)) return s
  return s.split('$').map((p, i) => (i % 2 ? p : p.replace(BIEN, (k) => '$' + k + '$'))).join('$')
}
