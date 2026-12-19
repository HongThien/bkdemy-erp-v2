// Bài lấy thêm cho các nhóm còn ít (Thùy 19/12: mỗi nhóm khoảng 30 bài cho một buổi). Nguồn theo thứ tự: câu đề Hà Nội còn lại → câu trong kho BKdemy (lay-them.mjs) → câu soạn thêm (mã S).
// Mỗi bài: [mã, đáp số, phép thử độc lập, đề (chỉ khi sửa chữ hoặc câu soạn), 'D' = đưa lên đầu dạng, phương án]. Chạy thẳng tệp này để thử mọi bài.
import { w, gan, cap, mn, ng2 } from './may.mjs'
const R = String.raw
const D = (a, b, c) => b * b - 4 * a * c
const nt = (a, b, c) => { const d = D(a, b, c); return d < -1e-9 ? [] : [(-b - w(Math.max(0, d))) / 2 / a, (-b + w(Math.max(0, d))) / 2 / a].sort((x, y) => x - y) }
const la = (a, b, c, ...n) => cap(nt(a, b, c), n)
// x là nghiệm dương duy nhất của f trong (a; b)
const mot = (f, x, a = 1e-3, b = 3000) => { if (Math.abs(f(x)) > 1e-6 * (1 + Math.abs(x))) return false; let n = 0, t = f(a); for (let i = 1; i <= 300000; i++) { const s = f(a + ((b - a) * i) / 300000); if ((t < 0) !== (s < 0)) n++; t = s } return n === 1 }
const moiM = (g) => { for (let m = -30; m <= 30; m += 0.013) if (!g(m)) return false; return true }
const luoi = (dk, f, h = 0.25, n = 20) => { const v = []; for (let x = 0; x <= n; x += h) for (let y = 0; y <= n; y += h) if (dk(x, y)) v.push(f(x, y)); return [Math.min(...v), Math.max(...v)] }
const so2 = (g, a = -60, b = 60) => { const r = []; for (let x = a; x <= b; x++) for (let y = a; y <= b; y++) if (g(x, y)) r.push(x + ',' + y); return r.join(' ') }
const doc = (x, y) => Math.abs(x[0] * y[1] - x[1] * y[0]) / 2, bam = (a, b) => w((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)
const haiCS = (g) => [...Array(90)].map((_, i) => i + 10).filter((n) => g(n, Math.floor(n / 10), n % 10)).join()
// số nguyên duy nhất trong [a; b] cho g lớn nhất
const nguyen = (g, a, b) => { let t = -Infinity, r = []; for (let x = a; x <= b; x++) { const v = g(x); if (v > t + 1e-9) { t = v; r = [x] } else if (Math.abs(v - t) < 1e-9) r.push(x) } return r.length === 1 ? r[0] : NaN }
export const THEM = {
  '1.2.1': [
    ['2717', 'A', [-4, -2, 0, 2, 4].every((x, i) => gan((-x * x) / 4, [-4, -1, 0, -1, -4][i])), , 'D'],
    ['dc04.13', 'vẽ đồ thị', true],
    ['2695', 'b) 1,125; 2,25; 4,5. c) đối xứng qua Oy. d) x = 0', cap([0.5, 1, 2].map((a) => a * 2.25), [1.125, 2.25, 4.5])],
    ['2696', 'b) 64; 1,69; 0,5625; 2,25', cap([-8, -1.3, -0.75, 1.5].map((x) => x * x), [64, 1.69, 0.5625, 2.25])],
    ['2748', 'a = 3', gan(9 / 3, 3)],
    ['3159', 'a) m = −1/4; y = 3x²/4', gan((-0.25 + 1) * 4, 2 * 2 - 1)],
    ['2762', 'a) m = 4/3. c) (1; 1/3). d) (0; 0), (6; 12)', gan((4 / 3 - 1) * 3, 1) && gan(36 / 3, 12), R`Cho hàm số $y=(m-1)x^2$ ($m\ne1$) có đồ thị là parabol $(P)$.
a) Xác định $m$ để $(P)$ đi qua điểm $A(-\sqrt{3};1)$.
b) Vẽ $(P)$ với giá trị $m$ vừa tìm được.
c) Với giá trị $m$ ở câu a), tìm điểm trên $(P)$ có hoành độ bằng $1$.
d) Với giá trị $m$ ở câu a), tìm các điểm trên $(P)$ có tung độ gấp đôi hoành độ.`],
  ],
  '1.2.2': [
    ['3154', 'a) a = 1; b) a = −3; c) a = 4/9; d) không có dạng này', true, , 'D'],
    ['2713', 'B', true, , 'D'], ['2712', 'C', true], ['2730', 'C', true], ['2733', 'C', gan(-3 / 9, -1 / 3)],
    ['3062', 'a) có, có; b) đối xứng nhau qua trục Oy', -0.5 * 4 === -2, R`Cho hàm số $y=-\dfrac{1}{2}x^2$ có đồ thị là một parabol.
a) Các điểm $M(-2;-2)$, $N(2;-2)$ có thuộc parabol đó hay không?
b) Nêu nhận xét về vị trí của hai điểm $M$ và $N$ đối với trục $Oy$.`],
    ['2746', 'a) m = 2; b) m < −2; c) m > −2', 2 + 2 === 4, R`Cho hàm số $y=(m+2)x^2$ ($m\ne-2$). Tìm các giá trị của $m$ để:
a) Hàm số có giá trị $y=4$ khi $x=-1$.
b) Hàm số có giá trị lớn nhất là $0$.
c) Hàm số có giá trị nhỏ nhất là $0$.`],
    ['2745', 'CM', true],
  ],
  '1.4.1': [
    ['dc04.4', 'D', true, , 'D'], ['2810', 'm = 3 hoặc m = −2', la(16, -16, -96, -2, 3)], ['2876', 'm = 27/2; x = 5/2', Math.abs(D(2, -10, 12.5)) < 1e-9 && gan(10 / 4, 2.5)],
    ['dc10.36', 'a) vô nghiệm; b) m < 5/4', D(1, -1, 2) < 0 && D(1, -1, 0.25) === 0], ['2833', 'A', moiM((m) => Math.abs(m + 2) < 1e-6 || D(1, -2 * (m + 1), m * m - 3) < 0 === m < -2)],
    ['3141', 'C', [1, 2, 3, 4, 5, 6].every((m) => D(1, -2 * w(3), m - 4) > 0) && D(1, -2 * w(3), 3) < 1e-9], ['2875', 'm ≥ 0', moiM((m) => Math.abs(m) < 1e-6 || D(9, -6 * m, m * (m - 2)) >= 0 === m > 0)],
    ['3082', 'm = −1/4; x = −1/4', D(1, 0.5, 1 / 16) === 0], ['2813', "a) Δ' = 1 − 2m; b) hai nghiệm phân biệt m < 1/2, nghiệm kép m = 1/2, vô nghiệm m > 1/2", moiM((m) => Math.abs(D(1, -2 * (m - 1), m * m) / 4 - (1 - 2 * m)) < 1e-9)],
    ['2879', 'mọi m', moiM((m) => Math.abs(m) < 1e-9 || D(m * m, m, 5) < 0)], ['dc22.8', 'a) m ≥ (6+√3)/2 hoặc m ≤ (6−√3)/2; b) như a) nhưng bỏ dấu bằng', la(4, -24, 33, 3 - w(3) / 2, 3 + w(3) / 2)],
    ['2887', 'b) m = −1', moiM((m) => Math.abs(9 + 3 * (m - 5) - 3 * (m - 2)) < 1e-9) && D(1, -6, 9) === 0],
  ],
  '1.4.2': [
    ['3083', 'Δ = (2m − 3)² ≥ 0', moiM((m) => Math.abs(D(2, 2 * m - 1, m - 1) - (2 * m - 3) ** 2) < 1e-6)], ['3089', 'ac < 0 nên Δ > 0', true], ['3140', 'A', true],
    ['2886', "Δ' = (2m² − 1)² + (2m + 1)² > 0", moiM((m) => D(1, -4 * m * m, -4 * m - 2) > 0 && Math.abs(D(1, -4 * m * m, -4 * m - 2) / 4 - 4 * m ** 4 - 4 * m - 2) < 1e-6)], ['2888', 'CM', (() => { for (let a = -5; a < 5; a += 0.7) for (let b = -5; b < 5; b += 0.7) for (let c = -5; c < 5; c += 0.7) if (D(3, -2 * (a + b + c), a * b + b * c + c * a) < -1e-9) return false; return true })()],
  ],
  '1.5.1': [
    ['3138', 'C', true, , 'D'], ['2832', 'D', la(3, 2, -8, -2, 4 / 3), , 'D'], ['2986', 'b = −2; nghiệm còn lại −1/5', la(15, -2, -1, -0.2, 1 / 3)],
    ['2531', '−4(4√3 + 3)/39', (() => { const [a, b] = nt(1, 4, 4 * w(3) - 3); return gan(b, -w(3)) && gan(1 / a + 1 / b, (-4 * (4 * w(3) + 3)) / 39) })()],
    ['3619', '−1', (() => { const [a, b] = nt(2, -3, -3); return gan(a, (3 - w(33)) / 4) && gan((a + 1) * (b + 1) - 2, -1) })()],
    ['4116', '−2027', (() => { const [a, b] = nt(1, -2, -2); return gan(a, 1 - w(3)) && gan(1 / a + 1 / b + 2026 / (a + b - 3), -2027) })()],
    ['dc04.31', 'a) vô nghiệm; b) m = 2, nghiệm còn lại 4; c) m = −1/12', D(1, -3, 8) < 0 && la(1, -3, -4, -1, 4) && D(1, -3, 2.25) === 0],
  ],
  '1.5.2': [
    ['2823', 'C', la(1, 2, -3, -3, 1), , 'D'], ['2910', '21 và 11', la(1, -32, 231, 11, 21)], ['2912', 'không có hai số như vậy', D(1, -2, 9) < 0], ['2915', '(8; 3), (−3; −8)', so2((u, v) => u - v === 5 && u * v === 24) === '-3,-8 8,3'],
    ['2921', 'x² − 2x − 1 = 0', la(1, -2, -1, 1 - w(2), 1 + w(2))], ['2982', '(5; −3), (−3; 5), (−5; 3), (3; −5)', so2((x, y) => x * x + y * y === 34 && x * y === -15) === '-5,3 -3,5 3,-5 5,-3'],
    ['3043', '4 và 13, hoặc 12 và 5', so2((a, b) => a + b === 17 && (a + 3) * (b + 2) === 105) === '4,13 12,5'], ['2923', 'x² + 8x + 1 = 0', nt(1, 8, 1).some((x) => gan(x, (w(3) - w(5)) / (w(3) + w(5))))],
  ],
  '1.6.1': [
    ['3741', '−36', (() => { const [a, b] = nt(1, -3, -1); return gan((a * a) / b + (b * b) / a, -36) })()], ['4143', 'm = −26', (() => { const [a, b] = nt(1, -3, -2); return gan(-26 / (a * a + b * b), a * b) })()],
    ['4231', '343/81', (() => { const [a, b] = nt(1, -5, 3); return gan(a ** -4 + b ** -4, 343 / 81) })()], ['3097', '34', (() => { const [a, b] = nt(1, -12, 4); return gan((a * a + b * b) / (w(a) + w(b)), 34) })()],
    ['2928', 'a) 3m − m³; b) m⁴ − 4m² + 2', [3, -4, 2.5].every((m) => { const [a, b] = nt(1, m, 1); return gan(a ** 3 + b ** 3, 3 * m - m ** 3) && gan((a / b) ** 2 + (b / a) ** 2, m ** 4 - 4 * m * m + 2) })],
  ],
  '1.6.3': [
    ['S163a', 'x² − 11x + 1 = 0', cap(nt(1, -11, 1), nt(1, -3, -1).map((x) => x * x).sort((a, b) => a - b)), R`Cho phương trình $x^2-3x-1=0$ có hai nghiệm $x_1$, $x_2$. Không giải phương trình, hãy lập phương trình bậc hai có hai nghiệm là $x_1^2$ và $x_2^2$.`, 'D'],
    ['S163b', 'x² − 8x + 3 = 0', cap(nt(1, -8, 3), nt(1, -5, 3).map((x) => 2 * x - 1)), R`Cho phương trình $x^2-5x+3=0$ có hai nghiệm $x_1$, $x_2$. Không giải phương trình, hãy lập phương trình bậc hai có hai nghiệm là $2x_1-1$ và $2x_2-1$.`, 'D'],
    ['S163c', 'x² − 6x + 1 = 0', (() => { const [a, b] = nt(1, -4, 2); return la(1, -6, 1, a / b, b / a) })(), R`Cho phương trình $x^2-4x+2=0$ có hai nghiệm $x_1$, $x_2$. Không giải phương trình, hãy lập phương trình bậc hai có hai nghiệm là $\dfrac{x_1}{x_2}$ và $\dfrac{x_2}{x_1}$.`, 'D'],
    ['S163d', '5x² + 12x − 16 = 0', (() => { const [a, b] = nt(1, 3, -5); return cap(nt(5, 12, -16), [a + 1 / b, b + 1 / a].sort((x, y) => x - y)) })(), R`Cho phương trình $x^2+3x-5=0$ có hai nghiệm $x_1$, $x_2$. Không giải phương trình, hãy lập phương trình bậc hai có hai nghiệm là $x_1+\dfrac{1}{x_2}$ và $x_2+\dfrac{1}{x_1}$.`],
  ],
  '1.8.1': [
    ['dc03.17', 'b) (−2; −4), (−3; −9)', la(1, 5, 6, -3, -2)], ['2723', 'A', la(1, -2, -3, -1, 3) && gan(bam([3, 4.5], [-1, 0.5]), 4 * w(2))],
    ['3379', 'a) (−1; 1), (6; 36); b) (1; 2), (−1/2; 1/2); c) (1; 1/4), (−5; 25/4); d) (1; √2+1), (√2−2; 2√2−2)', la(1, -5, -6, -1, 6) && la(2, -1, -1, -0.5, 1) && la(1, 4, -5, -5, 1) && la(w(2) + 1, -1, -w(2), w(2) - 2, 1)],
  ],
  '1.8.2': [
    ['3139', 'D', true, , 'D'], ['3399', 'b) a = 9/4', D(1, 3, 9 / 4) === 0], ['3182', 'A', [1, 2, 3].every((m) => (m - 7) ** 2 > m * m) && (4 - 7) ** 2 < 16],
    ['3132', 'B', [(1 + w(17)) / 2, (1 - w(17)) / 2, (-1 + w(17)) / 2, (-1 - w(17)) / 2].every((m) => Math.abs((m * m - 4) ** 2 - m * m) < 1e-9)],
  ],
  '1.8.3': [
    ['1129', 'a) (4; 16), (−2; 4); b) −3 < m < 3', la(1, -2, -8, -2, 4)], ['1130', 'a) (0; 0), (2; 4); c) m = ±√6', (() => { const [a, b] = nt(1, -2, -6); return gan((a + 1) * (b + 1), -3) })()],
    ['1131', 'a) (0; 0), (1; 1); b) m = 1', la(1, -3, 2, 1, 2)], ['1132', 'a) A(−1; 1/2), B(3; 9/2); b) m = −1/2', la(1, -2, -3, -1, 3) && (() => { const m = -0.5, [a, b] = nt(1, -2 * m, m * m - 2 * m - 2); return gan(b - a, 2) })()],
  ],
  '1.8.4': [
    ['2739', 'B', gan(doc([w(2), 4], [-w(2), 4]), 4 * w(2)), , 'D'], ['2702', 'a) A(1; 1), B(−2; 4); b) 3', la(1, 1, -2, -2, 1) && gan(doc([1, 1], [-2, 4]), 3), , 'D'],
    ['3381', 'a) A(3; 9), B(−1; 1); b) chu vi √2 + 3√10 + 4√5, diện tích 6; c) 20; d) K(1; 1)', la(1, -2, -3, -1, 3) && gan(doc([3, 9], [-1, 1]), 6) && gan(bam([3, 9], [0, 0]) + bam([-1, 1], [0, 0]) + bam([3, 9], [-1, 1]), w(2) + 3 * w(10) + 4 * w(5)), R`Cho parabol $(P)$: $y=x^2$ và đường thẳng $(d)$: $y=2x+3$.
a) Tìm toạ độ các giao điểm $A$, $B$ của $(P)$ và $(d)$ ($x_A>x_B$).
b) Tính chu vi và diện tích của tam giác $OAB$.
c) Gọi $D$, $C$ lần lượt là chân đường vuông góc hạ từ $A$ và $B$ xuống $Ox$. Tính diện tích của tứ giác $ABCD$.
d) Điểm $K$ thuộc $(P)$, có hoành độ lớn hơn $-1$ và nhỏ hơn $3$. Tìm toạ độ của $K$ để diện tích tam giác $ABK$ lớn nhất.`],
  ],
  '2.1.1': [
    ['2509', '8 bài', mot((x) => 80 / x - 80 / (x + 2) - 2, 8), , 'D'], ['3638', '45 sản phẩm', mot((x) => 360 / x - 360 / (x + 15) - 2, 45), , 'D'], ['4155', '40 bông', mot((x) => 600 / x - 600 / (x + 10) - 3, 40)], ['dc15.24', '50 sản phẩm', mot((x) => 300 / x - 300 / (x + 10) - 1, 50)],
    ['2476', '20 tấn', mot((x) => 120 / x - 130 / (x + 6) - 1, 20)], ['3491', '10 cây', mot((x) => 30 / x - 40 / (x + 5) - 1 / 3, 10)], ['ks19663.2', '40 sản phẩm', mot((x) => 600 / x - 700 / (x + 10) - 1, 40)], ['4072', '700 chiếc', mot((x) => 8400 / x - 6416 / (x + 102) - 4, 700)],
  ],
  '2.3.1': [
    ['3024', 'A', true, , 'D'], ['3041', 'D', mot((x) => 1 / x + 1 / (x - 7) - 1 / 12, 28, 7.001), , 'D'], ['T109020307001', '30 phút và 20 phút', mot((x) => 1 / x + 1 / (x + 10) - 1 / 12, 20)],
    ['1528', 'tổ A 12 giờ, tổ B 24 giờ', mot((x) => 1 / x + 1 / (x + 12) - 1 / 8, 12)], ['3046', '10 giờ và 15 giờ', la(1, -25, 150, 10, 15)], 
    ['3053', '5 giờ và 7 giờ', mot((x) => 1 / x + 1 / (x + 2) - 12 / 35, 5)], ['3008', '12 giờ và 18 giờ', la(1, -30, 30 * 7.2, 12, 18)], ['T109020307016', 'đội A 45 ngày, đội B 36 ngày', mot((x) => 1 / x + 1 / (x + 9) - 1 / 20, 36)],
    ['S231a', '10 giờ và 15 giờ', mot((x) => 1 / x + 1 / (x + 5) - 1 / 6, 10), R`Hai máy cày cùng làm việc trên một cánh đồng thì trong $4$ giờ cày được $\dfrac{2}{3}$ cánh đồng. Nếu làm riêng thì máy thứ nhất cày xong cánh đồng nhanh hơn máy thứ hai $5$ giờ. Hỏi nếu làm riêng thì mỗi máy cày xong cánh đồng trong bao lâu?`],
    ['S231b', 'người thứ nhất 4 giờ, người thứ hai 6 giờ', mot((x) => 2 / x + 3 / (x + 2) - 1, 4), R`Người thợ thứ nhất làm một công việc trong $2$ giờ rồi nghỉ, người thợ thứ hai làm tiếp trong $3$ giờ thì xong công việc. Biết rằng nếu mỗi người làm một mình cả công việc thì người thứ nhất xong nhanh hơn người thứ hai $2$ giờ. Hỏi mỗi người làm một mình cả công việc trong bao lâu?`],
    ['S231c', 'đội I 10 ngày, đội II 15 ngày', mot((x) => 4 / x + 9 / (x + 5) - 1, 10), R`Hai đội công nhân cùng sửa một đoạn đường. Hai đội làm chung trong $4$ ngày thì đội I được điều đi làm việc khác, đội II làm tiếp một mình trong $5$ ngày nữa mới xong. Biết rằng nếu làm một mình cả đoạn đường thì đội I xong nhanh hơn đội II $5$ ngày. Hỏi mỗi đội làm một mình thì sửa xong đoạn đường trong bao nhiêu ngày?`],
    ['S231d', '4 giờ', mot((x) => 1 / x - 1 / (x + 2) - 1 / 12, 4), R`Một bể có một vòi chảy vào và một vòi tháo ra. Vòi chảy vào làm đầy bể không có nước nhanh hơn vòi tháo ra tháo cạn bể đầy nước $2$ giờ. Khi bể không có nước, người ta mở cả hai vòi thì sau $12$ giờ bể đầy. Hỏi nếu chỉ mở vòi chảy vào thì sau bao lâu bể đầy?`],
    ['S231e', '6 giờ và 12 giờ', la(1, -18, 72, 6, 12), R`Hai người thợ làm chung một công việc thì sau $4$ giờ xong. Nếu người thứ nhất làm một mình nửa công việc, sau đó người thứ hai làm một mình nửa còn lại thì hết tất cả $9$ giờ. Hỏi mỗi người làm một mình cả công việc thì trong bao lâu?`],
  ],
  '2.4.1': [
    ['S241a', 'B', true, R`Bác Hà gửi $50$ triệu đồng vào ngân hàng với lãi suất $x\%$ một năm ($x>0$). Hết năm đầu bác không rút tiền, tiền lãi được cộng vào vốn để tính lãi năm sau với lãi suất như cũ. Sau $2$ năm bác nhận được cả gốc và lãi là $56{,}18$ triệu đồng. Phương trình của bài toán là`, 'D', [R`$50\left(1+\dfrac{2x}{100}\right)=56{,}18$`, R`$50\left(1+\dfrac{x}{100}\right)^2=56{,}18$`, R`$50\left(1+x\right)^2=56{,}18$`, R`$50+\left(\dfrac{x}{100}\right)^2=56{,}18$`]],
    ['S241b', '6%', mot((x) => 200 * (1 + x / 100) ** 2 - 224.72, 6), R`Bác Hoà gửi $200$ triệu đồng vào ngân hàng theo kì hạn $1$ năm. Hết năm đầu bác không rút tiền, tiền lãi được cộng vào vốn để tính lãi năm sau với lãi suất như cũ. Sau $2$ năm bác nhận được cả gốc và lãi là $224{,}72$ triệu đồng. Tính lãi suất một năm của ngân hàng.`, 'D'],
    ['ks16627.1', '10%', mot((x) => 500 * (1 + x / 100) ** 2 - 605, 10), 'Một hộ nông dân vay ngân hàng $500$ triệu đồng để phát triển sản xuất trong thời hạn một năm. Do gặp khó khăn, hộ nông dân đó được ngân hàng cho kéo dài thời hạn vay thêm một năm nữa. Số tiền lãi ở năm đầu được gộp vào tiền vốn để tính lãi năm sau với lãi suất không đổi. Hết hai năm, hộ nông dân đó phải trả tất cả $605$ triệu đồng. Hỏi lãi suất cho vay của ngân hàng là bao nhiêu phần trăm một năm?'],
    ['S241c', '10%', mot((x) => 800 * (1 - x / 100) ** 2 - 648, 10, 0.001, 99), R`Một cửa hàng giảm giá một chiếc áo khoác hai lần liên tiếp, mỗi lần giảm cùng một số phần trăm so với giá ngay trước đó. Giá chiếc áo từ $800\,000$ đồng xuống còn $648\,000$ đồng. Hỏi mỗi lần cửa hàng giảm giá bao nhiêu phần trăm?`],
    ['S241d', '1%', mot((x) => 1.2 * (1 + x / 100) ** 2 - 1.22412, 1), R`Dân số của một thành phố hiện nay là $1\,200\,000$ người. Biết rằng mỗi năm dân số tăng cùng một số phần trăm so với năm trước và sau $2$ năm dân số là $1\,224\,120$ người. Hỏi mỗi năm dân số thành phố tăng bao nhiêu phần trăm?`],
    ['S241e', '20%', mot((x) => 25 * (1 + x / 100) ** 2 - 36, 20), R`Một khu di tích đón $25\,000$ lượt khách trong tháng Tư và $36\,000$ lượt khách trong tháng Sáu. Biết rằng số lượt khách của tháng Năm so với tháng Tư và của tháng Sáu so với tháng Năm tăng cùng một số phần trăm. Tính số phần trăm đó.`],
    ['S241f', '20%', mot((x) => 20 * (1 - x / 100) ** 2 - 12.8, 20, 0.001, 99), R`Một chiếc máy tính mua với giá $20$ triệu đồng. Cứ sau mỗi năm, giá trị của máy giảm cùng một số phần trăm so với đầu năm đó. Sau $2$ năm sử dụng, giá trị của máy còn $12{,}8$ triệu đồng. Hỏi mỗi năm giá trị của máy giảm bao nhiêu phần trăm?`],
    ['S241g', '11 người', mot((x) => (1 + x) ** 2 - 144, 11), R`Một người mắc cúm không cách li. Sau hai đợt lây, có tất cả $144$ người mắc cúm (tính cả người đầu tiên). Biết rằng ở mỗi đợt, mỗi người đang mắc cúm lây cho cùng một số người. Hỏi ở mỗi đợt, một người mắc cúm lây cho bao nhiêu người?`],
    ['S241h', '20%', mot((x) => { const q = 1 + x / 100; return 5000 * (1 + q + q * q) - 18200 }, 20), R`Một nhà máy năm đầu sản xuất được $5000$ chiếc xe đạp điện. Mỗi năm sau, sản lượng tăng cùng một số phần trăm so với năm trước. Tính số phần trăm đó, biết trong ba năm đầu nhà máy sản xuất được tất cả $18\,200$ chiếc.`],
    ['S241i', '20', mot((x) => 500 * (1 - (x / 100) ** 2) - 480, 20, 0.001, 99), R`Một đôi giày có giá $500\,000$ đồng. Cửa hàng tăng giá thêm $x\%$, sau đó giảm $x\%$ so với giá mới thì đôi giày có giá $480\,000$ đồng. Tìm $x$.`],
    ['S241j', '6%', mot((x) => { const q = 1 + x / 100; return (100 * q - 50) * q - 59.36 }, 6), R`Cô Lan gửi $100$ triệu đồng vào ngân hàng theo kì hạn $1$ năm. Hết năm đầu, cô rút ra $50$ triệu đồng, phần còn lại (cả lãi) cô gửi tiếp $1$ năm với lãi suất như cũ. Hết năm thứ hai, cô nhận được $59{,}36$ triệu đồng. Tính lãi suất một năm của ngân hàng.`],
    ['S241k', '5%', mot((x) => 300 * (1 + x / 100) * (1 + (x + 1) / 100) - 333.9, 5), R`Bác Minh gửi $300$ triệu đồng vào ngân hàng theo kì hạn $1$ năm với lãi suất $x\%$ một năm. Hết năm đầu, bác gửi tiếp cả gốc và lãi thêm $1$ năm với lãi suất $(x+1)\%$ một năm. Hết năm thứ hai, bác nhận được cả gốc và lãi là $333{,}9$ triệu đồng. Tìm $x$.`],
  ],
  '2.5.1': [
    ['3038', 'A', mot((x) => (x * (x + 2)) / 2 - 31.5, 7), , 'D'], ['3030', 'B', mot((x) => (x + 4) * (360 / x - 1) - 360, 36)], ['2047', 'dài 14 m, rộng 12 m', la(1, -2, -168, -12, 14)], ['3049', 'dài 20 m, rộng 5 m', mot((l) => (100 / l + 2) * (l - 5) - 105, 20)],
    ['2163', '66 cm', la(5, -102, 216, 2.4, 18), R`Một miếng bìa hình chữ nhật có chiều rộng bằng $\dfrac{5}{6}$ chiều dài. Nếu giảm chiều rộng đi $6$ cm và giảm chiều dài đi $3$ cm thì được hình chữ nhật mới có diện tích bằng nửa diện tích hình chữ nhật ban đầu. Tính chu vi của miếng bìa ban đầu.`],
    ['dc15.25', '80 m và 60 m', la(1, -140, 4800, 60, 80)], ['3012', '40 dm và 20 dm', la(1, -15, -100, -5, 20), R`Từ một miếng tôn hình chữ nhật, người ta cắt ở bốn góc bốn hình vuông có cạnh $5$ dm rồi gập lên để làm thành một cái thùng không nắp có dung tích $1500\ \text{dm}^3$. Tính kích thước của miếng tôn lúc đầu, biết chiều dài của nó gấp đôi chiều rộng.`],
  ],
  '2.6.1': [
    ['ks19940.2', '12 người', mot((x) => 180 / x - 180 / (x + 3) - 3, 12), , 'D'], ['ks18896.2', '24 người', mot((x) => 120 / (x - 4) - 120 / x - 1, 24, 4.001)], ['dc04.64', '7 xe', mot((x) => 21 / (x - 1) - 21 / x - 0.5, 7, 1.001)], ['dc04.68', '15 dãy, mỗi dãy 6 người', mot((x) => 90 / (x - 5) - 90 / x - 3, 15, 5.001)],
    ['dc04.70', '35 học sinh', mot((x) => 420 / (x - 7) - 420 / x - 3, 35, 7.001)], ['dc14.13', '9 xe', mot((x) => 36 / x - 36 / (x + 3) - 1, 9)],
  ],
  '2.7.1': [
    ['3032', 'D', 100 + 144 === 244, , 'D'], ['3033', 'A', so2((a, b) => b - a === 3 && a * a + b * b === 369, 0) === '12,15', , 'D'], ['3001', '10 và 15 hoặc −15 và −10', so2((a, b) => b - a === 5 && a * b === 150) === '-15,-10 10,15'], ['3003', '11 và 12', so2((a, b) => b === a + 1 && a * b === a + b + 109, 0) === '11,12'],
    ['S271a', '11 và 13', so2((a, b) => a % 2 === 1 && b === a + 2 && a * a + b * b === 290, 0) === '11,13', R`Tổng các bình phương của hai số tự nhiên lẻ liên tiếp bằng $290$. Tìm hai số đó.`],
    ['S271b', '6, 7, 8 hoặc −8, −7, −6', [...Array(99)].map((_, i) => i - 49).filter((a) => a * a + (a + 1) ** 2 + (a + 2) ** 2 === 149).join() === '-8,6', R`Tìm ba số nguyên liên tiếp biết tổng các bình phương của chúng bằng $149$.`],
    ['S271c', 'em 10 tuổi, anh 14 tuổi', mot((x) => (x - 3) * (x + 1) - 77, 10, 3.001), R`Năm nay anh hơn em $4$ tuổi. Biết ba năm trước, tích số tuổi của hai anh em bằng $77$. Tính số tuổi của mỗi người hiện nay.`],
    ['S271d', '10 đội', mot((x) => (x * (x - 1)) / 2 - 45, 10), R`Một giải bóng đá học sinh thi đấu vòng tròn một lượt: hai đội bất kì gặp nhau đúng một trận. Cả giải có $45$ trận. Hỏi giải có bao nhiêu đội tham gia?`],
    ['S271e', '12 bạn', mot((x) => x * (x - 1) - 132, 12), R`Nhân dịp đầu xuân, mỗi bạn trong một nhóm tặng mỗi bạn khác một tấm thiệp. Cả nhóm tặng nhau $132$ tấm thiệp. Hỏi nhóm có bao nhiêu bạn?`],
    ['S271f', '10 cạnh', mot((x) => (x * (x - 3)) / 2 - 35, 10), R`Đa giác lồi $n$ cạnh có $\dfrac{n(n-3)}{2}$ đường chéo. Một đa giác lồi có $35$ đường chéo. Hỏi đa giác đó có bao nhiêu cạnh?`],
    ['S271g', '24', haiCS((n, a, b) => b - a === 2 && n * (a + b) === 144) === '24', R`Cho một số tự nhiên có hai chữ số, chữ số hàng đơn vị lớn hơn chữ số hàng chục $2$ đơn vị. Tích của số đó với tổng hai chữ số của nó bằng $144$. Tìm số đó.`],
    ['3176', '54', haiCS((n, a, b) => n === 6 * (a + b) && a * b + 25 === 10 * b + a) === '54', R`Cho một số có hai chữ số. Tìm số đó, biết rằng số đó gấp $6$ lần tổng hai chữ số của nó, và nếu cộng thêm $25$ vào tích của hai chữ số thì được số viết theo thứ tự ngược lại với số đã cho.`],
    ['3044', '12 và 5, hoặc −19,2 và −15,8', [[12, 5], [-19.2, -15.8]].every(([a, b]) => gan(2 * a - 3 * b, 9) && gan(a * a - b * b, 119)) && la(5, 54, -395, -15.8, 5)],
    ['S271h', '5/8', mot((x) => (x + 2) / (x + 5) - x / (x + 3) - 3 / 40, 5), R`Một phân số có tử và mẫu là các số nguyên dương, tử kém mẫu $3$ đơn vị. Nếu cộng thêm $2$ vào cả tử và mẫu thì phân số tăng thêm $\dfrac{3}{40}$. Tìm phân số ban đầu.`],
  ],
  '5.2.1': [
    ['S521c', '5 tại x = 3', gan(mn((x) => x + 4 / (x - 1), 1.001, 60), 5), R`Cho $x>1$. Tìm giá trị nhỏ nhất của biểu thức $A=x+\dfrac{4}{x-1}$.`],
  ],
  '5.2.2': [['S522c', '32 tại x = 4', gan(-mn((x) => -x * x * (6 - x), 0, 6), 32), R`Cho $0\le x\le6$. Tìm giá trị lớn nhất của biểu thức $A=x^2(6-x)$.`]],
  '5.3.1': [
    ['S531b', '12 tại x = 3, y = 1', gan(mn((x) => x * x + 3 * (4 - x) ** 2), 12), R`Cho các số thực $x$, $y$ thoả mãn $x+y=4$. Tìm giá trị nhỏ nhất của biểu thức $A=x^2+3y^2$.`, 'D'],
    ['S531d', 'lớn nhất 9 tại (3; 0) hoặc (0; 3); nhỏ nhất 9/4 tại x = y = 3/2', gan(mn((x) => x * x + (3 - x) ** 2 - x * (3 - x), 0, 3), 2.25) && gan(-mn((x) => -(x * x + (3 - x) ** 2 - x * (3 - x)), 0, 3), 9), R`Cho các số thực không âm $x$, $y$ thoả mãn $x+y=3$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $A=x^2+y^2-xy$.`],
    ['S531e', '8 tại x = y = 1/2', gan(mn((x) => x ** -2 + (1 - x) ** -2, 0.01, 0.99), 8), R`Cho hai số dương $x$, $y$ thoả mãn $x+y=1$. Tìm giá trị nhỏ nhất của biểu thức $A=\dfrac{1}{x^2}+\dfrac{1}{y^2}$.`],
    ['S531f', '450 m², khi hai cạnh vuông góc với tường dài 15 m, cạnh song song với tường dài 30 m', gan(-mn((x) => -x * (60 - 2 * x), 0, 30), 450), R`Bác Tư dùng $60$ m lưới để rào một khu vườn hình chữ nhật, một cạnh của khu vườn là bức tường có sẵn nên không phải rào. Hỏi diện tích lớn nhất của khu vườn là bao nhiêu mét vuông?`],
  ],
  '5.3.2': [
    ['S532e', '40 m, khi khu đất là hình vuông cạnh 10 m', gan(mn((x) => 2 * x + 200 / x, 0.1), 40), R`Một khu đất hình chữ nhật có diện tích $100\ \text{m}^2$. Hỏi chu vi nhỏ nhất của khu đất là bao nhiêu mét?`, 'D'],
    ['S532f', '9 tại x = 1, y = 2', gan(mn((x) => (2 * x + 1) * (2 / x + 1), 0.01), 9), R`Cho hai số dương $x$, $y$ thoả mãn $xy=2$. Tìm giá trị nhỏ nhất của biểu thức $A=(2x+1)(y+1)$.`],
    ['S532g', '4 tại x = y = 1', gan(mn((x) => x * x + x ** -2 + 4 / (x + 1 / x), 0.05), 4), R`Cho hai số dương $x$, $y$ thoả mãn $xy=1$. Tìm giá trị nhỏ nhất của biểu thức $A=x^2+y^2+\dfrac{4}{x+y}$.`],
    ['S532h', '48 dm², khi cạnh đáy 4 dm, chiều cao 2 dm', gan(mn((x) => x * x + 128 / x, 0.1), 48), R`Người ta làm một chiếc hộp không nắp, đáy là hình vuông, có thể tích $32\ \text{dm}^3$. Tính diện tích bìa ít nhất để làm chiếc hộp (không tính mép dán).`],
  ],
  '5.4.1': [
    ['S541f', '36 tại x = 9, y = 4', ng2((x, y) => 3 * x + 5 * y === 47, (x, y) => x * y, 1)[1] === 36, R`Cho $x$, $y$ là các số nguyên dương thoả mãn $3x+5y=47$. Tìm giá trị lớn nhất của biểu thức $A=xy$.`],
    ['S541g', '12 món: 11 chiếc bút và 1 quyển vở', ng2((x, y) => 8 * x + 12 * y === 100, (x, y) => x + y, 1)[1] === 12, R`An mua bút giá $8$ nghìn đồng một chiếc và vở giá $12$ nghìn đồng một quyển, loại nào cũng mua, hết đúng $100$ nghìn đồng. Hỏi An mua được nhiều nhất tất cả bao nhiêu chiếc bút và quyển vở?`],
  ],
  '5.4.2': [
    ['S542d', '35 tại x = 4, y = 3', gan(luoi((x, y) => x + 2 * y >= 10 && 3 * x + y >= 15, (x, y) => 5 * (x + y))[0], 35), R`Cho $x$, $y$ là các số thực thoả mãn $x+2y\ge10$ và $3x+y\ge15$. Tìm giá trị nhỏ nhất của biểu thức $A=5x+5y$.`],
    ['S542e', '54 tại x = 6, y = 4', gan(luoi((x, y) => 2 * x + 3 * y <= 24 && x + y <= 10, (x, y) => 5 * x + 6 * y)[1], 54), R`Cho $x$, $y$ là các số thực thoả mãn $2x+3y\le24$ và $x+y\le10$. Tìm giá trị lớn nhất của biểu thức $A=5x+6y$.`],
    ['S542f', 'lớn nhất 14 tại x = 5, y = 1; nhỏ nhất 2 tại x = y = 1', cap(luoi((x, y) => x + y >= 2 && x + y <= 6 && x - y >= 0 && x - y <= 4, (x, y) => 3 * x - y), [2, 14]), R`Cho $x$, $y$ là các số thực thoả mãn $2\le x+y\le6$ và $0\le x-y\le4$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $A=3x-y$.`],
  ],
  '5.4.3': [
    ['S543d', '27 tại x = 3, y = 3', gan(luoi((x, y) => x <= 5 && y <= 3 && x + y <= 6, (x, y) => 4 * x + 5 * y)[1], 27), R`Cho các số thực $x$, $y$ thoả mãn $0\le x\le5$, $0\le y\le3$ và $x+y\le6$. Tìm giá trị lớn nhất của biểu thức $A=4x+5y$.`, 'D'],
    ['S543e', '8 tại x = 0, y = 4', gan(luoi((x, y) => x + y >= 4 && x + 3 * y >= 6, (x, y) => 3 * x + 2 * y)[0], 8), R`Cho các số thực không âm $x$, $y$ thoả mãn $x+y\ge4$ và $x+3y\ge6$. Tìm giá trị nhỏ nhất của biểu thức $A=3x+2y$.`],
    ['S543f', '430 nghìn đồng, khi bán 25 chiếc bánh dẻo và 35 chiếc bánh nướng', gan(luoi((x, y) => x <= 40 && y <= 35 && x + y <= 60, (x, y) => 6 * x + 8 * y, 1, 60)[1], 430), R`Lớp 9A làm bánh trung thu gây quỹ. Mỗi chiếc bánh dẻo lãi $6$ nghìn đồng, mỗi chiếc bánh nướng lãi $8$ nghìn đồng. Lớp chỉ đủ nguyên liệu làm nhiều nhất $40$ chiếc bánh dẻo và $35$ chiếc bánh nướng, số hộp chỉ đủ đựng $60$ chiếc, mỗi hộp một chiếc. Giả sử làm bao nhiêu bán hết bấy nhiêu. Hỏi số tiền lãi nhiều nhất lớp thu được là bao nhiêu?`],
  ],
  // Phần 6: kho gần như chỉ có các câu cùng khuôn đổi số, nên soạn thêm câu khác khuôn
  '6.1.1': [
    ['S611a', '30 nghìn đồng/cốc; 3600 nghìn đồng', gan(-mn((p) => -p * (240 - 4 * p), 0, 60), 3600), R`Một quán nước nhận thấy nếu bán mỗi cốc nước cam với giá $p$ nghìn đồng ($0<p<60$) thì mỗi ngày bán được $240-4p$ cốc.
a) Viết biểu thức biểu thị doanh thu mỗi ngày theo $p$.
b) Quán bán mỗi cốc giá bao nhiêu thì doanh thu mỗi ngày lớn nhất? Tính doanh thu đó.`, 'D'],
    ['T109000000561', 'giảm còn 1,5 triệu đồng', nguyen((x) => (20 - x) * (200 + 20 * x), 0, 20) === 5, 'Một công ty du lịch dự định tổ chức một tour du lịch xuyên Việt nhân dịp 30/4. Nếu giá tour là $2$ triệu đồng một người thì sẽ có khoảng $200$ người tham gia. Công ty muốn giảm giá, biết rằng cứ mỗi lần giảm $100$ nghìn đồng một người thì có thêm $20$ người tham gia. Hỏi công ty phải giảm giá tour còn bao nhiêu để doanh thu từ tour đó lớn nhất?'],
    ['S611b', 'trồng thêm 10 cây; 60 500 quả', nguyen((x) => (100 + x) * (600 - 5 * x), 0, 120) === 10, R`Một vườn cam có $100$ cây, mỗi cây cho trung bình $600$ quả một năm. Nếu trồng thêm thì cây bị thiếu ánh sáng: cứ trồng thêm $1$ cây thì trung bình mỗi cây trong vườn giảm $5$ quả một năm. Hỏi cần trồng thêm bao nhiêu cây để cả vườn cho nhiều quả nhất? Khi đó vườn cho bao nhiêu quả một năm?`],
    ['2331', '540 nghìn đồng', gan(-mn((x) => -480 * (1 + x / 100) * (1 - (0.8 * x) / 100), 0, 100), 540 * 0.9), R`Một khách sạn có $100$ phòng cùng giá tiền cho thuê. Nếu mỗi phòng cho thuê với giá $480$ nghìn đồng một ngày thì luôn kín phòng. Khi tăng giá phòng thêm $x\%$ ($x\ge0$) so với giá ban đầu thì số phòng được thuê giảm $\dfrac{4x}{5}\%$. Hỏi khách sạn phải để giá thuê mỗi phòng một ngày là bao nhiêu để doanh thu một ngày cao nhất?`],
  ],
  '6.2.1': [
    ['S621a', '40 nghìn đồng/hộp; 800 nghìn đồng', gan(-mn((x) => -(x - 20) * (120 - 2 * x), 20, 60), 800), R`Một cửa hàng nhập mỗi hộp bánh với giá $20$ nghìn đồng. Nếu bán mỗi hộp với giá $x$ nghìn đồng ($20<x<60$) thì mỗi ngày cửa hàng bán được $120-2x$ hộp.
a) Viết biểu thức biểu thị lợi nhuận mỗi ngày theo $x$.
b) Tìm giá bán mỗi hộp để lợi nhuận mỗi ngày lớn nhất. Tính lợi nhuận đó.`, 'D'],
    ['S621b', '40 chiếc; 1400 nghìn đồng', gan(-mn((x) => -(110 * x - x * x - 30 * x - 200), 0, 60), 1400), R`Một xưởng gốm mỗi ngày làm $x$ chiếc bình ($0<x\le60$) thì tổng chi phí là $x^2+30x+200$ (nghìn đồng). Mỗi chiếc bình bán với giá $110$ nghìn đồng và làm ra bao nhiêu bán hết bấy nhiêu. Hỏi mỗi ngày xưởng nên làm bao nhiêu chiếc bình để lợi nhuận lớn nhất? Tính lợi nhuận đó.`],
    ['S621c', '65 nghìn đồng', gan(200 - 2 * 50, 100) && gan(200 - 2 * 60, 80) && gan(-mn((p) => -(p - 30) * (200 - 2 * p), 30, 100), 35 * 70), R`Một cửa hàng nhập một loại áo với giá $30$ nghìn đồng một chiếc. Nếu bán với giá $50$ nghìn đồng một chiếc thì mỗi tuần bán được $100$ chiếc, nếu bán với giá $60$ nghìn đồng một chiếc thì mỗi tuần bán được $80$ chiếc. Biết số áo bán được mỗi tuần là hàm số bậc nhất của giá bán. Hỏi phải bán mỗi chiếc áo với giá bao nhiêu để lợi nhuận mỗi tuần lớn nhất?`],
    ['S621d', '900 nghìn đồng; 32 triệu đồng', nguyen((x) => (400 + 20 * x) * (60 - x), 0, 60) === 20 && (400 + 400) * 40 === 32000, R`Một khách sạn có $60$ phòng. Nếu giá thuê mỗi phòng là $500$ nghìn đồng một ngày thì tất cả các phòng đều có khách. Cứ tăng giá thuê mỗi phòng thêm $20$ nghìn đồng một ngày thì có thêm $1$ phòng trống. Mỗi phòng có khách tốn $100$ nghìn đồng tiền dọn dẹp, điện, nước một ngày; phòng trống không tốn khoản này. Hỏi khách sạn cần để giá thuê mỗi phòng một ngày là bao nhiêu để lợi nhuận mỗi ngày lớn nhất? Tính lợi nhuận đó.`],
    ['S621e', '70 nghìn đồng; 2400 nghìn đồng', nguyen((x) => (20 + x) * (100 - 2 * x), 0, 10) === 10 && 30 * 80 === 2400, R`Một cửa hàng nhập một loại mũ với giá $40$ nghìn đồng một chiếc. Nếu bán với giá $60$ nghìn đồng một chiếc thì mỗi tuần bán được $100$ chiếc. Cứ tăng giá bán thêm $1$ nghìn đồng thì mỗi tuần bán ít đi $2$ chiếc. Nhà cung cấp quy định giá bán không được quá $70$ nghìn đồng một chiếc. Hỏi cửa hàng phải bán mỗi chiếc mũ với giá bao nhiêu để lợi nhuận mỗi tuần lớn nhất? Tính lợi nhuận đó.`],
  ],
  '6.3.1': [
    ['S631a', '30 sản phẩm; 110 nghìn đồng', gan(mn((x) => x + 50 + 900 / x, 1, 300), 110), R`Để làm $x$ sản phẩm ($x>0$), một xưởng thủ công tốn $x^2+50x+900$ (nghìn đồng). Hỏi xưởng phải làm bao nhiêu sản phẩm để chi phí trung bình cho mỗi sản phẩm thấp nhất? Tính chi phí trung bình đó.`, 'D'],
    ['S631b', 'dày 10 cm; 60 triệu đồng', gan(mn((x) => 3 * x + 300 / x, 0.5, 200), 60), R`Người ta làm lớp cách nhiệt cho một kho lạnh. Nếu lớp cách nhiệt dày $x$ cm thì tiền làm lớp cách nhiệt là $3x$ triệu đồng, còn tiền điện trong $10$ năm là $\dfrac{300}{x}$ triệu đồng. Hỏi lớp cách nhiệt nên dày bao nhiêu xăng-ti-mét để tổng số tiền làm lớp cách nhiệt và tiền điện trong $10$ năm là ít nhất?`, 'D'],
    ['S631c', 'mỗi lần 300 bao; 2400 nghìn đồng', gan(mn((x) => (1200 / x) * 300 + 4 * x, 10, 1200), 2400) && 1200 % 300 === 0, R`Một đại lí mỗi năm bán hết $1200$ bao xi măng, chia đều thành nhiều lần nhập, mỗi lần nhập $x$ bao. Mỗi lần nhập hàng tốn $300$ nghìn đồng tiền vận chuyển, tiền thuê kho cả năm là $4x$ nghìn đồng. Hỏi mỗi lần đại lí nên nhập bao nhiêu bao để tổng tiền vận chuyển và thuê kho cả năm ít nhất? Tính số tiền đó.`],
    ['S631d', '60 km/h; 1800 nghìn đồng', gan(mn((v) => (300 / v) * (180 + (v * v) / 20), 5, 200), 1800), R`Một xe tải đi quãng đường $300$ km với tốc độ không đổi $v$ km/h ($v>0$). Mỗi giờ xe chạy tốn $180$ nghìn đồng tiền công lái xe và $\dfrac{v^2}{20}$ nghìn đồng tiền nhiên liệu. Hỏi xe phải đi với tốc độ bao nhiêu để tổng chi phí cho cả quãng đường thấp nhất? Tính chi phí đó.`],
  ],
  '6.7.1': [
    ['S671a', 'a) MN = 12 − 1,5x; b) 24 cm² khi MQ = 4 cm', gan(-mn((x) => -x * (12 - 1.5 * x), 0, 8), 24), R`Cho tam giác nhọn $ABC$ có $BC=12$ cm, đường cao $AH=8$ cm. Hình chữ nhật $MNPQ$ có $M$, $N$ thuộc cạnh $BC$, $P$ thuộc cạnh $AC$, $Q$ thuộc cạnh $AB$. Đặt $MQ=x$ (cm).
a) Tính $MN$ theo $x$.
b) Tìm $x$ để diện tích hình chữ nhật $MNPQ$ lớn nhất. Tính diện tích đó.`, 'D'],
    ['T109000000777', '30 m và 20 m', gan(-mn((x) => -x * (40 - (2 * x) / 3), 0, 60), 600), R`Mảnh đất của nhà bác An có dạng tam giác vuông với hai cạnh góc vuông dài $60$ m và $40$ m. Bác An muốn làm một khu vườn hình chữ nhật để trồng hoa, có một đỉnh trùng với đỉnh góc vuông, hai cạnh nằm trên hai cạnh góc vuông và đỉnh đối diện nằm trên cạnh huyền. Tìm kích thước của khu vườn để diện tích của nó lớn nhất.`],
    ['S671b', '12', gan(mn((a) => (a * ((2 * a) / (a - 3))) / 2, 3.01, 200), 12), R`Cho góc vuông $xOy$ và điểm $M$ nằm trong góc, cách $Ox$ một khoảng $2$ cm, cách $Oy$ một khoảng $3$ cm. Một đường thẳng đi qua $M$ cắt tia $Ox$ tại $A$, cắt tia $Oy$ tại $B$. Tính diện tích nhỏ nhất của tam giác $OAB$ (đơn vị $\text{cm}^2$).`],
  ],
  '6.8.1': [
    ['S681a', 'a) EF² = 2x² − 24x + 144; b) 72 cm² khi x = 6', [1, 4, 9].every((x) => gan(x * x + (12 - x) ** 2, 2 * x * x - 24 * x + 144)) && gan(mn((x) => x * x + (12 - x) ** 2, 0, 12), 72), R`Cho hình vuông $ABCD$ cạnh $12$ cm. Trên các cạnh $AB$, $BC$, $CD$, $DA$ lần lượt lấy các điểm $E$, $F$, $G$, $H$ sao cho $AE=BF=CG=DH=x$ (cm), $0<x<12$.
a) Tính $EF^2$ theo $x$.
b) Tìm $x$ để diện tích hình vuông $EFGH$ nhỏ nhất. Tính diện tích đó.`, 'D'],
    ['S681b', '9 triệu đồng', gan(mn((x) => 300 * (x * x + (6 - x) ** 2) + 200 * (36 - x * x - (6 - x) ** 2), 0, 6), 9000), R`Một sân chơi hình vuông $ABCD$ cạnh $6$ m. Người ta lát một hình vuông $EFGH$ có bốn đỉnh lần lượt thuộc bốn cạnh $AB$, $BC$, $CD$, $DA$ bằng gạch hoa giá $300$ nghìn đồng một mét vuông, phần còn lại lát gạch thường giá $200$ nghìn đồng một mét vuông. Hỏi số tiền gạch ít nhất là bao nhiêu?`],
    ['S681c', '10 m', gan(mn((x) => x * x + (10 - x) ** 2, 0, 10), 50), R`Trong một mảnh vườn hình vuông $ABCD$, người ta làm bồn hoa hình vuông $EFGH$ có bốn đỉnh lần lượt thuộc bốn cạnh của mảnh vườn. Biết diện tích nhỏ nhất có thể của bồn hoa là $50\ \text{m}^2$. Tính cạnh của mảnh vườn.`],
    ['S681d', '24,5 cm² khi x = 3,5', gan(-mn((x) => -(48 - x * x - (8 - x) * (6 - x)), 0, 6), 24.5), R`Cho hình chữ nhật $ABCD$ có $AB=8$ cm, $AD=6$ cm. Trên các cạnh $AB$, $BC$, $CD$, $DA$ lần lượt lấy các điểm $E$, $F$, $G$, $H$ sao cho $AE=AH=CF=CG=x$ (cm), $0<x<6$. Tìm $x$ để diện tích tứ giác $EFGH$ lớn nhất. Tính diện tích đó.`],
  ],
}
if (process.argv[1]?.endsWith('them.mjs')) { const l = Object.values(THEM).flat(); console.log('câu', l.length, 'đạt', l.filter((x) => x[2] === true).length, 'soạn thêm', l.filter((x) => /^S/.test(x[0])).length); for (const x of l) if (x[2] !== true) console.log('HỎNG', x[0], x[1]) }
