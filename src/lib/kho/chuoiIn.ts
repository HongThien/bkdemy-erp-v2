// THỨ TỰ KHỐI khi IN CHUỖI BÀI Hình–Luyện (Thùy 30/11; luật: spec-ban-do-toan.md §10.3 "thành viên đứng TRƯỚC nút nhóm khi in" + §10.2 cây).
// Hàm THUẦN (không import) để thử bằng node. Trước đây khối xếp theo "số B nhỏ nhất của cả nhánh" ⇒ nhóm bài in B4–B6 (bài đi tiếp)
// TRƯỚC B1–B3 (các thành viên) — sai thứ tự, sai quan hệ. Giờ đi theo CÂY:
//   • nút thường        : in khối của nó (nếu có bài) rồi các nhánh con theo thu_tu, sâu dần (DFS);
//   • nút nhóm_bai      : in TRƯỚC các THÀNH VIÊN (mỗi thành viên một khối "Cách hỏi k"), rồi khối ĐẦU RA của nhóm (giả thiết đầu ra + các bài
//                         đi tiếp), rồi các nhánh con thường — khối đầu ra không có bài của riêng nó thì bỏ (chỉ là chỗ treo nhánh).
// Khối chỉ được in khi trong nó (hoặc cháu) có bài — như cũ.
export type NutIn = { id: string; ma: string; ten: string; vai: string; thu_tu: number | null }
export type KhoiXep = { nut: NutIn; loai: 'goc' | 'nhanh' | 'cach_hoi' | 'dau_ra'; k: number; chaId: string | null }

export function xepKhoiIn(
  nuts: NutIn[], gocId: string, chaCua: (id: string) => string | null, soBaiRieng: (id: string) => number,
): KhoiXep[] {
  const con = (id: string) => nuts.filter((n) => n.id !== gocId && chaCua(n.id) === id)
    .sort((a, b) => (a.thu_tu ?? 0) - (b.thu_tu ?? 0) || a.ma.localeCompare(b.ma))
  const coBai = new Map<string, boolean>()
  const tinh = (id: string): boolean => {
    const c = coBai.get(id); if (c !== undefined) return c
    const r = soBaiRieng(id) > 0 || con(id).some((k) => tinh(k.id))
    coBai.set(id, r); return r
  }
  const ra: KhoiXep[] = []
  const di = (n: NutIn): void => {
    if (!tinh(n.id)) return
    const cons = con(n.id)
    if (n.vai === 'nhom_bai') {
      const tv = cons.filter((c) => c.vai === 'thanh_vien'), khac = cons.filter((c) => c.vai !== 'thanh_vien')
      tv.forEach((m, i) => { if (soBaiRieng(m.id) > 0) ra.push({ nut: m, loai: 'cach_hoi', k: i + 1, chaId: n.id }) })
      if (soBaiRieng(n.id) > 0) ra.push({ nut: n, loai: n.id === gocId ? 'goc' : 'dau_ra', k: 0, chaId: chaCua(n.id) })
      khac.forEach(di)
      return
    }
    if (soBaiRieng(n.id) > 0 || n.id === gocId) ra.push({ nut: n, loai: n.id === gocId ? 'goc' : 'nhanh', k: 0, chaId: chaCua(n.id) })
    cons.forEach(di)
  }
  const goc = nuts.find((n) => n.id === gocId)
  if (goc) di(goc)
  return ra
}
