# Bản đồ mới khối 8 — ghi chú khi điền lý thuyết (14/10/2026)

> **Học kì II (30/11/2026):** ghi chú lý thuyết + ví dụ các chủ đề `NCD00279–00283` ở **mục I cuối tệp**.

Claude điền `dai_bdm_dang_bai.ly_thuyet` cho **43 dạng có mô tả mà chưa có lý thuyết** (khối 8, nhánh Toán).
Nguồn: lý thuyết bản đồ cũ (`dai_dang_ly_thuyet`) + cột `vi_du` của chính dạng + tài liệu K8 Thùy gửi.
**Không đụng:** 6 dạng chưa có mô tả (NDB00466, 467, 468, 469, 698, 700), lý thuyết cấp nhóm, `mo_ta`, `vi_du`.
Mỗi dạng ghi 1 dòng riêng (trigger tự lưu `dai_bdm_log`). Bản nháp gốc: `C:\Users\WBPC\bk-kho-lam-viec\bdm\ly-thuyet-k8-nhap.txt`.
Soát toán độc lập bằng 1 agent (đã sửa các lỗi nó nêu: định nghĩa chia hết NDB00679, ghép cặp ax+b NDB00978, thứ tự bước NDB00699…).

## Cần Thùy quyết / xác nhận (ghi chú ở đây, KHÔNG nằm trong lý thuyết hiển thị cho HS)

### A. Mô tả và tên lệch nhau
| Dạng | Vấn đề | Em làm gì |
|---|---|---|
| **NDB00970** "…lập phương tổng hiệu" và **NDB00972** "…áp dụng tổng hiệu hai lập phương" | Mô tả của hai dạng bị **tráo** so với tên (970 mô tả "tổng hiệu hai lập phương", 972 mô tả "lập phương của tổng hiệu") | Lý thuyết cả hai ghi **đủ 4 hằng đẳng thức bậc ba** (lập phương tổng/hiệu + tổng/hiệu hai lập phương). Thùy chốt dạng nào là cái gì thì cắt bớt. |
| **NDB00971** "tổng hiệu hai bình phương" | Tên không rõ: "tổng hai bình phương" không có hằng đẳng thức phân tích | Ghi 3 hằng đẳng thức bậc hai: bình phương tổng, bình phương hiệu, hiệu hai bình phương. |
| **NDB00974 / NDB00975** | Hai dạng **trùng tên** "…một biến dạng bậc nhất"; mô tả của 975 là $ax^2=b$, $ax^3=b$ (không phải bậc nhất) | Lý thuyết 975 theo mô tả (ax²=b, ax³=b). Nên đổi tên 975 thành "…dạng không phải bậc nhất". |
| **NDB00681** nhiều biến | Mô tả ghi "đa thức **một biến**" (chắc gõ nhầm) | Viết theo "nhiều biến". |
| **NDB00687** | Mô tả ghi "dạng a^2.x=b" (mơ hồ) | Viết theo $ax^2=b$, $ax^3=b$ như mô tả của NDB00975. |
| **NDB00969** | "biểu thức có 6 phần" — em hiểu là A, B + 4 hạng tử $A^3$, $3A^2B$, $3AB^2$, $B^3$ | Nếu ý khác thì sửa. |
| **NDB00676** | Mô tả ghi "nhân chia" nhưng dạng là **chia** đơn thức | Viết theo phép chia. |
| **NDB00672** | Mô tả điểm 1 ghi "rút gọn **đơn thức**…" (có thể là đa thức) | Viết theo cộng/trừ đa thức. |

### B. Quy ước cần Thùy chốt
1. **Đơn thức có phải đa thức không (NDB00664, NDB00668).** SGK: đơn thức cũng là đa thức. Nhưng ví dụ trong kho ("có bao nhiêu đa thức" → 4, không tính $x^2y$, $99$) đếm riêng. Em ghi đúng quy ước kho + 1 dòng chú ý nói rõ khác SGK. Nếu muốn theo SGK thì các câu đếm trong kho phải đổi đáp án.
2. **"Hệ số của đa thức" (NDB00669):** mô tả không nói hệ số của hạng tử nào (hạng tử cao nhất? tự do?). Em ghi theo "hệ số của từng hạng tử sau khi thu gọn".
3. **NDB00977 (HĐT):** mô tả chỉ có "Dạng 1" (gom 2-2 và gom 3-1). Cách gom 2-2 em hiểu là "hai cặp hạng tử, trong đó có cặp là hiệu hai bình phương" — chưa chắc đúng ý Thùy; chưa có "Dạng 2". Em cũng thêm trường hợp $C^2-(A\pm B)^2$ (bình phương đứng trước dấu trừ).

### C. Lý thuyết em **ít chắc** (nên Thùy/GV đọc lại)
- **NDB00699** (tổng ba bình phương, hệ số xy là ±1): phương pháp "xét 2A, để b chưa biết rồi cho các bình phương cùng bằng 0 để tìm b" là em tự suy từ NDB00697/698 — bản đồ cũ **không có** lý thuyết dạng này. Đã kiểm bằng ví dụ $x^2+y^2+xy-3x-3y+5$ (min 2 tại (1,1)).
- **NDB00978** (đặt ẩn phụ, 4 nhân tử): lý thuyết dựa trên mô tả của Thùy ("trung bình cộng hai hằng số"), đã kiểm với $(x+1)(x+2)(x+3)(x+4)$ và dạng $(ax+b)$.
- **NDB00982, NDB00983** (Tìm x bằng nhẩm nghiệm / đặt ẩn phụ), **NDB00477, NDB00478** (nhẩm nghiệm): định lý "f(a)=0 ⇒ chia hết cho (x−a)" **không có trong SGK K8** (nâng cao). Em ghi như một tính chất dùng được, phương án chính vẫn là tách hạng tử/chia đa thức.
- **NDB00478:** nghiệm nguyên là ước của hệ số tự do — đúng cho đa thức hệ số nguyên (mọi hệ số bậc cao), nhưng nghiệm hữu tỉ không nguyên chưa đề cập.
- Các dạng *Tìm x* (NDB00979–983) chỉ ghi quy tắc $A\cdot B=0$ và các bước chung; **chưa có ví dụ** (cột `vi_du` Thùy tự điền).

### D. Lỗi dữ liệu thấy khi đọc (chưa sửa)
- **NDB00679 `vi_du`:** đề ghi $(2x^my^6+4x^5y^m)$ chia hết cho $7x^5y^m$, nhưng lời giải thay $y^m$ bằng $y^5$ rồi kết luận $m=5$. Theo đề gốc thì $m\in\{5,6\}$ (cần $m\ge5$ và $6-m\ge0$). Đề còn ghi "tìm m, n" nhưng chỉ có m.
- **NDB00698** (chưa có mô tả nên em không làm): lý thuyết cũ có ví dụ 1 viết $2y$ ở đề rồi $4y$ ở lời giải (đề $+2y$ nhưng tách theo $+4y$) — lệch.
- **NDB00664 `vi_du`:** đang trộn "đơn thức" và "đa thức" theo quy ước ở mục B.1.

### E. Việc **không** làm vì chưa có mô tả (theo yêu cầu)
NDB00466, NDB00467, NDB00468 (Hằng đẳng thức › Bình phương của các biểu thức đặc biệt: dạng phân thức, mũ 4, cụm a=b=c), NDB00469 (Hằng đẳng thức $a^3+b^3+c^3$), NDB00698, NDB00700 (GTLN–GTNN dùng bình phương 3 số, dạng 2 và 3). Ở nhóm cấp trên cũng chưa có mô tả nên không điền lý thuyết nhóm.

## F. Ví dụ (`vi_du`) — điền thêm cùng ngày, 42 dạng

**Làm:** mọi dạng có mô tả mà `vi_du` đang trống (42 dạng) được soạn 2 ví dụ có lời giải (cơ bản + khó hơn một bậc), khuôn `##VD` đề → `Bài giải:` → lời giải liền dòng. 3 agent Sonnet soạn theo chương, 1 agent Opus soát bằng sympy từng dòng biến đổi (84/84 đúng toán). Riêng NDB00680/00681 thêm ví dụ thứ 3 (cấp "nhân đơn thức với đa thức" mô tả yêu cầu). Dòng nào đã có ví dụ thì không đụng; NDB00671 `vi_du` chỉ có 1 câu lý thuyết nên ví dụ **nối vào sau** câu đó. Bản nháp: `C:\Users\WBPC\bk-kho-lam-viec\bdm\vd-ra-{dt,hdt,pt}.txt`.

**Cần Thùy xem:**
- **NDB00970 ↔ NDB00972:** ví dụ bám theo **TÊN** (970 = lập phương của tổng/hiệu, 972 = tổng/hiệu hai lập phương), ngược với mô tả đang bị tráo. Nếu chị chốt theo mô tả thì đổi chỗ ví dụ của hai dạng.
- **NDB00978, NDB00983 (đặt ẩn phụ):** mô tả không nói đề có cộng thêm hằng số hay bằng hằng số; em soạn $x(x+1)(x+2)(x+3)+1$, $(x+1)(x+3)(x+5)(x+7)+15$ (phân tích) và tích bốn nhân tử $=$ hằng số (tìm x, nghiệm đẹp). Nếu ý khác thì sửa.
- **NDB00977:** ví dụ 1 gom 3-1, ví dụ 2 gom 2-2 (theo cách em hiểu ở mục B.3).
- **NDB00980, NDB00982 (Tìm x):** có ví dụ ra 3 nghiệm, không chỉ "2 trường hợp" như mô tả.
- **NDB00691:** tên "biến đổi tổng thành tích" nhưng mô tả "yêu cầu khai triển" — ví dụ soạn theo hướng phân tích thành tích.
- **NDB00682:** ví dụ nằm ở chương đơn thức–đa thức nên có bước nhân $(x+2)(x-2)$ trực tiếp, chưa dùng hằng đẳng thức.
- Quy ước nhân: nhóm hằng đẳng thức dùng dấu chấm `.`, nhóm đơn thức/phân tích dùng `\cdot` (đồng nhất với lý thuyết cũ từng nhóm). Muốn đồng nhất thì báo.

**Lỗi trong dữ liệu CŨ của Thùy (Opus phát hiện, chưa sửa):**
- NDB00697 lý thuyết, ví dụ 4: ghi "$+17$", đúng là $+7$ ($15-4-4$), GTNN $=7$; thiếu dòng "Vậy…".
- NDB00695 ví dụ 2: "Vậy **GTNN** của B" phải là **GTLN**.
- NDB00696 ví dụ 2: "Vậy GTLN của **A**" phải là của **B**.
- NDB00692, NDB00693 (ví dụ 5): thiếu dấu `$` đóng.

## G. Rà format lý thuyết K8 theo spec-format-noidung.md (19/10)
**Quét bằng parser thật** (`parseLyThuyetBlocks` + `splitViDu` trên mọi `ly_thuyet`/`vi_du` của dạng + nhóm K8 — 617 khối): mỗi khối có thẻ đúng · mỗi `##VD` có "Bài giải" · không còn khối trần chứa markdown (`**`, `*`, `•`) · số `$` chẵn — **trừ NDB00698** (xem dưới).
**Đã gắn thẻ lại 19 trường** (so từ-với-từ cũ/mới để chắc không mất chữ; ghi có guard "DB còn y hệt bản rà"):
- Lý thuyết dạng: NDB00688, 689, 690, 691, 692, 693, 695, 696, 697 · nhóm: NNB00999, 01006, 01007, 01009, 01010, 01387.
- Ô ví dụ: NDB00672, 673, 674, 676.
- Đổi: công thức/quy tắc → `##TC`, các bước → `##PP` (bỏ "Bước N", bullet `*`/`•`), ví dụ → `##VD` + "Bài giải:", nhãn `**Ví dụ**` bỏ (tag tự đánh số), ghi chú → `##CY`/`##NX`, định lý → `##ĐL`.
**Sửa lỗi trong nội dung (đã kiểm):**
| Chỗ | Cũ | Mới |
|---|---|---|
| NNB00999 (tính giá trị, x=98) | $(998+2)^3=1000^3=10^9$ | $(98+2)^3=100^3=10^6$ |
| NDB00697 ví dụ 4 | $+17$, $A\ge17$, thiếu "Vậy" | $+7$ ($15-4-4$), $A\ge7$, thêm "Vậy GTNN của A là 7 khi x=2; y=2" |
| NDB00695 ví dụ 2 | "Vậy GTNN của B" | GTLN |
| NDB00696 ví dụ 2 | "Vậy GTLN của A" | của B |
| NDB00696 ví dụ 1 | đề thừa chữ `1` sau `$` | bỏ |
| NDB00692 · 693 (VD5) · NNB01006 | thiếu `$` đóng cuối | thêm |
| NDB00672 ví dụ | dòng kết quả cuối mất dấu `=` | thêm `=` |
| NNB01009 | một dòng "Ưu tiên nhóm" lặp 2 lần | bỏ bản lặp |
| nhiều chỗ | gạch ngang `–`/`−` trong công thức | `-` |
**Em BỔ SUNG (lý thuyết dạng đang chỉ có ví dụ, không có lý thuyết — Thùy xem có muốn giữ):** NDB00688 `##TC` bình phương tổng/hiệu · NDB00692 `##TC` hiệu hai bình phương · NDB00696 `##PP` 3 bước (từ cách giải trong ví dụ).
**KHÔNG đụng:**
- **NDB00679 ô ví dụ:** Thùy vừa tự sửa (bỏ khối `##TC` trùng) nên guard bỏ qua. Vẫn còn lệch toán: đề $4x^5y^m$ nhưng lời giải thay thành $y^5$ rồi kết luận $m=5$ (theo đề thì $m\in\{5,6\}$); đề ghi "tìm m, n" nhưng chỉ có m.
- **NDB00698** (chưa có mô tả; 35 đoạn LT + 35 đoạn ví dụ trùng nhau, số `$` lẻ, nhãn `**Bước 1…**`): đang là bản nháp của Thùy — chưa làm.
- Đoạn "trần" còn lại ở NDB00664/665/668/674/676/678 là phần LỜI GIẢI nối tiếp sau "Bài giải:" (đúng thiết kế: lời giải không đóng khung) — không phải lỗi.

## H. Lý thuyết KHÔNG chứa ví dụ (Thùy 19/10)
Ví dụ chỉ ở ô `vi_du` của dạng bài. Đã chuyển khỏi `ly_thuyet` (nối vào `vi_du` đích, không mất chữ):
- **Lý thuyết dạng** → ví dụ của chính dạng: NDB00688 (1) · 689 (1) · 692 (1) · 693 (5) · 695 (2) · 696 (2) · 697 (4).
- **Lý thuyết nhóm** → ví dụ của dạng khớp nhất: NNB00999 → NDB00970 (1) · NNB01006 → **NDB00468** (2, ví dụ $a=b=c$; dạng này chưa có mô tả) · NNB01007 → **NDB00469** (1; chưa có mô tả) · NNB01009 → NDB00976 (1) · NNB01010 → NDB00977 (3).
- NNB01387: ví dụ trùng đúng ví dụ đã có ở NDB00673 ⇒ bỏ (kèm một dòng `##CY` bàn về ví dụ đó).
- Nhóm NNB00999 và NNB01006 giờ **không còn lý thuyết** (chỉ có ví dụ trước đó) — chị cần thì bảo em soạn lý thuyết cho hai nhóm này.
- Còn: **NDB00698** (bản nháp, chưa mô tả; lý thuyết có 2 ví dụ) — chưa làm.

## I. Học kì II — lý thuyết + ví dụ theo chủ đề (từ 30/11)

Mỗi chủ đề một tệp nháp ở `kho-rules/dai/lo/toanmath/k8-hk2-lt/<chủ đề>.txt` (nguồn sửa) + `<chủ đề>.html` (bản xem trước, dựng bằng parser thẻ thật của app). Công cụ `k8-hk2-lt/lt-vd.mjs`: `kiem` (cổng thẻ + KaTeX) · `html` · `thu` (chỉ đọc DB) · `ghi` (chỉ ô đang trống, có `ghi.lock`). Theo `spec-ban-do-toan.md` §12 L6: **đề xuất trước, ghi khi Thùy nói "ghi"**.

### I.1 Phân thức đại số `NCD00280` — ĐÃ GHI DB 30/11 (Thùy nói "Ghi")

- **Ghi 30/11 15:39:** `lt-vd.mjs ghi` — 35/35 ô (3 lý thuyết nhóm · 16 lý thuyết dạng · 16 ô ví dụ), chỉ ô đang trống, không bỏ qua ô nào. Đọc lại DB: 35/35 khớp nguyên văn tệp nháp; tên + mô tả 16 dạng không đổi; 4 chủ đề HK2 còn lại vẫn 0 lý thuyết / 0 ví dụ. **Chưa mở trên ERP để xem khung hiển thị.** Từ đây DB là nguồn đúng — Thùy sửa trên ERP thì tệp nháp không còn khớp (chạy `ghi` lại cũng không đè: script chỉ ghi ô trống).

- **Soạn:** lý thuyết 3 nhóm (`NNB02370–02372`, kiến thức chung) + 16 dạng (`NDB03838–03853`, mỗi dạng `##PP` + `##CY`; dạng thực tế thêm `##TC` công thức) · ví dụ 16 dạng × 2 (cơ bản + khó hơn). Đo DB 30/11 (chỉ đọc): cả 35 ô đang trống.
- **Nguồn lý thuyết:** SGK Toán 8 KNTT tập 2, chương VI (bài 21–24) — **viết theo trí nhớ, máy công ty không có tệp SGK**; Thùy / giáo viên đối chiếu sách khi duyệt. Mục "Quy tắc đổi dấu" đúng toán nhưng chưa chắc SGK đóng khung riêng.
- **Nguồn ví dụ:** 32/32 lấy từ đề thi / đề cương thật đã soát ĐẠT + kiểm mù (mã đề ghi ở dòng `nguon:` của từng khối). Lời giải theo Phần 2 của tệp soạn, rút gọn dòng loại phương án nhiễu.
- **Kiểm:** cổng `lt-vd.mjs kiem` đạt · 1 agent soát độc lập bằng sympy (147 đẳng thức biến đổi + 55 mục tự giải lại: 0 sai toán; 8 chỗ câu chữ đã sửa hết).

**Cần Thùy xem:**
- **Ví dụ đã cắt / đổi so với đề gốc** (đề gốc là bài nhiều ý, ví dụ chỉ lấy ý đúng dạng): NDB03840 VD1 bỏ biểu thức $B$ không dùng, VD2 lấy thẳng $A=\dfrac{x}{x-3}$ là kết quả ý a · NDB03848 VD1, VD2 chỉ lấy ý rút gọn · NDB03849, NDB03850, NDB03851 VD1 cho sẵn biểu thức đã rút gọn (kết quả ý trước), điều kiện xác định ghi lại theo biểu thức đã rút gọn (bỏ điều kiện thừa của đề gốc) · NDB03853 VD2 sửa câu chữ đề ("đi từ $A$ đến $B$…, quãng đường $AB$ dài $x$ (km)", "của ô tô" thay "của người đó").
- **NDB03841 VD2:** đề gốc giải bằng rút gọn; em viết lại lời giải bằng tích chéo cho đúng mô tả dạng ("kiểm tra bằng $A\cdot D=B\cdot C$").
- **Dấu nhân:** dùng `\cdot` theo [K8-22] (cả $A\cdot M$, $A\cdot D$ giữa hai đa thức viết bằng chữ, cho dễ đọc); lý thuyết Ch I–III cũ có chỗ dùng dấu chấm.
- **Trình bày trắc nghiệm** giữ như đề gốc nên chưa đều (phương án có / không dấu chấm cuối; câu dẫn "là:", "là", "được kết quả") — muốn đồng nhất thì báo.
- **Lý thuyết nhóm 3** (`NNB02372`) không có bài SGK tương ứng — em tổng hợp 3 ý chung (thứ tự phép tính, điều kiện xác định của biểu thức, đối chiếu điều kiện) từ các bài "Cho biểu thức $A$, $B$…" trong đề.
- Dạng `NDB03852` (có điều kiện giữa các biến): cả hai ví dụ đều là bài vận dụng cao cuối đề; chưa có ví dụ mức dễ vì trong đề thật không thấy.

## J. Phân dạng câu học kì II vào 82 dạng mới — lô mẫu 30/11 (chỉ sửa tệp soạn, CHƯA đụng DB)

- **Lô mẫu:** B065-14, B065-15, B012-01, B012-02, B012-03 — 37 câu Đại đang `dang=—`. Bảng kết quả: `kho-rules/dai/lo/toanmath/batch/k8-hk2-phan-dang-lo-mau.json`; chép vào dòng tiêu đề câu bằng `kho-rules/dai/lo/toanmath/k8-hk2-phan-dang.mjs <bảng.json> [--sua]` (chỉ sửa dòng `### …`, lệch một câu là dừng).
- **Cách làm:** đọc mục lục 82 dạng từ DB ngay đầu lô (`bk-kho-lam-viec\de-thi\toanmath\_ban-do-k8\`) → hai lượt phân độc lập (Claude điều phối + một trạm Sonnet mù, không thấy tên dạng cũ, không thấy lượt kia) → so lệch.
- **Kết quả:** 22 `cao` · 14 `vua` · 1 trống. 27 câu chỉ thuộc MỘT dạng: hai lượt khớp mã 27/27. 9 câu nhiều ý rải nhiều dạng + 1 câu chứng minh có điều kiện: lệch mã 5 câu, đều do luật chọn dạng cho câu nhiều ý (dưới).
- **Luật tạm dùng cho câu nhiều ý** (rút từ `spec-giai-bai.md` §A3): theo phần lớn các ý; các ý chia đều ⇒ dạng đứng SAU trong bản đồ; mọi câu trộn dạng ⇒ `vua`; lý do ghi rõ từng ý thuộc dạng nào. Hai lượt lệch mức chắc ⇒ lấy mức thấp (trừ ca luật ghi rõ "dạng sau thắng, vẫn cao").
- **Chờ Thùy quyết trước khi chạy 1.467 câu còn lại:**
  1. **Bài "Cho biểu thức A, B" ba ý** (tính giá trị → rút gọn → tìm x / x nguyên / GTNN; ~150 câu trong kho HK2): theo luật tạm thì vào dạng của ý CUỐI (`NDB03849` / `03850` / `03851`) mức `vua`, nên `NDB03848` "Rút gọn biểu thức phân thức" chỉ còn những bài dừng ở rút gọn. Chọn: (a) giữ luật tạm · (b) cho hết vào `NDB03848` · (c) tách mỗi ý thành một câu (trái [K8-18] hiện tại: ý sau dùng ý trước thì giữ một câu).
  2. **Bóng / bi theo MÀU, không đánh số** (B012-03 Bài 2): `NDB03892` "thẻ, bi, quả cầu đánh số" hay `NDB03895` "chọn một đối tượng từ nhóm"? Đang để `NDB03892` mức `vua`.
  3. **B065-14 Bài 5** (cho điều kiện chứa phân thức, CHỨNG MINH biểu thức là bình phương số hữu tỉ): để trống `THIẾU DẠNG`; nới mô tả `NDB03852` thành "tính giá trị hoặc chứng minh" thì câu này vào được.
  4. Câu biểu đồ có cả ý lập bảng (`NDB03836`) lẫn ý tính (`NDB03835`) luôn ra `vua` — gặp ở 3/5 đề của lô mẫu.
- **Đường vào DB:** trường `dang=` của tệp soạn CHƯA được cổng đọc (`spec-giai-bai.md` §C10 mục 11) ⇒ ghi đề xong câu vẫn "chưa ai xét"; gán thật đi luồng B3 (`spec-ban-do-toan.md` §3.4), mà B3 chặn khi dạng thiếu lý thuyết / ví dụ (đủ: Phân thức 30/11, Phương trình + hàm số 01/12; còn 30 dạng HK2 của 3 chủ đề kia).

### J.2 Chạy hết phần còn lại — 30/11 (Thùy chốt câu 1: bài "Cho biểu thức" theo Ý CUỐI)

- **Phạm vi:** 1.353 câu Đại `dang=—` của B012-04…18, B067, B015-04…09, B016, B070-09, B071, B072 (55 tệp soạn). **Chưa làm B066** (114 câu): bản trong repo khác bản đã ghi DB 21/11 — chờ Thùy quyết giữ bản nào. Các tệp khúc `*.kN.soan.md` không sửa (tệp ghép `<MA>.soan.md` mới là bản đem ghi).
- **Cách làm:** 23 lô ≤ 60 câu, mỗi lô một trạm Sonnet mù (chỉ thấy đề + đáp án + mục lục 82 dạng đọc từ DB đầu lượt; giao việc ở `bk-kho-lam-viec\de-thi\toanmath\_ban-do-k8\lo\_giao-tram.md`) → `k8-hk2-phan-dang.mjs gop` đối chiếu với TÊN DẠNG CŨ của trạm soạn (nhân chứng thứ hai, ở mức nhóm dạng) → điều phối phân xử câu bị cờ → kiểm mẫu → `sua`.
- **Kết quả 1.353 câu:** 866 `cao` · 430 `vua` · 57 trống. Bị cờ 97 câu (đợt đầu 23 + sau 78, trừ trùng): 22 câu điều phối đổi (11 phương trình "x ở hai vế, không ngoặc" hạ `vua`; 6 phương trình mẫu hằng số kiểu thêm bớt đưa về `NDB03858` `vua`; 2 bài cắt trục tìm tham số hạ `vua`; 3 câu sửa mã). 14 bài "Cho biểu thức" script đổi từ "dạng đứng sau" về "ý cuối". **Kiểm mẫu 60 câu `cao` rút ngẫu nhiên (hạt giống 3011): điều phối đọc lại 60/60 đúng dạng.**
- **Cộng lô mẫu: 1.390 câu — 888 `cao` · 444 `vua` · 58 trống.** Bảng đếm theo dạng: `kho-rules/dai/lo/toanmath/batch/k8-hk2-dem-theo-dang.md`. Bảng chốt từng câu: `batch/k8-hk2-phan-dang-con-lai.json`.
- **Bản đồ lộ ra gì (để Thùy quyết gộp / thêm / sửa mô tả):**
  1. **Dạng 0–2 câu (15 dạng):** `NDB03841` Hai phân thức bằng nhau 0 (câu "bằng phân thức nào" vào `03842` / `03843` theo luật dạng sau) · `03872` Nhận biết hàm số 0 · `03887` Lập hàm số thực tế 0 · `03909` Sxq và `03910` Stp chóp tứ giác đều 0 (bài thực tế vào `03912`) · `03866` số học 1 · `03871` tuổi 1 · `03898` 1 · `03903` 1 · `03911` 1 · `03865` làm chung 2 · `03881` 2 · `03897` 2 · `03900` 2 · `03908` 2.
  2. **Dạng toàn `vua`:** `03849` (52 câu) và `03850` (60 câu) — đều là ý cuối của bài "Cho biểu thức", không có câu đứng riêng ⇒ 112 câu này sẽ đi làn duyệt tay.
  3. **Ranh giới trạm hay phân vân:** `03856` ↔ `03857` (phương trình x ở hai vế, không ngoặc) · `03864` ↔ `03867` (hai tổ vượt mức %) · `03899` ↔ `03902` (xác suất thực nghiệm đọc từ bảng) · `03892` ↔ `03895` (bóng / bi / hoa theo màu) · `03845` ↔ `03848` ("thực hiện phép tính" nhiều phân thức) · `03909` ↔ `03912` · `03861` (đề cho HIỆU thời gian đi – về chứ không cho tổng).
  4. **Câu để trống lặp lại ⇒ dạng có thể thiếu:** toán lập phương trình tình huống khác 12 (trộn dung dịch 3, thi trắc nghiệm đúng – sai 2…) · phương trình chứa ẩn ở mẫu 8 · phương trình chứa dấu giá trị tuyệt đối 4 · chứng minh khi biết điều kiện giữa các biến 5 · thu thập dữ liệu (trực tiếp / gián tiếp) 4 · phân thức đối / nghịch đảo 3 · bất đẳng thức, GTLN – GTNN nhiều biến 7 · "tìm x để A > 0 / so sánh A với một số" (ý cuối của vài bài "Cho biểu thức", hiện phải lấy ý trước đó).
  5. Hình chóp chỉ có 31 câu trong 1.390 câu (10 dạng).

## K. B066 (15 đề giữa kì II) — hai bản soạn, bản nào trên DB (đo 30/11)

- **Trên DB là bản soạn 21/11** (máy công ty): 15 tài liệu, 171 câu (117 Đại + 54 Hình), chưa duyệt. Mã tài liệu ở `batch/B066/da-ghi.json` (tệp chưa vào git) — B066-01 `ccd8380d…` … B066-15 `47f6b3c3…`. **Bản trong repo (`batch/B066/*.soan.md`, commit `987cdc90`) là bản soạn lại 27/11 ở máy nhà, 177 câu — KHÔNG phải bản đã ghi. ĐỪNG chạy `ghi-batch.sh B066`** (Thùy 30/11: giữ bản DB, chỉ vá). Bản 21/11 lưu ở `Desktop\BKERP\_backup-truoc-pull-3011\` (ngoài git).
- **So hai bản (159 câu cùng nhãn):** mọi câu hai bản cùng có đáp án đều trùng đáp án, TRỪ B066-14 (Lương Thế Vinh) Câu 7. Khác còn lại: Mai Dịch (B066-07) bản DB lấy 1 mã đề (8 câu TN), bản mới lấy 2 mã (16 câu) · 2 bài tách ý ở bản DB, gộp ở bản mới · 3 câu `tu_luan` ở bản DB là `tra_loi_ngan` ở bản mới (B066-10 Bài I.1a, B066-15 Bài 1a, 1b) · bảng số liệu chép thành dòng chữ (DB) / gõ thành bảng (mới) · 9 bài hình chứng minh: bản mới có hình đề vẽ mới (`nguon=ve_moi`), bản DB chỉ có hình giải.
- **Đã vá DB 30/11 17:05 (Thùy "Giữ bản DB, vá"):** B066-14 Câu 7 = `HHC019066`. Đề in có hai phương án cùng đúng (C và D); sửa phương án nhiễu C thành $\dfrac{BC}{EF}=\dfrac{AB}{DE}$, đáp án C → **D**, lời giải + ghi chú theo bản 27/11. Làm bằng `scripts/kho/de-thi/sua-cau-de.mjs` (de.json dựng từ bản soạn 21/11 chỉ thay khối Câu 7; khớp đề bằng sha256, khớp câu bằng nội dung cũ). Đọc lại: câu khớp nguyên văn, 11 câu còn lại của đề không đổi, câu chưa có form trắc nghiệm nào.
- **CHƯA vá được — hình đề 9 bài hình** (`HHC019015` B066-01 Bài 5 · `HHC019032` B066-03 Bài 4.2 · `HHC019038` B066-05 Bài V · `HHC019044` B066-06 Bài 4 · `HHC019052` B066-08 Bài IV.2 · `HHC019058` B066-10 Bài IV.2 · `HHC019060` B066-11 Bài 4.2 · `HHC019068` B066-14 Bài 3 · `HHC019074` B066-15 Bài 4.2): trên DB `anh_de` đang TRÙNG `anh_dap_an` (hình giải được chép lên đề bởi `hh-k8-hinh-giai-vao-de.mjs` 23/11 — hình đã nối sẵn điều phải chứng minh). Hình đề vẽ mới của bản 27/11 (`<mã>_de.png`) **chỉ có ở máy nhà** (`C:\Users\Admin\bk-kho-lam-viec\de-thi\toanmath\B066\<MA>\img\`), kho ảnh làm việc chỉ có hình của bản 21/11. Làm ở máy nhà: chép 9 tệp, đặt tên `<ma_cau>_de.png`, rồi `node --env-file=.env scripts/anh/gan_hinh.mjs <gói> --nguon ve_moi --thay` (thử) và `--ghi`.
- **Không phải việc cần vá:** "đáp án ngắn" của câu tự luận — cổng `dung-de-tu-soan.mjs` chỉ đưa `dap_an` vào de.json cho trắc nghiệm, Đúng/Sai, trả lời ngắn; câu tự luận của MỌI lô trên DB đều `dap_an` trống, ghi tay vào sẽ thành quy ước riêng của B066.
- **Chờ Thùy nếu muốn:** đổi 3 câu trên sang `tra_loi_ngan` (đáp số −14, 10, 1 tô được 4 ô) · có nhập thêm 8 câu trắc nghiệm Đề 2 của Mai Dịch không ([K8-38] ghi "đề nhiều mã chỉ lấy một mã").
- Phân dạng (mục J) chưa làm cho B066: dạng trong tệp soạn bản 27/11 không vào DB; 117 câu Đại trên DB sẽ đi luồng B3 như các câu khác.

### I.2 Phương trình bậc nhất và hàm số bậc nhất `NCD00281` — ĐÃ GHI DB 01/12 (Thùy nói "Ghi")

- **Soạn:** lý thuyết 5 nhóm (`NNB02373–02377`) + 36 dạng (`NDB03854–03889`, mỗi dạng `##PP` + `##CY`) · ví dụ 36 dạng × 2 = 72. Tệp nháp `k8-hk2-lt/pt-ham-so.txt`, bản xem trước `pt-ham-so.html`. Ghi 01/12 16:07 bằng `lt-vd.mjs ghi pt-ham-so.txt` (chỉ ô đang trống, có `ghi.lock`): 77 ô · bỏ qua 0. Đọc lại DB: 77/77 ô khớp nguyên văn tệp nháp; 35 ô Phân thức vẫn khớp 35/35; ba chủ đề `NCD00279` · `NCD00282` · `NCD00283` vẫn 0 lý thuyết / 0 ví dụ. Từ đây sửa nội dung thì sửa trên ERP — lệnh `ghi` không đè ô đã có chữ.
- **Dây chuyền:** gom câu thật theo từng dạng từ bảng phân dạng mục J (ưu tiên câu mức `cao`) → 5 trạm Sonnet soạn, mỗi trạm một nhóm (giao việc `bk-kho-lam-viec\de-thi\toanmath\_ban-do-k8\lt\_giao-lt.md`) → cổng `lt-vd.mjs kiem` đạt ngay lượt đầu → 2 trạm soát độc lập giải lại 72/72 ví dụ bằng sympy và so từng dòng với câu nguồn → điều phối áp 50 chỗ sửa.
- **Kết quả soát:** 72/72 đáp số đúng, số liệu không bị đổi so với nguồn. Sai toán 1 chỗ ở lý thuyết nhóm 3 ("hai điểm cùng hoành độ thì nằm trên đường thẳng song song với $Oy$" — sai khi hoành độ bằng $0$) kéo theo 1 bước lập luận sai ở NDB03874 VD2 (lỗi có sẵn trong lời giải nguồn B065-15 Câu 4) — đã sửa cả hai. Phương pháp NDB03854 viết lại (bản đầu bảo thu gọn trước rồi mới kiểm, sẽ coi $(x-1)(x+1)=x^2+2x$ là bậc nhất).
- **Nguồn lý thuyết:** SGK Toán 8 KNTT tập 2 chương VII (bài 25–29), viết theo trí nhớ — máy công ty không có tệp sách. Đã bỏ thuật ngữ "tung độ gốc" (không chắc SGK KNTT dùng), thay bằng "hệ số $b$".

**Cần Thùy xem (đã lên DB, sửa trên ERP nếu cần):**
- **Ví dụ TỰ SOẠN vì không có câu thật:** `NDB03872` Nhận biết hàm số (cả 2 ví dụ) · `NDB03866` toán chữ số (VD1) · `NDB03871` toán tuổi (VD1).
- **Dạng CẦN HÌNH — ô ví dụ chưa gắn được hình:** `NDB03874` mặt phẳng toạ độ · `NDB03877` vẽ đồ thị (lời giải chỉ nêu toạ độ hai điểm rồi viết "đồ thị là đường thẳng đi qua hai điểm đó").
- **Ví dụ đã đổi so với đề gốc:** `NDB03867` VD1 thay câu (đề gốc B016-02 Bài 8.4 ra số sản phẩm tháng hai lẻ: 437,5 và 287,5) bằng B016-09 Phần 2 Dạng 3 Bài 1 · `NDB03881` VD2 đổi nhãn a)…g) thành $(d_1)$…$(d_6)$ · `NDB03887` VD2 đổi tên riêng "cô Trang Sunnie" thành "cô Trang" · `NDB03889` VD2 thêm "trở lên" · các ví dụ "trích ý" (ghi ở dòng `nguon`) viết lại đề cho tự đủ.
- **Giáp ranh lớp 8, giữ theo lời giải nguồn:** `NDB03880` (hai điểm ⇒ rút $b$ theo $a$ rồi thế, không gọi là hệ phương trình) · `NDB03889` (so sánh chi phí bằng dấu của hiệu, có dùng "$x<50$ nên $0{,}2x<10$").
- `NDB03860` (giải và biện luận): hai ví dụ chưa có kiểu "tìm $m$ để vô nghiệm / vô số nghiệm / có nghiệm duy nhất" như mô tả dạng — kho thật không có câu như vậy ở mức dễ. `NDB03885` VD1 là tam giác tạo bởi HAI đường thẳng và trục tung (đã thêm một câu vào Chú ý để nối với phương pháp). `NDB03878`: cả hai ví dụ là đọc hệ số góc, chưa có ví dụ góc nhọn / tù.
- Phương án trắc nghiệm có / không dấu chấm cuối giữ như đề gốc nên chưa đều.

### I.3 Xác suất `NCD00282` — ĐÃ GHI DB 02/12 (Thùy nói "Ghi")

- **Soạn:** lý thuyết 2 nhóm (`NNB02378–02379`) + 14 dạng (`NDB03890–03903`, mỗi dạng `##PP` + `##CY`) · ví dụ 14 dạng × 2 = 28. Tệp nháp `k8-hk2-lt/xac-suat.txt`, bản xem trước `xac-suat.html`. Ghi 02/12 14:28 bằng `lt-vd.mjs ghi xac-suat.txt` (chỉ ô đang trống, có `ghi.lock`, đợi lượt ghi của k7 và k5 xong): 30 ô · bỏ qua 0. Đọc lại DB: 30/30 ô khớp nguyên văn tệp nháp; Phân thức 35/35 và Phương trình + hàm số 77/77 vẫn khớp; `NCD00279` · `NCD00283` vẫn 0 lý thuyết / 0 ví dụ. Từ đây sửa nội dung thì sửa trên ERP — lệnh `ghi` không đè ô đã có chữ.
- **Dây chuyền:** gom câu thật theo dạng (mục J) → 2 trạm Sonnet soạn mỗi trạm một nhóm (giao việc `bk-kho-lam-viec\de-thi\toanmath\_ban-do-k8\lt\_giao-lt-xs.md`) → cổng `lt-vd.mjs kiem` đạt → 2 trạm soát độc lập đếm / tính lại 28 ví dụ bằng máy (liệt kê bằng Python) và so với câu nguồn → điều phối áp 33 chỗ sửa. Tệp soát: `lt/soat-NNB02378.md`, `lt/soat-NNB02379.md` trong thư mục làm việc.
- **Kết quả soát:** không ví dụ nào sai đáp số. Sửa nặng nhất ở lý thuyết: Chú ý của `NDB03890` gộp chữ O thành một kết quả nhưng tách từng chiếc bút, hai tiêu chuẩn mâu thuẫn, và không cảnh báo rằng sau khi gộp thì các kết quả không còn đồng khả năng — đã viết lại. Nhiều câu "càng gần" đổi thành "thường càng gần (gần bằng, không phải bằng)". Phương pháp `NDB03898` ghi rõ "yêu cầu trừ 1"; lời giải ví dụ 1 viết lại bằng phản chứng.

**Cần Thùy xem (đã lên DB, sửa trên ERP nếu cần):**
- **Ví dụ TỰ SOẠN:** `NDB03898` VD1 (bi đỏ / xanh / vàng, cần 3 viên cùng màu, đáp số 7) · `NDB03897` VD2 (hộp 15 bóng, thêm bóng đen để xác suất $\dfrac{2}{5}$, hỏi thêm bao nhiêu — đáp số 5) thay câu thật B071-05 Bài 15 vì đề gốc mơ hồ (không rõ các quả thêm có đen không, và không hỏi "thêm bao nhiêu" như tên dạng) · `NDB03899` VD2 (hộp 4 bóng, 50 lần lấy, tìm số lần của màu còn lại) thay B012-12 vì câu đó đã dùng ở `NDB03900`.
- **Hình đã tả bằng lời:** `NDB03894` cả hai ví dụ (đĩa 8 phần bằng nhau ghi $1$ đến $8$) — không gắn hình, đề tả đủ để làm.
- **CẦN HÌNH — ô ví dụ chưa gắn được hình biểu đồ:** `NDB03903` cả hai ví dụ (số liệu đọc từ biểu đồ đã chuyển thành bảng trong đề; số lấy từ lời giải và ghi chú của câu nguồn).
- **Ví dụ đã viết lại so với đề gốc:** `NDB03900` VD1 (ý b gốc hỏi xác suất hợp số, đổi thành xác suất thẻ số $1$ để so với ý a; đáp số ý b khác nguồn) · `NDB03891` VD2, `NDB03896` VD2, `NDB03901` VD2 (trích ý, chép đủ dữ kiện) · `NDB03897` VD1 (thêm "vào tủ", "Lúc này" để rõ mốc 40%).
- **Dữ liệu 12/48 ở `NDB03900` VD1:** với xác suất $\dfrac{1}{10}$ thì 12 lần trong 48 gần như không xảy ra (khoảng $0{,}2\%$); lời nhận xét đã đổi cho không bảo "chỉ vì ít lần", nhưng nếu muốn ví dụ thực tế hơn nên thay câu khác.
- **Giáp ranh lớp 8, giữ theo lời giải nguồn:** `NDB03896` đếm cặp bằng "mỗi đối tượng ghép với các đối tượng còn lại rồi chia 2" (đã ghi điều kiện chọn cùng lúc), không dùng kí hiệu tổ hợp · `NDB03896` VD2 đếm trực tiếp 37 cặp khác quốc gia, không dùng "45 − 8" như lời giải nguồn (tránh biến cố đối).
- `NDB03902` VD1: bảng thời gian quảng cáo có khoảng hở giữa 59 và 60 giây ngay trong đề thật; giữ nguyên. Lý thuyết viết theo trí nhớ SGK KNTT chương VIII (bài 30–32), máy này không có sách.

### I.4 Hình chóp `NCD00283` — ĐÃ GHI DB 05/12 (Thùy nói "Ghi")

- **Soạn:** lý thuyết 3 nhóm (`NNB02380–02382`) + 10 dạng (`NDB03904–03913`) · ví dụ 10 dạng × 2 = 20. Tệp nháp `k8-hk2-lt/hinh-chop.txt`, bản xem trước `hinh-chop.html`. Ghi 05/12 12:17 bằng `lt-vd.mjs ghi hinh-chop.txt` (chỉ ô đang trống, có `ghi.lock`): 23 ô · bỏ qua 0. Đọc lại DB: 23/23 khớp nguyên văn; Xác suất 30/30, Phương trình + hàm số 77/77, Phân thức 35/35 vẫn khớp; `NCD00279` vẫn 0. Từ đây sửa nội dung thì sửa trên ERP.
- **Dây chuyền:** 1 trạm Sonnet soạn cả 3 nhóm (giao việc `lt/_giao-lt-chop.md`) → cổng `lt-vd.mjs kiem` đạt → 1 trạm soát độc lập tính lại 20 ví dụ bằng máy, kiểm hình chóp dựng được với số đề cho và đề tự đủ khi không có hình (`lt/soat-chop.md`) → điều phối áp 5 chỗ sửa.
- **Kết quả soát:** 19 ví dụ đúng, 1 sai (`NDB03907` VD2 — câu thật B012-04 Câu 12 có hai phương án đúng C và D), đã thay bằng ví dụ tự soạn phân biệt đường cao / trung đoạn / cạnh bên. Lý thuyết không sai công thức, sửa 3 chỗ câu chữ.

**Cần Thùy xem (đã lên DB, sửa trên ERP nếu cần):**
- **Ví dụ TỰ SOẠN:** `NDB03909` Sxq chóp tứ giác đều (cả 2) · `NDB03910` Stp (cả 2) — kho chưa có câu tính toán thuần nào cho hai dạng này (các câu thật là bài thực tế, nằm ở `NDB03912`) · `NDB03911` VD1 · `NDB03907` VD2.
- **Hình đã tả bằng lời** (ô ví dụ không gắn được hình): `NDB03904`, `03905`, `03906`, `03911`, `03912`, `03913`.
- `NDB03906` VD2 (rubik): số đề là số làm tròn (đường cao đáy 67,5 mm cho cạnh 78 mm, đúng ra khoảng 67,55) — giữ nguyên số và đáp số nguồn.
- Lý thuyết viết theo trí nhớ SGK KNTT chương X (bài 38–39), máy này không có sách.
- **Câu trong tệp soạn có vấn đề (chưa ghi kho — sửa trước khi ghi đề):** B012-07 Câu 12 (A "tam giác cân" và C "tam giác nhọn" đều đúng, lời giải loại C là sai) · B012-04 Câu 12 (C và D đều đúng) · B012-04 Câu 8 ("đáy là hình gì": hình vuông cũng là hình bình hành, chữ nhật, thoi nên A, B, D cũng đúng).

### I.5 Dữ liệu và biểu đồ `NCD00279` — ĐÃ GHI DB 05/12 (Thùy nói "Ghi")

- **Soạn:** lý thuyết 2 nhóm (`NNB02368–02369`) + 6 dạng (`NDB03832–03837`) · ví dụ 6 dạng × 2 = 12. Tệp nháp `k8-hk2-lt/du-lieu.txt`, bản xem trước `du-lieu.html`. Ghi 05/12 12:27 bằng `lt-vd.mjs ghi du-lieu.txt` (chỉ ô đang trống, có `ghi.lock`): 14 ô · bỏ qua 0. Đọc lại DB: 14/14 khớp; bốn chủ đề ghi trước vẫn khớp (23/23 · 30/30 · 77/77 · 35/35). **Cả 5 chủ đề học kì II (82 dạng, 15 nhóm) đã đủ mô tả, lý thuyết, ví dụ.** Từ đây sửa nội dung thì sửa trên ERP.
- **Dây chuyền:** 1 trạm Sonnet soạn cả 2 nhóm (giao việc `lt/_giao-lt-dl.md`) → cổng `lt-vd.mjs kiem` đạt → 1 trạm soát độc lập tính lại 12 ví dụ bằng máy và đối chiếu số đọc từ biểu đồ (`lt/soat-dulieu.md`) → điều phối áp 7 chỗ sửa.
- **Kết quả soát:** 12/12 ví dụ đúng. Sửa ở lý thuyết: Chú ý của `NDB03836` nói "tỉ lệ phải cộng lại bằng 100%" như luật chung (sai với chính ví dụ 2 là bảng tỉ số) · mốc chia phần trăm ở `NDB03835` · "cùng một cột" ở `NDB03833` · chú giải ở `NDB03837` · "thứ tự hơn kém" ở nhóm 1 · thêm bước vẽ biểu đồ hình quạt.

**Cần Thùy xem (đã lên DB, sửa trên ERP nếu cần):**
- **CẦN HÌNH** (ô ví dụ không gắn được hình biểu đồ): `NDB03835`, `03836`, `03837`. Số đọc từ hình chỉ đối chiếu được với ghi chú / lời giải của câu nguồn, **chưa đối chiếu ảnh gốc** (máy này không có ảnh).
- **Đề đã sửa chữ:** B072-08 Đề 1 Câu 1 (`NDB03832` VD2) thêm "(tính theo số năm tròn)" ở phương án C để loại tranh cãi "tuổi nghề là liên tục" · B072-08 Đề 1 Câu 9 (`NDB03837` VD2) viết lại thành "vẽ biểu đồ phù hợp từ bảng".
- `NDB03835` VD2 và `NDB03836` VD2 dùng chung bảng xuất nhập khẩu (B072-04), câu hỏi khác nhau.
- Chủ đề này ở **tập 1 chương V** (trường kiểm tra vào học kì II) và lý thuyết viết theo trí nhớ SGK KNTT bài 18–20, máy này không có sách; thuật ngữ định tính / định lượng theo mô tả dạng trên bản đồ.

## L. Phân dạng 117 câu B066 trên DB vào 82 dạng học kì II (05/12 làm · 12/12 ĐÃ GHI DB)

- **Cách làm (Thùy gật 05/12):** bảng đích chỉ 5 chủ đề HK2 (`bdm-b3-xuat-lo.mjs` nay nhận `--chu-de` nhiều mã, cách nhau dấu phẩy) · hai trạm Sonnet phân độc lập · cùng dạng và cùng `cao` ⇒ gán; còn lại ⇒ hàng đề xuất. **Không có câu mẫu** nên không đo được ngưỡng 97 %; thay bằng đối chiếu hai trạm + điều phối đọc lướt cả 90 câu đồng ý (đọc kĩ 18 câu), không thấy câu gán lệch.
- **Kết quả:** gán mức cao **90** · hàng đề xuất **17** · thiếu dạng **4** · ngoài bảng đích để trống **6**. Tệp: `lo/b3/k8-b066/` (`ket_qua.json`, `tram-a/`, `tram-b/`, `bo-qua-ngoai-chu-de.json`).
- **Gán không tự duyệt câu nào:** cả 117 câu thuộc lô mẫu chờ duyệt (`kho_lo_mau`); duyệt lô mẫu sau cũng không tự duyệt bù.
- **Ghi (khi Thùy nói "Ghi")**, tạo `ghi.lock` trước vì hai script này không tự khoá:
  `node scripts/bdm-b3-ghi-de-xuat.mjs <repo> kho-rules/dai/lo/b3/k8-b066 8 --ghi`
  `node scripts/bdm-b3-nap-de-xuat.mjs kho-rules/dai/lo/b3/k8-b066/ket_qua.json --mau kho-rules/dai/lo/b3/k8-b066/bo-qua-ngoai-chu-de.json --ghi`

**Cần Thùy xem**
- **Ranh giới `NDB03856` / `NDB03857`:** phương trình ẩn ở hai vế, không ngoặc (`T1080000002933`, `…2938`) — hai trạm chọn khác nhau, đang đề xuất `NDB03856`.
- **Thiếu dạng:** nhận biết / chọn phương pháp thu thập dữ liệu (`…2922`, `…2923`) · lập phương trình bài điểm thưởng – phạt (`…3011`) · xác suất chọn ba đối tượng, đếm tam giác từ đỉnh đa giác (`…2931`).
- **Để trống vì ngoài bảng đích:** hằng đẳng thức (`…3017`, `…2999`, `…2951`, `…2944`) · phân tích đa thức thành nhân tử (`…2982`) · hình học (`…2960`).
- **Nội dung câu:** `…2905`, `…2932` hỏi "xác suất của biến cố" nhưng đáp án là xác suất thực nghiệm · `…2973` và `…2986` trùng đề · `…2922` phương án "Quan sát trực tiếp" có thể bị tranh cãi. (Không giải lại toàn bộ 117 câu; câu có hình chưa đối chiếu hình.)

**Kết quả ghi 12/12 (Thùy "Ghi"; script chỉ chèn câu CHƯA có dòng gán, không đè):** gán `ai` **44** · hàng đề xuất **7** · thiếu dạng **4**. Không ghi thêm vì **một lượt khác đã ghi 52 câu trong 117 vào lúc 15:02 ngày 07/12** (phân dạng đề K6–9, DEVLOG 07/12): 52 gán + 14 đề xuất + 2 thiếu dạng. Sau ghi: 96 câu có gán · 15 chỉ ở hàng đề xuất · 5 chỉ ở thiếu dạng · 1 trống. Đọc lại khớp; không câu nào được duyệt (lô mẫu chờ).
- **12 câu đã gán từ 07/12 mà dạng KHÁC đề nghị của em** (không đè; Thùy quyết bên nào đúng). Tám câu biểu thức phân thức nhiều ý (`…2937`, `…2976`, `…2984`, `…2997` em `NDB03850` · `…2956`, `…2961`, `…2990` em `NDB03849` · `…2939` em `NDB03851`) ở DB đều là `NDB03848` Rút gọn — theo luật "dạng sau thắng" phải là dạng đứng sau. Ba câu đọc biểu đồ + lập bảng (`…2934`, `…2950`, `…2972`) ở DB là `NDB03836`, em để `NDB03835` mức vừa. `…2982` ở DB là `NDB00979` (nhân tử chung, học kì I) — **đúng hơn** phần để trống của em vì bảng đích lần này không có dạng học kì I.
- **6 câu vừa được gán còn dòng đề xuất cũ (07/12)** nằm cả hai chỗ: `…2932`, `…2936` (đề xuất cũ `NDB00469`), `…2964`, `…2971`, `…2980`, `…2992`. Chưa xoá (luật xoá chờ Thùy gật).

