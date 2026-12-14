// BÀI TẬP BỔ TRỢ TỰ LÀM (spec-luyen-de.md; mig 202612042138 · 202612042139 · 202612042141 · 202612141750 · 202612141921).
// Thùy 14/12: giao THÊM cho MỌI em (không còn điều kiện "lớp ở giai đoạn luyện đề"), không tính bổ trợ yếu, đứng song song với bổ trợ L1–L4.
// Đơn vị treo = (em × môn × NHÓM). Giao nhiều lần ⇒ cộng dồn; nhóm đang treo được giao lại ⇒ "nhắc lại · lần n".
// Nhóm CHỈ rời khi em NỘP bài test của nhóm (trigger ở DB) hoặc trưởng khối huỷ (bắt buộc lý do).
// Thùy 14/12 (bước 3): lúc giao có ô "hiện trên app học sinh" (mặc định bật). TẮT ⇒ chỉ phát PHIẾU GIẤY: nhóm không treo, không lên app em
//   (dong_kieu 'giay'). Nhóm nào cũng IN được: phiếu giấy = lô luyện chưa làm kế tiếp của từng dạng, đúng lô em gặp trên app. Giấy không chấm.
// Mọi luật + số đếm ở DB — file này chỉ gọi hàm và gõ kiểu.
import { supabase } from './supabase'

const rpc = async <T,>(fn: string, args: Record<string, unknown> = {}): Promise<T> => {
  const { data, error } = await supabase.rpc(fn, args)
  if (error) throw error
  return data as T
}

export type DangTreo = { ma_dang: string; ten: string | null; so_lo: number; tra_loi: number; dung: number }
export type ViSao = { bai_test_id: string; ngay: string; loai: string; luyen_de: string | null; ten: string; so_sai: number; cau: number[] }
export type NhomTreo = {
  id: string; mon: string; ma: string; ten: string; cha: string | null
  giao_at: string; so_ngay: number; lan: number; nhac_at: string | null; giao_ten: string | null
  dang: DangTreo[]; luyen_gan_nhat: string | null
  so_dang_da_luyen: number; luyen_tra_loi: number; luyen_dung: number   // DB đếm sẵn — màn không tự cộng
  test: { bai_test_id: string; so_cau: number; tra_loi: number } | null   // test đang dở (chưa nộp)
  vi_sao: ViSao[]                                                          // câu sai ở đề nào (30 ngày trước lần giao đầu)
}
export type NhomXong = {
  id: string; mon: string; ten: string; giao_at: string; dong_at: string; dong_kieu: 'test' | 'huy' | 'giay'; dong_ly_do: string | null   // giay = chỉ phát phiếu giấy (không treo)
  lan: number; so_ngay: number; test_dung: number | null; test_tong: number | null
}
export type BaiTapDs = { treo: NhomTreo[]; xong: NhomXong[]; buoi?: (LichBoTroLop & { ten_lop: string; mon: string })[] }   // buoi: chỉ app em

// Màu số ngày treo — CHỈ để nhìn (spec §8): < 5 xám · 5–8 vàng · ≥ 9 đỏ
export const mauNgayTreo = (n: number): 'xam' | 'vang' | 'do' => (n >= 9 ? 'do' : n >= 5 ? 'vang' : 'xam')
export const CLS_NGAY_TREO = { xam: 'bg-slate-100 text-slate-600', vang: 'bg-amber-100 text-amber-800', do: 'bg-rose-100 text-rose-700' } as const

// ── nhân sự ──
// moi = nhóm mới treo trên app · nhac_lai = nhóm đang treo được chọn lại (vẫn ở trên app, kể cả khi tắt ô hiện app) · giay = nhóm chỉ phát phiếu giấy
export type KqGiao = { ket_luan_id: string; moi: number; nhac_lai: number; giay: number; nhom: { id: string; ma: string; ten: string; lan: number; giay: boolean }[] }
export const giaoBaiTapBoTro = (x: { hs: string; mon: string; nhom: string[]; ghiChu: string; hienApp?: boolean }) =>
  rpc<KqGiao>(x.hienApp === false ? 'fn_bt_giao_phieu_giay' : 'fn_bt_giao_bai_tap', { p_hs: x.hs, p_mon: x.mon, p_nhom: x.nhom, p_ghi_chu: x.ghiChu })

// ── phiếu giấy (bước 3) ──
export type CauPhieu = {
  id: string; thu_tu: number; ma_cau: string | null; loai_cau: string | null; la_hinh_mh: boolean
  noi_dung: string | null; lua_chon: string[] | null; anh_de: string | null; dap_an_key: unknown; loi_giai: string | null
}
export type PhieuEm = {
  hs: { id: string; ho_ten: string; ma_hs: string | null; khoi: string | null }; mon: string; ten_lop: string | null
  nhom: { id: string; ten: string; cha: string | null; giay: boolean; giao_at: string
          dang: { ma_dang: string; ten: string; bai_test_id: string | null; chi_giay: boolean | null; caus: CauPhieu[] }[] }[]   // bai_test_id null = dạng chưa có câu trong kho
}
export type PhieuBaiTap = { ngay: string; phieu: PhieuEm[]; bo_qua: { id: string; ten: string; ly_do: string }[] }
// In (và in lại): còn lô chưa làm thì ra đúng lô đó, hết thì DB sinh lô mới — gọi lúc người dùng bấm In, không gọi trước.
export const inPhieuBaiTap = (nhom: string[]) => rpc<PhieuBaiTap>('fn_bt_phieu_in', { p_nhom: nhom })

// Kho tài liệu › Bài tập bổ trợ cá nhân: các LẦN GIAO trong khoảng ngày (mặc định 14 ngày gần nhất). tt của nhóm: treo · giay · test · huy
export type GiaoKho = {
  ket_luan_id: string; giao_at: string; mon: string; khoi: string | null; ghi_chu: string | null; nguoi_ten: string | null
  hs: { id: string; ho_ten: string; ma_hs: string | null }; ten_lop: string | null
  nhom: { id: string; ten: string; lan: number; tt: 'treo' | 'giay' | 'test' | 'huy' }[]
}
export const phieuKho = (x: { mon?: string[] | null; tu?: string | null; den?: string | null }) =>
  rpc<{ tu: string; den: string; giao: GiaoKho[] }>('fn_bt_phieu_kho', { p_mon: x.mon ?? null, p_tu: x.tu ?? null, p_den: x.den ?? null })
export const huyNhomTreo = (id: string, lyDo: string) => rpc<{ id: string; ket_luan_id: string }>('fn_bt_huy_nhom', { p_id: id, p_ly_do: lyDo })

export type NhomTreoLop = {
  tinh_at: string; tuan_tu: string
  lop: { lop_id: string; ten_lop: string; khoi: string; mon: string; dang_treo: number; dau_tuan: number; go_tuan: number; huy_tuan: number; moi_tuan: number; lau_nhat: number | null
         lich: LichBoTroLop | null }[]   // buổi bổ trợ hằng tuần của lớp, null = chưa đặt
  em: { hoc_sinh_id: string; mon: string; ho_ten: string; ma_hs: string | null; lop_id: string; ten_lop: string; so_treo: number; lau_nhat: number
        nhom: { id: string; ten: string; ngay: number; lan: number }[]; luyen_gan_nhat: string | null; go_tuan: number }[]
  nhom: { ma: string; mon: string; ten: string; so_em: number; lau_nhat: number; lop: string[] }[]
}
// cuaToi = false: môn trong phạm vi xem, lop = null ⇒ mọi lớp CÓ bài tập bổ trợ của môn (Danh sách bổ trợ)
// cuaToi = true : chỉ lớp có bài tập mà người gọi được phân công, mon = null ⇒ mọi môn (lá của trợ giảng)
export const nhomTreoLop = (x: { mon: string | null; lop?: string | null; cuaToi?: boolean }) =>
  rpc<NhomTreoLop>('fn_bt_nhom_treo_lop', { p_mon: x.mon, p_lop: x.lop ?? null, p_cua_toi: !!x.cuaToi })

// ── học sinh ──
export const baiTapCuaToi = () => rpc<BaiTapDs>('fn_hs_bai_tap_bo_tro')
export const demBaiTapCuaToi = () => rpc<number>('fn_hs_bai_tap_dem')   // nhẹ: chỉ đếm nhóm đang treo — cho thẻ ở màn chính
export const sinhLoLuyenBt = (nhomTreo: string, maDang: string, soCau = 3) =>
  rpc<{ bai_test_id: string; so_cau: number; da_co?: boolean }>('fn_hs_bt_luyen_sinh', { p_nhom_treo: nhomTreo, p_ma_dang: maDang, p_so_cau: soCau })   // da_co: lô chưa làm sẵn có (em mở dở / thầy cô đã in)
export const sinhTestBt = (nhomTreo: string) => rpc<{ bai_test_id: string; so_cau?: number; da_co: boolean }>('fn_hs_bt_test_sinh', { p_nhom_treo: nhomTreo })

// ── buổi bổ trợ của lớp (tự nguyện, spec-luyen-de §7; mig 202612042140) ──
// Khung hằng tuần riêng từng lớp luyện đề (KHÔNG nằm trong thoi_khoa_bieu / buoi_hoc ⇒ không sinh ET, vắng, bù).
// Người đứng chỉ tick em nào có đến; tick ghi nối, trạng thái = lần ghi mới nhất.
export type LichBoTroLop = {
  id: string; thu: number; gio_bat_dau: string; gio_ket_thuc: string; phong: string | null
  nguoi_dung: string | null; nguoi_ten: string | null; hieu_luc_tu: string; ghi_chu: string | null
  ngay_gan: string | null; ngay_ke: string; so_den_gan: number | null
}
export type TrungPhong = { muc: 'chan' | 'canh_bao'; tieu_de: string; phong: string; phu_trach: string | null; gio_bat_dau: string; gio_ket_thuc: string; ngay: string[] }
export type KqLuuLich = { ok: boolean; id: string | null; trung: TrungPhong[]; lich?: LichBoTroLop | null }
export const luuLichBoTroLop = (x: { id?: string | null; lop?: string | null; thu?: number | null; gioBd?: string | null; gioKt?: string | null
  phong: string | null; nguoi: string | null; tu?: string | null; ghiChu?: string | null; chapNhan?: boolean }) =>
  rpc<KqLuuLich>('fn_lop_bo_tro_lich_luu', {
    p_id: x.id ?? null, p_lop: x.lop ?? null, p_thu: x.thu ?? null, p_gio_bd: x.gioBd ?? null, p_gio_kt: x.gioKt ?? null,
    p_phong: x.phong, p_nguoi: x.nguoi, p_hieu_luc_tu: x.tu ?? null, p_ghi_chu: x.ghiChu ?? null, p_chap_nhan: !!x.chapNhan })
export const dongLichBoTroLop = (id: string) => rpc<{ id: string; hieu_luc_den: string }>('fn_lop_bo_tro_lich_dong', { p_id: id })

export type BuoiBoTroLop = {
  lich: LichBoTroLop; lich_id: string; ngay: string; sua_duoc: boolean; so_den: number
  hs: { hoc_sinh_id: string; ho_ten: string; ma_hs: string | null; co_den: boolean; tick_at: string | null; tick_ten: string | null
        so_treo: number; lau_nhat: number | null; nhom: { ten: string; ngay: number }[] }[]
}
export const buoiBoTroLop = (lich: string, ngay: string) => rpc<BuoiBoTroLop>('fn_lop_bo_tro_buoi', { p_lich: lich, p_ngay: ngay })
export const tickBoTroLop = (lich: string, ngay: string, hs: string, coDen: boolean) =>
  rpc<{ hoc_sinh_id: string; co_den: boolean; tick_at: string | null; so_den: number }>('fn_lop_bo_tro_tick', { p_lich: lich, p_ngay: ngay, p_hs: hs, p_co_den: coDen })
export const TEN_THU: Record<number, string> = { 2: 'Thứ 2', 3: 'Thứ 3', 4: 'Thứ 4', 5: 'Thứ 5', 6: 'Thứ 6', 7: 'Thứ 7', 8: 'Chủ nhật' }
