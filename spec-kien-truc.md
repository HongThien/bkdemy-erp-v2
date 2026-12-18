# spec-kien-truc.md — Kiến trúc đích + bộ luật để chịu 1.000 → 2.000 → 10.000 người dùng

> **Trạng thái: THÙY CHỐT 13/11/2026** (đã đối chiếu định hướng BK lần 1; chưa đọc được Notion North Star/Pillars/Principles). **Đợt 0a ĐÃ ÁP 13/11** (mig 202611131750); các đợt sau: nêu phạm vi → Thùy gật → làm.
> Bằng chứng hiện trạng: `reports/audit-scale-13-11.md`.
> **Cập nhật 17/11 (gộp spec #1):** nhận trọn `ADR-mon.md` → **§2a chiều môn** và `AUDIT-client-tinh-toan.md` → **§14 nợ client tính toán** (đối chiếu DB + code 17/11). Sửa đoạn §2b bị dán đè (13/11).
> **Cập nhật 15/11 tối (Thùy chốt):** thêm **§12 — những thiết kế sai đã trả giá (ĐỌC TRƯỚC KHI THIẾT KẾ)** · **§13 — rà kiến trúc mỗi tháng** · **K27–K29**. Gói máy Supabase đã nâng Micro → Small (trần kết nối 90).
> **Cập nhật 15/11 (Thùy gật):** thêm **K24–K26** vào §9, rút từ bài học 14→15/11 (`HANDOFF-BAI-HOC.md`): bảng dòng rộng phải có đường đọc hẹp · bảng tạm trong hàm · chạy thử trên DB sống.
> Đích (Thùy 13/11, đính chính tối 13/11): 1.000 → 2.000 → 10.000 đều là **HS CỦA TRUNG TÂM**. Không có khối HS ngoài trung tâm. Mốc 1.000 trong 6–12 tháng.
> Nguyên tắc sửa (Thùy 13/11): **không vá từng lỗi — sửa kiến trúc từ trên xuống theo chuẩn ngành, và viết luật để tính năng sau không lặp lại.**

---

## 0. Chẩn đoán một câu

Hệ thống đúng ở tầng *khái niệm* (HS × dạng, mastery suy động, task = invariant, tính ở DB). Nó yếu ở tầng *ranh giới*:
không có ranh giới giữa **ghi và đọc**, giữa **dữ liệu gốc và số suy ra**, giữa **trong và ngoài** (quyền), giữa **màn hình và DB**.
Vì không có ranh giới nên mỗi tính năng tự mở một đường riêng xuống DB, và 4 loại lỗi cứ lặp lại:

| Lỗi lặp lại (bằng chứng ở audit) | Ranh giới bị thiếu |
|---|---|
| Hàm đọc tính cả hệ rồi lọc 1 người; quét lại lịch sử mỗi lượt gọi | Ghi ↔ Đọc (chưa có "mô hình đọc" thống nhất) |
| 6 kiểu bảng tính sẵn, 16 cron chồng nhau | Dữ liệu gốc ↔ Số suy ra |
| anon gọi được 634 hàm, 8 bảng không RLS, view bỏ qua RLS | Trong ↔ Ngoài (quyền mặc định là MỞ) |
| Mở app HS = 30 request, 82 cache tự viết, polling 4–30 s | Màn hình ↔ DB (không có lớp dữ liệu client, không có hợp đồng API) |

## 0b. Định hướng BK — thứ spec này phải PHỤC VỤ (đối chiếu 13/11, sau khi Thùy nhắc)

BK không phải công ty nền tảng học trực tuyến. Chuẩn ngành chỉ là *công cụ*; gốc là định hướng dưới đây
(nguồn: CLAUDE.md §0–§6, `ADR-mon.md`, HANDOFF-ARCHIVE "Quyết định & quy ước" + "Cách làm tối ưu thời gian CEO", DEVLOG phiên lương GV).
**Chưa đọc được** Notion North Star / Strategic Pillars / Principles (kết nối Notion chưa cấp quyền) — mục này phải soát lại khi đọc được.

| Định hướng BK | Khác chuẩn ngành ở đâu | Hệ quả cho kiến trúc |
|---|---|---|
| **Moat = gói dịch vụ + dữ liệu đo (HS × dạng)**, không phải nội dung hay GV. ERP là *hệ điều hành của trung tâm*, không phải sản phẩm bán ra | Khan/Open edX tối ưu cho *phát nội dung tới hàng triệu người lạ* | Thứ phải bảo vệ và phải nhanh nhất là **đường đo → mastery → việc của người chăm** (TA/GV/OPS), không phải đường phát nội dung. "Việc của tôi" là màn lõi |
| **System over Stars** — GV là "người qua đường", hệ thống gánh phán đoán | Ngành dựa vào đội kỹ sư giữ kiến trúc bằng review | Ở BK người viết code là **nhiều phiên Claude song song, không nhớ nhau** ⇒ luật chỉ sống nếu **máy kiểm** (§8) và nằm ở CLAUDE.md. Không luật nào dựa vào "nhớ" |
| **Thời gian CEO là nút thắt** ("đọc HẾT rồi hỏi MỘT LẦN"; chỉ làm khi ra lệnh, nói rõ scope, một bước một lần) | Ngành giả định có người duyệt kỹ thuật toàn thời gian | Mỗi đợt chuyển đổi phải **tự chứng minh bằng số** (so khớp cũ–mới bằng script) — Thùy chỉ nhìn một con số, không phải bấm thử 8 app |
| **Triangulation: lỗi lộ qua mâu thuẫn dữ liệu, không qua người-kiểm-người** (§5) | — | Áp cho chính kiến trúc: bảng tính sẵn luôn có đường tính trực tiếp để **đối chiếu định kỳ**; lệch là cờ tự bật |
| **Pure-derive: task = chênh lệch must-exist vs does-exist; không bảng `tasks`, không dòng chờ; mastery KHÔNG lưu — suy động** | CQRS thuần sẽ coi mô hình đọc là dữ liệu hạng nhất | Mọi bảng tính sẵn là **bản CHIẾU xoá đi dựng lại được**, không bao giờ là nguồn chân lý. Hạn việc, dạng yếu, mastery lưu sẵn = cache, không phải sổ |
| **Chống NULL: chỉ tạo dòng khi có kết quả thật; lịch sử HS = UNION các bảng sự kiện, KHÔNG đẻ bảng "lịch sử" riêng** (quyết định 06) | xAPI/LRS gom mọi sự kiện vào MỘT kho riêng | **Không** dựng bảng sự kiện đo thứ tư. "Một sổ đo" = một CỬA ĐỌC gộp các bảng sự kiện sẵn có (§3) |
| **Mỗi môn = một trung tâm; dispatch qua 1 registry** (§2a) — *bảng: riêng theo KHUÔN, chung trong cùng khuôn* (§2b, sửa 13/11) | Ngành thường chuẩn hoá một schema nội dung | Không gộp content giữa các khuôn. Trong cùng khuôn: một bảng có cột `kho`, hàm nhận `kho`/`mon`; khuôn có cấu trúc riêng (Hình mô hình–bài–ý, Anh/Văn) được phép riêng |
| **AI in the loop: Claude/bot là người LÀM chính ở dây chuyền kho** (giải bài, phân dạng, nhập đề) | Ngành: tải đến từ người dùng cuối | Ở BK "người dùng" nặng nhất của DB là **dây chuyền AI + cron**, không phải HS. Phải **cách ly tải**: việc hàng loạt của máy không được làm chậm giờ HS học |
| **Seam sẵn có: màn không gọi Supabase trực tiếp, chỉ qua `src/lib/*`; màn hàng đợi nhớ trạng thái ở `NHO`** (CLAUDE.md §2) | Ngành: thư viện cache client | Giữ seam và giữ luật `NHO`. Cache/gộp lượt gọi đặt **bên trong seam `src/lib`**, không bắt viết lại 700 file theo thư viện mới |
| **Notion giữ intent/ADR, repo hiện thực hoá** | — | Sau khi chốt: bản này dán lên Notion thành ADR; repo giữ bản làm việc |

## 1. Chuẩn ngành lấy làm công cụ (R7 — đứng trên vai ai)

Quy mô 10.000 người dùng là NHỎ so với ngành. Chuẩn ngành ở cỡ này **không phải** microservices; là một khối thống nhất
(modular monolith) trên một Postgres, có ranh giới rõ. Lấy *nguyên tắc* nào phục vụ §0b, không bê *hạ tầng* hay *mục tiêu* của người khác:

| Nguồn | Họ làm gì | Mình lấy gì |
|---|---|---|
| **Khan Academy — dự án Goliath** ([Go + Services](https://blog.khanacademy.org/go-services-one-goliath-project/), [Incremental Rewrites](https://blog.khanacademy.org/incremental-rewrites-with-graphql), [Beating the odds](https://blog.khanacademy.org/beating-the-odds-khan-academys-successful-monolith→services-rewrite/)) | Tách khối cũ thành các dịch vụ; **mỗi dịch vụ sở hữu dữ liệu của mình, bên khác chỉ đi qua API**; viết lại **từng phần, chạy song song cũ–mới, so kết quả rồi mới chuyển**; giữ nguyên nền tảng lưu trữ | (1) Miền nào sở hữu bảng miền đó, miền khác gọi hàm. (2) Chuyển đổi kiểu *strangler fig*: cũ–mới song song, so khớp, rồi mới cắt. (3) KHÔNG viết lại từ đầu, KHÔNG đổi nền tảng |
| **Open edX** ([quyết định dùng xAPI](https://docs.openedx.org/projects/openedx-aspects/en/latest/technical_documentation/decisions/0002_xapi.html)) | Mọi hoạt động học ghi thành **sự kiện** dạng *ai – làm gì – trên cái gì – kết quả* (chuẩn xAPI), đẩy sang kho riêng cho phân tích; phân tích không chạy trên DB giao dịch | Một **sổ sự kiện đo** duy nhất, chỉ thêm; mọi con số học tập là *mô hình đọc* suy từ sổ đó |
| **CQRS / Event sourcing / Materialized read model** (Fowler, Young) | Tách đường ghi và đường đọc; số tổng hợp được cập nhật tăng dần khi có sự kiện, không tính lại khi đọc | Khuôn "Sổ tính sẵn" duy nhất (§4) |
| **Domain-Driven Design — bounded context** (Evans) | Chia hệ theo miền nghiệp vụ, mỗi miền một ngôn ngữ và một chủ | Bản đồ miền §2 (CLAUDE.md §1.6 "mỗi môn một trung tâm" đã là ý này) |
| **Backend-for-Frontend** (Newman) + **TanStack Query** (chuẩn thực tế của React) | Mỗi màn có một điểm lấy dữ liệu đúng hình màn cần; client có lớp cache/gộp lượt gọi/làm mới nền | 1 màn = 1 RPC cho phần đang hiện; một lớp dữ liệu client (§6) |
| **Supabase Production Checklist** ([docs](https://supabase.com/docs/guides/deployment/going-into-prod)), **OWASP ASVS** (từ chối mặc định, quyền tối thiểu) | RLS trên mọi bảng, index cột dùng trong policy, khoá service không nằm ở client, chạy Security Advisor | Luật quyền §7 |
| **Google SRE — SLO / ngân sách lỗi**; **Evolutionary Architecture — fitness function** (Ford, Parsons) | Mỗi đường có ngưỡng đo được; kiến trúc được giữ bằng kiểm tra tự động, không bằng lời hứa | Cổng tự động §8 |
| **Expand–contract migration**; **ADR** (Nygard) | Đổi schema theo 2 nhịp nới–siết; mỗi quyết định kiến trúc một bản ghi | Đã có nếp (migration bất biến, Notion giữ ADR) — giữ |

## 2. Bản đồ miền (bounded context)

Mỗi bảng thuộc đúng MỘT miền. Miền khác **không đọc/ghi thẳng bảng** — gọi hàm công khai của miền đó.

| Miền | Sở hữu | Ghi chú |
|---|---|---|
| **Danh tính & Quyền** | tai_khoan, nhan_su, vi_tri, team, phân công, quyền, phạm vi | Cửa duy nhất trả lời "tôi là ai, tôi được gì" |
| **Tri thức** (theo môn → nhánh) | bản đồ, dạng, câu, lý thuyết, form TN/điền | Nội dung. Thay đổi chậm, đọc rất nhiều ⇒ đọc qua bản chụp đã xuất bản |
| **Vận hành lớp** | lớp, buổi, điểm danh, giáo trình, tài liệu, đề | Invariant R-ET / R-DG / R-BU |
| **Đo** | sổ sự kiện đo (§3) | Chỉ thêm. Nguồn duy nhất của mọi số học tập |
| **Mô hình đọc** | mọi bảng tính sẵn (§4) | Không ai ghi tay; chỉ bộ làm mới ghi |
| **Bổ trợ** | yếu · bù · đuổi, ca, lịch trực | Đọc mô hình đọc của Đo |
| **Gami & Kinh tế** | xu, EXP, rank, thành tựu, nhiệm vụ, chuỗi, Thế giới BK, game | Sổ cái xu/EXP là sổ chỉ thêm |
| **Tài chính** | học phí, hoá đơn, thu chi, lương | Quyền chặt nhất |
| **Việc & Hiệu suất** | việc phát triển, gậy, hiệu suất, báo cáo | Việc vận hành = derive, không có bảng |

Bảng mới ⇒ tên có tiền tố miền, và spec tính năng ghi rõ bảng thuộc miền nào. Hàm nội bộ của miền (tiền tố `_`) **không cấp quyền gọi cho client**.

## 2a. Chiều MÔN — mỗi môn một trung tâm (gộp từ `ADR-mon.md`, Thùy định hướng 29/06; phần "bảng" sửa ở §2b)

**Nguyên tắc gốc — 1 môn = 1 TRUNG TÂM riêng (bounded context, R7: DDD — Evans).**
- Các môn (Toán · KHTN · Vật lý · Hóa học · Tiếng Anh · Văn · TSA — danh mục MỘT nguồn `src/lib/mon.ts` `MON_LIST`) **đối xứng, bản chất như nhau**.
  Chỉ **chung HỌC SINH + một phần QUY TRÌNH VẬN HÀNH**, **KHÔNG chung content** (kho tri thức).
- Môn **được phép khác cấu trúc** nội dung; ép giống = rủi ro > lợi. Thêm môn = **mở chiều RỘNG** (thêm một trung tâm), không nhồi sâu vào một schema chung.
- Cách chia bảng bên dưới tầng môn **không theo môn mà theo KHUÔN** — xem §2b (thay §4 + §6 của ADR cũ, "mỗi nhánh bảng riêng, không gộp").

**⭐ Luật nhãn môn (Thùy chốt): MỌI dữ liệu HỌC TẬP mang nhãn `mon`.** Không có "điểm / đo / Elo chung chung", chỉ có "của môn X".

| Tầng | Phạm vi | `mon` |
|---|---|---|
| **CONTENT (kho)** — cây dạng · câu · lý thuyết | Riêng từng môn/nhánh (bảng theo khuôn §2b, cột `kho`) | Khoá định danh trung tâm |
| **HỌC TẬP dùng chung thực thể** — buổi · điểm danh · chấm · ET · BTVN · đo/mastery · Elo · EXP · sát hạch/Level · tài liệu | Thực thể chung, **mỗi DÒNG có nhãn `mon`** | Bắt buộc |
| **PHI HỌC TẬP** — HS (cá nhân) · PH · ví xu (wallet tổng) · tài khoản | Chung | Không nhãn môn |

- **Nhãn 2 tầng (môn, nhánh):** Toán {Đại, Hình} · KHTN {Lý, Hóa, Sinh}… `nhanh` = tầng cao nhất trong cây của môn: nhánh → chủ đề → chuyên đề → dạng (chi tiết cây: spec bản đồ từng môn — `SPEC-INDEX.md` #2, #14–#16).
  *Lưu ý:* `Vật lý` / `Hóa học` (khối 10–12, Thùy 12/11) là **môn**, khác phân môn `Lý`/`Hóa` của KHTN — đối xứng xét ở cấp môn, không phải cấp nhánh.
- **Cầu nối:** dữ liệu học tập tham chiếu content bằng **(mã gốc `ma_dang`/`ma_cau` + `mon`)** — mã là con trỏ, `mon` nói tra ở trung tâm nào.
- **Symmetry test (tiêu chí đúng):** thao tác trên Toán phải chạy **y hệt** mọi môn. `if (mon === 'Toán')` trong code dùng chung = sai (cổng §8 đếm "so sánh môn/nhánh cứng").
- **Dispatch môn/nhánh → bảng = MỘT registry**, không rải rác: client `src/lib/mon.ts` (danh mục + nhóm môn theo tính năng), DB `_kho_co_mon` / `_mon_khoi_hop_le` / hàm nhận tham số `kho`.

**Nợ còn mở (đối chiếu DB 17/11):** các bảng vận hành lưu **mã trần không kèm môn** — `gami_session_problems` (`ma_dang`, `ma_cau`) · `canh_bao_yeu` (`ma_dang`) · `tai_lieu_cau` (`ma_cau`) — vẫn chưa có cột `mon`/`kho`.
Hiện tra được nhờ mã giữa các nhánh không trùng (§2b), nhưng phải đoán/union khi resolve. Bổ sung khi chạm tới bảng đó (không mở đợt riêng).

## 2b. Gộp theo KHUÔN (Thùy chốt 13/11 — sửa ADR môn)

**Quyết định:** tách theo KHUÔN cấu trúc, không theo môn. Cùng khuôn ⇒ một bảng chung + một bộ hàm, phân biệt bằng cột `kho`. Khác khuôn ⇒ bộ riêng.
Khuôn: **dạng–câu** (Đại · Hình giải tích · KHTN · Lý · Hoá · môn mới cùng cấu trúc) · **mô hình–bài–ý** (Hình học) · **ngôn ngữ** (Anh · Văn, thiết kế theo bản chất môn).

**Vì sao sửa:** 25 họ bảng lặp ở 4–5 nhánh (115 bảng), 17 họ giống hệt từng cột; 45 họ hàm chép 3–5 lần; các bản chép đã lệch nhau (thiếu index ở một nhánh, hàm quên một nhánh); đọc xuyên nhánh phải dựng view UNION 8 nhánh. Mã giữa các nhánh không trùng nhau (đo 13/11: 0 mã trùng) nên gộp không đổi mã gốc.

**⛔ CÁCH GỘP BẰNG PARTITION ĐÃ THẤT BẠI VÀ ĐÃ GỠ (13/11 tối).** Tôi gắn 115 bảng nhánh làm phần (partition) của 25 bảng chung `kho_<họ>` (mig 202611131904 … 202611132033). Trong DB mọi thứ khớp, nhưng **PostgREST không lộ bảng là partition ra API** ⇒ mọi chỗ app `.from('hgt_cau_hoi')`… báo "Could not find the table in the schema cache" (ET, kho, tài liệu). Lỗi kéo dài từ ~19:04 (họ đầu) tới 20:53; cứu bằng mig 202611132053 (tách hết phần). Tôi chỉ thử bằng SQL trong DB, không thử qua API — đó là lỗi kiểm.

**Còn lại sau khi gỡ (dùng được):** mọi bảng nhánh có cột `kho` (hằng + check) · các cột lệch giữa nhánh đã được làm khớp (thêm cột thiếu) · cột tự tăng IDENTITY đã đổi sang sequence · bảng tra `kho_cau_dang` + view `bdm_cau_dang` đọc bảng tra (đọc 3 họ qua view gộp `v_kho_cau_hoi` / `v_kho_bdm_gan_cau` / `v_kho_bdm_de_xuat`, trigger đặt trên từng bảng nhánh). 25 bảng `kho_<họ>` rỗng và 4 index kiểm trùng dựng sai đã dọn (mig 202611132100).

**HƯỚNG ĐÃ CHỌN (Thùy giao CTO chọn 13/11: "tối ưu sau này và ít rủi ro") — GỘP THẬT, CUỐN CHIẾU THEO HỌ, CLIENT ĐI TRƯỚC.**
Đích cuối vẫn là mỗi họ MỘT bảng thật có cột `kho` (không partition, không kế thừa — hai cách đó hoặc mất API, hoặc chỉ gộp nửa vời rồi phải làm lại). Rủi ro được giữ thấp bằng thứ tự làm, không bằng mẹo cấu trúc:
1. **Ngay bây giờ (đã có hiệu lực):** không sinh thêm bản chép — bảng mới của khuôn dạng–câu là một bảng có cột `kho`; hàm mới nhận `kho`/`mon`. Bảng nhánh cũ đã có sẵn cột `kho` và cột đã khớp nên sẵn sàng để gộp.
2. **Gom CODE trước, bảng sau:** các họ hàm chép theo nhánh (45 họ) gom về một hàm nhận `kho`, đọc qua registry — việc này không đổi cấu trúc bảng, so khớp được từng hàm, làm dần khi chạm tới.
3. **Gộp BẢNG từng họ, họ ít chỗ đọc trước** (đa số họ có ≤ 15 chỗ trong code; `cau_hoi` 141 chỗ và `ban_do` 123 chỗ làm sau cùng). Mỗi họ theo đúng trình tự: (a) tạo bảng thật `kho_<họ>` + chép dữ liệu + trigger đồng bộ HAI CHIỀU với bảng nhánh; (b) chuyển client và hàm của họ đó sang đọc/ghi bảng chung, deploy; (c) **thử qua API + Thùy mở đúng màn xác nhận**; (d) chạy song song vài ngày, đối chiếu = 0; (e) mới bỏ bảng nhánh (cần Thùy gật). Một họ xong hẳn mới sang họ kế.
4. Không có mốc thời gian cứng: đây là việc nền, xen với tính năng mới; tính năng mới nào chạm họ nào thì gộp họ đó trước.
*Vì sao không chọn kế thừa (inherit):* API vẫn thấy bảng nhánh, nhưng trigger/khoá không lan, nhánh vẫn lệch được, và cuối cùng vẫn phải gộp thật ⇒ thêm một lần chuyển đổi. *Vì sao không gộp một lần:* ~220 chỗ trong `src` + ~200 chỗ trong `scripts` của nhiều phiên đang chạy; sự cố tối 13/11 cho thấy đổi đồng loạt mà chưa qua API là hỏng diện rộng.

**Bẫy đã gặp (kiểm cho mọi lần đổi cấu trúc bảng):** (0) **bảng app đọc qua API: thử bằng REST, không chỉ bằng SQL**; (1) hàm đọc `alias.*` / `select *` vào khuôn trả cố định; (2) biến/tham số/cột trả trùng tên cột mới — plpgsql báo mơ hồ, sql đổi nghĩa im lặng; (3) cột IDENTITY; (4) áp dồn nhiều migration đúng khe cron; (5) công cụ dò bằng regex báo nhầm cả hai chiều — đọc thân hàm trước khi kết luận.

## 3. Tầng Đo — một sổ sự kiện duy nhất

Hiện trạng: 3 nguồn đo (`gami_grades`, `bai_lam_cau`, `bt_grades`) và 3 bộ đọc lịch sử song song. Đích:

- **Một cửa đọc lịch sử đo** `_do_su_kien` (HS · môn · mã câu · kết quả · kênh · thời điểm · mã nguồn) = hàm/view GỘP các bảng sự kiện sẵn có,
  với index đủ. **Không dựng bảng sự kiện mới** (quyết định BK: lịch sử = UNION các bảng sự kiện; thêm một bảng chép lại là hai nguồn chân lý).
  Mượn của xAPI đúng một thứ: *hình dạng thống nhất* của một lần đo (ai – làm gì – trên gì – kết quả – ngữ cảnh), để 3 bộ đọc hiện nay còn 1.
- **Bảng ánh xạ câu → dạng bài lưu sẵn** (thay view `bdm_cau_dang` 8 nhánh), cập nhật bằng trigger khi gán/đổi/duyệt. Sự kiện đo lưu **mã câu**
  (mã gốc bất biến); dạng tra qua bảng ánh xạ ⇒ đổi bản đồ không phải sửa lịch sử, mastery vẫn "suy động".
- **Cấm** hàm đọc tự quét `gami_grades`/`bai_lam_cau`/`bt_grades`. Mọi thứ suy từ lịch sử đo đi qua mô hình đọc (§4).
- Kỳ đã đóng (tháng, tuần, mùa) = **sổ chốt bất biến**, tính một lần lúc đóng, không tính lại.

## 4. Tầng Mô hình đọc — một khuôn "Sổ tính sẵn" (`tinh_san_*`)

Thay 6 kiểu hiện có bằng MỘT khuôn (chi tiết bảng ở audit §2.4):

- `tinh_san_dang_ky` — danh mục: mã sổ · bảng lưu · **đơn vị tính** (1 HS / HS×môn / lớp / nhân sự / khối) · hàm tính (nhận mảng khoá) · độ ưu tiên ·
  ngân sách ms · trần 1 khoá · phụ thuộc sổ nào · chính sách khi bẩn (`tinh_truc_tiep` cho đơn vị nhỏ, `doc_cu_kem_co` cho đơn vị lớn).
- `tinh_san_ban` — **một hàng đợi bẩn duy nhất** `(mã sổ, khoá)`. Trigger ở bảng nguồn chỉ làm một việc: chèn dòng bẩn. Không còn TTL làm cơ chế chính.
  **Sửa 14/11 (đo trên mastery):** sổ bẩn trên đường GHI NÓNG (HS nộp bài) phải là **nhật ký chỉ-chèn** `(sổ, khoá, at)` + mốc `moc` ở bảng lưu — như `mastery_ban_log`. Khoá duy nhất `(sổ, khoá)` + upsert làm giao dịch dài (nhập kho, gán dạng hàng loạt) giữ khoá dòng và CHẶN HS nộp bài. `tinh_san_ban` hiện có khoá chính `(so, khoa)` và chưa sổ nào dùng ⇒ phải đổi thành chỉ-chèn trước khi dùng cho đường ghi nóng. Mastery GIỮ sổ bẩn riêng (đã đúng khuôn này, có đối chiếu `fn_mastery_doi_chieu`).
- Bảng lưu nào cũng có: khoá · `tinh_at` · `moc` · phiên bản công thức. Ghi bằng upsert phần khác biệt, **cấm xoá hết chèn lại**.
- **Một bộ điều phối `_tinh_san_chay`**, một job cron: đi theo ưu tiên, cũ nhất trước, kiểm giờ **sau từng khoá**, mỗi khoá có trần riêng và bắt lỗi riêng
  (một khoá hỏng không huỷ cả lượt). Một kết nối thay cho ~9.
- **Đơn vị tính luôn là đơn vị nhỏ nhất** (1 HS, 1 nhân sự). Số cấp trên (lớp, khối, toàn trung tâm, bảng xếp hạng) = GOM từ đơn vị nhỏ, không tính lại từ gốc.
- Hàm đọc giữ chữ ký. Đơn vị lớn **không bao giờ tính trong lượt đọc của người dùng** — trả số cũ kèm "tính lúc HH:MM".
- Quan sát: `tinh_san_chay` (mỗi lượt: số khoá, còn lại, ms lớn nhất, lỗi) + màn admin (độ dài hàng đợi, tuổi khoá cũ nhất).
- Sổ chốt bất biến (chốt tuần, báo cáo kì, ảnh đầu tuần) KHÔNG thuộc khuôn này — đó là dữ liệu gốc.

## 5. Hợp đồng API (ranh giới màn hình ↔ DB)

- Client gọi **hàm**, không đọc bảng nghiệp vụ. Được đọc/ghi thẳng bảng chỉ với CRUD dòng đơn của chính màn đó (như CLAUDE.md §2.0).
- **Một màn = một RPC cho phần đang hiện** (`fn_<miền>_man_<tên>`), trả đúng hình màn cần. Badge, số đếm đi kèm trong RPC đó, không mỗi badge một RPC.
- Mỗi hàm đọc khai **lớp chi phí** trong chú thích đầu hàm và phải đúng:
  - `C1` hằng số / theo khoá · `C2` theo dữ liệu của MỘT người hoặc MỘT lớp · `C3` theo cả khối/cả hệ.
  - Hàm client gọi trực tiếp chỉ được `C1`/`C2`. `C3` ⇒ bắt buộc là sổ tính sẵn.
- **Ngân sách thời gian** (đo bằng tài khoản thật đông dữ liệu nhất): app HS ≤ 300 ms · màn nhân sự ≤ 1 s · thao tác ghi ≤ 500 ms. Vượt ⇒ không được lên màn.
- Tham số khoảng thời gian **bắt buộc có**; cấm mặc định = toàn bộ lịch sử.
- Trong hàm đọc: cấm temp table; cấm gọi hàm plpgsql trên từng dòng của tập lớn (đổi thành join theo tập hoặc cột chụp sẵn).
- Kiểu TypeScript của RPC sinh tự động từ DB (`supabase gen types`), không gõ tay.

## 6. Lớp dữ liệu client

- **Cache và gộp lượt gọi đặt BÊN TRONG seam `src/lib`** (seam đã có từ đầu: màn không gọi Supabase trực tiếp). Một tiện ích chung
  (cache theo khoá, gộp lượt gọi đang bay, giữ số cũ trong lúc làm mới nền) mà các hàm `src/lib` dùng; chữ ký hàm giữ nguyên nên màn không phải sửa.
  Luật `NHO` của CLAUDE.md §2 (màn hàng đợi nhớ filter + list + vị trí cuộn) **giữ nguyên** — đó là luật trải nghiệm, lớp cache này là luật tải.
  Có dùng thư viện (TanStack Query) hay tự viết: quyết ở đợt 4 theo công chuyển đổi, không bắt buộc ở spec.
- **Danh tính và dữ liệu tham chiếu** (`tôi là ai`, lớp, nhân sự, vị trí, team) tải MỘT lần mỗi phiên, giữ 5–10 phút, xoá khi có ghi.
  Hàm trong `src/lib` **không tự gọi `getMyProfile()`**.
- **Về lại màn ≠ tải lại màn.** Dữ liệu còn trong hạn thì dùng; chỉ làm mới khi có mutation liên quan hoặc quá hạn.
- **Polling**: chỉ qua một hook `usePoll` (dừng khi tab ẩn, chỉ chạy khi có việc đang chờ, lùi dần). Nhịp tối thiểu 5 phút cho số tính sẵn;
  nhịp ngắn hơn chỉ cho màn "đang trong ca/đang thi" và có điều kiện dừng. Đã nghe Realtime thì không poll cùng dữ liệu đó.
- **Realtime**: kênh luôn có bộ lọc theo khoá (lớp, phòng, phiên). Cấm kênh chung toàn hệ.
- **Ghi dồn** (lưu trạng thái game…): gom ≥ 20–30 s, đẩy ngay khi rời màn/tiêu xu.
- Danh sách: phân trang thật ở DB. Cấm `limit ≥ 1000` và `select('*')` trên bảng lớn theo số HS.

## 7. Quyền — từ chối mặc định

- **Danh tính chỉ qua `tai_khoan`.** Bỏ nhánh khớp email; nhân sự nghỉ = hết quyền.
- **Project ERP đóng tự đăng ký.** Tài khoản do máy chủ cấp (service role ở serverless), không `signUp` từ trình duyệt.
- **Mọi bảng bật RLS** kể cả bảng kỹ thuật. Không policy `USING (true)` cho ghi.
- **Hàm: thu quyền mặc định, cấp theo danh sách trắng.** `PUBLIC`/`anon` không có EXECUTE trừ danh sách cố ý (ghi trong 1 file, có lý do từng hàm).
  Hàm `_nội_bộ` không cấp cho `authenticated`.
- **Hàm security definer bắt buộc có cổng** ở dòng đầu (là ai, được gì) và không nhận "người thực hiện" từ tham số client.
- **View luôn `security_invoker = on`.**
- **Storage**: ghi/xoá kèm điều kiện vai trò và thư mục theo chủ.
- Endpoint gọi LLM: kiểm quyền trước khi gọi model + hạn mức theo người/ngày.
- **Không có người dùng ngoài trung tâm** ⇒ một project, đóng đăng ký hoàn toàn, mọi tài khoản do hệ thống cấp. Mối lo về quyền ở 10.000 HS là
  người TRONG: 10.000 tài khoản HS (đăng nhập được là gọi được mọi hàm cấp cho `authenticated`) và nhân sự vào–ra nhiều (GV là "người qua đường")
  ⇒ HS chỉ thấy dữ liệu của mình và lớp mình; quyền nhân sự bám ghế + phạm vi, thu ngay khi nghỉ.

### 7b. Hệ quả của đích "10.000 HS của trung tâm" (khác với một app đại chúng)

- **Nhân sự và lớp tăng theo HS** (hiện 51 nhân sự · 51 lớp cho 515 HS ⇒ cỡ 1.000 nhân sự · 1.000 lớp ở 10.000 HS; giả định nhiều cơ sở). Phía nhân sự nặng lên
  ngang phía HS: mọi hàm cho nhân sự nhận **phạm vi** (cơ sở · môn · khối · lớp của tôi) và chỉ tính trong phạm vi đó; số "toàn trung tâm" chỉ đọc sổ tính sẵn.
- **"Việc của tôi" là màn được mở nhiều nhất hệ** (mỗi nhân sự, nhiều lần mỗi ngày) ⇒ chi phí phải theo việc CỦA TÔI, không theo tổng số buổi của trung tâm.
- **Tải dồn theo giờ học**: 10.000 HS cùng vào lớp buổi tối, cả lớp nộp ET/BTVN cùng phút ⇒ đường ghi lúc chấm/nộp phải nhẹ (ghi dòng, đánh bẩn, xong);
  mọi tính toán nặng đẩy ra sau, ngoài lượt ghi.
- **Dữ liệu đo tăng cỡ 20 lần** (lần đo ∝ HS × buổi) ⇒ bảng sự kiện đo cần index theo (HS, thời gian) và kế hoạch chia theo năm học ngay từ đợt 2.
- **Bảng xếp hạng, Thế giới BK "toàn BK"** ở 10.000 HS phải có phạm vi mặc định (lớp → khối → cơ sở); "toàn BK" là sổ tính sẵn, không tính lúc mở.

## 8. Cổng tự động — luật không ai kiểm là luật chết

`npm run check:kien-truc` (chạy sau mỗi `npm run migrate` và trước commit đụng `src/lib`, `src/screens`). Mỗi mục có **số trần chỉ được giảm** (ratchet):
ngày bật cổng ghi lại số hiện tại, từ đó số mới > số cũ là ✗.

| Kiểm | Nguồn | Ngưỡng |
|---|---|---|
| Bảng public không bật RLS | catalog | 0 |
| Hàm anon/PUBLIC gọi được ngoài danh sách trắng | catalog | 0 |
| Hàm security definer không có cổng (regex + danh sách miễn có lý do) | catalog | chỉ giảm |
| View không `security_invoker` | catalog | 0 |
| Khoá ngoại không có index | catalog | chỉ giảm; bảng mới = 0 |
| Hàm dựng bảng tạm mà thân thiếu `analyze` (K25) | catalog | chỉ giảm (15/11: 15) |
| Policy gọi hàm kiểm quyền không nhận cột mà không bọc `(select …)` (K27) | catalog | chỉ giảm (15/11: 1) |
| Index tạo quá 7 ngày mà `idx_scan = 0` | pg_stat | cảnh báo |
| Hàm client gọi có trung bình > ngân sách (§5) | pg_stat_statements | cảnh báo → ✗ sau 2 tuần |
| Job tính sẵn: tuổi khoá cũ nhất, lượt lỗi 24 h | `tinh_san_chay` | cảnh báo |
| `.from(` trên bảng nghiệp vụ trong `src/` | grep | chỉ giảm |
| `setInterval` gọi DB ngoài `usePoll` | grep | 0 với code mới |
| `limit ≥ 1000`, `select('*')` trên bảng lớn | grep | chỉ giảm |
| So sánh môn/nhánh cứng (`=== 'dai'`…) ngoài registry | grep | chỉ giảm |

Thêm: **thử tải trước mỗi mốc** (k6: kịch bản mở app HS, làm bài, chơi game với N người ảo trên bản sao DB) — không qua thì chưa mở mốc.

## 9. Bộ luật (đưa vào CLAUDE.md sau khi Thùy chốt)

Mỗi luật: điều cấm/bắt buộc — *vì sao* — kiểm bằng gì.

- **K1. Miền sở hữu bảng.** Miền khác gọi hàm, không đụng bảng. — *Hết cảnh mỗi tính năng tự mở đường xuống DB.* — Review + tiền tố tên.
- **K2. Hàm client gọi chỉ được chi phí theo MỘT người / MỘT lớp.** Cả khối/cả hệ ⇒ sổ tính sẵn. — *Hết "tính cả hệ rồi lọc".* — Khai `C1/C2/C3` + đo pss.
- **K3. Không quét lịch sử đo trong hàm đọc.** Đi qua mô hình đọc. — *Chi phí tăng theo HS × thời gian.* — grep tên 3 bảng đo trong thân hàm `fn_*`.
- **K4. Một khuôn tính sẵn.** Bảng tính sẵn mới = một dòng `tinh_san_dang_ky`, không cron riêng, không TTL làm cơ chế chính. — *6 kiểu, 16 cron chồng nhau.* — catalog cron.
- **K5. Đơn vị tính nhỏ nhất; cấp trên là gom.** Cấm 1 khoá = mọi HS. — *bxh 280 s/khoá ở 10k.*
- **K6. Kỳ đã đóng thì chốt một lần.** — *Thành tựu, album, ĐHT tính lại cả mùa mỗi lượt.*
- **K7. Mọi khoá ngoại và mọi cột lọc/nối của hàm mới đều có index; tạo xong phải thấy `idx_scan > 0`.** — *4 index sai biểu thức chưa từng được dùng.* — cổng.
- **K8. Cấm hàm plpgsql trên từng dòng của tập lớn; cấm temp table trong hàm đọc.** — *`fn_han_viec`: 31 triệu lượt quét.*
- **K9. Tham số thời gian bắt buộc; phân trang ở DB.** — *Mặc định = toàn bộ lịch sử.*
- **K10. Đo trước khi lên màn** bằng tài khoản đông dữ liệu nhất; vượt ngân sách §5 thì không lên. — *(đã có ở §2.0, giờ có số).*
- **K11. Một màn = một RPC cho phần đang hiện.** — *Mở app HS 30 request.*
- **K12. Màn không gọi Supabase trực tiếp** — đi qua lớp dữ liệu client. — *82 cache tự viết, dữ liệu tham chiếu tải lặp.* — grep.
- **K13. Cấm polling ngoài `usePoll`; nhịp < 5 phút phải có điều kiện dừng.** — *333 lượt/s ở 10k chỉ để hỏi "có cập nhật không".* — grep.
- **K14. Quyền từ chối mặc định**: RLS mọi bảng; hàm cấp theo danh sách trắng; secdef có cổng; view `security_invoker`. — *8 bảng hở, 131 hàm lọt.* — cổng.
- **K15. Danh tính chỉ qua `tai_khoan`; không tin tham số "người thực hiện" từ client.**
- **K16. Mọi thao tác trên Toán chạy y hệt mọi môn** (§1.6). Bảng kho mỗi nhánh vẫn RIÊNG (không gộp). Hàm *vận hành/đo dùng chung* đi qua một registry;
  chỉ nhánh có cấu trúc nội dung khác hẳn (Hình) mới có hàm riêng. Cấm chép nguyên một họ hàm sang nhánh mới khi cấu trúc giống nhau. — *35 họ hàm bản đồ chép y nguyên × 3–5 nhánh.*
- **K17. Dữ liệu chỉ thêm (log, sự kiện) phải khai hạn giữ** hoặc kế hoạch chia theo tháng ngay lúc tạo bảng. — *Log 45 MB không hạn.*
- **K18. Chuyển đổi kiểu song song**: cũ–mới chạy cùng, so khớp từng dòng, rồi mới cắt; đổi schema theo nới–siết. — *(Khan; đã là nếp ở §2.0.)*
- **K19. Sửa xong phải có số trước–sau** (ms, block, số request) ghi vào DEVLOG.
- **K20. Quyết định kiến trúc mới = một ADR** (Notion), không quyết trong commit message.
- **K21. Bảng tính sẵn là bản chiếu, không phải nguồn chân lý.** Xoá đi phải dựng lại được từ dữ liệu gốc; luôn giữ đường tính trực tiếp để đối chiếu
  định kỳ, lệch thì tự bật cờ. Cấm ghi tay, cấm để nghiệp vụ phụ thuộc vào việc "dòng cache đã tồn tại". — *Giữ pure-derive và §1.5 khi thêm cache.*
- **K22. Cách ly tải của máy khỏi giờ học.** Việc hàng loạt (bot kho, phiên Claude ghi nhiều dòng, script, làm mới nặng) chạy theo hàng đợi có ngân sách,
  ngoài 17–22 h, và **không được đánh bẩn số của HS vì thay đổi phía kho** trừ khi kết quả của em thật sự đổi. — *Bot gán câu buổi tối làm bẩn mastery hàng loạt; cron lỗi kết nối đúng giờ HS học.*
- **K23. Luật nào cũng phải có máy kiểm hoặc số đo.** Luật chỉ dựa vào "phiên sau nhớ" coi như không có. — *System over Stars: nhiều phiên Claude song song, không nhớ nhau.*
- **K24. Bảng dòng RỘNG phải có đường đọc HẸP.** Bảng mang cột nội dung dài (đề, lời giải, jsonb chụp — dòng từ ~1 KB) mà hàm tra theo khoá chỉ để lấy vài cột ngắn
  ⇒ index `include` đúng các cột đó, và hàm chỉ chọn những cột index có. Bảng bị sửa nhiều ⇒ hạ `autovacuum_vacuum_scale_factor` cho bảng đó (Index Only Scan chỉ khỏi mở heap
  với trang đã đánh dấu trong visibility map). Trên DB sống: `create index concurrently` chạy NGOÀI `migrate.mjs`, rồi một migration `create index if not exists` để ghi sổ.
  Bảng mới có cột nội dung dài: khai đường đọc hẹp ngay lúc tạo bảng (phiếu câu 8). — *`bai_test_cau` ~1,5 KB/dòng: sinh bài tự luyện mở 3.449 trang heap; `dai_cau_hoi`
  ~1,2 KB/dòng: lấy câu khối 12 mở 17.410 trang → 3 sau khi có index. Ở 10× HS, `bai_test_cau` ~1,7 GB không nằm trong bộ nhớ được.* — `explain (analyze, buffers)` ra
  Index Only Scan với Heap Fetches ≈ 0; hiệu số `pg_statio_user_tables.heap_blks_read` trước–sau; đo cả ẤM lẫn NGUỘI (K19).
- **K25. Hàm còn dùng bảng tạm: `analyze` ngay sau khi tạo; bị tra lặp thì thêm index; và không được gọi lặp trong MỘT giao dịch.** K8 vẫn giữ: hàm đọc mới không dùng bảng tạm.
  Luật này cho hàm ghi / hàm tổng hợp theo kỳ và hàm cũ chưa viết lại. **Bảng tạm mới KHÔNG có thống kê ⇒ planner coi nó ~10 trang (bảng 2 cột ≈ 1.700 dòng) dù thật chỉ vài dòng
  ⇒ đem nối với bảng lớn là chọn quét cả bảng lớn** — `analyze <bảng tạm>` (dưới 1 ms) là bắt buộc trước câu nối đầu tiên. Bảng tạm bị truy vấn con quét nhiều lần ⇒ thêm `create index` trên cột tra.
  Mỗi lượt gọi hàm kiểu này giữ khoá tới hết giao dịch ⇒ vòng lặp gọi nhiều lần phải commit / rollback giữa các lượt. — *`fn_traogiai_thang`: 10 bảng tạm, mỗi (lớp × HS)
  chạy 11 truy vấn con quét cả bảng; thêm 5 index + analyze, công thức không đổi một chữ: 1,4–3,0 s → 0,5 s. Gọi 150+ lượt trong một giao dịch ⇒ cạn bảng khoá chung giờ có lớp (15/11).* —
  *`fn_recompute_exp_thang` (chạy mỗi lượt đóng ET / BTVN): bảng tạm 4–9 buổi không có thống kê ⇒ quét cả `gami_grades` 35 MB mỗi lượt; thêm MỘT câu `analyze`: 97 → 44 ms khi ấm,
  câu nối 70 → 1–3 ms, lượt nguội từng tới 1,7 s (mig 202611152202; so cũ–mới 66 ca, 6.126 dòng sổ, lệch 0).* —
  đếm hàm `public` có `create temp table` mà thân thiếu `analyze` (`pg_proc.prosrc`): **15/11 = 15 hàm** — số này chỉ được giảm; cổng `check:kien-truc` mục `db_ham_bang_tam_thieu_analyze` (trần 15), hàm mới ⇒ ✗.
  **Bài học về cách soát (15/11):** lượt soát đầu chỉ ĐỌC thân 16 hàm và kết luận "0 hàm cần sửa" — SAI một hàm: đọc code thấy bảng tạm nhỏ, không thấy được kế hoạch nối nó với bảng lớn.
  Muốn biết thì phải `explain (analyze, buffers)` câu nối có / không có `analyze`. 15 hàm còn lại đã đọc lại theo tiêu chí này: bảng tạm của chúng không nối với bảng lớn (chi tiết DEVLOG 15/11) — chưa đo từng hàm.
- **K26. Chạy thử trên DB sống phải tính ngân sách KHOÁ, GIÂY và GIỜ — rollback không có nghĩa là vô hại.**
  (a) DDL trên bảng app đang đọc (`alter table`, `create index` không concurrently, `drop`) KHÔNG nằm trong giao dịch thử dài: migration riêng, giao dịch ngắn. Lượt thử dài chỉ chứa
  `create or replace function` + DML rồi rollback. (b) So cũ–mới: mỗi ca một giao dịch ngắn (gọi cũ → áp → gọi mới → rollback), mức `repeatable read` để dữ liệu không đổi giữa hai lượt gọi.
  (c) Lượt thử lớn (hàng trăm ca, nhiều vòng) chạy ngoài giờ có người dùng và ngoài 17–22 h (K22). (d) Trước khi bấm chạy, viết ra: lượt này giữ khoá gì, trong bao lâu, bao nhiêu khoá,
  ngốn bao nhiêu giây CPU. — *14/11: `alter table mastery_luu_san add column` gộp chung với 402 lượt so cũ–mới ⇒ bảng khoá ~7 phút, mọi lượt đọc treo tới trần 8 s.
  15/11: 150+ lượt gọi hàm có bảng tạm trong một giao dịch chạm trần bảng khoá (`max_locks_per_transaction` 64 × 60 kết nối). 402 HS × 3 vòng ngốn 62 % một nhân trong 30 phút.* —
  trong lúc thử, `pg_stat_activity` + `pg_locks`: không giao dịch nào của mình sống quá 60 s mà giữ `AccessExclusiveLock`, không phiên nào đang `wait_event_type = 'Lock'`;
  ghi số đó vào DEVLOG cùng số trước–sau. Chưa có máy kiểm tự động — đây là luật đang nợ K23.

- **K27. Luật phân quyền không được gọi hàm cho từng dòng.** Trong policy, mọi hàm kiểm quyền KHÔNG nhận cột của dòng (`la_thanh_vien()`, `my_hoc_sinh_id()`, `current_nhan_su_id()`, `co_quyen_ghi('x')`…)
  phải viết `(select fn())` để Postgres tính MỘT lần mỗi câu lệnh. Bảng mới tạo ở migration nào thì policy viết đúng dạng này ngay ở migration đó. — *`gami_grades` / `bai_test_cau` đọc thẳng vượt trần 8 s (02/11);
  `thong_bao_hs` 175 ms mỗi lượt; sau đợt sửa 373 bảng ngày 02/11 vẫn sót 31 policy ở bảng tạo mới (sửa 15/11).* — cổng `check:kien-truc` mục `db_policy_goi_ham_tran` (trần 1, chỉ được giảm).
- **K28. Thêm trigger hoặc cơ chế đánh dấu "bẩn" lên bảng có người ghi thì phải đo lệnh GHI trước–sau** (`explain analyze` 1 dòng và 50 dòng), không chỉ đo đường đọc. Đánh dấu bẩn = nhật ký chỉ-chèn + mốc, không upsert trên khoá duy nhất. —
  *Trigger bảng tra câu → dạng làm mỗi dòng gán dạng chậm thêm 128 ms, lô nhập kho 65 s, hôm sau mới ai thấy (13/11).* — số trước–sau của lệnh ghi ghi vào DEVLOG (K19).
- **K29. Rà kiến trúc mỗi tháng một lần theo §13; thiết kế mới phải đọc §12 trước.** Mỗi sự cố trong tháng thành một dòng ở §12 và, nếu được, một mục cổng. — *Thùy 15/11, sau đợt sửa 13–15/11: các lỗi cùng một kiểu lặp lại ở nhiều màn vì không ai đọc lại bài học cũ trước khi thiết kế.* — file `reports/ra-kien-truc-YYYY-MM.md` mỗi tháng; `npm run ra:kien-truc`.

### Phiếu 10 câu cho MỌI tính năng mới (dán vào đầu spec tính năng)
1. Thuộc miền nào, sở hữu bảng nào? 2. Mã gốc là cột nào, ai cấp? 3. Có nhãn `mon` chưa? 4. Ai được đọc/ghi — policy và cổng hàm là gì?
5. Màn gọi những RPC nào lúc mở (mục tiêu: 1)? 6. Mỗi hàm đọc thuộc lớp chi phí nào, đo được bao nhiêu ms? 7. Có số nào cần tính sẵn — đơn vị tính, cái gì đánh bẩn?
8. Index cho từng cột lọc/nối — bảng dòng rộng đã có đường đọc hẹp chưa (K24)? 9. Có polling/realtime không — điều kiện dừng? 10. Dữ liệu lớn theo gì, hạn giữ bao lâu?

## 10. Lộ trình chuyển đổi (strangler — không viết lại, không dừng tính năng)

Mỗi đợt: nêu phạm vi → Thùy gật → làm → số trước–sau → DEVLOG. Việc đụng DB chạy ngoài 17–22 h.

| Đợt | Việc | Xong khi |
|---|---|---|
| **0. Bịt lỗ đang hở** | RLS 8 bảng · thu quyền anon/PUBLIC + danh sách trắng · `security_invoker` cho view · cổng cho ~25 hàm · 5 policy ghi mở · storage · bỏ nhánh email, lọc đang làm · chuyển cấp tài khoản sang máy chủ rồi đóng đăng ký | Cổng §8 (4 dòng quyền) = 0; đăng nhập thật 8 app + app PH + game khách vẫn chạy |
| **1. Dựng hàng rào** ✅ 13/11 | `npm run check:kien-truc` (`scripts/check-kien-truc.mjs`) + số trần `scripts/kien-truc/tran.json` + danh sách cho phép `cho-phep.json` · luật vào CLAUDE.md · phiếu 10 câu (§9) | Nợ mới không vào được |
| **2. Nền dữ liệu** | Bộ index (audit §2.2) + tạo lại 4 index sai · bảng ánh xạ câu→dạng thay view 8 nhánh · một cửa đọc lịch sử đo · "Việc của tôi": lọc người trước, có cửa sổ ngày; hạn việc là **cache suy ra** theo (buổi, khâu) — việc vẫn pure-derive, không có dòng việc | Hết seq scan lớn; `fn_viec_buoi_thuong`, họ bốc câu, `_do_o_bdm` trong ngân sách; so khớp cũ–mới từng dòng |
| **3. Khuôn tính sẵn** | `tinh_san_*` + bộ điều phối · chuyển theo thứ tự: tin Thế giới → bxh → mục tiêu tuần/dạng yếu/dạng đã học → mastery (+Hình) → phòng/dashboard → cây bản đồ | 1 job cron; không lượt nào > 30 s; không lỗi kết nối cron |
| **4. Lớp dữ liệu client** | Cache + gộp lượt gọi trong seam `src/lib` (danh tính, tham chiếu trước) · `usePoll` · gộp Home HS thành 1–2 RPC · Home nhân sự · nông trại ghi thưa | Mở app HS ≤ 4 request; về màn chính ≤ 1; 0 polling ngoài hook |
| **5. Trả nợ hàm C3** | `fn_traogiai_thang`, `fn_bc_ky_*` (chốt theo lô), `fn_hs_album`, `fn_xephang_chung`/`fn_tich_luy`, thành tựu, Thế giới (bỏ `_hs_hien` từng dòng) | Không hàm client gọi nào > ngân sách |
| **6. Sức chứa** | Thử tải ở 1.000 / 2.000 · chọn gói máy chủ theo số đo · hạn giữ log · chia bảng đo theo năm học | Qua thử tải mốc kế tiếp với dư 2 lần |

**Thứ tự ưu tiên bên trong mỗi đợt theo moat**: đường đo → mastery → "Việc của tôi" và các màn của người chăm (TA/GV/OPS) trước; game, Thế giới BK, bảng xếp hạng sau.

Thứ tự là theo phụ thuộc: 0 độc lập và gấp; 1 trước để chặn nợ mới; 2 là nền của 3 và 5; 4 chạy song song với 2–3 (khác file).
Dọn nhân bản hàm theo nhánh môn (35 họ × 3) và 137 hàm không ai gọi: làm cuốn chiếu khi chạm tới, không mở đợt riêng.

**Máy chủ theo mốc** — chưa đủ số để chốt; thử tải ở đợt 6 quyết. Tạm tính: sau đợt 2–4, mốc 1.000 HS nhiều khả năng ở gói Small–Medium (15–60 USD/tháng),
2.000 ở Medium–Large (60–110), 10.000 ở Large–XL (110–210) trên cùng một project. Đây là ước lượng, không phải cam kết.

## 11. Chờ Thùy quyết

1. **Chốt bộ luật K1–K23** (K24–K26 thêm 15/11, đã chốt) ⇒ tôi đưa vào CLAUDE.md, có hiệu lực với mọi tính năng mới từ ngày chốt.
2. **Thứ tự**: đợt 0 trước tất cả (đề xuất), hay Thùy muốn ưu tiên khác.
3. Cần Thùy xem giúp trên dashboard Supabase (tôi không đọc được): Authentication → "Allow new users to sign up" và "Confirm email"; API → "Max rows".

## 12. NHỮNG THIẾT KẾ SAI ĐÃ TRẢ GIÁ — đọc TRƯỚC khi thiết kế bất kỳ bảng / hàm / màn nào (Thùy 15/11)

> Thùy 15/11: *"các thiết kế ngu ngốc lần trước phải viết thành rule và mọi design sau này phải đọc rule trước để không bị tình trạng viết hàm quét cả DB để hiển thị vài con số như trước nữa."*
> Mỗi dòng: **mẫu sai** → *đã xảy ra thật (số đo)* → **làm đúng** (luật). Thiết kế mới trùng một mẫu dưới đây ⇒ dừng, làm theo cột "làm đúng". Danh mục này CHỈ THÊM: mỗi sự cố mới sau buổi rà tháng (§13) thành một dòng.

**A. Đọc — "quét cả DB để hiện vài con số"**
1. **Hàm của một màn tính lại số của CẢ HỆ rồi lọc ra phần của người đang xem.** — *Thẻ Thế giới ở màn chính HS 4,0 s × 5.943 lượt (11/11, cả hệ nghẽn) · phòng Giám đốc 29,7 s · dashboard TA / GV / OPS tính việc cả tháng của mọi nhân sự mỗi lượt mở · bảng xếp hạng 21,5 s.* — **Hàm màn gọi chỉ tốn theo MỘT người / MỘT lớp; số của cả khối / cả hệ là sổ tính sẵn, màn chỉ đọc (K2, K4, K5).**
2. **Quét lại toàn bộ lịch sử làm bài mỗi lượt đọc** (mastery, dạng đã học, dạng yếu, nhóm yếu). — *Chi phí tăng theo số HS × thời gian; lượt tính lại mastery cả 376 em 54 s.* — **Lịch sử đo chỉ đi qua mô hình đọc đã lưu sẵn (K3).**
3. **Kỳ đã đóng vẫn tính lại mỗi lượt mở.** — *Album huy hiệu tính lại 5 tháng của mùa mỗi lượt: 1,9–3,7 s.* — **Kỳ đã đóng thì chốt một lần rồi đọc sổ (K6).**
4. **Một màn mở ra bắn hàng chục lượt gọi.** — *Màn chính app HS 13–30 lượt gọi.* — **Một màn = một lượt gọi cho phần đang hiện; phần chưa mở thì chưa gọi (K11).**
5. **Hỏi đi hỏi lại theo chu kỳ ngắn ở mọi tab.** — *Polling 30–60 s; ở 10.000 HS là 333 lượt/giây chỉ để hỏi "có gì mới không".* — **Chỉ một cửa polling (`src/lib/poll.ts`), tab ẩn thì dừng, nhịp dưới 5 phút phải có điều kiện dừng (K13).**
6. **Luật phân quyền gọi hàm cho TỪNG DÒNG.** — *`gami_grades`, `bai_test_cau` đọc thẳng vượt trần 8 s (02/11); `thong_bao_hs` 182 dòng mà 175 ms mỗi lượt; sau đợt sửa 02/11 vẫn sót thêm 31 policy ở bảng tạo mới (15/11).* — **Hàm kiểm quyền không nhận cột của dòng phải viết `(select fn())` (K27 — cổng đếm).**
7. **Bảng dòng rộng bị tra để lấy vài cột ngắn.** — *Lấy câu khối 12 mở 17.410 trang; sinh bài tự luyện mở 3.449 trang; lượt nguội gấp nhiều lần lượt ấm.* — **Index chứa sẵn các cột cần (K24).**
8. **Bảng tạm trong hàm không có thống kê / không index.** — *Đóng ET quét cả `gami_grades` 35 MB mỗi lượt (97 → 44 ms sau một câu `analyze`); trao giải tháng 1,4–3 s → 0,5 s.* — **`analyze` ngay sau khi tạo; tra lặp thì thêm index (K25, K8).**
9. **Hàm con nặng bị gọi lặp mà không biết.** — *`fn_de_thi_ds` gọi hàm con 3 lần mỗi đề (mẫu `cross join lateral (select f(x)) t` dùng `t.v` nhiều chỗ).* — **Thêm `offset 0`; hàm plpgsql không chạy trên từng dòng của tập lớn (K8).**

**B. Ghi và việc nền**
10. **Đánh dấu "bẩn" bằng upsert trên khoá duy nhất / thêm trigger mà không đo đường ghi.** — *Trigger bảng tra câu → dạng làm mỗi dòng gán dạng chậm thêm 128 ms, lô nhập kho 65 s (13/11).* — **Đánh dấu bẩn = nhật ký chỉ-chèn + mốc; thêm trigger thì đo lệnh GHI trước–sau (K28).**
11. **Bảng tính sẵn làm mới bằng xoá hết rồi chèn lại.** — *`the_gioi_tin_luu` 516 dòng mà 370 nghìn lượt chèn + xoá.* — **Ghi phần khác biệt (K21).**
12. **Mỗi bảng tính sẵn một cron riêng.** — *6 kiểu, 16 job chồng nhau, lỗi kết nối đúng giờ học.* — **Một khuôn tính sẵn, một bộ điều phối có ngân sách giây (K4).**
13. **Lô của máy chạy chen giờ học / ăn hết kết nối.** — *Đỉnh 58 / 60 kết nối tối 11/11; 464 file đẩy lên kho lúc 21:00 ngày 15/11; bot gán câu làm bẩn mastery hàng loạt.* — **Việc hàng loạt chạy ngoài 17–22 h, có ngân sách (K22).**

**C. Cấu trúc, quyền, cách làm việc**
14. **Gộp bảng app đang đọc thành partition.** — *PostgREST không lộ bảng ⇒ ET, kho, tài liệu hỏng ~1,5 giờ (13/11).* — **Cấm; đổi cấu trúc bảng app đọc trực tiếp phải thử qua API trước (CLAUDE.md §1.6).**
15. **Quyền mở mặc định.** — *8 bảng không RLS, 131 hàm người chưa đăng nhập gọi được; TA tự bật quyền admin qua API được.* — **Từ chối mặc định, cấp tường minh (K14, K15).**
16. **Client tự tính / tự đọc thẳng bảng.** — *177 chỗ tính ở client; 1.179 chỗ `.from(` thẳng bảng.* — **Tính ở DB, màn gọi hàm (CLAUDE.md §2.0, K12).**
17. **Chạy thử trên DB sống mà không tính khoá.** — *Khoá `mastery_luu_san` ~7 phút; cạn bảng khoá chung giờ có lớp (14–15/11).* — **K26.**
18. **Kết luận bằng đọc code hoặc bằng số cộng dồn thay cho phép đo.** — *"0 / 16 hàm cần sửa" sai một hàm; "59 / 60 kết nối" đếm thừa rồi lại nói "không sát trần" khi đỉnh thật là 58; giả thuyết Realtime sai.* — **Mọi kết luận hiệu suất phải kèm số đo trước–sau: hiệu số hai lần chụp, ấm lẫn nguội, `explain (analyze, buffers)` (K19, K23).**
19. **Quyền môn chỉ sống ở client, mỗi màn tự dựng danh sách môn và gõ cứng môn đầu là `'Toán'`.** — *Thùy 16/11: nhân sự KHTN mở Dashboard học tập thấy Toán khối 6, chọn được mọi môn. Rà ra cùng mẫu ở 12 màn nhân sự (Kết quả học tập 6 tab, Chấm MT, Report phụ huynh, Đánh giá cuối cấp, bảng điểm…): danh sách môn = hằng `MON_CO_KHO` / mọi lớp, `useState('Toán')`, môn nhớ ở biến module không gắn người đăng nhập. Ở DB: RLS chỉ hỏi "có phải nhân sự"; trong 159 hàm nhận `p_mon` mà người đăng nhập gọi được chỉ 12 hàm kiểm phạm vi môn; 16 hàm tự điền `'Toán'` khi thiếu môn.* — **Quyền môn có MỘT nguồn ở DB: `fn_mon_cua_toi()` (thấy mọi môn: admin · trưởng/phó QLCL · team ops/media/marketing; còn lại: `nhan_su_mon` ∪ phạm vi quản lý). Hàm đọc dữ liệu học tập theo môn cho nhân sự gắn cổng `_mon_duoc_xem(p_mon)`; màn nhân sự có bộ chọn môn dùng `useMonChon` / `useMonScope` (đọc từ nguồn đó), không tự dựng danh sách môn, không gõ tên môn làm mặc định; thiếu môn là lỗi chứ không tự thành Toán (cổng `code_mon_mac_dinh`, `db_ham_mon_mac_dinh`).**

## 13. RÀ KIẾN TRÚC ĐỊNH KỲ — mỗi tháng một lần (Thùy 15/11)

> Mục đích: bắt thiết kế sai MỚI trước khi nó thành sự cố, và giữ cho §12 + bộ luật luôn là thứ đang được dùng. Lần đầu: **tuần đầu tháng 12/2026**; sau đó tuần đầu mỗi tháng. Người làm: Claude (CTO), Thùy đọc báo cáo và quyết phần cần quyết.
> Kết quả mỗi lần: một file `reports/ra-kien-truc-YYYY-MM.md` (số đo + phát hiện + việc phải làm) · HANDOFF mục kiến trúc cập nhật "SỐ ĐO HIỆN TẠI" · §12 thêm dòng mới nếu có sự cố.

**Các bước (khoảng 1–2 giờ; bước 1–2 chạy được bằng một lệnh):**
1. **`npm run ra:kien-truc`** (`scripts/ra-kien-truc.mjs`, chỉ đọc) — in sẵn: cài đặt máy · kết nối đang mở (`_audit_ket_noi`) · việc nền 30 ngày (lỗi, lượt bị cắt, ms lớn nhất theo sổ) · hàm người dùng gọi tốn nhiều nhất và hàm trung bình ≥ 0,5 s (số cộng dồn — chỉ để chọn chỗ đo tiếp) · dung lượng DB + 12 bảng lớn nhất · file đẩy lên kho trong khung 17–22 h · số trần của cổng.
2. **`npm run check:kien-truc`** — mục CỨNG phải = 0; mục TRẦN nào đã giảm thì `--ha-tran`. Mục nào tăng trong tháng ⇒ tìm commit gây ra, sửa hoặc ghi lý do.
3. **Đo giờ đông (bắt buộc, không thay bằng số cộng dồn):** *từ 19/12 sổ đo tải ghi sẵn mỗi 10 phút — `npm run do:tai -- --gio 720 --ghi` cho đỉnh từng tối, từng mảng, từng hàm (§15); cách chụp tay bên dưới chỉ dùng khi máy đo ngừng.* một tối có lớp, chụp `_audit_pss()` hai lần cách nhau 10 phút, lấy hiệu số của vai `authenticated`: xếp theo tổng thời gian VÀ theo trang đọc đĩa. Hàm màn gọi vượt ngân sách §5 ⇒ vào danh sách việc.
4. **Kết nối:** đỉnh trong tháng trên dashboard Supabase (Observability → Database → Database Connections) so với trần của gói; `_audit_ket_noi()` lúc đông xem ai giữ.
5. **Thứ MỚI trong tháng:** `git log --since` trên `supabase/migrations/` và `src/screens/` — mỗi bảng / hàm / màn mới: có phiếu 10 câu không, có rơi vào mẫu nào của §12 không. Đây là bước bắt "hàm quét cả DB" mới sinh.
6. **Sự cố trong tháng:** đọc DEVLOG tìm timeout, nghẽn, lỗi kết nối, số sai. Mỗi sự cố ⇒ một dòng mới ở §12 + (nếu được) một mục cổng để máy bắt lần sau (K23).
7. **Viết báo cáo + cập nhật HANDOFF**, nêu rõ việc nào làm ngay, việc nào chờ Thùy quyết, và ngày rà kế tiếp.

## 14. Nợ "client tính toán" — chiến dịch 177 chỗ (gộp từ `AUDIT-client-tinh-toan.md`, audit 29–30/08/2026)

Luật gốc: CLAUDE.md §2.0 (mọi query tổng hợp + phép tính nghiệp vụ ở Postgres, client chỉ gọi hàm sẵn). Audit quét `src/lib` + `src/screens` ngày 29–30/08:
**177 vị trí** (82 nặng · 68 vừa · 27 nhẹ); số *gốc bệnh* ít hơn nhiều vì màn gọi hàm lib vi phạm thì bị đếm cả hai. Danh sách từng file:line nằm ở DEVLOG phiên 29–30/08.

**4 nhóm bệnh, theo độ nguy hiểm** (dùng làm thước khi gặp code mới — trùng nhóm nào thì sửa theo cách của nhóm đó):
1. **Tính ở client rồi GHI NGƯỢC DB** — hư dữ liệu vĩnh viễn (tiền, điểm, Elo/EXP, hiệu suất). Sửa = RPC transactional / trigger / generated column, tính + ghi trong CÙNG transaction.
2. **Công thức tiền nhiều bản song song** (`hocphi.ts` từng có 3 bản; bug tiền thật vì `limit` cắt cụt). Sửa = một `fn_hocphi_*` nguồn duy nhất.
3. **Engine đo (mastery / đánh giá / xếp hạng) chạy trong browser.** Sửa = hàm DB; nay theo `spec-mastery.md` + cache (§4, K3).
4. **Quét bảng lớn về client thay một câu aggregate** (100k–500k dòng cho một phép đếm). Sửa = RPC đếm/aggregate.

**Đã xong (mỗi bước có so khớp cũ–mới trên dữ liệu thật, chi tiết ở DEVLOG 30/08):**
- *Nhóm 1:* chấm câu test (`fn_ca_test_kq_diem`) · trạng thái hoá đơn (`fn_hoa_don_cap_nhat_trang_thai`) · điểm MT (`fn_diem_thi_tinh`) · hiệu suất nghiệm thu (`fn_vh_hieu_suat` + trigger) ·
  bảng gậy + chốt tháng (`fn_gay_bang`, `fn_gay_chot_thang`) · Elo/EXP (`fn_dong_phase`, `fn_mo_lai_phase`, `fn_recompute_exp_thang`, `fn_dong_btvn`) · chấp nhận đáp án + sửa key chấm lại (`fn_chap_nhan_dap_an`, `fn_sua_key_va_cham_lai`).
- *Nhóm 2:* học phí — `hoc_phi_theo_mon_ky` · công nợ/tín dụng `fn_hocphi_no_theo_ph` / `_so_du_no` / `_tin_dung_con_lai` · `fn_hocphi_phieu_ao` · `fn_hocphi_chot_ky` · hệ số `fn_hocphi_he_so_*` · `fn_hocphi_chi_tiet_ky` / `_tong_hop_ky`. `hocphi.ts` còn là seam mỏng gọi rpc.
- *Nhóm 3:* mastery xuống DB (đã thay tiếp bằng engine theo lần + `mastery_luu_san`, `spec-mastery.md`) · `fn_matrix_lop` · `fn_completion_theo_lop` · `fn_rank_diem_mt`. `nguongTuCohort` (percentile JS) đã hết khỏi `src`.

**Còn lại (đối chiếu code 17/11):**
- `getTongQuanHS` (`src/lib/mastery.ts`) — tổng quan HS đa chỉ số, `report.ts` ăn theo.
- `getStatSheetLop` + `listCandidatesLop` (`src/lib/danhgia.ts`) — rule engine đánh giá lớp, ổ NẶNG cuối của nhóm 3; `botro_tuan.ts` ăn theo.
- `quetGayTuDong` (đồng hồ client quyết phút trễ) — đi cùng engine việc.
- Nhóm 4 + mục vừa/nhẹ: không theo danh sách 30/08 nữa — **đo bằng cổng §8** (số trần `.from(` thẳng bảng · `limit` lớn · `select('*')` · so môn cứng; chỉ được giảm). Sửa theo cơ hội khi đụng file, không mở đợt riêng.

**Mẫu tham chiếu đúng:** `xep_hang_tu_luyen` (rank ở RPC) · `count_cau_by_dang` · các `fn_hocphi_*` ở trên.
**Bài học từ so khớp:** parity harness bắt cả bug của bản JS cũ (`\b` ASCII cắt chữ có dấu; `Math.round` JS ≠ `round` SQL với số âm; xếp hạng hoà phụ thuộc thứ tự fetch) — so khớp không chỉ để chứng minh bản mới đúng, mà để tìm lỗi bản cũ.

## 15. ĐO TẢI LIÊN TỤC + KẾ HOẠCH KHI QUÁ TẢI (Thùy 19/12: *"setup sẵn luồng đo và tracking và plan khi có dấu hiệu quá tải — mấy lần bị ngu request ở Supabase và Vercel rồi"*)

> Trước 19/12 hệ chỉ có số CỘNG DỒN (`_audit_pss()`) và buổi rà mỗi tháng: sự cố xảy ra rồi mới biết, và không trả lời được "tối qua ai ngốn DB". Mục này là máy ghi lại tải **mỗi 10 phút**, tách theo **mảng**, có **ngưỡng** và **việc phải làm khi chạm ngưỡng**. Nó cũng là thứ quyết định **khi nào tách DB cho game** (§15.4) — không tách theo cảm giác.

### 15.1 Máy đo — cái gì đang chạy

- **Job cron `tai-chup-mau`** (phút :04, :14, :24…) gọi `public._tai_chup()`: lấy hiệu số `pg_stat_statements` so với lượt trước + đếm kết nối, ghi vào sổ. Mỗi lượt 0,1–0,3 giây (đo 19/12). Mig `202612190022` + `202612190032`; job bật bằng file `202612190023_…_cron_sql_editor.sql`.
- **Có cron RIÊNG, không đăng ký vào `_tinh_san_chay` (ngoại lệ có chủ đích của K4):** máy đo không được phụ thuộc vào thứ nó đo — bộ điều phối tính sẵn là việc nặng nhất DB.
- **Sổ** (tên bắt đầu `tai_` = *tải*, không phải tài liệu / tài khoản; `anon` + `authenticated` không có quyền gì):

| Bảng | Giữ gì | Hạn giữ |
|---|---|---|
| `tai_mau` | mỗi 10 phút × mảng × vai DB: lượt gọi, giây DB, trang đọc đĩa | 90 ngày |
| `tai_mau_ham` | mỗi 10 phút: hàm / bảng NÓNG (≥ 0,5 giây DB hoặc ≥ 100 lượt trong mẫu) | 35 ngày |
| `tai_mau_may` | mỗi 10 phút: kết nối (đang mở / đang chạy / treo giữa giao dịch / trần), giao dịch dài nhất, cỡ DB, khoá chéo, giao dịch huỷ | 90 ngày |
| `tai_ngay` | mỗi ngày × mảng: tổng, phần giờ cao điểm 17–22 h, mẫu 10 phút nặng nhất | giữ mãi |
| `tai_nguong` | bảng ngưỡng (§15.2) — sửa ngưỡng = sửa một dòng, bằng migration | — |
| `tai_canh_bao` | mỗi lần một chỉ số chạm ngưỡng (cùng mã + cùng mức: 60 phút ghi một lần) | 365 ngày |
| `tai_canh_bao_gui` | cảnh báo nào ĐÃ gửi Telegram tới ai (chưa gửi = không có dòng) | theo `tai_canh_bao` |
| `tai_mang_luat` | luật xếp mảng theo tên hàm / bảng | — |
| `tai_pss_moc` | số cộng dồn của lượt chụp trước (chỉ để lấy hiệu số) | ghi đè |

- **Mảng** — vai DB quyết định trước, rồi mới tới tên đối tượng (`_tai_mang`): `viec_nen` (job cron, vai `postgres`) · `app_ph` (app phụ huynh đọc qua FDW) · `claude` (phiên Claude, migrate) · `he_thong` (Supabase) · còn lại là người dùng app, xếp theo bảng `tai_mang_luat`: **`game`** (`fn_nt_*` nông trại, `fn_may_man*`, mọi thứ `game_*` / `fn_game_*`) · **`the_gioi`** · **`app_hs`** (`fn_hs_*`, tự luyện, thành tựu, Đấu Từ…) · **`erp_khac`** (mọi thứ chưa có luật). Thêm mảng / chuyển một nhóm hàm sang mảng khác = thêm một dòng `tai_mang_luat`.
- **Đọc sổ: `npm run do:tai`** (`-- --gio 168` cho 7 ngày, `-- --ghi` để lưu `reports/do-tai/`). In: máy đo còn chạy không · từng chỉ số so ngưỡng · tải theo mảng · 15 hàm tốn nhất · cảnh báo đã ghi · số lượt build Vercel mỗi ngày. Thoát mã 1 khi có báo động hoặc máy đo ngừng.
- **Ai nhìn thấy cảnh báo (K23):** `npm run check:kien-truc` có hai mục chỉ-cảnh-báo — "máy đo tải ngừng chạy" và "chỉ số tải chạm ngưỡng trong 7 ngày" — nên phiên Claude nào chạy cổng sau migrate cũng thấy.
- **Báo tới người qua Telegram (Thùy 19/12, mig `202612190038`):** cuối mỗi lượt chụp, nếu có cảnh báo đủ mức chưa gửi thì DB gọi (pg_net) đường nhận `api/push-cap-nhat` của project app TA với `viec = 'tai-bao-dong'`; đường đó hỏi DB tin nào chưa gửi (`fn_tai_tin_cho_gui`), gửi MỘT tin gom cho mỗi người, rồi báo DB ghi đã gửi (`fn_tai_tin_da_gui`). **Mức được báo:** mọi BÁO ĐỘNG; riêng `game_ti_trong` báo từ mức cảnh báo (cột `tai_nguong.bao_tin_tu`). **Người nhận:** nhân sự là quản trị hệ thống, đang làm, đã nối Telegram với bot (`tg_lien_ket`) — hiện là một người; thêm người nhận = người đó là quản trị và bấm nối bot, không sửa code. Cùng một chỉ số cùng mức tối đa một tin mỗi giờ; gửi hỏng thì 10 phút sau thử lại, quá 2 giờ thì thôi. Thử đường: `select public._tai_bao_tin(true)` gửi một tin thử. **Không báo được ca "máy đo ngừng"** (job chết thì không còn ai gọi) — ca đó chỉ cổng kiểm bắt.

### 15.2 Chỉ số và ngưỡng (nguồn: bảng `tai_nguong`; số dưới là mức đặt 19/12)

| Mã | Đo cái gì | Cảnh báo | Báo động | Vì sao mức này |
|---|---|---|---|---|
| `ket_noi_pt` | kết nối đang mở / trần (trần hiện 90) | 60 % | 80 % | tối 11/11 chạm 58 / 60, cron lỗi kết nối đúng giờ học |
| `tai_tong` | giây DB mỗi giây thật của cả DB (≈ số phiên đang bận cùng lúc) | 1,0 | 1,6 | TẠM, coi máy 2 nhân. Số này gồm cả lúc chờ đĩa / chờ khoá nên là "số phiên bận", không phải % CPU |
| `tai_nguoi_dung` | như trên, chỉ phần do người dùng các app | 0,5 | 1,0 | phần còn lại của máy phải để cho việc nền |
| `ham_nong_luot` | một hàm / bảng bị gọi bao nhiêu lượt trong 10 phút | 3.000 | 8.000 | bắt polling, vòng lặp gọi, màn tự gọi lại (thẻ Thế giới 11/11: 5.943 lượt × 4 giây làm nghẽn cả DB một tối) |
| `ham_nong_giay` | một hàm ngốn bao nhiêu giây DB trong 10 phút | 120 | 300 | 120 giây = 20 % một nhân chỉ cho một hàm |
| `gd_dai_s` | giao dịch đang mở lâu nhất | 180 giây | 600 giây | giao dịch dài giữ khoá (14/11: khoá bảng 7 phút) |
| `deadlock` | số lần khoá chéo trong 10 phút | 3 | 10 | |
| `co_db_mb` | dung lượng DB (hiện 1.443 MB) | 5.000 | 7.000 | TẠM, coi gói kèm 8 GB đĩa |
| `game_ti_trong` | phần của mảng `game` trong tải người dùng **giờ cao điểm**, cộng 7 ngày | 25 % | 40 % | mốc tách DB game — §15.4 |
| *(Vercel)* | số lượt build mỗi ngày, mọi project (đếm ở `npm run do:tai`) | 50 | 80 | trần gói 100 / ngày; đã vượt một lần khi 8 project cùng build theo mỗi push |

Ngưỡng TẠM sẽ chỉnh lại sau **2 tuần có số giờ cao điểm thật** (việc của buổi rà tháng 01/2027): đặt cảnh báo ≈ 1,5 lần mức tối bình thường, báo động ≈ 70 % mức đã từng gây sự cố.

**Số nền để so về sau** (cộng dồn từ lúc máy khởi động 15/11 23:09 tới 19/12 00:20 — 33 ngày, đọc `_audit_pss()`; con số là mức TỐI THIỂU vì bảng thống kê có đẩy bớt câu lệnh cũ):

| Mảng | Giây DB | Ghi chú |
|---|---|---|
| Việc nền (job cron) | ~176.000 | riêng `_tinh_san_chay` 173.608 giây — 9.518 lượt, **18,2 giây mỗi lượt**, lượt dài nhất 65,6 giây |
| Hệ thống Supabase | ~54.000 | |
| Người dùng các app (`authenticated`) | 39.169 | nặng nhất: `fn_de_thi_ds` 3.180 · `fn_thanh_tuu_cho_nhan` 1.452 · `fn_ta_doi_chieu` 1.440 · `fn_tu_luyen_sinh_tu_dong` 1.378 · `fn_btyeu_de_xuat_dang_moi` 1.349 · `fn_the_gioi_home` 1.321 |
| ↳ trong đó game (nông trại + vòng quay) | ~1.050 (**2,7 %**) | `fn_nt_luu_ghi` 61.406 lượt × 2 ms · `fn_may_man_hs_cua_toi` 23.900 lượt × 18 ms |
| ↳ trong đó Thế giới BK | ~1.490 (3,8 %) | |
| Phiên Claude | ~6.400 | |
| App phụ huynh (FDW) | ~4.700 | **12,6 triệu câu lệnh** (~380.000 / ngày) — rẻ về giây nhưng nhiều nhất về số lượt; 00:30 đêm 19/12 vẫn ~290 câu / phút |

Trung bình cả 33 ngày ≈ 0,1 phiên bận — máy rảnh phần lớn thời gian; thứ gây sự cố là ĐỈNH giờ học, nên ngưỡng xét theo mẫu 10 phút chứ không theo trung bình ngày.

### 15.3 Chạm ngưỡng thì làm gì

Nguyên tắc: **tìm thủ phạm bằng sổ trước, sửa nguồn gây tải trước, mua máy to hơn sau cùng.** Mọi lần chạm BÁO ĐỘNG ⇒ một dòng DEVLOG có số trước–sau (K19) và, nếu là kiểu lỗi mới, một dòng ở §12.

| Chỉ số | Cảnh báo — làm trong tuần | Báo động — làm ngay |
|---|---|---|
| `ham_nong_luot` | `npm run do:tai` xem hàm nào, lúc nào → grep tên hàm trong `src/` tìm màn gọi → sửa theo K11 (một màn một lượt gọi) / K13 (polling qua `src/lib/poll.ts`, có điều kiện dừng) / §2 React (mutation không tải lại cả danh sách) | Nếu là bản vừa deploy: quay về bản deploy trước trên Vercel (Promote bản cũ) rồi mới sửa. Nếu là script / phiên Claude: dừng tiến trình đó |
| `ham_nong_giay` | `explain (analyze, buffers)` hàm đó bằng tài khoản đông dữ liệu nhất; rơi vào mẫu nào của §12 (quét lịch sử đo, tính cả hệ rồi lọc, bảng tạm thiếu `analyze`, policy gọi hàm từng dòng) thì sửa theo luật tương ứng | Như trên, cộng: màn gọi nó tạm chuyển sang đọc số cũ kèm "tính lúc HH:MM" nếu có sổ tính sẵn |
| `tai_nguoi_dung` · `tai_tong` | Xem mảng nào chiếm (bảng "tải theo mảng"), hàm nào đứng đầu ⇒ xử như hai dòng trên. Việc nền chiếm chính ⇒ giảm ngân sách `_tinh_san_chay` giờ cao điểm | (1) dừng mọi lô của máy đang chạy (K22) · (2) tắt tạm job nền không gấp bằng `cron.alter_job(…, active := false)` — theo thứ tự: `_tinh_san_chay` trước (màn vẫn đọc số cũ), các job tự động BTVN / buổi GIỮ · (3) vẫn đỏ sau 30 phút ⇒ nâng cỡ máy Supabase một bậc (máy khởi động lại vài phút — báo Thùy trước, tránh giữa ca học nếu chịu được) |
| `ket_noi_pt` | `select * from _audit_ket_noi()` xem vai nào giữ; kết nối treo giữa giao dịch ⇒ tìm script / phiên quên đóng | Dừng script và phiên Claude đang nối thẳng DB · kiểm app phụ huynh (FDW) có mở kết nối bất thường không · vẫn ≥ 80 % ⇒ nâng cỡ máy (trần kết nối đi theo cỡ máy) |
| `gd_dai_s` · `deadlock` | Tìm giao dịch đó trong `pg_stat_activity`; thường là lượt thử / lô ghi của máy (K26) | Dừng tiến trình giữ giao dịch (chỉ tiến trình do mình chạy; của người khác ⇒ báo Thùy) |
| `co_db_mb` | Xem bảng nào lớn nhanh nhất; bảng chỉ-thêm chưa khai hạn giữ (K17) ⇒ khai và dọn theo hạn (xoá dữ liệu ⇒ theo Luật xoá, hỏi Thùy) | Tăng đĩa của gói trước, rồi dọn |
| Vercel build / ngày | Gom nhiều commit vào một lần deploy; kiểm `vercel.json` còn `git.deploymentEnabled: false` (mỗi lượt deploy là bấm tay cho đúng một project) | Ngừng deploy tới hôm sau trừ bản vá gấp. Nếu có ngày mở lại tự-deploy-theo-push thì PHẢI bật lại bước bỏ-qua-build (`scripts/vercel-ignore.mjs`, đang tắt từ 24/09) trước — repo gắn 8 project, mỗi push build cả 8 |
| `game_ti_trong` | §15.4 mức "chuẩn bị" | §15.4 mức "tách" |

### 15.4 Game — luật để đo được và mốc tách DB (Thùy 19/12: *"tách để sau"*)

Quyết định hiện tại: **game vẫn nằm trong Supabase của ERP, chưa mở server riêng.** Để hôm cần tách thì tách được trong vài ngày, game mới (nuôi thú · bắt thú · đua) phải theo bốn luật ngay từ dòng đầu:

1. **Tên:** mọi bảng `game_*`, mọi hàm `fn_game_*` / `_game_*`. Máy đo xếp mảng theo tên — đặt tên khác là tải của game lẫn vào `erp_khac`, và hôm tách không biết bảng nào của game.
2. **Cổng hẹp sang ERP:** game KHÔNG nối (join) thẳng bảng ERP. Chỗ duy nhất chạm ERP là vài hàm cổng có tên rõ (đọc ĐHT / lượt học thật của em · trừ–cộng xu · đọc tên, lớp). Danh sách hàm cổng ghi trong spec game; thêm cổng mới là một quyết định kiến trúc, không phải tiện tay.
3. **Xu đi qua sổ có khoá chống ghi hai lần:** mỗi giao dịch xu của game mang một mã do game cấp, hàm cổng ghi sổ theo mã đó (gọi lại không trừ lần hai). Khi tách sang DB khác, đây là thứ cho phép đối chiếu hai bên.
4. **Ngân sách request của game:** mở game ≤ 3 lượt gọi; trong lúc chơi không polling dưới 5 phút; lưu trạng thái gom theo nhịp (không ghi mỗi thao tác). `fn_nt_luu_ghi` của Nông trại đang là HÀM bị người dùng gọi nhiều nhất (61.406 lượt / 33 ngày, chỉ sau vài bảng bị đọc thẳng) — game mới không lặp lại kiểu đó.

**Mốc hành động** (chỉ số `game_ti_trong`, máy tự ghi cảnh báo):

| Mức | Dấu hiệu | Việc |
|---|---|---|
| Bình thường | game < 25 % tải người dùng giờ cao điểm (19/12: ~2,7 % tính cả ngày) | Không làm gì thêm |
| **Chuẩn bị** | ≥ 25 % trong 7 ngày, HOẶC một hàm game chạm `ham_nong_giay` hai tuần liền | Tối ưu hàm game trước (thường đủ). Viết sẵn kịch bản tách: danh sách bảng `game_*`, danh sách hàm cổng, cách chuyển dữ liệu, cách đối chiếu xu. Chưa tách |
| **Tách** | ≥ 40 % trong 7 ngày, HOẶC giờ cao điểm `tai_tong` chạm báo động mà game là mảng đứng đầu, sau khi đã tối ưu | Mở project Supabase thứ hai cho game; game đọc ERP qua đúng các hàm cổng (cùng cách app phụ huynh đang đọc qua FDW); chạy song song – so khớp – rồi cắt (K18) |
| **Server realtime riêng** | Không theo tải. Chỉ khi Thùy chốt tính năng "thấy nhau di chuyển / đấu trực tiếp có điều khiển" | Khi đó mới chọn; DB vẫn là Supabase |

### 15.5 Thứ máy này CHƯA đo — phải xem tay

| Thứ | Xem ở đâu | Nhịp |
|---|---|---|
| CPU / RAM / đĩa thật của máy Supabase, băng thông ra, số request Auth · Storage · Realtime | Dashboard Supabase → Reports / Usage | Khi có cảnh báo + buổi rà tháng (§13) |
| Request, băng thông, số lượt chạy hàm của Vercel | Vercel → Usage (từng project) | Buổi rà tháng; ngay khi Vercel gửi thư cảnh báo hạn mức |
| Số request mỗi lần mở một màn (phía trình duyệt) | Tab Network lúc mở màn | Trước khi một màn mới lên (K10, K11) |

Giới hạn của máy đo: (1) bảng thống kê của Postgres tự đẩy bớt câu lệnh ít dùng ⇒ số của sổ là mức tối thiểu; (2) câu lệnh không gọi tên bảng / hàm nào gom vào `(khác)`; (3) "giây DB" gồm cả lúc chờ đĩa, chờ khoá; (4) job ngừng thì sổ thủng đúng đoạn đó — cổng báo sau 25 phút.

### 15.6 Việc còn mở (chờ Thùy)

- **Đường Telegram chờ deploy project app TA:** DB và code đã xong (19/12); bản đang chạy trên Vercel chưa có nhánh `tai-bao-dong` nên lượt gọi hiện trả 400 (vô hại). Deploy xong thì chạy `select public._tai_bao_tin(true)` để nhận tin thử.
- **Xác nhận cỡ máy và gói đĩa Supabase** để bỏ chữ TẠM ở `tai_tong` và `co_db_mb`.
- **Số Vercel ngoài build** (request, hàm, băng thông): muốn máy tự đếm thì cần một khoá chỉ-đọc của Vercel do Thùy cấp; chưa có thì theo §15.5.
- **Hai chỗ nghi "request thừa" lộ ra ngay lượt đo đầu, chưa tìm nguồn:** app phụ huynh ~380.000 câu lệnh mỗi ngày qua FDW, nửa đêm vẫn chạy (repo `bkdemy-ph-app`) · bảng `linkgen_jobs` + `hinh_linkgen_jobs` bị đọc thẳng ~220.000 lượt / 33 ngày (dáng của polling hàng đợi dựng link). Cả hai rẻ về giây DB, nhưng đúng kiểu cần soi.
