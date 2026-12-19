// ĐỀ XUẤT cây bốn tầng cho hai chủ đề lớp 6 HK2 chưa có trong bản đồ. Mã là MÃ TẠM (STP…, DL…), DB cấp mã thật khi Thùy duyệt.
// Mỗi dạng: [mã, tên, nhận biết (sẽ là mo_ta), ranh giới với dạng khác]
export const CHU_DE = [
{ ma: 'STP', ten: 'Số thập phân', sgk: 'Chương VII', sau: 'Phân số', chuyen_de: [
  { ten: 'Số thập phân và thứ tự', nhom: [
    { ma: 'STP-A1', ten: 'Nhận biết số thập phân', dang: [
      ['STP-A1.1', 'Đổi qua lại giữa phân số, số thập phân, phần trăm', 'Viết phân số, hỗn số thành số thập phân hoặc ngược lại; viết phần trăm thành phân số, số thập phân hoặc ngược lại ($25\\%=\\dfrac14=0{,}25$), kể cả số âm. Chỉ đổi cách viết, không có phép tính.', 'Tính tỉ số phần trăm của hai số cho trước thì ở STP-D1.3.'],
      ['STP-A1.4', 'Số đối của số thập phân, phần nguyên, phần thập phân', 'Hỏi số đối của một số thập phân, số thập phân âm hay dương, phần nguyên, phần thập phân, chữ số ở một hàng.', ''] ] },
    { ma: 'STP-A2', ten: 'So sánh số thập phân', dang: [
      ['STP-A2.1', 'So sánh hai số thập phân', 'So sánh hai số thập phân, chọn khẳng định so sánh đúng hoặc sai; tìm chữ số, số nguyên nằm giữa hai số thập phân cho trước ($-1{,}5<x<3{,}2$); kể cả số âm.', ''],
      ['STP-A2.2', 'Sắp xếp, tìm số lớn nhất, nhỏ nhất', 'Cho từ ba số thập phân trở lên (có thể lẫn phân số, số nguyên), sắp theo thứ tự hoặc chọn số lớn nhất, nhỏ nhất; kể cả lời văn so thành tích, nhiệt độ.', ''] ] },
    { ma: 'STP-A3', ten: 'Làm tròn và ước lượng', dang: [
      ['STP-A3.1', 'Làm tròn số đến một hàng cho trước', 'Cho sẵn một số, làm tròn đến hàng đơn vị, phần mười, phần trăm… (kể cả số âm, số nguyên lớn).', ''],
      ['STP-A3.2', 'Tính rồi làm tròn, ước lượng kết quả', 'Phải làm một phép tính (thường là phép chia, trung bình cộng, phần trăm) rồi mới làm tròn kết quả; hoặc làm tròn các số trước để ước lượng "khoảng bao nhiêu", "có đủ tiền không".', ''] ] } ] },
  { ten: 'Tính toán số thập phân', nhom: [
    { ma: 'STP-B1', ten: 'Tính toán cơ bản', dang: [
      ['STP-B1.1', 'Cộng, trừ số thập phân', 'Chỉ có phép cộng, trừ, toàn số thập phân và số nguyên, không có cách nhóm nhanh; kể cả số âm.', 'Nhóm được ra số tròn thì ở STP-B3.1.'],
      ['STP-B1.2', 'Nhân, chia số thập phân', 'Một phép nhân hoặc một phép chia (hoặc chỉ nhân và chia) số thập phân; kể cả số âm, nhân chia với $10; 100; 0{,}1$.', ''] ] },
    { ma: 'STP-B2', ten: 'Thứ tự thực hiện phép tính', dang: [
      ['STP-B2.1', 'Thứ tự thực hiện phép tính số thập phân', 'Phối hợp nhân chia với cộng trừ, có hoặc không có ngoặc, toàn số thập phân và số nguyên, có thể có luỹ thừa.', 'Bỏ ngoặc để nhóm ra số tròn thì ở STP-B3.1.'] ] },
    { ma: 'STP-B3', ten: 'Tính thuận tiện', dang: [
      ['STP-B3.1', 'Nhóm số hạng có tổng, hiệu tròn', 'Tổng, hiệu nhiều số thập phân, nhóm (có thể phải bỏ ngoặc) để được số tròn hoặc bằng $0$.', ''],
      ['STP-B3.2', 'Đặt thừa số chung', 'Tổng hoặc hiệu các tích có thừa số thập phân chung, kể cả thừa số chung ẩn ($4{,}7$ và $-4{,}7$, $2{,}5$ và $25$).', ''],
      ['STP-B3.3', 'Nhóm thừa số có tích tròn', 'Tích nhiều thừa số, nhóm cặp $4 . 0{,}25$; $8 . 0{,}125$; $2 . 0{,}5$… để được số tròn.', ''] ] },
    { ma: 'STP-B4', ten: 'Biểu thức lẫn phân số, số thập phân, phần trăm', dang: [
      ['STP-B4.1', 'Đổi về cùng một dạng số rồi tính', 'Biểu thức có số thập phân hoặc phần trăm đi cùng phân số, hỗn số; phải đổi về cùng dạng rồi tính theo thứ tự.', 'Chỉ có phân số, hỗn số, số nguyên thì ở chủ đề Phân số.'],
      ['STP-B4.2', 'Đổi rồi tính thuận tiện', 'Như STP-B4.1 nhưng sau khi đổi thì nhóm được các số cùng mẫu, số tròn hoặc có thừa số chung ($0{,}75=\\dfrac34=75\\%$).', ''] ] },
    { ma: 'STP-B5', ten: 'Toán thực tế', dang: [
      ['STP-B5.1', 'Toán thực tế với phép tính số thập phân', 'Lời văn mà dữ kiện là số thập phân, chỉ cần cộng, trừ, nhân, chia (tiền hàng, khối lượng, độ dài, chu vi, diện tích, quãng đường); không có tỉ số hay phần trăm.', 'Trọng tâm là làm tròn thì ở nhóm STP-A3.'] ] } ] },
  { ten: 'Tìm x số thập phân', nhom: [
    { ma: 'STP-C1', ten: 'Tìm x cơ bản', dang: [
      ['STP-C1.1', 'Tìm x trong phép cộng, trừ', '$x$ là số hạng, số bị trừ hoặc số trừ; các số là số thập phân, vế kia có thể là biểu thức số tính trước.', ''],
      ['STP-C1.2', 'Tìm x trong phép nhân, chia', '$x$ là thừa số, số bị chia hoặc số chia; các số là số thập phân, vế kia có thể là biểu thức số tính trước.', ''] ] },
    { ma: 'STP-C2', ten: 'Tìm x nhiều bước', dang: [
      ['STP-C2.1', 'Tìm x nhiều bước không có ngoặc', '$a.x+b=c$, $b-a.x=c$, $x:a-b=c$ với số thập phân, $x$ không nằm trong ngoặc.', ''],
      ['STP-C2.2', 'Tìm x trong ngoặc', '$x$ nằm trong ngoặc, các số là số thập phân.', ''] ] },
    { ma: 'STP-C3', ten: 'Tìm x lẫn phân số, số thập phân, phần trăm', dang: [
      ['STP-C3.1', 'Đổi về cùng một dạng số rồi tìm x', 'Đẳng thức có số thập phân hoặc phần trăm đi cùng phân số, hỗn số; $x$ xuất hiện một lần.', 'Chỉ có phân số thì ở chủ đề Phân số.'],
      ['STP-C3.2', 'x xuất hiện nhiều lần, đưa x ra làm thừa số chung', '$x$ có ở từ hai số hạng: $x+25\\%.x=10$; $0{,}6x-0{,}2x=…$.', ''] ] } ] },
  { ten: 'Tỉ số và tỉ số phần trăm', nhom: [
    { ma: 'STP-D1', ten: 'Tỉ số, tỉ số phần trăm của hai số', dang: [
      ['STP-D1.1', 'Tỉ số của hai số', 'Viết hoặc tính tỉ số của hai số hoặc hai số lượng đã cùng đơn vị.', ''],
      ['STP-D1.2', 'Tỉ số của hai đại lượng khác đơn vị đo, tỉ lệ xích', 'Phải đổi hai đại lượng về cùng đơn vị ($\\dfrac35$ giờ và $48$ phút) rồi mới lập tỉ số, kể cả tỉ số phần trăm; tỉ lệ xích của bản đồ, khoảng cách thật, khoảng cách trên bản đồ.', ''],
      ['STP-D1.3', 'Tỉ số phần trăm của hai số', 'Biết hai số (hoặc tính được ngay hai số), tìm $a$ bằng bao nhiêu phần trăm của $b$; kể cả lời văn.', 'Lấy số liệu từ bảng, biểu đồ thì ở DL-A5.1.'] ] },
    { ma: 'STP-D2', ten: 'Hai bài toán về tỉ số phần trăm', dang: [
      ['STP-D2.1', 'Tìm giá trị phần trăm của một số', 'Biết cả, tìm $m\\%$ của nó (phép nhân); một bước, kể cả lời văn một bước.', ''],
      ['STP-D2.2', 'Tìm một số khi biết giá trị phần trăm của nó', 'Biết $m\\%$ của một số bằng $a$, tìm số đó (phép chia); một bước, kể cả lời văn một bước.', ''] ] },
    { ma: 'STP-D3', ten: 'Toán thực tế về phần trăm', dang: [
      ['STP-D3.1', 'Chia nhóm, phần còn lại có phần trăm', 'Đã biết cả tổng, chia thành các phần theo phân số, phần trăm; hỏi từng phần, phần còn lại, tỉ số phần trăm giữa các phần.', 'Chỉ có phân số, không hỏi phần trăm thì ở Phân số NDB04082.'],
      ['STP-D3.7', 'Biết một phần, tìm cả rồi tính các phần khác', 'Chưa biết tổng: cho số lượng của một phần, phần trăm hoặc phân số của các phần, phải tìm tổng trước.', 'Một bước tìm cả thì ở STP-D2.2.'],
      ['STP-D3.2', 'Mua bán: giảm giá, tăng giá, thuế, lãi, lỗ', 'Mua bán có giảm giá, khuyến mại, tăng giá, thuế; hoặc có giá vốn và giá bán: tính số tiền phải trả, giá gốc, tiền lãi, phần trăm lãi.', ''],
      ['STP-D3.4', 'Lãi suất gửi tiết kiệm', 'Gửi hoặc vay ngân hàng theo lãi suất: tính tiền lãi, cả vốn lẫn lãi, lãi suất.', ''],
      ['STP-D3.6', 'Bài toán phần trăm khó khác', 'Tăng giảm phần trăm liên tiếp, số học sinh chuyển đi đến làm tỉ số đổi, so hai cách mua xem cách nào lợi hơn, nồng độ, phơi khô.', ''] ] } ] } ] },
{ ma: 'DL', ten: 'Dữ liệu và xác suất thực nghiệm', sgk: 'Chương IX', sau: 'Số thập phân', chuyen_de: [
  { ten: 'Thu thập và biểu diễn dữ liệu', nhom: [
    { ma: 'DL-A1', ten: 'Thu thập và phân loại dữ liệu', dang: [
      ['DL-A1.1', 'Thu thập, phân loại dữ liệu, dữ liệu không hợp lí', 'Dữ liệu là số liệu hay không phải số liệu, chọn cách thu thập (quan sát, hỏi, làm thí nghiệm), nêu đối tượng và tiêu chí thống kê, chỉ ra dữ liệu không hợp lí trong một danh sách hoặc bảng.', ''] ] },
    { ma: 'DL-A2', ten: 'Bảng thống kê', dang: [
      ['DL-A2.2', 'Đọc bảng thống kê', 'Cho sẵn bảng số liệu, trả lời: nhiều nhất, ít nhất, tổng, hơn kém.', ''] ] },
    { ma: 'DL-A3', ten: 'Biểu đồ tranh', dang: [
      ['DL-A3.1', 'Đọc biểu đồ tranh', 'Cho biểu đồ tranh kèm chú giải mỗi biểu tượng ứng với bao nhiêu, đọc số liệu, tính tổng, hơn kém.', ''] ] },
    { ma: 'DL-A4', ten: 'Biểu đồ cột, biểu đồ cột kép', dang: [
      ['DL-A4.1', 'Đọc biểu đồ cột', 'Cho biểu đồ cột (mỗi mục một cột), đọc số liệu, so sánh, tính tổng, hơn kém.', ''],
      ['DL-A4.2', 'Đọc biểu đồ cột kép', 'Cho biểu đồ cột kép (mỗi mục hai cột), đọc, so sánh từng loại, tính tổng, chênh lệch.', ''] ] },
    { ma: 'DL-A6', ten: 'Lập bảng, vẽ biểu đồ', dang: [
      ['DL-A6.1', 'Lập bảng thống kê, vẽ biểu đồ', 'Lập bảng thống kê từ dãy dữ liệu hoặc từ biểu đồ; vẽ hoặc điền tiếp biểu đồ tranh, biểu đồ cột, cột kép từ bảng số liệu.', ''] ] },
    { ma: 'DL-A5', ten: 'Phân tích số liệu', dang: [
      ['DL-A5.1', 'Tính tỉ số, phần trăm, trung bình từ bảng hoặc biểu đồ', 'Đọc số liệu trong bảng hay biểu đồ rồi tính tỉ số, tỉ số phần trăm, hoặc trung bình cộng.', ''] ] } ] },
  { ten: 'Xác suất thực nghiệm', nhom: [
    { ma: 'DL-B1', ten: 'Kết quả có thể và sự kiện', dang: [
      ['DL-B1.1', 'Liệt kê, đếm kết quả có thể', 'Tung đồng xu, gieo xúc xắc, lấy bóng, rút thẻ, kể cả làm hai hành động (tung hai đồng xu): viết tập hợp hoặc đếm các kết quả có thể xảy ra.', ''],
      ['DL-B1.3', 'Sự kiện có xảy ra hay không', 'Cho một kết quả, hỏi sự kiện có xảy ra không; sự kiện chắc chắn, không thể, có thể xảy ra; liệt kê các kết quả để sự kiện xảy ra.', ''] ] },
    { ma: 'DL-B2', ten: 'Tính xác suất thực nghiệm', dang: [
      ['DL-B2.1', 'Biết ngay số lần xảy ra và tổng số lần', 'Đề cho sẵn số lần sự kiện xảy ra và tổng số lần thực hiện, chỉ lập tỉ số. Kể cả bảng có sẵn số lần mà sự kiện ứng với đúng một ô và tổng đã cho; kể cả bài ngược, cho xác suất tìm số lần.', ''],
      ['DL-B2.2', 'Phải trừ để ra số lần xảy ra', 'Đề cho số lần của kết quả kia, phải lấy tổng trừ đi (tung đồng xu biết số lần sấp, hỏi mặt ngửa; ném không trúng; màu còn lại).', ''],
      ['DL-B2.3', 'Phải kiểm đếm hoặc cộng để ra tổng số lần', 'Kết quả ghi thành dãy từng lần phải tự đếm, hoặc bảng không cho tổng số lần nên phải cộng các ô.', ''],
      ['DL-B2.4', 'Sự kiện gồm nhiều kết quả', 'Sự kiện gộp nhiều ô trong bảng: số chấm chẵn, lẻ, nguyên tố, lớn hơn $3$, không phải màu đỏ… phải cộng số lần của các kết quả đó.', ''] ] } ] } ] } ]

// Kiểu câu Phân số mà bản đồ chưa có dạng (mã tạm để trạm ghi cho thống nhất)
export const PS_THIEU = [
  ['PSX-1', 'Đánh giá tổng dãy phân số', 'Chứng minh hoặc so sánh tổng nhiều phân số KHÔNG tính gọn được với một số: so từng số hạng, từng nhóm với số dễ tính (làm trội, làm giảm).'],
  ['PSX-2', 'Tỉ số của hai tổng dãy phân số', 'Tính $\\dfrac AB$ với $A$, $B$ là hai tổng dài, biến đổi $A$ thành bội của $B$.'],
  ['PSX-3', 'Toán thực tế có đại lượng thay đổi', 'Tỉ số là phân số, sau khi thêm, bớt, chuyển đi thì tỉ số đổi; hoặc hiệu và tỉ.'],
  ['PSX-4', 'Biểu thức có tử và mẫu cùng cấu trúc', 'Phân số lớn mà tử và mẫu là tổng các phân số có cùng cấu trúc, đặt thừa số chung ở tử, ở mẫu rồi rút gọn.'],
  ['PSX-5', 'Tìm x có luỹ thừa với phân số', '$\\left(x-\\dfrac12\\right)^2=\\dfrac14$; $\\left(\\dfrac23\\right)^x=…$: đưa về hai luỹ thừa cùng số mũ hoặc cùng cơ số.'],
  ['PSX-6', 'Tìm n để phân số lớn nhất, nhỏ nhất', 'Tìm số nguyên để $\\dfrac{an+b}{cn+d}$, hoặc phân số có mẫu dạng $(x+3)^2+1$, đạt giá trị lớn nhất hoặc nhỏ nhất.'],
  ['PSX-7', 'Toán làm chung công việc, vòi nước', 'Biết mỗi người, mỗi vòi làm một mình trong bao lâu thì xong; mỗi giờ làm được $\\dfrac1a$ công việc rồi cộng, trừ, so sánh.'],
  ['PSX-8', 'Tích dãy phân số có quy luật', '$\\left(1-\\dfrac12\\right)\\left(1-\\dfrac13\\right)…$; $\\dfrac{1.3}{2^2}.\\dfrac{2.4}{3^2}…$: rút gọn chéo cả dãy.'],
  ['PSX-9', 'Luỹ thừa của phân số trong phép tính', 'Biểu thức phân số có luỹ thừa của một phân số $\\left(\\dfrac{-1}{2}\\right)^2$ phải tính trước.'],
  ['PSX-10', 'Tổng dãy luỹ thừa cùng cơ số', 'Tổng $\\dfrac1a+\\dfrac1{a^2}+\\dfrac1{a^3}+\\dots$, tử có thể là $1;2;3;\\dots$: nhân cả tổng với cơ số (hoặc bình phương cơ số) rồi cộng, trừ để thu gọn.'],
  ['PSX-11', 'Đổi đơn vị đo bằng phân số, hỗn số', 'Viết số phút theo giờ, đổi giờ, héc-ta viết bằng phân số ra đơn vị nhỏ hơn. Chỉ đổi đơn vị, không có bài toán kèm theo.'],
  ['PSX-12', 'Toán chuyển động, giờ phút viết thành phân số giờ', 'Biết vận tốc và thời điểm đi, gặp nhau: đổi thời gian ra phân số của giờ rồi tính quãng đường, thời gian.'],
  ['PSX-13', 'Tìm x bằng cách cộng thêm 1 vào mỗi phân số', '$\\dfrac{x+1}{99}+\\dfrac{x+2}{98}+\\dots=-4$: tử và mẫu của mỗi phân số có tổng hoặc hiệu không đổi, cộng hoặc trừ thêm một số vào từng phân số để các tử giống nhau.'],
  ['PSX-14', 'Tìm số để tích, thương với các phân số là số tự nhiên', 'Tìm $a$ để $a.\\dfrac12$, $a.\\dfrac57$ đều là số tự nhiên, hoặc tìm phân số lớn nhất, nhỏ nhất chia được: dùng bội chung của mẫu, ước chung của tử.'],
  ['PSX-K', 'Các bài toán nâng cao khác', 'Bài khó không khớp dạng nào ở trên: cộng thêm 1 vào mỗi phân số rồi tìm $x$, phân số có tử và mẫu cùng cấu trúc, tìm số để tích hoặc thương với các phân số là số tự nhiên, tỉ số thay đổi khi thêm bớt, tìm cặp số $x$, $y$.'],
]
export const DANG = CHU_DE.flatMap(c => c.chuyen_de.flatMap(h => h.nhom.flatMap(n => n.dang.map(d => ({ ma: d[0], ten: d[1], nhan: d[2], khac: d[3], nhom: n.ten, ma_nhom: n.ma, chuyen_de: h.ten, chu_de: c.ten, ma_cd: c.ma })))))
// Gộp dạng nhỏ (Thùy 19/12: dữ liệu quá dễ thì gộp dạng nhỏ lại; câu khó không có dạng hợp thì vào "Các bài toán nâng cao khác", không mở dạng riêng cho vài câu). Mã cũ trạm đã ghi ⇒ mã đang dùng.
export const GOP = {
  'STP-A1.2': 'STP-A1.1', 'STP-A1.3': 'STP-A1.1', 'STP-A2.3': 'STP-A2.1', 'STP-A3.3': 'STP-A3.2', 'STP-B2.2': 'STP-B2.1', 'STP-D1.4': 'STP-D1.2', 'STP-D3.3': 'STP-D3.2', 'STP-D3.5': 'STP-D3.6',
  'DL-A1.2': 'DL-A1.1', 'DL-A2.1': 'DL-A6.1', 'DL-A3.2': 'DL-A6.1', 'DL-A4.3': 'DL-A6.1', 'DL-A5.2': 'DL-A5.1', 'DL-B1.2': 'DL-B1.1', 'DL-B2.5': 'DL-B2.1',
  'PSX-3': 'PSX-K', 'PSX-4': 'PSX-K', 'PSX-13': 'PSX-K', 'PSX-14': 'PSX-K', 'PSX-9': 'NDB04061',
}
