// ============================================================================
// TM-CKI-2026.build.mjs — gõ lại "ĐỀ CƯƠNG ÔN TẬP HỌC KỲ I LỚP 6 — NĂM HỌC 2026–2027", phần MÔN TOÁN — Trường THCS Tây Mỗ (Hà Nội)
// (PDF scan 6 trang, RICOH, không lớp chữ — đánh số trang 12–17 của tập đề cương chung các môn ⇒ đọc từ ẢNH trang 150 dpi + phóng 300 dpi)
//
//   node kho-rules/dai/lo/k6/de-cuong/TM-CKI-2026.build.mjs <thư mục làm việc>     (cần <LV>/goc.pdf + <LV>/img/de_*.png đã cắt)
//
// CHỈ lấy MÔN TOÁN: tr.12 (giữa trang) → tr.17 (trên "MÔN KHTN"). Bỏ phần Địa lí đầu tr.12 và phần KHTN cuối tr.17.
// Phần A (Kiến thức trọng tâm, tr.12–13) KHÔNG có câu — là PHẠM VI: I. Số học: 1) tập hợp; 2) các phép toán trên ℕ (cộng, trừ, nhân, chia, luỹ thừa,
// tính chất, thứ tự thực hiện); 3) tính chất và dấu hiệu chia hết (chia hết của một tổng; chia hết cho 2; 3; 5; 9); 4) số nguyên tố, hợp số, phân tích
// ra thừa số nguyên tố; 5) ước và bội (ƯCLN, BCNN, ƯC, BC, bài toán thực tế); 6) số nguyên (tập hợp số nguyên; cộng, trừ, nhân, chia; quy tắc dấu ngoặc).
// II. Hình học: 7) hình phẳng trong thực tiễn (tam giác đều, hình vuông, lục giác đều, hình chữ nhật, hình thoi, hình bình hành, hình thang cân);
// 8) chu vi và diện tích hình vuông, hình chữ nhật, hình thoi, hình bình hành, hình thang; 9) tính đối xứng: hình có trục đối xứng.
// ⇒ mốc CUỐI KÌ I (KNTT Toán 6 Tập 1, Ch I–V) — spec-giai-bai.md Phần B › Khối 6 › Phạm vi.
// Phần B: I. Trắc nghiệm Câu 1–16 (tr.13–14) · II. Tự luận Bài 1–11 (tr.15–16) · III. Một số bài tập nâng cao Bài 12–18 (tr.16–17).
//
// NHÃN: 'Câu N' (trắc nghiệm) · 'Bài N' / 'Bài Nx' (tự luận). Bài 1 gom HAI bài toán (1) 2)) ⇒ 'Bài 1.1', 'Bài 1.2' (mỗi bài giữ a) b) chung một câu).
// TÁCH Ý (spec §A7 + Khối 6 (b)): Bài 2 (Tính) a–h · Bài 3 (Tìm x) a–f · Bài 4 (Tìm x nguyên, mỗi ý dữ kiện riêng, khác dạng) a–d ·
// Bài 8 (5 hình độc lập — Hình chung "hai hình độc lập ⇒ 2 câu") a–e · Bài 12, 13, 14, 17, 18 (vỏ gom các bài toán có bộ dữ kiện riêng) a–b.
// KHO: câu hình (Câu 14, 15, 16; Bài 8a–e, 9, 10, 11) ⇒ kho=hinh_hoc (spec Khối 6 › Phân kho, CTO 15/11); còn lại kho=dai.
// Có VẾT BÚT của học sinh (khoanh đáp án ở trắc nghiệm, Câu 10 khoanh cả A và B, chấm mực dưới "458" Câu 5) — ĐÃ BỎ QUA, chỉ gõ đề.
// Ký hiệu chia hết in "⋮" (Câu 5, 6; Bài 4; Bài 12b) ⇒ \vdots. Số in "12 000", "23 478 981" ⇒ gõ LIỀN (12000, 23478981).
// Đề cương KHÔNG có đáp án / lời giải. Chỗ nghi: xem canh_bao ('CHƯA CHẮC — …' hoặc ghi chú) của từng câu.
// ============================================================================
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dung } from './dc-lib.mjs'

const LV = process.argv[2]
if (!LV) { console.error('Dùng: node …/TM-CKI-2026.build.mjs <thư mục làm việc>'); process.exit(2) }
const HERE = dirname(fileURLToPath(import.meta.url))
const R = String.raw
/** ‹12 m› → $12\ \text{m}$ ; ‹6 cm2› → $6\ \text{cm}^2$ ; ‹1,5 m› → $1{,}5\ \text{m}$ (đơn vị trong lời văn) */
const U = (s) => s.replace(/‹([^›]+)›/g, (_, c) => {
  const i = c.indexOf(' '); const n = c.slice(0, i).replace(',', '{,}'); const u = c.slice(i + 1); const m2 = u.match(/^(cm|dm|m)2$/)
  return `$${n}\\ \\text{${m2 ? m2[1] : u}}${m2 ? '^2' : ''}$`
})
/** tách ý: mỗi ý một câu; nhãn = tiền tố + hậu tố ý; nội dung = lời dẫn + ý. ys = [[hậu tố nhãn, nội dung, [canh_bao]]] */
const tach = (phan, kho, pre, nhom, lead, ys) => ys.map(([y, nd, cb]) => ({ phan, kho, nhom, nhan: `${pre}${y}`, noi_dung: U(`${lead}\n${nd}`.trim()), canh_bao: cb ?? [] }))
/** giữ nguyên cả bài */
const ca = (phan, kho, nhan, nhom, nd, o = {}) => [{ phan, kho, nhom, nhan, noi_dung: U(nd), anh: o.anh ?? [], canh_bao: o.cb ?? [] }]
/** câu trắc nghiệm 4 phương án */
const tn = (phan, kho, nhan, nhom, stem, opts, o = {}) => [{ phan, kho, nhom, loai: 'trac_nghiem', nhan,
  noi_dung: U(`${stem}\n${opts.map((t, i) => `${'ABCD'[i]}. ${t}`).join('\n')}`), anh: o.anh ?? [], canh_bao: o.cb ?? [] }]

const CHIA_HET = R`Đề cương in ký hiệu chia hết "⋮" — đã nhập thành $\vdots$.`

const PHAN = [
  { thu_tu: 1, ten: 'Phần B. I. Trắc nghiệm', dang_thuc: 'trac_nghiem' },
  { thu_tu: 2, ten: 'Phần B. II. Tự luận' },
  { thu_tu: 3, ten: 'Phần B. III. Một số bài tập nâng cao' },
]

const CAU = [
  // ── I. TRẮC NGHIỆM (tr.13–14) ────────────────────────────────────────────
  ...tn(1, 'dai', 'Câu 1', 1, 'Trong các số sau, số chia hết cho $3$ mà không chia hết cho $9$ là:', ['$7800$', '$2030$', '$1962$', '$2023$']),
  ...tn(1, 'dai', 'Câu 2', 1, 'Trong các tập hợp sau, tập hợp có các phần tử đều là số nguyên tố là:',
    [R`$\{1;3;5;7;13\}$`, R`$\{3;5;7;9;11\}$`, R`$\{3;5;7;11;23\}$`, R`$\{0;3;5;7;11\}$`]),
  ...tn(1, 'dai', 'Câu 3', 1, 'Trong các số sau, hợp số là:', ['$4$', '$5$', '$31$', '$0$']),
  ...tn(1, 'dai', 'Câu 4', 1, R`$\text{ƯCLN}(16;32;112)$ là:`, ['$4$', '$8$', '$16$', '$32$']),
  ...tn(1, 'dai', 'Câu 5', 1, R`Số tự nhiên $a$ nhỏ nhất khác $0$ thỏa mãn $a\vdots 18$ và $a\vdots 40$ là:`, ['$360$', '$400$', '$458$', '$500$'], { cb: [CHIA_HET] }),
  ...tn(1, 'dai', 'Câu 6', 1, R`Trong các khẳng định sau, khẳng định ĐÚNG là:`,
    [R`$\text{BCNN}$ của $a$ và $b$ là số nhỏ nhất trong tập hợp bội chung của $a$ và $b$.`,
      R`$\text{BCNN}(a, b, 1)=\text{BCNN}(a, b)$.`,
      R`Nếu $x\vdots y$ thì $\text{BCNN}(x; y)=y$.`,
      R`Nếu $\text{ƯCLN}(a; b)=1$ thì $\text{BCNN}(a; b)=1$.`], { cb: [CHIA_HET] }),
  ...tn(1, 'dai', 'Câu 7', 1, 'Trong các tập hợp sau, tập hợp có các phần tử được xếp theo thứ tự tăng dần là:',
    [R`$\{2;-17;5;1;-2;0\}$`, R`$\{-2;-17;0;1;2;5\}$`, R`$\{-17;-2;0;1;2;5\}$`, R`$\{0;1;2;5;-17\}$`]),
  ...tn(1, 'dai', 'Câu 8', 1, R`Trong tập hợp các số nguyên $\mathbb{Z}$ tất cả các ước của $5$ là:`, ['$1$ và $-1$', '$5$ và $-5$', '$1$ và $5$', '$1;-1;5;-5$'],
    { cb: [R`Đề in một ô vuông (lỗi phông chữ) ngay sau "Trong tập hợp các số nguyên" — đã gõ thành $\mathbb{Z}$.`] }),
  ...tn(1, 'dai', 'Câu 9', 2, R`Khi bỏ dấu ngoặc trong biểu thức: $2009-(5-9+2008)$ ta được:`,
    ['$2009+5-9-2008$', '$2009-5-9+2008$', '$2009-5+9-2008$', '$2009-5+9+2008$']),
  ...tn(1, 'dai', 'Câu 10', 2, 'Cho $a$ là số nguyên âm, trong các khẳng định sau, khẳng định SAI là:', ['$-a>0$.', '$-a<0$.', '$a^2>0$.', '$a^3<0$']),
  ...tn(1, 'dai', 'Câu 11', 2, 'Số đối của $(-18)$ là:', ['$81$', '$18$', '$(-18)$', '$(-81)$']),
  ...tn(1, 'dai', 'Câu 12', 2, 'Giá trị của biểu thức $A=2a^2-3ab+1$ tại $a=4$ và $b=-3$ là:', ['$50$', '$69$', '$-50$', '$-70$']),
  ...tn(1, 'dai', 'Câu 13', 2, 'Trong các phát biểu sau đây, phát biểu đúng là:',
    ['Tổng của hai số nguyên cùng dấu là một số nguyên âm.', 'Tổng của hai số nguyên âm làm một số nguyên âm.',
      'Tổng của hai số nguyên cùng dấu là một số nguyên dương.', 'Tổng của hai số nguyên dương là một số nguyên âm.'],
    { cb: ['Phương án B in "làm một số nguyên âm" (lỗi in, đúng là "là một số nguyên âm").'] }),
  ...tn(1, 'hinh_hoc', 'Câu 14', 2, 'Hình vuông có cạnh ‹5 cm› thì chu vi và diện tích của nó lần lượt là:',
    ['‹20 cm› và ‹25 cm›', '‹20 cm› và ‹25 cm2›', '‹25 cm2› và ‹20 cm›', '‹20 cm› và ‹10 cm2›']),
  ...tn(1, 'hinh_hoc', 'Câu 15', 2, 'Diện tích hình chữ nhật $ABCD$ có $AB=4\\ \\text{cm}$, $AD=5\\ \\text{cm}$ là:', ['‹10 cm2›', '‹40 cm2›', '‹9 cm2›', '‹20 cm2›']),
  ...tn(1, 'hinh_hoc', 'Câu 16', 2, 'Trong các hình dưới đây, các hình có trục đối xứng là:', ['a, b, c, d', 'a, b, d, e', 'a, b, d', 'Tất cả các hình'],
    { anh: ['de_cau16.png'], cb: ['Đọc hình: năm hình a–e xếp ngang. Hình a: hình trái tim tô xám. Hình b: hình tròn tô xám có hai đoạn chéo cắt nhau thành dấu X ở giữa. Hình c: biển báo tròn viền đậm, bên trong có mũi tên đi lên rồi rẽ sang phải và một vạch chéo từ trên trái xuống dưới phải (biển cấm rẽ phải). Hình d: lá cờ hình chữ nhật tô xám, ngôi sao năm cánh trắng ở chính giữa. Hình e: hình bình hành (không phải hình chữ nhật), hai cạnh nằm ngang, hai cạnh bên xiên, có chấm ở bốn đỉnh.'] }),

  // ── II. TỰ LUẬN (tr.15–16) ───────────────────────────────────────────────
  ...ca(2, 'dai', 'Bài 1.1', 3, R`Cho hai tập hợp $A=\{-1; 2; 4; 5\}$ và $B=\{x\in\mathbb{Z}\mid -3<x\le 4\}$.
a) Viết tập hợp $B$ bằng cách liệt kê các phần tử và tính tổng các phần tử của nó.
b) Tìm các phần tử vừa thuộc tập hợp $A$, vừa thuộc tập hợp $B$.`),
  ...ca(2, 'dai', 'Bài 1.2', 3, R`Cho tập hợp $M=\{0; 3; 6; 9; 12;\dots; 96; 99\}$.
a) Viết tập hợp $M$ bằng cách chỉ ra tính chất đặc trưng cho các phần tử của tập hợp đó.
b) Tìm số phần tử của tập hợp $M$ và tính tổng các phần tử của $M$.`),
  ...tach(2, 'dai', 'Bài 2', 3, 'Thực hiện phép tính (tính hợp lý nếu có thể):', [
    ['a', '$-278+109-22+91$'],
    ['b', '$31.32+141.32+172.68$'],
    ['c', '$6^2.37+12.38.3+18.25.2$'],
    ['d', '$(-164)+135-(298-164)-135$'],
    ['e', R`$180:\{23+[3^2.5-(-1+3^{11}:3^9)]\}$`],
    ['f', '$256:2^6+140:(3^3+43)-9^{2022}:9^{2021}$'],
    ['g', '$185-[120-(13-7)^2]-1^{2021}$'],
    ['h', '$-(-1324+827)-(139+324)-17$'],
  ]),
  ...tach(2, 'dai', 'Bài 3', 4, R`Tìm $x\in\mathbb{Z}$ biết:`, [
    ['a', '$x-35=32-72$'],
    ['b', '$57-(x-124)=-43$'],
    ['c', '$(x-2).(18-6x)=0$'],
    ['d', '$[(8x-12):4].3^6=3^9$'],
    ['e', '$3^{x+2}-3^x=72$'],
    ['f', '$(x-1)^3=15^2-4.5^2$'],
  ]),
  ...tach(2, 'dai', 'Bài 4', 4, 'Tìm các số nguyên $x$, biết:', [
    ['a', R`$54\vdots x$ và $4<x<36$.`, [CHIA_HET]],
    ['b', R`$x\vdots 6$ và $-18\le x<12$`, [CHIA_HET]],
    ['c', R`$x\vdots 4$, $x\vdots 6$ và $40<x<70$.`, [CHIA_HET]],
    ['d', R`$150\vdots x$; $96\vdots x$ và $x$ lớn nhất.`, [CHIA_HET]],
  ]),
  ...ca(2, 'dai', 'Bài 5', 5, 'Để phòng chống dịch Covid – 19, TP Hà Nội đã thành lập các đội phản ứng nhanh bao gồm $18$ bác sĩ hồi sức cấp cứu, $24$ bác sĩ đa khoa và $48$ điều dưỡng viên. Hỏi có thể thành lập nhiều nhất bao nhiêu đội phản ứng nhanh, trong đó các bác sĩ và điều dưỡng viên chia đều vào mỗi đội.'),
  ...ca(2, 'dai', 'Bài 6', 5, 'Số học sinh khối THCS của một trường khi xếp hàng $15$; $20$; $25$ đều vừa đủ. Tính số học sinh khối THCS của trường đó biết rằng số học sinh đó từ $500$ đến $700$ em.'),
  ...ca(2, 'dai', 'Bài 7', 5, 'Tính số học sinh khối 6 của một trường biết nếu xếp hàng $3$; $4$; $5$ thì đều thiếu $1$ học sinh. Nếu xếp hàng $7$ thì vừa đủ. Tính số học sinh của khối 6 biết số học sinh ít hơn $350$.'),
  ...tach(2, 'hinh_hoc', 'Bài 8', 5, 'Tính chu vi và diện tích các hình sau:', [
    ['a', 'Hình chữ nhật có chiều rộng ‹4 cm› và chiều dài ‹9 cm›.'],
    ['b', 'Hình vuông có cạnh ‹3 cm›.'],
    ['c', 'Hình thang cân có độ dài hai đáy là ‹3 cm› và ‹8 cm› chiều cao ‹4 cm›, cạnh bên ‹6 cm›.',
      ['Số liệu đề không dựng được thành hình thật: hình thang cân đáy 3 cm, 8 cm, chiều cao 4 cm thì cạnh bên khoảng 4,7 cm, không phải 6 cm (trạm soạn kiểm lại bằng toạ độ). Chu vi, diện tích tính theo số in vẫn ra được.']],
    ['d', 'Hình thoi có cạnh ‹7 cm›, độ dài hai đường chéo là ‹8 cm› và ‹12 cm›.',
      ['Số liệu đề lệch nhẹ: hình thoi có hai đường chéo 8 cm, 12 cm thì cạnh khoảng 7,2 cm, không đúng 7 cm (trạm soạn kiểm lại bằng toạ độ). Chu vi, diện tích tính theo số in vẫn ra được.']],
    ['e', 'Hình bình hành $ABCD$ có độ dài hai cạnh $AB$ và $BC$ lần lượt là ‹3 cm› và ‹5 cm›, chiều cao $AH$ là ‹4 cm›.',
      ['Đề không nói chiều cao AH ứng với cạnh đáy nào (AB hay BC); trạm soạn xét cả hai cách đọc bằng toạ độ.']],
  ]),
  ...ca(2, 'hinh_hoc', 'Bài 9', 6, 'Nhà An có một mảnh vườn trồng rau hình chữ nhật có chiều dài ‹60 m› và chiều rộng ‹30 m›. An đã làm một con đường băng ngang qua có dạng một hình bình hành (phần tô đậm) có kích thước như hình vẽ. Hãy tính diện tích con đường và diện tích phần trồng rau nhà An?',
    { anh: ['de_bai9.png'], cb: ['Đọc hình: hình chữ nhật, cạnh trên ghi 60 m, cạnh phải ghi 30 m. Con đường tô xám là hình bình hành có hai cạnh thẳng đứng: một cạnh nằm trên cạnh trái của vườn, từ góc trên trái xuống, ghi 4m; cạnh kia nằm trên cạnh phải của vườn, từ góc dưới phải lên. Hai cạnh còn lại là hai đoạn xiên song song chạy từ trái trên xuống phải dưới.'] }),
  ...ca(2, 'hinh_hoc', 'Bài 10', 6, 'Người ta muốn lát nền một phòng họp hình chữ nhật có chiều rộng ‹6 m›, chiều dài ‹8 m› bằng các viên gạch hình chữ nhật có kích thước ‹30 cm› × ‹40 cm›. Biết mỗi viên gạch giá $12000$ đồng. Hỏi chi phí để lát kín sàn phòng họp đó là bao nhiêu?',
    { cb: ['Đề in "30cm × 40cm": dấu × ở đây chỉ kích thước hai cạnh viên gạch (rộng × dài), giữ như in, không phải dấu nhân trong lời giải.'] }),
  ...ca(2, 'hinh_hoc', 'Bài 11', 6, 'Giáo viên chủ nhiệm lớp giao cho bạn lớp phó chuẩn bị giấy dán tường để trang trí phòng học. Phòng học hình chữ nhật có chiều dài ‹8 m›, chiều rộng ‹6 m› và chiều cao ‹3 m›. Hai cửa ra vào rộng ‹1,5 m› và cao ‹2 m› cùng $5$ ô cửa hình vuông cạnh ‹1 m›. Phòng học không hề có góc gồ ghề hay lỗ hổng nào khác. Bạn lớp phó cần dự tính mua bao nhiêu mét vuông giấy dán tường trang trí cho lớp học?',
    { cb: ['Đề không nói có dán trần nhà hay không; cách hiểu thông dụng là chỉ dán bốn bức tường (trạm soạn nêu rõ cách hiểu).'] }),

  // ── III. MỘT SỐ BÀI TẬP NÂNG CAO (tr.16–17) ──────────────────────────────
  ...ca(3, 'dai', 'Bài 12a', 6, R`Chứng minh rằng $A=1+2+2^2+\dots+2^{119}$ chia hết cho $3$; $7$; $31$; $17$.`),
  ...ca(3, 'dai', 'Bài 12b', 6, R`Chứng minh rằng nếu $\overline{abc}\vdots 7$ thì $(9a+3b+c)\vdots 7$.`, { cb: [CHIA_HET] }),
  ...ca(3, 'dai', 'Bài 13a', 7, 'Chứng minh rằng các cặp sau đây là nguyên tố cùng nhau, với mọi số tự nhiên $n$:\n$n+3$ và $n+4$'),
  ...ca(3, 'dai', 'Bài 13b', 7, 'Chứng minh rằng các cặp sau đây là nguyên tố cùng nhau, với mọi số tự nhiên $n$:\n$2n+5$ và $3n+7$'),
  ...ca(3, 'dai', 'Bài 14a', 7, 'Tìm tất cả các số nguyên $n$, biết:\n$4n+23$ chia hết cho $2n+3$.'),
  ...ca(3, 'dai', 'Bài 14b', 7, 'Tìm tất cả các số nguyên $n$, biết:\n$3n+11$ chia hết cho $n-3$.'),
  ...ca(3, 'dai', 'Bài 15', 7, R`Tìm tất cả các cặp số tự nhiên $(a,b)$ sao cho $\text{ƯCLN}(a,b)=6$ và $a+b=72$.`),
  ...ca(3, 'dai', 'Bài 16', 7, 'Tìm số nguyên tố $p$ sao cho $p+4$ và $p+8$ là các số nguyên tố.'),
  ...ca(3, 'dai', 'Bài 17a', 8, 'Tìm tất cả các cặp số nguyên $(x,y)$ sao cho:\n$(2x+1).(y-2)=12$'),
  ...ca(3, 'dai', 'Bài 17b', 8, 'Tìm tất cả các cặp số nguyên $(x,y)$ sao cho:\n$2xy-y+6x=18$'),
  ...ca(3, 'dai', 'Bài 18a', 8, R`Chứng minh rằng các số sau không thể là số chính phương:
$2.2^n-9$ $(n\in\mathbb{N})$`),
  ...ca(3, 'dai', 'Bài 18b', 8, 'Chứng minh rằng các số sau không thể là số chính phương:\n$23478981$'),
]

dung({
  MA: 'TM-CKI-2026',
  TEN: 'Đề cương ôn tập cuối học kì 1 Toán 6 năm 2026-2027 — THCS Tây Mỗ, Hà Nội',
  NGUON: 'le',
  FILE: 'Toán-6.Tây-Mỗ.pdf',
  PHAN, CAU, LV, HERE, NAM: 2026,
})
