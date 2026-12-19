// Xếp bài cho SÁCH BÀI TẬP theo 30 dạng bài hình (dữ liệu, chưa dựng trang). sach-xem.mjs dựng sách, xem.mjs lấy số bài cho khung "Bài tập áp dụng" của sổ tay.
// Một bài của sách = một bài thi + các ý thuộc dạng đó (dich); ý đứng trước in xám, được dùng kết quả (spec-hinh §A5: ý trúng nhãn sáng, ý khác mờ). Không chép bài: lời lấy từ bản đã ghi kho.
import { readFileSync } from 'node:fs'
import { SACH } from '../k8-hk2-giai/sach.mjs'
import { GIAI, BAI_GOC } from '../k8-hk2-giai/de-kho.mjs'
import { BAI } from '../k8-hk2-giai/bai.mjs'
import { dep } from '../k8-hk2-giai/dep.mjs'
import { NHOM } from '../k8-hk2-sach-bai-tap/cong-cu.mjs'
import '../k8-hk2-sach-bai-tap/thu.mjs'
import { DANG } from './dang.mjs'
import { XEP } from './xep.mjs'
export const CHU = 'abcdefgh', IDS = Object.keys(SACH)
export const MAU = [...readFileSync(new URL('noi-dung.md', import.meta.url), 'utf8').matchAll(/^@câu (\S+)$/gm)].map((m) => m[1])
// Ý hỏi lại y nguyên một ý khác (cùng giả thiết, cùng kết luận, chỉ khác tên đỉnh): in một lần. Ghi sau dấu hai chấm: giống ý nào.
export const LAP = Object.fromEntries(`25a:24a 27a:24a 32a:24a 35a:24a 38a:24a 39a:24a 42b:24a 44a:24a 46a:24a 47a:24a 50a:24a 51a:24a 52a:24a 53a:24a 58a:24a 59a:24a 74a:24a 66a:40a 87a:86a 88a:86a 89a:86a 91a:86a 100a:86a 118a:116a 120a:116a 122a:116a 124a:123a 133b:132a
23a:64a 34a:64a 77a:64a 27b:32c 38b:32c 46b:32c 72b:48a 26a:28a 32b:28a 29a:26b 30a:26b 109a:108a 110a:108a 113a:108a 31a:23b 41a:23b 45a:23b 54a:23b 72c:23b 44b:24b 50b:24b 66b:24b 30b:29b 109b:107b 113b:107b 80d:96b 84a:96b 100b:96b 90a:80e
88b:80b 102b:80b 80c:82b 96a:95a 53b:52b 123b:124b 32d:27c 72d:68c 28c:33b 85a:80f 100c:101b 133c:132c 112b:111c 123c:124c 130c:129b 130d:129c 85c:84c 73a:68a`.split(/\s+/).map((x) => x.split(':')))
const goc = new Map(BAI_GOC.map((b) => [b.id, b])), giai = new Map(GIAI.map((g) => [g.id + '.' + g.y, g.chu.length])), SBT = new Map(NHOM.flatMap((n) => n.bai).map((b) => [b.id, b]))
export const loiXep = []
for (const [a, b] of Object.entries(LAP)) { for (const k of [a, b]) if (!SACH[IDS[parseInt(k) - 1]]?.y[CHU.indexOf(k.at(-1))]) loiXep.push('không có ý ' + k); if (MAU.includes(a)) loiXep.push(a + ' đang là câu mẫu'); if (LAP[b]) loiXep.push(`${a} trỏ tới ${b}, mà ${b} cũng đã bỏ`) }
const noi = (id) => {
  const b = goc.get(id); let x = b ? { dan: b.loi_dan, y: b.y.map((v) => v.hoi) } : BAI[id] ? dep(BAI[id]) : { dan: SACH[id].dan, y: [...SACH[id].y] }
  const duoi = /\s*Chứng minh(?: rằng)?\s*:?\s*$/
  if (duoi.test(x.dan)) x = { dan: x.dan.replace(duoi, ''), y: x.y.map((s) => (/Chứng (minh|tỏ)|^(Tính|So sánh|Tìm)/.test(s) ? s : 'Chứng minh ' + s.replace(/^[A-ZĐ](?=[a-zà-ỹđ])/, (c) => c.toLowerCase()))) }
  return x
}
// ── Hình cuối sách: mỗi bài thi một hình, ý có hình riêng thì thêm hình của ý đó
const hinhCua = (id, dich) => { const b = SBT.get(id), r = []; const i = (c) => b.dat.indexOf(c); for (const c of dich) { const j = i(c); if (j >= 0) r.push(j + 1); else { r.push(0); const k = b.dat.filter((x) => x < c).length; if (k) r.push(k) } } return [...new Set(r)].sort().map((j) => b.hinh[j]) }
let so = 0; export const HINH_SACH = [] // { so, ma, bai: [] }
export const SACH_DANG = Object.values(DANG).map((d) => {
  const o = IDS.map((id, i) => ({ id, n: i + 1, dich: XEP[id].flatMap((m, j) => (m === d.ma && !MAU.includes(i + 1 + CHU[j]) && !LAP[i + 1 + CHU[j]] ? [CHU[j]] : [])) })).filter((b) => b.dich.length)
  for (const b of o) { b.kho = Math.max(...b.dich.map((y) => giai.get(b.id + '.' + y) ?? 450)); b.k = SBT.get(b.id).k }
  return { d, bai: o.sort((a, b) => a.kho - b.kho).map((b) => { const x = noi(b.id), r = { ...b, so: ++so, dan: x.dan, y: x.y.slice(0, CHU.indexOf(b.dich.at(-1)) + 1), sao: SBT.get(b.id).y.filter((y) => y.sao).map((y) => y.ten) }
    r.hinh = hinhCua(b.id, b.dich).map((ma) => { let h = HINH_SACH.find((z) => z.ma === ma); if (!h) HINH_SACH.push(h = { so: HINH_SACH.length + 1, ma, bai: [] }); h.bai.push(r.so); return h.so }); return r }) }
})
export const soBai = (ma) => { const b = SACH_DANG.find((x) => x.d.ma === ma).bai; return b.length ? [b[0].so, b.at(-1).so] : null }
