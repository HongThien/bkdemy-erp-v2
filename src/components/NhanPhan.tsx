// Nhãn PHẦN của một hoạt động / case bổ trợ (19/12, spec-hinh §A7b: bổ trợ Đại và bổ trợ Hình luôn riêng).
// Mặc định chỉ hiện nhãn "Hình" (môn không có Hình thì không có gì để phân biệt); `du` = hiện cả "Đại".
export default function NhanPhan({ phan, du = false }: { phan?: 'chung' | 'hinh' | null; du?: boolean }) {
  if (!phan || (phan === 'chung' && !du)) return null
  return (
    <span className={`shrink-0 whitespace-nowrap rounded px-1.5 py-px text-[11px] font-semibold ${phan === 'hinh' ? 'bg-teal-50 text-teal-700 ring-1 ring-teal-200' : 'bg-sky-50 text-sky-700 ring-1 ring-sky-200'}`}>{phan === 'hinh' ? 'Hình' : 'Đại'}</span>
  )
}
