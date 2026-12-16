# Tách bài nhiều ý cho kho Đại số (khuôn dạng – câu) — THIẾT KẾ + MẪU K9 "Rút gọn biểu thức chứa căn"

> Trạng thái: **BẢN ĐỀ XUẤT, chờ Thùy duyệt** (16/12/2026). Chưa có migration, chưa ghi DB, chưa chạy gì hàng loạt. Mọi số liệu dưới đây đọc DB trong `begin read only … rollback`.
> Lệnh: Thùy "Đồng ý, làm mẫu K9". Phạm vi bước này: thiết kế + 14 bài mẫu, dừng chờ duyệt.
> Tệp cùng thư mục: `mau.html` (trang duyệt) · `tach.json` (bản tách tay 14 bài) · `mau-goc.json` (bản chụp DB của 14 câu) · `y-tach.json` (dữ liệu sẽ ghi nếu duyệt) · `dung-mau.mjs` (dựng lại trang từ hai tệp đầu, không đụng DB).

## ⭐ CHỐT 16/12 (Thùy: "Làm theo khuôn Hình") — mục này THẮNG mọi chỗ trái ở §2–§5 bên dưới (bản đề xuất ban đầu, giữ làm lịch sử)

1. **Khuôn Hình:** ý = câu thường của `dai_cau_hoi` mang `bai_y` · `nhan_y` · `cau_hoi_y` (đủ cả ba hoặc trống cả ba) · `da_biet` · `gia_thiet_them` (DB tự tách từ `cau_hoi_y`, cùng hàm `_hh_tach_gia_thiet`) — đúng tên cột của `hinh_hoc_cau_hoi`. **Không có `can_y`, không lưu quan hệ rẽ nhánh:** ý sau mang giả thiết + kết quả của **MỌI ý trước theo nhãn**. Chọn lẻ ý ⇒ đề vẫn mang giả thiết + "Biết …" của các ý trước.
2. **Khác Hình duy nhất:** cột `ket_qua` của ý (vd `$B=\dfrac{3}{\sqrt x+2}$`); đề ý sau in `Biết <ket_qua>.` Ý không có kết quả cho ý sau dùng ⇒ `ket_qua` NULL (không áp dụng). 14 bài mẫu: chỉ điền `ket_qua` cho ý mà bản tách tay thấy có ý sau dùng (rút gọn, $Q$ / $P$ thu gọn) — ý "tìm $x$" cuối không in "Biết $x=…$".
3. **Bài** = bảng chung khuôn dạng – câu `kho_bai_y` (cột `kho`, hiện CHECK chỉ `'dai'`; mã `KBY…` cấp ở INSERT). Lời dẫn giữ nguyên, không cắt. Mỗi ý gán dạng RIÊNG (không ép dạng theo bài như Hình). Duyệt: cả bài một thẻ, chọn dạng từng ý.
4. **Mã câu của ý:** theo luật cấp mã của luồng nhập kho (`scripts/_kho_insert.mjs`): `<mã dạng chờ của câu gốc> + số chạy` (vd `T1090000003396`), cùng khoá advisory — không dùng mặc định `DC…`.
5. **Câu cả bài cũ:** không xoá, không đổi mã, không gỡ gán dạng. **Rút khỏi kho: CHƯA LÀM — DỪNG theo lệnh.** Đọc thật 16/12: Hình rút câu gốc DUY NHẤT qua cột generated `kho_chuan = (NOT rut_khoi_kho) AND (…)` — không hàm DB nào, không tệp `src` nào đọc `rut_khoi_kho`. `dai_cau_hoi.kho_chuan` là generated `_kho_cau_chuan(da_duyet, kiem_may, created_at, giai_method)` ⇒ làm như Hình = đổi biểu thức generated = **viết lại bảng 153 MB** ⇒ chờ Thùy chọn (xem "Còn chờ" cuối mục). Trong lúc chờ: ý mới đều CHỜ DUYỆT nên `kho_chuan = false` (đo trong chạy thử: 0/45) ⇒ kho chưa hiện trùng bài + ý; trùng chỉ xảy ra khi một ý được duyệt mà câu gốc chưa rút.
6. **Phạm vi:** ĐÚNG 14 bài mẫu, 45 ý (bỏ T1090000003354 ý e và T1090000003356 ý e — đề lỗi, Thùy chưa trả lời câu 6). Ý ghi `da_duyet=false`, dạng chỉ ĐỀ XUẤT ở `dai_bdm_de_xuat` (chắc ⇒ `cao`; 2 ý phân vân ⇒ `vua` + `dang_bai_id_2`), không gán, không tự duyệt.
7. **Tệp:** `supabase/migrations/202612161521_kho_bai_y_dai_tach_y.sql` (bảng + 6 cột nullable không default + FK/CHECK NOT VALID + trigger ghép / lan) · `202612161524_kho_bai_y_dai_validate_index.sql` (sau `create index concurrently`) · `ghi-mau.mjs` (ghi 14 bài, mặc định rollback).
8. **Đã thử (16/12, giao dịch rollback):** migration + ghi 14 bài chạy trọn: 14 bài · 45 ý · 45 đề xuất · `kho_chuan` 0/45; đề ghép đúng (vd T1090000003354 ý d = lời dẫn + "Biết $B=…$." + "Đặt $Q=\frac AB$." + "Biết $Q=…$." + câu hỏi). K28 — lệnh ghi `dai_cau_hoi` (cập nhật 1 cột): trigger ghép thêm ~0,15 ms / 1 dòng, ~0,5 ms / 50 dòng (dòng không phải ý thoát ngay).

**Còn chờ:** (a) áp migration + ghi DB — auto mode chặn lệnh áp, chờ Thùy cho phép · (b) cách rút câu cả bài khỏi kho (viết lại bảng ngoài giờ để đổi `kho_chuan`, hay điều kiện chung ở các cổng chọn câu) · (c) câu 5 (2 ý phân vân) · (d) câu 6 (2 đề lỗi) · (e) builder / màn duyệt chưa biết đọc `bai_y` của kho Đại (bước B3).

## 0. Yêu cầu và đích

Thùy: bài nhiều ý phải tách — ý **độc lập** thành bài riêng, ý **liên quan** thành **chuỗi**, giống kho Hình. Ví dụ bài rút gọn Toán 9 có ~3 ý là ~3 dạng: dạng 1 chỉ có ý a, dạng 2 có chuỗi a-b, dạng 3 có chuỗi a-b-c; người dùng tự chọn ý nào; **mỗi ý là một lần đánh giá**.

Đứng trên vai (R7): đây là bài toán **testlet** (Wainer & Kiely 1987 — nhóm câu chung một lời dẫn) cộng **phụ thuộc cục bộ giữa các câu** (*local item dependence*, IRT): ý sau dùng kết quả ý trước thì đúng/sai của hai ý không độc lập. Quan hệ "ý này cần kết quả ý kia" là một **đồ thị tiền đề** (prerequisite DAG) — không phải lúc nào cũng là một đường thẳng a → b → c.

## 1. Điều mẫu cho thấy (đọc DB 16/12)

- Tập nguồn: **113 câu tự luận K9** đang sống trong kho Đại có "biểu thức … Rút gọn … a)" và $\sqrt x$ (bộ lọc của brief đo 131 — tôi dùng bộ lọc chặt hơn, xem `dung-mau.mjs`/`mau-goc.json`). 113/113 có lời giải, 113/113 nằm trong ít nhất một tài liệu, 21 đã gán dạng, 6 nằm trong đề ⭐ Standard, 8 có ô chấm buổi, 3 đã lên bài trên app. Số ý: 80 bài 3 ý · 11 bài 2 ý · 22 bài 4–6 ý.
- **78/113 bài có HAI biểu thức $A$, $B$** ("Cho hai biểu thức…"); chỉ **30/113 bài có ý a là "Rút gọn"**.
- 14 bài mẫu ⇒ **47 ý: 26 ý độc lập, 21 ý chuỗi.** Dạng đề xuất: 44 chắc một dạng · 2 phân vân hai dạng · 1 để trống (đề sai).
- **Hệ quả cho mô hình của Thùy:** "dạng 1 = a · dạng 2 = a-b · dạng 3 = a-b-c" chỉ đúng với bài MỘT biểu thức $P$ (a = rút gọn). Ở bài hai biểu thức (đa số): ý a (tính $A$ tại $x$) **độc lập** với ý b (rút gọn $B$); chuỗi thật là **b → c**. Chuỗi cũng có thể là cây: T1090000001641 có a → b và a → c (b, c không cần nhau); T1090000003356 có a, b độc lập (cùng nói về $A$ cho sẵn), c → d, c → e. ⇒ **Quan hệ phải ghi theo TỪNG Ý ("ý này dùng kết quả ý nào"), không suy ra từ thứ tự a, b, c.**
- Đề gốc có lỗi lộ ra khi tách: T1090000003354 ý e (P không có GTLN), T1090000003356 ý e (chữ $P$ chưa định nghĩa). Câu cả bài thì lỗi chìm trong cả bài; tách ý thì ý lỗi đứng riêng, để trống dạng, chờ sửa đề.

## 2. Mô hình dữ liệu đề xuất

### 2.1 Nguyên tắc
1. **Ý = một câu thường của kho** (`dai_cau_hoi`, sau này `hgt_cau_hoi`…): mã câu riêng, gán dạng ở `dai_bdm_gan_cau` như mọi câu, vào kho / builder / ô chấm / bài app bằng `ma_cau` như mọi câu. ⇒ đo lường, bổ trợ, tự luyện, Kho Test… **không phải sửa gì** để "mỗi ý là một lần đánh giá" (`spec-mastery.md` §3: đo đi theo `ma_cau`, dạng hiện tại của câu).
2. **Bài và quan hệ giữa các ý nằm ở HAI bảng chung của khuôn dạng – câu, có cột `kho`** (luật 13/11: cấm bảng `dai_<tên>` mới, cấm chép hàm theo nhánh). Bảng câu nhánh (`dai_cau_hoi` 95.802 dòng, 153 MB, ~141 chỗ đọc trong code) **không thêm cột ý** — khác Hình (Hình thêm `bai_y`/`nhan_y`/`cau_hoi_y`/`da_biet` vào `hinh_hoc_cau_hoi`): làm thế ở khuôn dạng – câu là phải thêm cùng bộ cột vào `dai_cau_hoi` + `hgt_cau_hoi` + KHTN/Lý/Hoá, đúng kiểu chép theo nhánh mà luật 13/11 cấm.
3. **Câu cả bài cũ giữ nguyên tuyệt đối** (mã, nội dung, gán dạng, chỗ trong tài liệu, ô chấm, bài app), chỉ **rút khỏi kho** (§2.6).

### 2.2 Bảng `kho_bai_y` — BÀI (lời dẫn chung)
| cột | kiểu | ghi chú |
|---|---|---|
| `ma_bai_y` | text PK | **mã gốc**, default `'KBY' || lpad(nextval('kho_bai_y_seq'),6,'0')` — cấp ở INSERT, không cấp lại, không trigger nào ghi đè. **Không mã hoá kho / khối / dạng** (câu Đại ↔ HGT chuyển kho được — đường ⇄ đang chạy) |
| `kho` | text not null | CHECK theo danh sách kho khuôn dạng – câu (`dai` · `hgt` · …) |
| `mon` | text not null | §1.6 — dữ liệu học tập mang nhãn môn |
| `loi_dan` | text not null | phần đề trước ý a (các biểu thức, điều kiện) |
| `anh_de` | text null | hình chung (đa số bài Đại không có) |
| `loi_giai_chung` | text null | đoạn lời giải đứng trước a) (điều kiện, "Lưu ý: đề không nêu điều kiện…") — ghép vào đầu lời giải mọi ý |
| `ma_cau_goc` | text null | câu cả bài cũ (tham chiếu text, unique khi `xoa_at is null`); NULL = bài soạn mới không có câu gốc (NULL = không áp dụng, §1.5) |
| `xoa_at` · `created_by` · `created_at` · `updated_at` | | kho rác trong bảng (không xoá cứng — ý trỏ bằng khoá) |

### 2.3 Bảng `kho_y` — Ý thuộc bài
| cột | kiểu | ghi chú |
|---|---|---|
| `ma_cau` | text PK | câu của ý (mã gốc của câu, do bảng câu cấp ở INSERT — `DC…`); một câu thuộc tối đa một bài |
| `kho` | text not null | bảng câu nào (dispatch qua MỘT hàm registry kho → bảng, không rải `if`) |
| `ma_bai_y` | text FK → `kho_bai_y` | |
| `nhan_y` | text | nhãn GỐC trên đề (a, b, c…) — chỉ để đối chiếu nguồn; **nhãn in ra luôn đánh lại lúc hiển thị** theo các ý được chọn |
| `thu_tu` | int | thứ tự trong bài |
| `cau_hoi_y` | text | câu hỏi của ý (không gồm giả thiết) |
| `gia_thiet_them` | text null | giả thiết / định nghĩa xuất hiện lần đầu ở ý ("Đặt $Q=\frac AB$.", "Cho $P=A\cdot B$.") — ý sau mang theo khi chọn lẻ |
| `ket_qua` | text null | kết quả của ý dùng cho ý sau ("$B=\frac{3}{\sqrt x+2}$", "$Q=\frac{\sqrt x+4}{\sqrt x+5}$") — in thành "Biết …" khi ý sau được chọn mà ý này không |
| `can_y` | text[] | **mã câu** của các ý mà ý này dùng kết quả (rỗng = độc lập). Danh tính bám khoá, KHÔNG bám nhãn / vị trí (CLAUDE §2) |
| `created_at` · `updated_at` | | |

Ràng buộc: `can_y` chỉ trỏ ý cùng bài, không vòng (trigger kiểm). Ý độc lập vẫn ở trong bài (giữ nguồn, builder vẫn in được nguyên bài), nhưng ở kho nó là một câu đứng một mình, không kéo theo gì.

### 2.4 Đề của ý — ghép tự động (giống Hình 28/11, thêm "kết quả cho sẵn")
`noi_dung` của câu-ý = **lời dẫn** + `gia_thiet_them` của các ý tiền đề (bao đóng `can_y`) + **"Biết <ket_qua các ý tiền đề>."** + `gia_thiet_them` của chính ý + `cau_hoi_y`.
- Trigger trên `kho_y` / `kho_bai_y` ghi lại `noi_dung` câu ở bảng nhánh; trigger trên bảng nhánh từ chối sửa thẳng `noi_dung` của câu-ý (sửa ở bài / ý — cùng luật Hình). Một hàm, nhận `kho`, gắn vào từng bảng nhánh.
- Vì sao Đại phải có "kết quả cho sẵn" mà Hình không: ở Hình kết quả nằm sẵn trong câu hỏi ("Chứng minh tứ giác nội tiếp" — ý sau dùng luôn mệnh đề đó). Ở Đại kết quả KHÔNG nằm trong đề ("Rút gọn $B$" — chưa biết $B$ bằng gì), ý c đứng lẻ mà không cho kết quả thì em phải tự rút gọn lại ⇒ lần đo của ý c lẫn kỹ năng rút gọn, sai mục đích "mỗi ý một lần đánh giá".
- Nhờ `noi_dung` tự đủ nghĩa, mọi nơi đang đọc câu (app HS, tự luyện, bổ trợ, Kho Test, in lẻ) đưa ý ra một mình vẫn đúng mà không phải sửa.

### 2.5 Builder / ET / BTVN (`spec-builder.md`)
- Thẻ trong kho dạng X = ý thuộc X **kèm chuỗi tiền đề của nó** (mờ, có ô tick). Đúng hình dung của Thùy: kho dạng Câu C thấy chuỗi b-c, kho dạng rút gọn thấy ý b đứng riêng, kho dạng tính giá trị thấy ý a đứng riêng.
- Tick ý c ⇒ hệ **tự tick sẵn** các ý tiền đề (b). Người soạn bỏ tick b ⇒ đề in "Biết $B=…$" thay cho câu hỏi b. Mỗi ý được tick = một ô chấm = một lần đo ở dạng của ý.
- Các ý cùng bài chọn vào cùng một tài liệu = **một khối** (lời dẫn in một lần, ý in "a) b) c)" đánh lại theo các ý được chọn) — cùng khuôn "khúc nhiều ý" của Hình–Học (§2 builder: đơn vị đổi chỗ = một khối; phiếu ET in "a)" + dải "Câu 1 – 3").
- 3 mã đề (luật cụm, `made.ts`): chưa đề xuất — để bước builder.

### 2.6 Câu cả bài cũ (1.901 câu nhiều ý của kho Đại đang nằm trong tài liệu · 208 có ô chấm · 167 đã lên app — số của phiên khảo sát 16/12)
- **Không xoá, không đổi mã, không sửa nội dung, KHÔNG gỡ dòng gán dạng.** Gỡ gán dạng = lịch sử đo của câu đó rơi khỏi mastery (`spec-mastery.md` §3: lần đo lấy dạng HIỆN TẠI của câu). Điểm cũ vẫn tính vào dạng đang gán của câu cả bài (theo sổ phân dạng C#1: dạng của ý Câu C cuối).
- **Rút khỏi kho** bằng cờ `rut_khoi_kho` (cùng tên cột Hình) trên bảng câu, do trigger của `kho_bai_y.ma_cau_goc` bật — đi vào `kho_chuan` (generated) để mọi chỗ đang lọc theo `kho_chuan` tự loại câu gốc. Đo 16/12: 26 hàm DB và 8 tệp `src` đọc `kho_chuan`; cổng chọn câu bổ trợ `_kho_dk_mcq_sql` có ở 9 hàm. **Phải rà hết các chỗ chọn câu không đi qua `kho_chuan` trước khi áp** (bài học Hình 23/11: bật nhầm câu gốc ⇒ kho hiện trùng cả bài lẫn ý).
  - Đây là thay đổi cấu trúc DUY NHẤT trên bảng câu nhánh (1 cột boolean + đổi biểu thức generated). Đổi biểu thức generated column = viết lại bảng 153 MB ⇒ migration riêng, ngoài giờ học, đo khoá (K26), thử qua REST (CLAUDE §1.6). Phương án thay thế nếu không muốn đụng bảng: một hàm điều kiện chung `fn_kho_dk_khong_cau_goc_sql()` gắn vào từng cổng chọn câu (như `_kho_dk_mcq_sql`) — không viết lại bảng nhưng phải sửa nhiều hàm. Tôi nghiêng phương án cột (một chỗ, không sót).

### 2.7 Phân dạng, giải, duyệt
- Mỗi ý đề xuất dạng riêng theo sổ `kho-rules/dai/so-phan-dang/k9/NCD00160.md` (chắc 1 dạng · phân vân 2 dạng · để trống — `spec-giai-bai.md` §C6). Luật C#1 của sổ ("bài rút gọn nhiều ý giữ MỘT câu ⇒ dạng ý Câu C cuối") chỉ còn áp cho câu cả bài cũ.
- Lời giải ý = đoạn Phần 2 của ý trong lời giải câu gốc (cắt theo dòng "a)", "b)"…) + lời giải chung đứng trước. Không giải lại. Ý chuỗi dùng kết quả ý trước như lời giải gốc ("theo ý b").
- Vào kho theo luồng §C6: máy ghi ý **chờ duyệt** (`da_duyet=false`) + đề xuất dạng; trưởng khối đúng khối duyệt. Đơn vị duyệt đề xuất: **cả bài trên một thẻ, chọn dạng từng ý** (Hình duyệt cả bài vì cả bài một bài học; Đại mỗi ý một dạng nên phải chọn từng ý).
- **Luật đang chạy phải sửa nếu Thùy chốt:** `spec-giai-bai.md` §A7 ("KHO Đại chỉ tách Tính / Tìm $x$") và mục K9 (dòng "ý sau dùng ý trước … ⇒ một câu"). Sửa Phần A = đổi mã `luat:` ⇒ gom sửa một lượt khi chốt, không sửa lắt nhắt.

### 2.8 Đo lường — lưu ý phụ thuộc cục bộ
- Mỗi ý một ô chấm ⇒ một lần đo ở dạng của ý. Cùng một ET có a, b, c ở 3 dạng ⇒ 3 lần ở cấp dạng; nếu hai ý cùng nhóm thì cấp nhóm gộp thành 1 lần (`spec-mastery.md` §4.2) — đúng luật hiện tại, không đổi công thức.
- Chọn cả chuỗi b-c: em sai b thì c thường sai theo ⇒ một lỗi bị đếm ở hai dạng. Đề xuất KHÔNG chỉnh công thức; giảm bằng mặc định builder: muốn đo riêng ý c thì bỏ tick b (đề cho sẵn kết quả b).

## 3. Phiếu 10 câu (`spec-kien-truc.md` §9)
1. **Miền · bảng:** miền Kho (canonical knowledge). Sở hữu `kho_bai_y`, `kho_y`; câu-ý vẫn là dòng của bảng câu nhánh (miền kho đã sở hữu). Miền khác (builder, đo, bổ trợ) đọc câu như cũ, không đụng hai bảng mới trừ builder đọc qua hàm.
2. **Mã gốc:** bài = `ma_bai_y` (`KBY…`, default sequence ở INSERT); ý = `ma_cau` của câu (default bảng câu ở INSERT). Không trigger / RPC nào cấp lại; nhãn a/b/c và số thứ tự chỉ hiển thị; quan hệ chuỗi lưu bằng mã câu. Đường ghi đè cần dò khi viết migration: `pg_trigger` + `pg_proc.prosrc` trên hai bảng mới và bảng câu.
3. **Nhãn môn:** `kho_bai_y.mon` + `kho` ở cả hai bảng; câu-ý mang `kho` như mọi câu.
4. **Quyền:** RLS bật ngay trong migration tạo bảng; đọc `to authenticated using ((select la_thanh_vien()))` (K27); ghi CHỈ qua RPC `fn_kho_bai_y_*` (`security definer`, cổng trưởng khối đúng khối ở đầu thân — cùng cổng `fn_kho_duyet_cau*`) và script `claude_build`; không grant `anon` (mặc định đóng, mig 202611131750).
5. **Màn gọi lúc mở:** không màn mới. Kho dạng / builder đã có một lượt gọi danh sách câu — thêm vào hàm đó các cột `ma_bai_y`, `can_y` của câu-ý (một lượt, không gọi thêm); chuỗi tiền đề của MỘT ý lấy lúc bấm mở thẻ.
6. **Chi phí hàm đọc:** C1 (theo một dạng / một bài, ≤ 6 ý một bài). Đo bằng `explain (analyze, buffers)` khi có hàm, ngân sách < 50 ms.
7. **Tính sẵn:** không cần — số ý mỗi bài nhỏ; `noi_dung` ghép là bản chụp do trigger giữ (nguồn chân lý vẫn là `kho_bai_y` + `kho_y`, dựng lại được). Không đánh bẩn mastery: thêm câu-ý mới chưa có lần đo nào.
8. **Index:** `kho_y(ma_bai_y, thu_tu)` · `kho_y(kho)` · unique `kho_bai_y(ma_cau_goc) where xoa_at is null` · FK `kho_y.ma_bai_y` có index (K7). Bảng hẹp (vài cột chữ ngắn) — không cần đường đọc hẹp riêng (K24); bảng câu đã có.
9. **Polling / realtime:** không.
10. **Lớn theo gì · hạn giữ:** theo số bài nhiều ý. Trần ước lượng cả kho Đại + HGT: ~4.400 bài (3.869 + 496 câu có a) b) — khảo sát 16/12) × ~3 ý ≈ 13.000 dòng `kho_y`, và `dai_cau_hoi` thêm ~13.000 câu (+14 %). Dữ liệu kho, giữ vĩnh viễn (kho rác, không xoá cứng).

### Đối chiếu §12 "thiết kế sai đã trả giá"
- #14 partition: không gắn partition, không đổi cấu trúc bảng app đang đọc ngoài 1 cột `rut_khoi_kho` (thử qua REST trước khi coi là xong).
- #10 / K28 trigger trên bảng có người ghi: trigger ghép đề chạy khi ghi `kho_y` / `kho_bai_y` (chỉ máy + trưởng khối ghi), mỗi lượt cập nhật ≤ 6 câu; trigger chặn sửa `noi_dung` trên bảng câu nhánh chỉ là một điều kiện — **đo lệnh GHI `dai_cau_hoi` trước–sau (1 dòng, 50 dòng) khi viết migration**, ghi DEVLOG.
- #6 / K27 policy: viết `(select fn())` ngay trong migration tạo bảng.
- #1 / K2: không hàm nào quét cả kho để hiện chuỗi; chuỗi đọc theo một bài.
- HANDOFF ⛔ 09/11: không áp migration, không chạy máy cắt cho khối nào khi chưa có lệnh — bước này dừng ở mẫu.

## 4. Các bước sau khi Thùy duyệt (mỗi bước chờ lệnh riêng)
| Bước | Việc | Ghi DB? |
|---|---|---|
| B0 | Thùy xem `mau.html`, chốt các câu hỏi §5, sửa dạng / quan hệ chỗ sai | không |
| B1 | Migration: `kho_bai_y` + `kho_y` + trigger ghép / chặn sửa + RPC ghi + cột `rut_khoi_kho` (migration riêng, ngoài giờ) · đo ghi trước–sau · thử qua REST · `npm run check:kien-truc` | có (cấu trúc) |
| B2 | Ghi đúng 14 bài mẫu (47 câu-ý, chờ duyệt, đề xuất dạng) · Thùy / trưởng khối K9 mở kho duyệt thử | có (14 bài) |
| B3 | Builder: thẻ chuỗi + tick + khối nhiều ý + in "Biết …" | code |
| B4 | Mở rộng: 113 bài rút gọn K9 (hoặc tập Thùy chỉ định — chuẩn hoá kho trước, xử lý hàng loạt sau) | có |
| B5 | Sửa `spec-giai-bai.md` §A7 + mục K9 + sổ phân dạng C#1 (một lượt); ghi luật vào `spec-ban-do-toan.md` / `spec-kho-cau-hoi.md` | không |

## 5. Câu hỏi cần Thùy chốt
1. **Ý chuỗi chọn lẻ có CHO SẴN kết quả ý trước không?** Đề xuất: có ("Biết $B=\frac{3}{\sqrt x+2}$."), và builder mặc định tự tick kèm ý tiền đề, người soạn bỏ tick thì mới in "Biết …". Không cho sẵn ⇒ ý lẻ bắt em tự rút gọn lại, lần đo của ý sau lẫn kỹ năng rút gọn.
2. **Ý độc lập có cắt lời dẫn cho gọn không?** Vd T1090000001018 ý a chỉ cần $A$, nhưng lời dẫn chung có cả $B$. Đề xuất: GIỮ nguyên lời dẫn (không viết lại đề = không có rủi ro chép sai), chỉ ý được chọn mới hiện câu hỏi.
3. **Đơn vị duyệt:** cả bài trên một thẻ, chọn dạng từng ý (đề xuất) — hay duyệt lẻ từng ý?
4. **Rút câu cả bài cũ khỏi kho bằng cột `rut_khoi_kho` đi vào `kho_chuan`** (một chỗ, phải viết lại bảng `dai_cau_hoi` một lần, ngoài giờ) — hay bằng điều kiện chung gắn vào từng cổng chọn câu (không đụng bảng, sửa nhiều hàm)?
5. **2 ý phân vân** (xem trang): T1090000001465 c — 00505 (theo luật x nguyên C#6) hay 00508 (đang gán); T1090000001641 a — tử $2x+1$ không phải phân tích: 00816 hay 00817 (hay cần dạng rút gọn thứ ba)?
6. **Hai đề lỗi** (T1090000003354 e — P không có GTLN; T1090000003356 e — $P$ chưa định nghĩa): sửa đề (thêm "Đặt $P=A\cdot B$", đổi GTLN → GTNN) rồi mới cho ý vào kho, hay để ý đó ngoài kho?
7. **Phạm vi bước kế (B1–B2):** chỉ 14 bài mẫu này, đúng không? Kho Hình giải tích (496 câu có a) b)) dùng cùng hai bảng, nhưng chưa làm khi chưa có lệnh.
