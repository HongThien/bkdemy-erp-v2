# spec-kho-cau-hoi.md — KHO CÂU HỎI: đưa câu vào kho (ảnh · tài liệu · đề thi) · clone · quy chuẩn hiển thị · vẽ lại hình · một câu gồm gì · trắc nghiệm · điền ô · báo sai (spec #3 của bộ 20 spec)

> **Trạng thái: THÙY CHỐT 17/11/2026** ("Chốt theo đề xuất" Q1–Q13, bảng cuối §8). Spec này là nguồn đúng; nguồn đã gộp trọn chuyển `_luu-tru/` (còn ở gốc: `spec-kho-chuan.md` phần quy trình duyệt → chờ #5 · `spec-de-thi.md` đã lưu trữ 17/11 (phần màn → `spec-builder.md` §8)).
> **Gộp từ:** `spec-mcq-form.md` · `spec-mcq-quy-trinh-sinh.md` · `spec-mcq-tung-phan.md` · `spec-dien-o.md` · `spec-clone-ai.md` · `spec-kho-chuan.md` (phần định nghĩa "câu vào kho") ·
> **lượt 2 (17/11, Thùy định lại phạm vi: "Cách nhập kho từ ảnh, cách nhập kho từ đề thi, clone kho, quy chuẩn hiển thị trong kho, vẽ lại hình của kho…"):**
> `spec-de-thi.md` (phần bóc câu + lưu cấu trúc đề) · `spec-format-noidung.md` (phần hiển thị câu / lời giải) · `.claude/commands/nhap-kho.md` · `.claude/commands/nhap-de-thi.md` (thao tác máy — giữ tại chỗ, spec này trỏ) · đầu tệp các script `scripts/anh/*` · `scripts/kho/*` · `scripts/nhap_kho.mjs`.
> Đọc thêm để trỏ (không chép): CLAUDE.md §1.5 · §1.6 · §2 (mã gốc bất biến, kho rác) · `spec-bo-tro.md` §1, §4–§6 · `spec-giai-bai.md` §A5, §A8, §A11, §A17, Phần B › Hình › "Vẽ hình", Phần C, Phần D.
> **Đối chiếu DB ngày 17/11/2026** (chỉ đọc: `information_schema`, `pg_get_functiondef`, `pg_trigger`, đếm dòng). Chỗ DB/code lệch spec cũ ⇒ không sửa, ghi ở §8.
> Nhãn **"CTO phân xử 17/11"** = các file cũ nói ngược nhau, Claude chọn theo quyết định mới nhất; Thùy sửa là thành luật của Thùy.
>
> **Ranh giới với `spec-giai-bai.md` (bắt buộc):** file đó là LUẬT DUY NHẤT về đọc đề · phân dạng · giải · kiểm · trình bày lời giải · khi nào vẽ lại và vẽ thế nào (`scripts/kho/cat-luat.mjs` cắt nó theo tiêu đề ⇒ không sửa, không chép).
> Spec này chỉ mô tả **QUY TRÌNH + CÔNG CỤ + DỮ LIỆU**: bước nào · lệnh nào · ghi bảng nào · ai duyệt · tệp trung gian ở đâu — và trỏ đúng mục luật khi cần.
>
> **Mục lục.** Phần I (nháp lượt 1): §0 Đích · §1 Một câu gồm gì · §2 Vào kho · §3 MCQ · §4 Điền ô · §5 Clone (mở rộng lượt 2) · §6 Báo sai · §7 Bảng & hàm · §8 Chờ Thùy · §9 Lịch sử.
> Phần II (lượt 2): §10 Nhập kho từ ảnh / tài liệu · §11 Nhập kho từ đề thi · §12 Quy chuẩn hiển thị · §13 Vẽ lại hình · **§19 Đề ⭐ Standard — đề ưu tiên dùng ở Kho đề thi, Claude chỉ đề xuất dạng cho đề ⭐ (Thùy 09/12)** · **§20 Câu TRÙNG giữa các đề — Claude kiểm trùng trước khi đề xuất dạng, thẻ hiện "Câu này đã có trong kho" (Thùy 09/12)** · **§14 Nhãn lọc động của kho (Thùy 23/11 — kho Hình)** · **§15 Chuyển câu giữa kho Đại số ↔ Hình giải tích (Thùy 01/12)** · **§16 Kho Test (Thùy 01/12 — luật chốt, CHƯA build)** · **§17 Tag ⭐ Standard · 🔁 Giải lại · 🖼 Vẽ lại hình + ⇄ Chuyển kho 3 kho (Thùy 05/12 — luật chốt; T1–T3 đã build 05–06/12, T4–T5 chưa)** · **§18 Duyệt câu vào kho BẰNG TAY ngay trong Kho đề thi (Thùy 08/12 — luật chốt; D0–D2 đã build 08/12 cho câu Đại + Hình giải tích, D3–D5 chưa)** · **⭐ luồng nhập chính 08/12: tài liệu vào → giải → ghi CHỜ DUYỆT → máy đề xuất dạng → người duyệt mới vào kho (§2, §10.1, §11, §18.1)**.
> (Giữ số mục lượt 1 vì §8 và chỗ khác đã trỏ theo số.)
>
> **Lượt 2 đã sửa ở Phần I:** tiêu đề · khối "Không thuộc" (nhập kho chuyển vào spec này, luật vẫn ở `spec-giai-bai`) · §5 thêm §5.0 ba đường clone + hợp nhất `spec-clone-ai` · §7 thêm dòng nhập kho / đề thi / hiển thị / hình, bỏ `clone-batch-lap.mjs` (không tồn tại) · §8 thêm L14–L22, Q8–Q13 · §9 thêm dòng quyết định của phần mới.

**Không thuộc spec này:** LUẬT đọc đề · phân dạng · giải · kiểm · trình bày · làn vào kho · vẽ hình ⇒ `spec-giai-bai.md` (ở đây chỉ quy trình + công cụ + dữ liệu) · bản đồ dạng / dạng bài / cụm, thẻ lý thuyết `##ĐL ĐN TC…` ⇒ spec #2 (`spec-ban-do-toan.md`) · builder · ET · MT · màn Kho đề thi / Duyệt đề / Giao đề / thi ⇒ spec #4 · đo mastery ⇒ `spec-mastery.md` · logic bổ trợ ⇒ `spec-bo-tro.md` (ở đây chỉ giữ luật **chọn câu**) · kho Tiếng Anh ⇒ `spec-anh-kho.md` (gác lại 17/11).

---

## 0. Đích

- Mỗi **câu** trong kho là một đối tượng có **một mã gốc bất biến**, mang đủ: đề · hình · đáp án · lời giải 2 phần · loại câu · nhãn nguồn · trạng thái kiểm / duyệt — để **bất kỳ màn nào** (app HS, ET, MT, bổ trợ, in giấy) lấy ra dùng mà không phải hỏi thêm.
- Từ một câu gốc sinh ra **các FORM** (hình thái) khác nhau **mà không sửa câu gốc**: trắc nghiệm 4 phương án (MCQ) · điền ô (trắc nghiệm từng phần) · (sau này) trả lời ngắn khoá cấu trúc, tự luận AI chấm. Câu gốc bất động; form là bản THÊM, có vòng duyệt riêng (**cửa 2**), chỉ nhận câu đã qua **cửa 1** (vào kho chuẩn).
- Phương án sai của mọi form **sinh từ một lỗi có tên** (rule) ⇒ HS chọn sai = hệ ghi được lỗi đó chắc 100% (CLAUDE §1.5 "chỉ gán lỗi khi chắc"), không cần người đoán.
- Mọi môn, mọi nhánh chạy **cùng một khuôn** (CLAUDE §1.6): khác nhau chỉ ở tên bảng (`<kho>_cau_hoi`, `<kho>_cau_form_tn`, `<kho>_mcq_rule`), dispatch qua registry `_kho_cau_tbl` / `_kho_form_tn_tbl` / `_kho_form_dien_tbl`.

## 1. Một câu trong kho gồm gì

Bảng câu theo kho: `dai_cau_hoi` (Đại) · `hgt_cau_hoi` (Hình giải tích) · `hinh_hoc_cau_hoi` (Hình — mô hình bài–ý) · `khtn_cau_hoi` · `vatly_cau_hoi` · `hoahoc_cau_hoi` · `tsa_cau_hoi` · `anh_cau_hoi`.
Bản xem gộp: view `v_kho_cau_hoi` · `bdm_cau_hoi` (câu theo dạng bài bản đồ mới) · `bdm_cau_form_tn`. Cột `kho` = hằng của bảng (CHECK `kho = 'dai'`…), dùng để gộp khuôn (CLAUDE §1.6 "chung trong cùng khuôn").

| Nhóm | Cột | Luật |
|---|---|---|
| **Mã gốc** | `ma_cau` (PK) | Cấp **một lần lúc INSERT**, không bao giờ đổi (CLAUDE §2). Đã dò 17/11: **không hàm nào `UPDATE … set ma_cau`**. Cách cấp hiện nay: Đại · HGT · KHTN = **mã dạng lúc sinh + STT 3 chữ số** (script `_kho_insert.mjs` khoá advisory theo dạng; client `nextCauSeq` ở `src/lib/kho/api.ts`); Hình = DB cấp `HHC` + `hinh_hoc_cau_seq`. Mặc định DB `DC…`/`GC…` + sequence hầu như không dùng (6 câu Đại, 60 câu HGT). **Tiền tố mã không được tin** để suy dạng / khối (câu đổi dạng giữ mã cũ). STT lấy max trên cả câu đã vào rác ⇒ mã đã xoá không cấp lại. |
| **Đề** | `noi_dung` · `lua_chon` (jsonb, mảng 4 chuỗi khi TN gốc) · `menh_de` (jsonb, câu Đúng/Sai; đồng bộ sang `<kho>_cau_menh_de` bằng trigger `_trg_sync_*_menh_de`) | Trình bày theo `spec-giai-bai` §A5, §A18. TN: `noi_dung` chỉ đề dẫn, phương án chỉ ở `lua_chon`. |
| **Hình** | `anh_de` · `anh_dap_an` | Nhãn nguồn hình (`kho_hinh_nguon`, `kho_hinh_lenh_ve`) ⇒ `spec-giai-bai` §C12. Câu có chữ "[hình" mà thiếu `anh_de` **không vào bài nào** (`_kho_dk_du_hinh_sql`). |
| **Đáp án** | `dap_an` (text) | TN = chữ A–D · TLN = kết quả cuối, biểu thức bọc `$…$` · Đ/S = theo từng mệnh đề. "Đủ đáp án" định nghĩa ở **một** hàm `_bdm_du_dap_an(loai, dap_an, menh_de, loi_giai)` (TN: `^[A-D]$` · TLN: khác rỗng · Đ/S: đủ 4 mệnh đề Đ/S · tự luận: có lời giải). |
| **Lời giải** | `loi_giai` | **Hai phần** `Phần 1. Hướng dẫn` + `Phần 2. Trình bày`; câu Hình chứng minh dùng Sơ đồ tư duy ⇒ `spec-giai-bai` §A5, §A6, §A18. Đề xuất AI chưa chốt nằm ở `loi_giai_ai` · `dap_an_ai` · `ai_model` · `ai_de_xuat_at`. |
| **Loại câu** | `loai_cau` | `trac_nghiem` · `tra_loi_ngan` · `tu_luan` · `dung_sai` (TSA thêm `keo_tha`). Hình mặc định `tu_luan`. ⚠ Không có CHECK (§8 L11). |
| **Dạng** | `dang_chinh` · `dang_ai_de_xuat` · `ma_cum` | `dang_chinh` = mã dạng **bản đồ cũ** (FK `<kho>_ban_do`), nay chủ yếu là chỗ lưu trữ — 47.605 câu Đại đang ở mã dạng chờ `…000000` (`_kho_la_dang_cho`). **Dạng bài bản đồ mới** gán ở `dai_bdm_gan_cau` / `hgt_bdm_gan_cau` / `khtn_bdm_gan_cau`… (Đ/S: `*_bdm_kho_ds` cấp chủ đề), bản chụp đọc nhanh `kho_cau_dang` (trigger `_trg_kho_cau_dang_cau`). Gán dạng là việc của spec #2; đo theo dạng HIỆN TẠI của câu là việc của `spec-mastery` §3. Hình: `dang_chinh` = `ma_bai` (FK `hinh_hoc_bai`), thêm `bai_y` · `nhan_y` · `cau_hoi_y` (đủ cả ba hoặc trống cả ba) · `mo_hinh_id` · `thu_tu`. |
| **Nguồn** | `nguon` (`le` · `clone` · `de_thi`) · `nguon_loai` (`kho_cu` · `tai_lieu` · `de_thi`, trigger tự điền, clone kế thừa từ gốc) · `ten_de_goc` · `nguon_giai` (`nguoi` · `ai`) · `giai_method` (`claude_code` · `ai_extract_solve` · `clone_doi_so` · null = cũ/Gemini) · `parent_ma_cau` + `clone_method` (§5) · `muc_cau` (KHTN 1–5) | Nhãn dây chuyền ghi thế nào ⇒ `spec-giai-bai` §C7. |
| **Kiểm** | `kiem_may` (`khop` · `nghi` · `khong_kiem_duoc`) · `kiem_may_boi` (`mcq-auto` · `claude_code` · `nguoi`) · `kiem_may_ghi` · `kiem_may_at` · `kiem_may_lo` (FK `kho_kiem_lo`) | AI/máy **chỉ được báo `nghi`, không được sửa đáp số kho**. `nghi` ⇒ rút khỏi HS ngay (§2). |
| **Duyệt** | `da_duyet` · `duyet_boi` · `duyet_at` · `duyet_nguon` (`nguoi` · `may` · `ai`) | Trigger `_kho_cau_duyet_nguon`: duyệt mà không ghi nguồn ⇒ `nguoi`; bỏ duyệt ⇒ xoá nguồn. Script máy/AI **phải** ghi `may`/`ai` tường minh. Câu ở dạng chờ không duyệt được (§2). |
| **Vào kho** | `kho_chuan` (generated) | §2. Hình thêm `rut_khoi_kho` (rút tay khỏi kho, 885 câu). |
| **Kho rác** | `xoa_at` | Xoá = `xoa_at = now()`, không DELETE (§6). |

**Vết bắt buộc (trigger, app không phải nhớ):** `kho_sua_log` (`_trg_log_kho_sua`: mỗi lần đổi đề · lựa chọn · mệnh đề · đáp án · lời giải · cụm · hình, kèm người, `da_duyet` trước đó) · `kho_doi_dang_log` (`_trg_log_doi_dang`) · `kho_cau_log` (`log_kho_cau`: vào rác / khôi phục / xoá vĩnh viễn). Bảng `hinh_hoc_cau_hoi` **không** có các trigger log này (§8 L11).

**Số đo 17/11** (câu chưa vào rác):

| Kho | Tổng (gồm rác) | Rác | `da_duyet` | `kho_chuan` | Clone (`parent_ma_cau`) | `nghi` | Form TN đã duyệt / chờ |
|---|---|---|---|---|---|---|---|
| Đại | 80.124 | 1.429 | 52.143 | 52.496 | 15.305 | 586 | 11.977 / 6.747 |
| HGT | 6.617 | 45 | 5.171 | 5.172 | 188 | 35 | 199 / 364 |
| Hình | 9.423 | 284 | 5.081 | 8.158 | 30 | 120 | 0 / 25 (§8 L5) |
| KHTN | 12.775 | 3.013 | 8.898 | 8.960 | 14 | 0 | 0 / 757 |
| Vật lý · Hoá học | 0 | — | — | — | — | — | bảng có, 0 dòng |

Loại câu Đại: TLN 28.934 · TN 28.280 · tự luận 16.626 · Đ/S 4.855. Nguồn duyệt Đại: `ai` 35.884 · `nguoi` 12.905 · `may` 3.354.

## 2. Vào kho / kho chuẩn

**Định nghĩa bằng HÀM, không bằng cờ tay** (spec-kho-chuan §1, mig `202609091448`):

```
kho_chuan = _kho_cau_chuan(da_duyet, kiem_may, created_at, giai_method)   -- cột generated ALWAYS
          = da_duyet
            OR (kiem_may <> 'nghi' AND giai_method <> 'claude_code' AND created_at < _kho_ngay_bat())   -- _kho_ngay_bat() = 08/09/2026 09:12
```

- **Câu mới** (sau ngày bật): chỉ vào kho khi `da_duyet = true`. Không ngoại lệ, không phân biệt đường vào.
- **Câu cũ**: tạm dùng tới khi được quét; máy/AI báo `nghi` ⇒ rút ngay; lời giải do Claude Code ghi mà chưa duyệt ⇒ không dùng. Còn **353 câu Đại + 1 câu HGT** đang "tạm dùng" (17/11). Quét xong ⇒ migration mới bỏ vế thứ hai, kho chuẩn = `da_duyet` thuần (§8 câu hỏi Q6).
- **Hình** đang dùng công thức RIÊNG `(not rut_khoi_kho) and (da_duyet or kiem_may <> 'nghi')` — không có mốc ngày bật ⇒ lệch, §8 L2.

**⭐ Luồng nhập chính (Thùy 08/12):** *đưa tài liệu vào → giải theo `spec-giai-bai` và ghi DB ở trạng thái CHỜ DUYỆT → máy ĐỀ XUẤT dạng để người duyệt → duyệt xong câu mới vào kho chính thức.*
"Chờ duyệt" = dòng thật trong bảng câu với `da_duyet = false` (chưa thuộc `kho_chuan`, không hàm chọn câu nào lấy); đề xuất dạng nằm ở `*_bdm_de_xuat` (dạng · mức · lý do · ứng viên thứ hai); "vào kho chính thức" = người duyệt bấm Duyệt ⇒ gán dạng + `da_duyet = true`. **Không đường nhập tài liệu nào được tự ký `da_duyet`** — luật: `spec-giai-bai` §C6 (bảng ĐƯỜNG VÀO KHO ở đó là bản gốc; bảng dưới chỉ nói đường nào ghi `duyet_nguon` gì).

**Các đường ký `da_duyet`:**

| Đường | Nguồn ghi | Ở đâu |
|---|---|---|
| **⭐ Người duyệt từng câu ngay trên màn đề ở Kho đề thi — ĐƯỜNG CHÍNH từ 08/12 (Thùy)**: chọn dạng (Claude đề xuất) + kho đích (trên lớp · bài tập · test) + nhãn rồi bấm Duyệt | `nguoi` | §18 (đã build 08/12 cho câu Đại + Hình giải tích — `fn_de_thi_duyet_vao_kho`) |
| Người duyệt trên màn "Duyệt lời giải AI" (trưởng khối đúng khối trở lên; sửa đề / dạng / đáp số / lời giải tại chỗ rồi duyệt) — cho câu KHÔNG thuộc đề nào ở Kho đề thi (sách chưa thành đề, bài lẻ, nhập lẻ, kho cũ) | `nguoi` | màn duyệt kho — quy trình ⇒ `spec-giai-bai` §C6, E1 |
| Máy tính lại đáp số khớp (whitelist dạng "đáp số = giá trị biểu thức", `mcq-auto`) — chỉ khi QUÉT kho cũ, không phải đường nhập | `may` | `scripts/kho-quet-dapso.mjs` |
| Clone do Claude sinh và kiểm (không phải nhập tài liệu; còn tự duyệt — chờ Thùy nói có đổi không, §18.5) | `ai` | `spec-giai-bai` §C13 |
| ~~Dây chuyền giải bài đủ điều kiện làn 🟢~~ — **ĐÓNG 08/12**: dây chuyền nhập tài liệu chỉ ghi chờ duyệt + đề xuất. Câu đã tự duyệt trước 08/12 giữ nguyên | (`ai`, lịch sử) | `spec-giai-bai` §C6 |
| **Tự duyệt sau gán dạng** — dòng gán nguồn `ai` vào `*_bdm_gan_cau` / `*_bdm_kho_ds` ⇒ câu chưa duyệt, chưa rác, không `nghi`, đủ đáp án (`_bdm_du_dap_an`) thành `da_duyet`, `duyet_nguon='ai'`. **Trigger CÒN trong DB; từ 08/12 luồng nhập không được ghi dòng gán nguồn `ai` nữa** nên chỉ đường clone còn chạm tới. Câu Đúng/Sai của tài liệu nhập: từ 08/12 script chỉ ghi ĐỀ XUẤT chủ đề vào `bdm_ds_de_xuat` (mig `202612081722`), không ghi `*_bdm_kho_ds` nguồn `ai` ⇒ không còn tự duyệt lúc ghi | `ai` | trigger `_bdm_tu_duyet_sau_gan` (mig `202611051930`) |

- **Chặn:** câu đang ở dạng chờ không duyệt được (`_trg_chan_duyet_dang_cho`) trừ khi đã gán dạng bài bản đồ mới (Đ/S: đã có chủ đề kho Đ/S), hoặc đang chạy chế độ "duyệt nội dung, phân dạng sau" (`kho.duyet_noi_dung = on`).
- Bỏ duyệt (`da_duyet = false`) ⇒ trigger xoá `duyet_nguon` ⇒ câu mới rời kho ngay.

**Điều kiện câu được đưa cho HỌC SINH (mọi môn, Thùy 02/10):** `_kho_dk_online_hs_sql(bảng)` = `_kho_dk_mcq_sql(bảng)` (TSA: `_kho_dk_online_sql`) — tức **kho chuẩn + đủ hình + là MCQ** (§3.6). Cùng một nguồn cho tự luyện, bổ trợ, đề thi trên app (`fn_dtv_kho_*`), bù.

## 3. Form TRẮC NGHIỆM (MCQ)

### 3.1 Phạm vi (còn hiệu lực)

1. **MCQ ưu tiên trước TLN** trên app HS (Thùy 08/09): HS chưa quen thì TLN "làm đúng gõ sai"; chọn phương án sai = xác định lỗi chắc hơn.
2. **MCQ là bản THÊM** (`<kho>_cau_form_tn`), **không đổ `lua_chon` vào câu gốc** — đổ vào gốc làm mọi ET in giấy / mã đề / phiếu chấm đang dùng câu đó tự đổi form (`etFormOf` coi "có `lua_chon`" = trắc nghiệm).
3. **Mỗi phương án sai = kết quả THẬT của một đường sai có tên** (rule `<kho>_mcq_rule`), không bịa số.
4. **Không hiện `duong_sai` cho HS** (Thùy 08/09): HS đọc lời giải chi tiết; `rule`/`duong_sai` chỉ cho staff. `duong_sai` không bao giờ vào `bai_test_cau`, chỉ mã rule (`lua_chon_rule`).
5. **Phạm vi khuôn** (§3.3 bảng RÕ/MƠ HỒ): đáp số 1 giá trị · tập · biểu thức đóng một khuôn ⇒ làm được; ≤3 kết luận rời · Có/Không · nhiều bước lập luận ⇒ không ép vào MCQ nguyên câu (sang điền ô §4, hoặc hỏi Thùy).
6. **Hình học (`hinh_hoc_*`, cả Hình luyện) KHÔNG làm MCQ** (Thùy 13/11); bổ trợ Hình hiện đề, làm giấy, TA chấm Đ/C/S. **Hình giải tích (`hgt_*`) có MCQ.**
7. Mastery không đổi công thức: form TN chấm `correct`/`wrong` như TN thường (`spec-mastery`). Việc "MCQ có 25 % đoán ⇒ cân trọng số theo loại câu" — để sau, chưa ai chốt.

### 3.2 Dữ liệu

- **`<kho>_cau_form_tn`** (có ở `dai` · `hgt` · `hinh_hoc` · `khtn` · `vatly` · `hoahoc` · `tsa`): `ma_cau` · `lua_chon` jsonb (mảng 4 phần tử theo thứ tự hiện: `{text, dung}` hoặc `{text, dung:false, rule, duong_sai}`) · `dap_an` A–D · `key_gia_tri` (đáp số đã chuẩn hoá — nhân chứng thứ hai) · `nguon` (`ai`/`nguoi`) · `ai_model` · `sinh_at` · `da_duyet` · `duyet_boi` · `duyet_at` · `sua_truoc_duyet` · `tu_choi_boi` · `tu_choi_ly_do` · `xoa_at` · `kho`.
- **Một form hiệu lực / câu** (unique `ma_cau where xoa_at is null`, đã kiểm). Sinh lại = `xoa_at` bản cũ rồi chèn bản mới.
- Trigger `<kho>_cau_form_tn_kiem`: đúng 4 phương án, đúng 1 `dung`, `dap_an` khớp vị trí, không phương án trống, mọi phương án sai có `rule` tồn tại.
- **`<kho>_mcq_rule`**: `ma` (`R01…`) · `ten` · `mo_ta` · `vi_du` · `nhom` (`khai_niem` = sai quy tắc, dạy lại · `tinh` = tính ẩu) · `ap_dung` (danh sách KHUÔN gợi ý, không ràng buộc cứng) · `du_phong` · `active`. Đại: 505 rule, số lớn nhất R518, 79 dự phòng (17/11).

### 3.3 Quy trình sinh (mọi khối, mọi nhánh có MCQ)

**Đơn vị = dạng bài bản đồ mới** (Thùy 26/10): chọn câu theo dạng bài NDB qua view `bdm_cau_hoi`; câu Đại và HGT đi chung lô, mỗi câu tự mang `kho` ⇒ form ghi vào đúng `<kho>_cau_form_tn`, rule kiểm theo `<kho>_mcq_rule`. Cấp 1 (K3–5T, còn bản đồ cũ): `--dang <mã dạng cũ>`.

```
node scripts/mcq-sinh.mjs --list --dang NDB…[,NDB…] --n 100 --out pool.json     # hoặc --khoi 9 [--chu-de NCD…]
node scripts/mcq-auto.mjs pool.json --out kq.json                                 # --debug <ma_cau> soi 1 câu
node scripts/mcq-sinh.mjs --verify kq.json                                        # phải 0 FAIL
node scripts/mcq-sinh.mjs --ghi kq.json                                           # da_duyet=false, mỗi câu 1 transaction, câu đã có form ⇒ bỏ qua
```

- **Pool** = câu **đã `da_duyet`** (cửa 2 chỉ nhận câu qua cửa 1), có đáp số, chưa phải TN gốc (`lua_chon` và `menh_de` null), chưa có form. Clone chờ duyệt không vào pool (chưa nằm trong bảng câu) ⇒ **clone được duyệt trước, sinh MCQ sau**.
- **Khuôn đáp số** thay cho mã dạng trong các bảng dispatch của máy (`SPECIAL_DANG` · `TEXT_DANG` · `TEXT_FN` · `ANSWER_DANG` · `UU_TIEN` · `CHAM_LA_NHAN`, whitelist `KHUON_MAY_KY`): tra theo **khuôn của câu** ở bảng `<kho>_cau_khuon` (`dai_cau_khuon` 611 dòng, mig `202610261852`), đọc ở MỘT chỗ `scripts/lib/khuon-dap-so.mjs`. Khuôn ≠ dạng bài (một dạng bài có thể trộn nhiều khuôn). Câu số thuần chưa khuôn ⇒ `node scripts/kho-khuon-gan-may.mjs` gán khuôn `dap_so` (chạy thử ROLLBACK rồi `--ghi`, idempotent).
- **Chuẩn hoá đáp số trước khi sinh** (`parseHuuTi`): số nguyên · thập phân · phân số · dấu âm ở tử/mẫu · tập nghiệm ⇒ phân số tối giản `p/q` (q > 0) hoặc tập đã sắp, ghi `key_gia_tri`. Không parse được ⇒ loại khỏi lô, ghi lý do, **không đoán**.

**Mỗi dạng mới — 6 bước bắt buộc:** (1) đọc `loi_giai` thật của vài câu · (2) khảo sát hết sub-shape văn bản của dạng (`regexp_replace(noi_dung,'[0-9]+','#','g')` + đếm) · (3) liệt kê điểm rẽ có thể sai, đối chiếu rule đã có (trùng / thiếu / **đúng tên sai ngữ cảnh**) · (4) phân loại RÕ / MƠ HỒ (bảng dưới) — MƠ HỒ ⇒ trình Thùy ngắn gọn, chỉ code sau khi Thùy chốt · (5) không ghi form nào trước khi verify 0 FAIL · (6) kiểm `lua_chon`/`menh_de` trước — nhiều dạng "tưởng cần convert" đã là TN gốc.

| Hình dạng đáp số | Phân loại |
|---|---|
| 1 giá trị hữu tỉ | RÕ |
| Tập hữu hạn / khoảng liệt kê rõ | RÕ (`TEXT_DANG`) |
| Biểu thức / công thức đóng một khuôn | RÕ — nhưng phải khảo sát hết sub-shape (dễ trộn nhiều khuôn ⇒ MƠ HỒ) |
| ≤ 3 kết luận rời (A<B / A>B / A=B) | MƠ HỒ — không đủ 4 phương án phân biệt thật |
| Có / Không kiểu chứng minh Đúng–Sai | MƠ HỒ — hỏi trước (có thể cần 4 mệnh đề, 4 lý do) |
| Nhiều bước lập luận (chứng minh, toán thực tế, GTLN–GTNN, tìm 2 số…) | Không MCQ nguyên câu ⇒ điền ô (§4) |

**Luật sinh** (đưa vào prompt / code): 3 phương án sai = **3 rule KHÁC nhau**, ưu tiên rule có trong `ap_dung` của khuôn · **cùng hình thức** với đáp án đúng — đáp án đúng không được là kiểu duy nhất, ≥ 1 phương án sai cùng kiểu (nới từ "cả 4 cùng kiểu", 08/09) · câu 2 nghiệm ⇒ cả 4 là tập 2 giá trị · **cấm giá trị tương đương đáp án** làm phương án sai (`4/8` vs `1/2`, `0,5` vs `1/2`) · thiếu rule khái niệm ⇒ tối đa **1** rule dự phòng; vẫn thiếu ⇒ bỏ câu kèm lý do · vị trí đúng cân A/B/C/D trong lô · `duong_sai` một câu, TA đọc hiểu trong 3 giây.

**Verify (máy, deterministic, không AI):** 4 phương án · 1 đúng khớp `dap_an` · `parse(text đúng) == key_gia_tri` (AI không tự đổi đáp án) · 4 giá trị khác nhau đôi một **sau chuẩn hoá** · 3 rule tồn tại, `active`, khác nhau, ≤ 1 dự phòng · luật hình thức · phân bố `dap_an` cả lô không chữ nào > 40 %. Soát lại lô cũ: `--verify kq.json --ca-form-da-co` (chỉ đọc).

**Rule mới:** mã tăng dần, **lấy số lớn nhất bằng ép kiểu số** `select max((regexp_replace(ma,'[^0-9]','','g'))::int) from <kho>_mcq_rule` (so chuỗi thì `'R100' < 'R99'` — đã đè 5 rule ngày 12/09, mig `202609121531`) · **mọi INSERT/UPDATE bảng rule đi qua migration có sổ**, không ghi tay · migration rule phải áp TRƯỚC khi chạy verify · thử vài giá trị trước khi đăng ký rule "mới" (hai rule tên khác có thể luôn ra cùng công thức) · `du_phong` chỉ cho rule thật sự cứu vãn; tỉ lệ "thiếu distractor" > 20–30 % ⇒ debug một câu bỏ, thêm 1–2 rule dự phòng luôn tính được.

**Bẫy đã dính (giữ để khỏi tái phạm):** kho bọc `$…$` quanh từng cụm, không quanh cả câu — regex nối cụm phải cho `\$?` ở ranh giới · regex lệch trả `null` âm thầm ⇒ luôn thử `.match()` trên chuỗi thật lấy từ DB · `TEXT_DANG`/`TEXT_FN` định nghĩa lặp ở `mcq-auto.mjs` và `mcq-sinh.mjs` — sửa CẢ HAI · dạng trộn sub-shape: `textFn` trả `null` thì rơi xuống nhánh `parseHuuTi`/`SPECIAL_DANG`/AST, `mcq-sinh` phân biệt bằng chữ ký trong chính đáp số kho (`laHinhThucText`) · `parseHuuTi` là cổng chung — "đáp số kho không parse" = tín hiệu dạng cần `TEXT_DANG`.

Hai luồng song song dùng chung `<kho>_mcq_rule`, `mcq-auto.mjs`, `mcq-sinh.mjs`, `lib/mini-dang.mjs` ⇒ đọc diff trước khi gộp; trạng thái "dạng nào đã làm" ghi ở DEVLOG/HANDOFF, không ghi ở spec.

### 3.4 Duyệt (cửa 2)

- Màn "Duyệt lời giải AI" › tab **"Trắc nghiệm AI"**: đề · 4 phương án (đúng tô xanh, sai kèm rule + đường sai). **Duyệt** (`fn_mcq_form_duyet`) · **Sửa rồi duyệt** (tự đặt `sua_truoc_duyet` khi lựa chọn khác bản sinh) · **Duyệt lô** (`fn_mcq_form_duyet_batch`) · **Từ chối** có lý do bắt buộc (`fn_mcq_form_tu_choi` ⇒ `xoa_at` + `tu_choi_boi`, câu về pool để sinh lại).
- Người duyệt: TA/GV môn (Delegation — cấp thấp nhất làm được).
- Metric `fn_mcq_metric(p_kho, p_tu, p_den)`: precision = duyệt không sửa / (duyệt + từ chối thật) · tỉ lệ sửa · lý do từ chối · phân bố vị trí đúng · **độ lừa** (form có ≥ 30 lượt làm: số HS chọn từng phương án — phương án sai không ai chọn = không đo gì, sinh lại). Từ chối thật = có người + lý do; xoá-để-sinh-lại không tính.

### 3.5 Tiêu thụ

- **Snapshot** `_kho_snapshot_cau` (mọi đường chọn câu gọi vào: tự luyện, bổ trợ, bù, đuổi, đề thi, ôn thi…): câu có form TN **đã duyệt** ⇒ chụp `loai_cau='trac_nghiem'`, `lua_chon` = 4 text, `dap_an_key` = chữ cái, `form_tn_id` (Đại) / `form_tn_hgt_id` (HGT), `lua_chon_rule` (mảng song song: `null` = đúng, mã rule = sai). Ngoại lệ: cờ giao dịch `bk.snap_khong_form = '1'` ⇒ chụp đúng loại gốc (bổ trợ sau giờ cấp 1–2).
- `lua_chon_rule` song song theo vị trí là ngoại lệ có chủ ý của luật "danh tính bám khoá tự nhiên": hai cột ghi trong **cùng một INSERT**, không bao giờ sửa riêng, `form_tn_id` giữ đường về bản gốc.
- **ET / BTVN online và in:** mặc định form của câu không đổi (0 regression tài liệu cũ); GV chọn form `trac_nghiem` thì kéo lựa chọn từ form TN đã duyệt. MT đọc form TN đã duyệt (`MTScreen.tsx`).
- **Lỗi của HS:** view `v_mcq_loi_hs` (lựa chọn sai ⇒ `lua_chon_rule[dap_an_hs + 1]`) · `fn_mcq_loi_theo_hs(hs, môn)` · `fn_mcq_loi_theo_dang(mã dạng)`. Không thêm cột vào `bai_lam_cau`.
- Đếm 17/11: 65.504 câu đã giao dùng form TN Đại, 28 câu dùng form HGT.
- **Độ phủ MCQ trên Bản đồ kiến thức (08/12, mig `202612081711`):** mỗi DẠNG BÀI và mỗi NHÓM BÀI hiện card nhỏ `MCQ 30/45 · 67%` = 30 câu có MCQ trên tổng số 45 câu (khung chi tiết ghi đủ câu). "Có MCQ" = câu trắc nghiệm gốc hoặc có form trắc nghiệm ĐÃ duyệt chưa rác; form chờ duyệt báo riêng (`mcq_cho`), không cộng vào. Mẫu số = số câu của dạng đang hiện ở 📚 (kể cả bản sao, không tính Đúng–Sai); nhóm = cộng các dạng. Số và % tính ở DB ngay trong cây (`_bdm_cay_tinh` · `fn_khtn_bdm_cay` · `fn_vatly_bdm_cay` · `fn_hoahoc_bdm_cay`: `so_mcq` · `mcq_cho` · `pt_mcq`), màn `BanDoMoi.tsx` (`TheMcq` · `CardMcq`) chỉ hiện; cây Toán lưu sẵn, form thêm / duyệt / từ chối làm cây tính lại (trigger `trg_bdm_cay_ban` trên `dai_cau_form_tn` · `hgt_cau_form_tn`).

### 3.6 Luật CHỌN CÂU cho HS và bổ trợ — MỘT nguồn

| Hàm | Điều kiện |
|---|---|
| `_kho_dk_mcq_sql(bảng)` | `kho_chuan` **và** `_kho_dk_du_hinh_sql()` **và** (TN gốc có đáp án **hoặc** có form TN đã duyệt, chưa rác) |
| `_kho_dk_tln_sql()` | `kho_chuan` **và** đủ hình **và** `loai_cau='tra_loi_ngan'` có đáp án |
| `_btyeu_dk_dang_sql(bảng, dạng)` | dạng có ≥ 1 câu thoả `_kho_dk_mcq_sql` ⇒ chỉ MCQ; **cả dạng 0 MCQ ⇒ TLN có đáp án** |
| `_btyeu_chon_cau(bảng, dạng, cụm, trừ[], n)` | ngẫu nhiên theo điều kiện trên, ưu tiên câu chưa gặp; cạn thì lặp câu đã làm |

- **Luật (Thùy 10/10 — thay "MCQ tuyệt đối" 20/09 và "TLN chỉ mức 4–5" 28/09): MCQ TRƯỚC; cả dạng 0 MCQ ⇒ câu TRẢ LỜI NGẮN có đáp án, mọi mức độ.** Áp cho bổ trợ yếu (luyện · test · phiếu giấy — TA chấm Đ/S câu TLN trên giấy) và bù (`tu_luyen_chu_de_sinh` loại `bu_luyen` / `bu_test`). Dạng không có cả MCQ lẫn TLN ⇒ app báo rõ, em học trên giấy.
- **Luồng bổ trợ mới PHẢI đi qua `_btyeu_chon_cau` / `_kho_dk_mcq_sql`**, không viết điều kiện chọn câu riêng.
- **Ngoại lệ có chủ ý — bổ trợ sau giờ (Thùy 12/11, `spec-bo-tro` §5, mig `202611121657`):** bài in giấy cấp 1–2 (khối 3–9) chọn **tự luận + TLN ngang hàng, hết mới TN, không hiện form TN** (`_btnhe_chon_cau` / `_btnhe_chon_loai` + `bk.snap_khong_form`); cấp 3 (10–12) TN trước. **CTO phân xử 17/11:** luật 10/10 là luật chung cho bài làm TRÊN APP; ngoại lệ 12/11 chỉ cho bài IN GIẤY sau giờ — hai luật không đè nhau.
- **IN GIẤY = in được MỌI LOẠI CÂU (Thùy 21/11, mọi bài bổ trợ in giấy — yếu · sau giờ · đuổi · bù · KỂ CẢ HÌNH):** luật "MCQ trước, cả dạng 0 MCQ mới trả lời ngắn" của 10/10 chỉ áp cho bài làm TRÊN APP; bài in giấy lấy bộ câu của app trước, thiếu thì bù mọi loại câu còn lại (`_btyeu_chon_cau_giay`, mig 202611211624). Chi tiết `spec-bo-tro.md` §6.
- **Hình:** không MCQ (§3.1 mục 6) ⇒ bổ trợ Hình hiện đề, làm giấy, TA chấm Đ/C/S (nay cũng theo luật in giấy mọi loại câu ở trên).

## 4. Form ĐIỀN Ô (trắc nghiệm từng phần)

### 4.1 Luật (Thùy 09/09, còn hiệu lực)

- Câu tự luận nhiều bước ⇒ hiện **lời giải chi tiết**, bỏ trống một số chỗ quan trọng, mỗi chỗ **4 phương án**. Tên lý thuyết: *completion problems / faded worked examples* (Sweller, Renkl); với chứng minh: *Proof Blocks*.
- **Đo theo CÂU:** đúng hết ô = **Đ** · sai quá 60 % ô = **S** · còn lại **C**. Một nguồn công thức: `fn_dien_cham(key, hs)` (đúng × 10 < tổng × 4 ⇒ `wrong`). Log theo ô chỉ để chẩn đoán (`v_dien_loi_hs`).
- **Đến ô nào hiện đúng/sai ô đó** (kèm đáp án đúng) rồi mới mở ô sau; xong bài đọc lời giải đầy đủ (không có đường sai). ET chế độ thi: chọn hết mới nộp, không hiện từng ô.
- **"Trắc nghiệm từng phần" = Phase 2 của điền ô**, không phải spec riêng; ô "giá trị" dùng LẠI bảng rule `<kho>_mcq_rule` của MCQ — một kho rule cho hai form.
- **Thứ tự xây theo độ dễ:** câu dễ trắc nghiệm ⇒ MCQ trước; câu khó trắc nghiệm ⇒ điền ô trước.

### 4.2 Phase 1 — chứng minh Hình: ĐÃ CHẠY

- **Đơn vị** = bước chứng minh "KẾT LUẬN (LÝ DO)". Mỗi bước đục **một trong hai**: ô kết luận (sai = cùng hình thức, khác nội dung, lấy từ chính hình) hoặc ô lý do (key = mã `LD01–LD52` trong `scripts/mcq-lo/hinh-ly-do-catalog.json`, sai = 3 mã cùng nhóm). Nhãn lỗi chứng minh E01–E05. Lý do ngoài danh mục ⇒ đề xuất mục mới, không tự do.
- **Chỉ đục PHẦN GIỮA** (suy từ giả thiết, vận dụng biến đổi); không đục mở đầu (chép giả thiết, "theo câu trên") và kết (đpcm). **Mật độ: 4–5 dòng một ô, tối đa 4 ô / bài** (bài ≤ 3 bước suy luận: 1–2 ô).
- Claude đề xuất (`scripts/hinh-dien.mjs --list/--verify/--ghi`), máy kiểm cấu trúc (key có nguyên văn trong lời giải theo văn bản + lần xuất hiện, sai ≠ key, mã LD tồn tại), người duyệt 100 % (`fn_dien_form_duyet`).
- Bảng `hinh_form_dien` (khoá `cach_giai_id` hoặc `bien_the_id` — kho Hình cũ không có `ma_cau`) · 23 form đã duyệt (pilot khối 7) · HS luyện ở "Luyện chứng minh" (`tu_luyen_dien_sinh` → `hs_dien_tra_loi` → `fn_dien_cham`; `DienOCau.tsx`) · snapshot `bai_test_cau.loai_cau='dien_o'` + `dien` (đã lược key) + `form_dien_id` + `o_rule` · 87 câu đã giao (17/11).

### 4.3 Phase 2 — câu tính toán Đại: ĐÃ SINH, CHƯA DÙNG ĐƯỢC

- **Ô = một số ở bước k là giá trị một phép tính con (không phải lá) ở bước k−1**; tách bước theo dấu `=` (tìm x: mỗi dòng `x = …`). Ba loại ô: **giá trị** (máy 100 %, phương án sai = rule áp lên đúng biểu thức con) · **biểu thức sau chuyển vế** (máy, R19/R20) · **lý do** (AI đề xuất, người duyệt).
- Chọn ô (máy chấm điểm): tại đó ≥ 2 rule cho giá trị khác nhau · không suy ra được từ xung quanh (bỏ ô rút gọn thuần, bỏ ô trùng giá trị) · ưu tiên rule thuộc `ap_dung` · ô đáp số cuối chỉ lấy khi còn chỗ · luật hình thức như MCQ.
- Lời giải sai ở bước giữa ⇒ chuỗi không nhất quán ⇒ bỏ câu, đẩy về kho sửa lời giải; **không đục lỗ trên lời giải sai**.
- **Hiện trạng 17/11 (khác `spec-mcq-tung-phan` 12/09 nói "chưa xây" — §8 L1):** ĐÃ CÓ `scripts/mcq-dien.mjs` (`--sinh/--verify/--xem/--ghi`, khuôn theo dạng `KHUON`) · bảng `dai_cau_form_dien` (mig `202609121423`: `ma_cau` · `loi_giai_bam` md5 · `buoc` · `o` · duyệt/từ chối/rác; trigger kiểm **2–8 ô** "lưu hết ứng viên, giao bài chọn 3"; trigger `dai_cau_form_dien_thu_hoi` trên `dai_cau_hoi` tự thu hồi khi lời giải/đáp án đổi) · **449 form sinh 12–13/09: 366 chờ, 83 rác, 0 duyệt**. CHƯA CÓ: hàm duyệt cho Đại (`fn_dien_form_duyet` chỉ đọc `hinh_form_dien`) · đường giao bài (`bai_test_cau.form_dien_id` FK chỉ trỏ `hinh_form_dien`; `tu_luyen_dien_sinh` chỉ lấy Hình) · `fn_chon_form`.
- Hàng đợi dạng gợi ý (đã xác nhận không hợp MCQ nguyên câu, 12/09): K6 `T106030401` Tìm n để an+b ⋮ cn+d · `T106020601` dãy luỹ thừa · `T106020304` toán thực tế · K7 `T107010205` toán thực tế · `077022220401` / `0770222204220402` GTLN–GTNN · nhóm dãy phân số `T107010501–508` (chưa khảo sát) · Có/Không chia hết `T106030102` / `T106030403` (có thể cần ô lý do). Mã dạng cũ — đổi sang dạng bài NDB khi làm tiếp.

### 4.4 Chọn form cho HS — Ý ĐỊNH, chưa xây

`fn_chon_form(hs, dạng, câu)` trả form + lý do (ghi `bai_test_cau.form_ly_do`): dạng đang yếu và có ĐIỀN ⇒ ĐIỀN ("đỡ từng bước") · lần trước làm ĐIỀN cùng dạng đạt Đ ⇒ TN ("bỏ đỡ") · có TN ⇒ TN · có ĐIỀN ⇒ ĐIỀN · không có form ⇒ loại gốc. Giai đoạn đầu không đẩy TLN/tự luận khi có form khác. Metric "HS thích làm": tỉ lệ bỏ dở + thời gian/câu theo form. **Hàm chưa tồn tại trong DB** (§8 L9).

## 5. Clone câu

### 5.0 Ba đường clone đang có (lượt 2, đối chiếu code + DB 17/11)

| Đường | Ai sinh | Công cụ | Ghi vào | Đếm 17/11 |
|---|---|---|---|---|
| **1. Hàng đợi Claude Code** (luồng 2, Thùy 08/09) | Claude trong phiên, theo đặt hàng | `scripts/hangdoi-clone.mjs` | nháp `dai_cau_hoi_clone_cho_duyet`, `clone_method='claude_code_batch'` | 5.192 nháp (mới nhất 09/11) |
| **2. Máy sinh theo mẫu** (item model / đổi số) | script, đáp số tính lại bằng máy | `scripts/mcq-clone-doi-so.mjs` (đổi số, đáp số bằng bộ tính của `mcq-auto`) · `scripts/kho/clone/k4T-sinh/kiem/ghi.mjs` · `k4T-tbc-*` · `k4T-5dang-*` · `k5T-pt-*` (sinh → kiểm → ghi) | `mcq-clone-doi-so` + `k4T-ghi` ⇒ **nháp** (`mcq_auto_doi_so` 56 · `may_sinh_theo_mau` 417); `k4T-5dang-ghi` · `k4T-tbc-ghi` · `k5T-pt-ghi` ⇒ **thẳng kho** ở dạng chờ, `da_duyet=false`, qua `scripts/kho/cong-ghi.mjs` (biên bản kiểm + giải mù độc lập), dạng bài vào `dai_bdm_de_xuat` | kho: `may_sinh_theo_mau` 395 · `clone_doi_so` 96 · `claude_may_sinh` 64 |
| **3. Trong ERP** (nút ✨ Clone ở `DangHub.tsx`) | Gemini đọc ảnh gốc; DeepSeek/Claude sinh biến thể (`callAiClone`, prompt `buildCloneFromGocPrompt` + `FMT_RULES`, `src/lib/kho/api.ts`) | `saveCloneVariants` / `saveCloneBatch` | **thẳng kho** `dai_cau_hoi`, `clone_method='manual_gemini'`, cấp mã ở client (`nextCauSeq`); tích "Duyệt luôn" ⇒ `da_duyet=true` | 14.750 câu (14.403 đã duyệt); **vẫn chạy: 187 câu tháng 11** — §8 L17 |

Nút "✨ Clone → đưa vào hàng đợi" (`queueClone` → `createYeuCauClone`) là cửa vào của đường 1; nút clone ngay là đường 3. Chỉ kho Đại có hàng đợi clone (không có `hgt_cau_hoi_yeu_cau_clone`).

**Đường 1 — thao tác** (nguồn: `spec-clone-ai.md` §1, §2, §4, §6; luật sinh ở các gạch dưới):
1. `node scripts/hangdoi-clone.mjs --list --out scripts/_auto_clone_ds.json` ⇒ mỗi mục: câu gốc đủ (`noi_dung` · `lua_chon` · `dap_an` · `loi_giai`), `so_bien_the`, `ghi_chu`, `ten_dang`, ≤ 2 `mau_tham_khao` cùng dạng đã duyệt, cờ `co_hinh` / `goc_da_xoa`, `so_da_co`.
2. Sinh đúng `so_bien_the − so_da_co` biến thể, tự kiểm từng cái (gạch "Tự kiểm" dưới).
3. Viết `scripts/_auto_clone_kq.json` = `[{ yeu_cau_id, variants: [{ noi_dung, lua_chon?, dap_an, loi_giai }] }]` — `lua_chon` chỉ khi gốc trắc nghiệm (đúng 4, không kèm "A."), `dap_an` A–D; TLN / tự luận: `dap_an` = kết quả cuối, không đơn vị. LaTeX trong JSON double backslash.
4. `node scripts/hangdoi-clone.mjs --ghi scripts/_auto_clone_kq.json` ⇒ nháp, đóng yêu cầu; xoá 2 tệp tạm.
5. Không làm được ⇒ `--bo <id> "<lý do>"`: gốc có hình · gốc Đ/S / có `menh_de` · đề gốc sai / thiếu dữ kiện / đáp án mâu thuẫn lời giải (nêu chỗ sai) · không tìm được bộ số cho kết quả đẹp. Gốc đã xoá ⇒ `--don`. Không ghi liều (CLAUDE §1.5).
- Trình bày biến thể: như kho — luật ở `spec-giai-bai` §A5, §A18 (hai phần, `\dfrac`, mỗi công thức một `$…$`, không nhãn "Câu N", TN thì phương án chỉ ở `lua_chon`). `spec-clone-ai` §5 và `FMT_RULES` của ERP là bản chép cũ, có chỗ lệch (§8 L18).

### 5.1 Luật chung mọi đường

- **Đích:** đủ câu cho mỗi dạng (mốc tối thiểu 60 câu/dạng ở pool MCQ đầu) mà **giữ nguyên cấu trúc phép tính** ⇒ rule lỗi vẫn áp y hệt.
- **Luồng hàng đợi (Thùy 08/09 — "luồng 2" của Claude Code):** nhân sự bấm "✨ Clone → đưa vào hàng đợi" ⇒ `dai_cau_hoi_yeu_cau_clone` (`ma_cau_goc` · `so_bien_the` · `ghi_chu` · `xu_ly_at` null = treo) ⇒ `node scripts/hangdoi-clone.mjs --list` ⇒ Claude sinh biến thể ⇒ `--ghi` vào **bảng NHÁP** `dai_cau_hoi_clone_cho_duyet` (`parent_ma_cau`, `clone_method='claude_code_batch'`) + đóng yêu cầu ⇒ người duyệt ở ERP (Bản đồ kiến thức › Đại › "Câu chờ duyệt") mới đưa vào kho. Lệnh phụ: `--bo <id> "<lý do>"` · `--don` (gốc đã xoá) · `--tu-kiem` (ROLLBACK).
- **Luật cứng ở code** (không tin prompt): gốc có `anh_de` ⇒ không clone (hình lệch số) · gốc Đ/S / có `menh_de` ⇒ không clone (bảng nháp không có mệnh đề) · biến thể thiếu đề / lời giải ⇒ bỏ · TN phải đúng 4 phương án + `dap_an` A–D · không vượt `so_bien_the` · không trùng gốc, không trùng nhau.
- **Luật sinh biến thể:** GIỮ cấu trúc câu, phương pháp, **số bước và thứ tự bước** — lời giải biến thể song ánh từng bước với gốc, chỉ khác con số / tên / bối cảnh · cấm thêm/bớt bước, đổi cách giải, thêm dữ kiện · kết quả **đẹp, cùng độ khó, cùng độ lớn**, giữ "thiết kế" của gốc (phân số chưa tối giản để rút gọn…) · `ghi_chu` người đặt = ràng buộc cứng · TN: phương án sai là lỗi HS hay mắc · trình bày như `mau_tham_khao` và §A5 `spec-giai-bai`.
- **Tự kiểm từng biến thể:** giải lại độc lập từ đề biến thể ⇒ khớp `dap_an`; đối chiếu số bước với gốc; không đạt ⇒ sinh lại, vẫn không đạt ⇒ bớt biến thể hoặc `--bo`. **Đáp số clone phải có nhân chứng thứ hai** (máy hoặc Opus) — bài học 08/11: 49/488 câu clone phân tích đa thức sai đáp số (`spec-giai-bai` Phần D, §C6.2).
- **Clone cho MCQ:** clone phải được duyệt trước, mới sinh form (§3.3).
- **Ranh giới:** script chỉ ghi bảng nháp, không ghi thẳng `dai_cau_hoi`, không sửa gốc, không tự duyệt. Hàng đợi chỉ có cho Đại; HGT / KHTN chưa có.
- **Hiện trạng 17/11:** 937 yêu cầu (3 treo) · **5.665 dòng nháp chờ, 0 đã duyệt, 0 từ chối** (mới nhất 09/11) · trong kho có 15.305 câu Đại là clone (`manual_gemini` 14.750 · `may_sinh_theo_mau` 395 · `clone_doi_so` 96 · `claude_may_sinh` 64). Duyệt nháp ở client (`duyetCloneChoDuyet`): cấp mã ở client, chèn `da_duyet=true`, xoá dòng nháp — §8 L6.

## 6. Báo sai · sửa · xoá

- **HS báo sai câu** (nút "🚩 Em nghĩ đề hoặc đáp án sai", dùng chung cho TN / điền ô): `fn_hs_bao_loi_cau(bai_test_cau_id, lý do, ghi chú)` ⇒ `bai_cau_bao_loi` (HS · môn · `ma_cau` · lý do ∈ `thieu_du_kien` · `hinh_loi` · `cong_thuc_loi` · `dap_an_sai` · `loi_giai_sai` · `khac` (bắt buộc ghi chú ≥ 5 chữ) · trạng thái `moi` → `da_xu_ly` / `khong_loi`). Tối đa **10 báo cáo / HS / ngày** (Thùy 10/10); một HS báo trùng câu + lý do khi còn `moi` ⇒ gộp. Staff xem `fn_bao_loi_cau_ds`, xử lý `fn_bao_loi_cau_xu_ly` (quyền `bdkt`). Đếm 17/11: 118 báo cáo, toàn môn Toán (84 `moi`). Góp ý / báo lỗi app chung là bảng khác (`bao_loi`) — không thuộc spec này.
- **Hậu kiểm:** câu bị báo đúng là lỗi ⇒ sửa hoặc xoá + **một dòng Phần D `spec-giai-bai`** (sai gì · lọt trạm nào · luật rút ra · có quét câu cùng loại không). Lỗi cùng kiểu ≥ 3 câu ⇒ sửa luật, quét lại, không vá từng câu.
- **Sửa câu:** mọi thay đổi đề / đáp án / lời giải / hình tự vào `kho_sua_log` (trigger). **Sửa đáp số hoặc lời giải ⇒ form của câu phải thu hồi để sinh lại** (spec-kho-chuan §3, spec-dien-o §3): điền ô Đại tự thu hồi bằng trigger; **form TN: từ 20/11 có trigger `<kho>_thu_hoi_form_tn`** (đổi đáp số, hoặc câu vào rác ⇒ form hiệu lực về rác; §8 L3–L4). AI/máy không sửa đáp số kho, chỉ báo `nghi`.
- **Xoá = kho rác** (`xoa_at`), **cấm xoá cứng** — câu được tham chiếu bằng text `ma_cau` ở `bai_test_cau`, đề, builder, lịch sử đo ⇒ xoá cứng làm các chỗ resolve rụng im lặng (CLAUDE §2). Khôi phục = đặt `xoa_at` về null (log `khoi_phuc`). Mã đã vào rác không cấp lại. Hình còn thêm `rut_khoi_kho` (giữ câu, rút khỏi kho).
- Đổi dạng sau khi câu đã dùng không phá gì: lịch sử đo chụp `ma_dang` vào `bai_test_cau`, form khoá `ma_cau`, đo đi theo dạng hiện tại của câu (`spec-mastery` §3).

## 7. Bảng & hàm (bản đồ code)

| Phần | DB | Script / client |
|---|---|---|
| Câu | `<kho>_cau_hoi` · `<kho>_cau_menh_de` · views `v_kho_cau_hoi` · `bdm_cau_hoi` · `hmh_cau_hoi` · registry `_kho_cau_tbl` | `src/lib/kho/api.ts` · `scripts/_kho_insert.mjs` |
| Vết | `kho_sua_log` (`_trg_log_kho_sua`) · `kho_doi_dang_log` (`_trg_log_doi_dang`) · `kho_cau_log` (`log_kho_cau`) | — |
| Vào kho | `_kho_cau_chuan` · `_kho_ngay_bat` · cột `kho_chuan` · `_kho_cau_duyet_nguon` · `_trg_chan_duyet_dang_cho` · `_kho_la_dang_cho` · `_bdm_tu_duyet_sau_gan` · `_bdm_du_dap_an` · `_tl_hh_cau_chuan` (Hình) | `scripts/kho-quet-dapso.mjs` · `kho-rules/dai/lo/k12-de/nhtp-sach/duyet-cao-moi-khoi.mjs` (vá tồn đọng) |
| Chọn câu | `_kho_dk_online_hs_sql` · `_kho_dk_mcq_sql` · `_kho_dk_tln_sql` · `_kho_dk_du_hinh_sql` · `_btyeu_dk_dang_sql` · `_btyeu_chon_cau` · `_btnhe_chon_cau` / `_btnhe_chon_loai` · `_kho_form_tn_cua` | — |
| Snapshot | `_kho_snapshot_cau` · `bai_test_cau` (`form_tn_id` · `form_tn_hgt_id` · `lua_chon_rule` · `dien` · `form_dien_id` · `o_rule`) | `src/lib/testonline.ts` |
| MCQ | `<kho>_cau_form_tn` (+ trigger `_kiem`) · `<kho>_mcq_rule` · `<kho>_cau_khuon` · `_kho_form_tn_tbl` · `fn_mcq_form_duyet` / `_batch` / `_tu_choi` · `fn_mcq_metric` · `v_mcq_loi_hs` · `fn_mcq_loi_theo_hs` / `_dang` | `scripts/mcq-sinh.mjs` · `mcq-auto.mjs` · `lib/mini-dang.mjs` · `lib/khuon-dap-so.mjs` · `kho-khuon-gan-may.mjs` · `mcq-xem.mjs` · trang duyệt `kho-rules/dai/lo/mcq-bdm/build-duyet.mjs` · tab Trắc nghiệm AI |
| Điền ô | `hinh_form_dien` · `dai_cau_form_dien` (+ trigger kiểm, thu hồi) · `_kho_form_dien_tbl` · `fn_dien_cham` · `fn_dien_form_duyet` (Hình) · `tu_luyen_dien_sinh` · `hs_dien_tra_loi` · `v_dien_loi_hs` | `scripts/hinh-dien.mjs` · `mcq-dien.mjs` · `lib/dien-buoc.mjs` · `lib/dien-khuon-*.mjs` · `_do_dien_o.mjs` · `src/screens/hocsinh/DienOCau.tsx` · `src/lib/tuluyen.ts` |
| Clone | `dai_cau_hoi_yeu_cau_clone` · `dai_cau_hoi_clone_cho_duyet` | `scripts/hangdoi-clone.mjs` · `mcq-clone-doi-so.mjs` · `scripts/kho/clone/*` · `api.ts` (`saveCloneChoDuyet` · `duyetCloneChoDuyet` · `tuChoiCloneChoDuyet` · `saveCloneVariants` · `saveCloneBatch` · `buildCloneFromGocPrompt`) · `src/screens/kho/DangHub.tsx` |
| Báo sai | `bai_cau_bao_loi` · `fn_hs_bao_loi_cau` · `fn_bao_loi_cau_ds` · `fn_bao_loi_cau_xu_ly` | — |
| Nhập kho (§10) | `<kho>_cau_hoi` · `hinh_hoc_cau_lop` · `dai_cau_lop` · `*_bdm_de_xuat` · `*_bdm_gan_cau` · `*_bdm_kho_ds` · `nhap_kho_log` · `<kho>_cau_hoi_yeu_cau_giai` · bucket `kho-anh/nhap_kho/` | `scripts/nhap_kho.mjs` · `_kho_insert.mjs` (`insertCauBatch`, `SUBJECTS` = dai · hgt · khtn · hinh_hoc) · `kho_anh.mjs` · `docx-doc.mjs` · `kho/mathtype-thu/doc-docx.mjs` · `kho/sach/*` · `kho/cong-ghi.mjs` · `kho/cat-luat.mjs` · `anh/docx_trich.mjs` · `anh/wmf_sang_png.ps1` · `anh/nhap_hh_tu_draft.mjs` · `anh/hh_lop_chep.mjs` · `kho-rules/hinh/lo/k8T-thales/nhap_lo.mjs` |
| Đề thi (§11) | `tai_lieu(loai='de_thi')` (`cau_hinh.deThi` · `nhanhByCau` · `duyet_at`) · `tai_lieu_phan` · `tai_lieu_cau` · `fn_de_thi_thieu` · bucket `kho-tailieu` | `scripts/kho/de-thi/boc-word.mjs` · `boc-pdf.mjs` · `dung-de-tu-soan.mjs` · `ghi.mjs` · `nhom-bai.mjs` · `cap-nhat-loi-giai.mjs` · `sua-cau-de.mjs` · `ghi-nhan-cau.mjs` · `duyet-de-ai.mjs` · `do-toanmath.mjs` · `kho-rules/dai/lo/toanmath/{tinh-trang.mjs, anh-batch.mjs}` · `scripts/hinh-luyen/nhap_tu_de_thi.mjs` |
| Hiển thị (§12) | — | `src/screens/kho/ui.tsx` (`MathText` · `tex` · `LoiGiaiXem` · `tach2Phan` · `GiaThietY` · `DeY` · `TextAnh`) · `src/lib/math/{macros,latex-fix}.ts` · `src/lib/mon.ts` (`MON_CHU_THUONG`) · `src/lib/lythuyetBlocks.ts` (`tachNhanGiai`) |
| Hình (§13) | `kho_hinh_nguon` · `kho_hinh_lenh_ve` · `fn_kho_hinh_dem` · cột `anh_de` / `anh_dap_an` · `hinh_bai.anh_de` · `hinh_y.anh_de` · `hinh_baitoan.anh_chuan` · `hinh_baitoan_bien_the.anh` / `anh_loi_giai` · `hinh_mo_hinh.anh_cau_hinh` · `hinh_cach_giai.anh_loi_giai` · bucket `kho-anh/hinh_hoc/` | `scripts/anh/ve_hinh_lib.mjs` · `ve_vecto_lib.mjs` · `ve_lai_xuat.mjs` · `ve_lai_xuat_hgt.mjs` · `ve_moi_xuat.mjs` · `ve_lai_bang.mjs` · `bang_hinh.mjs` · `gan_hinh.mjs` · `bien_ban/` · `ve_lai/` · `ve_moi/` · `scripts/hinh-luyen/ve_y_xuat.mjs` · `hinh-luyen/ve/to_soat.mjs` · `scripts/kho/so-hinh.mjs` (→ `kho-rules/SO-HINH.md`) · máy vẽ khác `kho/do-thi.mjs` · `hinh-toado.mjs` · `hinh-luong-giac.mjs` · `hinh-giai-tich.mjs` · `k10-hinh.mjs` |

## 8. Chờ Thùy quyết / lệch phát hiện (17/11)

| # | Lệch | Bằng chứng | Đề xuất CTO |
|---|---|---|---|
| L1 | `spec-mcq-tung-phan` / `spec-mcq-quy-trinh-sinh` §8 ghi điền ô Đại "chưa xây, bảng chưa tồn tại" — thực tế đã sinh nhưng bỏ dở giữa chừng | `dai_cau_form_dien` có 449 form (366 chờ · 83 rác · 0 duyệt), sinh 12–13/09; `fn_dien_form_duyet` chỉ đọc `hinh_form_dien`; FK `bai_test_cau.form_dien_id` → `hinh_form_dien`; `tu_luyen_dien_sinh` không đọc bảng Đại | **Q1** |
| L2 | Hình tính kho chuẩn bằng công thức riêng, không có mốc ngày bật ⇒ câu Hình mới chưa duyệt vẫn "vào kho" | cột generated `hinh_hoc_cau_hoi.kho_chuan = (not rut_khoi_kho) and (da_duyet or kiem_may <> 'nghi')`; **3.692 câu** Hình tạo sau 08/09 chưa duyệt mà `kho_chuan = true`; `_kho_dk_mcq_sql` / `_kho_dk_tln_sql` đọc thẳng cột này (riêng `_tl_hh_cau_chuan` có gọi thêm `_kho_cau_chuan`) | **Q2** |
| L3 | Sửa đáp số không thu hồi form TN (spec-kho-chuan §3 + spec-dien-o §3 nói phải thu hồi) | không có trigger thu hồi trên `dai_cau_hoi` cho `dai_cau_form_tn` (chỉ có cho điền ô); **13 form TN Đại còn hiệu lực (9 đã duyệt)** mà `kho_sua_log` có lần sửa `dap_an` sau `sinh_at` | Thêm trigger như điền ô (CTO làm khi có lệnh); 13 form này cần người soát — **Q3** |
| L4 | Câu vào rác không kéo form theo | 108 form TN Đại đã duyệt, còn hiệu lực, trên câu `xoa_at` khác null. Vô hại cho HS (chọn câu lọc `c.xoa_at`) nhưng làm lệch metric | gộp vào trigger L3 (kỹ thuật) |
| L5 | Form TN Hình tồn tại trái quyết 13/11 "Hình không làm MCQ" | `hinh_hoc_cau_form_tn`: 25 chờ + 11 rác (sinh 14/10 → 13/11); `_kho_form_tn_cua('hinh_hoc_cau_hoi')` có bảng ⇒ ai bấm duyệt là câu Hình thành MCQ trên app | **Q4** (đưa 25 form vào rác — cần gật theo Luật xoá) |
| L6 | Bảng nháp clone không ai duyệt; spec-kho-chuan bước 5 ("bỏ bảng nháp, clone ghi thẳng `da_duyet=false`, một hàng đợi") chưa làm | 5.665 nháp chờ, 0 duyệt / 0 từ chối từ trước tới nay; `duyetCloneChoDuyet` cấp mã ở client, chèn thẳng `da_duyet=true`, rồi DELETE dòng nháp (trái CLAUDE §2.0 và không có nhân chứng thứ hai §C6.2) | **Q5** |
| L7 | Mã câu cấp ở client không khoá | `nextCauSeq` (`api.ts`) chỉ quét câu đang có `dang_chinh` = dạng đó ⇒ câu đã đổi dạng đi nhưng giữ tiền tố không được tính ⇒ có thể va PK (lỗi to, không hỏng âm thầm); script `_kho_insert.mjs` thì có khoá advisory + quét theo tiền tố | Kỹ thuật: chuyển cấp mã xuống một hàm DB dùng chung (CTO làm khi có lệnh) |
| L8 | Lỗi HS theo rule chỉ đọc kho Đại (vỡ symmetry) | `fn_mcq_loi_theo_hs` / `_dang` join cứng `dai_mcq_rule`; form HGT đã giao 28 câu ⇒ rule HGT không ra tên | Kỹ thuật |
| L9 | Logic chọn form (spec-dien-o §7) chưa có | `fn_chon_form` không tồn tại | Đi cùng Q1 |
| L10 | Số ô điền | spec: 2–3 ô (Hình: tối đa 4); trigger `dai_cau_form_dien_kiem`: 2–8 ô "lưu hết ứng viên, giao bài mới chọn 3" | Chấp nhận (lưu ứng viên ≠ số ô giao) nếu Q1 làm tiếp |
| L11 | Thiếu ràng buộc | `loai_cau` không có CHECK ở `dai/hgt/khtn/hinh_hoc_cau_hoi` (CLAUDE §2.1); `hinh_hoc_cau_hoi` không có trigger `kho_sua_log` / `kho_cau_log` / `duyet_nguon` (290 câu Hình đã duyệt có `duyet_nguon` null) | Kỹ thuật |
| L12 | Form TN chờ không có người duyệt | KHTN 757 · TSA 181 · HGT 364 · Đại 6.747 form chờ; KHTN + TSA 0 form đã duyệt | **Q7** |
| L13 | Tài liệu cũ | spec-mcq-quy-trinh-sinh §6 ghi bảng khuôn "nháp chờ Thùy duyệt" — đã áp (mig `202610261852`, `dai_cau_khuon` 611 dòng); `fn_mcq_form_duyet` nhận người duyệt từ tham số, không kiểm `jwt_uid()` | Kỹ thuật |
| L14 | Phạm vi mới lệch `SPEC-INDEX.md` | Thùy 17/11 đưa "nhập kho từ ảnh / từ đề thi" vào spec kho; `SPEC-INDEX` bảng A dòng 5 vẫn ghi `spec-de-thi` (phần bóc câu) → `spec-giai-bai`, dòng 3 chưa có `spec-de-thi` · `spec-format-noidung` | **Q8** |
| L15 | Câu đề thi ghi nhãn "người giải" dù dây chuyền AI giải (`spec-giai-bai` §C7; nợ §C10 mục 1, 8) — **vẫn đang tăng** | `ghi.mjs` ghi cứng `nguon_giai='nguoi'`, `giai_method` null: câu nguồn `de_thi` còn sống Đại 41.355/41.602 · HGT 3.872/3.872 · Hình 7.215/7.220 mang `nguoi`; riêng từ 15/11 (sau khi luật §C7 có hiệu lực): **1.728 câu** (Đại 1.124 · HGT 418 · Hình 186) | **Q9** |
| L16 | Nhãn nguồn hình (`spec-giai-bai` §C12, có từ mig `202611152245`) không được ghi ở đường tạo câu mới | `kho_hinh_nguon` chỉ có **24 dòng** (Hình, `ve_moi`, 16/11); **118 câu** có hình đề tạo sau 15/11 22:55 (Đại 52 · Hình 66) không có nhãn ⇒ rơi vào "chưa rõ nguồn"; `fn_kho_hinh_dem`: 14.462 hình đề, 14.438 chưa rõ nguồn | **Q10** |
| L17 | Clone trong ERP ghi thẳng kho, bỏ qua nháp và nhân chứng thứ hai (đường 3, §5.0) | `saveCloneVariants` / `saveCloneBatch`: `manual_gemini` 14.750 câu (14.403 đã duyệt, phần lớn tích "Duyệt luôn"), 187 câu tháng 11; cấp mã ở client (L7); bài học 08/11 "đáp số clone phải có nhân chứng máy / Opus" không áp ở đường này | **Q11** (đi cùng Q5) |
| L18 | Luật trình bày chép cũ trong prompt ERP | `FMT_RULES` (`api.ts`, dùng cho OCR + clone trong ERP) và `spec-clone-ai` §5 dặn "số thập phân dùng dấu chấm 0.6"; `spec-giai-bai` §A10 (TLN dấu phẩy) và Phần B › Hình (`3{,}5`) dùng dấu phẩy; bộ hiển thị `tex()` đã bọc `{,}` cho phẩy thập phân (§12) | **Q12** |
| L19 | Hai đường nhập câu từ ảnh / PDF | Đề thi bỏ đường Gemini-trong-ERP từ 01/10 (`spec-de-thi` §10.6); nhưng `DangHub.tsx` (`runAutoIngest`, `runOcrGoc`, Gemini) vẫn nhập chuỗi câu từ ảnh / PDF ghi thẳng kho từ client, không qua dây chuyền §C2 (đọc ảnh ⇒ model khác đối chiếu, nhân chứng đáp số) | **Q13** |
| L20 | Trỏ tới tệp đã xoá | `docs/mau-brief-ve-lai-hinh.md` + `docs/log-giai-hinh-hoc-bai.md` xoá 15/11 (commit `0ee3866b`, nội dung vào `spec-giai-bai` Phần B › Hình); còn trỏ ở `scripts/anh/gan_hinh.mjs` (dòng 42) · `nhap_hh_tu_draft.mjs` (dòng 11) · `scripts/hinh-luyen/ve_y_xuat.mjs` · `scripts/hinh-luyen/ve/K8-g*.mjs` + `viec.md`. §7 lượt 1 trỏ `clone-batch-lap.mjs` không tồn tại (đã bỏ ở lượt 2) | Kỹ thuật: sửa chú thích khi có lệnh |
| L21 | Brief vẽ mới chép tóm luật | `kho-rules/hinh/ve-moi/BRIEF.md` (16/11) tóm lại luật vẽ của `spec-giai-bai` — trái §C4 "brief không chép luật"; vẽ lại thì không có brief riêng (giao bằng `cat-luat.mjs`) | Kỹ thuật: brief chỉ giữ phần riêng của gói + đầu ra `cat-luat.mjs <khối>` |
| L22 | Vẽ lại hình HGT có công cụ nhưng không có luật | `spec-giai-bai` Phần B › Hình › "Vẽ lại": "chưa có luật vẽ lại cho … `hgt_cau_hoi`"; thực tế có `ve_lai_xuat_hgt.mjs` + `gan_hinh.mjs --bang hgt` (Thùy 08/11, vectơ), 70 câu HGT đang mang hình code | Thùy chốt ⇒ ghi vào `spec-giai-bai` (không sửa từ spec này) |

**Câu hỏi cho Thùy:**
- **Q1.** Điền ô Đại (449 form, 0 duyệt, bỏ từ 13/09): làm tiếp (hàm duyệt + giao bài + `fn_chon_form`) hay đóng băng và ghi rõ "chỉ Hình chứng minh có điền ô"?
- **Q2.** Câu Hình mới chưa duyệt có được vào bài HS không? Nếu không ⇒ đổi công thức `kho_chuan` của Hình về `_kho_cau_chuan` (3.692 câu sẽ rời kho tới khi được duyệt).
- **Q3.** Sửa đáp số ⇒ tự thu hồi form TN (như điền ô) — bật không? 13 form đang lệch ai soát?
- **Q4.** 25 form TN Hình đang chờ: đưa vào rác (`xoa_at`) không?
- **Q5.** Clone: giữ bảng nháp (5.665 dòng chờ — ai duyệt?) hay làm bước 5 spec-kho-chuan: clone ghi thẳng vào kho `da_duyet=false`, đi chung một hàng duyệt, và đáp số clone phải có nhân chứng máy/Opus trước khi duyệt?
- **Q6.** Quét kho cũ còn 353 câu Đại + 1 HGT "tạm dùng": bỏ hẳn vế "câu cũ tạm dùng" (kho chuẩn = `da_duyet` thuần) lúc nào?
- **Q7.** Ai duyệt form TN KHTN / TSA / HGT (đang tồn 1.302 form), có cho máy ký (`duyet_nguon` kiểu `may`) khi verify 0 FAIL + độ lừa đủ không?
- **Q8.** Ranh giới spec kho ↔ spec giải bài: CTO đề xuất — `spec-giai-bai` giữ LUẬT (đọc đề · giải · kiểm · trình bày · vẽ); spec #3 giữ QUY TRÌNH + CÔNG CỤ + DỮ LIỆU nhập kho, nhập đề thi, clone, hiển thị, vẽ lại (đúng như Phần II). Gật thì sửa `SPEC-INDEX` bảng A: dòng 3 thêm `spec-de-thi` (bóc câu + cấu trúc đề) · `spec-format-noidung` (hiển thị câu); dòng 5 bỏ `spec-de-thi`.
- **Q9.** Nhãn câu đề thi (L15): CTO đề xuất — sửa `ghi.mjs` ghi `nguon_giai='ai'`, `giai_method='claude_code'`, `ai_model` theo tệp soạn **trước batch kế tiếp**; vá câu cũ CHỈ với đề có tệp `.soan.md` trong repo làm nhân chứng (không đoán theo ngày). Làm không?
- **Q10.** Nhãn nguồn hình (L16): CTO đề xuất — mọi đường gắn `anh_de` lúc tạo câu (`_kho_insert.mjs`, `ghi-lo.mjs`, `ghi.mjs`, `nhap_hh_tu_draft.mjs`, ERP) gọi `ghiNhanHinh` cùng transaction, mặc định `goc`; 118 câu mới thì gắn nhãn `goc` khi có lệnh. Làm không?
- **Q11.** Clone trong ERP (L17): giữ nút clone-ngay (ghi thẳng kho, "Duyệt luôn") hay chỉ còn nút đưa vào hàng đợi (đường 1, có nhân chứng)? CTO nghiêng: bỏ "Duyệt luôn", clone ERP ghi `da_duyet=false` và đi chung hàng duyệt của Q5.
- **Q12.** Số thập phân trong dữ liệu kho (L18): dấu phẩy theo `spec-giai-bai` cho mọi đường? CTO đề xuất: có — sửa `FMT_RULES` cho khớp (bộ hiển thị đã hiện đúng phẩy thập phân).
- **Q13.** Nhập chuỗi câu từ ảnh / PDF trong ERP (L19): giữ cho nhân sự dùng, hay gỡ như đã gỡ nhập đề thi bằng Gemini 01/10 (mọi tài liệu đi folder + Claude, §10)? Chưa đo được còn ai dùng (đường này không ghi nhãn riêng).

**✅ THÙY CHỐT 17/11 — "Chốt theo đề xuất"** (Q1–Q13; việc DB / app chỉ làm khi có lệnh riêng, một bước một lần):
| Q | Quyết định |
|---|---|
| Q1 | **Đóng băng điền ô Đại** (449 form giữ nguyên, không sinh thêm, không làm hàm duyệt / `fn_chon_form`). Điền ô chỉ còn ở Hình chứng minh. |
| Q2 | **Hình theo luật chung**: `kho_chuan` của Hình đổi về `_kho_cau_chuan` (câu mới phải `da_duyet`). Khi làm: đo trước số câu rời kho (17/11: 3.692) + báo trưởng khối Hình. |
| Q3 | **Bật trigger thu hồi form TN khi sửa đáp số** (như điền ô). 13 form đang lệch ⇒ trưởng khối môn soát. |
| Q4 | **25 form TN Hình chờ ⇒ kho rác** (`xoa_at`, không xoá cứng). |
| Q5 | **Bỏ bảng nháp clone**: clone ghi thẳng kho. **Sửa 18/11 (Thùy): "Câu clone Claude kiểm tra auto duyệt"** ⇒ clone do Claude sinh, Claude kiểm xong thì TỰ DUYỆT vào kho (`da_duyet=true`, nguồn duyệt máy) — KHÔNG qua hàng duyệt của người. Clone không qua được bước kiểm ⇒ không vào kho. 5.665 nháp cũ: hỏi khi làm. |
| Q6 | **Bỏ vế "câu cũ tạm dùng"** (kho chuẩn = `da_duyet` thuần) ngay khi quét xong 353 Đại + 1 HGT còn lại. |
| Q7 | **Cho máy ký** form TN (`duyet_nguon` kiểu `may`) khi verify 0 FAIL + độ lừa đủ; form không qua ⇒ trưởng khối môn duyệt. |
| Q8 | **Ranh giới:** `spec-giai-bai` giữ LUẬT; spec này giữ QUY TRÌNH + CÔNG CỤ + DỮ LIỆU. `SPEC-INDEX` đã sửa (dòng 3 thêm `spec-de-thi` phần bóc câu + `spec-format-noidung` phần hiển thị câu; dòng 5 bỏ `spec-de-thi`). |
| Q9 | Sửa `ghi.mjs` ghi `nguon_giai='ai'`, `giai_method='claude_code'`, `ai_model` **trước batch kế tiếp**; vá câu cũ CHỈ với đề có `.soan.md` làm nhân chứng. |
| Q10 | Mọi đường gắn `anh_de` lúc tạo câu gọi `ghiNhanHinh` cùng transaction, mặc định `goc`; 118 câu mới gắn `goc` khi có lệnh. |
| Q11 | Clone bấm trong ERP: đi cùng luật Q5 (sửa 18/11) — Claude kiểm rồi tự duyệt; nút "Duyệt luôn" không còn là đường bỏ qua bước kiểm. |
| Q12 | **Dấu phẩy thập phân** cho mọi đường; sửa `FMT_RULES` cho khớp `spec-giai-bai`. |
| Q13 | (không có đề xuất ghi sẵn — CTO chọn) **Giữ tạm** đường nhập ảnh/PDF trong ERP, thêm nhãn nguồn để đo lượt dùng; 2 tuần không ai dùng ⇒ gỡ như nhập đề thi 01/10. |

### Tiến độ thi công các quyết định trên (cập nhật 21/11/2026)

| Q / L | Trạng thái | Ghi |
|---|---|---|
| Q3 + L3 + L4 | ✅ ĐÃ ÁP 20/11 (mig `202611201758`) | hàm chung `_trg_thu_hoi_form_tn` + 6 trigger (Đại · HGT · KHTN · Lý · Hoá · TSA). So đáp số bỏ khoảng trắng và `$` nên bọc lại `$…$` không thu hồi oan. Dọn một lần: 154 form còn hiệu lực trên câu rác (Đại 139 · KHTN 15) về rác. **3 form lệch THẬT** (khoá `key_gia_tri` ≠ đáp số hiện tại, đang phát cho HS) chờ trưởng khối soát: `T105040203061` (36,2 ↔ 36,3) · `T105040206002` (14 ↔ 13,8; đã duyệt) · `T105100405030` (358,875 ↔ 363). 9 form còn lại trong 12 câu từng bị sửa đáp số đã khớp đáp số mới (sửa cách viết).  **21/11 Thùy bảo fix: 3 form lệch đã thu hồi** (`xoa_at`, lý do ở `tu_choi_ly_do`) — đáp số kho đúng cả 3; sửa thêm lời giải `T105100405030` (gõ nhầm 478,5 ⇒ 484). Câu chưa có form MCQ mới, chờ Q7. |
| Q4 + L5 | ✅ ĐÃ ÁP 20/11 (cùng mig) | 25 form TN Hình chờ ⇒ `xoa_at` (lý do ghi ở `tu_choi_ly_do`); `hinh_hoc_cau_form_tn` không còn dòng hiệu lực. |
| Q9 + L15 | ✅ code 20/11 | `ghi.mjs` ghi `nguon_giai='ai'` · `giai_method='claude_code'` · `ai_model` theo `--model-lam <id>` (không khai ⇒ trống, không đoán). `_kho_insert.mjs` nhánh Hình ghi thêm `giai_method`. **Vá câu cũ chưa làm** — chỉ với đề có `.soan.md` làm nhân chứng. |
| Q10 + L16 | ✅ code 20/11 | cổng chung `insertCauBatch` ghi nhãn nguồn hình cùng transaction (mặc định `goc`, hoặc `anh_nguon` đường gọi truyền) — phủ mọi đường dùng cổng này (đề thi · sách · `nhap_kho.mjs`). Đã thử trong ROLLBACK trên Đại + Hình. **Chưa phủ:** đường ERP ghi thẳng từ client (`saveCauBatch`…) và 118 câu cũ chưa nhãn (chờ lệnh gắn `goc`). |
| Q11 + Q5 | ✅ đường tự duyệt có từ 21/11 · ◐ nháp cũ | phiên fill kho dựng `scripts/kho/clone/duyet-nhap-clone.mjs` (`spec-giai-bai` §C13): máy kiểm theo dạng + Opus giải mù 20 %/dạng (≥3 câu, lệch ⇒ 100 %) rồi ghi `dai_cau_hoi` `da_duyet=true`, `duyet_nguon='ai'`, `giai_method='clone_doi_so'`. ~2.400 câu K6–K8 đã vào kho, 46 nháp bị loại. **Còn:** ERP vẫn bỏ ô "Duyệt luôn" (clone bấm trên ERP lưu chưa duyệt, chưa nối với đường máy) · bảng nháp `dai_cau_hoi_clone_cho_duyet` 5.730 dòng: 0 duyệt, 46 từ chối, **5.684 chưa xử lý** (đường mới chỉ lấy nháp từ yêu cầu K6–K8) — số phận chờ Thùy · clone Đúng/Sai và gốc có hình chưa clone được (L18) · lời giải clone còn một mạch (L19) · K4/4T/5T/8T và K9–K12 chưa làm.|
| Q12 + L18 | ✅ code 20/11 | `FMT_RULES` (`api.ts`) dặn dấu PHẨY thập phân. `spec-clone-ai` đã lưu trữ nên không sửa. |
| Q2 + L2 | ⏳ CHỜ gật | đo 20/11: Hình `kho_chuan` 8.159 ⇒ **4.467** (rời kho 3.692 câu = 45 %); 21/11 kho chuẩn Hình đã 8.448 (thêm 289 câu mới, tỉ lệ rời chưa đo lại). Cột generated, đổi = bỏ cột + thêm lại (bảng 9 k dòng). Cần Thùy gật + báo trưởng khối Hình. |
| Q6 | ⏳ chờ quét xong | |
| Q7 | ⏳ chưa làm (cơ chế); 21/11 đã làm tay K6 | máy ký form TN khi verify 0 FAIL + độ lừa đủ. **Hiện trạng đo 21/11:** `<kho>_cau_form_tn` KHÔNG có cột `duyet_nguon` (chỉ `duyet_boi`) — máy ký phải thêm cột hoặc dùng tài khoản hệ thống như `scripts/_duyet_form_bdm.mjs` (đã duyệt máy ~10.400 form theo lệnh Thùy 24/10); «độ lừa» KHÔNG đo được trước khi duyệt (form chờ chưa có lượt làm) nên điều kiện thực tế chỉ còn «verify 0 FAIL». Đo: 869 form chờ nằm trong 36 dạng 0 MCQ, máy cho qua 735, mở khoá 33/36 dạng. **K6 (Thùy 21/11 «làm MCQ khối 6»):** sinh 302 form mới (`mcq-auto --theo-dap-so`) · máy ký form CLONE (Thùy: clone không cần người duyệt; `scripts/mcq-duyet-clone.mjs`) + **cổng hình thức `scripts/lib/mcq-hinh-thuc.mjs` + mẫu mù 10% bắt buộc** (mẫu mù K6 sót 6/47 → 15/141 → 10/35 → 4/35 → 0/40; luật máy bổ sung sau mỗi vòng, bắt 14/14 lỗi đã gặp) · duyệt mù 116 form gốc K6 (8 dạng) sau vòng sạch · K6 từ 50 → **37 dạng chưa MCQ** (đổi "." nhân → cdot trong đề 56 câu gốc NDB01307/NDB01410 theo lệnh Thùy; duyệt mù thêm 41 form; cổng thêm luật «đề số tự nhiên mà phương án âm»): 2 có form chờ (dạng tìm hai số a,b NDB00415/416, đáp số là DANH SÁCH cặp: đã viết rule R519–R524 + bộ sinh `scripts/mcq-tim-hai-so.mjs` và kiểm mù 4 vòng (35/35 → 18/35 → 35/35 → 35/35 câu bị đoán đáp án bằng đối chiếu các phương án với nhau, vì mọi nhiễu đều là biến thể của cùng một danh sách) ⇒ **không duyệt**, 61 form chờ; khuyến nghị giữ dạng này ở câu TRẢ LỜI NGẮN, không làm MCQ 4 phương án) · 9 TLN đáp số «<» «>» chưa sinh được · 26 dạng chứng minh/đẳng thức không đáp số ⇒ không làm MCQ. Lưu ý: khi gỡ duyệt phải lọc theo danh sách mã của lô mình, KHÔNG quét cả khối (21/11 gỡ nhầm 77 form người khác duyệt, đã khôi phục nhưng mất duyet_boi/duyet_at gốc). |
| Q13 + L19 | ⏳ chưa làm | cần nhãn nguồn riêng cho đường ERP nhập ảnh/PDF; chưa có cột ⇒ chưa làm (không thêm cột chỉ để đo — chờ Thùy chọn chỗ ghi nhãn) |
| Đo độ đầy kho (thêm 21/11) | ✔ số đo | `node scripts/do-dang-du-cau.mjs <ra.csv>` (chỉ đọc; bản đồ mới, Đại + HGT, 1.547 dạng). **Mốc fill là 30 câu dùng được/dạng** (`spec-giai-bai` §C13), Thùy hỏi thêm mốc 50. Dưới 30: **711 dạng** (20/11: 857), thiếu 13.946 câu · dưới 50: 1.124 dạng (20/11: 1.122), thiếu 34.053 câu · dạng rỗng 92 (20/11: 110). Theo khối, dưới 30: 5T 137/158 · 8T 44/56 · 9 89/121 · 10 86/148 · 11 80/170 · 12 90/226 · 4 50/98 · 4T 58/104 · 5 38/102 · 7 12/72 · 6 11/171 · 8 4/67 · 3 9/52 (K6–K8 đã gần đủ nhờ clone 21/11; K9–K12 là chỗ thiếu nhất). **Chưa có MCQ: 388 dạng** (20/11: 415) = rỗng 92 + có trả lời ngắn 179 + chỉ có form chờ 8 + không có đường nào 109 (K5T 104/158 và K8T 56/56 dạng 0 MCQ). Form MCQ chờ: Đại 6.121 · HGT 364 · KHTN 742 · TSA 181 (chưa đổi vì Q7 chưa làm). Chưa đo: KHTN · Lý · Hoá, kho bản đồ cũ, Hình–Học. |
| L7, L8, L11, L20–L22 | ⏳ chưa làm | kỹ thuật, làm khi có lệnh |

## 9. Lịch sử quyết định

| Ngày | Ai chốt | Nội dung |
|---|---|---|
| 08/09 | Thùy | MCQ ưu tiên trước TLN; MCQ là form THÊM, không đổ `lua_chon` vào gốc; pool 1 = lớp 7 Số hữu tỉ; duyệt 100 % pool 1; clone thêm cho đa dạng |
| 08/09 | Thùy | Không hiện `duong_sai` cho HS |
| 08/09 | Thùy | Hai luồng Claude Code: (1) giải câu chưa có đáp án, (2) clone câu đã đặt hàng |
| 09/09 | Thùy | KHO CHUẨN: quét cả kho, từ nay câu mới phải duyệt mới được dùng; 2 cửa duyệt (câu · form) |
| 09/09 | Thùy | Lời giải do Claude Code ghi phải duyệt (Gemini tạm dùng) — mig `202609091448` |
| 09/09 | Thùy | Form ĐIỀN Ô: đo theo câu Đ/C/S; hiện đúng/sai từng ô; tách bước theo `=`; Phase 1 = chứng minh; chỉ đục phần giữa; 4–5 dòng một ô, tối đa 4 ô |
| 12/09 | Thùy | Tách 2 luồng MCQ (khối 8–9 · khối 6–7); dạng nhiều bước không ép MCQ — "trắc nghiệm từng phần" = Phase 2 điền ô |
| 19/09 | Thùy | Mọi luồng bài làm trên app của bổ trợ chỉ dùng MCQ (`_kho_dk_mcq_sql`) |
| 20/09 | Thùy | MCQ "tuyệt đối" ở bổ trợ — **đã bị thay** |
| 28/09 | Thùy | Cho TLN khi dạng không có MCQ, chỉ mức 4–5 — **đã bị thay** |
| 02/10 | Thùy | HS chỉ nhận câu trong kho chuẩn, mọi môn (`_kho_dk_online_hs_sql`) |
| 10/10 | Thùy | **MCQ TRƯỚC; cả dạng 0 MCQ ⇒ TLN có đáp án, mọi mức độ** (thay 20/09 và 28/09); HS báo sai tối đa 10 câu/ngày |
| 26/10 | Thùy | Pipeline MCQ chuyển hẳn sang dạng bài bản đồ mới; khuôn đáp số thay mã dạng trong dispatch máy |
| 05/11 | Thùy | Gán dạng bài mức cao (nguồn AI) ⇒ DB tự duyệt nếu đủ đáp án (`_bdm_tu_duyet_sau_gan`) |
| 08/11 | (hậu kiểm) | 49/488 câu clone sai đáp số ⇒ mọi đáp số phải có nhân chứng máy hoặc Opus |
| 12/11 | Thùy | Bổ trợ sau giờ in giấy cấp 1–2: tự luận + TLN ngang hàng, không hiện form TN; cấp 3 TN trước |
| 13/11 | Thùy | Hình học không làm MCQ; chỉ Hình giải tích có MCQ |
| 17/11 | CTO phân xử | Luật 10/10 = bài trên app; ngoại lệ 12/11 = bài in giấy sau giờ; hai luật cùng hiệu lực |
| 21/11 | Thùy | **In giấy = in được mọi loại câu** (mọi bài bổ trợ, cả Hình); "MCQ trước" chỉ cho bài trên app. Ca Đặng Thảo Vy 6S1: 5 dạng chỉ in được 1 vì 3 dạng chỉ có tự luận, 1 dạng bị khoá vào 1 MCQ |
| 04/09 | Thùy | Hàng đợi giải câu chưa có lời giải (`hangdoi-giai.mjs`) — luồng 1 của Claude Code |
| 13/09 | Thùy | Hình vẽ khi nhập kho: cắt từ trang PDF (`kho_anh.mjs`), không bỏ câu phụ thuộc hình; lọc trùng + dạng chờ ở `_kho_insert.mjs` |
| 20–22/09 | Thùy | Đề thi = 1 đầu vào → 2 đầu ra (câu vào kho + đề giữ cấu trúc); câu trùng trỏ về câu cũ; nhập qua Claude, không qua ERP |
| 01/10 | Thùy | Gỡ đường nhập đề thi bằng Gemini trong ERP; đề chỉ có PDF = Gemini gõ, Claude kiểm (`boc-pdf.mjs`); đề luôn vào được, thiếu dạng chỉ cảnh báo |
| 07/10 | Thùy | Hình đề vẽ bằng code; câu đơn cùng hình ở `anh_de` và `anh_dap_an` |
| 10/10 | Thùy | Đề cương = đề có `cau_hinh.deThi.kieu='de_cuong'`, tab riêng ở Kho đề thi |
| 13/10 | Thùy | Luồng vẽ lại hình kho Hình (`ve_lai_xuat` → trạm → `ve_lai_bang` → `gan_hinh --thay`, ảnh cũ không xoá) — phạm vi "mọi ảnh cũ" **đã bị thay 15/11** |
| 14/10 | Thùy | Gạch bằng nhau tối đa 3, nhóm 4–6 dùng ×; Hình luyện vẽ theo ý (`HLB` / `HLY`) |
| 23/10 | Thùy | Vuông tại A ⇒ AB đứng, AC ngang |
| 15/11 | Thùy | Hình đề: gốc ổn giữ · gốc tệ (mã a–f) vẽ lại · có lệnh thì vẽ lại; nhãn nguồn từng hình + bộ đếm theo khối (`spec-giai-bai` §A8, §C12) |
| 16/11 | Thùy | Vẽ hình MỚI cho đề kho Hình thiếu hình (`ve_moi_xuat.mjs`, nhãn `ve_moi`); bài nhiều ý tô nền giả thiết khi hiển thị |
| 17/11 | Thùy | Spec kho gồm cả nhập kho từ ảnh, từ đề thi, clone, quy chuẩn hiển thị, vẽ lại hình (lượt 2 của nháp này) |
| 20/11 | Thùy | "Tiếp tục hoàn thiện các vấn đề còn dở" ⇒ làm Q3/Q4/Q9/Q10/Q12 và nửa Q11 (bảng tiến độ cuối §8); Q2 chờ gật |
| 21/11 | Thùy | "Đọc spec mới và cập nhật tình trạng kho câu hỏi" ⇒ đọc `spec-giai-bai` §C13 (đường clone tự duyệt, phiên fill kho K6–K8) rồi cập nhật bảng tiến độ §8: Q11 có đường máy; thêm dòng số đo độ đầy kho (mốc 30 và 50); `do-dang-du-cau.mjs` in sẵn tóm tắt. Chưa quyết thêm gì: Q2, 3 form sai, 5.684 nháp cũ, Q13 vẫn chờ Thùy. |
| 08/12 | Thùy | **Luồng nhập chính:** đưa tài liệu vào → giải theo `spec-giai-bai` và ghi DB CHỜ DUYỆT → máy đề xuất dạng để người duyệt → duyệt xong mới vào kho chính thức. Bỏ làn tự vào kho cho mọi tài liệu nhập; chỗ duyệt chính = màn đề ở Kho đề thi (§2, §10.1, §11, §18; luật `spec-giai-bai` §C6). Clone chưa đổi (chờ Thùy) |

---

# PHẦN II — ĐƯA CÂU VÀO KHO · HIỂN THỊ · HÌNH (lượt 2, 17/11)

> Mọi luật nội dung ở đây là **trỏ** sang `spec-giai-bai.md`. Lệch giữa phần này và `spec-giai-bai` về luật ⇒ `spec-giai-bai` đúng; lệch về lệnh / bảng / tệp ⇒ code đúng, báo để sửa spec.

## 10. Nhập kho từ ảnh / tài liệu

### 10.1 Các đường vào

**Mọi đường dưới đây đi MỘT luồng (Thùy 08/12, §2):** tài liệu vào → giải → ghi **chờ duyệt** (`da_duyet = false`) + **đề xuất dạng** → người duyệt trên ERP mới đưa câu vào kho. Cột "Ghi vào" = bảng câu nơi dòng chờ duyệt nằm, KHÔNG có nghĩa là câu đã vào kho. Bước gán dạng / tự duyệt của từng đường (`gan-bdm-nhom.mjs`, `tu-duyet.mjs`, `--duyet-ai`…) **không chạy nữa** trừ khi Thùy ra lệnh riêng cho một lô (`spec-giai-bai` §C6).

| Đường | Khi nào | Lệnh / công cụ | Ghi vào |
|---|---|---|---|
| **A. `/nhap-kho`** (`.claude/commands/nhap-kho.md`) | tài liệu thả vào folder Drive-sync, chế độ `co_giai` (có lời giải) / `khong_giai` | `scripts/nhap_kho.mjs list → insert --thu → insert → done` (hỏng: `fail`) | `<kho>_cau_hoi` (`--subject dai · hgt · khtn · hinh_hoc`) · `nhap_kho_log` · file dời sang `<root>/DaXuLy/<ngày>/` |
| **B. Đường SÁCH** (Word nhiều bài, MathType) | sách tham khảo theo khối (4T, 5T, 8T…) | `kho/mathtype-thu/doc-docx.mjs` → `kho/sach/tach-bai.mjs` (danh tính bài = sách · khu · số · ý) → `trich-media.mjs` (hình) → `dau-vao-soan.mjs` (bỏ bài đã có / trùng) → trạm soạn → `lo-tu-soan.mjs` → `ghi-lo.mjs` (qua `kho/cong-ghi.mjs`, biên bản kiểm khớp dấu băm) → `gan-bdm-nhom.mjs` / `tu-duyet.mjs`; lọc trùng 3 mức `loc-trung.mjs` | `dai_cau_hoi` (dạng chờ) + `dai_bdm_*`; `ten_de_goc = "<sách> · <mã>"` |
| **C. Bài học Hình từ Word bài giảng** | Word bài giảng Hình THCS | `anh/docx_trich.mjs` (văn bản + `⟦imageN.wmf⟧`, WMF → PNG qua `wmf_sang_png.ps1`) → bản nháp `draft_*.md` → `anh/nhap_hh_tu_draft.mjs` (câu đơn; `--lop giang` = kho trên lớp) hoặc `kho-rules/hinh/lo/k8T-thales/nhap_lo.mjs` (bài–ý + sơ đồ tư duy) → `gan_hinh.mjs` | `hinh_hoc_cau_hoi` · `hinh_hoc_cau_lop` |
| **D. Bài lẻ theo chỉ định** | Thùy / trưởng khối đưa bài + chỉ định dạng, kho trên lớp / về nhà | như `spec-giai-bai` §C11 (bảng kho đích ở đó) | theo chỉ định |
| **E. Hàng đợi giải** | câu đã có trong kho mà chưa có lời giải; nhân sự bấm "📥 Đặt Claude giải" | `scripts/hangdoi-giai.mjs --list → --ghi` | `{dai,hgt,khtn}_cau_hoi_yeu_cau_giai` (đếm 17/11: Đại 245 · HGT 10 · Hình 0 dòng) → cập nhật câu |
| **F. Trong ERP** (`DangHub.tsx`: nhận bài gốc / nhập chuỗi câu từ ảnh, PDF bằng Gemini) | nhân sự tự nhập trên màn | `runOcrGoc` · `runAutoIngest` (render trang, AI tách câu + khung hình) → `CauEditor` → lưu | thẳng `<kho>_cau_hoi` từ client — **§8 L19 / Q13** |

Đề thi / đề cương ⇒ §11 (không qua đường A). Kho Tiếng Anh dùng bộ script riêng trong cùng thư mục `scripts/anh/` (`cong_ghi_anh.mjs` · `giai_chuan_bi.mjs` · `giai_cong.mjs` · `giai_tach_b.mjs` · `duyet_sau_giai.mjs` · `luat_chac_chan.mjs` · `kiem_lai_anh.mjs` · `duyet_de_chac.mjs` · `doc_*.py` · `docx_khoi.py`) — thuộc `spec-anh-kho.md`, gác lại 17/11, không thuộc spec này.

### 10.2 Đọc tài liệu theo loại nguồn

| Nguồn | Máy đọc | Ghi chú |
|---|---|---|
| Word công thức OMML | `scripts/docx-doc.mjs file.docx [--out file.md]` (công thức ⇒ `$…$`) | "file Word dễ nhất" (Thùy 08/09) |
| Word MathType (OLE / WMF) | `scripts/kho/mathtype-thu/doc-docx.mjs` (đọc MTEF ra LaTeX) · `anh/docx_trich.mjs` (đổi WMF ⇒ PNG để đọc bằng mắt) | lớp chữ mất công thức ⇒ đọc theo thứ tự đánh dấu `⟦…⟧` |
| PDF có lớp chữ / PDF scan / ảnh chụp | `pdftoppm -r 150` ảnh trang; chỗ không rõ phóng 300–400 dpi; Read tool ≤ 20 trang/lượt | **ảnh trang là nguồn chính** — luật đọc: `spec-giai-bai` §A11 (bẫy đọc, chỉ trang đề là đề, gõ lại từ ảnh thì model khác đối chiếu) |
| Hình trong đề | `node scripts/kho_anh.mjs cat --pdf <f> --page <n> --bbox x0,y0,x1,y1 --out <png>` (khung theo tỉ lệ trang) → Read PNG kiểm → `kho_anh.mjs up --png <png>` ⇒ URL `kho-anh/nhap_kho/<YYYY-MM>/…` ⇒ `anh_de` (hình lời giải ⇒ `anh_dap_an`) | ảnh gốc ổn thì giữ, tệ thì vẽ lại — `spec-giai-bai` §A8; nhãn nguồn hình §C12 |

Khoá upload `SUPABASE_SERVICE_ROLE` có sẵn trong `.env.local`, chỉ dùng trong script, không in ra.

### 10.3 Dây chuyền (tóm — luật ở `spec-giai-bai` Phần C)

Chuẩn bị + bóc (máy) → đo trùng kho → nạp luật một lần cho batch (`node scripts/kho/cat-luat.mjs <khối> --ra <thư mục>` ⇒ `brief-soan.md` + `brief-soat.md`, dòng đầu `luat: <mã>`) → phân dạng = ĐỀ XUẤT dạng (Sonnet) → giải (Sonnet) → kiểm (máy + Opus giải mù) → cổng → ghi DB **chờ duyệt + đề xuất dạng** → **NGƯỜI DUYỆT trên ERP** (màn đề ở Kho đề thi §18; câu không thuộc đề nào: màn Duyệt lời giải AI) ⇒ câu vào kho.
Vai, lô mẫu, phần Opus kiểm, luồng ghi chờ duyệt – người duyệt, nhãn dữ liệu: `spec-giai-bai` §C1–§C7. Code còn nợ so với luật (trigger tự duyệt còn sống, câu Đúng/Sai, ứng viên thứ hai, mẫu 15 %…): `spec-giai-bai` §C10.

### 10.4 Ghi DB — quy ước của công cụ

- **Luôn chạy thử trước**: mọi script ghi mặc định ROLLBACK (`--thu` ở `nhap_kho.mjs`; các script khác chạy thử khi không có `--ghi`). Lô 5–10 câu / lần ở đường A (một câu lỗi ⇒ hỏng cả lô). Không chạy hai lượt ghi song song (cấp mã va nhau); không chạy lượt nặng 17–22 h.
- **Mã câu**: script cấp (`_kho_insert.mjs`, khoá advisory theo dạng); JSON đầu vào không truyền `ma_cau` (§1).
- **Trùng**: `insertCauBatch` so `noi_dung` sau chuẩn hoá (chữ thường, bỏ mọi khoảng trắng) với kho + trong lô ⇒ trả mã câu cũ ở đúng vị trí, không chèn (`--cho-trung` chỉ khi cố ý). Trùng khác cách gõ ⇒ `kho/sach/loc-trung.mjs` (3 mức). Trùng hai nguồn Word / PDF chưa bắt được (§11.5).
- **Dạng**: khối chạy bản đồ mới (`select public._bdm_ds_khoi_chay()`) ⇒ `dang_chinh` luôn = dạng chờ của khối (`…000000`); dạng bài qua trường `dang_bai` (NDB…) ⇒ `*_bdm_de_xuat` nguồn `ai`, hoặc `dang_bai_chot: true` ⇒ gán thẳng nguồn `nguoi`; câu Đ/S: `chu_de` (NCD…) ⇒ `*_bdm_kho_ds`, mệnh đề không mang dạng. Không chắc dạng ⇒ bỏ trống (câu ở dạng chờ). Khối cấp 1 / KHTN giữ cách cũ.
- **Chờ duyệt (Thùy 08/12)**: mọi câu của luồng nhập ghi `da_duyet = false`; script nhập không đặt `true`, không ghi dòng gán nguồn `ai` (`spec-giai-bai` §C6). Câu có cờ ⇒ thêm `kiem_may='nghi'` + lý do để người duyệt xem kỹ. Trigger tự duyệt sau gán dạng còn trong DB: §2.
- **Nhãn**: `nguon_giai` · `giai_method` · `ai_model` theo `spec-giai-bai` §C7 (đường đề thi đang ghi sai — §8 L15).
- **Sổ nhập**: `nhap_kho_log` (sha256 tệp ⇒ chạy lại báo "đã có"; `loi` khác null = lần hỏng, chạy lại được).

### 10.5 Tệp trung gian

| Tệp | Ở đâu |
|---|---|
| Thư mục làm việc (bộ đệm, dựng lại được từ tệp gốc) | `KHO_LAM_VIEC` (`scripts/kho/cau-hinh.mjs`), mặc định `C:\Users\<user>\bk-kho-lam-viec\…` |
| JSON câu + danh sách mã của đường A | scratchpad: `nhap_kho_<sha8>.json` · `nhap_kho_<sha8>_ids.json` |
| Tệp gốc đã xử lý | `<root Drive-sync>/DaXuLy/<YYYY-MM-DD>/` (EBUSY ⇒ log có `CHUA_MOVE`, người kéo tay) |
| Lô, biên bản kiểm, bản soạn theo khối / sách | `kho-rules/<kho>/lo/<…>/` (theo git) |
| Hình chờ gắn | thư mục gói, tên tệp = mã câu (§13.3) |

### 10.6 Số đo 17/11

- `nhap_kho_log`: 2.148 lượt, 51.170 câu mới (`co_giai` 2.135 lượt / 51.041 câu — gồm cả lượt ghi đề thi; `khong_giai` 13 / 129, chỉ 10–21/09), 0 lượt lỗi. Theo tháng: 09 = 7.435 câu · 10 = 10.043 · **11 = 33.692** (tới 14/11).
- Câu Đại còn sống theo nguồn: `de_thi` 41.602 · `le` (kho cũ) 11.596 · `le` (tài liệu) 9.192 · `clone` 16.323. Ảnh đề do nhập cắt từ tài liệu (`kho-anh/nhap_kho/`): Đại 6.174 câu.

## 11. Nhập kho từ đề thi

### 11.1 Một đầu vào → hai đầu ra (Thùy 20/09, `spec-de-thi` §0–§1)

Một đề (Word / PDF) ⇒ **(1)** từng câu ghi vào bảng câu ở trạng thái CHỜ DUYỆT kèm đề xuất dạng (`nguon='de_thi'`; câu trùng trỏ về câu cũ, không đẻ bản sao) — **người duyệt bấm Duyệt trên màn đề thì câu mới vào kho** (Thùy 08/12, §18) **và (2)** đề giữ nguyên cấu trúc (phần · thứ tự · điểm · thời gian), dùng được ngay trên app. Câu chỉ sống ở kho; đề chỉ **trỏ** tới câu (mô hình item bank + test form, IMS-QTI `assessmentTest → section → itemRef`).

### 11.2 Quy trình (`.claude/commands/nhap-de-thi.md`, `spec-de-thi` §10.3, §10.8)

> **⭐ 11/12 (Thùy) — QUY TRÌNH 3 BƯỚC (`spec-giai-bai.md` §C0):** (1) Claude chỉ đưa ĐỀ BÀI vào kho — bảng dưới chạy bước 0 → 1 → 1b → ghi bằng tệp soạn chỉ-đề (`dung-de-tu-soan.mjs --chi-de`), BỎ bước 2 · (2) nhân sự gắn ⭐ Standard (§19) · (3) Claude chỉ giải đề ⭐ khi có lệnh (bước 2 của bảng + cập nhật lời giải vào câu đã ghi). Câu chỉ-đề: `loi_giai` / `dap_an` null.

| Bước | Lệnh | Ra |
|---|---|---|
| 0. Thả đề | `E:\BK ACADEMY\Tài liệu Claude nhập kho\DE_THI\L<khối>\` → chép `goc.docx` / `goc.pdf` vào `<KHO_LAM_VIEC>/de-thi/<TÊN_NGẮN>/` | có Word ⇒ Word là nguồn chữ, PDF đối chiếu |
| 1. Bóc (máy) | `node scripts/kho/de-thi/boc-word.mjs "<work>/goc.docx" --ra "<work>" --khoi <k>` · chỉ có PDF: `boc-pdf.mjs` (Gemini 4 lượt: bóc · mục lục · khung hình 150 dpi · đánh dấu đáp án 250 dpi; máy kiểm số câu, `$` cân, so lớp chữ PDF) | `de.json` + `img/` (+ `trang/`, `trang-dd/`) + danh sách `⚠` |
| 1b. Claude kiểm bóc | mở TỪNG ảnh trang so từng câu, xem từng hình cắt (sai khung ⇒ sửa `box` trong `gemini-trang.json` rồi `--dung-lai`, không gọi lại Gemini); mọi sửa ghi `<work>/quyet.mjs` (mỗi sửa một dòng lý do) | chạy lại được: bóc → `quyet` |
| 2. Phân dạng + giải + kiểm | tệp soạn `<MA>.soan.md` (khuôn `spec-giai-bai` §A10) → `node scripts/kho/de-thi/dung-de-tu-soan.mjs <MA>.soan.md --lam-viec "<work>" --khoi <k> --chi-kiem` tới khi "✔ đạt cổng"; bỏ `--chi-kiem` ⇒ dựng `de.json` (bản Gemini đổi tên `de.boc.json`) | cổng đọc cả dòng `**Hình:** … \| nguon=…` |
| 3. Ghi | `node --env-file=.env scripts/kho/de-thi/ghi.mjs "<work>"` (ROLLBACK, in một dòng / câu) → `… --ghi` | một transaction: câu → kho · đề + phần + câu · `nhap_kho_log`; ảnh → `kho-anh`, PDF gốc → `kho-tailieu` (ngoài transaction) |
| 4. Kiểm trên ERP | Học thuật › Kho đề thi: đủ câu, công thức render, hình hiện | báo: tên đề · số câu theo kho · số câu chờ duyệt (đề xuất một dạng / hai dạng / để trống · câu có cờ) · `tai_lieu.id` |
| 5. **Người duyệt** (không phải việc của dây chuyền) | trưởng khối đúng khối mở đề ở Kho đề thi, đi từng câu: dạng + kho đích + nhãn → ✓ Duyệt (§18) | câu vào kho chính thức; đầu màn đếm "Đã vào kho n / tổng" |

- **Batch nhiều đề** (bộ toanmath…): sổ `kho-rules/dai/lo/toanmath/TINH-TRANG.md` tự sinh bằng `tinh-trang.mjs`, chạy lại sau mỗi việc; đề treo ghi tay `batch/<B>/treo.json`; hình nháp đẩy bằng `anh-batch.mjs day <BATCH> <MA…>`; đo bộ đề đã tải so với DB: `kho/de-thi/do-toanmath.mjs` (chỉ đọc). Thứ tự làm, quản batch: `spec-giai-bai` §C8.
- **Bộ đề đặc thù** có script riêng cùng khuôn (vd CLC lớp 6: `tach-clc6` → `dau-vao-clc6` → `gom-soan-clc6` → `gom-kiem-clc6` → `ap-soat-clc6` → `so-ba-nguon` → `ghi-clc6`; `k*-ghi-het.sh` ghi theo khối). Tạo bộ mới thì chép khuôn, không tạo luật mới.
- **Đề cương ôn tập**: `de.json` có `kieu: 'de_cuong'` (+ `thoi_gian_phut: null`) ⇒ `ghi.mjs` ghi dấu; thường không có đáp án ⇒ chỉ gõ lại, tách ý theo luật chung. Mẫu: `kho-rules/dai/lo/k6/de-cuong/NSHM-GKI-2026.build.mjs`.
- **Không chạy hai lượt `--ghi` song song.** Chuỗi LaTeX sửa bằng Write / Edit, không heredoc / `node -e` (`spec-giai-bai` §A5).

### 11.3 Dữ liệu cấu trúc đề

| Tầng | Bảng / trường | Luật |
|---|---|---|
| Đề | `tai_lieu(loai='de_thi')`: `ten` · `khoi` · `mon` · `nhanh` (nhánh mặc định) · `file_url` · `duyet_at` / `duyet_boi` (lịch sử duyệt do trigger ghi `tai_lieu_duyet_log`) | `cau_hinh.deThi` = `nguon` · `maDe` · `nam` · `thoiGianPhut` · `thangDiem` · `pdfGocUrl` · `sha256` (chống nhập trùng tệp) · `kieu` (`de_cuong`) · `nhanCau[ma_cau]` (nhãn gốc "Bài 2a") · `canhBaoCau` · `cauThieu`; `cau_hinh.nhanhByCau[ma_cau]` = nhánh của câu khác nhánh mặc định (Đại + HGT + Hình trong một đề) |
| Phần | `tai_lieu_phan(loai_phan='custom')`: tiêu đề "PHẦN I…" · `diem_moi_cau` · `dang_thuc` (`trac_nghiem` · `dung_sai` · `tra_loi_ngan` · `tu_luan`) = dạng thức gốc trên giấy | điểm mặc định khuôn Bộ: TN 0,25 · Đ/S 1,0 · TLN 0,5 (`spec-de-thi` §1b) |
| Câu trong đề | `tai_lieu_cau(phan_id, ma_cau, thu_tu, diem)` | danh tính = `ma_cau` (text, không FK); `thu_tu` chỉ hiển thị; `diem` null = theo phần · **cấm xoá cứng câu đang nằm trong đề** (chỉ `xoa_at`, màn đề nêu cờ) |
| Nhóm bài của đề gốc | suy lúc đọc: `kho/de-thi/nhom-bai.mjs` (câu kho đã tách ý ⇒ "Bài 2" có 4 ý) | đề giữ cấu trúc gốc, kho tách câu |

Invariant "đề thiếu gì" (pure-derive, không cột trạng thái): `fn_de_thi_thieu(de_id)` — thiếu đáp án / phương án = chặn; chưa đủ dạng = chỉ cảnh báo (Thùy 01/10).

### 11.4 Sửa · duyệt sau khi đã ghi

| Việc | Lệnh |
|---|---|
| Lời giải soạn lại cho đề đã ghi (theo sha256) | `kho/de-thi/cap-nhat-loi-giai.mjs` — chỉ đè câu CHƯA duyệt do chính đề đó đẻ ra |
| Người duyệt quyết sửa đề một câu (đề in lỗi) | `kho/de-thi/sua-cau-de.mjs` |
| Bù nhãn gốc câu cho đề ghi trước khi `ghi.mjs` biết nhãn | `kho/de-thi/ghi-nhan-cau.mjs` |
| Đề đã qua dây chuyền 2 nhân chứng, Thùy bảo "đưa lên app" | `kho/de-thi/duyet-de-ai.mjs <tai_lieu_id>… [--ghi]` — duyệt mọi câu (`duyet_nguon='ai'`) + `tai_lieu.duyet_at`, `duyet_boi` null = máy; chặn như `fn_de_thi_duyet` khi `fn_de_thi_thieu` còn câu chặn. **Từ 08/12 không thuộc luồng chính** (luồng chính: người duyệt từng câu trên màn đề) — chỉ chạy khi Thùy ra lệnh riêng cho đề cụ thể |
| Bài tự luận Hình của đề ⇒ kho Hình–Luyện | `scripts/hinh-luyen/nhap_tu_de_thi.mjs --khoi <k> [--ghi]` (chép, không sửa câu gốc) — luật cây Hình ⇒ spec #2 |

**Ranh giới:** màn Kho đề thi (tab Chờ duyệt / Sẵn sàng / Đã giao / Đề cương), màn sửa + Duyệt đề (`DeThiSoan`), Giao 3 chế độ, đồng hồ, chấm, thi trên lớp / tự luyện ⇒ **spec #4** (`spec-de-thi` §5–§10.9). Luật giải · gán dạng · duyệt câu của đề ⇒ `spec-giai-bai`.

### 11.5 Hiện trạng 17/11

- `tai_lieu(loai='de_thi')`: Toán đề thi **1.920** (393 đã duyệt) · Toán đề cương **182** (13) · Tiếng Anh 74 (0); `tai_lieu_cau` 54.707 dòng trên 2.174 đề. 17 đề ghi từ 15/11.
- Câu nguồn `de_thi` còn sống: Đại 41.602 (18.657 duyệt) · HGT 3.872 (2.675) · Hình 7.220 (3.172). Nhãn giải sai — §8 L15.
- Chưa giải quyết (`spec-de-thi` §10.8): **một đề nhập từ hai nguồn Word + PDF ⇒ máy chỉ nhận 1/22 câu trùng** (LaTeX hai nguồn khác nhau) — vì thế luật "một đề không nhập từ cả hai nguồn" (`spec-giai-bai` §A9); chưa đo trên PDF scan; đề Đ/S không có đáp án bị `ghi.mjs` chặn; hình trong lời giải không cắt.

## 12. Quy chuẩn hiển thị trong kho

### 12.1 Một bộ hiển thị cho mọi màn

- **`MathText`** (`src/screens/kho/ui.tsx`) là lá hiển thị DUY NHẤT cho chữ của câu (đề · phương án · đáp án · lời giải) ở kho, duyệt, builder, trang in, test online, app HS. Lời giải hai phần có thêm **`LoiGiaiXem`** (popup kho: công tắc 📝 Lời giải · 💡 Hướng dẫn · 📑 Cả 2, mặc định Lời giải, nhớ theo máy); trang in / danh sách câu / BTVN dùng `MathText` ghép cả hai phần.
- Công thức render bằng **KaTeX** qua `tex()`; macro dùng chung với ô nhập MathLive (`src/lib/math/macros.ts`) ⇒ soạn thấy sao, in / app ra vậy. Copy từ vùng đã render trả về chuỗi kho `$…$` (`installTexCopy`).
- Môn không phải công thức (Tiếng Anh) chọn bộ khác qua registry `MON_CHU_THUONG` (`src/lib/mon.ts`) ⇒ `TextAnh`; cấm `if (mon === …)` ở màn (CLAUDE §1.6).
- **Dữ liệu viết thế nào** là luật của `spec-giai-bai` §A5, §A10, §A18 (hai phần, `\dfrac`, mỗi công thức một `$…$`, dòng, Phần 1 dạng card, sơ đồ tư duy §A6). Mục dưới chỉ ghi **bộ hiển thị làm gì** với dữ liệu đó, để người nhập biết cái gì máy tự lo, cái gì không. **Hình K7–K9 (07/12): lời giải theo khuôn BƯỚC §A6b, mỗi ý một hình lời giải riêng (`…_lg.png` → `anh_dap_an`), không viết khối Sơ đồ tư duy.**

### 12.2 Bộ hiển thị tự xử lý (không cần, không nên viết tay)

| Việc | Cách | Ở đâu |
|---|---|---|
| `\frac` ⇒ `\dfrac` | lúc render | `tex()` |
| `\vec{AB}` (≥ 2 ký tự) ⇒ `\overrightarrow{AB}`; `\vec{u}` giữ | lúc render | `tex()` |
| Phẩy thập phân `1,46` ⇒ `1{,}46` (KaTeX không chèn khoảng) — chỉ cụm số có đúng 1 phẩy, không đứng sau "tên(" (`BCNN(8,10)`, `A(1,2)` giữ) | lúc render | `tex()` |
| `\widehat{A_2}` ⇒ mũ trên chữ, chỉ số ngoài; mũ một chữ cỡ lớn | lúc render (và lúc lưu) | `src/lib/math/latex-fix.ts` |
| Lệnh trần ngoài `$` (`\leq`, `\times`, `\Rightarrow`…) ⇒ ký tự Unicode; lệnh có ngoặc trần (`\dfrac{6}{5}`) ⇒ KaTeX | lưới an toàn | `uni()` · `renderInline` |
| `$` lẻ (quên đóng ở cuối) ⇒ tự thêm `$` đóng | lưới an toàn | `balanceDollars` |
| Phương án lưu sai kiểu object `{key,text}` ⇒ lấy `text`, không sập màn | lưới an toàn | `epChuoi` |
| Khoảng trắng / dòng trống đầu–cuối ⇒ cắt | lưới an toàn | `buildLines` |
| **In đậm tự động**: `**…**`; mọi từ VIẾT HOA ≥ 2 ký tự; "Dấu hiệu (nhận biết)"; nhãn đầu dòng `Ví dụ · Quy tắc · Lưu ý · Chú ý · Nhận xét · Định nghĩa · Định lí · Tính chất · Hệ quả · Ghi nhớ · Phương pháp · Bài toán · Mẹo · Cách giải · Kết luận · Bước N` + `:`/`.` | lúc render | `boldify` · `autoBold` |
| Nghiêng `*…*` | **không hỗ trợ** — đừng dùng (`spec-giai-bai` §A5) | — |
| Ảnh trong chữ `![](url)` ⇒ `<img>` (dùng cho lý thuyết); ảnh của câu đi bằng cột `anh_de` / `anh_dap_an` (URL bucket, không base64) | lúc render | `renderText` |
| **Dòng**: mỗi `\n` một dòng; dòng trống trong dữ liệu là ranh giới đoạn ⇒ hiện LIỀN, chỉ chừa khoảng trước dòng mở ý `a)`–`h)` | lúc render | `htmlDongLienTiep` (Thùy 07/10, 09/10) |
| **Lời giải hai phần**: nhận marker `**Phần 1. Hướng dẫn**` / `**Phần 2. Trình bày**` ⇒ hai tiêu đề; Phần 1 thành card (`**Mấu chốt:**`, chuỗi `**Bước k.**` ⇒ card dọc ↓ hoặc ngang → theo bề rộng, `**Chú ý:**`; sơ đồ tư duy: mệnh đề + mũi tên ⇑ + lý do); thiếu marker ⇒ hiện như chữ thường | lúc render | `tach2Phan` · `htmlPhan1` |
| **Khuôn BƯỚC Hình K7–K9 (Thùy 07/12, `spec-giai-bai` §A6b)**: Phần 2 có dòng `Bước N:` ⇒ mỗi dòng `Bước N:` thành tiêu đề bước, dòng dưới là chi tiết, `Vậy …` là kết; **hình lời giải (`anh_dap_an`) nổi góc trên PHẢI, lời giải bên trái** (≈ 40% bề ngang, ≤ 320 px; điện thoại: hình đứng trên); đề trong khung tông nhạt, công thức cùng cỡ chữ, Times. Lời giải không có `Bước` ⇒ y như cũ, ảnh dưới. Chạy ở MỌI nơi xem (duyệt, Kho đề thi, test, trên lớp, TA, app HS, ôn thi, bản in) vì cùng đi qua `MathText` / `ChuMon` / `LoiGiaiXem` nhận `hinh` | lúc render | `htmlKhuonBuoc` (`src/screens/kho/ui.tsx`) · CSS `.lgb*` (`src/index.css`) · `.lgb-hinh` |
| Nhãn "Giải" / "Lời giải" / "Bài giải" ⇒ "Bài giải:" căn giữa, gạch chân (trang in, lý thuyết) | lúc render | `tachNhanGiai` (`src/lib/lythuyetBlocks.ts`) |
| Bài Hình nhiều ý: giả thiết (chung · dựng ở ý trước · của ý) **tô nền**, không ghi chữ "Đã biết" (Thùy 16/11) | lúc render | `GiaThietY` · `DeY` (`lib/kho/giaThietY.ts`) |

### 12.3 Quy ước dữ liệu mà hiển thị dựa vào

- **Trắc nghiệm**: đề dẫn ở `noi_dung`, 4 phương án ở `lua_chon` (mảng 4 chuỗi) — app tự vẽ lưới A–D; đề không chứa khối "A. … D." (prompt ERP còn tự cắt khối đó: `stripEmbeddedOpts`). Đ/S: mệnh đề ở `menh_de`.
- **Không nhãn "Câu N" / "Bài N"** đầu đề — hệ tự đánh số (nhãn ghép vào dòng đầu qua `prefix`); ERP tự cắt (`stripCauLabel`), dây chuyền không được ghi.
- **Hình**: app HS giới hạn hình cao 288 px ⇒ khung hình nhỏ thì chữ to; cỡ khung và luật vẽ ở `spec-giai-bai` Phần B › Hình › "Kích thước". Câu có chữ "[hình" mà thiếu `anh_de` không vào bài nào (§1).
- **Cổng trước khi ghi** phải bắt được cái hiển thị hỏng: công thức KaTeX render được, không ký tự điều khiển (`\t` `\f` `\b` lọt từ chuỗi JS) — `spec-giai-bai` §C6 điều 4, §A5 (viết LaTeX bằng Write / Edit).
- Chưa làm: khoảng cách dòng lời giải Hình +20 % (`spec-giai-bai` §C10 mục 7); hai quy ước dòng (đề thi: đoạn cách dòng trống · bài học Hình: `\n` đơn) chưa thống nhất (§C10 mục 12).
- **Thẻ lý thuyết dạng** `##ĐL ĐN TC CY PP VD NX BT`, khung màu, parser `lythuyetBlocks.ts`, chống mồ côi đầu khung khi in ⇒ **spec #2** (nguồn hiện tại `spec-format-noidung.md`). Khung "Bài tập tự luyện" bao cả cụm câu trên trang in (`DangBlock` / `CauFlow`) cũng ở đó.

## 13. Vẽ lại hình của kho

### 13.1 Luật ở đâu

- **Khi nào giữ ảnh gốc, khi nào vẽ lại, nhãn nguồn từng hình**: `spec-giai-bai` §A8 (Thùy 15/11 — gốc ổn GIỮ · gốc tệ có mã lỗi `a`–`f` VẼ LẠI · có LỆNH thì vẽ lại). Luật 13/10 "vẽ lại mọi ảnh không nằm ở `kho-anh/hinh_hoc/`" **đã hết hiệu lực** ⇒ "ảnh chưa vẽ bằng code" KHÔNG còn là việc tồn.
- **Vẽ thế nào** (dựng đúng dữ kiện bằng toạ độ · không vẽ sẵn đáp án · vuông tại A ⇒ AB đứng, AC ngang · ẩn số `bien` / `angleBien` · gạch bằng nhau ≤ 3, nhóm 4–6 dùng × · khung ≈ 520 × 400, cao ≤ 450 · nhiều hình con một ảnh, 2 hàng · hình theo ý Hình–Luyện · vẽ lại giữ đủ thông tin ảnh cũ, vênh đề thì theo đề): `spec-giai-bai` Phần B › "Hình — luật chung mọi khối" › "Vẽ hình" (`cat-luat.mjs <khối>` cắt kèm mục này cho trạm).
- **Brief cho trạm**: `docs/mau-brief-ve-lai-hinh.md` **đã xoá 15/11** (commit `0ee3866b`, nội dung đã vào mục "Vẽ hình" của `spec-giai-bai`). Giao trạm vẽ lại = đầu ra `cat-luat.mjs <khối>` + `viec.md` của gói (§C4: brief không chép luật; lời giao ghi thẳng luật phân xử). Vẽ mới: `kho-rules/hinh/ve-moi/BRIEF.md` (§8 L21).

### 13.2 Dây chuyền

| Bước | Ai | Lệnh | Ra |
|---|---|---|---|
| 0. Ra lệnh (khi có lệnh của Thùy / trưởng khối) | điều phối | `node scripts/kho/so-hinh.mjs lenh --kho <dai\|hgt\|hinh_hoc\|hinh_hoc_lop\|hinh_luyen\|hinh_luyen_y> (--khoi <k> \| --ma <mã,…> \| --de "<tên đề>") --ra-boi "<người>" [--ly-do "…"]` (chạy thử) → `--ghi` | dòng `kho_hinh_lenh_ve` (đang chờ tới khi có nhãn vẽ ghi sau nó) |
| 1. Xuất gói (chỉ đọc DB) | máy | Hình–Học: `node scripts/anh/ve_lai_xuat.mjs --khoi <k> \| --bai HH…,HH… [--moi-goi 8] [--ra <thư mục>]` · Hình–Luyện: `ve_lai_xuat.mjs --bang baitoan\|bienthe\|mohinh\|cachgiai [--khoi <k>] [--mo-hinh MH.…]` · hình theo ý: `scripts/hinh-luyen/ve_y_xuat.mjs --goi <gói> (--ma … \| --khoi <k> --tu 0 --so 6)` · HGT: `ve_lai_xuat_hgt.mjs --dang NDB…[,…] [--moi-goi 8] [--ten VT]` · đề thiếu hình: `ve_moi_xuat.mjs --khoi <k> [--chi-duyet] [--bai …] [--moi-goi 6]` | `<ra>/<gói>/viec.md` + `viec.json` (đề · đáp án · lời giải · tên tệp ra) + `cu/<tên>.png` (ảnh cũ); mặc định `C:/Users/WBPC/bk-kho-lam-viec/ve-lai-hinh` |
| 2. Vẽ | trạm **Sonnet** (≤ 6–8 hình / gói; không Haiku) | tệp vẽ `scripts/anh/ve_lai/<gói>.mjs` (vẽ mới: `scripts/anh/ve_moi/`, theo ý: `scripts/hinh-luyen/ve/<gói>.mjs`) dùng `ve_hinh_lib.mjs` (`hinh()` + `xuatTat()`; mẫu `ve_lai/HH00021-1.mjs` — `_mau.mjs` mà đầu `ve_hinh_lib.mjs` nhắc không còn); vectơ: `ve_vecto_lib.mjs`; đồ thị / toạ độ / lượng giác / tích phân: `kho/do-thi.mjs` · `hinh-toado.mjs` · `hinh-luong-giac.mjs` · `hinh-giai-tich.mjs` · `k10-hinh.mjs` | `<gói>/moi/<tên>.png` (SVG → PNG 2x qua Chrome headless) + báo cáo mỗi hình một dòng. Trạm không sửa thư viện, không DB, không git, không sửa đề / lời giải |
| 3. Soát | điều phối (mở TỪNG bảng) | `node scripts/anh/ve_lai_bang.mjs <gói> […]` (trái cũ \| phải mới, 6 hình / bảng, ô "CHƯA CÓ") · `bang_hinh.mjs <thư mục> <bảng.png>` · `scripts/hinh-luyen/ve/to_soat.mjs <GÓI>` | `<gói>/bang-<n>.png`; lỗi ⇒ trả trạm, không tin báo cáo "đã đạt" |
| 4. Gắn | điều phối | `node --env-file=.env scripts/anh/gan_hinh.mjs <gói>/moi --thay --nguon <ve_lai:<a–f>\|ve_lenh\|ve_moi> [--bang …]` (chạy thử) → thêm `--ghi` | upload bucket `kho-anh` (một lần / tệp) + UPDATE cột ảnh + nhãn `kho_hinh_nguon` — **một transaction**; URL cũ ghi `scripts/anh/bien_ban/gan-hinh-<lúc>.json` TRƯỚC khi UPDATE; **ảnh cũ không xoá khỏi bucket** |
| 5. Sổ | máy | `node scripts/kho/so-hinh.mjs` | `kho-rules/SO-HINH.md` (commit cùng việc) |

- `--thay` mà không `--nguon` ⇒ script chặn (kho có đếm). Gói trộn nhiều nguồn ⇒ tách gói. Không `--thay` ⇒ không đè hình đã có.
- Vẽ xong ⇒ **đẩy lên kho ngay** (Thùy 13/11: hình chỉ nằm máy nhà ⇒ phải làm lại 140 hình).
- Đừng nối `| head` sau lệnh chạy tệp vẽ (EPIPE làm script chết).

### 13.3 Tên tệp ⇒ đích (`gan_hinh.mjs`; không đoán bảng từ tên — người gọi khai `--bang`)

| Tên tệp | Đích |
|---|---|
| `HHC…` / `HH…` (mã cũ) / `HHL…` (kho trên lớp) `.png` — không đuôi | `anh_de` **và** `anh_dap_an` (cùng một hình ở đề và lời giải, Thùy 07/10) |
| `…_de.png` · `…_lg.png` | chỉ hình đề · chỉ hình lời giải (lời giải kẻ thêm đường phụ) |
| `HHC001924+HHC001935_11.png` | `+` = nhiều câu dùng chung một hình; `_<ghi chú>` sau mã bị bỏ qua |
| `--bang baitoan` `BT.07.045.01.png` | `hinh_baitoan.anh_chuan` |
| `--bang bienthe` `<uuid>.png` / `<uuid>_lg.png` | `hinh_baitoan_bien_the.anh` / `anh_loi_giai` |
| `--bang mohinh` `MH.045.png` | `hinh_mo_hinh.anh_cau_hinh` |
| `--bang cachgiai` `<uuid>.png` | `hinh_cach_giai.anh_loi_giai` |
| `--bang hlbai` `HLB….png` · `--bang hly` `HLY….png` | `hinh_bai.anh_de` (giả thiết chung) · `hinh_y.anh_de` (hình riêng của ý, cộng dồn) |
| `--bang baiy` `HHB….png` | `hinh_hoc_bai_y` (bài nhiều ý kho Hình–Học; vẽ mới, `ve_moi_xuat.mjs`) |
| `--bang hgt` `T….png` | `hgt_cau_hoi.anh_de` (chỉ hình đề) |

Bảng Luyện: chỉ ghi đúng cột khai, bump `updated_at` như app; tên không khớp mẫu khoá ⇒ dừng, không làm gì.

### 13.4 Hiện trạng 17/11 (đếm URL; "code" = URL ở `kho-anh/hinh_hoc/` = hình đã vẽ bằng code qua `gan_hinh.mjs`)

| Kho | Có hình đề | Hình code | Ảnh khác (cắt từ tài liệu, phần lớn `kho-anh/nhap_kho/`) |
|---|---|---|---|
| `hinh_hoc_cau_hoi` K7 | 977 | 843 | 134 |
| K8 | 397 | 236 | 161 |
| K8T | 162 | 162 | 0 |
| K9 | 1.468 | 550 | 918 |
| K11 | 934 | 0 | 934 |
| **Hình–Học cộng** | **3.938** | **1.791** | **2.147** |
| `hinh_hoc_cau_lop` | 84 | 84 | 0 |
| `hgt_cau_hoi` | 1.160 | 70 | 1.090 |
| `dai_cau_hoi` | 8.598 | — (đồ thị / sơ đồ máy vẽ không theo đường này) | — |
| `hinh_bai` (Luyện) | 525 | 191 | 334 |
| `hinh_y` | 157 | 157 | 0 |
| `hinh_baitoan.anh_chuan` | 126 | 125 | 1 |
| `hinh_baitoan_bien_the.anh` | 78 | 78 | 0 |
| `hinh_mo_hinh.anh_cau_hinh` | 66 | 58 | 8 |
| `hinh_cach_giai.anh_loi_giai` | 6 | 6 | 0 |

- Đợt 13/10 đã vẽ xong K7 · 8 · 8T · 9 phần Học (330 câu / 295 tệp hình) + phần Luyện 209/209 (`hinh_baitoan` + biến thể) — DEVLOG 13/10. "Ảnh khác" ở K7 · 8 · 9 hiện nay chủ yếu là câu nhập SAU 13/10 (đề thi, đề cương) — theo luật 15/11 chỉ vẽ lại khi có mã lỗi hoặc có lệnh.
- **Nhãn nguồn** (`fn_kho_hinh_dem('Toán')`): 14.462 hình đề, **14.438 chưa rõ nguồn**, 24 `ve_moi` (16/11), 0 lệnh đang chờ. Ảnh cũ trước 15/11 để "chưa rõ" theo chủ ý (chỉ xét khi có lệnh theo khối, `spec-giai-bai` §C12); 118 câu mới sau 15/11 không nhãn ⇒ §8 L16.
- Biên bản gắn: 181 tệp trong `scripts/anh/bien_ban/` (13/10 → 16/11).
- **Chưa có luật vẽ lại** (theo `spec-giai-bai`): K11 hình không gian (934 hình đều là ảnh gốc), `hgt_cau_hoi` (dù đã có công cụ — §8 L22); đồ thị / bảng của câu Đại, HGT chưa có máy vẽ loại đó ⇒ giữ gốc + `**Chưa chắc:**`.

---

## 14. Nhãn lọc động của kho (Thùy chốt 23/11/2026 — đã build, mig `202611232047` + `202611232053`)

> Thùy 23/11: *"kho Hình rất nhiều bài, tìm một bài mất lâu… có quá nhiều chiều lọc nên chưa muốn làm bộ lọc cố định (mỗi lần sửa lại mệt) mà làm bộ lọc ĐỘNG: gán một nhãn bất kì cho một bài (điền tên, chọn màu), mỗi nhãn được tạo ra thì trong kho có một nút bật / tắt."* Mockup đã duyệt: `docs/mockup-nhan-loc-hinh.html`.

### 14.1 Luật (10 câu trả lời của Thùy 23/11)

- **Nhãn CHỈ để tìm bài.** Không vào mastery, không vào phân dạng, không thay `dang_chinh` / mô hình của bài, không lên app học sinh / phụ huynh. Khác hẳn *nhãn Dạng bài / Bổ đề / Độ khó* của Hình–Luyện (`spec-ban-do-toan` §10.5 — danh mục cố định, gán ở ý / nốt): nhãn lọc là tên tự do, gán ở **bài**. Trên màn gọi là **"Nhãn lọc"** để khỏi lẫn.
- **Gán ở cấp BÀI:** bài nhiều ý (chuỗi a–b–c) một bộ nhãn cho cả bài; câu đơn gán cho câu.
- **Kho đã mở:** kho bài **Hình–Học** (popup 📚 Kho bài tập của một bài học) và kho bài **Hình–Luyện** (tab ③ Kho bài của một mô hình). Chuỗi bài mô hình (cây, nốt `BT.…`) **chưa làm** ("chưa đến chuỗi").
- **Một bộ nhãn chung** cho cả kho Hình (Học + Luyện), mọi khối, mọi người. Tạo + gán / gỡ: mọi nhân sự. **Đổi tên · đổi màu · xoá · khôi phục: trưởng khối (một khối bất kì của môn) trở lên + quản trị**; phó khối không.
- **Bật nhiều nhãn = "và":** bài phải mang ĐỦ mọi nhãn đang bật.
- **Để phẳng một dãy**, chưa gom nhóm (chùm "Lớp S · Lớp A · Lớp B" là 3 nhãn riêng; bật cả "Lớp S" và "Lớp A" = bài mang cả hai). Gom nhóm khi dãy dài — chờ lệnh.
- **Thanh chỉ hiện nhãn có bài trong danh sách đang mở**, kèm số bài; hộp gán nhãn hiện mọi nhãn đã có. *(Thùy 23/11 hỏi lại về hiệu suất của việc đếm — số đo ở §14.4; giữ cách này. Mỗi khối / mỗi kho một bộ nhãn riêng: chưa làm, chờ Thùy nói nếu muốn.)*
- **Có ở builder** ("chủ yếu là dùng cho builder"): hộp ✎ Chọn câu Hình–Học (`ChonCauHoc` — giáo trình Hình, ET) và hộp chọn bài Hình–Luyện (`ChonBai`) có cùng thanh nhãn. Builder **chỉ lọc + xem**; gán / gỡ làm ở kho (CTO phân xử 23/11, Thùy duyệt mockup). Đổi bộ lọc không mất câu đã tick. Kho trên lớp không có nhãn lọc.
- **Bản sao (clone) dùng chung nhãn với câu gốc:** gán cho gốc là bản sao có luôn, gỡ cũng vậy; không gán riêng cho bản sao.
- **Gán hàng loạt:** "☑ Chọn nhiều" → tick các bài → "Gán / gỡ nhãn" (✓ = mọi bài đã có · – = một số bài có; bấm = gán cho cả loạt, bấm lần nữa = gỡ).
- **Xoá nhãn = xoá mềm** (`xoa_at`): ẩn khỏi thanh lọc và khỏi mọi bài, dòng gán giữ nguyên ⇒ khôi phục là bài có lại nhãn.
- **Kiểu nhãn (Thùy 23/11):** khối ĐẬM màu, chữ trắng, bóng + đổ bóng (8 màu: đỏ · cam · vàng · lục · ngọc · lam · tím · xám). Bóng = gradient + `box-shadow` tĩnh (không ảnh, không blur, không animation) ⇒ không tốn hiệu suất. Đây là ngoại lệ của luật "pill mềm" cho nhãn do người dùng tự đặt; pill trạng thái (duyệt, hạn…) vẫn mềm.

### 14.2 Dữ liệu

- `kho_nhan_loc` — `id` uuid (**mã gốc bất biến** của nhãn; đổi tên / màu không đổi id) · `mon` · `nhanh` (CHECK `hinh`) · `ten` (≤ 40 ký tự; không trùng trong cùng môn + nhánh, không phân biệt hoa thường, chỉ xét nhãn còn sống) · `mau` (CHECK 8 khoá màu) · `tao_boi` · `tao_at` · `sua_at` · `xoa_at`.
- `kho_nhan_loc_gan` — `nhan_id` → `kho_nhan_loc` · `kho` (CHECK `hinh_hoc` | `hinh_luyen`) · `ma` text · `gan_boi` · `gan_at`; khoá chính (`kho`, `ma`, `nhan_id`) + index (`nhan_id`, `kho`). **Gỡ nhãn = xoá dòng** (thiếu = không có dòng, CLAUDE §1.5).
- **Một cặp bảng dùng chung có cột `kho`** (CLAUDE §1.6 — không tạo bảng `hinh_<tên>`). Mở cho kho khác: nới 2 CHECK + thêm nhánh trong `_nhan_loc_nhanh_cua_kho` và `fn_nhan_loc_gan` + một dòng `KHO_NHAN_LOC` (`src/lib/mon.ts`).
- **Đơn vị gán = mã gốc của BÀI** (cột `ma`): Hình–Học `coalesce(bai_y, parent_ma_cau, ma_cau)` — `HHB…` với bài nhiều ý, `HHC…` gốc với câu đơn và mọi bản sao của nó (đúng khoá màn kho đang dùng để xếp ý / bản sao liền nhau); Hình–Luyện `hinh_bai.ma_bai` (`HLB…`). Client gửi mã câu / mã ý / mã bài nào của bài cũng được — DB tự quy.
- `ma` là text không FK (đối tượng ở 3 bảng). Mã cấp bằng sequence, không cấp lại ⇒ dòng gán của bài đã xoá không dính sang bài khác; không hàm nào resolve ngược từ dòng gán ra bài (chỉ nối từ bài đang hiện sang nhãn) nên dòng mồ côi vô hại. *Số "tổng bài" ở bảng Quản lý nhãn đếm cả dòng mồ côi — chỉ để tham khảo.*
- **Quyền:** RLS bật; policy đọc `(select la_thanh_vien())` (chỉ nhân sự); **không có policy ghi** ⇒ mọi lệnh ghi qua RPC có cổng. Học sinh / phụ huynh / người chưa đăng nhập: 0 dòng, không gọi được hàm nào.

### 14.3 Hàm (mọi màn chỉ gọi RPC — `src/lib/kho/nhanLoc.ts`)

| Hàm | Việc | Cổng |
|---|---|---|
| `fn_nhan_loc_ds(mon, nhanh, kho?, pham_vi?, ca_da_xoa?)` | danh mục nhãn + `duoc_sua` + số bài mang nhãn trong phạm vi (hôm nay: `hinh_hoc` + mã bài học) + tổng theo kho | nhân sự |
| `fn_nhan_loc_tao(mon, nhanh, ten, mau)` | tạo nhãn; tên đã có ⇒ trả nhãn đang có | nhân sự + phạm vi môn |
| `fn_nhan_loc_gan(kho, ma[], nhan, bat)` | gán / gỡ cho 1 hoặc nhiều bài (≤ 500), trả mã gốc các bài đã đổi | nhân sự |
| `fn_nhan_loc_sua(nhan, ten?, mau?)` · `fn_nhan_loc_xoa(nhan, xoa?)` | đổi tên / màu · xoá mềm / khôi phục | trưởng khối trở lên + quản trị (`_nhan_loc_duoc_sua`) |
| `fn_hh_kho_cau(…, p_nhan uuid[])` | kho Hình–Học phân trang 40 câu: **lọc "đủ mọi nhãn" ở DB**, trả thêm `ma_nhan` + `nhan_loc` | như cũ |
| `fn_tl_hh_cau(bai)` · `fn_hl_kho_cua_mo_hinh(mo_hinh)` | hộp chọn của builder / kho của mô hình: thêm khoá `ma_nhan` · `nhan_loc` | như cũ |

- **Lọc ở đâu:** kho Hình–Học phân trang ⇒ điều kiện nằm trong `fn_hh_kho_cau`. Kho của mô hình Luyện và hai hộp chọn của builder vốn tải trọn danh sách của MỘT mô hình / MỘT bài học ⇒ nhãn đi kèm từng bài, bật / tắt là lọc phần đang hiện (như bộ lọc Loại / Dạng sẵn có), số trên thanh đếm các thẻ đang có trong danh sách.
- **Sau gán / gỡ:** vá đúng thẻ tại chỗ từ kết quả RPC, không tải lại danh sách; số trên thanh của kho Hình–Học tải nền (giữ số cũ tới khi có số mới). Gỡ đúng nhãn đang lọc ⇒ bài rời danh sách tại chỗ.
- 3 hàm nội bộ `_nhan_loc_*` đã thu quyền gọi của người đăng nhập (mig `202611232053`).

### 14.4 Màn · số đo · phiếu 10 câu

- **Component dùng chung** `src/screens/kho/NhanLoc.tsx`: `useNhanLoc` · `ChipNhan` · `NhanCuaBai` · `ThanhNhan` · `HopGanNhan` · `ThanhChonNhieu` · `OTickBai` · `QuanLyNhan`. Màn mới cần nhãn lọc **dùng lại**, không vẽ kiểu nhãn khác. Đã gắn: `KhoModal` (`BanDoMoi.tsx`, chỉ khi `mo.hinh` + kho của bài học) · `TabKho` (`CayNhanh.tsx`) · `ChonCauHoc` + `ChonBai` (`ChuyenDeHinhBuilder.tsx`).
- **Số đo 23/11** (DB thật, bài học đông nhất HH00108 — 383 câu): trang kho 40 câu **51 ms trước = 51 ms sau** (cả lượt gọi từ máy trạm); lọc 1 nhãn `Execution Time` **2,6 ms**; danh mục + đếm **4,8 ms**. So cũ–mới không lọc: `fn_hh_kho_cau` 383/383 dòng khớp, `fn_tl_hh_cau` và `fn_hl_kho_cua_mo_hinh` khớp (bỏ khoá mới).
- **Phiếu 10 câu (`spec-kien-truc` §9):** 1) miền Kho, sở hữu 2 bảng trên; builder chỉ gọi hàm · 2) mã gốc nhãn = `id` cấp lúc tạo; dòng gán bám mã gốc bài · 3) `mon` ở bảng nhãn, `kho` ở bảng gán · 4) đọc: nhân sự; ghi: chỉ RPC có cổng (bảng trên) · 5) mở kho Hình–Học: 2 lượt gọi (danh sách câu + danh mục nhãn); builder / kho Luyện: thêm 1 lượt danh mục · 6) chi phí theo MỘT bài học / MỘT mô hình, số đo ở trên · 7) không có số tính sẵn · 8) index: khoá chính + (`nhan_id`, `kho`); bảng hẹp · 9) không polling · 10) lớn theo số bài × số nhãn, không phải nhật ký.

### 14.5 Chưa làm / chờ lệnh

- Thanh nhãn ở màn **"bài chưa phân mô hình"** (`HinhLuyenChuaPhanTab`) và hộp **chọn ý trên cây** (`ChonYTuCay` — ET / MT Hình–Luyện).
- Nhãn cho **nốt của cây** (bài mô hình `BT.…`) và cho kho **Đại / Hình giải tích / KHTN**.
- **Gom nhãn thành nhóm**; bộ nhãn riêng theo khối / theo kho (Thùy nêu 23/11 vì lo hiệu suất — số đo cho thấy không cần, chờ Thùy quyết nếu muốn vì lý do khác).
- Gán / gỡ nhãn ngay trong builder.

## 15. Chuyển câu giữa kho Đại số ↔ Hình giải tích (Thùy chốt 01/12/2026 — đã build, mig `202612011640`)

**Vì sao.** Toán có hai kho câu dạng–câu là HAI BẢNG: `dai_cau_hoi` (mã `T1…`) và `hgt_cau_hoi` (mã `T3…`). Bản đồ xếp chủ đề theo vùng (`toan` / `hgt`) và DB chặn xếp câu
kho Đại vào dạng vùng `hgt` (và ngược lại). Câu nhập trước khi luật Phân kho của khối chốt (vd ~900 câu vectơ K10 nhập từ đề thi 01/11, luật "vectơ K10 ⇒ `hgt`" chốt 15/11,
`spec-giai-bai` Khối 10 › Phân kho) nằm sai kho ⇒ phiên Claude và trưởng khối đều không xếp được. "Đổi nhãn Đại / Hình giải tích" thực chất là chuyển câu sang bảng kia.
Thùy 01/12: *"Quyền đổi nhãn hay xử lý câu hỏi trong kho thì trưởng khối phải có rồi"* → *"Làm lệnh dùng chung"*.

**Cách chuyển** (đúng cách đã làm tay 30/11 cho 9 câu trụ – nón – cầu K9, `kho-rules/dai/lo/k9/chuyen-tru-non-cau-sang-hgt.mjs`):
1. Tạo câu MỚI ở kho đích — chép nguyên nội dung (đề, phương án, đáp án, lời giải, ảnh, nguồn, kết quả kiểm máy, `created_at`…), dạng = **dạng chờ** của kho đích, chưa duyệt; mã mới cấp cùng khoá + cùng cách đếm với `fn_bdm_nhap_cau`. Câu Đúng/Sai: mã dạng chờ trong 4 ý đổi theo.
2. Đề thi chứa câu: dòng `tai_lieu_cau` trỏ sang mã mới; cấu hình đề khoá theo mã câu (nhãn câu, cảnh báo câu…) đổi khoá; khai kho của câu ở `cau_hinh.nhanhByCau`; bump `updated_at`. Kiểm `_de_thi_kho` ra đúng kho đích.
3. Đi theo câu: khuôn (`*_cau_khuon`) · nhãn nguồn hình · lệnh vẽ hình · nhận xét "cần sửa".
4. Câu cũ vào **kho rác** (`xoa_at`, ghi rõ "đã sang kho … mã mới … — KHÔNG khôi phục"); không xoá cứng, mã cũ không cấp lại. Dòng phụ của kho cũ (đề xuất / thiếu dạng / từ chối / mệnh đề) ở lại với mã cũ = lịch sử.
5. Sổ `kho_cau_chuyen_kho` (mã cũ → mã mới, người, phiên).

**Ngoại lệ mã gốc bất biến** (CLAUDE.md §2): câu nhận mã mới. Thùy gật 01/12 cho thành quyền thường trực, đổi lại rào chặt: chỉ câu **còn sống · chưa duyệt · không kho chuẩn ·
câu gốc không có bản sao · không cụm · đang ở dạng chờ** (chưa gán dạng bài, chưa kiểm mẫu, Đ/S chưa xếp chủ đề và chưa ý nào phân dạng / duyệt) · chưa có form trắc nghiệm / điền ô /
bổ đề / yêu cầu giải / clone · **chưa được dùng ở đâu** (bài trên app, ô chấm, ca test, tự luyện, đáp án chấp nhận, máy chấm, báo lỗi, đo lọt, đề thi kiểu cũ, kho trên lớp) ·
nằm trong tài liệu thì **chỉ đề thi** (ET / BTVN / giáo trình có cấu hình theo mã câu ⇒ gỡ câu khỏi tài liệu trước). Câu vướng ⇒ DB từ chối RIÊNG câu đó kèm lý do; câu khác trong lô vẫn chuyển.

**⭐ Sửa 15/12 (mig `202612151709` — CHƯA ÁP, chờ Thùy gật; chạy thử rồi huỷ đã đạt) — nới rào theo luật 11/12 của câu Hình ("kho của câu lúc nhập chỉ là phán đoán của máy"):**
đoạn rào trên còn đúng TRỪ hai chỗ. **(1) "chưa duyệt · không kho chuẩn" BỎ:** câu còn ở dạng chờ + chưa gán dạng bài / chưa xếp chủ đề Đ/S + không có bản chép còn sống ở Kho trên lớp
= câu CHƯA ở kho nào, dù mang `da_duyet` (dấu của nút "✅ Duyệt đề" trước 12/12 đặt cho mọi câu của đề; `kho_chuan` còn tự true với câu cũ) — chuyển được, bản mới ở kho đích luôn chưa duyệt;
ý con Đ/S mang dấu duyệt mà còn dạng chờ cũng không chặn. **(2) "chưa được dùng ở đâu" BỎ:** câu đã dùng (bài trên app, ô chấm, điểm bài tập, ca test, Đấu trường, tự luyện, báo lỗi, đo lọt,
đề kiểu cũ, tài liệu không phải đề thi) ⇒ đề thi / đề cương trỏ sang mã mới, **câu cũ GIỮ NGUYÊN** (không vào kho rác, không đổi dấu duyệt, thêm ghi chú mã mới ở `kiem_may_ghi`) —
BTVN / buổi học / app không đổi gì; câu cũ đã có dòng ở sổ thì không chuyển lần hai. Kết quả mỗi câu thêm khoá `giu_cau_cu` (null = câu cũ vào kho rác · có chữ = lý do giữ).
Rào GIỮ: kho rác · bản sao · cụm · đã có dạng · đã gán dạng bài · đã kiểm mẫu · Đ/S đã xếp chủ đề / có ý phân dạng · form trắc nghiệm / điền ô / bổ đề / yêu cầu giải / clone / có bản sao ·
bản chép CÒN SỐNG ở Kho trên lớp (xét cả câu Hình giải tích; gỡ bằng "↩ Gỡ khỏi kho" rồi chuyển được) · khối chưa có kho đích. ⭐ Standard của câu đi theo sang mã mới; dấu Kho Test người chọn bỏ.
Vì sao: 15/12 câu vectơ K10 nhập nhầm kho Đại mang dấu duyệt rỗng không duyệt được vào chủ đề Véc tơ (kho Hình giải tích) ở màn đề — 22 câu / 17 đề cuối kì I.
Đo 15/12 (đóng vai trưởng khối, `scripts/_test_chuyen_kho_dau_duyet.mjs --mig …`, huỷ): K10 159/159 câu mang dấu duyệt chuyển được (18 câu cũ giữ), 22/22 câu vectơ duyệt tiếp được vào dạng Véc tơ;
K12 593/593 (81 giữ); K9 43/43 (32 giữ); 100/100 câu chưa duyệt mỗi khối chuyển như cũ; các rào giữ + cổng trưởng khối vẫn chặn. Còn kẹt: câu ĐÃ GÁN dạng bài ở kho sai (chưa có đường gỡ dạng trên màn).

| Hàm | Ai gọi | Cổng |
|---|---|---|
| `fn_kho_cau_chuyen_kho(ma_cau[], kho_dich)` | màn Duyệt kho (nút **⇄ Sang Hình giải tích / Sang Đại số** trên thẻ câu chưa phân dạng, `DuyetCauTab.tsx`) | trưởng khối Toán đúng khối của từng câu trở lên (`_truong_khoi_tro_len`) |
| `fn_phien_kho_chuyen(phien, {sang, ma_cau[]})` | bot phiên Claude: `ban-do.mjs chuyen_kho` | service_role; đóng vai người mở phiên, câu phải đúng môn + khối của phiên, người mở phiên là trưởng khối trở lên; ghi `claude_phien_ghi` viec `kho_chuyen` |
| `_kho_cau_chuyen_kho(ma[], kho_dich, phien)` | lõi, nội bộ (không ai đăng nhập gọi thẳng được) | — |

- Mỗi lượt ≤ 50 câu. Số đo 01/12 (DB thật, chạy trong giao dịch rồi huỷ): 50 câu vectơ K10 **565 ms**, 50/50 qua; 6 câu thử lẫn ca hỏng: 3 qua, 3 bị từ chối đúng lý do (mã không có · khác khối · đã duyệt);
  câu vừa chuyển xếp được ngay vào dạng Véc tơ `NDB00916`; chuyển ngược `hgt → dai` đúng; tài khoản không phải trưởng khối bị chặn.
- Chưa làm: chuyển cả loạt trên màn (hiện từng câu; cả loạt đi qua phiên Claude) · chuyển sang / từ kho Hình–Học (`hinh_hoc_cau_hoi`, khuôn bài học khác) · câu đã gán dạng bài ở kho sai (câu mang dấu duyệt rỗng / đã dùng: xem "Sửa 15/12" ở trên).

## 16. Kho Test (Thùy chốt 01/12/2026 — LUẬT đã chốt, CHƯA build)

> Thùy 01/12: *"Các dạng bài của cả Đại số và Hình–Học, Hình–Luyện đều cần 1 cái kho Test. Hiện tại có Kho trên lớp để làm giáo trình – Kho bài tập để luyện – giờ thêm 1 kho nữa là Kho Test chuyên dùng để tạo các bài Test. T sẽ chọn các bài tiêu biểu nhất để đánh giá cho vào đây. ET, MT sẽ ưu tiên lấy từ kho này trước."*
> Thêm cùng ngày: *"câu nào đã từng ở trong bài test thì rơi luôn vào kho test — giáo viên chọn 1 câu ở kho bài tập làm test thì câu đấy biến thành câu test luôn."* Mockup: `docs/mockup-kho-test.html`.

### 16.1 Luật (Thùy trả lời 8 câu, 01/12)

- **Ba kho của một dạng:** Kho trên lớp (giảng — bảng riêng, không đo) · Kho bài tập (luyện) · **Kho Test** (chỉ để ra bài test). Phạm vi: Đại · Hình giải tích · Hình–Học · Hình–Luyện. KHTN / Lý / Hoá chưa mở.
- **Kho Test KHÔNG phải bảng câu riêng** — là DẤU trên câu đang ở kho bài tập (một bảng nối, §16.2). Mã câu, nội dung, form trắc nghiệm, bản sao, chấm, mastery giữ nguyên. *(Vì sao không làm như Kho trên lớp: kho trên lớp chép sang mã mới được vì không đo; câu test là câu được đo nhiều nhất — chép sang bảng khác thì chấm, mastery, mã đề, báo sai, in đều phải học bảng mới, và bản gốc vẫn nằm lại kho luyện.)*
- **Một câu một kho:** vào Kho Test là rời Kho bài tập — không còn tới học sinh qua tự luyện · bổ trợ · bù · đuổi · đề trên app · bài in giấy, không được gợi ý cho giáo trình / BTVN. Giáo viên chọn tay cho giáo trình / BTVN vẫn thấy, kèm dấu ★ (không cấm — cùng tinh thần `spec-builder` §12 L3). Câu đã chép lên Kho trên lớp ⇒ hiện cờ, không chặn.
- **Hai đường vào:**
  1. **Người chọn** (`nguon = 'chon'`): trưởng khối đúng khối trở lên bấm ☆ ở màn kho. Điều kiện: câu đã vào kho chuẩn, còn sống, đã có dạng bài (Hình–Học: mọi ý còn sống của bài đều kho chuẩn; Hình–Luyện: bài đã duyệt). **Cả họ gốc–bản sao đi theo** (bản sao dành cho mã đề 2 / 3).
  2. **Tự rơi** (`nguon = 'bai_test'`): câu đã nằm trong một bài test — ET, MT đã gán buổi, đề test đầu vào; tính cả ba mã đề. **Chỉ ĐÚNG câu đã nằm trong đề; bản sao chưa thi ở lại Kho bài tập** (Thùy chọn phương án B, 01/12). Lúc rơi: ET khi bấm Lưu; MT khi gán buổi cho lớp (MT mẫu tự lưu liên tục lúc soạn ⇒ không tính lúc soạn). Câu bị thay ra sau khi đã lưu vẫn ở lại.
- **Bỏ ra:** trưởng khối đúng khối trở lên; xoá dòng dấu, câu về lại Kho bài tập. Không ghi lý do, không có thứ tự ưu tiên trong dạng. Bỏ ra một câu tự rơi mà bài test đó được lưu lại ⇒ câu rơi lại.
- **ET, MT ưu tiên Kho Test:** ⚡ Sinh · ↻ Đổi · mã đề 2 / 3 lấy Kho Test của ĐÚNG dạng trước (bài người chọn trước bài tự rơi), hết mới lấy Kho bài tập cùng dạng — không chặn, hàng câu mang cờ "ngoài Kho Test", đầu đề ghi "12 câu: 9 Kho Test · 3 kho bài tập". Trong mỗi tầng giữ luật gợi ý cũ (`spec-builder` §2.3, §2.6). Hộp ✎ Chọn xếp nhóm ★ Kho Test lên đầu, Kho bài tập bên dưới vẫn chọn được.
- **Lặp giữa các lần test của một lớp:** bài lớp đó chưa thi xếp trước; lớp đã thi hết bài Kho Test của dạng ⇒ lặp bài thi lâu nhất, hiện cờ ⟲ (không tự sang Kho bài tập). Chưa làm theo từng học sinh.
- **Không đổi:** bài test trong ca bổ trợ / bù (vẫn theo §3.6). Đề test đầu vào sinh từ MT nên hưởng theo. MT hàng nhánh cũ (khối chưa chạy bản đồ mới) không sửa — gỡ cùng builder cũ.
- **Đếm:** bản đồ khối hiện "Kho Test: n / tổng dạng có bài", chấm thứ 5 trên thẻ dạng / bài học, lọc "dạng chưa có bài Kho Test"; mô hình Hình–Luyện "③ Kho bài · N (★k)".

### 16.2 Dữ liệu (dự kiến — một bảng dùng chung có cột `kho`, CLAUDE §1.6)

- `kho_test_cau` — `kho` (CHECK `dai` · `hgt` · `hinh_hoc` · `hinh_luyen`) · `ma` text · `nguon` (CHECK `chon` · `bai_test`) · `mon` · `boi` (người chọn; chỉ có khi `chon`) · `tai_lieu_id` (bài test đầu tiên làm câu rơi vào; chỉ có khi `bai_test`) · `at`. Khoá chính (`kho`, `ma`, `nguon`). **Bỏ ra = xoá dòng** (thiếu = không có dòng, CLAUDE §1.5).
- **`ma` là gì — khác nhau theo `nguon`:**

  | `kho` | `chon` — mã gốc của HỌ (cả họ là câu test) | `bai_test` — đúng đơn vị đã thi |
  |---|---|---|
  | `dai` · `hgt` | `coalesce(parent_ma_cau, ma_cau)` | `ma_cau` |
  | `hinh_hoc` | `coalesce(bai_y, parent_ma_cau, ma_cau)` | `coalesce(bai_y, ma_cau)` (bài nhiều ý: cả bài) |
  | `hinh_luyen` | `hinh_bai.ma_bai` | `hinh_bai.ma_bai` |

  ⇒ "câu `c` thuộc Kho Test" = có dòng `chon` với `ma` = mã gốc họ của `c`, HOẶC dòng `bai_test` với `ma` = đơn vị thi của `c`. Một câu có thể mang cả hai dòng.
- Dạng không lưu trong bảng — suy từ dạng HIỆN TẠI của câu (câu chuyển dạng thì Kho Test của dạng đổi theo).
- `ma`, `tai_lieu_id` không FK (đối tượng ở nhiều bảng; chỉ nối từ câu đang hiện sang dấu, dòng mồ côi vô hại — như `kho_nhan_loc_gan`, §14.2).
- **Quyền:** RLS bật; đọc = nhân sự; không policy ghi ⇒ ghi chỉ qua RPC có cổng. **⚠ Học sinh không đọc được bảng này** ⇒ điều kiện "không phải câu test" đặt trong hàm chọn câu của học sinh phải chạy bằng quyền chủ (hàm `security definer`), nếu không sẽ lọc hụt im lặng — kiểm từng hàm trước khi áp đợt 5.

### 16.3 Việc theo đợt (mỗi đợt một migration, xin phép Thùy trước khi áp)

| Đợt | Việc | Tình trạng |
|---|---|---|
| 1 | Bảng `kho_test_cau` + `fn_kho_test_gan(kho, ma[], bat)` (cổng trưởng khối đúng khối trở lên, từ chối riêng từng câu kèm lý do) + `fn_kho_test_dem(mon, khoi)` | ✅ ĐÃ ÁP 02/12 — mig `202612021525_kho_test_bang_ham` (bảng đang trống; chưa màn nào gọi). Chạy thử trong giao dịch rồi huỷ trước khi áp: trưởng khối đúng khối cho vào / bỏ ra được cả 4 kho · phó khối, TA, trưởng khối khác khối, người chưa đăng nhập bị chặn · câu chưa kho chuẩn / bài chưa duyệt / mã lạ bị từ chối riêng kèm lý do · 200 câu một lượt 0,8 s · đếm một khối ~50 ms. Chưa kiểm: gọi bằng phiên đăng nhập thật trên app |
| 2 | **Màn Kho Test** (Thùy duyệt mockup 05/12 + thêm: *"kho test cũng phải có UI truy cập như kho trên lớp – kho câu hỏi"*): popup riêng 🎯 Kho Test (`KhoTestModal.tsx`, cùng khuôn `KhoTrenLopModal`) mở từ chip 🎯 n trên thẻ dạng bài · nút 🎯 trong khung chi tiết dạng bài · nút 🎯 trên thẻ bài học Hình–Học · nút 🎯 Kho Test · n cạnh tab mô hình Hình–Luyện; chấm thứ 5 + số "Kho Test n" ở dòng tiến độ khối; dấu ★ + nút ☆ / ★ trên câu gốc ở popup 📚 Kho câu. DB: `fn_kho_test_cua_nut(loai, id)` (câu của Kho Test một nút + quyền) · `fn_kho_test_cua_ma(kho, ma[])` (dấu của một trang câu) — không sửa các hàm đọc kho đang chạy. Lib `src/lib/kho/khoTest.ts`; cờ registry `BDM_MON.khoTest` (chỉ Toán). Hộp chọn của builder (`fn_tl_bdm_cau` · `fn_tl_hh_cau`) chuyển sang đợt 3 cùng phần ưu tiên. *Lệch mockup:* bỏ ô lọc "★ Kho Test" trong popup 📚 (popup 🎯 đã làm việc đó; lọc thật phải ở DB vì kho phân trang 40 câu) | ✅ ĐÃ ÁP 05/12 — mig `202612050958_kho_test_doc` + code màn. Chạy thử trong giao dịch rồi huỷ: popup đọc đúng cả 4 kho (họ gốc + 3 bản sao · câu tự rơi kèm tên ET · bài nhiều ý 3 ý · câu đơn · bài Hình–Luyện), phó khối / TA xem được nhưng `duoc_sua = false`, chưa đăng nhập bị chặn; dấu một trang 40 câu ~60 ms, popup dạng đông nhất ~60 ms. **Mở trên màn thật 05/12 (phiên đăng nhập của Thùy, chỉ xem, không ghi):** chấm thứ 5 trên thẻ dạng bài · nút 🎯 trong khung chi tiết · popup 🎯 + hộp 📥 (dạng bài K8, mô hình MH.072) · ☆ Kho Test trên câu ở popup 📚 · nút 🎯 + chấm trên thẻ bài học Hình–Học · nút 🎯 Kho Test · n cạnh tab mô hình — không lỗi console. Sửa sau khi xem: hộp 📥 hiện đủ 4 phương án + đáp án của câu trắc nghiệm. Chưa bấm cho vào / bỏ ra thật (Kho Test vẫn trống) |
| 3 | Ưu tiên ở ET / MT. DB: bậc Kho Test MỘT nguồn `fn_kho_test_hang(ma[])` (0 người chọn · 1 tự rơi · 2 ngoài) · thân `fn_tl_bdm_goi_y` chuyển sang `fn_tl_bdm_goi_y_uu(…, p_test, p_lop)`, hàm cũ giữ chữ ký và gọi với `p_test = false` (giáo trình / BTVN / luyện lại không đổi) · Hình–Học đối xứng `_tl_hh_goi_y_uu` + cửa `fn_tl_hh_goi_y_bai_uu` · `fn_tl_bdm_et_ma_de` (bản sao của câu đề 1 → Kho Test → như cũ) · `fn_mt_goi_y_ds` (Đúng/Sai K12). Có lớp (ET) ⇒ bài lớp đó chưa thi trước, đã thi thì bài thi lâu nhất. Màn: ET / MT gọi cửa mới; hàng câu ET có cờ ★ Kho Test / ngoài Kho Test + dòng tổng; hộp ✎ Chọn của ET / MT (`ChonCauBdm` · `ChonCauHoc`, prop `uuTienTest`) đưa câu ★ lên đầu mỗi dạng. **Chưa làm trong đợt này:** cờ trên hàng câu MT · xếp bài Hình–Luyện của ET / MT (đang tính ở client `goiYMaDeBaiKho`) | ✅ ĐÃ ÁP 05/12 — mig `202612051025_kho_test_uu_tien` + code màn. Chạy thử trong giao dịch rồi huỷ: **so cũ–mới 527 phép, 0 lệch** khi Kho Test trống (40 dạng bài × 4 kiểu số câu × 3 bản · 8 nhóm cả nhóm như giáo trình · 12 bài học Hình–Học · 7 bộ mã đề); ~190 ms một lượt gợi ý, như cũ. Có dấu: họ câu xếp 36/37 theo luật cũ lên đầu bản test, bản cũ (giáo trình) không đổi · mã đề lấy họ Kho Test khi câu đề 1 không có bản sao · Hình–Học, Đúng/Sai MT lên đầu · câu lớp đã thi lùi từ 24/30 xuống 30/30 |
| 4 | Luật "tự rơi" bằng TRIGGER (không nhờ app nhớ): chèn / đổi câu trong tài liệu `et` · `mt_buoi` · `de_test_dau_vao` (trigger cấp câu lệnh trên `tai_lieu_cau`) + mã đề 2/3 (`cau_hinh.etMaDe`, trigger trên `tai_lieu`) ⇒ `_kho_test_roi` chèn dấu `bai_test` (Đại · HGT: đúng câu · Hình–Học: cả bài nhiều ý); MT mẫu không tính; không xoá dấu khi câu bị thay. **Hình–Luyện chưa rơi** (hàng Hình MT là `HINH:<uuid>`, bài Hình–Luyện của ET ở `hinh_gt_*`). Lượt đánh dấu bài test cũ là file RIÊNG (4b): đếm 05/12 — Đại 7.912 câu từ 1.075 bài test · HGT 385 · Hình–Học 347 đơn vị | ✅ ĐÃ ÁP 05/12 (Thùy "Áp cả hai") — mig `202612051059_kho_test_tu_roi` (trigger) rồi `202612051100_kho_test_danh_dau_bai_test_cu` (ghi một lần): `kho_test_cau` = Đại 7.912 · HGT 385 · Hình–Học 347, mọi dòng nguồn `bai_test`. Chạy thử trong giao dịch rồi huỷ: lưu lại ET ⇒ dấu đúng 6 câu đề 1 + 12 câu mã đề 2/3 · MT gán buổi rơi · giáo trình buổi và MT mẫu KHÔNG rơi · xoá câu khỏi đề ⇒ dấu giữ · lượt lưu ET 97 → 98 ms (K28) · chạy lại lượt đánh dấu không thêm dòng |
| 5 | Rút câu Kho Test khỏi luyện. Điều kiện MỘT nguồn `fn_kho_dk_ngoai_test_sql()` (chỉ dùng `c.ma_cau`: dấu tự rơi tra chỉ mục mới `(ma, nguon)` + mã mở rộng `fn_kho_test_ma_mo_rong()` cho họ người chọn và bài nhiều ý Hình–Học — không dùng danh sách gộp ~8.600 mã vì đo 65 ms / lượt). Gắn vào: cổng `_kho_dk_mcq_sql` · `_kho_dk_tln_sql` (16 hàm đi qua, đều chạy quyền chủ — đã soát) · bài in giấy `_btnhe_chon_loai` · `_btyeu_chon_cau_giay` · `_htd_chon_cau_bat_ky` · bộ đếm `fn_duoi_so_cau_giay` · gợi ý giáo trình / BTVN `fn_tl_bdm_goi_y_uu(p_test = false)` · `_tl_hh_goi_y_uu(false)` · `_tl_hh_goi_y_nguyen_bai`. `fn_btk_goi_y*` chỉ ĐẾM bài Hình–Luyện in được (chưa có dấu Hình–Luyện) ⇒ không sửa. Danh sách dạng thiếu câu luyện: `docs/kho-test/dot5-dang-thieu-cau-luyen.md` (15 dạng hết sạch câu · 32 hết trắc nghiệm · 68 còn < 5 trắc nghiệm) | ✅ ĐÃ ÁP 05/12 — mig `202612051206_kho_test_rut_khoi_luyen` (KHÔNG thêm chỉ mục `(ma, nguon)` như dự kiến: đo thấy có chỉ mục thì cổng trên cả bảng Đại 272 → 512 ms, không có thì 266 → 287 ms). Chạy thử trong giao dịch rồi huỷ, dạng cũ `T110000000` + bài học `HH00109`: câu Kho Test còn lọt = 0 ở cổng TN (2.029 → 1.896) · cổng TLN (524 → 485) · bổ trợ yếu · phiếu giấy bổ trợ · sau giờ · đuổi (đếm 2.954 → 2.763) · Hình in giấy (295 → 252) · gợi ý giáo trình Đại (157 → 92) và Hình (295 → 252); câu khác giữ nguyên; ET vẫn dùng câu Kho Test. Một lượt chọn câu bổ trợ ~67 → ~80 ms. Sau khi áp, DB thật: cổng TN Đại 0 câu Kho Test lọt / 28.074 |

### 16.4 Số đo 01/12 (DB thật, chỉ đọc)

- Quy mô: Đại 1.965 dạng bài (1.762 có câu) · Hình giải tích 119 · Hình–Học 94 bài học · Hình–Luyện 68 mô hình (24 có bài; 67 bài đã duyệt).
- Câu đã nằm trong bài test tới 01/12 (ET + MT + đề test đầu vào, cả mã đề 2 / 3): Đại 7.790 câu (4.437 họ gốc) · Hình giải tích 340 · Hình–Học 402 câu (269 bài). Hình–Luyện chưa đếm (đề lưu hàng Hình bằng khoá `HINH:<uuid>`).
- Tác động của đợt 4 + 5 lên kho luyện Đại nếu đánh dấu cả bài test cũ (phương án B đã chọn): 7.614 / 57.751 câu kho chuẩn rời luyện (13%); trắc nghiệm cho app 5.047 / 31.105 (16%); **40 dạng hết câu trắc nghiệm để luyện trên app, 76 dạng tụt dưới 5** — xuất danh sách các dạng này trước khi ghi. *(Phương án A — kéo cả bản sao — là 25% / 30% / 100 dạng / 174 dạng; không chọn.)*
- Tốc độ về sau: tháng 11 có ~1.700 câu Đại vào đề; khi ET / MT đã ưu tiên Kho Test thì dòng chảy này tự chậm lại.

### 16.5 Chưa quyết / để sau

- `spec-giai-bai` §C11 (bảng kho đích của "bài lẻ theo chỉ định") cần thêm dòng **Test** — CHƯA sửa: sửa Phần C là đổi mã `luat:` trong lúc các phiên khối đang có tệp soạn dở; gom vào lượt sửa luật kế tiếp.
- Không lưu lịch sử bỏ ra (như nhãn lọc). Cần vết thì thêm trigger ghi sổ — chờ Thùy nói.
- Câu Đúng/Sai (xếp theo chủ đề, không có dạng bài): cho vào Kho Test được, nhưng không vào số đếm theo dạng.

## 17. Tag trên câu (⭐ Standard · 🔁 Giải lại · 🖼 Vẽ lại hình) + ⇄ Chuyển kho giữa 3 kho của một dạng (Thùy chốt 05/12/2026 — LUẬT đã chốt · T1 + T2 ĐÃ BUILD 05/12, T3 ĐÃ BUILD 06/12, T4–T5 chưa)

> Thùy 05/12: *"Kho câu hỏi hiện tại đã được AI duyệt, cơ bản là dùng được. Sau này đẩy thêm tài liệu thì càng nhiều câu, và thực tế khi dạy học luôn có một số câu kiểu 'Rất hay' — những câu này nên ưu tiên được dùng trước, khi nào dùng hết mới đến câu khác."* · *"Một số câu giải sai, không đúng ý — cần tag để sau này Claude đọc và giải lại."* · *"Vẽ lại hình — hình xấu cần vẽ lại."* · *"Một dạng có 3 kho: kho trên lớp, kho test, kho bài tập — cần một tính năng luân chuyển dễ dàng giữa 3 kho."*
> Thùy trả lời 6 câu cùng ngày (bảng §17.6). Mockup (Thùy duyệt 05/12): `docs/mockup-tag-chuyen-kho.html`. Phần dưới là luật + thiết kế CTO tự quyết theo luật đã có (đánh dấu **CTO**) — Thùy sửa là thành luật của Thùy.

### 17.1 Luật chung của 3 tag

- **Phạm vi:** như Kho Test (§16.1) — Đại · Hình giải tích · Hình–Học · Hình–Luyện; ⭐ Standard có thêm Kho trên lớp (Đại và Hình giải tích `LOP…` — chung bảng `dai_cau_lop`, khoá theo dạng bài của bản đồ chung · Hình–Học `HHL…`). KHTN / Lý / Hoá chưa mở (khuôn chung có cột `kho`, mở = nới CHECK + một dòng registry — CLAUDE §1.6).
- **Quyền gắn / gỡ cả 3 tag: trưởng khối ĐÚNG KHỐI của câu trở lên** (trưởng bộ môn, quản trị) — Thùy 05/12. Phó khối, GV, TA không gắn; họ vẫn có 🚩 Báo sai và ✎ Cần sửa như cũ (§6). Cổng dùng lại `_truong_khoi_tro_len` (như `fn_kho_test_gan`).
- **Gắn ở đâu:** trên thẻ câu ở cả 3 popup của dạng (📚 Kho câu · 🏫 Kho trên lớp · 🎯 Kho Test) + màn Duyệt kho; có "☑ Chọn nhiều" để gắn cả loạt (dùng lại `ThanhChonNhieu` / `OTickBai` của §14). Builder (hộp ✎ Chọn của ET / MT / giáo trình / BTVN) **chỉ hiện dấu**, không gắn (cùng luật nhãn lọc §14.1).

### 17.2 ⭐ Standard — câu "rất hay", dùng trước

- **Đơn vị gắn (CTO):** như dấu "người chọn" của Kho Test — **mã gốc HỌ** (`coalesce(parent_ma_cau, ma_cau)`; Hình–Học `coalesce(bai_y, parent_ma_cau, ma_cau)`; Hình–Luyện `ma_bai`) ⇒ bản sao (dùng cho mã đề 2 / 3) hưởng theo gốc. Kho trên lớp: đúng `ma_cau` (`LOP…` / `HHL…`, không có bản sao).
- **Ưu tiên ở 3 nơi (Thùy 05/12):**

  | Nơi | Ưu tiên thế nào | "Dùng hết" tính theo |
  |---|---|---|
  | **ET / MT sinh đề** (⚡ Sinh · ↻ Đổi · mã đề 2 / 3) | Thứ tự tầng: **Kho Test ⭐ → Kho Test → Kho bài tập ⭐ → Kho bài tập** (trong Kho Test vẫn "người chọn trước tự rơi", §16.1). Trong mỗi tầng giữ luật cũ (bài lớp chưa thi trước, `spec-builder` §2.3, §2.6) | LỚP: câu ⭐ lớp đó chưa thi xếp trước; lớp đã thi hết câu ⭐ của dạng ⇒ xuống câu không ⭐ (khác Kho Test: KHÔNG lặp câu ⭐ đã thi — "dùng hết mới đến câu khác") |
  | **Giáo trình / BTVN / luyện lại** (gợi ý `fn_tl_bdm_goi_y` · `_tl_hh_goi_y`) | Câu ⭐ lên trước trong mỗi dạng, rồi luật gợi ý cũ (tránh tài liệu buổi gần nhất) | LỚP: câu ⭐ đã có trong tài liệu của lớp ⇒ xuống sau |
  | **App HS + bổ trợ** (tự luyện · bổ trợ · bù · đuổi · đề trên app · bài in giấy — mọi hàm đi qua `_kho_dk_mcq_sql` / `_kho_dk_tln_sql`, `_btyeu_chon_cau`, `tu_luyen_chu_de_sinh`, `_btnhe_chon_loai`…) | Trong tập câu ĐỦ điều kiện (§3.6 không đổi), câu ⭐ **em chưa làm** chọn trước; điều kiện chọn câu không đổi — ⭐ chỉ đổi THỨ TỰ, không nới / siết tập câu | HỌC SINH: em đã làm câu ⭐ (có dòng `bai_test_cau` của em) ⇒ xuống sau |

- **Kho trên lớp (CTO):** ⭐ **chỉ hiện dấu, không đổi thứ tự** — thứ tự trong kho trên lớp là chuỗi giảng do người xếp (`xepCauLop`), máy không được đảo.
- **Không đo:** ⭐ không vào mastery, không vào phân dạng, không lên app HS / PH (học sinh không thấy dấu).
- **Một nguồn công thức thứ tự (CTO):** mở rộng hàm bậc của Kho Test đợt 3 (`fn_kho_test_hang`, mig `202612051025` ĐÃ ÁP 05/12) bằng migration MỚI: thêm bậc ⭐ vào cùng hàm (giữ chữ ký cũ, thêm cột / tham số có mặc định), các cửa `fn_tl_bdm_goi_y_uu` · `_tl_hh_goi_y_uu` · `fn_tl_hh_goi_y_bai_uu` dùng bậc mới. Mọi hàm chọn câu gọi hàm này, không tự viết điều kiện ⭐ riêng (CLAUDE §2.0 "công thức tồn tại 2 nơi = sai").

### 17.3 🔁 Giải lại · 🖼 Vẽ lại hình — nút một chạm, đổ vào hàng ✎ Cần sửa

- **Không phải bảng tag riêng** — là một **nhận xét** trong luồng có sẵn `kho_nhan_xet` (`docs/quy-trinh-sua-theo-nhan-xet.md`, Thùy 05/12 chọn "đổ vào hàng ✎ Cần sửa"): 🔁 = `khau = 'loi_giai'`, 🖼 = `khau = 'hinh'`, `noi_dung` mở đầu bằng nhãn `[Giải lại]` / `[Vẽ lại hình]` + ghi chú tuỳ chọn (trống ⇒ chỉ nhãn — thoả CHECK `noi_dung <> ''`). **Tag đang bật = có nhận xét nhãn đó chưa xử lý** — trạng thái SUY, không lưu cờ (CLAUDE §4 pure-derive) ⇒ Claude ghi xử lý xong là tag tự tắt, không ai phải gỡ.
- **Gỡ tay** (bấm nhầm): người gắn / trưởng khối ghi xử lý `khong_sua` "người gỡ tag" (bảng chỉ thêm, không xoá dòng nhận xét).
- **Trong lúc chờ: câu VẪN dùng bình thường** (không rút khỏi HS, không rút khỏi sinh đề). Câu sai đáp số đến mức không dùng được ⇒ đó là 🚩 Báo sai loại "tính sai" (§6), không phải 🔁.
- **Claude làm (mỗi tối + khi Thùy gọi "sửa theo nhận xét"):** `nhan-xet.mjs --ds` nhặt cùng hàng; nhãn `[Giải lại]` ⇒ **giải lại TOÀN BỘ** lời giải theo `spec-giai-bai` (Phần A + mục khối của câu; đổi đáp số ⇒ giải mù kiểm lại; form TN tự thu hồi bằng trigger `<kho>_thu_hoi_form_tn`); nhãn `[Vẽ lại hình]` ⇒ vẽ bằng code theo §13 (`ve_hinh_lib` → `gan_hinh.mjs --thay`), không cắt ảnh sách.
- **Sửa xong có hiệu lực NGAY, người hậu kiểm** (Thùy 05/12 — cùng luật báo sai 18/11): Claude KHÔNG đụng `da_duyet` ⇒ câu đã duyệt dùng luôn bản mới; dòng `kho_nhan_xet_xu_ly` `da_sua` + "đã sửa gì" hiện ở thẻ câu (hộp xanh như ✎ Cần sửa) để trưởng khối hậu kiểm; sai thì gắn lại tag kèm ghi chú. Mọi đổi nội dung tự vào `kho_sua_log` (trigger) ⇒ xem được bản trước.
- **Đếm việc tồn:** số câu đang 🔁 / 🖼 theo khối hiện ở hàng ✎ Cần sửa sẵn có (`fn_kho_nhan_xet_dem`); thêm lọc "🔁 / 🖼 đang chờ" trong popup 📚 (lọc ở DB — kho phân trang 40 câu).

### 17.4 ⇄ Chuyển kho giữa Kho trên lớp · Kho bài tập · Kho Test

Thùy 05/12 chọn **DI CHUYỂN — câu rời kho cũ** (không phải chép). Ba kho khác bản chất (§16.1) nên mỗi cặp đi một đường, nhưng **người dùng chỉ thấy một nút ⇄ Chuyển kho** (một hộp: chọn kho đích; sang Trên lớp thì chọn thêm vai 📘 Giảng / ✏ Luyện trên lớp), có ở thẻ câu của cả 3 popup + "☑ Chọn nhiều". Một RPC duy nhất `fn_kho_cau_chuyen_3kho(kho, ma[], dich, vai?)`, câu vướng bị từ chối RIÊNG kèm lý do, câu khác trong lô vẫn chuyển (cùng khuôn §15).

| Từ → Đến | Cách làm ở DB | Mã câu |
|---|---|---|
| Bài tập ⇄ Test | bật / tắt dấu `kho_test_cau` `chon` (dùng lại lõi `fn_kho_test_gan`). Test → Bài tập với câu **tự rơi**: xoá dòng `bai_test`; bài test đó được lưu lại thì câu rơi lại (§16.1) | giữ nguyên |
| Bài tập / Test → Trên lớp (Đại · Hình giải tích · Hình–Học) | tạo câu mới ở `dai_cau_lop` / `hinh_hoc_cau_lop` (lõi chép sẵn có `fn_dai_lop_chep_tu_kho` / `fn_hh_lop_chep_tu_kho`, nhớ `nguon_ma_cau`), xếp cuối chuỗi vai đã chọn ⇒ câu cũ vào **kho rác** ghi "đã sang Kho trên lớp mã … — KHÔNG khôi phục" + bỏ dấu Kho Test | mã mới (`LOP…` / `HHL…`) |
| Trên lớp → Bài tập (Đại · Hình–Học) | tạo câu mới ở `dai_cau_hoi` / `hinh_hoc_cau_hoi` (mã cấp cùng khoá với `fn_bdm_nhap_cau`), gán dạng bài = dạng bài của câu lớp (`*_bdm_gan_cau` nguồn `nguoi`); **người chuyển = người duyệt** (Thùy 05/12): `da_duyet = true`, `duyet_nguon = 'nguoi'`, `duyet_boi` = người bấm ⇒ vào kho chuẩn ngay; form TN sinh sau theo dây chuyền thường ⇒ câu lớp cũ vào kho rác ghi mã mới | mã mới (`T1…` / `HHC…`) |
| Trên lớp → Test | như dòng trên + bật dấu `chon` trong CÙNG giao dịch | mã mới |

- **⭐ Kho Hình: chuyển là chuyển CẢ CHUỖI (Thùy 06/12 — "ở kho hình chuyển là chuyển cả chuỗi").** Hình–Học: đơn vị chuyển = cả bài nhiều ý (mọi ý còn sống của `bai_y`, giữ thứ tự a → b → c) — bấm ⇄ ở đầu thẻ bài, KHÔNG có ⇄ trên từng ý; câu đơn = câu đó. Hình–Luyện: cả bài kho (`hinh_bai` + mọi `hinh_y`). Cùng đơn vị với ⭐ (§17.2) và Kho Test (§16). Rào xét cho CẢ chuỗi: một ý vướng ⇒ từ chối cả chuỗi kèm lý do ý nào, không chuyển lẻ phần còn lại. Sang Kho trên lớp (Hình–Học): chuỗi thành các câu `HHL…` đứng liền nhau trong cùng vai, đúng thứ tự ý, nhớ nguồn từng ý (CTO — Kho trên lớp chưa có bài nhiều ý; cách hiện chuỗi ở Kho trên lớp và chiều ngược Trên lớp → Bài tập chốt ở mockup T3).
- **Rào (CTO, theo luật chuyển §15 — ngoại lệ mã gốc bất biến, Thùy đã gật thường trực 01/12):**
  - Câu kho luyện (Bài tập / Test) đổi sang mã mới **chỉ khi chưa được dùng ở đâu** (cùng danh sách §15: bài trên app, ô chấm, ca test, tự luyện, đáp án chấp nhận, máy chấm, báo lỗi, đo lọt, tài liệu…), **không có bản sao**, không cụm, chưa có form TN / điền ô. Câu đã dùng ⇒ từ chối kèm lý do "đã dùng ở …", gợi ý dùng nút **📋 Chép lên Kho trên lớp** sẵn có (câu cũ ở lại). *Vì sao:* câu đã được đo mang lịch sử ở mã cũ; đưa vào rác thì lịch sử vẫn resolve nhưng câu biến khỏi kho luyện — chỉ chấp nhận khi chưa có gì bám vào.
  - Câu Kho trên lớp → Bài tập / Test: **được chuyển cả khi đã dùng trong giáo trình** (kho trên lớp không đo; tài liệu trỏ mã `LOP…` vẫn resolve từ kho rác, `spec-builder` §1). Phải **đủ đáp án** theo `_bdm_du_dap_an` (vì người chuyển ký duyệt) — thiếu ⇒ từ chối "sửa ở Kho trên lớp trước".
  - **Hình giải tích chuyển được sang Kho trên lớp như Đại số (Thùy 08/12: "mở ra bình thường như đại số thôi chứ"; mig `202612081754`).** Kho trên lớp của Hình giải tích là chính bảng `dai_cau_lop` (khoá theo dạng bài của bản đồ chung; câu lớp mã `LOP…`, khoá kho `dai_lop` cho ⭐ / nhãn hình / lệnh vẽ); dạng lấy từ `hgt_bdm_gan_cau`; rào "câu đã dùng" như Đại (cộng đề thi kiểu cũ · kiểm mẫu phân dạng · Đúng/Sai theo chủ đề). Chiều ngược Trên lớp → Bài tập / Test về đúng kho `hgt` theo nhánh của dạng (có từ trước). Lúc duyệt ở màn đề thì CHÉP (§18.2, mig `202612081745`). **Hình–Luyện** chưa có Kho trên lớp ⇒ chỉ có cặp Bài tập ⇄ Test. Máy kiểm: `node scripts/_test_chuyen_kho_hgt_len_lop.mjs` (chạy thử rồi huỷ).
- **Đi theo câu (CTO):** dấu ⭐ (đổi khoá sang mã mới cùng giao dịch) · nhận xét 🔁 / 🖼 đang mở · nhãn nguồn hình · lệnh vẽ hình · nhãn lọc (§14) — như bước 3 §15.
- **Sổ:** dùng lại `kho_cau_chuyen_kho` (mã cũ → mã mới, người) — **nới CHECK** `kho_cu` / `kho_moi` thêm `dai_lop` · `hinh_hoc` · `hinh_hoc_lop`. Bài tập ⇄ Test không đổi mã ⇒ không ghi sổ này (vết nằm ở `kho_test_cau`).
- **Chi tiết CTO quyết lúc build T3 (06/12) — đúng như hàm đang chạy:**
  - Rào sang Trên lớp = danh sách §15 (bỏ "đã xếp dạng bài" — đó là chỗ câu đang đứng; bỏ Kho Test — dấu `chon` bị gỡ) **+ thêm:** nhận xét / 🔁 / 🖼 đang chờ xử lý (Kho trên lớp không có hàng ✎ Cần sửa) · đã có bản chép ở Kho trên lớp (📋) · Hình: đã có sơ đồ lời giải (`hinh_hoc_cau_so_do` — Kho trên lớp chưa có chỗ giữ) · câu Đúng/Sai (Kho trên lớp chưa nhận). Câu chưa duyệt vẫn sang lớp được (lớp không đo); câu lớp mới `da_duyet = false` như 📋 Chép.
  - ⭐ của bài nhiều ý ⇒ mỗi câu `HHL` mới một dấu. Nhãn nguồn hình / lệnh vẽ khoá theo từng ý thì đi theo ý; khoá theo mã bài `HHB…` thì ở lại bài cũ (bài hết ý sống ⇒ tự ẩn, không ghi `hinh_hoc_bai_y` — bảng đó dính khoá bản đồ). Nhãn lọc §14 ở lại mã cũ (Kho trên lớp chưa có nhãn; dòng mồ côi vô hại).
  - Trên lớp → Bài tập: dạng bài nhánh `hgt` ⇒ vào `hgt_cau_hoi`; câu Đúng/Sai Đại ⇒ vào kho Đ/S của chủ đề chứa dạng bài (ý mang mã dạng chờ, như nhập lẻ) — Hình Đ/S thì từ chối. Câu `HHL` tách từ bài nhiều ý (nguồn là một ý) ⇒ **chưa chuyển ngược** (không dựng lại chuỗi từ từng câu — thà từ chối còn hơn dựng sai).

### 17.5 Dữ liệu + việc theo đợt (mỗi đợt một migration, xin phép Thùy trước khi áp)

- **Bảng mới DUY NHẤT:** `kho_cau_tag` — `kho` (CHECK `dai` · `hgt` · `hinh_hoc` · `hinh_luyen` · `dai_lop` · `hinh_hoc_lop`) · `ma` text (mã gốc họ, §17.2) · `tag` (CHECK `standard` — để cột, thêm tag về sau = nới CHECK, không đẻ bảng) · `mon` · `boi` · `at`. Khoá chính (`kho`, `ma`, `tag`). Gỡ = xoá dòng (CLAUDE §1.5). RLS: đọc nhân sự, không policy ghi. ⚠ Như §16.2: học sinh không đọc được bảng này ⇒ hàm chọn câu của HS phải đọc qua hàm `security definer` — kiểm từng hàm, đo trước–sau (K19).
- 🔁 / 🖼 không cần bảng (dùng `kho_nhan_xet`).

| Đợt | Việc | Tình trạng |
|---|---|---|
| T1 | Bảng `kho_cau_tag` + `fn_kho_tag_gan(kho, ma[], tag, bat)` · `fn_kho_can_lam_lai(kho, ma[], 'giai_lai'\|'ve_lai', ghi_chu?)` (ghi `kho_nhan_xet`, cổng trưởng khối đúng khối) · `fn_kho_tag_cua_ma(kho, ma[])` (dấu ⭐ / 🔁 / 🖼 của một trang câu, một lượt gọi) · thêm khi làm: `fn_kho_tag_da_xem(kho, ma[])` + bảng `kho_nhan_xet_hau_kiem` (nút ✓ Đã xem của mockup) · sửa trigger `_bao_sai_dong_theo_nhan_xet` bỏ qua nhận xét của tag (không thì gỡ 🔁 sẽ đóng nhầm báo sai đang mở của câu thành "không lỗi") · lib `src/lib/kho/tagCau.ts` | ✅ ĐÃ ÁP 05/12 — mig `202612051139_kho_cau_tag` (bảng đang trống; chưa màn nào gọi). Chạy thử trong giao dịch rồi huỷ, **28/28 đạt**: ⭐ bản sao quy về gốc họ · câu chưa kho chuẩn / mã lạ / tag lạ bị từ chối riêng · Hình–Học bài nhiều ý quy về mã bài, 🖼 ghi cho cả 3 ý · Hình–Luyện ghi đúng khoá `hinh_bai·toan·id` · Kho trên lớp có ⭐, không có 🔁 · gửi lần 2 không đẻ trùng · hàng ✎ Cần sửa thấy câu `cho_sua` · gỡ 🔁 không đóng báo sai đang mở · Claude xử lý ⇒ tag tắt, hộp xong hiện ⇒ ✓ Đã xem ẩn · phó khối 8, trưởng khối 9, OPS bị chặn ghi nhưng đọc được dấu · chưa đăng nhập bị chặn (cả REST: 401). Số đo: dấu một trang 40 câu **77 ms** · gắn ⭐ 200 câu 0,7 s · gửi 🔁 200 câu 0,7 s |
| T2 | Màn: nút ⭐ 🔁 🖼 trên thẻ câu 3 popup + Duyệt kho, "☑ Chọn nhiều", lọc "⭐" và "🔁 / 🖼 đang chờ" ở DB; builder hiện dấu ⭐; `nhan-xet.mjs` nhận nhãn `[Giải lại]` / `[Vẽ lại hình]` | ✅ **ĐÃ ÁP 05/12** (phần làm): mig `202612051201_kho_cau_tag_loc` — `fn_bdm_kho_cau_tag` · `fn_hh_kho_cau_tag` (BỌC NGOÀI hàm đọc kho cũ, giữ thứ tự, lọc rồi mới cắt trang — đường đọc thường không đổi; Hình–Học bài nhiều ý: ý nào khớp ⇒ cả bài) · `fn_kho_tag_dem_nut` (số trên thanh lọc); một điều kiện khớp `_kho_tag_khop` cho cả lọc lẫn đếm. Đo: lọc ⭐ 110–241 ms ở dạng bài / nhóm / bài học đông nhất. Màn: component chung `src/screens/kho/TagCau.tsx` (`useTagCau` · `DauTagCau` · `NutTagCau` · `HopTagCau` · `ThanhLocTag` · `ThanhChonTag`) gắn vào 📚 Kho câu (Đại · HGT · Hình–Học: dấu + nút + hộp chờ / xong + thanh lọc Tag + ☑ Chọn nhiều, gộp chung thanh với nhãn lọc §14) · 🎯 Kho Test (dấu + nút trên mỗi đơn vị; 🔁 / 🖼 riêng một bản sao làm ở 📚) · 🏫 Kho trên lớp (chỉ ⭐). Cờ registry: dùng chung `khoTest` (phạm vi tag = phạm vi Kho Test, §17.1). ⭐ chỉ nút ở câu gốc; 🔁 / 🖼 ở mọi câu. `nhan-xet.mjs --ds` gắn `tag` + `--tag giai_lai\|ve_lai`; bước 6d `docs/quy-trinh-sua-theo-nhan-xet.md`. Kiểm trên app (admin, localhost): gắn / lọc / gỡ ⭐ Đại + Hình–Học bài nhiều ý (đếm 3 = 3 ý), hộp chờ / xong dựng bằng dữ liệu giả trên màn, DB sạch sau khi thử. **CHƯA làm (dời):** tab ✅ Duyệt kho + kho Hình–Luyện (CayNhanh) · dấu ⭐ trong builder (làm cùng T4, khi ⭐ bắt đầu đổi thứ tự) · nút "So bản trước" (đọc `kho_sua_log`) |
| T3 | ⇄ Chuyển kho: `fn_kho_cau_chuyen_3kho` + nới CHECK `kho_cau_chuyen_kho` + hộp ⇄ trên 3 popup | ✅ **ĐÃ ÁP 06/12** — mig `202612061158_kho_cau_chuyen_3kho`: cửa `fn_kho_cau_chuyen_3kho(kho, ma[], dich, vai?)` (`kho` = kho NGUỒN theo mã tag §17: `dai` · `hgt` · `hinh_hoc` · `hinh_luyen` · `dai_lop` · `hinh_hoc_lop`; `dich` = `bai_tap` · `test` · `lop`; trả `{ok: [{ma, ma_moi[]}], loi: [{ma, loi}]}`) + 3 lõi nội bộ không cho client gọi (`_kho3_vuong` — vướng một lượt cả lô · `_kho3_vao_lop` · `_kho3_ra_lop`); nới CHECK `kho_cau_chuyen_kho` (+`dai_lop` · `hinh_hoc` · `hinh_hoc_lop`) và `kho_hinh_nguon` / `kho_hinh_lenh_ve` (+`dai_lop`, để nhãn nguồn hình đi theo câu Đại sang lớp). Bài tập ⇄ Test gọi thẳng `fn_kho_test_gan`. Chạy thử trong giao dịch rồi huỷ **29/29 đạt** (câu thử dựng ngay trong giao dịch). Màn: hộp `HopChuyenKho` (`src/screens/kho/TagCau.tsx`, đúng mockup) + nút **⇄ Chuyển kho** cạnh ⭐ 🔁 🖼 trên 📚 (câu gốc; bài nhiều ý Hình ở đầu thẻ bài) · 🎯 · 🏫 + trong thanh ☑ Chọn nhiều của 📚; xong thì vá tại chỗ (sang lớp ⇒ câu rời 📚; Bài tập ⇄ Test ⇒ hỏi lại dấu ★; 🏫 ⇒ câu rời chuỗi; 🎯 tải lại nền). Số đo: vướng 50 câu một lượt 0,3–0,7 s · chuyển 1 câu 0,12 s · chuỗi Hình 3 ý 0,15 s. **Thực tế dữ liệu (đo 06/12):** 50/50 câu Đại K8 kho chuẩn mới nhất đã dùng (form TN · đấu trường · tự luyện · tài liệu) ⇒ Bài tập → Trên lớp gần như luôn bị từ chối, đúng luật — đường dùng thật là 📋 Chép; Hình–Học K8 thì 27/30 bài nhiều ý còn sạch. Kiểm trên app (admin, localhost): hộp mở đúng ở 3 popup, ô kho đang đứng / kho chưa có bị khoá, đổi lời giải thích theo cặp; KHÔNG bấm Chuyển trên câu thật. Qua REST: hàm có trong schema cache, khoá công khai bị chặn (401), lõi `_kho3_*` không lộ |
| T4 | ⭐ ưu tiên ở ET / MT + giáo trình / BTVN: thêm bậc ⭐ vào `fn_kho_test_hang` (Kho Test đợt 3 đã áp 05/12) · giáo trình / BTVN hiện gọi cửa cũ với `p_test = false` ⇒ thêm công tắc riêng cho ⭐ (giáo trình hưởng ⭐ nhưng KHÔNG hưởng Kho Test). So cũ–mới khi chưa có ⭐ nào phải 0 lệch | chưa làm |
| T5 | ⭐ ưu tiên ở app HS + bổ trợ: cùng lượt với Kho Test đợt 5 (cùng các hàm chọn câu) | chưa làm — làm sau cùng |

### 17.6 Thùy trả lời 05/12

| Câu | Thùy chọn |
|---|---|
| ⭐ ưu tiên ở đâu | ET / MT sinh đề · Giáo trình / BTVN · App HS + bổ trợ (cả ba) |
| Ai gắn / gỡ 3 tag | Cả 3: trưởng khối trở lên |
| 🔁 / 🖼 chạy thế nào | Nút một chạm, đổ vào hàng ✎ Cần sửa; câu vẫn dùng trong lúc chờ |
| Sửa xong | Có hiệu lực ngay, người hậu kiểm |
| Chuyển kho | Di chuyển — rời kho cũ |
| Trên lớp → Bài tập / Test | Người chuyển = người duyệt |

### 16.6 Việc lẻ sau 5 đợt (Thùy 05/12 "Làm nốt việc lẻ")

| Việc | Tình trạng |
|---|---|
| Cờ "★ Kho Test / ngoài Kho Test" trên hàng câu MT (như ET) | ✅ 05/12 — `MTScreen.tsx` (0e50d438; sửa K16 bằng `laMaHinh`), đã xem trên MT K8 |
| Hộp ✎ Chọn của giáo trình / BTVN / luyện lại / giáo trình Hình hiện dấu ★ (prop `hienTest` — chỉ hiện, không đổi thứ tự; câu Kho Test không được gợi ý nhưng chọn tay vẫn được) | ✅ 05/12 — đã xem ở giáo trình 8A1 (20 dấu ★, thứ tự giữ) · (`ChonCauBdm` · `ChonCauHoc` · `BuilderBanDoMoi` · `BtvnOnTapBdm` · `ChuyenDeHinhBuilder`) |
| `fn_kho_test_dem` chỉ đếm câu / bài còn sống (chip 🎯 khớp popup); dấu trên câu rác giữ nguyên để khôi phục câu là về đúng Kho Test | ✅ ĐÃ ÁP 05/12 — mig `202612051227_kho_test_viec_le`: chạy thử giảm 20 câu rác ở 12 dạng (khối 4 · 6 · 9 · 11), chip = popup ở cả 12; đếm một khối ~62 → ~90 ms |
| Bài Hình–Luyện của MT / đề test tự rơi (`cau_hinh.hinhByMa` loại `bai`; loại `ghep` từ nốt cây không phải bài kho) + đánh dấu 3 bài cũ | ✅ ĐÃ ÁP cùng mig trên — `kho_test_cau` có 3 dòng `hinh_luyen` (HLB00259 · HLB00458 · HLB00871); chạy thử: MT gán buổi đặt lại hàng Hình ⇒ rơi đúng, MT mẫu ⇒ không rơi |
| Bài Hình–Luyện của ET tự rơi | **chưa làm được bằng migration**: ET lưu bài Hình ở `hinh_gt_bai` / `hinh_gt_buoi` do role `postgres` sở hữu (tạo tay ở SQL Editor) — role migrate không đặt trigger được, cũng không đọc được dữ liệu (điểm mù `schema.md`). Cần chạy ở SQL Editor hoặc chuyển sở hữu bảng — việc riêng |

## 18. Duyệt câu vào kho BẰNG TAY ngay trong Kho đề thi (Thùy chốt 08/12/2026 — LUẬT đã chốt · D0–D2 ĐÃ BUILD 08/12 cho câu Đại + Hình giải tích; câu Hình: §18.6 ĐÃ BUILD 08/12 tối · D3 còn một phần, D4–D5 chưa)

> Thùy 08/12: *"Nguồn chính để vào kho tài liệu sẽ là đề thi, đề cương và các tài liệu khác ở kho đề thi."* · *"Từ 8/12 trở đi sẽ ưu tiên việc duyệt vào kho thủ công. Chỗ duyệt chính nên duyệt từ ngay chỗ kho đề thi."* · *"Màn hình sẽ hiện câu hỏi và Claude sẽ đề xuất dạng bài. Nếu người dùng không ưng thì tự chọn. Nếu Claude phân vân 2 dạng thì hiện cả 2 cho người dùng chọn. Nếu Claude không biết dạng nào thì để trống."* · *"Duyệt cần 2 thứ: vào kho nào (trên lớp, bài tập, test) và có nhãn nào (các nhãn ở trong kho như Standard…)."* · *"Chọn đủ thông tin và bấm duyệt thì câu hỏi đưa thẳng vào kho đấy luôn."* · *"Mặc định của kiểu đề thi là không cần dòng — in đề riêng, giấy làm bài riêng."*
> Mockup: `mockups/duyet-vao-kho-tu-de-thi.html`. Phần đánh dấu **CTO** là thiết kế Claude tự quyết theo luật đã có — Thùy sửa là thành luật của Thùy.

### 18.1 Luật (Thùy 08/12)

- **⭐ Luồng nhập chính (Thùy 08/12, lệnh thứ hai trong ngày):** *"Từ giờ luồng chính nhập là phải như thế: đưa tài liệu vào → giải bài theo spec giải bài và ghi vào DB Chờ duyệt → phân dạng đề xuất để người duyệt. Duyệt xong mới vào DB chính thức."* ⇒ áp cho MỌI tài liệu nhập (đề thi · đề cương · sách · tài liệu · ảnh · bài học Hình · bài lẻ), không riêng đề thi: dây chuyền chỉ ghi câu chờ duyệt + đề xuất dạng; **không câu nào tự vào kho**. Luật: `spec-giai-bai` §C6; định nghĩa "chờ duyệt / vào kho chính thức" ở dữ liệu: §2.
- **Nguồn chính của kho = Kho đề thi:** đề thi · đề cương · tài liệu khác đã nhập thành đề (`tai_lieu(loai='de_thi')`, §11). Câu vẫn chỉ sống ở bảng câu, đề chỉ trỏ (§11.1).
- **Từ 08/12 ưu tiên duyệt TAY.** Chỗ duyệt chính = **màn đề ở Kho đề thi** (`DeThiSoan`) — người duyệt đi từng câu theo đúng bố cục đề, có đề gốc cạnh bên. Màn "Duyệt lời giải AI" còn dùng, là chỗ phụ (câu không thuộc đề nào: clone, nhập lẻ, kho cũ).
- **Dạng bài do Claude đề xuất, người quyết:**

  | Claude | Màn hiện | Người làm |
  |---|---|---|
  | chắc một dạng | dạng đó, chọn sẵn | ưng thì để nguyên; không ưng ⇒ "Chọn dạng khác" |
  | phân vân hai dạng | cả hai, KHÔNG chọn sẵn cái nào | bấm một trong hai, hoặc "Chọn dạng khác" |
  | không biết | ô trống | tự chọn |

  Câu Đúng/Sai: thay "dạng bài" bằng **chủ đề** (kho Đ/S cấp chủ đề, §1). **Câu Hình: người chọn trước Hình học (đích = bài học `HH…`) hay Hình luyện (đích = mô hình) — §18.6.**
- **Duyệt = chọn đủ 3 thứ rồi bấm một nút:** dạng bài · **kho đích** (🏫 Trên lớp · 📚 Bài tập · 🎯 Test — KHÔNG chọn sẵn) · **nhãn** (⭐ Standard…, tuỳ chọn, mặc định không gắn). Bấm **Duyệt** ⇒ câu vào thẳng kho đó, không qua hàng chờ nào nữa.
- **Đề thi + đề cương KHÔNG có dòng kẻ và không có chỗ đặt dòng** trên màn / bản in ở Kho đề thi (Thùy in đề riêng, giấy làm bài riêng; chốt lần 2 tối 08/12: "tài liệu trong kho đề thi đề cương: bỏ chức năng thêm dòng") — số dòng đã đặt tay trước đó bị bỏ qua khi in. Sổ tay bài tập · bản đề đã gán vào buổi (BTVN / giáo trình buổi) giữ dòng kẻ như cũ (`spec-builder` §8.2).

### 18.2 Thiết kế (CTO)

- **Không popup — mỗi thẻ câu chia HAI NỬA (Thùy 08/12, sửa mockup bản 2; khoảng 60 / 40, màn hẹp thì xếp chồng):**
  - **Nửa trái = XEM câu như bản in:** đề + hình + phương án trình bày như tờ đề (chữ to, "Câu N." liền dòng đề; bài Hình nhiều ý = lời dẫn + hình + các ý a, b, c trong cùng một tờ); ngay dưới là **đáp án** (luôn hiện, phương án đúng được khoanh) và nút **Lời giải chi tiết** ẩn / hiện từng câu (mặc định ẩn). Dải tình trạng đầu màn có công tắc **"Hiện mọi lời giải"** cho cả đề.
  - **Nửa phải = bảng DUYỆT gọn HAI DÒNG (Thùy 08/12, bản 3 — tốn ít chiều cao nhất):** dòng 1 = tên dạng Claude đề xuất (mỗi dạng một dòng chữ, nhánh bản đồ + lý do xem khi rê chuột; phân vân 2 dạng thì hai dòng) + nút **Dạng khác…**; dòng 2 = kho đích và nhãn đi liền một hàng — `🏫 Lớp · Giảng | Luyện` · `📚 Bài tập` · `🎯 Test` rồi `⭐ Standard` · `🔁 Giải lại` · `🖼 Vẽ lại hình` (chỉ hiện với câu có hình) · nhãn lọc (kho trên lớp chọn luôn vai trong MỘT lần bấm, không mở thêm dòng vai); nút **✓ Duyệt** nằm cuối dòng 1. Không tiêu đề ①②③, không dòng nhắc (lý do nút còn khoá hiện khi rê chuột). Bảng bám theo màn khi cuộn câu dài; hẹp quá thì nhãn tự xuống dòng.
  - *Vì sao:* duyệt là việc lặp hàng chục câu một đề; người duyệt phải đọc được câu + đáp án rồi mới chọn, popup = thêm 2 lần bấm mỗi câu và che mất đề. Popup duy nhất còn lại là hộp "Chọn dạng khác" sẵn có (`ChonDangMoi`). Dòng "🖨 Bản in" thu về một nút 🖨 trên đầu thẻ (đề thi không cần đặt dòng nữa). Sửa nội dung câu vẫn qua nút ✎ như cũ — nửa trái chỉ để xem.
- **Duyệt xong: vá đúng thẻ đó** (nửa phải chuyển thành ô xanh hai dòng: "✓ Đã vào Kho …" + nhãn + nút ⇄ Kho · ✎ Dạng · ⭐ Nhãn / dạng · người duyệt), người đứng nguyên chỗ, làm câu kế (CLAUDE §2 "sau mutation không reload"). Đầu màn có bộ đếm **"Đã vào kho n / tổng"** + ô lọc **"Chỉ câu chưa vào kho"**.
- **"Vào kho" ở DB nghĩa là gì — theo kho đích** (một RPC, một giao dịch):

  | Kho đích | Ghi gì | Mã câu |
  |---|---|---|
  | 📚 **Bài tập** | gán dạng bài (`*_bdm_gan_cau` nguồn `nguoi`; Đ/S: `*_bdm_kho_ds`) + `da_duyet = true`, `duyet_nguon = 'nguoi'`, `duyet_boi` = người bấm | giữ nguyên |
  | 🎯 **Test** | như Bài tập + dấu `kho_test_cau` `chon` (lõi `fn_kho_test_gan`, §16) | giữ nguyên |
  | 🏫 **Trên lớp** | **CHÉP** lên Kho trên lớp của dạng đã chọn (lõi `fn_dai_lop_chep_tu_kho` — đọc câu nguồn ở cả `dai_cau_hoi` lẫn `hgt_cau_hoi` từ 08/12 — / `fn_hh_lop_chep_tu_kho`, nhớ `nguon_ma_cau`; người chọn thêm vai 📘 Giảng / ✏ Luyện trên lớp), câu lớp `da_duyet = true` (người bấm là người duyệt). **Câu gốc Ở LẠI** để đề còn dùng được (đề trỏ mã câu — đưa câu gốc vào kho rác như ⇄ Chuyển kho §17.4 thì đề báo "câu đã vào kho rác"), được duyệt nội dung nhưng **KHÔNG gán dạng bài ở kho bài tập** ⇒ không hàm chọn câu nào lấy nó cho học sinh ("một câu một kho", §16.1) | câu lớp mã mới (`LOP…` / `HHL…`) |

  Hệ quả của dòng Trên lớp: khi đề đó được giao làm bài trên app, câu ấy không tính mastery cho dạng nào (như câu "chưa có dạng" hiện nay, `spec-builder` §8.4) — §18.5 câu 1.
- **Đơn vị duyệt:** câu thường = một câu · câu Đúng/Sai = một câu (cả 4 ý) · **Hình–Học bài nhiều ý = CẢ BÀI** (một bảng duyệt cho cả bài, không duyệt lẻ từng ý — cùng đơn vị với ⭐ §17.2, Kho Test §16, ⇄ §17.4; bản build §18.6: câu Hình của đề đều là câu đơn, câu là ý của bài `HHB…` thì hàm ghi từ chối). Hình–Luyện chưa có Kho trên lớp ⇒ ô 🏫 khoá. Câu Hình giải tích: ô 🏫 MỞ từ 08/12 (Thùy: "1 số dạng Hình giải tích của 10 11 ko xếp được vào kho trên lớp" → "mở luôn"; mig `202612081745`) — dạng đích phải thuộc nhánh Hình giải tích, câu Đại thì dạng nhánh Đại.
- **Nhãn:** ⭐ Standard (`kho_cau_tag`, §17.2 — gắn theo mã gốc họ) cho mọi câu; **nhãn lọc động** (§14) chỉ hiện với câu kho Hình. Tag mới về sau = nới CHECK `kho_cau_tag` + một dòng danh mục, bảng duyệt tự hiện (không sửa màn).
- **🔁 Giải lại · 🖼 Vẽ lại hình (Thùy 08/12 — có trên bảng duyệt, luật giữ nguyên §17.3):** nút một chạm, **bấm là ghi NGAY** một nhận xét `kho_nhan_xet` nhãn `[Giải lại]` / `[Vẽ lại hình]` — KHÔNG nằm trong gói Duyệt, vì ca chính là "lời giải / hình chưa ổn ⇒ gắn nhãn, CHƯA duyệt, chờ Claude sửa rồi xem lại". Trạng thái SUY (còn nhận xét chưa xử lý = nhãn đang bật); nửa trái hiện chip "chờ Claude giải lại / vẽ lại hình" cạnh nút Lời giải. Câu đang chờ vẫn duyệt được vào Kho bài tập / Kho Test (§17.3 "câu vẫn dùng bình thường"), nhưng **ô 🏫 Lớp khoá** tới khi Claude xử lý xong (cùng rào §17.4 — Kho trên lớp không có hàng ✎ Cần sửa, không chép bản đang lỗi lên lớp). 🖼 chỉ hiện với câu có hình. Dùng lại `TagCau` / `src/lib/kho/tagCau.ts`, không viết đường ghi mới.
- **Ai duyệt: không đổi** — trưởng khối đúng (môn × khối) trở lên (`spec-giai-bai` E1, `_truong_khoi_tro_len`). Người khác thấy bảng duyệt ở chế độ chỉ xem.
- **Trạng thái "câu đang ở kho nào" là SUY, không thêm cột** (CLAUDE §4): Bài tập = `da_duyet` + có dòng gán dạng bài + không dấu Test · Test = thêm dấu `kho_test_cau` · Trên lớp = có câu lớp còn sống mang `nguon_ma_cau` = câu này · chưa vào kho = còn lại.
- **Đổi sau khi đã duyệt:** không viết đường mới — dùng ⇄ Chuyển kho (§17.4) và nút tag (§17) sẵn có ngay trên ô xanh; đổi dạng = "Chọn dạng khác" như cũ.
- **Hàm (mọi con số ở DB, màn một lượt gọi):** đọc `fn_de_thi_duyet_kho(p_de)` — mỗi câu: đề xuất (tối đa 2: mã · tên · chủ đề · mức · lý do) · dạng đang gán · kho đang đứng · nhãn · quyền của người xem (mở rộng `fn_de_thi_dang_moi`, hàm cũ giữ chữ ký) · ghi `fn_de_thi_duyet_vao_kho(p_de, p_ma_cau, p_dang, p_dich, p_vai, p_tag[], p_nhan[])` trả trạng thái mới của ĐÚNG câu đó. Hàm ghi gọi lại các lõi đã có (`fn_de_thi_gan_dang_moi` · `fn_kho_duyet_cau` · `fn_kho_test_gan` · `fn_*_lop_chep_tu_kho` · `fn_kho_tag_gan` · nhãn lọc), không chép công thức.
- **Hai dạng ứng viên:** bảng đề xuất `*_bdm_de_xuat` hiện khoá theo `ma_cau` — MỘT dạng một câu ⇒ thêm cột ứng viên thứ hai (`dang_bai_id_2` + `ly_do_2`, NULL = không có ứng viên thứ hai — "không áp dụng", CLAUDE §1.5), đối xứng mọi nhánh. Cho tới khi trạm soạn ghi được 2 ứng viên (§18.3): đề xuất mức `cao` = "chắc một dạng" (chọn sẵn), mức `vua` = hiện nhưng KHÔNG chọn sẵn.
- **✅ Duyệt đề giữ nguyên nghĩa** (`spec-builder` §8.2): xác nhận nội dung + đáp án cả đề để IN / GIAO. Không đưa câu vào kho luyện — câu chưa có dạng bài không hàm chọn câu nào lấy.

### 18.3 Chạm vào luật và code đang chạy

- **Làn TỰ VÀO KHO (`spec-giai-bai` §C6, trigger `_bdm_tu_duyet_sau_gan`):** từ 08/12 câu của đề thi / đề cương / tài liệu ở Kho đề thi **không tự vào kho nữa** — dây chuyền chỉ ghi ĐỀ XUẤT dạng, người duyệt trên màn đề. Câu đã tự vào kho trước 08/12 giữ nguyên. **Lệnh thứ hai 08/12 ("luồng chính nhập") mở rộng ra mọi tài liệu nhập:** nhập sách · tài liệu · ảnh · bài học Hình · bài lẻ §C11 · lô 8T mới cũng ghi chờ duyệt (bài lẻ và 8T: CTO áp theo lệnh, chờ Thùy xác nhận — §18.5). Chat trưởng khối vốn đã là người bấm duyệt. **Clone §C13 chưa đổi** — không phải nhập tài liệu, Thùy chưa nói.
  - Câu thường: `ghi.mjs` vốn đã ghi đề xuất (không gán) ⇒ chỉ cần điều phối KHÔNG chạy bước "gán thẳng mức cao" cho nguồn đề thi.
  - Câu Đúng/Sai: `ghi.mjs` đang ghi thẳng `*_bdm_kho_ds` nguồn `ai` ⇒ trigger tự duyệt ⇒ phải đổi sang đề xuất chủ đề (D3).
- **`spec-giai-bai` Phần A (§A1.6 · §A3 · §A9 · §A10: thêm trường ứng viên thứ hai `dang2=`) và Phần C (§C1–§C4 · §C6 viết lại · §C7 · §C10 #23 · §C11): ĐÃ SỬA 08/12** theo lệnh "luồng chính nhập". Lượt sửa đổi mã `luat:` mọi khối nhưng không đổi luật giải ⇒ tệp soạn dở của các phiên giải đề vẫn hợp lệ, không soạn lại (điều khoản chuyển tiếp ở `spec-giai-bai` §C4). **Code dây chuyền CHƯA sửa** — danh sách chỗ lệch ở `spec-giai-bai` §C10 #23 (đợt D3–D4 dưới).
- Bảng "Các đường ký `da_duyet`" ở §2 đã thêm dòng đường này.

### 18.4 Việc theo đợt (mỗi đợt DB một migration, xin phép Thùy trước khi áp)

| Đợt | Việc | Tình trạng |
|---|---|---|
| D0 | Đề thi + đề cương không kẻ dòng, không có ô đặt dòng: `deKhongKeDong` · `dongCuaCauDe` (`src/lib/dethi.ts`), `DeThiPrintView`, `KhoDeThi` (ô "dòng" từng câu + "Dòng kẻ · cả phần" chỉ còn ở Sổ tay bài tập) | ✅ 08/12 (sáng: đề thi mặc định 0 dòng · tối: bỏ hẳn, gồm cả đề cương) |
| D1 | DB: cột ứng viên thứ hai ở `*_bdm_de_xuat` · `fn_de_thi_duyet_kho` (đọc) · `fn_de_thi_duyet_vao_kho` (ghi, cổng trưởng khối đúng khối). Chạy thử trong giao dịch rồi huỷ; thử qua REST; đo ms trên đề đông câu nhất | ✅ 08/12 — mig `202612081622_de_thi_duyet_vao_kho` (đọc 429 ms đề 508 câu · 61 ms đề 23 câu; ghi 70–140 ms) |
| D2 | Màn: `CauThe` chia hai nửa — trái xem câu như bản in + đáp án + lời giải ẩn / hiện, phải bảng Duyệt vào kho (bài nhiều ý: một bảng cho cả bài); bộ đếm, lọc "chỉ câu chưa vào kho", công tắc "Hiện mọi lời giải", gập dòng 🖨 Bản in | ✅ 08/12 cho câu Đại + Hình giải tích — `src/screens/tailieu/DuyetVaoKho.tsx` (`BangDuyetKho`) + `KhoDeThi.tsx`; bảng cho cả bài Hình nhiều ý chờ D4 |
| D3 | Dây chuyền theo luồng nhập 08/12, cho MỌI đường nhập tài liệu: câu Đúng/Sai ghi ĐỀ XUẤT chủ đề thay vì ghi thẳng (`_kho_insert.mjs`, cần chỗ lưu đề xuất chủ đề) · cổng đọc `dang2=` + `ghi.mjs` ghi `dang_bai_id_2` / `ly_do_2` · các script còn chế độ tự duyệt (`gan-bdm-nhom.mjs`, `tu-duyet.mjs`, `nhap_hh_tu_draft.mjs --duyet-ai`, `nhap_lo.mjs`) có công tắc ghi chờ duyệt · thu hẹp / gỡ trigger `_bdm_tu_duyet_sau_gan` theo quyết định về clone · màn Duyệt lời giải AI có ô chọn kho đích cho câu không thuộc đề nào | **luật đã sửa 08/12** (`spec-giai-bai` Phần A / C). **Code: XONG 08/12 hai việc đầu** — câu Đúng/Sai ghi ĐỀ XUẤT chủ đề (bảng chung `bdm_ds_de_xuat`, mig `202612081722`; màn đề hiện đề xuất, người duyệt mới ghi kho Đúng/Sai) · cổng đọc `dang2=`, script ghi ứng viên thứ hai. **Chưa làm — chờ lệnh:** công tắc cho các script còn tự duyệt · trigger `_bdm_tu_duyet_sau_gan` · màn Duyệt lời giải AI (ô chọn kho đích + đề xuất chủ đề Đúng/Sai). Danh sách: `spec-giai-bai` §C10 #23. Trong lúc chờ, điều phối giữ luật bằng cách không chạy bước gán / tự duyệt |
| D4 | Hình–Học: đọc đề xuất bài đích `dang=HH…` (nợ `spec-giai-bai` §C10 #11) để bảng duyệt có đề xuất cho câu Hình | **bảng duyệt câu Hình ĐÃ BUILD 08/12 tối (§18.6)**; phần đề xuất bài đích lúc nhập chưa làm |
| D5 | Danh sách Kho đề thi: mỗi đề hiện "n / tổng câu đã vào kho" + lọc đề còn câu chưa vào kho (đếm ở `fn_de_thi_ds`) | chưa làm |

### 18.4b Bản đã build 08/12 — khác thiết kế §18.2 ở đâu

- **Phạm vi:** câu kho **Đại + Hình giải tích** (kho đã có bản đồ mới) dùng bảng duyệt này; **câu Hình dùng bảng duyệt riêng §18.6** (từ tối 08/12). Môn khác giữ thẻ cũ (dòng dạng cũ, chưa có bảng duyệt) — hàm ghi từ chối kèm chữ "duyệt ở màn Duyệt kho". Sổ tay bài tập dùng chung màn nhưng không có bảng duyệt.
- **Chữ ký hàm ghi thật:** `fn_de_thi_duyet_vao_kho(p_de, p_ma_cau, p_dang, p_dich, p_vai)` — KHÔNG có `p_tag[]` / `p_nhan[]`. ⭐ ghi bằng `fn_kho_tag_gan` sẵn có: câu đã ở kho thì bấm là ghi ngay; câu chưa ở kho thì màn nhớ lựa chọn và gắn NGAY SAU khi Duyệt xong (đích Trên lớp ⇒ gắn ở bản chép `LOP…`). 🔁 / 🖼 ghi ngay qua `TagCau` (`NutTagCau` thêm tham số `veLai` để ẩn 🖼 với câu không có hình). Nhãn lọc động chưa có trên bảng (chỉ kho Hình mới có nhãn lọc).
- **"Dạng khác…" không ghi ngay:** dạng người chọn thành một lựa chọn "bạn chọn" của bảng, DB chỉ ghi khi bấm ✓ Duyệt. (Sổ tay và câu kho cũ vẫn dùng nút "Chọn dạng bài" ghi ngay như trước.)
- **Chọn sẵn:** dạng đang gán › đúng MỘT đề xuất mức `cao`. Hai đề xuất hoặc mức `vua` ⇒ không chọn sẵn. Kho đích không bao giờ chọn sẵn với câu chưa vào kho.
- **Trên lớp cho câu ĐÃ ở Kho bài tập:** chỉ CHÉP THÊM một bản lên Kho trên lớp, câu gốc giữ nguyên ở Kho bài tập (không gỡ gán dạng — gỡ là mất đường tính mastery của các lần đo đã có); ô xanh ghi "+ 🏫 bản chép trên lớp". Bấm lại cùng dạng không chép lần hai. Câu Đúng/Sai, câu đang chờ 🔁 / 🖼: nút 🏫 khoá kèm lý do (câu Hình giải tích hết khoá từ 08/12). Máy kiểm: `node scripts/_test_duyet_hgt_len_lop.mjs` (chạy thử rồi huỷ).
- **Chọn 📚 Bài tập cho câu đang có dấu Kho Test ⇒ bỏ dấu Test** (người chủ động chọn lại kho); chọn 🎯 Test mà DB từ chối gắn dấu ⇒ cả lượt duyệt bị huỷ kèm lý do.
- **Ô xanh sau duyệt:** dòng 1 "✓ Đã vào Kho …" + dấu tag + ⭐ / 🔁 / 🖼 + nút **✎ Duyệt lại** (mở lại đúng bảng hai dòng với dạng + kho hiện tại: đổi dạng, đổi kho, ký lại) — thay cho ba nút ⇄ Kho · ✎ Dạng · ⭐ Nhãn của bản thiết kế; dòng 2 = dạng · chủ đề · người duyệt + ngày. Câu Claude tự duyệt trước 08/12 hiện "Claude tự duyệt"; người bấm Duyệt lại thì thành người ký.
- **Bố cục:** thẻ câu trải hết chiều ngang (bỏ khung 980px với đề thi / đề cương), lưới 52 / 48 từ màn rộng 1240px, mở 📎 Đề gốc thì xếp chồng. Tờ xem trước dùng phông của app (phông có chân làm lệch dấu tiếng Việt ở câu nhập từ PDF). Cây trái: câu đã vào kho có biểu tượng kho (📚 / 🎯 / 🏫) cạnh tên.
- **Đã kiểm:** hàm ghi chạy thử trong giao dịch rồi huỷ — → Bài tập · Bài tập → Test → Bài tập · → Trên lớp hai lần (một bản chép) · duyệt lại câu Claude đã duyệt · Đúng/Sai theo chủ đề · các ca từ chối (thiếu vai, kho đích lạ, dạng không có, câu ngoài đề, Đ/S lên lớp, không phải trưởng khối, chưa đăng nhập). Trên app bằng phiên đăng nhập thật: đọc ✔ · chọn dạng / kho / lời giải ✔ · hàm ghi gọi qua REST tới cổng kiểm tham số ✔. **Chưa bấm ✓ Duyệt thật trên app** (bấm là ghi thật vào kho).
- **Đề thi cuối kì về "chưa duyệt" (Thùy 08/12):** 120 đề thi Toán cuối kì I (K5 2 · K6 22 · K7 14 · K8 15 · K9 20 · K10 21 · K11 12 · K12 14) đã đặt `tai_lieu.duyet_at = null` để nhân sự duyệt lại từ đầu; trạng thái CÂU không đổi (câu đã ở kho vẫn hiện ô xanh, duyệt lại được). Vết: `tai_lieu_duyet_log` (120 dòng) + bản lưu ngày duyệt cũ `reports/de-thi-cuoi-ki-bo-duyet-2026-12-08.json`. Đề chưa duyệt lại thì chưa Giao / mở lượt thi được và chưa lên mục Ôn thi của app HS (hiện app HS đang mở kì giữa kì I nên chưa ảnh hưởng). Đề cuối kì II và đề cương cuối kì vốn chưa đề nào duyệt.

### 18.5 Chờ Thùy

1. **Kho trên lớp:** câu gốc ở lại đề, không vào Kho bài tập, không tính mastery khi đề được giao trên app (§18.2) — đúng ý chưa, hay câu chép lên lớp vẫn phải tính mastery theo dạng?
2. ~~Đề cương có cũng mặc định không kẻ dòng như đề thi không~~ — **Thùy trả lời tối 08/12: có, và bỏ luôn chức năng thêm dòng** (đã làm, §18.1).
3. ~~Ngày sửa luật Phần A / C của `spec-giai-bai`~~ — **đã sửa 08/12** theo lệnh "luồng chính nhập" (tệp soạn dở vẫn hợp lệ, `spec-giai-bai` §C4).
4. **Clone** (`spec-giai-bai` §C13) có theo luồng "ghi chờ duyệt, người duyệt mới vào kho" không? Hiện GIỮ tự duyệt (Claude sinh + kiểm) vì clone không phải nhập tài liệu.
5. **Bài lẻ theo chỉ định** (§C11) và **lô 8T mới** (ngoại lệ tự duyệt 10/10 · 18/11): CTO đã áp luồng mới — ghi chờ duyệt, người chỉ định / trưởng khối xem lời giải rồi duyệt. Thùy muốn giữ đường cũ (vào kho luôn) cho hai ca này thì nói.
6. **Lệnh làm phần còn lại của code D3** (hai việc đầu — câu Đúng/Sai ghi đề xuất chủ đề · đọc / ghi ứng viên thứ hai — đã xong 08/12; còn: script tự duyệt, trigger tự duyệt, màn Duyệt lời giải AI).

### 18.6 Câu HÌNH duyệt ngay trên màn đề (Thùy 08/12 tối — ĐÃ BUILD, mig `202612081808`)

> Thùy 08/12: *"Phần hình đang chưa duyệt được nữa. Hình vẫn duyệt như bình thường chứ. Hình học thì chọn bài học – hình luyện thì chọn vào mô hình (đương nhiên người dùng phải chọn xem hình học hay hình luyện trước)."*

- **Câu Hình của đề** nằm ở `hinh_hoc_cau_hoi` — một câu = cả bài (các ý a) b) c) nằm trong đề; đo 08/12: không câu nào của đề là ý của bài nhiều ý `HHB…`). Thẻ câu Hình có **bảng duyệt riêng** (`BangDuyetHinh`, cùng bố cục hai nửa với câu Đại).
- **Bước đầu bắt buộc: người duyệt chọn `Hình học` hay `Hình luyện`** — không chọn sẵn thay người. **MỘT câu MỘT đường (Thùy 11/12, mig `202612111601` — thay luật "hai đường độc lập" 08/12):** duyệt đường nào thì DB gỡ đường kia trong cùng lượt ghi. Chọn Hình luyện ⇒ câu Hình–Học bỏ dấu duyệt (giữ bài học đang xếp) + bỏ dấu Kho Test; câu đã có bản chép `HHL…` ở Kho trên lớp ⇒ từ chối, gỡ bản chép trước. Chọn Hình học ⇒ bản luyện bỏ duyệt + gỡ mô hình (về "chưa phân" như lúc mới chép) + bỏ dấu Kho Test; bản luyện đã có ý xếp vào cây mô hình ⇒ từ chối, gỡ ở Hình–Luyện trước. Bảng duyệt báo trước bằng một dòng ⚠ khi chọn đường khác đường câu đang ở. *(Thùy: "Cương duyệt nhầm 1 câu thành hình học - sau đó duyệt lại hình luyện nhưng hệ thống lưu cả 2 luôn".)* Luật áp cho lượt duyệt từ 11/12; dữ liệu cũ KHÔNG tự gỡ — đo 11/12: 67 câu đang ở cả hai đường (63 là bản luyện chép theo lô 17–29/10 khi câu vẫn ở bài học; 4 câu duyệt ngày 11/12: HHC002957 · HHC014406 · HHC014409 của Cường, HHC013999 của Hải — Thùy 11/12 "Gỡ 4 câu đó": ĐÃ gỡ Hình học, giữ Hình luyện). 63 câu lô cũ giữ nguyên.

  | Đường | Đích phải chọn | Kho đích | Bấm ✓ Duyệt thì DB làm gì |
  |---|---|---|---|
  | **Hình học** | **bài học** `HH…` — hiện sẵn: bài đang xếp (nếu không phải bài "chưa phân dạng") · bài Claude đề xuất lúc nhập (`dang_ai_de_xuat`, không chọn sẵn) · "Bài học khác…" (hộp chọn bài học sẵn có `DangPickerOne`) | 🏫 Lớp (Giảng / Luyện) · 📚 Bài tập · 🎯 Test | Bài tập / Test: câu (cả bản sao) về bài học đó (`fn_hh_cau_chuyen_dang`) + ký duyệt bằng lõi `fn_kho_duyet_cau` (`duyet_nguon = 'nguoi'`) + dấu Kho Test (`fn_kho_test_gan`). Trên lớp: CHÉP lên `hinh_hoc_cau_lop` (`fn_hh_lop_chep_tu_kho`, mã `HHL…`), câu gốc giữ nguyên — như câu Đại §18.2 |
  | **Hình luyện** | **mô hình luyện** gốc của khối (ô chọn sẵn có `ChonMoHinh`) | 📚 Bài tập · 🎯 Test (Hình–Luyện chưa có Kho trên lớp ⇒ 🏫 khoá) | Câu đã có bản luyện (`hinh_bai.nguon_ma_cau`, do `scripts/hinh-luyen/nhap_tu_de_thi.mjs` chép trước đó) ⇒ dùng lại bài đó. Chưa có ⇒ **chép** sang kho Hình–Luyện: một `hinh_bai` + MỘT `hinh_y` chứa trọn đề + trọn lời giải; đề có mốc a) b) ⇒ cờ `can_tach_tay` (DB không tách chữ — tách ý sau ở kho Hình–Luyện, hoặc chạy script chép theo lô TRƯỚC khi duyệt để được bản đã tách ý). Rồi gán mô hình (`fn_hl_gan_bai_mo_hinh`), duyệt bài + mọi ý (`fn_hl_duyet_bai`), dấu Kho Test. Câu gốc ở kho Hình–Học KHÔNG đổi |

- **Chỉ bài tự luận / trả lời ngắn vào được Hình luyện** (như script chép; trắc nghiệm · Đúng/Sai ⇒ nút Hình luyện khoá kèm lý do). Câu Đúng/Sai không lên Kho trên lớp. Bài "chưa phân dạng" (mã `…000000`) không phải đích hợp lệ. Bài luyện đang "bỏ qua" ⇒ từ chối, khôi phục ở kho Hình–Luyện trước.
- **Trạng thái SUY ở DB** (`fn_de_thi_duyet_hinh`, một lượt cho cả đề, chỉ gọi khi đề có câu Hình — đo 54 ms đề 21 câu Hình): Hình học "đã vào kho" = `da_duyet` + bài học thật (🎯 nếu có dấu Kho Test) hoặc có bản chép `HHL…` còn sống; Hình luyện "đã vào kho" = bản luyện đã duyệt + có mô hình + không bị bỏ qua. Ô xanh hiện từng đường một dòng; **✎ Duyệt lại** mở lại bảng (đổi bài học / mô hình / kho, hoặc đổi sang đường kia — đường cũ được gỡ). Câu Hình đã duyệt nội dung lúc ✅ Duyệt đề và đang nằm ở một bài học thật thì hiện là đã ở Kho bài tập — đúng thực tế (hàm chọn câu Hình lấy theo bài học).
- **Quyền:** trưởng khối đúng (môn × khối) của đề trở lên, kiểm thêm theo khối của bài học / mô hình đích. Người khác xem được trạng thái.
- **Nhãn:** ⭐ Standard chỉ ở đường Hình học (dấu của câu Hình–Học; lên lớp thì gắn ở bản chép, khoá `hinh_hoc_lop`); 🔁 Giải lại · 🖼 Vẽ lại hình ghi ở câu Hình–Học như kho. Bộ đếm "Đã vào kho n / tổng", ô lọc "Chỉ câu chưa vào kho" và biểu tượng kho trên cây trái tính cả câu Hình.
- **Hàm:** đọc `fn_de_thi_duyet_hinh(p_de, p_ma_cau)` · ghi `fn_de_thi_duyet_hinh_vao_kho(p_de, p_ma_cau, p_loai 'hoc' | 'luyen', p_dich_id, p_dich, p_vai)` — gọi lại lõi đã có, không chép công thức. Index mới `hinh_hoc_cau_lop_nguon_idx`. Client: `duyetHinhCuaDe` / `duyetHinhVaoKho` (`src/lib/dethi.ts`), `BangDuyetHinh` (`DuyetVaoKho.tsx`).
- **Đã kiểm:** `node scripts/_test_duyet_hinh_man_de.mjs [--khoi 8]` (chạy thử trong giao dịch rồi huỷ, quyền trưởng khối thật) — 25 đạt: đọc · 10 ca từ chối · Hình học → Bài tập → Test → Bài tập → Trên lớp (bấm hai lần, một bản chép) · Hình luyện chép bài mới / dùng lại bản luyện 4 ý / → Test / bài bị bỏ qua · người không phải trưởng khối · chưa đăng nhập. **Chưa nhìn tận mắt trên app** (cần phiên đăng nhập thật).
- **Đề xuất MÔ HÌNH luyện (Thùy 11/12, mig `202612111722`):** bảng `hinh_cau_de_xuat_mo_hinh` (mã câu → mô hình luyện gốc; `chac` 'cao' = chắc một mô hình · 'vua' = phân vân hai mô hình; không biết ⇒ không có dòng). Hàm đọc trả thêm `de_xuat_mh`. Bảng duyệt: câu chưa vào kho có đề xuất ⇒ mở sẵn Hình luyện, chắc ⇒ chọn sẵn mô hình đó (như dạng chắc của câu Đại), phân vân ⇒ hiện hai hàng để chọn; mô hình bản luyện đang gán cũng hiện một hàng. Người vẫn đổi sang Hình học / mô hình khác được. Nạp: `scripts/hinh-luyen/nap-de-xuat-mo-hinh.mjs <thư mục lô> <khối> <lô> [--ghi]` — chỉ ghi đề xuất. **Lô đầu — K9 đề thi + đề cương Cuối kì I** (Thùy: "Sửa lại toàn bộ phần đề xuất duyệt cho bài hình. Bỏ duyệt cũ, duyệt lại theo các mô hình Hình luyện của khối 9" → "Bỏ duyệt hết"): 451 câu Hình; đã bỏ duyệt 325 câu Hình học + 4 bản luyện (trạng thái cũ lưu ở `kho-rules/hinh/lo/k9-ck1-mo-hinh/bo-duyet-1112.json`; dấu Kho Test nguồn `bai_test` = đã thi thật thì giữ); Sonnet đề xuất theo 7 mô hình luyện K9 (brief + kết quả cùng thư mục).
- **⇄ Không phải Hình (Thùy 11/12, mig `202612111535` + `202612111537`):** câu bị xếp nhầm vào kho Hình (vd lượng giác) ⇒ nút "⇄ Không phải Hình…" trên bảng duyệt chuyển câu sang kho Đại số / Hình giải tích (`fn_de_thi_cau_chuyen_kho`; mã mới, câu cũ kho rác, cùng cách chuyển của lệnh 01/12). **Kho của câu lúc nhập chỉ là phán đoán của máy — người đổi được (Thùy 11/12, mig `202612111750`):** rào chỉ còn câu là một ý của bài nhiều ý · bản sao · thuộc cụm · khối chưa có kho đích. Thứ máy tự sinh (bản luyện chưa xếp ý vào cây ⇒ gỡ mô hình + bỏ qua; bài nhiều ý HHB chưa dùng / chưa duyệt ⇒ kho rác; dấu Kho Test người chọn ⇒ bỏ) không còn chặn. Câu đã dùng (BTVN, ET, ô chấm, app, bản sao, Kho trên lớp…) ⇒ đề thi / đề cương sang mã mới, câu cũ GIỮ (bỏ duyệt) cho lịch sử. Lỗi hiện ngay trong hộp ⇄. Đo 11/12 (chạy thử rồi huỷ): 451/451 câu Hình K9 cuối kì chuyển được (trước: 256 câu bị chặn). Hộp chọn chủ đề / dạng (`ChonMotDangBai`) hiện chủ đề của CẢ HAI kho Đại + Hình giải tích; chọn chủ đề kho kia ⇒ câu tự chuyển kho (`fn_kho_cau_chuyen_kho`). **15/12 (mig `202612151709`, CHƯA ÁP):** lệnh chuyển Đại ↔ Hình giải tích này cũng theo luật trên — câu mang dấu duyệt mà chưa ở kho nào chuyển được, câu đã dùng thì đề sang mã mới + câu cũ giữ nguyên (chi tiết §15 "Sửa 15/12").
- **Chưa làm:** đề xuất bài học / mô hình của Claude cho câu Hình lúc nhập (D4 — hiện chỉ dùng lại cột `dang_ai_de_xuat` có sẵn, phần lớn là bài "chưa phân dạng") · tách ý tự động khi chép sang Hình–Luyện ngay lúc duyệt · nhãn lọc động (§14) trên bảng duyệt · khối 6 và khối 11 chưa có mô hình luyện nào (đo 08/12: mô hình luyện K7 12 · K8 11 · K9 5).

### 18.7 Gỡ khỏi kho · xoá câu vào kho rác · cổng duyệt đề (Cường phản ánh 12/12 — CODE + MIG ĐÃ VIẾT, CHƯA ÁP, mig `202612121530`)

> Cường: có câu Claude tự duyệt vào kho dù không đúng dạng, màn không có cách bỏ tick; "xoá câu" chỉ gỡ khỏi đề còn câu vẫn ở kho. Luật chốt 12/12: **câu chưa duyệt thì không vào kho · đề không duyệt hết câu thì không duyệt được đề · câu xoá được khỏi KHO nhưng không xoá được khỏi ĐỀ GỐC.**

- **Chỗ rò:** `fn_de_thi_duyet` (✅ Duyệt đề) đặt `da_duyet = true` cho MỌI câu; "đã vào kho" suy từ `da_duyet` + có dòng gán dạng ⇒ câu Claude đã gán dạng tự hiện "Claude tự duyệt", ô xanh chỉ có "Duyệt lại". Mig mới bỏ việc đặt hàng loạt: duyệt đề chỉ ký đề, câu vào kho chỉ qua tay người ở bảng duyệt.
- **↩ Gỡ khỏi kho ("bỏ tick")** — `fn_de_thi_go_khoi_kho`: `da_duyet = false`, bản chép Trên lớp vào rác, bỏ dấu Kho Test, mệnh đề Đ/S bỏ duyệt. **Giữ dòng gán dạng** (bỏ gán là mất đường tính mastery cho các lần đo cũ, §18.4b). Câu ở Hình luyện: bỏ duyệt bản luyện + gỡ mô hình luôn (như lúc chuyển đường); chỉ từ chối khi ý của bản luyện đã xếp vào cây mô hình.
- **🗑 Xoá câu (đề thi / đề cương)** — `fn_de_thi_xoa_cau_vao_rac`: câu vào KHO RÁC (`xoa_at`, lý do bắt buộc ghi `kiem_may_ghi`), **dòng `tai_lieu_cau` giữ nguyên** (đề báo "câu đã vào kho rác"). Nút ✕ "bỏ khỏi đề" chỉ còn ở **sổ tay bài tập**.
- **Cổng duyệt đề** — `fn_de_thi_duyet`: còn câu (không xoá) chưa vào kho và chưa là bản trùng "đã có trong kho" ⇒ từ chối; nút ✅ Duyệt đề khoá kèm số câu còn lại. Câu đã xoá vào rác vẫn là lỗi chặn của `fn_de_thi_thieu` (`cau_da_xoa`) ⇒ phải khôi phục câu thì đề mới duyệt được.
- Quyền: trưởng khối đúng (môn × khối) của đề trở lên. Phạm vi: câu Đại · Hình giải tích · Hình học; kho khác duyệt ở màn Duyệt kho.
- **Thùy 12/12 chốt:** đề có câu chưa được duyệt (kể cả câu đã xoá vào rác) thì KHÔNG duyệt được đề · câu clone vẫn tự duyệt, Thùy hậu kiểm ⇒ giữ trigger `_bdm_tu_duyet_sau_gan` cho clone.

## 19. Đề ⭐ Standard — đề ưu tiên dùng ở Kho đề thi (Thùy chốt 09/12/2026 — ĐÃ BUILD 09/12)

> Thùy 09/12: "Trong kho có rất nhiều đề, nhưng t chỉ muốn sử dụng và thao tác trên 1 số đề. Cần tính năng highlight / standard để biết được đề nào được ưu tiên sử dụng. Cụ thể là t muốn Claude phân dạng đề xuất cho các đề thi theo spec mới, nhưng quá nhiều đề và t chỉ sử dụng 1 số thôi."
> Mockup: `mockups/kho-de-thi-de-standard.html`. Số lúc làm (09/12, môn Toán): 2.059 đề thi + 197 đề cương, 1.663 đề còn chờ duyệt.

### 19.1 Luật

- **⭐ Standard là dấu của ĐỀ** (đề thi và đề cương ở Kho đề thi) — khác ⭐ Standard của CÂU (§18.3, bảng `kho_cau_tag`). Gắn ⭐ cho đề KHÔNG gắn ⭐ cho câu trong đề, và ngược lại.
- **Nghĩa:** đề được ưu tiên dùng. Hệ quả duy nhất về vận hành: **Claude chỉ chạy đề xuất dạng (§18.2, `spec-giai-bai.md` §A3 + §C6) cho câu của đề ⭐.** Đề không ⭐ giữ nguyên trong kho, vẫn mở, vẫn duyệt tay được như thường — chỉ là máy không tốn công đề xuất cho nó.
- **⭐ 11/12 (Thùy, `spec-giai-bai.md` §C0):** ⭐ còn quyết định **đề nào được Claude GIẢI** — tài liệu mới chỉ vào kho dạng đề bài (bước 1); nhân sự gắn ⭐ (bước 2); Claude chỉ giải câu của đề ⭐, khi Thùy ra lệnh (bước 3).
- **Ai gắn / gỡ:** trưởng khối đúng (môn × khối) của đề trở lên (cùng cổng với duyệt câu vào kho). Người khác thấy dấu, không bấm được.
- **⭐ 14/12 (Thùy, `spec-on-thi-gk1.md` §5 — mig `202612142058`):** đề có ⭐ **và đã Duyệt đề** thì HIỆN cho học sinh đúng khối ở ô Ôn thi của app (mọi kỳ; câu tự luận chỉ hiện đề). Tức gắn ⭐ cho đề đã duyệt = đưa đề lên app ngay; gỡ ⭐ = đề xuống (trừ khi còn hiện theo kỳ đang mở hoặc "Mở cho HS"). Đề ⭐ chưa duyệt thì chưa lên.
- **Gắn / gỡ không đụng gì khác trong kho:** không đổi trạng thái đề, không duyệt câu, không gán dạng. Gỡ ⭐ không xoá đề xuất Claude đã ghi.
- **Gắn ⭐ không tự chạy máy.** Lượt đề xuất dạng chỉ chạy khi Thùy ra lệnh và nêu phạm vi (khối nào) — §19.4.
- **Không ghi lịch sử gắn / gỡ** (giống ⭐ của câu): dòng dấu chỉ giữ người gắn + lúc gắn; gỡ là xoá dòng.

### 19.2 Trên màn

- **Danh sách Kho đề thi:** cột ⭐ đầu mỗi dòng (bấm gắn / gỡ, không mở đề) · đề ⭐ nền vàng nhạt, **nằm trên đầu** danh sách của tab đang xem, có vạch ngăn với phần còn lại · nút lọc **"⭐ Chỉ đề Standard"** kèm số đề ⭐ của tab · đề ⭐ còn câu chờ máy hiện nhãn **"n câu chờ Claude đề xuất dạng"**; máy đã đề xuất hết mà còn câu chưa có dạng ⇒ "Claude đã đề xuất · chờ duyệt".
- **Bấm ⭐ ở danh sách: dòng đổi tại chỗ** (không nhảy, không tải lại — CLAUDE.md §2 "sau mutation không reload"); lần mở sau đề nằm trên đầu. *(Khác mockup: mockup cho dòng nhảy lên đầu ngay.)*
- **Màn đề:** nút **"⭐ Đề Standard" / "☆ Đề Standard"** cạnh nhãn Môn · Khối; rê chuột thấy ai gắn, lúc nào.
- Lọc ⭐ nhớ theo máy như các lựa chọn khác của màn (`NHO.chiSao`).

### 19.3 Dữ liệu + hàm (mig `202612091536` + `202612091543`)

- **Bảng `tai_lieu_tag (tai_lieu_id → tai_lieu, tag CHECK 'standard', mon, boi, at)`**, khoá chính `(tai_lieu_id, tag)`. Có dòng = có dấu. RLS: nhân sự đọc; không ai ghi thẳng — chỉ qua hàm. Thêm loại dấu mới ⇒ migration nới CHECK.
- **`fn_tai_lieu_tag(p_de)`** → `{standard, boi_ten, at, duoc_gan}` · **`fn_tai_lieu_tag_gan(p_de, p_tag, p_bat)`** — cổng trưởng khối đúng khối, chỉ nhận đề thi, trả lại trạng thái vừa ghi để màn vá tại chỗ.
- **`fn_de_thi_ds(..., p_standard default false)`** trả thêm `sao · ghim · so_cho_de_xuat`; **`fn_de_thi_dem(..., p_standard default false)`** trả thêm khoá `sao` (số đề ⭐ theo tab). Tham số mới có mặc định ⇒ bản app cũ còn mở vẫn chạy.
- **Ghim trên đầu + phân trang theo ngày nhập:** tối đa **50 đề ⭐ mới nhất** của bộ lọc được ghim ở trang đầu và bị loại khỏi dòng chảy thường; đề ⭐ thứ 51 trở đi nằm ở vị trí ngày nhập của nó (bật lọc ⭐ thì thấy đủ). Màn tính "hết trang" theo số dòng KHÔNG ghim.
- **`so_cho_de_xuat`** (khoá mới của `fn_de_thi_thieu`): câu thuộc kho đã có bản đồ mới (Đại · Hình giải tích), chưa có dạng / chủ đề, **chưa có dòng đề xuất** (`<kho>_bdm_de_xuat`; câu Đúng/Sai: `bdm_ds_de_xuat`) **và chưa nằm ở `<kho>_bdm_cau_thieu_dang`** (máy đã xem mà để trống — câu đó chờ NGƯỜI, không chờ máy). Câu Hình không tính (chưa có đề xuất máy — §18.4 D4).

### 19.4 Lượt Claude đề xuất dạng cho đề ⭐ (dây chuyền — chỉ chạy khi Thùy ra lệnh)

Dùng lại dây chuyền sổ phân dạng hai bước (`spec-giai-bai.md` Phần C, `kho-rules/dai/so-phan-dang/`), đổi hai đầu:

1. **Xuất:** `node scripts/kho/so-phan-dang/xuat-de-thi.mjs <khối> <thư mục lô> --standard` — chỉ câu Đại của đề ⭐ khối đó còn "chờ Claude đề xuất" (đúng định nghĩa `so_cho_de_xuat`), mọi năm học; câu Đúng/Sai ra thư mục `ds/` riêng (chỉ chạy bước 1 — đề xuất chủ đề). In danh sách đề ⭐ và số câu từng đề.
2. **Bước 1 → bước 2** như cũ. Brief bước 2 (sửa 09/12): kết quả chỉ là đề xuất; phân vân đúng hai dạng ⇒ ghi `dang_bai_id_2` + `ly_do_2`; `buoc2-gop.mjs` giữ ứng viên thứ hai.
3. **Nạp:** `node scripts/kho/so-phan-dang/nap-de-xuat.mjs <ket_qua.json> [--ds <b1-ket_qua.json của lô Đúng/Sai>] [--ghi]` — chắc một dạng → `dai_bdm_de_xuat` mức `cao` · phân vân → mức `vua` + ứng viên thứ hai · để trống → `dai_bdm_cau_thieu_dang` · Đúng/Sai → `bdm_ds_de_xuat`. **Không bao giờ ghi `dai_bdm_gan_cau` / `dai_bdm_kho_ds`, không đụng `da_duyet`**; không đè câu đã có dạng / đã có đề xuất; mặc định chạy thử rồi huỷ; từ chối `--ghi` trong 17–22 giờ.
4. **KHÔNG dùng `bdm-b3-ghi-de-xuat.mjs` / `bdm-b3-nap-de-xuat.mjs` cho lượt này** — cặp đó là luồng cũ (mức cao gán thẳng vào kho), trái luật 08/12.

**Chưa phủ:** câu Hình giải tích (`xuat-de-thi.mjs` chỉ xuất kho Đại) · câu Hình (chưa có đề xuất máy) · môn khác Toán.

### 19.5 Phiếu 10 câu (`spec-kien-truc.md` §9) — tóm tắt

Nhãn môn: có (`mon` chép từ đề). · Mã gốc: `tai_lieu.id`, dấu bám id. · Bảng mới thuộc khuôn tài liệu, một bảng chung, không tách theo nhánh. · RLS + policy `(select …)` ngay trong migration; hàm ghi `security definer` có cổng ở đầu thân; `anon` không có quyền. · Một màn một lượt gọi: danh sách vẫn 1 lượt `fn_de_thi_ds` + 1 lượt `fn_de_thi_dem`; màn đề thêm 1 lượt `fn_tai_lieu_tag`. · Không polling, không cron, không bảng tính sẵn mới. · Mutation vá tại chỗ. · Khoá ngoại nằm trong khoá chính (có index).

### 19.6 Đã kiểm

- `node scripts/_test_de_thi_tag_standard.mjs [--khoi 8]` (chạy trong giao dịch rồi huỷ, quyền trưởng khối thật): 19 đạt — gắn / gỡ, 5 ca từ chối, ghim trên đầu, trang 2 không lặp đề ghim, lọc ⭐, đếm theo tab, `so_cho_de_xuat` khớp đếm độc lập. Trước khi áp: thêm 4 mục so cũ – mới (12 lượt danh sách, 220 dòng lệch 0, 3.660 → 3.562 ms; đếm; thiếu của 12 đề) = 23 đạt.
- Mig `202612091543`: 24 đề so cũ – mới, các khoá cũ lệch 0; `so_cho_de_xuat` giảm ở 10 đề có câu nằm ở bảng thiếu dạng.
- Trên app (tài khoản admin, máy dev): gắn ⭐ ở danh sách → dòng đổi tại chỗ, nhãn "4 câu chờ Claude đề xuất dạng", số ở nút lọc 0 → 1; bật lọc → còn đúng 1 đề; mở đề → nút "⭐ Đề Standard" ghi người gắn; gỡ ở màn đề → về ☆. Bảng `tai_lieu_tag` về 0 dòng sau khi thử.
- `xuat-de-thi.mjs` không có `--standard`: đầu ra giống hệt bản trước khi sửa (K5, 33 câu). `nap-de-xuat.mjs` chạy thử 5 câu mẫu + 1 câu Đúng/Sai: đúng ba ca, bỏ qua câu đã có dạng và mã dạng không có trong bản đồ, 0 dòng gán.

### 19.7 Chưa làm

- Lượt đề xuất dạng cho đề ⭐ các khối khác (chờ Thùy gắn ⭐ + ra lệnh theo khối). **Đã chạy: khối 8 — 09/12, 18 đề ⭐, 177 câu Đại** (123 chắc một dạng · 49 phân vân, 29 câu có dạng thứ hai · 5 để trống; mẫu 40 câu nhãn người: mức chắc 16/16 đúng). Lượt: `kho-rules/dai/lo/k8-sao/luot-1/`. **Khối 9 — 09/12, 41 đề ⭐, 119 câu Đại** (53 chắc một dạng · 48 phân vân, 16 câu có dạng thứ hai · 18 để trống, phần lớn là phương trình chứa căn và cực trị nhiều biến bản đồ chưa có dạng; mẫu 40 câu: mức chắc 24/26 đúng). Lượt: `kho-rules/dai/lo/k9-sao/luot-1/`. **Đề cương khối 8 — 09/12 tối, 15 đề cương ⭐, 700 câu Đại** (537 chắc một dạng · 132 phân vân, 78 câu có dạng thứ hai · 31 để trống; mẫu 40 câu: mức chắc 16/17 đúng). Lượt: `kho-rules/dai/lo/k8-sao/luot-2/`.
- Xuất câu Hình giải tích của đề ⭐; đề xuất máy cho câu Hình (§18.4 D4).
- Gắn ⭐ hàng loạt (chọn nhiều đề một lần) — chưa có yêu cầu.
- §18.4 D5 ("n / tổng câu đã vào kho" trên danh sách) vẫn chưa làm; §19 không thay D5.

---

## 20. Câu TRÙNG giữa các đề — "Câu này đã có trong kho" (Thùy chốt 09/12/2026 — ĐÃ BUILD 09/12, mig `202612092059`)

> Thùy 09/12: "1 bài có thể thuộc nhiều đề cương - đề thi của nhiều trường nên nó sẽ trùng. Claude sẽ cần check trùng. Câu nào trùng thì claude tự duyệt luôn và không đưa vào DB chứ ko sẽ rất nhiều câu lặp đấy" · "ý là claude tự duyệt và hiện thông báo: câu này đã có trong kho".
> Đứng trên vai: khử trùng bản ghi (record linkage / entity resolution) — gom bản ghi thành NHÓM tương đương, không chọn "bản gốc".

### 20.1 Luật

- **Trùng** = học sinh làm câu này cũng chính là làm câu kia: cùng dữ kiện, cùng mọi con số, cùng yêu cầu, cùng hình thức câu. Chỉ khác lời dẫn, cách gõ công thức, thứ tự hạng tử, tên biến đổi đồng loạt thì vẫn là trùng. Khác bất kỳ số / dấu / điều kiện nào, thêm bớt ý, đổi yêu cầu (rút gọn ↔ tính giá trị), trắc nghiệm ↔ tự làm ⇒ KHÔNG trùng. **Tự luận và trả lời ngắn là cùng một hình thức** (đều tự làm, không phương án).
- **Claude kiểm trùng TRƯỚC khi đề xuất dạng**, cho câu chờ duyệt của đề ⭐. Câu trùng được gom thành **nhóm trùng**.
- **Nhóm đã có một bản ở kho** ⇒ các bản còn lại hiện **"✓ Câu này đã có trong kho"** + mã câu kho + dạng của câu kho. Không có bảng duyệt, không tính vào "chưa có dạng" / "chờ Claude", không duyệt được (hàm duyệt từ chối). Đề vẫn giữ nguyên văn câu của mình — không xoá, không đổi đề trỏ sang câu kho.
- **Nhóm chưa có bản nào ở kho** ⇒ mọi bản duyệt được như thường, thẻ có dòng "🔁 Trùng với n câu chờ duyệt khác". Người duyệt MỘT bản, các bản còn lại tự thành "đã có trong kho" — không ai phải làm gì thêm.
- **Máy đánh dấu nhầm** ⇒ trưởng khối đúng khối bấm **"Không phải trùng"**: câu ra khỏi nhóm, hiện lại bảng duyệt. Máy không bao giờ đánh dấu lại câu đã được người gỡ.
- **Không chắc ⇒ không trùng.** Đánh dấu nhầm làm một câu thật biến mất khỏi hàng duyệt; bỏ sót chỉ làm người duyệt thêm một câu lặp.
- **Máy KHÔNG ghép (11/12, sau đợt K5):** câu **có hình** (chữ đề trùng mà hình khác ⇒ bài khác: "Hình nào dưới đây là tam giác vuông?" ở 4 đề, 3 đáp án) · hai câu khác **bộ số** (giữ dấu phẩy thập phân: 95,2 ≠ 9,52 — khoá chữ cũ bỏ dấu phẩy) · câu trắc nghiệm khác **bộ phương án** (thứ tự được khác). Cùng luật ở bộ lọc trùng lúc ghi câu (`_kho_insert.mjs`: câu có hình luôn ghi thành câu riêng).
- Trạng thái "đã có trong kho" **không lưu** — tính lúc đọc từ nhóm trùng + trạng thái duyệt của các bản. Câu kho bị thu hồi / xoá ⇒ các bản trùng tự hiện lại bảng duyệt.

### 20.2 Trên màn (màn đề ở Kho đề thi)

- Thẻ câu "đã có trong kho": ô xanh dương `✓ Câu này đã có trong kho` · mã câu kho · ai kết luận (máy so: cùng đề · máy so: cùng biểu thức · Claude so từng cặp · người đánh dấu) · nút **Không phải trùng** (chỉ người duyệt được khối đó) · dòng "Câu kho thuộc dạng: … · Không cần duyệt lại".
- Đầu màn: "Đã vào kho x / tổng · n đã có sẵn" — câu đã có sẵn được tính là xong. Ô "Chỉ câu chưa vào kho" ẩn luôn các câu này.
- Sau khi bấm, màn vá đúng thẻ đó, không tải lại danh sách.

### 20.3 Dữ liệu + hàm

| Thứ | Vai trò |
|---|---|
| `kho_cau_trung` (kho, mon, ma_cau, nhom, kieu, ly_do, nguon, at, go_at, go_boi) | Sổ nhóm trùng. Khoá `(kho, ma_cau)` — một câu thuộc tối đa một nhóm. `nhom` = nhãn nhóm (mã câu nhỏ nhất lúc lập nhóm, KHÔNG phải "câu gốc"). `kieu`: `chu` · `toan` · `claude` · `nguoi`. `go_at` có giá trị = người đã gỡ (dòng giữ lại để máy không đánh dấu lại). Người dùng chỉ đọc; ghi qua script của dây chuyền và hàm gỡ. |
| `kho_cau_trung_v` | Trạng thái suy ra cho từng câu trong nhóm: `so_ban`, `ma_trong_kho` (bản đang ở kho: `da_duyet` + chưa xoá, hoặc có bản đã duyệt ở Kho trên lớp), `da_co` (kho có bản KHÁC), `ban_khac`. |
| `fn_de_thi_duyet_kho` | Thêm cột `trung` (null hoặc `{nhom, kieu, so_ban, da_co, ma_trong_kho, dang_trong_kho, ban_khac}`). |
| `fn_de_thi_thieu` | Câu `da_co` không còn tính "chưa có dạng" / "chờ Claude"; thêm khoá `so_trung`. |
| `fn_de_thi_duyet_vao_kho` | Từ chối duyệt câu `da_co`. |
| `fn_kho_cau_trung_go(p_de, p_ma_cau)` | Nút "Không phải trùng" — chỉ trưởng khối trở lên của môn × khối của đề; trả lại dòng trạng thái của câu để màn vá tại chỗ. |

### 20.4 Dây chuyền (Claude chạy — cùng lệnh với lượt đề xuất dạng cho đề ⭐, §19.4)

1. `node scripts/kho/trung/kiem-trung.mjs <khối> <thư mục lượt> --standard [--ghi]` — **bước máy**. So câu chờ duyệt trong đề ⭐ với MỌI câu Đại còn sống của khối. Cùng hình thức câu và (trùng CHỮ hoặc trùng TOÁN — `scripts/kho/sach/loc-trung.mjs`) ⇒ ghi nhóm ngay. Chỉ giống khuôn / chung công thức dài ⇒ KHÔNG ghi, xuất `nghi-NN.json`.
2. **Trạm Claude (Sonnet)** đọc từng cặp nghi theo `scripts/kho/trung/brief-nghi.md` ⇒ `nghi-NN.out.json`.
3. `node scripts/kho/trung/kiem-trung.mjs <khối> <thư mục lượt> --standard --nap-nghi [--ghi]` — nạp kết luận của trạm (kiểu `claude`); chỉ nhận mã nằm trong ứng viên đã xuất.
4. Rồi mới chạy đề xuất dạng: `xuat-de-thi.mjs --standard` **bỏ câu kho đã có** và **mỗi nhóm trùng chỉ xuất một bản**; `nap-de-xuat.mjs` (và chính `kiem-trung.mjs`) **lan đề xuất sang các bản cùng nhóm** còn chờ (`scripts/kho/trung/lan-de-xuat.mjs`).

Mọi bước mặc định chạy thử rồi huỷ; `--ghi` mới ghi. Script chỉ ghi `kho_cau_trung` và dòng ĐỀ XUẤT — không gán dạng, không duyệt, không sửa câu, không sửa đề, không xoá. Hiện chỉ câu Đại (kho `dai`).

### 20.5 Đã kiểm

- `node scripts/_test_kho_cau_trung.mjs` (chạy thử rồi huỷ): 17 ca đạt — trạng thái view, số đếm, quyền gỡ, hàm duyệt từ chối câu đã có, nhóm chờ: duyệt một bản thì bản kia thành "đã có trong kho" và không sinh dòng gán / duyệt nào. `fn_de_thi_ds` 528 → 487 ms.
- Trên app (phiên đăng nhập thật, qua API): đề cương Mỹ Đình I khối 8 hiện 16 thẻ "đã có trong kho", "Đã vào kho 20 / 54 · 16 đã có sẵn"; bấm "Không phải trùng" ⇒ thẻ về bảng duyệt, số đếm 19 / 54 · 15 (đã trả lại trạng thái sau khi thử).
- Soát tay 18 cặp "trùng toán" lệch nhau nhiều nhất của khối 8: đúng cả 18.

### 20.6 Lượt đã chạy

- **Khối 8 — 09/12 tối, đề ⭐ (đề thi + đề cương), 796 câu Đại chờ duyệt:** máy 190 cặp (chữ 103 · toán 87) + trạm Claude 16 / 42 cặp nghi ⇒ **65 câu đã có trong kho** · **97 câu thuộc 63 nhóm chờ** (duyệt 63 bản là đủ, bớt 34) · lan đề xuất dạng sang 34 bản trùng. Lượt: `kho-rules/dai/lo/k8-sao/trung-1/`.
- **Khối 9 — 09/12 tối, 19 câu Đại chờ duyệt:** máy 0 cặp · trạm Claude 2 / 4 ⇒ 1 câu đã có trong kho · 1 nhóm chờ. Lượt: `kho-rules/dai/lo/k9-sao/trung-1/`.

- **Khối 5 — 11/12 tối, 854 câu Đại chờ duyệt của 98 đề ⭐:** máy 11 cặp (sau khi thêm luật hình / bộ số / phương án — trước đó máy bắt 14, có cặp khác phương án) + trạm Claude 0 / 31 cặp nghi ⇒ 5 câu đã có trong kho · 5 nhóm chờ. Lượt: `C:/Users/WBPC/bk-kho-lam-viec/trung/k5-1112/`.

### 20.7 Chưa làm / biết trước

- **Đo:** bản "đã có trong kho" không có dạng riêng. Giao đề đó cho học sinh thì câu này chưa được tính mastery theo dạng của câu kho — cần nối bản trùng sang dạng của câu kho ở tầng đo. Chờ Thùy quyết.
- Câu Hình, Hình giải tích, câu Đúng/Sai nhiều mệnh đề: chưa kiểm trùng (Đúng/Sai chỉ bắt được khi trùng chữ).
- Kiểm trùng ngay lúc nhập đề (`/nhap-de-thi`) và cho đề không ⭐: chưa nối — hiện chạy theo lượt đề ⭐.
- Nút "Đánh dấu trùng với câu …" cho người (kiểu `nguoi`): bảng đã có chỗ, màn chưa có nút.
- Danh sách đề (cột Tình trạng) chưa hiện số câu đã có sẵn.
