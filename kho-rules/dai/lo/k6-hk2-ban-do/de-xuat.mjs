// Nội dung đầu trang duyệt bản đồ Đại 6 HK2, bản sau khi Thùy trả lời 19/12. Dùng bởi trang.mjs. Không đụng DB. Bản hỏi trước (32 dòng S): git dc864c76.
import fs from 'node:fs'
const K = new URL('.', import.meta.url), kq = JSON.parse(fs.readFileSync(new URL('ket-qua.json', K), 'utf8'))
const n = (...m) => kq.filter(q => q.dangs.some(d => m.includes(d))).length, deThi = m => new Set(kq.filter(q => q.dangs.includes(m)).flatMap(q => q.nguon_ds).filter(x => x.loai === 'DE' && !x.id.startsWith('x')).map(x => x.id.split('.')[0])).size
const cc = m => `${n(m)} câu Hà Nội, ${deThi(m)} đề thi có hỏi`
// [mã dòng Thùy trả lời, Thùy nói, đã sửa]
export const DA_SUA = [
  ['S1, S14', 'Đây là Dãy phân số bình phương', `"Dãy số bình phương liên tiếp" đổi tên thành "Dãy phân số bình phương" và nhận các câu này: ${n('NDB04088')} câu.`],
  ['S2', 'Tổng hay hiệu gộp chung, tử không đổi', `Dạng "Dãy luỹ thừa cùng cơ số có tử không đổi": ${n('PSX-10')} câu.`],
  ['S3', 'Dãy có tổng tử, mẫu không đổi', `Dạng "Dãy phân số có tổng tử và mẫu không đổi": ${n('PSX-2')} câu.`],
  ['S4', 'Dạng tích sóng đôi', `Dạng "Dãy phân số dạng tích sóng đôi": ${n('PSX-8')} câu.`],
  ['S6, S7', 'Để ở toán thực tế tổng hợp', 'Làm chung công việc, vòi nước, chuyển động đều về "Toán thực tế tổng hợp".'],
  ['S11', 'Bỏ đi', 'Bỏ dạng "So sánh phần bù, phần hơn". Ba câu đang có chuyển sang "Thêm bớt tử" vì cùng cách làm.'],
  ['S17', 'Đưa hết vào tính chất cơ bản của phân số', `Nhận biết, số đối, số nghịch đảo và "Tính chất của phân số" thành một dạng "Tính chất cơ bản của phân số": ${n('NDB04040')} câu.`],
  ['S18', 'Không tách', 'Giữ "Cộng trừ phân số" một dạng.'],
  ['S21', 'Thi ở cả hai kì nên phải có ở cả hai chủ đề', 'Giữ dạng ở Số nguyên cho học kì 1, có dạng ở Phân số cho học kì 2. Bài chứng minh phân số tối giản làm y như vậy.'],
  ['S26', 'Làm sách cho lớp S trước, sau này cắt thành ABC', 'Sách viết đủ cả phần Nâng cao, không ghi "không bắt buộc".'],
  ['S28', 'Tên cũ chuẩn rồi', 'Giữ nguyên tên ba dạng hiệu - tích.'],
  ['STP-A1', 'Đưa hết vào tính chất cơ bản của số thập phân', `Hai dạng thành một dạng "Tính chất cơ bản của số thập phân": ${n('STP-A1.1')} câu.`],
  ['STP-B3, B4', 'Đều là tính thuận tiện', 'Bốn dạng: dạng tổng, dạng tích, dạng tổng - tích, và với biểu thức hỗn hợp (gộp B4.1 với B4.2).'],
  ['STP-D1', 'Bài toán cơ bản về tỉ số, tỉ số phần trăm', `Ba dạng thành một dạng: ${n('STP-D1.1')} câu.`],
  ['STP-D3.1, D3.7', 'Vẫn là bài thực tế của hai bài toán phần trăm', 'Đổi tên thành "Toán thực tế tìm giá trị phần trăm của một số" và "Toán thực tế tìm một số khi biết giá trị phần trăm của nó".'],
  ['Dữ liệu, xác suất', 'Siêu dễ, gộp còn 2 đến 3 dạng', `Từ 13 dạng còn 3: thu thập, lập bảng, vẽ biểu đồ (${n('DL-1')} câu) · đọc bảng, biểu đồ (${n('DL-2')} câu) · xác suất thực nghiệm (${n('DL-3')} câu).`],
  ['Các dòng Đồng ý', '', 'Sửa đúng như đã ghi trên trang trước.'],
]
// chỗ Claude tự quyết: Thùy chưa nói tới
export const TU_QUYET = [
  { ten: 'Thêm dạng "Dãy phân số có mẫu liên tiếp"', noi: `Trong các câu Thùy gọi là dãy bình phương có ${n('PSX-LT')} câu không có bình phương, như câu dưới đây. Cách làm cũng khác: chia nhóm rồi so cả nhóm. Claude để thành một dạng riêng, ${cc('PSX-LT')}.`, cau: ['n31.60'] },
  { ten: 'Dãy luỹ thừa có tử thay đổi để ở "Các bài toán nâng cao khác"', noi: 'Thùy chỉ đặt tên cho loại tử không đổi. Loại tử $1; 2; 3; \\dots$ chỉ có 7 câu nên không mở dạng riêng.', cau: ['g200.9'] },
  { ten: 'Tỉ số của hai dãy hiệu - tích về dạng hiệu - tích', noi: 'Trong nhóm bài hỏi $\\dfrac{A}{B}$, có 9 câu mà cả hai dãy đều là hiệu - tích chứ không phải tổng tử và mẫu không đổi. Phần lớn về "Nhân thêm".', cau: ['n32.41'] },
  { ten: 'Số đối, số nghịch đảo không chuyển sang chuyên đề Tính toán', noi: 'Thùy đồng ý chuyển (S25) nhưng cũng bảo gộp vào tính chất cơ bản (S17). Hai ý này không làm cùng lúc được, Claude theo S17.' },
  { ten: 'Lời văn một bước về phần trăm xếp vào hai dạng Toán thực tế', noi: 'Dạng "Tìm giá trị phần trăm của một số" và "Tìm một số khi biết giá trị phần trăm của nó" chỉ còn câu hỏi thẳng, giống cách chia bên Phân số.' },
  { ten: 'Đổi tên nhóm "Dãy phân số dạng tích - hiệu" thành "Dãy phân số"', noi: 'Nhóm này nay có cả dãy bình phương, dãy luỹ thừa, dãy tích sóng đôi.' },
]
const yy = kq.filter(q => q.y)
export const CAU_MAU = { 'DL-2': 'c089.8', 'DL-3': 'c153.3', NDB04088: 'B082-05.019', 'PSX-2': 'vNL02.14', 'PSX-8': 'vLTV02.14', 'PSX-10': 'g187.19' }
export const MO_DAU = S => [
  `Bản đồ theo câu trả lời của Thùy: Phân số ${S.nps} dạng, Số thập phân ${S.ntp} dạng, Dữ liệu và xác suất ${S.ndl} dạng. Đã ghi lên ERP ngày 19/12; chỗ nào chưa ưng vẫn ghi ý kiến được, Claude sửa lại.`,
  `Nguồn: ${S.de + S.dc} tài liệu Hà Nội (${S.de} đề thi, ${S.dc} đề cương) từ năm học 2023–2024, ${S.loc.toLocaleString('vi')} câu sau khi bỏ câu trùng. Phân số ${S.ps.toLocaleString('vi')} câu, Số thập phân ${S.tp} câu, Dữ liệu và xác suất ${S.dl} câu; ${n('THIEU', 'HK1')} câu đố và câu học kì 1 để ngoài.`,
  `Bài nhiều ý xếp theo từng ý (${yy.length} bài), nên cộng số câu các dạng lại sẽ lớn hơn tổng số câu.`,
]
