# spec-bo-tro.md — BỔ TRỢ: logic (loại · mức · đề xuất – duyệt · vòng đời case · nội dung ca · theo dõi) (spec #18 của bộ 20 spec)

> **⭐⭐ 03/12/2026 — Thùy chốt BỔ TRỢ THEO NGÀY (§0b): bỏ nhịp tuần của Yếu + Sau giờ, review từng em mỗi ngày ở Hồ sơ học tập, chốt hiệu lực ngay, mức L theo từng hoạt động. **§0b ĐÃ BUILD 03/12** (mig `202612031826_bo_tro_ngay_*`; kết quả + chỗ còn lệch ở §0b.8) — §3–§5, §7.1–§7.2 bên dưới là luật TUẦN cũ, giữ làm lịch sử; chỗ nào trái §0b thì §0b đúng.**
> **Trạng thái: THÙY CHỐT 17/11/2026** (trả lời 12 câu — bảng §12.0). Riêng **§7.4 Đuổi CHƯA CHỐT** (Thùy: "cần review lại kỹ hơn"). Thay bản tổng 13/11 (nay ở `_luu-tru/spec-bo-tro-ban-13-11.md` — **§41–§43 xếp lịch của bản đó + `spec-xep-bo-tro-chung.md` CÒN HIỆU LỰC tới khi spec #8 viết xong**).
> Việc code / DB phát sinh từ quyết định (gỡ trần, gỡ Bổ trợ Hình, L3/L4 vào ca khối, báo động theo tuần…) **chỉ làm khi Thùy ra lệnh** — danh sách §12.0 cột cuối + §12.2.
> **Gộp từ:** `spec-bo-tro.md` §0–§10 · `spec-xep-bo-tro-chung.md` (chỉ phần mức ↔ đơn vị, ưu tiên trong loại) · `_luu-tru/PLAN-botro-yeu.md` · `_luu-tru/PLAN-botro-yeu-ca.md` ·
> `_luu-tru/BKDEMY_CANHBAO_BOTRO_SPEC.md` (lịch sử, chỉ giữ ý "không quy kết nhân quả") · HANDOFF (mục bổ trợ 28/09 → 17/11) · DEVLOG 09/09 → 17/11 (quyết định có ngày, ghi `(Thùy dd/mm)`) · CLAUDE.md §1, §1.5, §4, §5 + đoạn MCQ bổ trợ.
> **Đối chiếu DB 17/11** (chỉ đọc: `pg_constraint`, `pg_trigger`, `pg_get_functiondef` 197 hàm, đếm dòng). Số trong file là số ngày 17/11. Chỗ DB / code lệch nguồn ⇒ **không sửa**, ghi §11–§12.
>
> **Ranh giới (chỉ trỏ, không chép):**
> luật đo (lần đo · công thức · dạng yếu · nhóm yếu · HS yếu · cache) ⇒ `spec-mastery.md` §2, §4, §5, §7 ·
> nhịp tuần · Mục tiêu tuần Phần 2 · Báo cáo tuần (Vào / Ra / Độ phủ / Hết yếu sau ca) ⇒ `spec-van-hanh-tuan.md` §1, §4, §5 ·
> câu nào là MCQ / form trắc nghiệm / kho chuẩn ⇒ `spec-kho-cau-hoi.md` ·
> **xếp lịch · phòng · đơn vị ca · suất TA · báo phụ huynh · điểm danh ca ⇒ #8 `spec-van-hanh-trung-tam.md` (chốt 17/11 — §13)** ·
> việc của TA trong ca · app TA · chấm công ⇒ #10 `spec-tro-giang.md` (chốt 17/11) · giao diện app HS ⇒ #12 `spec-app-hs.md`.

---

## 0. Đích

- Bổ trợ = **phần trung tâm làm thêm cho một em ngoài buổi chính khoá** để em bắt kịp: yếu ở kiến thức đã học (Yếu · Sau giờ), nghỉ buổi (Bù), vào lớp giữa chừng (Đuổi), Hình, ôn trước kỳ thi.
- Một câu spec này phải trả lời được: **em X đang ở loại bổ trợ nào, mức nào, ai quyết, đã học chưa, và sau khi học thì em có khá lên không.**
- **Không quy kết nhân quả** (nguyên tắc từ spec 05/07, còn hiệu lực): không cố chứng minh "khá lên nhờ bổ trợ". Chỉ ghi: trước ca em yếu ở đâu → ca dạy gì → sau ca mastery ra sao. Kết luận về hiệu quả là số tổng hợp nhiều ca.
- **Pure-derive (CLAUDE §1, §4):** không có bảng việc. "Em cần bù" = vắng mà chưa có buổi bù / chưa ghi không-bù. "Ca đang ở bước nào" suy từ dữ liệu con. Không tạo dòng chờ.
- **Mọi dữ liệu bổ trợ mang nhãn môn** (CLAUDE §1.6). Hiện chỉ Toán có case (17/11: 100 % case mở là Toán); thao tác phải chạy y hệt cho môn khác.

## 0b. ⭐⭐ BỔ TRỢ THEO NGÀY — Thùy chốt 03/12/2026 (thay nhịp tuần của Yếu + Sau giờ)

> **Trạng thái: LUẬT ĐÍCH đã chốt** (bàn 03/12; mockup `mockups/bo-tro-theo-ngay.html` bản 6 Thùy duyệt "Chốt, ghi spec"). **CODE / DB ĐÃ BUILD 03/12** (Thùy "Build luôn" — §0b.8) — §3–§5, §7.1–§7.2 là luật tuần cũ; trái §0b thì §0b đúng.
> **Đọc thế nào:** thiết kế mới · màn mới · hàm mới của bổ trợ Yếu / Sau giờ ⇒ theo mục này. Đã làm gì · còn lệch gì so với luật đích: §0b.8.
> **Phạm vi:** Yếu ca khối (L2–L4) + Sau giờ (L1). **Bù · Đuổi · Ôn thi không đổi** (§7.3, §7.4, §7.6).

> **14/12 — BÀI TẬP BỔ TRỢ đứng song song (luật ở `spec-luyen-de.md` §0a, §6):** ngoài "Chốt bổ trợ" (L1–L4, phải đi ca), Hồ sơ của MỌI em có thêm khối **Bài tập bổ trợ** + nút "Giao bài tập bổ trợ" —
> là giao THÊM cho em tự làm trên app, **không tính bổ trợ yếu**, không mức L, không ca. Mọi luật ở §0b (một hoạt động mở mỗi em × môn, Kết luận hôm nay, Danh sách bổ trợ tab Tổng / Sau giờ / Yếu) chỉ nói về L1–L4;
> nhóm bài tập đang treo không chặn "Không cần bổ trợ". Giao bài tập cũng tính là một lần đã xem em trong vòng mỗi ngày.

### 0b.1 Vòng mỗi ngày — trưởng khối xem TỪNG em
- **Mỗi ngày trưởng khối (đúng phạm vi môn × khối) mở xem Hồ sơ học tập của từng em có hoạt động mới; cần thì ghi một kết luận / chốt bổ trợ.** Xem hết từng em, không chỉ em có vấn đề — có chủ ý: *"đang muốn rèn luyện: cấp thấp nhất là phải view đến từng học sinh"* (Thùy 03/12). Em có vấn đề thì xem kỹ.
- **Hoạt động mới** của (em × môn) = thứ xảy ra SAU kết luận gần nhất của em đó: buổi học chính (ET · BTVN được chấm · đánh giá) · ca bổ trợ (yếu · sau giờ · bù · đuổi) · báo động của GV / TA · ghi chú hồ sơ do người khác ghi (§0b.6).
  **⭐ MỞ HỒ SƠ = ĐÃ XEM (Thùy 04/12 "Có những học sinh sẽ không chốt gì cả, chỉ xem thôi thì vẫn phải thay đổi theo"):** người có quyền chốt của khối mở Hồ sơ của em ⇒ hệ ghi một **lượt xem** (bảng `ho_so_da_xem`: em × môn · người · giờ; chỉ thêm) — không cần bấm gì. **Mốc đã xem** của (em × môn) = lượt xem hoặc kết luận gần nhất, tính theo em × môn chứ không theo từng người (như kết luận); người + giờ có lưu. Giáo viên / TA / Phó khối mở hồ sơ thì không tính.
  **Cửa sổ tính = 7 ngày gần đây (Thùy 04/12 "tối đa 1 tuần gần đây — 2 buổi là đủ"):** hoạt động trong 7 ngày xảy ra sau mốc đã xem = **chưa xem**; em chưa ai xem ⇒ mọi hoạt động 7 ngày của em đều chưa xem. Không có "ngày bắt đầu tính" cố định (mốc 03/12 của bản build đầu làm lớp học buổi gần nhất 02/12 trông như không có gì — đã bỏ).
- **Invariant R-RV** (CLAUDE §4, pure-derive — không bảng việc): ∀ (em × môn) có hoạt động mới ⇒ ∃ **lượt xem hoặc kết luận** của người có quyền chốt sau hoạt động đó. Thiếu ⇒ **việc tồn của trưởng khối**, cộng dồn qua ngày (trong cửa sổ 7 ngày); em tồn ghi "từ dd/mm" = ngày của hoạt động mới cũ nhất chưa được xem. Một lượt xem / một kết luận xoá hết tồn của em đó.
- **Kết luận KHÔNG bắt buộc cho mỗi lần xem** (Thùy 04/12) — chỉ ghi khi có quyết định. **Kết luận là một dòng thật** (em × môn · người · giờ · loại), chỉ sinh khi người bấm (CLAUDE §1.5):
  em không có hoạt động đang mở ⇒ **Không cần bổ trợ** | **Chốt bổ trợ** (mở hoạt động, §0b.2) · em đang có hoạt động mở ⇒ **Giữ nguyên** | **Sửa mức / nhóm** | **Huỷ** (có lý do).
- Em không có hoạt động mới vẫn mở Hồ sơ và chốt được bất kỳ lúc nào.
- **Số theo dõi việc review** (trưởng bộ môn nhìn, ở Dashboard §0b.5): theo khối — hôm nay đã xem x / y em · tồn (số em, từ ngày nào) · tỉ lệ "xem trong ngày" 7 ngày (hoạt động ngày D có lượt xem hoặc kết luận trong ngày D + 1) · số lượt chỉ xem · số lần chốt / không cần.
- Tải đo 03/12 (14 ngày, Toán): mỗi khối trung bình 8–24 em có buổi học mỗi ngày (K9 đỉnh 61) + ~18 lượt ca yếu / sau giờ cả trung tâm.

### 0b.2 Chốt — ở Hồ sơ, hiệu lực NGAY
- **Chốt ở Hồ sơ học tập, có hiệu lực ngay.** Không còn Nháp → Chốt & gửi → trưởng bộ môn Duyệt / Trả lại. Trưởng bộ môn **hậu kiểm**, không chặn (Thùy 03/12 "Đúng. hiệu lực ngay").
- **Bỏ nút Bổ trợ trên Dashboard học tập** (Thùy 03/12 "Bỏ"). Dashboard chỉ để nhìn tổng; bấm tên em ⇒ mở Hồ sơ.
- Popup chốt giữ như hiện tại: **mức L1–L4 · ưu tiên · nhóm bài · ghi chú**; nút cuối là **Chốt — hiệu lực ngay**.
- **⭐ Nhóm bài: hệ thống ĐỀ XUẤT, người chốt CHỦ ĐỘNG CHỌN** (Thùy 03/12). Danh sách đề xuất xếp thấp nhất trước, kèm lý do (% · số dạng yếu · báo động · đã bổ trợ mấy lần, gần nhất khi nào); **KHÔNG tick sẵn nhóm nào**. Chưa chọn nhóm ⇒ chưa chốt được. (Thay "nhóm yếu tick sẵn" của §4.1.) Xổ từng dạng như hiện tại; **"nhóm quyết, dạng thực thi"** và "hệ gợi ý dạng, người dạy chủ động sửa" giữ nguyên.
- Mức quyết định đường đi và người dạy như §3: L1 sau giờ (TA) · L2 ca khối (TA) · L3 ca khối (giáo viên) · L4 ca khối (chuẩn bị kỹ + đổi giáo viên).

### 0b.3 Hoạt động bổ trợ — đơn vị mới thay "lượt chốt tuần"
- **Một hoạt động = một em × một môn × MỘT LẦN chốt (mức + nhóm + ưu tiên) ⇒ MỘT ca.** **Mức L thuộc về hoạt động** — không phải nhãn của em, không thuộc tuần (Thùy 03/12 "Level là theo ca. Sau mỗi ca tự động reset"). "Em đang L mấy" = mức của hoạt động đang mở; không có hoạt động mở ⇒ em không có mức.
- **Mỗi (em × môn) tối đa MỘT hoạt động đang mở.** "Xong hoạt động nào là đóng hoạt động đấy và mở hoạt động tiếp theo" (Thùy 03/12): ca xong ⇒ hoạt động tự đóng; hôm sau trưởng khối xem kết quả ca trong Hồ sơ rồi quyết có mở hoạt động kế không.
- **KHÔNG trần · KHÔNG "1 tuần 1 lần" · KHÔNG hạn tự đóng · KHÔNG reset thứ Hai.** Hoạt động nằm đó tới khi diễn ra hoặc có người bấm **Huỷ** (Thùy 03/12 "không còn deadline nữa nên vẫn tồn tại ở đấy, và vẫn có nút Huỷ").
- **Trạng thái của một hoạt động** (chỉ Xong / Huỷ là lưu; phần còn lại suy từ dữ liệu con):

  | Trạng thái | Nghĩa |
  |---|---|
  | Chờ khởi tạo (L1) · Chờ xếp (L2–L4) | Đã chốt, chưa có ca |
  | Đã xếp · ngày dd/mm | Có ca, chưa diễn ra |
  | **Chờ xếp lại · lần n** | Em vắng / ca huỷ / PH từ chối ca đã xếp — hoạt động **không đóng**, quay về hàng chờ, hiện số lần đã xếp + lý do lần trước |
  | Chờ kết quả | Em đã có mặt, chưa nhập test / TA chưa hoàn tất |
  | Xong | Ca hoàn tất (TA hoàn tất · nhập Đ / C / S) — kết quả đọc từ test + mastery, không ghi "đạt / chưa đạt" (§5 luật 4 giữ) |
  | Huỷ | Có lý do + người huỷ + giờ |

- **Em vắng ca ⇒ hoạt động ở lại "Chờ xếp lại"** tới khi có người huỷ (Thùy 03/12 đồng ý; em vắng 3 lần vẫn nằm đó, hiện "lần 3"). **Luật 23/11 "mọi huỷ đều mất lượt" hết hiệu lực.**
- **Huỷ:** người xếp (Lộc) hoặc trưởng khối, **bắt buộc lý do** (danh sách lý do của §5 mục "Huỷ vì không xếp được" giữ); lý do hiện ở Hồ sơ và Danh sách bổ trợ. Em đã có mặt ở ca thì không huỷ được.
- **Sửa mức / nhóm của hoạt động đang mở:** được, tới lúc em có mặt ở ca.
- "Chờ N ngày" quá 7 ngày **tô đỏ — chỉ để nhìn**, không tự đóng.

### 0b.4 Xếp
- **Lịch khối vẫn cố định theo tuần** (#8). Cái đổi là cách xếp: **mỗi ngày Lộc nhận hoạt động mới để xếp** (Thùy 03/12) — hoạt động L2–L4 vừa chốt hiện ngay ở Cần xếp; xếp vào ca khối gần nhất còn chỗ, có thể sang tuần sau.
- **L1:** hàng chờ Sau giờ = mọi hoạt động L1 đang mở (bỏ điều kiện "duyệt trong tuần này"); ca khởi tạo sau buổi học kế tiếp của lớp. Em vắng ca sau giờ ⇒ quay lại hàng chờ, ghi "lần 2".
- Đơn vị · suất · phòng · báo phụ huynh · điểm danh ca: không đổi ⇒ #8 `spec-van-hanh-trung-tam.md`.

### 0b.5 Hai màn — mockup `mockups/bo-tro-theo-ngay.html` (bản 6)
**① Hồ sơ học tập (em × môn)** — Thùy 03/12: "Hồ sơ hiện tại đã ổn, thêm vài cái nhỏ". Bố cục **hai cột thẳng hàng 60 / 40**, giãn hết chiều ngang màn hình:

| Cột trái (60) | Cột phải (40) |
|---|---|
| **Mới nhất** (MỚI) — buổi học · buổi bổ trợ · báo động · ghi chú của **1 TUẦN gần đây (khoảng 2 buổi), hiện ĐỦ** (Thùy 04/12 — không chỉ phần chưa xem): dòng mới từ lần xem trước có **chấm xanh**, dòng đã xem có **✓**; đầu khối ghi "xem lần trước dd/mm · ai"; mỗi mục một dòng tiêu đề + các card nhỏ (ET, test, tag) | **Kế hoạch đang triển khai** (MỚI) — hoạt động đang mở (mức · ca · trạng thái · các bước Chốt → Xếp → Chờ ca → Có mặt → Kết quả) + nút **kết luận hôm nay** |
| **Mastery theo nhóm bài** — như hiện tại, vẫn đủ **5 lần đo gần nhất**; nhãn bổ trợ nằm dưới tên nhóm | **Lịch sử bổ trợ** (MỚI) — tóm tắt: Gần nhất · 30 ngày qua mấy ca · sau các ca đó hết yếu x / y dạng + 2 ca gần nhất; **Xem chi tiết ▸** mở popup bảng đầy đủ (mọi hoạt động, gồm cả bù, đuổi, huỷ) |
| **Ghi chú hồ sơ** (MỚI) — chỉ là chỗ nhập, nằm cuối (§0b.6) | **Từng buổi học** — chỉ **2 tuần gần đây**; mỗi buổi 2 dòng: tên buổi / các card nhỏ `ET 62%` · `BTVN 43%` (màu theo ngưỡng 80 / 50) + card tag khi có (Nộp muộn · Không làm · thái độ). **Không hiện cột điểm danh**; buổi em vắng hiện một card "Vắng · chưa bù / đã bù" thay ET |
| | **MT theo tháng** — như hiện tại |

- **Bỏ khỏi trang:** khối "Vấn đề cần để ý" · hàng số Chuyên cần / ET / BTVN / MT / Mastery · công tắc 2 tuần / 4 tuần · ô "Bổ trợ 2 tuần" cũ.
- **Cột học sinh bên trái — LUÔN hiện đủ cả lớp / cả khối, có mới hay không (Thùy 04/12 "Có mới hay không thì vẫn cần hiện đầy đủ. Chỉ là xem rồi thì có dấu tích"):** mặc định lọc **Tất cả** (lọc thêm Chưa xem · Đã xem). Mỗi em: **✓ = đã xem** (hồ sơ đã được mở xem hoặc đã kết luận, và từ đó chưa có gì mới — dấu bền, không chỉ "hôm nay"; **mở hồ sơ là ✓ lên ngay**) **hoặc** nhãn "từ dd/mm" = có hoạt động từ ngày đó chưa xem (trong 7 ngày); nhãn L khi em có hoạt động bổ trợ mở. Đầu mỗi lớp "✓ x / y"; đầu màn "Đã xem x / y em · hôm nay n" và "Tồn từ hôm trước n em".

**② Danh sách bổ trợ** — lá riêng, **tách khỏi hub Bù · Đuổi · Ôn thi** (nghiệp vụ khác nhau). Bốn tab:
- **Cả hai màn ① ② có ngay trong Phòng làm việc (Thùy 04/12):** tranh Chất lượng của phòng trưởng khối / trưởng bộ môn / giám đốc có mục **Hồ sơ học tập** và **Danh sách bổ trợ** — đúng hai màn này (lá ở sảnh vẫn giữ); bấm tên em trong phòng ⇒ mở Hồ sơ ngay trong phòng. Chi tiết: `spec-quan-ly-chat-luong.md` §5.
- **Tổng** — dữ liệu thô: **một dòng = một hoạt động** (em × môn × một lần chốt; lần trước là dòng khác), kể cả Xong và Huỷ. Cột: chốt ngày · học sinh · lớp · mức · nhóm · ưu tiên · trạng thái · ca · kết quả · người chốt. Lọc: môn · khối · lớp · mức · trạng thái · khoảng ngày chốt · người chốt · tên. **Chỉ để nhìn** — bấm dòng mở Hồ sơ.
- **Sau giờ · L1** và **Yếu · L2–L4** — nơi THAO TÁC (khởi tạo ca sau giờ · soạn · in · nhập kết quả; xếp ca khối · trạng thái ca · huỷ). **Bóc từ màn Bổ trợ đang có, chỉ chỉnh giao diện** (Thùy 03/12) — không dựng lại.
- **Dashboard** — riêng Yếu + Sau giờ: chốt mới hôm qua · đang mở theo trạng thái · chờ quá 7 ngày · số ngày từ chốt đến ca · xong / huỷ 7 ngày · **bảng review hằng ngày của trưởng khối** (§0b.1) · các số theo tuần (Tiến độ · Kết quả · Lấp đầy ca) giữ.

### 0b.6 Ghi chú hồ sơ
- Chỗ ghi **thông tin ngoài hệ thống** vào hồ sơ của em (ví dụ PH báo ở trường con học kém phần này). Một ghi chú = em × **môn** (CLAUDE §1.6) · nguồn (Phụ huynh · Giáo viên / TA · Khác) · nội dung · người ghi · giờ.
- **Ghi xong hiện ngay ở khối Mới nhất** — đó mới là chỗ đọc; khối Ghi chú ở cuối chỉ là chỗ nhập + danh sách cũ (Thùy 03/12).
- Chỉ thêm, không sửa, không xoá (CLAUDE §4 immutable append). Ai mở được Hồ sơ của em thì ghi được.
- Ghi chú do **người khác** ghi là một hoạt động mới ⇒ em vào hàng cần xem của trưởng khối; ghi chú do chính người review ghi không tự tạo việc tồn cho họ.

### 0b.7 Luật cũ HẾT HIỆU LỰC (đã gỡ ở DB + màn 03/12, trừ chỗ ghi ở §0b.8)
| Luật cũ | Ở đâu | Thay bằng |
|---|---|---|
| Chiều thứ Hai soi Dashboard, chốt bổ trợ tuần | §4.5 · `spec-van-hanh-tuan.md` §1 | Review + chốt hằng ngày ở Hồ sơ (§0b.1–2) |
| Nháp → Chốt & gửi → trưởng bộ môn Duyệt / Trả lại | §4 | Chốt hiệu lực ngay, trưởng bộ môn hậu kiểm |
| Nút Bổ trợ trên Dashboard học tập | §2, §4.1, §8 | Chốt chỉ ở Hồ sơ |
| Nhóm yếu tick sẵn trong popup | §4.1 | Đề xuất, không tick sẵn |
| Mức thuộc lượt chốt tuần, hết tuần về L0 (17/11) | §3 | Mức thuộc hoạt động, ca xong là hết |
| Mỗi vòng 1 tuần, reset 00:00 thứ Hai (02/12) · hạn 14 ngày | §5, §7.1 | Không hạn, không reset |
| Một em một lần xếp / tuần, mọi huỷ đều mất lượt (23/11) | §5 | Vắng / ca huỷ ⇒ Chờ xếp lại; chỉ Huỷ tay mới đóng |
| 1 tuần bổ trợ 1 lần (17/10) | §5 luật 1 | Không trần; mỗi lúc một hoạt động mở |
| Hàng chờ Sau giờ chỉ sống trong tuần được duyệt · reset thứ Hai · tự vắng thì huỷ buổi + đóng case (16/11, 21/11) | §7.2 | Hàng chờ = hoạt động L1 đang mở; vắng ⇒ quay lại hàng chờ |
| Nhãn "Tuần trước chưa xếp được" + nút Đề xuất lại (02/12) | §5 | Không còn — hoạt động chưa xếp vẫn nằm ở Cần xếp |

**Giữ nguyên:** luật đo + phát hiện theo nhóm (§2, `spec-mastery.md`) · thang L1–L4 và người dạy (§3) · ưu tiên Cao / Thường / Thấp · nội dung ca luyện → test, chọn câu, giấy / app (§6) · chỉ TEST tính mastery · case không ghi "đạt / chưa đạt" · điểm danh sau giờ, ai nhập Đ / C / S (§7.2) · **Báo cáo tuần · KPI trưởng khối · Mục tiêu tuần vẫn theo TUẦN** (Thùy 03/12 "Vẫn báo cáo tuần") — số tuần cộng từ các hoạt động trong tuần.

### 0b.8 Việc build — ĐÃ LÀM 03/12 (danh sách việc lúc chốt + kết quả bên dưới)
Trước khi thiết kế bảng / hàm: đọc `spec-kien-truc.md` §9 (phiếu 10 câu) + §12.
1. **Hoạt động + trạng thái:** quyết dùng lại `bo_tro_de_xuat` + `bo_tro_yeu` hay bảng mới; mã gốc bất biến của hoạt động; mỗi (em × môn) một hoạt động mở (ràng buộc DB).
2. **Kết luận review** (bảng mới, có `mon`, RLS) + hàm hàng review của MỘT trưởng khối (tốn theo một khối — K2) + số review theo khối (bảng tính sẵn nếu > 1–2 s).
3. **Ghi chú hồ sơ** (bảng mới, có `mon`, append-only, RLS).
4. **`fn_ho_so_hoc_tap`:** thêm Mới nhất · Kế hoạch đang triển khai · tóm tắt + bảng Lịch sử bổ trợ · ghi chú; bỏ cờ + hàng số khỏi màn (hàm cờ còn dùng cho chấm màu cột học sinh).
5. **Tắt nhịp tuần** (tắt đăng ký ở bộ điều phối, **không xoá** — Luật xoá): `btyeu_reset_tuan` · `sau_gio_reset_tuan` · `bt_muc_het_tuan` · `btyeu_het_han`; đổi `trg_btyeu_huy_buoi_dong_case` (buổi huỷ ⇒ case về chờ xếp lại, đếm lần); `_btnhe_tu_vang` (vắng ⇒ quay lại hàng chờ); `fn_btnhe_cho` · `fn_btnhe_tao` bỏ điều kiện tuần; mức ở `hs_level` suy từ hoạt động mở.
6. **Chốt hiệu lực ngay:** một hàm chốt (tính + ghi cùng transaction) thay `fn_btk_luu` → `fn_btk_gui` → `fn_btk_duyet`; `fn_btk_goi_y` bỏ tick sẵn; gỡ nút Bổ trợ ở Dashboard học tập.
7. **Màn:** Hồ sơ (bố cục §0b.5) · lá Danh sách bổ trợ 4 tab (bóc `BoTroNheScreen` · `XepLichBoTroYeuScreen` · `TrangThaiCaBoTroScreen` · Dashboard từ hub) · hub Bổ trợ còn Đuổi · Bù · Ôn thi · Lịch phòng · Lịch khối.
8. **Phần theo tuần đọc nguồn mới:** Mục tiêu tuần Phần 2 · `fn_bctk_so` (Vào / Ra · Độ phủ · Hết yếu sau ca) · `fn_bo_tro_dashboard_tuan` · `fn_botro_ket_qua_tuan` · KPI.
9. **Chuyển tiếp ngày bật:** case / lượt duyệt đang mở ⇒ thành hoạt động đang mở, không mất em nào; đo trước–sau số em đang mở.

**Kết quả build 03/12** — mig `202612031826_bo_tro_ngay_1_bang` → `_2_ham` → `_3_chuyen_tiep` ĐÃ ÁP (21:28); màn chờ DEPLOY ERP + app TA. Số theo việc ở trên:
1. **Hoạt động = dòng `bo_tro_de_xuat` đã duyệt** (mã gốc = `id`, không bảng mới). Thêm `dong_at` · `dong_kieu` (`xong` · `huy` · `luat_cu`) · `dong_boi` · `dong_ly_do`; `bo_tro_yeu.de_xuat_id` nối từng lần xếp ↔ hoạt động; unique index `bo_tro_de_xuat_mo_uq` = mỗi (em × môn) một hoạt động mở. **Trạng thái KHÔNG lưu** — view `bt_hoat_dong_v` suy từ case + buổi: chờ khởi tạo · chờ xếp · chờ xếp lại (đếm buổi huỷ của hoạt động) · đã xếp · chờ kết quả · xong · huỷ · hết hiệu lực (luật tuần).
2. `bo_tro_ket_luan` (chỉ thêm) · `fn_bt_review_hang(mon, khoi)` — một khối, ~150 ms ở K9 · `fn_bt_dashboard(mon)` tính trực tiếp ~250 ms (chưa cần bảng tính sẵn; vượt 1 s thì chuyển).
3. `ho_so_ghi_chu` + `fn_ho_so_ghi_chu_them` (chỉ thêm).
4. `fn_ho_so_hoc_tap` thêm khoá `ngay` (Mới nhất · Kế hoạch · Lịch sử · ghi chú · kết luận); phần cũ giữ nguyên.
5. Tắt đăng ký `btyeu_reset_tuan` · `sau_gio_reset_tuan` · `btyeu_het_han` (`bat = false`, không xoá dòng); `fn_btyeu_het_han_xu_ly` giữ chữ ký, không đóng case nào nữa. **Lệch chữ so với mục 5:** `bt_muc_het_tuan` GIỮ BẬT nhưng thân mới = lưới an toàn hạ mức về L0 khi em × môn không còn hoạt động / case mở (đúng ý "mức suy từ hoạt động mở"). `trg_btyeu_huy_buoi_dong_case` CHƯA TỪNG có ở DB — mig `202611231443` (đóng case khi buổi huỷ, trái §0b.3) **đã GHI SỔ 03/12 22:25 mà KHÔNG chạy SQL** (Thùy "Ghi sổ đi") để không ai áp nhầm: sổ ghi "đã áp" nhưng DB không có trigger / hàm đó, và không được dựng lại. Hiện buổi ca khối huỷ ⇒ case vẫn mở ⇒ hoạt động "Chờ xếp lại · lần n". Sau giờ: em vắng ⇒ lần xếp đó đóng, hoạt động Ở LẠI hàng chờ.
6. `fn_bt_chot` (chốt mới / sửa mức – nhóm, hiệu lực ngay, sửa được tới lúc em có mặt) · `fn_bt_ket_luan` (không cần · giữ nguyên) · `fn_bt_huy` (bắt buộc lý do; em đã có mặt thì không huỷ). Popup chốt không tick sẵn. Nút Bổ trợ ở Dashboard học tập mở Hồ sơ.
7. Màn: `src/screens/ketqua/HoSoHocSinh.tsx` (cột review) + `HoSoMotMan.tsx` · `src/screens/botro/DanhSachBoTroScreen.tsx` (lá `ds_bo_tro`, 4 tab) · hub Bổ trợ còn Dashboard · Đuổi · Bù · Ôn thi · Lịch phòng · Lịch khối · `src/lib/boTroNgay.ts`.
8. Phần theo tuần: KHÔNG phải sửa hàm — báo cáo tuần, `fn_dbht_bang`, `fn_bt_hien_tai_hs` đọc case + `hs_level` nên vẫn đúng. **Còn lệch §0b.9(3):** Mục tiêu tuần Phần 2 (`_mtt_tinh`) vẫn chỉ lấy lượt chốt TRONG tuần — hoạt động chốt tuần trước còn mở chưa vào mục tiêu tuần này.
9. Chuyển tiếp lúc bật: 661 lượt đã duyệt ⇒ **158 hoạt động giữ mở** (107 L1: 38 chờ khởi tạo · 68 đã xếp · 1 chờ kết quả; 48 L2 + 3 L3 chờ xếp) · 326 đóng "xong" · 21 "huỷ" · 156 "hết hiệu lực (luật tuần)". Không em nào đang có ca / case mở bị mất.

**Sửa 04/12 — mig `202612041418_bt_review_moi_14_ngay_dau_da_xem` ĐÃ ÁP (14:21):** `_bt_review_hs` + `_ho_so_ngay` bỏ mốc cứng `_bt_moc_bat()` và cửa sổ 30 ngày, tính "chưa xem" theo 14 ngày (§0b.1); `fn_bt_review_hang` trả thêm `da_kl` (em · lớp · khối) + `kl` (ngày kết luận gần nhất). `_bt_moc_bat()` còn lại cho `fn_bt_dashboard` (ngày bắt đầu đo nhịp review). Màn: cột học sinh mặc định Tất cả + ✓ bền; Mới nhất hiện đủ 14 ngày. Đo K9: review ~168 ms (không đổi) · `fn_bt_dashboard` 254 → ~600 ms. **Hệ quả lúc đầu:** chưa ai kết luận lần nào (`bo_tro_ket_luan` 0 dòng) ⇒ mọi em có buổi trong 14 ngày đều "chưa xem" và "Tồn từ hôm trước" = gần cả khối (K9 74 / 74), tới khi trưởng khối kết luận lần đầu cho từng em.

**Sửa 04/12 (2) — mig `202612041442_bt_da_xem_khi_mo_ho_so_7_ngay` ĐÃ ÁP (14:44), thay phần cửa sổ + dấu đã xem của mục trên:** bảng mới `ho_so_da_xem` (chỉ thêm, RLS, ghi chỉ qua hàm) · `fn_ho_so_da_xem(hs, mon)` — màn Hồ sơ gọi sau khi đã hiện dữ liệu; chỉ ghi khi người gọi qua cổng `_bt_duoc_chot` VÀ em đang có hoạt động chưa xem, còn lại trả `{ghi:false}` · `_bt_moc_xem(hs, mon)` = MỘT nguồn "mốc đã xem" (kết luận ∪ lượt xem) cho `_bt_review_hs`, `_ho_so_ngay`, `fn_ho_so_da_xem` · cửa sổ 14 ⇒ 7 ngày · `_ho_so_ngay` thêm khoá `xem` · `fn_bt_dashboard` tính nhịp cả lượt xem + thêm `xem` (lượt chỉ xem 7 ngày). `fn_bt_review_hang` không đổi thân (`da_kl` / `kl` nay mang nghĩa "đã xem"). Đo K9: review ~150–200 ms · dashboard ~450 ms · ghi lượt xem ~50 ms. **CTO tự suy, Thùy chưa nói ngược:** đã xem tính theo em × môn — cấp trên (trưởng bộ môn, quản trị) mở hồ sơ cũng làm em đó hết tồn với trưởng khối; muốn tính riêng từng người thì dữ liệu đã đủ (có cột người), chỉ đổi hàm đọc.

**Còn nợ / chờ Thùy xác nhận (03/12):**
- `trg_btyeu_bao_dong_vao_case` GIỮ NGUYÊN (báo động vẫn tự thêm dạng vào case đang mở) — §0b.9(2) chưa làm.
- Đề xuất luật cũ còn treo (29 chờ duyệt · 3 trả lại · các nháp) không tự thành hoạt động; Hồ sơ hiện "đề xuất luật cũ còn treo", bấm Chốt là dùng luôn lựa chọn đó. **Màn nháp → gửi → duyệt cũ trong Phòng làm việc: ĐÃ GỠ LỐI VÀO 04/12 (Thùy "Gỡ đi")** — không còn mục nào mở nó ở phòng trưởng khối lẫn trưởng bộ môn; code màn + hàm `fn_btk_*` + các dòng treo còn nguyên (chưa có lệnh xoá). Hệ quả: các dòng "chờ duyệt" cũ không còn nơi để duyệt / trả lại theo luật tuần — đường xử duy nhất là Chốt ở Hồ sơ của từng em.
- Phó khối: tạm chỉ xem Hồ sơ + ghi chú (§0b.9(6)).
- Cột học sinh ở Hồ sơ: chưa có chấm màu đỏ / vàng — thay bằng "từ dd/mm" + nhãn L + ✓. Popup chốt chưa hiện "🚨 báo động / đã bổ trợ n lần" cạnh từng nhóm như mockup.
- Ca khối đã xếp, quá ngày mà không điểm danh: đứng ở "Đã xếp" (cờ quá ngày) tới khi có người mở màn Xếp bổ trợ (màn tự huỷ buổi ⇒ về "Chờ xếp lại").
- Dữ liệu lệch cũ để nguyên: 2 case `dang_xu` mở từ 02/10 không có lượt chốt · 1 case sau giờ mở trỏ hoạt động đã hết hiệu lực.
- Quyền ghi (chốt · kết luận · huỷ · ghi chú) đã chạy thử trong giao dịch ROLLBACK bằng tài khoản trưởng khối Toán 9; trên app mới kiểm phần ĐỌC bằng phiên thật.

### 0b.9 CTO tự suy — Thùy chưa nói ngược (đã build theo các điểm này trừ (2), (3) — xem §0b.8)
1. Sửa mức / nhóm của hoạt động đang mở được tới lúc em có mặt; đổi L1 ↔ L2+ khi đã có buổi ⇒ huỷ buổi theo đường cũ, hoạt động giữ.
2. Báo động của GV / TA khi em đang có hoạt động mở: **không tự thêm dạng vào hoạt động** (trái `trg_btyeu_bao_dong_vao_case` hiện nay) — nó là hoạt động mới, trưởng khối xem rồi tự sửa kế hoạch (cho khớp "người chốt chủ động chọn").
3. **Mục tiêu tuần Phần 2** = nhóm của hoạt động đang mở lúc công bố + ca bổ trợ đã học trong tuần.
4. Ba ô tóm tắt Lịch sử bổ trợ tính trên 30 ngày (cùng cửa sổ mastery); em chưa từng bổ trợ ghi "Chưa có hoạt động bổ trợ nào".
5. Popup liệt kê 5 nhóm thấp nhất (gồm cả nhóm "cần luyện"), mở rộng xem cả danh sách.
6. **Câu còn mở — Phó khối:** luật 18/11 "Phó khối chỉ soạn NHÁP đề xuất bổ trợ" không còn chỗ đứng khi chốt là hiệu lực ngay. Tạm hiểu: chỉ trưởng khối trở lên (trong phạm vi) được chốt / kết luận; Phó khối xem Hồ sơ + ghi chú. Hỏi Thùy khi build.

## 1. Các loại bổ trợ

| Loại | Ai vào | Ai mở | Nội dung | Kết thúc khi | `buoi_hoc.loai` |
|---|---|---|---|---|---|
| **Yếu — ca khối** (L2 · L3) | Em có nhóm / dạng yếu được chốt | Trưởng khối đề xuất → trưởng bộ môn duyệt (§4) | Luyện theo dạng → test cuối ca (§6) | TA hoàn tất ca (1 tuần 1 lần) · **hết tuần — reset 00:00 thứ Hai (Thùy 02/12, §5)** · hạ L0 | `bo_tro_yeu` |
| **Sau giờ** (L1) | như trên, mức L1 | như trên | Lý thuyết + luyện + test giấy ngay sau buổi học, 20–25′ | TA nhập kết quả test · hoặc reset thứ Hai | `bo_tro_nhe` |
| **Riêng với GV** (L4) | như trên, mức L4 | như trên | GV kèm riêng, ngoài ca khối | *chưa có luồng — §12 câu 4* | — |
| **Bù** | Em vắng buổi thường | Tự sinh từ điểm danh (R-BU, §7.3) | Nội dung buổi đã nghỉ: luyện → test bù | Em có mặt buổi bù · hoặc ghi `bang_khong_bu` | `bu` |
| **Đuổi** | Em vào lớp giữa chừng | Học thuật / tuyển sinh mở đợt, GV chọn dạng | Tự học ở nhà + TA làm cùng phần dở | Người phụ trách bấm Hoàn thành đợt | `bo_tro_duoi` |
| ~~Hình~~ | **BỎ HẲN (Thùy 17/11)** — 0 case từ 17/10; code / DB còn, gỡ theo Luật xoá khi có lệnh | | | | |
| **Ôn thi** | Em được thêm vào đợt ôn | Trang lập đợt mỗi kỳ thi | Luyện đề, không đo | Hết đợt | `bo_tro_on_thi` |
| ~~Khẩn cấp~~ | **BỎ HẲN (Thùy 17/11)** — trưởng khối đề xuất / duyệt được bất kỳ ngày nào | | | | |

- Một em có thể cùng lúc ở nhiều loại (bù riêng, yếu riêng — không gộp, Thùy 24/09). Mỗi (em × môn) tối đa **một case Yếu đang mở**.
- Số 30 ngày tới 17/11 (lượt HS có mặt / lượt xếp, buổi không huỷ): Sau giờ 89 / 97 · Yếu ca khối 61 / 61 (thêm 41 buổi huỷ) · Bù 106 / 137 · Đuổi 16 / 17 · Ôn thi 33 / 76 · **Hình 0** (bảng `bo_tro_hinh` chưa có dòng nào).

## 2. Phát hiện — ai thấy em yếu, bằng gì

- **Nguồn duy nhất = mastery theo lần** (`spec-mastery.md` §4). **Dạng yếu / nhóm yếu / HS yếu: `spec-mastery.md` §5** — không chép công thức ở đây. Nhóm bài là cấp quyết định; dạng là cấp thực thi.
- Bổ trợ đọc mastery **chỉ qua** `_btyeu_dang_theo_nhom` (dạng yếu) và `_mastery_lan_cap_nhanh` (bảng chụp). Cấm hàm bổ trợ tự quét lịch sử làm bài.
- **Ai phát hiện:** trưởng khối, trên Dashboard học tập (cột Nhóm yếu · x dạng; ô = TB 5 lần). **Máy không tự đề xuất, không tự mở case** (bỏ máy đề xuất mức từ 17/10; bỏ danh sách Theo dõi + Duyệt 2 vòng 13/11).
- **"Cứ yếu là bổ trợ"** (Thùy 23/09, 08/10): số lần đo ít không loại em khỏi bổ trợ — số lần chỉ để xếp ưu tiên và hiện độ tin.
- **Báo động** (chuông GV / TA trong buổi, bảng `canh_bao_yeu`; 30 ngày: 56 lượt — BTVN 31 · ET 17 · đánh giá 8): hiện 🚨 30 ngày trên Dashboard học tập. Em **đang có case cùng môn** ⇒ dạng báo động vào thẳng case (`trg_btyeu_bao_dong_vao_case`, nguồn `bao_dong`). Em chưa có case ⇒ chỉ là tín hiệu cho trưởng khối (§12 câu 7).
- 4 kênh phát hiện + ngưỡng "so lớp" của thiết kế 08–09/2026 (kênh ①–⑤, máy đề xuất level) **đã hết hiệu lực** — thay bằng một luật đo 13/11.

## 3. Thang mức L1–L4 · ưu tiên · trần

> ⚠ **03/12:** thang mức + người dạy + ưu tiên GIỮ. Riêng "mức thuộc lượt chốt tuần, hết tuần về L0" và "L1 1 ca / tuần" **hết hiệu lực về đích** — mức thuộc từng hoạt động (§0b.3). Phần dưới là hệ đang chạy tới khi build.

**Thang mức (Thùy 11/11; mức sống ở `hs_level` loại `kien_thuc`, mỗi em × môn một dòng; L0 = không có dòng):**

| Mức | Nghĩa | Vào bằng | Ra bằng | Ghi chú |
|---|---|---|---|---|
| L0 | Không bổ trợ | Hạ L0 (`fn_btyeu_doi_level`, bắt buộc lý do) | — | Hạ L0 = đóng case `bo`, huỷ buổi chưa học |
| **L1** | **Sau giờ** — 1 ca 20–25′ / tuần | Duyệt đề xuất L1 | Nhập kết quả test · reset thứ Hai | Không mở case khối, không qua Lộc, không kiểm trần |
| **L2** | Ca khối theo lịch khối — **TA trực ca khối dạy** | Duyệt đề xuất L2 · Đổi mức từ L1 | Hoàn tất ca · hết hạn 14 ngày · hết tuần chốt (mức về L0) | |
| **L3** | Ca khối, **xếp y như L2** — **GIÁO VIÊN dạy** (Thùy 17/11); ít em | Duyệt đề xuất L3 | như L2 | |
| **L4** | Ca khối, **xếp y như L2** — **đặc biệt nghiêm trọng: chuẩn bị kỹ hơn và ĐỔI giáo viên** (Thùy 17/11); rất ít em | Duyệt đề xuất L4 | như L2 | code hiện chưa đưa L4 vào ứng viên ca khối — §12.0 |

- Đổi mức: trên thẻ case (`fn_btyeu_doi_level`, 0–4) · trên hàng chờ / thẻ ca Sau giờ **L1 → L2/L3/L4** (`fn_btnhe_doi_muc`, trưởng khối trở lên; đi đúng đường đề xuất + duyệt; ca sau giờ đã tạo không tự huỷ, thẻ ghi "Đã chuyển Lx") (Thùy 12/11).
- Mọi lần đổi mức có dòng `hs_level_log` (mức cũ → mới, lý do, người, nguồn). Log trước 11/11 dùng số thang cũ (2 = buổi riêng TA, 3 = buổi riêng GV).
- Đơn vị của từng mức trong ca, trần đơn vị theo tuần, suất TA ⇒ #8 (§13). Spec này chỉ giữ luật: **mức quyết định em đi đường nào** (L1 sau giờ · L2 / L3 ca khối · L4 riêng).
- Hiện có (17/11): L1 143 em · L2 66 · L3 1 · L4 0.

**Ưu tiên của case:** Cao (3) · Thường (2) · Thấp (1), do trưởng khối chọn lúc đề xuất, sửa được trên thẻ. Thứ tự hiện ứng viên ca: ưu tiên cao → case mở lâu hơn (không xét bậc lớp).

**Trần toàn trung tâm: BỎ (Thùy 17/11 "Bỏ trần").** Luật cũ 70 em / 20 Cao (09/10) hết hiệu lực; code còn kiểm trần lúc duyệt + trigger lúc mở case — gỡ khi có lệnh (§12.0). **"Bổ trợ yếu theo lịch khối" = L2 trở lên** (L2 · L3 · L4); L1 = sau giờ.

**Mức thuộc về LƯỢT CHỐT TUẦN (Thùy 17/11, câu 2):** case đóng / hết tuần ⇒ em về L0; "em đang bổ trợ" = có case mở hoặc lượt duyệt trong tuần. Lịch sử mức còn ở `hs_level_log`. (Code hiện giữ mức tới khi có người đổi — sửa khi có lệnh.)

## 4. Đề xuất → duyệt → chốt tuần (Thùy 10/11)

> ⚠ **03/12: HẾT HIỆU LỰC về đích** — thay bằng review hằng ngày + chốt hiệu lực ngay ở Hồ sơ, nhóm không tick sẵn (§0b.1–§0b.2). Mục này còn là mô tả code đang chạy tới khi build; đừng thiết kế gì mới theo nó.

1. **Trưởng khối** (Phòng làm việc › Chất lượng › Dashboard học tập) bấm **Bổ trợ** trên dòng em ⇒ popup: 5 nhóm % thấp nhất (mở rộng được), nhóm yếu tick sẵn, xổ từng dạng (Yếu / Cần luyện / Đạt / Chưa đo + % + số lần). Chọn **nhóm · mức L1–L4 · ưu tiên · ghi chú** ⇒ Lưu = dòng **nháp** (`bo_tro_de_xuat`; mỗi em × môn một dòng sống).
2. **Chốt & gửi** cả khối ⇒ `cho_duyet`.
3. **Trưởng bộ môn** (Chất lượng › Danh sách bổ trợ): **Duyệt** hoặc **Trả lại** (bắt buộc lý do). Trạng thái dòng: `nhap` → `cho_duyet` → `da_duyet` | `tra_lai` | `huy`. Mọi đổi trạng thái tự ghi `bo_tro_de_xuat_log` (trigger).
4. **Duyệt làm gì** (`fn_btk_duyet` → `_btk_duyet_chay`, một transaction): ghi mức + log ·
   - **L1** ⇒ em vào hàng chờ Sau giờ (§7.2); không mở case khối.
   - **L2–L4** ⇒ ~~kiểm trần~~ (bỏ 17/11) ⇒ mở case mới hoặc **gộp vào case đang mở** ⇒ đổ dạng: **"nhóm quyết, dạng thực thi"** — mọi dạng đã đo **chưa đạt** của các nhóm đã tick; nhóm mà mọi dạng đều đạt ⇒ lấy 1 dạng điểm thấp nhất.
5. **Nhịp:** chiều thứ Hai trưởng khối soi Dashboard và chốt bổ trợ tuần (`spec-van-hanh-tuan.md` §1). Đề xuất + duyệt **làm được bất kỳ ngày nào**; lượt chốt L1 chỉ có hiệu lực **trong tuần được duyệt** (T2–CN, Thùy 16/11). Lượt chốt là nguồn Phần 2 của Mục tiêu tuần.
6. **Quyền:** trưởng khối = trong phạm vi môn × khối (`_btk_la_tk`); trưởng bộ môn = chế độ `tbm` + phạm vi (`_btk_la_tbm`). Phạm vi là bảng phân công — `spec-truong-khoi.md`.
- Số (17/11): đã duyệt mọi thời L1 208 · L2 73 · L3 1; **tuần này** đã duyệt L1 82 · L2 36 · L3 1, chờ duyệt 21, nháp 2.

## 5. Vòng đời một case Yếu · cách KẾT LUẬN

> ⚠ **03/12: vòng đời theo TUẦN hết hiệu lực về đích** — reset thứ Hai, "một lần xếp / tuần, mọi huỷ đều mất lượt", hạn 14 ngày, nhãn "Tuần trước chưa xếp được" đều thay bằng vòng đời hoạt động ở §0b.3 (không hạn, vắng ⇒ chờ xếp lại, chỉ Huỷ tay mới đóng). **Giữ:** không retest · không danh sách Theo dõi · case không ghi "đạt / chưa đạt" (luật 2–7 dưới). Mục này còn là mô tả code đang chạy tới khi build.

**Vòng đời (case `bo_tro_yeu`, trạng thái lưu chỉ `dang_xu` → `hoan_thanh`; bước giữa là suy ra):**

```
Duyệt (mở / gộp case, đổ dạng) → Cần xếp → Đã xếp (1 buổi chờ học) → Em có mặt → Luyện → Đóng ca & sinh test → Test → Hoàn tất ca ⇒ case KẾT THÚC
                                     ↑ MỌI huỷ buổi (em vắng · PH từ chối · không diễn ra · trung tâm huỷ ca) ⇒ buổi huỷ, case ĐÓNG — KHÔNG về Cần xếp
```

- Một case tối đa **một buổi chờ học** (trigger). "Đã xếp chưa bổ trợ" là trạng thái cứng — không xếp lại khi buổi còn sống (Thùy 20/09).
- **⭐ MỘT EM · MỘT LẦN XẾP / TUẦN (Thùy 23/11).** Mỗi tuần em chỉ có **một lượt xếp bổ trợ khối**, ở lượt chốt đầu tuần. **MỌI huỷ đều mất lượt** — em không đến (TA đánh vắng · qua ngày không điểm danh), PH từ chối (Lộc gỡ em), trung tâm huỷ ca (TA nghỉ), xoá lịch khối, OPS huỷ tay: buổi huỷ, **case đóng ngay** (`ket_qua = 'bo'`, ghi chú đóng bắt đầu "Ca huỷ —"), **không quay lại danh sách Cần xếp**, không xếp lại trong tuần. Tuần sau trưởng khối nhìn Dashboard và chốt lại nếu em còn yếu. Một nơi duy nhất: trigger `trg_btyeu_huy_buoi_dong_case` trên `buoi_hoc` (mig `202611231443`) — mọi đường huỷ đều đi qua `UPDATE buoi_hoc SET trang_thai='huy'`. Đơn vị ca vẫn được trả (ca mở lại cho em khác). TA điểm danh nhầm ⇒ chạm lại để bỏ (`fn_btyeu_bo_diem_danh`) ⇒ buổi mở lại thì trigger **mở lại đúng case** đã bị nó đóng. Ngoại lệ: kết thúc case có chủ ý (`_btyeu_ket_thuc_case` — lý do huỷ "Hết dạng yếu…") vẫn ghi `day_xong`. Trưởng khối vẫn duyệt lượt mới được bất kỳ ngày nào (§4.5) — luật này chỉ chặn **tự quay về Cần xếp**, không chặn quyết định của trưởng khối.
- **⭐⭐ MỖI VÒNG = 1 TUẦN · 00:00 THỨ HAI RESET TOÀN BỘ (Thùy 02/12 — thay luật "ca khối giữ hạn 14 ngày, không reset thứ Hai" của 16–17/11).** Lượt chốt của tuần nào chỉ sống trong tuần đó (T2–CN). 00:00 thứ Hai, `_btyeu_reset_tuan` (bộ điều phối, sổ `btyeu_reset_tuan`, chạy 0h mỗi ngày, idempotent, bắt bù nếu lỡ lượt) xử lý mọi case ca khối thuộc tuần cũ — tuần của case = lượt duyệt gần nhất gộp vào nó, không có thì ngày mở:
  - **Case CHƯA XẾP** (không còn buổi sống) ⇒ đóng `het_han`, ghi chú **"Hết tuần — chưa xếp được (reset thứ Hai dd/mm, tự động)"**; em rời Cần xếp và **hiện ở Danh sách bổ trợ của trưởng khối với nhãn "Tuần trước chưa xếp được"** + nút **Đề xuất lại** (mở popup Bổ trợ, trưởng khối chọn lại nhóm · mức theo số mới ⇒ nháp ⇒ gửi ⇒ duyệt như thường). Máy **không** tự tạo đề xuất mới — nhãn là suy ra từ case đã đóng (`fn_btk_ds` khoá `chua_xep`), mất khi em có đề xuất / case mới hoặc lượt cũ quá 14 ngày. Em bị người xếp bấm "Huỷ — không xếp được" cũng hiện ở đây, kèm lý do.
  - **Buổi đã xếp của tuần cũ mà không diễn ra** ⇒ huỷ buổi, case đóng "Ca huỷ —" (như cũ).
  - **Giữ lại:** case có em **đã có mặt** chờ TA hoàn tất (nợ, như Sau giờ 21/11) · case đã xếp buổi từ thứ Hai này trở đi.
  - Mức: **reset hạ mức ngay trong cùng lượt** (gọi `_bt_muc_het_tuan`, mig `202612021628`) — em hết case mở và không có lượt duyệt trong tuần mới ⇒ L0, Dashboard học tập không còn "Chờ xếp ca". (Trước 16:28 ngày 02/12 phải chờ lịch 01h ⇒ 35 em vừa reset vẫn hiện "Chờ xếp ca"; đã chạy tay hạ 36 em.)
  - **Hiệu lực ngay 02/12 (Thùy: "reset luôn bây giờ đi").** Mốc "từ 07/12" tôi đặt lúc đầu đã gỡ (mig `202612021451`); lượt chạy tay 14:5x ngày 02/12 đóng **35 case** chưa xếp của tuần 16/11 và 23/11 (K6 1 · K7 2 · K8 3 · K9 5 · K10 3 · K11 6 · K12 15), còn 2 case em đã có mặt từ 03/10 (kẹt cũ §12.2 mục 3). Mig `202612021446`. Hạn 14 ngày (`btyeu_het_han`) còn đăng ký nhưng sau reset tuần không còn gì để đóng — gỡ khi có lệnh.
- **⭐ HUỶ VÌ KHÔNG XẾP ĐƯỢC (Thùy 02/12 — "cần có nút huỷ, khi HS bận không đi học được").** Trước 02/12 nút huỷ chỉ có cho em **đã xếp** (✕ ở Lịch phòng · Huỷ buổi); em còn ở Cần xếp mà PH báo bận thì chỉ có cách hạ L0 "hết yếu" (sai nghĩa) hoặc nằm đủ 14 ngày rồi hết hạn. Nay: nút **Huỷ — không xếp được** trên thẻ em ở tab Cần xếp (Bổ trợ › Yếu › Xếp) và trên dòng em Yếu trong hàng chờ của Lịch phòng; **bắt buộc lý do** (HS bận, không đi được tuần này · PH không đồng ý · Không liên lạc được PH · Không còn ca phù hợp · Khác). Hệ quả theo đúng luật "mọi huỷ đều mất lượt": case đóng `ket_qua = 'bo'`, ghi chú đóng bắt đầu **"Không xếp được —"** + lý do, ghi người đóng; em rời Cần xếp, không xếp lại trong tuần. **Mức về L0 ngay** khi em không còn case mở nào khác của môn (Thùy 02/12 chiều, mig `202612021628`; ghi `hs_level_log` nguồn `khong_xep_duoc` + người bấm) — không phải "hết yếu", mà vì em hết lượt tuần này; nhờ vậy Dashboard học tập hết "Chờ xếp ca" và trưởng khối đề xuất lại được ngay. (Bản 14:34 giữ mức ⇒ ô Dashboard kẹt tới hết tuần.) Em đã có buổi chờ học ⇒ hàm từ chối, huỷ ở chính buổi đó. Hàm `fn_btyeu_huy_khong_xep(case, lý do)` (mig `202612021434`); control dùng chung `botro/HuyKhongXep.tsx`. Tiền tố ghi chú phân biệt hai loại rơi: "Ca huỷ —" (đã xếp rồi huỷ) · "Không xếp được —" (chưa từng xếp) — dùng cho số "chốt mà không chạy" (§12.0 câu 3) khi làm.
- Sau giờ (L1) đã như vậy từ trước: vắng không bù, 1 lần / em / tuần (§7.2).
- **Không còn khái niệm "vòng" (Thùy 23/11).** Mỗi tuần em chỉ một lượt xếp, không quay về Cần xếp, không retest ⇒ không có "vòng 2 / vòng 3" của một em. Thẻ ở màn Xếp / Trạng thái ca chỉ hiện giai đoạn (Đang bổ trợ · Hoàn thành), không đếm vòng. Cột `bo_tro_yeu.case_truoc_id` vẫn giữ làm lịch sử các case nối nhau, nhưng không còn đếm ra số (mig `202611231525` gỡ khoá `vong` khỏi `fn_btyeu_case_xep_lich` · `fn_btyeu_chi_tiet_case` · `_phong_hoi_cc_bo_tro_case`). Chữ "vòng" trong tên cũ "Duyệt 2 vòng" (§2, đã bỏ 13/11) là chuyện khác.

**Ba cách một case kết thúc (cột `ket_qua`; 30 ngày tới 17/11, case khối):**

| `ket_qua` | Khi nào | Số 30 ngày |
|---|---|---|
| `day_xong` | TA bấm **Hoàn tất ca** | 51 |
| `het_han` | **Hết tuần mà chưa xếp được — reset 00:00 thứ Hai (Thùy 02/12, ghi chú "Hết tuần — chưa xếp được…")**; trước 02/12: case mở quá 14 ngày mà không có ca đang học (Thùy 26/10) | 60 |
| `bo` | Hạ L0 (hết yếu / dừng) · reset duyệt lại · **không xếp được — HS bận / PH không đồng ý… (Thùy 02/12, ghi chú "Không xếp được —…")** · **buổi bị huỷ — em không đến / PH từ chối / trung tâm huỷ ca (Thùy 23/11, ghi chú "Ca huỷ —…")** | 30 |

**Luật kết luận đang có hiệu lực:**

1. **1 tuần bổ trợ 1 lần** (Thùy 17/10): hoàn tất ca ⇒ case kết thúc **ngay**, kể cả còn dạng chưa dạy. Tuần sau trưởng khối nhìn Dashboard và chốt lại nếu em còn yếu. Áp cả Yếu và Hình.
2. **Không còn retest** (HOLD 29/09; bỏ hẳn 13/11): case = học → test cuối ca → xong. Không thiết kế, không đề xuất, không nhắc retest. Muốn có lại = thiết kế mới.
3. **Không còn danh sách Theo dõi** sau ca (bỏ 13/11): em còn yếu ⇒ tự hiện lại trên Dashboard tuần sau.
4. **Case không tự kết luận "đạt / chưa đạt".** Ba giá trị `dat` · `mot_phan` · `chua_dat` còn trong CHECK nhưng **0 dòng** (di tích thời retest). Em có khá lên không là số **suy từ mastery**, đọc ở ba chỗ:
   - **Kết quả tuần** (Dashboard bổ trợ, `fn_botro_ket_qua_tuan`): mỗi dạng đã dạy trong ca — **Giảm** = trước ca (00:00 ngày ca) Yếu, hết ngày ca không còn Yếu · **Vẫn yếu** · không yếu từ trước.
   - **Báo cáo tuần**: Độ phủ + Hết yếu sau ca (`spec-van-hanh-tuan.md` §5.5).
   - **Dashboard học tập** tuần sau (trưởng khối tự nhìn).
   ⇒ Có cần một kết luận ghi trên case không: **§12 câu 1**.
5. **Dạng đã dạy** của ca lấy từ **dữ liệu**: ca 📱 app = dạng em làm ≥ 1 câu trong ca (bỏ qua tick tay); ca 📄 giấy = dạng TA tick (Thùy 29/09).
6. **Em không làm test cuối ca:** TA phải nhập lý do "không test" mới hoàn tất được; lý do ghi vào nhận xét. Ca không có câu luyện nào ⇒ đóng "không học", không sinh test.
7. Hoàn tất ca bắt buộc có **nhận xét hoặc mức đánh giá buổi** (`buoi_danh_gia`).

## 6. Nội dung một ca — luyện → test

- **Hai máy, hai vai** (Thùy 03/09): em làm bài bằng **tài khoản của em**; TA điều hành bằng tài khoản TA (điểm danh, đóng ca, nhận xét). TA không nhập điểm test của ca app.
- **Hai chế độ ca** (Thùy 21/09), TA chọn cho từng em, lưu `buoi_hoc_hs.btyeu_che_do`: **📱 app** (luyện + test trên iPad, tự chấm) · **📄 giấy** (in phiếu luyện + phiếu test; **phần LUYỆN không đánh giá — TA CHỈ nhập kết quả bài TEST** (Thùy 11/12); dạng × cụm đã in trên phiếu luyện tính là đã luyện để sinh test — mig `202612111519`). 30 ngày: app 35 · giấy 6 · chưa chọn 20 lượt.
- **Giấy và app không xáo câu** (Thùy 29/09) — thứ tự câu trên giấy = thứ tự câu đã chọn. Riêng **chọn câu** giấy khác app: **IN GIẤY = in được MỌI LOẠI CÂU (Thùy 21/11)** — trắc nghiệm · trả lời ngắn · tự luận · đúng/sai (trừ kéo-thả); luật "MCQ trước" chỉ áp cho bài làm TRÊN APP. Giấy lấy bộ câu của app trước (giống app), thiếu thì bù mọi loại câu còn lại (có đáp án hoặc lời giải để TA chấm); vẫn khác mã + khác đề, vẫn chừa 2 câu / dạng cho test. Câu không phải trắc nghiệm: TA đối chiếu đáp án / lời giải rồi chấm Đúng / Sai. Áp cho MỌI bài in giấy, **kể cả Hình** (`fn_btyeu_in_sinh_hinh` đi qua cùng hàm). Hàm: `_btyeu_chon_cau_giay`; test cuối ca của ca 📄 giấy cũng dùng hàm này (`fn_btyeu_dong_ca`); nhập tay `fn_btyeu_giay_nhap`.
- **Luyện:** theo dạng của case (bản đồ mới không có cụm ⇒ luyện "cả dạng"); câu ra liên tục theo lô nhỏ, không có lượt cố định, không đếm ngược — TA quyết lúc chuyển dạng / đóng ca. Mỗi câu chấm ngay, hiện đáp án + lời giải.
- **Bài luyện dở được GIỮ (Thùy 18/12, mig `202612181654`):** em thoát ra rồi bấm luyện lại cùng dạng trong ca ⇒ `fn_btyeu_luyen_sinh` trả lại đúng bài đang dở, câu đã trả lời còn nguyên; trả lời hết mọi câu mới ra bài mới. Bài in giấy không tính.
- **Test cuối ca** (`bo_tro_test`): sinh lúc TA bấm **Đóng ca & sinh test**. Số câu: sàn 2 · trần 6 (1–2 dạng đã luyện ⇒ 2 câu / dạng; ≥ 3 ⇒ 1 câu / dạng; > 6 ⇒ 6 dạng em làm kém nhất trong ca) (Thùy 03/09).
- **Luyện ≠ test** (Thùy 17/10): câu test khác mã **và** khác đề với mọi câu đã gặp trong ca; luyện chừa 2 câu / dạng cho test. Dạng chỉ có ≤ 2 câu đủ điều kiện ⇒ "học trên giấy". Test rỗng ⇒ lấy lại 1 dạng kém nhất, gắn cờ `test_lap_cau`.
- **Chọn câu — MỘT nguồn** (Thùy 10/10, thay "MCQ tuyệt đối" 20/09): **trắc nghiệm trước**; cả dạng không có câu trắc nghiệm ⇒ **câu trả lời ngắn có đáp án** (kho chuẩn, mọi mức độ). Hàm: `_kho_dk_mcq_sql` · `_btyeu_dk_dang_sql` · `_btyeu_chon_cau` · `_btyeu_chon_cau_khac`; Bù dùng `tu_luyen_chu_de_sinh` loại `bu_luyen` / `bu_test`. **Luồng bổ trợ mới trên app phải đi qua các hàm này**, không viết điều kiện chọn câu riêng. Câu ghi "[hình…]" mà chưa đính hình bị loại khỏi mọi bài (`_kho_dk_du_hinh_sql`).
  - Luật "trắc nghiệm trước" ở trên là cho bài trên **app**. Bài **in giấy**: **IN GIẤY = in được MỌI LOẠI CÂU (Thùy 21/11)** — trắc nghiệm · trả lời ngắn · tự luận · đúng/sai (trừ kéo-thả); luật "MCQ trước" chỉ áp cho bài làm TRÊN APP. Giấy lấy bộ câu của app trước (giống app), thiếu thì bù mọi loại câu còn lại (có đáp án hoặc lời giải để TA chấm); vẫn khác mã + khác đề, vẫn chừa 2 câu / dạng cho test. Câu không phải trắc nghiệm: TA đối chiếu đáp án / lời giải rồi chấm Đúng / Sai. Áp cho MỌI bài in giấy, **kể cả Hình** (`fn_btyeu_in_sinh_hinh` đi qua cùng hàm). Hàm: `_btyeu_chon_cau_giay`; test cuối ca của ca 📄 giấy cũng dùng hàm này (`fn_btyeu_dong_ca`); nhập tay `fn_btyeu_giay_nhap`.
  - Ngoại lệ có chủ ý: **Sau giờ** (bài giấy) — §7.2 (đã là in giấy mọi loại câu).
- Câu trả lời ngắn: TA sửa được kết quả khi máy chấm sai (`fn_btyeu_ta_sua_ket_qua`, Thùy 19/09); trên phiếu giấy TA chấm Đúng / Sai.
- **Bài nào tính mastery:** chỉ **TEST** — `bo_tro_test` · `bu_test` · `htd_test`, tính như ET. **Mọi bài luyện không tính** (`bo_tro` · `bu_luyen` · `htd_luyen` · `on_thi_luyen`) (Thùy 17/11 — `spec-mastery.md` §2). 30 ngày: test cuối ca / sau giờ 180 bài, 132 đã nộp, TB 75 % (≥ 80 %: 63 bài · 50–79 %: 53 · < 50 %: 16).

## 7. Từng loại

### 7.1 Yếu — ca khối (L2 · L3 · L4)
- Theo §3–§6. Dạng trong case có nguồn: `duyet` (lúc duyệt) · `tay` · `may` · `bao_dong`. Dạng bị xoá / gộp ở bản đồ ⇒ case tự đổi sang dạng nhận hoặc đóng dạng (`_btyeu_dong_bo_dang_ban_do`).
- ~~Hạn 14 ngày: `fn_btyeu_het_han_xu_ly`~~ — từ 02/12 thay bằng **reset 00:00 thứ Hai** (`_btyeu_reset_tuan`, §5, Thùy 02/12).
- Hiện (17/11): 54 case đang mở, 31 đã có buổi chờ học.
- Huỷ buổi ⇒ case đóng, không về Cần xếp (§5, Thùy 23/11). Đo 23/11 trước khi áp: 14 case `dang_xu` (đều L2+) đã có buổi huỷ và không còn buổi sống — migration KHÔNG đụng dòng cũ; đóng chúng là việc riêng chờ Thùy.

### 7.2 Sau giờ (L1) — Thùy 11/11 → 16/11
> ⚠ **03/12:** "hàng chờ chỉ sống trong tuần được duyệt · 1 lần / em / tuần · vắng không bù · reset thứ Hai" **hết hiệu lực về đích** — hàng chờ = mọi hoạt động L1 đang mở, em vắng quay lại hàng chờ (§0b.3–§0b.4). Tài liệu giấy, chọn câu, điểm danh, ai nhập Đ / C / S, sửa trong 7 ngày: GIỮ.
- **Hàng chờ** = em có đề xuất **mới nhất** là L1 đã duyệt **trong tuần này**, chưa có ca sau giờ tuần này (`fn_btnhe_cho`). **1 lần / em / tuần.** Vắng không bù. Không qua Lộc, không suất.
- **Reset thứ Hai** (Thùy 16/11, **chỉ** Sau giờ — ca khối không reset): 0h mỗi ngày bộ điều phối chạy `_btnhe_reset_tuan` (sổ `sau_gio_reset_tuan`): huỷ buổi sau giờ chưa thực hiện của tuần cũ, case sau giờ đóng `bo`. Không xoá dòng.
- **Khởi tạo ca** (GV / OPS, `fn_btnhe_tao`): lớp → em đã duyệt → buổi học sắp tới; ca bắt đầu lúc buổi tan, cùng phòng. Bị chặn nếu em không có lượt chốt L1 trong đúng tuần của ngày ca.
- **Dạng của em = dạng YẾU trong đúng các nhóm đã chốt** (lượt chốt mới nhất); nhóm chốt không có dạng yếu ⇒ 1 dạng chưa đạt điểm thấp nhất (`_btnhe_dang_chot`, Thùy 13/11).
- **Tài liệu giấy, 3 thứ in riêng:** lý thuyết + ví dụ · bài luyện · bài test (1 câu / dạng, tối đa 10 câu). Soạn bằng builder (tự lưu), in khuôn ET.
- **In ra ĐỦ TRANG (Thùy 23/11 — TA báo "chỉ in được trang 1"; luật chung mọi bản in: `spec-in-tai-lieu.md` §3.9, §5.10).** Ba thứ in: **bài luyện + bài test** đi qua `InSauGioET` → `ETPrintView` (paged.js, dựng dưới `<body>`); **📘 lý thuyết** (`TrangInLyThuyet` trong `ta/SauGioCa.tsx`) và **phiếu giấy bổ trợ yếu** (`TrangIn` / `TrangInNhieu` trong `ta/PhieuGiayYeuTA.tsx`) là trang tự viết. Lỗi cũ: hai trang tự viết nằm lồng trong màn ca (khung cuộn cố định) và ẩn phần còn lại bằng `visibility:hidden` ⇒ chỉ in được đúng khung màn ca = 1 trang. Luật hiện hành cho **mọi trang in tự viết**: `createPortal(…, document.body)` + `@media print { body > *:not(.bk-print){display:none} .bk-print{position:static; overflow:visible; height:auto} }`; **cấm `visibility:hidden`** để cô lập khi in. Đã kiểm bằng PDF thật trong khung `fixed inset-0 overflow-auto`: lý thuyết 1 → 6 trang, phiếu giấy 3 em → 14 trang; phiếu sau giờ 10 câu → 3 trang. Chỉ ảnh hưởng máy client — TA phải tải bản app TA mới. **Không ép `break-inside:avoid` lên cả mục từng dạng** (Thùy 24/11): dạng dài hơn phần trống cuối trang bị đẩy nguyên sang trang sau ⇒ trang 1 trắng chỉ còn tiêu đề; chỉ khung nhỏ trong mục tự avoid, tiêu đề dạng dùng `break-after:avoid`.
- **Chọn câu** (Thùy 12/11): khối 3–9 tự luận + trả lời ngắn ngang hàng, hết mới trắc nghiệm, **không hiện form trắc nghiệm**; khối 10–12 trắc nghiệm trước.
- **Điểm danh (Thùy 21/11): CHỈ Trang tích có mặt / vắng** (quyền `diem_danh_sau_gio`, admin luôn được; gán cho Phạm Thị Thùy Trang ở Phân quyền). **TA không điểm danh** — TA chỉ **ghi chú** từng em (em không đến · đến muộn…) ở thẻ nhập Đ/C/S (`sau_gio_ta_note`, `fn_btnhe_ta_note`). Một đường ghi duy nhất `fn_btnhe_diem_danh`; trigger khoá ghi thẳng từ client; đường cũ của người đứng ca (`fn_btyeu_bo_diem_danh`) từ chối buổi sau giờ. **Có bài ⇒ có mặt** (nộp Đ/C/S, như trên). **Không có bài ⇒ hệ thống tự điểm danh vắng** lúc 0h hôm sau (`_btnhe_tu_vang`, job `sau_gio_tu_vang`, chạy trước reset thứ Hai): em vắng + buổi huỷ, lý do ghi "Hệ thống…"; Trang soát theo ghi chú TA, đổi sang có mặt ⇒ mở lại buổi + case — chỉ khi ca chưa bị reset thứ Hai huỷ (ca còn mở, ngày thuộc tuần này) và em không có buổi sau giờ khác đang mở. Ca đã xong (có bài nộp) không đổi điểm danh.
- **Ai nhập / sửa Đ/C/S (Thùy 21/11 — lớp 11B1: TA nghỉ, GV không nhập được, reset huỷ 6 buổi đã có mặt):** TA của ca · người mở ca · **GV / TA được phân công lớp (mặc định có quyền)** · trưởng khối (môn × khối) · Trang · admin (`_btnhe_duoc_nhap`; đọc `fn_btnhe_ta_nhap_ds`, ghi `fn_btnhe_nhap_dcs`). **TA nghỉ ⇒ đổi TA của ca** (`fn_btnhe_doi_ta`, nút "Đổi TA" trên thẻ ca; quyền: trưởng khối · người mở ca · GV/TA lớp · Trang · admin) — không cần GV mở lại ca. GV / TA phân công lớp thấy ca của lớp ở Bổ trợ › Sau giờ (`fn_btnhe_ds`).
- **Reset thứ Hai KHÔNG huỷ buổi có em đã CÓ MẶT** (đã diễn ra, đang chờ nhập kết quả) — chỉ huỷ buổi chưa có mặt và chưa có bài làm. Buổi có mặt chưa nhập nằm ở danh sách "chờ nhập" như nợ cũ cho tới khi nhập xong.
- **Kết thúc:** TA nhập **Đ / C / S** từng câu test (`fn_btnhe_nhap_dcs`) ⇒ em có mặt + ca xong (`nhe_xong` / `day_xong`); test tính mastery như ET.
- **TA xem đáp án · sửa sau nộp (Thùy 01/12 — TA báo):** (1) thẻ em ở màn nhập Đ/C/S (app TA `SauGioNhapTA` + khối nhập trong màn ca ERP) có nút **👁 Xem đáp án** — đáp án từng câu + "Xem đề / lời giải" (đọc `fn_btyeu_in_lay`, nhân sự gọi được) để đối chiếu rồi chấm; trước đó TA chỉ thấy nút Đ/C/S, đáp án chỉ có trong bản in GV. (2) **Nộp rồi vẫn SỬA được Đ/C/S trong 7 ngày kể từ ngày buổi (giờ VN)** — cùng nhóm người nhập được (`_btnhe_duoc_nhap`); UI bấm **✏️ Sửa kết quả** mới mở ô (tránh chạm nhầm); **sau nộp không xoá ô** (mỗi câu phải là Đ/C/S — ô trống đã bị tính sai lúc nộp); dòng sửa ghi `dap_an_hs` "(TA sửa sau nộp)" + `cham_at`; nộp / ca xong / điểm danh không đổi, mastery tự tính lại (trigger đánh dấu bẩn). Quá 7 ngày ⇒ chặn (mig `202612011530`; `fn_btnhe_ta_nhap_ds` giữ thẻ đã nộp 7 ngày). Luật cũ "Nộp rồi không sửa được" (`fn_btnhe_nhap_dcs` 21/11) **hết hiệu lực**.
- Hiện: 63 case sau giờ đang mở; tuần này 69 buổi đã khởi tạo, 7 đã có kết quả. 30 ngày: 88 xong · 49 đóng `bo` (reset / huỷ).

### 7.3 Bù — R-BU
- **Invariant R-BU** (CLAUDE §4): ∀ lượt em **vắng** buổi thường (không huỷ) ⇒ ∃ **buổi bù còn hiệu lực** (không huỷ, em không vắng) **hoặc** một dòng `bang_khong_bu`. Thiếu ⇒ việc "cần xếp bù" (`fn_bu_lan_nghi_can_xep`, thuần tính — không có dòng chờ).
- `bang_khong_bu.loai`: `khong_can_bu` · `khong_xep_duoc` ("gặp vấn đề lịch và không xếp luôn" — trạng thái đóng, CEO). Có lý do + người ghi.
- Em vắng buổi bù / buổi bù huỷ ⇒ lượt nghỉ **quay lại** "cần xếp", kèm số lần đã xếp + lý do quay lại.
- Nội dung: luyện + test bù trên app, **100 % trắc nghiệm trước** rồi trả lời ngắn (Thùy 03/10, 10/10); nếu in giấy thì in mọi loại câu (§6, Thùy 21/11). BTVN của buổi nghỉ gắn về buổi mẹ (Thùy 03/11). Đóng ET buổi bù không đổi `trang_thai` buổi.
- Ô trống mastery do vắng-không-bù **để trống**, chờ dạng lặp lại lấp (CLAUDE §5).
- Số: 30 ngày 221 lượt vắng — 88 đã bù có mặt · 66 ghi không bù; **đang tồn 44 lượt cần xếp** (cũ nhất 03/10).

### 7.4 Đuổi (thống nhất 15/10, thay "Học từ đầu") — ⚠ CHƯA CHỐT
> **Thùy 17/11: "cần review lại bổ trợ đuổi kỹ hơn".** Dưới đây là HIỆN TRẠNG code / DB, không phải luật đã chốt. Điểm cần review: cổng "xong dạng" ≥ 50 % (mastery Đạt ≥ 80 %) · đợt hoàn thành bấm tay (17 / 89 đợt hoàn thành chưa từng chốt dạng mục tiêu) · hoàn thành / xoá đợt ghi thẳng từ client không log · cổng 50 % chỉ đếm câu đúng hẳn. Không đổi gì ở đuổi trước buổi review.
- **Đợt đuổi** = em × lớp (`bo_tro_duoi`: `can_duoi` → `hoan_thanh`; nguồn `thu_cong` · `tuyen_sinh`). **Mục tiêu = đúng các dạng GV chọn** (`bo_tro_duoi_dang`); dạng ngoài mục tiêu ẩn.
- **Chọn mục tiêu ở khối chạy bản đồ mới — ba thẻ (01/12, Thùy: "bổ trợ đuổi chưa chọn được bản đồ hình"):** **Bản đồ mới** (Đại + Hình giải tích, `fn_duoi_dang_chon`) · **Hình · Học** (bài học `hinh_hoc_bai` — nhánh ngoài bản đồ mới, cùng luật `_kho_ds_nhanh_khoi` = `bdm` + `hinh_hoc`). Chọn chung một danh sách, lưu chung `bo_tro_duoi_dang`. Bài Hình · Học **không có lộ trình trên app**: `fn_duoi_tien_trinh` xếp trạng thái `giay` (học + chấm trên giấy với TA), phiếu in qua `fn_duoi_giay_sinh` từ `hinh_hoc_cau_hoi`. Chỉ sửa màn chọn (`botro/DangPickerBdm`), **không đổi hàm / luật đuổi**. **Thẻ thứ ba — Hình · Luyện (01/12 chiều, Thùy: "Thêm cả mô hình"):** mô hình gốc `MH.nnn` của khối (phần luyện, gom theo chủ đề Hình — cùng tập với bộ chọn giáo trình), một mô hình = một "dạng" của nhánh `hinh_mo_hinh` (§7.5a). Cũng **học + chấm trên giấy**: `fn_duoi_tien_trinh` xếp `giay`, phiếu in qua `fn_duoi_giay_sinh` lấy **bài kho** của mô hình (`hmh_cau_hoi`, một bài = một câu, chấm Đúng / Sai theo bài). **Mô hình chưa có bài kho đủ lời giải thì chưa in được phiếu** (01/12: in được K7 7/12 · K8 10/11 · K9 3/4) — **Số in được cạnh từng mục (01/12, Thùy: "Có, thêm đi"):** ở hai thẻ giấy, mỗi bài Hình · Học hiện "N câu", mỗi mô hình hiện "N bài"; kho chưa có gì in được ⇒ nhãn **chưa in được** (vẫn chọn được — mục tiêu có thể đặt trước khi kho đủ). Số đếm ở DB bằng `fn_duoi_so_cau_giay(mon, khối, nhánh[])` (mig `202612011523`), **cùng điều kiện với `_htd_chon_cau_bat_ky`** lúc in phiếu — đổi luật chọn câu in thì đổi cả hai. Hàm chỉ ĐỌC; không đổi hàm / luật đuổi nào.
- Em **tự học ở nhà**: đọc lý thuyết → luyện → test từng dạng; đến ca TA làm cùng phần dở. **Xong một dạng = test dạng đó đúng ≥ 50 %** (Thùy 21/09; chỉ đếm câu đúng hoàn toàn).
- Khoá tuần tự theo bản đồ; TA **mở tay** được (`fn_duoi_mo_dang`). Một nguồn tiến trình `fn_duoi_tien_trinh` (nhà / ca suy từ ngày nộp test).
- Ca có thể in giấy cho MỌI dạng, mọi loại câu (Thùy 14/11; 21/11: không còn giới hạn "dạng có trắc nghiệm" — `fn_duoi_giay_sinh` chọn câu bất kỳ loại). Màn TA nói rõ khi đợt chưa có dạng mục tiêu / đợt đã hoàn thành (`fn_duoi_buoi_tinh_trang`).
- Kết thúc: người phụ trách bấm **Hoàn thành** (tay). `htd_test` tính mastery như ET (17/11).
- Hiện: 6 đợt đang đuổi (2 chưa chốt dạng) · 89 đã hoàn thành.

### 7.5a Mô hình Hình–Luyện vào luồng YẾU — Thùy 30/11 "Có, làm tiếp" → "Duyệt, làm đi" (**ĐÃ ÁP 01/12 13:44** — mig `202612011344_mo_hinh_vao_bo_tro_yeu`; chưa có ca thật nào chạy hết luồng)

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

### 7.5 Hình — BỎ HẲN (Thùy 17/11)
- Bổ trợ Hình độc lập (17/10) chưa từng chạy (0 case). Thùy 17/11: bỏ hẳn. Còn trong code / DB: tab Hình ở hub Bổ trợ, Lịch phòng tab Hình, `CaHinhTA`, bảng `bo_tro_hinh` (+ `_log`, `_tai_lieu`), hàm `fn_bthinh_*`, trigger `trg_bthinh_*` — **gỡ = Luật xoá: liệt kê chính xác rồi chờ Thùy gật**. Nhánh cũ "Hình theo mô hình" cũng nằm trong danh sách gỡ (§11).

### 7.6 Ôn thi
- **Đợt ôn** mỗi kỳ (`bo_tro_on_thi_dot`: giữa kỳ / cuối kỳ × học kỳ × khối × từ–đến ngày). Trang thêm em tay. Ngoài hệ case, ngoài trần, **không đo** (`on_thi_luyen` không tính mastery).
- TA điểm danh + ghi báo động của đợt (`bo_tro_on_thi_bao_dong`: `moi` → `da_xu_ly`). Hiện 1 đợt (giữa kỳ I).

## 8. Theo dõi

| Ai | Xem gì | Ở đâu | Hàm |
|---|---|---|---|
| Trưởng khối | Em nào yếu, đã đề xuất chưa, lượt chốt đang ở đâu | Phòng làm việc › Chất lượng (Dashboard học tập · Danh sách bổ trợ) | `fn_dbht_bang` · `fn_btk_ds` |
| Trưởng bộ môn | Lượt chờ duyệt | Chất lượng › Danh sách bổ trợ | `fn_btk_ds` |
| Trang / Lộc | **Tiến độ tuần**: mỗi tuần × loại — đã chạy / chốt | Bổ trợ › Dashboard › Tiến độ | `fn_bo_tro_dashboard_tuan` |
| Trang / trưởng khối | **📊 Kết quả tuần**: dạng Giảm / Vẫn yếu sau ca (Yếu · Sau giờ) | Dashboard › Kết quả | `fn_botro_ket_qua_tuan` |
| Lộc | **Lấp đầy ca** (% theo HS, % theo đơn vị) · **Chi tiết** (1 buổi 1 dòng) | Dashboard | `fn_botro_lap_day_ca` · `fn_botro_chi_tiet` |
| Lộc / TA | Trạng thái sống của từng case / ca | Bổ trợ › Yếu › Trạng thái ca · Lịch phòng | `fn_btyeu_trang_thai_ca` · `fn_btyeu_ca_theo_doi` |
| TA | Câu em đang làm + lời giải | Trong ca (yếu · bù · đuổi) | `fn_ta_cau_cua_em` |
| HS · PH | Lịch bổ trợ sắp tới · Phần 2 Mục tiêu tuần | App HS · app PH | `fn_hs_lich_bo_tro` |
| CEO | Báo cáo tuần: Vào / Ra · Độ phủ · Hết yếu sau ca | Báo cáo Chuyên môn tuần | `fn_bctk_so` — `spec-van-hanh-tuan.md` §5 |

- "Chốt" ở Tiến độ = mọi lượt đã xếp có ngày trong tuần (kể cả vắng / không diễn ra), trừ ca OPS gỡ; "đã chạy" = em có mặt.
- Tự kiểm hiển thị: `fn_bo_tro_tu_kiem` (TA / HS có thấy ca không) + `fn_btyeu_kiem_ca_hs` — dải đỏ ở Lịch phòng.
- Số không realtime đọc bảng tính sẵn; chỉ trạng thái ca đang diễn ra mới hỏi lại theo chu kỳ — màn mới phải dùng cửa polling chung `src/lib/poll.ts` (`spec-kien-truc.md` K13).

## 9. Quy ước bắt buộc

1. Mọi số + luật ở DB (`fn_*`), màn chỉ vẽ (CLAUDE §2.0). Sau mutation **vá tại chỗ**; màn hàng đợi nhớ trạng thái ở module-level.
2. Đọc mastery qua bảng chụp (`_mastery_lan_cap_nhanh`); so trước / sau ca dùng tham số mốc `p_den`.
3. Chọn câu cho bài bổ trợ trên app: chỉ qua các hàm §6. Thêm `bai_test.loai` mới ⇒ quyết tường minh là test hay luyện (`spec-mastery.md` §2) + migration nới CHECK.
4. Thêm mức / trạng thái / kết quả mới ⇒ migration nới CHECK đi kèm (đã dính 12/11: thang L1–L4 quên nới `buoi_hoc_hs.don_vi` ⇒ không xếp được em L2).
5. Không tạo dòng chờ: không có "case chờ duyệt" ngoài `bo_tro_de_xuat`; không có "buổi bù chờ xếp".
6. Đổi trạng thái đề xuất / mức / case Hình ⇒ log bằng **trigger**, app không tự ghi log.
7. Việc chạy theo lịch ⇒ một dòng ở bộ điều phối `tinh_san_dang_ky`, không cron riêng (`spec-kien-truc.md` K4).
8. Không chạy lô nặng 17–22 h. Đổi cấu trúc bảng mà app đọc ⇒ thử qua REST.
9. Luật bổ trợ mới chỉ ghi vào file này; xếp lịch ghi vào #8.

## 10. Bảng · hàm · trigger

**Bảng (giá trị hợp lệ theo CHECK 17/11):**

| Bảng | Vai trò | Giá trị |
|---|---|---|
| `bo_tro_de_xuat` (+ `_log`) | Lượt đề xuất / duyệt | `trang_thai` nhap · cho_duyet · da_duyet · tra_lai · huy · `muc` 1–4 · `uu_tien` 1–3 · `nhom` mảng ≥ 1 |
| `hs_level` · `hs_level_log` | Mức hiện tại + lịch sử | `level` 0–4 · `loai` kien_thuc · thai_do |
| `bo_tro_yeu` | Case Yếu + case Sau giờ | `trang_thai` dang_xu · hoan_thanh · nhe_mo · nhe_xong · `ket_qua` dat · mot_phan · chua_dat · bo · day_xong · het_han · `uu_tien` 1–3 · `nguon` (không CHECK) ai_de_xuat · chuong_do · thu_cong · nhe · `ban_do` cu · moi |
| `bo_tro_yeu_dang` | Dạng của case | `nguon` duyet · tay · may · bao_dong · cột retest (di tích) |
| `bo_tro_duoi` · `bo_tro_duoi_dang` · `hoc_tu_dau_dang` | Đợt đuổi · dạng mục tiêu · tiến độ từng dạng | `trang_thai` (không CHECK) can_duoi · hoan_thanh |
| `bo_tro_hinh` (+ `_log`, `_tai_lieu`) | Case Hình | `muc` 1–3 · `ket_qua` on · can_them · bo · day_xong |
| `bo_tro_on_thi_dot` · `_bao_dong` | Đợt ôn thi | `loai` giua_ky · cuoi_ky |
| `bang_khong_bu` | Đóng R-BU không bù | `loai` khong_can_bu · khong_xep_duoc |
| `canh_bao_yeu` | Báo động GV / TA | — |
| `buoi_hoc` · `buoi_hoc_hs` | Buổi + em trong buổi | `loai` (bảng §1) · `btyeu_che_do` app · giay · `diem_danh` co_mat · vang · vang_phep |
| `bai_test` (+ `_cau`) · `bai_lam` (+ `_cau`) | Bài luyện / test | `loai` bo_tro · bo_tro_test · bu_luyen · bu_test · htd_luyen · htd_test · on_thi_luyen · retest (di tích) |
| `ca_bo_tro` · `ca_bo_tro_nhe` · `lich_truc_bo_tro` · `lich_khoi_chot` | Ca + lịch — **#8** | — |

**Hàm chính:** đề xuất / duyệt `fn_btk_goi_y` · `fn_btk_dang_nhom` · `fn_btk_luu` · `fn_btk_gui` · `fn_btk_duyet` · `fn_btk_tra_lai` · `fn_btk_huy` · `_btk_duyet_chay` ·
case / mức `fn_btyeu_doi_level` · `fn_btyeu_huy_khong_xep` · `fn_btyeu_kiem_suc_chua` · `fn_btyeu_het_han_xu_ly` · `_btyeu_ket_thuc_case` ·
ca `fn_btyeu_ca_cua_toi` (HS) · `fn_btyeu_ca_ta` · `fn_btyeu_luyen_sinh` · `fn_btyeu_dong_ca` · `fn_btyeu_hoan_tat` · giấy `fn_btyeu_in_sinh` · `fn_btyeu_in_test` · `fn_btyeu_giay_nhap` · `fn_btyeu_giay_nop` ·
sau giờ `fn_btnhe_cho` · `fn_btnhe_tao` · `fn_btnhe_soan` · `fn_btnhe_luu_bai` · `fn_btnhe_nhap_dcs` · `fn_btnhe_doi_muc` · `_btnhe_dang_chot` · `_btnhe_reset_tuan` ·
bù `fn_bu_lan_nghi_can_xep` · `fn_bu_ca_cua_toi` · đuổi `fn_duoi_tien_trinh` · `fn_duoi_dang_trang_thai` · `fn_duoi_mo_dang` · `fn_duoi_buoi_tinh_trang` · Hình `fn_bthinh_mo` · `fn_bthinh_hoan_tat` · `fn_bthinh_dong` ·
theo dõi `fn_bo_tro_dashboard_tuan` · `fn_botro_ket_qua_tuan` · `fn_botro_lap_day_ca` · `fn_botro_chi_tiet` · `fn_bo_tro_tu_kiem`.

**Trigger:** `trg_bo_tro_de_xuat_log` · `trg_btyeu_suc_chua` + `trg_bthinh_suc_chua` (trần 70 / 20) · `trg_btyeu_ban_do_luc_mo` · `trg_btyeu_mot_buoi_cho_hoc` · `trg_bthinh_mot_buoi_cho_hoc` · `trg_btyeu_bao_dong_vao_case` · `trg_btnhe_dong_case` · `trg_htd_test_nop` (cổng ≥ 50 %) · `trg_bthinh_log`.

**Code:** lib `boTroTk.ts` · `botro_yeu.ts` · `botro_yeu_ca.ts` · `botro_nhe.ts` · `botro.ts` (bù) · `botro_duoi.ts` · `botro_hinh.ts` · `botro_on_thi.ts` · `botro_dashboard.ts` ·
màn `phongtk/BoTroPopup` · `phongtk/ChatLuongPhong` · `botro/*` · `danhgia/XepLichBoTroYeuScreen` · `TrangThaiCaBoTroScreen` · app TA `ta/CaBoTroTA` · `SauGioCa` · `SauGioNhapTA` · `PhieuGiayYeuTA` · `DuoiCaTA` · `CaHinhTA` · `CaOnThiTA` · app HS `hocsinh/CaBoTroHS` · `BoTroDuoiHS` · `luyen/LuyenYeuDau`.

## 11. Logic cũ còn sống, trái luật hiện hành — chờ Thùy gật mới gỡ (Luật xoá)

| # | Cái gì | Tình trạng 17/11 |
|---|---|---|
| 1 | **Retest**: công tắc `_btyeu_retest_bat()` = false; 24 hàm còn nhánh retest (`fn_btyeu_retest_*` · `_btyeu_bu_retest` · `fn_btyeu_bu_retest_ton`…) · trigger `trg_btyeu_retest_lam` · `trg_ta_retest_push_badge` · màn `RetestTab.tsx` · hằng `RETEST_BAT` · công cụ `bo_tro_retest` của ô hỏi TBM · `bai_test.loai = 'retest'` (35 bài, đều đã đóng) · cột `retest_*` · `dat` | Tắt, không chạy. Gỡ = xoá code + hàm |
| 2 | **Theo dõi + Duyệt 2 vòng + Chốt tuần cũ**: bảng `bo_tro_theo_doi` · `bo_tro_chot_tuan(_hs)` · `fn_botro_chot_tuan` · `fn_botro_danh_sach_tuan` · `fn_botro_theo_doi_vao` / `_ket_thuc` · màn `DuyetBoTroYeuScreen` (ẩn) · `botro_tuan.ts` | `fn_botro_theo_doi_vao` vẫn ghi được: **còn 1 dòng `theo_doi` mở ngày 16/11 (KHTN)** — trái ghi chú "không còn đường nào ghi" |
| 3 | **Luật 2 cửa sổ**: `fn_btyeu_dang_yeu_2_cua_so_moi` · `_btyeu_moc_2_cua_so(_tai)` · `_btyeu_dang_con_yeu` · `fn_btyeu_fill_dang_yeu` (client `botro_tuan.ts` còn gọi) · nhánh chết trong `_dang_yeu_tai_lo` | Chỉ màn ẩn gọi |
| 4 | **Máy đề xuất dạng cho case**: `fn_btyeu_de_xuat_dang_moi` · `fn_btyeu_dang_goi_y_moi` (đọc `fn_mastery_cells_bdm`) — `XepLichBoTroYeuScreen` vẫn gọi mỗi lần mở | Đang chạy (0,5–0,8 s). Trái "máy không đề xuất"? — §12 kỹ thuật 4 |
| 5 | **Hình theo mô hình**: `fn_hinh_yeu_*` · `hinh_yeu_da_day` · `HinhYeuScreen` · `HinhYeuTA` · nhánh `hinh_mo_hinh` trong `fn_btyeu_*` | Ẩn từ 17/10 |
| 6 | **Màn Nội dung bổ trợ yếu / Đánh giá ca** (`NoiDungBoTroYeuScreen` · `DanhGiaCaBoTroScreen`) | Dạng nay đổ lúc duyệt |
| 7 | **"Học từ đầu" cũ**: `LoTrinhDuoiHS` · `ChonChuDeHTD` · `htd_lo_trinh` (vỏ) | Thay bằng Đuổi thống nhất 15/10 |
| 8 | `_sau_gio_dang` | Không còn ai gọi (2 hàm chỉ còn nhắc tên trong chú thích) |
| 9 | Cột `bo_tro_yeu.muc` · `muc_may_de_xuat` · `de_xuat_may` (CHECK 1–3) | Case khối để trống; mức thật ở `hs_level` |
| 10 | `ket_qua` `dat` · `mot_phan` · `chua_dat` | 0 dòng — tuỳ câu 1 §12 |

## 12. Câu hỏi cho Thùy · lệch kỹ thuật

### 12.0 Thùy trả lời 17/11 (thắng mọi "đề xuất" ở 12.1; chỗ nào thân spec §1–§11 còn trái thì theo bảng này — sửa thân khi chốt hẳn)

| Câu | Thùy trả lời (nguyên ý) | Hệ quả cho spec | Việc code / DB (chỉ làm khi có lệnh) |
|---|---|---|---|
| 4 | **L3, L4 CÓ dùng, nhưng ít. Cách xếp GIỐNG L2, chỉ khác NGƯỜI DẠY.** | L2 · L3 · L4 cùng một đường: case ca khối → xếp theo lịch khối. Bỏ câu "L4 riêng với GV, ngoài khối, chưa có đường ra" và "mọi ca khối tính L2". Mức quyết định **ai dạy**, không quyết định đường xếp. **Người dạy (Thùy 17/11):** L2 = TA trực ca khối · **L3 = GIÁO VIÊN** · **L4 = đặc biệt nghiêm trọng: chuẩn bị kỹ hơn và ĐỔI giáo viên** (giáo viên khác với người đang dạy em). | L4 vào ứng viên ca khối; gán người dạy theo mức |
| 5 | **BỎ TRẦN. Bổ trợ yếu theo lịch khối tính từ L2 trở lên.** | Xoá luật trần 70 em / 20 Cao (§3). "Bổ trợ yếu theo lịch khối" = L2 + L3 + L4; L1 = sau giờ, không thuộc lịch khối. | Gỡ kiểm trần lúc duyệt + trigger trần lúc mở case, `_btyeu_tran_dang` / `_btyeu_tran_cao`, chữ "trần" trên màn |
| 6 | **BỎ HẲN Bổ trợ Khẩn cấp và Bổ trợ Hình.** | Loại "Khẩn cấp" không tồn tại. Bổ trợ Hình (§7.5) ra khỏi spec — còn: yếu (L1 sau giờ · L2–L4 ca khối) · bù · đuổi · ôn thi. (Đóng luôn câu 12.) | Ẩn / gỡ tab Hình, Lịch phòng tab Hình, `CaHinhTA`, bảng `bo_tro_hinh*` + `fn_bthinh_*` (0 case) — **xoá = Luật xoá, liệt kê rồi chờ gật** |
| 7 | **Báo động hiện THEO TUẦN ở màn Dashboard duyệt bổ trợ của trưởng khối.** | Báo động của GV / TA là tín hiệu của TUẦN, nằm ngay nơi trưởng khối đề xuất / duyệt bổ trợ (không phải 🚨 30 ngày ở Dashboard học tập). | Đưa báo động của tuần vào màn duyệt bổ trợ trưởng khối |
| 8 | **Cái này giáo viên chủ động.** | Dạng đưa vào bài không do hệ áp cứng theo mức — người dạy chủ động chọn. *Cần rõ: "giáo viên" = người dạy ca (TA / GV), và hệ vẫn gợi ý sẵn hay để trống (§12.1b).* | theo câu trả lời 12.1b |
| 11 | **Cần review lại bổ trợ ĐUỔI kỹ hơn.** | §7.4 Đuổi = **CHƯA CHỐT**, review riêng với Thùy (ngưỡng 50 % · hoàn thành tay · 17 / 89 đợt hoàn thành chưa chốt dạng · client ghi thẳng không log). Không đổi gì ở đuổi trước buổi review. | — |
| 8 (rõ thêm) | **Hệ vẫn gợi ý.** | Hệ điền sẵn dạng gợi ý; người dạy chủ động sửa / chọn. | — |
| 1 | Đồng ý đề xuất | Case KHÔNG ghi nhãn "đạt / chưa đạt" — kết quả là số suy từ mastery (test cuối ca là một lần đo); muốn nhìn nhanh thì hiện nhãn suy lúc đọc. | — |
| 2 | Đồng ý đề xuất | Mức thuộc lượt chốt tuần: case đóng / hết tuần ⇒ L0 (§3). | job / hàm hạ mức cuối tuần |
| 3 | Đồng ý đề xuất — **ĐÃ THAY 02/12: ca khối reset 00:00 thứ Hai, mỗi vòng 1 tuần (§5)** | ~~Case ca khối giữ hạn 14 ngày, không reset thứ Hai.~~ Thêm số **"chốt mà không chạy"** theo khối ở Dashboard bổ trợ. | số mới trên Dashboard |
| 9 | Đồng ý đề xuất | Ca có mặt mà không test vẫn tính Độ phủ; hiện tỉ lệ **"ca không test" theo TA**. | số mới trên Dashboard |
| 10 | Đồng ý đề xuất | Lượt bù tồn KHÔNG có hạn — chỉ đóng khi đã bù hoặc người ghi "không bù" có lý do; tô đỏ lượt quá 14 ngày. | tô đỏ ở màn bù |
| 12 | (theo câu 6) | Bổ trợ Hình bỏ hẳn. | xem câu 6 |

### 12.0b Đã sửa code / DB cho khớp (17/11, Thùy "có lệch gì thì fix luôn") — mig `202611172100` ĐÃ ÁP; phần màn chờ DEPLOY ERP + app TA
- ✅ **Bỏ trần:** gỡ trigger `trg_btyeu_suc_chua`; `fn_btyeu_kiem_suc_chua` luôn trả null; màn Duyệt bỏ "x/70", "Cao x/20", bỏ khoá duyệt khi đầy. (`_btyeu_tran_*` + trigger bên Hình còn — đi cùng việc gỡ Hình.)
- ✅ **L3 · L4 vào ứng viên ca khối** như L2 (`fn_ca_bo_tro_ung_vien`: mức ≥ 2). Nhãn mức trên màn sửa: L2 ca khối (TA) · L3 ca khối (giáo viên) · L4 ca khối (đổi giáo viên). *Chưa có:* ràng buộc "người dạy ca phải là giáo viên" với em L3 / L4 — hiện do người xếp tự chọn đúng người.
- ✅ **Mức về L0 khi hết lượt chốt tuần:** `_bt_muc_het_tuan()` chạy mỗi ngày 01h (bộ điều phối, sổ `bt_muc_het_tuan`), ghi `hs_level_log`. Chạy thử: 53 em sẽ về L0 ở lượt đầu.
- ✅ **Hạn 14 ngày tự chạy:** `_btyeu_het_han_chay()` mỗi ngày 01h (sổ `btyeu_het_han`) — trước chỉ chạy khi có người mở màn Xếp.
- ✅ **Ẩn tab Hình** ở hub Bổ trợ (chưa xoá gì).
- ⏳ **Chưa làm (là xây thêm, không phải sửa nhanh):** báo động theo tuần ở màn duyệt của trưởng khối (câu 7) · số "chốt mà không chạy" + tỉ lệ "ca không test" theo TA trên Dashboard (câu 3, 9) · tô đỏ lượt bù quá 14 ngày (câu 10) · gỡ hẳn Bổ trợ Hình (Luật xoá) · các lệch §12.2 còn lại.

### 12.1b Hỏi lại cho rõ (phát sinh từ câu trả lời)
- **4b.** ✅ Thùy 17/11: L3 cũng là giáo viên; L4 đặc biệt nghiêm trọng thì chuẩn bị kỹ hơn và đổi giáo viên. *(L2 = TA trực ca khối là tôi hiểu theo hiện trạng — Thùy chưa nói ngược lại.)*
- **8b.** ✅ Thùy 17/11: "hệ vẫn gợi ý". ~~"Giáo viên chủ động" = người dạy ca tự chọn dạng trong các nhóm đã chốt (hệ vẫn điền sẵn gợi ý, sửa được) — hay hệ để trống hoàn toàn cho người dạy chọn? Áp cho cả L1 sau giờ lẫn ca khối?

### 12.1 Câu hỏi gốc (ĐÃ TRẢ LỜI HẾT ở 12.0 — giữ làm bối cảnh; "đề xuất" dưới đây là trước khi Thùy chốt)

1. **Case có cần một KẾT LUẬN "đạt / chưa đạt" không?**
   Hiện: case chỉ đóng bằng "dạy xong" · "hết hạn" · "bỏ". Em khá lên hay không chỉ thấy ở Dashboard (dạng Giảm / Vẫn yếu) và Báo cáo tuần — hệ không ghi kết luận lên case.
   (a) Giữ như hiện tại — kết luận là số suy từ mastery. (b) Lúc hoàn tất ca, hệ ghi nhãn theo test cuối ca (ví dụ ≥ 80 % đạt · 50–79 % một phần · < 50 % chưa đạt). (c) Trưởng khối tự kết luận tay.
   **Đề xuất: (a)** — test cuối ca đã là một lần đo của mastery; ghi thêm nhãn là hai nguồn cho một sự thật. Nếu muốn nhìn nhanh thì hiện nhãn suy ra lúc đọc.

2. **Mức L của em có "hết hạn" không?**
   Hiện: case đóng xong mức **vẫn giữ nguyên** cho tới khi có lượt duyệt mới hoặc ai đó hạ L0 tay. 210 em đang mang mức L1–L3, nhưng 93 em không có case nào đang mở, 73 em không có cả lượt duyệt tuần này.
   (a) Mức là của **lượt chốt tuần** — case đóng / hết tuần thì em về L0. (b) Mức là **nhãn dài hạn** của em, giữ tới khi người đổi.
   **Đề xuất: (a)** — khớp "1 tuần 1 lần, tuần sau chốt lại"; "em đang bổ trợ" = có case mở hoặc lượt duyệt trong tuần. Lịch sử mức vẫn còn trong log.

3. **Case ca khối không xếp được: 30 ngày có 60 case "hết hạn 14 ngày" so với 51 case "dạy xong".**
   Thùy 16/11 đã chốt ca khối KHÔNG reset thứ Hai (chỉ Sau giờ reset). Hỏi: (a) giữ hạn 14 ngày; (b) rút còn hết tuần như Sau giờ; và **case hết hạn mà chưa học buổi nào có cần hiện thành một con số riêng** (ở Dashboard bổ trợ / Báo cáo tuần) không?
   **Đề xuất: giữ 14 ngày + thêm số "chốt mà không chạy" theo khối vào Dashboard** — đây là chỗ bổ trợ rơi mà hiện không ai thấy.

4. **L3 và L4 có đang dùng không?**
   Hiện: popup trưởng khối vẫn cho chọn cả 4 mức. L3: 12/11 Thùy chuyển hết về L2, nhưng tuần này vẫn có 1 em được duyệt L3. L4: duyệt xong mở case như L2, tính vào trần 70, nhưng không vào ứng viên ca khối và không có màn nào cho GV xếp ⇒ nằm 14 ngày rồi "hết hạn" (hiện 0 em L4).
   (a) Khoá L3 + L4 trên popup tới khi Thùy mở. (b) L3 mở, L4 khoá. (c) L4 = chỉ ghi nhận, GV tự xếp ngoài hệ, không mở case, không tính trần.
   **Đề xuất: (a).**

5. **Trần 70 em / 20 Cao tính những ai?**
   Hiện đếm thực tế: case ca khối (L2 · L3 · L4) + Hình. **L1 sau giờ không tính** (bản 13/11 ghi "vẫn đếm L1" — không đúng với code).
   **Đề xuất: xác nhận đúng như đang chạy** (trần là sức chứa ca khối; L1 không tốn ca khối), L4 theo câu 4.

6. **"Bổ trợ Khẩn cấp" (nêu 17/10, chưa làm) còn cần không?**
   Từ 10/11 trưởng khối đề xuất và trưởng bộ môn duyệt được **bất kỳ ngày nào**; báo động khi em đang có case thì dạng vào thẳng case.
   (a) Coi như đã có — bỏ khái niệm Khẩn cấp. (b) Vẫn cần loại riêng (vượt "1 tuần 1 lần" / vượt trần).
   **Đề xuất: (a).**

7. **Báo động của GV / TA cho em CHƯA có case đi đâu?**
   Trước 13/11 vào hàng đợi Duyệt. Nay chỉ hiện 🚨 30 ngày trên Dashboard học tập, trưởng khối tự quyết (30 ngày: 56 báo động).
   (a) Đúng ý — báo động là tín hiệu. (b) Báo động phải thành một việc trưởng khối bắt buộc xử lý (bấm "đã xem / đưa vào bổ trợ / bỏ qua").
   **Đề xuất: (a) cho tới khi có số báo động bị bỏ sót.**

8. **Dạng đưa vào bài: L1 và L2 đang khác nhau — có chủ ý không?**
   L1 Sau giờ: chỉ dạng **Yếu** trong nhóm đã chốt. L2 ca khối: mọi dạng **chưa đạt** (Yếu + Cần luyện) trong nhóm đã chốt.
   **Đề xuất: giữ** (ca sau giờ 20–25′ không đủ cho cả dạng Cần luyện) — chỉ cần Thùy xác nhận.

9. **Ca hoàn tất mà em không làm test** (TA nhập lý do "không test") có được tính là "đã bổ trợ" trong Độ phủ không?
   Hiện: có tính (đếm ca em có mặt). 30 ngày: 180 bài test sinh ra, 132 đã nộp.
   **Đề xuất: vẫn tính Độ phủ, nhưng hiện thêm tỉ lệ "ca không test" theo TA** (thiết kế 03/09 đã nêu, chưa thấy trên Dashboard).

10. **Bù: lượt nghỉ tồn có hạn không?** Đang tồn 44 lượt cần xếp, cũ nhất 03/10.
    (a) Không hạn — tồn tới khi bù hoặc có người ghi "không bù". (b) Quá N ngày tự chuyển "không xếp được".
    **Đề xuất: (a)** + tô đỏ lượt quá 14 ngày (đóng phải do người, có lý do).

11. **Đuổi: "xong dạng" là test ≥ 50 %, trong khi mastery Đạt là ≥ 80 %.** Em đuổi xong dạng ở 50–79 % sẽ hiện "Cần luyện" trên Dashboard.
    **Đề xuất: giữ 50 %** (đuổi là để bắt kịp, không phải thành thạo) — chỉ cần xác nhận. Kèm: đợt đuổi hoàn thành do người bấm tay — 17 / 89 đợt đã hoàn thành mà chưa từng chốt dạng mục tiêu; có chặn không?

12. **Bổ trợ Hình chưa từng chạy** (0 case từ 17/10), mức vẫn theo thang cũ L1–L3. (a) Giữ nguyên chờ dùng. (b) Ẩn tab Hình tới khi bản đồ Hình xong rồi thiết kế lại theo nhóm.
    **Đề xuất: (b).**

### 12.2 Lệch kỹ thuật (không cần Thùy quyết — CTO làm khi có lệnh)

1. **Duyệt gộp vào case đang mở không cập nhật ưu tiên** của case theo lượt duyệt mới (`_btk_duyet_chay` chỉ ghi `uu_tien` khi mở case mới).
2. **Hạn 14 ngày chạy "lười"**: `fn_btyeu_het_han_xu_ly` chỉ được gọi khi nhân sự mở màn Xếp (client, 10 phút / lần; lần đóng gần nhất 10/11) — không ai mở màn thì không case nào hết hạn. Nên đăng ký bộ điều phối. Hàm bỏ qua case có ca em đã có mặt chưa hoàn tất ⇒ 2 case mở từ 03/10 sống mãi (xem mục 3).
3. **5 ca Yếu em đã có mặt mà chưa hoàn tất**, 2 ca trước hôm nay (cũ nhất 03/10) — kẹt, cần dọn tay hoặc luật tự đóng.
4. `XepLichBoTroYeuScreen` vẫn gọi `fn_btyeu_de_xuat_dang_moi` (§11 mục 4) — đọc cấp dạng qua `fn_mastery_cells_bdm`, không qua bảng chụp.
5. `fn_botro_ket_qua_tuan_loai` đọc `fn_mastery_cells_bdm` tại mốc cho từng em (tính trực tiếp) — đúng luật mới (chỉ test) nhưng chưa đo thời gian với tuần đông.
6. **Không hàm bổ trợ nào còn đọc luật đo cũ** trên đường đang chạy: `_btyeu_dang_theo_nhom` · `_btk_duyet_chay` · `_btnhe_dang_chot` · `fn_btk_goi_y` đều gọi `_mastery_lan_cap_nhanh(…, true, …)` (bản có BTVN, chỉ test). Luật cũ chỉ còn ở §11 mục 3–4.
7. `bo_tro_yeu.nguon` và `bo_tro_duoi.trang_thai` / `nguon` **không có CHECK** (giá trị đang dùng ghi ở §10).
8. `bo_tro_yeu_dang.nguon` CHECK không có `nhe`, bản 13/11 ghi "đổ vào case `nguon='nhe'`" — thực tế dạng sau giờ ghi `may`; `nhe` là nguồn của **case**.
9. `botro_duoi.ts`: hoàn thành đợt + **xoá cứng** đợt đuổi làm thẳng từ client (`.update` / `.delete` trên `bo_tro_duoi`), không qua hàm, không log.
10. 20 / 61 lượt ca Yếu có mặt 30 ngày **không ghi chế độ** app / giấy (cột trống) — hoàn tất không bắt chọn.
11. Cổng ≥ 50 % của Đuổi chỉ đếm `correct`; mastery tính "một phần" = 0,5 — hai cách đếm.
12. `check:style-hs` đang rớt sẵn ở `CaBoTroHS.tsx` (3 màu gõ tay).
13. Bản 13/11 ghi "30 em theo dõi kết thúc `go`" — DB: `go` 58 · `bo_qua` 94 · `len_chinh_thuc` 57 · còn 1 `theo_doi`.

## 13. Chuyển sang spec khác (không chép vào đây)

**Sang #8 `spec-van-hanh-trung-tam.md` (chốt 17/11):**
- `spec-bo-tro.md` §3 phần đơn vị / ca + trần đơn vị tuần (`_ca_bo_tro_don_vi`, `_btyeu_dv_tuan`) · §4 gạch "Xếp lịch (Lộc)" + "Capacity khối" · §5 phần khởi tạo ca (giờ, phòng) + ảnh thông báo PH · §6 đơn vị bù theo nhóm.
- `spec-bo-tro.md` **§41** (đơn vị bù theo nhóm vào Lịch phòng) · **§42** (Lịch khối ↔ Lịch phòng đồng bộ) · **§43** (phòng dùng chung với test / phát sinh).
- `spec-xep-bo-tro-chung.md` **gần trọn**: §1 đơn vị · §2 ca trực TA · §3 phòng + lịch phòng một nguồn + Chốt tuần lịch khối · §4 luồng xếp · §6–§6b màn Lịch phòng · §7 quyền · §8 hướng DB · §9 giả định G1–G4. (Chỉ §5 "ưu tiên trong loại" được tóm ở §3 trên.)
- Điểm danh ca · huỷ ca · "Xếp = đã chốt PH" · báo phụ huynh (ảnh thông báo sau giờ, nhắn lịch).
- Việc còn treo của §42: 5 nhóm dòng Lịch khối nhân đôi · bấm Chốt tuần · 2 ca mồ côi đã có em.

**Sang #10 `spec-tro-giang.md` (chốt 17/11):** màn app TA của từng loại ca · TA chỉnh câu trả lời ngắn · viewer "Câu em đang làm" · công TA ca bổ trợ (đầu việc `bo_tro_sau_gio`, giờ bổ trợ, thiếu công) · hướng dẫn TA (bản cũ đã lỗi thời).

**Sang #12 `spec-app-hs.md`:** ô Bổ trợ · màn `CaBoTroHS` · `BoTroDuoiHS` · lịch bổ trợ trên app.

**Sang #6 `spec-quan-ly-chat-luong.md`:** phạm vi trưởng khối / trưởng bộ môn · KPI dạng yếu đóng băng lúc Trang Chốt tuần.

## 14. Đã làm khi Thùy chốt (17/11)

- File này thay bản 13/11 (bản cũ → `_luu-tru/spec-bo-tro-ban-13-11.md`; §41–§43 của nó + `spec-xep-bo-tro-chung.md` còn hiệu lực cho xếp lịch tới khi #8 viết xong).
- `SPEC-INDEX.md` dòng #18 ✅. CLAUDE.md đoạn trỏ `spec-bo-tro.md` giữ nguyên (cùng tên file).
- **Còn nợ:** review Đuổi với Thùy (§7.4) · mọi việc code / DB ở §12.0 + §12.2 chờ lệnh · mục §11 gỡ theo Luật xoá.
