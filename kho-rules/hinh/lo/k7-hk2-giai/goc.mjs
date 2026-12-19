// 131 bài Hình 7 HK2 cần giải: đề + mã (k7-hk2-vao-kho), hình gốc (toạ độ + nét của sách bài tập). Chỉ đọc file.
import fs from 'node:fs'
import { NHOM, loi, dung } from '../k7-hk2-sach-bai-tap/cong-cu.mjs'
import { KQ, thu } from '../k7-hk2-so-tay/thu-cau.mjs'
for (const f of ['a', 'b', 'c-e', 'f', 'g-i']) await import(`../k7-hk2-sach-bai-tap/${f}.mjs`)
if (loi.length) throw new Error(loi.join('; '))
const J = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), BO = new Set(process.env.CA_SACH ? [] : ['a269', 'a259', 'a272'])   // ba bài kho đã có lời giải: không ghi kho; CA_SACH=1 ⇒ lấy cả (giai/co-san.md) để in quyển lời giải
const ma = new Map(J('../k7-hk2-vao-kho/ma.json').map((x) => [x.id, x])), sach = new Map(NHOM.flatMap((n) => n.bai.map((b) => [b.id, { ...b, g: n.id }])))
// Nét của sách → nét của may-lg: =AB,AC ⇒ 1:AB,AC · ^BAM,CAM ⇒ g1:BAM,CAM · #BAC ⇒ v:BAC · ABC ⇒ *ABC · +x bỏ
const doi = (net) => { let a = 0, b = 0; return net.trim().split(/\s+/).filter((x) => x[0] !== '+').map((x) => x[0] === '=' ? `${++a}:${x.slice(1)}` : x[0] === '^' ? `g${++b}:${x.slice(1)}` : x[0] === '#' ? 'v:' + x.slice(1) : x.length === 3 ? '*' + x : x).join(' ') }
export const DE = new Map(), HINH = {}
for (const b of J('../k7-hk2-vao-kho/bai.json')) {
  if (BO.has(b.id)) continue
  const m = ma.get(b.id), s = sach.get(b.id)
  DE.set(b.id, { ...b, hhb: m.bai, hhc: m.y, goc: s.g, y: b.y.map((v, i) => ({ ...v, so: s.y[i].nhan.join(', ') })) })
  HINH[b.id] = { P: (y) => s.rieng[y] ?? s.P, net: doi(s.net), huong: s.huong ?? '', tam: s.tam, s }
}
// Các hình KHÁC DÁNG cùng đề: đổi số của lệnh dựng đầu tiên, giữ hình nào vẫn đúng mọi dữ kiện của đề. Để bắt lời giải chỉ đúng trên một hình.
export function hinhKhac(id, y, them) {
  const { s } = HINH[id]; if (s.tl) return []
  const lenh = s.rg?.[y] ? s.rg[y] + s.lenh.slice(s.lenh.indexOf(';')) : s.lenh, [dau, ...sau] = lenh.split(';'), w = dau.trim().split(/\s+/), so = w.slice(4), ra = [], b = DE.get(id), hoi = b.y.slice(0, b.y.findIndex((v) => v.nhan === y) + 1)
  if (dau.includes('=') || !so.length) return []
  const HE = so.length === 2 ? [[1.35, 1], [0.72, 1], [1, 1.3], [1, 0.75], [1, 0.5], [2.2, 1]] : [[1.4, 1, 1], [0.6, 1, 1], [1, 1.3, 1], [1, 0.75, 1], [1, 1, 0.8], [1, 1, 1.25], [2, 0.8, 1]]
  for (const h of HE) try {
    const P = dung([[...w.slice(0, 4), ...so.map((x, i) => `(${x})*${h[i]}`)].join(' '), ...sau].join(';'))
    const giu = [KQ.dung, KQ.sai.length, KQ.bo.length]
    thu('đề', b.loi_dan, P, s.tam); for (const v of hoi) thu('đề', (v.da_biet ?? '') + ' ' + v.hoi, P, s.tam)
    const hong = KQ.sai.length > giu[1]; KQ.dung = giu[0]; KQ.sai.length = giu[1]; KQ.bo.length = giu[2]
    if (hong) continue
    const Q = them ? { ...P, ...them(P) } : P
    if (Object.values(Q).every((q) => !Array.isArray(q) || q.every(Number.isFinite))) ra.push([h.join('/'), Q])
    if (ra.length >= 4) break
  } catch { /* dựng không được ⇒ bỏ */ }
  return ra
}
