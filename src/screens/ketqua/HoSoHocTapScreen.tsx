// HỒ SƠ HỌC TẬP — lá riêng (Thùy 02/12): người làm học thuật xem hồ sơ từng em, không cần ghế trưởng khối.
// Lõi dùng chung với tab "Từng học sinh" của Kết quả học tập (HoSoHocSinh); môn lấy theo quyền môn của người đăng nhập.
import { useState } from 'react'
import { HoSoHocSinh } from './KetQuaScreen'
import { layMoHoSo } from '../../lib/hoSoMo'

export default function HoSoHocTapScreen() {
  const [mo] = useState(() => layMoHoSo())   // em được chuyển từ màn khác (nếu có)
  return (
    <section className="min-h-0 min-w-0 flex-1 overflow-auto bg-[#fafafb] p-6">
      <HoSoHocSinh monDau={mo?.mon} hsDau={mo?.hs ?? null} />
    </section>
  )
}
