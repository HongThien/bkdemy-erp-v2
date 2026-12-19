// Hình vẽ cho PHẦN 4 (xác suất): ba biểu đồ cột kép. Dùng lại hàm vẽ ở ve-p3.mjs.
import { cotKep } from './ve-p3.mjs'

export const VE = {
  'dc10.65': cotKep({ ten: 'Số học sinh tham gia câu lạc bộ cờ vua', dv: 'Tần số', ngang: 'Lớp', max: 10, buoc: 2, nhan: ['Lớp 6', 'Lớp 7', 'Lớp 8', 'Lớp 9'], a: { ten: 'Nam', so: [3, 8, 6, 9] }, b: { ten: 'Nữ', so: [4, 5, 4, 7] } }),
  'dc17.3': cotKep({ ten: 'Số học sinh tham gia giải thi đấu thể thao', dv: 'Số học sinh', ngang: 'Khối', max: 10, buoc: 2, nhan: ['Khối 6', 'Khối 7', 'Khối 8', 'Khối 9'], a: { ten: 'Nam', so: [7, 9, 9, 9] }, b: { ten: 'Nữ', so: [9, 7, 8, 8] } }),
  'dc05.1': cotKep({ ten: 'Nhiệt độ cao nhất, thấp nhất các ngày trong tuần', dv: 'Nhiệt độ (°C)', ngang: 'Ngày', max: 40, buoc: 10, nhan: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'], a: { ten: 'Cao nhất', so: [36, 35, 36, 35, 37, 36, 34] }, b: { ten: 'Thấp nhất', so: [26, 24, 27, 25, 25, 22, 23] } })
}
