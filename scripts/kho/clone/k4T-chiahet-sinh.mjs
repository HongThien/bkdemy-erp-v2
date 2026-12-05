// ============================================================================
// k4T-chiahet-sinh.mjs — SINH câu cho 2 chuyên đề 4T: «Dấu hiệu chia hết» (NCH00512) và «Phép chia có dư» (NCH00513) — Thùy 05/12:
//   "Có, làm tiếp" (clone cho đủ 30 câu / dạng sau chuyên đề Cấu tạo số).
// Khuôn như k4T-cts-sinh.mjs: mỗi mẫu bám một câu gốc của dạng (parent) hoặc tên dạng (parent = null); máy dựng ĐỀ + ĐÁP SỐ + LỜI GIẢI 2 phần.
// Bộ kiểm độc lập: k4T-chiahet-kiem.mjs (đọc lại số từ CHỮ CỦA ĐỀ, vét cạn — không dùng công thức của bộ sinh).
//   node scripts/kho/clone/k4T-chiahet-sinh.mjs --hien-co <hien-co.json> --out <lo.json> [--du 0] [--seed 20261205]
// ============================================================================
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { taoRnd, lg, chuanDe } from './k4T-sinh.mjs'

const m$ = (x) => `$${x}$`
const X = '\\times '
const ov = (s) => `\\overline{${s}}`
const day = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i)
const cs = (n) => String(n).split('').map(Number)
const tongCs = (n) => cs(n).reduce((s, d) => s + d, 0)
const noiSo = (a, sep = ' ; ') => a.map((x) => m$(x)).join(sep)
const hoac = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} hoặc ${a.at(-1)}`)
const va = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(' ; ')} và ${a.at(-1)}`)
const CHU = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy']

export const MAU = []
const them = (m) => MAU.push(m)

// ═════════════════════════════════════════════════════════════════════════════════════════════
// LÕI: tìm chữ số theo điều kiện chia hết / chia có dư (dk = [{k, r}], k ∈ 2,5,10 (chữ số tận cùng) · 4,25 (hai chữ số tận cùng) · 3,9 (tổng các chữ số))
// mau: chuỗi chữ số + chữ (a, b, x, y, *); tối đa 2 chữ: một chữ ở hàng đơn vị (y) và một chữ ở chỗ khác (x), hoặc 1 chữ bất kì.
// ═════════════════════════════════════════════════════════════════════════════════════════════
const laChu = (c) => /[a-z*]/.test(c)
const DUOI = new Set([2, 5, 10, 4, 25])
function tachD(D) {                                     // D = f × s, f phần "đuôi", s ∈ {1,3,9}
  const s = D % 9 === 0 ? 9 : D % 3 === 0 ? 3 : 1, f = D / s
  if (![1, 2, 4, 5, 10, 25, 20, 50, 100].includes(f)) return null
  const fk = { 1: [], 2: [2], 4: [4], 5: [5], 10: [10], 25: [25], 20: [4, 5], 50: [2, 25], 100: [4, 25] }[f]
  return [...fk, ...(s > 1 ? [s] : [])]
}
const thuaSo = (ks) => ks.join(` ${X}`)
function ruleDuoi({ k, r }, t, ten) {                   // câu nói về chữ số tận cùng; t = chữ số hàng chục (đã biết) khi k ∈ {4, 25}
  if (k === 2) return r ? `chia cho $2$ dư $1$ nên chữ số tận cùng ${ten} là chữ số lẻ` : `chia hết cho $2$ nên chữ số tận cùng ${ten} là chữ số chẵn`
  if (k === 5) return r ? `chia cho $5$ dư ${m$(r)} nên chữ số tận cùng ${ten} là ${m$(r)} hoặc ${m$(r + 5)}` : `chia hết cho $5$ nên chữ số tận cùng ${ten} là $0$ hoặc $5$`
  if (k === 10) return `chia hết cho $10$ nên chữ số tận cùng ${ten} là $0$`
  if (k === 4) return `chia hết cho $4$ nên số tạo bởi hai chữ số tận cùng ${m$(ov(`${t}${ten.replace(/\$/g, '')}`))} chia hết cho $4$`
  return `chia hết cho $25$ nên hai chữ số tận cùng là $00$ ; $25$ ; $50$ hoặc $75$`
}
const datDuoi = ({ k, r }, t, y) => (k === 4 || k === 25 ? (10 * t + y) % k === r : y % k === r)
/**
 * @returns {{ sols: number[], gan: object[], dong: string[], quy: string[] } | null}
 */
export function dkChuSo(mau, dk, { yKhac0 = false } = {}) {
  const ch = mau.split(''), n = ch.length, ten = ch.filter(laChu)
  if (ten.length === 0 || ten.length > 2 || new Set(ten).size !== ten.length) return null
  const duoi = dk.filter((c) => DUOI.has(c.k)), tong = dk.filter((c) => !DUOI.has(c.k))
  if (tong.length > 1) return null
  const last = ch[n - 1], t = ch[n - 2], can2 = duoi.some((c) => c.k === 4 || c.k === 25)
  if (ten.length === 2 && !laChu(last)) return null
  if (can2 && laChu(t)) return null
  if (ten.length === 2 && ten[0] !== ch.find(laChu)) return null
  const yTen = laChu(last) ? last : null, xTen = ten.find((c) => c !== yTen) ?? null
  const minCh = (c) => (ch[0] === c ? 1 : 0), dong = [], quy = []
  const so = ov(mau), gan = []
  // ① chữ số tận cùng
  let ys = [null]
  if (duoi.length) {
    if (yTen) {
      for (const c of duoi) dong.push(`Số ${m$(so)} ${ruleDuoi(c, t, m$(yTen))}.`)
      ys = day(minCh(yTen), 9).filter((y) => duoi.every((c) => datDuoi(c, +t, y)) && !(yKhac0 && y === 0))
      if (duoi.some((c) => c.k === 4)) { const ds = day(0, 9).map((y) => 10 * +t + y), hop = ds.filter((v) => v % 4 === 0); dong.push(`Trong các số từ ${m$(10 * +t)} đến ${m$(10 * +t + 9)}, các số chia hết cho $4$ là: ${noiSo(hop)}.`) }
      if (yKhac0) dong.push(`Chữ số hàng đơn vị khác $0$.`)
      if (!ys.length) return null
      dong.push(`Do đó ${hoac(ys.map((y) => m$(`${yTen}=${y}`)))}.`)
    } else {
      const u = +last; if (!duoi.every((c) => datDuoi(c, +t, u))) return null
      dong.push(`Số ${m$(so)} có chữ số tận cùng là ${m$(u)}${can2 ? ` và hai chữ số tận cùng tạo thành số ${m$(10 * +t + u)}` : ''} nên đã thỏa mãn điều kiện ${duoi.map((c) => (c.r ? `chia cho ${m$(c.k)} dư ${m$(c.r)}` : `chia hết cho ${m$(c.k)}`)).join(' và ')}.`)
    }
  }
  // ② tổng các chữ số
  const sols = []
  for (const y of ys) {
    const giaTri = (x) => ch.map((c) => (c === yTen ? y : c === xTen ? x : +c))
    const conLai = tong.length ? xTen ?? (yTen && !duoi.length ? yTen : null) : null
    if (!tong.length) {                                     // không có điều kiện tổng: chỉ còn chữ y
      if (xTen) return null
      sols.push(+giaTri(null).join('')); gan.push({ [yTen]: y }); continue
    }
    const { k, r } = tong[0], dieu = r ? `chia cho ${m$(k)} dư ${m$(r)}` : `chia hết cho ${m$(k)}`
    const bienTen = conLai, biet = ch.filter((c) => c !== bienTen).map((c) => (c === yTen ? y : +c)), K = biet.reduce((s, d) => s + d, 0)
    const mo = y == null ? `Số ${m$(so)} có ` : `Với ${m$(`${yTen}=${y}`)}: `
    if (!bienTen) {                                         // mọi chữ đã biết ⇒ chỉ kiểm
      const ok = K % k === r
      dong.push(`${mo}tổng các chữ số là ${m$(`${biet.join('+')}=${K}`)}, ${ok ? '' : 'không '}${r ? `chia cho ${m$(k)} dư ${m$(r)}` : `chia hết cho ${m$(k)}`}${ok ? ' (nhận)' : ' (loại)'}.`)
      if (ok) { sols.push(+giaTri(null).join('')); gan.push(y == null ? {} : { [yTen]: y }) }
      continue
    }
    const lo = minCh(bienTen), dsx = day(lo, 9).filter((x) => (x + K) % k === r)
    const bieuThuc = ch.map((c) => (c === bienTen ? bienTen : c === yTen ? y : c)).join('+')
    dong.push(`${mo}tổng các chữ số là ${m$(`${bieuThuc}=${bienTen}+${K}`)}. Số ${dieu} nên ${m$(`${bienTen}+${K}`)} ${dieu}.`)
    const hop = dsx.map((x) => x + K)
    if (!hop.length) { dong.push(`Vì ${m$(bienTen)} là chữ số nên ${m$(`${bienTen}+${K}`)} nằm từ ${m$(K + lo)} đến ${m$(K + 9)}, trong đó không có số nào ${dieu} (loại).`); continue }
    dong.push(`Vì ${m$(bienTen)} là chữ số nên ${m$(`${bienTen}+${K}`)} nằm từ ${m$(K + lo)} đến ${m$(K + 9)}, trong đó ${hop.length === 1 ? 'chỉ có' : 'có các số'} ${noiSo(hop)} ${dieu} nên ${hoac(dsx.map((x) => m$(`${bienTen}=${x}`)))}.`)
    for (const x of dsx) { sols.push(+giaTri(x).join('')); gan.push({ ...(y == null ? {} : { [yTen]: y }), [bienTen]: x }) }
  }
  // quy tắc cho Phần 1
  for (const c of dk) {
    if (c.k === 2) quy.push(c.r ? 'số chia cho $2$ dư $1$ có chữ số tận cùng lẻ' : 'số chia hết cho $2$ có chữ số tận cùng chẵn')
    else if (c.k === 5) quy.push(c.r ? `số chia cho $5$ dư ${m$(c.r)} có chữ số tận cùng là ${m$(c.r)} hoặc ${m$(c.r + 5)}` : 'số chia hết cho $5$ có chữ số tận cùng là $0$ hoặc $5$')
    else if (c.k === 10) quy.push('số chia hết cho $10$ có chữ số tận cùng là $0$')
    else if (c.k === 4) quy.push('số chia hết cho $4$ khi hai chữ số tận cùng tạo thành số chia hết cho $4$')
    else if (c.k === 25) quy.push('số chia hết cho $25$ khi hai chữ số tận cùng là $00$, $25$, $50$ hoặc $75$')
    else quy.push(c.r ? `số chia cho ${m$(c.k)} có cùng số dư với tổng các chữ số của nó` : `số chia hết cho ${m$(c.k)} khi tổng các chữ số chia hết cho ${m$(c.k)}`)
  }
  return { sols, gan, dong, quy }
}
const dkChu = (dk) => {
  const het = dk.filter((c) => !c.r).map((c) => c.k), du = dk.filter((c) => c.r)
  const p = []; if (het.length === 1) p.push(`chia hết cho ${het[0]}`); else if (het.length > 1) p.push(`chia hết cho cả ${va(het)}`)
  for (const c of du) p.push(`chia cho ${c.k} dư ${c.r}`)
  return p.length > 1 ? `${p.slice(0, -1).join(', ')} và ${p.at(-1)}` : p[0]
}
const dkTuD = (D) => tachD(D)?.map((k) => ({ k, r: 0 }))
const giaiThichD = (D) => { const ks = tachD(D); return ks.length > 1 ? `Ta có ${m$(`${D}=${thuaSo(ks)}`)}, mà ${va(ks.map(m$))} không cùng chia hết cho số nào khác $1$, nên số chia hết cho ${m$(D)} khi số đó chia hết cho cả ${va(ks.map(m$))}.` : null }
// mẫu số ngẫu nhiên có chữ
function taoMau(R, { dai, chu, viTri }) {               // viTri: chỉ số các chữ trong chuỗi (theo thứ tự chu)
  const ch = day(0, dai - 1).map((i) => (i === 0 ? 1 + Math.floor(R() * 9) : Math.floor(R() * 10)))
  viTri.forEach((p, i) => { ch[p] = chu[i] })
  return ch.join('')
}
function chonTheoHoi(kq, hoi) { const s = [...kq.sols].sort((a, b) => a - b); return hoi === 'lon-nhat' ? s.at(-1) : hoi === 'be-nhat' ? s[0] : s.length === 1 ? s[0] : null }

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB01532 · Nhận biết số có tính chất chia hết (chọn MỘT số trong dãy)
// ═════════════════════════════════════════════════════════════════════════════════════════════
const DK_NB = [
  { ten: 'chia hết cho 2', dk: [[2, 1]] }, { ten: 'chia hết cho 5', dk: [[5, 1]] }, { ten: 'chia hết cho 3', dk: [[3, 1]] }, { ten: 'chia hết cho 9', dk: [[9, 1]] },
  { ten: 'chia hết cho cả 2 và 5', dk: [[2, 1], [5, 1]] }, { ten: 'chia hết cho 3 nhưng không chia hết cho 9', dk: [[3, 1], [9, 0]] },
  { ten: 'chia hết cho 2 nhưng không chia hết cho 5', dk: [[2, 1], [5, 0]] }, { ten: 'chia hết cho 5 nhưng không chia hết cho 2', dk: [[5, 1], [2, 0]] },
  { ten: 'chia hết cho cả 2 ; 5 và 9', dk: [[2, 1], [5, 1], [9, 1]] }, { ten: 'chia hết cho cả 2 ; 3 và 5', dk: [[2, 1], [3, 1], [5, 1]] },
  { ten: 'chia hết cho cả 3 và 5', dk: [[3, 1], [5, 1]] }, { ten: 'chia hết cho 9 nhưng không chia hết cho 2', dk: [[9, 1], [2, 0]] },
  { ten: 'chia hết cho cả 2 và 9', dk: [[2, 1], [9, 1]] }, { ten: 'không chia hết cho 3', dk: [[3, 0]] },
]
function xetMot(n, dk) {                                // dòng xét một số theo lần lượt các điều kiện; trả { dong, dat }
  const u = n % 10, S = tongCs(n), phan = []
  let daU = false, daS = false
  for (const [k, can] of dk) {
    const chia = n % k === 0
    let ly
    if (k === 2 || k === 5) { ly = daU ? `${m$(u)} ${chia ? '' : 'không '}chia hết cho ${m$(k)} nên số đó ${chia ? '' : 'không '}chia hết cho ${m$(k)}` : `chữ số tận cùng là ${m$(u)} nên ${chia ? '' : 'không '}chia hết cho ${m$(k)}`; daU = true }
    else { ly = daS ? `${m$(S)} ${chia ? '' : 'không '}chia hết cho ${m$(k)} nên số đó ${chia ? '' : 'không '}chia hết cho ${m$(k)}` : `tổng các chữ số là ${m$(`${cs(n).join('+')}=${S}`)} nên ${chia ? '' : 'không '}chia hết cho ${m$(k)}`; daS = true }
    phan.push(ly)
    if (chia !== !!can) return { dong: `Số ${m$(n)}: ${phan.join('; ')} (loại).`, dat: false }
  }
  return { dong: `Số ${m$(n)}: ${phan.join('; ')} (nhận).`, dat: true }
}
them({ dang: 'NDB01532', parent: 'T14T000000955', ten: 'chon-mot-so',
  ung_vien() {
    const R = taoRnd(1532), r = []
    for (let i = 0; i < 3000 && r.length < 400; i++) {
      const d = DK_NB[i % DK_NB.length], m = 4 + (i % 3), ds = new Set()
      while (ds.size < m) { const len = 3 + Math.floor(R() * 4); let v = Math.floor(10 ** (len - 1) + R() * 9 * 10 ** (len - 1)); if (R() < 0.45) v -= v % 5; if (R() < 0.3) v -= v % 9; if (v >= 100) ds.add(v) }
      const a = [...ds], hop = a.filter((n) => d.dk.every(([k, can]) => (n % k === 0) === !!can))
      if (hop.length === 1) r.push({ d, a })
    }
    return r
  },
  dung({ d, a }) {
    const xet = a.map((n) => xetMot(n, d.dk)), X0 = a.find((n, i) => xet[i].dat)
    const coKhong = d.dk.some(([, can]) => !can), ks = [...new Set(d.dk.map(([k]) => k))]
    return { noi_dung: `Trong các số ${a.join(' ; ')}, số ${d.ten} là:`, dap_an: m$(X0), loi_giai: lg({
      mau_chot: `Dùng dấu hiệu chia hết: ${ks.map((k) => (k === 2 ? 'số chia hết cho $2$ có chữ số tận cùng chẵn' : k === 5 ? 'số chia hết cho $5$ có chữ số tận cùng là $0$ hoặc $5$' : `số chia hết cho ${m$(k)} có tổng các chữ số chia hết cho ${m$(k)}`)).join('; ')}. Xét lần lượt từng số, số nào sai một điều kiện thì loại ngay.`,
      buoc: [`Đọc kĩ điều kiện của đề: ${d.ten}.`, 'Với mỗi số, nhìn chữ số tận cùng hoặc tính tổng các chữ số tùy theo điều kiện.', coKhong ? 'Loại số không thỏa mãn điều kiện "chia hết", rồi loại tiếp số lại chia hết cho số mà đề nói "không chia hết".' : 'Loại các số không thỏa mãn một trong các điều kiện của đề.', 'Số còn lại duy nhất là số cần chọn.'],
      chu_y: coKhong ? 'Điều kiện "nhưng không chia hết" cũng phải kiểm tra, không chỉ kiểm tra phần "chia hết".' : 'Số chia hết cho cả nhiều số thì phải thỏa mãn đồng thời mọi dấu hiệu.',
      p2: [...xet.map((x) => x.dong), `Vậy số ${d.ten} là ${m$(X0)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// Dạng dùng LÕI tìm chữ số: NDB01533 · NDB00653 · NDB03473 · NDB01536
// ═════════════════════════════════════════════════════════════════════════════════════════════
function themChuSo({ dang, parent, ten, sinhTs, de, dkFn, opt = {}, hoiFn, tieuDe }) {
  them({ dang, parent, ten,
    ung_vien() { const R = taoRnd(chuanDe(ten).length * 7919 + 13), r = []; for (let i = 0; i < 1500 && r.length < 300; i++) { const p = sinhTs(R, i); if (p) r.push(p) } return r },
    dung(p) {
      const dk = dkFn(p), kq = dkChuSo(p.mau, dk, opt); if (!kq || !kq.sols.length) return null
      const hoi = hoiFn ? hoiFn(p, kq) : kq.sols.length === 1 ? 'duy-nhat' : null; if (!hoi) return null
      const X0 = chonTheoHoi(kq, hoi); if (X0 == null) return null
      const nd = de(p, hoi), gt = p.D ? giaiThichD(p.D) : null, chuDs = [...new Set(p.mau.split('').filter(laChu))]
      const daChu = hoi === 'chu-so' ? (() => { const i = kq.sols.indexOf(X0); return chuDs.map((c) => m$(`${c}=${kq.gan[i][c]}`)).join(' ; ') })() : m$(X0)
      if (hoi === 'chu-so' && kq.sols.length !== 1) return null
      return { noi_dung: nd, dap_an: daChu, loi_giai: lg({
        mau_chot: dk.length === 1 ? `Dùng dấu hiệu: ${kq.quy[0]}. Viết điều kiện thành điều kiện về chữ số chưa biết rồi thử các giá trị từ $0$ đến $9$.`
          : `Tách điều kiện thành các dấu hiệu${dk.some((c) => c.r) ? ' chia hết và chia có dư' : ' chia hết'}: ${kq.quy.join('; ')}. Dùng điều kiện về chữ số tận cùng trước, rồi đến điều kiện về tổng các chữ số.`,
        buoc: [gt ? `Viết ${m$(p.D)} thành tích hai số không cùng chia hết cho số nào khác $1$ để tách thành hai điều kiện.` : 'Viết rõ từng điều kiện mà số cần tìm phải thỏa mãn.', ...(dk.some((c) => DUOI.has(c.k)) ? ['Dùng điều kiện về chữ số tận cùng để tìm chữ số hàng đơn vị.'] : []), 'Tính tổng các chữ số đã biết, rồi tìm chữ số còn lại theo điều kiện về tổng.', hoi === 'lon-nhat' ? 'Liệt kê các số tìm được rồi chọn số lớn nhất.' : hoi === 'be-nhat' ? 'Liệt kê các số tìm được rồi chọn số bé nhất.' : 'Viết các số tìm được và kiểm tra lại với đề bài.'],
        chu_y: `Chữ số đứng đầu một số phải khác $0$; chữ số ở các hàng khác có thể bằng $0$.`,
        p2: [...(p.goi ? [p.goi] : []), ...(gt ? [gt] : []), ...kq.dong, ...(kq.sols.length > 1 ? [`Các số thỏa mãn là: ${noiSo([...kq.sols].sort((a, b) => a - b))}.`] : []), hoi === 'lon-nhat' ? `Vậy số lớn nhất cần tìm là ${m$(X0)}.` : hoi === 'be-nhat' ? `Vậy số bé nhất cần tìm là ${m$(X0)}.` : hoi === 'chu-so' ? `Vậy ${daChu.replace(/ ; /g, ', ')}.` : `Vậy số cần tìm là ${m$(X0)}.`] }) }
    } })
}
const rnd = (R, a, b) => a + Math.floor(R() * (b - a + 1))
// NDB01533 — số có chữ a ở giữa, b ở hàng đơn vị
themChuSo({ dang: 'NDB01533', parent: 'T14T000000305', ten: 'ab-2-5-9',
  sinhTs: (R) => { const dai = rnd(R, 4, 6), p = rnd(R, 1, dai - 2); return { mau: taoMau(R, { dai, chu: ['a', 'b'], viTri: [p, dai - 1] }) } },
  dkFn: () => [{ k: 2, r: 0 }, { k: 5, r: 0 }, { k: 9, r: 0 }],
  de: (p) => `Tìm số ${m$(ov(p.mau))} thỏa mãn điều kiện đồng thời chia hết cho cả 2 ; 5 và 9.` })
themChuSo({ dang: 'NDB01533', parent: 'T14T000000305', ten: 'ab-5-9-khac0',
  sinhTs: (R) => { const dai = rnd(R, 4, 6), p = rnd(R, 1, dai - 2); return { mau: taoMau(R, { dai, chu: ['a', 'b'], viTri: [p, dai - 1] }) } },
  dkFn: () => [{ k: 5, r: 0 }, { k: 9, r: 0 }], opt: { yKhac0: true },
  de: (p) => `Tìm số ${m$(ov(p.mau))} chia hết cho cả 5 và 9, biết chữ số hàng đơn vị của số đó khác 0.` })
themChuSo({ dang: 'NDB01533', parent: 'T14T000000305', ten: 'a-dau-2-5-9',
  sinhTs: (R) => { const dai = rnd(R, 4, 5); return { mau: taoMau(R, { dai, chu: ['a', 'b'], viTri: [0, dai - 1] }) } },
  dkFn: () => [{ k: 2, r: 0 }, { k: 5, r: 0 }, { k: 9, r: 0 }],
  de: (p) => `Tìm số ${m$(ov(p.mau))} thỏa mãn điều kiện đồng thời chia hết cho cả 2 ; 5 và 9.` })
themChuSo({ dang: 'NDB01533', parent: null, ten: 'ab-2-3-5-lon-be',
  sinhTs: (R, i) => { const dai = rnd(R, 4, 5), p = rnd(R, 1, dai - 2); return { mau: taoMau(R, { dai, chu: ['a', 'b'], viTri: [p, dai - 1] }), hoi: i % 2 ? 'lon-nhat' : 'be-nhat' } },
  dkFn: () => [{ k: 2, r: 0 }, { k: 3, r: 0 }, { k: 5, r: 0 }], hoiFn: (p) => p.hoi,
  de: (p, hoi) => `Tìm số ${hoi === 'lon-nhat' ? 'lớn nhất' : 'bé nhất'} có dạng ${m$(ov(p.mau))} chia hết cho cả 2 ; 3 và 5.` })
// NDB00653 — MỘT chữ số
themChuSo({ dang: 'NDB00653', parent: 'T14T100102018', ten: 'sao-6',
  sinhTs: (R) => { const dai = rnd(R, 4, 5), mau = taoMau(R, { dai, chu: ['x'], viTri: [dai - 1] }); return { mau, D: 6, goi: `Gọi chữ số cần điền vào dấu $*$ là $x$, ta có số ${m$(ov(mau))}.` } },
  dkFn: () => dkTuD(6),
  de: (p) => `Thay chữ số thích hợp vào dấu $*$ để số ${m$(ov(p.mau.replace('x', '*')))} chia hết cho 6.` })
themChuSo({ dang: 'NDB00653', parent: 'T14T100102006', ten: 'a-giua-9',
  sinhTs: (R) => { const dai = rnd(R, 3, 5); return { mau: taoMau(R, { dai, chu: ['a'], viTri: [rnd(R, 1, dai - 1)] }) } },
  dkFn: () => [{ k: 9, r: 0 }], hoiFn: (p, kq) => (kq.sols.length === 1 ? 'chu-so' : null),
  de: (p) => `Tìm chữ số $a$ để số ${m$(ov(p.mau))} chia hết cho 9.` })
themChuSo({ dang: 'NDB00653', parent: 'T14T100102002', ten: 'a-cuoi-3-4',
  sinhTs: (R) => { const dai = rnd(R, 3, 5), m = taoMau(R, { dai, chu: ['a'], viTri: [dai - 1] }); return m[dai - 2] === '0' ? null : { mau: m, D: 12 } },
  dkFn: () => [{ k: 4, r: 0 }, { k: 3, r: 0 }], hoiFn: (p, kq) => (kq.sols.length === 1 ? 'chu-so' : null),
  de: (p) => `Tìm chữ số $a$ để số ${m$(ov(p.mau))} chia hết cho cả 3 và 4.` })
// NDB03473 — 6, 12, 15, 18, 36, 45, 225 (viết thêm trái phải · tìm x, y)
const D_3473 = [6, 12, 15, 18, 36, 45, 225, 90, 30]
themChuSo({ dang: 'NDB03473', parent: 'T14T0000002186', ten: 'viet-them-trai-phai',
  sinhTs: (R, i) => { const N = rnd(R, 100, 9999); const D = D_3473[i % D_3473.length]; if ((D % 4 === 0 || D % 25 === 0) && N % 10 === 0) return null; return { N, D, mau: `a${N}b`, goi: `Gọi số sau khi viết thêm là ${m$(ov(`a${N}b`))} ($a$ khác $0$).`, hoi: ['lon-nhat', 'be-nhat'][Math.floor(i / D_3473.length) % 2] } },
  dkFn: (p) => dkTuD(p.D), hoiFn: (p, kq) => (kq.sols.length === 1 ? 'duy-nhat' : p.hoi),
  de: (p, hoi) => `Viết thêm vào bên trái và bên phải số ${p.N} mỗi bên một chữ số để được ${hoi === 'duy-nhat' ? 'số' : `số ${hoi === 'lon-nhat' ? 'lớn nhất' : 'bé nhất'}`} chia hết cho ${p.D}. Tìm số sau khi viết thêm.` })
themChuSo({ dang: 'NDB03473', parent: 'T14T0000002187', ten: 'xy-chia-D',
  sinhTs: (R, i) => { const dai = rnd(R, 4, 6), D = D_3473[i % 7], m = taoMau(R, { dai, chu: ['x', 'y'], viTri: [rnd(R, 1, dai - 3), dai - 1] }); return m[dai - 2] === '0' && (D % 4 === 0 || D % 25 === 0) ? null : { mau: m, D, hoi: ['lon-nhat', 'be-nhat'][Math.floor(i / 7) % 2] } },
  dkFn: (p) => dkTuD(p.D), hoiFn: (p, kq) => (kq.sols.length === 1 ? 'duy-nhat' : p.hoi),
  de: (p, hoi) => (hoi === 'duy-nhat' ? `Thay các chữ $x$, $y$ bởi các chữ số thích hợp để số ${m$(ov(p.mau))} chia hết cho ${p.D}. Tìm số đó.` : `Tìm số ${hoi === 'lon-nhat' ? 'lớn nhất' : 'bé nhất'} có dạng ${m$(ov(p.mau))} chia hết cho ${p.D}.`) })
// NDB01536 — chia có dư
themChuSo({ dang: 'NDB01536', parent: 'T14T110102001', ten: 'ab-du-2-5-9',
  sinhTs: (R) => { const dai = rnd(R, 4, 5), p = rnd(R, 1, dai - 2); return { mau: taoMau(R, { dai, chu: ['a', 'b'], viTri: [p, dai - 1] }), r5: [1, 3][rnd(R, 0, 1)], r9: rnd(R, 1, 8) } },
  dkFn: (p) => [{ k: 2, r: 1 }, { k: 5, r: p.r5 }, { k: 9, r: p.r9 }],
  de: (p) => `Tìm số ${m$(ov(p.mau))} thỏa mãn điều kiện: chia cho 2 dư 1, chia cho 5 dư ${p.r5} và chia cho 9 dư ${p.r9}.` })
themChuSo({ dang: 'NDB01536', parent: 'T14T000000981', ten: 'a-du-9',
  sinhTs: (R) => { const dai = rnd(R, 4, 5); return { mau: taoMau(R, { dai, chu: ['a'], viTri: [rnd(R, 1, dai - 2)] }), r: rnd(R, 1, 8) } },
  dkFn: (p) => [{ k: 9, r: p.r }], hoiFn: (p, kq) => (kq.sols.length === 1 ? 'chu-so' : null),
  de: (p) => `Biết số ${m$(ov(p.mau))} chia cho 9 dư ${p.r}. Tìm chữ số $a$.` })
themChuSo({ dang: 'NDB01536', parent: 'T14T0000002197', ten: 'xy-6-du5',
  sinhTs: (R, i) => { const dai = rnd(R, 4, 5); return { mau: taoMau(R, { dai, chu: ['x', 'y'], viTri: [rnd(R, 1, dai - 2), dai - 1] }), r: rnd(R, 1, 4), hoi: i % 2 ? 'lon-nhat' : 'be-nhat' } },
  dkFn: (p) => [{ k: 2, r: 0 }, { k: 5, r: p.r }, { k: 3, r: 0 }], hoiFn: (p, kq) => (kq.sols.length === 1 ? 'duy-nhat' : p.hoi),
  de: (p, hoi) => `Tìm số ${hoi === 'duy-nhat' ? '' : hoi === 'lon-nhat' ? 'lớn nhất ' : 'bé nhất '}có dạng ${m$(ov(p.mau))}, biết số đó chia hết cho 6 và chia cho 5 dư ${p.r}.`.replace('số có dạng', 'số có dạng') })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03472 · Tìm chữ số để số chia hết cho 4, 8, 25, 125 (một chữ số chưa biết ở 2 hoặc 3 chữ số tận cùng)
// ═════════════════════════════════════════════════════════════════════════════════════════════
them({ dang: 'NDB03472', parent: null, ten: 'duoi-4-8-25-125', lapDapAn: true,
  ung_vien() {
    const R = taoRnd(3472), r = []
    for (let i = 0; i < 2000 && r.length < 400; i++) {
      const D = [4, 8, 25, 125][i % 4], duoi = D === 4 || D === 25 ? 2 : 3, dai = rnd(R, duoi + 1, 6), p = dai - 1 - rnd(R, 0, duoi - 1)
      const mau = taoMau(R, { dai, chu: ['a'], viTri: [p] }), sols = day(0, 9).map((a) => +mau.replace('a', a)).filter((v) => v % D === 0)
      if (sols.length >= 1 && sols.length <= 3) r.push({ mau, D, duoi })
    }
    return r
  },
  dung({ mau, D, duoi }) {
    const dau = mau.slice(0, mau.length - duoi), duoiS = mau.slice(-duoi), ds = day(0, 9).map((a) => duoiS.replace('a', a)), hop = ds.filter((t) => +t % D === 0)
    const as = hop.map((t) => +t[duoiS.indexOf('a')]), sols = as.map((a) => +mau.replace('a', a)), mot = as.length === 1
    const quy = duoi === 2 ? 'hai chữ số tận cùng' : 'ba chữ số tận cùng'
    const thua = (t) => m$(`${+t}=${D}${X}${+t / D}`)
    return { loai_cau: mot ? 'tra_loi_ngan' : 'tu_luan', noi_dung: mot ? `Tìm chữ số $a$ để số ${m$(ov(mau))} chia hết cho ${D}.` : `Tìm tất cả các chữ số $a$ để số ${m$(ov(mau))} chia hết cho ${D}.`,
      dap_an: as.map((a) => m$(`a=${a}`)).join(' ; '), loi_giai: lg({
        mau_chot: `Một số chia hết cho ${m$(D)} khi số tạo bởi ${quy} của nó chia hết cho ${m$(D)}. Chữ $a$ nằm trong ${quy} nên chỉ cần thử $a$ từ $0$ đến $9$ với số ${m$(ov(duoiS))}.`,
        buoc: [`Nhắc lại dấu hiệu: số chia hết cho ${m$(D)} khi ${quy} tạo thành số chia hết cho ${m$(D)}.`, `Viết ra các số ${m$(ov(duoiS))} ứng với $a$ từ $0$ đến $9$.`, `Chọn trong đó các số chia hết cho ${m$(D)}, ghi rõ phép nhân để kiểm tra.`, `Suy ra chữ số $a$ và viết lại số cần tìm.`],
        chu_y: duoi === 2 ? 'Chỉ cần xét hai chữ số tận cùng, các chữ số phía trước không ảnh hưởng.' : 'Chỉ cần xét ba chữ số tận cùng, vì $1000$ chia hết cho cả $8$ và $125$.',
        p2: [`Số ${m$(ov(mau))} chia hết cho ${m$(D)} khi số tạo bởi ${quy} là ${m$(ov(duoiS))} chia hết cho ${m$(D)}.`, `Với $a$ từ $0$ đến $9$, số ${m$(ov(duoiS))} lần lượt là: ${ds.map((t) => m$(t)).join(' ; ')}.`, `Trong các số đó, ${hop.length === 1 ? 'chỉ có số' : 'các số'} chia hết cho ${m$(D)} là: ${hop.map((t) => `${m$(t)} (vì ${thua(t)})`).join(' ; ')}.`, `Do đó ${hoac(as.map((a) => m$(`a=${a}`)))}.`, mot ? `Vậy $a=${as[0]}$, số cần tìm là ${m$(sols[0])}.` : `Vậy ${hoac(as.map((a) => m$(`a=${a}`)))}; các số cần tìm là ${noiSo(sols)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB00655 · Tìm chữ số * của tích các số liên tiếp, không nhân trực tiếp
// ═════════════════════════════════════════════════════════════════════════════════════════════
function lyDo9(ds) {                                    // vì sao tích chia hết cho 9
  const b9 = ds.find((x) => x % 9 === 0); if (b9) return `Trong các thừa số có ${m$(b9)} chia hết cho $9$ nên tích chia hết cho $9$.`
  const b3 = ds.filter((x) => x % 3 === 0); if (b3.length >= 2) return `Trong các thừa số có ${m$(b3[0])} và ${m$(b3[1])} đều chia hết cho $3$ nên tích chia hết cho ${m$(`3${X}3=9`)}.`
  return null
}
them({ dang: 'NDB00655', parent: 'T14T100102022', ten: 'tich-mot-sao',
  ung_vien: () => { const r = []; for (let n = 11; n <= 96; n++) for (const len of [4, 5]) r.push({ n, len }); return r },
  dung({ n, len }) {
    const ds = day(n, n + len - 1), P = ds.reduce((s, x) => s * x, 1), s = String(P), ly = lyDo9(ds); if (!ly || P > 1e10) return null
    const duoi0 = s.length - s.replace(/0+$/, '').length
    const cho = day(1, s.length - duoi0 - 1).filter((i) => s[i] !== '0' && s[i] !== '9'); if (!cho.length) return null
    const i = cho[(n * 7 + len) % cho.length], an = s.slice(0, i) + '*' + s.slice(i + 1), sao = +s[i]
    const K = tongCs(P) - sao, M = K + sao
    return { noi_dung: `Cho biết ${m$(`${ds.join(X)}=${ov(an)}`)}. Không thực hiện phép tính, hãy tìm giá trị của chữ số $*$.`, dap_an: m$(sao), loi_giai: lg({
      mau_chot: 'Tích chứa các thừa số chia hết cho $3$ (hoặc cho $9$) nên tích chia hết cho $9$. Do đó tổng các chữ số của tích phải chia hết cho $9$, từ đó tìm ra chữ số bị che.',
      buoc: ['Tìm trong các thừa số những số chia hết cho $3$ hoặc cho $9$.', 'Kết luận tích chia hết cho $9$, nên tổng các chữ số của tích chia hết cho $9$.', 'Cộng các chữ số đã biết của tích rồi viết tổng các chữ số theo chữ số bị che.', 'Dùng điều kiện chữ số từ $0$ đến $9$ để tìm giá trị duy nhất của chữ số bị che.'],
      chu_y: 'Không nhân trực tiếp; chỉ dùng dấu hiệu chia hết cho $9$.',
      p2: [`Gọi chữ số bị che là $x$, tích có dạng ${m$(ov(an.replace('*', 'x')))}.`, ly, `Do đó ${m$(ov(an.replace('*', 'x')))} chia hết cho $9$, nên tổng các chữ số ${m$(`${an.replace('*', 'x').split('').join('+')}=x+${K}`)} chia hết cho $9$.`, `Vì $x$ là chữ số nên ${m$(`x+${K}`)} nằm từ ${m$(K)} đến ${m$(K + 9)}, trong đó chỉ có ${m$(M)} chia hết cho $9$ nên ${m$(`x=${sao}`)}.`, `Vậy chữ số $*$ là ${m$(sao)}.`] }) }
  } })
them({ dang: 'NDB00655', parent: 'T14T0000002195', ten: 'tich-ba-sao',
  ung_vien: () => { const r = []; for (let n = 11; n <= 96; n++) for (const len of [4, 5]) r.push({ n, len }); return r },
  dung({ n, len }) {
    const ds = day(n, n + len - 1), P = ds.reduce((s, x) => s * x, 1), s = String(P), ly = lyDo9(ds); if (!ly || P > 1e10 || !s.endsWith('00')) return null
    const b25 = ds.find((x) => x % 25 === 0), b4 = ds.find((x) => x % 4 === 0 && x !== b25); if (!b25 || !b4) return null
    const cho = day(1, s.length - 3).filter((i) => s[i] !== '0' && s[i] !== '9'); if (!cho.length) return null
    const i = cho[(n * 3 + len) % cho.length], an = s.slice(0, i) + '*' + s.slice(i + 1, -2) + '**', sao = +s[i]
    const K = tongCs(P) - sao, M = K + sao
    return { noi_dung: `Biết tích ${m$(ds.join(X))} có kết quả là số có dạng ${m$(ov(an))}. Hãy tìm giá trị của các chữ số $*$ (theo thứ tự từ trái sang phải) mà không nhân trực tiếp.`, dap_an: `${m$(sao)} ; $0$ ; $0$`, loi_giai: lg({
      mau_chot: `Tích có thừa số ${m$(b25)} chia hết cho $25$ và thừa số ${m$(b4)} chia hết cho $4$ nên tích chia hết cho $100$: hai chữ số tận cùng là $0$. Tích lại chia hết cho $9$ nên tổng các chữ số chia hết cho $9$, từ đó tìm chữ số còn lại.`,
      buoc: ['Tìm thừa số chia hết cho $25$ và thừa số chia hết cho $4$ để suy ra hai chữ số tận cùng.', 'Tìm thừa số chia hết cho $3$ hoặc $9$ để suy ra tích chia hết cho $9$.', 'Cộng các chữ số đã biết của tích rồi viết tổng các chữ số theo chữ số còn bị che.', 'Dùng điều kiện chữ số từ $0$ đến $9$ để tìm chữ số còn lại.'],
      chu_y: 'Tìm hai chữ số tận cùng trước, vì tổng các chữ số cần biết đủ các chữ số khác.',
      p2: [`Trong các thừa số có ${m$(b25)} chia hết cho $25$ và ${m$(b4)} chia hết cho $4$ nên tích chia hết cho ${m$(`25${X}4=100`)}. Do đó hai chữ số tận cùng của tích đều là $0$.`, `Gọi chữ số $*$ còn lại là $x$, tích có dạng ${m$(ov(an.slice(0, -2).replace('*', 'x') + '00'))}.`, ly, `Do đó tổng các chữ số ${m$(`${(an.slice(0, -2).replace('*', 'x') + '00').split('').join('+')}=x+${K}`)} chia hết cho $9$.`, `Vì $x$ là chữ số nên ${m$(`x+${K}`)} nằm từ ${m$(K)} đến ${m$(K + 9)}, trong đó chỉ có ${m$(M)} chia hết cho $9$ nên chữ số đó là ${m$(sao)}.`, `Vậy các chữ số $*$ theo thứ tự từ trái sang phải là: ${m$(sao)} ; $0$ ; $0$.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB01534 · NDB00656 — lập số từ các chữ số cho trước
// ═════════════════════════════════════════════════════════════════════════════════════════════
function hoanVi(a) { if (a.length <= 1) return [a]; const r = []; a.forEach((x, i) => { for (const p of hoanVi([...a.slice(0, i), ...a.slice(i + 1)])) r.push([x, ...p]) }); return r }
function toHop(a, k) { const r = []; const di = (i, cur) => { if (cur.length === k) { r.push([...cur]); return } for (let j = i; j < a.length; j++) { cur.push(a[j]); di(j + 1, cur); cur.pop() } }; di(0, []); return r }
const D_LAP = [2, 3, 5, 9, 6, 10, 15, 18, 45]
const chiaD = (v, D) => v % D === 0
function lapBa(bon, D) {                                // nhóm theo bộ 3 chữ số; trả { nhom: [{bo, so[]}], tat: [] }
  const ks = tachD(D), s = ks.find((k) => k === 3 || k === 9), nhom = []
  for (const bo of toHop(bon, 3)) {
    if (s && tongCs(+bo.join('')) % s) continue
    const so = hoanVi(bo).filter((p) => p[0] !== 0).map((p) => +p.join('')).filter((v) => chiaD(v, D)).sort((a, b) => a - b)
    nhom.push({ bo, so })
  }
  return { nhom, tat: nhom.flatMap((g) => g.so).sort((a, b) => a - b), s }
}
function chotLap(D) {
  const ks = tachD(D), s = ks.find((k) => k === 3 || k === 9), duoi = ks.filter((k) => k !== 3 && k !== 9)
  if (s && duoi.length) return `Tách điều kiện chia hết cho ${m$(D)} thành điều kiện về tổng các chữ số (chia hết cho ${m$(s)}) và điều kiện về chữ số tận cùng (chia hết cho ${va(duoi.map(m$))}).`
  if (s) return `Số chia hết cho ${m$(s)} khi tổng các chữ số chia hết cho ${m$(s)}, nên chỉ cần chọn bộ ba chữ số có tổng chia hết cho ${m$(s)}.`
  return `Số chia hết cho ${va(duoi.map(m$))} chỉ phụ thuộc vào chữ số tận cùng, nên chỉ cần xếp chữ số tận cùng hợp lệ.`
}
function dongLapBa(bon, D) {
  const { nhom, tat, s } = lapBa(bon, D), ks = tachD(D), gt = giaiThichD(D), dong = []
  if (gt) dong.push(gt)
  if (s) {
    dong.push(`Số chia hết cho ${m$(s)} thì tổng các chữ số chia hết cho ${m$(s)}. Các bộ ba chữ số có tổng chia hết cho ${m$(s)} là: ${nhom.map((g) => `${g.bo.join('; ')} (tổng ${m$(`${g.bo.join('+')}=${g.bo.reduce((a, b) => a + b, 0)}`)})`).join(' và ')}.`)
  }
  const duoi = ks.filter((k) => k !== 3 && k !== 9)
  if (duoi.length) dong.push(`Số chia hết cho ${va(duoi.map(m$))} thì ${duoi.includes(10) || (duoi.includes(2) && duoi.includes(5)) ? 'chữ số tận cùng là $0$' : duoi.includes(2) ? 'chữ số tận cùng là chữ số chẵn' : 'chữ số tận cùng là $0$ hoặc $5$'}.`)
  for (const g of nhom) dong.push(g.so.length ? `Từ các chữ số ${g.bo.join('; ')} lập được ${m$(g.so.length)} số thỏa mãn là: ${noiSo(g.so)}.` : `Từ các chữ số ${g.bo.join('; ')} không lập được số nào thỏa mãn.`)
  return { dong, tat }
}
them({ dang: 'NDB01534', parent: 'T14T0000002190', ten: 'dem-ba-chu-so',
  ung_vien() { const R = taoRnd(1534), r = []; for (let i = 0; i < 3000 && r.length < 500; i++) { const bon = new Set(); if (R() < 0.6) bon.add(0); while (bon.size < 4) bon.add(rnd(R, 0, 9)); const D = D_LAP[i % D_LAP.length]; r.push({ bon: [...bon].sort((a, b) => a - b), D }) } return r },
  dung({ bon, D }) {
    const { dong, tat } = dongLapBa(bon, D); if (tat.length < 2 || tat.length > 12) return null
    return { noi_dung: `Cho bốn chữ số ${bon.join('; ')}. Hỏi có bao nhiêu số có ba chữ số khác nhau được viết từ bốn chữ số đã cho mà mỗi số đều chia hết cho ${D}?`, dap_an: `${m$(tat.length)} số`, loi_giai: lg({
      mau_chot: `${chotLap(D)} Chọn bộ ba chữ số trước, rồi xếp chữ số tận cùng hợp lệ, nhớ chữ số $0$ không đứng đầu.`,
      buoc: ['Viết rõ các điều kiện mà mỗi số phải thỏa mãn.', 'Chọn các bộ ba chữ số khác nhau thỏa mãn điều kiện về tổng các chữ số (nếu có).', 'Với mỗi bộ, viết tất cả các số có chữ số tận cùng hợp lệ và chữ số đầu khác $0$.', 'Đếm tất cả các số vừa viết được.'],
      chu_y: 'Chữ số $0$ không được đứng ở hàng trăm; các chữ số trong một số phải khác nhau.',
      p2: [...dong, `Vậy có tất cả ${m$(tat.length)} số thỏa mãn.`] }) }
  } })
them({ dang: 'NDB01534', parent: 'T14T000000956', ten: 'lon-be-bon-chu-so',
  ung_vien() { const R = taoRnd(15341), r = []; for (let i = 0; i < 3000 && r.length < 400; i++) { const bon = new Set(); if (R() < 0.6) bon.add(0); while (bon.size < 4) bon.add(rnd(R, 0, 9)); r.push({ bon: [...bon].sort((a, b) => a - b), D: D_LAP[i % D_LAP.length], hoi: i % 2 ? 'lon-nhat' : 'be-nhat' }) } return r },
  dung({ bon, D, hoi }) {
    const ks = tachD(D), s = ks.find((k) => k === 3 || k === 9), S = bon.reduce((a, b) => a + b, 0)
    if (s && S % s) return null
    const lon = hoi === 'lon-nhat', duoi = ks.filter((k) => k !== 3 && k !== 9)
    const hopDuoi = (u) => duoi.every((k) => u % k === 0)
    const us = bon.filter(hopDuoi); if (!us.length) return null
    const dung = (u) => { const con = bon.filter((d) => d !== u).sort((a, b) => (lon ? b - a : a - b)); if (!lon && con[0] === 0) { const i = con.findIndex((d) => d); [con[0], con[i]] = [con[i], con[0]] } return con[0] === 0 ? null : +[...con, u].join('') }
    const ung = us.map((u) => ({ u, v: dung(u) })).filter((x) => x.v), tat = hoanVi(bon).filter((p) => p[0]).map((p) => +p.join('')).filter((v) => v % D === 0)
    if (!ung.length || !tat.length) return null
    const X0 = lon ? Math.max(...ung.map((x) => x.v)) : Math.min(...ung.map((x) => x.v)); if (X0 !== (lon ? Math.max(...tat) : Math.min(...tat))) return null
    const gt = giaiThichD(D)
    return { noi_dung: `Từ bốn chữ số ${bon.join(' ; ')}, hãy viết số ${lon ? 'lớn nhất' : 'bé nhất'} có bốn chữ số khác nhau chia hết cho ${D}.`, dap_an: m$(X0), loi_giai: lg({
      mau_chot: `Số có bốn chữ số khác nhau dùng đủ cả bốn chữ số đã cho${s ? `, nên tổng các chữ số luôn là ${m$(S)}` : ''}. Điều kiện về chữ số tận cùng cho biết hàng đơn vị được dùng những chữ số nào; với mỗi cách chọn, xếp các chữ số còn lại theo thứ tự ${lon ? 'giảm dần' : 'tăng dần'} để được số ${lon ? 'lớn nhất' : 'bé nhất'}.`,
      buoc: [s ? `Kiểm tra tổng bốn chữ số có chia hết cho ${m$(s)} hay không.` : 'Xác định điều kiện về chữ số tận cùng của số cần tìm.', 'Liệt kê các chữ số có thể đứng ở hàng đơn vị.', `Với mỗi chữ số hàng đơn vị, xếp ba chữ số còn lại theo thứ tự ${lon ? 'giảm dần' : 'tăng dần'} (chữ số $0$ không đứng đầu).`, `So sánh các số vừa lập để chọn số ${lon ? 'lớn nhất' : 'bé nhất'}.`],
      chu_y: 'Chữ số $0$ không được đứng ở hàng nghìn.',
      p2: [...(gt ? [gt] : []), ...(s ? [`Tổng bốn chữ số là ${m$(`${bon.join('+')}=${S}`)}, chia hết cho ${m$(s)}, nên mọi số lập được đều chia hết cho ${m$(s)}.`] : []), ...(duoi.length ? [`Số chia hết cho ${va(duoi.map(m$))} nên chữ số hàng đơn vị có thể là: ${noiSo(us)}.`] : [`Mọi số lập được đều thỏa mãn, nên chữ số hàng đơn vị có thể là bất kì chữ số nào.`]), ...ung.map((x) => `Nếu chữ số hàng đơn vị là ${m$(x.u)} thì số ${lon ? 'lớn nhất' : 'bé nhất'} lập được là ${m$(x.v)}.`), ...(ung.length > 1 ? [`So sánh các số trên, số ${lon ? 'lớn nhất' : 'bé nhất'} là ${m$(X0)}.`] : []), `Vậy số cần tìm là ${m$(X0)}.`] }) }
  } })
them({ dang: 'NDB00656', parent: 'T14T100103001', ten: 'viet-tat-ca',
  ung_vien() { const R = taoRnd(656), r = []; for (let i = 0; i < 3000 && r.length < 500; i++) { const bon = new Set([0]); while (bon.size < 4) bon.add(rnd(R, 1, 9)); r.push({ bon: [...bon].sort((a, b) => a - b), D: [2, 3, 5, 9, 15, 45, 18, 6][i % 8] }) } return r },
  dung({ bon, D }) {
    const { dong, tat } = dongLapBa(bon, D); if (tat.length < 2 || tat.length > 10) return null
    return { loai_cau: 'tu_luan', noi_dung: `Từ bốn chữ số ${bon.map(m$).join(' ; ')}, hãy viết tất cả các số có ba chữ số khác nhau chia hết cho ${m$(D)}.`, dap_an: noiSo(tat), loi_giai: lg({
      mau_chot: `${chotLap(D)} Chọn bộ ba chữ số trước rồi mới xếp thứ tự, như vậy không bỏ sót và không viết thừa.`,
      buoc: ['Viết rõ các điều kiện mà mỗi số phải thỏa mãn.', 'Chọn các bộ ba chữ số khác nhau thỏa mãn điều kiện về tổng các chữ số (nếu có).', 'Với mỗi bộ, viết các số có chữ số tận cùng hợp lệ và chữ số đầu khác $0$.', 'Gộp lại và viết tất cả các số tìm được.'],
      chu_y: 'Chữ số $0$ không được đứng ở hàng trăm.',
      p2: [...dong, `Vậy các số cần tìm là: ${noiSo(tat)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03474 · Không làm phép chia, nhận biết số 11…1, 33…3 (và số lặp một cụm chữ số) chia hết cho 2, 3, 5, 9
// ═════════════════════════════════════════════════════════════════════════════════════════════
them({ dang: 'NDB03474', parent: 'T14T0000002202', ten: 'so-lap',
  ung_vien() {
    const r = []
    for (const n of [2001, 2004, 2005, 2010, 2016, 2019, 2022, 2024, 2025, 2026, 1998, 2007, 2013]) for (let d = 1; d <= 9; d++) r.push({ cum: String(d), n })
    for (const cum of ['12', '25', '30', '45', '18', '27', '50', '72', '2025', '105', '201']) for (const n of [100, 2001, 2005, 2010, 2024, 2025, 999]) r.push({ cum, n })
    return r
  },
  dung({ cum, n }) {
    const s1 = cum.length === 1, d = cum.at(-1), u = +d, tCum = tongCs(+cum), S = tCum * n, ket = []
    const viet = s1 ? `${m$(`${cum.repeat(3)}\\ldots ${cum.repeat(3)}`)} (có ${n} chữ số ${cum})` : `${m$(`${cum}${cum}\\ldots ${cum}`)} (gồm ${n} cụm chữ số ${cum} viết liền nhau)`
    const chia = { 2: u % 2 === 0, 5: u % 5 === 0, 3: S % 3 === 0, 9: S % 9 === 0 }, co = [2, 3, 5, 9].filter((k) => chia[k]), khong = [2, 3, 5, 9].filter((k) => !chia[k])
    const dap = [co.length ? `Chia hết cho ${co.map(m$).join(' ; ')}` : '', khong.length ? `${co.length ? 'không' : 'Không'} chia hết cho ${khong.map(m$).join(' ; ')}` : ''].filter(Boolean).join(' ; ')
    const sS = String(S), dongS = S >= 10 ? `Tổng các chữ số của ${m$(S)} là ${m$(`${sS.split('').join('+')}=${tongCs(S)}`)}` : ''
    return { loai_cau: 'tu_luan', noi_dung: `Không làm phép chia, hãy xác định số dưới đây chia hết cho những số nào trong các số 2, 3, 5, 9?\n${viet}`, dap_an: dap, loi_giai: lg({
      mau_chot: 'Không cần viết số ra: chữ số tận cùng quyết định chia hết cho $2$ và $5$; tổng các chữ số quyết định chia hết cho $3$ và $9$. Tổng các chữ số bằng tổng của một cụm nhân với số cụm.',
      buoc: ['Nhìn chữ số tận cùng để xét chia hết cho $2$ và cho $5$.', 'Tính tổng các chữ số của một cụm, rồi nhân với số cụm để được tổng các chữ số của cả số.', 'Xét tổng đó có chia hết cho $3$, cho $9$ hay không (có thể cộng tiếp các chữ số của tổng).', 'Ghi kết luận số đã cho chia hết cho những số nào, không chia hết cho những số nào.'],
      chu_y: 'Chia hết cho $9$ thì chắc chắn chia hết cho $3$, nhưng chia hết cho $3$ chưa chắc chia hết cho $9$.',
      p2: [`Chữ số tận cùng là ${m$(u)} nên số đó ${chia[2] ? '' : 'không '}chia hết cho $2$ và ${chia[5] ? '' : 'không '}chia hết cho $5$.`, `${s1 ? `Tổng các chữ số là ${m$(`${cum}${X}${n}=${S}`)}` : `Tổng các chữ số của một cụm là ${m$(`${cum.split('').join('+')}=${tCum}`)}, nên tổng các chữ số của cả số là ${m$(`${tCum}${X}${n}=${S}`)}`}.`, ...(dongS ? [`${dongS}.`] : []), `Vì vậy tổng các chữ số ${chia[9] ? 'chia hết cho $9$ (nên cũng chia hết cho $3$)' : chia[3] ? 'chia hết cho $3$ nhưng không chia hết cho $9$' : 'không chia hết cho $3$ (nên cũng không chia hết cho $9$)'}.`, `Vậy số đó ${dap.charAt(0).toLowerCase() + dap.slice(1)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB03475 · Giải thích "có thể hay không" bằng tính chất chia hết
// ═════════════════════════════════════════════════════════════════════════════════════════════
const TEN_NG = ['An', 'Bình', 'Minh', 'Lan', 'Hoa', 'Nam', 'Mai', 'Hùng']
// xé giấy: chỉ sinh ca KHÔNG — ca CÓ phụ thuộc cách hiểu lượt xé đầu (xé hết hay chỉ một phần)
them({ dang: 'NDB03475', parent: 'T14T0000002206', ten: 'xe-giay', lapDapAn: true,
  ung_vien() { const r = []; for (let a = 2; a <= 9; a++) for (let k = 3; k <= 7; k++) for (const N of [37, 49, 50, 64, 75, 88, 100, 101, 120, 2024, 2025]) if (N > a && (N - a) % (k - 1)) r.push({ a, k, N }); return r },
  dung({ a, k, N }) {
    const tang = k - 1, du = (N - a) % tang, co = du === 0, ten = TEN_NG[(a + k + N) % TEN_NG.length], ra = a % tang, rN = N % tang
    return { noi_dung: `${ten} có ${a} mảnh giấy. ${ten} xé mỗi mảnh làm ${k}, rồi lại lấy một số mảnh xé làm ${k}, cứ như vậy mãi. Hỏi cuối cùng ${ten} có thể thu được ${N} mảnh hay không? Vì sao?`, dap_an: co ? 'Có' : 'Không', loi_giai: lg({
      mau_chot: `Mỗi lần xé một mảnh làm ${m$(k)} thì số mảnh tăng thêm ${m$(tang)}. Vì vậy số mảnh luôn bằng số mảnh ban đầu cộng với một số chia hết cho ${m$(tang)}, tức là số mảnh chia cho ${m$(tang)} luôn có cùng số dư với ${m$(a)}.`,
      buoc: [`Tính số mảnh tăng thêm khi xé một mảnh làm ${m$(k)}.`, `Nhận xét số mảnh tăng thêm sau nhiều lần xé luôn chia hết cho ${m$(tang)}.`, `So sánh số dư khi chia ${m$(a)} và ${m$(N)} cho ${m$(tang)}.`, 'Kết luận có thể hay không thể, và giải thích bằng số dư.'],
      chu_y: 'Xé nhiều mảnh cùng lúc cũng giống như xé từng mảnh một, số mảnh tăng thêm vẫn chia hết cho cùng một số.',
      p2: [`Khi xé $1$ mảnh ra làm ${m$(k)} thì số mảnh tăng thêm là ${m$(`${k}-1=${tang}`)}.`, `Khi xé một số mảnh, mỗi mảnh làm ${m$(k)}, thì số mảnh tăng thêm là một số chia hết cho ${m$(tang)}.`, `Số mảnh ban đầu là ${m$(a)}, ${m$(a)} chia cho ${m$(tang)} dư ${m$(ra)}, nên số mảnh thu được luôn là một số chia cho ${m$(tang)} dư ${m$(ra)}.`,
        ...(co ? [`${m$(N)} chia cho ${m$(tang)} cũng dư ${m$(rN)}: ta có ${m$(`${N}=${a}+${tang}${X}${(N - a) / tang}`)}, nên xé lần lượt ${m$((N - a) / tang)} mảnh (mỗi lần một mảnh) thì được đúng ${m$(N)} mảnh.`, `Vậy ${ten} có thể thu được ${m$(N)} mảnh.`] : [`Mà ${m$(N)} chia cho ${m$(tang)} dư ${m$(rN)}, khác ${m$(ra)}, nên không thể có đúng ${m$(N)} mảnh.`, `Vậy ${ten} không thể thu được ${m$(N)} mảnh.`])] }) }
  } })
const CAP_CHU = [['CHAM', 'HOC'], ['TOAN', 'HOC'], ['HOC', 'GIOI'], ['VUI', 'HOC'], ['HOC', 'TOT'], ['THI', 'DUA'], ['BAN', 'THAN'], ['SAO', 'MAI'], ['CHAM', 'NGOAN']]
them({ dang: 'NDB03475', parent: 'T14T0000002207', ten: 'hieu-chu-dao', lapDapAn: true,
  ung_vien() { const r = []; for (const [u, v] of CAP_CHU) { const L = new Set((u + v).split('')); if (L.size > 9) continue; const dai = u.length + v.length; for (let i = 0; i < 6; i++) { const N = Math.floor(10 ** (dai - 2) * (1.2 + i * 1.3)) + 7 * i + 1; if (N % 9) r.push({ u, v, N }) } } return r },
  dung({ u, v, N }) {
    const A = u + v, B = v + u, S = tongCs(N)
    return { noi_dung: `Có thể thay các chữ trong phép tính sau bằng các chữ số thích hợp được không? Tại sao?\n${m$(`${ov(A)}-${ov(B)}=${N}`)}`, dap_an: 'Không', loi_giai: lg({
      mau_chot: `Hai số ${m$(ov(A))} và ${m$(ov(B))} được viết bởi cùng các chữ số (chỉ đổi chỗ) nên có cùng tổng các chữ số, do đó chia cho $9$ có cùng số dư. Hiệu của chúng phải chia hết cho $9$.`,
      buoc: ['Nhận xét hai số được viết bởi cùng những chữ số, chỉ khác thứ tự.', 'Suy ra hai số có cùng tổng các chữ số, nên chia cho $9$ có cùng số dư.', 'Kết luận hiệu của hai số phải chia hết cho $9$.', `Kiểm tra ${m$(N)} có chia hết cho $9$ không rồi trả lời.`],
      chu_y: 'Số chia cho $9$ có cùng số dư với tổng các chữ số của nó.',
      p2: [`Hai số ${m$(ov(A))} và ${m$(ov(B))} được viết bởi cùng các chữ số nên có cùng tổng các chữ số.`, 'Do đó hai số đó chia cho $9$ có cùng số dư, nên hiệu của chúng chia hết cho $9$.', `Số ${m$(N)} có tổng các chữ số là ${m$(`${String(N).split('').join('+')}=${S}`)}, không chia hết cho $9$, nên ${m$(N)} không chia hết cho $9$.`, `Vậy không thể thay các chữ bằng các chữ số để được phép tính đúng.`] }) }
  } })
them({ dang: 'NDB03475', parent: 'T14T0000002209', ten: 'que-hcn', lapDapAn: true,
  ung_vien() { const r = []; for (let a = 11; a <= 40; a += 3) for (let b = 12; b <= 50; b += 7) for (let c = 9; c <= 45; c += 8) if ((a + 2 * b + 3 * c) % 2) r.push({ a, b, c }); return r },
  dung({ a, b, c }) {
    const T = a + 2 * b + 3 * c
    return { noi_dung: `Có ${a} đoạn que, mỗi đoạn dài 1cm, ${b} đoạn que, mỗi đoạn dài 2cm và ${c} đoạn que, mỗi đoạn dài 3cm. Hỏi có thể xếp nối tất cả các đoạn que đó thành một hình chữ nhật không? Vì sao?`, dap_an: 'Không', loi_giai: lg({
      mau_chot: 'Nếu xếp được thì tổng độ dài các đoạn que bằng chu vi hình chữ nhật. Chu vi hình chữ nhật bằng hai lần tổng chiều dài và chiều rộng nên luôn là số chẵn.',
      buoc: ['Tính tổng độ dài của tất cả các đoạn que.', 'Nhắc lại chu vi hình chữ nhật bằng hai lần tổng chiều dài và chiều rộng nên chia hết cho $2$.', 'So sánh: tổng độ dài các đoạn que có chia hết cho $2$ hay không.', 'Kết luận có xếp được hay không.'],
      chu_y: 'Phải dùng tất cả các đoạn que, nên tổng độ dài các đoạn que đúng bằng chu vi.',
      p2: [`Tổng độ dài các đoạn que là: ${m$(`${a}${X}1+${b}${X}2+${c}${X}3=${T}`)} (cm)`, 'Nếu xếp được thành hình chữ nhật thì tổng độ dài đó bằng chu vi hình chữ nhật.', 'Chu vi hình chữ nhật bằng hai lần tổng chiều dài và chiều rộng nên chia hết cho $2$.', `Mà ${m$(T)} có chữ số tận cùng là ${m$(T % 10)}, là số lẻ nên không chia hết cho $2$.`, 'Vậy không thể xếp các đoạn que thành một hình chữ nhật.'] }) }
  } })
them({ dang: 'NDB03475', parent: null, ten: 'mua-hang-tinh-tien', lapDapAn: true,
  ung_vien() { const r = []; for (const [a, b, c] of [[3, 6, 9], [6, 9, 12], [3, 12, 6], [9, 3, 6], [6, 6, 15], [3, 9, 18]]) for (const T of [124000, 215000, 98000, 151000, 302000, 47000, 188000]) if ((T / 1000) % 3) r.push({ a, b, c, T }); return r },
  dung({ a, b, c, T }) {
    const ten = TEN_NG[(a + b + T / 1000) % TEN_NG.length], t = T / 1000
    return { noi_dung: `${ten} mua ${a} quyển vở, ${b} cái bút và ${c} cục tẩy. Giá mỗi quyển vở, mỗi cái bút, mỗi cục tẩy đều là số tròn nghìn đồng. Cô bán hàng tính tổng số tiền là ${T.toLocaleString('vi-VN')} đồng. Cô bán hàng tính đúng hay sai? Vì sao?`, dap_an: 'Sai', loi_giai: lg({
      mau_chot: `Số quyển vở, số bút, số tẩy đều chia hết cho $3$, giá mỗi thứ là số tròn nghìn nên số tiền phải trả cho mỗi loại là số nghìn đồng chia hết cho $3$. Tổng số tiền (tính theo nghìn đồng) phải chia hết cho $3$.`,
      buoc: ['Nhận xét số lượng mỗi loại hàng đều chia hết cho $3$.', 'Suy ra số tiền phải trả cho mỗi loại, tính theo nghìn đồng, chia hết cho $3$.', 'Suy ra tổng số tiền, tính theo nghìn đồng, chia hết cho $3$.', 'Kiểm tra số tiền cô bán hàng tính rồi kết luận.'],
      chu_y: 'Tổng của các số chia hết cho $3$ cũng chia hết cho $3$.',
      p2: [`Các số ${m$(a)}; ${m$(b)}; ${m$(c)} đều chia hết cho $3$, giá mỗi thứ là số tròn nghìn đồng.`, 'Nên số tiền mua vở, mua bút, mua tẩy, tính theo nghìn đồng, đều là số chia hết cho $3$.', 'Do đó tổng số tiền, tính theo nghìn đồng, phải chia hết cho $3$.', `Cô bán hàng tính ${m$(t)} nghìn đồng; ${m$(t)} có tổng các chữ số là ${m$(`${String(t).split('').join('+')}=${tongCs(t)}`)}, không chia hết cho $3$.`, 'Vậy cô bán hàng tính sai.'] }) }
  } })
them({ dang: 'NDB03475', parent: null, ten: 'tong-so-le', lapDapAn: true,
  ung_vien() { const r = []; for (const k of [5, 7, 9, 11, 15, 21, 25, 4, 6, 10, 12]) for (const N of [100, 200, 1000, 2024, 99, 101, 2025, 555]) if ((k % 2) !== (N % 2)) r.push({ k, N }); return r },
  dung({ k, N }) {
    const le = k % 2 === 1
    return { noi_dung: `Có thể tìm được ${k} số lẻ có tổng bằng ${N} hay không? Vì sao?`, dap_an: 'Không', loi_giai: lg({
      mau_chot: `Ghép các số lẻ thành từng cặp: tổng hai số lẻ là số chẵn. Vì vậy tổng của một số chẵn các số lẻ là số chẵn, tổng của một số lẻ các số lẻ là số lẻ.`,
      buoc: ['Nhận xét tổng của hai số lẻ là một số chẵn.', `Ghép ${m$(k)} số lẻ thành từng cặp, xem có thừa ra một số hay không.`, 'Suy ra tổng đó là số chẵn hay số lẻ.', `So sánh với ${m$(N)} rồi kết luận.`],
      chu_y: 'Số chẵn là số chia hết cho $2$, số lẻ là số không chia hết cho $2$.',
      p2: ['Tổng của hai số lẻ là một số chẵn.', le ? `Ghép ${m$(k)} số lẻ thành ${m$((k - 1) / 2)} cặp thì còn thừa một số lẻ; tổng các cặp là số chẵn, cộng thêm một số lẻ được số lẻ.` : `Ghép ${m$(k)} số lẻ thành ${m$(k / 2)} cặp, tổng mỗi cặp là số chẵn nên tổng của cả ${m$(k)} số là số chẵn.`, `Mà ${m$(N)} có chữ số tận cùng là ${m$(N % 10)}, là số ${N % 2 ? 'lẻ' : 'chẵn'}.`, `Vậy không thể tìm được ${m$(k)} số lẻ có tổng bằng ${m$(N)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB01535 · Nhận biết số chia có dư theo điều kiện
// ═════════════════════════════════════════════════════════════════════════════════════════════
const lyDu = (n, k) => (k === 2 || k === 5 || k === 10 ? `Số ${m$(n)} có chữ số tận cùng là ${m$(n % 10)} nên chia cho ${m$(k)} dư ${m$(n % k)}` : `Số ${m$(n)} có tổng các chữ số là ${m$(`${cs(n).join('+')}=${tongCs(n)}`)}; ${m$(tongCs(n))} chia cho ${m$(k)} dư ${m$(tongCs(n) % k)} nên ${m$(n)} chia cho ${m$(k)} dư ${m$(n % k)}`)
them({ dang: 'NDB01535', parent: 'T14T000000969', ten: 'tim-so-du',
  ung_vien() { const R = taoRnd(1535), r = []; for (let i = 0; i < 400; i++) { const k = [9, 3, 5, 2, 9, 3][i % 6], n = rnd(R, 1000, 99999); if (n % k) r.push({ n, k }) } return r },
  dung({ n, k }) {
    const S = tongCs(n), q = Math.floor(S / k), rr = S % k, dc = k === 3 || k === 9
    return { noi_dung: `Không thực hiện phép chia, hãy tìm số dư của phép chia ${m$(`${n}:${k}`)}.`, dap_an: m$(n % k), loi_giai: lg({
      mau_chot: dc ? `Một số chia cho ${m$(k)} có cùng số dư với tổng các chữ số của nó khi chia cho ${m$(k)}. Chỉ cần tính tổng các chữ số rồi chia tổng đó cho ${m$(k)}.` : `Số chia cho ${m$(k)} có cùng số dư với chữ số tận cùng của nó khi chia cho ${m$(k)}, vì phần còn lại là số tròn chục, chia hết cho ${m$(k)}.`,
      buoc: dc ? ['Tính tổng các chữ số của số bị chia.', `Chia tổng đó cho ${m$(k)} để tìm số dư.`, 'Kết luận số dư của phép chia ban đầu bằng số dư vừa tìm được.'] : ['Nhìn chữ số tận cùng của số bị chia.', `Tìm số dư khi chia chữ số tận cùng đó cho ${m$(k)}.`, 'Kết luận số dư của phép chia ban đầu bằng số dư vừa tìm được.'],
      chu_y: dc ? `Dấu hiệu này chỉ đúng với phép chia cho $3$ và cho $9$.` : `Dấu hiệu này chỉ đúng với phép chia cho $2$, $5$ và $10$.`,
      p2: dc ? [`Tổng các chữ số của ${m$(n)} là: ${m$(`${cs(n).join('+')}=${S}`)}`, `Ta có: ${m$(`${S}=${k}${X}${q}+${rr}`)}, nên ${m$(S)} chia cho ${m$(k)} dư ${m$(rr)}.`, `Số chia cho ${m$(k)} có cùng số dư với tổng các chữ số của nó, nên ${m$(n)} chia cho ${m$(k)} dư ${m$(rr)}.`, `Vậy số dư của phép chia là ${m$(rr)}.`]
        : [`Ta có: ${m$(`${n}=${Math.floor(n / 10)}${X}10+${n % 10}`)}, mà ${m$(`${Math.floor(n / 10)}${X}10`)} chia hết cho ${m$(k)}.`, `Chữ số tận cùng ${m$(n % 10)} chia cho ${m$(k)} dư ${m$(n % 10 % k)}.`, `Vậy số dư của phép chia là ${m$(n % k)}.`] }) }
  } })
them({ dang: 'NDB01535', parent: null, ten: 'chon-so-du',
  ung_vien() { const R = taoRnd(15351), r = []; for (let i = 0; i < 3000 && r.length < 400; i++) { const k = [9, 3, 5, 2, 9][i % 5], rr = rnd(R, 1, k - 1), m = rnd(R, 4, 5), a = new Set(); while (a.size < m) a.add(rnd(R, 100, 99999)); const ds = [...a]; if (ds.filter((n) => n % k === rr).length === 1) r.push({ ds, k, rr }) } return r },
  dung({ ds, k, rr }) {
    const X0 = ds.find((n) => n % k === rr)
    return { noi_dung: `Trong các số ${ds.join(' ; ')}, số chia cho ${k} dư ${rr} là:`, dap_an: m$(X0), loi_giai: lg({
      mau_chot: k === 3 || k === 9 ? `Số chia cho ${m$(k)} có cùng số dư với tổng các chữ số của nó. Tính tổng các chữ số của từng số rồi tìm số dư, không cần chia số lớn.` : `Số chia cho ${m$(k)} có cùng số dư với chữ số tận cùng của nó khi chia cho ${m$(k)}. Chỉ cần nhìn chữ số tận cùng của từng số.`,
      buoc: ['Với từng số, tìm số dư khi chia cho số đã cho bằng dấu hiệu.', 'So sánh số dư tìm được với số dư đề bài yêu cầu.', 'Chọn số có số dư đúng như đề bài.'],
      chu_y: 'Mỗi số chỉ có một số dư khi chia cho một số cho trước.',
      p2: [...ds.map((n) => `${lyDu(n, k)}${n === X0 ? ' (nhận)' : ' (loại)'}.`), `Vậy số chia cho ${m$(k)} dư ${m$(rr)} là ${m$(X0)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB01537 · Đếm các số chia hết / không chia hết / chia có dư
// ═════════════════════════════════════════════════════════════════════════════════════════════
const CAP_NT = [[2, 9], [4, 7], [5, 9], [7, 9], [3, 4], [4, 11], [2, 11], [7, 8], [5, 8], [8, 9], [5, 6], [6, 7], [7, 11], [2, 13], [3, 13], [9, 11]]
them({ dang: 'NDB01537', parent: 'T14T110103001', ten: 'dem-chia-het-p-q',
  ung_vien: () => { const r = []; for (const [p, q] of CAP_NT) for (const n of [3, 2, 4]) r.push({ p, q, n }); return r },
  dung({ p, q, n }) {
    const m = p * q, lo = 10 ** (n - 1), hi = 10 ** n - 1, A = Math.ceil(lo / m) * m, B = Math.floor(hi / m) * m; if (A > B) return null
    const N = (B - A) / m + 1
    return { noi_dung: `Có bao nhiêu số có ${CHU[n]} chữ số chia hết cho cả ${p} và ${q}?`, dap_an: `${m$(N)} số`, loi_giai: lg({
      mau_chot: `Vì ${m$(p)} và ${m$(q)} không cùng chia hết cho số nào khác $1$ nên số chia hết cho cả ${m$(p)} và ${m$(q)} là số chia hết cho ${m$(`${p}${X}${q}=${m}`)}. Các số đó lập thành dãy cách đều ${m$(m)} đơn vị; đếm số hạng bằng công thức.`,
      buoc: [`Đổi điều kiện thành chia hết cho ${m$(m)}.`, `Tìm số bé nhất và số lớn nhất có ${CHU[n]} chữ số chia hết cho ${m$(m)}.`, `Nhận xét các số cần đếm lập thành dãy cách đều ${m$(m)} đơn vị.`, 'Đếm số hạng: lấy số lớn nhất trừ số bé nhất, chia cho khoảng cách rồi cộng $1$.'],
      chu_y: 'Nhớ cộng thêm $1$ khi đếm số hạng của dãy cách đều.',
      p2: [`Số chia hết cho cả ${m$(p)} và ${m$(q)} thì chia hết cho ${m$(`${p}${X}${q}=${m}`)}.`, `Số bé nhất có ${CHU[n]} chữ số chia hết cho ${m$(m)} là ${m$(`${m}${X}${A / m}=${A}`)}.`, `Số lớn nhất có ${CHU[n]} chữ số chia hết cho ${m$(m)} là ${m$(`${m}${X}${B / m}=${B}`)}.`, `Các số đó lập thành dãy cách đều ${m$(m)} đơn vị. Số các số là: ${m$(`(${B}-${A}):${m}+1=${N}`)} (số)`, `Vậy có ${m$(N)} số.`] }) }
  } })
them({ dang: 'NDB01537', parent: 'T14T000000963', ten: 'khong-chia-het-a-b',
  ung_vien: () => { const r = []; for (const k of [3, 4, 5, 6, 7, 9]) for (const [a, b] of [[1, 2025], [15, 2026], [100, 999], [27, 1000], [40, 2024], [11, 500]]) r.push({ k, a, b }); return r },
  dung({ k, a, b }) {
    const T = b - a + 1, A = Math.ceil(a / k) * k, B = Math.floor(b / k) * k, C = (B - A) / k + 1, N = T - C
    return { noi_dung: `Trong các số tự nhiên liên tiếp từ ${a} đến ${b} có tất cả bao nhiêu số không chia hết cho ${k}?`, dap_an: `${m$(N)} số`, loi_giai: lg({
      mau_chot: `Đếm tất cả các số trong dãy, rồi trừ đi các số chia hết cho ${m$(k)}. Các số chia hết cho ${m$(k)} lập thành dãy cách đều ${m$(k)} đơn vị.`,
      buoc: [`Đếm tất cả các số từ ${m$(a)} đến ${m$(b)}.`, `Tìm số bé nhất và số lớn nhất trong khoảng đó chia hết cho ${m$(k)}.`, `Đếm các số chia hết cho ${m$(k)} bằng công thức đếm số hạng của dãy cách đều.`, 'Lấy tổng số trừ đi số các số chia hết để được kết quả.'],
      chu_y: 'Khi đếm số hạng của dãy cách đều, nhớ cộng thêm $1$.',
      p2: [`Từ ${m$(a)} đến ${m$(b)} có: ${m$(`${b}-${a}+1=${T}`)} (số)`, `Số bé nhất chia hết cho ${m$(k)} trong dãy là ${m$(A)}, số lớn nhất là ${m$(B)}.`, `Số các số chia hết cho ${m$(k)} là: ${m$(`(${B}-${A}):${k}+1=${C}`)} (số)`, `Số các số không chia hết cho ${m$(k)} là: ${m$(`${T}-${C}=${N}`)} (số)`, `Vậy có ${m$(N)} số.`] }) }
  } })
them({ dang: 'NDB01537', parent: 'T14T0000002245', ten: 'dem-chia-du',
  ung_vien: () => { const r = []; for (const k of [3, 4, 5, 6, 7, 8, 9]) for (let rr = 1; rr < k; rr++) for (const n of [2, 3]) r.push({ k, rr, n }); return r },
  dung({ k, rr, n }) {
    const lo = 10 ** (n - 1), hi = 10 ** n - 1; let A = lo; while (A % k !== rr) A++; let B = hi; while (B % k !== rr) B--
    const N = (B - A) / k + 1
    return { noi_dung: `Có bao nhiêu số có ${CHU[n]} chữ số chia cho ${k} dư ${rr}?`, dap_an: `${m$(N)} số`, loi_giai: lg({
      mau_chot: `Các số chia cho ${m$(k)} dư ${m$(rr)} lập thành dãy cách đều ${m$(k)} đơn vị. Tìm số đầu, số cuối của dãy trong các số có ${CHU[n]} chữ số rồi đếm số hạng.`,
      buoc: [`Tìm số bé nhất có ${CHU[n]} chữ số chia cho ${m$(k)} dư ${m$(rr)}.`, `Tìm số lớn nhất có ${CHU[n]} chữ số chia cho ${m$(k)} dư ${m$(rr)}.`, `Nhận xét các số đó cách đều nhau ${m$(k)} đơn vị.`, 'Đếm số hạng: lấy số cuối trừ số đầu, chia cho khoảng cách rồi cộng $1$.'],
      chu_y: 'Kiểm tra số đầu và số cuối bằng phép chia có dư trước khi đếm.',
      p2: [`Số bé nhất có ${CHU[n]} chữ số chia cho ${m$(k)} dư ${m$(rr)} là ${m$(A)} (vì ${m$(`${A}=${k}${X}${(A - rr) / k}+${rr}`)}).`, `Số lớn nhất có ${CHU[n]} chữ số chia cho ${m$(k)} dư ${m$(rr)} là ${m$(B)} (vì ${m$(`${B}=${k}${X}${(B - rr) / k}+${rr}`)}).`, `Các số đó lập thành dãy cách đều ${m$(k)} đơn vị. Số các số là: ${m$(`(${B}-${A}):${k}+1=${N}`)} (số)`, `Vậy có ${m$(N)} số.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB01538 · Dãy đối tượng lặp lại
// ═════════════════════════════════════════════════════════════════════════════════════════════
const CUM = ['HOCTAPCHAMCHI', 'YEUTOANHOC', 'SAOVANGRUC', 'CHAMNGOANHOCGIOI', 'BAOVEMOITRUONG', 'TIENLENDOIVIEN', 'HOCVUIMOINGAY', 'TRUONGEMXANH', 'BIENDAOQUEHUONG', 'MUAXUANYEUTHUONG']
them({ dang: 'NDB01538', parent: 'T14T0000002265', ten: 'chu-thu-n',
  ung_vien: () => { const r = []; CUM.forEach((w, i) => { for (const n of [1000 + 37 * i, 2025 + 11 * i, 777 + 5 * i]) r.push({ w, n }) }); return r },
  dung({ w, n }) {
    const L = w.length, q = Math.floor(n / L), rr = n % L, chu = rr ? w[rr - 1] : w[L - 1]
    return { noi_dung: `Một người viết liên tiếp nhóm chữ cái:\n${w} ${w}…\nChữ cái thứ ${n} là chữ cái nào?`, dap_an: chu, loi_giai: lg({
      mau_chot: `Nhóm chữ ${w} có ${m$(L)} chữ cái và được viết lặp lại. Chia ${m$(n)} cho ${m$(L)}: số dư cho biết vị trí của chữ cái cần tìm trong nhóm (dư $0$ là chữ cái cuối của nhóm).`,
      buoc: ['Đếm số chữ cái trong một nhóm.', `Chia ${m$(n)} cho số chữ cái của một nhóm để biết có bao nhiêu nhóm đầy đủ và dư bao nhiêu.`, 'Dùng số dư để tìm vị trí của chữ cái trong nhóm tiếp theo.', 'Đọc chữ cái ở vị trí đó.'],
      chu_y: 'Nếu phép chia không dư thì chữ cái cần tìm là chữ cái cuối cùng của nhóm.',
      p2: [`Nhóm chữ ${w} có ${m$(L)} chữ cái.`, `Ta có: ${m$(`${n}=${L}${X}${q}+${rr}`)}`, rr ? `Như vậy viết ${m$(q)} nhóm đầy đủ thì còn ${m$(rr)} chữ cái, chữ cái thứ ${m$(n)} là chữ cái thứ ${m$(rr)} của nhóm.` : `Vậy chữ cái thứ ${m$(n)} là chữ cái cuối cùng của nhóm thứ ${m$(q)}.`, `Vậy chữ cái thứ ${m$(n)} là chữ ${chu}.`] }) }
  } })
const MAU_BI = [['vàng', 'xanh', 'đỏ', 'tím', 'hồng'], ['đỏ', 'xanh', 'trắng'], ['xanh', 'đỏ', 'vàng', 'trắng'], ['tím', 'vàng', 'xanh', 'đỏ', 'cam', 'trắng'], ['cam', 'xanh', 'tím', 'đen']]
them({ dang: 'NDB01538', parent: 'T14T000000348', ten: 'bi-cuoi-cung',
  ung_vien: () => { const r = []; MAU_BI.forEach((ms, i) => { for (const N of [157 + i, 286 + 3 * i, 401 + 2 * i, 1234 + i]) r.push({ ms, N }) }); return r },
  dung({ ms, N }) {
    const L = ms.length, q = Math.floor(N / L), rr = N % L, mau = rr ? ms[rr - 1] : ms[L - 1]
    return { noi_dung: `Cho ${N} viên bi vào hộp theo thứ tự bi ${ms.join(', ')} rồi lại bi ${ms.join(', ')}… Hỏi viên bi cuối cùng bỏ vào hộp có màu gì?`, dap_an: `màu ${mau}`, loi_giai: lg({
      mau_chot: `Cứ ${m$(L)} viên bi thì lặp lại một nhóm màu. Chia ${m$(N)} cho ${m$(L)}: số dư cho biết viên bi cuối cùng đứng thứ mấy trong nhóm (dư $0$ là viên cuối của nhóm).`,
      buoc: ['Đếm số viên bi trong một nhóm màu.', `Chia ${m$(N)} cho số viên của một nhóm để biết số nhóm đầy đủ và số dư.`, 'Dùng số dư để tìm vị trí của viên bi cuối cùng trong nhóm.', 'Đọc màu của viên bi ở vị trí đó.'],
      chu_y: 'Nếu phép chia không dư thì viên bi cuối cùng có màu cuối cùng của nhóm.',
      p2: [`Mỗi nhóm có ${m$(L)} viên bi theo thứ tự ${ms.join(', ')}.`, `Ta có: ${m$(`${N}=${L}${X}${q}+${rr}`)}`, rr ? `Như vậy có ${m$(q)} nhóm đầy đủ và còn thừa ${m$(rr)} viên; viên cuối cùng là viên thứ ${m$(rr)} của nhóm.` : `Như vậy có đúng ${m$(q)} nhóm đầy đủ; viên cuối cùng là viên cuối của nhóm.`, `Vậy viên bi cuối cùng có màu ${mau}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
// NDB01539 · Số tự nhiên chia cho nhiều số có điều kiện số dư
// ═════════════════════════════════════════════════════════════════════════════════════════════
const BO_NT = [[2, 3, 5], [3, 4, 5], [2, 5, 7], [3, 5, 7], [3, 4, 7], [4, 5, 7], [2, 3, 7], [2, 5, 9], [4, 5, 9], [5, 7, 9], [2, 7, 9], [4, 7, 9], [3, 5, 8], [5, 8, 9], [3, 7, 8], [2, 3, 5, 7], [3, 4, 5, 7], [2, 3, 11], [3, 5, 11]]
const nhan = (a) => a.reduce((s, x) => s * x, 1)
them({ dang: 'NDB01539', parent: 'T14T0000002199', ten: 'cung-du-nho-nhat',
  ung_vien: () => { const r = []; for (const bo of BO_NT) for (let rr = 1; rr < Math.min(...bo); rr++) r.push({ bo, rr }); return r },
  dung({ bo, rr }) {
    const P = nhan(bo), N = P + rr
    return { noi_dung: `Tìm số tự nhiên bé nhất khác ${rr} sao cho khi chia số đó cho ${bo.join('; ')} đều dư ${rr}.`, dap_an: m$(N), loi_giai: lg({
      mau_chot: `Bớt số cần tìm đi ${m$(rr)} đơn vị thì được số chia hết cho ${bo.join('; ')}. Các số ${bo.join('; ')} không cùng chia hết cho số nào khác $1$ nên số bé nhất khác $0$ chia hết cho tất cả là tích của chúng.`,
      buoc: [`Nhận xét: bớt số cần tìm đi ${m$(rr)} thì được số chia hết cho ${bo.join('; ')}.`, 'Vì số cần tìm khác số dư nên số sau khi bớt phải khác $0$.', 'Tìm số bé nhất khác $0$ chia hết cho tất cả các số chia bằng cách nhân chúng với nhau.', `Cộng thêm ${m$(rr)} để được số cần tìm.`],
      chu_y: `Số ${m$(rr)} chia cho các số đó cũng dư ${m$(rr)}, vì vậy đề bài yêu cầu số khác ${m$(rr)}.`,
      p2: [`Khi chia số đó cho ${bo.join('; ')} đều dư ${m$(rr)} nên nếu bớt số đó đi ${m$(rr)} đơn vị thì được số chia hết cho ${bo.join('; ')}.`, `Vì số cần tìm bé nhất khác ${m$(rr)} nên số sau khi bớt đi ${m$(rr)} đơn vị là số bé nhất khác $0$ chia hết cho ${bo.join('; ')}.`, `Vì ${bo.join('; ')} không cùng chia hết cho số nào khác $1$ nên số bé nhất khác $0$ chia hết cho cả ${bo.join('; ')} là: ${m$(`${bo.join(X)}=${P}`)}`, `Số bé nhất cần tìm là: ${m$(`${P}+${rr}=${N}`)}`, `Vậy số cần tìm là ${m$(N)}.`] }) }
  } })
them({ dang: 'NDB01539', parent: 'T14T0000002200', ten: 'du-kem-1',
  ung_vien: () => { const r = []; for (const bo of BO_NT) for (const hoi of ['be-nhat', 'be-nhat-3cs', 'lon-nhat-3cs', 'lon-nhat-4cs']) r.push({ bo, hoi }); return r },
  dung({ bo, hoi }) {
    const P = nhan(bo), dus = bo.map((k) => k - 1)
    let N, dongTim
    if (hoi === 'be-nhat') { N = P - 1; dongTim = [`Số bé nhất khác $0$ chia hết cho cả ${bo.join('; ')} là: ${m$(`${bo.join(X)}=${P}`)}`, `Số bé nhất cần tìm là: ${m$(`${P}-1=${N}`)}`] }
    else {
      const lon = hoi.startsWith('lon'), n = +hoi.at(-3), lo = 10 ** (n - 1), hi = 10 ** n - 1
      if (lon) { const q = Math.floor((hi + 1) / P), M = q * P; N = M - 1; if (N < lo) return null; dongTim = [`Các số chia hết cho cả ${bo.join('; ')} là các số chia hết cho ${m$(`${bo.join(X)}=${P}`)}.`, `Số cần tìm cộng thêm $1$ thì không quá ${m$(hi + 1)}. Ta có: ${m$(`${hi + 1}=${P}${X}${q}+${(hi + 1) % P}`)}, nên số lớn nhất không quá ${m$(hi + 1)} chia hết cho ${m$(P)} là ${m$(`${P}${X}${q}=${M}`)}.`, `Số lớn nhất cần tìm là: ${m$(`${M}-1=${N}`)}`] }
      else { const q = Math.ceil((lo + 1) / P), M = q * P; N = M - 1; if (N > hi) return null; dongTim = [`Các số chia hết cho cả ${bo.join('; ')} là các số chia hết cho ${m$(`${bo.join(X)}=${P}`)}.`, `Số cần tìm có ${CHU[n]} chữ số nên cộng thêm $1$ thì không bé hơn ${m$(lo + 1)}. Số bé nhất không bé hơn ${m$(lo + 1)} chia hết cho ${m$(P)} là ${m$(`${P}${X}${q}=${M}`)}.`, `Số bé nhất cần tìm là: ${m$(`${M}-1=${N}`)}`] }
    }
    const moTa = hoi === 'be-nhat' ? 'bé nhất' : hoi === 'be-nhat-3cs' ? 'bé nhất có ba chữ số' : hoi === 'lon-nhat-3cs' ? 'lớn nhất có ba chữ số' : 'lớn nhất có bốn chữ số'
    return { noi_dung: `Tìm số tự nhiên ${moTa} sao cho khi chia số đó cho ${bo.join('; ')} có số dư lần lượt là ${dus.join('; ')}.`, dap_an: m$(N), loi_giai: lg({
      mau_chot: `Mỗi số dư đều kém số chia $1$ đơn vị, nên thêm $1$ vào số cần tìm thì được số chia hết cho ${bo.join('; ')}. Các số chia không cùng chia hết cho số nào khác $1$ nên số chia hết cho tất cả là số chia hết cho tích của chúng.`,
      buoc: ['Nhận xét mỗi số dư kém số chia tương ứng đúng $1$ đơn vị.', `Suy ra số cần tìm cộng thêm $1$ thì chia hết cho ${bo.join('; ')}.`, `Tìm số chia hết cho tích ${m$(P)} thích hợp với yêu cầu ${moTa}.`, 'Bớt đi $1$ để được số cần tìm, rồi thử lại.'],
      chu_y: 'Thử lại bằng cách chia số tìm được cho từng số chia.',
      p2: [`Khi chia số đó cho ${bo.join('; ')} có số dư lần lượt là ${dus.join('; ')} nên nếu thêm $1$ đơn vị vào số đó thì được số chia hết cho ${bo.join('; ')}.`, `Vì ${bo.join('; ')} không cùng chia hết cho số nào khác $1$ nên số chia hết cho cả ${bo.join('; ')} là số chia hết cho tích của chúng.`, ...dongTim, `Vậy số cần tìm là ${m$(N)}.`] }) }
  } })

// ═════════════════════════════════════════════════════════════════════════════════════════════
export function sinh(hienCo, { muc = 32, du = 0, seed = 20261205 } = {}) {
  const R = taoRnd(seed), xao = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1));[b[i], b[j]] = [b[j], b[i]] } return b }
  const lo = [], bao = []
  const dangs = [...new Set(MAU.map((m) => m.dang))]
  for (const dang of dangs) {
    const hc = hienCo[dang] ?? { dung_duoc: 0, de: [] }, can = Math.max(0, muc + du - hc.dung_duoc)
    const da = new Set([...hc.de, ...(hienCo._tat_ca?.de ?? [])].map(chuanDe)), mau = MAU.filter((m) => m.dang === dang)
    const hang = mau.map((m) => ({ m, uv: xao(m.ung_vien()), i: 0, n: 0 }))
    const dapSo = new Map(); let n = 0, vong = 0
    while (n < can && hang.some((h) => h.i < h.uv.length) && vong < 5000) {
      vong++
      for (const h of hang) {
        if (n >= can) break
        while (h.i < h.uv.length) {
          let c; try { c = h.m.dung(h.uv[h.i++]) } catch (e) { throw new Error(`${h.m.ten}: ${e.message}`) }
          if (!c) continue
          const k = chuanDe(c.noi_dung); if (da.has(k)) continue
          const lap = dapSo.get(c.dap_an) || 0; if (lap >= 2 && !h.m.lapDapAn && h.uv.length - h.i > 3) continue
          da.add(k); dapSo.set(c.dap_an, lap + 1); n++; h.n++
          lo.push({ id: lo.length + 1, dang, parent: h.m.parent ?? null, mau: h.m.ten, loai_cau: 'tra_loi_ngan', so_do: null, ...c })
          break
        }
      }
    }
    bao.push(`${dang}: có ${hc.dung_duoc} · cần ${can} · sinh ${n}${n < can ? ` ⚠ THIẾU ${can - n}` : ''}  [${hang.map((h) => `${h.m.ten} ${h.n}/${h.uv.length}`).join(' · ')}]`)
  }
  return { lo, bao }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d }
  const hienCo = JSON.parse(readFileSync(opt('--hien-co'), 'utf8'))
  const { lo, bao } = sinh(hienCo, { du: +opt('--du', 0), seed: +opt('--seed', 20261205) })
  writeFileSync(opt('--out', 'k4T-chiahet.json'), JSON.stringify(lo, null, 1))
  console.log(bao.join('\n')); console.log('→', opt('--out', 'k4T-chiahet.json'), lo.length, 'câu')
}
