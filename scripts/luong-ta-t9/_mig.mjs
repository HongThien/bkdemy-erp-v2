// Áp các migration chấm công/lương TA CHƯA có trên DB, TRONG transaction đang mở của script test (BEGIN … ROLLBACK).
// Từ 14/10 migration gốc 202610122210 đã áp thật ⇒ không chạy lại (create table sẽ chết); file sau thì chạy để test trước khi áp.
import fs from 'fs';
const DS = [
  ['202610122210_ta_cham_cong_va_luong.sql', 'ta_cham_cong'],
  ['202610141233_ta_cham_cong_theo_ngay_phan_cong.sql', 'ta_dot_khai_bu'],
  ['202610141240_ta_cong_cua_toi.sql', null],   // chỉ hàm: dò bằng sổ _migrations
  ['202610141303_ta_luong_nhanh_btvn.sql', null],
  ['202610141527_ta_chot_ky_luong.sql', 'ta_luong_ky'],
  ['202610142016_ta_cong_lop_cua_buoi_bo_tro.sql', null],
  ['202610151130_ta_bo_cham_ingame_va_ban_tin_v2.sql', null],
  ['202610151427_gv_kiem_ta_khong_luong_ta.sql', null],
  ['202610151938_ta_sua_cong_cua_toi.sql', null],
  ['202611041646_ta_don_gia_sua_xoa_va_chup_thong_so.sql', null],
  ['202611041713_ta_bo_tro_trung_gio_tinh_mot_lan.sql', null],
  ['202611041721_ta_cham_cong_chan_trung_va_bam_nham.sql', null],
  ['202611041729_ta_chan_duyet_viec_ca_tu_choi_va_bo_viec_khac.sql', null],
  ['202611042237_ta_loai_viec_co_che_sua_tren_man.sql', null],
  ['202611102253_ta_luong_theo_lop.sql', 'ta_luong_lop'],
  ['202612101731_ta_bo_tro_cong_theo_si_so_ca.sql', null],   // công ca bổ trợ theo sĩ số ca (vắng hết ⇒ ½, 0 em từ 15/11 ⇒ 0)
];
export async function apMigration(c) {
  const da = (await c.query('select ten from _migrations')).rows.map((r) => r.ten);
  const chay = [];
  for (const [file, bang] of DS) {
    if (da.includes(file)) continue;
    const co = bang && (await c.query('select to_regclass($1) is not null as co', ['public.' + bang])).rows[0].co;
    if (co) continue;   // có bảng mà sổ chưa ghi: coi như đã áp
    await c.query(fs.readFileSync('supabase/migrations/' + file, 'utf8'));
    chay.push(file);
  }
  return chay;
}
