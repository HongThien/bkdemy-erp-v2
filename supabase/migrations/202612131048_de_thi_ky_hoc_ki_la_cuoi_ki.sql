-- Kho đề thi: tên đề "học kì I / II" (không kèm "giữa") là đề CUỐI kì — Thùy 13/12 không thấy đề cương
-- "Đề cương ôn tập học kì I …" (Alpha 7, Alpha 9, Lômônôxốp 6) và "Đề ôn luyện học kì I số …" (5A) khi lọc Cuối kì I:
-- _de_thi_ky_doan chỉ nhận "giữa kì" / "cuối kì" ⇒ mọi tên "học kì 1/2", "HK1", "kết thúc học kì" rơi về 'khac'.
-- Giữ thứ tự: giữa kì xét TRƯỚC (vd "ôn tập giữa học kì I" vẫn là gk1). "ii/2" xét trước "i/1".
create or replace function public._de_thi_ky_doan(p_ten text)
 returns text
 language sql
 immutable
as $function$
  select case
    when s ~ '(giữa|giua)\s+(học\s+|hoc\s+)?(kì|kỳ|ki|ky)\s*(i|1)\M' or s ~ '(giữa|giua)\s+hk\s*(i|1)\M' then 'gk1'
    when s ~ '(giữa|giua)\s+(học\s+|hoc\s+)?(kì|kỳ|ki|ky)\s*(ii|2)\M' or s ~ '(giữa|giua)\s+hk\s*(ii|2)\M' then 'gk2'
    when s ~ '(cuối|cuoi)\s+(học\s+|hoc\s+)?(kì|kỳ|ki|ky)\s*(i|1)\M' or s ~ '(cuối|cuoi)\s+hk\s*(i|1)\M' then 'ck1'
    when s ~ '(cuối|cuoi)\s+(học\s+|hoc\s+)?(kì|kỳ|ki|ky)\s*(ii|2)\M' or s ~ '(cuối|cuoi)\s+hk\s*(ii|2)\M' then 'ck2'
    when s ~ '(khảo|khao)\s+(sát|sat)|thi\s+(thử|thu)|vào\s+(lớp\s+)?10|tuyển\s+sinh' then 'khao_sat'
    -- mới 13/12: "học kì II / 2", "HK2", "HKII" (không kèm giữa) ⇒ cuối kì
    when s ~ '(học|hoc)\s+(kì|kỳ|ki|ky)\s*(ii|2)\M' or s ~ '\mhk\s*(ii|2)\M' then 'ck2'
    when s ~ '(học|hoc)\s+(kì|kỳ|ki|ky)\s*(i|1)\M' or s ~ '\mhk\s*(i|1)\M' then 'ck1'
    else 'khac' end
  from (select lower(coalesce(p_ten, '')) s) x
$function$;
