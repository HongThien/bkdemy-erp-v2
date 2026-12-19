// Dữ liệu chung của trang đề xuất (nội dung mô hình ở de-xuat-1.mjs, de-xuat-2.mjs).
// Chỉ giữ mã của bài hình thật (từ 3 ý trở lên, ../k8-hk2-loc-trung/bai-that.mjs) nên mọi số "bài" trên trang đều là bài thật.
import { PHAN_1 as P1 } from './de-xuat-1.mjs'
import { PHAN_2 as P2, NGOAI as NG, Y_LE as YL } from './de-xuat-2.mjs'
import { that } from '../k8-hk2-loc-trung/bai-that.mjs'
const loc = (P) => P.map((m) => ({ ...m, bt: m.bt.map((b) => ({ ...b, cau: b.cau.map((c) => ({ ...c, de: c.de.filter(that) })) })) }))
export const PHAN_1 = loc(P1), PHAN_2 = loc(P2)
export const NGOAI = NG.map((n) => ({ ...n, de: n.de.filter(that) })).filter((n) => n.de.length)
export const Y_LE = YL.filter(([i]) => i.split(' ').some(that))
export const HOI = [
  'Mô hình A có 5 bài toán. Em đề xuất giữ A1, A2, A3 và bỏ A4 (trọng tâm, 3 bài), A5 (đường trung bình trong tam giác vuông, 11 bài). A5 có nhiều bài nhưng chủ yếu dùng kiến thức kì 1.',
  'Mô hình G (phân giác trong tam giác thường) chỉ có 2 bài nguồn. Em đề xuất bỏ khỏi sổ tay, để hai bài này trong sách bài tập.',
  'C9 và C10 mỗi bài toán chỉ có một bài nguồn (đều của Archimedes). Em đề xuất chỉ để trong sách bài tập.',
  'Câu nâng cao chỉ có một bài nguồn (số câu ở đầu trang): em đề xuất bỏ khỏi sổ tay, đưa vào sách bài tập. Câu nâng cao có từ hai bài trở lên thì giữ. Riêng C8 và F2 giữ thêm mỗi chỗ một câu nâng cao, để chuỗi đủ ba câu.',
  'Nếu Thùy đồng ý cả bốn điều trên, sổ tay còn 29 bài toán, 152 câu.',
]
