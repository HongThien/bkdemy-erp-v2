// Hình riêng từng ý — HHB001007 (△MNP vuông tại M, đường cao ME; EH ⊥ MN, EK ⊥ MP; Q đối xứng E qua H, F đối xứng E qua K). Cùng hình học với HHB001006: A→M, B→N, C→P, H→E, M→H, N→K, D→Q, E→F.
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const doiXung = (p, o) => [2 * o[0] - p[0], 2 * o[1] - p[1]]
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH, pos = 0.5) => {
  const m = [p[0] + (q[0] - p[0]) * pos, p[1] + (q[1] - p[1]) * pos], u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const khungTu = (ds, le = 26) => {
  const xs = ds.map((p) => p[0]), ys = ds.map((p) => p[1])
  const x0 = Math.min(...xs) - le, y0 = Math.min(...ys) - le
  return [x0, y0, Math.max(...xs) + le - x0, Math.max(...ys) + le - y0]
}
const xong = (h, ds) => { const k = khungTu(ds); return h.svg(k, 340, [(k[0] + k[0] + k[2]) / 2, (k[1] + k[1] + k[3]) / 2], 19 * k[2] / 340) }

// Tam giác vuông tại A (A trên đường tròn đường kính BC), lệch hẳn; H chân đường cao
const B = [30, 250], C = [310, 250], t = 116 * Math.PI / 180
const A = [170 + 140 * Math.cos(t), 250 - 140 * Math.sin(t)]
const H = [A[0], 250]
const M = chan(H, A, B), N = chan(H, A, C)
const D = doiXung(H, M), E = doiXung(H, N)
const TAT_CA = [A, B, C, H, M, N, D, E]

const nen = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, H) }
const NHAN = {"A":"M","B":"N","C":"P","H":"E","M":"H","N":"K","D":"Q","E":"F"}
const ten = (h, ds) => {
  const T = { A: [A, 100], B: [B, 200], C: [C, -20], H: [H, -90], M: [M, 180], N: [N, 20], D: [D, 160], E: [E, 70] }
  for (const k of ds) h.diem(T[k][0], NHAN[k], { huong: T[k][1] })
}

// a) AMHN là hình chữ nhật — bốn cạnh AM, MH, HN, NA đỏ; ba góc vuông tại A, M, N (giả thiết) xanh; góc thứ tư tại H đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(H, M, { mau: DO, day: 2.4 }).doan(H, N, { mau: DO, day: 2.4 })
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(A, N, { mau: DO, day: 2.4 })
  vuong(h, A, M, N); vuong(h, M, A, H); vuong(h, N, A, H); vuong(h, H, M, N, DO)
  ten(h, 'ABCHMN')
  return xong(h, [A, B, C, H, M, N])
}

// b) AMNE là hình bình hành — AM ∥ NE, AM = NE (đỏ); NE = NH (N trung điểm EH); AM = NH (hình chữ nhật AMHN)
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(H, M).doan(H, N).doan(H, E)
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(M, N, { mau: DO, day: 2.4 }).doan(N, E, { mau: DO, day: 2.4 }).doan(E, A, { mau: DO, day: 2.4 })
  gach(h, A, M, 1, DO); gach(h, N, E, 1, DO); gach(h, N, H, 1)
  vuong(h, A, M, N); vuong(h, M, A, H); vuong(h, N, A, H)
  ten(h, 'ABCHMNE')
  return xong(h, [A, B, C, H, M, N, E])
}

// c) BC² = BD² + CE² + 2BH·HC — BD = BH, CE = CH (đỏ); MD = MH, NE = NH (trung điểm); △BMD = △BMH, △CNE = △CNH
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(H, M).doan(H, N).doan(M, D).doan(N, E)
  h.doan(B, D, { mau: DO, day: 2.4 }).doan(C, E, { mau: DO, day: 2.4 })
  gach(h, M, D, 1); gach(h, M, H, 1, XANH, 0.5)
  gach(h, N, E, 2); gach(h, N, H, 2)
  gach(h, B, D, 2, DO); gach(h, B, H, 2, DO, 0.5)
  gach(h, C, E, 3, DO); gach(h, C, H, 3, DO, 0.5)
  vuong(h, M, B, H); vuong(h, N, C, H)
  ten(h, 'ABCHMNDE')
  return xong(h, TAT_CA)
}

export const HINH = { HHC017436: yA(), HHC017437: yB(), HHC017438: yC() }
