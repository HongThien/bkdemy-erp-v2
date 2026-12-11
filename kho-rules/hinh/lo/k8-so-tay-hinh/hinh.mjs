// Hình vẽ bằng code cho SỔ TAY HÌNH 8 (14 bài của "Sổ tay Hình 8" — sổ tay bài tập trên ERP) — Thùy 11/12.
// Mỗi bài MỘT hình riêng cho Ý CUỐI (ý nâng cao — ý duy nhất được giải). id = h8-<3 số cuối mã bài HHB…>.
// Luật hình (spec-so-tay-kien-thuc.md §4): vẽ bằng code, không cắt ảnh; tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường);
//  · hình = lời dẫn chung của bài + đúng phần ý cuối dùng. Phần của lời dẫn mà ý cuối không dùng: nét mảnh nhạt. Giả thiết riêng của ý trước mà ý cuối không dùng: bỏ.
//  · điều phải chứng minh tô ĐỎ; đường kẻ thêm trong lời giải = nét đứt đỏ; vuông góc / đoạn bằng nhau / góc bằng nhau mà lời giải dùng thì ký hiệu.
// Toạ độ viết theo TOÁN (y hướng lên), tính từ hình học thật (chân đường vuông góc, giao điểm, trung điểm) rồi mới đổi sang toạ độ màn hình.
// Tam giác vuông tại A: AB đứng, AC ngang (Thùy 23/10). Tam giác thường: lệch hẳn, không cân.
import { boHinh, kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b', NHAT = '#9db4cc'
const giua = (p, q, t = 0.5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const doiXung = (p, o) => [2 * o[0] - p[0], 2 * o[1] - p[1]]
// Chân đường vuông góc hạ từ p xuống đường thẳng ab.
const chan = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [a[0] + d[0] * t, a[1] + d[1] * t] }
// Giao điểm hai đường thẳng ab và cd.
const cat = (a, b, c, d) => {
  const m = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0])
  const u = a[0] * b[1] - a[1] * b[0], v = c[0] * d[1] - c[1] * d[0]
  return [(u * (c[0] - d[0]) - (a[0] - b[0]) * v) / m, (u * (c[1] - d[1]) - (a[1] - b[1]) * v) / m]
}
const keo = (a, b, t) => [b[0] + (b[0] - a[0]) * t, b[1] + (b[1] - a[1]) * t]   // kéo dài đoạn ab qua b thêm t lần độ dài
const vuongGoc = (p, q, r) => Math.abs((p[0] - q[0]) * (r[0] - q[0]) + (p[1] - q[1]) * (r[1] - q[1])) < 1e-9   // góc pqr vuông?
const thangHang = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])) < 1e-9
const kiem = (dung, loi) => { if (!dung) throw new Error('Hình sai dữ kiện: ' + loi) }

// Bộ vẽ theo toạ độ toán. P = { tên: [x, y] }; them = điểm không tên cần nằm trong khung. Hình tự co vừa khung rong × cao (đơn vị vẽ).
function ve(P, { rong = 290, cao = 290, le = 24, them = [] } = {}) {
  const tat = [...Object.values(P), ...them]
  const x0 = Math.min(...tat.map((p) => p[0])), x1 = Math.max(...tat.map((p) => p[0])), y0 = Math.min(...tat.map((p) => p[1])), y1 = Math.max(...tat.map((p) => p[1]))
  const s = Math.min((rong - 2 * le) / (x1 - x0), (cao - 2 * le) / (y1 - y0))
  const T = (p) => [le + (p[0] - x0) * s, le + (y1 - p[1]) * s]
  const W = Math.round((x1 - x0) * s + 2 * le), H = Math.round((y1 - y0) * s + 2 * le)
  const h = boHinh({ mau: XANH })
  const dv = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d] }
  const b = {
    doan(p, q, o = {}) { h.doan(T(p), T(q), { day: 1.4, ...o }); return b },
    dam(p, q, o = {}) { return b.doan(p, q, { day: 2, ...o }) },                         // cạnh của hình chính
    nhat(p, q) { return b.doan(p, q, { mau: NHAT, day: 1.1 }) },                         // lời dẫn mà ý cuối không dùng
    do(p, q, o = {}) { return b.doan(p, q, { mau: DO, day: 2, ...o }) },                 // điều phải chứng minh
    net(p, q) { return b.doan(p, q, { mau: DO, dut: true, day: 1.5 }) },                 // đường kẻ thêm trong lời giải
    daGiac(ds, o = {}) { ds.forEach((p, i) => b.dam(p, ds[(i + 1) % ds.length], o)); return b },
    // Dấu góc vuông tại p giữa hai hướng p→q1, p→q2.
    vuong(p, q1, q2, mau = XANH, k = 7) {
      const tp = T(p), u = dv(tp, T(q1)), v = dv(tp, T(q2))
      const a = [tp[0] + u[0] * k, tp[1] + u[1] * k], c = [tp[0] + v[0] * k, tp[1] + v[1] * k], g = [a[0] + v[0] * k, a[1] + v[1] * k]
      h.doan(a, g, { mau, day: 1.2 }).doan(g, c, { mau, day: 1.2 }); return b
    },
    // n gạch nhỏ giữa đoạn pq (cùng số gạch = bằng nhau).
    gach(p, q, n = 1, mau = XANH) {
      const tp = T(p), tq = T(q), m = giua(tp, tq), u = dv(tp, tq), v = [-u[1], u[0]]
      for (let i = 0; i < n; i++) {
        const t = (i - (n - 1) / 2) * 3.4, c = [m[0] + u[0] * t, m[1] + u[1] * t]
        h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
      }
      return b
    },
    // Cung đánh dấu góc q1-p-q2 (n cung = n nét; các góc bằng nhau cùng số nét).
    goc(p, q1, q2, n = 1, mau = XANH, r = 15) {
      const tp = T(p), t1 = T(q1), t2 = T(q2)
      const a1 = Math.atan2(t1[1] - tp[1], t1[0] - tp[0]); let d = Math.atan2(t2[1] - tp[1], t2[0] - tp[0]) - a1
      while (d > Math.PI) d -= 2 * Math.PI
      while (d < -Math.PI) d += 2 * Math.PI
      for (let i = 0; i < n; i++) {
        const rr = r + i * 3.2
        h.duong(Array.from({ length: 19 }, (_, k) => [tp[0] + rr * Math.cos(a1 + d * k / 18), tp[1] + rr * Math.sin(a1 + d * k / 18)]), { mau, day: 1.2 })
      }
      return b
    },
    // Các điểm có tên: "A:200 B:90 …" = tên:hướng ưu tiên (độ, 0 = phải, 90 = lên); thêm "!" sau tên ⇒ tô đỏ.
    diem(ds) {
      for (const muc of ds.trim().split(/\s+/)) {
        const [t, g] = muc.split(':'), ten = t.replace('!', '')
        h.diem(T(P[ten]), ten, { huong: g == null ? null : Number(g), mau: t.endsWith('!') ? DO : XANH })
      }
      return b
    },
    ten(p, chu, huong, mau = XANH) { h.ten(T(p), chu, { huong, mau }); return b },
    xong() {
      const svg = h.svg([0, 0, W, H], W, [W / 2, H / 2], 15 * Math.max(1, W / 297))
      const w = Math.max(26, Math.min(44, Math.round(W * 0.148)))                          // bề rộng hình = % cột chữ, theo bề rộng khung vẽ
      return svg.replace('<svg ', `<svg data-w="${w}" data-tl="${(H / W).toFixed(4)}" `)
    },
  }
  return b
}

const H8 = {}

// ───────── 1.1 Trung tuyến ứng với cạnh huyền ─────────

// HHB000941 — ABC cân tại B; H, M trung điểm AC, BC; K: M trung điểm HK; CE ⊥ AK, N trung điểm EA. CM BN ⊥ CN.
{
  const A = [-1.3, 0], C = [1.3, 0], B = [0, 2], H = [0, 0], M = giua(B, C), K = doiXung(H, M), E = chan(C, A, K), N = giua(A, E)
  kiem(vuongGoc(B, N, C), '941 BN ⊥ CN')
  H8['h8-941'] = ve({ A, B, C, H, M, K, E, N })
    .daGiac([A, B, C]).doan(B, H).doan(B, K).doan(K, C).doan(H, K).doan(A, K).doan(C, E).vuong(E, C, A)
    .net(H, N).net(N, M).do(N, B).do(N, C).vuong(N, B, C, DO, 9)
    .gach(A, H).gach(H, C).gach(A, N, 2).gach(N, E, 2)
    .diem('A:200 B:90 C:-20 H:-90 M:0 K:30 E:110 N:120').xong()
}

// HHB001023 — hình vuông ABCD, M ∈ BD (MB < MD), MN ⊥ AB, MP ⊥ AD, Q = PM ∩ BC; AE ⊥ QN. CM góc BEP = 90°.
{
  const A = [0, 4], B = [4, 4], C = [4, 0], D = [0, 0], M = [2.55, 2.55], N = [2.55, 4], P = [0, 2.55], Q = [4, 2.55], E = chan(A, Q, N), I = giua(A, Q)
  kiem(vuongGoc(B, E, P) && thangHang(B, I, P), '1023 góc BEP')
  H8['h8-023'] = ve({ A, B, C, D, M, N, P, Q, E, I })
    .daGiac([A, B, C, D]).doan(B, D).doan(M, N).doan(P, Q).vuong(N, M, A).vuong(P, M, A)
    .doan(Q, E).doan(A, E).vuong(E, A, Q)
    .net(A, Q).net(B, P).net(E, I).do(E, B).do(E, P).vuong(E, B, P, DO, 11)
    .diem('A:180 B:20 C:-20 D:200 M:-60 N:-110 P:180 Q:0 E:100 I:-90').xong()
}

// HHB001055 — ABC vuông tại A (AB < AC), E trung điểm BC, EF ⊥ AB, ED ⊥ AC; K: D trung điểm EK; O = AE ∩ DF; EM ⊥ AK. CM góc DMF = 90°.
{
  const A = [0, 0], B = [0, 3], C = [4, 0], E = giua(B, C), F = [0, 1.5], D = [2, 0], K = doiXung(E, D), O = giua(A, E), M = chan(E, A, K)
  kiem(vuongGoc(D, M, F) && thangHang(D, O, F), '1055 góc DMF')
  H8['h8-055'] = ve({ A, B, C, E, F, D, K, O, M })
    .daGiac([A, B, C]).doan(E, F).doan(E, K).vuong(F, E, A).vuong(D, E, C).doan(A, E).doan(A, K).doan(C, K).doan(D, F)
    .doan(E, M).vuong(M, E, K)
    .net(M, O).do(M, D).do(M, F).vuong(M, D, F, DO, 10)
    .gach(O, A).gach(O, E).gach(O, D).gach(O, F)
    .diem('A:180 B:90 C:0 E:45 F:180 D:-60 K:-90 O:90 M:-135').xong()
}

// HHB001018 — ABC vuông tại A (AB < AC), đường cao AH, D đối xứng A qua H; đường qua D ∥ AB cắt BC, AC tại M, N; I trung điểm MC. CM góc HNI = 90°.
{
  const A = [0, 0], B = [0, 2.4], C = [4, 0], H = chan(A, B, C), D = doiXung(A, H), N = [D[0], 0], M = cat(D, N, B, C), I = giua(M, C)
  kiem(vuongGoc(H, N, I), '1018 góc HNI')
  H8['h8-018'] = ve({ A, B, C, H, D, M, N, I })
    .daGiac([A, B, C]).doan(A, D).vuong(H, A, C).doan(D, N).vuong(N, A, D)
    .do(N, H).do(N, I).vuong(N, H, I, DO, 10)
    .gach(H, A).gach(H, D).gach(H, N).gach(I, M, 2).gach(I, C, 2).gach(I, N, 2)
    .goc(A, N, H, 1, XANH, 20).goc(N, A, H, 1, XANH, 20).goc(C, N, I, 2, XANH, 22).goc(N, C, I, 2, XANH, 16)
    .diem('A:200 B:90 C:-20 H:150 D:60 M:160 N:-90 I:50').xong()
}

// ───────── 1.2 Trực tâm ─────────

// HHB000946 — ABC vuông tại A (AB < AC), trung tuyến AM, MD ⊥ AB, ME ⊥ AC; đường cao AH; HI = HA, HK = HB. CM AK ⊥ IC.
{
  const A = [0, 0], B = [0, 3], C = [4, 0], M = giua(B, C), D = [0, 1.5], E = [2, 0], H = chan(A, B, C), I = doiXung(A, H), K = doiXung(B, H)
  const J = cat(A, K, I, C), T = [K[0], 0]
  kiem(vuongGoc(A, J, C) && thangHang(I, K, T), '946 AK ⊥ IC')
  H8['h8-946'] = ve({ A, B, C, M, D, E, H, I, K })
    .nhat(A, M).nhat(M, D).nhat(M, E)
    .daGiac([A, B, C]).doan(A, I).vuong(H, A, C).doan(B, I).doan(I, K)
    .net(K, T).vuong(T, K, C, DO)
    .do(A, J).do(I, C).vuong(J, A, C, DO, 9)
    .gach(H, A).gach(H, I).gach(H, B, 2).gach(H, K, 2)
    .diem('A:200 B:160 C:-20 M:60 D:180 E:-90 H:120 I:60 K:-150').xong()
}

// HHB000950 — ABC vuông tại A, đường cao AH, HM ⊥ AB, HN ⊥ AC, O = AH ∩ MN; qua O: OE ∥ AC, OI ∥ AB (E, I ∈ BC); A trung điểm BD. CM HD ⊥ OC.
{
  const A = [0, 0], B = [0, 3], C = [3.7, 0], H = chan(A, B, C), M = [0, H[1]], N = [H[0], 0], O = giua(A, H)
  const I = cat(O, [O[0], 1], B, C), E = cat(O, [1, O[1]], B, C), D = doiXung(B, A), X = cat(H, D, O, C)
  kiem(vuongGoc(H, X, C) && Math.hypot(I[0] - giua(B, H)[0], I[1] - giua(B, H)[1]) < 1e-9, '950 HD ⊥ OC')
  H8['h8-950'] = ve({ A, B, C, H, M, N, O, I, E, D }, { rong: 270, cao: 330 })
    .nhat(O, E)
    .daGiac([A, B, C]).doan(A, D).doan(A, H).vuong(H, A, C).doan(H, M).doan(H, N).vuong(M, H, A).vuong(N, H, A).doan(M, N).doan(O, I)
    .net(A, I).do(H, D).do(O, C).vuong(X, D, C, DO, 8)
    .gach(B, I).gach(I, H).gach(A, B, 2).gach(A, D, 2)
    .diem('A:180 B:90 C:-20 H:60 M:180 N:-90 O:-170 I:50 E:60 D:-90').xong()
}

// HHB000952 — ABC vuông tại A (AB < AC), đường cao AH, HE ⊥ AB, HF ⊥ AC, O = AH ∩ EF; FD ⊥ BC; DK ⊥ AB. CM BF ⊥ KH.
{
  const A = [0, 0], B = [0, 3], C = [4.2, 0], H = chan(A, B, C), E = [0, H[1]], F = [H[0], 0], O = giua(A, H), D = chan(F, B, C), K = [0, D[1]]
  const P = cat(F, D, A, B), X = cat(B, F, K, H)
  kiem(vuongGoc(B, X, H) && vuongGoc(C, cat(C, P, B, F), B), '952 BF ⊥ KH')
  H8['h8-952'] = ve({ A, B, C, H, E, F, O, D, K, P }, { rong: 270 })
    .nhat(E, F)
    .daGiac([A, B, C]).doan(A, H).vuong(H, A, C).doan(H, E).doan(H, F).vuong(E, H, A).vuong(F, H, A).doan(F, D).vuong(D, F, C).doan(D, K).vuong(K, D, A)
    .net(F, P).net(A, P).net(P, C)
    .do(B, F).do(K, H).vuong(X, B, H, DO, 8)
    .diem('A:180 B:90 C:0 H:60 E:180 F:-60 O:-10 D:60 K:180 P:-90').xong()
}

// ───────── 1.3 Quan hệ song song ─────────

// HHB001042 — hình chữ nhật ABCD, BK ⊥ AC, M, N trung điểm AK, DC; CI ⊥ BM, CI cắt BK tại E. CM MN ⊥ BM.
{
  const A = [0, 3], B = [4.4, 3], C = [4.4, 0], D = [0, 0], K = chan(B, A, C), M = giua(A, K), N = giua(D, C), I = chan(C, B, M), E = cat(C, I, B, K)
  kiem(vuongGoc(N, M, B) && Math.abs(E[1] - M[1]) < 1e-9, '1042 MN ⊥ BM')
  H8['h8-042'] = ve({ A, B, C, D, K, M, N, I, E })
    .daGiac([A, B, C, D]).doan(A, C).doan(B, K).vuong(K, B, C).doan(C, I).vuong(I, C, B).doan(M, E)
    .do(M, N).do(M, B).vuong(M, N, B, DO, 9)
    .gach(A, M).gach(M, K).gach(D, N, 2).gach(N, C, 2)
    .diem('A:160 B:20 C:-20 D:200 K:-100 M:150 N:-90 I:80 E:-20').xong()
}

// ───────── 2.1 Thalès đảo ─────────

// HHB001038 — ABC nhọn, đường cao BD, CE; DF ⊥ AB, EG ⊥ AC. CM FG ∥ BC.
{
  const A = [1.15, 4.5], B = [0, 0], C = [4.1, 0], D = chan(B, A, C), E = chan(C, A, B), F = chan(D, A, B), G = chan(E, A, C)
  kiem(Math.abs(F[1] - G[1]) < 1e-9, '1038 FG ∥ BC')
  H8['h8-038'] = ve({ A, B, C, D, E, F, G })
    .dam(A, B).dam(A, C).doan(B, D).doan(C, E).vuong(D, B, C).vuong(E, C, B).doan(D, F).doan(E, G).vuong(F, D, A).vuong(G, E, A)
    .do(B, C).do(F, G)
    .diem('A:90 B:200 C:-20 D:20 E:170 F:170 G:20').xong()
}

// HHB000989 — ABC, M trung điểm BC, G ∈ AM: GA = 2GM; d qua G cắt AB, AC tại E, F; BH ∥ CK ∥ EF (H, K ∈ AM). Tích hai tỉ số = 1/4 ⇒ d ∥ BC.
{
  const A = [1.5, 3.9], B = [0, 0], C = [4.7, 0], M = giua(B, C), G = giua(A, M, 2 / 3), hd = [1, 0.27]
  const qua = (p) => [p[0] + hd[0], p[1] + hd[1]]
  const E = cat(G, qua(G), A, B), F = cat(G, qua(G), A, C), H = cat(B, qua(B), A, M), K = cat(C, qua(C), A, M)
  const E2 = cat(G, [G[0] + 1, G[1]], A, B), F2 = cat(G, [G[0] + 1, G[1]], A, C), dau = keo(E, F, 0.16)
  kiem(Math.hypot(giua(H, K)[0] - M[0], giua(H, K)[1] - M[1]) < 1e-9, '989 M trung điểm HK')
  H8['h8-989'] = ve({ A, B, C, M, G, E, F, H, K }, { them: [dau] })
    .daGiac([A, B, C]).doan(A, K).doan(keo(F, E, 0.1), dau).doan(B, H).doan(C, K)
    .net(keo(F2, E2, 0.08), keo(E2, F2, 0.08))
    .gach(B, M).gach(M, C)
    .ten(dau, 'd', 60)
    .diem('A:90 B:200 C:-20 M:-150 G:120 E:170 F:20 H:160 K:-90').xong()
}

// ───────── 3.1 Thẳng hàng ─────────

// HHB000982 — hình chữ nhật ABCD, O giao hai đường chéo, M nằm giữa O và B, ME = MA (E trên tia đối tia MA); H, F hình chiếu của E trên CB, DC; I = CE ∩ HF. CM M, H, F thẳng hàng.
{
  const A = [0, 3], B = [4, 3], C = [4, 0], D = [0, 0], O = giua(A, C), M = giua(O, B, 0.55), E = doiXung(A, M), H = chan(E, C, B), F = chan(E, D, C), I = giua(C, E)
  kiem(thangHang(M, H, F) && thangHang(H, I, F), '982 M, H, F thẳng hàng')
  H8['h8-982'] = ve({ A, B, C, D, O, M, E, H, F, I }, { rong: 330 })
    .daGiac([A, B, C, D]).doan(A, C).doan(B, D).doan(A, E).doan(C, F).doan(E, H).doan(E, F).vuong(H, E, C).vuong(F, E, C).doan(C, E)
    .do(M, F)
    .gach(A, M).gach(M, E).gach(I, C, 2).gach(I, E, 2)
    .diem('A:160 B:70 C:-110 D:200 O:-90 M:90 E:20 H:-160 F:-20 I:50').xong()
}

// ───────── 3.2 Trung điểm ─────────

// HHB000796 — ABC, I trung điểm BC, AD = DE = EC (D, E ∈ AC), F = BD ∩ AI. CM F trung điểm AI.
{
  const A = [1.3, 3.6], B = [0, 0], C = [4.7, 0], I = giua(B, C), D = giua(A, C, 1 / 3), E = giua(A, C, 2 / 3), F = cat(B, D, A, I)
  kiem(Math.hypot(F[0] - giua(A, I)[0], F[1] - giua(A, I)[1]) < 1e-9, '796 F trung điểm AI')
  H8['h8-796'] = ve({ A, B, C, I, D, E, F })
    .daGiac([A, B, C]).doan(A, I).doan(B, D).doan(I, E)
    .gach(A, D).gach(D, E).gach(E, C).gach(B, I, 2).gach(I, C, 2)
    .gach(A, F, 1, DO).gach(F, I, 1, DO)
    .diem('A:90 B:200 C:-20 I:-90 D:30 E:30 F!:170').xong()
}

// HHB000925 — hình chữ nhật ABCD (AB > BC), xy qua B ∥ AC cắt đường thẳng AD tại E; DH ⊥ AC cắt AB, EB tại F, K; CK cắt AB tại M. CM M trung điểm FB.
{
  const A = [0, 2.7], B = [4.4, 2.7], C = [4.4, 0], D = [0, 0], E = doiXung(D, A), H = chan(D, A, C), K = doiXung(D, H), F = cat(D, H, A, B), M = cat(C, K, A, B)
  const x = keo(B, E, 0.07), y = keo(E, B, 0.09)
  kiem(thangHang(E, K, B) && Math.hypot(M[0] - giua(F, B)[0], M[1] - giua(F, B)[1]) < 1e-9, '925 M trung điểm FB')
  H8['h8-925'] = ve({ A, B, C, D, E, H, K, F, M }, { them: [x, y] })
    .daGiac([A, B, C, D]).doan(A, C).doan(A, E).doan(x, y).doan(D, K).vuong(H, D, C).vuong(K, F, B).doan(C, K)
    .gach(A, E).gach(A, D).gach(H, D, 2).gach(H, K, 2)
    .goc(C, A, D, 1, XANH, 26).goc(C, A, K, 1, XANH, 30).goc(A, B, C, 1, XANH, 26).goc(K, M, B, 1, XANH, 14).goc(B, M, K, 1, XANH, 18)
    .gach(M, F, 1, DO).gach(M, B, 1, DO).gach(M, K, 1, DO)
    .ten(x, 'x', 180).ten(y, 'y', -90)
    .diem('A:180 B:20 C:-20 D:200 E:180 H:-110 K:80 F:-110 M!:-90').xong()
}

// ───────── 3.3 Tỉ số ─────────

// HHB000955 — ABC vuông tại B (BC > BA), M trung điểm AC, ME ⊥ BC, MD ⊥ AB; F: MF = ME (tia đối tia ME); I = BM ∩ AE, K = BF ∩ AE. Tính IK / FC.
{
  const B = [0, 0], A = [0, 3], C = [4.6, 0], M = giua(A, C), E = [M[0], 0], D = [0, M[1]], F = doiXung(E, M), I = cat(B, M, A, E), K = cat(B, F, A, E)
  kiem(Math.abs(Math.hypot(I[0] - K[0], I[1] - K[1]) / Math.hypot(F[0] - C[0], F[1] - C[1]) - 1 / 6) < 1e-9, '955 IK / FC = 1/6')
  H8['h8-955'] = ve({ A, B, C, M, E, D, F, I, K })
    .daGiac([A, B, C]).doan(E, F).doan(M, D).vuong(E, M, B).vuong(D, M, B).doan(A, F).doan(A, E).doan(B, M).doan(B, F)
    .do(F, C, { day: 2.4 }).do(I, K, { day: 2.6 })
    .gach(B, E).gach(E, C).gach(M, E, 2).gach(M, F, 2)
    .diem('A:180 B:200 C:-20 M:20 E:-90 D:180 F:60 I:-100 K:100').xong()
}

export const HINH_K8 = H8

// Chạy thẳng file này = kiểm tên điểm đè đường (phải 0 lỗi).
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('k8-so-tay-hinh/hinh.mjs')) {
  let loi = 0
  for (const [id, svg] of Object.entries(H8)) { const l = kiemSvg(svg); if (l.length) { loi += l.length; console.log(id, l) } }
  console.log(Object.keys(H8).length, 'hình ·', loi, 'lỗi nhãn')
}
