// ============================================================================
// k5T-tg-A-sinh.mjs — SINH bài lẻ Toán 5T, chuyên đề "Tam giác và hình thang" NCH00664, TRẠM A (Thùy 06/12: "mỗi dạng clone thành 15 câu").
// Nhóm A = các dạng LỜI VĂN, KHÔNG HÌNH (hinh: null mọi câu):
//   NDB03021 Nhận biết các dạng tam giác / hình thang            (md2) — 15 câu, 4 mẫu
//   NDB03022 Tính diện tích tam giác / hình thang                (md3) — 15 câu, 5 mẫu
//   NDB03023 Suy ngược đáy / chiều cao từ diện tích              (md3) — 15 câu, 5 mẫu
//   NDB03024 Hình chữ nhật, vuông, bình hành, thoi               (md3) — 15 câu, 5 mẫu
//   NDB03031 Hình thang: kéo dài cạnh, thay đổi đáy              (md3) — 15 câu, 5 mẫu
//   node scripts/kho/clone/k5T-tg-A-sinh.mjs --ra kho-rules/dai/clone/k5T-tg-A.json
// Hạt giống cố định ⇒ chạy lại ra đúng lô. Bộ KIỂM độc lập (không import gì từ file này): k5T-tg-A-kiem.mjs.
// Luật giải: spec-giai-bai.md mục Khối 5T + bảng CẤM tiểu học (Khối 4T): không gọi ẩn, không ⇒ ⇔ ∈, không "chuyển vế".
// Bước tổng–tỉ / hiệu–tỉ / tổng–hiệu có SƠ ĐỒ (điều phối 06/12, luật 5T (b) + (c) [09/10]): trường `so_do` cho veSoDo (scripts/kho/so-do-doan-thang.mjs)
// + dòng "Ta có sơ đồ:" và mô tả bằng lời trong ngoặc ở Phần 2. Nhãn tổng/hiệu chỉ là dữ kiện đề cho hoặc đã tính ở dòng trước.
// Câu KHÔNG có bước này không có khoá so_do (giữ nguyên byte so với lô trước). Danh sách câu có sơ đồ in ra cuối lượt chạy.
// ============================================================================
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const rnd = mulberry32(20261206)
const pick = (a) => a[Math.floor(rnd() * a.length)]
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1))
const r2 = (x) => Math.round(x * 100) / 100
const dep = (x) => x > 0 && Math.abs(x * 100 - Math.round(x * 100)) < 1e-6          // dương, ≤ 2 chữ số thập phân
const dp1 = (x) => Math.abs(x * 10 - Math.round(x * 10)) < 1e-6
const tiHop = (x, y) => x / y >= 0.4 && x / y <= 2.5
const nguyen = (x) => Math.abs(x - Math.round(x)) < 1e-9
const fmt = (x) => String(r2(x)).replace('.', ',')
const D = (v, u) => `${fmt(v)} ${u}`                               // độ dài trong câu chữ: 7 cm
const S2 = (v, u) => `$${fmt(v)}\\,${u}^2$`                         // diện tích trong câu chữ: $54\,cm^2$
const kqD = (bt, v, u) => `$${bt}=${fmt(v)}\\,(${u})$`              // dòng tính ra độ dài
const kqS = (bt, v, u) => `$${bt}=${fmt(v)}\\,(${u}^2)$`            // dòng tính ra diện tích
const kqP = (bt, v) => `$${bt}=${fmt(v)}$ (phần)`                    // dòng đếm số phần
const daD = (v, u) => `$${fmt(v)}$ ${u}`                             // đáp án độ dài: $13,2$ cm
const daS = (v, u) => `$${fmt(v)}\\,${u}^2$`                         // đáp án diện tích
const ps = (p, q) => `\\dfrac{${p}}{${q}}`
const psT = (p, q) => `$${ps(p, q)}$`
const pt = (k) => `$${fmt(k)}\\%$`
const UN = { cm: 'xăng-ti-mét', dm: 'đề-xi-mét', m: 'mét' }
const HS = { cm: 1, dm: 10, m: 100 }                                // đổi về cm
const cap = (s) => s[0].toUpperCase() + s.slice(1)
const CO_SO_PHAN = []
const DUNG = new Set()                                               // bộ số khoá đã dùng — tránh hai câu gần trùng
const moi = (k) => (DUNG.has(k) ? false : (DUNG.add(k), true))                                                // câu có bước tổng–tỉ / hiệu–tỉ / tổng–hiệu

function loiGiai({ matChot, buoc, chuY, dong, dapSo }) {
  if (buoc.length < 3 || buoc.length > 6) throw new Error(`số bước ${buoc.length}`)
  return ['**Phần 1. Hướng dẫn**', `**Mấu chốt:** ${matChot}`, ...buoc.map((b, i) => `**Bước ${i + 1}.** ${b}`), `**Chú ý:** ${chuY}`, '**Phần 2. Trình bày**', 'Bài giải', ...dong, `Đáp số: ${dapSo}.`].join('\n\n')
}
const mk = (dang, mau, loai_cau, noi_dung, dap_an, loi_giai, soPhan = null, so_do = null) => ({ dang, mau, loai_cau, noi_dung, dap_an, loi_giai, hinh: null, ...(so_do ? { so_do } : {}), _soPhan: soPhan })
/** sơ đồ đoạn thẳng 2 hàng + dòng mô tả bằng lời (luật 5T: "(Số bé 1 phần; Số lớn 3 phần; tổng 96)") — đoạn = 1 phần không tỉ số (tổng–hiệu) */
function soDo2({ gtp, h1, h2, tong, hieu, u }) {
  const ds = [h1, h2].map((h) => ({ nhan: h.nhan, phan: h.phan, ...(h.them != null ? { them: D(h.them, u) } : {}) }))
  const m = { gia_tri_phan: gtp, hang: ds, ...(tong != null ? { tong: D(tong, u) } : {}), ...(hieu != null ? { hieu: D(hieu, u) } : {}), dau_hoi: ds.map((h) => h.nhan) }
  const tu = (h) => (h.dv === 'đoạn' ? `${h.nhan} 1 đoạn${h.them != null ? ` và ${D(h.them, u)}` : ''}` : `${h.nhan} ${h.phan} phần`)
  const loi = `(${tu(h1)}; ${tu(h2)}; ${tong != null ? `tổng ${D(tong, u)}` : `hiệu ${D(hieu, u)}`})`
  return { so_do: m, dong: ['Ta có sơ đồ:', loi] }
}
/** thử sinh tới khi điều kiện số đẹp thoả */
function thu(fn, lan = 20000) { for (let i = 0; i < lan; i++) { const r = fn(); if (r) return r } throw new Error('không ra số đẹp') }
const seg = (ten, x, y) => (ten.indexOf(x) < ten.indexOf(y) ? x + y : y + x)   // tên đoạn theo thứ tự chữ trong tên hình
const TEN3 = [['A', 'B', 'C'], ['M', 'N', 'P'], ['D', 'E', 'G'], ['H', 'I', 'K'], ['P', 'Q', 'R'], ['E', 'G', 'H'], ['A', 'M', 'N'], ['K', 'P', 'Q']]
const TEN4 = [['A', 'B', 'C', 'D'], ['M', 'N', 'P', 'Q'], ['D', 'E', 'G', 'H'], ['I', 'K', 'M', 'N'], ['E', 'G', 'H', 'K']]
const vuongPy = (a, b, c) => { const [x, y, z] = [a, b, c].sort((p, q) => p - q); return Math.abs(x * x + y * y - z * z) < 1e-9 }

// ============================================================================
// NDB03021 — Nhận biết các dạng tam giác / hình thang (md2)
// ============================================================================
function sinh21() {
  const ds = [], DANG = 'NDB03021'
  // M1 — tam giác biết chu vi (4): v1 hai cạnh + "không có góc vuông" ⇒ cạnh thứ ba ⇒ cân / thường · v2 một cạnh + "hai cạnh còn lại bằng nhau" ⇒ đều / cân
  for (const kieu of ['v1can', 'v2deu', 'v1thuong', 'v2can']) {
    const ten = pick(TEN3), [X, Y, Z] = ten, N = ten.join(''), u = pick(['cm', 'dm', 'cm', 'm'])
    if (kieu.startsWith('v1')) {
      const so = thu(() => {
        const tp = rnd() < 0.35, s = ri(5, 16) + (tp ? 0.5 : 0)
        if (kieu === 'v1can') { const b = ri(4, 2 * Math.floor(s) - 1); if (b === s) return null; return rnd() < 0.5 ? { a: s, b, c: s, dinh: X, e: [X + Y, Z + X] } : { a: b, b: s, c: s, dinh: Z, e: [Y + Z, Z + X] } }
        const a = s, b = ri(5, 18), c = ri(5, 18)
        if (a === b || b === c || a === c) return null
        if (!(a + b > c && b + c > a && a + c > b) || vuongPy(a, b, c)) return null
        return { a, b, c }
      })
      const P = so.a + so.b + so.c, XY = X + Y, YZ = Y + Z, ZX = Z + X, can = kieu === 'v1can'
      const nd = `Tam giác ${N} có chu vi ${D(P, u)}, cạnh ${XY} dài ${D(so.a, u)}, cạnh ${YZ} dài ${D(so.b, u)} và tam giác không có góc vuông. Hỏi tam giác ${N} là tam giác gì?`
      const da = can ? `Tam giác cân tại $${so.dinh}$` : 'Tam giác thường'
      const lg = loiGiai({
        matChot: `Biết chu vi và hai cạnh thì tìm được cạnh thứ ba; có đủ ba cạnh thì so sánh độ dài ba cạnh và xét góc vuông để gọi tên tam giác.`,
        buoc: [`Lấy chu vi trừ đi tổng hai cạnh ${XY} và ${YZ} để được cạnh ${ZX}.`,
          `So sánh độ dài ba cạnh ${XY}, ${YZ}, ${ZX}: có hai cạnh nào bằng nhau không, ba cạnh có bằng nhau không.`,
          `Đề cho tam giác không có góc vuông; đối chiếu định nghĩa để gọi tên tam giác.`],
        chuY: can ? `Tam giác cân có hai cạnh bằng nhau; hai cạnh bằng nhau ở đây là ${so.e[0]} và ${so.e[1]}, chung đỉnh ${so.dinh}, nên tam giác cân tại ${so.dinh}.` : `Chỉ kết luận "cân" khi có hai cạnh bằng nhau thật sự theo số đo; ở đây ba cạnh dài khác nhau.`,
        dong: [`Độ dài cạnh ${ZX} là: ${kqD(`${fmt(P)}-(${fmt(so.a)}+${fmt(so.b)})`, so.c, u)}`,
          can ? `Tam giác ${N} có hai cạnh ${so.e[0]} và ${so.e[1]} cùng dài ${D(so.c, u)}, cạnh còn lại dài ${D(so.dinh === X ? so.b : so.a, u)}.`
            : `Ba cạnh ${XY}, ${YZ}, ${ZX} dài lần lượt ${D(so.a, u)}, ${D(so.b, u)}, ${D(so.c, u)}, không có hai cạnh nào bằng nhau; tam giác lại không có góc vuông.`,
          `Vậy tam giác ${N} là tam giác ${can ? `cân tại ${so.dinh}` : 'thường'}.`],
        dapSo: da,
      })
      ds.push(mk(DANG, 'nb_tg_chu_vi', 'tu_luan', nd, da, lg))
    } else {
      const deu = kieu === 'v2deu'
      const so = thu(() => {
        const tp = rnd() < 0.3, a = ri(5, 16) + (tp ? 0.5 : 0)
        if (deu) return { a, s: a }
        const s = ri(5, 16) + (rnd() < 0.3 ? 0.5 : 0); if (s === a || 2 * s <= a) return null
        return { a, s }
      })
      const P = so.a + 2 * so.s, YZ = Y + Z, XY = X + Y, XZ = X + Z
      const nd = `Tam giác ${N} có chu vi ${D(P, u)}, cạnh ${YZ} dài ${D(so.a, u)}, hai cạnh còn lại ${XY} và ${XZ} dài bằng nhau. Hỏi tam giác ${N} là tam giác gì?`
      const da = deu ? 'Tam giác đều' : `Tam giác cân tại $${X}$`
      const lg = loiGiai({
        matChot: `Hai cạnh ${XY} và ${XZ} dài bằng nhau nên lấy chu vi trừ cạnh ${YZ} rồi chia đôi là được độ dài mỗi cạnh; sau đó so với cạnh ${YZ} để biết tam giác có hai hay ba cạnh bằng nhau.`,
        buoc: [`Tìm tổng hai cạnh ${XY} và ${XZ}: lấy chu vi trừ đi cạnh ${YZ}.`,
          `Hai cạnh này bằng nhau nên mỗi cạnh bằng tổng chia cho 2.`,
          `So sánh độ dài mỗi cạnh vừa tìm với cạnh ${YZ} rồi đối chiếu định nghĩa tam giác cân, tam giác đều.`],
        chuY: deu ? `Tam giác đều cũng là tam giác cân, nhưng khi ba cạnh bằng nhau thì gọi đúng tên là tam giác đều.` : `Tam giác cân tại ${X} vì ${X} là đỉnh chung của hai cạnh bằng nhau ${XY} và ${XZ}; cạnh ${YZ} khác hai cạnh kia nên không phải tam giác đều.`,
        dong: [`Tổng độ dài hai cạnh ${XY} và ${XZ} là: ${kqD(`${fmt(P)}-${fmt(so.a)}`, 2 * so.s, u)}`,
          `Độ dài mỗi cạnh ${XY}, ${XZ} là: ${kqD(`${fmt(2 * so.s)}:2`, so.s, u)}`,
          deu ? `Ba cạnh ${XY}, ${XZ}, ${YZ} cùng dài ${D(so.a, u)}.` : `Tam giác ${N} có hai cạnh ${XY} và ${XZ} cùng dài ${D(so.s, u)}, cạnh ${YZ} dài ${D(so.a, u)}.`,
          `Vậy tam giác ${N} là tam giác ${deu ? 'đều' : `cân tại ${X}`}.`],
        dapSo: da,
      })
      ds.push(mk(DANG, 'nb_tg_chu_vi', 'tu_luan', nd, da, lg))
    }
  }

  // M2 — tam giác vuông: tìm cạnh góc vuông thứ hai ⇒ a) loại tam giác b) đường cao hạ từ một đỉnh xuống cạnh góc vuông kia (4)
  for (const kieu of ['tong', 'kem', 'ps', 'tong']) {
    const ten = pick(TEN3), N = ten.join(''), R = pick(ten), [O1, O2] = ten.filter((x) => x !== R), u = pick(['cm', 'dm', 'cm'])
    const L1 = seg(ten, R, O1), L2 = seg(ten, R, O2)
    let l1, l2, mo, tinh
    if (kieu === 'tong') {
      const l = ri(5, 16) + (rnd() < 0.3 ? 0.5 : 0); l1 = l2 = l
      mo = `Tam giác ${N} vuông tại ${R}, tổng độ dài hai cạnh góc vuông ${L1} và ${L2} là ${D(2 * l, u)} và hai cạnh này dài bằng nhau.`
      tinh = [`Độ dài mỗi cạnh góc vuông ${L1}, ${L2} là: ${kqD(`${fmt(2 * l)}:2`, l, u)}`]
    } else if (kieu === 'kem') {
      l1 = ri(8, 18); const d = ri(2, l1 - 4); l2 = l1 - d
      mo = `Tam giác ${N} vuông tại ${R} có cạnh ${L1} dài ${D(l1, u)}, cạnh ${L2} ngắn hơn cạnh ${L1} ${D(d, u)}.`
      tinh = [`Độ dài cạnh ${L2} là: ${kqD(`${fmt(l1)}-${fmt(d)}`, l2, u)}`]
    } else {
      const [p, q] = pick([[3, 4], [2, 3], [3, 5], [4, 5]]), k = ri(2, 4); l1 = q * k; l2 = p * k
      mo = `Tam giác ${N} vuông tại ${R} có cạnh ${L1} dài ${D(l1, u)}, cạnh ${L2} bằng ${psT(p, q)} cạnh ${L1}.`
      tinh = [`Độ dài cạnh ${L2} là: ${kqD(`${fmt(l1)}\\times ${ps(p, q)}`, l2, u)}`]
    }
    const Q = pick([O1, O2]), Qo = Q === O1 ? O2 : O1, hq = Q === O1 ? l1 : l2, canh = seg(ten, R, Qo)
    const can = l1 === l2
    const nd = `${mo}\na) Tam giác ${N} thuộc những loại tam giác nào?\nb) Đường cao hạ từ ${Q} xuống cạnh ${canh} là đoạn nào? Đường cao đó dài bao nhiêu ${UN[u]}?`
    const da = `a) tam giác ${can ? 'vuông cân' : 'vuông'}; b) đoạn $${Q}${R}$, dài $${fmt(hq)}$ ${u}`
    const lg = loiGiai({
      matChot: `Tam giác vuông tại ${R} thì hai cạnh ${L1}, ${L2} là hai cạnh góc vuông, vuông góc với nhau tại ${R}; vì vậy mỗi cạnh góc vuông là đường cao ứng với cạnh góc vuông còn lại.`,
      buoc: [kieu === 'tong' ? `Hai cạnh góc vuông bằng nhau nên mỗi cạnh bằng tổng chia cho 2.` : `Tìm độ dài cạnh ${L2} từ cạnh ${L1}.`,
        `Tam giác có góc vuông ở ${R} nên là tam giác vuông; so sánh hai cạnh góc vuông để xem có còn là tam giác cân không.`,
        `Cạnh ${Q}${R} vuông góc với cạnh ${canh} tại ${R} nên ${Q}${R} là đường cao hạ từ ${Q} xuống ${canh}; độ dài đường cao bằng độ dài cạnh ${seg(ten, R, Q)}.`],
      chuY: can ? `Một tam giác có thể mang hai tên cùng lúc: vừa vuông vừa cân thì gọi là tam giác vuông cân.` : `Hai cạnh góc vuông dài khác nhau nên tam giác ${N} chỉ là tam giác vuông, không phải tam giác vuông cân.`,
      dong: [`a) ${tinh[0]}`,
        `Tam giác ${N} có góc vuông ở đỉnh ${R} nên là tam giác vuông.`,
        can ? `Hai cạnh góc vuông ${L1} và ${L2} cùng dài ${D(l1, u)} nên tam giác ${N} còn là tam giác cân.` : `Hai cạnh góc vuông ${L1} (${D(l1, u)}) và ${L2} (${D(l2, u)}) không bằng nhau nên tam giác ${N} không phải tam giác vuông cân.`,
        `Vậy tam giác ${N} là tam giác ${can ? 'vuông cân' : 'vuông'}.`,
        `b) Cạnh ${seg(ten, R, Q)} vuông góc với cạnh ${canh} tại ${R} nên đoạn ${Q}${R} là đường cao hạ từ ${Q} xuống cạnh ${canh}.`,
        `Vậy đường cao hạ từ ${Q} xuống cạnh ${canh} là đoạn ${Q}${R}, dài ${D(hq, u)}.`],
      dapSo: da,
    })
    ds.push(mk(DANG, 'nb_tg_vuong', 'tu_luan', nd, da, lg))
  }

  // M3 — hình thang biết chu vi, hai đáy, một cạnh bên ⇒ cạnh bên kia ⇒ cân / thường (4)
  for (const kieu of ['can', 'thuong', 'can', 'thuong']) {
    const ten = pick(TEN4), [A, B, C, Dd] = ten, N = ten.join(''), u = pick(['cm', 'dm', 'm'])
    const so = thu(() => {
      const a = ri(4, 14), b = a + ri(3, 12), c = ri(4, 15) + (rnd() < 0.25 ? 0.5 : 0), e = b - a
      if (kieu === 'can') { if (!(e < 2 * c)) return null; return { a, b, c, d: c } }
      const d = ri(4, 15); if (d === c) return null
      if (!(Math.abs(c - d) < e && e < c + d)) return null
      if (Math.abs(c * c + e * e - d * d) < 1e-9 || Math.abs(d * d + e * e - c * c) < 1e-9) return null
      return { a, b, c, d }
    })
    const AB = A + B, CD = C + Dd, AD = A + Dd, BC = B + C, P = so.a + so.b + so.c + so.d, can = kieu === 'can'
    const nd = `Hình thang ${N} có hai đáy ${AB} và ${CD}, chu vi ${D(P, u)}. Biết đáy ${AB} dài ${D(so.a, u)}, đáy ${CD} dài ${D(so.b, u)}, cạnh bên ${AD} dài ${D(so.c, u)} và không có cạnh bên nào vuông góc với hai đáy. Hỏi hình thang ${N} là hình thang gì?`
    const da = can ? 'Hình thang cân' : 'Hình thang thường'
    const lg = loiGiai({
      matChot: `Chu vi hình thang là tổng bốn cạnh, nên lấy chu vi trừ ba cạnh đã biết thì được cạnh bên ${BC}; rồi so sánh hai cạnh bên và xét cạnh bên có vuông góc với đáy không.`,
      buoc: [`Tính cạnh bên ${BC}: lấy chu vi trừ đi tổng hai đáy và cạnh bên ${AD}.`,
        `So sánh hai cạnh bên ${AD} và ${BC}.`,
        `Đề cho không có cạnh bên nào vuông góc với hai đáy; đối chiếu định nghĩa hình thang cân, hình thang vuông để gọi tên.`],
      chuY: can ? `Hình thang cân là hình thang có hai CẠNH BÊN bằng nhau (không phải hai đáy bằng nhau).` : `Hình thang chỉ gọi là cân khi hai cạnh bên bằng nhau, gọi là vuông khi có một cạnh bên vuông góc với hai đáy; không có điều nào thì là hình thang thường.`,
      dong: [`Độ dài cạnh bên ${BC} là: ${kqD(`${fmt(P)}-(${fmt(so.a)}+${fmt(so.b)}+${fmt(so.c)})`, so.d, u)}`,
        can ? `Hai cạnh bên ${AD} và ${BC} cùng dài ${D(so.c, u)}.` : `Hai cạnh bên ${AD} (${D(so.c, u)}) và ${BC} (${D(so.d, u)}) không bằng nhau, và không có cạnh bên nào vuông góc với hai đáy.`,
        `Vậy hình thang ${N} là hình thang ${can ? 'cân' : 'thường'}.`],
      dapSo: da,
    })
    ds.push(mk(DANG, 'nb_th_chu_vi', 'tu_luan', nd, da, lg))
  }

  // M4 — hình thang có một cạnh bên vuông góc với hai đáy ⇒ a) hình thang vuông b) chiều cao (= cạnh bên đó, tính từ dữ kiện phụ) (3)
  for (const kieu of ['tbc', 'ps', 'kem']) {
    const ten = pick(TEN4), [A, B, C, Dd] = ten, N = ten.join(''), u = pick(['cm', 'dm', 'm'])
    const AB = A + B, CD = C + Dd, L = pick([A + Dd, B + C])
    let a, b, h, rel, tinh
    if (kieu === 'tbc') {
      ;({ a, b } = thu(() => { const a = ri(4, 14), b = a + ri(2, 12); return { a, b } })); h = (a + b) / 2
      rel = `cạnh ${L} dài bằng trung bình cộng độ dài hai đáy`; tinh = kqD(`(${fmt(a)}+${fmt(b)}):2`, h, u)
    } else if (kieu === 'ps') {
      const [p, q] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]])
      ;({ a, b, h } = thu(() => { const a = ri(3, 12), b = a + ri(2, 10), h = (a + b) * p / q; return nguyen(h) && h >= 3 ? { a, b, h } : null }))
      rel = `cạnh ${L} dài bằng ${psT(p, q)} tổng độ dài hai đáy`; tinh = kqD(`(${fmt(a)}+${fmt(b)})\\times ${ps(p, q)}`, h, u)
    } else {
      a = ri(4, 12); b = a + ri(3, 10); const dd = ri(2, a + b - 4); h = a + b - dd
      rel = `cạnh ${L} ngắn hơn tổng hai đáy ${D(dd, u)}`; tinh = `$${fmt(a)}+${fmt(b)}-${fmt(dd)}=${fmt(h)}\\,(${u})$`
    }
    const nd = `Hình thang ${N} có hai đáy ${AB} và ${CD}, cạnh bên ${L} vuông góc với hai đáy. Biết đáy ${AB} dài ${D(a, u)}, đáy ${CD} dài ${D(b, u)} và ${rel}.\na) Hình thang ${N} là hình thang gì?\nb) Chiều cao của hình thang ${N} dài bao nhiêu ${UN[u]}?`
    const da = `a) hình thang vuông; b) $${fmt(h)}$ ${u}`
    const lg = loiGiai({
      matChot: `Hình thang có một cạnh bên vuông góc với hai đáy là hình thang vuông; cạnh bên đó cũng chính là chiều cao của hình thang.`,
      buoc: [`Đề cho cạnh bên ${L} vuông góc với hai đáy nên hình thang ${N} là hình thang vuông.`,
        `Cạnh ${L} vuông góc với hai đáy nên ${L} chính là chiều cao của hình thang.`,
        `Tính độ dài cạnh ${L} từ dữ kiện đề cho về hai đáy.`],
      chuY: `Chiều cao của hình thang vuông là cạnh bên vuông góc với đáy, không phải cạnh bên còn lại (cạnh nghiêng).`,
      dong: [`a) Hình thang ${N} có cạnh bên ${L} vuông góc với hai đáy nên là hình thang vuông.`,
        `b) Cạnh ${L} vuông góc với hai đáy nên ${L} chính là chiều cao của hình thang ${N}.`,
        `Chiều cao của hình thang ${N} (độ dài cạnh ${L}) là: ${tinh}`],
      dapSo: da,
    })
    ds.push(mk(DANG, 'nb_th_vuong', 'tu_luan', nd, da, lg))
  }
  return ds
}

// ============================================================================
// NDB03022 — Tính diện tích tam giác / hình thang (md3)
// ============================================================================
function sinh22() {
  const ds = [], DANG = 'NDB03022'
  // D1 — tam giác: tổng và hiệu của cạnh đáy và chiều cao ⇒ diện tích (tổng–hiệu) (3)
  const BC1 = [{ vat: 'tấm bảng quảng cáo', u: 'm', lo: 6, hi: 30 }, { vat: 'lá cờ', u: 'dm', lo: 5, hi: 20 }, { vat: 'miếng bìa', u: 'cm', lo: 8, hi: 40 }]
  for (let i = 0; i < 3; i++) {
    const c = BC1[i], u = c.u, dayLon = i !== 1
    const so = thu(() => { const x = ri(c.lo, c.hi), y = ri(c.lo, c.hi); if (x - y < 2) return null; return { lon: x, be: y } })
    const [a, h] = dayLon ? [so.lon, so.be] : [so.be, so.lon], T = a + h, d = so.lon - so.be, S = a * h / 2
    const nd = `Một ${c.vat} hình tam giác có tổng độ dài cạnh đáy và chiều cao tương ứng là ${D(T, u)}, cạnh đáy ${dayLon ? 'dài hơn' : 'ngắn hơn'} chiều cao ${D(d, u)}. Tính diện tích ${c.vat} đó.`
    const [Be, Lon] = dayLon ? ['Chiều cao', 'Cạnh đáy'] : ['Cạnh đáy', 'Chiều cao']
    const sd = soDo2({ gtp: so.be, h1: { nhan: Be, phan: 1, dv: 'đoạn' }, h2: { nhan: Lon, phan: 1, dv: 'đoạn', them: d }, tong: T, u })
    const lg = loiGiai({
      matChot: `Biết tổng (${D(T, u)}) và hiệu (${D(d, u)}) của cạnh đáy và chiều cao nên đây là bài tổng – hiệu: tìm hai số trước rồi mới tính diện tích.`,
      buoc: [`Xác định số bé: ${dayLon ? 'chiều cao' : 'cạnh đáy'} ngắn hơn ${dayLon ? 'cạnh đáy' : 'chiều cao'} ${D(d, u)}.`,
        `Tìm số bé: lấy tổng trừ hiệu rồi chia cho 2.`,
        `Tìm số lớn: lấy số bé cộng với hiệu.`,
        `Tính diện tích: cạnh đáy nhân chiều cao rồi chia cho 2.`],
      chuY: `Tổng ${D(T, u)} chưa phải cạnh đáy; phải tách được cạnh đáy và chiều cao rồi mới dùng công thức diện tích.`,
      dong: [...sd.dong, `${Be} của ${c.vat} là: ${kqD(`(${fmt(T)}-${fmt(d)}):2`, so.be, u)}`,
        `${Lon} của ${c.vat} là: ${kqD(`${fmt(so.be)}+${fmt(d)}`, so.lon, u)}`,
        `Diện tích ${c.vat} là: ${kqS(`${fmt(a)}\\times ${fmt(h)}:2`, S, u)}`],
      dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'dt_tg_tong_hieu', 'tra_loi_ngan', nd, daS(S, u), lg, 'tổng–hiệu', sd.so_do))
  }

  // D2 — tam giác vuông: tổng hai cạnh góc vuông + tỉ số ⇒ diện tích (tổng–tỉ) (3)
  const TI = [[3, 2, 'gấp rưỡi'], [3, 1, 'gấp 3 lần'], [3, 5, null], [4, 1, 'gấp 4 lần'], [2, 3, null]]
  const daDung2 = new Set()
  for (let i = 0; i < 3; i++) {
    const ten = pick(TEN3), [X, Y, Z] = ten, N = ten.join(''), u = pick(['cm', 'dm', 'm']), XY = X + Y, XZ = X + Z
    const [p, q, chu] = TI[[0, 1, 2][i] + (i === 2 && rnd() < 0.5 ? 2 : 0)]
    const v = thu(() => { const v = ri(2, 8) + (rnd() < 0.3 ? 0.5 : 0); const S = p * v * q * v / 2; return dep(S) && !daDung2.has(v * (p + q)) ? v : null })
    daDung2.add(v * (p + q))
    const T = v * (p + q), xz = v * q, xy = v * p, S = xy * xz / 2
    const quanHe = chu ? `cạnh ${XY} ${chu} cạnh ${XZ}` : `cạnh ${XY} bằng ${psT(p, q)} cạnh ${XZ}`
    const nd = `Cho tam giác ${N} vuông tại ${X}. Biết tổng độ dài hai cạnh góc vuông là ${D(T, u)} và ${quanHe}. Tính diện tích tam giác ${N}.`
    const coi = chu === 'gấp rưỡi' ? `Cạnh ${XY} gấp rưỡi cạnh ${XZ} nên coi cạnh ${XZ} là ${q} phần bằng nhau thì cạnh ${XY} là ${p} phần như thế.` : `Coi cạnh ${XZ} là ${q} phần bằng nhau thì cạnh ${XY} là ${p} phần như thế.`
    const sd = soDo2({ gtp: v, h1: { nhan: `Cạnh ${XZ}`, phan: q }, h2: { nhan: `Cạnh ${XY}`, phan: p }, tong: T, u })
    const lg = loiGiai({
      matChot: `Tam giác vuông tại ${X} thì hai cạnh góc vuông ${XY}, ${XZ} là đáy và đường cao của nhau, nên diện tích bằng ${XY} nhân ${XZ} rồi chia 2. Hai cạnh này biết tổng và tỉ số nên tìm bằng cách giải bài toán tổng – tỉ.`,
      buoc: [`Đổi quan hệ giữa hai cạnh góc vuông thành số phần: ${XZ} là ${q} phần thì ${XY} là ${p} phần như thế.`,
        `Tính tổng số phần bằng nhau, rồi tìm ${XZ} bằng cách chia tổng cho số phần và nhân với ${q}.`,
        `Tìm ${XY} bằng cách lấy tổng trừ đi ${XZ}.`,
        `Tính diện tích: tích hai cạnh góc vuông chia cho 2.`],
      chuY: `Tổng ${D(T, u)} là tổng hai cạnh góc vuông, không phải chu vi tam giác.`,
      dong: [coi, ...sd.dong, `Tổng số phần bằng nhau là: ${kqP(`${p}+${q}`, p + q)}`,
        `Độ dài cạnh ${XZ} là: ${kqD(`${fmt(T)}:${p + q}\\times ${q}`, xz, u)}`,
        `Độ dài cạnh ${XY} là: ${kqD(`${fmt(T)}-${fmt(xz)}`, xy, u)}`,
        `Diện tích tam giác ${N} là: ${kqS(`${fmt(xy)}\\times ${fmt(xz)}:2`, S, u)}`],
      dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'dt_tg_vuong_tong_ti', 'tra_loi_ngan', nd, daS(S, u), lg, 'tổng–tỉ', sd.so_do))
  }

  // D3 — hình thang: đáy bé là phân số của đáy lớn, chiều cao là % của một đại lượng ⇒ diện tích (3)
  for (const ref of ['lon', 'tong', 'be']) {
    const u = pick(['cm', 'dm', 'm'])
    const so = thu(() => {
      const [p, q] = pick([[1, 2], [2, 3], [3, 4], [3, 5], [2, 5]]), b = q * ri(2, 8), a = b * p / q, k = pick([40, 45, 50, 60, 75, 80, 120, 125])
      const goc = ref === 'lon' ? b : ref === 'be' ? a : a + b, h = goc * k / 100, S = (a + b) * h / 2
      return dep(h) && dep(S) && h >= 3 ? { p, q, a, b, k, h, S } : null
    })
    const { p, q, a, b, k, h, S } = so, tenRef = { lon: 'đáy lớn', be: 'đáy bé', tong: 'tổng độ dài hai đáy' }[ref]
    const be = p === 1 && q === 2 ? 'bằng nửa đáy lớn' : `bằng ${psT(p, q)} đáy lớn`
    const nd = `Một hình thang có đáy lớn dài ${D(b, u)}, đáy bé ${be}, chiều cao bằng ${pt(k)} ${tenRef}. Tính diện tích hình thang đó.`
    const dong = [`Đáy bé của hình thang là: ${p === 1 && q === 2 ? kqD(`${fmt(b)}:2`, a, u) : kqD(`${fmt(b)}\\times ${ps(p, q)}`, a, u)}`]
    if (ref === 'tong') dong.push(`Tổng độ dài hai đáy là: ${kqD(`${fmt(b)}+${fmt(a)}`, a + b, u)}`, `Chiều cao của hình thang là: ${kqD(`${fmt(a + b)}\\times ${fmt(k)}\\%`, h, u)}`, `Diện tích hình thang là: ${kqS(`${fmt(a + b)}\\times ${fmt(h)}:2`, S, u)}`)
    else dong.push(`Chiều cao của hình thang là: ${kqD(`${fmt(ref === 'lon' ? b : a)}\\times ${fmt(k)}\\%`, h, u)}`, `Diện tích hình thang là: ${kqS(`(${fmt(b)}+${fmt(a)})\\times ${fmt(h)}:2`, S, u)}`)
    const lg = loiGiai({
      matChot: `Diện tích hình thang bằng tổng hai đáy nhân chiều cao rồi chia 2. Đề chỉ cho đáy lớn nên phải tìm đáy bé và chiều cao từ đáy lớn trước.`,
      buoc: [p === 1 && q === 2 ? `Tìm đáy bé: đáy bé bằng nửa đáy lớn nên lấy đáy lớn chia cho 2.` : `Tìm đáy bé: đáy bé bằng ${psT(p, q)} đáy lớn nên lấy đáy lớn nhân với ${psT(p, q)}.`,
        ...(ref === 'tong' ? [`Tính tổng hai đáy.`] : []),
        `Tìm chiều cao: chiều cao bằng ${fmt(k)}% ${tenRef} nên lấy ${tenRef} nhân với ${fmt(k)}%.`,
        `Áp dụng công thức: tổng hai đáy nhân chiều cao rồi chia cho 2.`],
      chuY: `Chiều cao tính theo ${tenRef}, không tính theo đại lượng khác; nhớ cộng hai đáy trước khi nhân với chiều cao.`,
      dong, dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'dt_th_phan_tram', 'tra_loi_ngan', nd, daS(S, u), lg))
  }

  // D4 — hình thang, đổi đơn vị: đáy lớn ở đơn vị lớn, đáy bé kém đáy lớn ở đơn vị nhỏ, chiều cao theo hai đáy ⇒ diện tích theo đơn vị nhỏ (3)
  const BC4 = [{ vat: 'tấm kính', U: 'm', u: 'dm', h: 'tbc' }, { vat: 'tấm bìa', U: 'dm', u: 'cm', h: 'tu' }, { vat: 'mặt bàn', U: 'm', u: 'dm', h: 'ba5' }]
  const UV = { cm: 'xăng-ti-mét vuông', dm: 'đề-xi-mét vuông', m: 'mét vuông' }
  for (const c of BC4) {
    const f = HS[c.U] / HS[c.u]
    const so = thu(() => {
      const b = ri(9, 30), d = ri(2, Math.floor(b * 0.6)), a = b - d
      const h = c.h === 'tbc' ? (a + b) / 2 : c.h === 'tu' ? (a + b) / 4 : (a + b) * 3 / 5, S = (a + b) * h / 2
      if (b % f === 0) return null                                  // đáy lớn ở đơn vị lớn phải là số thập phân thật
      return dep(h) && dep(S) ? { b, d, a, h, S } : null
    })
    const { b, d, a, h, S } = so, bU = b / f, u = c.u
    const hRel = c.h === 'tbc' ? 'trung bình cộng độ dài hai đáy' : c.h === 'tu' ? `${psT(1, 4)} tổng độ dài hai đáy` : `${psT(3, 5)} tổng độ dài hai đáy`
    const nd = `Một ${c.vat} hình thang có đáy lớn dài ${D(bU, c.U)}, đáy bé ngắn hơn đáy lớn ${D(d, u)}, chiều cao bằng ${hRel}. Tính diện tích ${c.vat} đó theo đơn vị ${UV[u]}.`
    const hTinh = c.h === 'tbc' ? `${fmt(a + b)}:2` : c.h === 'tu' ? `${fmt(a + b)}\\times ${ps(1, 4)}` : `${fmt(a + b)}\\times ${ps(3, 5)}`
    const lg = loiGiai({
      matChot: `Các số đo cho ở hai đơn vị khác nhau và đề hỏi diện tích theo ${UV[u]}, nên đổi đáy lớn ra ${UN[u]} trước; chiều cao phụ thuộc tổng hai đáy nên phải tìm đáy bé, rồi tổng hai đáy.`,
      buoc: [`Đổi đáy lớn ${D(bU, c.U)} ra ${UN[u]}.`, `Tìm đáy bé: lấy đáy lớn trừ ${D(d, u)}.`, `Tính tổng hai đáy rồi tìm chiều cao theo dữ kiện đề cho.`,
        `Tính diện tích: tổng hai đáy nhân chiều cao rồi chia cho 2.`],
      chuY: `Phải đổi về cùng một đơn vị trước khi trừ; ${D(bU, c.U)} = ${D(b, u)}, không phải ${D(bU, u)}.`,
      dong: [`Đổi: $${fmt(bU)}\\,${c.U}=${fmt(b)}\\,${u}$.`, `Đáy bé của ${c.vat} là: ${kqD(`${fmt(b)}-${fmt(d)}`, a, u)}`,
        `Tổng độ dài hai đáy là: ${kqD(`${fmt(b)}+${fmt(a)}`, a + b, u)}`, `Chiều cao của ${c.vat} là: ${kqD(hTinh, h, u)}`,
        `Diện tích ${c.vat} là: ${kqS(`${fmt(a + b)}\\times ${fmt(h)}:2`, S, u)}`],
      dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'dt_th_doi_dv', 'tra_loi_ngan', nd, daS(S, u), lg))
  }

  // D5 — mảnh đất hình thang dùng một số phần trăm diện tích, hỏi diện tích phần còn lại (3)
  const BC5 = [{ vat: 'mảnh đất', dung: [['xây nhà', 25], ['đào ao', 42]], con: 'trồng cây' }, { vat: 'thửa ruộng', dung: [['làm lối đi', 15]], con: 'cấy lúa' }, { vat: 'khu vườn', dung: [['trồng rau', 35], ['làm chuồng gà', 20]], con: 'trồng cây ăn quả' }]
  for (let i = 0; i < 3; i++) {
    const c = BC5[i], u = 'm', hRel = ['be', 'tbc', 'lon'][i]
    const so = thu(() => {
      const [p, q] = pick([[5, 4], [3, 2], [4, 3], [6, 5]]), a = q * ri(3, 12), b = a * p / q
      const h = hRel === 'be' ? a : hRel === 'lon' ? b : (a + b) / 2, S = (a + b) * h / 2, con = 100 - c.dung.reduce((s, x) => s + x[1], 0), Sc = S * con / 100
      return dep(h) && dep(S) && dep(Sc) && dp1(Sc) ? { p, q, a, b, h, S, con, Sc } : null
    })
    const { p, q, a, b, h, S, con, Sc } = so
    const hChu = { be: 'độ dài đáy bé', lon: 'độ dài đáy lớn', tbc: 'trung bình cộng độ dài hai đáy' }[hRel]
    const dungChu = c.dung.map(([v, k]) => `${pt(k)} diện tích ${c.vat} để ${v}`).join(', ')
    const nd = `Một ${c.vat} hình thang có đáy bé dài ${D(a, u)}, đáy lớn bằng ${psT(p, q)} đáy bé, chiều cao bằng ${hChu}. Người ta dùng ${dungChu}, phần còn lại để ${c.con}. Tính diện tích phần đất ${c.con}.`
    const dong = [`Đáy lớn của ${c.vat} là: ${kqD(`${fmt(a)}\\times ${ps(p, q)}`, b, u)}`]
    if (hRel === 'tbc') dong.push(`Chiều cao của ${c.vat} là: ${kqD(`(${fmt(a)}+${fmt(b)}):2`, h, u)}`)
    else dong.push(`Chiều cao của ${c.vat} bằng ${hRel === 'be' ? 'đáy bé' : 'đáy lớn'} nên dài ${D(h, u)}.`)
    dong.push(`Diện tích ${c.vat} là: ${kqS(`(${fmt(a)}+${fmt(b)})\\times ${fmt(h)}:2`, S, u)}`,
      `Phần đất ${c.con} chiếm số phần trăm diện tích ${c.vat} là: $100\\%-${c.dung.map((x) => `${x[1]}\\%`).join('-')}=${con}\\%$`,
      `Diện tích phần đất ${c.con} là: ${kqS(`${fmt(S)}\\times ${con}\\%`, Sc, u)}`)
    const lg = loiGiai({
      matChot: `Phải tính diện tích cả ${c.vat} trước; phần còn lại chiếm 100% trừ đi các phần đã dùng, rồi lấy diện tích nhân với tỉ số phần trăm đó.`,
      buoc: [`Tìm đáy lớn: lấy đáy bé nhân với ${psT(p, q)}.`, `Tìm chiều cao theo dữ kiện đề cho (${hChu}).`,
        `Tính diện tích ${c.vat}: tổng hai đáy nhân chiều cao rồi chia cho 2.`,
        `Tìm tỉ số phần trăm của phần ${c.con} rồi lấy diện tích ${c.vat} nhân với tỉ số đó.`],
      chuY: `Các tỉ số phần trăm đều tính trên diện tích cả ${c.vat}, nên trừ thẳng từ 100%.`,
      dong, dapSo: daS(Sc, u),
    })
    ds.push(mk(DANG, 'dt_th_con_lai', 'tra_loi_ngan', nd, daS(Sc, u), lg))
  }
  return ds
}

// ============================================================================
// NDB03023 — Suy ngược đáy / chiều cao từ diện tích (md3)
// ============================================================================
function sinh23() {
  const ds = [], DANG = 'NDB03023'
  // N1 — tam giác có diện tích bằng diện tích hình vuông cho bởi chu vi ⇒ đáy / chiều cao (3)
  const BC1 = [{ vat: 'tấm bìa', u: 'cm', hoi: 'cao' }, { vat: 'mảnh đất', u: 'm', hoi: 'day' }, { vat: 'tấm gỗ', u: 'dm', hoi: 'cao' }]
  for (const c of BC1) {
    const so = thu(() => { const s = ri(6, 30), S = s * s, y = ri(8, 60), x = S * 2 / y; return dep(x) && dp1(x) && tiHop(x, y) && x !== y && Math.abs(x - y) > 1 && moi(`N1-${s}`) ? { s, S, y, x } : null })
    const { s, S, y, x } = so, u = c.u, P = 4 * s
    const [cho, hoi] = c.hoi === 'cao' ? ['cạnh đáy', 'chiều cao'] : ['chiều cao', 'cạnh đáy']
    const nd = `Hai ${c.vat} có diện tích bằng nhau. ${cap(c.vat)} thứ nhất có dạng hình vuông với chu vi ${D(P, u)}. ${cap(c.vat)} thứ hai có dạng hình tam giác với ${cho} dài ${D(y, u)}. Tính ${hoi} của ${c.vat} hình tam giác đó.`
    const lg = loiGiai({
      matChot: `Diện tích ${c.vat} hình tam giác bằng diện tích ${c.vat} hình vuông; tính được diện tích hình vuông thì lấy diện tích nhân 2 rồi chia cho ${cho} để ra ${hoi}.`,
      buoc: [`Tìm cạnh hình vuông: lấy chu vi chia cho 4.`, `Tính diện tích hình vuông: cạnh nhân cạnh; đó cũng là diện tích hình tam giác.`,
        `Tìm ${hoi} của hình tam giác: lấy diện tích nhân 2 rồi chia cho ${cho}.`],
      chuY: `Quên nhân 2 thì chỉ được một nửa ${hoi}.`,
      dong: [`Cạnh ${c.vat} hình vuông là: ${kqD(`${fmt(P)}:4`, s, u)}`,
        `Diện tích ${c.vat} hình vuông (cũng là diện tích ${c.vat} hình tam giác) là: ${kqS(`${fmt(s)}\\times ${fmt(s)}`, S, u)}`,
        `${cap(hoi)} của ${c.vat} hình tam giác là: ${kqD(`${fmt(S)}\\times 2:${fmt(y)}`, x, u)}`],
      dapSo: daD(x, u),
    })
    ds.push(mk(DANG, 'sn_tg_bang_hv', 'tra_loi_ngan', nd, daD(x, u), lg))
  }

  // N2 — diện tích hình chữ nhật là phân số của diện tích tam giác (hoặc ngược lại) ⇒ đáy / chiều cao tam giác (3)
  for (const [kieu, hoi, u] of [['chia', 'day', 'cm'], ['nhan', 'cao', 'dm'], ['chia', 'cao', 'cm']]) {
    const so = thu(() => {
      const [p, q] = pick([[2, 3], [3, 4], [4, 5], [3, 5], [5, 6]]), d = ri(8, 30), r = ri(4, d - 2), S1 = d * r
      const St = kieu === 'chia' ? S1 * q / p : S1 * p / q, y = ri(6, 40), x = St * 2 / y
      return nguyen(St) && dep(x) && dp1(x) && tiHop(x, y) && Math.abs(x - y) > 1 ? { p, q, d, r, S1, St, y, x } : null
    })
    const { p, q, d, r, S1, St, y, x } = so
    const [cho, hoiChu] = hoi === 'day' ? ['chiều cao', 'cạnh đáy'] : ['cạnh đáy', 'chiều cao']
    const qh = kieu === 'chia' ? `Diện tích tấm bìa hình chữ nhật bằng ${psT(p, q)} diện tích một tấm bìa hình tam giác.` : `Diện tích một tấm bìa hình tam giác bằng ${psT(p, q)} diện tích tấm bìa hình chữ nhật.`
    const nd = `Một tấm bìa hình chữ nhật có chiều dài ${D(d, u)}, chiều rộng ${D(r, u)}. ${qh} Tính ${hoiChu} của tấm bìa hình tam giác, biết ${cho} tương ứng dài ${D(y, u)}.`
    const lg = loiGiai({
      matChot: kieu === 'chia' ? `Diện tích hình chữ nhật mới là ${psT(p, q)} diện tích hình tam giác, nên diện tích hình tam giác bằng diện tích hình chữ nhật chia cho ${psT(p, q)}.` : `Diện tích hình tam giác bằng ${psT(p, q)} diện tích hình chữ nhật, nên lấy diện tích hình chữ nhật nhân với ${psT(p, q)}.`,
      buoc: [`Tính diện tích tấm bìa hình chữ nhật: chiều dài nhân chiều rộng.`,
        kieu === 'chia' ? `Biết ${psT(p, q)} của diện tích hình tam giác là bao nhiêu thì tìm diện tích hình tam giác bằng phép chia cho ${psT(p, q)}.` : `Tìm ${psT(p, q)} của diện tích hình chữ nhật bằng phép nhân với ${psT(p, q)}.`,
        `Tìm ${hoiChu}: lấy diện tích hình tam giác nhân 2 rồi chia cho ${cho}.`],
      chuY: kieu === 'chia' ? `Hình chữ nhật chỉ bằng ${psT(p, q)} hình tam giác, nên diện tích hình tam giác phải lớn hơn ${fmt(S1)}; phải chia cho ${psT(p, q)}, không nhân.` : `Hình tam giác chỉ bằng ${psT(p, q)} hình chữ nhật nên diện tích của nó phải nhỏ hơn ${fmt(S1)}.`,
      dong: [`Diện tích tấm bìa hình chữ nhật là: ${kqS(`${fmt(d)}\\times ${fmt(r)}`, S1, u)}`,
        `Diện tích tấm bìa hình tam giác là: ${kqS(kieu === 'chia' ? `${fmt(S1)}:${ps(p, q)}` : `${fmt(S1)}\\times ${ps(p, q)}`, St, u)}`,
        `${cap(hoiChu)} của tấm bìa hình tam giác là: ${kqD(`${fmt(St)}\\times 2:${fmt(y)}`, x, u)}`],
      dapSo: daD(x, u),
    })
    ds.push(mk(DANG, 'sn_tg_phan_so', 'tra_loi_ngan', nd, daD(x, u), lg))
  }

  // N3 — hình thang: diện tích + chiều cao ⇒ tổng hai đáy ⇒ tổng–tỉ ⇒ từng đáy (3)
  for (const [p, q, chu] of [[3, 2, 'đáy lớn gấp rưỡi đáy bé'], [3, 1, 'đáy lớn gấp 3 lần đáy bé'], [5, 3, null]]) {
    const u = pick(['cm', 'dm', 'm'])
    const so = thu(() => { const v = ri(2, 9) + (rnd() < 0.4 ? 0.5 : 0), h = ri(5, 20), a = q * v, b = p * v, S = (a + b) * h / 2; return dep(S) ? { v, h, a, b, S } : null })
    const { h, a, b, S } = so, T = a + b
    const rel = chu ?? `đáy bé bằng ${psT(q, p)} đáy lớn`
    const nd = `Một hình thang có diện tích ${S2(S, u)}. Biết chiều cao bằng ${D(h, u)} và ${rel}. Tính độ dài hai đáy của hình thang đó.`
    const da = `Đáy bé: $${fmt(a)}$ ${u}; đáy lớn: $${fmt(b)}$ ${u}`
    const sd = soDo2({ gtp: so.v, h1: { nhan: 'Đáy bé', phan: q }, h2: { nhan: 'Đáy lớn', phan: p }, tong: T, u })
    const lg = loiGiai({
      matChot: `Lấy diện tích nhân 2 rồi chia cho chiều cao thì được TỔNG hai đáy; biết thêm tỉ số hai đáy nên tách ra từng đáy bằng bài toán tổng – tỉ.`,
      buoc: [`Tìm tổng hai đáy: diện tích nhân 2 rồi chia cho chiều cao.`, `Đổi tỉ số thành số phần: đáy bé ${q} phần, đáy lớn ${p} phần.`,
        `Tìm đáy bé: lấy tổng chia cho tổng số phần rồi nhân với ${q}.`, `Tìm đáy lớn: lấy tổng hai đáy trừ đi đáy bé.`],
      chuY: `Số tìm được từ diện tích nhân 2 chia chiều cao là tổng hai đáy, chưa phải đáy nào cả.`,
      dong: [`Tổng độ dài hai đáy là: ${kqD(`${fmt(S)}\\times 2:${fmt(h)}`, T, u)}`,
        chu === 'đáy lớn gấp rưỡi đáy bé' ? `Đáy lớn gấp rưỡi đáy bé nên coi đáy bé là ${q} phần bằng nhau thì đáy lớn là ${p} phần như thế.` : `Coi đáy bé là ${q} phần bằng nhau thì đáy lớn là ${p} phần như thế.`,
        ...sd.dong, `Tổng số phần bằng nhau là: ${kqP(`${q}+${p}`, p + q)}`,
        `Độ dài đáy bé là: ${kqD(`${fmt(T)}:${p + q}\\times ${q}`, a, u)}`,
        `Độ dài đáy lớn là: ${kqD(`${fmt(T)}-${fmt(a)}`, b, u)}`],
      dapSo: da,
    })
    ds.push(mk(DANG, 'sn_th_tong_ti', 'tu_luan', nd, da, lg, 'tổng–tỉ', sd.so_do))
  }

  // N4 — hình thang: diện tích + dữ kiện về hai đáy ⇒ chiều cao (3)
  const BC4 = [{ vat: 'thửa ruộng', u: 'm', kieu: 'kem' }, { vat: 'tấm bìa', u: 'cm', kieu: 'ps' }, { vat: 'mặt bàn', u: 'dm', kieu: 'tbc' }]
  for (const c of BC4) {
    const u = c.u
    const so = thu(() => {
      const b = ri(10, 40); let a, p, q, d
      if (c.kieu === 'kem') { d = ri(2, b - 5); a = b - d } else if (c.kieu === 'ps') { [p, q] = pick([[3, 5], [2, 3], [3, 4], [4, 5]]); if (b % q) return null; a = b * p / q } else { a = ri(5, b - 2) }
      const h = ri(4, 30) + (rnd() < 0.3 ? 0.5 : 0), S = (a + b) * h / 2
      return dep(S) && dep((a + b) / 2) ? { a, b, d, p, q, h, S } : null
    })
    const { a, b, d, p, q, h, S } = so, T = a + b
    let rel, dong
    if (c.kieu === 'kem') { rel = `đáy lớn dài ${D(b, u)}, đáy bé ngắn hơn đáy lớn ${D(d, u)}`; dong = [`Đáy bé của ${c.vat} là: ${kqD(`${fmt(b)}-${fmt(d)}`, a, u)}`, `Tổng độ dài hai đáy là: ${kqD(`${fmt(b)}+${fmt(a)}`, T, u)}`] }
    else if (c.kieu === 'ps') { rel = `đáy lớn dài ${D(b, u)}, đáy bé bằng ${psT(p, q)} đáy lớn`; dong = [`Đáy bé của ${c.vat} là: ${kqD(`${fmt(b)}\\times ${ps(p, q)}`, a, u)}`, `Tổng độ dài hai đáy là: ${kqD(`${fmt(b)}+${fmt(a)}`, T, u)}`] }
    else { rel = `trung bình cộng độ dài hai đáy là ${D(T / 2, u)}`; dong = [`Tổng độ dài hai đáy là: ${kqD(`${fmt(T / 2)}\\times 2`, T, u)}`] }
    dong.push(`Chiều cao của ${c.vat} là: ${kqD(`${fmt(S)}\\times 2:${fmt(T)}`, h, u)}`)
    const nd = `Một ${c.vat} hình thang có diện tích ${S2(S, u)}, ${rel}. Tính chiều cao của ${c.vat} đó.`
    const lg = loiGiai({
      matChot: `Chiều cao hình thang bằng diện tích nhân 2 rồi chia cho tổng hai đáy; vì vậy phải tìm được tổng hai đáy trước.`,
      buoc: c.kieu === 'tbc' ? [`Tổng hai đáy gấp 2 lần trung bình cộng hai đáy.`, `Lấy diện tích nhân 2.`, `Chia kết quả cho tổng hai đáy để được chiều cao.`]
        : [`Tìm đáy bé từ đáy lớn theo dữ kiện đề cho.`, `Cộng hai đáy để được tổng hai đáy.`, `Tìm chiều cao: diện tích nhân 2 rồi chia cho tổng hai đáy.`],
      chuY: c.kieu === 'tbc' ? `Trung bình cộng hai đáy chưa phải tổng hai đáy — phải nhân 2 trước khi dùng công thức.` : `Chia cho TỔNG hai đáy, không chia cho riêng đáy lớn.`,
      dong, dapSo: daD(h, u),
    })
    ds.push(mk(DANG, 'sn_th_cao', 'tra_loi_ngan', nd, daD(h, u), lg))
  }

  // N5 — hai hình thang diện tích bằng nhau: tìm chiều cao hình thứ hai, so sánh chiều cao (3)
  for (let i = 0; i < 3; i++) {
    const u = pick(['cm', 'dm', 'm'])
    const so = thu(() => {
      const a1 = ri(4, 15), b1 = a1 + ri(2, 10), h1 = ri(4, 18), S = (a1 + b1) * h1 / 2
      const a2 = ri(3, 15), b2 = a2 + ri(3, 14), T2 = a2 + b2, h2 = S * 2 / T2
      if (T2 === a1 + b1 || !dep(h2) || !dp1(h2) || !dep(S) || Math.abs(h2 - h1) < 0.5 || h2 / h1 > 2 || h2 / h1 < 0.5) return null
      if ((i === 0 && h2 < h1) || (i === 1 && h2 > h1)) return null
      return { a1, b1, h1, S, a2, b2, T2, h2 }
    })
    const { a1, b1, h1, S, a2, b2, T2, h2 } = so, lon = h1 > h2 ? 'thứ nhất' : 'thứ hai', chenh = Math.abs(h1 - h2)
    const nd = `Hai hình thang có diện tích bằng nhau. Hình thang thứ nhất có hai đáy dài ${D(a1, u)} và ${D(b1, u)}, chiều cao ${D(h1, u)}. Hình thang thứ hai có hai đáy dài ${D(a2, u)} và ${D(b2, u)}.\na) Tính chiều cao của hình thang thứ hai.\nb) Hình thang nào có chiều cao lớn hơn và lớn hơn bao nhiêu ${UN[u]}?`
    const da = `a) $${fmt(h2)}$ ${u}; b) hình thang ${lon}, lớn hơn $${fmt(chenh)}$ ${u}`
    const lg = loiGiai({
      matChot: `Hai hình thang có diện tích bằng nhau: tính diện tích hình thứ nhất là biết diện tích hình thứ hai, rồi lấy diện tích nhân 2 chia cho tổng hai đáy để ra chiều cao.`,
      buoc: [`Tính diện tích hình thang thứ nhất: tổng hai đáy nhân chiều cao rồi chia cho 2.`, `Tính tổng hai đáy của hình thang thứ hai.`,
        `Tìm chiều cao hình thang thứ hai: diện tích nhân 2 rồi chia cho tổng hai đáy.`, `So sánh hai chiều cao và tính phần chênh lệch.`],
      chuY: `Hai hình có cùng diện tích thì hình nào có tổng hai đáy lớn hơn sẽ có chiều cao nhỏ hơn.`,
      dong: [`a) Diện tích hình thang thứ nhất là: ${kqS(`(${fmt(a1)}+${fmt(b1)})\\times ${fmt(h1)}:2`, S, u)}`,
        `Tổng độ dài hai đáy của hình thang thứ hai là: ${kqD(`${fmt(a2)}+${fmt(b2)}`, T2, u)}`,
        `Chiều cao của hình thang thứ hai là: ${kqD(`${fmt(S)}\\times 2:${fmt(T2)}`, h2, u)}`,
        `b) Vì ${D(Math.max(h1, h2), u)} lớn hơn ${D(Math.min(h1, h2), u)} nên hình thang ${lon} có chiều cao lớn hơn.`,
        `Chiều cao hình thang ${lon} lớn hơn chiều cao hình thang kia là: ${kqD(`${fmt(Math.max(h1, h2))}-${fmt(Math.min(h1, h2))}`, chenh, u)}`],
      dapSo: da,
    })
    ds.push(mk(DANG, 'sn_so_sanh_cao', 'tu_luan', nd, da, lg))
  }
  return ds
}

// ============================================================================
// NDB03024 — Hình chữ nhật, vuông, bình hành, thoi (md3)
// ============================================================================
function sinh24() {
  const ds = [], DANG = 'NDB03024'
  // R1 — hình chữ nhật: chu vi + hiệu (có thể khác đơn vị) ⇒ diện tích (tổng–hiệu) (3)
  const BC1 = [{ vat: 'mảnh vườn', U: 'm', ud: 'dm', hon: false }, { vat: 'tấm bìa', U: 'cm', ud: 'cm', hon: true }, { vat: 'sân chơi', U: 'm', ud: 'm', hon: false }]
  for (const c of BC1) {
    const f = HS[c.U] / HS[c.ud]
    const so = thu(() => { const r = ri(6, 30), d = ri(2, 20), dai = r + d; return { r, d, dai } })
    const { r, d, dai } = so, P = 2 * (r + dai), dU = d * f, u = c.U, S = r * dai
    const nd = `Một ${c.vat} hình chữ nhật có chu vi ${D(P, u)}, ${c.hon ? `chiều dài hơn chiều rộng ${D(dU, c.ud)}` : `chiều rộng kém chiều dài ${D(dU, c.ud)}`}. Tính diện tích ${c.vat} đó.`
    const dong = []
    if (f !== 1) dong.push(`Đổi: $${fmt(dU)}\\,${c.ud}=${fmt(d)}\\,${u}$.`)
    const sd = soDo2({ gtp: r, h1: { nhan: 'Chiều rộng', phan: 1, dv: 'đoạn' }, h2: { nhan: 'Chiều dài', phan: 1, dv: 'đoạn', them: d }, tong: P / 2, u })
    dong.push(`Nửa chu vi ${c.vat} là: ${kqD(`${fmt(P)}:2`, P / 2, u)}`, ...sd.dong, `Chiều rộng ${c.vat} là: ${kqD(`(${fmt(P / 2)}-${fmt(d)}):2`, r, u)}`,
      `Chiều dài ${c.vat} là: ${kqD(`${fmt(r)}+${fmt(d)}`, dai, u)}`, `Diện tích ${c.vat} là: ${kqS(`${fmt(dai)}\\times ${fmt(r)}`, S, u)}`)
    const lg = loiGiai({
      matChot: `Nửa chu vi hình chữ nhật chính là tổng chiều dài và chiều rộng; biết thêm hiệu của chúng nên đây là bài tổng – hiệu.`,
      buoc: [...(f !== 1 ? [`Đổi hiệu ${D(dU, c.ud)} ra ${UN[u]} cho cùng đơn vị với chu vi.`] : []), `Tìm nửa chu vi: lấy chu vi chia cho 2.`,
        `Tìm chiều rộng (số bé): lấy nửa chu vi trừ hiệu rồi chia cho 2; chiều dài bằng chiều rộng cộng hiệu.`, `Tính diện tích: chiều dài nhân chiều rộng.`],
      chuY: `Tổng của chiều dài và chiều rộng là NỬA chu vi, không phải cả chu vi.`,
      dong, dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'hcn_chu_vi_hieu', 'tra_loi_ngan', nd, daS(S, u), lg, 'tổng–hiệu', sd.so_do))
  }

  // R2 — chu vi hình chữ nhật bằng chu vi hình vuông có diện tích cho trước; biết một chiều ⇒ diện tích hình chữ nhật (3)
  for (const [u, biet] of [['cm', 'dai'], ['m', 'rong'], ['dm', 'dai']]) {
    const so = thu(() => { const c = ri(5, 15), x = ri(1, c - 1), dai = c + x, rong = c - x; return rong >= 2 ? { c, dai, rong } : null })
    const { c, dai, rong } = so, Sv = c * c, P = 4 * c, S = dai * rong
    const [bChu, bV, tChu, tV] = biet === 'dai' ? ['chiều dài', dai, 'Chiều rộng', rong] : ['chiều rộng', rong, 'Chiều dài', dai]
    const nd = `Chu vi một hình chữ nhật bằng chu vi một hình vuông có diện tích ${S2(Sv, u)}. Biết ${bChu} hình chữ nhật là ${D(bV, u)}, tính diện tích hình chữ nhật đó.`
    const lg = loiGiai({
      matChot: `Từ diện tích hình vuông tìm được cạnh (số nhân với chính nó bằng ${Sv}), rồi ra chu vi; chu vi đó cũng là chu vi hình chữ nhật, nên nửa chu vi là tổng chiều dài và chiều rộng.`,
      buoc: [`Tìm cạnh hình vuông: tìm số nhân với chính nó được ${Sv}.`, `Tính chu vi hình vuông (cũng là chu vi hình chữ nhật), rồi nửa chu vi.`,
        `Tìm ${tChu.toLowerCase()} hình chữ nhật: lấy nửa chu vi trừ ${bChu}.`, `Tính diện tích hình chữ nhật: chiều dài nhân chiều rộng.`],
      chuY: `Hai hình chỉ có CHU VI bằng nhau, diện tích thì khác nhau — không lấy ${Sv} làm diện tích hình chữ nhật.`,
      dong: [`Vì $${c}\\times ${c}=${Sv}$ nên cạnh hình vuông dài ${D(c, u)}.`,
        `Chu vi hình vuông (cũng là chu vi hình chữ nhật) là: ${kqD(`${c}\\times 4`, P, u)}`,
        `Nửa chu vi hình chữ nhật là: ${kqD(`${P}:2`, P / 2, u)}`,
        `${tChu} hình chữ nhật là: ${kqD(`${P / 2}-${fmt(bV)}`, tV, u)}`,
        `Diện tích hình chữ nhật là: ${kqS(`${fmt(dai)}\\times ${fmt(rong)}`, S, u)}`],
      dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'hcn_chu_vi_hv', 'tra_loi_ngan', nd, daS(S, u), lg))
  }

  // R3 — hình bình hành (đáy, chiều cao khác đơn vị) có diện tích bằng hình vuông ⇒ cạnh hình vuông (3)
  for (const [U, u, c, a, h] of [['m', 'dm', 6, 9, 4], ['dm', 'cm', 12, 18, 8], ['m', 'dm', 10, 25, 4]]) {
    const f = HS[U] / HS[u], aU = a / f, S = a * h
    const nd = `Một hình bình hành có độ dài đáy ${D(aU, U)}, chiều cao tương ứng ${D(h, u)}. Một hình vuông có diện tích bằng diện tích hình bình hành đó. Tính độ dài cạnh hình vuông.`
    const lg = loiGiai({
      matChot: `Diện tích hình bình hành bằng đáy nhân chiều cao (không chia 2). Hình vuông có cùng diện tích, nên cạnh hình vuông là số nhân với chính nó bằng diện tích đó.`,
      buoc: [`Đổi độ dài đáy ra ${UN[u]} cho cùng đơn vị với chiều cao.`, `Tính diện tích hình bình hành: đáy nhân chiều cao.`,
        `Tìm số nhân với chính nó bằng diện tích vừa tính: đó là cạnh hình vuông.`],
      chuY: `Hình bình hành không chia 2 như hình tam giác; và phải đổi cùng đơn vị trước khi nhân.`,
      dong: [`Đổi: $${fmt(aU)}\\,${U}=${fmt(a)}\\,${u}$.`, `Diện tích hình bình hành (cũng là diện tích hình vuông) là: ${kqS(`${fmt(a)}\\times ${fmt(h)}`, S, u)}`,
        `Vì $${c}\\times ${c}=${S}$ nên cạnh hình vuông dài ${D(c, u)}.`],
      dapSo: daD(c, u),
    })
    ds.push(mk(DANG, 'bh_hv', 'tra_loi_ngan', nd, daD(c, u), lg))
  }

  // R4 — hình thoi có diện tích bằng hình chữ nhật cho bởi chu vi + chiều rộng; biết một đường chéo ⇒ đường chéo kia (3)
  for (const u of ['cm', 'dm', 'm']) {
    const so = thu(() => { const r = ri(5, 20), dai = r + ri(2, 15), S = r * dai, m = ri(8, 40), n = S * 2 / m; return dep(n) && n !== m && tiHop(n, m) && moi(`R4-${r}`) ? { r, dai, S, m, n } : null })
    const { r, dai, S, m, n } = so, P = 2 * (r + dai)
    const nd = `Một hình thoi có diện tích bằng diện tích một hình chữ nhật có chu vi ${D(P, u)} và chiều rộng ${D(r, u)}. Biết một đường chéo của hình thoi dài ${D(m, u)}, tính độ dài đường chéo còn lại.`
    const lg = loiGiai({
      matChot: `Diện tích hình thoi bằng tích hai đường chéo chia 2, nên đường chéo còn lại bằng diện tích nhân 2 rồi chia cho đường chéo đã biết; diện tích lấy từ hình chữ nhật.`,
      buoc: [`Tìm nửa chu vi hình chữ nhật, rồi chiều dài (nửa chu vi trừ chiều rộng).`, `Tính diện tích hình chữ nhật; đó cũng là diện tích hình thoi.`,
        `Tìm đường chéo còn lại: diện tích nhân 2 rồi chia cho đường chéo đã biết.`],
      chuY: `Hình thoi có bước chia 2 (khác hình chữ nhật, hình bình hành), nên tìm ngược phải nhân 2 trước.`,
      dong: [`Nửa chu vi hình chữ nhật là: ${kqD(`${fmt(P)}:2`, P / 2, u)}`, `Chiều dài hình chữ nhật là: ${kqD(`${fmt(P / 2)}-${fmt(r)}`, dai, u)}`,
        `Diện tích hình chữ nhật (cũng là diện tích hình thoi) là: ${kqS(`${fmt(dai)}\\times ${fmt(r)}`, S, u)}`,
        `Độ dài đường chéo còn lại là: ${kqD(`${fmt(S)}\\times 2:${fmt(m)}`, n, u)}`],
      dapSo: daD(n, u),
    })
    ds.push(mk(DANG, 'thoi_hcn', 'tra_loi_ngan', nd, daD(n, u), lg))
  }

  // R5 — hình bình hành: chiều cao là phân số của đáy; hình chữ nhật cùng diện tích, biết chiều rộng ⇒ chu vi hình chữ nhật (3)
  for (const u of ['cm', 'm', 'dm']) {
    const so = thu(() => { const [p, q] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [1, 2]]), a = q * ri(3, 9), h = a * p / q, S = a * h, r = ri(4, 15), dai = S / r; return nguyen(dai) && dai > r && dai <= 3 * r && moi(`R5-${a}`) && moi(`R5-${p}/${q}-${r}`) ? { p, q, a, h, S, r, dai } : null })
    const { p, q, a, h, S, r, dai } = so, C = 2 * (dai + r)
    const nd = `Một hình bình hành có độ dài đáy ${D(a, u)}, chiều cao bằng ${psT(p, q)} độ dài đáy. Một hình chữ nhật có diện tích bằng diện tích hình bình hành đó và có chiều rộng ${D(r, u)}. Tính chu vi hình chữ nhật.`
    const lg = loiGiai({
      matChot: `Hai hình có cùng diện tích: tính diện tích hình bình hành (đáy nhân chiều cao), rồi từ diện tích và chiều rộng tìm chiều dài hình chữ nhật.`,
      buoc: [`Tìm chiều cao hình bình hành: lấy đáy nhân với ${psT(p, q)}.`, `Tính diện tích hình bình hành: đáy nhân chiều cao; đó cũng là diện tích hình chữ nhật.`,
        `Tìm chiều dài hình chữ nhật: diện tích chia cho chiều rộng.`, `Tính chu vi hình chữ nhật: (chiều dài cộng chiều rộng) nhân 2.`],
      chuY: `Đề hỏi CHU VI hình chữ nhật, không dừng ở chiều dài hay diện tích.`,
      dong: [`Chiều cao hình bình hành là: ${kqD(`${fmt(a)}\\times ${ps(p, q)}`, h, u)}`, `Diện tích hình bình hành (cũng là diện tích hình chữ nhật) là: ${kqS(`${fmt(a)}\\times ${fmt(h)}`, S, u)}`,
        `Chiều dài hình chữ nhật là: ${kqD(`${fmt(S)}:${fmt(r)}`, dai, u)}`, `Chu vi hình chữ nhật là: ${kqD(`(${fmt(dai)}+${fmt(r)})\\times 2`, C, u)}`],
      dapSo: daD(C, u),
    })
    ds.push(mk(DANG, 'bh_hcn_chu_vi', 'tra_loi_ngan', nd, daD(C, u), lg))
  }
  return ds
}

// ============================================================================
// NDB03031 — Hình thang: kéo dài cạnh, thay đổi đáy (md3)
// ============================================================================
function sinh31() {
  const ds = [], DANG = 'NDB03031'
  // K1 — biết trung bình cộng hai đáy; tăng đáy lớn thêm e thì diện tích tăng St ⇒ diện tích ban đầu (3)
  const BC1 = [{ vat: 'thửa ruộng', u: 'm', mo: 'Sau khi tăng đáy lớn thêm' }, { vat: 'mảnh vườn', u: 'm', mo: 'Nếu kéo dài đáy lớn thêm' }, { vat: 'tấm bìa', u: 'cm', mo: 'Nếu kéo dài đáy lớn thêm' }]
  for (const c of BC1) {
    const so = thu(() => { const e = ri(2, 9), h = ri(6, 40), St = e * h / 2, m = ri(8, 40) + (rnd() < 0.4 ? 0.5 : 0), S = m * h; return dep(St) && dep(S) ? { e, h, St, m, S } : null })
    const { e, h, St, m, S } = so, u = c.u
    const nd = `Một ${c.vat} hình thang có trung bình cộng độ dài hai đáy là ${D(m, u)}. ${c.mo} ${D(e, u)} thì diện tích ${c.vat} tăng thêm ${S2(St, u)}. Tính diện tích ${c.vat} ban đầu.`
    const lg = loiGiai({
      matChot: `Phần diện tích tăng thêm là một hình tam giác có đáy ${D(e, u)} (đoạn kéo dài) và chiều cao bằng chiều cao của ${c.vat}; từ đó tìm được chiều cao.`,
      buoc: [`Nhận ra phần tăng thêm là hình tam giác có đáy ${D(e, u)}, chiều cao bằng chiều cao hình thang.`, `Tìm chiều cao: diện tích tăng thêm nhân 2 rồi chia cho ${D(e, u)}.`,
        `Tìm tổng hai đáy: trung bình cộng nhân 2.`, `Tính diện tích ban đầu: tổng hai đáy nhân chiều cao rồi chia cho 2.`],
      chuY: `Trung bình cộng hai đáy chưa phải tổng hai đáy; và diện tích hỏi là của ${c.vat} BAN ĐẦU, không cộng phần tăng thêm.`,
      dong: [`Phần diện tích tăng thêm là một hình tam giác có đáy ${D(e, u)} và chiều cao bằng chiều cao của ${c.vat}.`,
        `Chiều cao của ${c.vat} là: ${kqD(`${fmt(St)}\\times 2:${fmt(e)}`, h, u)}`, `Tổng độ dài hai đáy là: ${kqD(`${fmt(m)}\\times 2`, 2 * m, u)}`,
        `Diện tích ${c.vat} ban đầu là: ${kqS(`${fmt(2 * m)}\\times ${fmt(h)}:2`, S, u)}`],
      dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'kd_day_lon_tbc', 'tra_loi_ngan', nd, daS(S, u), lg))
  }

  // K2 — hình thang có tên: dữ kiện hai đáy; mở rộng đáy bé thêm e thì tăng St ⇒ diện tích (3)
  for (const kieu of ['tong', 'hai', 'kem']) {
    const ten = pick(TEN4), [A, B, C, Dd] = ten, N = ten.join(''), AB = A + B, CD = C + Dd, u = pick(['cm', 'dm', 'm'])
    const so = thu(() => { const a = ri(6, 25), b = a + ri(5, 20), e = ri(2, b - a - 1), h = ri(5, 25), St = e * h / 2, S = (a + b) * h / 2; return dep(St) && dep(S) ? { a, b, e, h, St, S } : null })
    const { a, b, e, h, St, S } = so, T = a + b, d = b - a
    const rel = kieu === 'tong' ? `tổng độ dài hai đáy ${AB} và ${CD} là ${D(T, u)}` : kieu === 'hai' ? `đáy bé ${AB} dài ${D(a, u)}, đáy lớn ${CD} dài ${D(b, u)}` : `đáy lớn ${CD} dài ${D(b, u)}, đáy bé ${AB} ngắn hơn đáy lớn ${D(d, u)}`
    const nd = `Hình thang ${N} có ${rel}. Nếu mở rộng đáy bé ${AB} thêm ${D(e, u)} thì diện tích hình thang sẽ tăng thêm ${S2(St, u)}. Tính diện tích hình thang ${N} đã cho.`
    const dong = [`Phần diện tích tăng thêm là một hình tam giác có đáy ${D(e, u)} và chiều cao bằng chiều cao của hình thang ${N}.`,
      `Chiều cao của hình thang ${N} là: ${kqD(`${fmt(St)}\\times 2:${fmt(e)}`, h, u)}`]
    if (kieu === 'kem') dong.push(`Độ dài đáy bé ${AB} là: ${kqD(`${fmt(b)}-${fmt(d)}`, a, u)}`)
    if (kieu !== 'tong') dong.push(`Tổng độ dài hai đáy là: ${kqD(`${fmt(a)}+${fmt(b)}`, T, u)}`)
    dong.push(`Diện tích hình thang ${N} là: ${kqS(`${fmt(T)}\\times ${fmt(h)}:2`, S, u)}`)
    const lg = loiGiai({
      matChot: `Mở rộng đáy bé thêm ${D(e, u)} thì phần thêm là một hình tam giác có đáy ${D(e, u)}, đỉnh nằm trên đáy lớn, nên chiều cao của nó chính là chiều cao hình thang.`,
      buoc: [`Nhận ra phần tăng thêm là hình tam giác đáy ${D(e, u)}, cùng chiều cao với hình thang.`, `Tìm chiều cao: diện tích tăng thêm nhân 2 rồi chia cho ${D(e, u)}.`,
        ...(kieu === 'tong' ? [] : [`Tìm tổng hai đáy của hình thang ${N} từ dữ kiện đề cho.`]), `Tính diện tích hình thang ${N}: tổng hai đáy nhân chiều cao rồi chia cho 2.`],
      chuY: `Đáy của hình tam giác thêm vào là đoạn mở rộng ${D(e, u)}, không phải đáy bé ${AB}.`,
      dong, dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'kd_day_be', 'tra_loi_ngan', nd, daS(S, u), lg))
  }

  // K3 — kéo dài cả hai đáy về cùng một phía ⇒ phần tăng là hình thang nhỏ cùng chiều cao (3)
  const BC3 = [{ vat: 'mảnh đất', u: 'm' }, { vat: 'thửa ruộng', u: 'm' }, { vat: 'tấm bìa', u: 'cm' }]
  for (const c of BC3) {
    const so = thu(() => {
      const e1 = ri(2, 10) + (rnd() < 0.4 ? 0.5 : 0), e2 = e1 + ri(2, 10) + (rnd() < 0.3 ? 0.5 : 0), h = ri(5, 25), St = (e1 + e2) * h / 2, T = ri(20, 70), S = T * h / 2
      return dep(St) && dep(S) ? { e1, e2, h, St, T, S } : null
    })
    const { e1, e2, h, St, T, S } = so, u = c.u
    const nd = `Một ${c.vat} hình thang có tổng độ dài hai đáy là ${D(T, u)}. Nếu kéo dài đáy bé thêm ${D(e1, u)} và đáy lớn thêm ${D(e2, u)} về cùng một phía thì diện tích ${c.vat} sẽ tăng thêm ${S2(St, u)}. Tính diện tích ${c.vat} hình thang lúc đầu.`
    const lg = loiGiai({
      matChot: `Kéo dài cả hai đáy về cùng một phía thì phần thêm là một hình thang nhỏ có hai đáy ${D(e1, u)} và ${D(e2, u)}, chiều cao bằng chiều cao ${c.vat}.`,
      buoc: [`Nhận ra phần tăng thêm là hình thang có hai đáy là hai đoạn kéo dài.`, `Tính tổng hai đáy của phần tăng thêm.`,
        `Tìm chiều cao: diện tích tăng thêm nhân 2 rồi chia cho tổng đó.`, `Tính diện tích ${c.vat} lúc đầu: tổng hai đáy ban đầu nhân chiều cao rồi chia cho 2.`],
      chuY: `Phần tăng thêm là hình thang (không phải tam giác) vì cả hai đáy đều được kéo dài; chia cho tổng hai đoạn kéo dài.`,
      dong: [`Phần tăng thêm là một hình thang có hai đáy dài ${D(e1, u)} và ${D(e2, u)}, chiều cao bằng chiều cao của ${c.vat}.`,
        `Tổng độ dài hai đáy của phần tăng thêm là: ${kqD(`${fmt(e1)}+${fmt(e2)}`, e1 + e2, u)}`, `Chiều cao của ${c.vat} là: ${kqD(`${fmt(St)}\\times 2:${fmt(e1 + e2)}`, h, u)}`,
        `Diện tích ${c.vat} lúc đầu là: ${kqS(`${fmt(T)}\\times ${fmt(h)}:2`, S, u)}`],
      dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'kd_hai_day', 'tra_loi_ngan', nd, daS(S, u), lg))
  }

  // K4 — hình thang vuông: kéo dài đáy bé thêm e thành hình chữ nhật, diện tích tăng St; đáy bé = p/q đáy lớn ⇒ diện tích (hiệu–tỉ) (3)
  for (const [p, q, vat, u] of [[3, 5, 'mảnh vườn', 'm'], [2, 3, 'tấm bìa', 'cm'], [3, 4, 'thửa ruộng', 'm']]) {
    const so = thu(() => { const v = ri(3, 15), e = v * (q - p), b = v * q, a = v * p, h = ri(6, 40), St = e * h / 2, S = (a + b) * h / 2; return dep(St) && dep(S) ? { e, a, b, h, St, S } : null })
    const { e, a, b, h, St, S } = so
    const sd = soDo2({ gtp: e / (q - p), h1: { nhan: 'Đáy lớn', phan: q }, h2: { nhan: 'Đáy bé', phan: p }, hieu: e, u })
    const nd = `Một ${vat} hình thang vuông có đáy bé bằng ${psT(p, q)} đáy lớn. Để ${vat} đó trở thành hình chữ nhật cần kéo dài đáy bé thêm ${D(e, u)}, khi đó diện tích tăng thêm ${S2(St, u)}. Tính diện tích ${vat} hình thang lúc đầu.`
    const lg = loiGiai({
      matChot: `Kéo dài đáy bé thêm ${D(e, u)} thì được hình chữ nhật, nên đáy lớn dài hơn đáy bé đúng ${D(e, u)}; phần thêm là tam giác vuông có một cạnh góc vuông ${D(e, u)}, cạnh góc vuông kia là chiều cao. Biết hiệu và tỉ số hai đáy nên dùng bài hiệu – tỉ.`,
      buoc: [`Tìm chiều cao: diện tích tăng thêm nhân 2 rồi chia cho ${D(e, u)}.`, `Nhận ra hiệu hai đáy là ${D(e, u)}; đáy lớn ${q} phần, đáy bé ${p} phần.`,
        `Tìm đáy lớn: hiệu chia cho hiệu số phần rồi nhân với ${q}; đáy bé bằng đáy lớn trừ ${D(e, u)}.`, `Tính diện tích hình thang lúc đầu: tổng hai đáy nhân chiều cao rồi chia cho 2.`],
      chuY: `Hỏi diện tích hình thang LÚC ĐẦU, không phải diện tích hình chữ nhật sau khi kéo dài.`,
      dong: [`Kéo dài đáy bé thêm ${D(e, u)} thì được hình chữ nhật nên đáy lớn dài hơn đáy bé ${D(e, u)}.`,
        `Phần tăng thêm là một hình tam giác vuông có một cạnh góc vuông dài ${D(e, u)}, cạnh góc vuông kia bằng chiều cao của ${vat}.`,
        `Chiều cao của ${vat} là: ${kqD(`${fmt(St)}\\times 2:${fmt(e)}`, h, u)}`,
        `Coi đáy lớn là ${q} phần bằng nhau thì đáy bé là ${p} phần như thế.`,
        ...sd.dong, `Hiệu số phần bằng nhau là: ${kqP(`${q}-${p}`, q - p)}`,
        `Đáy lớn của ${vat} là: ${kqD(`${fmt(e)}:${q - p}\\times ${q}`, b, u)}`,
        `Đáy bé của ${vat} là: ${kqD(`${fmt(b)}-${fmt(e)}`, a, u)}`,
        `Diện tích ${vat} lúc đầu là: ${kqS(`(${fmt(a)}+${fmt(b)})\\times ${fmt(h)}:2`, S, u)}`],
      dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'kd_thanh_hcn', 'tra_loi_ngan', nd, daS(S, u), lg, 'hiệu–tỉ', sd.so_do))
  }

  // K5 — tam giác: đáy và chiều cao có tỉ số; kéo dài đáy thêm e thì tăng St ⇒ diện tích (3)
  for (const kieu of ['day_ps', 'day_gap', 'cao_ps']) {
    const u = pick(['cm', 'dm', 'm'])
    const so = thu(() => {
      const [p, q] = kieu === 'day_gap' ? [pick([2, 3]), 1] : pick([[7, 4], [5, 3], [3, 2], [5, 4], [3, 4], [2, 3], [4, 5]])
      if (kieu === 'day_ps' && p <= q) return null
      if (kieu === 'cao_ps' && p >= q) return null
      const e = ri(2, 9), h = ri(5, 30), St = e * h / 2, a = kieu === 'cao_ps' ? h * q / p : h * p / q, S = a * h / 2
      return dep(St) && dep(a) && dep(S) ? { p, q, e, h, St, a, S } : null
    })
    const { p, q, e, h, St, a, S } = so
    const rel = kieu === 'day_ps' ? `cạnh đáy bằng ${psT(p, q)} chiều cao` : kieu === 'day_gap' ? `cạnh đáy gấp ${p} lần chiều cao` : `chiều cao bằng ${psT(p, q)} cạnh đáy`
    const nd = `Một hình tam giác có ${rel}. Nếu kéo dài cạnh đáy thêm ${D(e, u)} thì diện tích của hình tam giác tăng thêm ${S2(St, u)}. Tính diện tích hình tam giác đó.`
    const aTinh = kieu === 'day_ps' ? `${fmt(h)}\\times ${ps(p, q)}` : kieu === 'day_gap' ? `${fmt(h)}\\times ${p}` : `${fmt(h)}:${ps(p, q)}`
    const lg = loiGiai({
      matChot: `Kéo dài cạnh đáy thêm ${D(e, u)} thì phần thêm là một hình tam giác có đáy ${D(e, u)} và chung đỉnh với tam giác cũ, nên có cùng chiều cao; tìm được chiều cao thì tìm được cạnh đáy.`,
      buoc: [`Tìm chiều cao: diện tích tăng thêm nhân 2 rồi chia cho ${D(e, u)}.`,
        kieu === 'cao_ps' ? `Chiều cao bằng ${psT(p, q)} cạnh đáy nên tìm cạnh đáy bằng cách lấy chiều cao chia cho ${psT(p, q)}.` : `Tìm cạnh đáy từ chiều cao theo quan hệ đề cho.`,
        `Tính diện tích tam giác ban đầu: cạnh đáy nhân chiều cao rồi chia cho 2.`],
      chuY: `Diện tích hỏi là của tam giác ban đầu, không cộng thêm phần ${S2(St, u)}.`,
      dong: [`Phần tăng thêm là một hình tam giác có đáy ${D(e, u)} và chiều cao bằng chiều cao của hình tam giác ban đầu.`,
        `Chiều cao của hình tam giác là: ${kqD(`${fmt(St)}\\times 2:${fmt(e)}`, h, u)}`, `Cạnh đáy của hình tam giác là: ${kqD(aTinh, a, u)}`,
        `Diện tích hình tam giác là: ${kqS(`${fmt(a)}\\times ${fmt(h)}:2`, S, u)}`],
      dapSo: daS(S, u),
    })
    ds.push(mk(DANG, 'kd_tg_keo_day', 'tra_loi_ngan', nd, daS(S, u), lg))
  }
  return ds
}

// ============================================================================
const nhom = [['21', sinh21()], ['22', sinh22()], ['23', sinh23()], ['24', sinh24()], ['31', sinh31()]]
const lo = []
for (const [ma, ds] of nhom) {
  if (ds.length !== 15) throw new Error(`NDB030${ma}: ${ds.length} câu (phải 15)`)
  ds.forEach((c, i) => { const id = `A${ma}-${String(i + 1).padStart(2, '0')}`; if (c._soPhan) CO_SO_PHAN.push(`${id} (${c._soPhan})`); const { _soPhan, ...r } = c; lo.push({ id, ...r }) })
}
if (new Set(lo.map((c) => c.noi_dung)).size !== lo.length) throw new Error('có đề trùng nhau')
for (const c of lo) if (/\d\.\d/.test(c.noi_dung + c.dap_an + c.loi_giai)) throw new Error(`${c.id}: lọt dấu chấm thập phân`)
const ra = process.argv[process.argv.indexOf('--ra') + 1]
if (process.argv.includes('--ra') && ra) { mkdirSync(dirname(ra), { recursive: true }); writeFileSync(ra, JSON.stringify(lo, null, 1)); console.log(`✔ ${lo.length} câu → ${ra}`) }
const dem = {}; for (const c of lo) dem[`${c.dang} ${c.mau}`] = (dem[`${c.dang} ${c.mau}`] || 0) + 1
console.table(dem)
console.log(`Câu có sơ đồ (tổng–tỉ / hiệu–tỉ / tổng–hiệu): ${CO_SO_PHAN.join(', ')}`)
