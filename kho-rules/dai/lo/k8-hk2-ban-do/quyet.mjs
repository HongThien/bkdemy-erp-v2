// Lượt 2 (sau câu trả lời của Thùy 19/12): việc còn hỏi + bảng 23 mục đã xử thế nào ⇒ quyet.json. Số đếm từ cay.json.
import { readFileSync, writeFileSync } from 'node:fs'
const J = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8')), cay = J('cay.json')
const D = new Map(cay.chu_de.flatMap((c) => c.chuyen_de).flatMap((h) => h.nhom).flatMap((n) => n.dang).map((d) => [d.id, d])), n = (i) => D.get(i).tong
const gom = (...l) => new Set(l.flatMap((i) => D.get(i).cau.map((r) => r.ma))).size, cau = (...l) => l.flatMap((i) => D.get(i).cau)
const HOI = [
  { ten: 'Mục 3: câu hỏi về cách thu thập dữ liệu', dang: 'Có 6 câu, chưa có dạng.', sua: 'Không mở dạng mới. Đưa vào dạng “Phân loại dữ liệu”, đổi tên thành **“Thu thập, phân loại dữ liệu”**.', cau: cau('NDB03832').filter((r) => /(3848|4382|4069|5109|2922|2923)$/.test(r.ma)) },
  { ten: 'Mục 12: các dạng quá ít câu', dang: ['NDB03866', 'NDB03871', 'NDB03872', 'NDB03889', 'NDB03896', 'NDB03897', 'NDB03898'].map((i) => `${D.get(i).ten} (${n(i)})`).join(' · ') + '.',
    sua: `Gom lại còn bốn chỗ:\n• Tìm số và tuổi thành một dạng **“Toán tìm số, tìm tuổi”** (${gom('NDB03866', 'NDB03871')} câu).\n• Nhận biết hàm số vào chung với nhận biết hàm số bậc nhất (${gom('NDB03872', 'NDB03875')} câu).\n• So sánh chi phí hai phương án vào “Tính giá trị trong bài toán hàm số thực tế” (${gom('NDB03888', 'NDB03889')} câu).\n• Ba dạng xác suất lẻ thành một dạng **“Các bài toán xác suất khác”** (${gom('NDB03896', 'NDB03897', 'NDB03898')} câu).`, cau: cau('NDB03866', 'NDB03871', 'NDB03872', 'NDB03889', 'NDB03896', 'NDB03897', 'NDB03898') },
  { ten: 'Ghi bản đồ mới lên ERP', dang: 'ERP vẫn là bản đồ cũ. Chưa ghi gì.', sua: 'Ghi các thay đổi ở bảng “Đã sửa theo câu trả lời” và hai mục trên nếu đồng ý:\n• Thêm 4 dạng: phương trình dạng phân thức đặt nhân tử chung, phương trình chứa ẩn ở mẫu, tìm $m$ khi biết giao điểm, các bài toán nâng cao khác.\n• Đổi tên 6 dạng (mục 10, 14, 15, 20, 21), xếp lại thứ tự nhóm lập phương trình, sửa mô tả.\n• Xoá 3 dạng sau khi dồn sang dạng khác: `NDB03838` và `NDB03841` dồn vào `NDB03842`, `NDB03913` dồn vào `NDB03912`. Ba dạng này chưa có câu nào được gán, chỉ có 4 đề xuất của máy, sẽ chuyển theo. Mục 12 nếu đồng ý thì xoá thêm 5 dạng sau khi dồn, 1 câu đã gán ở `NDB03898` chuyển theo.', cau: [] },
]
const XONG = [
  [1, 'Dùng đúng tên “Lập biểu thức đại số” `NDB01370` đã có ở học kì 1, không thêm dạng. Sách học kì 2 học lại ngay đầu nhóm lập phương trình.', n('NDB01370')],
  [2, 'Thêm dạng “Phương trình bậc nhất dạng phân thức – đặt nhân tử chung”.', n('M8-NHAN-TU')],
  [3, 'Chưa chọn, hỏi lại ở trên.', ''],
  [4, 'Gom nhận biết phân thức, hai phân thức bằng nhau, đổi dấu, phân thức đối, nghịch đảo vào một dạng “Tính chất cơ bản của phân thức”.', n('NDB03842')],
  [5, 'Câu cộng trừ điểm vào dạng “Biết tổng số lượng và tổng giá trị của hai loại”.', n('NDB03868')],
  [6, 'Thêm dạng “Phương trình chứa ẩn ở mẫu”, có trong sách.', n('M8-AN-MAU')],
  [7, 'Bỏ qua phương trình có dấu giá trị tuyệt đối.', 4],
  [8, 'Vay và lãi vào “Toán lãi suất”, trộn dung dịch và giảm giá vào “Toán phần trăm”, chia tổ vào “Toán năng suất”, vận chuyển vào “hai loại”. Bài khó còn lại vào “Các bài toán nâng cao khác”.', ''],
  [9, 'Giữ cả hai dạng. Ý lập công thức ở `NDB03887`, ý tính ở `NDB03888`, bài có cả hai ý nằm ở cả hai dạng.', `${n('NDB03887')} và ${n('NDB03888')}`],
  [10, 'Mọi bài đồ vật thật vào một dạng “Diện tích, thể tích hình khối thực tế”. Diện tích chóp tứ giác hình thuần tuý (`NDB03909`, `NDB03910`) không có câu nào nên không đưa vào sách.', n('NDB03912')],
  [11, 'Giữ dạng “Tính xác suất từ biểu đồ”. Tính theo ý thì dạng này đã có câu.', n('NDB03903')],
  [12, 'Chưa chọn, hỏi lại ở trên.', ''],
  [13, 'Tách dạng “Tìm $m$ để đường thẳng cắt trục hoặc đường khác tại điểm cho trước”.', n('M8-TIM-M')],
  [14, 'Tách lại: hai loại biết tổng `NDB03868`, phần trăm `NDB03867`.', `${n('NDB03868')} và ${n('NDB03867')}`],
  [15, 'Đặt tên “Toán công việc chung, riêng”.', n('NDB03865')],
  [16, 'Bài nhiều ý tính theo từng ý, ba ý ba dạng thì bài nằm ở cả ba.', ''],
  [17, 'Không mở dạng. Cho vào “Các bài toán nâng cao khác”, cùng các ý xét dấu, bất đẳng thức.', n('M8-KHAC')],
  [18, 'Sách có phần ôn ba kiểu bài học kì 1.', ''],
  [19, 'Nhóm lập phương trình xếp từ dễ đến khó, ba dạng chuyển động ở cuối.', ''],
  [20, 'Đặt tên “Toán chuyển động: cùng chiều, ngược chiều”.', n('NDB03862')],
  [21, 'Đổi tên `NDB03892`, `NDB03895`.', `${n('NDB03892')} và ${n('NDB03895')}`],
  [22, 'Cho bằng lời vào `NDB03899`, cho bằng bảng vào `NDB03902`.', `${n('NDB03899')} và ${n('NDB03902')}`],
  [23, 'Bỏ ghi chú “gặp nhiều nhất” khỏi mô tả.', ''],
]
const CU = { NDB03848: 157, NDB03849: 9, NDB03850: 7, NDB03851: 27, NDB03840: 10, NDB03877: 13 }
writeFileSync(new URL('quyet.json', import.meta.url), JSON.stringify({ hoi: HOI, xong: XONG, doi: Object.entries(CU).map(([i, c]) => ({ id: i, ten: D.get(i).ten, cu: c, moi: n(i) })) }, null, 1))
console.log(HOI.map((x) => x.sua).join('\n---\n')); console.log(JSON.stringify(XONG.map((x) => [x[0], x[2]])))
