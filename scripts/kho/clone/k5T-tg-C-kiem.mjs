// ============================================================================
// k5T-tg-C-kiem.mjs — BỘ KIỂM ĐỘC LẬP cho lô 5T "Tam giác và hình thang" NCH00664, nhóm "Diện tích gián tiếp" — trạm C (Thùy 06/12)
// KHÔNG import gì từ k5T-tg-C-sinh.mjs. Cách kiểm KHÁC hẳn cách giải lớp 5 của bộ sinh:
//   - đọc lại hình từ CHỮ của đề (tên hình, điểm nằm trên cạnh nào, mọi hệ thức đoạn trong $…$, giao điểm, dữ kiện diện tích),
//     dựng lại bằng TOẠ ĐỘ phân số (BigInt) — chiều dài các đoạn trên mỗi cạnh giải bằng hệ phương trình bậc nhất;
//   - diện tích mọi miếng tính bằng công thức toạ độ (shoelace); đề chỉ cho tỉ số ⇒ dựng 2 hình khác dạng, đáp số phải như nhau;
//   - so đáp số, tính lại MỌI chuỗi a=b=c ở Phần 2 (thay S_{…} và đoạn XY bằng số đo trên mô hình), đối chiếu từng câu
//     "Diện tích … là", "Độ dài đoạn … là", "… ứng với số phần", "Coi … phần", "chung đường cao hạ từ P xuống QR" với mô hình;
//   - mọi số trong đề phải được dùng (đổi một số trong đề là lộ);
//   - hình: mọi hệ thức của đề phải đúng trên toạ độ hình, nhãn chỉ mang dữ kiện đề, vùng tô là hình được hỏi.
//   node scripts/kho/clone/k5T-tg-C-kiem.mjs kho-rules/dai/clone/k5T-tg-C.json [--tu-thu]
// ============================================================================
import { readFileSync } from 'node:fs'

// ── phân số ─────────────────────────────────────────────────────────────────────────────────────────────────────
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a }
function F(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error('chia cho 0'); if (d < 0n) { n = -n; d = -d } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g } }
const cong = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d)
const tru = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d)
const nhan = (a, b) => F(a.n * b.n, a.d * b.d)
const chia = (a, b) => F(a.n * b.d, a.d * b.n)
const bang = (a, b) => a.n === b.n && a.d === b.d
const am = (a) => a.n < 0n
const zero = F(0), mot = F(1)
const tuyet = (a) => (am(a) ? F(-a.n, a.d) : a)
const soF = (s) => { const [ng, tp = ''] = s.split(','); return F(BigInt(ng + tp), 10n ** BigInt(tp.length)) }
const viet = (a) => { if (a.n <= 0n || 100n % a.d !== 0n) return null; const v = a.n * (100n / a.d), ng = v / 100n, du = v % 100n; return du === 0n ? `${ng}` : `${ng},${String(du).padStart(2, '0').replace(/0$/, '')}` }
const thuc = (a) => Number(a.n) / Number(a.d)

// ── hình học phân số ────────────────────────────────────────────────────────────────────────────────────────────
const vt = (p, q) => [tru(q[0], p[0]), tru(q[1], p[1])]
const tichCheo = (u, v) => tru(nhan(u[0], v[1]), nhan(u[1], v[0]))
const thangHang = (p, q, r) => tichCheo(vt(p, q), vt(p, r)).n === 0n
function dienTich(pts) { let s = zero; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s = cong(s, tru(nhan(a[0], b[1]), nhan(b[0], a[1]))) } return chia(tuyet(s), F(2)) }
function giao(a, b, c, d) {
  const r = vt(a, b), s = vt(c, d), den = tichCheo(r, s)
  if (den.n === 0n) throw new Error('hai đoạn song song')
  const t = chia(tichCheo(vt(a, c), s), den), u = chia(tichCheo(vt(a, c), r), den)
  if (!(t.n > 0n && thuc(t) < 1 && u.n > 0n && thuc(u) < 1)) throw new Error('giao điểm không nằm trong hai đoạn')
  return [cong(a[0], nhan(t, r[0])), cong(a[1], nhan(t, r[1]))]
}
/** đa giác đơn (không tự cắt) */
function donGian(pts) {
  const n = pts.length
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    if (Math.abs(i - j) <= 1 || (i === 0 && j === n - 1)) continue
    const [a, b, c, d] = [pts[i], pts[(i + 1) % n], pts[j], pts[(j + 1) % n]]
    const s1 = thuc(tichCheo(vt(a, b), vt(a, c))), s2 = thuc(tichCheo(vt(a, b), vt(a, d))), s3 = thuc(tichCheo(vt(c, d), vt(c, a))), s4 = thuc(tichCheo(vt(c, d), vt(c, b)))
    if (s1 * s2 < 0 && s3 * s4 < 0) return false
  }
  return true
}

// ── hệ phương trình bậc nhất (phân số) ──────────────────────────────────────────────────────────────────────────
/** hang: [hệ số…, hằng] nghĩa là Σ a_i x_i = hằng. Trả { gt: Map biến→giá trị } sau khi gán biến tự do bằng tuDo(i) */
function giaiHe(hang, nBien, tuDo, cotSau = 0) {
  const A = hang.map((h) => [...h])
  const truc = []
  let r = 0
  for (const c of [...Array(nBien).keys()].map((i) => (i + cotSau) % nBien)) { if (r >= A.length) break
    const p = A.findIndex((h, i) => i >= r && h[c].n !== 0n)
    if (p < 0) continue
    ;[A[r], A[p]] = [A[p], A[r]]
    const k = A[r][c]; A[r] = A[r].map((x) => chia(x, k))
    for (let i = 0; i < A.length; i++) if (i !== r && A[i][c].n !== 0n) { const f = A[i][c]; A[i] = A[i].map((x, j) => tru(x, nhan(f, A[r][j]))) }
    truc.push(c); r++
  }
  for (let i = r; i < A.length; i++) if (A[i][nBien].n !== 0n) throw new Error('hệ thức trong đề mâu thuẫn')
  const gt = new Array(nBien).fill(null)
  for (let c = 0; c < nBien; c++) if (!truc.includes(c)) gt[c] = tuDo(c)
  truc.forEach((c, i) => { let v = A[i][nBien]; for (let j = 0; j < nBien; j++) if (j !== c && A[i][j].n !== 0n) v = tru(v, nhan(A[i][j], gt[j])); gt[c] = v })
  return gt
}
const hoanVi = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => hoanVi([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r])))

// ── đọc công thức ───────────────────────────────────────────────────────────────────────────────────────────────
const DON_VI = /\\,\(?(mm|cm|dm|m)(\^2)?\)?$/
/** tách token: số, \dfrac, S_{…}, đoạn XY, toán tử */
function tachToken(s) {
  const t = []; let i = 0
  while (i < s.length) {
    const r = s.slice(i)
    let m
    if (/^\s/.test(r)) { i++; continue }
    if ((m = r.match(/^\\dfrac/))) { t.push({ k: 'frac' }); i += m[0].length; continue }
    if ((m = r.match(/^\\times/))) { t.push({ k: 'op', v: '*' }); i += m[0].length; continue }
    if ((m = r.match(/^S_\{([A-Z]+)\}/))) { t.push({ k: 'S', v: m[1] }); i += m[0].length; continue }
    if ((m = r.match(/^[A-Z]{2}(?![A-Z])/))) { t.push({ k: 'doan', v: m[0] }); i += 2; continue }
    if ((m = r.match(/^\d+(?:,\d+)?/))) { t.push({ k: 'so', v: soF(m[0]), raw: m[0] }); i += m[0].length; continue }
    if ('+-:(){}'.includes(r[0])) { t.push({ k: r[0] === '{' || r[0] === '}' ? r[0] : 'op', v: r[0] === ':' ? '/' : r[0] }); i++; continue }
    throw new Error(`không đọc được "${r.slice(0, 12)}"`)
  }
  return t
}
/** tính biểu thức; giaTri(tok) cho S và đoạn */
function tinhBT(s, giaTri) {
  const t = tachToken(s); let p = 0
  const xem = () => t[p], an = () => t[p++]
  const bt = () => { let v = hang(); while (xem() && xem().k === 'op' && '+-'.includes(xem().v)) { const o = an().v, w = hang(); v = o === '+' ? cong(v, w) : tru(v, w) } return v }
  const hang = () => { let v = thua(); while (xem() && xem().k === 'op' && '*/'.includes(xem().v)) { const o = an().v, w = thua(); v = o === '*' ? nhan(v, w) : chia(v, w) } return v }
  const ngoac = () => { if (an()?.k !== '{') throw new Error('thiếu {'); const v = bt(); if (an()?.k !== '}') throw new Error('thiếu }'); return v }
  const thua = () => {
    const x = an()
    if (!x) throw new Error('biểu thức cụt')
    if (x.k === 'so') return x.v
    if (x.k === 'frac') { const a = ngoac(), b = ngoac(); return chia(a, b) }
    if (x.k === 'S' || x.k === 'doan') return giaTri(x)
    if (x.k === 'op' && x.v === '(') { const v = bt(); if (an()?.v !== ')') throw new Error('thiếu )'); return v }
    throw new Error('token lạ')
  }
  const v = bt(); if (p !== t.length) throw new Error('thừa token'); return v
}
const coSo = (s) => /\d/.test(s.replace(/\^2/g, ''))

// ── dựng mô hình từ chữ của đề ──────────────────────────────────────────────────────────────────────────────────
const BIEN_THE = [
  { tg: [F(3), F(5)], hcn: [F(10), F(6)], thang: { x0: F(2), h: F(5), tren: F(5), duoi: F(12) } },
  { tg: [F(7), F(3)], hcn: [F(7), F(11)], thang: { x0: F(1), h: F(3), tren: F(4), duoi: F(9) } },
]
const canhKhop = (c, X, Y) => (c.P === X && c.Q === Y) || (c.P === Y && c.Q === X)

/** đọc đề ⇒ { diem, canh, tuyetDoi, lam (λ), quan hệ để kiểm hình } */
function dungMoHinh(nd, bt) {
  const chunks = [...nd.matchAll(/\$([^$]*)\$/g)].map((m) => ({ s: m[1], i: m.index, het: m.index + m[0].length, dung: false }))
  const tuyet = []   // {XY, v}
  const quanHe = []  // chuỗi hệ thức đoạn (để kiểm hình)
  for (const c of chunks) {
    if (/S_\{/.test(c.s) || !/^[A-Z]{2}=/.test(c.s)) continue
    const ps = c.s.split('=')
    quanHe.push(ps)
    c.dung = true
    if (ps.length === 2 && /^\d+(,\d+)?$/.test(ps[1])) tuyet.push({ XY: ps[0], v: soF(ps[1]) })
  }
  const absOf = (XY) => { const r = tuyet.find((x) => x.XY === XY || x.XY === XY[1] + XY[0]); return r ? r.v : null }
  const M = { diem: {}, canh: [], tuyetDoi: false, quanHe, tuyet, tren: [], giaoDiem: [], vuong: [], song: [], dacBiet: false }
  let m
  // ─ hình riêng (toạ độ đọc thẳng từ số đo) ─
  if ((m = nd.match(/hình thang vuông ([A-Z])([A-Z])([A-Z])([A-Z]) \(vuông góc tại \1 và \4\)/))) {
    const [, A, B, C, D] = m, H = (nd.match(/Kẻ ([A-Z])([A-Z]) vuông góc với ([A-Z]{2}) \(\2 nằm trên \3\)/) ?? [])[2]
    if (!H) throw new Error('thiếu đường cao BH')
    const ab = absOf(A + B), ad = absOf(A + D), dc = absOf(D + C), hc = absOf(H + C)
    if (!ab || !ad || (!dc && !hc)) throw new Error('hình thang vuông thiếu số đo')
    const xc = dc ?? cong(ab, hc)
    if (dc && hc && !bang(dc, cong(ab, hc))) throw new Error('DC ≠ AB + HC')
    Object.assign(M.diem, { [D]: [zero, zero], [A]: [zero, ad], [B]: [ab, ad], [H]: [ab, zero], [C]: [xc, zero] })
    M.tuyetDoi = true; M.dacBiet = true
  } else if ((m = nd.match(/tứ giác ([A-Z])([A-Z])([A-Z])([A-Z]) có ([A-Z])([A-Z]) và ([A-Z])([A-Z]) cùng vuông góc với \1\4 \(\6, \8 nằm trên \1\4\)/))) {
    const [, A, B, C, D, , H, , K] = m
    const ah = absOf(A + H), hk = absOf(H + K), kd = absOf(K + D), ad = absOf(A + D), bh = absOf(B + H), ck = absOf(C + K)
    if (!ah || !kd || !bh || !ck || (!hk && !ad)) throw new Error('tứ giác thiếu số đo')
    const xd = ad ?? cong(cong(ah, hk), kd), xk = tru(xd, kd)
    if (hk && ad && !bang(cong(ah, hk), xk)) throw new Error('AH + HK + KD ≠ AD')
    if (!(thuc(xk) > thuc(ah))) throw new Error('K không nằm sau H')
    Object.assign(M.diem, { [A]: [zero, zero], [H]: [ah, zero], [K]: [xk, zero], [D]: [xd, zero], [B]: [ah, bh], [C]: [xk, ck] })
    M.tuyetDoi = true; M.dacBiet = true
  } else if ((m = nd.match(/[Hh]ai (?:mảnh bìa )?(hình vuông|hình chữ nhật) ([A-Z])([A-Z])([A-Z])([A-Z]) và \4([A-Z])([A-Z])([A-Z])/))) {
    const [, loai, A, B, C, D, E, G, H] = m
    if (!new RegExp(`ba điểm ${D}, ${C}, ${E} thẳng hàng, điểm ${H} nằm trên cạnh ${B}${C}`).test(nd)) throw new Error('thiếu điều kiện đặt hai hình')
    let a1, b1, a2, b2
    if (loai === 'hình vuông') { a1 = b1 = absOf(A + B); a2 = b2 = absOf(C + E) } else { a1 = absOf(A + B); b1 = absOf(A + D); a2 = absOf(C + E); b2 = absOf(E + G) }
    if (!a1 || !b1 || !a2 || !b2) throw new Error('hai hình thiếu số đo')
    if (!(thuc(b2) < thuc(b1))) throw new Error('H không nằm trên cạnh BC')
    Object.assign(M.diem, { [A]: [zero, b1], [B]: [a1, b1], [C]: [a1, zero], [D]: [zero, zero], [E]: [cong(a1, a2), zero], [G]: [cong(a1, a2), b2], [H]: [a1, b2] })
    M.tuyetDoi = true; M.dacBiet = true
  }
  if (M.dacBiet) {
    // mọi hệ thức đoạn của đề phải đúng trên toạ độ
    for (const ps of quanHe) { const vals = ps.map((p) => tinhBT(p, (x) => doDai(M, x.v))); if (!vals.every((v) => bang(v, vals[0]))) throw new Error(`hệ thức $${ps.join('=')}$ không khớp hình`) }
  } else {
    // ─ hình chung: tam giác / hình chữ nhật / hình thang + điểm trên cạnh ─
    let loai, ten
    if ((m = nd.match(/hình chữ nhật ([A-Z]{4})/))) { loai = 'hcn'; ten = m[1] }
    else if ((m = nd.match(/hình thang ([A-Z]{4}) có hai đáy ([A-Z]{2}) và ([A-Z]{2})/))) {
      loai = 'thang'; ten = m[1]
      const ok = (a, b) => a.split('').sort().join('') === b.split('').sort().join('')
      if (!(ok(m[2], ten[0] + ten[1]) && ok(m[3], ten[2] + ten[3]))) throw new Error('tên hai đáy không khớp tên hình thang')
    } else if ((m = nd.match(/tam giác ([A-Z]{3})/))) { loai = 'tg'; ten = m[1] }
    else throw new Error('không nhận ra hình chính')
    M.loai = loai; M.ten = ten
    const V = ten.split(''), n = V.length
    const canh = V.map((P, i) => ({ P, Q: V[(i + 1) % n], trong: [] }))
    // điểm trên cạnh
    const themTren = (R, XY) => {
      const c = canh.find((k) => canhKhop(k, XY[0], XY[1])); if (!c) throw new Error(`"${XY}" không phải cạnh của hình`)
      if (V.includes(R)) throw new Error(`${R} trùng đỉnh`)
      if (!c.trong.includes(R)) c.trong.push(R)
    }
    for (const x of nd.matchAll(/[Tt]rên cạnh ([A-Z]{2}) lấy (?:hai điểm ([A-Z]) và ([A-Z])|điểm ([A-Z]))/g)) { if (x[4]) themTren(x[4], x[1]); else { themTren(x[2], x[1]); themTren(x[3], x[1]) } }
    for (const x of nd.matchAll(/([A-Z]) nằm trên cạnh ([A-Z]{2})/g)) themTren(x[1], x[2])
    const trung = []
    for (const x of nd.matchAll(/([A-Z]) là trung điểm của cạnh ([A-Z]{2})/g)) { themTren(x[1], x[2]); trung.push([x[2][0] + x[1], x[1] + x[2][1]]) }
    // biến: ℓ mỗi cạnh + d mỗi điểm trong
    const nC = canh.length, ds = canh.flatMap((c) => c.trong), nBien = nC + ds.length
    const iD = (R) => nC + ds.indexOf(R)
    const bt0 = BIEN_THE[bt]
    const macDinh = (i) => {
      if (i >= nC) throw new Error(`thiếu dữ kiện để xác định vị trí điểm ${ds[i - nC]}`)
      if (loai === 'hcn') return bt0.hcn[i % 2]
      if (loai === 'thang') return i === 0 ? bt0.thang.tren : i === 2 ? bt0.thang.duoi : mot
      return mot
    }
    const ketQua = []
    const thuTu = canh.map((c) => hoanVi(c.trong))
    const tong = thuTu.reduce((s, x) => s * x.length, 1)
    for (let k = 0; k < tong; k++) {
      let r = k; const chon = thuTu.map((x) => { const v = x[r % x.length]; r = Math.floor(r / x.length); return v })
      // biểu thức tuyến tính của một đoạn: mảng hệ số + hằng
      const bieu = (XY) => {
        const ci = canh.findIndex((c, j) => { const ds2 = [c.P, ...chon[j], c.Q]; return ds2.includes(XY[0]) && ds2.includes(XY[1]) })
        if (ci < 0) throw new Error(`đoạn ${XY} không nằm trên cạnh nào`)
        const day = [canh[ci].P, ...chon[ci], canh[ci].Q]
        let a = day.indexOf(XY[0]), b = day.indexOf(XY[1]); if (a > b) [a, b] = [b, a]
        const he = new Array(nBien + 1).fill(zero)
        const toaDo = (X, dau) => { if (X === canh[ci].P) return; if (X === canh[ci].Q) he[ci] = cong(he[ci], F(dau)); else he[iD(X)] = cong(he[iD(X)], F(dau)) }
        toaDo(day[b], 1); toaDo(day[a], -1)
        return he
      }
      const mauPhan = (p) => {
        // p: 'XY' | 'n' | 'k\times XY' | '\dfrac{a}{b}\times XY' ⇒ { he, hang }
        let mm
        if ((mm = p.match(/^([A-Z]{2})$/))) return bieu(mm[1])
        if ((mm = p.match(/^(\d+(?:,\d+)?)$/))) { const he = new Array(nBien + 1).fill(zero); he[nBien] = soF(mm[1]); return he }
        if ((mm = p.match(/^(\d+)\\times ([A-Z]{2})$/))) return bieu(mm[2]).map((x) => nhan(x, F(mm[1])))
        if ((mm = p.match(/^\\dfrac\{(\d+)\}\{(\d+)\}\\times ([A-Z]{2})$/))) return bieu(mm[3]).map((x) => nhan(x, F(mm[1], mm[2])))
        throw new Error(`không đọc được hệ thức "${p}"`)
      }
      const hang = []
      for (const ps of [...quanHe, ...trung]) for (let i = 0; i + 1 < ps.length; i++) {
        const a = mauPhan(ps[i]), b = mauPhan(ps[i + 1])
        const h = a.map((x, j) => tru(x, b[j])); h[nBien] = tru(zero, h[nBien]); hang.push(h)
      }
      if (loai === 'hcn') { for (const [i, j] of [[0, 2], [1, 3]]) { const h = new Array(nBien + 1).fill(zero); h[i] = mot; h[j] = F(-1); hang.push(h) } }
      if (loai === 'tg') for (let i = 0; i < 3; i++) { const h = new Array(nBien + 1).fill(zero); h[i] = mot; h[nBien] = mot; hang.push(h) }
      if (loai === 'thang') for (const i of [1, 3]) { const h = new Array(nBien + 1).fill(zero); h[i] = mot; h[nBien] = mot; hang.push(h) }
      let gt
      try { gt = giaiHe(hang, nBien, macDinh, nC) } catch (e) { if (/mâu thuẫn/.test(e.message)) continue; throw e }
      // thứ tự phải đúng: 0 < d1 < d2 < ℓ
      const hopLe = canh.every((c, j) => { let truoc = zero; for (const R of chon[j]) { const d = gt[iD(R)]; if (!(thuc(d) > thuc(truoc))) return false; truoc = d } return thuc(gt[j]) > thuc(truoc) && thuc(gt[j]) > 0 })
      if (hopLe) ketQua.push({ chon, gt })
    }
    if (ketQua.length !== 1) throw new Error(ketQua.length ? 'đề cho nhiều cách đặt điểm' : 'không đặt được các điểm theo đề')
    const { chon, gt } = ketQua[0]
    // đỉnh
    if (loai === 'tg') Object.assign(M.diem, { [V[0]]: bt0.tg, [V[1]]: [zero, zero], [V[2]]: [F(10), zero] })
    else if (loai === 'hcn') { const w = gt[0], h = gt[1]; Object.assign(M.diem, { [V[0]]: [zero, h], [V[1]]: [w, h], [V[2]]: [w, zero], [V[3]]: [zero, zero] }) }
    else { const { x0, h } = bt0.thang; Object.assign(M.diem, { [V[0]]: [x0, h], [V[1]]: [cong(x0, gt[0]), h], [V[2]]: [gt[2], zero], [V[3]]: [zero, zero] }) }
    canh.forEach((c, j) => {
      const P = M.diem[c.P], Q = M.diem[c.Q], d = { [c.P]: zero, [c.Q]: gt[j] }
      for (const R of chon[j]) { const t = chia(gt[iD(R)], gt[j]); M.diem[R] = [cong(P[0], nhan(t, tru(Q[0], P[0]))), cong(P[1], nhan(t, tru(Q[1], P[1])))]; d[R] = gt[iD(R)]; M.tren.push({ R, P: c.P, Q: c.Q }) }
      M.canh.push({ P: c.P, Q: c.Q, day: [c.P, ...chon[j], c.Q], d, l: gt[j] })
    })
    M.tuyetDoi = tuyet.length > 0
    if (loai === 'hcn') M.vuong.push(...V.map((x, i) => [V[(i + 3) % 4], x, V[(i + 1) % 4]]))
    if (loai === 'thang') M.song.push([V[0], V[1], V[3], V[2]])
    // giao điểm
    for (const x of nd.matchAll(/[Hh]ai đoạn thẳng ([A-Z])([A-Z]) và ([A-Z])([A-Z]) cắt nhau tại ([A-Z])/g)) {
      const [, a, b, c, d, O] = x
      for (const X of [a, b, c, d]) if (!M.diem[X]) throw new Error(`chưa có điểm ${X}`)
      M.diem[O] = giao(M.diem[a], M.diem[b], M.diem[c], M.diem[d]); M.giaoDiem.push({ O, a, b, c, d })
    }
    // hình chữ nhật cắt ở góc: đỉnh thứ tư
    for (const x of nd.matchAll(/hình chữ nhật ([A-Z])([A-Z])([A-Z])([A-Z])/g)) {
      const [, W, X, Y, Z] = x
      if (x[1] + x[2] + x[3] + x[4] === ten) continue
      if (M.diem[Z] || !M.diem[W] || !M.diem[X] || !M.diem[Y]) throw new Error('hình chữ nhật phụ không dựng được')
      M.diem[Z] = [tru(cong(M.diem[W][0], M.diem[Y][0]), M.diem[X][0]), tru(cong(M.diem[W][1], M.diem[Y][1]), M.diem[X][1])]
      M.vuong.push([W, X, Y], [X, Y, Z])
    }
    // điểm còn thiếu
    for (const x of nd.matchAll(/(?:hình|tam giác|tứ giác) ([A-Z]{3,})/g)) for (const X of x[1]) if (!M.diem[X]) throw new Error(`đề nhắc điểm ${X} mà không nói vị trí`)
  }
  // ─ dữ kiện diện tích ⇒ λ ─
  const tenHinh = '(?:tam giác|tứ giác|hình thang|hình chữ nhật|hình vuông|hình)'
  const duKien = []   // { ve: (S)=>Fraction, v }
  const SX = (t) => { for (const X of t) if (!M.diem[X]) throw new Error(`dữ kiện nhắc điểm lạ ${X}`); return dienTich([...t].map((X) => M.diem[X])) }
  for (const c of chunks) {
    if (c.dung) continue
    const truoc = nd.slice(Math.max(0, c.i - 160), c.i)
    let mm
    if ((mm = c.s.match(/^(\d+(?:,\d+)?)\\,(mm|cm|dm|m)\^2$/))) {
      const v = soF(mm[1]); let x
      const sau = nd.slice(c.het, c.het + 12)
      if (/^, tức là \$S_/.test(sau)) { c.dung = true; c.nhacLai = v; continue }
      if ((x = truoc.match(new RegExp(`diện tích ${tenHinh} ([A-Z]{3,}) lớn hơn diện tích ${tenHinh} ([A-Z]{3,}) là $`)))) duKien.push({ ve: () => tru(SX(x[1]), SX(x[2])), v })
      else if ((x = truoc.match(new RegExp(`[Dd]iện tích ${tenHinh} ([A-Z]{3,}) là $`)))) duKien.push({ ve: () => SX(x[1]), v })
      else if ((x = truoc.match(new RegExp(`${tenHinh} ([A-Z]{3,}) có diện tích $`)))) duKien.push({ ve: () => SX(x[1]), v })
      else if (/diện tích thửa ruộng là $/.test(truoc) && M.ten) duKien.push({ ve: () => SX(M.ten), v })
      else throw new Error(`không rõ số diện tích $${c.s}$ là của hình nào`)
      c.dung = true
    } else if ((mm = c.s.match(/^S_\{([A-Z]+)\}([+-])S_\{([A-Z]+)\}=(\d+(?:,\d+)?)\\,(mm|cm|dm|m)\^2$/))) {
      const v = soF(mm[4]), [, X, dau, Y] = mm
      duKien.push({ ve: () => (dau === '+' ? cong(SX(X), SX(Y)) : tru(SX(X), SX(Y))), v })
      const nl = chunks.find((k) => k.het <= c.i && k.nhacLai && c.i - k.het < 20); if (nl && !bang(nl.nhacLai, v)) throw new Error('số nhắc lại không khớp')
      c.dung = true
    }
  }
  for (const c of chunks) if (!c.dung && coSo(c.s)) throw new Error(`số trong $${c.s}$ không được dùng`)
  if (M.tuyetDoi) { M.lam = mot; for (const k of duKien) if (!bang(k.ve(), k.v)) throw new Error('dữ kiện diện tích mâu thuẫn số đo') }
  else {
    if (!duKien.length) throw new Error('đề không cho số đo nào')
    const m0 = duKien[0].ve(); if (!(thuc(m0) > 0)) throw new Error('dữ kiện diện tích không dương')
    M.lam = chia(duKien[0].v, m0)
    for (const k of duKien.slice(1)) if (!bang(nhan(M.lam, k.ve()), k.v)) throw new Error('hai dữ kiện diện tích mâu thuẫn')
  }
  M.S = (t) => { for (const X of t) if (!M.diem[X]) throw new Error(`không có điểm ${X}`); const pts = [...t].map((X) => M.diem[X]); if (pts.length > 3 && !donGian(pts)) throw new Error(`hình ${t} tự cắt`); return nhan(M.lam, dienTich(pts)) }
  return M
}
/** độ dài đoạn trên mô hình: song song trục ⇒ số đo thật; trên cạnh xiên ⇒ đơn vị riêng của cạnh */
function doDai(M, XY) {
  const a = M.diem[XY[0]], b = M.diem[XY[1]]
  if (!a || !b) throw new Error(`không có đoạn ${XY}`)
  if (bang(a[0], b[0])) return tuyet(tru(a[1], b[1]))
  if (bang(a[1], b[1])) return tuyet(tru(a[0], b[0]))
  const c = M.canh.find((k) => k.day.includes(XY[0]) && k.day.includes(XY[1]))
  if (!c) throw new Error(`đoạn xiên ${XY} không nằm trên cạnh nào`)
  return tuyet(tru(c.d[XY[0]], c.d[XY[1]]))
}

export function diemRang(M) {
  if (M.dacBiet) return Object.keys(M.diem)
  return [...new Set([...M.tren.map((t) => t.R), ...M.giaoDiem.map((g) => g.O), ...M.vuong.flat(), ...M.song.map((x) => x[1])])]
}
export { dungMoHinh }

// ── luật trình bày ──────────────────────────────────────────────────────────────────────────────────────────────
const CAM = [[/[⇒⇔∈≤≥∀∃]/, 'ký hiệu ⇒ ⇔ ∈ ≤ ≥'], [/\\(Rightarrow|Leftrightarrow|in\b|le\b|ge\b|leq|geq|cdot|widehat|angle|frac\{)/, 'lệnh LaTeX cấm'],
  [/chuyển vế|phương trình|[Gg]ọi [^.]{0,30}là \$?[a-z]\$?[ .,]/, 'gọi ẩn / chuyển vế / phương trình'], [/đồng dạng|tỉ số diện tích|định lí|Ta-lét|Thalès|Menelaus|dãy tỉ số/i, 'kiến thức lớp trên']]
const MOC = ['**Phần 1. Hướng dẫn**', '**Mấu chốt:**', '**Bước 1.**', '**Chú ý:**', '**Phần 2. Trình bày**', 'Bài giải', 'Đáp số:']
const DANG = ['NDB03028', 'NDB03029', 'NDB03030', 'NDB03557']
const LOAI = '(tam giác|tứ giác|hình thang|hình chữ nhật|hình vuông|hình)'

export function kiemCau(c) {
  const loi = []
  try {
    const nd = c.noi_dung ?? '', lg = c.loi_giai ?? '', da = c.dap_an ?? '', tat = nd + '\n' + lg
    if (!DANG.includes(c.dang)) loi.push('dạng lạ')
    if (!/\(như hình vẽ\)/.test(nd)) loi.push('đề không ghi "(như hình vẽ)"')
    for (const [ten, s] of [['đề', nd], ['lời giải', lg], ['đáp án', da]]) if ((s.match(/\$/g) ?? []).length % 2) loi.push(`${ten}: lẻ dấu $`)
    for (const [re, ten] of CAM) if (re.test(tat + da)) loi.push(`vi phạm bảng cấm: ${ten}`)
    if ((tat + da).split('$').some((d, i) => i % 2 === 1 && /\d\.\d/.test(d))) loi.push('dấu chấm thập phân')
    if (/\d\.\d/.test(da)) loi.push('dấu chấm thập phân ở đáp án')
    if (tat.split('$').some((d, i) => i % 2 === 1 && /(?<![A-Za-z\\])[xyz](?![A-Za-z])/.test(d))) loi.push('chữ x / y làm ẩn trong công thức')
    let vt0 = -1
    for (const m of MOC) { const i = lg.indexOf(m, vt0 + 1); if (i < 0) { loi.push(`lời giải thiếu / sai thứ tự mốc "${m}"`); break } vt0 = i }
    const p1 = lg.split('**Phần 2. Trình bày**')[0] ?? '', p2 = lg.split('**Phần 2. Trình bày**')[1] ?? ''
    const soBuoc = (p1.match(/\*\*Bước \d+\.\*\*/g) ?? []).length
    if (soBuoc < 3 || soBuoc > 6) loi.push(`số bước ${soBuoc} (phải 3–6)`)
    ;(p1.match(/\*\*Bước (\d+)\.\*\*/g) ?? []).forEach((b, i) => { if (b !== `**Bước ${i + 1}.**`) loi.push('đánh số bước sai') })
    if (!p2.trim().endsWith(`Đáp số: ${da}.`)) loi.push('dòng "Đáp số" không trùng dap_an')
    if (p1.split('$').some((d, i) => i % 2 === 0 && /S_\{/.test(d))) loi.push('S_{…} nằm ngoài $ ở Phần 1')
    // đơn vị
    const dv = [...new Set([...nd.matchAll(/\$ (mm|cm|dm|m)\b/g), ...nd.matchAll(/\\,(mm|cm|dm|m)\^2/g)].map((m) => m[1]))]
    if (dv.length !== 1) throw new Error(`đề dùng ${dv.length} đơn vị`)
    const u = dv[0]
    // loai_cau
    const cauHoi = [...nd.matchAll(/Tính (tổng )?diện tích ([^.\n]*)\./g)]
    if (!cauHoi.length) throw new Error('không thấy câu hỏi')
    if (c.loai_cau !== (cauHoi.length > 1 ? 'tu_luan' : 'tra_loi_ngan')) loi.push('loai_cau sai')
    if (cauHoi.length > 1 && !/\na\) Tính/.test(nd)) loi.push('đề nhiều ý mà không ghi a) b)')
    // mô hình ở hai biến thể (chỉ có tỉ số ⇒ hình khác dạng, đáp số phải như nhau)
    const Ms = [dungMoHinh(nd, 0), dungMoHinh(nd, 1)]
    const hoiTen = (q) => {
      if (q[1]) { const x = q[2].match(/^(?:ba|hai) (?:tam giác|hình chữ nhật) ([A-Z]{3,})(?:, ([A-Z]{3,}))? và ([A-Z]{3,})$/); if (!x) throw new Error(`không đọc được câu hỏi "${q[0]}"`); return x.slice(1).filter(Boolean) }
      const x = q[2].match(new RegExp(`^${LOAI} ([A-Z]{3,})$`)); if (!x) throw new Error(`không đọc được câu hỏi "${q[0]}"`); return [x[2]]
    }
    const tinhHoi = (M) => cauHoi.map((q) => hoiTen(q).reduce((s, t) => cong(s, M.S(t)), zero))
    const kq0 = tinhHoi(Ms[0]), kq1 = tinhHoi(Ms[1])
    kq0.forEach((v, i) => { if (!bang(v, kq1[i])) loi.push('đáp số đổi theo dạng hình (đề thiếu dữ kiện)') })
    const vietDT = (v) => { const s = viet(v); if (!s) throw new Error(`đáp số ${thuc(v)} không đẹp`); return `$${s}\\,${u}^2$` }
    const dung = kq0.length === 1 ? vietDT(kq0[0]) : kq0.map((v, i) => `${'ab'[i]}) ${vietDT(v)}`).join('; ')
    if (da !== dung) loi.push(`đáp án "${da}" ≠ tính lại "${dung}"`)
    // ─ Phần 2: từng dòng ─
    const M = Ms[0]
    const gia = (x) => (x.k === 'S' ? M.S(x.v) : doDai(M, x.v))
    let mu = null
    const phan = (S, v, ten) => { if (!(thuc(S) > 0)) throw new Error(`${ten}: diện tích không dương`); const r = chia(v, S); if (mu === null) mu = r; else if (!bang(mu, r)) loi.push(`số phần của ${ten} không khớp hình`) }
    const dong = p2.split('\n').map((s) => s.trim()).filter(Boolean)
    for (const d of dong) {
      if (d.startsWith('Đáp số:')) continue
      // chuỗi a=b=c
      for (const mm of d.matchAll(/\$([^$]*)\$/g)) {
        const s = mm[1]
        if (!s.includes('=')) { if (coSo(s)) loi.push(`số không kiểm được: $${s}$`); continue }
        let vals
        try { vals = s.split('=').map((p) => tinhBT(p.replace(DON_VI, ''), gia)) } catch (e) { loi.push(`không tính được $${s}$: ${e.message}`); continue }
        if (!vals.every((v) => bang(v, vals[0]))) loi.push(`chuỗi sai: $${s}$`)
        const dvDong = s.match(/\\,\(?(mm|cm|dm|m)(\^2)?\)?$/); if (dvDong && dvDong[1] !== u) loi.push(`sai đơn vị: $${s}$`)
      }
      let x
      const giaTriCuoi = () => { const ms = [...d.matchAll(/\$([^$]*)\$/g)]; const s = ms[ms.length - 1][1].split('='); return soF(s[s.length - 1].replace(DON_VI, '').trim()) }
      if ((x = d.match(new RegExp(`^(?:[ab]\\) )?Diện tích ${LOAI} ([A-Z]{3,}) là: \\$[^$]*\\\\,\\(${u}\\^2\\)\\$$`)))) { if (!bang(giaTriCuoi(), M.S(x[2]))) loi.push(`sai diện tích ${x[2]}`) }
      else if ((x = d.match(/^(?:[ab]\) )?Tổng diện tích (?:ba|hai) (?:tam giác|hình chữ nhật) ([A-Z]{3,})(?:, ([A-Z]{3,}))? và ([A-Z]{3,}) là: \$[^$]*\$$/))) { const t = x.slice(1).filter(Boolean).reduce((s, k) => cong(s, M.S(k)), zero); if (!bang(giaTriCuoi(), t)) loi.push('sai tổng diện tích') }
      else if ((x = d.match(/^(?:[ab]\) )?Độ dài đoạn ([A-Z]{2}) là: \$[^$]*\\,\((mm|cm|dm|m)\)\$$/))) { if (!M.tuyetDoi) loi.push('tính độ dài khi đề chỉ cho tỉ số'); else if (!bang(giaTriCuoi(), doDai(M, x[1]))) loi.push(`sai độ dài ${x[1]}`) }
      else if ((x = d.match(new RegExp(`^(?:[ab]\\) )?Diện tích ${LOAI} ([A-Z]{3,}) (?:là|ứng với số phần là): \\$[^$]*\\$ \\(phần\\)$`)))) phan(M.S(x[2]), giaTriCuoi(), x[2])
      else if ((x = d.match(new RegExp(`^(Hiệu|Tổng) diện tích (?:hai )?${LOAI} ([A-Z]{3,}) và (?:${LOAI} )?([A-Z]{3,}) ứng với số phần là: \\$[^$]*\\$ \\(phần\\)$`)))) phan(x[1] === 'Hiệu' ? tru(M.S(x[3]), M.S(x[5])) : cong(M.S(x[3]), M.S(x[5])), giaTriCuoi(), `${x[1]} ${x[3]}, ${x[5]}`)
      else if (/^(Tổng|Hiệu) số phần bằng nhau là: \$[^$]*\$ \(phần\)$/.test(d)) { /* chỉ là phép tính */ }
      else if (/\\,\((mm|cm|dm|m)(\^2)?\)\$/.test(d) || /\(phần\)$/.test(d) && !/^Vì /.test(d)) loi.push(`dòng có kết quả mà không đối chiếu được: "${d.slice(0, 60)}"`)
      // "Coi … phần" (diện tích)
      for (const y of d.matchAll(new RegExp(`diện tích (?:mỗi )?${LOAI} ((?:[A-Z]{3,}(?:, )?)+) (?:gồm |là )(\\d+) phần`, 'g'))) for (const t of y[2].split(', ')) phan(M.S(t), F(y[3]), t)
      // "coi XY là n phần thì ZW là k phần, UV là $…=m$ (phần)" (đoạn)
      for (const y of d.matchAll(/coi ([A-Z]{2}) là (\d+) phần thì ([A-Z]{2}) là (\d+) phần, ([A-Z]{2}) là \$[^$]*=(\d+)\$ \(phần\)/g)) {
        const goc = doDai(M, y[1])
        if (!bang(chia(doDai(M, y[3]), goc), F(y[4], y[2]))) loi.push(`số phần đoạn ${y[3]} sai`)
        if (!bang(chia(doDai(M, y[5]), goc), F(y[6], y[2]))) loi.push(`số phần đoạn ${y[5]} sai`)
      }
      // chung đường cao
      for (const y of d.matchAll(/[Tt]am giác ([A-Z]{3}) và tam giác ([A-Z]{3}) có chung đường cao hạ từ ([A-Z]) xuống ([A-Z]{2})/g)) {
        const [, X, Y, P, QR] = y, q = M.diem[QR[0]], r = M.diem[QR[1]]
        for (const t of [X, Y]) { if (!t.includes(P)) { loi.push(`tam giác ${t} không có đỉnh ${P}`); continue } for (const Z of t.replace(P, '')) if (!M.diem[Z] || !thangHang(q, r, M.diem[Z])) loi.push(`đỉnh ${Z} của tam giác ${t} không nằm trên ${QR}`) }
        if (thangHang(q, r, M.diem[P])) loi.push(`${P} nằm trên ${QR}`)
      }
      for (const y of d.matchAll(/có đường cao hạ từ ([A-Z]) xuống ([A-Z]{2}) và đường cao hạ từ ([A-Z]) xuống ([A-Z]{2}) đều bằng chiều cao hình thang/g)) {
        const [, P, AB, Q2, CD] = y, A = M.diem[AB[0]], B = M.diem[AB[1]], C = M.diem[CD[0]], D = M.diem[CD[1]]
        if (tichCheo(vt(A, B), vt(C, D)).n !== 0n || !thangHang(C, D, M.diem[P]) || !thangHang(A, B, M.diem[Q2])) loi.push('hai đường cao hình thang đặt sai')
      }
    }
    // ─ hình ─
    loi.push(...kiemHinh(c, M, nd, cauHoi.flatMap(hoiTen), u))
  } catch (e) { loi.push(`lỗi khi kiểm: ${e.message}`) }
  return loi
}

// ── kiểm hình (toạ độ thực, sai số nhỏ) ─────────────────────────────────────────────────────────────────────────
/** toạ độ mọi điểm của hình: điểm cho thẳng + điểm "dựng" (trên đoạn theo tỉ số t, hoặc giao của hai đoạn) */
export function toaDoHinh(h) {
  const d = { ...h.diem }
  for (const x of h.dung ?? []) {
    if (x.tren) { const [a, b] = x.tren.map((X) => d[X]); if (!a || !b) throw new Error(`hình: chưa có ${x.tren.join('')}`); const [p, q] = x.t.split('/').map(Number); const t = p / q; d[x.ten] = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])] }
    else if (x.giao) { const [[a, b], [c, e]] = x.giao.map((k) => k.map((X) => d[X])); const r = [b[0] - a[0], b[1] - a[1]], q = [e[0] - c[0], e[1] - c[1]], den = r[0] * q[1] - r[1] * q[0]; const t = ((c[0] - a[0]) * q[1] - (c[1] - a[1]) * q[0]) / den; d[x.ten] = [a[0] + t * r[0], a[1] + t * r[1]] }
    else throw new Error('hình: điểm dựng lạ')
  }
  return d
}
function kiemHinh(c, M, nd, hoi, u) {
  const loi = [], h0 = c.hinh
  if (!h0 || !h0.diem) return ['thiếu hình']
  const h = { ...h0, diem: toaDoHinh(h0) }
  const P = (X) => { const p = h.diem[X]; if (!p) throw new Error(`hình thiếu điểm ${X}`); return p }
  const ten = Object.keys(M.diem)
  for (const X of ten) P(X)
  for (const X of Object.keys(h.diem)) if (!M.diem[X]) loi.push(`hình có điểm lạ ${X}`)
  const xs = Object.values(h.diem).map((p) => p[0]), ys = Object.values(h.diem).map((p) => p[1])
  const co = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)), tol = co * 2e-3
  const dd = (X, Y) => Math.hypot(P(X)[0] - P(Y)[0], P(X)[1] - P(Y)[1])
  const lech = (X, Y, Z) => { const [a, b, q] = [P(X), P(Y), P(Z)]; return Math.abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1]) }
  if (M.dacBiet) {
    // số đo thật ⇒ hình = mô hình phóng to + tịnh tiến
    const [X0, X1] = ten.filter((X) => ten.some((Y) => Y !== X)).slice(0, 2)
    const k = dd(X0, X1) / Math.hypot(thuc(M.diem[X0][0]) - thuc(M.diem[X1][0]), thuc(M.diem[X0][1]) - thuc(M.diem[X1][1]))
    for (const X of ten) { const ex = P(X0)[0] + k * (thuc(M.diem[X][0]) - thuc(M.diem[X0][0])), ey = P(X0)[1] + k * (thuc(M.diem[X][1]) - thuc(M.diem[X0][1])); if (Math.hypot(ex - P(X)[0], ey - P(X)[1]) > tol) loi.push(`hình sai tỉ lệ ở ${X}`) }
  } else {
    for (const t of M.tren) { if (lech(t.P, t.Q, t.R) > tol) loi.push(`hình: ${t.R} không nằm trên ${t.P}${t.Q}`); if (Math.abs(dd(t.P, t.R) + dd(t.R, t.Q) - dd(t.P, t.Q)) > tol) loi.push(`hình: ${t.R} ngoài đoạn ${t.P}${t.Q}`) }
    let sigma = null
    for (const ps of M.quanHe) {
      const vals = ps.map((p) => { let m; if ((m = p.match(/^([A-Z]{2})$/))) return dd(m[1][0], m[1][1]); if ((m = p.match(/^(\d+(?:,\d+)?)$/))) return { so: thuc(soF(m[1])) }; if ((m = p.match(/^(\d+)\\times ([A-Z]{2})$/))) return +m[1] * dd(m[2][0], m[2][1]); if ((m = p.match(/^\\dfrac\{(\d+)\}\{(\d+)\}\\times ([A-Z]{2})$/))) return (m[1] / m[2]) * dd(m[3][0], m[3][1]); return null })
      if (vals.some((v) => v === null)) continue
      const len = vals.find((v) => typeof v === 'number')
      for (const v of vals) {
        if (typeof v === 'number') { if (Math.abs(v - len) > tol * 2) loi.push(`hình sai tỉ lệ: $${ps.join('=')}$`) }
        else { const s = len / v.so; if (sigma === null) sigma = s; else if (Math.abs(s - sigma) * v.so > tol * 2) loi.push(`hình sai tỉ lệ: $${ps.join('=')}$`) }
      }
    }
    for (const t of nd.matchAll(/([A-Z]) là trung điểm của cạnh ([A-Z]{2})/g)) if (Math.abs(dd(t[2][0], t[1]) - dd(t[1], t[2][1])) > tol) loi.push(`hình: ${t[1]} không phải trung điểm`)
    for (const g of M.giaoDiem) for (const [a, b] of [[g.a, g.b], [g.c, g.d]]) if (lech(a, b, g.O) > tol) loi.push(`hình: giao điểm ${g.O} sai`)
    for (const [X, Y, Z] of M.vuong) { const a = P(X), b = P(Y), q = P(Z); if (Math.abs((a[0] - b[0]) * (q[0] - b[0]) + (a[1] - b[1]) * (q[1] - b[1])) > tol * co) loi.push(`hình: góc ${Y} không vuông`) }
    for (const [A, B, C, D] of M.song) { const u1 = [P(B)[0] - P(A)[0], P(B)[1] - P(A)[1]], v1 = [P(D)[0] - P(C)[0], P(D)[1] - P(C)[1]]; if (Math.abs(u1[0] * v1[1] - u1[1] * v1[0]) / Math.hypot(...v1) > tol) loi.push('hình: hai đáy không song song') }
  }
  // nhãn: chỉ mang số đo đề cho
  for (const n of h.nhan ?? []) {
    const [X, Y] = n.doan, r = M.tuyet.find((t) => t.XY === X + Y || t.XY === Y + X)
    if (!r || n.chu !== `${viet(r.v)} ${u}`) loi.push(`nhãn "${n.chu}" ở ${X}${Y} không phải dữ kiện đề`)
  }
  // vùng tô
  if (h.to) { const k = [...h.to].sort().join(''); if (!hoi.some((t) => [...t].sort().join('') === k)) loi.push(`vùng tô ${h.to.join('')} không phải hình được hỏi`) }
  return loi
}

// ── CLI ─────────────────────────────────────────────────────────────────────────────────────────────────────────
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('k5T-tg-C-kiem.mjs')) {
  const tep = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'kho-rules/dai/clone/k5T-tg-C.json'
  const lo = JSON.parse(readFileSync(tep, 'utf8'))
  let dat = 0
  for (const c of lo) { const l = kiemCau(c); if (l.length) { console.log(`✘ ${c.id}`); for (const x of l) console.log(`    - ${x}`) } else dat++ }
  console.log(`${dat}/${lo.length} câu đạt`)
  let hong = dat !== lo.length
  if (process.argv.includes('--tu-thu')) {
    const doiSo = (s, i) => { let k = -1; return s.replace(/\d+(?:,\d+)?/g, (x, off) => { if (s[off - 1] === '^') return x; k++; return k === i ? (x.includes(',') ? x.replace(/\d$/, (d) => String((+d + 1) % 10)) : String(+x + 1)) : x }) }
    const demSo = (s) => (s.match(/\d+(?:,\d+)?/g) ?? []).length
    const KIEU = {
      'đổi đáp án': (c) => [{ ...c, dap_an: doiSo(c.dap_an, 0) }],
      'đổi từng số trong đề': (c) => {
        const out = [], mau = [...c.noi_dung.matchAll(/\d+(?:,\d+)?/g)].filter((m) => c.noi_dung[m.index - 1] !== '^')
        mau.forEach((_, i) => out.push({ ...c, noi_dung: doiSo(c.noi_dung, i) }))
        return out
      },
      'đổi từng số trong công thức Phần 2': (c) => {
        const [p1, p2] = c.loi_giai.split('**Phần 2. Trình bày**'), out = []
        const ds = p2.split('\n')
        ds.forEach((d, j) => {
          if (d.startsWith('Đáp số')) return
          const doan = d.split('$')
          doan.forEach((s, k) => { if (k % 2 === 0) return; const n = (s.match(/\d+(?:,\d+)?/g) ?? []).filter((_, ii) => true).length; for (let i = 0; i < n; i++) { const moi = [...doan]; moi[k] = doiSo(s, i); if (moi[k] === s) continue; const ds2 = [...ds]; ds2[j] = moi.join('$'); out.push({ ...c, loi_giai: p1 + '**Phần 2. Trình bày**' + ds2.join('\n') }) } })
        })
        return out
      },
      'hình sai tỉ lệ': (c) => {
        const h = { ...c.hinh, diem: toaDoHinh(c.hinh), dung: [] }, ten = Object.keys(h.diem)
        const xs = ten.map((X) => h.diem[X][0]), ys = ten.map((X) => h.diem[X][1]), co = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
        return diemRang(dungMoHinh(c.noi_dung, 0)).map((X) => ({ ...c, hinh: { ...h, diem: { ...h.diem, [X]: [h.diem[X][0] + co * 0.06, h.diem[X][1] + co * 0.04] } } }))
      },
      'hình lộ đáp số': (c) => { const v = (c.dap_an.match(/\d+(?:,\d+)?/) ?? [])[0]; const ten = Object.keys(c.hinh.diem); return [{ ...c, hinh: { ...c.hinh, nhan: [...(c.hinh.nhan ?? []), { doan: [ten[0], ten[1]], chu: `${v} cm` }] } }] },
      'chèn ký hiệu cấm': (c) => [{ ...c, loi_giai: c.loi_giai.replace('Bài giải', 'Bài giải\n\nTa có $a\\Rightarrow b$.') }],
    }
    console.log('Tự thử (cố tình làm sai):')
    for (const [ten, fn] of Object.entries(KIEU)) {
      let thu = 0, bat = 0, cauSot = new Set()
      for (const c of lo) { if (kiemCau(c).length) continue; for (const s of fn(c)) { thu++; if (kiemCau(s).length) bat++; else cauSot.add(c.id) } }
      console.log(`  ${bat === thu ? '✔' : '✘'} ${ten}: bắt ${bat}/${thu} (${thu ? ((100 * bat) / thu).toFixed(1) : 0}%)${cauSot.size ? ' — lọt ở ' + [...cauSot].slice(0, 8).join(', ') : ''}`)
      if (bat !== thu) hong = true
    }
  }
  process.exit(hong ? 1 : 0)
}
