// Mock data cho shell view-first. KHÔNG phải schema thật — shape đặt để sau map sang DB.
import type { User, OpTask, DevTask, HocSinh, Notice, AdminLeaf, Vai, CoSo } from '../types'

// Lớp theo cơ sở (mock) — children tầng 2 của cây Tra cứu (Nhân sự)
export const classesOfCoSo: Record<CoSo, string[]> = {
  CS1: ['6A1', '7B1', '8A1'],
  CS2: ['9A2'],
}

// Loại việc theo vai → node tầng 1 trong nhóm "Tra cứu & sửa"
export const worktypesByVai: Partial<Record<Vai, { key: string; ten: string }[]>> = {
  TA: [{ key: 'cham_et', ten: 'Chấm ET' }, { key: 'cham_btvn', ten: 'Chấm BTVN' }],
  GV: [{ key: 'danh_gia', ten: 'Đánh giá buổi' }, { key: 'noi_dung', ten: 'Nội dung buổi' }],
  OPS: [{ key: 'diem_danh', ten: 'Điểm danh' }, { key: 'xep_bu', ten: 'Xếp bù' }],
}

// ── Nhân sự + role-assignment ────────────────────────────────────
// Orgchart: Founder(Thùy) → OpsLead(Quân) → OPS/TA/GV. 2 cơ sở. 1 người 2 role (Cường).
export const users: User[] = [
  { id: 'u_loc', ten: 'Lộc', roles: [
    { id: 'r_loc', vai: 'TA', coSo: 'CS1', lops: ['6A1', '7B1'], capTrenRoleId: 'r_quan' },
  ] },
  { id: 'u_hai', ten: 'Hải', roles: [
    { id: 'r_hai', vai: 'GV', coSo: 'CS1', lops: ['6A1'], capTrenRoleId: 'r_quan' },
  ] },
  { id: 'u_mai', ten: 'Mai', roles: [
    { id: 'r_mai', vai: 'OPS', coSo: 'CS1', lops: [], capTrenRoleId: 'r_quan' },
  ] },
  // Cường: 2 role + vượt cấp (GV bình thường nhưng kiêm AdminCoSo)
  { id: 'u_cuong', ten: 'Cường', roles: [
    { id: 'r_cuong_gv', vai: 'GV', coSo: 'CS1', lops: ['8A1'], capTrenRoleId: 'r_quan' },
    { id: 'r_cuong_admin', vai: 'AdminCoSo', coSo: 'CS1', lops: [], capTrenRoleId: 'r_founder' },
  ] },
  { id: 'u_uyen', ten: 'Uyên', roles: [
    { id: 'r_uyen', vai: 'TA', coSo: 'CS2', lops: ['9A2'], capTrenRoleId: 'r_quan' },
  ] },
  { id: 'u_quan', ten: 'Quân', roles: [
    { id: 'r_quan', vai: 'OpsLead', coSo: 'CS1', lops: [], capTrenRoleId: 'r_founder' },
  ] },
  { id: 'u_thuy', ten: 'Thùy', roles: [
    { id: 'r_founder', vai: 'Founder', coSo: 'CS1', lops: [], capTrenRoleId: null },
  ] },
]

// ── Việc vận hành (đủ states: mới / quá hạn / làm dở) ─────────────
export const opTasks: OpTask[] = [
  { id: 't1', vai: 'TA', coSo: 'CS1', lop: '6A1', loai: 'cham_et',  nhan: 'Chấm ET · 6A1 · buổi 18/06',   deadline: 'Hôm nay 21:00', trangThai: 'moi',     surface: 'sheet' },
  { id: 't2', vai: 'TA', coSo: 'CS1', lop: '7B1', loai: 'cham_btvn',nhan: 'Chấm BTVN · 7B1 · buổi 16/06',  deadline: 'Hôm qua 20:00', trangThai: 'qua_han', surface: 'sheet' },
  { id: 't3', vai: 'TA', coSo: 'CS1', lop: '6A1', loai: 'cham_et',  nhan: 'Chấm ET · 6A1 · buổi 15/06',   deadline: 'Hôm nay 18:00', trangThai: 'lam_do',  tienDo: { done: 8, total: 15 }, surface: 'sheet' },
  { id: 't4', vai: 'GV', coSo: 'CS1', lop: '6A1', loai: 'danh_gia', nhan: 'Đánh giá buổi · 6A1 · 18/06',   deadline: 'Hôm nay 22:00', trangThai: 'moi',     surface: 'popup' },
  { id: 't5', vai: 'OPS',coSo: 'CS1', lop: '6A1', loai: 'diem_danh',nhan: 'Điểm danh · 6A1 · 18/06',       deadline: 'Trong giờ học', trangThai: 'moi',     surface: 'sheet' },
  { id: 't6', vai: 'OPS',coSo: 'CS1', lop: '7B1', loai: 'xep_bu',   nhan: 'Xếp bù · 7B1 · HS nghỉ 16/06',  deadline: 'Hôm qua',       trangThai: 'qua_han', surface: 'popup' },
  { id: 't7', vai: 'TA', coSo: 'CS2', lop: '9A2', loai: 'cham_et',  nhan: 'Chấm ET · 9A2 · buổi 18/06',   deadline: 'Hôm nay 21:00', trangThai: 'moi',     surface: 'sheet' },
]

// ── Việc phát triển (đang làm / đã nộp) ──────────────────────────
export const devTasks: DevTask[] = [
  { id: 'd1', assigneeUserId: 'u_loc', tieuDe: 'Soạn 20 câu dạng "Tìm UCLN"',  moTa: 'Nhập kho khối 6',          deadline: '25/06', trangThai: 'dang_lam' },
  { id: 'd2', assigneeUserId: 'u_hai', tieuDe: 'Quay video chữa đề GK1',        moTa: 'Up lên kho tài liệu',      deadline: '22/06', trangThai: 'da_nop' },
  { id: 'd3', assigneeUserId: 'u_loc', tieuDe: 'Review bản đồ dạng Hình K8',    moTa: 'Đối chiếu với đề thi thử', deadline: '28/06', trangThai: 'dang_lam' },
]

// ── Lưới 15 HS (cho surface sheet) ───────────────────────────────
export const lopHocSinh: Record<string, HocSinh[]> = {
  '6A1': Array.from({ length: 15 }, (_, i) => ({ maHs: `HS${101 + i}`, ten: `Học sinh ${String(i + 1).padStart(2, '0')}` })),
}

// ── Notice trễ (route lên quản lý) ───────────────────────────────
export const notices: Notice[] = [
  { id: 'n1', noiDung: 'BTVN 7B1 (16/06) quá hạn chấm', toVai: 'OpsLead', coSo: 'CS1' },
  { id: 'n2', noiDung: 'Xếp bù 7B1 còn treo',           toVai: 'OpsLead', coSo: 'CS1' },
]

// ── Cây Admin (derive theo role) ─────────────────────────────────
// Nhóm tầng 1 = THEO TEAM (Thùy chốt 07-05): mai sau role cũng chia theo đây (role Học thuật → thấy
// nhóm Học thuật...). Đổi nhóm ở đây CHỈ là IA hiển thị — quyền THẬT vẫn cấp per-leaf ở Phân quyền.
export const adminLeaves: AdminLeaf[] = [
  // ── VẬN HÀNH: việc ops hàng ngày (điểm danh/HS/lớp/tuyển sinh/bổ trợ) ──
  { id: 'buoihoc',     nhom: 'Vận hành',  ten: 'Buổi học',                     founderOnly: false }, // điểm danh
  { id: 'hs',          nhom: 'Vận hành',  ten: 'Học sinh',                     founderOnly: false },
  { id: 'lop',         nhom: 'Vận hành',  ten: 'Lớp',                          founderOnly: false },
  { id: 'tuyensinh',   nhom: 'Vận hành',  ten: 'Tuyển sinh',                   founderOnly: false }, // quản lý LEVEL học sinh L5-L8, KHÔNG chứa hoạt động test
  // Bổ trợ (Thùy 24/09, spec-xep-bo-tro-chung.md §6): ĐÚNG 1 lá → BoTroHubScreen, thanh toggle 5 nút phía trên (Đuổi · Bù · Yếu ·
  // Lịch phòng · Lịch trực) — "1 click là chuyển", KHÔNG phải folder 5 lá con. 1 quyền 'botro' cho cả màn (quyền cũ botro_duoi/xep_by hết dùng).
  { id: 'botro',       nhom: 'Vận hành',  ten: 'Bổ trợ',                       founderOnly: false },
  // 03/12 (bổ trợ theo NGÀY, spec-bo-tro §0b.5): lá riêng — Tổng · Sau giờ (L1) · Yếu (L2–L4) · Dashboard; lá 'botro' còn Bù · Đuổi · Ôn thi · lịch.
  { id: 'ds_bo_tro',   nhom: 'Vận hành',  ten: 'Danh sách bổ trợ',             founderOnly: false },
  { id: 'bt_nhom_treo', nhom: 'Vận hành', ten: 'Bài tập bổ trợ', founderOnly: false }, // 04/12 spec-luyen-de: nhóm đang treo — trợ giảng xem lớp mình phụ trách (14/12: mọi lớp có bài tập, bỏ chữ "lớp luyện đề")
  // Vận hành Ops (BKDEMY_OPS_SPEC_DETAIL.md, 07-06): Report/Báo tan (Story 1+2) + Prep phòng (Story 3)
  // + Phân công ca trực (spine). ET (Story 4) GÁC LẠI, không có leaf ở đây.
  { id: 'ops_report',  nhom: 'Vận hành',  ten: 'Report & Báo tan',             founderOnly: false },
  { id: 'prep',        nhom: 'Vận hành',  ten: 'Chuẩn bị phòng',               founderOnly: false },
  { id: 'phong_hoc',   nhom: 'Vận hành',  ten: 'Quản lý phòng học',            founderOnly: false }, // lịch phòng gộp TKB+bổ trợ+phát sinh, chống trùng
  { id: 'phancong_ops',nhom: 'Vận hành',  ten: 'Phân công Ops',               founderOnly: false },
  // Test đầu vào (BKDEMY_TESTDAUVAO_SPEC_DETAIL.md, 07-07/08) — module RIÊNG, TÁCH khỏi `tuyensinh`
  // (Thùy 07-08: Tuyển sinh = quản lý level HS; test đầu vào = 4 story vận hành điểm danh→chấm→nhận
  // xét→trả bài). 1 leaf, 4 tab bên trong (Điểm danh/Đề/Chấm/Nhận xét) — TestDauVaoScreen.tsx.
  { id: 'test_dau_vao',nhom: 'Vận hành',  ten: 'Test đầu vào',                 founderOnly: false },
  // Tủ quà (Thùy 30/08): đổi quà thanh toán bằng xu + order đặt trước + kho. Màn ở APP OPS (tab Quà);
  // DB layer = mig 202608300908 (viết lại hệ qlht_* của Hải theo style ERP).
  // anMenu (Thùy 27/10): ERP không có màn Tủ quà ⇒ ẩn khỏi menu ERP, vẫn là 1 quyền ở Phân quyền để mở tab Quà trên app OPS.
  { id: 'tu_qua',      nhom: 'Vận hành',  ten: 'Tủ quà (đổi xu)',              founderOnly: false, anMenu: true },
  // Thùy 21/11: Bổ trợ sau giờ — CHỈ người có quyền này tích có mặt / vắng (TA chỉ ghi chú). Không có màn riêng ⇒ ẩn menu; nút nằm trong ca ở Bổ trợ › Sau giờ.
  { id: 'diem_danh_sau_gio', nhom: 'Vận hành', ten: 'Điểm danh Bổ trợ sau giờ', founderOnly: false, anMenu: true },
  // Sự kiện (spec-su-kien.md, Trung thu 26/09): check-in · vòng quay · hàng chờ phòng iPad · quầy quà. Cấp cho nhân sự trực.
  { id: 'su_kien',     nhom: 'Vận hành',  ten: 'Sự kiện',                      founderOnly: false },
  // Quy trình HS mới (Thùy 27/10): Ops tick checklist từng PH–HS mới; tab Checklist sửa các bước (mig 202610271810).
  { id: 'hs_moi',      nhom: 'Vận hành',  ten: 'Quy trình HS mới',             founderOnly: false },

  // ── GAMIFICATION: Elo/EXP, thành tích, level ──
  { id: 'diemso',      nhom: 'Gamification', ten: 'Điểm số (Elo/EXP)',        founderOnly: false },
  { id: 'thanhtich',   nhom: 'Gamification', ten: 'Thành tích',               founderOnly: false },
  { id: 'quanlylevel', nhom: 'Gamification', ten: 'Quản lý Level',            founderOnly: false },
  { id: 'chotxu',      nhom: 'Gamification', ten: 'Tổng kết xu',              founderOnly: true }, // Thùy 28/10: huỷ Chốt xu ⇒ dashboard xu toàn trung tâm (id giữ 'chotxu' vì quyền đã cấp theo id)
  { id: 'tinh_nang',   nhom: 'Gamification', ten: 'Mở tính năng app HS',      founderOnly: true }, // công tắc mở dần từng tính năng cho HS (Thùy 07/10) — DB chặn ghi bằng co_quyen_ghi('tinh_nang')
  { id: 'traogiai',    nhom: 'Gamification', ten: 'Trao giải',                founderOnly: false }, // thưởng tháng theo lớp (Xuất sắc/Tiến bộ/Chăm chỉ) — xem lib/traogiai.ts

  // ── HỌC THUẬT: kho + soạn tài liệu ──
  { id: 'bdkt',        nhom: 'Học thuật', ten: 'Bản đồ kiến thức (Kho)',      founderOnly: false },
  { id: 'cau_bao_loi', nhom: 'Học thuật', ten: 'Câu bị báo lỗi',               founderOnly: false }, // HS báo lỗi từng câu lúc luyện (⚑ Báo lỗi) — gom theo câu; đọc/ghi theo chức năng 'bdkt' (DB kiểm)
  { id: 'bdm',         nhom: 'Học thuật', ten: 'Bản đồ mới (soạn 4 tầng)',    founderOnly: false }, // nháp Đại — CEO soạn vỏ + khớp bản đồ cũ (spec-ban-do-4-tang.md)
  { id: 'sotay',       nhom: 'Học thuật', ten: 'Sổ tay công thức',            founderOnly: false }, // thẻ công thức app HS: sửa · duyệt · gắn hình (spec-so-tay-cong-thuc.md)
  { id: 'tl',          nhom: 'Học thuật', ten: 'Kho tài liệu',                founderOnly: false },
  { id: 'khodethi',    nhom: 'Học thuật', ten: 'Kho đề thi',                  founderOnly: false }, // Thùy 09/10: lá riêng (trước là tab trong Nhập kho) — lưu · sửa · duyệt · giao đề (KhoDeThi.tsx)
  { id: 'nhapkho',     nhom: 'Học thuật', ten: 'Nhập kho (từ tài liệu)',      founderOnly: false }, // ingest-first: bóc PDF → gán dạng → đẩy kho
  { id: 'lamtailieu',  nhom: 'Học thuật', ten: 'Làm tài liệu',                founderOnly: false }, // hub: giáo trình·ET·đề thi·bổ trợ

  // ── QUẢN LÝ CHẤT LƯỢNG: đo lường kết quả học tập (sẽ break ra nhiều nhánh ở đây) ──
  { id: 'ketqua',      nhom: 'Quản lý chất lượng', ten: 'Kết quả học tập',    founderOnly: false }, // mastery (HS × dạng) suy động
  { id: 'ho_so_hoc_tap', nhom: 'Quản lý chất lượng', ten: 'Hồ sơ học tập',   founderOnly: false }, // Thùy 02/12: tách khỏi Phòng trưởng khối — người làm học thuật xem hồ sơ từng em (HoSoHocTapScreen)
  { id: 'cham_mt',     nhom: 'Quản lý chất lượng', ten: 'Chấm MT - Khảo sát', founderOnly: false }, // Thùy 08/10: chấm từng câu MT 1 màn, điểm MT tự cộng (ChamMTScreen)
  { id: 'duyetcham',   nhom: 'Quản lý chất lượng', ten: 'Duyệt chấm online',  founderOnly: false }, // review trả-lời-ngắn: chấp nhận đáp án + backfill
  { id: 'duyetloigiai', nhom: 'Quản lý chất lượng', ten: 'Duyệt kho',         founderOnly: false }, // 27/08: gộp theo khối — Đại/KHTN/HGT/Hình có loi_giai do AI viết, chưa duyệt. Đổi tên 22/09: không chỉ duyệt lời giải AI, còn duyệt câu mới nhập kho (mọi nhánh, gồm Hình học)
  { id: 'db_hoctap',   nhom: 'Quản lý chất lượng', ten: 'Dashboard học tập',  founderOnly: false }, // phát hiện → đề xuất → NGƯỜI duyệt (spec-danhgia-hoctap)
  { id: 'db_cuoicap',  nhom: 'Quản lý chất lượng', ten: 'Đánh giá cuối cấp', founderOnly: false }, // Thùy 23/10: lớp 5T·9·12 đo theo LẦN + xu hướng (spec-danh-gia-cuoi-cap)
  { id: 'db_theodoi_app', nhom: 'Quản lý chất lượng', ten: 'Theo dõi bài tập app', founderOnly: false }, // ma trận ngày×HS: tự luyện+bổ trợ+retest (CEO 17/09)
  // 'botroyeu' (folder Bổ trợ yếu: Duyệt · Nội dung · Trạng thái ca · Đánh giá ca) — Thùy 24/09 chuyển TOÀN BỘ vào Vận hành › Bổ trợ › Yếu (toggle).
  { id: 'report_ph',   nhom: 'Quản lý chất lượng', ten: 'Report phụ huynh',   founderOnly: false }, // report tháng gửi PH: số liệu HS + nhận xét GV
  // Thùy 29/10 (spec-truong-khoi.md): 1 màn gom team · chức vụ · phạm vi của team QLCL; phân công ô = nguồn duy nhất, ghế trưởng khối tự sinh
  { id: 'qlcl_team',   nhom: 'Quản lý chất lượng', ten: 'Team Quản lý chất lượng', founderOnly: false },
  // Thùy 01/11 (spec-phong-truong-khoi.md): khu làm việc riêng của trưởng khối — phiên chat Claude · bản đồ · quản trị
  { id: 'phong_tk',    nhom: 'Quản lý chất lượng', ten: 'Phòng làm việc trưởng khối', founderOnly: false },

  // ── CORE TEAM: nhân sự/tổ chức/vận hành nội bộ ──
  { id: 'hocphi',      nhom: 'Core team', ten: 'Học phí',                     founderOnly: false },
  { id: 'ns',          nhom: 'Core team', ten: 'Nhân sự',                     founderOnly: false },
  { id: 'orgchart',    nhom: 'Core team', ten: 'Sơ đồ tổ chức',               founderOnly: true },
  { id: 'phancong',    nhom: 'Core team', ten: 'Phân công',                   founderOnly: false },
  { id: 'tkb',         nhom: 'Core team', ten: 'Thời khóa biểu',              founderOnly: false },
  { id: 'phanquyen',   nhom: 'Core team', ten: 'Phân quyền',                  founderOnly: true },
  { id: 'baoloi',      nhom: 'Core team', ten: 'Quản lý báo lỗi',             founderOnly: true },
  { id: 'giaoviec',    nhom: 'Core team', ten: 'Task phát triển',  founderOnly: false },
  { id: 'gay',         nhom: 'Core team', ten: 'Gậy của BK',                  founderOnly: false }, // hệ phạt: gậy tự động (chậm deadline ERP, máy đề xuất) + thủ công; công khai toàn công ty
  { id: 'thuchi',      nhom: 'Core team', ten: 'Thu chi',                      founderOnly: false }, // hoàn ứng chi tiêu NS: duyệt/ghi sổ/chốt kỳ gửi Ngân (PLAN-thu-chi.md, Thùy 09-02)
  { id: 'ta_cong_duyet', nhom: 'Core team', ten: 'Duyệt công trợ giảng',       founderOnly: false }, // spec-cham-cong-ta.md §5: duyệt lô · chốt giờ · thiếu công · nhập hộ — DB chặn bằng co_quyen_ghi('ta_cong_duyet')
  { id: 'ta_luong',    nhom: 'Core team', ten: 'Lương trợ giảng',               founderOnly: false }, // spec-cham-cong-ta.md §7: bảng lương tháng + bảng đơn giá có lịch sử — chỉ CEO + Core team (Thùy 14/10)


  // ── DASHBOARD: chỉ phục vụ CEO ra quyết định (analytics, không phải màn thao tác) ──
  { id: 'db_chatluong',nhom: 'Dashboard', ten: 'Chất lượng vận hành',         founderOnly: true },
  { id: 'db_phdangnhap',nhom: 'Dashboard', ten: 'Đăng nhập Phụ huynh',        founderOnly: true }, // bộ đo PH đã/chưa đăng nhập Cổng PH + reset MK (core team)
  { id: 'db_xemapp',   nhom: 'Dashboard', ten: 'Xem app phụ huynh',          founderOnly: true }, // chọn HS → nhúng app PH của em (chế độ xem admin) để kiểm tra
  { id: 'db_thongbao', nhom: 'Dashboard', ten: 'Thông báo phụ huynh',        founderOnly: true }, // soạn/sửa thông báo TT gửi PH (thay Zalo, phòng miss)
]
