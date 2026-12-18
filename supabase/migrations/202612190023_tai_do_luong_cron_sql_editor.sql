-- SỔ ĐO TẢI — bật job chụp mẫu. CHẠY Ở SUPABASE SQL EDITOR (schema cron thuộc postgres), rồi báo Claude để ghi sổ bằng `migrate.mjs --ghi-so`.
-- Phút :04, :14, :24… — lệch với bộ điều phối tính sẵn (:02, :07, …) và job chụp phụ trách (:00, :10, …). Mỗi lượt ~0,2 giây.
select cron.schedule('tai-chup-mau', '4-59/10 * * * *', 'select public._tai_chup()');

-- Xem job đã chạy chưa (sau phút :04 / :14 … kế tiếp):
-- select luc, khoang_s, ket_noi, chup_ms from public.tai_mau_may order by luc desc limit 5;

-- TẮT (không xoá) khi cần:
-- select cron.alter_job(j.jobid, active := false) from cron.job j where j.jobname = 'tai-chup-mau';
