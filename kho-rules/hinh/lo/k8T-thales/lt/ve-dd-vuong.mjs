// ve-dd-vuong.mjs — 9 hình cho LÝ THUYẾT + VÍ DỤ bài HH00163 "Đồng dạng tam giác vuông, hệ thức lượng" khối 8T (05/12).
//   node kho-rules/hinh/lo/k8T-thales/lt/ve-dd-vuong.mjs        → kho-rules/hinh/lo/k8T-thales/lt/ra-dd/ddv_<ten>.png + .svg
// ddv_hai_tam_giac: ABC vuông tại A, A′B′C′ vuông tại A′ (k = 0,6) · ddv_ki_hieu: đường cao AH + kí hiệu b, c, h, b′, c′
// ddv_hai_duong_cao: tam giác nhọn, đường cao BE, CF cắt nhau tại H, đoạn EF · ddv_duong_cao (VD1: AB = 20, AC = 15, BC = 25)
// ddv_vd_ch_cgv (VD2: AB = 10, BC = 26; MN = 15, NP = 39) · ddv_vd_hinh_thang (VD3: AB = 4, AD = 6, CD = 9, AC cắt BD tại I — KHÔNG đánh dấu AC ⊥ BD)
// ddv_vd_hinh_thoi (VD4: AC = 30, BD = 16, OK ⊥ AB, DM ⊥ AB) · ddv_vd_truc_tam (VD5: AD, BE, CF, H, DE, EF — KHÔNG đánh dấu góc bằng nhau)
// ddv_vd_hinh_chieu (VD6: AH, HD ⊥ AB, HE ⊥ AC).
// Luật: tam giác vuông tại A ⇒ A góc dưới trái, AB thẳng đứng, AC nằm ngang; tam giác nhọn ⇒ A trên, BC nằm ngang; không vuông cân; hình chỉ vẽ DỮ KIỆN.
// Tên điểm KHÔNG đặt tay: bộ đặt nhãn dưới đây ghi nhận mọi nét (đoạn, ô vuông, cung) rồi thử 64 hướng × 7 khoảng cách quanh điểm,
// ưu tiên hướng ra xa tâm hình, lấy chỗ đầu tiên khung chữ không cắt nét, không chạm chấm, không chồng nhãn khác (cùng hình học với kiemSvg).
import { P, seg, dot, label, num, lerp, add, mul, foot, inter, dist, hinh, xuatTat, trongTam } from '../../../../../scripts/anh/ve_hinh_lib.mjs'
import { doanCatKhung } from '../../../../../scripts/anh/nhan_khong_de.mjs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const RA = join(dirname(fileURLToPath(import.meta.url)), 'ra-dd')
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const unit = (v) => { const l = Math.hypot(v.x, v.y); return P(v.x / l, v.y / l) }
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b))
const chk = (ten, dk) => { if (!dk) throw new Error('hình sai dữ kiện: ' + ten) }
const BE_RONG = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : 0.5), 0)

// ── cảnh: ghi nhận nét để đặt nhãn ──
function canh() {
  const net = [], cham = [], khung = [], ve = []
  const ghi = (a, b) => net.push([[a.x, a.y], [b.x, b.y]])
  const c = {
    doan(a, b) { ghi(a, b); ve.push(seg(a, b)); return c },
    vuong(v, p, q, s = 14) {                                  // ô vuông góc vuông tại v
      const u1 = unit(sub(p, v)), u2 = unit(sub(q, v)), a = add(v, mul(u1, s)), b = add(v, mul(u2, s)), m = add(a, mul(u2, s))
      ghi(a, m); ghi(m, b); ve.push(seg(a, m) + seg(m, b)); return c
    },
    diem(...ds) { for (const p of ds) { cham.push(p); ve.push(dot(p)) } return c },
    // nhãn: t = chữ, p = điểm, tam = tâm hình (hướng ưu tiên ra xa tâm) hoặc {huong: góc độ}, co = cỡ, dung = chữ đứng (số đo)
    nhan(p, t, tam, { co = 26, dung = false, rMin = 20 } = {}) {
      const w = BE_RONG(t.replace(/′/g, "'"), co)
      const g0 = typeof tam === 'number' ? tam * Math.PI / 180 : Math.atan2(p.y - tam.y, p.x - tam.x)
      const huong = Array.from({ length: 64 }, (_, i) => g0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 32))
      const RR = [rMin, rMin + 4, rMin + 8, rMin + 12, rMin + 16, rMin + 22, rMin + 28]
      const thu = [...huong.slice(0, 21).flatMap((g) => RR.map((r) => [r, g])), ...RR.flatMap((r) => huong.map((g) => [r, g]))]   // lượt 1: trong ±60° quanh hướng ưu tiên, mọi khoảng cách
      for (const [r, g] of thu) {
        const cx = p.x + r * Math.cos(g), cy = p.y + r * Math.sin(g)
        const y = cy + co * 0.27                               // đường chân sao cho tâm khung chữ = (cx, cy)
        const k = { x0: cx - w / 2, y0: y - co * 0.72, x1: cx + w / 2, y1: y + co * 0.18 }
        if (net.some(([a, b]) => doanCatKhung(a, b, k, 2.5))) continue
        if (cham.some((d) => d.x > k.x0 - 6 && d.x < k.x1 + 6 && d.y > k.y0 - 6 && d.y < k.y1 + 6)) continue
        if (khung.some((o) => !(o.x1 + 2 < k.x0 || k.x1 + 2 < o.x0 || o.y1 + 2 < k.y0 || k.y1 + 2 < o.y0))) continue
        khung.push(k)
        ve.push(dung ? num(P(cx, y), t, 0, 0, co) : label(P(cx, y), t, 0, 0).replace('font-size="26"', `font-size="${co}"`))
        return c
      }
      throw new Error(`không đặt được nhãn ${t}`)
    },
    // số đo cạnh ab, đặt ở trung điểm, ưu tiên phía xa tâm
    canh(a, b, t, tam) { const m = lerp(a, b, 0.5), f = foot(tam, a, b), g = Math.atan2(f.y - tam.y, f.x - tam.x); return c.nhan(m, t, (g * 180) / Math.PI, { co: 22, dung: true, rMin: 16 }) },
    body() { return ve.join('') },
  }
  return c
}

// 1) hai tam giác vuông: ABC (AB = 120, AC = 200) và A′B′C′ = 0,6 lần
{
  const A = P(0, 160), B = P(0, 40), C = P(200, 160), k = 0.6
  const A1 = P(280, 160), B1 = add(A1, mul(sub(B, A), k)), C1 = add(A1, mul(sub(C, A), k))
  const s = canh().doan(A, B).doan(B, C).doan(C, A).vuong(A, B, C).doan(A1, B1).doan(B1, C1).doan(C1, A1).vuong(A1, B1, C1, 12).diem(A, B, C, A1, B1, C1)
  const t1 = trongTam([A, B, C]), t2 = trongTam([A1, B1, C1])
  s.nhan(A, 'A', t1).nhan(B, 'B', t1).nhan(C, 'C', t1).nhan(A1, 'A′', t2).nhan(B1, 'B′', t2).nhan(C1, 'C′', t2)
  hinh('ddv_hai_tam_giac', [A, B, C, A1, B1, C1], s.body())
}
// dựng tam giác vuông tại A theo hai cạnh góc vuông (px): A góc dưới trái, B trên, C phải
const vuongTaiA = (ab, ac, A = P(0, 0)) => ({ A, B: P(A.x, A.y - ab), C: P(A.x + ac, A.y) })
// 2) kí hiệu (lý thuyết) và 3) VD1: AB = 20, AC = 15 (tỉ lệ 9 px)
{
  const { A, B, C } = vuongTaiA(180, 135), H = foot(A, B, C), t = trongTam([A, B, C])
  chk('VD1 BH = 16', near(dist(B, H) / 9, 16)); chk('VD1 BC = 25', near(dist(B, C) / 9, 25))
  const nen = () => canh().doan(A, B).doan(B, C).doan(C, A).doan(A, H).vuong(A, B, C).vuong(H, A, C, 12).diem(A, B, C, H)
  const s1 = nen(); s1.nhan(A, 'A', t).nhan(B, 'B', t).nhan(C, 'C', t).nhan(H, 'H', t)
  hinh('ddv_duong_cao', [A, B, C, H], s1.body())
  const s2 = nen(); s2.nhan(A, 'A', t).nhan(B, 'B', t).nhan(C, 'C', t).nhan(H, 'H', t)
  const giua = (a, b, ch, phia) => s2.nhan(lerp(a, b, 0.5), ch, phia, { co: 24, rMin: 14 })
  giua(A, B, 'c', 180); giua(A, C, 'b', 90); giua(A, H, 'h', trongTam([A, H, C])); giua(B, H, 'c′', -45); giua(H, C, 'b′', 20)
  hinh('ddv_ki_hieu', [A, B, C, H], s2.body())
}
// 4) hai đường cao BE, CF (lý thuyết) và 7) VD5 ba đường cao — tam giác nhọn lệch: A trên, BC ngang
{
  const B = P(0, 240), C = P(280, 240), A = P(84.7, 7.2)                    // góc A ≈ 60°, B ≈ 70°, C ≈ 50° (lệch rõ)
  const E = foot(B, A, C), F = foot(C, A, B), H = inter(B, E, C, F), D = foot(A, B, C), t = trongTam([A, B, C])
  chk('H trên AD', near(Math.abs((D.x - A.x) * (H.y - A.y) - (D.y - A.y) * (H.x - A.x)), 0, 1e-6))
  const s = canh().doan(A, B).doan(B, C).doan(C, A).doan(B, E).doan(C, F).doan(E, F).vuong(E, B, C, 12).vuong(F, C, B, 12).diem(A, B, C, E, F, H)
  s.nhan(A, 'A', t).nhan(B, 'B', t).nhan(C, 'C', t).nhan(E, 'E', t).nhan(F, 'F', t).nhan(H, 'H', 90)
  hinh('ddv_hai_duong_cao', [A, B, C], s.body())
  const v = canh().doan(A, B).doan(B, C).doan(C, A).doan(A, D).doan(B, E).doan(C, F).doan(D, E).doan(E, F)
    .vuong(D, A, C, 12).vuong(E, B, C, 12).vuong(F, C, B, 12).diem(A, B, C, D, E, F, H)
  v.nhan(A, 'A', t).nhan(B, 'B', t).nhan(C, 'C', t).nhan(D, 'D', 90).nhan(E, 'E', t).nhan(F, 'F', t).nhan(H, 'H', 235)
  hinh('ddv_vd_truc_tam', [A, B, C], v.body())
}
// 5) VD2: ABC (AB = 10, AC = 24, BC = 26) và MNP (MN = 15, MP = 36, NP = 39), 6 px / cm
{
  const T1 = vuongTaiA(60, 144, P(0, 220)), T2 = vuongTaiA(90, 216, P(235, 220))
  chk('VD2 BC', near(dist(T1.B, T1.C) / 6, 26)); chk('VD2 NP', near(dist(T2.B, T2.C) / 6, 39))
  const s = canh().doan(T1.A, T1.B).doan(T1.B, T1.C).doan(T1.C, T1.A).vuong(T1.A, T1.B, T1.C, 11).doan(T2.A, T2.B).doan(T2.B, T2.C).doan(T2.C, T2.A).vuong(T2.A, T2.B, T2.C, 12)
    .diem(T1.A, T1.B, T1.C, T2.A, T2.B, T2.C)
  const t1 = trongTam([T1.A, T1.B, T1.C]), t2 = trongTam([T2.A, T2.B, T2.C])
  s.nhan(T1.A, 'A', t1).nhan(T1.B, 'B', t1).nhan(T1.C, 'C', t1).nhan(T2.A, 'M', t2).nhan(T2.B, 'N', t2).nhan(T2.C, 'P', t2)
  s.canh(T1.A, T1.B, '10', t1).canh(T1.B, T1.C, '26', t1).canh(T2.A, T2.B, '15', t2).canh(T2.B, T2.C, '39', t2)
  hinh('ddv_vd_ch_cgv', [T1.A, T1.B, T1.C, T2.A, T2.B, T2.C], s.body())
}
// 6) VD3: hình thang vuông, 30 px / cm: D dưới trái, A trên D, B phải A, C phải D
{
  const D = P(0, 200), A = P(0, 20), B = P(120, 20), C = P(270, 200), I = inter(A, C, B, D), t = trongTam([A, B, C, D])
  const s = canh().doan(A, B).doan(B, C).doan(C, D).doan(D, A).doan(A, C).doan(B, D).vuong(A, B, D).vuong(D, A, C).diem(A, B, C, D, I)
  s.nhan(A, 'A', t).nhan(B, 'B', t).nhan(C, 'C', t).nhan(D, 'D', t).nhan(I, 'I', 90)
  s.canh(A, B, '4', t).canh(A, D, '6', t).canh(D, C, '9', t)
  hinh('ddv_vd_hinh_thang', [A, B, C, D], s.body())
}
// 8) VD4: hình thoi, OA = 15, OB = 8 (10 px / cm): A trái, C phải, B trên, D dưới
{
  const O = P(150, 80), A = P(0, 80), C = P(300, 80), B = P(150, 0), D = P(150, 160)
  const K = foot(O, A, B), M = foot(D, A, B), t = O
  chk('M giữa A và K, K giữa M và B', dist(A, M) < dist(A, K) && dist(A, K) < dist(A, B))
  chk('K trung điểm BM', near(dist(B, K), dist(K, M)))
  const s = canh().doan(A, B).doan(B, C).doan(C, D).doan(D, A).doan(A, C).doan(B, D).doan(O, K).doan(D, M)
    .vuong(O, B, C, 11).vuong(K, O, B, 10).vuong(M, D, B, 10).diem(A, B, C, D, O, K, M)
  s.nhan(A, 'A', t).nhan(B, 'B', t).nhan(C, 'C', t).nhan(D, 'D', t).nhan(O, 'O', 60).nhan(K, 'K', -150).nhan(M, 'M', -150)
  hinh('ddv_vd_hinh_thoi', [A, B, C, D], s.body())
}
// 9) VD6: vuông tại A (AB = 160, AC = 230), đường cao AH, D, E hình chiếu của H trên AB, AC
{
  const { A, B, C } = vuongTaiA(160, 230, P(0, 200)), H = foot(A, B, C), D = foot(H, A, B), E = foot(H, A, C), t = trongTam([A, B, C])
  const s = canh().doan(A, B).doan(B, C).doan(C, A).doan(A, H).doan(H, D).doan(H, E)
    .vuong(A, B, C, 11).vuong(H, A, C, 11).vuong(D, H, B, 11).vuong(E, H, C, 11).diem(A, B, C, H, D, E)
  s.nhan(A, 'A', t).nhan(B, 'B', t).nhan(C, 'C', t).nhan(H, 'H', t).nhan(D, 'D', 180).nhan(E, 'E', 90)
  hinh('ddv_vd_hinh_chieu', [A, B, C, H], s.body())
}
await xuatTat(RA)
