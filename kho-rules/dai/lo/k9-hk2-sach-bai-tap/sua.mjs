// Sửa chữ của đề sau khi đọc bản in (không đổi số liệu): mã câu → [[chữ cũ, chữ mới]…]. xem.mjs báo lỗi nếu không thấy chữ cũ.
export const SUA = {
  'dc11.1': [['Bản tần số', 'Bảng tần số'], ['lớp 9A, (biết', 'lớp 9A (biết'], ['một đội)', 'một đội).']],
  'dc12.20': [['thống kê sau đây', 'thống kê sau đây:'], ['10 %', '10%']],
  'dc09.1': [['ghi lại bảng sau', 'ghi lại bảng sau:']],
  'dc20.16': [['[79{,}2;84)', '[79{,}2;84]']],
  'dc06.14': [['sao cho cho', 'sao cho']],
  'dc09.5': [['lần lượt -2 và 1', 'lần lượt là $-2$ và $1$']],
  3379: [['đường thẳng và Parabol trong các trường hợp sau', 'đường thẳng và parabol trong các trường hợp sau:']],
  4256: [['112360000', '112\\,360\\,000']], 'dc24.33': [['112.360.000', '112\\,360\\,000']],
  2488: [['$60$ cm $\\times$ $90$ cm', '$60$ cm × $90$ cm']], 4110: [['$1$ m $\\times$ $40$ cm', '$1$ m × $40$ cm']], 4058: [['(tính bằng $m$)', '(tính bằng mét)']],
  3827: [[' Khi đó:', '']],
  4288: [['1,2,3,', '1; 2; 3; ']], 2495: [['1,2,3,', '1; 2; 3; ']],
}
// Câu bỏ ở bước ghép: cùng bảng, cùng biểu đồ với câu bên cạnh
export const BO = ['4068', '3504']
// Câu ghép ý của câu cùng đề đã bỏ
export const GOP = { 3503: (s) => s.replace('Số tạ đá có tần số lớn nhất là bao nhiêu?', 'a) Số tạ đá có tần số lớn nhất là bao nhiêu?\nb) Tính lượng đá trung bình bán được mỗi ngày trong tháng $6$ của xưởng (làm tròn đến hàng phần trăm).') }
// Câu đúng – sai mà đề gốc chỉ ghi bốn khẳng định, không có câu lệnh
export const DUNG_SAI = ['dc10.17', 'dc10.18', '3827']
