// ============================================================================
// k5T-tg-C-sinh.mjs — SINH bài lẻ 5T, chuyên đề "Tam giác và hình thang" NCH00664, nhóm "Diện tích gián tiếp" — trạm C
// (Thùy 06/12: "mỗi dạng clone thành 15 câu"). MỌI câu có hình (vẽ bằng code: k5T-tg-C-hinh.mjs).
//   NDB03028 Chia hình thành các miếng ghép           — hình chữ nhật trừ 3 tam giác vuông · hai hình đặt cạnh nhau · cắt bỏ góc · ghép miếng   (15)
//   NDB03029 Quy về phần bằng nhau bằng sơ đồ phần    — đi qua tam giác trung gian · hai điểm trên đáy (phần / hiệu) · hình thang + đường chéo · chia ba hai cạnh (15)
//   NDB03030 Hai đoạn nối đỉnh cắt nhau trong tam giác — AM cắt BN tại O, nối CO, đi từng bước chung đường cao (cho AON · BOM · ABO · cả tam giác)   (15)
//   NDB03557 Hình lớn trừ các miếng góc               — tam giác trừ 3 góc · hình thang chia đáy · hình chữ nhật trừ góc · tính ngược              (15)
//   node scripts/kho/clone/k5T-tg-C-sinh.mjs --ra kho-rules/dai/clone/k5T-tg-C.json
// Hạt giống cố định ⇒ chạy lại ra đúng lô. Đáp số và mọi số trong lời giải tính bằng PHÂN SỐ (BigInt) theo đúng chuỗi lập luận lớp 5.
// Bộ KIỂM độc lập (không import gì từ file này): k5T-tg-C-kiem.mjs — dựng lại hình bằng TOẠ ĐỘ phân số từ chữ của đề, diện tích theo shoelace.
// Luật giải: spec-giai-bai.md mục Khối 5T (không gọi ẩn, không ⇒ ⇔, không dãy tỉ số bằng nhau / Menelaus; chung đường cao ⇒ tỉ số đáy, quy về phần).
// ============================================================================
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

export const DANG = { MG: 'NDB03028', SD: 'NDB03029', CN: 'NDB03030', TG: 'NDB03557' }

function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const rnd = mulberry32(20261206)
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1))
const tron = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
const r4 = (x) => Math.round(x * 10000) / 10000

// ── phân số (BigInt) ─────────────────────────────────────────────────────────────────────────────────────────────
const ucln = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a }
function Q(n, d = 1) { n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error('chia cho 0'); if (d < 0n) { n = -n; d = -d } const g = ucln(n, d) || 1n; return { n: n / g, d: d / g } }
const cg = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d)
const tr = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d)
const nh = (a, b) => Q(a.n * b.n, a.d * b.d)
const ch = (a, b) => Q(a.n * b.d, a.d * b.n)
const nguyen = (a) => a.d === 1n
const sJ = (a) => Number(a.n) / Number(a.d)
const tong = (...a) => a.reduce((s, x) => cg(s, x), Q(0))

class KhongDep extends Error {}
let CHI_NGUYEN = false
/** số thập phân viết kiểu VN, tối đa 2 chữ số sau dấu phẩy; không viết được ⇒ KhongDep */
function so(a) {
  if (typeof a === 'number') a = Q(Math.round(a * 100), 100)
  if (a.n <= 0n || 100n % a.d !== 0n) throw new KhongDep(`${a.n}/${a.d}`)
  if (CHI_NGUYEN && a.d !== 1n) throw new KhongDep('lẻ')
  const v = a.n * (100n / a.d), ng = v / 100n, du = v % 100n
  return du === 0n ? `${ng}` : `${ng},${String(du).padStart(2, '0').replace(/0$/, '')}`
}
const tx = (a) => (nguyen(a) ? `${a.n}` : `\\dfrac{${a.n}}{${a.d}}`)
const hs = (a) => `${tx(a)}\\times `                                   // hệ số đứng trước S_{…}
/** x × r viết kiểu lớp 5: r nguyên → x × r · r = 1/q → x : q · r = p/q → x : q × p */
const nhanTi = (x, r) => (nguyen(r) ? `${so(x)}\\times ${r.n}` : r.n === 1n ? `${so(x)}:${r.d}` : `${so(x)}:${r.d}\\times ${r.n}`)
/** x : r — tìm cả khi biết phần: r nguyên → x : r · r = 1/q → x × q · r = p/q → x : p × q */
const chiaTi = (x, r) => (nguyen(r) ? `${so(x)}:${r.n}` : r.n === 1n ? `${so(x)}\\times ${r.d}` : `${so(x)}:${r.n}\\times ${r.d}`)

/** thử các số cho tới khi mọi số trong bài "đẹp" (lần đầu đòi số nguyên) */
function thuSo(cands, f, { chiNguyen = true } = {}) {
  for (const lan of chiNguyen ? [true, false] : [false]) {
    for (const s of tron(cands)) {
      CHI_NGUYEN = lan
      try { const kq = f(Q(Math.round(s * 100), 100)); CHI_NGUYEN = false; return kq } catch (e) { CHI_NGUYEN = false; if (!(e instanceof KhongDep)) throw e }
    }
  }
  throw new Error('thuSo: không tìm được số đẹp')
}
const SO_S = [...Array.from({ length: 87 }, (_, i) => i + 4), 4.5, 7.5, 10.5, 12.5, 13.5, 16.5, 22.5]

// ── khuôn câu ────────────────────────────────────────────────────────────────────────────────────────────────────
const dt = (x, u) => `$${so(x)}\\,${u}^2$`
const kS = (bt, x, u) => `$${bt}=${so(x)}\\,(${u}^2)$`
const kD = (bt, x, u) => `$${bt}=${so(x)}\\,(${u})$`
const kP = (bt, x) => `$${bt}=${so(x)}$ (phần)`
const S = (t) => `S_{${t}}`
function loiGiai({ matChot, buoc, chuY, dong, dapSo }) {
  if (buoc.length < 3 || buoc.length > 6) throw new Error(`số bước ${buoc.length}`)
  return ['**Phần 1. Hướng dẫn**', `**Mấu chốt:** ${matChot}`, ...buoc.map((b, i) => `**Bước ${i + 1}.** ${b}`), `**Chú ý:** ${chuY}`, '**Phần 2. Trình bày**', 'Bài giải', ...dong, `Đáp số: ${dapSo}.`].join('\n\n')
}
const mk = (dang, mau, noi_dung, dap_an, loi_giai, hinh, soY = 1) => ({ dang, mau, loai_cau: soY > 1 ? 'tu_luan' : 'tra_loi_ngan', noi_dung, dap_an, loi_giai, hinh })
const hai = (a, b) => `a) ${a}; b) ${b}`

/** điểm R trên cạnh PQ với PR : RQ = a : b, viết theo một trong các kiểu đề. Trả lời câu đề, câu đổi ra phần, tỉ số hai đoạn bất kỳ. */
function chia(P, Qd, R, a0, b0, kieu) {
  const g = Number(ucln(BigInt(a0), BigInt(b0))), a = a0 / g, b = b0 / g, n = a + b
  const PR = P + R, RQ = R + Qd, PQ = P + Qd
  let rel, giai
  if (kieu === 'trung') { if (a !== b) throw new Error('trung'); giai = `Vì ${R} là trung điểm của ${PQ} nên $${PR}=${RQ}=\\dfrac{1}{2}\\times ${PQ}$.` }
  else if (kieu === 'gap') { if (b !== 1 || a < 2) throw new Error('gap'); rel = `${PR}=${a}\\times ${RQ}`; giai = `Vì $${rel}$ nên coi ${RQ} là 1 phần thì ${PR} là ${a} phần, ${PQ} là $${a}+1=${n}$ (phần).` }
  else if (kieu === 'gapNguoc') { if (a !== 1 || b < 2) throw new Error('gapNguoc'); rel = `${RQ}=${b}\\times ${PR}`; giai = `Vì $${rel}$ nên coi ${PR} là 1 phần thì ${RQ} là ${b} phần, ${PQ} là $1+${b}=${n}$ (phần).` }
  else if (kieu === 'phanCa') { rel = `${PR}=\\dfrac{${a}}{${n}}\\times ${PQ}`; giai = `Vì $${rel}$ nên coi ${PQ} là ${n} phần thì ${PR} là ${a} phần, ${RQ} là $${n}-${a}=${b}$ (phần).` }
  else if (kieu === 'phanCaNguoc') { rel = `${RQ}=\\dfrac{${b}}{${n}}\\times ${PQ}`; giai = `Vì $${rel}$ nên coi ${PQ} là ${n} phần thì ${RQ} là ${b} phần, ${PR} là $${n}-${b}=${a}$ (phần).` }
  else if (kieu === 'phanDoan') {
    if (a < b) { rel = `${PR}=\\dfrac{${a}}{${b}}\\times ${RQ}`; giai = `Vì $${rel}$ nên coi ${PR} là ${a} phần thì ${RQ} là ${b} phần, ${PQ} là $${a}+${b}=${n}$ (phần).` }
    else { rel = `${RQ}=\\dfrac{${b}}{${a}}\\times ${PR}`; giai = `Vì $${rel}$ nên coi ${RQ} là ${b} phần thì ${PR} là ${a} phần, ${PQ} là $${b}+${a}=${n}$ (phần).` }
  } else throw new Error('kiểu chia lạ ' + kieu)
  const cau = kieu === 'trung' ? `${R} là trung điểm của cạnh ${PQ}` : `điểm ${R} nằm trên cạnh ${PQ} sao cho $${rel}$`
  const len = { [PR]: a, [R + P]: a, [RQ]: b, [Qd + R]: b, [PQ]: n, [Qd + P]: n }
  const ti = (X, Y) => { if (len[X] == null || len[Y] == null) throw new Error(`tỉ số ${X}/${Y} không có trên cạnh ${PQ}`); return Q(len[X], len[Y]) }
  return { cau, giai, ti, a, b, n, P, Q: Qd, R, trung: kieu === 'trung', dung: { ten: R, tren: [P, Qd], t: `${a}/${n}` }, deu: kieu === 'trung' ? [[[P, R], [R, Qd]]] : [] }
}
/** hai điểm R1, R2 trên cạnh PQ chia ba đoạn a : b : c, viết "PR1=R1R2=R2Q" (1:1:1) hoặc "PR1=R2Q=\dfrac{1}{k}×PQ" */
function chia2(P, Qd, R1, R2, kieu) {
  const PQ = P + Qd
  let a, b, c, cau, giai, deu
  if (kieu === 'ba') {
    a = 1; b = 1; c = 1
    cau = `trên cạnh ${PQ} lấy hai điểm ${R1} và ${R2} sao cho $${P}${R1}=${R1}${R2}=${R2}${Qd}$`
    giai = `Vì $${P}${R1}=${R1}${R2}=${R2}${Qd}$ nên $${P}${R1}=\\dfrac{1}{3}\\times ${PQ}$, $${P}${R2}=\\dfrac{2}{3}\\times ${PQ}$.`
    deu = [[[P, R1], [R1, R2], [R2, Qd]]]
  } else if (kieu === 'tu') {
    a = 1; b = 2; c = 1
    cau = `trên cạnh ${PQ} lấy hai điểm ${R1} và ${R2} sao cho $${P}${R1}=${R2}${Qd}=\\dfrac{1}{4}\\times ${PQ}$`
    giai = `Vì $${P}${R1}=${R2}${Qd}=\\dfrac{1}{4}\\times ${PQ}$ nên $${R1}${R2}=\\dfrac{2}{4}\\times ${PQ}=\\dfrac{1}{2}\\times ${PQ}$, $${P}${R2}=\\dfrac{3}{4}\\times ${PQ}$.`
    deu = [[[P, R1], [R2, Qd]]]
  } else throw new Error('chia2')
  const n = a + b + c
  const len = {}
  const dat = (X, Y, v) => { len[X + Y] = v; len[Y + X] = v }
  dat(P, R1, a); dat(R1, R2, b); dat(R2, Qd, c); dat(P, R2, a + b); dat(R1, Qd, b + c); dat(P, Qd, n)
  const ti = (X, Y) => { if (len[X] == null || len[Y] == null) throw new Error(`tỉ số ${X}/${Y}`); return Q(len[X], len[Y]) }
  return { cau, giai, ti, n, dung: [{ ten: R1, tren: [P, Qd], t: `${a}/${n}` }, { ten: R2, tren: [P, Qd], t: `${a + b}/${n}` }], deu }
}

// ── hình: số liệu để k5T-tg-C-hinh.mjs vẽ đúng tỉ lệ (toạ độ y hướng LÊN) ─────────────────────────────────────────────
const tamGiac = ([A, B, C], ax = 3.4, cao = 6.2) => ({ [A]: [ax, cao], [B]: [0, 0], [C]: [10, 0] })
const hinhVe = ({ diem, dung = [], canh, to = null, nhan = [], deu = [], vuong = [] }) => ({ diem, dung, canh, to, nhan, deu, vuong })
const chuNhat = ([A, B, C, D], w, h) => ({ [A]: [0, h], [B]: [w, h], [C]: [w, 0], [D]: [0, 0] })
const vien = (ten) => [...ten].map((x, i) => [x, ten[(i + 1) % ten.length]])

// ============================================================================
// NDB03028 — chia hình thành các miếng ghép (đề cho đủ số đo từng miếng)
// ============================================================================
const CANH = { AB: 'AB', BA: 'AB', BC: 'BC', CB: 'BC', CD: 'CD', DC: 'CD', AD: 'AD', DA: 'AD' }
function sinhMG() {
  const ds = []
  const K = ['A', 'B', 'C', 'D']

  // M1 — hình chữ nhật trừ ba tam giác vuông ở góc (4)
  const CF1 = [
    { o: 2, ten: ['M', 'N'], u: 'cm', cho: ['OM', 'NY'] },
    { o: 0, ten: ['E', 'F'], u: 'm', cho: ['MX', 'ON'] },
    { o: 1, ten: ['P', 'Q'], u: 'dm', cho: ['OM', 'ON'], haiY: true },
    { o: 3, ten: ['M', 'N'], u: 'm', cho: ['MX', 'NY'], vuon: true },
  ]
  for (const cf of CF1) {
    const O = K[cf.o], X = K[(cf.o + 1) % 4], V = K[(cf.o + 2) % 4], Y = K[(cf.o + 3) % 4]
    const [M, N] = cf.ten, u = cf.u
    let w, h, L1, L2, om, on, mx, ny, tt
    for (;;) {
      w = ri(30, 60); h = ri(20, w - 6)
      L1 = cf.o % 2 === 0 ? w : h; L2 = cf.o % 2 === 0 ? h : w            // |OX| · |OY|
      om = ri(Math.ceil(L1 * 0.3), Math.floor(L1 * 0.7)); on = ri(Math.ceil(L2 * 0.3), Math.floor(L2 * 0.7))
      mx = L1 - om; ny = L2 - on
      tt = w * h - (om * on + mx * L2 + ny * L1) / 2
      if (tt >= 0.3 * w * h) break
    }
    const P0 = chuNhat(K, w, h)
    const at = (A_, B_, t) => [r4(P0[A_][0] + (P0[B_][0] - P0[A_][0]) * t), r4(P0[A_][1] + (P0[B_][1] - P0[A_][1]) * t)]
    const pM = at(O, X, om / L1), pN = at(O, Y, on / L2)
    const segM = cf.cho[0] === 'OM' ? [O + M, om] : [M + X, mx], segN = cf.cho[1] === 'ON' ? [O + N, on] : [N + Y, ny]
    const tri = M + N + V, tOMN = O + M + N, tXMV = X + M + V, tYNV = Y + N + V
    const Sh = Q(w * h), t1 = Q(om * on, 2), t2 = Q(mx * L2, 2), t3 = Q(ny * L1, 2), T = Q(2 * w * h - om * on - mx * L2 - ny * L1, 2)
    const kich = `$${CANH[V + X]}=${L2}$ ${u}, $${CANH[V + Y]}=${L1}$ ${u}`
    const diemCau = `Trên cạnh ${CANH[O + X]} lấy điểm ${M} sao cho $${segM[0]}=${segM[1]}$ ${u}, trên cạnh ${CANH[O + Y]} lấy điểm ${N} sao cho $${segN[0]}=${segN[1]}$ ${u}`
    let nd
    if (cf.vuon) nd = `Một mảnh vườn hình chữ nhật ABCD có ${kich}. ${diemCau}. Người ta trồng hoa trên phần đất hình tam giác ${tri}, phần đất còn lại trồng rau (như hình vẽ). Tính diện tích tam giác ${tri}.`
    else if (cf.haiY) nd = `Cho hình chữ nhật ABCD có ${kich}. ${diemCau} (như hình vẽ).\na) Tính tổng diện tích ba tam giác ${tOMN}, ${tXMV} và ${tYNV}.\nb) Tính diện tích tam giác ${tri}.`
    else nd = `Cho hình chữ nhật ABCD có ${kich}. ${diemCau} (như hình vẽ). Tính diện tích tam giác ${tri}.`
    const dong = []
    if (cf.cho[0] === 'OM') dong.push(`Độ dài đoạn ${M}${X} là: ${kD(`${L1}-${om}`, Q(mx), u)}`); else dong.push(`Độ dài đoạn ${O}${M} là: ${kD(`${L1}-${mx}`, Q(om), u)}`)
    if (cf.cho[1] === 'ON') dong.push(`Độ dài đoạn ${N}${Y} là: ${kD(`${L2}-${on}`, Q(ny), u)}`); else dong.push(`Độ dài đoạn ${O}${N} là: ${kD(`${L2}-${ny}`, Q(on), u)}`)
    dong.push(`Diện tích hình chữ nhật ABCD là: ${kS(`${w}\\times ${h}`, Sh, u)}`,
      `Diện tích tam giác ${tOMN} là: ${kS(`${om}\\times ${on}:2`, t1, u)}`,
      `Diện tích tam giác ${tXMV} là: ${kS(`${mx}\\times ${L2}:2`, t2, u)}`,
      `Diện tích tam giác ${tYNV} là: ${kS(`${ny}\\times ${L1}:2`, t3, u)}`)
    let da
    if (cf.haiY) {
      const t = tong(t1, t2, t3)
      dong.push(`a) Tổng diện tích ba tam giác ${tOMN}, ${tXMV} và ${tYNV} là: ${kS(`${so(t1)}+${so(t2)}+${so(t3)}`, t, u)}`, `b) Diện tích tam giác ${tri} là: ${kS(`${w * h}-${so(t)}`, T, u)}`)
      da = hai(dt(t, u), dt(T, u))
    } else { dong.push(`Diện tích tam giác ${tri} là: ${kS(`${w * h}-${so(t1)}-${so(t2)}-${so(t3)}`, T, u)}`); da = dt(T, u) }
    const lg = loiGiai({
      matChot: `Tam giác ${tri} không có sẵn đáy và chiều cao đo được, nhưng nó nằm gọn trong hình chữ nhật ABCD; phần còn lại của hình chữ nhật là ba tam giác vuông ở ba góc ${O}, ${X}, ${Y}. Lấy diện tích hình chữ nhật trừ đi diện tích ba tam giác vuông đó.`,
      buoc: [`Tìm hai đoạn còn thiếu trên cạnh ${CANH[O + X]} và cạnh ${CANH[O + Y]} bằng phép trừ (cạnh ${CANH[O + X]} dài bằng cạnh ${CANH[V + Y]}, cạnh ${CANH[O + Y]} dài bằng cạnh ${CANH[V + X]}).`,
        `Tính diện tích hình chữ nhật ABCD.`,
        `Tính diện tích ba tam giác vuông ${tOMN} (vuông tại ${O}), ${tXMV} (vuông tại ${X}), ${tYNV} (vuông tại ${Y}): lấy hai cạnh góc vuông nhân với nhau rồi chia cho 2.`,
        cf.haiY ? `Cộng ba diện tích đó (ý a) rồi lấy diện tích hình chữ nhật trừ đi tổng (ý b).` : `Lấy diện tích hình chữ nhật trừ đi diện tích ba tam giác vuông.`],
      chuY: `Hai cạnh góc vuông của tam giác ${tXMV} là ${M}${X} và ${X}${V}; đoạn ${X}${V} chính là một cạnh của hình chữ nhật nên dài ${L2} ${u}, không phải đoạn vừa tính.`,
      dong, dapSo: da,
    })
    ds.push(mk(DANG.MG, 'hcn_tru_3tg', nd, da, lg, hinhVe({
      diem: { ...P0, [M]: pM, [N]: pN }, canh: [...vien(K.join('')), [M, N], [N, V], [V, M]], to: [M, N, V],
      nhan: [{ doan: [V, X], chu: `${L2} ${u}` }, { doan: [V, Y], chu: `${L1} ${u}` }, { doan: [segM[0][0], segM[0][1]], chu: `${segM[1]} ${u}` }, { doan: [segN[0][0], segN[0][1]], chu: `${segN[1]} ${u}` }],
    }), cf.haiY ? 2 : 1))
  }

  // M2 — hai hình (vuông / chữ nhật) đặt cạnh nhau, tam giác tô = tổng hai hình trừ ba tam giác vuông (4)
  const CF2 = [
    { kieu: 'hv', u: 'cm', t2: ['C', 'E', 'G', 'H'] },
    { kieu: 'hv', u: 'dm', t2: ['C', 'M', 'N', 'P'] },
    { kieu: 'hcn', u: 'cm', t2: ['C', 'E', 'G', 'H'] },
    { kieu: 'hcn', u: 'm', t2: ['C', 'M', 'N', 'P'], haiY: true },
  ]
  for (const cf of CF2) {
    const [, E, G, H] = cf.t2, u = cf.u
    let w1, h1, w2, h2
    for (;;) {
      if (cf.kieu === 'hv') { w1 = h1 = ri(10, 20); w2 = h2 = ri(5, w1 - 3) }
      else { w1 = ri(10, 24); h1 = ri(10, 22); w2 = ri(6, 16); h2 = ri(4, h1 - 3) }
      const T2 = h2 * (w1 + w2) - h1 * w2                                // 2 × diện tích tam giác AHE
      if (T2 > 0.12 * 2 * (w1 * h1 + w2 * h2) && (cf.kieu === 'hv' || (Math.abs(w1 - h1) >= 3 && Math.abs(w2 - h2) >= 2))) break
    }
    const ten2 = cf.t2.join(''), tri = 'A' + H + E
    const S1 = Q(w1 * h1), S2 = Q(w2 * h2), de = w1 + w2, bh = h1 - h2
    const t1 = Q(h1 * de, 2), t2 = Q(w1 * bh, 2), t3 = Q(w2 * h2, 2), T = Q(2 * (w1 * h1 + w2 * h2) - h1 * de - w1 * bh - w2 * h2, 2)
    const loai = cf.kieu === 'hv' ? 'hình vuông' : 'hình chữ nhật'
    const kich = cf.kieu === 'hv' ? `cạnh $AB=${w1}$ ${u}, cạnh $C${E}=${w2}$ ${u}` : `$AB=${w1}$ ${u}, $AD=${h1}$ ${u}, $C${E}=${w2}$ ${u}, $${E}${G}=${h2}$ ${u}`
    const mo = cf.haiY
      ? `Hai mảnh bìa hình chữ nhật ABCD và ${ten2} được đặt cạnh nhau (như hình vẽ): ba điểm D, C, ${E} thẳng hàng, điểm ${H} nằm trên cạnh BC. Biết ${kich}.`
      : `Cho hai ${loai} ABCD và ${ten2} đặt cạnh nhau (như hình vẽ): ba điểm D, C, ${E} thẳng hàng, điểm ${H} nằm trên cạnh BC. Biết ${kich}.`
    const nd = cf.haiY ? `${mo}\na) Tính tổng diện tích hai hình chữ nhật ABCD và ${ten2}.\nb) Tính diện tích tam giác ${tri}.` : `${mo} Tính diện tích tam giác ${tri}.`
    const dong = [`Diện tích ${loai} ABCD là: ${kS(`${w1}\\times ${h1}`, S1, u)}`, `Diện tích ${loai} ${ten2} là: ${kS(`${w2}\\times ${h2}`, S2, u)}`]
    if (cf.haiY) dong.push(`a) Tổng diện tích hai hình chữ nhật ABCD và ${ten2} là: ${kS(`${w1 * h1}+${w2 * h2}`, cg(S1, S2), u)}`)
    dong.push(`${cf.haiY ? 'b) ' : ''}Độ dài đoạn D${E} là: ${kD(`${w1}+${w2}`, Q(de), u)}`, `Độ dài đoạn B${H} là: ${kD(`${h1}-${h2}`, Q(bh), u)}`,
      `Diện tích tam giác AD${E} là: ${kS(`${h1}\\times ${de}:2`, t1, u)}`,
      `Diện tích tam giác AB${H} là: ${kS(`${w1}\\times ${bh}:2`, t2, u)}`,
      `Diện tích tam giác ${H}${G}${E} là: ${kS(`${w2}\\times ${h2}:2`, t3, u)}`,
      `Diện tích tam giác ${tri} là: ${kS(`${w1 * h1}+${w2 * h2}-${so(t1)}-${so(t2)}-${so(t3)}`, T, u)}`)
    const da = cf.haiY ? hai(dt(cg(S1, S2), u), dt(T, u)) : dt(T, u)
    const lg = loiGiai({
      matChot: `Tam giác ${tri} nằm trong hình ghép bởi hai ${loai}; phần còn lại của hình ghép là ba tam giác vuông AD${E} (vuông tại D), AB${H} (vuông tại B) và ${H}${G}${E} (vuông tại ${G}). Lấy tổng diện tích hai hình trừ đi ba tam giác vuông đó.`,
      buoc: [`Tính diện tích từng ${loai} rồi cộng lại được diện tích hình ghép.`,
        `Tìm cạnh góc vuông còn thiếu: D${E} bằng DC cộng C${E}; B${H} bằng BC trừ ${H}C${cf.kieu === 'hv' ? '' : ' (BC dài bằng AD)'}.`,
        `Tính diện tích ba tam giác vuông AD${E}, AB${H}, ${H}${G}${E}: hai cạnh góc vuông nhân với nhau rồi chia cho 2.`,
        `Lấy diện tích hình ghép trừ đi diện tích ba tam giác vuông.`],
      chuY: `Đoạn ${H}C dài bằng cạnh ${E}${G} của hình ${ten2}; đoạn DC dài bằng cạnh AB.`,
      dong, dapSo: da,
    })
    const P0 = { A: [0, h1], B: [w1, h1], C: [w1, 0], D: [0, 0], [E]: [w1 + w2, 0], [G]: [w1 + w2, h2], [H]: [w1, h2] }
    const nhan = cf.kieu === 'hv' ? [{ doan: ['A', 'B'], chu: `${w1} ${u}` }, { doan: ['C', E], chu: `${w2} ${u}` }]
      : [{ doan: ['A', 'B'], chu: `${w1} ${u}` }, { doan: ['A', 'D'], chu: `${h1} ${u}` }, { doan: ['C', E], chu: `${w2} ${u}` }, { doan: [E, G], chu: `${h2} ${u}` }]
    ds.push(mk(DANG.MG, 'hai_hinh_ke', nd, da, lg, hinhVe({
      diem: P0, canh: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['C', E], [E, G], [G, H], ['A', H], [H, E], [E, 'A']], to: ['A', H, E], nhan,
    }), cf.haiY ? 2 : 1))
  }

  // M3 — hình chữ nhật cắt bỏ góc (3)
  {
    // a) cắt một tam giác ở góc B
    const w = ri(28, 40), h = ri(18, 26), mb = ri(8, 13), bn = ri(6, 11), u = 'cm'
    const Sh = Q(w * h), t = Q(mb * bn, 2), T = tr(Sh, t)
    const nd = `Bạn An có một tấm bìa hình chữ nhật ABCD với $DC=${w}$ ${u}, $AD=${h}$ ${u}. Bạn cắt bỏ một tam giác ở góc B theo đoạn thẳng MN, trong đó điểm M nằm trên cạnh AB, điểm N nằm trên cạnh BC, $MB=${mb}$ ${u}, $BN=${bn}$ ${u} (như hình vẽ). Phần bìa còn lại là hình AMNCD. Tính diện tích hình AMNCD.`
    const lg = loiGiai({
      matChot: `Hình AMNCD có năm cạnh, không có công thức tính trực tiếp; nhưng nó chính là tấm bìa hình chữ nhật bỏ đi tam giác vuông MBN ở góc B.`,
      buoc: [`Tính diện tích tấm bìa hình chữ nhật ABCD (cạnh AB dài bằng DC).`, `Tam giác MBN vuông tại B có hai cạnh góc vuông MB và BN: tính diện tích bằng tích hai cạnh góc vuông chia cho 2.`, `Lấy diện tích hình chữ nhật trừ đi diện tích tam giác MBN.`],
      chuY: `Phần bị cắt là tam giác vuông nên phải chia 2; không trừ cả hình chữ nhật nhỏ ${mb} × ${bn}.`,
      dong: [`Diện tích hình chữ nhật ABCD là: ${kS(`${w}\\times ${h}`, Sh, u)}`, `Diện tích tam giác MBN là: ${kS(`${mb}\\times ${bn}:2`, t, u)}`, `Diện tích hình AMNCD là: ${kS(`${w * h}-${so(t)}`, T, u)}`],
      dapSo: dt(T, u),
    })
    ds.push(mk(DANG.MG, 'cat_goc', nd, dt(T, u), lg, hinhVe({
      diem: { ...chuNhat(K, w, h), M: [w - mb, h], N: [w, h - bn] }, canh: [['A', 'M'], ['M', 'N'], ['N', 'C'], ['C', 'D'], ['D', 'A'], ['M', 'B'], ['B', 'N']], to: ['A', 'M', 'N', 'C', 'D'],
      nhan: [{ doan: ['D', 'C'], chu: `${w} ${u}` }, { doan: ['A', 'D'], chu: `${h} ${u}` }, { doan: ['M', 'B'], chu: `${mb} ${u}` }, { doan: ['B', 'N'], chu: `${bn} ${u}` }],
    })))
  }
  {
    // b) hai bồn hoa tam giác ở hai góc B và D
    const w = ri(40, 56), h = ri(26, 34), mb = ri(9, 14), bn = ri(7, 12), dp = ri(10, 15), dq = ri(6, 11), u = 'm'
    const Sh = Q(w * h), t1 = Q(mb * bn, 2), t2 = Q(dp * dq, 2), T = tr(Sh, cg(t1, t2))
    const nd = `Một mảnh đất hình chữ nhật ABCD có $AB=${w}$ ${u}, $BC=${h}$ ${u}. Người ta làm hai bồn hoa hình tam giác vuông ở hai góc B và D: bồn thứ nhất là tam giác MBN với M nằm trên cạnh AB, N nằm trên cạnh BC, $MB=${mb}$ ${u}, $BN=${bn}$ ${u}; bồn thứ hai là tam giác PDQ với P nằm trên cạnh CD, Q nằm trên cạnh AD, $DP=${dp}$ ${u}, $DQ=${dq}$ ${u} (như hình vẽ). Phần đất còn lại là hình AMNCPQ. Tính diện tích hình AMNCPQ.`
    const lg = loiGiai({
      matChot: `Phần đất còn lại là hình sáu cạnh AMNCPQ; nó bằng cả mảnh đất hình chữ nhật bỏ đi hai bồn hoa là hai tam giác vuông MBN và PDQ.`,
      buoc: [`Tính diện tích mảnh đất hình chữ nhật ABCD.`, `Tính diện tích bồn hoa MBN (vuông tại B) và bồn hoa PDQ (vuông tại D): hai cạnh góc vuông nhân với nhau rồi chia cho 2.`, `Lấy diện tích hình chữ nhật trừ đi diện tích hai bồn hoa.`],
      chuY: `Hai bồn hoa ở hai góc khác nhau, mỗi bồn dùng đúng hai cạnh góc vuông của nó: MB, BN cho bồn thứ nhất; DP, DQ cho bồn thứ hai.`,
      dong: [`Diện tích hình chữ nhật ABCD là: ${kS(`${w}\\times ${h}`, Sh, u)}`, `Diện tích tam giác MBN là: ${kS(`${mb}\\times ${bn}:2`, t1, u)}`, `Diện tích tam giác PDQ là: ${kS(`${dp}\\times ${dq}:2`, t2, u)}`, `Diện tích hình AMNCPQ là: ${kS(`${w * h}-${so(t1)}-${so(t2)}`, T, u)}`],
      dapSo: dt(T, u),
    })
    ds.push(mk(DANG.MG, 'cat_goc', nd, dt(T, u), lg, hinhVe({
      diem: { ...chuNhat(K, w, h), M: [w - mb, h], N: [w, h - bn], P: [dp, 0], Q: [0, dq] }, canh: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['M', 'N'], ['P', 'Q']], to: ['A', 'M', 'N', 'C', 'P', 'Q'],
      nhan: [{ doan: ['A', 'B'], chu: `${w} ${u}`, kich: true }, { doan: ['B', 'C'], chu: `${h} ${u}`, kich: true }, { doan: ['M', 'B'], chu: `${mb} ${u}` }, { doan: ['B', 'N'], chu: `${bn} ${u}` }, { doan: ['D', 'P'], chu: `${dp} ${u}` }, { doan: ['D', 'Q'], chu: `${dq} ${u}` }],
    })))
  }
  {
    // c) cắt bỏ một hình chữ nhật nhỏ ở góc B (hình chữ L)
    const w = ri(30, 42), h = ri(20, 28), am = ri(16, w - 9), nc = ri(10, h - 7), u = 'dm'
    const mb = w - am, bn = h - nc
    const Sh = Q(w * h), t = Q(mb * bn), T = tr(Sh, t)
    const nd = `Từ một tấm tôn hình chữ nhật ABCD có $AB=${w}$ ${u}, $BC=${h}$ ${u}, người ta cắt bỏ hình chữ nhật MBNK ở góc B, trong đó M nằm trên cạnh AB, N nằm trên cạnh BC, $AM=${am}$ ${u}, $NC=${nc}$ ${u} (như hình vẽ). Phần còn lại là hình AMKNCD. Tính diện tích hình AMKNCD.`
    const lg = loiGiai({
      matChot: `Hình AMKNCD có sáu cạnh; nó bằng tấm tôn hình chữ nhật ABCD bỏ đi hình chữ nhật nhỏ MBNK ở góc B. Hai cạnh của hình chữ nhật nhỏ tìm được bằng phép trừ.`,
      buoc: [`Tìm hai cạnh của hình chữ nhật MBNK: MB bằng AB trừ AM, BN bằng BC trừ NC.`, `Tính diện tích tấm tôn ABCD và diện tích hình chữ nhật MBNK.`, `Lấy diện tích tấm tôn trừ đi diện tích phần bị cắt.`],
      chuY: `Đề cho AM và NC (phần còn lại trên hai cạnh), không phải hai cạnh của hình bị cắt — phải trừ trước rồi mới nhân.`,
      dong: [`Độ dài đoạn MB là: ${kD(`${w}-${am}`, Q(mb), u)}`, `Độ dài đoạn BN là: ${kD(`${h}-${nc}`, Q(bn), u)}`, `Diện tích hình chữ nhật ABCD là: ${kS(`${w}\\times ${h}`, Sh, u)}`, `Diện tích hình chữ nhật MBNK là: ${kS(`${mb}\\times ${bn}`, t, u)}`, `Diện tích hình AMKNCD là: ${kS(`${w * h}-${mb * bn}`, T, u)}`],
      dapSo: dt(T, u),
    })
    ds.push(mk(DANG.MG, 'cat_goc', nd, dt(T, u), lg, hinhVe({
      diem: { ...chuNhat(K, w, h), M: [am, h], N: [w, nc], K: [am, nc] }, canh: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['M', 'K'], ['K', 'N']], to: ['A', 'M', 'K', 'N', 'C', 'D'],
      nhan: [{ doan: ['A', 'B'], chu: `${w} ${u}`, kich: true }, { doan: ['B', 'C'], chu: `${h} ${u}`, kich: true }, { doan: ['A', 'M'], chu: `${am} ${u}` }, { doan: ['N', 'C'], chu: `${nc} ${u}` }],
    })))
  }

  // M4 — chia thành các miếng ghép rồi CỘNG (4): tứ giác có hai đường vuông góc · hình thang vuông = hình chữ nhật + tam giác
  for (let i = 0; i < 2; i++) {
    const u = ['cm', 'm'][i]
    let ah, hk, kd, bh, ck
    do { ah = ri(4, 12); hk = ri(6, 14); kd = ri(4, 12); bh = ri(6, 14); ck = ri(4, 12) } while (new Set([ah, hk, kd, bh, ck]).size < 5)
    const ad = ah + hk + kd
    const s1 = Q(ah * bh, 2), s2 = Q((bh + ck) * hk, 2), s3 = Q(kd * ck, 2), T = tong(s1, s2, s3)
    const kich = i === 0 ? `$AH=${ah}$ ${u}, $HK=${hk}$ ${u}, $KD=${kd}$ ${u}, $BH=${bh}$ ${u}, $CK=${ck}$ ${u}` : `$AD=${ad}$ ${u}, $AH=${ah}$ ${u}, $KD=${kd}$ ${u}, $BH=${bh}$ ${u}, $CK=${ck}$ ${u}`
    const mo = `Cho tứ giác ABCD có BH và CK cùng vuông góc với AD (H, K nằm trên AD) (như hình vẽ). Biết ${kich}.`
    const nd = i === 0 ? `${mo} Tính diện tích tứ giác ABCD.` : `${mo}\na) Tính diện tích hình thang HBCK.\nb) Tính diện tích tứ giác ABCD.`
    const dong = []
    if (i === 1) dong.push(`Độ dài đoạn HK là: ${kD(`${ad}-${ah}-${kd}`, Q(hk), u)}`)
    dong.push(`Diện tích tam giác ABH là: ${kS(`${ah}\\times ${bh}:2`, s1, u)}`, `${i === 1 ? 'a) ' : ''}Diện tích hình thang HBCK là: ${kS(`(${bh}+${ck})\\times ${hk}:2`, s2, u)}`,
      `${i === 1 ? 'b) ' : ''}Diện tích tam giác CKD là: ${kS(`${kd}\\times ${ck}:2`, s3, u)}`, `Diện tích tứ giác ABCD là: ${kS(`${so(s1)}+${so(s2)}+${so(s3)}`, T, u)}`)
    const da = i === 0 ? dt(T, u) : hai(dt(s2, u), dt(T, u))
    const lg = loiGiai({
      matChot: `Hai đoạn BH và CK cắt tứ giác ABCD thành ba miếng có công thức: tam giác vuông ABH, hình thang vuông HBCK và tam giác vuông CKD. Diện tích tứ giác bằng tổng ba miếng.`,
      buoc: [i === 1 ? `Tìm đoạn HK bằng cách lấy AD trừ đi AH và KD.` : `Nhận ra BH và CK vuông góc với AD nên BH song song với CK.`,
        `Tính diện tích tam giác ABH (đáy AH, chiều cao BH) và tam giác CKD (đáy KD, chiều cao CK).`,
        `Tính diện tích hình thang HBCK: hai đáy là BH và CK, chiều cao là HK.`,
        `Cộng diện tích ba miếng.`],
      chuY: `Ở hình thang HBCK, hai đáy là hai đoạn đứng BH và CK, còn chiều cao là đoạn nằm ngang HK; không lấy BC làm đáy.`,
      dong, dapSo: da,
    })
    const nhan = i === 0 ? [{ doan: ['A', 'H'], chu: `${ah} ${u}` }, { doan: ['H', 'K'], chu: `${hk} ${u}` }, { doan: ['K', 'D'], chu: `${kd} ${u}` }, { doan: ['B', 'H'], chu: `${bh} ${u}` }, { doan: ['C', 'K'], chu: `${ck} ${u}` }]
      : [{ doan: ['A', 'D'], chu: `${ad} ${u}`, kich: true }, { doan: ['A', 'H'], chu: `${ah} ${u}` }, { doan: ['K', 'D'], chu: `${kd} ${u}` }, { doan: ['B', 'H'], chu: `${bh} ${u}` }, { doan: ['C', 'K'], chu: `${ck} ${u}` }]
    ds.push(mk(DANG.MG, 'tu_giac_chia', nd, da, lg, hinhVe({
      diem: { A: [0, 0], H: [ah, 0], K: [ah + hk, 0], D: [ad, 0], B: [ah, bh], C: [ah + hk, ck] }, canh: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['B', 'H'], ['C', 'K']], to: i === 1 ? ['H', 'B', 'C', 'K'] : null,
      nhan, vuong: [['H', 'K', 'B'], ['K', 'D', 'C']],
    }), i === 1 ? 2 : 1))
  }
  for (let i = 0; i < 2; i++) {
    const u = ['cm', 'dm'][i]
    const ab = ri(8, 16), hc = ri(5, 12), adh = ri(7, 14), dc = ab + hc
    const s1 = Q(ab * adh), s2 = Q(hc * adh, 2), T = cg(s1, s2)
    let nd, dong, da
    if (i === 0) {
      nd = `Cho hình thang vuông ABCD (vuông góc tại A và D) có đáy bé $AB=${ab}$ ${u}, đáy lớn $DC=${dc}$ ${u}, chiều cao $AD=${adh}$ ${u}. Kẻ BH vuông góc với DC (H nằm trên DC) (như hình vẽ). Hình thang ABCD được ghép từ hình chữ nhật ABHD và tam giác BHC. Tính diện tích hình thang ABCD.`
      dong = [`Diện tích hình chữ nhật ABHD là: ${kS(`${ab}\\times ${adh}`, s1, u)}`, `Độ dài đoạn HC là: ${kD(`${dc}-${ab}`, Q(hc), u)}`, `Diện tích tam giác BHC là: ${kS(`${hc}\\times ${adh}:2`, s2, u)}`, `Diện tích hình thang ABCD là: ${kS(`${ab * adh}+${so(s2)}`, T, u)}`]
      da = dt(T, u)
    } else {
      nd = `Cho hình thang vuông ABCD (vuông góc tại A và D) có đáy bé $AB=${ab}$ ${u}, chiều cao $AD=${adh}$ ${u}. Kẻ BH vuông góc với DC (H nằm trên DC), biết $HC=${hc}$ ${u} (như hình vẽ).\na) Tính diện tích tam giác BHC.\nb) Tính diện tích hình thang ABCD.`
      dong = [`a) Diện tích tam giác BHC là: ${kS(`${hc}\\times ${adh}:2`, s2, u)}`, `b) Diện tích hình chữ nhật ABHD là: ${kS(`${ab}\\times ${adh}`, s1, u)}`, `Diện tích hình thang ABCD là: ${kS(`${ab * adh}+${so(s2)}`, T, u)}`]
      da = hai(dt(s2, u), dt(T, u))
    }
    const lg = loiGiai({
      matChot: `Đoạn BH chia hình thang vuông ABCD thành hai miếng có công thức: hình chữ nhật ABHD và tam giác vuông BHC; diện tích hình thang bằng tổng hai miếng.`,
      buoc: [`ABHD là hình chữ nhật nên DH bằng AB và BH bằng AD.`, i === 0 ? `Tìm đoạn HC bằng cách lấy DC trừ DH.` : `Tam giác BHC vuông tại H, hai cạnh góc vuông là HC và BH: tính diện tích tam giác BHC (ý a).`,
        `Tính diện tích hình chữ nhật ABHD${i === 0 ? ' và tam giác vuông BHC' : ''}.`, `Cộng hai diện tích để được diện tích hình thang ABCD.`],
      chuY: `Chiều cao của tam giác BHC là BH, bằng chiều cao AD của hình thang. Có thể thử lại bằng công thức hình thang: tổng hai đáy nhân chiều cao rồi chia 2.`,
      dong, dapSo: da,
    })
    ds.push(mk(DANG.MG, 'thang_vuong', nd, da, lg, hinhVe({
      diem: { A: [0, adh], B: [ab, adh], C: [dc, 0], D: [0, 0], H: [ab, 0] }, canh: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['B', 'H']], to: i === 1 ? ['B', 'H', 'C'] : null,
      nhan: i === 0 ? [{ doan: ['A', 'B'], chu: `${ab} ${u}` }, { doan: ['D', 'C'], chu: `${dc} ${u}` }, { doan: ['A', 'D'], chu: `${adh} ${u}` }] : [{ doan: ['A', 'B'], chu: `${ab} ${u}` }, { doan: ['H', 'C'], chu: `${hc} ${u}` }, { doan: ['A', 'D'], chu: `${adh} ${u}` }],
      vuong: [['A', 'B', 'D'], ['D', 'A', 'C'], ['H', 'C', 'B']],
    }), i === 1 ? 2 : 1))
  }
  return ds
}

// ============================================================================
// NDB03029 — quy về phần bằng nhau (sơ đồ phần)
// ============================================================================
function sinhSD() {
  const ds = []

  // P1 — đi qua tam giác trung gian (4): M trên BC, N trên CA, có sẵn AM và MN
  const CF1 = [
    { ten: ['A', 'B', 'C', 'M', 'N'], M: [1, 1, 'trung'], N: ['C', 1, 2, 'phanCa'], cho: 'CMN', hoi: 'ABC', u: 'cm', ax: 3.2 },
    { ten: ['A', 'B', 'C', 'D', 'E'], M: [2, 1, 'gap'], N: ['A', 3, 1, 'gap'], cho: 'CMN', hoi: 'ABC', u: 'dm', ax: 6.6 },
    { ten: ['M', 'N', 'P', 'E', 'F'], M: [2, 3, 'phanDoan'], N: ['C', 1, 1, 'trung'], cho: 'ABC', hoi: 'CMN', u: 'cm', ax: 4.2 },
    { ten: ['D', 'E', 'G', 'I', 'K'], M: [3, 1, 'phanCaNguoc'], N: ['C', 2, 1, 'gap'], cho: 'CMN', hoi: 'ABM', u: 'm', ax: 2.8 },
  ]
  for (const cf of CF1) {
    const [A, B, C, M, N] = cf.ten, u = cf.u
    const cM = chia(B, C, M, cf.M[0], cf.M[1], cf.M[2])
    const cN = cf.N[0] === 'C' ? chia(C, A, N, cf.N[1], cf.N[2], cf.N[3]) : chia(A, C, N, cf.N[1], cf.N[2], cf.N[3])
    const rN = cN.ti(C + N, C + A), rM = cM.ti(C + M, C + B), kBM = cM.ti(B + M, M + C)
    const tCMN = C + M + N, tCMA = C + M + A, tABC = A + B + C, tABM = A + B + M
    const ABC = `${A}${B}${C}`
    const cau1 = `Tam giác ${tCMN} và tam giác ${tCMA} có chung đường cao hạ từ ${M} xuống ${C}${A}, suy ra $\\dfrac{${S(tCMN)}}{${S(tCMA)}}=\\dfrac{${C}${N}}{${C}${A}}=${tx(rN)}$`
    const cau2 = `Tam giác ${tCMA} và tam giác ${C}${B}${A} có chung đường cao hạ từ ${A} xuống ${B}${C}, suy ra $\\dfrac{${S(tCMA)}}{${S(C + B + A)}}=\\dfrac{${C}${M}}{${C}${B}}=${tx(rM)}$`
    const q = thuSo(SO_S, (s) => {
      const giai = [cN.giai, cM.giai]
      let nd, dong, Tkq, hoiTen
      const mo = `Cho tam giác ${ABC}, ${cM.cau}, ${cN.cau} (như hình vẽ).`
      if (cf.cho === 'CMN') {
        const CMA = ch(s, rN), SA = ch(CMA, rM)
        nd = `${mo} Biết diện tích tam giác ${tCMN} là ${dt(s, u)}. Tính diện tích tam giác ${cf.hoi === 'ABC' ? ABC : tABM}.`
        dong = [...giai, cau1, `Diện tích tam giác ${tCMA} là: ${kS(chiaTi(s, rN), CMA, u)}`]
        if (cf.hoi === 'ABC') { dong.push(cau2, `Diện tích tam giác ${ABC} là: ${kS(chiaTi(CMA, rM), SA, u)}`); Tkq = SA; hoiTen = ABC }
        else {
          const ABM = nh(CMA, kBM)
          dong.push(`Tam giác ${tABM} và tam giác ${A}${M}${C} có chung đường cao hạ từ ${A} xuống ${B}${C}, suy ra $\\dfrac{${S(tABM)}}{${S(A + M + C)}}=\\dfrac{${B}${M}}{${M}${C}}=${tx(kBM)}$`, `Diện tích tam giác ${tABM} là: ${kS(nhanTi(CMA, kBM), ABM, u)}`)
          Tkq = ABM; hoiTen = tABM
        }
      } else {
        const CMA = nh(s, rM), CMN = nh(CMA, rN)
        nd = `${mo} Biết diện tích tam giác ${ABC} là ${dt(s, u)}. Tính diện tích tam giác ${tCMN}.`
        dong = [...giai, cau2, `Diện tích tam giác ${tCMA} là: ${kS(nhanTi(s, rM), CMA, u)}`, cau1, `Diện tích tam giác ${tCMN} là: ${kS(nhanTi(CMA, rN), CMN, u)}`]
        Tkq = CMN; hoiTen = tCMN
      }
      if (sJ(Tkq) > 2000) throw new KhongDep('to')
      return { nd, dong, Tkq, hoiTen }
    })
    const xuoi = cf.cho === 'ABC'
    const lg = loiGiai({
      matChot: xuoi ? `Tam giác ${tCMN} và tam giác ${ABC} không có chung đường cao, nên đi qua tam giác trung gian ${tCMA} (có sẵn đoạn ${A}${M} trên hình): ${ABC} xuống ${tCMA} (chung đường cao hạ từ ${A}), rồi ${tCMA} xuống ${tCMN} (chung đường cao hạ từ ${M}).`
        : `Tam giác ${tCMN} và tam giác ${ABC} không có chung đường cao, nên đi qua tam giác trung gian ${tCMA} (có sẵn đoạn ${A}${M} trên hình): ${tCMN} lên ${tCMA} (chung đường cao hạ từ ${M}), rồi ${tCMA} lên ${cf.hoi === 'ABC' ? ABC : tABM} (chung đường cao hạ từ ${A}).`,
      buoc: [`Đổi các điều kiện về điểm ${M} và điểm ${N} thành số phần bằng nhau trên mỗi cạnh.`,
        xuoi ? `Tam giác ${tCMA} và ${ABC} chung đường cao hạ từ ${A} xuống ${B}${C}: diện tích ${tCMA} bằng bấy nhiêu phần của ${ABC} như ${C}${M} so với ${C}${B}.` : `Tam giác ${tCMN} và ${tCMA} chung đường cao hạ từ ${M} xuống ${C}${A}: ${tCMN} chiếm bao nhiêu phần của ${tCMA} thì ${C}${N} chiếm bấy nhiêu phần của ${C}${A}; từ đó tính ${tCMA}.`,
        xuoi ? `Tam giác ${tCMN} và ${tCMA} chung đường cao hạ từ ${M} xuống ${C}${A}: lấy diện tích ${tCMA} nhân với phân số ${C}${N} so với ${C}${A}.` : cf.hoi === 'ABC' ? `Tam giác ${tCMA} và ${ABC} chung đường cao hạ từ ${A} xuống ${B}${C}: từ phân số ${C}${M} so với ${C}${B} tính diện tích ${ABC}.` : `Tam giác ${tABM} và ${A}${M}${C} chung đường cao hạ từ ${A} xuống ${B}${C}: diện tích gấp nhau đúng bằng số lần ${B}${M} so với ${M}${C}.`],
      chuY: xuoi ? `Mỗi bước đi xuống thì diện tích nhỏ đi; đáp số phải nhỏ hơn diện tích tam giác ${tCMA}.` : `Biết phần mà tìm cả thì phải chia cho phân số (lấy số đó chia cho tử rồi nhân với mẫu); đáp số phải lớn hơn diện tích tam giác ${tCMN}.`,
      dong: q.dong, dapSo: dt(q.Tkq, u),
    })
    const to = q.hoiTen === ABC ? null : q.hoiTen === tCMN ? [C, M, N] : [A, B, M]
    ds.push(mk(DANG.SD, 'tg_trung_gian', q.nd, dt(q.Tkq, u), lg, hinhVe({
      diem: tamGiac([A, B, C], cf.ax), dung: [cM.dung, cN.dung], canh: [...vien(A + B + C), [A, M], [M, N]], to, deu: [...cM.deu, ...cN.deu],
    })))
  }

  // P2 — hai điểm D, E trên đáy BC: phân số của cả tam giác, biết một phần / hiệu / tổng (4)
  const CF2 = [
    { ten: ['A', 'B', 'C', 'D', 'E'], n: 9, d1: 1, d3: 5, cho: 'giua', hoi: 'ca', u: 'cm', ax: 3.6 },
    { ten: ['M', 'N', 'P', 'I', 'K'], n: 6, d1: 1, d3: 3, cho: 'hieu31', hoi: 'ca', u: 'cm', ax: 6.2 },
    { ten: ['A', 'B', 'C', 'M', 'N'], n: 10, d1: 3, d3: 2, cho: 'hieu13', hoi: 'giua', u: 'dm', ax: 4.4 },
    { ten: ['E', 'G', 'H', 'P', 'Q'], n: 12, d1: 5, d3: 3, cho: 'tong', hoi: 'giua', u: 'm', ax: 7, vuon: true },
  ]
  for (const cf of CF2) {
    const [A, B, C, D, E] = cf.ten, u = cf.u, { n, d1, d3 } = cf, d2 = n - d1 - d3
    const ABC = A + B + C, t1 = A + B + D, t2 = A + D + E, t3 = A + E + C
    const f1 = Q(d1, n), f3 = Q(d3, n)
    const mo = cf.vuon
      ? `Một mảnh vườn hình tam giác ${ABC} được chia thành ba phần bởi hai đoạn thẳng ${A}${D} và ${A}${E}. Trên cạnh ${B}${C} lấy hai điểm ${D} và ${E} sao cho $${B}${D}=${tx(f1)}\\times ${B}${C}$, $${E}${C}=${tx(f3)}\\times ${B}${C}$; phần tam giác ${t1} trồng rau, phần tam giác ${t2} trồng hoa, phần tam giác ${t3} trồng cỏ (như hình vẽ).`
      : `Cho tam giác ${ABC}. Trên cạnh ${B}${C} lấy hai điểm ${D} và ${E} sao cho $${B}${D}=${tx(f1)}\\times ${B}${C}$, $${E}${C}=${tx(f3)}\\times ${B}${C}$ (như hình vẽ).`
    const q = thuSo(SO_S, (g) => {
      let choCau, dongPhan, pCho
      if (cf.cho === 'giua') { choCau = `Biết diện tích tam giác ${t2} là ${dt(g, u)}.`; pCho = d2; dongPhan = [`Diện tích tam giác ${t2} ứng với số phần là: ${kP(`${n}-${d1}-${d3}`, Q(d2))}`] }
      else if (cf.cho === 'hieu31') { choCau = `Biết $${S(t3)}-${S(t1)}=${so(g)}\\,${u}^2$.`; pCho = d3 - d1; dongPhan = [`Hiệu diện tích hai tam giác ${t3} và ${t1} ứng với số phần là: ${kP(`${d3}-${d1}`, Q(d3 - d1))}`] }
      else if (cf.cho === 'hieu13') { choCau = `Biết diện tích tam giác ${t1} lớn hơn diện tích tam giác ${t3} là ${dt(g, u)}.`; pCho = d1 - d3; dongPhan = [`Hiệu diện tích hai tam giác ${t1} và ${t3} ứng với số phần là: ${kP(`${d1}-${d3}`, Q(d1 - d3))}`] }
      else { choCau = `Biết tổng diện tích phần trồng rau và phần trồng cỏ là ${dt(g, u)}, tức là $${S(t1)}+${S(t3)}=${so(g)}\\,${u}^2$.`; pCho = d1 + d3; dongPhan = [`Tổng diện tích hai tam giác ${t1} và ${t3} ứng với số phần là: ${kP(`${d1}+${d3}`, Q(d1 + d3))}`] }
      const motPhan = ch(g, Q(pCho))
      const pHoi = cf.hoi === 'ca' ? n : d2, kq = nh(motPhan, Q(pHoi)), hoiTen = cf.hoi === 'ca' ? ABC : t2
      if (cf.hoi === 'giua' && cf.cho !== 'giua') dongPhan.push(`Diện tích tam giác ${t2} ứng với số phần là: ${kP(`${n}-${d1}-${d3}`, Q(d2))}`)
      const dong = [
        `Tam giác ${t1} và tam giác ${ABC} có chung đường cao hạ từ ${A} xuống ${B}${C}, suy ra $\\dfrac{${S(t1)}}{${S(ABC)}}=\\dfrac{${B}${D}}{${B}${C}}=${tx(f1)}$`,
        `Tam giác ${t3} và tam giác ${ABC} có chung đường cao hạ từ ${A} xuống ${B}${C}, suy ra $\\dfrac{${S(t3)}}{${S(ABC)}}=\\dfrac{${E}${C}}{${B}${C}}=${tx(f3)}$`,
        `Coi diện tích tam giác ${ABC} gồm ${n} phần bằng nhau thì diện tích tam giác ${t1} là ${d1} phần, diện tích tam giác ${t3} là ${d3} phần.`,
        ...dongPhan,
        `Diện tích tam giác ${hoiTen} là: ${kS(pCho === 1 ? `${so(g)}\\times ${pHoi}` : `${so(g)}:${pCho}\\times ${pHoi}`, kq, u)}`,
      ]
      if (sJ(kq) > 3000) throw new KhongDep('to')
      return { nd: `${mo} ${choCau} Tính diện tích tam giác ${hoiTen}.`, dong, kq, hoiTen }
    })
    const lg = loiGiai({
      matChot: `Ba tam giác ${t1}, ${t2}, ${t3} cùng chung đường cao hạ từ ${A} xuống ${B}${C} nên diện tích mỗi tam giác là bấy nhiêu phần của tam giác ${ABC} như đáy của nó so với cả ${B}${C}. Coi tam giác ${ABC} là ${n} phần bằng nhau, tìm số đã biết ứng với mấy phần.`,
      buoc: [`Đổi ${B}${D} và ${E}${C} thành phân số của ${B}${C}, suy ra diện tích tam giác ${t1} và ${t3} là phân số của diện tích tam giác ${ABC}.`,
        `Quy về cùng mẫu số ${n}: coi tam giác ${ABC} gồm ${n} phần bằng nhau, đếm số phần của từng tam giác (tam giác ${t2} là phần còn lại).`,
        `Tìm xem số đề cho (${cf.cho === 'giua' ? 'một phần' : cf.cho === 'tong' ? 'tổng hai phần' : 'hiệu hai phần'}) ứng với mấy phần bằng nhau, rồi tìm giá trị một phần.`,
        `Nhân giá trị một phần với số phần của ${cf.hoi === 'ca' ? `cả tam giác ${ABC}` : `tam giác ${t2}`}.`],
      chuY: cf.cho === 'giua' ? `Số đề cho là diện tích tam giác ${t2} (phần ở giữa), không phải của ${t1} hay ${t3}.` : `${cf.cho === 'tong' ? 'Tổng' : 'Hiệu'} hai diện tích cũng phải quy ra số phần trước khi chia; không chia thẳng cho ${n}.`,
      dong: q.dong, dapSo: dt(q.kq, u),
    })
    ds.push(mk(DANG.SD, 'tg_hai_diem_day', q.nd, dt(q.kq, u), lg, hinhVe({
      diem: tamGiac([A, B, C], cf.ax), dung: [{ ten: D, tren: [B, C], t: `${d1}/${n}` }, { ten: E, tren: [B, C], t: `${d1 + d2}/${n}` }], canh: [...vien(ABC), [A, D], [A, E]], to: cf.hoi === 'ca' ? null : [A, D, E],
    })))
  }

  // P3 — hình thang có đường chéo BD: chia hình thang theo tỉ số hai đáy rồi chia tiếp theo điểm E trên AD (4)
  const CF3 = [
    { ten: ['A', 'B', 'C', 'D', 'E'], day: [2, 3, 'phan'], E: [2, 1, 'gap'], cho: 'thang', hoi: 'ABE', u: 'cm' },
    { ten: ['M', 'N', 'P', 'Q', 'K'], day: [1, 2, 'gap'], E: [1, 1, 'trung'], cho: 'ABE', hoi: 'thang', u: 'cm' },
    { ten: ['A', 'B', 'C', 'D', 'M'], day: [3, 5, 'phan'], E: [2, 1, 'phanCaNguoc'], cho: 'thang', hoi: 'BED', u: 'dm' },
    { ten: ['E', 'G', 'H', 'K', 'I'], day: [3, 4, 'phan'], E: [1, 2, 'phanDoan'], cho: 'hieu', hoi: 'ABE', u: 'm' },
  ]
  for (const cf of CF3) {
    const [A, B, C, D, E] = cf.ten, u = cf.u, [p, qd] = cf.day
    const th = A + B + C + D, tABD = A + B + D, tBCD = B + C + D, tABE = A + B + E, tBED = B + E + D
    const relDay = cf.day[2] === 'gap' ? `$${C}${D}=${qd}\\times ${A}${B}$` : `$${A}${B}=\\dfrac{${p}}{${qd}}\\times ${C}${D}$`
    const cE = chia(A, D, E, cf.E[0], cf.E[1], cf.E[2])
    const rAE = cE.ti(A + E, A + D), rED = cE.ti(E + D, A + D)
    const fAB = Q(p, p + qd)
    const q = thuSo(SO_S.filter((x) => x >= 24), (g) => {
      let SABD, choCau, dong = [cE.giai, `Tam giác ${tABD} và tam giác ${tBCD} có đường cao hạ từ ${D} xuống ${A}${B} và đường cao hạ từ ${B} xuống ${C}${D} đều bằng chiều cao hình thang, suy ra $\\dfrac{${S(tABD)}}{${S(tBCD)}}=\\dfrac{${A}${B}}{${C}${D}}=\\dfrac{${p}}{${qd}}$`,
        `Coi diện tích tam giác ${tABD} là ${p} phần thì diện tích tam giác ${tBCD} là ${qd} phần như thế.`]
      const cauE = (ten, rr, X) => `Tam giác ${ten} và tam giác ${tABD} có chung đường cao hạ từ ${B} xuống ${A}${D}, suy ra $\\dfrac{${S(ten)}}{${S(tABD)}}=\\dfrac{${X}}{${A}${D}}=${tx(rr)}$`
      let kq, hoiTen
      if (cf.cho === 'thang') {
        choCau = `Biết diện tích hình thang ${th} là ${dt(g, u)}.`
        SABD = nh(g, fAB)
        dong.push(`Tổng số phần bằng nhau là: ${kP(`${p}+${qd}`, Q(p + qd))}`, `Diện tích tam giác ${tABD} là: ${kS(`${so(g)}:${p + qd}\\times ${p}`, SABD, u)}`)
        if (cf.hoi === 'ABE') { kq = nh(SABD, rAE); hoiTen = tABE; dong.push(cauE(tABE, rAE, A + E), `Diện tích tam giác ${tABE} là: ${kS(nhanTi(SABD, rAE), kq, u)}`) }
        else { kq = nh(SABD, rED); hoiTen = tBED; dong.push(cauE(tBED, rED, E + D), `Diện tích tam giác ${tBED} là: ${kS(nhanTi(SABD, rED), kq, u)}`) }
      } else if (cf.cho === 'ABE') {
        choCau = `Biết diện tích tam giác ${tABE} là ${dt(g, u)}.`
        SABD = ch(g, rAE)
        dong.push(cauE(tABE, rAE, A + E), `Diện tích tam giác ${tABD} là: ${kS(chiaTi(g, rAE), SABD, u)}`, `Tổng số phần bằng nhau là: ${kP(`${p}+${qd}`, Q(p + qd))}`)
        kq = nh(SABD, Q(p + qd, p)); hoiTen = th
        dong.push(`Diện tích hình thang ${th} là: ${kS(p === 1 ? `${so(SABD)}\\times ${p + qd}` : `${so(SABD)}:${p}\\times ${p + qd}`, kq, u)}`)
      } else {
        choCau = `Biết diện tích tam giác ${tBCD} lớn hơn diện tích tam giác ${tABD} là ${dt(g, u)}.`
        SABD = nh(g, Q(p, qd - p))
        dong.push(`Hiệu số phần bằng nhau là: ${kP(`${qd}-${p}`, Q(qd - p))}`, `Diện tích tam giác ${tABD} là: ${kS(qd - p === 1 ? `${so(g)}\\times ${p}` : `${so(g)}:${qd - p}\\times ${p}`, SABD, u)}`)
        kq = nh(SABD, rAE); hoiTen = tABE
        dong.push(cauE(tABE, rAE, A + E), `Diện tích tam giác ${tABE} là: ${kS(nhanTi(SABD, rAE), kq, u)}`)
      }
      so(SABD)
      if (sJ(kq) > 3000) throw new KhongDep('to')
      return { nd: `Cho hình thang ${th} có hai đáy ${A}${B} và ${C}${D}, ${relDay}. Trên cạnh ${A}${D} lấy ${cE.cau.replace(/^điểm /, 'điểm ').replace(/^(\w) là trung điểm của cạnh/, '$1 là trung điểm của cạnh')} (như hình vẽ). ${choCau} Tính diện tích ${hoiTen === th ? 'hình thang' : 'tam giác'} ${hoiTen}.`, dong, kq, hoiTen }
    })
    const nd = q.nd.replace(`Trên cạnh ${A}${D} lấy ${E} là trung điểm`, `Lấy ${E} là trung điểm`).replace(`Trên cạnh ${A}${D} lấy điểm ${E} nằm trên cạnh ${A}${D} sao cho`, `Trên cạnh ${A}${D} lấy điểm ${E} sao cho`)
    const lg = loiGiai({
      matChot: `Đường chéo ${B}${D} chia hình thang thành hai tam giác ${tABD} và ${tBCD} có chiều cao bằng nhau (bằng chiều cao hình thang), nên diện tích của chúng là bấy nhiêu phần như hai đáy ${A}${B} và ${C}${D}. Sau đó tam giác ${q.hoiTen === tBED ? tBED : tABE} và tam giác ${tABD} chung đường cao hạ từ ${B} xuống ${A}${D}.`,
      buoc: [`Đổi điều kiện về điểm ${E} thành số phần trên cạnh ${A}${D}.`,
        `Từ tỉ số hai đáy, coi diện tích tam giác ${tABD} là ${p} phần thì tam giác ${tBCD} là ${qd} phần.`,
        cf.cho === 'thang' ? `Hình thang là tổng hai tam giác: giải bài tổng – tỉ để tìm diện tích tam giác ${tABD}.` : cf.cho === 'hieu' ? `Số đề cho là hiệu hai tam giác: giải bài hiệu – tỉ để tìm diện tích tam giác ${tABD}.` : `Từ tam giác ${tABE} (chung đường cao hạ từ ${B} với tam giác ${tABD}) tìm diện tích tam giác ${tABD}.`,
        cf.cho === 'ABE' ? `Tam giác ${tABD} là ${p} phần, cả hình thang là ${p + qd} phần: tìm diện tích hình thang.` : `Nhân diện tích tam giác ${tABD} với phân số ${q.hoiTen === tBED ? E + D : A + E} so với ${A}${D}.`],
      chuY: `Tam giác ${q.hoiTen === th ? tABE : q.hoiTen} tính từ tam giác ${tABD}, không tính thẳng từ cả hình thang.`,
      dong: q.dong, dapSo: dt(q.kq, u),
    })
    const r = sJ(fAB) / (1 - sJ(fAB)), x0 = r4((10 - 10 * r) * 0.42)
    const to = q.hoiTen === th ? null : [...q.hoiTen]
    ds.push(mk(DANG.SD, 'thang_cheo', nd, dt(q.kq, u), lg, hinhVe({
      diem: { [A]: [x0, 5.4], [B]: [r4(x0 + 10 * r), 5.4], [C]: [10, 0], [D]: [0, 0] }, dung: [cE.dung], canh: [...vien(th), [B, D], [B, E]], to, deu: cE.deu,
    })))
  }

  // P4 — hai cạnh chia thành các phần bằng nhau, biết một miếng / hiệu hai miếng (3)
  {
    const [A, B, C, M, N, P, Qn] = ['A', 'B', 'C', 'M', 'N', 'P', 'Q'], u = 'cm', ABC = A + B + C
    const cAB = chia2(A, B, M, N, 'ba'), cAC = chia2(A, C, P, Qn, 'ba')
    const q = thuSo(SO_S, (g) => {
      const mot = ch(g, Q(2)), kq = nh(mot, Q(9))
      const dong = [cAB.giai, cAC.giai,
        `Tam giác ${A}${B}${P} và tam giác ${ABC} có chung đường cao hạ từ ${B} xuống ${A}${C}, tam giác ${A}${M}${P} và tam giác ${A}${B}${P} có chung đường cao hạ từ ${P} xuống ${A}${B}, nên $${S(A + M + P)}=\\dfrac{1}{3}\\times ${S(A + B + P)}=\\dfrac{1}{3}\\times \\dfrac{1}{3}\\times ${S(ABC)}=\\dfrac{1}{9}\\times ${S(ABC)}$.`,
        `Tam giác ${A}${B}${Qn} và tam giác ${ABC} có chung đường cao hạ từ ${B} xuống ${A}${C}, tam giác ${A}${N}${Qn} và tam giác ${A}${B}${Qn} có chung đường cao hạ từ ${Qn} xuống ${A}${B}, nên $${S(A + N + Qn)}=\\dfrac{2}{3}\\times ${S(A + B + Qn)}=\\dfrac{2}{3}\\times \\dfrac{2}{3}\\times ${S(ABC)}=\\dfrac{4}{9}\\times ${S(ABC)}$.`,
        `Coi diện tích tam giác ${ABC} gồm 9 phần bằng nhau thì diện tích tam giác ${A}${M}${P} là 1 phần, diện tích tam giác ${A}${N}${Qn} là 4 phần.`,
        `Diện tích tứ giác ${M}${N}${Qn}${P} ứng với số phần là: ${kP('4-1', Q(3))}`,
        `Hiệu diện tích tứ giác ${M}${N}${Qn}${P} và tam giác ${A}${M}${P} ứng với số phần là: ${kP('3-1', Q(2))}`,
        `Diện tích tam giác ${ABC} là: ${kS(`${so(g)}:2\\times 9`, kq, u)}`]
      return { g, dong, kq }
    })
    const nd = `Cho tam giác ${ABC}. Trên cạnh ${A}${B} lấy hai điểm ${M} và ${N} sao cho $${A}${M}=${M}${N}=${N}${B}$, ${cAC.cau} (như hình vẽ). Biết diện tích tứ giác ${M}${N}${Qn}${P} lớn hơn diện tích tam giác ${A}${M}${P} là ${dt(q.g, u)}. Tính diện tích tam giác ${ABC}.`
    const lg = loiGiai({
      matChot: `Tứ giác ${M}${N}${Qn}${P} bằng tam giác ${A}${N}${Qn} bỏ đi tam giác ${A}${M}${P}. Hai tam giác nhỏ có chung góc ${A} với tam giác ${ABC} nên đổi được ra phân số của tam giác ${ABC} qua hai bước chung đường cao; rồi quy cả về số phần bằng nhau.`,
      buoc: [`Đổi các điều kiện chia đều thành phân số: ${A}${M} và ${A}${N} so với ${A}${B}; ${A}${P} và ${A}${Qn} so với ${A}${C}.`,
        `Tính diện tích tam giác ${A}${M}${P} theo tam giác ${ABC}: đi qua tam giác ${A}${B}${P} (nối ${B} với ${P}).`,
        `Tính diện tích tam giác ${A}${N}${Qn} theo tam giác ${ABC}: đi qua tam giác ${A}${B}${Qn} (nối ${B} với ${Qn}).`,
        `Coi tam giác ${ABC} là 9 phần; tìm số phần của tứ giác và của hiệu đề cho, rồi tính tam giác ${ABC}.`],
      chuY: `Số đề cho là HIỆU giữa tứ giác và tam giác ${A}${M}${P}, nên phải lấy số phần của tứ giác trừ số phần của tam giác trước khi chia.`,
      dong: q.dong, dapSo: dt(q.kq, u),
    })
    ds.push(mk(DANG.SD, 'tg_chia_hai_canh', nd, dt(q.kq, u), lg, hinhVe({
      diem: tamGiac([A, B, C], 3.8), dung: [...cAB.dung, ...cAC.dung], canh: [...vien(ABC), [M, P], [N, Qn]], deu: [...cAB.deu, ...cAC.deu],
    })))
  }
  {
    const [A, B, C, M, N, P] = ['D', 'E', 'G', 'I', 'M', 'N'], u = 'dm', ABC = A + B + C
    const cM = chia(A, B, M, 1, 1, 'trung'), cAC = chia2(A, C, N, P, 'ba')
    const q = thuSo(SO_S, (g) => {
      const mot = ch(g, Q(3)), kq = nh(mot, Q(6))
      const dong = [cM.giai, cAC.giai,
        `Tam giác ${A}${B}${N} và tam giác ${ABC} có chung đường cao hạ từ ${B} xuống ${A}${C}, tam giác ${A}${M}${N} và tam giác ${A}${B}${N} có chung đường cao hạ từ ${N} xuống ${A}${B}, nên $${S(A + M + N)}=\\dfrac{1}{2}\\times ${S(A + B + N)}=\\dfrac{1}{2}\\times \\dfrac{1}{3}\\times ${S(ABC)}=\\dfrac{1}{6}\\times ${S(ABC)}$.`,
        `Tam giác ${A}${B}${P} và tam giác ${ABC} có chung đường cao hạ từ ${B} xuống ${A}${C}, suy ra $\\dfrac{${S(A + B + P)}}{${S(ABC)}}=\\dfrac{${A}${P}}{${A}${C}}=\\dfrac{2}{3}=\\dfrac{4}{6}$`,
        `Coi diện tích tam giác ${ABC} gồm 6 phần bằng nhau thì diện tích tam giác ${A}${M}${N} là 1 phần, diện tích tam giác ${A}${B}${P} là 4 phần.`,
        `Diện tích tứ giác ${M}${B}${P}${N} ứng với số phần là: ${kP('4-1', Q(3))}`,
        `Diện tích tam giác ${ABC} là: ${kS(`${so(g)}:3\\times 6`, kq, u)}`]
      return { g, dong, kq }
    })
    const nd = `Cho tam giác ${ABC}, ${cM.cau}. Trên cạnh ${A}${C} lấy hai điểm ${N} và ${P} sao cho $${A}${N}=${N}${P}=${P}${C}$ (như hình vẽ). Biết diện tích tứ giác ${M}${B}${P}${N} là ${dt(q.g, u)}. Tính diện tích tam giác ${ABC}.`
    const lg = loiGiai({
      matChot: `Tứ giác ${M}${B}${P}${N} bằng tam giác ${A}${B}${P} bỏ đi tam giác ${A}${M}${N}. Đổi hai tam giác đó ra phân số của tam giác ${ABC} rồi quy về số phần bằng nhau.`,
      buoc: [`Đổi điều kiện trung điểm và chia ba thành phân số của cạnh ${A}${B}, cạnh ${A}${C}.`,
        `Tam giác ${A}${B}${P} và ${ABC} chung đường cao hạ từ ${B} xuống ${A}${C}: tính phân số.`,
        `Tam giác ${A}${M}${N}: đi qua tam giác ${A}${B}${N} (nối ${B} với ${N}), hai bước chung đường cao.`,
        `Coi tam giác ${ABC} là 6 phần, tìm số phần của tứ giác rồi tính diện tích tam giác ${ABC}.`],
      chuY: `Hai phân số $\\dfrac{2}{3}$ và $\\dfrac{1}{6}$ phải quy cùng mẫu số 6 rồi mới trừ số phần.`,
      dong: q.dong, dapSo: dt(q.kq, u),
    })
    ds.push(mk(DANG.SD, 'tg_chia_hai_canh', nd, dt(q.kq, u), lg, hinhVe({
      diem: tamGiac([A, B, C], 6.4), dung: [cM.dung, ...cAC.dung], canh: [...vien(ABC), [M, N], [B, P]], deu: [...cM.deu, ...cAC.deu],
    })))
  }
  {
    const [A, B, C, M, N, P, Qn] = ['A', 'B', 'C', 'E', 'F', 'G', 'H'], u = 'm', ABC = A + B + C
    const cAB = chia2(A, B, M, N, 'ba'), cAC = chia2(A, C, P, Qn, 'ba')
    const q = thuSo(SO_S.filter((x) => x >= 30).map((x) => x * 3), (g) => {
      const mot = ch(g, Q(9)), kq = nh(mot, Q(5))
      const dong = [cAB.giai, cAC.giai,
        `Tam giác ${A}${B}${Qn} và tam giác ${ABC} có chung đường cao hạ từ ${B} xuống ${A}${C}, tam giác ${A}${N}${Qn} và tam giác ${A}${B}${Qn} có chung đường cao hạ từ ${Qn} xuống ${A}${B}, nên $${S(A + N + Qn)}=\\dfrac{2}{3}\\times ${S(A + B + Qn)}=\\dfrac{2}{3}\\times \\dfrac{2}{3}\\times ${S(ABC)}=\\dfrac{4}{9}\\times ${S(ABC)}$.`,
        `Coi diện tích tam giác ${ABC} gồm 9 phần bằng nhau thì diện tích tam giác ${A}${N}${Qn} là 4 phần.`,
        `Diện tích tứ giác ${N}${B}${C}${Qn} ứng với số phần là: ${kP('9-4', Q(5))}`,
        `Diện tích tứ giác ${N}${B}${C}${Qn} là: ${kS(`${so(g)}:9\\times 5`, kq, u)}`]
      return { g, dong, kq }
    })
    const nd = `Một mảnh đất hình tam giác ${ABC} có diện tích ${dt(q.g, u)}. Trên cạnh ${A}${B} lấy hai điểm ${M} và ${N} sao cho $${A}${M}=${M}${N}=${N}${B}$, ${cAC.cau} (như hình vẽ). Người ta làm ao trên phần đất hình tứ giác ${N}${B}${C}${Qn}. Tính diện tích tứ giác ${N}${B}${C}${Qn}.`
    const lg = loiGiai({
      matChot: `Tứ giác ${N}${B}${C}${Qn} bằng tam giác ${ABC} bỏ đi tam giác ${A}${N}${Qn}; tam giác ${A}${N}${Qn} đổi được ra phân số của tam giác ${ABC} qua tam giác trung gian ${A}${B}${Qn}.`,
      buoc: [`Đổi ${A}${N} và ${A}${Qn} thành phân số của ${A}${B} và ${A}${C}.`,
        `Nối ${B} với ${Qn}: tam giác ${A}${B}${Qn} và ${ABC} chung đường cao hạ từ ${B}; tam giác ${A}${N}${Qn} và ${A}${B}${Qn} chung đường cao hạ từ ${Qn}.`,
        `Coi tam giác ${ABC} là 9 phần, tứ giác là phần còn lại sau khi bỏ tam giác ${A}${N}${Qn}.`,
        `Lấy diện tích cả mảnh đất chia 9 rồi nhân với số phần của tứ giác.`],
      chuY: `Các điểm ${M}, ${P} không dùng tới trong lời giải; chỉ cần ${N} và ${Qn} là hai đỉnh của tứ giác.`,
      dong: q.dong, dapSo: dt(q.kq, u),
    })
    ds.push(mk(DANG.SD, 'tg_chia_hai_canh', nd, dt(q.kq, u), lg, hinhVe({
      diem: tamGiac([A, B, C], 2.6), dung: [...cAB.dung, ...cAC.dung], canh: [...vien(ABC), [M, P], [N, Qn]], to: [N, B, C, Qn], deu: [...cAB.deu, ...cAC.deu],
    })))
  }
  return ds
}

// ============================================================================
// NDB03030 — hai đoạn nối đỉnh cắt nhau trong tam giác (AM cắt BN tại O)
// ============================================================================
/** V nhìn cạnh PQ có điểm R; O nằm trên VR. Ra 3 dòng: S(VPO) = k × S(VQO) với k = PR : RQ (cách "hiệu hai cặp" lớp 5) */
const motLan = (r) => nguyen(r) && r.n === 1n
function hieuHaiCap(V, P, Qd, R, O, k) {
  if (motLan(k)) return [
    `Tam giác ${V}${P}${R} và tam giác ${V}${R}${Qd} có chung đường cao hạ từ ${V} xuống ${P}${Qd} và hai đáy ${P}${R}, ${R}${Qd} bằng nhau, nên $${S(V + P + R)}=${S(V + R + Qd)}$.`,
    `Tam giác ${O}${P}${R} và tam giác ${O}${R}${Qd} có chung đường cao hạ từ ${O} xuống ${P}${Qd} và hai đáy ${P}${R}, ${R}${Qd} bằng nhau, nên $${S(O + P + R)}=${S(O + R + Qd)}$.`,
    `$${S(V + P + O)}=${S(V + P + R)}-${S(O + P + R)}=${S(V + R + Qd)}-${S(O + R + Qd)}=${S(V + Qd + O)}$`,
  ]
  const c = hs(k)
  return [
    `Tam giác ${V}${P}${R} và tam giác ${V}${R}${Qd} có chung đường cao hạ từ ${V} xuống ${P}${Qd}, suy ra $\\dfrac{${S(V + P + R)}}{${S(V + R + Qd)}}=\\dfrac{${P}${R}}{${R}${Qd}}=${tx(k)}$, nên $${S(V + P + R)}=${c}${S(V + R + Qd)}$.`,
    `Tam giác ${O}${P}${R} và tam giác ${O}${R}${Qd} có chung đường cao hạ từ ${O} xuống ${P}${Qd}, suy ra $\\dfrac{${S(O + P + R)}}{${S(O + R + Qd)}}=\\dfrac{${P}${R}}{${R}${Qd}}=${tx(k)}$, nên $${S(O + P + R)}=${c}${S(O + R + Qd)}$.`,
    `$${S(V + P + O)}=${S(V + P + R)}-${S(O + P + R)}=${c}${S(V + R + Qd)}-${c}${S(O + R + Qd)}=${c}(${S(V + R + Qd)}-${S(O + R + Qd)})=${c}${S(V + Qd + O)}$`,
  ]
}
function sinhCN() {
  const ds = []
  const CF = [
    // Q1 — cho tam giác AON, hỏi ABC
    { mau: 'cho_AON', ten: ['A', 'B', 'C', 'M', 'N', 'O'], M: [2, 1, 'gap'], N: ['C', 3, 1, 'gap'], u: 'cm', ax: 3.4 },
    { mau: 'cho_AON', ten: ['A', 'B', 'C', 'M', 'N', 'D'], M: [1, 1, 'trung'], N: ['A', 1, 2, 'phanCa'], u: 'cm', ax: 6.4 },
    { mau: 'cho_AON', ten: ['D', 'E', 'G', 'M', 'N', 'I'], M: [1, 2, 'gapNguoc'], N: ['C', 2, 1, 'gap'], u: 'dm', ax: 4 },
    { mau: 'cho_AON', ten: ['A', 'B', 'C', 'D', 'E', 'O'], M: [3, 2, 'phanDoan'], N: ['C', 1, 1, 'trung'], u: 'm', ax: 2.8 },
    // Q2 — cho tam giác BOM, hỏi ABM hoặc ABC
    { mau: 'cho_BOM', ten: ['A', 'B', 'C', 'E', 'N', 'I'], M: [1, 3, 'gapNguoc'], N: ['A', 2, 1, 'gap'], hoi: 'ABM', u: 'cm', ax: 5.6 },
    { mau: 'cho_BOM', ten: ['M', 'N', 'P', 'E', 'F', 'O'], M: [1, 1, 'trung'], N: ['C', 2, 1, 'gap'], hoi: 'ABC', u: 'cm', ax: 3.6 },
    { mau: 'cho_BOM', ten: ['A', 'B', 'C', 'M', 'N', 'O'], M: [2, 1, 'phanCa'], N: ['A', 1, 1, 'trung'], hoi: 'ABC', u: 'dm', ax: 6.8 },
    { mau: 'cho_BOM', ten: ['D', 'E', 'G', 'I', 'K', 'O'], M: [3, 1, 'gap'], N: ['C', 1, 2, 'phanCa'], hoi: 'ABM', u: 'm', ax: 4.6 },
    // Q3 — cho tam giác ABO, hỏi ABC
    { mau: 'cho_ABO', ten: ['A', 'B', 'C', 'M', 'N', 'O'], M: [1, 1, 'trung'], N: ['A', 1, 2, 'gapNguoc'], u: 'cm', ax: 3 },
    { mau: 'cho_ABO', ten: ['P', 'Q', 'R', 'M', 'N', 'I'], M: [2, 1, 'gap'], N: ['C', 1, 1, 'trung'], u: 'dm', ax: 6 },
    { mau: 'cho_ABO', ten: ['A', 'B', 'C', 'E', 'F', 'G'], M: [1, 2, 'phanCa'], N: ['C', 3, 1, 'gap'], u: 'cm', ax: 4.4 },
    // Q4 — cho cả tam giác ABC, hỏi một miếng (đi bằng số phần, coi AON là 1 phần)
    { mau: 'cho_ABC', ten: ['A', 'B', 'C', 'M', 'N', 'O'], M: [2, 1, 'gap'], N: ['C', 2, 1, 'gap'], hoi: 'AON', u: 'cm', ax: 3.8 },
    { mau: 'cho_ABC', ten: ['D', 'E', 'G', 'H', 'K', 'O'], M: [1, 1, 'trung'], N: ['C', 3, 1, 'gap'], hoi: 'ABO', u: 'dm', ax: 6.2 },
    { mau: 'cho_ABC', ten: ['A', 'B', 'C', 'D', 'E', 'I'], M: [3, 1, 'gap'], N: ['C', 1, 1, 'trung'], hoi: 'AOC', u: 'm', ax: 4.8 },
    { mau: 'cho_ABC', ten: ['M', 'N', 'P', 'E', 'F', 'O'], M: [1, 1, 'trung'], N: ['C', 2, 1, 'gap'], hoi: 'CON', u: 'cm', ax: 3.2 },
  ]
  for (const cf of CF) {
    const [A, B, C, M, N, O] = cf.ten, u = cf.u, ABC = A + B + C
    const cM = chia(B, C, M, cf.M[0], cf.M[1], cf.M[2])
    const cN = cf.N[0] === 'C' ? chia(C, A, N, cf.N[1], cf.N[2], cf.N[3]) : chia(A, C, N, cf.N[1], cf.N[2], cf.N[3])
    const kM = cM.ti(B + M, M + C), kN = cN.ti(C + N, N + A)
    // bảng diện tích theo đơn vị S(AON) = 1
    const b = Q(cM.a), c = Q(cM.b)
    const T = {}
    T.AON = Q(1); T.CON = kN; T.AOC = cg(Q(1), kN); T.ABO = nh(kM, T.AOC); T.BOC = nh(kN, T.ABO)
    T.BOM = nh(T.BOC, ch(b, cg(b, c))); T.COM = nh(T.BOC, ch(c, cg(b, c))); T.ABN = cg(T.ABO, Q(1)); T.ABM = cg(T.ABO, T.BOM)
    T.ABC = tong(T.AON, T.CON, T.ABO, T.BOC)
    const ten = { AON: A + O + N, CON: C + O + N, AOC: A + O + C, ABO: A + B + O, BOC: B + O + C, BOM: B + O + M, COM: C + O + M, ABN: A + B + N, ABM: A + B + M, ABC }
    const cho = { cho_AON: 'AON', cho_BOM: 'BOM', cho_ABO: 'ABO', cho_ABC: 'ABC' }[cf.mau]
    const hoi = cf.hoi ?? 'ABC'
    const rAN = cN.ti(A + N, A + C), rBM = cM.ti(B + M, B + C), kNA = cN.ti(A + N, N + C), kMC = cM.ti(C + M, M + B)
    const mo = `Cho tam giác ${ABC}, ${cM.cau}, ${cN.cau}. Hai đoạn thẳng ${A}${M} và ${B}${N} cắt nhau tại ${O} (như hình vẽ).`
    const giai = [cM.giai, cN.giai, `Nối ${O} với ${C}.`]
    const cungCao = (t1, t2, V, X, Y, Z, r, W) => motLan(r) ? `Tam giác ${t1} và tam giác ${t2} có chung đường cao hạ từ ${V} xuống ${X} và hai đáy ${Y}, ${Z} bằng nhau, nên $${S(t1)}=${S(t2)}$.` : `Tam giác ${t1} và tam giác ${t2} có chung đường cao hạ từ ${V} xuống ${X}, suy ra $\\dfrac{${S(t1)}}{${S(t2)}}=\\dfrac{${Y}}{${Z}}=${tx(r)}$${W ?? ''}`
    let buoc, matChot, chuY
    const q = thuSo(cho === 'ABC' ? SO_S.filter((x) => Number.isInteger(x) && x >= 3 && x <= 40).map((x) => x * Number(T.ABC.n)) : SO_S, (s) => {
      const v = Object.fromEntries(Object.entries(T).map(([k, x]) => [k, nh(x, ch(s, T[cho]))]))
      const dong = [...giai]
      let nd
      if (cho === 'AON') {
        nd = `${mo} Biết diện tích tam giác ${ten.AON} là ${dt(s, u)}. Tính diện tích tam giác ${ABC}.`
        dong.push(cungCao(ten.CON, ten.AON, O, A + C, C + N, N + A, kN), ...(motLan(kN) ? [] : [`Diện tích tam giác ${ten.CON} là: ${kS(nhanTi(s, kN), v.CON, u)}`]),
          `Diện tích tam giác ${ten.AOC} là: ${kS(`${so(s)}+${so(v.CON)}`, v.AOC, u)}`,
          ...hieuHaiCap(A, B, C, M, O, kM), ...(motLan(kM) ? [] : [`Diện tích tam giác ${ten.ABO} là: ${kS(nhanTi(v.AOC, kM), v.ABO, u)}`]),
          `Diện tích tam giác ${ten.ABN} là: ${kS(`${so(v.ABO)}+${so(s)}`, v.ABN, u)}`,
          cungCao(ten.ABN, ABC, B, A + C, A + N, A + C, rAN), `Diện tích tam giác ${ABC} là: ${kS(chiaTi(v.ABN, rAN), v.ABC, u)}`)
      } else if (cho === 'BOM') {
        nd = `${mo} Biết diện tích tam giác ${ten.BOM} là ${dt(s, u)}. Tính diện tích tam giác ${ten[hoi]}.`
        dong.push(cungCao(ten.COM, ten.BOM, O, B + C, C + M, M + B, kMC), ...(motLan(kMC) ? [] : [`Diện tích tam giác ${ten.COM} là: ${kS(nhanTi(s, kMC), v.COM, u)}`]),
          `Diện tích tam giác ${ten.BOC} là: ${kS(`${so(s)}+${so(v.COM)}`, v.BOC, u)}`,
          ...hieuHaiCap(B, A, C, N, O, kNA), ...(motLan(kNA) ? [] : [`Diện tích tam giác ${ten.ABO} là: ${kS(nhanTi(v.BOC, kNA), v.ABO, u)}`]),
          `Diện tích tam giác ${ten.ABM} là: ${kS(`${so(v.ABO)}+${so(s)}`, v.ABM, u)}`)
        if (hoi === 'ABC') dong.push(cungCao(ten.ABM, ABC, A, B + C, B + M, B + C, rBM), `Diện tích tam giác ${ABC} là: ${kS(chiaTi(v.ABM, rBM), v.ABC, u)}`)
      } else if (cho === 'ABO') {
        nd = `${mo} Biết diện tích tam giác ${ten.ABO} là ${dt(s, u)}. Tính diện tích tam giác ${ABC}.`
        dong.push(...hieuHaiCap(A, B, C, M, O, kM), ...(motLan(kM) ? [] : [`Diện tích tam giác ${ten.AOC} là: ${kS(chiaTi(s, kM), v.AOC, u)}`]),
          ...hieuHaiCap(B, C, A, N, O, kN), ...(motLan(kN) ? [] : [`Diện tích tam giác ${ten.BOC} là: ${kS(nhanTi(s, kN), v.BOC, u)}`]),
          `Diện tích tam giác ${ABC} là: ${kS(`${so(s)}+${so(v.AOC)}+${so(v.BOC)}`, v.ABC, u)}`)
      } else {
        const P_ = Object.fromEntries(Object.entries(T).map(([k, x]) => [k, x]))
        for (const k of ['CON', 'AOC', 'ABO', 'ABN', 'ABC']) if (!nguyen(P_[k])) throw new Error('Q4 cần số phần nguyên')
        nd = `${mo} Biết diện tích tam giác ${ABC} là ${dt(s, u)}. Tính diện tích tam giác ${ten[hoi]}.`
        dong.push(`Coi diện tích tam giác ${ten.AON} là 1 phần.`,
          cungCao(ten.CON, ten.AON, O, A + C, C + N, N + A, kN), ...(motLan(kN) ? [] : [`Diện tích tam giác ${ten.CON} là: ${kP(`1\\times ${kN.n}`, P_.CON)}`]),
          `Diện tích tam giác ${ten.AOC} là: ${kP(`1+${P_.CON.n}`, P_.AOC)}`,
          ...hieuHaiCap(A, B, C, M, O, kM), ...(motLan(kM) ? [] : [`Diện tích tam giác ${ten.ABO} là: ${kP(nhanTi(P_.AOC, kM), P_.ABO)}`]),
          `Diện tích tam giác ${ten.ABN} là: ${kP(`${P_.ABO.n}+1`, P_.ABN)}`,
          cungCao(ten.ABN, ABC, B, A + C, A + N, A + C, rAN), `Diện tích tam giác ${ABC} là: ${kP(chiaTi(P_.ABN, rAN), P_.ABC)}`,
          `Diện tích tam giác ${ten[hoi]} là: ${kS(nguyen(P_[hoi]) && P_[hoi].n === 1n ? `${so(s)}:${P_.ABC.n}` : `${so(s)}:${P_.ABC.n}\\times ${P_[hoi].n}`, v[hoi], u)}`)
      }
      const kq = v[cho === 'ABC' ? hoi : cho === 'BOM' ? hoi : 'ABC']
      for (const x of Object.values(v)) so(x)
      if (sJ(kq) > 1200 || sJ(v.ABC) > 1500) throw new KhongDep('to')
      return { nd, dong, kq, hoiTen: ten[cho === 'ABC' ? hoi : cho === 'BOM' ? hoi : 'ABC'] }
    })
    if (cho === 'AON') {
      matChot = `Tam giác ${ten.AON} và tam giác ${ABC} không chung đường cao. Nối ${O} với ${C} để có các tam giác nhỏ chung đỉnh ${O}; đi từ tam giác đã biết sang tam giác bên cạnh (chung đường cao hạ từ ${O}), rồi ghép dần thành tam giác ${ten.ABN} và cả tam giác ${ABC}.`
      buoc = [`Nối ${O} với ${C}. Tam giác ${ten.CON} và ${ten.AON} chung đường cao hạ từ ${O} xuống ${A}${C}: tính diện tích tam giác ${ten.CON} theo ${C}${N} so với ${N}${A}, rồi cộng được tam giác ${ten.AOC}.`,
        `Cặp ${A}${B}${M}, ${A}${M}${C} chung đường cao hạ từ ${A}; cặp ${O}${B}${M}, ${O}${M}${C} chung đường cao hạ từ ${O}. Lấy hiệu hai cặp thì tam giác ${ten.ABO} gấp tam giác ${ten.AOC} đúng bằng số lần ${B}${M} so với ${M}${C}.`,
        `Cộng tam giác ${ten.ABO} với tam giác ${ten.AON} được tam giác ${ten.ABN}.`,
        `Tam giác ${ten.ABN} và ${ABC} chung đường cao hạ từ ${B} xuống ${A}${C}: từ phân số ${A}${N} so với ${A}${C} tính diện tích tam giác ${ABC}.`]
      chuY = `Không gọi ẩn. Khi chưa biết một miếng, lấy hai cặp tam giác cùng gấp nhau một số lần rồi trừ đi: hiệu của chúng cũng gấp đúng số lần ấy.`
    } else if (cho === 'BOM') {
      matChot = `Tam giác ${ten.BOM} nằm ở cạnh ${B}${C}. Nối ${O} với ${C}: từ ${ten.BOM} sang ${ten.COM} (chung đường cao hạ từ ${O}), được tam giác ${ten.BOC}; rồi dùng hai cặp tam giác có đáy trên ${A}${C} để tìm tam giác ${ten.ABO}.`
      buoc = [`Nối ${O} với ${C}. Tam giác ${ten.COM} và ${ten.BOM} chung đường cao hạ từ ${O} xuống ${B}${C}: tính diện tích tam giác ${ten.COM}, cộng được tam giác ${ten.BOC}.`,
        `Cặp ${B}${A}${N}, ${B}${N}${C} chung đường cao hạ từ ${B}; cặp ${O}${A}${N}, ${O}${N}${C} chung đường cao hạ từ ${O}. Lấy hiệu hai cặp thì tam giác ${ten.ABO} gấp tam giác ${ten.BOC} đúng bằng số lần ${A}${N} so với ${N}${C}.`,
        `Cộng tam giác ${ten.ABO} với tam giác ${ten.BOM} được tam giác ${ten.ABM}.`,
        ...(hoi === 'ABC' ? [`Tam giác ${ten.ABM} và ${ABC} chung đường cao hạ từ ${A} xuống ${B}${C}: từ phân số ${B}${M} so với ${B}${C} tính diện tích tam giác ${ABC}.`] : [])]
      chuY = `Tam giác ${ten.ABM} gồm hai miếng ${ten.ABO} và ${ten.BOM} (vì ${O} nằm trên ${A}${M}); đừng cộng nhầm sang tam giác ${ten.BOC}.`
    } else if (cho === 'ABO') {
      matChot = `Nối ${O} với ${C} thì tam giác ${ABC} gồm ba tam giác ${ten.ABO}, ${ten.AOC}, ${ten.BOC}. Mỗi tam giác ${ten.AOC}, ${ten.BOC} so được với tam giác ${ten.ABO} bằng cách lấy hiệu hai cặp tam giác chung đường cao.`
      buoc = [`Nối ${O} với ${C}.`, `Cạnh ${B}${C}: cặp ${A}${B}${M}, ${A}${M}${C} và cặp ${O}${B}${M}, ${O}${M}${C}; lấy hiệu được tam giác ${ten.ABO} gấp tam giác ${ten.AOC} đúng bằng số lần ${B}${M} so với ${M}${C}.`,
        `Cạnh ${A}${C}: cặp ${B}${C}${N}, ${B}${N}${A} và cặp ${O}${C}${N}, ${O}${N}${A}; lấy hiệu được tam giác ${ten.BOC} gấp tam giác ${ten.ABO} đúng bằng số lần ${C}${N} so với ${N}${A}.`,
        `Cộng ba tam giác ${ten.ABO}, ${ten.AOC}, ${ten.BOC}.`]
      chuY = `Ở cạnh ${B}${C} ta biết tam giác ${ten.ABO} (miếng bên phía ${B}) nên phải CHIA để ra tam giác ${ten.AOC}; ở cạnh ${A}${C} tam giác ${ten.ABO} lại là miếng bên phía ${A} nên NHÂN để ra tam giác ${ten.BOC}.`
    } else {
      matChot = `Đề cho cả tam giác ${ABC} mà hỏi một miếng nhỏ có đỉnh ${O}. Coi tam giác ${ten.AON} là 1 phần, lần lượt tính các miếng khác ra số phần (chung đường cao hạ từ ${O}, hiệu hai cặp tam giác) cho tới cả tam giác ${ABC}; rồi chia.`
      buoc = [`Nối ${O} với ${C}; coi tam giác ${ten.AON} là 1 phần, tính tam giác ${ten.CON} và ${ten.AOC} ra số phần.`,
        `Lấy hiệu hai cặp tam giác có đáy trên ${B}${C} để thấy tam giác ${ten.ABO} gấp tam giác ${ten.AOC} bao nhiêu lần, tính ra số phần.`,
        `Cộng được tam giác ${ten.ABN}; tam giác ${ten.ABN} và ${ABC} chung đường cao hạ từ ${B} nên tìm được số phần của cả tam giác ${ABC}.`,
        `Lấy diện tích tam giác ${ABC} chia cho số phần của nó, rồi nhân với số phần của tam giác ${ten[hoi]}.`]
      chuY = `Số phần chỉ là cách đếm các miếng bằng nhau; ở bước cuối mới đổi ra xăng-ti-mét vuông.`
    }
    const da = dt(q.kq, u)
    const lg = loiGiai({ matChot, buoc, chuY, dong: q.dong, dapSo: da })
    const to = q.hoiTen === ABC ? null : [...q.hoiTen]
    ds.push(mk(DANG.CN, cf.mau, q.nd, da, lg, hinhVe({
      diem: tamGiac([A, B, C], cf.ax), dung: [cM.dung, cN.dung, { ten: O, giao: [[A, M], [B, N]] }], canh: [...vien(ABC), [A, M], [B, N]], to, deu: [...cM.deu, ...cN.deu],
    })))
  }
  return ds
}

// ============================================================================
// NDB03557 — hình lớn trừ các miếng góc
// ============================================================================
/** tam giác góc V: P trên cạnh V–X, R trên cạnh V–Y; đi qua tam giác V P Y (nối P với Y). r1 = VP/VX, r2 = VR/VY */
function gocTG(V, X, P, Y, R, ABC, r1, r2) {
  const f = nh(r1, r2)
  const cau = `Nối ${P} với ${Y}. Tam giác ${V}${P}${Y} và tam giác ${ABC} có chung đường cao hạ từ ${Y} xuống ${V}${X}, tam giác ${V}${P}${R} và tam giác ${V}${P}${Y} có chung đường cao hạ từ ${P} xuống ${V}${Y}, nên $${S(V + P + R)}=${hs(r2)}${S(V + P + Y)}=${hs(r2)}${hs(r1)}${S(ABC)}=${hs(f)}${S(ABC)}$.`
  return { f, cau, ten: V + P + R }
}
function sinhTG() {
  const ds = []
  // R1 + R4 — tam giác trừ ba tam giác góc (xuôi 5 · ngược 3)
  // cấu hình: các cạnh và điểm; inner = tên hình bên trong; goc = [V, X, P, Y, R]
  const CF = [
    { mau: 'tg_tru_3goc', ten: 'ABC', kieu: 'tu', diem: { M: ['B', 'A', 1, 2, 'gapNguoc'], Q: ['B', 'C', 1, 1, 'trung'] }, hai: ['A', 'C', 'N', 'P', 'ba'], inner: 'MNPQ', u: 'cm', ax: 3.6 },
    { mau: 'tg_tru_3goc', ten: 'ABC', kieu: 'ba', diem: { M: ['A', 'B', 2, 1, 'gap'], N: ['B', 'C', 1, 1, 'trung'], P: ['C', 'A', 1, 3, 'phanCa'] }, inner: 'MNP', u: 'cm', ax: 6.4 },
    { mau: 'tg_tru_3goc', ten: 'DEG', kieu: 'ba', diem: { M: ['D', 'E', 1, 2, 'gapNguoc'], N: ['E', 'G', 3, 1, 'gap'], P: ['G', 'D', 2, 3, 'phanDoan'] }, inner: 'MNP', u: 'dm', ax: 4.2 },
    { mau: 'tg_tru_3goc', ten: 'ABC', kieu: 'day', diem: { M: ['A', 'B', 1, 1, 'trung'], N: ['A', 'C', 1, 1, 'trung'] }, hai: ['B', 'C', 'D', 'E', 'ba'], inner: 'MDEN', u: 'cm', ax: 5.2 },
    { mau: 'tg_tru_3goc', ten: 'MNP', kieu: 'ba', diem: { E: ['M', 'N', 1, 3, 'phanCa'], F: ['N', 'P', 2, 1, 'gap'], G: ['P', 'M', 1, 1, 'trung'] }, inner: 'EFG', u: 'm', ax: 3, vuon: true },
    { mau: 'tg_nguoc', ten: 'ABC', kieu: 'ba', diem: { M: ['A', 'B', 1, 2, 'phanCa'], N: ['B', 'C', 1, 1, 'trung'], P: ['C', 'A', 1, 2, 'gapNguoc'] }, inner: 'MNP', u: 'cm', ax: 3.8 },
    { mau: 'tg_nguoc', ten: 'ABC', kieu: 'tu', diem: { M: ['B', 'A', 1, 3, 'phanCa'], Q: ['B', 'C', 1, 1, 'trung'] }, hai: ['A', 'C', 'N', 'P', 'ba'], inner: 'MNPQ', u: 'dm', ax: 6 },
    { mau: 'tg_nguoc', ten: 'PQR', kieu: 'ba', diem: { M: ['P', 'Q', 1, 1, 'trung'], N: ['Q', 'R', 1, 2, 'phanCa'], K: ['R', 'P', 3, 1, 'gap'] }, inner: 'MNK', u: 'cm', ax: 4.6, haiY: true },
  ]
  for (const cf of CF) {
    const [A, B, C] = cf.ten, ABC = cf.ten, u = cf.u
    // điểm một-điểm-một-cạnh
    const ch1 = {}, dung = [], deu = [], giai = []
    for (const [R, [P, Qd, a, b, kieu]] of Object.entries(cf.diem)) { const c = chia(P, Qd, R, a, b, kieu); ch1[R] = c; dung.push(c.dung); deu.push(...c.deu); giai.push(c.giai) }
    let c2 = null
    if (cf.hai) { const [P, Qd, R1, R2, kieu] = cf.hai; c2 = chia2(P, Qd, R1, R2, kieu); dung.push(...c2.dung); deu.push(...c2.deu); giai.push(c2.giai) }
    const tiSo = (X, Y) => { for (const c of [...Object.values(ch1), ...(c2 ? [c2] : [])]) { try { return c.ti(X, Y) } catch { /* cạnh khác */ } } throw new Error(`không có tỉ số ${X}/${Y}`) }
    // điểm trên mỗi cạnh, ở gần mỗi đỉnh
    const canhCua = (V, X) => { const pts = []; for (const [R, c] of Object.entries(ch1)) if ((c.P === V && c.Q === X) || (c.P === X && c.Q === V)) pts.push(R); if (c2 && ((cf.hai[0] === V && cf.hai[1] === X) || (cf.hai[0] === X && cf.hai[1] === V))) pts.push(cf.hai[0] === V ? cf.hai[2] : cf.hai[3]); return pts }
    const ganV = (V, X) => { const pts = canhCua(V, X); if (pts.length !== 1) throw new Error(`cạnh ${V}${X}: ${pts}`); return pts[0] }
    const goc = [[A, B, C], [B, C, A], [C, A, B]].map(([V, X, Y]) => { const P = ganV(V, X), R = ganV(V, Y); return gocTG(V, X, P, Y, R, ABC, tiSo(V + P, V + X), tiSo(V + R, V + Y)) })
    const fIn = tr(Q(1), tong(...goc.map((g) => g.f)))
    const mau = Number((tong(...goc.map((g) => g.f)).d))
    const loaiIn = cf.inner.length === 3 ? 'tam giác' : 'tứ giác'
    const q = thuSo(cf.mau === 'tg_nguoc' ? SO_S.filter((x) => x >= 20) : SO_S.filter((x) => Number.isInteger(x) && x <= 40).map((x) => x * mau), (s) => {
      let nd, dong, kq, da
      const mo = cf.vuon ? `Một mảnh vườn hình tam giác ${ABC}` : `Cho tam giác ${ABC}`
      const dieuKien = [...Object.values(ch1).map((c) => c.cau), ...(c2 ? [c2.cau] : [])].join(', ')
      if (cf.mau === 'tg_tru_3goc') {
        const v = goc.map((g) => nh(s, g.f)); kq = tr(s, tong(...v))
        nd = cf.vuon ? `${mo} có diện tích ${dt(s, u)}; ${dieuKien} (như hình vẽ). Người ta đào một cái ao hình tam giác ${cf.inner}, phần còn lại để trồng cây. Tính diện tích tam giác ${cf.inner}.`
          : `${mo} có diện tích ${dt(s, u)}; ${dieuKien} (như hình vẽ). Tính diện tích ${loaiIn} ${cf.inner}.`
        dong = [...giai]
        goc.forEach((g, i) => dong.push(g.cau, `Diện tích tam giác ${g.ten} là: ${kS(nhanTi(s, g.f), v[i], u)}`))
        dong.push(`Diện tích ${loaiIn} ${cf.inner} là: ${kS(`${so(s)}-${v.map(so).join('-')}`, kq, u)}`)
        da = dt(kq, u)
      } else {
        const mauS = goc.map((g) => nh(g.f, Q(mau))), pIn = nh(fIn, Q(mau))
        const SA = nh(ch(s, pIn), Q(mau)); kq = SA
        nd = `${mo}; ${dieuKien} (như hình vẽ). Biết diện tích ${loaiIn} ${cf.inner} là ${dt(s, u)}.${cf.haiY ? `\na) Tính diện tích tam giác ${ABC}.\nb) Tính diện tích tam giác ${goc[0].ten}.` : ` Tính diện tích tam giác ${ABC}.`}`
        dong = [...giai, ...goc.map((g) => g.cau),
          `Coi diện tích tam giác ${ABC} gồm ${mau} phần bằng nhau thì ${goc.map((g, i) => `diện tích tam giác ${g.ten} là ${mauS[i].n} phần`).join(', ')}.`,
          `Diện tích ${loaiIn} ${cf.inner} ứng với số phần là: ${kP(`${mau}-${mauS.map((x) => x.n).join('-')}`, pIn)}`,
          `${cf.haiY ? 'a) ' : ''}Diện tích tam giác ${ABC} là: ${kS(pIn.n === 1n ? `${so(s)}\\times ${mau}` : `${so(s)}:${pIn.n}\\times ${mau}`, SA, u)}`]
        da = dt(SA, u)
        if (cf.haiY) { const g0 = nh(SA, goc[0].f); dong.push(`b) Diện tích tam giác ${goc[0].ten} là: ${kS(nhanTi(SA, goc[0].f), g0, u)}`); da = hai(dt(SA, u), dt(g0, u)) }
      }
      if (sJ(kq) > 4000) throw new KhongDep('to')
      return { nd, dong, kq, da }
    })
    const ngoaiGoc = goc.map((g) => g.ten).join(', ')
    const lg = cf.mau === 'tg_tru_3goc' ? loiGiai({
      matChot: `${cap(loaiIn)} ${cf.inner} nằm trong tam giác ${ABC}; phần còn lại là ba tam giác ở ba góc: ${ngoaiGoc}. Mỗi tam giác góc tính qua hai bước chung đường cao (nối thêm một đoạn), rồi lấy diện tích tam giác ${ABC} trừ đi.`,
      buoc: [`Đổi các điều kiện về điểm chia thành phân số của từng cạnh.`, ...goc.map((g) => `Tam giác góc ${g.ten}: nối thêm một đoạn để có tam giác trung gian, đổi ra phân số của tam giác ${ABC} rồi tính diện tích.`), `Lấy diện tích tam giác ${ABC} trừ đi diện tích ba tam giác góc.`],
      chuY: `Mỗi tam giác góc dùng hai phân số trên HAI cạnh kề góc đó (nhân với nhau), không dùng phân số của cạnh đối diện.`,
      dong: q.dong, dapSo: q.da,
    }) : loiGiai({
      matChot: `Đề cho ${loaiIn} bên trong mà hỏi cả tam giác: đổi mỗi tam giác góc ${ngoaiGoc} ra phân số của tam giác ${ABC}, coi tam giác ${ABC} là ${mau} phần bằng nhau thì ${loaiIn} ${cf.inner} là số phần còn lại.`,
      buoc: [`Đổi các điều kiện về điểm chia thành phân số của từng cạnh.`, `Tính ba tam giác góc ra phân số của tam giác ${ABC} (mỗi góc hai bước chung đường cao).`,
        `Quy về mẫu số ${mau}: coi tam giác ${ABC} gồm ${mau} phần, ${loaiIn} ${cf.inner} là ${mau} phần trừ đi số phần ba góc.`,
        `Lấy diện tích ${loaiIn} ${cf.inner} chia cho số phần của nó rồi nhân với ${mau}.${cf.haiY ? ` Ý b: lấy diện tích tam giác ${ABC} nhân với phân số của tam giác ${goc[0].ten}.` : ''}`],
      chuY: `Biết diện tích phần ở giữa mà tìm cả tam giác thì phải chia rồi nhân (tìm một phần trước); đáp số phải lớn hơn diện tích ${loaiIn} ${cf.inner}.`,
      dong: q.dong, dapSo: q.da,
    })
    const canhIn = vien(cf.inner)
    ds.push(mk(DANG.TG, cf.mau, q.nd, q.da, lg, hinhVe({ diem: tamGiac([A, B, C], cf.ax), dung, canh: [...vien(ABC), ...canhIn], to: cf.mau === 'tg_nguoc' ? (cf.haiY ? [...goc[0].ten] : null) : [...cf.inner], deu }), cf.haiY ? 2 : 1))
  }

  // R2 — hình thang: đáy chia đều, hình thang ở giữa = hình lớn trừ hai hình thang hai bên (3)
  const CF2 = [
    { ten: ['A', 'B', 'C', 'D'], tren: ['E', 'F'], duoi: ['H', 'G'], kieu: 'ba', cho: 'lon', u: 'cm', r: 0.55 },
    { ten: ['M', 'N', 'P', 'Q'], tren: ['E', 'F'], duoi: ['H', 'G'], kieu: 'tu', cho: 'giua', u: 'dm', r: 0.6 },
    { ten: ['A', 'B', 'C', 'D'], tren: ['M', 'N'], duoi: ['Q', 'P'], kieu: 'ba', cho: 'lon', u: 'm', r: 0.5, vuon: true },
  ]
  for (const cf of CF2) {
    const [A, B, C, D] = cf.ten, [E, F] = cf.tren, [H, G] = cf.duoi, u = cf.u, th = A + B + C + D
    const cTren = chia2(A, B, E, F, cf.kieu), cDuoi = chia2(D, C, H, G, cf.kieu)
    const fBen = cf.kieu === 'ba' ? Q(1, 3) : Q(1, 4), fGiua = tr(Q(1), nh(Q(2), fBen))
    const trai = A + E + H + D, phai = F + B + C + G, giua = E + F + G + H
    const benCau = (tenT, X, Y) => `Hình thang ${tenT} và hình thang ${th} có cùng chiều cao; vì $${X}=${hs(fBen)}${A}${B}$ và $${Y}=${hs(fBen)}${D}${C}$ nên $${X}+${Y}=${hs(fBen)}(${A}${B}+${D}${C})$, suy ra $${S(tenT)}=${hs(fBen)}${S(th)}$.`
    const q = thuSo(cf.cho === 'lon' ? SO_S.filter((x) => Number.isInteger(x) && x >= 20).map((x) => x * Number(fBen.d)) : SO_S.filter((x) => x >= 20), (s) => {
      let nd, dong, kq
      const mo = cf.vuon ? `Một thửa ruộng hình thang ${th} có hai đáy ${A}${B} và ${D}${C}` : `Cho hình thang ${th} có hai đáy ${A}${B} và ${D}${C}`
      const dk = `${cTren.cau.replace(/^trên/, 'Trên')}; ${cDuoi.cau} (như hình vẽ).`
      const lines = [cTren.giai, cDuoi.giai, benCau(trai, A + E, D + H), `Tương tự, $${S(phai)}=${hs(fBen)}${S(th)}$.`]
      if (cf.cho === 'lon') {
        const b = nh(s, fBen); kq = tr(s, nh(Q(2), b))
        nd = cf.vuon ? `${mo}, diện tích thửa ruộng là ${dt(s, u)}. ${dk} Người ta trồng lúa nếp trên phần ruộng hình thang ${giua}. Tính diện tích hình thang ${giua}.`
          : `${mo}, diện tích hình thang ${th} là ${dt(s, u)}. ${dk} Tính diện tích hình thang ${giua}.`
        dong = [...lines, `Diện tích hình thang ${trai} là: ${kS(nhanTi(s, fBen), b, u)}`, `Diện tích hình thang ${phai} là: ${kS(nhanTi(s, fBen), b, u)}`, `Diện tích hình thang ${giua} là: ${kS(`${so(s)}-${so(b)}-${so(b)}`, kq, u)}`]
      } else {
        kq = ch(s, fGiua)
        nd = `${mo}. ${dk} Biết diện tích hình thang ${giua} là ${dt(s, u)}. Tính diện tích hình thang ${th}.`
        const m = Number(fBen.d)
        dong = [...lines, `Coi diện tích hình thang ${th} gồm ${m} phần bằng nhau thì diện tích mỗi hình thang ${trai}, ${phai} là 1 phần.`,
          `Diện tích hình thang ${giua} ứng với số phần là: ${kP(`${m}-1-1`, Q(m - 2))}`, `Diện tích hình thang ${th} là: ${kS(`${so(s)}:${m - 2}\\times ${m}`, kq, u)}`]
      }
      return { nd, dong, kq }
    })
    const lg = loiGiai({
      matChot: `Hai đáy được chia theo cùng một cách nên hình thang ${trai} và ${phai} ở hai bên có cùng chiều cao với hình thang ${th}, còn tổng hai đáy của mỗi hình bằng $${tx(fBen)}$ tổng hai đáy của ${th}. Hình thang ${giua} là phần còn lại sau khi bỏ hai hình thang hai bên.`,
      buoc: [`Đổi điều kiện chia đáy thành phân số: ${A}${E} so với ${A}${B}, ${D}${H} so với ${D}${C} (và tương tự ở bên phải).`,
        `Hai hình thang cùng chiều cao thì diện tích gấp nhau đúng bằng số lần tổng hai đáy gấp nhau: suy ra mỗi hình thang hai bên bằng $${tx(fBen)}$ hình thang ${th}.`,
        cf.cho === 'lon' ? `Tính diện tích hai hình thang hai bên.` : `Coi hình thang ${th} là ${fBen.d} phần, tìm số phần của hình thang ${giua}.`,
        cf.cho === 'lon' ? `Lấy diện tích hình thang ${th} trừ đi hai hình thang hai bên.` : `Từ diện tích hình thang ${giua} tìm giá trị một phần rồi tính hình thang ${th}.`],
      chuY: `Chỉ khi CẢ HAI đáy cùng bị chia theo một phân số thì tổng hai đáy mới bằng đúng phân số đó; nếu hai đáy chia khác nhau thì không làm được như vậy.`,
      dong: q.dong, dapSo: dt(q.kq, u),
    })
    const x0 = r4((10 - 10 * cf.r) * 0.45)
    ds.push(mk(DANG.TG, 'thang_day_chia', q.nd, dt(q.kq, u), lg, hinhVe({
      diem: { [A]: [x0, 5.2], [B]: [r4(x0 + 10 * cf.r), 5.2], [C]: [10, 0], [D]: [0, 0] }, dung: [...cTren.dung, ...cDuoi.dung], canh: [...vien(th), [E, H], [F, G]], to: cf.cho === 'lon' ? [E, F, G, H] : null, deu: [...cTren.deu, ...cDuoi.deu],
    })))
  }

  // R3 — hình chữ nhật trừ các tam giác góc có điểm chia theo phân số (4)
  const CF3 = [
    { kich: [60, 30], E: [1, 1, 'trung'], F: [2, 1, 'phanCa'], inner: 'AECF', u: 'm' },
    { kich: null, E: [2, 1, 'gap'], F: [1, 1, 'trung'], inner: 'AECF', u: 'cm' },
    { kich: null, E: [1, 2, 'gapNguoc'], F: [1, 1, 'trung'], inner: 'AEF', u: 'cm' },
    { kich: [48, 30], E: [2, 1, 'gap'], F: [1, 2, 'phanCa'], inner: 'AEF', u: 'm', vuon: true },
  ]
  for (const cf of CF3) {
    const u = cf.u, [A, B, C, D, E, F] = ['A', 'B', 'C', 'D', 'E', 'F']
    const cE = chia(B, C, E, cf.E[0], cf.E[1], cf.E[2]), cF = chia(C, D, F, cf.F[0], cf.F[1], cf.F[2])
    const rBE = cE.ti(B + E, B + C), rDF = cF.ti(D + F, D + C), rEC = cE.ti(E + C, B + C), rCF = cF.ti(C + F, C + D)
    const q = cf.kich ? (() => {
      // có số đo: tính thẳng độ dài các đoạn rồi dùng diện tích tam giác vuông (kiểu ME 11.3)
      const [w, h] = cf.kich.map((x) => Q(x)), Sh = nh(w, h)
      const BE = nh(h, rBE), EC = tr(h, BE), DF = nh(w, rDF), CF = tr(w, DF)
      const ABE = ch(nh(w, BE), Q(2)), ADF = ch(nh(h, DF), Q(2)), ECF = ch(nh(EC, CF), Q(2))
      const dong = [cE.giai, cF.giai, `Cạnh ${B}${C} dài bằng cạnh ${A}${D}, cạnh ${D}${C} dài bằng cạnh ${A}${B}.`,
        `Độ dài đoạn ${B}${E} là: ${kD(nhanTi(h, rBE), BE, u)}`, `Độ dài đoạn ${D}${F} là: ${kD(nhanTi(w, rDF), DF, u)}`]
      if (cf.inner === 'AEF') dong.push(`Độ dài đoạn ${E}${C} là: ${kD(`${so(h)}-${so(BE)}`, EC, u)}`, `Độ dài đoạn ${C}${F} là: ${kD(`${so(w)}-${so(DF)}`, CF, u)}`)
      dong.push(`Diện tích hình chữ nhật ${A}${B}${C}${D} là: ${kS(`${so(w)}\\times ${so(h)}`, Sh, u)}`,
        `Diện tích tam giác ${A}${B}${E} là: ${kS(`${so(w)}\\times ${so(BE)}:2`, ABE, u)}`,
        `Diện tích tam giác ${A}${D}${F} là: ${kS(`${so(h)}\\times ${so(DF)}:2`, ADF, u)}`)
      let kq
      if (cf.inner === 'AECF') { kq = tr(Sh, cg(ABE, ADF)); dong.push(`Diện tích tứ giác ${A}${E}${C}${F} là: ${kS(`${so(Sh)}-${so(ABE)}-${so(ADF)}`, kq, u)}`) }
      else {
        kq = tr(Sh, tong(ABE, ADF, ECF))
        dong.push(`Diện tích tam giác ${E}${C}${F} là: ${kS(`${so(EC)}\\times ${so(CF)}:2`, ECF, u)}`, `Diện tích tam giác ${A}${E}${F} là: ${kS(`${so(Sh)}-${so(ABE)}-${so(ADF)}-${so(ECF)}`, kq, u)}`)
      }
      return { Sh, dong, kq }
    })() : thuSo(SO_S.filter((x) => Number.isInteger(x) && x >= 6 && x <= 60).map((x) => x * 12), (s0) => {
      const Sh = s0, nua = ch(Sh, Q(2))
      const ABE = nh(nua, rBE), ADF = nh(nua, rDF), ECD = nh(nua, rEC), ECF = nh(ECD, rCF)
      const dong = [cE.giai, cF.giai]
      dong.push(`Mỗi đường chéo chia hình chữ nhật thành hai tam giác bằng nhau nên $${S(A + B + C)}=${S(A + D + C)}=${S(B + C + D)}=\\dfrac{1}{2}\\times ${S(A + B + C + D)}$.`,
        `Diện tích tam giác ${A}${B}${C} là: ${kS(`${so(Sh)}:2`, nua, u)}`,
        `Tam giác ${A}${B}${E} và tam giác ${A}${B}${C} có chung đường cao hạ từ ${A} xuống ${B}${C}, suy ra $\\dfrac{${S(A + B + E)}}{${S(A + B + C)}}=\\dfrac{${B}${E}}{${B}${C}}=${tx(rBE)}$`,
        `Diện tích tam giác ${A}${B}${E} là: ${kS(nhanTi(nua, rBE), ABE, u)}`,
        `Tam giác ${A}${D}${F} và tam giác ${A}${D}${C} có chung đường cao hạ từ ${A} xuống ${D}${C}, suy ra $\\dfrac{${S(A + D + F)}}{${S(A + D + C)}}=\\dfrac{${D}${F}}{${D}${C}}=${tx(rDF)}$`,
        `Diện tích tam giác ${A}${D}${F} là: ${kS(nhanTi(nua, rDF), ADF, u)}`)
      let kq
      if (cf.inner === 'AECF') { kq = tr(Sh, cg(ABE, ADF)); dong.push(`Diện tích tứ giác ${A}${E}${C}${F} là: ${kS(`${so(Sh)}-${so(ABE)}-${so(ADF)}`, kq, u)}`) }
      else {
        kq = tr(Sh, tong(ABE, ADF, ECF))
        dong.push(`Nối ${E} với ${D}. Tam giác ${E}${C}${D} và tam giác ${B}${C}${D} có chung đường cao hạ từ ${D} xuống ${B}${C}, tam giác ${E}${C}${F} và tam giác ${E}${C}${D} có chung đường cao hạ từ ${E} xuống ${C}${D}, nên $${S(E + C + F)}=${hs(rCF)}${S(E + C + D)}=${hs(rCF)}${hs(rEC)}${S(B + C + D)}$.`,
          `Diện tích tam giác ${E}${C}${D} là: ${kS(nhanTi(nua, rEC), ECD, u)}`, `Diện tích tam giác ${E}${C}${F} là: ${kS(nhanTi(ECD, rCF), ECF, u)}`,
          `Diện tích tam giác ${A}${E}${F} là: ${kS(`${so(Sh)}-${so(ABE)}-${so(ADF)}-${so(ECF)}`, kq, u)}`)
      }
      if (cf.inner === 'AEF') so(ECF)
      return { Sh, dong, kq }
    })
    const loaiIn = cf.inner.length === 3 ? 'tam giác' : 'tứ giác'
    const dk = `${cE.cau}, ${cF.cau}`
    const nd = cf.vuon ? `Một mảnh đất hình chữ nhật ${A}${B}${C}${D} có $${A}${B}=${cf.kich[0]}$ ${u}, $${A}${D}=${cf.kich[1]}$ ${u}; ${dk} (như hình vẽ). Người ta làm sân chơi trên phần đất hình tam giác ${A}${E}${F}. Tính diện tích tam giác ${A}${E}${F}.`
      : cf.kich ? `Cho hình chữ nhật ${A}${B}${C}${D} có $${A}${B}=${cf.kich[0]}$ ${u}, $${A}${D}=${cf.kich[1]}$ ${u}; ${dk} (như hình vẽ). Tính diện tích ${loaiIn} ${cf.inner}.`
        : `Cho hình chữ nhật ${A}${B}${C}${D} có diện tích ${dt(q.Sh, u)}; ${dk} (như hình vẽ). Tính diện tích ${loaiIn} ${cf.inner}.`
    const goc = cf.inner === 'AECF' ? `hai tam giác góc ${A}${B}${E} và ${A}${D}${F}` : `ba tam giác góc ${A}${B}${E}, ${E}${C}${F} và ${A}${D}${F}`
    const lg = cf.kich ? loiGiai({
      matChot: `${cap(loaiIn)} ${cf.inner} là phần còn lại của hình chữ nhật sau khi bỏ ${goc}. Các tam giác góc đều vuông (tại góc của hình chữ nhật) nên tính được ngay khi biết hai cạnh góc vuông.`,
      buoc: [`Đổi điều kiện về điểm ${E} và ${F} thành số phần trên cạnh ${B}${C} và cạnh ${D}${C}; ${B}${C} dài bằng ${A}${D}, ${D}${C} dài bằng ${A}${B}.`,
        `Tính các đoạn ${B}${E}, ${D}${F}${cf.inner === 'AEF' ? `, rồi ${E}${C}, ${C}${F} bằng phép trừ` : ''}.`,
        `Tính diện tích hình chữ nhật và diện tích các tam giác vuông ${cf.inner === 'AEF' ? `${A}${B}${E}, ${A}${D}${F}, ${E}${C}${F}` : `${A}${B}${E}, ${A}${D}${F}`} (hai cạnh góc vuông nhân với nhau rồi chia 2).`,
        `Lấy diện tích hình chữ nhật trừ đi các tam giác góc.`],
      chuY: `Tam giác ${A}${B}${E} vuông tại ${B} có hai cạnh góc vuông là ${A}${B} và ${B}${E}; tam giác ${A}${D}${F} vuông tại ${D} có hai cạnh góc vuông là ${A}${D} và ${D}${F} — đừng ghép nhầm cạnh.`,
      dong: q.dong, dapSo: dt(q.kq, u),
    }) : loiGiai({
      matChot: `${cap(loaiIn)} ${cf.inner} là phần còn lại của hình chữ nhật sau khi bỏ ${goc}. Đường chéo chia hình chữ nhật thành hai nửa bằng nhau; mỗi tam giác góc so với một nửa đó bằng tỉ số đáy (chung đường cao).`,
      buoc: [`Đổi điều kiện về điểm ${E} và ${F} thành phân số của cạnh ${B}${C} và cạnh ${C}${D}.`,
        `${cf.kich ? 'Tính diện tích hình chữ nhật rồi ' : ''}lấy một nửa: đó là diện tích tam giác ${A}${B}${C} (và cũng là của ${A}${D}${C}, ${B}${C}${D}).`,
        `Tam giác ${A}${B}${E} chung đường cao hạ từ ${A} với tam giác ${A}${B}${C}; tam giác ${A}${D}${F} chung đường cao hạ từ ${A} với tam giác ${A}${D}${C}: tính hai tam giác góc này.`,
        ...(cf.inner === 'AEF' ? [`Tam giác ${E}${C}${F}: nối ${E} với ${D}, đi qua tam giác ${E}${C}${D} (hai bước chung đường cao).`] : []),
        `Lấy diện tích hình chữ nhật trừ đi các tam giác góc.`],
      chuY: `Đáy ${D}${F} của tam giác ${A}${D}${F} là phần của cạnh ${D}${C} tính từ ${D}; đề cho theo ${cf.F[2] === 'trung' ? 'trung điểm' : `đoạn ${cF.cau.match(/\$(\w\w)=/)?.[1] ?? C + F}`} nên phải đổi ra đúng đoạn ${D}${F} trước khi dùng.`,
      dong: q.dong, dapSo: dt(q.kq, u),
    })
    const [w, h] = cf.kich ?? [10, 6]
    const nhan = cf.kich ? [{ doan: [A, B], chu: `${w} ${u}` }, { doan: [A, D], chu: `${h} ${u}` }] : []
    ds.push(mk(DANG.TG, 'hcn_tru_goc', nd, dt(q.kq, u), lg, hinhVe({
      diem: chuNhat([A, B, C, D], w, h), dung: [cE.dung, cF.dung], canh: [...vien(A + B + C + D), ...vien(cf.inner)], to: [...cf.inner], nhan, deu: [...cE.deu, ...cF.deu],
    })))
  }
  return ds
}
const cap = (s) => s[0].toUpperCase() + s.slice(1)

// ============================================================================
const nhom = [['28', sinhMG()], ['29', sinhSD()], ['30', sinhCN()], ['57', sinhTG()]]
const lo = []
for (const [ma, ds] of nhom) {
  if (ds.length !== 15) throw new Error(`dạng ${ma}: ${ds.length} câu (phải 15)`)
  ds.forEach((c, i) => lo.push({ id: `C${ma}-${String(i + 1).padStart(2, '0')}`, ...c }))
}
if (new Set(lo.map((c) => c.noi_dung)).size !== lo.length) throw new Error('có đề trùng nhau')
const ra = process.argv[process.argv.indexOf('--ra') + 1]
if (process.argv.includes('--ra') && ra) { mkdirSync(dirname(ra), { recursive: true }); writeFileSync(ra, JSON.stringify(lo, null, 1)); console.log(`✔ ${lo.length} câu → ${ra}`) }
const dem = {}; for (const c of lo) dem[`${c.dang} ${c.mau}`] = (dem[`${c.dang} ${c.mau}`] || 0) + 1
console.table(dem)
