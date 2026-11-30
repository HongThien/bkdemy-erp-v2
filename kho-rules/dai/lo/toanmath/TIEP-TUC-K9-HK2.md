# TIẾP TỤC — K9 HỌC KÌ II (toanmath) · cập nhật 30/11/2026 15:30 (máy công ty; bản trước viết ở máy nhà)

Thay `TIEP-TUC-K9-GKII.md` (cũ, tạm dừng 21/11). Luật: `spec-giai-bai.md` Khối 9 › "Giữa kì II" (có khối "Quy ước rút thêm 27–30/11" + "Việc chờ Thùy").

## Đã xong (đã trên DB / trong git)
- **Bản đồ HK2 K9 trên DB: 43 dạng** (chủ đề `NCD00161–00164`, thêm 3 chuyên đề · 11 nhóm; đổi tên chuyên đề NCH00313, nhóm NNB01075, chủ đề NCD00164). Đề xuất + HTML sửa được: `kho-rules/dai/ban-do-moi-k9-hk2-de-xuat.md|.html`. Script dựng: `scripts/kho/bdm-k9-hk2-dung.mjs` (ids ở `batch/k9-hk2-ban-do-ids.json`), rút gọn 30/11 theo Thùy: `scripts/kho/bdm-k9-hk2-rut-gon.mjs`. Thùy tự chỉnh tiếp trên màn Bản đồ mới.
- **Bài Hình chờ `HH00190`** ("Hình học học kì II — chờ vào kho hình", chủ đề NCD00272): mọi câu Hình HK2 K9 ngoài HH00105–110/HH00095 gán vào đây, ghi đề phải đặt `DANG_HINH_K9=HH00190`.
- **32 đề giữa kì II (B056 16 đề + B057 16 đề; năm 2025–26 = 20 đề, 2024–25 = 12 đề) soạn + Opus kiểm mù ĐẠT** (`<MA>.soan.md`, `.soan.goc.md`, `.kiem.md`, `.soat.md` trong `batch/B056|B057/`). **ĐÃ GHI DB 30/11: 30 đề** (`ghi-batch.sh <B> 9 --ghi`). Hình đã đẩy kho (`anh-batch.mjs day`).
- **2 đề T902 (`B056-16`, `B057-16`) ĐÃ GHI 30/11 15:13 từ máy công ty** (Thùy "ghi đi") ⇒ **32/32 đề B056/B057 trên DB** (tai_lieu `5ed8654c-…`, `7521e653-…`; mỗi đề 7 câu mới = 5 Đại + 2 Hình vào `HH00190`). Ở máy công ty `goc.pdf` của 4 đề Ngọc Lâm đã tách sẵn theo mã đề từ 21/11 (sha256 riêng) nên không phải tách nữa. 30 đề kia thực tế ghi **27/11** (DB `created_at`), không phải 30/11.
- Đề khảo sát vào 10 (`Downloads\Thi thử vào 10`, 65 đề trong B111–B114): đã dựng `batch/B111–B114/ds-de.json` (`ds-de-k9.mjs`) + `_dau-brief.md` + `brief-soan.md|soat.md` (`dau-brief-k9-thithu.mjs`); **chưa chuẩn bị ảnh trang đủ, chưa soạn**. B111-01 là bộ minh hoạ Đống Đa 131 trang nhiều đề — cần tách riêng. Mục "Thi vào lớp 10" chưa có luật ⇒ lô đầu là lô mẫu (luôn làn duyệt).

## Việc kế tiếp (theo thứ tự)
1. **Phân dạng** các câu mới của 38 đề GKII (B055–B057) vào bản đồ HK2: luồng B3 `scripts/bdm-b3-*.mjs` (không nằm trong `scripts/kho/`; `spec-ban-do-toan.md` §3.4); chạy ngoài 17–22 h; xin phép Thùy trước. Ghi `dang=` của tệp soạn KHÔNG vào DB (§C10 mục 11) — bảng "nhãn câu → dạng" ở cuối từng `.soan.md` chỉ là gợi ý.
   **CHƯA CHẠY ĐƯỢC (đo 30/11 15:20, chỉ đọc DB):** 221 câu Đại chưa ai xét dạng (B055: 35 · B056/B057: 186), 0 câu đã duyệt; câu Hình (56 câu của B056/B057) nằm ở `HH00190`, không qua B3. Ba thứ chặn:
   - **Cổng cứng của `bdm-b3-xuat-lo.mjs` (Thùy 02/11):** dạng thiếu mô tả / lý thuyết / ví dụ ⇒ không xuất lô. K9 nhánh Toán thiếu **66/141 dạng**: 31 dạng HK2 (chủ đề 4: 22 · chủ đề 5: 6 · chủ đề 6: 3 — có mô tả, chưa lý thuyết + ví dụ) và 35 dạng cũ (NCD00192 "Các dạng bài toán nâng cao" 20 · NCD00165 "Mô hình thực tế nâng cao" 13, trong đó NDB00512–514 chưa có cả mô tả · NDB01338 · NDB01635). `--chap-nhan-thieu` chỉ để thử (cấm mức cao vào dạng thiếu ⇒ không câu nào tự duyệt). ⇒ Việc phải làm TRƯỚC: điền lý thuyết + ví dụ (dây chuyền 14/10 ở `kho-rules/dai/lo/k9/ban-do/`: Sonnet soạn → Opus soát → `kiem.mjs` → `ghi.mjs` chỉ ô trống) — cần Thùy cho phép ghi DB.
   - **Chủ đề 7 `NCD00164` (hình trụ – nón – cầu, 12 dạng) có `nhanh='hgt'`**, còn brief bảo trạm soạn đặt câu trụ – nón – cầu `kho=dai`. Bảng đích của B3 Đại chỉ lấy chủ đề `nhanh='toan'` ⇒ các câu này không khớp được vào NDB03710–03721. Thùy quyết: đổi nhánh chủ đề 7 sang `toan`, hay chuyển câu sang kho `hgt`.
   - `kho-rules/dai/lo/b3/brief.md` (brief agent phân dạng, spec §3.4 trỏ tới) KHÔNG có ở máy công ty / trong git — tìm lại ở máy nhà hoặc dựng lại trước khi chạy.
   - Chưa có lượt sửa nào của NGƯỜI trên các nút HK2 trong `dai_bdm_log` từ 27/11 (chỉ 2 lượt script).
2. ~~Tách + ghi 2 đề T902~~ — xong 30/11.
3. **Cuối kì II (31 đề, B003/B004 + …):** `ds-de.json` chưa có ⇒ dựng bằng `ds-de-k9.mjs` (sửa `BK_GOC`, nguồn `Downloads\Đề thi\CKII`), rồi chuẩn bị → soạn → kiểm → ghi như GKII. Thùy chỉ chọn GKII + CKII cho khối 9 (không làm GKI/CKI).
4. Đề khảo sát vào 10 (65 đề) khi Thùy gật: `chuan-bi-batch.mjs` đang dở (chậm do B111-01), soạn lô mẫu trước.
5. Gom luật + đề xuất bổ sung bản đồ (danh sách ở spec, khối "Việc chờ Thùy").

## Chạy ở máy công ty khác máy nhà thế nào
- Máy nhà: user `Admin`, thư mục làm việc `C:/Users/Admin/bk-kho-lam-viec` (goc.pdf, ảnh trang, hình, script tạm của trạm — **KHÔNG trong git**). Máy công ty: `C:/Users/WBPC/bk-kho-lam-viec`, PDF gốc ở `E:/BK ACADEMY/Tài liệu tham khảo` (hoặc `BK_GOC`). Biến: `BK_LV`, `BK_GOC`, `BK_REPO` (cho `dau-brief-k9-*.mjs`), `BK_ONLY=<mã1,mã2>` (cho `chuan-bi-batch.mjs`).
- Dựng lại thư mục làm việc: `node kho-rules/dai/lo/toanmath/chuan-bi-batch.mjs <B>` (cần PDF gốc), hình: `anh-batch.mjs keo <B>` (kéo từ kho `kho-anh`). Dựng lại bản đồ cho brief: `node --env-file=.env scripts/kho/bdm-ly-thuyet.mjs 9 > <BK_LV>/de-thi/toanmath/_ban-do-k9/ban-do-k9-chi-tiet.txt` + mục lục (xem lịch sử phiên 27/11).
- Tệp giao việc (`_giao-soan-k9-gkii.md`, `_giao-kiem-k9-gkii.md`) ghi đường dẫn máy công ty; máy nhà dùng bản sed sang `Admin` (đặt ngoài git). Mã luật hiện hành `17bee1029d76` (`node scripts/kho/cat-luat.mjs 9 --ma`).
- **Kiểm ở máy công ty 30/11:** PDF đủ ở ổ E (`K9/Đề thi/CKII` 31 · `K9/Thi thử vào 10` 65); `Downloads` máy này KHÔNG có `Đề thi` / `Thi thử vào 10` ⇒ `ds-de-k9.mjs` chạy với `BK_GOC="E:/BK ACADEMY/Tài liệu tham khảo"` + `BK_DL="E:/BK ACADEMY/Tài liệu tham khảo/K9/Đề thi"`. Thư mục làm việc chưa có B003, B004, B111–B114. `_ban-do-k9` (mục lục + chi tiết cho brief) dựng 21/11, TRƯỚC khi có 43 dạng HK2 ⇒ dựng lại trước khi soạn lô mới.
- **Mã luật K9 hiện hành = `056150e90868`** (đo 30/11 sau khi commit `b132747d` thêm "Quy ước rút thêm" vào mục Khối 9) — 32 tệp soạn GKII và brief B056/B057/B111–B114 còn ghi `17bee1029d76` ⇒ cắt lại brief (`ghep-brief.mjs`) trước khi giao trạm lô mới.
- **Dấu `da-ghi.txt` không theo sang máy khác** ⇒ `ghi-batch.sh <B> 9 --ghi` ở máy chưa có dấu sẽ thử ghi lại mọi đề, chỉ còn `ghi.mjs` chặn theo sha256 `goc.pdf`; `goc.pdf` hai máy khác nhau (đề tách theo trang) là ghi TRÙNG đề. 30/11 đã đặt đủ dấu 32/32 cho B056/B057 ở máy công ty (ghép theo sha256; T901 ghép theo tên file gốc). Lô khác: so sha256 với `tai_lieu.cau_hinh->'deThi'->>'sha256'` trước khi `--ghi`, hoặc gọi `ghi.mjs` cho đúng đề cần ghi.
- **Hai phiên khác cùng checkout:** K7 và K8 (`k7-hk2-ban-do-de`, `k8-hk2-ban-do-de`) làm tương tự cho khối 7 / 8 — khoá ghi `C:/Users/Admin/bk-kho-lam-viec/ghi.lock` (tạo bằng cờ `wx`) để không có hai lượt `ghi.mjs --ghi` song song (cấp mã câu va nhau).

## Bài học (còn hiệu lực)
- **Lời giao cho trạm không được chép luật khối khác:** 27/11 mình chép "dấu nhân là dấu chấm" từ K7 sang lời giao K9 (K9 dùng `\cdot`); các trạm kiểm nhận ra nhờ đối chiếu spec dòng 336 + cổng. Luật chỉ ở spec/brief.
- `chuan-bi-batch.mjs`, `ds-de-*.mjs`: poppler msys không mở được đường dẫn có chữ có dấu ("Thi thử vào 10", "Đề thi") ⇒ chép sang đường dẫn ASCII trước `pdfinfo` / `pdftotext` (`ds-de-k9.mjs` đã làm).
- Heredoc bash qua công cụ làm mất dấu `\` trong file JS (đã dính 3 lần) ⇒ dùng công cụ Write/Edit cho mọi file có `\`.
- Hai mã đề trong cùng một PDF: `ds-de.json` ghi "đã tách riêng theo mã đề" nhưng `goc.pdf` vẫn nguyên file ⇒ ghi kho bị chặn theo sha256 (xem trên).
