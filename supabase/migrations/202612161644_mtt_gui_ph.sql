-- GỬI KẾT QUẢ TUẦN CHO PHỤ HUYNH QUA ZALO — app TA (Thùy 16/12).
-- Sáng thứ Hai máy đã chốt sổ kết quả tuần (mtt_chot, spec-van-hanh-tuan §4.0). TA xuất tờ tổng kết của từng em thành MỘT ảnh,
-- copy / chia sẻ rồi dán vào Zalo phụ huynh. Bảng này chỉ ghi DẤU "đã gửi" (ai · lúc nào) để TA làm dở quay lại thấy em còn thiếu,
-- đổi máy vẫn thấy, quản lý xem được. Chưa gửi = không có dòng (luật chống NULL). Ảnh không lưu — dựng lại từ sổ chốt khi cần.
-- Ghi CHỈ qua fn_mtt_gui_ph_danh_dau (security definer, có cổng).

create table if not exists public.mtt_gui_ph (
  tuan        date not null,                 -- thứ Hai của tuần đã chốt
  mon         text not null,
  hoc_sinh_id uuid not null references public.hoc_sinh(id) on delete cascade,
  gui_boi     uuid not null references public.nhan_su(id),
  gui_at      timestamptz not null default now(),
  primary key (tuan, mon, hoc_sinh_id),
  constraint mtt_gui_ph_tuan_thu_hai check (tuan = date_trunc('week', tuan)::date)
);
create index if not exists mtt_gui_ph_gui_boi_idx on public.mtt_gui_ph (gui_boi);
create index if not exists mtt_gui_ph_hs_idx on public.mtt_gui_ph (hoc_sinh_id);

alter table public.mtt_gui_ph enable row level security;
drop policy if exists mtt_gui_ph_doc on public.mtt_gui_ph;
create policy mtt_gui_ph_doc on public.mtt_gui_ph for select to authenticated using ((select public.la_thanh_vien()));
revoke all on public.mtt_gui_ph from anon;

-- Danh sách em của MỘT lớp cho màn gửi: số tờ tổng kết (fn_mtt_ds_lop — đã có cổng nhân sự + quyền môn) + dấu đã gửi.
-- Một lớp một lượt gọi (C2): đọc sổ chốt / bảng đệm của lớp, không tính lại lịch sử đo.
create or replace function public.fn_mtt_gui_ph_ds(p_lop uuid, p_tuan date)
returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
declare
  v_t   date := public._mtt_tuan(p_tuan);
  v_mon text;
  v_ten text;
  v_ds  jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.'; end if;
  select l.mon, l.ten_lop into v_mon, v_ten from lop l where l.id = p_lop;
  if v_mon is null then raise exception 'Không thấy lớp.'; end if;
  v_ds := public.fn_mtt_ds_lop(p_lop, v_t);   -- tự kiểm quyền môn
  return jsonb_build_object(
    'tuan', v_t, 'den_ngay', v_t + 6, 'mon', v_mon, 'ten_lop', v_ten,
    'chot', v_t < public._mtt_tuan(public._mtt_hom_nay()),
    'em', coalesce((
      select jsonb_agg(jsonb_build_object(
               'id', e->>'id', 'ten', e->>'ten', 'co_to', (e->>'co_to')::boolean,
               'tien_do', (e->>'tien_do')::numeric, 'viec_xong', (e->>'viec_xong')::int, 'viec_tong', (e->>'viec_tong')::int,
               'hang', (e->>'hang')::int, 'so_hs', (e->>'so_hs')::int,
               'gui_at', g.gui_at, 'gui_boi', ns.ho_ten)
             order by regexp_replace(e->>'ten', '^.*\s', ''), e->>'ten')
        from jsonb_array_elements(v_ds) e
        left join mtt_gui_ph g on g.tuan = v_t and g.mon = v_mon and g.hoc_sinh_id = (e->>'id')::uuid
        left join nhan_su ns on ns.id = g.gui_boi
    ), '[]'::jsonb));
end $$;
revoke execute on function public.fn_mtt_gui_ph_ds(uuid, date) from public, anon;
grant execute on function public.fn_mtt_gui_ph_ds(uuid, date) to authenticated;

-- Đánh dấu / bỏ dấu đã gửi cho MỘT em. Chỉ tuần đã kết thúc (sổ đã chốt). Gửi lại không đổi dấu đầu tiên (ai gửi trước giữ tên).
-- Trả dấu hiện tại {gui_at, gui_boi} hoặc null (chưa gửi) để màn vá tại chỗ.
create or replace function public.fn_mtt_gui_ph_danh_dau(p_hs uuid, p_mon text, p_tuan date, p_gui boolean)
returns jsonb
language plpgsql volatile security definer set search_path to 'public' as $$
declare
  v_t  date := public._mtt_tuan(p_tuan);
  v_ns uuid := public.current_nhan_su_id();
begin
  if not public.la_thanh_vien() or v_ns is null then raise exception 'Chỉ nhân sự.'; end if;
  if not public._mon_duoc_xem(p_mon) then raise exception 'Môn % ngoài quyền môn của bạn.', p_mon; end if;
  if v_t >= public._mtt_tuan(public._mtt_hom_nay()) then raise exception 'Tuần chưa kết thúc — chưa có kết quả tuần để gửi.'; end if;
  if p_gui then
    insert into mtt_gui_ph (tuan, mon, hoc_sinh_id, gui_boi) values (v_t, p_mon, p_hs, v_ns)
    on conflict (tuan, mon, hoc_sinh_id) do nothing;
  else
    delete from mtt_gui_ph where tuan = v_t and mon = p_mon and hoc_sinh_id = p_hs;
  end if;
  return (select jsonb_build_object('gui_at', g.gui_at, 'gui_boi', ns.ho_ten)
            from mtt_gui_ph g join nhan_su ns on ns.id = g.gui_boi
           where g.tuan = v_t and g.mon = p_mon and g.hoc_sinh_id = p_hs);
end $$;
revoke execute on function public.fn_mtt_gui_ph_danh_dau(uuid, text, date, boolean) from public, anon;
grant execute on function public.fn_mtt_gui_ph_danh_dau(uuid, text, date, boolean) to authenticated;
