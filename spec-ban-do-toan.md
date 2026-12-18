# spec-ban-do-toan.md — BẢN ĐỒ KIẾN THỨC TOÁN: Đại · Giải tích · Hình (Học + Luyện) (spec #2 của bộ 20 spec)

> **Trạng thái: THÙY CHỐT 17/11/2026** ("Chốt theo đề xuất" — mọi dòng ❓ ở §12 lấy đề xuất CTO, trừ L12/L13/L15 Thùy trả lời riêng). **Spec này là nguồn đúng**; file nguồn đã chuyển `_luu-tru/` (trừ `spec-cum-bai.md` — còn hiệu lực cho KHTN + Hình–Học, chờ spec #14).
> Việc DB / app phát sinh từ các quyết định ở §12 **chỉ làm khi Thùy ra lệnh riêng** (danh sách §12b).
> **Gộp từ:** `spec-ban-do-4-tang.md` · `spec-ban-do-k12.md` · `spec-cum-bai.md` · `spec-format-noidung.md` (CHỈ phần lý thuyết / thẻ `##`) · `spec-hinh-cay-nhanh.md` ·
> `spec-hinh-luyen.md` · `spec-kho-hinh-v3.md` (phần cấu trúc lưới / kho bài–ý) · mục bản đồ trong `HANDOFF.md` (8T, 4T/5T) · memory bản đồ (20/10, 21/10, 22/10, 05/11).
> **Cập nhật 21/11 (Thùy):** Hình–Luyện **bỏ phân biệt nhánh chính / phụ — chỉ còn "nhánh"** (§10.2) · K7 Tam giác bằng nhau dựng lại cây + hình + lời giải (§10.9). Code màn Cây nhánh chưa theo (§12b #8).
> **Cập nhật 23/11 (Thùy):** màn Chuỗi Hình–Luyện: **nhóm bài = MỘT node to chỉ ôm các thành viên, cả nhóm MỘT hình đại diện; hết nhánh chính / phụ trên màn** (§10.5, §12b #8) · **ba bài Thẳng hàng K7 HH00170–172 được đẩy thêm 29 bài nhiều ý** (§9, mục "Ba bài Thẳng hàng K7") · việc chờ mới §12b #9–#11.
> **⭐ Cập nhật 18/12 (Thùy): HÌNH CHUYỂN SANG `spec-hinh.md`** — §7 (vùng chung) · §9 (Hình–Học) · §10 (Hình–Luyện) · việc #5–#11 ở §12b. File này còn giữ Đại · Giải tích, luật chung §2, thẻ lý thuyết §8.
> **Đối chiếu DB 17/11** (role `claude_build`, chỉ SELECT, `pg_get_functiondef` / `pg_trigger` / đếm dòng). Chỗ nguồn nói một đằng, DB một nẻo ⇒ ghi ở §12, **không tự sửa**.
> **Không thuộc spec này:** công thức đo / mastery / dạng yếu (→ `spec-mastery.md`; ở đây chỉ trỏ) · hiển thị CÂU HỎI, lời giải, "Bài tập tự luyện", MCQ / điền ô (→ `spec-kho-cau-hoi.md`) ·
> giải bài, soạn nội dung lý thuyết / ví dụ theo từng khối, bóc đề (→ `spec-giai-bai.md`) · builder / giáo trình / in đề ET–MT (→ `spec-builder.md`) · bản đồ KHTN / Lý / Hoá (→ #14–#16) · bản đồ phiêu lưu app HS (→ `spec-app-hs.md`).
> **Đọc file này TRƯỚC khi** thêm / sửa bảng, hàm, màn của bản đồ Toán (`dai_bdm_*`, `hgt_bdm_*`, `hinh_hoc_*`, `hinh_mo_hinh*`, `hinh_baitoan*`, `hinh_bai`, `hinh_y`), hoặc ghi lý thuyết / ví dụ vào bản đồ.

---

## 0. Đích

- Bản đồ = **khung tri thức (canonical) của môn Toán**: mọi câu trong kho phải có đúng một chỗ trên bản đồ; mọi lần đo quy về nút của bản đồ (CLAUDE §1, §3).
- **Bản đồ là việc của Thùy / trưởng khối** (người dựng, người quyết). Claude **đề xuất**, điền ô rỗng, xếp câu; không tự đổi cấu trúc người đã dựng.
- Một môn Toán, **hai khuôn** (CLAUDE §1.6 sửa 13/11 — "riêng theo khuôn, chung trong cùng khuôn"):
  - **dạng–câu** (Đại · Giải tích · Hình giải tích): 4 tầng chủ đề → chuyên đề → nhóm bài → dạng bài; câu là lá.
  - **mô hình–bài–ý** (Hình học): phần **Học** (bài học → câu) và phần **Luyện** (cây mô hình → bài mô hình; bài kho nhiều ý gán vào).
- Đổi bản đồ (chuyển, gộp, đổi tên, đổi thứ tự) **không làm hỏng gì phía sau**: mọi tham chiếu bám mã gốc; số đo đi theo câu (`spec-mastery.md` §3).

## 1. Vùng — một bảng chủ đề chung, mỗi vùng một khuôn màn

| Vùng (`dai_bdm_chu_de.nhanh`) | Cấu trúc dưới chủ đề | Bảng | Đo ở (chi tiết: `spec-mastery`) |
|---|---|---|---|
| `toan` — Đại · Giải tích | chuyên đề → nhóm bài → dạng bài → câu | `dai_bdm_*` + `dai_cau_hoi` | nhóm (chính) · dạng (phụ) |
| `hgt` — Hình giải tích (Vectơ, Oxyz, lượng giác…) | như `toan` | `dai_bdm_*` + `hgt_cau_hoi`, gán ở `hgt_bdm_*` | như `toan` |
| `hinh` — Hình học | **Học:** bài học → câu · **Luyện:** mô hình → nhánh/giả thiết → bài mô hình (nốt); bài kho → ý | `hinh_hoc_*` · `hinh_mo_hinh*` · `hinh_baitoan*` · `hinh_bai` · `hinh_y` | Học: bài học · Luyện: bài mô hình |

- **Một chủ đề Hình chứa cả phần Học lẫn phần Luyện** (Thùy 27/10, mig `202610271625`): hai vùng `hinh_hoc` / `hinh_luyen` đã gộp về `hinh`; giá trị cũ chỉ còn trong CHECK cho log, trigger từ chối ghi mới.
- **Khoá vùng** (`trg_bdm_chu_de_khoa_vung`, Thùy 27/10): chủ đề đã có nội dung (ô · nhóm · bài học · mô hình · kho Đ/S) **không đổi được vùng**; chủ đề rỗng (tạo nhầm) sửa được.
- **Dispatch vùng → khuôn màn = MỘT registry**, không rải `if` (CEO 14/10). Kéo thả giữa hai vùng / hai khuôn = **cấm** (khác bảng, khác bounded context).
- Bài tập phần **Học** và phần **Luyện độc lập** ("học là học, luyện là luyện", CEO 14/10): không dây "bài Luyện cần bài học nào", không kéo câu Học sang Luyện; kho Luyện nhập riêng (từ đề thi).
- Mọi khối Toán (3 · 4 · 4T · 5 · 5T · 6 · 7 · 8 · 8T · 9 · 10 · 11 · 12) đang chạy **bản đồ mới** (`_kho_ds_nhanh_khoi('Toán', k)` = `{bdm, hinh_hoc}` cho mọi k, công tắc `mastery_ban_do_moi` BẬT — đo 17/11). Bản đồ cũ: §5.

## 2. Luật chung (mọi vùng)

1. **Mã gốc bất biến** (CLAUDE §2, CEO 14/10). Cấp một lần lúc INSERT, không mang vị trí / phân cấp có thể đổi; mã đã xoá không cấp lại. Tiền tố:
   chủ đề `NCD…` · chuyên đề `NCH…` · nhóm bài `NNB…` · dạng bài `NDB…` · bài học Hình `HH…` · bài nhiều ý Hình–Học `HHB…` · mô hình `MH.nnn` · bài mô hình `BT.<khối>.<mh gốc>.<stt>` · bài kho Luyện `HLB…` · ý `HLY…`.
   **B5 không đổi mã** (CEO 17/10): *"mã chủ yếu để tạo ra sự duy nhất; mọi dữ liệu đánh giá trỏ về câu hỏi."*
2. **Số hiển thị suy ra, không lưu, không làm khoá**: số thứ tự 3 tầng trên box (DB đánh theo `thu_tu`), `1.6.1.1` / `B1, B2…` của Hình–Luyện (`fn_hl_so_hien_thi`), nhãn A, B, C của sự kiện. Vị trí trên màn không phải dữ liệu.
3. **Chuyển = sửa con trỏ cha**, một RPC transactional; không có bước "cập nhật thông tin phụ thuộc". Trả về phần tử vừa đổi để màn **vá tại chỗ** (CLAUDE §2 React).
4. **Xoá:** FK chặn khi còn con; câu đã gán chặn xoá dạng bài; xoá dạng / nhóm thì đối ứng cũ tự gỡ. Tham chiếu bằng chữ ⇒ kho rác (`xoa_at`), cấm xoá cứng. Mọi xoá theo **Luật xoá** (liệt kê trước).
5. **Vết:** trigger ghi mọi thêm / sửa / xoá kèm người làm (`dai_bdm_log`, cả nhóm mô hình Hình). App không tự ghi log. Đổi nội dung con ⇒ bump `updated_at` cha.
6. **Thiếu = không có dòng** (CLAUDE §1.5): câu chưa gán dạng bài = không dòng ở bảng gán; bài mô hình "1.1 … 1.40 để trống" = không dòng `hinh_baitoan`; ô lý thuyết trống = chuỗi rỗng, không bịa.
7. **Đo đi theo câu**: dạng của một lần đo = dạng HIỆN TẠI của câu ⇒ chuyển / gộp / gán lại không phải sửa số. Công thức, cache: `spec-mastery.md`. **Tiền đề không bao giờ vào công thức đo.**
8. **Phân vai:** bản đồ (cấu trúc) = Thùy / trưởng khối · Claude đề xuất 4 tầng khi được yêu cầu, điền ô rỗng (`coalesce(btrim(col),'')=''` ngay trong câu UPDATE), xếp câu · dòng do người quyết (`nguon='nguoi'`) không bao giờ bị máy ghi đè hay xoá. Cách xin phép trước khi ghi: §12 L6.

## 3. Đại · Giải tích — 4 tầng (CEO 07/10, chốt hoá 08/10–11/10)

### 3.1 Mô hình

```
Chủ đề      theo KHỐI, chỉ để gom và nhìn               Số tự nhiên K6        Phân số K6
Chuyên đề   DÙNG CHUNG, không khối ── Tìm x ──────────────┼─────────────────────┤
Nhóm bài    CẤP CHÍNH: kết luận · bổ trợ · lý thuyết chung  "Tìm x với số TN"     "Tìm x với phân số"
Dạng bài    đơn vị DẠY · ví dụ · lý thuyết riêng · cấp phụ   DB1 → DB2 …           DB1 → DB2 …
Câu         lá; thuộc đúng 1 dạng bài
```

- **Ô (chủ đề × chuyên đề)** (`dai_bdm_o`) = chỗ một chuyên đề có mặt trong một chủ đề — phần "đồ thị" của bản đồ nằm duy nhất ở đây. Không có "chủ đề cha chính" (CEO 07/10 Q5).
- **Nhóm bài thuộc đúng 1 ô · dạng bài thuộc đúng 1 nhóm · câu thuộc đúng 1 dạng bài.** Từ ô trở xuống là cây. Khối của nhóm suy từ chủ đề.
- **Luật chuẩn: MỌI câu phải thuộc 1 dạng bài** (CEO 08/10). Bản đồ mới **4 tầng, dạng là tầng cuối, không có cụm** (Thùy 29/10 — §3.5).
- Nhóm bài chứa lý thuyết chung; dạng bài có lý thuyết riêng + ví dụ (§8). In = lý thuyết nhóm, rồi từng dạng bài theo thứ tự.
- Chủ đề "không quá quan trọng" — đánh giá từ chuyên đề trở xuống (Q5). Cấp chính để kết luận / bổ trợ = **nhóm** (Thùy 10/11, `spec-mastery` §0).
- Đứng trên vai (R7): *Knowledge Component* (KLI — Koedinger) cho nhóm; *faceted classification* (Ranganathan) cho chủ đề × chuyên đề; *item family* (Gierl) cho dạng bài.

### 3.2 Thứ tự học

- **"Thứ tự là đủ"** (CEO 11/10): bỏ nối tiền đề giữa các nhóm. Thứ tự học = thứ tự chủ đề → thứ tự ô (chuyên đề trong chủ đề) → thứ tự nhóm → thứ tự dạng bài (`thu_tu`, đổi bằng ◀ ▶ / phím ← →).
- `dai_bdm_nhom_tien_de` giữ nguyên, **không tham gia tính số** (đo 17/11: 10 cạnh — K6 5 · K7 5; trigger chặn chéo ô + vòng vẫn chạy).
- "Học xong nhóm" (Q7) = đã được dạy **và đã được đo** (ô HS × nhóm khác `chưa-đo`). Mở khoá tự học theo thứ tự + bổ trợ "gốc trước ngọn sau" (Q8): **chưa build** (§12 L2).
- Thứ tự xuyên khối (lớp 6 → 7): phase sau.

### 3.3 Thao tác trên màn (mọi thao tác = 1 RPC, ghi log)

| Thao tác | RPC | Luật |
|---|---|---|
| Đọc cây một khối | `fn_bdm_cay(khoi)` | đọc **cây lưu sẵn** `dai_bdm_cay_nho` (khối × vùng, có `ban`, `tinh_at`), trigger hoãn `trg_bdm_cay_ban` đánh dấu khi bản đồ / gán câu đổi. Đếm "chưa gán" 1 lần/khối (75 s → < 0,15 s, 08/10) |
| Sắp lại trong cùng cha | `fn_bdm_sap_xep` | chỉ đổi thứ tự hiển thị |
| Nhóm sang ô khác | `fn_bdm_chuyen_nhom` | 1 dòng; mã không đổi; đo giữ nguyên |
| Dạng bài sang nhóm khác | `fn_bdm_chuyen_dang_bai` | câu đi theo dạng bài (đo đi theo câu) |
| Chuyển cả chuyên đề sang chủ đề khác | `fn_bdm_chuyen_o` | trùng thì dồn |
| Gộp chuyên đề X vào Y (thành dùng chung) | `fn_bdm_gop_chuyen_de` | mỗi chủ đề giữ nhóm của nó; tổng khối không đổi |
| **Hạ nhóm** A vào nhóm B (kéo A thả VÀO TRONG B) | `fn_bdm_ha_nhom` | A thành 1 dạng bài của B (tên · mô tả · lý thuyết → ví dụ/lý thuyết dạng), dạng con của A sang B ngay sau nó, câu đi theo nguyên vẹn (CEO 11/10 "rất nhiều nhóm sẽ bị hạ") |
| Nâng dạng bài thành nhóm | `fn_bdm_nang_dang_bai` | ví dụ → lý thuyết |
| Xoá chủ đề / ô / nhóm | `fn_bdm_xoa_chu_de` · `fn_bdm_xoa_o` · `fn_bdm_xoa_nhom` | câu đã gán chặn; đối ứng cũ tự gỡ (mig `202610081348`) |

- **Màn** `Kho › 🆕 Bản đồ mới` (`src/screens/kho/BanDoMoi.tsx`, `src/lib/kho/banDoMoi.ts`; cũng mở từ Phòng trưởng khối): mỗi màn 1 chủ đề (thanh chủ đề trên cùng, kéo để sắp) · thanh chuyên đề trái → phải = thứ tự học, nhãn ⇆N nếu dùng chung · vùng chính = 1 chuyên đề, nhóm bài là box, **dạng bài là card** trong box, số thứ tự 3 tầng trên box · khung chi tiết: tên · **mô tả nhận biết** · 📖 lý thuyết / 📝 ví dụ (`LyThuyetModal`) · chuyển sang… · nâng / hạ · gỡ / xoá.
- Luật màn: vá đúng card tại chỗ, nhớ khối / chủ đề / vị trí cuộn / card đang mở khi rời màn, báo lưu ~2 s, không `alert()`.

### 3.4 Gán câu → dạng bài ("khớp")

- **Một nguồn** "câu thuộc dạng bài nào": `_bdm_cau_giai` — gán câu (chính nó → câu gốc; **bản sao đi theo gốc**) > gán cụm cũ (`dai_bdm_doi_ung_cum`) > dạng cũ gắn đúng 1 chỗ là dạng bài (`dai_bdm_doi_ung`). Không ra ⇒ **chưa gán**. Bảng tra hợp nhất cho đọc nhanh: `kho_cau_dang` → view `bdm_cau_dang` (kho `dai` · `hgt`).
- `dai_bdm_gan_cau.nguon`: `nguoi` · `ai` · `cum` · `doi_ung`. **Câu Đúng/Sai** không gán dạng bài — gán **chủ đề** ở `dai_bdm_kho_ds` (trigger `trg_dai_bdm_gan_cau_cam_ds` chặn).
- **B4 Duyệt khớp (Thùy 16/10):** AI mức **cao** = gán thẳng (`nguon='ai'`), chấp nhận ~1,3 % sai, **hậu kiểm bằng KIỂM MẪU ~10 %** (cố định theo hash mã câu; `fn_bdm_khop_dem` đo độ chính xác thật) · mức **chưa chắc** ⇒ `dai_bdm_de_xuat` · bản đồ **thiếu dạng** ⇒ `dai_bdm_cau_thieu_dang` (kèm lý do) · không có dòng = kho tạm.
  Người quyết qua `fn_bdm_khop_quyet` (`nguon='nguoi'`). Màn: nút **✅ Duyệt kho** ngay trong Bản đồ mới (bản đồ trái · hàng đợi phải, `KhopBanDoMoiTab.tsx`, lọc theo chủ đề đang xem, «↗ Xem trên bản đồ») — **không** ở hub Duyệt kho. 4 hàng: Chưa chắc · Chưa có dạng · Thiếu dạng · Kiểm mẫu. Khối "xong" khi 4 hàng về 0.
- **Quyền ở DB:** `_bdm_duyet_duoc(khoi, chu_de)` theo `dai_bdm_duyet_pham_vi` (khối + chủ đề; `chu_de_id NULL` = phần còn lại của khối). Ai có quyền GHI `duyetloigiai` mà chưa được giao phạm vi ⇒ duyệt mọi khối (Thùy 18/10). Đo 17/11: **0 dòng phạm vi** ⇒ đang chạy theo luật mở.
- **Dây chuyền máy (B3) — HAI BƯỚC theo SỔ PHÂN DẠNG (Thùy 07/12, thay bản "mỗi trạm đọc nguyên `dich.md`")** — mọi khối, mọi lượt phân dạng hàng loạt. Khối phải có sổ đã duyệt (§3.4b) và `kiem.mjs` sạch (sổ khớp vân tay bản đồ).
  1. Xuất câu: `bdm-b3-xuat-lo.mjs --mau-nguoi` (trộn câu MẪU người gán, nhãn mẫu để **ngoài** thư mục agent: `b3/_mau/`).
  2. **Bước 1 — chủ đề:** `scripts/kho/so-phan-dang/buoc1-xuat.mjs <khối> <lô gốc> <lượt>` ⇒ `chu-de.md` (mục A mọi sổ) + `b1-NN.json` (câu gọn: đề + mấu chốt lời giải, ~200 câu/lô) → trạm Sonnet theo `brief-buoc1.md` (mẫu: `kho-rules/dai/lo/b3/k8-ck0712s/`).
  3. **Bước 2 — dạng:** `buoc2-xuat.mjs <lô gốc> <lượt> 70` gom câu theo chủ đề ⇒ `<NCD>/lo-NN.json` → trạm Sonnet theo `brief-buoc2.md`, mỗi trạm đọc trọn MỘT sổ. Câu trạm trả `KHÔNG THUỘC CHỦ ĐỀ` ⇒ ghi `chuyen.json` rồi `buoc2-xuat.mjs … --chi <mã,…>` ⇒ `lai-NN.json`, xếp lại một lượt (câu bị đẩy qua lại hai lần ⇒ để trống cho người).
  4. **Gộp + đo:** `buoc2-gop.mjs <khối> <lượt> <mẫu.json> [ket_qua lượt cũ]` ⇒ `ket_qua.json` (khuôn ghi cũ) · `lech-mau.json` · `tra-ve.json`. Câu dính chỗ sổ tự mâu thuẫn / hai trạm xử ngược nhau ⇒ `ha-muc.json` (không để mức cao) + thêm mục vào `_mau-thuan.md` của khối cho Thùy chốt.
  5. **Kiểm mù:** rút ngẫu nhiên ~80 câu mức cao (theo hash mã câu), trạm **Opus** xếp lại độc lập chỉ với sổ (nhãn máy để ngoài thư mục, dò lịch sử trạm không mở). Ngưỡng ghi mức cao: **mẫu ≥ 97 % sau phân xử** (câu lệch vì luật mới Thùy vừa chốt không tính là sai) **và kiểm mù ≥ 97 % trùng**.
  6. Ghi: `bdm-b3-ghi-de-xuat.mjs` + `bdm-b3-nap-de-xuat.mjs` (thử ROLLBACK rồi `--ghi`), **ngoài 17–22 h** (trigger mastery trên bảng gán).
  Số đo K8 cuối kì I (07/12): bản cũ 8 trạm × 303 KB bản đồ ≈ 1,8 triệu token, mức cao đúng 82 % · bản sổ: bước 1 đọc 13 KB, bước 2 đọc 7–20 KB/trạm, kiểm mù 80/80.
  Bài học cũ còn hiệu lực: agent tự nhận "cao có thể sai" ⇒ hạ xuống vừa · nhãn mẫu từ đối ứng cụm cũ là **thô** — lệch phải phân xử, không tin nhãn mẫu · người viết sổ đã thấy nhãn mẫu ⇒ số đo trên mẫu lạc quan, kiểm mù mới là số độc lập.

### 3.4b Sổ phân dạng (Thùy 07/12)

- **Là gì:** mỗi chủ đề Đại một sổ `kho-rules/dai/so-phan-dang/k<khối>/<NCD>.md` = bản đồ của chủ đề đã đọc trọn MỘT lần, tóm lại những gì cần để PHÂN DẠNG: **A** nhận biết chủ đề (gồm "không thuộc ⇒ NCD nào") · **B** từng dạng theo thứ tự bản đồ: Nhận / Khác / Mẫu / ⚠ thiếu nội dung · **C** ranh giới chồng nhau — Thùy chốt · **D** kiểu bài thật chưa có dạng. Không chép lý thuyết / lời giải (thường 20–45 % dung lượng bản đồ). Mọi trạm phân dạng đọc sổ thay bản đồ (`spec-giai-bai.md` §A3).
- **Viết sổ (một khối):** `nguon.mjs <khối>` (tách bản đồ theo chủ đề ⇒ `_nguon/` + `van-tay.json`, chỉ đọc DB) → `cau-mau-db.mjs <khối>` (câu thật làm chứng: nhãn người · câu đề thi máy gán · đề xuất vừa · thiếu dạng ⇒ `_cau-mau/`) → trạm **Opus** theo `kho-rules/dai/so-phan-dang/brief-viet-so.md`, mỗi trạm 1–3 chủ đề (≤ ~250 KB bản đồ) → `kiem.mjs <khối>` (đủ dạng, đúng thứ tự, đúng vân tay) → điều phối dò chỗ HAI SỔ viết ngược nhau ở vùng giáp ranh ⇒ `_mau-thuan.md` → `html.mjs <khối>` ⇒ `kho-rules/dai/k<khối>-so-phan-dang-duyet.html` (Thùy chọn Đồng ý / Sửa từng mục, "Sao chép câu trả lời") → điều phối sửa sổ theo câu trả lời, đổi tiêu đề mục C thành "Thùy chốt <ngày>".
- **Giữ sổ khớp bản đồ:** Thùy sửa bản đồ (thêm / đổi / chuyển dạng, sửa mô tả) ⇒ `nguon.mjs` đổi vân tay chủ đề đó ⇒ `kiem.mjs` báo ⇒ viết lại RIÊNG sổ chủ đề đó (cùng brief) trước lượt phân dạng kế tiếp; vòng lặp "Thùy sửa bản đồ → máy phân lại" ở trên chạy sau khi sổ đã khớp. Mục D được Thùy duyệt "thêm dạng mới" ⇒ dạng vào bản đồ (§3.3) rồi viết lại sổ.
- **Tình trạng:** K5 — 6 sổ (chủ đề khối 5, không gồm 5T), viết 11/12, mục C / D chờ Thùy duyệt ở `kho-rules/dai/k5-so-phan-dang-duyet.html` (31 ranh giới · 7 kiểu thiếu dạng); đã chạy đề xuất dạng 834 câu đề ⭐; **15/12: bản đồ K5 thêm 4 nhóm + 79 dạng (tách 18 dạng + dạng mới, `kho-rules/dai/lo/k5-ck1-phan-dang/ban-do-ids.json`) ⇒ cùng ngày đã điền ví dụ + lý thuyết cho 79 dạng mới, cập nhật tại chỗ ba sổ NCD00228 · NCD00232 · NCD00235 (`cap-nhat-so.mjs`, `kiem.mjs 5` ✔ 6/6; dạng tách đọc theo thứ tự cụm, không "dạng sau thắng") và phân lại ĐỀ XUẤT của máy: 652/682 dòng chuyển sang dạng tách (`phan-lai/`); dòng GÁN do máy ở 18 dạng cũ: Thùy ra lệnh chuyển 15/12 ⇒ 291/450 dòng sang dạng tách (chỉ khi trạm xếp và trạm kiểm mù cùng một dạng ở mức cao; `chuyen-gan/`), thêm 11 dòng `NDB02147` → `NDB02675` theo lệnh Thùy cùng ngày (`ghi-chuyen-11.mjs`), 153 dòng gán máy còn ở dạng cũ; gán người (121) và đối ứng (282) chưa đụng** · K8 — 8 sổ, Thùy chốt 07/12 (56 mục C + 18 mục D + X1–X4 giữa các sổ; X5–X7 Claude chọn khi chạy, chờ Thùy hậu kiểm) · K6 (6 sổ) · K7 (5 sổ) · K9 (8 sổ) — viết 07/12, chỗ các sổ viết ngược nhau Claude đã chọn một luật (`k6|k7|k9/_mau-thuan.md`), chờ Thùy duyệt mục C / D ở `kho-rules/dai/k<khối>-so-phan-dang-duyet.html`; câu của các khối này CHƯA chạy lại theo sổ · K10 (6 sổ, gồm Véc tơ NCD00176 nhánh HGT) · K11 (4 sổ; chủ đề nhánh Hình NCD00208 không viết sổ) · K12 (6 sổ, gồm Toạ độ không gian NCD00099 nhánh HGT) — viết 07/12 cùng quy trình (`nguon.mjs` / `cau-mau-db.mjs <khối> --nhanh toan,hgt`; câu HGT đọc từ `hgt_bdm_*` + `hgt_cau_hoi`), chỗ viết ngược Claude chọn ở `k10|k11|k12/_mau-thuan.md`, chờ Thùy duyệt; câu CHƯA chạy lại theo sổ · Hình (bài đích) — chưa có sổ, vẫn xếp theo `dich.md` của bài.
- **Vòng lặp "Thùy sửa bản đồ → máy phân lại"** (Thùy 21/10): phát hiện dạng/nhóm mới hoặc ô rỗng → điền (chỉ ô rỗng) → **phân lại 1 lượt** câu ở hàng duyệt (`--hang`, `--lai-ai "<regex>"` cho phép câu AI cũ sang dạng mới) → `cao` gán thẳng · `vừa` → đề xuất · trống → thiếu dạng · **chỉ đụng dòng `nguon='ai'`**, rút dòng hàng đợi của đúng câu vừa gán; mẫu lệch < 100 % ⇒ DỪNG báo. Đề thi / đề cương mới nhập xong ⇒ chạy đợt bổ sung (vì `--dot` bỏ câu đang ở hàng duyệt). Xin phép trước khi chạy: §12 L6.
- **Kho đề thi đọc bản đồ mới** (mig `202610201623` + `…1632`): câu thường ⇒ dạng bài · Đ/S ⇒ chủ đề; "chưa có dạng" trong đề chỉ cảnh báo, không chặn duyệt; người chọn tay `fn_de_thi_gan_dang_moi`. Đo "chưa phân dạng" phải tách 3 phần: *chờ duyệt* · *thiếu dạng* · *chưa ai xét* (chỉ phần cuối là việc của máy).
- Trigger tự duyệt `_bdm_tu_duyet_sau_gan` (gán mức cao + có đáp án ⇒ `da_duyet`): điều kiện đích ở `spec-giai-bai.md` §C6.

### 3.5 Cụm bài — ĐÃ BỎ khỏi bản đồ mới (Thùy 29/10)

- *"Bản đồ mới 4 tầng, dạng là tầng cuối, không có cụm … Dọn cụm đi, ko dùng nữa rồi."* Mig `202610291703`: xoá `dai_cau_hoi.ma_cum` của mọi câu đã có dạng bài (bản lưu `bdm_ma_cum_luu_20261029`, câu lệnh hoàn lại ghi trong comment bảng). Bảng `dai_cum_bai` (355) · `dai_cum_tien_de` (20) · `bai_test_cau.ma_cum` (lịch sử) giữ nguyên. Đo 17/11: còn **106** câu mang `ma_cum`.
- Hai nguyên tắc của `spec-cum-bai.md` **vẫn đúng** nơi nào còn dùng cụm (KHTN `khtn_cum_bai` → spec #14 · Hình–Học `hinh_hoc_cum_bai` 15 cụm):
  1. **Tương đương ≠ nguồn gốc.** `ma_cum` = "thay thế được cho nhau" (item family / isomorph); `parent_ma_cau` / `nguon` = ai đẻ ra. Cấm dùng `parent_ma_cau` để nói "cùng cụm".
  2. Cụm **thủ công 100 %**, không backfill, không AI gợi ý; `ma_cum NULL` = "chưa ai phân", không phải "cụm rỗng". Cụm thuộc đúng 1 dạng.
- Mã đề + tài liệu chống lặp dùng `cumKey = ma_cum ?? parent_ma_cau ?? ma_cau` (`src/lib/kho/api.ts`) ⇒ câu bản đồ mới rơi về chuỗi gốc–clone. Hệ quả: §12 L8.

### 3.6 Số liệu bản đồ mới (đo 17/11, `kho='dai'`)

Tổng: **79 chủ đề · 189 chuyên đề · 193 ô · 568 nhóm · 1.533 dạng bài** (đo lại 17/11 tối — bản đồ đang được sửa, số nhích ±2). Chuyên đề dùng chung ≥ 2 chủ đề: **2/189** ("Tìm x" K8 · "Kiến thức cơ bản" K8T).

| Khối (`toan`) | 3 | 4 | 4T | 5 | 5T | 6 | 7 | 8 | 8T | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| chủ đề · chuyên đề | 2·6 | 1·9 | 6·23 | 10·12 | 5·18 | 5·19 | 2·10 | 3·13 | 5·16 | 8·15 | 4·9 | 4·11 | 5·15 |
| nhóm · dạng bài | 14·51 | 27·88 | 34·104 | 49·102 | 55·160 | 70·162 | 31·72 | 28·67 | 48·56 | 46·110 | 30·109 | 51·168 | 55·175 |
| nhóm có lý thuyết | 12 | 26 | 30 | 25 | 1 | 68 | 17 | 6 | 0 | 24 | 19 | 46 | 55 |
| dạng có ví dụ | 49 | 86 | 99 | 98 | 160 | 153 | 72 | 56 | 0 | 75 | 108 | 157 | 175 |
| câu gốc có dạng bài / câu gốc | 2.088/2.090 | 2.007/2.007 | 1.394/1.772 | 1.768/1.775 | 1.284/1.357 | 3.975/4.046 | 1.586/2.440 | 1.118/2.823 | 999/1.070 | 1.929/3.616 | 3.164/11.948 | 5.560/13.822 | 11.525/14.642 |

HGT (`hgt`): K6 2·2·4·8 · K9 2·4·4·11 · K10 1·3·11·37 · K12 (Oxyz) 1·5·12·51 (chủ đề · chuyên đề · nhóm · dạng).
Gán câu Đại: 41.807 dòng (ai 27.414 · đối ứng 8.818 · cụm 3.776 · người 1.809) · đề xuất chờ 4.044 · thiếu dạng 1.211 · kiểm mẫu đã xem 205 · Đ/S gán chủ đề 1.659 (K10 150 · K11 388 · K12 1.121). HGT: gán 4.440 · đề xuất 483 · thiếu 467.
*(Cột "câu gốc": khối theo dạng cũ của câu; "có dạng bài" theo `bdm_cau_dang`, gồm 2.374 câu chỉ có đề xuất mức vừa.)*

## 4. Theo khối — luật riêng đã chốt

- **K12** (`spec-ban-do-k12.md` + Thùy 05/11):
  - **Bản chuẩn = cây dựng 03/11 theo ĐỀ THI THẬT** ("nguồn bản đồ phải lấy từ đề thi, không từ sách"): Hàm số `NCD00094` · NH-TP `NCD00095` · Vectơ `NCD00096` · XS có điều kiện `NCD00097` · Số đặc trưng ghép nhóm `NCD00098` + Oxyz `NCD00099` (vùng `hgt`). Bản v3.2 (99/50 dạng, 22/10) **bị thay, không đẩy**; chỉ bổ sung dạng cũ khi Thùy nêu cụ thể. Luật 12/10 "chỉ NH-TP là chuẩn" **hết hiệu lực**.
  - Nguyên tắc cắt (28/09, vẫn dùng): **khung theo SGK nhưng không sao chép** — SGK cắt theo bài học (để dạy), bản đồ cắt theo **kiến thức đo được** (HS × KP); hai cách cho cùng kết quả thì theo SGK. Không chủ đề-thùng "Ôn tập / Đề thi" cho K12 (câu đề thi vào đúng chuyên đề). "Thực tế" là vỏ bối cảnh, nhưng **CEO giữ chuyên đề thực tiễn** (28/09 vòng 2: L1 không gật) — bản 03/11 có "Bài toán thực tế" ở Hàm số, "Ứng dụng thực tế" ở Vectơ, "Bài toán thực tế ứng dụng toạ độ" ở Oxyz (0 nhóm).
  - Mỗi dạng mới phải có **mô tả nhận biết** ngay lúc tạo (84/84 lỗi gán dạng 28/09 vẫn đúng chuyên đề ⇒ thiếu mô tả là đòn bẩy số 1).
- **K6 — chủ đề Số nguyên** (`NCD00189`, Thùy 21/10, ngoại lệ do Thùy yêu cầu Claude dựng): 5 chuyên đề · 22 nhóm · 50 dạng; nguồn SGK KNTT 6 Ch III + sách Củng cố + 150 câu thật. Tên có ℤ đổi thành chữ; **giá trị tuyệt đối không có dạng riêng** (SGK không dạy); nhóm 0 câu vẫn giữ (có trong sách). Chi tiết dựng + việc còn hở: `spec-ban-do-4-tang.md` §14.3.
- **K7 — chủ đề Tỉ lệ thức** (`NCD00273`, Thùy TỰ dựng 30/11; bản đề xuất của Claude "không đạt" nên bỏ): 3 chuyên đề `NCH00718/720/721` · 10 nhóm `NNB02343–02352` · 27 dạng `NDB03723–03749`. Luật gán đã chốt: dạng "tích" = `2x=3y=5z`, "thương" = `x/2=y/3` (03727–03729) · **bài lời văn chia theo tỉ lệ = tỉ lệ thuận ⇒ NDB03741** (bài thuần dãy tỉ số cho tổng/hiệu ở 03726) · câu đề in nghi sai / phân vân KHÔNG đưa vào kho. Lý thuyết + ví dụ điền từ BTTL, SGK KNTT 7 Ch VI, giáo trình 7T (nguồn thật, ô không có nguồn để trống). Trạng thái + việc chờ: `kho-rules/dai/lo/toanmath/TIEP-TUC-K7-TI-LE-THUC.md`.
- **K7 — học kì II phần còn lại** (Thùy duyệt bản đề xuất bản 2 rồi "Ghi DB đi", 30/11; Claude dựng bằng `scripts/kho/bdm-k7-hk2-dung.mjs`): chủ đề **`NCD00286` Biểu thức đại số và đa thức một biến** (3 chuyên đề `NCH00738–740` · 12 nhóm `NNB02399–02410` · 46 dạng `NDB03977–04022`; chuyên đề thứ ba = bài nâng cao, tách riêng như Tỉ lệ thức) · chủ đề **`NCD00287` Biến cố và xác suất** (1 chuyên đề `NCH00741` · 4 nhóm `NNB02411–02414` · 17 dạng `NDB04023–04039`). Nguồn = câu trong đề thi / đề cương giữa kì II + cuối kì II thật (400 câu đa thức · 134 câu xác suất); **tầng dạng tách theo kỹ năng, không gộp** (bản 1 ngày 27/11 gộp 28 dạng ⇒ "không đạt"); mỗi dạng có mô tả nhận biết, lý thuyết + ví dụ CHƯA điền. Thùy gộp 4 chỗ khi duyệt (ghi ở đầu `kho-rules/dai/ban-do-moi-k7-hk2-de-xuat.md`); mã từng nút: `kho-rules/dai/lo/toanmath/batch/k7-hk2-ban-do-ids.json`. **Chưa dựng, chờ Thùy:** thống kê Ch V (vẫn MỘT dạng `NDB01349`; đề xuất 6 dạng, chủ đề riêng hay thêm vào nhóm `NNB01648`) · 2 dạng Tỉ lệ thức ("đổi tỉ số hữu tỉ về tỉ số số nguyên", "tính giá trị biểu thức từ dãy tỉ số") · Hình Ch IX–X (8 bài Hình–Học theo kiến thức hay một bài chờ như K9; 486 câu đã soạn). Trạng thái + việc kế: `kho-rules/dai/lo/toanmath/TIEP-TUC-K7-TI-LE-THUC.md`.
- **K8 — dạng còn thiếu** (20/10): 259 câu thiếu dạng, máy đề xuất 17 dạng D1–D17 (`kho-rules/dai/ban-do-moi-k8-de-xuat-dang-thieu.md`) — **chờ Thùy** (§12 L9).
- **8T:** Đại 5 chủ đề · 17 chuyên đề · 48 nhóm, tầng dạng hiện = nhóm (1 dạng/nhóm, 07/11) trừ AM–GM (11 dạng nội dung soạn sẵn, chưa ghi); đề xuất 170 dạng thật chưa dựng. Hình–Học 8T: §9.
- **4T · 5T:** giải và gán dạng là 2 việc độc lập — lượt giải ghi câu vào dạng chờ `…000000`, lượt gán chạy sau khi bản đồ khối xong (CEO 08/10).

## 5. Bản đồ cũ (`dai_ban_do`, `hgt_ban_do`) — còn sống, không phát triển thêm

- Bảng cũ: tầng "dạng" cũ (`ma_dang` `T1…`, 823 dòng sống, 13 dạng chờ `…000000`) — câu vẫn mang `dang_chinh` trỏ vào đây; `dai_dang_ly_thuyet` 397 · `dai_chuyen_de_ly_thuyet` 108 · `dai_chuyen_de_thu_tu` 19 (K12 cũ). Màn cũ `Kho › Bản đồ` (`BanDo.tsx`) vẫn mở.
- **Đối ứng cũ → mới** (giữ công khi sắp lại): `dai_bdm_doi_ung` 585 (dạng cũ → dạng bài ① / nhóm ② / ô ③; chỉ ① đúng 1 chỗ thì câu tự rơi) · `dai_bdm_doi_ung_cum` 229. Nâng dạng bài ⇒ ①→② tự đổi; hạ nhóm ⇒ ②→①.
- Vỏ bản đồ cũ đã chép sang bản mới 08/10 (`scripts/bdm-chep-vo.mjs`), rồi CEO **dựng lại từ đầu** ("sửa trên vỏ cũ còn mất công hơn"): màn soạn tắt phần tham chiếu cũ (`HIEN_KHOP_CU = false`).
- Mastery đọc bản đồ mới qua công tắc `mastery_ban_do_moi` (BẬT từ 24/10) — `spec-mastery.md` §3, §11. Khối có bản đồ mới bỏ 💡 Đề xuất + 🎯 Gán mẫu của bản đồ cũ (Thùy 26/10).
- **Bảng `dai_de_xuat*` (đề xuất dạng/cụm trên bản đồ cũ, 28/09) và `fn_kho_pham_vi` (phạm vi C8 theo `dai_chuyen_de_thu_tu`) vẫn trỏ bản đồ cũ** — §12 L2, L10.

## 6. Môn khác cùng khuôn dạng–câu

KHTN · Vật lý · Hoá học dùng cùng khuôn 4 tầng nhưng bảng / spec riêng (#14–#16). Luật §2–§3 viết sao cho chạy y hệt ở đó (symmetry test CLAUDE §1.6); hàm mới của khuôn dạng–câu nhận `kho` / `mon`, không chép theo nhánh.

## 7. Hình — vùng chung

> **Đã chuyển 18/12 sang `spec-hinh.md` Phần B §B7** (nguyên văn). Luật Hình mới chỉ ghi ở file đó.

## 8. Lý thuyết · ví dụ trên bản đồ (từ `spec-format-noidung.md`)

### 8.1 Nằm ở đâu

| Nút | Lý thuyết | Ví dụ | Mô tả nhận biết |
|---|---|---|---|
| Nhóm bài | `dai_bdm_nhom.ly_thuyet` (+ file) — kiến thức chung | — (nhóm không có ô ví dụ) | `dai_bdm_nhom.mo_ta` |
| Dạng bài | `dai_bdm_dang_bai.ly_thuyet` — phần riêng của dạng | `dai_bdm_dang_bai.vi_du` (+ file) | `dai_bdm_dang_bai.mo_ta` |
| Bài học Hình | `hinh_hoc_bai_ly_thuyet.noi_dung` | `hinh_hoc_bai.vi_du` | `hinh_hoc_bai.mo_ta` |
| Mô hình Hình–Luyện | `hinh_mo_hinh_ly_thuyet` (2 dòng) | — | `gia_thiet` |
| Bản đồ cũ | `dai_dang_ly_thuyet` · `dai_chuyen_de_ly_thuyet` · `hgt_/khtn_dang_ly_thuyet` | | `dai_ban_do.mo_ta_ngan` |

- **Bài Hình–Học đủ 5 phần** (Thùy 05/11): lý thuyết · ví dụ (`##VD`) · mô tả · kho trên lớp (`hinh_hoc_cau_lop`) · kho luyện.
- **Lý thuyết nhóm và dạng KHÔNG chứa ví dụ** (Thùy 19/10): ví dụ chỉ ở ô `vi_du` của dạng bài; ví dụ cũ nằm trong lý thuyết nhóm ⇒ chuyển sang dạng bài khớp nhất (trùng thì bỏ). *(Khác luật K6 — §12 L5.)*

### 8.2 Cú pháp thẻ (admonition đầu dòng — một parser cho mọi môn)

Người soạn gõ text liền mạch trong textarea; thêm một dòng thẻ **ngay trước** đoạn cần đóng khung. Khối = mọi dòng sau thẻ **tới dòng trống kế tiếp**.

| Thẻ | Loại | Luật riêng |
|---|---|---|
| `##ĐN` | Định nghĩa (vàng `#c89b52`) | |
| `##ĐL` | Định lý (tím `#7c5cbf`) — kể cả Bézout, chia có dư | |
| `##TC` | Tính chất / công thức / quy tắc / "Kiến thức cần nhớ" (xanh `#2D9CDB`; không tách 2 loại) | |
| `##CY` | Chú ý (cam) — bẫy thật | |
| `##PP` | Phương pháp (xám) | **mỗi dòng không trống = 1 bước**, tự đánh số + timeline; **không** gõ "Bước N" / ①②③ (parser tự bỏ "Bước N:" / "- " đầu dòng) |
| `##VD` | Ví dụ (hồng `#b23a72`) | tag **luôn "Ví dụ N"** tự đếm (đè mọi tiêu đề khác); **chỉ đề bài trong khung**, dòng "Bài giải/Lời giải/Giải" + `.`/`:` tách ra NGOÀI khung (`splitViDu`); **toàn bộ đề (cả a, b, c) liền nhau không dòng trống**; dòng trống chỉ được trước ý b/c/d của LỜI GIẢI |
| `##NX` | Nhận xét (xanh ngọc) | |
| `##BT` | Bài tập tự giải (xanh BK `#4c6fff`) | không lời giải, không khung màu; nhiều `##BT` liền nhau gộp dưới **một** tiêu đề "BÀI TẬP TỰ LUYỆN", tag "Câu N" đếm riêng. *Không phải* chỗ chính của "Bài tập tự luyện" (đó là câu thật — spec kho) |

- Thẻ có thể kèm tiêu đề cùng dòng (`##VD Ví dụ 1`); thẻ trần ⇒ parser **tự bóc nhãn có sẵn** ("Ví dụ 1.", "Định lý 2:") lên tag và xoá khỏi thân (`LEADING_LABEL_RE`).
- Đoạn không thẻ ⇒ render phẳng như cũ. Ảnh để đoạn riêng ngoài khung (trừ khi xen giữa các ý). Khối mơ hồ (a/b/c, "Loại 1") để nguyên.
- Nhãn lời giải: mọi "Giải" / "Lời giải" / "Bài giải" (kể cả `**Giải:**`) **hiện** là "Bài giải:" căn giữa + gạch chân + đậm (`tachNhanGiai`); dữ liệu đã chuẩn hoá mig `202609261247`.
- **Không có thẻ hình** — hình vẽ / ô vẽ / bảng điền là "chức năng bật" ở cấp câu (builder), không đi qua cơ chế thẻ.
- **Bắt buộc khi GHI:** mọi đoạn lý thuyết mở bằng thẻ (`##ĐN/ĐL/TC/CY/PP`), mỗi `##VD` có "Bài giải"; **script ghi phải tự chặn đoạn thiếu thẻ** (mẫu `kho-rules/hinh/lo/k7-tgbn/lt-gan-the.mjs`) — áp mọi bảng lý thuyết, kể cả Hình–Học (Thùy nhắc 19/10 + 05/11). Nội dung soạn theo từng khối (độ dài, số ví dụ, kiểm số bằng máy, phạm vi lớp, dấu nhân): `spec-giai-bai.md`.
- AI bóc OCR (`buildLyThuyetPrompt` / `buildTheoryIngestPrompt`) được tự gắn thẻ khi **rõ ràng**, mơ hồ thì để nguyên; kết quả vào textarea, người thấy khung trong preview và sửa trước khi Lưu (AI gợi ý → người xác nhận).

### 8.3 Module ĐỘ KHÓ DUY NHẤT (Thùy 24/11)

- **Mọi nơi đặt độ khó trên bản đồ dùng MỘT component `src/screens/kho/DoKhoChon.tsx`** — Đại (dạng bài, `MucHe` ở `BanDoMoi.tsx`) và Hình–Học (bài học, `BaiCard`). Hình–Luyện (nhãn nốt, `NhanBaiO` trong `CayNhanh.tsx`) cùng thao tác "chọn 1–5, bấm lại mức đang chọn = gỡ" nhưng còn dựng riêng trong popup bài — **nợ gộp** vào module này khi sửa lần tới.
- **Thao tác chuẩn:** bấm chip ⇒ **popup** hàng nút `1 2 3 4 5` (+ ✕ bỏ mức); chọn xong tự đóng và ghi đúng 1 dòng. **Cấm** kiểu "bấm xoay vòng" hay nhập tay — mỗi nơi một kiểu là bất tiện (Thùy 24/11).
- **Popup vẽ qua portal + `position: fixed`** theo toạ độ nút (lật lên khi sát đáy, tự đóng khi cuộn / đổi cỡ) — **cấm popup `absolute` bên trong card có `overflow-hidden`** (nhóm bài bị cắt, lỗi 24/11).
- **Phần riêng được phép, chỉ qua props:** Đại truyền thêm `he` / `onHe` ⇒ hiện dòng "Hệ từ C/B/A/S"; Hình không truyền ⇒ chỉ độ khó. Giao diện chip đổi qua `nutCls` / `nutNoiDung` (Đại: `⚡ mức · hệ`; Hình: ô màu theo mức, `MUCDO_TONE`). Thang Học và Luyện vẫn độc lập (§7, §10.5) — chỉ chung **cách đặt**, không chung số.
- Môn / khuôn khác (KHTN, Lý, Hoá…) cần độ khó ⇒ dùng lại component này, không tạo bản thứ ba.

### 8.3 Render — một parser, nhiều nơi gọi

- Parser `src/lib/lythuyetBlocks.ts` (`parseLyThuyetBlocks`, `splitPhuongPhapBuoc`, `splitViDu`, `laDauNhomBaiTap`) — không biết môn (§1.6). Nơi gọi: preview `LyThuyetBlocksPreview` (`src/screens/kho/ui.tsx`, trong `LyThuyetModal`) · PDF `LyThuyetBody` (`tailieu/PrintView.tsx`) · `HinhPrintView.tsx` · `loiGiaiBuoc.ts` · `ta/SauGioCa.tsx`.
- **In:** đoạn phẳng được vỡ dòng để né mồ côi; **khối có khung `break-inside: avoid`** (thà đẩy sang trang sau); `##PP` quá một trang thì vỡ giữa các BƯỚC. **Chống mồ côi đầu khung:** gộp đầu khung + nội dung đầu tiên vào một khối avoid (paged.js chỉ xét `break-after:avoid` của phần tử liền sau).
- Không có lớp bọc "Lý thuyết · Ví dụ" bên ngoài (CEO 26/09) — khối render thẳng trong thân card; nền chỉ nằm trong từng khung.
- **Bài học grep:** sửa cách hiện lý thuyết ⇒ grep MỌI nơi render (`pv-box-lt`, `hp-box-lt`, `MathText` quanh "Lý thuyết") trong toàn repo, không sửa một file rồi coi là xong.
- Đo 17/11: nhóm có lý thuyết 341, trong đó 281 có thẻ · dạng có ví dụ 1.382, 1.380 có `##VD` · lý thuyết dạng 1.345, 1.206 có thẻ · Hình–Học 49 bài có lý thuyết, 47 có thẻ.

## 9. Hình–Học — bài học là nút (khuôn 3 tầng)

> **Đã chuyển 18/12 sang `spec-hinh.md` Phần B §B9** (nguyên văn, gồm cả "LUẬT DỜI BÀI"). Luật Hình mới chỉ ghi ở file đó.

## 10. Hình–Luyện — cây mô hình (khuôn mô hình–bài–ý)

> **Đã chuyển 18/12 sang `spec-hinh.md` Phần B §B10** (nguyên văn; §10.1 … §10.9 ⇒ §B10.1 … §B10.9). Luật Hình mới chỉ ghi ở file đó.

## 11. Bản đồ code

> Các dòng của Hình: `spec-hinh.md` §F2.

| Phần | DB | Màn / client |
|---|---|---|
| Cây Đại / HGT | `dai_bdm_chu_de` · `_chuyen_de` · `_o` · `_nhom` · `_dang_bai` · `_nhom_tien_de` · `_log` · `_cay_nho` · `fn_bdm_cay` · `_bdm_cay_tinh` · `_bdm_so_nhom` · `_bdm_thu_tu` · `fn_bdm_sap_xep` / `_chuyen_*` / `_nang_dang_bai` / `_ha_nhom` / `_gop_chuyen_de` / `_xoa_*` · trigger `trg_bdm_*` | `kho/BanDoMoi.tsx` · `lib/kho/banDoMoi.ts` · `phongtk/PhongTruongKhoiScreen.tsx` |
| Khớp câu | `dai_bdm_gan_cau` · `_de_xuat` · `_cau_thieu_dang` · `_kiem_mau` · `_tu_choi` · `_cau_chua_khop` · `_duyet_pham_vi` · `_kho_ds` · `hgt_bdm_*` · `kho_cau_dang` / `bdm_cau_dang` · `_bdm_cau_giai` · `fn_bdm_khop_*` · `fn_bdm_gan_cau` · `_bdm_tu_duyet_sau_gan` · `fn_de_thi_gan_dang_moi` | `duyetloigiai/KhopBanDoMoiTab.tsx` · `lib/kho/bdmKhop.ts` · `scripts/bdm-b3-*.mjs` |
| Chọn khối / bản đồ | `_kho_ds_nhanh_khoi` · `_bdm_khoi_giu_cu` · `fn_bdm_dang_chon` · công tắc `mastery_ban_do_moi` | `khoiChayBanDoMoi` (`lib/kho/api.ts`) · `DangPickerOne.tsx` · `lib/tailieu.ts` |
| Bản đồ cũ | `dai_ban_do` · `dai_dang_ly_thuyet` · `dai_chuyen_de_*` · `dai_cum_*` · `dai_bdm_doi_ung*` · `dai_de_xuat*` · `fn_dai_chuyen_dang` / `_chuyen_de` · `fn_kho_pham_vi` | `kho/BanDo.tsx` · `DeXuatPanel.tsx` · `CumBaiTab.tsx` · `TienDeBox.tsx` |
| Lý thuyết | các cột / bảng §8.1 | `lib/lythuyetBlocks.ts` · `kho/ui.tsx` · `LyThuyetModal` (`BanDo.tsx`) · `tailieu/PrintView.tsx` · `kho/hinh/HinhPrintView.tsx` |

## 12. Lệch phát hiện (đối chiếu 17/11) + câu hỏi chờ Thùy

> Mỗi dòng: lệch → đề xuất CTO. **Thùy chốt 17/11: "Chốt theo đề xuất"** ⇒ dòng ✅ = đề xuất ở cột phải là QUYẾT ĐỊNH (L12, L13, L15: Thùy trả lời riêng, ghi trong dòng). Dòng không dấu = ghi nhận.

| # | Lệch | Đề xuất CTO |
|---|---|---|
| **L1 ✅** | `fn_dai_chuyen_dang` / `fn_dai_chuyen_chuyen_de` (**sinh mã mới, ghi đè khoá chính**, sửa tay danh sách 7–8 bảng) và `fn_dai_gop_cau_dang` vẫn sống, `authenticated` gọi được, màn cũ `BanDo.tsx` còn modal gọi. CLAUDE §2 ghi "chờ CEO quyết" từ 14/10; spec 4 tầng định "ngừng gọi từ P1". | Mọi khối đã chạy bản đồ mới ⇒ **thu quyền gọi** của 3 hàm (không xoá) + ẩn 2 modal ở `BanDo.tsx`. Xoá hẳn để đợt dọn bản đồ cũ (Luật xoá). |
| **L2 ✅** | Kế hoạch P1/B5/P3/P5/P6 của `spec-ban-do-4-tang` (bảng `dai_chu_de`/`dai_chuyen_de` thật, `fn_ban_do_mo_khoa`, `_ban_do_thu_tu_*`, mở khoá tự học theo thứ tự, bổ trợ "gốc trước ngọn sau") **không build**; thực tế bảng "nháp" `dai_bdm_*` đã thành bản đồ thật + công tắc mastery. | Chốt: `dai_bdm_*` là bản đồ thật, bỏ các pha tạo bảng. Hỏi: **mở khoá tự học theo thứ tự** và **bổ trợ gốc → ngọn** còn là đích không? (đề xuất: giữ ở "để sau", không build bây giờ). |
| **L3 ✅** | Mô tả công tắc `mastery_ban_do_moi` ghi "**Cấp 1 luôn bản đồ cũ**", `spec-mastery` §10.6 ghi "K3·4·5 quy theo bản đồ cũ, tính sau"; nhưng DB: `_bdm_khoi_giu_cu()` = `false` hằng ⇒ `_kho_ds_nhanh_khoi` trả bản đồ mới cho **mọi khối kể cả 3 · 4 · 5 · 4T · 5T**. | Hỏi: cấp 1 chạy bản đồ mới là đúng ý chưa? Nếu đúng ⇒ sửa mô tả công tắc + `spec-mastery` §10.6; nếu không ⇒ bật lại `_bdm_khoi_giu_cu` cho 3/4/5. |
| L4 | Spec 4 tầng mô tả bảng `dai_cum_ly_thuyet` cho ví dụ dạng bài; DB: ví dụ + lý thuyết riêng nằm thẳng ở `dai_bdm_dang_bai.vi_du` / `.ly_thuyet`. Tiền đề nhóm "bỏ 11/10" nhưng còn 10 cạnh + trigger. | Ghi theo DB (đã ghi §3.2, §8.1). |
| **L5 ✅** | Lý thuyết nhóm có ví dụ không: `spec-giai-bai` (K6) "nhóm không có dạng: thêm 2 `##VD` cuối" ↔ Thùy 19/10 "lý thuyết nhóm và dạng KHÔNG chứa ví dụ". Dấu nhân: `spec-ban-do-4-tang` §14.2 "dấu nhân = `.` (cấm `\cdot` `\times`)" ↔ `spec-giai-bai` K7 "`\cdot` hoặc `.` đúng như nguồn". | Đề xuất: lấy luật 19/10 (không ví dụ trong lý thuyết; nhóm nào không có dạng thì tạo 1 dạng bài để chứa ví dụ); dấu nhân theo luật từng khối ở `spec-giai-bai` (xoá câu "cấm `\cdot`" khỏi spec bản đồ). Hai luật này chuyển hẳn sang `spec-giai-bai`. |
| **L6 ✅** | Ghi vào bản đồ — 3 lời Thùy chồng nhau: 20/10 "điền LT/VD/gán dạng chỉ là ĐỀ XUẤT trong HTML, ghi khi nói 'ghi'" · 21/10 "mỗi lần t sửa bản đồ, tự điền + phân lại 1 lượt, không hỏi" · 09/11 "chỉ làm khi ra lệnh, nói rõ scope". | Đề xuất: **phân lại câu** (chỉ dòng `nguon='ai'`, quy trình §3.4) = tự làm sau khi Thùy sửa bản đồ, nhưng **báo scope (khối, số câu) trước một dòng**; **điền lý thuyết / ví dụ / mô tả** = đề xuất HTML, ghi khi Thùy nói "ghi". |
| **L7 ✅** | App HS hiện lý thuyết bằng `MathText` trần (`hocsinh/HocTuDau.tsx` `LyThuyetHTD`), không qua parser ⇒ HS thấy `##TC` trần (281/341 lý thuyết nhóm đã có thẻ). Đã nêu từ 26/09, chưa ai quyết. | Áp khung thẻ cho app HS theo style (`KhungHS`), không bê CSS in ấn. Cần Thùy gật vì là app HS. |
| **L8 ✅** | Dọn cụm 29/10 ⇒ câu bản đồ mới không còn `ma_cum`; `cumKey` mã đề / chống lặp tài liệu lùi về chuỗi gốc–clone ⇒ hai câu GỐC tương đương không còn được biết. `spec-cum-bai` hết hiệu lực với Đại; vẫn áp cho KHTN + Hình–Học. | Đề xuất: **không** dùng dạng bài NDB làm "cụm" (dạng bài rộng hơn isomorph); chấp nhận fallback gốc–clone; nếu cần lại "tương đương" thì làm ở mức câu (bảng cặp tương đương), việc riêng. Hỏi: đồng ý? |
| **L9 ✅** | Việc treo đã có đề xuất, chưa Thùy chốt: K8 17 dạng thiếu (D1–D17) + 4 câu (a)–(d) (`spec-ban-do-4-tang` §15.3) · K6 Số nguyên các ví dụ "chưa chắc" (§14.3) · 8T AM–GM 11 dạng nội dung soạn sẵn + 170 dạng đề xuất · Hình–Học 8T 20 bài 0 lý thuyết / ví dụ. | Giữ nguyên trong danh sách chờ; spec này chỉ trỏ. |
| **L10 ✅** | `fn_kho_pham_vi` (luật phạm vi C8 "chỉ dùng kiến thức chủ đề đó và phía trước") còn đọc `dai_chuyen_de_thu_tu` của **bản đồ cũ** (19 dòng K12 cũ); bản đồ mới chưa có hàm phạm vi. | Viết lại theo thứ tự chủ đề → ô của bản đồ mới (cùng khối + mọi khối dưới) khi có lệnh; hỏi: còn dùng luật C8 ở dây chuyền giải không (`spec-giai-bai`)? |
| L11 | `spec-hinh-cay-nhanh` §10 "nới CHECK `hinh` → `hinh_hoc` · `hinh_luyen`" đã làm rồi **gộp lại** 27/10 (một chủ đề Hình chứa cả Học + Luyện, khoá vùng). §4.2 thuật toán "nhánh rẽ từ bài mẹ / làn bài" và §1.1 `neo_baitoan_id` bị 22/10 thay. | Ghi theo DB + luật 22/10 (§1, §10.2, §10.5). |
| **L12 ✅** | K11 Hình: chủ đề `NCD00208` (vùng `hinh`) có 1 ô + 1 nhóm kiểu Đại (`NNB02044`, 2 dạng bài) — khuôn 4 tầng nằm trong vùng Hình, cạnh 7 bài học. K7 `NCD00255` "Thẳng hàng" rỗng. | ✅ **Thùy chốt 17/11: "K11 là Hình"** ⇒ nhóm `NNB02044` thuộc Hình — chuyển thành bài học Hình–Học (việc DB, làm khi có lệnh). |
| **L13 ✅** | 41 mô hình + 367 bài cũ (`phan NULL`) ẩn từ 14/10 "xoá hay không quyết sau"; nhóm mô hình bước 2 chờ gật (16 nhóm vẫn gắn 27/27 gốc). | **Thùy 17/11:** (a) *"bài thuần t tự dựng lại thì bỏ, câu nào đẩy được vào kho mới thì ok"* — đo 17/11: 367 bài cũ (K7 151 · K8 107 · K9 109), 138 bài có 571 lượt HS làm, chỉ 7 bài trùng chữ với cây mới ⇒ đang làm rõ cách phân; (b) **bỏ hẳn tầng nhóm mô hình, xoá hẳn** — Thùy gật danh sách xoá 17/11; bước 2a đã áp, 2b chờ deploy (§10.7). (a) Thùy chọn **cách A**: bài đã dựng lại ⇒ xoá bản cũ + chuyển lượt HS sang bài mới; bài chưa có ⇒ đẩy vào cây mới — bảng đối chiếu đang lập, Thùy duyệt trước khi ghi. |
| L14 | Tính năng Hình–Luyện đã build nhưng chưa có dữ liệu: trọng điểm 0 · nhãn bài 0 · danh mục dạng / bổ đề Hình 0 · ý gán nốt 1/1.878. `spec-hinh-cay-nhanh` §13.7 ghi ca mẫu MH.126 "chờ duyệt" — DB đã có 4 nhóm bài + 10 thành viên. | Ghi nhận; danh mục dạng / bổ đề Hình là việc của trưởng khối Hình. |
| **L15 ✅** | Hình–Học bài nhiều ý (`hinh_hoc_bai_y`, mig `202611091550`) được áp khi phương án **chưa chốt** (HANDOFF ⛔ 09/11), máy cắt cả K7 · K8 · K8T · K9 (đo 17/11: 937 bài-ý); Thùy đã chỉnh hiển thị 16/11. | ✅ **Thùy chốt 17/11: luật chính thức** (§9). |
| L16 | `spec-kho-hinh-v3` §6 "bảng dữ liệu DISABLE RLS" trái `spec-kien-truc` (mọi bảng bật RLS + policy); v3 "bài không nối bài" nghe trái 22/10 "bài nối bài" — thực ra v3 cấm quan hệ cha–con giữa bài, 22/10 là nối theo tiền đề (đã có từ v3 qua cách giải). | Theo `spec-kien-truc`; ghi rõ ở §10.2. Phần M0–M9 / cổng 1–2 / NGUONG_DO_KHO của v3 là màn cũ, không phát triển thêm (lối vào đích = Bản đồ mới). |
| L17 | Chuyên đề **dùng chung** là đích Q5 nhưng thực tế 2/189; câu chuyên đề K12 "Bài toán thực tế ứng dụng toạ độ" 0 nhóm. | Ghi nhận; không phải lỗi. |

**Đưa sang spec khác khi gộp:** buổi bù không có phần Hình (`ensureBuoiBuETProblems` chỉ chép câu Đại — `spec-ban-do-4-tang` §12) ⇒ `spec-builder` / vận hành · gắn lại câu cho 1.392 ô ET buổi bù trước 29/09 + 57 ô mất thật ("lỗi B") ⇒ `spec-mastery` (việc dữ liệu đo) · bản đồ phiêu lưu app HS (lục địa = chủ đề, khu vực = ô, màn = nhóm, quái = dạng) ⇒ `spec-app-hs` · đường trung bình chỉ đề Ngôi Sao Hoàng Mai ⇒ `spec-giai-bai`.

## 12b. Việc phát sinh — CHỈ làm khi Thùy ra lệnh riêng (một bước một lần)

> Việc #5 – #11 (Hình) đã chuyển sang `spec-hinh.md` §B12b, giữ nguyên số.

| # | Việc | Từ |
|---|---|---|
| 1 | Thu quyền `authenticated` của `fn_dai_chuyen_dang` · `fn_dai_chuyen_chuyen_de` · `fn_dai_gop_cau_dang` + ẩn 2 modal ở `BanDo.tsx` (không xoá hàm) | L1 |
| 2 | Sửa mô tả công tắc `mastery_ban_do_moi` ("Cấp 1 luôn bản đồ cũ" → mọi khối bản đồ mới) | L3 |
| 3 | Khung thẻ lý thuyết cho app HS theo style (`KhungHS`) — thay `MathText` trần ở `LyThuyetHTD` | L7 |
| 4 | Viết lại `fn_kho_pham_vi` (luật C8) theo thứ tự chủ đề → ô của bản đồ mới | L10 |

## 13. Khi Thùy duyệt

- ✅ 17/11: 6 nguồn → `_luu-tru/` (`git mv`; `spec-cum-bai.md` giữ ở gốc cho KHTN + Hình–Học), bảng B `SPEC-INDEX.md`, CLAUDE.md §7 trỏ sang spec này. L3 đã sửa `spec-mastery.md` §10 dòng 6; L5 đã sửa `spec-giai-bai.md` (lý thuyết nhóm không chứa ví dụ).
- Câu trả lời L1–L15 ghi vào bảng §12 (cột "Thùy chốt"), như `spec-mastery.md` §10.
