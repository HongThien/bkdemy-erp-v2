// ============================================================================
// k5-dt-chung-cao-hinh.mjs — VẼ hình đề (đúng tỉ lệ số liệu) cho lô kho-rules/dai/clone/k5-dt-chung-cao.json (NDB03603 · NDB03604).
//   node scripts/kho/clone/k5-dt-chung-cao-hinh.mjs [<lo.json>] [<thư mục ra>]      (mặc định: C:/Users/WBPC/bk-kho-lam-viec/k5-dt-chung-cao/hinh)
// Mỗi câu một tệp <id>.png (+ .svg). Hình CHỈ mang dữ kiện đề cho (nhãn lấy từ trường `hinh.nhan`), không mang đại lượng phải tìm.
// Kiểm bằng code ngay khi dựng (✔/✗): tỉ lệ hai đoạn đáy, chiều cao chung, hai đáy song song, điểm kéo dài thẳng hàng với đáy.
// ============================================================================
import { readFileSync } from 'node:fs'
import { P, seg, hinh, xuatTat, label, num, fill, dist } from '../../anh/ve_hinh_lib.mjs'

const vao = process.argv[2] ?? 'kho-rules/dai/clone/k5-dt-chung-cao.json'
const dir = process.argv[3] ?? 'C:/Users/WBPC/bk-kho-lam-viec/k5-dt-chung-cao/hinh'
const lo = JSON.parse(readFileSync(vao, 'utf8'))
const TO = '#cfe8f5'
let loi = 0
const ok = (id, t, c) => { if (!c) { console.log('✗', id, t); loi++ } }
const near = (a, b) => Math.abs(a - b) < 1e-6
const rong = (t, size = 21) => String(t).length * size * 0.5          // ước lượng bề rộng chữ (px)
const tb = (...ps) => P(ps.reduce((s, p) => s + p.x, 0) / ps.length, ps.reduce((s, p) => s + p.y, 0) / ps.length)
/** nhãn độ dài một đoạn nằm ngang: cùng hàng với tên đỉnh nếu đoạn đủ dài, không thì xuống hàng thứ hai. duoi=true: dưới đường; false: trên đường */
function doDai(a, b, t, duoi, coChu = true) {
  const m = tb(a, b), dai = Math.abs(b.x - a.x), hang2 = coChu && dai < rong(t) + 56
  const y = duoi ? a.y + (hang2 ? 54 : 29) : a.y - (hang2 ? 38 : 13)
  return { svg: num(P(m.x, y), t, 0, 0, 21), y }
}
/** nhãn diện tích trong tam giác đáy a–b, đỉnh dinh: đặt trên trung tuyến, gần đáy (chỗ tam giác còn rộng); viền chữ cùng màu nền để chữ không dính nét */
function dienTich(a, b, dinh, t, nen = '#fff') {
  const day = Math.abs(b.x - a.x), vua = (tl, size) => rong(t, size) + 12 <= day * (1 - tl)
  const [tl, size] = vua(0.26, 21) ? [0.26, 21] : vua(0.17, 21) ? [0.17, 21] : [0.17, 17]
  const m = tb(a, b), c = P(m.x + (dinh.x - m.x) * tl, m.y + (dinh.y - m.y) * tl)
  return `<text x="${c.x.toFixed(1)}" y="${(c.y + 7).toFixed(1)}" text-anchor="middle" fill="#111" stroke="${nen}" stroke-width="5" paint-order="stroke" stroke-linejoin="round" font-family="'Times New Roman',Times,serif" font-size="${size}">${t}</text>`
}

for (const c of lo) {
  const h = c.hinh, n = h.nhan
  if (h.loai === 'tg') {
    const [X, Y, Z, W] = h.ten, day = h.m + h.n
    const k = Math.min(430 / day, (n.ca ? 230 : 270) / h.h), H = h.h * k
    const pY = P(0, H), pZ = P(day * k, H), pW = P(h.m * k, H), pX = P(h.ax * day * k, 0)
    ok(c.id, 'tỉ lệ hai đoạn đáy', near(dist(pY, pW) / dist(pW, pZ), h.m / h.n))
    ok(c.id, 'chiều cao chung / đáy', near((pY.y - pX.y) / dist(pY, pZ), h.h / day))
    ok(c.id, 'W nằm trên YZ', near(pW.y, pY.y) && pW.x > pY.x && pW.x < pZ.x)
    ok(c.id, 'chân đường cao không trùng W', Math.abs(pX.x - pW.x) > 0.08 * dist(pY, pZ))
    const body = [], khung = [pX, pY, pZ, P(0, -34), P(0, H + 36)]
    if (h.to === 'l') body.push(fill([pX, pY, pW], TO))
    if (h.to === 'r') body.push(fill([pX, pW, pZ], TO))
    body.push(seg(pX, pY), seg(pX, pZ), seg(pY, pZ), seg(pX, pW))
    body.push(label(pX, X, 0, -12), label(pY, Y, -10, 27), label(pZ, Z, 10, 27), label(pW, W, 0, 29))
    let yMax = H + 36
    if (n.l) { const d = doDai(pY, pW, n.l, true); body.push(d.svg); yMax = Math.max(yMax, d.y + 10) }
    if (n.r) { const d = doDai(pW, pZ, n.r, true); body.push(d.svg); yMax = Math.max(yMax, d.y + 10) }
    if (n.ca) {
      const y = yMax + 12
      body.push(`<g stroke-width="1.4">${seg(P(pY.x, y), P(pZ.x, y))}${seg(P(pY.x, y - 6), P(pY.x, y + 6))}${seg(P(pZ.x, y - 6), P(pZ.x, y + 6))}</g>`, num(P(tb(pY, pZ).x, y + 24), n.ca, 0, 0, 21))
      yMax = y + 32
    }
    if (n.sl) body.push(dienTich(pY, pW, pX, n.sl, h.to === 'l' ? TO : '#fff'))
    if (n.sr) body.push(dienTich(pW, pZ, pX, n.sr, h.to === 'r' ? TO : '#fff'))
    khung.push(P(0, yMax))
    hinh(c.id, khung, body, { pad: 30, padDuoi: 8 })
  } else {
    const ten = h.ten, [A, B, C, D, E] = ten ?? []
    const phai = h.phia === 'B' ? Math.max(h.b, h.xa + h.a + h.e) : h.phia === 'C' ? h.b + h.e : h.b
    const trai = h.phia === 'D' ? h.e : 0
    const k = Math.min(440 / (phai + trai), 260 / h.h), H = h.h * k
    const pD = P(0, H), pC = P(h.b * k, H), pA = P(h.xa * k, 0), pB = P((h.xa + h.a) * k, 0)
    const pE = h.phia === 'C' ? P((h.b + h.e) * k, H) : h.phia === 'D' ? P(-h.e * k, H) : P((h.xa + h.a + h.e) * k, 0)
    const tg = h.phia === 'C' ? [pB, pC, pE] : h.phia === 'D' ? [pA, pD, pE] : [pB, pE, pC]
    ok(c.id, 'hai đáy song song (nằm ngang)', near(pA.y, pB.y) && near(pD.y, pC.y))
    ok(c.id, 'đáy bé / đáy lớn', near(dist(pA, pB) / dist(pD, pC), h.a / h.b))
    ok(c.id, 'chiều cao / đáy lớn', near((pD.y - pA.y) / dist(pD, pC), h.h / h.b))
    ok(c.id, 'đoạn kéo dài / đáy lớn', near(dist(h.phia === 'C' ? pC : h.phia === 'D' ? pD : pB, pE) / dist(pD, pC), h.e / h.b))
    ok(c.id, 'E thẳng hàng với đáy được kéo dài, nằm ngoài đáy', h.phia === 'C' ? near(pE.y, H) && pE.x > pC.x : h.phia === 'D' ? near(pE.y, H) && pE.x < pD.x : near(pE.y, 0) && pE.x > pB.x)
    ok(c.id, 'A, B nằm phía trong đáy lớn', pA.x > pD.x && pB.x < pC.x)
    const body = [fill(tg, TO), seg(pA, pB), seg(pB, pC), seg(pC, pD), seg(pD, pA)]
    if (h.phia === 'C') body.push(seg(pB, pE), seg(pC, pE))
    else if (h.phia === 'D') body.push(seg(pA, pE), seg(pD, pE))
    else body.push(seg(pB, pE), seg(pE, pC))
    let yMin = -34, yMax = H + 36
    if (ten) {
      body.push(label(pA, A, -6, -12), label(pB, B, h.phia === 'B' ? 0 : 6, -12), label(pC, C, h.phia === 'C' ? 0 : 10, 29), label(pD, D, h.phia === 'D' ? 0 : -10, 29))
      body.push(h.phia === 'C' ? label(pE, E, 10, 29) : h.phia === 'D' ? label(pE, E, -10, 29) : label(pE, E, 8, -12))
    }
    const them = (d) => { body.push(d.svg); yMin = Math.min(yMin, d.y - 24); yMax = Math.max(yMax, d.y + 10) }
    if (n.a) them(doDai(pA, pB, n.a, false, !!ten))
    if (n.b) them(doDai(pD, pC, n.b, true, !!ten))
    if (n.e) them(h.phia === 'C' ? doDai(pC, pE, n.e, true, !!ten) : h.phia === 'D' ? doDai(pE, pD, n.e, true, !!ten) : doDai(pB, pE, n.e, false, !!ten))
    if (n.S) body.push(num(tb(pA, pB, pC, pD), n.S, 0, 7, 21))
    if (n.St) body.push(h.phia === 'C' ? dienTich(pC, pE, pB, n.St, TO) : h.phia === 'D' ? dienTich(pE, pD, pA, n.St, TO) : dienTich(pB, pE, pC, n.St, TO))
    hinh(c.id, [pA, pB, pC, pD, pE, P(0, yMin), P(0, yMax)], body, { pad: 30, padDuoi: 8 })
  }
}
if (loi) { console.error(`\n${loi} lỗi dựng hình — không xuất.`); process.exit(1) }
console.log(`✔ dựng hình: ${lo.length} hình khớp số liệu (tỉ lệ đáy, chiều cao, thẳng hàng)`)
await xuatTat(dir)
