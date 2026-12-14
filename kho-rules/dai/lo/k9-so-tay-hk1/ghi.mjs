// GHI "Sổ tay kiến thức học kì 1" (Toán 9) vào DB: 1 tài liệu Chuyên đề + 4 Phần + các MỤC VĂN BẢN (loai_phan 'van_ban', mig 202612021605).
// Nguồn: so-tay-hk1.md. Mặc định CHỈ KIỂM (không ghi). Ghi thật: node kho-rules/dai/lo/k9-so-tay-hk1/ghi.mjs --ghi
// 05/12: thêm Phần 5 (nang-cao-dai.md) · Phần 6 (hinh/.../m9.md) · Phần 7 (hinh/.../m2t.md). Thêm Phần mới vào tài liệu ĐÃ CÓ: --them-phan
//   (chỉ chèn Phần chưa có trong DB; Phần đã có phải KHỚP nội dung nguồn từng mục, lệch ⇒ dừng — sửa nội dung thì dùng --cap-nhat).
// Tự chặn: đoạn thiếu thẻ, ví dụ thiếu "Bài giải:", tài liệu trùng tên đã có (không ghi đè, không ghi lần hai).
// 14/12: logic ghi chuyển sang công cụ chung scripts/so-tay/ghi.mjs (hàm ghiSoTay) — file này chỉ còn CẤU HÌNH của cuốn Toán 9.
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ghiSoTay } from '../../../../scripts/so-tay/ghi.mjs'
import { HINH } from './hinh.mjs'

await ghiSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['so-tay-hk1.md', 'nang-cao-dai.md', '../../../hinh/lo/k9-so-tay-mo-hinh/m9.md', '../../../hinh/lo/k9-so-tay-mo-hinh/m2t.md'],
  ten: 'Sổ tay kiến thức học kì 1', mon: 'Toán', khoi: '9',
  tenPhan: {
    'PHẦN 1. CĂN THỨC': 'Phần 1. Căn thức',
    'PHẦN 2. GIẢI BÀI TOÁN BẰNG CÁCH LẬP PHƯƠNG TRÌNH, HỆ PHƯƠNG TRÌNH': 'Phần 2. Giải bài toán bằng cách lập phương trình, hệ phương trình',
    'PHẦN 3. GIẢI BÀI TOÁN BẰNG CÁCH LẬP BẤT PHƯƠNG TRÌNH': 'Phần 3. Giải bài toán bằng cách lập bất phương trình',
    'PHẦN 4. ĐỘ DÀI CUNG TRÒN. DIỆN TÍCH HÌNH QUẠT, HÌNH VÀNH KHĂN': 'Phần 4. Độ dài cung tròn. Diện tích hình quạt, hình vành khăn',
    'PHẦN 5. ĐẠI SỐ NÂNG CAO — CÁC MÔ HÌNH TOÁN THỰC TẾ': 'Phần 5. Đại số nâng cao — Các mô hình toán thực tế',
    'PHẦN 6. HÌNH HỌC NÂNG CAO — NỬA ĐƯỜNG TRÒN VÀ BA TIẾP TUYẾN': 'Phần 6. Hình học nâng cao — Nửa đường tròn và ba tiếp tuyến',
    'PHẦN 7. HÌNH HỌC NÂNG CAO — HAI TIẾP TUYẾN CẮT NHAU': 'Phần 7. Hình học nâng cao — Hai tiếp tuyến cắt nhau',
  },
  hinh: HINH,
  hienHS: true,
})
