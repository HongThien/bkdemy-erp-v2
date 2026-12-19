// Lượt 3 (sau câu trả lời của Thùy 19/12 chiều): một việc còn hỏi (xoá 4 dạng đã trống) + việc đã làm ⇒ quyet.json. Số đếm từ cay.json, sách từ sach.json.
import { readFileSync, writeFileSync } from 'node:fs'
const J = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8')), cay = J('cay.json'), sach = J('sach.json')
const D = new Map(cay.chu_de.flatMap((c) => c.chuyen_de).flatMap((h) => h.nhom).flatMap((n) => n.dang).map((d) => [d.id, d])), n = (i) => D.get(i).tong
const HOI = process.argv.includes('--da-xoa') ? [] : [
  { ten: 'Xoá 4 dạng đã trống trên ERP', dang: '4 dạng này đã gộp sang dạng khác, câu và lý thuyết đã chuyển hết. Chúng vẫn hiện trên bản đồ vì lần trước Thùy chưa thấy tên 4 dạng này trong danh sách xoá.',
    sua: 'Xoá hẳn 4 dạng:\n• `NDB03866` Toán số học (chữ số, số tự nhiên) → đã sang “Bài toán cổ điển”.\n• `NDB03833` Nhận biết số liệu không hợp lí → đã sang “Thu thập, phân loại dữ liệu, chọn biểu đồ”.\n• `NDB03834` Chọn biểu đồ phù hợp → đã sang “Thu thập, phân loại dữ liệu, chọn biểu đồ”.\n• `NDB03837` Vẽ biểu đồ từ bảng số liệu → đã sang “Lập bảng thống kê, vẽ biểu đồ”.', cau: [] },
]
const XONG = [
  ['Dữ liệu', 'Gộp “Phân loại dữ liệu”, “Nhận biết số liệu không hợp lí”, “Chọn biểu đồ phù hợp” và câu hỏi về cách thu thập thành **“Thu thập, phân loại dữ liệu, chọn biểu đồ”**.', n('NDB03832')],
  ['Dữ liệu', 'Gộp “Lập bảng thống kê” và “Vẽ biểu đồ” thành **“Lập bảng thống kê, vẽ biểu đồ”**.', n('NDB03836')],
  ['Lập phương trình', 'Gộp tìm số, tìm tuổi, hai loại biết tổng thành **“Bài toán cổ điển”**. Giữ riêng các dạng có kiến thức đặc trưng: chuyển động, năng suất, chung riêng, phần trăm và dung dịch, lãi suất, hình học.', n('NDB03868')],
  ['Hàm số', 'Gộp nhận biết hàm số với nhận biết hàm số bậc nhất.', n('NDB03875')],
  ['Hàm số', 'Gộp so sánh hai phương án vào “Tính giá trị trong bài toán hàm số thực tế”.', n('NDB03888')],
  ['Xác suất', 'Gộp ba dạng lẻ thành **“Các bài toán xác suất khác”**.', n('NDB03896')],
  ['ERP', 'Đã ghi bản đồ mới: thêm 4 dạng, đổi tên 11 dạng, sắp lại thứ tự, xoá 8 dạng trống đã nêu ở lượt trước. 139 câu đã gán và 235 đề xuất của máy còn nguyên, chuyển theo dạng mới.', ''],
  ['ERP', 'Sổ phân dạng của 5 chủ đề đã viết lại theo bản đồ mới, kiểm đạt.', ''],
]
const dem = (s) => sach.de.filter((x) => x.sach === s).length, truong = (s) => [...new Set(sach.de.filter((x) => x.sach === s).map((x) => x.ten.normalize('NFC').match(/(?:THCS ?(?:&|và) ?THPT|THCS|THPT chuyên|[Pp]hòng (?:GD&ĐT|Giáo dục và Đào tạo)|UBND) ?(?:(?:Thị trấn|quận|huyện) )?([^,(–:]+?)(?= – Hà Nội| – H|,| \(|$)/)?.[1]?.trim().replace('Bình Khiêm', 'Bỉnh Khiêm')).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'vi'))
const C = new Map(JSON.parse(readFileSync(new URL('../k8-hk2-loc-trung/cau-loc.json', import.meta.url), 'utf8')).map((c) => [c.ma_cau, c])), DS = new Map(sach.de.map((x) => [x.de, x]))
// số câu (mỗi câu đếm một lần trong một chủ đề) theo bộ sách × loại đề
const theo = cay.chu_de.map((c) => ({ ten: c.ten, ...Object.fromEntries([['kg', 'Kết nối', 'de-gk2'], ['kc', 'Kết nối', 'de-ck2'], ['cg', 'Cánh Diều', 'de-gk2'], ['cc', 'Cánh Diều', 'de-ck2']].map(([k, b, l]) => [k, new Set(c.chuyen_de.flatMap((h) => h.nhom).flatMap((x) => x.dang).flatMap((d) => d.cau.map((r) => r.ma)).filter((ma) => C.get(ma).de_thi.some((x) => DS.get(x)?.sach === b && DS.get(x).loai === l))).size])) }))
writeFileSync(new URL('quyet.json', import.meta.url), JSON.stringify({ hoi: HOI, xong: XONG, sach: { kn: dem('Kết nối'), cd: dem('Cánh Diều'), cr: dem('chưa rõ'), truong_kn: truong('Kết nối'), truong_cd: truong('Cánh Diều'), truong_cr: truong('chưa rõ'), theo } }, null, 1))
console.log(truong('Kết nối').join(' · ')); console.log('CD', truong('Cánh Diều').join(' · ')); console.log('?', truong('chưa rõ').join(' · ')); console.log(theo, XONG.map((x) => x[2]))
