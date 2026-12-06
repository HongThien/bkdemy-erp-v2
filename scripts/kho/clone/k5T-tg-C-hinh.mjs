// ============================================================================
// k5T-tg-C-hinh.mjs — VẼ hình đề (đúng tỉ lệ số liệu) cho lô kho-rules/dai/clone/k5T-tg-C.json — trạm C, nhóm "Diện tích gián tiếp" (Thùy 06/12)
//   node scripts/kho/clone/k5T-tg-C-hinh.mjs [<lo.json>] [<thư mục ra>]      (mặc định: C:/Users/WBPC/bk-kho-lam-viec/k5T-tg/hinh)
// Mỗi câu một tệp <id>.png (+ .svg). Toạ độ lấy từ trường `hinh` (y hướng LÊN): điểm cho thẳng (`diem`) + điểm dựng (`dung`:
// trên đoạn theo tỉ số t, hoặc giao hai đoạn bằng `inter`). Vùng được hỏi tô #cfe8f5; nhãn CHỈ là số đo đề cho (`hinh.nhan`).
// Tên điểm / số đo do tệp này tự đặt: thử mọi chỗ quanh điểm (tên: ưu tiên phân giác khe góc lớn nhất — đỉnh góc ⇒ phân giác ngoài, điểm trên cạnh ⇒ ra ngoài)
// và chọn chỗ gần nhất ĐẠT khoảng hở (xem khối KHOẢNG HỞ cuối tệp); lượt kiểm cuối đọc lại SVG, hụt ⇒ ✗ và không xuất. Thêm cổng kiemSvg.
// Kiểm bằng code ngay khi dựng (✔/✗): điểm trên cạnh thẳng hàng + đúng tỉ số, giao điểm nằm trên cả hai đoạn, các đoạn đánh dấu bằng nhau
// dài bằng nhau, góc vuông vuông thật, mọi điểm của đề đều có trên hình. Có ✗ ⇒ thoát 1.
// ============================================================================
import { readFileSync } from 'node:fs'
import { P, hinh, xuatTat, inter, lerp, dist, fill } from '../../anh/ve_hinh_lib.mjs'
import { boHinh, kiemSvg } from '../../anh/nhan_khong_de.mjs'
const CACH = 8      // số đo / tên điểm cách mọi nét, chấm KHÁC ≥ 8 px
const HO_TEN = 4    // tên điểm cách chấm của chính nó và nét đi qua nó ≥ 4 px
const HO_CHU = 4    // hai chữ cách nhau ≥ 4 px
const CO = 20       // cỡ chữ tên điểm + số đo
const RONG_NGHIENG = { M: 0.9, W: 0.95, N: 0.78, H: 0.8, K: 0.76, D: 0.76, O: 0.76, Q: 0.76, G: 0.76, C: 0.72, A: 0.7, B: 0.7, E: 0.7, F: 0.7, P: 0.7, I: 0.42, J: 0.5 }
const NHO = { tenCham: Infinity, tenQua: Infinity, tenKhac: Infinity, soNet: Infinity, chuChu: Infinity }   // khoảng hở nhỏ nhất cả lô

const vao = process.argv[2] ?? 'kho-rules/dai/clone/k5T-tg-C.json'
const dir = process.argv[3] ?? 'C:/Users/WBPC/bk-kho-lam-viec/k5T-tg/hinh'
const lo = JSON.parse(readFileSync(vao, 'utf8'))
const TO = '#cfe8f5', MAU = '#222'
let loi = 0
const ok = (id, t, c) => { if (!c) { console.log('✗', id, t); loi++ } }
const gan = (a, b, e = 1e-6) => Math.abs(a - b) < e

for (const c of lo) {
  const h = c.hinh, id = c.id
  if (!h) { ok(id, 'thiếu hình', false); continue }
  // ── dựng toạ độ mô hình ──
  const D = {}
  for (const [k, v] of Object.entries(h.diem)) D[k] = P(v[0], v[1])
  for (const x of h.dung ?? []) {
    if (x.tren) {
      const [a, b] = x.tren.map((k) => D[k]), [p, q] = x.t.split('/').map(Number)
      D[x.ten] = lerp(a, b, p / q)
      ok(id, `${x.ten} trên ${x.tren.join('')} tỉ số ${x.t}`, gan(dist(a, D[x.ten]) / dist(a, b), p / q) && gan(dist(a, D[x.ten]) + dist(D[x.ten], b), dist(a, b)))
    } else {
      const [[a, b], [d, e]] = x.giao.map((k) => k.map((n) => D[n]))
      const o = inter(a, b, d, e); D[x.ten] = o
      ok(id, `${x.ten} là giao ${x.giao.map((k) => k.join('')).join(' × ')}`, gan(dist(a, o) + dist(o, b), dist(a, b)) && gan(dist(d, o) + dist(o, e), dist(d, e)))
    }
  }
  for (const g of h.deu ?? []) { const l = g.map(([a, b]) => dist(D[a], D[b])); ok(id, `đoạn bằng nhau ${g.map((s) => s.join('')).join('=')}`, l.every((x) => gan(x, l[0]))) }
  for (const [v, p, q] of h.vuong ?? []) { const u = [D[p].x - D[v].x, D[p].y - D[v].y], w = [D[q].x - D[v].x, D[q].y - D[v].y]; ok(id, `góc vuông tại ${v}`, gan(u[0] * w[0] + u[1] * w[1], 0, 1e-6 * (Math.hypot(...u) * Math.hypot(...w) + 1))) }
  for (const [a, b] of h.canh) ok(id, `cạnh ${a}${b}`, D[a] && D[b])
  for (const t of c.noi_dung.matchAll(/\b([A-Z]{3,})\b/g)) for (const X of t[1]) ok(id, `điểm ${X} có trên hình`, !!D[X])
  if (h.to) ok(id, 'vùng tô có đủ điểm', h.to.every((k) => D[k]))

  // ── sang toạ độ màn hình (y hướng xuống) ──
  const ten = Object.keys(D), xs = ten.map((k) => D[k].x), ys = ten.map((k) => D[k].y)
  const x0 = Math.min(...xs), y1 = Math.max(...ys), Wm = Math.max(...xs) - x0, Hm = y1 - Math.min(...ys)
  const nhanL = h.nhan ?? [], coNhan = nhanL.length > 0
  const thangHangM = (p, q, r) => Math.abs((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x)) < 1e-9 * (1 + (q.x - p.x) ** 2 + (q.y - p.y) ** 2)
  const tronDoan = (X, a, b) => thangHangM(a, b, X) && (X.x - a.x) * (X.x - b.x) + (X.y - a.y) * (X.y - b.y) <= 1e-9   // X thuộc đoạn ab (kể cả đầu mút)
  // đường kích thước (quy ước bản vẽ): đoạn có ĐIỂM CHIA ở giữa (một điểm có tên nằm trong đoạn) — dù trường kich có bật hay không —
  // ghi số đo bằng đường kích thước song song bên ngoài; số đo các đoạn con nằm GIỮA cạnh và đường kích thước, số đo cả đoạn nằm NGOÀI.
  const laKich = nhanL.map((n) => !!n.kich || ten.some((X) => X !== n.doan[0] && X !== n.doan[1] && tronDoan(D[X], D[n.doan[0]], D[n.doan[1]])))
  const kichCua = nhanL.map((n, j) => nhanL.findIndex((k, i) => i !== j && laKich[i] && tronDoan(D[n.doan[0]], D[k.doan[0]], D[k.doan[1]]) && tronDoan(D[n.doan[1]], D[k.doan[0]], D[k.doan[1]])))
  const beDay = (t, a, e) => { const k = hopChu(t, 0, 0, CO, false), l = Math.hypot(e.x - a.x, e.y - a.y); return Math.abs((k.x1 - k.x0) * (e.y - a.y) / l) + Math.abs((k.y1 - k.y0) * (e.x - a.x) / l) }
  const DK = nhanL.map((k, j) => { if (!laKich[j]) return 0; const con = nhanL.filter((n, i) => kichCua[i] === j); return Math.max(44, ...con.map((n) => beDay(n.chu, D[n.doan[0]], D[n.doan[1]]) + 2 * CACH + 6)) })
  const coKich = laKich.some(Boolean)
  const LE = Math.max(coNhan ? 72 : 52, ...nhanL.map((k, j) => (laKich[j] ? DK[j] + beDay(k.chu, D[k.doan[0]], D[k.doan[1]]) + 2 * CACH + 12 : 0)))
  const s = coKich ? Math.min((560 - 2 * LE) / Wm, 330 / Wm, 220 / Hm) : Math.min(380 / Wm, 250 / Hm)
  const M = (p) => [LE + (p.x - x0) * s, LE + (y1 - p.y) * s]
  const W = Math.ceil(Wm * s + 2 * LE), H = Math.ceil(Hm * s + 2 * LE)
  const tam = (() => { const pts = ten.map((k) => M(D[k])); return [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length] })()
  const S = Object.fromEntries(ten.map((k) => [k, M(D[k])]))
  const raNgoai = (a, e) => { const m = [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2], nn = [-(e[1] - a[1]), e[0] - a[0]], l = Math.hypot(...nn), r = (nn[0] * (m[0] - tam[0]) + nn[1] * (m[1] - tam[1])) >= 0 ? 1 : -1; return [r * nn[0] / l, r * nn[1] / l] }

  // ── nét + chấm (chưa có chữ) ──
  const b = boHinh({ mau: MAU, co: CO })
  for (const [p, q] of h.canh) b.doan(S[p], S[q], { day: 2 })
  // gạch đánh dấu đoạn bằng nhau (nhóm thứ i: i+1 gạch)
  ;(h.deu ?? []).forEach((g, gi) => {
    for (const [p, q] of g) {
      const a = S[p], e = S[q], m = [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2], l = Math.hypot(e[0] - a[0], e[1] - a[1]), u = [(e[0] - a[0]) / l, (e[1] - a[1]) / l], n = [-u[1], u[0]]
      for (let k = 0; k <= gi; k++) { const o = (k - gi / 2) * 5, cc = [m[0] + u[0] * o, m[1] + u[1] * o]; b.doan([cc[0] - n[0] * 6, cc[1] - n[1] * 6], [cc[0] + n[0] * 6, cc[1] + n[1] * 6], { day: 1.4 }) }
    }
  })
  for (const [v, p, q] of h.vuong ?? []) { const dv = (a) => { const l = Math.hypot(S[a][0] - S[v][0], S[a][1] - S[v][1]); return [(S[a][0] - S[v][0]) / l, (S[a][1] - S[v][1]) / l] }; b.vuong(S[v], dv(p), dv(q), 10) }
  const kichVe = {}
  nhanL.forEach((n, j) => {
    if (!laKich[j]) return
    const a = S[n.doan[0]], e = S[n.doan[1]], ra = raNgoai(a, e), d = DK[j]
    const a2 = [a[0] + ra[0] * d, a[1] + ra[1] * d], e2 = [e[0] + ra[0] * d, e[1] + ra[1] * d]
    b.doan(a2, e2, { day: 1.2 })
    for (const [p, q] of [[a, a2], [e, e2]]) b.doan([p[0] + ra[0] * 6, p[1] + ra[1] * 6], [q[0] + ra[0] * 5, q[1] + ra[1] * 5], { day: 1, dut: true })
    kichVe[j] = { a2, e2, ra }
  })
  for (const k of ten) b.diem(S[k], null)
  let svg = b.svg([0, 0, W, H], W, tam, CO)
  // vùng tô: chèn phía dưới mọi nét; MÉP vùng tô cũng là vật cản của chữ (kiemSvg coi mép tô là đoạn)
  if (h.to) { const dau = svg.indexOf('>') + 1; svg = svg.slice(0, dau) + fill(h.to.map((k) => P(S[k][0], S[k][1])), TO) + svg.slice(dau) }
  const { doan, cham } = phanTich(svg)

  // ── đặt chữ: tên điểm trước, số đo sau; mỗi chữ chọn chỗ ĐẠT mọi khoảng hở, gần chỗ ưu tiên nhất ──
  const daDat = []   // khung chữ đã đặt
  const chuSvg = []
  let datLoi = 0
  const quaDoan = (p) => doan.filter(([a, e]) => kcDiemDoan(p, a, e) < 0.5)
  const tamK = (k) => [(k.x0 + k.x1) / 2, (k.y0 + k.y1) / 2]
  const nhin = (c, q) => !doan.some(([a, e]) => kcDiemDoan(q, a, e) > 1.5 && catHan(c, q, a, e))
  const datChu = (t, nghieng, ungVien, dat) => {
    let tot = null
    for (const { c, diem } of ungVien) {
      const k0 = hopChu(t, 0, 0, CO, nghieng), w = k0.x1 - k0.x0, hc = k0.y1 - k0.y0
      const k = { x0: c[0] - w / 2, x1: c[0] + w / 2, y0: c[1] - hc / 2, y1: c[1] + hc / 2 }
      if (!dat(k)) continue
      if (!tot || diem < tot.diem) tot = { k, diem, x: k.x0 - k0.x0, y: k.y0 - k0.y0 }
    }
    return tot
  }
  // tâm khung chữ cách p một khoảng t theo hướng g (độ, 0 = phải, 90 = lên), tính tới nửa bề khung theo hướng đó
  const tamTheoHuong = (p, g, t, w, hc) => { const r = g * Math.PI / 180, u = [Math.cos(r), -Math.sin(r)]; const nua = Math.abs(u[0]) * w / 2 + Math.abs(u[1]) * hc / 2; return [p[0] + u[0] * (t + nua), p[1] + u[1] * (t + nua)] }
  for (const X of ten) {
    const p = S[X], qua = quaDoan(p)
    // hướng ưu tiên = phân giác khe góc LỚN NHẤT giữa các nét đi ra từ điểm (đỉnh góc ⇒ phân giác ngoài; điểm trên cạnh ⇒ ra ngoài, vuông góc cạnh)
    const huong = []
    for (const [a, e] of qua) for (const q of [a, e]) if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.5) huong.push(((Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180 / Math.PI) + 360) % 360)
    let g0 = ((Math.atan2(-(p[1] - tam[1]), p[0] - tam[0]) * 180 / Math.PI) + 360) % 360
    if (huong.length) {
      huong.sort((a, e) => a - e)
      let khe = -1
      huong.forEach((a, i) => { const e = i + 1 < huong.length ? huong[i + 1] : huong[0] + 360, kc = e - a; if (kc > khe + 1e-9) { khe = kc; g0 = a + kc / 2 } })
    }
    const k0 = hopChu(X, 0, 0, CO, true), w = k0.x1 - k0.x0, hc = k0.y1 - k0.y0
    const ungVien = []
    for (let dev = -180; dev < 180; dev += 7.5) for (let t = 3; t <= 30; t += 1) ungVien.push({ c: tamTheoHuong(p, g0 + dev, t, w, hc), diem: t + 0.12 * Math.abs(dev) })
    const tot = datChu(X, true, ungVien, (k) => hoTen(k, p, qua, doan, cham, daDat, 0.5).dat && nhin(tamK(k), p))
    if (!tot) { ok(id, `tên điểm ${X} không có chỗ đủ hở`, false); datLoi++; continue }
    daDat.push(tot.k)
    chuSvg.push(`<text x="${tot.x.toFixed(1)}" y="${tot.y.toFixed(1)}" font-size="${CO}" font-family="Times New Roman, serif" font-style="italic" fill="${MAU}">${X}</text>`)
  }
  nhanL.forEach((n, j) => {
    const a = S[n.doan[0]], e = S[n.doan[1]], ra = raNgoai(a, e)
    const goc = laKich[j] ? [(kichVe[j].a2[0] + kichVe[j].e2[0]) / 2, (kichVe[j].a2[1] + kichVe[j].e2[1]) / 2] : [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2]
    const l = Math.hypot(e[0] - a[0], e[1] - a[1]), dd = [(e[0] - a[0]) / l, (e[1] - a[1]) / l]
    const k0 = hopChu(n.chu, 0, 0, CO, false), w = k0.x1 - k0.x0, hc = k0.y1 - k0.y0
    // số đo cả cạnh (đường kích thước): chỉ phía ngoài · đoạn con trên cạnh có đường kích thước: sát cạnh, KHÔNG vượt đường kích thước, hoặc phía trong
    const phia = laKich[j] ? [1] : [1, -1]
    const ungVien = []
    const truot = [0]
    for (let x = 2; x <= 0.35 * l; x += 2) truot.push(x, -x)
    const [ga, ge] = laKich[j] ? [kichVe[j].a2, kichVe[j].e2] : [a, e]
    for (const ph of phia) for (const sl of truot) for (let t = CACH; t <= 40; t += 1) {
      const u = [ra[0] * ph, ra[1] * ph], nua = Math.abs(u[0]) * w / 2 + Math.abs(u[1]) * hc / 2
      if (ph === 1 && kichCua[j] >= 0 && t + 2 * nua + CACH > DK[kichCua[j]]) continue
      const c = [goc[0] + dd[0] * sl + u[0] * (t + nua), goc[1] + dd[1] * sl + u[1] * (t + nua)]
      ungVien.push({ c, diem: t + 0.25 * Math.abs(sl) + (ph < 0 ? 10 : 0) })
    }
    const tot = datChu(n.chu, false, ungVien, (k) => hoSo(k, doan, cham, daDat, 0.5).dat && nhin(tamK(k), gan1(tamK(k), ga, ge)))
    if (!tot) { ok(id, `số đo "${n.chu}" không có chỗ đủ hở`, false); datLoi++; return }
    daDat.push(tot.k)
    chuSvg.push(`<text x="${tot.x.toFixed(1)}" y="${tot.y.toFixed(1)}" font-size="${CO}" font-family="Times New Roman, serif" fill="${MAU}">${n.chu}</text>`)
  })
  const cuoi = svg.lastIndexOf('</svg>')
  svg = svg.slice(0, cuoi) + chuSvg.join('') + svg.slice(cuoi)

  // ── lượt kiểm CUỐI, đọc lại từ chính SVG: có chữ nào hụt khoảng hở ⇒ ✗ và KHÔNG xuất hình ──
  const kq = kiemKhoangHo(svg, S)
  for (const x of kq.loi) ok(id, x, false)
  for (const [k, v] of Object.entries(kq.nho)) NHO[k] = Math.min(NHO[k], v)
  const loiNhan = kiemSvg(svg)
  ok(id, `tên / nhãn đè nét: ${loiNhan.join('; ')}`, loiNhan.length === 0)
  if (datLoi || kq.loi.length || loiNhan.length) continue
  // bỏ thẻ <svg> ngoài (hinh() tự bọc), chữ và chấm không ăn nét viền của nhóm
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/<(text|circle)\b/g, '<$1 stroke="none"')
  // cắt khung sát nội dung (nét + chữ) chừa 12 px
  const [bx0, by0, bx1, by1] = khungNoiDung(svg)
  hinh(id, [P(bx0, by0), P(bx1, by1)], inner, { pad: 12, padDuoi: 12 })
}

// ============================================================================
// KHOẢNG HỞ CHỮ – NÉT (luật điều phối 06/12, Thùy: tên / nhãn không đè, không chạm đường)
//   tên điểm: cách chấm của chính điểm ≥ 4 px · cách nét đi QUA điểm đó ≥ 4 px · cách mọi nét / chấm khác ≥ 8 px
//   số đo:    cách mọi nét và mọi chấm ≥ 8 px
//   hai chữ bất kỳ cách nhau ≥ 4 px
// Khung chữ ước RỘNG hơn chữ in thật (Times; chữ nghiêng lấn trái–phải, Q có đuôi) để không lọt.
// ============================================================================
function hopChu(t, x, y, co, nghieng) {
  if (nghieng) {
    const w = [...t].reduce((a, ch) => a + co * (RONG_NGHIENG[ch] ?? 0.72), 0)
    return { x0: x - 0.1 * co, x1: x + w + 0.08 * co, y0: y - 0.74 * co, y1: y + (/[Q]/.test(t) ? 0.3 : 0.22) * co }
  }
  const w = [...t].reduce((a, ch) => a + co * (ch === 'm' ? 0.8 : ch === ' ' ? 0.3 : 0.52), 0)
  return { x0: x - 0.02 * co, x1: x + w + 0.02 * co, y0: y - 0.72 * co, y1: y + 0.2 * co }
}
function hoTen(k, p, qua, doan, cham, daDat, du = 0) {   // du = độ dư lúc ĐẶT (toạ độ chữ làm tròn 0,1 px)
  const rCham = 2.8
  const chinh = kcDiemHop(p, k) - rCham
  let quaN = Infinity, khac = Infinity
  for (const [a, e] of doan) { const d = khoangCach(a, e, k); if (qua.some(([x, y]) => x === a && y === e)) quaN = Math.min(quaN, d); else khac = Math.min(khac, d) }
  for (const c of cham) if (Math.hypot(c[0] - p[0], c[1] - p[1]) > 0.5) khac = Math.min(khac, kcDiemHop(c, k) - rCham)
  const chu = Math.min(Infinity, ...daDat.map((o) => kcHopHop(o, k)))
  return { dat: chinh >= HO_TEN + du && quaN >= HO_TEN + du && khac >= CACH + du && chu >= HO_CHU + du, chinh, quaN, khac, chu }
}
function hoSo(k, doan, cham, daDat, du = 0) {
  const net = Math.min(Infinity, ...doan.map(([a, e]) => khoangCach(a, e, k)), ...cham.map((c) => kcDiemHop(c, k) - 2.8))
  const chu = Math.min(Infinity, ...daDat.map((o) => kcHopHop(o, k)))
  return { dat: net >= CACH + du && chu >= HO_CHU + du, net, chu }
}
// đọc SVG đã xong: nét (line, polyline), chấm (circle r ≤ 4), chữ (text)
function phanTich(svg) {
  const doan = [], cham = [], chu = []
  const g = (the, k) => +the.match(new RegExp(`\\s${k}="([^"]*)"`))[1]
  for (const m of svg.matchAll(/<line\b[^>]*>/g)) doan.push([[g(m[0], 'x1'), g(m[0], 'y1')], [g(m[0], 'x2'), g(m[0], 'y2')]])
  for (const m of svg.matchAll(/<polyline\b[^>]*points="([^"]*)"/g)) { const ds = m[1].trim().split(/\s+/).map((c) => c.split(',').map(Number)); for (let i = 1; i < ds.length; i++) doan.push([ds[i - 1], ds[i]]) }
  for (const m of svg.matchAll(/<path\b[^>]*\sd="([^"]*)"/g)) {   // mép vùng tô: M x y L x y … Z
    const so = m[1].match(/-?[\d.]+/g).map(Number), ds = []
    for (let i = 0; i + 1 < so.length; i += 2) ds.push([so[i], so[i + 1]])
    if (/Z\s*$/.test(m[1])) ds.push(ds[0])
    for (let i = 1; i < ds.length; i++) doan.push([ds[i - 1], ds[i]])
  }
  for (const m of svg.matchAll(/<circle\b[^>]*>/g)) if (g(m[0], 'r') <= 4) cham.push([g(m[0], 'cx'), g(m[0], 'cy')])
  for (const m of svg.matchAll(/<text\b[^>]*>[^<]*<\/text>/g)) {
    const t = m[0].match(/>([^<]*)</)[1], nghieng = /font-style="italic"/.test(m[0])
    chu.push({ t, nghieng, k: hopChu(t, g(m[0], 'x'), g(m[0], 'y'), g(m[0], 'font-size'), nghieng) })
  }
  return { doan, cham, chu }
}
function kiemKhoangHo(svg, S) {
  const { doan, cham, chu } = phanTich(svg)
  const loi = [], nho = { tenCham: Infinity, tenQua: Infinity, tenKhac: Infinity, soNet: Infinity, chuChu: Infinity }
  chu.forEach((c, i) => {
    const khac = chu.filter((_, j) => j !== i).map((o) => o.k)
    if (c.nghieng) {
      const p = S[c.t]
      if (!p) { loi.push(`chữ nghiêng "${c.t}" không phải tên điểm`); return }
      const qua = doan.filter(([a, e]) => kcDiemDoan(p, a, e) < 0.5)
      const r = hoTen(c.k, p, qua, doan, cham, khac)
      nho.tenCham = Math.min(nho.tenCham, r.chinh); nho.tenQua = Math.min(nho.tenQua, r.quaN); nho.tenKhac = Math.min(nho.tenKhac, r.khac); nho.chuChu = Math.min(nho.chuChu, r.chu)
      if (!r.dat) loi.push(`tên ${c.t}: cách chấm ${r.chinh.toFixed(1)} · nét qua điểm ${r.quaN.toFixed(1)} · nét/chấm khác ${r.khac.toFixed(1)} · chữ khác ${r.chu.toFixed(1)} px`)
    } else {
      const r = hoSo(c.k, doan, cham, khac)
      nho.soNet = Math.min(nho.soNet, r.net); nho.chuChu = Math.min(nho.chuChu, r.chu)
      if (!r.dat) loi.push(`số đo "${c.t}": cách nét/chấm ${r.net.toFixed(1)} · chữ khác ${r.chu.toFixed(1)} px`)
    }
  })
  return { loi, nho }
}
// khung bao nội dung thật của hình: đầu nét, chấm, vùng tô, khung chữ
function khungNoiDung(svg) {
  const { doan, cham, chu } = phanTich(svg)
  const xs = [], ys = [], them = (x, y) => { xs.push(x); ys.push(y) }
  for (const [a, e] of doan) { them(...a); them(...e) }
  for (const c of cham) { them(c[0] - 3, c[1] - 3); them(c[0] + 3, c[1] + 3) }
  for (const m of svg.matchAll(/<path\b[^>]*\sd="([^"]*)"/g)) { const so = m[1].match(/-?[\d.]+/g).map(Number); for (let i = 0; i + 1 < so.length; i += 2) them(so[i], so[i + 1]) }
  for (const c of chu) { them(c.k.x0, c.k.y0); them(c.k.x1, c.k.y1) }
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
}
function kcDiemDoan(p, q, r) { const v = [r[0] - q[0], r[1] - q[1]], l2 = v[0] * v[0] + v[1] * v[1]; const t = l2 ? Math.max(0, Math.min(1, ((p[0] - q[0]) * v[0] + (p[1] - q[1]) * v[1]) / l2)) : 0; return Math.hypot(p[0] - q[0] - t * v[0], p[1] - q[1] - t * v[1]) }
// điểm gần p nhất trên đoạn qr
function gan1(p, q, r) { const v = [r[0] - q[0], r[1] - q[1]], l2 = v[0] * v[0] + v[1] * v[1]; const t = l2 ? Math.max(0, Math.min(1, ((p[0] - q[0]) * v[0] + (p[1] - q[1]) * v[1]) / l2)) : 0; return [q[0] + t * v[0], q[1] + t * v[1]] }
// hai đoạn cắt nhau thật (cắt chéo, không tính chạm đầu mút)
function catHan(a, b, c, d) { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0 }
function kcDiemHop(p, k) { return Math.hypot(Math.max(k.x0 - p[0], 0, p[0] - k.x1), Math.max(k.y0 - p[1], 0, p[1] - k.y1)) }
function kcHopHop(a, b) { return Math.hypot(Math.max(a.x0 - b.x1, 0, b.x0 - a.x1), Math.max(a.y0 - b.y1, 0, b.y0 - a.y1)) }
function khoangCach(a, b, k) {
  const trong = (p) => p[0] >= k.x0 && p[0] <= k.x1 && p[1] >= k.y0 && p[1] <= k.y1
  if (trong(a) || trong(b)) return 0
  const g = [[k.x0, k.y0], [k.x1, k.y0], [k.x1, k.y1], [k.x0, k.y1]]
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]))
  for (let i = 0; i < 4; i++) { const c = g[i], d = g[(i + 1) % 4]; if (o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b)) return 0 }
  return Math.min(kcDiemHop(a, k), kcDiemHop(b, k), ...g.map((c) => kcDiemDoan(c, a, b)))
}
await xuatTat(dir)
console.log(`khoảng hở nhỏ nhất cả lô (px): tên–chấm của nó ${NHO.tenCham.toFixed(1)} · tên–nét qua điểm ${NHO.tenQua.toFixed(1)} · tên–nét/chấm khác ${NHO.tenKhac.toFixed(1)} · số đo–nét/chấm ${NHO.soNet.toFixed(1)} · chữ–chữ ${NHO.chuChu.toFixed(1)}`)
console.log(loi ? `✗ ${loi} lỗi hình` : `✔ ${lo.length} hình, mọi kiểm toạ độ đạt`)
process.exit(loi ? 1 : 0)
