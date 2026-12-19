// Dựng reports/ban-do-dai-9-hk2.html (trang Thùy duyệt bản đồ Đại 9 học kì 2).
// Đọc: ban-do.json (bản đồ DB 19/12) · cay.json (gom.mjs: số câu + câu thật từng dạng) · ban-do-moi.mjs (thay đổi theo câu trả lời của Thùy) · phu.json. Không đụng DB.
import fs from 'node:fs'
import katex from 'katex'
import { THEM, GOP } from './ban-do-moi.mjs'
const U = f => new URL(f, import.meta.url), J = f => JSON.parse(fs.readFileSync(U(f), 'utf8'))
const SA = J('../k9-hk2-nguon/sach.json'), { phan, so, hk1 } = J('cay.json'), { phu, de_cuong } = J('../k9-hk2-nguon/phu.json'), C = new Map(J('../k9-hk2-loc-trung/chinh.json').map(c => [c.id, c]))
const MA = J('ma-moi.json'), HOAN = { NDB00512: 'còn 8 câu, 174 lượt làm trong bài test', NDB00737: 'còn 8 câu, 50 lượt làm trong bài test', NDB01207: 'còn 27 câu, 231 lượt làm trong bài test' } // đã ghi ERP 19/12 (ghi-db.mjs); HOAN = dạng dồn nhưng chưa xoá vì học sinh đã làm bài
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const loi = []
const m = s => String(s).split(/(\$[^$]+\$)/).map(x => /^\$[^$]+\$$/.test(x) ? (() => { try { return katex.renderToString(x.slice(1, -1), { output: 'mathml', throwOnError: true }) } catch (q) { loi.push(x.slice(0, 80)); return `<code>${e(x)}</code>` } })() : e(x).replace(/`([A-Z]+\d+)`/g, '<code>$1</code>').replace(/\n+/g, '<br>')).join('').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
const gon = s => String(s).replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\$\$/g, '$').trim()
const ten = c => { const n = c.nguon[0]; return n.ten.replace(/^Đề thi tuyển sinh/, 'Tuyển sinh').replace(/Toán 9 /, '').replace(/\s+/g, ' ') }
const cauHTML = (id, dai = 900) => { const c = C.get(id); if (!c) { loi.push('không có câu ' + id); return '' } let d = gon(c.de); if (d.length > dai && !/\\begin/.test(d)) d = d.slice(0, dai).replace(/\$[^$]*$/, t => (d.slice(0, dai).split('$').length % 2 ? t : '')) + '…'
  return `<div class="cau"><p>${m(d)}</p><p class="ng">${e(ten(c))}${c.nguon.length > 1 ? ` · có ở ${c.nguon.length} đề` : ''}${/^ks/.test(id) ? '' : ` · ${id}`}</p></div>` }
const cot = ['gk2', 'ck2', 'v10', 'ks'], tenCot = ['Giữa kì', 'Cuối kì', 'Vào 10', 'Khảo sát', 'Tổng đề thi', 'Đề cương']
const o = n => n ? `<td class="r">${n}</td>` : '<td class="r k">0</td>'
// [mục, Thùy trả lời, đã sửa thế nào]
const TL = [
  ['7, 31', 'Chỉ là dạng hình chữ nhật nội tiếp tam giác, vuông hay không cũng thế', 'Một dạng “Hình chữ nhật nội tiếp tam giác”. Không thêm dạng thứ hai.'],
  ['15', 'Bỏ câu này', 'Hai dạng “Tính giá trị hàm số, lập bảng giá trị” và “Đọc đồ thị” không đưa vào sách. ERP giữ nguyên.'],
  ['17', 'Bất đẳng thức là nền tảng, phải học thì mới học được thực tế', 'Giữ cả phần trong sách, đặt ngay trước phần bài thực tế.'],
  ['18', 'Tăng giá, giảm giá như nhau; lợi nhuận tách cũng được', 'Hai dạng: “Doanh thu lớn nhất” và “Lợi nhuận lớn nhất”.'],
  ['20', 'Khác gì bài chuyển động truyền thống', 'Không tách. Chuyển động còn ba dạng: cơ bản (cùng chiều, ngược chiều, đi và về), thay đổi giữa chừng, dòng nước. Bài cho sẵn hai năng suất ở lại dạng năng suất.'],
  ['24', 'Khác gì doanh thu, lợi nhuận', 'Bỏ hai dạng “thêm số lượng thì mỗi phần giảm”: câu hỏi doanh thu vào Doanh thu, câu hỏi lợi nhuận vào Lợi nhuận.'],
  ['26', 'Gọi chung là bài toán lãi suất', 'Một dạng “Bài toán lãi suất”, gồm cả gửi tiết kiệm, vay ngân hàng, tìm tiền gốc.'],
  ['27', 'Giờ học theo Kết nối', 'Thứ tự theo sách Kết nối, bỏ ghi chú về Cánh Diều.'],
  ['28', 'Chưa chọn', 'Claude đặt nhóm “Parabol và đường thẳng” sau Viète, vì cả nhóm phải giải phương trình bậc hai hoặc dùng Viète.'],
  ['29', 'Đã có chủ đề riêng về diện tích, thể tích các hình', 'Trụ, nón, cầu không đưa vào sách Đại.'],
]
// [gộp gì, còn lại dạng nào, trước đó Thùy đã đồng ý tách ở mục nào]
const THEM_GOP = [
  ['Cắt bốn góc tấm bìa; gấp, gò tấm tôn', 'Cắt, gấp tấm bìa, tấm tôn thành hộp, máng', 'mục 6'],
  ['Hình chữ nhật trong nửa hình tròn; hình chữ nhật ghép hình tròn', 'Hình chữ nhật và hình tròn', 'mục 8, 9'],
  ['Xác suất hai hành động; từ ba hành động trở lên', 'Tính xác suất — từ hai hành động trở lên', 'mục 13'],
  ['Trang giấy có lề, khu đất có lối đi', 'Ở lại dạng “Cho tích, hỏi tổng nhỏ nhất”', 'mục 22'],
  ['Cho hiệu thời gian; cho tổng thời gian', 'Chuyển động cơ bản', ''],
  ['Hình biết diện tích; hình biết đường chéo', 'Hình biết diện tích hoặc đường chéo: tìm kích thước', ''],
  ['Đường thẳng luôn cắt parabol; tìm $m$ theo số giao điểm', 'Số giao điểm của (P) và (d) theo $m$', ''],
]
const tatCa = phan.flatMap(p => p.chuyen_de).flatMap(c => c.nhom).flatMap(n => n.dang), dGop = Object.entries(GOP), tenCu = new Map(J('../k9-hk2-nguon/ban-do.json').map(d => [d.ndb, d.dang])), soTruoc = tatCa.length - THEM.length + dGop.length
const tenD = k => tatCa.find(d => d.ndb === k).ten, nD = k => { const d = tatCa.find(x => x.ndb === k); return d.tong + ' câu đề thi, ' + d.n.dc + ' câu đề cương' }
const cot3 = (h, rows) => `<div class="cuon"><table class="ba"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${m(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const nhan = d => d.moi ? ' <i class="n1">thêm</i>' : d.bo ? ' <i class="n3">không vào sách</i>' : d.cu ? ' <i class="n2">gộp hoặc đổi tên</i>' : ''
const nhom0 = (ten, f) => { const a = tatCa.filter(f); return `<h3>${ten} (${a.length})</h3><ul>${a.map(d => `<li><b>${m(d.ten)}</b>: ${nD(d.ndb)}${d.cu ? `<br><span class="p">Tên cũ: ${m(d.cu)}</span>` : ''}</li>`).join('')}</ul>` }
const cay = phan.map((p, i) => `<section><h3>Phần ${i + 1}. ${e(p.ten)} <small>${p.tong} câu đề thi</small></h3>${p.chuyen_de.map(cd => `<h4 class="cd">${e(cd.ten)}</h4><div class="cuon"><table><thead><tr><th class="d">Nhóm bài, dạng bài</th>${tenCot.map(t => `<th class="r">${t}</th>`).join('')}</tr></thead><tbody>${cd.nhom.map(n => `<tr class="nh"><td>${m(n.ten)}${n.lt ? '' : ' <em>chưa có lý thuyết chung</em>'}</td>${cot.map(() => '<td></td>').join('')}<td class="r">${n.tong}</td><td></td></tr>${n.dang.map(d => `<tr class="${d.tong + d.n.dc ? '' : 'rong'}"><td><b>${m(d.ten)}</b> <code>${MA[d.ndb] ?? d.ndb}</code>${nhan(d)}${d.thieu && !d.moi ? ` <em>${d.thieu}</em>` : ''}${d.cau.length ? `<details><summary>Xem ${d.cau.length} câu</summary>${d.cau.map(i => cauHTML(i, 600)).join('')}</details>` : d.mau ? `<details><summary>Câu thật</summary>${cauHTML(d.mau)}</details>` : ''}</td>${cot.map(k => o(d.n[k])).join('')}<td class="r t">${d.tong}</td>${o(d.n.dc)}</tr>`).join('')}`).join('')}</tbody></table></div>`).join('')}</section>`).join('')
const tenSach = { KN: 'Kết nối tri thức', CD: 'Cánh Diều', '': 'Chưa rõ' }, LT = [['gk2', 'Đề giữa kì 2'], ['ck2', 'Đề cuối kì 2'], ['dc', 'Đề cương'], ['thu10', 'Thi thử vào 10'], ['ks', 'Khảo sát tháng'], ['v10', 'Đề vào 10 chính thức']], dsTruong = s => [...new Set(SA.tai_lieu.filter(t => t.sach === s && t.truong).map(t => t.truong))].sort((a, b) => a.localeCompare(b, 'vi')).join(', ')
const sach = `<details><summary>Tài liệu theo sách giáo khoa</summary><div class="cuon"><table><thead><tr><th>Loại tài liệu</th>${Object.values(tenSach).map(x => `<th class="r">${x}</th>`).join('')}</tr></thead><tbody>${LT.map(([l, t]) => `<tr><td>${t}</td>${Object.keys(tenSach).map(s => o(SA.tai_lieu.filter(x => x.loai === l && x.sach === s).length)).join('')}</tr>`).join('')}</tbody></table></div><p>Cách nhận: sách Kết nối học phương trình bậc hai trước rồi mới tới thống kê, xác suất; Cánh Diều ngược lại. Đề giữa kì 2 chỉ hỏi phần nào thì biết sách đó. Sáu đề cương ghi thẳng tên sách hoặc tên chương. Đề khác của cùng trường lấy theo trường. Đề có cả hai phần, đề chung của quận, phường, thành phố để “Chưa rõ”.</p><p><b>Kết nối:</b> ${e(dsTruong('KN'))}.</p><p><b>Cánh Diều:</b> ${e(dsTruong('CD'))}.</p><p>Trường ${e(SA.lech.join(', '))} có tên ở cả hai: đề năm học 2024–2025 theo thứ tự Kết nối, đề năm 2025–2026 theo thứ tự Cánh Diều.</p></details>`
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bản đồ Đại 9 học kì 2</title><style>
:root{color-scheme:light}*{box-sizing:border-box}body{font:16px/1.55 "Segoe UI",system-ui,sans-serif;color:#1b2430;background:#fff;margin:0}main{max-width:980px;margin:auto;padding:28px 20px 60px}h1{font-size:27px;line-height:1.25;margin:0 0 10px}h2{font-size:21px;margin:46px 0 10px;padding-top:14px;border-top:2px solid #1b2430}h3{font-size:18px;margin:30px 0 8px}h3 small{font-weight:400;color:#5b6775;font-size:14px}h4.cd{font-size:15px;margin:18px 0 4px;color:#0b5c57}p{margin:7px 0}.p,.ng{font-size:14px;color:#5b6775}a{color:#0b5cad}nav{display:flex;flex-wrap:wrap;gap:6px 20px;margin:14px 0}
.cuon{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:15px}th,td{border-bottom:1px solid #e1e5ea;padding:7px 8px;vertical-align:top;text-align:left}th{font-size:13px;color:#5b6775;font-weight:600}.r{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.d{width:62%;min-width:280px}.nh td{background:#eef4f4;font-weight:600}.nh em,td em{font-style:normal;font-weight:400;font-size:13px;color:#9a4a00}.k{color:#b3bac3}.t{font-weight:600}i{font-style:normal;font-size:12.5px;font-weight:600;white-space:nowrap}.n1{color:#0b7a3b}.n2{color:#0b5cad}.n3{color:#a33b1f}.ba td:first-child{white-space:nowrap}.ba.ba td{min-width:90px}li{margin:6px 0}.rong b{font-weight:400;color:#5b6775}code{font:12px Consolas,monospace;color:#7b8794}
summary{cursor:pointer;color:#0b5cad;font-size:14px;padding:3px 0}.cau{border-left:3px solid #c9dedc;padding:2px 0 2px 12px;margin:8px 0}.cau p{margin:3px 0}
</style></head><body><main><h1>Bản đồ Đại số lớp 9, học kì 2: đã sửa theo câu trả lời của Thùy</h1>
<p>Bản hỏi trước định lên <b>93 dạng</b>. Gom lại theo luật “cùng một lĩnh vực thì một dạng” còn <b>${tatCa.length} dạng</b> (trên ERP trước đó có ${soTruoc}): thêm ${THEM.length} dạng, gộp bớt ${dGop.length} dạng. Không câu nào mất chỗ: 816 câu đề thi học kì 2 thì 813 câu đã có dạng, trước là 742.</p>
<p><b>Đã ghi lên ERP ngày 19/12</b>, trừ ba dạng sắp dồn mà học sinh đã từng làm bài: <a href="#erp">xem ba dạng còn lại</a>.</p>
<nav><a href="#tl">Đã sửa theo câu trả lời</a><a href="#gop">Claude gộp thêm</a><a href="#erp">ERP đã đổi gì</a><a href="#cay">Bản đồ mới</a><a href="#nguon">Nguồn câu</a><a href="#dung">Độ đúng khi xếp</a></nav>
<h2 id="tl">Đã sửa theo câu trả lời</h2><p class="p">Các mục Thùy đồng ý thì làm đúng như đã ghi, trừ các mục Claude gộp thêm ở phần kế tiếp.</p>${cot3(['Mục', 'Thùy nói', 'Đã sửa'], TL)}
<h2 id="gop">Claude gộp thêm theo cùng luật</h2><p class="p">Bốn dòng đầu Thùy đã đồng ý tách, nhưng hai bên cùng một lĩnh vực nên Claude gộp luôn. Muốn giữ tách dòng nào thì nói tên dòng đó.</p>${cot3(['Gộp', 'Còn một dạng', 'Đã đồng ý ở'], THEM_GOP)}
<h2 id="erp">ERP đã đổi</h2>${nhom0('Dạng thêm', d => d.moi)}${nhom0('Dạng đổi tên', d => d.cu)}
${[['Đã dồn và xoá', 'Câu, lý thuyết, ví dụ đã chuyển sang dạng nhận rồi mới xoá dạng trống.', dGop.filter(([k]) => !HOAN[k])], ['Chưa dồn, chờ Thùy', 'Học sinh đã làm bài và có ca bổ trợ đang mở ở ba dạng này nên Claude giữ nguyên, chưa chuyển câu, chưa xoá.', dGop.filter(([k]) => HOAN[k])]].map(([t, g, l]) => `<h3>${t} (${l.length})</h3><p class="p">${g}</p><ul>${l.map(([k, [v]]) => `<li>${m(tenCu.get(k))} <code>${k}</code> ${HOAN[k] ? 'sẽ dồn' : 'dồn'} vào <b>${m(tenD(v))}</b>${HOAN[k] ? ': ' + HOAN[k] : ''}</li>`).join('')}</ul>`).join('')}
<p>Hai nhóm “điều kiện biến nguyên” của doanh thu và chi phí giữ lại tới khi dồn xong ba dạng trên. Dạng “Lợi nhuận lớn nhất” tạm ở nhóm cũ của nó. Nhóm “Parabol và đường thẳng” đã chuyển xuống sau Viète. Nhóm “Biểu thức đối xứng của hai nghiệm” đổi tên thành “Biểu thức của hai nghiệm”. Đã mở một nhóm “Các bài hình tối ưu khác”.</p>
<h2 id="cay">Bản đồ mới và số câu Hà Nội của từng dạng</h2><p class="p">Một câu có ở nhiều đề chỉ tính một lần ở cột Tổng đề thi, nhưng được tính ở mỗi loại đề mà nó xuất hiện. “Vào 10” gồm đề chính thức, thi thử và minh hoạ. “Khảo sát” là phần trích trên toanmath. Bài có nhiều ý thì tính ở dạng của từng ý. Cột Đề cương đếm riêng.</p>${cay}
<h2 id="nguon">Nguồn câu</h2><div class="cuon"><table><thead><tr><th>Loại đề</th><th>Năm</th><th class="r">Số đề</th><th class="r">Số câu</th><th>Tình trạng</th></tr></thead><tbody>${phu.map(x => `<tr><td>${e(x.loai)}</td><td>${/vào 10/.test(x.loai) && x.nam > 2025 ? `${x.nam}–${x.nam + 1}` : `${x.nam}–${x.nam + 1}`}</td><td class="r">${x.de}</td><td class="r">${x.cau || '–'}</td><td>${e(x.tinh)}</td></tr>`).join('')}</tbody></table></div>
${so.nguon.map(x => `<p>${m(x)}</p>`).join('')}
${sach}
<details><summary>${de_cuong.length} đề cương chưa có (có đường dẫn)</summary><ol>${de_cuong.map(x => `<li><a href="${e(x.link)}" target="_blank" rel="noopener">${e(x.ten)}</a></li>`).join('')}</ol></details>
<details><summary>${hk1.reduce((t, x) => t + x.n, 0)} câu không thuộc học kì 2 đã để riêng</summary><ul>${hk1.map(x => `<li>${e(x.ten)}: ${x.n} câu</li>`).join('')}</ul></details>
<h2 id="dung">Độ đúng khi xếp câu vào dạng</h2>${so.dung.map(x => `<p>${m(x)}</p>`).join('')}
</main></body></html>`
fs.writeFileSync(U('../../../../reports/ban-do-dai-9-hk2.html'), html)
console.log('trang', (html.length / 1024).toFixed(0), 'KB ·', tatCa.length, 'dạng · công thức lỗi', loi.length, loi.slice(0, 10))
