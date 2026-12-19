// Claude đọc lại câu trống / câu trạm trả về chủ đề khác ⇒ sua-tay.json (gom.mjs đọc đè lên ket_qua.json). thieu = kiểu bài chưa có dạng.
import { writeFileSync } from 'node:fs'
const T = (s) => s.trim().split(/\s+/).map((x) => /^\d{4}$/.test(x) ? 'T108000000' + x : x), ra = {}
const dat = (cd, id, s, ly = 'Claude đọc lại') => T(s).forEach((m) => { ra[m] = { cd, dang_bai_id: id, chac: 'vua', ly_do: ly } })
const thieu = (cd, ten, s) => T(s).forEach((m) => { ra[m] = { cd, dang_bai_id: null, chac: null, ly_do: 'THIẾU DẠNG: ' + ten, thieu: ten } })
dat('NCD00282', 'NDB03895', '4450'); dat('NCD00282', 'NDB03892', '4451 2969 X-GK26-NgocLam-802-5')
dat('NCD00281', 'NDB03861', '4175 4187'); dat('NCD00281', 'NDB03869', '4176'); dat('NCD00281', 'NDB03884', '3563')
thieu('NCD00281', 'Phương trình nhiều mẫu số, thêm bớt rồi đặt nhân tử chung', '3285 3974 3883 3884 3885 3886 4595 X-CK25-PhucDong-802-10 X-CK26-NgoGiaTu-De2-9')
thieu('NCD00281', 'Phương trình chứa dấu giá trị tuyệt đối', '3589 3590 3591 3592')
thieu('NCD00281', 'Điểm thi: câu đúng được cộng, câu sai bị trừ', '3205 4067 3011')
thieu('NCD00281', 'Lãi kép, vay trả góp tính trực tiếp', '3829 3830 3831 4118')
thieu('NCD00280', 'Phương trình chứa ẩn ở mẫu', '3587 3588 T18T000000404 4086 4092 4093 4095 4512 4513 3834 3594 3687')
thieu('NCD00280', 'Phân thức đối, phân thức nghịch đảo', '4124 3986 4125 3000')
thieu('NCD00280', 'Chứng minh đẳng thức có điều kiện', '3487 4152 4332 2992')
thieu('NCD00280', 'Bất đẳng thức với phân thức', '3611 4251')
writeFileSync(new URL('sua-tay.json', import.meta.url), JSON.stringify(ra, null, 1)); console.log(Object.keys(ra).length)
