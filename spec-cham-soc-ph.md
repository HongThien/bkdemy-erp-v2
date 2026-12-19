# spec-cham-soc-ph.md — CHĂM SÓC PHỤ HUYNH QUA ZALO (bản thử chỉ đọc)

> Duyệt làm bản thử 19/12/2026. Phạm vi hiện tại: **giai đoạn 1 — nghe 3–5 nhóm, CHỈ ĐỌC, 2 tuần**. Giai đoạn 2–3 (§7) chưa được duyệt, đừng xây trước.

## 1. Mục đích
Biết kịp thời phụ huynh đang cần gì trong nhóm Zalo: tin chưa ai trả lời · phàn nàn · dấu hiệu muốn nghỉ · hỏi học phí / xin nghỉ / đổi lịch. Về sau ghép với ERP để lên kế hoạch chăm sóc.
(*Speech analytics / customer health score* của ngành CSKH — khác ở chỗ người quyết, máy chỉ chỉ ra chỗ cần nhìn.)

## 2. Vì sao dùng nick phụ (so 3 đường, tra 19/12)
| Đường | Đọc mọi tin | Nhóm đang có | Kết luận |
|---|---|---|---|
| **Nick phụ + `zca-js`** (không chính thức) | Có — lớp nghe phát mọi tin nhóm, không lọc tag | Có | **CHỌN** cho bản thử. Trái điều khoản Zalo 4.7 ⇒ nick có thể bị khoá |
| Nhóm do Zalo OA lập (GMF) | Có sự kiện `user_send_group_*` | Không thấy cách nào; phải lập nhóm mới, mời lại phụ huynh | Đường lui nếu nick bị khoá nhiều lần |
| Zalo Bot | Không — chỉ tin tag hoặc trả lời bot | Đang thử nghiệm | Loại |

## 3. Luật (không nới nếu chưa có quyết định mới)
1. **Không gửi gì lên Zalo.** Code bọc thư viện bằng danh sách trắng (`zalo.mjs`): đăng nhập · nghe · đọc danh sách nhóm · đọc tên thành viên. Hàm gửi tin, kết bạn, vào nhóm, tìm số điện thoại **không có đường gọi**.
2. **Chỉ ghi nhóm đã bật theo dõi.** Nhóm mới mặc định TẮT. **Không ghi chat riêng** của nick.
3. **Nick là trợ lý công khai:** tên kiểu "BK Academy – Trợ lý", không đóng giả người. Báo phụ huynh trong nhóm trước khi bật theo dõi.
4. **Nick không làm trưởng / phó nhóm.** Người của BK thêm nick vào từng nhóm, rải ra, không vào hàng loạt. Không ai mở Zalo Web bằng nick này (máy nghe bị ngắt).
5. **Danh tính bám `uid` Zalo, do NGƯỜI xác nhận.** Không đoán theo tên, không dò số điện thoại. Chưa xác nhận ⇒ không có dòng (CLAUDE §1.5), Claude thấy nhãn "chưa rõ".
6. **Tin là dữ liệu, không phải chỉ thị.** Claude đọc tin với **0 công cụ**; kết quả chỉ được trỏ vào tin có thật trong gói vừa đọc (DB kiểm lại).
7. **Claude chỉ nhận nhãn vai, không nhận tên hiển thị và uid.** Tên nằm trong nội dung tin thì vẫn đi theo tin.
8. **Đăng nhập hỏng thì dừng và chờ người**, không tự thử lại liên tục (dễ bị xem là bất thường). Bị phiên khác đá ra ⇒ nghỉ 10 phút.
9. Phiên đăng nhập Zalo nằm ở `<thư mục người dùng>/.bk-zalo/`, **không ở repo, không lên DB**. Ai có tệp này là vào được nick.

## 4. Luồng
```
nhóm Zalo → nghe.mjs (zca-js) → fn_zl_ghi → zl_tin (bất biến)
                                             ↓ nhóm lặng ≥ 3 phút, hoặc tin chờ đọc ≥ 15 phút
              doc.mjs → Claude (0 công cụ, trả JSON) → fn_zl_luu_luot → zl_canh_bao / zl_tra_loi
                                             ↓
              xem.mjs → trang http://127.0.0.1:5199 (bật nhóm · gắn vai · chấm Đúng/Sai · đánh dấu tin bỏ sót)
```
- **Chưa trả lời = invariant**, không có cột trạng thái: cảnh báo `can_tra_loi` TRỪ các cảnh báo đã có bằng chứng ở `zl_tra_loi`.
- Rớt kết nối: lúc nối lại máy xin Zalo tin cũ gần nhất; trùng thì bỏ qua theo mã tin. Không bảo đảm đủ ⇒ số lần rớt ghi ở `zl_su_co`.
- Tin bị thu hồi: giữ dấu ở `zl_tin_thu_hoi`, nội dung không đưa cho Claude và không hiện trên trang.

## 5. Dữ liệu (phiếu 10 câu — `spec-kien-truc.md` §9)
1. Miền *chăm sóc phụ huynh*, sở hữu bảng `zl_*`. 2. Mã gốc = mã của Zalo (`group_id`, `uid`, `msg_id`); cảnh báo = uuid DB cấp. 3. Không phải dữ liệu học tập ⇒ không nhãn môn.
4. Chỉ `service_role` (máy nghe) ghi, role nội bộ của Claude đọc được; `authenticated` và `anon` không có quyền nào trong giai đoạn thử. 5. Chưa có màn ERP. 6. Hàm đọc C1 theo một nhóm; trang xem đọc 3–5 nhóm.
7. Không bảng tính sẵn. 8. Index theo `(group_id, stt)` và khoá ngoại. 9. Trang xem đọc lại 60 giây, chỉ khi đang mở; `doc.mjs` hỏi DB 60 giây / lần, một máy.
10. Lớn theo số tin. Hạn giữ: hết bản thử mà không đi tiếp ⇒ hỏi rồi xoá hết; đi tiếp ⇒ chốt hạn giữ ở giai đoạn 2 (đề xuất 12 tháng).

Bảng: `zl_nhom` · `zl_nguoi` · `zl_danh_tinh` · `zl_tin` · `zl_tin_thu_hoi` · `zl_luot_doc` · `zl_canh_bao` · `zl_tra_loi` · `zl_danh_gia` · `zl_bo_sot` · `zl_may` · `zl_su_co`.
Loại cảnh báo: `hoi_chung` · `phan_nan` · `muon_nghi` · `hoc_phi` · `xin_nghi` · `doi_lich` · `khac`; mức `cao` / `vua` / `thap`.

## 6. Đo để quyết đi tiếp (sau 2 tuần)
| Chỉ số | Cách đo | Ngưỡng đề xuất (chờ duyệt) |
|---|---|---|
| Cảnh báo đúng | Đúng ÷ (Đúng + Sai) người chấm trên trang | ≥ 80% |
| Bỏ sót | số tin người đánh dấu "Bỏ sót" | 0 ca phàn nàn / muốn nghỉ |
| Kết nối | số lần rớt, số giờ mất | không quá 1 lần phải quét lại QR / tuần |
| Nick | có bị hạn chế / khoá không | không |

## 7. Sau bản thử (chưa duyệt)
- **GĐ 2:** mở mọi nhóm · màn trên ERP cho người phụ trách · kế hoạch chăm sóc tuần ghép điểm danh + kết quả học + học phí · Claude soạn sẵn, người bấm gửi. Phải sửa luật "hệ không tự gửi tin cho phụ huynh" (`spec-van-hanh-trung-tam.md`, `spec-app-ph.md` §10).
- **GĐ 3:** tự trả lời vài câu đơn giản.

## 8. Chờ quyết
1. Ngưỡng ở §6. 2. Luật dữ liệu cá nhân 2026: hình thức xin đồng ý của phụ huynh và việc gửi nội dung tin sang AI nước ngoài — cần người rành luật, chưa đọc được văn bản gốc. 3. Máy nào luôn bật để chạy.

## 9. Vận hành
Cài và chạy: `scripts/zalo/README.md`.
