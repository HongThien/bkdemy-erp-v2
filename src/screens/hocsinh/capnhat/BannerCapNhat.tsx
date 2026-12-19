// ============================================================================
// BannerCapNhat — dải NỔI BẬT trên màn chính, dẫn vào bài giới thiệu cập nhật (Thùy 19/12: "nó phải highlight ở màn hình chính").
// Đứng ngay dưới lời chào, trên Chuỗi; hiện suốt tới khi TU_MO (noiDungCapNhat.ts) đổi thành null. Viền sáng nhịp nhẹ SUỐT (bài tự mở một lần nên hầu hết em đã "đọc" — tắt sáng thì không còn nổi bật); chưa đọc ⇒ thêm chữ "Mới".
// Chỉ VẼ: HocSinhApp quyết định hiện hay không và đã đọc chưa.
// ============================================================================
import { HEAD, MAU, NhanHS, THE } from '../skin/KhungHS'
import type { BaiCapNhat } from './noiDungCapNhat'

const CSS = '@keyframes cap-nhat-sang { 0%, 100% { box-shadow: 0 0 10px var(--sk-acc) } 50% { box-shadow: 0 0 26px var(--sk-acc) } } .cap-nhat-sang { animation: cap-nhat-sang 2.4s ease-in-out infinite } @media (prefers-reduced-motion: reduce) { .cap-nhat-sang { animation: none; box-shadow: 0 0 18px var(--sk-acc) } }'

export default function BannerCapNhat({ bai, chuaDoc, onMo }: { bai: BaiCapNhat; chuaDoc: boolean; onMo: () => void }) {
  return (
    <>
      <style>{CSS}</style>
      <button onClick={onMo} aria-label={`${bai.nhan}: ${bai.tieuDe}. Bấm để xem trước`}
        className="cap-nhat-sang flex w-full shrink-0 items-stretch overflow-hidden text-left active:scale-[0.99]"
        style={{ ...THE, clipPath: 'none', border: `2px solid ${MAU.acc}` }}>
        <img src={bai.biaNho} alt="" width={640} height={437} draggable={false} className="w-[42%] shrink-0 select-none object-cover md:w-[34%]" style={{ minHeight: 124 }} />
        <span className="flex min-w-0 flex-1 flex-col items-start justify-center gap-1 px-3.5 py-3 md:gap-1.5 md:px-6 md:py-5">
          <span className="flex flex-wrap gap-1.5"><NhanHS dac>{bai.nhan}</NhanHS>{chuaDoc && <NhanHS>Mới</NhanHS>}</span>
          <span className="text-[19px] font-bold leading-[1.2] [text-wrap:balance] md:text-[30px]" style={{ ...HEAD, color: MAU.ink }}>{bai.tieuDe}</span>
          <span className="text-[14.5px] font-bold leading-snug md:text-[17px]" style={{ color: MAU.acc }}>{chuaDoc ? 'Bấm để xem trước ›' : 'Xem lại bài giới thiệu ›'}</span>
        </span>
      </button>
    </>
  )
}
