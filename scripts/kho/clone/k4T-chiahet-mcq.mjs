// ============================================================================
// k4T-chiahet-mcq.mjs — PHƯƠNG ÁN NHIỄU cho câu clone 4T «Cấu tạo số» (NCH00514) · «Dấu hiệu chia hết» (NCH00512) · «Phép chia có dư» (NCH00513).
// Thùy 05/12 "Có, sinh MCQ". Máy chung (mcq-auto --theo-dap-so) chỉ có ×2 / ±1: với bài chia hết thì nhiễu LỘ (±1 của số tận cùng 0 không còn
// chia hết cho 2, 5; số khác khuôn chữ số đề cho; "×2" ra sai số chữ số). Ở đây:
//   · Họ CHIA HẾT / CHIA CÓ DƯ: mỗi nhiễu = kết quả tính lại THẬT của một đường sai (vét cạn lại theo điều kiện đã bị làm sai), luôn đúng khuôn của đề:
//       R541 bỏ sót một điều kiện · R542 nhầm dấu hiệu 9 ↔ 3 · R543 chia hết 4/8/25/125 chỉ xét chữ số tận cùng · R374 đảo dấu hiệu 2 ↔ 5 ·
//       R544/R545 "tìm tất cả" sót / thừa một giá trị · R546 đảo lớn nhất ↔ bé nhất · R547 số thoả nhưng chưa lớn / bé nhất ·
//       R548 lấy số dư của tổng chữ số đã biết làm chữ số cần điền · R549/R550/R551 tìm số dư sai cách · R553 chia cùng dư quên cộng số dư ·
//       R482/R483/R487 lập số từ chữ số (bỏ điều kiện / đảo lớn bé / liền kề) · D24/D25 (dự phòng) số dư lệch 1.
//   · Họ CẤU TẠO SỐ (tìm số theo chữ số): giữ nhiễu máy chung (R343 ×2 · R344 +1 · R345 −1 · R346 ±2) nhưng SỬA nhiễu trái hình thức
//     (sai số chữ số đề cho · "chữ số" mà ≥ 10 · âm) bằng rule còn trống; không đủ 3 ⇒ bỏ câu.
//   · KHÔNG làm MCQ: chọn trong danh sách đề đã cho (đề vốn là trắc nghiệm) · "viết tất cả" lập số · câu Có/Không · so sánh (mơ hồ).
//   node scripts/kho/clone/k4T-chiahet-mcq.mjs <pool-clone.json> --chung <kq-may-chung.json> --out <kq.json>
// ============================================================================
import { readFileSync, writeFileSync } from 'node:fs'
const a = process.argv.slice(2), opt = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null }
const pool = JSON.parse(readFileSync(a[0], 'utf8')).cau
const chung = new Map(JSON.parse(readFileSync(opt('--chung'), 'utf8')).filter((x) => x.lua_chon).map((x) => [x.ma_cau, x]))
const so = (s) => (String(s).match(/\d+/g) || []).map(Number)
const SO_CS = { hai: 2, ba: 3, bốn: 4, năm: 5 }
const DP = new Set(['R345', 'D24', 'D25'])
const DUONG = {
  R541: 'bỏ sót một điều kiện của đề, chỉ xét các điều kiện còn lại',
  R542: 'nhầm dấu hiệu chia hết cho 9 với dấu hiệu chia hết cho 3 (hoặc ngược lại)',
  R543: 'chỉ xét chữ số tận cùng thay vì số tạo bởi hai (ba) chữ số tận cùng',
  R374: 'nhầm dấu hiệu chia hết cho 2 với dấu hiệu chia hết cho 5',
  R544: 'liệt kê sót một giá trị thoả mãn',
  R545: 'liệt kê thừa một giá trị chỉ đúng một phần dấu hiệu',
  R546: 'đọc nhầm yêu cầu: lấy số bé nhất khi đề hỏi lớn nhất (hoặc ngược lại)',
  R547: 'dừng ở số thoả mãn liền kề, chưa phải số lớn nhất / bé nhất',
  R548: 'lấy số dư của tổng các chữ số đã biết làm chữ số cần điền',
  R549: 'tìm số dư khi chia cho 3, 9 bằng chữ số tận cùng thay vì tổng các chữ số',
  R550: 'lấy luôn chữ số tận cùng làm số dư',
  R551: 'lấy tổng các chữ số làm số dư, chưa chia tiếp',
  R553: 'tìm số chia hết cho mọi số chia rồi quên cộng số dư',
  R552: 'chỉ xét một điều kiện, bỏ các điều kiện còn lại',
  R373: 'xét chữ số đầu chẵn thay vì chữ số tận cùng chẵn',
  R344: 'chữ số cần tìm lệch 1 đơn vị',
  R345: 'chữ số cần tìm lệch 1 đơn vị, chiều ngược lại (dự phòng)',
  R346: 'chữ số cần tìm lệch 2 đơn vị',
  R482: 'lập số lớn nhất / bé nhất nhưng bỏ qua điều kiện chia hết của đề',
  R483: 'đọc nhầm yêu cầu: lập số bé nhất khi đề hỏi lớn nhất (hoặc ngược lại)',
  R487: 'dừng ở số thoả mãn liền kề, chưa phải số lớn nhất / bé nhất',
  R371: 'chia hết cho 5 chỉ lấy số tận cùng là 5',
  D24: 'số dư lệch 1 đơn vị (trừ nhầm)',
  D25: 'số dư lệch 1 đơn vị (cộng nhầm)',
}
const KHONG_MCQ = new Set(['chon-mot-so', 'chon-so-du', 'viet-tat-ca'])

// ---------- điều kiện ----------
// mỗi điều kiện: { k, r, loai: 'het' | 'du' | 'khong' | 'khac0' }
function docDkDs(t) {
  const ds = []; let bo = t
  for (const m of [...t.matchAll(/không chia hết cho (?:cả )?(\d+(?:\s*(?:;|,|và)\s*\d+)*)/g)]) { for (const k of so(m[1])) ds.push({ k, r: 0, loai: 'khong' }); bo = bo.replace(m[0], ' ') }
  for (const m of bo.matchAll(/chia hết cho (?:cả )?(\d+(?:\s*(?:;|,|và)\s*\d+)*)/g)) for (const k of so(m[1])) ds.push({ k, r: 0, loai: 'het' })
  for (const m of bo.matchAll(/chia cho (\d+) dư (\d+)/g)) ds.push({ k: +m[1], r: +m[2], loai: 'du' })
  if (/hàng đơn vị của số đó khác 0/.test(t)) ds.push({ k: 10, r: 0, loai: 'khac0' })
  return ds
}
const thoa = (n, d) => (d.f ? d.f(n) : d.loai === 'khong' ? n % d.k !== 0 : d.loai === 'khac0' ? n % 10 !== 0 : n % d.k === d.r)
const thoaHet = (n, ds) => ds.every((d) => thoa(n, d))
function theoKhuon(khuon) {
  const ch = khuon.split(''), ten = [...new Set(ch.filter((c) => /[a-z*]/.test(c)))], r = []
  const di = (i, g) => {
    if (i === ten.length) { r.push({ n: +ch.map((c) => (c in g ? g[c] : c)).join(''), g: { ...g } }); return }
    for (let d = ch[0] === ten[i] ? 1 : 0; d <= 9; d++) { g[ten[i]] = d; di(i + 1, g) }
    delete g[ten[i]]
  }
  di(0, {}); return r
}
// số chia hợp ⇒ tách thành các số chia nguyên tố cùng nhau như lời giải dạy (12 = 3 × 4, 18 = 2 × 9…) — tương đương, để xét bỏ sót từng phần
const TACH = { 6: [2, 3], 10: [2, 5], 12: [3, 4], 15: [3, 5], 18: [2, 9], 20: [4, 5], 24: [3, 8], 36: [4, 9], 45: [5, 9], 72: [8, 9], 225: [9, 25] }
const tach = (ds) => ds.flatMap((d) => (d.loai === 'het' && TACH[d.k] ? TACH[d.k].map((k) => ({ ...d, k })) : [d]))
// biến thể điều kiện theo đường sai
const doi93 = (ds) => (ds.some((d) => d.k === 9 || d.k === 3) ? ds.map((d) => (d.k === 9 ? { ...d, k: 3 } : d.k === 3 ? { ...d, k: 9 } : d)) : null)
const doi25 = (ds) => { const c2 = ds.some((d) => d.k === 2), c5 = ds.some((d) => d.k === 5); return c2 !== c5 ? ds.map((d) => (d.k === 2 ? { ...d, k: 5 } : d.k === 5 ? { ...d, k: 2 } : d)) : null }
const tanCung = (ds) => (ds.some((d) => d.loai === 'het' && [4, 8, 25, 125].includes(d.k))
  ? ds.map((d) => (d.loai === 'het' && [4, 8].includes(d.k) ? { ...d, f: (n) => (n % 10) % d.k === 0 } : d.loai === 'het' && [25, 125].includes(d.k) ? { ...d, f: (n) => n % 5 === 0 } : d)) : null)

// ---------- chọn nhiễu ----------
// ung: [{ v (khoá so sánh), text, rule }] theo thứ tự ưu tiên ⇒ 3 nhiễu khác giá trị, khác rule, ≤ 1 dự phòng
function chon3(dungKhoa, ung) {
  const n = [], daV = new Set([dungKhoa]), daR = new Set(); let dp = 0
  for (const o of ung) {
    if (o == null || o.v == null || daV.has(o.v) || daR.has(o.rule) || (DP.has(o.rule) && dp)) continue
    n.push({ text: o.text, dung: false, rule: o.rule, duong_sai: o.duong ?? DUONG[o.rule] }); daV.add(o.v); daR.add(o.rule); if (DP.has(o.rule)) dp++
    if (n.length === 3) return n
  }
  return null
}
// lấy giá trị cho đường sai: nhiều giá trị ⇒ lấy giá trị gần đáp án đúng nhất (khác đáp án) — kết quả thật của đường sai
const ganNhat = (vs, dung) => { const k = [...new Set(vs)].filter((v) => v !== dung).sort((x, y) => Math.abs(x - dung) - Math.abs(y - dung) || x - y); return k.length ? k[0] : null }

// ---------- họ tìm số / chữ số theo khuôn ----------
function hoKhuon(c) {
  const nd = c.noi_dung
  let khuon, sau
  const vt = nd.match(/bên trái và bên phải số (\d+) mỗi bên một chữ số để được (.*)$/s)
  if (vt) { khuon = `p${vt[1]}q`; sau = vt[2] } else { const m = nd.match(/\\overline\{([0-9a-z*]+)\}(.*)$/s); khuon = m[1]; sau = m[2] + ' ' + nd.slice(0, m.index) }
  return giaiKhuon(c, theoKhuon(khuon), tach(docDkDs(sau.replace(/\$\\overline\{[^}]*\}\$/g, ' '))), khuon)
}
function giaiKhuon(c, fill, ds, khuon, lapSo = false) {
  const nd = c.noi_dung
  const tatCa = /Tìm tất cả các chữ số \$a\$/.test(nd), motA = !tatCa && /Tìm chữ số \$a\$/.test(nd)
  const lon = /lớn nhất/.test(nd), be = /bé nhất/.test(nd)
  const hop = (dk) => fill.filter((x) => thoaHet(x.n, dk))
  if (tatCa) {
    const tap = (dk) => [...new Set(hop(dk).map((x) => x.g.a))].sort((p, q) => p - q)
    const T = tap(ds), fm = (s) => s.map((v) => `$a=${v}$`).join(' ; '), khoa = (s) => s.join(',')
    const ung = []
    const tc = tanCung(ds); if (tc) { const s = tap(tc); if (s.length) ung.push({ v: khoa(s), text: fm(s), rule: 'R543' }) }
    if (T.length >= 2) { const s = T.slice(0, -1); ung.push({ v: khoa(s), text: fm(s), rule: 'R544' }) }
    const yeu = ds.map((d) => (d.loai === 'het' && [4, 8, 25, 125].includes(d.k) ? { ...d, k: { 4: 2, 8: 4, 25: 5, 125: 25 }[d.k] } : d))
    const them = tap(yeu).filter((v) => !T.includes(v)); if (them.length) { const s = [...T, them[0]].sort((p, q) => p - q); ung.push({ v: khoa(s), text: fm(s), rule: 'R545' }) }
    return { dung: { text: c.dap_an, khoa: khoa(T) }, nhieu: chon3(khoa(T), ung), ung }
  }
  const giaTri = (x) => (motA ? x.g.a : x.n)
  const fm = (v) => (motA ? `$a=${v}$` : `$${v}$`)
  const giai = (dk) => { const vs = [...new Set(hop(dk).map(giaTri))].sort((p, q) => p - q); if (!vs.length) return null; return lon ? [vs.at(-1)] : be ? [vs[0]] : vs }
  const D = giai(ds); if (!D || D.length !== 1) return { bo: 'đề không ra đúng một đáp số khi giải lại' }
  const dung = D[0], ung = [], lay = (vs, rule) => { const v = vs && ganNhat(vs, dung); if (v != null) ung.push({ v, text: fm(v), rule }) }
  const [rLon, rLien] = lapSo ? ['R483', 'R487'] : ['R546', 'R547']
  if (lapSo) lay(giai([]), 'R482')
  else if (ds.length >= 2) lay(ds.flatMap((_, i) => giai(ds.filter((_, j) => j !== i)) ?? []), 'R541')
  if (ds.length >= 3) lay(ds.flatMap((d) => giai([d]) ?? []), 'R552')
  lay(doi93(ds) && giai(doi93(ds)), 'R542')
  lay(tanCung(ds) && giai(tanCung(ds)), 'R543')
  lay(doi25(ds) && giai(doi25(ds)), 'R374')
  if (lon || be) {
    const vs = [...new Set(hop(ds).map(giaTri))].sort((p, q) => p - q)
    lay([lon ? vs[0] : vs.at(-1)], rLon); lay([lon ? vs.at(-2) : vs[1]], rLien)
  }
  if (motA && ds.length === 1 && ds[0].loai === 'het' && [3, 9].includes(ds[0].k)) {
    const S = [...khuon].reduce((s, ch) => s + (/\d/.test(ch) ? +ch : 0), 0); lay([S % ds[0].k], 'R548')
  }
  const du = ds.findIndex((d) => d.loai === 'du')
  if (du >= 0) {
    const d = ds[du]
    if (d.r >= 1) lay(giai(ds.map((x, j) => (j === du ? { ...x, r: x.r - 1 } : x))), 'D24')
    if (d.r + 1 < d.k) lay(giai(ds.map((x, j) => (j === du ? { ...x, r: x.r + 1 } : x))), 'D25')
  }
  if (lapSo && ds.some((d) => d.k === 5)) lay(giai(ds.map((d) => (d.k === 5 ? { ...d, f: (n) => n % 10 === 5 } : d))), 'R371')
  if (lapSo && ds.some((d) => d.k === 2)) {     // R373: xét chữ số ĐẦU chẵn thay vì chữ số tận cùng
    const vs = fill.filter((x) => Math.floor(x.n / 10 ** (String(x.n).length - 1)) % 2 === 0 && thoaHet(x.n, ds.filter((d) => d.k !== 2))).map((x) => x.n).sort((p, q) => p - q)
    if (vs.length) lay([lon ? vs.at(-1) : vs[0]], 'R373')
  }
  const an = [...new Set([...khuon].filter((ch) => /[a-z*]/.test(ch)))]
  if (motA || (an.length === 1 && !lon && !be)) {   // một chữ số chưa biết: chữ số lệch ±1, ±2 — chỉ nhận chữ số làm số KHÔNG thoả đề
    const L = an[0], g0 = fill.find((x) => thoaHet(x.n, ds))?.g[L]
    for (const [rule, d] of [['R344', g0 + 1], ['R346', g0 + 2], ['R346', g0 - 2], ['R345', g0 - 1]]) {
      const x = fill.find((y) => y.g[L] === d); if (x && !thoaHet(x.n, ds)) { const v = giaTri(x); ung.push({ v, text: fm(v), rule }) }
    }
  }
  return { dung: { text: c.dap_an, khoa: dung }, nhieu: chon3(dung, ung), ung }
}

// ---------- lập số lớn / bé nhất từ bốn chữ số (cùng máy với khuôn: miền = mọi số lập được) ----------
const hoanVi = (x) => (x.length <= 1 ? [x] : x.flatMap((v, i) => hoanVi([...x.slice(0, i), ...x.slice(i + 1)]).map((p) => [v, ...p])))
function hoLapSo(c) {
  const nd = c.noi_dung, cs = so(nd.match(/bốn chữ số ([$\d ;]+?)(?:\.|,)/)[1]), D = +nd.match(/chia hết cho \$?(\d+)\$?[?.]/)[1]
  const tat = [...new Set(hoanVi(cs).filter((p) => p[0] !== 0).map((p) => +p.join('')))].map((n) => ({ n, g: {} }))
  return giaiKhuon(c, tat, tach([{ k: D, r: 0, loai: 'het' }]), '', true)
}

// ---------- tìm số dư ----------
function hoSoDu(c) {
  const [n, k] = so(c.noi_dung.match(/\$(\d+):(\d+)\$/)[0]), r = n % k, S = [...String(n)].reduce((s, x) => s + +x, 0), ung = []
  const add = (v, rule) => v != null && ung.push({ v, text: `$${v}$`, rule })
  if (k === 3 || k === 9) { add(n % (k === 9 ? 3 : 9), 'R542'); add((n % 10) % k, 'R549'); add(S, 'R551') }
  if (k === 2 || k === 5) { add(n % (k === 2 ? 5 : 2), 'R374'); add(n % 10, 'R550') }
  if (r >= 1) add(r - 1, 'D24'); if (r + 1 < k) add(r + 1, 'D25')
  return { dung: { text: c.dap_an, khoa: r }, nhieu: chon3(r, ung) }
}

// ---------- chia cho nhiều số cùng dư / dư kém 1 ----------
function hoNhieuSoChia(c) {
  const nd = c.noi_dung, ks = so(nd.match(/chia số đó cho ([\d; ]+?) (?:đều|có)/)[1])
  const cung = c.mau === 'cung-du-nho-nhat', rs = cung ? ks.map(() => +nd.match(/đều dư (\d+)/)[1]) : so(nd.match(/lần lượt là ([\d; ]+)/)[1])
  const cs = nd.match(/có (ba|bốn) chữ số/), nCs = cs ? SO_CS[cs[1]] : null, lon = /lớn nhất/.test(nd)
  const [lo, hi] = nCs ? [10 ** (nCs - 1), 10 ** nCs - 1] : [0, 1e6]
  const hopVoi = (idx) => { const r = []; for (let x = lo; x <= hi; x++) if (idx.every((i) => x % ks[i] === rs[i]) && !(cung && x === rs[0])) r.push(x); return r }
  const moi = ks.map((_, i) => i), H = hopVoi(moi), dung = lon ? H.at(-1) : H[0], ung = []
  const add = (v, rule) => v != null && ung.push({ v, text: `$${v}$`, rule })
  for (let i = ks.length - 1; i >= 0; i--) { const h = hopVoi(moi.filter((j) => j !== i)); add(lon ? h.at(-1) : h[0], 'R541') }
  if (cung) add(dung - rs[0], 'R553')
  add(lon ? H.at(-2) : H[1], 'R547')
  if (nCs) add(lon ? H[0] : H.at(-1), 'R546')
  return { dung: { text: c.dap_an, khoa: dung }, nhieu: chon3(dung, ung) }
}

// ---------- họ cấu tạo số: nhiễu máy chung + sửa hình thức ----------
function hoChung(c) {
  const g = chung.get(c.ma_cau); if (!g) return { bo: 'máy chung không sinh được' }
  const d = g.lua_chon.find((x) => x.dung), so1 = (t) => { const m = String(t).replace(/\$/g, '').match(/^(?:[a-zA-Z]\s*=\s*)?(\d+)$/); return m ? +m[1] : null }
  const dung = so1(d.text); if (dung == null) return { bo: 'đáp án không phải một số' }
  const nd = c.noi_dung
  const m = nd.match(/^Tìm (?:một )?số (?:tự nhiên )?có (hai|ba|bốn|năm) chữ số/) || nd.match(/Tìm số \$\\overline\{([a-z]+)\}\$/)
  const nCs = m ? (SO_CS[m[1]] ?? m[1].length) : null, chuSo = /^Tìm \$x\$/.test(nd)
  const hopLe = (v) => v != null && v >= 0 && (!nCs || String(v).length === nCs) && (!chuSo || (v >= 1 && v <= 9))
  const fm = (v) => d.text.replace(/\d+/, String(v))
  if (!hopLe(dung)) return { bo: 'đáp án trái chính khuôn đã đọc' }
  const ung = g.lua_chon.filter((x) => !x.dung).map((x) => ({ v: so1(x.text), text: x.text, rule: x.rule, duong: x.duong_sai })).filter((o) => hopLe(o.v))
  const CHU = { R344: 'tính lệch 1 đơn vị ở kết quả', R346: 'tính lệch 2 đơn vị ở kết quả', R345: 'tính lệch 1 đơn vị ở kết quả, chiều ngược lại (dự phòng)', R343: 'tính gấp đôi giá trị đúng (quên chia đôi ở 1 bước)' }
  for (const [rule, v] of [['R344', dung + 1], ['R346', dung + 2], ['R346', dung - 2], ['R345', dung - 1], ['R343', dung * 2]]) if (hopLe(v)) ung.push({ v, text: fm(v), rule, duong: CHU[rule] })
  return { dung: { text: d.text, khoa: dung }, nhieu: chon3(dung, ung) }
}

const HO = {}
for (const m of ['ab-2-5-9', 'ab-5-9-khac0', 'a-dau-2-5-9', 'ab-2-3-5-lon-be', 'sao-6', 'a-giua-9', 'a-cuoi-3-4', 'viet-them-trai-phai', 'xy-chia-D', 'ab-du-2-5-9', 'a-du-9', 'xy-6-du5', 'duoi-4-8-25-125']) HO[m] = hoKhuon
HO['lon-be-bon-chu-so'] = hoLapSo; HO['tim-so-du'] = hoSoDu; HO['cung-du-nho-nhat'] = HO['du-kem-1'] = hoNhieuSoChia

const DEBUG = a.includes("--debug"); const out = [], bo = []; let vt = 0
for (const c of pool) {
  if (KHONG_MCQ.has(c.mau)) { bo.push({ ma_cau: c.ma_cau, mau: c.mau, bo: 'không làm MCQ (chọn trong danh sách đề cho / liệt kê lập số)' }); continue }
  let k; try { k = (HO[c.mau] ?? hoChung)(c) } catch (e) { k = { bo: 'lỗi đọc đề: ' + e.message } }
  if (DEBUG && !k.nhieu && !k.bo) console.log('BỎ', c.mau, c.noi_dung.slice(0, 110).replace(/\n/g, ' '), '→', c.dap_an, JSON.stringify((k.ung ?? []).map((o) => o.rule + ':' + o.v)))
  if (k.bo || !k.nhieu) { bo.push({ ma_cau: c.ma_cau, mau: c.mau, bo: k.bo ?? 'không đủ 3 đường sai khác nhau' }); continue }
  const vtri = vt++ % 4, lc = [...k.nhieu]; lc.splice(vtri, 0, { text: k.dung.text, dung: true })
  out.push({ ma_cau: c.ma_cau, mau: c.mau, dap_an: 'ABCD'[vtri], lua_chon: lc })
}
writeFileSync(opt('--out'), JSON.stringify(out, null, 1))
const dem = (xs) => xs.reduce((s, x) => ((s[x.mau] = (s[x.mau] || 0) + 1), s), {})
console.log(`Sinh ${out.length} · bỏ ${bo.length}`); console.log('bỏ theo mẫu:', dem(bo))
const ly = {}; for (const b of bo) ly[b.bo] = (ly[b.bo] || 0) + 1; console.log(ly)
const rules = {}; for (const o of out) for (const l of o.lua_chon) if (l.rule) rules[l.rule] = (rules[l.rule] || 0) + 1; console.log('rule:', rules)
