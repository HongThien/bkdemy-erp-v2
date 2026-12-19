// ============================================================================
// XemMauGami — TRANG XEM MẪU gamification app HS: hs.html?xem=gami[&man=…&tt=…][&an]
// Mọi màn × mọi trạng thái trong design/DON-HANG-GAMI-HS.md, vẽ bằng ĐÚNG component màn thật (NhiemVuView / AlbumView / RankView /
// HoSoView) + dữ liệu giả (mauGami.ts). Không gọi DB, không cần đăng nhập ⇒ chụp ảnh gửi ChatGPT, và soát kit sau khi đổi vỏ.
// &an = ẩn thanh chọn (ảnh chụp sạch). man: nhiem_vu · album · rank · ho_so · the_tv · bo_hinh. tt: số trạng thái (1…).
// ============================================================================
import { useState, type ReactNode } from 'react'
import { Khung, NutBack } from '../TuLuyenChuDe'
import { MAU, THE, THE_TRON, HEAD, ManHS, DauTrangHS, useApSkinGoc, useSkinHT } from '../skin/KhungHS'
import { laySkin, type GiaoDien } from '../skin/registry'
import { NhiemVuView } from '../NhiemVuHS'
import { NutGopYNoi } from '../gopy/NutGopYNoi'
import { NutBaoLoiCau } from '../gopy/BaoLoiCau'
import { NguonCard, THU_TU_NHOM, type NhomKey, type NhomTong } from '../ViXuHS'
import { DauNhiemVuArt } from '../NhiemVuArt'
import { AlbumView, tieuDeAlbum } from '../AlbumHS'
import { RankView } from '../RankHS'
import { HoSoView, ChonKhoe, TheTVHS } from '../HoSoHS'
import { HinhHuyHieu, BieuTuongBac, SaoBac, AvatarKhung, IconNV } from './HinhGami'
import { KIT, BAC, MAU_HH, ICON_NV, anhBac } from './hinh'
import * as M from './mauGami'
import { TheGioiView, TamBinhLuan, TamCamXuc, TamKetBan, TamKhoe, LenSong, type BanPhim } from '../thegioi/TheGioiHS'
import * as TG from '../thegioi/mauTheGioi'
import HomeHS912 from '../HomeHS912'
import BannerCapNhat from '../capnhat/BannerCapNhat'
import { BAI_GAME_THU } from '../capnhat/noiDungCapNhat'
import { BangXepHangView } from '../bxh/BangXepHangHS'
import type { BxhKetQua, BxhLoai } from '../../../lib/bxh'
import type { TtCuaToi } from '../../../lib/thanhtuu_moi'
import { MungThanhTuu, ThanhTuuMoiView } from '../thanhtuu/ThanhTuuMoiView'
import type { HomeCard } from '../HomeHS'
import type { LichBoTro } from '../../../lib/botro_yeu_ca'

const noop = () => {}
const MAN: { id: string; ten: string; tt: string[] }[] = [
  { id: 'nhiem_vu', ten: 'Nhiệm vụ', tt: ['Giữa tháng', 'Đầu tháng', 'Chưa mở'] },
  { id: 'vi_xu', ten: 'Ví xu · nguồn xu', tt: ['Có hoạt động'] },
  { id: 'bao_loi_cau', ten: 'Báo lỗi câu', tt: ['Nút ở câu hỏi'] },
  { id: 'bxh', ten: 'Bảng xếp hạng', tt: ['Em hạng 6 (khối)', 'Chưa có hạng', 'Bảng sắp có'] },
  { id: 'thanh_tuu', ten: 'Thành tựu mùa', tt: ['Giữa mùa (2 thẻ chờ nhận)', 'Mới vào', 'Vừa nhận quà'] },
  { id: 'album', ten: 'Album', tt: ['Giữa năm (1 thẻ mở)', 'Mới vào (0 sao)', 'Lớp phủ sao mới'] },
  { id: 'rank', ten: 'Rank', tt: ['Captain giữa mùa', 'Novice đầu mùa', 'God of War', 'Lớp phủ lên bậc'] },
  { id: 'ho_so', ten: 'Hồ sơ', tt: ['Em khá (Captain)', 'Em mới (Novice)', 'Em bậc thần', 'Chọn 3 huy hiệu khoe'] },
  { id: 'the_tv', ten: 'Thẻ TV lớp', tt: ['3 mẫu'] },
  { id: 'bo_hinh', ten: 'Bộ hình', tt: ['Tất cả hình'] },
  { id: 'home', ten: 'Màn chính', tt: ['Có ca bổ trợ · nam', 'Kiểm tra lại · nữ', 'Không việc gấp'] },
  { id: 'the_gioi', ten: 'Thế giới BK', tt: ['Thế giới', 'Thế giới (thẻ gộp mở)', 'Bạn bè', 'Kết bạn', 'Lớp + giữ nút Thích', 'Lớp + menu ⋯', 'Bình luận', 'Bình luận · chọn câu', 'Bình luận · sticker', 'Ai đã bày tỏ cảm xúc', 'Tất cả cảm xúc (＋)', 'Tấm đăng bài khoe', 'Lên sóng!'] },
]

function DauNv() {
  const a = useSkinHT().anhNv
  return a ? <DauNhiemVuArt a={a} mon="Toán" onBack={noop} /> : <Dau tieuDe="Nhiệm vụ Toán" phu="Luyện dạng yếu mỗi ngày → nhận EXP (đổi ra xu) và điểm học tập (để chơi game)." />
}
function Dau({ tieuDe, phu }: { tieuDe: string; phu: string }) {
  return (
    <>
      <NutBack onBack={noop} />
      <h1 className="text-[24px] font-extrabold leading-tight tracking-tight" style={{ ...HEAD, color: MAU.ink, textShadow: '0 1px 8px var(--sk-bg)' }}>{tieuDe}</h1>
      <p className="mt-1 text-[14.5px]" style={{ color: MAU.muted, textShadow: '0 1px 8px var(--sk-bg)' }}>{phu}</p>
    </>
  )
}

function MauTheGioi({ tt }: { tt: number }) {
  // Đơn 5 (design/DON-HANG-GAMI-HS.md): 1 Thế giới · 2 thẻ gộp mở · 3 Bạn bè · 4 tấm Kết bạn · 5 Lớp + dải cảm xúc (giữ Thích) · 6 Lớp + menu ⋯
  // 7–9 tấm Bình luận (đóng / bàn phím câu / sticker) · 10 Ai đã bày tỏ cảm xúc · 11 tấm đủ mọi cảm xúc (＋). Bấm được thật (dữ liệu giả, không ghi DB).
  const tab = tt === 3 || tt === 4 ? 'ban' : tt === 5 || tt === 6 ? 'lop' : 'tg'
  const kenh = tab === 'ban' ? TG.KENH_BAN : tab === 'lop' ? TG.KENH_LOP : TG.KENH_TG
  const [thanh, setThanh] = useState<string | null>(tt === 5 ? 'nhat_buoi:1' : null)
  const [banPhim, setBanPhim] = useState<BanPhim>(tt === 8 ? 'cau' : tt === 9 ? 'sticker' : 'dong')
  const [xem, setXem] = useState<'bl' | 'tha'>(tt === 10 ? 'tha' : 'bl')
  const [loc, setLoc] = useState<string | null>(null)
  const [cauKhoe, setCauKhoe] = useState<string | null>('k01')
  return (
    <TheGioiView tab={tab} onTab={noop} kenh={kenh} loi={null} banBe={TG.BAN_BE} hien="ten" onHien={noop}
      moGop={tt === 2 ? { nhat_buoi: true } : {}} onMoGop={noop} menuKhoa={tt === 6 ? 'no_luc:em' : null} onMenu={noop}
      danhMuc={TG.DANH_MUC} thanhKhoa={thanh} onThanh={setThanh} onTha={noop} onThemCamXuc={noop} onMoBl={noop}
      onAnTin={noop} onDongY={noop} onDeSau={noop} onMoKetBan={noop} onBack={noop} choKhoe={TG.CHO_KHOE} onKhoe={noop} onGoKhoe={noop}>
      {tt === 4 && <TamKetBan tim="" onTim={noop} ds={TG.GOI_Y} onGui={noop} onDong={noop} />}
      {tt >= 7 && tt <= 10 && <TamBinhLuan tin={TG.TIN_MO} ct={TG.CHI_TIET} xem={xem} onXem={setXem} loc={loc} onLoc={setLoc} banPhim={banPhim} onBanPhim={setBanPhim}
        danhMuc={TG.DANH_MUC} onGui={noop} dangGui={false} loi={null} onGo={noop} onAn={noop} onDong={noop} choGo onGuiChu={async () => true} />}
      {tt === 12 && <TamKhoe tt={TG.CHO_KHOE.tin[0]} danhMuc={TG.DANH_MUC} cau={cauKhoe} onCau={setCauKhoe} onDang={noop} dangDang={false} loi={null} onDong={noop} />}
      {tt === 13 && <LenSong tt={TG.CHO_KHOE.tin[0]} onXem={noop} />}
      {tt === 11 && <TamCamXuc tin={TG.TIN_MO} danhMuc={TG.DANH_MUC} onChon={noop} onDong={noop} />}
    </TheGioiView>
  )
}

// Màn chính HS khối 6–12 (HomeHS912) — mở PC/iPad ngang để soát bố cục theo ảnh gốc style (Nền app HS cấp 3_11.png).
const CHOI = new Set(['thanh_tuu', 'may_man', 'vi_xu', 'the_gioi']) // khối Giải trí (như KHU_CHOI của HocSinhApp)
const oHome = (id: string, ten: string, sub: string, badge?: number, subMau: HomeCard['subMau'] = 'xam') => ({ id, ten, sub, subMau, badge, nhom: CHOI.has(id) ? 'choi' : 'hoc', doodle: '', ill: '', tone: {} } as unknown as HomeCard)
const O_HOME: HomeCard[] = [
  oHome('tu_luyen', 'Tự luyện', 'Luyện theo dạng yếu'), oHome('nhiem_vu', 'Nhiệm vụ', 'Hôm nay còn 2 lượt thưởng', 1, 'ton'),
  { ...oHome('rank', 'Rank', 'Captain ★★ · hạng 12/54', 0, 'ton'), anh: anhBac(3, 'bieu_tuong') ?? undefined }, oHome('thong_tin', 'Thông tin học tập', 'Xem dạng đang yếu'), oHome('so_tay', 'Sổ tay kiến thức', 'Tra lý thuyết & bài mẫu'),
  oHome('de_thi_thu', 'Làm đề thi thử', 'Sắp có'), oHome('bai_tap_giao', 'Bài tập được giao', '2 bài chưa làm', 2, 'ton'), oHome('thanh_tuu', 'Thành tựu', '2 quà chờ nhận!', 2, 'ton'),
  { ...oHome('xep_hang', 'Bảng xếp hạng', 'Xem em đứng hạng mấy'), lon: true },
  oHome('vi_xu', 'Ví xu', '1.240 xu'), oHome('the_gioi', 'Thế giới BK', 'Khoe thành tích · kết bạn'),
]
const CA: LichBoTro = { buoi_id: 'b1', loai: 'bo_tro_yeu', ngay: '2026-10-01', gio_bat_dau: '17:30:00', gio_ket_thuc: null, phong: '204', mon: 'Toán', nguoi: 'Cô Lan', diem_danh: null, hom_nay: false, vao_ca: false }
// &skin=<id>[&nen=<id>] ⇒ xem mọi màn bằng style khác (vd skin=khoi) — không cần đăng nhập, không lưu DB.
const Q_XEM = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams()
const GD_XEM: GiaoDien = { skin: laySkin(Q_XEM.get('skin')).id, che_do: 'he_thong', hinh_nen: Q_XEM.get('nen') ?? '' }
// Chuỗi làm bài giả (hình dạng fn_chuoi_cua_toi): tt1 = đã giữ hôm nay · tt2 = CHƯA giữ + lỡ 1 ngày · tt3 = chưa có chuỗi
const NGAY_CHUOI = (kieu: ('hoc' | 'trong' | 'cho_sua')[]) => kieu.map((trang_thai, i) => ({ ngay: `2026-10-0${2 + i}`, trang_thai }))
const CHUOI_MAU = (tt: number) => tt === 2
  ? { so_ngay: 12, bat_dau: '2026-09-26', hom_nay_da_tinh: false, luot_hom_nay: 0, ky_luc: 21, the_dong_bang: 2, ngay_cho_sua: ['2026-10-07'], luot_can_bu: 2, sua_duoc_den: '2026-10-09T23:59:00+07:00', moc_tiep: 14, bay_ngay: NGAY_CHUOI(['hoc', 'hoc', 'hoc', 'hoc', 'hoc', 'cho_sua', 'trong']) }
  : tt === 3
    ? { so_ngay: 0, bat_dau: null, hom_nay_da_tinh: false, luot_hom_nay: 0, ky_luc: 0, the_dong_bang: 2, ngay_cho_sua: [], luot_can_bu: 0, sua_duoc_den: null, moc_tiep: 3, bay_ngay: NGAY_CHUOI(['trong', 'trong', 'trong', 'trong', 'trong', 'trong', 'trong']) }
    : { so_ngay: 12, bat_dau: '2026-09-26', hom_nay_da_tinh: true, luot_hom_nay: 2, ky_luc: 21, the_dong_bang: 2, ngay_cho_sua: [], luot_can_bu: 0, sua_duoc_den: null, moc_tiep: 14, bay_ngay: NGAY_CHUOI(['hoc', 'hoc', 'hoc', 'hoc', 'hoc', 'hoc', 'hoc']) }
function MauHome({ tt }: { tt: number }) {
  return (
    <HomeHS912 giaoDien={GD_XEM} onDaLuu={noop} data={{ elo: [{ mon: 'Toán', elo: 1240, hang: 3, so_hs: 18 }], thi: [] } as never}
      hoTen="Nguyễn Minh Khang" maHS="hs0412" lopMon="9A1 Toán" anhUrl={null} onAnhChanged={noop} chuaDoc={3}
      mons={[]} mon="Toán" onChonMon={noop} lich={tt === 1 ? [CA] : []} soRetest={tt === 2 ? 2 : 0} cards={tt === 3 ? O_HOME.map((c) => ({ ...c, badge: 0 })) : O_HOME}
      onHopThu={noop} onDoiMK={noop} onThoat={noop} onLich={noop} onRetest={noop} onHoSo={noop} gioiTinh={tt === 2 ? 'nu' : 'nam'}
      rank={tt === 2 ? { bac: 9, ten: 'God of War', sao: 0 } : { bac: 3, ten: 'Captain', sao: 2 }} onRank={noop}
      capNhat={<BannerCapNhat bai={BAI_GAME_THU} chuaDoc={tt !== 3} onMo={noop} />}
      chuoi={CHUOI_MAU(tt) as never} onLuyenChuoi={noop}
      onTheGioi={noop} theGioi={tt === 3 ? { tuong_tac: { so: 0, so_nguoi: 0, nguoi: null }, loi_moi: 0, tin: TG.KENH_TG.tin.slice(0, 2) }
        : { tuong_tac: { so: 5, so_nguoi: 3, nguoi: { an: false, ten: 'Nguyễn Thu Hà', lop: '9A1' } }, loi_moi: 2, tin: TG.KENH_TG.tin.slice(0, 1), cho_khoe: TG.CHO_KHOE }} />
  )
}

// Thành tựu mùa — dữ liệu giả cùng hình dạng fn_thanh_tuu_cua_toi (mig 202610071126): mỗi loại 1 thẻ, bậc gần nhất; co_the_nhan = sáng nút "Nhận quà"
const bacTT = (a: [number, number][], daNhan: number, choNhan = false) =>
  a.map(([nguong, exp], i) => ({ bac: i + 1, nguong, exp, xu: 0, dat: i < daNhan, co_the_nhan: choNhan && i === daNhan, dat_at: i < daNhan ? '2026-10-05T10:00:00+07:00' : null }))
const LOAI_MAU = (moi: boolean): TtCuaToi['loai'] => [
  { ma: 'TT05', ten: 'Chuỗi làm bài', mo_ta: 'Số ngày liên tiếp có lượt luyện được tính', kieu: 'lien_tiep', don_vi: 'ngày', an: false, san_sang: true, tien_do: moi ? 2 : 16, bac: bacTT([[7, 100], [14, 200], [30, 300], [60, 400], [90, 500], [150, 600], [210, 700], [300, 800]], moi ? 0 : 2) },
  { ma: 'TT06', ten: 'Nhiệm vụ ngày liên tiếp', mo_ta: 'Số ngày liên tiếp hoàn thành nhiệm vụ ngày', kieu: 'lien_tiep', don_vi: 'ngày', an: false, san_sang: true, tien_do: moi ? 1 : 7, bac: bacTT([[7, 100], [14, 200], [30, 500], [60, 600], [90, 800]], 0, !moi) },
  { ma: 'TT07', ten: 'Luyện yếu đạt liên tiếp', mo_ta: 'Số lượt Luyện dạng yếu đạt liên tiếp (đúng từ 7/10 câu)', kieu: 'lien_tiep', don_vi: 'lượt', an: false, san_sang: true, tien_do: moi ? 0 : 7, bac: bacTT([[3, 200], [5, 300], [10, 1000]], moi ? 0 : 2) },
  { ma: 'TT08', ten: 'Tổng câu luyện đạt', mo_ta: 'Tổng số câu đúng trong các lượt luyện được tính (cả mùa)', kieu: 'tich_luy', don_vi: 'câu', an: false, san_sang: true, tien_do: moi ? 38 : 1340, bac: bacTT([[1000, 100], [2000, 200], [5000, 300], [10000, 400]], moi ? 0 : 1) },
  { ma: 'TT04', ten: 'Vào app liên tiếp', mo_ta: 'Số ngày liên tiếp mở app', kieu: 'lien_tiep', don_vi: 'ngày', an: false, san_sang: true, tien_do: moi ? 1 : 30, bac: bacTT([[7, 30], [14, 50], [30, 80], [60, 100]], 2, !moi) },
  { ma: 'TT10', ten: 'Top 1 khối', mo_ta: 'Đứng nhất khối ở Mock Test tháng', kieu: 'mot_lan', don_vi: 'hạng', an: false, san_sang: true, tien_do: null, bac: bacTT([[1, 700]], 0) },
  { ma: 'TT09', ten: 'Top 5 khối', mo_ta: 'Vào top 5 khối ở Mock Test tháng', kieu: 'mot_lan', don_vi: 'hạng', an: false, san_sang: true, tien_do: null, bac: bacTT([[5, 300]], 1) },
  { ma: 'TT15', ten: moi ? 'Thành tựu ẩn' : 'Master Phân số', mo_ta: moi ? 'Hãy khám phá để mở khoá' : 'Master một chủ đề kiến thức', kieu: 'mot_lan', don_vi: 'chủ đề', an: true, san_sang: false, tien_do: null, bac: [] },
  { ma: 'TT01', ten: 'Chăm làm BTVN', mo_ta: 'Làm BTVN 7 lần trong tháng', kieu: 'thang', don_vi: 'lần', an: false, san_sang: false, tien_do: null, bac: bacTT([[7, 150]], 0) },
]
const TT_GIUA_MUA: TtCuaToi = { mua: '2026-27', tien_do: {}, tong_exp_mua: 800, cho_nhan: 2, loai: LOAI_MAU(false) }
const TT_MOI_VAO: TtCuaToi = { mua: '2026-27', tien_do: {}, tong_exp_mua: 0, cho_nhan: 0, loai: LOAI_MAU(true) }

// Bảng xếp hạng — dữ liệu giả cùng hình dạng fn_bxh (mig 202610070954)
const BXH_DM: BxhLoai[] = [
  { ma: 'A1', nhom: 'hoc_tap', ten: 'Siêng luyện', mo_ta: 'Số lượt Luyện dạng yếu đạt (đúng từ 7/10 câu)', don_vi: 'lượt', gan_mon: true, ky_cho_phep: ['tuan', 'thang'], ky_mac_dinh: 'thang', san_sang: true, ghi_chu: null },
  { ma: 'A2', nhom: 'hoc_tap', ten: 'Tổng câu đúng', mo_ta: 'Số câu đúng trong các lượt luyện được tính', don_vi: 'câu', gan_mon: true, ky_cho_phep: ['thang', 'mua'], ky_mac_dinh: 'thang', san_sang: true, ghi_chu: null },
  { ma: 'A5', nhom: 'hoc_tap', ten: 'Chuỗi làm bài', mo_ta: 'Số ngày liên tiếp có lượt luyện được tính (mọi môn)', don_vi: 'ngày', gan_mon: false, ky_cho_phep: ['hien_tai'], ky_mac_dinh: 'hien_tai', san_sang: true, ghi_chu: null },
  { ma: 'B1', nhom: 'ket_qua_lop', ten: 'Mock Test tháng', mo_ta: 'Điểm Mock Test gần nhất (đề mỗi khối khác nhau)', don_vi: 'điểm', gan_mon: true, ky_cho_phep: ['thang'], ky_mac_dinh: 'thang', san_sang: true, ghi_chu: null },
  { ma: 'C1', nhom: 'game', ten: 'Leo tháp Sinh tồn', mo_ta: 'Tầng cao nhất trong 5 phút', don_vi: 'tầng', gan_mon: true, ky_cho_phep: ['hien_tai'], ky_mac_dinh: 'hien_tai', san_sang: false, ghi_chu: 'Sắp có' },
]
const TEN_MAU = ['Nguyễn Khôi Nguyên', 'Trịnh Bảo Ngọc', 'Lê Minh Anh', 'Phạm Gia Hân', 'Đỗ Quang Huy', 'Vũ Thảo Vy', 'Bùi Đức Anh', 'Hoàng Mai Chi']
const BXH_TOP = (toiHang: number | null) => Array.from({ length: 20 }, (_, i) => ({
  hang: i + 1, ten: TEN_MAU[i % TEN_MAU.length], ma_hs: `HS0${500 + i * 7}`, lop: i % 2 ? '9B2' : '9A2', gia_tri: 40 - i * 2, la_toi: toiHang === i + 1,
}))
function MauBxh({ tt }: { tt: number }) {
  const [loai, setLoai] = useState(tt === 3 ? 'C1' : 'A1')
  const [pv, setPv] = useState<'khoi' | 'toan_bk'>('khoi')
  const [ky, setKy] = useState<'hom_nay' | 'tuan' | 'thang' | 'mua' | 'hien_tai'>('thang')
  const d = BXH_DM.find((x) => x.ma === loai) ?? BXH_DM[0]
  const kq: BxhKetQua = !d.san_sang ? { ma: d.ma, ten: d.ten, san_sang: false, ghi_chu: d.ghi_chu ?? 'Sắp có' }
    : { ma: d.ma, ten: d.ten, san_sang: true, don_vi: d.don_vi, ky, pham_vi: pv, khoi: '9', tong: pv === 'khoi' ? 78 : 339,
        top: BXH_TOP(tt === 1 ? 6 : null), toi: tt === 1 ? { hang: pv === 'khoi' ? 6 : 41, gia_tri: 14 } : null }
  return <BangXepHangView dm={BXH_DM} loai={loai} onLoai={(m) => { setLoai(m); setKy(BXH_DM.find((x) => x.ma === m)?.ky_mac_dinh ?? 'thang') }} pv={pv} onPv={setPv} ky={ky} onKy={setKy}
    kq={kq} dangTai={false} loi={null} mon="Toán" />
}

function Man({ man, tt }: { man: string; tt: number }) {
  const [mo, setMo] = useState<string | null>(tt === 1 ? 'athena' : null)
  const [mon, setMon] = useState('Toán')
  const [dong, setDong] = useState(false) // đóng lớp phủ để xem màn phía sau
  if (man === 'the_gioi') return <MauTheGioi key={tt} tt={tt} />
  if (man === 'home') return <MauHome tt={tt} />
  if (man === 'nhiem_vu') {
    const d = [M.NV_GIUA_THANG, M.NV_DAU_THANG, M.NV_CHUA_MO][tt - 1] ?? M.NV_GIUA_THANG
    return <Khung nenAnh="nhiem_vu"><DauNv /><NhiemVuView d={d} onLuyenYeu={noop} onVongQuay={noop} /></Khung>
  }
  if (man === 'vi_xu') {
    const T: Partial<Record<NhomKey, NhomTong>> = { et: { tong: 420, soLuong: 6, items: [] }, btvn: { tong: 260, soLuong: 4, items: [] }, nhiem_vu: { tong: 640, soLuong: 12, items: [] }, thanh_tuu: { tong: 800, soLuong: 3, items: [] } }
    return <Khung nenAnh="nhiem_vu"><Dau tieuDe="Ví xu của em" phu="Xu để đổi quà — kiếm bằng cách học chăm chỉ mỗi ngày" />
      <div className="mt-4 grid grid-cols-2 gap-2.5 md:gap-3">{THU_TU_NHOM.map((k) => <NguonCard key={k} nhom={k} tong={T[k]} onClick={noop} />)}</div></Khung>
  }
  if (man === 'bao_loi_cau') return <Khung nenAnh="nhiem_vu"><Dau tieuDe="Câu 3" phu="Nút ⚑ Báo lỗi nằm cùng hàng với Gợi ý ở mỗi câu" /><div className="mt-4 flex justify-end"><NutBaoLoiCau baiTestCauId="00000000-0000-0000-0000-000000000000" /></div></Khung>
  if (man === 'bxh') return <MauBxh tt={tt} />
  if (man === 'thanh_tuu') {
    const d = tt === 2 ? TT_MOI_VAO : TT_GIUA_MUA
    return <Khung nenAnh="thanh_tuu"><Dau tieuDe="Thành tựu của em" phu="Thành tựu mùa · giải thưởng cuối tháng · huy hiệu" /><ThanhTuuMoiView d={d} />
      {tt === 3 && <MungThanhTuu nhan={{ ma: 'TT05', bac: 2, mon: 'Toán', exp: 200, xu: 0, ten: 'Chuỗi làm bài', moi: true }} onDong={noop} />}</Khung>
  }
  if (man === 'album') {
    const al = tt === 2 ? M.ALBUM_MOI : M.ALBUM_GIUA_NAM
    return <Khung><Dau tieuDe="Huy hiệu Toán" phu={tieuDeAlbum(al)} />
      <AlbumView al={al} mo={mo} onMo={(k) => setMo((x) => (x === k ? null : k))} chucMung={tt === 3 && !dong ? M.SAO_MOI : null} onDongChucMung={() => setDong(true)} /></Khung>
  }
  if (man === 'rank') {
    const d = [M.RANK_CAPTAIN, M.RANK_NOVICE, M.RANK_THAN, M.RANK_CAPTAIN][tt - 1] ?? M.RANK_CAPTAIN
    return <Khung><Dau tieuDe="Rank Toán" phu="Mùa này · khối 7 · hành trình người thường → thần" />
      <RankView d={d} onThuThach={noop} chucMung={tt === 4 && !dong ? 3 : null} onDongChucMung={() => setDong(true)} /></Khung>
  }
  if (man === 'ho_so') {
    const [rank, hs, dh] = tt === 2 ? [M.RANK_NOVICE, M.HOSO_MOI, null] : tt === 3 ? [M.RANK_THAN, M.HOSO_THAN, 'Quán quân Bảng đua tháng 9'] : [M.RANK_CAPTAIN, M.HOSO_KHA, 'Xuất sắc tháng 9']
    return (
      <ManHS>
        <DauTrangHS tieuDe="Hồ sơ" phu={mon} onBack={noop} />
        <HoSoView hoTen="Nguyễn Minh Anh" anhUrl={null} danhHieu={dh} mons={M.MONS_2} mon={mon} onChonMon={setMon}
          rank={rank} nv={tt === 2 ? M.NV_DAU_THANG : M.NV_GIUA_THANG} hs={hs} onRank={noop} onAlbum={noop} onDoiKhoe={noop} />
        {tt === 4 && !dong && <ChonKhoe hs={M.HOSO_KHA} onHuy={() => setDong(true)} onLuu={async () => setDong(true)} />}
      </ManHS>
    )
  }
  if (man === 'the_tv') {
    return (
      <ManHS>
        <DauTrangHS tieuDe="Thẻ nhỏ trên TV lớp" phu="1 dòng: avatar-khung · tên ngắn · biểu tượng bậc · 3 huy hiệu khoe — không hiện hạng" />
        <TheTVHS hoTen="Nguyễn Minh Anh" anhUrl={null} bac={9} khoe={M.HOSO_THAN.khoe} />
        <TheTVHS hoTen="Trần Gia Bảo" anhUrl={null} bac={3} khoe={M.HOSO_KHA.khoe} />
        <TheTVHS hoTen="Lê Khánh Linh" anhUrl={null} bac={1} khoe={[]} />
      </ManHS>
    )
  }
  return <BoHinh />
}

function O({ nhan, children }: { nhan: string; children: ReactNode }) {
  return <div className="flex flex-col items-center gap-1.5 text-center"><div className="flex min-h-[70px] items-center">{children}</div><span className="text-[12px]" style={{ color: MAU.muted }}>{nhan}</span></div>
}

// Mọi hình trong 1 trang — soát kit sau khi chép PNG (thiếu file ⇒ ảnh vỡ ngay ở đây).
function BoHinh() {
  return (
    <ManHS>
      <DauTrangHS tieuDe="Bộ hình gamification" phu={`Kit: huy hiệu ${KIT.huy_hieu ? 'PNG' : 'hình tạm'} · biểu tượng bậc ${KIT.rank_bieu_tuong ? 'PNG' : 'hình tạm'} · khung avatar ${KIT.rank_khung ? 'PNG' : 'hình tạm'} · chung ${KIT.rank_chung ? 'PNG' : 'hình tạm'} · nhiệm vụ ${KIT.nhiem_vu ? 'PNG' : 'emoji'}`} />
      <div className="p-4" style={THE}>
        <p className="mb-3 text-[14.5px] font-extrabold" style={HEAD}>Huy hiệu — khoá · ★1…★5 · bản nhỏ (≤ 64px)</p>
        <div className="flex flex-col gap-4">
          {Object.keys(MAU_HH).map((k) => (
            <div key={k} className="flex flex-wrap items-end gap-x-3 gap-y-2">
              {[0, 1, 2, 3, 4, 5].map((s) => <O key={s} nhan={s ? `${k} ★${s}` : `${k} khoá`}><HinhHuyHieu hhKey={k} sao={s} size={56} /></O>)}
              <O nhan="nhỏ khoá"><HinhHuyHieu hhKey={k} sao={0} size={40} /></O>
              <O nhan="nhỏ ★3"><HinhHuyHieu hhKey={k} sao={3} size={40} /></O>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4" style={THE}>
        <p className="mb-3 text-[14.5px] font-extrabold" style={HEAD}>Rank — biểu tượng · 64 · khung avatar · khung 96 · sao</p>
        <div className="flex flex-col gap-5">
          {BAC.map((b) => (
            <div key={b.bac} className="flex flex-wrap items-end gap-x-4 gap-y-2">
              <O nhan={`${b.bac} ${b.ten}`}><BieuTuongBac bac={b.bac} size={110} /></O>
              <O nhan="bieu_tuong_64"><BieuTuongBac bac={b.bac} size={40} nho /></O>
              <O nhan="khung_avatar"><AvatarKhung bac={b.bac} size={120} initials="MA" /></O>
              <O nhan="khung_avatar_96"><AvatarKhung bac={b.bac} size={52} initials="MA" /></O>
              <O nhan="sao">{b.bac < 9 ? <SaoBac n={2} /> : <span style={{ color: MAU.muted }}>—</span>}</O>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4" style={THE}>
        <p className="mb-3 text-[14.5px] font-extrabold" style={HEAD}>Icon nhiệm vụ</p>
        <div className="grid grid-cols-6 gap-2">
          {Object.keys(ICON_NV).map((m) => <O key={m} nhan={m}><IconNV ma={m} size={26} /></O>)}
        </div>
      </div>
    </ManHS>
  )
}

export default function XemMauGami() {
  const q = new URLSearchParams(location.search)
  useApSkinGoc(GD_XEM) // biến --sk-* của style đang xem cho MỌI màn trong trang mẫu
  const [man, setMan] = useState(q.get('man') ?? 'nhiem_vu')
  const [tt, setTt] = useState(Number(q.get('tt') ?? 1) || 1)
  const an = q.has('an')
  const doi = (m: string, t: number) => {
    setMan(m); setTt(t)
    const u = new URL(location.href); u.searchParams.set('man', m); u.searchParams.set('tt', String(t)); history.replaceState(null, '', u)
  }
  const cur = MAN.find((m) => m.id === man) ?? MAN[0]
  const chip = (chon: boolean) => (chon ? { background: MAU.acc, color: MAU.accInk } : { ...THE_TRON, borderRadius: 999, color: MAU.ink })
  return (
    <>
      <NutGopYNoi />{/* xem thử nút góp ý nổi (ở app thật gắn ở AppHS cho mọi màn) */}
      {!an && (
        <div className="sticky top-0 z-30 flex flex-col gap-1.5 px-3 py-2 text-[13px] font-bold" style={{ background: MAU.bg, borderBottom: `1px solid ${MAU.line}`, color: MAU.ink }}>
          <div className="flex gap-1.5 overflow-x-auto">
            <span className="shrink-0 self-center pr-1" style={{ color: MAU.muted }}>XEM MẪU</span>
            {MAN.map((m) => <button key={m.id} onClick={() => doi(m.id, 1)} className="shrink-0 rounded-full px-3 py-1" style={chip(m.id === cur.id)}>{m.ten}</button>)}
          </div>
          {cur.tt.length > 1 && (
            <div className="flex gap-1.5 overflow-x-auto">
              {cur.tt.map((t, i) => <button key={t} onClick={() => doi(cur.id, i + 1)} className="shrink-0 rounded-full px-3 py-1" style={chip(tt === i + 1)}>{i + 1}. {t}</button>)}
            </div>
          )}
        </div>
      )}
      <Man key={`${cur.id}-${tt}`} man={cur.id} tt={tt} />
    </>
  )
}
