// Bản đồ Đại 9 HK2 SAU câu trả lời 39 mục của Thùy (19/12): "cùng 1 lĩnh vực thì 1 dạng thôi". Dữ liệu + hàm áp, CHƯA ghi DB.
// Mã tạm (chữ thường) là dạng thêm, chưa có mã NDB. gom-cay.mjs gọi ap() trước khi đếm.
export const T = s => s.trim().split(/\s+/).map(x => /^\d{4}$/.test(x) ? 'T109000000' + x : x)
// dạng thêm: sau = đứng ngay sau dạng nào (cùng nhóm); nhom_moi = mở nhóm mới ngay sau nhóm của dạng đó
export const THEM = [
  { ma: 'bt-khong-doi-xung', sau: 'NDB03695', ten: 'Tính biểu thức không đối xứng của hai nghiệm', muc: 4 },
  { ma: 'hai-nghiem-theo-m', sau: 'NDB03698', ten: 'Tính được hai nghiệm theo $m$ rồi xét từng trường hợp', muc: 21 },
  { ma: 'dk-khac', sau: 'NDB03699', ten: 'Điều kiện khác về hai nghiệm (so với số khác 0, nghiệm nguyên, cạnh tam giác)', muc: 2 },
  { ma: 'm-cuc-tri', sau: 'NDB03700', ten: 'Tìm $m$ để biểu thức của hai nghiệm lớn nhất, nhỏ nhất', muc: 1 },
  { ma: 'pd-dien-tich', sau: 'NDB03679', ten: 'Parabol và đường thẳng: tính diện tích', muc: 3 },
  { ma: 'cd-giua-chung', sau: 'NDB00729', ten: 'Chuyển động: thay đổi giữa chừng (nghỉ, đổi vận tốc)', muc: 19 },
  { ma: 'tim-tong-so', sau: 'NDB03706', ten: 'Biết số liệu của một nhóm, tìm tổng số', muc: 11 },
  { ma: 'xs-bang', sau: 'NDB03708', ten: 'Tính xác suất từ bảng, biểu đồ thống kê', muc: 12 },
  { ma: 'xs-nguoc', sau: 'NDB03709', ten: 'Biết xác suất, tìm số vật', muc: 14 },
  { ma: 'hcn-tron', sau: 'NDB01630', nhom_moi: 'Các bài hình tối ưu khác', ten: 'Hình chữ nhật và hình tròn', muc: '8, 9' },
  { ma: 'duong-ngan', sau: 'hcn-tron', ten: 'Đường đi ngắn nhất, nhanh nhất, rẻ nhất', muc: 5 },
  { ma: 'toi-uu-khac', sau: 'duong-ngan', ten: 'Các bài toán tối ưu khác', muc: 10 },
  { ma: 'cuc-tri-khac', sau: 'NDB01398', ten: 'Các bài toán cực trị, bất đẳng thức nâng cao khác', muc: 17, them: true },
]
// dạng dồn: [dồn vào, mục Thùy trả lời hoặc null nếu Claude gộp thêm theo luật "cùng lĩnh vực một dạng"]
export const GOP = {
  NDB03689: ['NDB03692', 23], NDB04117: ['NDB03678', null], NDB00737: ['NDB00729', null], NDB00735: ['NDB00734', 26], NDB01635: ['NDB00734', 26], NDB04114: ['NDB04113', null],
  NDB01207: ['NDB01203', 24], NDB00512: ['NDB01210', 25],
}
export const TEN = {
  NDB03678: ['Số giao điểm của (P) và (d) theo $m$, gồm chứng minh luôn cắt', null], NDB03692: ['Biết một nghiệm: tìm tham số, nghiệm còn lại, giá trị biểu thức', 23],
  NDB00729: ['Chuyển động cơ bản: cùng chiều, ngược chiều, đi và về', 20], NDB00734: ['Bài toán lãi suất', 26], NDB04113: ['Hình biết diện tích hoặc đường chéo: tìm kích thước', null],
  NDB03709: ['Tính xác suất — từ hai hành động trở lên', 13],
  NDB01203: ['Doanh thu lớn nhất: tăng giá, giảm giá, thêm số lượng', '18, 24'], NDB01204: ['Lợi nhuận lớn nhất', '18, 24'], NDB01211: ['Cắt, gấp tấm bìa, tấm tôn thành hộp, máng: tìm kích thước tối ưu', '6, 32'],
  NDB01212: ['Hình chữ nhật nội tiếp tam giác', '7, 31'], NDB01209: ['Bài toán chu vi - diện tích : Cho tích - Hỏi GTNN của tổng (gồm trang giấy có lề, đất có lối đi)', 22],
  NDB00513: ['Chọn số lượng hai loại hàng khi có nhiều giới hạn', 30], NDB00514: ['Thuê hai loại xe vừa đủ chỗ, số xe nguyên', 30],
  NDB01387: ['Tìm GTLN - GTNN của biểu thức dạng tổng', 37], NDB01388: ['Tìm GTLN - GTNN của biểu thức dạng tích', 37], NDB01389: ['Tìm GTLN - GTNN của biểu thức dạng tổng bình phương', 37],
}
export const TEN_NHOM = { NNB02337: 'Biểu thức của hai nghiệm', NNB01082: 'Bài toán tối ưu lợi nhuận' }
export const BO_SACH = ['NDB03670', 'NDB03676'] // Thùy mục 15 "Bỏ câu này": không đưa vào sách, ERP giữ nguyên
export const CHUYEN_NHOM = { NDB01204: ['NDB01203', 'NDB01207'] } // đứng ngay sau dạng thứ nhất, ở nhóm của dạng thứ hai (NNB01082, giáo trình 9A, 9S đang dùng); NNB01080 trống nên xoá (ghi-db-2.mjs)
export const NHOM_SANG = { NNB02332: 'NCH00716' } // mục 28: Parabol và đường thẳng học sau Viète
// đề thi đổi dạng trọng tâm
const C = [
  ['bt-khong-doi-xung', '2505 3498 3581 3634 3668 3676 3869 3892 3898 4073 4088 4103 4136'], ['hai-nghiem-theo-m', '2472 3747 3753 3830 4035'], ['dk-khac', '4164 3575'], ['pd-dien-tich', '3678'],
  ['NDB03684', '3924'], ['NDB03695', '3928 3965'], ['NDB00729', '3953'], ['cd-giua-chung', '2500 2504 2674 3734 3751 4087 4102 ks18710.3 ks18794.1 2581'],
  ['tim-tong-so', '3589 3614 4045 ks16836.3 ks18862.1 ks19795.1 ks19886.1 ks19954.1'], ['xs-nguoc', '2652 3778 3865 4031'],
  ['duong-ngan', '3620 3625 3742 3879 3930 4051 4137 ks19908.3'], ['NDB01211', '2452 2507 2649 2664 3474 3831 4110 ks18732.3'], ['NDB01212', '2517 3635 3790 ks16515.2 ks16796.3 ks19051.3 ks19103.3'],
  ['hcn-tron', '2643 3524 3535 4279 ks15759.3 2605 ks15795.3 ks16752.3 3899 4218 ks16920.1'], ['NDB01205', 'ks15805.3 ks19870.3'],
  ['toi-uu-khac', 'T1080000001626 4131 ks16355.3 ks18750.3 3692 3754 3943 4158 4246 4293 ks15578.3 ks16627.2 ks16848.3 ks19421.3'],
  ['NDB01204', '2493 3836 4089 ks19910.3 ks19554.3 ks18939.3 ks18794.3 ks15823.3'], ['cuc-tri-khac', '2532 3644 3653 3691 3694 3698 3703 3714 3721 4150 4239'],
]
export const CHUYEN = new Map(C.flatMap(([d, l]) => T(l).map(i => [i, d])))
const GIU_CU = new Set(T('3589 3614 ks16836.3 ks18862.1 ks19795.1 ks19886.1 ks19954.1')) // còn ý đọc bảng, đọc biểu đồ ⇒ ở cả dạng cũ
const XS_BANG = new Set(T('2463 2498 3631 3926 ks16395.1 ks19908.1 3814 3951 3952 ks15729.1 ks16905.3')) // NDB03708 → xs-bang (ks19886.1 bỏ: ý xác suất là số nguyên tố, không lấy từ biểu đồ)
// đề cương: mã M ở dc/brief.md → dạng
const M = { M01: 'bt-khong-doi-xung', M02: 'm-cuc-tri', M03: 'hai-nghiem-theo-m', M04: 'dk-khac', M05: 'dk-khac', M06: 'dk-khac', M07: 'pd-dien-tich', M11: 'cd-giua-chung', M21: 'duong-ngan', M22: 'NDB01211', M23: 'NDB01212', M24: 'hcn-tron', M25: 'hcn-tron', M26: 'NDB01209', M27: 'NDB01203', M28: 'NDB01204', M31: 'tim-tong-so', M32: 'xs-bang', M33: 'NDB03709', M34: 'xs-nguoc' } // M12 bỏ (mục 20), M29 bỏ (mục 29)
const DC_THEM = Object.fromEntries([['cuc-tri-khac', 'dc18.6 dc18.7 dc09.22 dc14.23 dc09.25 dc07.12 dc23.1 dc23.2 dc23.3 dc11.26 dc11.27 dc11.28 dc22.24 dc14.21 dc14.22 dc15.28 dc21.21'], ['toi-uu-khac', 'dc18.11 dc07.14 dc14.20 dc16.16 dc16.19'], ['duong-ngan', 'dc05.4']].flatMap(([d, l]) => l.split(' ').map(i => [i, d])))
const g = d => GOP[d]?.[0] ?? d, duy = a => [...new Set(a)]
export function ap({ B, KQ, them, DC }) {
  let D = B.filter(d => !GOP[d.ndb]).map(d => ({ ...d, dang: TEN[d.ndb]?.[0] ?? d.dang, nhom: TEN_NHOM[d.nnb] ?? d.nhom, cu: TEN[d.ndb] ? d.dang : null, bo: BO_SACH.includes(d.ndb) }))
  const vt = m => { const i = D.findIndex(d => d.ndb === m); if (i < 0) throw Error('không có dạng ' + m); return i }
  for (const [m, [b, k]] of Object.entries(CHUYEN_NHOM)) { const [x] = D.splice(vt(m), 1), i = vt(b), y = B.find(d => d.ndb === k); Object.assign(x, { nch: D[i].nch, chuyen_de: D[i].chuyen_de, nnb: y.nnb, nhom: TEN_NHOM[y.nnb] ?? y.nhom, nhom_mt: y.nhom_mt, nhom_lt: y.nhom_lt }); D.splice(i + 1, 0, x) }
  for (const t of THEM) { const i = vt(t.sau), y = D[i]; D.splice(i + 1, 0, { ...y, ndb: t.ma, dang: t.ten, mo_ta: null, lt: null, vd: null, n_cau: 0, cu: null, bo: false, moi: true, ...(t.nhom_moi ? { nnb: 'nhom-' + t.ma, nhom: t.nhom_moi, nhom_lt: null } : {}) }) }
  for (const [n, c] of Object.entries(NHOM_SANG)) { const a = D.filter(d => d.nnb === n); D = D.filter(d => d.nnb !== n); const i = D.findLastIndex(d => d.nch === c), y = D[i]; D.splice(i + 1, 0, ...a.map(d => ({ ...d, nch: y.nch, chuyen_de: y.chuyen_de }))) }
  const them2 = {}, KQ2 = KQ.map(r => {
    const cu = r.dang_bai_id, moi = CHUYEN.get(r.ma_cau); let a = [moi ?? cu, ...(GIU_CU.has(r.ma_cau) ? [cu] : []), ...(them[r.ma_cau] ?? [])].filter(Boolean).map(g)
    if (XS_BANG.has(r.ma_cau)) { if (!a.includes('NDB03708')) throw Error('xs-bang ' + r.ma_cau); a = a.map(d => d === 'NDB03708' ? 'xs-bang' : d) }
    a = duy(a); if (a.length > 1) them2[r.ma_cau] = a.slice(1)
    return { ...r, dang_bai_id: a[0] ?? null, ...(moi ? { chac: 'vua' } : {}) } })
  const DC2 = DC.map(r => ({ ...r, dang: duy([...r.dang.map(d => d[0] === 'M' ? M[d] : g(d)).filter(Boolean), ...(DC_THEM[r.id] ? [DC_THEM[r.id]] : [])]) }))
  for (const i of [...CHUYEN.keys(), ...XS_BANG]) if (!KQ.some(r => r.ma_cau === i)) throw Error('không có câu ' + i)
  for (const i of Object.keys(DC_THEM)) if (!DC.some(r => r.id === i)) throw Error('không có câu ' + i)
  return { B: D, KQ: KQ2, them: them2, DC: DC2 }
}
