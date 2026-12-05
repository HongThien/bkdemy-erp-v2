// Parser cho spec-format-noidung.md — tách 1 chuỗi lý thuyết PHẲNG (noi_dung: text, gõ tay trong
// LyThuyetModal, src/screens/kho/BanDo.tsx) thành các KHỐI theo kí hiệu đầu dòng kiểu admonition
// (MkDocs/Docusaurus). KHÔNG phân biệt môn — dùng chung cho cả 4 bảng lý thuyết (Đại/HGT/KHTN/Hình),
// đúng luật đối xứng §1.6 CLAUDE.md. Dùng ở 2 nơi: preview trong LyThuyetModal (screens/kho/ui.tsx) và
// render PDF (LyThuyetBody, screens/tailieu/PrintView.tsx).

export type LyThuyetBlockLoai = 'text' | 'dinh_ly' | 'dinh_nghia' | 'tinh_chat' | 'chu_y' | 'phuong_phap' | 'vi_du' | 'nhan_xet' | 'bai_tap' | 'nhan_giai'
export type LyThuyetBlock = { loai: LyThuyetBlockLoai; tieuDe: string; noiDung: string }

// Kí hiệu đứng đầu dòng đầu tiên của 1 đoạn (đoạn = tách bởi dòng trống, đúng quy ước ngắt đoạn lý
// thuyết đã có sẵn — không đổi thói quen soạn). Phần còn lại trên CÙNG dòng kí hiệu = tiêu đề (tuỳ chọn).
// Hỗ trợ cả bản không dấu (##DL/##DN) phòng khi gõ nhanh/thiết bị không gõ được "Đ" ngay.
const MARKER_LOAI: [string, LyThuyetBlockLoai][] = [
  ['##ĐL', 'dinh_ly'], ['##DL', 'dinh_ly'],
  ['##ĐN', 'dinh_nghia'], ['##DN', 'dinh_nghia'],
  ['##TC', 'tinh_chat'],
  ['##CY', 'chu_y'],
  ['##PP', 'phuong_phap'],
  ['##VD', 'vi_du'],
  ['##NX', 'nhan_xet'],
  ['##BT', 'bai_tap'],
]

// Nhãn ĐÃ CÓ SẴN trong chính văn bản gốc (kiểu "Ví dụ 1.", "Định lý 2:"...) — quy ước viết sách rất phổ
// biến, AI OCR hay giữ nguyên khi bóc. Nếu marker KHÔNG có tiêu đề riêng (đầu dòng chỉ có ##VD trần),
// tự bóc nhãn này ra làm tiêu đề khung + xoá khỏi thân để KHÔNG hiện lặp 2 lần (1 lần ở khung, 1 lần
// trong đề) — xem BanDo.tsx report 26/09 ("Ví dụ" hiện cả ở tag lẫn trong đề).
const LEADING_LABEL_RE: Partial<Record<LyThuyetBlockLoai, RegExp>> = {
  vi_du: /^(Ví dụ\s*\d*)\s*[.:]?\s*/i,
  dinh_ly: /^(Định lý\s*\d*)\s*[.:—-]?\s*/i,
  dinh_nghia: /^(Định nghĩa\s*\d*)\s*[.:—-]?\s*/i,
  tinh_chat: /^(Tính chất\s*\d*)\s*[.:—-]?\s*/i,
  chu_y: /^(Chú ý|Lưu ý)\s*[.:]?\s*/i,
  nhan_xet: /^(Nhận xét)\s*[.:]?\s*/i,
  bai_tap: /^(Câu|Bài(?:\s*tập)?)\s*\d*\s*[.:]?\s*/i,
}

// Nhãn lời giải CHUẨN HOÁ (CEO chốt 26/09): mọi "Giải"/"Lời giải"/"Bài giải" đều HIỆN là "Bài giải:",
// căn giữa + gạch chân. Dòng đứng RIÊNG trong đoạn thường (lý thuyết cũ chưa gắn kí hiệu) tách thành khối
// 'nhan_giai' — nhờ vậy áp cho cả kho, không chỉ trong ##VD.
export const NHAN_BAI_GIAI = 'Bài giải:'
const NHAN_GIAI_DONG_RE = /^[ \t]*(\*\*)?[ \t]*(Lời giải|Bài giải|Giải)[ \t]*[:.]?[ \t]*(\*\*)?[ \t\r]*$/

function tachNhanGiai(doan: string): LyThuyetBlock[] {
  const out: LyThuyetBlock[] = []
  let buf: string[] = []
  const xa = () => { const t = buf.join('\n').trim(); if (t) out.push({ loai: 'text', tieuDe: '', noiDung: t }); buf = [] }
  for (const dong of doan.split('\n')) {
    if (NHAN_GIAI_DONG_RE.test(dong)) { xa(); out.push({ loai: 'nhan_giai', tieuDe: NHAN_BAI_GIAI, noiDung: '' }) }
    else buf.push(dong)
  }
  xa()
  return out
}

// Tuỳ chọn cho SỔ TAY (mục văn bản của Chuyên đề — Thùy 05/12): khung ##VD gọi là "Câu" thay "Ví dụ", và số ĐẾM NỐI TIẾP cả tài liệu
// (viDuTruoc = số khung ##VD của các mục đứng trước). Không truyền ⇒ như cũ: "Ví dụ N", đếm lại từ 1 trong mỗi đoạn lý thuyết.
export type TuyChonViDu = { nhanViDu?: string; viDuTruoc?: number }
/** Số khung ##VD trong một đoạn văn bản theo thẻ (để đánh số nối tiếp ở mục sau). Chỉ đếm để HIỂN THỊ số thứ tự. */
export const demViDu = (text: string | null | undefined): number => parseLyThuyetBlocks(text ?? '').filter((b) => b.loai === 'vi_du').length
export function parseLyThuyetBlocks(text: string, tuyChon: TuyChonViDu = {}): LyThuyetBlock[] {
  const doans = (text || '').split(/\n[ \t]*\n/).map((d) => d.trim()).filter(Boolean)
  const nhanViDu = tuyChon.nhanViDu ?? 'Ví dụ'
  let soViDu = tuyChon.viDuTruoc ?? 0
  let soBaiTap = 0
  return doans.flatMap((doan): LyThuyetBlock | LyThuyetBlock[] => {
    const lines = doan.split('\n')
    const dongDau = lines[0].trim()
    const found = MARKER_LOAI.find(([ky]) => dongDau.toUpperCase().startsWith(ky.toUpperCase()))
    if (!found) return tachNhanGiai(doan)
    const [ky, loai] = found
    let tieuDe = dongDau.slice(ky.length).trim()
    let than = lines.slice(1).join('\n').trim()
    // ##VD CHUẨN HOÁ (CEO chốt 26/09): tag LUÔN "Ví dụ N" đánh số theo thứ tự xuất hiện — bỏ hẳn
    // tiêu đề gốc (nếu người soạn/Gemini có ghi), không bao giờ để trần "Ví dụ" (thiếu số) hay dính
    // dấu chấm. Vẫn cắt nhãn "Ví dụ ..." khỏi ĐẦU THÂN nếu có, tránh lặp chữ trong đề.
    if (loai === 'vi_du') {
      soViDu++
      const reVd = LEADING_LABEL_RE.vi_du!
      const m = than.match(reVd)
      if (m) than = than.slice(m[0].length).trim()
      return { loai, tieuDe: `${nhanViDu} ${soViDu}`, noiDung: than }
    }
    // ##BT CHUẨN HOÁ y hệt ##VD (CEO chốt 26/09): tag LUÔN "Câu N" đánh số riêng (KHÁC bộ đếm Ví dụ) —
    // bài tập là đề để HS TỰ GIẢI (khác Ví dụ có lời giải), nên gộp nhóm dưới 1 tiêu đề "Bài tập tự
    // luyện" khi render (xem groupLyThuyetBlocks) thay vì đóng khung màu riêng từng câu.
    if (loai === 'bai_tap') {
      soBaiTap++
      const reBt = LEADING_LABEL_RE.bai_tap!
      const m = than.match(reBt)
      if (m) than = than.slice(m[0].length).trim()
      return { loai, tieuDe: `Câu ${soBaiTap}`, noiDung: than }
    }
    if (!tieuDe) {
      const re = LEADING_LABEL_RE[loai]
      const m = re ? than.match(re) : null
      if (m) { tieuDe = (m[1] ?? m[0]).trim(); than = than.slice(m[0].length).trim() }
    }
    return { loai, tieuDe, noiDung: than }
  })
}

// Nhóm các khối "bai_tap" LIÊN TIẾP dưới 1 tiêu đề "Bài tập tự luyện" dùng chung (CEO chốt 26/09 —
// khác Ví dụ, bài tập không đóng khung màu riêng từng câu mà gộp thành 1 mục). Dùng ở CẢ 3 nơi render
// (LyThuyetBlocksPreview, LyThuyetBody/PrintView.tsx, HinhPrintView.tsx) — viết 1 lần, gọi lại, tránh
// lặp logic rải rác 3 chỗ (bài học 26/09: sửa 1 chỗ tưởng xong, quên các chỗ khác).
export function laDauNhomBaiTap(blocks: LyThuyetBlock[], i: number): boolean {
  return blocks[i].loai === 'bai_tap' && (i === 0 || blocks[i - 1].loai !== 'bai_tap')
}

// ##PP riêng 1 quy tắc (spec §1): mỗi DÒNG không trống trong thân khối = 1 bước — tự đánh số + nối
// timeline khi render, không cần gõ số ①②③ tay. Nhãn "Bước N:" / "**Bước N:**" / gạch đầu dòng "- " ở đầu
// dòng (tài liệu gốc hay có sẵn) bị BỎ khi hiện — vòng tròn số đã đánh rồi, giữ thì thành "① Bước 1: …".
const BUOC_DAU_RE = /^(\*\*)?[ \t]*Bước[ \t]*\d+[ \t]*[:.]?[ \t]*(\*\*)?[ \t]*|^[-–][ \t]+/i
export function splitPhuongPhapBuoc(noiDung: string): string[] {
  return noiDung.split('\n').map((l) => l.trim().replace(BUOC_DAU_RE, '').trim()).filter(Boolean)
}

// ##VD riêng 1 quy tắc (CEO chốt 26/09): CHỈ đề bài nằm trong khung, "Lời giải" đứng NGOÀI khung (plain).
// Tách tại dòng bắt đầu bằng "Lời giải"/"Bài giải"/"Giải" + dấu . hoặc : ngay sau (tránh khớp nhầm câu
// văn kiểu "Giải phương trình..." — vốn không có dấu câu ngay sau "Giải").
const LOI_GIAI_RE = /^[ \t]*(\*\*)?[ \t]*(Lời giải|Bài giải|Giải)[ \t]*([.:]|(\*\*)?[ \t\r]*$)/im
export function splitViDu(noiDung: string): { de: string; loiGiai: string } {
  const m = LOI_GIAI_RE.exec(noiDung)
  if (!m) return { de: noiDung, loiGiai: '' }
  return { de: noiDung.slice(0, m.index).trim(), loiGiai: noiDung.slice(m.index).trim() }
}

// Tách nhãn ("Lời giải"/"Bài giải"/"Giải", kể cả bọc **đậm**) ra khỏi lời giải — nhãn HIỆN chuẩn hoá
// "Bài giải:" căn giữa + gạch chân (CEO chốt 26/09), thân render thường bên dưới. Cắt đúng phần nhãn
// (không cắt cả dòng) để ca "Lời giải. Ta có…" cùng dòng không bị nuốt nội dung vào nhãn.
const NHAN_GIAI_DAU_RE = /^[ \t]*(\*\*)?[ \t]*(Lời giải|Bài giải|Giải)[ \t]*[:.]?[ \t]*(\*\*)?[ \t]*/
export function splitLoiGiaiLabel(loiGiai: string): { nhan: string; than: string } {
  const m = loiGiai.match(NHAN_GIAI_DAU_RE)
  if (!m) return { nhan: '', than: loiGiai }
  return { nhan: NHAN_BAI_GIAI, than: loiGiai.slice(m[0].length).trim() }
}
