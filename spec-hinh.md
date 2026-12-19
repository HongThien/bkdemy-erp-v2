# spec-hinh.md — KIẾN TRÚC HÌNH HỌC: bài · ý · mô hình · dạng · đánh giá · soạn tài liệu

> **Lập 18/12/2026 theo lệnh Thùy:** *"Tạo 1 spec mới về Kiến trúc hình học đi. Về sau mọi thứ liên quan đến Hình đều ở bên này."*
> **Đọc BẮT BUỘC trước khi đụng bất cứ thứ gì của Hình** (kho, bản đồ, mô hình, đánh giá, giáo trình, ET · MT · BTVN, bổ trợ, duyệt câu). **Luật Hình mới chỉ ghi vào file này.**
>
> File có hai nửa, đừng lẫn:
> - **Phần A — kiến trúc MỚI (đích).** Chưa build gì. Mỗi luật có nhãn: **✅ Thùy** = Thùy nói 18/12 · **📝 đề xuất** = Claude đề xuất, Thùy chưa xác nhận riêng (gom ở §A12).
> - **Phần B → F — hệ ĐANG CHẠY.** Chuyển nguyên văn từ các spec cũ, vẫn là luật hiện hành cho tới khi đợt tương ứng ở §A10 được build. Chỗ nào sẽ bị Phần A thay: bảng §A11.
>
> **⭐ Thùy 19/12 — phần Hình học tách đôi, Hình thành BA phần:** **Bài học** (để dạy) · **Dạng bài hình** · **Mô hình**. Luật ở §A3.11 và §A4.
> **Cách gọi:** kiến trúc mới **không dùng** tên "Hình học" và "Hình luyện" cho phần nào nữa, vì hai tên đó đang là hai kho cũ. Gặp "kho Hình–Học (cũ)", "kho Hình–Luyện (cũ)" trong Phần A là nói hệ đang chạy. Bảng đổi tên: §A2.
>
> **Hai thứ của Hình không nằm ở đây:** luật **giải · trình bày · tách ý · vẽ hình** ở `spec-giai-bai.md` Phần B (máy `scripts/kho/cat-luat.mjs` cắt luật phát cho trạm giải đọc thẳng file đó) · Hình **giải tích** (vectơ, toạ độ, lượng giác) đi theo khuôn Đại, ở `spec-ban-do-toan.md`. Các mẩu khác: bảng §F1.

## MỤC LỤC
- **Phần A — Kiến trúc mới:** A1 vì sao · A2 từ dùng · A3 luật lõi · A4 ba phần: bài học, dạng bài hình, mô hình · A5 kho · **A5b chuỗi nhóm bài (lý thuyết) và kho bài tập** · A6 soạn tài liệu · **A6b quy trình làm sổ tay + kho bài tập** · A7 đánh giá · **A7b bổ trợ Hình riêng** · A8 bài nhiều ý của Đại · A9 dữ liệu · A10 thứ tự làm · A11 luật cũ sẽ bị thay · A12 chờ Thùy
- **Phần B — Bản đồ và kho đang chạy:** B7 vùng chung · B9 Hình–Học · B10 Hình–Luyện (cây mô hình) · B12b việc chờ lệnh
- **Phần C — Đánh giá đang chạy** · **Phần D — Mô hình trong bổ trợ yếu** · **Phần E — Duyệt câu Hình trên màn đề** · **Phần F — Luật Hình còn ở file khác**

---

# PHẦN A — KIẾN TRÚC MỚI (đích, Thùy 18/12/2026)

## A1. Vì sao làm lại

Thùy 18/12, sau kì chạy thực hành: *"Lẫn giữa hình học và hình luyện — dạng bài và mô hình"* · *"1 bài hình có nhiều ý, mà hiện tại cả 3 ý trong 1 chỗ thì sai ý nào cũng tính là kho đấy dù 3 câu 3 dạng khác nhau."*

Số đo 18/12 (DB thật, chỉ đọc):

| Vấn đề | Đo được |
|---|---|
| Mọi ý của một bài bị ép chung một chỗ | **1.038 bài nhiều ý** (3.044 ý) ở Hình–Học, **0 bài** có hai ý khác dạng. Nguyên nhân: trigger `_trg_hh_y_ghep` ép dạng của ý theo bài |
| Các ý thật ra khác nhau | Đếm thô theo từ khoá câu hỏi (chưa đọc tay): khoảng 87 % bài K7–K9 có từ 2 kiểu hỏi. Từ 01/10, 1.768 lượt em làm ≥ 2 ý của cùng một bài: **51 % có kết quả khác nhau giữa các ý** (K7 47 % · K8 47 % · K9 65 %) |
| Danh mục bài học trộn bốn loại | kiến thức ("Hình thoi") · **tên mô hình** ("Cụng đầu") · **kiểu hỏi** ("Chuyên đề chứng minh quan hệ vuông góc") · không phải kiến thức ("Ôn thi giữa kì I", "Chưa phân dạng"). 1.271 / 10.618 lượt chấm K7–K9 (12 %) rơi vào loại cuối |
| Một bài có hai bản chép | 676 bài đang dùng ở Hình–Luyện đều chép từ Hình–Học; 495 bài trong số đó bên Học cũng đã tách ý. Chấm bản này, bản kia không biết |

Ví dụ: `HHB001327` (K9) gồm a) bốn điểm cùng thuộc đường tròn · b) song song · c) hình thang cân · d) tính diện tích. Cả bốn ý đang tính vào "Bài toán về hai tiếp tuyến cắt nhau" — vốn là tên mô hình.

## A2. Từ dùng

| Từ | Nghĩa | Ví dụ (`HHB001327`) |
|---|---|---|
| **Bài** | một đề hình: giả thiết + hình vẽ + các ý | cả đề |
| **Ý** | một câu hỏi trong bài; đơn vị chọn, chấm, đánh giá | ý a, b, c, d |
| **Mô hình** | *đề cho hình gì* — cấu hình giả thiết; thuộc về **bài** | Hai tiếp tuyến |
| **Nhóm bài** | một chùm bài tương tự, liên kết chặt; nằm dưới mô hình (§A5b). **Nhãn mô hình của từng ý** | "Trung điểm I của dây CD" |
| **Chuỗi nhóm bài** | các nhóm của một mô hình xếp nối nhau, kèm lời giải: **phần lý thuyết in cho học sinh học** | cuốn sổ tay Hình 9 kì 2 |
| **Kho bài tập** | các bài thi thật, từng ý gán nhóm bài **và** dạng bài hình: **để luyện và kiểm tra** | `HHB…` |
| **Bài học** | một kiến thức: định nghĩa, tính chất, ví dụ. **Để dạy; không có điểm riêng.** Bài tập giao khi dạy lấy ở kho chung, tính điểm theo dạng và nhóm bài | Tính chất hai tiếp tuyến cắt nhau |
| **Dạng bài hình** | *việc cần chứng minh / tính* + *kiến thức dùng để làm*. **Nhãn thứ hai của từng ý, đơn vị luyện và đánh giá** | Chứng minh vuông góc dùng hai tiếp tuyến cắt nhau |

**Tên cũ → tên mới** (Thùy 19/12: *"Sửa lại ngôn ngữ để đỡ confuse với cái hình học trước đây"*):

| Trước đây gọi | Nghĩa cũ | Từ nay gọi |
|---|---|---|
| Hình học, Hình–Học | kho câu xếp theo bài học, vừa dạy vừa đánh giá | nói về hệ đang chạy: **kho Hình–Học (cũ)**. Kiến trúc mới tách thành **Bài học** (dạy) và **Dạng bài hình** (đánh giá) |
| Hình luyện, Hình–Luyện | kho chép sang + cây mô hình | nói về hệ đang chạy: **kho Hình–Luyện (cũ)**. Kiến trúc mới gọi là **Mô hình** |
| cả mảng | | **Hình** (bản đồ Hình, bổ trợ Hình), không gọi "Hình học" |

Chữ trên màn ERP **chưa đổi**: các màn đang chạy đúng theo hai kho cũ, đổi chữ trước là sai nghĩa. Đổi cùng lúc với màn mới ở đợt H2.

**Luôn viết đủ "dạng bài hình"**, không viết trống "dạng" (chữ đó là của Đại). Luật 18/12 "Hình không dùng chữ dạng, coi bài học là dạng" **bỏ từ 19/12**: Thùy thấy hai thứ khác bản chất (*"các bài này tập trung giới thiệu định nghĩa và khái niệm để học sinh làm quen; thực tế khi đánh giá thì không đánh giá theo cái này"*).

Đứng trên vai: *testlet* (Wainer & Kiely — nhóm câu chung một đề dẫn) cho bài nhiều ý · *Q-matrix* trong chẩn đoán nhận thức (Tatsuoka — một câu gắn nhiều thuộc tính) cho việc gán nhãn từng ý.

## A3. Luật lõi

> ### ⭐⭐ LUẬT SỐ 0 — MỘT BÀI TOÁN LÀ DUY NHẤT ✅ Thùy 19/12
> *"1 bài toán hình nhiều ý có thể xuất hiện ở nhiều kho khác nhau nhưng bản chất bài toán đó vẫn là duy nhất."*
>
> - **Một bài = một bản gốc, một mã, không bao giờ đổi.** Nhóm bài, dạng bài hình, bài học, mô hình chỉ là **chỗ nhìn vào** bài đó, suy ra từ nhãn của từng ý. Cấm chép bài sang chỗ khác.
> - **Sửa một lần, mọi chỗ đổi theo** (đề, hình, lời giải, nhãn). Gỡ nhãn chỉ làm bài thôi hiện ở chỗ đó, không xoá bài.
> - **Em làm bài đó ở đâu cũng là cùng một bài:** lịch sử "đã làm", báo trùng trong tài liệu, kết quả chấm đều bám mã bài + mã ý, không bám chỗ giáo viên mở ra để chọn.
> - **Cùng một bài có ở hai đề thi** ⇒ một bản gốc, ghi cả hai nguồn; đề sau trỏ về bản có sẵn (nối với luật câu trùng, `spec-kho-cau-hoi.md` §20).
> - Bài **đổi số, đổi tên điểm để luyện thêm** là bài khác, mã riêng, có ghi bài gốc. Bài mẫu trong chuỗi nhóm bài là lý thuyết (luật 9), không phải bài của kho.
>
> **Hệ đang chạy chưa giữ được luật này** (đo 19/12): kho Hình–Luyện (cũ) có các bản chép từ kho Hình–Học (cũ) · ngay trong kho Hình–Học (cũ) có **97 bản thừa giống nhau từng chữ** (K7 33 · K8 26 · K9 14 · K11 24; 28 bản đã duyệt), chưa kể bài đổi tên điểm · phần đánh dấu câu trùng mới có cho Đại. Dọn ở đợt H2c và H6 (§A10).

1. **✅ Thùy — mỗi ý mang HAI nhãn và được đánh giá riêng theo từng nhãn:** **nhóm bài** (thuộc mô hình) và **dạng bài hình** (19/12; lúc chốt 18/12 còn gọi là bài học). *"1 bài vừa thuộc mô hình A với 3 ý thuộc 3 nhóm B C D, vừa thuộc Bài học X Y Z. Khi học sinh sai ý 3 thì nó vừa tính là sai nhóm D và sai bài Z."*
2. **✅ Thùy — một bài xuất hiện ở mọi chỗ nó thuộc về:** mô hình A, các nhóm bài B, C, D và các dạng bài hình X, Y, Z.
3. **✅ Thùy — chỉ có MỘT kho bài tập** (*"Thực tế mình vẫn có 1 kho bài tập — được gán nhóm bài đến từng ý"*). Các chỗ trên suy ra từ nhãn, không chép bài. Sửa đề một lần là mọi chỗ đổi.
4. **✅ Thùy — khi soạn tài liệu, giáo viên chủ động chọn số ý** của bài.
5. **✅ Thùy — đánh giá Hình nằm riêng với Đại; trong Hình, dạng bài hình và nhóm bài tính RIÊNG**, vì là hai góc nhìn trên cùng một bài làm. Đọc chéo hai bên mới biết em hổng kiến thức hay hổng nhóm bài (§A7.2).
6. **✅ Thùy — khuôn "các câu liên quan thành một bài" dùng cho cả phần khác** như rút gọn K8, K9 (§A8).
7. **📝 Không chắc thì để trống** (theo CLAUDE §1.5): nhãn nào chưa rõ thì để trống nhãn đó, nhãn kia vẫn tính bình thường. Không có nút "Chưa phân dạng" hay "Ôn thi" trong đánh giá.
8. **✅ Thùy — phần Mô hình có ba tầng: mô hình → nhóm bài → bài; không còn bài lẻ** (§A5b).
9. **✅ Thùy — chuỗi nhóm bài là LÝ THUYẾT, kho bài tập là để LUYỆN.** Hai thứ dùng chung tên nhóm bài nhưng không trộn vào nhau (§A5b.2).
10. **✅ Thùy — Hình là một mảng riêng, theo dõi độc lập với Đại** (*"Hình có 1 bản đồ riêng — Học và luyện, theo dõi độc lập với đại"*): bản đồ riêng (ba phần, luật 11), bảng đánh giá riêng, số nhóm yếu riêng, **bổ trợ riêng** (§A7b). Không cộng điểm hay số yếu của Hình vào Đại. Hình giải tích vẫn thuộc Đại.
11. **✅ Thùy 19/12 — chủ đề Hình có BA phần:** *"Hình học là bài học, cái này không đánh giá chỉ để dạy. Phần 2 là các dạng bài Hình. Phần 3 là Hình luyện mới là mô hình."* (§A4)
12. **✅ Thùy 19/12 — bài tập giao lúc dạy bài học vẫn là bài trong kho chung:** *"Lúc dạy hình học vẫn giao bài tập, bài tập đó vẫn phải nằm trong mô hình nào đó và có dạng bài nào đó được gán cho 3 ý. Dù học sinh làm bài hình học nhưng đánh giá vẫn theo cái dạng bài hình và hình luyện."* ⇒ không có loại bài tập riêng của bài học, không có bài tập nào nằm ngoài hai nhãn.

## A4. Ba phần của một chủ đề Hình ✅ Thùy 19/12

| Phần | Trả lời câu hỏi | Gồm | Đánh giá |
|---|---|---|---|
| **1. Bài học** | học kiến thức gì? | định nghĩa, tính chất, ví dụ; bài tập lấy từ kho chung | không có điểm riêng |
| **2. Dạng bài hình** | dùng kiến thức đó để làm việc gì? | cách làm + các ý trong kho mang nhãn dạng đó | **có** |
| **3. Mô hình** | đề cho hình gì? | mô hình → nhóm bài → bài mẫu (§A5b) | **có**, theo nhóm bài |

Cả ba phần lấy bài ở **cùng một kho bài tập** (§A5).

**Ví dụ một lần giao bài khi dạy bài học "Góc nội tiếp":** giáo viên mở bài học ⇒ thấy các bài trong kho có ý thuộc dạng của bài học đó ⇒ giao một bài 3 ý.

| | Dạng bài hình | Nhóm bài (mô hình) |
|---|---|---|
| ý a | dạng X | nhóm B |
| ý b | dạng Y | nhóm C |
| ý c | dạng Z | nhóm D |

Em sai ý c ⇒ dạng Z và nhóm D cùng ghi nhận một lần sai. Bài học "Góc nội tiếp" không có ô điểm; muốn biết lớp nắm bài học tới đâu thì xem các dạng nằm dưới nó.

### A4.0 Luật của bài học và dạng bài hình

- **Bài học** = một kiến thức, tên theo kiến thức ("Hình thoi", "Góc nội tiếp"). Bài tập của bài học = các bài trong kho có ý thuộc dạng nằm dưới bài học đó, không có kho riêng.
- **Dạng bài hình** = *việc cần làm* + *kiến thức dùng* ("Chứng minh góc bằng nhau dùng góc nội tiếp"). Chỉ có việc mà không có kiến thức ("Chứng minh vuông góc") thì quá rộng, chưa phải dạng. Tên của một hình cho sẵn ("Cụng đầu") là mô hình.
- 📝 **Mỗi dạng nằm dưới đúng một bài học** (kiến thức dùng để làm). Vì vậy ý chỉ gán dạng, bài học suy ra, không gán thêm.
- **Dạng của một ý** = việc ý đó hỏi + kiến thức quyết định để giải được ý đó, không phải của cả bài. Ba ý của một bài có thể thuộc ba dạng.
- 📝 Em yếu một dạng ⇒ luyện dạng đó. Yếu nhiều dạng của cùng một bài học ⇒ dạy lại bài học.
- 📝 Ý dùng nhiều kiến thức ⇒ lấy kiến thức ở bước then chốt của lời giải. Không chọn được ⇒ để trống.
- 📝 Dạng quá ít ý (dưới khoảng 5 ý trong kho) ⇒ nhập vào dạng gần nhất, để mỗi ô đủ lần đo.
- Máy đề xuất cả hai nhãn cho từng ý (chắc một · phân vân hai · để trống); trưởng khối đúng khối duyệt, cả bài trên một thẻ.

### A4.1 Dọn danh mục bài học đang có 📝 (lượt phân loại đầu, đọc theo TÊN bài học 18/12 — trưởng khối soát lại)

> Bảng lập 18/12, trước khi tách ba phần. Đọc theo nghĩa mới: hàng **Kiến thức** = danh mục *bài học* (để dạy); ý trong mọi hàng đều phải gán lại về một *dạng bài hình*. Hàng **Kiểu hỏi** là nguồn để đặt tên dạng: thêm kiến thức vào sau tên.

| Loại | Đi đâu | Những bài học thuộc loại này |
|---|---|---|
| **Tên mô hình** | từng ý gán nhóm bài của mô hình đó **và** dạng bài hình của ý | HH00023 ↔ MH.076 · HH00024 ↔ MH.085 · HH00026 ↔ MH.126 · HH00096 ↔ MH.132 · HH00097 ↔ MH.131 · HH00109 ↔ MH.128 · HH00027 "Mô hình 3 góc bù", HH00028 "Đối đỉnh thêm tia" (chưa có trên cây) · HH00084, HH00086 (K9, đang rỗng) |
| **Kiểu hỏi** | từng ý về dạng bài hình của nó, và gán nhóm bài nếu thuộc mô hình | K7 HH00170–172 · K8 HH00173–176, HH00183–188, HH00151 · K9 HH00100 · K11 HH00191, HH00147, HH00148 |
| **Kiến thức** | giữ nguyên, là danh mục bài học để dạy | K7 HH00001, 020–022, 098, 099, 101–104, 192 · K8 HH00058–065, 142–144 · K9 HH00105, 108, 110, 095 · K11 HH00087, 137, 141, 149, 150 · 8T cả 20 bài |
| **Không phải kiến thức** | bỏ khỏi đánh giá; câu chờ gán nhãn | "Ôn thi giữa kì I" HH00138, 139, 140 · "Ôn tập chương" HH00111, 112 · "Hình học" HH00025 · "Chưa phân dạng" HH06 / 07 / 08 / 8T / 11000000 · "Hình học học kì II (chờ phân loại)" HH00190 · "Test" HH00066, 085 · HH00106, 107 (đã chuyển sang Hình giải tích, rỗng) |

**Không xoá bài học nào** trong bước này. Khối 8T chia theo kiến thức (Thùy 14/11) ⇒ làm sau cùng, hỏi riêng.

## A5. Kho

- **Một kho duy nhất, ba lối vào:** theo bài học (gom các dạng nằm dưới), theo dạng bài hình, theo mô hình → nhóm bài. Mở nhóm bài D hay dạng Z đều ra mọi bài có ít nhất một ý mang nhãn đó. Thẻ vẫn hiện **cả bài**; ý trúng nhãn sáng lên, ý khác mờ, mỗi ý ghi đủ hai nhãn.
- **Xem theo mô hình X** = mọi bài có ý thuộc một nhóm bài của X, mỗi ý ghi tên nhóm.
- Số đếm ghi rõ hai con số: số bài và số ý mang nhãn đó. Cộng lại sẽ lớn hơn tổng số bài; đó là đúng, không phải trùng.
- Các ý của một bài thường cùng một mô hình (288 / 293 bài nguồn của sổ tay). Khác mô hình vẫn cho phép, không chặn. 📝
- **Kho gốc = kho Hình–Học (cũ)** (`HHB…` / `HHC…`) 📝, vì đã nối với duyệt câu, ET, bổ trợ, sổ tay. Kho Hình–Luyện (cũ) (`HLB…` / `HLY…`) giữ để đọc lịch sử, không nhập bài mới vào. Cây mô hình giữ tầng mô hình, phần bên dưới dựng lại theo §A5b.
- **Bài thuộc mô hình thì xem được trong mô hình**, xếp theo nhóm bài (§A5b). Không gán ý vào nốt nữa: cách cũ mới làm được 1 / 1.767 ý.

## A5b. Phần Mô hình: mô hình → nhóm bài → bài

Thùy 18/12, theo Sổ tay Hình 9 học kì 2: *"Bên dưới mô hình là các 'Nhóm bài' t thấy khá hợp lý. Nhóm bài này gồm các bài có độ tương đồng và liên kết cao. Mỗi nhóm bài sẽ xoay quanh 1 chùm các bài tương tự. Còn Mô hình sẽ là chuỗi các nhóm bài liên kết với nhau. Khác lớn nhất so với cái cũ là ko còn bài lẻ nữa."*

### A5b.1 Ba tầng ✅ Thùy

| Tầng | Là gì | Trong sổ tay K9 kì 2 |
|---|---|---|
| **Mô hình** | chuỗi các nhóm bài liên kết với nhau, chung một giả thiết gốc | C. Hai tiếp tuyến và một cát tuyến |
| **Nhóm bài** | một chùm bài tương tự, liên kết chặt | C1 chuỗi hệ thức gốc · C2 trung điểm I của dây CD · C3 dây song song với cát tuyến · C4 đường qua C song song với tiếp tuyến · C5 M chạy trên đường cố định |
| **Bài mẫu** | một câu hỏi chuẩn trong chùm, có lời giải và hình riêng | 7 bài của C1 |

**Không còn bài lẻ:** mô hình chỉ chứa nhóm bài; mọi bài mẫu phải nằm trong một nhóm.

**Màn Chuỗi** ✅ Thùy 19/12 ("Chuỗi là các nhóm liên kết. Nhóm là các bài liên kết"): tổng quát chỉ vẽ các nhóm nối nhau; bấm vào một nhóm mới vẽ các bài nối nhau. Nhóm dùng kết quả của nhóm khác thì ghi ngay trên thẻ nhóm. Nhóm có đề bài đầy đủ riêng được dùng kết quả nhóm khác trong cùng mô hình, không tính là "sai nhánh" và không mượn giả thiết của bài nhóm khác.

### A5b.2 Nhóm bài có hai mặt ✅ Thùy

*"Cái chuỗi nhóm kia sẽ là cái Lý thuyết in ra cho học sinh học và hiểu. Còn kho bài tập là để luyện."*

| | Chuỗi nhóm bài (lý thuyết) | Kho bài tập (luyện) |
|---|---|---|
| Gồm | đề bài của nhóm + các bài mẫu nối nhau, lời giải đầy đủ, hình từng bài | bài thi thật, nguyên văn, nhiều ý |
| Để làm gì | in cho học sinh học và hiểu | bài tập trên lớp, BTVN, ET, MT, bổ trợ |
| Gắn với nhóm | bài mẫu **nằm trong** nhóm | **từng ý** được gán một nhóm |
| Có tính đánh giá? | không | có |

- 📝 Bài mẫu không đem đi giao hay kiểm tra, vì lời giải đã in cho học sinh.
- Giáo viên dạy nhóm nào thì in chuỗi của nhóm đó, rồi lấy bài trong kho có ý thuộc nhóm đó để luyện.

### A5b.3 Luật của chuỗi nhóm bài 📝 (rút từ cách làm sổ tay)

- **Mỗi nhóm có một đề bài đầy đủ**, viết trọn giả thiết, đọc riêng vẫn hiểu. Không ghép giả thiết từ các nút phía trên nữa. Nhóm đổi hẳn giả thiết (C5 bỏ cát tuyến) vẫn nằm được trong mô hình.
- **Bài trong nhóm xếp thành chuỗi:** bài sau dùng kết quả bài trước. Bài cần thêm điểm hoặc đường thì ghi thêm ngay ở bài đó.
- **Cùng giả thiết, khác câu hỏi ⇒ cùng nhóm. Khác giả thiết ⇒ nhóm khác** (luật gộp của Thùy 13/12 khi làm sổ tay).
- **Nhiều cách cho, cách hỏi của cùng một bài** ⇒ khung "Cách cho khác" / "Cách hỏi khác" trong nhóm, không tách nhóm. Đây là chỗ mới của thứ trước nay gọi là "nhóm bài" (A·B·C, §B10.3); tên cũ bỏ để khỏi trùng.
- **Nhóm nối nhóm:** các nhóm xếp theo thứ tự dạy trong mô hình. Bài được dùng kết quả của nhóm khác **trong cùng mô hình**, phải ghi rõ bài nào.
- **Cỡ nhóm:** tối thiểu 3 bài mẫu. Nhóm chỉ có 1–2 bài ⇒ nhập vào nhóm gần nhất, hoặc chờ đủ bài mới mở.
- **Ý chưa khớp nhóm nào** ⇒ để trống nhãn, nằm ở danh sách "Chưa xếp nhóm" của mô hình. Vẫn giao được như thường, không tính đánh giá. Từ 3 ý giống nhau trở lên thì xét mở nhóm mới.

Số đo từ sổ tay K9 kì 2 (18/12): 6 mô hình · 24 nhóm · 211 bài, mỗi nhóm 3–24 bài. Lời giải trích kết quả bài khác 193 lần: 180 lần trong cùng nhóm, 13 lần sang nhóm khác, 0 lần sang mô hình khác. Nhóm như vậy đúng là cụm liên kết chặt, và mô hình đúng là ranh giới ngoài.

### A5b.4 Gán nhãn cho kho ✅ Thùy: gán đến từng ý, đủ hai nhãn

- **Một bài chuẩn = mọi ý có đủ nhóm bài và dạng bài hình.** Mỗi loại nhãn một giá trị cho một ý. Không có mặc định "cả bài một nhóm".
- **✅ Thùy 19/12 — bài nào giao cho học sinh cũng phải nằm trong một mô hình.** 📝 Bài cơ bản chưa khớp mô hình nào ⇒ vào nhóm "Bài cơ bản" trong "Mô hình khác" của chủ đề, không ép vào mô hình không đúng. Để trống chỉ là trạng thái chờ gán; bài còn ý trống thì trưởng khối thấy ở danh sách chờ.
- Số đo: trong 293 bài nguồn của sổ tay, 80 bài (27%) có ý rơi vào từ hai nhóm trở lên. Con số thật có thể cao hơn: ý nào không dùng cho sổ tay thì chưa được đếm.
- Mô hình của ý suy từ nhóm bài, không gán riêng.
- Không gán ý tới từng bài mẫu trong nhóm: quá nhỏ, cách cũ đã không ai làm nổi.

### A5b.5 Dựng lại từ cây đang có 📝

- Đo 18/12: 30 mô hình (K7 12 · K8 11 · K9 7), **chỉ 8 mô hình có bài** (K7 4 · K8 4 · K9 0) · 107 bài nằm ở 45 nút: 19 nút một bài, 13 nút hai bài, 13 nút từ ba bài. Nút một bài là chỗ sinh ra bài lẻ. Phần phải gộp lại vì vậy nhỏ; K9 dựng mới từ đầu.
- Nút giả thiết có từ 3 bài ⇒ thành nhóm bài. Nút 1–2 bài ⇒ gộp vào nút cha hoặc nút liền kề, dữ kiện thêm ghi ở từng bài. Trưởng khối duyệt bảng gộp trước khi ghi.
- K9 có sẵn nguồn: sổ tay kì 2 (24 nhóm) và sổ tay nâng cao kì 1 (23 bài toán; **7 bài toán mới có 1–2 câu, phải gộp**). K7, K8 gộp từ cây đang có.
- Bài cũ đã có điểm **không xoá, không đổi mã**; chỉ đổi chỗ đứng.


## A6. Soạn tài liệu

- ✅ Thùy: giáo viên tự chọn số ý. Mở từ kho nào cũng chọn được cả ý khác nhãn trong cùng bài.
- Bỏ ý trước mà chọn ý sau ⇒ đề **vẫn giữ giả thiết** mà các ý trước thêm vào, không in câu hỏi của chúng (luật 28/11, đã chạy).
- Ý sau cần **kết quả** của ý trước ⇒ đề in "Biết …" (cột `da_biet`, đã có).
- Các ý cùng bài trong một tài liệu luôn đứng thành **một khối**: đề dẫn và hình in một lần, dòng kẻ chung sau ý cuối (luật 14/12, đã chạy).
- 📝 **Gợi ý tự động:** giáo viên chọn nhóm bài hoặc dạng bài hình, máy đề xuất bài có ý mang nhãn đó, tick sẵn ý đó cùng các ý đứng trước; giáo viên thêm bớt. Thay luật "gợi ý nguyên bài đủ mọi ý" (16/11).
- 📝 **Báo trùng theo BÀI:** bài đã có trong tài liệu (dù được chọn từ nhóm bài hay dạng khác) ⇒ hiện dấu "đã có ý a, b", không chèn bài lần hai.

## A6b. Quy trình làm SỔ TAY + KHO BÀI TẬP Hình cho một khối, một học kì (lệnh Thùy 19/12)

> Thùy: *"tóm tắt lại thành quy trình: từ bước lên mạng search trang nào, tải về như nào, xong gom phân mô hình rồi duyệt, rồi vẽ hình và giải."*
> Rút từ Hình 9 kì 2 (16–19/12). **Bản mẫu để chép công cụ:** `kho-rules/hinh/lo/k9-hk2-*`. Khối khác mở thư mục riêng `k<khối>-hk<kì>-*`, không sửa thư mục k9.
> Ra hai thứ: **sổ tay** (chuỗi nhóm bài, có lời giải, để học) và **sách bài tập** (bài thi thật, để luyện). Cả hai: HTML trước cho Thùy duyệt, PDF chỉ khi Thùy bảo.

**Đi đúng thứ tự. 🛑 = dừng, chờ Thùy duyệt mới đi tiếp.**

| Bước | Làm gì | Ra gì | Mẫu k9 |
|---|---|---|---|
| 1 | Chốt phạm vi: phần Hình của học kì, kiến thức được dùng (`spec-giai-bai.md` Phần B của khối), chỉ lấy đề từ năm học 2024–2025 | một đoạn ngắn 🛑 | |
| 2 | **Gom đủ nguồn TRƯỚC**, xong mới làm bước sau | `bai.json` + bảng phủ | `-toanmath` · `-nguon-them` |
| 3 | Lọc trùng | mỗi bài một bản, ghi đủ nguồn | `-loc-trung` |
| 4 | Gom thành mô hình → nhóm bài → chuỗi câu | trang đề xuất 🛑 | `-mo-hinh` |
| 5 | Soạn sổ tay: lời giải + hình từng câu | trang sổ tay 🛑 | `-so-tay` |
| 6 | Chọn bài cho sách bài tập, phủ hết chuỗi câu | trang sách bài tập 🛑 | `-quyen-bai-tap` |
| 7 | Gõ lại đề, tách ý, vẽ hình đề, thử số → ghi kho chờ duyệt | `HHB…` / `HHC…` + trang xem | `-vao-kho` · `-vao-kho-2` |
| 8 | Giải theo sổ tay đã duyệt, hình lời giải từng ý → ghi kho, vẫn chờ duyệt | lời giải trong kho | `-giai` |

### A6b.1 Nguồn và cách lấy (bước 2)

Đọc `robots.txt` của trang trước; trang cấm máy thì bỏ qua, không lách.

| Nguồn | Lấy gì | Cách lấy |
|---|---|---|
| **Kho ERP + kho đề trên máy** | đề, đề cương đã nhập | đọc DB (chỉ đọc) + thư mục đề; làm trước tiên để khỏi lấy lại |
| **thcs.toanmath.com** (nguồn chính) | phần trích đề trên trang, dạng chữ | API công khai `…/wp-json/wp/v2/posts?categories=<mã>&per_page=100&page=<n>`. Mã mục: K7 giữa kì 2 `65` · cuối kì 2 `18` · đề cương `85` · K8 `66` · `17` · `82` · K9 `67` · `16` · `79` · tuyển sinh 10 `13` · khảo sát K7 `7`, K8 `4`, K9 `6` · HSG K7 `40`, K8 `35`. **Cấm máy tải thư mục PDF / Word** ⇒ đề chỉ có PDF thì lập danh sách nhờ người tải |
| **loigiaihay.com** | trang đề có chữ + công thức | đọc trang đề |
| **vietjack.com** | đề dạng ảnh | tải ảnh đề, trạm Sonnet đọc và chép phần Hình; chỗ mờ ghi `[?]` |
| **tailieumontoan.com** | tuyển tập đề theo năm, chuyên đề, đề học sinh giỏi (PDF) | vào mục của khối, LỌC chương trình mới rồi lấy tài liệu nhiều lượt xem nhất (lượt xem cộng dồn nên tài liệu cũ luôn đứng đầu); tải bằng nút "Tải PDF" của trang, trang báo hết hạn mức thì dừng, không lách; file Word phải mua |
| Không dùng | thuvienhoclieu, hocmai (cấm máy) · hoatieu, giaitoan (nội dung nằm trong ảnh / file tải) | |

- **Lấy mọi mô hình trong một lượt**, không lọc trước theo mô hình đang cần (19/12 chỉ bóc trực tâm, phải làm lại).
- Cơ cấu nguồn: đề giữa kì + cuối kì + đề cương (K9 thêm đề vào 10 các tỉnh và thi thử) + một ít bài chuyên / học sinh giỏi đặt ở **cuối chuỗi**.
- ⚠️ **K7, K8 phần trích trên toanmath rất mỏng** (đo 19/12: 60 đề mới nhất mỗi mục chỉ 8–16 đề có bài Hình chứng minh) ⇒ phải dựa nhiều vào kho ERP, loigiaihay, vietjack và danh sách PDF nhờ người tải.
- **Chỉ qua bước 3 khi có bảng phủ** (loại đề × năm: đã có / chỉ có PDF / chưa thấy) và thêm nguồn không làm đổi khung mô hình nữa. Tài liệu đã in mà thêm bài sau là phải in lại.

### A6b.2 Lọc trùng (bước 3)

- Một bài ở hai đề ⇒ kho giữ **một bài, ghi cả hai nguồn**. Trùng hẳn = cùng giả thiết và mọi ý hỏi cùng điều, kể cả khi đổi tên điểm. **Gần giống thì giữ** (học sinh cần luyện lại).
- Máy so chữ chỉ là lưới đầu (`so.mjs`): bài đổi tên điểm cho điểm giống rất thấp. Phải có trạm **đọc trọn từng mô hình**, rồi điều phối đọc lại mọi nhóm.
- So cả với bài đã có trong ERP. Không xoá câu nào trong kho.

### A6b.3 Phân mô hình và sổ tay (bước 4, 5)

- Xếp bằng **đọc từng bài**, không bằng từ khoá (thử trên K9: từ khoá chỉ đúng 212 / 293). Trộn bài đã biết đáp án vào để đo trạm xếp đúng bao nhiêu.
- Mỗi nhóm = **một chuỗi câu dạy liền**, câu sau dùng câu trước (§A5b.3). Câu không còn đề nào từ 2024–2025 hỏi ⇒ đề xuất bỏ.
- **Câu gốc và bổ đề phát biểu đủ mọi vai như nhau** (ba đỉnh, ba đường cao…), chứng minh kĩ **một** vai, còn lại "chứng minh tương tự" kèm cặp tam giác / tứ giác. Câu đã kẻ thêm điểm thì làm một vai.
- **Các kết luận cùng loại gộp một câu** (sáu tứ giác nội tiếp ⇒ hai câu theo hai kiểu góc vuông, không phải ba).
- Chỉ dùng kiến thức sách giáo khoa hiện hành (bảng cấm → cách thay: `k9-hk2-so-tay/brief-tram.md` cho K9; K7, K8 theo Phần B của khối). Trình bày theo `spec-so-tay-kien-thuc.md`.
- Mọi kết luận trong sổ tay phải **thử bằng toạ độ**.

### A6b.4 Sách bài tập (bước 6)

- **Mỗi câu của chuỗi được hỏi lại ít nhất 1–2 lần.** Đầu nhóm in bảng phủ: câu nào · ý nào hỏi lại · mấy lần. Số bài do chuỗi quyết, có giới hạn, không in hết kho.
- Nhóm xếp đúng thứ tự sổ tay; bài kéo qua nhiều nhóm đặt ở nhóm học sau cùng; bài chuyên ở cuối chuỗi.
- Bản cho Thùy duyệt ghi số câu sổ tay cạnh từng ý; bản học sinh ẩn phần đó.

### A6b.5 Gõ đề, vẽ hình, ghi kho (bước 7)

- Gõ lại đủ công thức; lời dẫn chỉ có giả thiết, mỗi ý một câu; điểm sinh ra ở ý trước mà ý sau dùng thì ghi `da_biet`. Brief trạm: `k9-hk2-vao-kho-2/brief.md`.
- Hình dựng bằng toạ độ (`may.mjs`), **thử số kết luận của mọi ý trên chính hình đó** — cách này bắt được 4 đề in sai ở lô 2. Máy phải tự báo khi đánh dấu vuông sai chỗ. Hình đề không lộ điều phải chứng minh. Xong phải mở từng hình xem bằng mắt.
- Ghi `da_duyet = false`, bài đích = bài chờ của khối, hình nhãn `ve_moi`. `nhap.mjs` chạy thử trước rồi mới `--ghi`; ghi xong **đọc lại DB** so chữ và ảnh. Bảng mã bài ↔ `HHB`/`HHC` ↔ nhóm nằm ở `ma.json` (DB chưa có bảng nhóm bài, §A9).

### A6b.6 Giải (bước 8)

- Chỉ giải **sau khi sổ tay đã được duyệt**: lời giải theo đúng lối của sổ tay, cùng tên lí do, cùng mức kiến thức.
- Khuôn và luật giải: `spec-giai-bai.md` §A6b / §A6c + mục Hình của khối. Câu nào có trong chuỗi sổ tay thì theo cách của sổ tay, nhưng **viết đủ trong lời giải** — không trỏ "câu 5 sổ tay" vì câu trong kho phải tự đứng.
- Làm lô mẫu vài bài trước, soát kĩ, rồi mới chia trạm. Người kiểm đọc độc lập: đúng toán · đúng phạm vi · đúng khuôn · hình khớp ý. Ghi vào kho vẫn **chờ trưởng khối duyệt**.

## A7. Đánh giá

### A7.1 Hai bảng tính riêng ✅ Thùy

- **Một ý chấm một lần, tính vào cả hai bảng:** *bảng Mô hình* (theo nhóm bài, gom dưới mô hình) và *bảng Dạng bài hình*. *"Làm 1 bài đánh giá cả 2 vì góc nhìn khác nhau."*
- Một lần đo của nhóm D = trung bình các ý thuộc D trong một bài làm. Một lần đo của dạng Z = trung bình các ý thuộc Z trong bài làm đó.
- **Mô hình chỉ là chỗ gom** các nhóm bài để xem. 📝 Không kết luận đạt / yếu riêng cho mô hình.
- **✅ Thùy 19/12 — bài tập giao lúc dạy bài học cũng tính vào đúng hai bảng này.** Không có bảng thứ ba cho bài học.
- **Chuỗi nhóm bài (lý thuyết) không có điểm.** Điểm chỉ đến từ bài làm lấy ở kho bài tập.
- **Công thức không đổi** (`spec-mastery.md` §1, §2, §4): chỉ bài test tính · ≤ 3 lần gần nhất · 30 ngày · ngưỡng 80 / 50.

### A7.2 Đọc chéo hai bảng ✅ Thùy (nguyên tắc) · 📝 (bảng kết luận)

Thùy: *"Nếu học sinh làm bài khác mà đúng bài Z thì vấn đề của học sinh đó là nhóm D và ngược lại."*

Em sai một ý mang nhãn (nhóm D, dạng Z). Nhìn sang các ý khác em đã làm:

| Dạng Z ở nhóm khác | Nhóm D ở dạng khác | Kết luận |
|---|---|---|
| đúng | sai hoặc chưa có | hổng **nhóm D**: có kiến thức, chưa quen chùm bài này ⇒ học lại chuỗi nhóm D rồi luyện D |
| sai hoặc chưa có | đúng | hổng **dạng Z**: quen chùm bài, thiếu kiến thức ⇒ học lại bài học chứa dạng Z rồi luyện Z |
| sai | sai | hổng **cả hai** ⇒ học Z trước, D sau |
| sai | chưa có | nghiêng về **dạng Z**, cần thêm một ý có D mà không có Z |
| chưa có | sai | nghiêng về **nhóm D**, cần thêm một ý có Z mà không có D |
| đúng | đúng | chưa kết luận được, có thể do riêng ý đó ⇒ theo dõi thêm |
| chưa có | chưa có | **chưa phân biệt được** ⇒ máy gợi ý một ý có Z mà không có D, và một ý có D mà không có Z, đưa vào bài test tới |

- Muốn đọc chéo được thì trong kho mỗi dạng phải xuất hiện ở nhiều nhóm và ngược lại. Z và D lúc nào cũng đi cùng nhau ⇒ hai nhãn không tách được; máy báo những cặp như vậy cho trưởng khối.
- Đứng trên vai: chẩn đoán nhận thức (*cognitive diagnosis*, Q-matrix của Tatsuoka) — một câu gắn nhiều thuộc tính, tìm thuộc tính hổng bằng cách so các câu chung và khác thuộc tính.

### A7.3 Màn, KPI, điểm cũ

- **Màn riêng cho Hình** ✅, hai bảng đặt cạnh nhau. Bấm ô nhóm bài ⇒ các ý đã làm, mỗi ý kèm dạng và kết quả của dạng đó ở chỗ khác; bấm ô dạng ⇒ ngược lại.
- 📝 **KPI:** hai số riêng, *nhóm bài yếu* và *dạng bài hình yếu*, không cộng vào nhau vì một ý sai nằm ở cả hai. Bổ trợ yếu giao theo kết luận đọc chéo, không giao cả hai mặc định. Thay chốt 30/11 "mô hình tính như nhóm".
- **⚠ Mật độ đo:** trung vị mỗi em trong 30 ngày có 42 ý Hình ở K7, 22 ở K8, 23 ở K9, trong khi sổ tay K9 kì 2 đã có 24 nhóm. Nhiều ô sẽ là "chưa đo"; bài test phải chọn ý theo nhóm và dạng đang dạy.
- **📝 Điểm cũ:** bài đã chấm từng ý ⇒ tính lại theo hai nhãn của ý. Bài từng chấm chung một ô (từ 01/10: 1.720 lượt BTVN, 416 ET, 43 MT) ⇒ không biết ý nào sai, không tính. Báo cáo tuần đã nộp và ảnh chụp tuần cũ giữ nguyên.

## A7b. Bổ trợ Hình tách riêng

Thùy 18/12: *"T nghĩ bổ trợ cũng tách riêng ra luôn cho đỡ lỗi."*

### A7b.1 Vì sao

- Bổ trợ Đại chạy theo *nhóm → dạng → câu*. Hình chạy theo *nhóm bài và dạng bài hình → ý trong bài*, học giấy, không trắc nghiệm, chấm từng ý. Ép chung thì mô hình phải đóng vai một "dạng" giả (§D7.5a), chấm theo cả bài, và ca trên app không có bài mô hình.
- Thùy 18/12: *"Thực tế không bổ trợ Hình và Đại cùng nhau bao giờ cả, vẫn luôn riêng."* **Hệ thống đang không giữ luật đó.** Đo 03/12 → 18/12, môn Toán:
  - 619 lần chốt: 521 chỉ Đại · 47 chỉ Hình · **51 chọn cả hai trong một lần chốt** (K7 36 / 86), vì popup liệt kê chung và mỗi em chỉ được mở một hoạt động cho cả môn;
  - hậu quả: **25 đề test cuối ca có cả câu Hình lẫn câu Đại** (K7 18 · K11 4 · K8 2 · K9 1), 17 đề học sinh đã làm cả hai phần.

### A7b.2 Tách gì, giữ chung gì 📝

| Tách riêng cho Hình | Giữ chung với Đại |
|---|---|
| phát hiện em yếu (hai bảng + đọc chéo, §A7.2) | chốt ở Hồ sơ học tập, hiệu lực ngay (`spec-bo-tro.md` §0b) |
| khối chốt bổ trợ Hình ở Hồ sơ, danh sách đề xuất riêng | thang mức L1–L4 và ai được dạy mức nào |
| hoạt động bổ trợ Hình, trạng thái, lịch sử | lịch khối, phòng, suất, báo phụ huynh, điểm danh ca |
| nội dung ca: lý thuyết, bài luyện, bài test, cách chấm | Danh sách bổ trợ (thêm bộ lọc Đại / Hình) |
| số liệu, KPI, báo cáo | |

Phần vận hành phải chung vì một em chỉ có một quỹ thời gian: hai hệ xếp lịch riêng sẽ xếp đè ca lên nhau.

### A7b.3 Luật (📝 trừ chỗ ghi ✅)

- **✅ Thùy — bổ trợ Đại và bổ trợ Hình luôn riêng.** Một lần chốt, một ca, một đề test chỉ thuộc một phần. DB chặn trộn, không chỉ nhắc trên màn.
- **Hai phần chạy độc lập:** đang mở bổ trợ Đại không chặn mở bổ trợ Hình, và ngược lại. Trong mỗi phần vẫn tối đa một hoạt động đang mở. Lúc chốt, màn hiện em đang mở gì ở phần kia.
- Em yếu cả hai ⇒ hai lần chốt, hai ca xếp như hai ca bất kỳ; hệ chỉ chặn trùng giờ.
- **Nội dung một ca Hình:**
  1. hổng nhóm bài D ⇒ học lại chuỗi nhóm D (bản in) · hổng dạng Z ⇒ học lại bài học chứa dạng Z;
  2. luyện các ý mang nhãn đó trong kho, ưu tiên bài em chưa làm;
  3. test cuối ca: chấm **từng ý** Đ / C / S, có ít nhất một ý giúp phân biệt D với Z.
- Học và chấm trên **giấy**; không trắc nghiệm (Hình không làm MCQ).
- Kết quả đọc từ hai bảng Hình, không ghi "đạt / chưa đạt".

### A7b.4 Quan hệ với luật cũ

- Thay hướng 30/11 "mô hình đi chung luồng Yếu" (§D7.5a).
- **Không dựng lại "Bổ trợ Hình" đã bỏ 17/11** (bảng `bo_tro_hinh`, 0 ca): đó là một hệ riêng cả lịch lẫn phòng. Cái mới dùng chung bảng hoạt động, chỉ thêm nhãn phần.
- Dữ liệu: `bo_tro_de_xuat` và `bo_tro_yeu` thêm cột `phan` (`chung` = Đại và mọi môn không có Hình · `hinh`), DB tự điền theo mã nhóm; khoá "một hoạt động mở" đổi từ (em, môn) sang (em, môn, phần). Không chép hàm thứ hai.

### A7b.5 H5b bước 1 — đã viết và chạy thử 19/12, CHƯA áp vào hệ thống thật

- **File:** `supabase/migrations/202612190015_bo_tro_tach_dai_hinh.sql.cho-duyet` (đuôi `.cho-duyet` để `npm run migrate` không tự áp; Thùy duyệt thì bỏ đuôi rồi áp). Màn đã sửa trong cùng commit, chạy được cả khi DB chưa áp. Thứ tự: **áp DB trước, deploy sau**.
- **DB chặn trộn ở hai chỗ:** lúc chốt / sửa nhóm, và lúc thêm dạng vào case. Đề test sinh từ dạng của case nên không trộn được nữa.
- **Mức L theo từng hoạt động:** em mở cả hai phần ở hai mức khác nhau thì đơn vị ca, trần đơn vị tuần, mức trên các màn đều theo đúng case; mức chung của em (`hs_level`) = mức cao nhất đang mở.
- **Chặn trùng giờ** giữa ca Đại, ca Hình, ca sau giờ của cùng một em.
- **Màn:** Hồ sơ có hai mục Đại / Hình, chốt · sửa · huỷ riêng; "Kết luận hôm nay" vẫn là một cho cả em · Danh sách bổ trợ lọc Đại / Hình ở DB · nhãn Hình ở Xếp lịch, Trạng thái ca, Theo dõi ca, Sau giờ, cột học sinh. Khối hoặc môn không có Hình: giữ nguyên một mục.
- **Lần chốt trộn cũ:** để nguyên ở phần `chung`; bấm "Sửa mức / nhóm" là bỏ nhóm Hình ra, rồi chốt Hình riêng. Tách hàng loạt cần Thùy duyệt danh sách.

## A8. Bài nhiều ý ngoài Hình (rút gọn K8, K9…)

- Cùng khuôn: bài → ý, mỗi ý một nhãn (Đại dùng dạng bài của bản đồ), chọn ý, chấm từng ý. **Không có mô hình.**
- Khác Hình một điểm: kết quả ý trước không nằm sẵn trong đề ("Rút gọn B") ⇒ ý có thêm cột `ket_qua`, ý sau in "Biết B = …".
- **Đã có nền 16/12:** bảng `kho_bai_y` + 14 bài mẫu K9 (45 ý) chờ duyệt; màn duyệt và builder chưa đọc được. Thiết kế: `kho-rules/dai/lo/k9-tach-y-rut-gon/THIET-KE.md`. Luật kho Đại vẫn ghi ở `spec-kho-cau-hoi.md`; file này chỉ giữ phần khuôn chung.

## A9. Dữ liệu (thiết kế kỹ thuật 📝 — chốt khi viết migration)

| Việc | Cách làm |
|---|---|
| Bài | mã gốc của bài = `coalesce(bai_y, parent_ma_cau, ma_cau)` — cùng khoá nhãn lọc đang dùng; câu một ý thì chính câu là bài |
| Nhóm bài | dùng lại nút `hinh_mo_hinh` (`la_mo_hinh=false`) với một giá trị `vai` mới, thêm cột đề bài đầy đủ; mã giữ nguyên. `vai='nhom_bai'` đang mang nghĩa cũ ⇒ **không** dùng lại giá trị đó |
| Ý → nhóm bài | một bảng gán: mã ý → nhóm bài (mỗi ý tối đa một dòng), kèm nguồn (người / máy), ai, lúc nào. Mô hình suy từ nhóm. Chưa gán = không có dòng |
| Bài → mô hình | dòng gán cho bài mới biết mô hình mà chưa xếp nhóm (danh sách "Chưa xếp nhóm"): mã gốc bài → mô hình gốc. Cột cũ `hinh_hoc_cau_hoi.mo_hinh_id` (300 dòng từ 17/09, trỏ mô hình đời cũ) không dùng lại |
| Ý → dạng bài hình | cột `dang_chinh` của câu-ý, **mỗi ý một giá trị riêng**. Bỏ đoạn ép bài học trong `_trg_hh_y_ghep` và phần lan ở `trg_hh_bai_y_lan`; phần ghép đề và hình giữ nguyên |
| Mã chờ | `HH09000000`… và các nút "không phải kiến thức" (§A4.1) vẫn ở DB vì `dang_chinh` bắt buộc có giá trị, nhưng **không vào đánh giá** |
| Danh mục bài học và dạng bài hình | bài học giữ mã `HH…`, bất biến. Dạng bài hình là tầng dưới của bài học, mã riêng cấp một lần. Đặt ở bảng nào (thêm loại + cha vào `hinh_hoc_bai` hay bảng riêng) chốt khi viết migration H1; `dang_chinh` phải trỏ được vào dạng |
| Đề xuất nhãn từng ý | bảng đề xuất riêng cho cả hai nhãn, máy chỉ ghi vào đó; người duyệt thì mới sang bảng gán / `dang_chinh` |
| Đo theo nhóm bài, dạng bài hình | nối ô chấm của ý với nhãn **hiện tại** của ý, để gán lại thì điểm cũ đi theo. Hiện mã bài học đang chép sẵn trong ô chấm |
| Bản Luyện cũ | 676 bài nối về câu gốc qua `nguon_ma_cau`. Số ý hai bản khớp ở 466 / 495 bài; **29 bài lệch phải xem tay**, không ghép theo thứ tự ý |

- Phải rà trước khi sửa: 17 hàm DB đọc `hinh_hoc_bai_y` · 31 hàm đọc `dang_chinh` của câu Hình · 47 hàm đọc `hinh_bai` / `hinh_y`.
- Mỗi migration đi theo phiếu 10 câu (`spec-kien-truc.md` §9), thử qua API trước khi coi là xong, và **xin Thùy trước khi áp**.

## A10. Thứ tự làm (mỗi đợt một lệnh của Thùy)

| Đợt | Việc | Ghi DB? |
|---|---|---|
| **H0 — mẫu K9** | một mô hình *Hai tiếp tuyến*: chuỗi nhóm bài để in + khoảng 20 bài thi gán đủ hai nhãn từng ý · trang xem thử: kho hai lối vào, hai bảng đánh giá, đọc chéo | Không |
| **H1 — nền** | bảng nhóm bài, bảng gán ý → nhóm, gỡ phần ép cả bài một bài học. Mọi ý giữ bài học cũ ⇒ **số đánh giá không đổi** | Có |
| **H2 — màn kho + duyệt** | thẻ cả bài, ý sáng / mờ, duyệt hai nhãn từng ý | Ít (hàm đọc, hàm duyệt) |
| **H2c — chống trùng** 📝 | đánh dấu câu trùng cho Hình lúc nhập đề (hiện chỉ có Đại); gom các bản thừa về một bản gốc, giữ điểm cũ, không xoá. Làm **trước H3b** để khỏi gán nhãn hai lần cho một bài | Có |
| **H2b — danh mục dạng bài hình** | soạn dạng cho từng bài học, Thùy duyệt; K9 kì 2 trước | Có, sau khi duyệt |
| **H3 — dựng chuỗi nhóm bài** | gộp nút cũ thành nhóm theo §A5b.5; K9 lấy từ sổ tay. **Đã làm 19/12: K9 kì 2, 6 mô hình, 24 nhóm, 208 bài mẫu ở chủ đề NCD00289** (nhóm = nút con `gt_thay_the`, đề đầy đủ; script `kho-rules/hinh/lo/k9-hk2-mo-hinh-vao-kho/`) | Có |
| **H3b — gán nhóm bài + dạng bài hình từng ý** | máy đề xuất, trưởng khối duyệt; K9 → K8 → K7 | Có |
| **H4 — builder** | chọn ý từ mọi kho, gợi ý mới, báo trùng theo bài | Ít |
| **H5 — đánh giá** | màn Hình hai bảng + đọc chéo; KPI · báo cáo tuần · bổ trợ theo hai bảng | Có |
| **H5b — bổ trợ Hình riêng** | bước 1: tách hoạt động Đại / Hình, cấm trộn trong một ca — **làm được ngay, không phải chờ gán nhãn** (19/12: viết + chạy thử xong, chờ Thùy cho áp — §A7b.5) · bước 2: nội dung ca theo §A7b.3, sau khi khối đã gán nhãn xong | Có |
| **H6 — gộp bản Luyện** | nối điểm cũ về bài gốc, ngừng nhập kho Luyện | Có |

H1 trước H3, H3 trước H3b (có nhóm rồi mới gán). H5 chỉ bật cho khối đã gán xong, nếu không bảng sẽ trống.

## A11. Luật cũ sẽ bị thay — vẫn hiệu lực tới khi đợt tương ứng xong

| Luật đang chạy | Ngày | Ở đâu | Thay bằng | Đợt |
|---|---|---|---|---|
| Mọi ý thuộc bài học của bài | 09/11 | §B9 | mỗi ý một dạng bài hình riêng và một nhóm bài riêng (A3) | H1, H3b |
| Bài học vừa là đơn vị dạy vừa là đơn vị đánh giá, không có tầng dưới | 14/10 | §B9 | bài học chỉ để dạy; dạng bài hình nằm dưới bài học và là đơn vị đánh giá (A4) | H2b, H5 |
| "Yêu cầu của đề" (chứng minh vuông góc, tính góc…) không là tầng bản đồ | 14/11 (8T) | §B7 | được dùng trong tên dạng, nhưng luôn kèm kiến thức (A4.0). Khối 8T giữ luật cũ, hỏi riêng sau cùng | H2b |
| Bài nhiều ý xếp cả bài theo đích ý cuối (10 chuyên đề K8, 3 bài Thẳng hàng K7) | 16/11, 23/11 | §B9 | mỗi ý vào dạng bài hình và nhóm bài của nó | H3b |
| Học và Luyện là hai kho, chép câu Học sang Luyện | 14/10, 08/12 | §B10.6 · Phần E | một kho, từng ý gán hai nhãn | H6 |
| Duyệt câu chọn Hình học → bài học **hoặc** Hình luyện → mô hình, cho cả bài | 11/12 | Phần E | chọn **cả hai**: nhóm bài và dạng bài hình, cho từng ý | H2 |
| Đo chính ở mô hình, mô hình tính như nhóm (nhóm yếu, KPI) | 30/11 | §C6.1 · §C6.3 | đo ở nhóm bài (mô hình chỉ gom) và ở dạng bài hình (A7) | H5 |
| Mô hình đi chung luồng bổ trợ Yếu với Đại, đóng vai một "dạng" | 30/11, 01/12 | §D7.5a | bổ trợ Hình riêng (A7b) | H5b |
| Mỗi em × môn tối đa một hoạt động bổ trợ mở | 03/12 | `spec-bo-tro.md` §0b.3 | một cho Đại, một cho Hình (A7b.3) | H5b |
| Cấp phụ của mô hình = nốt trên cây | 30/11 | §C6.1 | nhóm bài (A5b, A7) | H5 |
| Cây giả thiết: bài treo vào từng nút, nhánh rẽ từ giả thiết, giả thiết cộng dồn | 22/10, 21/11 | §B10.1 · §B10.2 | mô hình → nhóm bài → bài mẫu, mỗi nhóm một đề bài đầy đủ (A5b) | H3 |
| "Nhóm bài" = nhiều cách hỏi của một bài (sự kiện A·B·C) | 09/11, 23/11 | §B10.3 · §B10.5 | "nhóm bài" = chùm bài; nhiều cách hỏi thành khung trong nhóm | H3 |
| Trọng điểm (nốt đánh dấu hoặc nhóm bài) | 09/11 | §B10.1 | bỏ, nhóm bài thay vai (đang bật 0 nốt) 📝 | H3 |
| Giáo trình gợi ý nguyên bài đủ mọi ý | 16/11 | `spec-giai-bai.md` (Hình › Tách ý, mục 4) | tick sẵn ý mang nhãn đang chọn (A6) | H4 |

## A12. Chờ Thùy

| # | Câu hỏi | Đề xuất đang ghi trong spec |
|---|---|---|
| 1 | KPI / số nhóm yếu của Hình đếm gì? | Hai số riêng: nhóm bài yếu và dạng bài hình yếu, không cộng; không đếm mô hình |
| 2 | Kho nào làm gốc? | Kho Hình–Học (cũ); kho Hình–Luyện (cũ) chỉ còn lịch sử |
| 3 | Điểm cũ? | Bài chấm từng ý thì tính lại theo hai nhãn; bài chấm chung một ô thì không tính |
| 4 | Bài mẫu trong chuỗi có được đem giao / kiểm tra không? | Không, vì lời giải đã in cho học sinh |
| 5 | Khối 8T có chuyển theo khuôn mới? | Để sau cùng |
| 6 | Nhóm bài tối thiểu mấy bài mẫu? | 3; ít hơn thì gộp |
| 7 | Danh sách dạng bài hình K9 kì 2 (`reports/dang-bai-hinh-9-hk2.html`, 20 dạng)? | Duyệt rồi mới ghi DB và gán từng ý; số ý trong trang là máy xếp thử |
| 8 | Câu hỏi không gắn một kiến thức (thẳng hàng, trung điểm, cố định, lớn nhất – nhỏ nhất, tính độ dài)? | Cho thành dạng riêng ở mục "Bài toán tổng hợp", là ngoại lệ duy nhất của luật "dạng phải kèm kiến thức" |
| 9 | Một ý hỏi hai việc ("chứng minh AB·AC = AD·AK và DF ∥ BE"; máy đếm 167 / 747 ý ở K9 kì 2)? | Gán theo việc hỏi sau, thường là việc khó hơn; không tách ý vì phải giữ nguyên đề |

*Đã chốt 18/12:* mỗi ý hai nhãn, nhóm bài (Hình luyện) và bài học (Hình học) · hai bảng đánh giá tính riêng, đọc chéo để tìm chỗ hổng · chuỗi nhóm bài là lý thuyết để in, kho bài tập để luyện · một kho · Hình có bản đồ riêng, theo dõi độc lập với Đại · bổ trợ Hình tách riêng.

*Đã chốt 19/12:* ba phần của chủ đề Hình — bài học (để dạy) · dạng bài hình · mô hình · bài tập giao khi dạy bài học vẫn lấy ở kho chung và tính theo dạng + nhóm bài · thôi dùng tên "Hình học", "Hình luyện" cho kiến trúc mới. Nhãn "bài học" của từng ý trong chốt 18/12 đổi thành "dạng bài hình".

---

# PHẦN B — BẢN ĐỒ VÀ KHO ĐANG CHẠY

> Nguyên văn từ `spec-ban-do-toan.md` (18/12). Số mục giữ như cũ, thêm chữ B (§9 ⇒ §B9). Trong phần này, "§7 · §9 · §10" là mục của chính file này; các số khác (§1–§6, §8, §11, §12) vẫn là mục của `spec-ban-do-toan.md`.
> Luật nào sắp bị thay: bảng §A11.

## B7. Hình — vùng chung

- Chủ đề Hình (`nhanh='hinh'`) mang cả bài học (Học) lẫn mô hình (Luyện). Đo 17/11: 13 chủ đề Hình (K7 3 · K8 2 · 8T 5 · K9 2 · K11 1).
- **Luật chia (Thùy 14/11, 8T):** MỘT chiều = **KIẾN THỨC** (đối tượng / định lí có lý thuyết riêng). "Yêu cầu của đề" (chứng minh vuông góc, tính góc…) **không** là tầng bản đồ. Câu xếp theo kiến thức lời giải thật sự cần ("dạng sau thắng"). Mỗi chuyên đề nằm trọn một phía của một kiến thức then chốt (vd chuyên đề Thalès **cấm** đồng dạng / hệ thức lượng / diện tích).
- **Thang đo Hình = 3 lần** (CEO 14/10) cho cả Học lẫn Luyện — công thức ở `spec-mastery.md` §1, §6.

## B9. Hình–Học — bài học là nút (khuôn 3 tầng)

- **Chủ đề → bài học → câu** (`hinh_hoc_bai` → `hinh_hoc_cau_hoi`). Không tầng chuyên đề giả, không ép vào 4 tầng Đại, **không có mô hình** (CEO 14/10).
- **Đo ở BÀI HỌC, không ở bài tập** (bài tập hình gần như duy nhất): bài học = dạng = nhóm = chuyên đề khi cuộn lên (`hinh_hoc_bai.ma_dang = ma_bai`, 0 lệch đo 17/11). **Đơn vị là bài học (kiến thức), không phải buổi** — buổi nào dạy bài nào là việc của giáo trình.
- Bài học lên bản đồ mới qua `hinh_hoc_bai.chu_de_id → dai_bdm_chu_de` (vùng `hinh`); `ma_chuyen_de` / `ten_chuyen_de` chỉ là cột bản đồ cũ.
- **Bài nhiều ý** (Thùy 09/11, đảo luật 21/09 "Hình không tách ý"): `hinh_hoc_bai_y` (`HHB…`, lời dẫn + hình chung, thuộc 1 bài học); mỗi ý = 1 câu `hinh_hoc_cau_hoi` có `bai_y` · `nhan_y` · `cau_hoi_y` (+ `da_biet`); trigger **ghép** `noi_dung` + **ép** `anh_de` / `dang_chinh` theo bài ⇒ mọi nơi đọc câu chạy như cũ, mỗi ý là 1 ô chấm; sửa thẳng `noi_dung` của ý bị từ chối. "Về đánh giá không khác — mọi ý thuộc bài học đó." Câu cả bài cũ giữ cho tài liệu / điểm cũ, rút khỏi kho (không xoá). UI giả thiết của ý: tô nền, không ghi chữ "Đã biết" (Thùy 16/11). **Chọn lẻ ý (Thùy 28/11):** chỉ chọn ý c (không a, b) ⇒ đề KHÔNG có câu hỏi của a, b nhưng VẪN có giả thiết (`da_biet`) mà a, b thêm vào — `noi_dung` của ý = lời dẫn + giả thiết các ý TRƯỚC (bỏ trùng, theo nhãn) + giả thiết của chính ý + câu hỏi ý (mig 202611281536). Giả thiết của ý gồm `da_biet` (nhập tay) **và** `gia_thiet_them` (mig 202611281556 — DB tự tách từ `cau_hoi_y`: phần đứng trước câu lệnh hỏi đầu tiên Chứng minh / Tính / Tìm…; ý bắt đầu bằng câu hỏi ⇒ rỗng; đúng ~915 / 2.909 ý). Tách sai một ý ⇒ nhập giả thiết đúng vào `da_biet` của ý SAU (được ưu tiên, bỏ trùng).
  - **⚠ Câu GỐC đã tách ý luôn `rut_khoi_kho=true`** (giữ cho tài liệu / điểm cũ; các ý là bản vào kho) — bật nhầm gốc ⇒ kho hiện trùng cả bài + ý (lỗi 23/11, `hh-k8-goc-chuoi-rut-khoi-kho.mjs`). **⚠ LUẬT DỜI BÀI (lỗi 23/11 — đọc trước khi đẩy câu Hình vào bài khác):** câu đã tách ý thì **bài nằm ở THẺ Ý** (`hinh_hoc_bai_y.dang_chinh`), không ở câu gốc; trigger `_trg_hh_y_ghep` ép `dang_chinh` của mọi ý theo thẻ, và `count_cau_by_bai_hh` (màn kho) **ẩn câu gốc đã có thẻ ý, đếm / hiện các ý**. Muốn dời cả chuỗi sang bài khác: (1) `update hinh_hoc_bai_y set dang_chinh = <bài mới>` — trigger `trg_hh_bai_y_lan` tự lan sang mọi ý; (2) đổi luôn `dang_chinh` câu gốc cho khớp (câu gốc giữ cho tài liệu / điểm cũ); (3) duyệt các ý (`da_duyet`), không chỉ câu gốc; (4) đọc lại bằng chính công thức đếm của `count_cau_by_bai_hh`, không tin đếm câu gốc. Chỉ đổi câu gốc ⇒ kho bài đích báo "chưa có câu" còn ý kẹt ở bài cũ (đã dính 23/11: 136 câu cuối kì 1 K8). **Hình vẽ của chuỗi ở `hinh_hoc_bai_y.anh_de`** (trigger ép cho mọi ý) — câu nhập từ đề thi thường để hình ở `anh_dap_an` (ảnh dưới lời giải) nên khi đẩy vào kho phải gán `anh_de` của thẻ ý := `anh_dap_an` của câu gốc, không thì kho không hiện hình (`hh-k8-cuoi-ki-hinh-vao-de.mjs`, 23/11) — **và gán luôn `anh_de` của câu gốc** (danh sách kho vẫn liệt kê câu gốc; `hh-k8-hinh-goc-theo-the-y.mjs`). Lời dẫn / chữ đề của câu đã tách ý sửa ở thẻ ý (`loi_dan`) hoặc `cau_hoi_y`, không sửa `noi_dung` (bị từ chối). Script máy được ghi dù bản đồ khoá; mẫu: `scripts/kho/hh-k8-cuoi-ki-doi-the-y.mjs`.
- **Độ khó Hình–Học (CEO 27/09, ghi spec 23/11):** độ khó nằm **ở BÀI HỌC**, không ở câu và không ở nút khác — Hình không có tầng "dạng bài" riêng (bài học = dạng, xem trên), nên **thay hẳn bậc S/A/B/C** của Đại bằng **độ khó 1–5** (`hinh_hoc_bai.muc_do`, smallint, NULL = chưa đánh — "chưa đánh" là trạng thái thật, không đoán, không mặc định 3; khác Đại/KHTN `muc_do ?? 3`).
  - **Đặt:** chip tròn góc phải header thẻ bài (`BaiCard`, `KhoHinhHocScreen.tsx`) dùng **module độ khó chung `DoKhoChon`** (§8.3): bấm chip ⇒ popup chọn 1–5 (✕ = bỏ), ghi ngay `updateHinhHocBai(ma_bai, {muc_do})` rồi tải lại. *(Cách "bấm xoay 1→2→3→4→5→bỏ" cũ đã bỏ 24/11 — bất tiện.)*
  - **Màu** (ramp ấm, đồng bộ `MUCDO_TONE` của Đại): 1 emerald · 2 lime · 3 amber · 4 orange · 5 rose (chữ trắng); chưa đánh = xám nhạt, chữ "?".
  - **Dùng:** `muc_do` truyền sang bộ chọn dạng (`DangPicker.mucDo`, `hinhhoc.ts` `leafTen/mucDo`) để lọc / ghi snapshot khi gán đề (`detest.ts` `mucDo`); `api.ts` ghi chú "Hình: độ khó ở Bài, không ở node".
  - **Hình–Luyện có nhãn độ khó RIÊNG** (1–5, **trên bài mô hình** — nốt `hinh_baitoan`, bảng `hinh_baitoan_do_kho`, ghi qua `fn_hl_bai_do_kho_dat`, đọc `fn_hl_bai_nhan_cay`; ý trong kho kế thừa từ nốt) — §10.5; hai thang độc lập, **không quy đổi** giữa độ khó bài học (Học) và độ khó nốt (Luyện).
  - Đo 23/11: `muc_do` có giá trị ở **1/86** bài học Hình (K9) — các khối còn lại chưa đánh · nhãn độ khó nốt Luyện **0** dòng ⇒ chức năng đã build, **chưa có dữ liệu** (việc của trưởng khối Hình, cùng loại L14).
- **Hình–Học KHÔNG có tầng dạng bài riêng (Thùy 23/11 — chốt, thay lời "ba tầng có tên khác nhau" cùng ngày):** *bài học vừa là chuyên đề, vừa là nhóm bài*; "Hình học không cần dạng bài — nếu cần phải có thì giống nhóm luôn" ⇒ giữ luật 28/10 (bài học = dạng = nhóm = chuyên đề cùng tên), **không đổi DB, không đổi hàm cuộn lên mastery**. Đánh giá HS ở các tầng khác nhau vẫn có qua chủ đề → bài học.
- **Bốn + sáu bài "Chuyên đề" K8 (Thùy 23/11):** là **chuyên đề NÂNG CAO gắn với CÂU CUỐI của bài hình nhiều câu** — logic xếp câu Hình thi theo **đích của ý cuối** (ngoại lệ luật 14/11 §7 "yêu cầu của đề không là tầng bản đồ" — Thùy chốt cho phép). Chủ đề Thales (NCD00209), thứ tự 17–26: HH00173 vuông góc · HH00174 song song · HH00175 thẳng hàng – đồng quy · HH00176 hệ thức · HH00183 tứ giác đặc biệt · HH00184 tìm điều kiện để tứ giác đặc biệt · HH00185 trung điểm · HH00186 yếu tố đặc biệt trong tam giác (phân giác · cân · trọng tâm · trực tâm) · HH00187 tính độ dài – tỉ số – diện tích · HH00188 bài toán thực tế. Kho của chúng là kho thường như Thales / đường trung bình (câu `hinh_hoc_cau_hoi.dang_chinh`). Đã đẩy **136/136 câu cuối kì 1 K8** (nguồn: `k8-de-thi.json`, 136 câu "cuối học kì 1") vào kho chuẩn — câu lẻ HHC015574 ("Chứng minh BK=CE") xếp vào HH00176 hệ thức. **Duyệt câu 23/11 (Thùy "tự duyệt luôn"):** 136/136 câu `da_duyet=true`, `duyet_nguon='ai'`, `duyet_boi` NULL — trong đó 2 câu máy nghi đề gốc lỗi được **sửa chữ đề rồi duyệt** (Thùy 23/11 "Sửa rồi duyệt"): HHC015483 thêm định nghĩa E ("Gọi D, E lần lượt là điểm đối xứng với H qua AB và AC"), HHC015613 ý a "DECF" → "EMCF"; bản lùi `_luu-tru/du-lieu/hh-k8-sua-de-2-cau-loi-23-11.json`. 10 bài chuyên đề đều `da_duyet=true` (HH00183–188 do Claude duyệt, `duyet_boi` NULL). Đa số câu đề thi Hình không kèm hình (HS tự vẽ) — chỉ 8/136 có `anh_de`; cả 136 có lời giải. **Lưu ý kỹ thuật:** 136 câu này đã TÁCH Ý (`hinh_hoc_bai_y`) — màn kho ẩn câu gốc, hiện thẻ ý (434 ý) nên dời bài phải đổi `hinh_hoc_bai_y.dang_chinh` (trigger lan sang các ý), không chỉ câu gốc (`hh-k8-cuoi-ki-doi-the-y.mjs`). Script `scripts/kho/hh-k8-cuoi-ki-*.mjs`, bản lùi `_luu-tru/du-lieu/hh-k8-cuoi-ki-vao-chuyen-de-23-11.json`. Cách xếp: vế "Chứng minh…" cuối của ý cuối (hoặc khẳng định trần ở ý cuối); đề "Tính / Tìm điều kiện / thực tế" xếp theo từ khoá ở ý cuối; chỉ dời khi chắc.
- **Độ khó 10 bài chuyên đề K8 (Thùy 23/11, theo đề xuất của Claude — Thùy sửa được bằng chip):** HH00173 vuông góc **4** · HH00174 song song **3** · HH00175 thẳng hàng – đồng quy **5** · HH00176 hệ thức **5** · HH00183 tứ giác đặc biệt **3** · HH00184 tìm điều kiện **4** · HH00185 trung điểm **3** · HH00186 yếu tố đặc biệt trong tam giác **4** · HH00187 tính độ dài – tỉ số – diện tích **3** · HH00188 bài toán thực tế **2**. Thang 1–5 tương đối trong nhóm chuyên đề nâng cao; các bài học K8 cũ vẫn chưa đánh (NULL). Script `scripts/kho/hh-k8-chuyen-de-duyet-cau-do-kho.mjs`.
- **Ba bài Thẳng hàng K7 — HH00170 cùng đường · HH00171 cộng góc · HH00172 tiên đề Ơ-clit (Thùy 16/11; đẩy thêm 23/11 — "sao ít bài tập thế, đẩy thêm vào đi", "đẩy luôn"):** bài hình nhiều ý mà **ý trọng tâm là chứng minh ba điểm thẳng hàng** thì **CẢ BÀI (đủ ý a–b–c…) nằm ở bài Thẳng hàng theo PHƯƠNG PHÁP của ý đó** (luật phân dạng + bảng được thêm / cấm: `spec-giai-bai.md` Khối 7 › Hình). Cùng khuôn với 10 bài "Chuyên đề" K8 ở trên: xếp theo đích của ý cuối.
  - **Vì sao trước 23/11 mỗi bài chỉ 6 bài–ý:** đợt 16/11 chỉ chuyển ý ĐÃ tách bài–ý; 32 câu nhiều ý CHƯA tách (đề thi nhập 13/11, nằm ở dạng chờ `HH07000000`) được ghi "cần tách trước" rồi bỏ đó. 23/11 quét lại K7: 72 câu / ý có chứng minh thẳng hàng nằm ngoài ba bài; **đọc lời giải từng câu** (không lọc bằng từ khoá — "kề bù", "$180^\circ$" có ở gần hết lời giải) ⇒ 36 câu nhiều ý chưa tách thuộc ba phương pháp.
  - **Đã làm 23/11:** tách bài–ý + đưa cả bài vào bài đích: **HH00170 +12 bài–ý / +46 ý ⇒ 18 bài–ý · 65 câu** · **HH00171 +10 / +36 ⇒ 16 · 57** · **HH00172 +7 / +26 ⇒ 13 · 49** (đếm bằng đúng công thức của `count_cau_by_bai_hh`; thẻ ý: HH00171 `HHB001510–001519` · HH00170 `HHB001543–001554` · HH00172 `HHB001555–001561`). Câu gốc: `rut_khoi_kho=true`, `dang_chinh` đổi theo thẻ ý (LUẬT DỜI BÀI ở trên), không xoá, không sửa chữ. **108 ý mới CHƯA duyệt** (`da_duyet=false`, vẫn tính kho chuẩn như câu gốc) — chờ trưởng khối 7. Công cụ: `scripts/hinh-k7-cong-goc-them.mjs --dich HH00170|HH00171|HH00172 [--ghi]` · `scripts/hinh-k7-thang-hang-goc-khop-the-y.mjs`.
  - **KHÔNG đưa (7 câu, vẫn ở `HH07000000`):** trùng đề với bản đã đưa (chỉ khác cách gõ, vd có / không `\widehat`): `HHC015116` · `HHC015146` · `HHC015160` · `HHC015167` · `HHC015200` — hai bản trùng chỉ lấy MỘT; máy kiểm `nghi` (đề bị đổi theo suy luận, cần người xác nhận đề gốc): `HHC015089` · `HHC015210`.
  - **Thiếu, đã biết (23/11):** **25 / 29 bài–ý mới KHÔNG có hình** (đề thi nhập chỉ có chữ; cả `anh_de` lẫn `anh_dap_an` trống) ⇒ cần vẽ mới (`ve_moi_xuat.mjs`, §12b #9) · "qua một điểm chỉ có một đường vuông góc ⇒ hai đường trùng" đang xếp HH00172 từ 16/11, **chờ Thùy xác nhận** (§12b #10) · nhiều bài cùng một họ đề (vd 5 bài "phân giác $BD$, $BE=BA$, $AF=CE$ ⇒ $F, D, E$ thẳng hàng" ở HH00171) — đề thật của các trường, giữ hết.
- Cụm Hình–Học: `hinh_hoc_cum_bai` (15) + `hinh_hoc_cum_tien_de` (0) — luật cụm §3.5.
- Màn: `KhoHinhHocScreen` (tái dùng `LyThuyetModal`). **Lối vào đích: chỉ còn Bản đồ mới** (CEO 14/10); lối cũ Kho › Hình học (Học | Luyện) chạy song song tới khi Bản đồ mới ổn định, không phát triển thêm.
- Đo 17/11: **82 bài học** (K7 24 · K8 16 · K9 12 · K11 9 · 8T 21), 56 bài gắn chủ đề bản đồ mới · **9.139 câu sống** (trên 70 bài) · 937 bài nhiều ý. 8T: 5 chủ đề · 20 bài có mô tả, **0 lý thuyết + ví dụ** (Thùy 14/11 cần đủ 5 phần).

## B10. Hình–Luyện — cây mô hình (khuôn mô hình–bài–ý)

### B10.1 Các tầng (Thùy 09/11 — thay "nhóm mô hình" 18/10)

| Tầng | Là gì | Đánh giá? | Ứng với Đại (báo cáo) | DB |
|---|---|---|---|---|
| **Chủ đề** | gom | gom | chủ đề | `dai_bdm_chu_de` (`hinh`) · `hinh_mo_hinh.chu_de_id` chỉ ở gốc |
| **Mô hình** | gốc cây: bó giả thiết gốc + hình | **CÓ — tầng chính**, gộp mọi nốt | chuyên đề | `hinh_mo_hinh` `phan='luyen'`, `la_mo_hinh`, không cha |
| **Trọng điểm** | **nhóm bài** (luôn là trọng điểm) **hoặc** một nốt được đánh dấu | **CÓ — đánh giá sâu** | dạng bài | nút `vai='nhom_bai'` · `hinh_baitoan.la_trong_diem` |
| Nhánh / giả thiết | cấu trúc dựng đề (giả thiết hiệu lực) | không — báo cáo không hiện | — | `hinh_mo_hinh` `la_mo_hinh=false` + cạnh `hinh_mo_hinh_cha(chinh)` |
| **Nốt (bài mô hình)** | bài toán nhỏ / tính chất chuẩn (B1, B2…) | hạt đo (thang 3) | câu | `hinh_baitoan` |
| Bài kho · ý | đề thi thật nhiều ý · từng ý | đo ở ý, quy về nốt | — | `hinh_bai` (`HLB`) · `hinh_y` (`HLY`) |

- **⭐ Phần ĐO (Thùy 30/11 — nguồn đúng: `spec-mastery.md` §6):** Hình–Luyện đo **CHÍNH theo mô hình** (gốc cây), **PHỤ theo nốt trên cây**; Hình–Học đo theo bài học; cả hai phải lên Dashboard học tập. Cột "Đánh giá?" của bảng trên đọc theo luật này — trọng điểm / nhóm bài có còn là cấp đo hay không: chờ Thùy (`spec-mastery` §6.3 b).
- "Trọng điểm có thể không có nhóm bài, nhưng nhóm bài chắc chắn là trọng điểm." Đánh dấu trọng điểm: **trưởng khối trở lên** bật / tắt trên bản đồ (`fn_hl_trong_diem_dat`).
- **Mô hình con kiểu cũ** (viền đứt, đi vào màn riêng): `la_mo_hinh=true` có cha.
- Đứng trên vai (R7): *rooted ordered tree* + *path-condition* (symbolic execution) cho giả thiết hiệu lực · định lý & định lý đảo / *two-out-of-three* cho nhóm bài · *anchor tasks* (learning progressions) cho trọng điểm · *testlet* (Wainer & Kiely) cho bài kho nhiều ý · *problem family* (Pólya).

### B10.2 Luật cây (Thùy 22/10 — THAY "rẽ nhánh từ bài mẹ" 14/10)

- **Giả thiết nối giả thiết, bài nối bài.** Giả thiết mô hình (gốc chuỗi) và mỗi giả thiết thêm là CÙNG một kiểu nút. Nhánh rẽ ra từ **giả thiết**, không từ bài. **Không bao giờ bài nối vào giả thiết**; bài chỉ nối bài theo trước → sau (tiền đề, AND, nhiều cái được).
- Cạnh cha: `hinh_mo_hinh_cha(mo_hinh_id → cha_id, chinh)`; **một cha** (unique). ⭐ **Bỏ nhánh chính / phụ** [21/11 · Thùy: "chỉ là nhánh thôi, vì có nhiều bài không sâu nhưng rất rộng — nhiều nhánh"]: các nhánh con của một giả thiết là **song song, ngang hàng**; không còn "nhánh chính". Cột `chinh` **giữ nguyên trong DB** (không xoá) nhưng chuỗi dựng từ 21/11 luôn `chinh=false`; luật cũ "`chinh=true` ≤ 1/cha" hết hiệu lực. Các cạnh `chinh=true` cũ (K8 · K9) để nguyên tới khi sửa code (§12b #8).
- RPC: `fn_hl_them_gia_thiet(cha, ten, gt_them, chinh)` · `fn_hl_doi_cha_gia_thiet` · `fn_hl_them_bai` / `fn_hl_them_bai_sau` · `fn_hl_sua_bai` (bài + cách giải mặc định + tiền đề trong 1 transaction; tiền đề phải cùng cây) · `fn_hl_chuyen_bai` (cùng cây; cấm vòng) · `fn_hl_doi_thu_tu` · `fn_hl_tao_mo_hinh` (sinh `phan='luyen'`). `fn_hl_re_nhanh*` / `fn_hl_doi_neo` **đã khoá** (raise). Chuyển bài sang cây khác: cấm.
- **Giả thiết hiệu lực** của bài = `gia_thiet` gốc + `gia_thiet_them` của từng nút trên đường gốc → nút của bài + `gia_thiet_rieng` của bài (`_hl_duong_mo_hinh`, `fn_hl_gia_thiet_hieu_luc`, `fn_hl_gia_thiet_phan`). `gt_thay_the=true` ⇒ thay thế thay vì cộng. Con thấy cha, **anh em không thấy nhau**. Luật 17/08 "bài kế thừa giả thiết bài cha" **bỏ**. Tính ở DB; TS chỉ gọi RPC / render.
- **Bất biến "nhánh chứa tiền đề":** mọi tiền đề *t* của bài *b* nằm trên đường gốc → nút(*b*). Vi phạm ⇒ cờ vàng **⚠ sai nhánh** (`fn_hl_sai_nhanh`), **không chặn lưu**, nhưng builder / in đề **từ chối** bài sai nhánh; cờ nổi ở mọi mức gập. Tiền đề lấy từ cách giải mặc định (`hinh_cach_tien_de`) — **tiền đề gắn ở CÁCH GIẢI**, không ở bài (v3).
- **Mã:** `BT.<khối>.<mh gốc>.<stt>` — bám mô hình GỐC của cây, stt = max cả cây + 1, không tái dùng; trigger `hinh_baitoan_gen_ma` **ép `ma = old.ma` ở mọi UPDATE** (đã sửa, đo 17/11 ✅). Mã không mã hoá nhánh / cành. Số hiển thị **B1, B2…** theo thứ tự tạo trong cả cây (`fn_hl_so_hien_thi`).

### B10.3 Nhóm bài — "nhiều mặt của một bài toán" (Thùy 09/11)

- Một **nền** + bộ **sự kiện** A, B, C…; mỗi **thành viên** là một bài CÓ THẬT "cho mọi sự kiện trừ một, hỏi cái còn lại"; **đầu ra** = nền + đủ sự kiện = giả thiết để chuỗi đi tiếp. Ca "tách ra rồi nhập lại" cũng là nhóm bài (mỗi đường tách = một thành viên). Khuôn khác "n−1 ⇒ 1" chưa biết có — cấu trúc không chặn.
- Nhóm bài có thể là gốc mô hình hoặc giữa chuỗi; một mô hình nhiều nhóm bài được. Thành viên nhiều ý (mỗi ý một nốt; cùng nội dung ở 3 thành viên = 3 nốt, đo riêng).
- **Giữ cây** (không đổi sang nhiều cha): cột `hinh_mo_hinh.vai` ∈ `thuong` · `nhom_bai` · `thanh_vien`. Nút `nhom_bai`: giả thiết = đầu ra; bài đi tiếp treo dưới nó. Nút `thanh_vien`: con của nút nhóm, `gt_thay_the=true`, giả thiết = **nguyên văn đề thật**.
- Sự kiện `hinh_nhom_bai_su_kien` (mã bất biến; nhãn A, B, C suy từ `thu_tu`) · cho/hỏi `hinh_thanh_vien_su_kien(vai ∈ cho|hoi)` — **chỉ có dòng cho bài thật**, không tự đẻ đủ tổ hợp.
- **Hai luật ở DB:** (1) **thành viên KHÔNG có nhánh con** (RPC từ chối cha `thanh_vien`; trigger `_hl_canh_vai_chk`); (2) thành viên đứng **trước** nút nhóm khi xét đường đi và khi in. Cờ sai nhánh tự bắt nốt ngoài nhóm dựa vào nốt thành viên.

### B10.4 Chọn ý (MT · ET · giáo trình) và in

- Tick **từng ý** trên bản đồ (`ChonYTuCay.tsx`). **Đường hợp lệ:** từ ý đầu tới ý cuối đi một đường theo chiều mũi tên, không quay lại, bỏ qua ý giữa được. Sai: 2 thành viên cùng nhóm · ý ở 2 nhánh anh em ⇒ **chỉ CẢNH BÁO, không chặn** (Thùy 09/11). *Luật cũ "rẽ nhánh phụ tối đa 1 lần" gắn với nhánh chính / phụ ⇒ **bỏ theo 21/11** (hệ quả; chờ Thùy xác nhận khi sửa `ChonYTuCay.tsx`).*
- **In** (`fn_hl_ghep_y`, `mucGhep`): có ý thành viên ⇒ in giả thiết thành viên, ý thành viên đứng đầu, rồi giả thiết thêm của các nhánh sau nút nhóm (không in lại đầu ra); không tick thành viên ⇒ in thẳng đầu ra. Giả thiết thêm của mỗi nhánh in ngay trước ý đầu tiên của nhánh. **Thứ tự ý cố định LÚC CHỌN** — lúc in không xếp lại (ô chấm ET đi theo đúng thứ tự đó).
- **In chuỗi** (🖨, `ChuoiHinhPrintView.tsx`, 23/10): mỗi giả thiết có bài = 1 khối (nhãn + giả thiết + hình); "Bài N." = số B; sao độ khó; bản GV thêm lời giải.
  **Thứ tự khối (Thùy 30/11, thay "xếp theo số B nhỏ nhất" — cách đó in nhóm bài sai: B4–B6 trước B1–B3):** đi theo CÂY (`xepKhoiIn`, `src/lib/kho/chuoiIn.ts`) — nút thường in khối của nó rồi các nhánh con theo `thu_tu`; **nút nhóm bài in TRƯỚC các thành viên (mỗi thành viên một khối "Cách hỏi k", dùng chung hình đại diện của nhóm), rồi khối "Đầu ra của nhóm" (giả thiết đầu ra + bài đi tiếp), rồi các nhánh con thường**. Nhãn: "Giả thiết" · "Nhánh: tên (— đi tiếp từ «…»)" · "Cách hỏi k" · "Đầu ra của nhóm: tên" (không còn "Nhánh chính / phụ"). Đã kiểm trên dữ liệu thật K7 (MH.126/130/131/132) và K8 (MH.072/073/074/250): không bài nào in trước tiền đề của nó.

### B10.5 Hiển thị — màn Cây nhánh (`CayNhanh.tsx`)

- **Tab ① Chuỗi:** chỉ hai hướng — **XUỐNG** và **SANG PHẢI** (không vòng trái, không rẽ lên). **Các nhánh con của một giả thiết ngang hàng: rẽ sang PHẢI, xếp dọc** (Thùy 21/11 + 23/11: không còn nhánh chính / phụ; "những cái rẽ nhánh vẫn làm như cũ"; menu chỉ còn "Thêm nhánh", `laChinh` luôn false); trong mỗi giả thiết **chuỗi bài nằm ngang**: cột = cấp theo tiền đề cùng giả thiết, bài con ĐẦU TIÊN (theo số) đi tiếp cùng hàng, mỗi bài con sau xuống một hàng mới; tiền đề còn lại ghi ở góc thẻ; **mũi tên đi trong khe, không đè thẻ**. Nhánh phía sau ưu tiên gần trên, nhánh phía trước vướng thì lùi xuống — không bao giờ đè. Xếp chỗ thuần hiển thị (client, `xepGiaThiet`).
- **Nhóm bài trên màn (Thùy 23/11):** chuỗi là các node nối nhau; **một bài có nhiều cách hỏi = MỘT node to (nhóm) chứa các thành viên** (vd MH.126: B1·B2·B3 là MỘT node; B4, B5, B6 là các bài riêng đi tiếp). **KHUNG "Nhóm bài (A·B·C)" (cam) ôm CHỈ các thành viên và nằm TRONG hàng chuỗi của khối, giữa ô hình và các bài đi tiếp, có mũi tên sang các bài đó**; thẻ giả thiết (kèm hình) là giả thiết đầu ra, hiện như thẻ thường, **KHÔNG mang nhãn / viền nhóm bài** (ở tab Nhóm và màn chọn ý chỉ ghi nhỏ "đầu ra của nhóm bài"). **Các thành viên của nhóm có hình giống nhau ⇒ KHÔNG vẽ hình riêng từng thành viên: cả nhóm dùng MỘT hình đại diện = hình của giả thiết đầu ra (đủ tính chất mọi thành viên), nằm ngay bên trái khung (Thùy 23/11).** Thẻ thành viên chỉ có chữ giả thiết + bài của nó. Chỗ LƯU vẫn như §10.3 (nút `vai='nhom_bai'` giữ giả thiết đầu ra + các bài đi tiếp, thành viên là con) — chỉ cách HIỂN THỊ đổi. Trước 23/11 màn tô cả thẻ có B4–B6 thành "Nhóm bài" và đẩy thành viên sang phải — hiểu sai.
  - Trạng thái 23/11: đã sửa `xepGiaThiet` (`src/lib/kho/hinhCay.ts`: thành viên xếp trong khung `khung`, khối thành viên không có ô hình, cao 180 thay 242) + `TabChuoi` (`CayNhanh.tsx`: khung cam "◈ Nhóm bài (A·B·C)", mũi tên khung → từng bài đi tiếp, không vẽ hình thành viên). `anh_cau_hinh` của nút thành viên **vẫn lưu trong DB**, chỉ không hiện. **Mới kiểm bằng toạ độ trên cây dạng MH.126, CHƯA xem trên app thật** (commit `27ed6dd8` · `f45a7bc0`).
- **Thẻ:** bài = trắng bo góc, viền màu nhánh, số + tên 1 dòng, cờ ⚠ · giả thiết thêm = **lục giác màu đặc** (khác hẳn thẻ bài), bấm = gập / mở · mô hình con = viền đứt xanh lá · ô gập = viền chấm "▸ N bài" + ⚠. Mỗi nhánh một dải nền nhạt; dây tiền đề xuyên nhánh **mặc định không vẽ** (chỉ bài đang chọn: xanh; sai nhánh: đỏ đứt).
- **Popup bài:** đề · đáp án · lời giải · **hình** (theo giả thiết hiệu lực; bản thật = `anh_de` của bài / ý, resolve như `fn_hl_bai_full`; chưa có hình thì khung "chưa có hình", không chặn) · giả thiết hiệu lực (gốc → nhánh → riêng) · tiền đề (bấm nhảy) · cờ sai nhánh + nút chuyển · **Nhãn**: Độ khó 1–5 · Dạng bài · Bổ đề (danh mục `hinh_dang` / `hinh_bo_de`, khối nhãn ≤ khối mô hình; `fn_hl_bai_nhan_dat`, `fn_hl_bai_do_kho_dat`, đọc `fn_hl_bai_nhan_cay`).
- **Gập:** không có ngưỡng tự gập (CEO 14/10); người dùng tự gập, mặc định mở hết, nhớ theo người dùng. **Tập trung:** chọn bài ⇒ phần ngoài đường gốc → bài và cây con mờ đi. **Tab ② Nhóm:** card lồng theo cây, select "Chuyển nhánh" vá tại chỗ. **Tab ③ Kho bài:** kho của mô hình, mỗi chuỗi ý một dòng. Nhóm bài: khung nền + sự kiện + thành viên cho/hỏi, một mũi tên "đầu ra".
- Giữ trạng thái màn: module-level bộ lọc + cây đã vá + scrollTop + nhánh gập + bài đang chọn. Layout / màn mới ⇒ **mockup HTML cho Thùy duyệt TRƯỚC khi code** (mockup chốt: `docs/mockup-hinh-gia-thiet-mh072.html`, `docs/mockup-hinh-nhieu-cua.html`).

### B10.6 Kho Luyện — bài kho nhiều ý (`spec-hinh-luyen.md` + `spec-kho-hinh-v3.md`)

- **Bài kho** `hinh_bai` = đề thi thật nguyên văn (chữ cái của đề gốc, không chuẩn hoá); `gia_thiet_chung` (phần trước ý a) · `huong_dan` · `loai_cau` · `nguon_ma_cau` (khoá chống nhập trùng) · bỏ qua có log (`hinh_bai_trang_thai_log`). **Ý** `hinh_y` = bản thể hiện: câu hỏi nguyên văn · `gia_thiet_them` (dữ kiện xuất hiện LẦN ĐẦU ở ý đó, không đưa ngược lên giả thiết chung) · `anh_de` riêng (NULL = hình gần nhất phía trước) · đáp án / lời giải · `da_duyet` · `baitoan_id` (gán nốt) · `co_thieu_node` + `mo_ta_thieu` (hàng chờ).
- Quan hệ ý–ý: tuyến tính theo `thu_tu` (ý sau dùng mọi ý trước). Giả thiết hiệu lực của ý *i* = chung + ∪ thêm (*j* ≤ *i*) (`fn_hl_bai_full`). Chọn tập ý bất kỳ (D3): ý bỏ chọn nằm trước ý chọn **nở thành bước** trong lời giải (`fn_hl_chon_y`).
- **Vào kho của mô hình chỉ cần gán BÀI KHO vào MÔ HÌNH** (CEO 14/10) — gán từng ý vào nốt **không** là điều kiện. "Chưa phân mô hình" = bài chưa có `hinh_bai.mo_hinh_id` và không ý nào đã gán nốt. Một ý dùng được (in · giao · đo) khi có câu hỏi + đáp án/lời giải + `da_duyet`.
- **Luật lá (v3 + 13/10, vẫn đúng):** gán ở **tầng ý** · **màn gán không tạo nốt** (gặp ý chưa có nốt ⇒ cờ thiếu + hàng chờ; vị trí lưới không suy được từ đề) · **không ánh xạ / thay chữ** giữa đề gốc và nốt chuẩn · lá lưu nguyên văn, phần trùng mô hình suy lúc gán, không lưu kép · ý có GT thiếu so với mô hình ⇒ gán lên cha, thừa ⇒ con (mô hình tối thiểu) · **ý đã gán KẾ THỪA nhãn của nốt** (suy lúc đọc `fn_hl_y_nhan_hieu_luc`, DB chặn dán nhãn riêng).
- **Builder hai nguồn, không trộn trong một đề:** *Cành* (tick nốt, ghép xuyên nốt cùng cây vì cùng bộ chữ) · *Lá* (tick ý của **một** bài kho; ghép ý của 2 bài kho khác nhau = cấm). Muốn ghép ý trường X với ý trường Y ⇒ đi qua cành.
- **Đáp án hai bậc** (v3): ý có lời giải riêng = chuẩn xác; trống ⇒ rơi về lời giải cách mặc định của nốt (khác tên điểm, có nhãn bậc); chưa duyệt chỉ GV xem.
- **Nhập** (`scripts/hinh-luyen/nhap_tu_de_thi.mjs --khoi <k>` khô · `--thu` · `--ghi`): máy chỉ tách phần chắc — mốc `a) b) c)` / `1) 2) 3)` nối tiếp · trước mốc đầu = giả thiết chung · câu dẫn kết thúc ":" chép vào đầu từng ý · "Phần 1. Hướng dẫn" → `huong_dan` · "Phần 2. Trình bày" tách theo cùng mốc → `loi_giai` · số ý ≠ số đoạn lời giải hoặc câu Đúng/Sai ⇒ không tách, cờ `can_tach_tay`. Câu Hình của đề thi ở kho Học ⇒ **chép** sang kho Luyện thành bài + ý mới, không dời dòng cũ. Luật bóc / giải: `spec-giai-bai.md`.
- **41 mô hình + 367 bài cũ (`phan IS NULL`, xây top-down trước 14/10): ẨN làm tham khảo**, không sửa, không xoá; màn Cây nhánh chỉ đọc `phan='luyen'`; không ẩn ở `loadLuoi` vì 507 lượt làm bài và tài liệu MT/ET cũ phải hiện được (§12 L13).
- Đo: lượt làm bài quy về nốt, ở `_mastery_cells_hinh_tai` (`spec-mastery` §6); lịch sử ý không đổi khi gán ý → nốt (spec v3 dặn mọi ô chấm Hình mang mã ý — chưa kiểm lại hook 17/11). Dashboard: chuyên đề Hình = mô hình gốc, nhóm = trọng điểm (`H:N:<nút nhóm>` · `H:T:<nốt>` · `H:<gốc>`, mig `202611091750`).

### B10.7 Nhóm mô hình — BỎ HẲN (Thùy 09/11 bỏ khỏi màn · 17/11 "xoá hẳn", gật danh sách xoá)

- Lý do: chỉ để hiển thị, 8/15 nhóm có đúng 1 mô hình. **Nhóm chỉ gom** (không kế thừa giả thiết, không đo riêng).
- **Bước 1 (không xoá gì) — ĐÃ BUILD 09/11:** gỡ nhóm khỏi màn bản đồ, tạo mô hình không cần nhóm, báo cáo / dashboard mới lấy cấp "chuyên đề" Hình = mô hình; `_dgcc_nut` · `_phien_hinh_khoi` · `_bdm_chu_de_co_noi_dung` còn dùng nhóm làm dự phòng tra chủ đề.
- **Bước 2 — Thùy gật 17/11.** Đo lại: chỉ **17** báo cáo tuần đã nộp có mục `H:<nhóm>` (con số 135 cũ là mọi mục Hình) và cả 17 đã lưu sẵn tên trong `du_lieu` ⇒ không phải chép tên, không có bảng từ điển. Bản chép 16 nhóm (tên · mô tả · mô hình): `_luu-tru/du-lieu/hinh_nhom_mo_hinh-17-11.json`.
  - **2a ĐÃ ÁP 17/11** (mig `202611171835`): gỡ dự phòng nhóm khỏi 6 hàm (`_bdm_chu_de_co_noi_dung` · `_dbht_cau` · `_dgcc_nut` · `_phien_hinh_khoi` · `_tl_hl_dong_bo_bai` · `fn_bc_ky_tinh`) — đo trước: 27/27 mô hình có chủ đề riêng khớp nhóm ⇒ không đổi số. Client thôi đọc nhóm (`chuyenDeHinh.ts`, `hinhCay.ts` bỏ 7 hàm nhóm, `hinh.ts`, `CayNhanh.tsx`, `ChuyenDeHinhBuilder.tsx`); xoá `scripts/kho/test_nhom_mo_hinh.mjs`.
  - **2b CHỜ DEPLOY ERP rồi mới áp:** `supabase/cho-ap/bo_nhom_mo_hinh_buoc2.sql` — xoá bảng `hinh_nhom_mo_hinh`, cột `hinh_mo_hinh.nhom_mh_id`, 3 trigger, 5 hàm. Giữ 34 dòng `dai_bdm_log` (vết).

### B10.8 Số liệu Hình–Luyện (đo 17/11)

- Mô hình gốc `phan='luyen'`: **27** (K7 13 · K8 10 · K9 4), đủ chủ đề · nút giả thiết `luyen` khác: 27 thường · 4 nhóm bài (1 là gốc) · 10 thành viên · cạnh cha 60 (16 chính) · sự kiện 10 · cho/hỏi 26.
- Nốt `hinh_baitoan` của cây luyện: **93**; trọng điểm bật: **0** · nhãn độ khó / dạng / bổ đề: **0 dòng**; danh mục `hinh_dang` / `hinh_bo_de`: **0**.
- Kho Luyện: **792 bài** (K7 60 · K8 224 · K9 508) · **1.878 ý** (duyệt 187) · 223 bài đã gán mô hình · **1 ý** đã gán nốt.

- **Đo 21/11:** mô hình gốc luyện K7 **12** (MH.133 xoá) · tổng gốc luyện 27 · cạnh cha 59 (6 còn `chinh=true`, thuộc K8 · K9) · nốt cây luyện 107.

### B10.9 K7 "Tam giác bằng nhau" — dựng lại theo `Documents\Mô hình 7.docx` (Thùy 21/11)

- **Phạm vi:** 4 mô hình gốc **MH.126** Phân giác trong tam giác vuông · **MH.130** … tam giác nhọn · **MH.131** Tam giác cụng đầu · **MH.132** Tam giác cân. **MH.133** "Hai trung điểm" BỎ. 8 mô hình "Đường thẳng song song" (MH.076, 085–091) chưa có file chuỗi — giữ nguyên.
- **Cấu trúc (đọc lại DB 21/11):** MH.126 8 nút (2 nhóm bài · 5 thành viên) · 11 bài · 4 tiền đề · MH.130 3 · 7 · 6 · MH.131 9 · 14 · 12 · MH.132 7 · 27 · 27; sai nhánh 0. "Nhóm" của file chỉ là **nhóm bài ở MH.126** (nhóm 1 ba thành viên: ba cách phát biểu; nhóm 2 hai kiểu điểm F); mọi chỗ khác "nhóm" trong file = các nhánh giả thiết song song. **Tam giác cân = 3 nhánh riêng** (hai đường cao · hai phân giác · hai trung tuyến), không gộp nhóm. Bài ngoài nhóm không được dựa vào bài thành viên (§10.3) ⇒ tiền đề "(B6.1, B6.2) → B7" của MH.126 **bỏ** [Thùy 21/11].
- **Hình** (nút nào có bài thì có `anh_cau_hinh`; 27/27 nút): `scripts/anh/ve_hinh_k7_tam_giac_v2.mjs` → `gan_hinh.mjs --bang mohinh`. Hình một nút **cộng dồn** giả thiết trên đường gốc → nút; chỉ vẽ dữ kiện + đoạn đề nhắc tên, **không vẽ điều phải chứng minh**; thành viên nhóm bài chỉ vẽ đúng điều đề thành viên đó cho. Hình bài riêng (`anh_chuan`) chưa làm — bài lấy hình của nút chứa nó.
- **Lời giải** (59/59 bài, `da_duyet=false`): `scripts/kho/hl-loi-giai-k7-tam-giac-v1.mjs`; luật `spec-giai-bai.md` Khối 7 Hình (b) mục "Hình–Luyện cây". Mỗi khẳng định đã kiểm toạ độ (`…-kiem.mjs`, 69.008 phép, 0 FAIL). Tiền đề MH.131: nhánh N,P ← B2 · nhánh L,Q ← B1 [Thùy 21/11 "Đổi tiền đề"].
- **Còn mở:** B4 cụng đầu — file ghi "AD ∥ BC và AD = BC" (sai hình học), cây giữ "AC ∥ BD và AC = BD", **chờ Thùy xác nhận** · sơ đồ tư duy cho bài chứng minh (cây Luyện chưa có chỗ lưu — spec-giai-bai §A6 chỉ có ở `hinh_hoc_cau_so_do`) · duyệt lời giải · xem trên app thật.

## B12b. Việc Hình chờ lệnh (số giữ như `spec-ban-do-toan.md` §12b)

| # | Việc | Từ |
|---|---|---|
| 5 | Chuyển nhóm `NNB02044` (K11) thành bài học Hình–Học | L12 |
| 6 | Bỏ nhóm mô hình bước 2b: áp `supabase/cho-ap/bo_nhom_mo_hinh_buoc2.sql` SAU khi deploy ERP | L13 |
| 7 | Bài Hình–Luyện cũ: `supabase/cho-ap/hinh_luyen_chep_loi_giai_xoa_36_bai_cu.sql` (chưa có lệnh áp); phần còn lại Thùy "bỏ" 17/11 | L13 |
| 8 | Bỏ nhánh chính / phụ ở code (Thùy 21/11). **ĐÃ LÀM 23/11 phía màn Chuỗi / Nhóm / chọn ý:** nhãn "Nhánh", menu "Thêm nhánh", bỏ nút chọn chính/phụ, `laChinh` luôn false, layout mọi nhánh rẽ phải. **CÒN:** `ChonYTuCay.tsx` luật rẽ phụ ≤ 1 (đã bỏ nhãn, luật cảnh báo chưa xét lại) · tham số `chinh` của `fn_hl_them_gia_thiet` / `fn_hl_doi_cha_gia_thiet` (app luôn gửi false) · 6 cạnh `chinh=true` còn lại ở K8 · K9 (layout đã bỏ qua; đổi về false khi Thùy gật) | §10.2 |
| 9 | Vẽ hình MỚI cho 25 bài–ý Thẳng hàng K7 chưa có hình (thẻ ý `HHB0015xx` của HH00170–172 có `anh_de` trống) — `scripts/anh/ve_moi_xuat.mjs --khoi 7`, gắn `--bang baiy` | 23/11 |
| 10 | Thùy xác nhận: câu thẳng hàng bằng "qua một điểm chỉ có một đường VUÔNG GÓC ⇒ hai đường trùng" xếp HH00172 (Ơ-clit) hay bài khác — đang có ~10 bài–ý xếp theo cách này (6 từ 16/11 + 4 từ 23/11) | 16/11 · 23/11 |
| 11 | Dạng chờ `HH07000000` còn **356 câu** K7 chưa phân dạng (đo 23/11, sau khi rút 29 câu) — câu nhiều ý trong đó chưa tách bài–ý; 2 câu `nghi` (`HHC015089` · `HHC015210`) cần người xác nhận đề gốc | 23/11 |

---

# PHẦN C — ĐÁNH GIÁ ĐANG CHẠY

> Nguyên văn từ `spec-mastery.md` §6 (18/12). "§1 · §2 · §3 · §4" trong phần này là mục của `spec-mastery.md` (công thức chung). Đích mới: §A7.

## C6. Hình — đo khác Đại (Thùy 30/11)

### C6.1 Luật (Thùy 30/11 — "Hình khác Đại")

| Phần | Cấp CHÍNH (kết luận) | Cấp PHỤ (soi sâu) | Ứng với Đại |
|---|---|---|---|
| **Hình–Học** | **bài học** (`hinh_hoc_bai`, `HH…`) | — (không có tầng dưới bài; bài học = dạng = nhóm = chuyên đề khi cuộn, luật 28/10 + 23/11 giữ nguyên) | nhóm bài |
| **Hình–Luyện** | **mô hình** (gốc cây, `hinh_mo_hinh` `MH.nnn`) — gộp mọi câu của lần thuộc cây đó | **nốt trên cây** (bài mô hình `hinh_baitoan`) | mô hình ↔ nhóm bài · nốt ↔ dạng |

- **Cả hai PHẢI lên Dashboard học tập để kết luận** (Thùy 30/11): Hình–Học cột theo bài học · Hình–Luyện cột theo mô hình, bấm ô ⇒ từng lần + từng nốt.
- Công thức KHÔNG đổi (§2 + §4, thang Hình: ≤ 3 lần gần nhất · 30 ngày · độ tin 3 / 2 · chỉ test tính). "Mỗi cấp tự gộp lần của mình":
  một lần ở **mô hình** = trung bình mọi câu của lần đó nằm trong cây mô hình (kể cả ý của bài kho CHƯA gán nốt — quy qua bài kho → mô hình);
  một lần ở **nốt** = các câu của lần gắn đúng nốt đó. Ý chưa gán nốt ⇒ có ô ở mô hình, không có ô ở nốt (§1.5 CLAUDE: không đoán nốt).
- Thay §10.1 `spec-ban-do-toan.md` ở phần đo: "trọng điểm / nhóm bài = đánh giá sâu" (09/11) không còn là cấp đo riêng — 30/11 chỉ nêu mô hình + nốt
  *(cách hiểu của CTO; đo 30/11: 0 trọng điểm bật — chờ Thùy xác nhận, §6.3)*.

### C6.2 Hiện trạng TRƯỚC khi áp mig 30/11 (đo DB 30/11 15:00, chỉ đọc — giữ làm mốc so sánh; sau khi áp xem §6.3)

| | Đang chạy | So với luật |
|---|---|---|
| **Hình–Học** | Đi chung lõi Toán (`_mastery_luot_do_quy` → `_mastery_lan_d` → `_mastery_lan_cap_t`, thang 3). Nút = mã bài học chép vào ô chấm lúc đồng bộ đề (`gami_session_problems.ma_dang` / `bai_test_cau.ma_dang`). Lưu sẵn trong `mastery_luu_san`: 818 ô × 3 cấp giống nhau (dạng · nhóm · chuyên đề), 194 em, 52 ô yếu. **Đã có trên Dashboard** (cột "Hình · <tên bài>" ở cấp nhóm + chuyên đề, tính vào "Nhóm yếu"). | ✅ **đúng luật.** Lệch nhỏ với §3 "đo đi theo câu": Hình–Học theo MÃ CHÉP, dời câu sang bài khác thì lần đo cũ ở lại bài cũ (30 ngày: 1 / 6.259 lượt chấm lệch — HH00108 → HH00109). |
| **Hình–Luyện — cấp nốt** | Đường riêng `_mastery_cells_hinh_tai` (theo `gami_session_problems.hinh_baitoan_id`), **không lưu sẵn**, tính mỗi lượt gọi. Còn 135 ô (27 em · 5 nốt, cùng cây MH.072) từ 2 buổi MT 01–02/11 ⇒ **sau 02/12 không còn ô nào**. | ⚠ có, nhưng là cấp PHỤ và sắp trống. |
| **Hình–Luyện — cấp mô hình** | **Chưa có** trong mastery. `_dbht_cau` còn quy `H:<gốc>` theo luật 09/11 nhưng Dashboard từ 10/11 không đọc. | ❌ thiếu cấp CHÍNH. |
| **Ô chấm theo Ý bài kho** (`hinh_y_id`, không có nốt, không có `ma_dang`) | 112 ô chấm · **1.192 lượt chấm, 1.164 trong 30 ngày** (MT 584 · BTVN 508 · ET 72; gần nhất 25/11) · 112 / 112 thuộc bài kho đã gán mô hình. **Không vào mastery ở cấp nào** (cả hai nguồn đều lọc theo nốt / mã dạng). Ý đã gán nốt: 1 / 1.878. | ❌ **đây là phần Hình–Luyện đang dạy và chấm thật** — theo luật 30/11 phải đo ở mô hình. |
| **Dashboard học tập** | Không có cột Hình–Luyện (từ 10/11). | ❌ |

### C6.3 Đã làm / còn lại cho luật 30/11

**⭐ Thùy chốt 30/11 chiều: "Có, tính như nhóm"** — mô hình yếu = nhóm yếu (HS yếu · KPI / Báo cáo tuần · gợi ý bổ trợ).

**ĐÃ ÁP 30/11 15:30 (mig `202611300830_mastery_hinh_luyen_do_theo_mo_hinh` — tên theo giờ UTC do lỗi lệnh, giờ VN là 15:30):**
1. Hàm mới **`_mastery_luot_do_hinh_luyen`** = nguồn lượt đo Hình–Luyện quy về MÔ HÌNH GỐC: ô chấm có nốt ⇒ nốt → nút → gốc (`fn_hl_goc_mo_hinh`);
   ô chấm theo ý ⇒ nốt của ý nếu đã gán, không thì bài kho (`hinh_bai.mo_hinh_id`) → gốc. Cùng luật nguồn với §6.4 (chỉ test, một lần = một bài làm).
2. **`_mastery_lan_d` nối thêm nguồn này:** nhóm = chuyên đề = **mã mô hình gốc `MH.nnn`** · chủ đề = chủ đề của gốc · thang 3 (cờ `hh`) · **cấp dạng để trống**
   (nốt = cấp phụ, vẫn đo ở `_mastery_cells_hinh_tai` — chưa đưa vào cấp dạng của lõi vì 13 hàm đọc cấp dạng: tự luyện, bản đồ phiêu lưu, bổ trợ… sẽ nhận mã nốt; làm riêng).
   ⇒ bản lưu sẵn `mastery_luu_san` (cấp nhóm · chuyên đề · chủ đề), Dashboard, popup lịch sử ô tự có. `_mastery_lan_cap_t`: cấp dạng bỏ dòng không có dạng.
3. **Dashboard học tập** (`fn_dbht_bang`): cột **"Mô hình · <tên>"** ở cấp nhóm + chuyên đề, chủ đề cha, xếp trong khu Hình sau các bài học; **tính vào cột "Nhóm yếu"**.
   Popup ô (`fn_dbht_o_lich_su`): từng lần của mô hình. **Ô cấp CHỦ ĐỀ của chủ đề Hình nay gộp cả lần Hình–Luyện** (đổi có chủ ý).
4. **Số so cũ–mới (402 em, giao dịch rollback, 30/11 15:25):** cấp dạng · nhóm · chuyên đề: 0 ô cũ mất, 0 ô đổi số · thêm **237 ô mô hình** (135 em · 7 mô hình:
   K7 MH.085 · MH.126 · MH.132 — K8 MH.072 — K9 MH.124 · MH.128 · MH.129; 36 yếu · 134 cần luyện · 67 đạt; phần lớn mới 1 lần ⇒ độ tin thấp) ·
   cấp chủ đề: +121 ô, 86 ô đổi số (26 đổi mức) · nhóm yếu 864 → 900 · em có ≥ 1 nhóm yếu 243 → 247 · tốc độ lõi 9,0 s → 8,7 s / 402 em (không đổi).

**ĐÃ ÁP 30/11 16:20 — KPI / Báo cáo tuần / ảnh chụp (Thùy: "Ngay tuần này"; mig `202611301616_nhom_yeu_tinh_mo_hinh_hinh_luyen`):**
5. **`_nhom_yeu_tai_lo` nhận mô hình là nhóm** (tên "Mô hình · <tên>") ⇒ `dang_yeu_hien_tai` · `dang_yeu_dau_tuan` · `fn_bctk_so` · QLCL đếm mô hình yếu là nhóm yếu.
6. **Ảnh đã chụp: chỉ CỘNG THÊM mục mô hình, không chụp lại cả ảnh** — tính lại cả ảnh kéo theo điểm chấm muộn (ảnh 30/11 lưu 857 nhóm yếu, tính lại theo luật cũ ra 898).
   Cộng vào **ảnh 30/11** (đầu tuần này: +43 mục / 36 em) và **ảnh 23/11** (+42 mục / 36 em — vì ảnh 30/11 cũng là CUỐI của tuần 23–29/11, báo cáo tuần đó chưa nộp và
   `fn_bctk_lay` / `fn_bctk_nop` tính trực tiếp từ hai ảnh; không cộng 23/11 thì K9 ra 246 → 281 giả, cộng rồi là 274 → 281) + ảnh hiện tại (+36 mục / 33 em).
   Mục đã chụp giữ nguyên (đã kiểm: 0 mục cũ mất · số dạng yếu không đổi · `so_nhom_yeu` = số mục). Bản trước khi cộng: `_luu-tru/du-lieu/nhom-yeu-truoc-mo-hinh-30-11.json`.
   **KHÔNG đụng:** ảnh 09/11 · 16/11 · sổ `bctk_so_tuan_o` (tổng quan tuần đã chốt — tuần 23/11 ở màn tổng quan vẫn là số luật cũ ở CẢ hai đầu, lệch MỨC với bản chi tiết ~+40 nhóm
   nhưng cùng chênh lệch đầu–cuối) · báo cáo đã nộp. Mở lại chi tiết tuần 16/11 (đã nộp) sẽ thấy cuối tuần có mô hình, đầu tuần không.

**CÒN LẠI (chưa làm):**
- ✅ **Bổ trợ: ĐÃ ÁP 01/12** (mig `202612011344_mo_hinh_vao_bo_tro_yeu`) — mô hình chọn được trong popup, đi chung luồng Yếu, học giấy, test cuối ca giấy tính mastery mô hình
  (`_mastery_luot_do_hinh_luyen` nhận `bai_test_cau.ma_dang = MH.nnn`). Thiết kế + giới hạn: `spec-bo-tro.md` §7.5a.
- **Mục tiêu tuần Phần 2** (`_mtt_tinh`) và **Kết quả tuần của bổ trợ** (`fn_botro_ket_qua_tuan`): chưa hiện mô hình (lọc nhóm theo `dai_bdm_nhom` / `hinh_hoc_bai`, đọc cấp dạng) — không vỡ.
- **Cấp phụ (nốt) trên Dashboard:** chưa hiện; ý đã gán nốt mới 1 / 1.878 nên cấp nốt gần như trống. Đưa nốt vào cấp dạng của lõi = việc riêng (xem mục 2).
- **Đánh bẩn khi đổi mô hình của bài kho** (`hinh_bai.mo_hinh_id`) / gán ý vào nốt: chưa có trigger ⇒ số đổi theo sau lưới đêm 02:00.
- **(b) Trọng điểm / nhóm bài** (09/11): bỏ khỏi phần đo như ghi ở §6.1, hay vẫn giữ làm cấp giữa? — chờ Thùy.

### C6.4 Đường đo cấp NỐT (cấp phụ) — hàm riêng, không lưu sẵn

- Câu của bài mô hình (`hinh_baitoan`) không đi qua §3 (nút = bài mô hình); đo ở **một** hàm `_mastery_cells_hinh_tai` (`fn_mastery_cells_hinh` chỉ gọi vào đó).
- **Luật (Thùy 17/11 "chuyển sang luật mới toàn bộ"):** như §2 + §4 — một lần = một bài làm · TB ≤ **3** lần gần nhất (thang Hình 3, CEO 14/10) · 30 ngày tới mốc · không trọng số · chỉ TEST tính, luyện / retest không tính · độ tin 3 / 2.
- *Trước mig `202611171010`:* theo câu, 3 câu gần nhất, trọng số MT 3 · ET 2 · khác 1, không giới hạn 30 ngày, có tính luyện bổ trợ + retest.
- Dashboard học tập từ 10/11 **không còn cột Hình–Luyện** (chưa quy câu Hình–Luyện vào nhóm). Bổ trợ Hình chạy riêng (`spec-bo-tro`).

---

# PHẦN D — MÔ HÌNH TRONG BỔ TRỢ YẾU

> Nguyên văn từ `spec-bo-tro.md` §7.5a (18/12). Số mục khác trong phần này là của `spec-bo-tro.md`.

### D7.5a Mô hình Hình–Luyện vào luồng YẾU — Thùy 30/11 "Có, làm tiếp" → "Duyệt, làm đi" (**ĐÃ ÁP 01/12 13:44** — mig `202612011344_mo_hinh_vao_bo_tro_yeu`; chưa có ca thật nào chạy hết luồng)

**Thiết kế đã build (thắng "phương án đề xuất" ở dưới chỗ nào khác):** không dựng đường mới — mở rộng cổng nối **nhánh `hinh_mo_hinh`** có từ 14/10 (dạng = bài mô hình, dạy + chấm trên GIẤY).
- **Mã mô hình GỐC `MH.nnn` là một "dạng" của nhánh `hinh_mo_hinh`** (`_kho_nhanh_cua_dang` · `_btyeu_la_hinh_mh` · view `hmh_ban_do`, tên "Mô hình · <tên>") ⇒ mọi hàm của ca
  (`fn_btyeu_ca_ta` · `fn_btyeu_in_sinh_hinh` · `fn_btyeu_dong_ca` · `fn_btyeu_giay_nhap` · app HS báo "học trên giấy" · nhãn Hình ở app TA) chạy NGUYÊN, không sửa.
- **Kho câu của "dạng" đó = bài kho của cả cây mô hình; MỘT bài kho = MỘT câu** (view `hmh_cau_hoi`: đề nguyên văn đủ ý `hinh_bai.de_bai` + lời giải ghép từng ý + hình).
  Bài thiếu lời giải ở bất kỳ ý nào ⇒ `kho_chuan = false` ⇒ không tự chọn. **TA chấm Đúng / Sai theo BÀI** (chưa theo từng ý — đường nhập giấy của nhánh này chỉ có Đúng / Sai).
- **Popup · lưu · duyệt · sau giờ nhận mô hình** (`_btk_nhom_hs` · `fn_btk_goi_y` · `fn_btk_goi_y_tat_ca` · `fn_btk_dang_nhom` · `fn_btk_luu` · `_btk_duyet_chay` · `_btnhe_dang_chot`):
  mô hình hiện như một nhóm, cha "Hình học · kho N bài in được"; **kho < 3 bài thì KHÔNG tick sẵn** (phiếu luyện chừa 2 bài cho test ⇒ dưới 3 bài là ca rỗng);
  duyệt ⇒ mô hình vào case là MỘT dòng `bo_tro_yeu_dang` mã `MH.nnn` (nó là "dạng" duy nhất của chính nó).
- **Đo:** test cuối ca của ca 📄 giấy (`bo_tro_test`) tính mastery mô hình (`_mastery_luot_do_hinh_luyen` nhận `bai_test_cau.ma_dang = MH.nnn`); bài luyện không tính.
- **Thử 30/11 (giao dịch rollback):** 1.595 mã dạng không đổi nhánh / tên · popup 71 em: 0 dòng cũ đổi, +68 dòng mô hình · `_btnhe_dang_chot` 80 em L1 không đổi ·
  dạng yếu / nhóm yếu / mastery không đổi · chọn bài cho phiếu: MH.128 · MH.129 · MH.072 · MH.085 ra 2 luyện + 2 test.
- **Giới hạn đã biết:** chấm theo bài, chưa theo ý · chưa né bài em đã làm ở MT / BTVN (chỉ né trong cùng ca) · ca 📱 app: mô hình in riêng và test cuối ca KHÔNG có bài mô hình (như nốt từ 14/10) —
  muốn đo sau ca thì chọn ca 📄 giấy · **MH.124 chỉ 1 bài kho, MH.126 / MH.130 / MH.131 / MH.132 chưa có lời giải ⇒ chưa in được phiếu** (cần bổ sung kho) ·
  Kết quả tuần của bổ trợ (`fn_botro_ket_qua_tuan`) và Phần 2 Mục tiêu tuần chưa hiện mô hình.
- Công cụ: `scripts/mastery/gen-mig-mo-hinh-bo-tro.mjs` (sinh từ thân hàm đang chạy) · `scripts/mastery/thu-mig-mo-hinh-bo-tro.mjs` (thử rollback).

*Ghi chú trước khi build (giữ làm bối cảnh):*

- **Bối cảnh:** 30/11 Thùy chốt mô hình Hình–Luyện "tính như nhóm" (`spec-mastery.md` §6) ⇒ mô hình yếu đã vào cột Nhóm yếu, KPI, báo cáo tuần; và **phải chọn được trong popup Bổ trợ**.
  Đây KHÔNG mở lại loại "Bổ trợ Hình" riêng (§7.5 vẫn bỏ) — mô hình đi CHUNG luồng Yếu (L1 sau giờ · L2–L4 ca khối).
- **Vì sao chưa làm ngay:** cả luồng là "nhóm quyết, DẠNG thực thi" (§4) — duyệt đổ dạng, ca luyện + test lấy câu theo dạng từ kho câu. Mô hình không có dạng trong lõi (nốt là cấp phụ,
  ý đã gán nốt 1 / 1.878) và kho của nó là **bài kho nhiều ý** (`hinh_bai` → `hinh_y`), không phải kho câu ⇒ chỉ cho tick ở popup thì ca của em rỗng, đóng "không học".
- **Phương án CTO đề xuất (chờ duyệt):** (1) popup + lưu + duyệt nhận mô hình (`_btk_nhom_hs` · `fn_btk_goi_y` · `fn_btk_luu` · `_btk_duyet_chay`); (2) mô hình vào case như MỘT dòng
  `bo_tro_yeu_dang` mã `MH.nnn` (`_kho_ten_dang` trả "Mô hình · <tên>"); (3) mô hình **chỉ học GIẤY**: phiếu luyện + phiếu test lấy **bài kho của mô hình mà em chưa làm**
  (cả bài, đủ ý, có lời giải), đi đúng đường giấy đang có (`bai_test` / `bai_test_cau` → TA nhập Đ / C / S từng ý, `fn_btyeu_giay_nhap`); (4) test cuối ca tính mastery mô hình
  (nối `bai_test_cau.ma_dang = MH.nnn` vào `_mastery_luot_do_hinh_luyen`); (5) sau giờ L1 và Mục tiêu tuần Phần 2 đọc cùng nguồn.
- **Số đo 30/11:** 33 em có mô hình yếu, trong đó **4 em chỉ yếu mô hình** (29 em còn lại đã có nhóm yếu khác). Kho theo mô hình (bài kho · ý · ý có lời giải):
  MH.128 87 · 271 · 271 — MH.129 26 · 99 · 99 — MH.072 19 · 61 · 61 — MH.085 4 · 10 · 10 — MH.124 1 · 3 · 3 — **MH.126 5 · 18 · 0 — MH.132 8 · 30 · 0** (hai mô hình K7 chưa có lời giải ở kho).
  Ý đã duyệt: chỉ MH.072 và MH.124 (5 / 7 mô hình 0 ý duyệt — đề đang dùng ở MT / BTVN vẫn lấy ý chưa duyệt).

---

# PHẦN E — DUYỆT CÂU HÌNH TRÊN MÀN ĐỀ

> Nguyên văn từ `spec-kho-cau-hoi.md` §18.6 (18/12). Số mục khác trong phần này là của `spec-kho-cau-hoi.md`.

### E18.6 Câu HÌNH duyệt ngay trên màn đề (Thùy 08/12 tối — ĐÃ BUILD, mig `202612081808`)

> Thùy 08/12: *"Phần hình đang chưa duyệt được nữa. Hình vẫn duyệt như bình thường chứ. Hình học thì chọn bài học – hình luyện thì chọn vào mô hình (đương nhiên người dùng phải chọn xem hình học hay hình luyện trước)."*

- **Câu Hình của đề** nằm ở `hinh_hoc_cau_hoi` — một câu = cả bài (các ý a) b) c) nằm trong đề; đo 08/12: không câu nào của đề là ý của bài nhiều ý `HHB…`). Thẻ câu Hình có **bảng duyệt riêng** (`BangDuyetHinh`, cùng bố cục hai nửa với câu Đại).
- **Bước đầu bắt buộc: người duyệt chọn `Hình học` hay `Hình luyện`** — không chọn sẵn thay người. **MỘT câu MỘT đường (Thùy 11/12, mig `202612111601` — thay luật "hai đường độc lập" 08/12):** duyệt đường nào thì DB gỡ đường kia trong cùng lượt ghi. Chọn Hình luyện ⇒ câu Hình–Học bỏ dấu duyệt (giữ bài học đang xếp) + bỏ dấu Kho Test; câu đã có bản chép `HHL…` ở Kho trên lớp ⇒ từ chối, gỡ bản chép trước. Chọn Hình học ⇒ bản luyện bỏ duyệt + gỡ mô hình (về "chưa phân" như lúc mới chép) + bỏ dấu Kho Test; bản luyện đã có ý xếp vào cây mô hình ⇒ từ chối, gỡ ở Hình–Luyện trước. Bảng duyệt báo trước bằng một dòng ⚠ khi chọn đường khác đường câu đang ở. *(Thùy: "Cương duyệt nhầm 1 câu thành hình học - sau đó duyệt lại hình luyện nhưng hệ thống lưu cả 2 luôn".)* Luật áp cho lượt duyệt từ 11/12; dữ liệu cũ KHÔNG tự gỡ — đo 11/12: 67 câu đang ở cả hai đường (63 là bản luyện chép theo lô 17–29/10 khi câu vẫn ở bài học; 4 câu duyệt ngày 11/12: HHC002957 · HHC014406 · HHC014409 của Cường, HHC013999 của Hải — Thùy 11/12 "Gỡ 4 câu đó": ĐÃ gỡ Hình học, giữ Hình luyện). 63 câu lô cũ giữ nguyên.

  | Đường | Đích phải chọn | Kho đích | Bấm ✓ Duyệt thì DB làm gì |
  |---|---|---|---|
  | **Hình học** | **bài học** `HH…` — hiện sẵn: bài đang xếp (nếu không phải bài "chưa phân dạng") · bài Claude đề xuất lúc nhập (`dang_ai_de_xuat`, không chọn sẵn) · "Bài học khác…" (hộp chọn bài học sẵn có `DangPickerOne`) | 🏫 Lớp (Giảng / Luyện) · 📚 Bài tập · 🎯 Test | Bài tập / Test: câu (cả bản sao) về bài học đó (`fn_hh_cau_chuyen_dang`) + ký duyệt bằng lõi `fn_kho_duyet_cau` (`duyet_nguon = 'nguoi'`) + dấu Kho Test (`fn_kho_test_gan`). Trên lớp: CHÉP lên `hinh_hoc_cau_lop` (`fn_hh_lop_chep_tu_kho`, mã `HHL…`), câu gốc giữ nguyên — như câu Đại §18.2 |
  | **Hình luyện** | **mô hình luyện** gốc của khối (ô chọn sẵn có `ChonMoHinh`) | 📚 Bài tập · 🎯 Test (Hình–Luyện chưa có Kho trên lớp ⇒ 🏫 khoá) | Câu đã có bản luyện (`hinh_bai.nguon_ma_cau`, do `scripts/hinh-luyen/nhap_tu_de_thi.mjs` chép trước đó) ⇒ dùng lại bài đó. Chưa có ⇒ **chép** sang kho Hình–Luyện: một `hinh_bai` + MỘT `hinh_y` chứa trọn đề + trọn lời giải; đề có mốc a) b) ⇒ cờ `can_tach_tay` (DB không tách chữ — tách ý sau ở kho Hình–Luyện, hoặc chạy script chép theo lô TRƯỚC khi duyệt để được bản đã tách ý). Rồi gán mô hình (`fn_hl_gan_bai_mo_hinh`), duyệt bài + mọi ý (`fn_hl_duyet_bai`), dấu Kho Test. Câu gốc ở kho Hình–Học KHÔNG đổi |

- **Chỉ bài tự luận / trả lời ngắn vào được Hình luyện** (như script chép; trắc nghiệm · Đúng/Sai ⇒ nút Hình luyện khoá kèm lý do). Câu Đúng/Sai không lên Kho trên lớp. Bài "chưa phân dạng" (mã `…000000`) không phải đích hợp lệ. Bài luyện đang "bỏ qua" ⇒ từ chối, khôi phục ở kho Hình–Luyện trước.
- **Trạng thái SUY ở DB** (`fn_de_thi_duyet_hinh`, một lượt cho cả đề, chỉ gọi khi đề có câu Hình — đo 54 ms đề 21 câu Hình): Hình học "đã vào kho" = `da_duyet` + bài học thật (🎯 nếu có dấu Kho Test) hoặc có bản chép `HHL…` còn sống; Hình luyện "đã vào kho" = bản luyện đã duyệt + có mô hình + không bị bỏ qua. Ô xanh hiện từng đường một dòng; **✎ Duyệt lại** mở lại bảng (đổi bài học / mô hình / kho, hoặc đổi sang đường kia — đường cũ được gỡ). Câu Hình đã duyệt nội dung lúc ✅ Duyệt đề và đang nằm ở một bài học thật thì hiện là đã ở Kho bài tập — đúng thực tế (hàm chọn câu Hình lấy theo bài học).
- **Quyền:** trưởng khối đúng (môn × khối) của đề trở lên, kiểm thêm theo khối của bài học / mô hình đích. Người khác xem được trạng thái.
- **Nhãn:** ⭐ Standard chỉ ở đường Hình học (dấu của câu Hình–Học; lên lớp thì gắn ở bản chép, khoá `hinh_hoc_lop`); 🔁 Giải lại · 🖼 Vẽ lại hình ghi ở câu Hình–Học như kho. Bộ đếm "Đã vào kho n / tổng", ô lọc "Chỉ câu chưa vào kho" và biểu tượng kho trên cây trái tính cả câu Hình.
- **Hàm:** đọc `fn_de_thi_duyet_hinh(p_de, p_ma_cau)` · ghi `fn_de_thi_duyet_hinh_vao_kho(p_de, p_ma_cau, p_loai 'hoc' | 'luyen', p_dich_id, p_dich, p_vai)` — gọi lại lõi đã có, không chép công thức. Index mới `hinh_hoc_cau_lop_nguon_idx`. Client: `duyetHinhCuaDe` / `duyetHinhVaoKho` (`src/lib/dethi.ts`), `BangDuyetHinh` (`DuyetVaoKho.tsx`).
- **Đã kiểm:** `node scripts/_test_duyet_hinh_man_de.mjs [--khoi 8]` (chạy thử trong giao dịch rồi huỷ, quyền trưởng khối thật) — 25 đạt: đọc · 10 ca từ chối · Hình học → Bài tập → Test → Bài tập → Trên lớp (bấm hai lần, một bản chép) · Hình luyện chép bài mới / dùng lại bản luyện 4 ý / → Test / bài bị bỏ qua · người không phải trưởng khối · chưa đăng nhập. **Chưa nhìn tận mắt trên app** (cần phiên đăng nhập thật).
- **Đề xuất MÔ HÌNH luyện (Thùy 11/12, mig `202612111722`):** bảng `hinh_cau_de_xuat_mo_hinh` (mã câu → mô hình luyện gốc; `chac` 'cao' = chắc một mô hình · 'vua' = phân vân hai mô hình; không biết ⇒ không có dòng). Hàm đọc trả thêm `de_xuat_mh`. Bảng duyệt: câu chưa vào kho có đề xuất ⇒ mở sẵn Hình luyện, chắc ⇒ chọn sẵn mô hình đó (như dạng chắc của câu Đại), phân vân ⇒ hiện hai hàng để chọn; mô hình bản luyện đang gán cũng hiện một hàng. Người vẫn đổi sang Hình học / mô hình khác được. Nạp: `scripts/hinh-luyen/nap-de-xuat-mo-hinh.mjs <thư mục lô> <khối> <lô> [--ghi]` — chỉ ghi đề xuất. **Lô đầu — K9 đề thi + đề cương Cuối kì I** (Thùy: "Sửa lại toàn bộ phần đề xuất duyệt cho bài hình. Bỏ duyệt cũ, duyệt lại theo các mô hình Hình luyện của khối 9" → "Bỏ duyệt hết"): 451 câu Hình; đã bỏ duyệt 325 câu Hình học + 4 bản luyện (trạng thái cũ lưu ở `kho-rules/hinh/lo/k9-ck1-mo-hinh/bo-duyet-1112.json`; dấu Kho Test nguồn `bai_test` = đã thi thật thì giữ); Sonnet đề xuất theo 7 mô hình luyện K9 (brief + kết quả cùng thư mục).
- **⇄ Không phải Hình (Thùy 11/12, mig `202612111535` + `202612111537`):** câu bị xếp nhầm vào kho Hình (vd lượng giác) ⇒ nút "⇄ Không phải Hình…" trên bảng duyệt chuyển câu sang kho Đại số / Hình giải tích (`fn_de_thi_cau_chuyen_kho`; mã mới, câu cũ kho rác, cùng cách chuyển của lệnh 01/12). **Kho của câu lúc nhập chỉ là phán đoán của máy — người đổi được (Thùy 11/12, mig `202612111750`):** rào chỉ còn câu là một ý của bài nhiều ý · bản sao · thuộc cụm · khối chưa có kho đích. Thứ máy tự sinh (bản luyện chưa xếp ý vào cây ⇒ gỡ mô hình + bỏ qua; bài nhiều ý HHB chưa dùng / chưa duyệt ⇒ kho rác; dấu Kho Test người chọn ⇒ bỏ) không còn chặn. Câu đã dùng (BTVN, ET, ô chấm, app, bản sao, Kho trên lớp…) ⇒ đề thi / đề cương sang mã mới, câu cũ GIỮ (bỏ duyệt) cho lịch sử. Lỗi hiện ngay trong hộp ⇄. Đo 11/12 (chạy thử rồi huỷ): 451/451 câu Hình K9 cuối kì chuyển được (trước: 256 câu bị chặn). Hộp chọn chủ đề / dạng (`ChonMotDangBai`) hiện chủ đề của CẢ HAI kho Đại + Hình giải tích; chọn chủ đề kho kia ⇒ câu tự chuyển kho (`fn_kho_cau_chuyen_kho`). **15/12 (mig `202612151709`, CHƯA ÁP):** lệnh chuyển Đại ↔ Hình giải tích này cũng theo luật trên — câu mang dấu duyệt mà chưa ở kho nào chuyển được, câu đã dùng thì đề sang mã mới + câu cũ giữ nguyên (chi tiết §15 "Sửa 15/12").
- **Chưa làm:** đề xuất bài học / mô hình của Claude cho câu Hình lúc nhập (D4 — hiện chỉ dùng lại cột `dang_ai_de_xuat` có sẵn, phần lớn là bài "chưa phân dạng") · tách ý tự động khi chép sang Hình–Luyện ngay lúc duyệt · nhãn lọc động (§14) trên bảng duyệt · khối 6 và khối 11 chưa có mô hình luyện nào (đo 08/12: mô hình luyện K7 12 · K8 11 · K9 5).

---

# PHẦN F — LUẬT HÌNH CÒN Ở FILE KHÁC · BẢN ĐỒ CODE

## F1. Nằm ở đâu

| Việc | Nguồn đúng | Vì sao chưa chuyển |
|---|---|---|
| Giải · trình bày · khuôn Bước · tách ý · phạm vi kiến thức · vẽ hình, theo từng khối | `spec-giai-bai.md` §A6, §A6b, §A8 và Phần B (mục "Hình — luật chung mọi khối" + mục Hình của từng khối) | `cat-luat.mjs` cắt luật từ đúng file đó; chuyển đi là đổi mã `luat:` của mọi lô đang soạn |
| Vẽ lại hình: dây chuyền, tên tệp, gắn hình | `spec-kho-cau-hoi.md` §13 | dùng chung với Hình giải tích và kho Đại |
| Nhãn lọc động | `spec-kho-cau-hoi.md` §14 | module chung, mở được cho kho khác |
| Điền ô chứng minh Hình | `spec-kho-cau-hoi.md` §4.2 | đi cùng form trắc nghiệm, điền ô |
| Giáo trình Hình · bài nhiều ý trong ET, MT · chuyên đề Hình · sổ tay | `spec-builder.md` §2.7–§2.8, §3.5, §4, §5, §7, §7b | nằm xen trong chuẩn chung của builder |
| In | `spec-in-tai-lieu.md` | luật in chỉ ở file đó |
| Mô hình 3D, bài du hành | `spec-day-hinh-3d.md` · `spec-toan-du-hanh.md` | site riêng |

Luật Hình **mới** thuộc các mục trên: ghi ở `spec-hinh.md`, rồi đặt một dòng trỏ ở file kia. Ngoại lệ duy nhất là dòng đầu bảng: luật giải Hình ghi thẳng vào `spec-giai-bai.md`.
**Hình không làm trắc nghiệm** (Thùy): bổ trợ Hình hiện đề, làm giấy, trợ giảng chấm. Chỉ Hình giải tích có trắc nghiệm.

## F2. Bản đồ code (từ `spec-ban-do-toan.md` §11)

| Phần | DB | Màn / client |
|---|---|---|
| Hình–Học | `hinh_hoc_bai` · `_bai_ly_thuyet` · `_bai_y` · `_cau_hoi` · `_cau_lop` · `_cum_bai` · trigger `trg_hh_bai_y_*` | `kho/hinh/KhoHinhHocScreen.tsx` · `lib/kho/hinhhoc.ts` |
| Hình–Luyện cây | `hinh_mo_hinh` · `_cha` · `_ly_thuyet` · `hinh_baitoan` · `hinh_cach_giai` · `hinh_cach_tien_de` · `hinh_nhom_bai_su_kien` · `hinh_thanh_vien_su_kien` · `hinh_baitoan_do_kho/_dang/_bo_de` · `fn_hl_*` / `_hl_*` (≈ 80 hàm) · `hinh_baitoan_gen_ma` | `kho/hinh/CayNhanh.tsx` · `ChonYTuCay.tsx` · `ChuoiHinhPrintView.tsx` · `lib/kho/hinhCay.ts` · `lib/kho/hinh.ts` |
| Kho Luyện | `hinh_bai` · `hinh_y` · `hinh_y_*` · `fn_hl_bai_full` · `fn_hl_chon_y` · `fn_hl_kho_chua_phan` · `fn_hl_gan_y` · `fn_hl_gan_bai_mo_hinh` · `fn_hl_tien_do` · `fn_hl_duyet_bai` | `kho/hinh/KhoHinhScreen.tsx` · `KhoTam.tsx` · `HangCho.tsx` · `DonMoHinh.tsx` · `scripts/hinh-luyen/` |
| Nhóm mô hình (đang bỏ) | `hinh_nhom_mo_hinh` · `nhom_mh_id` · `fn_hl_nhom_mh_*` · `fn_hl_tao_mo_hinh_trong_nhom` · `trg_hl_nhom_mh_*` · `trg_hl_mo_hinh_khop_nhom` | `chuyenDeHinh.ts` · `ChuyenDeHinhBuilder.tsx` |
