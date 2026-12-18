// GỘP PHẦN TỰ LUẬN KHI HIỂN THỊ (Thùy 18/12: "Tự luận câu 1", "Tự luận câu 2"… → một phần).
// Gốc: đợt nhập đề 02–03/11 ghi mỗi câu tự luận thành một `tai_lieu_phan` riêng (để mang điểm từng câu trong tiêu đề) ⇒ ~150 đề
// hiện vụn ra nhiều phần. Ở đây CHỈ gộp lúc hiển thị (màn đề · bản in · app) — dữ liệu và tiêu đề gốc giữ nguyên trong DB.
// Gộp khi các phần LIỀN NHAU, cùng gốc tiêu đề, và phần đuôi sau chữ "Tự luận" chỉ là số câu / bài / điểm. Đuôi có nội dung thật
// ("Dạng 1. Tìm x", "A. Số học") hoặc gốc khác nhau ("Đề 1 — Tự luận" / "Đề 2 — Tự luận") ⇒ giữ riêng.

const DUOI_CHI_SO = /^(?:các|mỗi|một|câu|bài|ý|điểm|đến|và|đ|[\d\s.,;:()\-–—/·])*$/iu

/** Tiêu đề chung của phần tự luận (bỏ đuôi "- Câu 1 (0,5 điểm)"), null nếu không phải phần tự luận gộp được. */
function tenChung(tieuDe: string | null | undefined): string | null {
  const m = (tieuDe ?? '').normalize('NFC').trim().match(/^(.*?tự luận)(.*)$/iu)
  return m && DUOI_CHI_SO.test(m[2]) ? m[1].trim() : null
}
const khoa = (ten: string) => ten.replace(/^phần \d+:\s*/iu, '').toLowerCase()
/** "Phần 5: …" → 5. Hai phần đứng cạnh nhau mà số nhảy cóc (đề cương: Phần 32 rồi Phần 41) là hai chương khác nhau ⇒ không gộp. */
const soPhan = (t: string | null) => { const m = (t ?? '').normalize('NFC').match(/^phần (\d+):/iu); return m ? +m[1] : null }
const lienNhau = (a: number | null, b: number | null) => a == null || b == null || b === a + 1

export type NhomPhan<T> = { dau: T; cac: T[]; tieuDe: string }

/** Gom các phần liền nhau cùng là "Tự luận". Phần đứng một mình giữ nguyên tiêu đề gốc. */
export function nhomPhanTuLuan<T extends { tieu_de: string | null; loai_phan?: string; ref_ma?: string | null }>(phans: T[]): NhomPhan<T>[] {
  const out: (NhomPhan<T> & { k: string | null })[] = []
  for (const p of phans) {
    const ten = p.ref_ma ? null : tenChung(p.tieu_de)
    const k = ten && `${p.loai_phan ?? ''}|${khoa(ten)}`
    const cuoi = out[out.length - 1]
    if (k && cuoi?.k === k && lienNhau(soPhan(cuoi.cac[cuoi.cac.length - 1].tieu_de), soPhan(p.tieu_de))) { cuoi.cac.push(p); cuoi.tieuDe = tenChung(cuoi.dau.tieu_de)! }
    else out.push({ dau: p, cac: [p], tieuDe: p.tieu_de ?? '', k })
  }
  return out
}

/** Bản cho màn in: mỗi nhóm thành một phần (id của phần đầu), câu nối theo đúng thứ tự. */
export function gopPhanTuLuan<T extends { tieu_de: string | null; loai_phan?: string; ref_ma?: string | null; caus: unknown[]; maCaus?: string[] }>(phans: T[]): T[] {
  return nhomPhanTuLuan(phans).map((n) => n.cac.length === 1 ? n.dau : {
    ...n.dau, tieu_de: n.tieuDe, caus: n.cac.flatMap((p) => p.caus), ...(n.dau.maCaus ? { maCaus: n.cac.flatMap((p) => p.maCaus ?? []) } : {}),
  })
}

/** Bản cho bài trên app (câu chỉ mang tên phần): tên phần gốc → tên hiển thị. */
export function tenPhanHienThi(phans: (string | null | undefined)[]): Map<string, string> {
  const ds = [...new Set(phans.filter((p): p is string => !!p))].map((tieu_de) => ({ tieu_de }))
  return new Map(nhomPhanTuLuan(ds).flatMap((n) => n.cac.map((p) => [p.tieu_de, n.tieuDe] as [string, string])))
}
