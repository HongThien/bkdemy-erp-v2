// Đề của mọi bài trong sách bài tập Hình 8 HK2 (bản đã duyệt, đã sửa chỗ in sai).
import { NHOM } from '../k8-hk2-sach-bai-tap/cong-cu.mjs'
for (const f of ['a-b', 'c', 'd-e', 'f-i']) await import(`../k8-hk2-sach-bai-tap/${f}.mjs`)
export const SACH = {}
for (const g of NHOM) for (const b of g.bai) SACH[b.id] = { id: b.id, nhom: g.id, dan: b.gt.trim().replace(/\.\.(?=\s|$)/g, '.').replace(/([^.!?:])$/, '$1.'), y: b.y.map((y) => y.chu.trim().replace(/([^.!?:])$/, '$1.')), nhan: b.y.map((y) => (y.nhan.join(', ') || '-') + (y.sao ? ' (nâng cao)' : '')), P0: b.P, rieng0: b.rieng }
