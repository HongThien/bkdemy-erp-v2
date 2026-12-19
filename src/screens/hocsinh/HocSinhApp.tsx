// ============================================================================
// HocSinhApp — app HS-facing (mobile) làm BTVN online. Slice 1: trắc nghiệm + trả lời ngắn.
// Luồng (Thùy chốt): 1 câu/màn → chọn đáp án → "Xác nhận" (tránh ấn nhầm) → chấm tức thì
//   → hiện đáp án + lời giải chi tiết của câu → "Câu tiếp". BTVN reveal ngay, làm lại tới hạn.
// Skin = plain-clean; game (Fredoka/mascot/gradient) làm phiên design sau.
// ============================================================================
import { batPoll } from '../../lib/poll'
import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../../lib/supabase'
import { MathText, ChuMon, TenCT } from '../kho/ui'
import { NguLieuHS } from './NguLieuHS'
import { MON_LUYEN_CHUNG_MINH } from '../../lib/mon'
import { LamDienO } from './DienOCau'
import { KeoThaCau } from './KeoThaCau'
import {
  listBaiTestCuaHS, getBaiTestFull, moBaiLam, traLoiCau, boQuaCau, chamLamLai, baoSai, nopBai, chuCaiChon, chiSoCuaChu,
  getETDe, luuDapAnET, nopET, getETDapAnDaLuu, xemGoiY, daHetHan, laNopMuon,
  type BaiTestCuaHS, type BaiTestFull, type BaiLamCau, type ETCauDe, type ETReveal,
} from '../../lib/testonline'
import { tenPhanHienThi } from '../../lib/phanTuLuan'
import { diemDeThiCuaToi, type DiemCuaToi } from '../../lib/dethi'
import { mucDeadline, nhanConLai } from '../../lib/tuan'
import {
  luotTuLuyenHomNay, sinhTuLuyen, sinhTuLuyenChuDe, monCuaHS, khoiCuaHS, xepHangTuLuyen,
  chonMonHS, monDangChon, datMonTam, layMonTam, type MonRiengHS,
  TU_LUYEN_SO_CAU_MOI_LUOT, type XepHangRow, type LopMonHS,
} from '../../lib/tuluyen'
import ThanhChonMon from './ThanhChonMon'
import { ChonDangChuDe, ChonLoaiTuLuyen } from './TuLuyenChuDe'
import { GameNhungHS, GiaiVoDichHS, HocTapHS } from './hoctap/HocTapHS'
import { ChinhPhucHS } from './hoctap/ChinhPhucHS'
import { ChonNhanVatHS } from './hoctap/ChonNhanVatHS'
import { datGioiDau, laNvChon, type NvId } from './skin/nhanVat'
import { chonNhanVat } from '../../lib/giaodien_hs'
import { NhungHet, type NhungDau } from './phieuluu/nhungDau'
import { BaoLuotHS } from './BaoLuot'
import GopYHS from './GopYHS'
import { MungMocChuoi, BannerChuoi } from './ChuoiHS'
import type { Chuoi } from '../../lib/chuoi'
import { MA_TINH_NANG_O, type TinhNangMo } from '../../lib/tinhnang'
import { khoiDongHS, manChinhHS, type ManChinhHS } from '../../lib/hs_home'
import { TheTran, PHIEN, CLS_PHIEN, NgocChu, NUT_TRAN, HOP_LOI_GIAI, FONT_TRAN } from './skin/KhungTran'
import { hocTapBat, phieuLuuBat } from './phieuluu/coBat'
// Khu HỌC TẬP (5 đảo) — sau CỜ, mặc định TẮT ở bản thật (bật ở bản thử nghiệm / ?hoctap=1). Tắt ⇒ ô Tự luyện + màn chọn cũ như trước 03/10.
const HOC_TAP = hocTapBat()
const PhieuLuuHS = lazy(() => import('./phieuluu/PhieuLuuHS'))
const LuyenYeuDau = lazy(() => import('./luyen/LuyenYeuDau')) // khung đấu chung (kéo theo chunk PhieuLuuHS) — chỉ tải khi vào Luyện dạng yếu có hiệu ứng game
import { ManCho as ManChoChuyen, napPhieuLuu } from './phieuluu/chuyenCanh'
import { mayManHSCuaToi } from '../../lib/maymai_hs'
import { htdCoMo, htdSinh, htdCauBaiTest, duoiTienTrinh, type CauHTD } from '../../lib/hoctudau'
import BoTroDuoiHS from './BoTroDuoiHS'
import { ChonChuDeHTD, ChonChuyenDeHTD, ChiTietDangHTD, LyThuyetHTD, dangDangHoc, type ChuDeNhom, type ChuyenDeNhom } from './HocTuDau'
import DoiMatKhau from './DoiMatKhau'
import CaBoTroHS, { RetestHS, BoTroBanner, LichBoTroHS, CaBuHS } from './CaBoTroHS'
import { caCuaToi, retestCuaToi, lichBoTroCuaToi, RETEST_BAT, type LichBoTro, type RetestCuaToi } from '../../lib/botro_yeu_ca'
import { listThongBaoHS, docTatCaThongBao, type ThongBaoHS } from '../../lib/thongbaohs'
import { listTinMoiHS, docTinMoi, type TinMoiHS } from '../../lib/tinmoi_hs'
import TinMoiKhung from './TinMoiHS'
import { listBaiTraCuaToi, demBaiTraChuaXem, type BaiTraHS as BaiTraRow } from '../../lib/btvntra'
import BaiTraHS, { ngayNgan } from './BaiTraHS'
import HomeHS, { type HomeCard } from './HomeHS'
import HomeHS912 from './HomeHS912'
import { KHOI_CHON_SKIN, laySkin, skinMacDinhTheoKhoi, type GiaoDien } from './skin/registry'
import { useApSkinGoc, GD_MAC_DINH, GD_CAP1, ManHS, DauTrangHS, TheHS, TrongHS, MAU, THE, THE_TRON, HEAD, useMedia, useLoi } from './skin/KhungHS'
import { home912, type Home912 } from '../../lib/giaodien_hs'
import DanhSachHS, { type DsRow } from './DanhSachHS'
import MayManHS from './MayManHS'
import MoiQuayMayMan from './MoiQuayMayMan'
import { ghiMoApp, thanhTuuChoNhan } from '../../lib/thanhtuu_moi'
import BangXepHangHS from './bxh/BangXepHangHS'
import ThanhTuuHS from './ThanhTuuHS'
import BaiTapGiaoHS from './BaiTapGiaoHS'
import { demBaiTapCuaToi } from '../../lib/baiTapBoTro'
import ThongTinHocTap from './ThongTinHocTap'
import { MucTieuTuanTheoMon } from './MucTieuTuanHS'
import SoTayHS from './SoTayHS'
import ViXuHS from './ViXuHS'
import TheGioiHS from './thegioi/TheGioiHS'
import { theGioiHome, type TheGioiHome } from '../../lib/thegioi'
import RankHS from './RankHS'
import NhiemVuHS from './NhiemVuHS'
import ThuVienHS from './ThuVienHS'
import OnThiHS from './OnThiHS'
import { onThiDiem, type DiemThiThu } from '../../lib/onthi'
import HuongDanHS from './huongdan/HuongDanHS'
import TroChoiHS, { BaoTriNongTraiHS, GameNongTraiHS } from './trochoi/TroChoiHS'
import { rankBat } from './phieuluu/coBat'
import GioiThieuYeu from './luyen/GioiThieuYeu'
import TutorialHS from './tutorial/TutorialHS'
import { LocMoi } from './tutorial/LocMoi'
import { LocMoGame } from './tutorial/LocMoGame'
import { NutBaoLoiCau } from './gopy/BaoLoiCau'
import { datMan, EVT_MO_GOP_Y } from './gopy/manHienTai'
import BaiCapNhatHS from './capnhat/BaiCapNhatHS'
import BannerCapNhat from './capnhat/BannerCapNhat'
import { BAI_GAME_THU, TU_MO } from './capnhat/noiDungCapNhat'
import { chuongMo, CHUONG_LOI, CHUONG_TIN_MOI, NGUOI_DAN_LOC, type DichThu } from './tutorial/noiDungTutorial'
import { tutorialGhi } from '../../lib/tutorial_hs'
import AlbumHS from './AlbumHS'
import HoSoHS from './HoSoHS'
import AvatarHS from './AvatarHS'
import { thuThachLuotDo, sinhThuThach, ketQuaThuThach, rankCuaToi, type KetQuaThuThach, type RankCuaToi } from '../../lib/rank'
import { nhiemVuCuaToi, type NhiemVuCuaToi } from '../../lib/nhiemvu'
import { anhBac } from './gami/hinh'

type Chon = number | string | (string | null)[] | null // TN=index · TLN=chuỗi · ĐS=mảng 'D'/'S'
type CauState = { chon: Chon; kq: { verdict: string; key: unknown; baiLamCauId: string } | null; baoRoi?: boolean; boQua?: boolean; daBo?: boolean /* bấm "Bỏ qua" ⇒ ghi SAI */ }
type MenhDeSnap = { noi_dung: string; loi_giai?: string | null }

const LOAI_TEN: Record<string, string> = { btvn: 'BTVN', et: 'ET', giao_trinh: 'Bài tập', de_thi: 'Đề thi', bo_tro: 'Bổ trợ', bo_tro_test: 'Kiểm tra cuối buổi', retest: 'Kiểm tra lại', thi_thu: 'Thi thử' }
// Chế độ THI (giấu đáp án tới khi nộp, chấm server, chỉ tính lần nộp đầu) — ET, đề thi trường/sở, và 2 bài của
// ca bổ trợ yếu (test cuối ca · retest) — PLAN-botro-yeu-ca.md.
const THI_LOAI = new Set(['et', 'de_thi', 'bo_tro_test', 'retest', 'thi_thu'])
// Làm KIỂU THI (cả bài rồi nộp một lần, máy chủ chấm, nộp xong mới thấy đáp án) = loại thi HOẶC bài luyện đề (spec-luyen-de §2:
// BTVN từ đề của lớp luyện đề vẫn là loại btvn khi tính đo, chỉ CÁCH LÀM là kiểu thi — nhãn bai_test.luyen_de).
const laBaiThi = (t: { loai: string; luyen_de?: string | null }) => THI_LOAI.has(t.loai) || !!t.luyen_de

// ── MÀN CHÍNH = 6 Ô VUÔNG (Thùy chốt 17/08) ─────────────────────────────────
// 3 ô đầu nối THẲNG với tài liệu trên lớp: mỗi ô = 1 loại doc phát hành từ Kho
// (giáo trình buổi → giao_trinh · ET → et · BTVN → btvn). Không thêm gì ở tầng dữ
// liệu — chỉ tách danh sách phẳng cũ thành 3 cửa.
// 3 ô sau CHƯA build (spec đã có, xem spec-test-online.md §12): tự luyện (hệ tự sinh
// 10 câu theo dạng yếu, ĐẾM vào mastery) · thông tin học tập (dạng yếu + %Đ-C-S theo
// dạng/chuyên đề + xếp hạng lớp/khối) · làm đề thi thử (đề trường/sở, sắp nhập nhiều).
// 2 CỘT — màn điện thoại dọc (Thùy: "màn hình điện thoại là dọc mà").
// Bảng xếp hạng (Thùy 21/08: "ko phải chỉ 5T. Hiện cho các khối tiểu học") — mọi khối cấp 1, MỖI
// EM xếp hạng với ĐÚNG khối của mình (BangXepHang tự đọc khoiCuaHS(), không hardcode '5T' nữa).
// 07/10: Bảng xếp hạng MỚI (bxh/BangXepHangHS) dùng cho cấp 2–3; cấp 1 vẫn BangXepHang cũ ⇒ không còn ô nào chỉ-cấp-1 ở đây.
const KHU_CHI_CAP1 = new Set<KhuId>([])
// MÔN LÀ TRỤC NGOÀI CÙNG (Thùy 01/10: "chuyển môn là phải chuyển các tính năng học tập tương ứng. Chơi thì không cần"):
// ô CHƠI = chung mọi môn (khối "Giải trí" ở Home, đổi môn không đổi); mọi ô còn lại thuộc góc học tập của môn đang chọn.
// 03/10 (Thùy): Nhiệm vụ xuống Giải trí · thêm Thư viện BK (Rank là thẻ con trong đó).
const KHU_CHOI = new Set<KhuId>(['the_gioi', 'nhiem_vu', 'thu_vien', 'tro_choi', 'may_man', 'thanh_tuu', 'vi_xu'])
// Ô học tập rút câu từ KHO của môn — môn chưa có kho (co_kho=false, vd Tiếng Anh) thì khoá + báo, KHÔNG gọi RPC.
// (Ô bài trên lớp/ET/BTVN/đề thi không cần kho: đọc bài thầy cô phát hành, môn nào cũng chạy.)
const KHU_CAN_KHO = new Set<KhuId>(['tu_luyen', 'thong_tin', 'so_tay'])
type KhuId = 'giao_trinh' | 'et' | 'btvn' | 'tu_luyen' | 'muc_tieu' | 'thong_tin' | 'de_thi_thu' | 'xep_hang' | 'may_man' | 'thanh_tuu' | 'bai_tap_giao' | 'so_tay' | 'vi_xu' | 'the_gioi' | 'nhiem_vu' | 'rank' | 'thu_vien' | 'tro_choi'
// direct = ô này KHÔNG đi qua màn "danh sách nhiều bài" (setKhu+tab) — bấm vào thẳng 1 màn riêng.
// Tự luyện là 1 PHIÊN đang-tiếp-diễn trong ngày (không phải danh sách bài đã phát hành theo ngày
// như ET/BTVN), nên không hợp mô hình list+tab dùng chung — mỗi màn direct tự lo dữ liệu riêng.
// mau = màu nền ô icon (Thùy: giống app PH — mỗi ô 1 màu, đúng ".function .blue/.green/..." trong
// bkdemy-ph-app/app/ph-v3.css, KHÔNG phải xám phẳng đơn điệu như bản trước).
const KHU: { id: KhuId; ten: string; icon: string; loai?: string; direct?: boolean; mau: string }[] = [
  { id: 'giao_trinh', ten: 'Bài tập trên lớp', icon: '📓', loai: 'giao_trinh', mau: 'brand' },
  { id: 'et', ten: 'ET', icon: '📋', loai: 'et', mau: 'ph-purple' },
  { id: 'btvn', ten: 'BTVN', icon: '🏠', loai: 'btvn', mau: 'ph-orange' },
  { id: 'tu_luyen', ten: HOC_TAP ? 'Học tập' : 'Tự luyện', icon: '🎯', direct: true, mau: 'ph-green' }, // Thùy 03/10: Tự luyện ⇒ khu HỌC TẬP 5 ô (spec-che-do-game §7)
  { id: 'nhiem_vu', ten: 'Nhiệm vụ', icon: '📜', direct: true, mau: 'ph-green' }, // Thùy 01/10: ra màn chính · 03/10: xuống khối Giải trí
  { id: 'muc_tieu', ten: 'Mục tiêu tuần', icon: '🚩', direct: true, mau: 'ph-green' }, // 13/11 (spec-muc-tieu-tuan): tờ mục tiêu tuần của môn đang chọn
  { id: 'thong_tin', ten: 'Thông tin học tập', icon: '📈', direct: true, mau: 'brand' },
  { id: 'so_tay', ten: 'Sổ tay kiến thức', icon: '📖', direct: true, mau: 'ph-purple' },
  { id: 'the_gioi', ten: 'Thế giới BK', icon: '🌏', direct: true, mau: 'brand' }, // mạng xã hội khoe — spec-the-gioi-bk.md
  { id: 'xep_hang', ten: 'Bảng xếp hạng', icon: '🏆', direct: true, mau: 'ph-orange' },
  { id: 'de_thi_thu', ten: 'Làm đề thi thử', icon: '📄', loai: 'de_thi', mau: 'ph-purple' }, // 27/09: đề thi thầy/cô phát hành cho lớp (fn_de_thi_mo)
  { id: 'thu_vien', ten: 'Thư viện BK', icon: '📚', direct: true, mau: 'brand' }, // 03/10: nơi tìm hiểu mọi thông tin trên app (Rank ở trong)
  { id: 'tro_choi', ten: 'Trò chơi', icon: '🎮', direct: true, mau: 'brand' }, // 06/10: danh sách game (Nông trại BK + sắp có) — khối Giải trí
  { id: 'thanh_tuu', ten: 'Thành tựu', icon: '🏆', direct: true, mau: 'ph-orange' }, // 11/10: cấp 3 hiện đủ ô như lớp 9 (trước đây thiếu Thành tựu + Ví xu)
  { id: 'vi_xu', ten: 'Ví xu', icon: '🪙', direct: true, mau: 'ph-orange' },
]
// ── KHU cấp 2 (lớp 6-9) — Thùy 11/09: ẨN Bài tập trên lớp/ET/BTVN, thêm 3 ô mới ─────────────────
// (Bài tập được giao "sắp có" — sau này nối bổ trợ; Thành tựu = giai_thuong đã công bố; May mắn =
//  vòng quay 4 EXP có điều kiện 10 câu tự luyện đúng ≥70% + tối đa 1 lượt/ngày.)
// Cấp 3 (khối 10-12) — Thùy CHƯA nói đổi, giữ KHU cũ. Cấp 1 dùng HomeCap1 riêng, không đụng.
const KHU_CAP2: { id: KhuId; ten: string; icon: string; direct?: boolean; sapCo?: boolean }[] = [
  { id: 'tu_luyen',      ten: HOC_TAP ? 'Học tập' : 'Tự luyện', icon: '🎯', direct: true },
  { id: 'muc_tieu',      ten: 'Mục tiêu tuần',      icon: '🚩', direct: true },  // 13/11 (spec-muc-tieu-tuan): tờ mục tiêu tuần của môn đang chọn
  { id: 'nhiem_vu',      ten: 'Nhiệm vụ',           icon: '📜', direct: true },  // Thùy 01/10: ra màn chính · 03/10: khối Giải trí
  { id: 'xep_hang',      ten: 'Bảng xếp hạng',      icon: '🏅', direct: true },  // 07/10: 1 ô LỚN, theo môn (spec-bang-xep-hang.md)
  { id: 'thong_tin',     ten: 'Thông tin học tập',  icon: '📈', direct: true },
  { id: 'so_tay',        ten: 'Sổ tay kiến thức',   icon: '📖', direct: true },
  { id: 'the_gioi',      ten: 'Thế giới BK',        icon: '🌏', direct: true },
  { id: 'de_thi_thu',    ten: 'Làm đề thi thử',     icon: '📄', sapCo: true },
  // 'Bài tập được giao' BỎ (Thùy 03/10): sau này là ô DERIVE — chỉ hiện khi thầy cô thật sự giao, không giữ chỗ.
  { id: 'thu_vien',      ten: 'Thư viện BK',        icon: '📚', direct: true },  // 03/10: Rank thành thẻ con trong đây
  { id: 'tro_choi',      ten: 'Trò chơi',           icon: '🎮', direct: true },  // 06/10: Nông trại BK + game sắp ra mắt
  { id: 'thanh_tuu',     ten: 'Thành tựu',          icon: '🏆', direct: true },
  { id: 'vi_xu',         ten: 'Ví xu',              icon: '🪙', direct: true },
]
// Kit hs-home-v4: minh hoạ (PNG cutout ở public/bk-ui/hs) + doodle chữ tay (Itim, TEXT) + tông màu từng ô.
// KIT_O — mỗi ô có (ill|emoji · doodle · tone). Ô cấp 2 mới CHƯA có PNG cutout — dùng emoji cho khung
// icon (HomeHS ưu tiên emoji nếu có, fallback về ill file PNG). Sau này export PNG thì bỏ emoji.
const KIT_O: Record<KhuId, Pick<HomeCard, 'ill' | 'emoji' | 'doodle' | 'tone'>> = {
  giao_trinh:   { ill: 'purple_bookmark_book', doodle: 'Cố lên!', tone: 'pink' },
  et:           { ill: 'orange_documents', doodle: 'Kiến thức là sức mạnh', tone: 'purple' },
  btvn:         { ill: 'homework_house', doodle: 'Ôn tập mỗi ngày nhé!', tone: 'orange' },
  tu_luyen:     { ill: 'self_practice_target', doodle: 'Small Steps Big Progress', tone: 'green' },
  thong_tin:    { ill: 'study_progress_chart', doodle: 'Hiểu mình để tiến bộ hơn!', tone: 'blue' },
  muc_tieu:     { ill: 'self_practice_target', emoji: '🚩', doodle: 'Rõ mục tiêu, chủ động học!', tone: 'green' },
  so_tay:       { ill: 'purple_bookmark_book', doodle: 'Quên đâu tra đó!', tone: 'purple' },
  the_gioi:     { ill: 'self_practice_target', emoji: '🌏', doodle: '', tone: 'blue' },
  xep_hang:     { ill: 'self_practice_target', doodle: 'Thi đua vui!', tone: 'green' },
  de_thi_thu:   { ill: 'orange_documents', emoji: '📄', doodle: 'Bình tĩnh, tự tin!', tone: 'blue' },
  bai_tap_giao: { ill: 'mock_exam_locked', emoji: '📚', doodle: 'Luyện thêm nè!', tone: 'blue' },
  thanh_tuu:    { ill: 'self_practice_target', emoji: '🏆', doodle: 'Đầy tự hào ♡', tone: 'orange' },
  may_man:      { ill: 'self_practice_target', emoji: '🎰', doodle: 'Luyện chăm là quay!', tone: 'pink' },
  vi_xu:        { ill: 'self_practice_target', emoji: '🪙', doodle: 'Tích xu đổi quà!', tone: 'orange' },
  nhiem_vu:     { ill: 'self_practice_target', emoji: '📜', doodle: 'Xong là có EXP!', tone: 'green' },
  rank:         { ill: 'self_practice_target', emoji: '🛡️', doodle: 'Lên bậc nào!', tone: 'orange' },
  thu_vien:     { ill: 'purple_bookmark_book', emoji: '📚', doodle: 'Tìm hiểu app nào!', tone: 'blue' },
  tro_choi:     { ill: 'self_practice_target', emoji: '🎮', doodle: 'Giải lao nào!', tone: 'purple' },
}
// ── Style màn con theo SKIN (Thùy 29/09: đổi style là đổi CẢ màn trong, không chỉ Home) ─────────────────
// Mọi nền/chữ/viền đọc biến --sk-* (skin/KhungHS). Màu cố định CHỈ còn màu ngữ nghĩa đúng/sai/cảnh báo — nền
// ngữ nghĩa dạng TRONG SUỐT để đọc được cả skin sáng lẫn tối. KHÔNG dùng MAU.acc làm màu CHỮ trên nền thẻ
// (Y2K sáng: acc = xanh chanh trên trắng, không đọc được) — chọn/nhấn = viền acc + nền pha acc + chữ ink.
const NEN_MAN: CSSProperties = { background: 'var(--sk-nen-trong)', color: MAU.ink, fontFamily: 'var(--sk-font)' }
const NEN_DUNG = 'rgba(34,160,107,0.16)', NEN_SAI = 'rgba(229,72,77,0.16)', NEN_CB = 'rgba(224,144,30,0.16)'
const VIEN_DUNG = 'rgba(34,160,107,0.5)', VIEN_SAI = 'rgba(229,72,77,0.5)', VIEN_CB = 'rgba(224,144,30,0.45)'
const NEN_ACC = 'color-mix(in srgb, var(--sk-acc) 16%, transparent)' // trình duyệt cũ bỏ qua ⇒ trong suốt, vẫn còn viền acc
const R_TRONG = 'calc(var(--sk-radius) * 0.6)' // bo góc ô con bên trong thẻ — theo skin (Đấu trường = vuông)
const NUT_CHINH: CSSProperties = { background: MAU.acc, color: MAU.accInk, borderRadius: 'var(--sk-radius)', clipPath: 'var(--sk-card-clip)', fontFamily: 'var(--sk-font-head)' }
const NUT_PHU: CSSProperties = { background: MAU.surface, color: MAU.ink, border: `1.5px solid ${MAU.line}`, borderRadius: 'var(--sk-radius)', fontFamily: 'var(--sk-font-head)', backdropFilter: 'var(--sk-blur)', WebkitBackdropFilter: 'var(--sk-blur)' }
const NUT_NOP: CSSProperties = { ...NUT_CHINH, background: MAU.dung, color: '#fff' } // "Nộp bài" giữ xanh ngữ nghĩa (nền màu cố định ⇒ chữ trắng)
// Trạng thái 1 ô đáp án (TN) / nút Đúng-Sai (ĐS) — dùng chung LamBai + LamET.
type TtO = 'dung' | 'sai' | 'chon' | 'thuong'
const O_DAP_AN = (t: TtO): CSSProperties => ({
  borderRadius: R_TRONG, color: MAU.ink,
  ...(t === 'dung' ? { border: `1.5px solid ${VIEN_DUNG}`, background: NEN_DUNG }
    : t === 'sai' ? { border: `1.5px solid ${VIEN_SAI}`, background: NEN_SAI }
    : t === 'chon' ? { border: `2px solid ${MAU.acc}`, background: NEN_ACC }
    : { border: `1.5px solid ${MAU.line}`, background: MAU.surface2 }),
})
// Vòng chữ A/B/C/D: đúng/sai = nền ngữ nghĩa + chữ trắng; đang chọn = nền acc + chữ accInk.
const TRON_CHU = (t: TtO): CSSProperties =>
  t === 'dung' ? { background: MAU.dung, color: '#fff' } : t === 'sai' ? { background: MAU.sai, color: '#fff' }
  : t === 'chon' ? { background: MAU.acc, color: MAU.accInk } : { background: MAU.surface, color: MAU.muted, border: `1px solid ${MAU.line}` }
const NUT_DS = (t: TtO): CSSProperties => ({
  ...O_DAP_AN(t), color: t === 'dung' ? MAU.dung : t === 'sai' ? MAU.sai : t === 'chon' ? MAU.ink : MAU.muted,
  ...(t === 'thuong' ? { background: MAU.surface } : {}),
})
// Ô trả lời ngắn — nền/viền skin, focus viền acc.
const O_NHAP: CSSProperties = { background: MAU.surface2, color: MAU.ink, border: `1.5px solid ${MAU.line}`, borderRadius: R_TRONG }
const O_NHAP_CLS = 'w-full px-4 py-3 outline-none placeholder:text-[color:var(--sk-muted)] focus:!border-[color:var(--sk-acc)] disabled:opacity-70'
// ⭐ Ô TRẢ LỜI NGẮN KIỂU PHIẾU THI (bai_test_cau.kieu_nhap = 'phieu_4o', bài phát hành từ ĐỀ THI — spec-builder §8.4, spec-luyen-de §3):
// đúng 4 ô như phiếu trả lời của Bộ. Thùy 04/12: "khi học sinh click vào chỗ nhập thì mới hiện ra cái nhập" + "tô màu giống hệt
// tô trên giấy" ⇒ bấm vào 4 ô thì TẤM TÔ trượt lên từ đáy màn (thay bàn phím số cũ): lưới 4 cột, mỗi cột tô MỘT ô trong các hàng
// − , 0…9; dấu "−" chỉ có ở cột 1, dấu "," chỉ ở cột 2–3. Bàn phím thật vẫn gõ được. Giá trị lưu KHÔNG đổi = chuỗi như "-2,5"
// (các cột đã tô nối lại từ trái sang, bỏ cột trống) ⇒ cách chấm giữ nguyên.
function them4O(v: string, k: string): string {
  if (v.length >= 4) return v
  if (k === '-') return v === '' ? '-' : v
  if (k === ',') return (v.length === 1 || v.length === 2) && !v.includes(',') ? v + ',' : v
  return /^[0-9]$/.test(k) ? v + k : v
}
const HANG_4O = ['-', ',', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
const tat4O = (h: string, c: number) => (h === '-' && c !== 0) || (h === ',' && (c === 0 || c === 3))
const cot4O = (v: string): string[] => { const a = [...v.slice(0, 4)]; return [0, 1, 2, 3].map((i) => a[i] ?? '') }
/** Đáp số theo đúng cách em TÔ trên phiếu: dấu thập phân là phẩy, dấu trừ dài (kho ghi "1.5" ⇒ hiện "1,5"). */
export const hien4O = (k: unknown): string => String(k ?? '').trim().replace(/\./g, ',').replace(/-/g, '−')
let DONG_TAM_4O: (() => void) | null = null // mỗi lúc chỉ MỘT tấm tô mở (mở câu khác ⇒ tấm cũ tự đóng)
export function ONhap4O({ value, onChange, disabled, co = 19 }: { value: string; onChange: (v: string) => void; disabled?: boolean; co?: number }) {
  const v = (value ?? '').slice(0, 4)
  const [cot, setCot] = useState<string[]>(() => cot4O(v))
  const [mo, setMo] = useState(false)
  const [caoTam, setCaoTam] = useState(0)
  const goc = useRef<HTMLButtonElement>(null)
  const dong = useRef(() => setMo(false)).current
  // Giá trị đổi từ ngoài (khôi phục bài đã lưu) ⇒ xếp lại từ trái; do chính tấm tô đổi thì giữ đúng cột em vừa tô.
  useEffect(() => { setCot((c) => (c.join('') === v ? c : cot4O(v))) }, [v])
  useEffect(() => { if (disabled) setMo(false) }, [disabled])
  useEffect(() => () => { if (DONG_TAM_4O === dong) DONG_TAM_4O = null }, [dong])
  // Mở tấm ⇒ kéo 4 ô của câu này lên ngay trên mép tấm (câu hỏi vẫn nhìn thấy phía trên).
  useEffect(() => { if (mo && caoTam) goc.current?.scrollIntoView({ block: 'end', behavior: 'smooth' }) }, [mo, caoTam])
  const dat = (n: string[]) => { setCot(n); const s = n.join(''); if (s !== v) onChange(s) }
  const to = (h: string, c: number) => { if (!disabled && !tat4O(h, c)) dat(cot.map((x, i) => (i === c ? (x === h ? '' : h) : x))) }
  const moTam = () => { if (disabled) return; if (DONG_TAM_4O && DONG_TAM_4O !== dong) DONG_TAM_4O(); DONG_TAM_4O = dong; setMo(true) }
  const go = (k: string) => { // bàn phím thật: gõ nối tiếp từ trái như trước
    if (disabled) return
    const s = cot.join(''); const n = k === 'xoa' ? s.slice(0, -1) : them4O(s, k)
    if (n !== s) dat(cot4O(n))
  }
  const oHien = (i: number, nho?: boolean) => (
    <span key={i} className={`flex items-center justify-center font-semibold ${nho ? 'h-10 w-9' : 'h-14 w-12'}`}
      style={{ ...O_NHAP, fontSize: nho ? co + 1 : co + 5, ...(mo && !disabled ? { border: `2px solid ${MAU.acc}` } : {}), opacity: disabled ? 0.7 : 1 }}>
      {cot[i] === '-' ? '−' : cot[i]}
    </span>
  )
  return (
    <div tabIndex={disabled ? -1 : 0} className="outline-none"
      onKeyDown={(e) => {
        const k = e.key === '.' ? ',' : e.key === '−' ? '-' : e.key
        if (k === 'Backspace') { e.preventDefault(); go('xoa') } else if (/^[0-9,-]$/.test(k)) { e.preventDefault(); go(k) }
      }}>
      <button ref={goc} type="button" onClick={moTam} disabled={disabled} className="flex items-center gap-2 text-left" aria-label="Tô đáp số" style={{ scrollMarginBottom: mo ? caoTam + 16 : 0 }}>
        {[0, 1, 2, 3].map((i) => oHien(i))}
        {!disabled && !mo && <span className="ml-1 text-[13px]" style={{ color: MAU.muted }}>{v ? 'Bấm để sửa' : 'Bấm để tô đáp số'}</span>}
      </button>
      {mo && !disabled && <div style={{ height: caoTam }} aria-hidden />}
      {mo && !disabled && createPortal(
        <div ref={(el) => { if (el && el.offsetHeight !== caoTam) setCaoTam(el.offsetHeight) }} className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[460px] px-4 pb-[calc(14px+env(safe-area-inset-bottom))] pt-3"
          style={{ background: MAU.bg, color: MAU.ink, borderTop: `1.5px solid ${MAU.acc}`, borderRadius: 'calc(var(--sk-radius) * 1.2) calc(var(--sk-radius) * 1.2) 0 0', boxShadow: '0 -10px 30px rgba(0,0,0,0.35)', ['--o4' as string]: 'clamp(22px, calc((54dvh - 96px) / 12 - 4px), 31px)' }}>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex flex-1 items-center gap-1.5">{[0, 1, 2, 3].map((i) => oHien(i, true))}</div>
            {v && <button type="button" onClick={() => dat(['', '', '', ''])} className="px-3 py-2 text-[14.5px] font-medium active:scale-95" style={NUT_PHU}>Xoá</button>}
            <button type="button" onClick={dong} className="px-4 py-2 text-[14.5px] font-semibold active:scale-95" style={NUT_CHINH}>Xong</button>
          </div>
          <div className="grid justify-center" style={{ gridTemplateColumns: 'repeat(4, var(--o4))', gap: '4px 22px' }}>
            {HANG_4O.map((h) => [0, 1, 2, 3].map((c) => {
              const an = tat4O(h, c), on = cot[c] === h
              return (
                <button key={h + c} type="button" onClick={() => to(h, c)} disabled={an} aria-label={`Cột ${c + 1}: ${h === '-' ? 'dấu trừ' : h === ',' ? 'dấu phẩy' : h}`} aria-pressed={on}
                  className="flex items-center justify-center rounded-full font-semibold leading-none"
                  style={{ width: 'var(--o4)', height: 'var(--o4)', fontSize: 13, visibility: an ? 'hidden' : 'visible', border: `1.6px solid ${on ? MAU.ink : MAU.muted}`, background: on ? MAU.ink : 'transparent', color: on ? MAU.bg : MAU.muted }}>
                  {h === '-' ? '−' : h}
                </button>
              )
            }))}
          </div>
          <p className="mt-2 text-center text-[12.5px]" style={{ color: MAU.muted }}>Tô như phiếu thi: mỗi cột một ô — dấu − ở cột đầu, dấu phẩy ở cột 2 hoặc 3.</p>
        </div>, document.body)}
    </div>
  )
}
/** 4 ô chỉ để HIỆN một đáp số (đáp án đúng sau khi nộp) — cùng dáng với ô em tô. */
export function O4Hien({ gia, mau }: { gia: unknown; mau?: string }) {
  const a = cot4O(hien4O(gia))
  return (
    <span className="inline-flex items-center gap-1 align-middle">
      {a.map((x, i) => <span key={i} className="flex h-9 w-8 items-center justify-center text-[16.5px] font-semibold" style={{ ...O_NHAP, color: mau ?? MAU.ink }}>{x}</span>)}
    </span>
  )
}
// Nút/hộp "Gợi ý" (cảnh báo = cam ngữ nghĩa).
const NUT_GOI_Y = (mo: boolean): CSSProperties => ({ border: `1px solid ${VIEN_CB}`, background: mo ? 'rgba(224,144,30,0.26)' : NEN_CB, color: MAU.canhBao })
const HOP_GOI_Y: CSSProperties = { border: `1px solid ${VIEN_CB}`, background: NEN_CB, borderRadius: R_TRONG }

// Màn chờ (đang tải…) — nền skin, chữ mờ.
function ManCho({ children }: { children: ReactNode }) {
  return <div className="flex min-h-[100dvh] items-center justify-center px-6 text-center text-[15.5px]" style={{ ...NEN_MAN, color: MAU.muted }}>{children}</div>
}
// Màn căn giữa (kết quả cuối / lỗi / rỗng) — nền skin, cột giữa.
function ManGiua({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center" style={NEN_MAN}>
      <div className="flex w-full max-w-md flex-col items-center md:max-w-3xl">{children}</div>
    </div>
  )
}

// Header sub-màn — giờ là DauTrangHS của skin (nút back + tiêu đề font đầu skin).
function Head({ title, sub, onBack }: { title: string; sub?: string; onBack: () => void }) {
  return <DauTrangHS tieuDe={<TenCT ten={title} />} phu={sub} onBack={onBack} />
}

// ── MÀN CHÍNH CẤP 1 — desktop/iPad-first (Thùy 21/08, theo mockup HTML "BK_Academy_Student_App_
// 6_Boxes") — 6 ô: 3 ô CÓ data thật (Tự luyện/Thông tin học tập/Bảng xếp hạng) bấm được, 3 ô CHƯA
// có backend (Bài tập được giao/Sự kiện học tập/Huy hiệu) hiện "Sắp có", KHÔNG bấm được — tránh
// hứa tính năng chưa tồn tại. Bảng màu RIÊNG (không phải bảng ph-* dùng cho cấp 3 — mockup này là
// hướng thiết kế khác hẳn, tươi/nhiều màu hơn, không cố match app PH nữa).
// Thùy 12/09: HS cấp 1 KHÔNG dùng điện thoại — chỉ iPad/laptop → HomeCap1 desktop/iPad-first (grid
// 3 cột full màn, không max-w 430 centered như HomeHS). Nội dung đồng bộ KHU_CAP2 (đã build cho cấp
// 2): 6 ô Tự luyện · Thông tin học tập · Đề thi thử (sắp có) · Bài tập được giao · Thành tựu · May
// mắn. Bảng xếp hạng cũ chuyển vào Thành tựu tương lai (huy hiệu/mốc — placeholder trong ThanhTuuHS).
type BoxCap1DirectId = 'tu_luyen' | 'thong_tin' | 'may_man' | 'thanh_tuu' | 'bai_tap_giao' | 'so_tay' | 'vi_xu'
type BoxCap1 = { id: BoxCap1DirectId; ten: string; mo_ta: string; icon: string; grad: string } | { id: string; ten: string; mo_ta: string; icon: string; grad: string; sapCo: true }
const BOX_CAP1: BoxCap1[] = [
  { id: 'tu_luyen',     ten: HOC_TAP ? 'Học tập' : 'Tự luyện', mo_ta: HOC_TAP ? 'Cùng BK chinh phục thế giới.' : 'Luyện theo dạng bài còn yếu hoặc chủ động chọn nội dung muốn ôn tập.', icon: '🎯', grad: 'from-[#f0e9ff] to-[#faf8ff]' },
  { id: 'thong_tin',    ten: 'Thông tin học tập',  mo_ta: 'Xem kết quả gần nhất, dạng đang yếu, nhận xét và gợi ý ôn tập.',      icon: '📘', grad: 'from-[#e9f9ff] to-[#f6fdff]' },
  { id: 'so_tay',       ten: 'Sổ tay kiến thức',   mo_ta: 'Tra lý thuyết và bài mẫu của từng dạng bài — tìm theo tên hoặc lọc dần.', icon: '📖', grad: 'from-[#f3ecff] to-[#fbf8ff]' },
  { id: 'de_thi_thu',   ten: 'Làm đề thi thử',     mo_ta: 'Đề trường/sở để em luyện làm bài thi thật — sắp mở.',                 icon: '📄', grad: 'from-[#eef2ff] to-[#f7f9ff]', sapCo: true },
  { id: 'thanh_tuu',    ten: 'Thành tựu',          mo_ta: 'Xem giải thưởng cuối tháng, huy hiệu và mốc học tập đã đạt được.',    icon: '🏆', grad: 'from-[#fff8de] to-[#fffbef]' },
  { id: 'vi_xu',        ten: 'Ví xu',              mo_ta: 'Xem số xu hiện có, lịch sử đổi quà và các hoạt động kiếm điểm của em.', icon: '🪙', grad: 'from-[#fff8de] to-[#fffbef]' },
]
// Thùy 22/08 gửi thẳng file mockup tỉ lệ đúng ý (`BK_Academy_Student_Desktop.html`) sau khi bản
// trước "hộp quá to chữ quá nhỏ". Port lại ĐÚNG số đo từ file đó (hero 2 cột kèm art bên phải, hộp
// min-h 208px/icon 58px/tiêu đề 21px/mô tả 13px/pad 24px/gap 18px) thay vì tự đoán tiếp lần 3.
// Bỏ khoá `h-screen overflow-hidden` — mockup gốc của Thùy vốn là trang cuộn tự nhiên theo nội dung
// (không ép vừa 1 màn hình), thân trang cao hơn viewport 13-14" thì cuộn nhẹ là đúng theo THIẾT KẾ
// gốc, không phải bug — khác hẳn bug 21/08 (cuộn do zoom 1.15 lỗi, xem main-hs.tsx).
export function HomeCap1({ hoTen, maHS, onOpen, extra, chuaDoc, onHopThu, maymanCoLuot, thanhTuuCho, chiHien }: { hoTen: string; maHS: string; onOpen: (d: BoxCap1DirectId) => void; extra?: React.ReactNode; chuaDoc: number; onHopThu: () => void; maymanCoLuot?: boolean; thanhTuuCho?: number; chiHien?: (id: string) => boolean }) {
  const boxHien = BOX_CAP1.filter((b) => !chiHien || chiHien(b.id))
  const initials = hoTen.trim().split(/\s+/).slice(-2).map((w) => w[0]).join('').toUpperCase()
  return (
    <div className="min-h-screen" style={{ background: 'radial-gradient(circle at 85% 5%, rgba(115,87,245,.10), transparent 24rem), radial-gradient(circle at 8% 25%, rgba(47,128,237,.08), transparent 22rem), #f4f7fb' }}>
      <div className="mx-auto w-full max-w-[1560px] px-8 py-6">
        {/* Topbar */}
        <div className="mb-[18px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img src="/Logo.png" alt="BK Academy" className="h-9 w-auto" />
            {/* Chip "App học tập..." ẨN dưới 900px (iPad mini portrait 744): topbar chật, chip
                bị squeeze thành cột dọc. Logo BK ACADEMY vẫn đủ danh tính; card user + chuông
                + Thoát phải fit. Bật lại từ ~900px khi có chỗ. */}
            <span className="hidden rounded-full border border-[#e8edf5] bg-white/90 px-3.5 py-2 text-[14.5px] font-bold text-[#576073] shadow-[0_6px_16px_rgba(31,47,79,0.06)] min-[900px]:inline-flex">📚 App học tập cho học sinh</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="flex min-w-[220px] items-center gap-3 rounded-[18px] bg-white py-2 pl-2 pr-3 shadow-[0_6px_16px_rgba(31,47,79,0.06)]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#2486df] to-[#745bf0] text-[14.5px] font-black text-white">{initials}</div>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[15.5px] font-bold text-[#171a2b]">{hoTen}</p>
                <p className="truncate text-[12px] text-[#7b8499]">{maHS.toUpperCase()}</p>
              </div>
            </div>
            {/* Hòm thư — chuông nổi, badge đỏ khi có thư chưa đọc (§ "báo lỗi đúng" gửi vào đây). */}
            <button onClick={onHopThu} title="Hòm thư"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-white text-[17.5px] shadow-[0_6px_16px_rgba(31,47,79,0.06)]">
              🔔
              {chuaDoc > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ph-red px-1 text-[11px] font-bold text-white">{chuaDoc}</span>
              )}
            </button>
            {/* Thoát (Thùy 22/08: "ko thấy nút đăng xuất") — mockup gốc chỉ vẽ mũi tên dropdown chưa
                nối chức năng, thêm nút Thoát riêng, ĐÚNG style icon-button cấp 3 (squircle nổi). */}
            <button onClick={() => supabase.auth.signOut()} title="Đăng xuất"
              className="flex h-10 shrink-0 items-center justify-center rounded-[14px] bg-white px-3.5 text-[14.5px] font-bold text-[#576073] shadow-[0_6px_16px_rgba(31,47,79,0.06)]">
              Thoát
            </button>
          </div>
        </div>

        {/* Hero — 2 cột (chữ trái, art phải) đúng theo mockup, không còn CTA "Tiếp tục học/Xem lịch"
            vì backend chưa có tính năng đó — giữ tỉ lệ khối, bỏ nút giả không có chức năng thật. */}
        <section className="relative grid min-h-[190px] grid-cols-[minmax(0,1fr)_310px] items-center gap-3 overflow-hidden rounded-[30px] px-9 py-7 shadow-[0_16px_40px_rgba(31,47,79,0.08)]" style={{ background: 'linear-gradient(120deg, rgba(255,255,255,.35), rgba(255,255,255,.06)), linear-gradient(120deg, #ece9ff 0%, #e4f1ff 50%, #dff8ff 100%)' }}>
          <div className="pointer-events-none absolute -right-[140px] -top-[210px] h-[420px] w-[420px] rounded-full bg-white/50" />
          <div className="relative z-[1]">
            <p className="m-0 text-[15.5px] font-extrabold text-[#6c7386]">Xin chào,</p>
            <h1 className="m-0 text-[44px] font-black leading-tight tracking-[-1.4px] text-[#171a2b]">{hoTen}! 👋</h1>
            <p className="mt-2.5 max-w-[560px] text-[16.5px] leading-[1.6] text-[#5e667b]">Chọn một nội dung bên dưới để bắt đầu học. Hôm nay tiếp tục chinh phục những dạng bài còn yếu nhé!</p>
          </div>
          <div className="relative z-[1] flex min-h-[140px] items-center justify-center">
            <div className="text-[110px] leading-none [filter:drop-shadow(0_18px_18px_rgba(51,70,110,.16))] [transform:rotate(6deg)]">🚀</div>
          </div>
        </section>

        {extra}
        {/* Lưới 6 ô — số đo port thẳng từ mockup: min-h 208px, icon 58px/30px, tiêu đề 21px, mô tả 13px */}
        <section className="mt-5">
          <div className="mb-3.5 flex items-end justify-between gap-3">
            <div>
              <h2 className="m-0 text-[24px] font-extrabold tracking-[-0.4px] text-[#171a2b]">Khu vực học tập</h2>
              <p className="m-0 mt-1 text-[14.5px] text-[#7b8499]">{boxHien.length} chức năng chính của học sinh.</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-[18px]">
            {boxHien.map((b) => {
              const sapCo = 'sapCo' in b && b.sapCo
              // Badge May mắn: có 1 lượt quay khi đủ điều kiện + chưa quay hôm nay (giống HomeHS cấp 2).
              const badgeSo = !sapCo && b.id === 'may_man' && maymanCoLuot ? 1 : !sapCo && b.id === 'thanh_tuu' ? (thanhTuuCho ?? 0) : 0
              return (
                <button key={b.id} disabled={sapCo} onClick={() => !sapCo && onOpen(b.id as BoxCap1DirectId)}
                  className={`group relative flex min-h-[208px] flex-col items-start rounded-[26px] border border-white/76 bg-gradient-to-br p-6 text-left shadow-[0_16px_40px_rgba(31,47,79,0.08)] transition ${b.grad} ${sapCo ? 'opacity-60' : 'hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(31,47,79,0.12)]'}`}>
                  <div className="mb-[18px] flex h-[58px] w-[58px] items-center justify-center rounded-[18px] bg-white/72 text-[33px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)]">{b.icon}</div>
                  <h3 className="m-0 mb-2 text-[23px] font-extrabold text-[#171a2b]">{b.ten}</h3>
                  <p className="m-0 max-w-[88%] text-[14.5px] leading-[1.55] text-[#626c80]">{b.mo_ta}</p>
                  {badgeSo > 0 && (
                    <span className="absolute right-[17px] top-[17px] flex h-7 min-w-7 items-center justify-center rounded-full bg-[#FF315E] px-2 text-[14.5px] font-extrabold text-white shadow-[0_6px_14px_rgba(255,49,94,.35)]">{badgeSo}</span>
                  )}
                  {sapCo ? (
                    <span className="absolute bottom-[17px] right-[17px] rounded-full bg-white/80 px-2.5 py-1 text-[12px] font-bold text-[#7b8499]">Sắp có</span>
                  ) : (
                    <span className="absolute bottom-[17px] right-[17px] flex h-[38px] w-[38px] items-center justify-center rounded-[13px] bg-white/78 text-[15.5px] font-black text-[#171a2b] transition group-hover:translate-x-0.5">→</span>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-6 flex min-h-[76px] items-center justify-between gap-3.5 rounded-[24px] px-6 py-5 text-white shadow-[0_16px_36px_rgba(101,73,234,0.24)]" style={{ background: 'linear-gradient(135deg, #6549ea, #8368f7)' }}>
          <strong className="text-[20px] tracking-wide">BK ACADEMY</strong>
          <span className="text-[14.5px] opacity-90">Học tập là hành trình, kiên trì là chìa khóa! ✨</span>
        </footer>
      </div>
    </div>
  )
}

export default function HocSinhApp({ hocSinhId, hoTen, maHS }: { hocSinhId: string; hoTen: string; maHS: string }) {
  const [tests, setTests] = useState<BaiTestCuaHS[] | null>(null)
  const [loiTaiBai, setLoiTaiBai] = useState(false) // tải danh sách bài LỖI ≠ "không có bài" — phải nói rõ + cho thử lại
  const [active, setActive] = useState<BaiTestCuaHS | null>(null)
  const [tab, setTab] = useState<'chua' | 'xong'>('chua')
  const [doiMK, setDoiMK] = useState(false)
  const [khu, setKhu] = useState<KhuId | null>(null) // null = màn chính, có ô
  const [tutChuong, setTutChuong] = useState<string | null | undefined>(undefined) // Hướng dẫn chơi → tutorial: id chặng · null = cả hành trình · undefined = không mở
  const [direct, setDirect] = useState<'phieu_luu' | 'tu_luyen' | 'tu_luyen_chon' | 'thu_thach' | 'doi_nhan_vat' | 'dau_truong_bk' | 'chinh_phuc_bk' | 'giai_vo_dich' | 'rank' | 'nhiem_vu' | 'album' | 'ho_so' | 'tu_luyen_chu_de_ds' | 'thong_tin' | 'muc_tieu' | 'xep_hang' | 'bo_tro' | 'duoi_lo_trinh' | 'bu_ca' | 'lich_bo_tro' | 'retest' | 'hop_thu' | 'may_man' | 'thanh_tuu' | 'bai_tap_giao' | 'so_tay' | 'vi_xu' | 'the_gioi' | 'thu_vien' | 'huong_dan' | 'tutorial' | 'gop_y' | 'tro_choi' | 'nong_trai' | 'htd_chu_de' | 'htd_chuyen_de' | 'htd_dang' | 'htd_ly_thuyet' | 'htd_luyen' | 'htd_test' | 'on_thi' | 'on_thi_luyen' | 'on_thi_thi' | 'cap_nhat' | null>(null)
  const [capNhatTu, setCapNhatTu] = useState<null | 'tro_choi' | 'thu_vien'>(null) // bài giới thiệu cập nhật mở từ đâu ⇒ đóng thì về đó (null = màn chính)
  const [yeuVao, setYeuVao] = useState(false) // Luyện dạng yếu: đã qua màn giới thiệu chưa (reset mỗi lần thoát)
  const [tuHoSo, setTuHoSo] = useState(false) // Rank/Album mở từ Hồ sơ ⇒ "Quay lại" về Hồ sơ
  const [tuThuVien, setTuThuVien] = useState(false) // Rank mở từ Thư viện BK ⇒ "Quay lại" về Thư viện (03/10)
  const [tuHome, setTuHome] = useState(false) // Rank/Nhiệm vụ mở từ MÀN CHÍNH (ô / huy hiệu bậc) ⇒ "Quay lại" về màn chính
  const [chuDeDang, setChuDeDang] = useState<{ ma_dang: string; ten_dang: string; chiCauMoi?: boolean } | null>(null) // dạng đã chọn cho "Tự luyện theo chủ đề" (null = luồng tổng hợp)
  // "Học từ đầu" (Thùy 19/09) — ô CHỈ hiện khi HS có case bổ trợ đuổi ĐANG MỞ (tự suy
  // bo_tro_duoi.trang_thai='can_duoi', KHÔNG lưu cờ riêng — xem htd_co_mo). htdMon lưu
  // lại môn đã dùng để check, để gọi RPC htd_* sau này khỏi phải monCuaHS() lại.
  const [htdMo, setHtdMo] = useState(false)
  const [htdMon, setHtdMon] = useState<string | null>(null)
  const [duoiTT, setDuoiTT] = useState<{ xong: number; tong: number } | null>(null) // tiến trình Bổ trợ Đuổi hiện trên thẻ ngoài (15/10)
  const [btTreo, setBtTreo] = useState(0) // 04/12 số nhóm BÀI TẬP BỔ TRỢ đang treo (spec-luyen-de §6) — thẻ chỉ hiện khi > 0 (Thùy 03/10: ô derive)
  const [htdChuDe, setHtdChuDe] = useState<ChuDeNhom | null>(null)
  const [htdChuyenDe, setHtdChuyenDe] = useState<ChuyenDeNhom | null>(null)
  const [htdDang, setHtdDang] = useState<{ ma_dang: string; ten_dang: string; xong: boolean } | null>(null)
  // 16/11: vào màn dạng từ tờ Mục tiêu tuần ⇒ Quay lại / Xong dạng trả về tờ mục tiêu (không về cây Chủ đề → Chuyên đề)
  const [htdTuMtt, setHtdTuMtt] = useState(false)
  const [cap1, setCap1] = useState<boolean | null>(null) // null = chưa biết — chờ trước khi vẽ lưới ô
  const [cap2, setCap2] = useState<boolean | null>(null) // Thùy 11/09: cấp 2 (lớp 6-9) có layout KHU riêng
  const [ttCho, setTtCho] = useState(0) // số THẺ thành tựu đang chờ nhận quà — chỉ số trên ô Thành tựu
  const [maymanCoLuot, setMaymanCoLuot] = useState<boolean>(false) // badge ô "May mắn" (đủ điều kiện + chưa quay hôm nay)
  const [gioiTinh, setGioiTinh] = useState<'nam' | 'nu' | null>(null) // theme nam/nữ màn chính cấp 2/3 (kit hs-home-v4)
  const [anhUrl, setAnhUrl] = useState<string | null>(null) // avatar HS (đổi ngay trong app — ốp từ TA, mig 202609080215)
  // Ca yếu hôm nay (đã điểm danh) + retest đến hạn + LỊCH bổ trợ 3 loại (Thùy 09-09: box "Bổ trợ" LUÔN hiện, có lịch thì liệt kê).
  // coCa (Thùy 22/09, mig 202609221229): TRƯỚC chỉ tính ca YẾU (caCuaToi) — giờ OR thêm "có buổi ĐUỔI
  // hôm nay TA đã điểm danh" (lich[].vao_ca giờ đúng cho cả 2 loại) để box "Bổ trợ" bật y hệt Yếu khi
  // TA bấm Có mặt ở buổi đuổi. Route vào đâu (CaBoTroHS hay Lộ trình đuổi) xem onVaoCaBoTro().
  const [boTro, setBoTro] = useState<{ coCa: boolean; soRetest: number; lich: LichBoTro[] }>({ coCa: false, soRetest: 0, lich: [] })
  const [duoiLoTrinhMon, setDuoiLoTrinhMon] = useState<string | null>(null)
  const [buCa, setBuCa] = useState<string | null>(null) // Thùy 03/10: ca BÙ đang mở (buoi_id) — dạng của buổi đã nghỉ, học bằng màn Học từ đầu
  // Bấm "Bổ trợ" (banner cấp 1) hoặc "Vào ca luyện" (LichBoTroHS cấp 2/3, đã biết entry cụ thể): ca YẾU
  // luôn có sẵn đường CaBoTroHS riêng (tự fetch lại chi tiết) → ưu tiên đó nếu trùng cả 2 cùng lúc; ca
  // ĐUỔI thì mở "Lộ trình bổ trợ đuổi" (LoTrinhDuoiHS, mon lấy từ lịch — không cần RPC riêng).
  function onVaoCaBoTro(c?: LichBoTro) {
    if (c && c.loai === 'bu') { setBuCa(c.buoi_id); setDuoiLoTrinhMon(null); setDirect('bu_ca'); return }
    if (c && c.loai === 'bo_tro_duoi') { setBuCa(null); setDuoiLoTrinhMon(c.mon); setDirect('duoi_lo_trinh'); return }
    setDirect('bo_tro')
  }
  // Hòm thư — chỉ cần SỐ chưa đọc để hiện badge chuông (đếm items đang render, không phải tính nghiệp vụ).
  // + số bài BTVN đã trả em chưa mở (đếm ở DB — thư BTVN không nằm trong thong_bao_hs, xem HopThuHS).
  const [chuaDoc, setChuaDoc] = useState(0)
  const taiChuaDoc = () => Promise.all([
    listThongBaoHS().then((ds) => ds.filter((d) => !d.doc_at).length).catch(() => 0),
    demBaiTraChuaXem().catch(() => 0),
    listTinMoiHS().then((ds) => ds.filter((d) => !d.doc_at).length).catch(() => 0),   // tin mới (giải thưởng, thành tựu…) chưa đọc
  ]).then(([tb, btvn, tm]) => setChuaDoc(tb + btvn + tm))

  // MÔN (28/09 vụ Gia Khiêm; 01/10 thành trục ngoài cùng): chọn môn ở màn chính ⇒ cả góc học tập (bài trên lớp/ET/BTVN,
  // bổ trợ, tự luyện, thông tin học tập, sổ tay, học từ đầu…) chạy theo môn đó; màn con đọc môn qua monCuaHS()/useMonHS().
  // Lỗi mạng ⇒ danh sách rỗng ⇒ không vẽ thanh chọn, màn con tự báo lỗi của nó như trước.
  const [lopMons, setLopMons] = useState<LopMonHS[]>([])
  const [monChon, setMonChon] = useState<string | null>(null)
  const [onThiBt, setOnThiBt] = useState<string | null>(null) // lượt Luyện tập đề cương đang mở
  // Môn mở cho CẢ KHỐI (TSA khối 12, Thùy 03/10: "tự luyện TSA thành 1 mục riêng") — mỗi môn 1 ô riêng ở khối Học tập.
  // Bấm ô ⇒ đặt MÔN TẠM (màn con chạy theo môn đó, thanh chọn môn giữ nguyên); về màn chính ⇒ bỏ môn tạm.
  const [monRieng, setMonRieng] = useState<MonRiengHS[]>([])

  // Lỗi mạng/timeout thoáng qua thì thử lại vài lần; hết lượt vẫn lỗi ⇒ báo "không tải được" (trước đây gán [] ⇒ hiện "không có bài").
  const taiBai = async () => {
    setLoiTaiBai(false)
    for (let lan = 0; lan < 3; lan++) {
      try { setTests(await listBaiTestCuaHS()); return } catch { await new Promise((r) => setTimeout(r, 700 * (lan + 1))) }
    }
    setTests((cu) => cu ?? []); setLoiTaiBai(true)
  }
  useEffect(() => { void taiBai() }, []) // eslint-disable-line
  useEffect(() => { datGioiDau(gioiTinh) }, [gioiTinh]) // giới của linh vật ra trận ở style có bộ đánh riêng (Halloween — skin/nhanVat.ts)
  useEffect(() => { taiChuaDoc() }, [])
  // Khối 6–12 dùng HomeHS912 + skin tự chọn (spec-giao-dien-hs.md; Thùy 28/09: mọi skin mở cho mọi em, cấp 1 còn HomeCap1).
  // giaoDien: undefined = đang tải · null = chưa có dòng hs_giao_dien ⇒ HomeHS912 mở hướng dẫn lần đầu.
  const [nhom912, setNhom912] = useState<boolean | null>(null)
  const [giaoDien, setGiaoDien] = useState<GiaoDien | null | undefined>(undefined)
  // NHÂN VẬT CHÍNH (Thùy 03/10): undefined = đang tải · null = chưa chọn ⇒ bấm Học tập hiện màn chọn · mã = dùng cho bản đồ/đấu trường
  const [nhanVat, setNhanVat] = useState<NvId | null | undefined>(undefined)
  const [duLieu912, setDuLieu912] = useState<Home912 | null>(null)
  // số lời trả lời góp ý em chưa đọc (chấm đỏ ở menu ⋯) — đọc 1 lần lúc mở app; mở màn Góp ý ⇒ DB đánh dấu đã đọc, về Home thì về 0
  const [gopYMoi, setGopYMoi] = useState(0)
  // CHUỖI LÀM BÀI (spec-v1 §3): đọc lúc mở app + mỗi lần quay về màn chính (vừa luyện xong thì lửa sáng ngay). Tải lại NỀN — giữ số cũ tới khi có số mới.
  const [chuoi, setChuoi] = useState<Chuoi | null | undefined>(undefined)
  // CÔNG TẮC TÍNH NĂNG (Thùy 07/10 — mở dần cho HS đỡ ngợp): hỏi DB mỗi lần về màn chính; lỗi ⇒ mở hết (công tắc hỏng không được làm mất app). Ô không có mã (bài trên lớp/ET/BTVN/bổ trợ) không bị ẩn.
  const [tn, setTn] = useState<TinhNangMo | undefined>(undefined)
  const moTN = (ma: string) => tn === 'tat_ca' || (!!tn && tn.has(ma))
  // Nông trại BẢO TRÌ (Thùy 03/11): công tắc 'nt_bao_tri' BẬT ⇒ bấm vào chỉ hiện thông báo. Lỗi đọc công tắc ('tat_ca') thì không coi là bảo trì (server vẫn tự chặn).
  const ntBaoTri = tn !== 'tat_ca' && !!tn && tn.has('nt_bao_tri')
  const [baoTriNT, setBaoTriNT] = useState(false)
  const oMo = (id: string) => !MA_TINH_NANG_O[id] || moTN(MA_TINH_NANG_O[id])
  const rankMo = () => rankBat() && moTN('rank')
  // NÚT GÓP Ý NỔI (ở mọi màn): báo cho nút biết em đang ở màn nào + nghe yêu cầu "Xem góp ý của em" từ tấm nhập nhanh.
  useEffect(() => { datMan(direct ?? (khu ? `khu_${khu}` : 'man_chinh')) }, [direct, khu])
  useEffect(() => {
    const mo = () => { setTuHoSo(false); setDirect('gop_y') }
    window.addEventListener(EVT_MO_GOP_Y, mo)
    return () => window.removeEventListener(EVT_MO_GOP_Y, mo)
  }, [])
  // TUTORIAL DO LỘC DẪN (Thùy 07/10): tiến độ theo TÀI KHOẢN (hs_tutorial). Lần đầu (chưa xem/bỏ qua chặng nào) tự mở; sau đó tính năng MỚI mở ⇒ Lộc đứng góc màn chính
  // mời kể đúng phần mới. `tutXong` undefined = chưa tải/lỗi ⇒ không tự mở, không nhắc (hỏng thì im, không chặn app).
  const [tutXong, setTutXong] = useState<Set<string> | undefined>(undefined)
  const [tutDs, setTutDs] = useState<string[] | null>(null) // null = cả hành trình theo công tắc · mảng = chỉ các chặng này
  const tutLanDau = useRef(false) // đang chạy lượt TỰ MỞ lần đầu (5 chặng lõi) ⇒ Bỏ qua = bỏ qua luôn mọi chặng đang mở (không nhắc từng cái)
  const daTuMoTut = useRef(false)
  const chuongMoi = tn === undefined || tutXong === undefined ? [] : chuongMo(moTN).filter((c) => !tutXong.has(c.id))
  useEffect(() => {
    if (direct !== null || daTuMoTut.current || !tutXong || tn === undefined) return
    if (tutXong.size === 0 && chuongMo(moTN, CHUONG_LOI).length > 0) { daTuMoTut.current = true; tutLanDau.current = true; setTutDs([...CHUONG_LOI]); setDirect('tutorial') }
    // BÀI GIỚI THIỆU CẬP NHẬT (Thùy 19/12): tự mở MỘT lần cho em đã qua hành trình đầu và đang có ô Trò chơi. Em mới tinh thì hành trình đầu đi trước.
    else if (TU_MO && tutXong.size > 0 && !tutXong.has(TU_MO.id) && moTN('tro_choi')) { daTuMoTut.current = true; setCapNhatTu(null); setDirect('cap_nhat') }
    // TIN MỚI (Thùy 03/11): em đã qua hành trình đầu mà chưa xem chặng báo thay đổi ⇒ Lộc tự mở đúng chặng đó MỘT lần (xem hoặc bỏ qua đều ghi hs_tutorial)
    else if (tutXong.size > 0) { const moi = CHUONG_TIN_MOI.filter((id) => !tutXong.has(id)); if (moi.length) { daTuMoTut.current = true; tutLanDau.current = false; setTutDs([...moi]); setDirect('tutorial') } }
  }) // eslint-disable-line react-hooks/exhaustive-deps
  const thuNgay = (d: DichThu) => {
    setTuHome(d !== 'hoc_tap' && d !== 'luyen_yeu') // màn lẻ mở từ tutorial ⇒ "Quay lại" về màn chính
    if (d === 'hoc_tap') setDirect('tu_luyen_chon')
    else if (d === 'luyen_yeu') { setChuDeDang(null); setDirect('tu_luyen') }
    else setDirect(d)
  }
  // Style mặc định THEO KHỐI (Thùy 09/10): lớp 4–7 Minecraft (Khối vuông), lớp 8–12 Anime. Em đã chọn (có dòng hs_giao_dien) thì theo em chọn.
  // KHUNG RỘNG theo MÀN HÌNH (iPad/laptop), không theo cấp học (Thùy 11/10: mọi cấp cùng 1 UI) — trước đây `desktop={!!cap1}`.
  const manRong = useMedia('(min-width: 768px)')
  const [khoiHS, setKhoiHS] = useState<string | null>(null)
  const gdMacDinh: GiaoDien = { ...GD_MAC_DINH, skin: skinMacDinhTheoKhoi(khoiHS) }
  // ── TẢI MÀN CHÍNH — GỘP LƯỢT GỌI (spec-kien-truc §5, Đợt 4 · mig 202611140027 · lib/hs_home) ──
  // Mở app: MỘT RPC (khoiDongHS) thay 9 lượt gọi lẻ (cấp, khối, hồ sơ, môn, môn riêng, nhân vật, giao diện, góp ý) + kèm phần màn chính lượt đầu.
  // Về màn chính: MỘT RPC (manChinhHS: chuỗi · công tắc tính năng · tutorial · Elo/kỳ thi) thay 3–4 lượt. RPC gộp lỗi ⇒ lib tự rơi về gọi lẻ.
  // Trường undefined = phần đó không tải được ⇒ giữ đúng cách xử lý lỗi cũ của từng phần (ghi cạnh từng dòng).
  const apManChinh = (m: ManChinhHS) => {
    if (m.chuoi) setChuoi(m.chuoi); else setChuoi((c) => c ?? null)             // lỗi: giữ số cũ
    if (m.tinhNang) setTn(m.tinhNang); else setTn((c) => c ?? 'tat_ca')         // lỗi: mở hết (công tắc hỏng không được làm mất app)
    if (m.tutorial) setTutXong(m.tutorial)                                      // lỗi: im, không tự mở
    if (m.home912) setDuLieu912(m.home912)
  }
  const daGoiKhoiDong = useRef(false)
  const daKhoiDong = useRef(false)   // phần khởi động đã về ⇒ từ đây mỗi lần về màn chính mới hỏi riêng
  const directTruoc = useRef(direct)
  useEffect(() => {
    if (daGoiKhoiDong.current) return
    daGoiKhoiDong.current = true
    khoiDongHS(HOC_TAP).then((k) => {
      setCap1(k.cap1 ?? false); setCap2(k.cap2 ?? false)
      if (k.hoSo !== undefined) { setGioiTinh(k.hoSo?.gioi_tinh ?? null); setAnhUrl(k.hoSo?.anh_url ?? null) } else setGioiTinh(null)
      if (k.lopMons) { setLopMons(k.lopMons); setMonChon(monDangChon(k.lopMons)) }   // lỗi ⇒ rỗng ⇒ không vẽ thanh chọn môn
      if (k.monRieng) setMonRieng(k.monRieng)
      if (HOC_TAP) setNhanVat(k.nhanVat && laNvChon(k.nhanVat) ? k.nhanVat : null)
      if (k.gopYChuaDoc !== undefined) setGopYMoi(k.gopYChuaDoc)
      const kh = k.khoi ?? null
      const la912 = !!kh && KHOI_CHON_SKIN.has(kh)
      setKhoiHS(kh); setNhom912(la912)
      // Lỗi tải giao diện ⇒ coi như đã có lựa chọn mặc định (không bật hướng dẫn chỉ vì 1 lần gọi hỏng).
      if (la912) setGiaoDien(k.giaoDien !== undefined ? k.giaoDien : { ...GD_MAC_DINH, skin: skinMacDinhTheoKhoi(kh) })
      apManChinh(la912 ? k.manChinh : { ...k.manChinh, home912: undefined })
      if (la912 && !k.manChinh.home912) home912().then(setDuLieu912).catch(() => {})   // nhánh gọi lẻ chưa lấy Elo/kỳ thi
      daKhoiDong.current = true
    }).catch(() => { setCap1(false); setCap2(false); setGioiTinh(null); setNhom912(false); if (HOC_TAP) setNhanVat(null); setChuoi((c) => c ?? null); setTn((c) => c ?? 'tat_ca'); daKhoiDong.current = true })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const doiDirect = directTruoc.current !== direct
    directTruoc.current = direct
    if (!daKhoiDong.current) return   // lượt đầu đã nằm trong khoiDongHS
    if (direct === null && doiDirect) manChinhHS(!!nhom912 && !khu).then(apManChinh).catch(() => {})
    else if (nhom912 && !direct && !khu) home912().then(setDuLieu912).catch(() => {})   // chỉ ra khỏi một khu: như trước, chỉ làm mới Elo/kỳ thi
  }, [direct, khu]) // eslint-disable-line react-hooks/exhaustive-deps
  // Thẻ Thế giới BK ở màn chính — tải lại mỗi lần về Home (quay từ Thế giới về là thấy số mới); lỗi thì thẻ vẫn hiện, không số.
  const [tgHome, setTgHome] = useState<TheGioiHome | null>(null)
  // [14/11] tính năng Thế giới BK đang ĐÓNG với em ⇒ không gọi (thẻ không hiện); số giữ 2 phút trong lib/thegioi.
  const tgMo = moTN('the_gioi')
  useEffect(() => { if (nhom912 && tgMo && !direct && !khu) theGioiHome().then(setTgHome).catch(() => {}) }, [nhom912, tgMo, direct, khu])
  // Log mở app (TT04 "Vào app liên tiếp"): ghi khi mở app và mỗi lần quay lại tab (server idempotent: 1 dòng/ngày)
  useEffect(() => {
    const ghi = () => { if (document.visibilityState === 'visible') ghiMoApp().catch(() => undefined) }
    ghi()
    document.addEventListener('visibilitychange', ghi)
    return () => document.removeEventListener('visibilitychange', ghi)
  }, [])
  // Thành tựu (Thùy 07/10): mỗi lần về màn chính đếm số thẻ đang chờ "Nhận quà" để ô Thành tựu hiện chỉ số (lỗi mạng giữ số cũ)
  useEffect(() => {
    if (direct || khu) return
    let bo = false
    thanhTuuChoNhan().then((n) => { if (!bo) setTtCho(n) }).catch(() => undefined)
    return () => { bo = true }
  }, [direct, khu])
  // RANK + NHIỆM VỤ của MÔN đang chọn trên màn chính (Thùy 01/10: ô Nhiệm vụ · ô Rank · huy hiệu bậc cạnh tên).
  // undefined = đang tải (ô hiện "…") · null = môn chưa mở rank/nhiệm vụ ⇒ ẩn ô + huy hiệu (dữ liệu quyết định, không if theo môn).
  // Tải lại mỗi lần về màn chính (vừa làm Thử thách/nhiệm vụ về là thấy số mới); lỗi mạng giữ số cũ, không xoá ô.
  const [rankHome, setRankHome] = useState<RankCuaToi | null | undefined>(undefined)
  const [nvHome, setNvHome] = useState<NhiemVuCuaToi | null | undefined>(undefined)
  useEffect(() => {
    if (!nhom912 || direct || khu || !monChon) return
    let bo = false
    if (rankBat()) rankCuaToi(monChon).then((r) => { if (!bo) setRankHome(r) }).catch(() => {})
    else setRankHome(null) // Rank tạm khoá (06/10): null ⇒ ẩn ô + huy hiệu bậc cạnh tên
    nhiemVuCuaToi(monChon).then((r) => { if (!bo) setNvHome(r) }).catch(() => {})
    return () => { bo = true }
  }, [nhom912, direct, khu, monChon])
  // Style (skin) của em áp cho TOÀN app, không chỉ Home (Thùy 29/09): biến --sk-* gắn lên <html>, mọi màn đọc qua skin/KhungHS.
  // Cấp 1 chưa có skin riêng ⇒ tạm Soft Hàn sáng.
  useApSkinGoc(nhom912 ? (giaoDien ?? gdMacDinh) : { ...GD_CAP1, skin: skinMacDinhTheoKhoi(khoiHS) })
  // Tự luyện mở BẢN ĐỒ PHIÊU LƯU chỉ khi: cờ bật · em BẬT hiệu ứng game (hs_giao_dien.hieu_ung_game, Thùy 02/10) · style có bản đồ (Tối giản không có).
  // Còn lại ⇒ bài dạng thường. Hàm (không phải hằng) vì monChon khai sau; chỉ gọi trong xử lý bấm.
  const banDoBat = () => { const g = giaoDien ?? gdMacDinh; return phieuLuuBat() && g.hieu_ung_game !== false && !!laySkin(g.skin).the3d }
  // Thùy 24/09: TRƯỚC chỉ kiểm 1 lần lúc mở app ⇒ học thuật chốt dạng đuổi SAU lúc em mở app (vụ Mạnh Duy 24/09 18:17) thì card
  // 'Học từ đầu' không hiện tới khi mở lại app. Giờ kiểm lại MỖI LẦN về màn chính (direct/khu = null) + khi app quay lại từ nền.
  // Lỗi mạng giữ nguyên trạng thái cũ (không tắt card đang hiện vì 1 lần gọi hỏng).
  const kiemHTD = () => monCuaHS().then((m) => { if (!m) return; setHtdMon(m); return htdCoMo(m).then((mo) => ({ m, mo })) }).then((r) => {
    if (!r) return
    setHtdMo(!!r.mo)
    if (r.mo) duoiTienTrinh().then((ds) => { const d = ds.filter((x) => x.mon === r.m); setDuoiTT(d.length ? { xong: d.reduce((a, x) => a + x.xong, 0), tong: d.reduce((a, x) => a + x.tong, 0) } : null) }).catch(() => {})
  }).catch(() => {})
  useEffect(() => { if (!direct && !khu) datMonTam(null) }, [direct, khu]) // TRƯỚC kiemHTD: về màn chính là về môn đã chọn
  useEffect(() => { if (!direct && !khu) kiemHTD() }, [direct, khu])
  // Bài tập bổ trợ: hỏi lại mỗi lần về màn chính (nộp test xong quay ra là số giảm); lỗi mạng giữ số cũ.
  useEffect(() => { if (!direct && !khu) demBaiTapCuaToi().then(setBtTreo).catch(() => {}) }, [direct, khu])
  function doiMon(m: string) {
    if (m === monChon) return
    chonMonHS(m); setMonChon(m)
    setRankHome(undefined); setNvHome(undefined) // rank/nhiệm vụ là của TỪNG môn — đổi môn thì xoá số môn cũ trước khi tải
    setHtdMo(false); kiemHTD() // card "Học từ đầu" là của TỪNG môn — tắt cái của môn cũ, hỏi lại cho môn mới
  }
  useEffect(() => {
    const f = () => { if (document.visibilityState === 'visible') kiemHTD() }
    document.addEventListener('visibilitychange', f)
    return () => document.removeEventListener('visibilitychange', f)
  }, [])
  // Badge ô "May mắn" — có 1 lượt để quay khi (đủ điều kiện + chưa quay hôm nay + active).
  // Cả cấp 1 (HomeCap1 → BOX_CAP1 có ô 'may_man') LẪN cấp 2 (KHU_CAP2) đều có ô này → cả 2 phải
  // refetch badge (bug 17/09: guard `!cap2` cắt cấp 1, 14 HS cấp 1 đủ ĐK nhưng badge tắt câm, không
  // ai vào bấm quay → qua đêm mất lượt vì `bt.ngay=v_today` intent CEO). Cấp 3 (10-12) không có ô.
  // Refetch khi rời màn quay (direct đổi) để badge cập nhật ngay sau khi HS quay xong.
  useEffect(() => {
    if (cap1 === null || cap2 === null || direct || khu) return
    if (!cap1 && !cap2) return
    mayManHSCuaToi().then((d) => setMaymanCoLuot(!!d.active && !d.hom_nay && !!d.du_dieu_kien.du)).catch(() => setMaymanCoLuot(false))
  }, [cap1, cap2, direct, khu])
  useEffect(() => {
    // CHỈ Ở MÀN CHÍNH (audit timeout 11/11, CLAUDE §2.0 "gọi đúng cái đang hiện"): box Bổ trợ chỉ nằm ở màn chính ⇒ vào màn con thì
    // không gọi (trước: mỗi lần đổi màn đều gọi ngay 2 RPC, rồi hỏi lại 15 s/lần dù em không có buổi nào hôm nay).
    if ((direct && direct !== 'lich_bo_tro') || khu) return // màn Lịch bổ trợ cũng vẽ từ số này
    let bo = false
    let homNay = true // chưa biết lịch ⇒ coi như có buổi hôm nay (hỏi nhanh)
    // Hold retest (Thùy 29/09): không gọi — ô "Bài kiểm tra lại" không hiện (DB cũng trả rỗng).
    const tai = () => Promise.all([caCuaToi().catch(() => 'loi' as const), RETEST_BAT ? retestCuaToi().catch(() => []) : Promise.resolve([] as RetestCuaToi[]), lichBoTroCuaToi().catch(() => [] as LichBoTro[])])
      // 29/10: caCuaToi LỖI (DB dựng ca nổ) KHÔNG còn nuốt thành "không có ca" — lịch đã nói em vào ca được thì vẫn hiện nút, CaBoTroHS hiện lỗi thật (trước đây nút biến mất im lặng, em/TA không biết vì sao).
      .then(([ca, rt, lich]) => {
        if (bo) return
        homNay = (!!ca && ca !== 'loi') || lich.some((l) => l.hom_nay)
        setBoTro({ coCa: (!!ca && ca !== 'loi') || lich.some((l) => l.vao_ca && (l.loai === 'bo_tro_duoi' || l.loai === 'bu' || (ca === 'loi' && l.loai === 'bo_tro_yeu'))), soRetest: rt.filter((r) => !r.da_nop).length, lich })
      })
    tai()
    // Có buổi bổ trợ HÔM NAY ⇒ hỏi 15 s/lần (TA vừa điểm danh là nút "Vào ca" hiện ngay). Quay lại tab / về màn chính ⇒ hỏi ngay. Tab ẩn ⇒ không hỏi.
    // [14/11 · spec-kien-truc §6] KHÔNG có buổi hôm nay ⇒ 5 PHÚT/lần (trước 60 s: 10.000 em × 2 lượt gọi/phút vô ích); có buổi hôm nay vẫn 15 s.
    const dungPoll = batPoll(tai, () => (homNay ? 15000 : 5 * 60000), { khiHien: 'luon' })
    return () => { bo = true; dungPoll() }
  }, [direct, khu])

  // Bổ trợ của MÔN đang chọn. Ca ĐANG TỚI GIỜ (vao_ca) của môn khác vẫn giữ — không để em lỡ ca chỉ vì đang đứng ở môn
  // khác; buổi không gắn môn (mon null) hiện ở mọi môn.
  const lichMon = boTro.lich.filter((l) => !monChon || !l.mon || l.mon === monChon || l.vao_ca)
  const monCoKho = lopMons.find((l) => l.mon === monChon)?.co_kho ?? true

  // Lớp 9–12 bỏ màu gán theo giới tính ở các màn con (HS chê — spec-giao-dien-hs.md §3): null = bản trung tính.
  const gt = nhom912 ? null : gioiTinh

  if (doiMK) return <DoiMatKhau maHS={maHS} batBuoc={false} onXong={() => setDoiMK(false)} />

  // KHU HỌC TẬP (Thùy 03/10, spec-che-do-game §7): 5 ô — giữ tên trạng thái 'tu_luyen_chon' để mọi nút "lùi" cũ về đúng khu này.
  if (direct === 'tu_luyen_chon' && !HOC_TAP) return <ChonLoaiTuLuyen gioiTinh={gt}
    onTongHop={() => { setChuDeDang(null); setDirect('tu_luyen') }}
    onChuDe={() => setDirect(giaoDien?.skin && monChon && banDoBat() ? 'phieu_luu' : 'tu_luyen_chu_de_ds')}
    onThuThach={() => setDirect('thu_thach')}
    onRank={rankMo() ? () => { setTuHoSo(false); setTuHome(false); setDirect('rank') } : undefined}
    onNhiemVu={() => { setTuHome(false); setDirect('nhiem_vu') }}
    onBack={() => setDirect(null)} />
  // lần đầu vào khu Học tập (chưa có nhân vật) ⇒ chọn nhân vật trước · 'doi_nhan_vat' = đổi từ nút ở đầu khu Học tập
  if ((direct === 'tu_luyen_chon' && nhanVat === null) || direct === 'doi_nhan_vat') return <ChonNhanVatHS dangCo={nhanVat ?? null} luu={chonNhanVat}
    onXong={(id) => { setNhanVat(id); setDirect('tu_luyen_chon') }} onBack={() => setDirect(direct === 'doi_nhan_vat' ? 'tu_luyen_chon' : null)} />
  if (direct === 'tu_luyen_chon') return <HocTapHS nhanVat={nhanVat ?? null} onDoiNhanVat={() => setDirect('doi_nhan_vat')}
    onNap={monChon && laySkin((giaoDien ?? gdMacDinh).skin).the3d ? () => napPhieuLuu(monChon) : undefined}
    // trong khu Học tập, đảo 'Học theo chủ đề' LUÔN là bản đồ (không cần cờ phieuluu riêng); chỉ lùi về danh sách dạng khi chưa có môn / style không có bản đồ
    onChuDe={() => { const g = giaoDien ?? gdMacDinh; setDirect(monChon && laySkin(g.skin).the3d ? 'phieu_luu' : 'tu_luyen_chu_de_ds') }}
    onYeu={() => { setChuDeDang(null); setDirect('tu_luyen') }}
    onDauTruong={() => setDirect('dau_truong_bk')}
    onChinhPhuc={() => setDirect('chinh_phuc_bk')}
    onGiai={() => setDirect('giai_vo_dich')}
    sapRa={{ chinh_phuc: !moTN('chinh_phuc'), giai_vo_dich: !moTN('giai_vo_dich') }}
    onRank={rankMo() ? () => { setTuHoSo(false); setTuHome(false); setDirect('rank') } : undefined}
    onNhiemVu={() => { setTuHome(false); setDirect('nhiem_vu') }}
    onBack={() => setDirect(null)} />
  if (direct === 'dau_truong_bk') return <GameNhungHS vao="chu_de" tieuDe="Đấu trường BK" onBack={() => setDirect('tu_luyen_chon')} />
  if (direct === 'chinh_phuc_bk') return <ChinhPhucHS onBack={() => setDirect('tu_luyen_chon')} />
  if (direct === 'giai_vo_dich') return <GiaiVoDichHS onBack={() => setDirect('tu_luyen_chon')} onDauMay={() => setDirect('thu_thach')} />
  if (direct === 'phieu_luu' && monChon) return <Suspense fallback={<ManChoChuyen />}><PhieuLuuHS hocSinhId={hocSinhId} mon={monChon} gioiTinh={gioiTinh} nhanVat={nhanVat} skin={(giaoDien ?? gdMacDinh).skin} LamBai={LamBai} onVe={() => setDirect(HOC_TAP ? 'tu_luyen_chon' : null)}
    onTongHop={() => { setChuDeDang(null); setDirect('tu_luyen') }} onThuThach={() => setDirect('thu_thach')} /></Suspense>
  if (direct === 'nhiem_vu') return <NhiemVuHS gioiTinh={gt} onBack={() => setDirect(tuHome ? null : 'tu_luyen_chon')}
    onLuyenYeu={() => { setChuDeDang(null); setDirect('tu_luyen') }} onVongQuay={() => setDirect('may_man')} />
  if (direct === 'thu_thach') return <LamThuThach hocSinhId={hocSinhId} desktop={manRong}
    onXong={() => setDirect('tu_luyen_chon')} onRank={rankMo() ? () => { setTuHoSo(false); setDirect('rank') } : undefined} />
  if (direct === 'rank') return <RankHS gioiTinh={gt} onBack={() => setDirect(tuHoSo ? 'ho_so' : tuThuVien ? 'thu_vien' : tuHome ? null : 'tu_luyen_chon')} onThuThach={() => setDirect('thu_thach')} />
  // THƯ VIỆN BK (Thùy 03/10): "nơi tìm hiểu mọi thông tin trên app" — thẻ con: Rank (của môn đang chọn).
  // ÔN THI GIỮA KÌ I (Thùy 16/10): 2 tab Đề cương · Đề thi các trường — chỉ xem, đề đã duyệt đúng khối.
  if (direct === 'on_thi_luyen' && onThiBt) return <LamBai key={onThiBt} baiTestId={onThiBt} hocSinhId={hocSinhId} desktop={manRong} choBoQua tuLuanChiXem
    doneCaption="Luyện tập đề cương — không tính vào mastery." onXong={() => { setOnThiBt(null); setDirect('on_thi') }} />
  if (direct === 'on_thi_thi' && onThiBt) return <LamThiThu key={onThiBt} baiTestId={onThiBt} hocSinhId={hocSinhId} onXong={() => { setOnThiBt(null); setDirect('on_thi') }} />
  if (direct === 'on_thi' && monChon) return <OnThiHS mon={monChon} onBack={() => setDirect(null)} onLuyen={(id) => { setOnThiBt(id); setDirect('on_thi_luyen') }} onThi={(id) => { setOnThiBt(id); setDirect('on_thi_thi') }} />
  if (direct === 'thu_vien') {
    const r = rankHome?.toi
    return <ThuVienHS onBack={() => { setTuThuVien(false); setDirect(null) }} the={[{
      id: 'huong_dan', ten: 'Hướng dẫn chơi', icon: '📖', moTa: 'Mọi chức năng của app và cách vận hành: nhiệm vụ, chuỗi, huy hiệu, xu…', trangThai: null,
      onClick: () => setDirect('huong_dan'),
    }, {
      id: 'cap_nhat', ten: 'Có gì mới', icon: '✨', moTa: 'Những thay đổi sắp có trong app, kèm hình xem trước.', trangThai: BAI_GAME_THU.tieuDe,
      onClick: () => { setCapNhatTu('thu_vien'); setDirect('cap_nhat') },
    }, {
      id: 'rank', ten: 'Rank', icon: '🛡️', moTa: 'Cấp bậc chiến binh của em theo từng môn — làm Thử thách để leo bậc.',
      anh: (r ? anhBac(r.bac, 'bieu_tuong') : null) ?? laySkin((giaoDien ?? gdMacDinh).skin).anhO?.rank ?? null,
      trangThai: rankHome === undefined ? undefined : r ? `${monChon ?? ''} · ${r.ten_bac}${r.sao ? ` ${'★'.repeat(r.sao)}` : ''} · hạng ${r.hang_khoi}/${r.so_em_khoi}` : 'Chưa có điểm mùa này',
      onClick: () => { setTuThuVien(true); setTuHoSo(false); setTuHome(false); setDirect('rank') },
    }].filter((t) => t.id !== 'rank' || rankMo())} />
  }
  // TRÒ CHƠI (06/10): danh sách game; Nông trại BK nhúng iframe (public/games/nong-trai — scripts/dong-bo-nong-trai.mjs)
  // Nông trại BK: công tắc riêng `nong_trai` (khoá tạm 12/10 — bản thử chưa lưu theo tài khoản). Đóng ⇒ trong ô Trò chơi hiện "Sắp ra mắt", không vào được.
  if (direct === 'nong_trai' && moTN('nong_trai') && !ntBaoTri) return <GameNongTraiHS hoTen={hoTen} onBack={() => setDirect('tro_choi')} />
  if (direct === 'tro_choi' || direct === 'nong_trai') return <>
    <TroChoiHS onBack={() => setDirect(null)} onGioiThieu={() => { setCapNhatTu('tro_choi'); setDirect('cap_nhat') }} sapRa={{ nong_trai: !moTN('nong_trai') }}
      onChoi={(id) => { if (id === 'nong_trai' && moTN('nong_trai')) { if (ntBaoTri) setBaoTriNT(true); else setDirect('nong_trai') } }} />
    {(baoTriNT || (direct === 'nong_trai' && ntBaoTri)) && <BaoTriNongTraiHS onDong={() => { setBaoTriNT(false); setDirect('tro_choi') }} />}
  </>
  // BÀI GIỚI THIỆU CẬP NHẬT (Thùy 19/12): tự mở một lần khi vào app, xem lại ở Trò chơi + Thư viện. Đóng ⇒ ghi hs_tutorial theo tài khoản, không tự mở lại.
  if (direct === 'cap_nhat') return <BaiCapNhatHS bai={BAI_GAME_THU} onDong={(daHet) => {
    void tutorialGhi([BAI_GAME_THU.id], daHet ? 'xem' : 'bo_qua').catch(() => {})
    setTutXong((s) => new Set([...(s ?? []), BAI_GAME_THU.id])); setDirect(capNhatTu)
  }} />
  // HƯỚNG DẪN CHƠI (Thùy 03/10): gallery giải thích mọi chức năng — vào từ Thư viện BK.
  if (direct === 'tutorial') {
    const dsT = tutDs ? chuongMo(moTN, tutDs) : undefined
    return <TutorialHS mo={moTN} danhSach={dsT && dsT.length ? dsT : undefined}
      onXongChuong={(id) => { void tutorialGhi([id], 'xem').catch(() => {}); setTutXong((s) => new Set([...(s ?? []), id])) }}
      onBoQua={(ids0) => { const ids = tutLanDau.current ? chuongMo(moTN).map((c) => c.id) : ids0; void tutorialGhi(ids, 'bo_qua').catch(() => {}); setTutXong((s) => new Set([...(s ?? []), ...ids])) }}
      onThu={thuNgay} onXong={() => { tutLanDau.current = false; setDirect(null) }} />
  }
  if (direct === 'huong_dan') return tutChuong !== undefined
    ? <TutorialHS chuong={tutChuong} onXong={() => setTutChuong(undefined)} />
    : <HuongDanHS onBack={() => setDirect('thu_vien')} onTutorial={setTutChuong} />
  // HỒ SƠ (DON-HANG-GAMI-HS Đơn 4): bấm avatar ở màn chính. Đổi ảnh đại diện nằm trong Hồ sơ (bấm avatar trong khung).
  if (direct === 'ho_so') return <HoSoHS hoTen={hoTen} anhUrl={anhUrl} mons={lopMons} mon={monChon} onChonMon={doiMon}
    avatar={<AvatarHS anhUrl={anhUrl} initials={hoTen.trim().split(/\s+/).slice(-2).map((w) => w[0]).join('').toUpperCase()} size={82} fill="var(--sk-surface2)" badge="var(--sk-acc)" onChanged={setAnhUrl} />}
    onBack={() => { setTuHoSo(false); setDirect(null) }}
    onRank={rankMo() ? () => { setTuHoSo(true); setTuHome(false); setDirect('rank') } : undefined} onAlbum={() => { setTuHoSo(true); setDirect('album') }}
    onGopY={() => { setTuHoSo(true); setDirect('gop_y') }} />
  if (direct === 'gop_y') return <GopYHS tu={tuHoSo ? 'ho_so' : 'home'} onBack={() => { setGopYMoi(0); setDirect(tuHoSo ? 'ho_so' : null) }} />
  if (direct === 'tu_luyen_chu_de_ds') return <ChonDangChuDe gioiTinh={gt}
    onPick={(d) => { setChuDeDang(d); setDirect('tu_luyen') }}
    onBack={() => setDirect(layMonTam() ? null : 'tu_luyen_chon')} />
  if (direct === 'tu_luyen') {
    const g = giaoDien ?? gdMacDinh, b3d = laySkin(g.skin).the3d
    // Luyện dạng yếu (tổng hợp, không chọn dạng): MÀN GIỚI THIỆU trước → rồi vào khung đấu chung nếu "Hiệu ứng game" BẬT và style có hỗ trợ; tắt ⇒ làm bài dạng thường.
    if (!chuDeDang && !yeuVao) return <GioiThieuYeu mon={monChon} nv={nhanVat ?? gioiTinh ?? 'nam'} khungGame={g.hieu_ung_game !== false && !!b3d}
      onBatDau={() => setYeuVao(true)} onBack={() => setDirect('tu_luyen_chon')} />
    if (!chuDeDang && yeuVao && monChon && b3d && g.hieu_ung_game !== false) return (
      <Suspense fallback={<ManChoChuyen chu="Đang gọi quái ra…" />}>
        <LuyenYeuDau mon={monChon} hocSinhId={hocSinhId} nv={nhanVat ?? gioiTinh ?? 'nam'} b={b3d} LamBai={LamBai} onVe={() => { setYeuVao(false); setDirect('tu_luyen_chon') }} />
      </Suspense>
    )
    return <LamTuLuyen hocSinhId={hocSinhId} chuDe={chuDeDang}
      onXong={() => { setYeuVao(false); setDirect(null); setChuDeDang(null) }}
      onDoiDang={() => setDirect('tu_luyen_chu_de_ds')}
      desktop={manRong} />
  }
  if (direct === 'htd_chu_de' && htdMon) return <ChonChuDeHTD mon={htdMon} gioiTinh={gt}
    onPick={(cd) => { setDuoiLoTrinhMon(null); setBuCa(null); setHtdTuMtt(false); setHtdChuDe(cd); setDirect('htd_chuyen_de') }}
    onBack={() => setDirect(null)} />
  if (direct === 'htd_chuyen_de' && htdChuDe) return <ChonChuyenDeHTD chuDe={htdChuDe} gioiTinh={gt}
    onPick={(cde) => {
      setHtdChuyenDe(cde)
      const d = dangDangHoc(cde)
      setHtdDang({ ma_dang: d.ma_dang, ten_dang: d.ten_dang, xong: d.xong })
      setDirect('htd_dang')
    }}
    onBack={() => setDirect('htd_chu_de')} />
  if (direct === 'htd_dang' && htdDang) return <ChiTietDangHTD dang={htdDang} dangCungChuyenDe={htdChuyenDe?.dangs ?? []} gioiTinh={gt}
    onLyThuyet={() => setDirect('htd_ly_thuyet')}
    onLuyenTap={() => setDirect('htd_luyen')}
    onTest={() => setDirect('htd_test')}
    onBack={() => setDirect(htdTuMtt ? 'muc_tieu' : buCa ? 'bu_ca' : duoiLoTrinhMon ? 'duoi_lo_trinh' : 'htd_chuyen_de')} />
  if (direct === 'htd_ly_thuyet' && htdMon && htdDang) return <LyThuyetHTD mon={htdMon} dang={htdDang} gioiTinh={gt}
    onBack={() => setDirect('htd_dang')} />
  if ((direct === 'htd_luyen' || direct === 'htd_test') && htdMon && htdDang) return <LamHTD
    key={direct} hocSinhId={hocSinhId} mon={htdMon} dang={htdDang} loai={buCa ? (direct === 'htd_luyen' ? 'bu_luyen' : 'bu_test') : direct === 'htd_luyen' ? 'htd_luyen' : 'htd_test'} /* bù = 100% MCQ (Thùy 03/10) */
    desktop={manRong}
    onVeChiTiet={() => setDirect('htd_dang')}
    onSangTest={() => setDirect('htd_test')}
    onXongDang={() => setDirect(htdTuMtt ? 'muc_tieu' : buCa ? 'bu_ca' : duoiLoTrinhMon ? 'duoi_lo_trinh' : 'htd_chu_de')} />
  if (direct === 'thong_tin') return <ThongTinHocTap hocSinhId={hocSinhId} gioiTinh={gt} onXong={() => setDirect(null)} />
  // Mục tiêu tuần: bấm DẠNG (16/11) ⇒ màn dạng của Học từ đầu (Đọc lý thuyết · Luyện tập · Test), quay lại về tờ mục tiêu.
  //   Nhóm chưa có dạng (13/11): "Xem lại bài trên lớp" mở khu giáo trình, "Luyện tập" mở Tự luyện.
  if (direct === 'muc_tieu') return <MucTieuTuanTheoMon mon={monChon} onBack={() => setDirect(null)}
    onMo={(d) => {
      if (typeof d === 'object') {
        setBuCa(null); setDuoiLoTrinhMon(null); setHtdChuyenDe(null); setHtdTuMtt(true)
        setHtdMon(d.mon); setHtdDang({ ma_dang: d.ma_dang, ten_dang: d.ten_dang, xong: false }); setDirect('htd_dang')
      } else if (d === 'luyen_tap') setDirect('tu_luyen_chon')
      else { setDirect(null); setKhu('giao_trinh'); setTab('chua') }
    }} />
  if (direct === 'xep_hang') return <BangXepHangHS onBack={() => setDirect(null)} />   // MỌI cấp cùng 1 màn BXH (Thùy 11/10 "tất cả các cấp UI giống nhau")
  if (direct === 'bo_tro') return <CaBoTroHS hocSinhId={hocSinhId} desktop={manRong} gioiTinh={gt} onXong={() => setDirect(null)} LamBai={LamBai} LamET={LamET} />
  if (direct === 'bu_ca' && buCa) return <CaBuHS buoiId={buCa} onBack={() => { setBuCa(null); setDirect('lich_bo_tro') }}
    onPickDang={(d, mon) => { setHtdTuMtt(false); setHtdMon(mon); setHtdChuyenDe(null); setHtdDang({ ma_dang: d.ma_dang, ten_dang: d.ten_dang, xong: false }); setDirect('htd_dang') }} />
  if (direct === 'duoi_lo_trinh' && duoiLoTrinhMon) return <BoTroDuoiHS
    onPickDang={(d, mon, cung) => { setHtdTuMtt(false); setHtdMon(mon); setHtdChuyenDe({ ma_chuyen_de: d.ma_chuyen_de, ten_chuyen_de: d.ten_chuyen_de, dangs: cung } as any); setHtdDang({ ma_dang: d.ma_dang, ten_dang: d.ten_dang, xong: d.xong }); setDirect('htd_dang') }}
    onBack={() => setDirect(null)} />
  if (direct === 'retest') return <RetestHS hocSinhId={hocSinhId} gioiTinh={gt} onXong={() => setDirect(null)} LamET={LamET} />
  if (direct === 'lich_bo_tro') return <LichBoTroHS lich={lichMon} coCa={boTro.coCa} gioiTinh={gt} onXong={() => setDirect(null)} onVaoCa={onVaoCaBoTro} />
  if (direct === 'hop_thu') return <HopThuHS onXong={() => { setDirect(null); taiChuaDoc() }} />
  if (direct === 'may_man') return <MayManHS gioiTinh={gt} onXong={() => setDirect(null)} onNhiemVu={() => { setTuHome(true); setDirect('nhiem_vu') }} />
  if (direct === 'thanh_tuu') return <ThanhTuuHS gioiTinh={gt} onXong={() => setDirect(null)} onAlbum={() => { setTuHoSo(false); setDirect('album') }} />
  if (direct === 'album') return <AlbumHS gioiTinh={gt} onBack={() => setDirect(tuHoSo ? 'ho_so' : 'thanh_tuu')} />
  if (direct === 'bai_tap_giao') return <BaiTapGiaoHS hocSinhId={hocSinhId} desktop={manRong} gioiTinh={gt} onXong={() => setDirect(null)} LamBai={LamBai} LamET={LamET} />
  if (direct === 'so_tay') return <SoTayHS gioiTinh={gt} onXong={() => setDirect(null)} />
  if (direct === 'vi_xu') return <ViXuHS gioiTinh={gt} onXong={() => setDirect(null)} />
  if (direct === 'the_gioi') return <TheGioiHS onBack={() => setDirect(null)} />

  if (active) {
    const back = () => { setActive(null); void taiBai() }
    return laBaiThi(active)
      ? <LamET test={active} hocSinhId={hocSinhId} onXong={back} />
      : <LamBai baiTestId={active.id} hocSinhId={hocSinhId} onXong={back} choLamLaiSai={active.loai === 'giao_trinh' && !cap1 && !cap2} />
  }

  const xongCua = (t: BaiTestCuaHS) => t.bai_lam?.trang_thai === 'da_nop'
  // Bài nằm ở Ô nào: theo loại bài; riêng ĐỀ LÀM TRÊN LỚP của lớp luyện đề (bai_test.luyen_de = 'tren_lop', spec-luyen-de §2) là bài
  // trên lớp của buổi ⇒ ô "Bài tập trên lớp", không phải ô "Làm đề thi thử". Nhãn do DB gắn lúc giao — app không tự suy.
  const loaiO = (t: BaiTestCuaHS) => (t.luyen_de === 'tren_lop' ? 'giao_trinh' : t.loai)
  // Bài trên lớp/ET/BTVN/đề thi của MÔN đang chọn (bai_test.mon) — trước 01/10 hiện lẫn mọi môn.
  const cuaKhu = (id: KhuId) => {
    const loai = KHU.find((k) => k.id === id)?.loai
    return loai ? (tests ?? []).filter((t) => loaiO(t) === loai && (!monChon || t.mon === monChon)) : []
  }
  // Số việc đang chờ của TỪNG môn (chấm số trên nút môn ở thanh chọn môn) = bài còn làm được ở các ô danh sách ĐANG HIỆN
  // (cấp 3; cấp 1–2 không có ô ET/BTVN) + buổi bổ trợ hôm nay. Đếm item hiển thị cho badge, không phải chỉ số nghiệp vụ.
  const loaiHien = new Set(cap1 || cap2 ? [] : KHU.filter((k) => !KHU_CHI_CAP1.has(k.id) && k.loai).map((k) => k.loai!))
  const demMon: Record<string, number> = Object.fromEntries(lopMons.map((m) => [m.mon,
    (tests ?? []).filter((t) => t.mon === m.mon && loaiHien.has(loaiO(t)) && !xongCua(t) && !daHetHan(t)).length
    + boTro.lich.filter((l) => l.mon === m.mon && l.hom_nay).length]))
  // Ô cần kho mà môn đang chọn chưa có kho ⇒ khoá + báo (đè sub/onClick của ô).
  const khoaThieuKho = (id: KhuId): Partial<HomeCard> => KHU_CAN_KHO.has(id) && !monCoKho
    ? { sub: `${monChon} chưa mở`, subMau: 'xam', disabled: true, onClick: undefined, badge: 0 } : {}
  // Danh tính hiển thị = lớp của MÔN ĐANG CHỌN (hs_lop_mon_cua_toi). Bản cũ lấy tests[0] — em nhiều môn thì
  // hiện lớp của bài test nào tình cờ đứng đầu; giữ làm đường lùi khi danh sách môn chưa tải được.
  const lopCuaMon = lopMons.find((l) => l.mon === monChon)
  const lopMon = lopCuaMon ? `${lopCuaMon.ten_lop} · ${lopCuaMon.mon}` : tests?.[0] ? `${tests[0].lop_ten} · ${tests[0].mon}` : null

  // Ô NHIỆM VỤ / RANK trên màn chính (Thùy 01/10) — số lấy nguyên từ RPC của MÔN đang chọn. null ⇒ ẩn ô (môn chưa mở / không phải
  // màn chính 6–12). Badge = số nhiệm vụ ngày CHƯA xong (đếm dòng đang hiện ở màn Nhiệm vụ, không phải chỉ số nghiệp vụ).
  // Ô Rank hiện BIỂU TƯỢNG BẬC của chính em thay icon chung của style.
  const moTuHome = (d: 'nhiem_vu' | 'rank') => () => { setTuHome(true); setTuHoSo(false); setDirect(d) }
  const oGami = (id: KhuId): Partial<HomeCard> | null | undefined => {
    if (id === 'nhiem_vu') {
      if (!nhom912 || nvHome === null) return null
      if (nvHome === undefined) return { sub: '…', subMau: 'xam', onClick: moTuHome('nhiem_vu') }
      if (!nvHome.mo) return { sub: `Mở từ ${nvHome.bat_dau.split('-').reverse().slice(0, 2).join('/')}`, subMau: 'xam', onClick: moTuHome('nhiem_vu') }
      const conLai = nvHome.ngay.con_lai, lan = nvHome.cau_hinh.lan_ngay
      // Thùy 13/10: ô Nhiệm vụ nói thẳng việc hôm nay — "0/2 lượt · còn 20 câu" (mỗi lượt 10 câu) để em biết còn thiếu bao nhiêu
      return { sub: conLai > 0 ? `Hôm nay ${lan - conLai}/${lan} lượt · còn ${conLai * 10} câu` : `Đủ ${lan}/${lan} lượt hôm nay!`, subMau: conLai > 0 ? 'ton' : 'xanh', badge: nvHome.ngay.luot_hom_nay === 0 ? 1 : 0, onClick: moTuHome('nhiem_vu') }
    }
    if (id === 'thanh_tuu') return ttCho > 0 ? { sub: `${ttCho} quà chờ nhận!`, subMau: 'ton', badge: ttCho } : { sub: 'Xem thành tựu của em', subMau: 'xam' }
    if (id === 'rank') {
      if (!nhom912 || rankHome === null) return null
      const t = rankHome?.toi
      if (!t) return { sub: rankHome === undefined ? '…' : 'Chưa có điểm mùa này', subMau: 'xam', onClick: moTuHome('rank') }
      return { sub: `${t.ten_bac}${t.sao ? ` ${'★'.repeat(t.sao)}` : ''} · hạng ${t.hang_khoi}/${t.so_em_khoi}`, subMau: 'ton', anh: anhBac(t.bac, 'bieu_tuong') ?? undefined, onClick: moTuHome('rank') }
    }
    return undefined
  }
  const anO = new Set((['nhiem_vu', 'rank'] as KhuId[]).filter((id) => oGami(id) === null || !oMo(id)))
  for (const id of Object.keys(MA_TINH_NANG_O) as KhuId[]) if (!oMo(id)) anO.add(id)

  const CHU_DUOI: Partial<Record<KhuId, string>> = { tu_luyen: HOC_TAP ? 'Cùng BK chinh phục thế giới' : 'Luyện theo dạng yếu', thong_tin: 'Dạng đang yếu', muc_tieu: 'Tuần này em cần làm gì', tro_choi: 'Nông trại BK và các game khác', xep_hang: 'Xem em đứng hạng mấy', so_tay: 'Tra lý thuyết & bài mẫu', the_gioi: 'Xem HS BK đang khoe gì', thu_vien: 'Tìm hiểu mọi thứ trên app', thanh_tuu: 'Xem giải thưởng của em', vi_xu: 'Xem xu & lịch sử' }

  // ── MÀN CHÍNH: ô vuông (theo cấp/khối), 2 cột ─────────────────────────────
  if (!khu && (cap1 === null || cap2 === null || nhom912 === null || tn === undefined || (nhom912 && giaoDien === undefined))) return <ManCho>Đang tải…</ManCho>
  // CẤP 1 (Thùy 12/09: "cấp 1 học sinh không dùng điện thoại — chỉ iPad hoặc laptop") — HomeCap1
  // desktop/iPad-first (grid 3 cột full màn theo mockup CEO), KHÔNG dùng HomeHS mobile centered
  // (max-w 430 hoang phí 2 bên trên iPad/laptop). BOX_CAP1 đã đồng bộ nội dung KHU_CAP2: Tự luyện ·
  // Thông tin học tập · Đề thi thử (sắp có) · Bài tập được giao · Thành tựu · May mắn.
  // Lời mời quay tự hiện (06/10): có lượt (cũ: cap1/cap2 qua mayManHSCuaToi; mới: nvHome.vong_quay) và chưa quay hôm nay — ô May mắn đã ẩn khỏi màn chính
  const coQuay = moTN('nhiem_vu') && (maymanCoLuot || (!!nvHome && nvHome.mo && nvHome.vong_quay.du && !nvHome.vong_quay.da_quay))
  // Lộc báo "Nông trại BK đã mở" (Thùy 23/10): tính năng mở + em đã qua hành trình đầu (tutXong ≠ rỗng) + chưa có dòng 'nong_trai'. Ghi dòng ⇒ không hiện lại.
  const locMoGame = moTN('nong_trai') && !ntBaoTri && !!tutXong && tutXong.size > 0 && !tutXong.has('nong_trai')
  const moiQuay = <><TinMoiKhung lamMoi={direct} /><MoiQuayMayMan coLuot={coQuay} onQuay={() => setDirect('may_man')} />
    <LocMoGame hien={locMoGame} onVao={() => { void tutorialGhi(['nong_trai'], 'bo_qua').catch(() => {}); setTutXong((s) => new Set([...(s ?? []), 'nong_trai'])); setDirect('nong_trai') }}
      onNghe={() => { tutLanDau.current = false; setTutDs(['nong_trai']); setDirect('tutorial') }} />
    {tutXong && tutXong.size > 0 && <LocMoi n={chuongMoi.length} ten={NGUOI_DAN_LOC} onMo={() => { tutLanDau.current = false; setTutDs(chuongMoi.map((c) => c.id)); setDirect('tutorial') }} />}</>
  // Dải nổi bật trên màn chính dẫn vào bài giới thiệu cập nhật (Thùy 19/12). Chưa biết đã đọc chưa (tutXong chưa tải) ⇒ vẫn hiện, không gắn "Mới".
  const capNhatHome = TU_MO && moTN('tro_choi') ? <BannerCapNhat bai={TU_MO} chuaDoc={!!tutXong && !tutXong.has(TU_MO.id)} onMo={() => { setCapNhatTu(null); setDirect('cap_nhat') }} /> : undefined
  // Cấp 1 DÙNG CHUNG màn chính với cấp 2 (Thùy 11/10): HomeCap1 chỉ còn là đường lùi khi không xác định được khối để chọn style.
  if (!khu && cap1 && !nhom912) return <>{moiQuay}<HomeCap1 hoTen={hoTen} maHS={maHS} maymanCoLuot={maymanCoLuot} thanhTuuCho={ttCho} chiHien={oMo}
    onOpen={(d) => setDirect(d === 'tu_luyen' ? 'tu_luyen_chon' : d)} chuaDoc={chuaDoc} onHopThu={() => setDirect('hop_thu')}
    extra={<>
      {capNhatHome && <div className="mt-5">{capNhatHome}</div>}
      {moTN('chuoi') && chuoi && <div className="mt-5"><BannerChuoi c={chuoi} onLuyen={() => setDirect('tu_luyen_chon')} /></div>}
      <ThanhChonMon mons={lopMons} mon={monChon} onChon={doiMon} className="mt-5" dem={demMon} luonHien
        nut={(chon) => chon
          ? { background: 'linear-gradient(135deg, #6549ea, #8368f7)', color: '#fff', boxShadow: '0 6px 16px rgba(101,73,234,.28)', fontSize: 16.5, padding: '9px 20px' }
          : { background: '#fff', color: '#576073', boxShadow: '0 6px 16px rgba(31,47,79,.06)', fontSize: 16.5, padding: '9px 20px' }} />
      <BoTroBanner lich={lichMon} coCa={boTro.coCa} soRetest={boTro.soRetest} desktop onLich={() => setDirect('lich_bo_tro')} onCa={() => onVaoCaBoTro(boTro.lich.find((l) => l.vao_ca))} onRetest={() => setDirect('retest')} />
    </>} /></>
  // CẤP 2 (khối 6-9) — HomeHS mobile-first + KHU_CAP2 (đã build cho phone: em cấp 2 có thể dùng
  // điện thoại). CẤP 3 (khối 10-12): giữ KHU cũ (BTL/ET/BTVN), không đụng flow đang chạy.
  // HomeHS thuần vẽ. Badge = việc CÒN LÀM ĐƯỢC (bài quá hạn không đếm vào badge — nhiễu).
  // "Học từ đầu" (Thùy 19/09) — card RỜI, không qua KHU/KHU_CAP2/KIT_O (id không nằm trong
  // KhuId — chỉ hiện khi có case bổ trợ đuổi đang mở, không đáng thêm hẳn vào 2 danh mục
  // tĩnh kia). Cùng style HomeCard/BoxCap1 nhưng build tay 1 chỗ, dùng chung cho cả cấp 2/3.
  // Ô RIÊNG của môn mở cả khối (TSA khối 12) — đứng ngay sau ô Tự luyện, không theo thanh chọn môn.
  const theCardRieng: HomeCard[] = monRieng.map((m) => ({
    id: 'tu_luyen_rieng', ten: `Tự luyện ${m.mon}`, nhom: 'hoc' as const,
    sub: m.co_kho ? 'Luyện theo từng dạng' : `${m.mon} chưa mở`, subMau: 'xam' as const, disabled: !m.co_kho,
    ill: 'self_practice_target', emoji: '🎯', icon: '🎯', doodle: '', tone: 'green' as const,
    onClick: m.co_kho ? () => { datMonTam(m.mon); setChuDeDang(null); setDirect('tu_luyen_chu_de_ds') } : undefined,
  }))
  const chenRieng = (ds: HomeCard[]) => { const i = ds.findIndex((c) => c.id === 'tu_luyen'); return i < 0 ? [...theCardRieng, ...ds] : [...ds.slice(0, i + 1), ...theCardRieng, ...ds.slice(i + 1)] }
  const theCardHTD: HomeCard[] = htdMo
    ? [{ id: 'hoc_tu_dau', ten: 'Bổ trợ Đuổi', sub: duoiTT ? `Đã xong ${duoiTT.xong}/${duoiTT.tong} dạng — xem tiến trình` : 'Mục tiêu thầy cô đặt — em tự học ở nhà', subMau: 'ton',
        ill: 'self_practice_target', emoji: '🚀', icon: '🚀', doodle: 'Từng bước một!', tone: 'purple',
        onClick: () => { setDuoiLoTrinhMon(htdMon); setBuCa(null); setDirect('duoi_lo_trinh') } }]
    : []
  const theCardBaiTap: HomeCard[] = btTreo > 0
    ? [{ id: 'bai_tap_giao', ten: 'Bài tập bổ trợ', nhom: 'hoc' as const, sub: `${btTreo} nhóm đang chờ em`, subMau: 'ton' as const, badge: btTreo, icon: '📚',
        ...KIT_O.bai_tap_giao, onClick: () => setDirect('bai_tap_giao') }]
    : []
  const theCardOnThi: HomeCard[] = monChon
    ? [{ id: 'on_thi_gk1', ten: 'Ôn thi học kì I', nhom: 'hoc' as const, sub: 'Đề cương · Đề thi các trường', subMau: 'xam' as const,
        ill: 'orange_documents', emoji: '📝', icon: '📝', doodle: 'Ôn kĩ, thi vững!', tone: 'orange' as const,
        onClick: () => setDirect('on_thi') }]
    : []
  if (!khu) {
    const cards: HomeCard[] = chenRieng(cap2 || cap1
      ? [...KHU_CAP2.filter((k) => !anO.has(k.id)).map((k) => {
          const [sub, subMau]: [string, HomeCard['subMau']] =
            k.sapCo ? ['Sắp có', 'xam']
            : k.id === 'thanh_tuu' ? ['Xem giải thưởng của em', 'xam']
            : k.id === 'may_man' ? (maymanCoLuot ? ['Có 1 lượt quay!', 'ton'] : ['Chưa có lượt hôm nay', 'xam'])
            : k.id === 'bai_tap_giao' ? ['Nhóm bài thầy cô giao em luyện thêm', 'xam']   // 04/12 màn thật (spec-luyen-de §6.4); số nhóm treo trên ô: đợt 3 (bộ ô lớp luyện đề)
            : k.id === 'tu_luyen' ? [HOC_TAP ? 'Cùng BK chinh phục thế giới' : 'Luyện theo dạng yếu', 'xam']
            : k.id === 'thong_tin' ? ['Dạng đang yếu', 'xam']
            : k.id === 'muc_tieu' ? ['Tuần này em cần làm gì', 'xam']
            : k.id === 'so_tay' ? ['Tra lý thuyết & bài mẫu', 'xam']
            : k.id === 'vi_xu' ? ['Xem xu & lịch sử', 'xam']
            : k.id === 'the_gioi' ? ['Xem HS BK đang khoe gì', 'xam']
            : k.id === 'thu_vien' ? ['Tìm hiểu mọi thứ trên app', 'xam']
            : k.id === 'tro_choi' ? ['Nông trại BK và các game khác', 'xam']
            : k.id === 'xep_hang' ? ['Xem em đứng hạng mấy', 'xam']
            : ['', 'xam']
          const badge = k.id === 'may_man' && maymanCoLuot ? 1 : 0
          return {
            id: k.id, ten: k.ten, icon: k.icon, sub, subMau, badge, disabled: !!k.sapCo, lon: k.id === 'xep_hang', nhom: KHU_CHOI.has(k.id) ? 'choi' : 'hoc', ...KIT_O[k.id], ...(k.sapCo ? { ill: 'mock_exam_locked', emoji: undefined, doodle: 'Sắp ra mắt! Hãy chờ nhé!', tone: 'gray' as const } : {}),
            onClick: k.sapCo ? undefined : k.direct
              ? () => setDirect(k.id === 'tu_luyen' ? (HOC_TAP || !(monChon && banDoBat()) ? 'tu_luyen_chon' : 'phieu_luu') : (k.id as 'muc_tieu' | 'thong_tin' | 'xep_hang' | 'may_man' | 'thanh_tuu' | 'so_tay' | 'vi_xu' | 'the_gioi' | 'thu_vien' | 'tro_choi'))
              : () => { setKhu(k.id); setTab('chua') },
            ...khoaThieuKho(k.id),
            ...(oGami(k.id) ?? {}),
          } satisfies HomeCard
        }), ...theCardHTD, ...theCardBaiTap, ...theCardOnThi]
      : [...KHU.filter((k) => !KHU_CHI_CAP1.has(k.id) && !anO.has(k.id)).map((k) => {
          const sapCo = !k.loai && !k.direct
          const ds = k.loai ? cuaKhu(k.id) : []
          const nChuaLam = ds.filter((t) => !xongCua(t) && !daHetHan(t)).length
          const nQuaHan = ds.filter((t) => !xongCua(t) && daHetHan(t)).length
          const [sub, subMau]: [string, HomeCard['subMau']] =
            sapCo ? ['Sắp có', 'xam']
            : k.direct ? [CHU_DUOI[k.id] ?? '', 'xam']
            : tests === null ? ['…', 'xam']
            : nChuaLam > 0 ? [`${nChuaLam} bài chưa làm`, 'ton']
            : nQuaHan > 0 ? [`${nQuaHan} bài quá hạn`, 'do']
            : ds.length ? ['Xong hết rồi', 'xanh'] : ['Chưa có bài', 'xam']
          return {
            id: k.id, ten: k.ten, icon: k.icon, sub, subMau, badge: nChuaLam, disabled: sapCo, nhom: KHU_CHOI.has(k.id) ? 'choi' : 'hoc', ...KIT_O[k.id],
            onClick: sapCo ? undefined : k.direct ? () => setDirect(k.id === 'tu_luyen' ? 'tu_luyen_chon' : (k.id as 'muc_tieu' | 'thong_tin' | 'xep_hang' | 'so_tay' | 'the_gioi' | 'thu_vien' | 'tro_choi' | 'thanh_tuu' | 'vi_xu')) : () => { setKhu(k.id); setTab('chua') },
            ...khoaThieuKho(k.id),
            ...(oGami(k.id) ?? {}),
          } satisfies HomeCard
        }), ...theCardHTD, ...theCardBaiTap, ...theCardOnThi])
    // Lớp 9–12: cùng danh sách ô (giữ nguyên chức năng từng khối), khác màn vẽ — HomeHS912 + skin tự chọn.
    if (nhom912 && giaoDien !== undefined) return <>{moiQuay}<MungMocChuoi c={moTN('chuoi') ? chuoi : null} hsId={hocSinhId} /><HomeHS912 giaoDien={giaoDien} macDinh={gdMacDinh} onDaLuu={setGiaoDien} data={duLieu912}
      hoTen={hoTen} maHS={maHS} lopMon={lopMon} anhUrl={anhUrl} onAnhChanged={setAnhUrl} chuaDoc={chuaDoc}
      mons={lopMons} mon={monChon} onChonMon={doiMon} demMon={demMon}
      lich={lichMon} soRetest={boTro.soRetest} cards={cards} capNhat={capNhatHome}
      onHopThu={() => setDirect('hop_thu')} onDoiMK={() => setDoiMK(true)} onThoat={() => supabase.auth.signOut()}
      onLich={() => setDirect('lich_bo_tro')} onRetest={() => setDirect('retest')} onHoSo={() => setDirect('ho_so')} gioiTinh={gioiTinh}
      onGopY={() => { setTuHoSo(false); setDirect('gop_y') }} gopYMoi={gopYMoi}
      onTutorial={() => { tutLanDau.current = false; setTutDs(null); setDirect('tutorial') }}
      chuoi={moTN('chuoi') ? chuoi : null} onLuyenChuoi={() => setDirect('tu_luyen_chon')}
      theGioi={tgHome} onTheGioi={moTN('the_gioi') ? () => setDirect('the_gioi') : undefined}
      rank={moTN('rank') && rankHome?.toi ? { bac: rankHome.toi.bac, ten: rankHome.toi.ten_bac, sao: rankHome.toi.sao } : null} onRank={moTN('rank') ? moTuHome('rank') : undefined} /></>
    return <>{moiQuay}<HomeHS hoTen={hoTen} maHS={maHS} lopMon={lopMon} gioiTinh={gt} anhUrl={anhUrl} onAnhChanged={setAnhUrl} chuaDoc={chuaDoc}
      mons={lopMons} mon={monChon} onChonMon={doiMon}
      lich={lichMon} soRetest={boTro.soRetest} cards={cards} capNhat={capNhatHome}
      onHopThu={() => setDirect('hop_thu')} onDoiMK={() => setDoiMK(true)} onThoat={() => supabase.auth.signOut()}
      onLich={() => setDirect('lich_bo_tro')} onRetest={() => setDirect('retest')} /></>
  }

  // ── DANH SÁCH 1 KHU — dựng theo kit hs-bai-tap-tren-lop-v1 (DanhSachHS.tsx, dùng chung 3 khu). Ở đây CHỈ
  // suy trạng thái từng bài (mới / đang làm / quá hạn / hoàn thành + dòng hạn) rồi giao xuống; DanhSachHS thuần vẽ.
  const dsKhu = cuaKhu(khu)
  const nChua = dsKhu.filter((t) => !xongCua(t)).length
  const nXong = dsKhu.filter(xongCua).length
  const shown = dsKhu.filter((t) => (tab === 'xong' ? xongCua(t) : !xongCua(t)))
  const tenKhu = KHU.find((k) => k.id === khu)?.ten ?? ''
  const rows: DsRow[] = shown.map((t) => {
    const daNop = xongCua(t)
    const hetHan = daHetHan(t)
    // Thùy 13/09: BTVN KHÔNG giới hạn thời gian nộp — quá hạn vẫn mở được, chỉ đánh dấu "muộn".
    // ET/đề thi/giáo trình vẫn khoá quá hạn như cũ (bài thi 1 lần / phát hành theo buổi).
    const laBtvn = t.loai === 'btvn'
    const khoa = hetHan && !daNop && !laBtvn
    const sapNopMuon = laBtvn && hetHan && !daNop  // BTVN chưa nộp, quá hạn → hiện pill "muộn · vẫn nộp được"
    const daNopMuon = daNop && laNopMuon(t.bai_lam, t.deadline)  // BTVN đã nộp SAU deadline → badge "⏰ Muộn"
    const dlMs = t.deadline ? new Date(t.deadline).getTime() : null
    const muc = mucDeadline(dlMs)
    return {
      id: t.id,
      ten: `${LOAI_TEN[t.loai] ?? 'Bài'} ${t.mon} · ${t.lop_ten}`,
      sub: `Buổi ${fmtNgay(t.ngay)} · ${t.so_cau} câu${t.thoi_gian_phut ? ` · ${t.thoi_gian_phut} phút` : ''}${t.luyen_de ? ' · làm cả đề' : ''}${laBaiThi(t) ? ' · nộp 1 lần' : ''}`,
      laThi: laBaiThi(t),
      trangThai: daNop ? 'xong' : khoa ? 'qua_han' : sapNopMuon ? 'qua_han_mo' : t.bai_lam ? 'dang_lam' : 'moi',
      han: dlMs !== null && !daNop && muc ? { text: `Hạn ${fmtHan(t.deadline!)} · ${nhanConLai(dlMs)}`, muc } : null,
      khoa,
      nopMuon: daNopMuon,
      onClick: () => setActive(t),
    }
  })
  return (
    <DanhSachHS tieuDe={tenKhu} ill={KIT_O[khu].ill} gioiTinh={gt} tab={tab} nChua={nChua} nXong={nXong}
      rows={rows} dangTai={tests === null} onBack={() => setKhu(null)} onTab={setTab}
      empty={loiTaiBai ? (
        <TheHS className="p-8 text-center">
          <p className="text-[33px]">⚠️</p>
          <p className="mt-2 text-[16.5px] font-bold" style={{ ...HEAD, color: MAU.ink }}>Chưa tải được danh sách bài</p>
          <p className="mt-1 text-[14.5px]" style={{ color: MAU.muted }}>Có thể do mạng chậm. Bài của em vẫn còn đó — bấm thử lại nhé.</p>
          <button onClick={() => void taiBai()} className="mt-4 px-6 py-3 text-[18px] font-bold" style={NUT_CHINH}>↻ Tải lại</button>
        </TheHS>
      ) : (
        <TheHS className="p-8 text-center">
          <p className="text-[33px]">{tab === 'xong' ? '📭' : '🎉'}</p>
          <p className="mt-2 text-[16.5px] font-bold" style={{ ...HEAD, color: MAU.ink }}>{tab === 'xong' ? 'Chưa hoàn thành bài nào' : 'Không có bài nào cần làm'}</p>
          <p className="mt-1 text-[14.5px]" style={{ color: MAU.muted }}>{tab === 'xong' ? 'Làm xong bài sẽ chuyển sang đây.' : `Khi thầy cô giao ${tenKhu.toLowerCase()}, bài sẽ hiện ở đây.`}</p>
        </TheHS>
      )} />
  )
}

// doneCaption/doneExtra: TUỲ CHỌN, mặc định giữ NGUYÊN hành vi BTVN/giáo trình cũ — chỉ Tự luyện
// (LamTuLuyen) truyền vào để đổi câu chữ (không có "hạn nộp"/"thầy cô" như BTVN) + chèn nút "Làm
// thêm 10 câu" vào đúng màn kết quả có sẵn, thay vì tự vẽ lại toàn bộ màn done.
// desktop: TUỲ CHỌN, mặc định false = giữ NGUYÊN khung điện thoại cũ (cấp 3 vẫn dùng — BTVN/ET/giáo
// trình trên `active`). Cấp 1 (Thùy 22/08: "phần làm bài bên trong cũng phải đổi, ko để giao diện
// điện thoại nữa") truyền desktop=true qua LamTuLuyen. CHỈ đổi KHUNG NGOÀI (bề rộng/nền/bo góc/cỡ nút)
// — toàn bộ logic chọn/chấm/hiển thị câu (TN/ĐS/TLN) dùng CHUNG 1 JSX (`trongTam`), không tách 2 bản
// để tránh lệch hành vi giữa desktop/mobile theo thời gian.
// Thẻ câu hỏi: thẻ thường của style, hoặc "bảng phép" khi nhúng trong màn đấu (skin/KhungTran.tsx).
function KhungCau({ nhung, cls, children }: { nhung: boolean; cls: string; children: ReactNode }) {
  return nhung ? <TheTran className={cls}>{children}</TheTran> : <div className={cls} style={THE}>{children}</div>
}

export function LamBai({ baiTestId, hocSinhId, onXong, doneCaption, doneExtra, desktop, nhung, choLamLaiSai, choBoQua, tuLuanChiXem }: {
  baiTestId: string; hocSinhId: string; onXong: () => void
  /** Cấp 3, bài trên lớp: màn kết quả có nút "Làm lại câu sai" (vòng luyện, KHÔNG ghi đè lượt đầu). */
  choLamLaiSai?: boolean
  /** Ôn thi (đề cương): thêm nút "Bỏ qua, xem đáp án" — câu bỏ qua KHÔNG ghi bai_lam_cau (không verdict, không mastery). */
  choBoQua?: boolean
  /** Ôn thi (Thùy 14/12): câu TỰ LUẬN chỉ hiện đề — không ô nhập, không chấm; em bấm "Xem lời giải" để tự đối chiếu (không ghi bai_lam_cau).
   *  KHÔNG bật cho bổ trợ / học từ đầu: ở đó câu tự luận có đáp số, em nhập và máy chấm như trả lời ngắn. */
  tuLuanChiXem?: boolean
  doneCaption?: string; doneExtra?: React.ReactNode; desktop?: boolean
  /** NHÚNG trong khung đấu 3D (phieuluu/DauView): ẩn thanh tiến độ + màn kết quả cũ, báo kết quả từng câu ra ngoài. */
  nhung?: NhungDau
}) {
  const loi = useLoi() // lời chữ theo style (skin/loi.ts) — không gõ giọng game thẳng trong màn
  const [full, setFull] = useState<BaiTestFull | null>(null)
  const [baiLamId, setBaiLamId] = useState<string | null>(null)
  const [idx, setIdx] = useState(0)
  const [st, setSt] = useState<Record<string, CauState>>({})
  const [busy, setBusy] = useState(false)
  const [nopped, setNopped] = useState(false)
  const [goiY, setGoiY] = useState(false)
  // Trong trận (nhung): khung câu hỏi chỉ còn nửa dưới màn ⇒ chấm xong tự cuộn tới ô kết quả + lời giải (Thùy 02/10: "chưa hiện đáp án chi tiết"
  // — lời giải có nhưng nằm dưới mép khung). Nhớ câu đã cuộn để không giật lại mỗi lần vẽ lại.
  const daCuon = useRef<string | null>(null)
  // Vòng LÀM LẠI câu sai: id các câu đang làm lại (null = lượt đầu). Kết quả vòng này chỉ nằm ở state, không ghi DB.
  const [vongLai, setVongLai] = useState<string[] | null>(null)

  useEffect(() => {
    (async () => {
      const f = await getBaiTestFull(baiTestId)
      setFull(f)
      const bl = await moBaiLam(baiTestId, hocSinhId)
      setBaiLamId(bl.id)
      // Khôi phục câu đã làm (reveal lại kết quả)
      const init: Record<string, CauState> = {}
      for (const [cauId, r] of Object.entries(f.daLam)) {
        const c = f.caus.find((x) => x.id === cauId)
        init[cauId] = { chon: (r as BaiLamCau).dap_an_hs as number | string, kq: { verdict: (r as BaiLamCau).verdict ?? 'wrong', key: c?.dap_an_key, baiLamCauId: (r as BaiLamCau).id }, daBo: (r as BaiLamCau).dap_an_hs == null }
      }
      setSt(init)
      nhung?.onTai?.(f.caus.length, Object.keys(f.daLam).length)
      // TIẾN TRÌNH (Thùy 29/08: "vào toàn bắt bật lại từ câu 1"): mở lại bài dở → nhảy thẳng câu
      // CHƯA làm đầu tiên; xong hết → vào thẳng màn kết quả (tự luyện: nơi có nút "Làm thêm").
      // Vị trí KHÔNG cần lưu đâu cả — suy từ f.daLam (bai_lam_cau) theo ĐÚNG thứ tự hiển thị (= f.caus,
      // không xáo — xem `caus` dưới).
      if (Object.keys(f.daLam).length > 0) {
        const dau = f.caus.findIndex((c) => !f.daLam[c.id])
        setIdx(dau === -1 ? f.caus.length : dau)
      }
    })().catch(console.error)
  }, [baiTestId, hocSinhId])

  useEffect(() => { setGoiY(false) }, [idx]) // đổi câu → ẩn gợi ý

  // Làm xong HẾT câu → đánh dấu HOÀN THÀNH (bai_lam da_nop). Idempotent (claim atomic).
  useEffect(() => {
    if (!full || !baiLamId || nopped) return
    if (full.caus.length > 0 && full.caus.every((c) => st[c.id]?.kq || st[c.id]?.boQua)) { setNopped(true); nopBai(baiLamId).catch(() => {}) }
  }, [st, full, baiLamId, nopped])

  // ⭐ KHÔNG XÁO GÌ CẢ — Thùy 29/09: "tất cả mọi tài liệu phải giống giữa giấy và app, ko xáo đáp án
  // và thứ tự nữa" (HS báo phiếu BTVN và app lệch thứ tự câu). Thứ tự câu = `full.caus` (bai_test_cau
  // order by thu_tu = đúng thứ tự tài liệu in); A/B/C/D và a/b/c/d = đúng thứ tự gốc của câu.
  // Trước đây xáo chống liếc bài (05/07 → 29/09), chỉ giáo trình được khoá (22/08). ĐỪNG bật lại xáo
  // ở tầng hiển thị: số câu/chữ cái trên app phải khớp phiếu giấy em đang cầm.
  const causGoc = full?.caus ?? []
  const caus = vongLai ? causGoc.filter((c) => vongLai.includes(c.id)) : causGoc
  // Chữ của câu hiện theo MÔN của bài (registry MON_CHU_THUONG — Tiếng Anh: giữ gạch chân, không công thức)
  const monBai = full?.baiTest.mon

  if (!full) return <ManCho>Đang tải bài…</ManCho>
  const total = caus.length
  const daXongHet = caus.every((c) => st[c.id]?.kq || st[c.id]?.boQua)
  const cau = caus[idx]
  const cs = cau ? st[cau.id] : undefined
  const daCham = !!cs?.kq
  const boQua = !!cs?.boQua && !daCham
  const daLo = daCham || boQua // đã lộ đáp án (chấm xong hoặc bỏ qua)
  const laTN = cau?.loai_cau === 'trac_nghiem'
  const laDS = cau?.loai_cau === 'dung_sai'
  const laKT = cau?.loai_cau === 'keo_tha'   // KÉO THẢ (TSA) — KeoThaCau.tsx
  const laTL = !!tuLuanChiXem && cau?.loai_cau === 'tu_luan'   // tự luận chỉ hiện đề (Ôn thi)
  const dapSoTL = laTL && typeof cau!.dap_an_key === 'string' && cau!.dap_an_key.trim() !== '' ? cau!.dap_an_key : null
  const keyKT: string[] = laKT ? ((cau!.dap_an_key as string[]) ?? []) : []
  const chonKT: (string | null)[] = laKT ? ((cs?.chon as (string | null)[]) ?? keyKT.map(() => null)) : []
  const menhDe: MenhDeSnap[] = laDS ? ((cau!.menh_de as MenhDeSnap[]) ?? []) : []
  const keyDS: string[] = laDS ? ((cau!.dap_an_key as string[]) ?? []) : []
  const chonArr: (string | null)[] = laDS ? ((cs?.chon as (string | null)[]) ?? menhDe.map(() => null)) : []
  // Đáp án hiển thị (TN 4 phương án · ĐS 4 mệnh đề) ĐÚNG thứ tự gốc như phiếu giấy (không xáo — xem `caus`
  // ở trên). orig = chỉ số GỐC dùng ghi state/so đáp án đúng; dispI = vị trí hiển thị (đặt nhãn A/B/C/D ·
  // a/b/c/d) — giờ trùng nhau, giữ cặp để khối render không phải đổi.
  const optsShown = laTN && cau ? (cau.lua_chon ?? []).map((item, orig) => ({ item, orig })) : []
  const correctOrigTN = laTN && daLo && cau ? chiSoCuaChu(cau.dap_an_key) : -1
  const menhOrder = laDS && cau ? menhDe.map((item, orig) => ({ item, orig })) : []
  // Đã chọn đủ để Xác nhận? TN=đã chọn 1 · TLN=nhập khác rỗng · ĐS=đủ 4 ý.
  const daDu = laTN ? typeof cs?.chon === 'number'
    : laDS ? (chonArr.length === menhDe.length && menhDe.length > 0 && chonArr.every((x) => x != null))
    : laKT ? (keyKT.length > 0 && chonKT.length === keyKT.length && chonKT.every((x) => x != null))
    : (typeof cs?.chon === 'string' && cs.chon.trim() !== '')

  function setChon(v: Chon) {
    if (!cau || daLo) return
    setSt((s) => ({ ...s, [cau.id]: { chon: v, kq: null } }))
  }
  function setDS(i: number, v: 'D' | 'S') {
    if (!cau || daLo) return
    const cur = (st[cau.id]?.chon as (string | null)[]) ?? menhDe.map(() => null)
    const next = [...cur]; next[i] = v
    setSt((s) => ({ ...s, [cau.id]: { chon: next, kq: null } }))
  }

  // "Bỏ qua" (Thùy 06/11): em không biết làm ⇒ GHI SAI (mastery coi như làm sai), hiện đáp án + lời giải như câu sai. Vòng làm lại thì chỉ ghi trên máy.
  async function boQuaSai() {
    if (!cau || !baiLamId || busy || daLo) return
    setBusy(true)
    try {
      const kq = vongLai ? { verdict: 'wrong', key: cau.dap_an_key, baiLamCauId: '' } : await boQuaCau(baiLamId, cau)
      setSt((s) => ({ ...s, [cau.id]: { chon: s[cau.id]?.chon ?? null, kq: { verdict: kq.verdict, key: kq.key, baiLamCauId: kq.baiLamCauId }, daBo: true } }))
    } catch (e) { console.error(e) } finally { setBusy(false) }
  }

  // "Làm sau" (Thùy 06/11): dễ làm trước, khó làm sau — nhảy sang câu CHƯA làm kế tiếp (vòng lại đầu bài nếu hết), KHÔNG ghi gì; câu này vẫn chưa làm, quay lại làm được.
  const cauChuaLamKe = (() => {
    for (let k = 1; k < total; k++) { const j = (idx + k) % total; if (!st[caus[j].id]?.kq && !st[caus[j].id]?.boQua) return j }
    return -1
  })()

  async function xacNhan() {
    if (!cau || !baiLamId || !cs || !daDu) return
    setBusy(true)
    try {
      const kq = vongLai
        ? { ...(await chamLamLai(cau, cs.chon)), baiLamCauId: '' }
        : await traLoiCau(baiLamId, cau, cs.chon)
      setSt((s) => ({ ...s, [cau.id]: { chon: cs.chon, kq: { verdict: kq.verdict, key: kq.key, baiLamCauId: kq.baiLamCauId } } }))
      nhung?.onCau({ verdict: kq.verdict as 'correct' | 'partial' | 'wrong', idx, tong: caus.length })
    } finally { setBusy(false) }
  }

  // Báo sai "🚩 Em nghĩ mình đúng" — MỌI bài làm ở màn này (giáo trình / BTVN / tự luyện), MỌI loại câu,
  // khi bị chấm chưa đúng (Thùy 03/09 x2: "tài liệu online chưa có report 'Em nghĩ mình đúng' như tự
  // luyện" — lần đầu chỉ bật TN/ĐS cho giáo trình, chưa đủ). Cùng 1 nút, 2 đường xử lý phía staff:
  //   · TLN → "em nghĩ mình đúng" = có thể viết cách khác cũng đúng → accepted-answer (tab 🚩 Duyệt chấm)
  //   · TN/ĐS → không có chuyện viết khác, chỉ có KEY sai → tab ⚠ Nghi sai đáp án — chấm lại
  // Phân biệt bằng loai_cau của câu (staff-side), y_kien chỉ để người đọc hiểu.
  const baoSaiDe = laTN || laDS || laKT
  async function guiBaoSai() {
    if (!cau || !cs?.kq) return
    await baoSai(cs.kq.baiLamCauId, hocSinhId, baoSaiDe ? 'Em nghĩ đề hoặc đáp án sai.' : 'Em nghĩ mình đúng.')
    setSt((s) => ({ ...s, [cau.id]: { ...s[cau.id], baoRoi: true } }))
  }

  // Màn kết quả cuối
  if (idx >= total) {
    const dung = caus.filter((c) => st[c.id]?.kq?.verdict === 'correct').length
    const soTL = tuLuanChiXem ? caus.filter((c) => c.loai_cau === 'tu_luan').length : 0   // câu tự luận chỉ xem: không tính vào tổng chấm
    const conSai = caus.filter((c) => st[c.id]?.kq?.verdict !== 'correct').map((c) => c.id)
    const batDauLamLai = () => {
      setSt((s) => { const n = { ...s }; for (const id of conSai) delete n[id]; return n })
      setVongLai(conSai); setIdx(0)
    }
    if (nhung) return <NhungHet dung={dung} tong={total} baiLamId={baiLamId} cb={nhung.onHet} />
    return (
      <ManGiua>
        <div className={`flex items-center justify-center rounded-full ${desktop ? 'h-24 w-24 text-[53px]' : 'h-20 w-20 text-[39.5px]'}`} style={{ ...THE_TRON, borderRadius: '999px', background: NEN_DUNG }}>🏆</div>
        <p className={`mt-4 font-bold tracking-tight ${desktop ? 'text-[33px]' : 'text-[26.5px]'}`} style={{ ...HEAD, color: MAU.ink, textShadow: '0 1px 8px var(--sk-bg)' }}>{total - soTL > 0 ? `${dung} / ${total - soTL} đúng` : 'Đã xem hết đề'}</p>
        {soTL > 0 && <p className="mt-1 text-[17.5px]" style={{ color: MAU.muted, textShadow: '0 1px 8px var(--sk-bg)' }}>{soTL} câu tự luận em tự đối chiếu với lời giải — không tính điểm.</p>}
        <p className="mt-1 text-[17.5px]" style={{ color: MAU.muted, textShadow: '0 1px 8px var(--sk-bg)' }}>{doneCaption ?? 'Làm lại được tới hạn nộp. Kết quả gửi thầy cô tham khảo.'}</p>
        {/* lượt luyện thêm: báo có tính vào chuỗi/nhiệm vụ không (BTVN, giáo trình… tự ẩn) */}
        {!vongLai && <BaoLuotHS baiLamId={baiLamId} className={`mt-4 ${desktop ? 'max-w-sm' : ''}`} />}
        {choLamLaiSai && conSai.length > 0 && (
          <button onClick={batDauLamLai} className={`mt-4 font-bold ${desktop ? 'px-8 py-3.5 text-[21px]' : 'px-6 py-3 text-[20px]'}`} style={NUT_PHU}>
            ↻ Làm lại {conSai.length} câu sai
          </button>
        )}
        {vongLai && <p className="mt-3 text-[16.5px]" style={{ color: MAU.muted }}>Vòng làm lại để luyện — không đổi kết quả lượt đầu.</p>}
        <button onClick={onXong} className={`mt-6 font-bold ${desktop ? 'px-8 py-3.5 text-[21px]' : 'px-6 py-3 text-[20px]'}`} style={NUT_CHINH}>Về danh sách</button>
        {doneExtra}
      </ManGiua>
    )
  }

  const vd = daCham ? cs!.kq!.verdict : ''
  const boxNen = vd === 'correct' ? NEN_DUNG : vd === 'partial' ? NEN_CB : NEN_SAI
  const txtMau = vd === 'correct' ? MAU.dung : vd === 'partial' ? MAU.canhBao : MAU.sai
  const dsDung = laDS && daCham ? chonArr.filter((x, i) => x != null && String(x).toUpperCase() === String(keyDS[i]).toUpperCase()).length : 0
  const trongTam = (
    <>
      <div className={nhung ? 'hidden' : desktop ? 'mb-4 flex shrink-0 items-center gap-4' : 'flex shrink-0 items-center gap-3 px-4 py-3'}>
        <button onClick={onXong} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ ...THE_TRON, borderRadius: '999px', color: MAU.muted }}>✕</button>
        <div className={`flex-1 overflow-hidden rounded-full ${desktop ? 'h-2.5' : 'h-2'}`} style={{ background: MAU.line }}>
          <div className="h-full transition-all" style={{ width: `${((idx + 1) / total) * 100}%`, background: MAU.acc }} />
        </div>
        <span className={desktop ? 'text-[17.5px] font-semibold' : 'text-[16.5px] font-semibold'} style={{ color: MAU.ink, textShadow: '0 1px 8px var(--sk-bg)' }}>{idx + 1}/{total}</span>
      </div>

      {/* Thùy 13/09: content SCROLL riêng, footer luôn nằm trong viewport (không phải kéo trang xuống mới bấm Xác nhận). */}
      <div className={desktop ? 'flex-1 min-h-0 overflow-y-auto' : 'flex-1 overflow-y-auto px-4 pb-4'}>
        <KhungCau nhung={!!nhung} cls={desktop ? 'p-8 lg:p-10' : 'p-4'}>
          <div className="mb-2 flex items-center justify-between">
            {nhung
              ? <span className="flex items-center gap-2 text-[17.5px] font-bold" style={{ fontFamily: 'var(--sk-font-head)', color: MAU.acc }}><span aria-hidden className="inline-block h-2.5 w-2.5 rotate-45" style={{ background: MAU.acc }} />Câu {idx + 1}/{total} · {loi.goiYCau}</span>
              : <p className="text-[17.5px] font-semibold" style={{ color: MAU.muted }}>Câu {idx + 1}</p>}
            <span className="flex items-center gap-2">
            <NutBaoLoiCau baiTestCauId={cau.id} />
            {cau.ly_thuyet && (
              <button onClick={() => setGoiY((v) => {
                const nv = !v
                // Ghi vết lúc MỞ (không cần lúc đóng) — GV xem live biết ai đang cần gợi ý. Fire-and-forget.
                if (nv && baiLamId) xemGoiY(baiLamId, cau.id).catch(() => {})
                return nv
              })}
                className="rounded-full px-3 py-1 text-[16.5px] font-medium transition" style={NUT_GOI_Y(goiY)}>
                💡 Gợi ý
              </button>
            )}
            </span>
          </div>
          {goiY && cau.ly_thuyet && (
            <div className="mb-3 p-3" style={HOP_GOI_Y}>
              <p className="mb-1 text-[16.5px] font-semibold uppercase tracking-wide" style={{ color: MAU.canhBao }}>Lý thuyết dạng bài</p>
              <div className="text-[20px] leading-relaxed" style={{ color: MAU.ink }}><ChuMon mon={monBai}>{cau.ly_thuyet}</ChuMon></div>
            </div>
          )}
          {/* Ngữ liệu (đoạn văn / thông báo / biển báo) dùng chung nhiều câu — chụp kèm câu lúc sinh bài, hiện TRÊN đề */}
          {cau.ngu_lieu && <NguLieuHS nl={cau.ngu_lieu} mon={monBai} gon={!!nhung} />}
          {cau.noi_dung && !laKT && <div className={nhung ? 'mb-4 text-[23px] font-semibold leading-relaxed' : 'mb-3 text-[21px] leading-relaxed'} style={{ color: MAU.ink }}><ChuMon mon={monBai}>{cau.noi_dung}</ChuMon></div>}
          {/* Hình đề: nền trắng cố định — hình vẽ/ảnh chụp đề là nét đen trên trắng, đặt thẳng lên thẻ tối là mất nét. */}
          {cau.anh_de && <img src={cau.anh_de} alt="đề" className="mb-3 max-h-80 rounded-lg bg-white" style={{ border: `1px solid ${MAU.line}` }} />}

          {laKT ? (
            <KeoThaCau noiDung={cau.noi_dung ?? ''} nganHang={cau.lua_chon ?? []} value={chonKT} onChange={(v) => setChon(v)} key_={daCham ? keyKT : undefined} daCham={daCham} mon={monBai} />
          ) : laTN ? (
            <div className="flex flex-col gap-2.5">
              {optsShown.map(({ item: opt, orig }, dispI) => {
                const chon = cs?.chon === orig
                const laDapAn = daLo && orig === correctOrigTN
                const chonSai = daCham && chon && !laDapAn
                const tt: TtO = laDapAn ? 'dung' : chonSai ? 'sai' : chon ? 'chon' : 'thuong'
                return (
                  <button key={orig} onClick={() => setChon(orig)} disabled={daLo}
                    className={nhung ? `flex items-center gap-3 px-3 py-2.5 text-left text-[22px] ${CLS_PHIEN(tt)}` : 'flex items-start gap-3 p-3 text-left text-[21px] transition'} style={nhung ? PHIEN(tt) : O_DAP_AN(tt)}>
                    {nhung ? <NgocChu t={tt} chu={chuCaiChon(dispI)} />
                      : <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[17.5px] font-semibold" style={TRON_CHU(tt)}>{chuCaiChon(dispI)}</span>}
                    <span className="flex-1 pt-0.5"><ChuMon mon={monBai}>{stripLabel(opt)}</ChuMon></span>
                  </button>
                )
              })}
            </div>
          ) : laDS ? (
            <div className="flex flex-col gap-2.5">
              {menhOrder.map(({ item: m, orig }, dispI) => {
                const key = String(keyDS[orig] ?? '').toUpperCase()
                const pick = chonArr[orig] ? String(chonArr[orig]).toUpperCase() : null
                return (
                  <div key={orig} className="p-3" style={{ border: `1px solid ${MAU.line}`, background: MAU.surface2, borderRadius: R_TRONG }}>
                    <div className="mb-2 flex gap-2 text-[21px]" style={{ color: MAU.ink }}>
                      <span className="font-semibold" style={{ color: MAU.muted }}>{'abcd'[dispI] ?? dispI + 1})</span>
                      <span className="flex-1"><ChuMon mon={monBai}>{m.noi_dung}</ChuMon></span>
                    </div>
                    <div className="flex gap-2">
                      {(['D', 'S'] as const).map((v) => {
                        const on = pick === v
                        const dungChoi = daLo && v === key       // đáp án đúng của ý
                        const saiChoi = daCham && on && v !== key   // HS chọn sai
                        const tt: TtO = dungChoi ? 'dung' : saiChoi ? 'sai' : on ? 'chon' : 'thuong'
                        return (
                          <button key={v} onClick={() => setDS(orig, v)} disabled={daLo}
                            className="flex-1 py-1.5 text-[17.5px] font-medium transition" style={NUT_DS(tt)}>
                            {v === 'D' ? 'Đúng' : 'Sai'}
                          </button>
                        )
                      })}
                    </div>
                    {daLo && m.loi_giai && <div className="mt-2 pt-1.5 text-[17.5px]" style={{ borderTop: `1px solid ${MAU.line}`, color: MAU.muted }}><ChuMon mon={monBai}>{m.loi_giai}</ChuMon></div>}
                  </div>
                )
              })}
            </div>
          ) : laTL ? (
            !daLo && <p className="p-3 text-[18px] leading-relaxed" style={{ background: MAU.surface2, border: `1px solid ${MAU.line}`, borderRadius: R_TRONG, color: MAU.muted }}>✍️ Câu tự luận — em làm ra giấy, làm xong bấm <b style={{ color: MAU.ink }}>Xem lời giải</b> để tự đối chiếu.</p>
          ) : cau.kieu_nhap === 'phieu_4o' ? (
            <ONhap4O value={(cs?.chon as string) ?? ''} onChange={setChon} disabled={daLo} co={19} />
          ) : (
            <input value={(cs?.chon as string) ?? ''} onChange={(e) => setChon(e.target.value)} disabled={daLo}
              placeholder="Nhập đáp án…" inputMode="text"
              className={`${O_NHAP_CLS} text-[21px]`} style={O_NHAP} />
          )}

          {boQua && (
            <div className="mt-4 p-3" style={laTL ? { background: MAU.surface2, border: `1px solid ${MAU.line}`, borderRadius: R_TRONG } : { background: NEN_CB, borderRadius: R_TRONG }}>
              <p className="text-[21px] font-semibold" style={{ color: laTL ? MAU.ink : MAU.canhBao }}>{laTL ? '📖 Em tự đối chiếu với lời giải' : '⏭ Đã bỏ qua — đây là đáp án'}</p>
              {laTN && correctOrigTN >= 0 && <p className="mt-1 text-[19px]" style={{ color: MAU.ink }}>Đáp án đúng: <b>{chuCaiChon(correctOrigTN)}</b></p>}
              {laDS && <p className="mt-1 text-[19px]" style={{ color: MAU.ink }}>Đáp án: {keyDS.map((k, i) => `${'abcd'[i] ?? i + 1}) ${String(k).toUpperCase() === 'D' ? 'Đúng' : 'Sai'}`).join(' · ')}</p>}
              {!laTN && !laDS && !laKT && !laTL && <p className="mt-1 text-[19px]" style={{ color: MAU.ink }}>Đáp án đúng: {cau.kieu_nhap === 'phieu_4o' ? <O4Hien gia={cau.dap_an_key} /> : <b>{String(cau.dap_an_key)}</b>}</p>}
              {dapSoTL && <div className="mt-1 text-[19px]" style={{ color: MAU.ink }}><b>Đáp án:</b> <ChuMon mon={monBai}>{dapSoTL}</ChuMon></div>}
              {laTL && !dapSoTL && !cau.loi_giai && !cau.anh_dap_an && <p className="mt-1 text-[18px]" style={{ color: MAU.muted }}>Câu này chưa có lời giải.</p>}
              {cau.loi_giai && (
                <div className="mt-2 pt-2 text-[20px] leading-relaxed" style={{ borderTop: `1px solid ${MAU.line}`, color: MAU.ink }}>
                  <p className="mb-1 text-[16.5px] font-semibold uppercase" style={{ color: MAU.muted }}>Lời giải</p>
                  <ChuMon mon={monBai} hinh={cau.anh_dap_an} hinhClassName="mt-2 max-h-72 rounded-lg bg-white" hinhStyle={{ border: `1px solid ${MAU.line}` }}>{cau.loi_giai}</ChuMon>
                </div>
              )}
              {!cau.loi_giai && cau.anh_dap_an && <img src={cau.anh_dap_an} alt="lời giải" className="mt-2 max-h-72 rounded-lg bg-white" style={{ border: `1px solid ${MAU.line}` }} />}
            </div>
          )}
          {daCham && (
            <div className="mt-4 p-3" style={nhung ? HOP_LOI_GIAI(vd === 'correct' ? true : vd === 'partial' ? null : false) : { background: boxNen, borderRadius: R_TRONG }}
              ref={(el) => { if (el && nhung && daCuon.current !== cau.id) { daCuon.current = cau.id; requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' })) } }}>
              <p className="text-[21px] font-semibold" style={{ color: txtMau }}>
                {nhung
                  ? (vd === 'correct' ? '✦ Trúng đòn! Em làm đúng rồi' : vd === 'partial' ? '✦ Trúng một phần' : '💥 Trượt đòn — xem lời giải nhé')
                  : vd === 'correct' ? '🎉 Đúng hết!' : vd === 'partial' ? '👍 Đúng một phần' : cs?.daBo ? '⏭ Em đã bỏ qua — tính là chưa đúng' : '😔 Chưa đúng'}
                {laDS && <span className="ml-1 text-[17.5px] font-normal">· {dsDung}/{menhDe.length} ý đúng</span>}
              </p>
              {cau.loai_cau === 'tra_loi_ngan' && vd !== 'correct' && <p className="mt-1 text-[17.5px]" style={{ color: MAU.muted }}>Đáp án đúng: {cau.kieu_nhap === 'phieu_4o' ? <O4Hien gia={cau.dap_an_key} mau={MAU.dung} /> : <b style={{ color: MAU.dung }}>{String(cau.dap_an_key)}</b>}</p>}
              {cau.loi_giai && (
                <div className="mt-2 pt-2 text-[20px] leading-relaxed" style={{ borderTop: `1px solid ${MAU.line}`, color: MAU.ink }}>
                  <p className="mb-1 text-[16.5px] font-semibold uppercase" style={{ color: nhung ? MAU.acc : MAU.muted }}>{nhung ? '📜 Lời giải chi tiết' : 'Lời giải'}</p>
                  <ChuMon mon={monBai} hinh={cau.anh_dap_an} hinhClassName="mt-2 max-h-72 rounded-lg bg-white" hinhStyle={{ border: `1px solid ${MAU.line}` }}>{cau.loi_giai}</ChuMon>
                </div>
              )}
              {!cau.loi_giai && cau.anh_dap_an && <img src={cau.anh_dap_an} alt="lời giải" className="mt-2 max-h-72 rounded-lg bg-white" style={{ border: `1px solid ${MAU.line}` }} />}
              {!vongLai && (cau.loai_cau === 'tra_loi_ngan' || baoSaiDe) && vd !== 'correct' && (
                cs!.baoRoi
                  ? <p className="mt-2 text-[16.5px]" style={{ color: MAU.muted }}>✓ Đã gửi ý kiến cho thầy cô.</p>
                  : <button onClick={guiBaoSai} className="mt-2 px-3 py-1.5 text-[16.5px]" style={{ ...NUT_PHU, borderRadius: R_TRONG, color: MAU.muted }}>
                      🚩 Em nghĩ mình đúng
                    </button>
              )}
            </div>
          )}
        </KhungCau>
      </div>

      <div className={desktop ? 'mt-4 flex shrink-0 items-center gap-3' : 'flex shrink-0 items-center gap-2 p-3'}
        style={desktop ? undefined : { background: MAU.surface, borderTop: `1px solid ${MAU.line}`, backdropFilter: 'var(--sk-blur)', WebkitBackdropFilter: 'var(--sk-blur)' }}>
        {idx > 0 && (
          <button onClick={() => setIdx((i) => i - 1)}
            className={desktop ? 'px-6 py-3.5 text-[21px] font-medium' : 'px-4 py-3 text-[20px]'} style={NUT_PHU}>
            {desktop ? '‹ Câu trước' : '‹'}
          </button>
        )}
        {!daLo ? (
          <>
          {!nhung && cauChuaLamKe >= 0 && <button onClick={() => setIdx(cauChuaLamKe)} disabled={busy} className={desktop ? 'px-6 py-3.5 text-[19px] font-medium disabled:opacity-40' : 'px-3 py-3 text-[16.5px] disabled:opacity-40'} style={NUT_PHU}>Làm sau</button>}
          {laTL && <button onClick={() => cau && setSt((s) => ({ ...s, [cau.id]: { chon: null, kq: null, boQua: true } }))} className={`flex-1 font-semibold ${desktop ? 'py-3.5 text-[21px]' : 'py-3 text-[20px]'}`} style={NUT_CHINH}>Xem lời giải</button>}
          {!laTL && <>
          {!choBoQua && !nhung && <button onClick={() => { if (confirm('Bỏ qua câu này? Câu sẽ tính là chưa đúng.')) void boQuaSai() }} disabled={busy} className={desktop ? 'px-6 py-3.5 text-[19px] font-medium disabled:opacity-40' : 'px-3 py-3 text-[16.5px] disabled:opacity-40'} style={NUT_PHU}>Bỏ qua</button>}
          {choBoQua && <button onClick={() => cau && setSt((s) => ({ ...s, [cau.id]: { chon: s[cau.id]?.chon ?? null, kq: null, boQua: true } }))} className={desktop ? 'px-6 py-3.5 text-[19px] font-medium' : 'px-3 py-3 text-[16.5px]'} style={NUT_PHU}>Bỏ qua, xem đáp án</button>}
          <button onClick={xacNhan} disabled={busy || !daDu}
            className={`flex-1 font-semibold disabled:opacity-40 ${nhung ? 'tran-phien ' : ''}${desktop ? 'py-3.5 text-[21px]' : 'py-3 text-[20px]'}`} style={nhung ? NUT_TRAN : NUT_CHINH}>
            {busy ? (nhung ? 'Đang niệm phép…' : 'Đang chấm…') : nhung ? '⚔ Tung phép' : 'Xác nhận'}
          </button>
          </>}
          </>
        ) : (
          // Câu CUỐI mà còn câu chưa làm (em lướt qua bằng "Câu tiếp" hay ô số câu): trước đây nút ghi "Câu tiếp" nhưng
          // idx+1 = total ⇒ nhảy thẳng màn kết quả khi chưa làm xong (HS báo 13/10). Giờ quay về câu chưa làm đầu tiên.
          <button onClick={() => {
              const chuaLam = caus.findIndex((c) => !st[c.id]?.kq && !st[c.id]?.boQua)
              setIdx((i) => (i + 1 < total || chuaLam < 0 ? i + 1 : chuaLam))
            }} disabled={!!nhung?.ban}
            className={`flex-1 font-semibold ${nhung ? 'tran-phien ' : ''}${desktop ? 'py-3.5 text-[21px]' : 'py-3 text-[20px]'}`} style={nhung ? NUT_TRAN : NUT_CHINH}>
            {idx + 1 < total ? (nhung ? 'Đòn kế tiếp ➜' : 'Câu tiếp →') : (daXongHet ? 'Xem kết quả →' : `Còn ${caus.filter((c) => !st[c.id]?.kq && !st[c.id]?.boQua).length} câu chưa làm →`)}
          </button>
        )}
      </div>
    </>
  )

  // Thùy 13/09: MÀN LÀM BÀI phải gọn 1 viewport (Xác nhận đáp án luôn thấy). h-[100dvh]+flex col
  // → header/content/footer chia vùng; content overflow riêng, không phải cuộn cả trang.
  // Nhúng trong khung đấu 3D: chỉ phần trong tâm, vừa khít ô dưới cảnh (không tự chiếm 100dvh).
  if (nhung) return <div className="flex h-full min-h-0 flex-col px-3 py-2 md:px-6" style={{ fontFamily: FONT_TRAN, color: MAU.ink }}><div className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col">{trongTam}</div></div>
  return desktop ? (
    <div className="flex h-[100dvh] flex-col px-8 py-4" style={NEN_MAN}>
      <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col lg:max-w-4xl">{trongTam}</div>
    </div>
  ) : (
    <div style={NEN_MAN}>
      <div className="mx-auto flex h-[100dvh] max-w-md flex-col md:max-w-3xl lg:max-w-4xl">{trongTam}</div>
    </div>
  )
}

// ── TỰ LUYỆN: bọc NGOÀI LamBai — MỖI LƯỢT = 1 bai_test RIÊNG 10 câu (Thùy 29/08: "mỗi lần luyện
// phải độc lập", KHÔNG cộng dồn 1 bài/ngày). Mở màn: lượt hôm nay đang DỞ → làm tiếp; hết dở →
// sinh lượt mới. "Làm thêm" = sinh lượt mới tinh. Phần LÀM BÀI dùng nguyên LamBai — key={baiTestId}
// đổi theo từng lượt ⇒ REMOUNT, mỗi lượt chấm điểm/kết quả độc lập 10 câu của chính nó.
function LamTuLuyen({ hocSinhId, onXong, desktop, chuDe, onDoiDang }: { hocSinhId: string; onXong: () => void; desktop?: boolean; chuDe?: { ma_dang: string; ten_dang: string; chiCauMoi?: boolean } | null; onDoiDang?: () => void }) {
  // "Luyện chứng minh" (điền ô, spec-dien-o.md D2/D3): luồng riêng vì câu điền ô có tương tác từng ô, không đi qua LamBai.
  const [dienO, setDienO] = useState(false)
  const [state, setState] = useState<'dang_tai' | 'san_sang' | 'trong' | 'loi'>('dang_tai')
  const [mon, setMon] = useState<string | null>(null)
  const [baiTestId, setBaiTestId] = useState<string | null>(null)
  const [tongNgay, setTongNgay] = useState(0)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  // Guard StrictMode chạy effect 2 lần (bài học CLAUDE.md §"ensure* slot"): thiếu cái này thì lượt
  // gọi thứ 2 cũng thấy "không có lượt dở" (đọc trước khi lượt 1 kịp ghi) → sinh THỪA 1 lượt mồ côi.
  // Không còn unique index 1 bài/ngày (model lượt-độc-lập) nên guard client là hàng rào duy nhất.
  const daGoi = useRef(false)

  // Theo chủ đề (chuDe có giá trị): LUÔN sinh lượt MỚI đúng dạng đã chọn — không check "lượt hôm nay
  // đang dở" (đó là của tổng hợp, không phân biệt dạng, không hợp ngữ cảnh "đang luyện dạng X").
  async function taiHomNay() {
    setState('dang_tai'); setErr(null)
    try {
      const m = await monCuaHS()
      if (!m) { setState('trong'); setErr('Chưa xác định được môn học của em — báo thầy cô nhé.'); return }
      setMon(m)
      if (chuDe) {
        const kq = await sinhTuLuyenChuDe(m, chuDe.ma_dang, !!chuDe.chiCauMoi)
        setBaiTestId(kq.baiTestId); setTongNgay(kq.them); setState('san_sang')
        return
      }
      const { dangDo, tongCau } = await luotTuLuyenHomNay(m)
      if (dangDo) { setBaiTestId(dangDo.baiTestId); setTongNgay(tongCau); setState('san_sang'); return }
      const kq = await sinhTuLuyen(m)
      setBaiTestId(kq.baiTestId); setTongNgay(tongCau + kq.them); setState('san_sang')
    } catch (e: any) { setErr(e?.message ?? String(e)); setState('trong') }
  }
  useEffect(() => { if (daGoi.current) return; daGoi.current = true; taiHomNay() }, []) // eslint-disable-line

  async function lamThem() {
    if (!mon) return
    setBusy(true); setErr(null)
    try {
      const kq = chuDe ? await sinhTuLuyenChuDe(mon, chuDe.ma_dang, !!chuDe.chiCauMoi) : await sinhTuLuyen(mon)
      setBaiTestId(kq.baiTestId); setTongNgay((t) => t + kq.them)
    } catch (e: any) { setErr(e?.message ?? String(e)) } finally { setBusy(false) }
  }

  if (state === 'dang_tai') return <ManCho>Đang chuẩn bị bài…</ManCho>
  if (dienO) return <LamDienO hocSinhId={hocSinhId} onXong={() => setDienO(false)} desktop={desktop} />
  if (state === 'trong' || !baiTestId || !mon) return (
    <ManGiua>
      <TheHS className="w-full p-6">
        <p className="text-[33px]">🌱</p>
        <p className="mt-3 text-[16.5px] font-medium" style={{ color: MAU.ink }}>{err ?? 'Chưa có dữ liệu học tập để tự luyện.'}</p>
        {!chuDe && <p className="mt-1 text-[14.5px]" style={{ color: MAU.muted }}>Học vài buổi trên lớp rồi quay lại nhé.</p>}
      </TheHS>
      <button onClick={onXong} className={`mt-6 font-medium ${desktop ? 'px-8 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_PHU}>Về trang chính</button>
    </ManGiua>
  )
  return (
    <LamBai
      key={baiTestId}
      baiTestId={baiTestId}
      hocSinhId={hocSinhId}
      onXong={onXong}
      desktop={desktop}
      doneCaption={chuDe ? `Em vừa luyện ${tongNgay} câu dạng "${chuDe.ten_dang}".` : `Hôm nay em đã luyện ${tongNgay} câu.`}
      doneExtra={
        <div className={`mt-3 w-full ${desktop ? 'max-w-sm' : ''}`}>
          {err && <p className="mb-2 text-[14px]" style={{ color: MAU.sai }}>{err}</p>}
          <button onClick={lamThem} disabled={busy}
            className={`w-full font-medium disabled:opacity-40 ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_PHU}>
            {busy ? 'Đang tạo lượt mới…' : `Luyện lượt mới ${TU_LUYEN_SO_CAU_MOI_LUOT} câu`}
          </button>
          {chuDe && onDoiDang && (
            <button onClick={onDoiDang} disabled={busy}
              className={`mt-2 w-full font-medium disabled:opacity-40 ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={{ ...NUT_PHU, color: MAU.muted }}>
              🔄 Đổi dạng khác
            </button>
          )}
          {!chuDe && MON_LUYEN_CHUNG_MINH.includes(mon) && <button onClick={() => setDienO(true)}
            className={`mt-2 w-full font-medium ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_PHU}>
            📐 Luyện chứng minh (điền vào lời giải)
          </button>}
        </div>
      }
    />
  )
}

// ── THỬ THÁCH (spec-thanh-tuu-nhiem-vu.md A2, mig 202609281711): 1 lượt y hệt Tổng hợp, bọc NGOÀI LamBai
// giống LamTuLuyen. Khác: màn xong hiện kết quả Thử thách (pass ≥ 80%, điểm, trần ngày) — chấm + trần ở DB.
function LamThuThach({ hocSinhId, onXong, onRank, desktop }: { hocSinhId: string; onXong: () => void; onRank?: () => void; desktop?: boolean }) {
  const [state, setState] = useState<'dang_tai' | 'san_sang' | 'loi'>('dang_tai')
  const [mon, setMon] = useState<string | null>(null)
  const [baiTestId, setBaiTestId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const daGoi = useRef(false) // StrictMode chạy effect 2 lần ⇒ sinh thừa 1 lượt (xem LamTuLuyen)

  useEffect(() => {
    if (daGoi.current) return; daGoi.current = true
    ;(async () => {
      try {
        const m = await monCuaHS()
        if (!m) throw new Error('Chưa xác định được môn học của em — báo thầy cô nhé.')
        setMon(m)
        setBaiTestId((await thuThachLuotDo(m)) ?? (await sinhThuThach(m)))
        setState('san_sang')
      } catch (e: any) { setErr(e?.message ?? String(e)); setState('loi') }
    })()
  }, [])

  async function luotMoi() {
    if (!mon) return
    setBusy(true); setErr(null)
    try { setBaiTestId(await sinhThuThach(mon)) } catch (e: any) { setErr(e?.message ?? String(e)) } finally { setBusy(false) }
  }

  if (state === 'dang_tai') return <ManCho>Đang chuẩn bị Thử thách…</ManCho>
  if (state === 'loi' || !baiTestId) return (
    <ManGiua>
      <TheHS className="w-full p-6">
        <p className="text-[33px]">⚔️</p>
        <p className="mt-3 text-[16.5px] font-medium" style={{ color: MAU.ink }}>{err ?? 'Không tạo được lượt Thử thách.'}</p>
      </TheHS>
      <button onClick={onXong} className="mt-6 px-6 py-3 text-[15.5px] font-medium" style={NUT_PHU}>Quay lại</button>
    </ManGiua>
  )
  return (
    <LamBai
      key={baiTestId}
      baiTestId={baiTestId}
      hocSinhId={hocSinhId}
      onXong={onXong}
      desktop={desktop}
      doneCaption="Em vừa xong 1 lượt Thử thách."
      doneExtra={<KetQuaThuThachBox baiTestId={baiTestId} busy={busy} err={err} onLuotMoi={luotMoi} onRank={onRank} desktop={desktop} />}
    />
  )
}

function KetQuaThuThachBox({ baiTestId, busy, err, onLuotMoi, onRank, desktop }: { baiTestId: string; busy: boolean; err: string | null; onLuotMoi: () => void; onRank?: () => void; desktop?: boolean }) {
  const [kq, setKq] = useState<KetQuaThuThach | null | undefined>(undefined)
  useEffect(() => { setKq(undefined); ketQuaThuThach(baiTestId).then(setKq).catch(() => setKq(null)) }, [baiTestId])
  const nut = `w-full font-medium ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`
  return (
    <div className={`mt-3 w-full ${desktop ? 'max-w-sm' : ''}`}>
      {kq === undefined && <p className="mb-2 text-center text-[14.5px]" style={{ color: MAU.muted }}>Đang chấm Thử thách…</p>}
      {kq === null && <p className="mb-2 text-center text-[14.5px]" style={{ color: MAU.muted }}>Chưa lấy được kết quả — xem lại ở màn Rank nhé.</p>}
      {kq && (
        // Thẻ skin phủ lớp màu ngữ nghĩa (vượt = xanh / chưa = cam) — dưới là nền thẻ nên đọc được cả trên nền ảnh.
        <div className="mb-3 p-4 text-center" style={{ ...THE_TRON, background: `linear-gradient(${kq.pass ? NEN_DUNG : NEN_CB}, ${kq.pass ? NEN_DUNG : NEN_CB}), var(--sk-surface)` }}>
          <p className="text-[17.5px] font-extrabold" style={{ color: kq.pass ? MAU.dung : MAU.canhBao }}>
            {kq.pass ? `Vượt Thử thách! ${kq.so_dung}/${kq.so_cau} câu đúng` : `Chưa vượt — ${kq.so_dung}/${kq.so_cau} câu đúng (cần ${kq.pass_can})`}
          </p>
          <p className="mt-1 text-[14.5px]" style={{ color: MAU.ink }}>
            {kq.pass
              ? (!rankBat() ? 'Em đã vượt Thử thách hôm nay' : kq.diem > 0 ? `+${kq.diem} Điểm Rank` : 'Hôm nay em đã lấy đủ điểm Thử thách — làm tiếp vẫn tính vào luyện tập')
              : 'Làm lượt mới nhé, không giới hạn số lượt'}
            {rankBat() && kq.pass && kq.diem > 0 && kq.diem < kq.diem_goc ? ` (chạm trần ngày)` : ''}
          </p>
          {rankBat() && <p className="mt-1 text-[13px]" style={{ color: MAU.muted }}>Hôm nay {kq.hom_nay}/{kq.tran_ngay} · tháng này {kq.thang}/{kq.tran_thang}</p>}
        </div>
      )}
      {err && <p className="mb-2 text-[14px]" style={{ color: MAU.sai }}>{err}</p>}
      <button onClick={onLuotMoi} disabled={busy} className={`${nut} disabled:opacity-40`} style={NUT_PHU}>{busy ? 'Đang tạo lượt mới…' : 'Thử thách lượt mới'}</button>
      {onRank && <button onClick={onRank} className={`${nut} mt-2`} style={NUT_PHU}>🏆 Xem Rank</button>}
    </div>
  )
}

// ── HỌC TỪ ĐẦU: luyện tập (vô hạn)/test (1 lượt) cho 1 DẠNG đã chọn sẵn — bọc NGOÀI
// LamBai giống LamTuLuyen, khác: không check "dở hôm nay" (mỗi lần vào bấm 1 lượt mới),
// test xong hiện 3 lựa chọn (CEO 19/09): qua dạng mới · luyện thêm dạng này · test lại.
// "Xong dạng" tự ghi ở DB (trigger trg_htd_test_nop) khi nộp — ở đây chỉ điều hướng.
function LamHTD({ hocSinhId, mon, dang, loai, desktop, onVeChiTiet, onSangTest, onXongDang }: {
  hocSinhId: string; mon: string; dang: { ma_dang: string; ten_dang: string; xong: boolean }
  loai: 'htd_luyen' | 'htd_test' | 'bu_luyen' | 'bu_test'; desktop?: boolean
  onVeChiTiet: () => void; onSangTest: () => void; onXongDang: () => void
}) {
  const [state, setState] = useState<'dang_tai' | 'san_sang' | 'loi'>('dang_tai')
  const [baiTestId, setBaiTestId] = useState<string | null>(null)
  const [tongLuot, setTongLuot] = useState(0)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  // Dạng KHÔNG có MCQ (mig 202609220900): sinh() vẫn ra bài (câu bất kỳ loại) thay vì chặn cứng —
  // nhưng KHÔNG được đưa cho LamBai (LamBai tự chấm tra_loi_ngan/dung_sai = đúng nhánh lùi CEO 20/09
  // đã cấm). `caus` chỉ có giá trị khi bài KHÔNG phải trắc nghiệm → render đọc-chỉ-xem thay LamBai.
  const [caus, setCaus] = useState<CauHTD[] | null>(null)
  const daGoi = useRef(false)

  async function sinh() {
    setBusy(true); setErr(null); setCaus(null)
    try {
      const kq = await htdSinh(mon, dang.ma_dang, loai)
      const ds = await htdCauBaiTest(kq.baiTestId)
      if (ds.length > 0 && ds.every((c) => c.loai_cau !== 'trac_nghiem')) setCaus(ds)
      setBaiTestId(kq.baiTestId); setTongLuot((t) => t + kq.them); setState('san_sang')
    } catch (e: any) { setErr(e?.message ?? String(e)); setState('loi') } finally { setBusy(false) }
  }
  useEffect(() => { if (daGoi.current) return; daGoi.current = true; sinh() }, []) // eslint-disable-line

  if (state === 'dang_tai') return <ManCho>Đang chuẩn bị bài…</ManCho>
  if (state === 'san_sang' && baiTestId && caus) return (
    <XemDeKhongMCQ dang={dang} loai={loai} caus={caus} desktop={desktop} onVeChiTiet={onVeChiTiet} onSangTest={onSangTest} />
  )
  if (state === 'loi' || !baiTestId) return (
    <ManGiua>
      <TheHS className="w-full p-6">
        <p className="text-[33px]">🌱</p>
        <p className="mt-3 text-[16.5px] font-medium" style={{ color: MAU.ink }}>{err ?? 'Không sinh được bài.'}</p>
      </TheHS>
      <button onClick={onVeChiTiet} className={`mt-6 font-medium ${desktop ? 'px-8 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_PHU}>Quay lại</button>
    </ManGiua>
  )

  const laTest = loai === 'htd_test' || loai === 'bu_test'
  return (
    <LamBai
      key={baiTestId}
      baiTestId={baiTestId}
      hocSinhId={hocSinhId}
      onXong={laTest ? onXongDang : onVeChiTiet}
      desktop={desktop}
      doneCaption={loai === 'bu_test' ? `Đã nộp bài test dạng "${dang.ten_dang}".` : laTest ? `Đã nộp bài test dạng "${dang.ten_dang}" — dạng này đã xong!` : `Em vừa luyện ${tongLuot} câu dạng "${dang.ten_dang}".`}
      doneExtra={
        <div className={`mt-3 w-full ${desktop ? 'max-w-sm' : ''}`}>
          {err && <p className="mb-2 text-[14px]" style={{ color: MAU.sai }}>{err}</p>}
          {laTest ? (
            <>
              <button onClick={onXongDang} className={`w-full font-medium ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_CHINH}>
                Qua dạng mới →
              </button>
              <button onClick={onVeChiTiet} className={`mt-2 w-full font-medium ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={{ ...NUT_PHU, color: MAU.muted }}>
                Luyện tập thêm dạng này
              </button>
              <button onClick={sinh} disabled={busy} className={`mt-2 w-full font-medium disabled:opacity-40 ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_PHU}>
                {busy ? 'Đang tạo…' : '🔁 Test lại'}
              </button>
            </>
          ) : (
            <>
              <button onClick={sinh} disabled={busy} className={`w-full font-medium disabled:opacity-40 ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_PHU}>
                {busy ? 'Đang tạo lượt mới…' : 'Luyện tiếp 10 câu'}
              </button>
              <button onClick={onSangTest} className={`mt-2 w-full font-medium ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_CHINH}>
                📝 Chuyển sang làm bài Test
              </button>
            </>
          )}
        </div>
      }
    />
  )
}

// Đọc-chỉ-xem khi dạng CHƯA có câu trắc nghiệm (mig 202609220900) — KHÔNG có ô trả lời, KHÔNG tự
// chấm (đúng luật CEO 20/09 "không nhánh lùi tự động chấm TLN"). Luyện: đọc xong tự quay lại/chuyển
// Test, không tính gì (luyện không tính mastery — dạng vẫn vậy dù không MCQ). Test: đọc xong làm ra
// giấy/nói miệng, "xong dạng" chỉ tự ghi khi TRỢ GIẢNG chấm ĐCS + nộp bên app TA (fn_botro_giay_nop
// → trg_htd_test_nop) — bên HS KHÔNG có nút nộp vì không có gì để nộp online.
function XemDeKhongMCQ({ dang, loai, caus, desktop, onVeChiTiet, onSangTest }: {
  dang: { ma_dang: string; ten_dang: string }; loai: 'htd_luyen' | 'htd_test' | 'bu_luyen' | 'bu_test'; caus: CauHTD[]; desktop?: boolean
  onVeChiTiet: () => void; onSangTest: () => void
}) {
  const laTest = loai === 'htd_test' || loai === 'bu_test'
  return (
    <ManHS rong="hep" className="!gap-0">
      <DauTrangHS tieuDe={dang.ten_dang} onBack={onVeChiTiet} theoMon />
      {/* Dải báo 1 dòng: test = phủ cam cảnh báo (làm ra giấy), luyện = thẻ thường. */}
      <div className="mt-3 px-3.5 py-3 text-[14.5px] leading-relaxed" style={laTest
        ? { ...THE_TRON, background: `linear-gradient(${NEN_CB}, ${NEN_CB}), var(--sk-surface)`, color: MAU.ink }
        : { ...THE_TRON, color: MAU.ink }}>
        {laTest
          ? 'Dạng này chưa có câu trắc nghiệm — em làm các câu dưới đây ra giấy hoặc nói với thầy cô, trợ giảng sẽ chấm giúp em.'
          : 'Dạng này chưa có câu trắc nghiệm — em đọc và luyện các câu dưới đây, không cần nộp gì cả.'}
      </div>
      <div className="mt-3 flex flex-col gap-2.5">
        {caus.map((c, i) => (
          <TheHS key={c.id} className="p-3.5">
            <p className="text-[13px] font-bold" style={{ color: MAU.muted }}>Câu {i + 1}</p>
            <div className="mt-1 text-[15.5px] leading-relaxed" style={{ color: MAU.ink }}><MathText>{c.noi_dung ?? ''}</MathText></div>
          </TheHS>
        ))}
      </div>
      <div className={`mt-4 ${desktop ? 'max-w-sm' : ''}`}>
        {laTest ? (
          <button onClick={onVeChiTiet} className={`w-full font-medium ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_CHINH}>Đã đọc xong — quay lại</button>
        ) : (
          <>
            <button onClick={onSangTest} className={`w-full font-medium ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={NUT_CHINH}>📝 Chuyển sang làm bài Test</button>
            <button onClick={onVeChiTiet} className={`mt-2 w-full font-medium ${desktop ? 'px-6 py-3.5 text-[16.5px]' : 'px-6 py-3 text-[15.5px]'}`} style={{ ...NUT_PHU, color: MAU.muted }}>Quay lại</button>
          </>
        )}
      </div>
    </ManHS>
  )
}

// ── BẢNG XẾP HẠNG (Thùy 21/08, sửa lại: "ko phải chỉ 5T. Hiện cho các khối tiểu học") — MỖI EM
// xếp hạng với ĐÚNG khối của mình (không hardcode '5T' nữa) — visibility lọc ở màn chính (cap1).
// Chỉ vào được từ HomeCap1 (ô "Bảng xếp hạng" cap1-exclusive, xem KHU_CHI_CAP1) → đổi khung DESKTOP
// LUÔN, không cần prop `desktop` như LamBai/ThongTinHocTap (không có đường vào từ cấp 3 mobile).
// 11/10: KHÔNG còn được dùng (mọi cấp dùng BangXepHangHS) — giữ nguyên code để đối chiếu, chờ Thùy duyệt mới xoá (Luật xoá).
export function BangXepHang({ onXong }: { onXong: () => void }) {
  const [khoi, setKhoi] = useState<string | null>(null)
  const [rows, setRows] = useState<XepHangRow[] | null>(null)
  const daGoi = useRef(false)
  useEffect(() => {
    if (daGoi.current) return
    daGoi.current = true
    ;(async () => {
      const [k, m] = await Promise.all([khoiCuaHS(), monCuaHS()])
      setKhoi(k)
      if (!k || !m) { setRows([]); return }
      setRows(await xepHangTuLuyen(k, m)) // 01/10: BXH của môn đang chọn
    })().catch(() => setRows([]))
  }, [])

  if (rows === null) return <ManCho>Đang tải…</ManCho>

  return (
    <ManHS rong="hep">
      <DauTrangHS tieuDe="Bảng xếp hạng" phu={khoi ? `Số câu làm ĐÚNG tự luyện · các bạn khối ${khoi}` : undefined} onBack={onXong} theoMon />

      {rows.length === 0 ? (
        <TheHS className="mt-2 p-8 text-center">
          <p className="text-[33px]">🏆</p>
          <p className="mt-2 text-[16.5px] font-medium" style={{ color: MAU.ink }}>Chưa có ai làm Tự luyện</p>
          <p className="mt-1 text-[14.5px]" style={{ color: MAU.muted }}>Làm bài đầu tiên để dẫn đầu bảng xếp hạng!</p>
        </TheHS>
      ) : (
        // ĐÚNG ".classTable"+".row"+".rank"+".score" (ph-v3.css) — bảng xếp hạng cả lớp có sẵn
        <TheHS className="overflow-hidden">
          {rows.map((r, i) => (
            <div key={`${i}-${r.ho_ten}`} className="grid grid-cols-[42px_1fr_64px] items-center gap-3.5 px-5 py-4 text-[15.5px]"
              style={{ borderTop: i > 0 ? `1px solid ${MAU.line}` : undefined, background: r.la_toi ? NEN_ACC : undefined }}>
              {/* Top 3 = màu huy chương vàng/bạc/đồng (cố định, chữ trắng trên nền màu); em = màu nhấn skin. */}
              <span className="flex h-9 w-9 items-center justify-center text-[15.5px] font-black" style={{ borderRadius: R_TRONG, ...(
                r.la_toi ? { background: MAU.acc, color: MAU.accInk }
                : i === 0 ? { background: MAU.canhBao, color: '#fff' }
                : i === 1 ? { background: '#8e96a8', color: '#fff' }
                : i === 2 ? { background: '#c77e4a', color: '#fff' }
                : { background: MAU.surface2, color: MAU.ink }) }}>{i + 1}</span>
              <p className="min-w-0 truncate font-bold" style={{ color: MAU.ink }}>{r.ho_ten}{r.la_toi ? ' (Bạn)' : ''}</p>
              <span className="rounded-full px-2.5 py-1.5 text-center text-[14.5px] font-black"
                style={r.la_toi ? { background: MAU.acc, color: MAU.accInk } : { background: NEN_DUNG, color: MAU.dung }}>{r.so_cau_dung}</span>
            </div>
          ))}
        </TheHS>
      )}
    </ManHS>
  )
}

// ── HÒM THƯ — hiện tại chỉ 1 nguồn: TA/GV duyệt "Em nghĩ mình đúng" là ĐÚNG (fn_chap_nhan_dap_an).
// Mở ra là đánh dấu đã đọc HẾT (hòm thư đơn giản, không cần bấm từng cái) — chỉ để HS thấy hệ thống
// có lắng nghe khi mình báo lỗi, không phải trung tâm điều hành việc phải làm.
// Hòm thư = 2 nguồn: thong_bao_hs (thư thật — mở hòm là đọc hết) + BTVN ảnh đã trả (thư SUY RA từ
// btvn_nop.tra_at, CEO 29/09 — chỉ hết sáng khi em mở bài ở BaiTraHS). Trộn theo thời gian chỉ để hiển thị.
// Mở bài rồi quay lại: giữ list đã vá (da_xem) + vị trí cuộn, không tải lại (CLAUDE §2).
export function HopThuHS({ onXong }: { onXong: () => void }) {
  const [items, setItems] = useState<ThongBaoHS[] | null>(null)
  const [baiTra, setBaiTra] = useState<BaiTraRow[] | null>(null)
  const [tinMoi, setTinMoi] = useState<TinMoiHS[] | null>(null)
  const [mo, setMo] = useState<string | null>(null)
  const cuonRef = useRef(0)
  useEffect(() => {
    listThongBaoHS().then((ds) => {
      setItems(ds)
      if (ds.some((d) => !d.doc_at)) docTatCaThongBao().catch(() => {})
    }).catch(() => setItems([]))
    listBaiTraCuaToi().then(setBaiTra).catch(() => setBaiTra([]))
    // Tin mới (giải thưởng, thành tựu…): mở hòm thư là đọc hết như thong_bao_hs; giữ cờ chưa đọc trong list để viền nhấn hiện đúng lần này
    listTinMoiHS().then((ds) => { setTinMoi(ds); const chua = ds.filter((d) => !d.doc_at).map((d) => d.id); if (chua.length) docTinMoi(chua).catch(() => {}) }).catch(() => setTinMoi([]))
  }, [])
  useEffect(() => { window.scrollTo(0, mo ? 0 : cuonRef.current) }, [mo])
  if (mo) return (
    <BaiTraHS buoiHocId={mo} onXong={() => setMo(null)}
      onDaXem={(id) => setBaiTra((prev) => prev && prev.map((b) => (b.buoi_hoc_id === id ? { ...b, da_xem: true } : b)))} />
  )
  const dangTai = items === null || baiTra === null || tinMoi === null
  type Thu = { at: string; tb?: ThongBaoHS; b?: BaiTraRow; tm?: TinMoiHS }
  const thu: Thu[] = dangTai ? [] : [
    ...items.map((tb) => ({ at: tb.created_at, tb })),
    ...baiTra.map((b) => ({ at: b.tra_at, b })),
    ...tinMoi.map((tm) => ({ at: tm.created_at, tm })),
  ].sort((x, y) => y.at.localeCompare(x.at))
  // Thư chưa đọc: viền nhấn skin (thay ring brand cũ).
  const vienChuaDoc = { outline: `2px solid ${MAU.acc}`, outlineOffset: '-2px' }
  return (
    <ManHS rong="hep">
      <Head title="Hòm thư" onBack={onXong} />
      {dangTai && <TrongHS>Đang tải…</TrongHS>}
      {!dangTai && thu.length === 0 && (
        <TheHS className="p-8 text-center">
          <p className="text-[33px]">📭</p>
          <p className="mt-2 text-[15.5px] font-medium" style={{ color: MAU.ink }}>Chưa có thông báo nào</p>
        </TheHS>
      )}
      <div className="flex flex-col gap-3">
        {thu.map((x) => x.tm ? (
          <TheHS key={`tm:${x.tm.id}`} className="p-4" style={!x.tm.doc_at ? vienChuaDoc : undefined}>
            <p className="text-[15.5px] font-semibold leading-snug" style={{ color: MAU.ink }}>{x.tm.bieu_tuong ?? '🔔'} {x.tm.tieu_de}</p>
            <p className="mt-1 whitespace-pre-line text-[14.5px] leading-snug" style={{ color: MAU.muted }}>{x.tm.noi_dung}</p>
            <p className="mt-1.5 text-[12px]" style={{ color: MAU.muted }}>{fmtShort(x.tm.created_at)}</p>
          </TheHS>
        ) : x.b ? (
          <TheHS key={`btvn:${x.b.buoi_hoc_id}`} className="p-4" style={!x.b.da_xem ? vienChuaDoc : undefined}
            onClick={() => { cuonRef.current = window.scrollY; setMo(x.b!.buoi_hoc_id) }}>
            <p className="text-[15.5px] font-semibold leading-snug" style={{ color: MAU.ink }}>📝 Bài tập về nhà buổi {ngayNgan(x.b.ngay)} đã được chấm</p>
            <p className="mt-1 text-[14.5px] leading-snug" style={{ color: MAU.muted }}>
              {x.b.so_cau > 0 ? `Đúng ${x.b.so_dung}/${x.b.so_cau} câu · ` : ''}Bấm để xem bài chấm và nhận xét ›
            </p>
            <p className="mt-1.5 text-[12px]" style={{ color: MAU.muted }}>{[x.b.mon, x.b.ten_lop, fmtShort(x.b.tra_at)].filter(Boolean).join(' · ')}</p>
          </TheHS>
        ) : (
          <TheHS key={x.tb!.id} className="p-4" style={!x.tb!.doc_at ? vienChuaDoc : undefined}>
            <p className="text-[15.5px] leading-snug" style={{ color: MAU.ink }}>{x.tb!.noi_dung}</p>
            <p className="mt-1.5 text-[12px]" style={{ color: MAU.muted }}>{fmtShort(x.tb!.created_at)}</p>
          </TheHS>
        ))}
      </div>
    </ManHS>
  )
}

// ── ET chế độ THI: làm không lộ đáp án → Nộp 1 lần → reveal cả bài ──────────
function LamET({ test, hocSinhId, onXong }: { test: BaiTestCuaHS; hocSinhId: string; onXong: () => void }) {
  const [de, setDe] = useState<ETCauDe[] | null>(null)
  const [baiLamId, setBaiLamId] = useState<string | null>(null)
  const [idx, setIdx] = useState(0)
  const [ans, setAns] = useState<Record<string, Chon>>({})
  const [reveal, setReveal] = useState<Record<string, ETReveal> | null>(null)
  const [goiY, setGoiY] = useState(false)
  const [confNop, setConfNop] = useState(false)
  const [busy, setBusy] = useState(false)
  // ĐỀ THI (spec-de-thi §9.4): giữ bố cục giấy (không xáo câu/ý, có tiêu đề phần) · đồng hồ đếm ngược
  // từ bai_lam.bat_dau_at (server đóng dấu, trigger trg_bai_lam_thi — HS không sửa được) · đáp án có thể
  // KHOÁ tới khi thầy/cô mở (et_nop trả {khoa:true}). Luật giờ/nộp thật sự nằm ở trigger DB; ở đây chỉ hiển thị.
  const laDeThi = test.loai === 'de_thi' || test.loai === 'thi_thu' || !!test.luyen_de
  const laBtvnDe = test.luyen_de === 'btvn' // BTVN từ đề (lớp luyện đề): bố cục đề, không đồng hồ, nộp một lần
  const [batDau, setBatDau] = useState<number | null>(null)
  const [conLai, setConLai] = useState<number | null>(null) // giây
  const [loi, setLoi] = useState<string | null>(null)
  const [diem, setDiem] = useState<DiemCuaToi | null>(null)
  const [diemTT, setDiemTT] = useState<DiemThiThu | null>(null) // Thi thử, đề có câu tự luận: điểm chỉ tính phần máy chấm (Thùy 14/12)
  const nopRef = useRef(false)

  function nhanReveal(rev: ETReveal[]) {
    setReveal(Object.fromEntries(rev.map((r) => [r.bai_test_cau_id, r])))
    if (test.loai === 'thi_thu') onThiDiem(test.id).then((d) => {
      if (!d) return
      if ((d.so_tu_luan ?? 0) > 0 || d.dang_cham) setDiemTT(d); else setDiem({ diem: d.diem ?? 0, toi_da: d.toi_da, diem_10: d.diem_10, phan: d.phan })
    }).catch(() => {})
    else if (laDeThi && !rev.some((r) => r.khoa)) diemDeThiCuaToi(test.id).then(setDiem).catch(() => {})
  }
  useEffect(() => {
    (async () => {
      // moBaiLam TRƯỚC getETDe: bien_the (mã đề gán riêng HS) chốt lúc mở slot, et_de đọc đúng
      // bien_the đó để trả đề. Đảo thứ tự là et_de luôn mặc định mã 1 (bai_lam chưa kịp tồn tại).
      const bl = await moBaiLam(test.id, hocSinhId)
      const d = await getETDe(test.id)
      setDe(d); setBaiLamId(bl.id)
      if (bl.bat_dau_at) setBatDau(new Date(bl.bat_dau_at).getTime())
      // GỘP, không thay: đề bấm được từ setDe ở trên, đáp án đã lưu về SAU (thi thử còn chờ ký URL ảnh) — thay cả
      // map thì câu em vừa bấm trong khoảng đó bị nhảy về lựa chọn cũ (HS báo 12/10 "ấn câu này chọn câu khác").
      const daLuu = await getETDapAnDaLuu(bl.id) as Record<string, Chon>
      for (const [k, v] of Object.entries(daLuu)) { daLuuRef.current[k] = JSON.stringify(v ?? null); if (!(k in ansRef.current)) ansRef.current[k] = v }
      setAns((loc) => ({ ...daLuu, ...loc }))
      if (bl.trang_thai === 'da_nop') { nopRef.current = true; nhanReveal(await nopET(bl.id)) }
    })().catch(console.error)
  }, [test.id, hocSinhId]) // eslint-disable-line
  useEffect(() => { setGoiY(false) }, [idx])
  // Lưu đáp án NỐI ĐUÔI theo từng câu: bấm A rồi B thật nhanh mà 2 lệnh lưu chạy song song thì có thể A tới DB sau B
  // ⇒ màn hiện B, DB giữ A, nộp bài/F5 hiện A.
  const hangLuu = useRef<Record<string, Promise<unknown>>>({})
  // Đáp án mới nhất trên máy + đáp án ĐÃ LƯU THÀNH CÔNG từng câu — để lúc Nộp đẩy nốt câu chưa tới DB (16/12: em tô "43,3" rồi bấm
  // Nộp ngay; Nộp không chờ lưu ⇒ server chấm khi DB mới có "4", màn vẫn hiện 43,3 ⇒ "chọn đúng mà báo sai").
  const ansRef = useRef<Record<string, Chon>>({})
  const daLuuRef = useRef<Record<string, string>>({})
  // KHÔNG XÁO (Thùy 29/09, xem ghi chú `caus` trong LamBai): thứ tự câu = đúng phiếu giấy của mã đề em
  // được gán — et_de đã `order by bc.thu_tu` theo bien_the của bai_lam nên dùng thẳng `de`.
  const caus = de ?? []

  const daNop = !!reveal
  const hanMs = laDeThi && test.thoi_gian_phut && batDau ? batDau + test.thoi_gian_phut * 60000 : null
  useEffect(() => {
    if (!hanMs || daNop) { setConLai(null); return }
    const tick = () => {
      const s = Math.max(0, Math.round((hanMs - Date.now()) / 1000))
      setConLai(s)
      if (s === 0 && !nopRef.current) doNop() // hết giờ ⇒ tự nộp (server vẫn chặn ghi quá giờ + 2' ân hạn)
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [hanMs, daNop]) // eslint-disable-line

  if (!de) return <ManCho>Đang tải đề…</ManCho>
  const total = caus.length
  // Câu TỰ LUẬN chỉ hiện đề (Thùy 14/12): không ô nhập, không chấm ⇒ "đã trả lời x / y" chỉ đếm câu có chỗ nhập.
  // Thi thử: câu tự luận không ai chấm (em tự đối chiếu lời giải). Bài test bổ trợ / học từ đầu / retest: trợ giảng chấm bài giấy rồi nhập điểm.
  const soTL = caus.filter((c) => c.loai_cau === 'tu_luan').length
  const tongNhap = total - soTL
  const tlTuDoiChieu = test.loai === 'thi_thu'
  const daTraLoi = caus.filter((c) => c.loai_cau !== 'tu_luan' && ans[c.id] != null && ans[c.id] !== '' && !(Array.isArray(ans[c.id]) && (ans[c.id] as unknown[]).some((x) => x == null))).length

  async function luu(cauId: string, v: Chon) {
    if (daNop || !baiLamId) return
    ansRef.current[cauId] = v
    setAns((s) => ({ ...s, [cauId]: v }))
    const p = (hangLuu.current[cauId] ?? Promise.resolve()).catch(() => {}).then(async () => {
      await luuDapAnET(baiLamId, cauId, v)
      daLuuRef.current[cauId] = JSON.stringify(v ?? null)
    })
    hangLuu.current[cauId] = p
    try { await p; setLoi(null) } catch (e: any) { console.error(e); setLoi(e?.message ?? 'Không lưu được đáp án') }
  }
  // Trước khi Nộp: chờ mọi lượt lưu đang chạy, rồi lưu lại câu nào trên máy khác với DB. Lưu không được ⇒ KHÔNG nộp (server chấm theo DB).
  async function dayHetDapAn(id: string) {
    await Promise.allSettled(Object.values(hangLuu.current))
    for (const [cauId, v] of Object.entries(ansRef.current)) {
      if (daLuuRef.current[cauId] === JSON.stringify(v ?? null)) continue
      await luuDapAnET(id, cauId, v)
      daLuuRef.current[cauId] = JSON.stringify(v ?? null)
    }
  }
  async function doNop() {
    if (!baiLamId || nopRef.current) return
    nopRef.current = true
    setBusy(true)
    try { await dayHetDapAn(baiLamId); nhanReveal(await nopET(baiLamId)); setIdx(0); setConfNop(false) }
    catch (e: any) { nopRef.current = false; setLoi(e?.message ?? 'Nộp chưa được — thử lại') }
    finally { setBusy(false) }
  }
  async function xemLaiKhoa() {
    if (!baiLamId) return
    setBusy(true)
    try { nhanReveal(await nopET(baiLamId)) } finally { setBusy(false) }
  }

  // Đề thi đã nộp nhưng thầy/cô CHƯA mở đáp án ⇒ không lộ đúng/sai, không lộ điểm (spec §9.5.1).
  const dangKhoa = daNop && Object.values(reveal!).some((r) => r.khoa)
  if (dangKhoa) return (
    <ManGiua>
      <TheHS className="flex w-full flex-col items-center gap-3 p-6">
        <p className="text-[53px]">📨</p>
        <p className="text-[20px] font-bold" style={{ ...HEAD, color: MAU.ink }}>Đã nộp bài thi</p>
        <p className="text-[15.5px]" style={{ color: MAU.muted }}>Em đã trả lời {daTraLoi}/{tongNhap} câu. Đáp án và điểm sẽ hiện khi thầy/cô mở đáp án.</p>
      </TheHS>
      <div className="mt-3 flex w-full gap-2">
        <button onClick={onXong} className="flex-1 py-3 text-[15.5px]" style={{ ...NUT_PHU, color: MAU.muted }}>Về trang chính</button>
        <button onClick={xemLaiKhoa} disabled={busy} className="flex-1 py-3 text-[15.5px] font-medium disabled:opacity-40" style={NUT_CHINH}>{busy ? 'Đang xem…' : '↻ Xem đã mở chưa'}</button>
      </div>
    </ManGiua>
  )

  const cau = caus[idx]
  const rv = daNop && cau ? reveal![cau.id] : undefined
  const laTN = cau?.loai_cau === 'trac_nghiem'
  const laDS = cau?.loai_cau === 'dung_sai'
  const keyDS = (rv?.dap_an_key as string[] | undefined) ?? []
  const menhDeReveal = (rv?.menh_de as { loi_giai?: string | null }[] | undefined) ?? []
  const chonArr = laDS ? ((ans[cau.id] as (string | null)[]) ?? (cau.menh_de ?? []).map(() => null)) : []
  const vd = rv?.verdict ?? ''
  // Đáp án A/B/C/D + ý a/b/c/d ĐÚNG thứ tự gốc như phiếu giấy (không xáo — Thùy 29/09). orig = dispI.
  const optsShown = laTN && cau ? (cau.lua_chon ?? []).map((item, orig) => ({ item, orig })) : []
  const correctOrigTN = laTN && daNop ? chiSoCuaChu(rv?.dap_an_key) : -1
  const menhOrder = laDS && cau ? (cau.menh_de ?? []).map((item, orig) => ({ item, orig })) : []
  // Số câu hiển thị: đề thi đánh số LẠI trong từng phần như đề giấy (Phần II bắt đầu lại Câu 1).
  // Các phần "Tự luận - Câu N" liền nhau là MỘT phần (Thùy 18/12) ⇒ số câu cũng đếm tiếp trong phần đó.
  const tenPhan = tenPhanHienThi(laDeThi ? caus.map((c) => c.phan) : [])
  const phanCua = (c: { phan?: string | null }) => tenPhan.get(c.phan ?? '') ?? c.phan ?? ''
  const soTrongPhan = laDeThi && cau ? caus.slice(0, idx + 1).filter((c) => phanCua(c) === phanCua(cau)).length : idx + 1
  const dongHo = conLai != null ? `${Math.floor(conLai / 60)}:${String(conLai % 60).padStart(2, '0')}` : null


  return (
    <div style={NEN_MAN}>
    <div className="mx-auto flex h-screen max-w-md flex-col md:max-w-3xl">
      <div className="flex items-center gap-3 px-4 py-3">
        <button onClick={onXong} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ ...THE_TRON, borderRadius: '999px', color: MAU.muted }}>✕</button>
        <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ background: MAU.line }}>
          <div className="h-full transition-all" style={{ width: `${((idx + 1) / total) * 100}%`, background: MAU.acc }} />
        </div>
        <span className="text-[13px] font-semibold" style={{ color: MAU.ink, textShadow: '0 1px 8px var(--sk-bg)' }}>{idx + 1}/{total}</span>
        {dongHo && <span className="rounded-lg px-2 py-1 font-mono text-[14.5px] font-semibold"
          style={conLai! <= 300 ? { background: NEN_SAI, color: MAU.sai, border: `1px solid ${VIEN_SAI}` } : { ...THE_TRON, color: MAU.ink }}>⏱ {dongHo}</span>}
      </div>
      {!daNop && <p className="px-4 pb-1 text-center text-[13px]" style={{ color: MAU.muted, textShadow: '0 1px 8px var(--sk-bg)' }}>📝 {laBtvnDe ? 'BTVN · làm cả đề rồi nộp một lần' : 'Bài THI'} · nộp xong mới hiện đáp án · đã trả lời {daTraLoi}/{tongNhap}{soTL > 0 ? ` · ${soTL} câu tự luận làm ra giấy` : ''}</p>}
      {loi && <p className="mx-4 mb-1 px-3 py-1.5 text-center text-[13px]" style={{ background: `linear-gradient(${NEN_SAI}, ${NEN_SAI}), var(--sk-surface)`, color: MAU.sai, borderRadius: R_TRONG }}>{loi}</p>}
      {daNop && diemTT && (
        <div className="mx-4 mb-2 p-3 text-center" style={THE}>
          <p className="text-[13px]" style={{ color: MAU.muted }}>Phần trắc nghiệm và trả lời ngắn</p>
          <p className="text-[31px] font-bold" style={{ ...HEAD, color: MAU.ink }}>{diemTT.tn_toi_da > 0 ? diemTT.tn_diem : '—'}<span className="text-[16.5px]" style={{ color: MAU.muted }}>/{diemTT.tn_toi_da}</span></p>
          <p className="mt-1 text-[13px]" style={{ color: MAU.muted }}>{diemTT.so_tu_luan ?? soTL} câu tự luận không tính điểm — em xem lời giải từng câu để tự đối chiếu.</p>
        </div>
      )}
      {daNop && diem && (
        <div className="mx-4 mb-2 p-3 text-center" style={THE}>
          <p className="text-[13px]" style={{ color: MAU.muted }}>{laBtvnDe ? 'Điểm bài làm' : 'Điểm bài thi'}</p>
          <p className="text-[31px] font-bold" style={{ ...HEAD, color: MAU.ink }}>{diem.diem_10 ?? '—'}<span className="text-[16.5px]" style={{ color: MAU.muted }}>/10</span></p>
          <div className="mt-1 flex flex-wrap justify-center gap-x-3 text-[13px]" style={{ color: MAU.muted }}>
            {diem.phan.map((p) => <span key={p.phan}>{p.phan || 'Câu'}: <b style={{ color: MAU.ink }}>{p.diem}</b>/{p.toi_da}</span>)}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="p-4" style={THE}>
          {laDeThi && cau.phan && <p className="mb-1 text-[13px] font-bold uppercase tracking-wide" style={{ ...HEAD, color: MAU.muted }}>{phanCua(cau)}</p>}
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[14.5px] font-semibold" style={{ color: MAU.muted }}>Câu {soTrongPhan}</p>
            {cau.ly_thuyet && <button onClick={() => setGoiY((v) => !v)} className="rounded-full px-3 py-1 text-[13px] font-medium" style={NUT_GOI_Y(goiY)}>💡 Gợi ý</button>}
          </div>
          {goiY && cau.ly_thuyet && <div className="mb-3 p-3 text-[15.5px] leading-relaxed" style={{ ...HOP_GOI_Y, color: MAU.ink }}><ChuMon mon={test.mon}>{cau.ly_thuyet}</ChuMon></div>}
          {cau.ngu_lieu && <NguLieuHS nl={cau.ngu_lieu} mon={test.mon} />}
          {cau.noi_dung && <div className="mb-3 text-[16.5px] leading-relaxed" style={{ color: MAU.ink }}><ChuMon mon={test.mon}>{cau.noi_dung}</ChuMon></div>}
          {/* Hình đề: nền trắng cố định — nét đen trên trắng, đặt thẳng lên thẻ tối là mất nét. */}
          {cau.anh_de && <img src={cau.anh_de} alt="đề" className="mb-3 max-h-80 rounded-lg bg-white" style={{ border: `1px solid ${MAU.line}` }} />}

          {laTN ? (
            <div className="flex flex-col gap-2.5">
              {optsShown.map(({ item: opt, orig }, dispI) => {
                const chon = ans[cau.id] === orig
                const laDapAn = daNop && orig === correctOrigTN
                const chonSai = daNop && chon && !laDapAn
                const tt: TtO = laDapAn ? 'dung' : chonSai ? 'sai' : chon ? 'chon' : 'thuong'
                return (
                  <button key={orig} onClick={() => luu(cau.id, orig)} disabled={daNop}
                    className="flex items-start gap-3 p-3 text-left text-[16.5px]" style={O_DAP_AN(tt)}>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[14.5px] font-semibold" style={TRON_CHU(tt)}>{chuCaiChon(dispI)}</span>
                    <span className="flex-1 pt-0.5"><ChuMon mon={test.mon}>{stripLabel(opt)}</ChuMon></span>
                  </button>
                )
              })}
            </div>
          ) : laDS ? (
            <div className="flex flex-col gap-2.5">
              {menhOrder.map(({ item: m, orig }, dispI) => {
                const pick = chonArr[orig] ? String(chonArr[orig]).toUpperCase() : null
                const key = daNop ? String(keyDS[orig] ?? '').toUpperCase() : null
                return (
                  <div key={orig} className="p-3" style={{ border: `1px solid ${MAU.line}`, background: MAU.surface2, borderRadius: R_TRONG }}>
                    <div className="mb-2 flex gap-2 text-[16.5px]" style={{ color: MAU.ink }}><span className="font-semibold" style={{ color: MAU.muted }}>{'abcd'[dispI] ?? dispI + 1})</span><span className="flex-1"><ChuMon mon={test.mon}>{m.noi_dung}</ChuMon></span></div>
                    <div className="flex gap-2">
                      {(['D', 'S'] as const).map((v) => {
                        const on = pick === v
                        const dung = daNop && v === key
                        const sai = daNop && on && v !== key
                        const tt: TtO = dung ? 'dung' : sai ? 'sai' : on ? 'chon' : 'thuong'
                        return <button key={v} onClick={() => { const cur = (ans[cau.id] as (string | null)[]) ?? (cau.menh_de ?? []).map(() => null); const next = [...cur]; next[orig] = v; luu(cau.id, next) }} disabled={daNop}
                          className="flex-1 py-1.5 text-[14.5px] font-medium" style={NUT_DS(tt)}>{v === 'D' ? 'Đúng' : 'Sai'}</button>
                      })}
                    </div>
                    {daNop && menhDeReveal[orig]?.loi_giai && <div className="mt-2 pt-1.5 text-[14.5px]" style={{ borderTop: `1px solid ${MAU.line}`, color: MAU.muted }}><ChuMon mon={test.mon}>{menhDeReveal[orig].loi_giai as string}</ChuMon></div>}
                  </div>
                )
              })}
            </div>
          ) : cau.loai_cau === 'tu_luan' ? (
            !daNop && <p className="p-3 text-[15.5px] leading-relaxed" style={{ background: MAU.surface2, border: `1px solid ${MAU.line}`, borderRadius: R_TRONG, color: MAU.muted }}>✍️ Câu tự luận — em làm ra giấy. {tlTuDoiChieu ? 'Nộp bài xong sẽ có lời giải để em tự đối chiếu.' : 'Thầy cô chấm bài giấy của em.'}</p>
          ) : cau.kieu_nhap === 'phieu_4o' ? (
            <ONhap4O value={(ans[cau.id] as string) ?? ''} onChange={(v) => luu(cau.id, v)} disabled={daNop} co={15} />
          ) : (
            <input value={(ans[cau.id] as string) ?? ''} onChange={(e) => { ansRef.current[cau.id] = e.target.value; setAns((s) => ({ ...s, [cau.id]: e.target.value })) }} onBlur={(e) => luu(cau.id, e.target.value)} disabled={daNop}
              placeholder="Nhập đáp án…" className={`${O_NHAP_CLS} text-[16.5px]`} style={O_NHAP} />
          )}

          {daNop && cau.loai_cau === 'tu_luan' && !rv?.verdict && (
            <div className="mt-4 p-3" style={{ background: MAU.surface2, border: `1px solid ${MAU.line}`, borderRadius: R_TRONG }}>
              <p className="text-[16.5px] font-semibold" style={{ color: MAU.ink }}>{tlTuDoiChieu ? '📖 Câu tự luận — em tự đối chiếu với lời giải' : '✍️ Câu tự luận — thầy cô chấm bài giấy của em'}</p>
              {tlTuDoiChieu && !rv?.loi_giai && !rv?.anh_dap_an && <p className="mt-1 text-[14.5px]" style={{ color: MAU.muted }}>Câu này chưa có lời giải.</p>}
              {rv?.loi_giai && <div className="mt-2 pt-2 text-[15.5px] leading-relaxed" style={{ borderTop: `1px solid ${MAU.line}`, color: MAU.ink }}><p className="mb-1 text-[13px] font-semibold uppercase" style={{ color: MAU.muted }}>Lời giải tham khảo</p><ChuMon mon={test.mon} hinh={rv?.anh_dap_an as string | null | undefined} hinhClassName="mt-2 max-h-72 rounded-lg bg-white" hinhStyle={{ border: `1px solid ${MAU.line}` }}>{rv.loi_giai as string}</ChuMon></div>}
              {!rv?.loi_giai && rv?.anh_dap_an && <img src={rv.anh_dap_an} alt="lời giải" className="mt-2 max-h-72 rounded-lg bg-white" style={{ border: `1px solid ${MAU.line}` }} />}
            </div>
          )}
          {daNop && !(cau.loai_cau === 'tu_luan' && !rv?.verdict) && (
            <div className="mt-4 p-3" style={{ background: vd === 'correct' ? NEN_DUNG : vd === 'partial' ? NEN_CB : NEN_SAI, borderRadius: R_TRONG }}>
              <p className="text-[16.5px] font-semibold" style={{ color: vd === 'correct' ? MAU.dung : vd === 'partial' ? MAU.canhBao : MAU.sai }}>{vd === 'correct' ? '🎉 Đúng' : vd === 'partial' ? '👍 Đúng một phần' : '😔 Chưa đúng'}</p>
              {cau.loai_cau === 'tra_loi_ngan' && vd !== 'correct' && <p className="mt-1 text-[14.5px]" style={{ color: MAU.muted }}>Đáp án đúng: {cau.kieu_nhap === 'phieu_4o' ? <O4Hien gia={rv?.dap_an_key} mau={MAU.dung} /> : <b style={{ color: MAU.dung }}>{String(rv?.dap_an_key)}</b>}</p>}
              {rv?.loi_giai && <div className="mt-2 pt-2 text-[15.5px] leading-relaxed" style={{ borderTop: `1px solid ${MAU.line}`, color: MAU.ink }}><p className="mb-1 text-[13px] font-semibold uppercase" style={{ color: MAU.muted }}>Lời giải</p><ChuMon mon={test.mon} hinh={rv?.anh_dap_an as string | null | undefined} hinhClassName="mt-2 max-h-72 rounded-lg bg-white" hinhStyle={{ border: `1px solid ${MAU.line}` }}>{rv.loi_giai}</ChuMon></div>}
              {!rv?.loi_giai && rv?.anh_dap_an && <img src={rv.anh_dap_an} alt="lời giải" className="mt-2 max-h-72 rounded-lg bg-white" style={{ border: `1px solid ${MAU.line}` }} />}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 p-3" style={{ background: MAU.surface, borderTop: `1px solid ${MAU.line}`, backdropFilter: 'var(--sk-blur)', WebkitBackdropFilter: 'var(--sk-blur)' }}>
        {idx > 0 && <button onClick={() => setIdx((i) => i - 1)} className="px-4 py-3 text-[15.5px]" style={NUT_PHU}>‹</button>}
        {idx + 1 < total
          ? <button onClick={() => setIdx((i) => i + 1)} className="flex-1 py-3 text-[15.5px] font-medium" style={NUT_CHINH}>Câu tiếp →</button>
          : daNop
            ? <button onClick={onXong} className="flex-1 py-3 text-[15.5px] font-medium" style={NUT_CHINH}>Xong</button>
            : <button onClick={() => setConfNop(true)} className="flex-1 py-3 text-[15.5px] font-medium" style={NUT_NOP}>Nộp bài</button>}
      </div>

      {confNop && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 px-4 pb-6" onClick={() => setConfNop(false)}>
          <div className="w-full max-w-md p-5" style={THE_TRON} onClick={(e) => e.stopPropagation()}>
            <p className="text-[16.5px] font-semibold" style={{ ...HEAD, color: MAU.ink }}>{laBtvnDe ? 'Nộp bài?' : 'Nộp bài thi?'}</p>
            <p className="mt-1 text-[14.5px]" style={{ color: MAU.muted }}>Đã trả lời {daTraLoi}/{tongNhap} câu. Nộp xong sẽ chấm và <b style={{ color: MAU.ink }}>không sửa được</b> nữa.</p>
            {soTL > 0 && <p className="mt-2 text-[14.5px]" style={{ color: MAU.muted }}>{tlTuDoiChieu ? `${soTL} câu tự luận không tính điểm — nộp xong em xem lời giải để tự đối chiếu.` : `${soTL} câu tự luận em làm ra giấy — thầy cô chấm bài giấy.`}</p>}
            <div className="mt-4 flex gap-2">
              <button onClick={() => setConfNop(false)} className="flex-1 py-3 text-[15.5px]" style={{ ...NUT_PHU, color: MAU.muted }}>Để xem lại</button>
              <button onClick={doNop} disabled={busy} className="flex-1 py-3 text-[15.5px] font-medium disabled:opacity-40" style={NUT_NOP}>{busy ? 'Đang nộp…' : 'Nộp bài'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  )
}

// THI THỬ (Ôn thi giữa kì I): nạp dòng bai_test của em rồi đi đường LamET (đồng hồ, nộp 1 lần, chấm server).
function LamThiThu({ baiTestId, hocSinhId, onXong }: { baiTestId: string; hocSinhId: string; onXong: () => void }) {
  const [test, setTest] = useState<BaiTestCuaHS | null | 'loi'>(null)
  useEffect(() => {
    supabase.from('bai_test').select('*').eq('id', baiTestId).single()
      .then(({ data, error }) => setTest(error || !data ? 'loi' : ({ ...data, lop_ten: '', bai_lam: null, so_cau: data.so_cau } as BaiTestCuaHS)))
  }, [baiTestId])
  if (test === null) return <ManCho>Đang tải đề…</ManCho>
  if (test === 'loi') return <ManCho>Không mở được bài thi.</ManCho>
  return <LamET test={test} hocSinhId={hocSinhId} onXong={onXong} />
}

function fmtNgay(d: string): string { const [y, m, dd] = d.split('-'); return `${dd}/${m}/${y}` }
// Hạn nộp = timestamptz → hiển thị GIỜ VN (đừng để trình duyệt tự đoán múi giờ).
function fmtHan(iso: string): string {
  const vn = new Date(new Date(iso).getTime() + 7 * 3600000)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(vn.getUTCDate())}/${p(vn.getUTCMonth() + 1)} ${p(vn.getUTCHours())}:${p(vn.getUTCMinutes())}`
}
// Bỏ nhãn "A." / "B." đầu lựa chọn (kho lưu "B. nội dung"; phần tử [0] thường mất nhãn).
function stripLabel(s: string): string { return s.replace(/^\s*[A-F][.)]\s*/, '') }
// Ngày ngắn dd/mm cho "5 lần gần nhất" (giờ VN, không dùng toISOString() — CLAUDE.md §2 cấm).
function fmtShort(iso: string): string {
  const vn = new Date(new Date(iso).getTime() + 7 * 3600000)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(vn.getUTCDate())}/${p(vn.getUTCMonth() + 1)}`
}
