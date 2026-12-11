# Biên bản kiểm — A9-HK1 khúc h3 (Bài 26, 27, 28) · trạm kiểm Opus · 11/12

- Số câu: 3 (Hình tự luận nhiều ý, `dap_an=—` cả 3). Mã luật `975b088c1fd8` khớp brief.
- Giải mù trước (`A9-HK1.h3.mu.md`), bản gốc đã sao (`A9-HK1.h3.soan.goc.md`).
- Lệch đáp án / kết luận so với mù: 0 câu sai kết luận. Bài 26d tệp giải kết luận "đường tròn $(B;BA)$" — đúng phần thuận nhưng THIẾU giới hạn (mù: cung $AF$, bỏ hai đầu mút) ⇒ đã viết lại.
- Kiểm bằng toạ độ (script `LV\tam-h3-kiem\kiem.mjs`, 200 cấu hình ngẫu nhiên mỗi bài): 4000 phép kiểm, 0 FAIL — 26a–d (kể cả $D$ thuộc cung $AF$), 27a–d (kể cả $QA\cdot QP=QB\cdot QC=R^2-OQ^2$, $PQ<PD$), 28a–d (kể cả vị trí $M$ giữa $B$, $C$; $K$ ngoài đoạn $AB$; thoi ⇔ $MA=R$).

## Sửa
- Bài 26 — ý d: viết lại thành 2 Bước (thuộc đường tròn $(B;BA)$ → giới hạn: cùng phía nửa đường tròn, $0^\circ<\widehat{ABD}<90^\circ$, $C\to B$ thì $D\to A$, $C\to A$ thì $D\to F$); kết luận cung $AF$ không kể $A$, $F$. Không làm phần đảo (ghi ở Ghi chú). Ghi chú: thêm quy ước $Ax$ cùng phía nửa đường tròn. Hình: thêm điểm $F$, đoạn $BF$, cung $AF$ (đỏ nét đứt) vì lời giải dùng $F$.
- Bài 27 — PHẠM VI: tệp giải dùng góc nội tiếp (ý a, c, d) và tổng hai góc đối của tứ giác nội tiếp (ý c) kèm Ghi chú "không có cách trong HK1" — SAI, có cách: ý a viết lại 4 Bước (trung điểm $H$ của $BC$, $K$ của $AP$ qua tam giác cân tại tâm ⇒ $QB\cdot QC=R^2-OQ^2=QA\cdot QP$ bằng Pythagore ⇒ $\triangle AQC\backsim\triangle BQP$ (c.g.c) ⇒ $\widehat{APB}=\widehat{QCA}=60^\circ$); ý c thay hai dòng góc nội tiếp / tứ giác nội tiếp bằng $\triangle AQB\backsim\triangle CQP$ (c.g.c) ⇒ $\widehat{QPC}=60^\circ$, $\widehat{BCP}=\widehat{BAD}$, $\widehat{BPC}=120^\circ$; ý d lấy $\widehat{APC}=60^\circ$ (câu c) và $\widehat{PBQ}=\widehat{PAC}$ từ $\triangle AQC\backsim\triangle BQP$ (câu a). Ghi chú viết lại (không còn dùng kiến thức HK2). Đề không buộc "tứ giác nội tiếp" ở ý nào ⇒ không còn ghi chú ngoài phạm vi.
- Bài 28 — ý c Bước 3: bỏ "thứ tự tia $MO$, $MK$, $MC$ theo hình", chứng minh tia $MO$ nằm giữa $MB$, $MK$ ($O$, $K$ cùng phía $BC$; $\widehat{BMO}=\widehat{KBC}<\widehat{BMK}=90^\circ+\widehat{KBC}$). Ý d Bước 4: đổi tiêu đề thành mệnh đề đích, viết đủ hai chiều, $MB=R\sqrt3$ có căn cứ; "Vậy" giữa bước đổi "Do đó". Ghi chú vị trí rút gọn còn điều lời giải thật sự dùng ($M$ giữa $B$, $C$; $K$ ngoài đoạn $AB$ về phía $A$) + kết quả ý d. Ý d "khi và chỉ khi" đủ hai chiều (Bước 1–4 đều hai chiều) — giữ.
- Thứ tự đỉnh tam giác bằng nhau / đồng dạng: đã soát cả 3 bài, đúng ($\triangle BPC=\triangle BDA$ g.c.g, $\triangle PBQ\backsim\triangle PAC$, $\triangle BHM=\triangle BHN$, các cặp mới thêm).
- Chia Bước: 26b, 26d, 27a, 27c, 27d, 28c, 28d có Bước; 26a, 26c, 27b, 28a, 28b viết thẳng — đúng §A6c.
- Hình: mở cả 3 PNG; đủ điểm, đúng dữ kiện, không đánh dấu sẵn điều phải chứng minh. Xuất lại `xuat-hinh.mjs A9 A9-HK1 h3` ⇒ 3 ✔.

## Phạm vi (từng câu)
- Bài 26: đạt (trung tuyến ứng với cạnh huyền hai chiều, ba đường cao đồng quy, góc đồng vị).
- Bài 27: đạt sau sửa (trước sửa: vi phạm góc nội tiếp + tứ giác nội tiếp).
- Bài 28: đạt (trung tuyến ứng với cạnh huyền, đối xứng trục, tiếp tuyến, tam giác cân).

## Câu còn Chưa chắc
Không.

Cổng `dung-de-tu-soan.mjs --buoc-3 --chi-kiem` ✔ · `khuc.mjs kiem A9 A9-HK1 h3` ✔.

KẾT LUẬN: ĐẠT
