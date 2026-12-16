# spec-builder.md — BUILDER · ET · MT · GIÁO TRÌNH · ĐỀ TRÊN APP · IN (spec #4 của bộ 20 spec)

> **Trạng thái: THÙY CHỐT 17/11/2026** (trả lời từng câu — bảng "Thùy chốt" đầu §12). Spec này là nguồn đúng; `spec-builder-ban-do-moi.md` + `spec-de-thi.md` đã chuyển `_luu-tru/`.
> **Gộp từ:** `spec-builder-ban-do-moi.md` (trọn) · `spec-de-thi.md` §5–§10.10 (màn đề trên app: Kho đề thi, soạn, duyệt, giao, thi; phần bóc câu §0–§4 đã ở `spec-kho-cau-hoi.md` §11) ·
> `_luu-tru/spec-test-online.md` (luật phát hành / snapshot / reveal còn hiệu lực) · HANDOFF (mục builder · giáo trình per-class · Kho đề thi · ET bản đồ mới) · DEVLOG 02/07 → 16/11 (quyết định có ngày, ghi `(Thùy dd/mm)`).
> `_luu-tru/spec-giao-trinh-tuan.md` chỉ đọc để biết lịch sử — nguồn đúng là `spec-van-hanh-tuan.md` §3.
> **Đối chiếu DB 17/11** (chỉ đọc: `pg_constraint`, `pg_trigger`, `pg_get_functiondef`, đếm dòng). Số ở §1 · §12 là số ngày 17/11. Chỗ DB/code lệch nguồn ⇒ không sửa, ghi §12.
>
> **Ranh giới (chỉ trỏ, không chép):**
> nhịp tuần · ca TKB ⇄ buổi builder 1-1 · duyệt giáo trình tuần · ngày dạy mặc định · BTVN xếp chồng 3 buổi ⇒ `spec-van-hanh-tuan.md` §3, §4.7 (cũ §8.1) ·
> câu nào được vào kho · MCQ / điền ô / clone · bóc câu đề thi · quy chuẩn hiển thị câu (`MathText`) ⇒ `spec-kho-cau-hoi.md` ·
> cấu trúc bản đồ (chủ đề → chuyên đề → nhóm → dạng bài; Hình–Học / Hình–Luyện; thẻ lý thuyết) ⇒ `spec-ban-do-toan.md` ·
> đo / mastery từ bài làm ⇒ `spec-mastery.md` · luật giải, đáp án, gán dạng, duyệt câu của đề ⇒ `spec-giai-bai.md` ·
> chấm ET / BTVN / MT của TA, Đ/C/S, lưới chấm, đóng phase ⇒ spec trợ giảng **#10** (chưa viết) · bổ trợ chọn câu `_btyeu_chon_cau` ⇒ `spec-bo-tro.md` ·
> giao diện app HS ⇒ spec **#12** / `design/STYLE-HS.md` · đề test đầu vào, đăng ký test ⇒ spec **#8**.

---

## 0. Đích

- **Một cửa soạn tài liệu từ kho câu** cho mọi loại: giáo trình · BTVN · ET · MT · chuyên đề · đề thi / đề cương · tài liệu bổ trợ. Tài liệu chỉ **trỏ** tới câu; câu sống một nơi (kho).
- **Danh tính = CÂU** (Thùy 17/10: *"mọi dữ liệu đánh giá trỏ về câu hỏi; mã chủ yếu để tạo ra sự duy nhất"*). Mọi cấu hình, chấm, đo, in bám `ma_cau`; số "Câu 5", "Buổi 7", "Dạng bài 2.3" chỉ suy lúc hiện.
- **Giấy và app giống hệt** (Thùy 29/09): cùng thứ tự câu, cùng thứ tự đáp án. Phân biệt HS bằng **mã đề**, không bằng xáo.
- **Một khuôn dữ liệu** `tai_lieu` → `tai_lieu_phan` → `tai_lieu_cau` cho mọi loại, mọi môn (CLAUDE §1.6): Toán (Đại · Hình giải tích · Hình) · KHTN · Vật lý · Hoá học chạy cùng bộ hàm, khác nhau theo **khuôn** (nhóm › dạng bài | bài học / mô hình), dispatch qua registry.
- Người soạn **đứng nguyên chỗ**: tự lưu, vá tại chỗ, rời màn quay lại đúng chỗ (CLAUDE §2 React).

## 1. Khái niệm

### 1.1 Ba bảng

| Bảng | Là gì | Mã gốc |
|---|---|---|
| `tai_lieu` | một tài liệu (5.682 dòng) | `id` (uuid, bất biến). Tên, số buổi của lớp chỉ hiển thị |
| `tai_lieu_phan` | một nút trong cây tài liệu — buổi · nhóm · dạng bài · phần đề… (36.757). Cây = `cha_id`; thứ tự = `thu_tu` | `id` (uuid). **Buổi = `id` nút `buoi`** — "Buổi 7" suy ra (`spec-van-hanh-tuan` §3.0 câu 2) |
| `tai_lieu_cau` | một câu đặt vào một nút (152.832) — `ma_cau` (TEXT, **không FK**) · `thu_tu` · `diem` (NULL = theo phần) | khoá tự nhiên `(phan_id, ma_cau)`; `thu_tu` chỉ để hiện |

- **`cau_hinh` (jsonb trên `tai_lieu`) — mọi khoá theo `ma_cau`**, không theo vị trí: in (`colByCau` · `btvnLinesByCau` · `hinhCheDoByCau` · `anhMmByCau` · `anhPctByCau` · `anhPhaiByCau` · `mau` · `inLyThuyet`) ·
  nhánh kho từng câu (`nhanhByCau`) · ET (`etMaDe` · `etFormByCau` · `hsMaDe`) · MT (`diemByCau` · `phanBac` · `mtMeta` · `khuonThi` · `hinhByMa` · `hinhMaDe`) · đề (`deThi`) · BTVN (`xepChong`).
- **Hàng Hình trong MT** mang khoá riêng của đề `HINH:<uuid>` (89 dòng) — danh tính của đề, nhân bản đề thì cấp mã mới (Thùy 28/10).
- `tai_lieu_cau.ma_cau` trỏ được: 8 bảng câu `<kho>_cau_hoi` · kho trên lớp (`dai_cau_lop` `LOP…`, `hinh_hoc_cau_lop` `HHL…`) · bài Hình–Luyện (`hinh_bai.ma_bai` `HLB…`) · `HINH:*`. Đo 17/11: **2** tham chiếu chết thật (§12 L2), 2.377 trỏ câu đã vào kho rác (vẫn resolve — đúng luật).

### 1.2 Loại tài liệu (`tai_lieu.loai` — **không có CHECK**, §12 L1)

| Loại | Gốc / bản vận hành | Bám | Số 17/11 (bản đồ cũ · mới) |
|---|---|---|---|
| `giao_trinh` | gốc (mẫu) | **một lớp** (`lop_id`, bắt buộc từ 28/10) | Toán 71 · 90 (63 đang dùng + 27 bản lưu trữ) · KHTN 26 · 6 |
| `giao_trinh_buoi` | bản chép của 1 buổi cho lớp (bài trên lớp) | lớp + ngày, `nguon_id` · `nguon_buoi` | Toán 744 · 196 · KHTN 38 · 15 |
| `btvn` | bản chép BTVN của buổi | lớp + ngày | Toán 776 · 186 · KHTN 46 · 15 |
| `et` | ET của buổi (soạn thẳng, không qua gốc) | lớp + ngày | Toán 786 · 168 · KHTN 52 · 10 |
| `mt` → `mt_buoi` | đề MT mẫu → bản gán buổi | mẫu không lớp; bản gán lớp + ngày | 72 mẫu · 139 bản gán (bản đồ cũ) |
| `chuyen_de` | tài liệu độc lập, đơn vị "Phần" | không lớp | 10 (Toán 7 · KHTN 3), chỉ bản đồ mới |
| `so_tay` | **Sổ tay bài tập** — tuyển bài hay + cách giải, đơn vị "Mục" (§7b, Thùy 02/12) | không lớp | mới 02/12 |
| `de_thi` | đề thi / đề cương (`cau_hinh.deThi.kieu = 'de_cuong'`) | không lớp | Toán 1.920 đề + 182 đề cương · Anh 74 |
| `bo_tro` | "Tài liệu bổ trợ" (BT) theo **học sinh** | `hoc_sinh_id` | 21 (luồng cũ) |
| `de_test_dau_vao` | sinh từ một MT (trigger chặn nguồn khác) | — | 39 → spec #8 |

- **1 buổi (lớp + ngày) ≤ 1 `giao_trinh_buoi` + 1 `btvn`** (`uq_tai_lieu_van_hanh`). ET không có ràng buộc này (§12 L11).
- **Bản đồ** `ban_do ∈ {cu, moi}` (CHECK). **Bản lưu trữ** = `luu_tru_tu` (giáo trình cũ chuyển sang) + `phase = 0`: chỉ xem / in / nhân bản, RPC ghi từ chối.
- **Nhánh:** `tai_lieu.nhanh` = nhánh mặc định (`hinh` · `hinh_gt` · NULL = Đại/môn); câu khác nhánh ghi `cau_hinh.nhanhByCau[ma_cau]` — **bắt buộc** khi một tài liệu trộn nhánh, thiếu là câu rụng im lặng khi mở lại (§4).

### 1.3 Loại nút (`tai_lieu_phan.loai_phan` — **không có CHECK**, §12 L1)

| `loai_phan` | `ref_ma` | Câu | Dùng ở |
|---|---|---|---|
| `buoi` | — | — | mốc buổi (giáo trình, bản chép); chuyên đề = "Phần" |
| `nhom` | id nhóm (`NNB…` / `KNB…`) | không | bản đồ mới |
| `dang_bai` | id dạng bài (`NDB…`) | câu luyện | bản đồ mới |
| `nhom_chua_phan` | id nhóm | câu luyện chưa có dạng bài | bản đồ mới |
| `btvn_nhom` | id nhóm | câu BTVN | bản đồ mới |
| `ontap_nhom` (+ `lui_bac` 1/2, `lui_buoi`) | id nhóm | câu luyện lại / ôn tập | BTVN xếp chồng → `spec-van-hanh-tuan` §4.7 |
| `chua_khop` | — | câu cũ chưa ra nhóm | chỉ bản lưu trữ (chuyển đổi) |
| `dang` · `btvn` | mã dạng cũ / bài học Hình (`HH…`) | luyện · BTVN | bản đồ cũ · phần Học của giáo trình Hình |
| `ontap` | mã dạng cũ | ôn tập | BTVN bản đồ cũ |
| `hl_mo_hinh` · `hl_khac` · `hl_btvn` | mô hình / bài Hình–Luyện | bài trọn ý | giáo trình Hình (Luyện) · chuyên đề Hình |
| `van_ban` | — | không (tên mục ở `tieu_de`, nội dung theo thẻ ở `noi_dung`) | **mục kiến thức** của một Phần trong chuyên đề (§7c) |
| `custom` | — | câu | ET (1 phần) · MT · đề thi (mỗi phần đề) · đề test |

Số hiển thị (Nhóm 2 · Dạng bài 2.3 · Câu 5) **suy lúc in**, không lưu (Thùy 17/10). Ngoại lệ đang có: `tai_lieu.stt_lop` + tiêu đề "Buổi N" của bản chép (§12 L8).

## 2. Luật chung của builder

### 2.1 Danh tính · thứ tự · ghi
- Giáo trình lưu **câu** là chính; id nhóm / dạng bài trong tài liệu chỉ để dựng khung và in (Thùy 17/10). Đo đi theo dạng **hiện tại** của câu (`spec-mastery` §3).
- Mọi ghi có tính toán = **RPC một giao dịch** `fn_tl_*` (CLAUDE §2.0). Đổi nội dung con ⇒ bump `tai_lieu.updated_at` (đo 17/11: 9/13 hàm ghi `tai_lieu_cau` bump; 4 hàm còn lại tạo tài liệu mới hoặc là hàm con của hàm đã bump — đạt).
- Client giữ: CRUD dòng đơn, render, sort/filter theo UI. Phần còn tính ở client là nợ (§12 L5, L6).

### 2.1b Chuẩn CHUNG của mọi builder · chuẩn RIÊNG của từng builder (Thùy 20/11)
- **Mọi builder phải tuân chuẩn chung** (liệt kê ở §2 này: danh tính · chọn câu · không xáo · component dùng chung · và các mục chuẩn thêm dưới đây). **Mỗi builder có thể có chuẩn RIÊNG** (giáo trình Đại ≠ Hình ≠ ET ≠ MT…; ghi ở mục của builder đó: §3–§7). Chuẩn riêng **bổ sung**, không được **vi phạm / bỏ** chuẩn chung. Thêm tính năng mới dùng cho mọi builder ⇒ ghi vào đây như một chuẩn chung; chỉ dùng cho một builder ⇒ ghi ở mục của nó.
- **Chuẩn chung #1 — ĐỔI CHỖ CÂU ĐƯỢC.** Chi tiết:

#### Đổi chỗ câu
- Mọi danh sách câu trong builder (giáo trình trên lớp · về nhà · luyện lại buổi trước · ET · MT · BTVN · chuyên đề · Hình…) **phải đổi chỗ được**, và đổi chỗ chỉ là đổi **thứ tự** — mã gốc câu không đổi (CLAUDE §2).
- **Kéo thả bằng CẢ THẺ câu** (HTML5 drag & drop, không thư viện): chạm chỗ nào của thẻ cũng kéo được, KHÔNG có tay nắm riêng (tay nắm ⠿ đã thử 20/11, khó nhìn, khó bấm). Con trỏ bàn tay (`cursor-grab`), thẻ đang kéo mờ 40%, thẻ đích viền indigo. **Không kéo khi bấm vào ô nhập / nút / ô chọn / liên kết / nhãn** (`input,select,textarea,button,a,label`) — để ô số dòng, ✕, chế độ hình… vẫn dùng bình thường. Chỉ thả trong **cùng một khối câu**.
- **Giữ nút ▲▼** song song với kéo thả (iPad / chạm không kéo được thì bấm).
- **Đơn vị đổi chỗ = một khối**: câu lẻ là một khối; **khúc nhiều ý (Hình-Học bài nhiều ý) là MỘT khối, không tách ý**.
- **Mượt (CLAUDE §2 React):** cập nhật màn NGAY (lạc quan, vá đúng nhóm tại chỗ), ghi DB nền; lỗi ⇒ trả lại thứ tự cũ + báo. Không `setLoading` / tải lại cả buổi sau mỗi lần đổi.
- Ghi bằng RPC một giao dịch (`fn_tl_bdm_dat_cau` / `datCauLui`) nhận **cả danh sách câu theo thứ tự mới**. Dùng chung component `KhoiCau` (`bdm/BuilderBanDoMoi.tsx`, prop `onDoi`) — builder mới **dùng lại**, không tự viết kéo thả riêng (§2.8). - **Đã áp (20/11):** giáo trình Đại (trên lớp · BTVN · luyện lại buổi trước) · giáo trình Hình (Học + BTVN) · `SoanBaiSauGio` (bổ trợ sau giờ) · `BtvnOnTapBdm` (luyện lại + ôn tập) · `OnTapEditor` (cùng khuôn kéo cả hàng + ▲▼, không qua `KhoiCau` vì hàng của nó có layout riêng). Builder/màn mới có danh sách câu mà chưa đổi chỗ được = chưa đạt chuẩn.

### 2.2 Chọn câu
- Nguồn câu = kho chuẩn theo dạng bài (`_tl_bdm_cau_vi_tri(khối, môn)`; Hình: `_tl_hh_cau_chuan`) — điều kiện "câu vào kho" ⇒ `spec-kho-cau-hoi` §2. Câu chưa phân dạng bài **không tự vào** bài luyện, chọn tay được (nhãn "chưa phân") (Thùy 17/10).
- Chọn theo **nhóm là chính**, vẫn chọn **dạng bài lẻ** (kể cả từ nhiều nhóm trong một buổi); chọn nhóm ⇒ mặc định mọi dạng bài theo thứ tự bản đồ, bỏ tick dạng không dạy (A1, Thùy 17/10). Nhóm chưa có dạng bài chọn được, câu lấy cả nhóm.
- Bộ chọn: `BoChonNhom` — popup gần full màn, chủ đề (ô tìm-chọn) → chuyên đề → hộp nhóm có chip dạng bài (số câu, ✓LT / ✓VD); chuyên đề chỉ có trong bộ chọn. Popup kho / chọn câu ~95vw × 95vh (28/10).
- **Bổ trợ không đi đường này** — chỉ MCQ / trả lời ngắn qua `_btyeu_chon_cau` (`spec-bo-tro` §4).
- **Nhãn lọc trong hộp chọn (Thùy 23/11):** hộp chọn câu Hình–Học (`ChonCauHoc`) và hộp chọn bài Hình–Luyện (`ChonBai`) có thanh **Nhãn lọc** — bật nhiều nhãn = bài phải có đủ; builder chỉ lọc + xem, gán / gỡ ở kho; đổi bộ lọc không mất câu đã tick. Luật + dữ liệu + component (`kho/NhanLoc.tsx`): `spec-kho-cau-hoi` §14.

### 2.3 Gợi ý câu — MỘT luật, ở DB (`fn_tl_bdm_goi_y`)
1. Loại câu đã dùng trong **buổi** (`_tl_bdm_cau_da_dung`) và danh sách loại trừ truyền vào.
2. **Ít dùng nhất trước** (số lần câu nằm trong mọi `tai_lieu_cau` toàn hệ — `_tl_bdm_so_lan_dung`), rồi **câu gốc trước clone**.
3. **Rải đều qua họ gốc–clone** (`cum` = `parent_ma_cau ?? ma_cau`; bản đồ mới không còn cụm — Thùy 04/11) và qua các dạng bài đã chọn, theo **số câu mỗi loại** (TN / TLN / TL) + tổng.
4. Số mặc định (chỉnh được): luyện mỗi dạng bài **2** (1 TN + 1 TL) · nhóm không dạng bài **6** · BTVN mỗi nhóm **4** (2 TN + 1 TLN + 1 TL); BTVN rải đều các dạng bài đã chọn của nhóm, né câu đã luyện cùng buổi (A2).
- BTVN luyện lại (5–3–2) ⇒ `spec-van-hanh-tuan` §4.7. Hình–Học: gợi ý **nguyên bài** đủ ý, bài đã có ý nào bị chọn thì không gợi ý lại (`_tl_hh_goi_y_nguyen_bai`, Thùy 16/11).
- Bản đồ cũ: gợi ý còn ở client (`tailieu.ts` — ít dùng + gốc + round-robin theo `cumKey = ma_cum ?? parent_ma_cau ?? ma_cau`, Thùy 07-11 / 13-08) — nợ, gỡ khi bỏ builder cũ.

### 2.4 Chống lặp câu
- **Một câu không xuất hiện 2 lần trong một buổi** — kiểm ở RPC ghi (B1). Đo 17/11: 0 vi phạm ở giáo trình đang dùng (110 cặp chỉ có trong bản lưu trữ chuyển từ giáo trình cũ).
- Câu luyện lại của BTVN **không được có ở bất cứ chỗ nào khác trong giáo trình** (`spec-van-hanh-tuan` §4.7). Câu ôn tập không trùng câu đã có trong phiếu (`fn_tl_bdm_trich_buoi` chặn).
- ET: đề 2 / 3 khác **mọi** câu gốc khi dạng bài còn câu (§2.6).
- Phạm vi "cả giáo trình" của builder cũ (Thùy 02/07: buổi này + buổi trước = cả tài liệu, chặn cứng) **chưa mang sang** builder mới ⇒ §12 L3.

### 2.5 Không xáo
- **Mọi bài trên app (BTVN · giáo trình · ET · đề thi · bổ trợ) hiện đúng thứ tự câu + đáp án như phiếu giấy** (Thùy 29/09: *"tất cả mọi tài liệu phải giống giữa giấy và app"*; thay 05/07 xáo chống liếc và 22/08 chỉ khoá giáo trình). Đo trước khi gỡ: phân bố đáp án TN đều A/B/C/D ⇒ bỏ xáo không lộ đáp án.
- Cần HS cạnh nhau khác đề ⇒ **mã đề** (nội dung khác, in giấy tương ứng). Có mã đề thì càng không xáo (Thùy 18/08).
- Ngoại lệ duy nhất: game **Đấu trường** xáo phương án (03/11 — spec #12).

### 2.6 Mã đề (ET · MT)
- 3 mã: đề 1 = câu gốc; đề 2, 3 = mỗi vị trí một câu khác. Gán từng HS: `cau_hinh.hsMaDe` (HS → mã); `etMaDe[ma_cau gốc] = [câu đề 2, câu đề 3]`.
- **Luật chọn câu đề 2 / 3 — bản đồ mới (`fn_tl_bdm_et_ma_de`, Thùy 04/11):** ứng viên = **cùng dạng bài + in được cùng form** (TN: có phương án / mệnh đề / form TN đã duyệt); ưu tiên **cùng gốc** (clone của câu đề 1, hoặc gốc + anh em) → cùng loại câu → câu gốc khác. Dạng bài hết câu ⇒ cho trùng **trong dạng bài**, rồi câu gốc — **không nhảy dạng bài, không để trống**. Đo 04/11: trùng đề 1 84 → 6 / 140 câu.
- **Bản đồ cũ + MT (`src/lib/made.ts` `buildMaDe`, client):** cùng **cụm** cứng (`cumKey`); thiếu câu khác ⇒ cho trùng (Thùy 03/08). Hai luật ⇒ §12 L4.
- App: mã đề của em **đông cứng lúc mở bài lần đầu** (`bai_lam.bien_the`, `resolve_bien_the` đọc `hsMaDe` bằng `my_hoc_sinh_id()` bên trong — HS không dò được mã của bạn). Mỗi vị trí có tới 3 dòng `bai_test_cau` (`bien_the` 1/2/3); `so_cau` = số câu một đề (Thùy 18/08).

### 2.7 Hình · cột · dòng trong tài liệu (cấu hình theo câu)
- **Theo từng câu**, lưu `cau_hinh` theo `ma_cau` (Thùy 03/08, qua nhiều vòng): **2 cột** (`colByCau`, tối đa 2; chỉ ghép các câu liền nhau cùng số cột, câu lẻ = nửa trang) · **số dòng kẻ** (`btvnLinesByCau`; bài nhiều ý: **theo từng ý**, Thùy 25/10) ·
  **chế độ hình** (`hinhCheDoByCau`: `hien` · `o_trong` (ô trống để HS vẽ) · `khong`) · **cỡ ảnh** (`anhMmByCau` mm / `anhPctByCau` %) · **ảnh bên phải** (`anhPhaiByCau`) · **màu** thẻ (`mau`).
- Bật / tắt in: lý thuyết nhóm · lý thuyết dạng bài · ví dụ — từng mục (`hien_lt`, `hien_vi_du`, A3).
- Gốc → bản chép: sửa cấu hình in ở giáo trình gốc ⇒ trigger `_tl_dong_bo_cau_hinh_in` chép 6 khoá in sang mọi `giao_trinh_buoi` / `btvn` có `nguon_id` = gốc (chỉ cấu hình in — câu của bản chép không đổi).
- Mã đề 2 / 3 kế thừa cấu hình in của câu gốc.

### 2.8 Component dùng chung — BẮT BUỘC (Thùy 28/10: *"có module sẵn hết rồi m tự đẻ ra kiểu mới làm gì"*)
Màn / khối mới có danh sách câu **dùng lại**, không vẽ list mới:
`KhoiCau` + `CfgCau` + `CopyBuoiModal` (`bdm/BuilderBanDoMoi.tsx`) · `CheDoHinhBtn` · `AnhMmCtl` · `AnhXem` · `ColSel` · `ApplyLinesAll` · `MaCau` (`TaiLieuBuilder.tsx`) · bọc `AnhMmEditCtx` / `AnhMmCtx` / `AnhPhaiCtx` (`anhMmCtx.ts`) ·
chọn câu `ChonCauBdm` · `ChonCauHoc` · `ChonBaiHoc` · `ChonMoHinh` · `BoChonNhom` · in `cauItemParts` · `CauFlow` · `CauColumns` · `itemsGomY` · `itemsTheoDe` (`PrintView.tsx`). Đang dùng ở: builder Đại/HGT, builder Hình, ET mới, BTVN ôn tập, Kho đề thi, soạn bài sau giờ, `OnTapEditor`.

- **Bộ điều khiển hình là CHUẨN CHUNG, không phải tuỳ builder (Thùy 26/11, sau khi MT / chuyên đề Hình / BT bị bỏ sót):** mọi builder có câu kèm ảnh phải có `CheDoHinhBtn` + `AnhMmCtl` + `AnhXem` trong `AnhMmEditCtx`, và view in tương ứng phải bọc `AnhMmCtx` / `AnhPhaiCtx` + truyền `cheDoHinh`; mã đề 2/3 kế thừa. Rà 26/11: **đủ** — giáo trình Đại/Hình (`BuilderBanDoMoi`, `ChuyenDeHinhBuilder`) · ET (`ETBdmEditor` + `ETPrintView`) · BTVN (giáo trình) · Kho đề thi · bổ trợ sau giờ · MT · chuyên đề Hình–Luyện · BT cũ. **Luyện lại + Ôn tập của BTVN (`BtvnOnTapBdm`, bản đồ mới) cũng có đủ bộ này (Thùy 26/11):** khởi tạo từ `cau_hinh` giáo trình gốc, sửa ở màn Xác nhận, ghi vào `cau_hinh` của phiếu BTVN vừa tạo; bài nhiều ý: "dòng cả bài". Ngoại lệ còn lại: màn cũ `OnTapConfirmScreen` (bản đồ cũ) — không sửa, gỡ cùng builder cũ.

### 2.9 Màn
- **Tự lưu**, dấu "✓ Đã lưu"; sau mỗi thao tác **vá đúng thẻ**, không tải lại cả buổi; nhớ buổi đang mở + vị trí cuộn khi rời màn (B5).
- Danh sách tài liệu / thư viện mặc định **20 gần nhất** + tìm, lọc ở server (Thùy 10/09).

### 2.10 Tham chiếu text — kho rác
- Xoá câu = **kho rác** (`xoa_at`), cấm xoá cứng (CLAUDE §2). Chỗ **chọn** câu lọc `xoa_at is null`; chỗ **resolve** (mở tài liệu, in, chấm) không lọc ⇒ tài liệu cũ in đủ.
- Xoá vĩnh viễn chỉ khi **0 tài liệu** dùng câu (`xoaVinhVienCau`, chặn ở client). **DB chưa chặn** ⇒ §12 L2.

## 3. Giáo trình

### 3.1 Lá · tạo
- Lá **Làm tài liệu › Giáo trình (bản đồ mới)** (`lamtailieu:giao_trinh_bdm`, `bdm/GiaoTrinhBdmScreen`); lá trần `lamtailieu` cũng mở màn này. Công tắc môn Toán | KHTN | Vật lý | Hoá học (registry `MON_CO_KHO` / `bdmCuaMon`, không rải `if mon`).
- **Tạo giáo trình bắt buộc chọn lớp** (lớp cùng khối, cùng môn, đang học); **một giáo trình = một lớp**, lớp Đại + Hình = 2 giáo trình; tên khoá theo mẫu `Giáo trình <tên lớp>` + thẻ nhánh (Thùy 28/10, 16/11 — `spec-van-hanh-tuan` §2.8–§2.9). Đo 17/11: 69/69 giáo trình đang dùng có lớp, 0 lớp có 2 giáo trình cùng nhánh.
- **Ba nhánh Toán** (Thùy 27/10, chọn "1 giáo trình Hình chung"): **Đại** + **Hình giải tích** = `BuilderBanDoMoi` · **Hình** = `ChuyenDeHinhBuilder laGiaoTrinh` (§3.5). KHTN · Vật lý · Hoá học = `BuilderBanDoMoi` theo môn (Thùy 03/11, 12/11).
- Phạm vi dùng thật: K6 → K11 + K12 chủ đề NH-TP (Thùy 20/10); khối 3 · 4 · 4T · 5 · 5T đã sang bản đồ mới (28/10, 03/11). Khối nào đủ nội dung tới đâu ⇒ `spec-ban-do-toan`.

### 3.2 Buổi (khuôn nhóm — Đại · HGT · KHTN · Lý · Hoá)
- Buổi = các **nhóm**, mỗi nhóm = tập **dạng bài** được chọn (A1). RPC `fn_tl_bdm_dat_buoi(tài liệu, buổi, chọn, số luyện, số luyện nhóm, số BTVN)`: kiểm nhóm có thật trên bản đồ của môn, không chọn trùng, dạng bài đúng nhóm; nhóm / dạng bài cũ **giữ câu GV đã chỉnh**, chỉ cái mới thêm mới được gợi ý; bỏ chọn ⇒ xoá nút + câu của nó.
- **Bài luyện theo DẠNG BÀI, BTVN theo NHÓM** (A2). Thẻ nhóm: LT nhóm (bật/tắt) → dạng bài (tick, ▲▼, LT/VD bật/tắt, Bài luyện + ↻ Gợi ý / ✎ Chọn câu) → BTVN nhóm.
- Builder có công tắc **📘 Trên lớp / 📝 BTVN**; ở chế độ BTVN mỗi buổi hiện 3 phần ⇒ `spec-van-hanh-tuan` §4.7.
- **＋ Tạo buổi mới** và **📥 Lấy buổi từ lớp khác** nằm trên thanh trên (Thùy 16/11; chuyên đề: "＋ Tạo phần mới"). Lấy buổi = `fn_tl_bdm_copy_buoi`: chép cây phần + câu + cấu hình in của đúng các câu đó; hai lớp sau đó sửa riêng (Thùy 28/10; Hình 16/11). Buổi lấy về đặt ở **cuối** giáo trình đích.
  - **BTVN lấy đủ 3 phần (Thùy 09/12, mig `202612091531` — thay luật 13/11 "không chép phần luyện lại"):** ô luyện lại (nhóm X) của buổi nguồn được chép sang buổi mới và **gắn vào buổi trước của GIÁO TRÌNH ĐÍCH có nhóm X** — nối bằng **nhóm**, không nối theo vị trí buổi. "Buổi trước" = đúng luật của builder (`_tl_bdm_buoi_truoc`: 2 buổi có nhóm đứng trước buổi mới; thiếu thì buổi lớp đã được gán từ giáo trình khác). Ưu tiên cùng bậc với nguồn (buổi trước ↔ buổi trước, buổi trước nữa ↔ buổi trước nữa), không có thì bậc còn lại; bậc ghi theo giáo trình đích; hai ô nguồn rơi vào cùng một ô đích ⇒ gộp câu.
  - **2 buổi trước của giáo trình đích không có nhóm X ⇒ không chép ô đó** (lớp đích không học nhóm đó ở 2 buổi trước): builder vẫn bày ô trống theo buổi trước thật của lớp đích, GV bấm Gợi ý. Đích chưa có buổi trước nào ⇒ chỉ có phần của buổi.
  - **Vẫn giữ "học sinh không gặp một câu 2 lần"** (cùng 3 điều kiện của `fn_tl_bdm_dat_cau_lui`): bỏ câu đã có ở bất cứ đâu trong giáo trình đích · câu thuộc bài của chính buổi được luyện lại · câu đã dùng để luyện lại buổi đó ở giáo trình khác; ô hết câu ⇒ không tạo. Câu luyện lại được chép kèm cấu hình in theo câu.
  - Ô chép = ô soạn tay (cùng `loai_phan`, `lui_bac`, `lui_buoi`, công thức `thu_tu`) ⇒ sửa / Gợi ý lại / bỏ / gán lớp như thường, không có khối đỏ "không còn khớp". Giáo trình Hình chưa có BTVN xếp chồng (§3.5) nên không đổi. Đo 09/12 (đính chính trong ngày): **6 buổi** là bản lấy từ lớp khác (trùng ≥ 60 % câu với buổi nguồn ở cả hai phía) mà không có ô luyện lại; buổi nguồn của chúng có 15 ô, 13 ô khớp nhóm với 2 buổi trước của đích. Con số "20 buổi · 41 ô · 26 ô khớp" ghi lúc đầu (và trong đầu file mig `202612091531`) đếm theo "trùng bộ nhóm" — 14 buổi trong đó chỉ dạy cùng nhóm, soạn riêng, KHÔNG phải bản lấy. **Buổi đã lấy TRƯỚC 09/12 không tự có phần luyện lại** — **KHÔNG chạy bù (Thùy 09/12: "Bỏ qua")**: cả 6 buổi đều đã dạy / đã qua, phiếu BTVN đã phát là bản chép độc lập nên chạy bù không đổi gì cho học sinh; cần thì bấm "⚡ Gợi ý cả phần luyện lại". Kiểm: `scripts/_test_lay_buoi_luyen_lai.mjs` (20/20, ROLLBACK).
- **⧉ Nhân bản giáo trình** (Thùy 06/12, khi 11B1 tách khỏi 11B2 — `bdm/NhanBanGiaoTrinh`, nút trên thẻ giáo trình ở danh sách, mọi nhánh, cả bản lưu trữ): chọn **lớp đích** (cùng khối, cùng môn, đang học) + **các buổi** (mặc định hết; lọc nhanh "buổi lớp nguồn dạy trước ngày …"). Lớp đích **chưa** có giáo trình cùng nhánh ⇒ tạo `Giáo trình <lớp>` (+ mô tả); **đã có** ⇒ chép VÀO giáo trình đó, không đẻ giáo trình thứ hai (1 lớp × 1 nhánh). Tick **👥 Học chung trước khi tách lớp** ⇒ buổi chép đặt TRƯỚC các buổi đang có + `tai_lieu_phan.hoc_chung = true` ⇒ "buổi kế tiếp" coi là đã dùng (`spec-van-hanh-tuan` §3.5). Cùng bộ chép với Lấy buổi (`_tl_bdm_chep_buoi`), khác ở cách chép **phần luyện lại**: Nhân bản chép ô khi buổi nó trỏ tới **cũng được chép trong cùng lượt** (trỏ sang buổi mới; bậc tính lại theo vị trí mới; xa quá 2 buổi ⇒ bỏ) — không gắn theo nhóm vào buổi có sẵn của đích như Lấy buổi (09/12). Không chép bài đã gán / ET / chấm của lớp nguồn. DB: `fn_tl_nhan_ban_xem` (một lượt gọi cho cả hộp) · `fn_tl_nhan_ban_giao_trinh` (một giao dịch, quyền chủ + cổng `la_thanh_vien()`), mig `202612061153` · `202612061200`.
- Buổi đã lên kế hoạch hiện nhãn **"📅 T5 26/11"** (`spec-van-hanh-tuan` §3.3).

### 3.3 Bản in một buổi — KHÔNG còn chuyên đề (A3, Thùy 17/10)
```
Nhóm bài: LÝ THUYẾT nhóm
  Dạng bài 1: LÝ THUYẾT dạng bài → VÍ DỤ → Bài luyện
  Dạng bài 2: …
BTVN (phiếu riêng): theo nhóm, câu xếp theo dạng bài
```
Không in tên / mô tả / lý thuyết chuyên đề; builder không hiện chuyên đề trong thẻ buổi. Resolver in = `fn_tl_bdm_noi_dung(tài liệu, buổi?)`.

### 3.4 Gán lớp (trích buổi)
- Hộp **Gán lớp** (`bdm/GanLopBdm`) → `fn_tl_bdm_trich_buoi(gốc, buổi, đích, 'gt'|'btvn', tiêu đề, ôn tập)`: **chép** cây buổi (nhóm → dạng bài / chưa phân / chưa khớp) sang `giao_trinh_buoi`, BTVN nhóm sang `btvn`. Đích phải rỗng; chép đúng thứ tự gốc.
- **Bản chép độc lập:** sửa giáo trình gốc sau đó **không** đổi bản đã gán (trừ cấu hình in, §2.7). Đã gắn ngày dạy và kết quả chấm ⇒ không chuyển, không đụng.
- Ngày mặc định = ngày kế hoạch; trigger `_gtt_theo_ngay_day` dời liên kết ca ⇒ `spec-van-hanh-tuan` §3.4.
- **Ôn tập** (`bdm/BtvnOnTapBdm`, `fn_tl_bdm_on_tap_ung_vien`): GV chọn tay nhóm của buổi trước, máy gợi ý câu; câu ôn tập không trùng phiếu. BTVN 3 phần ⇒ `spec-van-hanh-tuan` §4.7 (`fn_tl_bdm_trich_btvn`).
- **Số buổi của lớp:** `tai_lieu.stt_lop` = hạng NGÀY trong lịch đã gán của lớp; `renumberBuoiLop` đánh lại cả lớp sau mọi thao tác đổi tập buổi, thay số trong tiêu đề giữ phần chữ ("Buổi 22: GTLN" → "Buổi 16: GTLN") (Thùy 24/07). GT + BTVN cùng ngày = cùng số.
- Phát hành lên app ⇒ §10.

### 3.5 Giáo trình Hình (khuôn mô hình)
- `ChuyenDeHinhBuilder laGiaoTrinh` (Thùy 27/10): mỗi buổi **📖 HỌC** (bài học `hinh_hoc_bai` → lý thuyết bật/tắt + bài luyện + BTVN; lưu khuôn `dang` / `btvn` ⇒ tài liệu lớp đọc như giáo trình Hình cũ) và/hoặc **🌿 LUYỆN** (mô hình → bài trọn ý, `hl_mo_hinh`, mã bài `ma_bai`). Xếp Học → Luyện → khác → BTVN (`_tl_hl_xep`).
- Thẻ Học = `KhoiCau` (số câu theo loại · Gợi ý · Chọn câu · dòng · 2 cột · chế độ hình · cỡ ảnh) (Thùy 28/10). Gợi ý nguyên bài (§2.3).
- Gán lớp `fn_tl_hinh_trich_buoi` (BTVN tạo thẳng). **Chưa có:** ôn tập · BTVN xếp chồng cho Hình (phiếu chỉ 3–6 câu). In = `PrintView` khuôn cũ + thẻ Luyện (`bdm/HinhLuyenIn`).
- Giáo trình Hình đời cũ (`hinh_giao_trinh` · `hinh_gt_bai` · `hinh_gt_buoi`, màn `kho/hinh/GiaoTrinhScreen`) do `postgres` sở hữu ⇒ CLI đọc 0 dòng (điểm mù CLAUDE §2.1) — không kết luận "rỗng".

### 3.6 Giáo trình cũ · bản lưu trữ
- Builder cũ (`TaiLieuBuilder` + `DangPicker`, lá `lamtailieu:giao_trinh`) và ET cũ (`lamtailieu:et`) **gỡ khỏi menu** (Thùy 04/11, sau khi mở lại riêng tiểu học 28/10); màn + route còn, Kho tài liệu vẫn mở tài liệu cũ. Khối đã chạy bản đồ mới ⇒ dải cảnh báo "đã chuyển sang giáo trình mới", **không chặn** (Thùy 26/10).
- **Bản lưu trữ** (B2 + phase 0, Thùy 28/10 *"chuyển hẳn sang bản đồ mới"*): mỗi giáo trình cũ ⇒ 1 bản `ban_do='moi'`, `luu_tru_tu = <id cũ>`, giữ tên + buổi + thứ tự + `cau_hinh`; câu → dạng bài của câu → nhóm; ra nhóm mà chưa dạng bài ⇒ `nhom_chua_phan`; không ra nhóm ⇒ `chua_khop` (tô vàng) — **không bỏ câu nào**, kiểm số câu trước = sau.
  Đã chạy 28/10: 29 giáo trình Toán Đại K6–12, 16.747 câu trước = sau, 163 chưa khớp (DB 17/11 còn 27 bản). Giáo trình cũ **giữ nguyên, không xoá** (Luật xoá).
- Còn dùng: ngày buổi trong 14 ngày qua có **3** bản gán từ giáo trình cũ (Toán K5 1 · KHTN K7 2); 30 ngày 52 ⇒ §12 L9.

## 4. ET

- **ET (bản đồ mới)** — lá `lamtailieu:et_bdm`, `bdm/ETBdmEditor` (Thùy 20/10 *"bản mới, tách khỏi bản cũ, dựng dựa trên cái cũ"*; khôi phục 27/10 sau khi bị xoá nhầm). ET cũ (`ETScreen`) không đổi, mở qua Kho tài liệu.
- **Lưu y khuôn ET cũ:** `tai_lieu loai='et' ban_do='moi'`, **một** phần `custom` + `cau_hinh.etMaDe / etFormByCau / hsMaDe` ⇒ Chấm ET, in, ET online, đo **không phải sửa**. Đo 17/11: 178/178 ET mới có `etMaDe`, 151 có `hsMaDe`.
- **Kế hoạch tự điền** dạng bài của giáo trình buổi (bản đồ mới) của lớp ngày đó (`fn_tl_bdm_et_de_xuat`, kể cả bài học Hình); kế hoạch = dạng bài × N câu → ⚡ Sinh (`fn_tl_bdm_goi_y`) → 🎲 Sinh đề 2 & 3 (`fn_tl_bdm_et_ma_de`).
- **Một ET chọn được 3 nhánh** Đại · Hình giải tích · Hình (Thùy 28/10); câu nhớ nhánh ở `nhanhByCau` — **lúc Lưu suy lại nhánh từ dạng của câu** (bug 02/11: thiếu `nhanhByCau` ⇒ câu Hình rụng im lặng khi mở lại / in / chấm; vá mig `202611021909`, `202611032041`). Lớp KHTN / Lý / Hoá: nhánh theo môn của lớp.
- Hàng câu 2 tầng như `CauRow` builder (số · dạng bài · ↻ Đổi ✎ Chọn · dòng · hình · cỡ · 2 cột · ✕ / đề trải hết bề ngang + hình bên phải) (Thùy 02/11).
- Trigger `_et_khong_tron_ban_do`: một buổi (lớp + ngày + nhánh) không có cả ET cũ lẫn ET mới.
- **Phiếu ET:** ý của bài nhiều ý in **"a)"**, không in "Câu n." trước từng ý; dòng lời dẫn mang dải "Câu 1 – 3." để đối bảng điểm (Thùy 16/11). Đầu phiếu BK `ETHeaderBK` (`bkPrint.tsx`).
- **Bài nhiều ý Hình–Học trong ET = MỘT thẻ trên builder, MỘT khối dòng kẻ chung (Thùy 14/12: *"3 ý cùng 1 bài hình thì không hiện thành 3 câu mà ghép thành 1 trên builder — dòng chung tổng cả 3 ý, tức là hiện 3 ý rồi hiện dòng"*):** các hàng ý cùng bài (`bai_y`) liền nhau, cùng dạng bài, cùng nhóm in ⇒ `ETBdmEditor` vẽ một thẻ: số "1–3" · dạng bài · mã bài + số ý · ✎ Chọn (mở sẵn mọi ý của bài, xác nhận là thay cả bài) · hình / 2 cột / ✕ của cả bài (ghi vào mọi ý) → lời dẫn + hình một lần → các ý a) b) c) (mỗi ý có ✕ riêng) → **ô "Dòng kẻ chung cả bài" nằm SAU ý cuối** → form in của cả bài → một dòng mã đề 2 / 3 của cả bài. **Chỉ gom hiển thị: dữ liệu vẫn 1 ý = 1 câu** (chấm từng ý, số câu trên phiếu và bảng điểm không đổi). **Số dòng của bài = TỔNG số dòng các ý** (`etDongCaBai`, `lib/tailieu.ts` — một nguồn cho builder lẫn bản in; đo 14/12: cả 40 bài nhiều ý trong ET đã lưu đều đặt dòng riêng từng ý, vd a=0 c=0 d=30, nên cộng lại thì ET cũ in đủ số dòng như trước); bản in (`ETPrintView`) in tổng đó **một lần sau ý cuối**, các ý trước 0 dòng, ý xếp 2 cột thì khối dòng vẫn trải hết bề ngang. Sửa ô "dòng cả bài" ⇒ chia đều cho các ý (`etChiaDong`), tổng đúng số đã gõ. Thẻ bài không có ↻ Đổi (ET chưa có hàm gợi ý nguyên bài — đổi bài bằng ✎ Chọn). **3 mã đề DÙNG CHUNG một bài (Thùy 14/12 "Có, làm như MT" — MT đã vậy từ 26/11, §5):** ý thuộc bài có ≥ 2 ý trong đề ⇒ đề 2 / 3 = chính ý đó (`etMaDe[ma] = [ma, ma]`, `etYChungBai` ở `lib/tailieu.ts`, áp trong `tinhMaDe` của `ETBdmEditor` sau khi gọi `fn_tl_bdm_et_ma_de`) ⇒ phiếu đề 2 / 3 cũng in "Câu 1 – 3" + một khối dòng. Trước đó hàm DB thay TỪNG ý bằng câu khác cùng bài học, ba ý rơi vào ba bài khác nhau, phiếu ra ba câu rời. Ý đứng một mình (bài chỉ có 1 ý trong đề) vẫn đổi câu như cũ. Thẻ bài hiện một dòng "Mã đề 2 · 3 — dùng chung bài này"; ET lưu trước 14/12 còn đổi theo từng ý ⇒ thẻ hiện từng ý + nút "Dùng chung bài này cho 3 mã đề" (không tự đổi khi mở, không sửa ET đã lưu trong DB). Hàm DB chưa đổi — luật nằm ở client như MT.
- **Chưa làm:** Hình–Luyện (bài mô hình nhiều ý) trong ET.
- **ET làm TRƯỚC khi HS đến (Thùy 20/11):** bảng gán mã đề hiện cả lớp kèm điểm danh (✅ có mặt · ⏳ chưa · ⛔ vắng — `fn_et_ds_hs_cua_buoi`); rải mã đề được ngay; **lệnh In chỉ in em có mặt** (chưa ai có mặt ⇒ hỏi in tạm cho em chưa điểm danh).
- ET online, đổ vào lưới chấm ⇒ §10; chấm ⇒ #10.

## 5. MT

- Lá **Làm tài liệu › MT** (`MTScreen` / `MTEditor`). Đề MT mẫu (`loai='mt'`, không lớp) → **gán buổi** thành bản chép `mt_buoi`.
- Phần đề + Cơ bản / Nâng cao (`phanBac`) · **điểm từng câu = ĐỀ GỐC** (`cau_hinh.diemByCau`; bản gán đọc theo đề gốc); Hình đặt điểm **theo từng ý**, người soạn tự đặt, không chia đều (Thùy 07/10).
- Trộn nhánh trong một đề (Đại · HGT · Hình — `nhanhByCau`, Thùy 02/09). **Bài Hình = hàng câu trong phần**, chọn 2 bước mô hình → bài (hoặc nguyên bài từ kho — Thùy 29/10); khoá hàng `HINH:<uuid>`.
- **Số câu theo đúng thứ tự builder**, một bộ đếm cho in lẫn chấm: câu Đại +1, bài Hình +số ý ("Câu 17–19.", ý a/b/c dưới) (Thùy 02/09).
- **Chọn đến DẠNG BÀI đúng như ET mới (Thùy 23/11):** mỗi hàng bấm ô dạng ⇒ `BoChonNhom` (chủ đề → chuyên đề → nhóm → chip dạng bài) + tab **Đại · Hình giải tích · Hình · Học** (bài học = dạng bài, `ChonBaiHoc`; hàng nhánh `hinh_hoc`) + nút Hình · Luyện; ⚡ kế hoạch có đủ 3 tab. Khối chưa chạy bản đồ mới vẫn dùng `DangPickerOne`.
- Soạn như ET mới (Thùy 28/10): mỗi phần **⚡ Thêm nhiều dạng** (dạng bài × N câu, `BoChonNhom`, gợi ý `fn_tl_bdm_goi_y` né câu xuyên mọi phần) · ✎ Chọn tick nhiều câu · **đổi thứ tự** kéo thả hoặc gõ số câu (sang phần khác được).
- **⧉ Nhân bản** MT (`fn_mt_nhan_ban`, Thùy 28/10: hai lớp thi gần giống, sửa 20 %): chép phần + câu + `cau_hinh` một giao dịch; phần và hàng Hình **cấp mã mới**, mọi khoá trỏ tới chúng đổi theo.
- **Hình trong MT theo chuẩn builder §2.7 / §2.8 (Thùy 26/11 — MT từng thiếu):** mỗi câu có ảnh có `CheDoHinhBtn` (hiện · ô trống · không; Hình · Học đủ 3 chế độ) + `AnhMmCtl` (cỡ ảnh · hình phải/dưới) + `AnhXem`; in bọc `AnhMmCtx` / `AnhPhaiCtx` và truyền `cheDoHinh`; **mã đề 2/3 kế thừa** chế độ · cỡ · vị trí hình của câu gốc (`chVar`). Bài nhiều ý: cấu hình hình ở ý ĐẦU (ảnh của cả bài). **Soạn/sửa builder: đọc §2.7–§2.8 và so với ET (`ETBdmEditor` / `ETPrintView`) TRƯỚC khi code.**
- **3 mã đề** (`made.ts`, luật cụm — §2.6). **Hàng Hình · Học (kho `hinh_hoc`): 3 mã đề DÙNG CHUNG một bài** — đề 2/3 = chính câu đề 1 (`etMaDe[ma] = [ma, ma]`), không thay từng ý bằng câu khác (Thùy 26/11: thay theo ý làm ý a/b/c rơi vào các bài khác nhau, phiếu in tách thành 3 bài riêng). Chỉ hàng Đại / bản đồ mới (`bdm`) mới sinh biến thể. **Bài nhiều ý: MỘT khối dòng kẻ chung cho cả bài** (một ô "dòng/ý" ở ý đầu = TỔNG số dòng của bài, in một lần sau ý cuối, các ý trước không có dòng; ô lưu ở mọi ý cùng bài — Thùy 26/11, thay "theo từng ý" của §2.7 cho MT).
- **Khuôn thi THPT khối 12** (Thùy 13/11): 12 TN · 4 Đúng/Sai · 6 TLN, điểm theo quy chế (0,25 · bậc 0,1/0,25/0,5/1 · 0,5); câu Đ/S **chọn tay** từ kho câu Đ/S theo chủ đề người soạn chọn (`ChonCauDsKho`, `fn_mt_ds_kho_cau`; gợi ý `fn_mt_goi_y_ds`); registry `KHUON_THI` (`lib/mt.ts`) theo khối, `cau_hinh.khuonThi`. Chấm Đ/S từng ý ⇒ #10.
- MT là nguồn duy nhất của đề test đầu vào (trigger `_de_test_chi_nguon_mt`) ⇒ #8. Chấm MT, bảng kết quả theo chuyên đề ⇒ #10 / #6.

## 6. BTVN · BT

- **BTVN** = phần `btvn_nhom` (bản đồ mới) / `btvn` (cũ) của buổi trong giáo trình; Gán lớp tạo tài liệu `btvn` của (lớp, ngày). Phiếu riêng, đầu phiếu có tên HS (`BtvnBkHead`).
- **BTVN 3 phần xếp chồng (5–3–2)** — soạn trong builder chế độ BTVN, gán lớp chỉ chép ⇒ `spec-van-hanh-tuan` §4.7.
- In BTVN bài nhiều ý: **đề trọn khối rồi mới tới phần giải**, không xen từng ý (Thùy 09/08).
- Hạn nộp online, tự đóng khi hết hạn, BTVN học bù gắn buổi mẹ, chấm ⇒ #10 / #8.
- **BT — "Tài liệu bổ trợ"** (lá `lamtailieu:bo_tro`, `BTScreen`, `loai='bo_tro'`): gán theo **học sinh**, hệ gợi ý dạng yếu theo mastery; luồng cũ (21 tài liệu). Bổ trợ hiện hành (ca yếu / bù / đuổi) ⇒ `spec-bo-tro`.

## 7. Chuyên đề

- Lá **Làm tài liệu › Chuyên đề** (`lamtailieu:chuyen_de`, cùng `GiaoTrinhBdmScreen`): `tai_lieu loai='chuyen_de' ban_do='moi'`, **không gắn lớp, không Gán lớp**, đơn vị **"Phần"** (Thùy 21/10 *"builder như giáo trình, tồn tại độc lập"*).
- **Mỗi chuyên đề một nhánh**, chọn lúc tạo: Đại + HGT (+ KHTN) = `BuilderBanDoMoi laChuyenDe` · **Hình = Hình–Luyện** `bdm/ChuyenDeHinhBuilder` (Phần → mô hình → bài kho trọn ý, `fn_tl_hl_dat_mo_hinh / dat_bai / noi_dung`); in `bdm/ChuyenDeHinhPrintView` (đề = giả thiết chung, bài một ý thì đề nằm trong ý — như màn duyệt).
- Builder / in **từ chối bài Hình sai nhánh** (`spec-ban-do-toan` — bất biến "nhánh chứa tiền đề").
- Ví dụ đang có: "Hình Giữa kì 1" K7 · K8 · K9 (chỉ bài hình 3–4 ý, chuẩn 2,5 điểm — Thùy 04/11), "Hình Cuối kì 1" K8 (13/11).
- **Chuẩn riêng chuyên đề — nguồn + lời giải từng bài (Thùy 23/11):** mỗi bài hiện **nguồn tài liệu** (`fn_tl_nguon_cau`: Hình đọc `hinh_bai.nguon`, rút gọn `_nguon_ngan`; chưa có nguồn ⇒ để trống, không bịa) và **lời giải chi tiết ngay dưới bài** (đáp án + `LoiGiaiXem` + hình lời giải từng ý, như kho). Builder: dòng "Nguồn: …" + nút "▸ Lời giải chi tiết" (`BaiLuyenXem`); in: "Bài N. (Nguồn…)" cả bản HS lẫn GV, lời giải chỉ bản GV. Đo 23/11 Hình CK1 K8: 116/116 bài có nguồn, 394/394 ý có lời giải. Chuyên đề Đại/HGT (`BuilderBanDoMoi laChuyenDe`) dùng chung `fn_tl_nguon_cau` ở bản in, chưa có dòng nguồn + lời giải trong builder.

## 7b. Sổ tay bài tập (Thùy 02/12 — đợt 1 đã làm, mig `202612021546`)

> Thùy 02/12: *"Muốn lưu các bài toán hay vào 1 chỗ để làm sổ tay cho học sinh nhìn lại… giáo viên đọc đề thi / đọc bài tập trong kho, khi chọn các bài có 1 lựa chọn là đẩy vào sổ tay… Sổ tay là 1 loại tài liệu mới… cũng là 1 loại build, chuẩn như bình thường — chủ yếu gồm bài tập và cách giải."*

- **Là gì:** `tai_lieu loai='so_tay'` — **cùng khuôn với đề thi**: Sổ tay → **Mục** (`tai_lieu_phan` `custom`) → bài (`tai_lieu_cau` trỏ `ma_cau`). Không gắn lớp, có môn + khối. Bài chỉ **trỏ** về kho: sửa đề / lời giải ở kho là sổ tay đổi theo. Khác **Sổ tay kiến thức** của app HS (`sotay.ts` — lý thuyết theo dạng).
- **Vì sao lá riêng, không nằm trong Chuyên đề:** chuyên đề dựng theo khung bản đồ (nhóm → dạng bài); sổ tay là tuyển chọn tự do, câu từ đề thi nhiều khi chưa có dạng. Lá **Làm tài liệu › Sổ tay bài tập** (`lamtailieu:so_tay`, `SoTayBaiTapScreen`; quyền theo lá cha `lamtailieu`).
- **Đẩy vào sổ tay — nút 📓 cạnh mã câu** (`components/SoTayDay`: `NutSoTay` + MỘT `SoTayHost` ở TopBar, cùng khuôn nút 🚩). Đang có ở: Kho đề thi (màn đọc / soạn đề) · kho bài tập bản đồ mới (thẻ câu, từng ý bài Hình–Học **+ đầu thẻ bài nhiều ý = cả bài**, 07/12) · **kho Hình–Luyện: cây nhánh › ③ Kho bài, cạnh mã bài `HLB…` (07/12)** · kho theo dạng (`DangHub`) · Tìm câu · mọi builder dùng `MaCau`. Bấm ⇒ hộp chọn sổ tay **cùng môn với câu** (mới sửa trước, nhớ sổ + mục chọn lần cuối theo môn), chọn mục / mục mới / sổ tay mới. Hộp mở mới gọi DB (một lượt `fn_so_tay_ds`), không tải trước cho từng thẻ. Màn đọc đề tô đậm 📓 ở câu đã nằm trong sổ tay (một lượt `fn_so_tay_cua_cau` cho cả đề).
- **Ghi = `fn_so_tay_them`** (một giao dịch, khoá dòng sổ tay): không trùng bài trong một sổ · câu phải cùng môn, còn sống (không ở kho rác) · tự ghi `nhanhByCau` · bump `updated_at`. Trả `them` / `trung` / `loi` theo từng mã.
- **Bài nhiều ý: đẩy MỘT ý là đẩy CẢ BÀI** (mọi ý, đúng thứ tự) + chép nhóm vào `cau_hinh.deThi.nhomBai` của sổ tay (cùng khoá màn soạn / bản in đề thi đã đọc). Nguồn nhóm: `nhomBai` của đề đang đọc (`p_tu_de`) › `hinh_hoc_bai_y` (câu Hình–Học có `bai_y`). Nhãn nhóm trong sổ tay = mã ý đầu (số bài suy lúc hiện).
- **Builder = màn soạn đề thi `DeThiSoan` ở chế độ sổ tay** (`fn_de_thi_cau` nhận cả `so_tay`): cây Mục → bài · sửa tại chỗ · ↑↓ · bỏ bài · thêm câu có sẵn · thêm / xoá / đổi tên mục · cấu hình in từng câu (dòng kẻ · 2 cột · chế độ hình · cỡ ảnh) · tự lưu. **Bỏ:** duyệt · giao · điểm · thông tin đề · cảnh báo dạng. **Thêm:** lời giải **mở sẵn** · dòng **Nguồn** (`fn_tl_nguon_cau` — đề thi chứa câu đó) · nhãn + đếm **"chưa có lời giải"** (cảnh báo, không chặn).
- **In = `DeThiPrintView`**: mặc định **Đề + lời giải** (công tắc "Chỉ đề"), "Bài N. (nguồn)", không ô họ tên / điểm. Kho tài liệu hiện loại "Sổ tay bài tập" với In / In nhanh / Copy link (sửa ở lá Sổ tay — như đề thi).
- **Bài Hình–Luyện vào sổ tay — ĐÃ LÀM 07/12** (Thùy: *"kho Hình chưa có nút để chuyển bài vào Sổ tay như kho Đại"*; mig `202612071624_so_tay_bai_hinh_luyen`): đơn vị = **cả bài** `HLB…` (mọi ý — luật Hình "chuyển là chuyển cả chuỗi"), một dòng `tai_lieu_cau` trỏ mã bài như phần Luyện của chuyên đề Hình; `fn_so_tay_them` ghi `nhanhByCau[mã] = 'hinh_luyen'` (nhánh của DÒNG — registry kho không đổi, đề thi không nhận HLB) · `fn_so_tay_ds` lấy môn từ `hinh_bai.mon` · `fn_de_thi_cau` trả `kho = 'hinh_luyen'` (đọc `hinh_bai`, bài bị xoá cứng ⇒ `xoa`) — `fn_de_thi_thieu` chỉ nêu cảnh báo, không chặn · nội dung bài đọc MỘT lượt cho cả sổ bằng `fn_hl_bai_theo_ma(p_ma[])` (khuôn `CdhBai`, invoker + RLS). Màn soạn: thẻ `TheBaiLuyen` (`KhoDeThi.tsx`) = khung ↑ ↓ ✕ như câu + thân `BaiLuyenXem` của builder chuyên đề Hình (dòng · chế độ hình · cỡ ảnh · lời giải **mở sẵn**); sửa đề / lời giải ở kho. In: `DeThiPrintView` đi theo thứ tự dòng, câu kho gom `CauFlow`, bài Hình–Luyện in bằng `BaiHinhIn`, "Bài N." đếm liên tục. Hình mặc định **bên phải đề** như mọi bản in Hình (`anhPhaiCua` nhận `nhanhByCau = 'hinh_luyen'`; tắt từng bài được). **Khuôn in Hình 2 cột đã sửa 07/12 (Thùy "Sửa luôn"):** `DeVaHinh` nhận `sau` — cột trái chỉ có đề + đề các ý, cột phải là hình, **lời giải từng ý in DƯỚI cả khối** (mỗi ý mở bằng nhãn "a)"); trước đó lời giải nằm trong cột trái nên bài có lời giải dài bị paged.js đẩy hình xuống cuối bài, xa đề. Áp cho mọi bản in Hình: `BaiHinhIn` (sổ tay · chuyên đề Hình) và bài nhiều ý Hình–Học trong giáo trình / tài liệu bản GV (`itemsGomY`, chỉ khi không có ý trắc nghiệm / đúng–sai — có thì giữ cách cũ). Bản chỉ đề không đổi. Thử: giao dịch huỷ 9/9 · `fn_de_thi_cau` 40 tài liệu thật 811 dòng trước–sau lệch 0 · trên app: 📓 ở ③ Kho bài mở hộp chọn sổ tay; màn soạn + bản in thử bằng cách chèn tạm bài vào phản hồi mạng (KHÔNG ghi sổ tay thật).
- **Chưa làm (đợt sau, chờ lệnh):** **học sinh mở sổ tay trên app HS** (gán sổ tay cho lớp + màn theo style HS) — hiện HS xem bằng bản in / link PDF · kéo thả đổi chỗ (màn soạn đề thi mới có ↑↓ — nợ chung với Kho đề thi, §2.1b) · xoá sổ tay trên màn · đẩy nhiều câu một lượt (hàm đã nhận mảng, màn chưa có ô tick).

## 7c. Mục kiến thức trong Chuyên đề — "Sổ tay kiến thức" (Thùy 02/12, mig `202612021605`)

- **Vì sao:** sổ tay kiến thức (phương pháp + ví dụ theo từng dạng, vd "Sổ tay kiến thức học kì 1" khối 9) là VĂN BẢN không gắn dạng bài nào trên bản đồ, lại trộn Đại và Hình trong một cuốn ⇒ không đi qua khung nhóm → dạng bài → câu. Thùy chốt: lưu ở Chuyên đề, một tài liệu chung, vừa in vừa lên app học sinh.
- **Dữ liệu:** mục = một dòng `tai_lieu_phan` `loai_phan='van_ban'`, con của Phần (`cha_id` → dòng `buoi`), `tieu_de` = tên mục, `noi_dung` = văn bản theo thẻ `##PP / ##VD / ##TC / ##CY / ##NX` (`spec-ban-do-toan` §8.2). CHECK: mục luôn có Phần + tên + nội dung (thiếu = không có dòng). Hình trong mục = ảnh `![](…)` trên một dòng riêng. Mục **không có nhánh** ⇒ một chuyên đề Đại vẫn chứa được mục kiến thức của Hình.
- **Ghi:** chỉ qua `fn_tl_vb_ghi` (tạo / sửa, trả dòng vừa ghi) · `fn_tl_vb_xoa` · `fn_tl_vb_xep` — cổng nhân sự, chỉ tài liệu `chuyen_de`, từ chối bản lưu trữ, luôn bump `tai_lieu.updated_at`. `fn_tl_bdm_noi_dung` trả thêm `van_ban[]` cho mỗi Phần.
- **Builder** (`bdm/MucVanBan.tsx`, chỉ hiện khi `laChuyenDe`): khối "📝 Mục kiến thức" đứng TRƯỚC các nhóm bài của Phần; ô soạn + xem trước cạnh nhau (cùng trình hiển thị với ô Lý thuyết bản đồ và bản in); ▲▼ đổi chỗ, vá tại chỗ. Cây trái liệt kê mục.
- **In** (`PrintView` › `DocBdm`): mỗi mục = tiêu đề + `LyThuyetBody`, in trước các nhóm bài; ô "Lý thuyết: Không in cả file" tắt luôn mục kiến thức.
- **Đánh số câu (Thùy 05/12):** trong mục kiến thức, khung `##VD` hiện là **"Câu N"** (không dùng "Ví dụ"), số **đếm nối tiếp cả tài liệu**, không đếm lại khi sang mục / Phần mới — builder, bản in và app HS cùng một cách đếm (`parseLyThuyetBlocks(text, { nhanViDu: 'Câu', viDuTruoc })`, `demViDu`; app HS lấy `cau_truoc` từ `hs_sotay_tl_muc`, mig `202612051138`). Lời giải không trỏ "Câu N" cứng (thêm, bớt mục là số đổi) — viết "câu trên". Lý thuyết bản đồ vẫn "Ví dụ N" đếm theo từng dạng như cũ.
  **⚠ Thùy 06/12 đổi: Đại và Hình ĐẾM RIÊNG (Hình đếm lại từ Câu 1)** — bản HTML/PDF đã theo, ERP CHƯA. Luật trình bày + cách làm sổ tay cho mọi khối: **`spec-so-tay-kien-thuc.md`** (§7 = việc ERP còn nợ).
- **App học sinh:** ô "📱 Hiện trên app học sinh" trên thanh builder (`cau_hinh.hienHS`). Bật ⇒ học sinh có lớp ≥ khối của tài liệu, đúng môn, thấy tài liệu ở **Sổ tay kiến thức › Sổ tay ôn tập** (`hs_sotay_tl_ds` chỉ trả tên; bấm mục nào gọi `hs_sotay_tl_muc` mục đó, có Mục trước / Mục sau). Chỉ MỤC KIẾN THỨC lên app; bài tập của chuyên đề không lên.
- **Đã có:** "Sổ tay kiến thức học kì 1" Toán 9 — trên ERP 4 Phần, 33 mục; bản HTML/PDF chuẩn 06/12 đủ 7 Phần (chưa đồng bộ lên ERP, xem `spec-so-tay-kien-thuc.md` §0) (nguồn + script ghi: `kho-rules/dai/lo/k9-so-tay-hk1/`). Phần Hình còn lại Thùy đưa sau ⇒ thêm thành Phần 5 ngay trên builder.
- **Chưa làm:** tìm kiếm trong sổ tay ôn tập (ô tìm của màn Sổ tay chưa quét mục này) · kéo thả mục (đang ▲▼) · chèn ảnh bằng nút trong ô soạn (đang gõ `![](…)`).

## 8. Đề thi trên app (Kho đề thi)

> Bóc câu, lưu cấu trúc đề, dò trùng, `/nhap-de-thi` ⇒ `spec-kho-cau-hoi` §11. Luật giải / đáp án / gán dạng / duyệt câu ⇒ `spec-giai-bai`. Ở đây: màn + luồng dùng đề.

### 8.1 Mô hình
- Đề = `tai_lieu(loai='de_thi')` · phần = `tai_lieu_phan(loai_phan='custom')` (+ `diem_moi_cau`) · câu = `tai_lieu_cau` (+ `diem` khi lệch khuôn) (đường A — Thùy 20/09; `toan_de_thi*` 0 dòng, ngừng dùng, DROP là việc riêng theo Luật xoá).
- `cau_hinh.deThi` (nguồn · mã đề · năm · thời gian · thang · PDF gốc · sha256 · `kieu` · `canhBaoCau`) · `nhanhByCau`. Duyệt đề = `duyet_at` / `duyet_boi`, vết do trigger `_trg_tai_lieu_duyet_log` → `tai_lieu_duyet_log`.
- Điểm mặc định khuôn Bộ: TN 0,25 · Đ/S 1 (bậc 0,1 / 0,25 / 0,5 / 1) · TLN 0,5; đề lệch khuôn quy tổng về thang 10. Thời gian mặc định 90 phút (Thùy 22/09).
- **Đề cương** = `deThi.kieu='de_cuong'` (không thêm loại) — cùng màn sửa / in / giao (Thùy 10/10).

### 8.2 Màn Kho đề thi
- Lá riêng **Kho đề thi** (`khodethi`, ngay dưới Kho tài liệu — Thùy 09/10); Kho tài liệu chỉ còn **In / In nhanh / Copy link** cho đề (Thùy 01/10).
- Hàng đầu: công tắc **Đề thi | Đề cương** (kèm số); Đề thi có 3 tab **Chờ duyệt · Sẵn sàng · Đã giao** (suy động ở DB `fn_de_thi_dem` / `fn_de_thi_ds`), Đề cương không có hàng đợi duyệt; nhớ tab gần nhất (Thùy 01/10, 12/10). Lọc khối · **kỳ** · **năm học** · tìm tên (Thùy 20/10). Đo 17/11: Toán 1.920 đề (393 đã duyệt) · 182 đề cương.
- **Một màn sửa + duyệt** `DeThiSoan` (Thùy 01/10, khuôn builder giáo trình 19/10): cây trái Phần → Câu (chấm đỏ / vàng / xanh) · thẻ phần dải màu (đổi tên, 👁 Xem phần) · sửa tại chỗ nội dung / phương án / đáp án / lời giải / hình (`CauEditor` của kho) · dạng của câu (**theo bản đồ mới** — Thùy 20/10) · **dạng từng mệnh đề Đ/S** · ghi chú máy lúc nhập · đề gốc PDF cạnh bên · ↑↓ · ✕ bỏ câu · thêm câu có sẵn trong kho · thêm / xoá phần · mỗi câu dòng "🖨 Bản in" (2 cột · chế độ hình · cỡ ảnh · vị trí hình phải / dưới, `patchCauHinhDeThi` trộn đúng khoá; **luôn hiện ở mọi thẻ như builder giáo trình**, kể cả thẻ có bảng duyệt vào kho — Thùy 09/12) · Duyệt · Giao · In · các lượt đã giao.
- **Đề thi + đề cương KHÔNG có dòng kẻ, KHÔNG có chỗ đặt dòng (Thùy 08/12 — đã làm; chốt lần 2 cùng ngày: "tài liệu trong kho đề thi đề cương: bỏ chức năng thêm dòng, mặc định tài liệu dạng này là không có dòng kẻ"):** Thùy in đề riêng, giấy làm bài của học sinh riêng ⇒ ở màn sửa đề thi / đề cương không còn ô "dòng" từng câu lẫn ô "Dòng kẻ · cả phần"; bản in của hai loại này không kẻ dòng, **kể cả câu trước đây đã đặt số dòng tay** (đo 08/12: 15 đề thi · 96 câu; đề cương 0) — số cũ còn nguyên trong `cau_hinh.btvnLinesByCau`, không xoá. **Sổ tay bài tập · bản đề đã gán vào buổi (in qua `PrintView`) giữ dòng kẻ như cũ.** Một chỗ quyết định: `deKhongKeDong` + `dongCuaCauDe` (`src/lib/dethi.ts`).
- **⭐ Duyệt câu VÀO KHO ngay trên màn đề (Thùy 08/12 — ĐÃ build cho câu Đại · Hình giải tích · Hình; câu Hình chọn Hình học → bài học hoặc Hình luyện → mô hình, `spec-kho-cau-hoi.md` §18.6):** mỗi thẻ câu chia hai nửa — trái xem câu như bản in + đáp án + lời giải ẩn / hiện, phải bảng "Duyệt vào kho": dạng do Claude đề xuất (1 dạng / 2 dạng / trống) · kho đích (trên lớp · bài tập · test) · nhãn (⭐ Standard…) · nút Duyệt; từ 08/12 đây là chỗ duyệt chính của kho. Luật + thiết kế + việc theo đợt: `spec-kho-cau-hoi.md` §18; mockup `mockups/duyet-vao-kho-tu-de-thi.html`. Nút ✅ Duyệt đề giữ nghĩa cũ (dòng dưới).
- **Thiếu = invariant** `fn_de_thi_thieu(đề)` (không cột trạng thái): **chặn** — câu đã vào kho rác · thiếu đáp án · thiếu phương án · mệnh đề thiếu Đ/S; **chỉ cảnh báo** — chưa có dạng / chủ đề · tự luận (chỉ in) (Thùy 01/10 K6: *"đề luôn dùng được kể cả khi chưa gán đủ dạng"*).
- **Duyệt đề** `fn_de_thi_duyet` = **duyệt NỘI DUNG mọi câu, không đòi phân dạng** (Thùy 20/10; thay 22/09 "duyệt ⇒ mọi câu da_duyet"); câu còn dạng chờ chưa vào kho chuẩn cho tới khi có dạng.
- Bỏ đường nhập PDF bằng Gemini trong ERP (Thùy 01/10: gỡ `NhapDeThiWizard`, `BocCauModal`, `DungSaiBoc`, màn sửa cũ). Còn thiếu: nút xoá đề (Luật xoá) · soạn câu mới bằng tay trong đề.

### 8.3 Giao đề (`DuyetDeThi.tsx`, nút 📱 Giao)
| Chọn | Hàm | Thành |
|---|---|---|
| **📘 Bài trên lớp** | `fn_de_thi_gan(đề, lớp, ngày, 'giao_trinh_buoi')` | tài liệu Giáo trình buổi của (lớp, ngày) — đi y như giáo trình trích xuất (in · 📱 · live · chuông báo yếu) |
| **📝 BTVN** | `fn_de_thi_gan(…, 'btvn')` | tài liệu BTVN của buổi (in có tên HS · chấm buổi sau · hạn nộp) |
| **⏱ Kiểm tra** | `fn_de_thi_mo` | lượt thi tính giờ, giấu đáp án, không tạo tài liệu buổi |

- Thùy 01/10: *"mỗi lớp có 3 loại tài liệu: Giáo trình, ET, BTVN — gán đề thi thì nó là giáo trình hoặc BTVN, phải khớp hệ thống hiện tại"* ⇒ **không thêm loại bài** (`bai_test.loai` `giao_trinh` / `btvn` / `de_thi`).
- Khuôn bản gán: mốc `buoi` (tiêu đề = tên đề, số buổi do `renumberBuoiLop`) + **mỗi phần đề = một phần** `dang` / `btvn`, `ref_ma` trống, `nguon_id` = đề, `cau_hinh` chép từ đề + `etFormByCau[TLN]='tra_loi_ngan'`. **Bản gán là bản chép**; buổi đã có Giáo trình / BTVN ⇒ hàm **từ chối**, nêu tên bản đang có.
- Điều kiện: đề đã duyệt + không câu nào thiếu đáp án · lớp **cùng môn** với đề · câu chưa có dạng không cản.
- Bản đầu chỉ giao **cả đề** (K4); dùng câu lẻ ⇒ nhặt từ kho qua Làm tài liệu.
- Màn đề có bảng **"Đã gán vào buổi của lớp"** (lớp · ngày · loại · đã mở app chưa · mấy em làm · 🖨 · 📱). Đo 17/11: 48 đề đã gán (72 bản gán 30 ngày) · lượt **Kiểm tra: 0** từ trước tới nay.

### 8.4 Thi (Kiểm tra) — đã build 27/09, chưa ai dùng
- `fn_de_thi_mo(đề, lớp, ngày, phút, khoá)`: bắt buộc đã duyệt; tạo `bai_test(loai='de_thi')` + snapshot qua `_kho_snapshot_cau` (điểm từ phần / câu, tên phần, thời gian); **1 lượt / HS**.
- **Trả lời ngắn giữ form đề gốc: 4 ô** chỉ điền số / ký tự / dấu, đúng phiếu TLTN THPT (Thùy 01/10 K5 — thay 20/09 "TLN đổi MCQ"); `bai_test_cau.kieu_nhap='phieu_4o'` (`_de_thi_hop_le_4o`), app có bàn phím 0–9 · − · phẩy; so đáp số qua `fn_tln_normalize` (23,9 = 23.9).
- Đồng hồ: hạn của một HS = `bai_lam.bat_dau_at + thoi_gian_phut` (suy, không job), **server là trọng tài**, ân hạn 2 phút; trigger `_trg_bai_lam_thi` / `_trg_bai_lam_cau_thi` chặn HS tự ghi verdict / điểm, ghi sau nộp, sửa `bat_dau_at` (nộp phải qua `et_nop`).
- **Khoá đáp án** (`khoa_reveal`) ẩn **cả đúng/sai lẫn điểm** tới khi GV mở; đang thi ẩn 💡 Gợi ý. Staff: `fn_de_thi_ket_qua` · `fn_de_thi_thu_bai` (HS tắt app vẫn có điểm) · HS `fn_de_thi_diem_cua_toi`. Điểm thang 10 = Σ đạt / Σ tối đa × 10 (`_et_cham`).
- Câu còn dạng chờ ⇒ `bai_test_cau.ma_dang` **trống** (không tính cho dạng nào — tránh "dạng yếu" giả); gán dạng sau ⇒ trigger `_trg_de_thi_dien_dang` điền vào mọi bài đã phát hành từ đề, chỉ điền chỗ trống (K6c). `fn_de_thi_hoan_thien_bai_test` = một chỗ hoàn thiện bài phát hành từ đề.
- **Chưa làm:** thư viện đề tự luyện (P4, `de_thi_luyen` — chưa có trong CHECK `bai_test.loai`; **nhưng** từ 16/10 em đã tự mở được đề của kho ở ô Ôn thi của app HS — Luyện tập đề cương + Thi thử, không tính mastery; từ 14/12 gồm mọi đề ⭐ Standard đã Duyệt đề — `spec-on-thi-gk1.md` §5) · xếp hạng · mastery theo từng mệnh đề Đ/S · đổi ngày / xoá bản gán ngay trong Kho đề thi · gán một phần đề · giám sát rời tab (còn mở từ 20/09).

## 9. In ấn

| Loại | Màn in |
|---|---|
| Giáo trình · buổi · BTVN · chuyên đề Đại (nhánh `DocBdm` theo `ban_do`) · đề gán buổi (`itemsTheoDe`) | `PrintView.tsx` |
| ET (3 mã đề, phiếu từng HS) | `ETPrintView.tsx` |
| MT | `MTPrintView.tsx` |
| Đề thi / đề cương (`onlyPhanId` in một phần) | `DeThiPrintView.tsx` |
| BT | `BTPrintView.tsx` |
| Chuyên đề Hình · thẻ Luyện | `bdm/ChuyenDeHinhPrintView.tsx` · `bdm/HinhLuyenIn.tsx` |

- Một bộ máy dàn trang: **paged.js** + `buildPagedCss` / `pageChrome`; khối câu `cauItemParts` → `CauFlow` / `CauColumns` (băng ĐỀ ghép cặp + hàng dòng kẻ rời để ngắt trang đúng — **không** dùng column-count / grid / table, Thùy 03/08). Câu được chảy qua trang (đề Trưng Vương 11 → 7 trang, 19/10).
- **Bỏ dải header ở mọi bản in**, giữ footer (số trang + liên hệ) (Thùy 03/08). "Câu N." luôn cùng dòng đầu với đề (`MathText prefix`, 02/07). Bọc khối bằng `<section>` lồng làm paged.js bỏ trắng trang ⇒ dùng Fragment (25/10).
- **Trang in tự viết (không qua paged.js) — luật cô lập khi in (Thùy 23/11):** phải `createPortal` ra `document.body` và ẩn mọi thứ khác bằng `body > *:not(.bk-print){display:none}`; `.bk-print` đặt `position:static; height:auto; overflow:visible`. **Không** dùng `visibility:hidden` + `position:absolute` khi trang in còn nằm trong modal / màn cuộn — trình duyệt chỉ in vừa khung đó (ra 1 trang). Cách kiểm: dựng PDF thật (Chrome headless `page.pdf()`) với bọc `fixed inset-0 overflow-auto` rồi đếm trang. Áp: `TrangInLyThuyet`, `PhieuGiayYeuTA` (`CSS_IN`). **Không đặt `break-inside:avoid` lên khối có thể dài hơn một trang** (cả mục / cả dạng): trình duyệt đẩy cả khối sang trang sau, để trắng trang trước (24/11 — lý thuyết sau giờ trang 1 trắng); avoid chỉ cho khung nhỏ, tiêu đề dùng `break-after:avoid`.
- **⭐ LUẬT KHỐI NGUYÊN TỬ khi in qua paged.js (Thùy 16/12 — "lỗi khoảng trắng gặp rất nhiều lần, chưa xử dứt điểm"):** khối `break-inside:avoid` (khối không được xé) **CHỈ được chứa phần NGẮN CÓ GIỚI HẠN** — tiêu đề, đỉnh khung, đề + hình + phương án — **KHÔNG BAO GIỜ chứa phần dài không giới hạn: lời giải bản GV, dòng kẻ viết**.
  - **Vì sao:** khối không-xé cao hơn một trang thì không bao giờ đặt vừa ⇒ paged.js đẩy nó sang trang mới, mỗi tầng tiêu đề "dính" phía trước (`break-after:avoid`: Nhóm → đầu card dạng → đỉnh khung) thành **một trang trắng riêng**, rồi vẫn xé khối (có lúc dựng lặp câu). Khối thấp hơn một trang nhưng cao hơn chỗ còn lại ⇒ bỏ trắng nửa trang. Ca gốc: giáo trình "Ôn thi nước rút - Đại số" Buổi 2 bản GV 35 trang, 5 trang trắng / gần trắng — khung "Bài tập tự luyện" (`.pv-bt-dau`) ôm cả câu đầu + lời giải. Sửa ⇒ **26 trang, 0 trang trắng**. Cùng lớp lỗi đã sửa cho `.pv-cau` (07-11, 14/08) rồi tái phát vì một khối bọc MỚI — nên luật này áp cho MỌI khối bọc thêm sau này.
  - **Cách làm:** câu cần tách thì lấy `dau` (đề) / `duoi` (lời giải GV) từ `cauItemParts`; khối không-xé chỉ bọc `dau`, `duoi` + dòng kẻ chảy ngay dưới (`.pv-cau-duoi{break-inside:auto}`) — mẫu: câu đầu cụm trong `CauColumns`.
  - **Lưới an toàn (`timKhoiQuaCao`, `PrintView`):** mọi khối nguyên tử được gắn khoá `data-pva`; dựng xong, khối nào nằm trên ≥ 2 trang (= cao quá một trang) ⇒ gắn `pv-xe` (cho xé) rồi dựng lại (tối đa 2 lượt / 8 giây, chạy trước dò tiêu đề mồ côi). Lưới chỉ là chốt chặn, **không thay luật** — thiết kế khối mới vẫn phải đúng luật. Khối mới thêm vào bản in ⇒ thêm selector vào `KHOI_NT_SEL`.
  - **Còn hở:** băng nhiều cột (`.pv-band`) bản GV vẫn ôm lời giải trong khối nguyên tử (lưới bắt được khi cao quá trang). ET / MT / đề thi chưa gắn lưới (chỉ `PrintView`).
  - **Kiểm trước khi coi là xong** (không kết luận bằng đọc code): `node scripts/in/repro-khoi-nguyen-tu.mjs` (dựng lại lỗi bằng paged.js thật, cũ 9 trang ↔ sửa 6 trang) · `npx vite build && node scripts/in/kiem-in-gv.mjs <id giáo trình> <thư mục>` (độ đầy từng trang bản GV, ⚠ < 45%, xuất PDF) rồi xem ảnh từng trang.
- **Link PDF:** đóng builder / gán lớp ⇒ xếp hàng `linkgen_jobs` → worker Puppeteer mở `PrintJobPage` (`/#pvjob=…`, chờ `__pvState='ready'`) → PDF chữ thật. Sửa tài liệu sau khi đã có link ⇒ phải sinh lại (link cũ không tự đổi). Đo 17/11: 125 việc đang chờ · 5 hỏng.
  - **Máy dựng PDF KHÔNG tự chạy (Thùy 08/12):** `npm run worker` (`worker/index.mjs`) chạy tay trên máy công ty, đọc bản build `dist/` (cần `npm run build` trước); tắt máy / khởi động lại là ngừng, khi đó bấm ↻ chỉ xếp hàng chứ không ai dựng. Đã ngừng mà không ai hay 2 lần: 26/08 → 04/09 và 23/11 → 08/12 (744 tài liệu chờ). Kiểm: lượt `done` gần nhất trong `linkgen_jobs`. Máy chạy một việc một lượt theo `updated_at` tăng dần, khoảng 10 giây / tài liệu.
  - **Đổi KHUÔN IN của một loại tài liệu ⇒ dựng lại link của CẢ loại đó (Thùy 08/12):** đường in trực tiếp (🖨 In · In nhanh) đổi ngay theo code, còn file PDF lưu sẵn (`tai_lieu.file_url`, nút 🔗 Copy link) vẫn là bản cũ. Việc đổi khuôn in chỉ xong khi đã: build bản mới → bật máy dựng → dựng thử 1–2 tài liệu và đọc lại PDF → xếp hàng lại mọi tài liệu loại đó (file cũ bị thay bằng file mới). Ca gốc: bỏ dòng kẻ đề thi + đề cương (§8.2) — 1.388 đề còn PDF có dòng, xếp hàng dựng lại 1.415 đề tối 08/12.
- Kho tài liệu: 🖨 In · ⬇ Tải PDF · In nhanh · Copy link; ✏ Sửa mở **đúng builder theo `ban_do` + nhánh + loại** (sửa 20/10).

## 10. Giao lên app HS · nối ô chấm

### 10.1 Phát hành (snapshot)
- Nút 📱 (Kho tài liệu · Gán lớp · Kho đề thi) → `phatHanhTest(tài liệu, lớp+ngày?, chế độ)` → `bai_test` + `bai_test_cau` **snapshot đề + key một lần**; **1 tài liệu × lớp × ngày × loại = 1 bài** (`uq_bai_test_doc`), phát lại phải xoá bài cũ (test-online §1.2, §5.1).
- Sau đó bài **sống độc lập với kho**: sửa kho không đụng bài đã phát; sửa key sai ⇒ **chấm lại thủ công** có log (`fn_sua_key_va_cham_lai`, `bai_test_cham_lai_log`), không chấm lại ngầm. `bai_test_cau.ma_cau` giữ để truy nguồn + đo theo câu.
- Gán HS = **suy sống** từ ghi danh lớp tại thời điểm, không chụp sĩ số.
- **Hai chế độ cho bài trên lớp** (`giao_trinh`, Thùy 02/10): **Từng phần** (mặc định — chỉ phần đầu mở, GV ▶ phát hành từng phần ở tab Live; bài từ đề mở theo PHẦN của đề, giáo trình thường theo DẠNG) · **Toàn bộ**. Chọn ở nút 📱 của Kho tài liệu. Không có cột "chế độ": trạng thái thật = `bai_test_cau_phat_hanh` / `bai_test_dang_phat_hanh` (`fn_bt_mo_*` / `fn_bt_dong_cau`). ET · BTVN · Kiểm tra luôn mở cả bài.
- **Reveal:** ET = sau khi HS nộp (trừ `khoa_reveal`) · BTVN / giáo trình = ngay từng câu · Kiểm tra = khi GV mở.
- **Cấp 3 — trả lời ngắn hiện đúng form gốc, tô 4 ô (Thùy 08/12, thay phần TLN của luật 20/09):** mọi câu trả lời ngắn của bài thuộc lớp khối 10 · 11 · 12 có đáp số tô được ⇒ `bai_test_cau.kieu_nhap='phieu_4o'` (tấm tô như phiếu của Bộ, §8.4). Luật ở MỘT chỗ: trigger `trg_bai_test_cau_to_o` (BEFORE INSERT, mig `202612081751` + `202612081753`) — mọi đường ghi bài ăn theo, mọi môn; đáp số không tô được ⇒ ô gõ tự do như cũ; bài đã phát hành trước 08/12 giữ nguyên. Phát hành tài liệu (giáo trình · BTVN · ET) **không còn ép TLN cấp 3 sang MCQ** (`onlineFormOf`), GV chọn tay form nào vẫn theo GV. **Câu tự luận cấp 3 chưa đổi:** có form TN đã duyệt ⇒ app hiện MCQ (Thùy 20/09). Bổ trợ · bù · tự luyện vẫn "MCQ trước" (`_kho_snapshot_cau`, `spec-kho-cau-hoi.md`). Khối 9 trở xuống: chỉ bài từ đề thi có tấm tô (§8.4).
- Mã đề trên app ⇒ §2.6. Không xáo ⇒ §2.5.
- Bài không còn tài liệu nguồn (tài liệu bị xoá) ⇒ trigger `_bai_test_mat_phieu_dong` tự đóng bài.
- Màn HS: `LamBai` (BTVN · giáo trình — chấm từng câu) · `LamET` (ET · đề thi — `et_de` trả đề KHÔNG key, `et_nop` chấm ở server) trong `src/screens/hocsinh/HocSinhApp.tsx`. Đo đếm 17/11: `bai_test` ET 58 · giáo trình 67 · BTVN 99 từ trước tới nay.

### 10.2 Nối ô chấm của buổi ↔ câu — KHOÁ TỰ NHIÊN
- Lưới chấm buổi `gami_session_problems(phase et/mt/btvn)` nối câu bằng **`ma_cau`** (mig `0106`, 21/07), **không bằng vị trí**. `problem_no` chỉ là slot nội bộ (được thủng số); số cột hiện = vị trí trong ĐỀ.
  *Bài học 21/07 (ET 5A2):* lưới chụp một lần rồi nối `problem_no ↔ index` ⇒ GV sửa đề, ô gắn sang câu khác **im lặng**; cảnh báo cũ so **số lượng** nên mù.
- Một hàm `syncDocProblems(buổi, phase, câu, đã đóng)` cho ET / MT / BTVN, chạy mỗi lần mở tab chấm: câu còn ⇒ giữ ô + điểm · câu mới ⇒ thêm ô · ô mất câu chưa có điểm ⇒ xoá · ô mất câu đã có điểm ⇒ giữ + cảnh báo; phase đã đóng không dựng lưới. Cảnh báo lệch **so nội dung** (bộ mã câu), không so số.
- **ET / BTVN online → lưới** (`fn_et_online_dong_bo`, 03/09; BTVN 07/09): verdict của câu nộp → ô cùng `ma_cau`; không ghi đè ô chấm tay; không đụng phase đã đóng; HS không trong buổi / câu không có ô ⇒ đếm, không tự thêm. Câu **biến thể mã đề 2/3** quy về câu gốc qua `(bai_test, thu_tu, bien_the=1)` — khoá cấu trúc có chủ ý của snapshot mã đề, không phải nối vị trí hai tập độc lập.
- Nhãn dạng của ô lấy theo câu ở **bản đồ mới** (`fn_bdm_dang_cua_cau`) — không ghi ngược mã cũ (26/10).
- Còn nối vị trí / chưa có mã ⇒ §12 L7. Chấm · đóng phase · Elo ⇒ #10.

## 11. Bảng · hàm · trigger (bản đồ code)

| Phần | DB | Code |
|---|---|---|
| Khuôn tài liệu | `tai_lieu` · `tai_lieu_phan` · `tai_lieu_cau` · `tai_lieu_duyet_log` · `tl_bdm_dem_luu` (số đếm bộ chọn lưu sẵn) · registry view `tl_bdm_{chu_de,chuyen_de,o,nhom,dang_bai}_v` (Toán + KHTN + Lý + Hoá) | `lib/tailieu.ts` (`getTaiLieuFull` · `trichXuatBuoi` · `renumberBuoiLop` · `copyBuoiBdm` · `khoCuaMon`) · `lib/tailieuBdm.ts` · `lib/mon.ts` |
| Builder bản đồ mới | `fn_tl_bdm_cay_chon` · `_cau` · `_goi_y` · `_dat_buoi` · `_dat_cau` · `_noi_dung` · `_copy_buoi` · `_chuyen_luu_tru` · `_on_tap_ung_vien` · `_trich_buoi` · `_trich_btvn` · `_btvn_khung` · `_dat_cau_lui` · `_lui_goi_y(_buoi)` · `_bo_phan_lui` · nội bộ `_tl_bdm_*` (`_cau_vi_tri` · `_cau_da_dung` · `_so_lan_dung` · `_ghi_cau` · `_kiem_buoi` · `_phan_cua_buoi` · `_buoi_truoc`…) | `bdm/BuilderBanDoMoi` · `BoChonNhom` · `ChonCauBdm` · `GanLopBdm` · `BtvnOnTapBdm` · `GiaoTrinhBdmScreen` |
| Hình | `fn_tl_hh_*` (Học) · `fn_tl_hl_*` (Luyện) · `fn_tl_hinh_trich_buoi` · `_tl_hh_goi_y_nguyen_bai` · `_tl_hl_xep` | `bdm/ChuyenDeHinhBuilder` · `lib/chuyenDeHinh.ts` · `lib/kho/hinhGiaoTrinh.ts` |
| ET | `fn_tl_bdm_et_de_xuat` · `fn_tl_bdm_et_ma_de` · `fn_tl_bdm_et_vi_tri` · trigger `_et_khong_tron_ban_do` | `bdm/ETBdmEditor` · `ETScreen` (cũ) · `ETPrintView` · `lib/made.ts` (cũ) |
| MT | `fn_mt_nhan_ban` · `fn_mt_ds_kho_cau` · `fn_mt_goi_y_ds` · `fn_mt_ds_chu_de` · `_mt_khung_tinh` (+ chấm / kết quả `fn_mt_*` → #10) | `MTScreen` · `MTPrintView` · `ChonCauDsKho` · `lib/mt.ts` |
| Sổ tay bài tập | `fn_so_tay_tao` · `fn_so_tay_ds` · `fn_so_tay_them` · `fn_so_tay_cua_cau` (+ `fn_de_thi_cau` dùng chung) · index `tai_lieu_so_tay_idx` | `SoTayBaiTapScreen` · `components/SoTayDay` · `lib/sotayBaiTap.ts` · `KhoDeThi` (`DeThiSoan` chế độ sổ tay) · `DeThiPrintView` |
| Đề thi | `fn_de_thi_*` (16) · `_de_thi_*` (8) · `_et_cham` · `et_de` · `et_nop` · trigger `_trg_tai_lieu_duyet_log` · `_trg_de_thi_dien_dang` (trên bảng kho) | `KhoDeThi` (`DeThiSoan`) · `DuyetDeThi` · `DeThiPrintView` · `lib/dethi.ts` |
| Phát hành / app | `bai_test` · `bai_test_cau` · `bai_lam` · `bai_lam_cau` · `bai_test_cau_phat_hanh(_log)` · `bai_test_dang_phat_hanh` · `fn_bt_*` (7) · `resolve_bien_the` · `han_nop_bai_test` · trigger `_bai_test_mat_phieu_dong` · `fn_bt_tu_phat_hanh_dang1` · `_trg_bai_lam_thi` · `_trg_bai_lam_cau_thi` · `trg_bai_test_cau_to_o` (tô 4 ô khối 10–12) | `lib/testonline.ts` (`phatHanhTest`) · `hocsinh/HocSinhApp.tsx` (`LamBai` · `LamET`) |
| Nối ô chấm | `gami_session_problems` (UNIQUE `buoi_hoc_id, phase, problem_no`) · `fn_et_online_dong_bo` · `fn_bdm_dang_cua_cau` | `lib/gami.ts` (`syncDocProblems`) |
| In | `linkgen_jobs` | `PrintView` · `bkPrint` · `PrintJobPage` · `lib/linkgen.ts` · `KhoTaiLieuScreen` |

**Trigger trên bảng tài liệu (hidden code — đọc trước khi sửa):**

| Bảng | Trigger | Làm gì |
|---|---|---|
| `tai_lieu` | `trg_et_khong_tron_ban_do` (BEFORE I/U) | chặn ET cũ + ET mới cùng lớp + ngày + nhánh |
| `tai_lieu` | `trg_de_test_chi_nguon_mt` (BEFORE I/U) | đề test đầu vào phải sinh từ một MT |
| `tai_lieu` | `trg_gtt_theo_ngay_day` (AFTER I/U) | gán buổi ⇒ dời liên kết ca giáo trình tuần (`spec-van-hanh-tuan` §3.4) |
| `tai_lieu` | `trg_tai_lieu_duyet_log` (AFTER U) | đổi `duyet_at` ⇒ ghi `tai_lieu_duyet_log` |
| `tai_lieu` | `trg_tl_dong_bo_cau_hinh_in` (AFTER U) | đổi 6 khoá in ở gốc ⇒ chép sang bản chép `giao_trinh_buoi` / `btvn` + bump `updated_at` |
| `bai_test` | `trg_bai_test_mat_phieu_dong` | mất tài liệu nguồn ⇒ đóng bài |
| `bai_test_cau` | `tg_bt_dang_ph_auto_dang1` | bài trên lớp (không từ đề, không ca online) ⇒ tự mở dạng của câu 1 |
| `bai_lam` / `bai_lam_cau` | `trg_bai_lam_thi` / `trg_bai_lam_cau_thi` | luật chế độ thi (§8.4) |
| đo | `trg_mastery_ban_*` (cấp câu lệnh) trên `bai_lam*` · `bai_test_cau` · `gami_session_problems` | đánh bẩn mastery (`spec-mastery` §7) |

**`tai_lieu_phan` và `tai_lieu_cau` không có trigger nào** (17/11) ⇒ mọi luật nội dung (không trùng trong buổi, bump `updated_at`) nằm ở RPC ghi; ghi thẳng PostgREST (RLS `la_thanh_vien()` cho phép ALL) là đi vòng luật.
**Ràng buộc:** `tai_lieu.ban_do` CHECK `cu|moi` · `tai_lieu_phan.lui_bac` CHECK 1|2 · `uq_tai_lieu_van_hanh` · `uq_bai_test_doc` · `bai_test.loai` CHECK 14 giá trị · `bai_test_cau.kieu_nhap` CHECK `phieu_4o` · `gami_session_problems.phase` CHECK `ingame|et|mt|btvn`.

## 12. Thùy chốt 17/11 + lệch phát hiện

**THÙY CHỐT (17/11) — quyết định thắng mọi dòng "đề xuất" trong bảng lệch bên dưới:**
| # | Quyết định | Tình trạng |
|---|---|---|
| L3 | **Chống lặp: KHÔNG cấm.** Chọn tay câu đã dùng ⇒ chỉ hiện cờ. **Gợi ý câu thì tránh tài liệu của buổi gần nhất** (và, như cũ, không trùng trong buổi). | luật; gợi ý ở DB (`fn_tl_bdm_goi_y`) chưa sửa — làm khi có lệnh |
| L4 | **Mã đề: theo luật mới HẾT** (MT cũng dùng luật của ET mới, một nguồn ở DB `fn_tl_bdm_et_ma_de`). **Luật vẫn ưu tiên CLONE đầu tiên** (câu cùng gốc–clone trước, rồi mới tới câu khác cùng dạng bài). | luật; MT chưa chuyển — làm khi có lệnh |
| L5 | Phát hành bài + chấm trên app chuyển xuống DB (so cũ–mới 30 bài thật, deploy ERP + app HS cùng lúc). | OK — chưa làm |
| L9 | Builder + ET bản đồ cũ: **khoá, chỉ xem / in**; giáo trình cũ còn dùng (5A, KHTN 7K–9K) chuyển sang bản lưu trữ. | OK — chưa làm |
| L10 | Giáo trình cũ chưa chuyển: **để nguyên làm lịch sử.** | chốt |
| L11 | **MỘT BUỔI CHỈ MỘT ET** (Thùy: "sao lại có chuyện 1 buổi 2 ET… do làm lỗi"). Gốc lỗi đã tìm: hai lượt lưu chồng nhau ở màn ET mới cùng tạo mới (4 buổi 03–13/11, hai bản giống hệt cách nhau 1–2 giây; 23 cặp cũ hơn ở ET bản đồ cũ cùng kiểu). | ✅ vá client (`ETBdmEditor`: một lượt lưu tại một thời điểm + tạo mới mà buổi đã có ET ⇒ dừng) + ✅ unique index DB `tai_lieu_et_moi_mot_buoi_uidx` (mọi ET bản đồ mới, không mốc ngày — mig `202611172018`). ✅ 4 bản trùng tháng 11 đã xoá (Thùy gật; xoá bản tạo TRƯỚC — bản sau là bản đang dùng; bản chép `_luu-tru/du-lieu/et-trung-thang-11-17-11.json`). 23 cặp ET bản đồ cũ để nguyên. |
| L12 | ~27 đề duyệt trước 20/10: chạy lại `fn_de_thi_duyet` một lượt, đếm trước. | OK — chưa làm |
| L13 | Kiểm tra / thư viện đề luyện (P4): giữ "chưa làm". | chốt |

**Việc kỹ thuật (Thùy 17/11: "7 việc kĩ thuật kia m xử lý đi"):**
| # | Kết quả |
|---|---|
| L1 | ✅ mig `202611172006`: CHECK `tai_lieu.loai` (10 giá trị) + `tai_lieu_phan.loai_phan` (14 đang có + `lt_chuyen_de`). Thêm loại mới ⇒ migration nới CHECK. |
| L2 | ✅ mig `202611172006`: trigger `trg_chan_xoa_cau_dang_dung` (BEFORE DELETE) trên 8 bảng `*_cau_hoi` — chặn xoá cứng câu còn ở `tai_lieu_cau` / `bai_test_cau` / `gami_session_problems`; xoá mềm không ảnh hưởng. Đã thử: chặn đúng. 2 tham chiếu chết cũ giữ nguyên. |
| L6 | Không sửa — gỡ cùng builder cũ (L9). |
| L7 | **Đo lại 17/11: nhận định của nháp SAI một phần** — 129/129 ô MT Hình ĐỀU có khoá thật (`hinh_baitoan_id` / `hinh_y_id`), điểm gắn đúng bài theo khoá. Chỉ còn **số thứ tự ô** (`problem_no`) xếp theo "hàng Hình thứ k ↔ nhãn bắt đầu bằng k" (`thuTuMTTheoDe`) ⇒ đổi thứ tự hàng Hình sau khi gán có thể lệch SỐ hiển thị, không lệch đo. Không sửa đợt này. 12 ô BTVN không mã: chưa soi. |
| L8 | Giữ (ghi nhận). |
| L14 | **Đã đúng từ 16/11** — `fn_tl_bdm_copy_buoi` có `anhPhaiByCau` trong danh sách khoá chép; nháp ghi nhầm. Không làm gì. |
| L15 | ✅ thẻ mã câu dùng chung `MaCau` thêm cờ "đã vào kho rác" (giáo trình cũ + mới; chỉ cảnh báo). Màn ET mới không dùng `MaCau` — chưa có cờ. Chờ deploy ERP. |

### Bảng lệch gốc (đối chiếu 17/11 — cột "đề xuất" là trước khi Thùy chốt)

| # | Lệch (nguồn ↔ hiện trạng 17/11) | Câu hỏi | Đề xuất CTO |
|---|---|---|---|
| L1 | `tai_lieu.loai` (10 giá trị) và `tai_lieu_phan.loai_phan` (14 giá trị) **không có CHECK** — trái CLAUDE §2.1 (cột loại phải có CHECK) | — (kỹ thuật) | CTO tự thêm CHECK đúng tập giá trị đang có, một migration, thử qua REST |
| L2 | `spec-de-thi` §3.3 hứa **trigger chặn xoá cứng** câu đang nằm trong đề — DB **không có**; chỉ client `xoaVinhVienCau` chặn, RLS cho xoá. Có 2 tham chiếu chết thật (`DCDEMO…` ở 1 ET, `DC0000…` ở 1 giáo trình buổi) | — (kỹ thuật) + có dọn 2 dòng chết không | Trigger BEFORE DELETE trên 8 bảng kho: chặn khi `ma_cau` còn ở `tai_lieu_cau` / `bai_test_cau` / `gami_session_problems`. 2 dòng chết: **giữ, ghi chú** (không đoán câu thay) |
| L3 | Chống trùng: builder cũ chặn **cả giáo trình** (Thùy 02/07); builder mới chỉ chặn **trong buổi** ⇒ 176 cặp câu lặp giữa các buổi của giáo trình đang dùng | Phạm vi chống trùng của giáo trình mới là buổi hay cả giáo trình? | **Gợi ý né cả giáo trình** (đúng luật 02/07, cùng tinh thần "luyện lại không trùng chỗ nào"); **chọn tay** câu đã có ở buổi khác ⇒ hiện cờ "đã dùng ở Buổi N", không chặn |
| L4 | Mã đề hai luật: ET mới = cùng **dạng bài**, ưu tiên cùng gốc (DB, 04/11); ET cũ + **MT** = cùng **cụm** cứng (client `made.ts`). MT K12 đo 13/11: TN đề 2/3 dùng lại câu gốc vì "hết câu cùng dạng + cụm" | MT dùng luật mã đề của ET mới? | **Có** — MT gọi `fn_tl_bdm_et_ma_de` (một nguồn ở DB, §2.0); `made.ts` chỉ còn cho tài liệu cũ, gỡ khi bỏ builder cũ |
| L5 | `phatHanhTest` **snapshot ở client** và `LamBai` **chấm ở client rồi ghi** `bai_lam_cau.verdict` (BTVN · giáo trình) — trái §2.0; `spec-de-thi` §6.1 đã ghi "bắt buộc RPC" | Cho làm khi nào (phải deploy cùng lúc ERP + app HS)? | RPC `fn_bt_phat_hanh(tài liệu, lớp, ngày, chế độ)` + chấm ở DB (dùng `_et_cham`); so cũ–mới trên 30 bài thật trước khi đổi; làm sau đợt hiệu năng, một lượt deploy |
| L6 | Gợi ý câu bản đồ cũ (`tailieu.ts` `autoSuggest*`) và `made.ts` tính ở client | — | Không sửa; gỡ cùng builder cũ (L9) |
| L7 | Còn nối **vị trí**: MT hàng Hình — 129 ô chỉ có `hinh_nhan`, khớp "hàng Hình thứ k ↔ ô `hinh_nhan` bắt đầu bằng k" (`_mt_khung_tinh`, `thuTuMTTheoDe`) — sửa thứ tự hàng Hình sau khi chấm là gắn nhầm im lặng. Ô ET không mã 1.394 (trước 21/07, 0 trong 30 ngày) · ô BTVN không mã 12 trong 30 ngày | — (kỹ thuật) | Ghi khoá `HINH:<uuid>#<ý>` vào ô MT Hình, khớp theo khoá; soi 12 ô BTVN; ô cũ trước 21/07 để nguyên (§1.5 — không đoán) |
| L8 | Số hiển thị đang **lưu**: `tai_lieu.stt_lop` + "Buổi N" viết vào tiêu đề bản chép (CLAUDE §2: số thứ tự chỉ suy) | — | **Giữ** (không làm khoá, không FK; đổi sẽ đụng in + app PH) — ghi để biết |
| L9 | Lá giáo trình / ET cũ gỡ 04/11, nhưng 14 ngày qua vẫn có 3 bản gán từ giáo trình cũ (Toán K5 "Giáo trình 5A" · KHTN K7) và 9 ET bản cũ (1 Toán · 8 KHTN) | Khoá hẳn builder cũ thành chỉ xem / in? | **Có**: chuyển nốt giáo trình cũ còn dùng (5A, KHTN 7K–9K) sang bản lưu trữ như 28/10; builder cũ + ET cũ chỉ xem / in / nhân bản sang bản đồ mới |
| L10 | B6 bước 5 "chuyển 87 giáo trình cũ": đã chuyển 29 (DB còn 27 bản lưu trữ); 71 Toán + 26 KHTN giáo trình cũ chưa chuyển (gồm HGT · Hình · KHTN cũ — "đợt 2") | Chuyển nốt hay để nguyên làm lịch sử? | **Để nguyên** (đo đi theo câu, bản chép theo ngày không cần chuyển); chỉ chuyển cái còn dùng (L9) |
| L11 | ET không có ràng buộc một bản / buổi: 27 cặp (lớp, ngày) có ≥ 2 ET (6 trong 30 ngày) — vụ 7S2 13/07, 11A1 21/10 (lưới khớp bản thứ nhất). ET mới gộp 3 nhánh vào một tài liệu | Từ nay 1 ET / (lớp, ngày)? | **Có** với ET mới (unique `lop_id, ngay` khi `loai='et' and ban_do='moi'`); ET cũ chia nhánh để nguyên |
| L12 | ~27 đề duyệt **trước 20/10** (luật cũ) — câu chưa dạng của chúng chưa được đóng dấu duyệt (HANDOFF "chờ Thùy") | Chạy lại `fn_de_thi_duyet` cho các đề đó hay để team bấm "Duyệt lại"? | **Chạy lại một lượt** (chỉ đóng dấu nội dung, không đổi dạng), ROLLBACK đếm trước |
| L13 | Kiểm tra (`fn_de_thi_mo`) build 27/09: **0 lượt**; P4 thư viện đề chưa build (`de_thi_luyen` chưa có trong CHECK); `spec-de-thi` §6.3 còn ghi "loại `else 'btvn'` lọt mastery" — đã hết đúng (mastery dùng danh sách cho phép, `spec-mastery` §2) | Giữ P4 trong lộ trình? | Giữ "chưa làm", không build tới khi Thùy mở; mở thì thêm loại vào CHECK + quyết tường minh test hay luyện |
| L14 | `fn_tl_bdm_copy_buoi` không chép `anhPhaiByCau` (ảnh bên phải) — Đại lẫn Hình (16/11) | — (kỹ thuật) | CTO sửa, migration nhỏ |
| L15 | 2.377 dòng tài liệu trỏ câu đã vào kho rác — resolve được (đúng luật), nhưng builder không báo; Kho đề thi thì có cờ | — | Builder + ET hiện cờ "câu đã vào kho rác" như Kho đề thi (chỉ cảnh báo) |

Không lệch (đã kiểm): không trùng câu trong một buổi ở giáo trình đang dùng · bump `updated_at` đủ · cột `cum` của gợi ý = họ gốc–clone (khớp Thùy 04/11) · 69/69 giáo trình đang dùng có lớp, 0 lớp hai giáo trình cùng nhánh.

## 13. Khi Thùy duyệt

- Chuyển `_luu-tru/` (git mv): **`spec-builder-ban-do-moi.md`** (trọn) · **`spec-de-thi.md`** (§0–§4 đã ở `spec-kho-cau-hoi` §11, §5–§10.10 ở đây — hết phần còn sống).
- `SPEC-INDEX.md`: bảng A dòng #4 → ✅; bảng B thêm 2 dòng (`spec-builder-ban-do-moi` → `spec-builder.md` · `spec-de-thi` → `spec-kho-cau-hoi` §11 + `spec-builder.md` §8). `spec-kho-cau-hoi.md` dòng trạng thái bỏ "`spec-de-thi.md` phần màn/duyệt/thi → chờ #4".
- `CLAUDE.md` §7: thêm dòng `spec-builder.md` (đọc trước khi sửa builder / ET / MT / giáo trình / Kho đề thi / in / phát hành), bỏ dòng trỏ `spec-builder-ban-do-moi`, `spec-de-thi` nếu có; giữ dòng memory "Dùng lại module sẵn" trỏ §2.8.
- Câu Thùy chốt ở §12 ⇒ ghi vào đúng mục (§2.4 · §2.6 · §3.6 · §4 · §8.4), bảng §12 chỉ còn trạng thái.
