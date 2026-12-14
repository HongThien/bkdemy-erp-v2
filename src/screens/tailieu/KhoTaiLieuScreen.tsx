// KHO TÀI LIỆU = bảng tổng MỌI tài liệu đã tạo trong hệ (giáo trình · ET · MT · chuyên đề…).
// Cột thông tin + nút IN (giáo trình→PrintView, ET→ETPrintView) + Nhân bản (tái sử dụng) + Xoá.
import { useEffect, useMemo, useRef, useState } from 'react'
import { listAllTaiLieu, listTaiLieuFacets, deleteTaiLieu, duplicateTaiLieu, updateTaiLieu, renumberBuoiLop, type TaiLieuKho } from '../../lib/tailieu'
import { phatHanhTest, PHAT_HANH_DUOC, type CheDoPhatHanh } from '../../lib/testonline'
import { listLinkGenJobs, SU_KIEN_JOB_MOI, type LinkGenJobRow } from '../../lib/linkgen'
import { listLop, type Lop } from '../../lib/nhansu'
import { useStore } from '../../store/useStore'
import { useMonScope } from '../../hooks/useMonScope'
// ⭐ Hình: liệt kê CHUNG bảng này (KHÔNG gộp bảng — Thùy chốt "2 giáo trình riêng") + in/xoá dịch đúng
// pipeline riêng của Hình (loadLuoi + resolveBanIn + HinhPrintView, khác hẳn PrintView id-based của Đại).
import {
  listAllBuoiHinh, listGtBai as listGtBaiHinh, saveBuoiSelectionPhan as saveBuoiSelectionPhanHinh,
  loadBuoiPicksPhan as loadBuoiPicksPhanHinh, xoaPhanBuoi as xoaPhanBuoiHinh,
  listHinhLinkGenJobs, enqueueHinhLinkGenJob, type HinhKhoRow, type CheDoHinh, type HinhLinkGenJob,
} from '../../lib/kho/hinhGiaoTrinh'
import { resolveBanIn as resolveBanInHinh, resolveEtBansHinh } from '../kho/hinh/GiaoTrinhScreen'
import { BuoiPickEditor as BuoiPickEditorHinh } from '../kho/hinh/SoanTaiLieu'
import { loadLuoi, type Luoi } from '../../lib/kho/hinh'
import HinhPrintView, { type BanIn as HinhBanIn, type HinhPerHS } from '../kho/hinh/HinhPrintView'
import type { PickItem } from '../../store/useStore'
import PrintView from './PrintView'
import ETPrintView from './ETPrintView'
import DeThiPrintView from './DeThiPrintView'
import MTPrintView from './MTPrintView'
import BTPrintView from './BTPrintView'
import KhoBoTroCa from './KhoBoTroCa'
import KhoBaiTapGiao from './KhoBaiTapGiao'
import TaiLieuBuilder from './TaiLieuBuilder'
import { ETEditor, type ETView } from './ETScreen'
import ETBdmEditor from './bdm/ETBdmEditor'
import BuilderBanDoMoi from './bdm/BuilderBanDoMoi'
import ChuyenDeHinhBuilder from './bdm/ChuyenDeHinhBuilder'
import ChuyenDeHinhPrintView from './bdm/ChuyenDeHinhPrintView'
import { DeThiEditor } from './DeThiScreen'
import { MTEditor } from './MTScreen'
import SearchSelect from '../../components/SearchSelect'
import BuoiNgaySelect from '../../components/BuoiNgaySelect'
import OnTapEditor from '../../components/OnTapEditor'
import { saveOnTapConfig, rebuildOnTapInDoc, btvnDaDong, type OnTapConfig } from '../../lib/ontap'

// Loại tài liệu có thể mở builder để sửa từ Kho. (mt_buoi = INSTANCE đã gán buổi — sửa nội dung
// phải qua master rồi gán lại, không sửa trực tiếp instance để tránh lệch với các lớp khác đã gán.)
// Đề thi KHÔNG sửa / nhân bản / xoá ở đây nữa (CEO 01/10): chỗ lưu + sửa đề là lá Kho đề thi (Học thuật, dưới Kho tài liệu — tách khỏi Nhập kho 09/10); Kho tài liệu chỉ để IN đề.
const EDITABLE = new Set(['et', 'giao_trinh', 'giao_trinh_buoi', 'btvn', 'mt', 'chuyen_de'])
const CHI_IN = new Set(['de_thi', 'so_tay'])   // Sổ tay bài tập: soạn ở lá Làm tài liệu › Sổ tay bài tập (spec-builder §7b)

type DaiRow = TaiLieuKho & { nguon: 'dai'; lop_id?: string | null; ngay?: string | null; nguon_id?: string | null; nguon_buoi?: string | null }
type Row = DaiRow | (HinhKhoRow & { nguon: 'hinh' })
// loai mà Hình CÓ THỂ tạo ra (chung vocabulary với Đại, xem HinhKhoRow.loai) — chọn tab loai khác thì
// Hình chắc chắn không khớp, khỏi tốn 1 lượt query (§"Kho tài liệu tải cực lâu" 09-10).
const LOAI_HINH_CO_THE = new Set(['giao_trinh_buoi', 'btvn', 'et'])
// "20 tài liệu gần nhất" (Thùy 09-10) — mỗi lượt "Tải thêm" nạp thêm PAGE dòng theo cursor created_at.
const PAGE = 20
// ⭐ 21/08: Hình dùng CHUNG các khoá 'giao_trinh'/'giao_trinh_buoi'/'btvn' với Đại (HinhKhoRow.loai) —
// để rơi vào ĐÚNG 1 tab lọc thay vì tự đẻ nhãn "Giáo trình Hình" riêng (Thùy: "vẫn thấy Hình riêng
// không chung ở tab Tất cả"). KHÔNG còn 'hinh_giao_trinh*' — cột "Loại" tự nhiên đọc đúng nhãn Đại.
const LOAI_TEN: Record<string, string> = { giao_trinh: 'Giáo trình gốc', giao_trinh_buoi: 'Giáo trình buổi', btvn: 'BTVN', et: 'ET', de_thi: 'Đề thi', bo_tro: 'Bài tập bổ trợ cá nhân', mt: 'MT gốc', mt_buoi: 'MT buổi', de_test_dau_vao: 'Đề test đầu vào', chuyen_de: 'Chuyên đề', so_tay: 'Sổ tay bài tập' }
// ⭐ TAB NHÓM (Thùy 14/12: "đừng để tab Tất cả lẫn lộn") — thay "Tất cả" + một tab cho từng loại. Mỗi tab = một NHÓM loại đi cùng nhau:
//   buoi   — Giáo trình buổi · BTVN · ET: ba thứ cùng đi theo buổi học (+ giáo trình gốc mà buổi lấy từ đó)
//   mt     — MT gốc + MT đã gán buổi           · dau_vao — đề test đầu vào
//   bt_ca  — phiếu của CA BỔ TRỢ xếp ca (L1–L4): không nằm ở tai_lieu ⇒ màn riêng KhoBoTroCa, xem theo ngày
//   bt_cn  — bài tập bổ trợ CÁ NHÂN (giao thêm cho từng em, không tính bổ trợ yếu), hai nguồn — chọn bằng chip ở hàng 2:
//            "Giao theo nhóm" (mặc định) = các lần giao ở Hồ sơ học tập, không nằm ở tai_lieu ⇒ màn riêng KhoBaiTapGiao (14/12 bước 3)
//            "Soạn tay" = tai_lieu loai='bo_tro' (bài soạn riêng cho từng em bằng builder)
//   khac   — chuyên đề · sổ tay bài tập
// Loại mới thêm vào tai_lieu mà chưa có trong nhóm nào ⇒ KHÔNG hiện ở tab nào: thêm vào đúng nhóm ở đây.
type NhomKho = 'buoi' | 'mt' | 'dau_vao' | 'bt_ca' | 'bt_cn' | 'khac'
const NHOM: { k: NhomKho; ten: string; loai: string[]; mo_ta: string }[] = [
  { k: 'buoi', ten: 'Theo buổi học', loai: ['giao_trinh_buoi', 'btvn', 'et', 'giao_trinh'], mo_ta: 'Giáo trình · BTVN · ET — ba thứ đi cùng nhau theo từng buổi học' },
  { k: 'mt', ten: 'MT', loai: ['mt', 'mt_buoi'], mo_ta: 'MT gốc và MT đã gán vào buổi' },
  { k: 'dau_vao', ten: 'Đề test đầu vào', loai: ['de_test_dau_vao'], mo_ta: 'Đề dùng cho ca test đầu vào' },
  { k: 'bt_ca', ten: 'Bổ trợ (L1–L4)', loai: [], mo_ta: 'Phiếu luyện + phiếu test của các ca bổ trợ xếp ca — xem theo ngày' },
  { k: 'bt_cn', ten: 'Bài tập bổ trợ cá nhân', loai: ['bo_tro'], mo_ta: 'Bài giao thêm cho từng em — không tính bổ trợ yếu' },
  { k: 'khac', ten: 'Khác', loai: ['chuyen_de', 'so_tay'], mo_ta: 'Chuyên đề · Sổ tay bài tập' },
]
const nhomCua = (k: NhomKho) => NHOM.find((x) => x.k === k)!
const loaiTen = (l: string) => LOAI_TEN[l] ?? l
// Chuyên đề nhánh Hình in bằng màn riêng (bài Hình–Luyện, không phải câu) — Thùy 21/10
const loaiIn = (r: { loai: string; nhanh?: string | null }) => (r.loai === 'chuyen_de' && r.nhanh === 'hinh' ? 'chuyen_de_hinh' : r.loai)
const fmt = (iso?: string | null) => (iso ? new Date(iso).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '—')

export default function KhoTaiLieuScreen() {
  // ⭐ 09-10 (Thùy: "Kho tài liệu cũng ko tải hết nữa, tải 20 tài liệu gần nhất thôi — rất nhiều builder
  // dùng trang trực tiếp") — Đại + Hình giữ 2 mảng RIÊNG (mỗi nguồn 1 cursor created_at của riêng nó),
  // merge+sort CHỈ để RENDER (useMemo `rows` dưới). Trước đây `fetchAllRows` tải TOÀN BỘ 2 bảng mỗi lần
  // mở màn — không limit/offset, không lọc server-side dù UI có sẵn tab Loại/Môn + ô tìm.
  const [daiRows, setDaiRows] = useState<DaiRow[]>([])
  const [hinhRows, setHinhRows] = useState<(HinhKhoRow & { nguon: 'hinh' })[]>([])
  const [hasMoreDai, setHasMoreDai] = useState(false)
  const [hasMoreHinh, setHasMoreHinh] = useState(false)
  const [facets, setFacets] = useState<{ loai: string; mon: string }[]>([]) // cho tab Loại/Môn — DISTINCT toàn bảng ở Postgres (fn_tai_lieu_facets), KHÔNG suy từ trang đang tải (sẽ rụng dần theo trang)
  const [lops, setLops] = useState<Lop[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [q, setQ] = useState('')
  const [qLive, setQLive] = useState('') // ô nhập gõ tự do; debounce 300ms mới thật sự query (đỡ gõ 1 chữ = 1 query)
  useEffect(() => { const t = setTimeout(() => setQ(qLive), 300); return () => clearTimeout(t) }, [qLive])
  const [nhom, setNhom] = useState<NhomKho>('buoi')
  const [loai, setLoai] = useState<string>('__all__')   // lọc CON trong nhóm đang mở ('__all__' = cả nhóm)
  const doiNhom = (k: NhomKho) => { setNhom(k); setLoai('__all__') }
  // Loại gửi xuống query: một loại (đang lọc con) hoặc cả nhóm.
  const loaiLoc: string | string[] = loai !== '__all__' ? loai : nhomCua(nhom).loai
  const [btCn, setBtCn] = useState<'giao' | 'soan'>('giao')   // tab Bài tập bổ trợ cá nhân: nguồn đang xem
  const laBtGiao = nhom === 'bt_cn' && btCn === 'giao'
  const laBtCa = nhom === 'bt_ca' || laBtGiao   // nguồn khác hẳn (KhoBoTroCa · KhoBaiTapGiao) ⇒ không tải tai_lieu
  const [monF, setMonF] = useState<string>('__all__')
  const { allowedMons: myMons, isAll: laAdmin } = useMonScope()
  // Tham số `mon` đẩy server-side: tab đang chọn 1 môn cụ thể → đúng môn đó; "Mọi môn" → theo RBAC
  // (admin/Ops = không lọc, staff = ĐÚNG tập môn được phân — trước đây lọc SAU KHI tải hết, giờ đẩy
  // xuống query luôn, staff không còn kéo về dữ liệu môn mình không được xem nữa).
  const monParam = monF !== '__all__' ? monF : (laAdmin ? undefined : myMons)
  const hinhKhopMon = monF === '__all__' ? (laAdmin || myMons.includes('Toán')) : monF === 'Toán'
  const hinhKhopLoai = nhom === 'buoi' && (loai === '__all__' || LOAI_HINH_CO_THE.has(loai))
  const canHinh = hinhKhopMon && hinhKhopLoai
  // Trạng thái gen-link ĐỜI 2: đọc từ bảng `linkgen_jobs` (worker server xử lý — xem lib/linkgen.ts),
  // KHÔNG còn từ store client. Poll nhẹ khi đang mở màn để nhãn "⏳ đang tạo…" tự đổi thành link.
  const [linkJobs, setLinkJobs] = useState<LinkGenJobRow[]>([])
  const [hinhLinkJobs, setHinhLinkJobs] = useState<HinhLinkGenJob[]>([])
  const [print, setPrint] = useState<{ id: string; loai: string } | null>(null)
  const [dlDoc, setDlDoc] = useState<{ id: string; loai: string } | null>(null)
  const [editEt, setEditEt] = useState<ETView | null>(null) // sửa ET tại chỗ (mở ETEditor)
  const [editGt, setEditGt] = useState<string | null>(null) // sửa giáo trình/BTVN (mở TaiLieuBuilder)
  const [editBdm, setEditBdm] = useState<{ id: string; chuyenDe: boolean; hinh?: boolean } | null>(null) // giáo trình / chuyên đề BẢN ĐỒ MỚI (BuilderBanDoMoi)
  const [editDeThi, setEditDeThi] = useState<string | null>(null) // sửa đề thi (mở DeThiEditor)
  const [editMT, setEditMT] = useState<string | null>(null) // sửa MT master (mở MTEditor)
  const [editOnTap, setEditOnTap] = useState<DaiRow | null>(null) // sửa ôn tập (modal nhỏ, spec-btvn-ontap.md §8)
  const [phBusy, setPhBusy] = useState<string | null>(null) // id doc đang phát hành
  const [phRes, setPhRes] = useState<{ ok: boolean; msg: string; skipped?: { ma_cau: string; warn: string }[] } | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null) // feedback "✓ Đã copy" thoáng qua, không alert()
  async function copyLink(url: string, id: string) {
    await navigator.clipboard.writeText(url)
    setCopiedId(id)
    setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 2000)
  }
  const lopTen = (id?: string | null) => lops.find((l) => l.id === id)?.ten_lop ?? '?'

  // ⭐ Bài trên lớp (giáo trình buổi) có 2 CHẾ ĐỘ phát hành — chọn NGAY TẠI ĐÂY lúc bấm 📱 (CEO 02/10): từng phần (buổi học) /
  // toàn bộ (luyện tập). BTVN · ET không có khái niệm mở dần ⇒ bấm là phát hành cả bài như cũ.
  const [phChon, setPhChon] = useState<DaiRow | null>(null)
  async function phatHanh(r: DaiRow, cheDo?: CheDoPhatHanh) {
    setPhChon(null)
    setPhBusy(r.id)
    try {
      const kq = await phatHanhTest(r.id, null, { cheDo })
      // Hạn nộp tự tính theo loại (mig 202608171359). Không tính được thì PHẢI nói ra —
      // im lặng nghĩa là bài mở vĩnh viễn mà không ai biết (đúng bug 32 test cũ của tháng 7).
      const han = kq.baiTest.deadline
        ? ` Hạn nộp: ${new Date(kq.baiTest.deadline).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}.`
        : ''
      const cach = r.loai !== 'giao_trinh_buoi' ? `Đã phát hành ${kq.added} câu cho học sinh làm online.`
        : cheDo === 'toan_bo' ? `Đã phát hành TOÀN BỘ ${kq.added} câu — học sinh thấy cả bài ngay.`
        : `Đã phát hành TỪNG PHẦN (${kq.added} câu): phần đầu đang mở, mở phần kế ở tab Live của buổi.`
      setPhRes({ ok: true, msg: `${cach}${han}${kq.canhBao ? ` ⚠ ${kq.canhBao}` : ''}`, skipped: kq.skipped })
    } catch (e: any) {
      setPhRes({ ok: false, msg: e?.message ?? String(e) })
    } finally { setPhBusy(null) }
  }

  // Cursor RAW (created_at của dòng CUỐI batch vừa fetch, TRƯỚC khi lọc loai/search phía dưới) — dùng
  // ref vì chỉ "Tải thêm" đọc, không cần render lại khi đổi. Lọc theo loai SAU khi fetch (client, trên
  // 1 trang nhỏ ~20 buổi) vì `listAllBuoiHinh` chưa nhận tham số loai — buổi Hình có thể sinh NHIỀU dòng
  // hiển thị (lop/nha/et) nên cursor phải theo BUỔI thật, không theo dòng đã lọc (lọc hết dòng của 1
  // trang vẫn phải trỏ đúng buổi kế tiếp, không thì "Tải thêm" lặp lại đúng trang cũ, đứng yên mãi).
  const daiCursor = useRef<string | undefined>(undefined)
  const hinhCursor = useRef<string | undefined>(undefined)
  const mapHinh = (h: HinhKhoRow[]): (HinhKhoRow & { nguon: 'hinh' })[] => {
    let out = h.map((r) => ({ ...r, nguon: 'hinh' as const }))
    if (loai !== '__all__') out = out.filter((r) => r.loai === loai)
    if (q.trim()) out = out.filter((r) => r.ten.toLowerCase().includes(q.trim().toLowerCase()))
    return out
  }
  // Trang ĐẦU (mở màn / đổi tab Loại-Môn / gõ tìm) — reset cursor, tải lại từ đầu.
  async function fetchFirstPage(): Promise<{ dai: DaiRow[]; hinh: (HinhKhoRow & { nguon: 'hinh' })[] }> {
    const isSearch = !!q.trim()
    if (laBtCa) { daiCursor.current = undefined; hinhCursor.current = undefined; setHasMoreDai(false); setHasMoreHinh(false); return { dai: [], hinh: [] } }
    const [d, h] = await Promise.all([
      listAllTaiLieu(monParam, { loai: loaiLoc, search: q || undefined }),
      canHinh ? listAllBuoiHinh({ unbounded: isSearch }) : Promise.resolve([] as HinhKhoRow[]),
    ])
    daiCursor.current = d.length ? d[d.length - 1].created_at : undefined
    hinhCursor.current = h.length ? h[h.length - 1].created_at : undefined
    setHasMoreDai(!isSearch && d.length === PAGE)
    setHasMoreHinh(!isSearch && canHinh && h.length === PAGE)
    return { dai: d.map((r) => ({ ...r, nguon: 'dai' as const })), hinh: mapHinh(h) }
  }
  async function reload() {
    setLoading(true)
    try {
      const [{ dai, hinh }, l, fc] = await Promise.all([fetchFirstPage(), listLop(), listTaiLieuFacets()])
      setDaiRows(dai); setHinhRows(hinh); setLops(l); setFacets(fc.filter((f) => f.loai !== 'de_thi'))
    } finally { setLoading(false) }
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { reload() }, [monParam, nhom, loai, laBtCa, laBtCa ? '' : q])   // tab ca bổ trợ tự lọc ô tìm ở client, không tải lại

  // "Tải thêm" — nạp tiếp PAGE dòng theo cursor, nối vào cuối (không tải lại từ đầu). Không cho gọi khi
  // đang search (search đã quét rộng 1 lượt, xem PAGE_SEARCH ở lib/tailieu.ts).
  async function loadMore() {
    if (loadingMore || q.trim()) return
    setLoadingMore(true)
    try {
      const [d, h] = await Promise.all([
        hasMoreDai ? listAllTaiLieu(monParam, { loai: loaiLoc, before: daiCursor.current }) : Promise.resolve([] as TaiLieuKho[]),
        hasMoreHinh && canHinh ? listAllBuoiHinh({ before: hinhCursor.current }) : Promise.resolve([] as HinhKhoRow[]),
      ])
      if (d.length) { daiCursor.current = d[d.length - 1].created_at; setDaiRows((prev) => [...prev, ...d.map((r) => ({ ...r, nguon: 'dai' as const }))]) }
      if (h.length) { hinhCursor.current = h[h.length - 1].created_at; setHinhRows((prev) => [...prev, ...mapHinh(h)]) }
      setHasMoreDai(hasMoreDai && d.length === PAGE)
      setHasMoreHinh(hasMoreHinh && canHinh && h.length === PAGE)
    } finally { setLoadingMore(false) }
  }

  // In 1 phiếu Hình — mọi dòng ở Kho đều ĐÃ GÁN LỚP (xem listAllBuoiHinh), in đúng phan của chính dòng
  // đó. Cần loadLuoi(khoi) trước (Hình không id-based như Đại).
  const [hinhBan, setHinhBan] = useState<HinhBanIn | null>(null)
  // ⭐ 23/08 — ET (khác lop/nha): không phải 1 phiếu, mà 3 "mã đề" bản trống (khuôn Đại: Copy link ET
  // luôn là bản trống, không theo HS cụ thể — xem resolveEtBansHinh). Tái dùng CƠ CHẾ perHS sẵn có của
  // HinhPrintView (hoTen rỗng) thay vì thêm chế độ render mới.
  const [hinhBanPerHS, setHinhBanPerHS] = useState<HinhPerHS[] | undefined>(undefined)
  async function inHinh(r: HinhKhoRow, phan: 'lop' | 'nha' | 'et') {
    try {
      const L = await loadLuoi(r.khoi)
      if (phan === 'et') {
        const { ban, perHS } = await resolveEtBansHinh(L, r.buoiId, lopTen(r.lop_id), r.ngay ? r.ngay.split('-').reverse().join('/') : '')
        setHinhBan(ban); setHinhBanPerHS(perHS)
      } else {
        setHinhBan(await resolveBanInHinh(L, r.ten, await listGtBaiHinh(r.buoiId), phan)); setHinhBanPerHS(undefined)
      }
    } catch (e: any) { alert(e.message ?? String(e)) }
  }
  // "🖨 In nhanh" Hình — khuôn `dlDoc` của Đại: mở HinhPrintView ở chế độ headless (dựng xong TỰ mở hộp
  // thoại in native, không preview). Cần resolveBanIn giống inHinh, chỉ khác nơi render (headless không preview).
  const [hinhDl, setHinhDl] = useState<HinhBanIn | null>(null)
  const [hinhDlPerHS, setHinhDlPerHS] = useState<HinhPerHS[] | undefined>(undefined)
  async function inNhanhHinh(r: HinhKhoRow, phan: 'lop' | 'nha' | 'et') {
    try {
      const L = await loadLuoi(r.khoi)
      if (phan === 'et') {
        const { ban, perHS } = await resolveEtBansHinh(L, r.buoiId, lopTen(r.lop_id), r.ngay ? r.ngay.split('-').reverse().join('/') : '')
        setHinhDl(ban); setHinhDlPerHS(perHS)
      } else {
        setHinhDl(await resolveBanInHinh(L, r.ten, await listGtBaiHinh(r.buoiId), phan)); setHinhDlPerHS(undefined)
      }
    } catch (e: any) { alert(e.message ?? String(e)) }
  }
  // "✎ Sửa" Hình — mở modal HinhSuaModal (scoped theo r.phan). Dòng ET: KHÔNG có nội dung phù hợp
  // BuoiPickEditor (mã đề/roster) — mở thẳng ETEditor (presetHinh).
  const [hinhSua, setHinhSua] = useState<HinhKhoRow | null>(null)
  const [editEtHinh, setEditEtHinh] = useState<{ lopId: string; ngay: string } | null>(null)
  // Xoá: chỉ xoá ĐÚNG PHAN của dòng này — KHÔNG đụng phan còn lại (2 dòng CHIA SẺ 1 hinh_gt_buoi thật,
  // xoá cả buổi ngay sẽ mất luôn phan kia — sai). ⭐ 25/08 (Thùy: "gán nhầm buổi hình, xoá tài liệu ở kho
  // vẫn ko gán lại được") — nhưng NẾU xoá xong buổi hết sạch mọi phan, phải dọn LUÔN cả hàng
  // hinh_gt_buoi (xoaPhanBuoi), không để hàng rỗng đứng lại chiếm (lớp,ngày) — hàng rỗng vẫn tính "đã
  // gán" nên gán lại giáo trình ĐÚNG cho đúng ngày đó bị né sang ngày khác.
  async function xoaHinh(r: HinhKhoRow) {
    if (!confirm(`Xoá "${r.ten}"?`)) return
    await xoaPhanBuoiHinh(r.buoiId, r.phan, r.lop_id)
    reload()
  }

  // Đọc bảng jobs khi màn đang mở — job chạy ở SERVER, màn này không có cách nào khác biết nó
  // xong lúc nào. Khi số job đang-chờ GIẢM (có job vừa xong) → tải lại danh sách NGẦM (không setLoading,
  // job xong lặng lẽ giữa lúc Thùy đang lướt bảng, không được xoá bảng ra "Đang tải…") để dòng đó hiện
  // "🔗 Copy link" ngay, không cần F5.
  // ⭐ 11/11 (audit timeout: poll 8 s liên tục = 54k lượt): CÓ job đang chờ ⇒ 10 s/lần; không còn job ⇒ 5 phút/lần;
  // tab ẩn ⇒ không đọc; quay lại tab hoặc vừa xếp job mới (sự kiện SU_KIEN_JOB_MOI) ⇒ đọc ngay.
  const prevPendingRef = useRef(0)
  useEffect(() => {
    let stop = false
    let hen: ReturnType<typeof setTimeout> | null = null
    const henLai = (ms: number) => { if (hen) clearTimeout(hen); if (!stop) hen = setTimeout(tick, ms) }
    const tick = async () => {
      if (document.hidden) { henLai(5 * 60000); return }
      let pending = 0
      try {
        // ⭐ 22/08: poll CẢ hinh_linkgen_jobs — cùng cơ chế "pending giảm → tải lại ngầm" của Đại, gộp
        // đếm chung 1 counter (chỉ cần biết "có job vừa xong" để refetch, không cần tách theo nguồn).
        const [jobs, hinhJobs] = await Promise.all([listLinkGenJobs(), listHinhLinkGenJobs()])
        if (stop) return
        setLinkJobs(jobs); setHinhLinkJobs(hinhJobs)
        pending = jobs.filter((j) => j.status === 'pending' || j.status === 'processing').length
          + hinhJobs.filter((j) => j.status === 'pending' || j.status === 'processing').length
        // Refresh ngầm = tải lại TRANG ĐẦU (không đụng `loading`/cursor "Tải thêm" đang có) — job xong
        // luôn rơi vào trang gần nhất (docs vừa sửa/tạo), đủ để dòng đó hiện link ngay không cần F5.
        if (pending < prevPendingRef.current) fetchFirstPage().then(({ dai, hinh }) => { if (!stop) { setDaiRows(dai); setHinhRows(hinh) } }).catch(() => {})
        prevPendingRef.current = pending
      } catch { /* mạng chớp — lượt poll sau tự bù */ }
      henLai(pending > 0 ? 10000 : 5 * 60000)
    }
    const docNgay = () => { if (!document.hidden) henLai(1500) }   // gộp nhiều sự kiện liền nhau thành 1 lượt đọc
    tick()
    window.addEventListener(SU_KIEN_JOB_MOI, docNgay)
    document.addEventListener('visibilitychange', docNgay)
    return () => {
      stop = true; if (hen) clearTimeout(hen)
      window.removeEventListener(SU_KIEN_JOB_MOI, docNgay)
      document.removeEventListener('visibilitychange', docNgay)
    }
  }, [])

  // ⭐ 07-12 — link PDF giờ gen TỰ ĐỘNG ngay lúc tài liệu tạo/sửa xong (`enqueueLinkGen`, hàng đợi TOÀN
  // CỤC xử lý bởi `LinkGenWorker` mount ở App.tsx — xem store `linkGenQueue`). Màn này KHÔNG còn tự
  // dựng/upload gì nữa — nút chỉ COPY link đã có sẵn, không click-để-chờ trong bất kỳ trường hợp nào
  // (Thùy 07-12: "T ko muốn hiện lấy link... người dùng chỉ click vào link để copy thôi, KO chờ đợi").
  function layLink(r: DaiRow) {
    if (r.file_url) copyLink(r.file_url, r.id)
  }

  // Scope④ MÔN (useMonScope): admin/Ops/Media/Marketing thấy tất (liên-môn theo BIÊN CHẾ TEAM); GV/Học-
  // thuật/TG chỉ tài liệu môn mình — STRICT (chưa gán môn nào = KHÔNG thấy môn nào). Trước đây suy cross-
  // môn từ "myMons rỗng" là BUG: đúng cho Media/Marketing (họ vốn không gán môn) nhưng SAI cho ai khác lỡ
  // chưa được gán môn (leak thấy hết thay vì thấy rỗng) — giờ cross-môn suy từ TEAM, không suy từ rỗng.
  // rows đã lọc mon/loai/search SERVER-SIDE (dai) hoặc ngay-lúc-fetch (hinh, xem mapHinh) — chỉ còn GỘP
  // 2 nguồn + sort lại theo created_at (mẫu cũ 21/08 vẫn đúng: nối 2 mảng KHÔNG sort lại là Hình mới
  // nhất bị chôn dưới Đại cũ hơn).
  const shown = useMemo(() => [...daiRows, ...hinhRows].sort((a, b) => (b.created_at ?? '').localeCompare(a.created_at ?? '')), [daiRows, hinhRows])
  // Tab Loại/Môn — facet DISTINCT toàn bảng (fn_tai_lieu_facets), lọc theo RBAC môn rồi mới hiện, KHÔNG
  // còn suy từ trang đang tải (sẽ rụng tab dần theo trang — đúng bug phải tránh khi thêm phân trang).
  const facetsRbac = useMemo(() => laAdmin ? facets : facets.filter((f) => myMons.includes(f.mon)), [facets, laAdmin, myMons])
  const monsCo = useMemo(() => [...new Set(facetsRbac.map((f) => f.mon).filter(Boolean))].sort(), [facetsRbac])

  // Nhân bản = MỘT LƯỢT GÁN (Thùy 07-12: "phải được coi như 1 lần gán... như gán ET bình thường, khác
  // cái là có nội dung sẵn") — KHÔNG còn prompt() tên tự do + lop_id/ngay null. Mở modal bắt buộc chọn
  // Lớp + Ngày buổi học (đúng component BuoiNgaySelect/SearchSelect ETEditor dùng), tên tự sinh theo
  // lớp+ngày (giống ET/BTVN), không cho gõ tay tránh lệch quy ước đặt tên giữa các loại tài liệu.
  const [dup, setDup] = useState<Row | null>(null)
  const [dupLop, setDupLop] = useState<string | null>(null)
  const [dupNgay, setDupNgay] = useState('')
  const [dupErr, setDupErr] = useState<string | null>(null)
  const [dupBusy, setDupBusy] = useState(false)
  function nhanBan(r: Row) { setDup(r); setDupLop(r.lop_id ?? null); setDupNgay(''); setDupErr(null) }
  async function xacNhanNhanBan() {
    if (!dup) return
    const l = lops.find((x) => x.id === dupLop)
    if (!l) { setDupErr('Chọn lớp.'); return }
    if (!dupNgay) { setDupErr('Chọn ngày buổi học.'); return }
    setDupBusy(true); setDupErr(null)
    try {
      // Tên gốc CÓ THỂ đã sẵn gắn lớp+ngày cũ trong chuỗi (vd "ET 5T1 · 12/07/2026", do ETEditor/TrichPanel
      // tự đặt) — nếu nối thêm mù quáng sẽ ra tên lặp ("...5T1 · 12/07/2026 · 5T1 · 19/07/2026"). Thay THẾ
      // đúng lớp/ngày CŨ bằng MỚI nếu tìm thấy trong tên; chỉ nối thêm khi tên gốc là MẪU (chưa gắn buổi).
      const ngayVN = dupNgay.split('-').reverse().join('/')
      const oldLop = dup.lop_id ? lopTen(dup.lop_id) : null
      const oldNgayVN = dup.ngay ? dup.ngay.split('-').reverse().join('/') : null
      let ten = dup.ten
      if (oldLop) ten = ten.split(oldLop).join(l.ten_lop)
      if (oldNgayVN) ten = ten.split(oldNgayVN).join(ngayVN)
      if (!oldLop || !oldNgayVN) ten = `${ten} · ${l.ten_lop} · ${ngayVN}`
      const created = await duplicateTaiLieu(dup.id, { ten, lop_id: l.id, ngay: dupNgay })
      // ⭐ 07-12: bản sao ĐỦ NỘI DUNG ngay (copy từ nguồn) — enqueue link luôn, không đợi bấm.
      useStore.getState().enqueueLinkGen(created.id, created.loai)
      // ⭐ 07-24: bản sao GT/BTVN gắn lớp = thêm 1 buổi vào bộ giáo trình của lớp → đánh số lại cả lớp
      // (tên + tiêu đề buổi mang số CỦA LỚP, kể cả bản sao vừa tạo — nó đang mang tên chép từ nguồn).
      if (['giao_trinh_buoi', 'btvn'].includes(created.loai)) {
        for (const d of await renumberBuoiLop(l.id)) useStore.getState().enqueueLinkGen(d.id, d.loai)
      }
      setDup(null)
      reload()
    } catch (e: any) { setDupErr(e.message ?? String(e)) } finally { setDupBusy(false) }
  }
  function sua(r: DaiRow) {
    if (r.loai === 'et') setEditEt({ ...(r as any), ten_lop: lopTen(r.lop_id) })
    else if (r.loai === 'de_thi') setEditDeThi(r.id)
    else if (r.loai === 'mt') setEditMT(r.id)
    // giáo trình / chuyên đề bản đồ mới mở builder MỚI (trước 21/10 rơi vào TaiLieuBuilder cũ — sai builder)
    else if (r.ban_do === 'moi' && (r.loai === 'giao_trinh' || r.loai === 'chuyen_de')) setEditBdm({ id: r.id, chuyenDe: r.loai === 'chuyen_de', hinh: r.nhanh === 'hinh' })
    else setEditGt(r.id)
  }
  // Đổi TÊN FILE ngay tại kho (= tai_lieu.ten, cột hiển thị) — khỏi vào builder (builder có ô tên buổi riêng dễ nhầm).
  // Tên cũng in RA TRÊN trang (tiêu đề + header/footer) → đổi tên = đổi nội dung PDF → phải làm mới link.
  async function doiTen(r: DaiRow) {
    const ten = prompt('Đổi tên tài liệu (tên hiển thị trong kho):', r.ten)?.trim()
    if (!ten || ten === r.ten) return
    await updateTaiLieu(r.id, { ten })
    reload()
    // Tên in RA TRÊN trang (tiêu đề + header/footer) → đổi tên = đổi nội dung PDF → link cũ lỗi thời.
    useStore.getState().enqueueLinkGen(r.id, r.loai)
  }

  // Sửa tại chỗ: mở builder full-screen. Link PDF tự làm mới NGAY TRONG chính editor lúc đóng (nút
  // "← ..."/"← Kho tài liệu" của mỗi editor tự enqueueLinkGen trước khi gọi onClose) — không cần lặp
  // lại ở đây nữa (07-12, dọn theo pivot gen-tại-lúc-sửa).
  // ET bản đồ mới (ban_do='moi') mở bằng màn RIÊNG (bdm/ETBdmEditor) — ET cũ mở ETEditor như trước (Thùy 20/10: tách hẳn 2 bản).
  if (editEt) return editEt.ban_do === 'moi'
    ? <ETBdmEditor et={editEt} onClose={() => { setEditEt(null); reload() }} />
    : <ETEditor et={editEt} onClose={() => { setEditEt(null); reload() }} />
  if (editEtHinh) return <ETEditor presetHinh={editEtHinh} onClose={() => { setEditEtHinh(null); reload() }} />
  if (editBdm && editBdm.hinh) return <ChuyenDeHinhBuilder id={editBdm.id} onClose={() => { setEditBdm(null); reload() }} />
  if (editBdm) return <BuilderBanDoMoi id={editBdm.id} laChuyenDe={editBdm.chuyenDe} onClose={() => { setEditBdm(null); reload() }} />
  if (editGt) return <TaiLieuBuilder id={editGt} onClose={() => { setEditGt(null); reload() }} />
  if (editDeThi) return <DeThiEditor id={editDeThi} onClose={() => { setEditDeThi(null); reload() }} />
  if (editMT) return <MTEditor key={editMT} id={editMT} onClose={() => { setEditMT(null); reload() }} onMo={setEditMT} />

  const tab = (on: boolean) => `h-7 rounded-md px-3 text-xs font-semibold transition ${on ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:bg-white'}`
  const chip = (on: boolean) => `h-6 rounded-full border px-2.5 text-[11px] font-medium transition ${on ? 'border-indigo-200 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-500 hover:border-indigo-200'}`
  return (
    <div className="flex h-full flex-col bg-[#fafafb]">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-6 py-2.5">
        <span className="mr-2 text-sm font-semibold text-slate-900">Kho tài liệu</span>
        {monsCo.length > 1 && (
          <div className="mr-1 flex gap-0.5 rounded-lg bg-violet-50 p-0.5">
            <button onClick={() => setMonF('__all__')} className={`h-6 rounded-md px-2.5 text-xs font-semibold transition ${monF === '__all__' ? 'bg-violet-600 text-white shadow-sm' : 'text-violet-600 hover:bg-violet-100'}`}>Mọi môn</button>
            {monsCo.map((m) => <button key={m} onClick={() => setMonF(m)} className={`h-6 rounded-md px-2.5 text-xs font-semibold transition ${monF === m ? 'bg-violet-600 text-white shadow-sm' : 'text-violet-600 hover:bg-violet-100'}`}>{m}</button>)}
          </div>
        )}
        <div className="flex gap-0.5 rounded-lg bg-slate-100 p-0.5">
          {NHOM.map((x) => <button key={x.k} onClick={() => doiNhom(x.k)} title={x.mo_ta} className={tab(nhom === x.k)}>{x.ten}</button>)}
        </div>
        <input value={qLive} onChange={(e) => setQLive(e.target.value)} placeholder={laBtCa ? 'Tìm theo tên / mã học sinh…' : 'Tìm theo tên…'} className="ml-auto h-7 w-52 rounded-md border border-slate-200 px-2.5 text-[13px] outline-none focus:border-indigo-400" />
      </div>
      {/* Hàng 2: tab này gồm gì + lọc con theo từng loại (chỉ nhóm có từ 2 loại). */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 bg-white px-6 py-1.5">
        <span className="mr-1 text-[12px] text-slate-400">{nhomCua(nhom).mo_ta}</span>
        {nhomCua(nhom).loai.length > 1 && (
          <>
            <button onClick={() => setLoai('__all__')} className={chip(loai === '__all__')}>Cả nhóm</button>
            {nhomCua(nhom).loai.map((l) => <button key={l} onClick={() => setLoai(l)} className={chip(loai === l)}>{loaiTen(l)}</button>)}
          </>
        )}
        {nhom === 'bt_cn' && (
          <>
            <button onClick={() => setBtCn('giao')} title="Các lần giao bài tập bổ trợ ở Hồ sơ học tập — in / in lại phiếu giấy" className={chip(btCn === 'giao')}>Giao theo nhóm</button>
            <button onClick={() => setBtCn('soan')} title="Bài soạn riêng cho từng em bằng builder" className={chip(btCn === 'soan')}>Soạn tay</button>
          </>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-6">
        {laBtGiao ? <KhoBaiTapGiao mon={monParam} q={qLive} />
          : laBtCa ? <KhoBoTroCa mon={monParam} q={qLive} />
          : loading ? <p className="text-sm text-slate-400">Đang tải…</p>
          : shown.length === 0 ? <div className="rounded-xl border border-dashed border-slate-200 py-14 text-center text-sm text-slate-400">{q.trim() ? 'Không tìm thấy tài liệu khớp.' : `Chưa có tài liệu nào ở “${loai !== '__all__' ? loaiTen(loai) : nhomCua(nhom).ten}”.`}</div>
          : (
            <div className="rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-[13px]">
                <thead className="text-left text-[11px] uppercase tracking-wide text-slate-400">
                  <tr>
                    <th className="sticky top-0 z-10 bg-slate-50 px-4 py-2.5">Tên tài liệu</th>
                    <th className="sticky top-0 z-10 bg-slate-50 px-3">Loại</th>
                    <th className="sticky top-0 z-10 bg-slate-50 px-3">Khối</th>
                    <th className="sticky top-0 z-10 bg-slate-50 px-3">{nhom === 'bt_cn' ? 'Học sinh' : 'Gắn buổi'}</th>
                    <th className="sticky top-0 z-10 bg-slate-50 px-3">Ngày tạo</th>
                    <th className="sticky top-0 z-10 bg-slate-50 px-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((r) => (
                    <tr key={r.id} className="border-t border-slate-100 hover:bg-slate-50/60">
                      <td className="px-4 py-2">
                        {/* Tên dài (vd "BTVN 8A2 · Buổi 4: Bình phương của tổng hoặc hiệu") từng xuống dòng
                            làm CHIỀU CAO HÀNG ĐÓ lệch hẳn so với hàng khác → bảng "xiêu vẹo" — Thùy 07-12
                            báo lần 2, lần trước chỉ sửa cột Thao tác, BỎ SÓT chính cột Tên (đo bằng
                            getBoundingClientRect xác nhận: hàng tên dài cao 109px, hàng tên ngắn 51px).
                            Cắt gọn 1 dòng (`truncate`, cần `min-w-0` trên span vì mặc định flex item
                            min-width:auto sẽ chặn truncate), xem tên đầy đủ qua `title` khi hover. */}
                        {r.nguon === 'hinh' ? (
                          <span title={r.ten} className="flex max-w-[280px] items-center gap-1.5 font-medium text-slate-800">
                            <span className="min-w-0 truncate">{r.ten}</span>
                          </span>
                        ) : (
                        <button onClick={() => doiTen(r)} title={r.ten} className="group/n flex max-w-[280px] items-center gap-1.5 text-left font-medium text-slate-800 hover:text-indigo-600">
                          <span className="min-w-0 truncate">{r.ten}</span>
                          <span className="shrink-0 text-[11px] text-slate-300 opacity-0 transition group-hover/n:opacity-100">✎</span>
                        </button>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-3"><span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600">{loaiTen(r.loai)}</span></td>
                      <td className="whitespace-nowrap px-3 text-slate-500">{r.khoi || '—'}</td>
                      <td className="whitespace-nowrap px-3 text-slate-500">{r.nguon === 'dai' && r.loai === 'bo_tro' ? (r.hoc_sinh ? `${r.hoc_sinh.ho_ten}${r.hoc_sinh.ma_hs ? ' · ' + r.hoc_sinh.ma_hs : ''}` : '—') : r.lop_id && r.ngay ? `${lopTen(r.lop_id)} · ${fmt(r.ngay)}` : (r.loai === 'et' || r.loai === 'mt' || r.loai === 'giao_trinh' ? <span className="text-violet-500">mẫu</span> : '—')}</td>
                      <td className="whitespace-nowrap px-3 text-slate-500">{fmt(r.created_at)}</td>
                      <td className="whitespace-nowrap px-3 py-2">
                        {r.nguon === 'hinh' ? (
                          // ⭐ 24/08 (Thùy: "cái có cái không lộn xộn, chức năng giống nhau phải thẳng nhau" +
                          // "giáo trình hình ko xuất hiện ở kho, khi nào gán lớp mới hiện"): MASTER (chưa gán
                          // lớp) không còn lên Kho nữa (xem listAllBuoiHinh) — mọi dòng Hình ở đây giờ LUÔN
                          // đã tách theo đúng 1 phan, layout PHẲNG 1 hàng y hệt Đại, không còn nhánh 2-phan-
                          // gộp-1-dòng (nguồn gốc layout lệch) nữa.
                          <div className="flex justify-end gap-1.5">
                            {/* ET (r.phan==='et') không có nội dung hợp với HinhSuaModal (mã đề/roster riêng,
                                không phải picks đơn thuần) → Sửa mở thẳng ETEditor (presetHinh, y hệt "Sửa" ET Đại). */}
                            <button onClick={() => r.phan === 'et' ? setEditEtHinh({ lopId: r.lop_id!, ngay: r.ngay! }) : setHinhSua(r)} className="shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-[12px] font-medium text-slate-600 hover:border-indigo-300">✎ Sửa</button>
                            <button onClick={() => inHinh(r, r.phan)} className="shrink-0 rounded-md bg-indigo-600 px-2.5 py-1 text-[12px] font-medium text-white hover:bg-indigo-500">🖨 In</button>
                            <button onClick={() => inNhanhHinh(r, r.phan)} className="shrink-0 rounded-md border border-indigo-300 px-2.5 py-1 text-[12px] font-medium text-indigo-700 hover:bg-indigo-50">In nhanh</button>
                            {r.file_url ? (
                              <button onClick={() => copyLink(r.file_url!, r.id)} title={r.file_url} className="shrink-0 rounded-md border border-sky-300 px-2.5 py-1 text-[12px] font-medium text-sky-700 hover:bg-sky-50">
                                {copiedId === r.id ? '✓ Đã copy' : '🔗 Copy link'}
                              </button>
                            ) : hinhLinkJobs.some((j) => j.buoi_id === r.buoiId && j.phan === r.phan && (j.status === 'pending' || j.status === 'processing')) ? (
                              <span className="shrink-0 px-1 text-[12px] text-sky-500">⏳ đang tạo…</span>
                            ) : hinhLinkJobs.some((j) => j.buoi_id === r.buoiId && j.phan === r.phan && j.status === 'failed') ? (
                              <span className="shrink-0 px-1 text-[12px] text-rose-500" title={'Lỗi: ' + (hinhLinkJobs.find((j) => j.buoi_id === r.buoiId && j.phan === r.phan)?.error ?? '?')}>⚠ lỗi, bấm ↻</span>
                            ) : (
                              <span className="shrink-0 px-1 text-[12px] text-slate-300" title="Chưa có link">— chưa có link</span>
                            )}
                            <button onClick={() => enqueueHinhLinkGenJob(r.buoiId, r.phan).then(() => setHinhLinkJobs((s) => [...s.filter((j) => !(j.buoi_id === r.buoiId && j.phan === r.phan)), { buoi_id: r.buoiId, phan: r.phan, status: 'pending', attempt: 0, error: null }]))}
                              title="Tạo lại link" className="shrink-0 rounded-md border border-slate-200 px-2 py-1 text-[12px] text-slate-400 hover:border-sky-300 hover:text-sky-600">↻</button>
                            <button onClick={() => xoaHinh(r)} className="shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-[12px] text-slate-400 hover:border-rose-300 hover:text-rose-600">Xoá</button>
                          </div>
                        ) : (
                        <div className="flex justify-end gap-1.5">
                          {/* Giáo trình / BTVN GÁN TỪ ĐỀ THI (cau_hinh.deThi) không mở builder theo-dạng: sửa ở Kho đề thi rồi gán lại */}
                          {EDITABLE.has(r.loai) && !(r.cau_hinh as { deThi?: unknown } | undefined)?.deThi && <button onClick={() => sua(r)} className="shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-[12px] font-medium text-slate-600 hover:border-indigo-300">✎ Sửa</button>}
                          {r.loai === 'btvn' && r.nguon_id && r.nguon_buoi && r.lop_id && (
                            <button onClick={() => setEditOnTap(r)} className="shrink-0 rounded-md border border-violet-300 px-2.5 py-1 text-[12px] font-medium text-violet-700 hover:bg-violet-50">✎ Ôn tập</button>
                          )}
                          {PHAT_HANH_DUOC.has(r.loai) && r.lop_id && r.ngay && (
                            <button onClick={() => (r.loai === 'giao_trinh_buoi' ? setPhChon(r) : phatHanh(r))} disabled={phBusy === r.id} title="Phát hành online"
                              className="shrink-0 rounded-md border border-emerald-300 bg-emerald-50 px-2 py-1 text-[12px] font-medium text-emerald-700 hover:bg-emerald-100 disabled:opacity-40">
                              {phBusy === r.id ? '…' : '📱'}
                            </button>
                          )}
                          <button onClick={() => setPrint({ id: r.id, loai: loaiIn(r) })} className="shrink-0 rounded-md bg-indigo-600 px-2.5 py-1 text-[12px] font-medium text-white hover:bg-indigo-500">🖨 In</button>
                          {/* Bỏ qua bước xem thử, mở thẳng hộp thoại in (bản Học sinh mặc định) — Thùy
                              07-11: đổi hẳn từ html2canvas tự vẽ lại (hay lỗi) sang NATIVE print. */}
                          <button onClick={() => setDlDoc({ id: r.id, loai: loaiIn(r) })} className="shrink-0 rounded-md border border-indigo-300 px-2.5 py-1 text-[12px] font-medium text-indigo-700 hover:bg-indigo-50">🖨 In nhanh</button>
                          {/* ⭐ 07-12: link gen TỰ ĐỘNG ngay lúc tạo/sửa xong (LinkGenWorker toàn cục) —
                              nút này CHỈ COPY, không còn click-để-chờ trong bất kỳ trường hợp nào. Chưa
                              có link (vừa tạo, đang gen ở nền, hoặc tài liệu cũ từ trước tính năng này)
                              → nhãn thụ động, không phải nút chờ. */}
                          {r.file_url ? (
                            <button onClick={() => layLink(r)} title={r.file_url} className="shrink-0 rounded-md border border-sky-300 px-2.5 py-1 text-[12px] font-medium text-sky-700 hover:bg-sky-50">
                              {copiedId === r.id ? '✓ Đã copy' : '🔗 Copy link'}
                            </button>
                          ) : linkJobs.some((j) => j.tai_lieu_id === r.id && (j.status === 'pending' || j.status === 'processing')) ? (
                            <span className="shrink-0 px-1 text-[12px] text-sky-500">⏳ đang tạo…</span>
                          ) : linkJobs.some((j) => j.tai_lieu_id === r.id && j.status === 'failed') ? (
                            <span className="shrink-0 px-1 text-[12px] text-rose-500" title={'Server đã thử tạo link 3 lần nhưng không xong — bấm ↻ để thử lại. Lỗi: ' + (linkJobs.find((j) => j.tai_lieu_id === r.id)?.error ?? '?')}>⚠ lỗi, bấm ↻</span>
                          ) : (
                            <span className="shrink-0 px-1 text-[12px] text-slate-300" title="Tài liệu cũ từ trước tính năng tự-tạo-link — bấm ↻ để tạo">— chưa có link</span>
                          )}
                          {/* "↻" — lối thoát khi job nền lỗi/treo (paged.js đôi khi treo, xem DEVLOG) và
                              tài liệu mãi không có link. KHÔNG hiện trạng thái chờ — bấm xong là quên, có
                              thì hiện ở lượt xem sau, ĐÚNG tinh thần "không chờ đợi gì cả" của Thùy. */}
                          <button onClick={() => useStore.getState().enqueueLinkGen(r.id, r.loai)} title="Tạo lại link (dùng khi mãi không thấy link, hoặc nội dung vừa đổi ở nơi khác)"
                            className="shrink-0 rounded-md border border-slate-200 px-2 py-1 text-[12px] text-slate-400 hover:border-sky-300 hover:text-sky-600">↻</button>
                          {!CHI_IN.has(r.loai) && r.loai !== 'bo_tro' && <button onClick={() => nhanBan(r)} className="shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-[12px] font-medium text-slate-600 hover:border-indigo-300">Nhân bản</button>}
                          {/* Xoá 1 buổi GIỮA lịch của lớp ⇒ các buổi sau dồn số (deleteTaiLieu tự đánh
                              số lại cả lớp) → doc nào đổi tiêu đề buổi thì phải làm mới link PDF. */}
                          {!CHI_IN.has(r.loai) && <button onClick={async () => { if (confirm(`Xoá “${r.ten}”?`)) { for (const d of await deleteTaiLieu(r.id)) useStore.getState().enqueueLinkGen(d.id, d.loai); reload() } }} className="shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-[12px] text-slate-400 hover:border-rose-300 hover:text-rose-600">Xoá</button>}
                        </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        {!loading && !q.trim() && (hasMoreDai || hasMoreHinh) && (
          <div className="mt-3 flex justify-center">
            <button onClick={loadMore} disabled={loadingMore} className="rounded-md border border-slate-200 bg-white px-4 py-1.5 text-[13px] font-medium text-slate-600 hover:border-indigo-300 disabled:opacity-40">
              {loadingMore ? 'Đang tải…' : `↓ Tải thêm ${PAGE}`}
            </button>
          </div>
        )}
      </div>

      {print && (print.loai === 'chuyen_de_hinh'
        ? <ChuyenDeHinhPrintView id={print.id} onClose={() => { setPrint(null); reload() }} />
        : print.loai === 'et'
        ? <ETPrintView id={print.id} onClose={() => { setPrint(null); reload() }} />
        : print.loai === 'de_thi' || print.loai === 'so_tay'
        ? <DeThiPrintView id={print.id} onClose={() => { setPrint(null); reload() }} />
        : print.loai === 'mt' || print.loai === 'mt_buoi' || print.loai === 'de_test_dau_vao'   // đề test đầu vào = bản sao MT/đề thi (phần 'custom') ⇒ bộ in MT (đã có đầu trang "Kiểm tra đầu vào"); trước 14/12 rơi vào PrintView giáo trình ⇒ trang trắng
        ? <MTPrintView id={print.id} onClose={() => { setPrint(null); reload() }} />
        : print.loai === 'bo_tro'
        ? <BTPrintView id={print.id} onClose={() => setPrint(null)} />
        : <PrintView id={print.id} onClose={() => { setPrint(null); reload() }} />)}

      {hinhBan && <HinhPrintView ban={hinhBan} perHS={hinhBanPerHS} onClose={() => { setHinhBan(null); setHinhBanPerHS(undefined) }} />}
      {hinhDl && <HinhPrintView ban={hinhDl} perHS={hinhDlPerHS} headless onClose={() => { setHinhDl(null); setHinhDlPerHS(undefined) }} />}
      {hinhSua && <HinhSuaModal row={hinhSua} onClose={() => { setHinhSua(null); reload() }} />}

      {/* "🖨 In nhanh" từ hàng (headless: dựng ẩn → mở hộp thoại in NATIVE → đóng khi hộp thoại đóng),
          không mở preview. KHÔNG còn ghi file_url (đó là việc riêng của "🔗 Lấy link" — xem dưới). */}
      {dlDoc && (dlDoc.loai === 'chuyen_de_hinh'
        ? <ChuyenDeHinhPrintView id={dlDoc.id} onClose={() => { setDlDoc(null); reload() }} />
        : dlDoc.loai === 'et'
        ? <ETPrintView id={dlDoc.id} headless onClose={() => { setDlDoc(null); reload() }} />
        : dlDoc.loai === 'de_thi' || dlDoc.loai === 'so_tay'
        ? <DeThiPrintView id={dlDoc.id} headless onClose={() => { setDlDoc(null); reload() }} />
        : dlDoc.loai === 'mt' || dlDoc.loai === 'mt_buoi' || dlDoc.loai === 'de_test_dau_vao'
        ? <MTPrintView id={dlDoc.id} headless onClose={() => { setDlDoc(null); reload() }} />
        : dlDoc.loai === 'bo_tro'
        ? <BTPrintView id={dlDoc.id} headless onClose={() => setDlDoc(null)} />
        : <PrintView id={dlDoc.id} headless onClose={() => { setDlDoc(null); reload() }} />)}

      {dup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4" onClick={() => !dupBusy && setDup(null)}>
          <div className="w-[420px] max-w-full rounded-2xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <p className="text-[15px] font-semibold text-slate-900">Nhân bản · gán vào buổi</p>
            <p className="mt-1 text-[12px] text-slate-500">Sao chép nội dung "{dup.ten}" cho 1 lớp + ngày cụ thể — giống gán ET, chỉ khác là câu đã có sẵn.</p>
            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-[12px] font-medium text-slate-600">Lớp</label>
                <SearchSelect value={dupLop} onChange={(v) => { setDupLop(v); setDupNgay('') }} placeholder="chọn lớp…"
                  options={lops.map((l) => ({ id: l.id, label: l.ten_lop, sub: `${l.mon}${l.khoi ? ' · K' + l.khoi : ''}` }))} />
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-medium text-slate-600">Ngày buổi học</label>
                <BuoiNgaySelect lopId={dupLop} value={dupNgay} onChange={setDupNgay} className="h-9 w-full rounded-md border border-slate-300 px-2 text-[13px] disabled:bg-slate-50 disabled:text-slate-300" defaultToday />
              </div>
            </div>
            {dupErr && <p className="mt-3 text-[12px] text-rose-600">{dupErr}</p>}
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setDup(null)} disabled={dupBusy} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 disabled:opacity-40">Huỷ</button>
              <button onClick={xacNhanNhanBan} disabled={dupBusy || !dupLop || !dupNgay} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40">{dupBusy ? 'Đang tạo…' : 'Tạo bản sao'}</button>
            </div>
          </div>
        </div>
      )}

      {phChon && (() => {
        // Bài gán từ ĐỀ THI mở theo Phần I/II/III của đề; giáo trình thường mở theo dạng.
        const tuDe = !!(phChon.cau_hinh as { deThi?: unknown } | undefined)?.deThi
        const donVi = tuDe ? 'phần của đề (Phần I, II, III…)' : 'dạng'
        const o = 'w-full rounded-xl border px-4 py-3 text-left transition hover:border-emerald-400 hover:bg-emerald-50'
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4" onClick={() => setPhChon(null)}>
            <div className="w-[460px] max-w-full rounded-2xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
              <p className="text-[15px] font-semibold text-slate-900">Phát hành bài trên lớp cho học sinh làm trên app</p>
              <p className="mt-1 truncate text-[12px] text-slate-500">{phChon.ten}</p>
              <div className="mt-3 space-y-2">
                <button onClick={() => phatHanh(phChon, 'tung_phan')} className={`${o} border-emerald-300`}>
                  <span className="block text-[14px] font-semibold text-slate-900">Phát hành từng phần <span className="ml-1 rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700">buổi học</span></span>
                  <span className="mt-0.5 block text-[12px] text-slate-500">Chỉ {tuDe ? 'phần' : 'dạng'} đầu mở. Thầy cô mở từng {donVi} kế tiếp ở tab Live của buổi khi dạy tới.</span>
                </button>
                <button onClick={() => phatHanh(phChon, 'toan_bo')} className={`${o} border-slate-200`}>
                  <span className="block text-[14px] font-semibold text-slate-900">Phát hành toàn bộ <span className="ml-1 rounded bg-sky-100 px-1.5 py-0.5 text-[11px] font-medium text-sky-700">luyện tập</span></span>
                  <span className="mt-0.5 block text-[12px] text-slate-500">Mở sẵn mọi câu, học sinh làm theo nhịp của mình.</span>
                </button>
              </div>
              <div className="mt-4 text-right"><button onClick={() => setPhChon(null)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-[13px] text-slate-600">Huỷ</button></div>
            </div>
          </div>
        )
      })()}

      {phRes && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4" onClick={() => setPhRes(null)}>
          <div className="w-[420px] max-w-full rounded-2xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <p className={`text-[15px] font-semibold ${phRes.ok ? 'text-emerald-700' : 'text-rose-600'}`}>{phRes.ok ? '✓ Phát hành thành công' : 'Không phát hành được'}</p>
            <p className="mt-1 text-sm text-slate-600">{phRes.msg}</p>
            {phRes.skipped && phRes.skipped.length > 0 && (
              <div className="mt-3 rounded-lg bg-amber-50 p-3">
                <p className="text-[12px] font-semibold text-amber-700">{phRes.skipped.length} câu bị bỏ qua (không lên online):</p>
                <ul className="mt-1 max-h-40 overflow-auto text-[12px] text-amber-800">
                  {phRes.skipped.map((s, i) => <li key={i}>• {s.ma_cau}: {s.warn}</li>)}
                </ul>
              </div>
            )}
            <div className="mt-4 text-right">
              <button onClick={() => setPhRes(null)} className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white">Đóng</button>
            </div>
          </div>
        </div>
      )}

      {editOnTap && <OnTapModal doc={editOnTap} onClose={() => setEditOnTap(null)} onSaved={reload} />}
    </div>
  )
}

// Modal nhỏ "✎ Ôn tập" (spec-btvn-ontap.md §8) — nội dung = ĐÚNG khối UI ở TrichPanel (OnTapEditor dùng
// chung, cấm copy-paste 2 bản, ADR-017). Lưu = saveOnTapConfig + rebuild-tại-chỗ (KHÔNG re-trích cả doc —
// không đụng khối BTVN gốc). doc.nguon_id/nguon_buoi/lop_id đã verify non-null ở nút mở modal.
function OnTapModal({ doc, onClose, onSaved }: { doc: DaiRow; onClose: () => void; onSaved: () => void }) {
  const [config, setConfig] = useState<OnTapConfig | null>(null)
  const [daDo, setDaDo] = useState(false)
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    let alive = true
    if (doc.lop_id && doc.ngay) btvnDaDong(doc.lop_id, doc.ngay).then((v) => { if (alive) setDaDo(v) }).catch(() => {})
    return () => { alive = false }
  }, [doc.id]) // eslint-disable-line

  async function luu() {
    if (!doc.nguon_id || !doc.nguon_buoi || !doc.lop_id || !config) return
    // Câu hỏi mở #4 (Thùy chốt): CHỈ CẢNH BÁO, không chặn cứng như xoaHSKhoiBuoi.
    if (daDo && !confirm('Buổi này đã đóng BTVN (đã chấm) — đổi câu ôn tập có thể ảnh hưởng phép đo đã ghi nhận. Vẫn lưu?')) return
    setSaving(true)
    try {
      await saveOnTapConfig(doc.nguon_id, doc.nguon_buoi, doc.lop_id, config)
      const { matChet } = await rebuildOnTapInDoc(doc.id, doc.nguon_id, doc.nguon_buoi, doc.lop_id, doc.mon)
      if (matChet.length) alert(`${matChet.length} câu không còn trong kho (đã xoá/đổi mã) — đã bỏ khỏi phiếu, mở lại để chọn câu khác.`)
      onSaved()
      onClose()
    } finally { setSaving(false) }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4" onClick={onClose}>
      <div className="flex h-[80vh] w-[640px] max-w-full flex-col overflow-hidden rounded-2xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-3">
          <p className="min-w-0 truncate text-[15px] font-semibold text-slate-900" title={doc.ten}>✎ Ôn tập · {doc.ten}</p>
          <button onClick={onClose} className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
        </div>
        {daDo && <div className="mx-5 mt-3 shrink-0 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-[12px] text-amber-800">⚠ Buổi này đã đóng BTVN (đã chấm) — đổi câu có thể ảnh hưởng phép đo đã ghi.</div>}
        <div className="min-h-0 flex-1 overflow-auto px-5 pb-3">
          {doc.nguon_id && doc.nguon_buoi && doc.lop_id && (
            <OnTapEditor nguonId={doc.nguon_id} buoiId={doc.nguon_buoi} lopId={doc.lop_id} khoi={doc.khoi} mon={doc.mon} config={config} onChange={setConfig} />
          )}
        </div>
        <div className="flex shrink-0 justify-end gap-2 border-t border-slate-100 px-5 py-3">
          <button onClick={onClose} disabled={saving} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 disabled:opacity-40">Huỷ</button>
          <button onClick={luu} disabled={saving || !config} className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-violet-500 disabled:opacity-40">{saving ? 'Đang lưu…' : 'Lưu'}</button>
        </div>
      </div>
    </div>
  )
}

// ⭐ 22/08 (Thùy: "làm nốt cho giống Đại — Sửa tại chỗ"): "✎ Sửa" cho Hình, mở NGAY từ Kho tài liệu —
// KHÔNG cần đi qua cây Khối→Giáo trình→Buổi của màn Giáo trình Hình. Tái dùng ĐÚNG `BuoiPickEditor`
// (SoanTaiLieu.tsx) + autosave từng thao tác (khuôn GiaoTrinhScreen: KHÔNG nút "Lưu" riêng, mỗi đổi ghi
// DB ngay). Mọi dòng ở Kho đều ĐÃ TÁCH theo 1 phan (xem listAllBuoiHinh) — sửa đúng phan đó, không đụng
// phan khác.
function HinhSuaModal({ row, onClose }: { row: HinhKhoRow; onClose: () => void }) {
  const [L, setL] = useState<Luoi | null>(null)
  const [picks, setPicks] = useState<PickItem[]>([])
  const [cheDo, setCheDo] = useState<Record<string, CheDoHinh>>({})
  const [soDong, setSoDong] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const phans = [row.phan]
  useEffect(() => {
    let alive = true
    ;(async () => {
      const [Lv, nhap] = await Promise.all([loadLuoi(row.khoi), loadBuoiPicksPhanHinh(row.buoiId, row.phan)])
      if (!alive) return
      setL(Lv); setPicks(nhap.picks); setCheDo(nhap.cheDo); setSoDong(nhap.soDong)
    })().catch((e) => { if (alive) setErr(e.message ?? String(e)) }).finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [row.buoiId, row.phan, row.khoi])
  // Ghi ngay xuống DB mỗi lần đổi — saveBuoiSelectionPhan (không đụng phan kia của cùng buổi).
  const luu = async (p: PickItem[], c: Record<string, CheDoHinh>, s: Record<string, number>) => {
    try { await saveBuoiSelectionPhanHinh(row.buoiId, row.phan, { picks: p, cheDo: c, soDong: s }) }
    catch (e: any) { setErr(e.message ?? String(e)) }
  }
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">
      <div className="flex shrink-0 items-center gap-3 border-b border-slate-200 px-5 py-3">
        <p className="min-w-0 truncate text-[15px] font-semibold text-slate-900" title={row.ten}>✎ Sửa · {row.ten}</p>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">Tự lưu mỗi thay đổi</span>
        <button onClick={onClose} className="ml-auto rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100">Đóng</button>
      </div>
      {err && <div className="shrink-0 bg-rose-50 px-5 py-2 text-[12.5px] text-rose-700">{err}</div>}
      <div className="min-h-0 flex-1 overflow-auto p-5">
        {loading || !L ? <p className="text-sm text-slate-400">Đang tải…</p> : (
          <BuoiPickEditorHinh L={L} picks={picks} cheDo={cheDo} soDong={soDong} phans={[...phans]}
            onChangePicks={(p) => { setPicks(p); luu(p, cheDo, soDong) }}
            onChangeCheDo={(c) => { setCheDo(c); luu(picks, c, soDong) }}
            onChangeSoDong={(s) => { setSoDong(s); luu(picks, cheDo, s) }} />
        )}
      </div>
    </div>
  )
}
