-- 202612051227_chuan_hoa_dap_an_tn — ĐÃ ÁP 05/12 12:27 bằng scripts/kho/sua-dap-an-tn-chu.mjs --ghi (cùng transaction với việc sửa dữ liệu
-- và chấm lại 133 lượt); ghi sổ bằng `migrate.mjs --ghi-so`. Người dùng cho phép ("Ghi ngay").
-- Lỗi: câu trắc nghiệm có `dap_an` ghi dài ("D. Tâm I.", "$35$") ⇒ bản chụp vào bài mang nguyên chuỗi ⇒ _et_cham so chữ A–D
-- với chuỗi đó nên KHÔNG BAO GIỜ khớp. Chặn ở MỘT chỗ: mọi đường chụp câu đều đổ vào bai_test_cau.

-- Đáp án ghi kiểu gì ⇒ MỘT chữ A–D; không suy chắc được ⇒ NULL (thà để nguyên còn hơn đoán).
create or replace function public.fn_chu_dap_an_tn(p_dap_an text, p_lua_chon jsonb)
returns text language plpgsql immutable set search_path to 'public' as $$
declare
  k text := btrim(coalesce(p_dap_an, ''));
  m text[];
  nd text[];
  vt int[];
  chu text;
begin
  if k ~ '^[A-Da-d]$' then return upper(k); end if;
  if k = '' or p_lua_chon is null or jsonb_typeof(p_lua_chon) <> 'array' or jsonb_array_length(p_lua_chon) < 2 then return null; end if;
  -- nội dung từng phương án đã chuẩn hoá: bỏ nhãn "A." đầu, bỏ $ \, \  khoảng trắng, dấu chấm / chấm phẩy cuối
  select array_agg(rtrim(regexp_replace(replace(replace(replace(lower(regexp_replace(btrim(coalesce(
             case when jsonb_typeof(e) = 'object' then coalesce(e ->> 'text', e ->> 'noi_dung') else e #>> '{}' end, '')),
             '^[A-Da-d]\s*[.):]\s*', '')), '$', ''), '\,', ''), '\ ', ''), '\s+', '', 'g'), '.;') order by o)
    into nd from jsonb_array_elements(p_lua_chon) with ordinality t(e, o);

  m := regexp_match(k, '^([A-Da-d])\s*(?:[.):]|$)\s*(.*)$');
  if m is not null then
    chu := upper(m[1]);
    k := rtrim(regexp_replace(replace(replace(replace(lower(coalesce(m[2], '')), '$', ''), '\,', ''), '\ ', ''), '\s+', '', 'g'), '.;');
    if k = '' or k = nd[ascii(chu) - 64] then return chu; end if;
    return null;   -- chữ một đằng, nội dung một nẻo ⇒ người xem
  end if;

  k := rtrim(regexp_replace(replace(replace(replace(lower(k), '$', ''), '\,', ''), '\ ', ''), '\s+', '', 'g'), '.;');
  select array_agg(i) into vt from generate_subscripts(nd, 1) i where nd[i] = k and i <= 4;
  if coalesce(array_length(vt, 1), 0) = 1 then return chr(64 + vt[1]); end if;
  return null;
end $$;

create or replace function public._trg_bai_test_cau_chu_tn()
returns trigger language plpgsql set search_path to 'public' as $$
declare chu text;
begin
  if new.loai_cau = 'trac_nghiem' and jsonb_typeof(new.dap_an_key) = 'string' then
    chu := public.fn_chu_dap_an_tn(new.dap_an_key #>> '{}', new.lua_chon);
    if chu is not null then new.dap_an_key := to_jsonb(chu); end if;
  end if;
  return new;
end $$;

drop trigger if exists trg_bai_test_cau_chu_tn on public.bai_test_cau;
create trigger trg_bai_test_cau_chu_tn before insert or update of dap_an_key, lua_chon, loai_cau
  on public.bai_test_cau for each row execute function public._trg_bai_test_cau_chu_tn();
