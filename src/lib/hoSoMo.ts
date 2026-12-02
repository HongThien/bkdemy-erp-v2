// Chuyển em từ màn khác (Dashboard học tập / Danh sách bổ trợ trong Phòng trưởng khối) sang lá "Hồ sơ học tập" (Thùy 02/12).
// Chỉ là lời nhắn một lần: màn Hồ sơ đọc rồi xoá. KHÔNG phải dữ liệu nghiệp vụ.
let cho: { hs: string; mon: string } | null = null
export const guiMoHoSo = (hs: string, mon: string) => { cho = { hs, mon } }
export const layMoHoSo = () => { const x = cho; cho = null; return x }
