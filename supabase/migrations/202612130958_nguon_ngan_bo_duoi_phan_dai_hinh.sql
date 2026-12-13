-- Thùy 13/12 — chuyên đề nâng cao Đại 9 / Hình 9 cuối kì 1: 26 đề cương khối 9 được nhập thành HAI tài liệu "… · phần Đại số" và "… · phần Hình".
-- Dòng nguồn in cạnh câu ("(Đề cương CKI THCS Phan Chu Trinh · phần Hình)") mang cả đuôi đó — thừa, vì người đọc chỉ cần biết đề cương trường nào.
-- _nguon_ngan bỏ đuôi "· phần Đại số / Đại / Hình / Hình học" ở CUỐI tên. Chỉ đổi chữ hiển thị lúc đọc; không đổi dữ liệu, không đổi chữ ký hàm.
CREATE OR REPLACE FUNCTION public._nguon_ngan(p text)
 RETURNS text
 LANGUAGE plpgsql
 IMMUTABLE
AS $function$
declare s text := coalesce(p, '');
begin
  s := regexp_replace(s, '\s*\([^()]*\)', '', 'g');
  s := regexp_replace(s, '\s*·\s*phần\s+(Đại số|Đại|Hình học|Hình)\s*$', '', 'i');   -- đề cương tách hai tài liệu "· phần Đại số" / "· phần Hình": đuôi này không thuộc tên nguồn (13/12)                          -- mọi ghi chú ngoặc: (Hà Nội), (Mã đề 101), (đề chính thức)…
  s := regexp_replace(s, '(\d{4})\s*[-–]\s*(\d{4})', '\1~\2', 'g');          -- năm học: giữ tạm bằng "~", khỏi bị cắt ở bước " - tỉnh"
  s := regexp_replace(s, '\s*năm\s+(học\s+)?(?=\d{4})', ' ', 'gi');          -- "năm (học) 2026~2027" ⇒ "2026~2027"
  s := regexp_replace(s, 'cuối\s+(học\s+)?(kì|kỳ)\s+(II|2)\M', 'CKII', 'gi');
  s := regexp_replace(s, 'cuối\s+(học\s+)?(kì|kỳ)\s+(I|1)\M', 'CKI', 'gi');
  s := regexp_replace(s, 'giữa\s+(học\s+)?(kì|kỳ)\s+(II|2)\M', 'GKII', 'gi');
  s := regexp_replace(s, 'giữa\s+(học\s+)?(kì|kỳ)\s+(I|1)\M', 'GKI', 'gi');
  s := regexp_replace(s, '(^|\s)học\s+(kì|kỳ)\s+(II|2)\M', '\1HKII', 'gi');
  s := regexp_replace(s, '(^|\s)học\s+(kì|kỳ)\s+(I|1)\M', '\1HKI', 'gi');
  s := regexp_replace(s, '^Đề kiểm tra', 'Đề thi');
  s := regexp_replace(s, '^Nội dung ôn tập', 'Đề cương');
  s := regexp_replace(s, '^Đề khảo sát chất lượng', 'Đề KSCL');
  s := regexp_replace(s, '^Đề ([CGH]K)', 'Đề thi \1');                       -- "Đề cuối kì 1 …" ⇒ "Đề thi CKI …"
  s := regexp_replace(s, '(\S)\s+ôn tập\s+', '\1 ', 'gi');                  -- "Đề cương ôn tập …" ⇒ "Đề cương …" (giữ "Ôn tập …" đứng đầu)
  s := regexp_replace(s, '\s+(môn\s+)?Toán\s+\d+T?(?=\s|$)|\s+môn\s+Toán\M', '', 'g');  -- môn + khối đã rõ từ tài liệu
  s := regexp_replace(s, '(—|\d{4}|[CGH]KI{1,2})\s+[Tt]rường\s+', '\1 ', 'g');  -- chữ "trường" ĐẦU tên trường (giữ "THPT Xuân Trường")
  s := regexp_replace(s, '\s+—\s+', ' ', 'g');                               -- "… 2026~2027 — THCS X" ⇒ liền một dòng
  s := regexp_replace(s, ',(?!\s*(TH|THCS|THPT|Tiểu học)\M)[^·;]*', '', 'g');  -- ", phường / quận / Hà Nội…" (giữ "Tiểu học, THCS & THPT …")
  s := regexp_replace(s, '(\m(TH|THCS|THPT|PT|chuyên|[Tt]rung tâm)\M[^·;~]*?)\s+-\s+[^·;]*', '\1', 'g');  -- "THPT X - Tây Ninh" ⇒ "THPT X"
  s := regexp_replace(s, '\s+-\s+(Hà Nội|TP\.? ?HCM|TP\.? ?Hồ Chí Minh)(?=\s*(·|;|$))', '', 'g');
  s := regexp_replace(s, '\s{2,}', ' ', 'g');
  return nullif(btrim(replace(s, '~', ' - ')), '');
end
$function$;
