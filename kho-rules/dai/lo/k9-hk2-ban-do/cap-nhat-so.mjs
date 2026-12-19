// Cập nhật tại chỗ 6 sổ phân dạng K9 theo bản đồ đã ghi ERP 19/12 (ghi-db.mjs). Chạy một lần, từ gốc repo.
// Trước: node scripts/kho/so-phan-dang/nguon.mjs 9 · sau: node scripts/kho/so-phan-dang/kiem.mjs 9
// Sau khi chạy còn sửa tay vài dòng (mục Thứ tự bản đồ, C#5 #8 #10, tham chiếu ở NCD00158): xem git.
import fs from 'node:fs'
const S = 'kho-rules/dai/so-phan-dang/k9/', VT = JSON.parse(fs.readFileSync(S + 'van-tay.json', 'utf8')), T = 'Thùy 19/12'
const M = JSON.parse(fs.readFileSync(new URL('ma-moi.json', import.meta.url), 'utf8')), O = new Map(Object.values(M).map(v => [v, 1]))
const khoi = (s, id) => { const a = s.indexOf(`- **${id}**`); if (a < 0) throw new Error('không thấy ' + id); const b = s.slice(a + 3).search(/\n(- \*\*NDB|\n|###|## )/); return [a, a + 3 + b + 1] }
const lay = (id, ten, ...d) => `- **${id}** · ${ten}\n${(O.has(id) ? [...d, '⚠ Bản đồ thiếu lý thuyết, ví dụ — tối đa `vua`'] : d).map(x => '  - ' + x).join('\n')}\n`
const bo = (s, id) => { const [a, b] = khoi(s, id); return s.slice(0, a) + s.slice(b) }
const thay = (s, id, ...m) => { const [a, b] = khoi(s, id); return s.slice(0, a) + lay(id, ...m) + s.slice(b) }
const sau = (s, moc, id, ...m) => { const [, b] = khoi(s, moc); return s.slice(0, b) + lay(id, ...m) + s.slice(b) }
const doi = (s, a, b) => { if (s.split(a).length !== 2) throw new Error(`khớp ${s.split(a).length - 1} chỗ: ` + a.slice(0, 80)); return s.replace(a, () => b) }
const dong = (s, dau, moi) => { const i = s.indexOf('\n' + dau); if (i < 0 || s.indexOf('\n' + dau, i + 1) >= 0) throw new Error('dòng: ' + dau); const j = s.indexOf('\n', i + 1); return s.slice(0, i) + (moi === null ? '' : '\n' + moi) + s.slice(j < 0 ? s.length : j) }
const CHO = ve => `Nhận: ĐÃ DỒN vào \`${ve}\` (${T}), dạng cũ còn giữ vì có bài làm của học sinh ⇒ KHÔNG xếp câu nào vào đây.`
const SUA = {
  NCD00159(s) {
    s = thay(s, 'NDB00729', 'Chuyển động cơ bản: cùng chiều, ngược chiều, đi và về', 'Nhận: mỗi lượt đi một vận tốc không đổi: đi–về, dự định–thực tế, hai xe cùng đi A→B; biết HIỆU (sớm / muộn) hoặc TỔNG thời gian, kể cả có nghỉ trừ ra trước, đường về dài hơn đường đi; ẩn có thể là quãng đường.', `Khác: vận tốc đổi TRONG cùng một lượt đi (hỏng xe, tăng tốc giữa đường) ⇒ \`${M['cd-giua-chung']}\` · trên dòng nước ⇒ \`NDB00731\` · gặp nhau / đuổi kịp giữa đường, hai ẩn ⇒ NCD00158 \`NDB00711\` (C#6).`, 'Mẫu: Đi 45 km/h, về nhanh hơn 5 km/h nên về ít hơn đi 12 phút; tính AB · Đi 55 km/h, về 40 km/h, tổng 9,5 giờ.')
    s = sau(s, 'NDB00729', M['cd-giua-chung'], 'Chuyển động: thay đổi giữa chừng (nghỉ, đổi vận tốc)', `Nhận: trong CÙNG một lượt đi, vận tốc đổi ở giữa đường, thường kèm nghỉ, hỏng xe, đổi phương tiện; đến đúng hẹn, sớm, muộn hoặc cho tổng thời gian (${T} tách khỏi \`NDB00729\`).`, 'Khác: chỉ nghỉ mà không đổi vận tốc, hoặc đổi vận tốc ở lượt về ⇒ `NDB00729`.', 'Mẫu: Đi nửa đường thì nghỉ 10 phút, sau đó tăng thêm 6 km/h để đến đúng giờ; tính vận tốc dự định.')
    s = thay(s, 'NDB00737', 'Cùng quãng đường - Cho tổng thời gian khi vận tốc khác nhau', CHO('NDB00729'))
    s = bo(bo(s, 'NDB00735'), 'NDB01635')
    s = thay(s, 'NDB00734', 'Bài toán lãi suất', `Nhận: MỌI bài lập phương trình về lãi suất (${T}: cùng lĩnh vực một dạng): gửi tiết kiệm hay vay ngân hàng, một kì hay nhiều kì lãi nhập gốc; tìm lãi suất, tiền gốc, tiền lãi.`, 'Khác: có "ít nhất / không dưới / tối đa" (BPT) ⇒ `NDB00939` (C#4) · hai khoản đầu tư, hai ẩn ⇒ NCD00158 `NDB00717`.', 'Mẫu: Gửi 100 triệu, sau 2 năm nhận 121 triệu; tìm lãi suất · Vay 100 triệu, cuối năm 1 trả 40 triệu, cuối năm 2 trả 77 triệu thì hết nợ.')
    s = bo(s, 'NDB04114')
    s = doi(s, 'Hình biết diện tích - Tìm kích thước\n  - Nhận: hình chữ nhật / tam giác', 'Hình biết diện tích hoặc đường chéo: tìm kích thước\n  - Nhận: cho đường chéo hình chữ nhật / cạnh huyền cùng hiệu, tổng (hay chu vi) hai cạnh ⇒ Pythagore ra PT bậc hai; hoặc hình chữ nhật / tam giác')
    s = doi(s, ' · có đường chéo / cạnh huyền ⇒ `NDB04114` ·', ' ·')
    s = doi(s, '  - Nhận: một tổng cố định chia đều', '  - Nhận: một tổng cố định hoặc thay đổi (thêm khách, thêm hàng) chia đều')
    s = dong(s, '| 4 | Gửi tiết kiệm có "ít nhất', '| 4 | Gửi tiết kiệm có "ít nhất / không dưới" | `NDB00939` vs `NDB00734` (dạng sau) | BPT ⇒ 00939; PT ⇒ 00734 | Mô tả 00939 gọi đúng BPT tiền tiết kiệm / lãi; 00734 nằm ở nhóm "lập phương trình" | T1090000001301 (máy 00939, giữ); T1090000002530 (⇒ 00939), cùng kiểu |')
    s = dong(s, '| 5 | Tìm lãi suất gửi tiết kiệm', `| 5 | Gửi tiết kiệm, vay, một kì hay nhiều kì | một dạng \`NDB00734\` | Mọi bài lãi suất lập PT ⇒ 00734 | ${T}: "gọi chung là bài toán lãi suất" | — |`)
    s = dong(s, '| 7 | Đổi vận tốc', `| 7 | Đổi vận tốc / đường về khác / có nghỉ, cho TỔNG hay HIỆU thời gian | \`NDB00729\` vs \`${M['cd-giua-chung']}\` | Đổi vận tốc trong cùng một lượt đi ⇒ ${M['cd-giua-chung']}; còn lại ⇒ 00729. Cho tổng hay hiệu không quyết dạng | ${T} gom "cho tổng" và "cho hiệu" | T1090000003004 |`)
    return s.replace(/`04113`\/`04114`\/`04115`|`NDB04113`\/`04114`\/`04115`/, '`NDB04113`/`04115`')
  },
  NCD00161(s) {
    const pd = /### [^\n]*› Parabol và đường thẳng\n[\s\S]*?(?=\n(### |## ))/.exec(s); if (!pd) throw new Error('nhóm parabol')
    s = bo(bo(s, 'NDB04117'), 'NDB03689')
    s = thay(s, 'NDB03678', 'Số giao điểm của (P) và (d) theo m, gồm chứng minh luôn cắt', `Nhận: $(d)$ chứa $m$; chứng minh luôn cắt tại hai điểm với mọi $m$, hoặc tìm $m$ để cắt tại hai điểm phân biệt / tiếp xúc / không cắt (${T} gộp).`, 'Khác: có thêm hệ thức hoành độ ⇒ `NDB03679` · PT bậc hai thuần (không $(P)$, $(d)$) ⇒ `NDB03687` / `NDB03688`.', 'Mẫu: $(P)$: $y=x^2$, $(d)$: $y=2x+m$; số nguyên $m$ nhỏ nhất để $(d)$ cắt $(P)$ tại hai điểm phân biệt.')
    s = sau(s, 'NDB03679', M['pd-dien-tich'], 'Parabol và đường thẳng: tính diện tích', `Nhận: $(d)$ cắt $(P)$ tại $A$, $B$; tính diện tích tam giác $OAB$ (hay tam giác, hình khác dựng từ $A$, $B$), hoặc tìm $m$ để diện tích bằng số cho trước (${T}).`, 'Mẫu: $(P)$: $y=x^2$, $(d)$: $y=x+2$ cắt nhau tại $A$, $B$; tính diện tích tam giác $OAB$.')
    s = s.replace('`NDB03678` / `NDB03679` / `NDB04117`', '`NDB03678` / `NDB03679`').replace('bối cảnh $(P)$–$(d)$ ⇒ `NDB04117`', 'bối cảnh $(P)$–$(d)$ ⇒ `NDB03678`')
    s = thay(s, 'NDB03692', 'Biết một nghiệm: tìm tham số, nghiệm còn lại, giá trị biểu thức', `Nhận: cho biết MỘT nghiệm; hỏi tham số, nghiệm còn lại, hoặc biểu thức chứa nó; thay số rồi giải hay dùng Viète đều ở đây (${T} gộp).`, 'Mẫu: $x^2-(m+2)x+3m-1=0$ có nghiệm $x=2$; tìm $m$ và nghiệm còn lại · $x^2+x+m=0$ có nghiệm $x_1=1$; tính $A=2024x_1+2025x_2$.')
    s = doi(s, 'qua $S$, $P$.\n', 'qua $S$, $P$. Gồm câu hỏi thẳng tổng, tích hai nghiệm và tìm hệ số trong biểu thức khi PT đã cho sẵn số.\n')
    s = doi(s, 'biểu thức không đối xứng phải giải ra nghiệm ⇒ `NDB03684`', `biểu thức không đối xứng ⇒ \`${M['bt-khong-doi-xung']}\``)
    s = sau(s, 'NDB03695', M['bt-khong-doi-xung'], 'Tính biểu thức không đối xứng của hai nghiệm', `Nhận: PT đã cho sẵn số; biểu thức đổi chỗ $x_1,x_2$ thì khác đi; dùng chính PT để hạ bậc $x_1^2$ rồi về $S$, $P$, hoặc biết $x_1<x_2$ rồi thay nghiệm (${T}).`, `Khác: còn $m$, tìm $m$ ⇒ \`NDB03698\`.`, 'Mẫu: $x^2-3x-5=0$ có hai nghiệm $x_1,x_2$; tính $x_1^2+3x_2$.')
    s = s.replace('› Biểu thức đối xứng của hai nghiệm', '› Biểu thức của hai nghiệm')
    s = doi(s, 'LỚN NHẤT / NHỎ NHẤT ⇒ trống `THIẾU DẠNG` (mục D).', `LỚN NHẤT / NHỎ NHẤT ⇒ \`${M['m-cuc-tri']}\`.`)
    s = sau(s, 'NDB03698', M['hai-nghiem-theo-m'], 'Tính được hai nghiệm theo m rồi xét từng trường hợp', `Nhận: $\\Delta$ là bình phương hoặc nhẩm được nghiệm, hai nghiệm viết gọn theo $m$; thay vào điều kiện, xét hai trường hợp $x_1$ là nghiệm nào (${T}).`, 'Khác: không viết gọn được nghiệm theo $m$ ⇒ `NDB03697` / `NDB03698`.', 'Mẫu: $x^2-(m+2)x+2m=0$; tìm $m$ để $x_1^2+x_2=10$ (hai nghiệm $2$ và $m$).')
    s = sau(s, 'NDB03699', M['dk-khac'], 'Điều kiện khác về hai nghiệm (so với số khác 0, nghiệm nguyên, cạnh tam giác)', `Nhận: hai nghiệm cùng lớn hơn / nhỏ hơn một số khác 0, một số nằm giữa hai nghiệm, nghiệm nguyên, hai nghiệm là độ dài hai cạnh tam giác vuông (${T}).`, 'Khác: chỉ hỏi dấu ⇒ `NDB03699`.', 'Mẫu: Tìm $m$ để hai nghiệm là độ dài hai cạnh góc vuông của tam giác vuông có cạnh huyền bằng $5$.')
    s = sau(s, 'NDB03700', M['m-cuc-tri'], 'Tìm m để biểu thức của hai nghiệm lớn nhất, nhỏ nhất', `Nhận: PT chứa $m$; Viète đưa biểu thức của hai nghiệm về biểu thức của $m$ rồi tìm giá trị lớn nhất, nhỏ nhất (${T}).`, 'Mẫu: Tìm $m$ để $P=x_1^2+x_2^2$ nhỏ nhất.')
    s = dong(s, '| 3 | Biết một nghiệm', `| 3 | Biết một nghiệm | một dạng \`NDB03692\` | Mọi câu cho biết một nghiệm ⇒ 03692 | ${T} gộp hai dạng | T1090000002611 |`)
    s = dong(s, '| Tìm m để biểu thức của hai nghiệm đạt', `| — | (Trống từ 19/12: cực trị theo $m$ đã có \`${M['m-cuc-tri']}\`.) | — | — |`)
    // nhóm Parabol và đường thẳng chuyển xuống sau Viète, đúng thứ tự bản đồ
    const k = /### [^\n]*› Parabol và đường thẳng\n[\s\S]*?(?=\n(### |## ))/.exec(s)[0]; s = s.replace(k + '\n', () => ''); return doi(s, '\n## C. Ranh giới', '\n' + k.replace(/### [^\n]*/, '### Định lí Viète và ứng dụng › Parabol và đường thẳng') + '\n## C. Ranh giới')
  },
  NCD00162(s) {
    s = sau(s, 'NDB03706', M['tim-tong-so'], 'Biết số liệu của một nhóm, tìm tổng số', `Nhận: biết số người của MỘT nhóm và tỉ lệ (tần số tương đối) của nhóm đó đọc từ bảng, biểu đồ; tìm tổng số hoặc số người nhóm khác (${T}).`, 'Khác: đã biết tổng, tính tần số / tần số tương đối ⇒ dạng đọc bảng, biểu đồ tương ứng.', 'Mẫu: Biểu đồ cho nhóm $[160;165)$ chiếm 20%, gồm 8 học sinh; lớp có bao nhiêu học sinh?')
    return s.replace('nằm ngoài 6 dạng', 'nằm ngoài 7 dạng')
  },
  NCD00163(s) {
    s = sau(s, 'NDB03708', M['xs-bang'], 'Tính xác suất từ bảng, biểu đồ thống kê', `Nhận: chọn ngẫu nhiên một người, một vật từ mẫu cho bằng BẢNG hoặc BIỂU ĐỒ; đọc bảng để đếm thuận lợi và tổng (${T} tách khỏi \`NDB03708\`).`, 'Khác: ước lượng xác suất bằng tần số tương đối của phép thử lặp lại ⇒ NCD00162 `NDB03702`.', 'Mẫu: Bảng tần số điểm kiểm tra của 40 học sinh; chọn ngẫu nhiên một em, tính xác suất em đó được từ 8 điểm.')
    s = doi(s, '  - Khác: lấy HAI vật / gieo hai lần ⇒ `NDB03709`.', `  - Khác: lấy HAI vật / gieo hai lần ⇒ \`NDB03709\` · số liệu nằm trong bảng, biểu đồ ⇒ \`${M['xs-bang']}\` · cho sẵn xác suất ⇒ \`${M['xs-nguoc']}\`.`)
    s = doi(s, 'Tính xác suất — hai hành động', 'Tính xác suất — từ hai hành động trở lên')
    s = sau(s, 'NDB03709', M['xs-nguoc'], 'Biết xác suất, tìm số vật', `Nhận: CHO SẴN xác suất, hỏi ngược số bi, số thẻ, số người có trong hộp hoặc phải thêm, bớt (${T}).`, 'Mẫu: Hộp có 6 bi đỏ và một số bi xanh; xác suất lấy được bi đỏ là $\\frac25$. Có bao nhiêu bi xanh?')
    s = doi(s, '03707 · 03708 · 03709.', `03707 · 03708 · ${M['xs-bang'].slice(3)} · 03709 · ${M['xs-nguoc'].slice(3)}.`)
    s = doi(s, 'của bài thống kê) ⇒ `NDB03708` / `NDB03709`.', `của bài thống kê) ⇒ \`${M['xs-bang']}\`.`)
    return s.replace('nằm ngoài 3 dạng', 'nằm ngoài 5 dạng')
  },
  NCD00165(s) {
    s = thay(s, 'NDB01203', 'Doanh thu lớn nhất: tăng giá, giảm giá, thêm số lượng', `Nhận: hỏi DOANH THU / tổng thu / tổng sản lượng lớn nhất: đổi giá kéo đổi số khách (giảm giá thêm khách, tăng giá bớt khách, phòng / ghế bỏ trống), hoặc thêm đơn vị (cây, gà, căn hộ) thì mỗi đơn vị thu được giảm; kể cả phải xét số nguyên (${T}: tăng giá, giảm giá như nhau).`, 'Khác: hỏi LỢI NHUẬN, tiền lãi ⇒ `NDB01204`.', 'Mẫu: Vé 80 nghìn, 100 người mua; cứ giảm 2 nghìn thì thêm 5 người. Giá vé nào cho doanh thu cao nhất? · 100 con gà, mỗi con 250 trứng; thêm 1 con thì mỗi con bớt 2 trứng.')
    s = thay(s, 'NDB01204', 'Lợi nhuận lớn nhất', `Nhận: hỏi LỢI NHUẬN, tiền lãi lớn nhất: có giá nhập, giá vốn, đổi giá kéo đổi lượng bán; hoặc thêm một xe / phòng thì lợi nhuận mỗi đơn vị giảm (${T} tách khỏi doanh thu).`, 'Khác: hỏi doanh thu, thu nhập, tổng thu (không trừ vốn) ⇒ `NDB01203`.', 'Mẫu: Nhập 18 triệu, bán 22 triệu được 500 máy; giảm 200 nghìn thì bán thêm 50 máy. Bán giá nào lãi nhất? · 40 xe buýt, thêm 1 xe thì lãi mỗi xe giảm 20 nghìn.')
    s = doi(s, 'hỏi số máy để chi phí thấp nhất.', 'hỏi số máy để chi phí thấp nhất. Gồm MỌI tổng chi phí dạng $ax+\\frac bx$: tốc độ tàu và chi phí mỗi giờ, số hàng đặt mỗi lần và phí lưu kho.')
    s = thay(s, 'NDB01207', 'Tăng số lượng, giảm hiệu quả mỗi đơn vị – Tìm số lượng bổ sung cho tổng lớn nhất (biến nguyên)', CHO('NDB01203'))
    s = doi(s, 'tìm tổng diện tích NHỎ nhất (cắt dây hai hình) ⇒ trống `THIẾU DẠNG` (mục D).', `HCN đi cùng hình tròn, cửa sổ vòm ⇒ \`${M['hcn-tron']}\` · cắt dây uốn hai hình, tìm tổng diện tích NHỎ nhất ⇒ \`${M['toi-uu-khac']}\`.`)
    s = doi(s, 'dây căng, quạt tròn, máng gập mép, cửa sổ ghép (`vua`)', 'dây căng, quạt tròn')
    s = doi(s, 'Cho tích - Hỏi GTNN của tổng\n', 'Cho tích - Hỏi GTNN của tổng (gồm trang giấy có lề, đất có lối đi)\n')
    s = thay(s, 'NDB00512', 'Cụm 1', CHO('NDB01210'))
    s = doi(s, 'vật thể không phải hộp chữ nhật (trụ, nón) ⇒ trống `THIẾU DẠNG`', `vật thể không phải hộp chữ nhật (trụ, nón) ⇒ \`${M['toi-uu-khac']}\``)
    s = thay(s, 'NDB01211', 'Cắt, gấp tấm bìa, tấm tôn thành hộp, máng: tìm kích thước tối ưu', `Nhận: cắt bốn góc rồi gấp, hoặc gấp, gò, uốn tấm bìa, tấm tôn, tấm bạt (vuông hay chữ nhật) thành hộp, máng nước, lều; hỏi chỗ cắt, chỗ gấp để thể tích, diện tích xung quanh, diện tích mặt cắt lớn nhất (${T} mở rộng).`, 'Khác: biết thể tích, hỏi vật liệu ít nhất ⇒ `NDB01210`.', 'Mẫu: Tấm nhôm vuông cạnh 12 cm, cắt bốn góc bốn hình vuông cạnh $x$, gấp hộp. Tìm $x$ để thể tích lớn nhất.')
    s = thay(s, 'NDB01212', 'Hình chữ nhật nội tiếp tam giác', `Nhận: hình chữ nhật có đỉnh nằm trên cạnh tam giác (vuông, đều, thường, ${T}: như nhau), hoặc thanh, vách tựa qua đỉnh hình chữ nhật ở góc vuông; hai tam giác đồng dạng cho quan hệ hai cạnh; hỏi diện tích lớn nhất / nhỏ nhất.`, 'Khác: tích cố định do đề cho sẵn diện tích ⇒ `NDB01209`.', 'Mẫu: Tam giác có đáy 12 m, cao 8 m; dựng hình chữ nhật nội tiếp có một cạnh trên đáy, diện tích lớn nhất bằng bao nhiêu?')
    { const [, b] = khoi(s, 'NDB01630'); s = s.slice(0, b) + '\n### Bài toán thực tế nâng cao hình học › Các bài hình tối ưu khác\n'
      + lay(M['hcn-tron'], 'Hình chữ nhật và hình tròn', `Nhận: cực trị của hình chữ nhật đi cùng hình tròn: cắt từ hình tròn, nửa hình tròn (đường chéo, bán kính cố định), cửa sổ vòm, vườn chữ nhật trong hình tròn (${T}).`, 'Mẫu: Cắt từ tấm bìa tròn bán kính 10 cm một hình chữ nhật có diện tích lớn nhất.')
      + lay(M['duong-ngan'], 'Đường đi ngắn nhất, nhanh nhất, rẻ nhất', `Nhận: chọn VỊ TRÍ ĐIỂM để đường đi ngắn, nhanh hoặc rẻ nhất: chèo thuyền vào bờ, kéo dây ra đảo, cầu qua sông, dây giữa hai cọc (${T}).`, 'Mẫu: Đảo cách bờ 4 km, nhà máy điện dọc bờ; dây dưới nước đắt hơn trên bờ, chọn điểm nối để chi phí ít nhất.')
      + lay(M['toi-uu-khac'], 'Các bài toán tối ưu khác', `Nhận: bài thực tế hỏi lớn nhất, nhỏ nhất KHÔNG khớp dạng nào khác của chủ đề (${T}: không mở dạng riêng cho vài câu): cắt dây uốn nhiều hình, hộp biết chu vi đáy, buộc dê, mức thuế, hình trụ, nón.`, 'Khác: thử hết các dạng còn lại trước; dạng này KHÔNG áp "dạng sau thắng".', 'Mẫu: Cắt dây 60 cm thành hai đoạn uốn hình vuông và hình tròn, tổng diện tích nhỏ nhất.') + s.slice(b) }
    s = doi(s, '(Bản đồ chưa có mô tả hai dạng; luật tách dưới đây là đề xuất C#10.)\n', '')
    s = doi(s, '**NDB00513** · Dùng hệ', '**NDB00513** · Chọn số lượng hai loại hàng khi có nhiều giới hạn'); s = doi(s, '**NDB00514** · Xét x nguyên', '**NDB00514** · Thuê hai loại xe vừa đủ chỗ, số xe nguyên')
    s = s.replaceAll('⚠ Bản đồ thiếu mô tả, ví dụ', '⚠ Bản đồ thiếu ví dụ')
    s = doi(s, '01211 · 01212 · 01630 · 00513 · 00514.', `01211 · 01212 · 01630 · ${M['hcn-tron'].slice(3)} · ${M['duong-ngan'].slice(3)} · 00513 · 00514; riêng \`${M['toi-uu-khac']}\` chỉ nhận câu không dạng nào nhận. \`NDB01207\`, \`NDB00512\` không nhận câu mới.`)
    s = dong(s, '| 2 | Thêm 1 đơn vị', `| 2 | Thêm 1 đơn vị thì giá trị mỗi đơn vị giảm | \`NDB01203\` vs \`NDB01204\` | Hỏi LỢI NHUẬN ⇒ 01204; sản lượng, số trứng, giá thuê, doanh thu ⇒ 01203 | ${T}: cùng lĩnh vực một dạng, lợi nhuận tách riêng | — |`)
    s = dong(s, '| 3 | Đổi giá kéo đổi lượng', `| 3 | Đổi giá kéo đổi lượng | \`NDB01203\` vs \`NDB01204\` | Hỏi doanh thu, thu nhập ⇒ 01203; hỏi lợi nhuận (có giá vốn) ⇒ 01204 | ${T} (thay luật 07/12) | T109000000804, 815 (⇒ 01204) · T109000000416 (⇒ 01203) |`)
    s = dong(s, '| 4 | Chi phí máy + giám sát', '| 4 | Chi phí máy + giám sát mà điểm rơi không nguyên | `NDB01205` | Vẫn `NDB01205` | 01205 chú ý đã nói phải kiểm $x_0$ nguyên | — |')
    s = dong(s, '| 8 | Hộp biết thể tích', `| 8 | Hộp biết thể tích, tìm vật liệu nhỏ nhất | một dạng \`NDB01210\` | ⇒ \`NDB01210\` | ${T} dồn Cụm 1 | T109000000104 |`)
    s = dong(s, '| 9 | Cắt bốn góc là', `| 9 | Cắt bốn góc, gò mép, uốn tấm tôn, tấm chữ nhật hay vuông | một dạng \`NDB01211\` | ⇒ \`NDB01211\` | ${T} | T1090000003205 |`)
    return dong(s, '| Biết tổng độ dài, tìm tổng', `| — | (Trống từ 19/12: cắt dây uốn hai hình đã có \`${M['toi-uu-khac']}\`.) | — | — |`)
  },
  NCD00192(s) {
    s = sau(s, 'NDB01398', M['cuc-tri-khac'], 'Các bài toán cực trị, bất đẳng thức nâng cao khác', `Nhận: câu khó cuối đề KHÔNG khớp dạng nào ở trên (${T}): biểu thức hai, ba biến có điều kiện bậc hai, bất đẳng thức ba biến, giải phương trình bằng đánh giá.`, 'Khác: thử hết các dạng còn lại trước; dạng này KHÔNG áp "dạng sau thắng".', 'Mẫu: Cho $x^2-xy+y^2=4$; tìm giá trị lớn nhất, nhỏ nhất của $x^2+y^2$.')
    s = doi(s, '01397 · 01398.', `01397 · 01398; riêng \`${M['cuc-tri-khac']}\` chỉ nhận câu không dạng nào nhận.`)
    for (const d of ['NDB01387', 'NDB01388', 'NDB01389']) { const [a, b] = khoi(s, d); s = s.slice(0, a) + s.slice(a, b).replace('GLTN', 'GTLN') + s.slice(b) }
    return dong(s, '| Cực trị biểu thức đối xứng hai biến với điều kiện', `| — | (Trống từ 19/12: điều kiện bậc hai $x^2-xy+y^2=k$ đã có \`${M['cuc-tri-khac']}\`, câu T109000000679.) | — | — |`)
  },
}
const ra = []
for (const cd of Object.keys(SUA)) { const f = S + cd + '.md'; let s = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'); if (s.includes('cập nhật 19/12')) throw new Error(cd + ' đã cập nhật')
  try { s = SUA[cd](s) } catch (e) { e.message = cd + ': ' + e.message; throw e }
  s = s.replace('· viết 07/12', '· viết 07/12, cập nhật 19/12 theo bản đồ Thùy chốt').replace(/(Vân tay bản đồ: )\w+/, (_, a) => a + VT[cd]); if (/undefined/.test(s)) throw new Error(cd + ' undefined'); ra.push([f, s]) }
for (const [f, s] of ra) fs.writeFileSync(f, s)
