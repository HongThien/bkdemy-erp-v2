# spec-luyen-de.md — LÀM CẢ ĐỀ TRÊN ĐIỆN THOẠI + BÀI TẬP BỔ TRỢ (đợt đầu: khối 12)

> **⭐⭐ Trạng thái 14/12/2026 — Thùy ĐỔI LOGIC (§0a): BỎ "giai đoạn luyện đề" của lớp. ĐỌC §0a TRƯỚC — chỗ nào bên dưới trái §0a thì §0a đúng.**
> Bản 04–05/12 đã build đủ và nằm ở main, nhưng mọi thứ gác sau công tắc giai đoạn mà **0 / 77 lớp bật** ⇒ không ai dùng được. Đợt đổi 14/12 làm 5 bước (§0a.3);
> **đã xong: bước 1 (Kho tài liệu chia tab) · bước 2 (giao bài tập bổ trợ cho MỌI em, Hồ sơ hai khối song song — mig `202612141750`) · bước 3 (ô "hiện trên app học sinh" + in phiếu giấy, §6.5 — mig `202612141921`) · bước 4 phần MỞ (làm cả đề cho mọi lớp theo từng lượt giao, nút Giai đoạn đã gỡ khỏi màn Lớp — mig `202612141941`). Bước 4 phần XOÁ: Thùy gật 14/12 "Gật, xoá đi" — cột `lop.giai_doan`, bảng `lop_giai_doan_log`, trigger và 3 hàm giai đoạn đã xoá khỏi DB (mig `202612142058`). Bước 5 CHƯA build.**
> Nguồn: Thùy nêu đích + trả lời ba vòng hỏi ngày 04/12 (bảng §14). Chỗ CTO tự suy ghi ở §12; chỗ còn chờ Thùy ở §13.
> Mockup: `mockups/luyen-de-k12.html` (5 màn: làm đề — tô trả lời ngắn · Bài tập bổ trợ · màn chính + Luyện đề · trợ giảng · khối thêm ở Hồ sơ).
> Spec liên quan — **không chép lại, lệch thì spec đó đúng cho phần của nó**: đề thi / giao đề / phát hành `spec-builder.md` §8, §10 ·
> bổ trợ theo ngày `spec-bo-tro.md` §0b · lần đo, ngưỡng `spec-mastery.md` · việc trợ giảng `spec-tro-giang.md` · thời khoá biểu, điểm danh `spec-van-hanh-trung-tam.md` · app học sinh `spec-v1-app-hs.md`, `design/STYLE-HS.md`.

---

## 0a. ⭐⭐ ĐỔI 14/12/2026 — Thùy chốt (ghi đè các mục bên dưới)

> Thùy 14/12: *"Ko cần chế độ luyện đề. Mọi học sinh đều có thể có chế độ Giao bài tập bổ trợ."* · *"T nghĩ bỏ giai đoạn thôi đỡ rối vì kịch bản nó khó ổn định. Giai đoạn này có 2 cái chính thôi: làm đề trên lớp và giao bài bổ trợ."*

**0a.1 Luật mới**

1. **Không còn "lớp ở giai đoạn luyện đề"** (§1 hết hiệu lực). Hai thứ nó gác thành dùng được cho **mọi lớp, mọi em**, mỗi thứ tự đứng một mình:
   - **Làm cả đề trên điện thoại** (§2–§4): giao cho lớp nào cũng được, theo từng lượt giao — *bước 4, ĐÃ build 14/12 (§2, mig `202612141941`)*.
   - **Giao bài tập bổ trợ** (§6): em nào đang học môn cũng được giao — *bước 2, ĐÃ build*.
2. **Hai loại bổ trợ tách bạch, đứng SONG SONG** (Thùy: *"phân biệt ra 2 loại: 1 là phải đi bổ trợ L1–L4, còn giao bài tập bổ trợ nghĩa là giao thêm, ko tính bổ trợ yếu"*):

   | | Bổ trợ L1–L4 (`spec-bo-tro.md` §0b) | Bài tập bổ trợ (spec này §6) |
   |---|---|---|
   | Bản chất | em yếu, **phải đi ca** | **giao thêm**, em tự làm — không tính bổ trợ yếu |
   | Đơn vị | em × môn × một lần chốt → một ca, có mức L | em × môn × **nhóm**, cộng dồn, không mức L |
   | Xếp ca · phòng · báo phụ huynh | có | không |
   | Khi nào xong | có kết quả ca | em nộp bài test của nhóm (hoặc trưởng khối huỷ, có lý do) |
   | Nút ở Hồ sơ | **Chốt bổ trợ** (khối "Kế hoạch đang triển khai") | **Giao bài tập bổ trợ** (khối "Bài tập bổ trợ") |

   Một em có thể có **cả hai cùng lúc**. "Kết luận hôm nay" (không cần bổ trợ · giữ nguyên) chỉ nói về bổ trợ L1–L4: nhóm bài tập đang treo **không chặn** "không cần bổ trợ" và không phải thứ để "giữ nguyên".
   Giao bài tập vẫn được ghi là một lần trưởng khối đã xem em (em rời hàng việc tồn của ngày).
3. **Giao bài tập có ô "hiện trên app học sinh"** (mặc định bật) và **in được** — *bước 3, ĐÃ build 14/12; luật chi tiết ở §6.5*. Thùy: *"bài tập bổ trợ chủ yếu là giao điện thoại, in giấy là option hỗ trợ học sinh"* · *"làm giấy thì ko tính nhập DCS, vì cái này là phát về nhà cho học sinh"* ⇒ **không ai nhập Đúng/Sai từ giấy; kết quả chỉ đến từ điện thoại.**
4. **Lớp 12 có ca bổ trợ CỐ ĐỊNH hằng tuần, mặc định cả lớp đi** (Thùy: *"học sinh 12 có các ca bổ trợ cố định hàng tuần, mặc định là đi học, ko phải yếu hay gì cũng vẫn đi học như thường"*) — thay "tự nguyện, tick ai đến" của §7 — *bước 5, chưa build*.
   Đề xuất đã duyệt: dùng lại khung `lop_bo_tro_lich`; mặc định mọi em của lớp có mặt, người đứng **đánh dấu em vắng**; vắng không sinh bù; buổi không có ET / BTVN / đánh giá; màn người đứng thấy nhóm đang treo của từng em + in bài tập của cả lớp. Lớp 12 **không bị code chặn** khỏi L1–L4 (không có `khối = 12` trong code).
5. **Kho tài liệu chia tab nhóm** (bước 1, ĐÃ build): Theo buổi học · MT · Đề test đầu vào · Bổ trợ (L1–L4) · Bài tập bổ trợ cá nhân · Khác.
6. **Người được cấp quyền GIAO bài tập (Thùy 16/12/2026 — ĐÃ build, mig `202612162205`):** ngoài trưởng khối đúng (môn × khối) / trưởng bộ môn, ai có dòng ở sổ `bt_quyen_giao` (người × môn × khối) cũng giao được (app + phiếu giấy) — cổng `_bt_duoc_giao`, cờ `quyen_giao` ở Hồ sơ. **Chỉ giao:** không chốt / kết luận / huỷ L1–L4, không huỷ nhóm (vẫn `_bt_duoc_chot`), mở hồ sơ không ghi dấu đã xem. Lần giao của họ **tính như trưởng khối giao** (Thùy chọn) — ghi `bo_tro_ket_luan`, em rời hàng việc tồn. Đang cấp: Phạm Quang Minh (trợ giảng) — Toán khối 12. Chưa có màn sửa sổ; cấp thêm = một dòng dữ liệu.

**0a.2 Hệ quả với các mục bên dưới**

| Mục | Còn đúng không |
|---|---|
| §0 vòng lặp làm đề → lộ phần yếu → giao bài tập | Còn — nhưng không gắn với "giai đoạn"; bài tập bổ trợ là giao thêm, đứng cạnh L1–L4 chứ không thay |
| §1 Lớp ở giai đoạn luyện đề | **BỎ.** Cột `lop.giai_doan`, bảng `lop_giai_doan_log`, hàm `fn_lop_giai_doan_dat` / `_bt_lop_luyen_de`, nút Giai đoạn ở màn Lớp : **ĐÃ XOÁ khỏi DB 14/12** (Thùy "Gật, xoá đi" — mig `202612142058`, không CASCADE; lúc xoá 77 / 77 lớp = `hoc`, sổ vết 0 dòng); nút Giai đoạn đã gỡ khỏi màn Lớp. `lop` còn 14 cột, không còn trigger nào |
| §2–§5 làm đề, tấm tô, đo | Còn — "chỉ lớp luyện đề mới giao được" **đã bỏ 14/12**: lớp nào cũng giao được, chọn ở từng lượt giao (§2) |
| §6 Bài tập bổ trợ | Còn, trừ §6.1 (đã viết lại bên dưới) |
| §7 Buổi bổ trợ của lớp | **Đổi ở bước 5** (cố định, mặc định cả lớp đi). Tới lúc đó khung cũ không đặt mới được trên màn |
| §8 Trợ giảng giảm số nhóm treo | Còn — áp cho mọi lớp có bài tập bổ trợ |
| §9 App học sinh "chỉ còn sáu ô" | **Không còn điều kiện kích hoạt** (chưa từng build theo giai đoạn). Ô *Bài tập bổ trợ* hiện ở MỌI em khi em có nhóm đang treo. Có còn muốn một bộ ô gọn cho khối 12 không: §13 câu 13 |
| §10 Hồ sơ: "Kế hoạch" THAY bằng "Bài tập bổ trợ" | **Đổi:** hai khối đứng song song cho mọi em (đã build) |
| Luật 05/12 "bật luyện đề ⇒ tự đóng đề xuất xếp ca đang chờ" | **BỎ** cùng với giai đoạn (bước 4) |

**0a.3 Năm bước — làm lần lượt, Thùy ra lệnh từng bước**

| Bước | Việc | Trạng thái |
|---|---|---|
| 1 | Kho tài liệu → 6 tab nhóm, tab Bổ trợ (L1–L4) xem + in lại phiếu ca theo ngày | ✅ 14/12 |
| 2 | Giao bài tập bổ trợ cho mọi em (`fn_bt_giao_bai_tap` bỏ cổng giai đoạn; `fn_bt_chot` bỏ chặn; `fn_bt_ket_luan` bỏ nhánh riêng; `_ho_so_ngay` bỏ cờ `luyen_de`; `fn_bt_nhom_treo_lop` lọc lớp theo "có bài tập") + Hồ sơ hai khối song song | ✅ 14/12 — mig `202612141750` |
| 3 | Ô "hiện trên app học sinh" + in phiếu bài tập (phiếu giấy = lô luyện chưa làm kế tiếp của từng dạng, đúng lô em gặp trên app; giấy không chấm; tắt ô ⇒ chỉ phiếu giấy, không treo) — §6.5 | ✅ 14/12 — mig `202612141921` |
| 4 | Giao "làm cả đề" cho mọi lớp; gỡ nút Giai đoạn + cột / bảng / hàm giai đoạn (Luật xoá) | ✅ 14/12 phần mở + gỡ nút — mig `202612141941` · ✅ 14/12 xoá cột `lop.giai_doan` + CHECK, bảng `lop_giai_doan_log`, trigger `lop_giai_doan_vet`, hàm `fn_lop_giai_doan_dat` · `_lop_giai_doan_tg` · `_bt_lop_luyen_de` — mig `202612142058` (Thùy "Gật, xoá đi") |
| 5 | Ca bổ trợ cố định của lớp: mặc định cả lớp đi, đánh dấu vắng, in bài tập cả lớp | chờ lệnh |

## 0. Đích

> Thùy 04/12: *"Đã học xong chương trình, giờ đến đoạn luyện đề. Cứ luyện đề thì sẽ phát hiện thêm phần yếu và giao về cho học sinh tự khắc phục, không khắc phục được thì đến trung tâm trợ giúp. Lặp đi lặp lại quá trình này."*

Vòng lặp của một lớp luyện đề:

```
Làm đề (trên lớp · BTVN) ──► máy chấm từng câu ──► lộ phần yếu (nhóm bài · Đúng/Sai theo chủ đề)
      ▲                                                        │
      │                                              trưởng khối xem hồ sơ mỗi ngày, giao
      │                                                        ▼
 đề sau đo lại ◄── em test xong (nhóm rời danh sách) ◄── BÀI TẬP BỔ TRỢ: em tự luyện → test ở nhà,
                                                          chưa ra thì mang lên buổi bổ trợ của lớp
```

Ba thứ khác các lớp còn lại: **(1)** tài liệu trên lớp là đề thi, em trả lời **trên điện thoại** (trả lời ngắn tô như phiếu giấy), máy chấm, không ai nhập điểm;
**(2)** bổ trợ là **bài tập phải làm, tự làm**, không xếp ca; **(3)** app học sinh chỉ còn các ô phục vụ vòng lặp này.

## 1. "Lớp ở giai đoạn luyện đề"

> ⛔ **BỎ 14/12 (§0a).** Mục này là luật 04/12, giữ làm lịch sử. Cột `lop.giai_doan`, sổ vết và các hàm nêu trong mục này (cả ở §14 mục (1), (8)) **không còn trong DB** từ mig `202612142058`.

- Là **thuộc tính của LỚP** (lớp × môn), không phải của khối: hôm nay là 12A1 · 12B1 · 12C1 môn Toán (16 em đang học, đo 04/12). Lớp khác, khối khác, môn khác bật được y như vậy — code không có chỗ nào so `khối = 12` (CLAUDE.md §1.6 symmetry).
- Bật / tắt do trưởng khối (hoặc trưởng bộ môn) làm trên màn; mỗi lần đổi có vết (ai · lúc nào) do trigger ghi.
- Bật lên thì bốn thứ đổi cùng lúc cho lớp đó: cách giao đề (§2) · buổi không ET, MT (§4) · bổ trợ theo hình thức tự làm (§6) · bộ ô trên app học sinh (§9). Không bật lẻ từng thứ.
- Em học nhiều môn: chế độ tính theo lớp của **môn đang chọn** trên app.

## 2. Ba đường làm đề

> **14/12 (bước 4, ĐÃ build — mig `202612141941`): LỚP NÀO CŨNG GIAO ĐƯỢC, chọn ở TỪNG LƯỢT giao.** Hộp "Giao đề cho lớp" ở Kho đề thi giữ ba ô *Bài trên lớp · BTVN · Kiểm tra* cho mọi lớp;
> với *Bài trên lớp* và *BTVN* có mục **"Học sinh làm thế nào"**: *Chỉ in phiếu* (mặc định) · *Mở trên app, làm từng câu* (đường cũ) · **📱 *Làm cả đề trên điện thoại, nộp một lần*** (hai cột *Trên lớp* · *BTVN* của bảng dưới).
> Lựa chọn thứ ba chỉ bật với đề đúng khuôn 12 – 4 – 6; đề khác khuôn thì khoá và nói rõ vì sao, vẫn in / làm từng câu được. Ô *Kiểm tra* (lượt thi giấu đáp án) **không còn bị gộp** — lớp nào cũng dùng được như trước.
> Điều kiện về ĐỀ ở dưới giữ nguyên; điều kiện về LỚP (giai đoạn) đã bỏ. Buổi có lượt "làm cả đề · trên lớp" thì không cần ET (§4) — luật này bám theo lượt giao, không theo lớp.

Chỉ dùng **đề khuôn Bộ 3 phần** (Thùy: *"Chỉ dùng form chuẩn"*): Phần I 12 câu A–D × 0,25 · Phần II 4 câu Đúng/Sai × 4 ý (0,1 · 0,25 · 0,5 · 1) · Phần III 6 câu trả lời ngắn × 0,5.
Đề phải đã duyệt và không thiếu đáp án (luật sẵn có của Kho đề thi). Đề có câu tự luận, hoặc có đáp số Phần III không tô được trên 4 ô ⇒ không giao được theo ba đường này (màn đề báo rõ câu nào).

| | **Trên lớp** | **BTVN** | **Thư viện (tự làm ở nhà)** |
|---|---|---|---|
| Ai mở | Giáo viên / trưởng khối giao đề vào buổi của lớp | Giao vào buổi của lớp, loại BTVN | Em tự chọn trong ô Luyện đề |
| Đề nào | Đề đã duyệt trong Kho đề thi | như trái | Chỉ đề trưởng khối **bật "cho tự luyện"** |
| Đồng hồ | 90 phút (theo đề), máy chủ là trọng tài, hết giờ tự thu | Không khoá giờ; vẫn ghi thời gian làm | 90 phút, tạm dừng được |
| Hạn | trong buổi | trước buổi kế của lớp | không |
| Hiện đáp án | sau khi em nộp | sau khi em nộp | sau khi em nộp |
| Tính vào đo | **Có — như bài test** | **Có — như BTVN** | **Không** (Thùy: *"tự làm không tính"*) — chỉ ghi nhận điểm, hiện mờ ở Hồ sơ |
| In giấy | In đề từ bản gán vào buổi (như hiện tại) | như trái | không |

- Cả ba đường dùng **một màn làm đề** (§3). Trên lớp em vẫn có đề giấy để quen tay, nhưng **trả lời trên điện thoại**; không còn phiếu giấy, **không làm chấm từ file scan** (Thùy: *"Không làm giấy nữa"*).
- Một lần nộp. Không "làm lại để lấy điểm"; xem lại đề + lời giải thì lúc nào cũng được.
- Em vắng buổi luyện đề ⇒ nghĩa vụ bù như mọi buổi thường (R-BU, không đổi). Cách bù một buổi luyện đề: §13 câu 1.

## 3. Cách nhập trên màn làm đề

> Thùy 04/12: *"Thay vì việc điền số trả lời ngắn như thông thường thì mỗi câu sẽ hiện cái tô màu giống hệt tô trên giấy."* · *"Chỉ cần khác biệt chỗ trả lời ngắn thôi. Và khi học sinh click vào chỗ nhập thì mới hiện ra cái nhập."*

- **Giữ màn làm đề đang chạy.** Phần I (nút A–D) và Phần II (nút Đúng / Sai từng ý) **không đổi gì**. Không làm tờ phiếu gom cả 22 câu (bản nháp đầu có, Thùy bỏ 04/12).
- **Chỉ Phần III đổi:** mỗi câu có 4 ô đáp số như hiện tại; em **bấm vào 4 ô thì tấm tô mới hiện lên** từ dưới màn (thay bàn phím số 0–9 đang dùng), câu hỏi vẫn nhìn thấy phía trên. Chưa bấm thì màn không có gì mới.
- **Tấm tô** = lưới 4 cột như phiếu của Bộ; mỗi cột tô một ô trong các hàng `−` · `,` · `0`–`9`; dấu `−` chỉ có ở cột 1, dấu `,` chỉ ở cột 2–3 (đúng luật `_de_thi_hop_le_4o` đang chạy). Tô tới đâu 4 ô đáp số hiện tới đó. Bấm lại ô đang tô = bỏ tô; nút **Xoá** bỏ hết; nút **Xong** đóng tấm.
- Dữ liệu lưu và cách chấm của Phần III **không đổi** (vẫn là chuỗi 4 ký tự, so bằng `fn_tln_normalize`) — chỉ đổi cách nhập.
- Đổi đáp án tự do tới lúc nộp. **Mỗi lần chọn / tô lưu ngay lên máy chủ** (đã có); thoát app, hết pin, đổi máy vẫn còn bài. Còn câu trống thì hỏi lại một lần trước khi nộp.
- Thứ tự câu, đáp án giống hệt đề giấy, không xáo (luật 29/09).
- **Em không có máy hôm đó:** trợ giảng mở đúng màn làm đề này trên ERP và nhập thay theo bài giấy của em; bài ghi rõ người nhập thay.
- Sau nộp: điểm thang 10 · điểm từng phần · từng câu đúng / sai (Phần II hiện từng ý) · bấm câu mở lời giải.

## 4. Buổi luyện đề

- **Không ET, không MT** (Thùy: *"không còn ET MT nếu là luyện đề"*). Bài đề trên lớp là lần đo của buổi.
- Việc của buổi đổi theo: buổi của lớp có bài đề trên lớp ⇒ **không sinh việc ET** cho trợ giảng; BTVN là đề làm trên app ⇒ **không sinh việc chấm BTVN** (máy đã chấm). Việc đánh giá buổi của giáo viên giữ nguyên.
- Trong buổi, giáo viên / trợ giảng có màn theo dõi: em nào đã vào bài, đã tô mấy câu, đã nộp, điểm; nút thu bài (đã có sẵn cho lượt Kiểm tra).
- Buổi nào của lớp luyện đề mà giáo viên không giao đề (dạy chữa, ôn chuyên đề) ⇒ là buổi thường, ET / BTVN như cũ. Vì vậy ô ET vẫn nằm trên app (§9).

## 5. Đo — phần yếu lộ ra thế nào

- **Phần I, III** (câu có dạng bài): mỗi câu là một lần đo của dạng → nhóm bài, đúng công thức đang chạy (`spec-mastery.md`: ≤ 5 lần / 30 ngày, ngưỡng 80 / 50). Không luật riêng cho khối 12.
- **Phần II Đúng/Sai — phần riêng** (Thùy: *"Có. Khả năng hồ sơ học tập của khối 12 phải có riêng phần Đúng sai"*):
  - Hiện câu Đúng/Sai **không vào mastery** ở các khối bản đồ mới (câu Đ/S không gán dạng bài, chỉ thuộc kho Đ/S của **chủ đề**). Giữ nguyên điều đó — không trộn Đ/S vào mastery nhóm bài.
  - Thêm một phép đo riêng: **(em × môn × chủ đề)** — đếm theo **từng ý** (đúng / tổng) trên các câu Đ/S của 5 đề gần nhất có tính đo, kèm điểm từng câu (0,1 → 1) và số câu trọn 1 điểm.
  - Ngưỡng dùng chung 80 / 50: dưới 50% ý đúng = yếu · 50–80% = cần luyện · từ 80% = đạt. Dưới 2 câu Đ/S của chủ đề ⇒ chưa đo (không gộp vào yếu).
- Đề thư viện: lưu kết quả, **không** vào cả hai phép đo trên.
- Câu em bỏ trống: không có dòng trả lời ⇒ không tính là một lần đo sai (đúng luật "thiếu = không có dòng"); điểm của đề thì vẫn mất phần đó.

## 6. Bài tập bổ trợ — hình thức TỰ LÀM

> Thùy 04/12: *"Cái này không phải tự luyện dạng yếu như các khối khác mà là thuộc kiểu Bài tập bổ trợ phải làm."* · *"Chỉ test xong thì nhóm mới rời. Không thì cứ treo tích luỹ ở đấy."*

**6.1 Là việc GIAO THÊM cho mọi em, đứng song song với L1–L4 (viết lại 14/12, §0a).** Bài tập bổ trợ **không phải** một mức của bổ trợ yếu và **không thay** nó:
em nào đang học môn cũng được giao, em đang có hoạt động L1–L4 vẫn được giao thêm bài tập, em đang treo bài tập vẫn được chốt L1–L4.
Bài tập **không có mức L**, không vào hàng "Cần xếp" của Lộc, không ca, không suất, không phòng, không báo phụ huynh theo ca, không "chờ xếp lại"; không được đếm là "em đang bổ trợ yếu".
*(Luật 04/12 "lớp luyện đề chỉ có hình thức tự làm, không L1 / L3 / L4" đã bỏ. Trong DB, lần giao vẫn ghi ở `bo_tro_ket_luan` với `hinh_thuc = 'tu_lam'` để phân biệt với kết luận của L1–L4.)*

**6.2 Phát hiện và giao — ở Hồ sơ học tập, nút riêng "Giao bài tập bổ trợ".** Trưởng khối xem Hồ sơ học tập từng em mỗi ngày (§0b `spec-bo-tro.md`), hệ đề xuất nhóm, **người chốt tự chọn, không tick sẵn**, hiệu lực ngay.
Khác: popup không có ô mức L; danh sách đề xuất có thêm các mục **Đúng/Sai theo chủ đề** (§5); nhóm đang treo mà được chọn lại thì ghi "nhắc lại".

**6.3 Đơn vị treo = (em × môn × NHÓM).**
- Mỗi nhóm được giao thành một thẻ trên app của em. Nhiều lần chốt ⇒ các nhóm **cộng dồn**; không còn luật "mỗi em × môn tối đa một hoạt động mở" cho hình thức này.
- Nhóm đang treo bị nêu lại ở lần chốt sau ⇒ **không sinh thẻ thứ hai**; thẻ cũ ghi "nhắc lại · lần n", số ngày chờ vẫn tính từ lần giao đầu.
- **Nhóm chỉ rời danh sách khi em nộp bài TEST của nhóm đó.** Không hạn, không tự đóng, buổi bổ trợ đã qua cũng không đóng (Thùy sửa đề xuất của CTO ngày 04/12).
- Test xong mà vẫn yếu ⇒ nhóm vẫn rời (hồ sơ không ghi "đạt / chưa đạt" — đọc từ đo, như luật bổ trợ hiện hành); đề sau lộ lại thì hệ đề xuất lại, kèm "đã bổ trợ 1 lần, test x / y".
- **Huỷ tay** vẫn có (giao nhầm): trưởng khối, bắt buộc lý do, có vết.

**6.4 Em làm gì.**
- Mỗi thẻ nhóm: các dạng của nhóm (hệ gợi ý dạng lúc giao, người chốt sửa được — "nhóm quyết, dạng thực thi") → **Luyện** theo dạng, từng lô 3 câu, có lời giải ngay, luyện bao nhiêu cũng được → **Test** một lượt.
- **Không khoá**: không cần ai mở, không cần có mặt ở trung tâm, làm lúc nào cũng được (Thùy: *"bài tập được giao này không khoá cứng như bổ trợ yếu"*).
- Chọn câu dùng lại bộ chọn của bổ trợ yếu (**MCQ trước; dạng hết MCQ thì trả lời ngắn có đáp án**, `spec-kho-cau-hoi.md`); luyện chừa câu cho test.
- Thẻ Đúng/Sai: luyện bằng câu Đ/S trong kho của chủ đề; test = 4 câu Đ/S (16 ý).
- Thẻ cho em biết **vì sao có bài này**: các câu em sai ở đề nào, bấm xem lại câu + lời giải.
- Test của bài tập bổ trợ **tính vào đo như bài test** (cùng kênh với test bổ trợ yếu hiện nay); luyện không tính.

**6.5 Hiện trên app · phiếu giấy (Thùy 14/12 — ĐÃ build, mig `202612141921`).**
> Thùy: *"Giao bài tập này có tuỳ chọn hiện trên app của học sinh không — và vẫn phải có chế độ để in như bình thường."* · *"Bài tập bổ trợ chủ yếu là giao điện thoại, in giấy là option hỗ trợ học sinh."* · *"Làm giấy thì ko tính nhập DCS, vì cái này là phát về nhà cho học sinh."*

- **Ô "📱 Hiện trên app học sinh" trong hộp Giao bài tập bổ trợ, mặc định BẬT.**
  - **Bật** (đường chính): như §6.3–§6.4 — nhóm treo trên app tới khi em nộp test.
  - **Tắt** = chỉ phát **phiếu giấy**: nhóm **không** hiện trên app em, **không** vào bất kỳ danh sách / số đếm "đang treo" nào (Hồ sơ, Danh sách bổ trợ, số của trợ giảng), không có test, không có gì để huỷ.
    Vẫn là một lần trưởng khối đã xem em; còn trong lịch sử (Hồ sơ: dòng "Chỉ phát phiếu giấy" 14 ngày) và Kho tài liệu để in lại. *(Thùy duyệt đề xuất này 14/12 — giấy không chấm nên không có gì đóng nó lại.)*
  - Tắt ô mà chọn nhóm **đang treo trên app** ⇒ nhóm vẫn ở trên app, ghi là "nhắc lại" như thường (ô này không gỡ được nhóm khỏi app — muốn gỡ thì Huỷ, có lý do).
- **Nhóm nào cũng IN được** (đang treo trên app lẫn phiếu giấy): mỗi em một phiếu, các nhóm → các dạng → **mỗi dạng một lô 3 câu**; kèm trang đáp án + lời giải (bỏ được bằng ô tick lúc in) để em tự dò.
  - **Phiếu giấy = lô luyện CHƯA LÀM kế tiếp của dạng.** Dạng còn lô em chưa trả lời câu nào ⇒ in đúng lô đó (in lại bao nhiêu lần cũng ra y phiếu cũ); hết ⇒ sinh lô mới, né câu em đã gặp ở nhóm đó (mọi lần giao).
  - Nhóm đang treo trên app: lô in chọn bằng bộ chọn của app (MCQ trước, chừa câu cho test) và **chính là lô em gặp khi bấm Luyện** — em làm giấy hay app đều là một bộ câu. Dạng không có câu làm được trên app (Hình mô hình, dạng chỉ có tự luận) ⇒ lô lấy bằng bộ chọn của giấy (mọi loại câu) và chỉ nằm trên giấy.
  - Nhóm phiếu giấy: luôn bộ chọn của giấy.
  - Lô in sẵn mà em chưa làm **không tính** là "đã luyện" (số lô, "luyện gần nhất" chỉ đếm bài em có trả lời); điều kiện mở Test không đổi (mỗi dạng phải có câu trả lời trên app).
- **Giấy KHÔNG chấm:** không có màn / hàm nào nhập Đúng / Sai từ phiếu này. Kết quả, đo, nhóm rời — chỉ từ bài em làm trên app. Phiếu là bản hỗ trợ em làm ở nhà.
- **In ở đâu:** Hồ sơ học tập (từng nhóm · cả các nhóm đang treo · in lại phiếu giấy) · Danh sách bổ trợ › Bài tập bổ trợ (nút 🖨 theo từng em) · Kho tài liệu › Bài tập bổ trợ cá nhân › "Giao theo nhóm" (mọi lần giao theo khoảng ngày). In cả lớp một lượt: bước 5.
- **Ai in:** nhân sự xem được môn, hoặc được phân công lớp của em. **Ai giao** (cả hai kiểu): như cũ — trưởng khối đúng khối / trưởng bộ môn.
- **DB:** `bt_nhom_treo.dong_kieu` thêm `'giay'` (dòng sinh ra đã đóng, `dong_at = giao_at`) · `bt_nhom_treo_bai.chi_giay` (lô chỉ để in) · `fn_bt_giao_phieu_giay` (giao tắt ô) · `fn_bt_phieu_in` (nội dung phiếu, sinh lô khi cần) · `fn_bt_phieu_kho` (danh sách ở Kho) · `fn_hs_bt_luyen_sinh` trả lại lô chưa làm.
- **CTO tự quyết, Thùy nói ngược thì đổi:** (1) phiếu kèm trang đáp án + lời giải theo mặc định — vì không ai chấm, em cần cái để tự dò; (2) mỗi dạng 3 câu như một lô trên app, không có ô chọn số câu; (3) in **không** ghi dấu "đã in" — in là đọc, chỉ sinh lô khi dạng chưa có lô chưa làm.

## 7. Buổi bổ trợ của lớp

> ⚠ **Đổi ở bước 5 (§0a.1 điểm 4): ca CỐ ĐỊNH, mặc định cả lớp đi, đánh dấu em vắng — không còn "tự nguyện, tick ai đến".** Các gạch dưới đây là luật 04/12, đang là thứ DB chạy;
> từ 14/12 màn chỉ hiện dòng buổi bổ trợ ở lớp ĐÃ có khung (chưa lớp nào có), không cho đặt khung mới tới khi bước 5 xong.

- Ngoài 2 buổi chính, mỗi lớp luyện đề có **một buổi bổ trợ mỗi tuần, riêng từng lớp** (Thùy: *"Đến riêng từng buổi"*), nằm trên thời khoá biểu như một ca cố định có phòng, giờ, người đứng.
- **Tự nguyện** (Thùy: *"tự nguyện thôi"*): em không đến **không tính vắng, không sinh bù**, không báo phụ huynh. Buổi này không có ET, BTVN, đánh giá.
- **Không mở ca, không khoá bài.** Người đứng buổi chỉ hỗ trợ; em vẫn thao tác trên app của em. Màn của người đứng (§8) chỉ để nhìn + tick em nào có đến (để biết ai đã được hỗ trợ và để tính công).
- Buổi diễn ra **không làm nhóm nào rời danh sách** — chỉ test mới gỡ (§6.3).

## 8. Trợ giảng — việc là GIẢM SỐ NHÓM ĐANG TREO

> Thùy 04/12: *"Nhiệm vụ của TA là phải giảm số nhóm bài đang treo."*

- Số đo chính của trợ giảng lớp luyện đề: **số nhóm đang treo của lớp** (tổng mọi em), kèm: số đầu tuần (máy chụp 00:00 thứ Hai) · gỡ được trong tuần (em test xong) · mới giao trong tuần · nhóm treo lâu nhất.
- Màn trợ giảng: bảng **từng em** (số nhóm treo · lâu nhất · các nhóm kèm số ngày · lần luyện gần nhất · gỡ tuần này), em treo nhiều nhất ở trên; và bảng **theo nhóm** (nhóm nào nhiều em treo ⇒ nên giảng chung ở buổi bổ trợ).
- Màu theo số ngày treo: dưới 5 ngày xám · 5–8 vàng · từ 9 ngày đỏ — **chỉ để nhìn**.
- Cùng các số này hiện ở Hồ sơ (từng em), Danh sách bổ trợ và báo cáo tuần của trưởng khối.
- Số nhóm treo có vào **hiệu suất / lương** trợ giảng hay không: chưa quyết — §13 câu 2. Bản đầu chỉ hiển thị.

## 9. App học sinh của lớp luyện đề

> Thùy 04/12: *"Bỏ toàn bộ các tính năng khác đi. Chỉ giữ lại các tính năng luyện đề, ET, Bài tập được giao… thôi."* · *"Thực ra là không cần hiển thị thôi chứ không bỏ tính toán."*

**Hiện (sáu ô, khối Học tập):**

| Ô | Nội dung |
|---|---|
| Bài trên lớp | Đề của buổi (đang mở / đã làm); buổi thường thì bài giáo trình như cũ |
| BTVN | Đề về nhà + BTVN thường |
| ET | Như cũ — chỉ có bài ở buổi không luyện đề |
| **Bài tập bổ trợ** (mới — dùng lại chỗ của ô "Bài tập được giao" đang để "Sắp ra mắt") | Các nhóm đang treo, cũ nhất ở trên; số trên ô = số nhóm treo; lịch buổi bổ trợ của lớp; "đã xong gần đây" |
| **Luyện đề** (mới — thay ô "Làm đề thi thử") | Tab *Thư viện* (đề bật cho tự luyện) · tab *Đã làm* (mọi đề: trên lớp, BTVN, tự luyện — kèm điểm) |
| Thông tin học tập | Giữ; thêm điểm các đề gần nhất |

**Ẩn (vẫn tính ngầm, bật lại là có):** Học tập / Tự luyện · Mục tiêu tuần · Sổ tay kiến thức (cũ) · cả khối Giải trí (Thế giới BK · Nhiệm vụ · Bảng xếp hạng · Thư viện BK · Trò chơi · Thành tựu · Ví xu · May mắn) · dải chuỗi · huy hiệu Rank · lịch ca bổ trợ.
Sổ tay mới (sổ tay bài tập — `spec-builder.md` §7) xong thì thêm lại thành ô thứ bảy.

- "Việc tiếp theo" ở đầu màn: đề trên lớp hôm nay → BTVN chưa nộp → nhóm bổ trợ treo lâu nhất.
- Dựng bằng `skin/KhungHS` theo style em đang chọn; hai ô mới phải có icon ở **mọi** style (`npm run check:style-hs`).

## 10. Màn nhân sự

- **Hồ sơ học tập** của em lớp luyện đề — giữ màn đang chạy, đổi / thêm khối:
  - thêm **Các đề đã làm** (ngày · đề · loại · điểm · Phần I / II / III · thời gian làm; đề tự luyện hiện mờ, ghi "không tính");
  - thêm **Đúng/Sai theo chủ đề** (§5);
  - ~~khối "Kế hoạch đang triển khai" thay bằng **Bài tập bổ trợ đang treo**~~ → **14/12: hai khối đứng SONG SONG cho mọi em** — "Kế hoạch đang triển khai" (L1–L4, kèm Kết luận hôm nay) và ngay dưới là **Bài tập bổ trợ** (nhóm · ngày giao · số ngày · lần nhắc · em đã luyện gì · đã xong 14 ngày) + nút **Giao bài tập bổ trợ**;
  - "Lịch sử bổ trợ" thêm dòng kiểu *Bài tập* (giao → test, sau mấy ngày, điểm test);
  - "Từng buổi học": buổi luyện đề hiện card điểm đề thay card ET.
- **Danh sách bổ trợ:** thêm tab thứ năm **Bài tập bổ trợ** (hình thức tự làm; 14/12: liệt kê mọi lớp CÓ bài tập — đang treo, hoặc giao / rời trong tuần) — không lẫn vào tab Yếu L2–L4; tab Tổng thêm cột hình thức; Dashboard có khối số nhóm treo theo lớp.
- **Kho đề thi:** công tắc "cho tự luyện" trên từng đề; ~~nút Giao của lớp luyện đề còn hai lựa chọn *Trên lớp* · *BTVN*~~ → **14/12:** hộp Giao của mọi lớp có mục "Học sinh làm thế nào", trong đó có *Làm cả đề trên điện thoại* (§2).
- **Thời khoá biểu:** ca của lớp có loại *buổi thường* / *buổi bổ trợ*.

## 11. Hiện trạng (dò 04/12) → việc phải làm

Chỉ làm khi Thùy ra lệnh, từng đợt. Tên bảng / cột dưới đây là hướng, chốt lúc viết migration (đọc `spec-kien-truc.md` §9, §12 trước).

**Đã có sẵn — dùng lại, không dựng mới**
- Màn làm đề kiểu thi `LamET`: lưu từng câu lên máy chủ ngay khi chọn (`luuDapAnET`), đồng hồ từ `bai_lam.bat_dau_at`, nộp + chấm ở máy chủ (`et_nop` → `_et_cham`: Đ/S bậc 0,1 / 0,25 / 0,5 / 1; trả lời ngắn so `fn_tln_normalize`), trigger chặn sửa sau nộp / quá giờ.
- Ô 4 ký tự của Phần III (`kieu_nhap='phieu_4o'`, component `ONhap4O` — 4 ô + bàn phím 1–9 · − · 0 · phẩy) — tấm tô **thay bàn phím của đúng component này**; dữ liệu và cách chấm không đổi.
- `fn_de_thi_mo` (lượt thi `bai_test.loai='de_thi'`, đã tính đo kênh test) · `fn_de_thi_gan` (bản gán vào buổi, in được) · `fn_de_thi_ket_qua` · `fn_de_thi_thu_bai` · `fn_de_thi_diem_cua_toi`.
- Thi thử cá nhân `bai_test.loai='thi_thu'` (`fn_hs_thi_thu_bat_dau`, đang dùng ở Ôn thi) — **đã không tính mastery** ⇒ nền cho Thư viện.
- Hệ đề xuất nhóm `fn_btk_goi_y` · popup chốt `BoTroPopup` · quyền chốt `_bt_duoc_chot` · bộ chọn câu `_btyeu_chon_cau_khac` (không phụ thuộc ca, gọi được cho em × dạng).
- Loại buổi khác `thuong` vốn không sinh việc ET / BTVN / bù ⇒ buổi bổ trợ của lớp chỉ cần một loại buổi mới.
- Công tắc tính năng theo lớp (`tinh_nang_lop`) và danh sách ô theo cấp trong `HocSinhApp.tsx`.

**Đợt 1 — Tấm tô trả lời ngắn + luyện đề trên lớp**
1. Thuộc tính giai đoạn của lớp (+ vết) và màn bật / tắt.
2. Giao *Trên lớp* cho lớp luyện đề: một lượt gọi tạo cả bản gán vào buổi (để in) lẫn lượt thi có đồng hồ, **không khoá đáp án sau nộp** (hiện `fn_de_thi_mo` mặc định khoá).
3. BTVN từ đề: làm kiểu "cả đề rồi nộp" trên màn làm đề kiểu thi nhưng vẫn là BTVN khi tính đo (hiện BTVN đi màn `LamBai`, chấm từng câu ở client) ⇒ cần tách "cách làm" khỏi "loại bài".
4. Tấm tô 4 cột thay bàn phím trong `ONhap4O` (bấm vào ô mới hiện); Phần I, II giữ nguyên; màn kết quả theo phần.
5. `fn_viec_buoi_thuong_loc`: buổi có bài đề trên lớp ⇒ bỏ việc ET; BTVN là đề ⇒ bỏ việc chấm BTVN.
6. Trợ giảng nhập thay (hàm ghi thay có vết) · màn theo dõi trong buổi.
7. Kho đề thi: chặn giao đề không đúng khuôn / đáp số không tô được 4 ô.

> **Đã build 04/12 (tối)** — mig `202612041921` · `202612041929` · `202612041930` · `202612041940`:
> - **(4) xong.** Tấm tô 4 cột thay bàn phím ở `ONhap4O`, áp cho MỌI bài có `kieu_nhap='phieu_4o'` (mọi khối). Đáp số kho ghi dấu chấm ("1.5") giờ cũng được nhận là 4 ô (`_de_thi_hop_le_4o` soi sau khi đưa về cách ghi của phiếu); "Đáp án đúng" hiện bằng 4 ô.
> - **(1) xong.** `lop.giai_doan` ('hoc' | 'luyen_de') + sổ vết `lop_giai_doan_log` (trigger ghi) + `fn_lop_giai_doan_dat`. Người đổi được = người chốt bổ trợ của (môn, khối) đó (`_bt_duoc_chot`). Màn: nút "Giai đoạn" ở đầu màn chi tiết lớp (Quản lý lớp).
> - **(2) xong.** `fn_luyen_de_giao(đề, lớp, ngày)`: một lượt gọi = bản gán Giáo trình buổi (in) + lượt làm cả đề có đồng hồ (phút theo đề, mặc định 90), không khoá đáp án, nhãn `bai_test.luyen_de='tren_lop'`. Kho đề thi → Giao đề: chọn lớp luyện đề thì còn hai lựa chọn *Trên lớp · làm cả đề* và *BTVN*. App HS xếp bài này vào ô "Bài tập trên lớp". Một buổi một đề: bản gán của buổi đó không mở thêm được bản làm từng câu.
> - **(7) xong.** `fn_luyen_de_kiem_de`: đã duyệt · không thiếu dữ liệu · đúng 12 – 4 – 6 (Đúng/Sai đủ 4 ý, không loại câu khác) · đáp số Phần III tô được. Hộp thoại giao nêu rõ câu vướng và khoá nút. Đo 40 đề mới duyệt nhất: 35 giao được, 3 sai khuôn, 2 vướng đáp số.
> - **(5) KHÔNG sửa hàm việc — dùng cơ chế sẵn có.** Buổi không có tài liệu ET thì việc ET vốn tự đóng 1 giờ sau giờ tan (`_buoi_tu_dong_khong_et_btvn`, Thùy 28/10) ⇒ buổi luyện đề không để lại việc ET tồn, mọi nơi đọc mốc `et_dong_at` nhất quán. Lệch so với câu chữ §4: việc ET vẫn hiện trong danh sách tới 1 giờ sau tan ca rồi mới tự đóng. Phần "BTVN là đề ⇒ không sinh việc chấm" đi cùng (3).
> - **(3) xong** (mig `202612041952` · `202612041953`). `fn_luyen_de_giao(…, 'btvn')`: một lượt gọi = bản gán BTVN của buổi (in) + bài làm cả đề rồi nộp một lần trên app, không khoá giờ, hạn = luật hạn BTVN đang chạy, nộp sau hạn vẫn nhận (tính nộp muộn). **Tách cách làm khỏi loại bài:** bài vẫn là `loai='btvn'` (đo, hạn, đóng việc đi đường BTVN), nhãn `luyen_de` quyết định *làm kiểu thi* — hai trigger ghi bài, `et_de` và policy đọc câu của học sinh nhận nhãn này (đáp án chỉ lộ sau khi nộp). App HS: bài ở ô BTVN, mở màn làm đề. **Việc chấm BTVN:** `_btvn_app_tu_dong` (tự đóng đúng giờ hết hạn, Thùy 04/11) nhận thêm BTVN là đề của lớp luyện đề ở mọi khối ⇒ không ai phải chấm; với bài làm kiểu thi "có làm" = **đã nộp** (bài tô dở chưa nộp tới hạn = chưa làm, nộp sau thành nộp muộn); **không tự gán thái độ "Chưa nghiêm túc"** khi em để trống câu (§13 câu 7). Còn nguyên luật cũ của hàm đó: tới hạn mà chưa em nào làm trên app thì máy không tự đóng (trợ giảng đóng tay).
> - **(6) xong** (mig `202612041951` · `202612041953`). Trợ giảng nhập thay: Kho đề thi → "Các lượt thi trên app" → Kết quả → nút **✍ Nhập thay** ở em chưa nộp → phiếu 22 câu (nạp sẵn phần em đã tô dở trên máy) → Nộp thay. `fn_luyen_de_nhap_thay` kiểm dạng từng đáp án, nộp + chấm trong một giao dịch, ghi `bai_lam.nhap_thay_boi / nhap_thay_at`; bảng kết quả hiện "nhập thay · tên người nhập". **Chỉ cho đề làm trên lớp**; em đã nộp thì từ chối. Theo dõi + thu bài trong buổi: bảng "Các lượt thi trên app" (đã có); BTVN làm cả đề có bảng kết quả ngay ở dòng "Đã gán vào buổi" (không có nút thu bài).
> - **Chờ người sửa đáp số (không tự sửa):** 3 câu của đề đã duyệt không tô được trên 4 ô — `T11200000012087` (11664) · `T1120000001334` (65.41) · `T112020401371` (14.83).

**Đợt 2 — Bài tập bổ trợ**
1. `bo_tro_de_xuat`: thêm hình thức (`ca` / `tu_lam`); `muc` thành "không áp dụng" với `tu_lam` (hiện `NOT NULL`, CHECK 1–4); chỉ mục "một hoạt động mở" (`bo_tro_de_xuat_mo_uq`) thu về hình thức `ca`.
2. Sổ nhóm treo: một bảng thường có `mon` (em × môn × nhóm; ngày giao · lần chốt gốc · đóng lúc nào, vì test hay huỷ) + danh sách dạng của nhóm; đóng bằng trigger khi bài test nộp. Đóng là trạng thái suy từ bảng khác ⇒ trigger, không cho app tự ghi.
3. `fn_bt_chot` nhánh `tu_lam` (cộng dồn / nhắc lại) · `fn_bt_huy` cho từng nhóm · `bt_hoat_dong_v`, `fn_bt_ds`, `fn_bt_dashboard`, `_ho_so_ngay` đọc thêm hình thức mới.
4. Hàm học sinh: danh sách nhóm treo (một lượt gọi) · sinh lô luyện · sinh test — security definer vì `_kho_snapshot_cau` đã thu quyền; không còn điều kiện "đúng ngày ca + có mặt".
5. Màn app `BaiTapGiaoHS` (đang là "Sắp ra mắt") thành màn thật; ô `bai_tap_giao` vào bộ ô lớp luyện đề.
6. Thời khoá biểu + `buoi_hoc.loai` thêm loại buổi bổ trợ của lớp (nới CHECK); tick có đến.
7. Màn trợ giảng "nhóm đang treo" + số đầu tuần (đăng ký bộ điều phối `tinh_san_dang_ky`, không cron riêng).
8. 15 đề xuất L2 khối 12 còn treo "chờ duyệt" theo luật cũ: liệt kê, hỏi Thùy rồi mới đóng (Luật xoá).

> **Đã build 04–05/12 (đêm)** — mig `202612042138` · `202612042139` · `202612042140` · `202612042141` (thử trọn trong ROLLBACK trước khi áp; gọi qua REST sau khi áp: API vẫn thấy đủ bảng). **Lệch hướng ban đầu — ghi lại:**
> - **(1) KHÔNG đổi `bo_tro_de_xuat`.** Bài tự làm là sổ RIÊNG (dưới); phần chung với hình thức ca chỉ là kết luận ở Hồ sơ: `bo_tro_ket_luan.hinh_thuc` ('ca' | 'tu_lam'). CHECK cũ `bo_tro_ket_luan_dx_ck` được THAY bằng `bo_tro_ket_luan_dx_ht_ck` (rộng hơn: dòng `tu_lam` không có đề xuất, kiểu chot / giu / huy) — dòng cũ đều qua, không mất gì. Đề xuất cũ, mức L, chỉ mục "một hoạt động mở" giữ nguyên cho hình thức ca.
> - **(2) xong.** `bt_nhom_treo` (em × môn × nhóm; `nhom` chụp lúc giao, `dang[]`, giao_at · đóng lúc nào · `dong_kieu` test | huy · lý do · bài test đóng) — mỗi (em, môn, nhóm) tối đa một dòng đang treo. `bt_nhom_treo_giao` = từng lần giao (lần 1, 2…, nối `bo_tro_ket_luan`). `bt_nhom_treo_bai` = bài luyện / test sinh cho nhóm (bảng nối thay cho cột ở `bai_test`). Đóng = trigger `trg_bt_nhom_treo_dong` trên `bai_lam` khi bài test của nhóm sang `da_nop` (đo lệnh ghi: ~7 ms). App không ghi trực tiếp bảng nào.
> - **(3) xong.** `fn_bt_giao_bai_tap(em, môn, nhóm[], ghi chú)` — người chốt khối, lớp phải luyện đề; nhóm mới ⇒ treo lần 1, nhóm đang treo ⇒ "nhắc lại · lần n" (ngày treo vẫn tính từ lần giao đầu); nhóm đã rời mà giao lại ⇒ thẻ mới. `fn_bt_huy_nhom(id, lý do)` — chỉ người chốt khối, lý do bắt buộc. `fn_bt_chot` chặn lớp luyện đề (đi đường giao bài tập). `fn_bt_ket_luan` ở lớp luyện đề: còn treo ⇒ chỉ "Giữ nguyên" / giao thêm; hết treo ⇒ "Không cần". `_ho_so_ngay` thêm `luyen_de` + `bai_tap` ⇒ Hồ sơ của em lớp luyện đề thay khối "Kế hoạch đang triển khai" bằng **Bài tập bổ trợ đang treo** (số ngày có màu, nhắc lại lần n, đã luyện x/y dạng, test dở, Huỷ nhóm kèm lý do, "Đã xong 14 ngày") + popup chốt chế độ "Giao bài tập" (không mức, không ưu tiên, không tick sẵn). **`bt_hoat_dong_v` / `fn_bt_ds` / `fn_bt_dashboard` KHÔNG đổi** — bài tự làm không có ca nên không thuộc các danh sách xếp ca; nơi đọc là tab mới "Bài tập bổ trợ" ở Danh sách bổ trợ.
> - **(4) xong.** `fn_hs_bai_tap_bo_tro()` (một lượt gọi: nhóm treo kèm dạng, luyện, test dở, "vì sao có bài" = câu sai ở bài có tính đo 30 ngày trước lần giao đầu; đã xong 14 ngày; lịch buổi bổ trợ của lớp) · `fn_hs_bai_tap_dem()` · `fn_hs_bt_luyen_sinh(nhóm, dạng, 3)` (né câu đã gặp trong nhóm, chừa 2 câu cho test, hết câu mới thì ôn lại; Hình mô hình chưa có) · `fn_hs_bt_test_sinh(nhóm)` (đang dở thì trả lại bài cũ; mỗi dạng phải đã luyện ≥ 1 lô; 6–10 câu, ≥ 2 câu mỗi dạng, tối đa 5 dạng; câu chưa gặp trước). Luyện = `bai_test.loai 'bo_tro'` (màn LamBai, không tính đo), test = `'bo_tro_test'` (màn LamET, nộp qua `et_nop`, tính đo như test bổ trợ yếu).
> - **(5) xong — tạm.** `BaiTapGiaoHS` là màn thật (danh sách cũ nhất trên · thẻ nhóm: vì sao, lưới dạng, Test · Đã xong gần đây · lịch buổi bổ trợ). Chưa có bộ ô theo giai đoạn (đợt 3) ⇒ ở màn chính hiện **thẻ suy ra "Bài tập bổ trợ · n nhóm đang chờ em" CHỈ khi em có nhóm treo** (Thùy 03/10: ô derive chỉ hiện khi có bài), thay cho "số trên ô".
> - **(6) xong — KHÔNG thêm loại vào `thoi_khoa_bieu` / `buoi_hoc`.** ~20 hàm DB + 12 chỗ ở app đọc mọi dòng TKB như buổi chính (sinh buổi, việc ET, hạn bài, buổi kế tiếp, việc OPS…), `buoi_hoc_hs.co_mat` được đếm ở chuyên cần — thêm loại là phải lọc đủ ~30 chỗ, sót một chỗ là buổi tự nguyện sinh ET / vắng / bù. Dựng theo tiền lệ `lich_truc_bo_tro`: `lop_bo_tro_lich` (khung hằng tuần của lớp: thứ, giờ, phòng, người đứng, hiệu lực; mỗi lớp một khung đang chạy; đổi thứ / giờ = Kết thúc rồi đặt khung mới, khung mới bắt đầu từ ngày sau) + `lop_bo_tro_den` (tick có đến, ghi nối, trạng thái = lần ghi mới nhất; buổi chưa diễn ra không tick được). `fn_phong_lich` chiếu khung lên từng ngày (nguồn 'bo_tro', mã `btl-…`) ⇒ phòng bị chiếm thật; đặt khung kiểm trùng phòng 4 tuần tới (trùng buổi chính / test / hoạt động ⇒ chặn, trùng bổ trợ ⇒ cảnh báo). Hàm: `fn_lop_bo_tro_lich_luu` · `fn_lop_bo_tro_lich_dong` · `fn_lop_bo_tro_buoi` (em của lớp + nhóm đang treo + có đến — một lượt gọi) · `fn_lop_bo_tro_tick`. Màn: dòng "Buổi bổ trợ" trên thẻ từng lớp ở tab Bài tập bổ trợ (Đặt lịch / ✎ / "Có đến dd/mm: n em" ⇒ hộp tick, lùi từng tuần).
> - **(7) xong — số đầu tuần SUY TỪ SỔ, không đăng ký bộ điều phối.** `fn_bt_nhom_treo_lop(môn, lớp, của tôi)`: theo lớp (đang treo · đầu tuần = treo lúc 00:00 thứ Hai · gỡ trong tuần · mới giao · huỷ · lâu nhất · khung buổi bổ trợ), bảng từng em, bảng theo nhóm. `giao_at` / `dong_at` không đổi được nên "đầu tuần" đọc lại lúc nào cũng ra cùng số ⇒ không cần bảng chụp; đo ~70 ms. Hai cửa: tab "Bài tập bổ trợ" ở Danh sách bổ trợ (môn trong phạm vi) và lá mới **Vận hành › Bài tập bổ trợ (lớp luyện đề)** (`bt_nhom_treo`, cấp cho Trợ giảng + mọi vai có Danh sách bổ trợ; trợ giảng thấy lớp mình được phân công). Số nhóm treo chưa vào hiệu suất / lương (§13 câu 2).
> - **(8) xong — Thùy chốt 05/12 "Đóng khi bật luyện đề"** (mig `202612050958`). `fn_lop_giai_doan_dat`: đổi lớp sang luyện đề ⇒ trong cùng giao dịch ĐÓNG mọi đề xuất bổ trợ xếp ca còn treo (nháp / chờ duyệt / bị trả lại) của em đang học lớp đó, đúng môn của lớp — `trang_thai=huy`, `dong_kieu=luat_cu`, lý do "Lớp … chuyển sang giai đoạn luyện đề", có vết log; không xoá. Đề xuất đã duyệt (đang có ca) không đụng; về lại "học chương trình" không mở lại. Áp cho 15 đề xuất L2 khối 12 Toán chờ duyệt từ 02/12 (12A1 × 9 · 12B1 × 6) **khi Thùy / trưởng khối bật giai đoạn cho hai lớp đó** — thử trong ROLLBACK: đóng đúng 15, Hồ sơ hết "đề xuất đang treo". Hộp xác nhận ở nút Giai đoạn (màn lớp) báo trước việc này.
> - **Chưa làm (đúng phạm vi):** thẻ Đúng/Sai theo chủ đề + bộ ô lớp luyện đề (đợt 3) · luyện dạng Hình mô hình (báo "chưa có") · số nhóm treo ở báo cáo tuần của trưởng khối.

**Đợt 3 — Dọn app + Hồ sơ Đúng/Sai + Thư viện**
1. Bộ ô của lớp luyện đề (registry theo giai đoạn lớp, không `if khối`), ẩn chuỗi / Rank / Giải trí; icon hai ô mới cho mọi style.
2. Ô Luyện đề: Thư viện (cờ "cho tự luyện" ở đề, đường `thi_thu`) + Đã làm.
3. Đo Đúng/Sai theo chủ đề: từng ý suy từ `bai_lam_cau.dap_an_hs` so `bai_test_cau.dap_an_key`, chủ đề từ `dai_bdm_kho_ds` / `hgt_bdm_kho_ds`; **bảng lưu sẵn** theo (em × môn × chủ đề), làm mới theo nhịp cache mastery (K3) — không quét lịch sử mỗi lượt mở hồ sơ.
4. Hồ sơ: ba khối mới (§10); hệ đề xuất + bài tập bổ trợ cho mục Đ/S.

## 12. CTO tự suy — Thùy nói ngược thì đổi

1. Chế độ bật theo **lớp**, bốn thứ đổi cùng lúc (§1).
2. Đề trên lớp và BTVN đều **hiện đáp án ngay sau khi nộp**, không chờ giáo viên mở (để em xem lỗi luôn; chữa trên lớp vẫn chữa).
3. BTVN từ đề **không khoá giờ**, chỉ ghi thời gian làm.
4. Thư viện chỉ gồm đề **được bật**, để em không làm trước đề thầy định dùng trên lớp.
5. Bài tập bổ trợ: **phải luyện ít nhất một lô ở mỗi dạng rồi mới mở Test** (giữ nhịp luyện → test của bổ trợ yếu; chặn bấm test bừa cho hết thẻ). Test khoảng 6–10 câu, ít nhất 2 câu mỗi dạng — số chính xác chốt sau khi đo kho.
6. Đúng/Sai: ngưỡng 80 / 50 theo ý, cửa sổ 5 đề gần nhất, dưới 2 câu là chưa đo (§5).
7. Câu bỏ trống không tính là lần đo sai (§5).
8. Màu số ngày treo 5 / 9 ngày (§8) chỉ để nhìn.
9. Buổi không giao đề vẫn là buổi thường có ET (§4).
10. Trợ giảng nhập thay khi em không có máy (§3).

## 13. Việc chờ Thùy

1. **Em vắng buổi luyện đề thì bù thế nào?** Đề xuất: bù = em làm chính đề đó ở nhà trên app (có đồng hồ), nộp xong là đóng nghĩa vụ bù, kết quả tính như bài trên lớp.
2. **Số nhóm treo có vào hiệu suất / lương trợ giảng không**, và công người đứng buổi bổ trợ tính theo gì (`spec-luong-gay.md`). Bản đầu: chỉ hiển thị, công theo buổi.
3. **Buổi bổ trợ:** thứ, giờ, phòng, người đứng của từng lớp — Lộc nhập thời khoá biểu khi đợt 2 xong.
4. **Mốc chạy thật** của đợt 1.
5. **Mục tiêu tuần** của lớp luyện đề phía nhân sự (ẩn trên app em rồi): còn công bố không, hay thay bằng số nhóm treo?
6. **App phụ huynh:** điểm các đề có hiện như điểm buổi không (đề xuất: có, dùng đường "điểm từng buổi" sẵn có); bài tập bổ trợ đang treo thì không hiện (luật "không làm màn nhóm yếu cho PH").
7. **BTVN là đề, em nộp mà để trống câu:** có ghi thái độ "Chưa nghiêm túc" như BTVN app thường không (luật 04/11)? Đang để: **không tự ghi** (bỏ trống câu khó ở một đề thi là chuyện thường; thà bỏ trống còn hơn đánh sai).
8. **Nhập thay cho BTVN là đề** (em không có máy ở nhà, nộp bài giấy): có cho không? Đang để: chỉ nhập thay được đề làm trên lớp.
9. **3 câu đáp số không tô được trên 4 ô** (§11) — ai sửa: người duyệt đề hay Claude theo luồng báo sai?

**Thêm 14/12 (từ đợt đổi logic §0a):**

10. **Bài tập giao mà TẮT "hiện trên app học sinh"** (bước 3): đề xuất — chỉ là phiếu giấy, có trong Kho tài liệu + lịch sử của em, **không** vào danh sách "đang treo" (vì không có đường nào đóng: giấy không chấm). **✅ Thùy duyệt 14/12 ("Làm bước 3") — đã build, §6.5.**
11. **14 đề xuất L2 Toán khối 12 đang "chờ duyệt"** (12A1 × 9, 12B1 × 5, luật cũ) + 1 đã duyệt ở 12B1: giữ để chốt xếp ca, hay đóng và chuyển sang giao bài tập? Thùy quyết từng lớp.
12. **Em vắng ca bổ trợ cố định của lớp 12** (bước 5): có tính chuyên cần / báo phụ huynh không? Đề xuất: hiện ở Hồ sơ, không tự báo phụ huynh, không sinh bù.
13. **App học sinh khối 12 có còn cần bộ ô gọn (§9) không**, khi không còn công tắc giai đoạn? Nếu còn ⇒ cần một công tắc khác theo lớp (`tinh_nang_lop`).

## 14b. Nhật ký quyết định — Thùy 14/12/2026 (ghi đè bảng 04/12 bên dưới ở các dòng trùng)

| Hỏi | Thùy trả lời |
|---|---|
| Có cần chế độ luyện đề | *"Ko cần chế độ luyện đề. Mọi học sinh đều có thể có chế độ Giao bài tập bổ trợ."* |
| Giữ hay bỏ giai đoạn của lớp | *"T nghĩ bỏ giai đoạn thôi đỡ rối vì kịch bản nó khó ổn định. Giai đoạn này có 2 cái chính thôi: làm đề trên lớp và giao bài bổ trợ. 2 cái này đều có rồi."* |
| Bài tập bổ trợ khác bổ trợ L1–L4 thế nào | *"Phân biệt ra 2 loại: 1 là phải đi bổ trợ L1–L4, còn giao bài tập bổ trợ nghĩa là giao thêm, ko tính bổ trợ yếu."* |
| Lớp thường: Chốt bổ trợ và Giao bài tập | Song song, hai nút riêng |
| Lớp 12 | *"Học sinh 12 có các ca bổ trợ cố định hàng tuần, mặc định là đi học, ko phải yếu hay gì cũng vẫn đi học như thường."* |
| Hiện trên app · in giấy | *"Giao bài tập này có tuỳ chọn hiện trên app của học sinh không — và vẫn phải có chế độ để in như bình thường."* · *"Bài tập bổ trợ chủ yếu là giao điện thoại, in giấy là option hỗ trợ học sinh."* · *"Làm giấy thì ko tính nhập DCS, vì cái này là phát về nhà cho học sinh."* |
| Bài giao mà tắt "hiện trên app" | Duyệt đề xuất của CTO (14/12, *"Làm bước 3"*): chỉ là phiếu giấy — có ở Kho tài liệu + lịch sử của em, không vào danh sách đang treo |
| Làm cả đề cho mọi lớp (bước 4) | *"Làm bước 4"* (14/12). CTO tự quyết trong lượt, Thùy nói ngược thì đổi: mặc định của hộp Giao vẫn là *Chỉ in phiếu* (không đổi thói quen của lớp thường; lớp 12 bấm thêm một lựa chọn) · ô *Kiểm tra* giữ cho mọi lớp · khung buổi bổ trợ của lớp không còn đòi "giai đoạn" (màn vẫn ẩn nút tới bước 5) |
| Kho tài liệu | Các **tab bật / tắt** (không phải cột): giáo trình + BTVN + ET (đi theo buổi) · MT · đề test đầu vào · bài tập bổ trợ · bài tập bổ trợ cá nhân |
| Thứ tự làm | Kho tài liệu → mở giao bài tập cho mọi em → ô hiện app + in → làm cả đề cho mọi lớp, gỡ giai đoạn → ca cố định lớp 12 |

## 14. Nhật ký quyết định — Thùy 04/12/2026

| Hỏi | Thùy trả lời |
|---|---|
| Làm trên giấy hay app | *"Trên lớp vẫn đang tô giấy cho quen tay. Nhưng vẫn làm luồng điền thẳng trên điện thoại."* · *"Khả năng chuyển hết về việc làm trên điện thoại đi… mỗi câu sẽ hiện cái tô màu giống hệt tô trên giấy."* |
| Cách nhập | *"Chỉ cần khác biệt chỗ trả lời ngắn thôi. Và khi học sinh click vào chỗ nhập thì mới hiện ra cái nhập."* ⇒ Phần I, II giữ nút đang chạy; bỏ tờ phiếu gom 22 câu của bản nháp đầu |
| Chấm từ scan | *"Không làm giấy."* ⇒ bỏ hẳn yêu cầu chấm tự động từ file scan nêu lúc đầu |
| Đề ở nhà | Có, cũng nhập trên điện thoại |
| ET, MT | *"Không còn ET MT nếu là luyện đề."* |
| Loại đề | *"Chỉ dùng form chuẩn."* |
| Buổi bổ trợ | Riêng từng lớp · tự nguyện |
| Ai giao | Trưởng khối vẫn xem hằng ngày, hệ đề xuất sẵn |
| Mức | *"Chỉ còn L2"* ⇒ tách thành hình thức riêng "Bài tập bổ trợ" (Thùy băn khoăn có nên sinh kiểu mới; CTO đề xuất tách, không mở ca cho trợ giảng) |
| Khi nào nhóm rời | *"Chỉ test xong thì nhóm mới rời. Không thì cứ treo tích luỹ ở đấy. Nhiệm vụ của TA là phải giảm số nhóm bài đang treo."* |
| Đúng/Sai | Tính vào phần yếu; Hồ sơ khối 12 có phần Đúng/Sai riêng |
| Thư viện | Có thư viện làm ở nhà · *"tự làm không tính"* |
| Sổ tay | *"Bỏ sổ tay cũ. Sắp tới có sổ tay mới rồi."* |
| Giải trí, xu… | *"Không cần hiển thị thôi chứ không bỏ tính toán."* |
| Thứ tự làm | Tấm tô trả lời ngắn + luyện đề trên lớp → Bài tập bổ trợ → dọn app + Hồ sơ Đúng/Sai |
