// Bản đồ Đại 6 HK2 SAU KHI THÙY DUYỆT (19/12). Nguồn duy nhất cho trang.mjs, tong.mjs và lượt ghi ERP sau này. Không đụng DB.
// Dạng đang có trên ERP: ['NDB…'] giữ nguyên, ['NDB…', tên mới, mô tả mới] là sửa. Dạng thêm: ['PSX-…', tên, mô tả]. null = giữ như ERP.
export const PHAN_SO = [
  { ten: 'Tính chất cơ bản của phân số', nhom: [
    { ma: 'NNB02415', dang: [
      ['NDB04040', 'Tính chất cơ bản của phân số', 'Những thứ cơ bản nhất của phân số: số nào là phân số; phân số bằng nó khi nhân hoặc chia cả tử và mẫu cho cùng một số, điền số thích hợp, đổi mẫu âm thành mẫu dương; số đối, số nghịch đảo của một phân số. Không có ẩn, không có phép tính.'],
      ['NDB04041']] },
    { ma: 'NNB02417', dang: [['NDB04048'], ['NDB04049'], ['NDB04050'], ['NDB04052']] },
    { ma: 'NNB02418', dang: [['NDB04053'], ['NDB04054']] },
    { ma: 'NNB02416', dang: [['NDB04043'], ['NDB04044'], ['NDB04045'], ['NDB04047']] },
    { ma: 'NNB02419', dang: [['NDB04055'], ['NDB04056'], ['PSX-11', 'Đổi đơn vị đo bằng phân số, hỗn số', 'Viết số phút theo giờ, đổi giờ, héc-ta viết bằng phân số ra đơn vị nhỏ hơn. Chỉ đổi đơn vị, không có bài toán kèm theo.']] } ] },
  { ten: 'Tính toán phân số', nhom: [
    { ma: 'NNB02420', dang: [
      ['NDB04057', null, 'Cộng, trừ hai hay ba phân số (cùng mẫu hoặc khác mẫu), tử và mẫu đều là số nguyên cụ thể; không chứa hỗn số, số nguyên hay phép nhân chia. Có từ hai cặp nhóm được, hoặc nhóm ra số nguyên thì là Tính thuận tiện cộng - trừ.'],
      ['NDB04058'], ['NDB04059'], ['NDB04060']] },
    { ma: 'NNB02421', dang: [
      ['NDB04061', null, 'Biểu thức gồm nhiều phép cộng, trừ, nhân, chia phân số (có thể kèm số nguyên, hỗn số, luỹ thừa của phân số) và không có dấu ngoặc bao phép tính: tính luỹ thừa trước, rồi nhân chia, rồi cộng trừ.'],
      ['NDB04062']] },
    { ma: 'NNB02422', dang: [
      ['NDB04063', null, 'Biểu thức chỉ gồm cộng, trừ nhiều phân số; có từ hai cặp nhóm được (cùng mẫu), hoặc nhóm ra số nguyên, bằng giao hoán, kết hợp. Không có phép nhân giữa các phân số.'],
      ['NDB04064'], ['NDB04066'], ['NDB04067']] },
    { ma: 'NNB02423', dang: [['NDB04068', null, 'Bài toán có lời văn chỉ cần cộng, trừ, nhân, chia phân số: phần quãng đường còn lại, chia phần của cả đơn vị. Làm chung công việc, vòi nước, chuyển động thì ở Toán thực tế tổng hợp.']] } ] },
  { ten: 'Tìm x phân số', nhom: [
    { ma: 'NNB02424', dang: [['NDB04069', null, 'Tìm $x$ khi $x$ là số hạng của phép cộng ($x+a=b$) hoặc là số bị trừ ($x-a=b$), các số còn lại là phân số; kể cả câu chỉ cần tính vế phải như $x=\\dfrac{1}{7}+\\dfrac{4}{5}$.'], ['NDB04070'], ['NDB04071']] },
    { ma: 'NNB02425', dang: [['NDB04072']] },
    { ma: 'NNB02426', dang: [['NDB04073'],
      ['NDB04074', 'Tích có x là số hạng hoặc số bị trừ', 'Nhóm chứa $x$ (tích hoặc thương có $x$, kể cả $a:x$) là số hạng hoặc số bị trừ của phép cộng, trừ còn lại, như $\\dfrac{3}{4}.x+\\dfrac{1}{2}=\\dfrac{7}{8}$ hay $x:\\dfrac{2}{3}-\\dfrac{1}{4}=\\dfrac{1}{12}$.'],
      ['NDB04075', 'Tích có x là số trừ', 'Nhóm chứa $x$ (tích hoặc thương có $x$, kể cả $a:x$) là số trừ của phép trừ, như $\\dfrac{5}{6}-\\dfrac{2}{3}.x=\\dfrac{1}{3}$ hay $2-x:\\dfrac{3}{5}=\\dfrac{1}{2}$.'],
      ['NDB04077'], ['PSX-5', 'Tìm x có luỹ thừa với phân số', '$\\left(x-\\dfrac12\\right)^2=\\dfrac14$; $\\left(\\dfrac23\\right)^x=…$: đưa về hai luỹ thừa cùng số mũ hoặc cùng cơ số.']] },
    { ma: 'NNB02427', dang: [['NDB04076', 'Tìm số nguyên x nằm giữa hai phân số', 'Tìm số nguyên (hoặc số tự nhiên) $x$ thoả mãn một so sánh: $x$ đứng riêng giữa hai phân số ($a<x<b$), $x$ ở tử hoặc mẫu của phân số cần so sánh, hoặc đi cùng một phép cộng, trừ ($x+a<b$). Có thể phải quy đồng trước.']] } ] },
  { ten: 'Hai bài toán về phân số', nhom: [
    { ma: 'NNB02428', dang: [['NDB04078']] }, { ma: 'NNB02429', dang: [['NDB04079']] },
    { ma: 'NNB02430', dang: [['NDB04080'], ['NDB04081'],
      ['PSX-TTa', 'Toán thực tế nhiều bước: biết cả, tìm từng phần', 'Biết số lượng cả tổng, lần lượt tính từng phần theo phân số của cả tổng hoặc của phần còn lại, rồi phần cuối.'],
      ['PSX-TTb', 'Toán thực tế nhiều bước: biết một phần, tìm cả', 'Biết số lượng của một phần hoặc phần cuối cùng (đọc nốt, bán nốt), phải tìm phân số ứng với phần đó rồi tìm cả tổng.'],
      ['NDB04082', null, 'Bài toán lời văn nhiều bước còn lại: phần này bằng mấy phần của phần kia, phải tính phần này rồi mới ra phần kia; làm chung công việc, vòi nước chảy; chuyển động có thời gian viết thành phân số của giờ.']] } ] },
  { ten: 'Nâng cao', nhom: [
    { ma: 'NNB02431', ten: 'Dãy phân số', dang: [['NDB04083'],
      ['NDB04084', null, 'Dãy tổng như dạng chuẩn nhưng tử NHỎ HƠN hiệu hai thừa số ở mẫu, như $\\dfrac{1}{1.3}+\\dfrac{1}{3.5}+\\dots+\\dfrac{1}{97.99}$: nhân thêm để tử bằng hiệu. Kể cả dãy $\\dfrac{1}{1.21}+\\dfrac{1}{2.22}+\\dots$ và bài hỏi tỉ số của hai dãy như vậy.'],
      ['NDB04085'], ['NDB04086'], ['NDB04087'],
      ['NDB04088', 'Dãy phân số bình phương', 'Dãy tổng có mẫu là bình phương: $\\dfrac{1}{2^2}+\\dfrac{1}{3^2}+\\dots+\\dfrac{1}{100^2}$, $\\dfrac{3}{4}+\\dfrac{8}{9}+\\dfrac{15}{16}+\\dots$, $\\dfrac{3}{1^2.2^2}+\\dfrac{5}{2^2.3^2}+\\dots$. Thường bắt chứng minh lớn hơn, nhỏ hơn một số hoặc không phải số tự nhiên: so từng số hạng với dãy hiệu - tích.'],
      ['PSX-LT', 'Dãy phân số có mẫu liên tiếp', '$\\dfrac{1}{31}+\\dfrac{1}{32}+\\dots+\\dfrac{1}{60}$, $\\dfrac{3}{10}+\\dfrac{3}{11}+\\dots+\\dfrac{3}{14}$, $1-\\dfrac{1}{2}+\\dfrac{1}{3}-\\dfrac{1}{4}+\\dots$: chia thành nhóm, so cả nhóm với số hạng lớn nhất, nhỏ nhất.'],
      ['PSX-10', 'Dãy luỹ thừa cùng cơ số có tử không đổi', 'Tổng hoặc hiệu $\\dfrac1a+\\dfrac1{a^2}+\\dfrac1{a^3}+\\dots$, $\\dfrac1a-\\dfrac1{a^2}+\\dfrac1{a^3}-\\dots$: nhân cả dãy với cơ số (hoặc bình phương cơ số) rồi cộng, trừ để thu gọn.'],
      ['PSX-2', 'Dãy phân số có tổng tử và mẫu không đổi', '$\\dfrac{1}{499}+\\dfrac{2}{498}+\\dots+\\dfrac{499}{1}$: cộng thêm 1 vào mỗi phân số để các tử bằng nhau, thường hỏi tỉ số với dãy $\\dfrac12+\\dfrac13+\\dots+\\dfrac1{500}$. Kể cả dãy có hiệu mẫu và tử không đổi.'],
      ['PSX-8', 'Dãy phân số dạng tích sóng đôi', '$\\left(1-\\dfrac13\\right)\\left(1-\\dfrac16\\right)\\dots$, $\\dfrac34.\\dfrac89.\\dfrac{15}{16}\\dots$: viết tử và mẫu thành tích rồi tách thành hai dãy tích để rút gọn.']] },
    { ma: 'NNB02432', dang: [['NDB04089', null, 'So sánh hai phân số mà tử và mẫu hơn kém nhau cùng một số: tách thành $1\\pm\\dfrac{c}{d}$, như $\\dfrac{2023}{2024}$ và $\\dfrac{2024}{2025}$, $\\dfrac{n}{n+3}$ và $\\dfrac{n+1}{n+4}$, $\\dfrac{7^{10}+1}{7^{10}-1}$ và $\\dfrac{7^{10}-1}{7^{10}-3}$.'], ['NDB04090']] },
    { ma: 'NNB02433', dang: [['PSX-TG', 'Chứng minh phân số tối giản', 'Chứng minh $\\dfrac{an+b}{cn+d}$ tối giản với mọi số tự nhiên (số nguyên) $n$: gọi $d$ là ước chung của tử và mẫu rồi suy ra $d=1$.'],
      ['NDB04092', 'Tìm số tự nhiên để phân số rút gọn được', null], ['NDB04091', 'Tìm số nguyên để phân số có giá trị nguyên', null], ['PSX-6', 'Tìm n để phân số lớn nhất, nhỏ nhất', 'Tìm số nguyên để $\\dfrac{an+b}{cn+d}$, hoặc phân số có mẫu dạng $(x+3)^2+1$, đạt giá trị lớn nhất hoặc nhỏ nhất.']] },
    { ma: 'NNB02434', dang: [['NDB04093', null, 'Tìm một ẩn $x$ mà sau khi biến đổi đưa về tích bằng $0$: đã cho sẵn tích (như $\\left(x-\\dfrac{1}{2}\\right)\\left(x+\\dfrac{2}{3}\\right)=0$, kể cả có số thập phân, phần trăm); hoặc $x$ ở nhiều số hạng cần đặt thừa số chung.'], ['NDB04094']] },
    { ma: 'NNB02435', dang: [['NDB04095']] },
    { ma: 'PSX-N', ten: 'Các bài toán nâng cao khác', dang: [['PSX-K', 'Các bài toán nâng cao khác', 'Bài khó không khớp dạng nào ở trên: cộng thêm 1 vào mỗi phân số rồi tìm $x$, phân số có tử và mẫu cùng cấu trúc, tìm số để tích hoặc thương là số tự nhiên, tỉ số thay đổi khi thêm bớt, dãy luỹ thừa có tử thay đổi.']] } ] } ]
// Dạng ERP bỏ khỏi bản đồ ⇒ dạng nhận. Lúc duyệt cả ba chưa có câu, đề xuất hay lịch sử nào (soát 146 cột, 19/12).
export const BO = { NDB04042: 'NDB04040', NDB04046: 'NDB04089', NDB04051: 'NDB04076' }
// Gộp mã lúc đếm câu. NDB01328 (Số nguyên) và NDB00391 (Tính chia hết) VẪN GIỮ ở học kì 1: Thùy "thi ở cả kì 1 và 2 nên phải có ở cả 2 chủ đề".
export const GOP_PS = { ...BO, NDB01328: 'NDB04091', NDB00391: 'PSX-TG', 'PSX-7': 'NDB04082', 'PSX-12': 'NDB04082' }
// Đổi chỗ từng câu: [dạng cũ, dạng mới, mã câu]. Đọc từng câu 19/12.
const l = s => s.trim().split(/\s+/)
export const THAY = [
  ['PSX-1', 'NDB04088', l('B081-08.020 B082-05.019 B085-04.122 B085-05.057 c038.16 c059.15 m018.17 n22.73 n23.30 n26.53 n27.51 n29.25 n32.43 n35.21 n35.111 n37.43 n38.57 n40.20 c153.13 vNTT02.52 pt001.89 pt001.102 g075.16 g233.16 g250.17 n06.15')],
  ['PSX-1', 'PSX-LT', l('B082-06.015 B086-03.032 B086-03.034 n27.50 n28.32 n31.60 n33.87 n33.88 n35.122 n37.42 n39.61 c109.18 c160.14 nt001.84 g042.17 g092.13 g135.17 g181.14 n17.7 n19.68 n21.96')],
  ['PSX-1', 'PSX-10', l('n41.8')], ['PSX-1', 'NDB04086', l('n21.120')],
  ['PSX-1', 'PSX-K', l('B086-03.033 B086-06.056 pt001.96 g014.15 g228.17 n20.73 n07.16 n11.13 n21.98')],
  ['PSX-10', 'PSX-K', l('c032.14 n32.42 c124.13 g200.9')],
  ['PSX-2', 'NDB04084', l('B086-01.077 c093.9 n32.41 vVH02.15 vPT02.60 vNTT02.53 pt001.87')], ['PSX-2', 'NDB04085', l('n23.29')], ['PSX-2', 'NDB04086', l('n29.44')], ['PSX-2', 'PSX-K', l('B086-01.074')],
  ['STP-D2.1', 'STP-D3.1', l('c013.15 c097.8 n28.54 n35.23 c134.18 c165.16 d017.14 d146.13 vLTV02.12 g187.12 xBT.1 xTO.1 n18.73 n21.77 n21.78')],
  ['STP-D2.2', 'STP-D3.7', l('B085-04.101 n28.13 n30.42 n35.40 n40.17 pt001.86 nt001.23 xBT.1 n21.71 n21.129')],
]
