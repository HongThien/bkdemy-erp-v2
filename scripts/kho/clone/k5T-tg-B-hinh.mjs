// ============================================================================
// k5T-tg-B-hinh.mjs — VẼ hình đề (đúng tỉ lệ số liệu) cho lô 5T "Tam giác và hình thang" — TRẠM B (kho-rules/dai/clone/k5T-tg-B.json).
// Thùy 06/12: "mỗi dạng clone thành 15 câu", MỌI câu có hình vẽ bằng code.
//   node scripts/kho/clone/k5T-tg-B-hinh.mjs [<lo.json>] [<thư mục ra>]      (mặc định: C:/Users/WBPC/bk-kho-lam-viec/k5T-tg/hinh)
// Mỗi câu một tệp <id>.png (+ .svg). Dựng từ trường `hinh` của câu: điểm gốc (toạ độ toán, y hướng lên) + cách dựng
// (chia đoạn theo tỉ số · giao hai đường bằng inter · chân đường cao bằng foot). Hình CHỈ mang dữ kiện đề cho (nhãn = `hinh.nhan`),
// vùng hỏi tô nhạt #cfe8f5, không ghi số.
// Kiểm bằng code ngay khi dựng (✔/✗, có ✗ thì KHÔNG xuất, thoát 1): điểm chia đúng tỉ lệ + thẳng hàng + không sát đỉnh · giao điểm nằm
// trên cả hai đoạn · chân đường cao vuông góc · hình thang: hai đáy song song, AO : OC = AB : CD · tam giác / hình thang LỆCH
// (không cân, không góc gần vuông) · hình vẽ theo đơn vị thật thì độ dài / diện tích ghi trên hình = đo trên hình ·
// tên điểm và nhãn số không đè nét, không đè nhau, nhãn diện tích nằm trọn trong vùng của nó.
// ============================================================================
import { readFileSync } from 'node:fs'
import { P, seg, segDash, fill, label, rightAngle, hinh, xuatTat, inter, foot, lerp, dist } from '../../anh/ve_hinh_lib.mjs'
import { doanCatKhung } from '../../anh/nhan_khong_de.mjs'

const vao = process.argv[2] ?? 'kho-rules/dai/clone/k5T-tg-B.json'
const dir = process.argv[3] ?? 'C:/Users/WBPC/bk-kho-lam-viec/k5T-tg/hinh'
const lo = JSON.parse(readFileSync(vao, 'utf8'))
const TO = '#cfe8f5'
let loi = 0, soDat = 0, hoMin = 99
const daNoi = [], chuNho = []
let hoan = null   // đang thử một cỡ hình: gom lỗi lại, chưa in
const ok = (id, t, c) => { if (!c) { if (hoan) hoan.push(`${id} ${t}`); else { console.log('✗', id, t); loi++ } } return c }
/** hình chật quá, nhãn không đủ khoảng hở ⇒ nới hình theo các cỡ này (×) rồi đặt nhãn lại */
const PHONG = [1, 1.05, 1.1, 1.15, 1.2, 1.3]
const gan = (a, b, e = 1e-6) => Math.abs(a - b) < e
const cheo = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x)
const goc = (v, a, b) => { const x = [a.x - v.x, a.y - v.y], y = [b.x - v.x, b.y - v.y]; return Math.acos(Math.max(-1, Math.min(1, (x[0] * y[0] + x[1] * y[1]) / Math.hypot(...x) / Math.hypot(...y)))) * 180 / Math.PI }
const dienTich = (ps) => Math.abs(ps.reduce((s, p, i) => s + p.x * ps[(i + 1) % ps.length].y - ps[(i + 1) % ps.length].x * p.y, 0)) / 2
const trongDaGiac = (q, ps) => { let c = false; for (let i = 0, j = ps.length - 1; i < ps.length; j = i++) { const a = ps[i], b = ps[j]; if ((a.y > q.y) !== (b.y > q.y) && q.x < ((b.x - a.x) * (q.y - a.y)) / (b.y - a.y) + a.x) c = !c } return c }
const soF = (t) => { const [a, b] = String(t).split('/').map(Number); return b ? a / b : a }
const soNhan = (t) => Number(String(t).replace(/ .*/, '').replace(',', '.'))
const RONG = (t, size) => [...String(t)].reduce((s, ch) => s + (/[0-9]/.test(ch) ? 0.5 : ch === ',' ? 0.25 : ch === ' ' ? 0.25 : ch === '²' ? 0.33 : 0.48), 0) * size

/** tam giác lệch: không góc gần vuông, không góc quá nhọn, ba cạnh khác nhau */
function kiemLech(id, ten, A, B, C, gMin = 18, gMax = 130) {
  const g = [goc(A, B, C), goc(B, A, C), goc(C, A, B)], s = [dist(B, C), dist(A, C), dist(A, B)].sort((x, y) => x - y)
  ok(id, `tam giác ${ten} có góc gần vuông (${g.map((x) => x.toFixed(0)).join('°, ')}°)`, g.every((x) => Math.abs(x - 90) > 6))
  ok(id, `tam giác ${ten} có góc quá nhọn / quá tù`, g.every((x) => x > gMin && x < gMax))
  ok(id, `tam giác ${ten} gần cân (cạnh ${s.map((x) => x.toFixed(1)).join(', ')})`, s[1] / s[0] > 1.04 && s[2] / s[1] > 1.04)
}

for (const c of lo) {
  const h = c.hinh, id = c.id
  if (!ok(id, 'thiếu hình', h && h.goc)) continue
  // ── 1. dựng điểm (toạ độ toán) ──
  const M = {}
  for (const [k, v] of Object.entries(h.goc)) M[k] = P(v[0], v[1])
  for (const d of h.dung) {
    if (d.chia) {
      const [U, V, t] = d.chia, tt = soF(t)
      M[d.P] = lerp(M[U], M[V], tt)
      ok(id, `${d.P} thẳng hàng với ${U}${V}`, gan(cheo(M[U], M[V], M[d.P]), 0, 1e-6))
      ok(id, `${d.P} chia ${U}${V} đúng tỉ số ${t}`, gan(dist(M[U], M[d.P]) / dist(M[U], M[V]), tt))
      if (tt < 1) ok(id, `${d.P} quá sát đầu mút (${t})`, tt >= 0.12 && tt <= 0.88)
      else ok(id, `${d.P} kéo dài quá ngắn`, tt >= 1.25)
    } else if (d.giao) {
      const [a, b, cc, dd] = d.giao
      M[d.P] = inter(M[a], M[b], M[cc], M[dd])
      const tren = (u, v) => gan(cheo(M[u], M[v], M[d.P]), 0, 1e-6) && dist(M[u], M[d.P]) + dist(M[d.P], M[v]) - dist(M[u], M[v]) < 1e-6
      ok(id, `${d.P} nằm trên cả ${a}${b} và ${cc}${dd}`, tren(a, b) && tren(cc, dd))
    } else if (d.chan) {
      const [X, A, B] = d.chan
      M[d.P] = foot(M[X], M[A], M[B])
      const u = { x: M[B].x - M[A].x, y: M[B].y - M[A].y }, v = { x: M[X].x - M[d.P].x, y: M[X].y - M[d.P].y }
      ok(id, `${X}${d.P} vuông góc ${A}${B}`, gan((u.x * v.x + u.y * v.y) / Math.hypot(u.x, u.y) / Math.hypot(v.x, v.y), 0))
    }
  }
  // ── 2. kiểm hình dạng ──
  const ten = Object.keys(h.goc)
  if (h.loai === 'thang') {
    const th = c.noi_dung.match(/hình thang ([A-Z]{4})/)[1], [A, B, C, D] = [...th].map((k) => M[k])
    ok(id, 'hai đáy song song', gan(cheo(A, B, { x: A.x + (C.x - D.x), y: A.y + (C.y - D.y) }), 0))
    ok(id, 'hình thang có góc gần vuông', [goc(D, C, A), goc(C, D, B), goc(A, B, D), goc(B, A, C)].every((x) => Math.abs(x - 90) > 6))
    ok(id, 'hình thang gần cân (hai cạnh bên gần bằng nhau)', Math.max(dist(A, D), dist(B, C)) / Math.min(dist(A, D), dist(B, C)) > 1.1)
    const o = h.dung.find((d) => d.giao && d.giao.join('') === th[0] + th[2] + th[1] + th[3])
    if (o) ok(id, 'AO : OC = AB : CD', gan(dist(A, M[o.P]) / dist(M[o.P], C), dist(A, B) / dist(D, C)))
  } else if (/nằm về hai phía/.test(c.noi_dung)) {
    const [, T1, T2] = c.noi_dung.match(/Hai tam giác ([A-Z]{3}) và ([A-Z]{3})/)
    kiemLech(id, T1, ...[...T1].map((k) => M[k])); kiemLech(id, T2, ...[...T2].map((k) => M[k]))
    ok(id, 'hai đỉnh nằm về hai phía của đáy', Math.sign(cheo(M[T1[1]], M[T1[2]], M[T1[0]])) !== Math.sign(cheo(M[T1[1]], M[T1[2]], M[T2[0]])))
  } else {
    kiemLech(id, ten.slice(0, 3).join(''), M[ten[0]], M[ten[1]], M[ten[2]], 25, 115)
  }
  // hình theo đơn vị thật: số ghi trên hình = số đo trên hình
  if (h.don_vi) for (const n of h.nhan) {
    if (n.d) ok(id, `độ dài ${n.d} trên hình ≠ ${n.t}`, gan(dist(M[n.d[0]], M[n.d[1]]), soNhan(n.t), 1e-6))
    if (n.S) ok(id, `diện tích ${n.S} trên hình ≠ ${n.t}`, gan(dienTich([...n.S].map((k) => M[k])), soNhan(n.t), 1e-6))
  }
  ok(id, 'vùng tô có ghi số', !(h.to || []).some((t) => h.nhan.some((n) => n.S === t)))

  // ── 3. đổi sang px (y hướng xuống); hình chật thì nới dần ──
  for (const phong of PHONG) {
  hoan = []
  const coNho = []
  const xs = Object.values(M).map((p) => p.x), ys = Object.values(M).map((p) => p.y)
  const w = Math.max(...xs) - Math.min(...xs), hh = Math.max(...ys) - Math.min(...ys)
  const k = Math.min(420 * phong / w, 270 * phong / hh, 460 / w)   // nới nhưng hình không rộng quá khổ (≤ 560 px cả nhãn)
  const Q = {}; for (const [kk, p] of Object.entries(M)) Q[kk] = P((p.x - Math.min(...xs)) * k, (Math.max(...ys) - p.y) * k)
  const doan = [], body = [], dauVuong = []
  for (const t of h.to || []) body.push(fill([...t].map((kk) => Q[kk]), TO))
  for (const s of h.ve) { body.push(seg(Q[s[0]], Q[s[1]])); doan.push([Q[s[0]], Q[s[1]]]) }
  for (const s of h.dut) { body.push(`<g stroke-width="1.6">${segDash(Q[s[0]], Q[s[1]])}</g>`); doan.push([Q[s[0]], Q[s[1]]]) }
  // chân đường cao rơi ra ngoài đoạn ⇒ kéo dài đoạn bằng nét đứt
  for (const d of h.dung) if (d.chan) {
    const [, A, B] = d.chan, H = Q[d.P], a = Q[A], b = Q[B]
    if (dist(a, H) + dist(H, b) - dist(a, b) > 1e-6) { const gan2 = dist(a, H) < dist(b, H) ? a : b; body.push(`<g stroke-width="1.6">${segDash(gan2, H)}</g>`); doan.push([gan2, H]) }
  }
  for (const [H, A, X] of h.vuong || []) {
    body.push(`<g stroke-width="1.5">${rightAngle(Q[H], Q[A], Q[X], 11)}</g>`)
    const don = (u) => { const l = dist(u, Q[H]); return P((u.x - Q[H].x) / l, (u.y - Q[H].y) / l) }, u1 = don(Q[A]), u2 = don(Q[X])
    const a1 = P(Q[H].x + u1.x * 11, Q[H].y + u1.y * 11), b1 = P(Q[H].x + u2.x * 11, Q[H].y + u2.y * 11), c1 = P(a1.x + u2.x * 11, a1.y + u2.y * 11)
    dauVuong.push([a1, c1, H], [c1, b1, H])
  }
  // chướng ngại cho nhãn: mọi nét + dấu góc vuông; mỗi nét nhớ các điểm có tên nằm trên nó (nhãn của điểm đó được phép gần nét đó)
  const netQua = (a, b) => Object.keys(Q).filter((kk) => Math.abs(cheo(a, b, Q[kk])) / dist(a, b) < 0.5 && dist(a, Q[kk]) + dist(Q[kk], b) - dist(a, b) < 0.5)
  const chuong = [...doan.map(([a, b]) => ({ a, b, qua: netQua(a, b) })), ...dauVuong.map(([a, b, H]) => ({ a, b, qua: [H] }))]
  const kcDiemDoan = (q, a, b) => { const L2 = dist(a, b) ** 2; const t = Math.max(0, Math.min(1, ((q.x - a.x) * (b.x - a.x) + (q.y - a.y) * (b.y - a.y)) / L2)); return dist(q, lerp(a, b, t)) }
  const kcKhung = (kh, a, b) => {
    if (doanCatKhung([a.x, a.y], [b.x, b.y], kh, 0)) return 0
    const goc4 = [P(kh.x0, kh.y0), P(kh.x1, kh.y0), P(kh.x1, kh.y1), P(kh.x0, kh.y1)]
    const ra = (q) => Math.hypot(Math.max(kh.x0 - q.x, 0, q.x - kh.x1), Math.max(kh.y0 - q.y, 0, q.y - kh.y1))
    return Math.min(...goc4.map((q) => kcDiemDoan(q, a, b)), ra(a), ra(b))
  }
  /** khoảng hở nhỏ nhất từ khung chữ tới các nét; nét đi qua điểm `rieng` (hoặc là đoạn `rieng`) chỉ cần không chạm */
  const hoNet = (kh, rieng = []) => Math.min(99, ...chuong.map((c) => kcKhung(kh, c.a, c.b) + (c.qua.some((kk) => rieng.includes(kk)) ? 5 : 0)))
  const daDat = []
  const tam = P(xs.length ? Object.values(Q).reduce((s, p) => s + p.x, 0) / Object.keys(Q).length : 0, Object.values(Q).reduce((s, p) => s + p.y, 0) / Object.keys(Q).length)
  const khungDa = []
  const catNet = (kh) => doan.some(([a, b]) => doanCatKhung([a.x, a.y], [b.x, b.y], kh, 2))
  const chong = (kh) => khungDa.some((o) => !(kh.x1 + 3 < o.x0 || o.x1 + 3 < kh.x0 || kh.y1 + 3 < o.y0 || o.y1 + 3 < kh.y0))
  const ngoai = []
  // ── 5. tên điểm: 24 hướng × 4 khoảng, ưu tiên hướng ra ngoài hình ──
  const tenDiem = Object.keys(Q)
  const vungS = h.nhan.filter((x) => x.S).map((n) => [...n.S].map((kk) => Q[kk]))
  const vtTen = {}
  const thuTen = (kk) => {
    const p = Q[kk], ra = Math.atan2(p.y - tam.y, p.x - tam.x), cand = []
    // điểm có ≥ 4 tia nét toả ra (giao điểm, chân đường kẻ có kéo dài): "hướng ra ngoài hình" vô nghĩa ⇒ ưu tiên chỗ GẦN điểm nhất
    const soTia = chuong.filter((c) => c.qua.includes(kk) && !dauVuong.some(([a, b]) => a === c.a && b === c.b)).reduce((t, c) => t + (dist(c.a, p) < 0.5 || dist(c.b, p) < 0.5 ? 1 : 2), 0)
    const nangGoc = soTia >= 4 ? 0.3 : 1, nangR = soTia >= 4 ? 1 / 12 : 1 / 40
    for (let i = 0; i < 24; i++) for (const r of [19, 23, 27, 32, 38, 44]) {
      const a = (i * Math.PI) / 12, q = P(p.x + r * Math.cos(a), p.y + r * Math.sin(a))
      // tránh đặt tên vào vùng tam giác sẽ ghi số diện tích (vùng đó thường chật)
      cand.push({ a, r, diem: nangGoc * Math.abs(Math.atan2(Math.sin(a - ra), Math.cos(a - ra))) + r * nangR + (vungS.some((da) => trongDaGiac(q, da)) ? 3.2 : 0) })
    }
    cand.sort((u, v) => u.diem - v.diem)
    for (const { a, r } of cand) {
      const x = p.x + r * Math.cos(a), y = p.y + r * Math.sin(a), kh = { x0: x - 11, x1: x + 11, y0: y - 10, y1: y + 10 }
      if (!catNet(kh) && !chong(kh) && hoNet(kh, [kk]) >= 8) return { x, y, kh }
    }
    return null
  }
  for (const kk of tenDiem) { const v = thuTen(kk); if (!ok(id, `tên điểm ${kk} không đặt được chỗ trống`, v)) continue; vtTen[kk] = v; khungDa.push(v.kh); daDat.push({ loai: `tên ${kk}`, kh: v.kh, rieng: [kk], can: 8 }); ngoai.push(v.kh); body.push(label(P(v.x, v.y), kk, 0, 9)) }
  // ── 4. nhãn diện tích: trong vùng của nó, không cắt nét ──
  for (const n of h.nhan.filter((x) => x.S)) {
    const da = [...n.S].map((kk) => Q[kk]), xs2 = da.map((p) => p.x), ys2 = da.map((p) => p.y)
    let tot = null, gan = 0
    // chữ nhỏ dưới 15 chỉ dùng khi đã nới hình hết cỡ mà vẫn chật
    for (const size of phong === PHONG.at(-1) ? [19, 17, 16, 15, 14, 13] : [19, 17, 16, 15]) {
      const rw = RONG(n.t, size) / 2 + 3, rh = size * 0.42 + 2
      for (let y = Math.min(...ys2); y <= Math.max(...ys2); y += 2) for (let x = Math.min(...xs2); x <= Math.max(...xs2); x += 2) {
        const kh = { x0: x - rw, x1: x + rw, y0: y - rh, y1: y + rh }
        if (![[kh.x0, kh.y0], [kh.x1, kh.y0], [kh.x0, kh.y1], [kh.x1, kh.y1]].every(([a, b]) => trongDaGiac(P(a, b), da))) continue
        if (catNet(kh) || chong(kh)) continue
        const cach = hoNet(kh); gan = Math.max(gan, cach)
        if (cach >= 8 && (!tot || cach > tot.cach)) tot = { x, y, kh, size, cach }
      }
      if (tot) break
    }
    if (!ok(id, `nhãn diện tích ${n.S} không đặt vừa trong vùng (hở tốt nhất ${gan.toFixed(1)} px)`, tot)) continue
    if (tot.size < 17) coNho.push(`${id} ${n.S} cỡ ${tot.size}`)
    khungDa.push(tot.kh); daDat.push({ loai: `diện tích ${n.S}`, kh: tot.kh, rieng: [], can: 8 })
    const nen = (h.to || []).includes(n.S) ? TO : '#fff'
    body.push(`<text x="${tot.x.toFixed(1)}" y="${(tot.y + tot.size * 0.36).toFixed(1)}" text-anchor="middle" fill="#111" stroke="${nen}" stroke-width="4" paint-order="stroke" stroke-linejoin="round" font-family="'Times New Roman',Times,serif" font-size="${tot.size}">${n.t}</text>`)
  }
  // ── 6. nhãn độ dài: cạnh đoạn, phía ngoài, không cắt nét / không đè chữ ──
  for (const n of h.nhan.filter((x) => x.d)) {
    const a = Q[n.d[0]], b = Q[n.d[1]], m = lerp(a, b, 0.5), L = dist(a, b), nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L
    const huong = (m.x - tam.x) * nx + (m.y - tam.y) * ny >= 0 ? 1 : -1
    const rw = RONG(n.t, 19) / 2 + 2, rh = 10
    // chọn chỗ trống gần đoạn nhất, nhưng tránh đứng sát nhãn khác (đọc nhầm "6 cm 36 cm²")
    let tot = null
    for (const dt of [0, 0.12, -0.12, 0.22, -0.22]) for (const s of [huong, -huong]) for (const r of [15, 20, 26, 33, 42]) {
      const c0 = lerp(a, b, 0.5 + dt), x = c0.x + s * nx * r, y = c0.y + s * ny * r, kh = { x0: x - rw, x1: x + rw, y0: y - rh, y1: y + rh }
      if (catNet(kh) || chong(kh) || hoNet(kh, [...n.d]) < 7) continue
      const xa = Math.min(60, ...khungDa.map((o) => Math.max(o.x0 - kh.x1, kh.x0 - o.x1, o.y0 - kh.y1, kh.y0 - o.y1)))
      const diem = r + Math.abs(dt) * 60 + (s === huong ? 0 : 6) - xa
      if (!tot || diem < tot.diem) tot = { x, y, kh, diem }
    }
    if (!ok(id, `nhãn độ dài ${n.d} không đặt được chỗ trống`, tot)) continue
    khungDa.push(tot.kh); ngoai.push(tot.kh); daDat.push({ loai: `độ dài ${n.d}`, kh: tot.kh, rieng: [...n.d], can: 7 })
    body.push(`<text x="${tot.x.toFixed(1)}" y="${(tot.y + 7).toFixed(1)}" text-anchor="middle" fill="#111" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round" font-family="'Times New Roman',Times,serif" font-size="19">${n.t}</text>`)
  }
  for (const d of daDat) {
    const ho = hoNet(d.kh, d.rieng)
    ok(id, `nhãn ${d.loai} sát nét (hở ${ho.toFixed(1)} px < ${d.can})`, ho >= d.can)
    ok(id, `nhãn ${d.loai} chồng nhãn khác`, !daDat.some((e) => e !== d && !(d.kh.x1 + 2 < e.kh.x0 || e.kh.x1 + 2 < d.kh.x0 || d.kh.y1 + 2 < e.kh.y0 || e.kh.y1 + 2 < d.kh.y0)))
  }
  const loiLan = hoan; hoan = null
  if (loiLan.length && phong !== PHONG.at(-1)) continue
  for (const t of loiLan) { console.log('✗', t); loi++ }
  if (phong !== 1) { daNoi.push(`${id} ×${phong}`) }
  chuNho.push(...coNho)
  hoMin = Math.min(hoMin, ...daDat.map((d) => hoNet(d.kh, d.rieng) - d.can))
  const pts = [...Object.values(Q), ...ngoai.flatMap((kh) => [P(kh.x0, kh.y0), P(kh.x1, kh.y1)])]
  hinh(id, pts, body, { pad: 14, padDuoi: 14 })
  soDat++
  break
  }
}
if (loi) { console.error(`\n${loi} lỗi dựng hình — không xuất.`); process.exit(1) }
if (daNoi.length) console.log(`  nới hình cho đủ chỗ nhãn: ${daNoi.join(', ')}`)
if (chuNho.length) console.log(`  nhãn diện tích phải thu chữ (< 17): ${chuNho.join(', ')}`)
console.log(`✔ dựng hình: ${soDat}/${lo.length} hình khớp số liệu (tỉ lệ đoạn, giao điểm, vuông góc, song song, lệch); mọi nhãn hở nét đủ luật (dư ít nhất ${hoMin.toFixed(1)} px)`)
await xuatTat(dir)
