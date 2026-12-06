// ============================================================================
// k5T-tg-B-sinh.mjs — SINH bài lẻ Toán 5 nâng cao (5T), chuyên đề "Tam giác và hình thang" NCH00664,
// nhóm "Hai tam giác chung đáy – chung đường cao" — TRẠM B. Thùy 06/12: "mỗi dạng clone thành 15 câu". MỌI câu có hình (vẽ bằng code).
//   NDB03025 Tính diện tích tam giác dùng tỉ lệ cạnh       — quan hệ đoạn trên đáy cho SẴN bằng số đo / tỉ số / "BC = 3 × MC" / kéo dài cạnh
//   NDB03026 Tính diện tích tam giác dùng tỉ lệ đường cao  — chung đáy so đường cao; hình thang: hai tam giác chung một đáy bằng nhau
//   NDB03027 Trung điểm / điểm chia cạnh theo tỉ số         — điểm chia nói bằng LỜI ("gấp đôi", "trung điểm", "một phần ba") ⇒ đổi về phần của cả cạnh
//   NDB03362 Hình thang có hai đường chéo cắt nhau          — từ tỉ số hai đáy ⇒ AO : OC ⇒ bốn tam giác (đi từng bước chung đường cao)
//   node scripts/kho/clone/k5T-tg-B-sinh.mjs --ra kho-rules/dai/clone/k5T-tg-B.json
// 15 câu / dạng, 4 mẫu / dạng. Số do tay chọn cho "đẹp", tên điểm / đơn vị / bối cảnh đổi theo câu; hạt giống cố định ⇒ chạy lại ra đúng lô.
// Mỗi câu kèm `hinh` (điểm gốc + cách dựng chia / giao / chân đường cao, nét, vùng tô, nhãn CHỈ là dữ kiện đề cho) — vẽ bằng k5T-tg-B-hinh.mjs.
// Bộ KIỂM độc lập (không import gì từ tệp này): k5T-tg-B-kiem.mjs. Luật: spec-giai-bai.md Khối 5T (+ bảng CẤM 4T): không gọi ẩn,
// không ⇒ ⇔ ∈, không dãy tỉ số bằng nhau, không "bình phương tỉ số"; tỉ số diện tích viết ĐỦ CÂU "… có chung đường cao hạ từ … xuống …, suy ra …".
// ============================================================================
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

export const DANG = { C: 'NDB03025', H: 'NDB03026', L: 'NDB03027', B: 'NDB03362' }
const TIEN_TO = { NDB03025: 'B25', NDB03026: 'B26', NDB03027: 'B27', NDB03362: 'B362' }

function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const rnd = mulberry32(20261206)
const pick = (a) => a[Math.floor(rnd() * a.length)]

// ── phân số (số nhỏ, đủ chính xác bằng Number) ────────────────────────────────────────────────────────────────────
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a }
const Q = (n, d = 1) => { if (d < 0) { n = -n; d = -d } const g = gcd(n, d) || 1; return { n: n / g, d: d / g } }
const q = (x) => (typeof x === 'object' ? x : Q(Math.round(x * 1000), 1000))
const nhanQ = (a, b) => { a = q(a); b = q(b); return Q(a.n * b.n, a.d * b.d) }
const chiaQ = (a, b) => { a = q(a); b = q(b); return Q(a.n * b.d, a.d * b.n) }
const congQ = (a, b) => { a = q(a); b = q(b); return Q(a.n * b.d + b.n * a.d, a.d * b.d) }
const truQ = (a, b) => { a = q(a); b = q(b); return Q(a.n * b.d - b.n * a.d, a.d * b.d) }
const gtQ = (a) => q(a).n / q(a).d
const r2 = (x) => Math.round(x * 100) / 100
/** số thập phân ≤ 2 chữ số, dấu phẩy */
function so(x) { const v = q(x); if (100 % v.d !== 0) throw new Error(`số không gọn (≤ 2 chữ số thập phân): ${v.n}/${v.d}`); return String((v.n * (100 / v.d)) / 100).replace('.', ',') }
const ps = (r) => (r.d === 1 ? `${r.n}` : `\\dfrac{${r.n}}{${r.d}}`)
const tq = (r) => `${r.n}/${r.d}`
/** tỉ số hai số đo a : b — phân số thô, rút gọn tiếp nếu cần */
function tiSo(a, b) { const A = q(a), B = q(b), r = chiaQ(A, B), tho = `\\dfrac{${so(A)}}{${so(B)}}`; return A.d === 1 && B.d === 1 && r.n === A.n && r.d === B.n ? tho : `${tho}=${ps(r)}` }
/** S nhân với tỉ số r: chia cho mẫu số rồi nhân với tử số */
function nhanTi(S, r) { r = q(r); const s = so(S); const bt = r.d === 1 ? `${s}\\times ${r.n}` : r.n === 1 ? `${s}:${r.d}` : `${s}:${r.d}\\times ${r.n}`; return { bt, v: nhanQ(S, r) } }
const pt = (bt, v) => ({ bt, v: q(v) })
const dt = (S, u) => `$${so(S)}\\,${u}^2$`
const doDai = (seg, v, u) => `$${seg}=${so(v)}$ ${u}`
const kqS = (p, u) => `$${p.bt}=${so(p.v)}\\,(${u}^2)$`
const kqD = (p, u) => `$${p.bt}=${so(p.v)}\\,(${u})$`
const daS = (v, u) => `$${so(v)}\\,${u}^2$`
const daD = (v, u) => `$${so(v)}$ ${u}`
const nS = (v, u) => `${so(v)} ${u}²`
const nD = (v, u) => `${so(v)} ${u}`
const chungCao = (T1, T2, dinh, duong, s1, s2, kq) => `Tam giác ${T1} và tam giác ${T2} có chung đường cao hạ từ ${dinh} xuống ${duong}, suy ra $\\dfrac{S_{${T1}}}{S_{${T2}}}=\\dfrac{${s1}}{${s2}}=${kq}$`
const phanCanh = (canh, a, b, chiem, soChiem) => `${canh} gồm $${a}+${b}=${a + b}$ phần bằng nhau, ${chiem} chiếm ${soChiem} phần.`

function loiGiai({ matChot, buoc, chuY, dong, dapSo }) {
  if (buoc.length < 3 || buoc.length > 6) throw new Error('Phần 1 phải 3–6 bước')
  return ['**Phần 1. Hướng dẫn**', `**Mấu chốt:** ${matChot}`, ...buoc.map((b, i) => `**Bước ${i + 1}.** ${b}`), `**Chú ý:** ${chuY}`, '**Phần 2. Trình bày**', 'Bài giải', ...dong, `Đáp số: ${dapSo}.`].join('\n\n')
}
const mk = (dang, mau, noi_dung, dap_an, loi_giai, hinh, nhieuY = false) => ({ dang, mau, loai_cau: nhieuY ? 'tu_luan' : 'tra_loi_ngan', noi_dung, dap_an, loi_giai, hinh })

// ── hình: điểm gốc + cách dựng (bộ vẽ dựng lại bằng lerp / inter / foot và kiểm toạ độ) ────────────────────────────
const goc3 = (v, a, b) => { const x = [a[0] - v[0], a[1] - v[1]], y = [b[0] - v[0], b[1] - v[1]]; return (Math.acos((x[0] * y[0] + x[1] * y[1]) / Math.hypot(...x) / Math.hypot(...y)) * 180) / Math.PI }
const dai = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
/** tam giác "lệch": ba cạnh khác hẳn nhau, không góc nào gần vuông / quá tù / quá nhọn */
function lechTG(X, Y, Z, gMin = 25, gMax = 115, tiLe = 1.1) {
  const s = [dai(Y, Z), dai(X, Z), dai(X, Y)].sort((a, b) => a - b)
  if (s[1] / s[0] < tiLe || s[2] / s[1] < tiLe) return false
  return [goc3(X, Y, Z), goc3(Y, X, Z), goc3(Z, X, Y)].every((g) => g > gMin && g < gMax && Math.abs(g - 90) > 7)
}
/** đỉnh trên của tam giác đáy (0,0)–(c,0), chiều cao h; tránh để chân đường cao trùng các điểm chia `tranh` */
function dinhTren(c, h, tranh = [], them = () => true) {
  for (const f of [0.3, 0.7, 0.26, 0.74, 0.36, 0.64, 0.22, 0.78, 0.42, 0.58, 0.18, 0.82]) {
    const X = [r2(f * c), r2(h)]
    if (tranh.some((x) => Math.abs(X[0] - x) < 0.1 * c)) continue
    if (lechTG(X, [0, 0], [c, 0]) && them(X)) return X
  }
  throw new Error(`không dựng được tam giác lệch c=${c} h=${h}`)
}
/** hình thang lệch: D(0,0), C(cd,0), A(a,h), B(a+r·cd,h) — hai cạnh bên khác hẳn nhau, không góc nào gần vuông */
function gocThang(r, cd = 12) {
  // ưu tiên hình thang "thường" (hai góc kề đáy lớn đều nhọn), hai cạnh bên khác hẳn nhau; không được thì cho một góc tù
  const ab = r2(gtQ(r) * cd), nhon = (g) => g > 42 && g < 81, tu = (g) => g > 100 && g < 128
  let tot = null
  for (const h of [7, 6.5, 6, 5.5, 5, 4.5]) for (let a = -1; a <= cd; a += 0.25) {
    const A = [a, h], B = [r2(a + ab), h], D = [0, 0], C = [cd, 0]
    if (B[0] > cd + 3) continue
    const gD = goc3(D, C, A), gC = goc3(C, D, B), ben = [dai(A, D), dai(B, C)].sort((x, y) => x - y)
    const caiNhon = nhon(gD) && nhon(gC)
    if (!(nhon(gD) || tu(gD)) || !(nhon(gC) || tu(gC)) || ben[1] / ben[0] < (caiNhon ? 1.1 : 1.15)) continue
    const diem = (caiNhon ? 0 : 10) + Math.abs(ben[1] / ben[0] - 1.3) * 4 + (7 - h)
    if (!tot || diem < tot.diem) tot = { diem, A, B, C, D }
  }
  if (!tot) throw new Error('không dựng được hình thang lệch')
  return { A: tot.A, B: tot.B, C: tot.C, D: tot.D }
}
const HINH = (o) => ({ loai: 'tg', goc: {}, dung: [], ve: [], dut: [], to: [], nhan: [], vuong: [], don_vi: false, ...o })
const chia = (P, A, B, t) => ({ P, chia: [A, B, tq(q(t))] })
const giao = (P, A, B, C, D) => ({ P, giao: [A, B, C, D] })
const chan = (P, X, A, B) => ({ P, chan: [X, A, B] })
const tgCoBan = (X, Y, Z, c, h, tranh, them) => ({ [Y]: [0, 0], [Z]: [c, 0], [X]: dinhTren(c, h, tranh, them) })

// ============================================================================
// NDB03025 — tỉ lệ cạnh (quan hệ cho sẵn bằng số đo / tỉ số)
// ============================================================================
function sinh25() {
  const ds = [], D = DANG.C

  // 25a — hai số đo trên đáy (+ một diện tích) → diện tích tam giác còn lại / cả tam giác (4)
  const A = [
    { ten: 'ABCM', m: 8, n: 6, S: 36, u: 'cm', kieu: 0 },
    { ten: 'MNPK', m: 5, n: 7, S: 20, u: 'dm', kieu: 1 },
    { ten: 'DEGI', m: 4.5, n: 7.5, S: 48, u: 'cm', kieu: 2 },
    { ten: 'ABCD', m: 10, n: 14, S: 80, u: 'm', kieu: 3 },
  ]
  for (const o of A) {
    const [X, Y, Z, W] = o.ten, u = o.u, m = q(o.m), n = q(o.n), bc = congQ(m, n)
    const XYZ = X + Y + Z, XYW = X + Y + W, XWZ = X + W + Z, YZ = Y + Z, YW = Y + W, WZ = W + Z
    const SL = o.kieu === 2 ? nhanQ(o.S, chiaQ(m, bc)) : q(o.S), SR = nhanQ(SL, chiaQ(n, m)), SA = nhanQ(SL, chiaQ(bc, m))
    const h = gtQ(chiaQ(nhanQ(SL, 2), m)), c = gtQ(bc)
    const goc = tgCoBan(X, Y, Z, c, h, [gtQ(m)])
    const hinh = HINH({ goc, dung: [chia(W, Y, Z, chiaQ(m, bc))], ve: [X + Y, Y + Z, Z + X, X + W], don_vi: true })
    let nd, dong, buoc, chuY, matChot, hoi
    if (o.kieu === 0) {
      nd = `Cho tam giác ${XYZ}, điểm ${W} nằm trên cạnh ${YZ} sao cho ${doDai(YW, m, u)} và ${doDai(WZ, n, u)} (như hình vẽ). Biết diện tích tam giác ${XYW} là ${dt(SL, u)}. Tính diện tích tam giác ${XWZ} (phần tô màu).`
      hoi = SR
      matChot = `Hai tam giác ${XWZ} và ${XYW} có chung đỉnh ${X}, hai đáy ${WZ} và ${YW} cùng nằm trên ${YZ} nên có chung đường cao hạ từ ${X}; tỉ số diện tích bằng tỉ số hai đáy.`
      buoc = [`Chỉ ra hai tam giác ${XWZ} và ${XYW} có chung đường cao hạ từ ${X} xuống ${YZ}.`, `Lập tỉ số hai đáy ${WZ} và ${YW} từ hai số đo đề cho rồi rút gọn.`, `Lấy diện tích tam giác ${XYW} chia cho mẫu số rồi nhân với tử số của tỉ số vừa tìm.`]
      chuY = `Tam giác cần tìm (${XWZ}) đặt ở tử số, tam giác đã biết diện tích (${XYW}) đặt ở mẫu số.`
      dong = [chungCao(XWZ, XYW, X, YZ, WZ, YW, tiSo(n, m)), `Diện tích tam giác ${XWZ} là: ${kqS(nhanTi(SL, chiaQ(n, m)), u)}`]
      hinh.to = [XWZ]; hinh.nhan = [{ d: YW, t: nD(m, u) }, { d: WZ, t: nD(n, u) }, { S: XYW, t: nS(SL, u) }]
    } else if (o.kieu === 1) {
      nd = `Cho tam giác ${XYZ}, điểm ${W} nằm trên cạnh ${YZ} sao cho ${doDai(YW, m, u)}, ${doDai(WZ, n, u)} (như hình vẽ). Biết diện tích tam giác ${XYW} là ${dt(SL, u)}. Tính diện tích tam giác ${XYZ}.`
      hoi = SA
      matChot = `Tam giác ${XYZ} và tam giác ${XYW} có chung đường cao hạ từ ${X} xuống ${YZ}; đáy của tam giác ${XYZ} là cả cạnh ${YZ}.`
      buoc = [`Tính độ dài cạnh ${YZ} bằng tổng hai đoạn ${YW} và ${WZ}.`, `Chỉ ra tam giác ${XYZ} và tam giác ${XYW} có chung đường cao hạ từ ${X}, lập tỉ số hai đáy ${YZ} và ${YW}.`, `Nhân diện tích tam giác ${XYW} với tỉ số đó.`]
      chuY = `Đáy của tam giác ${XYZ} là cả cạnh ${YZ}, không phải đoạn ${WZ}.`
      dong = [`Độ dài cạnh ${YZ} là: ${kqD(pt(`${so(m)}+${so(n)}`, bc), u)}`, chungCao(XYZ, XYW, X, YZ, YZ, YW, tiSo(bc, m)), `Diện tích tam giác ${XYZ} là: ${kqS(nhanTi(SL, chiaQ(bc, m)), u)}`]
      hinh.nhan = [{ d: YW, t: nD(m, u) }, { d: WZ, t: nD(n, u) }, { S: XYW, t: nS(SL, u) }]
    } else if (o.kieu === 2) {
      nd = `Cho tam giác ${XYZ} có diện tích ${dt(SA, u)}. Trên cạnh ${YZ} lấy điểm ${W} sao cho ${doDai(YW, m, u)} và ${doDai(WZ, n, u)} (như hình vẽ). Tính diện tích tam giác ${XWZ}.`
      hoi = SR
      matChot = `Tam giác ${XWZ} và tam giác ${XYZ} có chung đường cao hạ từ ${X} xuống ${YZ}; tỉ số diện tích bằng tỉ số hai đáy ${WZ} và ${YZ}.`
      buoc = [`Tính độ dài cạnh ${YZ} bằng tổng hai đoạn ${YW} và ${WZ}.`, `Lập tỉ số hai đáy ${WZ} và ${YZ} rồi rút gọn.`, `Lấy diện tích tam giác ${XYZ} chia cho mẫu số rồi nhân với tử số.`]
      chuY = `So tam giác ${XWZ} với cả tam giác ${XYZ} thì phải so đáy ${WZ} với cả cạnh ${YZ}.`
      dong = [`Độ dài cạnh ${YZ} là: ${kqD(pt(`${so(m)}+${so(n)}`, bc), u)}`, chungCao(XWZ, XYZ, X, YZ, WZ, YZ, tiSo(n, bc)), `Diện tích tam giác ${XWZ} là: ${kqS(nhanTi(SA, chiaQ(n, bc)), u)}`]
      hinh.to = [XWZ]; hinh.nhan = [{ d: YW, t: nD(m, u) }, { d: WZ, t: nD(n, u) }]
    } else {
      nd = `Mảnh vườn hình tam giác ${XYZ} được chia thành hai phần bởi lối đi thẳng ${X}${W} (điểm ${W} nằm trên cạnh ${YZ}): phần trồng rau là tam giác ${XYW}, phần trồng hoa là tam giác ${XWZ} (như hình vẽ). Biết ${doDai(YZ, bc, u)}, ${doDai(YW, m, u)} và phần trồng rau có diện tích ${dt(SL, u)}. Tính diện tích phần trồng hoa (tam giác ${XWZ}).`
      hoi = SR
      matChot = `Phần trồng rau và phần trồng hoa là hai tam giác có chung đường cao hạ từ ${X} xuống ${YZ}; muốn so hai diện tích thì so hai đáy ${WZ} và ${YW}.`
      buoc = [`Tìm độ dài đoạn ${WZ}: lấy ${YZ} trừ ${YW}.`, `Chỉ ra hai tam giác ${XWZ} và ${XYW} có chung đường cao hạ từ ${X}, lập tỉ số hai đáy ${WZ} và ${YW}.`, `Nhân diện tích phần trồng rau với tỉ số đó.`]
      chuY = `Đề cho cả cạnh ${YZ} và đoạn ${YW}; đáy của phần trồng hoa là đoạn ${WZ} còn lại.`
      dong = [`Độ dài đoạn ${WZ} là: ${kqD(pt(`${so(bc)}-${so(m)}`, n), u)}`, chungCao(XWZ, XYW, X, YZ, WZ, YW, tiSo(n, m)), `Diện tích phần trồng hoa là: ${kqS(nhanTi(SL, chiaQ(n, m)), u)}`]
      hinh.to = [XWZ]; hinh.nhan = [{ d: YW, t: nD(m, u) }, { S: XYW, t: nS(SL, u) }]
    }
    ds.push(mk(D, 'canh_so_do', nd, daS(hoi, u), loiGiai({ matChot, buoc, chuY, dong, dapSo: daS(hoi, u) }), hinh))
  }

  // 25b — quan hệ đoạn với cả cạnh cho sẵn ("BC = 4 × MC", "BM/BC = 2/5") → diện tích (4)
  const B = [
    { ten: 'ABCM', kieu: 0, k: 4, S: 56, u: 'cm' },
    { ten: 'PQRK', kieu: 1, p: 2, qq: 5, S: 65, u: 'dm' },
    { ten: 'DEGM', kieu: 2, k: 5, S: 48, u: 'cm' },
    { ten: 'ABCN', kieu: 3, p: 3, qq: 8, S: 35, u: 'm' },
  ]
  for (const o of B) {
    const [X, Y, Z, W] = o.ten, u = o.u, XYZ = X + Y + Z, XYW = X + Y + W, XWZ = X + W + Z, YZ = Y + Z, YW = Y + W, WZ = W + Z
    let tYW, nd, dong, hoi, buoc, chuY, matChot, nhan = [], to = []
    if (o.kieu === 0) {
      const r = Q(1, o.k); tYW = truQ(1, r); hoi = nhanQ(o.S, r)
      nd = `Cho tam giác ${XYZ} có diện tích ${dt(o.S, u)}. Điểm ${W} nằm trên cạnh ${YZ} sao cho $${YZ}=${o.k}\\times ${WZ}$ (như hình vẽ). Tính diện tích tam giác ${XWZ}.`
      matChot = `Tam giác ${XWZ} và tam giác ${XYZ} có chung đường cao hạ từ ${X} xuống ${YZ}; đề đã cho sẵn quan hệ giữa đáy ${WZ} và cả cạnh ${YZ}.`
      buoc = [`Từ $${YZ}=${o.k}\\times ${WZ}$ viết tỉ số $\\dfrac{${WZ}}{${YZ}}$.`, `Hai tam giác chung đường cao hạ từ ${X} nên tỉ số diện tích bằng tỉ số đó.`, `Lấy diện tích tam giác ${XYZ} nhân với tỉ số vừa tìm.`]
      chuY = `${YZ} gấp ${o.k} lần ${WZ} thì ${WZ} bằng $\\dfrac{1}{${o.k}}$ của ${YZ}, không phải $\\dfrac{1}{${o.k - 1}}$.`
      dong = [`Vì $${YZ}=${o.k}\\times ${WZ}$ nên $\\dfrac{${WZ}}{${YZ}}=${ps(r)}$.`, chungCao(XWZ, XYZ, X, YZ, WZ, YZ, ps(r)), `Diện tích tam giác ${XWZ} là: ${kqS(nhanTi(o.S, r), u)}`]
      to = [XWZ]
    } else if (o.kieu === 1) {
      tYW = Q(o.p, o.qq); const r = truQ(1, tYW); hoi = nhanQ(o.S, r)
      nd = `Cho tam giác ${XYZ} có diện tích ${dt(o.S, u)}. Điểm ${W} nằm trên cạnh ${YZ} sao cho $\\dfrac{${YW}}{${YZ}}=\\dfrac{${o.p}}{${o.qq}}$ (như hình vẽ). Tính diện tích tam giác ${XWZ}.`
      matChot = `Tam giác ${XWZ} và tam giác ${XYZ} có chung đường cao hạ từ ${X} xuống ${YZ}; cần tỉ số giữa đáy ${WZ} và cả cạnh ${YZ}, mà đề cho tỉ số của đoạn ${YW}.`
      buoc = [`Đoạn ${WZ} là phần còn lại của cạnh ${YZ} nên $\\dfrac{${WZ}}{${YZ}}$ bằng $1$ trừ $\\dfrac{${o.p}}{${o.qq}}$.`, `Hai tam giác ${XWZ} và ${XYZ} chung đường cao hạ từ ${X} nên tỉ số diện tích bằng tỉ số đó.`, `Lấy diện tích tam giác ${XYZ} nhân với tỉ số vừa tìm.`]
      chuY = `Phân số $\\dfrac{${o.p}}{${o.qq}}$ là của đoạn ${YW}; tam giác ${XWZ} ứng với đoạn ${WZ}.`
      dong = [`Vì $\\dfrac{${YW}}{${YZ}}=\\dfrac{${o.p}}{${o.qq}}$ nên $\\dfrac{${WZ}}{${YZ}}=1-\\dfrac{${o.p}}{${o.qq}}=${ps(r)}$.`, chungCao(XWZ, XYZ, X, YZ, WZ, YZ, ps(r)), `Diện tích tam giác ${XWZ} là: ${kqS(nhanTi(o.S, r), u)}`]
      to = [XWZ]
    } else if (o.kieu === 2) {
      tYW = Q(1, o.k); const r = truQ(1, tYW); hoi = chiaQ(o.S, r)
      nd = `Cho tam giác ${XYZ}, điểm ${W} nằm trên cạnh ${YZ} sao cho $${YZ}=${o.k}\\times ${YW}$ (như hình vẽ). Biết diện tích tam giác ${XWZ} là ${dt(o.S, u)}. Tính diện tích tam giác ${XYZ}.`
      matChot = `Tam giác ${XWZ} và tam giác ${XYZ} có chung đường cao hạ từ ${X} xuống ${YZ}; biết ${WZ} bằng mấy phần của ${YZ} thì tính ngược ra diện tích cả tam giác.`
      buoc = [`Từ $${YZ}=${o.k}\\times ${YW}$ suy ra ${YW} bằng $\\dfrac{1}{${o.k}}$ cạnh ${YZ}, nên ${WZ} bằng $1-\\dfrac{1}{${o.k}}$ cạnh ${YZ}.`, `Hai tam giác ${XWZ} và ${XYZ} chung đường cao hạ từ ${X} nên tỉ số diện tích bằng $\\dfrac{${WZ}}{${YZ}}$.`, `Biết diện tích tam giác ${XWZ} ứng với phân số đó, chia cho tử số rồi nhân với mẫu số để được diện tích tam giác ${XYZ}.`]
      chuY = `Đề cho diện tích tam giác ${XWZ} (đáy ${WZ}), không phải tam giác ${XYW}.`
      dong = [`Vì $${YZ}=${o.k}\\times ${YW}$ nên $\\dfrac{${YW}}{${YZ}}=\\dfrac{1}{${o.k}}$, do đó $\\dfrac{${WZ}}{${YZ}}=1-\\dfrac{1}{${o.k}}=${ps(r)}$.`, chungCao(XWZ, XYZ, X, YZ, WZ, YZ, ps(r)), `Diện tích tam giác ${XYZ} là: ${kqS(nhanTi(o.S, Q(r.d, r.n)), u)}`]
      nhan = [{ S: XWZ, t: nS(o.S, u) }]
    } else {
      const r = Q(o.p, o.qq); tYW = truQ(1, r); const rL = tYW, SA = chiaQ(o.S, rL); hoi = truQ(SA, o.S)
      nd = `Cho tam giác ${XYZ}, điểm ${W} nằm trên cạnh ${YZ} sao cho $\\dfrac{${WZ}}{${YZ}}=\\dfrac{${o.p}}{${o.qq}}$ (như hình vẽ). Biết diện tích tam giác ${XYW} là ${dt(o.S, u)}. Tính diện tích tam giác ${XWZ}.`
      matChot = `Tam giác ${XYW} có chung đường cao hạ từ ${X} với cả tam giác ${XYZ}; tìm diện tích tam giác ${XYZ} trước rồi trừ đi phần đã biết.`
      buoc = [`Đoạn ${YW} là phần còn lại của cạnh ${YZ} nên $\\dfrac{${YW}}{${YZ}}$ bằng $1$ trừ $\\dfrac{${o.p}}{${o.qq}}$.`, `Hai tam giác ${XYW} và ${XYZ} chung đường cao hạ từ ${X} nên tỉ số diện tích bằng $\\dfrac{${YW}}{${YZ}}$; tính ngược ra diện tích tam giác ${XYZ}.`, `Lấy diện tích tam giác ${XYZ} trừ diện tích tam giác ${XYW}.`]
      chuY = `Phân số $\\dfrac{${o.p}}{${o.qq}}$ là của đoạn ${WZ}, còn diện tích đề cho là của tam giác ${XYW} (đáy ${YW}).`
      dong = [`Vì $\\dfrac{${WZ}}{${YZ}}=\\dfrac{${o.p}}{${o.qq}}$ nên $\\dfrac{${YW}}{${YZ}}=1-\\dfrac{${o.p}}{${o.qq}}=${ps(rL)}$.`, chungCao(XYW, XYZ, X, YZ, YW, YZ, ps(rL)), `Diện tích tam giác ${XYZ} là: ${kqS(nhanTi(o.S, Q(rL.d, rL.n)), u)}`, `Diện tích tam giác ${XWZ} là: ${kqS(pt(`${so(SA)}-${so(o.S)}`, hoi), u)}`]
      to = [XWZ]; nhan = [{ S: XYW, t: nS(o.S, u) }]
    }
    const goc = tgCoBan(X, Y, Z, 10, 6.6, [gtQ(tYW) * 10])
    const hinh = HINH({ goc, dung: [chia(W, Y, Z, tYW)], ve: [X + Y, Y + Z, Z + X, X + W], to, nhan })
    ds.push(mk(D, 'canh_ti_so', nd, daS(hoi, u), loiGiai({ matChot, buoc, chuY, dong, dapSo: daS(hoi, u) }), hinh))
  }

  // 25c — kéo dài cạnh (BD = AB, CE = 2 × BC …) → chuỗi hai tỉ số qua tam giác trung gian (4)
  const fK = (k, seg, canh) => (k.n === 1 && k.d === 1 ? `$${seg}=${canh}$` : k.d === 1 ? `$${seg}=${k.n}\\times ${canh}$` : `$${seg}=${ps(k)}\\times ${canh}$`)
  const tong = (k) => congQ(1, k)
  const fT = (t, canh) => (t.d === 1 ? `${t.n}\\times ${canh}` : `${ps(t)}\\times ${canh}`)
  {
    // i0: kéo dài AB và BC, biết S_ABC → S_ADE
    const [Ad, Bd, Cd, Dd, Ed] = 'ABCDE', u = 'cm', S = 6, k1 = Q(1), k2 = Q(2), t1 = tong(k1), t2 = tong(k2)
    const SABE = nhanQ(S, t2), SADE = nhanQ(SABE, t1)
    const nd = `Cho tam giác ${Ad + Bd + Cd} có diện tích ${dt(S, u)}. Kéo dài cạnh ${Ad + Bd} về phía ${Bd} một đoạn ${Bd + Dd} sao cho ${fK(k1, Bd + Dd, Ad + Bd)}; kéo dài cạnh ${Bd + Cd} về phía ${Cd} một đoạn ${Cd + Ed} sao cho ${fK(k2, Cd + Ed, Bd + Cd)} (như hình vẽ). Tính diện tích tam giác ${Ad + Dd + Ed}.`
    const dong = [`Vì ${fK(k2, 'CE', 'BC')} nên $BE=BC+CE=${fT(t2, 'BC')}$.`, chungCao('ABE', 'ABC', 'A', 'BE', 'BE', 'BC', ps(t2)), `Diện tích tam giác ABE là: ${kqS(nhanTi(S, t2), u)}`,
      `Vì ${fK(k1, 'BD', 'AB')} nên $AD=AB+BD=${fT(t1, 'AB')}$.`, chungCao('ADE', 'ABE', 'E', 'AD', 'AD', 'AB', ps(t1)), `Diện tích tam giác ADE là: ${kqS(nhanTi(SABE, t1), u)}`]
    const lg = loiGiai({
      matChot: 'Tam giác ADE và tam giác ABC không chung đường cao nên đi qua tam giác trung gian ABE: tam giác ABE chung đỉnh A với tam giác ABC (đáy BE và BC cùng nằm trên một đường thẳng), lại chung đỉnh E với tam giác ADE (đáy AB và AD cùng nằm trên một đường thẳng).',
      buoc: ['Từ quan hệ đề cho, tìm BE gấp BC mấy lần và AD gấp AB mấy lần.', 'So tam giác ABE với tam giác ABC (chung đường cao hạ từ A xuống BE), tính diện tích tam giác ABE.', 'So tam giác ADE với tam giác ABE (chung đường cao hạ từ E xuống AD), tính diện tích tam giác ADE.'],
      chuY: 'Đoạn BE gồm cả BC và CE; đoạn AD gồm cả AB và BD — nhớ cộng cả hai đoạn.', dong, dapSo: daS(SADE, u),
    })
    const hinh = HINH({ goc: { A: [1.3, 3.4], B: [0, 0], C: [4.2, 0] }, dung: [chia('D', 'A', 'B', t1), chia('E', 'B', 'C', t2)], ve: ['AD', 'BE', 'AC', 'AE', 'DE'] })
    ds.push(mk(D, 'keo_dai', nd, daS(SADE, u), lg, hinh))
  }
  {
    // i1: kéo dài một cạnh, hỏi tam giác lớn
    const u = 'dm', S = 27, k = Q(2, 3), t = tong(k), hoi = nhanQ(S, t)
    const nd = `Cho tam giác MNP có diện tích ${dt(S, u)}. Kéo dài cạnh NP về phía P một đoạn PQ sao cho ${fK(k, 'PQ', 'NP')} (như hình vẽ). Tính diện tích tam giác MNQ.`
    const dong = [`Vì ${fK(k, 'PQ', 'NP')} nên $NQ=NP+PQ=${fT(t, 'NP')}$.`, chungCao('MNQ', 'MNP', 'M', 'NQ', 'NQ', 'NP', ps(t)), `Diện tích tam giác MNQ là: ${kqS(nhanTi(S, t), u)}`]
    const lg = loiGiai({
      matChot: 'Hai tam giác MNQ và MNP chung đỉnh M, hai đáy NQ và NP cùng nằm trên một đường thẳng nên chung đường cao hạ từ M; tỉ số diện tích bằng tỉ số hai đáy.',
      buoc: ['Đoạn NQ gồm NP và phần kéo dài PQ; từ quan hệ đề cho viết NQ bằng mấy phần NP.', 'Hai tam giác MNQ và MNP chung đường cao hạ từ M nên tỉ số diện tích bằng $\\dfrac{NQ}{NP}$.', 'Lấy diện tích tam giác MNP nhân với tỉ số đó.'],
      chuY: 'Tam giác MNQ gồm cả tam giác MNP và tam giác MPQ nên diện tích phải lớn hơn diện tích tam giác MNP.', dong, dapSo: daS(hoi, u),
    })
    const hinh = HINH({ goc: { M: [2.6, 4.6], N: [0, 0], P: [6.4, 0] }, dung: [chia('Q', 'N', 'P', t)], ve: ['MN', 'NQ', 'MP', 'MQ'] })
    ds.push(mk(D, 'keo_dai', nd, daS(hoi, u), lg, hinh))
  }
  {
    // i2: kéo dài hai cạnh chung đỉnh A
    const u = 'dm', S = 7, k1 = Q(2), k2 = Q(1), t1 = tong(k1), t2 = tong(k2), SABE = nhanQ(S, t2), hoi = nhanQ(SABE, t1)
    const nd = `Cho tam giác ABC có diện tích ${dt(S, u)}. Kéo dài cạnh AB về phía B một đoạn BD sao cho ${fK(k1, 'BD', 'AB')}; kéo dài cạnh AC về phía C một đoạn CE sao cho ${fK(k2, 'CE', 'AC')} (như hình vẽ). Tính diện tích tam giác ADE.`
    const dong = ['Nối B với E.', `Vì ${fK(k2, 'CE', 'AC')} nên $AE=AC+CE=${fT(t2, 'AC')}$.`, chungCao('ABE', 'ABC', 'B', 'AE', 'AE', 'AC', ps(t2)), `Diện tích tam giác ABE là: ${kqS(nhanTi(S, t2), u)}`,
      `Vì ${fK(k1, 'BD', 'AB')} nên $AD=AB+BD=${fT(t1, 'AB')}$.`, chungCao('ADE', 'ABE', 'E', 'AD', 'AD', 'AB', ps(t1)), `Diện tích tam giác ADE là: ${kqS(nhanTi(SABE, t1), u)}`]
    const lg = loiGiai({
      matChot: 'Nối B với E để có tam giác trung gian ABE: tam giác ABE chung đường cao hạ từ B với tam giác ABC (đáy AE và AC), lại chung đường cao hạ từ E với tam giác ADE (đáy AB và AD).',
      buoc: ['Nối B với E.', 'Tìm AE gấp AC mấy lần, so tam giác ABE với tam giác ABC để tính diện tích tam giác ABE.', 'Tìm AD gấp AB mấy lần, so tam giác ADE với tam giác ABE để tính diện tích tam giác ADE.'],
      chuY: 'AD gồm AB và BD; AE gồm AC và CE — đừng chỉ lấy phần kéo dài.', dong, dapSo: daS(hoi, u),
    })
    const hinh = HINH({ goc: { A: [2, 5], B: [0, 3], C: [5.2, 3.2] }, dung: [chia('D', 'A', 'B', t1), chia('E', 'A', 'C', t2)], ve: ['AD', 'AE', 'BC', 'DE'] })
    ds.push(mk(D, 'keo_dai', nd, daS(hoi, u), lg, hinh))
  }
  {
    // i3: ngược — biết S tam giác lớn, hỏi tam giác ban đầu
    const u = 'cm', S = 54, k1 = Q(1, 2), k2 = Q(1), t1 = tong(k1), t2 = tong(k2), SDEN = chiaQ(S, t1), hoi = chiaQ(SDEN, t2)
    const nd = `Cho tam giác DEG. Kéo dài cạnh DE về phía E một đoạn EM sao cho ${fK(k1, 'EM', 'DE')}; kéo dài cạnh EG về phía G một đoạn GN sao cho ${fK(k2, 'GN', 'EG')} (như hình vẽ). Biết diện tích tam giác DMN là ${dt(S, u)}. Tính diện tích tam giác DEG.`
    const dong = [`Vì ${fK(k1, 'EM', 'DE')} nên $DM=DE+EM=${fT(t1, 'DE')}$.`, chungCao('DMN', 'DEN', 'N', 'DM', 'DM', 'DE', ps(t1)), `Diện tích tam giác DEN là: ${kqS(nhanTi(S, Q(t1.d, t1.n)), u)}`,
      `Vì ${fK(k2, 'GN', 'EG')} nên $EN=EG+GN=${fT(t2, 'EG')}$.`, chungCao('DEN', 'DEG', 'D', 'EN', 'EN', 'EG', ps(t2)), `Diện tích tam giác DEG là: ${kqS(nhanTi(SDEN, Q(t2.d, t2.n)), u)}`]
    const lg = loiGiai({
      matChot: 'Đi ngược từ tam giác DMN về tam giác DEG qua tam giác trung gian DEN: DMN và DEN chung đường cao hạ từ N (đáy DM và DE); DEN và DEG chung đường cao hạ từ D (đáy EN và EG).',
      buoc: ['Tìm DM gấp DE mấy lần, EN gấp EG mấy lần.', 'So tam giác DMN với tam giác DEN, tính ngược ra diện tích tam giác DEN.', 'So tam giác DEN với tam giác DEG, tính ngược ra diện tích tam giác DEG.'],
      chuY: 'Đi ngược nên mỗi bước là phép chia cho tỉ số (chia cho tử số rồi nhân với mẫu số), diện tích nhỏ dần.', dong, dapSo: daS(hoi, u),
    })
    const hinh = HINH({ goc: { D: [1.2, 4.4], E: [0, 0], G: [5.4, 0] }, dung: [chia('M', 'D', 'E', t1), chia('N', 'E', 'G', t2)], ve: ['DM', 'EN', 'DG', 'DN', 'MN'], to: ['DEG'] })
    ds.push(mk(D, 'keo_dai', nd, daS(hoi, u), lg, hinh))
  }

  // 25d — hai tỉ số cho sẵn trên hai cạnh → nối thêm một đoạn, chuỗi hai tỉ số (3)
  {
    const u = 'cm', S = 60, rQ = Q(2, 3), rK = Q(3, 4), SABK = nhanQ(S, rK), hoi = nhanQ(SABK, rQ)
    const nd = `Cho tam giác ABC có diện tích ${dt(S, u)}. Điểm Q nằm trên cạnh AB, điểm K nằm trên cạnh AC sao cho $\\dfrac{AQ}{AB}=${ps(rQ)}$ và $\\dfrac{AK}{AC}=${ps(rK)}$ (như hình vẽ). Tính diện tích tam giác AQK.`
    const dong = ['Nối B với K.', chungCao('ABK', 'ABC', 'B', 'AC', 'AK', 'AC', ps(rK)), `Diện tích tam giác ABK là: ${kqS(nhanTi(S, rK), u)}`, chungCao('AQK', 'ABK', 'K', 'AB', 'AQ', 'AB', ps(rQ)), `Diện tích tam giác AQK là: ${kqS(nhanTi(SABK, rQ), u)}`]
    const lg = loiGiai({
      matChot: 'Tam giác AQK và tam giác ABC chỉ chung góc A, không chung đường cao; nối B với K để có tam giác trung gian ABK chung đường cao với cả hai.',
      buoc: ['Nối B với K.', 'Tam giác ABK và tam giác ABC chung đường cao hạ từ B xuống AC: tính diện tích tam giác ABK.', 'Tam giác AQK và tam giác ABK chung đường cao hạ từ K xuống AB: tính diện tích tam giác AQK.'],
      chuY: 'Mỗi lần so phải chỉ rõ đỉnh chung và hai đáy cùng nằm trên một đường thẳng.', dong, dapSo: daS(hoi, u),
    })
    const hinh = HINH({ goc: { A: [3.6, 5.6], B: [0, 0], C: [10, 0] }, dung: [chia('Q', 'A', 'B', rQ), chia('K', 'A', 'C', rK)], ve: ['AB', 'BC', 'CA', 'QK'], to: ['AQK'] })
    ds.push(mk(D, 'hai_ti_so', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'cm', S4 = 56, rNE = Q(1, 4), rME = truQ(1, rNE), rMF = Q(2, 5), phan = nhanQ(rME, rMF), con = truQ(1, phan), SA = chiaQ(S4, con), hoi = nhanQ(SA, phan)
    const nd = `Cho tam giác MNP. Điểm E nằm trên cạnh MN, điểm F nằm trên cạnh MP sao cho $\\dfrac{NE}{MN}=${ps(rNE)}$ và $\\dfrac{MF}{MP}=${ps(rMF)}$ (như hình vẽ). Biết diện tích tứ giác FENP là ${dt(S4, u)}. Tính diện tích tam giác MEF.`
    const dong = [`Vì $\\dfrac{NE}{MN}=${ps(rNE)}$ nên $\\dfrac{ME}{MN}=1-${ps(rNE)}=${ps(rME)}$.`, 'Nối N với F.', chungCao('MNF', 'MNP', 'N', 'MP', 'MF', 'MP', ps(rMF)), chungCao('MEF', 'MNF', 'F', 'MN', 'ME', 'MN', ps(rME)),
      `Vậy $S_{MEF}=${ps(rME)}\\times S_{MNF}=${ps(rME)}\\times ${ps(rMF)}\\times S_{MNP}=${ps(phan)}\\times S_{MNP}$`,
      'Tứ giác FENP là phần còn lại của tam giác MNP sau khi bỏ tam giác MEF.', `Phân số chỉ diện tích tứ giác FENP so với diện tích tam giác MNP là: $1-${ps(phan)}=${ps(con)}$`,
      `Diện tích tam giác MNP là: ${kqS(nhanTi(S4, Q(con.d, con.n)), u)}`, `Diện tích tam giác MEF là: ${kqS(nhanTi(SA, phan), u)}`]
    const lg = loiGiai({
      matChot: 'Tìm xem tam giác MEF bằng mấy phần tam giác MNP (nối N với F, dùng hai cặp tam giác chung đường cao); tứ giác FENP là phần còn lại nên cũng biết là mấy phần, từ đó tính ngược ra diện tích tam giác MNP.',
      buoc: ['Từ $\\dfrac{NE}{MN}$ tìm $\\dfrac{ME}{MN}$ bằng cách lấy $1$ trừ đi.', 'Nối N với F: so tam giác MNF với tam giác MNP (chung đường cao hạ từ N), so tam giác MEF với tam giác MNF (chung đường cao hạ từ F); nhân hai tỉ số.', 'Tứ giác FENP bằng phần còn lại của tam giác MNP; dùng diện tích tứ giác tính ra diện tích tam giác MNP.', 'Nhân diện tích tam giác MNP với phân số của tam giác MEF.'],
      chuY: `Số ${so(S4)} là diện tích tứ giác FENP, không phải diện tích tam giác MNP.`, dong, dapSo: daS(hoi, u),
    })
    const hinh = HINH({ goc: { M: [6.6, 6.6], N: [0, 0], P: [10, 0] }, dung: [chia('E', 'M', 'N', rME), chia('F', 'M', 'P', rMF)], ve: ['MN', 'NP', 'PM', 'EF'], to: ['MEF'], nhan: [{ S: 'FENP', t: nS(S4, u) }] })
    ds.push(mk(D, 'hai_ti_so', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'dm', S = 72, rP = Q(4, 5), rQ2 = Q(5, 6), SDEQ = nhanQ(S, rQ2), SDPQ = nhanQ(SDEQ, rP), hoi = truQ(S, SDPQ)
    const nd = `Cho tam giác DEG có diện tích ${dt(S, u)}. Điểm P nằm trên cạnh DE, điểm Q nằm trên cạnh DG sao cho $\\dfrac{DP}{DE}=${ps(rP)}$ và $\\dfrac{DQ}{DG}=${ps(rQ2)}$ (như hình vẽ). Tính diện tích tứ giác PEGQ.`
    const dong = ['Nối E với Q.', chungCao('DEQ', 'DEG', 'E', 'DG', 'DQ', 'DG', ps(rQ2)), `Diện tích tam giác DEQ là: ${kqS(nhanTi(S, rQ2), u)}`, chungCao('DPQ', 'DEQ', 'Q', 'DE', 'DP', 'DE', ps(rP)), `Diện tích tam giác DPQ là: ${kqS(nhanTi(SDEQ, rP), u)}`, `Diện tích tứ giác PEGQ là: ${kqS(pt(`${so(S)}-${so(SDPQ)}`, hoi), u)}`]
    const lg = loiGiai({
      matChot: 'Tứ giác PEGQ là phần còn lại của tam giác DEG sau khi bỏ tam giác DPQ; tìm diện tích tam giác DPQ bằng cách nối E với Q.',
      buoc: ['Nối E với Q; so tam giác DEQ với tam giác DEG (chung đường cao hạ từ E xuống DG).', 'So tam giác DPQ với tam giác DEQ (chung đường cao hạ từ Q xuống DE), tính diện tích tam giác DPQ.', 'Lấy diện tích tam giác DEG trừ diện tích tam giác DPQ.'],
      chuY: 'Đề hỏi tứ giác PEGQ chứ không hỏi tam giác DPQ — còn một phép trừ ở cuối.', dong, dapSo: daS(hoi, u),
    })
    const hinh = HINH({ goc: { D: [3.4, 6.4], E: [0, 0], G: [10, 0] }, dung: [chia('P', 'D', 'E', rP), chia('Q', 'D', 'G', rQ2)], ve: ['DE', 'EG', 'GD', 'PQ'], to: ['PEGQ'] })
    ds.push(mk(D, 'hai_ti_so', nd, daS(hoi, u), lg, hinh))
  }
  return ds
}

// ============================================================================
// NDB03026 — tỉ lệ đường cao (chung đáy)
// ============================================================================
function sinh26() {
  const ds = [], D = DANG.H

  // 26a — hai tam giác chung đáy, hai đỉnh ở hai phía; so hai đường cao (4)
  const A = [
    { ten: ['A', 'D', 'B', 'C', 'H', 'K'], h1: 6, h2: 4, S1: 36, u: 'cm', kieu: 0 },
    { ten: ['M', 'Q', 'N', 'P', 'H', 'K'], h1: 8, h2: 6, S1: 60, u: 'dm', kieu: 1 },
    { ten: ['A', 'D', 'B', 'C', 'H', 'K'], h1: 8, h2: 6, S1: 36, u: 'm', kieu: 2 },
    { ten: ['D', 'M', 'E', 'G', 'H', 'K'], h1: 5, h2: 3, S1: 30, u: 'cm', kieu: 3 },
  ]
  for (const o of A) {
    const [X, W, Y, Z, H1, K1] = o.ten, u = o.u, day = Y + Z, T1 = X + Y + Z, T2 = W + Y + Z, c1 = X + H1, c2 = W + K1
    const r = Q(o.h2, o.h1), S2 = nhanQ(o.S1, r), bc = o.kieu === 2 ? 11 : gtQ(chiaQ(nhanQ(o.S1, 2), o.h1))
    let goc = null
    const F = [0.3, 0.26, 0.34, 0.22, 0.38, 0.18, 0.42, 0.14, 0.46, 0.12], G = [0.66, 0.7, 0.62, 0.74, 0.58, 0.78, 0.54, 0.82, 0.86]
    for (const f of F) for (const g of G) {
      const Xp = [r2(f * bc), o.h1], Wp = [r2(g * bc), -o.h2]
      if (!goc && lechTG(Xp, [0, 0], [bc, 0], 18, 128, 1.05) && lechTG(Wp, [0, 0], [bc, 0], 18, 128, 1.05)) goc = { [Y]: [0, 0], [Z]: [bc, 0], [X]: Xp, [W]: Wp }
    }
    if (!goc) throw new Error('26a: không dựng được hai tam giác lệch')
    const hinh = HINH({ goc, dung: [chan(H1, X, Y, Z), chan(K1, W, Y, Z)], ve: [X + Y, X + Z, Y + Z, W + Y, W + Z], dut: [X + H1, W + K1], vuong: [[H1, Z, X], [K1, Z, W]], don_vi: o.kieu !== 2 })
    const mo = `Hai tam giác ${T1} và ${T2} có chung đáy ${day}, đỉnh ${X} và đỉnh ${W} nằm về hai phía của ${day}. ${c1} và ${c2} là đường cao của hai tam giác đó`
    let nd, dong, hoi, da, buoc, chuY, matChot
    matChot = `Hai tam giác ${T1} và ${T2} có chung đáy ${day}, nên tỉ số diện tích bằng tỉ số hai đường cao ${c2} và ${c1} hạ xuống ${day}.`
    if (o.kieu === 0) {
      nd = `${mo} (như hình vẽ). Biết ${doDai(c1, o.h1, u)}, ${doDai(c2, o.h2, u)} và diện tích tam giác ${T1} là ${dt(o.S1, u)}. Tính diện tích tam giác ${T2}.`
      hoi = S2; da = daS(S2, u)
      buoc = [`Chỉ ra hai tam giác ${T2} và ${T1} có chung đáy ${day}.`, `Lập tỉ số hai đường cao ${c2} và ${c1}, rút gọn.`, `Nhân diện tích tam giác ${T1} với tỉ số đó.`]
      chuY = `Đường cao ${c2} ngắn hơn ${c1} nên diện tích tam giác ${T2} phải nhỏ hơn diện tích tam giác ${T1}.`
      dong = [`Tam giác ${T2} và tam giác ${T1} có chung đáy ${day}, suy ra $\\dfrac{S_{${T2}}}{S_{${T1}}}=\\dfrac{${c2}}{${c1}}=${tiSo(o.h2, o.h1)}$`, `Diện tích tam giác ${T2} là: ${kqS(nhanTi(o.S1, r), u)}`]
      hinh.nhan = [{ d: c1, t: nD(o.h1, u) }, { d: c2, t: nD(o.h2, u) }, { S: T1, t: nS(o.S1, u) }]; hinh.to = [T2]
    } else if (o.kieu === 1) {
      nd = `${mo} (như hình vẽ). Biết diện tích tam giác ${T1} là ${dt(o.S1, u)}, diện tích tam giác ${T2} là ${dt(S2, u)} và ${doDai(c1, o.h1, u)}. Tính độ dài đường cao ${c2}.`
      hoi = q(o.h2); da = daD(o.h2, u)
      buoc = [`Chỉ ra hai tam giác ${T2} và ${T1} có chung đáy ${day}.`, `Tỉ số hai đường cao ${c2} và ${c1} bằng tỉ số hai diện tích; lập tỉ số hai diện tích rồi rút gọn.`, `Nhân độ dài ${c1} với tỉ số đó.`]
      chuY = `Ở đây biết hai diện tích, đi ngược lại: tỉ số diện tích cho ta tỉ số hai đường cao.`
      dong = [`Tam giác ${T2} và tam giác ${T1} có chung đáy ${day}, suy ra $\\dfrac{${c2}}{${c1}}=\\dfrac{S_{${T2}}}{S_{${T1}}}=${tiSo(S2, o.S1)}$`, `Độ dài đường cao ${c2} là: ${kqD(nhanTi(o.h1, r), u)}`]
      hinh.nhan = [{ d: c1, t: nD(o.h1, u) }, { S: T1, t: nS(o.S1, u) }, { S: T2, t: nS(S2, u) }]
    } else if (o.kieu === 2) {
      nd = `${mo}, đường cao ${c2} bằng $${ps(r)}$ đường cao ${c1} (như hình vẽ). Biết diện tích tam giác ${T2} là ${dt(S2, u)}. Tính diện tích tam giác ${T1}.`
      hoi = q(o.S1); da = daS(o.S1, u)
      buoc = [`Chỉ ra hai tam giác ${T2} và ${T1} có chung đáy ${day}.`, `Tỉ số diện tích bằng tỉ số hai đường cao, tức bằng $${ps(r)}$.`, `Diện tích tam giác ${T2} ứng với $${ps(r)}$ diện tích tam giác ${T1}: chia cho tử số rồi nhân với mẫu số.`]
      chuY = `Biết $${ps(r)}$ của một số thì tìm số đó bằng cách chia cho ${r.n} rồi nhân với ${r.d}; tam giác ${T1} có đường cao dài hơn nên diện tích lớn hơn.`
      dong = [`Tam giác ${T2} và tam giác ${T1} có chung đáy ${day}, suy ra $\\dfrac{S_{${T2}}}{S_{${T1}}}=\\dfrac{${c2}}{${c1}}=${ps(r)}$`, `Diện tích tam giác ${T1} là: ${kqS(nhanTi(S2, Q(r.d, r.n)), u)}`]
      hinh.nhan = [{ S: T2, t: nS(S2, u) }]; hinh.to = [T1]
    } else {
      const T4 = X + Y + W + Z
      nd = `${mo} (như hình vẽ). Biết ${doDai(c1, o.h1, u)}, ${doDai(c2, o.h2, u)} và diện tích tam giác ${T1} là ${dt(o.S1, u)}. Tính diện tích tứ giác ${T4}.`
      hoi = congQ(o.S1, S2); da = daS(hoi, u)
      buoc = [`Chỉ ra hai tam giác ${T2} và ${T1} có chung đáy ${day}, lập tỉ số hai đường cao.`, `Tính diện tích tam giác ${T2}.`, `Tứ giác ${T4} gồm hai tam giác ${T1} và ${T2}: cộng hai diện tích.`]
      chuY = `Đường chéo ${day} chia tứ giác ${T4} thành hai tam giác chung đáy ${day}.`
      dong = [`Tam giác ${T2} và tam giác ${T1} có chung đáy ${day}, suy ra $\\dfrac{S_{${T2}}}{S_{${T1}}}=\\dfrac{${c2}}{${c1}}=${tiSo(o.h2, o.h1)}$`, `Diện tích tam giác ${T2} là: ${kqS(nhanTi(o.S1, r), u)}`, `Tứ giác ${T4} gồm hai tam giác ${T1} và ${T2} nên diện tích tứ giác ${T4} là: ${kqS(pt(`${so(o.S1)}+${so(S2)}`, hoi), u)}`]
      hinh.nhan = [{ d: c1, t: nD(o.h1, u) }, { d: c2, t: nD(o.h2, u) }, { S: T1, t: nS(o.S1, u) }]
    }
    ds.push(mk(D, 'chung_day', nd, da, loiGiai({ matChot, buoc, chuY, dong, dapSo: da }), hinh))
  }

  // 26b — D trên BC; BH, CK là đường cao hạ xuống đường thẳng AD (chung đáy AD) (3)
  const B = [
    { ten: ['A', 'B', 'C', 'D', 'H', 'K'], kieu: 0, k: 3, ck: 2.5, u: 'cm' },
    { ten: ['M', 'N', 'P', 'D', 'H', 'K'], kieu: 1, S1: 40, S2: 25, nh: 6.4, u: 'dm' },
    { ten: ['A', 'B', 'C', 'D', 'H', 'K'], kieu: 2, bd: 10, dc: 4, ck: 2.5, u: 'cm' },
  ]
  for (const o of B) {
    const [X, Y, Z, W, H1, K1] = o.ten, u = o.u, XW = X + W, T1 = X + Y + W, T2 = X + W + Z, c1 = Y + H1, c2 = Z + K1
    let t, nd, dong, hoi, buoc, chuY
    const mo = `Gọi ${c1} và ${c2} là đường cao hạ từ ${Y} và từ ${Z} xuống đường thẳng ${XW} (như hình vẽ).`
    const matChot = `Hai tam giác ${T1} và ${T2} có chung đáy ${XW}; hai đường cao ứng với đáy chung đó là ${c1} và ${c2}, nên tỉ số hai đường cao bằng tỉ số hai diện tích.`
    if (o.kieu === 0) {
      t = Q(o.k, o.k + 1); hoi = nhanQ(o.ck, o.k)
      nd = `Cho tam giác ${X + Y + Z}, điểm ${W} nằm trên cạnh ${Y + Z} sao cho diện tích tam giác ${T1} gấp ${o.k} lần diện tích tam giác ${T2}. ${mo} Biết ${doDai(c2, o.ck, u)}. Tính độ dài ${c1}.`
      buoc = [`Nhận ra ${c1} và ${c2} là hai đường cao của hai tam giác ${T1}, ${T2} ứng với đáy chung ${XW}.`, `Hai tam giác chung đáy nên tỉ số diện tích bằng tỉ số hai đường cao: diện tích gấp ${o.k} lần thì đường cao cũng gấp ${o.k} lần.`, `Nhân độ dài ${c2} với ${o.k}.`]
      chuY = `${c1} và ${c2} hạ xuống đường thẳng ${XW} (có thể phải kéo dài ${XW}), không hạ xuống ${Y + Z}.`
      dong = [`Tam giác ${T1} và tam giác ${T2} có chung đáy ${XW}, suy ra $\\dfrac{S_{${T1}}}{S_{${T2}}}=\\dfrac{${c1}}{${c2}}$`, `Mà diện tích tam giác ${T1} gấp ${o.k} lần diện tích tam giác ${T2} nên ${c1} gấp ${o.k} lần ${c2}.`, `Độ dài đường cao ${c1} là: ${kqD(nhanTi(o.ck, o.k), u)}`]
    } else if (o.kieu === 1) {
      t = Q(o.S1, o.S1 + o.S2); const r = Q(o.S2, o.S1); hoi = nhanQ(o.nh, r)
      nd = `Cho tam giác ${X + Y + Z}, điểm ${W} nằm trên cạnh ${Y + Z}. Biết diện tích tam giác ${T1} là ${dt(o.S1, u)} và diện tích tam giác ${T2} là ${dt(o.S2, u)}. ${mo} Biết ${doDai(c1, o.nh, u)}. Tính độ dài ${c2}.`
      buoc = [`Nhận ra ${c1} và ${c2} là hai đường cao của hai tam giác ${T1}, ${T2} ứng với đáy chung ${XW}.`, `Lập tỉ số $\\dfrac{${c2}}{${c1}}$ bằng tỉ số hai diện tích, rút gọn.`, `Nhân độ dài ${c1} với tỉ số đó.`]
      chuY = `Tam giác ${T2} có diện tích nhỏ hơn nên đường cao ${c2} phải ngắn hơn ${c1}.`
      dong = [`Tam giác ${T2} và tam giác ${T1} có chung đáy ${XW}, suy ra $\\dfrac{${c2}}{${c1}}=\\dfrac{S_{${T2}}}{S_{${T1}}}=${tiSo(o.S2, o.S1)}$`, `Độ dài đường cao ${c2} là: ${kqD(nhanTi(o.nh, r), u)}`]
    } else {
      t = Q(o.bd, o.bd + o.dc); const r = Q(o.bd, o.dc); hoi = nhanQ(o.ck, r)
      nd = `Cho tam giác ${X + Y + Z}, điểm ${W} nằm trên cạnh ${Y + Z} sao cho ${doDai(Y + W, o.bd, u)}, ${doDai(W + Z, o.dc, u)}. ${mo} Biết ${doDai(c2, o.ck, u)}. Tính độ dài ${c1}.`
      buoc = [`Hai tam giác ${T1} và ${T2} có chung đường cao hạ từ ${X} xuống ${Y + Z}: tỉ số diện tích bằng tỉ số hai đáy ${Y + W} và ${W + Z}.`, `Hai tam giác đó lại có chung đáy ${XW}: tỉ số hai đường cao ${c1} và ${c2} bằng tỉ số diện tích vừa tìm.`, `Nhân độ dài ${c2} với tỉ số đó.`]
      chuY = `Bài dùng cả hai cách nhìn: chung đường cao (đáy nằm trên ${Y + Z}) rồi chung đáy ${XW}.`
      dong = [chungCao(T1, T2, X, Y + Z, Y + W, W + Z, tiSo(o.bd, o.dc)), `Tam giác ${T1} và tam giác ${T2} có chung đáy ${XW}, suy ra $\\dfrac{${c1}}{${c2}}=\\dfrac{S_{${T1}}}{S_{${T2}}}=${ps(r)}$`, `Độ dài đường cao ${c1} là: ${kqD(nhanTi(o.ck, r), u)}`]
    }
    const goc = { [Y]: [0, 0], [Z]: [10, 0], [X]: [3.2, 6] }
    const hinh = HINH({ goc, dung: [chia(W, Y, Z, t), chan(H1, Y, X, W), chan(K1, Z, X, W)], ve: [X + Y, Y + Z, Z + X, XW], dut: [Y + H1, Z + K1], vuong: [[H1, X, Y], [K1, X, Z]], keo: [X, W] })
    ds.push(mk(D, 'chung_day_AD', nd, daD(hoi, u), loiGiai({ matChot, buoc, chuY, dong, dapSo: daD(hoi, u) }), hinh))
  }

  // 26c — hình thang, biết hai đoạn trên một đường chéo + một tam giác (như LT 20.17) (5)
  const tenTh = (t) => { const [a, b, c, d, o] = t; return { a, b, c, d, o, AB: a + b, CD: c + d, AC: a + c, BD: b + d, AOB: a + o + b, BOC: b + o + c, COD: c + o + d, AOD: a + o + d, ACD: a + c + d, BCD: b + c + d, ABD: a + b + d, ABC: a + b + c, TH: a + b + c + d } }
  const Cc = [
    { ten: 'ABCDO', cheo: 'AC', x: 3, y: 5, cho: 'AOD', S: 15, hoi: 'TH', u: 'cm' },
    { ten: 'ABCDO', cheo: 'AC', x: 6, y: 9, cho: 'AOB', S: 12, hoi: 'TH', u: 'dm' },
    { ten: 'MNPQO', cheo: 'BD', x: 5, y: 8, cho: 'COD', S: 32, hoi: 'AOB', u: 'cm' },
    { ten: 'ABCDI', cheo: 'AC', x: 4, y: 10, cho: 'COD', S: 50, hoi: 'TH', u: 'm' },
    { ten: 'ABCDO', cheo: 'BD', x: 6, y: 10, cho: 'BOC', S: 45, hoi: 'AOB', u: 'm', vuon: true },
  ]
  for (const o of Cc) {
    const n = tenTh(o.ten), u = o.u, r = Q(o.x, o.y)
    // bốn tam giác theo tỉ số r = AB : CD (đúng bằng AO : OC = BO : OD): AOB = r·BOC, AOD = BOC, COD = AOD : r
    const coSo = { AOB: nhanQ(r, r), BOC: r, AOD: r, COD: Q(1) }
    const k = chiaQ(o.S, coSo[o.cho]), V = Object.fromEntries(Object.entries(coSo).map(([t, v]) => [t, nhanQ(k, v)]))
    const tong = congQ(congQ(V.AOB, V.BOC), congQ(V.COD, V.AOD))
    const hoi = o.hoi === 'TH' ? tong : V[o.hoi]
    const [s1, s2] = o.cheo === 'AC' ? [n.a + n.o, n.o + n.c] : [n.b + n.o, n.o + n.d]
    const daCho = o.cheo === 'AC' ? `${doDai(s1, o.x, u)}, ${doDai(s2, o.y, u)}` : `${doDai(s1, o.x, u)}, ${doDai(s2, o.y, u)}`
    let nd
    if (o.vuon) nd = `Một mảnh đất hình thang ${n.TH} (${n.AB} song song với ${n.CD}) có hai lối đi thẳng ${n.AC} và ${n.BD} cắt nhau tại ${n.o}, chia mảnh đất thành bốn phần hình tam giác (như hình vẽ). Biết ${daCho} và phần đất tam giác ${n.BOC} có diện tích ${dt(o.S, u)}. Tính diện tích phần đất tam giác ${n.AOB}.`
    else nd = `Cho hình thang ${n.TH} có hai đáy ${n.AB} và ${n.CD}, hai đường chéo ${n.AC} và ${n.BD} cắt nhau tại ${n.o} (như hình vẽ). Biết ${daCho} và diện tích tam giác ${n[o.cho]} là ${dt(o.S, u)}. Tính ${o.hoi === 'TH' ? `diện tích hình thang ${n.TH}` : `diện tích tam giác ${n[o.hoi]}`}.`
    // các dòng: tam giác kề qua đường chéo bị chia (chung đường cao), hai tam giác hai bên bằng nhau
    const bang = (biet) => [`Tam giác ${n.ACD} và tam giác ${n.BCD} có chung đáy ${n.CD}, hai đường cao hạ từ ${n.a} và từ ${n.b} xuống ${n.CD} bằng nhau (vì ${n.AB} song song với ${n.CD}), nên $S_{${n.ACD}}=S_{${n.BCD}}$.`,
      `Cùng bớt $S_{${n.COD}}$ thì $S_{${biet === 'AOD' ? n.BOC : n.AOD}}=S_{${biet === 'AOD' ? n.AOD : n.BOC}}=${so(V.AOD)}\\,(${u}^2)$`]
    const tiAC = (T1, T2, dinh, x1, x2) => chungCao(n[T1], n[T2], dinh, n.AC, x1, x2, tiSo(x1 === s1 ? o.x : o.y, x1 === s1 ? o.y : o.x))
    const tiBD = (T1, T2, dinh, x1, x2) => chungCao(n[T1], n[T2], dinh, n.BD, x1, x2, tiSo(x1 === s1 ? o.x : o.y, x1 === s1 ? o.y : o.x))
    const dtT = (T, p) => `Diện tích tam giác ${n[T]} là: ${kqS(p, u)}`
    let dong = [], buoc
    if (o.cheo === 'AC' && o.cho === 'AOD') {
      dong = [tiAC('COD', 'AOD', n.d, s2, s1), dtT('COD', nhanTi(o.S, Q(o.y, o.x))), ...bang('AOD'), tiAC('AOB', 'BOC', n.b, s1, s2), dtT('AOB', nhanTi(V.BOC, r))]
      buoc = [`Tam giác ${n.AOD} và tam giác ${n.COD} chung đường cao hạ từ ${n.d} xuống ${n.AC}: tính diện tích tam giác ${n.COD}.`, `Hai tam giác ${n.ACD} và ${n.BCD} chung đáy ${n.CD}, đường cao bằng nhau nên bằng nhau; cùng bớt tam giác ${n.COD} thì $S_{${n.BOC}}=S_{${n.AOD}}$.`, `Tam giác ${n.AOB} và tam giác ${n.BOC} chung đường cao hạ từ ${n.b} xuống ${n.AC}: tính diện tích tam giác ${n.AOB}.`, `Cộng diện tích bốn tam giác.`]
    } else if (o.cheo === 'AC' && o.cho === 'AOB') {
      dong = [tiAC('BOC', 'AOB', n.b, s2, s1), dtT('BOC', nhanTi(o.S, Q(o.y, o.x))), `Tam giác ${n.ABD} và tam giác ${n.ABC} có chung đáy ${n.AB}, hai đường cao hạ từ ${n.d} và từ ${n.c} xuống ${n.AB} bằng nhau, nên $S_{${n.ABD}}=S_{${n.ABC}}$.`, `Cùng bớt $S_{${n.AOB}}$ thì $S_{${n.AOD}}=S_{${n.BOC}}=${so(V.AOD)}\\,(${u}^2)$`, tiAC('COD', 'AOD', n.d, s2, s1), dtT('COD', nhanTi(V.AOD, Q(o.y, o.x)))]
      buoc = [`Tam giác ${n.AOB} và tam giác ${n.BOC} chung đường cao hạ từ ${n.b} xuống ${n.AC}: tính diện tích tam giác ${n.BOC}.`, `Hai tam giác ${n.ABD} và ${n.ABC} chung đáy ${n.AB}, đường cao bằng nhau; cùng bớt tam giác ${n.AOB} thì $S_{${n.AOD}}=S_{${n.BOC}}$.`, `Tam giác ${n.AOD} và tam giác ${n.COD} chung đường cao hạ từ ${n.d} xuống ${n.AC}: tính diện tích tam giác ${n.COD}.`, `Cộng diện tích bốn tam giác.`]
    } else if (o.cheo === 'AC' && o.cho === 'COD') {
      dong = [tiAC('AOD', 'COD', n.d, s1, s2), dtT('AOD', nhanTi(o.S, r)), ...bang('COD'), tiAC('AOB', 'BOC', n.b, s1, s2), dtT('AOB', nhanTi(V.BOC, r))]
      buoc = [`Tam giác ${n.AOD} và tam giác ${n.COD} chung đường cao hạ từ ${n.d} xuống ${n.AC}: tính diện tích tam giác ${n.AOD}.`, `Hai tam giác ${n.ACD} và ${n.BCD} chung đáy ${n.CD}, đường cao bằng nhau; cùng bớt tam giác ${n.COD} thì $S_{${n.BOC}}=S_{${n.AOD}}$.`, `Tam giác ${n.AOB} và tam giác ${n.BOC} chung đường cao hạ từ ${n.b} xuống ${n.AC}: tính diện tích tam giác ${n.AOB}.`, `Cộng diện tích bốn tam giác.`]
    } else if (o.cheo === 'BD' && o.cho === 'COD') {
      dong = [tiBD('BOC', 'COD', n.c, s1, s2), dtT('BOC', nhanTi(o.S, r)), ...bang('BOC'), tiBD('AOB', 'AOD', n.a, s1, s2), dtT('AOB', nhanTi(V.AOD, r))]
      buoc = [`Tam giác ${n.BOC} và tam giác ${n.COD} chung đường cao hạ từ ${n.c} xuống ${n.BD}: tính diện tích tam giác ${n.BOC}.`, `Hai tam giác ${n.ACD} và ${n.BCD} chung đáy ${n.CD}, đường cao bằng nhau; cùng bớt tam giác ${n.COD} thì $S_{${n.AOD}}=S_{${n.BOC}}$.`, `Tam giác ${n.AOB} và tam giác ${n.AOD} chung đường cao hạ từ ${n.a} xuống ${n.BD}: tính diện tích tam giác ${n.AOB}.`]
    } else {
      dong = [...bang('BOC'), tiBD('AOB', 'AOD', n.a, s1, s2), dtT('AOB', nhanTi(V.AOD, r))]
      dong[1] = `Cùng bớt $S_{${n.COD}}$ thì $S_{${n.AOD}}=S_{${n.BOC}}=${so(V.AOD)}\\,(${u}^2)$`
      buoc = [`Hai tam giác ${n.ACD} và ${n.BCD} chung đáy ${n.CD}, đường cao bằng nhau (${n.AB} song song với ${n.CD}) nên bằng nhau.`, `Cùng bớt tam giác ${n.COD} thì phần đất ${n.AOD} bằng phần đất ${n.BOC}.`, `Tam giác ${n.AOB} và tam giác ${n.AOD} chung đường cao hạ từ ${n.a} xuống ${n.BD}: tỉ số diện tích bằng $\\dfrac{${s1}}{${s2}}$.`]
    }
    if (o.hoi === 'TH') dong.push(`Diện tích hình thang ${n.TH} là: ${kqS(pt(`${so(V.AOD)}+${so(V.COD)}+${so(V.BOC)}+${so(V.AOB)}`, tong), u)}`)
    if (o.vuon) dong[dong.length - 1] = dong[dong.length - 1].replace(`Diện tích tam giác ${n.AOB} là:`, `Diện tích phần đất tam giác ${n.AOB} là:`)
    const lg = loiGiai({
      matChot: `Hai đường chéo chia hình thang thành bốn tam giác. Hai tam giác có chung một đỉnh và hai đáy nằm trên cùng một đường chéo thì tỉ số diện tích bằng tỉ số hai đoạn đó; hai tam giác hai bên ${n.AOD} và ${n.BOC} có diện tích bằng nhau.`,
      buoc, chuY: `Hai tam giác ở hai bên (${n.AOD}, ${n.BOC}) luôn bằng nhau; hai tam giác ở hai đáy (${n.AOB}, ${n.COD}) thì không.`, dong, dapSo: daS(hoi, u),
    })
    const g = gocThang(r), hinh = HINH({ loai: 'thang', goc: { [n.a]: g.A, [n.b]: g.B, [n.c]: g.C, [n.d]: g.D }, dung: [giao(n.o, n.a, n.c, n.b, n.d)], ve: [n.AB, n.b + n.c, n.CD, n.d + n.a, n.AC, n.BD], nhan: [{ S: n[o.cho], t: nS(o.S, u) }], to: o.hoi === 'TH' ? [] : [n[o.hoi]] })
    ds.push(mk(D, 'thang_doan_cheo', nd, daS(hoi, u), lg, hinh))
  }

  // 26d — hình thang, M trên AB, N trên CD: S_MEN = S_AED, S_MFN = S_BFC (như LT 20.18) (3)
  const tim = timMENF()
  const Dd = [
    { ten: ['A', 'B', 'C', 'D', 'M', 'N', 'E', 'F'], kieu: 0, u: 'cm' },
    { ten: ['A', 'B', 'C', 'D', 'M', 'N', 'E', 'F'], kieu: 1, u: 'cm' },
    { ten: ['A', 'B', 'C', 'D', 'P', 'Q', 'I', 'K'], kieu: 2, u: 'dm' },
  ]
  Dd.forEach((o, i) => {
    const [Ad, Bd, Cd, Ddd, M, N, E, F] = o.ten, u = o.u, f = tim[i]
    const AED = Ad + E + Ddd, BFC = Bd + F + Cd, MENF = M + E + N + F, MEN = M + E + N, MFN = M + F + N
    const a = f.a, b = f.b, s = congQ(a, b)
    const mo = `Cho hình thang ${Ad + Bd + Cd + Ddd} có hai đáy ${Ad + Bd} và ${Cd + Ddd}. Điểm ${M} nằm trên cạnh ${Ad + Bd}, điểm ${N} nằm trên cạnh ${Cd + Ddd}. Đoạn ${Ad + N} cắt ${Ddd + M} tại ${E}, đoạn ${Bd + N} cắt ${Cd + M} tại ${F} (như hình vẽ).`
    const phanE = [`Tam giác ${Ad + Ddd + N} và tam giác ${M + Ddd + N} có chung đáy ${Ddd + N}, hai đường cao hạ từ ${Ad} và từ ${M} xuống ${Ddd + Cd} bằng nhau (vì ${Ad + Bd} song song với ${Ddd + Cd}), nên $S_{${Ad + Ddd + N}}=S_{${M + Ddd + N}}$.`,
      `Vì ${E} nằm trên ${Ad + N} và trên ${Ddd + M} nên $S_{${Ad + Ddd + N}}=S_{${AED}}+S_{${E + Ddd + N}}$ và $S_{${M + Ddd + N}}=S_{${MEN}}+S_{${E + Ddd + N}}$.`]
    const phanF = [`Tam giác ${M + N + Cd} và tam giác ${Bd + N + Cd} có chung đáy ${N + Cd}, hai đường cao hạ từ ${M} và từ ${Bd} xuống ${Ddd + Cd} bằng nhau, nên $S_{${M + N + Cd}}=S_{${Bd + N + Cd}}$.`,
      `Vì ${F} nằm trên ${M + Cd} và trên ${Bd + N} nên $S_{${M + N + Cd}}=S_{${MFN}}+S_{${F + N + Cd}}$ và $S_{${Bd + N + Cd}}=S_{${BFC}}+S_{${F + N + Cd}}$.`]
    let nd, dong, hoi, buoc
    if (o.kieu === 0) {
      nd = `${mo} Biết diện tích tam giác ${AED} là ${dt(a, u)} và diện tích tam giác ${BFC} là ${dt(b, u)}. Tính diện tích tứ giác ${MENF}.`
      hoi = s
      dong = [...phanE, `Cùng bớt $S_{${E + Ddd + N}}$ thì $S_{${MEN}}=S_{${AED}}=${so(a)}\\,(${u}^2)$`, ...phanF, `Cùng bớt $S_{${F + N + Cd}}$ thì $S_{${MFN}}=S_{${BFC}}=${so(b)}\\,(${u}^2)$`, `Tứ giác ${MENF} gồm hai tam giác ${MEN} và ${MFN} nên diện tích tứ giác ${MENF} là: ${kqS(pt(`${so(a)}+${so(b)}`, s), u)}`]
      buoc = [`So hai tam giác ${Ad + Ddd + N} và ${M + Ddd + N}: chung đáy ${Ddd + N}, đỉnh ${Ad} và ${M} cùng nằm trên ${Ad + Bd} nên bằng nhau.`, `Cùng bớt tam giác ${E + Ddd + N} thì $S_{${MEN}}=S_{${AED}}$.`, `Làm tương tự với hai tam giác ${M + N + Cd} và ${Bd + N + Cd}: $S_{${MFN}}=S_{${BFC}}$.`, `Đoạn ${M + N} chia tứ giác ${MENF} thành hai tam giác ${MEN} và ${MFN}; cộng lại.`]
      ds.push(mk(D, 'thang_MN', nd, daS(hoi, u), loiGiai({ matChot: `Trong hình thang, hai tam giác chung một đáy nằm trên đáy này mà đỉnh còn lại cùng nằm trên đáy kia thì có diện tích bằng nhau (đường cao đều bằng chiều cao hình thang); cùng bớt phần chung thì được hai tam giác "cánh" bằng nhau.`, buoc, chuY: 'Không cần biết độ dài cạnh nào; chỉ cần hai diện tích đề cho.', dong, dapSo: daS(hoi, u) }), hinhMENF(o.ten, f, u, { nhan: [{ S: AED, t: nS(a, u) }, { S: BFC, t: nS(b, u) }], to: [MENF] })))
    } else {
      const [biet, an] = o.kieu === 1 ? ['E', 'F'] : ['F', 'E']
      const T1 = biet === 'E' ? AED : BFC, v1 = biet === 'E' ? a : b, T2 = biet === 'E' ? BFC : AED, v2 = biet === 'E' ? b : a
      const nho1 = biet === 'E' ? MEN : MFN, nho2 = biet === 'E' ? MFN : MEN
      nd = `${mo} Biết diện tích tam giác ${T1} là ${dt(v1, u)} và diện tích tứ giác ${MENF} là ${dt(s, u)}. Tính diện tích tam giác ${T2}.`
      hoi = v2
      const pE = biet === 'E' ? phanE : phanF, pF = biet === 'E' ? phanF : phanE
      const chung1 = biet === 'E' ? E + Ddd + N : F + N + Cd, chung2 = biet === 'E' ? F + N + Cd : E + Ddd + N
      dong = [...pE, `Cùng bớt $S_{${chung1}}$ thì $S_{${nho1}}=S_{${T1}}=${so(v1)}\\,(${u}^2)$`, `Tứ giác ${MENF} gồm hai tam giác ${MEN} và ${MFN} nên diện tích tam giác ${nho2} là: ${kqS(pt(`${so(s)}-${so(v1)}`, v2), u)}`, ...pF, `Cùng bớt $S_{${chung2}}$ thì $S_{${T2}}=S_{${nho2}}=${so(v2)}\\,(${u}^2)$`]
      buoc = [`Chứng tỏ $S_{${nho1}}=S_{${T1}}$: hai tam giác chung đáy trên ${Ddd + Cd}, đỉnh cùng nằm trên ${Ad + Bd}, cùng bớt phần chung.`, `Lấy diện tích tứ giác ${MENF} trừ diện tích tam giác ${nho1} được diện tích tam giác ${nho2}.`, `Chứng tỏ tương tự $S_{${T2}}=S_{${nho2}}$.`]
      ds.push(mk(D, 'thang_MN', nd, daS(hoi, u), loiGiai({ matChot: `Trong hình thang, hai tam giác chung một đáy nằm trên đáy này mà đỉnh còn lại cùng nằm trên đáy kia thì có diện tích bằng nhau; nhờ đó tam giác ${nho1} bằng tam giác ${T1} và tam giác ${nho2} bằng tam giác ${T2}.`, buoc, chuY: `Tứ giác ${MENF} gồm đúng hai tam giác ${MEN} và ${MFN} (chia bởi đoạn ${M + N}).`, dong, dapSo: daS(hoi, u) }), hinhMENF(o.ten, f, u, { nhan: [{ S: T1, t: nS(v1, u) }, { S: MENF, t: nS(s, u) }], to: [T2] })))
    }
  })
  return ds
}
/** tìm toạ độ nguyên cho hình thang + M, N sao cho S_AED, S_BFC "đẹp" (≤ 1 chữ số thập phân) — để hình đúng số đo */
function timMENF() {
  const kq = [], P = (x, y) => [q(x), q(y)]
  const lineInter = (p1, p2, p3, p4) => { const rx = truQ(p2[0], p1[0]), ry = truQ(p2[1], p1[1]), sx = truQ(p4[0], p3[0]), sy = truQ(p4[1], p3[1]); const k = truQ(nhanQ(rx, sy), nhanQ(ry, sx)); const t = chiaQ(truQ(nhanQ(truQ(p3[0], p1[0]), sy), nhanQ(truQ(p3[1], p1[1]), sx)), k); return [congQ(p1[0], nhanQ(rx, t)), congQ(p1[1], nhanQ(ry, t))] }
  const dtQ = (...p) => { let s = Q(0); for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s = congQ(s, truQ(nhanQ(a[0], b[1]), nhanQ(b[0], a[1]))) } s = chiaQ(s, 2); return s.n < 0 ? Q(-s.n, s.d) : s }
  const dep = (x) => 10 % x.d === 0 && gtQ(x) >= 3
  const thu = [[12, 6, 2, 7], [13, 6, 3, 8], [11, 5, 2, 6], [14, 7, 3, 8], [12, 5, 1, 7], [13, 7, 2, 6]]
  for (const [c, h, a, ab] of thu) {
    const A = P(a, h), B = P(a + ab, h), C = P(c, 0), D = P(0, 0)
    for (let m = a + 2; m <= a + ab - 2; m++) for (let nn = 2; nn <= c - 2; nn++) {
      const M = P(m, h), N = P(nn, 0), E = lineInter(A, N, D, M), F = lineInter(B, N, M, C)
      const sa = dtQ(A, E, D), sb = dtQ(B, F, C)
      if (!dep(sa) || !dep(sb) || gtQ(sa) === gtQ(sb)) continue
      if (Math.abs(nn - m) < 1) continue
      if (kq.some((x) => gtQ(x.a) === gtQ(sa) && gtQ(x.b) === gtQ(sb))) continue
      const D4 = [0, 0], C4 = [c, 0], A4 = [a, h], B4 = [a + ab, h], ben = [dai(A4, D4), dai(B4, C4)].sort((x, y) => x - y)
      const ok = (g) => (g > 38 && g < 80) || (g > 100 && g < 132)
      if (!ok(goc3(D4, C4, A4)) || !ok(goc3(C4, D4, B4)) || ben[1] / ben[0] < 1.12) continue
      kq.push({ c, h, a, ab, m, n: nn, a: sa, b: sb, xa: a })
      break
    }
    if (kq.length === 3) break
  }
  if (kq.length < 3) throw new Error('timMENF: không đủ bộ số')
  return kq.map((x) => ({ ...x, a: x.a, b: x.b }))
}
function hinhMENF(ten, f, u, them) {
  const [A, B, C, D, M, N, E, F] = ten
  return HINH({ loai: 'thang', goc: { [D]: [0, 0], [C]: [f.c, 0], [A]: [f.xa, f.h], [B]: [f.xa + f.ab, f.h], [M]: [f.m, f.h], [N]: [f.n, 0] }, dung: [giao(E, A, N, D, M), giao(F, B, N, M, C)], ve: [A + B, B + C, C + D, D + A, A + N, D + M, B + N, M + C], don_vi: true, ...them })
}

// ============================================================================
// NDB03027 — điểm chia cạnh nói bằng LỜI ⇒ đổi về phần của cả cạnh
// ============================================================================
function sinh27() {
  const ds = [], D = DANG.L

  // 27a — một điểm trên một cạnh (4)
  {
    const u = 'cm', S = 84, r = Q(3, 4), S1 = nhanQ(S, r), S2 = truQ(S, S1)
    const nd = `Cho tam giác ABC có diện tích ${dt(S, u)}. Điểm M nằm trên cạnh BC sao cho $BM=3\\times MC$ (như hình vẽ).\na) Tính diện tích tam giác ABM.\nb) Tính diện tích tam giác AMC.`
    const da = `a) ${daS(S1, u)}; b) ${daS(S2, u)}`
    const dong = [`Vì $BM=3\\times MC$ nên ${phanCanh('BC', 3, 1, 'BM', 3)}`, `a) ${chungCao('ABM', 'ABC', 'A', 'BC', 'BM', 'BC', ps(r))}`, `Diện tích tam giác ABM là: ${kqS(nhanTi(S, r), u)}`, `b) Diện tích tam giác AMC là: ${kqS(pt(`${so(S)}-${so(S1)}`, S2), u)}`]
    const lg = loiGiai({ matChot: 'Đổi "BM = 3 × MC" thành số phần của cả cạnh BC rồi dùng: hai tam giác chung đường cao hạ từ A thì tỉ số diện tích bằng tỉ số hai đáy.', buoc: ['Coi MC là 1 phần thì BM là 3 phần, cả cạnh BC là 4 phần.', 'Tam giác ABM và tam giác ABC chung đường cao hạ từ A xuống BC: $\\dfrac{S_{ABM}}{S_{ABC}}=\\dfrac{BM}{BC}$.', 'Tính diện tích tam giác ABM, rồi lấy diện tích tam giác ABC trừ đi để được tam giác AMC.'], chuY: 'BM = 3 × MC thì BM chiếm $\\dfrac{3}{4}$ cạnh BC chứ không phải $\\dfrac{3}{1}$ hay $\\dfrac{1}{3}$.', dong, dapSo: da })
    const hinh = HINH({ goc: tgCoBan('A', 'B', 'C', 10, 6.6, [7.5]), dung: [chia('M', 'B', 'C', r)], ve: ['AB', 'BC', 'CA', 'AM'], to: ['AMC'] })
    ds.push(mk(D, 'mot_canh', nd, da, lg, hinh, true))
  }
  {
    const u = 'dm', S = 13, r = Q(1, 5), hoi = chiaQ(S, r)
    const nd = `Cho tam giác MNP, điểm K nằm trên cạnh NP sao cho NK gấp 4 lần KP (như hình vẽ). Biết diện tích tam giác MKP là ${dt(S, u)}. Tính diện tích tam giác MNP.`
    const dong = [`Vì NK gấp 4 lần KP nên ${phanCanh('NP', 4, 1, 'KP', 1)}`, chungCao('MKP', 'MNP', 'M', 'NP', 'KP', 'NP', ps(r)), `Diện tích tam giác MNP là: ${kqS(nhanTi(S, Q(5)), u)}`]
    const lg = loiGiai({ matChot: 'Đổi "NK gấp 4 lần KP" thành số phần của cả cạnh NP; tam giác MKP và tam giác MNP chung đường cao hạ từ M.', buoc: ['Coi KP là 1 phần thì NK là 4 phần, NP là 5 phần.', 'Tam giác MKP và tam giác MNP chung đường cao hạ từ M xuống NP nên $\\dfrac{S_{MKP}}{S_{MNP}}=\\dfrac{KP}{NP}=\\dfrac{1}{5}$.', 'Diện tích tam giác MNP gấp 5 lần diện tích tam giác MKP.'], chuY: 'So KP với cả cạnh NP (5 phần), không so với NK (4 phần).', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: tgCoBan('M', 'N', 'P', 10, 6.4, [8]), dung: [chia('K', 'N', 'P', Q(4, 5))], ve: ['MN', 'NP', 'PM', 'MK'], nhan: [{ S: 'MKP', t: nS(S, u) }] })
    ds.push(mk(D, 'mot_canh', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'cm', S = 90, r = Q(3, 5), hoi = nhanQ(S, r)
    const nd = `Cho tam giác DEG có diện tích ${dt(S, u)}. Trên cạnh EG lấy điểm H sao cho HG bằng $\\dfrac{2}{3}$ EH (như hình vẽ). Tính diện tích tam giác DEH.`
    const dong = [`Vì HG bằng $\\dfrac{2}{3}$ EH nên coi EH là 3 phần thì HG là 2 phần như thế, ${phanCanh('EG', 3, 2, 'EH', 3)}`, chungCao('DEH', 'DEG', 'D', 'EG', 'EH', 'EG', ps(r)), `Diện tích tam giác DEH là: ${kqS(nhanTi(S, r), u)}`]
    const lg = loiGiai({ matChot: '"HG bằng $\\dfrac{2}{3}$ EH" là so hai đoạn với nhau; phải đổi về số phần của cả cạnh EG rồi mới lập tỉ số với tam giác DEG.', buoc: ['Coi EH là 3 phần thì HG là 2 phần, EG là 5 phần.', 'Tam giác DEH và tam giác DEG chung đường cao hạ từ D xuống EG: $\\dfrac{S_{DEH}}{S_{DEG}}=\\dfrac{EH}{EG}$.', 'Lấy diện tích tam giác DEG chia 5 rồi nhân 3.'], chuY: 'Phân số $\\dfrac{2}{3}$ so HG với EH, không phải với cả cạnh EG.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: tgCoBan('D', 'E', 'G', 10, 6.8, [6]), dung: [chia('H', 'E', 'G', r)], ve: ['DE', 'EG', 'GD', 'DH'], to: ['DEH'] })
    ds.push(mk(D, 'mot_canh', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'm', S = 36, r = Q(3, 5), hoi = chiaQ(S, r)
    const nd = `Cho tam giác ABC, điểm D nằm trên cạnh BC sao cho BD gấp rưỡi DC (như hình vẽ). Biết diện tích tam giác ABD là ${dt(S, u)}. Tính diện tích tam giác ABC.`
    const dong = [`Vì BD gấp rưỡi DC nên coi DC là 2 phần thì BD là 3 phần như thế, ${phanCanh('BC', 3, 2, 'BD', 3)}`, chungCao('ABD', 'ABC', 'A', 'BC', 'BD', 'BC', ps(r)), `Diện tích tam giác ABC là: ${kqS(nhanTi(S, Q(5, 3)), u)}`]
    const lg = loiGiai({ matChot: '"Gấp rưỡi" nghĩa là gấp $1\\dfrac{1}{2}$ lần: DC là 2 phần thì BD là 3 phần; đổi về phần của cả cạnh BC rồi tính ngược.', buoc: ['Coi DC là 2 phần thì BD là 3 phần, BC là 5 phần.', 'Tam giác ABD và tam giác ABC chung đường cao hạ từ A xuống BC: $\\dfrac{S_{ABD}}{S_{ABC}}=\\dfrac{3}{5}$.', 'Diện tích tam giác ABD ứng với 3 phần: chia 3 rồi nhân 5.'], chuY: 'Gấp rưỡi không phải gấp 2; chọn DC là 2 phần để số phần là số tự nhiên.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: tgCoBan('A', 'B', 'C', 10, 6.4, [6]), dung: [chia('D', 'B', 'C', r)], ve: ['AB', 'BC', 'CA', 'AD'], nhan: [{ S: 'ABD', t: nS(S, u) }] })
    ds.push(mk(D, 'mot_canh', nd, daS(hoi, u), lg, hinh))
  }

  // 27b — hai điểm trên hai cạnh (như LT 19.16, LL 2024) (4)
  {
    const u = 'cm', S = 120, rE = Q(3, 4), SABE = nhanQ(S, rE), hoi = nhanQ(SABE, Q(1, 2))
    const nd = `Cho tam giác ABC có diện tích ${dt(S, u)}. D là điểm chính giữa cạnh AB. Trên cạnh AC lấy điểm E sao cho AE gấp 3 lần EC (như hình vẽ). Tính diện tích tam giác ADE.`
    const dong = ['Nối B với E.', `Vì AE gấp 3 lần EC nên ${phanCanh('AC', 3, 1, 'AE', 3)}`, chungCao('ABE', 'ABC', 'B', 'AC', 'AE', 'AC', ps(rE)), `Diện tích tam giác ABE là: ${kqS(nhanTi(S, rE), u)}`, 'Vì D là điểm chính giữa cạnh AB nên $AD=\\dfrac{1}{2}\\times AB$.', chungCao('ADE', 'ABE', 'E', 'AB', 'AD', 'AB', '\\dfrac{1}{2}'), `Diện tích tam giác ADE là: ${kqS(nhanTi(SABE, Q(1, 2)), u)}`]
    const lg = loiGiai({ matChot: 'Tam giác ADE và tam giác ABC chỉ chung góc A; nối B với E để có tam giác trung gian ABE chung đường cao với cả hai.', buoc: ['Nối B với E; đổi "AE gấp 3 lần EC" thành AE bằng 3 phần trong 4 phần của AC.', 'Tam giác ABE và tam giác ABC chung đường cao hạ từ B xuống AC: tính diện tích tam giác ABE.', 'D là điểm chính giữa AB nên AD bằng một nửa AB; tam giác ADE và tam giác ABE chung đường cao hạ từ E xuống AB: lấy một nửa diện tích tam giác ABE.'], chuY: 'AE gấp 3 lần EC thì AE bằng $\\dfrac{3}{4}$ AC (không phải $\\dfrac{3}{1}$).', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { A: [3.8, 6], B: [0, 0], C: [10, 0] }, dung: [chia('D', 'A', 'B', Q(1, 2)), chia('E', 'A', 'C', rE)], ve: ['AB', 'BC', 'CA', 'DE'], to: ['ADE'] })
    ds.push(mk(D, 'hai_canh', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'dm', S = 27, rM = Q(3, 5), SABN = chiaQ(S, rM), SA = nhanQ(SABN, 2), hoi = truQ(SA, S)
    const nd = `Cho tam giác ABC. Trên cạnh AB lấy điểm M sao cho AM gấp rưỡi MB, trên cạnh AC lấy điểm N sao cho N là trung điểm của AC (như hình vẽ). Biết diện tích tam giác AMN là ${dt(S, u)}. Tính diện tích tứ giác BMNC.`
    const dong = [`Vì AM gấp rưỡi MB nên coi MB là 2 phần thì AM là 3 phần như thế, ${phanCanh('AB', 3, 2, 'AM', 3)}`, 'Nối B với N.', chungCao('AMN', 'ABN', 'N', 'AB', 'AM', 'AB', ps(rM)), `Diện tích tam giác ABN là: ${kqS(nhanTi(S, Q(5, 3)), u)}`, 'Vì N là trung điểm của AC nên $AN=\\dfrac{1}{2}\\times AC$.', chungCao('ABN', 'ABC', 'B', 'AC', 'AN', 'AC', '\\dfrac{1}{2}'), `Diện tích tam giác ABC là: ${kqS(nhanTi(SABN, 2), u)}`, `Diện tích tứ giác BMNC là: ${kqS(pt(`${so(SA)}-${so(S)}`, hoi), u)}`]
    const lg = loiGiai({ matChot: 'Nối B với N để có tam giác ABN làm cầu nối: nó chung đường cao với tam giác AMN (hạ từ N) và với tam giác ABC (hạ từ B). Tứ giác BMNC là tam giác ABC bỏ đi tam giác AMN.', buoc: ['Đổi "AM gấp rưỡi MB" thành AM bằng 3 phần trong 5 phần của AB.', 'Nối B với N; từ tam giác AMN tính ngược ra diện tích tam giác ABN.', 'N là trung điểm của AC nên tam giác ABC gấp đôi tam giác ABN.', 'Lấy diện tích tam giác ABC trừ diện tích tam giác AMN.'], chuY: 'Tứ giác BMNC là phần còn lại khi bỏ tam giác AMN, không phải bỏ tam giác ABN.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { A: [6.6, 6.6], B: [0, 0], C: [10, 0] }, dung: [chia('M', 'A', 'B', rM), chia('N', 'A', 'C', Q(1, 2))], ve: ['AB', 'BC', 'CA', 'MN'], to: ['BMNC'], nhan: [{ S: 'AMN', t: nS(S, u) }] })
    ds.push(mk(D, 'hai_canh', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'm', S = 96, rF = Q(2, 3), rE = Q(1, 4), SMNF = nhanQ(S, rF), hoi = nhanQ(SMNF, rE)
    const nd = `Cho tam giác MNP có diện tích ${dt(S, u)}. Trên cạnh MN lấy điểm E sao cho NE gấp 3 lần ME, trên cạnh MP lấy điểm F sao cho PF bằng một nửa MF (như hình vẽ). Tính diện tích tam giác MEF.`
    const dong = ['Nối N với F.', `Vì PF bằng một nửa MF nên coi PF là 1 phần thì MF là 2 phần như thế, ${phanCanh('MP', 2, 1, 'MF', 2)}`, chungCao('MNF', 'MNP', 'N', 'MP', 'MF', 'MP', ps(rF)), `Diện tích tam giác MNF là: ${kqS(nhanTi(S, rF), u)}`, `Vì NE gấp 3 lần ME nên ${phanCanh('MN', 3, 1, 'ME', 1)}`, chungCao('MEF', 'MNF', 'F', 'MN', 'ME', 'MN', ps(rE)), `Diện tích tam giác MEF là: ${kqS(nhanTi(SMNF, rE), u)}`]
    const lg = loiGiai({ matChot: 'Nối N với F để có tam giác trung gian MNF; đổi hai câu nói bằng lời thành phân số của cả cạnh MP và cả cạnh MN.', buoc: ['Nối N với F; đổi "PF bằng một nửa MF" thành MF bằng 2 phần trong 3 phần của MP.', 'Tam giác MNF và tam giác MNP chung đường cao hạ từ N xuống MP: tính diện tích tam giác MNF.', 'Đổi "NE gấp 3 lần ME" thành ME bằng 1 phần trong 4 phần của MN.', 'Tam giác MEF và tam giác MNF chung đường cao hạ từ F xuống MN: tính diện tích tam giác MEF.'], chuY: 'Đề nói "NE gấp 3 lần ME" nên ME là đoạn ngắn (1 phần), đừng đọc ngược.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { M: [3.4, 6.6], N: [0, 0], P: [10, 0] }, dung: [chia('E', 'M', 'N', rE), chia('F', 'M', 'P', rF)], ve: ['MN', 'NP', 'PM', 'EF'], to: ['MEF'] })
    ds.push(mk(D, 'hai_canh', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'cm', S = 27, rQ = Q(3, 4), SDEQ = nhanQ(S, 2), hoi = chiaQ(SDEQ, rQ)
    const nd = `Cho tam giác DEG. Gọi P là trung điểm của cạnh DE, Q là điểm nằm trên cạnh DG sao cho $DQ=3\\times QG$ (như hình vẽ). Biết diện tích tam giác DPQ là ${dt(S, u)}. Tính diện tích tam giác DEG.`
    const dong = ['Nối E với Q.', 'Vì P là trung điểm của DE nên $DP=\\dfrac{1}{2}\\times DE$.', chungCao('DPQ', 'DEQ', 'Q', 'DE', 'DP', 'DE', '\\dfrac{1}{2}'), `Diện tích tam giác DEQ là: ${kqS(nhanTi(S, 2), u)}`, `Vì $DQ=3\\times QG$ nên ${phanCanh('DG', 3, 1, 'DQ', 3)}`, chungCao('DEQ', 'DEG', 'E', 'DG', 'DQ', 'DG', ps(rQ)), `Diện tích tam giác DEG là: ${kqS(nhanTi(SDEQ, Q(4, 3)), u)}`]
    const lg = loiGiai({ matChot: 'Đi ngược từ tam giác DPQ về tam giác DEG qua tam giác trung gian DEQ (nối E với Q).', buoc: ['Nối E với Q.', 'P là trung điểm của DE: tam giác DEQ gấp đôi tam giác DPQ (chung đường cao hạ từ Q).', 'Đổi "DQ = 3 × QG" thành DQ bằng 3 phần trong 4 phần của DG.', 'Tam giác DEQ và tam giác DEG chung đường cao hạ từ E: diện tích tam giác DEQ ứng với 3 phần, chia 3 rồi nhân 4.'], chuY: 'Đi ngược nên ở mỗi bước diện tích lớn dần: nhân 2, rồi chia 3 nhân 4.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { D: [6.4, 6.8], E: [0, 0], G: [10, 0] }, dung: [chia('P', 'D', 'E', Q(1, 2)), chia('Q', 'D', 'G', rQ)], ve: ['DE', 'EG', 'GD', 'PQ'], to: ['DEG'], nhan: [{ S: 'DPQ', t: nS(S, u) }] })
    ds.push(mk(D, 'hai_canh', nd, daS(hoi, u), lg, hinh))
  }

  // 27c — điểm trên đoạn nối đỉnh với cạnh đối (như LT 19.25, 19.11, VD) (4)
  {
    const u = 'cm', S = 54, r = Q(1, 3), hoi = nhanQ(S, r)
    const nd = `Cho tam giác ABC có diện tích ${dt(S, u)}. M là một điểm bất kì trên cạnh BC. Trên đoạn AM lấy điểm N sao cho AN gấp đôi NM (như hình vẽ). Tính diện tích tam giác NBC.`
    const dong = [`Vì AN gấp đôi NM nên ${phanCanh('AM', 2, 1, 'NM', 1)}`, chungCao('NBM', 'ABM', 'B', 'AM', 'NM', 'AM', ps(r)), chungCao('NCM', 'ACM', 'C', 'AM', 'NM', 'AM', ps(r)), `Do đó $S_{NBC}=S_{NBM}+S_{NCM}=${ps(r)}\\times\\left(S_{ABM}+S_{ACM}\\right)=${ps(r)}\\times S_{ABC}$`, `Diện tích tam giác NBC là: ${kqS(nhanTi(S, r), u)}`]
    const lg = loiGiai({ matChot: 'Đoạn AM chia tam giác ABC thành hai tam giác ABM, ACM; đoạn NM chia tam giác NBC thành NBM, NCM. Mỗi cặp chung đường cao (hạ từ B, từ C xuống AM) và có đáy NM bằng $\\dfrac{1}{3}$ AM, dù M nằm ở đâu trên BC.', buoc: ['Đổi "AN gấp đôi NM" thành NM bằng 1 phần trong 3 phần của AM.', 'So tam giác NBM với tam giác ABM (chung đường cao hạ từ B xuống AM).', 'So tam giác NCM với tam giác ACM (chung đường cao hạ từ C xuống AM).', 'Cộng hai tam giác nhỏ: tam giác NBC bằng $\\dfrac{1}{3}$ tam giác ABC.'], chuY: 'Không cần biết M chia BC theo tỉ số nào; tam giác NBC luôn bằng $\\dfrac{1}{3}$ tam giác ABC.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { A: [3.6, 5.6], B: [0, 0], C: [10, 0] }, dung: [chia('M', 'B', 'C', Q(3, 5)), chia('N', 'A', 'M', Q(2, 3))], ve: ['AB', 'BC', 'CA', 'AM', 'NB', 'NC'], to: ['NBC'] })
    ds.push(mk(D, 'tren_doan_noi', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'dm', S = 64, r = Q(3, 4), SAMC = nhanQ(S, r), hoi = nhanQ(SAMC, Q(1, 2))
    const nd = `Cho tam giác ABC có diện tích ${dt(S, u)}. Trên cạnh BC lấy điểm M sao cho MC gấp 3 lần BM. Gọi N là trung điểm của đoạn AM (như hình vẽ). Tính diện tích tam giác ACN.`
    const dong = [`Vì MC gấp 3 lần BM nên ${phanCanh('BC', 3, 1, 'MC', 3)}`, chungCao('AMC', 'ABC', 'A', 'BC', 'MC', 'BC', ps(r)), `Diện tích tam giác AMC là: ${kqS(nhanTi(S, r), u)}`, 'Vì N là trung điểm của AM nên $AN=\\dfrac{1}{2}\\times AM$.', chungCao('ACN', 'AMC', 'C', 'AM', 'AN', 'AM', '\\dfrac{1}{2}'), `Diện tích tam giác ACN là: ${kqS(nhanTi(SAMC, Q(1, 2)), u)}`]
    const lg = loiGiai({ matChot: 'Tam giác ACN nằm trong tam giác AMC; đi từ tam giác ABC sang tam giác AMC (chung đường cao hạ từ A), rồi sang tam giác ACN (chung đường cao hạ từ C xuống AM).', buoc: ['Đổi "MC gấp 3 lần BM" thành MC bằng 3 phần trong 4 phần của BC.', 'Tính diện tích tam giác AMC.', 'N là trung điểm của AM nên tam giác ACN bằng một nửa tam giác AMC.'], chuY: 'Tam giác ACN có đáy AN nằm trên AM, đường cao hạ từ C xuống AM.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { A: [6.8, 6.6], B: [0, 0], C: [10, 0] }, dung: [chia('M', 'B', 'C', Q(1, 4)), chia('N', 'A', 'M', Q(1, 2))], ve: ['AB', 'BC', 'CA', 'AM', 'CN'], to: ['ACN'] })
    ds.push(mk(D, 'tren_doan_noi', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'cm', S = 72, SDEM = nhanQ(S, Q(1, 2)), hoi = nhanQ(SDEM, Q(1, 4))
    const nd = `Cho tam giác DEG có diện tích ${dt(S, u)}. M là trung điểm của cạnh EG, I là điểm nằm trên đoạn DM sao cho DI bằng một phần tư DM (như hình vẽ). Tính diện tích tam giác DEI.`
    const dong = ['Vì M là trung điểm của EG nên $EM=\\dfrac{1}{2}\\times EG$.', chungCao('DEM', 'DEG', 'D', 'EG', 'EM', 'EG', '\\dfrac{1}{2}'), `Diện tích tam giác DEM là: ${kqS(nhanTi(S, Q(1, 2)), u)}`, chungCao('DEI', 'DEM', 'E', 'DM', 'DI', 'DM', '\\dfrac{1}{4}'), `Diện tích tam giác DEI là: ${kqS(nhanTi(SDEM, Q(1, 4)), u)}`]
    const lg = loiGiai({ matChot: 'Đoạn trung tuyến DM chia tam giác DEG thành hai tam giác bằng nhau; điểm I trên DM thì so tam giác DEI với tam giác DEM (chung đường cao hạ từ E xuống DM).', buoc: ['M là trung điểm của EG nên tam giác DEM bằng một nửa tam giác DEG.', '"DI bằng một phần tư DM" nghĩa là $\\dfrac{DI}{DM}=\\dfrac{1}{4}$.', 'Tam giác DEI và tam giác DEM chung đường cao hạ từ E: lấy diện tích tam giác DEM chia 4.'], chuY: 'Đường cao của tam giác DEI là đường cao hạ từ E xuống đường thẳng DM, không phải xuống EG.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { D: [3.8, 6], E: [0, 0], G: [10, 0] }, dung: [chia('M', 'E', 'G', Q(1, 2)), chia('I', 'D', 'M', Q(1, 4))], ve: ['DE', 'EG', 'GD', 'DM', 'EI'], to: ['DEI'] })
    ds.push(mk(D, 'tren_doan_noi', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'm', S = 6, SABM = nhanQ(S, 4), hoi = chiaQ(SABM, Q(2, 3))
    const nd = `Cho tam giác ABC, điểm M nằm trên cạnh BC sao cho BM gấp đôi MC. Trên đoạn AM lấy điểm N sao cho NM gấp 3 lần AN (như hình vẽ). Biết diện tích tam giác ABN là ${dt(S, u)}. Tính diện tích tam giác ABC.`
    const dong = [`Vì NM gấp 3 lần AN nên ${phanCanh('AM', 3, 1, 'AN', 1)}`, chungCao('ABN', 'ABM', 'B', 'AM', 'AN', 'AM', '\\dfrac{1}{4}'), `Diện tích tam giác ABM là: ${kqS(nhanTi(S, 4), u)}`, `Vì BM gấp đôi MC nên ${phanCanh('BC', 2, 1, 'BM', 2)}`, chungCao('ABM', 'ABC', 'A', 'BC', 'BM', 'BC', '\\dfrac{2}{3}'), `Diện tích tam giác ABC là: ${kqS(nhanTi(SABM, Q(3, 2)), u)}`]
    const lg = loiGiai({ matChot: 'Đi ngược hai bước: tam giác ABN sang tam giác ABM (chung đường cao hạ từ B xuống AM), rồi tam giác ABM sang tam giác ABC (chung đường cao hạ từ A xuống BC).', buoc: ['Đổi "NM gấp 3 lần AN" thành AN bằng 1 phần trong 4 phần của AM.', 'Tam giác ABM gấp 4 lần tam giác ABN.', 'Đổi "BM gấp đôi MC" thành BM bằng 2 phần trong 3 phần của BC.', 'Diện tích tam giác ABM ứng với 2 phần: chia 2 rồi nhân 3 được diện tích tam giác ABC.'], chuY: 'AN là đoạn ngắn (1 phần), NM là đoạn dài (3 phần).', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { A: [3.6, 5.6], B: [0, 0], C: [10, 0] }, dung: [chia('M', 'B', 'C', Q(2, 3)), chia('N', 'A', 'M', Q(1, 4))], ve: ['AB', 'BC', 'CA', 'AM', 'BN'], nhan: [{ S: 'ABN', t: nS(S, u) }] })
    ds.push(mk(D, 'tren_doan_noi', nd, daS(hoi, u), lg, hinh))
  }

  // 27d — chuỗi ba tỉ số (như LL 2023 · 20, TX 2019 · 12) (3)
  {
    const u = 'cm', S = 4, SMNC = nhanQ(S, 3), SMBC = nhanQ(SMNC, 3), hoi = chiaQ(SMBC, Q(3, 4))
    const nd = `Cho tam giác ABC. Trên cạnh AB lấy điểm M sao cho MB gấp 3 lần AM, trên cạnh BC lấy điểm N sao cho BN gấp đôi NC. Nối M với C, trên đoạn MC lấy điểm P sao cho MP gấp đôi PC (như hình vẽ). Biết diện tích tam giác NPC là ${dt(S, u)}. Tính diện tích tam giác ABC.`
    const dong = [`Vì MP gấp đôi PC nên ${phanCanh('MC', 2, 1, 'PC', 1)}`, chungCao('NPC', 'MNC', 'N', 'MC', 'PC', 'MC', '\\dfrac{1}{3}'), `Diện tích tam giác MNC là: ${kqS(nhanTi(S, 3), u)}`,
      `Vì BN gấp đôi NC nên ${phanCanh('BC', 2, 1, 'NC', 1)}`, chungCao('MNC', 'MBC', 'M', 'BC', 'NC', 'BC', '\\dfrac{1}{3}'), `Diện tích tam giác MBC là: ${kqS(nhanTi(SMNC, 3), u)}`,
      `Vì MB gấp 3 lần AM nên ${phanCanh('AB', 3, 1, 'MB', 3)}`, chungCao('MBC', 'ABC', 'C', 'AB', 'MB', 'AB', '\\dfrac{3}{4}'), `Diện tích tam giác ABC là: ${kqS(nhanTi(SMBC, Q(4, 3)), u)}`]
    const lg = loiGiai({ matChot: 'Đi ngược từ tam giác NPC về tam giác ABC qua dãy tam giác NPC, MNC, MBC, ABC; mỗi bước hai tam giác chung đỉnh và hai đáy nằm trên cùng một đường thẳng.', buoc: ['Đổi "MP gấp đôi PC" thành PC bằng $\\dfrac{1}{3}$ MC; tam giác MNC gấp 3 lần tam giác NPC (chung đường cao hạ từ N).', 'Đổi "BN gấp đôi NC" thành NC bằng $\\dfrac{1}{3}$ BC; tam giác MBC gấp 3 lần tam giác MNC (chung đường cao hạ từ M).', 'Đổi "MB gấp 3 lần AM" thành MB bằng $\\dfrac{3}{4}$ AB; tam giác MBC bằng $\\dfrac{3}{4}$ tam giác ABC (chung đường cao hạ từ C).', 'Tính ngược ra diện tích tam giác ABC.'], chuY: 'Đề cho MP, BN, MB nhưng các tam giác dùng đáy PC, NC, MB — đổi đúng đoạn trước khi lập tỉ số.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { A: [3.6, 6], B: [0, 0], C: [10, 0] }, dung: [chia('M', 'A', 'B', Q(1, 4)), chia('N', 'B', 'C', Q(2, 3)), chia('P', 'M', 'C', Q(2, 3))], ve: ['AB', 'BC', 'CA', 'MC', 'NP'], nhan: [{ S: 'NPC', t: nS(S, u) }] })
    ds.push(mk(D, 'chuoi_ba', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'dm', S = 84, SMBC = nhanQ(S, Q(1, 2)), SMNC = nhanQ(SMBC, Q(1, 2)), hoi = nhanQ(SMNC, Q(2, 3))
    const nd = `Cho tam giác ABC có diện tích ${dt(S, u)}. M là trung điểm của cạnh AB, N là điểm chính giữa cạnh BC. Nối M với C, trên đoạn MC lấy điểm P sao cho PC gấp đôi MP (như hình vẽ). Tính diện tích tam giác NPC.`
    const dong = ['Vì M là trung điểm của AB nên $MB=\\dfrac{1}{2}\\times AB$.', chungCao('MBC', 'ABC', 'C', 'AB', 'MB', 'AB', '\\dfrac{1}{2}'), `Diện tích tam giác MBC là: ${kqS(nhanTi(S, Q(1, 2)), u)}`,
      'Vì N là điểm chính giữa cạnh BC nên $NC=\\dfrac{1}{2}\\times BC$.', chungCao('MNC', 'MBC', 'M', 'BC', 'NC', 'BC', '\\dfrac{1}{2}'), `Diện tích tam giác MNC là: ${kqS(nhanTi(SMBC, Q(1, 2)), u)}`,
      `Vì PC gấp đôi MP nên ${phanCanh('MC', 2, 1, 'PC', 2)}`, chungCao('NPC', 'MNC', 'N', 'MC', 'PC', 'MC', '\\dfrac{2}{3}'), `Diện tích tam giác NPC là: ${kqS(nhanTi(SMNC, Q(2, 3)), u)}`]
    const lg = loiGiai({ matChot: 'Đi xuôi từ tam giác ABC đến tam giác NPC qua dãy ABC, MBC, MNC, NPC; mỗi bước hai tam giác chung đỉnh, hai đáy nằm trên cùng một đường thẳng.', buoc: ['M là trung điểm của AB: tam giác MBC bằng một nửa tam giác ABC (chung đường cao hạ từ C).', 'N là điểm chính giữa BC: tam giác MNC bằng một nửa tam giác MBC (chung đường cao hạ từ M).', 'Đổi "PC gấp đôi MP" thành PC bằng $\\dfrac{2}{3}$ MC: tam giác NPC bằng $\\dfrac{2}{3}$ tam giác MNC (chung đường cao hạ từ N).'], chuY: 'PC là đoạn dài (2 phần) vì PC gấp đôi MP.', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { A: [6.2, 5.8], B: [0, 0], C: [10, 0] }, dung: [chia('M', 'A', 'B', Q(1, 2)), chia('N', 'B', 'C', Q(1, 2)), chia('P', 'M', 'C', Q(1, 3))], ve: ['AB', 'BC', 'CA', 'MC', 'NP'], to: ['NPC'] })
    ds.push(mk(D, 'chuoi_ba', nd, daS(hoi, u), lg, hinh))
  }
  {
    const u = 'm', S = 16, rP = Q(2, 3), rN = Q(2, 5), rM = Q(3, 4), SMNC = chiaQ(S, rP), SMAC = chiaQ(SMNC, rN), hoi = chiaQ(SMAC, rM)
    const nd = `Cho tam giác ABC. Trên cạnh BC lấy điểm M sao cho CM gấp 3 lần BM, trên cạnh AC lấy điểm N sao cho $2\\times AN=3\\times CN$. Nối M với N, trên đoạn MN lấy điểm P sao cho PN gấp đôi MP (như hình vẽ). Biết diện tích tam giác PNC là ${dt(S, u)}. Tính diện tích tam giác ABC.`
    const dong = [`Vì PN gấp đôi MP nên ${phanCanh('MN', 2, 1, 'PN', 2)}`, chungCao('PNC', 'MNC', 'C', 'MN', 'PN', 'MN', ps(rP)), `Diện tích tam giác MNC là: ${kqS(nhanTi(S, Q(3, 2)), u)}`,
      'Nối A với M.', `Vì $2\\times AN=3\\times CN$ nên coi AN là 3 phần thì CN là 2 phần như thế, ${phanCanh('AC', 3, 2, 'CN', 2)}`, chungCao('MNC', 'MAC', 'M', 'AC', 'CN', 'AC', ps(rN)), `Diện tích tam giác MAC là: ${kqS(nhanTi(SMNC, Q(5, 2)), u)}`,
      `Vì CM gấp 3 lần BM nên ${phanCanh('BC', 3, 1, 'CM', 3)}`, chungCao('MAC', 'ABC', 'A', 'BC', 'CM', 'BC', ps(rM)), `Diện tích tam giác ABC là: ${kqS(nhanTi(SMAC, Q(4, 3)), u)}`]
    const lg = loiGiai({ matChot: 'Đi ngược từ tam giác PNC về tam giác ABC qua dãy PNC, MNC, MAC, ABC (nối A với M để có tam giác MAC); mỗi bước hai tam giác chung đỉnh, hai đáy nằm trên cùng một đường thẳng.', buoc: ['Đổi "PN gấp đôi MP" thành PN bằng $\\dfrac{2}{3}$ MN; tam giác PNC và tam giác MNC chung đường cao hạ từ C xuống MN: tính diện tích tam giác MNC.', 'Nối A với M; đổi "$2\\times AN=3\\times CN$" thành AN là 3 phần, CN là 2 phần, AC là 5 phần.', 'Tam giác MNC ứng với 2 phần trong 5 phần của tam giác MAC (chung đường cao hạ từ M): tính ngược ra diện tích tam giác MAC.', 'Đổi "CM gấp 3 lần BM" thành CM bằng $\\dfrac{3}{4}$ BC; tam giác MAC và tam giác ABC chung đường cao hạ từ A: tính ngược ra diện tích tam giác ABC.'], chuY: '$2\\times AN=3\\times CN$ thì AN dài hơn CN: AN là 3 phần, CN là 2 phần (không phải ngược lại).', dong, dapSo: daS(hoi, u) })
    const hinh = HINH({ goc: { A: [3.8, 6], B: [0, 0], C: [10, 0] }, dung: [chia('M', 'B', 'C', Q(1, 4)), chia('N', 'A', 'C', Q(3, 5)), chia('P', 'M', 'N', Q(1, 3))], ve: ['AB', 'BC', 'CA', 'MN', 'PC'], nhan: [{ S: 'PNC', t: nS(S, u) }] })
    ds.push(mk(D, 'chuoi_ba', nd, daS(hoi, u), lg, hinh))
  }
  return ds
}

// ============================================================================
// NDB03362 — hình thang có hai đường chéo cắt nhau (cánh bướm): tỉ số hai đáy ⇒ AO : OC ⇒ bốn tam giác
// ============================================================================
function sinh362() {
  const ds = [], D = DANG.B
  const tenTh = (t) => { const [a, b, c, d, o] = t; return { a, b, c, d, o, AB: a + b, CD: c + d, AC: a + c, BD: b + d, AO: a + o, OC: o + c, AOB: a + o + b, BOC: b + o + c, COB: c + o + b, COD: c + o + d, AOD: a + o + d, ABD: a + b + d, CBD: c + b + d, ABC: a + b + c, TH: a + b + c + d } }
  /** câu chữ nêu quan hệ hai đáy; trả cả dòng mở đầu Phần 2 (nếu cần) + chuỗi tỉ số dùng ở dòng 1 */
  function quanHe(n, dang, r, AB, CD) {
    if (dang === 'gap') return { chu: `đáy bé ${n.AB} và đáy lớn ${n.CD}, $${n.CD}=${r.d}\\times ${n.AB}$`, mo: [`Vì $${n.CD}=${r.d}\\times ${n.AB}$ nên $\\dfrac{${n.AB}}{${n.CD}}=${ps(r)}$.`], ti: ps(r) }
    if (dang === 'ti') return { chu: `hai đáy ${n.AB} và ${n.CD}, $\\dfrac{${n.AB}}{${n.CD}}=${ps(r)}$`, mo: [], ti: ps(r) }
    if (dang === 'bang') return { chu: `đáy bé ${n.AB} bằng $${ps(r)}$ đáy lớn ${n.CD}`, mo: [], ti: ps(r) }
    return { chu: `đáy bé ${doDai(n.AB, AB, '__u')}, đáy lớn ${doDai(n.CD, CD, '__u')}`, mo: [], ti: tiSo(AB, CD) }
  }
  const dongCao = (n, ti, r) => [`Tam giác ${n.ABD} và tam giác ${n.CBD} có đường cao bằng nhau (đều bằng chiều cao của hình thang ${n.TH}), suy ra $\\dfrac{S_{${n.ABD}}}{S_{${n.CBD}}}=\\dfrac{${n.AB}}{${n.CD}}=${ti}$`,
    `Hai tam giác này có chung đáy ${n.BD} nên đường cao hạ từ ${n.a} xuống ${n.BD} bằng $${ps(r)}$ đường cao hạ từ ${n.c} xuống ${n.BD}.`]
  const dAOOC = (n, r, qua) => qua === 'B' ? `Tam giác ${n.AOB} và tam giác ${n.COB} có chung đường cao hạ từ ${n.b} xuống ${n.AC}, suy ra $\\dfrac{${n.AO}}{${n.OC}}=\\dfrac{S_{${n.AOB}}}{S_{${n.COB}}}=${ps(r)}$`
    : `Tam giác ${n.AOD} và tam giác ${n.COD} có chung đường cao hạ từ ${n.d} xuống ${n.AC}, suy ra $\\dfrac{${n.AO}}{${n.OC}}=\\dfrac{S_{${n.AOD}}}{S_{${n.COD}}}=${ps(r)}$`
  const dBang = (n, u, v) => `Tam giác ${n.ABD} và tam giác ${n.ABC} có chung đáy ${n.AB}, hai đường cao hạ từ ${n.d} và từ ${n.c} xuống ${n.AB} bằng nhau, nên $S_{${n.ABD}}=S_{${n.ABC}}$. Cùng bớt $S_{${n.AOB}}$ thì $S_{${n.AOD}}=S_{${n.BOC}}${v == null ? '' : `=${so(v)}\\,(${u}^2)`}$`
  const buocChung = (n) => [`So hai tam giác ${n.ABD} và ${n.CBD}: cùng chiều cao hình thang nên tỉ số diện tích bằng tỉ số hai đáy; chúng chung đáy ${n.BD} nên suy ra tỉ số hai đường cao hạ từ ${n.a} và từ ${n.c} xuống ${n.BD}.`]
  const matChot = (n) => `Hai đường chéo chia hình thang thành bốn tam giác. Từ tỉ số hai đáy suy ra tỉ số hai đường cao hạ từ ${n.a} và ${n.c} xuống ${n.BD}, rồi tỉ số $${n.AO}:${n.OC}$; mỗi bước so hai tam giác chung đáy hoặc chung đường cao. Hai tam giác hai bên ${n.AOD} và ${n.BOC} có diện tích bằng nhau.`
  const chuY = (n) => `Hai tam giác ở hai bên (${n.AOD}, ${n.BOC}) bằng nhau; hai tam giác ở hai đáy (${n.AOB}, ${n.COD}) thì không bằng nhau. Mỗi bước chỉ so hai tam giác chung đáy hoặc chung đường cao.`
  /** tính 4 tam giác theo r = AB:CD từ tam giác `cho` có diện tích S; trả dòng Phần 2 theo đúng thứ tự suy luận */
  function giai(n, r, cho, S, u) {
    const V = {}, d = []
    const nt = (T, gocS, ti) => { const p = nhanTi(gocS, ti); V[T] = p.v; return `Diện tích tam giác ${n[T]} là: ${kqS(p, u)}` }
    if (cho === 'AOB') {
      V.AOB = q(S)
      d.push(`Tam giác ${n.AOB} và tam giác ${n.COB} có chung đáy ${n.o + n.b} nên tỉ số diện tích bằng tỉ số hai đường cao đó, suy ra $\\dfrac{S_{${n.AOB}}}{S_{${n.COB}}}=${ps(r)}$`, nt('BOC', S, Q(r.d, r.n)), dAOOC(n, r, 'B'))
      V.AOD = V.BOC; d.push(dBang(n, u, V.AOD))
      d.push(chungCao(n.COD, n.AOD, n.d, n.AC, n.OC, n.AO, ps(Q(r.d, r.n))), nt('COD', V.AOD, Q(r.d, r.n)))
    } else if (cho === 'AOD' || cho === 'BOC') {
      V.AOD = V.BOC = q(S)
      d.push(dBang(n, u, S).replace(`$S_{${n.AOD}}=S_{${n.BOC}}`, cho === 'AOD' ? `$S_{${n.BOC}}=S_{${n.AOD}}` : `$S_{${n.AOD}}=S_{${n.BOC}}`))
      d.push(`Tam giác ${n.AOB} và tam giác ${n.COB} có chung đáy ${n.o + n.b} nên tỉ số diện tích bằng tỉ số hai đường cao đó, suy ra $\\dfrac{S_{${n.AOB}}}{S_{${n.COB}}}=${ps(r)}$`, nt('AOB', S, r), dAOOC(n, r, 'B'))
      d.push(chungCao(n.COD, n.AOD, n.d, n.AC, n.OC, n.AO, ps(Q(r.d, r.n))), nt('COD', S, Q(r.d, r.n)))
    } else if (cho === 'COD') {
      V.COD = q(S)
      d.push(`Tam giác ${n.AOD} và tam giác ${n.COD} có chung đáy ${n.o + n.d} nên tỉ số diện tích bằng tỉ số hai đường cao đó, suy ra $\\dfrac{S_{${n.AOD}}}{S_{${n.COD}}}=${ps(r)}$`, nt('AOD', S, r), dAOOC(n, r, 'D'))
      V.BOC = V.AOD; d.push(dBang(n, u, V.AOD).replace(`$S_{${n.AOD}}=S_{${n.BOC}}`, `$S_{${n.BOC}}=S_{${n.AOD}}`))
      d.push(chungCao(n.AOB, n.BOC, n.b, n.AC, n.AO, n.OC, ps(r)), nt('AOB', V.BOC, r))
    }
    V.TH = congQ(congQ(V.AOB, V.BOC), congQ(V.COD, V.AOD))
    return { V, d }
  }
  const buocGiai = (n, cho) => cho === 'AOB'
    ? [`Tam giác ${n.AOB} và ${n.COB} chung đáy ${n.o + n.b}: tỉ số diện tích bằng tỉ số hai đường cao vừa tìm; tính diện tích tam giác ${n.BOC}.`, `Hai tam giác ${n.AOB}, ${n.COB} còn chung đường cao hạ từ ${n.b} xuống ${n.AC}, nên $${n.AO}:${n.OC}$ cũng bằng tỉ số đó.`, `Hai tam giác ${n.ABD} và ${n.ABC} bằng nhau; cùng bớt tam giác ${n.AOB} thì $S_{${n.AOD}}=S_{${n.BOC}}$.`, `Tam giác ${n.COD} và ${n.AOD} chung đường cao hạ từ ${n.d} xuống ${n.AC}: dùng $${n.OC}:${n.AO}$ tính diện tích tam giác ${n.COD}.`]
    : cho === 'COD'
      ? [`Tam giác ${n.AOD} và ${n.COD} chung đáy ${n.o + n.d}: tỉ số diện tích bằng tỉ số hai đường cao vừa tìm; tính diện tích tam giác ${n.AOD}, suy ra cả $${n.AO}:${n.OC}$.`, `Hai tam giác ${n.ABD} và ${n.ABC} bằng nhau; cùng bớt tam giác ${n.AOB} thì $S_{${n.BOC}}=S_{${n.AOD}}$.`, `Tam giác ${n.AOB} và ${n.BOC} chung đường cao hạ từ ${n.b} xuống ${n.AC}: dùng $${n.AO}:${n.OC}$ tính diện tích tam giác ${n.AOB}.`]
      : [`Hai tam giác ${n.ABD} và ${n.ABC} bằng nhau; cùng bớt tam giác ${n.AOB} thì $S_{${n.AOD}}=S_{${n.BOC}}$.`, `Tam giác ${n.AOB} và ${n.COB} chung đáy ${n.o + n.b}: tính diện tích tam giác ${n.AOB}; chúng còn chung đường cao hạ từ ${n.b} xuống ${n.AC} nên biết $${n.AO}:${n.OC}$.`, `Tam giác ${n.COD} và ${n.AOD} chung đường cao hạ từ ${n.d} xuống ${n.AC}: tính diện tích tam giác ${n.COD}.`]
  const hinhTh = (n, r, nhan, to) => { const g = gocThang(r); return HINH({ loai: 'thang', goc: { [n.a]: g.A, [n.b]: g.B, [n.c]: g.C, [n.d]: g.D }, dung: [giao(n.o, n.a, n.c, n.b, n.d)], ve: [n.AB, n.b + n.c, n.CD, n.d + n.a, n.AC, n.BD], nhan, to }) }
  const chu = (n, o, qh) => `Cho hình thang ${n.TH} có ${qh.chu.replaceAll('__u', o.u)}. Hai đường chéo ${n.AC} và ${n.BD} cắt nhau tại ${n.o} (như hình vẽ).`
  const nhanDay = (n, o) => (o.dang === 'do' ? [{ d: n.AB, t: nD(o.AB, o.u) }, { d: n.CD, t: nD(o.CD, o.u) }] : [])

  // 362a — biết tỉ số hai đáy + S tam giác AOB → S hình thang (4)
  for (const o of [
    { ten: 'ABCDO', dang: 'gap', r: Q(1, 3), S: 5, u: 'cm' },
    { ten: 'MNPQO', dang: 'ti', r: Q(2, 3), S: 16, u: 'dm' },
    { ten: 'ABCDI', dang: 'bang', r: Q(3, 5), S: 27, u: 'cm' },
    { ten: 'EGHKO', dang: 'do', AB: 6, CD: 10, S: 9, u: 'dm' },
  ]) {
    const n = tenTh(o.ten), r = o.r ?? chiaQ(o.AB, o.CD), qh = quanHe(n, o.dang, r, o.AB, o.CD), { V, d } = giai(n, r, 'AOB', o.S, o.u)
    const nd = `${chu(n, o, qh)} Biết diện tích tam giác ${n.AOB} là ${dt(o.S, o.u)}. Tính diện tích hình thang ${n.TH}.`
    const dong = [...qh.mo, ...dongCao(n, qh.ti, r), ...d, `Diện tích hình thang ${n.TH} là: ${kqS(pt(`${so(V.AOB)}+${so(V.BOC)}+${so(V.AOD)}+${so(V.COD)}`, V.TH), o.u)}`]
    const lg = loiGiai({ matChot: matChot(n), buoc: [...buocChung(n), ...buocGiai(n, 'AOB'), 'Cộng diện tích bốn tam giác.'].slice(0, 6), chuY: chuY(n), dong, dapSo: daS(V.TH, o.u) })
    ds.push(mk(D, 'canh_buom_S_thang', nd, daS(V.TH, o.u), lg, hinhTh(n, r, [{ S: n.AOB, t: nS(o.S, o.u) }, ...nhanDay(n, o)], [])))
  }
  // 362b — hai ý (như ME 11.9) (3)
  for (const o of [
    { ten: 'ABCDO', dang: 'ti', r: Q(3, 4), S: 36, u: 'cm', y: ['COD', 'TH'] },
    { ten: 'ABCDO', dang: 'gap', r: Q(1, 2), S: 7.5, u: 'm', y: ['AOD', 'TH'] },
    { ten: 'MNPQI', dang: 'bang', r: Q(4, 5), S: 32, u: 'dm', y: ['COD', 'TH'] },
  ]) {
    const n = tenTh(o.ten), r = o.r, qh = quanHe(n, o.dang, r), { V, d } = giai(n, r, 'AOB', o.S, o.u)
    const hoiChu = (T) => (T === 'TH' ? `diện tích hình thang ${n.TH}` : `diện tích tam giác ${n[T]}`)
    const nd = `${chu(n, o, qh)} Biết diện tích tam giác ${n.AOB} là ${dt(o.S, o.u)}.\na) Tính ${hoiChu(o.y[0])}.\nb) Tính ${hoiChu(o.y[1])}.`
    const dong = [...qh.mo, ...dongCao(n, qh.ti, r), ...d, `b) Diện tích hình thang ${n.TH} là: ${kqS(pt(`${so(V.AOB)}+${so(V.BOC)}+${so(V.AOD)}+${so(V.COD)}`, V.TH), o.u)}`]
    const iA = dong.findIndex((x) => (o.y[0] === 'COD' ? x.startsWith(`Diện tích tam giác ${n.COD} là:`) : x.startsWith(`Tam giác ${n.ABD} và tam giác ${n.ABC}`)))
    dong[iA] = `a) ${dong[iA]}`
    const da = `a) ${daS(V[o.y[0]], o.u)}; b) ${daS(V.TH, o.u)}`
    const lg = loiGiai({ matChot: matChot(n), buoc: [...buocChung(n), ...buocGiai(n, 'AOB'), 'Cộng diện tích bốn tam giác được diện tích hình thang.'].slice(0, 6), chuY: chuY(n), dong, dapSo: da })
    ds.push(mk(D, 'canh_buom_hai_y', nd, da, lg, hinhTh(n, r, [{ S: n.AOB, t: nS(o.S, o.u) }], []), true))
  }
  // 362c — biết tỉ số hai đáy + S tam giác hai bên / tam giác đáy lớn (4)
  for (const o of [
    { ten: 'ABCDO', dang: 'gap', r: Q(1, 2), cho: 'AOD', S: 20, hoi: 'TH', u: 'cm' },
    { ten: 'ABCDO', dang: 'ti', r: Q(3, 5), cho: 'COD', S: 50, hoi: 'AOB', u: 'dm' },
    { ten: 'MNPQO', dang: 'do', AB: 8, CD: 12, cho: 'BOC', S: 36, hoi: 'TH', u: 'cm' },
    { ten: 'ABCDO', dang: 'bang', r: Q(2, 3), cho: 'COD', S: 72, hoi: 'TH', u: 'm', ruong: true },
  ]) {
    const n = tenTh(o.ten), r = o.r ?? chiaQ(o.AB, o.CD), qh = quanHe(n, o.dang, r, o.AB, o.CD), { V, d } = giai(n, r, o.cho, o.S, o.u)
    const hoi = V[o.hoi]
    let nd
    if (o.ruong) nd = `Một thửa ruộng hình thang ${n.TH} có ${qh.chu}. Hai bờ ruộng chạy theo hai đường chéo ${n.AC} và ${n.BD}, cắt nhau tại ${n.o} (như hình vẽ). Biết phần ruộng tam giác ${n.COD} có diện tích ${dt(o.S, o.u)}. Tính diện tích cả thửa ruộng ${n.TH}.`
    else nd = `${chu(n, o, qh)} Biết diện tích tam giác ${n[o.cho]} là ${dt(o.S, o.u)}. Tính ${o.hoi === 'TH' ? `diện tích hình thang ${n.TH}` : `diện tích tam giác ${n[o.hoi]}`}.`
    const dong = [...qh.mo, ...dongCao(n, qh.ti, r), ...d]
    if (o.hoi === 'TH') dong.push(`Diện tích ${o.ruong ? 'thửa ruộng' : 'hình thang'} ${n.TH} là: ${kqS(pt(`${so(V.AOB)}+${so(V.BOC)}+${so(V.AOD)}+${so(V.COD)}`, V.TH), o.u)}`)
    const lg = loiGiai({ matChot: matChot(n), buoc: [...buocChung(n), ...buocGiai(n, o.cho), ...(o.hoi === 'TH' ? ['Cộng diện tích bốn tam giác.'] : [])].slice(0, 6), chuY: chuY(n), dong, dapSo: daS(hoi, o.u) })
    ds.push(mk(D, 'canh_buom_biet_tg', nd, daS(hoi, o.u), lg, hinhTh(n, r, [{ S: n[o.cho], t: nS(o.S, o.u) }, ...nhanDay(n, o)], o.hoi === 'TH' ? [] : [n[o.hoi]])))
  }
  // 362d — biết S hình thang + tỉ số hai đáy → từng tam giác (đổi về số phần bằng nhau) (4)
  for (const o of [
    { ten: 'ABCDO', dang: 'ti', r: Q(2, 3), S: 100, hoi: ['AOB'], u: 'cm' },
    { ten: 'ABCDI', dang: 'gap', r: Q(1, 3), S: 64, hoi: ['COD'], u: 'dm' },
    { ten: 'MNPQO', dang: 'do', AB: 6, CD: 9, S: 75, hoi: ['AOD'], u: 'm' },
    { ten: 'ABCDO', dang: 'bang', r: Q(3, 4), S: 147, hoi: ['AOB', 'COD'], u: 'cm' },
  ]) {
    const n = tenTh(o.ten), r = o.r ?? chiaQ(o.AB, o.CD), qh = quanHe(n, o.dang, r, o.AB, o.CD), p = r.n, qq = r.d
    const pAOB = p * p, pBOC = p * qq, pCOD = qq * qq, tongP = pAOB + 2 * pBOC + pCOD, mot = chiaQ(o.S, tongP)
    const PH = { AOB: pAOB, BOC: pBOC, AOD: pBOC, COD: pCOD }
    const nd = `Cho hình thang ${n.TH} có ${qh.chu.replaceAll('__u', o.u)}, diện tích hình thang ${n.TH} là ${dt(o.S, o.u)}. Hai đường chéo ${n.AC} và ${n.BD} cắt nhau tại ${n.o} (như hình vẽ).${o.hoi.length === 1 ? ` Tính diện tích tam giác ${n[o.hoi[0]]}.` : `\na) Tính diện tích tam giác ${n[o.hoi[0]]}.\nb) Tính diện tích tam giác ${n[o.hoi[1]]}.`}`
    const phep = (a) => (p === 1 ? `${a}\\times ${qq}` : `${a}:${p}\\times ${qq}`)
    const dong = [...qh.mo, ...dongCao(n, qh.ti, r),
      `Tam giác ${n.AOB} và tam giác ${n.COB} có chung đáy ${n.o + n.b} nên tỉ số diện tích bằng tỉ số hai đường cao đó, suy ra $\\dfrac{S_{${n.AOB}}}{S_{${n.COB}}}=${ps(r)}$`, dAOOC(n, r, 'B'), dBang(n, o.u, null),
      chungCao(n.AOD, n.COD, n.d, n.AC, n.AO, n.OC, ps(r)),
      `Coi diện tích tam giác ${n.AOB} là ${pAOB} phần thì diện tích tam giác ${n.BOC} là $${phep(pAOB)}=${pBOC}$ (phần), diện tích tam giác ${n.AOD} cũng là ${pBOC} phần, diện tích tam giác ${n.COD} là $${phep(pBOC)}=${pCOD}$ (phần).`,
      `Diện tích hình thang ${n.TH} ứng với số phần bằng nhau là: $${pAOB}+${pBOC}+${pBOC}+${pCOD}=${tongP}$ (phần)`,
      `Diện tích một phần là: ${kqS(pt(`${so(o.S)}:${tongP}`, mot), o.u)}`]
    const kqY = o.hoi.map((T) => nhanQ(mot, PH[T]))
    o.hoi.forEach((T, i) => dong.push(`${o.hoi.length > 1 ? (i ? 'b) ' : 'a) ') : ''}Diện tích tam giác ${n[T]} là: ${kqS(pt(`${so(mot)}\\times ${PH[T]}`, kqY[i]), o.u)}`))
    const da = o.hoi.length === 1 ? daS(kqY[0], o.u) : `a) ${daS(kqY[0], o.u)}; b) ${daS(kqY[1], o.u)}`
    const lg = loiGiai({
      matChot: `Biết diện tích cả hình thang nên đổi bốn tam giác ra số phần bằng nhau: từ tỉ số hai đáy suy ra tỉ số giữa các tam giác kề nhau (chung đáy hoặc chung đường cao), hai tam giác hai bên bằng nhau.`,
      buoc: [...buocChung(n), `Suy ra $\\dfrac{S_{${n.AOB}}}{S_{${n.COB}}}=${ps(r)}$ (chung đáy ${n.o + n.b}), rồi $${n.AO}:${n.OC}=${p}:${qq}$ (chung đường cao hạ từ ${n.b} xuống ${n.AC}).`, `Hai tam giác hai bên ${n.AOD} và ${n.BOC} bằng nhau; tam giác ${n.AOD} và ${n.COD} chung đường cao hạ từ ${n.d} xuống ${n.AC}.`, p === 1 ? `Coi tam giác ${n.AOB} là 1 phần, tính số phần của ba tam giác còn lại; cộng số phần, tìm giá trị một phần.` : `Chọn số phần của tam giác ${n.AOB} là ${pAOB} (chia hết cho ${p}) để mọi tam giác đều là số phần tự nhiên; cộng số phần, tìm giá trị một phần.`, 'Nhân giá trị một phần với số phần của tam giác cần tìm.'],
      chuY: chuY(n), dong, dapSo: da,
    })
    ds.push(mk(D, 'canh_buom_tu_S', nd, da, lg, hinhTh(n, r, nhanDay(n, o), o.hoi.map((T) => n[T])), o.hoi.length > 1))
  }
  return ds
}

// ============================================================================
const lo = [...sinh25(), ...sinh26(), ...sinh27(), ...sinh362()]
const dem = {}
for (const c of lo) { dem[c.dang] = (dem[c.dang] || 0) + 1; c.id = `${TIEN_TO[c.dang]}-${String(dem[c.dang]).padStart(2, '0')}` }
for (const [d, k] of Object.entries(dem)) if (k !== 15) throw new Error(`dạng ${d} có ${k} câu, cần 15`)
if (new Set(lo.map((c) => c.noi_dung)).size !== lo.length) throw new Error('có đề trùng nhau')
const ra = lo.map(({ id, dang, mau, loai_cau, noi_dung, dap_an, loi_giai, hinh }) => ({ id, dang, mau, loai_cau, noi_dung, dap_an, loi_giai, hinh }))
const tep = process.argv[process.argv.indexOf('--ra') + 1]
if (process.argv.includes('--ra') && tep) { mkdirSync(dirname(tep), { recursive: true }); writeFileSync(tep, JSON.stringify(ra, null, 1)); console.log(`✔ ${ra.length} câu → ${tep}`) }
const bang = {}; for (const c of ra) bang[`${c.dang} ${c.mau}`] = (bang[`${c.dang} ${c.mau}`] || 0) + 1
console.table(bang)
