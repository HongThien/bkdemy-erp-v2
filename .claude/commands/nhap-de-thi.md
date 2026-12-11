---
description: Nhập 1 đề thi / đề cương TOÁN vào ERP — bóc câu, giải theo spec-giai-bai.md, ghi câu vào kho + lưu cấu trúc đề
argument-hint: <khối>
---

# /nhap-de-thi — Nhập đề thi vào ERP

`$ARGUMENTS` = khối.

**LUẬT: `spec-giai-bai.md` — đọc Phần A + mục khối $ARGUMENTS ở Phần B + Phần C TRƯỚC khi làm.** File này chỉ là THAO TÁC MÁY;
mọi luật phân dạng / giải / trình bày / kiểm / điều kiện vào kho nằm ở spec, không nằm ở đây. Lệch nhau ⇒ spec đúng.
**Đề thi / đề cương CHỈ GIẢI CHI TIẾT (spec §A5, Thùy 09/12)** — mỗi câu chỉ `**Phần 2. Trình bày**`; KHÔNG viết `**Phần 1. Hướng dẫn**`, KHÔNG viết `**Sơ đồ tư duy**` (hướng dẫn trưởng khối yêu cầu sau ở kho).
**Câu Hình K7 · K8 · K9: Phần 2 theo KHUÔN BƯỚC (spec §A6b, 07/12)** — `Bước N: <đích>` + `Vậy …`, mỗi ý một `**Hình giải:**` riêng.
Nhiều đề cùng loại (bộ đề toanmath…) ⇒ chạy theo batch, sổ `kho-rules/dai/lo/toanmath/TINH-TRANG.md` (spec §C8).

**⭐⭐ QUY TRÌNH 3 BƯỚC (Thùy 11/12, spec `spec-giai-bai.md` §C0) — THAY Bước 2 bên dưới khi nhập tài liệu mới:**
1. **Chỉ đưa ĐỀ BÀI vào kho — KHÔNG giải, không đáp án, không phân dạng.** Bóc (Bước 1 dưới) → trạm Sonnet gõ tệp soạn khuôn chỉ-đề theo `kho-rules/dai/lo/dot-1112-chi-de/brief-go-de.md` → đối chiếu ảnh → `dung-de-tu-soan.mjs <MA>.soan.md --lam-viec "<work>" --khoi <k> --chi-de` → `ghi.mjs` (Bước 3 dưới). Thư mục làm việc cần `de.boc.json` (`file`, `sha256` của tệp gốc / của đề con).
2. **Nhân sự gắn ⭐ Standard** cho đề muốn dùng (Kho đề thi).
3. **Claude chỉ giải đề ⭐, khi Thùy ra lệnh**: kiểm trùng → đề xuất dạng → giải chi tiết (không Hướng dẫn trừ khi có người yêu cầu; chia `Bước N:` chỉ cho câu Hình ý khó + Đại nâng cao — spec §A6c) → kiểm → cập nhật lời giải vào câu đã ghi (công cụ còn nợ: spec §C10 #24).
Bước 2 "Phân dạng + giải + kiểm" bên dưới chỉ còn là việc của bước 3.

**LUỒNG (Thùy 08/12, spec §C6):** đưa đề vào → giải → ghi DB ở trạng thái **CHỜ DUYỆT** + **ĐỀ XUẤT dạng** → người duyệt (trưởng khối đúng khối) bấm Duyệt trên màn đề thì câu mới vào kho.
Lệnh này DỪNG ở bước ghi chờ duyệt: **không gán dạng, không duyệt câu, không chạy** `bdm-b3-duyet-cao.mjs` / `bdm-de-xuat-duyet.mjs` / `duyet-de-ai.mjs` (chỉ khi Thùy ra lệnh riêng).

Kết quả: câu CHỜ DUYỆT trong bảng câu (`dai_cau_hoi` / `hgt_cau_hoi` / `hinh_hoc_cau_hoi`, `da_duyet = false`) **và** đề ở `tai_lieu(loai='de_thi')` + `tai_lieu_phan` + `tai_lieu_cau`
⇒ hiện ở Học thuật › Kho đề thi, nơi người duyệt đi từng câu (`spec-kho-cau-hoi.md` §18). Cấu trúc đề: `spec-kho-cau-hoi.md` §11 (màn Kho đề thi: `spec-builder.md` §8).

## Thư mục

Thả đề: `E:\BK ACADEMY\Tài liệu Claude nhập kho\DE_THI\L$ARGUMENTS\` (hoặc đường dẫn người giao). Làm việc: `<KHO_LAM_VIEC>/de-thi/<TEN_NGAN>/`
(mặc định `C:\Users\<user>\bk-kho-lam-viec\de-thi\…`). Chép `goc.docx` (nếu có) và `goc.pdf` (nếu có). Có Word ⇒ Word là nguồn chữ, PDF là bản đối chiếu.

## Bước 1 — Bóc (máy)

```bash
node scripts/kho/de-thi/boc-word.mjs "<work>/goc.docx" --ra "<work>" --khoi $ARGUMENTS
node scripts/kho/de-thi/boc-pdf.mjs "<file.pdf>" --ra "<work>" --khoi $ARGUMENTS      # chỉ có PDF (Gemini gõ, ~3–5 phút/đề)
```

Ra `<work>/de.json` + `img/` (+ `trang/`, `trang-dd/` với PDF) và danh sách cảnh báo. Đề PDF: Claude **phải mở từng ảnh trang** so từng câu với `de.json`
(chữ, công thức, đủ phương án / đủ ý, không sót thừa câu), xem từng hình trong `img/` (sai khung ⇒ sửa `box` trong `gemini-trang.json` rồi `--dung-lai`, không gọi lại Gemini),
xử lý hết dòng `⚠`. Mọi sửa ghi vào `<work>/quyet.mjs` (mỗi sửa một dòng lý do) để chạy lại được: bóc → `quyet`.
Giới hạn: PDF > 18 MB hoặc câu trả lời bị cắt ⇒ tách file.

## Bước 2 — Phân dạng + giải + kiểm (theo spec Phần C)

Dựng tệp soạn `<MA>.soan.md` theo khuôn spec (Sonnet soạn, Opus kiểm). Phân dạng = ĐỀ XUẤT (spec §A3): chắc một dạng `dang=… | chac=cao` · phân vân `chac=vua` + ứng viên thứ hai `| dang2=…` · không biết `dang=—`. Chạy cổng:

```bash
node scripts/kho/de-thi/dung-de-tu-soan.mjs <MA>.soan.md --lam-viec "<work>" --khoi $ARGUMENTS --chi-kiem
```

tới khi "✔ đạt cổng"; bỏ `--chi-kiem` để dựng `de.json`. Hình vẽ xong ⇒ đẩy lên kho ngay (`anh-batch.mjs day` với batch toanmath).

## Bước 3 — Chạy thử rồi ghi

```bash
node --env-file=.env scripts/kho/de-thi/ghi.mjs "<work>"          # transaction ROLLBACK + in bảng 1 dòng/câu
node --env-file=.env scripts/kho/de-thi/ghi.mjs "<work>" --ghi    # ghi thật
```

Kiểm bảng chạy thử: số câu theo khuôn, tổng điểm, câu trùng trỏ về câu cũ hợp lý. Ghi = 1 transaction: câu → kho · đề + phần + câu · `nhap_kho_log`
(sha256 ⇒ chạy lại báo "đã có") · ảnh → `kho-anh`, PDF gốc → `kho-tailieu`. **Không chạy hai lượt `--ghi` song song.**

## Bước 4 — Kiểm trên ERP rồi báo

Mở Kho đề thi, tìm tên đề: đủ câu, công thức render, hình hiện, bảng duyệt bên phải mỗi câu có đề xuất dạng. Báo: tên đề · số câu theo kho · số câu CHỜ DUYỆT (đề xuất một dạng / hai dạng / để trống · câu có cờ) · số câu Đúng/Sai có đề xuất chủ đề (cũng chờ duyệt — script không còn ghi thẳng kho Đúng/Sai) · `tai_lieu.id`.
Việc của lệnh xong ở đây — đưa câu vào kho là việc của người duyệt trên màn đề.

## Khuôn `de.json` (khi phải tự dựng)

```
{ file, sha256, ten, khoi, mon:"Toán", nguon, nam, thoi_gian_phut, thang_diem:10,
  phan: [{ thu_tu, ten, dang_thuc:"trac_nghiem"|"dung_sai"|"tra_loi_ngan"|"tu_luan", diem_moi_cau }],
  cau:  [{ phan, so, loai_cau, noi_dung, lua_chon:[4 chuỗi]|null, dap_an, dap_an_nguon,
           menh_de:[{chu, noi_dung, dap_an:"D"|"S", loi_giai}]|null, loi_giai,
           anh:[…], anh_giai:[…], kho:"dai"|"hgt"|"hinh_hoc", canh_bao:[…],
           dang_bai:"NDB…"|null, dang_bai_chac:"cao"|"vua", dang_bai_ly_do, dang_bai_chot?,   // câu thường (bản đồ mới)
           dang_bai_2:"NDB…", dang_bai_ly_do_2:"…",                                          // tuỳ chọn — phân vân hai dạng (chỉ khi dang_bai_chac = "vua")
           chu_de:"NCD…"|null, chu_de_chac:"cao"|"vua", chu_de_2:"NCD…", chu_de_ly_do_2:"…" }] }   // câu Đúng/Sai: ĐỀ XUẤT chủ đề (không vào kho Đ/S cho tới khi người duyệt)
```

Khối chạy bản đồ mới: `select public._bdm_ds_khoi_chay()`. Không điền mã dạng cũ `dang` (lỡ điền ⇒ `ghi.mjs` đổi sang dạng chờ + cảnh báo).
Sửa chuỗi có LaTeX bằng Write/Edit, không heredoc / `node -e`.
