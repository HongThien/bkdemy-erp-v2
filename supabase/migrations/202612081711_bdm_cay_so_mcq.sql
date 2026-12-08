-- BẢN ĐỒ KIẾN THỨC: số câu CÓ MCQ của từng DẠNG BÀI và từng NHÓM BÀI (08/12 — "card nhỏ 30/45 (30 câu có MCQ trên tổng số 45 câu) – 67%").
-- Số tính ở DB, nằm ngay trong cây bản đồ (cây Toán vốn lưu sẵn ở dai_bdm_cay_nho ⇒ màn chỉ đọc, không thêm lượt gọi):
--   dạng bài:  so_mcq · mcq_cho · pt_mcq      (mẫu số = so_cau sẵn có — câu thuộc dạng, kể cả bản sao, không tính Đúng–Sai)
--   nhóm bài:  so_cau · so_mcq · mcq_cho · pt_mcq   (= cộng các dạng bài của nhóm)
-- "Có MCQ" = câu trắc nghiệm gốc (loai_cau = 'trac_nghiem') HOẶC có form trắc nghiệm ĐÃ DUYỆT chưa rác (<kho>_cau_form_tn) — đúng thứ app dùng được.
-- mcq_cho = câu có form còn CHỜ duyệt (chưa tính vào so_mcq). pt_mcq = round(100 · so_mcq / so_cau), null khi chưa có câu (§1.5: không ép 0 %).
-- Đối xứng 4 môn (§1.6): Toán (_bdm_cay_tinh: Đại + Hình giải tích) · KHTN · Vật lý · Hóa học — cùng một cách đếm, chỉ khác tiền tố bảng.
-- Thân hàm = bản đang chạy trên DB (pg_get_functiondef 08/12) + đúng 3 chỗ thêm ở mỗi hàm; không đổi chữ ký, không đổi quyền.
-- Cây Toán lưu sẵn theo phiên bản (dai_bdm_cay_ban_seq): form trắc nghiệm được thêm / duyệt / từ chối phải làm cây cũ hết hiệu lực ⇒ 2 trigger dưới
-- (cùng kiểu constraint trigger hoãn như 15 bảng nguồn khác; mỗi dòng form đổi = 1 nextval). Cuối file nhảy phiên bản một lần để cây cũ (thiếu trường mới) tính lại.


CREATE OR REPLACE FUNCTION public._bdm_cay_tinh(p_khoi text, p_nhanh text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with dc as materialized (
    select coalesce(array_agg(b.ma_dang), '{}') as ds from dai_ban_do b where b.khoi = p_khoi
  ),
  cg as materialized (
    select * from _bdm_cau_giai((select array(select unnest(ds) union select unnest(_bdm_dang_cu_cua_khoi(p_khoi))) from dc))
  ),
  du as materialized (
    select d.*, b.ten_dang from dai_bdm_doi_ung d join dai_ban_do b on b.ma_dang = d.ma_dang_cu
  ),
  -- bảng tra đếm (1 lần cho cả khối)
  -- MCQ (08/12): câu "có MCQ" = trắc nghiệm gốc (loai_cau) HOẶC có form trắc nghiệm ĐÃ DUYỆT chưa rác; mcq_cho = câu có form còn chờ duyệt
  dem_db as materialized (
    select x.dang_bai_id, count(*) as n,
           count(*) filter (where x.loai_cau = 'trac_nghiem' or x.form_duyet) as mcq,
           count(*) filter (where x.loai_cau <> 'trac_nghiem' and x.form_duyet is false) as mcq_cho
      from (
      select cg.dang_bai_id, c.loai_cau, f.da_duyet as form_duyet
        from cg join dai_cau_hoi c on c.ma_cau = cg.ma_cau
        left join dai_cau_form_tn f on f.ma_cau = cg.ma_cau and f.xoa_at is null
       where cg.dang_bai_id is not null
      union all   -- kho HGT (mig 202610181900): câu gốc đã gán + bản sao đi theo gốc
      select g.dang_bai_id, h.loai_cau, f.da_duyet
        from hgt_bdm_gan_cau g join hgt_cau_hoi h on h.ma_cau = g.ma_cau and h.xoa_at is null and h.loai_cau <> 'dung_sai'
        left join hgt_cau_form_tn f on f.ma_cau = h.ma_cau and f.xoa_at is null
      union all
      select g.dang_bai_id, h.loai_cau, f.da_duyet
        from hgt_bdm_gan_cau g join hgt_cau_hoi h on h.parent_ma_cau = g.ma_cau and h.xoa_at is null and h.loai_cau <> 'dung_sai'
        left join hgt_cau_form_tn f on f.ma_cau = h.ma_cau and f.xoa_at is null
    ) x group by 1),
  dem_nhom_mcq as materialized (
    select d.nhom_id, sum(dd.n)::bigint as n, sum(dd.mcq)::bigint as mcq, sum(dd.mcq_cho)::bigint as mcq_cho
      from dai_bdm_dang_bai d join dem_db dd on dd.dang_bai_id = d.id group by 1),
  cg0 as materialized (select cg.ma_dang_cu, count(*) as n from cg where cg.dang_bai_id is null group by 1),
  dem_nhom as materialized (
    select du.dich_nhom, sum(cg0.n)::bigint as n from du join cg0 on cg0.ma_dang_cu = du.ma_dang_cu
     where du.dich_nhom is not null group by 1),
  dem_o as materialized (
    select du.dich_chu_de, du.dich_chuyen_de, sum(cg0.n)::bigint as n from du join cg0 on cg0.ma_dang_cu = du.ma_dang_cu
     where du.dich_chu_de is not null group by 1, 2),
  cu_db as materialized (
    select du.dich_dang_bai as k, jsonb_agg(jsonb_build_object('ma', du.ma_dang_cu, 'ten', du.ten_dang) order by du.ma_dang_cu) as ds
      from du where du.dich_dang_bai is not null group by 1),
  cu_nhom as materialized (
    select du.dich_nhom as k, jsonb_agg(jsonb_build_object('ma', du.ma_dang_cu, 'ten', du.ten_dang) order by du.ma_dang_cu) as ds
      from du where du.dich_nhom is not null group by 1),
  cu_o as materialized (
    select du.dich_chu_de as cd, du.dich_chuyen_de as ch, jsonb_agg(jsonb_build_object('ma', du.ma_dang_cu, 'ten', du.ten_dang) order by du.ma_dang_cu) as ds
      from du where du.dich_chu_de is not null group by 1, 2),
  so_cd as materialized (select o.chuyen_de_id, count(*) as n from dai_bdm_o o group by 1),
  td as materialized (select e.nhom_id, jsonb_agg(e.tien_de_nhom_id order by e.tien_de_nhom_id) as ds from dai_bdm_nhom_tien_de e group by 1),
  chua_gan_khoi as materialized (
    select not exists (select 1 from dai_bdm_doi_ung d where d.ma_dang_cu = b.ma_dang) as chua_gan, b.ma_dang
      from dai_ban_do b where b.khoi = p_khoi)
  select jsonb_build_object(
    'chu_de', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', cd.id, 'ten', cd.ten, 'thu_tu', cd.thu_tu, 'nhanh', cd.nhanh,
        'so_ds', (select count(*) from dai_bdm_kho_ds k join dai_cau_hoi q on q.ma_cau = k.ma_cau and q.xoa_at is null where k.chu_de_id = cd.id)
               + (select count(*) from hgt_bdm_kho_ds k join hgt_cau_hoi q on q.ma_cau = k.ma_cau and q.xoa_at is null where k.chu_de_id = cd.id),
        'o', coalesce((
          select jsonb_agg(jsonb_build_object(
            'chuyen_de_id', ch.id, 'ten', ch.ten, 'mo_ta', ch.mo_ta, 'thu_tu', o.thu_tu, 'so', o.so,
            'so_chu_de', coalesce((select n from so_cd where so_cd.chuyen_de_id = ch.id), 0),
            'cung_co_o', coalesce((
              select jsonb_agg(jsonb_build_object('chu_de_id', c2.id, 'ten', c2.ten, 'khoi', c2.khoi) order by c2.khoi, c2.thu_tu)
                from dai_bdm_o o3 join dai_bdm_chu_de c2 on c2.id = o3.chu_de_id
               where o3.chuyen_de_id = ch.id and o3.chu_de_id <> cd.id), '[]'::jsonb),
            'dang_cu', coalesce((select ds from cu_o where cu_o.cd = cd.id and cu_o.ch = ch.id), '[]'::jsonb),
            'chua_gan', coalesce((select n from dem_o where dem_o.dich_chu_de = cd.id and dem_o.dich_chuyen_de = ch.id), 0),
            'nhom', coalesce((
              select jsonb_agg(jsonb_build_object(
                'id', n.id, 'ten', n.ten, 'mo_ta', n.mo_ta, 'thu_tu', n.thu_tu, 'so', s.so, 'tang', s.tang,
                'co_ly_thuyet', (btrim(n.ly_thuyet) <> '' or n.ly_thuyet_file_url is not null),
                'tien_de', coalesce((select ds from td where td.nhom_id = n.id), '[]'::jsonb),
                'dang_cu', coalesce((select ds from cu_nhom where cu_nhom.k = n.id), '[]'::jsonb),
                'chua_gan', coalesce((select dn.n from dem_nhom dn where dn.dich_nhom = n.id), 0),
                -- độ khó TB nhóm = trung bình mức các dạng bài ĐÃ ĐẶT mức (dạng trống không tính, §1.5); so_co_muc để màn báo độ phủ
                'do_kho_tb', (select round(avg(x.muc_do)::numeric, 1) from dai_bdm_dang_bai x where x.nhom_id = n.id and x.muc_do is not null),
                'so_co_muc', (select count(x.muc_do) from dai_bdm_dang_bai x where x.nhom_id = n.id),
                -- MCQ của nhóm = cộng các dạng bài trong nhóm (08/12); pt_mcq null khi nhóm chưa có câu
                'so_cau', coalesce((select m.n from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'so_mcq', coalesce((select m.mcq from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'mcq_cho', coalesce((select m.mcq_cho from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'pt_mcq', (select round(100.0 * m.mcq / m.n)::int from dem_nhom_mcq m where m.nhom_id = n.id and m.n > 0),
                'dang_bai', coalesce((
                  select jsonb_agg(jsonb_build_object(
                    'id', d.id, 'ten', d.ten, 'mo_ta', d.mo_ta, 'thu_tu', d.thu_tu, 'so', d.so,
                    'co_ly_thuyet', (btrim(d.ly_thuyet) <> '' or d.ly_thuyet_file_url is not null),
                    'co_vi_du', (btrim(d.vi_du) <> '' or d.vi_du_file_url is not null),
                    'muc_do', d.muc_do, 'bac_toi_thieu', d.bac_toi_thieu,
                    'so_cau', coalesce((select dd.n from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'so_mcq', coalesce((select dd.mcq from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'mcq_cho', coalesce((select dd.mcq_cho from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'pt_mcq', (select round(100.0 * dd.mcq / dd.n)::int from dem_db dd where dd.dang_bai_id = d.id and dd.n > 0),
                    'dang_cu', coalesce((select ds from cu_db where cu_db.k = d.id), '[]'::jsonb)
                  ) order by d.so)
                  from (select d0.*, row_number() over (order by d0.thu_tu, d0.id) so
                          from dai_bdm_dang_bai d0 where d0.nhom_id = n.id) d), '[]'::jsonb)
              ) order by s.so)
              from dai_bdm_nhom n join _bdm_so_nhom(cd.id, ch.id) s on s.id = n.id), '[]'::jsonb)
          ) order by o.so)
          from (select o0.*, row_number() over (order by o0.thu_tu, o0.chuyen_de_id) so
                  from dai_bdm_o o0 where o0.chu_de_id = cd.id) o
          join dai_bdm_chuyen_de ch on ch.id = o.chuyen_de_id), '[]'::jsonb)
      ) order by cd.thu_tu, cd.id)
      from dai_bdm_chu_de cd where cd.khoi = p_khoi and (p_nhanh is null or cd.nhanh = p_nhanh)), '[]'::jsonb),
    'chuyen_de', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', ch.id, 'ten', ch.ten,
        'so_chu_de', coalesce((select n from so_cd where so_cd.chuyen_de_id = ch.id), 0),
        'khoi', (select coalesce(jsonb_agg(distinct cd.khoi), '[]'::jsonb)
                   from dai_bdm_o o join dai_bdm_chu_de cd on cd.id = o.chu_de_id where o.chuyen_de_id = ch.id)
      ) order by ch.ten)
      from dai_bdm_chuyen_de ch), '[]'::jsonb),
    'so_chu_de_theo_khoi', coalesce((
      select jsonb_object_agg(khoi, n) from (select khoi, count(*) n from dai_bdm_chu_de where p_nhanh is null or nhanh = p_nhanh group by khoi) x), '{}'::jsonb),
    'tong', jsonb_build_object(
      'dang_cu', (select cardinality(ds) from dc),
      'dang_cu_chua_gan', (select count(*) from chua_gan_khoi where chua_gan),
      'cau_dang_cu_chua_gan', (select count(*) from cg join chua_gan_khoi k on k.ma_dang = cg.ma_dang_cu where k.chua_gan),
      'cau', (select count(*) from cg join chua_gan_khoi k on k.ma_dang = cg.ma_dang_cu),
      'cau_chua_gan', (select count(*) from cg join chua_gan_khoi k on k.ma_dang = cg.ma_dang_cu where cg.dang_bai_id is null)
    )
  )
  where public.la_thanh_vien()   -- kiểm nhân sự 1 lần (thay RLS chạy từng dòng)
$function$;

CREATE OR REPLACE FUNCTION public.fn_khtn_bdm_cay(p_khoi text, p_nhanh text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with dem_db as materialized (
    select g.dang_bai_id, count(*) n,
           count(*) filter (where q.loai_cau = 'trac_nghiem' or f.da_duyet) mcq,
           count(*) filter (where q.loai_cau <> 'trac_nghiem' and f.da_duyet is false) mcq_cho
      from khtn_bdm_gan_cau g join khtn_cau_hoi q on q.ma_cau = g.ma_cau and q.xoa_at is null
      left join khtn_cau_form_tn f on f.ma_cau = q.ma_cau and f.xoa_at is null
     group by 1
  ),
  dem_nhom_mcq as materialized (
    select d.nhom_id, sum(dd.n)::bigint as n, sum(dd.mcq)::bigint as mcq, sum(dd.mcq_cho)::bigint as mcq_cho
      from khtn_bdm_dang_bai d join dem_db dd on dd.dang_bai_id = d.id group by 1),
  chua as materialized (   -- câu còn sống chưa phân, theo nhóm (dạng cũ = nhóm.ma_cu)
    select n.id nhom_id, n.chu_de_id, n.chuyen_de_id, count(*) n
      from khtn_cau_hoi q join khtn_bdm_nhom n on n.ma_cu = q.dang_chinh
     where q.xoa_at is null and not exists (select 1 from khtn_bdm_gan_cau g where g.ma_cau = q.ma_cau)
     group by 1, 2, 3
  ),
  so_cd as materialized (select o.chuyen_de_id, count(*) n from khtn_bdm_o o group by 1),
  td as materialized (select e.nhom_id, jsonb_agg(e.tien_de_nhom_id order by e.tien_de_nhom_id) ds from khtn_bdm_nhom_tien_de e group by 1),
  cho as materialized (   -- câu ở dạng chờ / dạng cũ không còn nhóm (chưa khớp) của khối
    select count(*) n from khtn_cau_hoi q join khtn_ban_do b on b.ma_dang = q.dang_chinh
     where b.khoi = p_khoi and q.xoa_at is null and not exists (select 1 from khtn_bdm_nhom n where n.ma_cu = q.dang_chinh)
  )
  select jsonb_build_object(
    'chu_de', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', cd.id, 'ten', cd.ten, 'thu_tu', cd.thu_tu, 'nhanh', 'khtn', 'so_ds', 0,
        'o', coalesce((
          select jsonb_agg(jsonb_build_object(
            'chuyen_de_id', ch.id, 'ten', ch.ten, 'mo_ta', ch.mo_ta, 'thu_tu', o.thu_tu, 'so', o.so,
            'so_chu_de', coalesce((select n from so_cd where so_cd.chuyen_de_id = ch.id), 0),
            'cung_co_o', coalesce((
              select jsonb_agg(jsonb_build_object('chu_de_id', c2.id, 'ten', c2.ten, 'khoi', c2.khoi) order by c2.khoi, c2.thu_tu)
                from khtn_bdm_o o3 join khtn_bdm_chu_de c2 on c2.id = o3.chu_de_id
               where o3.chuyen_de_id = ch.id and o3.chu_de_id <> cd.id), '[]'::jsonb),
            'dang_cu', '[]'::jsonb,
            'chua_gan', coalesce((select sum(x.n) from chua x where x.chu_de_id = cd.id and x.chuyen_de_id = ch.id), 0),
            'nhom', coalesce((
              select jsonb_agg(jsonb_build_object(
                'id', n.id, 'ten', n.ten, 'mo_ta', n.mo_ta, 'thu_tu', n.thu_tu, 'so', n.so, 'tang', 0,
                'co_ly_thuyet', (btrim(n.ly_thuyet) <> '' or n.ly_thuyet_file_url is not null),
                'tien_de', coalesce((select ds from td where td.nhom_id = n.id), '[]'::jsonb),
                'dang_cu', '[]'::jsonb,
                'chua_gan', coalesce((select x.n from chua x where x.nhom_id = n.id), 0),
                -- độ khó TB nhóm = trung bình mức các dạng bài ĐÃ ĐẶT mức (dạng trống không tính, §1.5); so_co_muc để màn báo độ phủ
                'do_kho_tb', (select round(avg(x.muc_do)::numeric, 1) from khtn_bdm_dang_bai x where x.nhom_id = n.id and x.muc_do is not null),
                'so_co_muc', (select count(x.muc_do) from khtn_bdm_dang_bai x where x.nhom_id = n.id),
                -- MCQ của nhóm = cộng các dạng bài trong nhóm (08/12); pt_mcq null khi nhóm chưa có câu
                'so_cau', coalesce((select m.n from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'so_mcq', coalesce((select m.mcq from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'mcq_cho', coalesce((select m.mcq_cho from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'pt_mcq', (select round(100.0 * m.mcq / m.n)::int from dem_nhom_mcq m where m.nhom_id = n.id and m.n > 0),
                'dang_bai', coalesce((
                  select jsonb_agg(jsonb_build_object(
                    'id', d.id, 'ten', d.ten, 'mo_ta', d.mo_ta, 'thu_tu', d.thu_tu, 'so', d.so,
                    'co_ly_thuyet', (btrim(d.ly_thuyet) <> '' or d.ly_thuyet_file_url is not null),
                    'co_vi_du', (btrim(d.vi_du) <> '' or d.vi_du_file_url is not null),
                    'muc_do', d.muc_do, 'bac_toi_thieu', d.bac_toi_thieu,
                    'so_cau', coalesce((select dd.n from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'so_mcq', coalesce((select dd.mcq from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'mcq_cho', coalesce((select dd.mcq_cho from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'pt_mcq', (select round(100.0 * dd.mcq / dd.n)::int from dem_db dd where dd.dang_bai_id = d.id and dd.n > 0),
                    'dang_cu', '[]'::jsonb
                  ) order by d.so)
                  from (select d0.*, row_number() over (order by d0.thu_tu, d0.id) so from khtn_bdm_dang_bai d0 where d0.nhom_id = n.id) d), '[]'::jsonb)
              ) order by n.so)
              from (select n0.*, row_number() over (order by n0.thu_tu, n0.id) so
                      from khtn_bdm_nhom n0 where n0.chu_de_id = cd.id and n0.chuyen_de_id = ch.id) n), '[]'::jsonb)
          ) order by o.so)
          from (select o0.*, row_number() over (order by o0.thu_tu, o0.chuyen_de_id) so from khtn_bdm_o o0 where o0.chu_de_id = cd.id) o
          join khtn_bdm_chuyen_de ch on ch.id = o.chuyen_de_id), '[]'::jsonb)
      ) order by cd.thu_tu, cd.id)
      from khtn_bdm_chu_de cd where cd.khoi = p_khoi), '[]'::jsonb),
    'chuyen_de', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', ch.id, 'ten', ch.ten,
        'so_chu_de', coalesce((select n from so_cd where so_cd.chuyen_de_id = ch.id), 0),
        'khoi', (select coalesce(jsonb_agg(distinct cd.khoi), '[]'::jsonb) from khtn_bdm_o o join khtn_bdm_chu_de cd on cd.id = o.chu_de_id where o.chuyen_de_id = ch.id)
      ) order by ch.ten)
      from khtn_bdm_chuyen_de ch), '[]'::jsonb),
    'so_chu_de_theo_khoi', coalesce((select jsonb_object_agg(khoi, n) from (select khoi, count(*) n from khtn_bdm_chu_de group by khoi) x), '{}'::jsonb),
    'tong', jsonb_build_object('dang_cu', 0, 'dang_cu_chua_gan', 0, 'cau_dang_cu_chua_gan', 0,
      'cau', (select count(*) from khtn_cau_hoi q join khtn_ban_do b on b.ma_dang = q.dang_chinh where b.khoi = p_khoi and q.xoa_at is null),
      'cau_chua_gan', (select coalesce(sum(x.n), 0) from chua x join khtn_bdm_chu_de cd on cd.id = x.chu_de_id where cd.khoi = p_khoi),
      'cau_chua_khop', (select n from cho))
  )
  where public.la_thanh_vien()   -- kiểm nhân sự 1 lần (thay RLS chạy từng dòng)
$function$;

CREATE OR REPLACE FUNCTION public.fn_vatly_bdm_cay(p_khoi text, p_nhanh text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with dem_db as materialized (
    select g.dang_bai_id, count(*) n,
           count(*) filter (where q.loai_cau = 'trac_nghiem' or f.da_duyet) mcq,
           count(*) filter (where q.loai_cau <> 'trac_nghiem' and f.da_duyet is false) mcq_cho
      from vatly_bdm_gan_cau g join vatly_cau_hoi q on q.ma_cau = g.ma_cau and q.xoa_at is null
      left join vatly_cau_form_tn f on f.ma_cau = q.ma_cau and f.xoa_at is null
     group by 1
  ),
  dem_nhom_mcq as materialized (
    select d.nhom_id, sum(dd.n)::bigint as n, sum(dd.mcq)::bigint as mcq, sum(dd.mcq_cho)::bigint as mcq_cho
      from vatly_bdm_dang_bai d join dem_db dd on dd.dang_bai_id = d.id group by 1),
  chua as materialized (   -- câu còn sống chưa phân, theo nhóm (dạng cũ = nhóm.ma_cu)
    select n.id nhom_id, n.chu_de_id, n.chuyen_de_id, count(*) n
      from vatly_cau_hoi q join vatly_bdm_nhom n on n.ma_cu = q.dang_chinh
     where q.xoa_at is null and not exists (select 1 from vatly_bdm_gan_cau g where g.ma_cau = q.ma_cau)
     group by 1, 2, 3
  ),
  so_cd as materialized (select o.chuyen_de_id, count(*) n from vatly_bdm_o o group by 1),
  td as materialized (select e.nhom_id, jsonb_agg(e.tien_de_nhom_id order by e.tien_de_nhom_id) ds from vatly_bdm_nhom_tien_de e group by 1),
  cho as materialized (   -- câu ở dạng chờ / dạng cũ không còn nhóm (chưa khớp) của khối
    select count(*) n from vatly_cau_hoi q join vatly_ban_do b on b.ma_dang = q.dang_chinh
     where b.khoi = p_khoi and q.xoa_at is null and not exists (select 1 from vatly_bdm_nhom n where n.ma_cu = q.dang_chinh)
  )
  select jsonb_build_object(
    'chu_de', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', cd.id, 'ten', cd.ten, 'thu_tu', cd.thu_tu, 'nhanh', 'vatly', 'so_ds', 0,
        'o', coalesce((
          select jsonb_agg(jsonb_build_object(
            'chuyen_de_id', ch.id, 'ten', ch.ten, 'mo_ta', ch.mo_ta, 'thu_tu', o.thu_tu, 'so', o.so,
            'so_chu_de', coalesce((select n from so_cd where so_cd.chuyen_de_id = ch.id), 0),
            'cung_co_o', coalesce((
              select jsonb_agg(jsonb_build_object('chu_de_id', c2.id, 'ten', c2.ten, 'khoi', c2.khoi) order by c2.khoi, c2.thu_tu)
                from vatly_bdm_o o3 join vatly_bdm_chu_de c2 on c2.id = o3.chu_de_id
               where o3.chuyen_de_id = ch.id and o3.chu_de_id <> cd.id), '[]'::jsonb),
            'dang_cu', '[]'::jsonb,
            'chua_gan', coalesce((select sum(x.n) from chua x where x.chu_de_id = cd.id and x.chuyen_de_id = ch.id), 0),
            'nhom', coalesce((
              select jsonb_agg(jsonb_build_object(
                'id', n.id, 'ten', n.ten, 'mo_ta', n.mo_ta, 'thu_tu', n.thu_tu, 'so', n.so, 'tang', 0,
                'co_ly_thuyet', (btrim(n.ly_thuyet) <> '' or n.ly_thuyet_file_url is not null),
                'tien_de', coalesce((select ds from td where td.nhom_id = n.id), '[]'::jsonb),
                'dang_cu', '[]'::jsonb,
                'chua_gan', coalesce((select x.n from chua x where x.nhom_id = n.id), 0),
                -- độ khó TB nhóm = trung bình mức các dạng bài ĐÃ ĐẶT mức (dạng trống không tính, §1.5); so_co_muc để màn báo độ phủ
                'do_kho_tb', (select round(avg(x.muc_do)::numeric, 1) from vatly_bdm_dang_bai x where x.nhom_id = n.id and x.muc_do is not null),
                'so_co_muc', (select count(x.muc_do) from vatly_bdm_dang_bai x where x.nhom_id = n.id),
                -- MCQ của nhóm = cộng các dạng bài trong nhóm (08/12); pt_mcq null khi nhóm chưa có câu
                'so_cau', coalesce((select m.n from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'so_mcq', coalesce((select m.mcq from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'mcq_cho', coalesce((select m.mcq_cho from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'pt_mcq', (select round(100.0 * m.mcq / m.n)::int from dem_nhom_mcq m where m.nhom_id = n.id and m.n > 0),
                'dang_bai', coalesce((
                  select jsonb_agg(jsonb_build_object(
                    'id', d.id, 'ten', d.ten, 'mo_ta', d.mo_ta, 'thu_tu', d.thu_tu, 'so', d.so,
                    'co_ly_thuyet', (btrim(d.ly_thuyet) <> '' or d.ly_thuyet_file_url is not null),
                    'co_vi_du', (btrim(d.vi_du) <> '' or d.vi_du_file_url is not null),
                    'muc_do', d.muc_do, 'bac_toi_thieu', d.bac_toi_thieu,
                    'so_cau', coalesce((select dd.n from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'so_mcq', coalesce((select dd.mcq from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'mcq_cho', coalesce((select dd.mcq_cho from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'pt_mcq', (select round(100.0 * dd.mcq / dd.n)::int from dem_db dd where dd.dang_bai_id = d.id and dd.n > 0),
                    'dang_cu', '[]'::jsonb
                  ) order by d.so)
                  from (select d0.*, row_number() over (order by d0.thu_tu, d0.id) so from vatly_bdm_dang_bai d0 where d0.nhom_id = n.id) d), '[]'::jsonb)
              ) order by n.so)
              from (select n0.*, row_number() over (order by n0.thu_tu, n0.id) so
                      from vatly_bdm_nhom n0 where n0.chu_de_id = cd.id and n0.chuyen_de_id = ch.id) n), '[]'::jsonb)
          ) order by o.so)
          from (select o0.*, row_number() over (order by o0.thu_tu, o0.chuyen_de_id) so from vatly_bdm_o o0 where o0.chu_de_id = cd.id) o
          join vatly_bdm_chuyen_de ch on ch.id = o.chuyen_de_id), '[]'::jsonb)
      ) order by cd.thu_tu, cd.id)
      from vatly_bdm_chu_de cd where cd.khoi = p_khoi), '[]'::jsonb),
    'chuyen_de', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', ch.id, 'ten', ch.ten,
        'so_chu_de', coalesce((select n from so_cd where so_cd.chuyen_de_id = ch.id), 0),
        'khoi', (select coalesce(jsonb_agg(distinct cd.khoi), '[]'::jsonb) from vatly_bdm_o o join vatly_bdm_chu_de cd on cd.id = o.chu_de_id where o.chuyen_de_id = ch.id)
      ) order by ch.ten)
      from vatly_bdm_chuyen_de ch), '[]'::jsonb),
    'so_chu_de_theo_khoi', coalesce((select jsonb_object_agg(khoi, n) from (select khoi, count(*) n from vatly_bdm_chu_de group by khoi) x), '{}'::jsonb),
    'tong', jsonb_build_object('dang_cu', 0, 'dang_cu_chua_gan', 0, 'cau_dang_cu_chua_gan', 0,
      'cau', (select count(*) from vatly_cau_hoi q join vatly_ban_do b on b.ma_dang = q.dang_chinh where b.khoi = p_khoi and q.xoa_at is null),
      'cau_chua_gan', (select coalesce(sum(x.n), 0) from chua x join vatly_bdm_chu_de cd on cd.id = x.chu_de_id where cd.khoi = p_khoi),
      'cau_chua_khop', (select n from cho))
  )
  where public.la_thanh_vien()   -- kiểm nhân sự 1 lần (thay RLS chạy từng dòng)
$function$;

CREATE OR REPLACE FUNCTION public.fn_hoahoc_bdm_cay(p_khoi text, p_nhanh text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with dem_db as materialized (
    select g.dang_bai_id, count(*) n,
           count(*) filter (where q.loai_cau = 'trac_nghiem' or f.da_duyet) mcq,
           count(*) filter (where q.loai_cau <> 'trac_nghiem' and f.da_duyet is false) mcq_cho
      from hoahoc_bdm_gan_cau g join hoahoc_cau_hoi q on q.ma_cau = g.ma_cau and q.xoa_at is null
      left join hoahoc_cau_form_tn f on f.ma_cau = q.ma_cau and f.xoa_at is null
     group by 1
  ),
  dem_nhom_mcq as materialized (
    select d.nhom_id, sum(dd.n)::bigint as n, sum(dd.mcq)::bigint as mcq, sum(dd.mcq_cho)::bigint as mcq_cho
      from hoahoc_bdm_dang_bai d join dem_db dd on dd.dang_bai_id = d.id group by 1),
  chua as materialized (   -- câu còn sống chưa phân, theo nhóm (dạng cũ = nhóm.ma_cu)
    select n.id nhom_id, n.chu_de_id, n.chuyen_de_id, count(*) n
      from hoahoc_cau_hoi q join hoahoc_bdm_nhom n on n.ma_cu = q.dang_chinh
     where q.xoa_at is null and not exists (select 1 from hoahoc_bdm_gan_cau g where g.ma_cau = q.ma_cau)
     group by 1, 2, 3
  ),
  so_cd as materialized (select o.chuyen_de_id, count(*) n from hoahoc_bdm_o o group by 1),
  td as materialized (select e.nhom_id, jsonb_agg(e.tien_de_nhom_id order by e.tien_de_nhom_id) ds from hoahoc_bdm_nhom_tien_de e group by 1),
  cho as materialized (   -- câu ở dạng chờ / dạng cũ không còn nhóm (chưa khớp) của khối
    select count(*) n from hoahoc_cau_hoi q join hoahoc_ban_do b on b.ma_dang = q.dang_chinh
     where b.khoi = p_khoi and q.xoa_at is null and not exists (select 1 from hoahoc_bdm_nhom n where n.ma_cu = q.dang_chinh)
  )
  select jsonb_build_object(
    'chu_de', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', cd.id, 'ten', cd.ten, 'thu_tu', cd.thu_tu, 'nhanh', 'hoahoc', 'so_ds', 0,
        'o', coalesce((
          select jsonb_agg(jsonb_build_object(
            'chuyen_de_id', ch.id, 'ten', ch.ten, 'mo_ta', ch.mo_ta, 'thu_tu', o.thu_tu, 'so', o.so,
            'so_chu_de', coalesce((select n from so_cd where so_cd.chuyen_de_id = ch.id), 0),
            'cung_co_o', coalesce((
              select jsonb_agg(jsonb_build_object('chu_de_id', c2.id, 'ten', c2.ten, 'khoi', c2.khoi) order by c2.khoi, c2.thu_tu)
                from hoahoc_bdm_o o3 join hoahoc_bdm_chu_de c2 on c2.id = o3.chu_de_id
               where o3.chuyen_de_id = ch.id and o3.chu_de_id <> cd.id), '[]'::jsonb),
            'dang_cu', '[]'::jsonb,
            'chua_gan', coalesce((select sum(x.n) from chua x where x.chu_de_id = cd.id and x.chuyen_de_id = ch.id), 0),
            'nhom', coalesce((
              select jsonb_agg(jsonb_build_object(
                'id', n.id, 'ten', n.ten, 'mo_ta', n.mo_ta, 'thu_tu', n.thu_tu, 'so', n.so, 'tang', 0,
                'co_ly_thuyet', (btrim(n.ly_thuyet) <> '' or n.ly_thuyet_file_url is not null),
                'tien_de', coalesce((select ds from td where td.nhom_id = n.id), '[]'::jsonb),
                'dang_cu', '[]'::jsonb,
                'chua_gan', coalesce((select x.n from chua x where x.nhom_id = n.id), 0),
                -- độ khó TB nhóm = trung bình mức các dạng bài ĐÃ ĐẶT mức (dạng trống không tính, §1.5); so_co_muc để màn báo độ phủ
                'do_kho_tb', (select round(avg(x.muc_do)::numeric, 1) from hoahoc_bdm_dang_bai x where x.nhom_id = n.id and x.muc_do is not null),
                'so_co_muc', (select count(x.muc_do) from hoahoc_bdm_dang_bai x where x.nhom_id = n.id),
                -- MCQ của nhóm = cộng các dạng bài trong nhóm (08/12); pt_mcq null khi nhóm chưa có câu
                'so_cau', coalesce((select m.n from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'so_mcq', coalesce((select m.mcq from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'mcq_cho', coalesce((select m.mcq_cho from dem_nhom_mcq m where m.nhom_id = n.id), 0),
                'pt_mcq', (select round(100.0 * m.mcq / m.n)::int from dem_nhom_mcq m where m.nhom_id = n.id and m.n > 0),
                'dang_bai', coalesce((
                  select jsonb_agg(jsonb_build_object(
                    'id', d.id, 'ten', d.ten, 'mo_ta', d.mo_ta, 'thu_tu', d.thu_tu, 'so', d.so,
                    'co_ly_thuyet', (btrim(d.ly_thuyet) <> '' or d.ly_thuyet_file_url is not null),
                    'co_vi_du', (btrim(d.vi_du) <> '' or d.vi_du_file_url is not null),
                    'muc_do', d.muc_do, 'bac_toi_thieu', d.bac_toi_thieu,
                    'so_cau', coalesce((select dd.n from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'so_mcq', coalesce((select dd.mcq from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'mcq_cho', coalesce((select dd.mcq_cho from dem_db dd where dd.dang_bai_id = d.id), 0),
                    'pt_mcq', (select round(100.0 * dd.mcq / dd.n)::int from dem_db dd where dd.dang_bai_id = d.id and dd.n > 0),
                    'dang_cu', '[]'::jsonb
                  ) order by d.so)
                  from (select d0.*, row_number() over (order by d0.thu_tu, d0.id) so from hoahoc_bdm_dang_bai d0 where d0.nhom_id = n.id) d), '[]'::jsonb)
              ) order by n.so)
              from (select n0.*, row_number() over (order by n0.thu_tu, n0.id) so
                      from hoahoc_bdm_nhom n0 where n0.chu_de_id = cd.id and n0.chuyen_de_id = ch.id) n), '[]'::jsonb)
          ) order by o.so)
          from (select o0.*, row_number() over (order by o0.thu_tu, o0.chuyen_de_id) so from hoahoc_bdm_o o0 where o0.chu_de_id = cd.id) o
          join hoahoc_bdm_chuyen_de ch on ch.id = o.chuyen_de_id), '[]'::jsonb)
      ) order by cd.thu_tu, cd.id)
      from hoahoc_bdm_chu_de cd where cd.khoi = p_khoi), '[]'::jsonb),
    'chuyen_de', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', ch.id, 'ten', ch.ten,
        'so_chu_de', coalesce((select n from so_cd where so_cd.chuyen_de_id = ch.id), 0),
        'khoi', (select coalesce(jsonb_agg(distinct cd.khoi), '[]'::jsonb) from hoahoc_bdm_o o join hoahoc_bdm_chu_de cd on cd.id = o.chu_de_id where o.chuyen_de_id = ch.id)
      ) order by ch.ten)
      from hoahoc_bdm_chuyen_de ch), '[]'::jsonb),
    'so_chu_de_theo_khoi', coalesce((select jsonb_object_agg(khoi, n) from (select khoi, count(*) n from hoahoc_bdm_chu_de group by khoi) x), '{}'::jsonb),
    'tong', jsonb_build_object('dang_cu', 0, 'dang_cu_chua_gan', 0, 'cau_dang_cu_chua_gan', 0,
      'cau', (select count(*) from hoahoc_cau_hoi q join hoahoc_ban_do b on b.ma_dang = q.dang_chinh where b.khoi = p_khoi and q.xoa_at is null),
      'cau_chua_gan', (select coalesce(sum(x.n), 0) from chua x join hoahoc_bdm_chu_de cd on cd.id = x.chu_de_id where cd.khoi = p_khoi),
      'cau_chua_khop', (select n from cho))
  )
  where public.la_thanh_vien()   -- kiểm nhân sự 1 lần (thay RLS chạy từng dòng)
$function$;

drop trigger if exists trg_bdm_cay_ban on public.dai_cau_form_tn;
create constraint trigger trg_bdm_cay_ban after insert or delete or update of da_duyet, xoa_at on public.dai_cau_form_tn
  deferrable initially deferred for each row execute function public._trg_bdm_cay_ban();
drop trigger if exists trg_bdm_cay_ban on public.hgt_cau_form_tn;
create constraint trigger trg_bdm_cay_ban after insert or delete or update of da_duyet, xoa_at on public.hgt_cau_form_tn
  deferrable initially deferred for each row execute function public._trg_bdm_cay_ban();

select nextval('public.dai_bdm_cay_ban_seq');

