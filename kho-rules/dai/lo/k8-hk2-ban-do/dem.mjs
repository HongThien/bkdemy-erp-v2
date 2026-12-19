// Số liệu làm căn cứ cho danh sách chỗ nên sửa. node dem.mjs
import { readFileSync } from 'node:fs'
const J = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8')), C = new Map(J('../k8-hk2-loc-trung/cau-loc.json').map((c) => [c.ma_cau, c])), cay = J('cay.json')
const D = new Map(cay.chu_de.flatMap((c) => c.chuyen_de).flatMap((h) => h.nhom).flatMap((n) => n.dang).map((d) => [d.id, d])), de = (l) => new Set(l.flatMap((m) => C.get(m).de_thi)).size
const tach = (id, ten, re, not) => { const l = D.get(id).ma.filter((m) => re.test(C.get(m).de) && !(not?.test(C.get(m).de))); console.log(id, ten, l.length + ' câu', de(l) + ' đề', l.slice(0, 5).map((m) => m.slice(-4)).join(' ')); return l }
tach('NDB03884', 'có tham số', /\bm\b|[-+(\d]m|tìm \$?a\$?|\(a-1\)/i); tach('NDB03884', 'không tham số', /./, /\bm\b|[-+(\d]m|tìm \$?a\$?|\(a-1\)/i)
tach('NDB03848', 'chỉ rút gọn', /./, /nguyên|nhỏ nhất|lớn nhất|GTNN|GTLN|tính giá trị|so sánh|tìm/i); tach('NDB03848', 'ý nguyên', /nguyên/i); tach('NDB03848', 'ý tìm x', /tìm[^\n]{0,60}(để|biết)[^\n]{0,40}=/i); tach('NDB03848', 'ý GTNN', /nhỏ nhất|lớn nhất|GTNN|GTLN/i); tach('NDB03848', 'tính giá trị', /tính giá trị|tính \$?[A-Z]/i)
const ve = cay.chu_de[1].chuyen_de[1].nhom.flatMap((n) => n.dang).flatMap((d) => d.ma).filter((m) => /(?<!\p{L})vẽ(?!\p{L})/iu.test(C.get(m).de)); console.log('có ý vẽ đồ thị', ve.length, de(ve))
tach('NDB03895', 'bi, bút theo màu', /màu|xanh|đỏ/i); tach('NDB03895', 'tỉ lệ %', /\\?%/); tach('NDB03902', 'gieo xúc xắc', /xúc xắc/i); tach('NDB03899', 'bảng', /hline|---/)
for (const t of process.argv.slice(2)) { const l = t.split(',').map((m) => /^\d/.test(m) ? 'T108000000' + m : m); console.log(t, l.filter((m) => C.has(m)).length, 'câu', de(l.filter((m) => C.has(m))), 'đề', l.filter((m) => !C.has(m))) }
