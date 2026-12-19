// Chỉ đếm BÀI HÌNH THẬT (Thùy 19/12): bài tự luận có từ 3 ý trở lên. Bài 1 ý, 2 ý và câu trắc nghiệm không được dùng làm căn cứ chọn mô hình / câu.
// Nhóm trùng: một bản có từ 3 ý là cả nhóm được đếm (bản kia chỉ bớt ý). Số ý lấy theo mảng `y` của bai.json.
import { readFileSync } from 'node:fs'
import { dai, CU } from './ket-qua.mjs'
export const BAI = JSON.parse(readFileSync(new URL('../k8-hk2-nguon/bai.json', import.meta.url), 'utf8')).filter((b) => !CU.includes(b.id))
const Y = { 'q03-5': 4 } // đề in ý 1 và ý 2 gồm a, b, c; khi chép đã gộp
export const soY = (b) => Y[b.id] ?? b.y.length
const TIM_X = ['q07-1', 'd13-1', 'd16-1'] // "tìm x trong các hình sau": ba, bốn hình rời, không phải một bài nhiều ý
const DU = new Set(BAI.filter((b) => soY(b) >= 3 && !TIM_X.includes(b.id)).map((b) => dai(b.id)))
export const that = (id) => DU.has(dai(id))
export const soBaiThat = (ds) => new Set(ds.filter(that).map(dai)).size
