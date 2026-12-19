// Sửa chữ nhỏ của đề gốc, không đổi số liệu: chữ "các … sau" mà chỉ có một biểu thức, nhãn "a)" / "1)" lẻ của câu tách ra, ngày tháng, lỗi gõ.
// [mã câu, chữ trong đề (sau sachDe), chữ sửa] — không thấy chữ cần sửa thì báo lỗi
const LOP13 = '(học sinh lớp 6A$13$ làm cả $2$ câu, học sinh các lớp còn lại chọn một trong hai câu)\n'
const DOI = [
  ['n33.83', 'các tổng sau', 'tổng sau'], ['n34.65', 'các phân số sau', 'phân số sau'], ['n34.70', 'các phân số sau', 'phân số sau'],
  ['c032.2', 'rút gọn phân $', 'rút gọn phân số $'], ['B085-04.104', '$1$ số cây', 'một số cây'], ['B085-04.104', '$160$ cây, Tính', '$160$ cây. Tính'],
  ['n32.35', '$1$ số quả', 'một số quả'], ['B086-02.086', 'chuồng A và\nB. Sau', 'chuồng A và B. Sau'], ['n38.55', ' $(x\\in\\mathbb{Z})$', '.'],
  ['n36.32', 'Tìm $x$', 'Tìm số nguyên $x$'], ['n36.33', 'Tìm $x$', 'Tìm số nguyên $x$'], ['vNTT02.44', 'Tìm $x$', 'Tìm số nguyên $x$'],
  ['n33.76', 'trong ngày (I); ngày (II)', 'trong ngày I và ngày II'], ['n33.76', 'Ngày (I) ', 'Ngày I '], ['n33.76', 'Ngày (II) ', 'Ngày II '], ['n33.76', 'Ngày (III) ', 'Ngày III '],
  ['c066.11', 'sau khi bác', 'Sau khi bác'], ['c066.11', 'để bán .', 'để bán.'], ['B085-07.148', 'Hỏi Hà số tiền', 'Hỏi số tiền'], ['c089.14', 'số phần thanh long', 'số quả thanh long'],
  ['g250.8', 'A. 20g', 'A. $20$ g'], ['g135.16', 'Covid$-19$', 'Covid-19'], ['c139.6', '\\ ;\\ ', '\\ '], ['c139.6', 'sắp xếp theo thứ tự từ lớn đến bé.', 'sắp xếp theo thứ tự từ lớn đến bé là:'], ['g195.7', '$2026$.$9$', '$2026{,}9$'],
  ['n35.99', 'dự định mau', 'dự định mua'], ['n26.39', '$1$,3g', '$1{,}3$ g'], ['n35.95', 'bạn cao nhất hơn hơn thấp nhất', 'bạn cao nhất hơn bạn thấp nhất'], ['n35.95', 'cao nhất? bạn nào', 'cao nhất? Bạn nào'], ['n35.96', 'hơn thành thứ nhất', 'hơn thanh thứ nhất'],
  ['m018.6', 'A. $1$ dm\n', 'A. $1\\text{ dm}$\n'], ['m018.6', 'B. $1$ dm$^2$', 'B. $1\\text{ dm}^2$'], ['m018.6', '$0{,}1$ dm$^2$', '$0{,}1\\text{ dm}^2$'], ['m018.6', '$10$ dm$^2$', '$10\\text{ dm}^2$'],
  ['n32.36', 'Sô cây', 'Số cây'], ['g195.15', '\nTính tỉ số', '\nc, Tính tỉ số'], ['g195.15', 'Hỏi\n', 'Hỏi:\n'], ['n32.37', 'học sinh$10$', 'học sinh: $10$'], ['n32.37', 'học sinh lớp $11$', 'học sinh khối $11$'],
  ['n35.104', 'phải bao nhiêu tiền', 'phải trả bao nhiêu tiền'], ['pt001.84', 'đều giải trả', 'đều phải trả'], ['g014.1', 'học sinh lớp $6$ đều', 'học sinh lớp 6G đều'], ['g014.1', 'D. Năm câu', 'D. Bốn câu'],
  ['n11.5', '$^0$C', '°C'], ['n11.5', 'số liệu trên\n', 'số liệu trên?\n'], ['pt001.91', ' a) A là', ' $A$ là'], ['vNTT02.54', ' a. Tìm', ' Tìm'], ['vNBK02.72', ' b. Tìm', ' Tìm'], ['vNBK02.72', 'để B đạt', 'để $B$ đạt'],
  ['n26.49', 'để B đạt', 'để $B$ đạt'], ['n26.49', 'nhất của B với $x\\in N^*$', 'nhất của $B$ với $x\\in\\mathbb{N}^*$.'], ['n35.110', 'số tự nhiên a, b', 'số tự nhiên $a$, $b$'], ['c153.13', 'tỏ rằng S', 'tỏ rằng $S$'], ['n21.120', 'A > B', '$A>B$'],
  ['vPX02.16', 'biểu thức A', 'biểu thức $A$'], ['n06.15', 'sánh A', 'sánh $A$'], ['g046.13', 'phân số A và B', 'phân số $A$ và $B$'], ['g046.13', ';B=', '$ và $B='], ['n02.18', 'phân số A là', 'phân số $A$ là'], ['c032.14', 'sánh S', 'sánh $S$'],
  ['n36.12', '275g', '$275$ g'], ['vPT02.33', 'Dạng $2$. Toán tìm $x$. ', ''], ['n36.17', '01/$2011$', '01/2011'], ['vVH02.14', '$01$ trong $04$ mức', 'một trong bốn mức'],
  ['c160.13', LOP13, ''], ['c160.14', LOP13, ''], ['g162.14', '(đề in "Câu $5$", phần tự luận) ', ''], ['g147.16', '(đề in "Bài $4$: Bài $3$. ($1$ điểm)") ', ''],
  ['B085-07.196', 'chung cư $1$ gia đình', 'chung cư, một gia đình'], ['B085-07.196', 'của họ $-1', 'của họ là $-1'],
  ['n22.66', 'đồng . Hỏi', 'đồng. Hỏi'], ['n18.74', 'vinfast', 'VinFast'], ['n28.33', 'đoạn thẳng AB = $2$ dm và CD = $15$ cm', 'đoạn thẳng $AB=2$ dm và $CD=15$ cm'], ['n28.33', 'CD và AB', '$CD$ và $AB$'],
  ['n21.107', 'Câu hỏi:\n', ''], ['n21.107', '$.$000$.$000$', '\\,000\\,000$'], ['vLS02.7', 'trong hình bên', 'dưới đây'], ['vLS02.7', '6A$1$; 6A$2$; 6A$3$; 6A$4$', '6A1; 6A2; 6A3; 6A4'], ['vLS02.7', 'lớp 6A$1$', 'lớp 6A1'],
  ['g228.15', '“ Toàn', '“Toàn'], ['n21.71', 'học kỳ II', 'học kì II'], ['B082-04.021', ' kg... và', ' kg, … và'], ['n30.42', 'Tỉnh tỉ', 'Tính tỉ'], ['n30.42', 'tỉ số %', 'tỉ số phần trăm'], ['n30.42', 'quý I và quý II?', 'quý I và quý II? (Làm tròn đến hàng phần mười.)'], ['n30.42', 'quý I nhiều thành viên mới hơn', 'quý I nhiều hơn'],
  ['xTO.2', 'biểu đồ ở hình trên', 'biểu đồ trên'], ['xTO.2', 'ở hình dưới đây', 'dưới đây'], ['n11.12', 'ở hình dưới đây', 'dưới đây'], ['n11.12', 'ở hình trên', 'trên'], ['c059.14', 'như hình bên', 'trong biểu đồ sau'], ['n22.20', 'biểu đồ kép như hình sau', 'biểu đồ cột kép sau'], ['vLTV02.13', 'ở hình bên', 'dưới đây'],
  ['g055.14', 'ghi lại kết màu', 'ghi lại màu'], ['B085-08.020', 'bóng từ hộp\n', 'bóng từ hộp.\n'], ['n29.24', 'Cho biểu đồ sau', 'Cho biểu đồ sau:'],
]
export const chuan = (m, de) => {
  let s = de
  for (const [k, a, b] of DOI) if (k === m) { if (!s.includes(a)) throw Error(`${m} không có "${a}"`); s = s.replaceAll(a, () => b) }
  const NHAN = /^(?:\(?[a-h]|\$\d\$)\) /gm; if ((s.match(NHAN) ?? []).length === 1) s = s.replace(NHAN, '') // nhãn lẻ
  const than = s.split(/\n(?=[A-D]\. )/)[0], bieu = (than.match(/\$/g) ?? []).length / 2
  if (bieu <= 1 && !/;/.test(than.split('$')[1] ?? '') && !/Trong các/.test(than)) s = s.replace(/các (phân số|biểu thức|phép tính|hỗn số)(?= ?(sau|thích hợp|\(|:|\$))/i, (k, a) => (/^C/.test(k) ? a[0].toUpperCase() + a.slice(1) : a))
  s = s.replace(/: [ab]\) (?=\$)/, ': ').replace(/^Cộng phân số sau/, 'Tính')
  s = s.replace(/(\d{1,2}(?:\/\d{1,2})?)\/\$(\d{1,4})\$/g, '$1/$2').replace(/…\.+|\.{4,}|…{2,}\.*/g, '…').replace(/…(?=[\p{L}$])/gu, '… ').replace(/(\$-?\d[^$]*\$)(km|kg|cm|dm|m|g)(?![\p{L}])/gu, '$1 $2').replace(/\$ ;\s*$/, '$.')
  return s.replace(/hợp lý/g, 'hợp lí').replace(/Hàng ngày/g, 'Hằng ngày').replace(/ki-lô-mét/g, 'kilômét')
}
