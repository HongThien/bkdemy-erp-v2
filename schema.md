# Schema (public) — auto-generated, KHÔNG sửa tay

> Sinh bởi `npm run schema` từ DB live (read-only). Nguồn chuẩn = DB.

> ## ⚠️ ĐIỂM MÙ ĐỌC DỮ LIỆU — `16` BẢNG
> Role `claude_build` **không sở hữu** và **không có `bypassrls`** với: `giai_thuong` · `giai_thuong_lop_thang` · `hinh_giao_trinh` · `hinh_gt_bai` · `hinh_gt_buoi` · `sk_checkin` · `sk_dang_ky` · `sk_dang_ky_log` · `sk_luot` · `sk_nguoi_choi` · `sk_phan_cong` · `sk_phan_cong_log` · `sk_phong` · `sk_su_kien` · `sk_xu` · `thong_bao_hs`
> Các bảng này bật RLS với policy `to authenticated`, nên `SELECT` từ script/CLI trả **0 dòng,
> im lặng, không lỗi**. ⚠ **"0 dòng" ở đây KHÔNG phải bằng chứng bảng rỗng** — muốn biết số thật
> phải xem qua Supabase dashboard hoặc app. Sửa dứt điểm: `alter role ... bypassrls`,
> hoặc chuyển sở hữu bảng về cùng role với các bảng còn lại.

666 bảng · 44 view · 0 enum · 543 trigger · 2286 function

## _app_secrets

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| name | text |  |  | PK |  |
| value | text |  |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## _migrations

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ten | text |  |  | PK |  |
| bam | text |  |  |  |  |
| ap_luc | timestamp with time zone |  | now() |  |  |

## _tt_mapping

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| kho | text |  |  | PK |  |
| loai | text |  |  | PK |  |
| ma_cu | text |  |  | PK |  |
| ma_moi | text |  |  |  |  |

## ai_bang_gia

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| model | text |  |  | PK |  |
| vao | numeric |  |  |  |  |
| ra | numeric |  |  |  |  |
| ghi_5m | numeric |  |  |  |  |
| ghi_1h | numeric |  |  |  |  |
| doc_cache | numeric |  |  |  |  |
| ghi_chu | text |  | ''::text |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## ai_cau_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | integer |  | 1 | PK |  |
| vnd_moi_usd | numeric |  |  |  |  |
| model_mac_dinh | text |  |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## ai_luot_dung

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| kenh | text |  |  |  | `phien` · `tro_ly` · `hoi_dap` · `danh_gia` · `cham_btvn` · `claude_code` |
| nguon_id | text |  |  |  |  |
| at | timestamp with time zone |  |  |  |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| mon | text | Y |  |  |  |
| khoi | text | Y |  |  |  |
| loai_viec | text |  |  |  |  |
| phien_id | uuid | Y |  |  |  |
| model | text | Y |  |  |  |
| vao | bigint |  | 0 |  |  |
| ghi_5m | bigint |  | 0 |  |  |
| ghi_1h | bigint |  | 0 |  |  |
| doc_cache | bigint |  | 0 |  |  |
| ra | bigint |  | 0 |  |  |
| cost_cli_usd | numeric | Y |  |  |  |
| thue_bao | boolean |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## anh_ban_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  | ('EG'::text \|\| lpad((nextval('anh_dang_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ma_chu_de | text |  |  |  |  |
| ten_chu_de | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ten_chuyen_de | text |  |  |  |  |
| ten_dang | text |  |  |  |  |
| muc_do | smallint |  |  |  |  |
| bac_toi_thieu | text |  |  | FK→lop_bac.ma |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| ma_hien_thi | text | Y |  |  |  |
| day_o | text | Y |  |  |  |
| vi_du | text | Y |  |  |  |
| thu_tu | smallint | Y |  |  |  |

## anh_cau_hoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('EC'::text \|\| lpad((nextval('anh_cau_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| dang_chinh | text |  |  | FK→anh_ban_do.ma_dang |  |
| loai_cau | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| nguon | text |  | 'le'::text |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| parent_ma_cau | text | Y |  | FK→anh_cau_hoi.ma_cau |  |
| clone_method | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| ma_cum | text | Y |  |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| giai_method | text | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| dap_an_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| ai_de_xuat_at | timestamp with time zone | Y |  |  |  |
| kiem_may | text | Y |  |  | `khop` · `nghi` · `khong_kiem_duoc` |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| kiem_may_boi | text | Y |  |  | `mcq-auto` · `claude_code` · `nguoi` |
| kiem_may_ghi | text | Y |  |  |  |
| duyet_nguon | text | Y |  |  | `nguoi` · `may` · `ai` |
| dang_ai_de_xuat | text | Y |  |  |  |
| kiem_may_lo | uuid | Y |  | FK→kho_kiem_lo.id |  |
| kho_chuan | boolean | Y | _kho_cau_chuan(da_duyet, kiem_may, created_at, giai_method) |  |  |
| ten_de_goc | text | Y |  |  |  |
| ngu_lieu | text | Y |  | FK→anh_ngu_lieu.ma_ngu_lieu |  |
| thu_tu_trong_ngu_lieu | smallint | Y |  |  |  |
| dang_de | text |  |  |  | `phat_am` · `trong_am` · `hoan_thanh_cau` · `dien_thong_bao` · `sap_xep_doan` · `cau_chu_de` · `dien_doan_van` · `cau_gan_nghia` · `viet_cau_goi_y` · `bien_bao` · `doc_hieu` · `dien_cau_doan` · `dong_trai_nghia` · `ket_hop_cau` · `nghe` · `dien_tu` · `chia_dong_tu` · `word_form` · `viet_lai_cau` · `sap_xep_tu` · `viet_cau` |
| unit_sgk | text | Y |  |  |  |

## anh_dang_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→anh_ban_do.ma_dang |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |

## anh_ngu_lieu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_ngu_lieu | text |  | ('EL'::text \|\| lpad((nextval('anh_ngu_lieu_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| loai | text |  |  |  | `doan_van` · `thong_bao` · `bien_bao` · `tin_nhan` · `hoi_thoai` · `bai_nghe` |
| tieu_de | text | Y |  |  |  |
| noi_dung | text |  | ''::text |  |  |
| anh | text | Y |  |  |  |
| am_thanh | text | Y |  |  |  |
| transcript | text | Y |  |  |  |
| nguon | text |  | 'le'::text |  |  |
| ten_de_goc | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |

## bai_cau_bao_loi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| ma_cau | text |  |  |  |  |
| bai_test_cau_id | uuid | Y |  | FK→bai_test_cau.id |  |
| ly_do | text |  |  |  | `thieu_du_kien` · `hinh_loi` · `cong_thuc_loi` · `dap_an_sai` · `loi_giai_sai` · `khac` · `trinh_bay` · `tinh_sai` · `sai_de` · `sai_dang` |
| ghi_chu | text | Y |  |  |  |
| trang_thai | text |  | 'moi'::text |  | `moi` · `da_xu_ly` · `khong_loi` |
| xu_ly_boi | uuid | Y |  |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| xu_ly_ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| nguon | text |  | 'hs'::text |  | `hs` · `nhan_su` · `phien` |
| kho | text | Y |  |  |  |
| khoi | text | Y |  |  |  |
| hanh_dong | text | Y |  |  | `sua` · `xoa` · `khong_loi` |
| ghi_spec_at | timestamp with time zone | Y |  |  |  |

## bai_lam

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_test_id | uuid |  |  | FK→bai_test.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| trang_thai | text |  | 'dang_lam'::text |  | `dang_lam` · `da_nop` |
| bat_dau_at | timestamp with time zone |  | now() |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| bien_the | smallint |  | 1 |  |  |
| nhap_thay_boi | uuid | Y |  |  |  |
| nhap_thay_at | timestamp with time zone | Y |  |  |  |

## bai_lam_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_lam_id | uuid |  |  | FK→bai_lam.id |  |
| bai_test_cau_id | uuid |  |  | FK→bai_test_cau.id |  |
| dap_an_hs | jsonb | Y |  |  |  |
| verdict | text | Y |  |  | `correct` · `partial` · `wrong` |
| diem | numeric | Y |  |  |  |
| cham_boi | text | Y |  |  | `exact` · `cache` · `manual` |
| cham_at | timestamp with time zone |  | now() |  |  |

## bai_lam_cau_sua_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_lam_cau_id | uuid |  |  | FK→bai_lam_cau.id |  |
| verdict_cu | text | Y |  |  |  |
| verdict_moi | text |  |  |  |  |
| diem_cu | numeric | Y |  |  |  |
| diem_moi | numeric | Y |  |  |  |
| cham_boi_cu | text | Y |  |  |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| nguoi | uuid | Y |  |  |  |
| ly_do | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## bai_lam_goi_y

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_lam_id | uuid |  |  | FK→bai_lam.id |  |
| bai_test_cau_id | uuid |  |  | FK→bai_test_cau.id |  |
| xem_at | timestamp with time zone |  | now() |  |  |

## bai_test

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nguon_tai_lieu_id | uuid | Y |  | FK→tai_lieu.id |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| ngay | date |  |  |  |  |
| loai | text |  |  |  | `et` · `btvn` · `giao_trinh` · `de_thi` · `tu_luyen` · `bo_tro` · `bo_tro_test` · `retest` · `htd_luyen` · `htd_test` · `bu_luyen` · `bu_test` · `on_thi_luyen` · `thi_thu` |
| mon | text |  |  |  |  |
| trang_thai | text |  | 'mo'::text |  | `mo` · `dong` |
| mo_at | timestamp with time zone |  | now() |  |  |
| dong_at | timestamp with time zone | Y |  |  |  |
| deadline | timestamp with time zone | Y |  |  |  |
| khoa_reveal | boolean |  | false |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| so_cau | integer |  | 0 |  |  |
| co_nhieu_ma_de | boolean |  | false |  |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| buoi_hoc_id | uuid | Y |  | FK→buoi_hoc.id |  |
| in_giay_at | timestamp with time zone | Y |  |  |  |
| thoi_gian_phut | integer | Y |  |  |  |
| thu_thach | boolean |  | false |  |  |
| luyen_yeu | boolean |  | false |  |  |
| cau_hinh_in | jsonb | Y |  |  |  |
| luyen_de | text | Y |  |  | `tren_lop` · `btvn` |

## bai_test_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_test_id | uuid |  |  | FK→bai_test.id |  |
| thu_tu | integer |  |  |  |  |
| ma_cau | text | Y |  |  |  |
| loai_cau | text |  |  |  |  |
| noi_dung | text | Y |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an_key | jsonb | Y |  |  |  |
| diem | numeric |  | 1 |  |  |
| loi_giai | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| ma_dang | text | Y |  |  |  |
| ly_thuyet | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| bien_the | smallint |  | 1 |  |  |
| ma_cum | text | Y |  |  |  |
| form_tn_id | uuid | Y |  | FK→dai_cau_form_tn.id |  |
| lua_chon_rule | text[] | Y |  |  |  |
| dien | jsonb | Y |  |  |  |
| form_dien_id | uuid | Y |  | FK→hinh_form_dien.id |  |
| o_rule | jsonb | Y |  |  |  |
| phan | text | Y |  |  |  |
| form_tn_hgt_id | uuid | Y |  | FK→hgt_cau_form_tn.id |  |
| kieu_nhap | text | Y |  |  |  |
| ngu_lieu | jsonb | Y |  |  |  |
| ma_dang_cu | text | Y |  |  |  |

## bai_test_cau_phat_hanh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bai_test_cau_id | uuid |  |  | PK FK→bai_test_cau.id |  |
| bai_test_id | uuid |  |  | FK→bai_test.id |  |
| mo_at | timestamp with time zone |  | now() |  |  |
| mo_by | uuid | Y |  | FK→nhan_su.id |  |
| dong_at | timestamp with time zone | Y |  |  |  |
| dong_by | uuid | Y |  | FK→nhan_su.id |  |

## bai_test_cau_phat_hanh_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_test_cau_id | uuid |  |  |  |  |
| bai_test_id | uuid |  |  | FK→bai_test.id |  |
| su_kien | text |  |  |  | `mo` · `dong` · `mo_lai` |
| actor_nhan_su | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |

## bai_test_cham_lai_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_test_cau_id | uuid |  |  | FK→bai_test_cau.id |  |
| key_cu | jsonb | Y |  |  |  |
| key_moi | jsonb | Y |  |  |  |
| so_bai | integer |  | 0 |  |  |
| sai_thanh_dung | integer |  | 0 |  |  |
| dung_thanh_sai | integer |  | 0 |  |  |
| ly_do | text | Y |  |  |  |
| nguoi | uuid | Y |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## bai_test_dang_phat_hanh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bai_test_id | uuid |  |  | PK FK→bai_test.id |  |
| ma_dang | text |  |  | PK |  |
| phat_hanh_at | timestamp with time zone |  | now() |  |  |
| phat_hanh_by | uuid | Y |  | FK→nhan_su.id |  |
| ma_dang_cu | text | Y |  |  |  |

## bai_test_report

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_lam_cau_id | uuid |  |  | FK→bai_lam_cau.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| y_kien | text | Y |  |  |  |
| trang_thai | text |  | 'moi'::text |  | `moi` · `dung` · `sai` |
| duyet_boi | uuid | Y |  |  |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| nguon | text |  | 'hs_bao_sai'::text |  | `hs_bao_sai` · `ai_de_xuat` |

## ban_be_loi_moi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nguoi_gui | uuid |  |  | FK→hoc_sinh.id |  |
| nguoi_nhan | uuid |  |  | FK→hoc_sinh.id |  |
| trang_thai | text |  |  |  | `cho` · `dong_y` · `de_sau` · `huy` |
| gui_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## ban_qua_quay

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| giai | smallint |  |  | PK |  |
| dan | text |  |  | PK | `thuong` · `bomto` · `nay` · `xuyen` · `chum` · `cuu` · `chuoi` · `saobang` · `lua` · `set` |
| trong_so | integer |  |  |  |  |

## bang_khong_bu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_hs_id | uuid |  |  | FK→buoi_hoc_hs.id |  |
| loai | text |  |  |  | `khong_can_bu` · `khong_xep_duoc` |
| ly_do | text | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## bao_cao_chuyen_mon_tuan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tuan | date |  |  |  |  |
| mon | text |  |  |  |  |
| trang_thai | text |  | 'nhap'::text |  | `nhap` · `da_chot` |
| tong | jsonb | Y |  |  |  |
| bao_cao_ids | uuid[] |  | '{}'::uuid[] |  |  |
| nhan_xet | text |  | ''::text |  |  |
| chot_boi | uuid | Y |  | FK→nhan_su.id |  |
| chot_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## bao_cao_chuyen_mon_tuan_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| bao_cao_id | uuid |  |  | FK→bao_cao_chuyen_mon_tuan.id |  |
| tu | text | Y |  |  |  |
| den | text |  |  |  |  |
| nguoi | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## bao_cao_ph

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| thang | text |  |  | PK |  |
| thai_do | text | Y |  |  |  |
| kien_thuc_ky_nang | text | Y |  |  |  |
| ket_luan | text | Y |  |  |  |
| updated_by | uuid | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ket_luan_muc | text | Y |  |  |  |
| muc_tieu | text | Y |  |  |  |
| muc_kien_thuc | smallint | Y |  |  |  |
| muc_thai_do | smallint | Y |  |  |  |
| nl_band | text | Y |  |  | `S-` · `S` · `S+` · `A-` · `A` · `A+` · `B-` · `B` · `B+` · `C-` · `C` · `C+` · `D-` · `D` · `D+` |
| nl_diem | numeric | Y |  |  |  |
| nl_sai_so | numeric | Y |  |  |  |
| cs_thai_do | smallint | Y |  |  |  |
| cs_tap_trung | smallint | Y |  |  |  |
| cs_tiep_thu | smallint | Y |  |  |  |
| cs_tu_duy | smallint | Y |  |  |  |
| cs_ky_nang | smallint | Y |  |  |  |
| cs_van_dung | smallint | Y |  |  |  |
| cs_vuot_kho | smallint | Y |  |  |  |
| cong_bo_at | timestamp with time zone | Y |  |  |  |
| anh_bao_cao_url | text | Y |  |  |  |

## bao_cao_ph_ky

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| ky_id | uuid |  |  | PK FK→ky_hoc.id |  |
| diem_du_doan | numeric(4,2) | Y |  |  |  |
| sai_so | numeric(4,2) | Y |  |  |  |
| nhan_xet | text | Y |  |  |  |
| snapshot | jsonb | Y |  |  |  |
| cong_bo_at | timestamp with time zone | Y |  |  |  |
| cong_bo_boi | uuid | Y |  |  |  |
| updated_by | uuid | Y | jwt_uid() |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ke_hoach | text | Y |  |  |  |
| nx_chon | jsonb |  | '{}'::jsonb |  |  |
| kh_chon | jsonb |  | '[]'::jsonb |  |  |
| nx_them | jsonb |  | '{}'::jsonb |  |  |
| ket_luan_muc | text | Y |  |  | `rat_tot` · `dat_yeu_cau` · `tien_bo` · `cai_thien_thai_do` · `cai_thien_kien_thuc` · `van_de_thai_do` · `van_de_kien_thuc` |
| ket_luan | text | Y |  |  |  |

## bao_cao_ph_ky_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('bao_cao_ph_ky_log_id_seq'::regclass) | PK |  |
| hoc_sinh_id | uuid |  |  |  |  |
| mon | text |  |  |  |  |
| ky_id | uuid |  |  |  |  |
| hanh_dong | text |  |  |  | `them` · `sua` · `cong_bo` · `mo_lai` · `xoa` |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## bao_cao_ph_preset

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| truc | text |  |  |  | `kien_thuc` · `thai_do` |
| muc | integer |  |  |  |  |
| noi_dung | text |  |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## bao_cao_tuan_khoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tuan | date |  |  |  |  |
| nguoi_bao_cao | uuid |  |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'nhap'::text |  | `nhap` · `da_nop` · `tra_lai` · `da_duyet` |
| o | jsonb |  | '[]'::jsonb |  |  |
| so | jsonb | Y |  |  |  |
| ca_nhan | jsonb |  | '[]'::jsonb |  |  |
| tu_viet | jsonb |  | '{}'::jsonb |  |  |
| phien_ban | integer |  | 1 |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| tre | boolean | Y |  |  |  |
| xu_ly_boi | uuid | Y |  | FK→nhan_su.id |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| tra_lai_ly_do | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## bao_cao_tuan_khoi_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| bao_cao_id | uuid |  |  | FK→bao_cao_tuan_khoi.id |  |
| tu | text | Y |  |  |  |
| den | text |  |  |  |  |
| nguoi | uuid | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## bao_loi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mo_ta | text |  |  |  |  |
| route | text | Y |  |  |  |
| context | jsonb | Y |  |  |  |
| anh_url | text | Y |  |  |  |
| trang_thai | text |  | 'moi'::text |  | `moi` · `cho_fix` · `tu_choi` · `tu_lam` · `da_fix` · `xong` · `tra_lai` |
| ghi_chu_duyet | text | Y |  |  |  |
| fix_note | text | Y |  |  |  |
| branch | text | Y |  |  |  |
| pr_url | text | Y |  |  |  |
| commit_sha | text | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| loai | text |  | 'bug'::text |  | `bug` · `yeu_cau` |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| tra_loi | text | Y |  |  |  |
| tra_loi_at | timestamp with time zone | Y |  |  |  |
| tra_loi_boi | uuid | Y |  |  |  |
| tra_loi_doc_at | timestamp with time zone | Y |  |  |  |

## bao_loi_hs_nhan_thu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| them_at | timestamp with time zone |  | now() |  |  |

## bao_loi_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bao_loi_id | uuid |  |  | FK→bao_loi.id |  |
| trang_thai_cu | text | Y |  |  |  |
| trang_thai_moi | text | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## bao_loi_tra_loi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bao_loi_id | uuid |  |  | FK→bao_loi.id |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| noi_dung | text |  |  |  |  |
| created_at | timestamp with time zone |  | clock_timestamp() |  |  |

## bc_ky_dm_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('bc_ky_dm_log_id_seq'::regclass) | PK |  |
| bang | text |  |  |  |  |
| ma | text |  |  |  |  |
| hanh_dong | text |  |  |  | `them` · `sua` |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## bc_ky_kh_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  | ('KHM'::text \|\| lpad((nextval('bc_ky_kh_mau_seq'::regclass))::text, 3, '0'::text)) | PK |  |
| muc_ma | text | Y |  | FK→bc_ky_nx_muc.ma |  |
| noi_dung | text |  |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| updated_by | uuid | Y | jwt_uid() |  |  |

## bc_ky_nx_lua_chon

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  | ('NXL'::text \|\| lpad((nextval('bc_ky_nx_lua_chon_seq'::regclass))::text, 4, '0'::text)) | PK |  |
| muc_ma | text |  |  | FK→bc_ky_nx_muc.ma |  |
| muc_do | text |  |  |  | `tot` · `on` · `chua_tot` |
| noi_dung | text |  |  |  |  |
| khoa_goi_y | text | Y |  |  | `top` · `that_thuong` · `khong_lam` · `nop_muon` · `khong_nghiem_tuc` |
| thu_tu | integer |  | 0 |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| updated_by | uuid | Y | jwt_uid() |  |  |

## bc_ky_nx_muc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  | ('NXM'::text \|\| lpad((nextval('bc_ky_nx_muc_seq'::regclass))::text, 3, '0'::text)) | PK |  |
| cha | text | Y |  | FK→bc_ky_nx_muc.ma |  |
| ten | text |  |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| goi_y | text | Y |  |  | `btvn` · `can_than` · `tien_bo_diem` |
| nguong_tot | numeric | Y |  |  |  |
| nguong_chua_tot | numeric | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| updated_by | uuid | Y | jwt_uid() |  |  |

## bc_ky_so_lieu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| ky_id | uuid |  |  | PK FK→ky_hoc.id |  |
| du_lieu | jsonb |  |  |  |  |
| chot_at | timestamp with time zone |  | now() |  |  |
| chot_boi | uuid | Y | jwt_uid() |  |  |

## bc_ky_so_lieu_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('bc_ky_so_lieu_log_id_seq'::regclass) | PK |  |
| hoc_sinh_id | uuid |  |  |  |  |
| mon | text |  |  |  |  |
| ky_id | uuid |  |  |  |  |
| du_lieu_cu | jsonb |  |  |  |  |
| chot_at_cu | timestamp with time zone |  |  |  |  |
| chot_boi_cu | uuid | Y |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## bctk_so_hien_tai_o

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| khoi | text |  |  | PK |  |
| tuan | date |  |  |  |  |
| tong | jsonb |  |  |  |  |
| tinh_at | timestamp with time zone |  | now() |  |  |

## bctk_so_tuan_o

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| mon | text |  |  | PK |  |
| khoi | text |  |  | PK |  |
| tong | jsonb |  |  |  |  |
| phien_ban | integer |  |  |  |  |
| tinh_at | timestamp with time zone |  | now() |  |  |

## bdm_ds_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| kho | text |  |  | PK | `dai` · `hgt` |
| ma_cau | text |  |  | PK |  |
| chu_de_id | text |  |  | FK→dai_bdm_chu_de.id |  |
| chac | text |  | 'vua'::text |  | `cao` · `vua` |
| ly_do | text |  | ''::text |  |  |
| chu_de_id_2 | text | Y |  | FK→dai_bdm_chu_de.id |  |
| ly_do_2 | text | Y |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| at | timestamp with time zone |  | now() |  |  |

## bdm_ma_cum_luu_20261029

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK |  |
| ma_cum | text |  |  |  |  |
| luu_at | timestamp with time zone |  | now() |  |  |

## bo_tro_chot_tuan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tuan | date |  |  |  |  |
| mon | text |  |  |  |  |
| chot_at | timestamp with time zone |  | now() |  |  |
| chot_boi | uuid | Y |  |  |  |
| so_diem_thap | integer |  | 0 |  |  |
| so_theo_doi | integer |  | 0 |  |  |

## bo_tro_chot_tuan_hs

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| chot_id | uuid |  |  | PK FK→bo_tro_chot_tuan.id |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| loai | text |  |  | PK | `diem_thap` · `theo_doi` |
| lop | text | Y |  |  |  |
| khoi | text | Y |  |  |  |
| ly_do | text[] |  | '{}'::text[] |  |  |
| kenh | text[] |  | '{}'::text[] |  |  |
| uu_tien | integer |  | 0 |  |  |
| du_lieu | jsonb |  | '{}'::jsonb |  |  |

## bo_tro_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| nhom | jsonb |  | '[]'::jsonb |  |  |
| muc | smallint |  | 2 |  |  |
| uu_tien | smallint |  | 2 |  |  |
| ghi_chu | text |  | ''::text |  |  |
| trang_thai | text |  | 'nhap'::text |  | `nhap` · `cho_duyet` · `da_duyet` · `tra_lai` · `huy` |
| ly_do_tra | text | Y |  |  |  |
| case_id | uuid | Y |  | FK→bo_tro_yeu.id |  |
| so_dang | integer | Y |  |  |  |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| gui_boi | uuid | Y |  | FK→nhan_su.id |  |
| gui_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| dong_at | timestamp with time zone | Y |  |  |  |
| dong_kieu | text | Y |  |  | `xong` · `huy` · `luat_cu` |
| dong_boi | uuid | Y |  |  |  |
| dong_ly_do | text | Y |  |  |  |

## bo_tro_de_xuat_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('bo_tro_de_xuat_log_id_seq'::regclass) | PK |  |
| de_xuat_id | uuid |  |  | FK→bo_tro_de_xuat.id |  |
| actor | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |
| tt_cu | text | Y |  |  |  |
| tt_moi | text |  |  |  |  |
| du_lieu | jsonb |  | '{}'::jsonb |  |  |

## bo_tro_duoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| nguon | text |  | 'thu_cong'::text |  |  |
| ly_do | text | Y |  |  |  |
| trang_thai | text |  | 'can_duoi'::text |  |  |
| actor | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| hoan_thanh_at | timestamp with time zone | Y |  |  |  |
| so_buoi_du_kien | integer | Y |  |  |  |
| dang_duyet_at | timestamp with time zone | Y |  |  |  |
| dang_duyet_boi | uuid | Y |  | FK→nhan_su.id |  |

## bo_tro_duoi_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bo_tro_duoi_id | uuid |  |  | FK→bo_tro_duoi.id |  |
| ma_dang | text |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| day_buoi_id | uuid | Y |  | FK→buoi_hoc.id |  |
| day_at | timestamp with time zone | Y |  |  |  |
| ma_dang_cu | text | Y |  |  |  |

## bo_tro_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| mon | text |  | 'Toán'::text |  |  |
| ly_do | text |  |  |  |  |
| muc | smallint |  |  |  |  |
| uu_tien | smallint |  | 2 |  |  |
| trang_thai | text |  | 'dang_xu'::text |  | `dang_xu` · `hoan_thanh` |
| actor | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| hoan_thanh_at | timestamp with time zone | Y |  |  |  |
| ket_qua | text | Y |  |  | `on` · `can_them` · `bo` · `day_xong` |
| dong_boi | uuid | Y |  | FK→nhan_su.id |  |
| ghi_chu_dong | text | Y |  |  |  |
| case_truoc_id | uuid | Y |  | FK→bo_tro_hinh.id |  |

## bo_tro_hinh_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| case_id | uuid |  |  | FK→bo_tro_hinh.id |  |
| at | timestamp with time zone |  | now() |  |  |
| actor | uuid | Y |  |  |  |
| su_kien | text |  |  |  |  |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |

## bo_tro_hinh_tai_lieu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| tai_lieu_id | uuid |  |  | FK→tai_lieu.id |  |
| thu_tu | integer |  | 0 |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| created_by | uuid | Y |  |  |  |

## bo_tro_ket_luan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| kieu | text |  |  |  | `khong_can` · `chot` · `giu` · `sua` · `huy` |
| de_xuat_id | uuid | Y |  | FK→bo_tro_de_xuat.id |  |
| ghi_chu | text |  | ''::text |  |  |
| nguoi | uuid |  |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| hinh_thuc | text |  | 'ca'::text |  | `ca` · `tu_lam` |

## bo_tro_on_thi_bao_dong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| noi_dung | text |  |  |  |  |
| nguoi_bao | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'moi'::text |  | `moi` · `da_xu_ly` |
| xu_ly_ghi_chu | text | Y |  |  |  |
| xu_ly_boi | uuid | Y |  | FK→nhan_su.id |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## bo_tro_on_thi_dot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| loai | text |  |  |  | `giua_ky` · `cuoi_ky` |
| hoc_ky | smallint |  |  |  |  |
| khoi | text[] |  |  |  |  |
| tu_ngay | date |  |  |  |  |
| den_ngay | date |  |  |  |  |
| ghi_chu | text | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## bo_tro_theo_doi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| vao_at | timestamp with time zone |  | now() |  |  |
| vao_boi | uuid | Y |  |  |  |
| nguon | text |  |  |  | `bao_dong` · `diem_thap` · `sau_bo_tro` · `truong_khoi` |
| ghi_chu | text | Y |  |  |  |
| so_lieu_vao | jsonb |  | '{}'::jsonb |  |  |
| trang_thai | text |  | 'theo_doi'::text |  | `theo_doi` · `bo_qua` · `len_chinh_thuc` · `go` |
| ket_thuc_at | timestamp with time zone | Y |  |  |  |
| ket_thuc_boi | uuid | Y |  |  |  |
| ly_do_ket_thuc | text | Y |  |  |  |

## bo_tro_yeu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| mon | text |  |  |  |  |
| nguon | text |  | 'thu_cong'::text |  |  |
| ly_do | text | Y |  |  |  |
| trang_thai | text |  | 'dang_xu'::text |  | `dang_xu` · `hoan_thanh` · `nhe_mo` · `nhe_xong` |
| actor | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| hoan_thanh_at | timestamp with time zone | Y |  |  |  |
| muc | smallint | Y |  |  |  |
| muc_may_de_xuat | smallint | Y |  |  |  |
| de_xuat_may | jsonb |  | '{}'::jsonb |  |  |
| ket_qua | text | Y |  |  | `dat` · `mot_phan` · `chua_dat` · `bo` · `day_xong` · `het_han` |
| dong_boi | uuid | Y |  | FK→nhan_su.id |  |
| ghi_chu_dong | text | Y |  |  |  |
| case_truoc_id | uuid | Y |  | FK→bo_tro_yeu.id |  |
| uu_tien | smallint |  | 2 |  |  |
| ban_do | text |  | 'cu'::text |  | `cu` · `moi` |
| de_xuat_id | uuid | Y |  | FK→bo_tro_de_xuat.id |  |

## bo_tro_yeu_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bo_tro_yeu_id | uuid |  |  | FK→bo_tro_yeu.id |  |
| ma_dang | text |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| day_buoi_id | uuid | Y |  | FK→buoi_hoc.id |  |
| day_at | timestamp with time zone | Y |  |  |  |
| dong_at | timestamp with time zone | Y |  |  |  |
| diem_luc_mo | numeric | Y |  |  |  |
| so_lan_do_luc_mo | smallint | Y |  |  |  |
| retest_diem | numeric | Y |  |  |  |
| retest_at | timestamp with time zone | Y |  |  |  |
| retest_nguon | text | Y |  |  | `et` · `mt` · `rieng` |
| dat | boolean | Y |  |  |  |
| nguon | text |  | 'duyet'::text |  | `duyet` · `tay` · `may` · `bao_dong` |
| ma_dang_cu | text | Y |  |  |  |

## bt_grades

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tai_lieu_id | uuid |  |  | FK→tai_lieu.id |  |
| ma_cau | text |  |  |  |  |
| ma_dang | text |  |  |  |  |
| result | text |  |  |  | `correct` · `partial` · `wrong` |
| graded_by | uuid | Y |  |  |  |
| graded_at | timestamp with time zone |  | now() |  |  |

## bt_nhom_treo

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| ma_nhom | text |  |  |  |  |
| nhom | jsonb |  |  |  |  |
| dang | text[] |  | '{}'::text[] |  |  |
| giao_at | timestamp with time zone |  | now() |  |  |
| giao_boi | uuid | Y |  | FK→nhan_su.id |  |
| dong_at | timestamp with time zone | Y |  |  |  |
| dong_kieu | text | Y |  |  | `test` · `huy` · `giay` |
| dong_boi | uuid | Y |  | FK→nhan_su.id |  |
| dong_ly_do | text | Y |  |  |  |
| dong_bai_test_id | uuid | Y |  | FK→bai_test.id |  |

## bt_nhom_treo_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bai_test_id | uuid |  |  | PK FK→bai_test.id |  |
| nhom_treo_id | uuid |  |  | FK→bt_nhom_treo.id |  |
| loai | text |  |  |  | `luyen` · `test` |
| ma_dang | text | Y |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| chi_giay | boolean |  | false |  |  |

## bt_nhom_treo_giao

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhom_treo_id | uuid |  |  | FK→bt_nhom_treo.id |  |
| ket_luan_id | uuid |  |  | FK→bo_tro_ket_luan.id |  |
| lan | smallint |  |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| nguoi | uuid | Y |  | FK→nhan_su.id |  |

## bt_quyen_giao

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| mon | text |  |  | PK |  |
| khoi | text |  |  | PK |  |
| ly_do | text |  |  |  |  |
| cap_at | timestamp with time zone |  | now() |  |  |

## btvn_ai_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| lan_id | uuid |  |  | PK FK→btvn_ai_lan.id |  |
| problem_id | uuid |  |  | PK FK→gami_session_problems.id |  |
| result | text |  |  |  | `correct` · `partial` · `wrong` |
| chac | boolean |  |  |  |  |
| loai_loi | text | Y |  |  |  |
| nhan_xet | text | Y |  |  |  |
| y | jsonb | Y |  |  |  |

## btvn_ai_lan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| model | text |  |  |  |  |
| rule_version | text |  |  |  |  |
| nhan_xet_chung | text | Y |  |  |  |
| thu_tu_anh | uuid[] |  | '{}'::uuid[] |  |  |
| tokens_in | integer | Y |  |  |  |
| tokens_out | integer | Y |  |  |  |
| goi_boi | uuid | Y | jwt_uid() |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| chot_at | timestamp with time zone | Y |  |  |  |
| chot_boi | uuid | Y |  |  |  |
| so_cau_sua | integer | Y |  |  |  |

## btvn_ai_yeu_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_hoc_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| yeu_cau_at | timestamp with time zone |  | now() |  |  |
| yeu_cau_boi | uuid | Y | jwt_uid() |  |  |

## btvn_ket_qua

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| buoi_hoc_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| hoan_thanh | boolean |  | false |  |  |
| dung_han | boolean | Y |  |  |  |
| ti_le_dung | numeric | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| trang_thai_nop | text | Y |  |  | `nop_dung_han` · `nop_muon` · `xin_phep` · `khong_lam` |
| thai_do | text | Y |  |  | `nghiem_tuc` · `chua_het_suc` · `chua_nghiem_tuc` · `chong_doi` |

## btvn_nhan_xet_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| noi_dung | text |  |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| active | boolean |  | true |  |  |

## btvn_nop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| buoi_hoc_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| nop_at | timestamp with time zone |  | now() |  |  |
| nguon | text |  | 'ph_app'::text |  | `ph_app` · `ta_app` |
| nhan_xet_ma | text[] |  | '{}'::text[] |  |  |
| tra_at | timestamp with time zone | Y |  |  |  |
| tra_boi | uuid | Y |  | FK→nhan_su.id |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| buoi_xac_nhan_at | timestamp with time zone | Y |  |  |  |
| buoi_xac_nhan_boi | uuid | Y |  | FK→nhan_su.id |  |
| hs_xem_at | timestamp with time zone | Y |  |  |  |

## btvn_nop_anh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→btvn_nop.hoc_sinh_id |  |
| buoi_hoc_id | uuid |  |  | FK→btvn_nop.buoi_hoc_id |  |
| path | text |  |  |  |  |
| path_cham | text | Y |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| bo_at | timestamp with time zone | Y |  |  |  |
| bo_boi | uuid | Y |  |  |  |
| xoay | smallint |  | 0 |  |  |

## btvn_ontap_config

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nguon_id | uuid |  |  | FK→tai_lieu.id |  |
| nguon_buoi | text |  |  |  |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| config | jsonb |  | '{}'::jsonb |  |  |
| updated_by | uuid | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## bu_dv_cu_20261114

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hh_id | uuid |  |  | PK |  |
| don_vi_cu | smallint |  |  |  |  |
| luu_at | timestamp with time zone |  | now() |  |  |

## buoi_ban_qua

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_hoc_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| mon | text |  |  |  |  |
| che_do | text |  |  |  | `canhan` · `doi` |
| so_doi | smallint | Y |  |  |  |
| phut | smallint | Y |  |  |  |
| chot_at | timestamp with time zone | Y |  |  |  |
| nguoi | uuid | Y | jwt_uid() |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## buoi_ban_qua_doi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_hoc_id | uuid |  |  | PK FK→buoi_ban_qua.buoi_hoc_id |  |
| doi | smallint |  |  | PK |  |
| sat_thuong | integer |  |  |  |  |
| hang | smallint |  |  |  |  |
| ruong | text |  |  |  | `vang` · `bac` |
| exp | integer |  |  |  |  |

## buoi_ban_qua_hs

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_hoc_id | uuid |  |  | PK FK→buoi_ban_qua.buoi_hoc_id |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| giai | smallint |  |  |  |  |
| doi | smallint | Y |  |  |  |
| dan | text[] |  |  |  |  |
| thu_tu | smallint |  |  |  |  |

## buoi_danh_gia

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_hoc_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| nhan_xet | text | Y |  |  |  |
| graded_by | uuid | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| hoan_thanh_pct | smallint | Y |  |  |  |
| muc | smallint | Y |  |  |  |
| muc_ma | text | Y |  |  | `5a` · `4a` · `4b` · `4c` · `3a` · `3b` · `3c` · `3d` · `2a` · `2b` · `1a` |

## buoi_danh_gia_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_hoc_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| ma_dang | text |  |  | PK |  |
| diem | numeric |  |  |  |  |
| graded_by | uuid | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ma_dang_cu | text | Y |  |  |  |

## buoi_game_luot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| game | text |  |  |  |  |
| giai | smallint |  |  |  |  |
| exp | integer |  |  |  |  |
| nguoi | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| diem_game | integer | Y |  |  |  |

## buoi_game_qua

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| luot_id | uuid |  |  | PK FK→buoi_game_luot.id |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| qua | text |  |  |  |  |
| trao_at | timestamp with time zone | Y |  |  |  |
| trao_boi | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## buoi_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_hoc_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| giai | smallint |  |  |  |  |
| mon | text |  |  |  |  |
| nguoi | uuid | Y | jwt_uid() |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## buoi_giai_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('buoi_giai_log_id_seq'::regclass) | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| hanh_dong | text |  |  |  | `chot` · `mo_lai` |
| chi_tiet | jsonb | Y |  |  |  |
| nguoi | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## buoi_hoc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_buoi | text | Y |  |  |  |
| loai | text |  | 'thuong'::text |  | `thuong` · `bu` · `bo_tro_yeu` · `bo_tro_duoi` · `mt` · `bo_tro_hinh` · `khao_sat` · `bo_tro_on_thi` · `bo_tro_nhe` |
| lop_id | uuid | Y |  | FK→lop.id |  |
| ngay | date |  |  |  |  |
| thu | smallint | Y |  |  |  |
| gio_bat_dau | time without time zone | Y |  |  |  |
| gio_ket_thuc | time without time zone | Y |  |  |  |
| phong | text | Y |  |  |  |
| nguoi_day | uuid | Y |  | FK→nhan_su.id |  |
| nguoi_day_tg | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'mo'::text |  | `mo` · `hoan_tat` · `huy` |
| ly_do_huy | text | Y |  |  |  |
| ingame_dong_at | timestamp with time zone | Y |  |  |  |
| et_dong_at | timestamp with time zone | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| danh_gia_xong_at | timestamp with time zone | Y |  |  |  |
| btvn_dong_at | timestamp with time zone | Y |  |  |  |
| muc_hoc_duoi_id | uuid | Y |  | FK→muc_hoc_duoi.id |  |
| mt_dong_at | timestamp with time zone | Y |  |  |  |
| noi_dung_buoi | text | Y |  |  |  |
| mo_ta | text | Y |  |  |  |
| ngu_canh_luot | text | Y |  |  | `mo_hinh` · `dang` · `luyen_de` |
| link_online | text | Y |  |  |  |
| online_mo_at | timestamp with time zone | Y |  |  |  |
| online_mo_by | uuid | Y |  | FK→nhan_su.id |  |
| online_dong_at | timestamp with time zone | Y |  |  |  |
| online_dong_by | uuid | Y |  | FK→nhan_su.id |  |
| duoi_co_thiet_bi | boolean | Y |  |  |  |
| ca_bo_tro_id | uuid | Y |  | FK→ca_bo_tro.id |  |
| giai_chot_at | timestamp with time zone | Y |  |  |  |
| de_id | uuid | Y |  | FK→tai_lieu.id |  |
| on_thi_dot_id | uuid | Y |  | FK→bo_tro_on_thi_dot.id |  |
| ca_bo_tro_nhe_id | uuid | Y |  | FK→ca_bo_tro_nhe.id |  |

## buoi_hoc_hs

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| diem_danh | text | Y |  |  | `co_mat` · `vang` · `vang_phep` |
| bu_cho_buoi_id | uuid | Y |  | FK→buoi_hoc.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| bo_tro_duoi_id | uuid | Y |  | FK→bo_tro_duoi.id |  |
| bao_den_at | timestamp with time zone | Y |  |  |  |
| bo_tro_yeu_id | uuid | Y |  | FK→bo_tro_yeu.id |  |
| btyeu_che_do | text | Y |  |  | `app` · `giay` |
| don_vi | smallint | Y |  |  |  |
| xac_nhan_ph_at | timestamp with time zone | Y |  |  |  |
| xac_nhan_boi | uuid | Y |  |  |  |
| bo_tro_hinh_id | uuid | Y |  | FK→bo_tro_hinh.id |  |
| on_thi_khong_dk | boolean |  | false |  |  |

## buoi_hoc_online_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| su_kien | text |  |  |  | `mo` · `dong` · `mo_lai` · `doi_link` |
| actor_nhan_su | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |

## buoi_hoc_online_vao

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_hoc_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| vao_at | timestamp with time zone |  | now() |  |  |

## buoi_hoc_phase_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| phase | text |  |  |  | `ingame` · `et` · `danhgia` · `btvn` · `mt` |
| su_kien | text |  |  |  | `dong` · `mo_lai` · `doi_moc` |
| actor | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |
| cu | timestamp with time zone | Y |  |  |  |
| moi | timestamp with time zone | Y |  |  |  |

## bxh_loai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| nhom | text |  |  |  | `hoc_tap` · `ket_qua_lop` · `game` · `suu_tap` |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| don_vi | text |  |  |  |  |
| gan_mon | boolean |  |  |  |  |
| ky_cho_phep | text[] |  |  |  |  |
| ky_mac_dinh | text |  |  |  |  |
| san_sang | boolean |  | true |  |  |
| ghi_chu | text | Y |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| active | boolean |  | true |  |  |

## bxh_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| loai | text |  |  | PK |  |
| mon | text |  |  | PK |  |
| ky | text |  |  | PK |  |
| hs | uuid |  |  | PK FK→hoc_sinh.id |  |
| gia_tri | numeric | Y |  |  |  |
| phu | numeric | Y |  |  |  |
| dat_luc | timestamp with time zone | Y |  |  |  |

## bxh_luu_tinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| loai | text |  |  | PK |  |
| mon | text |  |  | PK |  |
| ky | text |  |  | PK |  |
| tu | date |  |  |  |  |
| den | date |  |  |  |  |
| tinh_at | timestamp with time zone |  |  |  |  |
| giay | numeric | Y |  |  |  |

## ca_bo_tro

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| lich_truc_id | uuid | Y |  | FK→lich_truc_bo_tro.id |  |
| ngay | date |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| gio_ket_thuc | time without time zone |  |  |  |  |
| mon | text |  |  |  |  |
| khoi | text | Y |  |  |  |
| phong | text | Y |  |  |  |
| so_ta | smallint |  | 1 |  |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| nhan_su_2_id | uuid | Y |  | FK→nhan_su.id |  |
| don_vi | smallint | Y | (((3 * ((EXTRACT(epoch FROM (gio_ket_thuc - gio_bat_dau)) / (1800)::numeric))::integer) * so_ta))::smallint |  |  |
| trang_thai | text |  | 'mo'::text |  | `mo` · `huy` |
| ly_do_huy | text | Y |  |  |  |
| huy_at | timestamp with time zone | Y |  |  |  |
| huy_boi | uuid | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## ca_bo_tro_nhe

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| kieu | text |  |  |  | `sau_buoi` · `khac` |
| ngay | date |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| gio_ket_thuc | time without time zone |  |  |  |  |
| phong | text | Y |  |  |  |
| truong_khoi_id | uuid |  |  | FK→nhan_su.id |  |
| ta_id | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'mo'::text |  | `mo` · `huy` |
| ly_do_huy | text | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## ca_test

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ung_vien_id | uuid |  |  | FK→ung_vien.id |  |
| mon | text |  |  |  |  |
| ngay | date |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| thoi_luong_phut | integer |  |  |  |  |
| trang_thai | text |  | 'dang_test'::text |  | `dang_test` · `hoan_thanh` · `huy` |
| bai_url | text | Y |  |  |  |
| hoan_thanh_at | timestamp with time zone | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| cham_xong_at | timestamp with time zone | Y |  |  |  |
| danh_gia_xong_at | timestamp with time zone | Y |  |  |  |
| tra_bai_xong_at | timestamp with time zone | Y |  |  |  |
| nhan_xet | jsonb | Y |  |  |  |
| tai_lieu_id | uuid | Y |  | FK→tai_lieu.id |  |
| bai_da_cham_url | text | Y |  |  |  |
| nguoi_cham_id | uuid | Y |  | FK→nhan_su.id |  |
| nguoi_tra_bai_id | uuid | Y |  | FK→nhan_su.id |  |
| diem_nhap | numeric | Y |  |  |  |
| huy_ly_do | text | Y |  |  |  |
| trang_thai_truoc_huy | text | Y |  |  | `dang_test` · `hoan_thanh` |
| bai_da_cham_anh | text[] |  | '{}'::text[] |  |  |

## ca_test_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ca_test_id | uuid |  |  | FK→ca_test.id |  |
| thu_tu | integer |  |  |  |  |
| diem_toi_da | numeric |  | 1 |  |  |
| dap_an | text | Y |  |  |  |
| ma_dang | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| ma_cau | text | Y |  |  |  |
| loai_cau | text | Y |  |  |  |
| noi_dung | text | Y |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| nhanh | text | Y |  |  | `dai` · `hinh` |
| muc_do | smallint | Y |  |  |  |
| ten_chuyen_de | text | Y |  |  |  |
| ma_dang_cu | text | Y |  |  |  |

## ca_test_cau_kq

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ca_test_cau_id | uuid |  |  | FK→ca_test_cau.id |  |
| ket_qua | text |  |  |  | `correct` · `partial` · `wrong` |
| diem | numeric |  |  |  |  |
| cham_boi | uuid | Y |  |  |  |
| cham_at | timestamp with time zone |  | now() |  |  |

## ca_test_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ca_test_id | uuid |  |  | FK→ca_test.id |  |
| hanh_dong | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb |  |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## canh_bao_yeu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| ma_dang | text |  |  |  |  |
| buoi_hoc_id | uuid | Y |  | FK→buoi_hoc.id |  |
| nguon | text |  | 'btvn'::text |  | `btvn` · `danhgia` · `et` · `mt` |
| ghi_chu | text | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| hinh_y_id | uuid | Y |  | FK→hinh_y.id |  |
| ngu_canh_luot | text | Y |  |  | `mo_hinh` · `dang` · `luyen_de` |
| ma_dang_cu | text | Y |  |  |  |

## chi_cau_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| gia_tri | numeric |  |  |  |  |
| ghi_chu | text | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## chi_danh_muc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## chi_khoan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma | text |  | ('CHI'::text \|\| lpad((nextval('chi_khoan_seq'::regclass))::text, 4, '0'::text)) |  |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| so_tien_bao | numeric |  |  |  |  |
| muc_dich | text |  |  |  |  |
| ngay_chi | date |  |  |  |  |
| danh_muc_de_xuat_id | uuid | Y |  | FK→chi_danh_muc.id |  |
| anh_paths | text[] |  | '{}'::text[] |  |  |
| trang_thai | text |  | 'cho_duyet'::text |  | `cho_duyet` · `da_thanh_toan` · `tu_choi` · `huy` |
| tu_choi_ly_do | text | Y |  |  |  |
| xu_ly_boi | uuid | Y |  | FK→nhan_su.id |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## chi_khoan_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('chi_khoan_log_id_seq'::regclass) | PK |  |
| chi_khoan_id | uuid |  |  | FK→chi_khoan.id |  |
| actor | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |
| tu | text | Y |  |  |  |
| den | text |  |  |  |  |
| ghi_chu | text | Y |  |  |  |

## chi_ky

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma | text |  | ('KY'::text \|\| lpad((nextval('chi_ky_seq'::regclass))::text, 3, '0'::text)) |  |  |
| tu_at | timestamp with time zone |  |  |  |  |
| den_at | timestamp with time zone |  |  |  |  |
| so_khoan | integer |  |  |  |  |
| tong_tien | numeric |  |  |  |  |
| ghi_chu | text | Y |  |  |  |
| chot_boi | uuid | Y |  | FK→nhan_su.id |  |
| chot_at | timestamp with time zone |  | now() |  |  |

## chi_ky_danh_muc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ky_id | uuid |  |  | PK FK→chi_ky.id |  |
| danh_muc_id | uuid |  |  | PK FK→chi_danh_muc.id |  |
| ten_danh_muc | text |  |  |  |  |
| so_khoan | integer |  |  |  |  |
| so_tien | numeric |  |  |  |  |

## chi_nhan_tien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| so_tien | numeric |  |  |  |  |
| ngay | date |  |  |  |  |
| ghi_chu | text | Y |  |  |  |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## chi_nhan_tien_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('chi_nhan_tien_log_id_seq'::regclass) | PK |  |
| nhan_tien_id | uuid |  |  |  |  |
| actor | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |
| op | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb | Y |  |  |  |

## chi_so

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| chi_khoan_id | uuid |  |  | FK→chi_khoan.id |  |
| ngay | date |  |  |  |  |
| so_tien | numeric |  |  |  |  |
| muc_dich | text |  |  |  |  |
| danh_muc_id | uuid |  |  | FK→chi_danh_muc.id |  |
| luu_y | text | Y |  |  |  |
| ghi_so_boi | uuid | Y |  | FK→nhan_su.id |  |
| ghi_so_at | timestamp with time zone |  | now() |  |  |
| ky_id | uuid | Y |  | FK→chi_ky.id |  |

## chuoi_moc_dat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| moc | integer |  |  | PK |  |
| bat_dau | date |  |  | PK |  |
| mon | text |  |  |  |  |
| dat_at | timestamp with time zone |  | now() |  |  |

## chuoi_ngay_nghi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tu | date |  |  |  |  |
| den | date |  |  |  |  |
| khoi | text[] |  | '{}'::text[] |  |  |
| ly_do | text |  |  |  |  |
| tao_boi | uuid | Y | jwt_uid() |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |

## claude_phien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| loai | text |  |  |  | `ban_do` · `ly_thuyet` · `nhap_kho` · `bao_sai` · `giai_bai` |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| tieu_de | text |  |  |  |  |
| nguoi_mo | uuid |  |  |  |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'mo'::text |  | `mo` · `dang_dong` · `dong` |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| sua_cau_truc | boolean |  | true |  |  |

## claude_phien_anh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| phien_id | uuid |  |  | FK→claude_phien.id |  |
| tin_id | bigint |  |  | FK→claude_phien_tin.id |  |
| thu_tu | smallint |  |  |  |  |
| mime | text |  |  |  | `image/jpeg` · `image/png` · `image/webp` |
| thu | text |  |  |  |  |
| du_lieu | text |  |  |  |  |
| kich_thuoc | integer |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## claude_phien_bot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | integer |  | 1 | PK |  |
| may | text |  |  |  |  |
| alive_at | timestamp with time zone |  | now() |  |  |
| trang_thai | text |  | 'chay'::text |  | `chay` · `nghi_han_muc` · `dung` |
| ghi_chu | text |  | ''::text |  |  |
| nghi_toi | timestamp with time zone | Y |  |  |  |

## claude_phien_ghi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| phien_id | uuid |  |  | FK→claude_phien.id |  |
| viec | text |  |  |  |  |
| tham_so | jsonb |  |  |  |  |
| ket_qua | jsonb |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## claude_phien_lich_su

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| phien_id | uuid |  |  | FK→claude_phien.id |  |
| cu | text | Y |  |  |  |
| moi | text |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## claude_phien_tep

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| phien_id | uuid |  |  | FK→claude_phien.id |  |
| tin_id | bigint |  |  | FK→claude_phien_tin.id |  |
| thu_tu | smallint |  |  |  |  |
| ten | text |  |  |  |  |
| mime | text |  |  |  | `application/pdf` · `text/plain` · `text/markdown` · `text/csv` · `application/json` · `text/x-tex` |
| du_lieu | text |  |  |  |  |
| kich_thuoc | integer |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## claude_phien_tin

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| phien_id | uuid |  |  | FK→claude_phien.id |  |
| vai | text |  |  |  | `nguoi` · `claude` · `he_thong` |
| nguoi_gui | uuid | Y |  |  |  |
| noi_dung | text |  |  |  |  |
| trang_thai | text |  |  |  | `claude` · `dang_viet` · `xong` · `dung` · `claude` · `cho` · `dang_xu` · `xong` · `loi` |
| so_lan | integer |  | 0 |  |  |
| loi | text | Y |  |  |  |
| tra_loi_cho | bigint | Y |  | FK→claude_phien_tin.id |  |
| usage | jsonb | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| so_anh | smallint |  | 0 |  |  |
| so_tep | smallint |  | 0 |  |  |

## dai_ban_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  | ('DG'::text \|\| lpad((nextval('dai_dang_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ma_chu_de | text |  |  |  |  |
| ten_chu_de | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ten_chuyen_de | text |  |  |  |  |
| ten_dang | text |  |  |  |  |
| muc_do | smallint |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| bac_toi_thieu | text |  |  | FK→lop_bac.ma |  |
| mo_ta_ngan | text | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| gop_vao | text | Y |  | FK→dai_ban_do.ma_dang |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_cau_chua_khop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→dai_cau_hoi.ma_cau |  |
| chu_de_id | text |  |  | FK→dai_bdm_chu_de.id |  |
| ly_do | text |  | ''::text |  |  |
| nguon | text |  | 'ai'::text |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## dai_bdm_cau_thieu_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→dai_cau_hoi.ma_cau |  |
| ly_do | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| chu_de_id | text | Y |  | FK→dai_bdm_chu_de.id |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_cay_nho

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| khoi | text |  |  | PK |  |
| nhanh | text |  | ''::text | PK |  |
| ban | bigint |  |  |  |  |
| tinh_at | timestamp with time zone |  | now() |  |  |
| cay | jsonb |  |  |  |  |

## dai_bdm_chu_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('NCD'::text \|\| lpad((nextval('dai_bdm_chu_de_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ten | text |  |  |  |  |
| thu_tu | integer |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| nhanh | text |  | 'toan'::text |  | `toan` · `hgt` · `hinh` · `hinh_hoc` · `hinh_luyen` |
| ma_cu | text | Y |  |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_chuyen_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('NCH'::text \|\| lpad((nextval('dai_bdm_chuyen_de_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ma_cu | text | Y |  |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_dang_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('NDB'::text \|\| lpad((nextval('dai_bdm_dang_bai_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| nhom_id | text |  |  | FK→dai_bdm_nhom.id |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| vi_du | text |  | ''::text |  |  |
| vi_du_file_url | text | Y |  |  |  |
| vi_du_ten_file | text | Y |  |  |  |
| thu_tu | integer |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ly_thuyet | text |  | ''::text |  |  |
| ly_thuyet_file_url | text | Y |  |  |  |
| ly_thuyet_ten_file | text | Y |  |  |  |
| muc_do | smallint | Y |  |  |  |
| bac_toi_thieu | text | Y |  |  | `S` · `A` · `B` · `C` · `D` |
| ma_cu | text | Y |  |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→dai_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→dai_bdm_dang_bai.id |  |
| chac | text |  | 'vua'::text |  | `cao` · `vua` |
| ly_do | text |  | ''::text |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |
| dang_bai_id_2 | text | Y |  |  |  |
| ly_do_2 | text | Y |  |  |  |

## dai_bdm_doi_ung

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('dai_bdm_doi_ung_id_seq'::regclass) | PK |  |
| ma_dang_cu | text |  |  | FK→dai_ban_do.ma_dang |  |
| dich_dang_bai | text | Y |  | FK→dai_bdm_dang_bai.id |  |
| dich_nhom | text | Y |  | FK→dai_bdm_nhom.id |  |
| dich_chu_de | text | Y |  | FK→dai_bdm_o.chu_de_id |  |
| dich_chuyen_de | text | Y |  | FK→dai_bdm_o.chuyen_de_id |  |
| created_at | timestamp with time zone |  | now() |  |  |

## dai_bdm_doi_ung_cum

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum_cu | text |  |  | PK FK→dai_cum_bai.ma_cum |  |
| dang_bai_id | text |  |  | FK→dai_bdm_dang_bai.id |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## dai_bdm_duyet_pham_vi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| tai_khoan_id | uuid |  |  | FK→tai_khoan.id |  |
| khoi | text |  |  |  |  |
| chu_de_id | text | Y |  | FK→dai_bdm_chu_de.id |  |
| created_at | timestamp with time zone |  | now() |  |  |

## dai_bdm_gan_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→dai_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→dai_bdm_dang_bai.id |  |
| nguon | text |  |  |  | `nguoi` · `ai` · `cum` · `doi_ung` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_kho_ds

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→dai_cau_hoi.ma_cau |  |
| chu_de_id | text |  |  | FK→dai_bdm_chu_de.id |  |
| nguon | text |  | 'ai'::text |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## dai_bdm_kiem_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→dai_cau_hoi.ma_cau |  |
| dang_bai_ai_id | text |  |  | FK→dai_bdm_dang_bai.id |  |
| ket_qua | text |  |  |  | `giu` · `doi` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('dai_bdm_log_id_seq'::regclass) | PK |  |
| bang | text |  |  |  |  |
| khoa | text |  |  |  |  |
| hanh_dong | text |  |  |  | `them` · `sua` · `xoa` |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_nhom

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('NNB'::text \|\| lpad((nextval('dai_bdm_nhom_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| chu_de_id | text |  |  | FK→dai_bdm_o.chu_de_id |  |
| chuyen_de_id | text |  |  | FK→dai_bdm_o.chuyen_de_id |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| ly_thuyet | text |  | ''::text |  |  |
| ly_thuyet_file_url | text | Y |  |  |  |
| ly_thuyet_ten_file | text | Y |  |  |  |
| thu_tu | integer |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ma_cu | text | Y |  |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_nhom_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhom_id | text |  |  | PK FK→dai_bdm_nhom.id |  |
| tien_de_nhom_id | text |  |  | PK FK→dai_bdm_nhom.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_o

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| chu_de_id | text |  |  | PK FK→dai_bdm_chu_de.id |  |
| chuyen_de_id | text |  |  | PK FK→dai_bdm_chuyen_de.id |  |
| thu_tu | integer |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_bdm_tu_choi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('dai_bdm_tu_choi_id_seq2'::regclass) | PK |  |
| ma_cau | text |  |  | FK→dai_cau_hoi.ma_cau |  |
| dang_bai_ai_id | text | Y |  | FK→dai_bdm_dang_bai.id |  |
| hang | text |  |  |  | `de_xuat` · `mau` · `thieu` · `trong` |
| kho_rac | boolean |  | false |  |  |
| ly_do | text |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_cau_bo_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→dai_cau_hoi.ma_cau |  |
| id_bo_de | text |  |  | PK FK→dai_danh_muc_bo_de.id |  |

## dai_cau_form_dien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→dai_cau_hoi.ma_cau |  |
| loi_giai_bam | text |  |  |  |  |
| buoc | jsonb |  |  |  |  |
| o | jsonb |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| sinh_at | timestamp with time zone |  | now() |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| sua_truoc_duyet | boolean |  | false |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| tu_choi_ly_do | text | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## dai_cau_form_tn

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→dai_cau_hoi.ma_cau |  |
| lua_chon | jsonb |  |  |  |  |
| dap_an | text |  |  |  | `A` · `B` · `C` · `D` |
| key_gia_tri | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| sinh_at | timestamp with time zone |  | now() |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| sua_truoc_duyet | boolean |  | false |  |  |
| tu_choi_ly_do | text | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| kho | text |  | 'dai'::text |  |  |

## dai_cau_hoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('DC'::text \|\| lpad((nextval('dai_cau_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| dang_chinh | text |  |  | FK→dai_ban_do.ma_dang |  |
| loai_cau | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| nguon | text |  | 'le'::text |  |  |
| parent_ma_cau | text | Y |  | FK→dai_cau_hoi.ma_cau |  |
| clone_method | text | Y |  |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| ma_cum | text | Y |  | FK→dai_cum_bai.ma_cum |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| giai_method | text | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| dap_an_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| ai_de_xuat_at | timestamp with time zone | Y |  |  |  |
| kiem_may | text | Y |  |  | `khop` · `nghi` · `khong_kiem_duoc` |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| kiem_may_boi | text | Y |  |  | `mcq-auto` · `claude_code` · `nguoi` |
| kiem_may_ghi | text | Y |  |  |  |
| duyet_nguon | text | Y |  |  | `nguoi` · `may` · `ai` |
| dang_ai_de_xuat | text | Y |  |  |  |
| kiem_may_lo | uuid | Y |  | FK→kho_kiem_lo.id |  |
| kho_chuan | boolean | Y |  |  |  |
| ten_de_goc | text | Y |  |  |  |
| nguon_loai | text |  |  |  | `kho_cu` · `tai_lieu` · `de_thi` |
| muc_cau | smallint | Y |  |  |  |
| kho | text |  | 'dai'::text |  |  |
| bai_y | text | Y |  | FK→kho_bai_y.ma_bai_y |  |
| nhan_y | text | Y |  |  |  |
| cau_hoi_y | text | Y |  |  |  |
| da_biet | text | Y |  |  |  |
| gia_thiet_them | text | Y |  |  |  |
| ket_qua | text | Y |  |  |  |
| rut_khoi_kho | boolean |  | false |  |  |

## dai_cau_hoi_clone_cho_duyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| yeu_cau_id | uuid | Y |  | FK→dai_cau_hoi_yeu_cau_clone.id |  |
| dang_chinh | text |  |  |  |  |
| loai_cau | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| parent_ma_cau | text | Y |  | FK→dai_cau_hoi.ma_cau |  |
| clone_method | text |  | 'claude_code_batch'::text |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| tu_choi_ly_do | text | Y |  |  |  |

## dai_cau_hoi_yeu_cau_clone

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau_goc | text |  |  | FK→dai_cau_hoi.ma_cau |  |
| so_bien_the | integer |  | 5 |  |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |

## dai_cau_hoi_yeu_cau_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→dai_cau_hoi.ma_cau |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| nguoi_giai | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'cho_claude'::text |  | `cho_claude` · `da_xong` · `dang_giai` · `cho_duyet` · `can_sua` · `da_duyet` · `da_tra` · `qua_han` · `tu_choi_3` · `cho_claude` · `da_xong` |
| han_at | timestamp with time zone | Y |  |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y |  |  |  |
| loi_giai_nhap | text | Y |  |  |  |
| anh_nhap | text | Y |  |  |  |
| dap_an_nhap | text | Y |  |  |  |
| tu_choi_lan | integer |  | 0 |  |  |
| ly_do_tu_choi | text | Y |  |  |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| so_ky_tu | integer | Y | length(COALESCE(loi_giai_nhap, ''::text)) |  |  |
| so_cong_thuc | integer | Y | ((length(COALESCE(loi_giai_nhap, ''::text)) - length(replace(COALESCE(loi_giai_nhap, ''::text), '$'::text, ''::text))) / 2) |  |  |
| loi_giai_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| che_do | text |  | 'giai'::text |  | `giai` · `hoan_thien` |
| y_nhap | jsonb | Y |  |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_cau_khuon

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→dai_cau_hoi.ma_cau |  |
| khuon | text |  |  |  |  |
| nguon | text |  |  |  | `chep_ma_cu` · `may` · `nguoi` |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## dai_cau_lop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('LOP'::text \|\| lpad((nextval('dai_cau_lop_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| mon | text |  | 'Toán'::text |  |  |
| dang_bai_id | text |  |  | FK→dai_bdm_dang_bai.id |  |
| vai | text |  |  |  | `giang` · `luyen` |
| thu_tu | integer |  | 0 |  |  |
| loai_cau | text |  | 'tu_luan'::text |  | `tu_luan` · `trac_nghiem` · `tra_loi_ngan` · `dung_sai` |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| nguon | text | Y |  |  |  |
| nguon_ma_cau | text | Y |  |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_by | uuid | Y | jwt_uid() |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## dai_cau_menh_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau_cha | text |  |  | FK→dai_cau_hoi.ma_cau |  |
| thu_tu | integer |  |  |  |  |
| dang_chinh | text |  |  | FK→dai_ban_do.ma_dang |  |
| dang_ai_de_xuat | text | Y |  |  |  |
| noi_dung | text |  |  |  |  |
| dung | boolean |  |  |  |  |
| loi_giai | text | Y |  |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| duyet_nguon | text | Y |  |  |  |
| kiem_may | text | Y |  |  | `khop` · `nghi` · `khong_kiem_duoc` |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |

## dai_chuyen_de_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_chuyen_de | text |  |  | PK |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| khong_can | boolean |  | false |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_chuyen_de_thu_tu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_chuyen_de | text |  |  | PK |  |
| khoi | text |  |  |  |  |
| thu_tu | smallint |  |  |  |  |
| la_thung | boolean |  | false |  |  |
| ghi_chu | text | Y |  |  |  |

## dai_cum_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  | ('DCUM'::text \|\| lpad((nextval('dai_cum_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ma_dang | text |  |  | FK→dai_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| thu_tu | smallint |  | 1 |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_cum_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  |  | PK FK→dai_cum_bai.ma_cum |  |
| tien_de_ma_cum | text |  |  | PK FK→dai_cum_bai.ma_cum |  |
| kho | text |  | 'dai'::text |  |  |

## dai_dang_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→dai_ban_do.ma_dang |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| noi_dung | text |  | ''::text |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_dang_thuoc_tinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→dai_ban_do.ma_dang |  |
| id_thuoc_tinh | text |  |  | PK FK→dai_danh_muc_thuoc_tinh.id |  |

## dai_dang_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→dai_ban_do.ma_dang |  |
| tien_de_ma_dang | text |  |  | PK FK→dai_ban_do.ma_dang |  |
| kho | text |  | 'dai'::text |  |  |

## dai_danh_muc_bo_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('BD'::text \|\| lpad((nextval('dai_bd_seq'::regclass))::text, 4, '0'::text)) | PK |  |
| ten | text |  |  |  |  |

## dai_danh_muc_thuoc_tinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('TT'::text \|\| lpad((nextval('dai_tt_seq'::regclass))::text, 4, '0'::text)) | PK |  |
| ten | text |  |  |  |  |

## dai_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| loai | text |  |  |  | `dang_moi` · `cum_moi` · `trao_doi` |
| khoi | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ma_dang | text | Y |  | FK→dai_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| dang_gan_nhat | text | Y |  | FK→dai_ban_do.ma_dang |  |
| ly_do | text |  |  |  |  |
| lo | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_de_xuat_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| de_xuat_id | uuid |  |  | PK FK→dai_de_xuat.id |  |
| ma_cau | text |  |  | PK FK→dai_cau_hoi.ma_cau |  |
| kho | text |  | 'dai'::text |  |  |

## dai_de_xuat_quyet_dinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| de_xuat_id | uuid |  |  | PK FK→dai_de_xuat.id |  |
| hanh_dong | text |  |  |  | `nhan` · `nhan_co_sua` · `gop` · `bac` · `tra_loi` |
| ket_qua_ma_dang | text | Y |  | FK→dai_ban_do.ma_dang |  |
| ket_qua_ma_cum | text | Y |  | FK→dai_cum_bai.ma_cum |  |
| tra_loi | text | Y |  |  |  |
| so_cau_doi | integer |  | 0 |  |  |
| nguoi | uuid |  |  | FK→nhan_su.id |  |
| quyet_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dai_mcq_rule

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| vi_du | text | Y |  |  |  |
| nhom | text |  |  |  | `khai_niem` · `tinh` |
| ap_dung | text[] |  | '{}'::text[] |  |  |
| du_phong | boolean |  | false |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'dai'::text |  |  |

## dang_ky_test

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| lan_dk_id | uuid |  |  |  |  |
| ung_vien_id | uuid |  |  | FK→ung_vien.id |  |
| mon | text |  |  |  |  |
| khung_id | uuid |  |  | FK→lich_test_khung.id |  |
| ngay | date |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| thoi_luong_phut | integer |  |  |  |  |
| gio_xong | time without time zone | Y | (gio_bat_dau + ((thoi_luong_phut)::double precision * '00:01:00'::interval)) |  |  |
| nguon | text |  |  |  | `web` · `nhap_thay` |
| kenh | text | Y |  |  | `zalo` · `dien_thoai` · `truc_tiep` · `khac` |
| truong_tu_go | boolean |  | false |  |  |
| trang_thai | text |  | 'hen'::text |  | `hen` · `huy` |
| huy_ly_do | text | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## dang_ky_test_web_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| ip | text | Y |  |  |  |
| sdt | text |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## dang_yeu_chup_o

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| mon | text |  |  | PK |  |
| khoi | text |  |  | PK |  |
| so_dong | integer |  |  |  |  |
| ms | integer |  |  |  |  |
| chup_at | timestamp with time zone |  | now() |  |  |

## dang_yeu_chup_xong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| so_o | integer |  |  |  |  |
| so_dong | integer |  |  |  |  |
| xong_at | timestamp with time zone |  | now() |  |  |
| tong_ket_at | timestamp with time zone | Y |  |  |  |

## dang_yeu_dau_tuan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| mon | text |  |  | PK |  |
| khoi | text |  |  |  |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| so_dang_yeu | integer |  |  |  |  |
| dang | jsonb |  | '[]'::jsonb |  |  |
| tinh_at | timestamp with time zone |  |  |  |  |
| chot_id | uuid | Y |  | FK→bo_tro_chot_tuan.id |  |
| so_nhom_yeu | integer |  | 0 |  |  |
| nhom | jsonb |  | '[]'::jsonb |  |  |

## dang_yeu_hien_tai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| so_dang_yeu | integer |  |  |  |  |
| dang | jsonb |  | '[]'::jsonb |  |  |
| moc | date |  |  |  |  |
| tinh_at | timestamp with time zone |  | now() |  |  |
| so_nhom_yeu | integer |  | 0 |  |  |
| nhom | jsonb |  | '[]'::jsonb |  |  |

## danhgia_ai_job

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| mon | text |  |  |  |  |
| stat_sheet | jsonb |  |  |  |  |
| trang_thai | text |  | 'pending'::text |  | `pending` · `processing` · `done` · `failed` |
| attempt | integer |  | 0 |  |  |
| ket_qua | jsonb | Y |  |  |  |
| model | text | Y |  |  |  |
| usage | jsonb | Y |  |  |  |
| error | text | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| done_at | timestamp with time zone | Y |  |  |  |
| model_chon | text | Y |  |  |  |

## dash_viec_thang_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| loai | text |  |  | PK | `ta` · `gv` · `ops` |
| ym | text |  |  | PK |  |
| tinh_luc | timestamp with time zone |  |  |  |  |
| dong | jsonb |  |  |  |  |

## de_test_ghim

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tai_lieu_id | uuid |  |  | PK FK→tai_lieu.id |  |
| ghim_boi | uuid | Y |  |  |  |
| ghim_at | timestamp with time zone |  | now() |  |  |

## dht_hoan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| ngay | date |  | ((now() AT TIME ZONE 'Asia/Ho_Chi_Minh'::text))::date |  |  |
| so | integer |  |  |  |  |
| ly_do | text |  |  |  |  |
| ma_tham_chieu | text | Y |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## dht_tieu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| ngay | date |  |  |  |  |
| so | integer |  |  |  |  |
| nguon | text |  |  |  |  |
| ma_tham_chieu | text | Y |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## diem_thi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ky_thi_id | uuid |  |  | PK FK→ky_thi.id |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| diem | numeric | Y |  |  |  |
| band_luc_thi | text | Y |  |  |  |
| verdict | text |  |  |  | `dat` · `gan_dat` · `khong_dat` |
| vuot_band | boolean |  | false |  |  |
| graded_by | uuid | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| diem_co_ban | numeric | Y |  |  |  |
| diem_nang_cao | numeric | Y |  |  |  |
| full_diem | boolean |  | false |  |  |
| diem_thi_lai | numeric | Y |  |  |  |
| diem_thi_lai_co_ban | numeric | Y |  |  |  |
| diem_thi_lai_nang_cao | numeric | Y |  |  |  |
| full_thi_lai | boolean |  | false |  |  |
| nguon | text |  | 'tay'::text |  | `tay` · `cau` |
| diem_that | numeric | Y | 
CASE
    WHEN ((diem_co_ban IS NULL) AND (diem_nang_cao IS NULL)) THEN NULL::numeric
    ELSE round((COALESCE(diem_co_ban, (0)::numeric) + COALESCE(diem_nang_cao, (0)::numeric)), 2)
END |  |  |

## dtv_cau_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| uid | text |  |  | FK→dtv_nguoi_choi.uid |  |
| hoc_sinh_id | uuid | Y | 
CASE
    WHEN ("left"(uid, 3) = 'hs_'::text) THEN (substr(uid, 4))::uuid
    ELSE NULL::uuid
END |  |  |
| tran_id | uuid | Y |  | FK→dtv_tran.id |  |
| luot_id | uuid | Y |  | FK→dtv_thap_luot.id |  |
| mon | text |  |  |  |  |
| che_do | text |  |  |  |  |
| chu_de | text |  | ''::text |  |  |
| thu_tu | integer |  |  |  |  |
| ma_cau | text | Y |  |  |  |
| cau_id | text | Y |  |  |  |
| de | text | Y |  |  |  |
| tra_loi | text | Y |  |  |  |
| dung | boolean |  |  |  |  |
| ms | integer | Y |  |  |  |
| nguon_cham | text |  | 'client'::text |  | `client` · `server` |
| tao_at | timestamp with time zone |  | now() |  |  |
| dap_an | text | Y |  |  |  |
| tu_id | text | Y |  |  |  |
| de_id | uuid | Y |  | FK→dtv_de.id |  |

## dtv_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| uid | text |  |  | FK→dtv_nguoi_choi.uid |  |
| hoc_sinh_id | uuid | Y | 
CASE
    WHEN ("left"(uid, 3) = 'hs_'::text) THEN (substr(uid, 4))::uuid
    ELSE NULL::uuid
END |  |  |
| mon | text |  |  |  |  |
| che_do | text |  |  |  | `song_con` · `vo_tan` · `bot` |
| khoi | text |  |  |  |  |
| chu_de | text | Y |  |  |  |
| nhom | text |  |  |  |  |
| seed | text |  |  |  |  |
| ma_cau | text[] |  |  |  |  |
| so_cau | integer |  |  |  |  |
| giay_goc | integer |  |  |  |  |
| so_tra_loi | integer |  | 0 |  |  |
| so_dung | integer |  | 0 |  |  |
| so_sai | integer |  | 0 |  |  |
| phat_ms | integer |  | 0 |  |  |
| chet | boolean |  | false |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| bat_dau_at | timestamp with time zone | Y |  |  |  |
| cau_cuoi_at | timestamp with time zone | Y |  |  |  |
| ket_thuc_at | timestamp with time zone | Y |  |  |  |
| luot_id | uuid | Y |  |  |  |
| xao | text | Y | md5(((random())::text \|\| (clock_timestamp())::text)) |  |  |

## dtv_gop_tu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| uid | text |  |  | FK→dtv_nguoi_choi.uid |  |
| mon | text |  | 'Tiếng Anh'::text |  |  |
| en | text |  |  |  |  |
| vi | text |  |  |  |  |
| loai_tu | text |  | 'khong_ro'::text |  | `n` · `v` · `adj` · `adv` · `phr` · `khong_ro` |
| vi_du | text |  | ''::text |  |  |
| vi_du_vi | text |  | ''::text |  |  |
| trang_thai | text |  | 'cho_duyet'::text |  | `cho_duyet` · `da_duyet` · `tu_choi` |
| tao_at | timestamp with time zone |  | now() |  |  |

## dtv_gop_y

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| uid | text |  |  | FK→dtv_nguoi_choi.uid |  |
| noi_dung | text |  |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## dtv_mua

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| so | integer |  |  | PK |  |
| bat_dau_at | timestamp with time zone |  | now() |  |  |
| ghi_chu | text |  |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## dtv_nguoi_choi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| uid | text |  |  | PK |  |
| ma | text |  |  |  |  |
| ten | text |  |  |  |  |
| nv | text |  | 'tham_hiem_nam'::text |  |  |
| xp | integer |  | 0 |  |  |
| so_tran | integer |  | 0 |  |  |
| so_thang | integer |  | 0 |  |  |
| chuoi_thang | integer |  | 0 |  |  |
| chuoi_thang_max | integer |  | 0 |  |  |
| chuoi_ngay | integer |  | 0 |  |  |
| ngay_hoc_cuoi | date | Y |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| so_nho | jsonb |  | '{}'::jsonb |  |  |
| xp_dau_mua | integer |  | 0 |  |  |
| chuoi_thang_mua | integer |  | 0 |  |  |
| chuoi_thang_max_mua | integer |  | 0 |  |  |

## dtv_thap_luot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| uid | text |  |  | FK→dtv_nguoi_choi.uid |  |
| mon | text |  | 'Tiếng Anh'::text |  |  |
| che_do | text |  |  |  | `song_con` · `vo_tan` |
| ngay | date |  |  |  |  |
| tang | integer |  |  |  |  |
| sai | integer |  | 0 |  |  |
| ms | integer |  |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| nhom | text |  | ''::text |  |  |
| hoc_sinh_id | uuid | Y | 
CASE
    WHEN ("left"(uid, 3) = 'hs_'::text) THEN (substr(uid, 4))::uuid
    ELSE NULL::uuid
END |  |  |
| de_id | uuid | Y |  | FK→dtv_de.id |  |
| nguon_cham | text |  | 'client'::text |  | `client` · `server` |

## dtv_tran

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| uid | text |  |  | FK→dtv_nguoi_choi.uid |  |
| mon | text |  | 'Tiếng Anh'::text |  |  |
| che_do | text |  |  |  | `bot` · `doi` · `mang` · `giai` · `on_tap` · `noi_tu` |
| chu_de | text |  | 'tron'::text |  |  |
| ket_qua | text |  |  |  | `thang` · `thua` · `hoa` · `xong` |
| so_dung | integer |  |  |  |  |
| so_cau | integer |  |  |  |  |
| diem | integer |  | 0 |  |  |
| xp | integer |  | 0 |  |  |
| doi_thu | text | Y |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| hoc_sinh_id | uuid | Y | 
CASE
    WHEN ("left"(uid, 3) = 'hs_'::text) THEN (substr(uid, 4))::uuid
    ELSE NULL::uuid
END |  |  |
| de_id | uuid | Y |  | FK→dtv_de.id |  |
| nguon_cham | text |  | 'client'::text |  | `client` · `server` |

## game_bxh_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| game | text |  |  | PK |  |
| bo | text |  |  | PK |  |
| cau | text |  |  | PK |  |
| ten_key | text |  |  | PK |  |
| ten | text |  |  |  |  |
| diem | integer |  |  |  |  |
| ms | integer |  |  |  |  |
| dung | boolean |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## game_bxh_man

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| game | text |  |  | PK |  |
| bo | text |  |  | PK |  |
| muc | text |  |  | PK | `de` · `vua` · `kho` |
| ten_key | text |  |  | PK |  |
| ten | text |  |  |  |  |
| luot | uuid |  |  |  |  |
| diem | integer |  |  |  |  |
| ms | integer |  |  |  |  |
| giai | smallint |  |  |  |  |
| xong | smallint |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |
| sua_at | timestamp with time zone |  | now() |  |  |

## game_lop_qua_dac_biet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| qua | text |  |  | PK |  |
| giai | smallint |  |  | PK |  |
| ti_le_pt | numeric |  |  |  |  |

## game_lop_thuong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| game | text |  |  | PK |  |
| giai | smallint |  |  | PK |  |
| exp | integer |  |  | PK |  |
| ti_le | integer |  |  |  |  |

## game_xep_chu_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bo | text |  |  | PK | `vn` · `kd` · `en` |
| cau | text |  |  | PK |  |
| ten_key | text |  |  | PK |  |
| ten | text |  |  |  |  |
| diem | integer |  |  |  |  |
| ms | integer |  |  |  |  |
| dung | boolean |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## game_xep_chu_man

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bo | text |  |  | PK | `vn` · `kd` · `en` |
| muc | text |  |  | PK | `de` · `vua` · `kho` |
| ten_key | text |  |  | PK |  |
| ten | text |  |  |  |  |
| luot | uuid |  |  |  |  |
| diem | integer |  |  |  |  |
| ms | integer |  |  |  |  |
| giai | smallint |  |  |  |  |
| xong | smallint |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |
| sua_at | timestamp with time zone |  | now() |  |  |

## gami_elo

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| elo | integer |  | 1000 |  |  |
| sessions_played | integer |  | 0 |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| mon | text |  |  |  |  |

## gami_elo_history

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| phase | text |  |  |  |  |
| elo_before | integer |  |  |  |  |
| expected | numeric |  |  |  |  |
| actual | numeric |  |  |  |  |
| delta | integer |  |  |  |  |
| elo_after | integer |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mon | text | Y |  |  |  |
| rank | integer | Y |  |  |  |
| rank_total | integer | Y |  |  |  |

## gami_exp_ledger

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| source | text |  |  |  |  |
| amount | integer |  |  |  |  |
| ref_buoi_hoc_id | uuid | Y |  | FK→buoi_hoc.id |  |
| note | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mon | text | Y |  |  |  |
| bu_tru_buoi_huy | boolean |  | false |  |  |

## gami_grades

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| problem_id | uuid |  |  | FK→gami_session_problems.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| result | text |  |  |  | `correct` · `partial` · `wrong` |
| presentation | text |  |  |  | `clean` · `ok` · `sloppy` |
| speed | text |  |  |  | `fast` · `normal` · `slow` |
| points | numeric |  |  |  |  |
| graded_by | uuid | Y |  |  |  |
| graded_at | timestamp with time zone |  | now() |  |  |
| loi | jsonb |  | '[]'::jsonb |  |  |
| muc | smallint | Y |  |  |  |
| bai_lam_cau_id | uuid | Y |  | FK→bai_lam_cau.id |  |
| nhan_xet | text | Y |  |  |  |
| diem_dat | numeric | Y |  |  |  |
| y_ket_qua | jsonb | Y |  |  |  |

## gami_mua

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mua | text |  |  | PK |  |
| thang_dau | text |  |  |  |  |
| thang_cuoi | text |  |  |  |  |
| hh_thang_cuoi | text |  |  |  |  |

## gami_session_problems

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| phase | text |  |  |  | `ingame` · `et` · `mt` · `btvn` |
| problem_no | integer |  |  |  |  |
| opened_at | timestamp with time zone |  | now() |  |  |
| deadline_at | timestamp with time zone | Y |  |  |  |
| hidden | boolean |  | false |  |  |
| ma_dang | text | Y |  |  |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| ma_cau | text | Y |  |  |  |
| hinh_y_id | uuid | Y |  | FK→hinh_y.id |  |
| ngu_canh_luot | text | Y |  |  | `mo_hinh` · `dang` · `luyen_de` |
| hinh_baitoan_id | uuid | Y |  | FK→hinh_baitoan.id |  |
| hinh_bien_the_id | uuid | Y |  | FK→hinh_baitoan_bien_the.id |  |
| hinh_nhan | text | Y |  |  |  |
| diem_toi_da | numeric | Y |  |  |  |
| nang_cao | boolean |  | false |  |  |
| ngoai_de | boolean |  | false |  |  |
| ma_dang_cu | text | Y |  |  |  |

## gay_chot_thang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ky | date |  |  | PK |  |
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| so_gay_danh | integer |  |  |  |  |
| so_gay_go | integer |  |  |  |  |
| so_gay_chot | integer |  |  |  |  |
| don_gia | integer |  |  |  |  |
| tien_phat | integer |  |  |  |  |
| snapshot | jsonb |  |  |  |  |
| nguoi_chot | uuid |  |  | FK→nhan_su.id |  |
| chot_at | timestamp with time zone |  | now() |  |  |

## gay_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| nguon | text |  |  |  | `vanhanh` · `giaoviec` |
| ref_key | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| deadline_at | timestamp with time zone | Y |  |  |  |
| tre_phut | integer | Y |  |  |  |
| trang_thai | text |  | 'cho'::text |  | `cho` · `da_danh` · `bo_qua` |
| so_gay | integer |  | 1 |  |  |
| nguoi_quyet | uuid | Y |  | FK→nhan_su.id |  |
| quyet_at | timestamp with time zone | Y |  |  |  |
| ly_do_bo_qua | text | Y |  |  |  |
| ledger_id | uuid | Y |  | FK→gay_ledger.id |  |
| created_at | timestamp with time zone |  | now() |  |  |

## gay_hoat_dong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text | Y |  |  |  |
| so_gay_mac_dinh | integer |  | 1 |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## gay_ledger

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| ky | date |  | (date_trunc('month'::text, (now() AT TIME ZONE 'Asia/Ho_Chi_Minh'::text)))::date |  |  |
| so_gay | integer |  |  |  |  |
| loai | text |  |  |  | `tu_dong` · `thu_cong` · `go` |
| loi_id | uuid | Y |  | FK→gay_loi.id |  |
| hoat_dong_id | uuid | Y |  | FK→gay_hoat_dong.id |  |
| ly_do | text | Y |  |  |  |
| ref_loai | text | Y |  |  |  |
| ref_id | text | Y |  |  |  |
| nguoi_tao | uuid |  |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| thu_hoi_at | timestamp with time zone | Y |  |  |  |
| nguoi_thu_hoi | uuid | Y |  | FK→nhan_su.id |  |
| thu_hoi_ly_do | text | Y |  |  |  |
| ref_mo_ta | text | Y |  |  |  |

## gay_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bang | text |  |  |  |  |
| row_id | uuid |  |  |  |  |
| hanh_dong | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb |  |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## gay_loi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma | text | Y |  |  |  |
| ten | text |  |  |  |  |
| mo_ta | text | Y |  |  |  |
| so_gay_mac_dinh | integer |  | 1 |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## giai_thuong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| thang | date |  |  |  |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| mon | text |  |  |  |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| loai_giai | text |  |  |  | `xuat_sac` · `tien_bo` · `cham_chi` |
| duyet_boi | uuid |  |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone |  | now() |  |  |
| cong_bo_at | timestamp with time zone | Y |  |  |  |

## giai_thuong_gia_tri

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| khoi_tu | integer |  |  | PK |  |
| khoi_den | integer |  |  | PK |  |
| xu | integer |  |  |  |  |
| ghi_chu | text | Y |  |  |  |

## giai_thuong_lop_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| lop_id | uuid |  |  | PK FK→lop.id |  |
| thang | date |  |  | PK |  |
| loai_giai | text |  |  | PK | `xuat_sac` · `tien_bo` · `cham_chi` |
| chot_at | timestamp with time zone |  | now() |  |  |
| chot_boi | uuid | Y |  | FK→nhan_su.id |  |

## giai_thuong_lop_thang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| lop_id | uuid |  |  | PK FK→lop.id |  |
| thang | date |  |  | PK |  |
| hoan_thanh_at | timestamp with time zone | Y |  |  |  |
| hoan_thanh_boi | uuid | Y |  | FK→nhan_su.id |  |

## giai_thuong_slot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| lop_id | uuid |  |  | PK FK→lop.id |  |
| thang | date |  |  | PK |  |
| xuat_sac | integer |  |  |  |  |
| tien_bo | integer |  |  |  |  |
| cham_chi | integer |  |  |  |  |
| cap_nhat_boi | uuid | Y |  | FK→nhan_su.id |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |

## giai_thuong_xs_khoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| thang | date |  |  | PK |  |
| mon | text |  |  | PK |  |
| khoi | text |  |  | PK |  |
| giai_thuong_id | uuid |  |  |  |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| chon_boi | uuid | Y |  | FK→nhan_su.id |  |
| chon_at | timestamp with time zone |  | now() |  |  |

## giai_thuong_xs_khoi_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('giai_thuong_xs_khoi_log_id_seq'::regclass) | PK |  |
| thang | date |  |  |  |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| hs_cu | uuid | Y |  |  |  |
| hs_moi | uuid | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## gtt_ca

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| lop_id | uuid |  |  | PK FK→lop.id |  |
| ngay | date |  |  | PK |  |
| buoi_id | uuid |  |  | FK→tai_lieu_phan.id |  |
| mon | text |  |  |  |  |
| sua_boi | uuid | Y |  | FK→nhan_su.id |  |
| sua_at | timestamp with time zone |  | now() |  |  |

## gtt_ca_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| lop_id | uuid |  |  |  |  |
| ngay | date |  |  |  |  |
| buoi_cu | uuid | Y |  |  |  |
| buoi_moi | uuid | Y |  |  |  |
| nhan_su_id | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |
| viec | text | Y |  |  | `mt_dat` · `mt_bo` |

## gtt_ca_mt

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| lop_id | uuid |  |  | PK FK→lop.id |  |
| ngay | date |  |  | PK |  |
| mon | text |  |  |  |  |
| dat_boi | uuid | Y |  | FK→nhan_su.id |  |
| dat_at | timestamp with time zone |  | now() |  |  |

## gtt_duyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| so | bigint |  |  |  |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| tuan | date |  |  |  |  |
| hanh_dong | text |  |  |  | `gui` · `duyet` · `tra_lai` |
| ghi_chu | text | Y |  |  |  |
| khung | jsonb | Y |  |  |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |

## han_nop_ngoai_le

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| lop_id | uuid |  |  | PK FK→lop.id |  |
| loai | text |  |  | PK | `et` · `btvn` |
| so_phut_lech | integer |  |  |  |  |
| ly_do | text | Y |  |  |  |
| created_by | uuid | Y |  | FK→nhan_su.id |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| thu_bat_dau | smallint |  | 0 | PK |  |

## han_nop_ngoai_le_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('han_nop_ngoai_le_log_id_seq'::regclass) | PK |  |
| lop_id | uuid |  |  |  |  |
| loai | text |  |  |  |  |
| actor | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |
| so_phut_cu | integer | Y |  |  |  |
| so_phut_moi | integer | Y |  |  |  |
| ly_do | text | Y |  |  |  |
| thu_bat_dau | smallint | Y |  |  |  |

## hau_kiem

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| loai | text |  |  |  | `gay_ledger` · `gay_bo_qua` · `viec_van_hanh` · `ca_nhe` |
| ref_id | uuid |  |  |  |  |
| ket_qua | text |  |  |  | `dong_y` · `da_sua` |
| ghi_chu | text | Y |  |  |  |
| nguoi | uuid |  |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |

## he_thong_bi_mat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| khoa | text |  |  | PK |  |
| gia_tri | text |  |  |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## he_thong_cong_tac

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| bat | boolean |  | false |  |  |
| mo_ta | text |  |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| updated_by | uuid | Y | jwt_uid() |  |  |

## he_thong_cong_tac_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| ma | text |  |  |  |  |
| cu | boolean | Y |  |  |  |
| moi | boolean |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hgt_ban_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  | ('GT'::text \|\| lpad((nextval('hgt_dang_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ma_chu_de | text |  |  |  |  |
| ten_chu_de | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ten_chuyen_de | text |  |  |  |  |
| ten_dang | text |  |  |  |  |
| muc_do | smallint |  |  |  |  |
| bac_toi_thieu | text |  |  | FK→lop_bac.ma |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| gop_vao | text | Y |  |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_bdm_cau_thieu_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hgt_cau_hoi.ma_cau |  |
| chu_de_id | text | Y |  | FK→dai_bdm_chu_de.id |  |
| ly_do | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_bdm_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hgt_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→dai_bdm_dang_bai.id |  |
| chac | text |  | 'vua'::text |  | `cao` · `vua` |
| ly_do | text |  | ''::text |  |  |
| nguon | text |  | 'ai'::text |  | `nguoi` · `ai` |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |
| dang_bai_id_2 | text | Y |  |  |  |
| ly_do_2 | text | Y |  |  |  |

## hgt_bdm_gan_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hgt_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→dai_bdm_dang_bai.id |  |
| nguon | text |  |  |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_bdm_kho_ds

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hgt_cau_hoi.ma_cau |  |
| chu_de_id | text |  |  | FK→dai_bdm_chu_de.id |  |
| nguon | text |  | 'ai'::text |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hgt_bdm_kiem_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hgt_cau_hoi.ma_cau |  |
| dang_bai_ai_id | text |  |  | FK→dai_bdm_dang_bai.id |  |
| ket_qua | text |  |  |  | `giu` · `doi` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_bdm_tu_choi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('hgt_bdm_tu_choi_id_seq2'::regclass) | PK |  |
| ma_cau | text |  |  | FK→hgt_cau_hoi.ma_cau |  |
| dang_bai_ai_id | text | Y |  | FK→dai_bdm_dang_bai.id |  |
| hang | text |  |  |  | `de_xuat` · `mau` · `thieu` · `trong` |
| kho_rac | boolean |  | false |  |  |
| ly_do | text |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_cau_form_tn

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→hgt_cau_hoi.ma_cau |  |
| lua_chon | jsonb |  |  |  |  |
| dap_an | text |  |  |  | `A` · `B` · `C` · `D` |
| key_gia_tri | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| sinh_at | timestamp with time zone |  | now() |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| sua_truoc_duyet | boolean |  | false |  |  |
| tu_choi_ly_do | text | Y |  |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_cau_hoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('GC'::text \|\| lpad((nextval('hgt_cau_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| dang_chinh | text |  |  | FK→hgt_ban_do.ma_dang |  |
| loai_cau | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| nguon | text |  | 'le'::text |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| parent_ma_cau | text | Y |  | FK→hgt_cau_hoi.ma_cau |  |
| clone_method | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| ma_cum | text | Y |  | FK→hgt_cum_bai.ma_cum |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| giai_method | text | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| dap_an_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| ai_de_xuat_at | timestamp with time zone | Y |  |  |  |
| kiem_may | text | Y |  |  | `khop` · `nghi` · `khong_kiem_duoc` |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| kiem_may_boi | text | Y |  |  | `mcq-auto` · `claude_code` · `nguoi` |
| kiem_may_ghi | text | Y |  |  |  |
| duyet_nguon | text | Y |  |  | `nguoi` · `may` · `ai` |
| dang_ai_de_xuat | text | Y |  |  |  |
| kiem_may_lo | uuid | Y |  | FK→kho_kiem_lo.id |  |
| kho_chuan | boolean | Y | _kho_cau_chuan(da_duyet, kiem_may, created_at, giai_method) |  |  |
| ten_de_goc | text | Y |  |  |  |
| nguon_loai | text | Y |  |  |  |
| muc_cau | smallint | Y |  |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_cau_hoi_yeu_cau_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→hgt_cau_hoi.ma_cau |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| nguoi_giai | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'cho_claude'::text |  | `cho_claude` · `da_xong` · `dang_giai` · `cho_duyet` · `can_sua` · `da_duyet` · `da_tra` · `qua_han` · `tu_choi_3` · `cho_claude` · `da_xong` |
| han_at | timestamp with time zone | Y |  |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y |  |  |  |
| loi_giai_nhap | text | Y |  |  |  |
| anh_nhap | text | Y |  |  |  |
| dap_an_nhap | text | Y |  |  |  |
| tu_choi_lan | integer |  | 0 |  |  |
| ly_do_tu_choi | text | Y |  |  |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| so_ky_tu | integer | Y | length(COALESCE(loi_giai_nhap, ''::text)) |  |  |
| so_cong_thuc | integer | Y | ((length(COALESCE(loi_giai_nhap, ''::text)) - length(replace(COALESCE(loi_giai_nhap, ''::text), '$'::text, ''::text))) / 2) |  |  |
| loi_giai_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| che_do | text |  | 'giai'::text |  | `giai` · `hoan_thien` |
| y_nhap | jsonb | Y |  |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_cau_khuon

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hgt_cau_hoi.ma_cau |  |
| khuon | text |  |  |  |  |
| nguon | text |  |  |  | `chep_ma_cu` · `may` · `nguoi` |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hgt_cau_menh_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau_cha | text |  |  | FK→hgt_cau_hoi.ma_cau |  |
| thu_tu | integer |  |  |  |  |
| dang_chinh | text |  |  | FK→hgt_ban_do.ma_dang |  |
| dang_ai_de_xuat | text | Y |  |  |  |
| noi_dung | text |  |  |  |  |
| dung | boolean |  |  |  |  |
| loi_giai | text | Y |  |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| duyet_nguon | text | Y |  |  |  |
| kiem_may | text | Y |  |  | `khop` · `nghi` · `khong_kiem_duoc` |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |

## hgt_chuyen_de_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_chuyen_de | text |  |  | PK |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| khong_can | boolean |  | false |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_cum_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  | ('GCUM'::text \|\| lpad((nextval('hgt_cum_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ma_dang | text |  |  | FK→hgt_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| thu_tu | smallint |  | 1 |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_cum_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  |  | PK FK→hgt_cum_bai.ma_cum |  |
| tien_de_ma_cum | text |  |  | PK FK→hgt_cum_bai.ma_cum |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_dang_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→hgt_ban_do.ma_dang |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_dang_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→hgt_ban_do.ma_dang |  |
| tien_de_ma_dang | text |  |  | PK FK→hgt_ban_do.ma_dang |  |
| kho | text |  | 'hgt'::text |  |  |

## hgt_mcq_rule

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| vi_du | text | Y |  |  |  |
| nhom | text |  |  |  | `khai_niem` · `tinh` |
| ap_dung | text[] |  | '{}'::text[] |  |  |
| du_phong | boolean |  | false |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hgt'::text |  |  |

## hinh_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  | 'Toán'::text |  |  |
| ma_bai | text |  | ('HLB'::text \|\| lpad((nextval('hinh_bai_v3_seq'::regclass))::text, 5, '0'::text)) |  |  |
| de_bai | text |  |  |  |  |
| anh_de | text | Y |  |  |  |
| nguon | text | Y |  |  |  |
| khoi | text | Y |  |  |  |
| trang_thai | text |  | 'tam'::text |  | `tam` · `chinh` |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| mo_hinh_id | uuid | Y |  | FK→hinh_mo_hinh.id |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| gia_thiet_chung | text | Y |  |  |  |
| nguon_ma_cau | text | Y |  |  |  |
| huong_dan | text | Y |  |  |  |
| can_tach_tay | boolean |  | false |  |  |
| loai_cau | text |  | 'tu_luan'::text |  | `tu_luan` · `trac_nghiem` · `dung_sai` · `tra_loi_ngan` |
| bo_qua_at | timestamp with time zone | Y |  |  |  |
| bo_qua_boi | uuid | Y |  | FK→nhan_su.id |  |
| bo_qua_ly_do | text | Y |  |  |  |

## hinh_bai_trang_thai_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('hinh_bai_trang_thai_log_id_seq'::regclass) | PK |  |
| bai_id | uuid |  |  | FK→hinh_bai.id |  |
| hanh_dong | text |  |  |  | `bo_qua` · `khoi_phuc` · `doi_loai` |
| loai_cau_cu | text | Y |  |  |  |
| loai_cau_moi | text | Y |  |  |  |
| ly_do | text | Y |  |  |  |
| boi | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |

## hinh_baitoan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  | 'Toán'::text |  |  |
| ma | text |  |  |  |  |
| phat_bieu | text |  |  |  |  |
| mo_hinh_id | uuid |  |  | FK→hinh_mo_hinh.id |  |
| cap | smallint |  |  |  |  |
| de_bai_chuan | text | Y |  |  |  |
| anh_chuan | text | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| gia_thiet_phu | text | Y |  |  |  |
| gia_thiet_rieng | text | Y |  |  |  |
| gt_thay_the | boolean |  | false |  |  |
| loi_giai_ai | text | Y |  |  |  |
| dap_an_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| ai_de_xuat_at | timestamp with time zone | Y |  |  |  |
| thu_tu | integer | Y |  |  |  |
| la_trong_diem | boolean |  | false |  |  |

## hinh_baitoan_bien_the

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| baitoan_id | uuid |  |  | FK→hinh_baitoan.id |  |
| mon | text |  | 'Toán'::text |  |  |
| kieu | text |  | 'doi_dinh'::text |  | `doi_so` · `doi_dinh` · `ca_hai` |
| de_bai | text |  | ''::text |  |  |
| anh | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_loi_giai | text | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| lua_id | uuid | Y |  |  |  |
| tien_de_ids | uuid[] |  | '{}'::uuid[] |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| giai_method | text | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| dap_an_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| ai_de_xuat_at | timestamp with time zone | Y |  |  |  |

## hinh_baitoan_bo_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| baitoan_id | uuid |  |  | FK→hinh_baitoan.id |  |
| bo_de_id | uuid |  |  | FK→hinh_bo_de.id |  |
| nguon | text |  | 'nguoi'::text |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hinh_baitoan_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| baitoan_id | uuid |  |  | FK→hinh_baitoan.id |  |
| dang_id | uuid |  |  | FK→hinh_dang.id |  |
| nguon | text |  | 'nguoi'::text |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hinh_baitoan_do_kho

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| baitoan_id | uuid |  |  | FK→hinh_baitoan.id |  |
| do_kho | smallint |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hinh_baitoan_yeu_cau_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| baitoan_id | uuid |  |  | FK→hinh_baitoan.id |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| nguoi_giai | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'cho_claude'::text |  | `cho_claude` · `da_xong` · `dang_giai` · `cho_duyet` · `can_sua` · `da_duyet` · `da_tra` · `qua_han` · `tu_choi_3` · `cho_claude` · `da_xong` |
| han_at | timestamp with time zone | Y |  |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y |  |  |  |
| loi_giai_nhap | text | Y |  |  |  |
| anh_nhap | text | Y |  |  |  |
| dap_an_nhap | text | Y |  |  |  |
| tu_choi_lan | integer |  | 0 |  |  |
| ly_do_tu_choi | text | Y |  |  |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| so_ky_tu | integer | Y | length(COALESCE(loi_giai_nhap, ''::text)) |  |  |
| so_cong_thuc | integer | Y | ((length(COALESCE(loi_giai_nhap, ''::text)) - length(replace(COALESCE(loi_giai_nhap, ''::text), '$'::text, ''::text))) / 2) |  |  |
| loi_giai_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| che_do | text |  | 'giai'::text |  | `giai` · `hoan_thien` |
| y_nhap | jsonb | Y |  |  |  |

## hinh_ban_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang_hinh | text |  | ('HD'::text \|\| lpad((nextval('hinh_dang_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ma_mang | text |  |  |  |  |
| ten_mang | text |  |  |  |  |
| ma_loai_ch | text |  |  |  |  |
| ten_loai_ch | text |  |  |  |  |
| ten_dang | text |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| bac_toi_thieu | text |  |  | FK→lop_bac.ma |  |

## hinh_bien_the_yeu_cau_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bien_the_id | uuid |  |  | FK→hinh_baitoan_bien_the.id |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| nguoi_giai | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'cho_claude'::text |  | `cho_claude` · `da_xong` · `dang_giai` · `cho_duyet` · `can_sua` · `da_duyet` · `da_tra` · `qua_han` · `tu_choi_3` · `cho_claude` · `da_xong` |
| han_at | timestamp with time zone | Y |  |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y |  |  |  |
| loi_giai_nhap | text | Y |  |  |  |
| anh_nhap | text | Y |  |  |  |
| dap_an_nhap | text | Y |  |  |  |
| tu_choi_lan | integer |  | 0 |  |  |
| ly_do_tu_choi | text | Y |  |  |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| so_ky_tu | integer | Y | length(COALESCE(loi_giai_nhap, ''::text)) |  |  |
| so_cong_thuc | integer | Y | ((length(COALESCE(loi_giai_nhap, ''::text)) - length(replace(COALESCE(loi_giai_nhap, ''::text), '$'::text, ''::text))) / 2) |  |  |
| loi_giai_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| che_do | text |  | 'giai'::text |  | `giai` · `hoan_thien` |
| y_nhap | jsonb | Y |  |  |  |

## hinh_bo_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  | 'Toán'::text |  |  |
| ma | text |  | ('BD.'::text \|\| lpad((nextval('hinh_bo_de_seq'::regclass))::text, 3, '0'::text)) |  |  |
| ten | text |  |  |  |  |
| phat_bieu | text | Y |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| khoi | text | Y |  |  |  |
| mo_ta | text |  | ''::text |  |  |

## hinh_bo_de_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bo_de_id | uuid |  |  | PK FK→hinh_bo_de.id |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |

## hinh_bo_de_vi_du

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bo_de_id | uuid |  |  | PK FK→hinh_bo_de.id |  |
| noi_dung | text | Y |  |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y | now() |  |  |

## hinh_cach_bo_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| cach_id | uuid |  |  | PK FK→hinh_cach_giai.id |  |
| bo_de_id | uuid |  |  | PK FK→hinh_bo_de.id |  |

## hinh_cach_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| baitoan_id | uuid |  |  | FK→hinh_baitoan.id |  |
| ten | text | Y |  |  |  |
| dang_id | uuid | Y |  | FK→hinh_dang.id |  |
| loi_giai | text | Y |  |  |  |
| anh_loi_giai | text | Y |  |  |  |
| la_mac_dinh | boolean |  | false |  |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| giai_method | text | Y |  |  |  |

## hinh_cach_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| cach_id | uuid |  |  | PK FK→hinh_cach_giai.id |  |
| tien_de_id | uuid |  |  | PK FK→hinh_baitoan.id |  |
| keo_gt_phu | boolean |  | false |  |  |

## hinh_cau_de_xuat_mo_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hinh_hoc_cau_hoi.ma_cau |  |
| mo_hinh_id | uuid |  |  | FK→hinh_mo_hinh.id |  |
| mo_hinh_id_2 | uuid | Y |  | FK→hinh_mo_hinh.id |  |
| chac | text |  |  |  | `cao` · `vua` |
| ly_do | text | Y |  |  |  |
| lo | text |  |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## hinh_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  | 'Toán'::text |  |  |
| ma | text |  | ('DH.'::text \|\| lpad((nextval('hinh_dang_v3_seq'::regclass))::text, 3, '0'::text)) |  |  |
| ten | text |  |  |  |  |
| cap | text |  |  |  | `loai_ch` · `dang` |
| cha_id | uuid | Y |  | FK→hinh_dang.id |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| khoi | text | Y |  |  |  |
| mo_ta | text |  | ''::text |  |  |

## hinh_dang_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| dang_id | uuid |  |  | PK FK→hinh_dang.id |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |

## hinh_dang_vi_du

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| dang_id | uuid |  |  | PK FK→hinh_dang.id |  |
| noi_dung | text | Y |  |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y | now() |  |  |

## hinh_form_dien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| cach_giai_id | uuid | Y |  | FK→hinh_cach_giai.id |  |
| bien_the_id | uuid | Y |  | FK→hinh_baitoan_bien_the.id |  |
| loi_giai_bam | text |  |  |  |  |
| buoc | jsonb |  |  |  |  |
| o | jsonb |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| sinh_at | timestamp with time zone |  | now() |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| sua_truoc_duyet | boolean |  | false |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| tu_choi_ly_do | text | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hinh_giao_trinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| khoi | text |  |  |  |  |
| mon | text |  | 'Toán'::text |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hinh_gt_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_id | uuid |  |  | FK→hinh_gt_buoi.id |  |
| phan | text |  |  |  | `lop` · `nha` · `et` · `mt` |
| loai | text |  |  |  | `chuan` · `bienthe` · `y` · `ghep` · `bai` |
| ref_id | uuid | Y |  |  |  |
| ghep_node_ids | uuid[] |  | '{}'::uuid[] |  |  |
| lua_id | uuid | Y |  |  |  |
| an_de | boolean |  | false |  |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| so_dong | integer | Y |  |  |  |
| hinh_che_do | text |  | 'hien'::text |  | `hien` · `o_trong` · `khong` |

## hinh_gt_buoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| thu_tu | integer |  | 0 |  |  |
| tieu_de | text | Y |  |  |  |
| mo_hinh_chinh_id | uuid | Y |  | FK→hinh_mo_hinh.id |  |
| giao_trinh_id | uuid | Y |  | FK→hinh_giao_trinh.id |  |
| lop_id | uuid | Y |  |  |  |
| ngay | date | Y |  |  |  |
| stt_lop | integer | Y |  |  |  |
| nguon_buoi_id | uuid | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| cau_hinh | jsonb |  | '{}'::jsonb |  |  |
| file_urls | jsonb |  | '{}'::jsonb |  |  |

## hinh_hoc_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_bai | text |  | ('HH'::text \|\| lpad((nextval('hinh_hoc_bai_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ten_bai | text |  |  |  |  |
| thu_tu | smallint |  | 1 |  |  |
| bac_toi_thieu | text | Y |  | FK→lop_bac.ma |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| ma_dang | text | Y | ma_bai |  |  |
| ten_dang | text | Y | ten_bai |  |  |
| muc_do | smallint | Y |  |  |  |
| ma_chuyen_de | text | Y |  |  |  |
| ten_chuyen_de | text | Y |  |  |  |
| chu_de_id | text | Y |  | FK→dai_bdm_chu_de.id |  |
| mo_ta | text |  | ''::text |  |  |
| vi_du | text |  | ''::text |  |  |
| vi_du_file_url | text | Y |  |  |  |
| vi_du_ten_file | text | Y |  |  |  |

## hinh_hoc_bai_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_bai | text |  |  | PK FK→hinh_hoc_bai.ma_bai |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| ma_dang | text | Y | ma_bai |  |  |

## hinh_hoc_bai_y

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_bai_y | text |  | ('HHB'::text \|\| lpad((nextval('hinh_hoc_bai_y_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| dang_chinh | text |  |  | FK→hinh_hoc_bai.ma_bai |  |
| loi_dan | text |  |  |  |  |
| anh_de | text | Y |  |  |  |
| ma_cau_goc | text | Y |  | FK→hinh_hoc_cau_hoi.ma_cau |  |
| thu_tu | integer |  | 0 |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hinh_hoc_cau_form_tn

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→hinh_hoc_cau_hoi.ma_cau |  |
| lua_chon | jsonb |  |  |  |  |
| dap_an | text |  |  |  | `A` · `B` · `C` · `D` |
| key_gia_tri | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| sinh_at | timestamp with time zone |  | now() |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| sua_truoc_duyet | boolean |  | false |  |  |
| tu_choi_ly_do | text | Y |  |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hinh_hoc_cau_hoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('HHC'::text \|\| lpad((nextval('hinh_hoc_cau_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| dang_chinh | text |  |  | FK→hinh_hoc_bai.ma_bai |  |
| ma_cum | text | Y |  | FK→hinh_hoc_cum_bai.ma_cum |  |
| mo_hinh_id | uuid | Y |  | FK→hinh_mo_hinh.id |  |
| noi_dung | text |  |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| thu_tu | smallint |  | 1 |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| loai_cau | text |  | 'tu_luan'::text |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| nguon | text |  | 'le'::text |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| parent_ma_cau | text | Y |  | FK→hinh_hoc_cau_hoi.ma_cau |  |
| clone_method | text | Y |  |  |  |
| dang_ai_de_xuat | text | Y |  |  |  |
| giai_method | text | Y |  |  |  |
| kiem_may | text | Y |  |  |  |
| kiem_may_boi | text | Y |  |  |  |
| kiem_may_ghi | text | Y |  |  |  |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| duyet_nguon | text | Y |  |  | `nguoi` · `may` · `ai` |
| bai_y | text | Y |  | FK→hinh_hoc_bai_y.ma_bai_y |  |
| nhan_y | text | Y |  |  |  |
| cau_hoi_y | text | Y |  |  |  |
| da_biet | text | Y |  |  |  |
| rut_khoi_kho | boolean |  | false |  |  |
| kho_chuan | boolean | Y | ((NOT rut_khoi_kho) AND (da_duyet OR (kiem_may IS DISTINCT FROM 'nghi'::text))) |  |  |
| gia_thiet_them | text | Y |  |  |  |

## hinh_hoc_cau_hoi_yeu_cau_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→hinh_hoc_cau_hoi.ma_cau |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| nguoi_giai | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'cho_claude'::text |  | `cho_claude` · `da_xong` · `dang_giai` · `cho_duyet` · `can_sua` · `da_duyet` · `da_tra` · `qua_han` · `tu_choi_3` · `cho_claude` · `da_xong` |
| han_at | timestamp with time zone | Y |  |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y |  |  |  |
| loi_giai_nhap | text | Y |  |  |  |
| anh_nhap | text | Y |  |  |  |
| dap_an_nhap | text | Y |  |  |  |
| tu_choi_lan | integer |  | 0 |  |  |
| ly_do_tu_choi | text | Y |  |  |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| so_ky_tu | integer | Y |  |  |  |
| so_cong_thuc | integer | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| che_do | text |  | 'giai'::text |  | `giai` · `hoan_thien` |
| y_nhap | jsonb | Y |  |  |  |

## hinh_hoc_cau_lop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('HHL'::text \|\| lpad((nextval('hinh_hoc_cau_lop_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| mon | text |  | 'Toán'::text |  |  |
| dang_bai_id | text |  |  | FK→hinh_hoc_bai.ma_bai |  |
| vai | text |  |  |  | `giang` · `luyen` |
| thu_tu | integer |  | 0 |  |  |
| loai_cau | text |  | 'tu_luan'::text |  | `tu_luan` · `trac_nghiem` · `tra_loi_ngan` · `dung_sai` |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| nguon | text | Y |  |  |  |
| nguon_ma_cau | text | Y |  |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_by | uuid | Y | jwt_uid() |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hinh_hoc_cau_so_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hinh_hoc_cau_hoi.ma_cau |  |
| mau_chot | text |  |  |  |  |
| nut | jsonb |  |  |  |  |
| nguon | text |  | 'claude'::text |  | `claude` · `nguoi` |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hinh_hoc_cum_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  | ('HHCUM'::text \|\| lpad((nextval('hinh_hoc_cum_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ma_dang | text |  |  | FK→hinh_hoc_bai.ma_bai |  |
| ten | text | Y |  |  |  |
| thu_tu | smallint |  | 1 |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hinh_hoc_cum_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  |  | PK FK→hinh_hoc_cum_bai.ma_cum |  |
| tien_de_ma_cum | text |  |  | PK FK→hinh_hoc_cum_bai.ma_cum |  |

## hinh_hoc_kho_ds

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hinh_hoc_cau_hoi.ma_cau |  |
| chu_de_id | text |  |  | FK→dai_bdm_chu_de.id |  |
| nguon | text |  | 'ai'::text |  | `nguoi` · `ai` |
| actor | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hinh_hoc_mcq_rule

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| vi_du | text | Y |  |  |  |
| nhom | text |  |  |  | `khai_niem` · `tinh` |
| ap_dung | text[] |  | '{}'::text[] |  |  |
| du_phong | boolean |  | false |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hinh_linkgen_jobs

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_id | uuid |  |  | PK |  |
| phan | text |  |  | PK | `lop` · `nha` · `et` |
| status | text |  | 'pending'::text |  | `pending` · `processing` · `done` · `failed` |
| attempt | integer |  | 0 |  |  |
| error | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hinh_loi_cm

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text | Y |  |  |  |
| nhom_hoan_doi | text[] |  | '{}'::text[] |  |  |

## hinh_ly_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| nhom | text |  |  |  |  |
| ten | text |  |  |  |  |
| phat_bieu | text | Y |  |  |  |
| tuong_duong | text[] |  | '{}'::text[] |  |  |
| khoi | text[] |  | '{}'::text[] |  |  |
| duc | boolean |  | true |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hinh_mo_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  | 'Toán'::text |  |  |
| ma | text |  | ('MH.'::text \|\| lpad((nextval('hinh_mo_hinh_seq'::regclass))::text, 3, '0'::text)) |  |  |
| ten | text |  |  |  |  |
| gia_thiet | text |  |  |  |  |
| gia_thiet_them | text | Y |  |  |  |
| anh_cau_hinh | text | Y |  |  |  |
| la_goc_ho | boolean |  | false |  |  |
| cap_mo_hinh | smallint | Y |  |  |  |
| khoi | text | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| gt_thay_the | boolean |  | false |  |  |
| phan | text | Y |  |  | `luyen` · `hoc` |
| chu_de_id | text | Y |  | FK→dai_bdm_chu_de.id |  |
| neo_baitoan_id | uuid | Y |  | FK→hinh_baitoan.id |  |
| la_mo_hinh | boolean |  | true |  |  |
| thu_tu | integer | Y |  |  |  |
| nhom_mh_id | text | Y |  | FK→hinh_nhom_mo_hinh.id |  |
| vai | text |  | 'thuong'::text |  | `thuong` · `nhom_bai` · `thanh_vien` |

## hinh_mo_hinh_cha

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mo_hinh_id | uuid |  |  | PK FK→hinh_mo_hinh.id |  |
| cha_id | uuid |  |  | PK FK→hinh_mo_hinh.id |  |
| chinh | boolean |  | false |  |  |

## hinh_mo_hinh_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mo_hinh_id | uuid |  |  | PK FK→hinh_mo_hinh.id |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |

## hinh_nhom_bai_su_kien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhom_id | uuid |  |  | FK→hinh_mo_hinh.id |  |
| noi_dung | text |  |  |  |  |
| thu_tu | integer |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hinh_nhom_mo_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('NMH'::text \|\| lpad((nextval('hinh_nhom_mo_hinh_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| chu_de_id | text |  |  | FK→dai_bdm_chu_de.id |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hinh_thanh_vien_su_kien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| thanh_vien_id | uuid |  |  | FK→hinh_mo_hinh.id |  |
| su_kien_id | uuid |  |  | FK→hinh_nhom_bai_su_kien.id |  |
| vai | text |  |  |  | `cho` · `hoi` |
| created_at | timestamp with time zone |  | now() |  |  |

## hinh_y

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_id | uuid |  |  | FK→hinh_bai.id |  |
| thu_tu | integer |  |  |  |  |
| nhan_hien_thi | text | Y |  |  |  |
| noi_dung | text |  |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_loi_giai | text | Y |  |  |  |
| da_duyet | boolean |  | false |  |  |
| baitoan_id | uuid | Y |  | FK→hinh_baitoan.id |  |
| co_thieu_node | boolean |  | false |  |  |
| mo_ta_thieu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ma_y | text |  | ('HLY'::text \|\| lpad((nextval('hinh_y_ma_seq'::regclass))::text, 5, '0'::text)) |  |  |
| gia_thiet_them | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |

## hinh_y_bo_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| y_id | uuid |  |  | FK→hinh_y.id |  |
| bo_de_id | uuid |  |  | FK→hinh_bo_de.id |  |
| nguon | text |  | 'nguoi'::text |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hinh_y_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| y_id | uuid |  |  | FK→hinh_y.id |  |
| dang_id | uuid |  |  | FK→hinh_dang.id |  |
| nguon | text |  | 'nguoi'::text |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hinh_y_nhan_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| y_id | uuid |  |  | FK→hinh_y.id |  |
| loai | text |  |  |  | `dang` · `bo_de` |
| nhan_id | uuid |  |  |  |  |
| ly_do | text |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hinh_y_nhan_tu_choi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| y_id | uuid |  |  | FK→hinh_y.id |  |
| loai | text |  |  |  | `dang` · `bo_de` |
| nhan_id | uuid |  |  |  |  |
| ly_do | text |  | ''::text |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hinh_yeu_da_day

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| seq | bigint |  |  |  |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| hinh_baitoan_id | uuid |  |  | FK→hinh_baitoan.id |  |
| da_day | boolean |  |  |  |  |
| nguoi_id | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |

## ho_so_da_xem

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| nguoi | uuid |  |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## ho_so_ghi_chu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| nguon | text |  |  |  | `phu_huynh` · `gv_ta` · `khac` |
| noi_dung | text |  |  |  |  |
| nguoi | uuid |  |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## hoa_don

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| phu_huynh_id | uuid |  |  | FK→phu_huynh.id |  |
| ky | date |  |  |  |  |
| trang_thai | text |  | 'chua_thu'::text |  | `chua_thu` · `da_thu` · `thu_mot_phan` · `qua_han` · `xet_duyet` · `mien` |
| tong_tien | numeric |  | 0 |  |  |
| dong_at | timestamp with time zone | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| trang_thai_tb | text |  | 'thong_bao_1'::text |  | `thong_bao_1` · `cho_xu_ly` · `hoan_thanh` |
| bao_lan1_at | timestamp with time zone | Y |  |  |  |

## hoa_don_dong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoa_don_id | uuid |  |  | FK→hoa_don.id |  |
| loai | text |  |  |  | `hoc_phi` · `hoc_duoi` · `hoc_lieu` · `phat_sinh` · `no_ky_truoc` · `giam_gioi_thieu` |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| mo_ta | text | Y |  |  |  |
| so_luong | numeric | Y |  |  |  |
| don_gia | numeric | Y |  |  |  |
| he_so | numeric | Y |  |  |  |
| thanh_tien | numeric |  |  |  |  |
| snapshot | jsonb | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hoa_don_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoa_don_id | uuid |  |  | FK→hoa_don.id |  |
| hanh_dong | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb |  |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## hoa_don_sua_no_20261006

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoa_don_id | uuid |  |  | PK |  |
| phu_huynh_id | uuid |  |  |  |  |
| ky | date |  |  |  |  |
| tong_tien_cu | numeric |  |  |  |  |
| no_ky_truoc_cu | numeric |  |  |  |  |
| tong_tien_moi | numeric |  |  |  |  |
| no_ky_truoc_moi | numeric |  |  |  |  |
| trang_thai_cu | text |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hoahoc_ban_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  | ('QG'::text \|\| lpad((nextval('hoahoc_dang_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ma_chu_de | text |  |  |  |  |
| ten_chu_de | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ten_chuyen_de | text |  |  |  |  |
| ten_dang | text |  |  |  |  |
| muc_do | smallint |  |  |  |  |
| bac_toi_thieu | text |  |  | FK→lop_bac.ma |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| gop_vao | text | Y |  |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_cau_thieu_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hoahoc_cau_hoi.ma_cau |  |
| ly_do | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| chu_de_id | text | Y |  | FK→hoahoc_bdm_chu_de.id |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_chu_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('QCD'::text \|\| lpad((nextval('hoahoc_bdm_chu_de_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ten | text |  |  |  |  |
| thu_tu | integer | Y |  |  |  |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| nhanh | text | Y |  |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_chuyen_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('QCH'::text \|\| lpad((nextval('hoahoc_bdm_chuyen_de_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_dang_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('QDB'::text \|\| lpad((nextval('hoahoc_bdm_dang_bai_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| nhom_id | text |  |  | FK→hoahoc_bdm_nhom.id |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| vi_du | text |  | ''::text |  |  |
| vi_du_file_url | text | Y |  |  |  |
| vi_du_ten_file | text | Y |  |  |  |
| ly_thuyet | text |  | ''::text |  |  |
| ly_thuyet_file_url | text | Y |  |  |  |
| ly_thuyet_ten_file | text | Y |  |  |  |
| thu_tu | integer | Y |  |  |  |
| muc_do | smallint | Y |  |  |  |
| bac_toi_thieu | text | Y |  |  | `S` · `A` · `B` · `C` · `D` |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hoahoc_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→hoahoc_bdm_dang_bai.id |  |
| chac | text |  | 'vua'::text |  | `cao` · `vua` |
| ly_do | text |  | ''::text |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |
| dang_bai_id_2 | text | Y |  |  |  |
| ly_do_2 | text | Y |  |  |  |

## hoahoc_bdm_gan_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hoahoc_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→hoahoc_bdm_dang_bai.id |  |
| nguon | text |  |  |  | `nguoi` · `ai` · `cum` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_kho_ds

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hoahoc_cau_hoi.ma_cau |  |
| chu_de_id | text |  |  | FK→hoahoc_bdm_chu_de.id |  |
| nguon | text |  | 'ai'::text |  | `nguoi` · `ai` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hoahoc_bdm_kiem_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→hoahoc_cau_hoi.ma_cau |  |
| dang_bai_ai_id | text |  |  | FK→hoahoc_bdm_dang_bai.id |  |
| ket_qua | text |  |  |  | `giu` · `doi` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('hoahoc_bdm_log_id_seq2'::regclass) | PK |  |
| bang | text |  |  |  |  |
| khoa | text | Y |  |  |  |
| hanh_dong | text |  |  |  | `them` · `sua` · `xoa` |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_nhom

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('QNB'::text \|\| lpad((nextval('hoahoc_bdm_nhom_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| chu_de_id | text |  |  | FK→hoahoc_bdm_o.chu_de_id |  |
| chuyen_de_id | text |  |  | FK→hoahoc_bdm_o.chuyen_de_id |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| ly_thuyet | text |  | ''::text |  |  |
| ly_thuyet_file_url | text | Y |  |  |  |
| ly_thuyet_ten_file | text | Y |  |  |  |
| thu_tu | integer | Y |  |  |  |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_nhom_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhom_id | text |  |  | PK FK→hoahoc_bdm_nhom.id |  |
| tien_de_nhom_id | text |  |  | PK FK→hoahoc_bdm_nhom.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_o

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| chu_de_id | text |  |  | PK FK→hoahoc_bdm_chu_de.id |  |
| chuyen_de_id | text |  |  | PK FK→hoahoc_bdm_chuyen_de.id |  |
| thu_tu | integer | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_bdm_tu_choi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('hoahoc_bdm_tu_choi_id_seq2'::regclass) | PK |  |
| ma_cau | text |  |  |  |  |
| dang_bai_ai_id | text | Y |  |  |  |
| hang | text |  |  |  |  |
| kho_rac | boolean |  | false |  |  |
| ly_do | text |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_cau_form_tn

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→hoahoc_cau_hoi.ma_cau |  |
| lua_chon | jsonb |  |  |  |  |
| dap_an | text |  |  |  | `A` · `B` · `C` · `D` |
| key_gia_tri | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| sinh_at | timestamp with time zone |  | now() |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| sua_truoc_duyet | boolean |  | false |  |  |
| tu_choi_ly_do | text | Y |  |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_cau_hoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('QC'::text \|\| lpad((nextval('hoahoc_cau_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| dang_chinh | text |  |  | FK→hoahoc_ban_do.ma_dang |  |
| loai_cau | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| nguon | text |  | 'le'::text |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| parent_ma_cau | text | Y |  | FK→hoahoc_cau_hoi.ma_cau |  |
| clone_method | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| ma_cum | text | Y |  | FK→hoahoc_cum_bai.ma_cum |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| giai_method | text | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| dap_an_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| ai_de_xuat_at | timestamp with time zone | Y |  |  |  |
| kiem_may | text | Y |  |  | `khop` · `nghi` · `khong_kiem_duoc` |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| kiem_may_boi | text | Y |  |  | `mcq-auto` · `claude_code` · `nguoi` |
| kiem_may_ghi | text | Y |  |  |  |
| duyet_nguon | text | Y |  |  | `nguoi` · `may` · `ai` |
| dang_ai_de_xuat | text | Y |  |  |  |
| kiem_may_lo | uuid | Y |  | FK→kho_kiem_lo.id |  |
| kho_chuan | boolean | Y | _kho_cau_chuan(da_duyet, kiem_may, created_at, giai_method) |  |  |
| ten_de_goc | text | Y |  |  |  |
| muc_cau | smallint | Y |  |  |  |
| nguon_loai | text | Y |  |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_cau_hoi_yeu_cau_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→hoahoc_cau_hoi.ma_cau |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| nguoi_giai | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'cho_claude'::text |  | `cho_claude` · `da_xong` · `dang_giai` · `cho_duyet` · `can_sua` · `da_duyet` · `da_tra` · `qua_han` · `tu_choi_3` · `cho_claude` · `da_xong` |
| han_at | timestamp with time zone | Y |  |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y |  |  |  |
| loi_giai_nhap | text | Y |  |  |  |
| anh_nhap | text | Y |  |  |  |
| dap_an_nhap | text | Y |  |  |  |
| tu_choi_lan | integer |  | 0 |  |  |
| ly_do_tu_choi | text | Y |  |  |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| so_ky_tu | integer | Y | length(COALESCE(loi_giai_nhap, ''::text)) |  |  |
| so_cong_thuc | integer | Y | ((length(COALESCE(loi_giai_nhap, ''::text)) - length(replace(COALESCE(loi_giai_nhap, ''::text), '$'::text, ''::text))) / 2) |  |  |
| loi_giai_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| che_do | text |  | 'giai'::text |  | `giai` · `hoan_thien` |
| y_nhap | jsonb | Y |  |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_chuyen_de_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_chuyen_de | text |  |  | PK |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| khong_can | boolean |  | false |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_cum_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  | ('QCUM'::text \|\| lpad((nextval('hoahoc_cum_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ma_dang | text |  |  | FK→hoahoc_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| thu_tu | smallint |  | 1 |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_cum_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  |  | PK FK→hoahoc_cum_bai.ma_cum |  |
| tien_de_ma_cum | text |  |  | PK FK→hoahoc_cum_bai.ma_cum |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_dang_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→hoahoc_ban_do.ma_dang |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_dang_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→hoahoc_ban_do.ma_dang |  |
| tien_de_ma_dang | text |  |  | PK FK→hoahoc_ban_do.ma_dang |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| loai | text |  |  |  | `dang_moi` · `cum_moi` · `trao_doi` |
| khoi | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ma_dang | text | Y |  | FK→hoahoc_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| dang_gan_nhat | text | Y |  | FK→hoahoc_ban_do.ma_dang |  |
| ly_do | text |  |  |  |  |
| lo | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_de_xuat_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| de_xuat_id | uuid |  |  | PK FK→hoahoc_de_xuat.id |  |
| ma_cau | text |  |  | PK FK→hoahoc_cau_hoi.ma_cau |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_de_xuat_quyet_dinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| de_xuat_id | uuid |  |  | PK FK→hoahoc_de_xuat.id |  |
| hanh_dong | text |  |  |  | `nhan` · `nhan_co_sua` · `gop` · `bac` · `tra_loi` |
| ket_qua_ma_dang | text | Y |  | FK→hoahoc_ban_do.ma_dang |  |
| ket_qua_ma_cum | text | Y |  | FK→hoahoc_cum_bai.ma_cum |  |
| tra_loi | text | Y |  |  |  |
| so_cau_doi | integer |  | 0 |  |  |
| nguoi | uuid |  |  | FK→nhan_su.id |  |
| quyet_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoahoc_mcq_rule

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| vi_du | text | Y |  |  |  |
| nhom | text |  |  |  | `khai_niem` · `tinh` |
| ap_dung | text[] |  | '{}'::text[] |  |  |
| du_phong | boolean |  | false |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'hoahoc'::text |  |  |

## hoat_dong_phong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| phong_id | uuid |  |  | FK→phong.id |  |
| ngay | date |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| gio_ket_thuc | time without time zone |  |  |  |  |
| loai | text |  |  |  | `hop_noi_bo` · `hoc_tap_ngoai_lich` · `viec_khac` |
| tieu_de | text |  |  |  |  |
| mon | text | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_tao_id | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'xac_nhan'::text |  | `xac_nhan` · `huy` |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hoat_dong_phong_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoat_dong_phong_id | uuid | Y |  |  |  |
| hanh_dong | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb |  |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## hoc_phi_cong_thuc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| lop_id | uuid |  |  | PK FK→lop.id |  |
| ky | date |  |  | PK |  |
| cong_thuc | text |  |  |  | `ct1` · `ct2` |
| actor | uuid | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hoc_phi_phat_sinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ky | date |  |  |  |  |
| loai | text |  |  |  | `lop` · `ca_nhan` |
| lop_id | uuid | Y |  | FK→lop.id |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| mo_ta | text |  |  |  |  |
| so_tien | numeric |  |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hoc_phi_tin_dung

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| phu_huynh_id | uuid |  |  | FK→phu_huynh.id |  |
| hoc_sinh_moi_id | uuid | Y |  | FK→hoc_sinh.id |  |
| so_tien | numeric |  | 500000 |  |  |
| hieu_luc_tu | date |  |  |  |  |
| mo_ta | text | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hoc_phi_xet_duyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| ky | date |  |  |  |  |
| ly_do | text |  |  |  | `nghi_30` · `window_lech` |
| so_buoi_lop | integer | Y |  |  |  |
| so_buoi_window | integer | Y |  |  |  |
| so_buoi_nghi | integer | Y |  |  |  |
| trang_thai | text |  | 'cho_duyet'::text |  | `cho_duyet` · `da_duyet` |
| so_buoi_chot | integer | Y |  |  |  |
| quyet_dinh | text | Y |  |  |  |
| nguoi_duyet | uuid | Y |  |  |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hoc_sinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_hs | text | Y | ('HS'::text \|\| lpad((nextval('hs_seq'::regclass))::text, 4, '0'::text)) |  |  |
| ho_ten | text |  |  |  |  |
| ngay_sinh | date | Y |  |  |  |
| gioi_tinh | text | Y |  |  | `nam` · `nu` |
| khoi | text | Y |  |  |  |
| trang_thai | text |  | 'dang_hoc'::text |  | `dang_hoc` · `bao_luu` · `nghi` · `tot_nghiep` · `test` |
| diem_test_dau_vao | numeric | Y |  |  |  |
| ngay_nhap_hoc | date | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| dia_chi | text | Y |  |  |  |
| truong_hoc | text | Y |  |  |  |
| phu_huynh_id | uuid | Y |  | FK→phu_huynh.id |  |
| anh_url | text | Y |  |  |  |
| he_so_hoc_phi | numeric |  | 1 |  |  |
| he_so_nguon | text |  | 'auto'::text |  | `auto` · `manual` |
| ngay_nghi | date | Y |  |  |  |
| ly_do_nghi | text | Y |  |  |  |
| lop_truong | text | Y |  |  |  |
| noi_o_loai | text | Y |  |  | `chung_cu` · `nha_dat` |
| toa | text | Y |  |  |  |
| tang | smallint | Y |  |  |  |
| khu | text | Y |  |  |  |
| ly_do_vao | text | Y |  |  | `ban_ru` · `bo_me_quyet` · `bo_me_hoi_con_chon` · `khac` |
| bo_me_ban_ph_lop | text | Y |  |  | `co` · `khong` · `khong_biet` |
| bo_me_chuc_vu_toa | text | Y |  |  | `co` · `khong` · `khong_biet` |
| nghe_bo_me | text | Y |  |  |  |

## hoc_sinh_anh_chan_dung

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| url | text |  |  |  |  |
| cap_nhat_boi | uuid | Y | current_nhan_su_id() | FK→nhan_su.id |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |

## hoc_sinh_he_so

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| he_so | numeric |  |  |  |  |
| hieu_luc_tu | date |  |  |  |  |
| nguon | text |  | 'manual'::text |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hoc_sinh_kho_anh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| url | text |  |  |  |  |
| tai_boi | uuid | Y | current_nhan_su_id() | FK→nhan_su.id |  |
| tai_at | timestamp with time zone |  | now() |  |  |

## hoc_sinh_lop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| muc_nang_luc_id | uuid | Y |  | FK→muc_nang_luc.id |  |
| ngay_vao | date |  |  |  |  |
| trang_thai | text |  | 'dang_hoc'::text |  | `dang_hoc` · `da_roi` |
| ngay_roi | date | Y |  |  |  |

## hoc_sinh_lop_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ghi_danh_id | uuid | Y |  |  |  |
| hoc_sinh_id | uuid | Y |  |  |  |
| lop_id | uuid | Y |  |  |  |
| hanh_dong | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb |  |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## hoc_sinh_thanh_tich_ghim

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| loai_key | text |  |  | PK FK→thanh_tich_loai.key |  |
| thu_tu | integer |  | 0 |  |  |

## hoc_tu_dau_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| ma_dang | text |  |  |  |  |
| doc_ly_thuyet_at | timestamp with time zone | Y |  |  |  |
| test_bai_test_id | uuid | Y |  |  |  |
| test_nop_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mo_tay_at | timestamp with time zone | Y |  |  |  |
| mo_tay_boi | uuid | Y |  | FK→nhan_su.id |  |
| ma_dang_cu | text | Y |  |  |  |

## hoi_dap_bot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | integer |  | 1 | PK |  |
| may | text |  |  |  |  |
| alive_at | timestamp with time zone |  | now() |  |  |

## hoi_dap_nhan_su

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nguoi | uuid |  |  |  |  |
| cau_hoi | text |  |  |  |  |
| trang_thai | text |  | 'pending'::text |  | `pending` · `processing` · `done` · `failed` |
| so_lan | integer |  | 0 |  |  |
| tra_loi | text | Y |  |  |  |
| error | text | Y |  |  |  |
| model | text | Y |  |  |  |
| usage | jsonb | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| claimed_at | timestamp with time zone | Y |  |  |  |
| done_at | timestamp with time zone | Y |  |  |  |

## hom_thu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| loai | text |  |  |  | `order` · `gay` · `viec` · `nhan_xet` · `he_thong` |
| tieu_de | text |  |  |  |  |
| noi_dung | text | Y |  |  |  |
| tu_nhan_su | uuid | Y |  | FK→nhan_su.id |  |
| lien_ket | text | Y |  |  |  |
| da_doc | boolean |  | false |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| bao_loi_id | uuid | Y |  | FK→bao_loi.id |  |

## hs_ep_cap_nhat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | smallint |  | 1 | PK |  |
| luc | timestamp with time zone |  |  |  |  |
| boi | uuid | Y |  |  |  |

## hs_ep_cap_nhat_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| luc | timestamp with time zone |  | now() |  |  |
| boi | uuid | Y |  |  |  |

## hs_giai_thuong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| giai_thuong_id | uuid |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| thang | date |  |  |  |  |
| mon | text |  |  |  |  |
| loai_giai | text |  |  |  | `xuat_sac` · `tien_bo` · `cham_chi` |
| khoi | text | Y |  |  |  |
| xu | integer |  | 0 |  |  |
| xu_ghi | text |  |  |  | `tu_dong` · `da_cong_tay` · `khong_xu` · `cho_xac_nhan` |
| cong_bo_at | timestamp with time zone |  | now() |  |  |

## hs_giao_dien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| skin | text |  |  |  | `toi_gian` · `dau_truong` · `y2k` · `soft` · `rpg` · `khoi` · `lofi` · `dang_yeu` · `halloween` |
| che_do | text |  | 'he_thong'::text |  | `sang` · `toi` · `he_thong` |
| hinh_nen | text |  | 'mac_dinh'::text |  |  |
| huong_dan_xong_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| hieu_ung_game | boolean |  | true |  |  |

## hs_giao_dien_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| actor | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |
| cu | jsonb | Y |  |  |  |
| moi | jsonb |  |  |  |  |

## hs_huy_hieu_dat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  | FK→huy_hieu.mon |  |
| huy_hieu_key | text |  |  | FK→huy_hieu.key |  |
| sao | smallint |  |  |  |  |
| mua | text |  |  | FK→gami_mua.mua |  |
| lan | integer |  |  |  |  |
| thang_chot | text |  |  |  |  |
| dat_at | timestamp with time zone |  | now() |  |  |

## hs_huy_hieu_khoe

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK FK→huy_hieu.mon |  |
| vi_tri | smallint |  |  | PK |  |
| huy_hieu_key | text |  |  | FK→huy_hieu.key |  |
| chon_at | timestamp with time zone |  | now() |  |  |

## hs_huy_hieu_trao

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| dat_id | uuid |  |  | PK FK→hs_huy_hieu_dat.id |  |
| trao_at | timestamp with time zone |  | now() |  |  |
| trao_boi | uuid |  |  | FK→nhan_su.id |  |

## hs_level

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| loai | text |  |  | PK | `kien_thuc` · `thai_do` |
| level | smallint |  |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hs_level_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| loai | text |  |  |  | `kien_thuc` · `thai_do` |
| level_cu | smallint | Y |  |  |  |
| level_may_de_xuat | smallint | Y |  |  |  |
| ly_do_may | jsonb |  | '{}'::jsonb |  |  |
| level_chot | smallint |  |  |  |  |
| ly_do_nguoi | text | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hs_lich_ranh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| lap | text |  |  |  | `hang_tuan` · `mot_ngay` |
| thu | smallint | Y |  |  |  |
| ngay | date | Y |  |  |  |
| gio_tu | time without time zone |  |  |  |  |
| gio_den | time without time zone |  |  |  |  |
| kieu | text |  |  |  | `ranh` · `ban` |
| nguon | text |  |  |  | `phu_huynh` · `hoc_sinh` · `nhan_su` · `ph_khi_xep` |
| ghi_chu | text |  | ''::text |  |  |
| hieu_luc_tu | date |  | ((now() AT TIME ZONE 'Asia/Ho_Chi_Minh'::text))::date |  |  |
| hieu_luc_den | date | Y |  |  |  |
| nguoi | uuid |  |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| dong_boi | uuid | Y |  | FK→nhan_su.id |  |
| dong_at | timestamp with time zone | Y |  |  |  |

## hs_lich_xep_vet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bhh_id | uuid | Y |  | FK→buoi_hoc_hs.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| loai | text |  |  |  | `yeu` · `bu` · `duoi` |
| ca_id | uuid | Y |  | FK→ca_bo_tro.id |  |
| ngay | date |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| gio_ket_thuc | time without time zone |  |  |  |  |
| nhan | text |  |  |  | `chac` · `hay` · `chua` · `ban` |
| ly_do | text |  | ''::text |  |  |
| nguoi | uuid | Y |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## hs_mo_app

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| ngay | date |  |  | PK |  |
| lan_dau_at | timestamp with time zone |  | now() |  |  |

## hs_mo_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| ma_dang | text |  |  | PK |  |
| ly_do | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## hs_moi_buoc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text | Y |  |  |  |
| mau | text |  | '#22c55e'::text |  |  |
| thu_tu | integer |  | 100 |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hs_moi_tick

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| buoc_id | uuid |  |  | PK FK→hs_moi_buoc.id |  |
| actor | uuid | Y | _btyeu_my_ns() |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## hs_moi_tick_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  |  |  |
| buoc_id | uuid |  |  |  |  |
| hanh_dong | text |  |  |  | `tick` · `bo_tick` |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## hs_nhan_vat_chinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| nhan_vat | text |  |  |  | `nam` · `nu` · `su_tu` · `cao` · `ninja` · `elf` |
| chon_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## hs_nhan_vat_chinh_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| actor | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |
| cu | text | Y |  |  |  |
| moi | text |  |  |  |  |

## hs_ranh_lich_su

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| thu | smallint |  |  | PK |  |
| gio_tu | time without time zone |  |  | PK |  |
| gio_den | time without time zone |  |  | PK |  |
| so_co_mat | integer |  |  |  |  |
| so_vang | integer |  |  |  |  |
| lan_cuoi | date | Y |  |  |  |
| tinh_at | timestamp with time zone |  | now() |  |  |

## hs_so_ban

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| ban_at | timestamp with time zone |  |  |  |  |

## hs_so_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| khoa | text |  |  | PK |  |
| ngay | date |  |  |  |  |
| gia_tri | jsonb |  |  |  |  |
| tinh_at | timestamp with time zone |  |  |  |  |

## hs_so_moc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhom | text |  |  | PK |  |
| ban_at | timestamp with time zone |  |  |  |  |

## hs_thanh_tuu_thang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| thang | text |  |  | PK |  |
| thanh_tuu_key | text |  |  | PK |  |
| ket_qua | text |  |  |  | `dat` · `khong_dat` · `khong_ap_dung` |
| chot_at | timestamp with time zone |  | now() |  |  |
| chot_boi | uuid | Y |  | FK→nhan_su.id |  |

## hs_tin_moi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| loai | text |  |  |  |  |
| tieu_de | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| bieu_tuong | text | Y |  |  |  |
| ref | text |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| doc_at | timestamp with time zone | Y |  |  |  |

## hs_tutorial

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| chuong | text |  |  | PK |  |
| kieu | text |  |  |  | `xem` · `bo_qua` |
| luc | timestamp with time zone |  | now() |  |  |

## hsta_chot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| ky | date |  |  | PK |  |
| dau_viec | text |  |  | PK | `btvn` · `et` · `bo_tro` · `tong` |
| diem_he_thong | numeric | Y |  |  |  |
| diem_chot | numeric |  |  |  |  |
| ghi_chu | text |  | ''::text |  |  |
| nguoi_chot | uuid | Y |  | FK→nhan_su.id |  |
| chot_at | timestamp with time zone |  | now() |  |  |

## hsta_chot_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  |  |  |
| ky | date |  |  |  |  |
| dau_viec | text |  |  |  |  |
| hanh_dong | text |  |  |  | `chot` · `sua` · `bo_chot` |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## hsta_ghi_them

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| ky | date |  |  |  |  |
| dau_viec | text |  |  |  | `btvn` · `et` · `bo_tro` · `khac` |
| noi_dung | text |  |  |  |  |
| so_gio | numeric | Y |  |  |  |
| nguoi_ghi | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| xoa_boi | uuid | Y |  | FK→nhan_su.id |  |

## huy_hieu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| key | text |  |  | PK |  |
| ten | text |  |  |  |  |
| bieu_tuong | text |  |  |  |  |
| ghi_nhan | text |  |  |  |  |
| cau_chuyen | text | Y |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| active | boolean |  | true |  |  |

## huy_hieu_dieu_kien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK FK→huy_hieu.mon |  |
| huy_hieu_key | text |  |  | PK FK→huy_hieu.key |  |
| thanh_tuu_key | text |  |  | PK FK→thanh_tuu.key |  |
| vai | text |  |  |  | `chuan` · `them` |

## huy_hieu_thang_sao

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| sao | smallint |  |  | PK |  |
| so_thang | integer |  |  |  |  |
| loai_thang | text |  |  |  | `chuan` · `hoan_hao` |
| ban_cung | boolean |  |  |  |  |
| exp | integer |  |  |  |  |

## khao_sat_hs

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| dot | smallint |  | 1 |  |  |
| tra_loi | jsonb |  |  |  |  |
| nguoi_bam_ho | uuid | Y |  | FK→nhan_su.id |  |
| nop_luc | timestamp with time zone |  | now() |  |  |

## khao_sat_hs_quan_he

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| khao_sat_id | bigint |  |  | FK→khao_sat_hs.id |  |
| tu_hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| loai | text |  |  |  | `biet` · `duoc_ru_boi` · `da_ru` · `muon_ru` |
| ten_goc | text |  |  |  |  |
| ghi_chu_goc | text | Y |  |  |  |
| quen_tu | text | Y |  |  | `cung_lop_truong` · `cung_toa` · `khac` |
| quan_he | text | Y |  |  | `con_voi_ban` · `bo_me_voi_bo_me` · `ca_hai` |
| ket_qua_ru | text | Y |  |  | `co` · `khong` · `chua_biet` |
| den_hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| ngoai_bk | boolean |  | false |  |  |
| khop_luc | timestamp with time zone | Y |  |  |  |
| khop_boi | uuid | Y |  | FK→nhan_su.id |  |

## kho_bai_y

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_bai_y | text |  | ('KBY'::text \|\| lpad((nextval('kho_bai_y_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| kho | text |  |  |  |  |
| mon | text |  |  |  |  |
| loi_dan | text |  |  |  |  |
| anh_de | text | Y |  |  |  |
| ma_cau_goc | text | Y |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## kho_cau_chuyen_kho

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| kho_cu | text |  |  |  | `dai` · `hgt` · `dai_lop` · `hinh_hoc` · `hinh_hoc_lop` |
| ma_cu | text |  |  |  |  |
| kho_moi | text |  |  |  | `dai` · `hgt` · `dai_lop` · `hinh_hoc` · `hinh_hoc_lop` |
| ma_moi | text |  |  |  |  |
| nguoi | uuid | Y |  |  |  |
| phien_id | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## kho_cau_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| kho | text |  |  | PK |  |
| ma_cau | text |  |  | PK |  |
| dang_bai_id | text |  |  |  |  |
| nguon | text |  |  |  | `gan_cau` · `de_xuat` |

## kho_cau_khuon_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| kho | text |  |  |  | `dai` · `hgt` |
| ma_cau | text |  |  |  |  |
| khuon_cu | text | Y |  |  |  |
| khuon_moi | text | Y |  |  |  |
| nguon | text | Y |  |  |  |
| actor | text |  | CURRENT_USER |  |  |
| at | timestamp with time zone |  | now() |  |  |

## kho_cau_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tbl | text |  |  |  |  |
| ma_cau | text |  |  |  |  |
| hanh_dong | text |  |  |  | `vao_rac` · `khoi_phuc` · `xoa_vinh_vien` |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## kho_cau_tag

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| kho | text |  |  | PK | `dai` · `hgt` · `hinh_hoc` · `hinh_luyen` · `dai_lop` · `hinh_hoc_lop` |
| ma | text |  |  | PK |  |
| tag | text |  |  | PK |  |
| mon | text |  |  |  |  |
| boi | uuid |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## kho_cau_trung

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| kho | text |  |  | PK | `dai` · `hgt` |
| mon | text |  |  |  |  |
| ma_cau | text |  |  | PK |  |
| nhom | text |  |  |  |  |
| kieu | text |  |  |  | `chu` · `toan` · `claude` · `nguoi` |
| ly_do | text | Y |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| at | timestamp with time zone |  | now() |  |  |
| go_at | timestamp with time zone | Y |  |  |  |
| go_boi | uuid | Y |  | FK→nhan_su.id |  |

## kho_de_sau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| doi_tuong | text |  |  |  | `cau` · `form_tn` · `form_dien` · `hinh_bai` · `hinh_bien_the` · `hinh_cach_giai` · `clone` · `de_thi` · `bdm_khop` |
| mon | text |  |  |  | `toan` · `khtn` · `vatly` · `hoahoc` · `hgt` · `hinh_hoc` · `anh` · `tsa` |
| ma | text |  |  |  |  |
| man | text |  | ''::text |  |  |
| nguoi | uuid | Y | current_nhan_su_id() | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |

## kho_do_lot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| lo_id | uuid |  |  |  |  |
| kho | text |  |  |  |  |
| khoi | text | Y |  |  |  |
| ma_cau | text |  |  |  |  |
| dap_an_kho | text | Y |  |  |  |
| dap_an_giai | text | Y |  |  |  |
| model_giai | text |  |  |  |  |
| ket_qua | text |  |  |  | `khop` · `lech` · `khong_giai_duoc` |
| ghi_chu | text | Y |  |  |  |
| nguon_cau | text | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## kho_doi_dang_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  |  |  | `dai` · `hgt` · `khtn` · `vatly` · `hoahoc` · `anh` · `tsa` · `hinh_hoc` |
| loai | text |  |  |  | `cau` · `menh_de` |
| ma_cau | text |  |  |  |  |
| thu_tu | integer | Y |  |  |  |
| dang_cu | text |  |  |  |  |
| dang_moi | text |  |  |  |  |
| dang_ai_de_xuat | text | Y |  |  |  |
| loai_cau | text | Y |  |  |  |
| noi_dung | text | Y |  |  |  |
| nguoi | uuid | Y |  |  |  |
| doi_at | timestamp with time zone |  | now() |  |  |
| nguon | text |  | 'trigger'::text |  | `trigger` · `backfill` |
| actor | uuid | Y |  |  |  |

## kho_hinh_lenh_ve

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| mon | text |  | 'Toán'::text |  |  |
| kho | text |  |  |  | `dai` · `hgt` · `dai_lop` · `hinh_hoc` · `hinh_hoc_lop` · `hinh_luyen` · `hinh_luyen_y` |
| ma_cau | text |  |  |  |  |
| url_luc_ra | text | Y |  |  |  |
| ly_do | text | Y |  |  |  |
| ra_boi | text |  |  |  |  |
| tao_at | timestamp with time zone |  | clock_timestamp() |  |  |

## kho_hinh_nguon

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| mon | text |  | 'Toán'::text |  |  |
| kho | text |  |  |  | `dai` · `hgt` · `dai_lop` · `hinh_hoc` · `hinh_hoc_lop` · `hinh_luyen` · `hinh_luyen_y` |
| ma_cau | text |  |  |  |  |
| url | text |  |  |  |  |
| nguon | text |  |  |  | `goc` · `ve_lai` · `ve_lenh` · `ve_moi` |
| ma_loi | text | Y |  |  |  |
| lenh_id | bigint | Y |  | FK→kho_hinh_lenh_ve.id |  |
| ghi_boi | text |  |  |  |  |
| tao_at | timestamp with time zone |  | clock_timestamp() |  |  |

## kho_kiem_lo

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| kho | text |  |  |  | `dai` · `khtn` · `vatly` · `hoahoc` · `hgt` · `anh` · `tsa` |
| boi | text |  |  |  | `mcq-auto` · `claude_code` |
| ten | text |  |  |  |  |
| ky | boolean |  | true |  |  |
| so_cau | integer |  | 0 |  |  |
| so_khop | integer |  | 0 |  |  |
| so_nghi | integer |  | 0 |  |  |
| so_khong_kiem | integer |  | 0 |  |  |
| ghi_chu | text | Y |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## kho_lo_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bang_cau | text |  |  |  | `dai_cau_hoi` · `hgt_cau_hoi` · `khtn_cau_hoi` · `vatly_cau_hoi` · `hoahoc_cau_hoi` |
| mau | text |  |  |  |  |
| khoi | text | Y |  |  |  |
| loai_ki | text | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| duyet_mau_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_mau_at | timestamp with time zone | Y |  |  |  |

## kho_nhan_loc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  |  |  |  |
| nhanh | text |  |  |  |  |
| ten | text |  |  |  |  |
| mau | text |  |  |  | `do` · `cam` · `vang` · `luc` · `ngoc` · `lam` · `tim` · `xam` |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| sua_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |

## kho_nhan_loc_gan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_id | uuid |  |  | PK FK→kho_nhan_loc.id |  |
| kho | text |  |  | PK | `hinh_hoc` · `hinh_luyen` |
| ma | text |  |  | PK |  |
| gan_boi | uuid | Y |  |  |  |
| gan_at | timestamp with time zone |  | now() |  |  |

## kho_nhan_xet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| doi_tuong | text |  |  |  | `cau` · `form_tn` · `form_dien` · `hinh_bai` · `hinh_bien_the` · `hinh_cach_giai` · `clone` · `de_thi` |
| mon | text |  |  |  | `toan` · `khtn` · `vatly` · `hoahoc` · `hgt` · `hinh_hoc` · `anh` · `tsa` |
| ma | text |  |  |  |  |
| khau | text |  |  |  | `de` · `dap_an` · `loi_giai` · `dang` · `hinh` · `trinh_bay` · `khac` |
| noi_dung | text |  |  |  |  |
| man | text |  | ''::text |  |  |
| nguoi | uuid | Y | current_nhan_su_id() | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |

## kho_nhan_xet_hau_kiem

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_xet_id | bigint |  |  | PK FK→kho_nhan_xet.id |  |
| nguoi | uuid |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## kho_nhan_xet_xu_ly

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| nhan_xet_id | bigint |  |  | FK→kho_nhan_xet.id |  |
| ket_qua | text |  |  |  | `da_sua` · `khong_sua` |
| ghi_chu | text |  |  |  |  |
| boi | text |  | 'nguoi'::text |  | `claude` · `nguoi` |
| nguoi | uuid | Y | current_nhan_su_id() | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |

## kho_sua_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  |  |  | `dai` · `hgt` · `khtn` · `vatly` · `hoahoc` · `anh` · `tsa` |
| ma_cau | text |  |  |  |  |
| khau | text |  |  |  | `doc` · `menh_de` · `dap_so` · `loi_giai` · `cum` · `hinh` |
| truong | text |  |  |  |  |
| cu | text | Y |  |  |  |
| moi | text | Y |  |  |  |
| nguon | text |  |  |  | `nguoi` · `may` |
| actor | uuid | Y |  |  |  |
| da_duyet_truoc | boolean |  | false |  |  |
| giai_method_truoc | text | Y |  |  |  |
| nguon_giai_truoc | text | Y |  |  |  |
| sua_at | timestamp with time zone |  | now() |  |  |

## kho_tag_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  |  |  |  |
| ma_cau | text | Y |  |  |  |
| loai_field | text |  | 'dang'::text |  |  |
| ai_value | text | Y |  |  |  |
| final_value | text | Y |  |  |  |
| ai_confidence | real | Y |  |  |  |
| da_verify | boolean |  | false |  |  |
| nguoi_id | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## kho_test_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| kho | text |  |  | PK | `dai` · `hgt` · `hinh_hoc` · `hinh_luyen` |
| ma | text |  |  | PK |  |
| nguon | text |  |  | PK | `chon` · `bai_test` |
| mon | text |  |  |  |  |
| boi | uuid | Y |  |  |  |
| tai_lieu_id | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## khtn_ban_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  | ('KG'::text \|\| lpad((nextval('khtn_dang_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ma_chu_de | text |  |  |  |  |
| ten_chu_de | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ten_chuyen_de | text |  |  |  |  |
| ten_dang | text |  |  |  |  |
| muc_do | smallint |  |  |  |  |
| bac_toi_thieu | text |  |  | FK→lop_bac.ma |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| gop_vao | text | Y |  |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_cau_thieu_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→khtn_cau_hoi.ma_cau |  |
| ly_do | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| chu_de_id | text | Y |  | FK→khtn_bdm_chu_de.id |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_chu_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('KCD'::text \|\| lpad((nextval('khtn_bdm_chu_de_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ten | text |  |  |  |  |
| thu_tu | integer | Y |  |  |  |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| nhanh | text | Y |  |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_chuyen_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('KCH'::text \|\| lpad((nextval('khtn_bdm_chuyen_de_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_dang_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('KDB'::text \|\| lpad((nextval('khtn_bdm_dang_bai_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| nhom_id | text |  |  | FK→khtn_bdm_nhom.id |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| vi_du | text |  | ''::text |  |  |
| vi_du_file_url | text | Y |  |  |  |
| vi_du_ten_file | text | Y |  |  |  |
| ly_thuyet | text |  | ''::text |  |  |
| ly_thuyet_file_url | text | Y |  |  |  |
| ly_thuyet_ten_file | text | Y |  |  |  |
| thu_tu | integer | Y |  |  |  |
| muc_do | smallint | Y |  |  |  |
| bac_toi_thieu | text | Y |  |  | `S` · `A` · `B` · `C` · `D` |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→khtn_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→khtn_bdm_dang_bai.id |  |
| chac | text |  | 'vua'::text |  | `cao` · `vua` |
| ly_do | text |  | ''::text |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |
| dang_bai_id_2 | text | Y |  |  |  |
| ly_do_2 | text | Y |  |  |  |

## khtn_bdm_gan_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→khtn_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→khtn_bdm_dang_bai.id |  |
| nguon | text |  |  |  | `nguoi` · `ai` · `cum` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_kiem_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→khtn_cau_hoi.ma_cau |  |
| dang_bai_ai_id | text |  |  | FK→khtn_bdm_dang_bai.id |  |
| ket_qua | text |  |  |  | `giu` · `doi` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('khtn_bdm_log_id_seq2'::regclass) | PK |  |
| bang | text |  |  |  |  |
| khoa | text | Y |  |  |  |
| hanh_dong | text |  |  |  | `them` · `sua` · `xoa` |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_nhom

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('KNB'::text \|\| lpad((nextval('khtn_bdm_nhom_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| chu_de_id | text |  |  | FK→khtn_bdm_o.chu_de_id |  |
| chuyen_de_id | text |  |  | FK→khtn_bdm_o.chuyen_de_id |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| ly_thuyet | text |  | ''::text |  |  |
| ly_thuyet_file_url | text | Y |  |  |  |
| ly_thuyet_ten_file | text | Y |  |  |  |
| thu_tu | integer | Y |  |  |  |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_nhom_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhom_id | text |  |  | PK FK→khtn_bdm_nhom.id |  |
| tien_de_nhom_id | text |  |  | PK FK→khtn_bdm_nhom.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_o

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| chu_de_id | text |  |  | PK FK→khtn_bdm_chu_de.id |  |
| chuyen_de_id | text |  |  | PK FK→khtn_bdm_chuyen_de.id |  |
| thu_tu | integer | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_bdm_tu_choi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('khtn_bdm_tu_choi_id_seq2'::regclass) | PK |  |
| ma_cau | text |  |  |  |  |
| dang_bai_ai_id | text | Y |  |  |  |
| hang | text |  |  |  |  |
| kho_rac | boolean |  | false |  |  |
| ly_do | text |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_cau_form_tn

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→khtn_cau_hoi.ma_cau |  |
| lua_chon | jsonb |  |  |  |  |
| dap_an | text |  |  |  | `A` · `B` · `C` · `D` |
| key_gia_tri | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| sinh_at | timestamp with time zone |  | now() |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| sua_truoc_duyet | boolean |  | false |  |  |
| tu_choi_ly_do | text | Y |  |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_cau_hoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('KC'::text \|\| lpad((nextval('khtn_cau_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| dang_chinh | text |  |  | FK→khtn_ban_do.ma_dang |  |
| loai_cau | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| nguon | text |  | 'le'::text |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| parent_ma_cau | text | Y |  | FK→khtn_cau_hoi.ma_cau |  |
| clone_method | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| ma_cum | text | Y |  | FK→khtn_cum_bai.ma_cum |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| giai_method | text | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| dap_an_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| ai_de_xuat_at | timestamp with time zone | Y |  |  |  |
| kiem_may | text | Y |  |  | `khop` · `nghi` · `khong_kiem_duoc` |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| kiem_may_boi | text | Y |  |  | `mcq-auto` · `claude_code` · `nguoi` |
| kiem_may_ghi | text | Y |  |  |  |
| duyet_nguon | text | Y |  |  | `nguoi` · `may` · `ai` |
| dang_ai_de_xuat | text | Y |  |  |  |
| kiem_may_lo | uuid | Y |  | FK→kho_kiem_lo.id |  |
| kho_chuan | boolean | Y | _kho_cau_chuan(da_duyet, kiem_may, created_at, giai_method) |  |  |
| ten_de_goc | text | Y |  |  |  |
| muc_cau | smallint | Y |  |  |  |
| nguon_loai | text | Y |  |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_cau_hoi_yeu_cau_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→khtn_cau_hoi.ma_cau |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| nguoi_giai | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'cho_claude'::text |  | `cho_claude` · `da_xong` · `dang_giai` · `cho_duyet` · `can_sua` · `da_duyet` · `da_tra` · `qua_han` · `tu_choi_3` · `cho_claude` · `da_xong` |
| han_at | timestamp with time zone | Y |  |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y |  |  |  |
| loi_giai_nhap | text | Y |  |  |  |
| anh_nhap | text | Y |  |  |  |
| dap_an_nhap | text | Y |  |  |  |
| tu_choi_lan | integer |  | 0 |  |  |
| ly_do_tu_choi | text | Y |  |  |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| so_ky_tu | integer | Y | length(COALESCE(loi_giai_nhap, ''::text)) |  |  |
| so_cong_thuc | integer | Y | ((length(COALESCE(loi_giai_nhap, ''::text)) - length(replace(COALESCE(loi_giai_nhap, ''::text), '$'::text, ''::text))) / 2) |  |  |
| loi_giai_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| che_do | text |  | 'giai'::text |  | `giai` · `hoan_thien` |
| y_nhap | jsonb | Y |  |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_chuyen_de_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_chuyen_de | text |  |  | PK |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| khong_can | boolean |  | false |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_cum_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  | ('KCUM'::text \|\| lpad((nextval('khtn_cum_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ma_dang | text |  |  | FK→khtn_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| thu_tu | smallint |  | 1 |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_cum_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  |  | PK FK→khtn_cum_bai.ma_cum |  |
| tien_de_ma_cum | text |  |  | PK FK→khtn_cum_bai.ma_cum |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_dang_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→khtn_ban_do.ma_dang |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_dang_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→khtn_ban_do.ma_dang |  |
| tien_de_ma_dang | text |  |  | PK FK→khtn_ban_do.ma_dang |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| loai | text |  |  |  | `dang_moi` · `cum_moi` · `trao_doi` |
| khoi | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ma_dang | text | Y |  | FK→khtn_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| dang_gan_nhat | text | Y |  | FK→khtn_ban_do.ma_dang |  |
| ly_do | text |  |  |  |  |
| lo | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_de_xuat_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| de_xuat_id | uuid |  |  | PK FK→khtn_de_xuat.id |  |
| ma_cau | text |  |  | PK FK→khtn_cau_hoi.ma_cau |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_de_xuat_quyet_dinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| de_xuat_id | uuid |  |  | PK FK→khtn_de_xuat.id |  |
| hanh_dong | text |  |  |  | `nhan` · `nhan_co_sua` · `gop` · `bac` · `tra_loi` |
| ket_qua_ma_dang | text | Y |  | FK→khtn_ban_do.ma_dang |  |
| ket_qua_ma_cum | text | Y |  | FK→khtn_cum_bai.ma_cum |  |
| tra_loi | text | Y |  |  |  |
| so_cau_doi | integer |  | 0 |  |  |
| nguoi | uuid |  |  | FK→nhan_su.id |  |
| quyet_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## khtn_mcq_rule

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| vi_du | text | Y |  |  |  |
| nhom | text |  |  |  | `khai_niem` · `tinh` |
| ap_dung | text[] |  | '{}'::text[] |  |  |
| du_phong | boolean |  | false |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'khtn'::text |  |  |

## ky_hoc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| tu_thang | text |  |  |  |  |
| den_thang | text |  |  |  |  |
| created_by | uuid | Y | jwt_uid() |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| mo_ph | boolean |  | false |  |  |

## ky_hoc_mo_ph_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('ky_hoc_mo_ph_log_id_seq'::regclass) | PK |  |
| ky_id | uuid |  |  |  |  |
| mo_ph | boolean |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## ky_thi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| loai | text |  |  |  | `truong` · `mt_sat_hach` · `khao_sat_thang` |
| he_so | integer |  |  |  |  |
| dot | text | Y |  |  | `giua_ky_1` · `cuoi_ky_1` · `giua_ky_2` · `cuoi_ky_2` |
| ngay | date | Y |  |  |  |
| mon | text | Y |  |  |  |
| khoi | text | Y |  |  |  |
| mua | text | Y |  |  |  |
| buoi_hoc_id | uuid | Y |  | FK→buoi_hoc.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| khung_co_ban | numeric | Y |  |  |  |
| khung_nang_cao | numeric | Y |  |  |  |

## lich_khoi_chot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tuan | date |  |  |  |  |
| chot_at | timestamp with time zone |  | now() |  |  |
| chot_boi | uuid | Y |  |  |  |
| ban_chup | jsonb |  |  |  |  |
| ca_sinh | integer |  | 0 |  |  |
| ca_cap_nhat | integer |  | 0 |  |  |
| ca_huy | integer |  | 0 |  |  |

## lich_test_dong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| khung_id | uuid |  |  | PK FK→lich_test_khung.id |  |
| ngay | date |  |  | PK |  |
| ly_do | text | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## lich_test_khung

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| thu | smallint |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| gio_ket_thuc | time without time zone |  |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| phong_id | uuid |  |  | FK→phong.id |  |

## lich_test_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| bang | text |  |  |  |  |
| khoa | text |  |  |  |  |
| hanh_dong | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## lich_thi_lon

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| ngay | date |  |  |  |  |
| khoi | text[] |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## lich_truc_bo_tro

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  |  |  |  |
| khoi | text | Y |  |  |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| thu | smallint |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| gio_ket_thuc | time without time zone |  |  |  |  |
| phong | text | Y |  |  |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| hieu_luc_tu | date |  | ((now() AT TIME ZONE 'Asia/Ho_Chi_Minh'::text))::date |  |  |
| hieu_luc_den | date | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| suc_chua | smallint |  | 3 |  |  |
| bac | text | Y |  | FK→lop_bac.ma |  |
| so_ta | smallint |  | 1 |  |  |
| nhan_su_2_id | uuid | Y |  | FK→nhan_su.id |  |
| don_vi | smallint | Y | (((3 * ((EXTRACT(epoch FROM (gio_ket_thuc - gio_bat_dau)) / (1800)::numeric))::integer) * so_ta))::smallint |  |  |

## linkgen_jobs

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tai_lieu_id | uuid |  |  | PK FK→tai_lieu.id |  |
| loai | text |  |  |  |  |
| status | text |  | 'pending'::text |  | `pending` · `processing` · `done` · `failed` |
| attempt | integer |  | 0 |  |  |
| error | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## log_sua_nhan_mon_2026_10_01

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bang | text |  |  |  |  |
| id | uuid |  |  |  |  |
| cot | text |  |  |  |  |
| gia_tri_cu | text | Y |  |  |  |
| gia_tri_moi | text | Y |  |  |  |
| sua_at | timestamp with time zone |  | now() |  |  |

## lop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten_lop | text |  |  |  |  |
| mon | text |  |  |  |  |
| khoi | text | Y |  |  |  |
| bac | text | Y |  | FK→lop_bac.ma |  |
| co_so | text | Y |  |  |  |
| trang_thai | text |  | 'dang_hoc'::text |  | `dang_hoc` · `dong` |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ngay_khai_giang | date | Y |  |  |  |
| muc_hoc_phi_id | uuid | Y |  | FK→muc_hoc_phi.id |  |
| muc_hoc_lieu_id | uuid | Y |  | FK→muc_hoc_lieu.id |  |
| link_online | text | Y |  |  |  |
| la_1_1 | boolean |  | false |  |  |

## lop_bac

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| thu_tu | smallint |  |  |  |  |
| si_so_toi_da | smallint | Y |  |  |  |

## lop_bo_tro_den

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| lich_id | uuid |  |  | FK→lop_bo_tro_lich.id |  |
| ngay | date |  |  |  |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| co_den | boolean |  |  |  |  |
| boi | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | clock_timestamp() |  |  |

## lop_bo_tro_lich

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| mon | text |  |  |  |  |
| thu | smallint |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| gio_ket_thuc | time without time zone |  |  |  |  |
| phong | text | Y |  |  |  |
| nguoi_dung | uuid | Y |  | FK→nhan_su.id |  |
| hieu_luc_tu | date |  |  |  |  |
| hieu_luc_den | date | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## lop_dang_da_hoc_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| lop_id | uuid |  |  | PK |  |
| mon | text |  |  | PK |  |
| hs | uuid[] |  |  |  |  |
| nh | jsonb |  |  |  |  |
| tinh_at | timestamp with time zone |  |  |  |  |

## luyen_gioi_han

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | integer |  | 1 | PK |  |
| bat | boolean |  | true |  |  |
| muc_do_de_toi_da | smallint |  | 2 |  |  |
| tran_cau_ngay | integer |  | 20 |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## mastery_ban_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('mastery_ban_log_id_seq'::regclass) | PK |  |
| hoc_sinh_id | uuid |  |  |  |  |
| at | timestamp with time zone |  | clock_timestamp() |  |  |

## mastery_luu_san

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| btvn | boolean |  |  | PK |  |
| cap | text |  |  | PK | `dang` · `nhom` · `chuyen_de` · `chu_de` |
| nut | text |  |  | PK |  |
| score | numeric |  |  |  |  |
| n | integer |  |  |  |  |
| muc | text |  |  |  |  |
| tin | text |  |  |  |  |
| lan_cuoi | timestamp with time zone | Y |  |  |  |

## mastery_luu_san_mon

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| btvn | boolean |  |  | PK |  |
| cap | text |  |  | PK |  |
| nut | text |  |  | PK |  |
| score | numeric |  |  |  |  |
| n | integer |  |  |  |  |
| muc | text |  |  |  |  |
| tin | text |  |  |  |  |

## mastery_luu_san_tinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| tinh_at | timestamp with time zone |  | now() |  |  |
| moc | timestamp with time zone |  | '-infinity'::timestamp with time zone |  |  |

## may_man_cau_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| gia_tri | numeric |  |  |  |  |
| mo_ta | text | Y |  |  |  |

## may_man_hs_cau_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| gia_tri | numeric |  |  |  |  |
| mo_ta | text | Y |  |  |  |

## may_man_hs_luot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| ngay | date |  |  |  |  |
| exp | integer |  |  |  |  |
| rnd | numeric |  |  |  |  |
| mon | text | Y |  |  |  |
| bai_lam_id | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## may_man_luot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| ngay | date |  |  |  |  |
| tien | integer |  |  |  |  |
| rnd | numeric |  |  |  |  |
| vuot_tran | boolean |  | false |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## mon_mo_ca_khoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| khoi | text |  |  | PK |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| ghi_chu | text | Y |  |  |  |

## mtt_chot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| mon | text |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| lop_id | uuid | Y |  |  |  |
| khoi | text | Y |  |  |  |
| tien_do | numeric | Y |  |  |  |
| viec_xong | integer |  | 0 |  |  |
| viec_tong | integer |  | 0 |  |  |
| viec_den_han | integer |  | 0 |  |  |
| hang | integer | Y |  |  |  |
| so_hs | integer | Y |  |  |  |
| payload | jsonb |  |  |  |  |
| chot_at | timestamp with time zone |  | now() |  |  |

## mtt_cong_bo_lai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| so | bigint |  |  | PK |  |
| tuan | date |  |  |  |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| at | timestamp with time zone |  | now() |  |  |
| boi | uuid | Y |  | FK→nhan_su.id |  |
| ly_do | text |  |  |  |  |

## mtt_dau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| nhom | jsonb |  |  |  |  |
| tinh_at | timestamp with time zone |  | now() |  |  |

## mtt_gui_ph

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| mon | text |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| gui_boi | uuid |  |  | FK→nhan_su.id |  |
| gui_at | timestamp with time zone |  | now() |  |  |

## mtt_ke_hoach

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| mon | text |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| nhom | jsonb |  |  |  |  |
| viec | jsonb |  |  |  |  |
| chot_at | timestamp with time zone |  | now() | PK |  |

## mtt_lop_chot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| lop_id | uuid |  |  | PK FK→lop.id |  |
| chot_at | timestamp with time zone |  | now() |  |  |
| chot_boi | uuid | Y |  | FK→nhan_su.id |  |

## mtt_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| mon | text |  |  | PK |  |
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| lop_id | uuid | Y |  |  |  |
| khoi | text | Y |  |  |  |
| tien_do | numeric | Y |  |  |  |
| viec_xong | integer |  | 0 |  |  |
| viec_tong | integer |  | 0 |  |  |
| viec_den_han | integer |  | 0 |  |  |
| hang | integer | Y |  |  |  |
| hang_truoc | integer | Y |  |  |  |
| hang_ngay | date | Y |  |  |  |
| so_hs | integer | Y |  |  |  |
| payload | jsonb |  |  |  |  |
| tinh_at | timestamp with time zone |  | now() |  |  |

## mtt_top

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| mon | text |  |  | PK |  |
| ds | jsonb |  |  |  |  |
| tinh_at | timestamp with time zone |  | now() |  |  |

## muc_hoc_duoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| gia | numeric |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## muc_hoc_lieu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| gia | numeric |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## muc_hoc_phi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| don_gia_buoi | numeric |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## muc_nang_luc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma | text |  |  |  |  |
| bac | text |  |  | FK→lop_bac.ma |  |
| muc | smallint |  |  |  |  |
| thu_tu | smallint |  |  |  |  |
| ten | text | Y |  |  |  |
| diem_ky_vong | numeric | Y |  |  |  |

## nhan_su

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ho_ten | text |  |  |  |  |
| so_dien_thoai | text | Y |  |  |  |
| email | text | Y |  |  |  |
| trang_thai | text |  | 'dang_lam'::text |  | `dang_lam` · `nghi` |
| ngay_vao_lam | date | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ma_ns | text | Y | ('NS'::text \|\| lpad((nextval('ns_seq'::regclass))::text, 3, '0'::text)) |  |  |
| anh_url | text | Y |  |  |  |
| la_admin_he_thong | boolean |  | false |  |  |
| giao_dien | text |  | 'sang'::text |  | `sang` · `toi` |
| mien_gay | boolean |  | false |  |  |
| an_xep_hang | boolean |  | false |  |  |
| bank_bin | text | Y |  |  |  |
| bank_stk | text | Y |  |  |  |
| bank_chu_tk | text | Y |  |  |  |
| phim_tat_cong_thuc | jsonb |  | '{}'::jsonb |  |  |
| menu_yeu_thich | jsonb |  | '[]'::jsonb |  |  |
| erp_giao_dien | jsonb |  | '{}'::jsonb |  |  |
| home_bo_cuc | jsonb |  | '{}'::jsonb |  |  |

## nhan_su_mon

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| mon | text |  |  | PK |  |

## nhan_su_nhac_viec

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| noi_dung | text |  |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## nhan_su_nhac_viec_xong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhac_viec_id | uuid |  |  | PK FK→nhan_su_nhac_viec.id |  |
| ngay | date |  |  | PK |  |
| created_at | timestamp with time zone |  | now() |  |  |

## nhan_su_order

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nguoi_dat_id | uuid |  |  | FK→nhan_su.id |  |
| nguoi_nhan_id | uuid |  |  | FK→nhan_su.id |  |
| noi_dung | text |  |  |  |  |
| han | date | Y |  |  |  |
| trang_thai | text |  | 'moi'::text |  | `moi` · `ban` · `dang_lam` · `xong` · `tu_choi` · `huy` |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## nhan_su_order_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| order_id | uuid |  |  | FK→nhan_su_order.id |  |
| nguoi_id | uuid |  |  | FK→nhan_su.id |  |
| trang_thai | text |  |  |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## nhan_su_plan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  | current_nhan_su_id() | FK→nhan_su.id |  |
| noi_dung | text |  |  |  |  |
| ghi_chu | text | Y |  |  |  |
| trang_thai | text |  | 'y_tuong'::text |  | `y_tuong` · `se_lam` · `dang_lam` · `xong` · `bo` |
| han | date | Y |  |  |  |
| thu_tu | double precision |  | 0 |  |  |
| xong_at | timestamp with time zone | Y |  |  |  |
| chuyen_thanh | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## nhan_su_plan_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| plan_id | uuid |  |  | FK→nhan_su_plan.id |  |
| nguoi_id | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai_cu | text | Y |  |  |  |
| trang_thai_moi | text | Y |  |  |  |
| han_cu | date | Y |  |  |  |
| han_moi | date | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## nhan_su_plan_nhac

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| plan_id | uuid |  |  | PK FK→nhan_su_plan.id |  |
| moc | text |  |  | PK | `truoc_1_ngay` · `qua_han` |
| han | date |  |  | PK |  |
| gui_at | timestamp with time zone |  | now() |  |  |

## nhan_su_team

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| team_id | uuid |  |  | PK FK→team.id |  |

## nhan_xet_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  |  |  |  |
| nhom | text |  |  |  | `ky_nang` · `kien_thuc` · `khac` |
| noi_dung | text |  |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## nhap_kho_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| file_name | text |  |  |  |  |
| folder | text |  |  |  | `co_giai` · `khong_giai` |
| sha256 | text |  |  |  |  |
| xu_ly_at | timestamp with time zone |  | now() |  |  |
| so_cau_moi | integer |  | 0 |  |  |
| ma_cau_list | jsonb |  | '[]'::jsonb |  |  |
| loi | text | Y |  |  |  |
| nguoi_upload | text | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |

## nhiem_vu_cau_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| bat | boolean |  | false |  |  |
| bat_dau | date |  |  |  |  |
| song_ngay | integer |  |  |  |  |
| n2_cau | integer |  |  |  |  |
| n3_cau | integer |  |  |  |  |
| n3_cua_so | integer |  |  |  |  |
| t3_ngay | integer |  |  |  |  |
| m1_top_pct | numeric |  |  |  |  |
| m2_ngay | integer |  |  |  |  |
| diem_ngay | integer |  |  |  |  |
| diem_tuan | integer |  |  |  |  |
| diem_ruong | integer |  |  |  |  |
| diem_thang | integer |  |  |  |  |
| ruong_can | integer |  |  |  |  |
| ruong_exp | integer |  |  |  |  |
| cap_diem | integer |  |  |  |  |
| cap_max | integer |  |  |  |  |
| exp_cap | integer |  |  |  |  |
| moc | jsonb |  |  |  |  |
| vq_can | integer |  |  |  |  |
| tran_xu_app | integer |  |  |  |  |
| dat_ti_le | numeric |  | 0.7 |  |  |
| lan_ngay | integer |  | 4 |  |  |
| exp_luot | integer |  | 20 |  |  |
| dht_luot | integer |  | 20 |  |  |
| w1_ngay | integer |  | 5 |  |  |
| w1_exp | integer |  | 100 |  |  |
| w1_dht | integer |  | 50 |  |  |
| w2_luot | integer |  | 12 |  |  |
| w2_exp | integer |  | 100 |  |  |
| w2_dht | integer |  | 50 |  |  |
| m1_ngay | integer |  | 20 |  |  |
| m1_exp | integer |  | 300 |  |  |
| m1_dht | integer |  | 200 |  |  |
| tran_exp_nhiem_vu | integer |  | 2000 |  |  |
| tran_exp_vong_quay | integer |  | 1000 |  |  |
| dht_so_du_max | integer |  | 6000 |  |  |

## nt_ban_viec

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| chu | uuid |  |  | FK→hoc_sinh.id |  |
| nguoi | uuid |  |  | FK→hoc_sinh.id |  |
| o | smallint |  |  |  |  |
| d0 | integer |  |  |  |  |
| ngay | integer |  |  |  |  |
| loai | text |  |  |  | `tuoi` · `bat_sau` · `trom` · `cho_duoi` |
| n | smallint |  | 0 |  |  |
| tao_luc | timestamp with time zone |  | now() |  |  |

## nt_cau_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | integer |  | 1 | PK |  |
| bat | boolean |  | true |  |  |
| gio_toi_da_phut | integer |  | 30 |  |  |
| gio_doi_ngay | integer |  | 5 |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| xu_toi_da_thang | integer |  | 20 |  |  |
| xu_toi_da_ngay | integer |  | 0 |  |  |
| xu_phut_toi_thieu | integer |  | 5 |  |  |

## nt_cay

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  |  | PK |  |
| ngay | integer |  |  |  |  |
| goc | numeric |  |  |  |  |
| gia | integer |  |  |  |  |

## nt_dht

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| da_tieu | bigint |  | 0 |  |  |
| cap_nhat | timestamp with time zone |  | now() |  |  |

## nt_dht_so_du_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| so_du | integer |  |  |  |  |
| tinh_at | timestamp with time zone |  | clock_timestamp() |  |  |

## nt_gio_choi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| ngay | date |  |  | PK |  |
| giay | integer |  | 0 |  |  |
| nhip_cuoi | timestamp with time zone |  |  |  |  |

## nt_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| state | jsonb |  |  |  |  |
| cap_nhat | timestamp with time zone |  | now() |  |  |

## nt_tang_toc_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| muc_tieu | text |  |  |  |  |
| ma_cau | text[] |  |  |  |  |
| dung | integer[] |  |  |  |  |
| tao_at | timestamp with time zone |  | clock_timestamp() |  |  |

## nt_tang_toc_nop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| de_id | uuid |  |  | PK FK→nt_tang_toc_de.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| chon | integer[] |  |  |  |  |
| so_dung | integer |  |  |  |  |
| dat | boolean |  |  |  |  |
| giam | numeric |  |  |  |  |
| nop_at | timestamp with time zone |  | clock_timestamp() |  |  |

## nt_thu_hoi_phan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| so_bao | integer |  |  |  |  |
| dht_hoan | integer |  |  |  |  |
| exp_phai_rut | integer |  |  |  |  |
| exp_rut_vi | integer |  |  |  |  |
| xu_game_rut | integer |  |  |  |  |
| exp_tra_lai | integer |  |  |  |  |
| exp_con_thieu | integer |  |  |  |  |
| state_truoc | jsonb |  |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| xu_vi_tru | integer |  | 0 |  |  |
| xu_vi_xong | boolean |  | false |  |  |

## nt_xu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| thang | text |  |  | PK |  |
| da_nhan | integer |  |  |  |  |
| cap_nhat | timestamp with time zone |  | now() |  |  |

## phan_cong_ca

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| thu | smallint |  |  |  |  |
| ca | text |  |  |  | `sang` · `chieu` · `toi` |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| hieu_luc_tu | date |  |  |  |  |
| hieu_luc_den | date | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## phan_cong_lop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| vai_tro | text |  |  |  | `gv` · `tg` |
| la_chinh | boolean |  | false |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## phan_cong_lop_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  |  |  |
| lop_id | uuid |  |  |  |  |
| vai_tro | text |  |  |  |  |
| la_chinh | boolean | Y |  |  |  |
| hanh_dong | text |  |  |  | `them` · `xoa` · `doi_chinh` |
| ts | timestamp with time zone |  | now() |  |  |
| actor | uuid | Y |  |  |  |

## phan_cong_ops

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tkb_id | uuid |  |  | FK→thoi_khoa_bieu.id |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| hieu_luc_tu | date |  |  |  |  |
| hieu_luc_den | date | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## phan_cong_quan_ly_khoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| khoi | text |  |  | PK |  |
| vai | text |  |  | PK | `truong` · `pho` |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| phan_cong_boi | uuid | Y |  | FK→nhan_su.id |  |
| phan_cong_at | timestamp with time zone |  | now() |  |  |

## phan_cong_quan_ly_khoi_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| vai | text |  |  |  |  |
| ns_cu | uuid | Y |  | FK→nhan_su.id |  |
| ns_moi | uuid | Y |  | FK→nhan_su.id |  |
| nguoi_sua | uuid | Y |  | FK→nhan_su.id |  |
| sua_at | timestamp with time zone |  | now() |  |  |

## phien_claude_chan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| ly_do | text |  |  |  |  |
| chan_at | timestamp with time zone |  | now() |  |  |
| chan_boi | uuid | Y | jwt_uid() |  |  |

## phien_phieu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| phien_id | uuid |  |  | FK→claude_phien.id |  |
| mon | text |  |  |  |  |
| khoi | text |  |  |  |  |
| nguoi_gui | uuid |  |  |  |  |
| tieu_de | text |  |  |  |  |
| ly_do | text |  | ''::text |  |  |
| lenh | jsonb |  |  |  |  |
| thu | jsonb |  |  |  |  |
| trang_thai | text |  | 'cho_duyet'::text |  | `cho_duyet` · `tra_lai` · `da_chay` · `loi` · `huy` |
| ghi_chu_duyet | text | Y |  |  |  |
| nguoi_duyet | uuid | Y |  |  |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| ket_qua | jsonb | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## phien_phieu_lich_su

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| phieu_id | bigint |  |  | FK→phien_phieu.id |  |
| cu | text | Y |  |  |  |
| moi | text |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |

## phong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_phong | text |  |  |  |  |
| ten_phong | text |  |  |  |  |
| suc_chua | integer | Y |  |  |  |
| thu_tu | integer |  |  |  |  |
| dang_hoat_dong | boolean |  | true |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## phong_so_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| khoa | text |  |  | PK |  |
| o | jsonb |  |  |  |  |
| ta | jsonb |  |  |  |  |
| tinh_luc | timestamp with time zone |  | now() |  |  |

## phu_huynh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_ph | text |  | ('PH'::text \|\| lpad((nextval('ph_seq'::regclass))::text, 4, '0'::text)) |  |  |
| ho_ten | text |  |  |  |  |
| so_dien_thoai | text | Y |  |  |  |
| email | text | Y |  |  |  |
| dia_chi | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| no_khoi_tao | numeric |  | 0 |  |  |

## prep_phong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| phong | text |  |  |  |  |
| ngay | date |  |  |  |  |
| luot | text |  |  |  | `sang` · `chieu` · `toi` |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| don_phong | boolean |  | false |  |  |
| chuan_bi_kit | boolean |  | false |  |  |
| anh_url | text | Y |  |  |  |
| dong_at | timestamp with time zone | Y |  |  |  |
| gv_diem_nen | numeric |  | 100 |  |  |
| gv_ghi_chu | text | Y |  |  |  |
| gv_cham_at | timestamp with time zone | Y |  |  |  |
| leader_chot_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## push_dang_ky

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| endpoint | text |  |  |  |  |
| p256dh | text |  |  |  |  |
| auth | text |  |  |  |  |
| thiet_bi | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| gui_ok_at | timestamp with time zone | Y |  |  |  |
| loi_at | timestamp with time zone | Y |  |  |  |
| loi_ma | integer | Y |  |  |  |
| app | text |  | 'pt'::text |  | `pt` · `ta` |

## qlht_doi_qua

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| qua_id | uuid |  |  | FK→qlht_qua.id |  |
| so_luong | integer |  | 1 |  |  |
| xu_tru | integer |  |  |  |  |
| trang_thai | text |  | 'cho_giao'::text |  | `cho_giao` · `da_giao` · `huy` |
| nguoi_tao | uuid |  |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| giao_luc | timestamp with time zone | Y |  |  |  |
| nguoi_giao | uuid | Y |  | FK→nhan_su.id |  |
| ly_do_huy | text | Y |  |  |  |

## qlht_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bang | text |  |  |  |  |
| row_id | uuid |  |  |  |  |
| hanh_dong | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## qlht_qua

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| gia_xu | integer |  |  |  |  |
| anh_url | text | Y |  |  |  |
| mo_ta | text | Y |  |  |  |
| dang_ban | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## qlht_qua_nhap

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| qua_id | uuid |  |  | FK→qlht_qua.id |  |
| so_luong | integer |  |  |  |  |
| nguoi_tao | uuid |  |  | FK→nhan_su.id |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| trang_thai | text |  | 'cho_vao_kho'::text |  | `cho_vao_kho` · `da_vao_kho` · `huy` |
| so_luong_thuc | integer | Y |  |  |  |
| nguoi_xac_nhan | uuid | Y |  | FK→nhan_su.id |  |
| xac_nhan_luc | timestamp with time zone | Y |  |  |  |
| ly_do_huy | text | Y |  |  |  |

## qlht_qua_order

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mo_ta | text |  |  |  |  |
| link_tham_khao | text | Y |  |  |  |
| gia_xu | integer | Y |  |  |  |
| trang_thai | text |  | 'cho_duyet'::text |  | `cho_duyet` · `da_duyet` · `da_ve` · `da_giao` · `tu_choi` · `huy` |
| ghi_chu | text | Y |  |  |  |
| nguoi_tao | uuid |  |  | FK→nhan_su.id |  |
| nguoi_duyet | uuid | Y |  | FK→nhan_su.id |  |
| duyet_luc | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| ve_luc | timestamp with time zone | Y |  |  |  |
| giao_luc | timestamp with time zone | Y |  |  |  |
| nguoi_giao | uuid | Y |  | FK→nhan_su.id |  |
| ly_do_huy | text | Y |  |  |  |

## qlht_smoke_test

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nguoi_tao | uuid |  |  | FK→nhan_su.id |  |
| noi_dung | text |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## qlht_xu_ledger

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| amount | integer |  |  |  |  |
| loai | text |  |  |  | `cong_tay` · `tru_tay` · `doi_qua` · `hoan` · `chot_thang` · `chot_lai` · `nong_trai` · `giai_thuong` · `nghi_ve_0` |
| ly_do | text | Y |  |  |  |
| ref_id | uuid | Y |  |  |  |
| ref_loai | text | Y |  |  | `doi_qua` · `order` · `giai_thuong` |
| nguoi_tao | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mon | text | Y |  |  |  |
| thang | text | Y |  |  |  |
| exp_snapshot | integer | Y |  |  |  |

## question_accepted_answers

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  |  |  |
| answer_normalized | text |  |  |  |  |
| answer_raw | text | Y |  |  |  |
| source | text |  | 'manual'::text |  |  |
| ai_reason | text | Y |  |  |  |
| hit_count | integer |  | 1 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## quy_trinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tieu_de | text |  |  |  |  |
| tom_tat | text | Y |  |  |  |
| noi_dung | text |  | ''::text |  |  |
| vai_tro | text[] |  | '{}'::text[] |  |  |
| thu_tu | integer |  | 100 |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## rank_bac

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK FK→rank_cau_hinh.mon |  |
| bac | smallint |  |  | PK |  |
| ten | text |  |  |  |  |
| he_so | numeric |  |  |  |  |

## rank_cau_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| bat | boolean |  | false |  |  |
| diem_et | integer |  |  |  |  |
| diem_btvn_dung_han | integer |  |  |  |  |
| diem_btvn_muon | integer |  |  |  |  |
| mt_he_so | integer |  |  |  |  |
| tt_pass | numeric |  |  |  |  |
| tt_diem | jsonb |  |  |  |  |
| tt_tran_thang | integer |  |  |  |  |
| tt_tran_ngay | integer |  |  |  |  |
| diem_toi_da_thang | integer |  |  |  |  |
| god_top_pct | numeric |  |  |  |  |
| god_phong_do | numeric |  |  |  |  |
| supreme_phong_do | numeric |  |  |  |  |
| et_chuan_thang | integer |  | 7 |  |  |

## rank_len_bac

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| mua | text |  |  | PK |  |
| bac | smallint |  |  | PK |  |
| ten_bac | text |  |  |  |  |
| dat_ngay | date |  |  |  |  |
| diem_luc_dat | integer |  |  |  |  |
| ghi_at | timestamp with time zone |  | now() |  |  |
| xem_at | timestamp with time zone | Y |  |  |  |

## rank_len_bac_quet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| at | timestamp with time zone |  |  |  |  |

## rank_thang_mat_et

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK FK→rank_cau_hinh.mon |  |
| thang | text |  |  | PK |  |
| ly_do | text |  |  |  |  |

## sau_gio_ta_note

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_hoc_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| noi_dung | text |  |  |  |  |
| ns_id | uuid | Y |  | FK→nhan_su.id |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## shop_don

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| vat_pham_id | uuid | Y |  | FK→shop_vat_pham.id |  |
| ten_vat_pham | text |  |  |  |  |
| gia_diem | integer |  |  |  |  |
| trang_thai | text |  | 'cho_giao'::text |  | `cho_giao` · `da_giao` · `huy` |
| created_at | timestamp with time zone |  | now() |  |  |
| giao_at | timestamp with time zone | Y |  |  |  |
| nguoi_giao | uuid | Y |  | FK→nhan_su.id |  |
| ghi_chu | text | Y |  |  |  |

## shop_vat_pham

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text | Y |  |  |  |
| anh_url | text | Y |  |  |  |
| gia_diem | integer |  |  |  |  |
| active | boolean |  | true |  |  |
| thu_tu | integer |  | 100 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| loai | text |  | 'khac'::text |  | `do_an` · `do_uong` · `khac` |
| nhan | text | Y |  |  | `hot` · `moi` |

## sk_checkin

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nguoi_choi_id | uuid |  |  | PK FK→sk_nguoi_choi.id |  |
| at | timestamp with time zone |  | now() |  |  |
| nguoi_ghi | uuid | Y | jwt_uid() |  |  |

## sk_dang_ky

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| phong_id | uuid |  |  | FK→sk_phong.id |  |
| nguoi_choi_id | uuid |  |  | FK→sk_nguoi_choi.id |  |
| trang_thai | text |  | 'cho'::text |  | `cho` · `co_mat` · `dang_choi` · `xong` · `bo` · `huy` |
| so_lan_bo_qua | smallint |  | 0 |  |  |
| luot_id | uuid | Y |  | FK→sk_luot.id |  |
| slot | smallint | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## sk_dang_ky_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| dang_ky_id | uuid |  |  |  |  |
| cu | jsonb | Y |  |  |  |
| moi | jsonb |  |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## sk_luot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| phong_id | uuid |  |  | FK→sk_phong.id |  |
| game | text |  |  |  |  |
| trang_thai | text |  | 'dang_choi'::text |  | `dang_choi` · `xong` · `huy` |
| bat_dau_at | timestamp with time zone |  | now() |  |  |
| ket_thuc_at | timestamp with time zone | Y |  |  |  |
| nguoi_ghi | uuid | Y | jwt_uid() |  |  |

## sk_nguoi_choi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| su_kien_id | uuid |  |  | FK→sk_su_kien.id |  |
| so | integer |  |  |  |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| ten | text |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| nguoi_ghi | uuid | Y | jwt_uid() |  |  |

## sk_phan_cong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| su_kien_id | uuid |  |  | PK FK→sk_su_kien.id |  |
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| vai | text |  |  | PK | `checkin` · `dangky` · `quay` · `quantro` · `quaqua` · `quanly` |
| created_at | timestamp with time zone |  | now() |  |  |
| nguoi_ghi | uuid | Y | jwt_uid() |  |  |

## sk_phan_cong_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| su_kien_id | uuid |  |  |  |  |
| nhan_su_id | uuid |  |  |  |  |
| vai | text |  |  |  |  |
| hanh_dong | text |  |  |  | `giao` · `go` |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## sk_phong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| su_kien_id | uuid |  |  | FK→sk_su_kien.id |  |
| ten | text |  |  |  |  |
| hang_doi | boolean |  | true |  |  |
| ma_hub | text | Y |  |  |  |
| thu_tu | smallint |  | 1 |  |  |

## sk_su_kien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| ngay | date |  |  |  |  |
| trang_thai | text |  | 'mo'::text |  | `mo` · `dong` |
| cau_hinh | jsonb |  | '{"so_van": 3, "vong_quay": [{"xu": 15, "ti_le": 25}, {"xu": 20, "ti_le": 50}, {"xu": 25, "ti_le": 25}], "toi_da_luot": 6}'::jsonb |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## sk_xu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nguoi_choi_id | uuid |  |  | FK→sk_nguoi_choi.id |  |
| so_xu | integer |  |  |  |  |
| nguon | text |  |  |  | `vong_quay` · `game` · `doi_qua` · `dieu_chinh` |
| luot_id | uuid | Y |  | FK→sk_luot.id |  |
| ghi_chu | text | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |
| nguoi_ghi | uuid | Y | jwt_uid() |  |  |
| van | bigint | Y |  |  |  |

## soan_cum

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| loai | text |  |  |  | `cong_thuc` · `doan` |
| noi_dung | text |  |  |  |  |
| go_tat | text | Y |  |  |  |
| phim | text | Y |  |  |  |
| mon | text |  |  |  |  |
| nhanh | text | Y |  |  |  |
| thu_muc_id | uuid | Y |  | FK→soan_thu_muc.id |  |
| tab | smallint |  | 1 |  |  |
| thu_tu | integer | Y |  |  |  |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| sua_boi | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |

## soan_cum_lich_su

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| cum_id | uuid |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb | Y |  |  |  |
| boi | uuid | Y |  |  |  |
| luc | timestamp with time zone |  | now() |  |  |

## soan_tab_chung

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tab | smallint |  |  | PK |  |
| ten | text |  |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## soan_thu_muc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| mon | text |  |  |  |  |
| nhanh | text | Y |  |  |  |
| khoi | smallint | Y |  |  |  |
| tab_ten | jsonb |  | '{}'::jsonb |  |  |
| thu_tu | integer | Y |  |  |  |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| sua_boi | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |

## sotay_cong_thuc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| mon | text |  |  | FK→sotay_ct_chu_de.mon |  |
| khoi | text |  |  | FK→sotay_ct_chu_de.khoi |  |
| chu_de | text |  |  | FK→sotay_ct_chu_de.ma |  |
| thu_tu | smallint |  | 0 |  |  |
| ten | text |  |  |  |  |
| ten_khac | text[] |  | '{}'::text[] |  |  |
| noi_dung | text |  |  |  |  |
| luu_y | text | Y |  |  |  |
| cau_nho | text | Y |  |  |  |
| hinh | text | Y |  | FK→sotay_ct_hinh.ma |  |
| nguon | text[] |  | '{}'::text[] |  |  |
| ct2018 | text |  | 'co'::text |  | `co` · `nghi_van` |
| ghi_chu_kiem | text | Y |  |  |  |
| trang_thai | text |  | 'cho_duyet'::text |  | `cho_duyet` · `da_duyet` · `tra_ve` |
| ly_do_tra_ve | text | Y |  |  |  |
| xet_boi | uuid | Y |  | FK→nhan_su.id |  |
| xet_at | timestamp with time zone | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| cap_nhat_boi | uuid | Y |  | FK→nhan_su.id |  |
| loai | text |  | 'ct'::text |  | `kn` · `dl` · `ct` · `ht` · `cq` · `ch` · `tn` · `ud` · `ss` |
| cong_thuc | text | Y |  |  |  |
| y | jsonb | Y |  |  |  |
| bang | jsonb | Y |  |  |  |
| bien | jsonb | Y |  |  |  |
| vd | jsonb | Y |  |  |  |
| nham | jsonb | Y |  |  |  |
| lq | text[] |  | '{}'::text[] |  |  |

## sotay_ct_chu_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK | `Toán` · `KHTN` · `Vật lý` · `Hóa học` · `Tiếng Anh` · `Văn` · `TSA` |
| khoi | text |  |  | PK |  |
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| thu_tu | smallint |  |  |  |  |
| nhanh | text | Y |  |  |  |

## sotay_ct_hinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK | `Toán` · `KHTN` · `Vật lý` · `Hóa học` · `Tiếng Anh` · `Văn` · `TSA` |
| khoi | text |  |  | PK |  |
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| url | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| cap_nhat_boi | uuid | Y |  | FK→nhan_su.id |  |
| ve | text | Y |  |  |  |

## sotay_ct_lich_su

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| ma_the | text |  |  | FK→sotay_cong_thuc.ma |  |
| hanh_dong | text |  |  |  | `tao` · `sua` · `duyet` · `tra_ve` · `bo_duyet` · `xoa` · `khoi_phuc` |
| trang_thai_cu | text | Y |  |  |  |
| trang_thai_moi | text |  |  |  |  |
| ban_cu | jsonb | Y |  |  |  |
| ly_do | text | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## ta_cham_cong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| ngay | date |  |  |  |  |
| vao_at | timestamp with time zone |  | now() |  |  |
| ra_at | timestamp with time zone | Y |  |  |  |
| vao_chot | timestamp with time zone | Y |  |  |  |
| ra_chot | timestamp with time zone | Y |  |  |  |
| co_so | text | Y |  |  |  |
| nguon | text |  | 'app'::text |  | `app` · `may_cham_cong` · `nhap_ho` |
| khai_bu | boolean |  | false |  |  |
| trang_thai | text |  | 'dang_lam'::text |  | `dang_lam` · `xong` |
| duyet | text |  | 'cho_duyet'::text |  | `cho_duyet` · `da_duyet` · `tu_choi` |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| ly_do_duyet | text | Y |  |  |  |
| created_by | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |

## ta_cong_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bang | text |  |  |  |  |
| row_id | uuid |  |  |  |  |
| hanh_dong | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## ta_cong_viec

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| cham_cong_id | uuid | Y |  | FK→ta_cham_cong.id |  |
| ngay | date |  |  |  |  |
| ky | date | Y | (ngay - ((EXTRACT(day FROM ngay))::integer - 1)) |  |  |
| loai_viec | text |  |  | FK→ta_loai_viec.ma |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| buoi_hoc_id | uuid | Y |  | FK→buoi_hoc.id |  |
| ca_bo_tro_id | uuid | Y |  | FK→ca_bo_tro.id |  |
| gio_bat_dau | time without time zone | Y |  |  |  |
| gio_ket_thuc | time without time zone | Y |  |  |  |
| hoc_sinh | text | Y |  |  |  |
| ghi_chu | text |  | ''::text |  |  |
| nguon | text |  |  |  | `he_thong` · `tu_khai` · `nhap_ho` · `import_sheet` |
| khai_bu | boolean |  | false |  |  |
| trang_thai | text |  | 'cho_duyet'::text |  | `cho_duyet` · `da_duyet` · `tu_choi` |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| ly_do_duyet | text | Y |  |  |  |
| created_by | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## ta_dinh_muc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| gia_tri | numeric |  |  |  |  |
| mo_ta | text | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## ta_don_gia

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma | text |  |  |  |  |
| ten | text |  |  |  |  |
| gia_tri | numeric |  |  |  |  |
| don_vi | text |  | ''::text |  |  |
| si_tu | integer | Y |  |  |  |
| si_den | integer | Y |  |  |  |
| hieu_luc_tu | date |  |  |  |  |
| ghi_chu | text |  | ''::text |  |  |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| xoa_boi | uuid | Y |  | FK→nhan_su.id |  |
| ly_do_xoa | text | Y |  |  |  |

## ta_dot_khai_bu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tu | date |  |  |  |  |
| den | date |  |  |  |  |
| han | timestamp with time zone |  |  |  |  |
| ghi_chu | text |  | ''::text |  |  |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |

## ta_loai_viec

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| nhom | text |  |  |  | `package` · `ngoai_package` |
| tinh_vao | text |  |  |  | `tg` · `bo_tro` · `bo_tro_dac_biet` · `trong_thi` · `cham_thi` · `khac` |
| don_vi | text |  |  |  | `buoi` · `gio` |
| can_lop | boolean |  | false |  |  |
| can_hs | boolean |  | false |  |  |
| thu_tu | smallint |  | 0 |  |  |
| active | boolean |  | true |  |  |
| id | uuid |  | gen_random_uuid() |  |  |
| ghi_chu | text |  | ''::text |  |  |

## ta_luong_ky

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ky | date |  |  |  |  |
| lan | integer |  |  |  |  |
| chot_at | timestamp with time zone |  | now() |  |  |
| chot_boi | uuid | Y |  | FK→nhan_su.id |  |
| ghi_chu | text |  | ''::text |  |  |
| so_ta | integer |  |  |  |  |
| tong_net | numeric |  |  |  |  |
| mo_lai_at | timestamp with time zone | Y |  |  |  |
| mo_lai_boi | uuid | Y |  | FK→nhan_su.id |  |
| ly_do_mo_lai | text | Y |  |  |  |
| thong_so | jsonb |  | '{}'::jsonb |  |  |

## ta_luong_ky_dong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ky_id | uuid |  |  | PK FK→ta_luong_ky.id |  |
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| ho_ten | text |  |  |  |  |
| package_lop | numeric |  |  |  |  |
| bo_tro_gio | numeric |  |  |  |  |
| bo_tro_tien | numeric |  |  |  |  |
| ngoai_package | numeric |  |  |  |  |
| gross | numeric |  |  |  |  |
| tien_phat | numeric |  |  |  |  |
| net | numeric |  |  |  |  |
| chi_tiet | jsonb |  |  |  |  |

## ta_luong_lop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| muc | numeric |  |  |  |  |
| hieu_luc_tu | date |  |  |  |  |
| ghi_chu | text |  | ''::text |  |  |
| tao_boi | uuid | Y |  | FK→nhan_su.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| xoa_boi | uuid | Y |  | FK→nhan_su.id |  |
| ly_do_xoa | text | Y |  |  |  |

## ta_vang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| ly_do | text | Y |  |  |  |
| nguoi_ghi | uuid |  |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |

## tai_canh_bao

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| luc | timestamp with time zone |  | now() |  |  |
| ma | text |  |  | FK→tai_nguong.ma |  |
| muc | text |  |  |  | `canh_bao` · `bao_dong` |
| gia_tri | numeric |  |  |  |  |
| chi_tiet | text | Y |  |  |  |

## tai_canh_bao_gui

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| canh_bao_id | bigint |  |  | PK FK→tai_canh_bao.id |  |
| chat_id | bigint |  |  | PK |  |
| message_id | bigint |  |  |  |  |
| gui_at | timestamp with time zone |  | now() |  |  |

## tai_khoan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  |  | PK |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| email | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |

## tai_lieu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| loai | text |  | 'giao_trinh'::text |  | `giao_trinh` · `giao_trinh_buoi` · `et` · `mt` · `mt_buoi` · `btvn` · `bo_tro` · `chuyen_de` · `de_thi` · `de_test_dau_vao` · `so_tay` |
| ten | text |  |  |  |  |
| khoi | text |  |  |  |  |
| ma_chuyen_de | text | Y |  |  |  |
| theme | text |  | 'bkdemy'::text |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| cau_hinh | jsonb |  | '{}'::jsonb |  |  |
| created_by | uuid | Y |  |  |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| ngay | date | Y |  |  |  |
| nguon_id | uuid | Y |  | FK→tai_lieu.id |  |
| nguon_buoi | text | Y |  |  |  |
| mon | text |  |  |  |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| file_url | text | Y |  |  |  |
| stt_lop | integer | Y |  |  |  |
| nhanh | text | Y |  |  |  |
| test_dang_dung_at | timestamp with time zone | Y |  |  |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| ban_do | text |  | 'cu'::text |  | `cu` · `moi` |
| luu_tru_tu | uuid | Y |  | FK→tai_lieu.id |  |
| phase | smallint | Y |  |  |  |
| hs_mo_at | timestamp with time zone | Y |  |  |  |
| hs_mo_boi | uuid | Y |  |  |  |

## tai_lieu_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| phan_id | uuid |  |  | FK→tai_lieu_phan.id |  |
| ma_cau | text |  |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| diem | numeric | Y |  |  |  |

## tai_lieu_duyet_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tai_lieu_id | uuid |  |  | FK→tai_lieu.id |  |
| duyet_cu | timestamp with time zone | Y |  |  |  |
| duyet_moi | timestamp with time zone | Y |  |  |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| at | timestamp with time zone |  | now() |  |  |

## tai_lieu_mo_hs_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tai_lieu_id | uuid |  |  | FK→tai_lieu.id |  |
| mo_cu | timestamp with time zone | Y |  |  |  |
| mo_moi | timestamp with time zone | Y |  |  |  |
| nhan_su_id | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## tai_lieu_phan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tai_lieu_id | uuid |  |  | FK→tai_lieu.id |  |
| thu_tu | integer |  | 0 |  |  |
| loai_phan | text |  |  |  | `buoi` · `custom` · `dang` · `dang_bai` · `nhom` · `nhom_chua_phan` · `chua_khop` · `btvn` · `btvn_nhom` · `ontap` · `ontap_nhom` · `hl_mo_hinh` · `hl_khac` · `hl_btvn` · `lt_chuyen_de` · `van_ban` |
| ref_ma | text | Y |  |  |  |
| tieu_de | text | Y |  |  |  |
| noi_dung | text | Y |  |  |  |
| kieu | text |  | 'thuong'::text |  |  |
| hien_lt | boolean |  | true |  |  |
| diem_moi_cau | numeric | Y |  |  |  |
| nang_cao | boolean |  | false |  |  |
| cha_id | uuid | Y |  | FK→tai_lieu_phan.id |  |
| hien_vi_du | boolean |  | true |  |  |
| lui_bac | smallint | Y |  |  |  |
| lui_buoi | uuid | Y |  | FK→tai_lieu_phan.id |  |
| hoc_chung | boolean |  | false |  |  |

## tai_lieu_tag

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tai_lieu_id | uuid |  |  | PK FK→tai_lieu.id |  |
| tag | text |  |  | PK |  |
| mon | text |  |  |  |  |
| boi | uuid |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## tai_mang_luat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| thu_tu | integer |  |  | PK |  |
| mau | text |  |  |  |  |
| mang | text |  |  |  |  |
| ghi_chu | text | Y |  |  |  |

## tai_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| luc | timestamp with time zone |  |  | PK |  |
| mang | text |  |  | PK |  |
| vai | text |  |  | PK |  |
| luot | bigint |  |  |  |  |
| ms | double precision |  |  |  |  |
| trang_dia | bigint |  |  |  |  |

## tai_mau_ham

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| luc | timestamp with time zone |  |  | PK |  |
| doi_tuong | text |  |  | PK |  |
| vai | text |  |  | PK |  |
| mang | text |  |  |  |  |
| luot | bigint |  |  |  |  |
| ms | double precision |  |  |  |  |
| trang_dia | bigint |  |  |  |  |

## tai_mau_may

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| luc | timestamp with time zone |  |  | PK |  |
| khoang_s | integer |  |  |  |  |
| ket_noi | integer |  |  |  |  |
| ket_noi_ban | integer |  |  |  |  |
| ket_noi_treo_gd | integer |  |  |  |  |
| ket_noi_tran | integer |  |  |  |  |
| gd_dai_nhat_s | integer |  |  |  |  |
| co_db_mb | integer |  |  |  |  |
| d_rollback | bigint |  |  |  |  |
| d_deadlock | bigint |  |  |  |  |
| d_trang_dia | bigint |  |  |  |  |
| d_file_tam | bigint |  |  |  |  |
| tl_rollback | bigint |  |  |  |  |
| tl_deadlock | bigint |  |  |  |  |
| tl_trang_dia | bigint |  |  |  |  |
| tl_file_tam | bigint |  |  |  |  |
| chup_ms | integer | Y |  |  |  |

## tai_ngay

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ngay | date |  |  | PK |  |
| mang | text |  |  | PK |  |
| vai | text |  |  | PK |  |
| luot | bigint |  |  |  |  |
| giay | numeric |  |  |  |  |
| luot_cao_diem | bigint |  |  |  |  |
| giay_cao_diem | numeric |  |  |  |  |
| dinh_10p_giay | numeric |  |  |  |  |

## tai_nguong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| canh_bao | numeric |  |  |  |  |
| bao_dong | numeric |  |  |  |  |
| don_vi | text |  |  |  |  |
| ghi_chu | text | Y |  |  |  |
| bao_tin_tu | text |  | 'bao_dong'::text |  | `canh_bao` · `bao_dong` |

## tai_pss_moc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| userid | oid |  |  | PK |  |
| dbid | oid |  |  | PK |  |
| queryid | bigint |  |  | PK |  |
| toplevel | boolean |  |  | PK |  |
| vai | text |  |  |  |  |
| doi_tuong | text |  |  |  |  |
| luot | bigint |  |  |  |  |
| ms | double precision |  |  |  |  |
| trang_dia | bigint |  |  |  |  |

## task_nhac_han

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| task_id | uuid |  |  | PK FK→task_phat_trien.id |  |
| moc | text |  |  | PK | `truoc_1_ngay` · `qua_han` |
| han | date |  |  | PK |  |
| gui_at | timestamp with time zone |  | now() |  |  |

## task_phat_trien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tieu_de | text |  |  |  |  |
| mo_ta | text | Y |  |  |  |
| nguoi_giao_id | uuid |  |  | FK→nhan_su.id |  |
| nguoi_lam_id | uuid |  |  | FK→nhan_su.id |  |
| han | date |  |  |  |  |
| han_goc | date |  |  |  |  |
| so_lan_gia_han | integer |  | 0 |  |  |
| trang_thai | text |  | 'dang_lam'::text |  | `dang_lam` · `cho_duyet` · `da_duyet` · `huy` |
| ket_qua_pct | numeric(5,2) | Y |  |  |  |
| nhan_xet | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| dong_at | timestamp with time zone | Y |  |  |  |

## task_phat_trien_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| task_id | uuid |  |  | FK→task_phat_trien.id |  |
| nguoi_id | uuid |  |  | FK→nhan_su.id |  |
| hanh_dong | text |  |  |  | `giao` · `cap_nhat` · `bao_xong` · `duyet` · `gia_han` · `huy` |
| ghi_chu | text | Y |  |  |  |
| pct | numeric(5,2) | Y |  |  |  |
| han_cu | date | Y |  |  |  |
| han_moi | date | Y |  |  |  |
| co_tre | boolean | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## task_xin_gia_han

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| task_id | uuid |  |  | FK→task_phat_trien.id |  |
| nguoi_xin_id | uuid |  |  | FK→nhan_su.id |  |
| han_cu | date |  |  |  |  |
| han_de_xuat | date |  |  |  |  |
| ly_do | text |  |  |  |  |
| trang_thai | text |  | 'cho'::text |  | `cho` · `dong_y` · `tu_choi` · `huy` |
| nguoi_quyet_id | uuid | Y |  | FK→nhan_su.id |  |
| han_chot | date | Y |  |  |  |
| ghi_chu_quyet | text | Y |  |  |  |
| quyet_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## team

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma | text |  |  |  |  |
| ten | text |  |  |  |  |
| thu_tu | smallint |  | 0 |  |  |

## test_dau_vao_phan_cong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| khoi | text |  |  | PK |  |
| mon | text |  |  | PK |  |
| nguoi_cham_id | uuid | Y |  | FK→nhan_su.id |  |
| nguoi_tra_bai_id | uuid | Y |  | FK→nhan_su.id |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| updated_by | uuid | Y |  |  |  |

## test_dau_vao_phan_cong_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| khoi | text |  |  |  |  |
| mon | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb | Y |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## test_dau_vao_thoi_luong

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| khoi | text |  |  | PK |  |
| mon | text |  |  | PK |  |
| thoi_luong_phut | integer |  |  |  |  |
| updated_by | uuid | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## tg_ban_tin

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ngay | date |  |  |  |  |
| chat_id | bigint |  |  | FK→tg_nhom.chat_id |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| message_id | bigint |  |  |  |  |
| noi_dung | text |  |  |  |  |
| viec | jsonb |  | '[]'::jsonb |  |  |
| gui_at | timestamp with time zone |  | now() |  |  |

## tg_lien_ket

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| tg_user_id | bigint |  |  |  |  |
| tg_username | text | Y |  |  |  |
| ten_tg | text | Y |  |  |  |
| tu_at | timestamp with time zone |  | now() |  |  |
| den_at | timestamp with time zone | Y |  |  |  |

## tg_ma_lien_ket

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| het_han | timestamp with time zone |  |  |  |  |
| dung_at | timestamp with time zone | Y |  |  |  |
| dung_boi_tg | bigint | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## tg_nhom

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| chat_id | bigint |  |  | PK |  |
| ten | text |  |  |  |  |
| loai | text |  |  |  |  |
| vai | text | Y |  |  | `ta_chung` · `test` |
| trang_thai_bot | text |  | 'member'::text |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ban_tin_bat | boolean |  | false |  |  |

## tg_tin

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| chat_id | bigint |  |  | PK |  |
| message_id | bigint |  |  | PK |  |
| phien_ban | bigint |  | 0 | PK |  |
| loai_chat | text |  |  |  |  |
| tg_user_id | bigint | Y |  |  |  |
| ten_hien_thi | text | Y |  |  |  |
| reply_to | bigint | Y |  |  |  |
| noi_dung | text | Y |  |  |  |
| co_tep | boolean |  | false |  |  |
| gui_at | timestamp with time zone |  |  |  |  |
| ngay | date |  |  |  |  |
| raw | jsonb |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## thanh_tich_loai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| key | text |  |  | PK |  |
| ten | text |  |  |  |  |
| icon | text | Y |  |  |  |
| nhom | text | Y |  |  |  |
| kieu | text | Y |  |  |  |
| nguon | text | Y |  |  |  |
| per_mon | boolean |  | true |  |  |
| trong_so | integer |  | 0 |  |  |
| thu_tu | integer |  | 0 |  |  |
| active | boolean |  | true |  |  |

## thanh_toan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoa_don_id | uuid |  |  | FK→hoa_don.id |  |
| so_tien | numeric |  |  |  |  |
| ngay | date |  | CURRENT_DATE |  |  |
| phuong_thuc | text | Y |  |  | `tien_mat` · `chuyen_khoan` |
| nguoi_thu | uuid | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## thanh_tuu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mon | text |  |  | PK |  |
| key | text |  |  | PK |  |
| ten | text |  |  |  |  |
| loai_chi_so | text |  |  |  | `diem_danh_du` · `btvn_dung_han_du` · `tu_luyen_cau_dung` · `thu_thach_ngay_pass` · `thu_thach_luot_full` · `et_ti_le_bai` · `mt_top_pct` · `btvn_ti_le_tb` · `mt_hon_moc` · `lap_lo` · `dua_thang_top_pct` · `giai_thuong` |
| tham_so | jsonb |  | '{}'::jsonb |  |  |
| mo_tu | date | Y |  |  |  |
| active | boolean |  | true |  |  |
| thu_tu | integer |  | 0 |  |  |

## thanh_tuu_bac

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK FK→thanh_tuu_loai.ma |  |
| bac | integer |  |  | PK |  |
| nguong | integer |  |  |  |  |
| exp | integer |  | 0 |  |  |
| xu | integer |  | 0 |  |  |

## thanh_tuu_dat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| ma | text |  |  | FK→thanh_tuu_bac.ma |  |
| bac | integer |  |  | FK→thanh_tuu_bac.bac |  |
| mua | text |  |  | FK→gami_mua.mua |  |
| mon | text |  |  |  |  |
| dat_at | timestamp with time zone |  |  |  |  |
| thang | text |  |  |  |  |
| exp | integer |  |  |  |  |
| xu | integer |  | 0 |  |  |
| chot_at | timestamp with time zone |  | now() |  |  |

## thanh_tuu_loai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| kieu | text |  |  |  | `thang` · `lien_tiep` · `tich_luy` · `mot_lan` |
| don_vi | text |  |  |  |  |
| gan_mon | boolean |  |  |  |  |
| an | boolean |  | false |  |  |
| san_sang | boolean |  | false |  |  |
| thu_tu | integer |  | 0 |  |  |

## the_gioi_an_tin

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| tin_khoa | text |  |  | PK |  |
| an | boolean |  |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## the_gioi_bai_khoe

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| tin_khoa | text |  |  |  |  |
| cau_ma | text | Y |  | FK→the_gioi_danh_muc.ma |  |
| dang_at | timestamp with time zone |  | now() |  |  |
| go_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## the_gioi_binh_luan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tin_khoa | text |  |  |  |  |
| hs_id | uuid |  |  | FK→hoc_sinh.id |  |
| noi_dung_ma | text | Y |  | FK→the_gioi_danh_muc.ma |  |
| an_at | timestamp with time zone | Y |  |  |  |
| go_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| noi_dung_tu_do | text | Y |  |  |  |

## the_gioi_bl_chan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hs_id | uuid |  |  | FK→hoc_sinh.id |  |
| tin_khoa | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| ly_do | text |  |  |  | `lien_ket` · `so_dien_thoai` · `tu_cam` |
| mau | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## the_gioi_cai_dat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| hien | text |  |  |  | `ten` · `ma` |
| updated_at | timestamp with time zone |  | now() |  |  |

## the_gioi_danh_muc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| loai | text |  |  |  | `icon` · `cau` · `sticker` |
| noi_dung | text |  |  |  |  |
| nhom | text[] |  | '{chung}'::text[] |  |  |
| thu_tu | integer |  | 0 |  |  |
| an_at | timestamp with time zone | Y |  |  |  |
| nhan | text | Y |  |  |  |

## the_gioi_khen

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tin_khoa | text |  |  |  |  |
| hs_id | uuid | Y |  | FK→hoc_sinh.id |  |
| ns_id | uuid | Y |  | FK→nhan_su.id |  |
| icon_ma | text | Y |  | FK→the_gioi_danh_muc.ma |  |
| cau_ma | text | Y |  | FK→the_gioi_danh_muc.ma |  |
| an_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## the_gioi_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| bang | text |  |  |  |  |
| actor | uuid | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |

## the_gioi_tin_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| khoa | text |  |  |  |  |
| tang | text | Y |  |  |  |
| nhom | text | Y |  |  |  |
| kieu | text | Y |  |  |  |
| hoc_sinh_id | uuid | Y |  |  |  |
| thanh_vien | uuid[] | Y |  |  |  |
| lop_id | uuid | Y |  |  |  |
| mon | text | Y |  |  |  |
| at | timestamp with time zone | Y |  |  |  |
| chi_tiet | jsonb | Y |  |  |  |

## the_gioi_tin_luu_moc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | integer |  |  | PK |  |
| tu | timestamp with time zone |  |  |  |  |
| tinh_luc | timestamp with time zone |  |  |  |  |

## thi_thu_anh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_lam_id | uuid |  |  | FK→bai_lam.id |  |
| bai_test_cau_id | uuid |  |  | FK→bai_test_cau.id |  |
| path | text |  |  |  |  |
| thu_tu | integer |  | 0 |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## thoi_khoa_bieu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| lop_id | uuid |  |  | FK→lop.id |  |
| thu | smallint |  |  |  |  |
| gio_bat_dau | time without time zone |  |  |  |  |
| gio_ket_thuc | time without time zone |  |  |  |  |
| phong | text | Y |  |  |  |
| hieu_luc_tu | date |  |  |  |  |
| hieu_luc_den | date | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## thong_bao_hs

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| doc_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## thong_bao_ph

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tieu_de | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| loai | text |  | 'chung'::text |  | `chung` · `lich` · `thi` · `nhac` |
| scope | text |  |  |  | `toan_bo` · `khoi` · `lop` · `ca_nhan` |
| khoi | text | Y |  |  |  |
| lop_id | uuid | Y |  | FK→lop.id |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| hieu_luc_tu | date | Y |  |  |  |
| hieu_luc_den | date | Y |  |  |  |
| created_by | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ref | text | Y |  |  |  |

## thu_thach_luot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bai_lam_id | uuid |  |  | PK FK→bai_lam.id |  |
| bai_test_id | uuid |  |  | FK→bai_test.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| ngay | date |  |  |  |  |
| so_cau | integer |  |  |  |  |
| so_dung | integer |  |  |  |  |
| pass | boolean |  |  |  |  |
| diem_goc | integer |  |  |  |  |
| diem | integer |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## tich_luy_chot_thang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ky | date |  |  | PK |  |
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| diem | integer |  |  |  |  |
| chuoi | integer |  |  |  |  |
| nguoi_chot | uuid |  |  | FK→nhan_su.id |  |
| chot_at | timestamp with time zone |  | now() |  |  |

## tinh_nang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| nhom | text |  |  |  | `hoc` · `choi` |
| thu_tu | smallint |  |  |  |  |
| mo_tu | date | Y |  |  |  |
| mo_ta | text | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## tinh_nang_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| ma | text |  |  |  |  |
| lop_id | uuid | Y |  |  |  |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |
| nguoi | uuid | Y |  |  |  |
| luc | timestamp with time zone |  | now() |  |  |

## tinh_nang_lop

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK FK→tinh_nang.ma |  |
| lop_id | uuid |  |  | PK FK→lop.id |  |
| mo | boolean |  |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## tinh_san_ban

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| so | text |  |  | FK→tinh_san_dang_ky.ma |  |
| khoa | text |  |  |  |  |
| at | timestamp with time zone |  | clock_timestamp() |  |  |
| id | bigint |  |  | PK |  |

## tinh_san_chay

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| so | text |  |  |  |  |
| bat_dau | timestamp with time zone |  | clock_timestamp() |  |  |
| ms | integer | Y |  |  |  |
| ket_qua | text | Y |  |  |  |
| loi | text | Y |  |  |  |

## tinh_san_dang_ky

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| lenh | text |  |  |  |  |
| chu_ky_phut | integer |  |  |  |  |
| gio_chay | integer[] | Y |  |  |  |
| uu_tien | integer |  |  |  |  |
| ngan_sach_giay | integer |  |  |  |  |
| bat | boolean |  | true |  |  |
| chay_gan_nhat | timestamp with time zone | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |

## tl_bdm_dem_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| khoi | text |  |  | PK |  |
| mon | text |  |  | PK |  |
| dem_db | jsonb |  |  |  |  |
| dem_cp | jsonb |  |  |  |  |
| tinh_at | timestamp with time zone |  | clock_timestamp() |  |  |

## tln_ai_cham_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| bai_lam_cau_id | uuid |  |  | FK→bai_lam_cau.id |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| ma_cau | text | Y |  |  |  |
| dap_an_key | text | Y |  |  |  |
| dap_an_hs | text | Y |  |  |  |
| equivalent | boolean | Y |  |  |  |
| reason | text | Y |  |  |  |
| model | text |  | 'deepseek-chat'::text |  |  |
| loi | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## toan_de_thi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('TD'::text \|\| lpad((nextval('toan_de_thi_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ten | text |  |  |  |  |
| nguon | text |  | 'le'::text |  | `bgd` · `so` · `cum_chuyen_mon` · `thi_thu` · `le` |
| ma_de | text | Y |  |  |  |
| nam | integer | Y |  |  |  |
| khoi | text |  |  |  | `10` · `11` · `12` |
| ten_de_goc | text | Y |  |  |  |
| thoi_gian_phut | integer | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| cau_truc | jsonb |  | '[]'::jsonb |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |

## toan_de_thi_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| de_id | text |  |  | FK→toan_de_thi.id |  |
| thu_tu | integer |  |  |  |  |
| phan | text |  |  |  | `I` · `II` · `III` · `IV` |
| ma_cau_dai | text | Y |  | FK→dai_cau_hoi.ma_cau |  |
| ma_cau_hgt | text | Y |  | FK→hgt_cau_hoi.ma_cau |  |
| diem | numeric | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## troly_bao_cao_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| bo | text |  |  | PK |  |
| ngay | date |  |  | PK |  |
| so_ngay | integer |  |  | PK |  |
| ket_qua | jsonb |  |  |  |  |
| tinh_luc | timestamp with time zone |  | now() |  |  |
| tinh_boi | uuid | Y |  | FK→nhan_su.id |  |
| tinh_mat_ms | integer |  |  |  |  |
| so_lan_tinh | integer |  | 1 |  |  |

## troly_hoi_dap

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| phien | uuid |  |  |  |  |
| cau_hoi | text |  |  |  |  |
| boi_canh | jsonb |  |  |  |  |
| lich_su | jsonb |  | '[]'::jsonb |  |  |
| trang_thai | text |  | 'pending'::text |  | `pending` · `processing` · `done` · `failed` |
| so_lan | integer |  | 0 |  |  |
| tra_loi | text | Y |  |  |  |
| usage | jsonb | Y |  |  |  |
| model | text | Y |  |  |  |
| error | text | Y |  |  |  |
| nguoi | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| done_at | timestamp with time zone | Y |  |  |  |
| cong_cu | text | Y |  |  |  |
| tham_so | jsonb | Y |  |  |  |
| buoc | jsonb | Y |  |  |  |

## troly_nhan_dinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| quyet_dinh | text |  |  |  | `lam` · `huy` · `gac` |
| gac_den | date | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| nguoi | uuid | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## troly_ra_soat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| tab | text |  |  |  | `diemdanh` · `ingame` · `danhgia` · `et` · `btvn` · `mt` · `viec` |
| ket_luan | text |  |  |  | `lam` · `huy` · `gac` |
| ghi_chu | text | Y |  |  |  |
| nguoi | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| ket_luan_goc | text | Y |  |  |  |
| gac_den | date | Y |  |  |  |

## troly_tuan_so_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| tuan | date |  |  | PK |  |
| so | jsonb |  |  |  |  |
| tinh_luc | timestamp with time zone |  | now() |  |  |
| tinh_mat_ms | integer |  |  |  |  |

## truong_hoc_dm

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| cap | text[] |  | '{}'::text[] |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## tsa_ban_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  | ('TS'::text \|\| lpad((nextval('tsa_dang_seq'::regclass))::text, 8, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ma_chu_de | text |  |  |  |  |
| ten_chu_de | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ten_chuyen_de | text |  |  |  |  |
| ten_dang | text |  |  |  |  |
| muc_do | smallint |  |  |  |  |
| bac_toi_thieu | text |  |  | FK→lop_bac.ma |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| file_goc | text | Y |  |  |  |
| thu_tu | smallint | Y |  |  |  |

## tsa_cau_form_tn

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→tsa_cau_hoi.ma_cau |  |
| lua_chon | jsonb |  |  |  |  |
| dap_an | text |  |  |  | `A` · `B` · `C` · `D` |
| key_gia_tri | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| sinh_at | timestamp with time zone |  | now() |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| sua_truoc_duyet | boolean |  | false |  |  |
| tu_choi_ly_do | text | Y |  |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## tsa_cau_hoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('TC'::text \|\| lpad((nextval('tsa_cau_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| dang_chinh | text |  |  | FK→tsa_ban_do.ma_dang |  |
| loai_cau | text |  |  |  | `trac_nghiem` · `dung_sai` · `tra_loi_ngan` · `tu_luan` · `keo_tha` |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| nguon | text |  | 'le'::text |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| parent_ma_cau | text | Y |  | FK→tsa_cau_hoi.ma_cau |  |
| clone_method | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| ma_cum | text | Y |  | FK→tsa_cum_bai.ma_cum |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| giai_method | text | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| dap_an_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| ai_de_xuat_at | timestamp with time zone | Y |  |  |  |
| kiem_may | text | Y |  |  | `khop` · `nghi` · `khong_kiem_duoc` |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| kiem_may_boi | text | Y |  |  | `mcq-auto` · `claude_code` · `nguoi` |
| kiem_may_ghi | text | Y |  |  |  |
| duyet_nguon | text | Y |  |  | `nguoi` · `may` · `ai` |
| dang_ai_de_xuat | text | Y |  |  |  |
| kiem_may_lo | uuid | Y |  | FK→kho_kiem_lo.id |  |
| kho_chuan | boolean | Y | _kho_cau_chuan(da_duyet, kiem_may, created_at, giai_method) |  |  |
| ten_de_goc | text | Y |  |  |  |
| phan_tai_lieu | text | Y |  |  | `vi_du` · `ren_luyen` · `bai_tap` |
| so_cau_goc | smallint | Y |  |  |  |

## tsa_cau_hoi_yeu_cau_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→tsa_cau_hoi.ma_cau |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| nguoi_giai | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'cho_claude'::text |  | `cho_claude` · `da_xong` · `dang_giai` · `cho_duyet` · `can_sua` · `da_duyet` · `da_tra` · `qua_han` · `tu_choi_3` · `cho_claude` · `da_xong` |
| han_at | timestamp with time zone | Y |  |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y |  |  |  |
| loi_giai_nhap | text | Y |  |  |  |
| anh_nhap | text | Y |  |  |  |
| dap_an_nhap | text | Y |  |  |  |
| tu_choi_lan | integer |  | 0 |  |  |
| ly_do_tu_choi | text | Y |  |  |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| so_ky_tu | integer | Y |  |  |  |
| so_cong_thuc | integer | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| che_do | text |  | 'giai'::text |  | `giai` · `hoan_thien` |
| y_nhap | jsonb | Y |  |  |  |

## tsa_chuyen_de_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_chuyen_de | text |  |  | PK |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| khong_can | boolean |  | false |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |

## tsa_cum_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  | ('TCUM'::text \|\| lpad((nextval('tsa_cum_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ma_dang | text |  |  | FK→tsa_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| thu_tu | smallint |  | 1 |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## tsa_cum_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  |  | PK FK→tsa_cum_bai.ma_cum |  |
| tien_de_ma_cum | text |  |  | PK FK→tsa_cum_bai.ma_cum |  |

## tsa_dang_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→tsa_ban_do.ma_dang |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |

## tsa_dang_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→tsa_ban_do.ma_dang |  |
| tien_de_ma_dang | text |  |  | PK FK→tsa_ban_do.ma_dang |  |

## tsa_mcq_rule

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| vi_du | text | Y |  |  |  |
| nhom | text |  |  |  | `khai_niem` · `tinh` |
| ap_dung | text[] |  | '{}'::text[] |  |  |
| du_phong | boolean |  | false |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## tu_cam

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| mau | text |  |  | PK |  |
| cach | text |  |  |  | `tu_co_dau` · `tu_khong_dau` · `dinh` |
| nhom | text |  |  |  | `tuc_tiu` · `xuc_pham` · `nguoi_lon` · `tieng_anh` |
| bat | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## tu_luyen_dang_lan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| hoc_sinh_id | uuid |  |  | FK→hoc_sinh.id |  |
| mon | text |  |  |  |  |
| ma_dang | text |  |  |  |  |
| lan_thu | integer |  |  |  |  |
| ma_cau | text |  |  |  |  |
| bai_test_id | uuid |  |  | FK→bai_test.id |  |
| tao_at | timestamp with time zone |  | now() |  |  |
| ma_dang_cu | text | Y |  |  |  |

## tu_luyen_so_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ban_do | text |  |  | PK |  |
| ma_dang | text |  |  | PK |  |
| khoi | text |  |  |  |  |
| tong_cau | integer |  |  |  |  |
| tinh_at | timestamp with time zone |  | now() |  |  |

## tuyen_sinh_nhan_bao

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |

## ung_vien

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_uv | text | Y |  |  |  |
| ho_ten_hs | text |  |  |  |  |
| ho_ten_ph | text | Y |  |  |  |
| sdt_ph | text | Y |  |  |  |
| khoi | text | Y |  |  |  |
| mon | text |  | 'Toán'::text |  |  |
| nguon | text | Y |  |  |  |
| level | text |  | 'L5'::text |  | `L5` · `L6` · `L7` |
| trang_thai | text |  | 'dang_chay'::text |  | `dang_chay` · `loai` · `da_convert` |
| ly_do_loai | text | Y |  |  |  |
| diem_test | numeric | Y |  |  |  |
| lop_du_kien_id | uuid | Y |  | FK→lop.id |  |
| ngay_hoc_thu | date | Y |  |  |  |
| ghi_chu | text | Y |  |  |  |
| hoc_sinh_id | uuid | Y |  | FK→hoc_sinh.id |  |
| created_by | uuid | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| ngay_sinh | date | Y |  |  |  |
| gioi_tinh | text | Y |  |  |  |
| dia_chi | text | Y |  |  |  |
| truong_hoc | text | Y |  |  |  |
| email_ph | text | Y |  |  |  |
| phu_huynh_id | uuid | Y |  | FK→phu_huynh.id |  |
| hoc_sinh_goc_id | uuid | Y |  | FK→hoc_sinh.id |  |
| can_bo_tro_duoi | boolean |  | false |  |  |

## ung_vien_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ung_vien_id | uuid | Y |  |  |  |
| hanh_dong | text |  |  |  |  |
| truoc | jsonb | Y |  |  |  |
| sau | jsonb |  |  |  |  |
| actor | uuid | Y |  |  |  |
| ts | timestamp with time zone |  | now() |  |  |

## ung_vien_viec

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ung_vien_id | uuid |  |  | FK→ung_vien.id |  |
| viec_key | text |  |  |  |  |
| xong_at | timestamp with time zone |  | now() |  |  |
| nguoi_xong | uuid | Y |  |  |  |

## vai_tro

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## vai_tro_chuc_nang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| vai_tro_id | uuid |  |  | PK FK→vai_tro.id |  |
| chuc_nang | text |  |  | PK |  |
| chi_xem | boolean |  | false |  |  |

## vatly_ban_do

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  | ('LG'::text \|\| lpad((nextval('vatly_dang_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ma_chu_de | text |  |  |  |  |
| ten_chu_de | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ten_chuyen_de | text |  |  |  |  |
| ten_dang | text |  |  |  |  |
| muc_do | smallint |  |  |  |  |
| bac_toi_thieu | text |  |  | FK→lop_bac.ma |  |
| created_at | timestamp with time zone |  | now() |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| gop_vao | text | Y |  |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_cau_thieu_dang

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→vatly_cau_hoi.ma_cau |  |
| ly_do | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| chu_de_id | text | Y |  | FK→vatly_bdm_chu_de.id |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_chu_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('LCD'::text \|\| lpad((nextval('vatly_bdm_chu_de_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| khoi | text |  |  |  |  |
| ten | text |  |  |  |  |
| thu_tu | integer | Y |  |  |  |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| nhanh | text | Y |  |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_chuyen_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('LCH'::text \|\| lpad((nextval('vatly_bdm_chuyen_de_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_dang_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('LDB'::text \|\| lpad((nextval('vatly_bdm_dang_bai_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| nhom_id | text |  |  | FK→vatly_bdm_nhom.id |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| vi_du | text |  | ''::text |  |  |
| vi_du_file_url | text | Y |  |  |  |
| vi_du_ten_file | text | Y |  |  |  |
| ly_thuyet | text |  | ''::text |  |  |
| ly_thuyet_file_url | text | Y |  |  |  |
| ly_thuyet_ten_file | text | Y |  |  |  |
| thu_tu | integer | Y |  |  |  |
| muc_do | smallint | Y |  |  |  |
| bac_toi_thieu | text | Y |  |  | `S` · `A` · `B` · `C` · `D` |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→vatly_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→vatly_bdm_dang_bai.id |  |
| chac | text |  | 'vua'::text |  | `cao` · `vua` |
| ly_do | text |  | ''::text |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |
| dang_bai_id_2 | text | Y |  |  |  |
| ly_do_2 | text | Y |  |  |  |

## vatly_bdm_gan_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→vatly_cau_hoi.ma_cau |  |
| dang_bai_id | text |  |  | FK→vatly_bdm_dang_bai.id |  |
| nguon | text |  |  |  | `nguoi` · `ai` · `cum` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_kiem_mau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  |  | PK FK→vatly_cau_hoi.ma_cau |  |
| dang_bai_ai_id | text |  |  | FK→vatly_bdm_dang_bai.id |  |
| ket_qua | text |  |  |  | `giu` · `doi` |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_log

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('vatly_bdm_log_id_seq2'::regclass) | PK |  |
| bang | text |  |  |  |  |
| khoa | text | Y |  |  |  |
| hanh_dong | text |  |  |  | `them` · `sua` · `xoa` |
| cu | jsonb | Y |  |  |  |
| moi | jsonb | Y |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_nhom

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | text |  | ('LNB'::text \|\| lpad((nextval('vatly_bdm_nhom_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| chu_de_id | text |  |  | FK→vatly_bdm_o.chu_de_id |  |
| chuyen_de_id | text |  |  | FK→vatly_bdm_o.chuyen_de_id |  |
| ten | text |  |  |  |  |
| mo_ta | text |  | ''::text |  |  |
| ly_thuyet | text |  | ''::text |  |  |
| ly_thuyet_file_url | text | Y |  |  |  |
| ly_thuyet_ten_file | text | Y |  |  |  |
| thu_tu | integer | Y |  |  |  |
| ma_cu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_nhom_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhom_id | text |  |  | PK FK→vatly_bdm_nhom.id |  |
| tien_de_nhom_id | text |  |  | PK FK→vatly_bdm_nhom.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_o

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| chu_de_id | text |  |  | PK FK→vatly_bdm_chu_de.id |  |
| chuyen_de_id | text |  |  | PK FK→vatly_bdm_chuyen_de.id |  |
| thu_tu | integer | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_bdm_tu_choi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  | nextval('vatly_bdm_tu_choi_id_seq2'::regclass) | PK |  |
| ma_cau | text |  |  |  |  |
| dang_bai_ai_id | text | Y |  |  |  |
| hang | text |  |  |  |  |
| kho_rac | boolean |  | false |  |  |
| ly_do | text |  |  |  |  |
| actor | uuid | Y | jwt_uid() |  |  |
| at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_cau_form_tn

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→vatly_cau_hoi.ma_cau |  |
| lua_chon | jsonb |  |  |  |  |
| dap_an | text |  |  |  | `A` · `B` · `C` · `D` |
| key_gia_tri | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| sinh_at | timestamp with time zone |  | now() |  |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| sua_truoc_duyet | boolean |  | false |  |  |
| tu_choi_ly_do | text | Y |  |  |  |
| tu_choi_boi | uuid | Y |  | FK→nhan_su.id |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_cau_hoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cau | text |  | ('LC'::text \|\| lpad((nextval('vatly_cau_seq'::regclass))::text, 6, '0'::text)) | PK |  |
| dang_chinh | text |  |  | FK→vatly_ban_do.ma_dang |  |
| loai_cau | text |  |  |  |  |
| noi_dung | text |  |  |  |  |
| lua_chon | jsonb | Y |  |  |  |
| menh_de | jsonb | Y |  |  |  |
| dap_an | text | Y |  |  |  |
| loi_giai | text | Y |  |  |  |
| anh_de | text | Y |  |  |  |
| anh_dap_an | text | Y |  |  |  |
| nguon | text |  | 'le'::text |  |  |
| nguon_giai | text |  | 'nguoi'::text |  |  |
| parent_ma_cau | text | Y |  | FK→vatly_cau_hoi.ma_cau |  |
| clone_method | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xoa_at | timestamp with time zone | Y |  |  |  |
| ma_cum | text | Y |  | FK→vatly_cum_bai.ma_cum |  |
| da_duyet | boolean |  | false |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| giai_method | text | Y |  |  |  |
| loi_giai_ai | text | Y |  |  |  |
| dap_an_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| ai_de_xuat_at | timestamp with time zone | Y |  |  |  |
| kiem_may | text | Y |  |  | `khop` · `nghi` · `khong_kiem_duoc` |
| kiem_may_at | timestamp with time zone | Y |  |  |  |
| kiem_may_boi | text | Y |  |  | `mcq-auto` · `claude_code` · `nguoi` |
| kiem_may_ghi | text | Y |  |  |  |
| duyet_nguon | text | Y |  |  | `nguoi` · `may` · `ai` |
| dang_ai_de_xuat | text | Y |  |  |  |
| kiem_may_lo | uuid | Y |  | FK→kho_kiem_lo.id |  |
| kho_chuan | boolean | Y | _kho_cau_chuan(da_duyet, kiem_may, created_at, giai_method) |  |  |
| ten_de_goc | text | Y |  |  |  |
| muc_cau | smallint | Y |  |  |  |
| nguon_loai | text | Y |  |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_cau_hoi_yeu_cau_giai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| ma_cau | text |  |  | FK→vatly_cau_hoi.ma_cau |  |
| ghi_chu | text | Y |  |  |  |
| nguoi_yeu_cau | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| xu_ly_at | timestamp with time zone | Y |  |  |  |
| nguoi_giai | uuid | Y |  | FK→nhan_su.id |  |
| trang_thai | text |  | 'cho_claude'::text |  | `cho_claude` · `da_xong` · `dang_giai` · `cho_duyet` · `can_sua` · `da_duyet` · `da_tra` · `qua_han` · `tu_choi_3` · `cho_claude` · `da_xong` |
| han_at | timestamp with time zone | Y |  |  |  |
| nop_at | timestamp with time zone | Y |  |  |  |
| cap_nhat_at | timestamp with time zone | Y |  |  |  |
| loi_giai_nhap | text | Y |  |  |  |
| anh_nhap | text | Y |  |  |  |
| dap_an_nhap | text | Y |  |  |  |
| tu_choi_lan | integer |  | 0 |  |  |
| ly_do_tu_choi | text | Y |  |  |  |
| tu_choi_at | timestamp with time zone | Y |  |  |  |
| duyet_boi | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| so_ky_tu | integer | Y | length(COALESCE(loi_giai_nhap, ''::text)) |  |  |
| so_cong_thuc | integer | Y | ((length(COALESCE(loi_giai_nhap, ''::text)) - length(replace(COALESCE(loi_giai_nhap, ''::text), '$'::text, ''::text))) / 2) |  |  |
| loi_giai_ai | text | Y |  |  |  |
| ai_model | text | Y |  |  |  |
| che_do | text |  | 'giai'::text |  | `giai` · `hoan_thien` |
| y_nhap | jsonb | Y |  |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_chuyen_de_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_chuyen_de | text |  |  | PK |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| khong_can | boolean |  | false |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_cum_bai

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  | ('LCUM'::text \|\| lpad((nextval('vatly_cum_seq'::regclass))::text, 5, '0'::text)) | PK |  |
| ma_dang | text |  |  | FK→vatly_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| thu_tu | smallint |  | 1 |  |  |
| ghi_chu | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_cum_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_cum | text |  |  | PK FK→vatly_cum_bai.ma_cum |  |
| tien_de_ma_cum | text |  |  | PK FK→vatly_cum_bai.ma_cum |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_dang_ly_thuyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→vatly_ban_do.ma_dang |  |
| noi_dung | text |  | ''::text |  |  |
| file_url | text | Y |  |  |  |
| ten_file | text | Y |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_dang_tien_de

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma_dang | text |  |  | PK FK→vatly_ban_do.ma_dang |  |
| tien_de_ma_dang | text |  |  | PK FK→vatly_ban_do.ma_dang |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_de_xuat

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| loai | text |  |  |  | `dang_moi` · `cum_moi` · `trao_doi` |
| khoi | text |  |  |  |  |
| ma_chuyen_de | text |  |  |  |  |
| ma_dang | text | Y |  | FK→vatly_ban_do.ma_dang |  |
| ten | text | Y |  |  |  |
| mo_ta_ngan | text | Y |  |  |  |
| dang_gan_nhat | text | Y |  | FK→vatly_ban_do.ma_dang |  |
| ly_do | text |  |  |  |  |
| lo | text |  |  |  |  |
| nguon | text |  | 'ai'::text |  | `ai` · `nguoi` |
| ai_model | text | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_de_xuat_cau

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| de_xuat_id | uuid |  |  | PK FK→vatly_de_xuat.id |  |
| ma_cau | text |  |  | PK FK→vatly_cau_hoi.ma_cau |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_de_xuat_quyet_dinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| de_xuat_id | uuid |  |  | PK FK→vatly_de_xuat.id |  |
| hanh_dong | text |  |  |  | `nhan` · `nhan_co_sua` · `gop` · `bac` · `tra_loi` |
| ket_qua_ma_dang | text | Y |  | FK→vatly_ban_do.ma_dang |  |
| ket_qua_ma_cum | text | Y |  | FK→vatly_cum_bai.ma_cum |  |
| tra_loi | text | Y |  |  |  |
| so_cau_doi | integer |  | 0 |  |  |
| nguoi | uuid |  |  | FK→nhan_su.id |  |
| quyet_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vatly_mcq_rule

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK |  |
| ten | text |  |  |  |  |
| mo_ta | text |  |  |  |  |
| vi_du | text | Y |  |  |  |
| nhom | text |  |  |  | `khai_niem` · `tinh` |
| ap_dung | text[] |  | '{}'::text[] |  |  |
| du_phong | boolean |  | false |  |  |
| active | boolean |  | true |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| kho | text |  | 'vatly'::text |  |  |

## vh_ops_task

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| tkb_id | uuid |  |  | FK→thoi_khoa_bieu.id |  |
| ngay | date |  |  |  |  |
| tab | text |  |  |  | `report` · `tan` |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| anh_url | text | Y |  |  |  |
| dong_at | timestamp with time zone | Y |  |  |  |
| chat_luong | numeric |  | 100 |  |  |
| nguoi_duyet | uuid | Y |  | FK→nhan_su.id |  |
| duyet_at | timestamp with time zone | Y |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |

## vi_tri

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| team_id | uuid |  |  | FK→team.id |  |
| ten | text | Y |  |  |  |
| cap | text |  | 'thanh_vien'::text |  | `truong` · `pho` · `thanh_vien` |
| cha_id | uuid | Y |  | FK→vi_tri.id |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| created_at | timestamp with time zone |  | now() |  |  |
| vai_tro_id | uuid | Y |  | FK→vai_tro.id |  |
| mon | text | Y |  |  |  |
| chi_xem | boolean |  | false |  |  |
| tk_tu_dong | boolean |  | false |  |  |

## viec_lh_luu

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| nhan_su_id | uuid |  |  | PK |  |
| buoi_id | uuid |  |  | PK |  |
| lop_id | uuid | Y |  |  |  |
| ten_lop | text | Y |  |  |  |
| ngay | date |  |  |  |  |
| vai | text |  |  | PK |  |
| tab | text |  |  | PK |  |
| dong_at | timestamp with time zone | Y |  |  |  |
| han | timestamp with time zone | Y |  |  |  |
| et_online | boolean | Y |  |  |  |
| ref_key | text | Y |  |  |  |

## viec_lh_luu_moc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | integer |  |  | PK |  |
| tu | date |  |  |  |  |
| den | date |  |  |  |  |
| tinh_at | timestamp with time zone |  |  |  |  |
| so_dong | integer |  |  |  |  |

## viec_phu_trach_snap

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| buoi_id | uuid |  |  | PK FK→buoi_hoc.id |  |
| tab | text |  |  | PK | `ingame` · `et` · `btvn` · `danhgia` · `mt` |
| nhan_su_id | uuid |  |  | PK FK→nhan_su.id |  |
| han | timestamp with time zone |  |  |  |  |
| nguon | text |  |  |  | `nhat_ky_phan_cong` · `so_do_luc_chup` |
| chup_at | timestamp with time zone |  | now() |  |  |

## viec_van_hanh_duyet

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| buoi_hoc_id | uuid |  |  | FK→buoi_hoc.id |  |
| tab | text |  |  |  | `danhgia` · `ingame` · `et` · `btvn` · `mt` |
| nhan_su_id | uuid |  |  | FK→nhan_su.id |  |
| chat_luong | numeric |  | 100 |  |  |
| nguoi_duyet | uuid |  |  | FK→nhan_su.id |  |
| ghi_chu | text | Y |  |  |  |
| duyet_at | timestamp with time zone |  | now() |  |  |
| tien_do | numeric |  | 100 |  |  |
| tien_do_de_xuat | numeric |  | 100 |  |  |
| tien_do_ly_do | text | Y |  |  |  |
| hieu_suat | numeric | Y |  |  |  |

## xu_thanh_phan

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| hoc_sinh_id | uuid |  |  | PK FK→hoc_sinh.id |  |
| mon | text |  |  | PK |  |
| thang | text |  |  | PK |  |
| nguon | text |  |  | PK | `et` · `btvn` · `tren_lop` · `tham_du` · `khac` · `nhiem_vu` · `vong_quay` · `thanh_tuu` |
| exp | integer |  |  |  |  |
| xu | integer |  |  |  |  |
| cap_nhat_at | timestamp with time zone |  | now() |  |  |

## zl_bo_sot

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| group_id | text |  |  | PK FK→zl_tin.group_id |  |
| msg_id | text |  |  | PK FK→zl_tin.msg_id |  |
| at | timestamp with time zone |  | now() |  |  |

## zl_canh_bao

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| luot_id | uuid |  |  | FK→zl_luot_doc.id |  |
| group_id | text |  |  | FK→zl_tin.group_id |  |
| msg_id | text |  |  | FK→zl_tin.msg_id |  |
| loai | text |  |  |  | `hoi_chung` · `phan_nan` · `muon_nghi` · `hoc_phi` · `xin_nghi` · `doi_lich` · `khac` |
| muc | text |  |  |  | `cao` · `vua` · `thap` |
| can_tra_loi | boolean |  |  |  |  |
| tom_tat | text |  |  |  |  |
| goi_y | text | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## zl_danh_gia

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| canh_bao_id | uuid |  |  | PK FK→zl_canh_bao.id |  |
| dung | boolean |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## zl_danh_tinh

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| uid | text |  |  | PK FK→zl_nguoi.uid |  |
| vai | text |  |  |  | `phu_huynh` · `nhan_su` · `hoc_sinh` · `khac` |
| phu_huynh_id | uuid | Y |  | FK→phu_huynh.id |  |
| nhan_su_id | uuid | Y |  | FK→nhan_su.id |  |
| xac_nhan_at | timestamp with time zone |  | now() |  |  |

## zl_luot_doc

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | uuid |  | gen_random_uuid() | PK |  |
| group_id | text |  |  | FK→zl_nhom.group_id |  |
| tu_stt | bigint |  |  |  |  |
| den_stt | bigint |  |  |  |  |
| model | text |  |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## zl_may

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| ma | text |  |  | PK | `nghe` · `doc` |
| trang_thai | text |  |  |  | `chay` · `mat_ket_noi` · `can_dang_nhap` · `loi` |
| ghi_chu | text | Y |  |  |  |
| alive_at | timestamp with time zone |  | now() |  |  |

## zl_nguoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| uid | text |  |  | PK |  |
| ten_hien_thi | text |  |  |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## zl_nhom

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| group_id | text |  |  | PK |  |
| ten | text |  |  |  |  |
| so_thanh_vien | integer | Y |  |  |  |
| theo_doi | boolean |  | false |  |  |
| created_at | timestamp with time zone |  | now() |  |  |
| updated_at | timestamp with time zone |  | now() |  |  |

## zl_su_co

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| id | bigint |  |  | PK |  |
| ma | text |  |  |  | `nghe` · `doc` |
| trang_thai | text |  |  |  |  |
| ghi_chu | text | Y |  |  |  |
| at | timestamp with time zone |  | now() |  |  |

## zl_tin

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| group_id | text |  |  | PK FK→zl_nhom.group_id |  |
| msg_id | text |  |  | PK |  |
| stt | bigint |  |  |  |  |
| uid | text |  |  | FK→zl_nguoi.uid |  |
| loai | text |  |  |  |  |
| noi_dung | text | Y |  |  |  |
| co_tep | boolean |  | false |  |  |
| tra_loi_msg | text | Y |  |  |  |
| gui_at | timestamp with time zone |  |  |  |  |
| ghi_at | timestamp with time zone |  | now() |  |  |

## zl_tin_thu_hoi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| group_id | text |  |  | PK |  |
| msg_id | text |  |  | PK |  |
| at | timestamp with time zone |  | now() |  |  |

## zl_tra_loi

| cột | kiểu | null | default | khóa | giá trị hợp lệ |
|---|---|---|---|---|---|
| canh_bao_id | uuid |  |  | PK FK→zl_canh_bao.id |  |
| group_id | text |  |  | FK→zl_tin.group_id |  |
| msg_id | text |  |  | FK→zl_tin.msg_id |  |
| at | timestamp with time zone |  | now() |  |  |

## Views

> BỀ MẶT trợ lý AI đọc. Đổi cột ở đây = ĐỔI HỢP ĐỒNG ⇒ phải sửa prompt kèm.

### bdm_ban_do

| cột | kiểu |
|---|---|
| ma_dang | text |
| khoi | text |
| ma_chu_de | text |
| ten_chu_de | text |
| ma_chuyen_de | text |
| ten_chuyen_de | text |
| ten_dang | text |
| muc_do | smallint |
| created_at | timestamp with time zone |
| bac_toi_thieu | text |
| mo_ta_ngan | text |
| xoa_at | timestamp with time zone |
| gop_vao | text |
| ma_nhom | text |
| ten_nhom | text |
| thu_tu_chu_de | integer |
| thu_tu_chuyen_de | integer |
| thu_tu_nhom | integer |
| thu_tu_dang | integer |
| nhanh_bdm | text |

```sql
SELECT db.id AS ma_dang,
    cd.khoi,
    cd.id AS ma_chu_de,
    cd.ten AS ten_chu_de,
    ch.id AS ma_chuyen_de,
    ch.ten AS ten_chuyen_de,
    db.ten AS ten_dang,
    db.muc_do,
    db.created_at,
    db.bac_toi_thieu,
    db.mo_ta AS mo_ta_ngan,
    NULL::timestamp with time zone AS xoa_at,
    NULL::text AS gop_vao,
    n.id AS ma_nhom,
    n.ten AS ten_nhom,
    cd.thu_tu AS thu_tu_chu_de,
    o.thu_tu AS thu_tu_chuyen_de,
    n.thu_tu AS thu_tu_nhom,
    db.thu_tu AS thu_tu_dang,
    cd.nhanh AS nhanh_bdm
   FROM dai_bdm_dang_bai db
     JOIN dai_bdm_nhom n ON n.id = db.nhom_id
     JOIN dai_bdm_chu_de cd ON cd.id = n.chu_de_id
     LEFT JOIN dai_bdm_chuyen_de ch ON ch.id = n.chuyen_de_id
     LEFT JOIN dai_bdm_o o ON o.chu_de_id = n.chu_de_id AND o.chuyen_de_id = n.chuyen_de_id
  WHERE cd.nhanh = ANY (ARRAY['toan'::text, 'hgt'::text]);
```

### bdm_ban_do_hgt

| cột | kiểu |
|---|---|
| ma_dang | text |
| khoi | text |
| ma_chu_de | text |
| ten_chu_de | text |
| ma_chuyen_de | text |
| ten_chuyen_de | text |
| ten_dang | text |
| muc_do | smallint |
| created_at | timestamp with time zone |
| bac_toi_thieu | text |
| mo_ta_ngan | text |
| xoa_at | timestamp with time zone |
| gop_vao | text |
| ma_nhom | text |
| ten_nhom | text |
| thu_tu_chu_de | integer |
| thu_tu_chuyen_de | integer |
| thu_tu_nhom | integer |
| thu_tu_dang | integer |
| nhanh_bdm | text |

```sql
SELECT ma_dang,
    khoi,
    ma_chu_de,
    ten_chu_de,
    ma_chuyen_de,
    ten_chuyen_de,
    ten_dang,
    muc_do,
    created_at,
    bac_toi_thieu,
    mo_ta_ngan,
    xoa_at,
    gop_vao,
    ma_nhom,
    ten_nhom,
    thu_tu_chu_de,
    thu_tu_chuyen_de,
    thu_tu_nhom,
    thu_tu_dang,
    nhanh_bdm
   FROM bdm_ban_do
  WHERE nhanh_bdm = 'hgt'::text;
```

### bdm_ban_do_toan

| cột | kiểu |
|---|---|
| ma_dang | text |
| khoi | text |
| ma_chu_de | text |
| ten_chu_de | text |
| ma_chuyen_de | text |
| ten_chuyen_de | text |
| ten_dang | text |
| muc_do | smallint |
| created_at | timestamp with time zone |
| bac_toi_thieu | text |
| mo_ta_ngan | text |
| xoa_at | timestamp with time zone |
| gop_vao | text |
| ma_nhom | text |
| ten_nhom | text |
| thu_tu_chu_de | integer |
| thu_tu_chuyen_de | integer |
| thu_tu_nhom | integer |
| thu_tu_dang | integer |
| nhanh_bdm | text |

```sql
SELECT ma_dang,
    khoi,
    ma_chu_de,
    ten_chu_de,
    ma_chuyen_de,
    ten_chuyen_de,
    ten_dang,
    muc_do,
    created_at,
    bac_toi_thieu,
    mo_ta_ngan,
    xoa_at,
    gop_vao,
    ma_nhom,
    ten_nhom,
    thu_tu_chu_de,
    thu_tu_chuyen_de,
    thu_tu_nhom,
    thu_tu_dang,
    nhanh_bdm
   FROM bdm_ban_do
  WHERE nhanh_bdm = 'toan'::text;
```

### bdm_cau_dang

| cột | kiểu |
|---|---|
| ma_cau | text |
| kho | text |
| dang_bai_id | text |
| nguon | text |

```sql
SELECT ma_cau,
    kho,
    dang_bai_id,
    nguon
   FROM kho_cau_dang t
  WHERE kho = ANY (ARRAY['dai'::text, 'hgt'::text]);
```

### bdm_cau_form_tn

| cột | kiểu |
|---|---|
| id | uuid |
| ma_cau | text |
| lua_chon | jsonb |
| dap_an | text |
| key_gia_tri | text |
| nguon | text |
| ai_model | text |
| sinh_at | timestamp with time zone |
| da_duyet | boolean |
| duyet_boi | uuid |
| duyet_at | timestamp with time zone |
| sua_truoc_duyet | boolean |
| tu_choi_ly_do | text |
| tu_choi_boi | uuid |
| xoa_at | timestamp with time zone |
| updated_at | timestamp with time zone |

```sql
SELECT dai_cau_form_tn.id,
    dai_cau_form_tn.ma_cau,
    dai_cau_form_tn.lua_chon,
    dai_cau_form_tn.dap_an,
    dai_cau_form_tn.key_gia_tri,
    dai_cau_form_tn.nguon,
    dai_cau_form_tn.ai_model,
    dai_cau_form_tn.sinh_at,
    dai_cau_form_tn.da_duyet,
    dai_cau_form_tn.duyet_boi,
    dai_cau_form_tn.duyet_at,
    dai_cau_form_tn.sua_truoc_duyet,
    dai_cau_form_tn.tu_choi_ly_do,
    dai_cau_form_tn.tu_choi_boi,
    dai_cau_form_tn.xoa_at,
    dai_cau_form_tn.updated_at
   FROM dai_cau_form_tn
UNION ALL
 SELECT hgt_cau_form_tn.id,
    hgt_cau_form_tn.ma_cau,
    hgt_cau_form_tn.lua_chon,
    hgt_cau_form_tn.dap_an,
    hgt_cau_form_tn.key_gia_tri,
    hgt_cau_form_tn.nguon,
    hgt_cau_form_tn.ai_model,
    hgt_cau_form_tn.sinh_at,
    hgt_cau_form_tn.da_duyet,
    hgt_cau_form_tn.duyet_boi,
    hgt_cau_form_tn.duyet_at,
    hgt_cau_form_tn.sua_truoc_duyet,
    hgt_cau_form_tn.tu_choi_ly_do,
    hgt_cau_form_tn.tu_choi_boi,
    hgt_cau_form_tn.xoa_at,
    hgt_cau_form_tn.updated_at
   FROM hgt_cau_form_tn;
```

### bdm_cau_hoi

| cột | kiểu |
|---|---|
| ma_cau | text |
| dang_chinh | text |
| loai_cau | text |
| noi_dung | text |
| lua_chon | jsonb |
| menh_de | jsonb |
| dap_an | text |
| loi_giai | text |
| anh_de | text |
| anh_dap_an | text |
| nguon | text |
| nguon_giai | text |
| parent_ma_cau | text |
| clone_method | text |
| created_at | timestamp with time zone |
| xoa_at | timestamp with time zone |
| ma_cum | text |
| da_duyet | boolean |
| duyet_boi | uuid |
| duyet_at | timestamp with time zone |
| giai_method | text |
| loi_giai_ai | text |
| dap_an_ai | text |
| ai_model | text |
| ai_de_xuat_at | timestamp with time zone |
| kiem_may | text |
| kiem_may_at | timestamp with time zone |
| kiem_may_boi | text |
| kiem_may_ghi | text |
| duyet_nguon | text |
| dang_ai_de_xuat | text |
| kiem_may_lo | uuid |
| kho_chuan | boolean |
| ten_de_goc | text |
| kho_goc | text |

```sql
SELECT q.ma_cau,
    d.dang_bai_id AS dang_chinh,
    q.loai_cau,
    q.noi_dung,
    q.lua_chon,
    q.menh_de,
    q.dap_an,
    q.loi_giai,
    q.anh_de,
    q.anh_dap_an,
    q.nguon,
    q.nguon_giai,
    q.parent_ma_cau,
    q.clone_method,
    q.created_at,
    q.xoa_at,
    q.ma_cum,
    q.da_duyet,
    q.duyet_boi,
    q.duyet_at,
    q.giai_method,
    q.loi_giai_ai,
    q.dap_an_ai,
    q.ai_model,
    q.ai_de_xuat_at,
    q.kiem_may,
    q.kiem_may_at,
    q.kiem_may_boi,
    q.kiem_may_ghi,
    q.duyet_nguon,
    q.dang_ai_de_xuat,
    q.kiem_may_lo,
    q.kho_chuan,
    q.ten_de_goc,
    'dai'::text AS kho_goc
   FROM bdm_cau_dang d
     JOIN dai_cau_hoi q ON q.ma_cau = d.ma_cau
  WHERE d.kho = 'dai'::text
UNION ALL
 SELECT q.ma_cau,
    d.dang_bai_id AS dang_chinh,
    q.loai_cau,
    q.noi_dung,
    q.lua_chon,
    q.menh_de,
    q.dap_an,
    q.loi_giai,
    q.anh_de,
    q.anh_dap_an,
    q.nguon,
    q.nguon_giai,
    q.parent_ma_cau,
    q.clone_method,
    q.created_at,
    q.xoa_at,
    q.ma_cum,
    q.da_duyet,
    q.duyet_boi,
    q.duyet_at,
    q.giai_method,
    q.loi_giai_ai,
    q.dap_an_ai,
    q.ai_model,
    q.ai_de_xuat_at,
    q.kiem_may,
    q.kiem_may_at,
    q.kiem_may_boi,
    q.kiem_may_ghi,
    q.duyet_nguon,
    q.dang_ai_de_xuat,
    q.kiem_may_lo,
    q.kho_chuan,
    q.ten_de_goc,
    'hgt'::text AS kho_goc
   FROM bdm_cau_dang d
     JOIN hgt_cau_hoi q ON q.ma_cau = d.ma_cau
  WHERE d.kho = 'hgt'::text;
```

### bdm_cau_menh_de

| cột | kiểu |
|---|---|
| id | uuid |
| ma_cau_cha | text |
| thu_tu | integer |
| dang_chinh | text |
| dang_ai_de_xuat | text |
| noi_dung | text |
| dung | boolean |
| loi_giai | text |
| da_duyet | boolean |
| duyet_boi | uuid |
| duyet_at | timestamp with time zone |
| duyet_nguon | text |
| kiem_may | text |
| kiem_may_at | timestamp with time zone |
| created_at | timestamp with time zone |
| xoa_at | timestamp with time zone |

```sql
SELECT dai_cau_menh_de.id,
    dai_cau_menh_de.ma_cau_cha,
    dai_cau_menh_de.thu_tu,
    dai_cau_menh_de.dang_chinh,
    dai_cau_menh_de.dang_ai_de_xuat,
    dai_cau_menh_de.noi_dung,
    dai_cau_menh_de.dung,
    dai_cau_menh_de.loi_giai,
    dai_cau_menh_de.da_duyet,
    dai_cau_menh_de.duyet_boi,
    dai_cau_menh_de.duyet_at,
    dai_cau_menh_de.duyet_nguon,
    dai_cau_menh_de.kiem_may,
    dai_cau_menh_de.kiem_may_at,
    dai_cau_menh_de.created_at,
    dai_cau_menh_de.xoa_at
   FROM dai_cau_menh_de
UNION ALL
 SELECT hgt_cau_menh_de.id,
    hgt_cau_menh_de.ma_cau_cha,
    hgt_cau_menh_de.thu_tu,
    hgt_cau_menh_de.dang_chinh,
    hgt_cau_menh_de.dang_ai_de_xuat,
    hgt_cau_menh_de.noi_dung,
    hgt_cau_menh_de.dung,
    hgt_cau_menh_de.loi_giai,
    hgt_cau_menh_de.da_duyet,
    hgt_cau_menh_de.duyet_boi,
    hgt_cau_menh_de.duyet_at,
    hgt_cau_menh_de.duyet_nguon,
    hgt_cau_menh_de.kiem_may,
    hgt_cau_menh_de.kiem_may_at,
    hgt_cau_menh_de.created_at,
    hgt_cau_menh_de.xoa_at
   FROM hgt_cau_menh_de;
```

### bdm_dang_ly_thuyet

| cột | kiểu |
|---|---|
| ma_dang | text |
| file_url | text |
| ten_file | text |
| cap_nhat_at | timestamp with time zone |
| noi_dung | text |

```sql
SELECT id AS ma_dang,
    ly_thuyet_file_url AS file_url,
    ly_thuyet_ten_file AS ten_file,
    updated_at AS cap_nhat_at,
    ly_thuyet AS noi_dung
   FROM dai_bdm_dang_bai db;
```

### bt_hoat_dong_v

| cột | kiểu |
|---|---|
| id | uuid |
| hoc_sinh_id | uuid |
| mon | text |
| khoi | text |
| lop_id | uuid |
| muc | smallint |
| uu_tien | smallint |
| nhom | jsonb |
| ghi_chu | text |
| so_dang | integer |
| chot_at | timestamp with time zone |
| chot_boi | uuid |
| case_id | uuid |
| dong_at | timestamp with time zone |
| dong_kieu | text |
| dong_boi | uuid |
| dong_ly_do | text |
| buoi_id | uuid |
| ngay | date |
| gio_bat_dau | time without time zone |
| gio_ket_thuc | time without time zone |
| phong | text |
| nguoi_day | uuid |
| diem_danh | text |
| so_lan_hut | integer |
| hut_ngay | date |
| hut_ly_do | text |
| tt | text |

```sql
SELECT d.id,
    d.hoc_sinh_id,
    d.mon,
    d.khoi,
    d.lop_id,
    d.muc,
    d.uu_tien,
    d.nhom,
    d.ghi_chu,
    d.so_dang,
    d.duyet_at AS chot_at,
    d.duyet_boi AS chot_boi,
    d.case_id,
    d.dong_at,
    d.dong_kieu,
    d.dong_boi,
    d.dong_ly_do,
    a.buoi_id,
    a.ngay,
    a.gio_bat_dau,
    a.gio_ket_thuc,
    a.phong,
    a.nguoi_day,
    a.diem_danh,
    COALESCE(h.n, 0) AS so_lan_hut,
    h.ngay_gan_nhat AS hut_ngay,
    h.ly_do AS hut_ly_do,
        CASE
            WHEN d.dong_kieu = 'xong'::text THEN 'xong'::text
            WHEN d.dong_kieu = 'luat_cu'::text THEN 'luat_cu'::text
            WHEN d.dong_kieu IS NOT NULL THEN 'huy'::text
            WHEN a.buoi_id IS NOT NULL AND (a.diem_danh = 'co_mat'::text OR a.co_bai) THEN 'cho_ket_qua'::text
            WHEN a.buoi_id IS NOT NULL THEN 'da_xep'::text
            WHEN COALESCE(h.n, 0) > 0 THEN 'cho_xep_lai'::text
            WHEN d.muc = 1 THEN 'cho_khoi_tao'::text
            ELSE 'cho_xep'::text
        END AS tt
   FROM bo_tro_de_xuat d
     LEFT JOIN LATERAL ( SELECT b.id AS buoi_id,
            b.ngay,
            b.gio_bat_dau,
            b.gio_ket_thuc,
            b.phong,
            b.nguoi_day_tg AS nguoi_day,
            hh.diem_danh,
            (EXISTS ( SELECT 1
                   FROM bai_test bt
                     JOIN bai_lam bl ON bl.bai_test_id = bt.id AND bl.hoc_sinh_id = hh.hoc_sinh_id
                  WHERE bt.buoi_hoc_id = b.id)) AS co_bai
           FROM bo_tro_yeu y
             JOIN buoi_hoc_hs hh ON hh.bo_tro_yeu_id = y.id
             JOIN buoi_hoc b ON b.id = hh.buoi_hoc_id
          WHERE y.de_xuat_id = d.id AND (b.loai = ANY (ARRAY['bo_tro_yeu'::text, 'bo_tro_nhe'::text])) AND b.trang_thai = 'mo'::text AND b.danh_gia_xong_at IS NULL
          ORDER BY b.ngay, b.gio_bat_dau
         LIMIT 1) a ON d.dong_at IS NULL
     LEFT JOIN LATERAL ( SELECT count(*)::integer AS n,
            max(b.ngay) AS ngay_gan_nhat,
            (array_agg(b.ly_do_huy ORDER BY b.ngay DESC))[1] AS ly_do
           FROM bo_tro_yeu y
             JOIN buoi_hoc_hs hh ON hh.bo_tro_yeu_id = y.id
             JOIN buoi_hoc b ON b.id = hh.buoi_hoc_id
          WHERE y.de_xuat_id = d.id AND (b.loai = ANY (ARRAY['bo_tro_yeu'::text, 'bo_tro_nhe'::text])) AND b.trang_thai = 'huy'::text) h ON d.dong_kieu IS DISTINCT FROM 'xong'::text
  WHERE d.trang_thai = 'da_duyet'::text;
```

### hinh_hoc_ban_do

| cột | kiểu |
|---|---|
| ma_dang | text |
| ten_dang | text |
| khoi | text |
| ma_chuyen_de | text |
| ten_chuyen_de | text |
| muc_do | smallint |

```sql
SELECT ma_dang,
    ten_dang,
    khoi,
    ma_chuyen_de,
    ten_chuyen_de,
    muc_do
   FROM hinh_hoc_bai;
```

### hmh_ban_do

| cột | kiểu |
|---|---|
| ma_dang | text |
| ten_dang | text |
| khoi | text |
| ma_chu_de | text |
| ten_chu_de | text |
| ma_chuyen_de | text |
| ten_chuyen_de | text |
| muc_do | smallint |

```sql
SELECT b.ma AS ma_dang,
    (btrim(mh.ten) || ' · bài '::text) || COALESCE(NULLIF(regexp_replace(split_part(b.ma, '.'::text, 4), '^0+'::text, ''::text), ''::text), split_part(b.ma, '.'::text, 4)) AS ten_dang,
    mh.khoi,
    NULL::text AS ma_chu_de,
    NULL::text AS ten_chu_de,
    NULL::text AS ma_chuyen_de,
    'Hình · mô hình — dạy và chấm trên giấy'::text AS ten_chuyen_de,
    b.cap AS muc_do
   FROM hinh_baitoan b
     JOIN hinh_mo_hinh mh ON mh.id = b.mo_hinh_id
UNION ALL
 SELECT g.ma AS ma_dang,
    'Mô hình · '::text || btrim(g.ten) AS ten_dang,
    g.khoi,
    NULL::text AS ma_chu_de,
    NULL::text AS ten_chu_de,
    NULL::text AS ma_chuyen_de,
    'Hình · mô hình — dạy và chấm trên giấy'::text AS ten_chuyen_de,
    NULL::smallint AS muc_do
   FROM hinh_mo_hinh g
  WHERE g.la_mo_hinh IS DISTINCT FROM false;
```

### hmh_cau_hoi

| cột | kiểu |
|---|---|
| ma_cau | text |
| dang_chinh | text |
| ma_cum | text |
| noi_dung | text |
| loai_cau | text |
| dap_an | text |
| lua_chon | jsonb |
| menh_de | jsonb |
| loi_giai | text |
| anh_de | text |
| anh_dap_an | text |
| kho_chuan | boolean |
| da_duyet | boolean |
| xoa_at | timestamp with time zone |
| thu_tu | smallint |
| created_at | timestamp with time zone |

```sql
SELECT b.ma AS ma_cau,
    b.ma AS dang_chinh,
    NULL::text AS ma_cum,
    NULLIF(btrim(concat_ws('
'::text, NULLIF(btrim(fn_hl_gia_thiet_hieu_luc(b.id)), ''::text), NULLIF(btrim(b.phat_bieu), ''::text))), ''::text) AS noi_dung,
    'tra_loi_ngan'::text AS loai_cau,
    COALESCE(NULLIF(btrim(g.loi_giai), ''::text), 'Chưa có lời giải mẫu trong kho — TA tự đối chiếu.'::text) AS dap_an,
    NULL::jsonb AS lua_chon,
    NULL::jsonb AS menh_de,
    NULLIF(btrim(g.loi_giai), ''::text) AS loi_giai,
    COALESCE(NULLIF(btrim(b.anh_chuan), ''::text), NULLIF(btrim(mh.anh_cau_hinh), ''::text)) AS anh_de,
    NULLIF(btrim(g.anh_loi_giai), ''::text) AS anh_dap_an,
    true AS kho_chuan,
    true AS da_duyet,
    NULL::timestamp with time zone AS xoa_at,
    1::smallint AS thu_tu,
    b.created_at
   FROM hinh_baitoan b
     JOIN hinh_mo_hinh mh ON mh.id = b.mo_hinh_id
     LEFT JOIN LATERAL ( SELECT x.loi_giai,
            x.anh_loi_giai
           FROM hinh_cach_giai x
          WHERE x.baitoan_id = b.id
          ORDER BY x.la_mac_dinh DESC NULLS LAST, x.thu_tu
         LIMIT 1) g ON true
UNION ALL
 SELECT (b.ma || '~'::text) || substr(v.id::text, 1, 8) AS ma_cau,
    b.ma AS dang_chinh,
    NULL::text AS ma_cum,
    btrim(v.de_bai) AS noi_dung,
    'tra_loi_ngan'::text AS loai_cau,
    COALESCE(NULLIF(btrim(v.loi_giai), ''::text), 'Chưa có lời giải mẫu trong kho — TA tự đối chiếu.'::text) AS dap_an,
    NULL::jsonb AS lua_chon,
    NULL::jsonb AS menh_de,
    NULLIF(btrim(v.loi_giai), ''::text) AS loi_giai,
    NULLIF(btrim(v.anh), ''::text) AS anh_de,
    NULLIF(btrim(v.anh_loi_giai), ''::text) AS anh_dap_an,
    true AS kho_chuan,
    true AS da_duyet,
    NULL::timestamp with time zone AS xoa_at,
    COALESCE(v.thu_tu, 1)::smallint AS thu_tu,
    v.created_at
   FROM hinh_baitoan_bien_the v
     JOIN hinh_baitoan b ON b.id = v.baitoan_id
  WHERE COALESCE(btrim(v.de_bai), ''::text) <> ''::text
UNION ALL
 SELECT bk.ma_bai AS ma_cau,
    g.ma AS dang_chinh,
    NULL::text AS ma_cum,
    NULLIF(btrim(bk.de_bai), ''::text) AS noi_dung,
    'tra_loi_ngan'::text AS loai_cau,
    COALESCE(yy.loi_giai, 'Chưa có lời giải mẫu trong kho — TA tự đối chiếu.'::text) AS dap_an,
    NULL::jsonb AS lua_chon,
    NULL::jsonb AS menh_de,
    yy.loi_giai,
    COALESCE(NULLIF(btrim(bk.anh_de), ''::text), yy.anh_de) AS anh_de,
    yy.anh_loi_giai AS anh_dap_an,
    COALESCE(yy.du, false) AS kho_chuan,
    COALESCE(bk.da_duyet, false) AS da_duyet,
    bk.bo_qua_at AS xoa_at,
    1::smallint AS thu_tu,
    bk.created_at
   FROM hinh_bai bk
     JOIN hinh_mo_hinh g ON g.id = fn_hl_goc_mo_hinh(bk.mo_hinh_id)
     LEFT JOIN LATERAL ( SELECT string_agg(concat(
                CASE
                    WHEN NULLIF(btrim(y.nhan_hien_thi), ''::text) IS NOT NULL THEN btrim(y.nhan_hien_thi) || ') '::text
                    ELSE NULL::text
                END, COALESCE(NULLIF(btrim(y.loi_giai), ''::text), 'Đáp án: '::text || btrim(y.dap_an))), '

'::text ORDER BY y.thu_tu) FILTER (WHERE COALESCE(btrim(y.loi_giai), ''::text) <> ''::text OR COALESCE(btrim(y.dap_an), ''::text) <> ''::text) AS loi_giai,
            count(*) > 0 AND bool_and(COALESCE(btrim(y.loi_giai), ''::text) <> ''::text OR COALESCE(btrim(y.dap_an), ''::text) <> ''::text) AS du,
            (array_agg(btrim(y.anh_de) ORDER BY y.thu_tu) FILTER (WHERE NULLIF(btrim(y.anh_de), ''::text) IS NOT NULL))[1] AS anh_de,
            (array_agg(btrim(y.anh_loi_giai) ORDER BY y.thu_tu) FILTER (WHERE NULLIF(btrim(y.anh_loi_giai), ''::text) IS NOT NULL))[1] AS anh_loi_giai
           FROM hinh_y y
          WHERE y.bai_id = bk.id) yy ON true
  WHERE bk.mo_hinh_id IS NOT NULL;
```

### hmh_cum_bai

| cột | kiểu |
|---|---|
| ma_cum | text |
| ma_dang | text |
| ten | text |
| thu_tu | integer |
| ghi_chu | text |
| created_at | timestamp with time zone |

```sql
SELECT NULL::text AS ma_cum,
    NULL::text AS ma_dang,
    NULL::text AS ten,
    NULL::integer AS thu_tu,
    NULL::text AS ghi_chu,
    NULL::timestamp with time zone AS created_at
  WHERE false;
```

### hmh_cum_tien_de

| cột | kiểu |
|---|---|
| ma_cum | text |
| tien_de_ma_cum | text |

```sql
SELECT NULL::text AS ma_cum,
    NULL::text AS tien_de_ma_cum
  WHERE false;
```

### hmh_dang_ly_thuyet

| cột | kiểu |
|---|---|
| ma_dang | text |
| noi_dung | text |

```sql
SELECT ma AS ma_dang,
    NULL::text AS noi_dung
   FROM hinh_baitoan b;
```

### kho_cau_trung_v

| cột | kiểu |
|---|---|
| kho | text |
| ma_cau | text |
| nhom | text |
| kieu | text |
| ly_do | text |
| so_ban | integer |
| ma_trong_kho | text |
| da_co | boolean |
| ban_khac | text[] |

```sql
SELECT g.kho,
    g.ma_cau,
    g.nhom,
    g.kieu,
    g.ly_do,
    x.so_ban,
    x.ma_trong_kho,
    x.ma_trong_kho IS NOT NULL AND NOT tu.o_kho AS da_co,
    x.ban_khac
   FROM kho_cau_trung g
     CROSS JOIN LATERAL ( SELECT (EXISTS ( SELECT 1
                   FROM dai_cau_hoi q
                  WHERE g.kho = 'dai'::text AND q.ma_cau = g.ma_cau AND q.xoa_at IS NULL AND q.da_duyet)) OR (EXISTS ( SELECT 1
                   FROM hgt_cau_hoi q
                  WHERE g.kho = 'hgt'::text AND q.ma_cau = g.ma_cau AND q.xoa_at IS NULL AND q.da_duyet)) OR (EXISTS ( SELECT 1
                   FROM dai_cau_lop l
                  WHERE l.nguon_ma_cau = g.ma_cau AND l.xoa_at IS NULL AND l.da_duyet)) AS o_kho) tu
     CROSS JOIN LATERAL ( SELECT count(*)::integer + 1 AS so_ban,
            min(o.ma_cau) FILTER (WHERE (EXISTS ( SELECT 1
                   FROM dai_cau_hoi q
                  WHERE o.kho = 'dai'::text AND q.ma_cau = o.ma_cau AND q.xoa_at IS NULL AND q.da_duyet)) OR (EXISTS ( SELECT 1
                   FROM hgt_cau_hoi q
                  WHERE o.kho = 'hgt'::text AND q.ma_cau = o.ma_cau AND q.xoa_at IS NULL AND q.da_duyet)) OR (EXISTS ( SELECT 1
                   FROM dai_cau_lop l
                  WHERE l.nguon_ma_cau = o.ma_cau AND l.xoa_at IS NULL AND l.da_duyet))) AS ma_trong_kho,
            COALESCE(array_agg(o.ma_cau ORDER BY o.ma_cau), '{}'::text[]) AS ban_khac
           FROM kho_cau_trung o
          WHERE o.kho = g.kho AND o.nhom = g.nhom AND o.go_at IS NULL AND o.ma_cau <> g.ma_cau) x
  WHERE g.go_at IS NULL;
```

### qlht_v_so_du_xu

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| ho_ten | text |
| exp_total | bigint |
| xu_kiem | integer |
| xu_dieu_chinh | bigint |
| so_du | bigint |
| ma_hs | text |
| khoi | text |
| anh_url | text |
| trang_thai | text |

```sql
SELECT hs.id AS hoc_sinh_id,
    hs.ho_ten,
    COALESCE(e.exp_total, 0::bigint) AS exp_total,
    COALESCE(k.xu_chot, 0::bigint)::integer AS xu_kiem,
    COALESCE(l.dieu_chinh, 0::bigint) AS xu_dieu_chinh,
    COALESCE(k.xu_chot, 0::bigint) + COALESCE(l.dieu_chinh, 0::bigint) AS so_du,
    hs.ma_hs,
    hs.khoi,
    hs.anh_url,
    hs.trang_thai
   FROM hoc_sinh hs
     LEFT JOIN ( SELECT gami_exp_ledger.hoc_sinh_id,
            sum(gami_exp_ledger.amount) AS exp_total
           FROM gami_exp_ledger
          GROUP BY gami_exp_ledger.hoc_sinh_id) e ON e.hoc_sinh_id = hs.id
     LEFT JOIN ( SELECT qlht_xu_ledger.hoc_sinh_id,
            sum(qlht_xu_ledger.amount) AS xu_chot
           FROM qlht_xu_ledger
          WHERE qlht_xu_ledger.loai = ANY (ARRAY['chot_thang'::text, 'chot_lai'::text])
          GROUP BY qlht_xu_ledger.hoc_sinh_id) k ON k.hoc_sinh_id = hs.id
     LEFT JOIN ( SELECT qlht_xu_ledger.hoc_sinh_id,
            sum(qlht_xu_ledger.amount) AS dieu_chinh
           FROM qlht_xu_ledger
          WHERE qlht_xu_ledger.loai <> ALL (ARRAY['chot_thang'::text, 'chot_lai'::text])
          GROUP BY qlht_xu_ledger.hoc_sinh_id) l ON l.hoc_sinh_id = hs.id
  WHERE la_thanh_vien();
```

### qlht_v_ton_qua

| cột | kiểu |
|---|---|
| qua_id | uuid |
| ten | text |
| gia_xu | integer |
| anh_url | text |
| mo_ta | text |
| dang_ban | boolean |
| ton | bigint |

```sql
SELECT q.id AS qua_id,
    q.ten,
    q.gia_xu,
    q.anh_url,
    q.mo_ta,
    q.dang_ban,
    COALESCE(n.nhap, 0::bigint) - COALESCE(d.giao, 0::bigint) AS ton
   FROM qlht_qua q
     LEFT JOIN ( SELECT qlht_qua_nhap.qua_id,
            sum(COALESCE(qlht_qua_nhap.so_luong_thuc, qlht_qua_nhap.so_luong)) AS nhap
           FROM qlht_qua_nhap
          WHERE qlht_qua_nhap.trang_thai = 'da_vao_kho'::text
          GROUP BY qlht_qua_nhap.qua_id) n ON n.qua_id = q.id
     LEFT JOIN ( SELECT qlht_doi_qua.qua_id,
            sum(qlht_doi_qua.so_luong) AS giao
           FROM qlht_doi_qua
          WHERE qlht_doi_qua.trang_thai <> 'huy'::text
          GROUP BY qlht_doi_qua.qua_id) d ON d.qua_id = q.id
  WHERE la_thanh_vien();
```

### tl_bdm_chu_de_v

| cột | kiểu |
|---|---|
| mon | text |
| id | text |
| khoi | text |
| ten | text |
| thu_tu | integer |
| nhanh | text |

```sql
SELECT 'Toán'::text AS mon,
    c.id,
    c.khoi,
    c.ten,
    c.thu_tu,
    c.nhanh
   FROM dai_bdm_chu_de c
UNION ALL
 SELECT 'KHTN'::text AS mon,
    c.id,
    c.khoi,
    c.ten,
    c.thu_tu,
    'khtn'::text AS nhanh
   FROM khtn_bdm_chu_de c
UNION ALL
 SELECT 'Vật lý'::text AS mon,
    c.id,
    c.khoi,
    c.ten,
    c.thu_tu,
    'vatly'::text AS nhanh
   FROM vatly_bdm_chu_de c
UNION ALL
 SELECT 'Hóa học'::text AS mon,
    c.id,
    c.khoi,
    c.ten,
    c.thu_tu,
    'hoahoc'::text AS nhanh
   FROM hoahoc_bdm_chu_de c;
```

### tl_bdm_chuyen_de_v

| cột | kiểu |
|---|---|
| mon | text |
| id | text |
| ten | text |

```sql
SELECT 'Toán'::text AS mon,
    c.id,
    c.ten
   FROM dai_bdm_chuyen_de c
UNION ALL
 SELECT 'KHTN'::text AS mon,
    c.id,
    c.ten
   FROM khtn_bdm_chuyen_de c
UNION ALL
 SELECT 'Vật lý'::text AS mon,
    c.id,
    c.ten
   FROM vatly_bdm_chuyen_de c
UNION ALL
 SELECT 'Hóa học'::text AS mon,
    c.id,
    c.ten
   FROM hoahoc_bdm_chuyen_de c;
```

### tl_bdm_dang_bai_v

| cột | kiểu |
|---|---|
| mon | text |
| id | text |
| nhom_id | text |
| ten | text |
| mo_ta | text |
| ly_thuyet | text |
| ly_thuyet_file_url | text |
| vi_du | text |
| vi_du_file_url | text |
| thu_tu | integer |

```sql
SELECT 'Toán'::text AS mon,
    d.id,
    d.nhom_id,
    d.ten,
    d.mo_ta,
    d.ly_thuyet,
    d.ly_thuyet_file_url,
    d.vi_du,
    d.vi_du_file_url,
    d.thu_tu
   FROM dai_bdm_dang_bai d
UNION ALL
 SELECT 'KHTN'::text AS mon,
    d.id,
    d.nhom_id,
    d.ten,
    d.mo_ta,
    d.ly_thuyet,
    d.ly_thuyet_file_url,
    d.vi_du,
    d.vi_du_file_url,
    d.thu_tu
   FROM khtn_bdm_dang_bai d
UNION ALL
 SELECT 'Vật lý'::text AS mon,
    d.id,
    d.nhom_id,
    d.ten,
    d.mo_ta,
    d.ly_thuyet,
    d.ly_thuyet_file_url,
    d.vi_du,
    d.vi_du_file_url,
    d.thu_tu
   FROM vatly_bdm_dang_bai d
UNION ALL
 SELECT 'Hóa học'::text AS mon,
    d.id,
    d.nhom_id,
    d.ten,
    d.mo_ta,
    d.ly_thuyet,
    d.ly_thuyet_file_url,
    d.vi_du,
    d.vi_du_file_url,
    d.thu_tu
   FROM hoahoc_bdm_dang_bai d;
```

### tl_bdm_nhom_v

| cột | kiểu |
|---|---|
| mon | text |
| id | text |
| chu_de_id | text |
| chuyen_de_id | text |
| ten | text |
| mo_ta | text |
| ly_thuyet | text |
| ly_thuyet_file_url | text |
| thu_tu | integer |

```sql
SELECT 'Toán'::text AS mon,
    n.id,
    n.chu_de_id,
    n.chuyen_de_id,
    n.ten,
    n.mo_ta,
    n.ly_thuyet,
    n.ly_thuyet_file_url,
    n.thu_tu
   FROM dai_bdm_nhom n
UNION ALL
 SELECT 'KHTN'::text AS mon,
    n.id,
    n.chu_de_id,
    n.chuyen_de_id,
    n.ten,
    n.mo_ta,
    n.ly_thuyet,
    n.ly_thuyet_file_url,
    n.thu_tu
   FROM khtn_bdm_nhom n
UNION ALL
 SELECT 'Vật lý'::text AS mon,
    n.id,
    n.chu_de_id,
    n.chuyen_de_id,
    n.ten,
    n.mo_ta,
    n.ly_thuyet,
    n.ly_thuyet_file_url,
    n.thu_tu
   FROM vatly_bdm_nhom n
UNION ALL
 SELECT 'Hóa học'::text AS mon,
    n.id,
    n.chu_de_id,
    n.chuyen_de_id,
    n.ten,
    n.mo_ta,
    n.ly_thuyet,
    n.ly_thuyet_file_url,
    n.thu_tu
   FROM hoahoc_bdm_nhom n;
```

### tl_bdm_o_v

| cột | kiểu |
|---|---|
| mon | text |
| chu_de_id | text |
| chuyen_de_id | text |
| thu_tu | integer |

```sql
SELECT 'Toán'::text AS mon,
    o.chu_de_id,
    o.chuyen_de_id,
    o.thu_tu
   FROM dai_bdm_o o
UNION ALL
 SELECT 'KHTN'::text AS mon,
    o.chu_de_id,
    o.chuyen_de_id,
    o.thu_tu
   FROM khtn_bdm_o o
UNION ALL
 SELECT 'Vật lý'::text AS mon,
    o.chu_de_id,
    o.chuyen_de_id,
    o.thu_tu
   FROM vatly_bdm_o o
UNION ALL
 SELECT 'Hóa học'::text AS mon,
    o.chu_de_id,
    o.chuyen_de_id,
    o.thu_tu
   FROM hoahoc_bdm_o o;
```

### v_btvn_ai_hang_doi

| cột | kiểu |
|---|---|
| buoi_hoc_id | uuid |
| hoc_sinh_id | uuid |
| yeu_cau_at | timestamp with time zone |
| yeu_cau_boi | uuid |
| ngay | date |
| ten_lop | text |
| khoi | text |
| mon | text |
| ho_ten | text |

```sql
SELECT y.buoi_hoc_id,
    y.hoc_sinh_id,
    y.yeu_cau_at,
    y.yeu_cau_boi,
    b.ngay,
    l.ten_lop,
    l.khoi,
    l.mon,
    h.ho_ten
   FROM btvn_ai_yeu_cau y
     JOIN buoi_hoc b ON b.id = y.buoi_hoc_id
     JOIN lop l ON l.id = b.lop_id
     JOIN hoc_sinh h ON h.id = y.hoc_sinh_id
  WHERE NOT (EXISTS ( SELECT 1
           FROM btvn_ai_lan a
          WHERE a.buoi_hoc_id = y.buoi_hoc_id AND a.hoc_sinh_id = y.hoc_sinh_id AND a.created_at >= y.yeu_cau_at))
  ORDER BY y.yeu_cau_at;
```

### v_btvn_dap_an

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| buoi_hoc_id | uuid |
| problem_no | integer |
| ma_dang | text |
| ma_cau | text |
| loai_cau | text |
| de_bai | text |
| lua_chon | jsonb |
| menh_de | jsonb |
| dap_an | text |
| loi_giai | text |
| anh_de | text |
| anh_dap_an | text |
| nhan | text |

```sql
SELECT n.hoc_sinh_id,
    n.buoi_hoc_id,
    sp.problem_no,
    sp.ma_dang,
    sp.ma_cau,
    k.loai_cau,
    COALESCE(k.noi_dung, ht.noi_dung, hy.noi_dung) AS de_bai,
    k.lua_chon,
    k.menh_de,
    COALESCE(k.dap_an, hy.dap_an) AS dap_an,
    COALESCE(k.loi_giai, ht.loi_giai, hy.loi_giai) AS loi_giai,
    COALESCE(k.anh_de, ht.anh_de, hy.anh_de) AS anh_de,
    COALESCE(k.anh_dap_an, ht.anh_dap_an, hy.anh_dap_an) AS anh_dap_an,
        CASE
            WHEN sp.hinh_baitoan_id IS NOT NULL OR sp.hinh_y_id IS NOT NULL THEN 'Bài '::text || COALESCE(NULLIF(btrim(sp.hinh_nhan), ''::text), sp.problem_no::text)
            ELSE 'Câu '::text || sp.problem_no
        END AS nhan
   FROM btvn_nop n
     JOIN gami_session_problems sp ON sp.buoi_hoc_id = n.buoi_hoc_id AND sp.phase = 'btvn'::text AND sp.hidden IS NOT TRUE AND (sp.hoc_sinh_id IS NULL OR sp.hoc_sinh_id = n.hoc_sinh_id)
     LEFT JOIN LATERAL ( SELECT x.loai_cau,
            x.noi_dung,
            x.lua_chon,
            x.menh_de,
            x.dap_an,
            x.loi_giai,
            x.anh_de,
            x.anh_dap_an
           FROM ( SELECT dai_cau_hoi.ma_cau,
                    dai_cau_hoi.loai_cau,
                    dai_cau_hoi.noi_dung,
                    dai_cau_hoi.lua_chon,
                    dai_cau_hoi.menh_de,
                    dai_cau_hoi.dap_an,
                    dai_cau_hoi.loi_giai,
                    dai_cau_hoi.anh_de,
                    dai_cau_hoi.anh_dap_an
                   FROM dai_cau_hoi
                UNION ALL
                 SELECT hinh_hoc_cau_hoi.ma_cau,
                    hinh_hoc_cau_hoi.loai_cau,
                    hinh_hoc_cau_hoi.noi_dung,
                    hinh_hoc_cau_hoi.lua_chon,
                    hinh_hoc_cau_hoi.menh_de,
                    hinh_hoc_cau_hoi.dap_an,
                    hinh_hoc_cau_hoi.loi_giai,
                    hinh_hoc_cau_hoi.anh_de,
                    hinh_hoc_cau_hoi.anh_dap_an
                   FROM hinh_hoc_cau_hoi
                UNION ALL
                 SELECT hgt_cau_hoi.ma_cau,
                    hgt_cau_hoi.loai_cau,
                    hgt_cau_hoi.noi_dung,
                    hgt_cau_hoi.lua_chon,
                    hgt_cau_hoi.menh_de,
                    hgt_cau_hoi.dap_an,
                    hgt_cau_hoi.loi_giai,
                    hgt_cau_hoi.anh_de,
                    hgt_cau_hoi.anh_dap_an
                   FROM hgt_cau_hoi
                UNION ALL
                 SELECT dai_cau_lop.ma_cau,
                    dai_cau_lop.loai_cau,
                    dai_cau_lop.noi_dung,
                    dai_cau_lop.lua_chon,
                    dai_cau_lop.menh_de,
                    dai_cau_lop.dap_an,
                    dai_cau_lop.loi_giai,
                    dai_cau_lop.anh_de,
                    dai_cau_lop.anh_dap_an
                   FROM dai_cau_lop
                UNION ALL
                 SELECT hinh_hoc_cau_lop.ma_cau,
                    hinh_hoc_cau_lop.loai_cau,
                    hinh_hoc_cau_lop.noi_dung,
                    hinh_hoc_cau_lop.lua_chon,
                    hinh_hoc_cau_lop.menh_de,
                    hinh_hoc_cau_lop.dap_an,
                    hinh_hoc_cau_lop.loi_giai,
                    hinh_hoc_cau_lop.anh_de,
                    hinh_hoc_cau_lop.anh_dap_an
                   FROM hinh_hoc_cau_lop
                UNION ALL
                 SELECT khtn_cau_hoi.ma_cau,
                    khtn_cau_hoi.loai_cau,
                    khtn_cau_hoi.noi_dung,
                    khtn_cau_hoi.lua_chon,
                    khtn_cau_hoi.menh_de,
                    khtn_cau_hoi.dap_an,
                    khtn_cau_hoi.loi_giai,
                    khtn_cau_hoi.anh_de,
                    khtn_cau_hoi.anh_dap_an
                   FROM khtn_cau_hoi
                UNION ALL
                 SELECT vatly_cau_hoi.ma_cau,
                    vatly_cau_hoi.loai_cau,
                    vatly_cau_hoi.noi_dung,
                    vatly_cau_hoi.lua_chon,
                    vatly_cau_hoi.menh_de,
                    vatly_cau_hoi.dap_an,
                    vatly_cau_hoi.loi_giai,
                    vatly_cau_hoi.anh_de,
                    vatly_cau_hoi.anh_dap_an
                   FROM vatly_cau_hoi
                UNION ALL
                 SELECT hoahoc_cau_hoi.ma_cau,
                    hoahoc_cau_hoi.loai_cau,
                    hoahoc_cau_hoi.noi_dung,
                    hoahoc_cau_hoi.lua_chon,
                    hoahoc_cau_hoi.menh_de,
                    hoahoc_cau_hoi.dap_an,
                    hoahoc_cau_hoi.loi_giai,
                    hoahoc_cau_hoi.anh_de,
                    hoahoc_cau_hoi.anh_dap_an
                   FROM hoahoc_cau_hoi) x
          WHERE x.ma_cau = sp.ma_cau
         LIMIT 1) k ON true
     LEFT JOIN LATERAL ( SELECT f.noi_dung,
            f.loi_giai,
            f.anh_de,
            f.anh_dap_an
           FROM _btvn_dap_an_hinh_mh(sp.hinh_baitoan_id, sp.hinh_bien_the_id) f(noi_dung, loi_giai, anh_de, anh_dap_an)
          WHERE sp.hinh_baitoan_id IS NOT NULL) ht ON true
     LEFT JOIN LATERAL ( SELECT NULLIF(btrim(concat_ws('
'::text, NULLIF(btrim(hb.gia_thiet_chung), ''::text), NULLIF(btrim(y.gia_thiet_them), ''::text), NULLIF(btrim(concat(
                CASE
                    WHEN NULLIF(btrim(y.nhan_hien_thi), ''::text) IS NOT NULL THEN btrim(y.nhan_hien_thi) || ') '::text
                    ELSE NULL::text
                END, y.noi_dung)), ''::text))), ''::text) AS noi_dung,
            NULLIF(btrim(y.dap_an), ''::text) AS dap_an,
            NULLIF(btrim(y.loi_giai), ''::text) AS loi_giai,
            COALESCE(NULLIF(btrim(y.anh_de), ''::text), NULLIF(btrim(hb.anh_de), ''::text)) AS anh_de,
            NULLIF(btrim(y.anh_loi_giai), ''::text) AS anh_dap_an
           FROM hinh_y y
             LEFT JOIN hinh_bai hb ON hb.id = y.bai_id
          WHERE y.id = sp.hinh_y_id) hy ON true
  WHERE n.tra_at IS NOT NULL;
```

### v_btvn_nop_ph

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| buoi_hoc_id | uuid |
| ngay | date |
| mon | text |
| ten_lop | text |
| nop_at | timestamp with time zone |
| tra_at | timestamp with time zone |
| so_anh | bigint |
| buoi_da_chot | boolean |

```sql
SELECT n.hoc_sinh_id,
    n.buoi_hoc_id,
    b.ngay,
    l.mon,
    l.ten_lop,
    n.nop_at,
    n.tra_at,
    ( SELECT count(*) AS count
           FROM btvn_nop_anh a
          WHERE a.hoc_sinh_id = n.hoc_sinh_id AND a.buoi_hoc_id = n.buoi_hoc_id AND a.bo_at IS NULL) AS so_anh,
    n.buoi_xac_nhan_at IS NOT NULL AS buoi_da_chot
   FROM btvn_nop n
     JOIN buoi_hoc b ON b.id = n.buoi_hoc_id
     LEFT JOIN lop l ON l.id = b.lop_id;
```

### v_btvn_tra_anh

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| buoi_hoc_id | uuid |
| thu_tu | integer |
| path | text |
| xoay | smallint |

```sql
SELECT a.hoc_sinh_id,
    a.buoi_hoc_id,
    a.thu_tu,
    COALESCE(a.path_cham, a.path) AS path,
        CASE
            WHEN a.path_cham IS NULL THEN a.xoay::integer
            ELSE 0
        END::smallint AS xoay
   FROM btvn_nop_anh a
     JOIN btvn_nop n ON n.hoc_sinh_id = a.hoc_sinh_id AND n.buoi_hoc_id = a.buoi_hoc_id
  WHERE n.tra_at IS NOT NULL AND a.bo_at IS NULL;
```

### v_btvn_tra_cau

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| buoi_hoc_id | uuid |
| problem_no | integer |
| ma_dang | text |
| result | text |

```sql
SELECT n.hoc_sinh_id,
    n.buoi_hoc_id,
    sp.problem_no,
    sp.ma_dang,
    g.result
   FROM btvn_nop n
     JOIN gami_session_problems sp ON sp.buoi_hoc_id = n.buoi_hoc_id AND sp.phase = 'btvn'::text
     JOIN gami_grades g ON g.problem_id = sp.id AND g.hoc_sinh_id = n.hoc_sinh_id
  WHERE n.tra_at IS NOT NULL;
```

### v_btvn_tra_ket_qua

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| buoi_hoc_id | uuid |
| tra_at | timestamp with time zone |
| trang_thai_nop | text |
| thai_do | text |
| nhan_xet | text[] |

```sql
SELECT n.hoc_sinh_id,
    n.buoi_hoc_id,
    n.tra_at,
    k.trang_thai_nop,
    k.thai_do,
    COALESCE(( SELECT array_agg(m.noi_dung ORDER BY m.thu_tu) AS array_agg
           FROM btvn_nhan_xet_mau m
          WHERE m.ma = ANY (n.nhan_xet_ma)), '{}'::text[]) AS nhan_xet
   FROM btvn_nop n
     LEFT JOIN btvn_ket_qua k ON k.hoc_sinh_id = n.hoc_sinh_id AND k.buoi_hoc_id = n.buoi_hoc_id
  WHERE n.tra_at IS NOT NULL;
```

### v_dien_loi_hs

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| ma_cau | text |
| form_dien_id | uuid |
| o_thu | bigint |
| loi_ma | text |
| cham_at | timestamp with time zone |

```sql
SELECT bl.hoc_sinh_id,
    btc.ma_cau,
    btc.form_dien_id,
    t.i AS o_thu,
    (btc.o_rule -> (t.i - 1)::integer) ->> t.v::integer AS loi_ma,
    blc.cham_at
   FROM bai_lam_cau blc
     JOIN bai_test_cau btc ON btc.id = blc.bai_test_cau_id
     JOIN bai_lam bl ON bl.id = blc.bai_lam_id
     CROSS JOIN LATERAL jsonb_array_elements(blc.dap_an_hs) WITH ORDINALITY t(v, i)
  WHERE btc.loai_cau = 'dien_o'::text AND jsonb_typeof(t.v) = 'number'::text AND ((btc.o_rule -> (t.i - 1)::integer) ->> t.v::integer) IS NOT NULL;
```

### v_giaibai_bai

| cột | kiểu |
|---|---|
| nhanh | text |
| key | text |
| ma | text |
| khoi | text |
| nhom_ten | text |
| nhom_ma | text |
| nhom_truoc | text |
| muc_do | smallint |
| loai_cau | text |
| de_bai | text |
| gia_thiet | text |
| anh | text |
| lua_chon | jsonb |
| menh_de | jsonb |
| dap_an | text |
| nguon | text |
| created_at | timestamp with time zone |
| mon | text |
| yc_id | uuid |
| yc_nguoi_giai | uuid |
| yc_nguoi_giai_ten | text |
| yc_trang_thai | text |
| yc_han_at | timestamp with time zone |
| yc_created_at | timestamp with time zone |
| yc_ghi_chu | text |
| loi_giai_ai | text |
| dap_an_ai | text |
| ai_model | text |
| ai_de_xuat_at | timestamp with time zone |

```sql
WITH k AS (
         SELECT 'toan'::text AS nhanh,
            c.ma_cau AS key,
            c.ma_cau AS ma,
            b.khoi,
            b.ten_dang AS nhom_ten,
            b.ma_dang AS nhom_ma,
            b.ten_chuyen_de AS nhom_truoc,
            b.muc_do,
            c.loai_cau,
            c.noi_dung AS de_bai,
            NULL::text AS gia_thiet,
            c.anh_de AS anh,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai_ai,
            c.dap_an_ai,
            c.ai_model,
            c.ai_de_xuat_at
           FROM dai_cau_hoi c
             JOIN dai_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.loi_giai IS NULL AND c.anh_dap_an IS NULL AND c.dap_an IS NULL
        UNION ALL
         SELECT 'khtn'::text AS text,
            c.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai_ai,
            c.dap_an_ai,
            c.ai_model,
            c.ai_de_xuat_at
           FROM khtn_cau_hoi c
             JOIN khtn_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.loi_giai IS NULL AND c.anh_dap_an IS NULL AND c.dap_an IS NULL
        UNION ALL
         SELECT 'vatly'::text AS text,
            c.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai_ai,
            c.dap_an_ai,
            c.ai_model,
            c.ai_de_xuat_at
           FROM vatly_cau_hoi c
             JOIN vatly_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.loi_giai IS NULL AND c.anh_dap_an IS NULL AND c.dap_an IS NULL
        UNION ALL
         SELECT 'hoahoc'::text AS text,
            c.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai_ai,
            c.dap_an_ai,
            c.ai_model,
            c.ai_de_xuat_at
           FROM hoahoc_cau_hoi c
             JOIN hoahoc_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.loi_giai IS NULL AND c.anh_dap_an IS NULL AND c.dap_an IS NULL
        UNION ALL
         SELECT 'hgt'::text AS text,
            c.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai_ai,
            c.dap_an_ai,
            c.ai_model,
            c.ai_de_xuat_at
           FROM hgt_cau_hoi c
             JOIN hgt_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.loi_giai IS NULL AND c.anh_dap_an IS NULL AND c.dap_an IS NULL
        UNION ALL
         SELECT
                CASE h.loai
                    WHEN 'baitoan'::text THEN 'hinh_baitoan'::text
                    ELSE 'hinh_bien_the'::text
                END AS "case",
            h.id::text AS id,
            h.ma,
            h.khoi,
            h.mo_hinh_ten,
            h.mo_hinh_ma,
            'Mô hình'::text AS text,
            NULL::smallint AS int2,
                CASE h.loai
                    WHEN 'baitoan'::text THEN 'bai_toan_goc'::text
                    ELSE 'bien_the_'::text || h.kieu
                END AS "case",
            h.de_bai,
            h.gia_thiet,
            h.anh,
            NULL::jsonb AS jsonb,
            NULL::jsonb AS jsonb,
            NULL::text AS text,
            'le'::text AS text,
            h.created_at,
            h.loi_giai_ai,
            h.dap_an_ai,
            h.ai_model,
            h.ai_de_xuat_at
           FROM v_hinh_chua_giai h
          WHERE NOT (h.loai = 'baitoan'::text AND fn_hinh_co_phu_thuoc_cho(h.id))
        )
 SELECT k.nhanh,
    k.key,
    k.ma,
    k.khoi,
    k.nhom_ten,
    k.nhom_ma,
    k.nhom_truoc,
    k.muc_do,
    k.loai_cau,
    k.de_bai,
    k.gia_thiet,
    k.anh,
    k.lua_chon,
    k.menh_de,
    k.dap_an,
    k.nguon,
    k.created_at,
    fn_giaibai_mon(k.nhanh) AS mon,
    y.id AS yc_id,
    y.nguoi_giai AS yc_nguoi_giai,
    y.nguoi_giai_ten AS yc_nguoi_giai_ten,
    y.trang_thai AS yc_trang_thai,
    y.han_at AS yc_han_at,
    y.created_at AS yc_created_at,
    y.ghi_chu AS yc_ghi_chu,
    k.loi_giai_ai,
    k.dap_an_ai,
    k.ai_model,
    k.ai_de_xuat_at
   FROM k
     LEFT JOIN LATERAL ( SELECT n.nhanh,
            n.id,
            n.key,
            n.ghi_chu,
            n.nguoi_yeu_cau,
            n.created_at,
            n.xu_ly_at,
            n.nguoi_giai,
            n.trang_thai,
            n.han_at,
            n.nop_at,
            n.cap_nhat_at,
            n.loi_giai_nhap,
            n.anh_nhap,
            n.dap_an_nhap,
            n.tu_choi_lan,
            n.ly_do_tu_choi,
            n.tu_choi_at,
            n.duyet_boi,
            n.duyet_at,
            n.so_ky_tu,
            n.so_cong_thuc,
            n.ma,
            n.khoi,
            n.nhom_ten,
            n.nhom_ma,
            n.nhom_truoc,
            n.muc_do,
            n.loai_cau,
            n.de_bai,
            n.gia_thiet,
            n.anh,
            n.lua_chon,
            n.menh_de,
            n.dap_an,
            n.bai_loi_giai,
            n.mon,
            n.dang_giu,
            n.qua_han,
            n.nguoi_giai_ten,
            n.duyet_boi_ten,
            n.giay_giai,
            n.loi_giai_ai,
            n.ai_model,
            n.che_do
           FROM v_giaibai_nhan n
          WHERE n.nhanh = k.nhanh AND n.key = k.key AND n.dang_giu
         LIMIT 1) y ON true;
```

### v_giaibai_hoan_thien

| cột | kiểu |
|---|---|
| nhanh | text |
| key | text |
| ma | text |
| khoi | text |
| nhom_ten | text |
| nhom_ma | text |
| nhom_truoc | text |
| muc_do | smallint |
| loai_cau | text |
| de_bai | text |
| gia_thiet | text |
| anh | text |
| lua_chon | jsonb |
| menh_de | jsonb |
| dap_an | text |
| nguon | text |
| created_at | timestamp with time zone |
| mon | text |
| yc_id | uuid |
| yc_nguoi_giai | uuid |
| yc_nguoi_giai_ten | text |
| yc_trang_thai | text |
| yc_han_at | timestamp with time zone |
| yc_created_at | timestamp with time zone |
| yc_ghi_chu | text |
| loi_giai_ai | text |
| dap_an_ai | text |
| ai_model | text |
| ai_de_xuat_at | timestamp with time zone |

```sql
WITH k AS (
         SELECT 'toan'::text AS nhanh,
            c.ma_cau AS key,
            c.ma_cau AS ma,
            b.khoi,
            b.ten_dang AS nhom_ten,
            b.ma_dang AS nhom_ma,
            b.ten_chuyen_de AS nhom_truoc,
            b.muc_do,
            c.loai_cau,
            c.noi_dung AS de_bai,
            NULL::text AS gia_thiet,
            c.anh_de AS anh,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai AS loi_giai_ai,
            NULL::text AS dap_an_ai,
            'claude_code'::text AS ai_model,
            c.ai_de_xuat_at
           FROM dai_cau_hoi c
             JOIN dai_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.nguon_giai = 'ai'::text AND c.giai_method = 'claude_code'::text AND c.da_duyet = false
        UNION ALL
         SELECT 'khtn'::text AS text,
            c.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai,
            NULL::text AS text,
            'claude_code'::text AS text,
            c.ai_de_xuat_at
           FROM khtn_cau_hoi c
             JOIN khtn_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.nguon_giai = 'ai'::text AND c.giai_method = 'claude_code'::text AND c.da_duyet = false
        UNION ALL
         SELECT 'vatly'::text AS text,
            c.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai,
            NULL::text AS text,
            'claude_code'::text AS text,
            c.ai_de_xuat_at
           FROM vatly_cau_hoi c
             JOIN vatly_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.nguon_giai = 'ai'::text AND c.giai_method = 'claude_code'::text AND c.da_duyet = false
        UNION ALL
         SELECT 'hoahoc'::text AS text,
            c.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai,
            NULL::text AS text,
            'claude_code'::text AS text,
            c.ai_de_xuat_at
           FROM hoahoc_cau_hoi c
             JOIN hoahoc_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.nguon_giai = 'ai'::text AND c.giai_method = 'claude_code'::text AND c.da_duyet = false
        UNION ALL
         SELECT 'hgt'::text AS text,
            c.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.nguon,
            c.created_at,
            c.loi_giai,
            NULL::text AS text,
            'claude_code'::text AS text,
            c.ai_de_xuat_at
           FROM hgt_cau_hoi c
             JOIN hgt_ban_do b ON b.ma_dang = c.dang_chinh
          WHERE c.xoa_at IS NULL AND c.nguon_giai = 'ai'::text AND c.giai_method = 'claude_code'::text AND c.da_duyet = false
        UNION ALL
         SELECT 'hinh_baitoan'::text AS text,
            b.id::text AS id,
            b.ma,
            m.khoi,
            m.ten,
            m.ma,
            'Mô hình'::text AS text,
            NULL::smallint AS int2,
            'bai_toan_goc'::text AS text,
            b.phat_bieu,
            concat_ws('
'::text, m.gia_thiet, m.gia_thiet_them, b.gia_thiet_phu, b.gia_thiet_rieng) AS concat_ws,
            COALESCE(b.anh_chuan, m.anh_cau_hinh) AS "coalesce",
            NULL::jsonb AS jsonb,
            NULL::jsonb AS jsonb,
            NULL::text AS text,
            'le'::text AS text,
            b.created_at,
            cg.loi_giai,
            NULL::text AS text,
            'claude_code'::text AS text,
            cg.updated_at
           FROM hinh_cach_giai cg
             JOIN hinh_baitoan b ON b.id = cg.baitoan_id
             JOIN hinh_mo_hinh m ON m.id = b.mo_hinh_id
          WHERE cg.nguon_giai = 'ai'::text AND cg.giai_method = 'claude_code'::text AND cg.da_duyet = false AND NOT (EXISTS ( SELECT 1
                   FROM hinh_cach_giai x
                  WHERE x.baitoan_id = b.id AND x.id <> cg.id AND (x.loi_giai IS NOT NULL OR x.anh_loi_giai IS NOT NULL))) AND NOT fn_hinh_co_phu_thuoc_cho(b.id)
        UNION ALL
         SELECT 'hinh_bien_the'::text AS text,
            v.id::text AS id,
            (b.ma || ' · BT'::text) || v.thu_tu,
            m.khoi,
            m.ten,
            m.ma,
            'Mô hình'::text AS text,
            NULL::smallint AS int2,
            'bien_the_'::text || v.kieu,
            v.de_bai,
            concat_ws('
'::text, m.gia_thiet, m.gia_thiet_them, b.gia_thiet_phu, b.gia_thiet_rieng) AS concat_ws,
            COALESCE(v.anh, b.anh_chuan, m.anh_cau_hinh) AS "coalesce",
            NULL::jsonb AS jsonb,
            NULL::jsonb AS jsonb,
            NULL::text AS text,
            'le'::text AS text,
            v.created_at,
            v.loi_giai,
            NULL::text AS text,
            'claude_code'::text AS text,
            v.updated_at
           FROM hinh_baitoan_bien_the v
             JOIN hinh_baitoan b ON b.id = v.baitoan_id
             JOIN hinh_mo_hinh m ON m.id = b.mo_hinh_id
          WHERE v.nguon_giai = 'ai'::text AND v.giai_method = 'claude_code'::text AND v.da_duyet = false
        )
 SELECT k.nhanh,
    k.key,
    k.ma,
    k.khoi,
    k.nhom_ten,
    k.nhom_ma,
    k.nhom_truoc,
    k.muc_do,
    k.loai_cau,
    k.de_bai,
    k.gia_thiet,
    k.anh,
    k.lua_chon,
    k.menh_de,
    k.dap_an,
    k.nguon,
    k.created_at,
    fn_giaibai_mon(k.nhanh) AS mon,
    y.id AS yc_id,
    y.nguoi_giai AS yc_nguoi_giai,
    y.nguoi_giai_ten AS yc_nguoi_giai_ten,
    y.trang_thai AS yc_trang_thai,
    y.han_at AS yc_han_at,
    y.created_at AS yc_created_at,
    y.ghi_chu AS yc_ghi_chu,
    k.loi_giai_ai,
    k.dap_an_ai,
    k.ai_model,
    k.ai_de_xuat_at
   FROM k
     LEFT JOIN LATERAL ( SELECT n.nhanh,
            n.id,
            n.key,
            n.ghi_chu,
            n.nguoi_yeu_cau,
            n.created_at,
            n.xu_ly_at,
            n.nguoi_giai,
            n.trang_thai,
            n.han_at,
            n.nop_at,
            n.cap_nhat_at,
            n.loi_giai_nhap,
            n.anh_nhap,
            n.dap_an_nhap,
            n.tu_choi_lan,
            n.ly_do_tu_choi,
            n.tu_choi_at,
            n.duyet_boi,
            n.duyet_at,
            n.so_ky_tu,
            n.so_cong_thuc,
            n.ma,
            n.khoi,
            n.nhom_ten,
            n.nhom_ma,
            n.nhom_truoc,
            n.muc_do,
            n.loai_cau,
            n.de_bai,
            n.gia_thiet,
            n.anh,
            n.lua_chon,
            n.menh_de,
            n.dap_an,
            n.bai_loi_giai,
            n.mon,
            n.dang_giu,
            n.qua_han,
            n.nguoi_giai_ten,
            n.duyet_boi_ten,
            n.giay_giai,
            n.loi_giai_ai,
            n.ai_model,
            n.che_do
           FROM v_giaibai_nhan n
          WHERE n.nhanh = k.nhanh AND n.key = k.key AND n.dang_giu
         LIMIT 1) y ON true;
```

### v_giaibai_nhan

| cột | kiểu |
|---|---|
| nhanh | text |
| id | uuid |
| key | text |
| ghi_chu | text |
| nguoi_yeu_cau | uuid |
| created_at | timestamp with time zone |
| xu_ly_at | timestamp with time zone |
| nguoi_giai | uuid |
| trang_thai | text |
| han_at | timestamp with time zone |
| nop_at | timestamp with time zone |
| cap_nhat_at | timestamp with time zone |
| loi_giai_nhap | text |
| anh_nhap | text |
| dap_an_nhap | text |
| tu_choi_lan | integer |
| ly_do_tu_choi | text |
| tu_choi_at | timestamp with time zone |
| duyet_boi | uuid |
| duyet_at | timestamp with time zone |
| so_ky_tu | integer |
| so_cong_thuc | integer |
| ma | text |
| khoi | text |
| nhom_ten | text |
| nhom_ma | text |
| nhom_truoc | text |
| muc_do | smallint |
| loai_cau | text |
| de_bai | text |
| gia_thiet | text |
| anh | text |
| lua_chon | jsonb |
| menh_de | jsonb |
| dap_an | text |
| bai_loi_giai | text |
| mon | text |
| dang_giu | boolean |
| qua_han | boolean |
| nguoi_giai_ten | text |
| duyet_boi_ten | text |
| giay_giai | integer |
| loi_giai_ai | text |
| ai_model | text |
| che_do | text |
| y_nhap | jsonb |

```sql
WITH k AS (
         SELECT 'toan'::text AS nhanh,
            y.id,
            y.ma_cau,
            y.ghi_chu,
            y.nguoi_yeu_cau,
            y.created_at,
            y.xu_ly_at,
            y.nguoi_giai,
            y.trang_thai,
            y.han_at,
            y.nop_at,
            y.cap_nhat_at,
            y.loi_giai_nhap,
            y.anh_nhap,
            y.dap_an_nhap,
            y.tu_choi_lan,
            y.ly_do_tu_choi,
            y.tu_choi_at,
            y.duyet_boi,
            y.duyet_at,
            y.so_ky_tu,
            y.so_cong_thuc,
            y.loi_giai_ai,
            y.ai_model,
            y.che_do,
            y.y_nhap,
            y.ma_cau AS key,
            c.ma_cau AS ma,
            b.khoi,
            b.ten_dang AS nhom_ten,
            b.ma_dang AS nhom_ma,
            b.ten_chuyen_de AS nhom_truoc,
            b.muc_do,
            c.loai_cau,
            c.noi_dung AS de_bai,
            NULL::text AS gia_thiet,
            c.anh_de AS anh,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.loi_giai AS bai_loi_giai
           FROM dai_cau_hoi_yeu_cau_giai y
             JOIN dai_cau_hoi c ON c.ma_cau = y.ma_cau
             JOIN dai_ban_do b ON b.ma_dang = c.dang_chinh
        UNION ALL
         SELECT 'khtn'::text AS text,
            y.id,
            y.ma_cau,
            y.ghi_chu,
            y.nguoi_yeu_cau,
            y.created_at,
            y.xu_ly_at,
            y.nguoi_giai,
            y.trang_thai,
            y.han_at,
            y.nop_at,
            y.cap_nhat_at,
            y.loi_giai_nhap,
            y.anh_nhap,
            y.dap_an_nhap,
            y.tu_choi_lan,
            y.ly_do_tu_choi,
            y.tu_choi_at,
            y.duyet_boi,
            y.duyet_at,
            y.so_ky_tu,
            y.so_cong_thuc,
            y.loi_giai_ai,
            y.ai_model,
            y.che_do,
            y.y_nhap,
            y.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.loi_giai
           FROM khtn_cau_hoi_yeu_cau_giai y
             JOIN khtn_cau_hoi c ON c.ma_cau = y.ma_cau
             JOIN khtn_ban_do b ON b.ma_dang = c.dang_chinh
        UNION ALL
         SELECT 'vatly'::text AS text,
            y.id,
            y.ma_cau,
            y.ghi_chu,
            y.nguoi_yeu_cau,
            y.created_at,
            y.xu_ly_at,
            y.nguoi_giai,
            y.trang_thai,
            y.han_at,
            y.nop_at,
            y.cap_nhat_at,
            y.loi_giai_nhap,
            y.anh_nhap,
            y.dap_an_nhap,
            y.tu_choi_lan,
            y.ly_do_tu_choi,
            y.tu_choi_at,
            y.duyet_boi,
            y.duyet_at,
            y.so_ky_tu,
            y.so_cong_thuc,
            y.loi_giai_ai,
            y.ai_model,
            y.che_do,
            y.y_nhap,
            y.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.loi_giai
           FROM vatly_cau_hoi_yeu_cau_giai y
             JOIN vatly_cau_hoi c ON c.ma_cau = y.ma_cau
             JOIN vatly_ban_do b ON b.ma_dang = c.dang_chinh
        UNION ALL
         SELECT 'hoahoc'::text AS text,
            y.id,
            y.ma_cau,
            y.ghi_chu,
            y.nguoi_yeu_cau,
            y.created_at,
            y.xu_ly_at,
            y.nguoi_giai,
            y.trang_thai,
            y.han_at,
            y.nop_at,
            y.cap_nhat_at,
            y.loi_giai_nhap,
            y.anh_nhap,
            y.dap_an_nhap,
            y.tu_choi_lan,
            y.ly_do_tu_choi,
            y.tu_choi_at,
            y.duyet_boi,
            y.duyet_at,
            y.so_ky_tu,
            y.so_cong_thuc,
            y.loi_giai_ai,
            y.ai_model,
            y.che_do,
            y.y_nhap,
            y.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.loi_giai
           FROM hoahoc_cau_hoi_yeu_cau_giai y
             JOIN hoahoc_cau_hoi c ON c.ma_cau = y.ma_cau
             JOIN hoahoc_ban_do b ON b.ma_dang = c.dang_chinh
        UNION ALL
         SELECT 'hgt'::text AS text,
            y.id,
            y.ma_cau,
            y.ghi_chu,
            y.nguoi_yeu_cau,
            y.created_at,
            y.xu_ly_at,
            y.nguoi_giai,
            y.trang_thai,
            y.han_at,
            y.nop_at,
            y.cap_nhat_at,
            y.loi_giai_nhap,
            y.anh_nhap,
            y.dap_an_nhap,
            y.tu_choi_lan,
            y.ly_do_tu_choi,
            y.tu_choi_at,
            y.duyet_boi,
            y.duyet_at,
            y.so_ky_tu,
            y.so_cong_thuc,
            y.loi_giai_ai,
            y.ai_model,
            y.che_do,
            y.y_nhap,
            y.ma_cau,
            c.ma_cau,
            b.khoi,
            b.ten_dang,
            b.ma_dang,
            b.ten_chuyen_de,
            b.muc_do,
            c.loai_cau,
            c.noi_dung,
            NULL::text AS text,
            c.anh_de,
            c.lua_chon,
            c.menh_de,
            c.dap_an,
            c.loi_giai
           FROM hgt_cau_hoi_yeu_cau_giai y
             JOIN hgt_cau_hoi c ON c.ma_cau = y.ma_cau
             JOIN hgt_ban_do b ON b.ma_dang = c.dang_chinh
        ), h AS (
         SELECT 'hinh_baitoan'::text AS nhanh,
            y.id,
            y.baitoan_id::text AS key,
            y.ghi_chu,
            y.nguoi_yeu_cau,
            y.created_at,
            y.xu_ly_at,
            y.nguoi_giai,
            y.trang_thai,
            y.han_at,
            y.nop_at,
            y.cap_nhat_at,
            y.loi_giai_nhap,
            y.anh_nhap,
            y.dap_an_nhap,
            y.tu_choi_lan,
            y.ly_do_tu_choi,
            y.tu_choi_at,
            y.duyet_boi,
            y.duyet_at,
            y.so_ky_tu,
            y.so_cong_thuc,
            b.ma,
            m.khoi,
            m.ten AS nhom_ten,
            m.ma AS nhom_ma,
            'Mô hình'::text AS nhom_truoc,
            NULL::smallint AS muc_do,
            'bai_toan_goc'::text AS loai_cau,
            b.phat_bieu AS de_bai,
            concat_ws('
'::text, m.gia_thiet, m.gia_thiet_them, b.gia_thiet_phu, b.gia_thiet_rieng) AS gia_thiet,
            COALESCE(b.anh_chuan, m.anh_cau_hinh) AS anh,
            NULL::jsonb AS lua_chon,
            NULL::jsonb AS menh_de,
            NULL::text AS dap_an,
            ( SELECT cg.loi_giai
                   FROM hinh_cach_giai cg
                  WHERE cg.baitoan_id = b.id AND (cg.loi_giai IS NOT NULL OR cg.anh_loi_giai IS NOT NULL)
                  ORDER BY cg.la_mac_dinh DESC, cg.thu_tu
                 LIMIT 1) AS bai_loi_giai,
            y.loi_giai_ai,
            y.ai_model,
            y.che_do,
            y.y_nhap
           FROM hinh_baitoan_yeu_cau_giai y
             JOIN hinh_baitoan b ON b.id = y.baitoan_id
             JOIN hinh_mo_hinh m ON m.id = b.mo_hinh_id
        UNION ALL
         SELECT 'hinh_bien_the'::text AS text,
            y.id,
            y.bien_the_id::text AS bien_the_id,
            y.ghi_chu,
            y.nguoi_yeu_cau,
            y.created_at,
            y.xu_ly_at,
            y.nguoi_giai,
            y.trang_thai,
            y.han_at,
            y.nop_at,
            y.cap_nhat_at,
            y.loi_giai_nhap,
            y.anh_nhap,
            y.dap_an_nhap,
            y.tu_choi_lan,
            y.ly_do_tu_choi,
            y.tu_choi_at,
            y.duyet_boi,
            y.duyet_at,
            y.so_ky_tu,
            y.so_cong_thuc,
            (b.ma || ' · BT'::text) || v.thu_tu,
            m.khoi,
            m.ten,
            m.ma,
            'Mô hình'::text AS text,
            NULL::smallint AS int2,
            'bien_the_'::text || v.kieu,
            v.de_bai,
            concat_ws('
'::text, m.gia_thiet, m.gia_thiet_them, b.gia_thiet_phu, b.gia_thiet_rieng) AS concat_ws,
            COALESCE(v.anh, b.anh_chuan, m.anh_cau_hinh) AS "coalesce",
            NULL::jsonb AS jsonb,
            NULL::jsonb AS jsonb,
            NULL::text AS text,
            v.loi_giai,
            y.loi_giai_ai,
            y.ai_model,
            y.che_do,
            y.y_nhap
           FROM hinh_bien_the_yeu_cau_giai y
             JOIN hinh_baitoan_bien_the v ON v.id = y.bien_the_id
             JOIN hinh_baitoan b ON b.id = v.baitoan_id
             JOIN hinh_mo_hinh m ON m.id = b.mo_hinh_id
        ), u AS (
         SELECT k.nhanh,
            k.id,
            k.key,
            k.ghi_chu,
            k.nguoi_yeu_cau,
            k.created_at,
            k.xu_ly_at,
            k.nguoi_giai,
            k.trang_thai,
            k.han_at,
            k.nop_at,
            k.cap_nhat_at,
            k.loi_giai_nhap,
            k.anh_nhap,
            k.dap_an_nhap,
            k.tu_choi_lan,
            k.ly_do_tu_choi,
            k.tu_choi_at,
            k.duyet_boi,
            k.duyet_at,
            k.so_ky_tu,
            k.so_cong_thuc,
            k.ma,
            k.khoi,
            k.nhom_ten,
            k.nhom_ma,
            k.nhom_truoc,
            k.muc_do,
            k.loai_cau,
            k.de_bai,
            k.gia_thiet,
            k.anh,
            k.lua_chon,
            k.menh_de,
            k.dap_an,
            k.bai_loi_giai,
            k.loi_giai_ai,
            k.ai_model,
            k.che_do,
            k.y_nhap
           FROM k
        UNION ALL
         SELECT h.nhanh,
            h.id,
            h.key,
            h.ghi_chu,
            h.nguoi_yeu_cau,
            h.created_at,
            h.xu_ly_at,
            h.nguoi_giai,
            h.trang_thai,
            h.han_at,
            h.nop_at,
            h.cap_nhat_at,
            h.loi_giai_nhap,
            h.anh_nhap,
            h.dap_an_nhap,
            h.tu_choi_lan,
            h.ly_do_tu_choi,
            h.tu_choi_at,
            h.duyet_boi,
            h.duyet_at,
            h.so_ky_tu,
            h.so_cong_thuc,
            h.ma,
            h.khoi,
            h.nhom_ten,
            h.nhom_ma,
            h.nhom_truoc,
            h.muc_do,
            h.loai_cau,
            h.de_bai,
            h.gia_thiet,
            h.anh,
            h.lua_chon,
            h.menh_de,
            h.dap_an,
            h.bai_loi_giai,
            h.loi_giai_ai,
            h.ai_model,
            h.che_do,
            h.y_nhap
           FROM h
        )
 SELECT u.nhanh,
    u.id,
    u.key,
    u.ghi_chu,
    u.nguoi_yeu_cau,
    u.created_at,
    u.xu_ly_at,
    u.nguoi_giai,
    u.trang_thai,
    u.han_at,
    u.nop_at,
    u.cap_nhat_at,
    u.loi_giai_nhap,
    u.anh_nhap,
    u.dap_an_nhap,
    u.tu_choi_lan,
    u.ly_do_tu_choi,
    u.tu_choi_at,
    u.duyet_boi,
    u.duyet_at,
    u.so_ky_tu,
    u.so_cong_thuc,
    u.ma,
    u.khoi,
    u.nhom_ten,
    u.nhom_ma,
    u.nhom_truoc,
    u.muc_do,
    u.loai_cau,
    u.de_bai,
    u.gia_thiet,
    u.anh,
    u.lua_chon,
    u.menh_de,
    u.dap_an,
    u.bai_loi_giai,
    fn_giaibai_mon(u.nhanh) AS mon,
    fn_giaibai_dang_giu(u.trang_thai, u.han_at, u.xu_ly_at) AS dang_giu,
    u.xu_ly_at IS NULL AND (u.trang_thai = ANY (ARRAY['dang_giai'::text, 'can_sua'::text])) AND u.han_at < now() AS qua_han,
    ns.ho_ten AS nguoi_giai_ten,
    nd.ho_ten AS duyet_boi_ten,
    EXTRACT(epoch FROM u.nop_at - u.created_at)::integer AS giay_giai,
    u.loi_giai_ai,
    u.ai_model,
    u.che_do,
    u.y_nhap
   FROM u
     LEFT JOIN nhan_su ns ON ns.id = u.nguoi_giai
     LEFT JOIN nhan_su nd ON nd.id = u.duyet_boi;
```

### v_hinh_chua_giai

| cột | kiểu |
|---|---|
| loai | text |
| id | uuid |
| ma | text |
| khoi | text |
| mo_hinh_ma | text |
| mo_hinh_ten | text |
| gia_thiet | text |
| de_bai | text |
| anh | text |
| kieu | text |
| created_at | timestamp with time zone |
| yeu_cau_id | uuid |
| yeu_cau_at | timestamp with time zone |
| yeu_cau_ghi_chu | text |
| yeu_cau_nguoi_giai | uuid |
| yeu_cau_nguoi_giai_ten | text |
| yeu_cau_trang_thai | text |
| loi_giai_ai | text |
| dap_an_ai | text |
| ai_model | text |
| ai_de_xuat_at | timestamp with time zone |

```sql
SELECT 'baitoan'::text AS loai,
    b.id,
    b.ma,
    m.khoi,
    m.ma AS mo_hinh_ma,
    m.ten AS mo_hinh_ten,
    concat_ws('
'::text, m.gia_thiet, m.gia_thiet_them, b.gia_thiet_phu, b.gia_thiet_rieng) AS gia_thiet,
    b.phat_bieu AS de_bai,
    COALESCE(b.anh_chuan, m.anh_cau_hinh) AS anh,
    NULL::text AS kieu,
    b.created_at,
    y.id AS yeu_cau_id,
    y.created_at AS yeu_cau_at,
    y.ghi_chu AS yeu_cau_ghi_chu,
    y.nguoi_giai AS yeu_cau_nguoi_giai,
    ns.ho_ten AS yeu_cau_nguoi_giai_ten,
    y.trang_thai AS yeu_cau_trang_thai,
    b.loi_giai_ai,
    b.dap_an_ai,
    b.ai_model,
    b.ai_de_xuat_at
   FROM hinh_baitoan b
     JOIN hinh_mo_hinh m ON m.id = b.mo_hinh_id
     LEFT JOIN hinh_baitoan_yeu_cau_giai y ON y.baitoan_id = b.id AND fn_giaibai_dang_giu(y.trang_thai, y.han_at, y.xu_ly_at)
     LEFT JOIN nhan_su ns ON ns.id = y.nguoi_giai
  WHERE NOT (EXISTS ( SELECT 1
           FROM hinh_cach_giai cg
          WHERE cg.baitoan_id = b.id AND (cg.loi_giai IS NOT NULL OR cg.anh_loi_giai IS NOT NULL)))
UNION ALL
 SELECT 'bien_the'::text AS loai,
    v.id,
    (b.ma || ' · BT'::text) || v.thu_tu AS ma,
    m.khoi,
    m.ma AS mo_hinh_ma,
    m.ten AS mo_hinh_ten,
    concat_ws('
'::text, m.gia_thiet, m.gia_thiet_them, b.gia_thiet_phu, b.gia_thiet_rieng) AS gia_thiet,
    v.de_bai,
    COALESCE(v.anh, b.anh_chuan, m.anh_cau_hinh) AS anh,
    v.kieu,
    v.created_at,
    y.id AS yeu_cau_id,
    y.created_at AS yeu_cau_at,
    y.ghi_chu AS yeu_cau_ghi_chu,
    y.nguoi_giai AS yeu_cau_nguoi_giai,
    ns.ho_ten AS yeu_cau_nguoi_giai_ten,
    y.trang_thai AS yeu_cau_trang_thai,
    v.loi_giai_ai,
    v.dap_an_ai,
    v.ai_model,
    v.ai_de_xuat_at
   FROM hinh_baitoan_bien_the v
     JOIN hinh_baitoan b ON b.id = v.baitoan_id
     JOIN hinh_mo_hinh m ON m.id = b.mo_hinh_id
     LEFT JOIN hinh_bien_the_yeu_cau_giai y ON y.bien_the_id = v.id AND fn_giaibai_dang_giu(y.trang_thai, y.han_at, y.xu_ly_at)
     LEFT JOIN nhan_su ns ON ns.id = y.nguoi_giai
  WHERE v.loi_giai IS NULL AND v.anh_loi_giai IS NULL;
```

### v_khao_sat_cum_toa

| cột | kiểu |
|---|---|
| toa | text |
| tang | smallint |
| so_hs | bigint |
| don_doc | boolean |
| hs | text[] |

```sql
SELECT toa,
    tang,
    count(*) AS so_hs,
    count(*) = 1 AS don_doc,
    array_agg(ho_ten ORDER BY ho_ten) AS hs
   FROM hoc_sinh
  WHERE trang_thai = 'dang_hoc'::text AND noi_o_loai = 'chung_cu'::text AND toa IS NOT NULL
  GROUP BY toa, tang;
```

### v_khao_sat_cum_truong

| cột | kiểu |
|---|---|
| truong_hoc | text |
| lop_truong | text |
| so_hs | bigint |
| don_doc | boolean |
| hs | text[] |

```sql
SELECT truong_hoc,
    lop_truong,
    count(*) AS so_hs,
    count(*) = 1 AS don_doc,
    array_agg(ho_ten ORDER BY ho_ten) AS hs
   FROM hoc_sinh
  WHERE trang_thai = 'dang_hoc'::text AND truong_hoc IS NOT NULL
  GROUP BY truong_hoc, lop_truong;
```

### v_khao_sat_kenh

| cột | kiểu |
|---|---|
| quen_tu | text |
| quan_he | text |
| so_canh | bigint |
| so_hai_chieu | bigint |

```sql
SELECT quen_tu,
    quan_he,
    count(*) AS so_canh,
    count(*) FILTER (WHERE (EXISTS ( SELECT 1
           FROM khao_sat_hs_quan_he r
          WHERE r.loai = 'biet'::text AND r.tu_hoc_sinh_id = q.den_hoc_sinh_id AND r.den_hoc_sinh_id = q.tu_hoc_sinh_id))) AS so_hai_chieu
   FROM khao_sat_hs_quan_he q
  WHERE loai = 'biet'::text AND den_hoc_sinh_id IS NOT NULL
  GROUP BY quen_tu, quan_he;
```

### v_khao_sat_lead

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| ho_ten | text |
| khoi | text |
| ph_ten | text |
| ph_sdt | text |
| uu_tien | boolean |
| so_lead | bigint |
| leads | jsonb |

```sql
SELECT h.id AS hoc_sinh_id,
    h.ho_ten,
    h.khoi,
    ph.ho_ten AS ph_ten,
    ph.so_dien_thoai AS ph_sdt,
    h.bo_me_ban_ph_lop = 'co'::text OR h.bo_me_chuc_vu_toa = 'co'::text AS uu_tien,
    count(*) AS so_lead,
    jsonb_agg(jsonb_build_object('id', r.id, 'ten', r.ten_goc, 'ghi_chu', r.ghi_chu_goc, 'da_khop', r.den_hoc_sinh_id IS NOT NULL) ORDER BY r.id) AS leads
   FROM khao_sat_hs_quan_he r
     JOIN hoc_sinh h ON h.id = r.tu_hoc_sinh_id
     LEFT JOIN phu_huynh ph ON ph.id = h.phu_huynh_id
  WHERE r.loai = 'muon_ru'::text
  GROUP BY h.id, h.ho_ten, h.khoi, ph.ho_ten, ph.so_dien_thoai, h.bo_me_ban_ph_lop, h.bo_me_chuc_vu_toa
  ORDER BY (count(*)) DESC, h.ho_ten;
```

### v_khao_sat_vector

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| ho_ten | text |
| khoi | text |
| truong_hoc | text |
| lop_truong | text |
| toa | text |
| tang | smallint |
| ly_do_vao | text |
| bo_me_ban_ph_lop | text |
| bo_me_chuc_vu_toa | text |
| nghe_bo_me | text |
| ph_ten | text |
| ph_sdt | text |
| nguoi_ru | text |
| so_da_ru | bigint |
| so_da_ru_co | bigint |
| so_muon_ru | bigint |
| so_biet | bigint |
| uu_tien | boolean |
| nop_luc | timestamp with time zone |

```sql
SELECT h.id AS hoc_sinh_id,
    h.ho_ten,
    h.khoi,
    h.truong_hoc,
    h.lop_truong,
    h.toa,
    h.tang,
    h.ly_do_vao,
    h.bo_me_ban_ph_lop,
    h.bo_me_chuc_vu_toa,
    h.nghe_bo_me,
    ph.ho_ten AS ph_ten,
    ph.so_dien_thoai AS ph_sdt,
    ( SELECT string_agg(r.ten_goc, ', '::text) AS string_agg
           FROM khao_sat_hs_quan_he r
          WHERE r.tu_hoc_sinh_id = h.id AND r.loai = 'duoc_ru_boi'::text) AS nguoi_ru,
    ( SELECT count(*) AS count
           FROM khao_sat_hs_quan_he r
          WHERE r.tu_hoc_sinh_id = h.id AND r.loai = 'da_ru'::text) AS so_da_ru,
    ( SELECT count(*) AS count
           FROM khao_sat_hs_quan_he r
          WHERE r.tu_hoc_sinh_id = h.id AND r.loai = 'da_ru'::text AND r.ket_qua_ru = 'co'::text) AS so_da_ru_co,
    ( SELECT count(*) AS count
           FROM khao_sat_hs_quan_he r
          WHERE r.tu_hoc_sinh_id = h.id AND r.loai = 'muon_ru'::text) AS so_muon_ru,
    ( SELECT count(*) AS count
           FROM khao_sat_hs_quan_he r
          WHERE r.tu_hoc_sinh_id = h.id AND r.loai = 'biet'::text) AS so_biet,
    h.bo_me_ban_ph_lop = 'co'::text OR h.bo_me_chuc_vu_toa = 'co'::text AS uu_tien,
    k.nop_luc
   FROM khao_sat_hs k
     JOIN hoc_sinh h ON h.id = k.hoc_sinh_id
     LEFT JOIN phu_huynh ph ON ph.id = h.phu_huynh_id
  ORDER BY (( SELECT count(*) AS count
           FROM khao_sat_hs_quan_he r
          WHERE r.tu_hoc_sinh_id = h.id AND r.loai = 'da_ru'::text AND r.ket_qua_ru = 'co'::text)) DESC, (h.bo_me_ban_ph_lop = 'co'::text OR h.bo_me_chuc_vu_toa = 'co'::text) DESC, h.ho_ten;
```

### v_kho_bdm_de_xuat

| cột | kiểu |
|---|---|
| ma_cau | text |
| dang_bai_id | text |
| kho | text |

```sql
SELECT dai_bdm_de_xuat.ma_cau,
    dai_bdm_de_xuat.dang_bai_id,
    dai_bdm_de_xuat.kho
   FROM dai_bdm_de_xuat
UNION ALL
 SELECT hgt_bdm_de_xuat.ma_cau,
    hgt_bdm_de_xuat.dang_bai_id,
    hgt_bdm_de_xuat.kho
   FROM hgt_bdm_de_xuat
UNION ALL
 SELECT khtn_bdm_de_xuat.ma_cau,
    khtn_bdm_de_xuat.dang_bai_id,
    khtn_bdm_de_xuat.kho
   FROM khtn_bdm_de_xuat
UNION ALL
 SELECT vatly_bdm_de_xuat.ma_cau,
    vatly_bdm_de_xuat.dang_bai_id,
    vatly_bdm_de_xuat.kho
   FROM vatly_bdm_de_xuat
UNION ALL
 SELECT hoahoc_bdm_de_xuat.ma_cau,
    hoahoc_bdm_de_xuat.dang_bai_id,
    hoahoc_bdm_de_xuat.kho
   FROM hoahoc_bdm_de_xuat;
```

### v_kho_bdm_gan_cau

| cột | kiểu |
|---|---|
| ma_cau | text |
| dang_bai_id | text |
| kho | text |

```sql
SELECT dai_bdm_gan_cau.ma_cau,
    dai_bdm_gan_cau.dang_bai_id,
    dai_bdm_gan_cau.kho
   FROM dai_bdm_gan_cau
UNION ALL
 SELECT hgt_bdm_gan_cau.ma_cau,
    hgt_bdm_gan_cau.dang_bai_id,
    hgt_bdm_gan_cau.kho
   FROM hgt_bdm_gan_cau
UNION ALL
 SELECT khtn_bdm_gan_cau.ma_cau,
    khtn_bdm_gan_cau.dang_bai_id,
    khtn_bdm_gan_cau.kho
   FROM khtn_bdm_gan_cau
UNION ALL
 SELECT vatly_bdm_gan_cau.ma_cau,
    vatly_bdm_gan_cau.dang_bai_id,
    vatly_bdm_gan_cau.kho
   FROM vatly_bdm_gan_cau
UNION ALL
 SELECT hoahoc_bdm_gan_cau.ma_cau,
    hoahoc_bdm_gan_cau.dang_bai_id,
    hoahoc_bdm_gan_cau.kho
   FROM hoahoc_bdm_gan_cau;
```

### v_kho_cau_hoi

| cột | kiểu |
|---|---|
| ma_cau | text |
| parent_ma_cau | text |
| kho | text |

```sql
SELECT dai_cau_hoi.ma_cau,
    dai_cau_hoi.parent_ma_cau,
    dai_cau_hoi.kho
   FROM dai_cau_hoi
UNION ALL
 SELECT hgt_cau_hoi.ma_cau,
    hgt_cau_hoi.parent_ma_cau,
    hgt_cau_hoi.kho
   FROM hgt_cau_hoi
UNION ALL
 SELECT khtn_cau_hoi.ma_cau,
    khtn_cau_hoi.parent_ma_cau,
    khtn_cau_hoi.kho
   FROM khtn_cau_hoi
UNION ALL
 SELECT vatly_cau_hoi.ma_cau,
    vatly_cau_hoi.parent_ma_cau,
    vatly_cau_hoi.kho
   FROM vatly_cau_hoi
UNION ALL
 SELECT hoahoc_cau_hoi.ma_cau,
    hoahoc_cau_hoi.parent_ma_cau,
    hoahoc_cau_hoi.kho
   FROM hoahoc_cau_hoi;
```

### v_mcq_loi_hs

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| mon | text |
| ma_dang | text |
| ma_cau | text |
| form_tn_id | uuid |
| rule_ma | text |
| cham_at | timestamp with time zone |

```sql
SELECT bl.hoc_sinh_id,
    bt.mon,
    btc.ma_dang,
    btc.ma_cau,
    btc.form_tn_id,
    btc.lua_chon_rule[((blc.dap_an_hs #>> '{}'::text[])::integer) + 1] AS rule_ma,
    blc.cham_at
   FROM bai_lam_cau blc
     JOIN bai_test_cau btc ON btc.id = blc.bai_test_cau_id
     JOIN bai_lam bl ON bl.id = blc.bai_lam_id
     JOIN bai_test bt ON bt.id = bl.bai_test_id
  WHERE btc.form_tn_id IS NOT NULL AND blc.verdict = 'wrong'::text AND jsonb_typeof(blc.dap_an_hs) = 'number'::text;
```

### v_ph_hoc_online

| cột | kiểu |
|---|---|
| hoc_sinh_id | uuid |
| ngay | date |
| mon | text |
| nhom | text |
| so_luot | integer |
| so_cau | integer |
| so_dung | integer |
| so_sai | integer |
| thoi_gian_giay | integer |

```sql
WITH luot AS (
         SELECT bl.id AS bai_lam_id,
            bl.hoc_sinh_id,
            (blc.cham_at AT TIME ZONE 'Asia/Ho_Chi_Minh'::text)::date AS ngay,
            bt.mon,
                CASE bt.loai
                    WHEN 'tu_luyen'::text THEN 'tu_luyen'::text
                    WHEN 'bo_tro'::text THEN 'bo_tro'::text
                    WHEN 'bo_tro_test'::text THEN 'bo_tro'::text
                    WHEN 'retest'::text THEN 'retest'::text
                    ELSE 'hoc_tu_dau'::text
                END AS nhom,
            count(*) AS so_cau,
            count(*) FILTER (WHERE blc.verdict = 'correct'::text) AS so_dung,
            LEAST(GREATEST(0, EXTRACT(epoch FROM max(blc.cham_at) - min(blc.cham_at))::integer), 2700) AS giay
           FROM bai_lam_cau blc
             JOIN bai_lam bl ON bl.id = blc.bai_lam_id
             JOIN bai_test bt ON bt.id = bl.bai_test_id
          WHERE blc.verdict IS NOT NULL AND (bt.loai = ANY (ARRAY['tu_luyen'::text, 'bo_tro'::text, 'bo_tro_test'::text, 'retest'::text, 'htd_luyen'::text, 'htd_test'::text]))
          GROUP BY bl.id, bl.hoc_sinh_id, ((blc.cham_at AT TIME ZONE 'Asia/Ho_Chi_Minh'::text)::date), bt.mon, bt.loai
        )
 SELECT hoc_sinh_id,
    ngay,
    mon,
    nhom,
    count(*)::integer AS so_luot,
    sum(so_cau)::integer AS so_cau,
    sum(so_dung)::integer AS so_dung,
    (sum(so_cau) - sum(so_dung))::integer AS so_sai,
    sum(giay)::integer AS thoi_gian_giay
   FROM luot
  GROUP BY hoc_sinh_id, ngay, mon, nhom;
```

## Triggers

| bảng | trigger | timing | event | function |
|---|---|---|---|---|
| anh_ban_do | trg_anh_ban_do_sync_ca_test_cau | AFTER | UPDATE | tg_ban_do_sync_ca_test_cau |
| anh_cau_hoi | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| anh_cau_hoi | trg_chan_xoa_cau_dang_dung | BEFORE | DELETE | _kho_chan_xoa_cau_dang_dung |
| anh_cau_hoi | trg_de_thi_dien_dang | AFTER | UPDATE | _trg_de_thi_dien_dang |
| anh_cau_hoi | trg_kho_cau_duyet_nguon | BEFORE | INSERT/UPDATE | _kho_cau_duyet_nguon |
| anh_cau_hoi | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| anh_cau_hoi | trg_log_kho_cau_anh | AFTER | DELETE/UPDATE | log_kho_cau |
| anh_cau_hoi | trg_log_kho_sua | AFTER | UPDATE | _trg_log_kho_sua |
| bai_cau_bao_loi | trg_bao_sai_dien_kho | BEFORE | INSERT | _bao_sai_dien_kho |
| bai_lam | trg_bai_lam_thi | BEFORE | INSERT/UPDATE | _trg_bai_lam_thi |
| bai_lam | trg_bt_nhom_treo_dong | AFTER | UPDATE | _bt_nhom_treo_dong_tg |
| bai_lam | trg_btyeu_retest_lam | AFTER | UPDATE | _trg_btyeu_retest_lam |
| bai_lam | trg_chuoi_moc | AFTER | UPDATE | _trg_chuoi_moc |
| bai_lam | trg_htd_test_nop | AFTER | UPDATE | trg_htd_test_nop |
| bai_lam | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| bai_lam | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| bai_lam | trg_thu_thach_nop | AFTER | UPDATE | trg_thu_thach_nop |
| bai_lam | zz_hs_so_ban | BEFORE | INSERT/DELETE/UPDATE | _hs_so_ban_tg |
| bai_lam_cau | trg_bai_lam_cau_thi | BEFORE | INSERT/UPDATE | _trg_bai_lam_cau_thi |
| bai_lam_cau | trg_btyeu_retest_cau | AFTER | INSERT/UPDATE | _trg_btyeu_retest_cau |
| bai_lam_cau | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| bai_lam_cau | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| bai_lam_cau | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| bai_lam_cau | zz_hs_so_ban | BEFORE | INSERT/DELETE/UPDATE | _hs_so_ban_tg |
| bai_test | trg_bai_test_mat_phieu_dong | BEFORE | UPDATE | _bai_test_mat_phieu_dong |
| bai_test | trg_ta_retest_push_badge | AFTER | INSERT | _trg_ta_retest_push |
| bai_test | zz_hs_so_ban | BEFORE | UPDATE | _hs_so_ban_tg |
| bai_test_cau | tg_bt_dang_ph_auto_dang1 | AFTER | INSERT | fn_bt_tu_phat_hanh_dang1 |
| bai_test_cau | trg_bai_test_cau_chu_tn | BEFORE | INSERT/UPDATE | _trg_bai_test_cau_chu_tn |
| bai_test_cau | trg_bai_test_cau_to_o | BEFORE | INSERT | _trg_bai_test_cau_to_o |
| bai_test_cau | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| bai_test_cau_phat_hanh | trg_btc_phat_hanh_log | AFTER | INSERT/UPDATE | _trg_btc_phat_hanh_log |
| ban_be_loi_moi | ban_be_loi_moi_log | AFTER | INSERT/DELETE/UPDATE | _the_gioi_ghi_log |
| bao_cao_chuyen_mon_tuan | bao_cao_chuyen_mon_tuan_log_trg | AFTER | INSERT/UPDATE | _bcmt_ghi_log |
| bao_cao_ph_ky | trg_bao_cao_ph_ky_log | AFTER | INSERT/DELETE/UPDATE | _bao_cao_ph_ky_ghi_log |
| bao_cao_ph_ky | trg_bao_cao_ph_ky_quyen_cong_bo | BEFORE | INSERT/UPDATE | _bao_cao_ph_ky_quyen_cong_bo |
| bao_cao_ph_ky | trg_bao_cao_ph_ky_truoc | BEFORE | INSERT/UPDATE | _bao_cao_ph_ky_truoc |
| bao_cao_ph_preset | trg_bao_cao_ph_preset_touch | BEFORE | UPDATE | bao_cao_ph_preset_touch |
| bao_cao_tuan_khoi | bao_cao_tuan_khoi_log_trg | AFTER | INSERT/UPDATE | _bctk_ghi_log |
| bao_loi | trg_bao_loi_hs_hom_thu | AFTER | INSERT | _bao_loi_hs_gui_hom_thu |
| bao_loi | trg_log_bao_loi | BEFORE | UPDATE | log_bao_loi |
| bc_ky_kh_mau | trg_bc_ky_kh_mau_kiem | BEFORE | INSERT/UPDATE | _bc_ky_dm_kiem |
| bc_ky_kh_mau | trg_bc_ky_kh_mau_log | AFTER | INSERT/UPDATE | _bc_ky_dm_ghi_log |
| bc_ky_nx_lua_chon | trg_bc_ky_nx_lua_chon_kiem | BEFORE | INSERT/UPDATE | _bc_ky_dm_kiem |
| bc_ky_nx_lua_chon | trg_bc_ky_nx_lua_chon_log | AFTER | INSERT/UPDATE | _bc_ky_dm_ghi_log |
| bc_ky_nx_muc | trg_bc_ky_nx_muc_kiem | BEFORE | INSERT/UPDATE | _bc_ky_dm_kiem |
| bc_ky_nx_muc | trg_bc_ky_nx_muc_log | AFTER | INSERT/UPDATE | _bc_ky_dm_ghi_log |
| bc_ky_so_lieu | trg_bc_ky_so_lieu_log | BEFORE | DELETE/UPDATE | _bc_ky_so_lieu_log |
| bo_tro_de_xuat | trg_bo_tro_de_xuat_log | AFTER | INSERT/UPDATE | _btk_ghi_log |
| bo_tro_hinh | trg_bthinh_log | AFTER | INSERT/UPDATE | _trg_bthinh_log |
| bo_tro_hinh | trg_bthinh_suc_chua | BEFORE | INSERT/UPDATE | _trg_bthinh_suc_chua |
| bo_tro_yeu | trg_bt_hd_sau_case | AFTER | UPDATE | _trg_bt_hd_sau_case |
| bo_tro_yeu | trg_btyeu_ban_do_luc_mo | BEFORE | INSERT | _btyeu_ban_do_luc_mo |
| bt_grades | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| bt_grades | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| bt_grades | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| btvn_ai_lan | trg_ai_luot | AFTER | INSERT/UPDATE | _ai_tg_btvn |
| btvn_ket_qua | trg_btvn_bu_exp_buoi_me | AFTER | INSERT/UPDATE | _trg_btvn_bu_exp_buoi_me |
| btvn_nop_anh | tg_btvn_nop_anh_touch | AFTER | INSERT/DELETE/UPDATE | fn_btvn_nop_touch |
| buoi_hoc | trg_btnhe_dong_case | AFTER | UPDATE | _trg_btnhe_dong_case |
| buoi_hoc | trg_buoi_bo_tro_gan_ca | BEFORE | UPDATE | _trg_buoi_bo_tro_gan_ca |
| buoi_hoc | trg_buoi_bo_tro_khoa_ngay | BEFORE | UPDATE | _trg_buoi_bo_tro_khoa_ngay |
| buoi_hoc | trg_buoi_dv_bu | AFTER | UPDATE | _trg_buoi_dv_bu |
| buoi_hoc | trg_buoi_giai_log | AFTER | UPDATE | _buoi_giai_log |
| buoi_hoc | trg_buoi_hoc_huy_exp | AFTER | UPDATE | _trg_buoi_hoc_huy_exp |
| buoi_hoc | trg_buoi_hoc_online_log | AFTER | UPDATE | _trg_buoi_hoc_online_log |
| buoi_hoc | trg_buoi_hoc_phase_log | AFTER | UPDATE | _trg_buoi_hoc_phase_log |
| buoi_hoc | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| buoi_hoc | trg_ta_buoi_hoc_push_badge | AFTER | INSERT/UPDATE | _trg_ta_buoi_hoc_push |
| buoi_hoc_hs | trg_bthinh_mot_buoi_cho_hoc | BEFORE | INSERT | _trg_bthinh_mot_buoi_cho_hoc |
| buoi_hoc_hs | trg_btnhe_diem_danh_khoa | BEFORE | UPDATE | _trg_btnhe_diem_danh_khoa |
| buoi_hoc_hs | trg_btyeu_mot_buoi_cho_hoc | BEFORE | INSERT | _trg_btyeu_mot_buoi_cho_hoc |
| buoi_hoc_hs | trg_hh_dv_bu_del | AFTER | DELETE | _trg_hh_dv_bu |
| buoi_hoc_hs | trg_hh_dv_bu_ins | AFTER | INSERT | _trg_hh_dv_bu |
| buoi_hoc_hs | trg_hh_dv_bu_upd | AFTER | UPDATE | _trg_hh_dv_bu |
| ca_bo_tro | trg_ca_bo_tro_phong | BEFORE | INSERT/UPDATE | _trg_ca_bo_tro_phong |
| ca_test | tg_ca_test_phan_cong | BEFORE | INSERT | fn_ca_test_phan_cong_mac_dinh |
| ca_test | trg_log_ca_test | AFTER | INSERT/UPDATE | log_ca_test |
| ca_test_cau_kq | tg_ca_test_kq_diem | BEFORE | INSERT/UPDATE | fn_ca_test_kq_diem |
| canh_bao_yeu | trg_btyeu_bao_dong_vao_case | AFTER | INSERT | _trg_btyeu_bao_dong_vao_case |
| chi_khoan | tg_chi_khoan_bf | BEFORE | INSERT/UPDATE | trg_chi_khoan_bf |
| chi_khoan | tg_chi_khoan_log | AFTER | INSERT/UPDATE | trg_chi_khoan_log |
| chi_nhan_tien | tg_chi_nhan_tien_log | BEFORE | INSERT/DELETE/UPDATE | trg_chi_nhan_tien_log |
| chi_so | tg_chi_so_bf | BEFORE | INSERT/DELETE/UPDATE | trg_chi_so_bf |
| chuoi_ngay_nghi | a_hs_so_moc | AFTER | INSERT/DELETE/UPDATE/TRUNCATE | _hs_so_moc_tg |
| claude_phien | trg_claude_phien_lich_su | AFTER | INSERT/UPDATE | _phien_ghi_lich_su |
| claude_phien | trg_claude_phien_touch | BEFORE | UPDATE | _phien_touch |
| claude_phien_tin | trg_ai_phien_tin | AFTER | INSERT/UPDATE | _ai_tg_phien_tin |
| claude_phien_tin | trg_claude_phien_tin_bump | AFTER | INSERT | _phien_tin_bump |
| claude_phien_tin | trg_claude_phien_tin_touch | BEFORE | UPDATE | _phien_touch |
| dai_ban_do | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_ban_do | trg_dai_ban_do_sync_ca_test_cau | AFTER | UPDATE | tg_ban_do_sync_ca_test_cau |
| dai_ban_do | trg_dai_ban_do_xoa_dong_bo_btyeu | AFTER | DELETE | _trg_btyeu_dong_bo_dang_ban_do |
| dai_ban_do | trg_dai_ban_do_xoa_mem_dong_bo_btyeu | AFTER | UPDATE | _trg_btyeu_dong_bo_dang_ban_do |
| dai_bdm_cau_chua_khop | trg_bdm_cau_chua_khop_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_cau_chua_khop | trg_dai_bdm_cau_chua_khop_cam_ds | BEFORE | INSERT | _bdm_cam_dung_sai |
| dai_bdm_cau_thieu_dang | trg_dai_bdm_cau_thieu_dang_cam_ds | BEFORE | INSERT | _bdm_cam_dung_sai |
| dai_bdm_chu_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| dai_bdm_chu_de | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_chu_de | trg_bdm_chu_de_khoa_vung | BEFORE | INSERT/UPDATE | _trg_bdm_chu_de_khoa_vung |
| dai_bdm_chu_de | trg_bdm_chu_de_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_chu_de | trg_bdm_chu_de_thu_tu | BEFORE | INSERT | _bdm_thu_tu |
| dai_bdm_chu_de | trg_bdm_chu_de_touch | BEFORE | UPDATE | _bdm_touch |
| dai_bdm_chuyen_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| dai_bdm_chuyen_de | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_chuyen_de | trg_bdm_chuyen_de_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_chuyen_de | trg_bdm_chuyen_de_touch | BEFORE | UPDATE | _bdm_touch |
| dai_bdm_dang_bai | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| dai_bdm_dang_bai | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_dang_bai | trg_bdm_dang_bai_bump | AFTER | INSERT/DELETE/UPDATE | _bdm_bump_nhom |
| dai_bdm_dang_bai | trg_bdm_dang_bai_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_dang_bai | trg_bdm_dang_bai_thu_tu | BEFORE | INSERT | _bdm_thu_tu |
| dai_bdm_dang_bai | trg_bdm_dang_bai_touch | BEFORE | UPDATE | _bdm_touch |
| dai_bdm_dang_bai | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| dai_bdm_dang_bai | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| dai_bdm_de_xuat | kho_cau_dang_dexuat | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| dai_bdm_de_xuat | trg_dai_bdm_de_xuat_cam_ds | BEFORE | INSERT | _bdm_cam_dung_sai |
| dai_bdm_de_xuat | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| dai_bdm_de_xuat | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| dai_bdm_de_xuat | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| dai_bdm_doi_ung | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_doi_ung | trg_bdm_doi_ung_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_doi_ung_cum | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_doi_ung_cum | trg_bdm_doi_ung_cum_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_gan_cau | kho_cau_dang_gan | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| dai_bdm_gan_cau | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_gan_cau | trg_bdm_gan_cau_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_gan_cau | trg_dai_bdm_gan_cau_cam_ds | BEFORE | INSERT | _bdm_cam_dung_sai |
| dai_bdm_gan_cau | trg_dai_bdm_gan_cau_tu_duyet | AFTER | INSERT/UPDATE | _bdm_tu_duyet_sau_gan |
| dai_bdm_gan_cau | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| dai_bdm_gan_cau | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| dai_bdm_gan_cau | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| dai_bdm_kho_ds | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_kho_ds | trg_dai_bdm_kho_ds_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_kho_ds | trg_dai_bdm_kho_ds_tu_duyet | AFTER | INSERT/UPDATE | _bdm_tu_duyet_sau_gan |
| dai_bdm_nhom | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| dai_bdm_nhom | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_nhom | trg_bdm_nhom_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_nhom | trg_bdm_nhom_thu_tu | BEFORE | INSERT | _bdm_thu_tu |
| dai_bdm_nhom | trg_bdm_nhom_tien_de_cung_o | AFTER | UPDATE | _bdm_tien_de_cung_o |
| dai_bdm_nhom | trg_bdm_nhom_touch | BEFORE | UPDATE | _bdm_touch |
| dai_bdm_nhom_tien_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| dai_bdm_nhom_tien_de | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_nhom_tien_de | trg_bdm_nhom_tien_de_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_nhom_tien_de | trg_bdm_tien_de_kiem | BEFORE | INSERT/UPDATE | _bdm_tien_de_kiem |
| dai_bdm_o | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| dai_bdm_o | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_bdm_o | trg_bdm_o_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| dai_bdm_o | trg_bdm_o_thu_tu | BEFORE | INSERT | _bdm_thu_tu |
| dai_cau_form_dien | dai_cau_form_dien_kiem | BEFORE | INSERT/UPDATE | dai_cau_form_dien_kiem |
| dai_cau_form_tn | dai_cau_form_tn_kiem | BEFORE | INSERT/UPDATE | dai_cau_form_tn_kiem |
| dai_cau_form_tn | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_cau_hoi | dai_cau_hoi_thu_hoi_dien | AFTER | UPDATE | dai_cau_form_dien_thu_hoi |
| dai_cau_hoi | dai_cau_hoi_thu_hoi_form_tn | AFTER | UPDATE | _trg_thu_hoi_form_tn |
| dai_cau_hoi | kho_cau_dang_cau | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang_cau |
| dai_cau_hoi | trg_a_kho_y_ghep | BEFORE | INSERT/UPDATE | _trg_kho_y_ghep |
| dai_cau_hoi | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| dai_cau_hoi | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| dai_cau_hoi | trg_chan_xoa_cau_dang_dung | BEFORE | DELETE | _kho_chan_xoa_cau_dang_dung |
| dai_cau_hoi | trg_dai_cau_nguon_loai | BEFORE | INSERT | _trg_dai_cau_nguon_loai |
| dai_cau_hoi | trg_de_thi_dien_dang | AFTER | UPDATE | _trg_de_thi_dien_dang |
| dai_cau_hoi | trg_kho_cau_duyet_nguon | BEFORE | INSERT/UPDATE | _kho_cau_duyet_nguon |
| dai_cau_hoi | trg_kho_y_lan_y_khac_ins | AFTER | INSERT | _trg_kho_y_lan_y_khac |
| dai_cau_hoi | trg_kho_y_lan_y_khac_upd | AFTER | UPDATE | _trg_kho_y_lan_y_khac |
| dai_cau_hoi | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| dai_cau_hoi | trg_log_kho_cau_dai | AFTER | DELETE/UPDATE | log_kho_cau |
| dai_cau_hoi | trg_log_kho_sua | AFTER | UPDATE | _trg_log_kho_sua |
| dai_cau_hoi | trg_sync_menh_de | AFTER | INSERT/UPDATE | _trg_sync_dai_menh_de |
| dai_cau_hoi | zzz_dai_kho_chuan | BEFORE | INSERT/UPDATE | _trg_dai_kho_chuan |
| dai_cau_hoi_yeu_cau_giai | dai_cau_hoi_yeu_cau_giai_claude_dong | BEFORE | UPDATE | fn_giaibai_tg_claude_dong |
| dai_cau_khuon | trg_dai_cau_khuon_log | BEFORE | INSERT/DELETE/UPDATE | _trg_kho_cau_khuon_log |
| dai_cau_lop | trg_dai_cau_lop_truoc_sua | BEFORE | UPDATE | _dai_cau_lop_truoc_sua |
| dai_cau_menh_de | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| dai_cau_menh_de | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| dang_ky_test | trg_log_dang_ky_test | AFTER | INSERT/DELETE/UPDATE | _lich_test_ghi_log |
| dang_ky_test | trg_updated_dang_ky_test | BEFORE | UPDATE | _lich_test_cham_updated |
| danhgia_ai_job | trg_ai_luot | AFTER | INSERT/UPDATE | _ai_tg_danh_gia |
| diem_thi | tg_diem_thi_tinh | BEFORE | INSERT/UPDATE | fn_diem_thi_tinh |
| gami_exp_ledger | trg_gami_exp_ledger_buoi_huy | AFTER | INSERT | _trg_gami_exp_ledger_buoi_huy |
| gami_grades | tg_gami_grades_mt_diem | BEFORE | INSERT/UPDATE | _tg_gami_grades_mt_diem |
| gami_grades | tg_gami_grades_mt_tong | AFTER | INSERT/DELETE/UPDATE | _tg_gami_grades_mt_tong |
| gami_grades | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| gami_grades | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| gami_grades | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| gami_session_problems | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| gay_de_xuat | trg_log_gay_de_xuat | AFTER | INSERT/UPDATE | log_gay_de_xuat |
| gay_ledger | hom_thu_gay_trg | AFTER | INSERT/UPDATE | _hom_thu_tg_gay |
| gay_ledger | trg_log_gay_ledger | AFTER | INSERT/UPDATE | log_gay_ledger |
| giai_thuong | trg_giai_thuong_check_slot | BEFORE | INSERT | giai_thuong_check_slot |
| giai_thuong_xs_khoi | trg_giai_thuong_xs_khoi_log | AFTER | INSERT/DELETE/UPDATE | _giai_thuong_xs_khoi_log_tg |
| gtt_ca | gtt_ca_bo_mt_trg | AFTER | INSERT | _gtt_ca_bo_mt_trg |
| gtt_ca | gtt_ca_ghi_vet_trg | AFTER | INSERT/DELETE/UPDATE | _gtt_ca_ghi_vet |
| gtt_ca | gtt_ca_kiem_trg | BEFORE | INSERT/UPDATE | _gtt_ca_kiem |
| gtt_ca_mt | gtt_ca_mt_trg | BEFORE | INSERT/DELETE | _gtt_ca_mt_trg |
| han_nop_ngoai_le | tg_han_nop_ngoai_le_log | AFTER | INSERT/DELETE/UPDATE | trg_han_nop_ngoai_le_log |
| he_thong_cong_tac | trg_he_thong_cong_tac_log | AFTER | INSERT/UPDATE | _he_thong_cong_tac_ghi_log |
| he_thong_cong_tac | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| hgt_ban_do | trg_hgt_ban_do_sync_ca_test_cau | AFTER | UPDATE | tg_ban_do_sync_ca_test_cau |
| hgt_ban_do | trg_hgt_ban_do_xoa_dong_bo_btyeu | AFTER | DELETE | _trg_btyeu_dong_bo_dang_ban_do |
| hgt_bdm_cau_thieu_dang | trg_hgt_bdm_cau_thieu_dang_cam_ds | BEFORE | INSERT | _bdm_cam_dung_sai |
| hgt_bdm_cau_thieu_dang | trg_hgt_bdm_cau_thieu_dang_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hgt_bdm_de_xuat | kho_cau_dang_dexuat | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| hgt_bdm_de_xuat | trg_hgt_bdm_de_xuat_cam_ds | BEFORE | INSERT | _bdm_cam_dung_sai |
| hgt_bdm_de_xuat | trg_hgt_bdm_de_xuat_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hgt_bdm_de_xuat | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| hgt_bdm_de_xuat | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| hgt_bdm_de_xuat | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| hgt_bdm_gan_cau | kho_cau_dang_gan | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| hgt_bdm_gan_cau | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| hgt_bdm_gan_cau | trg_hgt_bdm_gan_cau_cam_ds | BEFORE | INSERT | _bdm_cam_dung_sai |
| hgt_bdm_gan_cau | trg_hgt_bdm_gan_cau_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hgt_bdm_gan_cau | trg_hgt_bdm_gan_cau_tu_duyet | AFTER | INSERT/UPDATE | _bdm_tu_duyet_sau_gan |
| hgt_bdm_gan_cau | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| hgt_bdm_gan_cau | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| hgt_bdm_gan_cau | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| hgt_bdm_kho_ds | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| hgt_bdm_kho_ds | trg_hgt_bdm_kho_ds_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hgt_bdm_kho_ds | trg_hgt_bdm_kho_ds_tu_duyet | AFTER | INSERT/UPDATE | _bdm_tu_duyet_sau_gan |
| hgt_cau_form_tn | hgt_cau_form_tn_kiem | BEFORE | INSERT/UPDATE | hgt_cau_form_tn_kiem |
| hgt_cau_form_tn | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| hgt_cau_hoi | hgt_cau_hoi_thu_hoi_form_tn | AFTER | UPDATE | _trg_thu_hoi_form_tn |
| hgt_cau_hoi | kho_cau_dang_cau | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang_cau |
| hgt_cau_hoi | trg_bdm_cay_ban | AFTER | INSERT/DELETE/UPDATE | _trg_bdm_cay_ban |
| hgt_cau_hoi | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| hgt_cau_hoi | trg_chan_xoa_cau_dang_dung | BEFORE | DELETE | _kho_chan_xoa_cau_dang_dung |
| hgt_cau_hoi | trg_de_thi_dien_dang | AFTER | UPDATE | _trg_de_thi_dien_dang |
| hgt_cau_hoi | trg_kho_cau_duyet_nguon | BEFORE | INSERT/UPDATE | _kho_cau_duyet_nguon |
| hgt_cau_hoi | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| hgt_cau_hoi | trg_log_kho_cau_hgt | AFTER | DELETE/UPDATE | log_kho_cau |
| hgt_cau_hoi | trg_log_kho_sua | AFTER | UPDATE | _trg_log_kho_sua |
| hgt_cau_hoi | trg_sync_menh_de | AFTER | INSERT/UPDATE | _trg_sync_hgt_menh_de |
| hgt_cau_hoi_yeu_cau_giai | hgt_cau_hoi_yeu_cau_giai_claude_dong | BEFORE | UPDATE | fn_giaibai_tg_claude_dong |
| hgt_cau_khuon | trg_hgt_cau_khuon_log | BEFORE | INSERT/DELETE/UPDATE | _trg_kho_cau_khuon_log |
| hgt_cau_menh_de | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| hgt_cau_menh_de | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| hinh_bai | trg_hinh_bai_dong_bo_chuyen_de | AFTER | UPDATE | _hinh_bai_dong_bo_chuyen_de |
| hinh_bai | trg_hinh_bai_trang_thai_log | AFTER | UPDATE | _hl_bai_ghi_log |
| hinh_baitoan | hinh_baitoan_gen_ma_trg | BEFORE | INSERT/UPDATE | hinh_baitoan_gen_ma |
| hinh_baitoan | trg_ban_do_khoa | BEFORE | INSERT/DELETE | _ban_do_khoa_ghi |
| hinh_baitoan_bien_the | hinh_bien_the_thu_hoi_dien | AFTER | UPDATE | hinh_form_dien_thu_hoi |
| hinh_baitoan_bo_de | trg_hl_bai_bo_de_khoi | BEFORE | INSERT/UPDATE | _hl_trg_nhan_khoi_bai |
| hinh_baitoan_bo_de | trg_hl_bai_bo_de_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hinh_baitoan_dang | trg_hl_bai_dang_khoi | BEFORE | INSERT/UPDATE | _hl_trg_nhan_khoi_bai |
| hinh_baitoan_dang | trg_hl_bai_dang_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hinh_baitoan_do_kho | trg_hl_bai_do_kho_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hinh_baitoan_yeu_cau_giai | hinh_baitoan_yeu_cau_giai_claude_dong | BEFORE | UPDATE | fn_giaibai_tg_claude_dong |
| hinh_bien_the_yeu_cau_giai | hinh_bien_the_yeu_cau_giai_claude_dong | BEFORE | UPDATE | fn_giaibai_tg_claude_dong |
| hinh_cach_giai | hinh_cach_giai_thu_hoi_dien | AFTER | UPDATE | hinh_form_dien_thu_hoi |
| hinh_form_dien | hinh_form_dien_kiem | BEFORE | INSERT/UPDATE | hinh_form_dien_kiem |
| hinh_hoc_bai | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hinh_hoc_bai_ly_thuyet | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hinh_hoc_bai_y | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hinh_hoc_bai_y | trg_hh_bai_y_lan | AFTER | UPDATE | _trg_hh_bai_y_lan |
| hinh_hoc_bai_y | trg_hh_bai_y_moc | BEFORE | UPDATE | _trg_hh_bai_y_moc |
| hinh_hoc_ban_do | trg_hinh_hoc_ban_do_xoa_dong_bo_btyeu | AFTER | DELETE | _trg_btyeu_dong_bo_dang_ban_do |
| hinh_hoc_cau_form_tn | hinh_hoc_cau_form_tn_kiem | BEFORE | INSERT/UPDATE | hinh_hoc_cau_form_tn_kiem |
| hinh_hoc_cau_hoi | trg_a_hh_y_ghep | BEFORE | INSERT/UPDATE | _trg_hh_y_ghep |
| hinh_hoc_cau_hoi | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| hinh_hoc_cau_hoi | trg_chan_xoa_cau_dang_dung | BEFORE | DELETE | _kho_chan_xoa_cau_dang_dung |
| hinh_hoc_cau_hoi | trg_de_thi_dien_dang | AFTER | UPDATE | _trg_de_thi_dien_dang |
| hinh_hoc_cau_hoi | trg_hh_y_lan_y_khac_ins | AFTER | INSERT | _trg_hh_y_lan_y_khac |
| hinh_hoc_cau_hoi | trg_hh_y_lan_y_khac_upd | AFTER | UPDATE | _trg_hh_y_lan_y_khac |
| hinh_hoc_cau_hoi | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| hinh_hoc_cau_lop | trg_hinh_hoc_cau_lop_truoc_sua | BEFORE | UPDATE | _hinh_hoc_cau_lop_truoc_sua |
| hinh_hoc_cau_so_do | hinh_hoc_cau_so_do_updated_at | BEFORE | UPDATE | _hh_so_do_cham_updated_at |
| hinh_mo_hinh | hinh_mo_hinh_neo_chk_trg | BEFORE | INSERT/UPDATE | hinh_mo_hinh_neo_chk |
| hinh_mo_hinh | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hinh_mo_hinh | trg_hl_mo_hinh_khop_nhom | BEFORE | INSERT/UPDATE | _hl_mo_hinh_khop_nhom |
| hinh_mo_hinh | trg_hl_mo_hinh_vai_chk | BEFORE | UPDATE | _hl_mo_hinh_vai_chk |
| hinh_mo_hinh_cha | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hinh_mo_hinh_cha | trg_hl_canh_vai_chk | BEFORE | INSERT/UPDATE | _hl_canh_vai_chk |
| hinh_mo_hinh_ly_thuyet | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hinh_nhom_bai_su_kien | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hinh_nhom_bai_su_kien | trg_hl_nhom_bai_su_kien_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hinh_nhom_mo_hinh | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hinh_nhom_mo_hinh | trg_hl_nhom_mh_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hinh_nhom_mo_hinh | trg_hl_nhom_mh_thu_tu | BEFORE | INSERT | _hl_nhom_mh_thu_tu |
| hinh_thanh_vien_su_kien | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hinh_thanh_vien_su_kien | trg_hl_thanh_vien_su_kien_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hinh_thanh_vien_su_kien | trg_hl_tv_su_kien_chk | BEFORE | INSERT/UPDATE | _hl_tv_su_kien_chk |
| hinh_y | hinh_y_bump_bai | AFTER | INSERT/DELETE/UPDATE | _hl_y_bump_bai |
| hinh_y_bo_de | trg_hl_y_bo_de_khoi | BEFORE | INSERT/UPDATE | _hl_trg_nhan_khoi |
| hinh_y_bo_de | trg_hl_y_bo_de_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hinh_y_dang | trg_hl_y_dang_khoi | BEFORE | INSERT/UPDATE | _hl_trg_nhan_khoi |
| hinh_y_dang | trg_hl_y_dang_log | AFTER | INSERT/DELETE/UPDATE | _bdm_ghi_log |
| hinh_y_nhan_de_xuat | trg_hl_y_nhan_dx_khoi | BEFORE | INSERT/UPDATE | _hl_trg_nhan_khoi |
| hoa_don | trg_log_hoa_don | AFTER | INSERT/UPDATE | log_hoa_don |
| hoahoc_ban_do | trg_hoahoc_ban_do_sync_ca_test_cau | AFTER | UPDATE | tg_ban_do_sync_ca_test_cau |
| hoahoc_ban_do | trg_hoahoc_ban_do_xoa_dong_bo_btyeu | AFTER | DELETE | _trg_btyeu_dong_bo_dang_ban_do |
| hoahoc_bdm_chu_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hoahoc_bdm_chu_de | trg_hoahoc_bdm_chu_de_log | AFTER | INSERT/DELETE/UPDATE | _hoahoc_bdm_ghi_log |
| hoahoc_bdm_chu_de | trg_hoahoc_bdm_chu_de_thu_tu | BEFORE | INSERT | _hoahoc_bdm_thu_tu |
| hoahoc_bdm_chu_de | trg_hoahoc_bdm_chu_de_touch | BEFORE | UPDATE | _bdm_touch |
| hoahoc_bdm_chuyen_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hoahoc_bdm_chuyen_de | trg_hoahoc_bdm_chuyen_de_log | AFTER | INSERT/DELETE/UPDATE | _hoahoc_bdm_ghi_log |
| hoahoc_bdm_chuyen_de | trg_hoahoc_bdm_chuyen_de_touch | BEFORE | UPDATE | _bdm_touch |
| hoahoc_bdm_dang_bai | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hoahoc_bdm_dang_bai | trg_hoahoc_bdm_dang_bai_bump | AFTER | INSERT/DELETE/UPDATE | _hoahoc_bdm_bump_nhom |
| hoahoc_bdm_dang_bai | trg_hoahoc_bdm_dang_bai_log | AFTER | INSERT/DELETE/UPDATE | _hoahoc_bdm_ghi_log |
| hoahoc_bdm_dang_bai | trg_hoahoc_bdm_dang_bai_thu_tu | BEFORE | INSERT | _hoahoc_bdm_thu_tu |
| hoahoc_bdm_dang_bai | trg_hoahoc_bdm_dang_bai_touch | BEFORE | UPDATE | _bdm_touch |
| hoahoc_bdm_dang_bai | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| hoahoc_bdm_dang_bai | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| hoahoc_bdm_de_xuat | kho_cau_dang_dexuat | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| hoahoc_bdm_de_xuat | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| hoahoc_bdm_de_xuat | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| hoahoc_bdm_de_xuat | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| hoahoc_bdm_gan_cau | kho_cau_dang_gan | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| hoahoc_bdm_gan_cau | trg_hoahoc_bdm_gan_cau_log | AFTER | INSERT/DELETE/UPDATE | _hoahoc_bdm_ghi_log |
| hoahoc_bdm_gan_cau | trg_hoahoc_bdm_gan_cau_tu_duyet | AFTER | INSERT/UPDATE | _bdm_tu_duyet_sau_gan |
| hoahoc_bdm_gan_cau | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| hoahoc_bdm_gan_cau | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| hoahoc_bdm_gan_cau | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| hoahoc_bdm_kho_ds | trg_hoahoc_bdm_kho_ds_log | AFTER | INSERT/DELETE/UPDATE | _hoahoc_bdm_ghi_log |
| hoahoc_bdm_kho_ds | trg_hoahoc_bdm_kho_ds_tu_duyet | AFTER | INSERT/UPDATE | _bdm_tu_duyet_sau_gan |
| hoahoc_bdm_nhom | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hoahoc_bdm_nhom | trg_hoahoc_bdm_nhom_log | AFTER | INSERT/DELETE/UPDATE | _hoahoc_bdm_ghi_log |
| hoahoc_bdm_nhom | trg_hoahoc_bdm_nhom_thu_tu | BEFORE | INSERT | _hoahoc_bdm_thu_tu |
| hoahoc_bdm_nhom | trg_hoahoc_bdm_nhom_tien_de_cung_o | AFTER | UPDATE | _hoahoc_bdm_tien_de_cung_o |
| hoahoc_bdm_nhom | trg_hoahoc_bdm_nhom_touch | BEFORE | UPDATE | _bdm_touch |
| hoahoc_bdm_nhom_tien_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hoahoc_bdm_nhom_tien_de | trg_hoahoc_bdm_nhom_tien_de_log | AFTER | INSERT/DELETE/UPDATE | _hoahoc_bdm_ghi_log |
| hoahoc_bdm_nhom_tien_de | trg_hoahoc_bdm_tien_de_kiem | BEFORE | INSERT/UPDATE | _hoahoc_bdm_tien_de_kiem |
| hoahoc_bdm_o | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| hoahoc_bdm_o | trg_hoahoc_bdm_o_log | AFTER | INSERT/DELETE/UPDATE | _hoahoc_bdm_ghi_log |
| hoahoc_bdm_o | trg_hoahoc_bdm_o_thu_tu | BEFORE | INSERT | _hoahoc_bdm_thu_tu |
| hoahoc_cau_form_tn | hoahoc_cau_form_tn_kiem | BEFORE | INSERT/UPDATE | hoahoc_cau_form_tn_kiem |
| hoahoc_cau_hoi | hoahoc_cau_hoi_thu_hoi_form_tn | AFTER | UPDATE | _trg_thu_hoi_form_tn |
| hoahoc_cau_hoi | kho_cau_dang_cau | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang_cau |
| hoahoc_cau_hoi | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| hoahoc_cau_hoi | trg_chan_xoa_cau_dang_dung | BEFORE | DELETE | _kho_chan_xoa_cau_dang_dung |
| hoahoc_cau_hoi | trg_de_thi_dien_dang | AFTER | UPDATE | _trg_de_thi_dien_dang |
| hoahoc_cau_hoi | trg_kho_cau_duyet_nguon | BEFORE | INSERT/UPDATE | _kho_cau_duyet_nguon |
| hoahoc_cau_hoi | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| hoahoc_cau_hoi | trg_log_kho_cau_hoahoc | AFTER | DELETE/UPDATE | log_kho_cau |
| hoahoc_cau_hoi | trg_log_kho_sua | AFTER | UPDATE | _trg_log_kho_sua |
| hoahoc_cau_hoi_yeu_cau_giai | hoahoc_cau_hoi_yeu_cau_giai_claude_dong | BEFORE | UPDATE | fn_giaibai_tg_claude_dong |
| hoat_dong_phong | trg_log_hoat_dong_phong | AFTER | INSERT/UPDATE | log_hoat_dong_phong |
| hoc_sinh | trg_hs_nghi_tu_roi_lop | AFTER | UPDATE | hs_nghi_tu_roi_lop |
| hoc_sinh | trg_log_he_so_hoc_phi | AFTER | UPDATE | log_he_so_hoc_phi |
| hoc_sinh | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| hoc_sinh | zz_hs_so_ban | BEFORE | UPDATE | _hs_so_ban_tg |
| hoc_sinh_lop | trg_log_hoc_sinh_lop | AFTER | INSERT/UPDATE | log_hoc_sinh_lop |
| hoi_dap_nhan_su | trg_ai_luot | AFTER | INSERT/UPDATE | _ai_tg_hoi |
| hs_giao_dien | hs_giao_dien_log_trg | AFTER | INSERT/UPDATE | _hs_giao_dien_ghi_log |
| hs_moi_buoc | hs_moi_buoc_touch_trg | BEFORE | UPDATE | _hs_moi_buoc_touch |
| hs_moi_tick | hs_moi_tick_log_trg | AFTER | INSERT/DELETE | _hs_moi_tick_log |
| hs_nhan_vat_chinh | hs_nhan_vat_chinh_log_trg | AFTER | INSERT/UPDATE | _hs_nhan_vat_chinh_ghi_log |
| hsta_chot | trg_hsta_chot_log | AFTER | INSERT/DELETE/UPDATE | _hsta_chot_ghi_log |
| kho_bai_y | trg_kho_bai_y_lan | AFTER | UPDATE | _trg_kho_bai_y_lan |
| kho_bai_y | trg_kho_bai_y_moc | BEFORE | UPDATE | _trg_hh_bai_y_moc |
| kho_doi_dang_log | trg_kho_doi_dang_log_dong_bo_btyeu | AFTER | INSERT | _trg_btyeu_dong_bo_dang_ban_do |
| kho_nhan_xet_xu_ly | trg_bao_sai_dong_theo_nhan_xet | AFTER | INSERT | _bao_sai_dong_theo_nhan_xet |
| khtn_ban_do | trg_khtn_ban_do_sync_ca_test_cau | AFTER | UPDATE | tg_ban_do_sync_ca_test_cau |
| khtn_ban_do | trg_khtn_ban_do_xoa_dong_bo_btyeu | AFTER | DELETE | _trg_btyeu_dong_bo_dang_ban_do |
| khtn_bdm_chu_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| khtn_bdm_chu_de | trg_khtn_bdm_chu_de_log | AFTER | INSERT/DELETE/UPDATE | _khtn_bdm_ghi_log |
| khtn_bdm_chu_de | trg_khtn_bdm_chu_de_thu_tu | BEFORE | INSERT | _khtn_bdm_thu_tu |
| khtn_bdm_chu_de | trg_khtn_bdm_chu_de_touch | BEFORE | UPDATE | _bdm_touch |
| khtn_bdm_chuyen_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| khtn_bdm_chuyen_de | trg_khtn_bdm_chuyen_de_log | AFTER | INSERT/DELETE/UPDATE | _khtn_bdm_ghi_log |
| khtn_bdm_chuyen_de | trg_khtn_bdm_chuyen_de_touch | BEFORE | UPDATE | _bdm_touch |
| khtn_bdm_dang_bai | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| khtn_bdm_dang_bai | trg_khtn_bdm_dang_bai_bump | AFTER | INSERT/DELETE/UPDATE | _khtn_bdm_bump_nhom |
| khtn_bdm_dang_bai | trg_khtn_bdm_dang_bai_log | AFTER | INSERT/DELETE/UPDATE | _khtn_bdm_ghi_log |
| khtn_bdm_dang_bai | trg_khtn_bdm_dang_bai_thu_tu | BEFORE | INSERT | _khtn_bdm_thu_tu |
| khtn_bdm_dang_bai | trg_khtn_bdm_dang_bai_touch | BEFORE | UPDATE | _bdm_touch |
| khtn_bdm_dang_bai | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| khtn_bdm_dang_bai | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| khtn_bdm_de_xuat | kho_cau_dang_dexuat | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| khtn_bdm_de_xuat | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| khtn_bdm_de_xuat | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| khtn_bdm_de_xuat | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| khtn_bdm_gan_cau | kho_cau_dang_gan | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| khtn_bdm_gan_cau | trg_khtn_bdm_gan_cau_log | AFTER | INSERT/DELETE/UPDATE | _khtn_bdm_ghi_log |
| khtn_bdm_gan_cau | trg_khtn_bdm_gan_cau_tu_duyet | AFTER | INSERT/UPDATE | _bdm_tu_duyet_sau_gan |
| khtn_bdm_gan_cau | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| khtn_bdm_gan_cau | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| khtn_bdm_gan_cau | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| khtn_bdm_nhom | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| khtn_bdm_nhom | trg_khtn_bdm_nhom_log | AFTER | INSERT/DELETE/UPDATE | _khtn_bdm_ghi_log |
| khtn_bdm_nhom | trg_khtn_bdm_nhom_thu_tu | BEFORE | INSERT | _khtn_bdm_thu_tu |
| khtn_bdm_nhom | trg_khtn_bdm_nhom_tien_de_cung_o | AFTER | UPDATE | _khtn_bdm_tien_de_cung_o |
| khtn_bdm_nhom | trg_khtn_bdm_nhom_touch | BEFORE | UPDATE | _bdm_touch |
| khtn_bdm_nhom_tien_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| khtn_bdm_nhom_tien_de | trg_khtn_bdm_nhom_tien_de_log | AFTER | INSERT/DELETE/UPDATE | _khtn_bdm_ghi_log |
| khtn_bdm_nhom_tien_de | trg_khtn_bdm_tien_de_kiem | BEFORE | INSERT/UPDATE | _khtn_bdm_tien_de_kiem |
| khtn_bdm_o | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| khtn_bdm_o | trg_khtn_bdm_o_log | AFTER | INSERT/DELETE/UPDATE | _khtn_bdm_ghi_log |
| khtn_bdm_o | trg_khtn_bdm_o_thu_tu | BEFORE | INSERT | _khtn_bdm_thu_tu |
| khtn_cau_form_tn | khtn_cau_form_tn_kiem | BEFORE | INSERT/UPDATE | khtn_cau_form_tn_kiem |
| khtn_cau_hoi | kho_cau_dang_cau | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang_cau |
| khtn_cau_hoi | khtn_cau_hoi_thu_hoi_form_tn | AFTER | UPDATE | _trg_thu_hoi_form_tn |
| khtn_cau_hoi | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| khtn_cau_hoi | trg_chan_xoa_cau_dang_dung | BEFORE | DELETE | _kho_chan_xoa_cau_dang_dung |
| khtn_cau_hoi | trg_de_thi_dien_dang | AFTER | UPDATE | _trg_de_thi_dien_dang |
| khtn_cau_hoi | trg_kho_cau_duyet_nguon | BEFORE | INSERT/UPDATE | _kho_cau_duyet_nguon |
| khtn_cau_hoi | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| khtn_cau_hoi | trg_log_kho_cau_khtn | AFTER | DELETE/UPDATE | log_kho_cau |
| khtn_cau_hoi | trg_log_kho_sua | AFTER | UPDATE | _trg_log_kho_sua |
| khtn_cau_hoi_yeu_cau_giai | khtn_cau_hoi_yeu_cau_giai_claude_dong | BEFORE | UPDATE | fn_giaibai_tg_claude_dong |
| ky_hoc | trg_ky_hoc_mo_ph_log | AFTER | INSERT/UPDATE | _ky_hoc_mo_ph_log |
| ky_hoc | trg_ky_hoc_touch | BEFORE | UPDATE | _ky_hoc_touch |
| lich_test_dong | trg_log_lich_test_dong | AFTER | INSERT/DELETE/UPDATE | _lich_test_ghi_log |
| lich_test_khung | trg_lich_test_khung_chan_trung | BEFORE | INSERT/UPDATE | _ts_khung_chan_trung |
| lich_test_khung | trg_log_lich_test_khung | AFTER | INSERT/DELETE/UPDATE | _lich_test_ghi_log |
| lich_test_khung | trg_updated_lich_test_khung | BEFORE | UPDATE | _lich_test_cham_updated |
| mtt_chot | mtt_chot_bat_bien_trg | BEFORE | DELETE/UPDATE | _mtt_chot_bat_bien |
| mtt_cong_bo_lai | mtt_cong_bo_lai_bat_bien_trg | BEFORE | DELETE/UPDATE | _mtt_chot_bat_bien |
| mtt_ke_hoach | mtt_ke_hoach_bat_bien_trg | BEFORE | DELETE/UPDATE | _mtt_chot_bat_bien |
| mtt_lop_chot | mtt_lop_chot_bat_bien_trg | BEFORE | DELETE/UPDATE | _mtt_chot_bat_bien |
| nhan_su | trg_nhan_su_chan_ghi | BEFORE | INSERT/UPDATE | _trg_nhan_su_chan_ghi |
| nhan_su_plan | nhan_su_plan_log_trg | AFTER | INSERT/UPDATE | _nhan_su_plan_ghi_log |
| nhan_su_plan | nhan_su_plan_truoc_trg | BEFORE | INSERT/UPDATE | _nhan_su_plan_truoc |
| nhiem_vu_cau_hinh | a_hs_so_moc | AFTER | INSERT/DELETE/UPDATE/TRUNCATE | _hs_so_moc_tg |
| phan_cong_lop | phan_cong_lop_log_trg | AFTER | INSERT/DELETE/UPDATE | _phan_cong_lop_ghi_log |
| phan_cong_quan_ly_khoi | pcqlk_dong_bo_ghe_trg | AFTER | INSERT/DELETE/UPDATE | _trg_pcqlk_dong_bo_ghe |
| phan_cong_quan_ly_khoi | pcqlk_log_trg | AFTER | INSERT/DELETE/UPDATE | _pcqlk_ghi_log |
| phien_phieu | trg_phien_phieu_lich_su | AFTER | INSERT/UPDATE | _phien_phieu_ghi_lich_su |
| phien_phieu | trg_phien_phieu_touch | BEFORE | UPDATE | _phien_phieu_touch |
| qlht_doi_qua | trg_log_qlht_doi_qua | AFTER | INSERT/UPDATE | log_qlht |
| qlht_qua | trg_log_qlht_qua | AFTER | INSERT/UPDATE | log_qlht |
| qlht_qua_nhap | trg_log_qlht_qua_nhap | AFTER | INSERT/UPDATE | log_qlht |
| qlht_qua_order | trg_log_qlht_qua_order | AFTER | INSERT/UPDATE | log_qlht |
| sk_dang_ky | sk_dang_ky_log_trg | AFTER | INSERT/UPDATE | _sk_dang_ky_log |
| sk_phan_cong | sk_phan_cong_log_trg | AFTER | INSERT/DELETE | _sk_phan_cong_log |
| soan_cum | trg_soan_cum_log | AFTER | INSERT/DELETE/UPDATE | fn_soan_cum_log |
| soan_cum | trg_soan_cum_touch | BEFORE | UPDATE | fn_soan_touch |
| soan_thu_muc | trg_soan_thu_muc_touch | BEFORE | UPDATE | fn_soan_touch |
| sotay_cong_thuc | sotay_cong_thuc_lich_su | AFTER | INSERT/UPDATE | _sotay_ct_ghi_lich_su |
| sotay_cong_thuc | sotay_cong_thuc_truoc_ghi | BEFORE | INSERT/UPDATE | _sotay_ct_truoc_ghi |
| sotay_ct_hinh | sotay_ct_hinh_truoc_sua | BEFORE | UPDATE | _sotay_ct_hinh_truoc_sua |
| ta_cham_cong | ta_cham_cong_gio_ra_tu_duyet | AFTER | UPDATE | _tg_ta_ca_gio_ra_tu_duyet |
| ta_cham_cong | ta_cham_cong_khoa_ky | BEFORE | INSERT/DELETE/UPDATE | _ta_khoa_ky |
| ta_cham_cong | ta_cham_cong_kiem_gio | BEFORE | INSERT/UPDATE | _ta_cham_cong_kiem_gio |
| ta_cham_cong | ta_cham_cong_kiem_tu_choi | BEFORE | UPDATE | _ta_cham_cong_kiem_tu_choi |
| ta_cham_cong | ta_cham_cong_log | AFTER | INSERT/DELETE/UPDATE | _ta_cong_ghi_log |
| ta_cong_viec | ta_cong_viec_ca_tu_duyet | AFTER | INSERT/DELETE/UPDATE | _tg_ta_viec_ca_tu_duyet |
| ta_cong_viec | ta_cong_viec_khoa_ky | BEFORE | INSERT/DELETE/UPDATE | _ta_khoa_ky |
| ta_cong_viec | ta_cong_viec_kiem | BEFORE | INSERT/UPDATE | _ta_cong_viec_kiem |
| ta_cong_viec | ta_cong_viec_log | AFTER | INSERT/DELETE/UPDATE | _ta_cong_ghi_log |
| ta_don_gia | ta_don_gia_khoa_ky | BEFORE | INSERT | _ta_don_gia_khoa_ky |
| ta_don_gia | ta_don_gia_kiem_sua | BEFORE | DELETE/UPDATE | _ta_don_gia_kiem_sua |
| ta_don_gia | ta_don_gia_log | AFTER | INSERT/UPDATE | _ta_cong_ghi_log |
| ta_loai_viec | ta_loai_viec_kiem | BEFORE | INSERT/DELETE/UPDATE | _ta_loai_viec_kiem |
| ta_loai_viec | ta_loai_viec_log | AFTER | INSERT/UPDATE | _ta_cong_ghi_log |
| ta_luong_ky | ta_luong_ky_bat_bien | BEFORE | DELETE/UPDATE | _ta_luong_ky_bat_bien |
| ta_luong_ky_dong | ta_luong_ky_dong_bat_bien | BEFORE | DELETE/UPDATE | _ta_luong_ky_bat_bien |
| ta_luong_lop | ta_luong_lop_kiem | BEFORE | INSERT/DELETE/UPDATE | _ta_luong_lop_kiem |
| ta_luong_lop | ta_luong_lop_log | AFTER | INSERT/UPDATE | _ta_cong_ghi_log |
| tai_lieu | trg_de_test_chi_nguon_mt | BEFORE | INSERT/UPDATE | _de_test_chi_nguon_mt |
| tai_lieu | trg_et_khong_tron_ban_do | BEFORE | INSERT/UPDATE | _et_khong_tron_ban_do |
| tai_lieu | trg_gtt_theo_ngay_day | AFTER | INSERT/UPDATE | _gtt_theo_ngay_day |
| tai_lieu | trg_kho_test_roi_hinh | AFTER | INSERT/UPDATE | _trg_kho_test_roi_hinh |
| tai_lieu | trg_kho_test_roi_ma_de | AFTER | INSERT/UPDATE | _trg_kho_test_roi_ma_de |
| tai_lieu | trg_tai_lieu_duyet_log | AFTER | UPDATE | _trg_tai_lieu_duyet_log |
| tai_lieu | trg_tai_lieu_mo_hs_log | AFTER | UPDATE | _trg_tai_lieu_mo_hs_log |
| tai_lieu | trg_tl_dong_bo_cau_hinh_in | AFTER | UPDATE | _tl_dong_bo_cau_hinh_in |
| tai_lieu_cau | trg_kho_test_roi_cau_ins | AFTER | INSERT | _trg_kho_test_roi_cau |
| tai_lieu_cau | trg_kho_test_roi_cau_upd | AFTER | UPDATE | _trg_kho_test_roi_cau |
| test_dau_vao_phan_cong | trg_log_test_dau_vao_phan_cong | BEFORE | INSERT/UPDATE | log_test_dau_vao_phan_cong |
| test_dau_vao_thoi_luong | trg_log_test_dau_vao_thoi_luong | AFTER | INSERT/DELETE/UPDATE | _lich_test_ghi_log |
| test_dau_vao_thoi_luong | trg_updated_test_dau_vao_thoi_luong | BEFORE | UPDATE | _lich_test_cham_updated |
| tg_ban_tin | tg_ban_tin_bat_bien | BEFORE | DELETE/UPDATE | _tg_tin_bat_bien |
| tg_tin | tg_tin_bat_bien | BEFORE | DELETE/UPDATE | _tg_tin_bat_bien |
| thanh_toan | tg_thanh_toan_trang_thai | AFTER | INSERT/DELETE/UPDATE | fn_hoa_don_cap_nhat_trang_thai |
| the_gioi_an_tin | the_gioi_an_tin_log | AFTER | INSERT/DELETE/UPDATE | _the_gioi_ghi_log |
| the_gioi_bai_khoe | the_gioi_bai_khoe_log | AFTER | INSERT/DELETE/UPDATE | _the_gioi_ghi_log |
| the_gioi_binh_luan | the_gioi_binh_luan_log | AFTER | INSERT/DELETE/UPDATE | _the_gioi_ghi_log |
| the_gioi_cai_dat | the_gioi_cai_dat_log | AFTER | INSERT/DELETE/UPDATE | _the_gioi_ghi_log |
| the_gioi_khen | the_gioi_khen_log | AFTER | INSERT/DELETE/UPDATE | _the_gioi_ghi_log |
| thong_bao_ph | trg_tbph_updated_at | BEFORE | UPDATE | tbph_updated_at |
| thu_thach_luot | trg_rank_len_bac | AFTER | INSERT | _trg_rank_len_bac |
| tinh_nang | tinh_nang_vet | BEFORE | UPDATE | _tinh_nang_ghi_vet |
| tinh_nang_lop | tinh_nang_lop_vet | BEFORE | INSERT/DELETE/UPDATE | _tinh_nang_ghi_vet |
| troly_hoi_dap | trg_ai_luot | AFTER | INSERT/UPDATE | _ai_tg_hoi |
| truong_hoc_dm | trg_log_truong_hoc_dm | AFTER | INSERT/DELETE/UPDATE | _lich_test_ghi_log |
| tsa_ban_do | trg_tsa_ban_do_sync_ca_test_cau | AFTER | UPDATE | tg_ban_do_sync_ca_test_cau |
| tsa_cau_form_tn | tsa_cau_form_tn_kiem | BEFORE | INSERT/UPDATE | tsa_cau_form_tn_kiem |
| tsa_cau_hoi | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| tsa_cau_hoi | trg_chan_xoa_cau_dang_dung | BEFORE | DELETE | _kho_chan_xoa_cau_dang_dung |
| tsa_cau_hoi | trg_de_thi_dien_dang | AFTER | UPDATE | _trg_de_thi_dien_dang |
| tsa_cau_hoi | trg_kho_cau_duyet_nguon | BEFORE | INSERT/UPDATE | _kho_cau_duyet_nguon |
| tsa_cau_hoi | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| tsa_cau_hoi | trg_log_kho_cau_tsa | AFTER | DELETE/UPDATE | log_kho_cau |
| tsa_cau_hoi | trg_log_kho_sua | AFTER | UPDATE | _trg_log_kho_sua |
| tsa_cau_hoi | tsa_cau_hoi_thu_hoi_form_tn | AFTER | UPDATE | _trg_thu_hoi_form_tn |
| tsa_cau_hoi_yeu_cau_giai | tsa_cau_hoi_yeu_cau_giai_claude_dong | BEFORE | UPDATE | fn_giaibai_tg_claude_dong |
| tuyen_sinh_nhan_bao | trg_log_tuyen_sinh_nhan_bao | AFTER | INSERT/DELETE/UPDATE | _lich_test_ghi_log |
| ung_vien | trg_log_ung_vien | AFTER | INSERT/UPDATE | log_ung_vien |
| ung_vien | trg_ung_vien_doi_khoi_phan_cong | AFTER | UPDATE | tg_ung_vien_doi_khoi_phan_cong |
| vatly_ban_do | trg_vatly_ban_do_sync_ca_test_cau | AFTER | UPDATE | tg_ban_do_sync_ca_test_cau |
| vatly_ban_do | trg_vatly_ban_do_xoa_dong_bo_btyeu | AFTER | DELETE | _trg_btyeu_dong_bo_dang_ban_do |
| vatly_bdm_chu_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| vatly_bdm_chu_de | trg_vatly_bdm_chu_de_log | AFTER | INSERT/DELETE/UPDATE | _vatly_bdm_ghi_log |
| vatly_bdm_chu_de | trg_vatly_bdm_chu_de_thu_tu | BEFORE | INSERT | _vatly_bdm_thu_tu |
| vatly_bdm_chu_de | trg_vatly_bdm_chu_de_touch | BEFORE | UPDATE | _bdm_touch |
| vatly_bdm_chuyen_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| vatly_bdm_chuyen_de | trg_vatly_bdm_chuyen_de_log | AFTER | INSERT/DELETE/UPDATE | _vatly_bdm_ghi_log |
| vatly_bdm_chuyen_de | trg_vatly_bdm_chuyen_de_touch | BEFORE | UPDATE | _bdm_touch |
| vatly_bdm_dang_bai | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| vatly_bdm_dang_bai | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| vatly_bdm_dang_bai | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| vatly_bdm_dang_bai | trg_vatly_bdm_dang_bai_bump | AFTER | INSERT/DELETE/UPDATE | _vatly_bdm_bump_nhom |
| vatly_bdm_dang_bai | trg_vatly_bdm_dang_bai_log | AFTER | INSERT/DELETE/UPDATE | _vatly_bdm_ghi_log |
| vatly_bdm_dang_bai | trg_vatly_bdm_dang_bai_thu_tu | BEFORE | INSERT | _vatly_bdm_thu_tu |
| vatly_bdm_dang_bai | trg_vatly_bdm_dang_bai_touch | BEFORE | UPDATE | _bdm_touch |
| vatly_bdm_de_xuat | kho_cau_dang_dexuat | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| vatly_bdm_de_xuat | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| vatly_bdm_de_xuat | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| vatly_bdm_de_xuat | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| vatly_bdm_gan_cau | kho_cau_dang_gan | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang |
| vatly_bdm_gan_cau | trg_mastery_ban_del | AFTER | DELETE | _mastery_ban_tg |
| vatly_bdm_gan_cau | trg_mastery_ban_ins | AFTER | INSERT | _mastery_ban_tg |
| vatly_bdm_gan_cau | trg_mastery_ban_upd | AFTER | UPDATE | _mastery_ban_tg |
| vatly_bdm_gan_cau | trg_vatly_bdm_gan_cau_log | AFTER | INSERT/DELETE/UPDATE | _vatly_bdm_ghi_log |
| vatly_bdm_gan_cau | trg_vatly_bdm_gan_cau_tu_duyet | AFTER | INSERT/UPDATE | _bdm_tu_duyet_sau_gan |
| vatly_bdm_nhom | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| vatly_bdm_nhom | trg_vatly_bdm_nhom_log | AFTER | INSERT/DELETE/UPDATE | _vatly_bdm_ghi_log |
| vatly_bdm_nhom | trg_vatly_bdm_nhom_thu_tu | BEFORE | INSERT | _vatly_bdm_thu_tu |
| vatly_bdm_nhom | trg_vatly_bdm_nhom_tien_de_cung_o | AFTER | UPDATE | _vatly_bdm_tien_de_cung_o |
| vatly_bdm_nhom | trg_vatly_bdm_nhom_touch | BEFORE | UPDATE | _bdm_touch |
| vatly_bdm_nhom_tien_de | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| vatly_bdm_nhom_tien_de | trg_vatly_bdm_nhom_tien_de_log | AFTER | INSERT/DELETE/UPDATE | _vatly_bdm_ghi_log |
| vatly_bdm_nhom_tien_de | trg_vatly_bdm_tien_de_kiem | BEFORE | INSERT/UPDATE | _vatly_bdm_tien_de_kiem |
| vatly_bdm_o | trg_ban_do_khoa | BEFORE | INSERT/DELETE/UPDATE | _ban_do_khoa_ghi |
| vatly_bdm_o | trg_vatly_bdm_o_log | AFTER | INSERT/DELETE/UPDATE | _vatly_bdm_ghi_log |
| vatly_bdm_o | trg_vatly_bdm_o_thu_tu | BEFORE | INSERT | _vatly_bdm_thu_tu |
| vatly_cau_form_tn | vatly_cau_form_tn_kiem | BEFORE | INSERT/UPDATE | vatly_cau_form_tn_kiem |
| vatly_cau_hoi | kho_cau_dang_cau | AFTER | INSERT/DELETE/UPDATE | _trg_kho_cau_dang_cau |
| vatly_cau_hoi | trg_chan_duyet_dang_cho | BEFORE | INSERT/UPDATE | _trg_chan_duyet_dang_cho |
| vatly_cau_hoi | trg_chan_xoa_cau_dang_dung | BEFORE | DELETE | _kho_chan_xoa_cau_dang_dung |
| vatly_cau_hoi | trg_de_thi_dien_dang | AFTER | UPDATE | _trg_de_thi_dien_dang |
| vatly_cau_hoi | trg_kho_cau_duyet_nguon | BEFORE | INSERT/UPDATE | _kho_cau_duyet_nguon |
| vatly_cau_hoi | trg_log_doi_dang | AFTER | UPDATE | _trg_log_doi_dang |
| vatly_cau_hoi | trg_log_kho_cau_vatly | AFTER | DELETE/UPDATE | log_kho_cau |
| vatly_cau_hoi | trg_log_kho_sua | AFTER | UPDATE | _trg_log_kho_sua |
| vatly_cau_hoi | vatly_cau_hoi_thu_hoi_form_tn | AFTER | UPDATE | _trg_thu_hoi_form_tn |
| vatly_cau_hoi_yeu_cau_giai | vatly_cau_hoi_yeu_cau_giai_claude_dong | BEFORE | UPDATE | fn_giaibai_tg_claude_dong |
| vi_tri | trg_vi_tri_dong_bo_team | AFTER | INSERT/DELETE/UPDATE | _trg_vi_tri_dong_bo_team |
| viec_phu_trach_snap | viec_phu_trach_snap_bat_bien | BEFORE | DELETE/UPDATE | _viec_phu_trach_snap_bat_bien |
| viec_van_hanh_duyet | tg_vvhd_tinh | BEFORE | INSERT/UPDATE | fn_vvhd_tinh |
| zl_tin | zl_tin_bat_bien | BEFORE | DELETE/UPDATE | _zl_tin_bat_bien |

## Functions

- `_ai_ghi_luot(p_kenh text, p_nguon text, p_at timestamp with time zone, p_ns uuid, p_mon text, p_khoi text, p_loai text, p_phien uuid, p_model text, p_u jsonb, p_thue_bao boolean)` → void
- `_ai_tg_btvn()` → trigger
- `_ai_tg_danh_gia()` → trigger
- `_ai_tg_hoi()` → trigger
- `_ai_tg_phien_tin()` → trigger
- `_ai_usd(l ai_luot_dung, g ai_bang_gia)` → numeric
- `_audit_cron_job()` → SETOF cron.job
- `_audit_cron_runs()` → SETOF cron.job_run_details
- `_audit_ket_noi()` → TABLE(vai text, ung_dung text, loai text, trang_thai text, so integer, im_lau_nhat_s integer, gd_lau_nhat_s integer, mo_lau_nhat_s integer)
- `_audit_kho_file_moi(p_tu timestamp with time zone, p_den timestamp with time zone)` → TABLE(luc timestamp with time zone, bucket text, so_file integer, khong_chu integer)
- `_audit_pss()` → SETOF extensions.pg_stat_statements
- `_bai_test_mat_phieu_dong()` → trigger
- `_ban_be_cua(p_hs uuid)` → SETOF uuid
- `_ban_do_duoc_ghi()` → boolean
- `_ban_do_khoa_ghi()` → trigger
- `_bao_cao_ph_ky_ghi_log()` → trigger
- `_bao_cao_ph_ky_quyen_cong_bo()` → trigger
- `_bao_cao_ph_ky_truoc()` → trigger
- `_bao_loi_hs_gui_hom_thu()` → trigger
- `_bao_sai_dien_kho()` → trigger
- `_bao_sai_dong_theo_nhan_xet()` → trigger
- `_bao_sai_khau(p_loai text)` → text
- `_bc_ky_dm_ghi_log()` → trigger
- `_bc_ky_dm_kiem()` → trigger
- `_bc_ky_duoc_cong_bo(p_hs uuid, p_mon text)` → boolean
- `_bc_ky_la_admin()` → boolean
- `_bc_ky_mo_ph(p_ky uuid)` → boolean
- `_bc_ky_phan_gv(p_hs uuid, p_mon text, p_ky uuid, p_goi_y jsonb)` → jsonb
- `_bc_ky_so_lieu_log()` → trigger
- `_bc_ky_thang_thi(p_loai text, p_ngay date)` → text
- `_bc_ky_thieu(p_bc bao_cao_ph_ky)` → text
- `_bc_ky_xep_hang_lai(p jsonb)` → jsonb
- `_bcmt_duoc_ghep(p_tuan date, p_mon text)` → uuid[]
- `_bcmt_ghi_log()` → trigger
- `_bctk_ca_nhan(p_ns uuid, p_tu date, p_nhap jsonb)` → jsonb
- `_bctk_cac_mon_toi()` → text[]
- `_bctk_cua_mon_toi(p_o jsonb)` → boolean
- `_bctk_de_xuat_tre(p_tuan date)` → integer
- `_bctk_gac_tbm()` → void
- `_bctk_ghi_log()` → trigger
- `_bctk_gom_tong(p jsonb[])` → jsonb
- `_bctk_han(p_tuan date)` → timestamp with time zone
- `_bctk_hien_tai_lam_moi(p_ngan_sach_giay integer DEFAULT 20)` → integer
- `_bctk_loc_nhap(p jsonb)` → jsonb
- `_bctk_nhom(et_viec bigint, et_dung bigint, et_luot bigint, et_tb numeric, bt_can bigint, bt_dung bigint, bt_muon bigint, bt_luot bigint, bt_tb numeric, dy_dau bigint, dy_cuoi bigint, hy_dau bigint, hy_cuoi bigint, si_so bigint)` → jsonb
- `_bctk_ny(ny_dau bigint, ny_cuoi bigint)` → jsonb
- `_bctk_o_cua_mon(p_mon text)` → jsonb
- `_bctk_o_cua_toi()` → jsonb
- `_bctk_pct(a numeric, b numeric)` → numeric
- `_bctk_so_tuan_chot(p_ngan_sach_giay integer DEFAULT 40)` → integer
- `_bctk_thuong_dat(p_o jsonb, p_tu date)` → jsonb
- `_bctk_tuan_truoc()` → date
- `_bctk_van_hanh(p_o jsonb, p_tu date)` → jsonb
- `_bdm_bump_nhom()` → trigger
- `_bdm_cam_dung_sai()` → trigger
- `_bdm_cau_co_dang_bai(p_kho text, p_ma_cau text, p_parent text, p_dang_chinh text)` → boolean
- `_bdm_cau_ds_co_chu_de(p_kho text, p_ma_cau text, p_parent text)` → boolean
- `_bdm_cau_giai(p_dang_cu text[])` → TABLE(ma_cau text, goc text, la_goc boolean, ma_dang_cu text, ma_cum_cu text, dang_bai_id text, nguon text)
- `_bdm_cay_tinh(p_khoi text, p_nhanh text DEFAULT NULL::text)` → jsonb
- `_bdm_chu_de_co_noi_dung(p_id text)` → boolean
- `_bdm_dang_bai_cua_mon(p_mon text, p_ma text[])` → TABLE(ma_dang text, nhanh_bdm text, muc_do smallint)
- `_bdm_dang_cu_cua_khoi(p_khoi text)` → text[]
- `_bdm_dang_cu_mot_dich(p_ma_dang_cu text)` → text
- `_bdm_dang_o_khoi_moi(p_kho text, p_dang text)` → boolean
- `_bdm_ds_khoi_chay()` → text[]
- `_bdm_du_dap_an(p_loai text, p_dap_an text, p_menh_de jsonb, p_loi_giai text)` → boolean
- `_bdm_duyet_duoc(p_khoi text, p_chu_de text)` → boolean
- `_bdm_ghi_log()` → trigger
- `_bdm_kho_cua_cau(p_ma_cau text)` → text
- `_bdm_khoi_giu_cu(p_khoi text)` → boolean
- `_bdm_khop_nguon(p_khoi text, p_hang text)` → TABLE(ma_cau text, dang_bai_id text, chu_de_id text, ly_do text, chac text)
- `_bdm_khop_quyet_hgt(p_ma_cau text, p_hanh_dong text, p_dang_bai text DEFAULT NULL::text, p_ly_do text DEFAULT NULL::text)` → jsonb
- `_bdm_khop_trong_loc(p_loc text, p_dang_bai text, p_chu_de text)` → boolean
- `_bdm_nguoi_gan_cau(p_kho text, p_ma_cau text, p_dang_bai text)` → void
- `_bdm_nguoi_gan_chu_de_ds(p_kho text, p_ma_cau text, p_chu_de text)` → void
- `_bdm_so_nhom(p_chu_de text, p_chuyen_de text)` → TABLE(id text, so integer, tang integer)
- `_bdm_thu_tu()` → trigger
- `_bdm_tien_de_cung_o()` → trigger
- `_bdm_tien_de_kiem()` → trigger
- `_bdm_touch()` → trigger
- `_bdm_tu_duyet_sau_gan()` → trigger
- `_bdm_xoa_cac_nhom(p_nhom text[])` → jsonb
- `_bl_bo_dau(p text)` → text
- `_bl_kiem(p text)` → jsonb
- `_bl_noi_chu_roi(p text)` → text
- `_bo_tro_mon(p_yeu uuid, p_hinh uuid, p_duoi uuid, p_bu_cho uuid, p_nhe uuid, p_ca uuid)` → text
- `_botro_ca_tuan(p_tu date, p_den date, p_loai text)` → TABLE(buoi uuid, ngay date, gio time without time zone, hs uuid, case_id uuid, ban_do text, mon text, nguoi_day uuid, hoan_tat boolean)
- `_botro_ca_yeu_tuan(p_tu date, p_den date)` → TABLE(buoi uuid, ngay date, gio time without time zone, hs uuid, case_id uuid, ban_do text, mon text, nguoi_day uuid, hoan_tat boolean)
- `_bt_cau_trang_thai_json(p_bt uuid, p_cau uuid[])` → jsonb
- `_bt_dong_hd(p_id uuid, p_ly_do text, p_boi uuid)` → void
- `_bt_duoc_chot(p_mon text, p_khoi text)` → boolean
- `_bt_duoc_giao(p_mon text, p_khoi text)` → boolean
- `_bt_em_da_co_mat(p_dx uuid)` → boolean
- `_bt_giao(p_hs uuid, p_mon text, p_nhom text[], p_ghi_chu text, p_hien_app boolean)` → jsonb
- `_bt_lich_su_hs(p_hs uuid, p_mon text, p_tu date)` → jsonb
- `_bt_moc_bat()` → timestamp with time zone
- `_bt_moc_xem(p_hs uuid, p_mon text)` → TABLE(at timestamp with time zone, kieu text, nguoi uuid)
- `_bt_muc_het_tuan()` → integer
- `_bt_muc_ve_0(p_hs uuid, p_mon text, p_dx uuid, p_ly_do text)` → void
- `_bt_nhom_treo_dang_goi_y(p_hs uuid, p_mon text, p_nhom text[])` → TABLE(nhom text, dang text[])
- `_bt_nhom_treo_dong_tg()` → trigger
- `_bt_nhom_treo_ds(p_hs uuid, p_mon text)` → jsonb
- `_bt_review_hs(p_mon text, p_khoi text)` → TABLE(hoc_sinh_id uuid, lop_id uuid, ten_lop text, khoi text, kl_at timestamp with time zone, kl_kieu text, moi_tu timestamp with time zone, xem_hom_nay boolean)
- `_bt_su_kien(p_hs uuid, p_mon text, p_tu timestamp with time zone)` → TABLE(at timestamp with time zone, loai text, ref uuid, nguoi uuid)
- `_bt_trong_so_lop(p_lop uuid)` → numeric
- `_btc_trang_thai(p_cau uuid, p_bt uuid, p_ma_dang text)` → text
- `_bthinh_ket_thuc(p_case uuid, p_ns uuid, p_ket_qua text, p_ghi_chu text, p_at timestamp with time zone)` → void
- `_bthinh_tai_lieu_json(p_buoi uuid)` → jsonb
- `_btk_bao_dong_tuan(p_hs uuid, p_mon text, p_moc timestamp with time zone)` → jsonb
- `_btk_dang_yeu_chon(p_hs uuid, p_mon text, p_nhom jsonb)` → jsonb
- `_btk_do_dang(p_case uuid, p_hs uuid, p_mon text, p_nhom text[])` → integer
- `_btk_duyet_chay(p_id uuid)` → jsonb
- `_btk_ghi_log()` → trigger
- `_btk_la_tbm(p_mon text, p_khoi text)` → boolean
- `_btk_la_tk(p_mon text, p_khoi text)` → boolean
- `_btk_lich_su_hs(p_hs uuid, p_mon text)` → jsonb
- `_btk_lop_hs(p_hs uuid, p_mon text)` → TABLE(lop_id uuid, khoi text)
- `_btk_nhom_chup(p_hs uuid, p_mon text, p_nhom text[])` → jsonb
- `_btk_nhom_hs(p_hs uuid[], p_mon text)` → TABLE(hoc_sinh_id uuid, ma text, ten text, cha text, score numeric, n bigint, muc text, tin text)
- `_btk_nhom_lich_su(p_hs uuid, p_mon text, p_nhom jsonb, p_bo_qua uuid)` → jsonb
- `_btnhe_chon_cau(p_cautbl text, p_ma_dang text, p_tru text[], p_n integer, p_tu_luan boolean, p_giu_lai integer DEFAULT 0)` → text[]
- `_btnhe_chon_loai(p_cautbl text, p_ma_dang text, p_tru text[], p_n integer, p_loai text)` → text[]
- `_btnhe_chon_tu_luan(p_cautbl text, p_ma_dang text, p_tru text[], p_n integer)` → text[]
- `_btnhe_da_co_tuan(p_hs uuid, p_mon text)` → boolean
- `_btnhe_dang_buoi(p_buoi uuid)` → TABLE(ma_dang text, ten_dang text, nhom_yeu boolean, thu_tu integer)
- `_btnhe_dang_chot(p_hs uuid, p_mon text)` → TABLE(ma_dang text, ten_dang text, nhom text, nhom_yeu boolean, score numeric, n integer, thu_tu integer)
- `_btnhe_dau_tuan()` → date
- `_btnhe_duoc_nhap(p_buoi uuid)` → boolean
- `_btnhe_duoc_tao(p_mon text, p_khoi text)` → boolean
- `_btnhe_gio_lop(p_lop uuid, p_ngay date)` → TABLE(gio_bat_dau time without time zone, gio_ket_thuc time without time zone, phong text)
- `_btnhe_reset_tuan(p_ngan_giay integer DEFAULT 20)` → jsonb
- `_btnhe_tu_vang(p_ngan_giay integer DEFAULT 20)` → jsonb
- `_btnhe_uu_tu_luan(p_hs uuid)` → boolean
- `_btvn_app_tu_dong()` → jsonb
- `_btvn_cau_bo_trong(p_hs uuid)` → TABLE(buoi_hoc_id uuid, ngay date, problem_id uuid, ma_dang text)
- `_btvn_dap_an_hinh_mh(p_baitoan uuid, p_bien_the uuid)` → TABLE(noi_dung text, loi_giai text, anh_de text, anh_dap_an text)
- `_btvn_hs_xem_anh(p_name text)` → boolean
- `_btvn_online_dong_bo_core(p_buoi uuid, p_ca_da_dong boolean)` → jsonb
- `_btyeu_ban_do_luc_mo()` → trigger
- `_btyeu_bu_retest(p_buoi uuid, p_dangs text[])` → uuid
- `_btyeu_buoi(p_buoi uuid)` → TABLE(buoi_id uuid, hoc_sinh_id uuid, bo_tro_yeu_id uuid, mon text, ngay date, trang_thai text, diem_danh text, nguoi_day_tg uuid, danh_gia_xong_at timestamp with time zone, buoi_hoc_hs_id uuid)
- `_btyeu_ca_cua_hs(p_hs uuid, p_buoi uuid DEFAULT NULL::uuid)` → jsonb
- `_btyeu_chon_cau(p_cautbl text, p_ma_dang text, p_ma_cum text, p_tru text[], p_n integer)` → text[]
- `_btyeu_chon_cau_giay(p_cautbl text, p_ma_dang text, p_ma_cum text, p_tru text[], p_n integer, p_giu_lai integer DEFAULT 0)` → text[]
- `_btyeu_chon_cau_khac(p_cautbl text, p_ma_dang text, p_ma_cum text, p_tru text[], p_n integer, p_giu_lai integer DEFAULT 0)` → text[]
- `_btyeu_dang_con_yeu(p_case uuid)` → TABLE(ma_dang text, ten_dang text, score numeric, n integer)
- `_btyeu_dang_theo_nhom(p_hs uuid[], p_mon text, p_den timestamp with time zone, p_tu_ngay date, p_den_ngay date)` → TABLE(hoc_sinh_id uuid, ma_dang text, ten_dang text, score numeric, n integer, nhom_id text, nhom_score numeric)
- `_btyeu_dk_dang_sql(p_cautbl text, p_ma_dang text)` → text
- `_btyeu_dong_bo_dang_ban_do()` → jsonb
- `_btyeu_dong_case_het_han(p_case uuid, p_tinh_yeu boolean DEFAULT true, p_bat_buoc boolean DEFAULT false)` → boolean
- `_btyeu_dv_tuan(p_hs uuid, p_mon text, p_ngay date)` → integer
- `_btyeu_het_han_chay()` → integer
- `_btyeu_ket_thuc_case(p_case uuid, p_ns uuid, p_ghi_chu text, p_at timestamp with time zone)` → void
- `_btyeu_la_hinh_mh(p_ma_dang text)` → boolean
- `_btyeu_moc_2_cua_so()` → date
- `_btyeu_moc_2_cua_so_tai(p_d date)` → date
- `_btyeu_mon_cua_bao_dong(p_hoc_sinh uuid, p_buoi uuid)` → text
- `_btyeu_my_ns()` → uuid
- `_btyeu_reset_tuan(p_ngan_giay integer DEFAULT 30)` → jsonb
- `_btyeu_retest_bat()` → boolean
- `_btyeu_tien_do(p_buoi uuid)` → TABLE(ma_dang text, ma_cum text, so_cau bigint, so_dung bigint, so_goi_y bigint, cau_cuoi_at timestamp with time zone)
- `_btyeu_today()` → date
- `_btyeu_tran_cao()` → integer
- `_btyeu_tran_dang()` → integer
- `_btyeu_vao_theo_doi_sau_case(p_case uuid, p_ly_do text, p_bat_buoc boolean DEFAULT false, p_tinh_yeu boolean DEFAULT true)` → boolean
- `_bu_btvn_han(p_lop uuid, p_ngay_bu date)` → date
- `_bu_btvn_tu_ngay()` → date
- `_buoi_giai_log()` → trigger
- `_buoi_online_dang_mo(p_buoi uuid)` → boolean
- `_buoi_tu_dong_khong_et_btvn()` → jsonb
- `_bxh_gia_tri(p_loai text, p_mon text, p_ky text, p_hs uuid[])` → TABLE(hs uuid, gia_tri numeric, phu numeric, dat_luc timestamp with time zone)
- `_bxh_ky(p_ky text)` → TABLE(tu date, den date)
- `_bxh_lam_moi(p_ngan_sach_giay integer DEFAULT 40, p_cu_phut integer DEFAULT 10)` → integer
- `_ca_bo_tro_cap_nhat_dv_bu(p_ca uuid)` → void
- `_ca_bo_tro_da_tung(p_hoc_sinh uuid, p_lich_truc uuid, p_ngay date)` → boolean
- `_ca_bo_tro_don_vi(p_loai text, p_hs uuid, p_mon text)` → smallint
- `_ca_bo_tro_dv_bu_moi_em(p_n bigint)` → smallint
- `_ca_bo_tro_dv_bu_nhom(p_n bigint)` → integer
- `_ca_bo_tro_dv_them_bu(p_ca uuid, p_bai uuid, p_hs uuid)` → integer
- `_ca_bo_tro_khop(p_ngay date, p_tu time without time zone, p_den time without time zone, p_ta uuid)` → uuid
- `_ca_bo_tro_n_bu(p_ca uuid, p_bai uuid, p_tru_hs uuid DEFAULT NULL::uuid)` → integer
- `_ca_bo_tro_suc_nguoi(p_ca uuid, p_tru_bhh uuid DEFAULT NULL::uuid)` → numeric
- `_ca_bo_tro_tinh(p_ca uuid, p_tru_bhh uuid DEFAULT NULL::uuid)` → TABLE(don_vi_dung integer, don_vi_cho integer, so_hs_xn integer, so_hs_cho integer)
- `_ca_bo_tro_trong_so_bhh(p_bhh uuid)` → numeric
- `_chi_ky_json(p_ky uuid)` → jsonb
- `_chuoi_cua(p_hs uuid)` → jsonb
- `_chuoi_cua_tinh(p_hs uuid)` → jsonb
- `_dai_cau_lop_truoc_sua()` → trigger
- `_dang_da_hoc_ok(p_hs uuid, p_mon text, p_ma_dang text)` → boolean
- `_dang_yeu_chup_dau_tuan_lo(p_ngan_sach_giay integer DEFAULT 80)` → jsonb
- `_dang_yeu_chup_tuan(p_tuan date)` → integer
- `_dang_yeu_chup_tuan_khoi(p_tuan date, p_mon text, p_khoi text)` → integer
- `_dang_yeu_tai_lo(p_hs uuid[], p_mon text, p_moc timestamp with time zone)` → TABLE(hoc_sinh_id uuid, ma_dang text, ten_dang text, score numeric, n integer)
- `_dash_viec_thang(p_loai text, p_ym text, p_cu_phut integer DEFAULT 10)` → TABLE(nhan_su_id uuid, ho_ten text, an_xep_hang boolean, ten_lop text, ngay date, tab text, kq text, ly_do text, tinh_luc timestamp with time zone)
- `_dbht_cau(p_hs uuid[], p_tu date, p_mon text)` → TABLE(hoc_sinh_id uuid, ngay date, t timestamp with time zone, kenh text, luot text, thu_tu integer, ma_cau text, gia_tri numeric, dang_bai_id text, nhom_id text, chuyen_de_id text, chu_de_id text, ten_dang text)
- `_dbht_cot(p_cap text, x_nhom text, x_chuyen_de text, x_chu_de text)` → text
- `_dbht_kenh_tt(p_kenh text)` → integer
- `_dbht_tu(p_so_tuan integer)` → date
- `_de_test_chi_nguon_mt()` → trigger
- `_de_thi_da_giao(p_de uuid)` → boolean
- `_de_thi_dang_moi(p_kho text, p_ma_cau text)` → TABLE(he text, loai text, id text, ten text, chu_de_id text, chu_de text)
- `_de_thi_don_khi_roi_kho(p_kho text, p_ma_cau text)` → void
- `_de_thi_go_ban_luyen(p_ma_cau text)` → void
- `_de_thi_hop_le_4o(p text)` → boolean
- `_de_thi_key_4o(p text)` → text
- `_de_thi_kho(p_cau_hinh jsonb, p_nhanh text, p_mon text, p_ma_cau text)` → text
- `_de_thi_khop_nam_hoc(p_cau_hinh jsonb, p_ten text, p_nam_hoc text)` → boolean
- `_de_thi_kiem_cau_de(p_de uuid, p_ma_cau text)` → text
- `_de_thi_ky(p_cau_hinh jsonb, p_ten text)` → text
- `_de_thi_ky_doan(p_ten text)` → text
- `_de_thi_nam_hoc(p_cau_hinh jsonb, p_ten text)` → integer
- `_dgcc_cau(p_hs uuid[], p_mon text)` → TABLE(hoc_sinh_id uuid, luot text, kenh text, t timestamp with time zone, ma_cau text, ma_dang text, hinh_baitoan_id uuid, gia_tri numeric)
- `_dgcc_cua_so()` → TABLE(tang text, ngan integer, dai integer)
- `_dgcc_lan(p_hs uuid[], p_mon text)` → TABLE(hoc_sinh_id uuid, tang text, nut text, cha text, luot text, kenh text, t timestamp with time zone, ngay date, so_cau integer, diem numeric, ti_le numeric)
- `_dgcc_nguong()` → TABLE(tang text, nhe numeric, ro numeric)
- `_dgcc_nut(p_ma_cau text, p_ma_dang text, p_hbt uuid, p_cu boolean)` → TABLE(chu_de text, chuyen_de text, nhom text)
- `_dgcc_ten(p_tang text, p_nut text, p_cha text)` → TABLE(ten text, thu_tu integer)
- `_dgcc_tham_so()` → TABLE(tu_ngay date, khoi text[], khoi_ban_do_cu text[], nguong_nhe numeric, nguong_ro numeric)
- `_dht_kiem_ngay(p_hs uuid)` → TABLE(ngay date, so integer)
- `_dht_so_du(p_hs uuid)` → jsonb
- `_dien_buoc_hs(p_buoc jsonb, p_o jsonb)` → jsonb
- `_dien_hs_view(p_o jsonb)` → jsonb
- `_do_nhom_cua_o(p_ma_cau text, p_ma_dang_chep text)` → text
- `_do_o(p_ma_cau text, p_ma_dang_chep text)` → text
- `_do_o_bdm(p_ma_cau text, p_ma_dang_chep text)` → text
- `_do_o_bdm_core(p_ma_cau text, p_ma_dang_chep text, p_cap1_cu boolean)` → text
- `_do_o_quy(p_bdm boolean, p_khtn_bdm boolean, p_kc text, p_kd text)` → text
- `_dtv_ban_do_moi(p_mon text, p_khoi text)` → boolean
- `_dtv_cap(p_xp integer)` → TABLE(cap integer, xp_trong_cap integer, can_cho_cap_sau integer)
- `_dtv_de_la_thap(p_che_do text)` → boolean
- `_dtv_giay_thap(p_mon text)` → integer
- `_dtv_giay_vo_tan(p_tang integer, p_goc integer)` → integer
- `_dtv_ho_so_json(p_uid text)` → jsonb
- `_dtv_hoan_vi(p_xao text, p_thu_tu integer, p_n integer)` → integer[]
- `_dtv_hom_nay()` → date
- `_dtv_kho_cau_moi(p_mon text, p_khois text[], p_chu_de text, p_hoc text[], p_noi_dung boolean)` → TABLE(cautbl text, ma_cau text, ma_dang text, de text, anh text, giai text, opts jsonb, dung integer)
- `_dtv_kho_cau_mot(p_mon text, p_ma_cau text)` → jsonb
- `_dtv_kho_cau_tim(p_mon text, p_khoi text, p_ma_cau text)` → jsonb
- `_dtv_kho_dang_moi(p_mon text, p_khois text[])` → TABLE(khoi text, nhanh text, cautbl text, ma_dang text, ten_dang text, muc_do smallint, ma_chu_de text, ten_chu_de text, stt_cd integer)
- `_dtv_kiem_de_thap(p_che_do text)` → void
- `_dtv_kiem_uid(p_uid text)` → void
- `_dtv_mua_bat_dau()` → timestamp with time zone
- `_duoi_lo_trinh(p_hs uuid, p_mon text)` → jsonb
- `_duoi_tien_do_dang(p_hs uuid, p_mon text, p_dangs text[])` → TABLE(ma_dang text, doc_lt boolean, luyen_cau integer, luyen_dung integer, test_lan integer, test_gan_nhat numeric, xong boolean, xong_at timestamp with time zone, noi_lam text, mo_tay boolean)
- `_dy_nhom_ds(p_dang jsonb)` → text[]
- `_et_cham(p_bai_lam uuid)` → void
- `_et_diem_buoi(p_tu date, p_den date)` → TABLE(hoc_sinh_id uuid, buoi_hoc_id uuid, ngay date, mon text, lop_id uuid, so_cau integer, ti_le numeric, cham_at timestamp with time zone)
- `_et_khong_tron_ban_do()` → trigger
- `_game_bxh_ten(p text)` → text
- `_game_lop_rut_exp(p_game text, p_giai smallint)` → integer
- `_game_lop_rut_qua(p_luot uuid, p_buoi uuid, p_hs uuid, p_giai smallint)` → text
- `_gami_exp_buoi_huy_dong_bo(p_buoi uuid)` → integer
- `_gay_nhan_tre(p_tu timestamp with time zone, p_den timestamp with time zone)` → text
- `_gay_ten_actor(p_id uuid)` → text
- `_giai_ghi_nhan(p_giai uuid, p_hs uuid, p_lop uuid, p_thang date, p_mon text, p_loai text, p_xu_cach text DEFAULT 'tu_dong'::text, p_bao boolean DEFAULT true)` → jsonb
- `_giai_thuong_xs_khoi_log_tg()` → trigger
- `_giai_xu(p_khoi text)` → integer
- `_gtt_ca(p_lops uuid[], p_tu date, p_den date)` → TABLE(lop_id uuid, ngay date, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, phong text, buoi_hoc_id uuid, huy boolean)
- `_gtt_ca_bo_mt_trg()` → trigger
- `_gtt_ca_ghi_vet()` → trigger
- `_gtt_ca_json(p_lop uuid, p_ngay date, p_snap jsonb)` → jsonb
- `_gtt_ca_kiem()` → trigger
- `_gtt_ca_mt_trg()` → trigger
- `_gtt_de_xuat_tre(p_tuan date)` → integer
- `_gtt_gay_tre_chay()` → integer
- `_gtt_han(p_tuan date, OUT dien timestamp with time zone, OUT duyet timestamp with time zone)` → record
- `_gtt_han_json(p_mon text, p_khoi text, p_tuan date)` → jsonb
- `_gtt_ke_tiep(p_tai_lieu uuid)` → uuid
- `_gtt_khung(p_buoi uuid)` → jsonb
- `_gtt_khung_khoa(p_buoi uuid)` → text[]
- `_gtt_kiem_ca(p_lop uuid, p_ngay date)` → lop
- `_gtt_kiem_pham_vi(p_mon text, p_khoi text)` → void
- `_gtt_la_tbm(p_mon text)` → boolean
- `_gtt_snap(p_mon text, p_khoi text, p_tuan date)` → jsonb
- `_gtt_snap_duyet(p_mon text, p_khoi text, p_tuan date)` → jsonb
- `_gtt_theo_ngay_day()` → trigger
- `_gtt_trang_thai(p_mon text, p_khoi text, p_tuan date)` → gtt_duyet
- `_he_thong_cong_tac_ghi_log()` → trigger
- `_hh_bai_y_danh_lai(p_bai_y text, p_ds text[])` → void
- `_hh_so_do_cham_updated_at()` → trigger
- `_hh_so_do_hop_le(p jsonb)` → boolean
- `_hh_tach_gia_thiet(t text)` → text
- `_hinh_bai_dong_bo_chuyen_de()` → trigger
- `_hinh_hoc_cau_lop_truoc_sua()` → trigger
- `_hk_can_hau_kiem(p_ns uuid)` → boolean
- `_hk_tu()` → timestamp with time zone
- `_hl_bai_ghi_log()` → trigger
- `_hl_canh_vai_chk()` → trigger
- `_hl_cha_mo_hinh(p_mh uuid)` → uuid
- `_hl_dong_thu_tu(p_mh uuid)` → void
- `_hl_duong_mo_hinh(p_mh uuid)` → uuid[]
- `_hl_ghep_y_nut(p_ids uuid[])` → TABLE(id uuid, ma text, r integer, mh uuid, nhom uuid, eff uuid, duong uuid[])
- `_hl_ghi_loi_giai(p_bai uuid, p_loi_giai text, p_tien_de uuid[])` → void
- `_hl_ket_qua(p_goc uuid, p_nhanh_moi uuid DEFAULT NULL::uuid)` → jsonb
- `_hl_mo_hinh_khop_nhom()` → trigger
- `_hl_mo_hinh_vai_chk()` → trigger
- `_hl_nhan_hop_khoi(p_y uuid, p_loai text, p_nhan uuid)` → void
- `_hl_nhan_hop_khoi_bai(p_bai uuid, p_loai text, p_nhan uuid)` → void
- `_hl_nhom_mh_thu_tu()` → trigger
- `_hl_so_khoi(k text)` → integer
- `_hl_trg_nhan_khoi()` → trigger
- `_hl_trg_nhan_khoi_bai()` → trigger
- `_hl_tv_cho_hoi_ghi(p_tv uuid, p_cho uuid[], p_hoi uuid[])` → void
- `_hl_tv_su_kien_chk()` → trigger
- `_hl_y_bump_bai()` → trigger
- `_ho_so_ngay(p_hs uuid, p_mon text)` → jsonb
- `_hoahoc_bdm_bump_nhom()` → trigger
- `_hoahoc_bdm_duyet_duoc(p_khoi text)` → boolean
- `_hoahoc_bdm_gan(p_ma_cau text, p_dang_bai text, p_nguon text)` → integer
- `_hoahoc_bdm_ghi_log()` → trigger
- `_hoahoc_bdm_khoi_cua_nhom(p_nhom text)` → text
- `_hoahoc_bdm_khop_nguon(p_khoi text, p_hang text)` → TABLE(ma_cau text, dang_bai_id text, chu_de_id text, ly_do text, chac text)
- `_hoahoc_bdm_thu_tu()` → trigger
- `_hoahoc_bdm_tien_de_cung_o()` → trigger
- `_hoahoc_bdm_tien_de_kiem()` → trigger
- `_hoahoc_bdm_xoa_cac_nhom(p_nhom text[])` → jsonb
- `_hoahoc_do_o_bdm(p_ma_cau text, p_ma_dang_chep text)` → text
- `_hoahoc_ds_trong_kho(p_ma_cau text, p_ma_goc text)` → boolean
- `_hoahoc_la_lan_do(p_ma_cau text, p_ma_dang_chep text)` → boolean
- `_hom_thu_gui(p_nhan uuid, p_loai text, p_tieu_de text, p_noi_dung text, p_lien_ket text, p_tu uuid)` → void
- `_hom_thu_tg_gay()` → trigger
- `_hs_cau_lan_gap(p_hs uuid)` → TABLE(ma_cau text, lan_cuoi timestamp with time zone)
- `_hs_dang_da_hoc(p_hs uuid, p_mon text)` → text[]
- `_hs_dang_em_da_lam(p_hs uuid, p_mon text)` → text[]
- `_hs_giao_dien_ghi_log()` → trigger
- `_hs_hien(p_hs uuid)` → boolean
- `_hs_khoe_json(p_hs uuid, p_mon text)` → jsonb
- `_hs_la_test(p_hs uuid)` → boolean
- `_hs_lop_tu_luyen(p_hs uuid, p_mon text)` → uuid
- `_hs_moi_buoc_touch()` → trigger
- `_hs_moi_dong(p_hs uuid)` → jsonb
- `_hs_moi_ngay_nhap(p_hs uuid)` → date
- `_hs_moi_tick_log()` → trigger
- `_hs_nhan_vat_chinh_ghi_log()` → trigger
- `_hs_on_thi_hien(p_duyet_at timestamp with time zone, p_hs_mo_at timestamp with time zone, p_cau_hinh jsonb, p_ten text)` → boolean
- `_hs_on_thi_khoi(p_mon text)` → text
- `_hs_on_thi_ky_mo()` → text[]
- `_hs_on_thi_thay(p_id uuid, p_duyet_at timestamp with time zone, p_hs_mo_at timestamp with time zone, p_cau_hinh jsonb, p_ten text)` → boolean
- `_hs_ranh_lich_su_lam_moi()` → text
- `_hs_ranh_ls(p_hs uuid[])` → TABLE(hoc_sinh_id uuid, thu smallint, gio_tu time without time zone, gio_den time without time zone, so_co_mat integer, so_vang integer, lan_cuoi date)
- `_hs_ranh_ls_nguon(p_tu date, p_den date, p_hs uuid[] DEFAULT NULL::uuid[])` → TABLE(hoc_sinh_id uuid, thu smallint, gio_tu time without time zone, gio_den time without time zone, so_co_mat integer, so_vang integer, lan_cuoi date)
- `_hs_ranh_nhan(p_hs uuid[], p_ngay date, p_tu time without time zone, p_den time without time zone, p_tru_ca uuid DEFAULT NULL::uuid)` → TABLE(hoc_sinh_id uuid, nhan text, ly_do text)
- `_hs_so_ban_tg()` → trigger
- `_hs_so_cat(p_hs uuid, p_khoa text, p_gia_tri jsonb)` → void
- `_hs_so_danh_ban(p_hs uuid)` → void
- `_hs_so_lay(p_hs uuid, p_khoa text, p_nhom text)` → jsonb
- `_hs_so_moc_tg()` → trigger
- `_hsta_chi_tieu_gio_bo_tro()` → numeric
- `_hsta_chot_ghi_log()` → trigger
- `_hsta_thang_core(p_ky date, p_ns uuid, p_lop uuid[])` → TABLE(nhan_su_id uuid, ho_ten text, btvn_so_task integer, btvn_so_tinh integer, btvn_de_xuat numeric, btvn_so_co integer, et_so_task integer, et_so_tinh integer, et_de_xuat numeric, et_so_co integer, bt_so_ca integer, bt_gio_he_thong numeric, bt_gio_ghi_them numeric, bt_chi_tieu_gio numeric, bt_so_co integer, tong_de_xuat numeric, tong_du_3_dau_viec boolean, chot jsonb, so_ghi_them integer)
- `_hsta_ti_trong(p_dau_viec text)` → numeric
- `_hsta_tru_moi_gay()` → integer
- `_hsta_tru_tien_do(p_tre_gio numeric)` → integer
- `_htd_chon_cau_bat_ky(p_cautbl text, p_ma_dang text, p_tru text[], p_n integer)` → text[]
- `_kho3_ra_lop(p_kho text, p_ma text, p_test boolean, p_nguoi uuid)` → text
- `_kho3_vao_lop(p_kho text, p_ma text, p_vai text, p_nguoi uuid, p_vuong jsonb, p_ds text[], p_goc text, p_khoi text)` → text[]
- `_kho3_vuong(p_tbl text, p_ma text[])` → jsonb
- `_kho_ban_do_dong(p_mon text, p_khoi text)` → TABLE(nhanh text, cautbl text, ma_chu_de text, ten_chu_de text, ma_chuyen_de text, ten_chuyen_de text, ma_dang text, ten_dang text, muc_do smallint)
- `_kho_ban_do_tbl(p_mon text, p_nhanh text DEFAULT NULL::text)` → text
- `_kho_cau_chuan(p_da_duyet boolean, p_kiem_may text, p_created_at timestamp with time zone, p_giai_method text)` → boolean
- `_kho_cau_chuyen_kho(p_ma text[], p_kho_dich text, p_phien uuid)` → jsonb
- `_kho_cau_dang_lam_lai(p_kho text, p_ma text[])` → void
- `_kho_cau_dang_tinh(p_kho text DEFAULT NULL::text, p_ma text[] DEFAULT NULL::text[])` → TABLE(kho text, ma_cau text, dang_bai_id text, nguon text)
- `_kho_cau_duyet_nguon()` → trigger
- `_kho_cau_hinh_sang(p_ma text, p_kho_dich text, p_khoi text, p_phien uuid)` → text
- `_kho_cau_tbl(p_mon text, p_nhanh text DEFAULT NULL::text)` → text
- `_kho_chan_xoa_cau_dang_dung()` → trigger
- `_kho_co_mon(p_mon text)` → boolean
- `_kho_cua_cau(p_ma_cau text)` → text
- `_kho_cum_tbl(p_cautbl text)` → text
- `_kho_dang_cho(p_tbl text, p_khoi text)` → text
- `_kho_dang_da_xoa_mem(p_ma_dang text)` → boolean
- `_kho_dk_du_hinh_sql()` → text
- `_kho_dk_mcq_sql(p_cautbl text)` → text
- `_kho_dk_online_hs_sql(p_cautbl text)` → text
- `_kho_dk_online_sql(p_cautbl text)` → text
- `_kho_dk_tln_sql()` → text
- `_kho_ds_nhanh(p_mon text)` → text[]
- `_kho_ds_nhanh_khoi(p_mon text, p_khoi text)` → text[]
- `_kho_duoc_duyet(p_mon text, p_ma_cau text, p_nguoi uuid)` → void
- `_kho_form_dien_tbl(p_mon text, p_nhanh text DEFAULT NULL::text)` → text
- `_kho_form_tn_cua(p_cautbl text)` → text
- `_kho_form_tn_tbl(p_mon text, p_nhanh text DEFAULT NULL::text)` → text
- `_kho_khoi_cua_cau(p_kho text, p_ma_cau text)` → text
- `_kho_la_dang_cho(p_ma_dang text)` → boolean
- `_kho_la_truong_khoi_cua_cau(p_kho text, p_ma_cau text)` → boolean
- `_kho_lo_mau_quyen(p_bang text)` → boolean
- `_kho_loc_duyet_sql(p_loc text)` → text
- `_kho_loc_duyet_sql(p_loc text, p_tbl text)` → text
- `_kho_lt_dang_tbl(p_kho text)` → text
- `_kho_lt_tbl(p_mon text, p_nhanh text DEFAULT NULL::text)` → text
- `_kho_mon_label(p_kho text)` → text
- `_kho_muc_do_dang(p_mon text, p_ma_dang text)` → smallint
- `_kho_ngay_bat()` → timestamp with time zone
- `_kho_nguon_cau(p_ma text)` → text[]
- `_kho_nguon_tac_gia(p_sach text)` → text
- `_kho_nhan_xet_trang_thai(p_doi_tuong text DEFAULT NULL::text, p_mon text DEFAULT NULL::text)` → TABLE(doi_tuong text, mon text, ma text, trang_thai text, ds jsonb)
- `_kho_nhanh_cua_dang(p_mon text, p_ma_dang text)` → text
- `_kho_snapshot_cau(p_bt_id uuid, p_cautbl text, p_lttbl text, p_ma_cau text, p_thu_tu integer, p_ma_cum text DEFAULT NULL::text)` → void
- `_kho_so_sanh_chuan(p text)` → text
- `_kho_tag_don_vi(p_kho text, p_ma text, OUT goc text, OUT khoi text, OUT loi text, OUT song boolean, OUT nx_doi_tuong text, OUT nx_mon text, OUT nx_ma text[])` → record
- `_kho_tag_khop(p_kho text, p_ma text, p_goc text, p_tag text)` → boolean
- `_kho_tag_mon(p_kho text)` → text
- `_kho_tag_nx(p_doi_tuong text, p_mon text, p_ma text[], p_loai text)` → jsonb
- `_kho_tag_tien_to(p_loai text)` → text
- `_kho_ten_dang(p_mon text, p_ma_dang text)` → text
- `_kho_test_don_vi(p_kho text, p_ma text, OUT goc text, OUT thi text, OUT khoi text, OUT loi text)` → record
- `_kho_test_mon(p_kho text)` → text
- `_kho_test_roi(p_cap jsonb)` → integer
- `_kho_toan_goc(p_ma text, p_la_goc boolean)` → text
- `_kho_y_bang(p_kho text)` → text
- `_khoi_nguoi_theo_doi(p_mon text, p_khoi text, p_ta uuid)` → TABLE(nhan_su_id uuid)
- `_khoi_quan_ly()` → TABLE(mon text, khoi text, nhan_su_id uuid, cap text, vi_tri_id uuid)
- `_khoi_so(p_khoi text)` → integer
- `_khoi_van_hanh(p_mon text, p_khoi text)` → TABLE(nhan_su_id uuid)
- `_khtn_bdm_bump_nhom()` → trigger
- `_khtn_bdm_duyet_duoc(p_khoi text)` → boolean
- `_khtn_bdm_gan(p_ma_cau text, p_dang_bai text, p_nguon text)` → integer
- `_khtn_bdm_ghi_log()` → trigger
- `_khtn_bdm_khoi_cua_nhom(p_nhom text)` → text
- `_khtn_bdm_khop_nguon(p_khoi text, p_hang text)` → TABLE(ma_cau text, dang_bai_id text, chu_de_id text, ly_do text, chac text)
- `_khtn_bdm_thu_tu()` → trigger
- `_khtn_bdm_tien_de_cung_o()` → trigger
- `_khtn_bdm_tien_de_kiem()` → trigger
- `_khtn_bdm_xoa_cac_nhom(p_nhom text[])` → jsonb
- `_khtn_do_o_bdm(p_ma_cau text, p_ma_dang_chep text)` → text
- `_khtn_la_lan_do(p_ma_cau text, p_ma_dang_chep text)` → boolean
- `_ky_hoc_mo_ph_log()` → trigger
- `_ky_hoc_touch()` → trigger
- `_la_gv_kiem_ta(p_ns uuid)` → boolean
- `_la_tac_vu_nen()` → boolean
- `_lich_khoi_ban_chup(p_tuan date)` → jsonb
- `_lich_test_cham_updated()` → trigger
- `_lich_test_ghi_log()` → trigger
- `_lop_bo_tro_lich_json(p_lop uuid)` → jsonb
- `_lop_dang_da_hoc_lam_moi(p_giay integer DEFAULT 20)` → integer
- `_lop_nh_tinh(v_hs uuid[], p_mon text)` → TABLE(hoc_sinh_id uuid, goc text, nhom text)
- `_luot_hoc_that(p_hs uuid, p_tu timestamp with time zone, p_den timestamp with time zone)` → TABLE(bai_lam_id uuid, mon text, nop_at timestamp with time zone, ngay date, thu_thach boolean, so_cau integer, dung integer, dung_moi integer, giay_tb numeric, tinh boolean, ly_do text)
- `_luot_hoc_that_nguong()` → jsonb
- `_luot_tinh(p_hs uuid[], p_tu timestamp with time zone, p_den timestamp with time zone)` → TABLE(bai_lam_id uuid, hoc_sinh_id uuid, mon text, nop_at timestamp with time zone, so_cau integer, dung integer, giay_tb numeric, tinh boolean, ly_do text)
- `_luyen_con_cho_dang(p_hs uuid, p_mon text, p_ma_dang text)` → integer
- `_mastery_ban_tg()` → trigger
- `_mastery_bdm_bat()` → boolean
- `_mastery_cells_core(p_bdm boolean, p_hs uuid[], p_include_btvn boolean DEFAULT false, p_since timestamp with time zone DEFAULT NULL::timestamp with time zone, p_window integer DEFAULT 5, p_tin_cao integer DEFAULT 5, p_tin_tb integer DEFAULT 3, p_den timestamp with time zone DEFAULT NULL::timestamp with time zone)` → TABLE(hoc_sinh_id uuid, ma_dang text, score numeric, n bigint, muc text, tin text)
- `_mastery_cells_hinh_tai(p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone)` → TABLE(hoc_sinh_id uuid, hinh_baitoan_id uuid, score numeric, n bigint, muc text, tin text)
- `_mastery_danh_dau_ban(p_hs uuid[])` → void
- `_mastery_hs_lam_cau(p_ma_cau text[])` → uuid[]
- `_mastery_hs_sach(p_hs uuid[])` → uuid[]
- `_mastery_lan_cap(p_bdm boolean, p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone, p_caps text[], p_window integer, p_tin_cao integer, p_tin_tb integer)` → TABLE(hoc_sinh_id uuid, cap text, nut text, score numeric, n bigint, muc text, tin text)
- `_mastery_lan_cap_nhanh(p_bdm boolean, p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone, p_caps text[], p_window integer, p_tin_cao integer, p_tin_tb integer)` → TABLE(hoc_sinh_id uuid, cap text, nut text, score numeric, n bigint, muc text, tin text)
- `_mastery_lan_cap_t(p_bdm boolean, p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone, p_caps text[], p_window integer, p_tin_cao integer, p_tin_tb integer)` → TABLE(hoc_sinh_id uuid, cap text, nut text, score numeric, n bigint, muc text, tin text, t_cuoi timestamp with time zone)
- `_mastery_lan_core(p_bdm boolean, p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone, p_cap text, p_window integer, p_tin_cao integer, p_tin_tb integer)` → TABLE(hoc_sinh_id uuid, nut text, score numeric, n bigint, muc text, tin text)
- `_mastery_lan_d(p_bdm boolean, p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone)` → TABLE(hoc_sinh_id uuid, luot text, value numeric, t timestamp with time zone, src text, dang text, nhom text, chuyen_de text, chu_de text, hh boolean)
- `_mastery_lan_do(p_bdm boolean, p_hs uuid[], p_include_btvn boolean DEFAULT false, p_since timestamp with time zone DEFAULT NULL::timestamp with time zone, p_den timestamp with time zone DEFAULT NULL::timestamp with time zone)` → TABLE(hoc_sinh_id uuid, ma_dang text, value numeric, t timestamp with time zone, src text)
- `_mastery_lan_do_quy(p_bdm boolean, p_khtn_bdm boolean, p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone)` → TABLE(hoc_sinh_id uuid, ma_dang text, value numeric, t timestamp with time zone, src text)
- `_mastery_luot_do_hinh_luyen(p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone)` → TABLE(hoc_sinh_id uuid, luot text, value numeric, t timestamp with time zone, src text, not_ma text, mo_hinh text, chu_de_id text)
- `_mastery_luot_do_quy(p_bdm boolean, p_khtn_bdm boolean, p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone)` → TABLE(hoc_sinh_id uuid, ma_dang text, value numeric, t timestamp with time zone, src text, luot text, cap1 boolean)
- `_mastery_luu_san_doc(p_hs uuid[], p_btvn boolean, p_caps text[])` → TABLE(hoc_sinh_id uuid, cap text, nut text, score numeric, n bigint, muc text, tin text)
- `_mastery_mon_cap(p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone, p_caps text[], p_window integer, p_tin_cao integer, p_tin_tb integer)` → TABLE(hoc_sinh_id uuid, mon text, cap text, nut text, score numeric, n bigint, muc text, tin text)
- `_mastery_mon_d(p_hs uuid[], p_include_btvn boolean, p_since timestamp with time zone, p_den timestamp with time zone)` → TABLE(hoc_sinh_id uuid, mon text, luot text, value numeric, t timestamp with time zone, src text, dang text, nhom text, chuyen_de text, chu_de text)
- `_mastery_mon_doc(p_mon text, p_hs uuid[], p_include_btvn boolean, p_caps text[])` → TABLE(hoc_sinh_id uuid, cap text, nut text, score numeric, n bigint, muc text, tin text)
- `_mastery_mon_ds()` → text[]
- `_mastery_theo_lan_bat()` → boolean
- `_mcq_kiem_kho(p_kho text)` → void
- `_mon_duoc_xem(p_mon text)` → boolean
- `_mon_khoi_hop_le(p_mon text, p_khoi text)` → boolean
- `_mon_xem_ds()` → text[]
- `_mt_dong_bo_diem_thi(p_buoi uuid, p_hs uuid)` → void
- `_mt_ds_kho()` → TABLE(ma_cau text, chu_de_id text, kho text)
- `_mt_khung_tinh(p_buoi uuid)` → TABLE(id uuid, moi numeric, nc boolean, ngoai boolean, tl uuid, dbc jsonb)
- `_mt_ky_thi(p_buoi uuid)` → uuid
- `_mt_loai_ky_cua_buoi(p_buoi uuid)` → text
- `_mt_o_bai_cu(p_buoi uuid)` → TABLE(id uuid, k integer, tong numeric)
- `_mt_phan_nang_cao(p_phan uuid)` → boolean
- `_mtt_buoi_co_gt(p_lop uuid, p_tuan date)` → integer
- `_mtt_buoi_tuan(p_lop uuid, p_tuan date)` → TABLE(ngay date)
- `_mtt_chot_bat_bien()` → trigger
- `_mtt_chot_so(p_tuan date, p_giay numeric DEFAULT 20)` → jsonb
- `_mtt_dang_nhom(p_hs uuid, p_mon text, p_buoi jsonb, p_den timestamp with time zone, p_bdm boolean)` → jsonb
- `_mtt_dau_buoi(p_e jsonb, p_ngay_hoc jsonb)` → jsonb
- `_mtt_dau_tinh(p_hs uuid, p_tuan date)` → jsonb
- `_mtt_diem(p_hs uuid, p_buoi uuid, p_kieu text, p_den timestamp with time zone)` → TABLE(pct numeric, so_cau integer)
- `_mtt_doc(p_hs uuid, p_mon text, p_tuan date, p_can_chot boolean)` → jsonb
- `_mtt_ghi(p_hs uuid, p_mon text, p_tuan date)` → void
- `_mtt_ha_muc(p_muc text)` → text
- `_mtt_hom_nay()` → date
- `_mtt_kem_hang(p_payload jsonb, p_hang integer, p_hang_truoc integer, p_so integer, p_tinh_at timestamp with time zone)` → jsonb
- `_mtt_kem_kiem_tra(p_to jsonb, p_hs uuid, p_mon text, p_tuan date)` → jsonb
- `_mtt_kiem_cong_bo(p_lop uuid, p_tuan date)` → void
- `_mtt_lam_moi(p_giay integer DEFAULT 40)` → jsonb
- `_mtt_moc(p_ngay date)` → timestamp with time zone
- `_mtt_moc_cong_bo_lai(p_tuan date, p_lop uuid[])` → timestamp with time zone
- `_mtt_muc(p numeric)` → text
- `_mtt_nhom_buoi(p_lop uuid, p_ngay date, p_buoi uuid)` → text[]
- `_mtt_nhom_cua_o(p_o text)` → text
- `_mtt_nhom_lui(p_lop uuid, p_ngay date)` → text[]
- `_mtt_o_buoi(p_lop uuid, p_ngay date, p_buoi uuid)` → text[]
- `_mtt_o_lui(p_lop uuid, p_ngay date)` → text[]
- `_mtt_ten_goi(p_ho_ten text)` → text
- `_mtt_ten_nhom(p_ma text)` → text
- `_mtt_tinh(p_hs uuid, p_mon text, p_tuan date, p_den timestamp with time zone DEFAULT NULL::timestamp with time zone)` → jsonb
- `_mtt_tk_tom(p_hs uuid, p_mon text, p_tuan date)` → jsonb
- `_mtt_tuan(p_ngay date)` → date
- `_mtt_xep_hang(p_tuan date, p_mon text)` → void
- `_nguon_ngan(p text)` → text
- `_nhac_han_hang_ngay()` → integer
- `_nhan_loc_duoc_sua(p_mon text)` → boolean
- `_nhan_loc_json(n kho_nhan_loc)` → jsonb
- `_nhan_loc_nhanh_cua_kho(p_kho text)` → text
- `_nhan_su_plan_ghi_log()` → trigger
- `_nhan_su_plan_truoc()` → trigger
- `_nhom_yeu_tai_lo(p_hs uuid[], p_mon text, p_moc timestamp with time zone)` → TABLE(hoc_sinh_id uuid, nhom text, ten_nhom text, score numeric, n integer)
- `_nst_dong_bo(p_ns uuid, p_team uuid)` → void
- `_nt_bam(p_k text)` → double precision
- `_nt_bao_tri()` → boolean
- `_nt_bonus_mua(p_ngay0 integer, p_d0 integer)` → double precision
- `_nt_cung_lop(p_a uuid, p_b uuid)` → boolean
- `_nt_dht_so_du_ghi(p_hs uuid, p_so integer)` → void
- `_nt_dht_so_du_hien(p_hs uuid, p_tinh_lai boolean)` → integer
- `_nt_ds_id_sach(p jsonb)` → jsonb
- `_nt_hom_nay()` → integer
- `_nt_luat()` → jsonb
- `_nt_luot_con(p_nguoi uuid, p_dn integer)` → jsonb
- `_nt_ngay(p_t timestamp with time zone DEFAULT clock_timestamp())` → date
- `_nt_o_hieu_luc(p_chu uuid, p_i integer, p_r jsonb, p_hat text)` → jsonb
- `_nt_o_tt(p_r jsonb, p_key text, p_dn integer, p_bonus double precision)` → jsonb
- `_nt_sau_ngay(p_r jsonb, p_key text, p_den integer)` → integer[]
- `_nt_tang_toc_luat()` → jsonb
- `_nt_tang_toc_trang_thai(p_hs uuid)` → jsonb
- `_nt_ten_ban(p_hs uuid)` → text
- `_nt_vuon_ruong(p_chu uuid, p_state jsonb, p_xem uuid)` → jsonb
- `_nv_con_mo(p_mo integer[], p_units integer[], p_cap integer)` → integer
- `_nv_hoan_thanh_tinh(p_mon text, p_ym text, p_hs uuid[] DEFAULT NULL::uuid[])` → TABLE(hoc_sinh_id uuid, ma text, tang text, xong_ngay date, so integer)
- `_nv_luot_dat(p_mon text, p_hs uuid[], p_tu date, p_den date, p_ti_le numeric, p_lan integer)` → TABLE(hoc_sinh_id uuid, ngay date, nop_at timestamp with time zone, stt integer)
- `_nv_xep(p_mo integer[], p_units integer[], p_cap integer)` → integer[]
- `_onthi_ca_cua_ta(p_buoi uuid)` → buoi_hoc
- `_onthi_phan_nhom(p_dot uuid, p_khoi text)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, khoi text, nhom text, thieu_dd boolean)
- `_pc_chon(p_lop uuid, p_ts timestamp with time zone, p_vai text)` → uuid
- `_pc_luc(p_lop uuid, p_ts timestamp with time zone)` → TABLE(nhan_su_id uuid, vai_tro text, la_chinh boolean)
- `_pcqlk_ghi_log()` → trigger
- `_phan_cong_lop_ghi_log()` → trigger
- `_phase_log_ghi(p_buoi uuid, p_phase text, p_cu timestamp with time zone, p_moi timestamp with time zone, p_actor uuid)` → void
- `_phien_bd_khoi(p_bang text, p_loai text, p_id text)` → text
- `_phien_bd_kiem_khoi(p_bang text, p_loai text, p_id text, p_khoi text)` → void
- `_phien_bd_vao(p_phien uuid)` → claude_phien
- `_phien_bdm_bang(p_mon text)` → TABLE(bang text, ham text, co_vung boolean)
- `_phien_bi_chan()` → boolean
- `_phien_ghi_lich_su()` → trigger
- `_phien_gioi_han_anh_ngay()` → integer
- `_phien_hinh_khoi(p_v text)` → text
- `_phien_kho_cau(p_p claude_phien, p_ma_cau text)` → TABLE(tbl text, nhanh text)
- `_phien_kho_mon()` → text[]
- `_phien_kho_nhanh_ds()` → TABLE(nhanh text, cau text, ban_do_cu text, gan text, de_xuat text, thieu text, kiem_mau text, vung text)
- `_phien_kho_phan1(p_p claude_phien, p_ma_cau text, p_ket_qua text, p_dang_bai text, p_ly_do text, p_chu_de text)` → jsonb
- `_phien_kho_vao(p_phien uuid)` → claude_phien
- `_phien_kiem_khoa()` → void
- `_phien_loai_dang_mo()` → text[]
- `_phien_loai_sua_ban_do()` → text[]
- `_phien_phieu_ghi_lich_su()` → trigger
- `_phien_phieu_touch()` → trigger
- `_phien_tin_bump()` → trigger
- `_phien_touch()` → trigger
- `_phien_xem_duoc(p_phien uuid)` → boolean
- `_phieu_chay_lenh(p_phien uuid, p_lenh jsonb)` → jsonb
- `_phieu_chay_thu(p_phien uuid, p_lenh jsonb)` → jsonb
- `_phieu_dang_chay()` → boolean
- `_phieu_la_nguoi_duyet()` → boolean
- `_phieu_luu_bo()` → jsonb
- `_phong_cap_duoi_ds()` → TABLE(nhan_su_id uuid, khoi text[])
- `_phong_chi_so(p_ds uuid[])` → TABLE(nhan_su_id uuid, hieu_suat numeric, hieu_suat_du boolean, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `_phong_chi_so_pv(p_ds uuid[], p_lop uuid[])` → TABLE(nhan_su_id uuid, hieu_suat numeric, hieu_suat_du boolean, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `_phong_gay_pv(p_ns uuid, p_lop uuid[])` → TABLE(ten_loi text, so_gay integer, trang_thai text, ten_lop text, ngay date, ly_do text, tao_at timestamp with time zone)
- `_phong_ghe_tbm_core(p_mon text[])` → TABLE(khoa text, nhan_su_id uuid, ho_ten text, anh_url text, o text[], mon text, khoi text, so_ta integer, so_ta_co_hs integer, hieu_suat numeric, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `_phong_hoi_cc_bo_tro_case(p jsonb, p_lop uuid[])` → jsonb
- `_phong_hoi_cc_bo_tro_retest(p jsonb, p_lop uuid[])` → jsonb
- `_phong_hoi_cc_bo_tro_tuan(p jsonb, p_lop uuid[])` → jsonb
- `_phong_hoi_cc_cong(p jsonb, p_lop uuid[])` → jsonb
- `_phong_hoi_cc_luong(p jsonb, p_lop uuid[])` → jsonb
- `_phong_hoi_cc_tro_giang(p jsonb, p_lop uuid[])` → jsonb
- `_phong_hoi_chon_ta(p_ten text, p_ta uuid[])` → jsonb
- `_phong_hoi_lop(p_khoi text DEFAULT NULL::text)` → uuid[]
- `_phong_hoi_mon_cua_lop(p_lop uuid[])` → text[]
- `_phong_hoi_o_ok(p_mon text, p_khoi text, p_loc_khoi text)` → boolean
- `_phong_hoi_ta(p_lop uuid[])` → uuid[]
- `_phong_la_cap_duoi(p_ns uuid)` → boolean
- `_phong_la_gd()` → boolean
- `_phong_lop_cua_o(p_mon text, p_khoi text)` → uuid[]
- `_phong_lop_cua_tk(p_tk uuid)` → uuid[]
- `_phong_lop_cua_toi()` → uuid[]
- `_phong_mon_cua_toi()` → text[]
- `_phong_so_khoa()` → TABLE(khoa text, o jsonb)
- `_phong_so_lam_moi(p_ngan_giay integer DEFAULT 25, p_cu_phut integer DEFAULT 10)` → integer
- `_phong_so_ta(p_khoa text)` → TABLE(nhan_su_id uuid, ho_ten text, anh_url text, khoi text[], hieu_suat numeric, hieu_suat_du boolean, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `_phong_so_tinh_o(p_o jsonb)` → jsonb
- `_phong_ta_cua_o(p_mon text, p_khoi text)` → TABLE(nhan_su_id uuid, khoi text[])
- `_phong_ta_cua_tk(p_tk uuid)` → TABLE(nhan_su_id uuid, khoi text[])
- `_phong_trong_pham_vi(p_mon text, p_khoi text)` → boolean
- `_phong_viec_ta(p_ns uuid)` → TABLE(buoi_id uuid, ten_lop text, ngay date, tab text, han timestamp with time zone, dong_dau timestamp with time zone, trang_thai text, la_ton boolean)
- `_phong_viec_ta_pv(p_ns uuid, p_lop uuid[])` → TABLE(buoi_id uuid, ten_lop text, ngay date, tab text, han timestamp with time zone, dong_dau timestamp with time zone, trang_thai text, la_ton boolean)
- `_plan_nhac_han()` → integer
- `_push_bao_cap_nhat(p_ns uuid, p_app text)` → void
- `_qlcl_dong_bang_tuan(p_mon text, p_tuan date, p_chot uuid)` → integer
- `_qlcl_hs_can_tinh(p_mon text, p_khoi text)` → TABLE(hoc_sinh_id uuid)
- `_qlcl_hs_cua_o(p_mon text, p_khoi text)` → TABLE(hoc_sinh_id uuid)
- `_qlcl_lam_moi_nen(p_ngan_giay integer DEFAULT 25)` → integer
- `_qlcl_toan_he()` → boolean
- `_qlcl_tuan_nay()` → date
- `_quan_ly_mon()` → text[]
- `_quan_ly_mon_cua(p_ns uuid)` → text[]
- `_rank_len_bac_ghi(p_mon text, p_hs uuid[] DEFAULT NULL::uuid[])` → integer
- `_sau_gio_dang(p_hs uuid, p_mon text)` → TABLE(ma_dang text, ten_dang text, nhom text, nhom_yeu boolean, score numeric, n integer, thu_tu integer)
- `_sk_can(p_su_kien uuid, p_vai text[])` → void
- `_sk_can_admin()` → void
- `_sk_cap_so(p_su_kien uuid)` → integer
- `_sk_chan()` → void
- `_sk_co_vai(p_su_kien uuid, p_vai text[])` → boolean
- `_sk_dang_ky_log()` → trigger
- `_sk_la_admin()` → boolean
- `_sk_ns_id()` → uuid
- `_sk_phan_cong_log()` → trigger
- `_sk_sk_cua_dang_ky(p uuid)` → uuid
- `_sk_sk_cua_luot(p uuid)` → uuid
- `_sk_so_du(p_nguoi uuid)` → integer
- `_sk_vai(p_su_kien uuid)` → text[]
- `_sk_xu_luot(p_luot uuid)` → jsonb
- `_sotay_bang(p_mon text, p_nhanh text, p_khoi_hs text, OUT bd text, OUT lt text)` → record
- `_sotay_ct_ghi_lich_su()` → trigger
- `_sotay_ct_hinh_truoc_sua()` → trigger
- `_sotay_ct_truoc_ghi()` → trigger
- `_sotay_dem_cau(p_noi_dung text)` → integer
- `_sotay_duoc_doc()` → boolean
- `_sotay_khoi_hs(p_mon text)` → text
- `_sotay_muc_json(p_ma text)` → jsonb
- `_sotay_nhom(p_muc_do smallint)` → text
- `_sync_cau_menh_de(p_bang_con text, p_ban_do text, p_ma_cau text, p_menh_de jsonb)` → void
- `_ta_bo_tro_si_so(p_tu date, p_den date)` → TABLE(viec_id uuid, hen integer, co_mat integer, vang integer, chua_dd integer, ten_vang text, huy boolean)
- `_ta_buoi_thieu_cong(p_tu date, p_den date)` → TABLE(loai text, ngay date, lop_id uuid, ten text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, buoi_hoc_id uuid, ca_bo_tro_id uuid, nhan_su_id uuid, nguoi_phu_trach text)
- `_ta_ca_tu_duyet(p_ca uuid)` → void
- `_ta_cham_cong_kiem_gio()` → trigger
- `_ta_cham_cong_kiem_tu_choi()` → trigger
- `_ta_con_han_tu_khai(p_ngay date, p_ket timestamp with time zone)` → boolean
- `_ta_cong_duoc_ca(p_ca uuid, p_pv text[], p_me uuid)` → boolean
- `_ta_cong_duoc_viec(p_viec uuid, p_pv text[], p_me uuid)` → boolean
- `_ta_cong_ghi_log()` → trigger
- `_ta_cong_pham_vi()` → text[]
- `_ta_cong_viec_kiem()` → trigger
- `_ta_cong_viec_o(p_viec uuid)` → text
- `_ta_cong_xem_duoc()` → boolean
- `_ta_cua_lop(p_lop uuid)` → uuid
- `_ta_doi_chieu(p_tu date, p_den date, p_ns uuid)` → TABLE(loai_dong text, id uuid, cham_cong_id uuid, nhan_su_id uuid, ho_ten text, ngay date, vao_at timestamp with time zone, ra_at timestamp with time zone, vao_chot timestamp with time zone, ra_chot timestamp with time zone, quen_ra boolean, khai_bu boolean, nguon text, loai_viec text, ten_loai text, lop_id uuid, ten_lop text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, hoc_sinh text, ghi_chu text, khop boolean, co text[], lam_ho text, duyet text, ly_do_duyet text)
- `_ta_don_gia_chi_them()` → trigger
- `_ta_don_gia_khoa_ky()` → trigger
- `_ta_don_gia_kiem_sua()` → trigger
- `_ta_don_gia_ky_khoa(p_hieu_luc date)` → date
- `_ta_duoc_khai_bu(p_ngay date)` → boolean
- `_ta_khoa_ky()` → trigger
- `_ta_ky_da_chot(p_ngay date)` → boolean
- `_ta_ky_tinh_trang(p_ky date)` → jsonb
- `_ta_loai_viec_kiem()` → trigger
- `_ta_lop_cua_buoi(p_buoi uuid)` → uuid
- `_ta_luong_ky_bat_bien()` → trigger
- `_ta_luong_ky_core(p_ky date, p_ns uuid DEFAULT NULL::uuid)` → TABLE(nhan_su_id uuid, ho_ten text, package_lop numeric, bo_tro_gio numeric, bo_tro_tien numeric, ngoai_package numeric, gross numeric, tien_phat numeric, net numeric, chi_tiet jsonb, da_chot boolean, lan integer, chot_at timestamp with time zone)
- `_ta_luong_lop_kiem()` → trigger
- `_ta_luong_tinh(p_ky date, p_ns uuid DEFAULT NULL::uuid)` → TABLE(nhan_su_id uuid, ho_ten text, package_lop numeric, bo_tro_gio numeric, bo_tro_tien numeric, ngoai_package numeric, gross numeric, tien_phat numeric, net numeric, chi_tiet jsonb)
- `_ta_moc_cham_cong()` → date
- `_ta_pc_khoang()` → TABLE(nhan_su_id uuid, lop_id uuid, tu date, den date)
- `_ta_tg_tai(p_ngay date, p_lop uuid DEFAULT NULL::uuid, p_ns uuid DEFAULT NULL::uuid)` → TABLE(nhan_su_id uuid, lop_id uuid, la_chinh boolean)
- `_ta_thong_so_ky(p_ky date)` → jsonb
- `_tai_bao_tin(p_thu boolean DEFAULT false)` → text
- `_tai_chup()` → jsonb
- `_tai_gom_ngay(p_ngay date)` → integer
- `_tai_mang(p_vai text, p_doi_tuong text)` → text
- `_tai_nguoi_nhan()` → TABLE(chat_id bigint, ho_ten text)
- `_tai_tin_chua_gui(p_gio integer)` → TABLE(chat_id bigint, id bigint, luc timestamp with time zone, ma text, ten text, muc text, gia_tri numeric, don_vi text, canh_bao numeric, bao_dong numeric, chi_tiet text)
- `_tai_xet_nguong(p_ma text, p_gia_tri double precision, p_chi_tiet text)` → void
- `_task_danh_co_tre(p_task uuid, p_nguoi_lam uuid, p_ly_do text, p_tieu_de text, p_me uuid)` → boolean
- `_task_huy_xin_gia_han(p_task uuid)` → void
- `_task_la_admin()` → boolean
- `_task_nhac_han()` → integer
- `_task_qua_han(p_trang_thai text, p_han date)` → boolean
- `_task_xong_at(p_task uuid)` → timestamp with time zone
- `_tg_ban_tin_du_lieu(p_ngay date)` → jsonb
- `_tg_ds_ta(p_ngay date)` → TABLE(nhan_su_id uuid)
- `_tg_gami_grades_mt_diem()` → trigger
- `_tg_gami_grades_mt_tong()` → trigger
- `_tg_ta_ca_gio_ra_tu_duyet()` → trigger
- `_tg_ta_viec_ca_tu_duyet()` → trigger
- `_tg_tin_bat_bien()` → trigger
- `_tg_viec_ton(p_ngay date)` → TABLE(nhan_su_id uuid, ref_key text, loai text, nhan text, lop_id uuid, ten_lop text, khoi text, mon text, ngay_goc date, han timestamp with time zone, so_luong integer)
- `_the_gioi_bl_json(b the_gioi_binh_luan, p_me uuid, p_ban uuid[])` → jsonb
- `_the_gioi_cho_khoe(p_me uuid)` → SETOF record
- `_the_gioi_ghi_log()` → trigger
- `_the_gioi_khen_json(p_khoa text, p_me uuid, p_ban uuid[])` → jsonb
- `_the_gioi_lop(p_hs uuid, p_mon text)` → TABLE(lop_id uuid, ten_lop text)
- `_the_gioi_nguoi(p_hs uuid, p_lop text, p_ban boolean)` → jsonb
- `_the_gioi_tin(p_tu timestamp with time zone)` → TABLE(khoa text, tang text, nhom text, kieu text, hoc_sinh_id uuid, thanh_vien uuid[], lop_id uuid, mon text, at timestamp with time zone, chi_tiet jsonb)
- `_the_gioi_tin_lam_moi()` → integer
- `_the_gioi_tin_mo(p_khoa text)` → TABLE(nhom text, thanh_vien uuid[])
- `_the_gioi_tin_tinh(p_tu timestamp with time zone)` → TABLE(khoa text, tang text, nhom text, kieu text, hoc_sinh_id uuid, thanh_vien uuid[], lop_id uuid, mon text, at timestamp with time zone, chi_tiet jsonb)
- `_thu_cua_ngay(p date)` → smallint
- `_thu_ten(p_thu smallint)` → text
- `_tich_luy_cua(p_ns uuid, p_ym text)` → TABLE(diem_thang integer, chuoi integer, ngay_cuoi date, ngay_trot date)
- `_tinh_nang_ghi_vet()` → trigger
- `_tinh_san_chay(IN p_giay integer DEFAULT 100)` → null
- `_tk_dong_bo(p_ns uuid)` → void
- `_tk_goc_team(p_team text, p_mon text)` → uuid
- `_tl_bdm_btvn_chia(p_buoi uuid, p_ti_le integer[])` → TABLE(nhom text, thu_nhom integer, ma_cau text, thu integer, phan integer)
- `_tl_bdm_btvn_lui(p_lop uuid, p_ngay date, p_buoi uuid, p_ti_le integer[])` → TABLE(bac integer, buoi uuid, master uuid, tieu_de text, ngay date, nhom text, thu_nhom integer, ma_cau text, thu integer)
- `_tl_bdm_buoi_truoc(p_tai_lieu uuid, p_buoi uuid)` → TABLE(bac integer, buoi uuid, tieu_de text, ngay date)
- `_tl_bdm_cau_da_dung(p_buoi uuid, p_tru_phan uuid DEFAULT NULL::uuid)` → text[]
- `_tl_bdm_cau_vi_tri(p_khoi text)` → TABLE(ma_cau text, la_goc boolean, cum text, loai_cau text, dang_bai_id text, nhom_id text)
- `_tl_bdm_cau_vi_tri(p_khoi text, p_mon text)` → TABLE(ma_cau text, la_goc boolean, cum text, loai_cau text, dang_bai_id text, nhom_id text)
- `_tl_bdm_chep_buoi(p_buoi_nguon uuid, p_tai_lieu_dich uuid, p_ten_moi text, p_map_buoi jsonb)` → TABLE(buoi_moi_id uuid, so_phan integer, so_cau integer)
- `_tl_bdm_dem(p_khoi text, p_mon text)` → TABLE(dem_db jsonb, dem_cp jsonb)
- `_tl_bdm_ghi_cau(p_phan uuid, p_ma_caus text[])` → void
- `_tl_bdm_khoi_nhom(p_nhom text)` → text
- `_tl_bdm_kiem_buoi(p_tai_lieu uuid, p_buoi uuid)` → void
- `_tl_bdm_lui_bac(p_tai_lieu uuid, p_buoi uuid, p_lui_buoi uuid)` → integer
- `_tl_bdm_mon_nhom(p_nhom text)` → text
- `_tl_bdm_phan_cua_buoi(p_buoi uuid)` → SETOF tai_lieu_phan
- `_tl_bdm_so_lan_dung(p_ma_caus text[])` → TABLE(ma_cau text, n bigint)
- `_tl_dong_bo_cau_hinh_in()` → trigger
- `_tl_gop_cau_hinh_in(p_con jsonb, p_goc jsonb)` → jsonb
- `_tl_hh_cau_chuan(p_bai text)` → TABLE(ma_cau text, la_goc boolean, thu_tu integer)
- `_tl_hh_cau_cua_buoi(p_buoi uuid, p_tru_phan uuid DEFAULT NULL::uuid)` → text[]
- `_tl_hh_goi_y(p_bai text, p_n integer, p_tru text[])` → text[]
- `_tl_hh_goi_y_nguyen_bai(p_bai text, p_n integer, p_tru text[])` → text[]
- `_tl_hh_goi_y_uu(p_bai text, p_n integer, p_tru text[], p_test boolean, p_lop uuid)` → text[]
- `_tl_hl_bai_mac_dinh(p_mo_hinh uuid)` → text[]
- `_tl_hl_dong_bo_bai(p_tai_lieu uuid, p_ma_bai text)` → boolean
- `_tl_hl_kiem(p_tai_lieu uuid, p_buoi uuid)` → void
- `_tl_hl_xep(p_tai_lieu uuid)` → void
- `_tq_dang_info(p_mon text, p_ma text[])` → TABLE(ma_dang text, nhom_bc text, muc_do_bc smallint)
- `_trg_bai_lam_cau_thi()` → trigger
- `_trg_bai_lam_thi()` → trigger
- `_trg_bai_test_cau_chu_tn()` → trigger
- `_trg_bai_test_cau_to_o()` → trigger
- `_trg_bdm_cay_ban()` → trigger
- `_trg_bdm_chu_de_khoa_vung()` → trigger
- `_trg_bt_hd_sau_case()` → trigger
- `_trg_btc_phat_hanh_log()` → trigger
- `_trg_bthinh_log()` → trigger
- `_trg_bthinh_mot_buoi_cho_hoc()` → trigger
- `_trg_bthinh_suc_chua()` → trigger
- `_trg_btnhe_diem_danh_khoa()` → trigger
- `_trg_btnhe_dong_case()` → trigger
- `_trg_btvn_bu_exp_buoi_me()` → trigger
- `_trg_btyeu_bao_dong_vao_case()` → trigger
- `_trg_btyeu_dong_bo_dang_ban_do()` → trigger
- `_trg_btyeu_mot_buoi_cho_hoc()` → trigger
- `_trg_btyeu_retest_cau()` → trigger
- `_trg_btyeu_retest_lam()` → trigger
- `_trg_btyeu_suc_chua()` → trigger
- `_trg_buoi_bo_tro_gan_ca()` → trigger
- `_trg_buoi_bo_tro_khoa_ngay()` → trigger
- `_trg_buoi_dv_bu()` → trigger
- `_trg_buoi_hoc_huy_exp()` → trigger
- `_trg_buoi_hoc_online_log()` → trigger
- `_trg_buoi_hoc_phase_log()` → trigger
- `_trg_ca_bo_tro_phong()` → trigger
- `_trg_chan_duyet_dang_cho()` → trigger
- `_trg_chuoi_moc()` → trigger
- `_trg_dai_cau_nguon_loai()` → trigger
- `_trg_dai_kho_chuan()` → trigger
- `_trg_de_thi_dien_dang()` → trigger
- `_trg_gami_exp_ledger_buoi_huy()` → trigger
- `_trg_hh_bai_y_lan()` → trigger
- `_trg_hh_bai_y_moc()` → trigger
- `_trg_hh_dv_bu()` → trigger
- `_trg_hh_y_ghep()` → trigger
- `_trg_hh_y_lan_y_khac()` → trigger
- `_trg_kho_bai_y_lan()` → trigger
- `_trg_kho_cau_dang()` → trigger
- `_trg_kho_cau_dang_cau()` → trigger
- `_trg_kho_cau_khuon_log()` → trigger
- `_trg_kho_test_roi_cau()` → trigger
- `_trg_kho_test_roi_hinh()` → trigger
- `_trg_kho_test_roi_ma_de()` → trigger
- `_trg_kho_y_ghep()` → trigger
- `_trg_kho_y_lan_y_khac()` → trigger
- `_trg_log_doi_dang()` → trigger
- `_trg_log_kho_sua()` → trigger
- `_trg_nhan_su_chan_ghi()` → trigger
- `_trg_pcqlk_dong_bo_ghe()` → trigger
- `_trg_rank_len_bac()` → trigger
- `_trg_sync_dai_menh_de()` → trigger
- `_trg_sync_hgt_menh_de()` → trigger
- `_trg_ta_buoi_hoc_push()` → trigger
- `_trg_ta_retest_push()` → trigger
- `_trg_tai_lieu_duyet_log()` → trigger
- `_trg_tai_lieu_mo_hs_log()` → trigger
- `_trg_thu_hoi_form_tn()` → trigger
- `_trg_vi_tri_dong_bo_team()` → trigger
- `_troly_bc_btvn_ti_le(p_tu date, p_den date)` → jsonb
- `_troly_bc_ca_yeu(p_tu date, p_den date)` → TABLE(ngay date, gio time without time zone, mon text, nguoi_day text, ho_ten text, ten_lop text, ket_qua text, ly_do_huy text, khoa_ca text)
- `_troly_bc_canh_bao(p_tu date, p_den date)` → jsonb
- `_troly_bc_gia_dinh()` → jsonb
- `_troly_bc_them(p_tu date, p_den date)` → jsonb
- `_troly_bc_theo_lop(p_so_ngay integer, p_khoi text[], p_lops text[], p_ten text, p_ghi_chu text)` → jsonb
- `_troly_bc_thong_so(p_tu date, p_den date)` → jsonb
- `_troly_bc_viec_bu(p_tu date, p_den date)` → TABLE(muc text, loai text, ngay date, doi_tuong text, viec text, phu_trach text, han timestamp with time zone, xong_luc timestamp with time zone, tinh_trang text)
- `_troly_bc_viec_buoi(p_tu date, p_den date)` → TABLE(muc text, loai text, ngay date, doi_tuong text, viec text, phu_trach text, han timestamp with time zone, xong_luc timestamp with time zone, tinh_trang text)
- `_troly_bc_viec_yeu(p_tu date, p_den date)` → TABLE(muc text, loai text, ngay date, doi_tuong text, viec text, phu_trach text, han timestamp with time zone, xong_luc timestamp with time zone, tinh_trang text)
- `_troly_ca_nhan_loc_nop(p jsonb, p_lops text[])` → jsonb
- `_troly_ca_yeu_goc(p_tu date, p_den date)` → TABLE(case_id uuid, case_mo_luc timestamp with time zone, xep_luc timestamp with time zone, ngay date, gio time without time zone, mon text, nguoi_day text, ho_ten text, ten_lop text, ket_qua text, ly_do_huy text, khoa_ca text)
- `_troly_cb_so(p_cb jsonb, p_ma text)` → integer
- `_troly_cc_bo_tro(p jsonb)` → jsonb
- `_troly_cc_hoc_phi_hoc_sinh(p jsonb)` → jsonb
- `_troly_cc_hoc_phi_no(p jsonb)` → jsonb
- `_troly_cc_hoc_tap_hoc_sinh(p jsonb)` → jsonb
- `_troly_cc_ket_qua_lop(p jsonb)` → jsonb
- `_troly_cc_ket_qua_viec_thang(p jsonb)` → jsonb
- `_troly_cc_thieu_btvn(p jsonb)` → jsonb
- `_troly_cc_tinh_trang_buoi(p jsonb)` → jsonb
- `_troly_cc_tuyen_sinh(p jsonb)` → jsonb
- `_troly_cc_vang_hoc(p jsonb)` → jsonb
- `_troly_cc_viec_phat_trien(p jsonb)` → jsonb
- `_troly_cc_viec_van_hanh(p jsonb)` → jsonb
- `_troly_cc_xep_hang(p jsonb)` → jsonb
- `_troly_chenh(a jsonb, b jsonb, VARIADIC p text[])` → numeric
- `_troly_chon_hs(p_ten text, p_lop text DEFAULT NULL::text)` → jsonb
- `_troly_chon_lop(p_ten text)` → jsonb
- `_troly_chon_ns(p_ten text)` → jsonb
- `_troly_dau_tuan(p date)` → date
- `_troly_gac()` → void
- `_troly_hom_nay()` → date
- `_troly_khoang(p interval)` → text
- `_troly_matrix(p_lop uuid, p_phase text, p_tu date, p_den date)` → TABLE(ngay date, buoi_hoc_id uuid, hoc_sinh_id uuid, pct integer, status text)
- `_troly_ngay(p text, p_mac_dinh date)` → date
- `_troly_ten_dang(p_ma text)` → jsonb
- `_troly_thang(p text, p_mac_dinh date)` → date
- `_troly_thu(p date)` → text
- `_troly_truong_van_hanh()` → text
- `_troly_tuan_cap_nhat(p_tuan date, p_ep boolean DEFAULT false, p_toi_da integer DEFAULT 3)` → integer
- `_troly_tuan_danh_muc()` → TABLE(thu_tu integer, bang text, ma text, ten text, duong_dan text[], tu_so text[], mau_so text[], don_vi text, chieu_tot text, san_lech numeric, can_chin boolean, neo text[])
- `_troly_tuan_doc(p_tu date)` → jsonb
- `_troly_tuan_duoi(p_tu date, p_den date)` → jsonb
- `_troly_tuan_hoc_tap(p_tu date, p_den date)` → jsonb
- `_troly_tuan_phien_ban()` → integer
- `_troly_tuan_so(p_tu date, p_den date)` → jsonb
- `_troly_tuan_so_day_du(p_tu date, p_den date)` → jsonb
- `_troly_tuan_tinh_luu(p_tu date, p_ns uuid)` → troly_bao_cao_luu
- `_troly_tuan_tong_khau(p_khau jsonb)` → jsonb
- `_troly_tuan_tuyen_sinh(p_tu date, p_den date)` → jsonb
- `_troly_tuan_xep_hang(p_tu date, p_den date)` → jsonb
- `_troly_viec_buoi_goc(p_tu date, p_den date)` → TABLE(buoi_id uuid, tab text, ten_lop text, ngay date, dong_at timestamp with time zone, han timestamp with time zone, phu_trach text, nguoi_ids uuid[], n_dl integer, n_thieu integer, ten_thieu text, kq text)
- `_trong_pham_vi(p_mon text, p_khoi text)` → boolean
- `_truong_khoi_tro_len(p_mon text, p_khoi text)` → boolean
- `_ts_buoi_mo(p_tu date, p_den date)` → TABLE(khung_id uuid, ngay date, tu time without time zone, den time without time zone)
- `_ts_dang_ky_test(p jsonb, p_nguon text, p_kenh text, p_tu_nhan_su uuid, p_max_ngay integer, p_som timestamp without time zone)` → jsonb
- `_ts_gio_trong_buoi(p_ngay date, p_tu time without time zone, p_den time without time zone, p_tl integer, p_som timestamp without time zone)` → TABLE(bat_dau time without time zone, xong time without time zone)
- `_ts_gio_vn()` → timestamp without time zone
- `_ts_khung_chan_trung()` → trigger
- `_ts_kiem_ca(p_khung uuid, p_ngay date, p_som timestamp without time zone, p_max_ngay integer)` → text
- `_ts_kiem_slot(p_khung uuid, p_ngay date, p_bd time without time zone, p_tl integer, p_som timestamp without time zone, p_max_ngay integer)` → text
- `_ts_lop_cua_khoi(p_khoi text)` → text
- `_ts_lop_hop_le(p_lop text)` → boolean
- `_ts_lop_thu_tu(p_lop text)` → numeric
- `_ts_mon_theo_lop()` → TABLE(lop text, mon text, thoi_luong_phut integer)
- `_ts_mon_theo_nhom()` → TABLE(nhom text, mon text, thoi_luong_phut integer)
- `_ts_nhom_cua_lop(p_lop text)` → text
- `_ts_sdt_chuan(p text)` → text
- `_ts_ten_chuan(p text)` → text
- `_ts_ten_lop(p_lop text)` → text
- `_ts_ten_nhom(p_nhom text)` → text
- `_ts_thu_tkb(p_thu_iso integer)` → integer
- `_ts_thu_tu_nhom(p_nhom text)` → integer
- `_tsa_keo_tha_key(p_dap_an text, p_noi_dung text, p_lua_chon jsonb)` → jsonb
- `_tt_cho_nhan(p_hs uuid)` → integer
- `_tt_chot_hs(p_hs uuid)` → jsonb
- `_tt_dat_duoc(p_hs uuid)` → TABLE(ma text, bac integer, mon text, dat_at timestamp with time zone)
- `_tt_mon_chinh(p_hs uuid)` → text
- `_tt_mua()` → TABLE(mua text, tu date)
- `_tt_tien_do(p_hs uuid)` → jsonb
- `_tu_dong_sang_t2()` → jsonb
- `_tu_dong_sang_t2_neu_thieu()` → jsonb
- `_tu_luyen_chon_dang(p_hs uuid, p_mon text, p_so integer DEFAULT 10)` → jsonb
- `_tu_luyen_dau_cua_so_truoc()` → timestamp with time zone
- `_tu_luyen_mastery_dang(p_hs uuid, p_moc timestamp with time zone)` → TABLE(ma_dang text, score numeric, muc text, gan_day boolean)
- `_tu_luyen_so_cau_tinh(p_khoi text)` → integer
- `_vatly_bdm_bump_nhom()` → trigger
- `_vatly_bdm_duyet_duoc(p_khoi text)` → boolean
- `_vatly_bdm_gan(p_ma_cau text, p_dang_bai text, p_nguon text)` → integer
- `_vatly_bdm_ghi_log()` → trigger
- `_vatly_bdm_khoi_cua_nhom(p_nhom text)` → text
- `_vatly_bdm_khop_nguon(p_khoi text, p_hang text)` → TABLE(ma_cau text, dang_bai_id text, chu_de_id text, ly_do text, chac text)
- `_vatly_bdm_thu_tu()` → trigger
- `_vatly_bdm_tien_de_cung_o()` → trigger
- `_vatly_bdm_tien_de_kiem()` → trigger
- `_vatly_bdm_xoa_cac_nhom(p_nhom text[])` → jsonb
- `_vatly_do_o_bdm(p_ma_cau text, p_ma_dang_chep text)` → text
- `_vatly_la_lan_do(p_ma_cau text, p_ma_dang_chep text)` → boolean
- `_viec_dong_dau(p_buoi uuid, p_tab text, p_dong_at timestamp with time zone)` → timestamp with time zone
- `_viec_lh_con_tuoi(p_tu date, p_den date)` → boolean
- `_viec_lh_doc(p_tu date, p_den date)` → TABLE(nhan_su_id uuid, buoi_id uuid, lop_id uuid, ten_lop text, ngay date, vai text, tab text, dong_at timestamp with time zone, han timestamp with time zone, et_online boolean, ref_key text)
- `_viec_lh_lam_moi()` → integer
- `_viec_nguoi_luc_han(p_lop uuid, p_mon text, p_khoi text, p_tab text, p_han timestamp with time zone)` → TABLE(nhan_su_id uuid, vai text, nguon text)
- `_viec_phu_trach_snap_bat_bien()` → trigger
- `_xep_chu_ten(p text)` → text
- `_xu_dong_bo(p_hs uuid DEFAULT NULL::uuid, p_thang text[] DEFAULT NULL::text[], p_nguoi uuid DEFAULT NULL::uuid)` → TABLE(so_dong integer, tong_xu integer)
- `_xu_nghi_ve_0(p_hs uuid DEFAULT NULL::uuid)` → integer
- `_xu_thanh_phan_lam_moi(p_thang text[])` → integer
- `_xu_thanh_phan_tinh(p_ym text, p_hs uuid DEFAULT NULL::uuid)` → TABLE(hoc_sinh_id uuid, mon text, nguon text, exp integer, xu integer)
- `_zl_tin_bat_bien()` → trigger
- `bai_lam_cau_ghi_duoc(p_bai_lam uuid, p_cau uuid)` → boolean
- `bai_test_con_han(p_bai_test uuid)` → boolean
- `bao_cao_ph_preset_touch()` → trigger
- `buoi_ke_tiep(p_lop uuid, p_tu date)` → date
- `chi_me_id()` → uuid
- `co_chuc_nang(p_chuc_nang text)` → boolean
- `co_quyen_ghi(p_chuc_nang text)` → boolean
- `count_cau_by_bai_hh(p_khoi text)` → jsonb
- `count_cau_by_dang(p_tbl text)` → jsonb
- `current_nhan_su_id()` → uuid
- `dai_cau_form_dien_kiem()` → trigger
- `dai_cau_form_dien_thu_hoi()` → trigger
- `dai_cau_form_tn_kiem()` → trigger
- `dai_cum_hau_due(goc text)` → TABLE(ma_cum text, do_sau integer)
- `dai_cum_tien_de_bao_dong(goc text)` → TABLE(ma_cum text, do_sau integer)
- `dai_dang_hau_due(goc text)` → TABLE(ma_dang text, do_sau integer)
- `dai_dang_tien_de_bao_dong(goc text)` → TABLE(ma_dang text, do_sau integer)
- `et_de(p_bai_test uuid)` → jsonb
- `et_nop(p_bai_lam uuid)` → jsonb
- `fn_ai_chi_phi(p_tu date, p_den date)` → jsonb
- `fn_ai_nhap_claude_code(p_ns uuid, p_ds jsonb)` → jsonb
- `fn_ban_be_cua_toi()` → jsonb
- `fn_ban_be_goi_y(p_tim text)` → jsonb
- `fn_ban_be_gui(p_hs uuid)` → text
- `fn_ban_be_huy(p_hs uuid)` → void
- `fn_ban_be_tra_loi(p_loi_moi uuid, p_dong_y boolean)` → void
- `fn_ban_do_phieu_luu(p_mon text)` → jsonb
- `fn_ban_do_phieu_luu_man(p_mon text, p_ma_dang text)` → jsonb
- `fn_ban_qua_bat_dau(p_buoi uuid, p_che_do text, p_so_doi smallint, p_phut smallint, p_doi jsonb)` → jsonb
- `fn_ban_qua_chia_doi(p_buoi uuid, p_so_doi smallint)` → jsonb
- `fn_ban_qua_chot(p_buoi uuid, p_kq jsonb)` → jsonb
- `fn_ban_qua_tinh_hinh(p_buoi uuid)` → jsonb
- `fn_bao_loi_cau_ds(p_trang_thai text DEFAULT 'moi'::text)` → jsonb
- `fn_bao_loi_cau_xu_ly(p_mon text, p_ma_cau text, p_ket_qua text, p_ghi_chu text DEFAULT NULL::text)` → integer
- `fn_bao_loi_luong(p_id uuid)` → jsonb
- `fn_bao_loi_tra_loi(p_id uuid, p_noi_dung text)` → void
- `fn_bao_sai_cho_duyet_cua_toi()` → TABLE(lop_id uuid, ngay date, so_bao integer, bao_dau timestamp with time zone)
- `fn_bc_ky_chot_hs(p_hs uuid, p_mon text, p_ky uuid)` → timestamp with time zone
- `fn_bc_ky_cong_bo(p_hs uuid, p_mon text, p_ky uuid)` → timestamp with time zone
- `fn_bc_ky_cong_bo_lop(p_lop uuid, p_mon text, p_ky uuid)` → jsonb
- `fn_bc_ky_du_lieu(p_hs uuid, p_mon text, p_ky uuid)` → jsonb
- `fn_bc_ky_mo_lai(p_hs uuid, p_mon text, p_ky uuid)` → void
- `fn_bc_ky_nghi_lech(p_hs uuid[], p_mon text, p_ky uuid)` → uuid[]
- `fn_bc_ky_tinh(p_hs uuid, p_mon text, p_ky uuid)` → jsonb
- `fn_bc_ky_trang_thai(p_hs uuid[], p_mon text, p_ky uuid)` → TABLE(hoc_sinh_id uuid, trang_thai text)
- `fn_bc_ky_xem(p_hs uuid, p_mon text, p_ky uuid)` → jsonb
- `fn_bcmt_chot(p_tuan date, p_mon text, p_nhan_xet text)` → jsonb
- `fn_bcmt_lay(p_tuan date, p_mon text)` → jsonb
- `fn_bcmt_luu(p_tuan date, p_mon text, p_nhan_xet text)` → jsonb
- `fn_bctk_hang(p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_bctk_hien_tai()` → jsonb
- `fn_bctk_hien_tai_o(p_mon text, p_khoi text)` → jsonb
- `fn_bctk_lay(p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_bctk_luu_nhap(p_tuan date, p_ca_nhan jsonb, p_tu_viet jsonb)` → jsonb
- `fn_bctk_nop(p_tuan date, p_ca_nhan jsonb, p_tu_viet jsonb)` → jsonb
- `fn_bctk_so(p_o jsonb, p_tu date)` → jsonb
- `fn_bctk_trend(p_o jsonb, p_tu date)` → jsonb
- `fn_bctk_tuan(p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_bctk_tuan_o(p_mon text, p_khoi text, p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_bctk_xem(p_id uuid)` → jsonb
- `fn_bctk_xu_ly(p_id uuid, p_duyet boolean, p_ly_do text DEFAULT NULL::text)` → jsonb
- `fn_bdm_cau_chua_gan(p_nhom text, p_chu_de text, p_chuyen_de text, p_limit integer DEFAULT 200, p_offset integer DEFAULT 0)` → jsonb
- `fn_bdm_cau_chuyen_dang(p_ma_cau text, p_dang_bai text, p_ca_ban_sao boolean DEFAULT true)` → jsonb
- `fn_bdm_cau_xoa(p_ma_cau text, p_ca_ban_sao boolean DEFAULT false)` → integer
- `fn_bdm_cay(p_khoi text, p_nhanh text DEFAULT NULL::text)` → jsonb
- `fn_bdm_chuyen_dang_bai(p_id text, p_nhom_id text, p_thu_tu_dich text[])` → void
- `fn_bdm_chuyen_nhom(p_id text, p_chu_de_id text, p_chuyen_de_id text, p_thu_tu_dich text[])` → void
- `fn_bdm_chuyen_o(p_chu_de_cu text, p_chuyen_de_id text, p_chu_de_moi text)` → void
- `fn_bdm_dang_chon(p_mon text, p_khoi text)` → jsonb
- `fn_bdm_dang_cu(p_khoi text)` → jsonb
- `fn_bdm_dang_cua_cau(p_ma_caus text[])` → TABLE(ma_cau text, ma_dang text)
- `fn_bdm_gan_cau(p_ma_caus text[], p_dang_bai text, p_nguon text DEFAULT 'nguoi'::text)` → integer
- `fn_bdm_gan_cum(p_ma_cum text, p_dang_bai text)` → void
- `fn_bdm_gop_chuyen_de(p_tu text, p_vao text)` → void
- `fn_bdm_ha_nhom(p_id text, p_nhom_dich text)` → text
- `fn_bdm_kho_cau(p_loai text, p_id text, p_loc text DEFAULT 'tat_ca'::text, p_limit integer DEFAULT 40, p_offset integer DEFAULT 0)` → TABLE(tong bigint, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text, anh_dap_an text, da_duyet boolean, kho_chuan boolean, kiem_may text, nguon text, la_goc boolean, nguon_gan text, dang_bai_id text, dang_bai text, ly_do text)
- `fn_bdm_kho_cau_tag(p_loai text, p_id text, p_loc text, p_tag text, p_limit integer DEFAULT 40, p_offset integer DEFAULT 0)` → TABLE(tong bigint, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text, anh_dap_an text, da_duyet boolean, kho_chuan boolean, kiem_may text, nguon text, la_goc boolean, nguon_gan text, dang_bai_id text, dang_bai text, ly_do text)
- `fn_bdm_khop_dem(p_khoi text, p_chu_de text DEFAULT NULL::text, p_nguon text DEFAULT NULL::text, p_loc text DEFAULT NULL::text)` → jsonb
- `fn_bdm_khop_dich(p_khoi text)` → jsonb
- `fn_bdm_khop_giao(p_tai_khoan uuid, p_khoi text, p_chu_de text DEFAULT NULL::text)` → bigint
- `fn_bdm_khop_go(p_id bigint)` → void
- `fn_bdm_khop_goi_y(p_khoi text, p_ma_cau text[], p_n integer DEFAULT 6)` → jsonb
- `fn_bdm_khop_hang(p_khoi text, p_hang text, p_limit integer DEFAULT 30, p_offset integer DEFAULT 0, p_chu_de text DEFAULT NULL::text, p_nguon text DEFAULT NULL::text, p_loc text DEFAULT NULL::text)` → jsonb
- `fn_bdm_khop_loc_ds(p_khoi text, p_hang text, p_cap text, p_nguon text DEFAULT NULL::text)` → TABLE(id text, ten text, duong text, so_cau bigint)
- `fn_bdm_khop_nguon_ds(p_khoi text, p_hang text, p_chu_de text DEFAULT NULL::text, p_loc text DEFAULT NULL::text)` → TABLE(nguon text, so_cau bigint)
- `fn_bdm_khop_pham_vi()` → jsonb
- `fn_bdm_khop_quyet(p_ma_cau text, p_hanh_dong text, p_dang_bai text DEFAULT NULL::text, p_ly_do text DEFAULT NULL::text)` → jsonb
- `fn_bdm_khop_ung_vien()` → jsonb
- `fn_bdm_nang_dang_bai(p_id text, p_chu_de_id text, p_chuyen_de_id text)` → text
- `fn_bdm_nguoi_gan_cau(p_mon text, p_ma_cau text, p_dang_bai text)` → jsonb
- `fn_bdm_nhap_cau(p_mon text, p_khoi text, p_cau jsonb, p_dang_bai text, p_chu_de text)` → text
- `fn_bdm_sap_xep(p_loai text, p_ids text[])` → void
- `fn_bdm_tien_do_nguon(p_khoi text DEFAULT NULL::text)` → TABLE(khoi text, nguon_loai text, goc bigint, da_xep bigint, da_xep_ai bigint, cho_duyet bigint, thieu_dang bigint, chua_xep bigint, pct_da_xep numeric)
- `fn_bdm_xoa_chu_de(p_id text)` → jsonb
- `fn_bdm_xoa_nhom(p_id text)` → jsonb
- `fn_bdm_xoa_o(p_chu_de text, p_chuyen_de text)` → jsonb
- `fn_bo_dau(p text)` → text
- `fn_bo_tro_dashboard_tuan(p_den date DEFAULT NULL::date, p_so_tuan integer DEFAULT 3)` → jsonb
- `fn_bo_tro_trong_ngay(p_ngay date DEFAULT NULL::date)` → jsonb
- `fn_bo_tro_tu_kiem(p_tu date DEFAULT NULL::date, p_den date DEFAULT NULL::date)` → jsonb
- `fn_botro_bao_dong(p_mon text)` → jsonb
- `fn_botro_cham_tay(p_bai_test_cau uuid, p_verdict text)` → jsonb
- `fn_botro_chi_tiet(p_tu date, p_den date, p_loai text[] DEFAULT NULL::text[], p_tt text[] DEFAULT NULL::text[], p_khoi text DEFAULT NULL::text, p_gan_ca text DEFAULT NULL::text, p_q text DEFAULT NULL::text, p_limit integer DEFAULT 200, p_offset integer DEFAULT 0)` → jsonb
- `fn_botro_chot_tuan(p_mon text, p_ung_vien jsonb, p_theo_doi_cd jsonb DEFAULT '[]'::jsonb)` → uuid
- `fn_botro_danh_sach_tuan(p_mon text, p_loai text)` → jsonb
- `fn_botro_et_btvn(p_hs uuid, p_n integer DEFAULT 4)` → jsonb
- `fn_botro_giay_nop(p_bai_test uuid)` → jsonb
- `fn_botro_ket_qua_tuan(p_tu date, p_den date)` → jsonb
- `fn_botro_ket_qua_tuan_loai(p_tu date, p_den date, p_loai text)` → jsonb
- `fn_botro_lan_do_lop(p_hs uuid[], p_mon text, p_che_do text DEFAULT NULL::text)` → jsonb
- `fn_botro_lap_day_ca(p_tu date, p_den date, p_khoi text DEFAULT NULL::text, p_co_mat boolean DEFAULT false)` → jsonb
- `fn_botro_theo_doi_ket_thuc(p_id uuid, p_trang_thai text, p_ly_do text DEFAULT NULL::text)` → void
- `fn_botro_theo_doi_vao(p_hs uuid, p_mon text, p_nguon text, p_ghi_chu text DEFAULT NULL::text, p_bo_qua boolean DEFAULT false)` → uuid
- `fn_bt_chot(p_hs uuid, p_mon text, p_nhom text[], p_muc integer, p_uu_tien integer, p_ghi_chu text)` → jsonb
- `fn_bt_dashboard(p_mon text)` → jsonb
- `fn_bt_dong_cau(p_bt uuid, p_cau uuid[])` → jsonb
- `fn_bt_ds(p_mon text, p_khoi text, p_tu date, p_den date, p_hs uuid DEFAULT NULL::uuid, p_lop uuid DEFAULT NULL::uuid, p_muc integer DEFAULT NULL::integer)` → jsonb
- `fn_bt_giao_bai_tap(p_hs uuid, p_mon text, p_nhom text[], p_ghi_chu text DEFAULT NULL::text)` → jsonb
- `fn_bt_giao_phieu_giay(p_hs uuid, p_mon text, p_nhom text[], p_ghi_chu text DEFAULT NULL::text)` → jsonb
- `fn_bt_hien_tai_hs(p_hs uuid, p_mon text)` → jsonb
- `fn_bt_huy(p_id uuid, p_ly_do text)` → jsonb
- `fn_bt_huy_nhom(p_id uuid, p_ly_do text)` → jsonb
- `fn_bt_ket_luan(p_hs uuid, p_mon text, p_kieu text, p_ghi_chu text)` → jsonb
- `fn_bt_mo_cau(p_bt uuid, p_cau uuid[])` → jsonb
- `fn_bt_mo_phan_dau(p_bt uuid)` → jsonb
- `fn_bt_mo_toan_bo(p_bt uuid)` → jsonb
- `fn_bt_nhom_treo_lop(p_mon text, p_lop uuid DEFAULT NULL::uuid, p_cua_toi boolean DEFAULT false)` → jsonb
- `fn_bt_phat_hanh_dang(p_bt uuid, p_ma_dang text)` → timestamp with time zone
- `fn_bt_phieu_in(p_nhom uuid[])` → jsonb
- `fn_bt_phieu_kho(p_mon text[] DEFAULT NULL::text[], p_tu date DEFAULT NULL::date, p_den date DEFAULT NULL::date)` → jsonb
- `fn_bt_review_hang(p_mon text, p_khoi text)` → jsonb
- `fn_bt_thu_hoi_dang(p_bt uuid, p_ma_dang text)` → void
- `fn_bt_tu_phat_hanh_dang1()` → trigger
- `fn_bthinh_danh_sach(p_trang_thai text DEFAULT 'dang_xu'::text, p_limit integer DEFAULT 300)` → jsonb
- `fn_bthinh_doi(p_case uuid, p_muc integer DEFAULT NULL::integer, p_uu_tien integer DEFAULT NULL::integer)` → jsonb
- `fn_bthinh_dong(p_case uuid, p_ket_qua text, p_ghi_chu text DEFAULT NULL::text)` → void
- `fn_bthinh_gan_tai_lieu(p_buoi uuid, p_tai_lieu uuid[])` → integer
- `fn_bthinh_hoan_tat(p_buoi uuid, p_nhan_xet text, p_con_tiep boolean DEFAULT false)` → jsonb
- `fn_bthinh_lich_su(p_case uuid)` → jsonb
- `fn_bthinh_mo(p_hs uuid, p_muc integer, p_uu_tien integer, p_ly_do text, p_lop uuid DEFAULT NULL::uuid)` → uuid
- `fn_bthinh_viec_cua_toi()` → jsonb
- `fn_btk_dang_nhom(p_hs uuid, p_mon text, p_nhom text)` → jsonb
- `fn_btk_ds(p_mon text, p_khoi text DEFAULT NULL::text, p_so_ngay integer DEFAULT 14)` → jsonb
- `fn_btk_duyet(p_id uuid)` → jsonb
- `fn_btk_goi_y(p_hs uuid, p_mon text)` → jsonb
- `fn_btk_goi_y_tat_ca(p_hs uuid, p_mon text)` → jsonb
- `fn_btk_gui(p_mon text, p_khoi text)` → integer
- `fn_btk_huy(p_id uuid)` → void
- `fn_btk_luu(p_id uuid, p_hs uuid, p_mon text, p_nhom text[], p_muc integer, p_uu_tien integer, p_ghi_chu text)` → uuid
- `fn_btk_tra_lai(p_id uuid, p_ly_do text)` → void
- `fn_btnhe_buoi_lop(p_lop uuid, p_so_ngay integer DEFAULT 14)` → TABLE(ngay date, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, phong text, ta_id uuid, ta_ten text, so_ca_sau_gio integer)
- `fn_btnhe_cho()` → jsonb
- `fn_btnhe_diem_danh(p_bhh uuid, p_tt text)` → jsonb
- `fn_btnhe_doi_muc(p_hs uuid, p_mon text, p_muc integer)` → jsonb
- `fn_btnhe_doi_ta(p_ca uuid, p_ta uuid)` → jsonb
- `fn_btnhe_ds(p_tu date, p_den date)` → jsonb
- `fn_btnhe_fill_dang(p_case uuid)` → integer
- `fn_btnhe_goi_y_dang(p_buoi uuid, p_ma_dang text, p_n integer, p_tru text[])` → text[]
- `fn_btnhe_hs_duyet(p_lop uuid)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, cho boolean, duyet_at timestamp with time zone, so_ca_tuan integer, so_dang integer, nhom jsonb, ghi_chu text)
- `fn_btnhe_huy(p_ca uuid, p_ly_do text)` → integer
- `fn_btnhe_in_ly_thuyet(p_buoi uuid)` → jsonb
- `fn_btnhe_in_test(p_buoi uuid)` → jsonb
- `fn_btnhe_lop_cho()` → TABLE(lop_id uuid, ten_lop text, mon text, khoi text, so_em integer, so_cho integer)
- `fn_btnhe_lop_cua_toi(p_ngay date)` → TABLE(lop_id uuid, ten_lop text, mon text, khoi text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, phong text, ta_id uuid, ta_ten text)
- `fn_btnhe_lop_hs(p_lop uuid, p_ngay date)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, so_dang_yeu integer, dang_yeu text[], so_ca_nhe_tuan integer)
- `fn_btnhe_luu_bai(p_buoi uuid, p_loai text, p_ds jsonb, p_cau_hinh jsonb)` → jsonb
- `fn_btnhe_nhap_dcs(p_bai_test_cau uuid, p_kq text)` → jsonb
- `fn_btnhe_soan(p_buoi uuid, p_loai text, p_so integer DEFAULT 3)` → jsonb
- `fn_btnhe_ta_nhap_ds()` → jsonb
- `fn_btnhe_ta_note(p_buoi uuid, p_noi_dung text)` → void
- `fn_btnhe_ta_note_doc(p_buoi uuid[])` → TABLE(buoi_hoc_id uuid, noi_dung text, ten_ta text, updated_at timestamp with time zone)
- `fn_btnhe_tao(p_lop uuid, p_kieu text, p_ngay date, p_gio_bat_dau time without time zone, p_phut integer, p_phong text, p_hs uuid[], p_ta uuid)` → jsonb
- `fn_btvn_ai_chot(p_lan_id uuid, p_items jsonb)` → integer
- `fn_btvn_ai_dat_anh_cham(p_anh_id uuid, p_path text)` → boolean
- `fn_btvn_ai_diem(p_lan_id uuid)` → jsonb
- `fn_btvn_ai_du_lieu(p_buoi_hoc_id uuid, p_hoc_sinh_id uuid)` → jsonb
- `fn_btvn_ai_ghi(p_buoi_hoc_id uuid, p_hoc_sinh_id uuid, p_model text, p_rule_version text, p_nhan_xet_chung text, p_thu_tu_anh uuid[], p_cau jsonb, p_tokens_in integer, p_tokens_out integer)` → uuid
- `fn_btvn_ai_lop_cua_toi()` → TABLE(lop_id uuid, ten_lop text, mon text, khoi text, phu_trach boolean)
- `fn_btvn_ai_trang_thai(p_buoi_hoc_id uuid)` → TABLE(hoc_sinh_id uuid, yeu_cau_at timestamp with time zone, lan_moi_at timestamp with time zone, cho_cham boolean, chot boolean)
- `fn_btvn_ai_yeu_cau(p_buoi_hoc_id uuid, p_hoc_sinh_id uuid)` → timestamp with time zone
- `fn_btvn_anh_bo(p_anh_id uuid)` → void
- `fn_btvn_anh_doi_cho(p_anh_id uuid, p_huong integer)` → void
- `fn_btvn_anh_xoay(p_anh_id uuid, p_goc integer)` → void
- `fn_btvn_bo_trong_theo_buoi(p_hs uuid, p_buoi uuid[])` → TABLE(buoi_hoc_id uuid, so_bo_trong integer)
- `fn_btvn_bu_theo_buoi_me(p_buoi uuid[], p_hs uuid DEFAULT NULL::uuid)` → TABLE(buoi_me_id uuid, hoc_sinh_id uuid, buoi_bu_id uuid, ngay_bu date, so_cau integer, pct integer, trang_thai_nop text, thai_do text)
- `fn_btvn_buoi_cua_lop(p_lop_id uuid)` → TABLE(id uuid, ngay date, dong boolean, co_phieu boolean)
- `fn_btvn_cau_bo_trong(p_hs uuid)` → TABLE(buoi_hoc_id uuid, ngay date, ma_dang text)
- `fn_btvn_chuyen_buoi(p_hoc_sinh_id uuid, p_buoi_cu uuid, p_buoi_moi uuid)` → void
- `fn_btvn_de_xuat_trang_thai(p_buoi_hoc_id uuid)` → TABLE(hoc_sinh_id uuid, nop_at timestamp with time zone, de_xuat text)
- `fn_btvn_nop_ta_them(p_hoc_sinh_id uuid, p_buoi_hoc_id uuid, p_paths text[])` → jsonb
- `fn_btvn_nop_tao(p_hoc_sinh_id uuid, p_buoi_hoc_id uuid, p_paths text[])` → jsonb
- `fn_btvn_nop_tao_auto(p_hoc_sinh_id uuid, p_paths text[])` → jsonb
- `fn_btvn_nop_touch()` → trigger
- `fn_btvn_online_dong_bo(p_buoi uuid)` → jsonb
- `fn_btvn_tra_bai(p_hoc_sinh_id uuid, p_buoi_hoc_id uuid)` → void
- `fn_btvn_tra_bai_buoi(p_buoi_hoc_id uuid)` → integer
- `fn_btvn_tra_chi_tiet_cua_toi(p_buoi_hoc_id uuid)` → jsonb
- `fn_btvn_tra_chua_xem_cua_toi()` → integer
- `fn_btvn_tra_cua_toi()` → TABLE(buoi_hoc_id uuid, ngay date, mon text, ten_lop text, nop_at timestamp with time zone, tra_at timestamp with time zone, da_xem boolean, so_cau integer, so_dung integer, so_chua_tron integer, so_sai integer)
- `fn_btvn_tra_da_xem(p_buoi_hoc_id uuid)` → void
- `fn_btvn_xac_nhan_buoi(p_hoc_sinh_id uuid, p_buoi_hoc_id uuid)` → void
- `fn_btyeu_bo_diem_danh(p_bhh uuid)` → void
- `fn_btyeu_bu_retest_ton()` → integer
- `fn_btyeu_ca_cua_toi()` → jsonb
- `fn_btyeu_ca_sap_toi(p_tu date DEFAULT NULL::date, p_den date DEFAULT NULL::date)` → jsonb
- `fn_btyeu_ca_ta(p_buoi uuid)` → jsonb
- `fn_btyeu_ca_theo_doi(p_ngay date DEFAULT NULL::date)` → jsonb
- `fn_btyeu_capacity_khoi(p_mon text DEFAULT NULL::text)` → jsonb
- `fn_btyeu_case_dang_nhom(p_case uuid)` → TABLE(id uuid, ma_dang text, ten_dang text, ten_chuyen_de text, day_at timestamp with time zone, dong_at timestamp with time zone, nhom_id text, ten_nhom text, nhom_score numeric, nhom_muc text, nhom_n integer, score numeric, muc text, n integer)
- `fn_btyeu_case_xep_lich(p_mon text DEFAULT NULL::text)` → jsonb
- `fn_btyeu_chi_tiet_case(p_case uuid)` → jsonb
- `fn_btyeu_dang_goi_y_moi(p_hs uuid, p_mon text)` → TABLE(ma_dang text, ten_dang text, ten_chuyen_de text, score numeric, n integer, muc text, tin text)
- `fn_btyeu_dang_goi_y_nhom(p_hs uuid, p_mon text)` → TABLE(ma_dang text, ten_dang text, ten_chuyen_de text, score numeric, n integer, muc text, tin text, nhom_id text, ten_nhom text, nhom_score numeric, nhom_muc text, nhom_n integer)
- `fn_btyeu_dang_yeu_2_cua_so_moi(p_hs uuid, p_mon text)` → TABLE(ma_dang text, ten_dang text, score numeric, n integer)
- `fn_btyeu_de_xuat_dang_moi(p_mon text DEFAULT NULL::text, p_case uuid DEFAULT NULL::uuid, p_thuc_hien boolean DEFAULT false)` → jsonb
- `fn_btyeu_dem(p_ns uuid)` → integer
- `fn_btyeu_doi_level(p_case uuid, p_level integer, p_ly_do text DEFAULT NULL::text)` → jsonb
- `fn_btyeu_don_ca_khong_dien_ra()` → jsonb
- `fn_btyeu_dong_ca(p_buoi uuid)` → jsonb
- `fn_btyeu_fill_dang_yeu(p_case uuid)` → integer
- `fn_btyeu_giay_nhap(p_bai_test_cau uuid, p_chon integer)` → jsonb
- `fn_btyeu_giay_nop(p_bai_test uuid)` → jsonb
- `fn_btyeu_het_han_xu_ly()` → jsonb
- `fn_btyeu_hoan_tat(p_buoi uuid, p_nhan_xet text, p_muc_ma text DEFAULT NULL::text, p_khong_test_ly_do text DEFAULT NULL::text, p_dang_day text[] DEFAULT NULL::text[])` → void
- `fn_btyeu_huy_khong_xep(p_case uuid, p_ly_do text)` → jsonb
- `fn_btyeu_in_lay(p_bai_test uuid)` → jsonb
- `fn_btyeu_in_sinh(p_buoi uuid, p_so_cau integer DEFAULT 5)` → jsonb
- `fn_btyeu_in_sinh_hinh(p_buoi uuid, p_so_cau integer DEFAULT 2)` → jsonb
- `fn_btyeu_in_test(p_buoi uuid)` → jsonb
- `fn_btyeu_kiem_ca_hs(p_ngay integer DEFAULT 7)` → jsonb
- `fn_btyeu_kiem_suc_chua(p_hs uuid, p_mon text, p_uu_tien integer)` → text
- `fn_btyeu_lich_su_hs(p_hoc_sinh uuid, p_mon text, p_so_ngay integer DEFAULT 14)` → jsonb
- `fn_btyeu_log_kt_moi_nhat(p_hs uuid[], p_mon text)` → TABLE(hoc_sinh_id uuid, created_at timestamp with time zone, nguon text)
- `fn_btyeu_luyen_sinh(p_buoi uuid, p_ma_dang text, p_ma_cum text DEFAULT NULL::text, p_so_cau integer DEFAULT 3)` → jsonb
- `fn_btyeu_retest_cua_toi()` → jsonb
- `fn_btyeu_retest_doi_ngay(p_bai_test uuid, p_ngay date)` → void
- `fn_btyeu_retest_ghi(p_bai_lam uuid)` → void
- `fn_btyeu_retest_theo_doi(p_mon text DEFAULT NULL::text, p_so_ngay_nop integer DEFAULT 14)` → jsonb
- `fn_btyeu_suc_chua()` → jsonb
- `fn_btyeu_ta_cau_tln(p_buoi uuid)` → jsonb
- `fn_btyeu_ta_sua_ket_qua(p_bai_lam_cau uuid, p_dung boolean, p_ly_do text DEFAULT NULL::text)` → jsonb
- `fn_btyeu_trang_thai_ca(p_so_ngay_ht integer DEFAULT 60)` → jsonb
- `fn_btyeu_viec_cua_toi()` → jsonb
- `fn_bu_btvn_seed(p_bhh uuid)` → integer
- `fn_bu_btvn_viec_cua_toi()` → jsonb
- `fn_bu_ca_bo_tro(p_tab text)` → jsonb
- `fn_bu_ca_bo_tro_ds()` → TABLE(id uuid, ngay date, xong boolean, tra_ve boolean, j jsonb)
- `fn_bu_ca_cua_toi()` → jsonb
- `fn_bu_dem_tab()` → jsonb
- `fn_bu_lan_nghi_can_xep()` → jsonb
- `fn_buoi_game_choi(p_buoi uuid, p_hoc_sinh uuid, p_game text)` → jsonb
- `fn_buoi_game_qua_trao(p_buoi uuid, p_hoc_sinh uuid)` → jsonb
- `fn_buoi_giai_chot(p_buoi uuid, p_nhat uuid, p_nhi uuid[])` → jsonb
- `fn_buoi_giai_mo_lai(p_buoi uuid)` → jsonb
- `fn_buoi_giai_tinh_hinh(p_buoi uuid)` → jsonb
- `fn_buoi_recompute_hoan_tat(p_buoi_id uuid)` → void
- `fn_bxh(p_loai text, p_mon text, p_pham_vi text DEFAULT 'khoi'::text, p_ky text DEFAULT NULL::text)` → jsonb
- `fn_bxh_danh_muc()` → jsonb
- `fn_bxh_diem_ks_khoi(p_mon text, p_khoi text, p_ym text)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, lop_id uuid, ten_lop text, tb numeric, rank_now integer, rank_total integer, tb_that numeric)
- `fn_bxh_diem_mt_khoi(p_mon text, p_khoi text, p_ym text)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, lop_id uuid, ten_lop text, tb numeric, rank_now integer, rank_total integer, tb_that numeric)
- `fn_ca_bo_tro_go(p_bhh uuid, p_ly_do text DEFAULT NULL::text)` → void
- `fn_ca_bo_tro_huy(p_ca uuid, p_ly_do text)` → integer
- `fn_ca_bo_tro_ngay(p_ngay date)` → jsonb
- `fn_ca_bo_tro_sinh_ngay(p_ngay date)` → integer
- `fn_ca_bo_tro_tao(p_ngay date, p_gio_bd time without time zone, p_gio_kt time without time zone, p_mon text, p_khoi text, p_phong text, p_so_ta integer, p_ns uuid, p_ns2 uuid)` → uuid
- `fn_ca_bo_tro_tuan(p_tu date, p_den date)` → jsonb
- `fn_ca_bo_tro_ung_vien(p_ca uuid)` → jsonb
- `fn_ca_bo_tro_xac_nhan(p_bhh uuid)` → jsonb
- `fn_ca_bo_tro_xep(p_ca uuid, p_loai text, p_hoc_sinh uuid, p_ref uuid)` → jsonb
- `fn_ca_cua_gio(p_gio time without time zone)` → text
- `fn_ca_test_anh_da_cham_bo(p_ca_test_id uuid, p_url text)` → text[]
- `fn_ca_test_anh_da_cham_them(p_ca_test_id uuid, p_urls text[])` → text[]
- `fn_ca_test_gan_de(p_ca_test_id uuid, p_tai_lieu_id uuid, p_rows jsonb)` → integer
- `fn_ca_test_huy(p_ca_test_id uuid, p_ly_do text)` → void
- `fn_ca_test_khoi_phuc(p_ca_test_id uuid)` → text
- `fn_ca_test_kq_diem()` → trigger
- `fn_ca_test_phan_cong_lai(p_ung_vien_id uuid, p_khoi text)` → integer
- `fn_ca_test_phan_cong_mac_dinh()` → trigger
- `fn_chap_nhan_dap_an(p_ma_cau text, p_dap_an_raw text)` → jsonb
- `fn_chi_cong_no()` → jsonb
- `fn_chi_cua_toi()` → TABLE(id uuid, ma text, so_tien_bao numeric, muc_dich text, ngay_chi date, danh_muc_de_xuat_id uuid, danh_muc_de_xuat_ten text, anh_paths text[], trang_thai text, tu_choi_ly_do text, xu_ly_at timestamp with time zone, created_at timestamp with time zone, so_tien_duyet numeric, luu_y_duyet text, ghi_so_at timestamp with time zone, danh_muc_duyet_ten text)
- `fn_chi_de_xuat_danh_muc(p_chi_khoan_id uuid)` → uuid
- `fn_chi_huy(p_id uuid)` → void
- `fn_chi_khoan_duyet(p_trang_thai text DEFAULT 'cho_duyet'::text)` → TABLE(id uuid, ma text, nhan_su_id uuid, ma_ns text, ho_ten text, bank_bin text, bank_stk text, bank_chu_tk text, so_tien_bao numeric, muc_dich text, ngay_chi date, danh_muc_de_xuat_id uuid, danh_muc_de_xuat_ten text, anh_paths text[], trang_thai text, tu_choi_ly_do text, xu_ly_boi_ten text, xu_ly_at timestamp with time zone, created_at timestamp with time zone)
- `fn_chi_ky_chi_tiet(p_ky_id uuid)` → jsonb
- `fn_chi_ky_chot(p_ghi_chu text DEFAULT NULL::text)` → uuid
- `fn_chi_ky_list()` → TABLE(id uuid, ma text, tu_at timestamp with time zone, den_at timestamp with time zone, so_khoan integer, tong_tien numeric, ghi_chu text, chot_at timestamp with time zone, chot_boi_ten text)
- `fn_chi_ky_xem_truoc()` → jsonb
- `fn_chi_nhan_su_bank()` → TABLE(id uuid, ma_ns text, ho_ten text, bank_bin text, bank_stk text, bank_chu_tk text, so_khoan_cho integer, so_khoan_tong integer)
- `fn_chi_nhan_tien_list()` → TABLE(id uuid, so_tien numeric, ngay date, ghi_chu text, tao_boi_ten text, created_at timestamp with time zone)
- `fn_chi_nhan_tien_them(p_so_tien numeric, p_ngay date, p_ghi_chu text DEFAULT NULL::text)` → uuid
- `fn_chi_so_list(p_tu date DEFAULT NULL::date, p_den date DEFAULT NULL::date, p_danh_muc_id uuid DEFAULT NULL::uuid, p_nhan_su_id uuid DEFAULT NULL::uuid, p_ky_id uuid DEFAULT NULL::uuid, p_chua_chot boolean DEFAULT false)` → TABLE(id uuid, chi_khoan_id uuid, ma text, ma_ns text, ho_ten text, ngay date, so_tien numeric, so_tien_bao numeric, muc_dich text, danh_muc_id uuid, danh_muc_ten text, luu_y text, ghi_so_at timestamp with time zone, ghi_so_boi_ten text, ky_id uuid, ky_ma text, anh_paths text[])
- `fn_chi_sua(p_id uuid, p_so_tien numeric, p_muc_dich text, p_ngay_chi date, p_danh_muc_id uuid DEFAULT NULL::uuid, p_anh_paths text[] DEFAULT '{}'::text[])` → void
- `fn_chi_tao(p_so_tien numeric, p_muc_dich text, p_ngay_chi date, p_danh_muc_id uuid DEFAULT NULL::uuid, p_anh_paths text[] DEFAULT '{}'::text[])` → uuid
- `fn_chi_thanh_toan_ghi_so(p_id uuid, p_so_tien numeric, p_muc_dich text, p_danh_muc_id uuid, p_ngay date, p_luu_y text DEFAULT NULL::text)` → uuid
- `fn_chi_tong_quan()` → jsonb
- `fn_chi_tu_choi(p_id uuid, p_ly_do text)` → void
- `fn_chu_dap_an_tn(p_dap_an text, p_lua_chon jsonb)` → text
- `fn_chuoi_cua_toi()` → jsonb
- `fn_chuoi_ngay_nghi_ghi(p_tu date, p_den date, p_khoi text[], p_ly_do text)` → uuid
- `fn_chuoi_ngay_nghi_go(p_id uuid)` → void
- `fn_completion_theo_lop(p_mon text, p_phase text, p_ym text)` → TABLE(lop_id uuid, buoi_count bigint, expected bigint, done bigint)
- `fn_dai_chuyen_chuyen_de(p_ma_chuyen_de text, p_ma_chu_de_moi text)` → text
- `fn_dai_chuyen_dang(p_ma_dang text, p_ma_chuyen_de_moi text)` → text
- `fn_dai_chuyen_dang_ma_moi(p_ma_dang text, p_ma_chuyen_de_moi text)` → text
- `fn_dai_de_xuat_ds(p_khoi text, p_chi_cho boolean DEFAULT true)` → TABLE(id uuid, loai text, khoi text, ma_chuyen_de text, ten_chuyen_de text, ma_dang text, ten_dang text, ten text, mo_ta_ngan text, dang_gan_nhat text, ten_dang_gan_nhat text, ly_do text, lo text, nguon text, created_at timestamp with time zone, cau jsonb, quyet_dinh jsonb)
- `fn_dai_de_xuat_quyet(p_id uuid, p_hanh_dong text, p_ten text DEFAULT NULL::text, p_mo_ta_ngan text DEFAULT NULL::text, p_ma_dang_dich text DEFAULT NULL::text, p_tra_loi text DEFAULT NULL::text)` → jsonb
- `fn_dai_de_xuat_tao(p_loai text, p_khoi text, p_ma_chuyen_de text, p_ly_do text, p_ma_cau text[], p_lo text, p_ten text DEFAULT NULL::text, p_mo_ta_ngan text DEFAULT NULL::text, p_ma_dang text DEFAULT NULL::text, p_dang_gan_nhat text DEFAULT NULL::text)` → uuid
- `fn_dai_de_xuat_tk(p_khoi text)` → TABLE(lo text, loai text, tong integer, cho integer, nhan integer, nhan_co_sua integer, gop integer, bac integer, tra_loi integer)
- `fn_dai_gan_mau_ds(p_ma_chuyen_de text, p_so integer DEFAULT 60)` → TABLE(thu_tu integer, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text, dang_chinh text, ten_dang text, da_duyet boolean, ten_de_goc text, de_xuat_cho jsonb)
- `fn_dai_gan_mau_gan(p_ma_cau text, p_ma_dang text)` → jsonb
- `fn_dai_gop_cau_dang(p_ma_dang_nguon text, p_ma_dang_dich text)` → jsonb
- `fn_dai_kiem_ma()` → TABLE(loai text, ma_dang text, ma_chuyen_de text, ma_chu_de text, khoi text, ly_do text)
- `fn_dai_lop_chep_tu_kho(p_dang_bai text, p_vai text, p_ma_caus text[])` → SETOF dai_cau_lop
- `fn_dai_lop_cua_dang(p_dang_bai text)` → SETOF dai_cau_lop
- `fn_dai_lop_cua_nhom(p_nhom text)` → jsonb
- `fn_dai_lop_dem(p_khoi text)` → TABLE(dang_bai_id text, so_giang integer, so_luyen integer)
- `fn_dai_lop_them(p_dang_bai text, p_vai text, p_cau jsonb)` → dai_cau_lop
- `fn_dai_lop_xep(p_dang_bai text, p_vai text, p_ma_caus text[])` → void
- `fn_dai_ma_hop_le(p_ma text, p_tang text)` → boolean
- `fn_dai_ma_kho_cha(p_ma text, p_tang text)` → text
- `fn_dai_sinh_ma_chuyen_de(p_ma_chu_de text, p_stt smallint DEFAULT NULL::smallint)` → text
- `fn_dai_sinh_ma_dang(p_ma_chuyen_de text, p_stt smallint DEFAULT NULL::smallint)` → text
- `fn_dbht_bang(p_mon text, p_khoi text, p_so_tuan integer DEFAULT 4, p_cap text DEFAULT 'chuyen_de'::text)` → jsonb
- `fn_dbht_o()` → TABLE(mon text, khoi text, so_lop integer)
- `fn_dbht_o_lich_su(p_hs uuid, p_mon text, p_cap text, p_ma text, p_so_ngay integer DEFAULT 30)` → jsonb
- `fn_de_test_dat_dang_dung(p_tai_lieu_id uuid)` → void
- `fn_de_test_xoa(p_tai_lieu_id uuid)` → void
- `fn_de_thi_cau(p_de uuid)` → TABLE(stt integer, phan_id uuid, phan_thu_tu integer, phan_tieu_de text, ma_cau text, kho text, loai_cau text, dang_chinh text, dap_an text, lua_chon jsonb, menh_de jsonb, da_duyet boolean, xoa boolean, co_form boolean, form_duyet boolean, diem numeric)
- `fn_de_thi_cau_chuyen_kho(p_de uuid, p_ma_cau text, p_kho_dich text)` → jsonb
- `fn_de_thi_da_gan(p_de uuid)` → TABLE(tai_lieu_id uuid, loai text, ten text, lop_id uuid, lop_ten text, ngay date, created_at timestamp with time zone, bai_test_id uuid, so_da_lam integer)
- `fn_de_thi_dang_moi(p_de uuid)` → TABLE(ma_cau text, kho text, he text, loai text, id text, ten text, chu_de_id text, chu_de text)
- `fn_de_thi_dem(p_mon text, p_khoi text DEFAULT NULL::text, p_ky text DEFAULT NULL::text, p_nam_hoc text DEFAULT NULL::text, p_standard boolean DEFAULT false)` → jsonb
- `fn_de_thi_dich_moi(p_khoi text, p_kho text)` → jsonb
- `fn_de_thi_diem_cua_toi(p_bai_test uuid)` → jsonb
- `fn_de_thi_ds(p_mon text, p_khoi text DEFAULT NULL::text, p_tab text DEFAULT 'cho_duyet'::text, p_tim text DEFAULT NULL::text, p_gioi_han integer DEFAULT 25, p_truoc timestamp with time zone DEFAULT NULL::timestamp with time zone, p_ky text DEFAULT NULL::text, p_nam_hoc text DEFAULT NULL::text, p_standard boolean DEFAULT false)` → TABLE(id uuid, ten text, khoi text, mon text, created_at timestamp with time zone, updated_at timestamp with time zone, duyet_at timestamp with time zone, nguon text, nam integer, co_de_goc boolean, so_cau integer, so_chan integer, so_chua_dang integer, so_canh_bao_nhap integer, so_luot integer, luot_gan_nhat date, ky text, nam_hoc integer, sao boolean, ghim boolean, so_cho_de_xuat integer)
- `fn_de_thi_duyet(p_de uuid)` → jsonb
- `fn_de_thi_duyet_hinh(p_de uuid, p_ma_cau text DEFAULT NULL::text)` → TABLE(ma_cau text, loai_cau text, bai_hoc text, bai_hoc_ten text, bai_cho boolean, de_xuat jsonb, hoc_kho text, lop_ma text[], duyet_nguon text, duyet_at timestamp with time zone, duyet_boi_ten text, luyen jsonb, duoc_duyet boolean, de_xuat_mh jsonb)
- `fn_de_thi_duyet_hinh_vao_kho(p_de uuid, p_ma_cau text, p_loai text, p_dich_id text, p_dich text, p_vai text DEFAULT NULL::text)` → jsonb
- `fn_de_thi_duyet_kho(p_de uuid, p_ma_cau text DEFAULT NULL::text)` → TABLE(ma_cau text, kho text, he text, loai text, id text, ten text, chu_de_id text, chu_de text, co_gan boolean, dang_nguon text, de_xuat jsonb, o_kho text, lop_ma text[], duyet_nguon text, duyet_at timestamp with time zone, duyet_boi_ten text, duoc_duyet boolean, trung jsonb)
- `fn_de_thi_duyet_vao_kho(p_de uuid, p_ma_cau text, p_dang text, p_dich text, p_vai text DEFAULT NULL::text)` → jsonb
- `fn_de_thi_gan(p_de uuid, p_lop uuid, p_ngay date, p_loai text)` → uuid
- `fn_de_thi_gan_dang_moi(p_de uuid, p_ma_cau text, p_id text)` → jsonb
- `fn_de_thi_go_khoi_kho(p_de uuid, p_ma_cau text)` → jsonb
- `fn_de_thi_hoan_thien_bai_test(p_bt uuid)` → jsonb
- `fn_de_thi_ket_qua(p_bai_test uuid)` → jsonb
- `fn_de_thi_kho_dich(p_de uuid)` → TABLE(kho text, co_kho boolean, chu_de text[])
- `fn_de_thi_mo(p_de uuid, p_lop uuid, p_ngay date, p_thoi_gian_phut integer, p_khoa_dap_an boolean DEFAULT true)` → uuid
- `fn_de_thi_mo_hs(p_de uuid)` → jsonb
- `fn_de_thi_mo_hs_dat(p_de uuid, p_mo boolean)` → jsonb
- `fn_de_thi_nam_hoc(p_mon text)` → jsonb
- `fn_de_thi_thieu(p_de uuid)` → jsonb
- `fn_de_thi_thu_bai(p_bai_test uuid)` → integer
- `fn_de_thi_xoa_cau_vao_rac(p_de uuid, p_ma_cau text, p_ly_do text)` → jsonb
- `fn_dgcc_hs(p_hs uuid[], p_mon text DEFAULT NULL::text)` → TABLE(hoc_sinh_id uuid, tang text, nut text, cha text, ten text, thu_tu integer, so_lan integer, cua_so_ngan integer, cua_so_dai integer, tb_ngan numeric, tb_dai numeric, chenh numeric, xu_huong text, lan_cuoi date)
- `fn_dgcc_lan_nut(p_hs uuid, p_tang text, p_nut text, p_cha text DEFAULT NULL::text, p_mon text DEFAULT NULL::text)` → TABLE(stt integer, ngay date, kenh text, so_cau integer, diem numeric, ti_le numeric, trong_ngan boolean, trong_dai boolean)
- `fn_dgcc_lich_su_nut(p_hs uuid, p_tang text, p_nut text, p_cha text DEFAULT NULL::text, p_mon text DEFAULT NULL::text)` → TABLE(stt integer, ngay date, kenh text, so_cau integer, diem numeric, ti_le numeric, hien_tai numeric, tang_giam numeric, tb_ngan numeric, chenh numeric, trong_ngan boolean, trong_dai boolean)
- `fn_dgcc_lop(p_lop uuid, p_tang text DEFAULT 'chu_de'::text)` → TABLE(hoc_sinh_id uuid, ho_ten text, tang text, nut text, cha text, ten text, thu_tu integer, so_lan integer, cua_so_ngan integer, cua_so_dai integer, tb_ngan numeric, tb_dai numeric, chenh numeric, xu_huong text, lan_cuoi date)
- `fn_dht_cua_toi()` → jsonb
- `fn_dht_tieu(p_so integer, p_nguon text, p_tham_chieu text DEFAULT NULL::text)` → jsonb
- `fn_diem_thi_tinh()` → trigger
- `fn_dien_cau_hinh()` → jsonb
- `fn_dien_cham(p_key jsonb, p_hs jsonb)` → TABLE(verdict text, ti_le numeric)
- `fn_dien_form_cho_duyet(p_khoi text DEFAULT NULL::text, p_da_duyet boolean DEFAULT false)` → TABLE(id uuid, loai text, ref_id uuid, ma text, khoi text, de text, gia_thiet text, anh text, buoc jsonb, o jsonb, sinh_at timestamp with time zone, da_duyet boolean, sua_truoc_duyet boolean, ai_model text)
- `fn_dien_form_duyet(p_id uuid, p_nguoi uuid, p_o jsonb DEFAULT NULL::jsonb)` → void
- `fn_dien_form_tu_choi(p_id uuid, p_nguoi uuid, p_ly_do text)` → void
- `fn_do_truy_van_cham(p_toi_thieu_ms numeric DEFAULT 2000, p_gioi_han integer DEFAULT 200)` → TABLE(vai text, so_lan bigint, tb_ms numeric, max_ms numeric, tong_giay numeric, truy_van text)
- `fn_dong_btvn(p_buoi_id uuid)` → jsonb
- `fn_dong_phase(p_buoi_id uuid, p_phase text)` → jsonb
- `fn_dtv_bxh(p_tieu_chi text, p_uid text DEFAULT NULL::text)` → jsonb
- `fn_dtv_cham(p_uid text, p_de_id uuid, p_thu_tu integer, p_chon integer, p_ms integer DEFAULT 0)` → jsonb
- `fn_dtv_cham_tran(p_uid text, p_de_id uuid, p_thu_tu integer, p_chon integer, p_ms integer DEFAULT 0)` → jsonb
- `fn_dtv_de_bat_dau(p_uid text, p_de_id uuid)` → void
- `fn_dtv_de_lay(p_uid text, p_de_id uuid, p_tu integer, p_so integer)` → jsonb
- `fn_dtv_de_moi(p_uid text, p_mon text, p_che_do text, p_khoi text, p_chu_de text DEFAULT NULL::text)` → jsonb
- `fn_dtv_de_tran_moi(p_uid text, p_mon text, p_khoi text, p_chu_de text DEFAULT NULL::text, p_so integer DEFAULT 15)` → jsonb
- `fn_dtv_ghi_cau(p_uid text, p_mon text, p_che_do text, p_chu_de text, p_tran_id uuid, p_luot_id uuid, p_cau jsonb)` → integer
- `fn_dtv_ghi_tran(p_uid text, p_che_do text, p_chu_de text, p_ket_qua text, p_so_dung integer, p_so_cau integer, p_diem integer, p_doi_thu text)` → jsonb
- `fn_dtv_ghi_tran_mon(p_uid text, p_mon text, p_che_do text, p_chu_de text, p_ket_qua text, p_so_dung integer, p_so_cau integer, p_diem integer, p_doi_thu text)` → jsonb
- `fn_dtv_gop_tu(p_uid text, p_en text, p_vi text, p_loai text, p_vd text, p_vdvi text)` → jsonb
- `fn_dtv_gop_tu_cua_toi(p_uid text)` → jsonb
- `fn_dtv_gop_y(p_uid text, p_noi_dung text)` → void
- `fn_dtv_ho_so(p_uid text)` → jsonb
- `fn_dtv_ho_so_hs(p_nv text DEFAULT NULL::text)` → jsonb
- `fn_dtv_ho_so_luu(p_uid text, p_ten text, p_nv text)` → jsonb
- `fn_dtv_kho_bo_cau(p_mon text, p_khoi text, p_chu_de text, p_so integer, p_seed text, p_tang_dan boolean DEFAULT false)` → jsonb
- `fn_dtv_kho_chu_de(p_mon text, p_khoi text)` → jsonb
- `fn_dtv_kho_khoi(p_mon text)` → jsonb
- `fn_dtv_so_nho_luu(p_uid text, p_nho jsonb)` → void
- `fn_dtv_thap_bxh(p_che_do text, p_hom_nay boolean, p_uid text DEFAULT NULL::text)` → jsonb
- `fn_dtv_thap_bxh_mon(p_che_do text, p_mon text, p_nhom text, p_hom_nay boolean, p_uid text DEFAULT NULL::text)` → jsonb
- `fn_dtv_thap_ghi(p_uid text, p_che_do text, p_tang integer, p_sai integer, p_ms integer)` → jsonb
- `fn_dtv_thap_ghi_mon(p_uid text, p_che_do text, p_mon text, p_nhom text, p_tang integer, p_sai integer, p_ms integer)` → jsonb
- `fn_dtv_thap_ket(p_uid text, p_de_id uuid)` → jsonb
- `fn_dtv_tran_ket(p_uid text, p_de_id uuid, p_ket_qua text, p_diem integer DEFAULT 0, p_doi_thu text DEFAULT ''::text)` → jsonb
- `fn_duoi_buoi_tinh_trang(p_buoi uuid)` → jsonb
- `fn_duoi_ca_cua_toi()` → jsonb
- `fn_duoi_dang_chon(p_mon text, p_khoi text)` → jsonb
- `fn_duoi_dang_trang_thai(p_buoi uuid)` → jsonb
- `fn_duoi_giay_sinh(p_buoi uuid, p_hoc_sinh uuid, p_mon text, p_ma_dang text, p_loai text, p_so_cau integer DEFAULT 5)` → jsonb
- `fn_duoi_mo_dang(p_hoc_sinh uuid, p_mon text, p_ma_dang text)` → jsonb
- `fn_duoi_so_cau_giay(p_mon text, p_khoi text, p_nhanh text[])` → jsonb
- `fn_duoi_tien_trinh(p_hoc_sinh uuid DEFAULT NULL::uuid)` → jsonb
- `fn_et_ds_hs_cua_buoi(p_lop uuid, p_ngay date)` → TABLE(id uuid, ho_ten text, ma_hs text, diem_danh text)
- `fn_et_online_dong_bo(p_buoi uuid)` → jsonb
- `fn_exp_app_thang(p_ym text, p_hs uuid DEFAULT NULL::uuid, p_mon text DEFAULT NULL::text)` → TABLE(hoc_sinh_id uuid, mon text, exp_nhiem_vu integer, exp_may_man integer, exp_app integer, exp_thanh_tuu integer)
- `fn_exp_btvn_bai(p_trang_thai text, p_thai_do text)` → numeric
- `fn_exp_et_rank(p_rank integer, p_n integer)` → numeric
- `fn_exp_for_rank(p_rank integer, p_n integer, p_bands numeric[])` → numeric
- `fn_game_bxh(p_game text, p_loai text, p_bo text, p_ma text, p_ten text, p_top integer DEFAULT 10)` → jsonb
- `fn_game_bxh_da_choi(p_game text, p_bo text, p_muc text, p_ten text, p_caus text[])` → jsonb
- `fn_game_bxh_ghi(p_game text, p_bo text, p_muc text, p_cau text, p_ten text, p_luot uuid, p_diem integer, p_ms integer, p_dung boolean, p_man_diem integer, p_man_ms integer, p_man_giai integer, p_man_xong integer)` → jsonb
- `fn_game_bxh_sanh(p_game text, p_bo text)` → jsonb
- `fn_gami_exp_chi_tiet_thang(p_hoc_sinh_id uuid, p_ym text)` → TABLE(source text, mon text, amount integer, created_at timestamp with time zone, ngay date, lop text)
- `fn_gami_exp_xu_thang(p_ym text, p_hoc_sinh_id uuid DEFAULT NULL::uuid, p_mon text DEFAULT NULL::text)` → TABLE(hoc_sinh_id uuid, mon text, exp integer, xu integer, moc_ke integer, xu_moc_ke integer)
- `fn_gay_bang(p_ky date)` → TABLE(nhan_su_id uuid, ns_ten text, so_gay_danh bigint, so_gay_go bigint, con_lai bigint, don_gia numeric, tien_phat numeric)
- `fn_gay_bang_khoang(p_tu date, p_den date)` → TABLE(nhan_su_id uuid, ns_ten text, so_gay_danh bigint, so_gay_go bigint, con_lai bigint, so_task_khong_dat bigint, don_gia numeric, tien_phat numeric)
- `fn_gay_chot_thang(p_ky date)` → integer
- `fn_gay_dang_hieu_luc(p_ref_key text)` → boolean
- `fn_gay_de_xuat_lop(p_ids uuid[])` → TABLE(id uuid, khoi text, mon text, ten_lop text)
- `fn_gay_de_xuat_tinh_lai()` → jsonb
- `fn_gay_duoc_doi_mien()` → boolean
- `fn_gay_lich_su(p_ref_key text)` → jsonb
- `fn_gay_pham_vi_khoi()` → jsonb
- `fn_gay_theo_task(p_nhan_su_id uuid DEFAULT NULL::uuid)` → TABLE(nhan_su_id uuid, ref_loai text, ref_id text, so_gay bigint, lan_cuoi timestamp with time zone)
- `fn_gay_ung_vien_vh(p_tu date)` → TABLE(nhan_su_id uuid, buoi_id uuid, lop_id uuid, ten_lop text, ngay date, tab text, han timestamp with time zone, et_online boolean, ref_key text)
- `fn_giaibai_bao_cao_chi_tiet(p_tu date, p_den date)` → SETOF v_giaibai_nhan
- `fn_giaibai_bao_cao_tong(p_tu date, p_den date)` → TABLE(nguoi_giai uuid, ho_ten text, so_bai bigint, md1 bigint, md2 bigint, md3 bigint, md4 bigint, md5 bigint, md_khac bigint, tong_ky_tu bigint, tong_cong_thuc bigint, tb_giay_giai integer)
- `fn_giaibai_cho_duyet(p_nhanh text[])` → SETOF v_giaibai_nhan
- `fn_giaibai_chuoi(p_nhanh text, p_keys text[])` → TABLE(key text, chuoi jsonb)
- `fn_giaibai_cua_toi(p_me uuid)` → SETOF v_giaibai_nhan
- `fn_giaibai_dang_giu(p_trang_thai text, p_han_at timestamp with time zone, p_xu_ly_at timestamp with time zone)` → boolean
- `fn_giaibai_dashboard(p_nhanh text[], p_me uuid)` → TABLE(nhan_su_id uuid, ho_ten text, dang_giu bigint, qua_han bigint, cho_duyet bigint, da_duyet bigint, tu_choi_3 bigint, da_tra bigint)
- `fn_giaibai_dem_cho_ai(p_nhanh text[])` → TABLE(nhanh text, so_cau bigint)
- `fn_giaibai_dem_pool(p_nhanh text[], p_che_do text DEFAULT 'giai'::text)` → TABLE(khoi text, so_bai bigint)
- `fn_giaibai_dong_qua_han(p_nhanh text, p_key text)` → void
- `fn_giaibai_duyet(p_nhanh text, p_id uuid, p_me uuid)` → void
- `fn_giaibai_la_nguoi_duyet(p_me uuid, p_nhanh text)` → boolean
- `fn_giaibai_luu_nhap(p_nhanh text, p_id uuid, p_me uuid, p_loi_giai text, p_anh text, p_dap_an text, p_y_nhap jsonb DEFAULT NULL::jsonb)` → void
- `fn_giaibai_mon(p_nhanh text)` → text
- `fn_giaibai_nhan(p_nhanh text, p_key text, p_me uuid)` → uuid
- `fn_giaibai_nop(p_nhanh text, p_id uuid, p_me uuid, p_loi_giai text, p_anh text, p_dap_an text, p_y_nhap jsonb DEFAULT NULL::jsonb)` → void
- `fn_giaibai_pool(p_nhanh text[], p_khoi text, p_limit integer DEFAULT 500, p_che_do text DEFAULT 'giai'::text, p_bo_khoi text[] DEFAULT NULL::text[], p_bo_claude_da_bo boolean DEFAULT false)` → SETOF v_giaibai_bai
- `fn_giaibai_src(p_nhanh text, OUT src text, OUT src_key text)` → record
- `fn_giaibai_tbl(p_nhanh text, OUT yc text, OUT key_col text, OUT key_cast text)` → record
- `fn_giaibai_tg_claude_dong()` → trigger
- `fn_giaibai_tra(p_nhanh text, p_id uuid, p_me uuid)` → void
- `fn_giaibai_tu_choi(p_nhanh text, p_id uuid, p_me uuid, p_ly_do text)` → void
- `fn_gtt_chon_buoi(p_lop uuid, p_ngay date, p_buoi uuid)` → jsonb
- `fn_gtt_chuyen(p_mon text, p_khoi text, p_tuan date, p_hanh_dong text, p_ghi_chu text DEFAULT NULL::text)` → jsonb
- `fn_gtt_dat_khung(p_lop uuid, p_ngay date, p_chon jsonb, p_tai_lieu uuid DEFAULT NULL::uuid)` → jsonb
- `fn_gtt_dat_mt(p_lop uuid, p_ngay date, p_bat boolean)` → jsonb
- `fn_gtt_man_tuan(p_mon text, p_khoi text, p_tuan date)` → jsonb
- `fn_gtt_ngay_buoi(p_tai_lieu uuid)` → TABLE(buoi_id uuid, lop_id uuid, ngay date)
- `fn_gv_dashboard(p_ym text)` → jsonb
- `fn_gv_phan_tram(p_tien_do numeric, p_chat_luong numeric)` → numeric
- `fn_gv_tien_do(p_deadline date, p_ngay_nop date)` → numeric
- `fn_gv_tran_chat_luong(p_so_lan_tra_lai integer)` → numeric
- `fn_gv_viec_thang(p_tu date, p_den date)` → TABLE(nhan_su_id uuid, ho_ten text, an_xep_hang boolean, ten_lop text, ngay date, tab text, kq text, ly_do text)
- `fn_han_viec(p_lop uuid, p_ngay date, p_gio_bat_dau time without time zone, p_tab text)` → timestamp with time zone
- `fn_hau_kiem_gay(p_so_ngay integer DEFAULT 7)` → jsonb
- `fn_hau_kiem_ghi(p_loai text, p_ref uuid, p_ket_qua text, p_ghi_chu text)` → void
- `fn_hau_kiem_khac(p_so_ngay integer DEFAULT 7)` → jsonb
- `fn_hau_kiem_mo_lai_de_xuat(p_de_xuat uuid, p_ghi_chu text)` → void
- `fn_hau_kiem_sua_vvh(p_id uuid, p_chat_luong numeric, p_tien_do numeric, p_ghi_chu text)` → void
- `fn_he_thong_cong_tac_dat(p_ma text, p_bat boolean)` → boolean
- `fn_hh_bai_y_chuyen_dang(p_bai_y text, p_ma_bai text)` → jsonb
- `fn_hh_bai_y_doi_thu_tu(p_bai_y text, p_ds text[])` → void
- `fn_hh_bai_y_them_y(p_bai_y text, p_cau_hoi_y text, p_da_biet text DEFAULT NULL::text, p_sau text DEFAULT NULL::text)` → text
- `fn_hh_cau_chuyen_dang(p_ma_cau text, p_ma_bai text, p_ca_ban_sao boolean DEFAULT true)` → jsonb
- `fn_hh_cau_xoa(p_ma_cau text, p_ca_ban_sao boolean DEFAULT false)` → integer
- `fn_hh_kho_cau(p_loai text, p_id text, p_loc text DEFAULT 'tat_ca'::text, p_limit integer DEFAULT 40, p_offset integer DEFAULT 0, p_nhan uuid[] DEFAULT NULL::uuid[])` → TABLE(tong bigint, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text, anh_dap_an text, da_duyet boolean, kho_chuan boolean, kiem_may text, nguon text, la_goc boolean, nguon_gan text, dang_bai_id text, dang_bai text, ly_do text, bai_y text, nhan_y text, cau_hoi_y text, da_biet text, loi_dan text, ma_nhan text, nhan_loc uuid[])
- `fn_hh_kho_cau_tag(p_loai text, p_id text, p_loc text, p_tag text, p_limit integer DEFAULT 40, p_offset integer DEFAULT 0, p_nhan uuid[] DEFAULT NULL::uuid[])` → TABLE(tong bigint, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text, anh_dap_an text, da_duyet boolean, kho_chuan boolean, kiem_may text, nguon text, la_goc boolean, nguon_gan text, dang_bai_id text, dang_bai text, ly_do text, bai_y text, nhan_y text, cau_hoi_y text, da_biet text, loi_dan text, ma_nhan text, nhan_loc uuid[])
- `fn_hh_lop_chep_tu_kho(p_dang_bai text, p_vai text, p_ma_caus text[])` → SETOF hinh_hoc_cau_lop
- `fn_hh_lop_cua_bai(p_ma_bai text)` → jsonb
- `fn_hh_lop_cua_dang(p_dang_bai text)` → SETOF hinh_hoc_cau_lop
- `fn_hh_lop_dem(p_khoi text)` → TABLE(dang_bai_id text, so_giang integer, so_luyen integer)
- `fn_hh_lop_them(p_dang_bai text, p_vai text, p_cau jsonb)` → hinh_hoc_cau_lop
- `fn_hh_lop_xep(p_dang_bai text, p_vai text, p_ma_caus text[])` → void
- `fn_hinh_cau_chua_giai(p_khoi text, p_limit integer DEFAULT 500)` → SETOF v_hinh_chua_giai
- `fn_hinh_chuoi_json(p_loai text, p_id uuid)` → jsonb
- `fn_hinh_co_phu_thuoc_cho(p_id uuid)` → boolean
- `fn_hinh_dat_giai(p_loai text, p_ids uuid[], p_ghi_chu text, p_nguoi uuid)` → integer
- `fn_hinh_ghi_loi_giai(p_loai text, p_id uuid, p_loi_giai text, p_anh text, p_nguon text)` → void
- `fn_hinh_luu_loi_giai_nguoi(p_loai text, p_id uuid, p_loi_giai text, p_anh text)` → void
- `fn_hinh_tt_bien_the(p_id uuid)` → text
- `fn_hinh_tt_node(p_id uuid)` → TABLE(trang_thai text, loi_giai text, anh_loi_giai text, cach_id uuid)
- `fn_hinh_yeu_cau_giai_cho()` → TABLE(yeu_cau_id uuid, yeu_cau_at timestamp with time zone, ghi_chu text, loai text, id uuid, ma text, khoi text, mo_hinh_ma text, mo_hinh_ten text, gia_thiet text, de_bai text, anh text, kieu text, da_co_loi_giai boolean, mau_loi_giai text, mau_anh text, chuoi jsonb)
- `fn_hinh_yeu_danh_dau_day(p_hoc_sinh uuid, p_baitoan uuid, p_da_day boolean DEFAULT true)` → jsonb
- `fn_hinh_yeu_dua_vao_case(p_hoc_sinh uuid, p_baitoan uuid)` → jsonb
- `fn_hinh_yeu_theo_mo_hinh(p_chi_cua_toi boolean DEFAULT false)` → jsonb
- `fn_hl_bai_do_kho_dat(p_bai uuid, p_do_kho smallint)` → void
- `fn_hl_bai_full(p_bai uuid)` → jsonb
- `fn_hl_bai_mo_hinh_luyen(p_khoi text)` → TABLE(baitoan_id uuid, ma text, so text, phat_bieu text, goc_id uuid, goc_ma text, goc_ten text, nhanh_id uuid, nhanh_ten text)
- `fn_hl_bai_nhan_cay(p_goc uuid)` → TABLE(baitoan_id uuid, loai text, nhan_id uuid, gia_tri smallint, nguon text)
- `fn_hl_bai_nhan_dat(p_bai uuid, p_loai text, p_nhan uuid, p_bat boolean)` → void
- `fn_hl_bai_theo_ma(p_ma text[])` → jsonb
- `fn_hl_bo_qua_bai(p_bai uuid, p_ly_do text)` → void
- `fn_hl_chon_y(p_bai uuid, p_y uuid[])` → jsonb
- `fn_hl_chuyen_bai(p_bai uuid, p_nhanh uuid)` → jsonb
- `fn_hl_dat_phan(p_id uuid, p_phan text)` → void
- `fn_hl_dem_chua_phan()` → TABLE(khoi text, so_bai bigint, so_y bigint)
- `fn_hl_dem_hang_phu(p_khoi text)` → TABLE(bo_qua bigint, khac bigint)
- `fn_hl_dem_kho_mo_hinh(p_khoi text)` → TABLE(mo_hinh_id uuid, so_chuoi bigint, so_y bigint, so_y_da_gan bigint)
- `fn_hl_doi_cha_gia_thiet(p_nhanh uuid, p_cha uuid, p_chinh boolean)` → jsonb
- `fn_hl_doi_loai_bai(p_bai uuid, p_loai text)` → void
- `fn_hl_doi_neo(p_nhanh uuid, p_bai_moi uuid)` → jsonb
- `fn_hl_doi_thu_tu(p_bai uuid, p_vi_tri integer)` → jsonb
- `fn_hl_don_mo_hinh(p_khoi text)` → TABLE(id uuid, ma text, ten text, khoi text, phan text, la_goc_ho boolean, gia_thiet text, so_bai_mo_hinh bigint, so_cau_hoc bigint, so_bai_kho bigint, so_con bigint, so_luot_hs bigint)
- `fn_hl_duyet_bai(p_bai uuid, p_duyet boolean DEFAULT true)` → void
- `fn_hl_gan_bai_mo_hinh(p_bai uuid, p_mo_hinh uuid)` → void
- `fn_hl_gan_y(p_y uuid, p_baitoan uuid)` → void
- `fn_hl_ghep_y(p_ids uuid[])` → jsonb
- `fn_hl_gia_thiet_hieu_luc(p_baitoan uuid)` → text
- `fn_hl_gia_thiet_phan(p_baitoan uuid)` → text[]
- `fn_hl_gia_thiet_phan_nhieu(p_ids uuid[])` → TABLE(baitoan_id uuid, phan text[])
- `fn_hl_goc_mo_hinh(p_mh uuid)` → uuid
- `fn_hl_kho_chua_phan(p_khoi text, p_gioi_han integer DEFAULT 30, p_bo_qua integer DEFAULT 0, p_che_do text DEFAULT 'cho'::text)` → jsonb
- `fn_hl_kho_cua_mo_hinh(p_mo_hinh uuid, p_gioi_han integer DEFAULT 200)` → jsonb
- `fn_hl_khoi_phuc_bai(p_bai uuid)` → void
- `fn_hl_mo_hinh_luyen(p_khoi text)` → TABLE(id uuid, ma text, ten text, chu_de_id text, so_bai bigint)
- `fn_hl_mo_hinh_se_mat(p_id uuid)` → jsonb
- `fn_hl_nhom_bai_bat(p_nut uuid, p_su_kien text[])` → jsonb
- `fn_hl_nhom_bai_cua_cay(p_goc uuid)` → jsonb
- `fn_hl_nhom_mh_sap(p_ids text[])` → void
- `fn_hl_nhom_mh_xoa(p_id text)` → void
- `fn_hl_re_nhanh(p_bai_ids uuid[], p_ten text DEFAULT NULL::text, p_gia_thiet_them text DEFAULT NULL::text)` → jsonb
- `fn_hl_re_nhanh_tu_bai(p_bai_me uuid, p_ten text, p_gia_thiet_them text, p_phat_bieu text, p_gia_thiet_rieng text DEFAULT NULL::text, p_loi_giai text DEFAULT NULL::text, p_anh text DEFAULT NULL::text, p_tien_de uuid[] DEFAULT '{}'::uuid[])` → jsonb
- `fn_hl_sai_nhanh(p_goc uuid)` → TABLE(baitoan_id uuid, ma text, tien_de_id uuid, ma_tien_de text)
- `fn_hl_so_hien_thi(p_goc uuid)` → TABLE(baitoan_id uuid, mo_hinh_id uuid, so text, ma text)
- `fn_hl_su_kien_sua(p_su_kien uuid, p_noi_dung text)` → jsonb
- `fn_hl_su_kien_them(p_nhom uuid, p_noi_dung text)` → jsonb
- `fn_hl_sua_bai(p_bai uuid, p_phat_bieu text, p_gia_thiet_rieng text DEFAULT NULL::text, p_loi_giai text DEFAULT NULL::text, p_anh text DEFAULT NULL::text, p_tien_de uuid[] DEFAULT '{}'::uuid[])` → jsonb
- `fn_hl_tao_mo_hinh(p_khoi text, p_ten text, p_gia_thiet text, p_anh text DEFAULT NULL::text)` → uuid
- `fn_hl_tao_mo_hinh_trong_nhom(p_nhom text, p_ten text, p_gia_thiet text, p_anh text)` → text
- `fn_hl_thanh_vien_cho_hoi(p_tv uuid, p_cho uuid[], p_hoi uuid[])` → jsonb
- `fn_hl_thanh_vien_chuyen(p_nut uuid, p_gia_thiet text, p_cho uuid[], p_hoi uuid[])` → jsonb
- `fn_hl_thanh_vien_them(p_nhom uuid, p_ten text, p_gia_thiet text, p_cho uuid[], p_hoi uuid[])` → jsonb
- `fn_hl_them_bai(p_nhanh uuid, p_phat_bieu text, p_gia_thiet_rieng text DEFAULT NULL::text, p_loi_giai text DEFAULT NULL::text, p_anh text DEFAULT NULL::text, p_tien_de uuid[] DEFAULT '{}'::uuid[])` → jsonb
- `fn_hl_them_bai_sau(p_bai_truoc uuid, p_phat_bieu text, p_gia_thiet_rieng text DEFAULT NULL::text, p_loi_giai text DEFAULT NULL::text, p_anh text DEFAULT NULL::text, p_tien_de uuid[] DEFAULT '{}'::uuid[])` → jsonb
- `fn_hl_them_gia_thiet(p_cha uuid, p_ten text, p_gia_thiet_them text, p_chinh boolean DEFAULT false)` → jsonb
- `fn_hl_tien_do(p_khoi text)` → TABLE(mo_hinh_id uuid, ma text, ten text, phan text, so_bai_kho bigint, so_bai_chua_hinh bigint, so_y bigint, so_y_chua_duyet bigint, so_y_chua_gan bigint, so_bai_mo_hinh bigint)
- `fn_hl_trong_diem_dat(p_baitoan uuid, p_bat boolean)` → jsonb
- `fn_hl_xoa_mo_hinh(p_id uuid)` → jsonb
- `fn_hl_y_nhan_dat(p_y uuid, p_loai text, p_nhan uuid, p_bat boolean)` → void
- `fn_hl_y_nhan_hieu_luc(p_y uuid[])` → TABLE(y_id uuid, loai text, nhan_id uuid, gia_tri smallint, nguon text, tu_bai uuid)
- `fn_hl_y_nhan_quyet(p_de_xuat bigint, p_nhan boolean, p_ly_do text DEFAULT ''::text)` → void
- `fn_ho_so_da_xem(p_hs uuid, p_mon text)` → jsonb
- `fn_ho_so_ghi_chu_them(p_hs uuid, p_mon text, p_nguon text, p_noi_dung text)` → jsonb
- `fn_ho_so_hoc_tap(p_hs uuid, p_mon text, p_so_tuan integer)` → jsonb
- `fn_hoa_don_cap_nhat_trang_thai()` → trigger
- `fn_hoahoc_bdm_cau_chua_gan(p_nhom text, p_chu_de text, p_chuyen_de text, p_limit integer DEFAULT 200, p_offset integer DEFAULT 0)` → jsonb
- `fn_hoahoc_bdm_cau_chuyen_dang(p_ma_cau text, p_dang_bai text, p_ca_ban_sao boolean DEFAULT true)` → jsonb
- `fn_hoahoc_bdm_cau_xoa(p_ma_cau text, p_ca_ban_sao boolean DEFAULT false)` → integer
- `fn_hoahoc_bdm_cay(p_khoi text, p_nhanh text DEFAULT NULL::text)` → jsonb
- `fn_hoahoc_bdm_chuyen_dang_bai(p_id text, p_nhom_id text, p_thu_tu_dich text[])` → void
- `fn_hoahoc_bdm_chuyen_nhom(p_id text, p_chu_de_id text, p_chuyen_de_id text, p_thu_tu_dich text[])` → void
- `fn_hoahoc_bdm_chuyen_o(p_chu_de_cu text, p_chuyen_de_id text, p_chu_de_moi text)` → void
- `fn_hoahoc_bdm_dang_cu(p_khoi text)` → jsonb
- `fn_hoahoc_bdm_gan_cau(p_ma_caus text[], p_dang_bai text, p_nguon text DEFAULT 'nguoi'::text)` → integer
- `fn_hoahoc_bdm_gan_cum(p_ma_cum text, p_dang_bai text)` → void
- `fn_hoahoc_bdm_gop_chuyen_de(p_tu text, p_vao text)` → void
- `fn_hoahoc_bdm_ha_nhom(p_id text, p_nhom_dich text)` → text
- `fn_hoahoc_bdm_kho_cau(p_loai text, p_id text, p_loc text DEFAULT 'tat_ca'::text, p_limit integer DEFAULT 40, p_offset integer DEFAULT 0)` → TABLE(tong bigint, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text, anh_dap_an text, da_duyet boolean, kho_chuan boolean, kiem_may text, nguon text, la_goc boolean, nguon_gan text, dang_bai_id text, dang_bai text, ly_do text)
- `fn_hoahoc_bdm_khop_dem(p_khoi text, p_chu_de text DEFAULT NULL::text, p_nguon text DEFAULT NULL::text)` → jsonb
- `fn_hoahoc_bdm_khop_dich(p_khoi text)` → jsonb
- `fn_hoahoc_bdm_khop_hang(p_khoi text, p_hang text, p_limit integer DEFAULT 30, p_offset integer DEFAULT 0, p_chu_de text DEFAULT NULL::text, p_nguon text DEFAULT NULL::text)` → jsonb
- `fn_hoahoc_bdm_khop_nguon_ds(p_khoi text, p_hang text, p_chu_de text DEFAULT NULL::text)` → TABLE(nguon text, so_cau bigint)
- `fn_hoahoc_bdm_khop_quyet(p_ma_cau text, p_hanh_dong text, p_dang_bai text DEFAULT NULL::text, p_ly_do text DEFAULT NULL::text)` → jsonb
- `fn_hoahoc_bdm_nang_dang_bai(p_id text, p_chu_de_id text, p_chuyen_de_id text)` → text
- `fn_hoahoc_bdm_sap_xep(p_loai text, p_ids text[])` → void
- `fn_hoahoc_bdm_xoa_chu_de(p_id text)` → jsonb
- `fn_hoahoc_bdm_xoa_nhom(p_id text)` → jsonb
- `fn_hoahoc_bdm_xoa_o(p_chu_de text, p_chuyen_de text)` → jsonb
- `fn_hoahoc_de_xuat_ds(p_khoi text, p_chi_cho boolean DEFAULT true)` → TABLE(id uuid, loai text, khoi text, ma_chuyen_de text, ten_chuyen_de text, ma_dang text, ten_dang text, ten text, mo_ta_ngan text, dang_gan_nhat text, ten_dang_gan_nhat text, ly_do text, lo text, nguon text, created_at timestamp with time zone, cau jsonb, quyet_dinh jsonb)
- `fn_hoahoc_de_xuat_quyet(p_id uuid, p_hanh_dong text, p_ten text DEFAULT NULL::text, p_mo_ta_ngan text DEFAULT NULL::text, p_ma_dang_dich text DEFAULT NULL::text, p_tra_loi text DEFAULT NULL::text)` → jsonb
- `fn_hoahoc_de_xuat_tao(p_loai text, p_khoi text, p_ma_chuyen_de text, p_ly_do text, p_ma_cau text[], p_lo text, p_ten text DEFAULT NULL::text, p_mo_ta_ngan text DEFAULT NULL::text, p_ma_dang text DEFAULT NULL::text, p_dang_gan_nhat text DEFAULT NULL::text)` → uuid
- `fn_hoahoc_de_xuat_tk(p_khoi text)` → TABLE(lo text, loai text, tong integer, cho integer, nhan integer, nhan_co_sua integer, gop integer, bac integer, tra_loi integer)
- `fn_hoahoc_sinh_ma_dang(p_ma_chuyen_de text)` → text
- `fn_hoc_online_dong_ca(p_buoi uuid)` → jsonb
- `fn_hoc_online_live(p_buoi uuid)` → jsonb
- `fn_hoc_online_mo_ca(p_buoi uuid, p_link text DEFAULT NULL::text)` → jsonb
- `fn_hocphi_chi_tiet_ky(p_ky date)` → TABLE(phu_huynh_id uuid, loai text, hoc_sinh_id uuid, hoc_sinh_ten text, lop_id uuid, lop_ten text, mo_ta text, so_luong numeric, don_gia numeric, he_so numeric, thanh_tien numeric)
- `fn_hocphi_chot_ky(p_ph uuid, p_ky date, p_phat_sinh jsonb DEFAULT '[]'::jsonb)` → jsonb
- `fn_hocphi_he_so_goi_y(p_hs uuid DEFAULT NULL::uuid)` → TABLE(hoc_sinh_id uuid, mons text[], lops text[], so_mon integer, anh_chi_em_ten text, mon_chung text[], he_so_goi_y numeric)
- `fn_hocphi_he_so_hieu_luc(p_hs uuid[], p_ky date)` → TABLE(hoc_sinh_id uuid, he_so numeric)
- `fn_hocphi_no_theo_ph()` → TABLE(phu_huynh_id uuid, no_khoi_tao numeric, no_he_thong numeric)
- `fn_hocphi_phieu_ao(p_ph uuid, p_ky date)` → jsonb
- `fn_hocphi_so_du_no(p_ph uuid)` → numeric
- `fn_hocphi_tin_dung_con_lai(p_phs uuid[], p_ky date)` → TABLE(phu_huynh_id uuid, con_lai numeric)
- `fn_hocphi_tong_hop_ky(p_ky date)` → TABLE(phu_huynh_id uuid, tien_chinh numeric, tien_duoi numeric)
- `fn_hs_album(p_mon text)` → jsonb
- `fn_hs_bai_tap_bo_tro()` → jsonb
- `fn_hs_bai_tap_dem()` → integer
- `fn_hs_bao_loi_cau(p_bai_test_cau_id uuid, p_ly_do text, p_ghi_chu text DEFAULT NULL::text)` → jsonb
- `fn_hs_bt_luyen_sinh(p_nhom_treo uuid, p_ma_dang text, p_so_cau integer DEFAULT 3)` → jsonb
- `fn_hs_bt_test_sinh(p_nhom_treo uuid)` → jsonb
- `fn_hs_bu_dang(p_buoi uuid)` → jsonb
- `fn_hs_chon_nhan_vat(p_nhan_vat text)` → text
- `fn_hs_ep_cap_nhat()` → timestamp with time zone
- `fn_hs_ep_cap_nhat_bat()` → timestamp with time zone
- `fn_hs_giao_dien_cua_toi()` → jsonb
- `fn_hs_gop_y_chua_doc()` → integer
- `fn_hs_gop_y_cua_toi()` → jsonb
- `fn_hs_gop_y_da_doc()` → void
- `fn_hs_gui_gop_y(p_loai text, p_mo_ta text, p_route text DEFAULT NULL::text, p_context jsonb DEFAULT NULL::jsonb, p_anh_url text DEFAULT NULL::text)` → jsonb
- `fn_hs_ho_so(p_mon text)` → jsonb
- `fn_hs_home_912()` → jsonb
- `fn_hs_khoe_dat(p_mon text, p_keys text[])` → jsonb
- `fn_hs_khoi_dong()` → jsonb
- `fn_hs_len_bac_da_xem(p_mon text)` → void
- `fn_hs_len_bac_moi(p_mon text)` → jsonb
- `fn_hs_lich_bo_tro()` → jsonb
- `fn_hs_lich_cua_em(p_hs uuid, p_mon text, p_loai text, p_ref uuid)` → jsonb
- `fn_hs_lich_ranh(p_hs uuid)` → jsonb
- `fn_hs_lich_ranh_dong(p_id uuid)` → jsonb
- `fn_hs_lich_ranh_ghi(p_hs uuid, p_lap text, p_thu smallint, p_ngay date, p_tu time without time zone, p_den time without time zone, p_kieu text, p_nguon text, p_ghi_chu text DEFAULT ''::text)` → jsonb
- `fn_hs_lich_ranh_theo_doi(p_so_ngay integer DEFAULT 30)` → jsonb
- `fn_hs_lich_su_lam_bai(p_so_ngay integer DEFAULT 30)` → TABLE(ngay date, so_cau integer, so_dung integer, so_sai integer, thoi_gian_giay integer)
- `fn_hs_lich_su_lam_bai(p_so_ngay integer, p_mon text)` → TABLE(ngay date, so_cau integer, so_dung integer, so_sai integer, thoi_gian_giay integer)
- `fn_hs_lich_xep(p_hs uuid, p_loai text, p_ref uuid, p_ca uuid, p_lich_truc uuid DEFAULT NULL::uuid, p_ngay date DEFAULT NULL::date)` → jsonb
- `fn_hs_luu_giao_dien(p_skin text, p_che_do text, p_hinh_nen text)` → jsonb
- `fn_hs_luu_hieu_ung_game(p_bat boolean)` → jsonb
- `fn_hs_luyen_con_lai(p_mon text, p_ma_dang text)` → integer
- `fn_hs_man_chinh(p_home912 boolean DEFAULT true)` → jsonb
- `fn_hs_mo_app()` → void
- `fn_hs_moi_dashboard(p_so_tuan integer DEFAULT 4, p_khoi text DEFAULT NULL::text, p_chi_chua_full boolean DEFAULT true)` → jsonb
- `fn_hs_moi_tick(p_hs uuid, p_buoc uuid, p_xong boolean)` → jsonb
- `fn_hs_nhan_vat_cua_toi()` → text
- `fn_hs_nhiem_vu_cua_toi(p_mon text)` → jsonb
- `fn_hs_on_thi_ds(p_mon text)` → jsonb
- `fn_hs_on_thi_luyen_sinh(p_de uuid, p_tu_luan boolean DEFAULT false)` → jsonb
- `fn_hs_on_thi_xem(p_de uuid)` → jsonb
- `fn_hs_ranh_nhan_buoi(p_hs uuid, p_buoi uuid[])` → jsonb
- `fn_hs_rank_cua_toi(p_mon text)` → jsonb
- `fn_hs_thanh_tuu_cua_toi()` → jsonb
- `fn_hs_thi_thu_bat_dau(p_de uuid)` → jsonb
- `fn_hs_thi_thu_diem(p_bai_test uuid)` → jsonb
- `fn_hs_thu_thach_ket_qua(p_bai_test uuid)` → jsonb
- `fn_hs_tinh_nang_mo()` → text[]
- `fn_hs_tutorial_cua_toi()` → text[]
- `fn_hs_tutorial_ghi(p_chuong text[], p_kieu text)` → void
- `fn_hs_vi_xu_cua_toi(p_ym text DEFAULT NULL::text)` → jsonb
- `fn_hs_xep_hang_ti_le_dat(p_mon text, p_khoi text)` → jsonb
- `fn_hsta_bo_tro(p_tu date, p_den date, p_ns uuid DEFAULT NULL::uuid)` → TABLE(nhan_su_id uuid, ho_ten text, buoi_id uuid, loai text, ngay date, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, so_phut integer, khung text, hoc_sinh text[], so_co_mat integer, so_vang integer, lop_goc text, danh_gia_xong_at timestamp with time zone, bai_dau_at timestamp with time zone, so_gay integer, co text[])
- `fn_hsta_chot(p_ns uuid, p_ky date, p_dau_viec text, p_diem numeric, p_ghi_chu text DEFAULT ''::text)` → jsonb
- `fn_hsta_gay(p_tu date, p_den date, p_ns uuid)` → TABLE(nguon text, id uuid, trang_thai text, ma_loi text, ten_loi text, so_gay integer, tre_phut integer, ly_do text, ref_key text, nguoi text, tao_at timestamp with time zone, thu_hoi_at timestamp with time zone, gan_voi text, buoi_id uuid, ngay_task date, ten_lop text, tinh_vao text, ly_do_khong_tinh text)
- `fn_hsta_ghi_them(p_ns uuid, p_ky date, p_dau_viec text, p_noi_dung text, p_so_gio numeric DEFAULT NULL::numeric)` → jsonb
- `fn_hsta_ghi_them_ds(p_ns uuid, p_ky date)` → TABLE(id uuid, dau_viec text, noi_dung text, so_gio numeric, nguoi_ghi text, created_at timestamp with time zone)
- `fn_hsta_ghi_them_xoa(p_id uuid)` → void
- `fn_hsta_task(p_tu date, p_den date, p_ns uuid DEFAULT NULL::uuid)` → TABLE(nhan_su_id uuid, ho_ten text, dau_viec text, buoi_id uuid, ten_lop text, ngay date, han timestamp with time zone, dong_dau timestamp with time zone, dong_cuoi timestamp with time zone, so_mo_lai integer, tre_gio numeric, tru_tien_do integer, gay_chat_luong integer, gay_tre integer, tru_chat_luong integer, diem numeric, tinh boolean, ly_do_khong_tinh text, co text[], so_co_mat integer, so_kq integer, nop_dung_han integer, nop_muon integer, khong_lam integer, xin_phep integer, pct_dung_han numeric, pct_dung_han_lop_khac numeric, so_cau integer, o_can integer, o_cham integer, pct_o_cham numeric, so_hs_vang_co_diem integer)
- `fn_hsta_thang(p_ky date, p_ns uuid DEFAULT NULL::uuid)` → TABLE(nhan_su_id uuid, ho_ten text, btvn_so_task integer, btvn_so_tinh integer, btvn_de_xuat numeric, btvn_so_co integer, et_so_task integer, et_so_tinh integer, et_de_xuat numeric, et_so_co integer, bt_so_ca integer, bt_gio_he_thong numeric, bt_gio_ghi_them numeric, bt_chi_tieu_gio numeric, bt_so_co integer, tong_de_xuat numeric, tong_du_3_dau_viec boolean, chot jsonb, so_ghi_them integer)
- `fn_huy_hieu_chot_thang(p_mon text, p_ym text)` → jsonb
- `fn_huy_hieu_thang(p_mon text, p_ym text, p_hs uuid[] DEFAULT NULL::uuid[])` → TABLE(hoc_sinh_id uuid, huy_hieu_key text, chuan boolean, hoan_hao boolean, da_chot boolean)
- `fn_huy_hieu_thang_da_chot(p_mon text)` → TABLE(thang text, so_em integer, sao_moi integer, chot_at timestamp with time zone)
- `fn_huy_hieu_trao(p_dat_id uuid)` → jsonb
- `fn_huy_hieu_viec_trao()` → TABLE(dat_id uuid, hoc_sinh_id uuid, ho_ten text, ma_hs text, ten_lop text, mon text, huy_hieu text, bieu_tuong text, sao smallint, dat_at timestamp with time zone)
- `fn_js_parsefloat(p text)` → double precision
- `fn_jsround(x numeric)` → integer
- `fn_khao_sat_canh()` → TABLE(id bigint, loai text, ten_goc text, ghi_chu_goc text, quen_tu text, quan_he text, ket_qua_ru text, tu_hoc_sinh_id uuid, tu_ho_ten text, tu_khoi text, tu_truong text, tu_lop_truong text, tu_toa text, den_hoc_sinh_id uuid, den_ho_ten text, ngoai_bk boolean, khop_luc timestamp with time zone, nop_luc timestamp with time zone)
- `fn_khao_sat_danh_sach()` → jsonb
- `fn_khao_sat_goi_y_khop(p_qh bigint)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, khoi text, anh_url text, truong_hoc text, lop_truong text, toa text, diem integer, ly_do text)
- `fn_khao_sat_hs_nop(p jsonb)` → bigint
- `fn_khao_sat_khop(p_qh bigint, p_hoc_sinh uuid, p_ngoai_bk boolean DEFAULT false)` → void
- `fn_khao_sat_lop_tien_do(p_dot integer DEFAULT 1)` → TABLE(lop_id uuid, ten_lop text, mon text, khoi text, si_so bigint, da_lam bigint)
- `fn_khao_sat_luoi_lop(p_lop uuid, p_dot integer DEFAULT 1)` → TABLE(hoc_sinh_id uuid, ho_ten text, anh_url text, gioi_tinh text, khoi text, truong_hoc text, lop_truong text, noi_o_loai text, toa text, tang smallint, khu text, da_lam boolean, nop_luc timestamp with time zone)
- `fn_khao_sat_tong_quan(p_dot integer DEFAULT 1)` → jsonb
- `fn_kho_bao_sai(p_ma_cau text, p_loai text, p_ghi_chu text, p_kho text DEFAULT NULL::text)` → uuid
- `fn_kho_bao_sai_ds(p_trang_thai text DEFAULT 'moi'::text)` → jsonb
- `fn_kho_bao_sai_quyen(p_ma_cau text)` → boolean
- `fn_kho_bao_sai_xu_ly(p_ma_cau text, p_hanh_dong text, p_ket_qua text, p_loai text DEFAULT NULL::text, p_ghi_chu text DEFAULT NULL::text, p_kho text DEFAULT NULL::text)` → jsonb
- `fn_kho_can_lam_lai(p_kho text, p_ma text[], p_loai text, p_bat boolean, p_ghi_chu text DEFAULT NULL::text)` → jsonb
- `fn_kho_cau_chua_giai(p_mon text, p_khoi text, p_limit integer DEFAULT 500)` → TABLE(ma_cau text, dang_chinh text, ten_dang text, ten_chuyen_de text, khoi text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, anh_de text, nguon text, created_at timestamp with time zone, yeu_cau_id uuid, yeu_cau_at timestamp with time zone, yeu_cau_ghi_chu text, yeu_cau_nguoi_giai uuid, yeu_cau_nguoi_giai_ten text, yeu_cau_trang_thai text)
- `fn_kho_cau_chuyen_3kho(p_kho text, p_ma text[], p_dich text, p_vai text DEFAULT NULL::text)` → jsonb
- `fn_kho_cau_chuyen_kho(p_ma_cau text[], p_kho_dich text)` → jsonb
- `fn_kho_cau_dang_lech()` → TABLE(kho text, ma_cau text, luu text, dung text)
- `fn_kho_cau_trung_go(p_de uuid, p_ma_cau text)` → jsonb
- `fn_kho_dat_giai(p_mon text, p_ma_cau text[], p_ghi_chu text, p_nguoi uuid)` → integer
- `fn_kho_de_sau_ds(p_doi_tuong text, p_mon text DEFAULT NULL::text)` → TABLE(mon text, ma text, at timestamp with time zone)
- `fn_kho_de_sau_ghi(p_doi_tuong text, p_mon text, p_ma text, p_man text DEFAULT ''::text)` → timestamp with time zone
- `fn_kho_dem_cau_chua_giai(p_nhanh text[])` → TABLE(khoi text, so_cau bigint, so_cho_giai bigint)
- `fn_kho_dem_hang_duyet(p_nhanh text[])` → TABLE(loc text, khoi text, so_cau bigint)
- `fn_kho_dk_ngoai_test_sql()` → text
- `fn_kho_doi_dang_tk(p_mon text, p_khoi text DEFAULT NULL::text, p_tu timestamp with time zone DEFAULT NULL::timestamp with time zone)` → TABLE(dang_cu text, ten_cu text, dang_moi text, ten_moi text, so_lan bigint, lan_cuoi timestamp with time zone, vi_du jsonb)
- `fn_kho_dung_ban_do_cu(p_mon text[], p_khoi text[])` → TABLE(mon text, khoi text)
- `fn_kho_duyet_cau(p_mon text, p_ma_cau text, p_nguoi uuid, p_sua jsonb DEFAULT '{}'::jsonb)` → jsonb
- `fn_kho_duyet_cau_ds(p_mon text, p_ma_cau text, p_nguoi uuid, p_sua jsonb DEFAULT '{}'::jsonb, p_duyet_het boolean DEFAULT false)` → jsonb
- `fn_kho_duyet_menh_de(p_mon text, p_ma_cau text, p_thu_tu integer, p_nguoi uuid, p_sua jsonb DEFAULT '{}'::jsonb)` → jsonb
- `fn_kho_giai_nguoi_xong(p_mon text, p_ma_cau text)` → void
- `fn_kho_hang_duyet(p_mon text, p_loc text, p_khoi text DEFAULT NULL::text, p_limit integer DEFAULT 300, p_offset integer DEFAULT 0)` → TABLE(ma_cau text, dang_chinh text, ten_dang text, ten_chuyen_de text, khoi text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text, anh_dap_an text, nguon text, nguon_giai text, giai_method text, created_at timestamp with time zone, ma_cum text, ten_cum text, da_duyet boolean, kho_chuan boolean, kiem_may text, kiem_may_boi text, kiem_may_ghi text, kiem_may_at timestamp with time zone, dang_ai_de_xuat text, bdm_chu_de text, bdm_chuyen_de text, bdm_nhom text, bdm_dang_bai text, bdm_dang_bai_id text, bdm_trang_thai text, bdm_ly_do text)
- `fn_kho_hang_duyet_ds(p_mon text, p_khoi text DEFAULT NULL::text, p_limit integer DEFAULT 300, p_offset integer DEFAULT 0)` → TABLE(ma_cau text, dang_chinh text, ten_dang text, ten_chuyen_de text, khoi text, noi_dung text, loi_giai text, anh_de text, anh_dap_an text, nguon text, nguon_giai text, created_at timestamp with time zone, ma_cum text, ten_cum text, da_duyet boolean, kho_chuan boolean, dang_ai_de_xuat text, ten_de_goc text, so_menh_de integer, so_da_duyet integer, so_thieu_dang integer, menh_de_hop jsonb, bdm_chu_de text, bdm_chuyen_de text, bdm_nhom text, bdm_dang_bai text, bdm_dang_bai_id text, bdm_trang_thai text, bdm_ly_do text)
- `fn_kho_hinh_dem(p_mon text DEFAULT NULL::text)` → TABLE(kho text, khoi text, co_hinh integer, goc integer, ve_lai integer, ve_lai_theo_ma jsonb, ve_lenh integer, ve_moi integer, chua_ro integer, lenh_cho integer)
- `fn_kho_kiem_lo_thong_ke(p_kho text DEFAULT NULL::text)` → TABLE(id uuid, kho text, boi text, ten text, ky boolean, tao_at timestamp with time zone, so_cau integer, so_khop integer, so_nghi integer, so_khong_kiem integer, nguoi_xac_nhan bigint, nguoi_sua bigint, tu_choi bigint, precision_nguoi numeric)
- `fn_kho_lo_mau_dang_ky(p_bang text, p_mau text, p_khoi text DEFAULT NULL::text, p_loai_ki text DEFAULT NULL::text, p_ghi_chu text DEFAULT NULL::text)` → uuid
- `fn_kho_lo_mau_duyet(p_id uuid)` → void
- `fn_kho_nguon_cau_ds(p_ma text[])` → TABLE(ma_cau text, nguon text[])
- `fn_kho_nhan_xet_dem()` → jsonb
- `fn_kho_nhan_xet_ghi(p_doi_tuong text, p_mon text, p_ma text, p_khau text, p_noi_dung text, p_man text DEFAULT ''::text)` → jsonb
- `fn_kho_nhan_xet_trang_thai(p_doi_tuong text, p_mon text DEFAULT NULL::text)` → TABLE(doi_tuong text, mon text, ma text, trang_thai text, ds jsonb)
- `fn_kho_pham_vi(p_ma_chuyen_de text)` → TABLE(ma_chuyen_de text, khoi text, thu_tu smallint)
- `fn_kho_sua_tk(p_mon text, p_tu timestamp with time zone, p_den timestamp with time zone DEFAULT now())` → TABLE(khau text, so_cau_duyet bigint, so_cau_nguoi_sua bigint)
- `fn_kho_tag_cua_ma(p_kho text, p_ma text[])` → TABLE(ma text, kho text, standard boolean, duoc_sua boolean, loi text, giai_lai jsonb, ve_lai jsonb)
- `fn_kho_tag_da_xem(p_kho text, p_ma text[])` → jsonb
- `fn_kho_tag_dem_nut(p_kho text, p_loai text, p_id text)` → jsonb
- `fn_kho_tag_gan(p_kho text, p_ma text[], p_tag text, p_bat boolean)` → jsonb
- `fn_kho_tbl(p_mon text)` → text
- `fn_kho_test_cua_ma(p_kho text, p_ma text[])` → TABLE(ma text, kho text, chon boolean, bai_test boolean, duoc_sua boolean, loi text)
- `fn_kho_test_cua_nut(p_loai text, p_id text)` → jsonb
- `fn_kho_test_dem(p_mon text, p_khoi text)` → TABLE(kho text, nut text, so integer, so_chon integer)
- `fn_kho_test_gan(p_kho text, p_ma text[], p_bat boolean)` → jsonb
- `fn_kho_test_hang(p_ma text[])` → TABLE(ma_cau text, hang smallint)
- `fn_kho_test_ma_mo_rong()` → TABLE(ma_cau text)
- `fn_kho_tu_choi_cau(p_mon text, p_ma_cau text, p_nguoi uuid, p_ly_do text)` → void
- `fn_kho_yeu_cau_giai_cho(p_mon text)` → TABLE(yeu_cau_id uuid, yeu_cau_at timestamp with time zone, ghi_chu text, ma_cau text, dang_chinh text, ten_dang text, khoi text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, anh_de text, ma_cum text, da_co_loi_giai boolean)
- `fn_khoi_cua_toi()` → TABLE(khoi text, mon text, cap text)
- `fn_khoi_quan_ly_ds()` → TABLE(mon text, khoi text, nhan_su_id uuid, ho_ten text, cap text)
- `fn_khtn_bdm_cau_chua_gan(p_nhom text, p_chu_de text, p_chuyen_de text, p_limit integer DEFAULT 200, p_offset integer DEFAULT 0)` → jsonb
- `fn_khtn_bdm_cau_chuyen_dang(p_ma_cau text, p_dang_bai text, p_ca_ban_sao boolean DEFAULT true)` → jsonb
- `fn_khtn_bdm_cau_xoa(p_ma_cau text, p_ca_ban_sao boolean DEFAULT false)` → integer
- `fn_khtn_bdm_cay(p_khoi text, p_nhanh text DEFAULT NULL::text)` → jsonb
- `fn_khtn_bdm_chuyen_dang_bai(p_id text, p_nhom_id text, p_thu_tu_dich text[])` → void
- `fn_khtn_bdm_chuyen_nhom(p_id text, p_chu_de_id text, p_chuyen_de_id text, p_thu_tu_dich text[])` → void
- `fn_khtn_bdm_chuyen_o(p_chu_de_cu text, p_chuyen_de_id text, p_chu_de_moi text)` → void
- `fn_khtn_bdm_dang_cu(p_khoi text)` → jsonb
- `fn_khtn_bdm_gan_cau(p_ma_caus text[], p_dang_bai text, p_nguon text DEFAULT 'nguoi'::text)` → integer
- `fn_khtn_bdm_gan_cum(p_ma_cum text, p_dang_bai text)` → void
- `fn_khtn_bdm_gop_chuyen_de(p_tu text, p_vao text)` → void
- `fn_khtn_bdm_ha_nhom(p_id text, p_nhom_dich text)` → text
- `fn_khtn_bdm_kho_cau(p_loai text, p_id text, p_loc text DEFAULT 'tat_ca'::text, p_limit integer DEFAULT 40, p_offset integer DEFAULT 0)` → TABLE(tong bigint, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text, anh_dap_an text, da_duyet boolean, kho_chuan boolean, kiem_may text, nguon text, la_goc boolean, nguon_gan text, dang_bai_id text, dang_bai text, ly_do text)
- `fn_khtn_bdm_khop_dem(p_khoi text, p_chu_de text DEFAULT NULL::text, p_nguon text DEFAULT NULL::text)` → jsonb
- `fn_khtn_bdm_khop_dich(p_khoi text)` → jsonb
- `fn_khtn_bdm_khop_hang(p_khoi text, p_hang text, p_limit integer DEFAULT 30, p_offset integer DEFAULT 0, p_chu_de text DEFAULT NULL::text, p_nguon text DEFAULT NULL::text)` → jsonb
- `fn_khtn_bdm_khop_nguon_ds(p_khoi text, p_hang text, p_chu_de text DEFAULT NULL::text)` → TABLE(nguon text, so_cau bigint)
- `fn_khtn_bdm_khop_quyet(p_ma_cau text, p_hanh_dong text, p_dang_bai text DEFAULT NULL::text, p_ly_do text DEFAULT NULL::text)` → jsonb
- `fn_khtn_bdm_nang_dang_bai(p_id text, p_chu_de_id text, p_chuyen_de_id text)` → text
- `fn_khtn_bdm_sap_xep(p_loai text, p_ids text[])` → void
- `fn_khtn_bdm_xoa_chu_de(p_id text)` → jsonb
- `fn_khtn_bdm_xoa_nhom(p_id text)` → jsonb
- `fn_khtn_bdm_xoa_o(p_chu_de text, p_chuyen_de text)` → jsonb
- `fn_khtn_de_xuat_ds(p_khoi text, p_chi_cho boolean DEFAULT true)` → TABLE(id uuid, loai text, khoi text, ma_chuyen_de text, ten_chuyen_de text, ma_dang text, ten_dang text, ten text, mo_ta_ngan text, dang_gan_nhat text, ten_dang_gan_nhat text, ly_do text, lo text, nguon text, created_at timestamp with time zone, cau jsonb, quyet_dinh jsonb)
- `fn_khtn_de_xuat_quyet(p_id uuid, p_hanh_dong text, p_ten text DEFAULT NULL::text, p_mo_ta_ngan text DEFAULT NULL::text, p_ma_dang_dich text DEFAULT NULL::text, p_tra_loi text DEFAULT NULL::text)` → jsonb
- `fn_khtn_de_xuat_tao(p_loai text, p_khoi text, p_ma_chuyen_de text, p_ly_do text, p_ma_cau text[], p_lo text, p_ten text DEFAULT NULL::text, p_mo_ta_ngan text DEFAULT NULL::text, p_ma_dang text DEFAULT NULL::text, p_dang_gan_nhat text DEFAULT NULL::text)` → uuid
- `fn_khtn_de_xuat_tk(p_khoi text)` → TABLE(lo text, loai text, tong integer, cho integer, nhan integer, nhan_co_sua integer, gop integer, bac integer, tra_loi integer)
- `fn_khtn_sinh_ma_dang(p_ma_chuyen_de text)` → text
- `fn_ks_diem_thang(p_hs uuid, p_mon text, p_ym text)` → jsonb
- `fn_ks_ds_ky(p_mon text)` → TABLE(buoi_id uuid, ngay date, ten text, loai_de text, dong boolean, so_hs integer, so_hs_xong integer, khoi text, de_id uuid)
- `fn_ks_tao_ky(p_de uuid, p_ngay date)` → uuid
- `fn_lich_khoi_chot_trang_thai(p_tuan date)` → jsonb
- `fn_lich_khoi_chot_tuan(p_tuan date)` → jsonb
- `fn_lich_truc_cua_hs(p_hoc_sinh uuid, p_mon text, p_ngay date DEFAULT NULL::date)` → jsonb
- `fn_lich_truc_kiem_trung(p_thu integer, p_gio_bd time without time zone, p_gio_kt time without time zone, p_phong text, p_ns uuid, p_ns2 uuid, p_tu date DEFAULT NULL::date, p_den date DEFAULT NULL::date, p_bo_qua uuid DEFAULT NULL::uuid)` → jsonb
- `fn_lich_truc_luu(p_id uuid, p_mon text, p_khoi text, p_bac text, p_thu integer, p_gio_bd time without time zone, p_gio_kt time without time zone, p_phong text, p_so_ta integer, p_ns uuid, p_ns2 uuid, p_suc_chua integer, p_hieu_luc_tu date, p_ghi_chu text, p_chap_nhan boolean DEFAULT false)` → jsonb
- `fn_lich_truc_xoa(p_id uuid, p_xac_nhan boolean DEFAULT false)` → jsonb
- `fn_lop_bo_tro_buoi(p_lich uuid, p_ngay date)` → jsonb
- `fn_lop_bo_tro_lich_dong(p_id uuid)` → jsonb
- `fn_lop_bo_tro_lich_luu(p_id uuid, p_lop uuid, p_thu integer, p_gio_bd time without time zone, p_gio_kt time without time zone, p_phong text, p_nguoi uuid, p_hieu_luc_tu date DEFAULT NULL::date, p_ghi_chu text DEFAULT NULL::text, p_chap_nhan boolean DEFAULT false)` → jsonb
- `fn_lop_bo_tro_tick(p_lich uuid, p_ngay date, p_hs uuid, p_co_den boolean)` → jsonb
- `fn_lop_hs_thang(p_ym text)` → TABLE(hoc_sinh_id uuid, mon text, khoi text, ten_lop text)
- `fn_luot_hoc_that_ket_qua(p_bai_lam_id uuid)` → jsonb
- `fn_luyen_de_giao(p_de uuid, p_lop uuid, p_ngay date, p_duong text DEFAULT 'tren_lop'::text)` → jsonb
- `fn_luyen_de_kiem_de(p_de uuid)` → jsonb
- `fn_luyen_de_luot(p_de uuid)` → jsonb
- `fn_luyen_de_nhap_thay(p_bai_test uuid, p_hoc_sinh uuid, p_dap_an jsonb)` → jsonb
- `fn_luyen_de_phieu(p_bai_test uuid, p_hoc_sinh uuid)` → jsonb
- `fn_luyen_gioi_han_dat(p_bat boolean DEFAULT NULL::boolean, p_muc_do_de_toi_da smallint DEFAULT NULL::smallint, p_tran_cau_ngay integer DEFAULT NULL::integer)` → jsonb
- `fn_mastery_cells_bdm(p_hs uuid[], p_include_btvn boolean DEFAULT false, p_since timestamp with time zone DEFAULT NULL::timestamp with time zone, p_window integer DEFAULT 5, p_tin_cao integer DEFAULT 5, p_tin_tb integer DEFAULT 3, p_den timestamp with time zone DEFAULT NULL::timestamp with time zone)` → TABLE(hoc_sinh_id uuid, ma_dang text, score numeric, n bigint, muc text, tin text)
- `fn_mastery_cells_hinh(p_hs uuid[], p_include_btvn boolean DEFAULT false, p_since timestamp with time zone DEFAULT NULL::timestamp with time zone)` → TABLE(hoc_sinh_id uuid, hinh_baitoan_id uuid, score numeric, n bigint, muc text, tin text)
- `fn_mastery_cells_moi(p_hs uuid[], p_include_btvn boolean DEFAULT false, p_since timestamp with time zone DEFAULT NULL::timestamp with time zone, p_window integer DEFAULT 5, p_tin_cao integer DEFAULT 5, p_tin_tb integer DEFAULT 3, p_den timestamp with time zone DEFAULT NULL::timestamp with time zone)` → TABLE(hoc_sinh_id uuid, ma_dang text, score numeric, n bigint, muc text, tin text)
- `fn_mastery_danh_dau_tat_ca()` → integer
- `fn_mastery_doi_chieu(p_so integer DEFAULT 20)` → jsonb
- `fn_mastery_lam_moi(p_giay integer DEFAULT 20)` → integer
- `fn_mastery_lan_do_moi(p_hs uuid, p_include_btvn boolean DEFAULT false, p_since timestamp with time zone DEFAULT NULL::timestamp with time zone)` → TABLE(ma_dang text, value numeric, t timestamp with time zone, src text)
- `fn_matrix_lop(p_lop uuid, p_phase text, p_ym text DEFAULT NULL::text)` → TABLE(hoc_sinh_id uuid, buoi_hoc_id uuid, pct integer, status text)
- `fn_may_man_cua_toi()` → jsonb
- `fn_may_man_hs_cua_toi()` → jsonb
- `fn_may_man_hs_du_dieu_kien(p_hs uuid DEFAULT NULL::uuid)` → jsonb
- `fn_may_man_hs_quay()` → jsonb
- `fn_may_man_quay()` → jsonb
- `fn_mcq_cau_thieu(p_nhanh text, p_ma_dang text)` → jsonb
- `fn_mcq_coverage_dang(p_nhanh text)` → jsonb
- `fn_mcq_form_cho_duyet(p_kho text, p_khoi text DEFAULT NULL::text, p_da_duyet boolean DEFAULT false)` → TABLE(id uuid, ma_cau text, dang_chinh text, ten_dang text, khoi text, noi_dung text, anh_de text, loi_giai text, dap_an_kho text, lua_chon jsonb, dap_an text, key_gia_tri text, ai_model text, sinh_at timestamp with time zone, da_duyet boolean, sua_truoc_duyet boolean)
- `fn_mcq_form_duyet(p_kho text, p_id uuid, p_nguoi uuid, p_lua_chon jsonb DEFAULT NULL::jsonb)` → void
- `fn_mcq_form_duyet_batch(p_kho text, p_ids uuid[], p_nguoi uuid)` → jsonb
- `fn_mcq_form_tu_choi(p_kho text, p_id uuid, p_nguoi uuid, p_ly_do text)` → void
- `fn_mcq_loi_theo_dang(p_ma_dang text)` → jsonb
- `fn_mcq_loi_theo_hs(p_hoc_sinh uuid, p_mon text)` → jsonb
- `fn_mcq_metric(p_kho text, p_tu date DEFAULT NULL::date, p_den date DEFAULT NULL::date)` → jsonb
- `fn_mcq_rule(p_kho text)` → TABLE(ma text, ten text, nhom text, du_phong boolean)
- `fn_mo_lai_phase(p_buoi_id uuid, p_phase text)` → void
- `fn_mon_cua_toi()` → jsonb
- `fn_mt_bang_chuyen_de(p_de uuid)` → jsonb
- `fn_mt_bang_ket_qua(p_de uuid, p_cap text)` → jsonb
- `fn_mt_cham_ca_hs(p_buoi uuid, p_hs uuid, p_result text)` → integer
- `fn_mt_cham_ds_buoi(p_lop uuid)` → TABLE(buoi_id uuid, ngay date, ten text, loai_de text, dong boolean, so_hs integer, so_hs_xong integer)
- `fn_mt_cham_hs(p_buoi uuid)` → TABLE(hoc_sinh_id uuid, ho_ten text, diem_danh text, so_cau integer, so_cham integer, so_thieu_diem integer, tinh_co_ban numeric, tinh_nang_cao numeric, khung_co_ban numeric, khung_nang_cao numeric, nguon text, diem_co_ban numeric, diem_nang_cao numeric, diem numeric, full_diem boolean, tl_co_ban numeric, tl_nang_cao numeric, full_thi_lai boolean, diem_thi_lai numeric)
- `fn_mt_cham_hs_v2(p_buoi uuid)` → TABLE(hoc_sinh_id uuid, ho_ten text, diem_danh text, so_cau integer, so_cham integer, so_thieu_diem integer, tinh_co_ban numeric, tinh_nang_cao numeric, khung_co_ban numeric, khung_nang_cao numeric, nguon text, diem_co_ban numeric, diem_nang_cao numeric, diem numeric, full_diem boolean, tl_co_ban numeric, tl_nang_cao numeric, full_thi_lai boolean, diem_thi_lai numeric, lop_id uuid, ten_lop text, diem_that numeric)
- `fn_mt_cua_so(p_ym text)` → daterange
- `fn_mt_ds_chu_de(p_khoi text)` → TABLE(id text, ten text, so_cau integer)
- `fn_mt_ds_cua_cau(p_ma text[])` → TABLE(ma_cau text, chu_de_id text, kho text)
- `fn_mt_ds_de_da_thi(p_mon text)` → TABLE(de_id uuid, ten text, khoi text, loai_de text, ngay_moi date, so_lop integer)
- `fn_mt_ds_kho_cau(p_chu_de text[], p_tim text DEFAULT NULL::text, p_offset integer DEFAULT 0, p_limit integer DEFAULT 40)` → TABLE(ma_cau text, chu_de_id text, kho text, so_lan_dung integer, tong integer, cau jsonb)
- `fn_mt_dung_diem_cau(p_buoi uuid, p_hs uuid)` → void
- `fn_mt_goi_y_ds(p_chu_de text[], p_n integer DEFAULT 4, p_tru text[] DEFAULT '{}'::text[])` → TABLE(ma_cau text, chu_de_id text, kho text)
- `fn_mt_hang_thang(p_mon text, p_ym text)` → TABLE(hoc_sinh_id uuid, khoi text, tb numeric, hang integer, so_em integer, hang_quy integer, diem_bang integer, ngay date)
- `fn_mt_khung_buoi(p_buoi uuid)` → jsonb
- `fn_mt_luu_tong(p_buoi uuid, p_hs uuid, p_full boolean, p_tl_cb numeric, p_tl_nc numeric, p_full_tl boolean)` → void
- `fn_mt_nhan_ban(p_de uuid, p_ten text DEFAULT NULL::text)` → uuid
- `fn_mtt_cac_tuan(p_mon text, p_hs uuid DEFAULT NULL::uuid, p_so integer DEFAULT 8)` → jsonb
- `fn_mtt_chot_lop(p_lop uuid, p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_mtt_cong_bo_lai(p_lop uuid, p_tuan date, p_ly_do text)` → jsonb
- `fn_mtt_cua_toi(p_mon text, p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_mtt_dang_tinh_trang(p_hs uuid, p_mon text, p_ma text[])` → jsonb
- `fn_mtt_ds_lop(p_lop uuid, p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_mtt_gui_ph_danh_dau(p_hs uuid, p_mon text, p_tuan date, p_gui boolean)` → jsonb
- `fn_mtt_gui_ph_ds(p_lop uuid, p_tuan date)` → jsonb
- `fn_mtt_hs(p_hs uuid, p_mon text, p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_mtt_top(p_mon text, p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_mtt_trung_tam(p_mon text, p_khoi text, p_tuan date DEFAULT NULL::date)` → jsonb
- `fn_mtt_viec_dang(p_hs uuid, p_mon text, p_buoi uuid, p_loai text)` → jsonb
- `fn_nguoi_truc_ca(p_thu smallint, p_ca text, p_ngay date)` → uuid
- `fn_nhan_loc_ds(p_mon text, p_nhanh text, p_kho text DEFAULT NULL::text, p_pham_vi text DEFAULT NULL::text, p_ca_da_xoa boolean DEFAULT false)` → jsonb
- `fn_nhan_loc_gan(p_kho text, p_ma text[], p_nhan uuid, p_bat boolean)` → jsonb
- `fn_nhan_loc_sua(p_nhan uuid, p_ten text DEFAULT NULL::text, p_mau text DEFAULT NULL::text)` → jsonb
- `fn_nhan_loc_tao(p_mon text, p_nhanh text, p_ten text, p_mau text)` → jsonb
- `fn_nhan_loc_xoa(p_nhan uuid, p_xoa boolean DEFAULT true)` → jsonb
- `fn_nhiem_vu_chang_thang(p_mon text, p_ym text, p_hs uuid[] DEFAULT NULL::uuid[])` → TABLE(hoc_sinh_id uuid, diem_chang integer, cap integer, so_ruong integer, exp integer)
- `fn_nhiem_vu_hoan_thanh(p_mon text, p_ym text, p_hs uuid[] DEFAULT NULL::uuid[])` → TABLE(hoc_sinh_id uuid, ma text, tang text, xong_ngay date, so integer)
- `fn_nt_ban_ds()` → jsonb
- `fn_nt_ban_giup(p_ban uuid, p_o integer)` → jsonb
- `fn_nt_ban_trom(p_ban uuid, p_o integer)` → jsonb
- `fn_nt_ban_vuon(p_ban uuid)` → jsonb
- `fn_nt_cau_hinh_dat(p_bat boolean DEFAULT NULL::boolean, p_gio_toi_da_phut integer DEFAULT NULL::integer, p_gio_doi_ngay integer DEFAULT NULL::integer)` → jsonb
- `fn_nt_dht_dong_bo(p_tong_tieu bigint)` → jsonb
- `fn_nt_luu_doc()` → jsonb
- `fn_nt_luu_ghi(p_state jsonb, p_cap_nhat timestamp with time zone DEFAULT NULL::timestamp with time zone)` → jsonb
- `fn_nt_nhip()` → jsonb
- `fn_nt_tang_toc_de(p_muc_tieu text, p_mon text DEFAULT NULL::text)` → jsonb
- `fn_nt_tang_toc_nop(p_de_id uuid, p_chon integer[])` → jsonb
- `fn_nt_viec_ve_toi(p_sau bigint DEFAULT 0)` → jsonb
- `fn_nt_xu_dong_bo(p_thang_k integer, p_ra integer)` → jsonb
- `fn_ontap_diem_dang(p_lop uuid, p_mon text, p_ma_dangs text[])` → TABLE(ma_dang text, ten_dang text, dat integer, can_luyen integer, yeu integer, total integer, score numeric)
- `fn_onthi_bao_dong_ds(p_dot uuid DEFAULT NULL::uuid, p_trang_thai text DEFAULT NULL::text)` → jsonb
- `fn_onthi_bao_dong_luu(p_buoi uuid, p_hs uuid, p_noi_dung text)` → void
- `fn_onthi_bao_dong_xu_ly(p_id uuid, p_da_xu_ly boolean, p_ghi_chu text DEFAULT NULL::text)` → void
- `fn_onthi_ca_ds(p_dot uuid)` → jsonb
- `fn_onthi_ca_hoan_tat(p_buoi uuid)` → jsonb
- `fn_onthi_ca_huy(p_buoi uuid, p_ly_do text DEFAULT NULL::text)` → void
- `fn_onthi_ca_luu(p_id uuid, p_dot uuid, p_ngay date, p_bat_dau time without time zone, p_ket_thuc time without time zone, p_phong text, p_ta uuid)` → uuid
- `fn_onthi_diem_danh(p_buoi uuid, p_hs uuid, p_tt text)` → void
- `fn_onthi_doi_ca(p_hs uuid, p_tu_buoi uuid, p_den_buoi uuid)` → void
- `fn_onthi_dot_ds()` → jsonb
- `fn_onthi_dot_luu(p_id uuid, p_ten text, p_loai text, p_hoc_ky integer, p_khoi text[], p_tu date, p_den date, p_ghi_chu text DEFAULT NULL::text)` → uuid
- `fn_onthi_go_hs(p_buoi uuid, p_hs uuid)` → void
- `fn_onthi_hs_tim(p_dot uuid, p_q text, p_limit integer DEFAULT 30, p_moi_khoi boolean DEFAULT false)` → jsonb
- `fn_onthi_them_hs(p_buoi uuid, p_hs uuid[] DEFAULT '{}'::uuid[], p_ma text[] DEFAULT NULL::text[])` → jsonb
- `fn_onthi_them_tai_cho(p_buoi uuid, p_hs uuid)` → void
- `fn_onthi_thong_ke(p_dot uuid, p_khoi text DEFAULT NULL::text)` → jsonb
- `fn_onthi_thong_ke_ds(p_dot uuid, p_khoi text DEFAULT NULL::text, p_nhom text DEFAULT 'chua_di'::text)` → jsonb
- `fn_onthi_viec_cua_toi()` → jsonb
- `fn_ops_cho_duyet(p_tu date, p_den date)` → TABLE(loai text, ngay date, tkb_id uuid, phong text, luot text, ten_viec text, ca text, nhan_su_ten text, anh_url text, dong_at timestamp with time zone, han timestamp with time zone, tre_phut integer, chat_luong numeric)
- `fn_ops_dashboard(p_ym text)` → jsonb
- `fn_ops_duyet_ngay(p_ngay date, p_items jsonb)` → integer
- `fn_ops_la_nguoi_duyet()` → boolean
- `fn_ops_viec_nhom_thang(p_tu date, p_den date, p_tat_ca boolean DEFAULT false)` → TABLE(nhan_su_id uuid, ten_viec text, ngay date, tab text, kq_raw text, so_dat integer, so_tong integer, han timestamp with time zone, ref_key text)
- `fn_ops_viec_thang(p_tu date, p_den date)` → TABLE(nhan_su_id uuid, ho_ten text, an_xep_hang boolean, ten_viec text, ngay date, tab text, kq text, ly_do text)
- `fn_order_phan_hoi(p_order uuid, p_trang_thai text, p_ghi_chu text DEFAULT NULL::text)` → void
- `fn_order_tao(p_nguoi_nhan uuid, p_noi_dung text, p_han date DEFAULT NULL::date)` → uuid
- `fn_pham_vi_cua_toi()` → TABLE(mon text, khoi text, vai text)
- `fn_phien_anh_don()` → integer
- `fn_phien_anh_gan(p_phien uuid, p_ts jsonb)` → jsonb
- `fn_phien_bd_doc(p_phien uuid, p_loai text, p_id text)` → jsonb
- `fn_phien_bd_ghi(p_phien uuid, p_viec text, p_ts jsonb)` → jsonb
- `fn_phien_bd_thay_doi(p_phien uuid, p_tu timestamp with time zone DEFAULT NULL::timestamp with time zone)` → jsonb
- `fn_phien_bd_xem(p_phien uuid)` → jsonb
- `fn_phien_bot_nhan(p_phien uuid)` → jsonb
- `fn_phien_bot_nhat_mo_coi(p_phut integer)` → integer
- `fn_phien_bot_tra(p_ids bigint[], p_loi text, p_tinh_lan boolean, p_toi_da integer DEFAULT 2)` → void
- `fn_phien_chat_vao_kho(p_phien uuid, p_ds jsonb, p_duyet boolean DEFAULT false)` → jsonb
- `fn_phien_dong(p_phien uuid)` → text
- `fn_phien_ds(p_gioi_han integer DEFAULT 100)` → jsonb
- `fn_phien_gui(p_phien uuid, p_noi_dung text, p_anh jsonb DEFAULT '[]'::jsonb)` → bigint
- `fn_phien_gui(p_phien uuid, p_noi_dung text, p_anh jsonb, p_tep jsonb)` → bigint
- `fn_phien_hh_bai(p_phien uuid, p_viec text, p_ts jsonb)` → jsonb
- `fn_phien_hh_xem(p_phien uuid)` → jsonb
- `fn_phien_hinh_goi(p_phien uuid, p_ham text, p_args jsonb DEFAULT '{}'::jsonb)` → jsonb
- `fn_phien_kho_anh(p_phien uuid, p_ma_cau text, p_url text, p_o text DEFAULT 'ca_hai'::text)` → jsonb
- `fn_phien_kho_chuyen(p_phien uuid, p_ds jsonb)` → jsonb
- `fn_phien_kho_dang(p_phien uuid, p_dang_bai text, p_limit integer DEFAULT 30, p_offset integer DEFAULT 0)` → jsonb
- `fn_phien_kho_duyet(p_phien uuid, p_ts jsonb)` → jsonb
- `fn_phien_kho_hang(p_phien uuid, p_hang text, p_limit integer DEFAULT 20, p_offset integer DEFAULT 0)` → jsonb
- `fn_phien_kho_phan(p_phien uuid, p_ds jsonb)` → jsonb
- `fn_phien_kho_rac(p_phien uuid, p_ds jsonb)` → jsonb
- `fn_phien_kho_sua_cau(p_phien uuid, p_ds jsonb)` → jsonb
- `fn_phien_kho_them(p_phien uuid, p_ds jsonb)` → jsonb
- `fn_phien_kho_tong(p_phien uuid)` → jsonb
- `fn_phien_lt_ghi(p_phien uuid, p_ts jsonb)` → jsonb
- `fn_phien_mo(p_loai text, p_mon text, p_khoi text, p_tieu_de text DEFAULT NULL::text)` → uuid
- `fn_phien_mo_lai(p_phien uuid)` → void
- `fn_phien_pham_vi()` → jsonb
- `fn_phien_phieu_ds(p_chi_cho boolean DEFAULT false, p_gioi_han integer DEFAULT 50)` → jsonb
- `fn_phien_phieu_duyet(p_id bigint, p_duyet boolean, p_ghi_chu text DEFAULT NULL::text)` → jsonb
- `fn_phien_phieu_gui(p_phien uuid, p_ts jsonb)` → jsonb
- `fn_phien_phieu_huy(p_phien uuid, p_id bigint)` → jsonb
- `fn_phien_phieu_thu(p_id bigint)` → jsonb
- `fn_phien_tam_dung()` → boolean
- `fn_phien_tep_ds(p_phien uuid)` → TABLE(id bigint, tin_id bigint, thu_tu smallint, ten text, mime text, kich_thuoc integer)
- `fn_phien_tep_lay(p_id bigint)` → jsonb
- `fn_phong_cap_duoi()` → TABLE(nhan_su_id uuid, ho_ten text, anh_url text, khoi text[], hieu_suat numeric, hieu_suat_du boolean, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `fn_phong_cap_duoi_chi_tiet(p_ns uuid)` → jsonb
- `fn_phong_cap_duoi_chi_tiet_pv(p_ns uuid, p_tk uuid DEFAULT NULL::uuid, p_mon text DEFAULT NULL::text, p_khoi text DEFAULT NULL::text)` → jsonb
- `fn_phong_cap_duoi_cua(p_tk uuid)` → TABLE(nhan_su_id uuid, ho_ten text, anh_url text, khoi text[], hieu_suat numeric, hieu_suat_du boolean, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `fn_phong_cap_duoi_o(p_mon text, p_khoi text)` → TABLE(nhan_su_id uuid, ho_ten text, anh_url text, khoi text[], hieu_suat numeric, hieu_suat_du boolean, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `fn_phong_che_do()` → text
- `fn_phong_ghe_gd()` → TABLE(khoa text, vai text, nhan_su_id uuid, ho_ten text, anh_url text, mon text, so_ghe integer, so_ta integer, hieu_suat numeric, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `fn_phong_ghe_tbm()` → TABLE(khoa text, nhan_su_id uuid, ho_ten text, anh_url text, o text[], mon text, khoi text, so_ta integer, so_ta_co_hs integer, hieu_suat numeric, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `fn_phong_ghe_tbm_mon(p_mon text)` → TABLE(khoa text, nhan_su_id uuid, ho_ten text, anh_url text, o text[], mon text, khoi text, so_ta integer, so_ta_co_hs integer, hieu_suat numeric, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `fn_phong_hoi_danh_muc()` → jsonb
- `fn_phong_hoi_goi(p_cong_cu text, p_tham_so jsonb DEFAULT '{}'::jsonb)` → jsonb
- `fn_phong_kiem_trung(p_phong text, p_ngay date, p_gio_bd time without time zone, p_gio_kt time without time zone, p_bo_qua text DEFAULT NULL::text)` → TABLE(ngay date, nguon text, phong_ma text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, tieu_de text, phu_trach text, nhan_su_ids uuid[], ref_id text, loai_phat_sinh text, mon text, khoi text, phong_khong_khop_danh_muc boolean)
- `fn_phong_la_gd()` → boolean
- `fn_phong_lich(p_tu date, p_den date)` → TABLE(ngay date, nguon text, phong_ma text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, tieu_de text, phu_trach text, nhan_su_ids uuid[], ref_id text, loai_phat_sinh text, mon text, khoi text, phong_khong_khop_danh_muc boolean)
- `fn_phong_lich_test_ngay(p_ngay date)` → TABLE(khung_id uuid, ma_phong text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, so_hen integer)
- `fn_phong_mon_tbm()` → text[]
- `fn_phong_so_luc()` → timestamp with time zone
- `fn_phong_truong_khoi()` → TABLE(nhan_su_id uuid, ho_ten text, anh_url text, o text[], so_ta integer, so_ta_co_hs integer, hieu_suat numeric, viec_tuan integer, dang_lam integer, da_xong integer, tre_han integer, qua_han integer, gay_thang integer)
- `fn_plan_dat_order(p_plan uuid, p_nguoi_nhan uuid, p_han date DEFAULT NULL::date)` → uuid
- `fn_plan_giao_task(p_plan uuid, p_nguoi_lam uuid, p_han date)` → uuid
- `fn_pt_push_danh_sach(p_secret text, p_app text DEFAULT 'pt'::text)` → TABLE(id uuid, endpoint text, p256dh text, auth text, nhan_su_id uuid)
- `fn_pt_push_dem(p_secret text)` → TABLE(nhan_su_id uuid, so_viec integer)
- `fn_pt_push_dem_1(p_secret text, p_ns uuid)` → integer
- `fn_pt_push_ghi_ket_qua(p_secret text, p_ket_qua jsonb)` → integer
- `fn_qlcl_dang_yeu_hs(p_mon text, p_khoi text)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, lop_id uuid, ten_lop text, so_dang_yeu integer, dang jsonb, tinh_at timestamp with time zone, so_dang_dau_tuan integer, so_ca_nhe_tuan integer, co_case_yeu boolean, dang_theo_doi boolean, theo_doi_nguon text)
- `fn_qlcl_de_xuat_yeu(p_hs uuid, p_mon text, p_ghi_chu text)` → uuid
- `fn_qlcl_dong_chay(p_mon text, p_khoi text)` → jsonb
- `fn_qlcl_duoc_phan_cong()` → boolean
- `fn_qlcl_lam_moi(p_mon text, p_khoi text, p_toi_da integer DEFAULT 10)` → integer
- `fn_qlcl_nhom_yeu()` → TABLE(mon text, khoi text, so_hs integer, so_hs_yeu integer, so_nhom_yeu integer, dau_tuan_nhom_yeu integer, co_anh_dau_tuan boolean, cu_3 integer, cu_2 integer, cu_1 integer, moi_3 integer, moi_2 integer, moi_1 integer, so_nhom_da_go integer)
- `fn_qlcl_phan_cong_luu(p_mon text, p_khoi text, p_vai text, p_nhan_su_id uuid)` → void
- `fn_qlcl_team()` → jsonb
- `fn_qlcl_tong_quan()` → TABLE(mon text, khoi text, vai text, so_hs integer, so_hs_yeu integer, so_dang_yeu integer, so_can_tinh integer, tinh_at timestamp with time zone, dau_tuan_hs_yeu integer, dau_tuan_dang_yeu integer)
- `fn_rank_diem_mt(p_hs uuid, p_lop_ids uuid[], p_mon text, p_ym text)` → TABLE(rank_now integer, rank_total integer)
- `fn_rank_diem_mt_lop(p_lop uuid, p_mon text, p_ym text)` → TABLE(hoc_sinh_id uuid, tb numeric, rank_now integer, rank_total integer)
- `fn_rank_dua_thang(p_mon text, p_khoi text, p_ym text)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, ten_lop text, diem_thang integer, hang integer, so_em_co_diem integer, et integer, btvn integer, mt integer, thu_thach integer)
- `fn_rank_mua(p_mon text, p_khoi text DEFAULT NULL::text, p_ngay date DEFAULT NULL::date)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, lop_id uuid, ten_lop text, khoi text, diem_mua integer, bac smallint, ten_bac text, sao smallint, nguong_bac integer, nguong_sau integer, ghe text, hang_khoi integer, so_em_khoi integer, phong_do numeric)
- `fn_rank_su_kien(p_mon text, p_thang_tu text, p_thang_den text, p_hs uuid[] DEFAULT NULL::uuid[])` → TABLE(hoc_sinh_id uuid, nguon text, thang text, ngay date, diem integer, ref_id uuid)
- `fn_recompute_exp_thang(p_lop_id uuid, p_ym text)` → jsonb
- `fn_shop_doi(p_vat_pham uuid)` → shop_don
- `fn_shop_don_cua_toi()` → SETOF shop_don
- `fn_sk_bat_dau(p_phong uuid, p_game text)` → jsonb
- `fn_sk_checkin(p_su_kien uuid, p_hoc_sinh uuid)` → uuid
- `fn_sk_cho_quay(p_su_kien uuid)` → TABLE(nguoi_choi_id uuid, ten text, so integer, lop text, checkin_at timestamp with time zone)
- `fn_sk_cua_toi()` → TABLE(id uuid, ten text, ngay date, trang_thai text, cau_hinh jsonb, vai text[], la_admin boolean)
- `fn_sk_da_checkin(p_su_kien uuid)` → TABLE(nguoi_choi_id uuid, ten text, so integer, lop text, checkin_at timestamp with time zone, xu_quay integer)
- `fn_sk_dang_ky(p_phong uuid, p_nguoi uuid)` → uuid
- `fn_sk_danh_dau(p_dang_ky uuid, p_hanh_dong text)` → jsonb
- `fn_sk_dieu_chinh(p_nguoi uuid, p_xu integer, p_ghi_chu text)` → integer
- `fn_sk_doi_qua(p_nguoi uuid, p_xu integer, p_ghi_chu text)` → integer
- `fn_sk_huy_luot(p_luot uuid)` → void
- `fn_sk_ket_thuc(p_luot uuid, p_ket_qua jsonb)` → jsonb
- `fn_sk_lich_su_xu(p_nguoi uuid)` → TABLE(id uuid, so_xu integer, nguon text, ghi_chu text, at timestamp with time zone)
- `fn_sk_luu_phong(p_su_kien uuid, p_id uuid, p_ten text, p_ma_hub text, p_hang_doi boolean, p_thu_tu integer)` → uuid
- `fn_sk_luu_su_kien(p_id uuid, p_ten text, p_ngay date, p_cau_hinh jsonb, p_trang_thai text)` → uuid
- `fn_sk_nguoi_choi_bk(p_su_kien uuid, p_hoc_sinh uuid)` → uuid
- `fn_sk_phan_cong_ds(p_su_kien uuid)` → TABLE(nhan_su_id uuid, ho_ten text, email text, vai text[])
- `fn_sk_phan_cong_luu(p_su_kien uuid, p_nhan_su uuid, p_vai text[])` → text[]
- `fn_sk_quay(p_nguoi uuid)` → jsonb
- `fn_sk_quay_gan_day(p_su_kien uuid, p_limit integer DEFAULT 10)` → TABLE(id uuid, ten text, so integer, xu integer, at timestamp with time zone)
- `fn_sk_them_khach(p_su_kien uuid, p_ten text)` → TABLE(id uuid, so integer)
- `fn_sk_tim(p_su_kien uuid, p_q text)` → TABLE(nguoi_choi_id uuid, hoc_sinh_id uuid, ten text, so integer, lop text, la_khach boolean, da_checkin boolean, xu_quay integer, so_du integer, dang_ky_id uuid, dang_ky_trang_thai text, phong_ten text)
- `fn_sk_tim_nhan_su(p_q text)` → TABLE(id uuid, ho_ten text, email text)
- `fn_sk_tong_quan(p_su_kien uuid)` → jsonb
- `fn_sk_tra_xu_van(p_luot uuid, p_van bigint, p_ket_qua jsonb)` → jsonb
- `fn_sk_xu_luot(p_luot uuid)` → jsonb
- `fn_so_tay_cua_cau(p_ma text[])` → TABLE(ma_cau text, so_tay_id uuid, ten text)
- `fn_so_tay_ds(p_mon text DEFAULT NULL::text, p_khoi text DEFAULT NULL::text, p_ma text DEFAULT NULL::text)` → jsonb
- `fn_so_tay_tao(p_ten text, p_mon text, p_khoi text)` → uuid
- `fn_so_tay_them(p_so_tay uuid, p_ma text[], p_phan uuid DEFAULT NULL::uuid, p_muc_moi text DEFAULT NULL::text, p_tu_de uuid DEFAULT NULL::uuid)` → jsonb
- `fn_soan_cum_log()` → trigger
- `fn_soan_touch()` → trigger
- `fn_sua_key_va_cham_lai(p_bai_test_cau_id uuid, p_key jsonb, p_ly_do text)` → jsonb
- `fn_ta_bang_don_gia(p_ngay date DEFAULT NULL::date)` → TABLE(ma text, ten text, si_tu integer, si_den integer, gia_tri numeric, don_vi text, hieu_luc_tu date, dang_hieu_luc boolean, ghi_chu text, nguoi_dat text, dat_at timestamp with time zone)
- `fn_ta_bo_viec(p_id uuid, p_ly_do text DEFAULT 'TA tự bỏ'::text)` → void
- `fn_ta_buoi_thang(p_ns uuid, p_ym text)` → TABLE(buoi_id uuid, ten_lop text, ngay date, gio_bat_dau time without time zone, vang boolean, ly_do text)
- `fn_ta_buoi_thieu_cong(p_tu date, p_den date DEFAULT NULL::date)` → TABLE(loai text, ngay date, lop_id uuid, ten text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, buoi_hoc_id uuid, ca_bo_tro_id uuid, nguoi_phu_trach text)
- `fn_ta_cau_cua_em(p_hoc_sinh uuid, p_buoi uuid DEFAULT NULL::uuid, p_so_ngay integer DEFAULT 0, p_gioi_han integer DEFAULT 40)` → jsonb
- `fn_ta_cham_cong_khai_bu(p_vao timestamp with time zone, p_ra timestamp with time zone, p_co_so text DEFAULT NULL::text)` → uuid
- `fn_ta_cham_cong_nhap_ho(p_ns uuid, p_vao timestamp with time zone, p_ra timestamp with time zone, p_ly_do text)` → uuid
- `fn_ta_cham_cong_ra()` → uuid
- `fn_ta_cham_cong_vao(p_co_so text DEFAULT NULL::text)` → uuid
- `fn_ta_chot_gio(p_id uuid, p_vao timestamp with time zone, p_ra timestamp with time zone)` → void
- `fn_ta_chot_gio_theo_viec(p_id uuid)` → jsonb
- `fn_ta_chot_ky(p_ky date, p_ghi_chu text DEFAULT ''::text)` → integer
- `fn_ta_cong_cua_toi(p_tu date, p_den date DEFAULT NULL::date)` → TABLE(loai_dong text, id uuid, cham_cong_id uuid, nhan_su_id uuid, ho_ten text, ngay date, vao_at timestamp with time zone, ra_at timestamp with time zone, vao_chot timestamp with time zone, ra_chot timestamp with time zone, quen_ra boolean, khai_bu boolean, nguon text, loai_viec text, ten_loai text, lop_id uuid, ten_lop text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, hoc_sinh text, ghi_chu text, khop boolean, co text[], lam_ho text, duyet text, ly_do_duyet text)
- `fn_ta_cong_duoc_duyet(p_tu date, p_den date DEFAULT NULL::date)` → uuid[]
- `fn_ta_cong_lich_su(p_id uuid)` → TABLE(luc timestamp with time zone, nguoi text, viec text, chi_tiet text)
- `fn_ta_cong_nguoi_duyet(p_tu date, p_den date DEFAULT NULL::date)` → TABLE(id uuid, nguoi text, luc timestamp with time zone)
- `fn_ta_cong_si_so(p_tu date, p_den date DEFAULT NULL::date)` → TABLE(viec_id uuid, hen integer, co_mat integer, vang integer, chua_dd integer, ten_vang text)
- `fn_ta_cong_thang(p_ns uuid, p_ky date)` → TABLE(id uuid, ngay date, loai_viec text, ten_loai text, ten_lop text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, gio numeric, hoc_sinh text, ghi_chu text, nguon text, trang_thai text, ly_do_duyet text)
- `fn_ta_dashboard(p_ym text)` → jsonb
- `fn_ta_dat_don_gia(p_ma text, p_gia numeric, p_hieu_luc_tu date, p_ten text DEFAULT NULL::text, p_si_tu integer DEFAULT NULL::integer, p_si_den integer DEFAULT NULL::integer, p_ghi_chu text DEFAULT ''::text)` → uuid
- `fn_ta_doi_chieu(p_tu date, p_den date DEFAULT NULL::date)` → TABLE(loai_dong text, id uuid, cham_cong_id uuid, nhan_su_id uuid, ho_ten text, ngay date, vao_at timestamp with time zone, ra_at timestamp with time zone, vao_chot timestamp with time zone, ra_chot timestamp with time zone, quen_ra boolean, khai_bu boolean, nguon text, loai_viec text, ten_loai text, lop_id uuid, ten_lop text, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, hoc_sinh text, ghi_chu text, khop boolean, co text[], lam_ho text, duyet text, ly_do_duyet text)
- `fn_ta_don_gia_ds(p_ngay date DEFAULT NULL::date)` → TABLE(id uuid, ma text, ten text, si_tu integer, si_den integer, gia_tri numeric, don_vi text, hieu_luc_tu date, dang_hieu_luc boolean, ghi_chu text, nguoi_dat text, dat_at timestamp with time zone, khoa_ky date)
- `fn_ta_duyet_cong(p_ca uuid[], p_viec uuid[], p_ket_qua text, p_ly_do text DEFAULT NULL::text)` → integer
- `fn_ta_hom_nay(p_at timestamp with time zone DEFAULT now())` → TABLE(nguon text, loai_viec text, lop_id uuid, ten_lop text, buoi_hoc_id uuid, ca_bo_tro_id uuid, gio_bat_dau time without time zone, gio_ket_thuc time without time zone, dang_dien_ra boolean, da_khai boolean)
- `fn_ta_huy_ca(p_id uuid, p_ly_do text DEFAULT 'TA tự huỷ'::text)` → integer
- `fn_ta_khai_bu_cho_phep()` → TABLE(tu date, den date, han timestamp with time zone, ghi_chu text)
- `fn_ta_khai_viec(p_loai text, p_ngay date, p_lop uuid DEFAULT NULL::uuid, p_buoi uuid DEFAULT NULL::uuid, p_ca uuid DEFAULT NULL::uuid, p_bat time without time zone DEFAULT NULL::time without time zone, p_ket time without time zone DEFAULT NULL::time without time zone, p_hs text DEFAULT NULL::text, p_ghi_chu text DEFAULT ''::text)` → uuid
- `fn_ta_ky_thong_so(p_ky date, p_lan integer DEFAULT NULL::integer)` → jsonb
- `fn_ta_ky_trang_thai(p_ky date)` → jsonb
- `fn_ta_loai_viec_ds()` → TABLE(ma text, ten text, co_che text, dac_thu boolean, nhom text, tinh_vao text, don_vi text, can_lop boolean, can_hs boolean, thu_tu smallint, active boolean, ghi_chu text, gia_tri numeric, gia_hieu_luc_tu date, gia_id uuid, gia_khoa_ky date, so_viec bigint)
- `fn_ta_loai_viec_dung(p_ma text, p_active boolean)` → void
- `fn_ta_loai_viec_luu(p_ma text, p_ten text, p_co_che text, p_don_vi text, p_can_lop boolean, p_can_hs boolean, p_ghi_chu text DEFAULT ''::text, p_gia numeric DEFAULT NULL::numeric, p_gia_tu date DEFAULT NULL::date)` → text
- `fn_ta_luong_ky(p_ky date, p_ns uuid DEFAULT NULL::uuid)` → TABLE(nhan_su_id uuid, ho_ten text, package_lop numeric, bo_tro_gio numeric, bo_tro_tien numeric, ngoai_package numeric, gross numeric, tien_phat numeric, net numeric, chi_tiet jsonb, da_chot boolean, lan integer, chot_at timestamp with time zone)
- `fn_ta_luong_ky_tong(p_ky date)` → TABLE(so_ta integer, package_lop numeric, bo_tro_tien numeric, ngoai_package numeric, gross numeric, tien_phat numeric, net numeric, da_chot boolean, tinh_luc timestamp with time zone)
- `fn_ta_luong_lop_dat(p_lop uuid, p_muc numeric, p_tu date, p_ghi_chu text DEFAULT ''::text)` → uuid
- `fn_ta_luong_lop_ds(p_ky date)` → TABLE(lop_id uuid, ten_lop text, mon text, trang_thai text, si_tb numeric, bac_si_so numeric, muc_id uuid, muc numeric, hieu_luc_tu date, ghi_chu text, nguoi_dat text, dat_at timestamp with time zone, khoa_ky date, lich_su jsonb)
- `fn_ta_luong_lop_xoa(p_id uuid, p_ly_do text)` → void
- `fn_ta_luong_thang(p_ky date, p_ns uuid DEFAULT NULL::uuid)` → TABLE(nhan_su_id uuid, ho_ten text, package_lop numeric, bo_tro_gio numeric, bo_tro_tien numeric, ngoai_package numeric, gross numeric, tien_phat numeric, net numeric, chi_tiet jsonb)
- `fn_ta_mo_lai_ky(p_ky date, p_ly_do text)` → void
- `fn_ta_nhap_ho_viec(p_ns uuid, p_loai text, p_ngay date, p_lop uuid DEFAULT NULL::uuid, p_buoi uuid DEFAULT NULL::uuid, p_ca uuid DEFAULT NULL::uuid, p_bat time without time zone DEFAULT NULL::time without time zone, p_ket time without time zone DEFAULT NULL::time without time zone, p_hs text DEFAULT NULL::text, p_ly_do text DEFAULT ''::text)` → uuid
- `fn_ta_push_dem(p_secret text)` → TABLE(nhan_su_id uuid, so_viec integer)
- `fn_ta_push_dem_1(p_secret text, p_ns uuid)` → integer
- `fn_ta_sua_ca(p_id uuid, p_vao timestamp with time zone, p_ra timestamp with time zone)` → void
- `fn_ta_sua_don_gia(p_id uuid, p_gia numeric, p_hieu_luc_tu date, p_ten text DEFAULT NULL::text, p_ghi_chu text DEFAULT NULL::text)` → void
- `fn_ta_sua_viec(p_id uuid, p_loai text, p_lop uuid DEFAULT NULL::uuid, p_bat time without time zone DEFAULT NULL::time without time zone, p_ket time without time zone DEFAULT NULL::time without time zone, p_hs text DEFAULT NULL::text, p_ghi_chu text DEFAULT ''::text)` → void
- `fn_ta_tien_trinh(p_ym text)` → jsonb
- `fn_ta_viec_thang(p_tu date, p_den date)` → TABLE(nhan_su_id uuid, ho_ten text, an_xep_hang boolean, ten_lop text, ngay date, tab text, kq text, ly_do text)
- `fn_ta_xoa_don_gia(p_id uuid, p_ly_do text)` → void
- `fn_tai_ham_nong(p_gio integer DEFAULT 24, p_gioi_han integer DEFAULT 20)` → TABLE(doi_tuong text, mang text, vai text, luot bigint, giay numeric, tb_ms numeric, dinh_10p_luot bigint, dinh_luc timestamp with time zone)
- `fn_tai_lieu_facets()` → TABLE(loai text, mon text)
- `fn_tai_lieu_tag(p_de uuid)` → jsonb
- `fn_tai_lieu_tag_gan(p_de uuid, p_tag text, p_bat boolean)` → jsonb
- `fn_tai_theo_mang(p_gio integer DEFAULT 24)` → TABLE(mang text, luot bigint, giay numeric, ti_trong_pt numeric, dinh_10p_giay numeric, dinh_luc timestamp with time zone)
- `fn_tai_tin_cho_gui(p_secret text)` → jsonb
- `fn_tai_tin_da_gui(p_secret text, p_chat bigint, p_ids bigint[], p_message_id bigint)` → integer
- `fn_tai_tinh_trang(p_gio integer DEFAULT 24)` → jsonb
- `fn_task_bang()` → TABLE(id uuid, tieu_de text, mo_ta text, trang_thai text, han date, han_goc date, so_lan_gia_han integer, den_han boolean, qua_han boolean, nguoi_lam_id uuid, nguoi_lam_ten text, nguoi_giao_id uuid, nguoi_giao_ten text, tien_do_bao_cao numeric, ket_qua_pct numeric, nhan_xet text, cap_nhat_cuoi_at timestamp with time zone, created_at timestamp with time zone, dong_at timestamp with time zone)
- `fn_task_bang_v2()` → TABLE(id uuid, tieu_de text, mo_ta text, trang_thai text, han date, han_goc date, so_lan_gia_han integer, den_han boolean, qua_han boolean, nguoi_lam_id uuid, nguoi_lam_ten text, nguoi_giao_id uuid, nguoi_giao_ten text, tien_do_bao_cao numeric, ket_qua_pct numeric, nhan_xet text, cap_nhat_cuoi_at timestamp with time zone, created_at timestamp with time zone, dong_at timestamp with time zone, xong_at timestamp with time zone, dung_han boolean, xin_gia_han jsonb)
- `fn_task_bao_xong(p_task uuid, p_ghi_chu text DEFAULT NULL::text)` → void
- `fn_task_cap_duoi()` → TABLE(nhan_su_id uuid, ho_ten text)
- `fn_task_cap_nhat(p_task uuid, p_ghi_chu text, p_pct numeric DEFAULT NULL::numeric)` → void
- `fn_task_duyet(p_task uuid, p_pct numeric, p_nhan_xet text DEFAULT NULL::text)` → void
- `fn_task_gia_han(p_task uuid, p_han_moi date, p_ly_do text, p_co_tre boolean DEFAULT false)` → void
- `fn_task_giao(p_nguoi_lam uuid, p_tieu_de text, p_mo_ta text, p_han date)` → uuid
- `fn_task_huy(p_task uuid, p_ly_do text, p_co_tre boolean DEFAULT false)` → void
- `fn_task_ket_qua_thang(p_ns uuid, p_thang date)` → TABLE(so_task integer, so_duyet integer, ket_qua_tb numeric, so_gia_han integer, so_co_tre integer)
- `fn_task_quyet_gia_han(p_xin uuid, p_dong_y boolean, p_han date DEFAULT NULL::date, p_ghi_chu text DEFAULT NULL::text, p_co_tre boolean DEFAULT false)` → void
- `fn_task_tien_do_team()` → TABLE(so_task integer, so_dang_mo integer, so_da_duyet integer, so_qua_han integer, pct integer)
- `fn_task_xin_gia_han(p_task uuid, p_han_de_xuat date, p_ly_do text)` → uuid
- `fn_test_dau_vao_phieu(p_ca_test_id uuid)` → jsonb
- `fn_test_dau_vao_thong_ke(p_mon text, p_thang text DEFAULT NULL::text, p_khoi text DEFAULT NULL::text)` → TABLE(nhom text, tong integer, dang_test integer, hoan_thanh integer, cho_cham integer, da_cham integer, cho_tra integer, da_tra integer, da_vao_lop integer)
- `fn_tg_ban_tin(p_secret text, p_ngay date DEFAULT NULL::date)` → jsonb
- `fn_tg_ghi_ban_tin(p_secret text, p_ngay date, p_chat bigint, p_ns uuid, p_message_id bigint, p_noi_dung text, p_viec jsonb)` → void
- `fn_tg_lien_ket_cua_toi()` → TABLE(tg_username text, ten_tg text, tu_at timestamp with time zone)
- `fn_tg_ma_lien_ket()` → text
- `fn_tg_nhan(p_secret text, p_update jsonb)` → jsonb
- `fn_tg_viec_ton(p_ngay date DEFAULT NULL::date)` → TABLE(nhan_su_id uuid, ho_ten text, ref_key text, loai text, nhan text, lop_id uuid, ten_lop text, khoi text, mon text, ngay_goc date, han timestamp with time zone, so_luong integer)
- `fn_thanh_tuu_cho_nhan()` → integer
- `fn_thanh_tuu_chot()` → jsonb
- `fn_thanh_tuu_cua_toi()` → jsonb
- `fn_thanh_tuu_nhan(p_ma text, p_bac integer)` → jsonb
- `fn_thanh_tuu_thang(p_mon text, p_ym text, p_hs uuid[] DEFAULT NULL::uuid[])` → TABLE(hoc_sinh_id uuid, thanh_tuu_key text, ket_qua text)
- `fn_the_gioi_an_binh_luan(p_id uuid, p_an boolean)` → jsonb
- `fn_the_gioi_an_khen(p_khen uuid, p_an boolean)` → void
- `fn_the_gioi_an_tin(p_khoa text, p_an boolean)` → void
- `fn_the_gioi_binh_luan(p_khoa text, p_ma text)` → jsonb
- `fn_the_gioi_binh_luan_chu(p_khoa text, p_noi_dung text)` → jsonb
- `fn_the_gioi_cai_dat(p_hien text)` → void
- `fn_the_gioi_chi_tiet(p_khoa text)` → jsonb
- `fn_the_gioi_cho_khoe()` → jsonb
- `fn_the_gioi_go_binh_luan(p_id uuid)` → jsonb
- `fn_the_gioi_go_khoe(p_khoa text)` → void
- `fn_the_gioi_home()` → jsonb
- `fn_the_gioi_kenh(p_kenh text)` → jsonb
- `fn_the_gioi_khen(p_khoa text, p_icon text, p_cau text)` → jsonb
- `fn_the_gioi_khoe(p_khoa text, p_cau text)` → jsonb
- `fn_the_gioi_tha(p_khoa text, p_icon text)` → jsonb
- `fn_the_gioi_thay_co_khen(p_khoa text)` → void
- `fn_theodoi_bang_lam_bai(p_tu date, p_den date, p_lop_ids uuid[] DEFAULT NULL::uuid[], p_hoc_sinh_ids uuid[] DEFAULT NULL::uuid[])` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, khoi text, lop_id uuid, ten_lop text, ngay date, so_cau integer, so_dung integer, so_sai integer, thoi_gian_giay integer)
- `fn_thu_cua_ngay(p_ngay date)` → smallint
- `fn_thu_thach_sinh_tu_dong(p_mon text)` → jsonb
- `fn_tich_luy(p_ym text)` → jsonb
- `fn_tich_luy_chot_thang(p_ky date)` → integer
- `fn_tinh_nang_dat(p_ma text, p_mo_tu date)` → void
- `fn_tinh_nang_ds()` → jsonb
- `fn_tinh_nang_lop_dat(p_ma text, p_lop_id uuid, p_mo boolean)` → void
- `fn_tkb_kiem_trung(p_lop uuid, p_thu integer, p_gio_bd time without time zone, p_gio_kt time without time zone, p_phong text, p_tu date DEFAULT NULL::date, p_bo_qua uuid DEFAULT NULL::uuid)` → jsonb
- `fn_tkb_luu(p_id uuid, p_lop uuid, p_thu integer, p_gio_bd time without time zone, p_gio_kt time without time zone, p_phong text, p_hieu_luc_tu date, p_chap_nhan boolean DEFAULT false)` → jsonb
- `fn_tl_bdm_bo_phan_lui(p_phan uuid)` → void
- `fn_tl_bdm_btvn_khung(p_tai_lieu uuid)` → jsonb
- `fn_tl_bdm_btvn_xep_chong(p_master uuid, p_buoi uuid, p_lop uuid, p_ngay date, p_ti_le integer[] DEFAULT ARRAY[5, 3, 2])` → jsonb
- `fn_tl_bdm_cau(p_nhom text)` → jsonb
- `fn_tl_bdm_cay_chon(p_khoi text, p_nhanh text DEFAULT 'toan'::text)` → jsonb
- `fn_tl_bdm_chuyen_luu_tru(p_cu uuid)` → jsonb
- `fn_tl_bdm_copy_buoi(p_buoi_nguon uuid, p_tai_lieu_dich uuid, p_ten_moi text DEFAULT NULL::text)` → TABLE(buoi_moi_id uuid, so_phan integer, so_cau integer)
- `fn_tl_bdm_dat_buoi(p_tai_lieu uuid, p_buoi uuid, p_chon jsonb, p_so_luyen jsonb DEFAULT '{"_tong": 2, "tu_luan": 1, "trac_nghiem": 1}'::jsonb, p_so_luyen_nhom jsonb DEFAULT '{"_tong": 6, "tu_luan": 1, "trac_nghiem": 3, "tra_loi_ngan": 2}'::jsonb, p_so_btvn jsonb DEFAULT '{"_tong": 4, "tu_luan": 1, "trac_nghiem": 2, "tra_loi_ngan": 1}'::jsonb)` → jsonb
- `fn_tl_bdm_dat_cau(p_phan uuid, p_ma_caus text[])` → void
- `fn_tl_bdm_dat_cau_lui(p_tai_lieu uuid, p_buoi uuid, p_lui_buoi uuid, p_nhom text, p_ma_caus text[])` → void
- `fn_tl_bdm_et_de_xuat(p_lop uuid, p_ngay date)` → jsonb
- `fn_tl_bdm_et_ma_de(p_khoi text, p_base jsonb)` → jsonb
- `fn_tl_bdm_et_vi_tri(p_khoi text, p_ma text[])` → TABLE(ma_cau text, dang_bai_id text, nhom_id text)
- `fn_tl_bdm_goi_y(p_nhom text, p_dang_bai text[], p_so jsonb, p_tru text[] DEFAULT '{}'::text[])` → text[]
- `fn_tl_bdm_goi_y_uu(p_nhom text, p_dang_bai text[], p_so jsonb, p_tru text[], p_test boolean, p_lop uuid)` → text[]
- `fn_tl_bdm_lui_goi_y(p_tai_lieu uuid, p_buoi uuid, p_lui_buoi uuid, p_nhom text, p_so jsonb DEFAULT NULL::jsonb)` → text[]
- `fn_tl_bdm_lui_goi_y_buoi(p_tai_lieu uuid, p_buoi uuid)` → integer
- `fn_tl_bdm_noi_dung(p_tai_lieu uuid, p_buoi uuid DEFAULT NULL::uuid)` → jsonb
- `fn_tl_bdm_on_tap_ung_vien(p_master uuid, p_buoi uuid)` → jsonb
- `fn_tl_bdm_trich_btvn(p_master uuid, p_buoi uuid, p_den uuid, p_tieu_de text, p_phieu jsonb)` → void
- `fn_tl_bdm_trich_buoi(p_master uuid, p_buoi uuid, p_den uuid, p_loai text, p_tieu_de text, p_on_tap jsonb DEFAULT '[]'::jsonb)` → void
- `fn_tl_hh_cau(p_bai text)` → jsonb
- `fn_tl_hh_cay_chon(p_khoi text)` → jsonb
- `fn_tl_hh_dat_bai(p_tai_lieu uuid, p_buoi uuid, p_bai text[], p_so_luyen integer DEFAULT 4, p_so_btvn integer DEFAULT 4)` → jsonb
- `fn_tl_hh_dat_cau(p_phan uuid, p_ma_caus text[])` → void
- `fn_tl_hh_goi_y(p_phan uuid, p_n integer)` → text[]
- `fn_tl_hh_goi_y_bai(p_bai text, p_n integer, p_tru text[] DEFAULT '{}'::text[])` → text[]
- `fn_tl_hh_goi_y_bai_uu(p_bai text, p_n integer, p_tru text[], p_test boolean, p_lop uuid)` → text[]
- `fn_tl_hinh_trich_buoi(p_master uuid, p_buoi uuid, p_den uuid, p_loai text, p_tieu_de text, p_on_tap jsonb DEFAULT '[]'::jsonb)` → void
- `fn_tl_hl_dat_bai(p_phan uuid, p_ma_bai text[])` → void
- `fn_tl_hl_dat_btvn(p_tai_lieu uuid, p_buoi uuid, p_mo_hinh uuid, p_ma_bai text[])` → void
- `fn_tl_hl_dat_mo_hinh(p_tai_lieu uuid, p_buoi uuid, p_mo_hinh uuid[])` → jsonb
- `fn_tl_hl_noi_dung(p_tai_lieu uuid, p_buoi uuid DEFAULT NULL::uuid)` → jsonb
- `fn_tl_hl_them_khoi_khac(p_tai_lieu uuid, p_buoi uuid)` → uuid
- `fn_tl_nguon_cau(p_tai_lieu uuid)` → TABLE(ma_cau text, nguon text)
- `fn_tl_nhan_ban_giao_trinh(p_nguon uuid, p_lop_dich uuid, p_buoi uuid[] DEFAULT NULL::uuid[], p_hoc_chung boolean DEFAULT false, p_mo_ta text DEFAULT NULL::text)` → jsonb
- `fn_tl_nhan_ban_xem(p_nguon uuid)` → jsonb
- `fn_tl_vb_ghi(p_buoi uuid, p_phan uuid, p_tieu_de text, p_noi_dung text)` → jsonb
- `fn_tl_vb_xep(p_buoi uuid, p_ids uuid[])` → void
- `fn_tl_vb_xoa(p_phan uuid)` → void
- `fn_tln_check(p_user text, p_key text)` → boolean
- `fn_tln_normalize(p_val text)` → text
- `fn_tong_quan_hs(p_hs uuid, p_mon text, p_ym text DEFAULT NULL::text)` → jsonb
- `fn_traogiai_actor()` → uuid
- `fn_traogiai_bo_xac_nhan(p_id uuid)` → void
- `fn_traogiai_chot_giai(p_ym text, p_lop uuid, p_loai text)` → void
- `fn_traogiai_chot_thang(p_ym text)` → integer
- `fn_traogiai_dat_slot(p_ym text, p_lop uuid, p_xuat_sac integer, p_tien_bo integer, p_cham_chi integer)` → void
- `fn_traogiai_doi_nguoi(p_id uuid, p_hs_moi uuid)` → uuid
- `fn_traogiai_giai_da_chot(p_lop uuid, p_thang date, p_loai text)` → boolean
- `fn_traogiai_giai_dang_xet(p_lop uuid, p_thang date)` → text
- `fn_traogiai_hoan_thanh_lop(p_ym text, p_lop uuid)` → void
- `fn_traogiai_kiem_khoa(p_lop uuid, p_thang date)` → void
- `fn_traogiai_mo_lai_giai(p_ym text, p_lop uuid, p_loai text)` → void
- `fn_traogiai_mo_lai_lop(p_ym text, p_lop uuid)` → void
- `fn_traogiai_slot_max(p_lop uuid, p_thang date, p_loai text)` → integer
- `fn_traogiai_thang(p_ym text, p_khoi text DEFAULT NULL::text)` → jsonb
- `fn_traogiai_tong_slot(p_lop uuid, p_thang date)` → integer
- `fn_traogiai_xac_nhan(p_ym text, p_lop uuid, p_hs uuid, p_loai text)` → uuid
- `fn_traogiai_xs_khoi(p_ym text, p_khoi text DEFAULT NULL::text)` → jsonb
- `fn_traogiai_xs_khoi_bo(p_ym text, p_mon text, p_khoi text)` → void
- `fn_traogiai_xs_khoi_chon(p_ym text, p_giai_thuong uuid)` → void
- `fn_troly_bao_cao(p_den date DEFAULT NULL::date, p_so_ngay integer DEFAULT 14)` → jsonb
- `fn_troly_bao_cao_lay(p_so_ngay integer DEFAULT 14, p_tinh_lai boolean DEFAULT false)` → jsonb
- `fn_troly_ca_nhan_lay(p_so_ngay integer DEFAULT 14)` → jsonb
- `fn_troly_ca_nhan_tuan()` → jsonb
- `fn_troly_danh_muc()` → jsonb
- `fn_troly_goi(p_cong_cu text, p_tham_so jsonb DEFAULT '{}'::jsonb)` → jsonb
- `fn_troly_o_lay(p_so_ngay integer, p_mon text, p_khoi text)` → jsonb
- `fn_troly_phong_lay(p_so_ngay integer DEFAULT 14)` → jsonb
- `fn_troly_tuan(p_tuan date)` → jsonb
- `fn_troly_tuan_lay(p_tuan date DEFAULT NULL::date, p_tinh_lai boolean DEFAULT false)` → jsonb
- `fn_troly_tuan_tu_dong(p_secret text, p_app text DEFAULT 'pt'::text)` → jsonb
- `fn_ts_dang_ky_test_nhap(p jsonb, p_kenh text)` → jsonb
- `fn_ts_dang_ky_test_web(p jsonb, p_ip text DEFAULT NULL::text)` → jsonb
- `fn_ts_dk_form(p_so_ngay integer DEFAULT 14, p_som_phut integer DEFAULT 60)` → jsonb
- `fn_ts_hen_cua_ung_vien(p_ung_vien uuid)` → jsonb
- `fn_ts_hen_doi_lich(p_id uuid, p_khung uuid, p_ngay date, p_gio time without time zone)` → jsonb
- `fn_ts_hen_huy(p_id uuid, p_ly_do text)` → void
- `fn_ts_khung_trung_phong(p_phong uuid, p_thu integer, p_tu time without time zone, p_den time without time zone, p_bo_qua uuid DEFAULT NULL::uuid)` → TABLE(muc text, nguon text, mo_ta text)
- `fn_ts_lich_test_tong_quan(p_tu date DEFAULT NULL::date, p_so_ngay integer DEFAULT 14)` → jsonb
- `fn_tu_luyen_sinh_tu_dong(p_mon text)` → jsonb
- `fn_tu_luyen_so_cau_lam_moi()` → integer
- `fn_tuqua_actor()` → uuid
- `fn_tuqua_doi(p_hoc_sinh_id uuid, p_qua_id uuid, p_so_luong integer DEFAULT 1, p_giao_ngay boolean DEFAULT true)` → TABLE(doi_qua_id uuid, so_du_moi integer)
- `fn_tuqua_doi_giao(p_doi_qua_id uuid)` → void
- `fn_tuqua_doi_huy(p_doi_qua_id uuid, p_ly_do text)` → TABLE(so_du_moi integer)
- `fn_tuqua_nhap_huy(p_nhap_id uuid, p_ly_do text DEFAULT NULL::text)` → void
- `fn_tuqua_nhap_tao(p_qua_id uuid, p_so_luong integer, p_ghi_chu text DEFAULT NULL::text)` → TABLE(nhap_id uuid, trang_thai_moi text)
- `fn_tuqua_nhap_xac_nhan(p_nhap_id uuid, p_so_luong_thuc integer DEFAULT NULL::integer)` → TABLE(ton_moi integer)
- `fn_tuqua_order_duyet(p_order_id uuid, p_gia_xu integer)` → TABLE(so_du_moi integer)
- `fn_tuqua_order_giao(p_order_id uuid)` → void
- `fn_tuqua_order_huy(p_order_id uuid, p_ly_do text)` → TABLE(so_du_moi integer)
- `fn_tuqua_order_tao(p_hoc_sinh_id uuid, p_mo_ta text, p_link text DEFAULT NULL::text)` → uuid
- `fn_tuqua_order_tu_choi(p_order_id uuid, p_ly_do text)` → void
- `fn_tuqua_order_ve(p_order_id uuid)` → void
- `fn_tuqua_qua_dang_ban(p_qua_id uuid, p_dang_ban boolean)` → void
- `fn_tuqua_qua_sua(p_qua_id uuid, p_ten text, p_gia_xu integer, p_anh_url text DEFAULT NULL::text, p_mo_ta text DEFAULT NULL::text)` → void
- `fn_tuqua_qua_them(p_ten text, p_gia_xu integer, p_anh_url text DEFAULT NULL::text, p_mo_ta text DEFAULT NULL::text)` → uuid
- `fn_tuqua_so_du(p_hoc_sinh_id uuid)` → integer
- `fn_tuqua_ton(p_qua_id uuid)` → integer
- `fn_vatly_bdm_cau_chua_gan(p_nhom text, p_chu_de text, p_chuyen_de text, p_limit integer DEFAULT 200, p_offset integer DEFAULT 0)` → jsonb
- `fn_vatly_bdm_cau_chuyen_dang(p_ma_cau text, p_dang_bai text, p_ca_ban_sao boolean DEFAULT true)` → jsonb
- `fn_vatly_bdm_cau_xoa(p_ma_cau text, p_ca_ban_sao boolean DEFAULT false)` → integer
- `fn_vatly_bdm_cay(p_khoi text, p_nhanh text DEFAULT NULL::text)` → jsonb
- `fn_vatly_bdm_chuyen_dang_bai(p_id text, p_nhom_id text, p_thu_tu_dich text[])` → void
- `fn_vatly_bdm_chuyen_nhom(p_id text, p_chu_de_id text, p_chuyen_de_id text, p_thu_tu_dich text[])` → void
- `fn_vatly_bdm_chuyen_o(p_chu_de_cu text, p_chuyen_de_id text, p_chu_de_moi text)` → void
- `fn_vatly_bdm_dang_cu(p_khoi text)` → jsonb
- `fn_vatly_bdm_gan_cau(p_ma_caus text[], p_dang_bai text, p_nguon text DEFAULT 'nguoi'::text)` → integer
- `fn_vatly_bdm_gan_cum(p_ma_cum text, p_dang_bai text)` → void
- `fn_vatly_bdm_gop_chuyen_de(p_tu text, p_vao text)` → void
- `fn_vatly_bdm_ha_nhom(p_id text, p_nhom_dich text)` → text
- `fn_vatly_bdm_kho_cau(p_loai text, p_id text, p_loc text DEFAULT 'tat_ca'::text, p_limit integer DEFAULT 40, p_offset integer DEFAULT 0)` → TABLE(tong bigint, ma_cau text, loai_cau text, noi_dung text, lua_chon jsonb, menh_de jsonb, dap_an text, loi_giai text, anh_de text, anh_dap_an text, da_duyet boolean, kho_chuan boolean, kiem_may text, nguon text, la_goc boolean, nguon_gan text, dang_bai_id text, dang_bai text, ly_do text)
- `fn_vatly_bdm_khop_dem(p_khoi text, p_chu_de text DEFAULT NULL::text, p_nguon text DEFAULT NULL::text)` → jsonb
- `fn_vatly_bdm_khop_dich(p_khoi text)` → jsonb
- `fn_vatly_bdm_khop_hang(p_khoi text, p_hang text, p_limit integer DEFAULT 30, p_offset integer DEFAULT 0, p_chu_de text DEFAULT NULL::text, p_nguon text DEFAULT NULL::text)` → jsonb
- `fn_vatly_bdm_khop_nguon_ds(p_khoi text, p_hang text, p_chu_de text DEFAULT NULL::text)` → TABLE(nguon text, so_cau bigint)
- `fn_vatly_bdm_khop_quyet(p_ma_cau text, p_hanh_dong text, p_dang_bai text DEFAULT NULL::text, p_ly_do text DEFAULT NULL::text)` → jsonb
- `fn_vatly_bdm_nang_dang_bai(p_id text, p_chu_de_id text, p_chuyen_de_id text)` → text
- `fn_vatly_bdm_sap_xep(p_loai text, p_ids text[])` → void
- `fn_vatly_bdm_xoa_chu_de(p_id text)` → jsonb
- `fn_vatly_bdm_xoa_nhom(p_id text)` → jsonb
- `fn_vatly_bdm_xoa_o(p_chu_de text, p_chuyen_de text)` → jsonb
- `fn_vatly_de_xuat_ds(p_khoi text, p_chi_cho boolean DEFAULT true)` → TABLE(id uuid, loai text, khoi text, ma_chuyen_de text, ten_chuyen_de text, ma_dang text, ten_dang text, ten text, mo_ta_ngan text, dang_gan_nhat text, ten_dang_gan_nhat text, ly_do text, lo text, nguon text, created_at timestamp with time zone, cau jsonb, quyet_dinh jsonb)
- `fn_vatly_de_xuat_quyet(p_id uuid, p_hanh_dong text, p_ten text DEFAULT NULL::text, p_mo_ta_ngan text DEFAULT NULL::text, p_ma_dang_dich text DEFAULT NULL::text, p_tra_loi text DEFAULT NULL::text)` → jsonb
- `fn_vatly_de_xuat_tao(p_loai text, p_khoi text, p_ma_chuyen_de text, p_ly_do text, p_ma_cau text[], p_lo text, p_ten text DEFAULT NULL::text, p_mo_ta_ngan text DEFAULT NULL::text, p_ma_dang text DEFAULT NULL::text, p_dang_gan_nhat text DEFAULT NULL::text)` → uuid
- `fn_vatly_de_xuat_tk(p_khoi text)` → TABLE(lo text, loai text, tong integer, cho integer, nhan integer, nhan_co_sua integer, gop integer, bac integer, tra_loi integer)
- `fn_vatly_sinh_ma_dang(p_ma_chuyen_de text)` → text
- `fn_vh_hieu_suat(p_tien_do numeric, p_chat_luong numeric)` → numeric
- `fn_viec_buoi_thuong(p_tu date DEFAULT NULL::date, p_den date DEFAULT NULL::date, p_tat_ca boolean DEFAULT false)` → TABLE(nhan_su_id uuid, buoi_id uuid, lop_id uuid, ten_lop text, ngay date, vai text, tab text, dong_at timestamp with time zone, han timestamp with time zone, et_online boolean, ref_key text)
- `fn_viec_buoi_thuong_lh(p_tu date DEFAULT NULL::date, p_den date DEFAULT NULL::date)` → TABLE(nhan_su_id uuid, buoi_id uuid, lop_id uuid, ten_lop text, ngay date, vai text, tab text, dong_at timestamp with time zone, han timestamp with time zone, et_online boolean, ref_key text)
- `fn_viec_buoi_thuong_lh_nen(p_tu date, p_den date)` → TABLE(nhan_su_id uuid, buoi_id uuid, lop_id uuid, ten_lop text, ngay date, vai text, tab text, dong_at timestamp with time zone, han timestamp with time zone, et_online boolean, ref_key text)
- `fn_viec_buoi_thuong_loc(p_tu date DEFAULT NULL::date, p_den date DEFAULT NULL::date, p_tat_ca boolean DEFAULT false, p_xong_tu timestamp with time zone DEFAULT NULL::timestamp with time zone)` → TABLE(nhan_su_id uuid, buoi_id uuid, lop_id uuid, ten_lop text, ngay date, vai text, tab text, dong_at timestamp with time zone, han timestamp with time zone, et_online boolean, ref_key text)
- `fn_viec_chup_phu_trach(p_tu date DEFAULT NULL::date)` → integer
- `fn_viec_ops_thuong(p_tu date, p_den date, p_tat_ca boolean DEFAULT false)` → TABLE(nhan_su_id uuid, ten_viec text, ngay date, ca text, tab text, dong_at timestamp with time zone, han timestamp with time zone, chat_luong numeric, ref_key text)
- `fn_viec_tien_do(p_ref_keys text[])` → TABLE(ref_key text, han timestamp with time zone, dong_dau timestamp with time zone, dong_cuoi timestamp with time zone, so_mo_lai integer, tre_phut integer)
- `fn_vinh_danh_hs(p_hs uuid, p_mon text, p_ym text)` → jsonb
- `fn_vvhd_tinh()` → trigger
- `fn_xep_chu_bxh(p_loai text, p_bo text, p_ma text, p_ten text, p_top integer DEFAULT 10)` → jsonb
- `fn_xep_chu_da_choi(p_bo text, p_muc text, p_ten text, p_caus text[])` → jsonb
- `fn_xep_chu_ghi(p_bo text, p_muc text, p_cau text, p_ten text, p_luot uuid, p_diem integer, p_ms integer, p_dung boolean, p_man_diem integer, p_man_ms integer, p_man_giai integer, p_man_xong integer)` → jsonb
- `fn_xep_chu_sanh(p_bo text)` → jsonb
- `fn_xephang_chung(p_ym text)` → jsonb
- `fn_xu_dong_bo(p_hoc_sinh_id uuid DEFAULT NULL::uuid, p_thang text DEFAULT NULL::text)` → TABLE(so_dong integer, tong_xu integer)
- `fn_xu_dong_bo_cua_toi()` → TABLE(so_dong integer, tong_xu integer)
- `fn_xu_tong_ket(p_thang text DEFAULT NULL::text, p_hoc_sinh_id uuid DEFAULT NULL::uuid)` → TABLE(hoc_sinh_id uuid, ho_ten text, ma_hs text, khoi text, lop text, trang_thai text, et integer, btvn integer, tren_lop integer, tham_du integer, nhiem_vu integer, vong_quay integer, thanh_tuu integer, nong_trai integer, giai_thuong integer, thay_co_cong integer, thay_co_tru integer, khac integer, tong integer, da_tieu integer, so_du integer)
- `fn_xu_tong_ket_tong(p_thang text DEFAULT NULL::text)` → TABLE(so_hs integer, et integer, btvn integer, tren_lop integer, tham_du integer, nhiem_vu integer, vong_quay integer, thanh_tuu integer, nong_trai integer, giai_thuong integer, thay_co_cong integer, thay_co_tru integer, khac integer, tong integer, da_tieu integer, so_du integer)
- `fn_xu_tu_exp(p_exp integer)` → integer
- `fn_zl_bang(p_ngay integer DEFAULT 14)` → jsonb
- `fn_zl_bo_sot(p_group text, p_msg text)` → void
- `fn_zl_cham(p_id uuid, p_dung boolean)` → void
- `fn_zl_dat_theo_doi(p_group text, p_bat boolean)` → void
- `fn_zl_dat_vai(p_uid text, p_vai text)` → void
- `fn_zl_ghi(p_tin jsonb)` → integer
- `fn_zl_ghi_nhom(p_nhom jsonb)` → void
- `fn_zl_goi_doc(p_group text)` → jsonb
- `fn_zl_luu_luot(p_group text, p_tu bigint, p_den bigint, p_model text, p_kq jsonb)` → integer
- `fn_zl_nhip(p_ma text, p_trang_thai text, p_ghi_chu text DEFAULT NULL::text)` → void
- `fn_zl_thu_hoi(p_group text, p_msg text)` → void
- `fn_zl_tin_nhom(p_group text, p_gioi_han integer DEFAULT 100)` → jsonb
- `fn_zl_viec_doc(p_lang integer DEFAULT 3, p_cho integer DEFAULT 15)` → TABLE(group_id text, so_tin bigint)
- `giai_thuong_check_slot()` → trigger
- `han_nop_bai_test(p_lop uuid, p_ngay date, p_loai text)` → timestamp with time zone
- `hgt_cau_form_tn_kiem()` → trigger
- `hgt_cum_hau_due(goc text)` → TABLE(ma_cum text, do_sau integer)
- `hgt_cum_tien_de_bao_dong(goc text)` → TABLE(ma_cum text, do_sau integer)
- `hgt_dang_hau_due(goc text)` → TABLE(ma_dang text, do_sau integer)
- `hgt_dang_tien_de_bao_dong(goc text)` → TABLE(ma_dang text, do_sau integer)
- `hinh_baitoan_gen_ma()` → trigger
- `hinh_bao_dong_tien_de(goc uuid)` → TABLE(id uuid, do_sau integer)
- `hinh_form_dien_kiem()` → trigger
- `hinh_form_dien_thu_hoi()` → trigger
- `hinh_hoc_cau_form_tn_kiem()` → trigger
- `hinh_mo_hinh_hau_due(goc uuid)` → TABLE(id uuid, do_sau integer)
- `hinh_mo_hinh_neo_chk()` → trigger
- `hinh_mo_hinh_to_tien(nut uuid)` → TABLE(id uuid, do_sau integer)
- `hoahoc_cau_form_tn_kiem()` → trigger
- `hoahoc_cum_hau_due(goc text)` → TABLE(ma_cum text, do_sau integer)
- `hoahoc_cum_tien_de_bao_dong(goc text)` → TABLE(ma_cum text, do_sau integer)
- `hoahoc_dang_hau_due(goc text)` → TABLE(ma_dang text, do_sau integer)
- `hoahoc_dang_tien_de_bao_dong(goc text)` → TABLE(ma_dang text, do_sau integer)
- `hoc_phi_theo_mon_ky(p_ky date)` → jsonb
- `hoi_dap_ds_tai_khoan()` → uuid[]
- `hoi_dap_duoc_dung()` → boolean
- `hs_ca_online_bai(p_buoi uuid)` → jsonb
- `hs_ca_online_cua_toi()` → jsonb
- `hs_cap1_cua_toi()` → boolean
- `hs_cap2_cua_toi()` → boolean
- `hs_cham_tln_ai(p_bai_lam_cau_id uuid)` → jsonb
- `hs_dang_evals(p_mon text, p_nhanh text DEFAULT NULL::text)` → jsonb
- `hs_dang_hoc_tap(p_mon text)` → jsonb
- `hs_dien_tra_loi(p_bai_lam_id uuid, p_bai_test_cau_id uuid, p_dap_an_hs jsonb)` → jsonb
- `hs_doi_anh_dai_dien(p_url text)` → void
- `hs_gioi_tinh_cua_toi()` → text
- `hs_ho_so_cua_toi()` → jsonb
- `hs_khoi_cua_toi()` → text
- `hs_lop_mon_cua_toi()` → TABLE(mon text, ten_lop text)
- `hs_mon_cua_toi()` → text[]
- `hs_mon_hoc_cua_toi()` → TABLE(mon text, ten_lop text, co_kho boolean)
- `hs_mon_rieng_cua_toi()` → TABLE(mon text, co_kho boolean)
- `hs_nghi_tu_roi_lop()` → trigger
- `hs_o_lop(p_lop uuid)` → boolean
- `hs_sotay_cay(p_mon text DEFAULT 'Toán'::text, p_nhanh text DEFAULT NULL::text, p_khoi text DEFAULT NULL::text)` → jsonb
- `hs_sotay_cay_hs(p_mon text DEFAULT NULL::text, p_nhanh text DEFAULT NULL::text)` → jsonb
- `hs_sotay_dang(p_ma_dang text, p_mon text DEFAULT 'Toán'::text, p_nhanh text DEFAULT NULL::text)` → jsonb
- `hs_sotay_muc(p_ma text)` → jsonb
- `hs_sotay_muc_cay(p_mon text, p_khoi text DEFAULT NULL::text)` → jsonb
- `hs_sotay_tim(p_tu_khoa text, p_mon text DEFAULT 'Toán'::text, p_nhanh text DEFAULT NULL::text, p_khoi text DEFAULT NULL::text, p_limit integer DEFAULT 20)` → jsonb
- `hs_sotay_tim_ct(p_tu_khoa text, p_mon text DEFAULT NULL::text, p_khoi text DEFAULT NULL::text, p_limit integer DEFAULT 20)` → jsonb
- `hs_sotay_tim_lt(p_tu_khoa text, p_mon text DEFAULT NULL::text, p_limit integer DEFAULT 20)` → jsonb
- `hs_sotay_tl_ds(p_mon text)` → jsonb
- `hs_sotay_tl_muc(p_muc uuid)` → jsonb
- `hs_vao_ca_online(p_buoi uuid)` → jsonb
- `hs_xep_hang_tu_luyen(p_khoi text)` → jsonb
- `hs_xep_hang_tu_luyen(p_khoi text, p_mon text)` → jsonb
- `htd_co_mo(p_mon text)` → boolean
- `htd_lo_trinh(p_mon text)` → jsonb
- `htd_ly_thuyet(p_mon text, p_ma_dang text)` → jsonb
- `increment_qaa_hit(p_id uuid)` → void
- `jwt_email()` → text
- `jwt_uid()` → uuid
- `khtn_cau_form_tn_kiem()` → trigger
- `khtn_cum_hau_due(goc text)` → TABLE(ma_cum text, do_sau integer)
- `khtn_cum_tien_de_bao_dong(goc text)` → TABLE(ma_cum text, do_sau integer)
- `khtn_dang_hau_due(goc text)` → TABLE(ma_dang text, do_sau integer)
- `khtn_dang_tien_de_bao_dong(goc text)` → TABLE(ma_dang text, do_sau integer)
- `la_thanh_vien()` → boolean
- `log_bao_loi()` → trigger
- `log_ca_test()` → trigger
- `log_gay_de_xuat()` → trigger
- `log_gay_ledger()` → trigger
- `log_he_so_hoc_phi()` → trigger
- `log_hoa_don()` → trigger
- `log_hoat_dong_phong()` → trigger
- `log_hoc_sinh_lop()` → trigger
- `log_kho_cau()` → trigger
- `log_qlht()` → trigger
- `log_test_dau_vao_phan_cong()` → trigger
- `log_ung_vien()` → trigger
- `my_hoc_sinh_id()` → uuid
- `my_quyen()` → TABLE(la_admin boolean, chuc_nang text[], chi_xem text[])
- `postgres_fdw_disconnect(text)` → boolean
- `postgres_fdw_disconnect_all()` → boolean
- `postgres_fdw_get_connections(OUT server_name text, OUT valid boolean)` → SETOF record
- `postgres_fdw_handler()` → fdw_handler
- `postgres_fdw_validator(text[], oid)` → void
- `qlht_dieu_chinh_xu(p_hoc_sinh_id uuid, p_amount integer, p_ly_do text)` → TABLE(so_du_moi integer)
- `qlht_doi_giao_dien(p_giao_dien text)` → void
- `qlht_doi_qua_moi(p_hoc_sinh_id uuid, p_qua_id uuid, p_so_luong integer DEFAULT 1)` → TABLE(doi_qua_id uuid, so_du_moi integer)
- `qlht_nhan_su_doi_avatar(p_anh_url text)` → void
- `qlht_nhap_huy(p_nhap_id uuid, p_ly_do text DEFAULT NULL::text)` → void
- `qlht_nhap_xac_nhan(p_nhap_id uuid, p_so_luong_thuc integer DEFAULT NULL::integer)` → TABLE(ton_moi integer)
- `qlht_order_duyet(p_order_id uuid, p_gia_xu integer)` → TABLE(so_du_moi integer)
- `qlht_order_huy(p_order_id uuid, p_ly_do text)` → void
- `qlht_order_tao(p_hoc_sinh_id uuid, p_mo_ta text, p_link text DEFAULT NULL::text)` → uuid
- `qlht_qua_doi_trang_thai(p_qua_id uuid, p_dang_ban boolean)` → void
- `qlht_qua_nhap_kho(p_qua_id uuid, p_so_luong integer, p_ghi_chu text DEFAULT NULL::text)` → TABLE(nhap_id uuid, trang_thai_moi text)
- `qlht_qua_sua(p_qua_id uuid, p_ten text, p_gia_xu integer, p_anh_url text DEFAULT NULL::text, p_mo_ta text DEFAULT NULL::text)` → void
- `qlht_qua_them(p_ten text, p_gia_xu integer, p_anh_url text DEFAULT NULL::text, p_mo_ta text DEFAULT NULL::text)` → uuid
- `resolve_bien_the(p_bai_test uuid)` → smallint
- `self_link_account()` → uuid
- `tbph_updated_at()` → trigger
- `tg_ban_do_sync_ca_test_cau()` → trigger
- `tg_ung_vien_doi_khoi_phan_cong()` → trigger
- `thi_thu_anh_ghi_duoc(p_bai_lam uuid, p_cau uuid)` → boolean
- `thu_thach_luot_do(p_mon text)` → uuid
- `thu_thach_sinh(p_mon text, p_dangs jsonb)` → jsonb
- `tln_cache_check(p_ma_cau text, p_norm text)` → boolean
- `tln_norm(t text)` → text
- `trg_chi_khoan_bf()` → trigger
- `trg_chi_khoan_log()` → trigger
- `trg_chi_nhan_tien_log()` → trigger
- `trg_chi_so_bf()` → trigger
- `trg_han_nop_ngoai_le_log()` → trigger
- `trg_htd_test_nop()` → trigger
- `trg_thu_thach_nop()` → trigger
- `troly_ca_nhan_duoc_dung()` → boolean
- `troly_ca_nhan_khoi()` → text[]
- `troly_duoc_dung()` → boolean
- `tsa_cau_form_tn_kiem()` → trigger
- `tsa_cum_hau_due(goc text)` → TABLE(ma_cum text, do_sau integer)
- `tsa_dang_hau_due(goc text)` → TABLE(ma_dang text, do_sau integer)
- `tu_luyen_chu_de_ds_dang(p_mon text)` → jsonb
- `tu_luyen_chu_de_sinh(p_mon text, p_ma_dang text)` → jsonb
- `tu_luyen_chu_de_sinh(p_mon text, p_ma_dang text, p_chi_cau_moi boolean DEFAULT false)` → jsonb
- `tu_luyen_chu_de_sinh(p_mon text, p_ma_dang text, p_loai text DEFAULT 'tu_luyen'::text)` → jsonb
- `tu_luyen_dien_sinh(p_mon text DEFAULT NULL::text, p_n integer DEFAULT 3)` → jsonb
- `tu_luyen_sinh(p_mon text, p_dangs jsonb, p_nhanh text DEFAULT NULL::text)` → jsonb
- `vatly_cau_form_tn_kiem()` → trigger
- `vatly_cum_hau_due(goc text)` → TABLE(ma_cum text, do_sau integer)
- `vatly_cum_tien_de_bao_dong(goc text)` → TABLE(ma_cum text, do_sau integer)
- `vatly_dang_hau_due(goc text)` → TABLE(ma_dang text, do_sau integer)
- `vatly_dang_tien_de_bao_dong(goc text)` → TABLE(ma_dang text, do_sau integer)

## Checks khác (không phải dạng enum)

| bảng | constraint | định nghĩa |
|---|---|---|
| ai_cau_hinh | ai_cau_hinh_id_check | `CHECK ((id = 1))` |
| anh_cau_hoi | anh_cau_hoi_check | `CHECK (((ngu_lieu IS NULL) = (thu_tu_trong_ngu_lieu IS NULL)))` |
| anh_cau_hoi | anh_cau_hoi_unit_sgk_check | `CHECK ((unit_sgk ~ '^L[6-9]U([1-9]\|1[0-2])$'::text))` |
| bai_cau_bao_loi | bai_cau_bao_loi_co_nguoi_bao | `CHECK (((hoc_sinh_id IS NOT NULL) OR (nhan_su_id IS NOT NULL)))` |
| bai_cau_bao_loi | bai_cau_bao_loi_ghi_chu_check | `CHECK (((ghi_chu IS NULL) OR (length(ghi_chu) <= 500)))` |
| bai_lam | bai_lam_nhap_thay_chk | `CHECK (((nhap_thay_boi IS NULL) = (nhap_thay_at IS NULL)))` |
| bai_test | bai_test_thoi_gian_phut_check | `CHECK (((thoi_gian_phut IS NULL) OR (thoi_gian_phut > 0)))` |
| bai_test_cau | bai_test_cau_kieu_nhap_chk | `CHECK (((kieu_nhap IS NULL) OR (kieu_nhap = 'phieu_4o'::text)))` |
| ban_be_loi_moi | ban_be_loi_moi_check | `CHECK ((nguoi_gui <> nguoi_nhan))` |
| ban_qua_quay | ban_qua_quay_giai_check | `CHECK ((giai = ANY (ARRAY[1, 2, 3])))` |
| ban_qua_quay | ban_qua_quay_trong_so_check | `CHECK ((trong_so > 0))` |
| bao_cao_chuyen_mon_tuan | bao_cao_chuyen_mon_tuan_check | `CHECK (((trang_thai = 'nhap'::text) OR ((tong IS NOT NULL) AND (chot_at IS NOT NULL))))` |
| bao_cao_chuyen_mon_tuan | bao_cao_chuyen_mon_tuan_tuan_check | `CHECK ((EXTRACT(isodow FROM tuan) = (1)::numeric))` |
| bao_cao_ph | bao_cao_ph_cs_ky_nang_chk | `CHECK (((cs_ky_nang IS NULL) OR ((cs_ky_nang >= 1) AND (cs_ky_nang <= 5))))` |
| bao_cao_ph | bao_cao_ph_cs_tap_trung_chk | `CHECK (((cs_tap_trung IS NULL) OR ((cs_tap_trung >= 1) AND (cs_tap_trung <= 5))))` |
| bao_cao_ph | bao_cao_ph_cs_thai_do_chk | `CHECK (((cs_thai_do IS NULL) OR ((cs_thai_do >= 1) AND (cs_thai_do <= 5))))` |
| bao_cao_ph | bao_cao_ph_cs_tiep_thu_chk | `CHECK (((cs_tiep_thu IS NULL) OR ((cs_tiep_thu >= 1) AND (cs_tiep_thu <= 5))))` |
| bao_cao_ph | bao_cao_ph_cs_tu_duy_chk | `CHECK (((cs_tu_duy IS NULL) OR ((cs_tu_duy >= 1) AND (cs_tu_duy <= 5))))` |
| bao_cao_ph | bao_cao_ph_cs_van_dung_chk | `CHECK (((cs_van_dung IS NULL) OR ((cs_van_dung >= 1) AND (cs_van_dung <= 5))))` |
| bao_cao_ph | bao_cao_ph_cs_vuot_kho_chk | `CHECK (((cs_vuot_kho IS NULL) OR ((cs_vuot_kho >= 1) AND (cs_vuot_kho <= 5))))` |
| bao_cao_ph | bao_cao_ph_nl_diem_chk | `CHECK (((nl_diem IS NULL) OR ((nl_diem >= (0)::numeric) AND (nl_diem <= (10)::numeric))))` |
| bao_cao_ph | bao_cao_ph_nl_sai_so_chk | `CHECK (((nl_sai_so IS NULL) OR ((nl_sai_so >= (0)::numeric) AND (nl_sai_so <= (5)::numeric))))` |
| bao_cao_ph_ky | bao_cao_ph_ky_check | `CHECK (((cong_bo_at IS NULL) OR (snapshot IS NOT NULL)))` |
| bao_cao_ph_ky | bao_cao_ph_ky_diem_du_doan_check | `CHECK (((diem_du_doan >= (0)::numeric) AND (diem_du_doan <= (10)::numeric)))` |
| bao_cao_ph_ky | bao_cao_ph_ky_kh_chon_check | `CHECK ((jsonb_typeof(kh_chon) = 'array'::text))` |
| bao_cao_ph_ky | bao_cao_ph_ky_nx_chon_check | `CHECK ((jsonb_typeof(nx_chon) = 'object'::text))` |
| bao_cao_ph_ky | bao_cao_ph_ky_nx_them_check | `CHECK ((jsonb_typeof(nx_them) = 'object'::text))` |
| bao_cao_ph_ky | bao_cao_ph_ky_sai_so_check | `CHECK (((sai_so >= (0)::numeric) AND (sai_so <= (10)::numeric)))` |
| bao_cao_ph_preset | bao_cao_ph_preset_muc_check | `CHECK (((muc >= 1) AND (muc <= 5)))` |
| bao_cao_ph_preset | bao_cao_ph_preset_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| bao_cao_tuan_khoi | bao_cao_tuan_khoi_check | `CHECK (((trang_thai = 'nhap'::text) OR ((so IS NOT NULL) AND (nop_at IS NOT NULL) AND (tre IS NOT NULL))))` |
| bao_cao_tuan_khoi | bao_cao_tuan_khoi_tuan_check | `CHECK ((EXTRACT(isodow FROM tuan) = (1)::numeric))` |
| bao_loi_tra_loi | bao_loi_tra_loi_noi_dung_check | `CHECK (((length(btrim(noi_dung)) >= 2) AND (length(btrim(noi_dung)) <= 600)))` |
| bc_ky_kh_mau | bc_ky_kh_mau_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| bc_ky_nx_lua_chon | bc_ky_nx_lua_chon_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| bc_ky_nx_muc | bc_ky_nx_muc_check | `CHECK (((goi_y IS NULL) OR (cha IS NOT NULL)))` |
| bc_ky_nx_muc | bc_ky_nx_muc_check1 | `CHECK (((goi_y IS NULL) OR ((nguong_tot IS NOT NULL) AND (nguong_chua_tot IS NOT NULL))))` |
| bc_ky_nx_muc | bc_ky_nx_muc_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| bdm_ds_de_xuat | bdm_ds_de_xuat_hai_ung_vien_chk | `CHECK (((chu_de_id_2 IS NULL) OR ((chu_de_id_2 <> chu_de_id) AND (chac = 'vua'::text))))` |
| bo_tro_de_xuat | bo_tro_de_xuat_muc_check | `CHECK ((muc = ANY (ARRAY[1, 2, 3, 4])))` |
| bo_tro_de_xuat | bo_tro_de_xuat_nhom_ck | `CHECK (((jsonb_typeof(nhom) = 'array'::text) AND (jsonb_array_length(nhom) >= 1)))` |
| bo_tro_de_xuat | bo_tro_de_xuat_uu_tien_check | `CHECK ((uu_tien = ANY (ARRAY[1, 2, 3])))` |
| bo_tro_hinh | bo_tro_hinh_dong_du_ck | `CHECK (((trang_thai <> 'hoan_thanh'::text) OR ((ket_qua IS NOT NULL) AND (hoan_thanh_at IS NOT NULL))))` |
| bo_tro_hinh | bo_tro_hinh_ly_do_ck | `CHECK ((length(TRIM(BOTH FROM ly_do)) > 0))` |
| bo_tro_hinh | bo_tro_hinh_muc_ck | `CHECK ((muc = ANY (ARRAY[1, 2, 3])))` |
| bo_tro_hinh | bo_tro_hinh_uu_tien_ck | `CHECK (((uu_tien >= 1) AND (uu_tien <= 3)))` |
| bo_tro_on_thi_bao_dong | bo_tro_on_thi_bd_noi_dung_ck | `CHECK ((length(btrim(noi_dung)) > 0))` |
| bo_tro_on_thi_dot | bo_tro_on_thi_dot_hoc_ky_ck | `CHECK ((hoc_ky = ANY (ARRAY[1, 2])))` |
| bo_tro_on_thi_dot | bo_tro_on_thi_dot_khoi_ck | `CHECK ((cardinality(khoi) > 0))` |
| bo_tro_on_thi_dot | bo_tro_on_thi_dot_ngay_ck | `CHECK ((den_ngay >= tu_ngay))` |
| bo_tro_on_thi_dot | bo_tro_on_thi_dot_ten_ck | `CHECK ((length(btrim(ten)) > 0))` |
| bo_tro_theo_doi | bo_tro_theo_doi_dong_ck | `CHECK (((trang_thai = 'theo_doi'::text) OR (ket_thuc_at IS NOT NULL)))` |
| bo_tro_yeu | bo_tro_yeu_dong_du_ck | `CHECK (((trang_thai <> 'hoan_thanh'::text) OR ((ket_qua IS NOT NULL) AND (hoan_thanh_at IS NOT NULL))))` |
| bo_tro_yeu | bo_tro_yeu_muc_ck | `CHECK (((muc IS NULL) OR (muc = ANY (ARRAY[1, 2, 3]))))` |
| bo_tro_yeu | bo_tro_yeu_muc_may_ck | `CHECK (((muc_may_de_xuat IS NULL) OR (muc_may_de_xuat = ANY (ARRAY[1, 2, 3]))))` |
| bo_tro_yeu | bo_tro_yeu_nhe_dong_du_ck | `CHECK (((trang_thai <> 'nhe_xong'::text) OR ((ket_qua IS NOT NULL) AND (hoan_thanh_at IS NOT NULL))))` |
| bo_tro_yeu | bo_tro_yeu_uu_tien_check | `CHECK (((uu_tien >= 1) AND (uu_tien <= 3)))` |
| bt_nhom_treo | bt_nhom_treo_dong_ck | `CHECK (((dong_at IS NULL) = (dong_kieu IS NULL)))` |
| bt_nhom_treo | bt_nhom_treo_huy_ck | `CHECK (((dong_kieu IS DISTINCT FROM 'huy'::text) OR (NULLIF(btrim(COALESCE(dong_ly_do, ''::text)), ''::text) IS NOT NULL)))` |
| bt_nhom_treo | bt_nhom_treo_nhom_ck | `CHECK ((jsonb_typeof(nhom) = 'object'::text))` |
| bt_nhom_treo | bt_nhom_treo_test_ck | `CHECK (((dong_kieu IS DISTINCT FROM 'test'::text) OR (dong_bai_test_id IS NOT NULL)))` |
| bt_nhom_treo_bai | bt_nhom_treo_bai_dang_ck | `CHECK (((loai = 'luyen'::text) = (ma_dang IS NOT NULL)))` |
| bt_nhom_treo_giao | bt_nhom_treo_giao_lan_check | `CHECK ((lan >= 1))` |
| bt_quyen_giao | bt_quyen_giao_ly_do_check | `CHECK ((btrim(ly_do) <> ''::text))` |
| btvn_nop_anh | btvn_nop_anh_xoay_check | `CHECK ((xoay = ANY (ARRAY[0, 90, 180, 270])))` |
| buoi_ban_qua | buoi_ban_qua_check | `CHECK ((((che_do = 'canhan'::text) = (so_doi IS NULL)) AND ((che_do = 'canhan'::text) = (phut IS NULL))))` |
| buoi_ban_qua | buoi_ban_qua_phut_check | `CHECK (((phut >= 1) AND (phut <= 10)))` |
| buoi_ban_qua | buoi_ban_qua_so_doi_check | `CHECK (((so_doi >= 2) AND (so_doi <= 4)))` |
| buoi_ban_qua_doi | buoi_ban_qua_doi_doi_check | `CHECK (((doi >= 1) AND (doi <= 4)))` |
| buoi_ban_qua_doi | buoi_ban_qua_doi_sat_thuong_check | `CHECK ((sat_thuong >= 0))` |
| buoi_ban_qua_hs | buoi_ban_qua_hs_dan_check | `CHECK ((cardinality(dan) = 3))` |
| buoi_ban_qua_hs | buoi_ban_qua_hs_doi_check | `CHECK (((doi >= 1) AND (doi <= 4)))` |
| buoi_ban_qua_hs | buoi_ban_qua_hs_giai_check | `CHECK ((giai = ANY (ARRAY[1, 2, 3])))` |
| buoi_danh_gia | buoi_danh_gia_hoan_thanh_pct_check | `CHECK (((hoan_thanh_pct IS NULL) OR (((hoan_thanh_pct >= 0) AND (hoan_thanh_pct <= 100)) AND (((hoan_thanh_pct)::integer % 5) = 0))))` |
| buoi_danh_gia | buoi_danh_gia_muc_chk | `CHECK (((muc IS NULL) OR ((muc >= 1) AND (muc <= 5))))` |
| buoi_danh_gia | buoi_danh_gia_muc_ma_khop_muc_chk | `CHECK (((muc_ma IS NULL) OR ((muc IS NOT NULL) AND (("left"(muc_ma, 1))::smallint = muc))))` |
| buoi_danh_gia_dang | buoi_danh_gia_dang_diem_check | `CHECK ((diem = ANY (ARRAY[(0)::numeric, 0.5, (1)::numeric])))` |
| buoi_game_luot | buoi_game_luot_giai_check | `CHECK ((giai = ANY (ARRAY[1, 2, 3])))` |
| buoi_giai | buoi_giai_giai_check | `CHECK ((giai = ANY (ARRAY[1, 2])))` |
| buoi_hoc | buoi_hoc_khao_sat_chung_check | `CHECK (((loai <> 'khao_sat'::text) OR ((de_id IS NOT NULL) AND (lop_id IS NULL))))` |
| buoi_hoc | buoi_hoc_on_thi_dot_ck | `CHECK (((loai <> 'bo_tro_on_thi'::text) OR (on_thi_dot_id IS NOT NULL)))` |
| buoi_hoc | buoi_hoc_online_ck | `CHECK (((online_dong_at IS NULL) OR (online_mo_at IS NOT NULL)))` |
| buoi_hoc_hs | buoi_hoc_hs_don_vi_check | `CHECK (((don_vi IS NULL) OR (don_vi = ANY (ARRAY[1, 2, 3, 4]))))` |
| ca_bo_tro | ca_bo_tro_check | `CHECK ((gio_ket_thuc > gio_bat_dau))` |
| ca_bo_tro | ca_bo_tro_so_ta_check | `CHECK (((so_ta >= 1) AND (so_ta <= 2)))` |
| ca_bo_tro_nhe | ca_bo_tro_nhe_check | `CHECK ((gio_ket_thuc > gio_bat_dau))` |
| ca_test | ca_test_huy_day_du_check | `CHECK ((((trang_thai = 'huy'::text) AND (huy_ly_do IS NOT NULL) AND (btrim(huy_ly_do) <> ''::text) AND (trang_thai_truoc_huy IS NOT NULL)) OR ((trang_thai <> 'huy'::text) AND (huy_ly_do IS NULL) AND (trang_thai_truoc_huy IS NULL))))` |
| ca_test | ca_test_thoi_luong_phut_check | `CHECK ((thoi_luong_phut = ANY (ARRAY[45, 60, 75, 90, 120])))` |
| chi_khoan | chi_khoan_muc_dich_check | `CHECK ((length(TRIM(BOTH FROM muc_dich)) > 0))` |
| chi_khoan | chi_khoan_so_tien_bao_check | `CHECK ((so_tien_bao > (0)::numeric))` |
| chi_ky | chi_ky_check | `CHECK ((den_at >= tu_at))` |
| chi_nhan_tien | chi_nhan_tien_so_tien_check | `CHECK ((so_tien > (0)::numeric))` |
| chi_so | chi_so_muc_dich_check | `CHECK ((length(TRIM(BOTH FROM muc_dich)) > 0))` |
| chi_so | chi_so_so_tien_check | `CHECK ((so_tien > (0)::numeric))` |
| chuoi_moc_dat | chuoi_moc_dat_moc_check | `CHECK ((moc = ANY (ARRAY[7, 30, 100, 200, 365])))` |
| chuoi_ngay_nghi | chuoi_ngay_nghi_check | `CHECK (((den >= tu) AND ((den - tu) <= 60)))` |
| chuoi_ngay_nghi | chuoi_ngay_nghi_ly_do_check | `CHECK ((length(btrim(ly_do)) > 0))` |
| claude_phien_bot | claude_phien_bot_id_check | `CHECK ((id = 1))` |
| claude_phien_tin | claude_phien_tin_nguoi_ck | `CHECK (((vai = 'nguoi'::text) = (nguoi_gui IS NOT NULL)))` |
| dai_ban_do | dai_ban_do_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_ban_do | dai_ban_do_muc_do_check | `CHECK (((muc_do >= 1) AND (muc_do <= 5)))` |
| dai_ban_do | dai_ban_do_xoa_mem_check | `CHECK ((((gop_vao IS NULL) OR (xoa_at IS NOT NULL)) AND (gop_vao IS DISTINCT FROM ma_dang)))` |
| dai_bdm_cau_thieu_dang | dai_bdm_cau_thieu_dang_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_chu_de | dai_bdm_chu_de_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_chu_de | dai_bdm_chu_de_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| dai_bdm_chuyen_de | dai_bdm_chuyen_de_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_chuyen_de | dai_bdm_chuyen_de_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| dai_bdm_dang_bai | dai_bdm_dang_bai_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_dang_bai | dai_bdm_dang_bai_muc_do_check | `CHECK (((muc_do >= 1) AND (muc_do <= 5)))` |
| dai_bdm_dang_bai | dai_bdm_dang_bai_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| dai_bdm_de_xuat | dai_bdm_de_xuat_dang2_khac | `CHECK (((dang_bai_id_2 IS NULL) OR (dang_bai_id_2 <> dang_bai_id)))` |
| dai_bdm_de_xuat | dai_bdm_de_xuat_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_doi_ung | dai_bdm_doi_ung_check | `CHECK ((num_nonnulls(dich_dang_bai, dich_nhom, dich_chu_de) = 1))` |
| dai_bdm_doi_ung | dai_bdm_doi_ung_check1 | `CHECK (((dich_chu_de IS NULL) = (dich_chuyen_de IS NULL)))` |
| dai_bdm_gan_cau | dai_bdm_gan_cau_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_kiem_mau | dai_bdm_kiem_mau_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_log | dai_bdm_log_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_nhom | dai_bdm_nhom_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_nhom | dai_bdm_nhom_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| dai_bdm_nhom_tien_de | dai_bdm_nhom_tien_de_check | `CHECK ((nhom_id <> tien_de_nhom_id))` |
| dai_bdm_nhom_tien_de | dai_bdm_nhom_tien_de_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_o | dai_bdm_o_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_tu_choi | dai_bdm_tu_choi_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_bdm_tu_choi | dai_bdm_tu_choi_ly_do_check | `CHECK ((btrim(ly_do) <> ''::text))` |
| dai_cau_form_tn | dai_cau_form_tn_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_cau_hoi | dai_cau_hoi_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_cau_hoi | dai_cau_hoi_y_du_bo | `CHECK ((((bai_y IS NULL) = (nhan_y IS NULL)) AND ((bai_y IS NULL) = (cau_hoi_y IS NULL))))` |
| dai_cau_hoi_yeu_cau_giai | dai_cau_hoi_yeu_cau_giai_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_cau_khuon | dai_cau_khuon_khuon_check | `CHECK ((khuon ~ '^[A-Za-z0-9_]{2,40}$'::text))` |
| dai_cau_lop | dai_cau_lop_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| dai_cau_menh_de | dai_cau_menh_de_thu_tu_check | `CHECK ((thu_tu >= 1))` |
| dai_chuyen_de_ly_thuyet | dai_chuyen_de_ly_thuyet_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_cum_bai | dai_cum_bai_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_cum_tien_de | dai_cum_tien_de_check | `CHECK ((ma_cum <> tien_de_ma_cum))` |
| dai_cum_tien_de | dai_cum_tien_de_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_dang_ly_thuyet | dai_dang_ly_thuyet_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_dang_tien_de | dai_dang_tien_de_check | `CHECK ((ma_dang <> tien_de_ma_dang))` |
| dai_dang_tien_de | dai_dang_tien_de_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_de_xuat | dai_de_xuat_hinh_dang | `CHECK ((((loai = 'dang_moi'::text) AND (ten IS NOT NULL) AND (mo_ta_ngan IS NOT NULL) AND (ma_dang IS NULL)) OR ((loai = 'cum_moi'::text) AND (ten IS NOT NULL) AND (ma_dang IS NOT NULL)) OR ((loai = 'trao_doi'::text) AND (ten IS NULL))))` |
| dai_de_xuat | dai_de_xuat_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_de_xuat_cau | dai_de_xuat_cau_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_de_xuat_quyet_dinh | dai_de_xuat_qd_tra_loi | `CHECK (((hanh_dong <> ALL (ARRAY['bac'::text, 'tra_loi'::text])) OR (NULLIF(btrim(tra_loi), ''::text) IS NOT NULL)))` |
| dai_de_xuat_quyet_dinh | dai_de_xuat_quyet_dinh_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dai_mcq_rule | dai_mcq_rule_kho_chk | `CHECK ((kho = 'dai'::text))` |
| dang_ky_test | dang_ky_test_check | `CHECK (((nguon = 'web'::text) = (kenh IS NULL)))` |
| dang_ky_test | dang_ky_test_check1 | `CHECK (((trang_thai = 'huy'::text) = (huy_ly_do IS NOT NULL)))` |
| dang_ky_test | dang_ky_test_thoi_luong_phut_check | `CHECK ((thoi_luong_phut = ANY (ARRAY[45, 60, 75, 90, 120])))` |
| dash_viec_thang_luu | dash_viec_thang_luu_ym_check | `CHECK ((ym ~ '^\d{4}-\d{2}$'::text))` |
| dht_hoan | dht_hoan_so_check | `CHECK ((so > 0))` |
| dht_tieu | dht_tieu_so_check | `CHECK ((so > 0))` |
| dtv_gop_tu | dtv_gop_tu_en_check | `CHECK (((char_length(btrim(en)) >= 1) AND (char_length(btrim(en)) <= 60)))` |
| dtv_gop_tu | dtv_gop_tu_vi_check | `CHECK (((char_length(btrim(vi)) >= 1) AND (char_length(btrim(vi)) <= 120)))` |
| dtv_gop_y | dtv_gop_y_noi_dung_check | `CHECK (((char_length(btrim(noi_dung)) >= 3) AND (char_length(btrim(noi_dung)) <= 2000)))` |
| dtv_nguoi_choi | dtv_nguoi_choi_ten_check | `CHECK (((char_length(btrim(ten)) >= 2) AND (char_length(btrim(ten)) <= 25)))` |
| dtv_nguoi_choi | dtv_nguoi_choi_uid_check | `CHECK ((uid ~ '^[A-Za-z0-9_-]{16,64}$'::text))` |
| dtv_thap_luot | dtv_thap_luot_ms_check | `CHECK ((ms >= 0))` |
| dtv_thap_luot | dtv_thap_luot_sai_check | `CHECK ((sai >= 0))` |
| dtv_thap_luot | dtv_thap_luot_tang_check | `CHECK ((tang >= 0))` |
| dtv_tran | dtv_tran_so_cau_check | `CHECK ((so_cau >= 0))` |
| dtv_tran | dtv_tran_so_dung_check | `CHECK ((so_dung >= 0))` |
| game_bxh_cau | game_bxh_cau_bo_check | `CHECK ((bo ~ '^[a-z]{2,4}$'::text))` |
| game_bxh_cau | game_bxh_cau_cau_check | `CHECK (((length(cau) >= 1) AND (length(cau) <= 80)))` |
| game_bxh_cau | game_bxh_cau_diem_check | `CHECK (((diem >= 0) AND (diem <= 2000)))` |
| game_bxh_cau | game_bxh_cau_game_check | `CHECK ((game = 'hinh_nhan'::text))` |
| game_bxh_cau | game_bxh_cau_ms_check | `CHECK (((ms >= 0) AND (ms <= 86400000)))` |
| game_bxh_cau | game_bxh_cau_ten_check | `CHECK (((length(ten) >= 1) AND (length(ten) <= 20)))` |
| game_bxh_man | game_bxh_man_bo_check | `CHECK ((bo ~ '^[a-z]{2,4}$'::text))` |
| game_bxh_man | game_bxh_man_check | `CHECK ((giai <= xong))` |
| game_bxh_man | game_bxh_man_diem_check | `CHECK (((diem >= 0) AND (diem <= 20000)))` |
| game_bxh_man | game_bxh_man_game_check | `CHECK ((game = 'hinh_nhan'::text))` |
| game_bxh_man | game_bxh_man_giai_check | `CHECK (((giai >= 0) AND (giai <= 10)))` |
| game_bxh_man | game_bxh_man_ms_check | `CHECK (((ms >= 0) AND (ms <= 86400000)))` |
| game_bxh_man | game_bxh_man_ten_check | `CHECK (((length(ten) >= 1) AND (length(ten) <= 20)))` |
| game_bxh_man | game_bxh_man_xong_check | `CHECK (((xong >= 1) AND (xong <= 10)))` |
| game_lop_qua_dac_biet | game_lop_qua_dac_biet_giai_check | `CHECK ((giai = ANY (ARRAY[1, 2, 3])))` |
| game_lop_qua_dac_biet | game_lop_qua_dac_biet_ti_le_pt_check | `CHECK (((ti_le_pt >= (0)::numeric) AND (ti_le_pt <= (100)::numeric)))` |
| game_lop_thuong | game_lop_thuong_exp_check | `CHECK ((exp > 0))` |
| game_lop_thuong | game_lop_thuong_giai_check | `CHECK ((giai = ANY (ARRAY[1, 2, 3])))` |
| game_lop_thuong | game_lop_thuong_ti_le_check | `CHECK ((ti_le > 0))` |
| game_xep_chu_cau | game_xep_chu_cau_cau_check | `CHECK (((length(cau) >= 1) AND (length(cau) <= 60)))` |
| game_xep_chu_cau | game_xep_chu_cau_diem_check | `CHECK (((diem >= 0) AND (diem <= 1000)))` |
| game_xep_chu_cau | game_xep_chu_cau_ms_check | `CHECK (((ms >= 0) AND (ms <= 86400000)))` |
| game_xep_chu_cau | game_xep_chu_cau_ten_check | `CHECK (((length(ten) >= 1) AND (length(ten) <= 20)))` |
| game_xep_chu_man | game_xep_chu_man_check | `CHECK ((giai <= xong))` |
| game_xep_chu_man | game_xep_chu_man_diem_check | `CHECK (((diem >= 0) AND (diem <= 10000)))` |
| game_xep_chu_man | game_xep_chu_man_giai_check | `CHECK (((giai >= 0) AND (giai <= 10)))` |
| game_xep_chu_man | game_xep_chu_man_ms_check | `CHECK (((ms >= 0) AND (ms <= 86400000)))` |
| game_xep_chu_man | game_xep_chu_man_ten_check | `CHECK (((length(ten) >= 1) AND (length(ten) <= 20)))` |
| game_xep_chu_man | game_xep_chu_man_xong_check | `CHECK (((xong >= 1) AND (xong <= 10)))` |
| gami_grades | gami_grades_y_ket_qua_check | `CHECK (((y_ket_qua IS NULL) OR ((jsonb_typeof(y_ket_qua) = 'array'::text) AND ((jsonb_array_length(y_ket_qua) >= 1) AND (jsonb_array_length(y_ket_qua) <= 8)))))` |
| gami_mua | gami_mua_check | `CHECK (((thang_dau <= hh_thang_cuoi) AND (hh_thang_cuoi <= thang_cuoi)))` |
| gami_mua | gami_mua_hh_thang_cuoi_check | `CHECK ((hh_thang_cuoi ~ '^\d{4}-\d{2}$'::text))` |
| gami_mua | gami_mua_thang_cuoi_check | `CHECK ((thang_cuoi ~ '^\d{4}-\d{2}$'::text))` |
| gami_mua | gami_mua_thang_dau_check | `CHECK ((thang_dau ~ '^\d{4}-\d{2}$'::text))` |
| gay_de_xuat | gay_de_xuat_so_gay_check | `CHECK ((so_gay > 0))` |
| gay_hoat_dong | gay_hoat_dong_so_gay_mac_dinh_check | `CHECK ((so_gay_mac_dinh > 0))` |
| gay_ledger | gay_ledger_danh_co_loi | `CHECK (((loai = 'go'::text) OR (loi_id IS NOT NULL)))` |
| gay_ledger | gay_ledger_dau | `CHECK ((((loai = 'go'::text) AND (so_gay < 0)) OR ((loai <> 'go'::text) AND (so_gay > 0))))` |
| gay_ledger | gay_ledger_go_co_hoat_dong | `CHECK (((loai <> 'go'::text) OR (hoat_dong_id IS NOT NULL)))` |
| gay_ledger | gay_ledger_so_gay_check | `CHECK ((so_gay <> 0))` |
| gay_loi | gay_loi_so_gay_mac_dinh_check | `CHECK ((so_gay_mac_dinh > 0))` |
| giai_thuong_gia_tri | giai_thuong_gia_tri_check | `CHECK ((khoi_tu <= khoi_den))` |
| giai_thuong_gia_tri | giai_thuong_gia_tri_xu_check | `CHECK ((xu >= 0))` |
| giai_thuong_slot | giai_thuong_slot_cham_chi_check | `CHECK (((cham_chi >= 0) AND (cham_chi <= 6)))` |
| giai_thuong_slot | giai_thuong_slot_tien_bo_check | `CHECK (((tien_bo >= 0) AND (tien_bo <= 6)))` |
| giai_thuong_slot | giai_thuong_slot_tong | `CHECK (((((xuat_sac + tien_bo) + cham_chi) >= 1) AND (((xuat_sac + tien_bo) + cham_chi) <= 6)))` |
| giai_thuong_slot | giai_thuong_slot_xuat_sac_check | `CHECK (((xuat_sac >= 0) AND (xuat_sac <= 6)))` |
| gtt_duyet | gtt_duyet_check | `CHECK (((hanh_dong = 'duyet'::text) = (khung IS NOT NULL)))` |
| gtt_duyet | gtt_duyet_tuan_check | `CHECK ((EXTRACT(isodow FROM tuan) = (1)::numeric))` |
| han_nop_ngoai_le | han_nop_ngoai_le_thu_check | `CHECK ((thu_bat_dau = ANY (ARRAY[0, 2, 3, 4, 5, 6, 7, 8])))` |
| hgt_ban_do | hgt_ban_do_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_bdm_cau_thieu_dang | hgt_bdm_cau_thieu_dang_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_bdm_de_xuat | hgt_bdm_de_xuat_dang2_khac | `CHECK (((dang_bai_id_2 IS NULL) OR (dang_bai_id_2 <> dang_bai_id)))` |
| hgt_bdm_de_xuat | hgt_bdm_de_xuat_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_bdm_gan_cau | hgt_bdm_gan_cau_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_bdm_kiem_mau | hgt_bdm_kiem_mau_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_bdm_tu_choi | hgt_bdm_tu_choi_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_bdm_tu_choi | hgt_bdm_tu_choi_ly_do_check | `CHECK ((btrim(ly_do) <> ''::text))` |
| hgt_cau_form_tn | hgt_cau_form_tn_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_cau_hoi | hgt_cau_hoi_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_cau_hoi_yeu_cau_giai | hgt_cau_hoi_yeu_cau_giai_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_cau_khuon | hgt_cau_khuon_khuon_check | `CHECK ((khuon ~ '^[A-Za-z0-9_]{2,40}$'::text))` |
| hgt_cau_menh_de | hgt_cau_menh_de_thu_tu_check | `CHECK ((thu_tu >= 1))` |
| hgt_chuyen_de_ly_thuyet | hgt_chuyen_de_ly_thuyet_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_cum_bai | hgt_cum_bai_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_cum_tien_de | hgt_cum_tien_de_check | `CHECK ((ma_cum <> tien_de_ma_cum))` |
| hgt_cum_tien_de | hgt_cum_tien_de_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_dang_ly_thuyet | hgt_dang_ly_thuyet_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_dang_tien_de | hgt_dang_tien_de_check | `CHECK ((ma_dang <> tien_de_ma_dang))` |
| hgt_dang_tien_de | hgt_dang_tien_de_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hgt_mcq_rule | hgt_mcq_rule_kho_chk | `CHECK ((kho = 'hgt'::text))` |
| hinh_bai | hinh_bai_bo_qua_co_ly_do | `CHECK (((bo_qua_at IS NULL) OR (length(btrim(COALESCE(bo_qua_ly_do, ''::text))) > 0)))` |
| hinh_baitoan_do_kho | hinh_baitoan_do_kho_do_kho_check | `CHECK (((do_kho >= 1) AND (do_kho <= 5)))` |
| hinh_cau_de_xuat_mo_hinh | hinh_cau_de_xuat_mo_hinh_check | `CHECK ((mo_hinh_id_2 IS DISTINCT FROM mo_hinh_id))` |
| hinh_cau_de_xuat_mo_hinh | hinh_cau_de_xuat_mo_hinh_check1 | `CHECK (((chac = 'vua'::text) = (mo_hinh_id_2 IS NOT NULL)))` |
| hinh_form_dien | hinh_form_dien_check | `CHECK (((cach_giai_id IS NULL) <> (bien_the_id IS NULL)))` |
| hinh_hoc_cau_hoi | hinh_hoc_cau_hoi_y_du | `CHECK ((((bai_y IS NULL) = (nhan_y IS NULL)) AND ((bai_y IS NULL) = (cau_hoi_y IS NULL))))` |
| hinh_hoc_cau_lop | hinh_hoc_cau_lop_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| hinh_hoc_cau_so_do | hinh_hoc_cau_so_do_mau_chot_check | `CHECK ((btrim(mau_chot) <> ''::text))` |
| hinh_hoc_cau_so_do | hinh_hoc_cau_so_do_nut_check | `CHECK (_hh_so_do_hop_le(nut))` |
| hinh_hoc_cum_tien_de | hinh_hoc_cum_tien_de_check | `CHECK ((ma_cum <> tien_de_ma_cum))` |
| hinh_mo_hinh | hinh_mo_hinh_cap_mo_hinh_check | `CHECK (((cap_mo_hinh >= 1) AND (cap_mo_hinh <= 4)))` |
| hinh_mo_hinh_cha | hinh_mo_hinh_cha_check | `CHECK ((mo_hinh_id <> cha_id))` |
| hinh_nhom_bai_su_kien | hinh_nhom_bai_su_kien_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| hinh_nhom_mo_hinh | hinh_nhom_mo_hinh_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| hinh_y_nhan_de_xuat | hinh_y_nhan_de_xuat_ly_do_check | `CHECK ((btrim(ly_do) <> ''::text))` |
| ho_so_ghi_chu | ho_so_ghi_chu_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| hoahoc_ban_do | hoahoc_ban_do_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_cau_thieu_dang | hoahoc_bdm_cau_thieu_dang_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_chu_de | hoahoc_bdm_chu_de_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_chu_de | hoahoc_bdm_chu_de_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| hoahoc_bdm_chuyen_de | hoahoc_bdm_chuyen_de_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_chuyen_de | hoahoc_bdm_chuyen_de_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| hoahoc_bdm_dang_bai | hoahoc_bdm_dang_bai_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_dang_bai | hoahoc_bdm_dang_bai_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| hoahoc_bdm_de_xuat | hoahoc_bdm_de_xuat_dang2_khac | `CHECK (((dang_bai_id_2 IS NULL) OR (dang_bai_id_2 <> dang_bai_id)))` |
| hoahoc_bdm_de_xuat | hoahoc_bdm_de_xuat_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_gan_cau | hoahoc_bdm_gan_cau_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_kiem_mau | hoahoc_bdm_kiem_mau_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_log | hoahoc_bdm_log_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_nhom | hoahoc_bdm_nhom_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_nhom | hoahoc_bdm_nhom_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| hoahoc_bdm_nhom_tien_de | hoahoc_bdm_nhom_tien_de_check | `CHECK ((nhom_id <> tien_de_nhom_id))` |
| hoahoc_bdm_nhom_tien_de | hoahoc_bdm_nhom_tien_de_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_o | hoahoc_bdm_o_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_bdm_tu_choi | hoahoc_bdm_tu_choi_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_cau_form_tn | hoahoc_cau_form_tn_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_cau_hoi | hoahoc_cau_hoi_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_cau_hoi | hoahoc_cau_hoi_muc_cau_check | `CHECK (((muc_cau >= 1) AND (muc_cau <= 5)))` |
| hoahoc_cau_hoi_yeu_cau_giai | hoahoc_cau_hoi_yeu_cau_giai_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_chuyen_de_ly_thuyet | hoahoc_chuyen_de_ly_thuyet_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_cum_bai | hoahoc_cum_bai_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_cum_tien_de | hoahoc_cum_tien_de_check | `CHECK ((ma_cum <> tien_de_ma_cum))` |
| hoahoc_cum_tien_de | hoahoc_cum_tien_de_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_dang_ly_thuyet | hoahoc_dang_ly_thuyet_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_dang_tien_de | hoahoc_dang_tien_de_check | `CHECK ((ma_dang <> tien_de_ma_dang))` |
| hoahoc_dang_tien_de | hoahoc_dang_tien_de_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_de_xuat | hoahoc_de_xuat_hinh_dang | `CHECK ((((loai = 'dang_moi'::text) AND (ten IS NOT NULL) AND (mo_ta_ngan IS NOT NULL) AND (ma_dang IS NULL)) OR ((loai = 'cum_moi'::text) AND (ten IS NOT NULL) AND (ma_dang IS NOT NULL)) OR ((loai = 'trao_doi'::text) AND (ten IS NULL))))` |
| hoahoc_de_xuat | hoahoc_de_xuat_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_de_xuat_cau | hoahoc_de_xuat_cau_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_de_xuat_quyet_dinh | hoahoc_de_xuat_qd_tra_loi | `CHECK (((hanh_dong <> ALL (ARRAY['bac'::text, 'tra_loi'::text])) OR (NULLIF(btrim(tra_loi), ''::text) IS NOT NULL)))` |
| hoahoc_de_xuat_quyet_dinh | hoahoc_de_xuat_quyet_dinh_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoahoc_mcq_rule | hoahoc_mcq_rule_kho_chk | `CHECK ((kho = 'hoahoc'::text))` |
| hoc_phi_phat_sinh | hoc_phi_phat_sinh_dung_loai | `CHECK ((((loai = 'lop'::text) AND (lop_id IS NOT NULL) AND (hoc_sinh_id IS NULL)) OR ((loai = 'ca_nhan'::text) AND (hoc_sinh_id IS NOT NULL) AND (lop_id IS NULL))))` |
| hoi_dap_bot | hoi_dap_bot_id_check | `CHECK ((id = 1))` |
| hs_ep_cap_nhat | hs_ep_cap_nhat_id_check | `CHECK ((id = 1))` |
| hs_giai_thuong | hs_giai_thuong_xu_check | `CHECK ((xu >= 0))` |
| hs_giao_dien | hs_giao_dien_hinh_nen_check | `CHECK ((hinh_nen ~ '^[a-z0-9_]{1,40}$'::text))` |
| hs_huy_hieu_dat | hs_huy_hieu_dat_lan_check | `CHECK ((lan >= 1))` |
| hs_huy_hieu_dat | hs_huy_hieu_dat_sao_check | `CHECK (((sao >= 1) AND (sao <= 5)))` |
| hs_huy_hieu_khoe | hs_huy_hieu_khoe_vi_tri_check | `CHECK (((vi_tri >= 1) AND (vi_tri <= 3)))` |
| hs_level | hs_level_level_check | `CHECK (((level >= 0) AND (level <= 4)))` |
| hs_level_log | hs_level_log_level_chot_check | `CHECK (((level_chot >= 0) AND (level_chot <= 4)))` |
| hs_level_log | hs_level_log_level_cu_check | `CHECK (((level_cu >= 0) AND (level_cu <= 4)))` |
| hs_level_log | hs_level_log_level_may_de_xuat_check | `CHECK (((level_may_de_xuat >= 0) AND (level_may_de_xuat <= 4)))` |
| hs_lich_ranh | hs_lich_ranh_dong_ck | `CHECK ((((dong_at IS NULL) = (dong_boi IS NULL)) AND ((dong_at IS NULL) = (hieu_luc_den IS NULL))))` |
| hs_lich_ranh | hs_lich_ranh_gio_ck | `CHECK ((gio_den > gio_tu))` |
| hs_lich_ranh | hs_lich_ranh_lap_ck | `CHECK ((((lap = 'hang_tuan'::text) = (thu IS NOT NULL)) AND ((lap = 'mot_ngay'::text) = (ngay IS NOT NULL))))` |
| hs_lich_ranh | hs_lich_ranh_thu_check | `CHECK (((thu >= 2) AND (thu <= 8)))` |
| hs_moi_buoc | hs_moi_buoc_mau_check | `CHECK ((mau ~ '^#[0-9a-fA-F]{6}$'::text))` |
| hs_moi_buoc | hs_moi_buoc_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| hs_ranh_lich_su | hs_ranh_lich_su_thu_check | `CHECK (((thu >= 2) AND (thu <= 8)))` |
| hs_thanh_tuu_thang | hs_thanh_tuu_thang_thang_check | `CHECK ((thang ~ '^\d{4}-\d{2}$'::text))` |
| hs_tutorial | hs_tutorial_chuong_check | `CHECK (((length(chuong) >= 1) AND (length(chuong) <= 40)))` |
| hsta_chot | hsta_chot_diem_chot_check | `CHECK (((diem_chot >= (0)::numeric) AND (diem_chot <= (100)::numeric)))` |
| hsta_chot | hsta_chot_ky_check | `CHECK ((ky = (date_trunc('month'::text, (ky)::timestamp with time zone))::date))` |
| hsta_ghi_them | hsta_ghi_them_ky_check | `CHECK ((ky = (date_trunc('month'::text, (ky)::timestamp with time zone))::date))` |
| hsta_ghi_them | hsta_ghi_them_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| hsta_ghi_them | hsta_ghi_them_so_gio_check | `CHECK ((so_gio > (0)::numeric))` |
| huy_hieu_thang_sao | huy_hieu_thang_sao_sao_check | `CHECK (((sao >= 1) AND (sao <= 5)))` |
| kho_bai_y | kho_bai_y_kho_check | `CHECK ((kho = 'dai'::text))` |
| kho_bai_y | kho_bai_y_mon_check | `CHECK ((btrim(mon) <> ''::text))` |
| kho_cau_chuyen_kho | kho_cau_chuyen_kho_check | `CHECK ((kho_cu <> kho_moi))` |
| kho_cau_chuyen_kho | kho_cau_chuyen_kho_mon_check | `CHECK ((mon <> ''::text))` |
| kho_cau_tag | kho_cau_tag_ma_check | `CHECK ((btrim(ma) <> ''::text))` |
| kho_cau_tag | kho_cau_tag_mon_check | `CHECK ((mon <> ''::text))` |
| kho_cau_tag | kho_cau_tag_tag_check | `CHECK ((tag = 'standard'::text))` |
| kho_de_sau | kho_de_sau_ma_check | `CHECK ((btrim(ma) <> ''::text))` |
| kho_hinh_lenh_ve | kho_hinh_lenh_ve_mon_check | `CHECK ((mon <> ''::text))` |
| kho_hinh_nguon | kho_hinh_nguon_ma_loi_check | `CHECK ((ma_loi ~ '^[a-f]{1,6}$'::text))` |
| kho_hinh_nguon | kho_hinh_nguon_ma_loi_ck | `CHECK (((nguon = 've_lai'::text) = (ma_loi IS NOT NULL)))` |
| kho_hinh_nguon | kho_hinh_nguon_mon_check | `CHECK ((mon <> ''::text))` |
| kho_nhan_loc | kho_nhan_loc_nhanh_check | `CHECK ((nhanh = 'hinh'::text))` |
| kho_nhan_loc | kho_nhan_loc_ten_check | `CHECK (((btrim(ten) <> ''::text) AND (char_length(ten) <= 40)))` |
| kho_nhan_xet | kho_nhan_xet_ma_check | `CHECK ((btrim(ma) <> ''::text))` |
| kho_nhan_xet | kho_nhan_xet_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| kho_nhan_xet_xu_ly | kho_nhan_xet_xu_ly_ghi_chu_check | `CHECK ((btrim(ghi_chu) <> ''::text))` |
| kho_test_cau | kho_test_cau_check | `CHECK (((nguon = 'chon'::text) = (boi IS NOT NULL)))` |
| kho_test_cau | kho_test_cau_check1 | `CHECK (((nguon = 'bai_test'::text) = (tai_lieu_id IS NOT NULL)))` |
| kho_test_cau | kho_test_cau_ma_check | `CHECK ((btrim(ma) <> ''::text))` |
| kho_test_cau | kho_test_cau_mon_check | `CHECK ((mon <> ''::text))` |
| khtn_ban_do | khtn_ban_do_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_cau_thieu_dang | khtn_bdm_cau_thieu_dang_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_chu_de | khtn_bdm_chu_de_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_chu_de | khtn_bdm_chu_de_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| khtn_bdm_chuyen_de | khtn_bdm_chuyen_de_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_chuyen_de | khtn_bdm_chuyen_de_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| khtn_bdm_dang_bai | khtn_bdm_dang_bai_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_dang_bai | khtn_bdm_dang_bai_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| khtn_bdm_de_xuat | khtn_bdm_de_xuat_dang2_khac | `CHECK (((dang_bai_id_2 IS NULL) OR (dang_bai_id_2 <> dang_bai_id)))` |
| khtn_bdm_de_xuat | khtn_bdm_de_xuat_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_gan_cau | khtn_bdm_gan_cau_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_kiem_mau | khtn_bdm_kiem_mau_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_log | khtn_bdm_log_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_nhom | khtn_bdm_nhom_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_nhom | khtn_bdm_nhom_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| khtn_bdm_nhom_tien_de | khtn_bdm_nhom_tien_de_check | `CHECK ((nhom_id <> tien_de_nhom_id))` |
| khtn_bdm_nhom_tien_de | khtn_bdm_nhom_tien_de_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_o | khtn_bdm_o_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_bdm_tu_choi | khtn_bdm_tu_choi_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_cau_form_tn | khtn_cau_form_tn_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_cau_hoi | khtn_cau_hoi_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_cau_hoi | khtn_cau_hoi_muc_cau_check | `CHECK (((muc_cau >= 1) AND (muc_cau <= 5)))` |
| khtn_cau_hoi_yeu_cau_giai | khtn_cau_hoi_yeu_cau_giai_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_chuyen_de_ly_thuyet | khtn_chuyen_de_ly_thuyet_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_cum_bai | khtn_cum_bai_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_cum_tien_de | khtn_cum_tien_de_check | `CHECK ((ma_cum <> tien_de_ma_cum))` |
| khtn_cum_tien_de | khtn_cum_tien_de_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_dang_ly_thuyet | khtn_dang_ly_thuyet_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_dang_tien_de | khtn_dang_tien_de_check | `CHECK ((ma_dang <> tien_de_ma_dang))` |
| khtn_dang_tien_de | khtn_dang_tien_de_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_de_xuat | khtn_de_xuat_hinh_dang | `CHECK ((((loai = 'dang_moi'::text) AND (ten IS NOT NULL) AND (mo_ta_ngan IS NOT NULL) AND (ma_dang IS NULL)) OR ((loai = 'cum_moi'::text) AND (ten IS NOT NULL) AND (ma_dang IS NOT NULL)) OR ((loai = 'trao_doi'::text) AND (ten IS NULL))))` |
| khtn_de_xuat | khtn_de_xuat_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_de_xuat_cau | khtn_de_xuat_cau_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_de_xuat_quyet_dinh | khtn_de_xuat_qd_tra_loi | `CHECK (((hanh_dong <> ALL (ARRAY['bac'::text, 'tra_loi'::text])) OR (NULLIF(btrim(tra_loi), ''::text) IS NOT NULL)))` |
| khtn_de_xuat_quyet_dinh | khtn_de_xuat_quyet_dinh_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| khtn_mcq_rule | khtn_mcq_rule_kho_chk | `CHECK ((kho = 'khtn'::text))` |
| ky_hoc | ky_hoc_check | `CHECK ((tu_thang <= den_thang))` |
| ky_hoc | ky_hoc_den_thang_check | `CHECK ((den_thang ~ '^\d{4}-(0[1-9]\|1[0-2])$'::text))` |
| ky_hoc | ky_hoc_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| ky_hoc | ky_hoc_tu_thang_check | `CHECK ((tu_thang ~ '^\d{4}-(0[1-9]\|1[0-2])$'::text))` |
| ky_thi | ky_thi_he_so_check | `CHECK ((he_so = ANY (ARRAY[1, 2])))` |
| lich_khoi_chot | lich_khoi_chot_tuan_check | `CHECK ((EXTRACT(isodow FROM tuan) = (1)::numeric))` |
| lich_test_khung | lich_test_khung_check | `CHECK ((gio_ket_thuc > gio_bat_dau))` |
| lich_test_khung | lich_test_khung_gio_bat_dau_check | `CHECK (((((EXTRACT(minute FROM gio_bat_dau))::integer % 15) = 0) AND (EXTRACT(second FROM gio_bat_dau) = (0)::numeric)))` |
| lich_test_khung | lich_test_khung_gio_ket_thuc_check | `CHECK (((((EXTRACT(minute FROM gio_ket_thuc))::integer % 15) = 0) AND (EXTRACT(second FROM gio_ket_thuc) = (0)::numeric)))` |
| lich_test_khung | lich_test_khung_thu_check | `CHECK (((thu >= 1) AND (thu <= 7)))` |
| lich_thi_lon | lich_thi_lon_khoi_check | `CHECK ((cardinality(khoi) > 0))` |
| lich_thi_lon | lich_thi_lon_ten_check | `CHECK ((length(btrim(ten)) > 0))` |
| lich_truc_bo_tro | lich_truc_bo_tro_gio | `CHECK ((gio_ket_thuc > gio_bat_dau))` |
| lich_truc_bo_tro | lich_truc_bo_tro_pham_vi | `CHECK (((khoi IS NOT NULL) AND (bac IS NOT NULL)))` |
| lich_truc_bo_tro | lich_truc_bo_tro_so_ta_check | `CHECK (((so_ta >= 1) AND (so_ta <= 2)))` |
| lich_truc_bo_tro | lich_truc_bo_tro_suc_chua_check | `CHECK (((suc_chua IS NULL) OR (suc_chua > 0)))` |
| lich_truc_bo_tro | lich_truc_bo_tro_thu_check | `CHECK (((thu >= 2) AND (thu <= 8)))` |
| lop | lop_mon_khoi_hop_le | `CHECK (_mon_khoi_hop_le(mon, khoi))` |
| lop_bo_tro_lich | lop_bo_tro_lich_gio_ck | `CHECK ((gio_ket_thuc > gio_bat_dau))` |
| lop_bo_tro_lich | lop_bo_tro_lich_hl_ck | `CHECK (((hieu_luc_den IS NULL) OR (hieu_luc_den >= hieu_luc_tu)))` |
| lop_bo_tro_lich | lop_bo_tro_lich_thu_check | `CHECK (((thu >= 2) AND (thu <= 8)))` |
| luyen_gioi_han | luyen_gioi_han_id_check | `CHECK ((id = 1))` |
| luyen_gioi_han | luyen_gioi_han_muc_do_de_toi_da_check | `CHECK (((muc_do_de_toi_da >= 0) AND (muc_do_de_toi_da <= 5)))` |
| luyen_gioi_han | luyen_gioi_han_tran_cau_ngay_check | `CHECK (((tran_cau_ngay >= 1) AND (tran_cau_ngay <= 1000)))` |
| may_man_hs_luot | may_man_hs_luot_exp_check | `CHECK ((exp >= 0))` |
| may_man_luot | may_man_luot_tien_check | `CHECK ((tien >= 0))` |
| mtt_cong_bo_lai | mtt_cong_bo_lai_ly_do_check | `CHECK ((btrim(ly_do) <> ''::text))` |
| mtt_gui_ph | mtt_gui_ph_tuan_thu_hai | `CHECK ((tuan = (date_trunc('week'::text, (tuan)::timestamp with time zone))::date))` |
| muc_nang_luc | muc_nang_luc_muc_check | `CHECK (((muc >= 1) AND (muc <= 3)))` |
| nhan_su_nhac_viec | nhan_su_nhac_viec_noi_dung_check | `CHECK (((length(btrim(noi_dung)) >= 1) AND (length(btrim(noi_dung)) <= 200)))` |
| nhan_su_order | nhan_su_order_check | `CHECK ((nguoi_dat_id <> nguoi_nhan_id))` |
| nhan_su_order | nhan_su_order_noi_dung_check | `CHECK (((length(btrim(noi_dung)) >= 1) AND (length(btrim(noi_dung)) <= 1000)))` |
| nhan_su_plan | nhan_su_plan_chuyen_thanh_check | `CHECK (((chuyen_thanh IS NULL) OR (chuyen_thanh ~ '^(task\|order):[0-9a-f-]{36}$'::text)))` |
| nhan_su_plan | nhan_su_plan_ghi_chu_check | `CHECK (((ghi_chu IS NULL) OR (length(ghi_chu) <= 4000)))` |
| nhan_su_plan | nhan_su_plan_noi_dung_check | `CHECK (((length(btrim(noi_dung)) >= 1) AND (length(btrim(noi_dung)) <= 500)))` |
| nt_ban_viec | nt_ban_viec_check | `CHECK ((chu <> nguoi))` |
| nt_ban_viec | nt_ban_viec_n_check | `CHECK ((n >= 0))` |
| nt_ban_viec | nt_ban_viec_o_check | `CHECK (((o >= 0) AND (o < 12)))` |
| nt_cau_hinh | nt_cau_hinh_gio_doi_ngay_check | `CHECK (((gio_doi_ngay >= 0) AND (gio_doi_ngay <= 23)))` |
| nt_cau_hinh | nt_cau_hinh_gio_toi_da_phut_check | `CHECK (((gio_toi_da_phut >= 1) AND (gio_toi_da_phut <= 1440)))` |
| nt_cau_hinh | nt_cau_hinh_id_check | `CHECK ((id = 1))` |
| nt_cau_hinh | nt_cau_hinh_xu_phut_toi_thieu_check | `CHECK (((xu_phut_toi_thieu >= 0) AND (xu_phut_toi_thieu <= 120)))` |
| nt_cau_hinh | nt_cau_hinh_xu_toi_da_ngay_check | `CHECK (((xu_toi_da_ngay >= 0) AND (xu_toi_da_ngay <= 100)))` |
| nt_cau_hinh | nt_cau_hinh_xu_toi_da_thang_check | `CHECK (((xu_toi_da_thang >= 0) AND (xu_toi_da_thang <= 1000)))` |
| nt_dht | nt_dht_da_tieu_check | `CHECK ((da_tieu >= 0))` |
| nt_gio_choi | nt_gio_choi_giay_check | `CHECK ((giay >= 0))` |
| nt_luu | nt_luu_state_check | `CHECK ((octet_length((state)::text) <= 262144))` |
| nt_tang_toc_de | nt_tang_toc_de_dung_check | `CHECK ((cardinality(dung) = 3))` |
| nt_tang_toc_de | nt_tang_toc_de_ma_cau_check | `CHECK ((cardinality(ma_cau) = 3))` |
| nt_tang_toc_de | nt_tang_toc_de_muc_tieu_check | `CHECK ((muc_tieu = 'may'::text))` |
| nt_tang_toc_nop | nt_tang_toc_nop_giam_check | `CHECK (((giam >= (0)::numeric) AND (giam <= (1)::numeric)))` |
| nt_tang_toc_nop | nt_tang_toc_nop_so_dung_check | `CHECK (((so_dung >= 0) AND (so_dung <= 3)))` |
| nt_thu_hoi_phan | nt_thu_hoi_phan_so_bao_check | `CHECK ((so_bao > 0))` |
| nt_xu | nt_xu_da_nhan_check | `CHECK ((da_nhan > 0))` |
| nt_xu | nt_xu_thang_check | `CHECK ((thang ~ '^[0-9]{4}-[0-9]{2}$'::text))` |
| phan_cong_ca | phan_cong_ca_thu_check | `CHECK (((thu >= 2) AND (thu <= 8)))` |
| phien_phieu | phien_phieu_lenh_check | `CHECK (((jsonb_typeof(lenh) = 'array'::text) AND ((jsonb_array_length(lenh) >= 1) AND (jsonb_array_length(lenh) <= 200))))` |
| phien_phieu | phien_phieu_tieu_de_check | `CHECK ((btrim(tieu_de) <> ''::text))` |
| qlht_doi_qua | qlht_doi_qua_so_luong_check | `CHECK ((so_luong > 0))` |
| qlht_qua | qlht_qua_gia_xu_check | `CHECK ((gia_xu > 0))` |
| qlht_qua_order | qlht_qua_order_gia_xu_check | `CHECK ((gia_xu > 0))` |
| qlht_xu_ledger | qlht_xu_ledger_amount_check | `CHECK ((amount <> 0))` |
| qlht_xu_ledger | qlht_xu_ledger_nguoi_tao_may | `CHECK (((nguoi_tao IS NOT NULL) OR (loai = ANY (ARRAY['chot_thang'::text, 'chot_lai'::text, 'nong_trai'::text, 'giai_thuong'::text, 'nghi_ve_0'::text]))))` |
| rank_bac | rank_bac_bac_check | `CHECK (((bac >= 1) AND (bac <= 10)))` |
| rank_len_bac | rank_len_bac_bac_check | `CHECK (((bac >= 2) AND (bac <= 10)))` |
| rank_thang_mat_et | rank_thang_mat_et_thang_check | `CHECK ((thang ~ '^\d{4}-\d{2}$'::text))` |
| sau_gio_ta_note | sau_gio_ta_note_noi_dung_check | `CHECK ((length(btrim(noi_dung)) > 0))` |
| shop_vat_pham | shop_vat_pham_gia_diem_check | `CHECK ((gia_diem > 0))` |
| sk_xu | sk_xu_so_xu_check | `CHECK ((so_xu <> 0))` |
| sk_xu | sk_xu_van_chi_game | `CHECK (((van IS NULL) OR (nguon = 'game'::text)))` |
| sotay_cong_thuc | sotay_cong_thuc_bang_check | `CHECK (((bang IS NULL) OR (jsonb_typeof(bang) = 'array'::text)))` |
| sotay_cong_thuc | sotay_cong_thuc_bien_check | `CHECK (((bien IS NULL) OR (jsonb_typeof(bien) = 'array'::text)))` |
| sotay_cong_thuc | sotay_cong_thuc_check | `CHECK (((trang_thai <> 'tra_ve'::text) OR (btrim(COALESCE(ly_do_tra_ve, ''::text)) <> ''::text)))` |
| sotay_cong_thuc | sotay_cong_thuc_nham_check | `CHECK (((nham IS NULL) OR (jsonb_typeof(nham) = 'array'::text)))` |
| sotay_cong_thuc | sotay_cong_thuc_noi_dung_check | `CHECK ((btrim(noi_dung) <> ''::text))` |
| sotay_cong_thuc | sotay_cong_thuc_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| sotay_cong_thuc | sotay_cong_thuc_vd_check | `CHECK (((vd IS NULL) OR (jsonb_typeof(vd) = 'object'::text)))` |
| sotay_cong_thuc | sotay_cong_thuc_y_check | `CHECK (((y IS NULL) OR (jsonb_typeof(y) = 'array'::text)))` |
| sotay_ct_chu_de | sotay_ct_chu_de_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| sotay_ct_hinh | sotay_ct_hinh_mo_ta_check | `CHECK ((btrim(mo_ta) <> ''::text))` |
| sotay_ct_hinh | sotay_ct_hinh_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| sotay_ct_hinh | sotay_ct_hinh_ve_check | `CHECK (((ve IS NULL) OR (ve ~ '^\[[a-z0-9]+:[^\]]*\]$'::text)))` |
| ta_cham_cong | ta_cham_cong_check | `CHECK (((ra_at IS NULL) OR (ra_at >= vao_at)))` |
| ta_cham_cong | ta_cham_cong_check1 | `CHECK (((vao_chot IS NULL) OR (ra_chot IS NULL) OR (ra_chot >= vao_chot)))` |
| ta_cong_viec | ta_cong_viec_check | `CHECK (((gio_bat_dau IS NULL) OR (gio_ket_thuc IS NULL) OR (gio_ket_thuc > gio_bat_dau)))` |
| ta_don_gia | ta_don_gia_check | `CHECK (((si_den IS NULL) OR ((si_tu IS NOT NULL) AND (si_den >= si_tu))))` |
| ta_don_gia | ta_don_gia_gia_tri_check | `CHECK ((gia_tri >= (0)::numeric))` |
| ta_dot_khai_bu | ta_dot_khai_bu_check | `CHECK ((den >= tu))` |
| ta_luong_ky | ta_luong_ky_check | `CHECK (((mo_lai_at IS NULL) = (ly_do_mo_lai IS NULL)))` |
| ta_luong_ky | ta_luong_ky_ky_check | `CHECK ((ky = (date_trunc('month'::text, (ky)::timestamp with time zone))::date))` |
| ta_luong_ky | ta_luong_ky_lan_check | `CHECK ((lan >= 1))` |
| ta_luong_lop | ta_luong_lop_hieu_luc_tu_check | `CHECK ((EXTRACT(day FROM hieu_luc_tu) = (1)::numeric))` |
| ta_luong_lop | ta_luong_lop_muc_check | `CHECK ((muc >= (0)::numeric))` |
| tai_lieu_phan | tai_lieu_phan_lui_bac_check | `CHECK ((lui_bac = ANY (ARRAY[1, 2])))` |
| tai_lieu_phan | tai_lieu_phan_van_ban_du_check | `CHECK (((loai_phan <> 'van_ban'::text) OR ((cha_id IS NOT NULL) AND (btrim(COALESCE(tieu_de, ''::text)) <> ''::text) AND (btrim(COALESCE(noi_dung, ''::text)) <> ''::text))))` |
| tai_lieu_tag | tai_lieu_tag_mon_check | `CHECK ((mon <> ''::text))` |
| tai_lieu_tag | tai_lieu_tag_tag_check | `CHECK ((tag = 'standard'::text))` |
| task_phat_trien | task_phat_trien_check | `CHECK ((nguoi_giao_id <> nguoi_lam_id))` |
| task_phat_trien | task_phat_trien_check1 | `CHECK (((trang_thai = 'da_duyet'::text) = (ket_qua_pct IS NOT NULL)))` |
| task_phat_trien | task_phat_trien_ket_qua_pct_check | `CHECK (((ket_qua_pct >= (0)::numeric) AND (ket_qua_pct <= (100)::numeric)))` |
| task_phat_trien | task_phat_trien_tieu_de_check | `CHECK (((length(btrim(tieu_de)) >= 1) AND (length(btrim(tieu_de)) <= 200)))` |
| task_xin_gia_han | task_xin_gia_han_check | `CHECK ((han_de_xuat > han_cu))` |
| task_xin_gia_han | task_xin_gia_han_check1 | `CHECK (((trang_thai = 'cho'::text) = (quyet_at IS NULL)))` |
| task_xin_gia_han | task_xin_gia_han_check2 | `CHECK (((trang_thai = 'dong_y'::text) = (han_chot IS NOT NULL)))` |
| task_xin_gia_han | task_xin_gia_han_ly_do_check | `CHECK (((length(btrim(ly_do)) >= 1) AND (length(btrim(ly_do)) <= 300)))` |
| test_dau_vao_thoi_luong | test_dau_vao_thoi_luong_khoi_check | `CHECK (_ts_lop_hop_le(khoi))` |
| test_dau_vao_thoi_luong | test_dau_vao_thoi_luong_thoi_luong_phut_check | `CHECK ((thoi_luong_phut = ANY (ARRAY[45, 60, 75, 90, 120])))` |
| tg_lien_ket | tg_lien_ket_check | `CHECK (((den_at IS NULL) OR (den_at >= tu_at)))` |
| the_gioi_bai_khoe | the_gioi_bai_khoe_tin_khoa_check | `CHECK ((tin_khoa ~ '^[a-z_]+:'::text))` |
| the_gioi_binh_luan | the_gioi_binh_luan_mot_noi_dung | `CHECK (((noi_dung_ma IS NULL) <> (noi_dung_tu_do IS NULL)))` |
| the_gioi_binh_luan | the_gioi_binh_luan_noi_dung_tu_do_check | `CHECK (((noi_dung_tu_do IS NULL) OR ((length(noi_dung_tu_do) >= 2) AND (length(noi_dung_tu_do) <= 120))))` |
| the_gioi_binh_luan | the_gioi_binh_luan_tin_khoa_check | `CHECK ((tin_khoa ~ '^[a-z_]+:'::text))` |
| the_gioi_danh_muc | the_gioi_danh_muc_ma_check | `CHECK ((ma ~ '^[a-z0-9_]{1,40}$'::text))` |
| the_gioi_danh_muc | the_gioi_danh_muc_nhan_check | `CHECK (((loai = 'icon'::text) = (nhan IS NOT NULL)))` |
| the_gioi_danh_muc | the_gioi_danh_muc_noi_dung_check | `CHECK ((length(btrim(noi_dung)) > 0))` |
| the_gioi_khen | the_gioi_khen_cau_thoi_dung | `CHECK ((cau_ma IS NULL))` |
| the_gioi_khen | the_gioi_khen_check | `CHECK (((hs_id IS NULL) <> (ns_id IS NULL)))` |
| the_gioi_khen | the_gioi_khen_hs_co_icon | `CHECK (((ns_id IS NOT NULL) OR (icon_ma IS NOT NULL)))` |
| the_gioi_khen | the_gioi_khen_tin_khoa_check | `CHECK ((tin_khoa ~ '^[a-z_]+:'::text))` |
| the_gioi_tin_luu_moc | the_gioi_tin_luu_moc_id_check | `CHECK ((id = 1))` |
| thoi_khoa_bieu | thoi_khoa_bieu_thu_check | `CHECK (((thu >= 2) AND (thu <= 8)))` |
| thong_bao_ph | chk_scope_ca_nhan | `CHECK (((scope <> 'ca_nhan'::text) OR (hoc_sinh_id IS NOT NULL)))` |
| thong_bao_ph | chk_scope_khoi | `CHECK (((scope <> 'khoi'::text) OR (khoi IS NOT NULL)))` |
| thong_bao_ph | chk_scope_lop | `CHECK (((scope <> 'lop'::text) OR (lop_id IS NOT NULL)))` |
| thu_thach_luot | thu_thach_luot_check | `CHECK (((diem >= 0) AND (diem <= diem_goc)))` |
| thu_thach_luot | thu_thach_luot_so_cau_check | `CHECK ((so_cau > 0))` |
| thu_thach_luot | thu_thach_luot_so_dung_check | `CHECK ((so_dung >= 0))` |
| tinh_san_dang_ky | tinh_san_dang_ky_chu_ky_phut_check | `CHECK ((chu_ky_phut >= 1))` |
| tinh_san_dang_ky | tinh_san_dang_ky_ngan_sach_giay_check | `CHECK (((ngan_sach_giay >= 1) AND (ngan_sach_giay <= 100)))` |
| toan_de_thi_cau | toan_de_thi_cau_1_of_2_check | `CHECK ((num_nonnulls(ma_cau_dai, ma_cau_hgt) = 1))` |
| troly_nhan_dinh | troly_nhan_dinh_gac_ck | `CHECK (((quyet_dinh = 'gac'::text) = (gac_den IS NOT NULL)))` |
| troly_ra_soat | troly_ra_soat_gac_ck | `CHECK (((ket_luan = 'gac'::text) = (gac_den IS NOT NULL)))` |
| truong_hoc_dm | truong_hoc_dm_cap_check | `CHECK ((cap <@ ARRAY['tieu_hoc'::text, 'thcs'::text, 'thpt'::text]))` |
| truong_hoc_dm | truong_hoc_dm_ten_check | `CHECK (((length(btrim(ten)) >= 2) AND (length(btrim(ten)) <= 120)))` |
| tsa_cum_tien_de | khtn_cum_tien_de_check | `CHECK ((ma_cum <> tien_de_ma_cum))` |
| tsa_dang_tien_de | khtn_dang_tien_de_check | `CHECK ((ma_dang <> tien_de_ma_dang))` |
| tu_cam | tu_cam_check | `CHECK (((cach <> 'dinh'::text) OR (mau !~ ' '::text)))` |
| tu_cam | tu_cam_mau_check | `CHECK (((mau = lower(mau)) AND (mau = btrim(mau)) AND (mau ~ '^[a-zđàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹ0-9 ]+$'::text)))` |
| vatly_ban_do | vatly_ban_do_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_cau_thieu_dang | vatly_bdm_cau_thieu_dang_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_chu_de | vatly_bdm_chu_de_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_chu_de | vatly_bdm_chu_de_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| vatly_bdm_chuyen_de | vatly_bdm_chuyen_de_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_chuyen_de | vatly_bdm_chuyen_de_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| vatly_bdm_dang_bai | vatly_bdm_dang_bai_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_dang_bai | vatly_bdm_dang_bai_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| vatly_bdm_de_xuat | vatly_bdm_de_xuat_dang2_khac | `CHECK (((dang_bai_id_2 IS NULL) OR (dang_bai_id_2 <> dang_bai_id)))` |
| vatly_bdm_de_xuat | vatly_bdm_de_xuat_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_gan_cau | vatly_bdm_gan_cau_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_kiem_mau | vatly_bdm_kiem_mau_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_log | vatly_bdm_log_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_nhom | vatly_bdm_nhom_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_nhom | vatly_bdm_nhom_ten_check | `CHECK ((btrim(ten) <> ''::text))` |
| vatly_bdm_nhom_tien_de | vatly_bdm_nhom_tien_de_check | `CHECK ((nhom_id <> tien_de_nhom_id))` |
| vatly_bdm_nhom_tien_de | vatly_bdm_nhom_tien_de_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_o | vatly_bdm_o_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_bdm_tu_choi | vatly_bdm_tu_choi_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_cau_form_tn | vatly_cau_form_tn_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_cau_hoi | vatly_cau_hoi_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_cau_hoi | vatly_cau_hoi_muc_cau_check | `CHECK (((muc_cau >= 1) AND (muc_cau <= 5)))` |
| vatly_cau_hoi_yeu_cau_giai | vatly_cau_hoi_yeu_cau_giai_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_chuyen_de_ly_thuyet | vatly_chuyen_de_ly_thuyet_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_cum_bai | vatly_cum_bai_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_cum_tien_de | vatly_cum_tien_de_check | `CHECK ((ma_cum <> tien_de_ma_cum))` |
| vatly_cum_tien_de | vatly_cum_tien_de_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_dang_ly_thuyet | vatly_dang_ly_thuyet_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_dang_tien_de | vatly_dang_tien_de_check | `CHECK ((ma_dang <> tien_de_ma_dang))` |
| vatly_dang_tien_de | vatly_dang_tien_de_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_de_xuat | vatly_de_xuat_hinh_dang | `CHECK ((((loai = 'dang_moi'::text) AND (ten IS NOT NULL) AND (mo_ta_ngan IS NOT NULL) AND (ma_dang IS NULL)) OR ((loai = 'cum_moi'::text) AND (ten IS NOT NULL) AND (ma_dang IS NOT NULL)) OR ((loai = 'trao_doi'::text) AND (ten IS NULL))))` |
| vatly_de_xuat | vatly_de_xuat_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_de_xuat_cau | vatly_de_xuat_cau_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_de_xuat_quyet_dinh | vatly_de_xuat_qd_tra_loi | `CHECK (((hanh_dong <> ALL (ARRAY['bac'::text, 'tra_loi'::text])) OR (NULLIF(btrim(tra_loi), ''::text) IS NOT NULL)))` |
| vatly_de_xuat_quyet_dinh | vatly_de_xuat_quyet_dinh_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| vatly_mcq_rule | vatly_mcq_rule_kho_chk | `CHECK ((kho = 'vatly'::text))` |
| viec_lh_luu_moc | viec_lh_luu_moc_id_check | `CHECK ((id = 1))` |
| xu_thanh_phan | xu_thanh_phan_thang_check | `CHECK ((thang ~ '^\d{4}-(0[1-9]\|1[0-2])$'::text))` |
| zl_danh_tinh | zl_danh_tinh_check | `CHECK (((phu_huynh_id IS NULL) OR (vai = 'phu_huynh'::text)))` |
| zl_danh_tinh | zl_danh_tinh_check1 | `CHECK (((nhan_su_id IS NULL) OR (vai = 'nhan_su'::text)))` |
| zl_luot_doc | zl_luot_doc_check | `CHECK ((den_stt > tu_stt))` |

