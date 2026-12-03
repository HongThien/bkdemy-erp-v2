// Viết lại 15 lời giải lỗi (chép từ bản đồ cũ) của kho mô hình Hình–Luyện K7: sai giả thiết · dùng kiến thức lớp 8 (hình bình
// hành, Ta-lét) · chiều đảo trung trực · "trung tuyến tam giác cân là phân giác". Theo spec-giai-bai.md (whitelist K7).
//   node --env-file=.env scripts/kho/hl-viet-lai-15-y-tam-giac-cu.mjs          # kiểm toạ độ + chạy thử (ROLLBACK)
//   node --env-file=.env scripts/kho/hl-viet-lai-15-y-tam-giac-cu.mjs --ghi    # lưu bản cũ ra .json rồi ghi đè
import pg from 'pg'
import { writeFileSync, existsSync } from 'node:fs'
const GHI = process.argv.includes('--ghi')
const R = String.raw
const L = (...d) => d.join('\n\n')

const trungTruc = (K) => [
  R`Gọi $I$ là giao điểm của $B${K}$ và $AE$.`,
  R`Xét $\triangle ABI$ và $\triangle EBI$ có:`,
  R`$BA=BE$ (gt)`,
  R`$\widehat{ABI}=\widehat{EBI}$ ($B${K}$ là tia phân giác của $\widehat{ABC}$)`,
  R`$BI$ là cạnh chung`,
  R`Do đó $\triangle ABI=\triangle EBI$ (c.g.c).`,
  R`Suy ra $IA=IE$ (hai cạnh tương ứng)`,
  R`và $\widehat{AIB}=\widehat{EIB}$ (hai góc tương ứng).`,
  R`Mà $\widehat{AIB}+\widehat{EIB}=180^\circ$ (hai góc kề bù)`,
  R`nên $\widehat{AIB}=\widehat{EIB}=90^\circ$.`]

const LG = [
  ['HLB01275', 3, L(...trungTruc('K'),
    R`Do đó $BK\perp AE$ tại trung điểm $I$ của $AE$.`,
    R`Vậy $BK$ là đường trung trực của $AE$ (định nghĩa đường trung trực).`)],
  ['HLB01276', 3, L(...trungTruc('D'),
    R`Vậy $BD\perp AE$.`)],
  ['HLB01281', 2, L(
    R`Xét $\triangle ABO$ và $\triangle AKO$ có:`,
    R`$AB=AK$ (gt)`,
    R`$\widehat{BAO}=\widehat{KAO}$ ($AI$ là tia phân giác của $\widehat{BAC}$)`,
    R`$AO$ là cạnh chung`,
    R`Do đó $\triangle ABO=\triangle AKO$ (c.g.c).`,
    R`Suy ra $\widehat{AOB}=\widehat{AOK}$ (hai góc tương ứng).`,
    R`Mà $\widehat{AOB}+\widehat{AOK}=180^\circ$ (hai góc kề bù)`,
    R`nên $\widehat{AOB}=\widehat{AOK}=90^\circ$.`,
    R`Vậy $AI\perp BK$ tại $O$.`)],
  ['HLB01279', 3, L(
    R`Vì $\triangle ABD=\triangle EBD$ (ý a) nên $AB=EB$.`,
    R`Vì $\triangle ADQ=\triangle EDC$ (ý b) nên $AQ=EC$.`,
    R`Mà $A$ nằm giữa $B$, $Q$ và $E$ nằm giữa $B$, $C$ (theo hình)`,
    R`nên $BQ=BA+AQ=BE+EC=BC$.`,
    R`Xét $\triangle BMQ$ và $\triangle BMC$ có:`,
    R`$BQ=BC$ (cmt)`,
    R`$MQ=MC$ ($M$ là trung điểm của $QC$)`,
    R`$BM$ là cạnh chung`,
    R`Do đó $\triangle BMQ=\triangle BMC$ (c.c.c).`,
    R`Suy ra $\widehat{QBM}=\widehat{CBM}$ (hai góc tương ứng).`,
    R`Mà $M$ nằm giữa $Q$ và $C$`,
    R`nên $BM$ là tia phân giác của $\widehat{ABC}$.`,
    R`Lại có $BD$ là tia phân giác của $\widehat{ABC}$ (gt)`,
    R`nên hai tia $BD$, $BM$ trùng nhau.`,
    R`Vậy ba điểm $B$, $D$, $M$ thẳng hàng.`)],
  ['HLB01280', 3, L(
    R`Vì $\triangle AEF=\triangle CEB$ (ý b)`,
    R`nên $AF=CB$ (hai cạnh tương ứng).`,
    R`Mà $A$ nằm giữa $M$, $F$ (theo hình) và $C$ nằm giữa $M$, $B$`,
    R`nên $MF=MA+AF=MC+CB=MB$.`,
    R`Xét $\triangle MHF$ và $\triangle MHB$ có:`,
    R`$MF=MB$ (cmt)`,
    R`$HF=HB$ ($H$ là trung điểm của $FB$)`,
    R`$MH$ là cạnh chung`,
    R`Do đó $\triangle MHF=\triangle MHB$ (c.c.c).`,
    R`Suy ra $\widehat{FMH}=\widehat{BMH}$ (hai góc tương ứng).`,
    R`Mà $H$ nằm giữa $F$ và $B$`,
    R`nên $MH$ là tia phân giác của $\widehat{AMB}$.`,
    R`Lại có $ME$ là tia phân giác của $\widehat{AMB}$ (gt)`,
    R`nên hai tia $ME$, $MH$ trùng nhau.`,
    R`Vậy ba điểm $M$, $E$, $H$ thẳng hàng.`)],
  ['HLB01282', 4, L(
    R`Vì $AD\parallel Cx$ (ý c) nên $AD\parallel CK$.`,
    R`Vì $Ay\parallel BC$ (gt) nên $AK\parallel DC$.`,
    R`Xét $\triangle ADC$ và $\triangle CKA$ có:`,
    R`$\widehat{DAC}=\widehat{KCA}$ (hai góc so le trong, $AD\parallel CK$)`,
    R`$AC$ là cạnh chung`,
    R`$\widehat{DCA}=\widehat{KAC}$ (hai góc so le trong, $AK\parallel DC$)`,
    R`Do đó $\triangle ADC=\triangle CKA$ (g.c.g).`,
    R`Suy ra $AD=CK$ (hai cạnh tương ứng).`,
    R`Xét $\triangle AID$ và $\triangle CIK$ có:`,
    R`$IA=IC$ ($I$ là trung điểm của $AC$)`,
    R`$\widehat{IAD}=\widehat{ICK}$ (cmt)`,
    R`$AD=CK$ (cmt)`,
    R`Do đó $\triangle AID=\triangle CIK$ (c.g.c).`,
    R`Suy ra $ID=IK$ và $\widehat{AID}=\widehat{CIK}$.`,
    R`Ta có $\widehat{AID}+\widehat{DIC}=180^\circ$ (hai góc kề bù)`,
    R`nên $\widehat{CIK}+\widehat{DIC}=180^\circ$.`,
    R`Mà $D$, $K$ nằm khác phía đối với $AC$`,
    R`nên ba điểm $D$, $I$, $K$ thẳng hàng.`,
    R`Lại có $ID=IK$ (cmt).`,
    R`Vậy $I$ là trung điểm của $DK$.`)],
  ['HLB01283', 2, L(
    R`Xét $\triangle ADM$ và $\triangle CDB$ có:`,
    R`$DA=DC$ ($D$ là trung điểm của $AC$)`,
    R`$\widehat{ADM}=\widehat{CDB}$ (hai góc đối đỉnh)`,
    R`$DM=DB$ (gt)`,
    R`Do đó $\triangle ADM=\triangle CDB$ (c.g.c).`,
    R`Suy ra $AM=CB$ và $\widehat{MAD}=\widehat{BCD}$.`,
    R`Mà hai góc này ở vị trí so le trong`,
    R`nên $AM\parallel BC$.`,
    R`Xét $\triangle AEN$ và $\triangle BEC$ có:`,
    R`$EA=EB$ ($E$ là trung điểm của $AB$)`,
    R`$\widehat{AEN}=\widehat{BEC}$ (hai góc đối đỉnh)`,
    R`$EN=EC$ (gt)`,
    R`Do đó $\triangle AEN=\triangle BEC$ (c.g.c).`,
    R`Suy ra $AN=BC$ và $\widehat{NAE}=\widehat{CBE}$.`,
    R`Mà hai góc này ở vị trí so le trong`,
    R`nên $AN\parallel BC$.`,
    R`Qua $A$ có $AM\parallel BC$ và $AN\parallel BC$`,
    R`nên ba điểm $M$, $A$, $N$ thẳng hàng (tiên đề Euclid).`,
    R`Mặt khác $M$, $C$ nằm cùng phía đối với $AB$,`,
    R`còn $N$, $C$ nằm khác phía đối với $AB$`,
    R`nên $A$ nằm giữa $M$ và $N$.`,
    R`Lại có $AM=AN$ (cùng bằng $BC$).`,
    R`Vậy $A$ là trung điểm của $MN$.`)],
  ['HLB01291', 2, L(
    R`Vì $BE=BN$ (gt) và $NB=AC$ (ý a)`,
    R`nên $BE=AC$.`,
    R`Vì $NB\parallel AC$ (ý a) và $E$, $B$, $N$ thẳng hàng`,
    R`nên $BE\parallel AC$.`,
    R`Xét $\triangle ACB$ và $\triangle EBC$ có:`,
    R`$AC=EB$ (cmt)`,
    R`$\widehat{ACB}=\widehat{EBC}$ (hai góc so le trong, $AC\parallel BE$)`,
    R`$BC$ là cạnh chung`,
    R`Do đó $\triangle ACB=\triangle EBC$ (c.g.c).`,
    R`Suy ra $AB=EC$ (hai cạnh tương ứng).`)],
  ['HLB01291', 3, L(
    R`Xét $\triangle ACF$ và $\triangle EBF$ có:`,
    R`$AC=EB$ (ý b)`,
    R`$\widehat{ACF}=\widehat{EBF}$ (hai góc so le trong, $AC\parallel BE$)`,
    R`$CF=BF$ ($F$ là trung điểm của $BC$)`,
    R`Do đó $\triangle ACF=\triangle EBF$ (c.g.c).`,
    R`Suy ra $\widehat{AFC}=\widehat{EFB}$ (hai góc tương ứng).`,
    R`Ta có $\widehat{AFC}+\widehat{AFB}=180^\circ$ (hai góc kề bù)`,
    R`nên $\widehat{EFB}+\widehat{AFB}=180^\circ$.`,
    R`Mà $A$, $E$ nằm khác phía đối với $BC$`,
    R`nên ba điểm $A$, $E$, $F$ thẳng hàng.`)],
  ['HLB01292', 2, L(
    R`Vì $\triangle AMB=\triangle EMC$ (ý a)`,
    R`nên $\widehat{MAB}=\widehat{MEC}$ (hai góc tương ứng).`,
    R`Mà hai góc này ở vị trí so le trong`,
    R`nên $AB\parallel CE$.`,
    R`Lại có $AB\perp AC$ ($\triangle ABC$ vuông tại $A$)`,
    R`nên $AC\perp CE$ (quan hệ giữa vuông góc và song song).`)],
  ['HLB01292', 3, L(
    R`Vì $\triangle AMB=\triangle EMC$ (ý a)`,
    R`nên $AB=CE$ (hai cạnh tương ứng).`,
    R`Xét $\triangle ABC$ vuông tại $A$ và $\triangle CEA$ vuông tại $C$ (ý b) có:`,
    R`$AB=CE$ (cmt)`,
    R`$AC$ là cạnh chung`,
    R`Do đó $\triangle ABC=\triangle CEA$ (cgv - cgv).`,
    R`Suy ra $BC=EA$ (hai cạnh tương ứng).`,
    R`Mà $EA=2AM$ ($ME=MA$)`,
    R`nên $BC=2AM$.`)],
  ['HLB01285', 5, L(
    R`Vì $\triangle ABM=\triangle ACM$ (ý a)`,
    R`nên $\widehat{BAM}=\widehat{CAM}$ (hai góc tương ứng).`,
    R`Vì $AM\parallel CD$ (gt) nên:`,
    R`$\widehat{BAM}=\widehat{ADC}$ (hai góc đồng vị)`,
    R`$\widehat{CAM}=\widehat{ACD}$ (hai góc so le trong)`,
    R`Suy ra $\widehat{ADC}=\widehat{ACD}$.`,
    R`Do đó $\triangle ACD$ cân tại $A$ (dấu hiệu nhận biết tam giác cân).`,
    R`Suy ra $AD=AC$.`,
    R`Mà $AB=AC$ (gt) nên $AD=AB$.`,
    R`Lại có $A$ nằm giữa $B$ và $D$ (theo hình).`,
    R`Vậy $A$ là trung điểm của $BD$.`)],
  ['HLB01293', 2, L(
    R`Vì $\triangle AMB=\triangle CMD$ (ý a) nên:`,
    R`$AB=CD$ (hai cạnh tương ứng)`,
    R`$\widehat{BAM}=\widehat{DCM}$ (hai góc tương ứng)`,
    R`Xét $\triangle ABC$ và $\triangle CDA$ có:`,
    R`$AB=CD$ (cmt)`,
    R`$\widehat{BAC}=\widehat{DCA}$ (cmt)`,
    R`$AC$ là cạnh chung`,
    R`Do đó $\triangle ABC=\triangle CDA$ (c.g.c).`)],
  ['HLB01293', 3, L(
    R`Vì $\triangle ABC=\triangle CDA$ (ý b) nên:`,
    R`$CB=AD$ (hai cạnh tương ứng)`,
    R`$\widehat{ACB}=\widehat{CAD}$ (hai góc tương ứng)`,
    R`Mà hai góc này ở vị trí so le trong`,
    R`nên $AD\parallel CB$.`,
    R`Vậy $AD=CB$ và $AD\parallel CB$.`)],
  ['HLB01293', 4, L(
    R`Xét $\triangle ANK$ và $\triangle BNC$ có:`,
    R`$NA=NB$ ($N$ là trung điểm của $AB$)`,
    R`$\widehat{ANK}=\widehat{BNC}$ (hai góc đối đỉnh)`,
    R`$NK=NC$ (gt)`,
    R`Do đó $\triangle ANK=\triangle BNC$ (c.g.c).`,
    R`Suy ra $\widehat{NAK}=\widehat{NBC}$ (hai góc tương ứng).`,
    R`Mà hai góc này ở vị trí so le trong`,
    R`nên $AK\parallel BC$.`,
    R`Lại có $AD\parallel BC$ (ý c).`,
    R`Do đó ba điểm $D$, $A$, $K$ thẳng hàng (tiên đề Euclid).`)],
]

// ── Kiểm toạ độ: mỗi bài 500 bộ số ngẫu nhiên đúng dữ kiện ──
const tru = (a, b) => [a[0] - b[0], a[1] - b[1]], cong = (a, b) => [a[0] + b[0], a[1] + b[1]], nhan = (a, k) => [a[0] * k, a[1] * k]
const d = (a, b) => Math.hypot(...tru(a, b)), mid = (a, b) => nhan(cong(a, b), .5), dx = (p, o) => cong(o, tru(o, p))
const tich = (u, v) => u[0] * v[1] - u[1] * v[0], vh = (u, v) => u[0] * v[0] + u[1] * v[1]
const goc = (a, o, b) => Math.atan2(Math.abs(tich(tru(a, o), tru(b, o))), vh(tru(a, o), tru(b, o))) * 180 / Math.PI
const giao = (a, b, c, e) => cong(a, nhan(tru(b, a), tich(tru(c, a), tru(e, c)) / tich(tru(b, a), tru(e, c))))
const chan = (p, a, b) => cong(a, nhan(tru(b, a), vh(tru(p, a), tru(b, a)) / vh(tru(b, a), tru(b, a))))
const nam = (m, a, b) => Math.abs(d(a, m) + d(m, b) - d(a, b)) < 1e-6
const eq = (x, y) => Math.abs(x - y) < 1e-5
const thang = (a, b, c) => Math.abs(tich(tru(b, a), tru(c, a))) < 1e-6 * (1 + d(a, b) * d(a, c))
const ss = (a, b, c, e) => Math.abs(tich(tru(b, a), tru(e, c))) < 1e-6 * (1 + d(a, b) * d(c, e))
const khac = (p, q, a, b) => tich(tru(b, a), tru(p, a)) * tich(tru(b, a), tru(q, a)) < 0
let so = 0
const dung = (ok, ten) => { so++; if (!ok) throw new Error('SAI: ' + ten) }
const rnd = (a, b) => a + Math.random() * (b - a)
const tren = (tu, den, dai) => cong(tu, nhan(tru(den, tu), dai / d(tu, den)))
const phanGiac = (a, o, b) => giao(o, cong(o, cong(tren([0, 0], tru(a, o), 1), tren([0, 0], tru(b, o), 1))), a, b) // chân phân giác trên ab
const lap = (f, n = 500) => { for (let i = 0; i < n;) if (f() !== false) i++ }
const tamGiac = () => { const B = [0, 0], C = [rnd(4, 8), 0], A = [rnd(.5, C[0] - .5), rnd(1.5, 6)]; return [A, B, C] }
const tgCan = () => { const w = rnd(1, 4); return [[0, rnd(1.5, 6)], [-w, 0], [w, 0]] }
const tgVuong = () => [[0, 0], [0, rnd(1, 6)], [rnd(1, 8), 0]]

lap(() => { // 1275.3 · 1276.3
  const [A, B, C] = tgVuong(), E = tren(B, C, d(A, B)), K = phanGiac(A, B, C), I = giao(B, K, A, E)
  dung(nam(I, A, E) && eq(d(I, A), d(I, E)) && eq(goc(A, I, B), 90), 'trung trực')
})
lap(() => { // 1281.2
  const [A, B, C] = tamGiac(); if (!(d(A, B) < d(A, C))) return false
  const I = phanGiac(B, A, C), K = tren(A, C, d(A, B)), O = giao(A, I, B, K)
  dung(nam(O, B, K) && eq(goc(A, O, B), 90), 'AI ⊥ BK')
})
lap(() => { // 1279.3
  const [A, B, C] = tgVuong(), D = phanGiac(A, B, C), E = chan(D, B, C), Q = giao(B, A, E, D), M = mid(Q, C)
  dung(nam(A, B, Q) && nam(E, B, C) && eq(d(A, Q), d(E, C)) && eq(d(B, Q), d(B, C)) && thang(B, D, M), 'B D M')
})
lap(() => { // 1280.3
  const M = [0, 0], a = rnd(2, 5), b = a + rnd(.3, 3), t = rnd(.5, 1.4), A = [a * Math.cos(t), a * Math.sin(t)], B = [b, 0]
  if (!(goc(M, A, B) < 90 && goc(M, B, A) < 90)) return false
  const C = tren(M, B, a), E = phanGiac(A, M, B), F = giao(M, A, C, E), H = mid(F, B)
  dung(nam(A, M, F) && nam(C, M, B) && eq(d(A, F), d(C, B)) && eq(d(M, F), d(M, B)) && thang(M, E, H), 'M E H')
})
lap(() => { // 1282.4
  const [A, B, C] = tgCan(), D = mid(B, C), K = [C[0], A[1]], I = mid(A, C)
  dung(ss(A, D, C, K) && ss(A, K, D, C) && eq(d(A, D), d(C, K)) && eq(goc(D, A, C), goc(K, C, A)) && khac(D, K, A, C) && eq(d(I, D), d(I, K)) && thang(D, I, K), 'I trung điểm DK')
})
lap(() => { // 1283.2
  const [A, B, C] = tgCan(), D = mid(A, C), E = mid(A, B), M = dx(B, D), N = dx(C, E)
  dung(ss(A, M, B, C) && ss(A, N, B, C) && eq(d(A, M), d(B, C)) && !khac(M, C, A, B) && khac(N, C, A, B) && nam(A, M, N) && eq(d(A, M), d(A, N)), 'A trung điểm MN')
})
lap(() => { // 1291.2,3
  const [A, B, C] = tamGiac(), M = mid(A, B), N = dx(C, M), E = dx(N, B), F = mid(B, C)
  dung(eq(d(B, E), d(A, C)) && ss(B, E, A, C) && khac(A, E, B, C) && eq(goc(A, C, B), goc(E, B, C)) && eq(d(A, B), d(E, C)), 'AB = EC')
  dung(eq(goc(A, F, C), goc(E, F, B)) && thang(A, E, F), 'A E F')
})
lap(() => { // 1292.2,3
  const [A, B, C] = tgVuong(), M = mid(B, C), E = dx(A, M)
  dung(ss(A, B, C, E) && eq(goc(A, C, E), 90) && eq(d(A, B), d(C, E)) && eq(d(B, C), d(E, A)) && eq(d(B, C), 2 * d(A, M)), 'BC = 2AM')
})
lap(() => { // 1285.5
  const [A, B, C] = tgCan(), M = mid(B, C), D = giao(B, A, C, cong(C, tru(M, A)))
  dung(nam(A, B, D) && eq(goc(B, A, M), goc(A, D, C)) && eq(goc(C, A, M), goc(A, C, D)) && eq(d(A, D), d(A, B)), 'A trung điểm BD')
})
lap(() => { // 1293.2,3,4
  const [A, B, C] = tamGiac(); if (!(d(A, B) < d(A, C))) return false
  const M = mid(A, C), D = dx(B, M), N = mid(A, B), K = dx(C, N)
  dung(eq(d(A, B), d(C, D)) && eq(goc(B, A, C), goc(D, C, A)) && eq(d(B, C), d(D, A)), '△ABC = △CDA')
  dung(ss(A, D, C, B) && khac(B, D, A, C), 'AD ∥ CB')
  dung(ss(A, K, B, C) && thang(D, A, K), 'D A K')
})
let can = false
try { dung(thang([0, 0], [1, 0], [1, 1]), 'mồi') } catch { can = true }
if (!can) throw new Error('phép kiểm không cắn')
console.log(`kiểm toạ độ: đạt ${so - 1} phép`)

const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await c.connect()
await c.query('begin')
const cu = []
for (const [bai, y, lg] of LG) {
  if ((lg.match(/\$/g) || []).length % 2) throw new Error(`lệch dấu $ ở ${bai}.${y}`)
  const r = (await c.query(`select y.id, y.loi_giai, y.da_duyet from hinh_y y join hinh_bai hb on hb.id = y.bai_id
    where hb.ma_bai = $1 and y.thu_tu = $2 for update of y`, [bai, y])).rows
  if (r.length !== 1 || r[0].da_duyet) throw new Error(`${bai}.${y}: không đúng 1 ý chưa duyệt — dừng`)
  cu.push({ bai, y, id: r[0].id, loi_giai_cu: r[0].loi_giai })
  await c.query('update hinh_y set loi_giai = $2, updated_at = now() where id = $1', [r[0].id, lg])
}
console.log(`sẽ ghi đè: ${cu.length}/${LG.length}`)
if (GHI) {
  const tep = 'scripts/kho/hl-viet-lai-15-y-ban-cu.json'
  if (existsSync(tep)) throw new Error('đã có tệp bản cũ — không ghi đè lần nữa')
  writeFileSync(tep, JSON.stringify(cu, null, 1))
}
await c.query(GHI ? 'commit' : 'rollback')
console.log(GHI ? 'ĐÃ GHI' : 'chạy thử — đã rollback')
await c.end()
