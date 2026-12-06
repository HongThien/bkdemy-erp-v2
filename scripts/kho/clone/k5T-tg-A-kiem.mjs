// ============================================================================
// k5T-tg-A-kiem.mjs — BỘ KIỂM ĐỘC LẬP cho lô kho-rules/dai/clone/k5T-tg-A.json (trạm A, Thùy 06/12, chuyên đề NCH00664):
//   NDB03021 · NDB03022 · NDB03023 · NDB03024 · NDB03031 (bài lời văn, không hình).
// Không import gì từ bộ sinh. Với từng câu:
//   (1) ĐỌC LẠI ĐỀ TỪ CHỮ theo mẫu `c.mau` (regex trên câu chữ: tên hình, số đo, đơn vị, tỉ số, phần trăm, đề hỏi gì)
//   (2) GIẢI LẠI bằng phân số BigInt (đổi mọi độ dài về cm) — NDB03021 tự phân loại lại tam giác / hình thang từ số đo — rồi so `dap_an`
//   (3) tính lại MỌI chuỗi a=b=c trong Phần 2 (× : + − ngoặc, \dfrac, \%), dòng "Đổi:" kiểm hệ số đổi đơn vị;
//       các kết quả trung gian giải được (cạnh thứ ba, chiều cao, tổng hai đáy…) phải có dòng Phần 2 tính ra
//   (4) "Đáp số:" = dap_an · khuôn hai phần · 3–6 bước · ký hiệu cấm lớp 5 · $ chẵn · không dấu chấm thập phân · hinh = null
//   (5) SƠ ĐỒ (luật 5T (b)(c) [09/10]): mẫu tổng–hiệu / tổng–tỉ / hiệu–tỉ BẮT BUỘC có so_do, mẫu khác không được có; so_do ⇔ dòng "Ta có sơ đồ:";
//       veSoDo dựng được; số phần / đoạn thêm / nhãn tổng-hiệu / giá trị 1 phần khớp ĐỀ; nhãn là dữ kiện đề cho hoặc đã tính ở dòng trước;
//       tieu_de ≤ 40 ký tự; mô tả bằng lời trong ngoặc khớp so_do; sơ đồ đứng ngay trước bước số phần / dòng tìm số bé
//   node scripts/kho/clone/k5T-tg-A-kiem.mjs [kho-rules/dai/clone/k5T-tg-A.json] [--tu-thu]
//   (--tu-thu: cố tình làm sai mọi câu — đổi đáp án, đổi số trong đề, đổi kết quả / toán hạng từng dòng Phần 2, chèn ký hiệu cấm — đếm số lỗi bắt được)
// ============================================================================
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { veSoDo } from '../so-do-doan-thang.mjs'                 // công cụ vẽ dùng chung (không phải bộ sinh) — sơ đồ phải dựng được

// ── phân số ──────────────────────────────────────────────────────────────────────────────────────────────────────
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a }
const F = (n, d = 1n) => { if (d === 0n) throw new Error('chia cho 0'); if (d < 0n) { n = -n; d = -d } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g } }
const cong = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d), tru = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d)
const nhan = (a, b) => F(a.n * b.n, a.d * b.d), chia = (a, b) => F(a.n * b.d, a.d * b.n)
const bang = (a, b) => a.n === b.n && a.d === b.d, duong = (a) => a.n > 0n, nhoHon = (a, b) => a.n * b.d < b.n * a.d
const N = (k) => F(BigInt(k)), HAI = N(2), TRAM = N(100)
/** "12,5" → 25/2 */
function so(s) { const m = /^(\d+)(?:,(\d+))?$/.exec(String(s).trim()); if (!m) throw new Error(`không đọc được số "${s}"`); const tp = m[2] ?? ''; return F(BigInt(m[1] + tp), 10n ** BigInt(tp.length)) }
const isqrt = (n) => { if (n < 2n) return n; let x = n, y = (x + 1n) / 2n; while (y < x) { x = y; y = (x + n / x) / 2n } return x }
const can2 = (f) => { const a = isqrt(f.n), b = isqrt(f.d); return a * a === f.n && b * b === f.d ? F(a, b) : null }
/** phân số → chữ "12,5" (mẫu phải là ước của 100) */
function chu(f) { if (100n % f.d !== 0n) throw new Error(`số ${f.n}/${f.d} không viết gọn được thành số thập phân ≤ 2 chữ số`); const v = f.n * (100n / f.d), nguyen = v / 100n, du = v % 100n; return du === 0n ? `${nguyen}` : `${nguyen},${String(du).padStart(2, '0').replace(/0$/, '')}` }
const HS = { cm: 1n, dm: 10n, m: 100n }
const dai = (s, u) => nhan(so(s), F(HS[u]))                     // độ dài về cm
const dtich = (s, u) => nhan(so(s), F(HS[u] * HS[u]))           // diện tích về cm²
const vePs = (p, q) => F(BigInt(p), BigInt(q))
const khoa = (s) => [...s].sort().join('')

// ── tính lại một biểu thức LaTeX lớp 5 ───────────────────────────────────────────────────────────────────────────
function tinh(bt) {
  const tk = []; let s = bt.replace(/\s+/g, '')
  while (s.length) {
    let m
    if ((m = /^\\dfrac\{(\d+)\}\{(\d+)\}/.exec(s))) tk.push({ v: F(BigInt(m[1]), BigInt(m[2])) })
    else if ((m = /^(\d+(?:,\d+)?)(\\%)?/.exec(s))) tk.push({ v: m[2] ? chia(so(m[1]), TRAM) : so(m[1]) })
    else if ((m = /^\\times/.exec(s))) tk.push({ o: '*' })
    else if ((m = /^[:+\-()]/.exec(s))) tk.push({ o: m[0] })
    else throw new Error(`ký hiệu lạ trong phép tính: "${s.slice(0, 14)}"`)
    s = s.slice(m[0].length)
  }
  let i = 0
  const nguyenTo = () => { const t = tk[i++]; if (!t) throw new Error('phép tính cụt'); if (t.v) return t.v; if (t.o === '(') { const v = tong(); if (tk[i++]?.o !== ')') throw new Error('thiếu ngoặc đóng'); return v } throw new Error('phép tính sai cú pháp') }
  const tich = () => { let v = nguyenTo(); while (tk[i]?.o === '*' || tk[i]?.o === ':') { const o = tk[i++].o, w = nguyenTo(); v = o === '*' ? nhan(v, w) : chia(v, w) } return v }
  const tong = () => { let v = tich(); while (tk[i]?.o === '+' || tk[i]?.o === '-') { const o = tk[i++].o, w = tich(); v = o === '+' ? cong(v, w) : tru(v, w) } return v }
  const v = tong(); if (i !== tk.length) throw new Error('phép tính thừa ký hiệu'); return v
}

// ── đọc đề theo mẫu, giải lại ───────────────────────────────────────────────────────────────────────────────────
const NUM = '(\\d+(?:,\\d+)?)', U = '(cm|dm|m)', SV = `\\$${NUM}\\\\,${U}\\^2\\$`, PS = '\\$\\\\dfrac\\{(\\d+)\\}\\{(\\d+)\\}\\$', PT = `\\$${NUM}\\\\%\\$`
const D_ = (v) => ({ loai: 'D', v }), S_ = (v) => ({ loai: 'S', v })
/** mỗi bộ đọc trả { dap: [D_/S_ | {loai:'chu', chu}], tg: [kết quả trung gian phải có dòng tính], dv: [đơn vị trong đề], loi: [] } */
const DOC = {
  // ── NDB03021 ──
  nb_tg_chu_vi(nd, loi) {
    const mN = /^Tam giác ([A-Z]{3}) có chu vi /.exec(nd), mP = new RegExp(`chu vi ${NUM} ${U}`).exec(nd); if (!mN || !mP) return loi.push('không đọc được tên / chu vi tam giác')
    const ten = mN[1], P = dai(mP[1], mP[2]), canh = [ten[0] + ten[1], ten[1] + ten[2], ten[0] + ten[2]].map(khoa), dv = [mP[2]], len = {}
    const laCanh = (x) => canh.includes(khoa(x))
    const mV2 = new RegExp(`cạnh ([A-Z]{2}) dài ${NUM} ${U}, hai cạnh còn lại ([A-Z]{2}) và ([A-Z]{2}) dài bằng nhau`).exec(nd)
    const tg = []
    if (mV2) {
      if (![mV2[1], mV2[4], mV2[5]].every(laCanh) || new Set([mV2[1], mV2[4], mV2[5]].map(khoa)).size !== 3) loi.push('tên ba cạnh không khớp tên tam giác')
      dv.push(mV2[3]); const a = dai(mV2[2], mV2[3]), t = tru(P, a), s = chia(t, HAI)
      len[khoa(mV2[1])] = a; len[khoa(mV2[4])] = s; len[khoa(mV2[5])] = s; tg.push(D_(t), D_(s))
    } else {
      const ms = [...nd.matchAll(new RegExp(`cạnh ([A-Z]{2}) dài ${NUM} ${U}`, 'g'))]
      if (ms.length !== 2 || !/và tam giác không có góc vuông/.test(nd)) return loi.push('không đọc được hai cạnh + "không có góc vuông"')
      for (const m of ms) { if (!laCanh(m[1])) loi.push(`cạnh ${m[1]} không thuộc tam giác`); len[khoa(m[1])] = dai(m[2], m[3]); dv.push(m[3]) }
      const con = canh.filter((k) => !(k in len)); if (con.length !== 1) return loi.push('hai cạnh cho trùng nhau')
      len[con[0]] = tru(P, cong(len[canh.find((k) => k !== con[0])], len[canh.filter((k) => k !== con[0])[1]])); tg.push(D_(len[con[0]]))
    }
    const [x, y, z] = canh.map((k) => len[k]); if (![x, y, z].every((v) => v && duong(v))) return loi.push('cạnh không dương')
    if (!(nhoHon(x, cong(y, z)) && nhoHon(y, cong(x, z)) && nhoHon(z, cong(x, y)))) loi.push('ba cạnh không lập được tam giác')
    const bp = (v) => nhan(v, v); const [p, q, r] = [x, y, z].sort((a, b) => (nhoHon(a, b) ? -1 : 1))
    if (/không có góc vuông/.test(nd) && bang(cong(bp(p), bp(q)), bp(r))) loi.push('đề nói "không có góc vuông" nhưng ba cạnh lập tam giác vuông')
    let kl
    if (bang(x, y) && bang(y, z)) kl = 'Tam giác đều'
    else { const cap = canh.flatMap((k1, i) => canh.slice(i + 1).map((k2) => [k1, k2])).find(([k1, k2]) => bang(len[k1], len[k2])); kl = cap ? `Tam giác cân tại $${[...cap[0]].find((c) => cap[1].includes(c))}$` : 'Tam giác thường' }
    return { dap: [{ loai: 'chu', chu: kl }], tg, dv }
  },
  nb_tg_vuong(nd, loi) {
    const mN = /^Tam giác ([A-Z]{3}) vuông tại ([A-Z])/.exec(nd); if (!mN) return loi.push('không đọc được "Tam giác … vuông tại …"')
    const ten = mN[1], R = mN[2]; if (!ten.includes(R)) return loi.push('đỉnh góc vuông không thuộc tam giác')
    const laCGV = (s) => s.length === 2 && s.includes(R) && [...s].every((c) => ten.includes(c)) && s[0] !== s[1]
    const len = {}, dv = [], tg = []
    let m
    if ((m = new RegExp(`tổng độ dài hai cạnh góc vuông ([A-Z]{2}) và ([A-Z]{2}) là ${NUM} ${U} và hai cạnh này dài bằng nhau`).exec(nd))) {
      if (!laCGV(m[1]) || !laCGV(m[2]) || khoa(m[1]) === khoa(m[2])) loi.push('hai cạnh góc vuông không khớp đỉnh góc vuông')
      const l = chia(dai(m[3], m[4]), HAI); len[khoa(m[1])] = l; len[khoa(m[2])] = l; dv.push(m[4]); tg.push(D_(l))
    } else if ((m = new RegExp(`cạnh ([A-Z]{2}) dài ${NUM} ${U}, cạnh ([A-Z]{2}) ngắn hơn cạnh ([A-Z]{2}) ${NUM} ${U}`).exec(nd))) {
      if (!laCGV(m[1]) || !laCGV(m[4]) || khoa(m[5]) !== khoa(m[1]) || khoa(m[1]) === khoa(m[4])) loi.push('tên cạnh góc vuông không khớp')
      len[khoa(m[1])] = dai(m[2], m[3]); len[khoa(m[4])] = tru(len[khoa(m[1])], dai(m[6], m[7])); dv.push(m[3], m[7]); tg.push(D_(len[khoa(m[4])]))
    } else if ((m = new RegExp(`cạnh ([A-Z]{2}) dài ${NUM} ${U}, cạnh ([A-Z]{2}) bằng ${PS} cạnh ([A-Z]{2})`).exec(nd))) {
      if (!laCGV(m[1]) || !laCGV(m[4]) || khoa(m[7]) !== khoa(m[1]) || khoa(m[1]) === khoa(m[4])) loi.push('tên cạnh góc vuông không khớp')
      len[khoa(m[1])] = dai(m[2], m[3]); len[khoa(m[4])] = nhan(len[khoa(m[1])], vePs(m[5], m[6])); dv.push(m[3]); tg.push(D_(len[khoa(m[4])]))
    } else return loi.push('không đọc được dữ kiện hai cạnh góc vuông')
    const vals = Object.values(len); if (vals.length !== 2 || !vals.every(duong)) return loi.push('cạnh góc vuông không dương')
    const mb = /Đường cao hạ từ ([A-Z]) xuống cạnh ([A-Z]{2}) là đoạn nào\? Đường cao đó dài bao nhiêu (xăng-ti-mét|đề-xi-mét|mét)\?/.exec(nd); if (!mb) return loi.push('không đọc được ý b')
    const Q = mb[1]; if (Q === R || !ten.includes(Q) || !laCGV(mb[2]) || mb[2].includes(Q)) loi.push('ý b: đường cao hỏi không phải từ một đầu cạnh góc vuông xuống cạnh góc vuông kia')
    const u = dv[0], h = len[khoa(Q + R)]; if (!h) return loi.push('ý b: không xác định được đường cao')
    if ({ cm: 'xăng-ti-mét', dm: 'đề-xi-mét', m: 'mét' }[u] !== mb[3]) loi.push('ý b hỏi đơn vị khác đề')
    const loai = bang(vals[0], vals[1]) ? 'vuông cân' : 'vuông'
    return { dap: [{ loai: 'chu', chu: `a) tam giác ${loai}; b) đoạn $${Q}${R}$, dài $${chu(chia(h, F(HS[u])))}$ ${u}` }], tg, dv }
  },
  nb_th_chu_vi(nd, loi) {
    const m0 = new RegExp(`^Hình thang ([A-Z]{4}) có hai đáy ([A-Z]{2}) và ([A-Z]{2}), chu vi ${NUM} ${U}\\. Biết đáy ([A-Z]{2}) dài ${NUM} ${U}, đáy ([A-Z]{2}) dài ${NUM} ${U}, cạnh bên ([A-Z]{2}) dài ${NUM} ${U} và không có cạnh bên nào vuông góc với hai đáy\\.`).exec(nd)
    if (!m0) return loi.push('không đọc được câu dữ kiện hình thang')
    const t = m0[1], d1 = khoa(t[0] + t[1]), d2 = khoa(t[2] + t[3]), b1 = khoa(t[0] + t[3]), b2 = khoa(t[1] + t[2])
    if (new Set([khoa(m0[2]), khoa(m0[3])]).size !== 2 || ![d1, d2].includes(khoa(m0[2])) || ![d1, d2].includes(khoa(m0[3]))) loi.push('hai đáy không khớp tên hình thang')
    if (![khoa(m0[6]), khoa(m0[9])].every((k) => [d1, d2].includes(k)) || khoa(m0[6]) === khoa(m0[9])) loi.push('đáy cho số đo không khớp')
    if (![b1, b2].includes(khoa(m0[12]))) loi.push('cạnh bên cho không phải cạnh bên')
    const P = dai(m0[4], m0[5]), a = dai(m0[7], m0[8]), b = dai(m0[10], m0[11]), c = dai(m0[13], m0[14]), d = tru(P, cong(cong(a, b), c))
    if (!duong(d)) return loi.push('cạnh bên còn lại không dương')
    const e = nhoHon(a, b) ? tru(b, a) : tru(a, b); if (!duong(e)) loi.push('hai đáy bằng nhau (là hình bình hành)')
    const hieuBen = nhoHon(c, d) ? tru(d, c) : tru(c, d)
    if (!(nhoHon(hieuBen, e) && nhoHon(e, cong(c, d)))) loi.push('bốn cạnh không dựng được hình thang')
    const bp = (v) => nhan(v, v)
    if (bang(cong(bp(c), bp(e)), bp(d)) || bang(cong(bp(d), bp(e)), bp(c))) loi.push('đề nói không có cạnh bên vuông góc nhưng số đo cho hình thang vuông')
    return { dap: [{ loai: 'chu', chu: bang(c, d) ? 'Hình thang cân' : 'Hình thang thường' }], tg: [D_(d)], dv: [m0[5], m0[8], m0[11], m0[14]] }
  },
  nb_th_vuong(nd, loi) {
    const m0 = new RegExp(`^Hình thang ([A-Z]{4}) có hai đáy ([A-Z]{2}) và ([A-Z]{2}), cạnh bên ([A-Z]{2}) vuông góc với hai đáy\\. Biết đáy ([A-Z]{2}) dài ${NUM} ${U}, đáy ([A-Z]{2}) dài ${NUM} ${U} và (.+?)\\.\\n`).exec(nd)
    if (!m0) return loi.push('không đọc được câu dữ kiện hình thang vuông')
    const t = m0[1], ben = [khoa(t[0] + t[3]), khoa(t[1] + t[2])], L = m0[4]
    if (![khoa(t[0] + t[1]), khoa(t[2] + t[3])].includes(khoa(m0[2])) || !ben.includes(khoa(L))) loi.push('tên đáy / cạnh bên không khớp tên hình thang')
    const day = { [khoa(m0[5])]: dai(m0[6], m0[7]), [khoa(m0[8])]: dai(m0[9], m0[10]) }, a = day[khoa(m0[5])], b = day[khoa(m0[8])], rel = m0[11], u = m0[7]
    let h, m
    if ((m = /^cạnh ([A-Z]{2}) dài bằng trung bình cộng độ dài hai đáy$/.exec(rel))) h = chia(cong(a, b), HAI)
    else if ((m = new RegExp(`^cạnh ([A-Z]{2}) dài bằng ${PS} tổng độ dài hai đáy$`).exec(rel))) h = nhan(cong(a, b), vePs(m[2], m[3]))
    else if ((m = new RegExp(`^cạnh ([A-Z]{2}) ngắn hơn tổng hai đáy ${NUM} ${U}$`).exec(rel))) h = tru(cong(a, b), dai(m[2], m[3]))
    else return loi.push('không đọc được quan hệ của cạnh bên vuông góc')
    if (khoa(m[1]) !== khoa(L)) loi.push('quan hệ nói về cạnh khác cạnh vuông góc')
    if (!duong(h)) return loi.push('chiều cao không dương')
    if (!/b\) Chiều cao của hình thang [A-Z]{4} dài bao nhiêu/.test(nd)) loi.push('không đọc được ý b')
    return { dap: [{ loai: 'chu', chu: `a) hình thang vuông; b) $${chu(chia(h, F(HS[u])))}$ ${u}` }], tg: [D_(h)], dv: [u, m0[10]] }
  },
  // ── NDB03022 ──
  dt_tg_tong_hieu(nd, loi) {
    const m = new RegExp(`tổng độ dài cạnh đáy và chiều cao tương ứng là ${NUM} ${U}, cạnh đáy (dài hơn|ngắn hơn) chiều cao ${NUM} ${U}\\. Tính diện tích`).exec(nd)
    if (!m) return loi.push('không đọc được tổng / hiệu')
    const T = dai(m[1], m[2]), d = dai(m[4], m[5]), be = chia(tru(T, d), HAI), lon = cong(be, d)
    if (!duong(be)) return loi.push('số bé không dương')
    const [tBe, tLon] = m[3] === 'dài hơn' ? ['Chiều cao', 'Cạnh đáy'] : ['Cạnh đáy', 'Chiều cao']
    return { dap: [S_(chia(nhan(be, lon), HAI))], tg: [D_(be), D_(lon)], dv: [m[2], m[5]], sd: { gtp: be, hang: [{ nhan: tBe, phan: 1 }, { nhan: tLon, phan: 1, them: d }], tong: T } }
  },
  dt_tg_vuong_tong_ti(nd, loi) {
    const m = new RegExp(`tam giác ([A-Z]{3}) vuông tại ([A-Z])\\. Biết tổng độ dài hai cạnh góc vuông là ${NUM} ${U} và cạnh ([A-Z]{2}) (gấp rưỡi|gấp (\\d+) lần|bằng ${PS}) cạnh ([A-Z]{2})\\. Tính diện tích tam giác ([A-Z]{3})\\.`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện tổng – tỉ')
    const [, ten, R, Tn, u, X1, , k, p, q, X2, hoi] = m
    if (!ten.includes(R) || !X1.includes(R) || !X2.includes(R) || khoa(X1) === khoa(X2) || ![...X1 + X2].every((c) => ten.includes(c)) || hoi !== ten) loi.push('tên cạnh góc vuông / tam giác không khớp')
    const r = m[6] === 'gấp rưỡi' ? vePs(3, 2) : k ? N(k) : vePs(p, q), T = dai(Tn, u), x2 = chia(T, cong(r, N(1))), x1 = tru(T, x2)
    return { dap: [S_(chia(nhan(x1, x2), HAI))], tg: [D_(x1), D_(x2)], dv: [u], sd: { gtp: chia(T, N(r.n + r.d)), hang: [{ nhan: `Cạnh ${X2}`, phan: Number(r.d) }, { nhan: `Cạnh ${X1}`, phan: Number(r.n) }], tong: T } }
  },
  dt_th_phan_tram(nd, loi) {
    const m = new RegExp(`^Một hình thang có đáy lớn dài ${NUM} ${U}, đáy bé (bằng nửa đáy lớn|bằng ${PS} đáy lớn), chiều cao bằng ${PT} (đáy lớn|đáy bé|tổng độ dài hai đáy)\\. Tính diện tích hình thang đó\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện hình thang')
    const b = dai(m[1], m[2]), a = m[4] ? nhan(b, vePs(m[4], m[5])) : chia(b, HAI), k = chia(so(m[6]), TRAM)
    if (!nhoHon(a, b)) loi.push('đáy bé không nhỏ hơn đáy lớn')
    const goc = m[7] === 'đáy lớn' ? b : m[7] === 'đáy bé' ? a : cong(a, b), h = nhan(goc, k)
    return { dap: [S_(chia(nhan(cong(a, b), h), HAI))], tg: [D_(a), D_(h)], dv: [m[2]] }
  },
  dt_th_doi_dv(nd, loi) {
    const m = new RegExp(`hình thang có đáy lớn dài ${NUM} ${U}, đáy bé ngắn hơn đáy lớn ${NUM} ${U}, chiều cao bằng (trung bình cộng độ dài hai đáy|${PS} tổng độ dài hai đáy)\\. Tính diện tích .+ theo đơn vị (xăng-ti-mét|đề-xi-mét|mét) vuông\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện hình thang đổi đơn vị')
    const b = dai(m[1], m[2]), d = dai(m[3], m[4]), a = tru(b, d); if (!duong(a)) return loi.push('đáy bé không dương')
    const T = cong(a, b), h = m[6] ? nhan(T, vePs(m[6], m[7])) : chia(T, HAI)
    const dvHoi = { 'xăng-ti-mét': 'cm', 'đề-xi-mét': 'dm', mét: 'm' }[m[8]]
    return { dap: [{ ...S_(chia(nhan(T, h), HAI)), dv: dvHoi }], tg: [D_(a), D_(T), D_(h)], dv: [m[2], m[4]], dvTuDo: true }
  },
  dt_th_con_lai(nd, loi) {
    const m = new RegExp(`hình thang có đáy bé dài ${NUM} ${U}, đáy lớn bằng ${PS} đáy bé, chiều cao bằng (độ dài đáy bé|độ dài đáy lớn|trung bình cộng độ dài hai đáy)\\. Người ta dùng (.+?), phần còn lại để ([^.]+)\\. Tính diện tích phần đất ([^.]+)\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện mảnh đất')
    if (m[7].trim() !== m[8].trim()) loi.push('phần hỏi không phải phần còn lại')
    const a = dai(m[1], m[2]), b = nhan(a, vePs(m[3], m[4])); if (!nhoHon(a, b)) loi.push('đáy lớn không lớn hơn đáy bé')
    const h = m[5] === 'độ dài đáy bé' ? a : m[5] === 'độ dài đáy lớn' ? b : chia(cong(a, b), HAI), S = chia(nhan(cong(a, b), h), HAI)
    const pts = [...m[6].matchAll(new RegExp(PT, 'g'))].map((x) => chia(so(x[1]), TRAM)); if (!pts.length) return loi.push('không thấy phần trăm đã dùng')
    const con = pts.reduce((s, x) => tru(s, x), N(1)); if (!duong(con)) return loi.push('phần còn lại không dương')
    return { dap: [S_(nhan(S, con))], tg: [D_(b), S_(S)], dv: [m[2]] }
  },
  // ── NDB03023 ──
  sn_tg_bang_hv(nd, loi) {
    const m = new RegExp(`dạng hình vuông với chu vi ${NUM} ${U}\\. .+ dạng hình tam giác với (cạnh đáy|chiều cao) dài ${NUM} ${U}\\. Tính (chiều cao|cạnh đáy) của .+ hình tam giác đó\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    if (m[3] === m[6]) loi.push('đề hỏi đúng đại lượng đã cho')
    const s = chia(dai(m[1], m[2]), N(4)), S = nhan(s, s), y = dai(m[4], m[5])
    return { dap: [D_(chia(nhan(S, HAI), y))], tg: [D_(s), S_(S)], dv: [m[2], m[5]] }
  },
  sn_tg_phan_so(nd, loi) {
    const m = new RegExp(`hình chữ nhật có chiều dài ${NUM} ${U}, chiều rộng ${NUM} ${U}\\. (Diện tích tấm bìa hình chữ nhật bằng|Diện tích một tấm bìa hình tam giác bằng) ${PS} diện tích (một tấm bìa hình tam giác|tấm bìa hình chữ nhật)\\. Tính (cạnh đáy|chiều cao) của tấm bìa hình tam giác, biết (chiều cao|cạnh đáy) tương ứng dài ${NUM} ${U}\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const hcnTruoc = m[5].includes('hình chữ nhật'); if (hcnTruoc !== m[8].includes('tam giác')) loi.push('câu so sánh diện tích tự mâu thuẫn')
    if (m[9] === m[10]) loi.push('đề hỏi đúng đại lượng đã cho')
    const S1 = nhan(dai(m[1], m[2]), dai(m[3], m[4])), r = vePs(m[6], m[7]), St = hcnTruoc ? chia(S1, r) : nhan(S1, r)
    return { dap: [D_(chia(nhan(St, HAI), dai(m[11], m[12])))], tg: [S_(S1), S_(St)], dv: [m[2], m[4], m[12]] }
  },
  sn_th_tong_ti(nd, loi) {
    const m = new RegExp(`^Một hình thang có diện tích ${SV}\\. Biết chiều cao bằng ${NUM} ${U} và (đáy lớn gấp rưỡi đáy bé|đáy lớn gấp (\\d+) lần đáy bé|đáy bé bằng ${PS} đáy lớn)\\. Tính độ dài hai đáy của hình thang đó\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const S = dtich(m[1], m[2]), h = dai(m[3], m[4]), T = chia(nhan(S, HAI), h)
    const r = m[5] === 'đáy lớn gấp rưỡi đáy bé' ? vePs(3, 2) : m[6] ? N(m[6]) : vePs(m[8], m[7])      // r = đáy lớn : đáy bé
    if (!nhoHon(N(1), r)) loi.push('tỉ số không cho đáy lớn lớn hơn đáy bé')
    const a = chia(T, cong(r, N(1))), b = tru(T, a)
    return { dap: [D_(a), D_(b)], tg: [D_(T)], dv: [m[2], m[4]], sd: { gtp: chia(T, N(r.n + r.d)), hang: [{ nhan: 'Đáy bé', phan: Number(r.d) }, { nhan: 'Đáy lớn', phan: Number(r.n) }], tong: T } }
  },
  sn_th_cao(nd, loi) {
    const m = new RegExp(`hình thang có diện tích ${SV}, (?:đáy lớn dài ${NUM} ${U}, đáy bé ngắn hơn đáy lớn ${NUM} ${U}|đáy lớn dài ${NUM} ${U}, đáy bé bằng ${PS} đáy lớn|trung bình cộng độ dài hai đáy là ${NUM} ${U})\\. Tính chiều cao của [^.]+ đó\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const S = dtich(m[1], m[2]); let T; const tg = [], dv = [m[2]]
    if (m[3]) { const b = dai(m[3], m[4]), a = tru(b, dai(m[5], m[6])); T = cong(a, b); tg.push(D_(a)); dv.push(m[4], m[6]) }
    else if (m[7]) { const b = dai(m[7], m[8]), a = nhan(b, vePs(m[9], m[10])); T = cong(a, b); tg.push(D_(a)); dv.push(m[8]) }
    else { T = nhan(dai(m[11], m[12]), HAI); dv.push(m[12]) }
    tg.push(D_(T))
    return { dap: [D_(chia(nhan(S, HAI), T))], tg, dv }
  },
  sn_so_sanh_cao(nd, loi) {
    const m = new RegExp(`^Hai hình thang có diện tích bằng nhau\\. Hình thang thứ nhất có hai đáy dài ${NUM} ${U} và ${NUM} ${U}, chiều cao ${NUM} ${U}\\. Hình thang thứ hai có hai đáy dài ${NUM} ${U} và ${NUM} ${U}\\.\\na\\) Tính chiều cao của hình thang thứ hai\\.\\nb\\) Hình thang nào có chiều cao lớn hơn và lớn hơn bao nhiêu (xăng-ti-mét|đề-xi-mét|mét)\\?$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện hai hình thang')
    const u = m[2], [a1, b1, h1, a2, b2] = [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]].map(([i, j]) => dai(m[i], m[j]))
    const S = chia(nhan(cong(a1, b1), h1), HAI), T2 = cong(a2, b2), h2 = chia(nhan(S, HAI), T2)
    if (bang(h1, h2)) return loi.push('hai chiều cao bằng nhau — ý b vô nghĩa')
    const lon = nhoHon(h2, h1) ? 'thứ nhất' : 'thứ hai', ch = nhoHon(h2, h1) ? tru(h1, h2) : tru(h2, h1), f = F(HS[u])
    if ({ cm: 'xăng-ti-mét', dm: 'đề-xi-mét', m: 'mét' }[u] !== m[11]) loi.push('ý b hỏi đơn vị khác đề')
    return { dap: [{ loai: 'chu', chu: `a) $${chu(chia(h2, f))}$ ${u}; b) hình thang ${lon}, lớn hơn $${chu(chia(ch, f))}$ ${u}` }], tg: [S_(S), D_(T2), D_(h2), D_(ch)], dv: [m[2], m[4], m[6], m[8], m[10]] }
  },
  // ── NDB03024 ──
  hcn_chu_vi_hieu(nd, loi) {
    const m = new RegExp(`hình chữ nhật có chu vi ${NUM} ${U}, (chiều rộng kém chiều dài|chiều dài hơn chiều rộng) ${NUM} ${U}\\. Tính diện tích [^.]+ đó\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const P = dai(m[1], m[2]), d = dai(m[4], m[5]), nua = chia(P, HAI), r = chia(tru(nua, d), HAI), l = cong(r, d)
    if (!duong(r)) return loi.push('chiều rộng không dương')
    return { dap: [S_(nhan(r, l))], tg: [D_(nua), D_(r), D_(l)], dv: [m[2], m[5]], dvTuDo: true, sd: { gtp: r, hang: [{ nhan: 'Chiều rộng', phan: 1 }, { nhan: 'Chiều dài', phan: 1, them: d }], tong: nua } }
  },
  hcn_chu_vi_hv(nd, loi) {
    const m = new RegExp(`^Chu vi một hình chữ nhật bằng chu vi một hình vuông có diện tích ${SV}\\. Biết (chiều dài|chiều rộng) hình chữ nhật là ${NUM} ${U}, tính diện tích hình chữ nhật đó\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const c = can2(dtich(m[1], m[2])); if (!c) return loi.push('diện tích hình vuông không phải số chính phương — không tìm được cạnh')
    const nua = nhan(c, HAI), biet = dai(m[4], m[5]), kia = tru(nua, biet)
    if (!duong(kia)) return loi.push('chiều còn lại không dương')
    if (m[3] === 'chiều dài' ? !nhoHon(kia, biet) : !nhoHon(biet, kia)) loi.push('chiều dài không lớn hơn chiều rộng')
    return { dap: [S_(nhan(biet, kia))], tg: [D_(nhan(c, N(4))), D_(nua), D_(kia)], dv: [m[2], m[5]] }
  },
  bh_hv(nd, loi) {
    const m = new RegExp(`^Một hình bình hành có độ dài đáy ${NUM} ${U}, chiều cao tương ứng ${NUM} ${U}\\. Một hình vuông có diện tích bằng diện tích hình bình hành đó\\. Tính độ dài cạnh hình vuông\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const S = nhan(dai(m[1], m[2]), dai(m[3], m[4])), c = can2(S); if (!c) return loi.push('diện tích không phải số chính phương')
    return { dap: [D_(c)], tg: [S_(S)], dv: [m[2], m[4]], dvTuDo: true }
  },
  thoi_hcn(nd, loi) {
    const m = new RegExp(`hình chữ nhật có chu vi ${NUM} ${U} và chiều rộng ${NUM} ${U}\\. Biết một đường chéo của hình thoi dài ${NUM} ${U}, tính độ dài đường chéo còn lại\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const nua = chia(dai(m[1], m[2]), HAI), r = dai(m[3], m[4]), l = tru(nua, r); if (!nhoHon(r, l)) loi.push('chiều rộng không nhỏ hơn chiều dài')
    const S = nhan(l, r)
    return { dap: [D_(chia(nhan(S, HAI), dai(m[5], m[6])))], tg: [D_(nua), D_(l), S_(S)], dv: [m[2], m[4], m[6]] }
  },
  bh_hcn_chu_vi(nd, loi) {
    const m = new RegExp(`^Một hình bình hành có độ dài đáy ${NUM} ${U}, chiều cao bằng ${PS} độ dài đáy\\. Một hình chữ nhật có diện tích bằng diện tích hình bình hành đó và có chiều rộng ${NUM} ${U}\\. Tính chu vi hình chữ nhật\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const a = dai(m[1], m[2]), h = nhan(a, vePs(m[3], m[4])), S = nhan(a, h), r = dai(m[5], m[6]), l = chia(S, r)
    if (!nhoHon(r, l)) loi.push('chiều rộng không nhỏ hơn chiều dài')
    return { dap: [D_(nhan(cong(l, r), HAI))], tg: [D_(h), S_(S), D_(l)], dv: [m[2], m[6]] }
  },
  // ── NDB03031 ──
  kd_day_lon_tbc(nd, loi) {
    const m = new RegExp(`hình thang có trung bình cộng độ dài hai đáy là ${NUM} ${U}\\. (?:Sau khi tăng|Nếu kéo dài) đáy lớn thêm ${NUM} ${U} thì diện tích [^.]+ tăng thêm ${SV}\\. Tính diện tích [^.]+ ban đầu\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const T = nhan(dai(m[1], m[2]), HAI), h = chia(nhan(dtich(m[5], m[6]), HAI), dai(m[3], m[4]))
    return { dap: [S_(chia(nhan(T, h), HAI))], tg: [D_(h), D_(T)], dv: [m[2], m[4], m[6]] }
  },
  kd_day_be(nd, loi) {
    const m = new RegExp(`^Hình thang ([A-Z]{4}) có (?:tổng độ dài hai đáy ([A-Z]{2}) và ([A-Z]{2}) là ${NUM} ${U}|đáy bé ([A-Z]{2}) dài ${NUM} ${U}, đáy lớn ([A-Z]{2}) dài ${NUM} ${U}|đáy lớn ([A-Z]{2}) dài ${NUM} ${U}, đáy bé ([A-Z]{2}) ngắn hơn đáy lớn ${NUM} ${U})\\. Nếu mở rộng đáy bé ([A-Z]{2}) thêm ${NUM} ${U} thì diện tích hình thang sẽ tăng thêm ${SV}\\. Tính diện tích hình thang ([A-Z]{4}) đã cho\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const t = m[1], d1 = khoa(t[0] + t[1]), d2 = khoa(t[2] + t[3]), tg = []
    let T, be
    if (m[2]) { T = dai(m[4], m[5]); if (new Set([khoa(m[2]), khoa(m[3])]).size !== 2 || ![m[2], m[3]].every((x) => [d1, d2].includes(khoa(x)))) loi.push('tên hai đáy không khớp') }
    else if (m[6]) { const a = dai(m[7], m[8]), b = dai(m[10], m[11]); be = m[6]; if (!nhoHon(a, b)) loi.push('đáy bé không nhỏ hơn đáy lớn'); if (khoa(m[6]) === khoa(m[9]) || ![m[6], m[9]].every((x) => [d1, d2].includes(khoa(x)))) loi.push('tên hai đáy không khớp'); T = cong(a, b); tg.push(D_(T)) }
    else { const b = dai(m[13], m[14]), a = tru(b, dai(m[16], m[17])); be = m[15]; if (!duong(a)) return loi.push('đáy bé không dương'); if (khoa(m[12]) === khoa(m[15]) || ![m[12], m[15]].every((x) => [d1, d2].includes(khoa(x)))) loi.push('tên hai đáy không khớp'); T = cong(a, b); tg.push(D_(a), D_(T)) }
    if (be && khoa(be) !== khoa(m[18])) loi.push('đáy được mở rộng không phải đáy bé đã nêu')
    if (![d1, d2].includes(khoa(m[18])) || m[23] !== t) loi.push('tên hình / đáy mở rộng không khớp')
    const h = chia(nhan(dtich(m[21], m[22]), HAI), dai(m[19], m[20])); tg.push(D_(h))
    return { dap: [S_(chia(nhan(T, h), HAI))], tg, dv: [m[5], m[8], m[11], m[14], m[17], m[20], m[22]].filter(Boolean) }
  },
  kd_hai_day(nd, loi) {
    const m = new RegExp(`hình thang có tổng độ dài hai đáy là ${NUM} ${U}\\. Nếu kéo dài đáy bé thêm ${NUM} ${U} và đáy lớn thêm ${NUM} ${U} về cùng một phía thì diện tích [^.]+ sẽ tăng thêm ${SV}\\. Tính diện tích [^.]+ lúc đầu\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const T = dai(m[1], m[2]), e = cong(dai(m[3], m[4]), dai(m[5], m[6])), h = chia(nhan(dtich(m[7], m[8]), HAI), e)
    return { dap: [S_(chia(nhan(T, h), HAI))], tg: [D_(e), D_(h)], dv: [m[2], m[4], m[6], m[8]] }
  },
  kd_thanh_hcn(nd, loi) {
    const m = new RegExp(`hình thang vuông có đáy bé bằng ${PS} đáy lớn\\. Để [^.]+ trở thành hình chữ nhật cần kéo dài đáy bé thêm ${NUM} ${U}, khi đó diện tích tăng thêm ${SV}\\. Tính diện tích [^.]+ lúc đầu\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const r = vePs(m[1], m[2]); if (!nhoHon(r, N(1))) return loi.push('đáy bé không nhỏ hơn đáy lớn')
    const e = dai(m[3], m[4]), h = chia(nhan(dtich(m[5], m[6]), HAI), e), b = chia(e, tru(N(1), r)), a = tru(b, e)
    return { dap: [S_(chia(nhan(cong(a, b), h), HAI))], tg: [D_(h), D_(b), D_(a)], dv: [m[4], m[6]], sd: { gtp: chia(e, N(r.d - r.n)), hang: [{ nhan: 'Đáy lớn', phan: Number(r.d) }, { nhan: 'Đáy bé', phan: Number(r.n) }], hieu: e } }
  },
  kd_tg_keo_day(nd, loi) {
    const m = new RegExp(`^Một hình tam giác có (?:cạnh đáy bằng ${PS} chiều cao|cạnh đáy gấp (\\d+) lần chiều cao|chiều cao bằng ${PS} cạnh đáy)\\. Nếu kéo dài cạnh đáy thêm ${NUM} ${U} thì diện tích của hình tam giác tăng thêm ${SV}\\. Tính diện tích hình tam giác đó\\.$`).exec(nd)
    if (!m) return loi.push('không đọc được dữ kiện')
    const h = chia(nhan(dtich(m[8], m[9]), HAI), dai(m[6], m[7]))
    const a = m[1] ? nhan(h, vePs(m[1], m[2])) : m[3] ? nhan(h, N(m[3])) : chia(h, vePs(m[4], m[5]))
    if (m[4] && !nhoHon(vePs(m[4], m[5]), N(1))) loi.push('chiều cao bằng phân số ≥ 1 của cạnh đáy')
    return { dap: [S_(chia(nhan(a, h), HAI))], tg: [D_(h), D_(a)], dv: [m[7], m[9]] }
  },
}

const MAU = {
  NDB03021: { nb_tg_chu_vi: 'tu_luan', nb_tg_vuong: 'tu_luan', nb_th_chu_vi: 'tu_luan', nb_th_vuong: 'tu_luan' },
  NDB03022: { dt_tg_tong_hieu: 'tra_loi_ngan', dt_tg_vuong_tong_ti: 'tra_loi_ngan', dt_th_phan_tram: 'tra_loi_ngan', dt_th_doi_dv: 'tra_loi_ngan', dt_th_con_lai: 'tra_loi_ngan' },
  NDB03023: { sn_tg_bang_hv: 'tra_loi_ngan', sn_tg_phan_so: 'tra_loi_ngan', sn_th_tong_ti: 'tu_luan', sn_th_cao: 'tra_loi_ngan', sn_so_sanh_cao: 'tu_luan' },
  NDB03024: { hcn_chu_vi_hieu: 'tra_loi_ngan', hcn_chu_vi_hv: 'tra_loi_ngan', bh_hv: 'tra_loi_ngan', thoi_hcn: 'tra_loi_ngan', bh_hcn_chu_vi: 'tra_loi_ngan' },
  NDB03031: { kd_day_lon_tbc: 'tra_loi_ngan', kd_day_be: 'tra_loi_ngan', kd_hai_day: 'tra_loi_ngan', kd_thanh_hcn: 'tra_loi_ngan', kd_tg_keo_day: 'tra_loi_ngan' },
}

// ── kiểm một câu ────────────────────────────────────────────────────────────────────────────────────────────────
const CAM = [[/[⇒⇔∈≤≥∀∃→]/, 'ký hiệu ⇒ ⇔ ∈ ≤ ≥ →'], [/\\(Rightarrow|Leftrightarrow|in\b|le\b|ge\b|leq|geq|cdot|frac\{|sqrt|left|right)/, 'lệnh LaTeX cấm (\\Rightarrow, \\cdot, \\frac, \\sqrt, \\left…)'],
  [/chuyển vế|phương trình|[Gg]ọi [^.]{0,30}là \$?[a-z]\$?[ .,]|[Gg]ọi x\b/, 'gọi ẩn / chuyển vế / phương trình'], [/đồng dạng|định lí|Pi-ta-go|Pythagore|căn bậc hai|bình phương|(?<!\p{L})(ước|bội)(?!\p{L})/iu, 'kiến thức lớp trên'],
  [/\d\.\d/, 'dấu chấm thập phân trong số'], [/\(như hình vẽ\)/, '"(như hình vẽ)" trong câu không hình']]

// ── SƠ ĐỒ ĐOẠN THẲNG (luật 5T (b) + (c) [09/10]) ─────────────────────────────────────────────────────────────────────
// Mẫu có bước tổng–hiệu / tổng–tỉ / hiệu–tỉ BẮT BUỘC có so_do; mẫu khác KHÔNG được có. Kỳ vọng sơ đồ (số phần, đoạn thêm, nhãn tổng/hiệu,
// giá trị 1 phần) suy từ ĐỀ trong DOC[mau].sd — không đọc từ lời giải.
const BAT_SO_DO = new Set(['dt_tg_tong_hieu', 'dt_tg_vuong_tong_ti', 'sn_th_tong_ti', 'hcn_chu_vi_hieu', 'kd_thanh_hcn'])
const SD = 'Ta có sơ đồ:'
const p1Chua = (lg) => (lg.split('**Phần 2. Trình bày**')[0] ?? '').includes(SD)
const nhanDv = (s) => { const m = /^(\d+(?:,\d+)?) (cm|dm|m)$/.exec(String(s ?? '')); return m ? { v: dai(m[1], m[2]), u: m[2], so: m[1] } : null }
const chuAnToan = (f) => { try { return chu(f) } catch { return `${f.n}/${f.d}` } }
function kiemSoDo(m, k, nd, p2, loi) {
  if (Array.isArray(m) || m.loai) return loi.push('sơ đồ phải là MỘT sơ đồ đoạn thẳng (không mảng, không chuyển động)')
  const la = Object.keys(m).filter((x) => !['gia_tri_phan', 'hang', 'tong', 'hieu', 'dau_hoi', 'tieu_de'].includes(x)); if (la.length) loi.push(`so_do có khoá lạ: ${la.join(', ')}`)
  if (m.tieu_de != null && String(m.tieu_de).length > 40) loi.push('tieu_de sơ đồ quá 40 ký tự')
  const hang = Array.isArray(m.hang) ? m.hang : []
  if (hang.length !== k.hang.length) loi.push(`sơ đồ có ${hang.length} hàng, bài cần ${k.hang.length}`)
  const truoc = p2.slice(0, p2.indexOf(SD)), dvs = new Set()
  /** nhãn số phải là dữ kiện ĐỀ CHO hoặc đã TÍNH Ở DÒNG TRƯỚC "Ta có sơ đồ:" (không đặt kết quả suy ra sau — lộ đáp số) */
  const docNhan = (s, ten) => {
    const x = nhanDv(s); if (!x) { loi.push(`nhãn ${ten} "${s}" phải dạng "<số> <đơn vị>"`); return null }
    dvs.add(x.u)
    const trongDe = new RegExp(`(^|[^\\d,])${x.so} ${x.u}(?!\\p{L})`, 'u').test(nd), daTinh = new RegExp(`=${x.so}\\\\,\\(?${x.u}\\)?\\$`).test(truoc)
    if (!trongDe && !daTinh) loi.push(`nhãn ${ten} "${s}" không phải dữ kiện đề cho, cũng không tính ở dòng trước "${SD}"`)
    return x
  }
  for (const [ten, can, chuTen] of [['tong', k.tong, 'tổng'], ['hieu', k.hieu, 'hiệu']]) {
    if (can == null) { if (m[ten] != null) loi.push(`sơ đồ không được có nhãn ${chuTen} (bài không cho ${chuTen} / đã ghi bằng đoạn thêm — nhãn suy ra sau lộ đáp số)`); continue }
    if (m[ten] == null) { loi.push(`sơ đồ thiếu nhãn ${chuTen}`); continue }
    const x = docNhan(m[ten], chuTen); if (x && !bang(x.v, can)) loi.push(`nhãn ${chuTen} "${m[ten]}" khác đề (${chuAnToan(can)} cm)`)
  }
  for (const e of k.hang) {
    const h = hang.find((h) => h.nhan === e.nhan); if (!h) { loi.push(`sơ đồ thiếu hàng "${e.nhan}"`); continue }
    if ((h.phan ?? 1) !== e.phan) loi.push(`hàng "${e.nhan}": ${h.phan ?? 1} phần, đề cho ${e.phan} phần`)
    if (h.bot != null || h.them_gt != null || h.bot_gt != null) loi.push(`hàng "${e.nhan}" không được có đoạn thiếu / them_gt / bot_gt`)
    if (e.them == null) { if (h.them != null) loi.push(`hàng "${e.nhan}" không được có đoạn thêm`) }
    else if (h.them == null) loi.push(`hàng "${e.nhan}" thiếu đoạn thêm (${chuAnToan(e.them)} cm)`)
    else { const x = docNhan(h.them, `đoạn thêm hàng "${e.nhan}"`); if (x && !bang(x.v, e.them)) loi.push(`đoạn thêm hàng "${e.nhan}" = "${h.them}" khác đề (${chuAnToan(e.them)} cm)`) }
  }
  if (hang.some((h) => (h.phan ?? 1) > 12)) loi.push('hàng hơn 12 phần — luật 5T: bỏ sơ đồ, viết bằng lời')
  if (dvs.size > 1) loi.push('các nhãn sơ đồ khác đơn vị (vẽ tỉ lệ sai)')
  const u = [...dvs][0]
  if (u) { let g = null; try { g = nhan(so(String(m.gia_tri_phan).replace('.', ',')), F(HS[u])) } catch {} if (!g || !bang(g, k.gtp)) loi.push(`gia_tri_phan ${m.gia_tri_phan} khác giá trị 1 phần (${chuAnToan(chia(k.gtp, F(HS[u])))} ${u})`) }
  for (const d of m.dau_hoi ?? []) if (!hang.some((h) => h.nhan === d)) loi.push(`dau_hoi "${d}" không phải hàng nào`)
  // dòng mô tả bằng lời ngay sau "Ta có sơ đồ:" phải nói đúng sơ đồ
  const sau = p2.slice(p2.indexOf(SD) + SD.length).replace(/^\s+/, '').split(/\n\n/)
  const mm = /^\((.*)\)$/.exec(sau[0] ?? '')
  if (!mm) loi.push(`ngay sau "${SD}" phải là dòng mô tả bằng lời trong ngoặc`)
  else {
    const doan = mm[1].split('; '), cuoi = doan.pop(), ky = m.tong != null ? `tổng ${m.tong}` : `hiệu ${m.hieu}`
    if (cuoi !== ky) loi.push(`mô tả sơ đồ kết bằng "${cuoi}", sơ đồ ghi "${ky}"`)
    if (doan.length !== hang.length) loi.push(`mô tả sơ đồ nêu ${doan.length} hàng, sơ đồ có ${hang.length}`)
    else doan.forEach((t, i) => {
      const h = hang[i], a = /^(.+) (\d+) phần$/.exec(t), b = /^(.+) 1 đoạn(?: và (.+))?$/.exec(t)
      const ok = a ? a[1] === h.nhan && +a[2] === (h.phan ?? 1) && h.them == null : b ? b[1] === h.nhan && (h.phan ?? 1) === 1 && (b[2] ?? null) === (h.them ?? null) : false
      if (!ok) loi.push(`mô tả sơ đồ "${t}" không khớp hàng ${i + 1} của sơ đồ`)
    })
  }
  // vị trí: sơ đồ đứng NGAY TRƯỚC bước số phần (tỉ số) / dòng tìm số bé (tổng–hiệu)
  const ke = sau[1] ?? ''
  if (k.hang.some((e) => e.phan !== 1)) { if (!ke.startsWith(`${k.tong != null ? 'Tổng' : 'Hiệu'} số phần bằng nhau là:`)) loi.push(`sau mô tả sơ đồ phải là dòng "${k.tong != null ? 'Tổng' : 'Hiệu'} số phần bằng nhau là: …"`) }
  else {
    const be = k.hang.map((e) => cong(nhan(k.gtp, N(e.phan)), e.them ?? N(0))).reduce((x, y) => (nhoHon(y, x) ? y : x))
    const kqKe = /=(\d+(?:,\d+)?)\\,\((cm|dm|m)\)\$/.exec(ke)
    if (!kqKe || !bang(dai(kqKe[1], kqKe[2]), be)) loi.push('sau mô tả sơ đồ phải là dòng tìm số bé (tổng – hiệu)')
  }
  // dòng "Coi … là q phần … thì … là p phần" (nếu có) khớp số phần của sơ đồ
  for (const c of p2.matchAll(/[Cc]oi ([^.]+?) là (\d+) phần bằng nhau thì ([^.]+?) là (\d+) phần như thế/g))
    for (const [ten, ph] of [[c[1], +c[2]], [c[3], +c[4]]]) { const h = hang.find((h) => h.nhan.toLowerCase() === ten.toLowerCase()); if (!h || (h.phan ?? 1) !== ph) loi.push(`dòng "Coi …": ${ten} ${ph} phần không khớp sơ đồ`) }
}

export function kiemCau(c) {
  const loi = []
  try {
    const nd = c.noi_dung ?? '', lg = c.loi_giai ?? '', da = c.dap_an ?? '', tat = nd + '\n' + lg + '\n' + da
    const mauDang = MAU[c.dang]; if (!mauDang) loi.push(`dạng lạ ${c.dang}`)
    else if (!mauDang[c.mau]) loi.push(`mẫu ${c.mau} không thuộc dạng ${c.dang}`)
    else if (c.loai_cau !== mauDang[c.mau]) loi.push(`loai_cau phải là ${mauDang[c.mau]}`)
    if (c.hinh !== null) loi.push('nhóm A không có hình: hinh phải là null')
    for (const [ten, s] of [['đề', nd], ['lời giải', lg], ['đáp án', da]]) if ((s.match(/\$/g) ?? []).length % 2) loi.push(`${ten}: lẻ dấu $`)
    for (const [re, ten] of CAM) if (re.test(tat)) loi.push(`vi phạm bảng cấm: ${ten}`)
    if (tat.split('$').some((doan, i) => i % 2 === 1 && /(?<![A-Za-z\\])[xyz](?![A-Za-z])/.test(doan))) loi.push('vi phạm bảng cấm: chữ x / y / z làm ẩn trong công thức')
    if (/\\text\{/.test(tat)) loi.push('chữ tiếng Việt trong công thức (\\text)')
    // khuôn lời giải
    const moc = ['**Phần 1. Hướng dẫn**', '**Mấu chốt:**', '**Bước 1.**', '**Chú ý:**', '**Phần 2. Trình bày**', 'Bài giải', 'Đáp số:']
    let vt = -1
    for (const m of moc) { const i = lg.indexOf(m, vt + 1); if (i < 0) { loi.push(`lời giải thiếu / sai thứ tự mốc "${m}"`); break } vt = i }
    const buoc = [...lg.matchAll(/\*\*Bước (\d+)\.\*\*/g)].map((m) => +m[1])
    if (buoc.length < 3 || buoc.length > 6) loi.push(`Phần 1 có ${buoc.length} bước (phải 3–6)`)
    if (buoc.some((b, i) => b !== i + 1)) loi.push('số bước không liên tiếp')
    const p2 = lg.split('**Phần 2. Trình bày**')[1] ?? ''
    if (!p2.trim().endsWith(`Đáp số: ${da}.`)) loi.push('dòng "Đáp số" không trùng dap_an')
    // sơ đồ: có so_do ⇔ có "Ta có sơ đồ:"; mẫu tổng–hiệu / tổng–tỉ / hiệu–tỉ bắt buộc; veSoDo phải dựng được
    const nSd = (p2.match(/Ta có sơ đồ:/g) ?? []).length + (p1Chua(lg) ? 1 : 0)
    if (nSd > 1) loi.push('nhiều hơn một dòng "Ta có sơ đồ:" (hoặc lọt sang Phần 1)')
    if (!!c.so_do !== (nSd > 0)) loi.push(c.so_do ? 'có so_do nhưng Phần 2 thiếu dòng "Ta có sơ đồ:"' : 'Phần 2 có "Ta có sơ đồ:" nhưng thiếu so_do')
    if (BAT_SO_DO.has(c.mau) && !c.so_do) loi.push(`mẫu ${c.mau} (tổng–hiệu / tổng–tỉ / hiệu–tỉ) bắt buộc có sơ đồ`)
    if (!BAT_SO_DO.has(c.mau) && 'so_do' in c) loi.push(`mẫu ${c.mau} không có bước số phần — không được có so_do`)
    if (c.so_do) { try { veSoDo(c.so_do) } catch (e) { loi.push(`veSoDo từ chối vẽ: ${e.message}`) } }
    // (3) tính lại mọi chuỗi a=b=… trong Phần 2
    const kq = []
    for (const m of p2.matchAll(/\$([^$]*=[^$]*)\$/g)) {
      const bt = m[1], sau = p2.slice(m.index + m[0].length)
      const mDoi = /^(\d+(?:,\d+)?)\\,(cm|dm|m)=(\d+(?:,\d+)?)\\,(cm|dm|m)$/.exec(bt)
      if (mDoi) { if (!bang(dai(mDoi[1], mDoi[2]), dai(mDoi[3], mDoi[4]))) loi.push(`đổi đơn vị sai: ${bt}`); if (!/Đổi: \$[^$]+\$\.?$/m.test(p2.slice(Math.max(0, m.index - 6), m.index + m[0].length + 1))) loi.push(`dòng đổi đơn vị không bắt đầu bằng "Đổi:": ${bt}`); continue }
      const mDv = /\\,\((cm|dm|m)(\^2)?\)$/.exec(bt)
      const phan = bt.replace(/\\,\((cm|dm|m)(\^2)?\)$/, '').split('=')
      let vals
      try { vals = phan.map(tinh) } catch (e) { loi.push(`${e.message} — "${bt}"`); continue }
      for (let i = 1; i < vals.length; i++) if (!bang(vals[i], vals[0])) loi.push(`phép tính sai: "${bt}" (vế ${i + 1} ra ${chu(vals[i])} ≠ ${chu(vals[0])})`)
      const cuoi = vals.at(-1)
      if (mDv) kq.push({ loai: mDv[2] ? 'S' : 'D', v: nhan(cuoi, F(mDv[2] ? HS[mDv[1]] * HS[mDv[1]] : HS[mDv[1]])), dv: mDv[1] })
      else if (/^ \(phần\)/.test(sau)) kq.push({ loai: 'P', v: cuoi })
      else if (/Vì \$$/.test(p2.slice(Math.max(0, m.index - 4), m.index + 1))) {
        // "Vì $c\times c=S$ nên cạnh … dài c u." — tìm cạnh hình vuông từ diện tích: số sau chữ "dài" phải đúng là c
        const mc = /^(\d+(?:,\d+)?)\\times (\d+(?:,\d+)?)=/.exec(bt), mn = /^ nên [^.]*? dài (\d+(?:,\d+)?) (cm|dm|m)\./.exec(sau)
        if (!mc || mc[1] !== mc[2] || !mn) loi.push(`dòng "Vì …" không đúng khuôn tìm cạnh hình vuông: $${bt}$`)
        else if (!bang(so(mn[1]), so(mc[1]))) loi.push(`dòng "Vì …": cạnh kết luận ${mn[1]} khác ${mc[1]}`)
        else kq.push({ loai: 'D', v: dai(mn[1], mn[2]), dv: mn[2] })
      }
      else if (!/\\%/.test(bt)) loi.push(`phép tính không ghi đơn vị: $${bt}$`)
    }
    if (!kq.some((k) => k.loai === 'D' || k.loai === 'S')) loi.push('Phần 2 không có phép tính ra số đo nào')
    // mọi số trong đề phải được dùng ở Phần 2 (không dữ kiện thừa; đề và lời giải nói cùng một bộ số)
    const soP2 = new Set(p2.match(/\d+(?:,\d+)?/g) ?? [])
    for (const x of new Set(nd.match(/\d+(?:,\d+)?/g) ?? [])) if (!soP2.has(x)) loi.push(`số ${x} trong đề không xuất hiện ở Phần 2 (dữ kiện thừa hoặc đề lệch lời giải)`)
    // (1)(2) đọc đề, giải lại
    const doc = DOC[c.mau]; if (!doc) return loi
    const dl = []; const r = doc(nd, dl); loi.push(...dl)
    if (!r || dl.length) return loi
    const dvDe = new Set(r.dv); if (!r.dvTuDo && dvDe.size !== 1) loi.push(`đề dùng ${dvDe.size} đơn vị khác nhau`)
    for (const k of kq) if ((k.loai === 'D' || k.loai === 'S') && !dvDe.has(k.dv)) loi.push(`Phần 2 dùng đơn vị ${k.dv} không có trong đề`)
    // đáp án
    if (r.dap.length === 1 && r.dap[0].loai === 'chu') { if (da !== r.dap[0].chu) loi.push(`ĐÁP ÁN SAI: giải lại ra "${r.dap[0].chu}", dap_an ghi "${da}"`) }
    else {
      const ds = [...da.matchAll(/\$(\d+(?:,\d+)?)(?:\\,(cm|dm|m)\^2\$|\$ (cm|dm|m)\b)/g)].map((m) => (m[2] ? { loai: 'S', v: dtich(m[1], m[2]), dv: m[2] } : { loai: 'D', v: dai(m[1], m[3]), dv: m[3] }))
      if (ds.length !== r.dap.length) loi.push(`đáp án có ${ds.length} kết quả, đề hỏi ${r.dap.length}`)
      else r.dap.forEach((q, i) => {
        if (ds[i].loai !== q.loai) loi.push(`đáp án ý ${i + 1}: lẫn đơn vị độ dài / diện tích`)
        else if (!bang(ds[i].v, q.v)) loi.push(`ĐÁP ÁN SAI ở ý ${i + 1}: giải lại ra ${chu(chia(q.v, F(q.loai === 'S' ? HS[ds[i].dv] ** 2n : HS[ds[i].dv])))} ${ds[i].dv}, dap_an ghi ${da}`)
        if (q.dv && ds[i].dv !== q.dv) loi.push(`đáp án ý ${i + 1} phải theo đơn vị ${q.dv} như đề yêu cầu`)
        if (!dvDe.has(ds[i].dv)) loi.push(`đáp án ý ${i + 1} dùng đơn vị không có trong đề`)
        if (!kq.some((k) => k.loai === q.loai && bang(k.v, q.v))) loi.push(`Phần 2 không có dòng nào tính ra kết quả ý ${i + 1}`)
      })
    }
    if (c.so_do && r.sd && p2.includes(SD)) kiemSoDo(c.so_do, r.sd, nd, p2, loi)
    // kết quả trung gian
    for (const t of r.tg) if (!kq.some((k) => k.loai === t.loai && bang(k.v, t.v))) loi.push(`Phần 2 thiếu dòng tính ra ${t.loai === 'S' ? 'diện tích' : 'độ dài'} trung gian ${chu(t.v)} (đổi về ${t.loai === 'S' ? 'cm²' : 'cm'})`)
  } catch (e) { loi.push('bộ kiểm vấp: ' + e.message) }
  return loi
}

// ── chạy tay ────────────────────────────────────────────────────────────────────────────────────────────────────
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const tep = process.argv.slice(2).find((x) => !x.startsWith('--')) ?? 'kho-rules/dai/clone/k5T-tg-A.json'
  const lo = JSON.parse(readFileSync(tep, 'utf8'))
  let sai = 0
  for (const c of lo) { const l = kiemCau(c); if (l.length) { sai++; console.log(`✘ ${c.id} ${c.mau}: ${l.join(' · ')}`) } }
  const trung = lo.length - new Set(lo.map((c) => c.noi_dung)).size; if (trung) { sai++; console.log(`✘ ${trung} đề trùng nhau trong lô`) }
  const dem = {}; for (const c of lo) dem[c.dang] = (dem[c.dang] ?? 0) + 1
  for (const [d, n] of Object.entries(dem)) if (n !== 15) { sai++; console.log(`✘ dạng ${d} có ${n} câu (phải 15)`) }
  console.log(sai ? `\n${sai} lỗi / ${lo.length} câu` : `✔ ${lo.length}/${lo.length} câu đạt bộ kiểm độc lập (${Object.keys(dem).length} dạng × 15)`)
  if (process.argv.includes('--tu-thu')) {
    const cong1 = (m) => String(Number(m.replace(',', '.')) + 1).replace('.', ',')
    const doiSoThu = (s, k) => { let i = -1; return s.replace(/\d+(?:,\d+)?/g, (m) => (++i === k ? cong1(m) : m)) }
    const demSo = (s) => (s.match(/\d+(?:,\d+)?/g) ?? []).length
    const sdSua = (c, fn) => { const m = JSON.parse(JSON.stringify(c.so_do)); fn(m); return { ...c, so_do: m } }
    const doiDa = (c) => { const moi = /\d/.test(c.dap_an) ? doiSoThu(c.dap_an, 0) : c.dap_an.replace(/cân tại \$[A-Z]\$|đều|thường|cân$/, (w) => (w === 'thường' ? 'cân' : 'thường')); return { ...c, dap_an: moi, loi_giai: c.loi_giai.replace(`Đáp số: ${c.dap_an}.`, `Đáp số: ${moi}.`) } }
    /** mọi dòng tính trong Phần 2: đổi KẾT QUẢ (số cuối) hoặc TOÁN HẠNG ĐẦU — mỗi dòng một bản sai */
    const saiDong = (c, cach) => {
      const [p1, p2] = c.loi_giai.split('**Phần 2. Trình bày**'); const out = []
      for (const m of p2.matchAll(/\$([^$]*=[^$]*)\$/g)) {
        const bt = m[1], n = demSo(bt.replace(/\\,\((cm|dm|m)(\^2)?\)$/, '').replace(/\^2/g, '')), k = cach === 'kq' ? n - 1 : 0
        const moi = doiSoThu(bt, k); if (moi === bt) continue
        out.push({ ...c, loi_giai: p1 + '**Phần 2. Trình bày**' + p2.slice(0, m.index) + '$' + moi + '$' + p2.slice(m.index + m[0].length) })
      }
      return out
    }
    const KIEU = {
      'đổi đáp án (+ dòng Đáp số)': (c) => [doiDa(c)],
      'đổi số ĐẦU TIÊN trong đề': (c) => [{ ...c, noi_dung: doiSoThu(c.noi_dung, 0) }],
      'đổi số CUỐI CÙNG trong đề': (c) => [{ ...c, noi_dung: doiSoThu(c.noi_dung, demSo(c.noi_dung) - 1) }],
      'đổi MỌI số trong đề (từng số một)': (c) => Array.from({ length: demSo(c.noi_dung) }, (_, k) => ({ ...c, noi_dung: doiSoThu(c.noi_dung, k) })),
      'đổi kết quả từng dòng Phần 2': (c) => saiDong(c, 'kq'),
      'đổi toán hạng đầu từng dòng Phần 2': (c) => saiDong(c, 'dau'),
      'chèn ký hiệu cấm': (c) => [{ ...c, loi_giai: c.loi_giai.replace('Bài giải', 'Bài giải\n\nGọi chiều cao là $x$ ⇒ …') }],
      // ── sơ đồ (chỉ câu có so_do; riêng "gắn so_do" áp cho câu không có) ──
      'sơ đồ: đổi số phần hàng 1 (+1)': (c) => (c.so_do ? [sdSua(c, (m) => { m.hang[0].phan = (m.hang[0].phan ?? 1) + 1 })] : []),
      'sơ đồ: đổi số phần hàng 2 (+1)': (c) => (c.so_do ? [sdSua(c, (m) => { m.hang[1].phan = (m.hang[1].phan ?? 1) + 1 })] : []),
      'sơ đồ: đổi số phần + sửa nhãn cho veSoDo vẫn vẽ (sai đề nhưng tự khớp)': (c) => (c.so_do ? [sdSua(c, (m) => {
        m.hang[0].phan = (m.hang[0].phan ?? 1) + 1; const g = m.gia_tri_phan, them = m.hang.reduce((a, h) => a + (h.them ? Number(h.them.split(' ')[0].replace(',', '.')) : 0), 0)
        const dv = (m.tong ?? m.hieu).split(' ')[1], tg = m.hang.map((h) => (h.phan ?? 1) * g + (h.them ? Number(h.them.split(' ')[0].replace(',', '.')) : 0))
        if (m.tong) m.tong = `${String(Math.round((tg[0] + tg[1]) * 100) / 100).replace('.', ',')} ${dv}`; else m.hieu = `${String(Math.round(Math.abs(tg[0] - tg[1]) * 100) / 100).replace('.', ',')} ${dv}`; void them
      })] : []),
      'sơ đồ: hoán đổi số phần hai hàng': (c) => (c.so_do && (c.so_do.hang[0].phan ?? 1) !== (c.so_do.hang[1].phan ?? 1) ? [sdSua(c, (m) => { [m.hang[0].phan, m.hang[1].phan] = [m.hang[1].phan, m.hang[0].phan] })] : []),
      'sơ đồ: hoán đổi nhãn hai hàng': (c) => (c.so_do ? [sdSua(c, (m) => { [m.hang[0].nhan, m.hang[1].nhan] = [m.hang[1].nhan, m.hang[0].nhan] })] : []),
      'sơ đồ: đổi số nhãn tổng / hiệu (+1)': (c) => (c.so_do ? [sdSua(c, (m) => { const k = m.tong ? 'tong' : 'hieu'; m[k] = doiSoThu(m[k], 0) })] : []),
      'sơ đồ: đổi số đoạn thêm (+1)': (c) => (c.so_do?.hang.some((h) => h.them) ? [sdSua(c, (m) => { const h = m.hang.find((h) => h.them); h.them = doiSoThu(h.them, 0) })] : []),
      'sơ đồ: đổi gia_tri_phan': (c) => (c.so_do ? [sdSua(c, (m) => { m.gia_tri_phan += 1 })] : []),
      'sơ đồ: thêm nhãn suy ra sau (lộ đáp số)': (c) => (c.so_do ? [sdSua(c, (m) => {
        const tg = m.hang.map((h) => (h.phan ?? 1) * m.gia_tri_phan + (h.them ? Number(h.them.split(' ')[0].replace(',', '.')) : 0)), dv = (m.tong ?? m.hieu).split(' ')[1]
        if (m.tong) m.hieu = `${String(Math.round(Math.abs(tg[0] - tg[1]) * 100) / 100).replace('.', ',')} ${dv}`; else m.tong = `${String(Math.round((tg[0] + tg[1]) * 100) / 100).replace('.', ',')} ${dv}`
      })] : []),
      'sơ đồ: tieu_de quá 40 ký tự': (c) => (c.so_do ? [sdSua(c, (m) => { m.tieu_de = 'Sơ đồ biểu diễn hai đại lượng cần tìm của bài toán này' })] : []),
      'sơ đồ: xoá so_do (giữ dòng "Ta có sơ đồ:")': (c) => (c.so_do ? [(({ so_do, ...r }) => r)(c)] : []),
      'sơ đồ: xoá dòng "Ta có sơ đồ:" + mô tả (giữ so_do)': (c) => (c.so_do ? [{ ...c, loi_giai: c.loi_giai.replace(/\n\nTa có sơ đồ:\n\n\([^\n]*\)/, '') }] : []),
      'sơ đồ: đổi một số trong mô tả bằng lời': (c) => (c.so_do ? [{ ...c, loi_giai: c.loi_giai.replace(/(Ta có sơ đồ:\n\n)(\([^\n]*\))/, (w, a, b) => a + doiSoThu(b, 0)) }] : []),
      'sơ đồ: dời "Ta có sơ đồ:" xuống trước Đáp số': (c) => (c.so_do ? [(() => { const mo = /\n\nTa có sơ đồ:\n\n\([^\n]*\)/.exec(c.loi_giai)[0]; const lg = c.loi_giai.replace(mo, ''); const i = lg.lastIndexOf('\n\nĐáp số:'); return { ...c, loi_giai: lg.slice(0, i) + mo + lg.slice(i) } })()] : []),
      'sơ đồ: gắn so_do vào câu không có bước số phần': (c) => (!c.so_do ? [{ ...c, so_do: lo.find((x) => x.so_do).so_do }] : []),
      'chèn số thập phân dấu chấm': (c) => [{ ...c, noi_dung: c.noi_dung.replace(/(\d+),(\d+)|(\d+)(?= (cm|dm|m)\b)/, (m, a, b, n) => (a ? `${a}.${b}` : `${n}.5`)) }],
    }
    console.log('\nTỰ THỬ (cố tình làm sai):')
    let tong = 0, tongBat = 0
    for (const [ten, fn] of Object.entries(KIEU)) {
      let thu = 0, bat = 0; const lot = []
      for (const c of lo) for (const s of fn(c)) { thu++; if (kiemCau(s).length) bat++; else lot.push(c.id) }
      tong += thu; tongBat += bat
      console.log(`  ${bat === thu ? '✔' : '✘'} ${ten}: bắt ${bat}/${thu}${lot.length ? ' — lọt: ' + [...new Set(lot)].join(', ') : ''}`)
    }
    console.log(`  Tổng: bắt ${tongBat}/${tong} (${((tongBat / tong) * 100).toFixed(1)}%)`)
    if (tongBat !== tong) sai++
  }
  process.exit(sai ? 1 : 0)
}
