# BKdemy ERP v2 — CLAUDE.md

> Đọc file này TRƯỚC khi viết bất kỳ dòng code nào.
> Đây là build lại từ đầu. Schema/khái niệm v1 (`lop_toan`, `ma_buoi`/`timetable_id`,
> `staffs.ma_ns`, bảng `tasks`...) KHÔNG còn đúng. Tham chiếu v1 chỉ để đối chiếu: `./_v1_ref`.

---

## 0. Source of truth & cách làm việc

- **Spec/ADR/quyết định kiến trúc SỐNG ở Notion** » *BKdemy Strategy*. Code chỉ **hiện thực hóa** spec.
  Khi code lệch spec → **Notion đúng, sửa code**. Không tự quyết kiến trúc trong commit message.
- Hai loại "source of truth", đừng lẫn:
  - **Notion** = chân lý cho *intent / thiết kế*.
  - **Postgres** = chân lý cho *runtime state*.
- Vai trò: **CEO (Thùy)** ra đích & quyết định; **Claude (CTO)** đề cách đi, lập plan, audit.
  CEO trả lời câu về *đích* và *trạng thái hiện tại*; CTO đề xuất *cách đi*.
- Tuân **Working Agreement** (link §7). Rule trọng yếu:
  - **R1** — luôn tự hỏi "số/yêu cầu này là *đích* hay *hiện tại*?", không rõ thì hỏi.
  - **R2** — câu kỹ thuật tự trả lời được thì tự trả lời, đừng hỏi CEO.
  - **R3** — không trượt từ *strategy* xuống *execution* giữa chừng.
  - **R6** — output content cho Notion theo **form hoàn chỉnh 1 lần** (paste-ready), không rời rạc.
  - **R7** — idea nào thế giới đã có lý thuyết/tên gọi thì nói ra (đứng trên vai ai).
- 4 mode: **Sparring / Planning / Coaching / Audit** — tự nhận mode theo context.
- Shortcut khi CTO sai: CEO gõ **"Pattern A/B/C"** hoặc tên rule (**"R5"**) → tự đọc rule, tự sửa.
- **Nhật ký kỹ thuật — 2 FILE (repo, theo git):**
  - **`DEVLOG.md`** = log **THÔ, append-only, theo ngày** (*làm / sai / sửa / quyết định*). **KHÔNG đọc khi làm việc** — chỉ là NGUỒN bất biến để truy lại sau. Trong ngày chỉ THÊM mục mới; ĐỪNG sửa/xoá mục cũ.
  - **`HANDOFF.md`** = **bản TỔNG KẾT distill TỪ DEVLOG**, đọc đầu phiên: **① Trạng thái hiện tại** (viết lại sạch, prune stale) · **② Bài học còn hiệu lực** (giữ rule/why, gộp cái đã superseded). KHÔNG để lớp "STALE".
  - **Distill CHỈ CUỐI NGÀY** (trong ngày chỉ append DEVLOG, không dồn lên HANDOFF giữa chừng). Lý do giữ log thô: nếu bản tổng hợp sai logic vẫn **re-derive** được từ DEVLOG; mất log = mất cơ hội làm lại. *(Auto-memory chỉ theo MÁY; durable cross-machine = DEVLOG/HANDOFF/Notion.)*

---

## 1. Model lõi v2 (khác hẳn v1)

- **Đơn vị chân lý = (Student × Knowledge Point).** KP = một nút của bản đồ: **dạng bài · nhóm bài · chuyên đề · chủ đề**.
  **NHÓM BÀI là cấp chính** để kết luận + bổ trợ; dạng là đơn vị DẠY và cấp phụ (Thùy 10/11, sửa 17/11). Chi tiết đo: `spec-mastery.md`.
- **Mastery KHÔNG lưu — suy động** từ các LẦN đo của nút đó (một lần = một bài làm; không gắn theo buổi). Bảng lưu sẵn chỉ là bản chụp để đọc nhanh.
  → Lỗ 1 buổi ≠ lỗ KP. Một dạng lặp lại qua nhiều buổi nên data tự lấp dần.
  Đây là lý do (HS × KP) thắng (HS × buổi) của v1.
- **3 lớp:**
  1. **Canonical Knowledge** — danh mục dạng (must-exist của tri thức).
  2. **Operational Flow** — vận hành.
  3. **Measurement** — đo.
- **Operational Flow theo INVARIANT:** task = chênh lệch **(must-exist)** vs **(does-exist)**.
  KHÔNG có bảng `tasks`. KHÔNG đẻ row placeholder. "Việc của tôi" = query invariant lọc theo actor.

---

## 1.5 LUẬT DỮ LIỆU — chống NULL (bài học đau của v1)

- **"Thiếu data" = KHÔNG có dòng**, KHÔNG phải dòng có ô `NULL`.
- **Chỉ tạo dòng khi có kết quả THẬT.** Cấm "insert trước, điền sau".
  - Vd: một dòng `grades` ra đời là đã `da_cham` hoặc `mat_bai`. **Không có `cho_cham`.**
- Mọi phép tính (mastery, %, count) chạy trên **dòng có thật**. Thiếu = ít dòng, `NULL` không chui vào.
- **`NULL` chỉ dùng cho "KHÔNG áp dụng"** (vd `ma_buoi_goc` của buổi thường), **KHÔNG cho "chưa đo"**.
- **Thà bỏ trống còn hơn đánh sai.** Vd `ma_loi` chỉ gán khi chắc **100%**; không chắc → để trống.
  (`dung_sai` vẫn ghi đủ → mastery không ảnh hưởng, chỉ thiếu chẩn đoán loại lỗi.)

---

## 1.6 LUẬT DỮ LIỆU — chiều MÔN (mọi dữ liệu HỌC TẬP có nhãn môn)

- **⭐ Mỗi MÔN = 1 TRUNG TÂM riêng (bounded context).** 4 môn (Toán/Văn/Anh/KHTN) **đối xứng — bản chất như nhau**;
  chỉ **chung HS + một phần quy trình vận hành**, **KHÔNG chung content**. (ADR: `spec-kien-truc.md` §2a / Notion.)
- **⭐ MỌI dữ liệu HỌC TẬP PHẢI mang nhãn `mon`.** Việc học gắn với từng môn — **không có "điểm/đo/Elo chung chung", chỉ có "của môn X"**.
  Áp cho: kho (dạng/câu/lý thuyết) · đo lường/mastery · Elo/EXP · buổi/điểm danh/chấm/đánh giá/ET/BTVN · tài liệu · sát hạch/Level…
  → Thêm cột/bảng dính việc học mà **quên `mon` = SAI**. Query/tính toán học tập luôn scope theo `mon`.
- **Chỉ dữ liệu KHÔNG-học-tập mới CHUNG** (không nhãn môn): thông tin cá nhân HS, phụ huynh, **ví xu (wallet tổng)**, tài khoản…
- **Tầng trên = (môn → nhánh)** đối xứng (Toán{Đại,Hình}·KHTN{Lý,Hóa,Sinh}…). **Tầng dưới = mỗi nhánh tự cấu trúc, BẢNG RIÊNG — KHÔNG gộp**
  (gộp = ghép cứng domain độc lập, lợi hiệu suất ~0). Dispatch môn→bảng qua **1 registry**, KHÔNG rải rác.
- **⭐ SỬA 13/11 (Thùy chốt) — "RIÊNG THEO KHUÔN, CHUNG TRONG CÙNG KHUÔN".** Dòng "mỗi nhánh bảng riêng, không gộp" ở trên chỉ còn đúng giữa các KHUÔN khác nhau
  (dạng–câu: Đại · Hình giải tích · KHTN · Lý · Hoá · môn mới cùng cấu trúc | mô hình–bài–ý: Hình học | ngôn ngữ: Anh · Văn). Trong CÙNG khuôn:
  **(1) CẤM tạo bảng mới kiểu `<nhánh>_<tên>` và cấm chép hàm theo nhánh** — bảng mới của khuôn dạng–câu là MỘT bảng thường có cột `kho`, hàm mới nhận `kho`/`mon` làm tham số;
  **(2) 25 họ bảng nhánh cũ (115 bảng) VẪN là bảng riêng** — đã có sẵn cột `kho` (hằng) và cột đã làm khớp giữa các nhánh, nhưng CHƯA gộp vật lý.
  **⛔ CẤM gắn bảng đang được app đọc qua API làm PARTITION của bảng khác** (`attach partition`): PostgREST không lộ bảng là partition ⇒ mọi `.from('<bảng>')` báo
  "Could not find the table … in the schema cache". Đã dính thật tối 13/11 (ET, kho, tài liệu hỏng ~1,5 giờ; cứu bằng mig 202611132053). Thử trong DB KHÔNG lộ lỗi này —
  **đổi cấu trúc bảng mà app đọc trực tiếp thì phải thử qua API (REST) trước khi coi là xong.** Hướng gộp tiếp: `spec-kien-truc.md` §2b.
- **Symmetry test (tiêu chí đúng):** thao tác trên Toán phải chạy **y hệt** mọi môn. Thấy `if (mon === 'Toán')` đặc biệt trong code dùng chung = **sai**.

---

## 2. Nguyên tắc engineering bất biến (mang từ v1 — độc lập kiến trúc)

- **DB là source of truth runtime, tính ở Postgres.** Client chỉ query + hiển thị.
  Không derive ở client rồi ghi lại DB. Data ảnh hưởng nhiều user → ở DB, không `localStorage`.
- **Timezone:** ngày tính theo giờ VN — `... AT TIME ZONE 'Asia/Ho_Chi_Minh'` ở Postgres.
  JS: `setHours(0,0,0,0)` / `Date.UTC`. **CẤM** `toISOString()` và `new Date('YYYY-MM-DD')` cho ngày local.
- **Query:** luôn `.limit()`/paginate (không xài default 1000). PostgREST **không filter được quan hệ lồng** → xử ở DB/RPC.
- **Debug 400:** thứ tự — column tồn tại? → table đúng? → filter? → trigger cũ? → URL dài (batch cuối cùng).
- **Migration:** verify schema TRƯỚC. Sau migrate: grep toàn repo + `pg_trigger` + `pg_proc.prosrc` tìm cột/đường cũ.
  Trigger là "hidden code" — nghi ngờ đầu tiên khi INSERT/UPDATE 400 dù code/RLS/constraint đúng.
- **React:** reset state ngay trước async query; `useState` cho data hiển thị, `useRef` cho data chỉ trigger logic.
- **⭐ React — SAU MUTATION KHÔNG RELOAD CẢ DANH SÁCH (Thùy 09-09, dính ≥3 màn).** Phân biệt 2 ca:
  *đổi ngữ cảnh* (đổi lớp/môn/ngày) ⇒ reset + fetch lại là đúng; *mutation trong cùng ngữ cảnh* (duyệt
  1 ca, đóng 1 case, sửa 1 dòng) ⇒ **vá đúng phần tử đó tại chỗ** (`setRows(prev => prev.map/filter)`),
  callback `onXong` **trả về kết quả vừa ghi** để cha vá — KHÔNG `setRows([]); setLoading(true)` rồi quét
  lại (trắng màn 3s, cuộn về đầu, `key` unmount, ca vừa duyệt lại hiện vì tín hiệu chưa đổi). Người dùng
  đứng nguyên vị trí, làm ca kế tiếp. Nếu server có thể đổi thêm dòng khác ⇒ refetch NỀN không xoá
  list (giữ `rows` cũ tới khi có `rows` mới), không bao giờ blank.
  **Rời màn rồi quay lại = đúng chỗ cũ.** Màn unmount khi đổi tab (`NhanSuHome` render có điều kiện)
  ⇒ màn "làm việc theo hàng đợi" nhớ **filter + list đã vá + scrollTop + khối đang mở** ở module-level
  (`const NHO = {...}` sống tới F5), mount lại thì dùng cache, bỏ qua fetch đầu; có nút ↻ ép quét lại.
  Mẫu: `DuyetBoTroYeuScreen.tsx` / `DashboardHocTapScreen.tsx`.
  **Nhớ qua F5 / lần mở sau (Thùy 17/11, trên từng máy):** khai báo `const NHO = nhoBen('<tên màn>', {...}, { luu: [...], trongNgay: [...] })` (`src/lib/nho.ts`) thay `const NHO = {...}` —
  `luu` = lựa chọn giữ lâu (tab, ô, lớp, em, khối mở, bản nháp chữ), `trongNgay` = tuần/ngày đang xem, vị trí cuộn (sáng hôm sau về mặc định). CHỈ lựa chọn, KHÔNG dữ liệu nghiệp vụ.
  Đã áp: mọi màn trong Phòng làm việc (17/11); màn mới dùng luôn khuôn này, màn cũ chuyển dần.
- **⭐⭐ MÃ GỐC BẤT BIẾN — mọi đối tượng sinh ra có ĐÚNG MỘT mã gốc, không bao giờ đổi (CEO chốt 14/10).**
  Mã gốc là *tham chiếu gốc* của đối tượng: cấp **một lần lúc sinh**, bất biến dưới **mọi** hoạt động
  (chuyển nhóm/nhánh/lớp/khối, đổi tên, đổi thứ tự, đổi cha, sửa nội dung, gộp/tách hiển thị, đổi bản đồ…). Hệ quả bắt buộc:
  - **Mọi tham chiếu** (FK, `ma_*` lưu text, lịch sử đo, mastery, log, builder, in ấn) bám **mã gốc**, không bám số hiển thị / vị trí / tên.
  - **Số đếm, số thứ tự, nhãn trên bản đồ/màn/phiếu in (1.6.1.1, "Câu 3", "Bài 2a", STT…) CHỈ để dễ hiểu** — là *kết quả suy ra* lúc hiển thị
    (hàm DB `fn_*_so_hien_thi` hoặc render), **không lưu làm khoá**, không FK vào nó, không đưa vào logic nghiệp vụ.
  - **Cấm trigger/RPC "cấp lại mã" khi UPDATE** (kể cả `UPDATE OF <cột cha/nhóm>`). Mã sinh ở INSERT (hoặc khi `ma IS NULL`); sau đó
    chỉ đọc. Mã cũ đã xoá **không cấp lại** cho đối tượng mới (xem "kho rác" bên dưới).
  - Mã **không mã hoá vị trí/phân cấp** có thể đổi (cành, nhóm, lớp, nhánh) — nếu cần đọc phân cấp từ mã thì phân cấp đó phải là thứ BẤT BIẾN.
  - Thiết kế bảng/hàm mới: câu hỏi bắt buộc *"đối tượng này mã gốc là cột nào, ai cấp, lúc nào, có đường nào ghi đè không?"*. Dò đường ghi đè
    bằng `pg_trigger` + `pg_proc.prosrc` (trigger là hidden code). Vi phạm ĐÃ BIẾT (audit 14/10, `reports/audit-ma-goc-14-10.md`): `hinh_baitoan_gen_ma_trg` ✅ đã sửa; **`fn_dai_chuyen_dang` / `fn_dai_chuyen_chuyen_de` ❌ còn đổi `ma_dang`/`ma_chuyen_de`** (mã dạng Đại mã hoá phân cấp) — chờ CEO quyết, đừng thêm đường chuyển nhóm mới theo kiểu này.
- **⭐ DANH TÍNH bám KHOÁ TỰ NHIÊN, KHÔNG bám VỊ TRÍ.** Nối 2 tập bằng "phần tử thứ i ↔ phần tử thứ i"
  là **sai ngay khi một bên thêm/bớt ở giữa** — và hỏng ÂM THẦM (không lỗi, chỉ gắn nhầm). Lưu thẳng
  khoá của bên kia (`ma_cau`, `ma_dang`…), vị trí chỉ để HIỂN THỊ. *(Đã dính: ô chấm ET ↔ câu trong đề
  nối bằng `problem_no` ↔ index — sửa đề là điểm gắn sang dạng khác, lệch 1 ngày mới lộ.)*
- **⭐ Cảnh báo lệch phải so NỘI DUNG, không so SỐ LƯỢNG.** `a.length !== b.length` mù hoàn toàn với
  "đổi phần tử mà giữ nguyên số lượng" — đúng ca nguy hiểm nhất.
- **⭐ Map lại quan hệ đã mất: "số lượng khớp" KHÔNG phải bằng chứng.** Phải có **nhân chứng thứ hai
  độc lập** (vd `ma_dang` seed từ lúc chấm) rồi mới dám ghi; lệch dù 1 phần tử ⇒ bỏ cả lượt, để trống,
  hỏi người (§1.5 "thà bỏ trống còn hơn đánh sai"). Suy luận cho gọn = ghi đè dữ liệu thật bằng phỏng đoán.
- **⭐ Tham chiếu bằng TEXT (không FK) thì cấm xoá cứng bên được trỏ.** Không có FK ⇒ DB không chặn ⇒
  chỗ resolve `.filter(Boolean)` cho nó **rụng im lặng**. Dùng **kho rác** (cột `xoa_at` NGAY TRONG bảng
  gốc — tách bảng thì mọi chỗ resolve phải join 2 nơi, và mã đã xoá bị cấp lại cho bản ghi mới).
- **Đổi NỘI DUNG con phải bump `updated_at` của cha.** Sửa `tai_lieu_cau` mà không đụng `tai_lieu`
  ⇒ không còn dấu vết thời gian ⇒ chẩn đoán về sau đọc nhầm "chưa ai sửa".

---

## 2.0 ⭐ LUẬT QUERY & TÍNH TOÁN (CEO chốt 30/08/2026 — sau audit 177 chỗ vi phạm)

- **MỌI query tổng hợp và MỌI phép tính nghiệp vụ PHẢI nằm ở Postgres** (function/view/
  trigger/generated column). **Người gọi hay AI gọi thì CHỈ GỌI HÀM SẴN** — client qua
  `supabase.rpc(...)`, bot hỏi–đáp qua catalog `scripts/hoidap/tools.mjs`.
- Cụ thể hoá — trong TS/TSX **CẤM**:
  - `reduce`/`filter().length`/đếm/cộng/trung bình/tỉ lệ/xếp hạng trên dữ liệu NGHIỆP VỤ
    fetch về (tiền, điểm, mastery, hiệu suất, SLA, sĩ số…).
  - fetch ≥2 bảng rồi join bằng JS để ra con số/trạng thái nghiệp vụ.
  - **tính ở client rồi ghi kết quả vào DB** (nặng nhất — hư dữ liệu vĩnh viễn, đã có
    tiền lệ: bug tiền thật do limit cắt cụt, xem `spec-kien-truc.md` §14).
  - công thức nghiệp vụ tồn tại 2 nơi (JS + SQL, hoặc 2 bản JS) — nguồn công thức DUY
    NHẤT là function Postgres, tên `fn_*`.
- Client CÒN ĐƯỢC làm gì: CRUD dòng đơn qua PostgREST · list thô để render · format hiển
  thị (ngày, tiền tệ, nhãn) · sort/filter thuần túy theo lựa chọn UI đang mở · đếm items
  đang render (badge). Nghi ngờ ranh giới → mặc định đẩy xuống DB.
- Quy ước: hàm đọc `fn_<domain>_<viec>` trả bảng/jsonb; hàm ghi có tính toán = RPC
  transactional (tính + ghi trong CÙNG transaction); cột suy được từ cột khác cùng dòng =
  generated column; trạng thái suy từ bảng khác = trigger. `security definer` chỉ khi thật
  cần, mặc định invoker + RLS.
- **⭐ GỌI ĐÚNG CÁI ĐANG HIỆN · SỐ KHÔNG REALTIME THÌ TÍNH SẴN (Thùy 10/11 — "statement timeout" lặp lại ở nhiều màn).**
  Tính ở DB rồi vẫn sai nếu **tính lại cả hệ trong lượt gọi** (phòng Giám đốc: hiệu suất mọi TA mọi ghế mỗi lần mở = 29,7 s > trần 8 s).
  - **Hiển thị cái gì gọi cái đấy:** màn mở chỉ gọi dữ liệu của phần ĐANG HIỆN. Phần chưa mở (tab, khối gập, popup, chặng khác,
    người khác) chưa gọi. **Bấm đến đâu gọi đến đấy** — chi tiết 1 đối tượng tính lúc bấm vào nó.
    Mutation 1 dòng ⇒ hỏi lại đúng dòng đó / vá tại chỗ, không tải lại cả danh sách (§2 React).
  - **Số không cần realtime (hiệu suất, KPI, tổng hợp tháng/tuần, đếm cả kho, xếp hạng…) ⇒ BẢNG TÍNH SẴN ở DB**, màn chỉ ĐỌC.
    Làm mới theo lịch (pg_cron, file `*_cron_sql_editor.sql` chạy ở SQL Editor) hoặc khi dữ liệu nguồn đổi (trigger/phiên bản);
    lượt làm mới có ngân sách giây, cũ nhất trước. Màn ghi "số tính lúc HH:MM". Mẫu: `phong_so_luu` + `_phong_so_lam_moi`
    (mig 202611101537) · cây/số đếm bản đồ lưu sẵn (mig 202611091907) · `dang_yeu_hien_tai`.
  - **⭐ MỌI THỨ SUY TỪ LỊCH SỬ ĐO (mastery, dạng đã học, dạng yếu, nhóm yếu…) ⇒ CACHE là cách chuẩn (Thùy 12/11).**
    Cấm hàm đọc quét lại toàn bộ lịch sử làm bài (gami_grades / bai_lam_cau / bt_grades) mỗi lượt gọi. Khuôn: bảng lưu sẵn +
    điều kiện còn hiệu lực bám nhịp làm mới của cache mastery (`mastery_luu_san_tinh.tinh_at`) + cron làm mới có ngân sách;
    hàm đọc GIỮ chữ ký, cache lệch/thiếu ⇒ tính trực tiếp như cũ. Mẫu: `mastery_luu_san` · `lop_dang_da_hoc_luu` (mig 202611121507) · `hs_so_luu`.
  - **Cấm polling ngắn** (60 s…) cho số tính sẵn; đọc lại nền ≥ 5 phút, và không gọi lại khi chỉ mở/đóng 1 khối trên cùng màn.
  - **Đo trước khi đưa lên màn:** hàm đọc > 1–2 s với dữ liệu thật (đo bằng tài khoản thật đông nhất — Giám đốc/toàn hệ) ⇒
    chuyển sang bảng tính sẵn hoặc thu hẹp phạm vi, KHÔNG để chạm trần 8 s. Đổi cách đọc ⇒ so cũ–mới khớp từng dòng trước khi áp.
- **⭐⭐ TRƯỚC KHI THIẾT KẾ bảng / hàm / màn mới — ĐỌC `spec-kien-truc.md` §12 "Những thiết kế sai đã trả giá" (Thùy chốt 15/11, sau đợt sửa hiệu suất 11–15/11).**
  Thiết kế trùng một mẫu dưới đây ⇒ DỪNG, làm theo luật ghi bên cạnh (danh mục đủ 18 mẫu + số đo ở §12):
  - Hàm của một màn tính số của CẢ HỆ rồi lọc ra phần của người đang xem (thẻ Thế giới 4 s × 5.943 lượt làm nghẽn cả DB tối 11/11) ⇒ hàm màn gọi chỉ tốn theo MỘT người / MỘT lớp; số của cả khối / cả hệ là sổ tính sẵn (K2, K4).
  - Quét lại lịch sử đo mỗi lượt đọc ⇒ đọc bảng lưu sẵn (K3) · kỳ đã đóng thì chốt một lần rồi đọc sổ (K6).
  - Policy gọi hàm kiểm quyền cho TỪNG DÒNG ⇒ viết `(select fn())` ngay trong migration tạo bảng (K27).
  - Bảng dòng rộng bị tra để lấy vài cột ngắn ⇒ index chứa sẵn các cột đó (K24) · bảng tạm trong hàm ⇒ `analyze` ngay sau khi tạo (K25).
  - Một màn bắn nhiều lượt gọi / tự hỏi lại theo chu kỳ ngắn ⇒ một lượt gọi cho phần đang hiện, một cửa polling `src/lib/poll.ts` (K11, K13).
  - Thêm trigger / cơ chế đánh dấu "bẩn" ⇒ đo lệnh GHI trước–sau (K28) · lô của máy ⇒ chạy ngoài 17–22 h (K22).
  - Kết luận về hiệu suất ⇒ phải có số đo trước–sau (hiệu số hai lần chụp, ấm lẫn nguội, `explain (analyze, buffers)`); không kết luận bằng đọc code hay bằng số cộng dồn (K19).
  **Rà kiến trúc MỖI THÁNG một lần** theo `spec-kien-truc.md` §13: `npm run ra:kien-truc` → `reports/ra-kien-truc-YYYY-MM.md`; lần đầu tuần đầu tháng 12/2026. Sự cố mới trong tháng ⇒ thêm một dòng vào §12 và (nếu được) một mục cổng `check:kien-truc`.
- Mẫu tham chiếu đúng: `xep_hang_tu_luyen` (rank ở RPC) · `count_cau_by_dang`.
  Chiến dịch trả nợ 177 chỗ cũ (audit 30/08 — đã xong gì, còn gì): `spec-kien-truc.md` §14.

---

## 2.1 Truy cập schema (read-only — single source = DB)

- **Nguồn chuẩn của schema = DB Postgres THẬT.** `schema.md` trong repo là **bản chiếu auto-gen**, KHÔNG sửa tay.
  Notion KHÔNG giữ schema (chỉ ERD khái niệm nếu cần). Schema chép tay = drift = thảm họa v1.
- **⚠️ QUYỀN DB — mục này từng SAI, đã sửa 12/08. Đọc kỹ trước khi tin bất cứ dòng nào về "chỉ đọc".**
  Bản cũ ghi *"Claude dùng role `claude_ro` chỉ SELECT qua `DATABASE_URL_RO` — an toàn cứng, không dựa
  vào lời hứa"*. Kiểm thật bằng `has_schema_privilege`/`pg_roles` thì: `.env` chỉ có **một** key
  `DATABASE_URL` trỏ role **`claude_build`**, role đó **GHI ĐƯỢC** và **SỞ HỮU 121/124 bảng**.
  Tức rào cứng **không tồn tại** — mục này mô tả *ý định*, không mô tả *thực tế*, suốt nhiều tháng.
  **Bài học chung: một dòng tài liệu nói "an toàn cứng" mà không ai verify thì nguy hơn không có dòng nào.**
  - **Bố cục ĐÚNG (đang khôi phục — `.env.example` từ 28/07 vốn đã ghi vậy):**
    `DATABASE_URL_RO` = role `claude_ro` **chỉ SELECT** → mọi thứ Claude chạy (`npm run schema`, mọi
    query dò dữ liệu). `DATABASE_URL` (hoặc `DATABASE_URL_RW` truyền lúc gọi) = role ghi → **chỉ** lúc migrate.
  - **⭐ Rào CỨNG thật sự = chuỗi kết nối GHI KHÔNG nằm trên đĩa.** Để nó trong `.env` thì Claude đọc
    file là có — vẫn là lời hứa. Truyền lúc gọi thì Claude không thể lấy thứ không tồn tại trong file nào.
    Cú pháp + 2 bẫy đã cắn thật (nối `&&` cùng dòng `set` ⇒ dấu cách lọt vào biến; biến ĐÈ `.env` và
    sống hết phiên terminal): xem `.env.example`. `migrate.mjs` tự bắt cả hai và in nguồn chuỗi kết nối.
  - **✅ 09/09: `claude_ro` ĐÃ TỒN TẠI THẬT** (trước đó chỉ là ý định) — `pg_read_all_data` + policy `claude_ro_select`
    trên từng bảng RLS (bypassrls KHÔNG gán được từ SQL Editor vì `postgres` Supabase không phải superuser).
    `migrate.mjs` tự thêm policy cho bảng RLS mới do role ghi sở hữu; bảng tạo tay bởi `postgres` phải chạy DO block tay.
  - **⚠️ TẠO `claude_ro` PHẢI KÈM `bypassrls`** (hoặc policy `for select to claude_ro using (true)` trên
    từng bảng). 116/124 bảng bật RLS với policy `to authenticated`; role thường khớp **0 policy** ⇒
    **mọi SELECT trả 0 dòng, im lặng, không lỗi** — mà `npm run schema` VẪN đúng (nó đọc `pg_catalog`,
    không đụng dữ liệu). Schema nhìn hoàn hảo trong khi mọi kết luận về dữ liệu đều sai. `introspect.mjs`
    đã có canary cho ca này và ghi cảnh báo thẳng vào đầu `schema.md`.
  - **Điểm mù ĐANG TỒN TẠI (12/08):** `hinh_giao_trinh` · `hinh_gt_bai` · `hinh_gt_buoi` thuộc sở hữu
    `postgres` (tạo tay qua SQL Editor, không qua migrate) ⇒ `claude_build` đọc ra **0 dòng** dù bảng có
    data thật. **"0 dòng" từ CLI KHÔNG phải bằng chứng bảng rỗng** — luôn đối chiếu dashboard/app.
- **Refresh / introspect:** `npm run schema` (`scripts/introspect.mjs`, dùng `pg`) → đọc DB live, ghi `schema.md`
  (bảng/cột/kiểu/PK/FK/**CHECK**/enum/trigger/function). Cách chuẩn, chạy ngay với Node.
- **⚠️ Cột `text` KHÔNG nói lên tập giá trị hợp lệ** — CHECK constraint mới nói. Cột trạng thái/loại
  (`luot`, `tab`, `trang_thai`…) luôn đọc cột **"giá trị hợp lệ"** trong `schema.md`, và khi thêm giá trị mới
  vào union type TS thì **phải có migration nới CHECK đi kèm** — nếu không, DB chặn đúng lúc user bấm nút
  ("violates check constraint"), và **chỉ nhánh giá trị mới mới chết** nên lỗi ẩn rất lâu.
  (Đã dính 2 lần: `prep_phong.luot` thiếu `'toi'` · `viec_van_hanh_duyet.tab` thiếu `'mt'`.)
  *(Tùy chọn: cài PostgreSQL client → `scripts/dump-schema.ps1` cho DDL `.sql` đầy đủ.)*
- **Trước khi code module đụng bảng nào:** đọc `schema.md`. Cần chắc 1 cột/trigger/function có thật
  → `npm run schema` refresh, hoặc query thẳng `information_schema` / `pg_catalog` từ DB live. **KHÔNG đoán từ doc cũ.**
- **Áp migration — `npm run migrate` (đã sửa 12/08, trước đó KHÔNG dùng được):** script giữ sổ
  `_migrations` (tên file + vân tay nội dung) nên **chỉ chạy file chưa áp**. Trước 12/08 nó chạy lại
  TOÀN BỘ từ `0001` — mà `0001..0115` dùng `create table` trần, không `if not exists` — nên trên DB
  đang sống là chết ngay câu đầu (`relation "dai_ban_do" already exists`); cả đội phải hand-apply qua
  Supabase SQL Editor, và sự thật đó chỉ nằm trong **một dòng giữa HANDOFF.md**, không ai đọc trước
  khi gõ lệnh. Giờ:
  - `node scripts/migrate.mjs --status` → xem đã áp / còn treo / **file đã áp mà bị sửa sau đó**. Xem thuần, không ghi.
  - `npm run migrate` → áp các file còn treo, mỗi file 1 transaction, ghi sổ **trong cùng transaction**.
  - `node scripts/migrate.mjs --baseline <file.sql>` → đánh dấu đã-áp mà KHÔNG chạy SQL (dựng sổ cho DB cũ). Dùng 1 lần.
  - DB đã có bảng mà chưa có sổ ⇒ script **từ chối chạy** và in đúng lệnh cần gõ, thay vì đâm vào `0001`.
  - **Lịch sử migration bất biến:** sửa file đã áp thì DB và repo nói hai chuyện khác nhau — `--status`
    sẽ nêu cờ, nhưng script KHÔNG áp lại. Muốn đổi thì viết migration **MỚI** đè lên.
  - **⭐ AI ÁP đổi cả posture quyền (đo thật 18/09):** áp bằng **SQL Editor** ⇒ hàm thuộc owner `postgres` ⇒ dính `alter default privileges` của Supabase ⇒ `anon` được **grant TƯỜNG MINH**, nên `revoke … from public` **KHÔNG đủ**, phải `revoke execute … from anon`; áp bằng **`npm run migrate`** (owner `claude_build`) thì không dính, ACL không hề có `anon`. *(Cắn thật: mig 202609181946 tưởng đã kín, anon vẫn gọi được — vá ở mig 202609182334.)*
  - **⭐ QUYỀN MẶC ĐỊNH = ĐÓNG với người chưa đăng nhập (mig 202611131750, đợt 0a của `spec-kien-truc.md`).** Đối tượng MỚI do `claude_build` tạo:
    hàm ⇒ `PUBLIC`/`anon` **không** có EXECUTE (chỉ `authenticated` · `service_role` · `claude_ro` có sẵn); bảng ⇒ `anon` **không** có quyền gì.
    Cần cho khách/bot gọi bằng khoá công khai ⇒ **`grant … to anon` TƯỜNG MINH trong migration, kèm một dòng lý do**. Role DB khác (`fdw_bkdemy_web`, `ph_nop`,
    `web_lead_writer`) cũng phải grant tường minh. Bảng mới vẫn phải `enable row level security` + policy ngay trong migration tạo bảng.
    Hàm `security definer` mới phải có cổng kiểm người gọi ở đầu thân; hàm tạo qua SQL Editor (owner `postgres`) vẫn dính mặc định cũ ⇒ tự `revoke … from anon`.
- **Sau mỗi migration:** `npm run schema`, commit `schema.md` cùng migration (git diff thấy schema đổi gì).
- **Đặt tên migration = TIMESTAMP, không phải số tăng dần:** `npm run new-migration ten_viec_snake_case`
  → `YYYYMMDDHHMM_ten_viec.sql` (giờ VN). Số tăng dần cấp bằng "nhìn file cuối +1" nên hai luồng làm
  song song là va nhau (07-21 va 2 lần, 4 file). `migrate.mjs` sort theo TÊN → hai file trùng số vẫn chạy
  nhưng **thứ tự do chữ cái quyết định**; gặp cặp *nới CHECK → siết CHECK* mà đảo thứ tự là fail.
  File cũ `0001..0115` **giữ nguyên** — `'0' < '2'` nên luôn sort trước timestamp mới.

---

## 3. Lớp Canonical Knowledge

- Danh mục **dạng** (= KP). Mỗi dạng là must-exist của tri thức, lặp lại qua nhiều buổi/test.
- Lớp này định nghĩa **mỗi KP đo được bằng kênh nào** (ET chấm câu / nhận xét GV / ...).

---

## 4. Lớp Operational Flow — engine PURE-DERIVE

- **3 quy tắc invariant** (mẫu R-ET / R-DG / R-BU): `∀ điều-kiện ⇒ ∃ bằng-chứng`; thiếu → **task** (có owner).
  **Cả 3 đều thuần tính** (như R-BU) — **không đẻ row chờ, không cascade huỷ/spawn**.
  - Vd **R-ET**: task chấm = `(HS co_mat)` TRỪ `(đã có dòng grade)`. Sửa điểm danh → tính lại tự đúng, không phải dọn gì.
  - HS `vang` **không nằm trong R-ET**. Nghĩa vụ của vắng = **R-BU** (tạo `session_bu` *hoặc* ghi `bang_khong_bu`).
- **Mọi đổi state ghi vết bắt buộc:** 1 cột trạng thái hiện tại (đọc nhanh) + **TRIGGER ở DB tự đẻ dòng lịch sử**
  (actor + ts + cặp cũ/mới). App **không** được tự nhớ ghi log → không bao giờ mất vết.
- **Soft-delete:** data quan trọng dùng **immutable append + state-log**, không phải cờ `is_deleted` rồi đè.
- Xóa thật (khi buộc): theo thứ tự FK **lá → gốc**.

---

## 5. Lớp Measurement

> **Luật đo chi tiết (nguồn lần đo, công thức ≤5 lần / 30 ngày, ngưỡng, dạng yếu · nhóm yếu · HS yếu, cache, Cuối cấp): `spec-mastery.md`.** Mục này giữ nguyên tắc nền.

- **Mỗi ô (HS × dạng) có 3 trạng thái:** `đạt` / `yếu` / **`chưa-đo`**. KHÔNG gộp `chưa-đo` vào `yếu`/0.
  - `mat_bai` (mất bài) = đường-đóng-không-data, **≠ điểm 0** (mất bài = quy trình; 0 = năng lực).
  - **vắng-không-bù** → `bang_khong_bu` đóng vận hành; ô (HS × dạng) **để trống**, chờ dạng lặp lại lấp. Vô hại.
- **Mastery kèm độ tin / độ phủ** (sample size). Thiếu data = **độ tin thấp**, KHÁC mastery thấp — đừng lẫn.
- Tách **"kế hoạch (canonical)"** vs **"thực tế (measurement)"** — không để measurement tạo circular dependency
  vào canonical (bài học `total_lich` của v1).
- Sự kiện đo idempotent (`upsert onConflict`).
- **Triangulation:** fact quan trọng có ≥2 khâu downstream xác nhận → **lỗi lộ qua mâu thuẫn data, không qua người-kiểm-người.**
  - Vd: HS `vang` mà lại có bài ET/nhận xét → hệ tự nêu cờ cho **OPS**; HS `co_mat` mà không ET → R-ET tự treo.
  - **GV KHÔNG động ô điểm danh.** Hậu kiểm điểm danh đến từ chính ET + nhận xét, không phải GV flag thủ công.
    Một người duy nhất chịu trách nhiệm điểm danh = **OPS**.
- **Chất lượng data moat:** phán đoán quyết định chất lượng (loại lỗi, dạng thực dạy) **không để người ngưỡng-thấp
  tự do quyết**. Hiện tại: người tag theo luật "100% chắc hoặc bỏ trống". Tương lai: **AI gợi ý → người confirm**
  (đẩy phán đoán vào system — đúng Principle 1 "System over Stars" + Principle 6 "AI in the loop").

---

## 6. RBAC / UX (mang từ v1)

- Quyền theo role load từ DB lúc login; **filter ở DB query**, không load-all-rồi-filter client.
- DEFAULT quyền theo **workflow thật** của từng role, không "restrict blind".
- **Delegation (Principle 3):** AI → TA → GV → manager → CEO — giao việc cho **cấp thấp nhất làm được tốt**.
- UX: full CRUD; feedback ~2s sau lưu; không `alert()` cho success.
  Nút hành động chính chỉ disable khi **thiếu data**, không disable vì state UI (`!saved`).
- **⭐ Quy ước card/box (CEO chốt 19/09, sau đợt sửa app HS "Học từ đầu"):** đúng 2 kiểu, không bịa kiểu
  thứ 3, không trộn tuỳ hứng trong cùng 1 màn:
  - **Kiểu 1 — HEADER màu + NỘI DUNG trắng:** dùng khi card có thêm dòng mô tả/trạng thái bên dưới
    tiêu đề. Dải màu đặc nằm TRÊN (chữ trắng, thường kèm icon), thân TRẮNG bên dưới chứa nội dung.
    **Khung phải GẦN VUÔNG — cấm làm "dẹt"** (thanh ngang thấp trải hết chiều rộng, đã bị chê xấu 1 lần).
    Mẫu: `CardMau`/`CardBox` trong `src/screens/hocsinh/HocTuDau.tsx`.
  - **Kiểu 2 — CHỈ HEADER, không có khối nội dung riêng:** dùng khi card chỉ cần icon + tiêu đề + tối đa
    1 dòng phụ ngắn (không đủ nội dung để tách khối trắng riêng) — làm giống lưới 6 ô ngoài Home:
    nền pastel nhạt (`tone.bg`), icon trong khối bo tròn riêng (`tone.ill`), chevron góc dưới phải,
    badge số ở góc trên phải nếu có. Mẫu: lưới `cards` trong `src/screens/hocsinh/HomeHS.tsx`.
  - Chọn kiểu theo **nội dung thật sự có bao nhiêu** (có dòng mô tả/trạng thái → kiểu 1; chỉ điều
    hướng đơn giản → kiểu 2), không phải theo sở thích lúc code.
- **⭐ APP HỌC SINH = THEO STYLE (CEO chốt 29/09) — ĐỌC `design/STYLE-HS.md` trước khi thêm/sửa BẤT KỲ màn/tính năng nào của app HS.**
  Style (đang dùng: Anime RPG) = 1 gói trọn: `src/screens/hocsinh/skin/styles/<id>.ts` + tài nguyên `public/bk-ui/hs/skin/<id>/`.
  Đổi style là đổi HẾT (Home + mọi màn con). Màn mới CHỈ dựng bằng `skin/KhungHS.tsx` (`ManHS`/`DauTrangHS`/`TheHS`/`NutHS`… + `MAU`/`THE`/`HEAD`)
  — cấm mã màu gõ tay, token `ph-*`/`bg-ios`, màu theo giới tính, `if (skin === …)`. Thêm ô chức năng mới ⇒ mỗi style phải có icon cho ô đó.
  **`npm run check:style-hs` phải ✔ trước khi commit đụng `src/screens/hocsinh/`.** (Quy ước card kiểu 1/kiểu 2 ở trên vẫn áp,
  màu lấy từ style.)

---

## 7. Tham chiếu Notion (BKdemy Strategy)

- [BKdemy Strategy (gốc)](https://app.notion.com/p/35ed4530bcdb8006ac1ad95d9bdb7ddc)
- [00 — Index](https://app.notion.com/p/35ed4530bcdb80a9a438dd1c9c62046f)
- [01 — North Star](https://app.notion.com/p/35ed4530bcdb80aeb269f8579c90e83c)
- [02 — Strategic Pillars](https://app.notion.com/p/35ed4530bcdb80a991cdf1128411bec2)
- [Principles](https://app.notion.com/p/35fd4530bcdb80ddb656db89f4c8929a)
- [Working Agreement](https://app.notion.com/p/35fd4530bcdb80ae85ece94215f75c5f)
- [ERP V2](https://app.notion.com/p/36cd4530bcdb80fc8c50e2f50ba87dfd)
- [Pilot Điểm-danh → ET — 7 User Story](https://app.notion.com/p/375d4530bcdb8084b38bead35fdf0be7)

### Spec build (trong repo — nguồn cho đợt code hiện tại)
- **`SPEC-INDEX.md` — chỉ mục spec (17/11):** mảng nào đọc file nào · file cũ đã chuyển vào `_luu-tru/` thì nguồn đúng là gì.
  Code/DEVLOG trỏ tên file không còn ở thư mục gốc ⇒ tra ở đây. File trong `_luu-tru/` là lịch sử, KHÔNG làm theo khi trái spec đang dùng.
- **`spec-mastery.md` — ĐỌC TRƯỚC khi sửa `_mastery_*` / `fn_mastery_*` / `_do_o*` / dạng yếu · nhóm yếu, hoặc thêm màn/hàm đọc mastery** (CHỐT 17/11, đối chiếu hàm đang chạy):
  lần đo · nguồn · quy câu → nút · MỘT công thức (≤5 lần / 30 ngày, ngưỡng 80/50) · dạng yếu · cache + làm mới · ai đọc · việc chờ Thùy (§10).
- **`spec-kien-truc.md` — ĐỌC BẮT BUỘC trước khi thêm BẢNG / HÀM / MÀN mới hoặc bảng tính sẵn mới** (Thùy chốt 13/11, sau audit scale 1.000 → 10.000 HS trung tâm):
  §0b định hướng BK → hệ quả kiến trúc · sổ gốc ↔ bảng tổng hợp (màn chỉ đọc số tính sẵn) · MỘT khuôn tính sẵn · hàm màn gọi chỉ tốn theo một người / một lớp,
  một màn một lượt gọi, có ngưỡng ms · quyền mặc định đóng · **bộ luật K1–K29 + phiếu 10 câu cho mọi tính năng mới (§9)** · **§12 danh mục thiết kế sai đã trả giá (đọc trước khi thiết kế)** · **§13 rà kiến trúc mỗi tháng** · lộ trình 7 đợt (§10; đợt 0 + 1 đã xong 13/11).
  **§15 đo tải liên tục (19/12):** job `tai-chup-mau` ghi tải mỗi 10 phút theo mảng vào sổ `tai_*`; đọc bằng `npm run do:tai`; chạm ngưỡng ⇒ làm theo §15.3. **Bảng / hàm của GAME đặt tên `game_*` / `fn_game_*`, chỉ chạm ERP qua hàm cổng (§15.4)** — mốc tách DB game do sổ này quyết.
  **⭐ `npm run check:kien-truc` phải ✔ sau MỖI `npm run migrate` và trước commit đụng `src/lib` · `src/screens`** (chỉ đọc DB + code). Mục CỨNG phải = 0
  (bảng thiếu RLS · hàm/view hở với người chưa đăng nhập ngoài `scripts/kien-truc/cho-phep.json` · policy ghi mở). Mục TRẦN là nợ cũ, **chỉ được giảm**
  (`.from(` thẳng bảng · `setInterval` · `limit` lớn · `select('*')` · so sánh môn cứng · khoá ngoại thiếu index · hàm secdef không cổng · job cron…).
  Số tăng ⇒ sửa cho về mức cũ; thật sự cần tăng ⇒ sửa `scripts/kien-truc/tran.json` / `cho-phep.json` trong CÙNG commit và ghi lý do. Giảm được ⇒ `--ha-tran`.
- **`spec-v1-app-hs.md` — ĐỌC BẮT BUỘC trước khi làm BẤT KỲ việc gì trên app HS** (Thùy chốt 01/10): release V1.0 = 8 hạng mục (tutorial · chuỗi + nhiệm vụ ·
  Thế giới BK · Rank · UI "Giải cứu thế giới — đánh quái vật" 100% · ≥2 style · game tổ hợp · góp ý/báo lỗi) · **màn NGANG trước** (cấp 1–2 dùng iPad/PC) ·
  "lượt học thật" (≥5/10) là nền chung cho chuỗi/nhiệm vụ/game · bản đồ phiêu lưu: chủ đề = lục địa, chuyên đề = khu vực, dạng = màn, cụm = quái.
- **`spec-bo-tro.md` — ĐỌC BẮT BUỘC trước khi sửa luồng BỔ TRỢ (yếu · sau giờ · bù · đuổi · ôn thi).**
  **⭐⭐ Thùy chốt 03/12 — BỔ TRỢ THEO NGÀY (§0b — ĐÃ BUILD 03/12, mig `202612031826_bo_tro_ngay_*`; chỗ còn lệch ở §0b.8):** trưởng khối review TỪNG em mỗi ngày ở Hồ sơ học tập (em có hoạt động mới chưa kết luận = việc tồn) · chốt ở Hồ sơ, hiệu lực ngay, không qua duyệt · hệ đề xuất nhóm, người chốt tự chọn (không tick sẵn) · một hoạt động = em × môn × một lần chốt → một ca, **mức L thuộc hoạt động** · không trần, không hạn, không reset thứ Hai · em vắng ⇒ chờ xếp lại, chỉ Huỷ tay mới đóng · Danh sách bổ trợ = lá riêng 4 tab, tách khỏi Bù · Đuổi · Ôn thi · báo cáo tuần / KPI vẫn theo tuần. Hoạt động = dòng `bo_tro_de_xuat` đã duyệt còn mở (`dong_at is null`), trạng thái suy ở view `bt_hoat_dong_v`, ghi qua `fn_bt_chot` · `fn_bt_ket_luan` · `fn_bt_huy` (`src/lib/boTroNgay.ts`); luật tuần bên dưới là lịch sử, trái §0b thì §0b đúng. **Mig `202611231443` (buổi huỷ ⇒ đóng case, trái luật mới) đã GHI SỔ 03/12 mà KHÔNG chạy SQL** — sổ ghi "đã áp" nhưng DB không có trigger đó; đừng dựng lại. Mockup: `mockups/bo-tro-theo-ngay.html`.
  Thùy chốt 17/11 (viết lại, chỉ LOGIC — phần "theo tuần" bên dưới là hệ đang chạy):
  phát hiện theo nhóm yếu (luật đo ở `spec-mastery.md`) · mức **L1 sau giờ (TA) · L2 ca khối (TA) · L3 ca khối (giáo viên) · L4 ca khối (chuẩn bị kỹ + đổi giáo viên)** — L2–L4 xếp cùng một đường ·
  **KHÔNG còn trần** 70/20 · **đã BỎ Bổ trợ Hình và Khẩn cấp** · mức thuộc lượt chốt tuần (hết tuần về L0) · case không ghi "đạt/chưa đạt" (đọc từ mastery) · 1 tuần 1 lần, retest HOLD ·
  ca = luyện → test, trên app MCQ trước rồi trả lời ngắn, **in giấy = in được MỌI loại câu (Thùy 21/11, cả Hình)**, 📱 app / 📄 giấy · hệ gợi ý dạng, người dạy chủ động sửa · báo động GV/TA hiện theo tuần ở màn duyệt của trưởng khối. **§7.4 Đuổi CHƯA chốt** (chờ review).
  Xếp lịch / phòng / báo PH: `spec-van-hanh-trung-tam.md` §2, §3. Việc code/DB từ các quyết định trên chỉ làm khi có lệnh (§12.0).
- **`spec-lunar-cherry.md` — ĐỌC BẮT BUỘC trước khi sửa game gia đình Lunar Cherry** (BKGame/LunarCherry, repo riêng): Toán + Tiếng Anh (12 đảo, 6 chế độ theo kỹ năng, nói = máy nghe chấm rộng, kéo thả = nhìn rồi kéo, sticker, truyện, Thỏ Talking Tom), deploy Vercel, luật commit email.
- **⭐⭐ `spec-giai-bai.md` — LUẬT DUY NHẤT cho MỌI việc đưa tài liệu vào kho: phân dạng · giải · kiểm · ghi (Thùy chốt 15/11, thay toàn bộ luật cũ).**
  ĐỌC TRƯỚC khi giải / nhập bài / giải đề cho BẤT KỲ khối, phần kiến thức nào (Đại · Hình · Hình giải tích), kể cả lệnh `/nhap-kho`, `/nhap-de-thi`.
  Phần A luật chung · Phần B luật từng khối × phần kiến thức · Phần C dây chuyền (phân dạng TRƯỚC rồi giải · **phân dạng đọc SỔ PHÂN DẠNG `kho-rules/dai/so-phan-dang/k<khối>/`, hai bước chủ đề → dạng, không đọc nguyên văn bản đồ (Thùy 07/12; viết / giữ sổ: `spec-ban-do-toan.md` §3.4b)** · Sonnet giải, Opus kiểm một phần ·
  **⭐⭐ QUY TRÌNH 3 BƯỚC cho tài liệu ở Kho đề thi (Thùy 11/12, `spec-giai-bai.md` §C0): (1) Claude chỉ đưa ĐỀ BÀI vào kho — không giải, không đáp án, không phân dạng (`dung-de-tu-soan.mjs --chi-de`) · (2) nhân sự gắn ⭐ Standard · (3) Claude chỉ giải đề ⭐ khi Thùy ra lệnh — mặc định KHÔNG viết Hướng dẫn (chỉ khi có người yêu cầu), chia `Bước N:` có tiêu đề CHỈ cho câu Hình ý khó (thường ý c) và Đại nâng cao (bài cuối đề thi, bài nâng cao đề cương) — §A6c.** ·
  **⭐ LUỒNG NHẬP CHÍNH (Thùy 08/12, thay làn "tự vào kho" 18/11): đưa tài liệu vào → giải theo spec và ghi DB ở trạng thái CHỜ DUYỆT (`da_duyet = false`) → máy chỉ ĐỀ XUẤT dạng (chắc một dạng · phân vân hai dạng `dang2=` · để trống) → người duyệt (chỉ trưởng khối đúng khối) bấm Duyệt thì câu mới vào kho chính thức — §C6. Áp cho MỌI tài liệu nhập (đề thi · đề cương · sách · ảnh · bài học Hình · bài lẻ); điều phối KHÔNG chạy bước gán dạng / tự duyệt nào (`bdm-b3-duyet-cao`, `gan-bdm-nhom`, `tu-duyet`, `--duyet-ai`…) trừ khi Thùy ra lệnh riêng cho một lô. Clone (§C13) chưa đổi: Claude kiểm rồi tự duyệt** · báo sai Claude tự đọc + tự sửa, người hậu kiểm · lô mẫu một lần mỗi khối × loại kì · sổ tình trạng toanmath `TINH-TRANG.md` cập nhật sau mỗi việc) ·
  **⭐ Hình K7 · K8 · K9 (Thùy 07/12): lời giải theo KHUÔN BƯỚC `spec-giai-bai.md` §A6b — Phần 1 card + Phần 2 chia `Bước N: <đích>` + `Vậy …`, mỗi ý MỘT hình riêng (hình lời giải hiện góc phải), thay Sơ đồ tư duy; áp mọi đường vào kho kể cả đề thi / đề cương.**
  Phần D sổ sai lầm hậu kiểm · **Phần E duyệt trên ERP + quét / rà kho (không phát cho trạm giải)**. Sửa Phần A / C / mục khối là ĐỔI MÃ `luat:` — gom sửa một lượt, không sửa lắt nhắt khi có tệp soạn dở. **Luật mới, sai lầm mới chỉ ghi vào file này**, không mở file luật thứ hai, không viết brief luật theo lô.
- **⭐ Thùy 08/12 — DUYỆT VÀO KHO BẰNG TAY, chỗ duyệt chính = màn đề ở Kho đề thi (`spec-kho-cau-hoi.md` §18 — luật chốt; D0–D2 ĐÃ build 08/12 cho câu Đại + Hình giải tích; **câu Hình duyệt được từ tối 08/12 — chọn Hình học → bài học hoặc Hình luyện → mô hình, §18.6, mig `202612081808`**; D3 còn một phần, D4–D5 chưa; mockup `mockups/duyet-vao-kho-tu-de-thi.html`):** nguồn chính của kho = đề thi · đề cương · tài liệu ở Kho đề thi · mỗi câu Claude đề xuất dạng (chắc 1 dạng ⇒ hiện sẵn · phân vân 2 dạng ⇒ hiện cả hai · không biết ⇒ để trống), người chọn kho đích (trên lớp · bài tập · test) + nhãn (⭐ Standard…) rồi bấm Duyệt ⇒ câu vào thẳng kho đó. **Không câu nào của tài liệu nhập còn tự vào kho: phiên giải / nhập chỉ ghi câu chờ duyệt + ĐỀ XUẤT dạng, KHÔNG chạy bước "gán thẳng dạng mức cao"** (luật: `spec-giai-bai.md` §C6, Phần A / C đã sửa 08/12; **đã làm 08/12: câu Đúng/Sai chỉ ghi ĐỀ XUẤT chủ đề vào bảng chung `bdm_ds_de_xuat` (mig `202612081722`) — không còn tự duyệt lúc ghi · cổng đọc `dang2=`, script ghi ứng viên thứ hai**; còn lệch — script tự duyệt, trigger tự duyệt, màn Duyệt lời giải AI — ở `spec-giai-bai.md` §C10 #23, chờ lệnh). Đề thi + đề cương không kẻ dòng và không có ô đặt dòng (đã làm 08/12, `spec-builder.md` §8.2).
- **⭐ Thùy 09/12 — ĐỀ ⭐ STANDARD ở Kho đề thi (`spec-kho-cau-hoi.md` §19, ĐÃ BUILD — mig `202612091536` + `202612091543`):** ⭐ là dấu của ĐỀ (bảng `tai_lieu_tag`, khác ⭐ của câu ở `kho_cau_tag`), trưởng khối đúng khối gắn / gỡ, đề ⭐ nằm trên đầu danh sách + lọc được. **Claude CHỈ chạy đề xuất dạng cho câu của đề ⭐, và chỉ khi Thùy ra lệnh theo khối:** `scripts/kho/so-phan-dang/xuat-de-thi.mjs <khối> <lô> --standard` → hai bước sổ phân dạng → `scripts/kho/so-phan-dang/nap-de-xuat.mjs` (chỉ ghi ĐỀ XUẤT: chắc một dạng · phân vân hai dạng · để trống; không gán, không duyệt). Không dùng `bdm-b3-ghi-de-xuat.mjs` / `bdm-b3-nap-de-xuat.mjs` cho lượt này (luồng cũ, mức cao gán thẳng).
- **⭐ Thùy 09/12 — CÂU TRÙNG giữa các đề (`spec-kho-cau-hoi.md` §20, ĐÃ BUILD — mig `202612092059`):** một bài nằm ở nhiều đề cương / đề thi ⇒ Claude **kiểm trùng TRƯỚC khi đề xuất dạng** (`scripts/kho/trung/kiem-trung.mjs <khối> <lượt> --standard` → trạm Sonnet đọc cặp nghi theo `brief-nghi.md` → `--nap-nghi`). Câu trùng gom thành NHÓM ở `kho_cau_trung`; nhóm đã có bản ở kho ⇒ thẻ hiện "✓ Câu này đã có trong kho", không duyệt lại; chưa có ⇒ duyệt một bản là đủ. Không xoá câu, không sửa đề; không chắc ⇒ không trùng; người bấm "Không phải trùng" thì máy không đánh dấu lại.
- **`spec-kho-cau-hoi.md` — ĐỌC trước khi đụng KHO CÂU: một câu gồm gì · vào kho · MCQ · điền ô · clone · báo sai · nhập kho từ ảnh / tài liệu / đề thi · quy chuẩn hiển thị · vẽ lại hình** (Thùy chốt 17/11, thay `spec-mcq-form` · `spec-mcq-quy-trinh-sinh` · `spec-mcq-tung-phan` · `spec-dien-o` · `spec-clone-ai`).
  Luật giải / phân dạng / kiểm / trình bày vẫn DUY NHẤT ở `spec-giai-bai.md` — spec kho giữ quy trình + công cụ + dữ liệu.
  **MCQ là form THÊM** (bảng `*_cau_form_tn`), không đổ `lua_chon` vào câu gốc. **Bổ trợ (yếu · bù · đuổi) trên app: MCQ TRƯỚC; cả dạng 0 MCQ ⇒ câu TRẢ LỜI NGẮN có đáp án (kho chuẩn), mọi mức độ**
  (CEO 10/10) — điều kiện chọn câu DUY NHẤT `_kho_dk_mcq_sql(cautbl)`, áp ở `_btyeu_chon_cau` và `tu_luyen_chu_de_sinh` (`bu_luyen`/`bu_test`); luồng bổ trợ mới PHẢI đi qua 2 hàm này (spec-bo-tro.md §4).
  Điền ô Đại ĐÓNG BĂNG (17/11) — điền ô chỉ còn ở Hình chứng minh. Việc DB/app từ Q1–Q13 (§8) chỉ làm khi có lệnh.
- **`spec-khtn-du-hanh.md` — ĐỌC trước khi sửa/làm bài KHTN dạng thế giới 3D** (thư mục `khtn-site/`, CEO chốt 29/09): 2 kiểu bài du hành / tương tác ·
  nhịp trạm (phim lời dẫn → giao việc quan sát → bay tự do → trả lời lúc nào cũng được) · trạm luyện tập bộ 6 câu + hoạt cảnh theo đáp án ·
  KHÔNG lộ đáp án trước khi trả lời · ngôn ngữ hình ion/cộng hoá trị · chưa đo, web riêng deploy tay. Bài đã có: Liên kết hoá học (KHTN 7).
- **`spec-toan-du-hanh.md` — ĐỌC trước khi sửa/làm bài Toán dạng du hành** (thư mục `toan-site/`, Thùy chốt 09/10): 3D chỉ ở đoạn bay, hình phẳng
  nằm trên tấm bảng, máy quay VUÔNG GÓC tấm bảng lúc HS so hình · tam giác lệch hẳn (cấm cân/gần cân) · ký hiệu 3 mức GV đổi được · học = cả lớp
  nhìn TV, iPad chỉ cho mini game đội · trạm luyện = chuỗi câu trên cùng tấm bảng, có nút Đáp án (GV) · chưa đo, site riêng toan.bkacademy.edu.vn.
  Đã có: bài Tam giác bằng nhau 10 trạm (định nghĩa · c.c.c · trình bày 5 dòng) + mini game đội TV–iPad `thi-doi.html` (5 phiên × 10 câu).
- **`spec-day-hinh-3d.md` — ĐỌC trước khi dựng mô hình 3D cho BÀI TẬP Toán** (thư mục `toan-site/the-tich/`; Thùy mở 09/10, chốt 10/10): khác khuôn du hành (không trạm/bay) ·
  **công thức chữ trước, thay số sau** · **cắt lát chỉ cho bài thiết diện; bài tròn xoay chia miền rồi lắp thẳng công thức** · **bài tròn xoay = MỘT trang chuyên đề `tron-xoay.html`,
  thêm bài = thêm một mục dữ liệu vào `tron-xoay-bai.js`** (địa chỉ cố định `?bai=<id>`, `&nhung=1` để sau gắn vào bài giải trên app HS) · khung chung `khung.js` + `khung.css` ·
  làm bài mới: đọc Phần A + Phần S (sổ tay, có phiếu cho các bài còn lại). Đã có những bài nào: `docs/hinh-3d/so-theo-doi.md`.
- Trigger tự duyệt `_bdm_tu_duyet_sau_gan` (mig 202611051930, Thùy 05/11): gán dạng mức cao nguon 'ai' + có đáp án ⇒ `da_duyet=true` — **trigger CÒN trong DB nhưng từ 08/12 luồng nhập tài liệu KHÔNG được dựa vào nó nữa (`spec-giai-bai.md` §C6: dây chuyền không ghi dòng gán nguồn `ai`); chỉ đường clone còn chạm tới; gỡ / thu hẹp chờ lệnh (§C10 #23)**. **Từ 21/11 DB đã có: lô mẫu (`kho_lo_mau`, trigger bỏ qua lô chờ duyệt mẫu) · khoá duyệt = trưởng khối đúng khối (`fn_kho_duyet_cau*`) · nút 🚩 báo sai mọi câu trong kho (`fn_kho_bao_sai`, trưởng khối sửa/xoá phải báo trước, nối `kho_nhan_xet` của Claude; `scripts/kho/bao-sai.mjs` đưa vào Phần D) · công cụ đo tỉ lệ lọt `scripts/kho/do-lot.mjs`; bảng ĐƯỜNG VÀO KHO ở §C6.** Còn nợ ở §C10: lịch đo tỉ lệ lọt, lịch Claude xử báo sai (cả báo của học sinh), quy trình rà đáp án kho (Phần E4 — chưa thiết kế).
- **`spec-so-tay-kien-thuc.md` — ĐỌC trước khi làm SỔ TAY KIẾN THỨC cho bất kỳ khối nào** (**sổ tay + sách bài tập Đại 6, 7, 8, 9 học kì 2 đang làm dở: đọc §2c trước — Thùy duyệt lần 1 ngày 19/12, đang chờ phản biện, chưa ghi kho, chưa giải**) (Thùy 07/12, từ sổ tay HK1 Toán 9): cấu trúc Phần/Mục, Đại–Hình đếm câu riêng · quy trình md → HTML (Thùy duyệt) → PDF → ghi ERP khi Thùy nói "ghi" · lời giải 3 Bước (PT/BPT/tối ưu), một câu một dòng, một suy ra một dòng, ngắt trước dấu bằng · mỗi câu Hình một hình vẽ bằng code · công cụ đang gắn cứng K9, khối thứ hai ⇒ tách `scripts/so-tay/` · **§2b quy trình làm sổ tay + sách bài tập ĐẠI SỐ một học kì, theo bốn tầng bản đồ, nguồn chỉ đề Hà Nội (Thùy 19/12)** · **§5b logic trình bày chung MỌI sổ tay, kể cả sổ tay bài tập (Thùy 17/12): tài liệu để đọc ⇒ không dòng kẻ / dòng chấm, builder không ô đặt dòng, không ô họ tên / điểm (tên chỉ ở bìa), mặc định đề + lời giải.**
- **`spec-builder.md` — ĐỌC BẮT BUỘC trước khi sửa BUILDER · GIÁO TRÌNH · ET · MT · BTVN · CHUYÊN ĐỀ · KHO ĐỀ THI · IN · phát hành bài lên app** (Thùy chốt 17/11): màn có danh sách câu PHẢI dùng lại module sẵn (`KhoiCau`/`CfgCau`/`CheDoHinhBtn`/`AnhMmCtl`/`MaCau`…) · bài trên app đúng thứ tự như giấy, KHÔNG xáo, phân biệt bằng mã đề · **mỗi buổi một ET** (unique index DB) · chống lặp không cấm, gợi ý tránh tài liệu buổi gần nhất · mã đề theo luật mới, ưu tiên clone · cấm xoá cứng câu đang được tài liệu trỏ (trigger DB) · loại tài liệu / loại phần có CHECK (thêm loại ⇒ migration nới CHECK).
- **⭐ `spec-in-tai-lieu.md` — ĐỌC BẮT BUỘC trước khi sửa BẤT KỲ màn in / bản in nào** (`*PrintView.tsx`, `HinhLuyenIn`, phiếu giấy, trang in tự viết) hoặc xử lý báo lỗi "trang trắng · tự sang trang · mất câu · chỉ in được trang 1" (gom 16/12): bộ máy paged.js · **LUẬT KHỐI NGUYÊN TỬ** (khối không-xé chỉ chứa phần ngắn — đề; không chứa lời giải GV / dòng kẻ) · không hộp bọc lồng (Fragment) · không `overflow:hidden` · không grid/column-count/table · hậu kỳ tự chữa · luật từng loại tài liệu · trang in tự viết (portal, cấm `visibility:hidden`) · đổi khuôn in ⇒ dựng lại link cả loại · **kiểm bằng PDF thật, không bằng đọc code** · danh mục lỗi in đã trả giá. Luật in mới chỉ ghi ở file này.
- **⭐⭐ `spec-hinh.md` — ĐỌC BẮT BUỘC trước khi đụng BẤT CỨ THỨ GÌ của HÌNH: kho · bài học · mô hình · bài nhiều ý · đánh giá · giáo trình / ET / MT / BTVN Hình · bổ trợ mô hình · duyệt câu Hình (Thùy 18/12: *"Về sau mọi thứ liên quan đến Hình đều ở bên này"*).** Luật Hình mới chỉ ghi ở đó; ngoại lệ duy nhất: luật giải / trình bày / vẽ hình ở `spec-giai-bai.md` (máy `cat-luat.mjs` cắt từ file đó).
  Phần A = kiến trúc MỚI, **chưa build**: **MỘT kho bài tập — ⭐⭐ luật số 0 (§A3): một bài toán là DUY NHẤT, một bản gốc một mã, hiện ở nhiều chỗ nhờ nhãn, CẤM chép bài** · **⭐ chủ đề Hình có BA phần (Thùy 19/12, §A4): bài học = để dạy, không có điểm riêng · dạng bài hình = việc cần làm + kiến thức dùng · mô hình → nhóm bài; bài tập giao lúc dạy bài học vẫn lấy ở kho chung và tính theo dạng + nhóm bài; KHÔNG dùng tên "Hình học" / "Hình luyện" cho kiến trúc mới, hai tên đó là hai kho cũ** · từng ý mang HAI nhãn: nhóm bài VÀ dạng bài hình (luôn viết đủ "dạng bài hình") · đánh giá Hình tách khỏi Đại, hai bảng nhóm bài / dạng bài hình tính riêng trên cùng một bài làm, đọc chéo để biết em hổng nhóm bài hay hổng kiến thức; mô hình chỉ gom (§A7) · **bổ trợ Hình tách riêng khỏi Đại, chỉ chung phần xếp lịch / phòng / điểm danh (§A7b)** · mô hình = chuỗi nhóm bài, là phần LÝ THUYẾT in cho học sinh, không có bài lẻ; kho bài tập để luyện (§A5b)** · giáo viên tự chọn số ý. Mục 📝 là đề xuất, chờ Thùy ở §A12. Phần B–E = hệ ĐANG CHẠY, vẫn là luật tới khi từng đợt §A10 xong (bảng thay thế §A11).
- **`spec-ban-do-toan.md` — ĐỌC BẮT BUỘC trước khi đụng BẢN ĐỒ TOÁN Đại · Giải tích (Hình ⇒ `spec-hinh.md`)** (Thùy chốt 17/11, thay `spec-ban-do-4-tang` · `spec-ban-do-k12` · `spec-hinh-cay-nhanh` · `spec-hinh-luyen` · `spec-kho-hinh-v3` · phần thẻ của `spec-format-noidung`): 4 tầng chủ đề → chuyên đề → nhóm → dạng, mã bất biến, số hiển thị suy ra · thẻ lý thuyết `##ĐN/ĐL/TC/CY/PP/VD` (lý thuyết KHÔNG chứa ví dụ) · việc chờ lệnh §12b.
- **`spec-che-do-game.md` — ĐỌC BẮT BUỘC trước khi làm BẤT KỲ chế độ game học nào (mọi môn)** (Thùy chốt 03/10): 6 chế độ giữ nguyên, chỉ đổi content ·
  Luyện tập = Tự luyện · Thử thách = Tournament với bot (giữ luật, có Rank) · Tháp tổng + tháp chủ đề × Sinh tồn / Vô tận Normal / Hard (xếp hạng thuần) ·
  sai = khoá cả câu · phạm vi = dạng em đã học · câu nhanh/dài đo bằng thời gian làm thật · câu trả lời game ghi lại nhưng CHƯA tính mastery.
- **`spec-dang-ky-test.md` — ĐỌC trước khi sửa luồng ĐĂNG KÝ LỊCH TEST** (Thùy chốt 15/10): Lộc dựng khung tuần · PH chọn lớp/trường/môn, mỗi môn 1 ca + giờ bắt đầu, hệ báo giờ xong ·
  hẹn `dang_ky_test` ≠ `ca_test` (ca sinh lúc em có mặt) · web gọi Edge Function `dang-ky-test`, Lộc nhập thay cùng hàm ghi `_ts_dang_ky_test`.
- **`spec-van-hanh-trung-tam.md` — ĐỌC BẮT BUỘC trước khi sửa TKB · buổi · ĐIỂM DANH · phòng + Lịch phòng · XẾP LỊCH BỔ TRỢ (lịch khối, đơn vị, suất) + báo PH · đăng ký test · HỌC PHÍ (quy trình thu) · thu chi · sự kiện · tủ quà · việc OPS** (Thùy chốt 17/11): L2–L4 mỗi em 2 đơn vị, L3/L4 chỉ vào ca của giáo viên · suất theo bậc lớp em · lịch khối bắt buộc có phòng, Lộc chốt trước 12:00 thứ Hai · điểm danh chỉ người có quyền ghi + ghi vết mọi lần đổi · học phí hạn 7 ngày sau báo lần 1 · hoá đơn đã có lần thu KHÔNG huỷ chốt · việc OPS chưa duyệt tự đạt sau 7 ngày · mọi "việc của Lộc" là invariant, không bảng tasks. §5 Học phí dựng từ hàm đang chạy (chưa có spec gốc).
- **`spec-app-ph.md` — ĐỌC BẮT BUỘC trước khi sửa APP PHỤ HUYNH (repo riêng `bkdemy-ph-app`, DB riêng, đọc ERP qua FDW) hoặc BÁO CÁO HỌC KÌ / BÁO CÁO THÁNG gửi phụ huynh** (Thùy chốt 18/11): điểm từng buổi hiện cho PH NGAY khi TA nhập · tab Cả lớp hiện hết · báo cáo học kì: giáo viên nhập → trưởng khối công bố → quản trị bật app; **phần Đánh giá CHỈ tính bài TEST** · báo cáo tháng vẫn làm, đã công bố thì hiện trên app · ô "Lịch của con" 14 ngày (buổi học + mọi ca bổ trợ) · học phí hiện hạn 7 ngày + số còn lại, QR đúng số còn lại · tắt tin đẩy 20:00 · mật khẩu đầu = mã riêng từng PH (bỏ `123456`) · không làm màn "nhóm yếu" cho PH. **Đổi quyền role `fdw_bkdemy_web` / `ph_nop` / `web_lead_writer` phải đo trên DB ĐÍCH (app PH) trước — thu nhầm là app chết im lặng** (§1).
- **`spec-cham-soc-ph.md` — ĐỌC BẮT BUỘC trước khi đụng `scripts/zalo/` hoặc bảng / hàm `zl_*` (nghe nhóm Zalo phụ huynh, 19/12):** bản thử CHỈ ĐỌC 3–5 nhóm bằng nick phụ · không có đường gửi tin, chỉ `zalo.mjs` được import `zca-js` · nhóm mặc định tắt, không ghi chat riêng · "chưa trả lời" = invariant · Claude đọc với 0 công cụ. Giai đoạn 2–3 (kế hoạch chăm sóc, trả lời phụ huynh) CHƯA duyệt.
- **`spec-luong-gay.md` — ĐỌC BẮT BUỘC trước khi đụng LƯƠNG hoặc GẬY** (Thùy chốt 17/11): **gậy KHÔNG trừ vào lương — tiền phạt gậy (20.000đ / gậy) ghi SỔ PHẠT RIÊNG**; song song mỗi gậy −50 điểm hiệu suất; gỡ bằng hoạt động · chấm muộn ⇒ gậy, không cắt tiền phần BTVN · lương TA = công thức 12/10 (mức lớp × 40 trợ giảng / 20 BTVN / 40 bổ trợ, chỉ tiêu 8 giờ × số lớp), tính ở DB · đơn giá việc ngoài gói đặt trên app · giáo viên khung lương cứng, riêng 3 GV tiểu học theo buổi (thang 09/10) · GV full-time / trưởng khối không có tiền bổ trợ · chốt tháng: ngày 1–3 trưởng khối, ngày 4 chốt gậy, ngày 5 chốt lương · TA thấy MỘT bảng lương realtime. Code: công thức lương TA còn trừ phạt gậy (phải gỡ) và sổ gậy còn mở quyền ghi — §9.0b, chờ lệnh.
- **`spec-tro-giang.md` — ĐỌC BẮT BUỘC trước khi sửa việc của TA: chấm ET / MT / BTVN + QUY TẮC CHẤM (§3.7) · chấm BTVN bằng máy (người bấm chạy, đang thử) · TA trong ca bổ trợ · chấm công · hiệu suất · bot Telegram · app TA** (Thùy chốt 17/11): em có mặt mà không có bài ⇒ "Mất bài" (không tính mastery) ≠ "Không làm" (Sai) · hạn chấm BTVN 2 giờ trước buổi kế, buổi kế T7/CN ⇒ 23:59 hôm trước · bỏ 6 nút mã lỗi · TA thấy MỘT bảng lương realtime (đã làm – được duyệt – gậy) · trưởng khối duyệt công trong 48 giờ · L1/L2 TA hoặc GV kiêm TA dạy, L3/L4 bắt buộc giáo viên · báo sai không còn là việc của TA (Claude tự xử, người hậu kiểm) · bot Telegram: bản tin 08:00 mỗi TA một tin, webhook ghi mọi tin ngay (Telegram chỉ giữ 24h), danh tính = `tg_user_id` nối mã 1 lần.
- **`spec-quan-ly-chat-luong.md` — ĐỌC BẮT BUỘC trước khi sửa PHÂN QUYỀN (ghế · phạm vi môn × khối · ai quyết / duyệt / hậu kiểm) · Phòng làm việc trưởng khối · PHIÊN CLAUDE (`claude_phien*`, `scripts/phien/`) · tab 🤖 TRỢ LÝ + báo cáo · KPI trưởng khối** (Thùy chốt 17/11, thay `spec-truong-khoi` · `spec-phong-truong-khoi` · `SPEC-troly-nhansu`):
  phạm vi = bảng PHÂN CÔNG (môn × khối) sửa trên màn, cấm uuid cứng, một hàm `fn_pham_vi_cua_toi` · trưởng khối đề xuất / quyết, **quản lý môn = trưởng bộ môn (MỘT vai, một người mỗi môn)** duyệt, Trang hậu kiểm MẪU ~1/5 (gậy · công TA · báo sai) · **Phó khối chỉ soạn nháp** · Văn gác lại, không xét ô Văn ·
  số đầu tuần do MÁY chụp 00:00 thứ Hai (không còn nút Chốt tuần) · KPI TẠM = số em yếu + số nhóm yếu (sẽ viết kỹ hơn) · **báo sai: Claude tự đọc và tự sửa, người chỉ nhận báo cáo + hậu kiểm, không có bước duyệt (Thùy 18/11)** · báo cáo học kì: **TRƯỞNG KHỐI công bố**, quản trị bật app PH ·
  phiên Claude: mỗi việc một phiên theo loại, bot chạy máy Thùy, **một khối mở được nhiều phiên, CÓ lệnh xoá (Claude hỏi trước khi xoá)** — luật 01/11 "một phiên sửa · không lệnh xoá" đã gỡ 05/11 · trợ lý: báo cáo là chính, chỉ 3 tài khoản hỏi, ngưỡng = "thường đạt" 8 tuần, không realtime, thêm chỉ số = thêm 1 dòng `_troly_tuan_danh_muc()`; kiểm bằng `scripts/check-troly-cong-cu.mjs` rồi mở trên app bằng phiên đăng nhập thật.
- **⭐ `spec-van-hanh-tuan.md` — ĐỌC BẮT BUỘC trước khi build/sửa BẤT KỲ việc chạy theo nhịp TUẦN** (Thùy gộp 16/11 "ghi chung vào 1 spec — Vận hành hàng tuần";
  luật vận hành tuần MỚI chỉ ghi ở đây): §1 nhịp tuần (T6 họp điền Giáo trình tuần → trưởng bộ môn duyệt · CN 24:00 máy chụp sổ · chiều T2 chốt bổ trợ + công bố
  mục tiêu tuần + nộp Báo cáo tuần · T2–T3 duyệt báo cáo, chiếu TV) · §2 luật chung (nhãn môn, phạm vi, sổ bất biến, việc tồn = invariant, tên "Giáo trình <lớp>" +
  thẻ nhánh, 1 giáo trình = 1 lớp) · **§4.0 Tổng kết tuần TỰ ĐỘNG (Thùy 08/12, đã build — mig `202612081628` + `202612081631`, áp từ tuần 07/12): 00:00 thứ Hai máy chốt sổ kết quả tuần cho MỌI em theo thực tế, tự lên app HS + PH, không phụ thuộc nút Công bố** · §3 **Giáo trình tuần** (ca TKB ⇄ buổi builder 1-1, khung chỉ ở builder, buổi kế tiếp theo giáo trình người chọn — hệ KHÔNG
  đoán Đại/Hình cho ca, trigger theo ngày dạy) · §4 Mục tiêu tuần (luật nghiệp vụ) · §5 **Báo cáo tuần** (gộp trọn) · §8 việc chờ Thùy (hạn H1/H2…).
- **`spec-muc-tieu-tuan.md` — ĐÃ GỘP HẲN vào `spec-van-hanh-tuan.md` 17/11, file cũ ở `_luu-tru/`** (luật Mục tiêu tuần: §4.1–§4.6 · kỹ thuật: §4.7, nhãn "(cũ §x)" = số mục file cũ).

## Worktree tạm để commit/push (Thùy chốt 07/11 — máy đầy vì nó)
Mỗi worktree là nguyên một bản repo **~1.3 GB**. 04–06/11 các phiên tạo `wt-push`, `wt-push2`…`wt-push7`, `wt-et`, `wt-handoff`… trong scratchpad
để push khi checkout chính có file phiên khác sửa dở, push xong **bỏ lại** ⇒ 11 bản = **~14 GB trong 3 ngày**, ổ C còn 9 GB.
- **Ưu tiên KHÔNG tạo worktree:** commit đúng file của mình ngay trong checkout chính (stage + commit 1 lệnh, kiểm danh sách đã stage — xem memory "nhiều phiên song song").
- **Bắt buộc phải tạo ⇒ một worktree, dùng lại suốt phiên** (đưa về `origin/main` bằng `git checkout --detach origin/main` trước mỗi lượt) — **cấm** đẻ `wt-push2`, `wt-push3`… mỗi lần push.
- **Push xong và đã kiểm `git status -sb` ⇒ gỡ ngay** bằng `git worktree remove <đường dẫn>` (đường dẫn quá dài: robocopy thư mục rỗng `/MIR` rồi `git worktree prune`).
  Đây là ngoại lệ của Luật xoá bên dưới, **không cần hỏi**, chỉ khi đủ cả 3: worktree do **chính phiên này** tạo · `git status --porcelain` rỗng · `git rev-list origin/main..HEAD` = 0. Thiếu một điều kiện ⇒ hỏi như thường.
- Không bao giờ gỡ worktree của phiên khác đang chạy (thư mục vừa đổi trong vài giờ, hoặc còn file đang sửa).

## Luật xoá (bắt buộc)
Trước khi XOÁ bất cứ gì — xoá file, drop/alter/delete bảng/cột/dòng DB,
hay lệnh git phá lịch sử (reset --hard, push -f, branch -D, clean) — DỪNG lại:
(1) liệt kê CHÍNH XÁC cái gì sẽ mất,
(2) nói VÌ SAO cần xoá,
(3) chờ tao gật rõ ràng rồi mới làm.
Không gộp xoá vào bước lớn hơn. Không xoá "cho gọn". Chưa chắc thì hỏi, đừng xoá.