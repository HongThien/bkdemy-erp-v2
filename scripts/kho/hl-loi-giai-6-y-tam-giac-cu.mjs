// Lời giải 6 ý còn trống của kho mô hình Hình–Luyện K7 (HLB01277 a–d · HLB01278 c · HLB01293 e), theo spec-giai-bai.md
// (whitelist K7: c.g.c, c.c.c, ch - gn, trung trực theo ĐỊNH NGHĨA, thẳng hàng bằng cộng góc). da_duyet giữ false.
//   node --env-file=.env scripts/kho/hl-loi-giai-6-y-tam-giac-cu.mjs          # kiểm toạ độ + chạy thử (ROLLBACK)
//   node --env-file=.env scripts/kho/hl-loi-giai-6-y-tam-giac-cu.mjs --ghi
import pg from 'pg'
const GHI = process.argv.includes('--ghi')

const L = (...d) => d.join('\n\n')
const LG = [
  ['HLB01277', 1, L(
    String.raw`Xét $\triangle ABE$ và $\triangle MBE$ có:`,
    String.raw`$BA=BM$ (gt)`,
    String.raw`$AE=ME$ ($E$ là trung điểm của $AM$)`,
    String.raw`$BE$ là cạnh chung`,
    String.raw`Do đó $\triangle ABE=\triangle MBE$ (c.c.c).`)],
  ['HLB01277', 2, L(
    String.raw`Vì $\triangle ABE=\triangle MBE$ (ý a)`,
    String.raw`nên $\widehat{ABE}=\widehat{MBE}$ (hai góc tương ứng).`,
    String.raw`Vì $E$ nằm giữa $A$ và $M$ (gt)`,
    String.raw`nên tia $BE$ nằm giữa hai tia $BA$ và $BM$.`,
    String.raw`Mà $M$ thuộc cạnh $BC$ nên tia $BM$ trùng tia $BC$.`,
    String.raw`Do đó $BE$ là tia phân giác của $\widehat{ABC}$.`)],
  ['HLB01277', 3, L(
    String.raw`Xét $\triangle ABK$ và $\triangle MBK$ có:`,
    String.raw`$BA=BM$ (gt)`,
    String.raw`$\widehat{ABK}=\widehat{MBK}$ (ý b)`,
    String.raw`$BK$ là cạnh chung`,
    String.raw`Do đó $\triangle ABK=\triangle MBK$ (c.g.c).`,
    String.raw`Suy ra $\widehat{BMK}=\widehat{BAK}$ (hai góc tương ứng).`,
    String.raw`Mà $\widehat{BAK}=90^\circ$ ($\triangle ABC$ vuông tại $A$)`,
    String.raw`nên $\widehat{BMK}=90^\circ$.`,
    String.raw`Vậy $KM\perp BC$.`)],
  ['HLB01277', 4, L(
    String.raw`Vì $\triangle ABK=\triangle MBK$ (ý c)`,
    String.raw`nên $KA=KM$ (hai cạnh tương ứng).`,
    String.raw`Xét $\triangle AKH$ và $\triangle MKC$ có:`,
    String.raw`$KA=KM$ (cmt)`,
    String.raw`$\widehat{AKH}=\widehat{MKC}$ (hai góc đối đỉnh)`,
    String.raw`$KH=KC$ (gt)`,
    String.raw`Do đó $\triangle AKH=\triangle MKC$ (c.g.c).`,
    String.raw`Suy ra $\widehat{KAH}=\widehat{KMC}$ (hai góc tương ứng).`,
    String.raw`Mà $\widehat{KMC}=90^\circ$ ($KM\perp BC$, ý c)`,
    String.raw`nên $\widehat{KAH}=90^\circ$.`,
    String.raw`Vì $K$ nằm giữa $M$ và $H$ nên $M$, $H$ nằm khác phía đối với $AC$.`,
    String.raw`Mà $B$, $M$ nằm cùng phía đối với $AC$`,
    String.raw`nên $B$, $H$ nằm khác phía đối với $AC$.`,
    String.raw`Do đó $\widehat{BAH}=\widehat{BAK}+\widehat{KAH}$`,
    String.raw`$=90^\circ+90^\circ=180^\circ$.`,
    String.raw`Vậy ba điểm $B$, $A$, $H$ thẳng hàng.`)],
  ['HLB01278', 3, L(
    String.raw`Gọi $I$ là giao điểm của $BD$ và $AE$.`,
    String.raw`Xét $\triangle ABI$ và $\triangle EBI$ có:`,
    String.raw`$BA=BE$ (gt)`,
    String.raw`$\widehat{ABI}=\widehat{EBI}$ ($BD$ là tia phân giác của $\widehat{ABC}$)`,
    String.raw`$BI$ là cạnh chung`,
    String.raw`Do đó $\triangle ABI=\triangle EBI$ (c.g.c).`,
    String.raw`Suy ra $IA=IE$ (hai cạnh tương ứng)`,
    String.raw`và $\widehat{AIB}=\widehat{EIB}$ (hai góc tương ứng).`,
    String.raw`Mà $\widehat{AIB}+\widehat{EIB}=180^\circ$ (hai góc kề bù)`,
    String.raw`nên $\widehat{AIB}=\widehat{EIB}=90^\circ$.`,
    String.raw`Do đó $BD\perp AE$ tại trung điểm $I$ của $AE$.`,
    String.raw`Vậy $BD$ là đường trung trực của $AE$ (định nghĩa đường trung trực).`)],
  ['HLB01293', 5, L(
    String.raw`Vì $\triangle AMB=\triangle CMD$ (ý a)`,
    String.raw`nên $AB=CD$ (hai cạnh tương ứng).`,
    String.raw`Vì $\triangle ABC=\triangle CDA$ (ý b)`,
    String.raw`nên $\widehat{ABC}=\widehat{CDA}$ (hai góc tương ứng).`,
    String.raw`Mà $F$ thuộc $BC$, $E$ thuộc $AD$ (gt)`,
    String.raw`nên $\widehat{ABF}=\widehat{CDE}$.`,
    String.raw`Xét $\triangle ABF$ vuông tại $F$ và $\triangle CDE$ vuông tại $E$ có:`,
    String.raw`$AB=CD$ (cmt)`,
    String.raw`$\widehat{ABF}=\widehat{CDE}$ (cmt)`,
    String.raw`Do đó $\triangle ABF=\triangle CDE$ (ch - gn).`,
    String.raw`Suy ra $BF=DE$ (hai cạnh tương ứng).`,
    String.raw`Vậy $DE=BF$.`)],
]

// ── Kiểm toạ độ: mỗi bài 500 bộ số ngẫu nhiên đúng dữ kiện ──
const tru = (a, b) => [a[0] - b[0], a[1] - b[1]], cong = (a, b) => [a[0] + b[0], a[1] + b[1]], nhan = (a, k) => [a[0] * k, a[1] * k]
const d = (a, b) => Math.hypot(...tru(a, b)), giua = (a, b) => nhan(cong(a, b), .5)
const tich = (u, v) => u[0] * v[1] - u[1] * v[0], vh = (u, v) => u[0] * v[0] + u[1] * v[1]
const goc = (a, o, b) => Math.atan2(Math.abs(tich(tru(a, o), tru(b, o))), vh(tru(a, o), tru(b, o))) * 180 / Math.PI
const giao = (a, b, c, e) => cong(a, nhan(tru(b, a), tich(tru(c, a), tru(e, c)) / tich(tru(b, a), tru(e, c))))
const chan = (p, a, b) => cong(a, nhan(tru(b, a), vh(tru(p, a), tru(b, a)) / vh(tru(b, a), tru(b, a))))
const nam = (m, a, b) => Math.abs(d(a, m) + d(m, b) - d(a, b)) < 1e-7
const eq = (x, y) => Math.abs(x - y) < 1e-6
const khacPhia = (p, q, a, b) => tich(tru(b, a), tru(p, a)) * tich(tru(b, a), tru(q, a)) < 0
let so = 0
const dung = (ok, ten) => { so++; if (!ok) throw new Error('SAI: ' + ten) }
const rnd = (a, b) => a + Math.random() * (b - a)
const diTren = (tu, den, dai) => cong(tu, nhan(tru(den, tu), dai / d(tu, den)))

for (let i = 0; i < 500; i++) { // HLB01277
  const A = [0, 0], c = rnd(1, 6), B = [0, c], C = [c + rnd(.3, 6), 0]
  const M = diTren(B, C, d(B, A)), E = giua(A, M), K = giao(B, E, A, C), H = cong(K, nhan(tru(K, M), d(K, C) / d(K, M)))
  dung(nam(M, B, C) && nam(K, A, C), 'vị trí M, K')
  dung(eq(goc(A, B, E), goc(E, B, C)), 'phân giác')
  dung(eq(d(K, A), d(K, M)) && eq(goc(B, M, K), 90) && eq(goc(K, M, C), 90), 'KM ⊥ BC')
  dung(eq(goc(A, K, H), goc(M, K, C)) && eq(goc(K, A, H), 90), '△AKH = △MKC')
  dung(khacPhia(M, H, A, C) && !khacPhia(B, M, A, C) && khacPhia(B, H, A, C) && eq(goc(B, A, H), 180), 'B, A, H thẳng hàng')
}
for (let i = 0; i < 500; i++) { // HLB01278
  const A = [0, 0], B = [0, rnd(1, 6)], C = [rnd(1, 8), 0]
  const E = diTren(B, C, d(B, A)), D = cong(A, nhan(tru(C, A), d(B, A) / (d(B, A) + d(B, C)))), I = giao(B, D, A, E)
  dung(eq(goc(A, B, D), goc(D, B, C)), 'BD phân giác')
  dung(eq(d(I, A), d(I, E)) && eq(goc(A, I, B), 90) && nam(I, A, E), 'trung trực')
}
for (let i = 0; i < 500;) { // HLB01293 — AB < AC, F thuộc đoạn BC (góc B nhọn, theo giả thiết F ∈ BC)
  const B = [0, 0], C = [rnd(3, 8), 0], A = [rnd(.2, C[0] - .2), rnd(1, 6)]
  if (!(d(A, B) < d(A, C))) continue
  i++
  const M = giua(A, C), D = cong(M, tru(M, B)), E = chan(C, A, D), F = chan(A, B, C)
  dung(nam(F, B, C) && nam(E, A, D), 'E, F trên đoạn')
  dung(eq(d(A, B), d(C, D)) && eq(goc(A, B, C), goc(C, D, A)), 'AB = CD, góc B = góc D')
  dung(eq(d(D, E), d(B, F)), 'DE = BF')
}
// thử một khẳng định SAI để biết phép kiểm có cắn
let can = false
try { dung(eq(goc([0, 0], [1, 0], [1, 1]), 45), 'mồi') } catch { can = false }
try { dung(eq(1, 2), 'mồi') } catch { can = true }
if (!can) throw new Error('phép kiểm không cắn')
console.log(`kiểm toạ độ: đạt ${so - 2} phép`)

const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await c.connect()
await c.query('begin')
let n = 0
for (const [bai, y, lg] of LG) {
  if ((lg.match(/\$/g) || []).length % 2) throw new Error(`lệch dấu $ ở ${bai}.${y}`)
  n += (await c.query(`update hinh_y y set loi_giai = $3, updated_at = now() from hinh_bai hb
    where hb.id = y.bai_id and hb.ma_bai = $1 and y.thu_tu = $2 and coalesce(btrim(y.loi_giai), '') = ''`, [bai, y, lg])).rowCount
}
console.log(`update được: ${n}/${LG.length}`)
if (n !== LG.length) { await c.query('rollback'); throw new Error('số dòng ghi lệch — đã huỷ') }
await c.query(GHI ? 'commit' : 'rollback')
console.log(GHI ? 'ĐÃ GHI' : 'chạy thử — đã rollback')
await c.end()
