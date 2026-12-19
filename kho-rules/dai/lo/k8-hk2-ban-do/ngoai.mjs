// 144 câu trạm bước 1 xếp ngoài 5 chủ đề học kì 2: Claude đọc tay từng câu, chia 7 nhóm. → cau-hk1.json
// Nhóm PT_* là phương trình của chương VII nhưng theo luật 07/12 thuộc dạng học kì 1 (theo cách giải).
import { readFileSync, writeFileSync } from 'node:fs'
const U = (f) => new URL(f, import.meta.url), J = (f) => JSON.parse(readFileSync(U(f), 'utf8'))
const tach = (s) => s.trim().split(/\s+/).map((x) => /^\d{4}$/.test(x) ? 'T108000000' + x : x)
export const NHOM = {
  LAP_BT: ['Viết một đại lượng theo ẩn x cho sẵn', tach('3864 3865 4457 5352 5355 3238 3280 3182 5076 5019 2955 X-CK25-NgocLam-802-6 X-CK26-NgoGiaTu-De2-5 X-GK26-MaiDich-De2-4')],
  PT_KT: ['Phương trình phải khai triển hằng đẳng thức hoặc nhân hai ngoặc, về bậc nhất', tach('3869 3870 3766 3767 3333 3334 3335 3577 3578 3586 3822 4605 4609 3284 3186 3252 5021 4084 4009 4491 5050')],
  PT_TICH: ['Phương trình đưa về tích', tach('3353 3356 3357 3358 3359 3360 3361 3362 4487 4488 4489 4490 4492 3579 3580 3581 3582 3583 3715 3203 3145 5051 2982 3882')],
  PT_MAU: ['Phương trình nhiều mẫu số, thêm bớt rồi đặt nhân tử chung', tach('3776 3777 4511 3827 3828 3832 3833 3732 3733 3753')],
  PT_CAO: ['Phương trình bậc cao, đặt ẩn phụ', tach('3593 3844 3754 3755 3756 3757 3688 3613 3177')],
  TOI_UU: ['Bài thực tế tìm giá trị lớn nhất, nhỏ nhất', tach('4707 3615 4615 4120 4121 4178 1255 3259 3215 3254 3266 3294 5081 5115 4048 2960 4062 2951 2999 4414 4415 4708 4709 4616 4122 X-GK26-NghiaTan-De2-4 X-GK26-NghiaTan-De4-4')],
}
const C = new Map(J('goc/lo-01.json').map((c) => [c.ma_cau, c])), da = new Map()
for (const [k, [, ds]] of Object.entries(NHOM)) for (const m of ds) { if (!C.has(m)) throw Error('mã lạ ' + m); if (da.has(m)) throw Error('lặp ' + m); da.set(m, k) }
const ngoai = J('b1-ket_qua.json').filter((r) => ['NCD00153', 'NCD00154', 'NCD00155', 'HINH', 'KHAC'].includes(r.cd))
for (const m of da.keys()) if (!ngoai.some((r) => r.ma_cau === m)) throw Error('không thuộc nhóm ngoài ' + m)
const ra = ngoai.map((r) => ({ ma_cau: r.ma_cau, cd: r.cd, nhom: da.get(r.ma_cau) ?? (r.cd === 'HINH' ? 'HINH' : 'NANG_CAO') }))
writeFileSync(U('cau-hk1.json'), JSON.stringify(ra, null, 0))
console.log(ra.length, Object.entries(Object.groupBy(ra, (r) => r.nhom)).map(([k, v]) => k + ' ' + v.length).join(' · '))
