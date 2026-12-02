// ============================================================================
// k5-dt-chung-cao-sinh.mjs — SINH bài lẻ Toán 5 (khối 5 thường), chủ đề "Diện tích các hình" NCD00232, chuyên đề "Tính diện tích các hình" NCH00588,
// cho HAI dạng đang trống (Thùy 01/12: "viết lý thuyết và clone 30 bài tương tự — thay đổi câu hỏi, giả thiết, đối tượng hỏi"):
//   NDB03603 (1.4) Tỉ lệ diện tích 2 tam giác chung đáy            — tam giác ABC, D trên BC: hai tam giác ABD, ACD chung chiều cao kẻ từ A   (30 câu)
//   NDB03604 (2.4) Bài toán hình thang mở rộng thêm hình tam giác  — kéo dài một đáy thêm một đoạn, phần thêm là tam giác cùng chiều cao      (30 câu)
//   node scripts/kho/clone/k5-dt-chung-cao-sinh.mjs --ra kho-rules/dai/clone/k5-dt-chung-cao.json
// Hạt giống cố định ⇒ chạy lại ra đúng lô. Mỗi câu kèm `hinh` (số liệu để vẽ đúng tỉ lệ — k5-dt-chung-cao-hinh.mjs).
// Bộ KIỂM độc lập (không import gì từ file này): k5-dt-chung-cao-kiem.mjs. Luật giải: spec-giai-bai.md mục Khối 5 (không gọi ẩn, không ⇒ ⇔).
// ============================================================================
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

export const DANG = { TG: 'NDB03603', TH: 'NDB03604' }

function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const rnd = mulberry32(20261201)
const pick = (a) => a[Math.floor(rnd() * a.length)]
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1))
const r2 = (x) => Math.round(x * 100) / 100
const fmt = (x) => String(r2(x)).replace('.', ',')
const dp1 = (x) => Math.abs(x * 10 - Math.round(x * 10)) < 1e-9
const isInt = (x) => Math.abs(x - Math.round(x)) < 1e-9
const len = (v, u) => `${fmt(v)} ${u}`                       // trong câu chữ: 6 cm
const dt = (v, u) => `$${fmt(v)}\\,${u}^2$`                  // diện tích trong câu chữ: $24\,cm^2$
const kqD = (bt, v, u) => `$${bt}=${fmt(v)}\\,(${u})$`       // dòng tính ra độ dài
const kqS = (bt, v, u) => `$${bt}=${fmt(v)}\\,(${u}^2)$`     // dòng tính ra diện tích
const nhanD = (v, u) => `${fmt(v)} ${u}`                     // nhãn trên hình
const nhanS = (v, u) => `${fmt(v)} ${u}²`

function loiGiai({ matChot, buoc, chuY, dong, dapSo }) {
  return ['**Phần 1. Hướng dẫn**', `**Mấu chốt:** ${matChot}`, ...buoc.map((b, i) => `**Bước ${i + 1}.** ${b}`), `**Chú ý:** ${chuY}`, '**Phần 2. Trình bày**', 'Bài giải', ...dong, `Đáp số: ${dapSo}.`].join('\n\n')
}
const mk = (dang, mau, noi_dung, dap_an, loi_giai, hinh) => ({ dang, mau, loai_cau: 'tu_luan', noi_dung, dap_an, loi_giai, hinh })

// ============================================================================
// NDB03603 — hai tam giác chung chiều cao (điểm nằm trên một cạnh)
// ============================================================================
const TEN_TG = [['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'M'], ['M', 'N', 'P', 'K'], ['D', 'E', 'G', 'K'], ['P', 'Q', 'R', 'S'], ['E', 'G', 'K', 'I']]
function soTG({ tp = false, lechMin = 0.3 } = {}) {
  for (let t = 0; t < 4000; t++) {
    const h = tp && rnd() < 0.5 ? pick([7.5, 12.5, 4.8, 6.4, 9.6]) : pick([4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20])
    const so = () => (tp && rnd() < 0.4 ? ri(3, 17) + 0.5 : ri(3, 24))
    const m = so(), n = so()
    if (m === n || Math.min(m, n) / (m + n) < lechMin) continue
    const tl = h / (m + n); if (tl < 0.32 || tl > 0.9) continue
    const S1 = m * h / 2, S2 = n * h / 2
    if (!dp1(S1) || !dp1(S2)) continue
    if (tp && isInt(h) && isInt(m) && isInt(n)) continue
    return { m, n, h, S1: r2(S1), S2: r2(S2), S: r2(S1 + S2) }
  }
  throw new Error('soTG: không ra số')
}
/** bộ tên + hai tam giác nhỏ. L = tam giác bên trái (đáy m), R = bên phải (đáy n) */
function khungTG(so, ten = pick(TEN_TG)) {
  const [X, Y, Z, W] = ten
  const L = { ten: X + Y + W, day: Y + W, d: so.m, S: so.S1, phia: 'l' }
  const R = { ten: X + Z + W, day: W + Z, d: so.n, S: so.S2, phia: 'r' }
  const tlD = so.m / (so.m + so.n)
  const ax = pick([0.28, 0.4, 0.62, 0.74].filter((v) => Math.abs(v - tlD) > 0.1))
  return { X, Y, Z, W, L, R, ca: X + Y + Z, bc: Y + Z, ax, ten }
}
const moTG = (k, u, so, kieu = ri(1, 3)) => {
  const { X, Y, Z, W, L, R, bc } = k
  if (kieu === 1) return `Cho tam giác ${X}${Y}${Z}. Trên cạnh ${bc} lấy điểm ${W} sao cho ${L.day} dài ${len(so.m, u)}, ${R.day} dài ${len(so.n, u)} (như hình vẽ).`
  if (kieu === 2) return `Cho hình tam giác ${X}${Y}${Z}, điểm ${W} nằm trên cạnh ${bc} sao cho ${L.day} dài ${len(so.m, u)} và ${R.day} dài ${len(so.n, u)} (như hình vẽ).`
  return `Tam giác ${X}${Y}${Z} có điểm ${W} nằm trên cạnh ${bc}, đoạn ${L.day} dài ${len(so.m, u)}, đoạn ${R.day} dài ${len(so.n, u)} (như hình vẽ).`
}
const hinhTG = (k, so, nhan, to = null) => ({ loai: 'tg', ten: k.ten, m: so.m, n: so.n, h: so.h, ax: k.ax, nhan: { l: null, r: null, ca: null, sl: null, sr: null, ...nhan }, to })
const cauCao = (k, t, S, d, h, u) => `Chiều cao kẻ từ ${k.X} xuống ${k.bc} của tam giác ${t} là: ${kqD(`${fmt(S)}\\times 2:${fmt(d)}`, h, u)}`

function sinhTG() {
  const ds = []
  const u3 = () => pick(['cm', 'cm', 'dm', 'm'])

  // T1 — biết hai đáy + diện tích một tam giác nhỏ → diện tích tam giác nhỏ kia (3)
  for (let i = 0; i < 3; i++) {
    const so = soTG({ tp: i === 2 }), k = khungTG(so), u = u3(), [K, O] = i % 2 ? [k.R, k.L] : [k.L, k.R]
    const nd = `${moTG(k, u, so)} Biết diện tích tam giác ${K.ten} là ${dt(K.S, u)}. Tính diện tích tam giác ${O.ten}.`
    const lg = loiGiai({
      matChot: `Hai tam giác ${K.ten} và ${O.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}; tìm được chiều cao đó từ tam giác ${K.ten} thì tính được diện tích tam giác ${O.ten}.`,
      buoc: [`Tìm chiều cao kẻ từ ${k.X} xuống ${k.bc}: lấy diện tích tam giác ${K.ten} nhân 2 rồi chia cho đáy ${K.day}.`,
        `Chiều cao đó cũng là chiều cao của tam giác ${O.ten} ứng với đáy ${O.day}.`,
        `Tính diện tích tam giác ${O.ten}: lấy đáy ${O.day} nhân với chiều cao rồi chia cho 2.`],
      chuY: `Đáy của tam giác ${O.ten} là ${O.day} (${len(O.d, u)}), không lấy nhầm đáy ${K.day} của tam giác ${K.ten}.`,
      dong: [cauCao(k, K.ten, K.S, K.d, so.h, u), `Chiều cao đó cũng là chiều cao của tam giác ${O.ten} ứng với đáy ${O.day}.`,
        `Diện tích tam giác ${O.ten} là: ${kqS(`${fmt(O.d)}\\times ${fmt(so.h)}:2`, O.S, u)}`],
      dapSo: dt(O.S, u),
    })
    ds.push(mk(DANG.TG, 'tg_S_kia', nd, dt(O.S, u), lg, hinhTG(k, so, { l: nhanD(so.m, u), r: nhanD(so.n, u), ['s' + K.phia]: nhanS(K.S, u) }, O.phia)))
  }

  // T2 — biết hai đáy + diện tích một tam giác nhỏ → diện tích tam giác lớn (3)
  for (let i = 0; i < 3; i++) {
    const so = soTG({ tp: i === 2 }), k = khungTG(so), u = u3(), K = i % 2 ? k.L : k.R
    const nd = `${moTG(k, u, so)} Biết diện tích tam giác ${K.ten} là ${dt(K.S, u)}. Tính diện tích tam giác ${k.ca}.`
    const lg = loiGiai({
      matChot: `Tam giác ${K.ten} và tam giác ${k.ca} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}; đáy của tam giác ${k.ca} là cả cạnh ${k.bc}.`,
      buoc: [`Tìm chiều cao kẻ từ ${k.X} xuống ${k.bc}: lấy diện tích tam giác ${K.ten} nhân 2 rồi chia cho đáy ${K.day}.`,
        `Tính độ dài cạnh ${k.bc} bằng tổng hai đoạn ${k.L.day} và ${k.R.day}.`,
        `Tính diện tích tam giác ${k.ca}: lấy ${k.bc} nhân với chiều cao rồi chia cho 2.`],
      chuY: `Đề hỏi diện tích cả tam giác ${k.ca} nên đáy phải là cả cạnh ${k.bc}, không dừng ở đoạn ${K.day}.`,
      dong: [cauCao(k, K.ten, K.S, K.d, so.h, u), `Độ dài cạnh ${k.bc} là: ${kqD(`${fmt(so.m)}+${fmt(so.n)}`, so.m + so.n, u)}`,
        `Diện tích tam giác ${k.ca} là: ${kqS(`${fmt(so.m + so.n)}\\times ${fmt(so.h)}:2`, so.S, u)}`],
      dapSo: dt(so.S, u),
    })
    ds.push(mk(DANG.TG, 'tg_S_ca', nd, dt(so.S, u), lg, hinhTG(k, so, { l: nhanD(so.m, u), r: nhanD(so.n, u), ['s' + K.phia]: nhanS(K.S, u) })))
  }

  // T3 — biết hai đáy + diện tích tam giác lớn → diện tích một tam giác nhỏ (2)
  for (let i = 0; i < 2; i++) {
    const so = soTG({ tp: i === 1 }), k = khungTG(so), u = u3(), O = i % 2 ? k.R : k.L
    const nd = `${moTG(k, u, so)} Biết diện tích tam giác ${k.ca} là ${dt(so.S, u)}. Tính diện tích tam giác ${O.ten}.`
    const lg = loiGiai({
      matChot: `Tam giác ${O.ten} và tam giác ${k.ca} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}; tìm chiều cao đó từ tam giác lớn ${k.ca}.`,
      buoc: [`Tính độ dài cạnh ${k.bc} bằng tổng hai đoạn ${k.L.day} và ${k.R.day}.`,
        `Tìm chiều cao kẻ từ ${k.X} xuống ${k.bc}: lấy diện tích tam giác ${k.ca} nhân 2 rồi chia cho ${k.bc}.`,
        `Tính diện tích tam giác ${O.ten}: lấy đáy ${O.day} nhân với chiều cao rồi chia cho 2.`],
      chuY: `Diện tích ${fmt(so.S)} là của cả tam giác ${k.ca} nên phải chia cho cả cạnh ${k.bc}, không chia cho đoạn ${O.day}.`,
      dong: [`Độ dài cạnh ${k.bc} là: ${kqD(`${fmt(so.m)}+${fmt(so.n)}`, so.m + so.n, u)}`,
        cauCao(k, k.ca, so.S, so.m + so.n, so.h, u),
        `Diện tích tam giác ${O.ten} là: ${kqS(`${fmt(O.d)}\\times ${fmt(so.h)}:2`, O.S, u)}`],
      dapSo: dt(O.S, u),
    })
    ds.push(mk(DANG.TG, 'tg_ca_ra_nho', nd, dt(O.S, u), lg, hinhTG(k, so, { l: nhanD(so.m, u), r: nhanD(so.n, u) }, O.phia)))
  }

  // T4 — biết một đoạn + cả cạnh + diện tích tam giác lớn → diện tích tam giác nhỏ phía bên kia (2)
  for (let i = 0; i < 2; i++) {
    const so = soTG({ tp: i === 1 }), k = khungTG(so), u = u3(), [K, O] = i % 2 ? [k.R, k.L] : [k.L, k.R]
    const bc = so.m + so.n
    const nd = `Cho tam giác ${k.ca} có cạnh ${k.bc} dài ${len(bc, u)} và diện tích tam giác ${k.ca} là ${dt(so.S, u)}. Trên cạnh ${k.bc} lấy điểm ${k.W} sao cho ${K.day} dài ${len(K.d, u)} (như hình vẽ). Tính diện tích tam giác ${O.ten}.`
    const lg = loiGiai({
      matChot: `Tam giác ${O.ten} và tam giác ${k.ca} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}; đáy ${O.day} của tam giác ${O.ten} bằng ${k.bc} trừ đi ${K.day}.`,
      buoc: [`Tìm chiều cao kẻ từ ${k.X} xuống ${k.bc}: lấy diện tích tam giác ${k.ca} nhân 2 rồi chia cho ${k.bc}.`,
        `Tìm độ dài đoạn ${O.day}: lấy ${k.bc} trừ đi ${K.day}.`,
        `Tính diện tích tam giác ${O.ten}: lấy đáy ${O.day} nhân với chiều cao rồi chia cho 2.`],
      chuY: `Đề cho ${K.day} nhưng hỏi tam giác ${O.ten} — đáy của tam giác này là ${O.day}, phải tính ${O.day} trước.`,
      dong: [cauCao(k, k.ca, so.S, bc, so.h, u), `Độ dài đoạn ${O.day} là: ${kqD(`${fmt(bc)}-${fmt(K.d)}`, O.d, u)}`,
        `Diện tích tam giác ${O.ten} là: ${kqS(`${fmt(O.d)}\\times ${fmt(so.h)}:2`, O.S, u)}`],
      dapSo: dt(O.S, u),
    })
    ds.push(mk(DANG.TG, 'tg_bc_ca_ra_kia', nd, dt(O.S, u), lg, hinhTG(k, so, { [K.phia]: nhanD(K.d, u), ca: nhanD(bc, u) }, O.phia)))
  }

  // T5 — biết diện tích hai tam giác nhỏ + một đáy → đáy kia (3)
  for (let i = 0; i < 3; i++) {
    const so = soTG({ tp: i === 2 }), k = khungTG(so), u = u3(), [K, O] = i % 2 ? [k.R, k.L] : [k.L, k.R]
    const nd = `Cho tam giác ${k.ca}, điểm ${k.W} nằm trên cạnh ${k.bc} (như hình vẽ). Biết diện tích tam giác ${K.ten} là ${dt(K.S, u)}, diện tích tam giác ${O.ten} là ${dt(O.S, u)} và đoạn ${K.day} dài ${len(K.d, u)}. Tính độ dài đoạn ${O.day}.`
    const lg = loiGiai({
      matChot: `Hai tam giác ${K.ten} và ${O.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}; tìm chiều cao từ tam giác ${K.ten} rồi tính ngược ra đáy ${O.day}.`,
      buoc: [`Tìm chiều cao kẻ từ ${k.X} xuống ${k.bc}: lấy diện tích tam giác ${K.ten} nhân 2 rồi chia cho đáy ${K.day}.`,
        `Chiều cao đó cũng là chiều cao của tam giác ${O.ten} ứng với đáy ${O.day}.`,
        `Tìm đáy ${O.day}: lấy diện tích tam giác ${O.ten} nhân 2 rồi chia cho chiều cao.`],
      chuY: `Tìm đáy hay chiều cao từ diện tích đều phải nhân diện tích với 2 trước khi chia.`,
      dong: [cauCao(k, K.ten, K.S, K.d, so.h, u), `Chiều cao đó cũng là chiều cao của tam giác ${O.ten} ứng với đáy ${O.day}.`,
        `Độ dài đoạn ${O.day} là: ${kqD(`${fmt(O.S)}\\times 2:${fmt(so.h)}`, O.d, u)}`],
      dapSo: `$${fmt(O.d)}\\,${u}$`,
    })
    ds.push(mk(DANG.TG, 'tg_tim_day', nd, `$${fmt(O.d)}\\,${u}$`, lg, hinhTG(k, so, { [K.phia]: nhanD(K.d, u), sl: nhanS(so.S1, u), sr: nhanS(so.S2, u) })))
  }

  // T6 — biết diện tích tam giác lớn, cả cạnh và diện tích một tam giác nhỏ → đáy của tam giác nhỏ đó (2)
  for (let i = 0; i < 2; i++) {
    const so = soTG(), k = khungTG(so), u = u3(), O = i % 2 ? k.R : k.L
    const bc = so.m + so.n
    const nd = `Tam giác ${k.ca} có cạnh ${k.bc} dài ${len(bc, u)} và diện tích tam giác ${k.ca} là ${dt(so.S, u)}. Điểm ${k.W} nằm trên cạnh ${k.bc} sao cho diện tích tam giác ${O.ten} là ${dt(O.S, u)} (như hình vẽ). Tính độ dài đoạn ${O.day}.`
    const lg = loiGiai({
      matChot: `Tam giác ${O.ten} và tam giác ${k.ca} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}; tìm chiều cao từ tam giác lớn rồi tính ngược ra đáy ${O.day}.`,
      buoc: [`Tìm chiều cao kẻ từ ${k.X} xuống ${k.bc}: lấy diện tích tam giác ${k.ca} nhân 2 rồi chia cho ${k.bc}.`,
        `Chiều cao đó cũng là chiều cao của tam giác ${O.ten} ứng với đáy ${O.day}.`,
        `Tìm đáy ${O.day}: lấy diện tích tam giác ${O.ten} nhân 2 rồi chia cho chiều cao.`],
      chuY: `Hai diện tích trong đề là của hai tam giác khác nhau: ${fmt(so.S)} của tam giác ${k.ca}, ${fmt(O.S)} của tam giác ${O.ten} — dùng đúng số cho đúng tam giác.`,
      dong: [cauCao(k, k.ca, so.S, bc, so.h, u), `Chiều cao đó cũng là chiều cao của tam giác ${O.ten} ứng với đáy ${O.day}.`,
        `Độ dài đoạn ${O.day} là: ${kqD(`${fmt(O.S)}\\times 2:${fmt(so.h)}`, O.d, u)}`],
      dapSo: `$${fmt(O.d)}\\,${u}$`,
    })
    ds.push(mk(DANG.TG, 'tg_tim_day_ca', nd, `$${fmt(O.d)}\\,${u}$`, lg, hinhTG(k, so, { ca: nhanD(bc, u), ['s' + O.phia]: nhanS(O.S, u) })))
  }

  // T7a — đáy này GẤP k lần đáy kia (không cho độ dài) (2: hỏi tam giác nhỏ kia · hỏi tam giác lớn)
  for (let i = 0; i < 2; i++) {
    const kk = [3, 2][i], S1 = pick([12, 15, 18, 24, 27, 13.5, 16, 22.5]), u = u3()
    const dao = i === 1                                              // dao: đoạn bên TRÁI dài gấp
    const so = dao ? { m: 2 * kk, n: 2, h: r2(0.55 * (2 + 2 * kk)), S1: r2(S1 * kk), S2: S1, S: r2(S1 * (kk + 1)) } : { m: 2, n: 2 * kk, h: r2(0.55 * (2 + 2 * kk)), S1, S2: r2(S1 * kk), S: r2(S1 * (kk + 1)) }
    const k = khungTG(so), [N, To] = dao ? [k.R, k.L] : [k.L, k.R]   // N = tam giác đáy ngắn, To = đáy dài
    const hoiCa = i === 1
    const nd = `Cho tam giác ${k.ca}. Trên cạnh ${k.bc} lấy điểm ${k.W} sao cho đoạn ${To.day} dài gấp ${kk} lần đoạn ${N.day} (như hình vẽ). Biết diện tích tam giác ${N.ten} là ${dt(N.S, u)}. Tính diện tích tam giác ${hoiCa ? k.ca : To.ten}.`
    const dong = [`Hai tam giác ${To.ten} và ${N.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}, mà đáy ${To.day} dài gấp ${kk} lần đáy ${N.day} nên diện tích tam giác ${To.ten} gấp ${kk} lần diện tích tam giác ${N.ten}.`,
      `Diện tích tam giác ${To.ten} là: ${kqS(`${fmt(N.S)}\\times ${kk}`, To.S, u)}`]
    if (hoiCa) dong.push(`Diện tích tam giác ${k.ca} là: ${kqS(`${fmt(N.S)}+${fmt(To.S)}`, so.S, u)}`)
    const da = dt(hoiCa ? so.S : To.S, u)
    const lg = loiGiai({
      matChot: `Hai tam giác ${To.ten} và ${N.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}, nên đáy gấp bao nhiêu lần thì diện tích gấp bấy nhiêu lần.`,
      buoc: [`Chỉ ra hai tam giác ${To.ten} và ${N.ten} có chung chiều cao kẻ từ ${k.X}.`,
        `Đáy ${To.day} gấp ${kk} lần đáy ${N.day} nên diện tích tam giác ${To.ten} gấp ${kk} lần diện tích tam giác ${N.ten}.`,
        hoiCa ? `Cộng diện tích hai tam giác nhỏ để được diện tích tam giác ${k.ca}.` : `Lấy diện tích tam giác ${N.ten} nhân với ${kk}.`],
      chuY: hoiCa ? `Tam giác ${k.ca} gồm cả hai tam giác nhỏ, không dừng ở diện tích tam giác ${To.ten}.` : `Không cần biết độ dài từng đoạn; chỉ cần biết đáy này gấp mấy lần đáy kia.`,
      dong, dapSo: da,
    })
    ds.push(mk(DANG.TG, 'tg_gap_lan', nd, da, lg, hinhTG(k, so, { ['s' + N.phia]: nhanS(N.S, u) }, hoiCa ? null : To.phia)))
  }
  // T7a' — cho tam giác đáy DÀI, hỏi tam giác đáy ngắn (1)
  {
    const kk = 4, S2 = 96, u = 'cm', so = { m: 2, n: 8, h: 6, S1: 24, S2, S: 120 }, k = khungTG(so, ['M', 'N', 'P', 'K']), [N, To] = [k.L, k.R]
    const nd = `Cho tam giác ${k.ca}, điểm ${k.W} nằm trên cạnh ${k.bc} sao cho đoạn ${To.day} dài gấp ${kk} lần đoạn ${N.day} (như hình vẽ). Biết diện tích tam giác ${To.ten} là ${dt(To.S, u)}. Tính diện tích tam giác ${N.ten}.`
    const lg = loiGiai({
      matChot: `Hai tam giác ${To.ten} và ${N.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}, nên đáy gấp bao nhiêu lần thì diện tích gấp bấy nhiêu lần.`,
      buoc: [`Chỉ ra hai tam giác ${To.ten} và ${N.ten} có chung chiều cao kẻ từ ${k.X}.`,
        `Đáy ${To.day} gấp ${kk} lần đáy ${N.day} nên diện tích tam giác ${To.ten} gấp ${kk} lần diện tích tam giác ${N.ten}.`,
        `Lấy diện tích tam giác ${To.ten} chia cho ${kk}.`],
      chuY: `Tam giác ${N.ten} có đáy ngắn hơn nên diện tích nhỏ hơn — phải chia, không nhân.`,
      dong: [`Hai tam giác ${To.ten} và ${N.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}, mà đáy ${To.day} dài gấp ${kk} lần đáy ${N.day} nên diện tích tam giác ${To.ten} gấp ${kk} lần diện tích tam giác ${N.ten}.`,
        `Diện tích tam giác ${N.ten} là: ${kqS(`${fmt(To.S)}:${kk}`, N.S, u)}`],
      dapSo: dt(N.S, u),
    })
    ds.push(mk(DANG.TG, 'tg_gap_lan', nd, dt(N.S, u), lg, hinhTG(k, so, { ['s' + To.phia]: nhanS(To.S, u) }, N.phia)))
  }

  // T7b — đáy này bằng p/q đáy kia (2)
  for (let i = 0; i < 2; i++) {
    const [p, q] = [[2, 3], [3, 5]][i], don = [14, 9][i], u = ['dm', 'cm'][i]
    const so = { m: p, n: q, h: 3.2, S1: don * p, S2: don * q, S: don * (p + q) }, k = khungTG(so, [['A', 'B', 'C', 'D'], ['D', 'E', 'G', 'K']][i]), [N, To] = [k.L, k.R]
    const choTo = i === 0
    const nd = choTo
      ? `Cho tam giác ${k.ca}. Trên cạnh ${k.bc} lấy điểm ${k.W} sao cho độ dài đoạn ${N.day} bằng $\\dfrac{${p}}{${q}}$ độ dài đoạn ${To.day} (như hình vẽ). Biết diện tích tam giác ${To.ten} là ${dt(To.S, u)}. Tính diện tích tam giác ${N.ten}.`
      : `Cho tam giác ${k.ca}. Trên cạnh ${k.bc} lấy điểm ${k.W} sao cho độ dài đoạn ${N.day} bằng $\\dfrac{${p}}{${q}}$ độ dài đoạn ${To.day} (như hình vẽ). Biết diện tích tam giác ${N.ten} là ${dt(N.S, u)}. Tính diện tích tam giác ${To.ten}.`
    const cau1 = `Hai tam giác ${N.ten} và ${To.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}, mà đáy ${N.day} bằng $\\dfrac{${p}}{${q}}$ đáy ${To.day} nên diện tích tam giác ${N.ten} bằng $\\dfrac{${p}}{${q}}$ diện tích tam giác ${To.ten}.`
    const dong = choTo ? [cau1, `Diện tích tam giác ${N.ten} là: ${kqS(`${fmt(To.S)}\\times \\dfrac{${p}}{${q}}`, N.S, u)}`] : [cau1, `Diện tích tam giác ${To.ten} là: ${kqS(`${fmt(N.S)}:\\dfrac{${p}}{${q}}`, To.S, u)}`]
    const da = dt(choTo ? N.S : To.S, u)
    const lg = loiGiai({
      matChot: `Hai tam giác ${N.ten} và ${To.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}, nên đáy bằng mấy phần thì diện tích bằng bấy nhiêu phần.`,
      buoc: [`Chỉ ra hai tam giác ${N.ten} và ${To.ten} có chung chiều cao kẻ từ ${k.X}.`,
        `Đáy ${N.day} bằng $\\dfrac{${p}}{${q}}$ đáy ${To.day} nên diện tích tam giác ${N.ten} bằng $\\dfrac{${p}}{${q}}$ diện tích tam giác ${To.ten}.`,
        choTo ? `Lấy diện tích tam giác ${To.ten} nhân với $\\dfrac{${p}}{${q}}$.` : `Lấy diện tích tam giác ${N.ten} chia cho $\\dfrac{${p}}{${q}}$.`],
      chuY: choTo ? `Tam giác ${N.ten} có đáy ngắn hơn nên diện tích phải nhỏ hơn ${fmt(To.S)}.` : `Biết $\\dfrac{${p}}{${q}}$ của một số thì tìm số đó bằng phép chia cho $\\dfrac{${p}}{${q}}$; tam giác ${To.ten} có đáy dài hơn nên diện tích phải lớn hơn ${fmt(N.S)}.`,
      dong, dapSo: da,
    })
    ds.push(mk(DANG.TG, 'tg_phan_so', nd, da, lg, hinhTG(k, so, { ['s' + (choTo ? To : N).phia]: nhanS((choTo ? To : N).S, u) }, (choTo ? N : To).phia)))
  }

  // T8 — D là trung điểm (2: lớn → nhỏ · nhỏ → lớn)
  for (let i = 0; i < 2; i++) {
    const S1 = [37.5, 46][i], u = ['cm', 'm'][i], so = { m: 5, n: 5, h: 7, S1, S2: S1, S: r2(S1 * 2) }
    const k = { ...khungTG({ ...so, m: 5, n: 5 }, [['M', 'N', 'P', 'K'], ['A', 'B', 'C', 'M']][i]), ax: [0.3, 0.68][i] }
    const xuoi = i === 0
    const nd = xuoi
      ? `Cho tam giác ${k.ca} có diện tích là ${dt(so.S, u)}. Gọi ${k.W} là trung điểm của cạnh ${k.bc} (như hình vẽ). Tính diện tích tam giác ${k.L.ten}.`
      : `Cho tam giác ${k.ca}, ${k.W} là trung điểm của cạnh ${k.bc} (như hình vẽ). Biết diện tích tam giác ${k.R.ten} là ${dt(S1, u)}. Tính diện tích tam giác ${k.ca}.`
    const cau1 = `Hai tam giác ${k.L.ten} và ${k.R.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}, mà đáy ${k.L.day} bằng đáy ${k.R.day} (vì ${k.W} là trung điểm của ${k.bc}) nên hai tam giác có diện tích bằng nhau.`
    const dong = xuoi ? [cau1, `Diện tích tam giác ${k.L.ten} là: ${kqS(`${fmt(so.S)}:2`, S1, u)}`] : [cau1, `Diện tích tam giác ${k.ca} là: ${kqS(`${fmt(S1)}\\times 2`, so.S, u)}`]
    const da = dt(xuoi ? S1 : so.S, u)
    const lg = loiGiai({
      matChot: `${k.W} là trung điểm của ${k.bc} nên hai tam giác ${k.L.ten} và ${k.R.ten} có đáy bằng nhau, lại chung chiều cao kẻ từ ${k.X} — hai tam giác có diện tích bằng nhau.`,
      buoc: [`Chỉ ra ${k.L.day} bằng ${k.R.day} vì ${k.W} là trung điểm của ${k.bc}.`,
        `Hai tam giác ${k.L.ten} và ${k.R.ten} chung chiều cao kẻ từ ${k.X}, đáy bằng nhau nên diện tích bằng nhau.`,
        xuoi ? `Mỗi tam giác nhỏ có diện tích bằng một nửa diện tích tam giác ${k.ca}.` : `Diện tích tam giác ${k.ca} gấp 2 lần diện tích tam giác ${k.R.ten}.`],
      chuY: `Hai tam giác ${k.L.ten} và ${k.R.ten} có diện tích bằng nhau dù hình dạng trông khác nhau.`,
      dong, dapSo: da,
    })
    ds.push(mk(DANG.TG, 'tg_trung_diem', nd, da, lg, hinhTG(k, so, xuoi ? {} : { sr: nhanS(S1, u) }, xuoi ? 'l' : null)))
  }

  // T9 — đoạn bằng p/q cả cạnh, biết diện tích tam giác lớn → a) tam giác nhỏ; b) tam giác còn lại (3)
  for (let i = 0; i < 3; i++) {
    const [p, q] = [[1, 3], [2, 5], [1, 4]][i], don = [16, 11, 13.5][i], u = ['cm', 'dm', 'm'][i]
    const so = { m: p, n: q - p, h: [2, 3, 2.4][i], S1: r2(don * p), S2: r2(don * (q - p)), S: r2(don * q) }, k = khungTG(so, [['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S'], ['E', 'G', 'K', 'I']][i])
    const nd = `Cho tam giác ${k.ca} có diện tích là ${dt(so.S, u)}. Trên cạnh ${k.bc} lấy điểm ${k.W} sao cho độ dài đoạn ${k.L.day} bằng $\\dfrac{${p}}{${q}}$ độ dài cạnh ${k.bc} (như hình vẽ).\na) Tính diện tích tam giác ${k.L.ten}.\nb) Tính diện tích tam giác ${k.R.ten}.`
    const da = `a) ${dt(so.S1, u)}; b) ${dt(so.S2, u)}`
    const lg = loiGiai({
      matChot: `Tam giác ${k.L.ten} và tam giác ${k.ca} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}, nên đáy bằng mấy phần thì diện tích bằng bấy nhiêu phần.`,
      buoc: [`Đáy ${k.L.day} bằng $\\dfrac{${p}}{${q}}$ đáy ${k.bc} nên diện tích tam giác ${k.L.ten} bằng $\\dfrac{${p}}{${q}}$ diện tích tam giác ${k.ca}.`,
        `Lấy diện tích tam giác ${k.ca} nhân với $\\dfrac{${p}}{${q}}$ được diện tích tam giác ${k.L.ten}.`,
        `Lấy diện tích tam giác ${k.ca} trừ diện tích tam giác ${k.L.ten} được diện tích tam giác ${k.R.ten}.`],
      chuY: `Đề so sánh ${k.L.day} với CẢ cạnh ${k.bc} (không phải với đoạn ${k.R.day}) nên so tam giác ${k.L.ten} với tam giác lớn ${k.ca}.`,
      dong: [`a) Hai tam giác ${k.L.ten} và ${k.ca} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}, mà đáy ${k.L.day} bằng $\\dfrac{${p}}{${q}}$ đáy ${k.bc} nên diện tích tam giác ${k.L.ten} bằng $\\dfrac{${p}}{${q}}$ diện tích tam giác ${k.ca}.`,
        `Diện tích tam giác ${k.L.ten} là: ${kqS(`${fmt(so.S)}\\times \\dfrac{${p}}{${q}}`, so.S1, u)}`,
        `b) Diện tích tam giác ${k.R.ten} là: ${kqS(`${fmt(so.S)}-${fmt(so.S1)}`, so.S2, u)}`],
      dapSo: da,
    })
    ds.push(mk(DANG.TG, 'tg_phan_bc', nd, da, lg, hinhTG(k, so, {}, 'l')))
  }

  // T10 — thực tế: mảnh đất hình tam giác chia hai phần (3: hỏi phần kia · hỏi cả mảnh · hỏi đoạn)
  const BC = [{ vat: 'mảnh vườn', a: 'trồng rau', b: 'trồng hoa', u: 'm', mo: 'Bác Tư có một' }, { vat: 'khu đất', a: 'trồng ngô', b: 'trồng đậu', u: 'm', mo: 'Nhà bạn Minh có một' }, { vat: 'tấm bìa', a: 'làm thiệp', b: 'làm bìa sổ', u: 'cm', mo: 'Bạn Lan có một' }]
  for (let i = 0; i < 3; i++) {
    const c = BC[i], so = soTG(), k = khungTG(so, ['A', 'B', 'C', 'D']), u = c.u
    const mo = `${c.mo} ${c.vat} hình tam giác ${k.ca}. ${cap(c.vat)} được chia thành hai phần bởi đoạn thẳng ${k.X}${k.W} (${k.W} nằm trên cạnh ${k.bc}): phần ${c.a} là tam giác ${k.L.ten}, phần ${c.b} là tam giác ${k.R.ten} (như hình vẽ).`
    let nd, dong, da, mau, nhan, buoc, chuY
    if (i === 0) {
      nd = `${mo} Biết ${k.L.day} dài ${len(so.m, u)}, ${k.R.day} dài ${len(so.n, u)} và diện tích tam giác ${k.L.ten} là ${dt(so.S1, u)}. Tính diện tích phần ${c.b}.`
      dong = [cauCao(k, k.L.ten, so.S1, so.m, so.h, u), `Chiều cao đó cũng là chiều cao của tam giác ${k.R.ten} ứng với đáy ${k.R.day}.`, `Diện tích phần ${c.b} là: ${kqS(`${fmt(so.n)}\\times ${fmt(so.h)}:2`, so.S2, u)}`]
      da = dt(so.S2, u); nhan = { l: nhanD(so.m, u), r: nhanD(so.n, u), sl: nhanS(so.S1, u) }
      buoc = [`Tìm chiều cao kẻ từ ${k.X} xuống ${k.bc} từ phần ${c.a}: diện tích nhân 2 rồi chia cho đáy ${k.L.day}.`, `Chiều cao đó cũng là chiều cao của phần ${c.b} (tam giác ${k.R.ten}).`, `Lấy đáy ${k.R.day} nhân với chiều cao rồi chia cho 2.`]
      chuY = `Hai phần có chung chiều cao nhưng khác đáy; phần ${c.b} có đáy ${k.R.day}.`
    } else if (i === 1) {
      nd = `${mo} Biết ${k.L.day} dài ${len(so.m, u)}, ${k.R.day} dài ${len(so.n, u)} và diện tích tam giác ${k.R.ten} là ${dt(so.S2, u)}. Tính diện tích cả ${c.vat}.`
      dong = [cauCao(k, k.R.ten, so.S2, so.n, so.h, u), `Độ dài cạnh ${k.bc} là: ${kqD(`${fmt(so.m)}+${fmt(so.n)}`, so.m + so.n, u)}`, `Diện tích cả ${c.vat} là: ${kqS(`${fmt(so.m + so.n)}\\times ${fmt(so.h)}:2`, so.S, u)}`]
      da = dt(so.S, u); nhan = { l: nhanD(so.m, u), r: nhanD(so.n, u), sr: nhanS(so.S2, u) }
      buoc = [`Tìm chiều cao kẻ từ ${k.X} xuống ${k.bc} từ phần ${c.b}: diện tích nhân 2 rồi chia cho đáy ${k.R.day}.`, `Tính cả cạnh ${k.bc} bằng tổng hai đoạn.`, `Lấy ${k.bc} nhân với chiều cao rồi chia cho 2.`]
      chuY = `Đề hỏi cả ${c.vat} (tam giác ${k.ca}), không phải chỉ phần ${c.a}.`
    } else {
      nd = `${mo} Biết diện tích tam giác ${k.L.ten} là ${dt(so.S1, u)}, diện tích tam giác ${k.R.ten} là ${dt(so.S2, u)} và đoạn ${k.L.day} dài ${len(so.m, u)}. Tính độ dài đoạn ${k.R.day}.`
      dong = [cauCao(k, k.L.ten, so.S1, so.m, so.h, u), `Chiều cao đó cũng là chiều cao của tam giác ${k.R.ten} ứng với đáy ${k.R.day}.`, `Độ dài đoạn ${k.R.day} là: ${kqD(`${fmt(so.S2)}\\times 2:${fmt(so.h)}`, so.n, u)}`]
      da = `$${fmt(so.n)}\\,${u}$`; nhan = { l: nhanD(so.m, u), sl: nhanS(so.S1, u), sr: nhanS(so.S2, u) }
      buoc = [`Tìm chiều cao kẻ từ ${k.X} xuống ${k.bc} từ phần ${c.a}: diện tích nhân 2 rồi chia cho đáy ${k.L.day}.`, `Chiều cao đó cũng là chiều cao của phần ${c.b}.`, `Lấy diện tích phần ${c.b} nhân 2 rồi chia cho chiều cao được đáy ${k.R.day}.`]
      chuY = `Tìm đáy từ diện tích phải nhân diện tích với 2 trước khi chia cho chiều cao.`
    }
    mau = ['tg_vuon_S_kia', 'tg_vuon_S_ca', 'tg_vuon_tim_day'][i]
    const lg = loiGiai({ matChot: `Hai phần của ${c.vat} là hai tam giác ${k.L.ten} và ${k.R.ten} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}.`, buoc, chuY, dong, dapSo: da })
    ds.push(mk(DANG.TG, mau, nd, da, lg, hinhTG(k, so, nhan, i === 0 ? 'r' : null)))
  }

  // T11 — hai ý: a) chiều cao chung  b) diện tích tam giác kia (2) · T12 — hỏi diện tích tam giác kia theo đơn vị đo khác? (không làm: tránh bẫy đổi đơn vị ngoài dạng)
  for (let i = 0; i < 2; i++) {
    const so = soTG(), k = khungTG(so), u = u3(), [K, O] = i % 2 ? [k.R, k.L] : [k.L, k.R]
    const nd = `${moTG(k, u, so)} Biết diện tích tam giác ${K.ten} là ${dt(K.S, u)}.\na) Tính chiều cao kẻ từ ${k.X} xuống cạnh ${k.bc}.\nb) Tính diện tích tam giác ${O.ten} và diện tích tam giác ${k.ca}.`
    const da = `a) $${fmt(so.h)}\\,${u}$; b) ${dt(O.S, u)} và ${dt(so.S, u)}`
    const lg = loiGiai({
      matChot: `Ba tam giác ${K.ten}, ${O.ten} và ${k.ca} có chung chiều cao kẻ từ ${k.X} xuống ${k.bc}.`,
      buoc: [`Tìm chiều cao chung từ tam giác ${K.ten}: diện tích nhân 2 rồi chia cho đáy ${K.day}.`,
        `Tính diện tích tam giác ${O.ten}: đáy ${O.day} nhân với chiều cao rồi chia cho 2.`,
        `Cộng diện tích hai tam giác nhỏ được diện tích tam giác ${k.ca}.`],
      chuY: `Chiều cao tìm được ở ý a dùng chung cho cả ba tam giác.`,
      dong: [`a) ${cauCao(k, K.ten, K.S, K.d, so.h, u)}`,
        `b) Diện tích tam giác ${O.ten} là: ${kqS(`${fmt(O.d)}\\times ${fmt(so.h)}:2`, O.S, u)}`,
        `Diện tích tam giác ${k.ca} là: ${kqS(`${fmt(K.S)}+${fmt(O.S)}`, so.S, u)}`],
      dapSo: da,
    })
    ds.push(mk(DANG.TG, 'tg_hai_y', nd, da, lg, hinhTG(k, so, { l: nhanD(so.m, u), r: nhanD(so.n, u), ['s' + K.phia]: nhanS(K.S, u) })))
  }
  return ds
}
const cap = (s) => s[0].toUpperCase() + s.slice(1)

// ============================================================================
// NDB03604 — hình thang mở rộng thêm một tam giác (kéo dài một đáy)
// ============================================================================
const TEN_TH = [['A', 'B', 'C', 'D', 'E'], ['A', 'B', 'C', 'D', 'M'], ['M', 'N', 'P', 'Q', 'K']]
function soTH({ tp = false } = {}) {
  for (let t = 0; t < 6000; t++) {
    const h = tp && rnd() < 0.5 ? pick([7.5, 12.5, 6.4, 4.8]) : pick([6, 8, 10, 12, 14, 15, 16, 18, 20])
    const a = tp && rnd() < 0.4 ? ri(5, 15) + 0.5 : ri(5, 18), b = a + ri(4, 14), e = tp && rnd() < 0.3 ? ri(3, 9) + 0.5 : ri(3, 12)
    if (e / (b + e) < 0.25 || e / (b + e) > 0.4 || a / b < 0.4 || a / b > 0.8) continue
    const tl = h / (b + e); if (tl < 0.3 || tl > 0.75) continue
    const S = (a + b) * h / 2, St = e * h / 2
    if (!dp1(S) || !dp1(St)) continue
    if (tp && isInt(h) && isInt(a) && isInt(e)) continue
    return { a, b, e, h, S: r2(S), St: r2(St), Sm: r2(S + St) }
  }
  throw new Error('soTH: không ra số')
}
/** phia: 'C' kéo dài đáy lớn về phía C (tam giác BCE) · 'D' về phía D (tam giác ADE) · 'B' kéo dài đáy bé về phía B (tam giác BEC) */
function khungTH(so, phia, ten = pick(TEN_TH)) {
  const [A, B, C, D, E] = ten
  const be = A + B, lon = D + C, th = A + B + C + D
  const xa = (so.b - so.a) * (phia === 'D' ? pick([0.25, 0.35]) : phia === 'B' ? pick([0.25, 0.35]) : pick([0.6, 0.7, 0.8]))
  const o = { A, B, C, D, E, be, lon, th, phia, ten, xa: r2(xa) }
  if (phia === 'C') return { ...o, tg: B + C + E, doan: C + E, moi: A + B + E + D, dayMoi: D + E, keo: `Kéo dài đáy lớn ${lon} về phía ${C} một đoạn ${C + E} dài`, dinh: B, dayKeo: lon }
  if (phia === 'D') return { ...o, tg: A + D + E, doan: D + E, moi: A + B + C + E, dayMoi: E + C, keo: `Kéo dài đáy lớn ${lon} về phía ${D} một đoạn ${D + E} dài`, dinh: A, dayKeo: lon }
  return { ...o, tg: B + E + C, doan: B + E, moi: A + E + C + D, dayMoi: A + E, keo: `Kéo dài đáy bé ${be} về phía ${B} một đoạn ${B + E} dài`, dinh: C, dayKeo: be }
}
const hinhTH = (k, so, nhan) => ({ loai: 'th', ten: k?.ten ?? null, a: so.a, b: so.b, e: so.e, h: so.h, xa: k?.xa ?? r2((so.b - so.a) * 0.7), phia: k?.phia ?? 'C', nhan: { a: null, b: null, e: null, S: null, St: null, ...nhan } })
const caoTuTG = (k, so, u) => `Chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan} là: ${kqD(`${fmt(so.St)}\\times 2:${fmt(so.e)}`, so.h, u)}`
const cungCao = (k) => `Chiều cao này cũng là chiều cao của hình thang ${k.th}.`
const mcTH = (k) => `Tam giác ${k.tg} có đáy ${k.doan} nằm trên đường thẳng ${k.dayKeo} và đỉnh ${k.dinh} nằm trên đáy kia của hình thang, nên chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan} bằng chiều cao của hình thang ${k.th}.`

function sinhTH() {
  const ds = []
  const u3 = () => pick(['cm', 'cm', 'dm', 'm'])
  const phiaLon = (i) => (i % 3 === 2 ? 'D' : 'C')

  // U1 — đáy bé, S hình thang, đoạn kéo dài, S tam giác → đáy lớn (4) [mẫu của Thùy]
  for (let i = 0; i < 4; i++) {
    const so = soTH({ tp: i === 3 }), k = khungTH(so, phiaLon(i)), u = u3()
    const nd = `Cho hình thang ${k.th} có đáy bé ${k.be} dài ${len(so.a, u)} và diện tích hình thang ${k.th} là ${dt(so.S, u)}. ${k.keo} ${len(so.e, u)} thì được tam giác ${k.tg}, diện tích tam giác ${k.tg} là ${dt(so.St, u)} (như hình vẽ). Tính độ dài đáy lớn ${k.lon}.`
    const tong = so.a + so.b
    const lg = loiGiai({
      matChot: mcTH(k),
      buoc: [`Tìm chiều cao của tam giác ${k.tg}: lấy diện tích nhân 2 rồi chia cho đáy ${k.doan}.`,
        `Chiều cao đó là chiều cao của hình thang; lấy diện tích hình thang nhân 2 rồi chia cho chiều cao được tổng hai đáy.`,
        `Lấy tổng hai đáy trừ đi đáy bé ${k.be}.`],
      chuY: `Diện tích hình thang nhân 2 rồi chia cho chiều cao mới ra TỔNG hai đáy, còn phải trừ đáy bé.`,
      dong: [caoTuTG(k, so, u), cungCao(k), `Tổng độ dài hai đáy của hình thang ${k.th} là: ${kqD(`${fmt(so.S)}\\times 2:${fmt(so.h)}`, tong, u)}`,
        `Độ dài đáy lớn ${k.lon} là: ${kqD(`${fmt(tong)}-${fmt(so.a)}`, so.b, u)}`],
      dapSo: `$${fmt(so.b)}\\,${u}$`,
    })
    ds.push(mk(DANG.TH, 'th_tim_day_lon', nd, `$${fmt(so.b)}\\,${u}$`, lg, hinhTH(k, so, { a: nhanD(so.a, u), e: nhanD(so.e, u), S: nhanS(so.S, u), St: nhanS(so.St, u) })))
  }

  // U2 — hai đáy, đoạn kéo dài, S tam giác → S hình thang (4)
  for (let i = 0; i < 4; i++) {
    const so = soTH({ tp: i === 3 }), k = khungTH(so, phiaLon(i + 1)), u = u3()
    const nd = `Cho hình thang ${k.th} có đáy bé ${k.be} dài ${len(so.a, u)}, đáy lớn ${k.lon} dài ${len(so.b, u)}. ${k.keo} ${len(so.e, u)} thì được tam giác ${k.tg}, diện tích tam giác ${k.tg} là ${dt(so.St, u)} (như hình vẽ). Tính diện tích hình thang ${k.th}.`
    const lg = loiGiai({
      matChot: mcTH(k),
      buoc: [`Tìm chiều cao của tam giác ${k.tg}: lấy diện tích nhân 2 rồi chia cho đáy ${k.doan}.`,
        `Chiều cao đó cũng là chiều cao của hình thang ${k.th}.`,
        `Tính diện tích hình thang: tổng hai đáy nhân với chiều cao rồi chia cho 2.`],
      chuY: `Hai đáy của hình thang ${k.th} là ${k.be} và ${k.lon}; đoạn ${k.doan} thuộc phần kéo dài, không cộng vào.`,
      dong: [caoTuTG(k, so, u), cungCao(k), `Diện tích hình thang ${k.th} là: ${kqS(`(${fmt(so.a)}+${fmt(so.b)})\\times ${fmt(so.h)}:2`, so.S, u)}`],
      dapSo: dt(so.S, u),
    })
    ds.push(mk(DANG.TH, 'th_S_thang', nd, dt(so.S, u), lg, hinhTH(k, so, { a: nhanD(so.a, u), b: nhanD(so.b, u), e: nhanD(so.e, u), St: nhanS(so.St, u) })))
  }

  // U3 — hai đáy, đoạn kéo dài, S hình thang → S tam giác thêm (3)
  for (let i = 0; i < 3; i++) {
    const so = soTH({ tp: i === 2 }), k = khungTH(so, phiaLon(i + 2)), u = u3()
    const nd = `Cho hình thang ${k.th} có đáy bé ${k.be} dài ${len(so.a, u)}, đáy lớn ${k.lon} dài ${len(so.b, u)} và diện tích hình thang ${k.th} là ${dt(so.S, u)}. ${k.keo} ${len(so.e, u)} thì được tam giác ${k.tg} (như hình vẽ). Tính diện tích tam giác ${k.tg}.`
    const lg = loiGiai({
      matChot: mcTH(k),
      buoc: [`Tìm chiều cao của hình thang: lấy diện tích nhân 2 rồi chia cho tổng hai đáy.`,
        `Chiều cao đó cũng là chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan}.`,
        `Tính diện tích tam giác ${k.tg}: đáy ${k.doan} nhân với chiều cao rồi chia cho 2.`],
      chuY: `Tìm chiều cao hình thang phải chia cho TỔNG hai đáy, không chia cho một đáy.`,
      dong: [`Chiều cao của hình thang ${k.th} là: ${kqD(`${fmt(so.S)}\\times 2:(${fmt(so.a)}+${fmt(so.b)})`, so.h, u)}`,
        `Chiều cao này cũng là chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan}.`,
        `Diện tích tam giác ${k.tg} là: ${kqS(`${fmt(so.e)}\\times ${fmt(so.h)}:2`, so.St, u)}`],
      dapSo: dt(so.St, u),
    })
    ds.push(mk(DANG.TH, 'th_S_tg', nd, dt(so.St, u), lg, hinhTH(k, so, { a: nhanD(so.a, u), b: nhanD(so.b, u), e: nhanD(so.e, u), S: nhanS(so.S, u) })))
  }

  // U4 — hai đáy, S hình thang, S tam giác → đoạn kéo dài (3)
  for (let i = 0; i < 3; i++) {
    const so = soTH({ tp: i === 2 }), k = khungTH(so, phiaLon(i)), u = u3()
    const nd = `Cho hình thang ${k.th} có đáy bé ${k.be} dài ${len(so.a, u)}, đáy lớn ${k.lon} dài ${len(so.b, u)} và diện tích hình thang ${k.th} là ${dt(so.S, u)}. Kéo dài đáy lớn ${k.lon} về phía ${k.phia === 'C' ? k.C : k.D} một đoạn ${k.doan} thì được tam giác ${k.tg}, diện tích tam giác ${k.tg} là ${dt(so.St, u)} (như hình vẽ). Tính độ dài đoạn ${k.doan}.`
    const lg = loiGiai({
      matChot: mcTH(k),
      buoc: [`Tìm chiều cao của hình thang: lấy diện tích nhân 2 rồi chia cho tổng hai đáy.`,
        `Chiều cao đó cũng là chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan}.`,
        `Tìm đáy ${k.doan}: lấy diện tích tam giác ${k.tg} nhân 2 rồi chia cho chiều cao.`],
      chuY: `Hai diện tích trong đề là của hai hình khác nhau: ${fmt(so.S)} của hình thang, ${fmt(so.St)} của tam giác.`,
      dong: [`Chiều cao của hình thang ${k.th} là: ${kqD(`${fmt(so.S)}\\times 2:(${fmt(so.a)}+${fmt(so.b)})`, so.h, u)}`,
        `Chiều cao này cũng là chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan}.`,
        `Độ dài đoạn ${k.doan} là: ${kqD(`${fmt(so.St)}\\times 2:${fmt(so.h)}`, so.e, u)}`],
      dapSo: `$${fmt(so.e)}\\,${u}$`,
    })
    ds.push(mk(DANG.TH, 'th_tim_doan', nd, `$${fmt(so.e)}\\,${u}$`, lg, hinhTH(k, so, { a: nhanD(so.a, u), b: nhanD(so.b, u), S: nhanS(so.S, u), St: nhanS(so.St, u) })))
  }

  // U5 — hai đáy, đoạn kéo dài, S tam giác → S hình thang MỚI sau khi mở rộng (3)
  for (let i = 0; i < 3; i++) {
    const so = soTH({ tp: i === 2 }), k = khungTH(so, phiaLon(i + 1)), u = u3()
    const dm = so.b + so.e
    const nd = `Cho hình thang ${k.th} có đáy bé ${k.be} dài ${len(so.a, u)}, đáy lớn ${k.lon} dài ${len(so.b, u)}. ${k.keo} ${len(so.e, u)} thì được hình thang mới ${k.moi}. Biết diện tích tam giác ${k.tg} là ${dt(so.St, u)} (như hình vẽ). Tính diện tích hình thang ${k.moi}.`
    const lg = loiGiai({
      matChot: `${mcTH(k)} Hình thang mới ${k.moi} cũng có chiều cao đó, đáy lớn là ${k.dayMoi}.`,
      buoc: [`Tìm chiều cao của tam giác ${k.tg}: lấy diện tích nhân 2 rồi chia cho đáy ${k.doan}.`,
        `Tính đáy lớn ${k.dayMoi} của hình thang mới: lấy ${k.lon} cộng với ${k.doan}.`,
        `Tính diện tích hình thang ${k.moi}: tổng hai đáy ${k.be} và ${k.dayMoi} nhân với chiều cao rồi chia cho 2.`],
      chuY: `Đề hỏi hình thang MỚI ${k.moi} nên đáy lớn phải là ${k.dayMoi} (${fmt(dm)} ${u}), không phải ${k.lon}.`,
      dong: [caoTuTG(k, so, u), `Chiều cao này cũng là chiều cao của hình thang ${k.moi}.`,
        `Độ dài đáy lớn ${k.dayMoi} của hình thang ${k.moi} là: ${kqD(`${fmt(so.b)}+${fmt(so.e)}`, dm, u)}`,
        `Diện tích hình thang ${k.moi} là: ${kqS(`(${fmt(so.a)}+${fmt(dm)})\\times ${fmt(so.h)}:2`, so.Sm, u)}`],
      dapSo: dt(so.Sm, u),
    })
    ds.push(mk(DANG.TH, 'th_S_moi', nd, dt(so.Sm, u), lg, hinhTH(k, so, { a: nhanD(so.a, u), b: nhanD(so.b, u), e: nhanD(so.e, u), St: nhanS(so.St, u) })))
  }

  // U6 — đáy lớn, S hình thang, đoạn kéo dài, S tam giác → đáy bé (2)
  for (let i = 0; i < 2; i++) {
    const so = soTH(), k = khungTH(so, phiaLon(i + 2)), u = u3(), tong = so.a + so.b
    const nd = `Cho hình thang ${k.th} có đáy lớn ${k.lon} dài ${len(so.b, u)} và diện tích hình thang ${k.th} là ${dt(so.S, u)}. ${k.keo} ${len(so.e, u)} thì được tam giác ${k.tg}, diện tích tam giác ${k.tg} là ${dt(so.St, u)} (như hình vẽ). Tính độ dài đáy bé ${k.be}.`
    const lg = loiGiai({
      matChot: mcTH(k),
      buoc: [`Tìm chiều cao của tam giác ${k.tg}: lấy diện tích nhân 2 rồi chia cho đáy ${k.doan}.`,
        `Chiều cao đó là chiều cao của hình thang; lấy diện tích hình thang nhân 2 rồi chia cho chiều cao được tổng hai đáy.`,
        `Lấy tổng hai đáy trừ đi đáy lớn ${k.lon}.`],
      chuY: `Đáy lớn ${k.lon} dài ${fmt(so.b)} ${u} chưa tính đoạn kéo dài ${k.doan}.`,
      dong: [caoTuTG(k, so, u), cungCao(k), `Tổng độ dài hai đáy của hình thang ${k.th} là: ${kqD(`${fmt(so.S)}\\times 2:${fmt(so.h)}`, tong, u)}`,
        `Độ dài đáy bé ${k.be} là: ${kqD(`${fmt(tong)}-${fmt(so.b)}`, so.a, u)}`],
      dapSo: `$${fmt(so.a)}\\,${u}$`,
    })
    ds.push(mk(DANG.TH, 'th_tim_day_be', nd, `$${fmt(so.a)}\\,${u}$`, lg, hinhTH(k, so, { b: nhanD(so.b, u), e: nhanD(so.e, u), S: nhanS(so.S, u), St: nhanS(so.St, u) })))
  }

  // U7 — lời văn: hai đáy, mở rộng đáy lớn thêm e, diện tích tăng thêm → diện tích ban đầu (3)
  const VAT = [{ vat: 'thửa ruộng', mo: 'Một thửa ruộng' }, { vat: 'mảnh vườn', mo: 'Một mảnh vườn' }, { vat: 'khu đất', mo: 'Một khu đất' }, { vat: 'ao cá', mo: 'Một ao cá' }]
  for (let i = 0; i < 3; i++) {
    const so = soTH({ tp: i === 2 }), u = 'm', v = VAT[i]
    const nd = `${v.mo} hình thang có đáy bé dài ${len(so.a, u)}, đáy lớn dài ${len(so.b, u)}. Người ta mở rộng ${v.vat} bằng cách kéo dài đáy lớn thêm ${len(so.e, u)} thì diện tích ${v.vat} tăng thêm ${dt(so.St, u)} (như hình vẽ). Tính diện tích ${v.vat} lúc đầu.`
    const lg = loiGiai({
      matChot: `Phần diện tích tăng thêm là một hình tam giác có đáy bằng đoạn kéo dài (${fmt(so.e)} m) và chiều cao bằng chiều cao của ${v.vat} hình thang.`,
      buoc: [`Tìm chiều cao của phần tăng thêm (hình tam giác): lấy diện tích tăng thêm nhân 2 rồi chia cho đoạn kéo dài.`,
        `Chiều cao đó cũng là chiều cao của ${v.vat} hình thang.`,
        `Tính diện tích ${v.vat} lúc đầu: tổng hai đáy nhân với chiều cao rồi chia cho 2.`],
      chuY: `Đề hỏi diện tích LÚC ĐẦU nên hai đáy là ${fmt(so.a)} m và ${fmt(so.b)} m, không cộng thêm đoạn kéo dài.`,
      dong: [`Phần diện tích tăng thêm là hình tam giác có đáy ${len(so.e, u)} và chiều cao bằng chiều cao của ${v.vat}.`,
        `Chiều cao của ${v.vat} là: ${kqD(`${fmt(so.St)}\\times 2:${fmt(so.e)}`, so.h, u)}`,
        `Diện tích ${v.vat} lúc đầu là: ${kqS(`(${fmt(so.a)}+${fmt(so.b)})\\times ${fmt(so.h)}:2`, so.S, u)}`],
      dapSo: dt(so.S, u),
    })
    ds.push(mk(DANG.TH, 'th_van_S', nd, dt(so.S, u), lg, hinhTH(null, so, { a: nhanD(so.a, u), b: nhanD(so.b, u), e: nhanD(so.e, u), St: nhanS(so.St, u) })))
  }

  // U8 — lời văn: diện tích, đáy bé, mở rộng đáy lớn thêm e, diện tích tăng thêm → đáy lớn (2)
  for (let i = 0; i < 2; i++) {
    const so = soTH(), u = 'm', v = VAT[i + 2], tong = so.a + so.b
    const nd = `${v.mo} hình thang có diện tích ${dt(so.S, u)}, đáy bé dài ${len(so.a, u)}. Nếu kéo dài đáy lớn thêm ${len(so.e, u)} thì diện tích ${v.vat} tăng thêm ${dt(so.St, u)} (như hình vẽ). Tính độ dài đáy lớn của ${v.vat} lúc đầu.`
    const lg = loiGiai({
      matChot: `Phần diện tích tăng thêm là một hình tam giác có đáy bằng đoạn kéo dài (${fmt(so.e)} m) và chiều cao bằng chiều cao của ${v.vat} hình thang.`,
      buoc: [`Tìm chiều cao của phần tăng thêm (hình tam giác): lấy diện tích tăng thêm nhân 2 rồi chia cho đoạn kéo dài.`,
        `Lấy diện tích ${v.vat} nhân 2 rồi chia cho chiều cao được tổng hai đáy.`,
        `Lấy tổng hai đáy trừ đi đáy bé.`],
      chuY: `Diện tích nhân 2 rồi chia cho chiều cao mới ra TỔNG hai đáy, còn phải trừ đáy bé.`,
      dong: [`Phần diện tích tăng thêm là hình tam giác có đáy ${len(so.e, u)} và chiều cao bằng chiều cao của ${v.vat}.`,
        `Chiều cao của ${v.vat} là: ${kqD(`${fmt(so.St)}\\times 2:${fmt(so.e)}`, so.h, u)}`,
        `Tổng độ dài hai đáy của ${v.vat} là: ${kqD(`${fmt(so.S)}\\times 2:${fmt(so.h)}`, tong, u)}`,
        `Độ dài đáy lớn của ${v.vat} lúc đầu là: ${kqD(`${fmt(tong)}-${fmt(so.a)}`, so.b, u)}`],
      dapSo: `$${fmt(so.b)}\\,${u}$`,
    })
    ds.push(mk(DANG.TH, 'th_van_day', nd, `$${fmt(so.b)}\\,${u}$`, lg, hinhTH(null, so, { a: nhanD(so.a, u), e: nhanD(so.e, u), S: nhanS(so.S, u), St: nhanS(so.St, u) })))
  }

  // U9 — hai đáy, đoạn kéo dài, S hình thang MỚI → S tam giác thêm (2)
  for (let i = 0; i < 2; i++) {
    const so = soTH(), k = khungTH(so, phiaLon(i)), u = u3(), dm = so.b + so.e
    const nd = `Cho hình thang ${k.th} có đáy bé ${k.be} dài ${len(so.a, u)}, đáy lớn ${k.lon} dài ${len(so.b, u)}. ${k.keo} ${len(so.e, u)} thì được hình thang mới ${k.moi}, diện tích hình thang ${k.moi} là ${dt(so.Sm, u)} (như hình vẽ). Tính diện tích tam giác ${k.tg}.`
    const lg = loiGiai({
      matChot: `Hình thang mới ${k.moi} có hai đáy ${k.be}, ${k.dayMoi} và có chiều cao bằng chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan}.`,
      buoc: [`Tính đáy lớn ${k.dayMoi} của hình thang mới: lấy ${k.lon} cộng với ${k.doan}.`,
        `Tìm chiều cao của hình thang ${k.moi}: lấy diện tích nhân 2 rồi chia cho tổng hai đáy ${k.be} và ${k.dayMoi}.`,
        `Tính diện tích tam giác ${k.tg}: đáy ${k.doan} nhân với chiều cao rồi chia cho 2.`],
      chuY: `Diện tích ${fmt(so.Sm)} là của hình thang MỚI nên tổng hai đáy phải tính với ${k.dayMoi}, không phải ${k.lon}.`,
      dong: [`Độ dài đáy lớn ${k.dayMoi} của hình thang ${k.moi} là: ${kqD(`${fmt(so.b)}+${fmt(so.e)}`, dm, u)}`,
        `Chiều cao của hình thang ${k.moi} là: ${kqD(`${fmt(so.Sm)}\\times 2:(${fmt(so.a)}+${fmt(dm)})`, so.h, u)}`,
        `Chiều cao này cũng là chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan}.`,
        `Diện tích tam giác ${k.tg} là: ${kqS(`${fmt(so.e)}\\times ${fmt(so.h)}:2`, so.St, u)}`],
      dapSo: dt(so.St, u),
    })
    ds.push(mk(DANG.TH, 'th_tu_moi', nd, dt(so.St, u), lg, hinhTH(k, so, { a: nhanD(so.a, u), b: nhanD(so.b, u), e: nhanD(so.e, u) })))
  }

  // U10 — kéo dài ĐÁY BÉ về phía B, tam giác BEC → S hình thang (2)
  for (let i = 0; i < 2; i++) {
    const so = soTH(), k = khungTH(so, 'B'), u = u3()
    const nd = `Cho hình thang ${k.th} có đáy bé ${k.be} dài ${len(so.a, u)}, đáy lớn ${k.lon} dài ${len(so.b, u)}. ${k.keo} ${len(so.e, u)} thì được tam giác ${k.tg}, diện tích tam giác ${k.tg} là ${dt(so.St, u)} (như hình vẽ). Tính diện tích hình thang ${k.th}.`
    const lg = loiGiai({
      matChot: mcTH(k),
      buoc: [`Tìm chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan}: lấy diện tích nhân 2 rồi chia cho ${k.doan}.`,
        `Chiều cao đó cũng là chiều cao của hình thang ${k.th}.`,
        `Tính diện tích hình thang: tổng hai đáy nhân với chiều cao rồi chia cho 2.`],
      chuY: `Lần này đoạn kéo dài nằm trên đáy bé; đáy của tam giác ${k.tg} vẫn là đoạn kéo dài ${k.doan}, chiều cao vẫn là chiều cao hình thang.`,
      dong: [caoTuTG(k, so, u), cungCao(k), `Diện tích hình thang ${k.th} là: ${kqS(`(${fmt(so.a)}+${fmt(so.b)})\\times ${fmt(so.h)}:2`, so.S, u)}`],
      dapSo: dt(so.S, u),
    })
    ds.push(mk(DANG.TH, 'th_keo_day_be', nd, dt(so.S, u), lg, hinhTH(k, so, { a: nhanD(so.a, u), b: nhanD(so.b, u), e: nhanD(so.e, u), St: nhanS(so.St, u) })))
  }

  // U12 — hai ý: a) chiều cao hình thang  b) diện tích hình thang (2)
  for (let i = 0; i < 2; i++) {
    const so = soTH(), k = khungTH(so, phiaLon(i + 2)), u = u3()
    const nd = `Cho hình thang ${k.th} có đáy bé ${k.be} dài ${len(so.a, u)}, đáy lớn ${k.lon} dài ${len(so.b, u)}. ${k.keo} ${len(so.e, u)} thì được tam giác ${k.tg}, diện tích tam giác ${k.tg} là ${dt(so.St, u)} (như hình vẽ).\na) Tính chiều cao của hình thang ${k.th}.\nb) Tính diện tích hình thang ${k.th}.`
    const da = `a) $${fmt(so.h)}\\,${u}$; b) ${dt(so.S, u)}`
    const lg = loiGiai({
      matChot: mcTH(k),
      buoc: [`Tìm chiều cao của tam giác ${k.tg} ứng với đáy ${k.doan}: lấy diện tích nhân 2 rồi chia cho ${k.doan}.`,
        `Chiều cao đó chính là chiều cao của hình thang ${k.th} (ý a).`,
        `Tính diện tích hình thang: tổng hai đáy nhân với chiều cao rồi chia cho 2 (ý b).`],
      chuY: `Quên nhân diện tích tam giác với 2 trước khi chia thì chiều cao chỉ còn một nửa.`,
      dong: [`a) ${caoTuTG(k, so, u)}`, `Chiều cao này cũng là chiều cao của hình thang ${k.th}. Vậy chiều cao của hình thang ${k.th} là ${len(so.h, u)}.`,
        `b) Diện tích hình thang ${k.th} là: ${kqS(`(${fmt(so.a)}+${fmt(so.b)})\\times ${fmt(so.h)}:2`, so.S, u)}`],
      dapSo: da,
    })
    ds.push(mk(DANG.TH, 'th_hai_y', nd, da, lg, hinhTH(k, so, { a: nhanD(so.a, u), b: nhanD(so.b, u), e: nhanD(so.e, u), St: nhanS(so.St, u) })))
  }
  return ds
}

// ============================================================================
const tg = sinhTG(), th = sinhTH()
const lo = [...tg, ...th].map((c, i) => ({ id: `${c.dang === DANG.TG ? 'TG' : 'TH'}${String(c.dang === DANG.TG ? i + 1 : i + 1 - tg.length).padStart(2, '0')}`, ...c }))
const trung = new Set(lo.map((c) => c.noi_dung)).size
if (tg.length !== 30 || th.length !== 30) throw new Error(`sai số câu: tam giác ${tg.length}, hình thang ${th.length}`)
if (trung !== lo.length) throw new Error('có đề trùng nhau')
const ra = process.argv[process.argv.indexOf('--ra') + 1]
if (process.argv.includes('--ra') && ra) { mkdirSync(dirname(ra), { recursive: true }); writeFileSync(ra, JSON.stringify(lo, null, 1)); console.log(`✔ ${lo.length} câu → ${ra}`) }
const dem = {}; for (const c of lo) dem[`${c.dang} ${c.mau}`] = (dem[`${c.dang} ${c.mau}`] || 0) + 1
console.table(dem)
