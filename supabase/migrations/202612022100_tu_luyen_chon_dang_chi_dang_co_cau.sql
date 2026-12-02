-- Luyện dạng yếu / Thử thách: lượt chỉ 2–8 câu thay vì 10 (Nam An 7S1, Mai Gia Bảo 02/12) ⇒ báo "ít hơn 5 câu nên chưa được tính".
-- Nguyên nhân: _tu_luyen_chon_dang bốc 10 ô trong các dạng ĐÃ ĐO, kể cả dạng mà kho KHÔNG có câu nào làm được trên app
-- (Hình HH… thiếu MCQ/trả lời ngắn…) hoặc chỉ có 1–2 câu; tu_luyen_sinh bỏ ô đó, không bù ⇒ lượt co lại.
-- Sửa: chỉ giữ dạng có ≥1 câu đủ điều kiện (cùng điều kiện _kho_dk_online_hs_sql mà tu_luyen_sinh dùng), và mỗi dạng
-- không được bốc nhiều hơn số câu đang có (đếm tối đa 10) ⇒ 10 ô ra gần như luôn thành 10 câu. Chữ ký + kiểu trả về giữ nguyên.
create or replace function public._tu_luyen_chon_dang(p_hs uuid, p_mon text, p_so integer default 10)
 returns jsonb
 language plpgsql
as $function$
declare
  v_dangs text[]; v_hoc text[]; v_all text[]; v_all2 text[]; v_yeu text[]; v_out jsonb := '[]'::jsonb; i int;
  v_cnt int[]; v_dung int[]; v_d text; v_n int; v_t text; v_dk text; k int; v_pick int; v_thu int; v_nyeu int;
begin
  if not public._kho_co_mon(p_mon) then return '[]'::jsonb; end if;
  execute format('select coalesce(array_agg(ma_dang), ''{}'') from (select ma_dang from %I union select ma_dang from %I union select ma_dang from %I union select ma_dang from bdm_ban_do) z',
                 public._kho_ban_do_tbl(p_mon), public._kho_ban_do_tbl(p_mon, 'hinh_gt'), public._kho_ban_do_tbl(p_mon, 'hinh_hoc')) into v_dangs;
  v_hoc := public._hs_dang_da_hoc(p_hs, p_mon);
  if cardinality(v_hoc) > 0 then v_dangs := array(select x from unnest(v_dangs) x where x = any(v_hoc)); end if;
  select array_agg(m.ma_dang order by m.score asc, m.ma_dang) into v_all
    from public.fn_mastery_cells_moi(array[p_hs], true, null, 5, 5, 3) m
   where m.hoc_sinh_id = p_hs and m.ma_dang = any(v_dangs) and m.score is not null
     and coalesce(public._luyen_con_cho_dang(p_hs, p_mon, m.ma_dang), 1) > 0;
  if v_all is null or cardinality(v_all) = 0 then return '[]'::jsonb; end if;

  -- chỉ giữ dạng có câu làm được trên app; v_cnt = số câu (tối đa 10) để không bốc 1 dạng quá số câu nó có
  v_cnt := '{}'; v_all2 := '{}';
  foreach v_d in array v_all loop
    v_t := public._kho_cau_tbl(p_mon, public._kho_nhanh_cua_dang(p_mon, v_d));
    v_dk := public._kho_dk_online_hs_sql(v_t);
    execute format('select count(*) from (select 1 from %I c where c.dang_chinh = $1 and c.xoa_at is null and %s limit 10) z', v_t, v_dk)
      into v_n using v_d;
    if v_n > 0 then v_all2 := v_all2 || v_d; v_cnt := v_cnt || v_n; end if;
  end loop;
  v_all := v_all2;
  if cardinality(v_all) = 0 then return '[]'::jsonb; end if;

  v_yeu := v_all[1 : greatest(1, ceil(cardinality(v_all) / 2.0)::int)];
  v_nyeu := cardinality(v_yeu);
  v_dung := array_fill(0, array[cardinality(v_all)]);
  for i in 1..p_so loop
    -- 60% từ nửa yếu, 40% từ mọi dạng; dạng đã bốc đủ số câu của nó thì thử lại vài lần rồi lấy dạng còn chỗ
    v_pick := null; v_thu := 0;
    while v_pick is null and v_thu < 8 loop
      v_thu := v_thu + 1;
      k := case when random() < 0.6 then 1 + floor(random() * v_nyeu)::int else 1 + floor(random() * cardinality(v_all))::int end;
      if v_dung[k] < v_cnt[k] then v_pick := k; end if;
    end loop;
    if v_pick is null then
      select x into v_pick from generate_subscripts(v_all, 1) x where v_dung[x] < v_cnt[x] order by x limit 1;
    end if;
    exit when v_pick is null;   -- hết chỗ ở mọi dạng ⇒ lượt ngắn là do kho thật sự thiếu
    v_dung[v_pick] := v_dung[v_pick] + 1;
    v_out := v_out || to_jsonb(v_all[v_pick]);
  end loop;
  return v_out;
end $function$;
