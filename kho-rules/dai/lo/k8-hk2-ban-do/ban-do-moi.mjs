// Bản đồ Đại 8 HK2 SAU khi Thùy duyệt 23 mục (19/12). Chỉ là dữ liệu + hàm áp, chưa ghi DB. Đã ghi ERP 19/12 (ghi-db.mjs), mã thật ở ma-moi.json.
const T = (s) => s.trim().split(/\s+/).map((x) => /^\d{4}$/.test(x) ? 'T108000000' + x : x)
// dạng thêm: sau = đứng ngay sau dạng nào
export const THEM = [
  { dang: 'NDB04407', ma_tram: 'PT_NHAN_TU', sau: 'NDB03858', ten: 'Phương trình bậc nhất dạng phân thức – đặt nhân tử chung' },
  { dang: 'NDB04408', ma_tram: 'PT_AN_MAU', sau: 'NDB04407', ten: 'Phương trình chứa ẩn ở mẫu' },
  { dang: 'NDB04409', ma_tram: 'TIM_M_GIAO', sau: 'NDB03884', ten: 'Tìm m để đường thẳng cắt trục hoặc đường khác tại điểm cho trước' },
  { dang: 'NDB04410', ma_tram: 'NANG_CAO', sau: 'NDB03853', ten: 'Các bài toán nâng cao khác' },
]
export const GOP = { NDB03838: 'NDB03842', NDB03841: 'NDB03842', NDB03913: 'NDB03912',
  // lượt 3 (Thùy 19/12 tối): dạng chung chung, quá dễ, quá ít câu ⇒ gộp; chỉ để riêng dạng có kiến thức đặc trưng
  NDB03866: 'NDB03868', NDB03871: 'NDB03868', NDB03872: 'NDB03875', NDB03889: 'NDB03888', NDB03897: 'NDB03896', NDB03898: 'NDB03896',
  NDB03833: 'NDB03832', NDB03834: 'NDB03832', NDB03837: 'NDB03836' }
export const TEN = {
  NDB03912: 'Diện tích, thể tích hình khối thực tế', NDB03865: 'Toán công việc chung, riêng', NDB03862: 'Toán chuyển động: cùng chiều, ngược chiều',
  NDB03868: 'Bài toán cổ điển', NDB03867: 'Toán phần trăm, tăng giảm, dung dịch', NDB03875: 'Nhận biết hàm số, hàm số bậc nhất', NDB03896: 'Các bài toán xác suất khác',
  NDB03832: 'Thu thập, phân loại dữ liệu, chọn biểu đồ', NDB03836: 'Lập bảng thống kê, vẽ biểu đồ', NDB03892: 'Xác suất: thẻ, số được chọn ngẫu nhiên', NDB03895: 'Xác suất: chọn một vật, một người theo loại (màu, nam nữ)',
}
// NDB01370 ở chủ đề Đơn thức – đa thức (HK1): bản đồ giữ nguyên chỗ, sách HK2 học ngay đầu nhóm lập phương trình
export const THAM_CHIEU = { dang: 'NDB01370', ten: 'Lập biểu thức đại số', nhom: 'NNB02374' }
export const DAU_NHOM = { NNB02370: ['NDB03842'], NNB02375: ['NDB03875'] }
export const THU_TU = { NNB02374: ['NDB01370', 'NDB03868', 'NDB03870', 'NDB03867', 'NDB03869', 'NDB03864', 'NDB03865', 'NDB03861', 'NDB03862', 'NDB03863'] }
// câu MỘT ý đổi dạng theo câu trả lời của Thùy
export const CHUYEN = Object.fromEntries([
  ['NDB03842', '4124 3986 4125 3000'], ['NDB03868', '3205 4067 3011 3788 3339 3843 5080 3678'], ['NDB03867', '3406 3416 4445 3675 3676 X-TM13541-1 3475 3407'],
  ['NDB04408', '3587 3588 T18T000000404 4086 4092 4093 4095 4512 4513 3834 3594 3687'], ['NDB03869', '3829 3830 3831 4118'], ['NDB03864', '4443'],
  ['NDB01370', '3268 4452'], ['NDB04410', '3856 3611 4251 3487 4152 4332 2992 4575 3002'], ['NDB03852', '4249'], ['NDB03896', '2931'], ['NDB03890', '4040'], ['NDB03832', '2928 X-GK25-PhucLoi-De2-7 3848 4382 4069 5109 2922 2923'],
  ['NDB03885', '4334'], ['NDB03883', '3600'], ['NDB04409', '3448 3541 3392 3393 3450 3457 3458 4508 3596 3274 5112 2942'],
  ['NDB03912', 'HHC025238 T1080000003811 T1080000003930 T1080000003206 T1080000003810 T1080000003424 T1080000003293'],
].flatMap(([d, l]) => T(l).map((m) => [m, d])))
export const BO_QUA = T('3589 3590 3591 3592') // phương trình có dấu giá trị tuyệt đối: Thùy "bỏ qua"
