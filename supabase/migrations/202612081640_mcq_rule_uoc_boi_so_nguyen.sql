-- K6 «Tìm số nguyên thoả điều kiện chia hết» (nhóm NNB01638: NDB04119 · NDB01325) — 2 rule nhiễu MCQ đặc trưng của ước / bội trong tập SỐ NGUYÊN
-- (08/12 "Làm MCQ cho các dạng thuộc nhóm này"). Các rule ước / bội đã có (R73–R80, D17, D18, R541) viết cho số tự nhiên nên thiếu đúng hai đường sai
-- riêng của số nguyên: quên giá trị âm · sót số 0. scripts/kho/mcq/k6-uoc-boi-nguyen-mcq.mjs tính lại kết quả THẬT của từng đường sai bằng vét cạn.
-- Mã R554–R555 (max cũ R553, tra bằng ép kiểu số). Chỉ INSERT.
insert into dai_mcq_rule (ma, ten, mo_ta, vi_du, nhom, ap_dung, du_phong, active) values
 ('R554', 'Ước / bội trong tập số nguyên: quên giá trị âm', 'Làm như với số tự nhiên: chỉ liệt kê các ước dương, hoặc chỉ liệt kê các bội không âm trong khoảng đề cho, bỏ hết các giá trị âm.', '$x\vdots 5$ và $-10<x<6$ → chỉ ghi $x\in\{0;5\}$; $10\vdots x$ và $x<0$ → ghi các ước dương $1;2;5;10$', 'khai_niem', array['NDB04119','NDB01325']::text[], false, true),
 ('R555', 'Bội của số nguyên trong khoảng: sót số 0', 'Liệt kê đúng các bội âm và bội dương trong khoảng nhưng bỏ sót số 0 (0 chia hết cho mọi số nguyên khác 0).', '$x\vdots 5$ và $-10<x<6$ → ghi $x\in\{-5;5\}$', 'khai_niem', array['NDB04119','NDB01325']::text[], false, true);
