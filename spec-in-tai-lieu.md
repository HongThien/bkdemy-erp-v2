# spec-in-tai-lieu.md — Quy tắc DỰNG & IN tài liệu

> **Lập 16/12/2026** (Thùy: *"Có 1 cái spec riêng về quy tắc dựng tài liệu chưa. Chưa có thì làm đi"*). Đây là bản GOM: mọi luật dưới đây đã được Thùy chốt ở từng lần
> (ngày ghi cạnh luật), trước nằm rải ở `spec-builder.md` §9, `spec-bo-tro.md` §7.2, `spec-luyen-de.md` §6.5, `spec-ban-do-toan.md` §8.3, `spec-so-tay-kien-thuc.md` §5
> và trong chú thích code của các màn in. **Không có luật mới nào trong lần gom này.**
>
> **ĐỌC BẮT BUỘC trước khi:** sửa bất kỳ màn in nào (`*PrintView.tsx`, `HinhLuyenIn`, `PhieuBaiTapIn`, `PhieuGiayYeuTA`, `TrangInLyThuyet`) · thêm khối / lớp CSS vào bản in ·
> thêm loại tài liệu mới cần in · đổi khuôn in một loại tài liệu · xử lý báo lỗi "trang trắng / tự sang trang / mất câu / chỉ in được trang 1".
>
> **Luật trình bày, ngắt trang, bộ máy in MỚI chỉ ghi vào file này.** Spec khác chỉ trỏ về đây.

---

## 0. Phạm vi — spec nào giữ gì

| Câu hỏi | Spec giữ luật |
|---|---|
| Tài liệu gồm câu nào, thứ tự, mã đề, chọn câu, gợi ý, cấu hình từng câu được lưu ở đâu | `spec-builder.md` (§2.5–§2.8, §3–§8) |
| Bài bổ trợ in giấy chọn câu loại nào | `spec-bo-tro.md` §6, §7.2 · `spec-kho-cau-hoi.md` §3.6 · `spec-luyen-de.md` §6.5 |
| Chữ / công thức / lời giải hiển thị thế nào (MathText, KaTeX, in đậm tự động, lời giải hai phần, khuôn Bước) | `spec-kho-cau-hoi.md` §12 |
| Lời giải viết thế nào (nội dung) | `spec-giai-bai.md` |
| Thẻ lý thuyết `##ĐN/ĐL/TC/CY/PP/VD`, parser | `spec-ban-do-toan.md` §8 |
| Sổ tay kiến thức bản HTML / PDF chuẩn (quy trình soạn, luật lời giải) | `spec-so-tay-kien-thuc.md` |
| Báo cáo học kì PDF gửi Zalo | `spec-app-ph.md` §6 |
| **Mọi thứ còn lại về BẢN IN:** bộ máy dựng trang, ngắt trang, khối, đầu phiếu, dòng kẻ, hình trên giấy, bản GV, link PDF, cách kiểm | **file này** |

---

## 1. Danh mục bản in

| Tài liệu | Màn in | Bộ máy | Luật riêng |
|---|---|---|---|
| Giáo trình · buổi (nhánh `DocBdm` theo `ban_do`) · đề gán buổi (`itemsTheoDe`) | `tailieu/PrintView.tsx` | paged.js | §5.2 |
| BTVN | `PrintView.tsx` (scope `btvn`) | paged.js | §5.3 |
| Chuyên đề Đại · HGT (+ mục kiến thức) | `PrintView.tsx` (`pv-doc-cd`) | paged.js | §5.6 |
| ET · bổ trợ sau giờ (luyện + test, qua `InSauGioET`) | `tailieu/ETPrintView.tsx` | paged.js | §5.4 |
| MT · đề test đầu vào (sinh từ MT) | `tailieu/MTPrintView.tsx` | paged.js | §5.5 |
| Đề thi · đề cương · Sổ tay bài tập (`onlyPhanId` in một phần) | `tailieu/DeThiPrintView.tsx` | paged.js | §5.7, §5.8 |
| BT "Tài liệu bổ trợ" (luồng cũ, gán theo HS) | `tailieu/BTPrintView.tsx` | paged.js | — |
| Hình khuôn mô hình (giáo trình · ET · BTVN Hình) | `kho/hinh/HinhPrintView.tsx` | paged.js | §5.11 |
| Chuyên đề Hình · chuỗi bài Hình–Luyện · thẻ Luyện trong giáo trình | `bdm/ChuyenDeHinhPrintView.tsx` · `kho/hinh/ChuoiHinhPrintView.tsx` · `bdm/HinhLuyenIn.tsx` | paged.js | §5.11 |
| Lý thuyết sau giờ (📘) · phiếu giấy bổ trợ yếu · phiếu bài tập bổ trợ (§6.5 luyện đề) | `ta/SauGioCa.tsx` (`TrangInLyThuyet`) · `ta/PhieuGiayYeuTA.tsx` · `botro/PhieuBaiTapIn.tsx` | **trang tự viết** (in thẳng của trình duyệt) | §3.9, §5.10 |
| Sổ tay kiến thức bản chuẩn | `scripts/so-tay/xem.mjs` → HTML → `scripts/so-tay/xuat-pdf.mjs` | Puppeteer `page.pdf()` | §5.9 |
| Báo cáo học kì PDF | `scripts/bao-cao-ky/dung-pdf.mjs` | Puppeteer | `spec-app-ph.md` |

Loại tài liệu mới cần in ⇒ **dùng lại một màn ở bảng trên** (đề thi / sổ tay đã đi chung `DeThiPrintView`), không đẻ màn in thứ mười.

---

## 2. Bộ máy dựng trang (paged.js)

- **Một bộ máy:** paged.js 0.4.3 (`Previewer`) + `buildPagedCss` / `pageChrome` / `CHROME_CSS` (`PrintView.tsx`). Khối câu dựng bằng `cauItemParts` → `CauFlow` / `CauColumns` / `itemsGomY` / `itemsTheoDe` — màn in mới dùng lại, không tự dựng khối câu (`spec-builder.md` §2.8).
- **Thứ tự một lượt dựng** (mẫu `PrintView.tsx`, màn khác bám theo):
  1. CSS khung trang scope theo đúng container của lượt (`pv-scope-N`) — hai bản in mở cùng lúc không đè CSS nhau; container cũ huỷ an toàn khi lượt mới chạy (race-safe; StrictMode ⇒ hoãn một nhịp, `HinhPrintView`).
  2. **Chờ phông** (`document.fonts.ready` — KaTeX, Times, Noto Sans) **và chờ ẢNH tải xong** trước khi paged.js đo — thiếu ⇒ đo sai chiều cao ⇒ trống trang 1 (08-19, "BTVN 4A1 trống trang 1").
  3. `Previewer.preview()`.
  4. Hậu kỳ tự chữa (§4).
  5. Watchdog **30 giây**: quá hạn ⇒ báo lỗi, không treo màn.
- **In = in thẳng của trình duyệt** (`printWithFilename`), tên file đặt sẵn. **Cấm html2canvas** (07-11 — rám chữ, nhân bản trang sau 3 lần vá; PDF phải là chữ thật).
- **Đầu / chân trang:** BỎ HẲN dải header/footer sóng cũ ở MỌI tài liệu (08-08, 08-19 — đề thi và BT từng bị sót). Thương hiệu nằm trong THÂN: đầu phiếu kiểu BK (§5.1). Chân trang chỉ số trang + liên hệ.
- **Link PDF** (§6) dựng lại đúng màn in này qua `PrintJobPage` — không có khuôn in thứ hai cho link.

---

## 3. Luật NGẮT TRANG

paged.js có ba hành vi gây gần hết lỗi in: (a) khối không-xé cao hơn chỗ còn lại ⇒ đẩy nguyên khối sang trang sau, bỏ trắng phần dưới; (b) `break-after:avoid` chỉ xét **phần tử liền sau cùng cấp**, lồng sâu là bị bỏ qua; (c) xé một hộp bọc lồng lớn thì dựng dở, bỏ trắng, dựng lại. Mọi luật dưới đây né ba hành vi đó.

### 3.1 ⭐⭐ LUẬT KHỐI NGUYÊN TỬ (Thùy 16/12)
- Khối `break-inside:avoid` **CHỈ được chứa phần NGẮN CÓ GIỚI HẠN** — tiêu đề, đỉnh khung, đề + hình + phương án. **KHÔNG BAO GIỜ chứa phần dài không giới hạn: lời giải bản GV, dòng kẻ viết, cả mục, cả dạng, cả bài nhiều ý kèm lời giải.**
- **Vì sao:** khối không-xé cao hơn một trang không bao giờ đặt vừa ⇒ paged.js đẩy nó sang trang mới, mỗi tầng tiêu đề "dính" phía trước (Nhóm → đầu card dạng → đỉnh khung) thành **một trang trắng riêng**, rồi vẫn xé khối (có lúc lặp câu). Khối thấp hơn một trang nhưng cao hơn chỗ còn lại ⇒ bỏ trắng nửa trang.
  Ca gốc: "Ôn thi nước rút - Đại số" Buổi 2 bản GV 35 trang, 5 trang trắng / gần trắng — khung "Bài tập tự luyện" (`.pv-bt-dau`) ôm câu đầu + lời giải. Sửa ⇒ **26 trang, 0 trang trắng**. Cùng lớp lỗi đã sửa cho `.pv-cau` (07-11, 14/08) rồi tái phát vì một khối bọc MỚI ⇒ luật áp cho MỌI khối bọc thêm sau này.
- **Cách làm:** câu cần tách thì lấy `dau` (đề) / `duoi` (lời giải GV) từ `cauItemParts`; khối không-xé chỉ bọc `dau`, còn `duoi` + dòng kẻ chảy ngay dưới (`.pv-cau-duoi{break-inside:auto}`). Mẫu: câu đầu cụm trong `CauColumns`.
- Khối nguyên tử mới thêm vào bản in ⇒ thêm selector vào `KHOI_NT_SEL` (`PrintView.tsx`) để lưới an toàn (§4) thấy nó.

### 3.2 Không hộp bọc lồng quanh nhiều khối
- Nhóm card, phần BTVN, phần đề… bọc bằng **`Fragment`, KHÔNG `<div>` / `<section>`** (14/08 GT 8S1 "chèn trang trắng + lặp nội dung"; 25/10 BTVN "trang đầu còn bị trống"). Đã loại trừ từng nghi phạm CSS khác — bỏ lớp bọc là hết. **Đừng đổi ngược về `<div>` "cho gọn".**
- Không thêm `break-after:page/avoid` vào masthead để "chữa" trang trắng — chỉ dời chỗ lãng phí (08-08).

### 3.3 Không `overflow:hidden` trên khối chứa nội dung
- paged.js coi hộp `overflow:hidden` là KHÔNG tách được ⇒ nguyên card nhảy trang (`.gtbk-card`; `.pv-bkh-student` 08-19). Bo góc dùng `border-radius`, không cần clip.

### 3.4 Bố cục cột
- **Cấm `column-count` / CSS grid / `<table>` cho bố cục câu** (paged.js treo — 07-05, Thùy 03/08). Hai cột = **băng ĐỀ** (`.pv-band`, flex, avoid, cân chiều cao) + **từng hàng dòng kẻ rời** (`.pv-lrow`) ⇒ ngắt được giữa các dòng kẻ, dòng kẻ hai cột bắt đầu ngang nhau.
- Lưới `--pitch` (7,5 mm): line-height chữ = một dòng kẻ ⇒ dòng thẳng lưới (rủi ro đã biết: một dòng công thức cao hơn `--pitch` đội lưới ở dòng đó).
- Hình bên phải đề = `DeVaHinh` (div/flex). Có lời giải theo ý ⇒ truyền `sau` (lời giải nằm DƯỚI cả khối đề + hình), không để lời giải trong cột trái (07/12 — cột trái dài vài trang, hình bị đẩy xuống cuối bài).

### 3.5 Câu chảy qua trang
- `.pv-cau` mặc định avoid; **mọi nơi câu có thể dài (bài nhiều ý, dòng kẻ, lời giải) phải cho chảy:** `.pv-et .pv-cau` · `.pv-mt .pv-cau` · `.pv-dethi .pv-cau` · `.gtbk-card-body .pv-cau` · `.pv-btvn .pv-cau` = `break-inside:auto`. Phần con tự giữ khối: phương án TN (`.pv-opts`), dòng Đ-S, cặp dòng kẻ (`.pv-wpair`, `.hp-wline`), hình.
  (19/10 đề GKI Trưng Vương: câu 199–246 mm nhảy cả câu, bỏ trống 120–257 mm ⇒ cho chảy: 11 → 7 trang.)
- Đề thi: **đừng** thêm `.pv-math:first-child{break-after:avoid}` như ET/MT — đo cùng đề, có dòng đó thì cả Phần 1 sang trang 2.
- Khối Hình trong MT (`.pv-mt-hinh` → `.hp-de` → `.hp-khoi-de` → `.hp-ke`) ép tường minh `break-inside:auto` (02/10 — 40 dòng chỉ hiện ~10).
- Đừng đổi `.pv-write` thành avoid nguyên khối (07-11 — nhảy cả câu).

### 3.6 Tiêu đề dính nội dung
- Tiêu đề / đầu khung **không được là phần tử riêng trông vào `break-after:avoid`** khi nội dung sau nó lồng sâu — **gộp đầu khung + nội dung đầu tiên vào MỘT khối avoid** (nội dung đầu tiên phải NGẮN — §3.1). Áp: đầu khung lý thuyết, khung "Bài tập tự luyện", đầu bài nhiều ý.
- Bài nhiều ý = MỘT khối như câu thường (lời dẫn + các ý trái, hình phải, dòng kẻ sau cả bài) — không tách lời dẫn và từng ý thành khối rời (15/11 GT 8S0 bỏ trắng ~2/3 trang).

### 3.7 Lý thuyết
- Mỗi khối lý thuyết (`.pv-blk`, tách nhau bởi dòng trống) avoid; khối dài hơn `LT_BLK_MAX = 3` dòng **chẻ tiếp theo từng dòng** thành khối ngắn (ngắt trong lòng một `.pv-blk` thì paged.js bỏ phí nốt trang — 8S1); dòng đầu khối dài dính dòng sau (`.pv-blk-keep`). `##PP` quá một trang thì vỡ giữa các BƯỚC (`spec-ban-do-toan.md` §8.3).

### 3.8 Ngắt trang CỐ Ý
- Mỗi mã đề / phiếu HS bắt đầu ở **trang lẻ** (`.pv-de-recto`, `.pv-hs-recto` `break-before:right`, `bkPrint.tsx`) — in 2 mặt không dính nhau; trang trắng đệm trước nó là đúng (Thùy xác nhận "chuẩn").
- BTVN là phiếu riêng (`.pv-btvn{break-before:page}`). Mỗi em một phiếu ⇒ sang trang giữa các em.
- Chuyên đề KHÔNG ngắt trang mỗi chủ đề / nhóm (10/12, 11/12).
- Không ép ngắt trang nào khác bằng CSS cố định; tiêu đề kẹt cuối trang do hậu kỳ xử (§4).

### 3.9 Trang in tự viết (không qua paged.js) — luật cô lập (Thùy 23/11)
- `createPortal(…, document.body)` + `@media print { body > *:not(.bk-print){display:none} .bk-print{position:static; height:auto; overflow:visible} }`.
- **Cấm `visibility:hidden` + `position:absolute`** để cô lập khi trang in còn nằm trong modal / màn cuộn — trình duyệt chỉ in vừa khung đó (TA báo "chỉ in được trang 1").
- Không `break-inside:avoid` lên khối có thể dài hơn một trang (cả mục / cả dạng) — 24/11 lý thuyết sau giờ trang 1 trắng; avoid chỉ cho khung nhỏ, tiêu đề dùng `break-after:avoid`.
- Áp: `TrangInLyThuyet`, `PhieuGiayYeuTA` (`CSS_IN`), `PhieuBaiTapIn`.

---

## 4. Hậu kỳ tự chữa (sau khi paged.js dựng)

Lưới an toàn bắt lỗi ENGINE và lỗi thiết kế lọt lưới. **Lưới không thay luật §3** — thiết kế khối mới vẫn phải đúng luật.

| Thứ tự | Hàm | Bắt gì | Cách chữa | Ngân sách | Ở đâu |
|---|---|---|---|---|---|
| 1 | `pruneGhostBlankPages` | trang trắng paged.js dựng dở giữa chừng (08-18 "ET 12A1 trang 2 trắng") | xoá trang trắng KHÔNG đứng ngay trước một đầu phiếu `.pv-bkh` mới; trang chỉ có dòng kẻ / ảnh / ô vẽ / svg **không** là trang trắng (30/10 — từng xoá mất 30 dòng kẻ); trang trắng cuối luôn giữ; cập nhật lại tổng số trang | — | PrintView · ET · MT |
| 2 | `timKhoiQuaCao` | khối nguyên tử nằm trên ≥ 2 trang (= cao quá một trang) | gắn `pv-xe` (cho xé) rồi dựng lại | 2 lượt / 8 s | PrintView |
| 3 | `timTieuDeMoCoi` + `epNgatTruocTieuDe` | tiêu đề (`.pv-h-lt`, `.gtbk-card-head`, `.pv-cd-h`) kẹt cuối trang (24/11 GT 6S1: 14/36 trang) | gắn `.pv-ngat` (ngắt trước) rồi dựng lại | 4 lượt / 10 s | PrintView |
| 4 | cứu đuôi | paged.js báo "Layout repeated" rồi bỏ luôn phần đuôi — không lỗi, chỉ thiếu câu (08/12 GT 10B1 14 → 11 trang) | so số `.pv-cau-no` nguồn ↔ bản dựng; thiếu ⇒ ép ngắt trước card bị cắt, dựng lại; vẫn thiếu ⇒ **báo lỗi, không để PDF cụt vào kho** | 3 lượt | PrintView |
| 5 | `src/lib/paged.ts` (mọi màn in — `Previewer` CHỈ import từ đây) | dòng cuối trang (lời giải `.mline` / hình) rơi vào CỘT ẨN bên phải vùng trang ⇒ không in, trang sau cũng không có; DOM vẫn đủ chữ (16/12) | (a) `onOverflow`: đáy phần giữ lại + viền đáy hộp bị xé / đệm đáy hộp đóng trọn trên trang + lề dưới TRƯỢT (gộp lề) tới một viền đáy vượt đáy ⇒ lùi chỗ ngắt lên trước mẩu cuối · (b) `afterRendered`: ép dàn lại từng trang (Chrome giữ bố cục cột cũ sau khi `data-split-to` gỡ đệm đáy) | 6 lượt lùi / chỗ ngắt | mọi `*PrintView` |

- Định danh khối / tiêu đề bằng **khoá gắn vào NGUỒN trước khi dựng** (`data-pvk`, `data-pva` — `danhSoTieuDe`), không theo thứ tự trong bản dựng: paged.js có lúc nhân đôi tiêu đề (đo 6S1: 128 bản dựng / 122 nguồn).
- So **nội dung** (số câu), không so số trang (CLAUDE §2).

---

## 5. Luật từng loại tài liệu

### 5.1 Chung cho mọi phiếu
- **Số hiển thị suy ra lúc in** ("Câu N", "Bài N", "1.6.1.1") — không lưu, không làm khoá. Tiêu đề dạng mang **MÃ DẠNG bản đồ**, không đánh số dạng chạy 1, 2, 3… (07-24 — số nhảy khi thêm / bớt dạng).
- **Thứ tự = `thu_tu` DB, không xáo, không sort ở màn in** (07-20 — "Câu 3" giấy phải = "Câu 3" bảng chấm, lệch là chấm nhầm dạng, bẩn mastery). Việc gom nhóm làm lúc LƯU (`sortETCaus`).
- **"Câu N." cùng dòng đầu với đề** (`MathText prefix`, 02/07).
- **Đầu phiếu kiểu BK** dùng chung, không tự sáng tạo đầu phiếu mới (Thùy 21/08 *"làm giống bên Đại số đi"*): `ETHeaderBK` (ET, MT, Hình perHS) · `BtvnBkHead` (BTVN Đại + Hình) · `BuoiMasthead` / `.gtbk-mh*` (đầu buổi) — `bkPrint.tsx`, `PrintView.tsx`.
- **Form hiển thị theo câu** (`etFormByCau` / `etFormOf`), không theo `loai_cau` gốc: câu kho có phương án nhưng ép "tự luận" / "trả lời ngắn" thì không in phương án.
- **Dòng kẻ:** chỉ cho tự luận / trả lời ngắn có đặt số dòng; TN và Đ/S không có dòng. Câu tự luận / TLN có ý con a, b, c mà người soạn đặt số dòng ⇒ tôn trọng (08-19, 10-14). Dòng kẻ in đậm (01/10), mỗi dòng một div (không nền `repeating-linear-gradient` — 17/08 "lúc đậm lúc nhạt").
- **Ý con chữ thường a), b), c)** luôn mỗi ý một dòng, không ép cạnh nhau (10-11). Phương án A–D ngắn được xếp cạnh nhau.
- **Bài nhiều ý:** ý in "a)", không "Câu n." trước từng ý; dòng lời dẫn mang dải "Câu 1–3." để đối bảng điểm (16/11). **MỘT khối dòng kẻ chung cho cả bài** in sau ý cuối, các ý trước 0 dòng (09/11 BTVN · 26/11 MT · 14/12 ET). "Đã biết" không bao giờ in (28/11).
- **Hình (cấu hình theo câu, `spec-builder.md` §2.7):** chế độ `hien` · `o_trong` (bản HS: ô vẽ **lưới ô vuông 5 mm**, không chữ "Vẽ hình" — 27/09, 28/08; bản GV vẫn hiện hình) · `khong`; cỡ ảnh `AnhMmCtl`; hình **bên phải** đề mặc định cho bản in Hình (`AnhPhaiCtx`, 02/11 "đỡ tốn giấy"). Màn in bọc `AnhMmCtx` / `AnhPhaiCtx` và truyền `cheDoHinh`; mã đề 2 / 3 kế thừa cấu hình hình của câu gốc.
- **Bản GV:** đáp án + lời giải ngay dưới đề (`GvAnswer`, `loiGiaiBanIn`), không tách bảng đáp án riêng; lời giải là `duoi` — chảy được, không nằm trong khối nguyên tử (§3.1). Bản GV có tên em khi mỗi em một đề (11/11).

### 5.2 Giáo trình · buổi
- Cấu trúc một buổi (`spec-builder.md` §3.3): masthead buổi → Nhóm bài (lý thuyết nhóm) → Dạng bài (lý thuyết dạng → ví dụ → khung "Bài tập tự luyện") … → BTVN phiếu riêng. Không in chuyên đề. Bật / tắt in lý thuyết · ví dụ từng mục (`hien_lt`, `hien_vi_du`).
- **Số câu đếm LIÊN TỤC cả buổi** (nhóm → dạng → "Luyện thêm" → "Bài luyện thêm"), không reset mỗi dạng — đúng như app HS.
- Khung "Bài tập tự luyện" (`.pv-bt-dau`) chỉ ôm cap + ĐỀ câu đầu; lời giải / dòng kẻ câu đầu chảy ngay dưới (§3.1). Nhóm sang trang mới CHỈ khi tiêu đề + đầu card + đề câu đầu không vừa (do hậu kỳ §4, không ép CSS).
- Hình trong giáo trình Đại: thẻ Luyện in bằng `HinhLuyenIn` theo cấu hình từng bài (khoá = mã gốc bài `HLB…`); có nguồn ⇒ dòng "Bài N. (nguồn)", nội dung xuống dòng dưới.

### 5.3 BTVN
- Phiếu riêng, đầu phiếu `BtvnBkHead` có tên HS; "Cả lớp" = mỗi HS một phiếu (Đại và Hình như nhau — 28/08).
- BTVN gán từ đề thi giữ đúng format + thứ tự đề: đầu mỗi phần = tên phần đề (không mã / tên dạng) (22/10).
- Bài nhiều ý: **đề trọn khối rồi mới tới phần giải**, không xen từng ý (09/08); số dòng của bài = số đặt ở ý đầu.

### 5.4 ET (và bổ trợ sau giờ in qua ET)
- Ba dạng cùng một định dạng mặc định: **đề + dòng kẻ, không bảng** (07-11): TN có phương án · TLN dòng kẻ ngắn · tự luận dòng kẻ theo `btvnLinesByCau`. **Riêng TLN bản HS = BẢNG** (cột đề · cột điền đáp án); sau giờ: TLN đặt số dòng > 0 thì in dòng như tự luận (`tlnTheoDong`, 12/11).
- 3 mã đề; in theo em **có mặt** (chưa ai có mặt ⇒ hỏi in tạm); mỗi phiếu bắt đầu trang lẻ (§3.8).
- ET bản đồ mới in kèm bài Hình–Luyện của buổi (08/11).
- Phiếu LUYỆN bổ trợ không chấm ⇒ không in khối "Đánh giá từng câu" Đ/C/S (`khongDcs`, 10/12); chỉ TEST có.

### 5.5 MT
- **Giữ nguyên cấu trúc PHẦN + thứ tự gốc**, không làm phẳng, không gom theo loại câu (07-08).
- Hàng Hình xen giữa câu Đại, in cùng (02/09); **một bộ đếm**: câu Đại +1, bài Hình +số ý ("Câu 17–19.", ý a/b/c dưới).
- `perHS`: MT in TRƯỚC giờ ⇒ cho **cả danh sách lớp** (khác ET in theo em có mặt), mã đề + tên in sẵn. Không `perHS` ⇒ 3 mã đề liên tiếp, ô tên trống.
- Hàng Hình · Học: 3 mã đề dùng CHUNG một bài (26/11).

### 5.6 Chuyên đề
- In kiểu **DANH SÁCH BÀI kèm phân loại** (10/12): không masthead, không ngắt trang mỗi chủ đề, nhóm + dạng chỉ là một dòng tiêu đề nhỏ, không khung "Bài tập tự luyện", **số bài chạy liên tục cả file**.
- Mỗi bài: **nguồn** (`fn_tl_nguon_cau`, chưa có ⇒ để trống, không bịa) + **lời giải chi tiết ngay dưới bài** (23/11).
- Mục kiến thức (`van_ban`) in TRƯỚC các nhóm bài của Phần; khung `##VD` hiện "Câu N" đếm nối tiếp cả tài liệu (05/12; Thùy 06/12 đổi Đại / Hình đếm riêng — ERP chưa theo, `spec-so-tay-kien-thuc.md` §7).
- Chuyên đề Hình: `ChuyenDeHinhPrintView` — đề = giả thiết chung, bài một ý thì đề nằm trong ý; phần Học (câu kho Hình học theo bài học) in kiểu danh sách như trên (12/12).

### 5.7 Đề thi · đề cương
- **Không dòng kẻ, không có chỗ đặt dòng** (08/12) — kể cả câu từng đặt số dòng tay (số cũ còn trong `cau_hinh`, bản in bỏ qua). `deKhongKeDong` (`lib/dethi.ts`).
- Giữ cấu trúc đề gốc: câu kho đã tách ý (Bài 2a–2d) **in lại thành MỘT bài đủ ý** (13/10); 2 cột / chế độ hình / cỡ / vị trí hình theo từng câu (19/10).

### 5.8 Sổ tay bài tập
- `DeThiPrintView`; mặc định **Đề + lời giải** (công tắc "Chỉ đề"); "Bài N. (nguồn)" đếm liên tục; **không ô họ tên / điểm**; **không dòng kẻ, builder không có ô đặt dòng** (Thùy 17/12 — sổ tay là tài liệu để đọc, không phải phiếu làm bài; luật trình bày chung mọi sổ tay: `spec-so-tay-kien-thuc.md` §5b). Số dòng cũ trong `cau_hinh` bản in bỏ qua (`deKhongKeDong`).
- Bài Hình–Luyện in bằng `BaiHinhIn`: đề + đề các ý cột trái, hình cột phải, **lời giải từng ý DƯỚI cả khối** (07/12).

### 5.9 Sổ tay kiến thức
- Bản ERP: mục kiến thức trong chuyên đề (§5.6).
- **Bản chuẩn HTML / PDF** (`spec-so-tay-kien-thuc.md` §5–§6): A4 in 2 mặt đóng quyển, lề gương (gáy 30 · ngoài 15 · trên 26 · dưới 22 mm), chữ 11,5 pt, bìa là file PDF riêng, mục lục ở trang 1 tự điền số trang, mỗi Phần mở bằng masthead, hình góc trên phải lời giải. **Soát gãy dòng công thức phải = 0** trước khi in (`xuat-pdf.mjs`, đo ở bề rộng vùng in thật). Mỗi lần xuất một tên file mới.

### 5.10 Bổ trợ in giấy
- **In giấy = in được MỌI loại câu** (21/11; trừ kéo–thả) — luật "MCQ trước" chỉ cho bài trên app. Giấy và app không xáo câu (29/09).
- Sau giờ: luyện + test qua `ETPrintView` (§5.4); 📘 lý thuyết + phiếu giấy bổ trợ yếu = trang tự viết (§3.9), hiện **đủ đề + hình** (12/10, không cắt chữ).
- Phiếu bài tập bổ trợ (`spec-luyen-de.md` §6.5): mỗi em một phiếu, các nhóm → các dạng → mỗi dạng một lô 3 câu; trang đáp án + lời giải bỏ được bằng ô tick; không có đường nhập kết quả.

### 5.11 Hình (khuôn mô hình, chuỗi)
- ĐỀ và ĐÁP ÁN là hai khu riêng — hình của đề ngang đề, hình lời giải ở khu đáp án; bài không có hình riêng thì đáp án không hiện lại hình (16/08, 17/08).
- Dòng kẻ gán theo CẢ BÀI (chuỗi ý a, b, c = 1 bài) (08-09).
- In chuỗi (`ChuoiHinhPrintView`, 23/10): mỗi giả thiết có bài = một khối (nhãn + giả thiết + hình), "Bài N." = số B, sao độ khó, bản GV thêm lời giải.
- MT Hình: tiêu đề chế độ perHS theo loại; số câu theo ý nối tiếp câu Đại (§5.5).

---

## 6. Link PDF (file lưu sẵn)

- Đóng builder / gán lớp ⇒ xếp hàng `linkgen_jobs` → worker Puppeteer mở `PrintJobPage` (`/#pvjob=<id>&loai=…`, chờ `window.__pvState === 'ready'`) → PDF chữ thật lưu `tai_lieu.file_url`. Sửa tài liệu sau khi có link ⇒ phải sinh lại (link không tự đổi).
- **Máy dựng KHÔNG tự chạy (08/12):** `npm run worker` (`worker/index.mjs`) chạy tay trên máy công ty, đọc `dist/` (cần `npm run build` trước); tắt máy là ngừng, bấm ↻ chỉ xếp hàng. Đã ngừng không ai hay 2 lần (26/08 → 04/09 · 23/11 → 08/12, 744 tài liệu chờ). Kiểm: lượt `done` gần nhất trong `linkgen_jobs`. ~10 giây / tài liệu, theo `updated_at` tăng dần.
- **⭐ Đổi KHUÔN IN của một loại tài liệu ⇒ dựng lại link của CẢ loại đó (08/12):** in trực tiếp (🖨 In · In nhanh) đổi ngay theo code, file PDF lưu sẵn (nút 🔗 Copy link) vẫn bản cũ. Đổi khuôn in chỉ xong khi: build bản mới → bật máy dựng → dựng thử 1–2 tài liệu và đọc lại PDF → xếp hàng lại mọi tài liệu loại đó. Ca gốc: bỏ dòng kẻ đề thi + đề cương — 1.415 đề xếp hàng dựng lại tối 08/12.
- Kho tài liệu: 🖨 In · ⬇ Tải PDF · In nhanh · Copy link (`spec-builder.md` §9).

---

## 7. Kiểm trước khi coi là xong

**Không kết luận bằng đọc code** — bản in chỉ đúng khi PDF thật đúng.

1. **Bản dựng thật:** `npx vite build` rồi `node scripts/in/kiem-in-gv.mjs <id giáo trình> <thư mục>` — dựng bản GV qua `#pvjob`, in độ đầy từng trang (⚠ < 45 %), xuất PDF; **xem ảnh từng trang** của phần vừa sửa. Trang ít chữ chỉ được phép ở cuối buổi / cuối tài liệu.
2. **Dựng lại lỗi trước khi sửa** bằng paged.js thật (Chrome headless + đếm trang), sửa xong đo lại cùng dữ liệu: `node scripts/in/repro-khoi-nguyen-tu.mjs` là mẫu (cũ 9 trang ↔ sửa 6).
3. **Trang tự viết:** dựng PDF thật (`page.pdf()`) với trang in bọc trong khung `fixed inset-0 overflow-auto` rồi đếm trang (§3.9).
4. **Đổi cách hiện một thứ** (lý thuyết, dòng kẻ, hình…) ⇒ grep MỌI nơi render (`pv-box-lt`, `hp-box-lt`, `pv-wline`, `hp-wline`…) trong toàn repo — các màn in không dùng chung 100 % CSS.
5. **Sổ tay HTML:** `scripts/so-tay/kiem-html.mjs` "Đạt" + bộ soát gãy dòng = 0.
6. Đổi khuôn in ⇒ việc link PDF §6.

---

## 8. Danh mục lỗi in đã trả giá

| Ngày | Triệu chứng | Gốc | Luật |
|---|---|---|---|
| 07-05 | paged.js treo | `column-count` / grid / table cho câu | §3.4 |
| 07-11 | PDF rám chữ, nhân bản trang | html2canvas | §2 in thẳng |
| 07-11 | câu nhảy nguyên cục, trống cuối trang | `.pv-cau` / `.pv-write` avoid nguyên khối | §3.5 |
| 14/08 | trang trắng + lặp nội dung giữa giáo trình (8S1) | `<div>` bọc cả nhóm card | §3.2 |
| 08-18 | ET trang 2 trắng | paged.js dựng dở (engine) | §4 hàng 1 |
| 08-19 | BTVN trống trang 1 | ảnh / phông chưa tải khi đo; `overflow:hidden` đầu phiếu | §2 bước 2 · §3.3 |
| 19/10 | đề thi tự sang trang khi còn chỗ | câu dài avoid | §3.5 |
| 25/10 | BTVN trang đầu trống | `<section>` bọc phần | §3.2 |
| 30/10 | MT mất 30 dòng kẻ | dọn trang ma coi trang chỉ có dòng kẻ là trắng | §4 hàng 1 |
| 15/11 | GT 8S0 bỏ trắng ~2/3 trang | bài nhiều ý tách khối rời, đầu bài dính avoid | §3.6 |
| 23/11 | TA "chỉ in được trang 1" | trang tự viết dùng `visibility:hidden` trong khung cuộn | §3.9 |
| 24/11 | tiêu đề kẹt cuối trang (6S1 14/36 trang) | `break-after:avoid` bị bỏ qua khi nội dung lồng sâu | §3.6 · §4 hàng 3 |
| 24/11 | lý thuyết sau giờ trang 1 trắng | avoid cả mục trên trang tự viết | §3.9 |
| 07/12 | hình bị đẩy xuống cuối bài | lời giải nằm trong cột trái | §3.4 `sau` |
| 08/12 | GT mất 8 câu + cả Nhóm 3, không báo lỗi | paged.js "Layout repeated" bỏ đuôi | §4 hàng 4 |
| 08/12 | đề thi in lại vẫn còn dòng kẻ | file PDF lưu sẵn không tự đổi theo code | §6 |
| 16/12 | GV Ôn thi nước rút 35 trang, 5 trang trắng | khung "Bài tập tự luyện" ôm câu đầu + lời giải | §3.1 · §4 hàng 2 |
| 16/12 | mất 1 dòng lời giải / 1 hình ở cuối trang (Đại tr.4, Hình tr.4) — so chữ không thấy | viền + đệm đáy hộp bị đẩy dòng cuối sang cột ẩn; Chrome không dàn lại sau khi paged.js gỡ đệm | §4 hàng 5 · kiểm bằng `scripts/in/kiem-mat-loi-giai.mjs` (so VỊ TRÍ) |

Sự cố in mới ⇒ thêm một dòng vào bảng này + luật (nếu mới) vào §3 / §4 / §5, trong cùng commit với bản sửa.

---

## 9. Còn hở · chưa làm

- Băng nhiều cột (`.pv-band`) bản GV vẫn ôm lời giải trong khối nguyên tử — lưới §4 bắt được khi cao quá trang, nhưng khối thấp hơn trang vẫn có thể bỏ trắng phần dưới.
- ET · MT · đề thi · Hình chưa có lưới khối quá cao (§4 hàng 2), tiêu đề mồ côi (hàng 3), cứu đuôi (hàng 4) — chỉ `PrintView`.
- `itemsGomY` (bài nhiều ý tách lời giải) chưa trả `dau` / `duoi`.
- File PDF lưu sẵn của giáo trình còn là bản dựng trước sửa 16/12 — dựng lại cả loại (§6) chờ lệnh.
- Sổ tay kiến thức: ERP chưa theo luật đếm Đại / Hình riêng (06/12).
