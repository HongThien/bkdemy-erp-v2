// ============================================================================
// k5T-tg-B-kiem.mjs — BỘ KIỂM ĐỘC LẬP cho lô 5T "Tam giác và hình thang" — TRẠM B (NDB03025 · NDB03026 · NDB03027 · NDB03362).
// Thùy 06/12: "mỗi dạng clone thành 15 câu". KHÔNG import gì từ k5T-tg-B-sinh.mjs.
//   node scripts/kho/clone/k5T-tg-B-kiem.mjs kho-rules/dai/clone/k5T-tg-B.json            → in đạt / lỗi, thoát 1 nếu có lỗi
//   node scripts/kho/clone/k5T-tg-B-kiem.mjs kho-rules/dai/clone/k5T-tg-B.json --tu-thu   → cố tình làm sai mọi câu, đếm bộ kiểm bắt được bao nhiêu
// Cách kiểm:
//   1. Đọc lại dữ kiện từ CHỮ của đề (tên điểm, điểm nằm trên cạnh nào, quan hệ đoạn bằng số / bằng lời, diện tích đã cho, câu hỏi),
//      dựng một MÔ HÌNH toạ độ phân số (BigInt) thoả đúng các quan hệ đó (tỉ số đoạn thẳng, tỉ số diện tích là bất biến afin nên tam giác
//      gốc chọn tuỳ ý), lấy tỉ lệ diện tích từ một diện tích đã cho, đối chiếu mọi diện tích đã cho khác, rồi TÍNH LẠI đại lượng phải tìm.
//      Điểm chưa xác định bằng độ dài (chỉ biết qua diện tích) ⇒ giải tham số bậc nhất từ tỉ số diện tích.
//      Hình thang: tỉ số hai đáy (hoặc AO : OC) quyết định hình dạng; riêng mẫu thang_MN (M, N tuỳ ý) dựng từ toạ độ `hinh` rồi
//      đối chiếu cả hai diện tích đề cho + công thức S(MENF) = S(AED) + S(BFC).
//   2. Tính lại MỌI chuỗi `a=b=c` trong lời giải (cả Phần 1 lẫn Phần 2) trên mô hình: số, S_{XYZ}, đoạn thẳng XY.
//   3. Khuôn hai phần, 3–6 bước, "Đáp số: <dap_an>.", ký hiệu cấm, `$` chẵn, dấu phẩy thập phân, hình chỉ mang dữ kiện đề cho.
// ============================================================================
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// ── phân số BigInt ─────────────────────────────────────────────────────────────────────────────────────────────────
const bg = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a }
class F {
  constructor(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error('chia cho 0'); if (d < 0n) { n = -n; d = -d } const g = bg(n, d) || 1n; this.n = n / g; this.d = d / g }
  cong(b) { b = f(b); return new F(this.n * b.d + b.n * this.d, this.d * b.d) }
  tru(b) { b = f(b); return new F(this.n * b.d - b.n * this.d, this.d * b.d) }
  nhan(b) { b = f(b); return new F(this.n * b.n, this.d * b.d) }
  chia(b) { b = f(b); return new F(this.n * b.d, this.d * b.n) }
  bang(b) { b = f(b); return this.n === b.n && this.d === b.d }
  am() { return this.n < 0n }
  khong() { return this.n === 0n }
  tuyet() { return this.n < 0n ? new F(-this.n, this.d) : this }
  toString() { return this.d === 1n ? `${this.n}` : `${this.n}/${this.d}` }
}
const f = (x) => (x instanceof F ? x : new F(x))
/** "12,5" → 25/2 */
function so(s) { s = String(s).trim(); const [a, b = ''] = s.split(','); if (!/^\d+$/.test(a) || !/^\d*$/.test(b)) throw new Error(`không đọc được số "${s}"`); return new F(BigInt(a + b), 10n ** BigInt(b.length)) }

// ── hình học phân số ───────────────────────────────────────────────────────────────────────────────────────────────
const P = (x, y) => [f(x), f(y)]
const tru2 = (a, b) => [a[0].tru(b[0]), a[1].tru(b[1])]
const lerp = (a, b, t) => [a[0].cong(b[0].tru(a[0]).nhan(t)), a[1].cong(b[1].tru(a[1]).nhan(t))]
const cheo = (u, v) => u[0].nhan(v[1]).tru(u[1].nhan(v[0]))
const cham = (u, v) => u[0].nhan(v[0]).cong(u[1].nhan(v[1]))
function dtKy(pts) { let s = f(0); for (let i = 0; i < pts.length; i++) s = s.cong(cheo(pts[i], pts[(i + 1) % pts.length])); return s.chia(2) }
function giaoDT(a, b, c, d) { const r = tru2(b, a), s = tru2(d, c), k = cheo(r, s); if (k.khong()) throw new Error('hai đường song song'); return lerp(a, b, cheo(tru2(c, a), s).chia(k)) }
function chanDC(p, a, b) { const u = tru2(b, a); return lerp(a, b, cham(tru2(p, a), u).chia(cham(u, u))) }
/** vị trí của điểm p trên đường thẳng a→b (a = 0, b = 1) */
function viTri(p, a, b) { const u = tru2(b, a), v = tru2(p, a); if (!cheo(u, v).khong()) return null; return u[0].khong() ? v[1].chia(u[1]) : v[0].chia(u[0]) }
/** khoá phương: đoạn song song ⇒ cùng khoá */
function phuong(a, b) { const u = tru2(b, a); if (u[0].khong()) return 'dung'; return u[1].chia(u[0]).toString() }
/** độ dài "theo phương" — chỉ so sánh được giữa các đoạn cùng phương (đủ cho tỉ số đoạn thẳng) */
const doPhuong = (a, b) => { const u = tru2(b, a); return (u[0].khong() ? u[1] : u[0]).tuyet() }

const DV = '(cm|dm|m)'
const SEG = '([A-Z]{2})'
const PS = String.raw`\\dfrac\{(\d+)\}\{(\d+)\}`
const HE = { đôi: f(2), rưỡi: new F(3n, 2n), 'một nửa': new F(1n, 2n), 'một phần ba': new F(1n, 3n), 'một phần tư': new F(1n, 4n), 'một phần năm': new F(1n, 5n) }

// ── đọc dữ kiện chung ──────────────────────────────────────────────────────────────────────────────────────────────
function docDienTich(nd) {
  const ds = []
  const re = new RegExp(String.raw`(?:tam giác|tứ giác|hình thang) ([A-Z]{3,4}) (?:là|có diện tích) \$([\d,]+)\\,${DV}\^2\$`, 'g')
  for (const m of nd.matchAll(re)) ds.push({ ten: m[1], v: so(m[2]), u: m[3] })
  // "phần trồng rau là tam giác ABD … phần trồng rau có diện tích $80\,m^2$"
  for (const m of nd.matchAll(new RegExp(String.raw`(phần [^,.()]+?) có diện tích \$([\d,]+)\\,${DV}\^2\$`, 'g'))) {
    const ten = m[1].trim(), map = nd.match(new RegExp(`${ten} là tam giác ([A-Z]{3})`)), tg = ten.match(/tam giác ([A-Z]{3})$/)
    const t = map ? map[1] : tg ? tg[1] : null
    if (!t) throw new Error(`không biết "${ten}" là tam giác nào`)
    if (!ds.some((x) => x.ten === t)) ds.push({ ten: t, v: so(m[2]), u: m[3] })
  }
  return ds
}
function docHoi(nd) {
  const hoi = []
  for (const cau of nd.split(/Tính /).slice(1)) {
    const doan = cau.split(/[.\n]/)[0]
    const ten = [...doan.matchAll(/\b([A-Z]{2,4})\b/g)].map((m) => m[1]).pop()
    if (!ten) throw new Error(`không đọc được câu hỏi "Tính ${doan}"`)
    hoi.push({ ten, loai: /^độ dài/.test(doan) ? 'dai' : 'dt' })
  }
  if (!hoi.length) throw new Error('không thấy câu hỏi "Tính …"')
  return hoi
}
function docDonVi(nd) { const m = nd.match(new RegExp(String.raw`\\,${DV}\^2|\$ ${DV}\b`)); if (!m) throw new Error('không thấy đơn vị'); return m[1] || m[2] }
function docDapAn(da) { return [...da.matchAll(new RegExp(String.raw`\$([\d,]+)(?:\\,${DV}\^2)?\$(?: ${DV})?`, 'g'))].map((m) => ({ v: so(m[1]), dt: !!m[2], u: m[2] || m[3] })) }

// ── mô hình ────────────────────────────────────────────────────────────────────────────────────────────────────────
class MoHinh {
  constructor() { this.p = {}; this.kA = null; this.kL = {}; this.ghiChu = [] }
  co(t) { return [...t].every((c) => this.p[c]) }
  dt(ten) { if (!this.co(ten)) throw new Error(`mô hình thiếu điểm của ${ten}`); return dtKy([...ten].map((c) => this.p[c])).tuyet() }
  dai(ten) { if (!this.co(ten)) throw new Error(`mô hình thiếu điểm của ${ten}`); return doPhuong(this.p[ten[0]], this.p[ten[1]]) }
  khoaDai(ten) { return phuong(this.p[ten[0]], this.p[ten[1]]) }
  S(ten) { if (!this.kA) throw new Error('chưa có tỉ lệ diện tích'); return this.dt(ten).nhan(this.kA) }
  L(ten) { const k = this.kL[this.khoaDai(ten)]; return this.dai(ten).nhan(k || f(1)) }
  coKL(ten) { return !!this.kL[this.khoaDai(ten)] }
  datKA(dts) {
    for (const x of dts) {
      if (!this.co(x.ten)) throw new Error(`diện tích đề cho của ${x.ten} nhưng mô hình thiếu điểm`)
      const k = x.v.chia(this.dt(x.ten))
      if (!this.kA) this.kA = k
      else if (!k.bang(this.kA)) throw new Error(`đề mâu thuẫn: diện tích ${x.ten} = ${x.v} không khớp các dữ kiện còn lại (mô hình cho ${this.S(x.ten)})`)
    }
  }
  datKL(ten, v) {
    const k = v.chia(this.dai(ten)), khoa = this.khoaDai(ten)
    if (!this.kL[khoa]) this.kL[khoa] = k
    else if (!k.bang(this.kL[khoa])) throw new Error(`đề mâu thuẫn: độ dài ${ten} = ${v} không khớp các độ dài cùng phương`)
  }
}

/** quan hệ giữa hai đoạn: he[0]·đoạn1 = he[1]·đoạn2 */
function docQuanHeDoan(nd) {
  const qh = [], T = (x) => x.replace(/\$/g, '')
  const tiSoChu = (s) => { const m = s.match(new RegExp(`^${PS}$`)); return m ? new F(BigInt(m[1]), BigInt(m[2])) : s === '' ? f(1) : f(BigInt(s)) }
  // $X=k\times Y$ · $X=\dfrac{p}{q}\times Y$ · $X=Y$
  for (const m of nd.matchAll(new RegExp(String.raw`\$${SEG}=(?:(\d+|${PS})\\times )?${SEG}\$`, 'g'))) qh.push({ a: m[1], b: m[5], k: m[2] ? tiSoChu(m[2]) : f(1) })
  // $a\times X=b\times Y$
  for (const m of nd.matchAll(new RegExp(String.raw`\$(\d+)\\times ${SEG}=(\d+)\\times ${SEG}\$`, 'g'))) qh.push({ a: m[2], b: m[4], k: new F(BigInt(m[3]), BigInt(m[1])) })
  // $\dfrac{X}{Y}=\dfrac{p}{q}$
  for (const m of nd.matchAll(new RegExp(String.raw`\$\\dfrac\{${SEG}\}\{${SEG}\}=${PS}\$`, 'g'))) qh.push({ a: m[1], b: m[2], k: new F(BigInt(m[3]), BigInt(m[4])) })
  // bằng lời: "X gấp 3 lần Y" · "X gấp đôi Y" · "X gấp rưỡi Y" · "X bằng một nửa Y" · "X bằng $\dfrac{2}{3}$ Y"
  for (const m of nd.matchAll(new RegExp(String.raw`\b${SEG} gấp (đôi|rưỡi|(\d+) lần) ${SEG}\b`, 'g'))) qh.push({ a: m[1], b: m[4], k: m[3] ? f(BigInt(m[3])) : HE[m[2]] })
  for (const m of nd.matchAll(new RegExp(String.raw`\b${SEG} bằng (một nửa|một phần ba|một phần tư|một phần năm|\$${PS}\$) (?:đáy lớn |đáy bé )?${SEG}\b`, 'g'))) qh.push({ a: m[1], b: m[5], k: m[3] ? new F(BigInt(m[3]), BigInt(m[4])) : HE[m[2]] })
  // độ dài cho bằng số: $X=12,5$ cm
  const doDai = [...nd.matchAll(new RegExp(String.raw`\$${SEG}=([\d,]+)\$ ${DV}`, 'g'))].map((m) => ({ ten: m[1], v: so(m[2]), u: m[3] }))
  return { qh, doDai, T }
}

// ── 1) tam giác + điểm trên cạnh / kéo dài / trung tuyến / đường cao xuống AD ─────────────────────────────────────
function moHinhTamGiac(c) {
  const nd = c.noi_dung, M = new MoHinh()
  const goc = nd.match(/tam giác ([A-Z]{3})/)
  if (!goc) throw new Error('không thấy "tam giác XYZ"')
  const [X, Y, Z] = goc[1]
  M.p[X] = P(3, 7); M.p[Y] = P(0, 0); M.p[Z] = P(10, 0)
  const dts = docDienTich(nd), { qh, doDai } = docQuanHeDoan(nd)
  // định nghĩa điểm mới: [điểm, đầu U, đầu V, kiểu] theo thứ tự xuất hiện
  const dn = []
  const them = (i, W, U, V, kieu) => { if (!dn.some((d) => d.W === W)) dn.push({ i, W, U, V, kieu }) }
  for (const m of nd.matchAll(/[Đđ]iểm ([A-Z]) (?:nằm )?trên (?:cạnh|đoạn) ([A-Z])([A-Z])/g)) them(m.index, m[1], m[2], m[3], 'trong')
  for (const m of nd.matchAll(/([A-Z]) là (?:một )?điểm (?:nằm |bất kì )?trên (?:cạnh|đoạn) ([A-Z])([A-Z])/g)) them(m.index, m[1], m[2], m[3], /bất kì/.test(m[0]) ? 'batki' : 'trong')
  for (const m of nd.matchAll(/[Tt]rên (?:cạnh|đoạn) ([A-Z])([A-Z]) lấy điểm ([A-Z])/g)) them(m.index, m[3], m[1], m[2], 'trong')
  for (const m of nd.matchAll(/([A-Z]) là (?:trung điểm|điểm chính giữa) (?:của )?(?:cạnh |đoạn )?([A-Z])([A-Z])/g)) them(m.index, m[1], m[2], m[3], 'trong')
  for (const m of nd.matchAll(/[Kk]éo dài cạnh ([A-Z])([A-Z]) về phía ([A-Z]) một đoạn ([A-Z])([A-Z])/g)) {
    if (m[3] !== m[4]) throw new Error('câu "kéo dài" lạ')
    const xa = m[3] === m[2] ? m[1] : m[2]
    them(m.index, m[5], xa, m[3], 'keo')
  }
  dn.sort((a, b) => a.i - b.i)
  // trung điểm / chính giữa / bất kì
  const trungDiem = new Set([...nd.matchAll(/([A-Z]) là (?:trung điểm|điểm chính giữa)/g)].map((m) => m[1]))
  // diện tích: quan hệ "diện tích tam giác X gấp k lần diện tích tam giác Y"
  const qhDT = [...nd.matchAll(/diện tích tam giác ([A-Z]{3}) gấp (\d+) lần diện tích tam giác ([A-Z]{3})/g)].map((m) => ({ a: m[1], b: m[3], k: f(BigInt(m[2])) }))
  for (const d of dn) {
    const { W, U, V } = d
    if (!M.p[U] || !M.p[V]) throw new Error(`điểm ${W} trên ${U}${V} nhưng ${U}${V} chưa dựng được`)
    const t0 = d.kieu === 'keo' ? f(2) : new F(1n, 2n)
    const thu = (t) => { M.p[W] = lerp(M.p[U], M.p[V], t) }
    let t = null
    if (trungDiem.has(W)) t = new F(1n, 2n)
    else if (d.kieu === 'batki') t = new F(2n, 5n)
    else {
      // phương trình bậc nhất theo t từ quan hệ đoạn (đoạn = |hiệu vị trí| trên đường U→V, dấu lấy tại t0)
      const viT = (Q, tt) => (Q === W ? tt : Q === U ? f(0) : Q === V ? f(1) : M.p[Q] ? viTri(M.p[Q], M.p[U], M.p[V]) : null)
      const doanT = (s, tt) => { const a = viT(s[0], tt), b = viT(s[1], tt); if (a == null || b == null) return null; return b.tru(a) }
      const pt = []
      const lienQuan = (s) => s.includes(W) || (s !== W && [...s].every((q) => viT(q, t0) != null))
      for (const r of qh) if ((r.a.includes(W) || r.b.includes(W)) && lienQuan(r.a) && lienQuan(r.b)) pt.push((tt) => { const a = doanT(r.a, tt), b = doanT(r.b, tt); const sa = doanT(r.a, t0).am() ? -1 : 1, sb = doanT(r.b, t0).am() ? -1 : 1; return a.nhan(sa).tru(b.nhan(sb).nhan(r.k)) })
      const dd = doDai.filter((x) => [...x.ten].every((q) => viT(q, t0) != null))
      if (!pt.length && dd.length >= 2 && dd.some((x) => x.ten.includes(W))) {
        const [p1, p2] = dd
        pt.push((tt) => { const a = doanT(p1.ten, tt), b = doanT(p2.ten, tt); const sa = doanT(p1.ten, t0).am() ? -1 : 1, sb = doanT(p2.ten, t0).am() ? -1 : 1; return a.nhan(sa).nhan(p2.v).tru(b.nhan(sb).nhan(p1.v)) })
      }
      if (pt.length) {
        const g = pt[0], a0 = g(f(0)), a1 = g(f(1))
        if (a1.tru(a0).khong()) throw new Error(`không giải được vị trí ${W}`)
        t = a0.chia(a0.tru(a1))
        for (const h of pt.slice(1)) if (!h(t).khong()) throw new Error(`các quan hệ đoạn của ${W} mâu thuẫn nhau`)
      }
    }
    if (t == null) {
      // chỉ biết qua diện tích: tỉ số hai diện tích cho sẵn có chứa W
      const lq = dts.filter((x) => x.ten.includes(W) && [...x.ten].every((q) => q === W || M.p[q]))
      if (!qhDT.length && lq.length < 2) throw new Error(`không xác định được vị trí điểm ${W}`)
      // |S| bậc nhất theo t khi dấu không đổi ⇒ giải bằng diện tích có dấu, dấu lấy tại t0
      const kyHieu = (ten) => { thu(t0); return dtKy([...ten].map((q) => M.p[q])).am() ? -1 : 1 }
      const sgnS = (ten, tt) => { thu(tt); return dtKy([...ten].map((q) => M.p[q])).nhan(kyHieu(ten)) }
      let G
      if (qhDT.length) { const r = qhDT[0]; G = (tt) => sgnS(r.a, tt).tru(sgnS(r.b, tt).nhan(r.k)) } else { const [a, b] = lq; G = (tt) => sgnS(a.ten, tt).nhan(b.v).tru(sgnS(b.ten, tt).nhan(a.v)) }
      const a0 = G(f(0)), a1 = G(f(1))
      t = a0.chia(a0.tru(a1))
      M.ghiChu.push(`${W} giải từ tỉ số diện tích`)
    }
    if (d.kieu === 'keo' ? !(t.tru(1).n > 0n) : !(t.n > 0n && t.tru(1).am())) throw new Error(`vị trí ${W} không hợp lệ (t = ${t})`)
    thu(t); d.t = t
  }
  // đường cao hạ xuống đường thẳng
  for (const m of nd.matchAll(/Gọi ([A-Z])([A-Z]) và ([A-Z])([A-Z]) là đường cao hạ từ ([A-Z]) và từ ([A-Z]) xuống đường thẳng ([A-Z])([A-Z])/g)) {
    M.p[m[2]] = chanDC(M.p[m[1]], M.p[m[7]], M.p[m[8]]); M.p[m[4]] = chanDC(M.p[m[3]], M.p[m[7]], M.p[m[8]])
  }
  if (dts.length) M.datKA(dts); else M.kA = f(1) // đề không cho diện tích nào: S chỉ xuất hiện trong tỉ số
  for (const x of doDai) M.datKL(x.ten, x.v)
  M.dn = dn
  return M
}

// ── 2) hai tam giác chung đáy, đỉnh hai phía ───────────────────────────────────────────────────────────────────────
function moHinhChungDay(c) {
  const nd = c.noi_dung, M = new MoHinh()
  const m = nd.match(/Hai tam giác ([A-Z]{3}) và ([A-Z]{3}) có chung đáy ([A-Z]{2})/), cao = nd.match(/([A-Z])([A-Z]) và ([A-Z])([A-Z]) là đường cao của hai tam giác đó/)
  if (!m || !cao) throw new Error('không đọc được cấu hình hai tam giác chung đáy')
  const [B, C] = m[3], X = m[1].replace(B, '').replace(C, ''), W = m[2].replace(B, '').replace(C, '')
  if (cao[1] !== X || cao[3] !== W) throw new Error('tên đường cao không khớp đỉnh')
  const { doDai } = docQuanHeDoan(nd), dts = docDienTich(nd)
  const h1 = doDai.find((x) => x.ten === cao[1] + cao[2]), h2 = doDai.find((x) => x.ten === cao[3] + cao[4])
  const bang = nd.match(new RegExp(String.raw`đường cao ${cao[3]}${cao[4]} bằng \$${PS}\$ đường cao ${cao[1]}${cao[2]}`))
  M.p[B] = P(0, 0); M.p[C] = P(10, 0); M.p[X] = P(3, 1); M.p[W] = P(6, -1)
  const dung = (a, b) => { M.p[X] = P(3, a); M.p[W] = P(6, f(b).nhan(-1)); M.p[cao[2]] = P(3, 0); M.p[cao[4]] = P(6, 0) }
  if (h1 && h2) dung(h1.v, h2.v)
  else if (bang) dung(f(BigInt(bang[2])), new F(BigInt(bang[1]), 1n))
  else if (h1) {
    // đường cao còn lại suy từ hai diện tích
    const a = dts.find((x) => x.ten === m[1]), b = dts.find((x) => x.ten === m[2])
    if (!a || !b) throw new Error('thiếu diện tích để suy đường cao')
    dung(h1.v, h1.v.nhan(b.v).chia(a.v)); M.ghiChu.push('đường cao suy từ tỉ số diện tích')
  } else throw new Error('không đọc được hai đường cao')
  M.cao = [[X, cao[2]], [W, cao[4]]]
  M.datKA(dts)
  for (const x of doDai) M.datKL(x.ten, x.v)
  return M
}

// ── 3) hình thang + hai đường chéo ─────────────────────────────────────────────────────────────────────────────────
function moHinhThang(c) {
  const nd = c.noi_dung, M = new MoHinh()
  const th = nd.match(/hình thang ([A-Z]{4})/), oo = nd.match(/cắt nhau tại ([A-Z])/)
  if (!th) throw new Error('không thấy "hình thang ABCD"')
  const [a, b, cc, d] = th[1], AB = a + b, CD = cc + d
  const { qh, doDai } = docQuanHeDoan(nd), dts = docDienTich(nd)
  if (/Điểm ([A-Z]) nằm trên cạnh/.test(nd) && /Đoạn ([A-Z])([A-Z]) cắt ([A-Z])([A-Z]) tại ([A-Z])/.test(nd)) {
    // mẫu M trên AB, N trên CD — toạ độ lấy từ hình (đề không cho vị trí M, N), đối chiếu diện tích đề cho
    const g = c.hinh?.goc
    if (!g) throw new Error('mẫu M–N cần toạ độ hình')
    for (const [k, v] of Object.entries(g)) M.p[k] = [so(String(v[0]).replace('.', ',')), so(String(v[1]).replace('.', ','))]
    const mm = nd.match(/Điểm ([A-Z]) nằm trên cạnh ([A-Z]{2}), điểm ([A-Z]) nằm trên cạnh ([A-Z]{2})/)
    if (viTri(M.p[mm[1]], M.p[mm[2][0]], M.p[mm[2][1]]) == null || viTri(M.p[mm[3]], M.p[mm[4][0]], M.p[mm[4][1]]) == null) throw new Error('hình: M, N không nằm trên cạnh')
    for (const x of nd.matchAll(/[Đđ]oạn ([A-Z])([A-Z]) cắt ([A-Z])([A-Z]) tại ([A-Z])/g)) M.p[x[5]] = giaoDT(M.p[x[1]], M.p[x[2]], M.p[x[3]], M.p[x[4]])
    if (!cheo(tru2(M.p[b], M.p[a]), tru2(M.p[d], M.p[cc])).khong()) throw new Error('hình: hai đáy không song song')
    M.kA = f(1)
    for (const x of dts) if (!M.S(x.ten).bang(x.v)) throw new Error(`diện tích ${x.ten} = ${x.v} không khớp hình (${M.S(x.ten)})`)
    M.congThucMN = true
    return M
  }
  if (!oo) throw new Error('không thấy giao điểm hai đường chéo')
  const O = oo[1]
  let r = null
  for (const x of qh) {
    if (x.a === CD && x.b === AB) r = f(1).chia(x.k)
    if (x.a === AB && x.b === CD) r = x.k
  }
  const d1 = doDai.find((x) => x.ten === AB), d2 = doDai.find((x) => x.ten === CD)
  if (r == null && d1 && d2) r = d1.v.chia(d2.v)
  // AO, OC (hoặc BO, OD) cho bằng số ⇒ AB : CD = AO : OC
  const cap = [[a + O, O + cc], [b + O, O + d]]
  for (const [s1, s2] of cap) { const x1 = doDai.find((x) => x.ten === s1), x2 = doDai.find((x) => x.ten === s2); if (r == null && x1 && x2) r = x1.v.chia(x2.v) }
  if (r == null) throw new Error('không đọc được tỉ số hai đáy')
  M.p[d] = P(0, 0); M.p[cc] = P(12, 0); M.p[a] = P(3, 7); M.p[b] = P(f(3).cong(r.nhan(12)), 7)
  M.p[O] = giaoDT(M.p[a], M.p[cc], M.p[b], M.p[d])
  M.datKA(dts)
  for (const x of doDai) M.datKL(x.ten, x.v)
  return M
}

function moHinh(c) {
  if (/hình thang/.test(c.noi_dung)) return moHinhThang(c)
  if (/nằm về hai phía/.test(c.noi_dung)) return moHinhChungDay(c)
  return moHinhTamGiac(c)
}

// ── tính biểu thức LaTeX trên mô hình ──────────────────────────────────────────────────────────────────────────────
function tinh(bt, M) {
  const s = bt.replace(/\\left\(/g, '(').replace(/\\right\)/g, ')').replace(/\s+/g, '')
  let i = 0
  const nhin = (t) => s.startsWith(t, i)
  const an = (t) => { if (!nhin(t)) throw new Error(`mong "${t}" ở "${s.slice(i)}" trong "${bt}"`); i += t.length }
  function tong() { let v = tich(); for (;;) { if (nhin('+')) { i++; v = v.cong(tich()) } else if (nhin('-')) { i++; v = v.tru(tich()) } else return v } }
  function tich() { let v = thua(); for (;;) { if (nhin('\\times')) { i += 6; v = v.nhan(thua()) } else if (nhin(':')) { i++; v = v.chia(thua()) } else return v } }
  function thua() {
    if (nhin('(')) { i++; const v = tong(); an(')'); return v }
    if (nhin('\\dfrac{')) { i += 7; const a = tong(); an('}'); an('{'); const b = tong(); an('}'); return a.chia(b) }
    if (nhin('S_{')) { i += 3; const m = s.slice(i).match(/^([A-Z]{3,4})\}/); if (!m) throw new Error(`S_{…} lạ trong "${bt}"`); i += m[0].length; if (!M) throw new Error('không có mô hình'); return M.S(m[1]) }
    let m = s.slice(i).match(/^[\d,]+/)
    if (m) { i += m[0].length; return so(m[0]) }
    m = s.slice(i).match(/^[A-Z]{2}/)
    if (m) { i += 2; if (!M) throw new Error('không có mô hình'); return M.L(m[0]) }
    throw new Error(`không đọc được "${s.slice(i)}" trong "${bt}"`)
  }
  const v = tong()
  if (i !== s.length) throw new Error(`thừa "${s.slice(i)}" trong "${bt}"`)
  return v
}
function kiemChuoi(toan, M, loi, noi) {
  const bo = toan.replace(new RegExp(String.raw`\\,\(${DV}(\^2)?\)$`), '').replace(new RegExp(String.raw`\\,${DV}\^2$`), '')
  if (!bo.includes('=')) return
  const ve = bo.split('=')
  let goc
  try { goc = tinh(ve[0], M) } catch (e) { loi.push(`${noi}: ${e.message}`); return }
  for (const x of ve.slice(1)) {
    let v
    try { v = tinh(x, M) } catch (e) { loi.push(`${noi}: ${e.message}`); return }
    if (!v.bang(goc)) { loi.push(`${noi}: chuỗi sai "${toan}" (${ve[0]} = ${goc} ≠ ${x} = ${v})`); return }
  }
}

// ── luật trình bày ─────────────────────────────────────────────────────────────────────────────────────────────────
const CAM = [
  [/⇒|⇔|∈|≤|≥|→/, 'ký hiệu ⇒ ⇔ ∈ ≤ ≥ →'], [/\\Rightarrow|\\Leftrightarrow|\\in\b|\\cdot|\\frac\{/, 'lệnh \\Rightarrow/\\cdot/\\frac (phải \\dfrac)'],
  [/chuyển vế|phương trình/i, '"chuyển vế"/"phương trình"'], [/gọi [^.]{0,30}\$[a-z]\$/i, 'gọi ẩn'], [/đồng dạng|Ta-?lét/i, 'đồng dạng/Ta-lét (ngoài chương trình 5)'],
  [/bình phương|dãy tỉ số/i, '"bình phương tỉ số"/"dãy tỉ số bằng nhau"'],
]
const MOC = ['**Phần 1. Hướng dẫn**', '**Mấu chốt:**', '**Bước 1.**', '**Chú ý:**', '**Phần 2. Trình bày**', 'Bài giải', 'Đáp số:']

export function kiemCau(c) {
  const loi = []
  const nd = c.noi_dung || '', lg = c.loi_giai || '', da = c.dap_an || ''
  for (const k of ['id', 'dang', 'mau', 'loai_cau', 'noi_dung', 'dap_an', 'loi_giai']) if (!c[k]) loi.push(`thiếu trường ${k}`)
  if (!['NDB03025', 'NDB03026', 'NDB03027', 'NDB03362'].includes(c.dang)) loi.push(`dạng lạ ${c.dang}`)
  for (const [ten, t] of [['đề', nd], ['đáp án', da], ['lời giải', lg]]) {
    if ((t.match(/\$/g) || []).length % 2) loi.push(`${ten}: số dấu $ lẻ`)
    for (const [re, m] of CAM) if (re.test(t)) loi.push(`${ten}: dùng ${m}`)
    for (const toan of t.match(/\$[^$]*\$/g) || []) {
      if (/\d\.\d/.test(toan)) loi.push(`${ten}: dấu chấm thập phân "${toan}"`)
      if (/\^2/.test(toan.replace(new RegExp(String.raw`(cm|dm|m)\^2`, 'g'), ''))) loi.push(`${ten}: lũy thừa ngoài đơn vị "${toan}"`)
    }
  }
  if (!/\(như hình vẽ\)/.test(nd)) loi.push('đề có hình nhưng thiếu "(như hình vẽ)"')
  if (!c.hinh || !c.hinh.goc) loi.push('thiếu hình')
  // khuôn hai phần
  let viTriMoc = -1
  for (const m of MOC) { const j = lg.indexOf(m); if (j < 0) loi.push(`lời giải thiếu "${m}"`); else if (j < viTriMoc) loi.push(`lời giải sai thứ tự ở "${m}"`); else viTriMoc = j }
  const p1 = lg.split('**Phần 2. Trình bày**')[0] || ''
  const soBuoc = (p1.match(/\*\*Bước \d+\.\*\*/g) || []).length
  if (soBuoc < 3 || soBuoc > 6) loi.push(`Phần 1 có ${soBuoc} bước (cần 3–6)`)
  ;(p1.match(/\*\*Bước (\d+)\.\*\*/g) || []).forEach((b, k) => { if (b !== `**Bước ${k + 1}.**`) loi.push(`đánh số bước sai: ${b}`) })
  const dongCuoi = lg.trim().split('\n').pop()
  if (dongCuoi !== `Đáp số: ${da}.`) loi.push(`"Đáp số" không khớp dap_an: "${dongCuoi}" ≠ "Đáp số: ${da}."`)
  const nhieuY = /^a\) /.test(da)
  if ((c.loai_cau === 'tu_luan') !== nhieuY) loi.push(`loai_cau ${c.loai_cau} không hợp với đáp án`)
  if (nhieuY !== /\na\) Tính/.test(nd)) loi.push('đáp án hai ý nhưng đề không có a) b) (hoặc ngược lại)')

  // mô hình + đáp số
  let M = null
  try { M = moHinh(c) } catch (e) { loi.push(`dựng mô hình từ đề: ${e.message}`) }
  if (M) {
    try {
      const hoi = docHoi(nd), u = docDonVi(nd), dap = docDapAn(da)
      if (dap.length !== hoi.length) loi.push(`đề hỏi ${hoi.length} ý, đáp án có ${dap.length} giá trị`)
      hoi.forEach((h, k) => {
        const v = h.loai === 'dt' ? M.S(h.ten) : (() => { if (!M.coKL(h.ten)) throw new Error(`không có thước đo cho ${h.ten}`); return M.L(h.ten) })()
        const x = dap[k]
        if (!x) return
        if (!x.v.bang(v)) loi.push(`đáp số ý ${k + 1} (${h.ten}) sai: đáp án ${x.v}, tính lại ${v}`)
        if ((h.loai === 'dt') !== x.dt || x.u !== u) loi.push(`đơn vị ý ${k + 1} sai (cần ${u}${h.loai === 'dt' ? '²' : ''})`)
        if (!/^\d+(\/(1|2|4|5|10|20|25|50|100))?$/.test(v.toString())) loi.push(`đáp số ${v} không gọn (quá 2 chữ số thập phân)`)
      })
      if (M.congThucMN) {
        const g = docDienTich(nd), get = (re) => g.find((x) => re.test(x.ten))
        const tg1 = g.find((x) => x.ten.length === 3 && x.ten[0] === nd.match(/hình thang ([A-Z])/)[1]), tg2 = g.find((x) => x.ten.length === 3 && x !== tg1), tu = get(/^.{4}$/)
        const hoiTen = hoi[0].ten
        const tinhLai = tu ? (tg1 ? tu.v.tru(tg1.v) : tu.v.tru(tg2.v)) : tg1.v.cong(tg2.v)
        if (dap[0] && !dap[0].v.bang(tinhLai)) loi.push(`thang_MN: theo S(MENF) = S(AED) + S(BFC) phải ra ${tinhLai} (hỏi ${hoiTen})`)
      }
    } catch (e) { loi.push(`đáp số: ${e.message}`) }
    // mọi chuỗi trong lời giải
    for (const toan of lg.match(/\$[^$]*\$/g) || []) kiemChuoi(toan.slice(1, -1), M, loi, 'lời giải')
    for (const toan of nd.match(/\$[^$]*\$/g) || []) if (/[A-Z]/.test(toan)) kiemChuoi(toan.slice(1, -1), M, loi, 'đề')
    // hình: nhãn chỉ là dữ kiện đề cho, điểm chia đúng tỉ lệ đề
    try { kiemHinh(c, M, loi) } catch (e) { loi.push(`hình: ${e.message}`) }
  }
  return loi
}

function kiemHinh(c, M, loi) {
  const h = c.hinh, nd = c.noi_dung
  if (!h) return
  const dts = docDienTich(nd), { doDai } = docQuanHeDoan(nd), hoi = docHoi(nd).map((x) => x.ten)
  const sx = (t) => t.replace(/ (cm|dm|m)²?$/, '')
  for (const n of h.nhan || []) {
    if (n.S) {
      const x = dts.find((y) => y.ten === n.S)
      if (!x) loi.push(`hình ghi diện tích ${n.S} mà đề không cho (lộ đại lượng)`)
      else if (!so(sx(n.t)).bang(x.v) || !n.t.endsWith('²')) loi.push(`nhãn hình ${n.S} = "${n.t}" khác đề (${x.v})`)
      if (hoi.includes(n.S)) loi.push(`hình ghi số cho ${n.S} — đại lượng phải tìm`)
    } else if (n.d) {
      const x = doDai.find((y) => y.ten === n.d || y.ten === n.d[1] + n.d[0])
      if (!x) loi.push(`hình ghi độ dài ${n.d} mà đề không cho`)
      else if (!so(sx(n.t)).bang(x.v)) loi.push(`nhãn hình ${n.d} = "${n.t}" khác đề (${x.v})`)
      if (hoi.includes(n.d)) loi.push(`hình ghi số cho ${n.d} — đại lượng phải tìm`)
    } else loi.push('nhãn hình lạ')
  }
  for (const t of h.to || []) if ((h.nhan || []).some((n) => n.S === t)) loi.push(`vùng tô ${t} lại có nhãn số`)
  // điểm chia: so vị trí trong mô hình (dựng từ chữ) với tỉ lệ trong hình
  for (const d of h.dung || []) {
    if (!d.chia) continue
    const [U, V, tq] = d.chia, [a, b] = tq.split('/'), t = new F(BigInt(a), BigInt(b))
    if (!M.p[d.P] || !M.p[U] || !M.p[V] || (M.dn || []).some((x) => x.W === d.P && x.kieu === 'batki')) continue
    const tm = viTri(M.p[d.P], M.p[U], M.p[V])
    if (tm == null || !tm.bang(t)) loi.push(`hình đặt ${d.P} ở ${tq} của ${U}${V}, đề cho ${tm}`)
  }
  // hai đường cao hạ xuống cùng một đáy: tỉ số trong hình = tỉ số trong mô hình dựng từ đề
  if (M.cao) {
    const [[X, H1], [W, K1]] = M.cao, g = h.goc, day = (h.dung.find((d) => d.chan && d.chan[0] === X) || {}).chan
    if (!day || !g[X] || !g[W]) loi.push('hình: thiếu đỉnh / chân đường cao')
    else {
      const [, A, B] = day, kc = (Q) => Math.abs((g[B][0] - g[A][0]) * (g[Q][1] - g[A][1]) - (g[B][1] - g[A][1]) * (g[Q][0] - g[A][0])) / Math.hypot(g[B][0] - g[A][0], g[B][1] - g[A][1])
      const tiHinh = kc(X) / kc(W), m1 = M.dai(X + H1), m2 = M.dai(W + K1), tiDe = Number((m1.n * m2.d * 1000000n) / (m1.d * m2.n)) / 1e6
      if (Math.abs(tiHinh - tiDe) > 1e-3) loi.push(`hình: tỉ số hai đường cao ${tiHinh.toFixed(3)} khác đề ${tiDe}`)
    }
  }
  // hình thang: AB : CD của hình = của đề
  if (h.loai === 'thang' && !M.congThucMN) {
    const ten = nd.match(/hình thang ([A-Z]{4})/)[1], g = h.goc
    const ab = Math.abs(g[ten[1]][0] - g[ten[0]][0]), cd = Math.abs(g[ten[2]][0] - g[ten[3]][0])
    const mAB = M.dai(ten[0] + ten[1]), mCD = M.dai(ten[2] + ten[3])
    if (Math.abs(ab / cd - Number(mAB.n * 10000n / mAB.d) / Number(mCD.n * 10000n / mCD.d)) > 1e-6) loi.push(`hình thang sai tỉ lệ hai đáy (${ab}:${cd})`)
  }
}

// ── CLI ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const laCLI = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (laCLI) {
  const tep = process.argv[2]
  if (!tep) { console.error('cách dùng: node k5T-tg-B-kiem.mjs <tệp.json> [--tu-thu]'); process.exit(2) }
  const lo = JSON.parse(readFileSync(tep, 'utf8'))
  let dat = 0
  const loiTat = []
  for (const c of lo) { const l = kiemCau(c); if (l.length) loiTat.push([c.id, l]); else dat++ }
  for (const [id, l] of loiTat) { console.log(`✗ ${id}`); for (const x of l) console.log(`    - ${x}`) }
  console.log(`Kiểm ${lo.length} câu: ${dat} đạt, ${lo.length - dat} lỗi.`)
  if (process.argv.includes('--tu-thu')) {
    const KIEU = {
      'đổi đáp án': (c) => { const d = c.dap_an.replace(/\$(\d+)/, (_, x) => `$${+x + 1}`); return { ...c, dap_an: d, loi_giai: c.loi_giai.replace(/Đáp số: .*\.$/, `Đáp số: ${d}.`) } },
      'đổi một số ở một dòng Phần 2': (c) => {
        const [p1, p2] = c.loi_giai.split('Bài giải')
        const dong = p2.split('\n'), k = dong.map((x, i) => (/=[\d,]+\\,\(/.test(x) ? i : -1)).filter((i) => i >= 0)
        const j = k[Math.floor(k.length / 2)]
        dong[j] = dong[j].replace(/=([\d,]+)\\,\(/, (_, x) => `=${String(+x.replace(',', '.') + 1).replace('.', ',')}\\,(`)
        return { ...c, loi_giai: `${p1}Bài giải${dong.join('\n')}` }
      },
      'đổi một số trong đề': (c) => {
        const m = c.noi_dung.match(/\$([\d,]+)\\,(?:cm|dm|m)\^2\$|=([\d,]+)\$ (?:cm|dm|m)|gấp (\d+) lần|\\times |\\dfrac\{(\d+)\}/)
        let nd = c.noi_dung
        if (/\$([\d,]+)\\,(?:cm|dm|m)\^2\$/.test(nd)) nd = nd.replace(/\$([\d,]+)\\,(cm|dm|m)\^2\$/, (_, x, u) => `$${+x.replace(',', '.') + 3}\\,${u}^2$`.replace(/(\d)\.(\d)/, '$1,$2'))
        else if (m) nd = nd.replace(/=([\d,]+)\$ (cm|dm|m)/, (_, x, u) => `=${+x.replace(',', '.') + 3}$ ${u}`.replace(/(\d)\.(\d)/, '$1,$2'))
        return { ...c, noi_dung: nd }
      },
      'hình sai tỉ lệ': (c) => {
        const h = JSON.parse(JSON.stringify(c.hinh))
        const d = h.dung.filter((x) => x.chia).pop() // điểm chia sau cùng (điểm "bất kì" luôn được dựng trước)
        if (d) { const [a, b] = d.chia[2].split('/').map(Number); d.chia[2] = `${a + b}/${2 * b + 1}` } else if (h.loai === 'thang') { const k = Object.keys(h.goc); h.goc[k[1]][0] += 1.3 } else { const k = Object.keys(h.goc); h.goc[k[2]][1] += 1.7 }
        return { ...c, hinh: h }
      },
      'hình lộ đại lượng phải tìm': (c) => { const h = JSON.parse(JSON.stringify(c.hinh)); const hoi = docHoi(c.noi_dung)[0]; h.nhan.push(hoi.loai === 'dt' ? { S: hoi.ten, t: '1 cm²' } : { d: hoi.ten, t: '1 cm' }); return { ...c, hinh: h } },
      'chèn ký hiệu cấm': (c) => ({ ...c, loi_giai: c.loi_giai.replace('**Chú ý:**', '**Chú ý:** ($a \\Rightarrow b$)') }),
    }
    console.log('\n— Tự thử: cố tình làm sai từng câu —')
    let tong = 0, bat = 0
    for (const [ten, fn] of Object.entries(KIEU)) {
      let b = 0, lot = []
      for (const c of lo) { let x; try { x = fn(c) } catch { x = null } if (!x || JSON.stringify(x) === JSON.stringify(c)) { lot.push(`${c.id}(không sửa được)`); continue } if (kiemCau(x).length) b++; else lot.push(c.id) }
      tong += lo.length; bat += b
      console.log(`  ${ten}: bắt ${b}/${lo.length}${lot.length ? ' — lọt: ' + lot.join(', ') : ''}`)
    }
    console.log(`  Tổng: bắt ${bat}/${tong} = ${((100 * bat) / tong).toFixed(1)}%`)
    if (bat !== tong) process.exitCode = 1
  }
  if (dat !== lo.length) process.exitCode = 1
}
