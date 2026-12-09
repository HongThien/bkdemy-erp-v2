// LAN ĐỀ XUẤT sang các bản trùng (spec-kho-cau-hoi §20.4). Một nhóm trùng chỉ cần Claude phân dạng MỘT bản; các bản cùng nhóm còn chờ
// (chưa có dạng, chưa có đề xuất, chưa để trống, chưa ở kho) nhận lại đúng đề xuất / dòng để trống đó. Chỉ ghi ĐỀ XUẤT — không gán, không duyệt.
// Gọi trong transaction của nơi gọi (kiem-trung.mjs, so-phan-dang/nap-de-xuat.mjs). Chạy lại bao nhiêu lần cũng ra cùng kết quả.
export async function lanDeXuat(c) {
  const dx = await c.query(`
    insert into dai_bdm_de_xuat (ma_cau, dang_bai_id, chac, ly_do, nguon, dang_bai_id_2, ly_do_2)
    select distinct on (k2.ma_cau) k2.ma_cau, x.dang_bai_id, x.chac, x.ly_do, 'ai', x.dang_bai_id_2, x.ly_do_2
      from kho_cau_trung k
      join kho_cau_trung k2 on k2.kho = k.kho and k2.nhom = k.nhom and k2.go_at is null and k2.ma_cau <> k.ma_cau
      join dai_bdm_de_xuat x on x.ma_cau = k.ma_cau
      join dai_cau_hoi q on q.ma_cau = k2.ma_cau and q.xoa_at is null and not q.da_duyet and q.loai_cau is distinct from 'dung_sai'
     where k.kho = 'dai' and k.go_at is null
       and not exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = k2.ma_cau)
       and not exists (select 1 from dai_bdm_de_xuat y where y.ma_cau = k2.ma_cau)
       and not exists (select 1 from dai_bdm_cau_thieu_dang y where y.ma_cau = k2.ma_cau)
     order by k2.ma_cau, k.ma_cau
    on conflict (ma_cau) do nothing`)
  const td = await c.query(`
    insert into dai_bdm_cau_thieu_dang (ma_cau, ly_do, nguon, chu_de_id)
    select distinct on (k2.ma_cau) k2.ma_cau, x.ly_do, 'ai', x.chu_de_id
      from kho_cau_trung k
      join kho_cau_trung k2 on k2.kho = k.kho and k2.nhom = k.nhom and k2.go_at is null and k2.ma_cau <> k.ma_cau
      join dai_bdm_cau_thieu_dang x on x.ma_cau = k.ma_cau
      join dai_cau_hoi q on q.ma_cau = k2.ma_cau and q.xoa_at is null and not q.da_duyet and q.loai_cau is distinct from 'dung_sai'
     where k.kho = 'dai' and k.go_at is null
       and not exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = k2.ma_cau)
       and not exists (select 1 from dai_bdm_de_xuat y where y.ma_cau = k2.ma_cau)
       and not exists (select 1 from dai_bdm_cau_thieu_dang y where y.ma_cau = k2.ma_cau)
     order by k2.ma_cau, k.ma_cau
    on conflict (ma_cau) do nothing`)
  const ds = await c.query(`
    insert into bdm_ds_de_xuat (kho, ma_cau, chu_de_id, chac, ly_do, nguon)
    select distinct on (k2.ma_cau) 'dai', k2.ma_cau, x.chu_de_id, x.chac, x.ly_do, 'ai'
      from kho_cau_trung k
      join kho_cau_trung k2 on k2.kho = k.kho and k2.nhom = k.nhom and k2.go_at is null and k2.ma_cau <> k.ma_cau
      join bdm_ds_de_xuat x on x.kho = 'dai' and x.ma_cau = k.ma_cau
      join dai_cau_hoi q on q.ma_cau = k2.ma_cau and q.xoa_at is null and not q.da_duyet and q.loai_cau = 'dung_sai'
     where k.kho = 'dai' and k.go_at is null
       and not exists (select 1 from dai_bdm_kho_ds g where g.ma_cau in (k2.ma_cau, coalesce(q.parent_ma_cau, k2.ma_cau)))
       and not exists (select 1 from bdm_ds_de_xuat y where y.kho = 'dai' and y.ma_cau = k2.ma_cau)
     order by k2.ma_cau, k.ma_cau
    on conflict (kho, ma_cau) do nothing`)
  return { de_xuat: dx.rowCount, de_trong: td.rowCount, dung_sai: ds.rowCount }
}
