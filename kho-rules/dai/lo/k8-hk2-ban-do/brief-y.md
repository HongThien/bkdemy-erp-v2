# Xếp dạng cho TỪNG Ý của câu nhiều ý — Đại 8 học kì 2 (Thùy 19/12)

Thùy: *"bài nhiều ý: 3 ý thì 3 dạng, bài này thuộc kho cả 3"*. Một bài không có "dạng của cả bài" nữa: **mỗi ý một dạng**, theo đúng việc ý đó bắt học sinh làm, coi như kết quả các ý trước đã có sẵn.

Thư mục lượt: `C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/k8-hk2-ban-do/`.

## Đọc
1. Sổ của năm chủ đề: `C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/so-phan-dang/k8/NCD00280.md` · `NCD00281.md` · `NCD00282.md` · `NCD00283.md` · `NCD00279.md`. Đọc mục B, C. **Bỏ qua mọi luật "câu nhiều ý theo ý trọng tâm / cả bài về một dạng"** trong sổ: luật đó đã thay.
2. Các lô được giao `y/lo-N.json`: mỗi phần tử `{ma_cau, loai, dan (lời dẫn), y:[{nhan, hoi}]}`.
Không mở tệp khác, không DB, không git.

## Chỗ khác sổ (bản đồ mới, Thùy duyệt 19/12)
| Mã dùng | Việc của ý |
|---|---|
| `NDB03842` | gom mọi thứ cơ bản nhất của phân thức: nhận biết phân thức, tử / mẫu là gì (cũ 03838), hai phân thức bằng nhau (cũ 03841), tính chất cơ bản, đổi dấu, phân thức đối, phân thức nghịch đảo. KHÔNG dùng 03838, 03841 |
| `NDB01370` | Lập biểu thức đại số: gọi ẩn rồi viết một đại lượng theo ẩn (đa thức), chưa lập phương trình |
| `PT_NHAN_TU` | Phương trình bậc nhất dạng phân thức, mẫu là SỐ, phải cộng trừ 1 (hay số khác) vào từng phân thức rồi đặt nhân tử chung |
| `PT_AN_MAU` | Giải phương trình có ẩn ở mẫu (lệnh "giải phương trình"). "Tìm $x$ để $A=$ số" của một biểu thức đã cho vẫn là `NDB03849` |
| `TIM_M_GIAO` | Cho sẵn giao điểm, tung độ / hoành độ giao điểm với trục hay đường khác, tìm $m$ |
| `NDB03868` | Biết tổng số lượng và tổng giá trị của hai loại (mua cam và xoài, vé, calo, câu đúng cộng câu sai trừ) |
| `NDB03867` | Phần trăm, tăng giảm, thuế, hai mức giảm giá, trộn dung dịch |
| `NDB03887` | Ý viết công thức / lập hàm số từ bài toán thực tế |
| `NDB03888` | Ý dùng hàm số đó để tính giá trị, tìm $x$ khi biết $y$ |
| `NDB03912` | MỌI ý tính diện tích hoặc thể tích của đồ vật thật (kể cả vật chỉ là bối cảnh). Khối chóp thuần tuý $S.ABC$ thì theo sổ. KHÔNG dùng 03913 |
| `XET_DAU` | Tìm $x$ để $A<0$, $A>0$, $A<k$, so sánh $A$ với một số, $|A|=-A$, chứng minh biểu thức luôn dương |
| `NANG_CAO` | Bài toán nâng cao khác: bất đẳng thức, chứng minh đẳng thức có điều kiện, đồng nhất hệ số, tổng dãy phân thức… không khớp dạng nào |
| `HK1` | Việc của học kì 1: nhân chia đa thức, hằng đẳng thức, phân tích nhân tử, phương trình tích / bậc hai trở lên, lớn nhất nhỏ nhất của đa thức |
| `HINH` | Việc hình học phẳng thuần |
| `NGOAI` | Không phải việc toán của lớp 8 học kì 2 (giải thích, liên hệ…) hoặc đọc không hiểu đề. Ghi lý do |

## Luật xếp ý
- Ý chỉ thay số vào MỘT phân thức hoặc biểu thức (kể cả sau khi đã rút gọn ở ý trước) ⇒ `NDB03840`. Cho quan hệ giữa các biến để tính ⇒ `NDB03852`.
- Ý rút gọn / chứng minh $A=$ biểu thức gọn ⇒ `NDB03848` khi có ngoặc hoặc trộn cộng trừ với nhân chia; chỉ cộng trừ ⇒ `NDB03845`; chỉ nhân ⇒ 03846; có chia không cộng trừ ⇒ 03847; một phân thức ⇒ 03843. $P=A:B$, $P=A.B$ với $A$, $B$ còn phải rút gọn trong chính ý đó ⇒ 03848.
- Ý một câu hỏi hai việc ⇒ lấy việc ra kết quả chính; hai việc ngang nhau ⇒ việc học SAU trong sổ.
- Danh sách "a) $x+1=0$  b) …" cùng một lệnh ở lời dẫn ⇒ từng ý theo phương trình / phép tính của chính nó.
- Đúng/Sai: xếp từng mệnh đề như một ý.
- Giải phương trình bậc nhất: gọn $ax+b=0$ hoặc chuyển vế là xong ⇒ 03856; phải phá ngoặc ⇒ 03857; mẫu số ⇒ 03858.
- Vẽ đồ thị ⇒ 03877; tìm toạ độ giao điểm ⇒ 03884; diện tích / chu vi tam giác tạo với trục ⇒ 03885.
- Bảng, biểu đồ: đọc, tính trung bình, phần trăm ⇒ 03835; lập bảng ⇒ 03836; vẽ biểu đồ ⇒ 03837; xác suất từ bảng ⇒ 03902, từ biểu đồ ⇒ 03903.

## Đầu ra
Với mỗi lô ghi `y/lo-N.out.json`, đủ và đúng thứ tự câu, đủ mọi ý đúng nhãn:
`[{"ma_cau":"T10…","y":[{"nhan":"a","dang":"NDB03848"},{"nhan":"b","dang":"NDB03849","nghi":"lý do ngắn"}]}]`
`nghi` chỉ ghi khi phân vân. Đọc từng ý mà xếp, không viết script đoán theo từ khoá. Ý bị tách sai chỗ (nhãn thừa, thiếu) vẫn xếp theo nhãn đã cho và ghi `nghi: "tách sai: …"`.
Xong chạy một lệnh node kiểm đủ câu, đủ nhãn, mã hợp lệ. Trả lời cuối thật gọn: số ý mỗi lô, số `nghi`, các kiểu ý không có chỗ hợp.

**Bổ sung sau lượt đầu (áp trước các luật trên):** bài có ý hỏi tiếp (giá trị, tìm $x$, $x$ nguyên, lớn nhất nhỏ nhất, xét dấu) thì ý rút gọn / chứng minh biểu thức nhiều phân thức luôn là `NDB03848`, kể cả chỉ cộng trừ hay chỉ nhân chia. Bài thực tế viết phân thức theo $x$ (`NDB03853`): ý thay số cũng là `NDB03853`. `XET_DAU` gộp vào `NANG_CAO`. Cho tung độ hoặc hoành độ của điểm trên đồ thị, tìm toạ độ còn lại ⇒ `NDB03876`.
