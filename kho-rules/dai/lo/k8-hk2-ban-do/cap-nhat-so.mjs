// Cập nhật tại chỗ 5 sổ phân dạng K8 theo bản đồ Thùy chốt 19/12 (đã ghi ERP bằng ghi-db.mjs).
//   node cap-nhat-so.mjs          sửa nội dung (chạy một lần) + vân tay
//   node cap-nhat-so.mjs --xoa-4  bỏ 4 dạng chờ xoá khỏi sổ sau khi đã xoá trên ERP, đổi vân tay
// Trước đó chạy: node scripts/kho/so-phan-dang/nguon.mjs 8 · sau đó: node scripts/kho/so-phan-dang/kiem.mjs 8
import fs from 'node:fs'
const S = 'kho-rules/dai/so-phan-dang/k8/', VT = JSON.parse(fs.readFileSync(S + 'van-tay.json', 'utf8')), XOA4 = process.argv.includes('--xoa-4')
const vt = (cd) => { const v = VT[cd] ?? Object.values(VT).find((x) => x?.id === cd || x?.ncd === cd); return typeof v === 'string' ? v : v.van_tay ?? v.vt ?? v.hash }
const khoi = (s, id) => { const a = s.indexOf(`- **${id}**`); if (a < 0) throw new Error('không thấy ' + id); let b = s.slice(a + 3).search(/\n(- \*\*NDB|\n|###|## )/); return [a, a + 3 + b + 1] }
const bo = (s, id) => { const [a, b] = khoi(s, id); return s.slice(0, a) + s.slice(b) }
const THIEU = ['NDB04407', 'NDB04408', 'NDB04409', 'NDB04410'] // chưa có lý thuyết, ví dụ trên bản đồ: soạn cùng sổ tay rồi bỏ cờ ⚠
const lay = (id, ten, ...d0) => { const d = THIEU.includes(id) ? [...d0, '⚠ Bản đồ thiếu lý thuyết, ví dụ — tối đa `vua`'] : d0; return `- **${id}** · ${ten}\n${d.map((x) => '  - ' + x).join('\n')}\n` }
const thay = (s, id, ...m) => { const [a, b] = khoi(s, id); return s.slice(0, a) + lay(id, ...m) + s.slice(b) }
const sau = (s, moc, id, ...m) => { const [, b] = khoi(s, moc); return s.slice(0, b) + lay(id, ...m) + s.slice(b) }
const dau = (s, moc, id, ...m) => { const [a] = khoi(s, moc); return s.slice(0, a) + lay(id, ...m) + s.slice(a) }
const doi = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('không khớp một chỗ: ' + a.slice(0, 70)); return s.replace(a, () => b) }
const dong = (s, bat_dau, moi) => { const i = s.indexOf('\n' + bat_dau); if (i < 0 || s.indexOf('\n' + bat_dau, i + 1) >= 0) throw new Error('dòng: ' + bat_dau); const j = s.indexOf('\n', i + 1); return s.slice(0, i) + (moi === null ? '' : '\n' + moi) + s.slice(j < 0 ? s.length : j) }
const CHO = (ve) => `Nhận: ĐÃ DỒN vào ${ve} (Thùy 19/12), đang chờ xoá ⇒ KHÔNG xếp câu nào vào đây.`
const T19 = 'Thùy 19/12'
const SUA = {
  NCD00280(s) {
    s = bo(bo(bo(s, 'NDB03838'), 'NDB03841'), 'NDB03842')
    s = dau(s, 'NDB03839', 'NDB03842', 'Tính chất cơ bản của phân thức', `Nhận: mọi thứ CƠ BẢN NHẤT của phân thức (${T19}): chọn biểu thức là / không là phân thức, hỏi tử thức / mẫu thức · hai phân thức bằng nhau ($AD=BC$), chọn phân thức bằng phân thức cho trước · tìm đa thức chưa biết trong đẳng thức hai phân thức, đổi dấu, câu lý thuyết tính chất cơ bản · phân thức đối, phân thức nghịch đảo.`, 'Khác: lệnh "rút gọn" ⇒ `NDB03843` · có phép tính thật giữa các phân thức ⇒ `NDB03845`–`NDB03847`.', 'Mẫu: $\\frac{2x^2+1}{4x-1}=\\frac{8x^3+4x}{Q}$, tìm $Q$ · phân thức đối của $\\frac{x-1}{x}$?')
    s = doi(s, '03838 → 03853 theo đúng thứ tự dưới.', 'theo đúng thứ tự dưới; riêng `NDB04410` đứng cuối KHÔNG thắng các dạng trước, chỉ nhận câu không dạng nào nhận.')
    s = doi(s, '\n  - Khác: hỏi riêng phân thức nghịch đảo ⇒ trống `THIẾU DẠNG` (mục D).', '\n  - Khác: hỏi riêng phân thức nghịch đảo ⇒ `NDB03842`.')
    s = doi(s, '; đẳng thức hai phân thức chứa x ($\\frac{x-1}{x+2}=\\frac{x+2}{x+1}$); nhân chéo', '; nhân chéo')
    s = doi(s, '  - Khác: bài nhiều ý có ý rút gọn ⇒ `NDB03848` ·', '  - Khác: lệnh "giải phương trình" có ẩn ở mẫu, không cho biểu thức $A$ ⇒ NCD00281 `NDB04408` · bài nhiều ý có ý rút gọn ⇒ `NDB03848` ·')
    s = doi(s, 'chỉ chứng minh luôn không âm / dương, BĐT, xét dấu ⇒ trống `THIẾU DẠNG` (mục D).', 'chỉ chứng minh luôn không âm / dương, bất đẳng thức, xét dấu ⇒ `NDB04410`.')
    s = sau(s, 'NDB03853', 'NDB04410', 'Các bài toán nâng cao khác', `Nhận: câu khó KHÔNG khớp dạng nào ở trên (${T19}: không mở dạng riêng cho vài câu): xét dấu ($A<0$, $|M|=-M$), bất đẳng thức, chứng minh đẳng thức có điều kiện, đồng nhất hệ số, tổng dãy phân thức viết theo quy luật.`, 'Khác: tính giá trị khi biết quan hệ giữa các biến ⇒ `NDB03852` · HĐT có tên riêng ⇒ NCD00154.', 'Mẫu: Cho $\\frac{a}{b+c}+\\frac{b}{c+a}+\\frac{c}{a+b}=1$. Chứng minh $\\frac{a^2}{b+c}+\\frac{b^2}{c+a}+\\frac{c^2}{a+b}=0$.')
    s = doi(s, '  - Phương trình có mẫu là SỐ, đưa về bậc nhất ⇒ NCD00281 `NDB03858` ·', '  - Phương trình có mẫu là SỐ, đưa về bậc nhất ⇒ NCD00281 `NDB03858`, phải thêm bớt rồi đặt nhân tử chung ⇒ `NDB04407` · "giải phương trình" có ẩn ở mẫu ⇒ NCD00281 `NDB04408` ·')
    s = dong(s, '| 1 | Chọn phân thức bằng', `| 1 | Chọn phân thức bằng phân thức cho trước · nhận biết phân thức · phân thức đối, nghịch đảo | \`NDB03842\` vs \`NDB03843\` | ⇒ \`NDB03842\`; \`NDB03843\` chỉ khi lệnh "rút gọn" | ${T19} gom mọi thứ cơ bản nhất về một dạng (thay luật 07/12) | T1080000002201, 1184, 1293, 1495, 1079, 2396 |`)
    s = dong(s, '| 5 | Hỏi tử thức', `| 5 | Hỏi tử thức / mẫu thức của phân thức | \`NDB03842\` | \`NDB03842\` \`cao\` | Cơ bản nhất của phân thức (${T19}) | T1080000001082, 1923 |`)
    s = doi(s, '(`NDB03861`–`NDB03871`)', '(`NDB03861`–`NDB03870`)')
    for (const d of ['| Phân thức đối |', '| Phân thức nghịch đảo |', '| Xét dấu, bất đẳng thức', '| Chứng minh đẳng thức có điều kiện']) s = dong(s, d, null)
    return s.trimEnd() + `\n\n(Trống từ 19/12: phân thức đối, nghịch đảo về \`NDB03842\`; xét dấu, bất đẳng thức, chứng minh đẳng thức có điều kiện về \`NDB04410\`.)\n`
  },
  NCD00281(s) {
    s = doi(s, '  - có ẩn ở mẫu (ĐKXĐ $x\\ne\\dots$) ⇒ NCD00280 (gần NDB03849) (C #2).', '  - "giải phương trình" có ẩn ở mẫu ⇒ chủ đề này (NDB04408); "tìm $x$ để $A=k$" của biểu thức phân thức đã cho ⇒ NCD00280 (NDB03849) (C #2).\n  - có dấu giá trị tuyệt đối ⇒ bỏ qua, để trống `BỎ QUA` (Thùy 19/12).')
    s = doi(s, 'Thực tế chỉ tính trực tiếp (lãi kép, giá sau giảm %) ⇒ chủ đề này, để trống `THIẾU DẠNG` (mục D).', 'Thực tế chỉ tính trực tiếp: lãi kép ⇒ NDB03869; giá sau giảm % ⇒ NDB03867 (Thùy 19/12, mục C #9).')
    s = doi(s, '  - Khác: ẩn ở mẫu ⇒ NCD00280 (chốt 07/12, C #2).', '  - Khác: ẩn ở mẫu ⇒ NDB04408 (C #2) · mẫu lớn, phải cộng / trừ $1$ (hay số khác) vào từng phân thức ⇒ NDB04407.')
    s = sau(s, 'NDB03858', 'NDB04408', 'Phương trình chứa ẩn ở mẫu', `Nhận: lệnh "giải phương trình" mà ẩn nằm ở mẫu (đặt điều kiện, khử mẫu, đối chiếu), kể cả đặt ẩn phụ, có tham số (${T19}).`, 'Khác: tìm $x$ để biểu thức phân thức đã cho bằng một số ⇒ NCD00280 NDB03849.', 'Mẫu: $\\frac{x+2}{x-2}-\\frac1x=\\frac{2}{x(x-2)}$.')
    s = sau(s, 'NDB03858', 'NDB04407', 'Phương trình bậc nhất dạng phân thức – đặt nhân tử chung', `Nhận: nhiều phân thức mẫu là SỐ (hoặc hằng chữ $a,b,c$), cộng / trừ một số vào từng phân thức cho tử giống nhau rồi đặt nhân tử chung (${T19}).`, 'Mẫu: $\\frac{x+1}{15}+\\frac{x+2}{14}=\\frac{x+3}{13}+\\frac{x+4}{12}$.')
    s = doi(s, 'Bắt viết $y$ theo $x$ ⇒ NDB03887–03889. Không gọi ẩn, tính thẳng ⇒ mục D.*', `Bắt viết $y$ theo $x$ ⇒ NDB03887 / NDB03888. Chỉ viết biểu thức theo ẩn ⇒ NCD00153 NDB01370. Dạng riêng chỉ cho kiến thức đặc trưng (chuyển động, năng suất, chung riêng, phần trăm, dung dịch, lãi suất); bài chung chung ⇒ NDB03868 (${T19}).*`)
    for (const d of ['NDB03861', 'NDB03862', 'NDB03863', 'NDB03864', 'NDB03865', 'NDB03866', 'NDB03867', 'NDB03868', 'NDB03869', 'NDB03870', 'NDB03871']) this._k = { ...this._k, [d]: s.slice(...khoi(s, d)) }
    const K = this._k, [a] = khoi(s, 'NDB03861'), [, b] = khoi(s, 'NDB03871')
    const L = (...x) => lay(...x)
    s = s.slice(0, a) + [
      L('NDB03868', 'Bài toán cổ điển', `Nhận: tìm HAI đại lượng không cần kiến thức riêng (${T19}): biết tổng số lượng và tổng giá trị của hai loại (mua hai loại hàng, vé, câu đúng cộng điểm câu sai trừ, hai loại xe chở) · tìm số, chữ số theo tổng, hiệu, gấp · tuổi.`, 'Khác: có % (giảm giá, thuế) ⇒ NDB03867 · phí cố định + đơn giá theo biến ⇒ NDB03888.', 'Mẫu: $15$ kg cam, xoài ($20$k, $35$k/kg) hết $420$k · Mẹ $36$, con $8$; sau mấy năm mẹ gấp $3$ lần con?'),
      K.NDB03870,
      L('NDB03867', 'Toán phần trăm, tăng giảm, dung dịch', `Nhận: hai đối tượng chia một tổng, mỗi bên tăng / giảm / lấy $p\\%$ khác nhau · giá niêm yết, giảm giá, thuế · trộn dung dịch, nồng độ (${T19}).`, 'Khác: % lãi suất ⇒ NDB03869.', 'Mẫu: Hai tổ $900$ SP, vượt $20\\%$, $15\\%$, được $1055$.'),
      L('NDB03869', 'Toán lãi suất', 'Nhận: gửi, vay, lãi suất: hai khoản chia tổng, lãi đơn, lãi kép nhiều kì (Thùy 19/12: vay và lãi về đây).', 'Khác: để dành đều, viết $y$ theo $x$ ⇒ NDB03887.', 'Mẫu: $400$ triệu chia hai khoản $8\\%$, $6\\%$, lãi $29$ triệu.'),
      K.NDB03864, K.NDB03865.replace('Toán làm chung, làm riêng', 'Toán công việc chung, riêng'), K.NDB03861, K.NDB03862.replace('gặp nhau, đuổi kịp', 'cùng chiều, ngược chiều'), K.NDB03863,
      L('NDB03866', 'Toán số học (chữ số, số tự nhiên)', CHO('NDB03868')),
    ].join('') + s.slice(b)
    s = bo(bo(s, 'NDB03872'), 'NDB03875')
    s = dau(s, 'NDB03873', 'NDB03875', 'Nhận biết hàm số, hàm số bậc nhất', 'Nhận: quan hệ (bảng, công thức, $y^2=x$) có phải hàm số · chọn $y=ax+b$, $a\\ne0$ ($y=0x+4$, $\\frac5x$, $x^2$ loại), nêu hệ số · tìm $m$ để là hàm bậc nhất.', 'Khác: PHƯƠNG TRÌNH ⇒ NDB03854 · một ý trong bài thực tế ⇒ C #3.', 'Mẫu: Tìm $m$ để $y=(m^2-m)x^2+mx+2$ là hàm bậc nhất.')
    s = doi(s, '"cắt trục / $(d_1)$ tại điểm có …độ $k$" ⇒ NDB03884 (chốt 07/12, C #5).', '"cắt trục / $(d_1)$ tại điểm có …độ $k$" ⇒ NDB04409 (C #5).')
    s = doi(s, 'cắt tại điểm trên trục / có toạ độ ⇒ NDB03884.', 'cắt tại điểm trên trục / có toạ độ ⇒ NDB04409.')
    s = thay(s, 'NDB03884', 'Tìm toạ độ giao điểm của hai đường thẳng', 'Nhận: giao điểm hai đường đã biết hệ số; giao với $Ox$, $Oy$.', 'Khác: cho sẵn giao điểm (hay hoành / tung độ của nó), tìm $m$ ⇒ NDB04409 · ba đường ⇒ NDB03886 · diện tích / chu vi / cân tam giác ⇒ NDB03885.', 'Mẫu: Giao điểm của $y=2x+4$ và $y=-x+1$?')
    s = sau(s, 'NDB03884', 'NDB04409', 'Tìm m để đường thẳng cắt trục hoặc đường khác tại điểm cho trước', `Nhận: tham số + giao điểm cho sẵn: cắt $Ox$ / $Oy$ / $(d_1)$ tại điểm có hoành / tung độ $k$, cắt tại một điểm trên trục, giao điểm có toạ độ nguyên (${T19}).`, 'Khác: "đi qua điểm" cho đủ toạ độ ⇒ NDB03876.', 'Mẫu: Tìm $m$ để $y=(m-1)x+2m+1$ cắt trục tung tại điểm có tung độ $-3$.')
    s = bo(s, 'NDB03889')
    s = thay(s, 'NDB03888', 'Tính giá trị trong bài toán hàm số thực tế', 'Nhận: công thức thực tế (cho sẵn hoặc tự lập) rồi tính $y$ tại $x$ / tìm $x$ biết $y$ / đủ tiền không / so sánh chi phí hai phương án.', 'Mẫu: Thuê xe $900$k/ngày + $10$k/km, $2$ ngày trả $4{,}5$ triệu. Mấy km?')
    s = dong(s, '| 2 | PT có ẩn ở mẫu', `| 2 | PT có ẩn ở mẫu | NDB03858 ↔ NDB04408 ↔ NCD00280 (NDB03849) | Mẫu chỉ là số ⇒ 03858; "giải phương trình" ẩn ở mẫu ⇒ NDB04408; "tìm $x$ để $A=k$" của biểu thức đã cho ⇒ 03849 | ${T19}: lớp 8 học rút gọn phân thức rồi thì phải biết làm (thay luật 07/12) | T1080000003587, 3588, 4092 (⇒ 04408) |`)
    s = dong(s, '| 5 | Tìm tham số khi đồ thị qua điểm', `| 5 | Tìm tham số khi đồ thị qua điểm trên trục / cắt đường tại điểm có …độ $k$ | NDB03876 ↔ NDB04409 | "đi qua điểm" đủ toạ độ ⇒ 03876; "cắt trục / $(d_1)$ tại điểm có …độ $k$" ⇒ NDB04409 | ${T19} tách riêng kiểu này khỏi 03884 | T1080000001227 (⇒ 03876) · 3448, 3392 (⇒ 04409) |`)
    s = doi(s, 'NDB03887 ↔ 03888 ↔ 03872', 'NDB03887 ↔ 03888 ↔ 03875')
    s = doi(s, '\n\n## D. Kiểu bài thật CHƯA có dạng', `\n| 9 | Lãi kép, giá sau giảm %, so hai phương án tính thẳng, không gọi ẩn | (trước 19/12 chưa có dạng) | Lãi ⇒ 03869; giảm giá, phần trăm ⇒ 03867; so hai phương án ⇒ 03888 | ${T19}: vay và lãi vào Toán lãi suất, giảm giá vào Toán phần trăm, không mở dạng mới | T1080000001268, 2283, 1619, 1623 |\n\n## D. Kiểu bài thật CHƯA có dạng`)
    for (const d of ['| Toán lãi kép', '| Giảm giá / phần trăm', '| So sánh tổng thu nhập']) s = dong(s, d, null)
    return s.trimEnd() + '\n\n(Trống từ 19/12, xem C #9.)\n'
  },
  NCD00282(s) {
    s = doi(s, 'vẫn ở đây (03897).', 'vẫn ở đây (03896).')
    s = bo(bo(s, 'NDB03897'), 'NDB03898')
    s = thay(s, 'NDB03896', 'Các bài toán xác suất khác', `Nhận: ba kiểu ít gặp gom lại (${T19}): chọn cùng lúc HAI vật / người, đếm cặp ("ít nhất một", "khác loại") · CHO SẴN xác suất hỏi ngược số vật (thêm, bớt, ban đầu) · "lấy ít nhất bao nhiêu để chắc chắn có…".`, 'Khác: gieo 2 xúc xắc / tung 2 đồng xu ⇒ 03893. Nhân $P$ với tổng $N$ để dự đoán "khoảng" ⇒ 03901. Dirichlet chứng minh trên số ⇒ trống `THIẾU DẠNG`.', 'Mẫu: $3$ hoa đỏ, $4$ vàng, chọn $2$; xác suất có ít nhất $1$ đỏ · $15$ bóng có $3$ đen, thêm $k$ bóng đen thì $P=\\frac25$.')
    s = doi(s, '· Tính xác suất: thẻ, bi, quả cầu đánh số', '· Xác suất: thẻ, số được chọn ngẫu nhiên'); s = doi(s, ' Nhiều câu nhất.', '')
    s = doi(s, '· Tính xác suất: chọn ngẫu nhiên một đối tượng từ nhóm', '· Xác suất: chọn một vật, một người theo loại (màu, nam nữ)')
    return dong(s, '| 2 | Cho $P$, tìm số vật', `| 2 | Cho $P$, tìm số vật (có hay không thêm / bớt) | 03896 vs 03892 / 03895 | ⇒ 03896 \`cao\` | Cùng cách giải ngược (${T19} gom vào 03896) | chưa có |`)
  },
  NCD00283(s) {
    s = doi(s, 'Ghép hộp + chóp ⇒ ở đây (03913).', 'Ghép hộp / lăng trụ + chóp ⇒ ở đây (03912).')
    s = bo(s, 'NDB03913')
    s = thay(s, 'NDB03912', 'Diện tích, thể tích hình khối thực tế', `Nhận: MỌI bài về vật thật dạng hình chóp hoặc ghép chóp với hộp / lăng trụ (${T19}): vật liệu, tiền, sức chứa, và cả khi hỏi thẳng "$S_{xq}$ / thể tích của" lều, lồng đèn, kim tự tháp, hộp quà.`, 'Khác: chỉ hình thuần tuý ($S.ABCD$, số đo, không nhắc vật thật) ⇒ 03905 / 03906 / 03908–03910.', 'Mẫu: Lồng đèn cạnh đáy $25$ cm, trung đoạn $32$ cm; diện tích giấy dán mặt bên · Phễu cạnh đáy $3$ cm, cao $4$ cm; thể tích nước.')
    s = s.replaceAll('03912 / 03913 (dạng sau)', '03912').replaceAll('Vật chứa / khối ghép ⇒ 03913', 'Vật thật ⇒ 03912').replaceAll('Phễu, vật chứa, khối ghép ⇒ 03913', 'Vật thật ⇒ 03912').replaceAll('Giấy / sơn / tiền ⇒ 03912', 'Vật thật ⇒ 03912').replace('Chóp inox đáy $1560\\ cm^2$', 'Hình chóp đáy $1560\\ cm^2$').replace('vật thật hỏi vật liệu / tiền (kể cả làm đáy) ⇒ 03912', 'vật thật ⇒ 03912').replace(' Nhiều câu nhất.', '')
    s = dong(s, '| 1 | Vật thật dạng chóp', `| 1 | Vật thật dạng chóp, hỏi thẳng $S_{xq}$ / $V$ | 03905 / 03906 / 03908 / 03909 vs 03912 | Có vật thật ⇒ 03912; hình thuần tuý ⇒ dạng cơ bản | ${T19}: trừ hình thuần tuý, các bài khác đều là hình khối thực tế (thay luật 07/12) | T1080000003811, 3930, 3206, 3810 |`)
    if (/03913/.test(s)) throw new Error('283 còn 03913'); return s
  },
  NCD00279(s) {
    s = thay(s, 'NDB03832', 'Thu thập, phân loại dữ liệu, chọn biểu đồ', `Nhận: cách thu thập (trực tiếp / gián tiếp, quan sát, phỏng vấn, phiếu hỏi) · định tính hay định lượng, rời rạc hay liên tục · chỉ ra giá trị không hợp lí (âm, vượt tổng, sai định dạng) · chọn biểu đồ nào cho mục đích, không vẽ (${T19} gộp vì các kiểu này đều dễ).`, 'Khác: kiểm tra một NHẬN ĐỊNH bằng phép tính, đọc số liệu ⇒ NDB03835 · chọn rồi VẼ ⇒ NDB03836.', 'Mẫu: Dữ liệu nào là số liệu rời rạc? · Bảng chiều cao có số $-150$, số nào không hợp lí?')
    s = thay(s, 'NDB03833', 'Nhận biết số liệu không hợp lí', CHO('NDB03832')); s = thay(s, 'NDB03834', 'Chọn biểu đồ phù hợp', CHO('NDB03832'))
    s = doi(s, 'có ý lập bảng ⇒ NDB03836; có ý vẽ ⇒ NDB03837 (chốt 07/12, mục C #1). Số liệu vô lí ⇒ NDB03833.', 'có ý lập bảng hoặc vẽ ⇒ NDB03836 (mục C #1). Số liệu vô lí ⇒ NDB03832.')
    s = thay(s, 'NDB03836', 'Lập bảng thống kê, vẽ biểu đồ', 'Nhận: từ biểu đồ, dãy dữ liệu, mô tả lời ⇒ lập bảng (bảng tần số, tỉ số, đổi % ra số thật); từ bảng ⇒ VẼ hoặc hoàn thiện biểu đồ. Có ý lập bảng hay vẽ ⇒ ở đây dù còn ý đọc, tính (mục C #1).', 'Mẫu: Bảng số xe bán ra tháng 3–7; chọn biểu đồ phù hợp rồi vẽ.')
    s = thay(s, 'NDB03837', 'Vẽ biểu đồ từ bảng số liệu', CHO('NDB03836'))
    s = dong(s, '| 1 | Bài nhiều ý trộn', '| 1 | Bài nhiều ý trộn chọn – đọc/tính – lập bảng – vẽ | NDB03832 / 03835 / 03836 | Có ý lập bảng hoặc vẽ ⇒ 03836; không thì có đọc/tính ⇒ 03835; còn lại ⇒ 03832. Mức `cao` khi hình đủ số liệu; KHÔNG hạ `vua` chỉ vì trộn ý. | Đọc → lập bảng → vẽ là một mạch, ý sau bao ý trước. | T1080000001138, 1169, 1811, 1869, 2124, 2503, 2504, 2505 |')
    s = dong(s, '| 2 | "Đây là loại', '| 2 | "Đây là loại biểu đồ gì?" (ý phụ) | NDB03832 vs NDB03835 | Gọi tên biểu đồ đang cho ⇒ 03835; chọn biểu đồ cho mục đích ⇒ 03832. | Gọi tên là đọc biểu đồ có sẵn. | T1080000001658, 1659, 1475, 1477 |')
    s = dong(s, '| 3 | Số liệu đọc từ', '| 3 | Số liệu đọc từ biểu đồ / bảng bị vô lí | NDB03832 vs NDB03835 | Hỏi "hợp lí không" ⇒ 03832; kiểm tra nhận định bằng tính % ⇒ 03835. | Cùng nguồn là biểu đồ, khác câu hỏi. | T1080000002045, 2046 |')
    return dong(s, '| Phương pháp thu thập', null)
  },
}
for (const cd of Object.keys(SUA)) {
  const f = S + cd + '.md'; let s = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n')
  if (XOA4) { for (const d of ['NDB03866', 'NDB03833', 'NDB03834', 'NDB03837']) if (s.includes(`- **${d}**`)) s = bo(s, d) } else { if (s.includes('cập nhật 19/12')) throw new Error(cd + ' đã cập nhật'); s = SUA[cd].call({}, s).replace('· viết 07/12 ·', '· viết 07/12, cập nhật 19/12 theo bản đồ Thùy chốt ·') }
  s = s.replace(/(Vân tay bản đồ: )\w+/, (_, a) => a + vt(cd)); if (/undefined/.test(s)) throw new Error(cd + ' undefined'); fs.writeFileSync(f, s)
}
