// BỔ TRỢ THEO NGÀY (spec-bo-tro.md §0b, Thùy chốt 03/12 — mig 202612031826_bo_tro_ngay_*).
// Trưởng khối review từng em mỗi ngày ở Hồ sơ học tập, chốt tại đó, hiệu lực ngay. Một HOẠT ĐỘNG = em × môn × một lần chốt → một ca.
// Mọi luật (quyền chốt, một hoạt động mở / em × môn, trạng thái, việc tồn, số đếm) ở DB — file này chỉ gọi hàm + gõ kiểu.
import { supabase } from './supabase'
import type { NhomChon, Phan } from './boTroTk'
import type { BaiTapDs } from './baiTapBoTro'

const rpc = async <T,>(fn: string, args: Record<string, unknown>): Promise<T> => {
  const { data, error } = await supabase.rpc(fn, args)
  if (error) throw error
  return data as T
}

// Trạng thái một hoạt động — DB suy ra (view bt_hoat_dong_v), màn chỉ đặt nhãn + màu.
export type TtHoatDong = 'cho_khoi_tao' | 'cho_xep' | 'cho_xep_lai' | 'da_xep' | 'cho_ket_qua' | 'xong' | 'huy' | 'luat_cu'
export const TT_HD: Record<TtHoatDong, { t: string; cls: string }> = {
  cho_khoi_tao: { t: 'Chờ khởi tạo ca', cls: 'border-amber-200 bg-amber-50 text-amber-700' },
  cho_xep: { t: 'Chờ xếp', cls: 'border-amber-200 bg-amber-50 text-amber-700' },
  cho_xep_lai: { t: 'Chờ xếp lại', cls: 'border-rose-200 bg-rose-50 text-rose-700' },
  da_xep: { t: 'Đã xếp', cls: 'border-indigo-200 bg-indigo-50 text-indigo-700' },
  cho_ket_qua: { t: 'Chờ kết quả', cls: 'border-violet-200 bg-violet-50 text-violet-700' },
  xong: { t: 'Xong', cls: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  huy: { t: 'Huỷ', cls: 'border-slate-200 bg-slate-100 text-slate-500' },
  luat_cu: { t: 'Hết hiệu lực (luật tuần)', cls: 'border-slate-200 bg-slate-50 text-slate-400' },
}
export const TT_DANG_MO: TtHoatDong[] = ['cho_khoi_tao', 'cho_xep', 'cho_xep_lai', 'da_xep', 'cho_ket_qua']
export const TEN_MUC_NGAN: Record<number, string> = { 1: 'L1 sau giờ', 2: 'L2 ca khối', 3: 'L3 giáo viên', 4: 'L4 đổi GV' }
export const TEN_DUONG = (muc: number | null) => (muc === 1 ? 'sau giờ' : 'ca khối')
export type NguonGhiChu = 'phu_huynh' | 'gv_ta' | 'khac'
export const TEN_NGUON: Record<NguonGhiChu, string> = { phu_huynh: 'Phụ huynh', gv_ta: 'Giáo viên / TA', khac: 'Khác' }
export type KieuKetLuan = 'khong_can' | 'chot' | 'giu' | 'sua' | 'huy'
export const TEN_KET_LUAN: Record<KieuKetLuan, string> = { khong_can: 'Không cần bổ trợ', chot: 'Chốt bổ trợ', giu: 'Giữ nguyên kế hoạch', sua: 'Sửa mức / nhóm', huy: 'Huỷ hoạt động' }

// ── phần "theo ngày" của Hồ sơ học tập (khoá `ngay` của fn_ho_so_hoc_tap) ──
type SkGoc = { id: string; at: string; ngay: string; moi: boolean }
export type SuKienCa = SkGoc & {
  loai: 'ca'; ca_loai?: 'bo_tro_yeu' | 'bo_tro_nhe' | 'bu' | 'bo_tro_duoi'; ca_ngay?: string; diem_danh?: string | null; huy?: boolean; nguoi?: string | null
  muc?: number | null; nhom?: string | null; so_dang?: number; het_yeu?: number; test_dung?: number; test_tong?: number; nhan_xet?: string | null
}
export type SuKienNgay =
  | (SkGoc & { loai: 'buoi' })
  | SuKienCa
  | (SkGoc & { loai: 'bao_dong'; nguon?: string | null; nguoi?: string | null; ghi_chu?: string | null; dang?: string | null })
  | (SkGoc & { loai: 'ghi_chu'; nguon?: NguonGhiChu; noi_dung?: string; nguoi?: string | null })
  | (SkGoc & { loai: 'huy'; muc?: number | null; ly_do?: string | null; nguoi?: string | null })
export type CaKeHoach = { ngay: string; gio: string | null; phong: string | null; nguoi: string | null; diem_danh?: string | null; qua_ngay?: boolean }
export type KeHoach = {
  phan?: Phan; id: string; muc: number; uu_tien: number; nhom: NhomChon[]; ghi_chu: string; so_dang: number | null
  chot_at: string; chot_ten: string | null; tt: TtHoatDong; lan: number; cho_ngay: number; sua_duoc: boolean
  hut_ngay: string | null; hut_ly_do: string | null; ca: CaKeHoach | null
}
export type CaLs = {
  buoi_id: string; ngay: string; tuan: string; loai: 'bo_tro_yeu' | 'bo_tro_nhe'; muc: number | null; diem_danh: string | null; xong: boolean; huy: boolean
  nguoi: string | null; nhom: string | null; so_dang: number; het_yeu: number; con_yeu: number; test_dung: number; test_tong: number
}
export type GhiChuHoSo = { id: string; at: string; nguon: NguonGhiChu; noi_dung: string; nguoi: string | null }
export type HoSoNgay = {
  khoi: string | null; quyen_chot: boolean
  quyen_giao?: boolean     // giao bài tập bổ trợ: người chốt khối HOẶC có dòng ở sổ bt_quyen_giao (Thùy 16/12, mig 202612162205) — không kéo theo chốt / huỷ
  bai_tap?: BaiTapDs        // bài tập bổ trợ (giao thêm) của em: nhóm đang treo + đã xong 14 ngày — MỌI em, song song với ke_hoach (Thùy 14/12, mig 202612141750)
  // hinh_thuc: 'tu_lam' = kết luận của đường bài tập (giao / huỷ nhóm) · 'ca' = của bổ trợ L1–L4
  ket_luan: { at: string; kieu: KieuKetLuan; hinh_thuc?: 'ca' | 'tu_lam'; nguoi: string | null; ghi_chu: string; hom_nay: boolean } | null
  xem: { at: string; kieu: KieuKetLuan | 'xem'; nguoi: string | null; hom_nay: boolean } | null   // lần XEM (mở hồ sơ) / kết luận gần nhất — mốc "đã xem" (mig 202612041442)
  moi_tu: string | null            // ngày của hoạt động sớm nhất chưa xem — null = không có việc tồn
  su_kien: SuKienNgay[]            // 7 ngày (Thùy 04/12 "tối đa 1 tuần"), mới nhất trước; moi = xảy ra sau mốc đã xem
  ke_hoach: KeHoach | null         // hoạt động của một phần (giữ cho DB chưa áp mig 202612190015) — màn đọc ke_hoach_ds
  ke_hoach_ds?: KeHoach[]          // 19/12: mỗi PHẦN (Đại / Hình) tối đa một hoạt động đang mở
  phan_ds?: Phan[]                 // khối này có những phần nào (một phần ⇒ màn không tách)
  cho_duyet: { phan?: Phan; id: string; tt: 'nhap' | 'cho_duyet' | 'tra_lai'; muc: number; nhom: NhomChon[]; uu_tien: number; ghi_chu: string } | null
  ls: {
    ca: CaLs[]
    gan_nhat: { ngay: string; loai: string; muc: number | null; diem_danh: string | null; xong: boolean; test_dung: number; test_tong: number } | null
    so_ca_30: number; vang_30: number; l1_30: number; dang_30: number; het_yeu_30: number
  }
  huy_30: number
  ghi_chu: GhiChuHoSo[]
}

// ── GHI (hiệu lực ngay) ──
export type KqChot = { id: string; kieu: 'chot' | 'sua'; muc: number; phan?: Phan }
export const chotBoTro = (x: { hs: string; mon: string; nhom: string[]; muc: number; uuTien: number; ghiChu: string }) =>
  rpc<KqChot>('fn_bt_chot', { p_hs: x.hs, p_mon: x.mon, p_nhom: x.nhom, p_muc: x.muc, p_uu_tien: x.uuTien, p_ghi_chu: x.ghiChu })
export const ketLuanBoTro = (hs: string, mon: string, kieu: 'khong_can' | 'giu', ghiChu = '') =>
  rpc<{ id: string; kieu: string }>('fn_bt_ket_luan', { p_hs: hs, p_mon: mon, p_kieu: kieu, p_ghi_chu: ghiChu })
export const huyHoatDong = (id: string, lyDo: string) => rpc<{ id: string; ket_luan: boolean }>('fn_bt_huy', { p_id: id, p_ly_do: lyDo })
// Mở hồ sơ = ĐÃ XEM (Thùy 04/12: "chỉ xem thôi thì vẫn phải thay đổi theo"). Gọi SAU khi hồ sơ đã hiện. DB chỉ ghi khi người gọi có quyền chốt
// khối đó và em đang có hoạt động chưa xem; còn lại trả { ghi: false } (không lỗi).
export const danhDauDaXem = (hs: string, mon: string) => rpc<{ ghi: boolean; at?: string; ngay?: string }>('fn_ho_so_da_xem', { p_hs: hs, p_mon: mon })
export const themGhiChuHoSo = (hs: string, mon: string, nguon: NguonGhiChu, noiDung: string) =>
  rpc<GhiChuHoSo>('fn_ho_so_ghi_chu_them', { p_hs: hs, p_mon: mon, p_nguon: nguon, p_noi_dung: noiDung })

// ── ĐỌC ──
// Hàng review của một khối × môn (cột học sinh ở Hồ sơ học tập). Số đếm do DB trả — màn không tự đếm.
// "Chưa xem" (can_xem) = em có hoạt động trong 7 ngày xảy ra sau lần XEM gần nhất (mở hồ sơ bởi người có quyền chốt, hoặc một kết luận); em chưa ai xem ⇒ mọi hoạt động 7 ngày đều chưa xem (Thùy 04/12).
export type EmReview = {
  id: string; ho_ten: string; ma_hs: string | null; lop_id: string; lop: string
  can_xem: boolean; moi_tu: string | null; ton: boolean; da_xem: boolean; hd: { muc: number; tt: TtHoatDong } | null
  hd_ds?: { muc: number; tt: TtHoatDong; phan: Phan }[] | null   // 19/12: hoạt động mở của từng phần
  da_kl: boolean; kl: string | null   // ĐÃ XEM (bền): đã mở hồ sơ / kết luận và từ đó chưa có gì mới · ngày xem gần nhất (mig 202612041442)
}
export type ReviewHang = {
  quyen_chot: boolean; so_hs: number; da_xem: number; da_kl: number; can_xem: number; con_xem: number; ton: number   // da_xem = xem HÔM NAY · da_kl = đã xem (bền)
  lop: { lop_id: string; lop: string; so: number; can_xem: number; con_xem: number; da_xem: number; da_kl: number }[]
  hs: EmReview[]
}
export const reviewHang = (mon: string, khoi: string) => rpc<ReviewHang>('fn_bt_review_hang', { p_mon: mon, p_khoi: khoi })

// Danh sách bổ trợ · tab Tổng: mỗi hoạt động một dòng. hs ≠ null ⇒ mọi hoạt động của một em (popup Lịch sử bổ trợ ở Hồ sơ) + buổi bù / đuổi.
export type DongHd = {
  phan?: Phan; id: string; hoc_sinh_id: string; ho_ten: string; ma_hs: string | null; lop: string | null; khoi: string
  muc: number; uu_tien: number; nhom: NhomChon[]; so_dang: number | null; ghi_chu: string
  chot_at: string; chot_ten: string | null; tt: TtHoatDong; lan: number; cho_ngay: number | null; hut_ngay: string | null; hut_ly_do: string | null
  ca: { ngay: string; gio: string | null; phong: string | null; nguoi: string | null; qua_ngay?: boolean } | null
  kq: { test_dung: number; test_tong: number; so_dang: number; het_yeu: number } | null
  dong: { at: string; kieu: 'xong' | 'huy' | 'luat_cu'; ly_do: string | null; nguoi: string | null } | null
}
export type BuoiKhac = { buoi_id: string; ngay: string; loai: 'bu' | 'bo_tro_duoi'; diem_danh: string | null; xong: boolean; huy: boolean }
// dem: số hoạt động theo trạng thái trên TOÀN BỘ tập đã lọc ở DB (môn · khối · lớp · mức · khoảng ngày) + dang_mo + tat_ca; cat = danh sách bị cắt ở 600 dòng
export type DsHoatDong = { tu: string; den: string; dem: Partial<Record<TtHoatDong | 'dang_mo' | 'tat_ca', number>>; cat?: boolean; co_hinh?: boolean; rows: DongHd[]; khac: BuoiKhac[] | null }
export const dsHoatDong = (x: { mon: string; khoi?: string | null; tu?: string | null; den?: string | null; hs?: string | null; lop?: string | null; muc?: number | null; phan?: Phan | null }) =>
  rpc<DsHoatDong>('fn_bt_ds', { p_mon: x.mon, p_khoi: x.khoi ?? null, p_tu: x.tu ?? null, p_den: x.den ?? null, p_hs: x.hs ?? null, p_lop: x.lop ?? null, p_muc: x.muc ?? null, ...(x.phan ? { p_phan: x.phan } : {}) })

// Danh sách bổ trợ · tab Dashboard
export type DashboardBt = {
  tinh_at: string
  so: { dang_mo: number; cho_khoi_tao: number; cho_xep: number; cho_xep_lai: number; da_xep: number; cho_ket_qua: number; cho_qua_7: number; xong_7: number; huy_7: number }
  khoi: { khoi: string; so_hs: number; da_xem: number; can_xem: number; ton: number; nhip_dung: number; nhip_tong: number; chot: number; khong_can: number; giu: number; huy: number; xem: number; truong: string | null; mo: number }[]
}
export const dashboardBoTro = (mon: string) => rpc<DashboardBt>('fn_bt_dashboard', { p_mon: mon })
