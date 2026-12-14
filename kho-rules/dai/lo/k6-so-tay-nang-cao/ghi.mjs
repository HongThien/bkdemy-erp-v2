// GHI "Sổ tay nâng cao Toán 6" vào DB (Thùy 14/12 "Ghi"): 1 tài liệu Chuyên đề + 4 Phần + 16 mục văn bản. Logic ở công cụ chung scripts/so-tay/ghi.mjs.
// Mặc định CHỈ KIỂM. Lần đầu: node kho-rules/dai/lo/k6-so-tay-nang-cao/ghi.mjs --ghi · sửa nội dung mục đã có: --cap-nhat (chạy từ gốc repo).
// Tên khác "Sổ tay nâng cao 6" (tài liệu so_tay — sổ tay BÀI TẬP 30 câu tuyển từ kho, thứ khác hẳn) để hai tài liệu không lẫn nhau.
// Tạo 14/12 với hienHS: false; Thùy bảo "Bật luôn" cùng ngày ⇒ đã bật trên DB (cau_hinh.hienHS = true). Cờ dưới đây chỉ dùng lúc TẠO tài liệu.
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ghiSoTay } from '../../../../scripts/so-tay/ghi.mjs'

await ghiSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['so-tay-nang-cao-6.md'],
  ten: 'Sổ tay nâng cao Toán 6', mon: 'Toán', khoi: '6',
  tenPhan: {
    'PHẦN 1. ƯỚC CHUNG LỚN NHẤT. BỘI CHUNG NHỎ NHẤT': 'Phần 1. Ước chung lớn nhất. Bội chung nhỏ nhất',
    'PHẦN 2. CHIA HẾT. SỐ CHÍNH PHƯƠNG': 'Phần 2. Chia hết. Số chính phương',
    'PHẦN 3. SỐ NGUYÊN TỐ': 'Phần 3. Số nguyên tố',
    'PHẦN 4. TÌM SỐ TỰ NHIÊN, SỐ NGUYÊN THOẢ MÃN ĐẲNG THỨC': 'Phần 4. Tìm số tự nhiên, số nguyên thoả mãn đẳng thức',
  },
  hienHS: true,
})
