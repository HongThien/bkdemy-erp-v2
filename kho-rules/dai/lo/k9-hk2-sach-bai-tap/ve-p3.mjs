// Biểu đồ của PHẦN 3 (tần số) vẽ bằng code, số liệu đã đối chiếu với ảnh / mô tả trong đề. Khoá = mã câu.
import { cot, duong, quat } from './ve.mjs'
const XANH = '#1f6fa8', CAM = '#e08a2c', MUC = '#33404d', LUOI = '#dfe4ea', f = (x) => +x.toFixed(1), vn = (x) => String(x).replace('.', ',')
const chu = (x, y, t, o = '') => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" ${o}>${t}</text>`
const khung = (h, ten, trong, w = 560) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ten}" style="display:block;width:100%;max-width:${w}px;height:auto;margin:8px auto;background:#fff;border-radius:8px" font-family="'Times New Roman',serif" font-size="16" fill="${MUC}"><rect width="${w}" height="${h}" rx="8" fill="#fff"/>${trong}</svg>`
const T = 40, D = 224, truc = (max, buoc, dv, ngang) => { let s = `<text x="10" y="18" font-size="14" font-style="italic">${dv}</text><text x="548" y="${D + 42}" text-anchor="end" font-size="14" font-style="italic">${ngang}</text>`; for (let v = 0; v <= max; v += buoc) { const y = D - (v / max) * (D - T); s += `<line x1="46" x2="548" y1="${f(y)}" y2="${f(y)}" stroke="${v ? LUOI : MUC}"/><text x="40" y="${f(y + 5)}" text-anchor="end" font-size="14">${v}</text>` } return s }

// cột liền nhau (ghép nhóm), có thể giấu số trên đầu cột (an = chỉ số các cột cần giấu)
const cotAn = ({ ten, dv, ngang, max, buoc, nhan, so, duoi = '', an = [] }) => {
  const b = 440 / nhan.length, x0 = 76
  return khung(D + 52, ten, truc(max, buoc, dv, ngang) + nhan.map((n, i) => { const c = x0 + b * (i + 0.5), h = (so[i] / max) * (D - T); return `<rect x="${f(c - b / 2)}" y="${f(D - h)}" width="${f(b)}" height="${f(h)}" fill="${XANH}" stroke="#fff"/>` + (an.includes(i) ? '' : chu(c, D - h - 5, vn(so[i]) + duoi, 'font-size="14"')) + chu(c, D + 20, n, 'font-size="15"') }).join(''))
}
// cột kép: hai dãy a, b ({ten, so}) cạnh nhau theo từng nhãn
const cotKep = ({ ten, dv, ngang, max, buoc, nhan, a, b }) => {
  const w = 502 / nhan.length, r = Math.min(32, w * 0.3)
  let s = truc(max, buoc, dv, ngang)
  nhan.forEach((n, i) => { const c = 46 + w * (i + 0.5); [[a, -r / 2 - 1, XANH], [b, r / 2 + 1, CAM]].forEach(([x, dx, mau]) => { const h = (x.so[i] / max) * (D - T); s += `<rect x="${f(c + dx - r / 2)}" y="${f(D - h)}" width="${f(r)}" height="${f(h)}" fill="${mau}"/>` + chu(c + dx, D - h - 5, vn(x.so[i]), 'font-size="13"') }); s += chu(c, D + 20, n, 'font-size="15"') })
  s += `<rect x="330" y="6" width="14" height="14" fill="${XANH}"/><text x="350" y="19" font-size="14">${a.ten}</text><rect x="440" y="6" width="14" height="14" fill="${CAM}"/><text x="460" y="19" font-size="14">${b.ten}</text>`
  return khung(D + 52, ten, s)
}
// xếp hai biểu đồ (mỗi cái cao 276) thành một hình
const hop = (...ds) => { const H = 284 * ds.length - 8; return `<svg viewBox="0 0 560 ${H}" role="img" aria-label="Hai biểu đồ" style="display:block;width:100%;max-width:560px;height:auto;margin:8px auto;background:#fff;border-radius:8px" font-family="'Times New Roman',serif" font-size="16" fill="${MUC}">` + ds.map((d, i) => d.replace(/^<svg viewBox="0 0 (\d+) (\d+)"[^>]*>/, `<svg x="0" y="${284 * i}" width="$1" height="$2" viewBox="0 0 $1 $2">`)).join('') + '</svg>' }
const TD = 'Tần số tương đối (%)'
const lop = (a) => a.map(([x, y]) => `[${x};${y})`)

export const VE = {
  // 3.1.3
  '3805': duong({ ten: 'Thu nhập bình quân đầu người mỗi năm của Việt Nam', dv: 'Đô la Mỹ', ngang: 'Năm', max: 3000, buoc: 500, nhan: ['1986', '1991', '2010', '2017', '2018', '2019', '2020'], so: [423, 138, 1318, 2366, 2567, 2715, 2786] }),
  '3918': quat({ ten: 'Khối lượng gạo xuất khẩu năm 2020', phan: [['Gạo trắng', 45.2], ['Gạo thơm', 26.8], ['Gạo khác', 19], ['Gạo nếp', 9]] }),
  '3503': cot({ ten: 'Số tạ đá bán được trong tháng 6', dv: 'Số ngày', ngang: 'Số tạ đá', max: 7, buoc: 1, nhan: [15, 16, 17, 18, 19, 20, 22, 25], so: [3, 3, 4, 5, 4, 3, 6, 2] }),
  '3504': cot({ ten: 'Số tạ đá bán được trong tháng 6', dv: 'Số ngày', ngang: 'Số tạ đá', max: 7, buoc: 1, nhan: [15, 16, 17, 18, 19, 20, 22, 25], so: [3, 3, 4, 5, 4, 3, 6, 2] }),
  'dc10.54': cot({ ten: 'Số từ vựng mới học mỗi ngày', dv: 'Số ngày', ngang: 'Số từ mới', max: 14, buoc: 2, nhan: [5, 6, 7, 8, 9], so: [12, 8, 5, 4, 2] }),
  'dc20.2': cot({ ten: 'Dân số nước ta qua một số năm', dv: 'Triệu người', ngang: 'Năm', max: 80, buoc: 20, nhan: [1921, 1960, 1980, 1990, 1999], so: [16, 30, 54, 66, 76] }),
  '3777': cot({ ten: 'Thời gian tự học của 30 học sinh', dv: 'Số học sinh', ngang: 'Thời gian tự học (giờ)', max: 12, buoc: 2, nhan: [2, 3, 4, 5], so: [5, 11, 6, 8] }),
  '4166': cot({ ten: 'Số sản phẩm bán ra trong 30 ngày', dv: 'Số ngày', ngang: 'Số sản phẩm', max: 12, buoc: 2, nhan: [1, 2, 3, 4, 5], so: [0, 5, 11, 6, 8] }),
  'dc10.19': cot({ ten: 'Cân nặng của 100 sản phẩm', dv: 'Tần số', ngang: 'Khối lượng (gam)', max: 60, buoc: 10, nhan: [480, 490, 495, 500, 520], so: [2, 3, 40, 50, 5] }),
  '3636': cot({ ten: 'Thời gian tiếp xúc với thiết bị điện tử mỗi ngày', dv: 'Số học sinh', ngang: 'Thời gian (giờ)', max: 60, buoc: 10, nhan: ['0,5', '1', '2', '3', '4'], so: [15, 36, 48, 39, 12] }),
  '3851': quat({ ten: 'Phương tiện đi học của học sinh khối 9', phan: [['Xe đạp điện', 40], ['Xe đạp', 35], ['Đi bộ', 15], ['Xe buýt', 10]] }),
  '3844': cotKep({ ten: 'Thời gian luyện tập piano mỗi ngày trong tuần', dv: 'Phút', ngang: 'Ngày', max: 140, buoc: 20, nhan: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'], a: { ten: 'Trang', so: [80, 90, 50, 80, 120, 100, 60] }, b: { ten: 'Huy', so: [70, 80, 70, 70, 100, 90, 50] } }),
  // 3.2.3
  'dc10.2': cotAn({ ten: 'Điểm thi học sinh giỏi môn Toán', dv: 'Tần số', ngang: 'Điểm', max: 20, buoc: 5, nhan: lop([[8, 10], [10, 12], [12, 14], [14, 16], [16, 18], [18, 20]]), so: [3, 5, 15, 18, 8, 1] }),
  'dc10.8': duong({ ten: 'Số người đến tập mỗi ngày', dv: TD, ngang: 'Số người (giá trị đại diện)', max: 40, buoc: 10, nhan: [5, 15, 25, 35, 45], so: [5, 15, 35, 25, 20], duoi: '%' }),
  'dc11.29': cotAn({ ten: 'Số học sinh trong 40 lớp học', dv: 'Tần số', ngang: 'Số học sinh', max: 20, buoc: 5, nhan: lop([[34, 36], [36, 38], [38, 40], [40, 42]]), so: [15, 10, 10, 5] }),
  'dc21.5': cotAn({ ten: 'Thành tích chạy 100 m', dv: 'Tần số (n)', ngang: 'Thời gian (giây)', max: 8, buoc: 2, nhan: lop([[13, 14], [14, 15], [15, 16], [16, 17], [17, 18]]), so: [3, 6, 4, 2, 1] }),
  'dc11.45': cotAn({ ten: 'Tuổi thọ của 200 bóng đèn dây tóc', dv: 'Tần số', ngang: 'Tuổi thọ (nghìn giờ)', max: 120, buoc: 20, nhan: ['[1;1,25)', '[1,25;1,5)', '[1,5;1,75)', '[1,75;2)'], so: [36, 42, 112, 10], an: [2] }),
  '2579': cotAn({ ten: 'Chiều cao của 40 học sinh lớp 9B', dv: 'Tần số (n)', ngang: 'Chiều cao (cm)', max: 20, buoc: 5, nhan: lop([[150, 158], [158, 161], [161, 164], [164, 167]]), so: [5, 8, 18, 9] }),
  'dc11.2': cotAn({ ten: 'Số loài cây trên một tuyến phố', dv: TD, ngang: 'Số loài cây', max: 60, buoc: 10, nhan: lop([[1, 7], [7, 13], [13, 19], [19, 25]]), so: [17.86, 50, 19.64, 12.5], duoi: '%' }),
  '2561': cotAn({ ten: 'Thời gian hoàn thành bài thi', dv: 'Tần số (n)', ngang: 'Thời gian (phút)', max: 12, buoc: 2, nhan: lop([[90, 95], [95, 100], [100, 105], [105, 110], [110, 115], [115, 120]]), so: [3, 5, 6, 7, 9, 10] }),
  '3464': cotAn({ ten: 'Số tiền vay của 80 hộ gia đình', dv: 'Tần số (n)', ngang: 'Số tiền (triệu đồng)', max: 25, buoc: 5, nhan: lop([[40, 50], [50, 60], [60, 70], [70, 80], [80, 90], [90, 100]]), so: [10, 15, 17, 25, 8, 5] }),
  '3730': duong({ ten: 'Thời gian tự học ở nhà của 350 học sinh', dv: TD, ngang: 'Thời gian (giờ), giá trị đại diện', max: 70, buoc: 10, nhan: ['0,5', '1,5', '2,5', '3,5'], so: [12, 66, 14, 8], duoi: '%' }),
  // 3.2.4
  '3589': cotAn({ ten: 'Thời gian dùng điện thoại mỗi ngày', dv: TD, ngang: 'Thời gian (giờ)', max: 40, buoc: 10, nhan: lop([[3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]), so: [10, 20, 33, 25, 12], duoi: '%' }),
  '4045': cot({ ten: 'Cỡ áo đồng phục lớp 8A', dv: TD, ngang: 'Cỡ áo', max: 35, buoc: 5, nhan: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'], so: [5, 15, 30, 25, 15, 10], duoi: '%' }),
  'dc10.26': cotAn({ ten: 'Điểm thi giữa kì môn Tiếng Anh lớp 9A', dv: TD, ngang: 'Điểm', max: 60, buoc: 10, nhan: ['[4;5,5)', '[5,5;7)', '[7;8,5)', '[8,5;10)'], so: [12.5, 12.5, 50, 25], duoi: '%' }),
  'dc10.58': cotAn({ ten: 'Cân nặng của học sinh lớp 9A', dv: TD, ngang: 'Cân nặng (kg)', max: 40, buoc: 10, nhan: lop([[35, 40], [40, 45], [45, 50], [50, 55], [55, 60], [60, 65]]), so: [5, 10, 37.5, 27.5, 15, 5], duoi: '%' }),
  // tổng hợp
  '4111': cotKep({ ten: 'Số học sinh đạt điểm Giỏi môn Toán', dv: 'Số học sinh', ngang: 'Các lần kiểm tra', max: 20, buoc: 5, nhan: ['Lần 1', 'Lần 2', 'Lần 3', 'Lần 4'], a: { ten: 'Lớp 9A', so: [15, 17, 16, 19] }, b: { ten: 'Lớp 9B', so: [18, 14, 16, 15] } }),
  '3837': cot({ ten: 'Số lượng vỏ lon thu gom', dv: 'Chiếc', ngang: 'Lớp', max: 600, buoc: 100, nhan: ['9A', '9B', '9C', '9D'], so: [274, 280, 370, 516] }),
  '3640': cotKep({ ten: 'Số học sinh đăng kí giải bơi', dv: 'Số học sinh', ngang: 'Khối', max: 14, buoc: 2, nhan: ['Khối 6', 'Khối 7', 'Khối 8'], a: { ten: 'Nữ', so: [8, 7, 5] }, b: { ten: 'Nam', so: [12, 10, 8] } }),
  'dc10.55': hop(
    cot({ ten: 'Kết quả kiểm tra môn Toán (biểu đồ cột)', dv: 'Tần số', ngang: 'Điểm', max: 14, buoc: 2, nhan: [6, 7, 8, 9, 10], so: [5, 8, 12, 6, 4] }),
    duong({ ten: 'Kết quả kiểm tra môn Toán (biểu đồ đoạn thẳng)', dv: 'Số học sinh', ngang: 'Điểm', max: 14, buoc: 2, nhan: [6, 7, 8, 9, 10], so: [5, 8, 12, 6, 4] })),
}
export { cotKep, cotAn }
