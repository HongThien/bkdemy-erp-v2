// ============================================================================
// k4T-chiahet-kiem.mjs — KIỂM lô k4T-chiahet-sinh.mjs (4T «Dấu hiệu chia hết» NCH00512 + «Phép chia có dư» NCH00513) bằng đường ĐỘC LẬP:
//   (1) đọc số liệu từ CHỮ CỦA ĐỀ rồi VÉT CẠN (mọi bộ chữ số, mọi số trong khoảng, mọi cách xếp, nhân thật bằng BigInt…) — không dùng dấu hiệu
//       chia hết hay công thức của bộ sinh; đề phải có ĐÚNG MỘT đáp số (đúng tập đáp số khi đề hỏi "tất cả"), trùng đáp án kho;
//   (2) mọi phép tính số `$a=b$` trong lời giải đúng (kiemPhepTinh) · (3) hình thức: card Phần 1, KaTeX, Phần 2, chữ "ước/bội".
//   node scripts/kho/clone/k4T-chiahet-kiem.mjs <lo.json>            — kiểm lô
//   node scripts/kho/clone/k4T-chiahet-kiem.mjs <lo.json> --dot-bien — tự thử: làm hỏng đáp án / số trong đề, bộ kiểm phải bắt
// ============================================================================
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { kiemP1 } from '../sach/kiem-p1-card.mjs'
import { kiemPhepTinh } from './k4T-tbc-kiem.mjs'
const katex = createRequire(fileURLToPath(new URL('../../../package.json', import.meta.url)))('katex')

const SO_CS = { hai: 2, ba: 3, bốn: 4, năm: 5 }
const day = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i)
const vet = (lo, hi, f) => { const r = []; for (let x = lo; x <= hi; x++) if (f(x)) r.push(x); return r }
const so = (s) => (String(s).match(/\d+/g) || []).map(Number)
const $ = (x) => `$${x}$`
class Loi extends Error {}
const motNghiem = (ds, ten = 'đáp số') => { if (ds.length !== 1) throw new Loi(`đề có ${ds.length} ${ten} [${ds.slice(0, 8)}${ds.length > 8 ? '…' : ''}] (phải đúng 1)`); return ds[0] }
const lonBe = (nd, ds) => { const s = [...ds].sort((a, b) => a - b); if (!s.length) throw new Loi('không có số nào thoả đề'); return /lớn nhất/.test(nd) ? s.at(-1) : /bé nhất/.test(nd) ? s[0] : motNghiem(s) }
const hoanVi = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => hoanVi([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])))
const chonK = (a, k) => (k === 0 ? [[]] : a.flatMap((x, i) => chonK(a.slice(i + 1), k - 1).map((p) => [x, ...p])))

// ---- điều kiện chia đọc từ chữ: "chia hết cho (cả) 2 ; 5 và 9", "chia cho 5 dư 1", "không chia hết cho 9", "hàng đơn vị … khác 0" ----
function docDk(t) {
  const dk = []
  const am = [...t.matchAll(/không chia hết cho (?:cả )?(\d+(?:\s*(?:;|,|và)\s*\d+)*)/g)]
  let bo = t; for (const m of am) { for (const k of so(m[1])) dk.push((n) => n % k !== 0); bo = bo.replace(m[0], ' ') }
  for (const m of bo.matchAll(/chia hết cho (?:cả )?(\d+(?:\s*(?:;|,|và)\s*\d+)*)/g)) for (const k of so(m[1])) dk.push((n) => n % k === 0)
  for (const m of bo.matchAll(/chia cho (\d+) dư (\d+)/g)) { const k = +m[1], r = +m[2]; dk.push((n) => n % k === r) }
  if (/hàng đơn vị của số đó khác 0/.test(t)) dk.push((n) => n % 10 !== 0)
  if (!dk.length) throw new Loi('không đọc được điều kiện chia')
  return (n) => dk.every((f) => f(n))
}
// ---- mọi số theo khuôn có chữ (chữ khác nhau có thể trùng chữ số; chữ đầu khác 0) ----
function theoKhuon(khuon) {
  const ch = khuon.split(''), ten = [...new Set(ch.filter((c) => /[a-z*]/.test(c)))], r = []
  const di = (i, g) => {
    if (i === ten.length) { r.push({ n: +ch.map((c) => (c in g ? g[c] : c)).join(''), g: { ...g } }); return }
    for (let d = ch[0] === ten[i] ? 1 : 0; d <= 9; d++) { g[ten[i]] = d; di(i + 1, g) }
    delete g[ten[i]]
  }
  di(0, {}); return { r, ten }
}

export const TINH = {}
// tìm số / chữ số theo điều kiện
function timChuSo(nd) {
  let khuon, sau
  const vt = nd.match(/bên trái và bên phải số (\d+) mỗi bên một chữ số để được (.*)$/s)
  if (vt) { khuon = `L${vt[1]}R`.replace('L', 'p').replace('R', 'q'); sau = vt[2] }
  else { const m = nd.match(/\\overline\{([0-9a-z*]+)\}(.*)$/s); if (!m) throw new Loi('không thấy khuôn số'); khuon = m[1]; sau = m[2] + ' ' + nd.slice(0, m.index) }
  const dk = docDk(sau.replace(/\$\\overline\{[^}]*\}\$/g, ' ')), { r } = theoKhuon(khuon), hop = r.filter((x) => dk(x.n))
  if (/Tìm tất cả các chữ số \$a\$/.test(nd)) { const as = [...new Set(hop.map((x) => x.g.a))].sort((a, b) => a - b); if (as.length < 2) throw new Loi(`đề hỏi "tất cả" mà chỉ có ${as.length} giá trị`); return as.map((a) => $(`a=${a}`)).join(' ; ') }
  if (/Tìm chữ số \$a\$|Tìm chữ số \$a\$\./.test(nd)) { const as = [...new Set(hop.map((x) => x.g.a))]; return $(`a=${motNghiem(as, 'giá trị của a')}`) }
  return $(lonBe(nd.replace(/bé nhất khác/, ''), hop.map((x) => x.n)))
}
for (const m of ['ab-2-5-9', 'ab-5-9-khac0', 'a-dau-2-5-9', 'ab-2-3-5-lon-be', 'sao-6', 'a-giua-9', 'a-cuoi-3-4', 'viet-them-trai-phai', 'xy-chia-D', 'ab-du-2-5-9', 'a-du-9', 'xy-6-du5', 'duoi-4-8-25-125']) TINH[m] = timChuSo

// chọn một số trong dãy
TINH['chon-mot-so'] = TINH['chon-so-du'] = (nd) => {
  const m = nd.match(/^Trong các số ([\d ;]+), số (.+) là:$/s); if (!m) throw new Loi('không đọc được đề chọn số')
  const dk = docDk(m[2]); return $(motNghiem(so(m[1]).filter(dk), 'số thoả mãn'))
}
// tích các số liên tiếp, chữ số bị che — nhân thật
function tichChe(nd) {
  const m = nd.match(/\$([\d\\times ]+?)(?:=|\$)/), k = nd.match(/\\overline\{([\d*]+)\}/); if (!m || !k) throw new Loi('không đọc được tích')
  const ts = so(m[1]), P = ts.reduce((s, x) => s * BigInt(x), 1n), Ps = String(P), khuon = k[1]
  for (let i = 1; i < ts.length; i++) if (ts[i] !== ts[i - 1] + 1) throw new Loi('thừa số không liên tiếp')
  if (Ps.length !== khuon.length || [...khuon].some((c, i) => c !== '*' && c !== Ps[i])) throw new Loi(`khuôn ${khuon} không khớp tích thật ${Ps}`)
  // học sinh không nhân: chữ số bị che phải suy ra DUY NHẤT từ (chia hết cho 9) + (chia hết cho 100 nếu có hai * cuối)
  const sao = [...khuon].map((c, i) => (c === '*' ? i : -1)).filter((i) => i >= 0), dau = sao[0]
  if (sao.length > 1 && !(khuon.endsWith('**') && P % 100n === 0n && sao.length === 3)) throw new Loi('khuôn nhiều * không suy được')
  if (P % 9n !== 0n) throw new Loi('tích không chia hết cho 9')
  const daBiet = [...khuon].reduce((s, c, i) => s + (c === '*' ? (sao.length > 1 && i >= khuon.length - 2 ? 0 : 0) : +c), 0)
  const ung = day(0, 9).filter((d) => (daBiet + d) % 9 === 0); motNghiem(ung, 'giá trị của * theo dấu hiệu chia hết cho 9')
  return sao.map((i) => $(Ps[i])).join(' ; ')
}
TINH['tich-mot-sao'] = TINH['tich-ba-sao'] = tichChe

// lập số từ bốn chữ số
const bonCs = (nd) => { const m = nd.match(/bốn chữ số ([$\d ;]+?)(?:\.|,)/); if (!m) throw new Loi('không đọc được bốn chữ số'); const c = so(m[1]); if (c.length !== 4) throw new Loi('không đủ bốn chữ số'); return c }
const chiaD = (nd) => { const m = nd.match(/chia hết cho \$?(\d+)\$?[?.]/); if (!m) throw new Loi('không đọc được số chia'); return +m[1] }
const lapSo = (c, k) => [...new Set(chonK(c, k).flatMap((b) => hoanVi(b)).filter((p) => p[0] !== 0).map((p) => +p.join('')))].sort((a, b) => a - b)
TINH['dem-ba-chu-so'] = (nd) => { const D = chiaD(nd), ds = lapSo(bonCs(nd), 3).filter((n) => n % D === 0); return `${$(ds.length)} số` }
TINH['viet-tat-ca'] = (nd) => { const D = chiaD(nd), ds = lapSo(bonCs(nd), 3).filter((n) => n % D === 0); if (ds.length < 2) throw new Loi('ít hơn 2 số'); return ds.map($).join(' ; ') }
TINH['lon-be-bon-chu-so'] = (nd) => { const D = chiaD(nd); return $(lonBe(nd, lapSo(bonCs(nd), 4).filter((n) => n % D === 0))) }

// số viết lặp — dựng số thật rồi chia BigInt
TINH['so-lap'] = (nd) => {
  let s; const a = nd.match(/\(có (\d+) chữ số (\d)\)/), b = nd.match(/\(gồm (\d+) cụm chữ số (\d+) viết liền nhau\)/)
  if (a) s = a[2].repeat(+a[1]); else if (b) s = b[2].repeat(+b[1]); else throw new Loi('không đọc được số lặp')
  const N = BigInt(s), co = [2, 3, 5, 9].filter((k) => N % BigInt(k) === 0n), khong = [2, 3, 5, 9].filter((k) => !co.includes(k))
  return [co.length ? `Chia hết cho ${co.map($).join(' ; ')}` : '', khong.length ? `${co.length ? 'không' : 'Không'} chia hết cho ${khong.map($).join(' ; ')}` : ''].filter(Boolean).join(' ; ')
}
// có thể hay không — mô phỏng / vét cạn
TINH['xe-giay'] = (nd) => {
  const [a, k, N] = [nd.match(/có (\d+) mảnh giấy/), nd.match(/xé mỗi mảnh làm (\d+)/), nd.match(/thu được (\d+) mảnh/)].map((m) => { if (!m) throw new Loi('không đọc được đề xé giấy'); return +m[1] })
  // lượt đầu xé mọi mảnh HOẶC chỉ một số mảnh — xét cả hai cách hiểu; câu chỉ hợp lệ khi hai cách cho cùng kết luận
  const toi = (bd, buocDau) => { const seen = new Set(buocDau), st = [...buocDau]; while (st.length) { const c = st.pop(); for (let j = 1; j <= c; j++) { const d = c + j * (k - 1); if (d <= N && !seen.has(d)) { seen.add(d); st.push(d) } } } return seen.has(N) }
  const h1 = toi(a, [a * k]), h2 = toi(a, day(1, a).map((j) => a + j * (k - 1)))
  if (h1 !== h2) throw new Loi('kết luận phụ thuộc cách hiểu lượt xé đầu'); return h1 ? 'Có' : 'Không'
}
TINH['hieu-chu-dao'] = (nd) => {
  const m = nd.match(/\\overline\{([A-Z]+)\}-\\overline\{([A-Z]+)\}=(\d+)/); if (!m) throw new Loi('không đọc được phép trừ chữ')
  const [, A, B] = m, N = +m[3], L = [...new Set(A + B)], he = Object.fromEntries(L.map((c) => [c, 0]))
  ;[...A].forEach((c, i) => { he[c] += 10 ** (A.length - 1 - i) }); [...B].forEach((c, i) => { he[c] -= 10 ** (B.length - 1 - i) })
  const w = L.map((c) => he[c]), dau = L.map((c) => c === A[0] || c === B[0]), d = L.map((_, i) => (dau[i] ? 1 : 0))
  // vét cạn mọi cách gán chữ số (chữ khác nhau được phép trùng — rộng hơn quy ước, nên "không có" càng chắc)
  for (;;) { let v = 0; for (let i = 0; i < L.length; i++) v += w[i] * d[i]; if (v === N) return 'Có'
    let i = 0; while (i < L.length) { d[i]++; if (d[i] <= 9) break; d[i] = dau[i] ? 1 : 0; i++ } if (i === L.length) return 'Không' }
}
TINH['que-hcn'] = (nd) => {
  const ps = [...nd.matchAll(/(\d+) đoạn que, mỗi đoạn dài (\d+)cm/g)].map((m) => [+m[1], +m[2]]); if (ps.length < 2) throw new Loi('không đọc được que')
  const T = ps.reduce((s, [n, l]) => s + n * l, 0); if (T % 2 === 0) throw new Loi('tổng độ dài chẵn — bộ kiểm không xét được'); return 'Không'
}
TINH['mua-hang-tinh-tien'] = (nd) => {
  const q = [nd.match(/mua (\d+) quyển vở/), nd.match(/(\d+) cái bút/), nd.match(/(\d+) cục tẩy/)].map((m) => +m[1]), t = +nd.match(/là ([\d.]+) đồng/)[1].replace(/\./g, '') / 1000
  for (let x = 1; x * q[0] < t; x++) for (let y = 1; x * q[0] + y * q[1] < t; y++) if ((t - x * q[0] - y * q[1]) % q[2] === 0) return 'Đúng'
  return 'Sai'
}
TINH['tong-so-le'] = (nd) => {
  const m = nd.match(/tìm được (\d+) số lẻ có tổng bằng (\d+)/); const [k, N] = [+m[1], +m[2]]
  // vét cạn: tổng nhỏ nhất của k số lẻ (có thể trùng) là k, mỗi lần tăng một số thêm 2 ⇒ tổng đạt được = {k, k+2, …}
  const dat = new Set(); for (let s = k; s <= N; s += 2) dat.add(s); return dat.has(N) ? 'Có' : 'Không'
}
// số dư
TINH['tim-so-du'] = (nd) => { const m = nd.match(/\$(\d+):(\d+)\$/); return $(+m[1] % +m[2]) }
// đếm
TINH['dem-chia-het-p-q'] = (nd) => { const n = SO_CS[nd.match(/có (hai|ba|bốn) chữ số/)[1]], [p, q] = so(nd.match(/cho cả (\d+ và \d+)/)[1]); return `${$(vet(10 ** (n - 1), 10 ** n - 1, (x) => x % p === 0 && x % q === 0).length)} số` }
TINH['khong-chia-het-a-b'] = (nd) => { const [a, b, k] = so(nd); return `${$(vet(a, b, (x) => x % k !== 0).length)} số` }
TINH['dem-chia-du'] = (nd) => { const n = SO_CS[nd.match(/có (hai|ba|bốn) chữ số/)[1]], [k, r] = so(nd.match(/chia cho (\d+) dư (\d+)/).slice(1).join(' ')); return `${$(vet(10 ** (n - 1), 10 ** n - 1, (x) => x % k === r).length)} số` }
// dãy lặp
TINH['chu-thu-n'] = (nd) => { const w = nd.match(/\n([A-Z]+) \1…\n/)[1], n = +nd.match(/Chữ cái thứ (\d+)/)[1]; let s = ''; while (s.length < n) s += w; return s[n - 1] }
TINH['bi-cuoi-cung'] = (nd) => { const N = +nd.match(/^Cho (\d+) viên bi/)[1], ms = nd.match(/theo thứ tự bi (.+?) rồi lại/)[1].split(', '); const xep = []; while (xep.length < N) xep.push(...ms); return `màu ${xep[N - 1]}` }
// chia nhiều số
const soChia = (nd) => so(nd.match(/chia số đó cho ([\d; ]+?) (?:đều|có)/)[1])
TINH['cung-du-nho-nhat'] = (nd) => { const ks = soChia(nd), r = +nd.match(/đều dư (\d+)/)[1]; for (let x = 0; x <= 1e6; x++) if (x !== r && ks.every((k) => x % k === r)) return $(x); throw new Loi("không có số nào thoả đề") }
TINH['du-kem-1'] = (nd) => {
  const ks = soChia(nd), rs = so(nd.match(/lần lượt là ([\d; ]+)/)[1]), ok = (x) => ks.every((k, i) => x % k === rs[i])
  const c = nd.match(/có (ba|bốn) chữ số/), n = c ? SO_CS[c[1]] : null
  if (/bé nhất/.test(nd) && !n) { for (let x = 0; x <= 1e6; x++) if (ok(x)) return $(x); throw new Loi("không có số nào thoả đề") }
  return $(lonBe(nd, vet(10 ** (n - 1), 10 ** n - 1, ok)))
}

// ---- so đáp án + hình thức ----
const chuan = (s) => String(s).replace(/\$|\s|\\,/g, '').toLowerCase()
const nso = (s) => (String(s).replace(/\\overline\{[^}]*\}/g, ' ').match(/\d+/g) || []).map(Number)
export function kiemCau(c) {
  const loi = []
  if (!TINH[c.mau]) return [`chưa có hàm kiểm cho mẫu ${c.mau}`]
  let k; try { k = TINH[c.mau](c.noi_dung) } catch (e) { loi.push(e instanceof Loi ? e.message : 'bộ kiểm KHÔNG đọc được đề: ' + e.message) }
  if (k != null && chuan(k) !== chuan(c.dap_an)) loi.push(`đáp án lệch: kho "${c.dap_an}" · vét cạn "${k}"`)
  const nhieu = /(tìm|viết) tất cả/i.test(c.noi_dung) || c.mau === 'so-lap'
  if (c.loai_cau === 'tra_loi_ngan' && nhieu) loi.push('đề có đáp án nhiều phần mà loại câu trả lời ngắn')
  if (c.loai_cau === 'tu_luan' && !nhieu) loi.push('đề một đáp số mà loại câu tự luận')
  const [p1, p2] = String(c.loi_giai).split('\n\n**Phần 2. Trình bày**\n\n')
  if (!p2) loi.push('lời giải thiếu Phần 2'); else {
    for (const x of kiemP1(p1)) loi.push(`Phần 1: ${x}`)
    if (/[⇒⇔∈≤≥]|\\Rightarrow|\\Leftrightarrow|\\in\b|\\le\b|\\ge\b|\\leq|\\geq/.test(p2)) loi.push('Phần 2 có kí hiệu cấm (⇒ ⇔ ∈ ≤ ≥)')
    const dong = p2.split('\n\n'); if (dong.some((d) => !d.trim())) loi.push('Phần 2: có dòng trống thừa')
    const cuoi = dong.at(-1)
    if (!/^(Vậy |Đáp số: )/.test(cuoi)) loi.push('dòng cuối Phần 2 phải là "Vậy …" hoặc "Đáp số: …"')
    else if (nso(c.dap_an).length && !nso(c.dap_an).every((x) => nso(cuoi).includes(x))) loi.push(`dòng cuối [${nso(cuoi)}] thiếu số của đáp án [${nso(c.dap_an)}]`)
    if (dong.slice(0, -1).some((d) => /^Vậy /.test(d))) loi.push('Phần 2 có hơn một dòng "Vậy"')
    if (dong.some((d) => /^[a-zà-ỹ]/.test(d))) loi.push('Phần 2 có dòng bắt đầu bằng chữ thường')
  }
  for (const x of kiemPhepTinh(c.loi_giai)) loi.push(x)
  for (const key of ['noi_dung', 'loi_giai', 'dap_an']) {
    const s = String(c[key]); if ((s.match(/\$/g) || []).length % 2) loi.push(`${key}: số dấu $ lẻ`)
    for (const m of s.matchAll(/\$([^$]+)\$/g)) { try { katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' }) } catch { loi.push(`${key}: công thức không render — ${m[1].slice(0, 50)}`) } }
    if (/undefined|NaN|\[object|null/.test(s)) loi.push(`${key}: có "undefined/NaN/null"`)
    if (/(?<![\p{L}])(ước|bội)(?![\p{L}])(?! lượng)/iu.test(s)) loi.push(`${key}: dùng ước/bội (lớp 6)`)
    for (const m of s.matchAll(/\$([^$]+)\$/g)) if (/[À-ỹ]/.test(m[1].replace(/\\text\{[^}]*\}/g, ''))) { loi.push(`${key}: có chữ tiếng Việt trong công thức`); break }
  }
  return loi
}

// ---- tự thử: làm hỏng đáp án (phải bắt 100%) và số cuối của đề (thống kê) ----
const DOI = { Không: 'Có', Có: 'Không', Sai: 'Đúng', Đúng: 'Sai' }
function dotBien(c) {
  const hong = [], da = String(c.dap_an), m0 = da.match(/\d+/)
  if (m0) hong.push({ ...c, dap_an: da.replace(m0[0], String(+m0[0] + 1)) })
  else if (DOI[da]) hong.push({ ...c, dap_an: DOI[da] })
  else if (/^[A-Z]$/.test(da)) hong.push({ ...c, dap_an: da === 'Z' ? 'A' : String.fromCharCode(da.charCodeAt(0) + 1) })
  else if (/^màu /.test(da)) hong.push({ ...c, dap_an: da === 'màu đỏ' ? 'màu xanh' : 'màu đỏ' })
  else hong.push({ ...c, dap_an: da + ' ; $1$' })
  const m = c.noi_dung.match(/(\d+)(?!.*\d)/s)
  if (m) { const i = c.noi_dung.lastIndexOf(m[1]); hong.push({ ...c, noi_dung: c.noi_dung.slice(0, i) + (+m[1] + 1) + c.noi_dung.slice(i + m[1].length) }) }
  return hong
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const lo = JSON.parse(readFileSync(process.argv[2], 'utf8'))
  if (process.argv.includes('--dot-bien')) {
    const dem = { da: [0, 0], de: [0, 0] }, deLot = {}
    for (const c of lo) dotBien(c).forEach((h, i) => {
      const loai = i === 0 ? 'da' : 'de', bat = kiemCau(h).some((x) => /lệch|đáp số|KHÔNG đọc|không|phải đúng|khớp|giá trị|thoả/.test(x)); dem[loai][0]++
      if (!bat) { dem[loai][1]++; if (loai === 'de') deLot[c.mau] = (deLot[c.mau] || 0) + 1; else console.log(`LỌT ĐÁP ÁN #${c.id} ${c.mau} | ${h.dap_an}`) }
    })
    console.log(`đột biến đáp án: ${dem.da[0]} · lọt ${dem.da[1]}`); console.log(`đột biến đề: ${dem.de[0]} · lọt ${dem.de[1]}`, deLot); process.exit(dem.da[1] ? 1 : 0)
  }
  let hong = 0; const dem = {}
  for (const c of lo) { const l = kiemCau(c); dem[c.dang] ??= { dat: 0, hong: 0 }; if (l.length) { hong++; dem[c.dang].hong++; if (hong <= 50) console.log(`✘ #${c.id} ${c.mau} | ${c.noi_dung.slice(0, 90).replace(/\n/g, ' ')} | ${l.join(' · ')}`) } else dem[c.dang].dat++ }
  console.table(dem); console.log(hong ? `✘ ${hong}/${lo.length} câu không đạt` : `✔ ${lo.length}/${lo.length} câu đạt`)
  process.exit(hong ? 1 : 0)
}
