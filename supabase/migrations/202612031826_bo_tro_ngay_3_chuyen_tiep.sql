-- ============================================================================
-- 202612031826 — bo_tro_ngay_3_chuyen_tiep
-- ----------------------------------------------------------------------------
-- VÌ SAO: Bổ trợ theo NGÀY (spec-bo-tro.md §0b.8 việc 9, Thùy chốt 03/12). File 3/3 — CHUYỂN TIẾP dữ liệu ngày bật + tắt nhịp tuần.
--   Lượt chốt đã duyệt từ trước (661 dòng) chưa có dấu đóng ⇒ nếu không chuyển, mọi lượt cũ đều thành "hoạt động đang mở".
--   (1)(2) nối case về lượt chốt (bo_tro_yeu.de_xuat_id): ca khối theo case_id; lần xếp sau giờ theo lượt L1 đã duyệt gần nhất trong 8 ngày trước lúc tạo ca.
--   (3) GIỮ MỞ mỗi em × môn tối đa MỘT hoạt động: lượt có case ca khối đang mở; nếu không có thì lượt L1 duyệt TRONG TUẦN NÀY,
--       là lượt đã duyệt mới nhất của em và chưa có ca sau giờ nào xong. Mọi lượt đã duyệt khác ĐÓNG:
--         xong    — ca đã diễn ra (case day_xong)
--         huy     — người đóng case (Hạ L0 / không xếp được)
--         luat_cu — hết hiệu lực theo luật tuần trước 03/12 (hết tuần, hết hạn 14 ngày, L1 tuần cũ chưa lên ca)
--   (4) ca sau giờ đang chờ (nhe_mo) trỏ về hoạt động L1 đang mở của em (2 em có lượt chốt lại trong tuần).
--   (5) khoá "một hoạt động mở / em × môn" bằng unique index (sau khi dữ liệu đã sạch).
--   (6) TẮT đăng ký 3 việc theo tuần / theo hạn (bat = false — KHÔNG xoá dòng, hàm còn nguyên): reset thứ Hai ca khối, reset thứ Hai sau giờ,
--       đóng case quá 14 ngày. Việc `bt_muc_het_tuan` GIỮ BẬT với thân mới (file 2): lưới an toàn hạ mức khi em không còn hoạt động mở.
--       Việc `sau_gio_tu_vang` giữ nguyên (ca qua ngày không có bài ⇒ vắng ⇒ hoạt động về "chờ xếp lại").
--   (7) cấp lá menu mới ds_bo_tro + ho_so_hoc_tap cho các vai đang có lá liên quan.
-- MẤT GÌ: KHÔNG xoá dòng / cột / bảng nào. Chỉ ĐIỀN cột mới (de_xuat_id, dong_*), đổi `bat` của 3 dòng tinh_san_dang_ky, THÊM dòng quyền lá.
--   29 dòng chờ duyệt + 3 dòng bị trả lại + nháp của luật cũ: KHÔNG đụng (Hồ sơ hiện "đề xuất đang treo"; chốt ở Hồ sơ là dùng luôn dòng đó).
--   2 case ca khối mồ côi từ 02/10 (không có lượt chốt): không đụng — không thành hoạt động, vẫn ở màn Xếp lịch như trước.
-- ============================================================================
set local lock_timeout = '5s';

-- (1) case ca khối ← lượt chốt mở ra nó
update public.bo_tro_yeu y set de_xuat_id = d.id
  from (select distinct on (case_id) id, case_id from public.bo_tro_de_xuat
         where case_id is not null and trang_thai = 'da_duyet' order by case_id, duyet_at desc nulls last) d
 where y.id = d.case_id and y.de_xuat_id is null;

-- (2) lần xếp sau giờ ← lượt L1 đã duyệt gần nhất trước lúc tạo ca (trong 8 ngày)
update public.bo_tro_yeu y set de_xuat_id = x.dx
  from (select y2.id,
               (select d.id from public.bo_tro_de_xuat d
                 where d.hoc_sinh_id = y2.hoc_sinh_id and d.mon = y2.mon and d.trang_thai = 'da_duyet' and d.muc = 1
                   and d.duyet_at <= y2.created_at and d.duyet_at > y2.created_at - interval '8 days'
                 order by d.duyet_at desc limit 1) as dx
          from public.bo_tro_yeu y2 where y2.nguon = 'nhe' and y2.de_xuat_id is null) x
 where y.id = x.id and x.dx is not null;

-- (3) chọn hoạt động GIỮ MỞ, đóng phần còn lại
create temp table _bt_giu on commit drop as
with ung as (
  select d.id, d.hoc_sinh_id, d.mon, d.duyet_at,
         coalesce(y.trang_thai = 'dang_xu', false) as co_case_mo,
         (d.muc = 1 and d.case_id is null
          and d.duyet_at >= (date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh')
          and not exists (select 1 from public.bo_tro_yeu n where n.de_xuat_id = d.id and n.nguon = 'nhe' and n.ket_qua = 'day_xong')
          and not exists (select 1 from public.bo_tro_de_xuat d2 where d2.hoc_sinh_id = d.hoc_sinh_id and d2.mon = d.mon
                           and d2.trang_thai = 'da_duyet' and d2.duyet_at > d.duyet_at)) as l1_con_hieu_luc
    from public.bo_tro_de_xuat d left join public.bo_tro_yeu y on y.id = d.case_id
   where d.trang_thai = 'da_duyet'
)
select distinct on (hoc_sinh_id, mon) id from ung
 where co_case_mo or l1_con_hieu_luc
 order by hoc_sinh_id, mon, co_case_mo desc, duyet_at desc;
analyze _bt_giu;

update public.bo_tro_de_xuat d
   set dong_kieu = x.kieu, dong_at = x.dong_at, dong_boi = x.boi, dong_ly_do = x.ly_do
  from (
    select d0.id,
           case when y.ket_qua = 'day_xong' or nx.at is not null then 'xong'
                when y.ket_qua = 'bo' then 'huy'
                else 'luat_cu' end as kieu,
           coalesce(case when y.trang_thai = 'hoan_thanh' then y.hoan_thanh_at end, nx.at,
                    least(now(), (date_trunc('week', d0.duyet_at at time zone 'Asia/Ho_Chi_Minh') + interval '7 days') at time zone 'Asia/Ho_Chi_Minh'),
                    now()) as dong_at,
           case when y.trang_thai = 'hoan_thanh' then y.dong_boi end as boi,
           case when y.ket_qua = 'day_xong' or nx.at is not null then null
                when y.trang_thai = 'hoan_thanh' then coalesce(y.ghi_chu_dong, 'Case đã đóng trước 03/12')
                else 'Hết tuần được chốt (luật tuần trước 03/12) — chưa lên ca' end as ly_do
      from public.bo_tro_de_xuat d0
      left join public.bo_tro_yeu y on y.id = d0.case_id
      left join lateral (select max(n.hoan_thanh_at) as at from public.bo_tro_yeu n
                          where n.de_xuat_id = d0.id and n.nguon = 'nhe' and n.ket_qua = 'day_xong') nx on d0.case_id is null
     where d0.trang_thai = 'da_duyet' and d0.dong_at is null and not exists (select 1 from _bt_giu g where g.id = d0.id)
  ) x
 where d.id = x.id;

-- (4) ca sau giờ đang chờ ⇒ thuộc hoạt động L1 đang mở của em
update public.bo_tro_yeu y set de_xuat_id = d.id
  from public.bo_tro_de_xuat d
 where y.trang_thai = 'nhe_mo' and d.hoc_sinh_id = y.hoc_sinh_id and d.mon = y.mon
   and d.trang_thai = 'da_duyet' and d.dong_at is null and d.muc = 1 and y.de_xuat_id is distinct from d.id;

-- (5) mỗi em × môn tối đa MỘT hoạt động mở
create unique index if not exists bo_tro_de_xuat_mo_uq on public.bo_tro_de_xuat (hoc_sinh_id, mon)
  where trang_thai = 'da_duyet' and dong_at is null;

-- (6) tắt nhịp tuần / hạn 14 ngày (không xoá dòng đăng ký)
update public.tinh_san_dang_ky
   set bat = false, ghi_chu = coalesce(ghi_chu, '') || ' · TẮT 03/12: bổ trợ theo NGÀY (spec-bo-tro §0b) — không reset thứ Hai, không hạn 14 ngày'
 where ma in ('btyeu_reset_tuan', 'sau_gio_reset_tuan', 'btyeu_het_han') and bat;
update public.tinh_san_dang_ky
   set ten = 'Bổ trợ: mức về L0 khi em không còn hoạt động mở (lưới an toàn)',
       ghi_chu = coalesce(ghi_chu, '') || ' · 03/12: thân mới — không còn theo tuần (spec-bo-tro §0b.2)'
 where ma = 'bt_muc_het_tuan';

-- (7) LÁ MENU: "Danh sách bổ trợ" (ds_bo_tro) — ai đang có lá Bổ trợ thì có lá mới với cùng quyền (Sau giờ · Yếu chuyển từ lá Bổ trợ sang);
--     "Hồ sơ học tập" (ho_so_hoc_tap) — nơi trưởng khối review + chốt: ai có Kết quả học tập / Dashboard học tập / Phòng trưởng khối thì có,
--     vai Học thuật được cấp thẳng (cùng nội dung mig 202612021741 đang treo; on conflict do nothing ⇒ áp file kia sau cũng không trùng).
--     Lá chỉ là CỬA VÀO; quyền chốt / huỷ / ghi vẫn do hàm DB kiểm (trưởng khối đúng môn × khối) ⇒ không đặt cờ chỉ-xem cho lá Hồ sơ
--     (cờ đó chỉ bật băng "Bạn chỉ có quyền XEM" — sai với trưởng khối, người phải bấm Chốt ở đây).
insert into public.vai_tro_chuc_nang (vai_tro_id, chuc_nang, chi_xem)
select vai_tro_id, 'ds_bo_tro', chi_xem from public.vai_tro_chuc_nang where chuc_nang = 'botro'
on conflict do nothing;
insert into public.vai_tro_chuc_nang (vai_tro_id, chuc_nang, chi_xem)
select vai_tro_id, 'ho_so_hoc_tap', false from public.vai_tro_chuc_nang
 where chuc_nang in ('ketqua', 'db_hoctap', 'phong_tk') group by vai_tro_id
on conflict do nothing;
insert into public.vai_tro_chuc_nang (vai_tro_id, chuc_nang, chi_xem)
select id, 'ho_so_hoc_tap', false from public.vai_tro where ten = 'Học thuật'
on conflict do nothing;
-- mig 202612021741 (đang treo, của phiên khác) cấp lá này với cờ chỉ-xem; nếu nó được áp trước file này thì gỡ cờ cho khớp (lá chưa từng có trên DB trước 03/12).
update public.vai_tro_chuc_nang set chi_xem = false where chuc_nang = 'ho_so_hoc_tap' and chi_xem;

-- kiểm sau chuyển: lệch ⇒ bỏ cả giao dịch
do $$
declare v_a int; v_b int;
begin
  select count(*) into v_a from public.bo_tro_yeu y join public.bo_tro_de_xuat d on d.case_id = y.id
   where y.trang_thai = 'dang_xu' and d.trang_thai = 'da_duyet' and d.dong_at is not null
     and not exists (select 1 from public.bo_tro_de_xuat o where o.case_id = y.id and o.trang_thai = 'da_duyet' and o.dong_at is null);
  if v_a > 0 then raise exception 'Chuyển tiếp lệch: % case ca khối đang mở mà hoạt động đã đóng.', v_a; end if;
  select count(*) into v_b from public.bo_tro_de_xuat d join public.bo_tro_yeu y on y.id = d.case_id
   where d.trang_thai = 'da_duyet' and d.dong_at is null and y.trang_thai <> 'dang_xu';
  if v_b > 0 then raise exception 'Chuyển tiếp lệch: % hoạt động ca khối còn mở mà case đã đóng.', v_b; end if;
end $$;
