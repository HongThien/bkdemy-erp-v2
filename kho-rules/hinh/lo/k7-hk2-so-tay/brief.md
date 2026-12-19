# Brief trạm soạn: Sổ tay Hình 7 học kì 2

Soạn lời giải + hình cho các nhóm được giao. Thư mục: `C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2/kho-rules/hinh/lo/k7-hk2-so-tay/`.
Mỗi nhóm HAI tệp mới: `<nhóm>.md` và `hinh-<nhóm>.mjs` (vd `a4.md`, `hinh-a4.mjs`). Chỉ ghi tệp của nhóm mình. KHÔNG git, KHÔNG DB, KHÔNG sửa tệp khác (kể cả may.mjs, kiem-loi.mjs, xem.mjs; thấy lỗi máy thì báo).
Ghi tệp bằng công cụ Write. Máy không có python.

## Đọc trước
1. Mẫu đã đạt, làm ĐÚNG như vậy: `b1.md` + `hinh-b1.mjs`, `b2.md` + `hinh-b2.mjs`, `nen.md` (kiến thức và ba kết quả được trích).
2. `may.mjs` (các phép dựng, hàm `hinh`).
3. Đề và chuỗi câu đã duyệt: `../k7-hk2-mo-hinh/de-xuat.data.mjs` — mỗi nhóm `[mã, tên, đề, [[câu, điểm dựng thêm, công cụ, cờ]…], cách cho khác]`; chìa khoá: `../k7-hk2-mo-hinh/nhan-dinh.data.mjs`.

## Tệp .md
- Mở bằng `### Nhóm <MÃ GỐC> — <tên>`; rồi `##TC Đề bài` (giả thiết gốc của cả nhóm, đủ để vẽ; điểm chỉ dùng từ một câu nào đó thì để câu đó nêu); rồi `##NX Chìa khoá` (1–3 dòng).
- Mỗi câu: dòng `[HÌNH: <nhóm>-c<số câu gốc>]`, dòng trống, khối `##VD`. Khối = `##VD` / đề câu / `Bài giải:` / (dòng mở đầu "Gọi…", "Kẻ…" nếu cần) / `Bước 1: <đích>` / dòng `- …` / … / `Vậy …`. Trong khối KHÔNG có dòng trống; giữa các khối một dòng trống.
- **Số câu gốc = vị trí câu trong data** (1, 2, 3…). Câu có cờ `'le'` BỎ, không soạn, các câu khác giữ nguyên số. Một câu chỉ có MỘT lệnh "Chứng minh": câu gồm nhiều kết luận cùng giả thiết thì vẫn một câu; phần sau phải dựng thêm điểm thì tách thành `c7a`, `c7b`. Phần đề viết tắt kiểu "△ABM = △ACM; AM là…" phải viết lại thành câu đề thi.
- Đề câu chỉ có một lần chữ "hứng minh".
- Trỏ câu: `(câu @A1.2)` = câu có hình `a1-c2` (tách thì `@A1.7a`). Được trỏ câu trước trong nhóm và nhóm khác cùng mô hình, ghi rõ. Nhóm B dùng chung kết quả `@B1.1`, `@B1.2`. Không chứng minh lại điều đã có.
- Câu cờ `'nc'`: đề mở bằng `(Nâng cao)`, trừ các nhóm A8, C3, I1, I2, I3 (cả phần đã là học sinh giỏi).
- Có mục cách cho khác thì thêm khối `##NX Cách cho khác` ngay sau câu liên quan, 1–3 dòng, nêu vì sao vẫn về nhóm này.
- Nhắc mã nhóm trong lời văn: viết `{B2}` (trang tự đổi sang mã in). Không viết mã trần.

## Lời giải
- Ngắn, kí hiệu: mỗi dòng `điều đã có $\Rightarrow$ điều suy ra (lí do ngắn)`, mỗi dòng một lần suy ra, dòng ngắn (cột chữ chỉ rộng khoảng 55%). Dấu `\Rightarrow` nằm trong `$…$`. Thường 2–4 bước.
- Tam giác bằng nhau: nêu đủ ba yếu tố, đúng thứ tự đỉnh, ghi `(c.c.c)`, `(c.g.c)`, `(g.c.g)`, `(ch - gn)`, `(ch - cgv)`, `(cgv - gn)`, `(cgv - cgv)`.
- Căn cứ: `(gt)`, `(câu @…)`, `(bước 1)`, `(đối đỉnh)`, `(kề bù)`, `(so le trong)`, `(đồng vị)`, `(cùng phụ với …)`, `(cạnh huyền lớn nhất)`, `(bất đẳng thức tam giác)`, `(đường vuông góc ngắn hơn đường xiên)`, `(hình chiếu lớn hơn)`, `(góc ngoài của $\triangle…$)`, `(tính chất trọng tâm)`, `(cách đều hai đầu)`, `(tam giác cân)`, `(điểm trên tia phân giác)`, `(cách đều hai cạnh)`, `(trực tâm)`.
- Song song: chỉ ra cặp góc so le trong / đồng vị bằng nhau, hoặc cùng vuông góc. Hai tam giác cân chung góc ở đỉnh: cùng viết góc đáy $=\dfrac{180^\circ-\widehat{A}}{2}$.
- Thẳng hàng: cùng thuộc trung trực / cùng tia phân giác / hai góc kề có tổng $180^\circ$ (nêu hai điểm khác phía) / trọng tâm nằm trên trung tuyến / hai đường qua một điểm cùng song song với đường thứ ba.
- Cộng góc, trừ góc, cộng đoạn: nêu điểm nằm giữa hoặc tia nằm giữa (theo hình).
- Góc viết ba chữ `\widehat{ABC}`; góc `\widehat{B}` chỉ khi rõ là góc của tam giác gốc.

## CẤM (đây là lớp 7)
- Pytago, căn bậc hai, hình bình hành / chữ nhật / thoi / thang (tên, dấu hiệu, tính chất), đường trung bình, Ta-lét, đồng dạng, lượng giác, đường tròn, diện tích. Muốn "trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền" thì dùng câu đã chứng minh (`@F6.2`, cùng mô hình F) hoặc chứng minh lại bằng tam giác bằng nhau.
- Các nhóm học trước giữa kì A1, A4, A5, A6, B4, D1: KHÔNG dùng trực tâm, ba đường phân giác, ba đường trung trực đồng quy. Được dùng trọng tâm, Kết quả 1 và Kết quả 2; "điểm trên tia phân giác cách đều hai cạnh" ở các nhóm này thì chứng minh bằng (ch - gn).
- Dấu nhân: viết liền `2AM`, số với số dùng dấu chấm. Không `\cdot`, không `\sqrt`.
- Không viết lời bình, không viết "dễ thấy", "tương tự" mà không nêu cặp tam giác cụ thể.

## Hình
- `hinh('<id>', P, 'A B C M!', { … })`, mỗi câu một hình riêng; nhiều hình dùng chung P và cấu hình chung `G` như mẫu. Toạ độ TÍNH từ giả thiết bằng các phép dựng, không gõ tay toạ độ điểm phụ.
- Tam giác vuông tại A: A = [0,0], AB đứng (B = [0, 3]), AC ngang. Tam giác cân: A ở trên, BC nằm ngang, hẹp hoặc rộng rõ rệt để không giống tam giác đều. Tam giác thường: lệch hẳn, đúng điều kiện đề (AB < AC…).
- Điều phải chứng minh tô đỏ (`do`, `gachDo`, `gocDo`, `vuongDo`), đường kẻ thêm trong lời giải `net`, phần đề không dùng `nhat`. Hai tam giác bằng nhau chính của câu: `lam`, `hong`. Không vẽ rối: bỏ điểm và đoạn câu đó không dùng tới.
- MỌI điểm nhắc trong đề câu và lời giải phải hiện trên hình và có tên. Mọi điểm phải có trong P.
- Hình cao quá (trên 320) thì chọn lại tỉ lệ.

## Tự kiểm bắt buộc (chạy từ thư mục trên)
1. `node kiem-loi.mjs <nhóm,nhóm>` (gồm cả nhóm được trỏ tới không cần): phải **0 SAI, 0 thiếu sót**. Máy thử số từng khẳng định của đề và lời giải trên chính hình câu đó. Dòng "chưa đọc được": tự soát từng dòng, viết lại cho máy đọc được nếu dễ.
2. `node xem.mjs nen,b1,<các nhóm>`: 0 công thức lỗi, 0 "Đoạn chưa đạt chuẩn thẻ", 0 hình lỗi; "trỏ câu hỏng" chỉ chấp nhận khi trỏ sang nhóm không đưa vào lệnh.
3. Đọc lại từng câu như giáo viên chấm: có bước nào dùng điều chưa có, dùng ngược điều phải chứng minh, hay dùng kiến thức cấm không. Máy chỉ bắt khẳng định sai, KHÔNG bắt lập luận thiếu.

## Báo về (ngắn, dưới 200 chữ)
Số câu mỗi nhóm · câu đã tách / đổi tên điểm · câu nào đề duyệt sai hoặc không giải được trong phạm vi lớp 7 (nêu rõ, đừng giấu) · kết quả hai lệnh kiểm.
