// Seam CHẤM CÔNG + LƯƠNG TRỢ GIẢNG (spec-cham-cong-ta.md, Thùy chốt 12–14/10). Mọi luật nằm ở Postgres
// (mig 202610122210 · 202610141233 · 202610141240): khớp lịch, làm hộ ai, cờ, 24 giờ / đợt khai lùi, lương.
// Client chỉ gọi hàm + hiển thị (CLAUDE.md §2.0). Chữ trên app: Checkin / Checkout · Ghi công / Đã ghi công.
import { supabase } from './supabase'

export type LoaiViec = { ma: string; ten: string; nhom: 'package' | 'ngoai_package'; tinh_vao: string; don_vi: 'buoi' | 'gio'; can_lop: boolean; can_hs: boolean; thu_tu: number }
export type GoiY = {
  nguon: 'buoi_thuong' | 'ca_bo_tro' | 'buoi_bo_tro' | 'ca_sau_gio'; loai_viec: string; lop_id: string | null; ten_lop: string | null
  buoi_hoc_id: string | null; ca_bo_tro_id: string | null; gio_bat_dau: string | null; gio_ket_thuc: string | null
  dang_dien_ra: boolean; da_khai: boolean
}
// Một dòng công (ca có mặt hoặc việc) kèm đối chiếu — cùng hàm với màn duyệt (_ta_doi_chieu).
export type DongCong = {
  loai_dong: 'ca' | 'viec'; id: string; cham_cong_id: string | null; nhan_su_id: string; ho_ten: string; ngay: string
  vao_at: string | null; ra_at: string | null; vao_chot: string | null; ra_chot: string | null; quen_ra: boolean
  khai_bu: boolean; nguon: string; loai_viec: string | null; ten_loai: string | null; lop_id: string | null; ten_lop: string | null
  gio_bat_dau: string | null; gio_ket_thuc: string | null; hoc_sinh: string | null; ghi_chu: string
  khop: boolean | null; co: string[]; lam_ho: string | null; duyet: 'cho_duyet' | 'da_duyet' | 'tu_choi'; ly_do_duyet: string | null
}
export type KhoangKhaiBu = { tu: string; den: string; han: string | null; ghi_chu: string }
export type LuongThang = {
  nhan_su_id: string; ho_ten: string; package_lop: number; bo_tro_gio: number; bo_tro_tien: number
  ngoai_package: number; gross: number; tien_phat: number; net: number
  chi_tiet: {
    lop: { lop: string; la_chu: boolean; si_tb: number; bac: number; thieu_muc?: boolean; tg_lam: number; so_buoi: number; ti_le_tg: number; btvn_lam: number; btvn_dinh_muc: number; ti_le_btvn: number; tien: number }[]
    bo_tro: { gio: number; gio_khai?: number; gio_trung?: number; gio_giam?: number; ca_giam?: CaGiam[]; so_lop: number; chi_tieu_moi_lop: number; chi_tieu: number; ti_le: number | null; tong_bac: number; lop_chinh: string | null; tien: number }
    ngoai_package: { loai: string; ngay: string; lop: string | null; so_luong: number; don_gia: number | null; thieu_don_gia: boolean }[]
    day_thay: number; tien_phat: number
  }
  // fn_ta_luong_ky (mig 202610141527): kỳ đã chốt ⇒ dòng bản chốt (da_chot, lần, lúc chốt); chưa chốt ⇒ tạm tính.
  da_chot?: boolean; lan?: number | null; chot_at?: string | null
}
// Ca bổ trợ tính dưới đủ giờ theo sĩ số ca (TBM Toán, từ 01/11/2026 — luật + hệ số ở DB _ta_luong_tinh); ở đây chỉ nhãn hiển thị
export type CaGiam = { ngay: string; loai: string; khung: string; gio: number; he_so: number; ly_do: 'vang_het' | 'khong_em' | 'chua_diem_danh' | 'huy' }
export const LY_DO_GIAM: Record<CaGiam['ly_do'], string> = {
  vang_het: 'không em nào đến (0/N) — tính nửa giờ', khong_em: 'ca không xếp em nào — 0 giờ',
  chua_diem_danh: 'chưa điểm danh em nào — 0 giờ', huy: 'ca / buổi đã huỷ — 0 giờ',
}
export const dongCaGiam = (x: CaGiam) => `${x.ngay.slice(8, 10)}/${x.ngay.slice(5, 7)} ${x.khung}: ${LY_DO_GIAM[x.ly_do] ?? x.ly_do}`
// Tình trạng chốt kỳ lương (fn_ta_ky_trang_thai) — mọi điều kiện tính ở DB.
export type LichSuChot = { lan: number; chot_at: string; chot_boi: string | null; tong_net: number; so_ta: number; ghi_chu: string; mo_lai_at: string | null; mo_lai_boi: string | null; ly_do_mo_lai: string | null }
export type KyTrangThai = {
  ky: string; da_chot: boolean; lan: number | null; chot_at: string | null; chot_boi: string | null; so_ta: number | null; tong_net: number | null
  mo_chot_tu: string; cho_duyet_ca: number; cho_duyet_viec: number; quen_checkout: number
  moc_cham_cong: string; truoc_moc: boolean; co_the_chot: boolean; lich_su: LichSuChot[]
}

// Nhãn cờ (mã cờ do _ta_doi_chieu trả) — 'nhe' = thông tin, không phải mâu thuẫn.
export const NHAN_CO: Record<string, { t: string; nhe?: boolean }> = {
  quen_ra: { t: 'Quên checkout' }, khai_bu: { t: 'Khai bù', nhe: true }, nhap_ho: { t: 'Nhập hộ', nhe: true },
  ca_khong_viec: { t: 'Ca chưa ghi việc' }, buoi_huy: { t: 'Buổi đã huỷ' }, khong_co_buoi: { t: 'Không có buổi trên lịch' },
  hai_ta_cung_buoi: { t: 'Hai TA cùng buổi' }, truoc_gio_vao: { t: 'Trước giờ checkin' }, sau_gio_ra: { t: 'Sau giờ checkout' },
  trung_gio: { t: 'Trùng giờ việc khác (bổ trợ chồng giờ chỉ tính 1 lần)' }, ngoai_gio: { t: 'Ngoài 7h–22h30' }, thieu_gio: { t: 'Thiếu giờ' },
  chua_don_gia: { t: 'Chưa có đơn giá', nhe: true }, ca_bi_tu_choi: { t: 'Ca bị từ chối — duyệt lại ca hoặc từ chối việc' }, lop_chua_co_ta: { t: 'Lớp hôm đó chưa phân TA' },
}
export const nhanCo = (ma: string) => NHAN_CO[ma] ?? { t: ma }

const rpc = async <T,>(fn: string, args?: Record<string, unknown>): Promise<T> => {
  const { data, error } = await supabase.rpc(fn, args)
  if (error) throw error
  return data as T
}

// Mốc thời gian VN cho RPC timestamptz: ghép 'YYYY-MM-DD' + 'HH:MM' + '+07:00' (không qua Date/toISOString).
export const tsVN = (ngay: string, gio: string) => `${ngay}T${gio.slice(0, 5)}:00+07:00`
// 'HH:MM' giờ VN từ timestamptz server trả về.
export function gioVN(ts: string | null): string {
  if (!ts) return '—'
  const d = new Date(new Date(ts).getTime() + 7 * 3600000)
  return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`
}
export const hm = (t: string | null) => (t ? t.slice(0, 5) : '?')

export const checkin = () => rpc<string>('fn_ta_cham_cong_vao')
export const checkout = () => rpc<string>('fn_ta_cham_cong_ra')
export const khaiBuCa = (ngay: string, vao: string, ra: string) => rpc<string>('fn_ta_cham_cong_khai_bu', { p_vao: tsVN(ngay, vao), p_ra: tsVN(ngay, ra) })
export const goiYViec = () => rpc<GoiY[]>('fn_ta_hom_nay')
export const congCuaToi = (tu: string, den: string) => rpc<DongCong[]>('fn_ta_cong_cua_toi', { p_tu: tu, p_den: den })
export const khaiBuChoPhep = () => rpc<KhoangKhaiBu[]>('fn_ta_khai_bu_cho_phep')
export const boViec = (id: string) => rpc<null>('fn_ta_bo_viec', { p_id: id })
// TA tự sửa công đang chờ duyệt (Thùy 15/10, mig 202610151938): giờ ca khai bù · huỷ ca (kèm việc trong ca) · sửa việc.
export const suaCa = (id: string, ngay: string, vao: string, ra: string) => rpc<null>('fn_ta_sua_ca', { p_id: id, p_vao: tsVN(ngay, vao), p_ra: tsVN(ngay, ra) })
export const huyCa = (id: string, lyDo: string) => rpc<number>('fn_ta_huy_ca', { p_id: id, p_ly_do: lyDo })
export const suaViec = (id: string, v: Omit<KhaiViec, 'ngay' | 'buoi' | 'ca'>) => rpc<null>('fn_ta_sua_viec', {
  p_id: id, p_loai: v.loai, p_lop: v.lop ?? null, p_bat: v.bat || null, p_ket: v.ket || null, p_hs: v.hs?.trim() || null, p_ghi_chu: v.ghiChu ?? '',
})
// Phiếu lương của tôi: kỳ đã chốt ⇒ bản chốt bất biến; chưa chốt ⇒ tạm tính (fn_ta_luong_ky).
export const luongCuaToi = async (ky: string, ns: string) => (await rpc<LuongThang[]>('fn_ta_luong_ky', { p_ky: ky, p_ns: ns }))[0] ?? null

export type KhaiViec = { loai: string; ngay: string; lop?: string | null; buoi?: string | null; ca?: string | null; bat?: string | null; ket?: string | null; hs?: string | null; ghiChu?: string }
export const ghiCong = (v: KhaiViec) => rpc<string>('fn_ta_khai_viec', {
  p_loai: v.loai, p_ngay: v.ngay, p_lop: v.lop ?? null, p_buoi: v.buoi ?? null, p_ca: v.ca ?? null,
  p_bat: v.bat || null, p_ket: v.ket || null, p_hs: v.hs?.trim() || null, p_ghi_chu: v.ghiChu ?? '',
})

export async function dsLoaiViec(): Promise<LoaiViec[]> {
  const { data, error } = await supabase.from('ta_loai_viec').select('ma, ten, nhom, tinh_vao, don_vi, can_lop, can_hs, thu_tu').eq('active', true).order('thu_tu').limit(100)
  if (error) throw error
  return (data ?? []) as LoaiViec[]
}
export async function dsLop(): Promise<{ id: string; ten_lop: string; mon: string }[]> {
  const { data, error } = await supabase.from('lop').select('id, ten_lop, mon').eq('trang_thai', 'dang_hoc').order('ten_lop').limit(500)
  if (error) throw error
  return data ?? []
}

// ── PHÍA QUẢN LÝ (ERP: lá ta_cong_duyet · ta_luong) — quyền chặn ở DB (co_quyen_ghi / co_chuc_nang) ──
export type ThieuCong = { loai: 'buoi' | 'ca' | 'bo_tro_bu' | 'bo_tro_yeu' | 'bo_tro_duoi'; ngay: string; lop_id: string | null; ten: string; gio_bat_dau: string | null; gio_ket_thuc: string | null; buoi_hoc_id: string | null; ca_bo_tro_id: string | null; nguoi_phu_trach: string | null }
export type DonGia = { id: string; khoa_ky: string | null; ma: string; ten: string; si_tu: number | null; si_den: number | null; gia_tri: number; don_vi: string; hieu_luc_tu: string; dang_hieu_luc: boolean; ghi_chu: string; nguoi_dat: string | null; dat_at: string }

export const doiChieu = (tu: string, den: string) => rpc<DongCong[]>('fn_ta_doi_chieu', { p_tu: tu, p_den: den })
// Thùy 09/11 (mig 202611091507): duyệt công theo khối — id các dòng (ca + việc) người đang đăng nhập duyệt được; null = mọi dòng (giữ lá ta_cong_duyet).
export const duocDuyet = (tu: string, den: string) => rpc<string[] | null>('fn_ta_cong_duoc_duyet', { p_tu: tu, p_den: den })
export const thieuCong = (tu: string, den: string) => rpc<ThieuCong[]>('fn_ta_buoi_thieu_cong', { p_tu: tu, p_den: den })
// ketQua 'cho_duyet' = MỞ LẠI dòng đã duyệt / từ chối (Thùy 11/11, mig 202611111600) — bắt buộc lý do, cùng luật phạm vi
export const duyetCong = (ca: string[], viec: string[], ketQua: 'da_duyet' | 'tu_choi' | 'cho_duyet', lyDo?: string) =>
  rpc<number>('fn_ta_duyet_cong', { p_ca: ca, p_viec: viec, p_ket_qua: ketQua, p_ly_do: lyDo ?? null })
export type LichSuCong = { luc: string; nguoi: string; viec: string; chi_tiet: string }
export const lichSuCong = (id: string) => rpc<LichSuCong[]>('fn_ta_cong_lich_su', { p_id: id })
export const nguoiDuyet = (tu: string, den: string) => rpc<{ id: string; nguoi: string; luc: string }[]>('fn_ta_cong_nguoi_duyet', { p_tu: tu, p_den: den })
// Thùy 16/11: sĩ số ca bổ trợ cho người chấm công — số em hẹn / có mặt / vắng / chưa điểm danh (đếm ở DB, mig 202611161613)
export type SiSoCa = { viec_id: string; hen: number; co_mat: number; vang: number; chua_dd: number; ten_vang: string | null }
export const siSoCa = (tu: string, den: string) => rpc<SiSoCa[]>('fn_ta_cong_si_so', { p_tu: tu, p_den: den })
export const chotGio = (id: string, ngay: string, vao: string, ra: string) => rpc<null>('fn_ta_chot_gio', { p_id: id, p_vao: tsVN(ngay, vao), p_ra: tsVN(ngay, ra) })
// Chốt giờ theo việc trong ca (Thùy 04/11): DB tính vào = sớm hơn (checkin, việc đầu), ra = việc cuối
export const chotGioTheoViec = (id: string) => rpc<{ vao: string; ra: string }>('fn_ta_chot_gio_theo_viec', { p_id: id })
export const nhapHoCa = (ns: string, ngay: string, vao: string, ra: string, lyDo: string) =>
  rpc<string>('fn_ta_cham_cong_nhap_ho', { p_ns: ns, p_vao: tsVN(ngay, vao), p_ra: tsVN(ngay, ra), p_ly_do: lyDo })
export const nhapHoViec = (ns: string, v: KhaiViec, lyDo: string) => rpc<string>('fn_ta_nhap_ho_viec', {
  p_ns: ns, p_loai: v.loai, p_ngay: v.ngay, p_lop: v.lop ?? null, p_buoi: v.buoi ?? null, p_ca: v.ca ?? null,
  p_bat: v.bat || null, p_ket: v.ket || null, p_hs: v.hs?.trim() || null, p_ly_do: lyDo,
})
export const bangDonGia = () => rpc<DonGia[]>('fn_ta_don_gia_ds')   // kèm id + khoa_ky (tháng đã chốt đang dùng dòng này ⇒ không sửa/xoá)
// Thùy 04/11: sửa / xoá đơn giá (xoá = ẩn dòng, giữ lịch sử); dòng đang dùng cho tháng đã chốt bị DB chặn.
export const suaDonGia = (id: string, gia: number, hieuLucTu: string, ghiChu: string) => rpc<null>('fn_ta_sua_don_gia', { p_id: id, p_gia: gia, p_hieu_luc_tu: hieuLucTu, p_ten: null, p_ghi_chu: ghiChu })
export const xoaDonGia = (id: string, lyDo: string) => rpc<null>('fn_ta_xoa_don_gia', { p_id: id, p_ly_do: lyDo })
export type ThongSoKy = { lan: number; chot_at: string; chup_at: string; don_gia: { ma: string; ten: string; si_tu: number | null; si_den: number | null; gia_tri: number; don_vi: string; hieu_luc_tu: string }[]; loai_viec: { ma: string; ten: string; nhom: string; tinh_vao: string; don_vi: string; active: boolean }[] }
// Thùy 04/11: LOẠI VIỆC & CƠ CHẾ sửa trên màn (mig 202611042237). Cơ chế: tg (đặc thù) · bo_tro (giờ vào chỉ tiêu) · ngoai (giờ/buổi × giá).
export type LoaiViecQL = { ma: string; ten: string; co_che: 'tg' | 'bo_tro' | 'ngoai'; dac_thu: boolean; nhom: string; tinh_vao: string; don_vi: 'gio' | 'buoi'; can_lop: boolean; can_hs: boolean; thu_tu: number; active: boolean; ghi_chu: string; gia_tri: number | null; gia_hieu_luc_tu: string | null; gia_id: string | null; gia_khoa_ky: string | null; so_viec: number }
export const dsLoaiViecQL = () => rpc<LoaiViecQL[]>('fn_ta_loai_viec_ds')
export type LuuLoaiViec = { ma: string | null; ten: string; coChe: 'tg' | 'bo_tro' | 'ngoai'; donVi: 'gio' | 'buoi'; canLop: boolean; canHs: boolean; ghiChu: string; gia: number | null; giaTu: string | null }
export const luuLoaiViec = (x: LuuLoaiViec) => rpc<string>('fn_ta_loai_viec_luu', { p_ma: x.ma, p_ten: x.ten, p_co_che: x.coChe, p_don_vi: x.donVi, p_can_lop: x.canLop, p_can_hs: x.canHs, p_ghi_chu: x.ghiChu, p_gia: x.gia, p_gia_tu: x.giaTu })
export const dungLoaiViec = (ma: string, active: boolean) => rpc<null>('fn_ta_loai_viec_dung', { p_ma: ma, p_active: active })
// Thùy 10/11: LƯƠNG TA THEO LỚP (mig 202611102253) — mỗi lớp một mức tháng, thay bậc theo sĩ số từ T10.
export type LuongLop = { lop_id: string; ten_lop: string; mon: string | null; trang_thai: string; si_tb: number | null; bac_si_so: number | null; muc_id: string | null; muc: number | null; hieu_luc_tu: string | null; ghi_chu: string | null; nguoi_dat: string | null; dat_at: string | null; khoa_ky: string | null; lich_su: { id: string; muc: number; hieu_luc_tu: string; ghi_chu: string; khoa_ky: string | null }[] }
export const dsLuongLop = (ky: string) => rpc<LuongLop[]>('fn_ta_luong_lop_ds', { p_ky: ky })
export const datLuongLop = (lop: string, muc: number, tu: string, ghiChu: string) => rpc<string>('fn_ta_luong_lop_dat', { p_lop: lop, p_muc: muc, p_tu: tu, p_ghi_chu: ghiChu })
export const xoaLuongLop = (id: string, lyDo: string) => rpc<null>('fn_ta_luong_lop_xoa', { p_id: id, p_ly_do: lyDo })
export const thongSoKy = (ky: string, lan: number) => rpc<ThongSoKy | null>('fn_ta_ky_thong_so', { p_ky: ky, p_lan: lan })
// Đổi giá = THÊM dòng mới có hiệu lực từ ngày chỉ định (bảng chỉ-thêm). Bậc lương phải kèm khoảng sĩ số của bậc đó.
export const datDonGia = (ma: string, gia: number, tu: string, o: { ten?: string; siTu?: number | null; siDen?: number | null; ghiChu?: string } = {}) =>
  rpc<string>('fn_ta_dat_don_gia', { p_ma: ma, p_gia: gia, p_hieu_luc_tu: tu, p_ten: o.ten ?? null, p_si_tu: o.siTu ?? null, p_si_den: o.siDen ?? null, p_ghi_chu: o.ghiChu ?? '' })
export const luongThang = (ky: string) => rpc<LuongThang[]>('fn_ta_luong_ky', { p_ky: ky })
// Thùy 10/11: tổng lương tháng — cộng ở DB, cùng nguồn với bảng (kỳ chốt ⇒ bản chốt; chưa chốt ⇒ tạm tính)
export type LuongTong = { so_ta: number; package_lop: number; bo_tro_tien: number; ngoai_package: number; gross: number; tien_phat: number; net: number; da_chot: boolean; tinh_luc: string }
export const luongTong = async (ky: string) => (await rpc<LuongTong[]>('fn_ta_luong_ky_tong', { p_ky: ky }))[0] ?? null
// Chốt kỳ (bản chụp bất biến; khoá sửa công + đơn giá lùi về tháng đó) · mở lại (bắt buộc lý do, bản cũ giữ trong lịch sử).
export const kyTrangThai = (ky: string) => rpc<KyTrangThai>('fn_ta_ky_trang_thai', { p_ky: ky })
export const chotKy = (ky: string, ghiChu = '') => rpc<number>('fn_ta_chot_ky', { p_ky: ky, p_ghi_chu: ghiChu })
export const moLaiKy = (ky: string, lyDo: string) => rpc<null>('fn_ta_mo_lai_ky', { p_ky: ky, p_ly_do: lyDo })
export async function dsNhanSuDangLam(): Promise<{ id: string; ho_ten: string; anh_url: string | null }[]> {
  const { data, error } = await supabase.from('nhan_su').select('id, ho_ten, anh_url').eq('trang_thai', 'dang_lam').order('ho_ten').limit(500)
  if (error) throw error
  return data ?? []
}
