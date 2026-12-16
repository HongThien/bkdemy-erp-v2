// BanDoMoi — soạn BẢN ĐỒ MỚI 4 tầng (nháp) cho nhánh Đại. spec-ban-do-4-tang.md §0 + §9.0 (CEO chốt 08/10).
//
// Việc của CEO: ① CHIA TẦNG + THỨ TỰ HỌC · ② dán LÝ THUYẾT (nhóm) / VÍ DỤ (dạng bài) · ③ viết MÔ TẢ nhận biết.
// Bố cục (CEO 08/10):
//   · mỗi màn 1 CHỦ ĐỀ (thanh chủ đề trên cùng) · thanh CHUYÊN ĐỀ trái→phải = thứ tự học, ◀ ▶ / phím ←→ để chuyển
//   · chuyên đề là 1 box; NHÓM BÀI là các box xếp theo SỐ THỨ TỰ (trái→phải, MỘT hàng, hết chỗ thì cuộn ngang — CEO 12/10) — CEO 11/10 bỏ nối
//     tiền đề giữa các nhóm, "thứ tự là đủ"; kéo nhóm thả VÀO TRONG nhóm khác = hạ thành dạng bài (dạng bài con đi theo)
//   · DẠNG BÀI là card trong box nhóm, trên→dưới = thứ tự học
//   · số thứ tự cả 3 tầng do DB tự đánh (fn_bdm_cay / _bdm_so_nhom) và HIỆN trên từng box — sai là nhìn thấy
// ⭐ Vị trí trên màn KHÔNG phải dữ liệu: box xếp theo số thứ tự (DB tính từ thu_tu). CEO đổi thứ tự bằng ◀▶ / ▲▼
//   (ghi thu_tu) — không có ô nào "ngầm" mang nghĩa.
// Kéo thả HTML5 thuần. Sau mỗi lần ghi: tải lại cây NỀN, không xoá màn (CLAUDE §2 React).
import { DoKhoChon } from './DoKhoChon'
import { createPortal } from 'react-dom'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type DragEvent, type ReactNode } from 'react'
import {
  getCay, themChuDe, suaChuDe, themChuyenDeVaoChuDe, suaChuyenDe, xoaChuDeTronGoi, xoaChuyenDeKhoiChuDe, xoaNhomTronGoi,
  themNhom, suaNhom, themDangBai, suaDangBai, xoaDangBai, sapXep, chuyenNhom, chuyenDangBai, chuyenO,
  nangDangBai, haNhom, gopChuyenDe, getLyThuyetNhom, getViDuDangBai, getLyThuyetDangBai, lyThuyetNhomApi, viDuDangBaiApi, lyThuyetDangBaiApi,
  getDangCu, ganDangCu, goDoiUng, goDoiUngTheoDich, getCauChuaGan, ganCau, ganCum, getKhoCau, getKhoCauTag, getKhoCauHinhTag, chuyenCauSangDang, xoaCauKho, getKhoCauHinh, chuyenCauHinhSangBai, chuyenBaiYHinhSangBai, xoaCauHinh, themYVaoBai, doiThuTuYCuaBai, suaYCuaBai, layCauDeSua, BDM_NHANH, PHAN_HINH, khuonCuaVung, datMonBdm, layMonBdm, tinhNangBdm, type BdmNhanh, type BdmMon,
  type KhoCauRow, type KhoCauLoc,
  type BdmCay, type BdmChuDe, type BdmO, type BdmNhom, type BdmDangBai, type BdmSoMcq, type BdmDangCu, type BdmDangCuRef, type BdmDich, type BdmCauChuaGan,
} from '../../lib/kho/banDoMoi'
import KhoHinhHocScreen from './hinh/KhoHinhHocScreen'
import CayNhanh from './hinh/CayNhanh'
import { loadLuoi } from '../../lib/kho/api'
import type { Luoi } from '../../lib/kho/hinh'
import { KHOI_OPTIONS, DEFAULT_KHOI, duyetCauAuto, listDangOptions, type LyThuyet, type CauHoi } from '../../lib/kho/api'
import { CauModal } from './DangHub'
import { DungSaiModal } from './DungSaiBank'
import { LyThuyetModal } from './BanDo'
import { MathText, DeY, LoiGiaiXem, inp, TenCT } from './ui'
import KhopBanDoMoiTab from '../duyetloigiai/KhopBanDoMoiTab'
import HinhLuyenChuaPhanTab from '../duyetloigiai/HinhLuyenChuaPhanTab'
import { demChuaPhanMoHinh } from '../../lib/kho/hinhCay'
import { khopDem } from '../../lib/kho/bdmKhop'
import KhoTrenLopModal from './KhoTrenLopModal'
import KhoTestModal from './KhoTestModal'
import { demKhoTest, demCuaDangBai, dauKhoTest, ganKhoTest, laCauTest, type DemTest, type DauTest, type NutTest } from '../../lib/kho/khoTest'
import DangPickerOne from '../../components/DangPickerOne'
import { useMonScope } from '../../hooks/useMonScope'
import { demLopTheoDang } from '../../lib/kho/khoTrenLop'
import { nhoBen } from '../../lib/nho'
import { NutBaoSai } from '../../components/BaoSaiCau'
import { NutSoTay } from '../../components/SoTayDay'
import { useNhanLoc, doiNhan, ThanhNhan, NhanCuaBai, HopGanNhan, ThanhChonNhieu, OTickBai, QuanLyNhan } from './NhanLoc'
import type { NhanLoc } from '../../lib/kho/nhanLoc'
import { useTagCau, DauTagCau, NutTagCau, HopTagCau, ThanhLocTag, ThanhChonTag, HopChuyenKho, type TagLoc } from './TagCau'
import { demTagNut, type KhoTag, type LoaiLamLai, type DichKho, type KetQuaChuyen } from '../../lib/kho/tagCau'

// ⭐ CEO 08/10: dựng bản đồ mới TỪ ĐẦU, không bám bản đồ cũ ⇒ TẮT mọi phần tham chiếu bản đồ cũ trên màn soạn
// (ngăn 📦, nhãn dạng cũ, ⚠ câu chưa gán, dòng "Khớp bản đồ cũ", bảng gán câu). Bảng/hàm DB vẫn giữ: tới bước XẾP BÀI
// (kho-rules/README.md bước 3 — Claude đọc bản đồ mới để gán, học thuật duyệt) thì bật lại bảng gán câu.
const HIEN_KHOP_CU = false

// Bản đồ mới → KHO (Thùy 18/10: "chưa thấy đường đi từ bản đồ mới vào kho"): bấm số câu trên thẻ dạng bài / nút 📚 ở nhóm / ⚠ Chưa khớp ở chủ đề
// ⇒ danh sách câu thật (đề · đáp án · lời giải · cờ duyệt/kho chuẩn/kiểm máy). Cầu nối module-level: màn chỉ có 1 bản, đỡ luồn prop qua 4 tầng.
type KhoMo = { loai: 'dang_bai' | 'nhom' | 'chua_khop' | 'de_xuat' | 'thieu_dang' | 'dung_sai'; id: string; ten: string; hinh?: { bais: { id: string; ten: string }[]; khac?: { id: string; ten: string }[] } }   // hinh = kho câu của vùng Hình–Học (bảng hinh_hoc_*): cùng popup, khác hàm
let moKho: (m: KhoMo) => void = () => {}
// KHO TRÊN LỚP (Thùy 22/10): mở từ card / popup dạng bài; số câu giảng · luyện theo dạng bài (đếm ở DB) qua context
let moLop: (m: { id: string; ten: string }) => void = () => {}
const DemLopCtx = createContext<Record<string, { giang: number; luyen: number }>>({})
// KHO TEST (Thùy 01/12 + 05/12, spec-kho-cau-hoi §16): popup 🎯 riêng như kho trên lớp; số bài theo dạng bài (đếm ở DB, khoá `${kho}:${nút}`)
let moTest: (m: { loai: NutTest; id: string; ten: string }) => void = () => {}
const DemTestCtx = createContext<Map<string, DemTest>>(new Map())

// Nhớ chủ đề / chuyên đề đang xem + ngăn bản đồ cũ — sống tới F5 (CLAUDE §2: rời màn quay lại đúng chỗ cũ)
const NHO = nhoBen<{ chuDe: Record<string, string>; chuyenDe: Record<string, string>; nganCu: boolean; duyet: boolean }>('ban_do_moi', { chuDe: {}, chuyenDe: {}, nganCu: false, duyet: false }, { luu: ['chuDe', 'chuyenDe', 'nganCu', 'duyet'] })

// Đích của bảng gán câu: câu chưa gán của 1 nhóm (②) hoặc 1 chuyên đề trong chủ đề (③)
type GanMo = { nhan: string; dich: { nhom: string } | { chuDe: string; chuyenDe: string }; lua: { id: string; nhan: string }[] }

type Keo =
  | { loai: 'dang_cu'; ma: string; ten: string }
  | { loai: 'chu_de'; id: string }
  | { loai: 'o'; chuDeId: string; chuyenDeId: string }
  | { loai: 'nhom'; id: string; chuDeId: string; chuyenDeId: string }
  | { loai: 'dang_bai'; id: string; nhomId: string }
type LoaiNoiDung = 'nhom' | 'db_lt' | 'db_vd' // lý thuyết nhóm · lý thuyết dạng bài · ví dụ dạng bài
type Chon = { loai: 'chu_de' } | { loai: 'o' } | { loai: 'nhom'; id: string } | { loai: 'dang_bai'; id: string }
type VungProps = { onDragOver: (e: DragEvent) => void; onDragLeave: (e: DragEvent) => void; onDrop: (e: DragEvent) => void }

const boDau = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()
const oKey = (chuDeId: string, chuyenDeId: string) => `${chuDeId}|${chuyenDeId}`
const chenTruoc = (ids: string[], id: string, truoc: string | null) => {
  const bo = ids.filter((x) => x !== id)
  const i = truoc ? bo.indexOf(truoc) : -1
  if (i < 0) bo.push(id); else bo.splice(i, 0, id)
  return bo
}
const dangGo = (t: EventTarget | null) => !!t && ['INPUT', 'TEXTAREA', 'SELECT'].includes((t as HTMLElement).tagName)

function BanDoMoi({ khoi, dauMan }: { khoi: string; dauMan?: ReactNode }) {
  const [cay, setCay] = useState<BdmCay | null>(null)
  const [loiTai, setLoiTai] = useState<string | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [bao, setBao] = useState<string | null>(null)
  const [chuDeId, setChuDeId] = useState<string | null>(NHO.chuDe[khoi] ?? null)
  const [chuyenDeId, setChuyenDeId] = useState<string | null>(null)
  const [chon, setChon] = useState<Chon | null>(null)
  const [hover, setHover] = useState<string | null>(null)
  const [dangKeo, setDangKeo] = useState<Keo['loai'] | null>(null)
  const [lt, setLt] = useState<{ loai: LoaiNoiDung; id: string; ten: string; current: LyThuyet; lan: number } | null>(null)
  const [khoMo, setKhoMo] = useState<KhoMo | null>(null)
  useEffect(() => { moKho = setKhoMo; return () => { moKho = () => {} } }, [])
  const [lopMo, setLopMo] = useState<{ id: string; ten: string } | null>(null)
  const [demLop, setDemLop] = useState<Record<string, { giang: number; luyen: number }>>({})
  useEffect(() => { moLop = setLopMo; return () => { moLop = () => {} } }, [])
  const tn = tinhNangBdm()   // tính năng của môn đang soạn (registry banDoMoi.ts) — không if theo tên môn
  useEffect(() => { setDemLop({}); if (tn.khoLop) demLopTheoDang(khoi).then(setDemLop).catch(() => { /* số đếm chỉ để xem — lỗi thì thôi */ }) }, [khoi]) // eslint-disable-line react-hooks/exhaustive-deps
  const [testMo, setTestMo] = useState<{ loai: NutTest; id: string; ten: string } | null>(null)
  const [demTest, setDemTest] = useState<Map<string, DemTest>>(new Map())
  useEffect(() => { moTest = setTestMo; return () => { moTest = () => {} } }, [])
  const napDemTest = () => { if (tn.khoTest) demKhoTest(layMonBdm(), khoi).then(setDemTest).catch(() => { /* số đếm chỉ để xem — lỗi thì thôi */ }) }
  useEffect(() => { setDemTest(new Map()); napDemTest() }, [khoi]) // eslint-disable-line react-hooks/exhaustive-deps
  const [nganCu, setNganCu] = useState(NHO.nganCu)
  // B4 Duyệt khớp (Thùy 16/10): chế độ chia đôi — bản đồ bên trái, hàng đợi duyệt bên phải; số câu cần xem tính ở DB (fn_bdm_khop_dem)
  const [duyet, setDuyetRaw] = useState(NHO.duyet)
  const setDuyet = (v: boolean) => { NHO.duyet = v; setDuyetRaw(v) }
  const [canDuyet, setCanDuyet] = useState<number | null>(null)
  const [soi, setSoi] = useState<string | null>(null)   // dạng bài vừa bấm "Xem trên bản đồ" — sáng lên vài giây
  // Duyệt kho mở TOÀN MÀN (Thùy 16/10). "Xem trên bản đồ" chỉ ẨN màn duyệt (không gỡ) ⇒ quay lại đúng câu đang duyệt.
  const [xemBanDo, setXemBanDo] = useState(false)
  const [dangCu, setDangCu] = useState<BdmDangCu[] | null>(null)
  const [ganMo, setGanMo] = useState<GanMo | null>(null)
  const keoRef = useRef<Keo | null>(null)
  const baoTimer = useRef<number | undefined>(undefined)

  // Đổi KHỐI = đổi ngữ cảnh ⇒ reset + tải lại
  useEffect(() => {
    let song = true
    setCay(null); setLoiTai(null); setChon(null); setChuDeId(NHO.chuDe[khoi] ?? null); setDangCu(null)
    getCay(khoi).then((c) => { if (song) setCay(c) }).catch((e) => { if (song) setLoiTai(String(e.message ?? e)) })
    return () => { song = false }
  }, [khoi])
  // Ngăn bản đồ cũ: tải khi mở (và khi đổi khối lúc đang mở)
  useEffect(() => {
    NHO.nganCu = nganCu
    if (!nganCu || dangCu) return
    let song = true
    getDangCu(khoi).then((d) => { if (song) setDangCu(d) }).catch((e) => { if (song) setLoi(String(e.message ?? e)) })
    return () => { song = false }
  }, [nganCu, khoi, dangCu])

  const chuDe = cay?.chu_de.find((c) => c.id === chuDeId) ?? cay?.chu_de[0] ?? null
  const o = chuDe ? (chuDe.o.find((x) => x.chuyen_de_id === (chuyenDeId ?? NHO.chuyenDe[chuDe.id])) ?? chuDe.o[0] ?? null) : null
  useEffect(() => { if (chuDe) NHO.chuDe[khoi] = chuDe.id }, [chuDe?.id, khoi]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (chuDe && o) NHO.chuyenDe[chuDe.id] = o.chuyen_de_id }, [chuDe?.id, o?.chuyen_de_id]) // eslint-disable-line react-hooks/exhaustive-deps
  const chonChuDe = (id: string) => { setChuDeId(id); setChuyenDeId(null); setChon(null) }
  const napCanDuyet = useCallback(() => {
    if (!tn.aiDuyet) { setCanDuyet(null); return }
    khopDem(khoi).then((d) => setCanDuyet(d.de_xuat + d.trong + d.thieu + d.mau)).catch(() => setCanDuyet(null))
  }, [khoi])
  useEffect(() => { napCanDuyet() }, [napCanDuyet])
  // Hình–Luyện: lối tắt Duyệt kho = bài kho chờ gán mô hình của khối (Thùy 18/10: "giống Đại số — đường tắt ở bản đồ mới")
  const [canDuyetHinh, setCanDuyetHinh] = useState<number | null>(null)
  const napCanDuyetHinh = useCallback(() => {
    demChuaPhanMoHinh().then((ds) => setCanDuyetHinh(ds.find((x) => x.khoi === khoi)?.so_bai ?? 0)).catch(() => setCanDuyetHinh(null))
  }, [khoi])
  useEffect(() => { napCanDuyetHinh() }, [napCanDuyetHinh])
  // "Xem trên bản đồ": nhảy tới chủ đề › chuyên đề chứa dạng bài và làm sáng nó ~4 giây (không mở popup, không đổi dữ liệu)
  const xemDangBai = (id: string) => {
    if (!cay) return
    for (const cd of cay.chu_de) for (const oo of cd.o) for (const n of oo.nhom) if (n.dang_bai.some((d) => d.id === id)) {
      setChuDeId(cd.id); setChuyenDeId(oo.chuyen_de_id); setChon(null); setSoi(`d:${id}`)
      window.setTimeout(() => setSoi((x) => (x === `d:${id}` ? null : x)), 4000)
      return
    }
  }
  // KHUÔN màn theo vùng của chủ đề (registry BDM_NHANH) — Đại/HGT 4 tầng · chủ đề Hình: phần Học | Luyện (Thùy 27/10: vùng là
  // thuộc tính CON của chủ đề — đổi chủ đề thì phần về mặc định 'Học', không mang theo phần của chủ đề trước)
  const [phanHinh, setPhanHinh] = useState<'hoc' | 'luyen'>('hoc')
  useEffect(() => { setPhanHinh('hoc') }, [chuDe?.id])
  const khuon = !chuDe ? 'bon_tang' : chuDe.nhanh === 'hinh' ? (PHAN_HINH.find((p) => p.id === phanHinh)?.khuon ?? 'hinh_hoc') : khuonCuaVung(chuDe.nhanh)
  const chonChuyenDe = (id: string) => { setChuyenDeId(id); setChon(null) }
  // Đổi thứ tự chuyên đề 1 bậc (▲▼ / Alt+↑↓) — không phải kéo, không lẫn với chuyển nhóm
  const doiThuTuCD = (chuyenDeId: string, d: -1 | 1) => {
    if (!chuDe) return
    const ids = chuDe.o.map((x) => x.chuyen_de_id)
    const i = ids.indexOf(chuyenDeId)
    if (i < 0 || i + d < 0 || i + d >= ids.length) return
    ;[ids[i], ids[i + d]] = [ids[i + d], ids[i]]
    void lam(() => sapXep('o', ids.map((c) => oKey(chuDe.id, c))), d < 0 ? 'Đã đưa lên' : 'Đã đưa xuống')
  }
  const buocChuyenDe = (d: -1 | 1) => {
    if (!chuDe || !o) return
    const i = chuDe.o.findIndex((x) => x.chuyen_de_id === o.chuyen_de_id) + d
    if (i >= 0 && i < chuDe.o.length) chonChuyenDe(chuDe.o[i].chuyen_de_id)
  }
  // Phím ← → chuyển chuyên đề (trừ khi đang gõ)
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (duyet && !xemBanDo) { if (e.key === 'Escape' && !dangGo(e.target)) setDuyet(false); return } // màn duyệt toàn màn đang che bản đồ
      if (lopMo) return   // modal kho trên lớp tự xử phím
      if (duyet && xemBanDo && e.key === 'Escape' && !lt && !ganMo && !khoMo && !chon && !dangGo(e.target)) { setXemBanDo(false); return } // đang "Xem trên bản đồ" từ Duyệt kho ⇒ Esc quay lại
      if (e.key === 'Escape' && !lt && !ganMo && chon) { setChon(null); return }
      if (chon?.loai === 'dang_bai' && !lt && !ganMo && !dangGo(e.target) && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault(); denDangBai(viTriDb + (e.key === 'ArrowRight' ? 1 : -1)); return
      }
      if (dangGo(e.target) || lt || ganMo || chon?.loai === 'nhom' || chon?.loai === 'dang_bai') return
      if (e.key === 'ArrowUp') { e.preventDefault(); if (e.altKey && o) doiThuTuCD(o.chuyen_de_id, -1); else buocChuyenDe(-1) }
      if (e.key === 'ArrowDown') { e.preventDefault(); if (e.altKey && o) doiThuTuCD(o.chuyen_de_id, 1); else buocChuyenDe(1) }
    }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  })

  // Tải lại NỀN (không xoá màn): cây + ngăn bản đồ cũ nếu đang mở
  const napLai = () => Promise.all([
    getCay(khoi).then(setCay),
    nganCu ? getDangCu(khoi).then(setDangCu) : Promise.resolve(),
  ]).catch((e) => setLoi(String(e.message ?? e)))
  // Thả dạng cũ vào đích ① dạng bài · ② nhóm · ③ chuyên đề
  const ganVao = (dich: BdmDich, nhan: string) => (k: Keo) =>
    k.loai === 'dang_cu' ? lam(() => ganDangCu(k.ma, dich), `Đã gắn «${k.ten}» vào ${nhan}`) : undefined
  // Mở bảng gán câu cho 1 đích — lựa chọn = các dạng bài dưới đích
  const moGan = (o: BdmO, n: BdmNhom | null) => {
    if (!chuDe) return
    const ds = n ? [n] : o.nhom
    setGanMo({
      nhan: n ? `nhóm #${n.so} ${n.ten}` : `chuyên đề ${o.ten}`,
      dich: n ? { nhom: n.id } : { chuDe: chuDe.id, chuyenDe: o.chuyen_de_id },
      lua: ds.flatMap((x) => x.dang_bai.map((d) => ({ id: d.id, nhan: `${x.so}.${d.so} ${d.ten}${n ? '' : ` (nhóm ${x.ten})`}` }))),
    })
  }
  const thongBao = (s: string) => { setBao(s); window.clearTimeout(baoTimer.current); baoTimer.current = window.setTimeout(() => setBao(null), 2000) }
  async function lam(viec: () => Promise<unknown>, xong = 'Đã lưu') {
    setLoi(null)
    try { await viec(); thongBao(xong); await napLai() }
    catch (e) { setLoi(e instanceof Error ? e.message : String(e)); await napLai() }
  }

  // ── Kéo thả ──
  function batDauKeo(e: DragEvent, k: Keo) {
    e.stopPropagation()
    keoRef.current = k; setDangKeo(k.loai)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', 'bdm')
  }
  function ketThucKeo() { keoRef.current = null; setHover(null); setDangKeo(null) }
  function vung(key: string, nhan: (k: Keo) => boolean, tha: (k: Keo) => Promise<void> | void): VungProps {
    return {
      onDragOver: (e) => {
        const k = keoRef.current
        if (!k || !nhan(k)) return
        e.preventDefault(); e.stopPropagation()
        e.dataTransfer.dropEffect = 'move'
        if (hover !== key) setHover(key)
      },
      onDragLeave: (e) => { if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) setHover((h) => (h === key ? null : h)) },
      onDrop: (e) => {
        const k = keoRef.current
        if (!k || !nhan(k)) return
        e.preventDefault(); e.stopPropagation()
        ketThucKeo()
        void tha(k)
      },
    }
  }

  async function moLyThuyet(loai: LoaiNoiDung, id: string, ten: string) {
    setLoi(null)
    try { setLt({ loai, id, ten, current: loai === 'nhom' ? await getLyThuyetNhom(id) : loai === 'db_lt' ? await getLyThuyetDangBai(id) : await getViDuDangBai(id), lan: Date.now() }) }
    catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  // Duyệt nối tiếp LT/VD mọi dạng bài của CHỦ ĐỀ đang mở (CEO 15/10): bước 2i = lý thuyết dạng i, 2i+1 = ví dụ dạng i;
  // thứ tự = thứ tự hiển thị chuyên đề → nhóm → dạng bài. Hết chuyên đề thì sang chuyên đề kế.
  const chuoiDb = useMemo(() => (chuDe ? chuDe.o.flatMap((x) => x.nhom.flatMap((n) => n.dang_bai.map((d) => ({ d, n, o: x })))) : []), [chuDe])
  const buocLt = lt && lt.loai !== 'nhom' ? (() => { const i = chuoiDb.findIndex((c) => c.d.id === lt.id); return i < 0 ? -1 : i * 2 + (lt.loai === 'db_vd' ? 1 : 0) })() : -1
  const diBuoc = (b: number) => {
    const c = chuoiDb[Math.floor(b / 2)]; if (!c) return
    void moLyThuyet(b % 2 ? 'db_vd' : 'db_lt', c.d.id, c.d.ten)
    if (chon?.loai === 'dang_bai') denDangBai(Math.floor(b / 2)) // đóng khung LT/VD là về đúng popup dạng đang xem
  }
  // Popup dạng bài: ‹ › sang dạng trước/sau theo cùng chuỗi (CEO 15/10) — qua chuyên đề khác thì đổi chuyên đề theo
  const viTriDb = chon?.loai === 'dang_bai' ? chuoiDb.findIndex((c) => c.d.id === chon.id) : -1
  const denDangBai = (i: number) => { const c = chuoiDb[i]; if (!c) return; setChuyenDeId(c.o.chuyen_de_id); setChon({ loai: 'dang_bai', id: c.d.id }) }
  const dieuHuongDb = viTriDb < 0 ? undefined : {
    truoc: viTriDb > 0 ? () => denDangBai(viTriDb - 1) : null,
    sau: viTriDb < chuoiDb.length - 1 ? () => denDangBai(viTriDb + 1) : null,
    nhan: `dạng bài ${viTriDb + 1}/${chuoiDb.length}`,
  }

  // Tiến độ soạn của khối — đếm thứ đang hiển thị (badge)
  const tienDo = useMemo(() => {
    let nhom = 0, nhomMoTa = 0, nhomLt = 0, db = 0, dbMoTa = 0, dbLt = 0, dbVd = 0, dbLop = 0, dbTest = 0
    for (const cd of cay?.chu_de ?? []) for (const x of cd.o) for (const n of x.nhom) {
      nhom++; if (n.mo_ta.trim()) nhomMoTa++; if (n.co_ly_thuyet) nhomLt++
      for (const d of n.dang_bai) { db++; if (d.mo_ta.trim()) dbMoTa++; if (d.co_ly_thuyet) dbLt++; if (d.co_vi_du) dbVd++; const l = demLop[d.id]; if (l && l.giang + l.luyen) dbLop++; if (demCuaDangBai(demTest, d.id)?.so) dbTest++ }
    }
    return { nhom, nhomMoTa, nhomLt, db, dbMoTa, dbLt, dbVd, dbLop, dbTest }
  }, [cay, demLop, demTest])

  if (loiTai) return <div className="p-8 text-sm text-rose-600">Không tải được bản đồ mới: {loiTai}</div>
  if (!cay) return <div className="flex h-full items-center justify-center text-sm text-slate-400">Đang tải bản đồ mới…</div>

  const sang = (k: string) => (hover === k ? 'ring-2 ring-indigo-400 ring-offset-1' : soi === k ? 'ring-4 ring-emerald-400 ring-offset-2' : '')

  return (
    <DemLopCtx.Provider value={demLop}>
    <DemTestCtx.Provider value={demTest}>
    <div className="flex h-full min-h-0 flex-col">
      {/* Đầu màn: khối · CHỦ ĐỀ (dropdown, mỗi màn 1 chủ đề) · bản đồ cũ · tiến độ */}
      {/* MỘT dòng ở mọi khối (Thùy 17/10: K6 gãy dòng, K7 không): nút giữ cỡ, chỉ chữ tiến độ co lại */}
      {/* Điện thoại (<768px, Thùy 31/10 "chuẩn hoá cho mobile"): thanh xuống dòng — dãy khối cuộn ngang cả dòng, chủ đề full dòng,
          các nút sau đó; ẩn chữ tiến độ (đọc ở máy tính). Desktop giữ MỘT dòng như cũ. */}
      <div className="flex flex-nowrap items-center gap-x-3 border-b border-slate-200 bg-white px-4 py-2 [&>*]:shrink-0 max-md:flex-wrap max-md:gap-y-1.5 max-md:px-2.5">
        {/* dãy nút khối: màn hẹp thì cuộn ngang thay vì đẩy cả thanh xuống dòng */}
        <span className="flex min-w-0 !shrink overflow-x-auto [scrollbar-width:thin] max-md:basis-full">{dauMan}</span>
        <span className="flex items-center gap-1.5 max-md:basis-full">
          <span className="ml-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 max-md:ml-0">Chủ đề</span>
          <select value={chuDe?.id ?? ''} onChange={(e) => chonChuDe(e.target.value)} disabled={!cay.chu_de.length}
            title={chuDe?.ten} className={`${inp} !w-[240px] truncate py-1 text-[13px] font-medium max-md:!w-auto max-md:min-w-0 max-md:flex-1`}>
            {!cay.chu_de.length && <option value="">— chưa có chủ đề —</option>}
            {cay.chu_de.map((cd, i) => <option key={cd.id} value={cd.id}>{i + 1}. {cd.ten}{tn.coVung && cd.nhanh !== 'toan' ? ` · ${BDM_NHANH.find((n) => n.id === cd.nhanh)?.nhan ?? cd.nhanh}` : ''}</option>)}
          </select>
        </span>
        {chuDe && tn.coVung && (
          // Vùng = thuộc tính của chủ đề, KHOÁ (Thùy 27/10 "tự do thay đổi dễ chọn nhầm") — chọn lúc tạo chủ đề; DB chặn đổi khi đã có nội dung.
          <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Vùng
            <span title="Vùng của chủ đề — khoá theo chủ đề (chọn lúc tạo)" className="rounded-md bg-slate-100 px-2 py-1 text-[13px] font-medium normal-case tracking-normal text-slate-700">
              🔒 {BDM_NHANH.find((n) => n.id === chuDe.nhanh)?.nhan ?? chuDe.nhanh}
            </span>
            {chuDe.nhanh === 'hinh' && (
              <span className="ml-1 flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5 normal-case tracking-normal" title="Hai phần của chủ đề Hình">
                {PHAN_HINH.map((p) => (
                  <button key={p.id} onClick={() => { setPhanHinh(p.id); setDuyet(false) }}
                    className={`rounded-md px-2.5 py-0.5 text-[12.5px] font-medium ${phanHinh === p.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>{p.nhan}</button>
                ))}
              </span>
            )}
          </span>
        )}
        {chuDe && (
          <button onClick={() => setChon({ loai: 'chu_de' })} title="Sửa tên / thứ tự / xoá chủ đề"
            className="rounded-md border border-slate-200 px-2 py-1 text-[12.5px] text-slate-600 hover:border-indigo-300 hover:text-indigo-700">⚙ Chủ đề</button>
        )}
        {chuDe && khuon === 'bon_tang' && tn.aiDuyet && (
          <>
            {/* Đề xuất · Thiếu dạng · Chưa khớp: xem ở ✅ Duyệt kho (Thùy 29/10 bỏ khỏi đầu màn) */}
            {(chuDe.so_ds ?? 0) > 0 && (
              <button onClick={() => moKho({ loai: 'dung_sai', id: chuDe.id, ten: chuDe.ten })} title="Kho Đúng/Sai của chủ đề: mỗi câu có 4 ý ứng 4 dạng nên không nằm trong kho dạng bài"
                className="rounded-md border border-violet-200 bg-violet-50 px-2 py-1 text-[12.5px] font-medium text-violet-800 hover:border-violet-400">✔✘ Kho Đúng/Sai ({chuDe.so_ds})</button>
            )}
          </>
        )}
        {tn.coVung
          ? <ThemChuDeCoVung onThem={(ten, vung) => lam(() => themChuDe(khoi, ten, vung), `Đã thêm chủ đề vùng ${BDM_NHANH.find((n) => n.id === vung)?.nhan}`)} />
          : <ThemNhanh nhan="+ Chủ đề" goiY="Tên chủ đề…" onThem={(ten) => lam(() => themChuDe(khoi, ten), 'Đã thêm chủ đề')} />}
        {HIEN_KHOP_CU && khuon === 'bon_tang' && <button onClick={() => setNganCu(!nganCu)} title="Ngăn dạng cũ — kéo dạng cũ thả vào dạng bài / nhóm / chuyên đề để gắn"
          className={`rounded-lg border px-2.5 py-1 text-[12.5px] font-medium ${nganCu ? 'border-amber-400 bg-amber-50 text-amber-800' : 'border-slate-200 text-slate-600 hover:border-amber-300'}`}>
          📦 Bản đồ cũ{cay.tong.dang_cu_chua_gan ? <span className="ml-1 rounded-full bg-rose-500 px-1.5 text-[10.5px] font-bold text-white">{cay.tong.dang_cu_chua_gan}</span> : null}
        </button>}
        {(khuon === 'bon_tang' || khuon === 'hinh_luyen') && chuDe && tn.aiDuyet && (
          <button onClick={() => { if (duyet && xemBanDo) setXemBanDo(false); else { setDuyet(!duyet); setXemBanDo(false) } }}
            title={khuon === 'hinh_luyen' ? 'Duyệt bài Hình vào kho Luyện (gán mô hình · từ chối kèm lý do) — mở toàn màn' : 'Duyệt câu AI đã xếp vào dạng bài (kho tạm · phạm vi người duyệt · kiểm mẫu) — mở toàn màn'}
            className={`rounded-lg border px-2.5 py-1 text-[12.5px] font-medium ${duyet ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-600 hover:border-emerald-400'}`}>
            ✅ Duyệt kho{(khuon === 'hinh_luyen' ? canDuyetHinh : canDuyet) ? <span className="ml-1 rounded-full bg-rose-500 px-1.5 text-[10.5px] font-bold text-white">{khuon === 'hinh_luyen' ? canDuyetHinh : canDuyet}</span> : null}
          </button>
        )}
        <span className={`ml-auto flex min-w-0 !shrink-[1000] flex-col items-end overflow-hidden text-[11px] leading-tight text-slate-500 max-md:hidden ${khuon === 'bon_tang' ? '' : 'invisible'}`}>
          <span className="max-w-full truncate">Nhóm <b>{tienDo.nhom}</b> · mô tả {tienDo.nhomMoTa} · lý thuyết {tienDo.nhomLt}</span>
          <span className="max-w-full truncate">Dạng bài <b>{tienDo.db}</b> · mô tả {tienDo.dbMoTa} · lý thuyết {tienDo.dbLt} · ví dụ {tienDo.dbVd} · trên lớp {tienDo.dbLop}{tn.khoTest ? <> · <span className="text-amber-700">Kho Test {tienDo.dbTest}</span></> : null}</span>
        </span>
      </div>
      {/* Khớp bản đồ cũ — luật: mọi câu phải thuộc 1 dạng bài. Khối xong khi cả 2 số về 0. */}
      {HIEN_KHOP_CU && khuon === 'bon_tang' && <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-slate-200 bg-slate-50 px-4 py-1 text-[12px] text-slate-600">
        <span className="font-semibold text-slate-700">Khớp bản đồ cũ:</span>
        <span className={cay.tong.dang_cu_chua_gan ? 'text-rose-600' : 'text-emerald-600'}>
          Dạng cũ chưa gắn <b>{cay.tong.dang_cu_chua_gan}</b>/{cay.tong.dang_cu}{cay.tong.dang_cu_chua_gan ? ` (${cay.tong.cau_dang_cu_chua_gan} câu)` : ' ✓'}
        </span>
        <span className={cay.tong.cau_chua_gan ? 'text-rose-600' : 'text-emerald-600'}>
          Câu chưa gán dạng bài <b>{cay.tong.cau_chua_gan}</b>/{cay.tong.cau}{cay.tong.cau_chua_gan ? '' : ' ✓'}
        </span>
        <span className="text-slate-400">(dạng cũ của khối {khoi}; bản sao đi theo câu gốc)</span>
      </div>}
      {loi && (
        <div className="flex items-start gap-2 border-b border-rose-200 bg-rose-50 px-4 py-2 text-[13px] text-rose-700">
          <span className="flex-1">⚠ {loi}</span>
          <button onClick={() => setLoi(null)} className="text-rose-400 hover:text-rose-700">✕</button>
        </div>
      )}

      {khuon !== 'bon_tang' && chuDe ? (
        // ── HÌNH: 1 chủ đề, 2 phần (Học = bài học · Luyện = cây mô hình — bảng riêng), chọn ở công tắc Học | Luyện đầu màn ──
        <div className="flex min-h-0 flex-1">
          <div className="min-w-0 flex-1 overflow-auto">
            {khuon === 'hinh_hoc' ? (
              <KhoHinhHocScreen key={chuDe.id} khoi={khoi} chuDeId={chuDe.id} tenChuDe={chuDe.ten} khoMoi={khoMo === null}
                onMoKho={(m) => setKhoMo({ ...m, hinh: { bais: m.bais, khac: m.khac } })} />
            ) : (
              <HinhLuyenTrongBanDo key={chuDe.id} khoi={khoi} chuDeId={chuDe.id} />
            )}
          </div>
          {chon?.loai === 'chu_de' && (
            <ChiTiet chon={chon} cay={cay} cd={chuDe} o={o ?? chuDe.o[0]} khoi={khoi} onDong={() => setChon(null)}
              lam={lam} moLyThuyet={moLyThuyet} onDaXoa={() => setChon(null)} moGan={moGan} dieuHuong={dieuHuongDb} />
          )}
        </div>
      ) : (
      <div className="flex min-h-0 flex-1 max-md:flex-col">
        {/* Cột CHUYÊN ĐỀ — trên→dưới = thứ tự học; kéo để sắp; thả nhóm vào để chuyển.
            Điện thoại: thành DẢI NGANG trên đầu (chip cuộn ngang, chip đang chọn có ▲▼ đổi thứ tự) — cột 260px ăn mất 2/3 màn. */}
        {chuDe && (
          <div className="flex w-[260px] shrink-0 flex-col border-r border-slate-200 bg-white max-md:w-full max-md:border-b max-md:border-r-0">
            <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2 max-md:border-b-0 max-md:px-2.5 max-md:pb-0 max-md:pt-1.5">
              <span className="flex-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Chuyên đề ({chuDe.o.length})</span>
              <ThemChuyenDe cay={cay} cd={chuDe} onThem={(a) => lam(() => themChuyenDeVaoChuDe(chuDe.id, a), 'Đã thêm chuyên đề')} />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-1.5 max-md:flex max-md:gap-1 max-md:overflow-x-auto max-md:overflow-y-hidden">
              {!chuDe.o.length && <div className="p-2 text-[12px] text-slate-400">Chưa có — bấm «+ Chuyên đề».</div>}
              {chuDe.o.map((x) => {
                const conChuaGan = (HIEN_KHOP_CU || tinhNangBdm().chuaPhan) && (x.chua_gan > 0 || x.nhom.some((n) => n.chua_gan > 0))
                const dangChonCD = o?.chuyen_de_id === x.chuyen_de_id
                const k = `o:${x.chuyen_de_id}`
                // Kéo CHUYÊN ĐỀ ⇒ vạch chèn (đặt TRƯỚC chuyên đề này) · kéo NHÓM ⇒ khung + nhãn "chuyển nhóm vào đây" — 2 việc nhìn khác hẳn nhau
                const vachChen = hover === k && dangKeo === 'o'
                const nhanNhom = hover === k && dangKeo === 'nhom'
                return (
                  <div key={x.chuyen_de_id} draggable onDragStart={(e) => batDauKeo(e, { loai: 'o', chuDeId: chuDe.id, chuyenDeId: x.chuyen_de_id })} onDragEnd={ketThucKeo}
                    {...vung(k, (kk) => (kk.loai === 'o' && kk.chuDeId === chuDe.id && kk.chuyenDeId !== x.chuyen_de_id) || (kk.loai === 'nhom' && kk.chuyenDeId !== x.chuyen_de_id), (kk) => {
                      if (kk.loai === 'o') return lam(() => sapXep('o', chenTruoc(chuDe.o.map((y) => y.chuyen_de_id), kk.chuyenDeId, x.chuyen_de_id).map((c) => oKey(chuDe.id, c))), 'Đã sắp lại chuyên đề')
                      if (kk.loai === 'nhom') return lam(() => chuyenNhom(kk.id, chuDe.id, x.chuyen_de_id, null), `Đã chuyển nhóm sang «${x.ten}»`)
                    })}
                    onClick={() => chonChuyenDe(x.chuyen_de_id)}
                    className={`group relative mb-0.5 flex w-full cursor-pointer items-start gap-2 rounded-md px-2 py-1.5 text-left text-[12.5px] transition max-md:mb-0 max-md:w-auto max-md:max-w-[75vw] max-md:shrink-0 max-md:items-center max-md:border max-md:border-slate-200 ${
                      vachChen ? 'before:absolute before:-top-1 before:left-0 before:right-0 before:h-1 before:rounded before:bg-indigo-500' : ''} ${
                      nhanNhom ? 'ring-2 ring-emerald-500 ring-offset-1' : ''} ${
                      dangChonCD ? 'bg-sky-600 font-semibold text-white' : 'text-slate-700 hover:bg-sky-50'}`}>
                    <span className="mt-px w-5 shrink-0 text-right text-[11px] opacity-70 max-md:mt-0 max-md:w-auto">{x.so}</span>
                    <span className="flex-1 leading-snug max-md:line-clamp-2">
                      <MathText>{x.ten}</MathText>
                      {nhanNhom && <span className="mt-0.5 block text-[10.5px] font-semibold text-emerald-700">⤵ thả: chuyển nhóm vào đây</span>}
                    </span>
                    {x.so_chu_de > 1 && <span title="Chuyên đề dùng chung nhiều chủ đề" className="mt-px shrink-0 text-[10px] opacity-70">⇆{x.so_chu_de}</span>}
                    {conChuaGan && <span title="Còn câu chưa gán dạng bài" className="mt-px shrink-0 text-[10px]">⚠</span>}
                    {/* ▲▼ đổi thứ tự — hiện khi rê chuột hoặc đang chọn; không cần kéo */}
                    <span className={`flex shrink-0 flex-col ${dangChonCD ? 'flex' : 'hidden group-hover:flex max-md:!hidden'}`}>
                      <button onClick={(e) => { e.stopPropagation(); doiThuTuCD(x.chuyen_de_id, -1) }} disabled={x.so <= 1} title="Lên trên (Alt+↑)"
                        className={`rounded px-1.5 text-[11px] leading-[13px] disabled:opacity-20 ${dangChonCD ? 'hover:bg-white/25' : 'hover:bg-slate-200'}`}>▲</button>
                      <button onClick={(e) => { e.stopPropagation(); doiThuTuCD(x.chuyen_de_id, 1) }} disabled={x.so >= chuDe.o.length} title="Xuống dưới (Alt+↓)"
                        className={`rounded px-1.5 text-[11px] leading-[13px] disabled:opacity-20 ${dangChonCD ? 'hover:bg-white/25' : 'hover:bg-slate-200'}`}>▼</button>
                    </span>
                  </div>
                )
              })}
            </div>
            <div className="border-t border-slate-100 px-3 py-1.5 text-[10.5px] leading-relaxed text-slate-400 max-md:hidden">↑ ↓ chọn chuyên đề · ▲▼ hoặc Alt+↑ ↓ đổi thứ tự · thả box nhóm vào tên chuyên đề = chuyển nhóm</div>
          </div>
        )}

        {HIEN_KHOP_CU && nganCu && (
          <NganCu ds={dangCu} batDauKeo={batDauKeo} ketThucKeo={ketThucKeo}
            onGo={(id, ten) => void lam(() => goDoiUng(id), `Đã gỡ gắn «${ten}»`)} onDong={() => setNganCu(false)} />
        )}

        {!chuDe ? (
          <div className="flex flex-1 items-center justify-center text-[13px] text-slate-400">Khối {khoi} chưa có chủ đề nào — bấm «+ Chủ đề» để bắt đầu.</div>
        ) : !o ? (
          <div className="flex flex-1 items-center justify-center text-[13px] text-slate-400">Chủ đề chưa có chuyên đề — bấm «+ Chuyên đề» ở cột trái.</div>
        ) : (
          <SoDoChuyenDe key={`${chuDe.id}|${o.chuyen_de_id}`} cd={chuDe} o={o} chon={chon} hover={hover} dangKeo={dangKeo} sang={sang}
            batDauKeo={batDauKeo} ketThucKeo={ketThucKeo} vung={vung} onChon={setChon} onChonChuDe={chonChuDe} lam={lam}
            ganVao={ganVao} moGan={moGan} moLyThuyet={moLyThuyet} />
        )}

        {chon && chuDe && (chon.loai === 'chu_de' || o) && (
          <ChiTiet chon={chon} cay={cay} cd={chuDe} o={o ?? chuDe.o[0]} khoi={khoi} onDong={() => setChon(null)}
            lam={lam} moLyThuyet={moLyThuyet} onDaXoa={() => setChon(null)} moGan={moGan} dieuHuong={dieuHuongDb} />
        )}
      </div>
      )}

      {/* ── DUYỆT KHO toàn màn (che cả thanh trên + menu trái của ERP) ── */}
      {duyet && chuDe && (khuon === 'bon_tang' || khuon === 'hinh_luyen') && createPortal(
        <div className={`fixed inset-0 z-[65] flex flex-col bg-slate-50 ${xemBanDo ? 'hidden' : ''}`}>
          <div className="flex shrink-0 items-center gap-3 border-b border-emerald-700 bg-emerald-600 px-5 py-2.5 text-white max-md:flex-wrap max-md:gap-x-2 max-md:gap-y-1 max-md:px-3 max-md:py-2">
            <span className="text-[15px] font-semibold">✅ Duyệt kho</span>
            <span className="text-[13px] text-white/80 max-md:order-last max-md:basis-full max-md:truncate">Khối {khoi} · <MathText>{chuDe.ten}</MathText></span>
            {khuon === 'hinh_luyen'
              ? <span className="text-[13px] text-white/80">· bài Hình chờ vào kho Luyện{canDuyetHinh ? ` (${canDuyetHinh} bài)` : ''}</span>
              : canDuyet ? <span className="rounded-full bg-white/20 px-2 py-0.5 text-[12px] font-medium">{canDuyet} câu cần xử lý</span> : null}
            <button onClick={() => setDuyet(false)} className="ml-auto rounded-md bg-white/15 px-3 py-1.5 text-[13px] font-semibold hover:bg-white/25 max-md:px-2.5 max-md:py-1">✕ Về bản đồ</button>
          </div>
          <div className="flex min-h-0 w-full flex-1 flex-col bg-white">
            {khuon === 'hinh_luyen'
              ? <HinhLuyenChuaPhanTab key={khoi} khoi={khoi} onChanged={napCanDuyetHinh} />
              : <KhopBanDoMoiTab key={khoi} khoi={khoi} chuDeId={chuDe.id} onChanged={napCanDuyet}
                  onXem={(id) => { setXemBanDo(true); xemDangBai(id) }} />}
          </div>
        </div>, document.body
      )}
      {duyet && xemBanDo && createPortal(
        <button onClick={() => setXemBanDo(false)}
          className="fixed bottom-6 right-6 z-[75] rounded-full bg-emerald-600 px-5 py-3 text-[14px] font-semibold text-white shadow-xl hover:bg-emerald-500 max-md:bottom-4 max-md:right-4 max-md:px-4 max-md:py-2.5 max-md:text-[13px]">↩ Quay lại Duyệt kho</button>, document.body
      )}

      {bao && <div className="pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full max-md:max-w-[90vw] max-md:text-center bg-slate-900/90 px-4 py-2 text-[13px] font-medium text-white shadow-lg">✓ {bao}</div>}

      {(HIEN_KHOP_CU || tn.chuaPhan) && ganMo && (
        <BangGanCau g={ganMo} onDong={() => setGanMo(null)} onDaGan={(n) => { thongBao(n); void napLai() }} />
      )}

      {khoMo && <KhoModal mo={khoMo} khoi={khoi} cay={cay} onDong={() => setKhoMo(null)} onDaDoi={() => void napLai()} onDoi={setKhoMo} />}
      {lopMo && <KhoTrenLopModal dangBaiId={lopMo.id} ten={lopMo.ten} onDong={(doi) => { setLopMo(null); if (doi) demLopTheoDang(khoi).then(setDemLop).catch(() => {}) }} />}
      {testMo && <KhoTestModal loai={testMo.loai} id={testMo.id} ten={testMo.ten} onDong={(doi) => { setTestMo(null); if (doi) napDemTest() }} />}
      {lt && (
        <LyThuyetModal key={`${lt.loai}:${lt.id}:${lt.lan}`} ma={lt.id} ten={`${lt.loai === 'db_vd' ? 'Ví dụ' : 'Lý thuyết'} — ${lt.ten}`} current={lt.current}
          api={lt.loai === 'nhom' ? lyThuyetNhomApi : lt.loai === 'db_lt' ? lyThuyetDangBaiApi : viDuDangBaiApi}
          onClose={() => setLt(null)}
          onSaved={buocLt < 0
            ? () => { setLt(null); thongBao('Đã lưu'); void napLai() }
            // đang duyệt nối tiếp ⇒ ở lại đúng bước, nạp lại nội dung vừa lưu (bấm Sau ▶ khi xong)
            : () => { thongBao('Đã lưu'); void napLai(); void moLyThuyet(lt.loai, lt.id, lt.ten) }}
          dauTrang={buocLt < 0 ? undefined : (roiDuoc) => (
            <ThanhDuyetDangBai chuoi={chuoiDb} buoc={buocLt} roiDuoc={roiDuoc} onDi={diBuoc}
              onLuuMoTa={(id, m) => lam(() => suaDangBai(id, { mo_ta: m }))} />
          )} />
      )}
    </div>
    </DemTestCtx.Provider>
    </DemLopCtx.Provider>
  )
}

// ════════════════════════════════════════════════════════════════════════════
// Sơ đồ 1 chuyên đề: box chuyên đề ở trên, các nhóm bài xếp theo SỐ THỨ TỰ (trái → phải, MỘT hàng ngang — hết chỗ thì cuộn ngang).
// CEO 11/10: bỏ nối tiền đề giữa các nhóm — "thứ tự là đủ". Kéo nhóm thả VÀO TRONG nhóm khác = hạ thành dạng bài.
// ════════════════════════════════════════════════════════════════════════════
function SoDoChuyenDe(p: {
  cd: BdmChuDe; o: BdmO; chon: Chon | null; hover: string | null; dangKeo: Keo['loai'] | null; sang: (k: string) => string
  batDauKeo: (e: DragEvent, k: Keo) => void; ketThucKeo: () => void
  vung: (key: string, nhan: (k: Keo) => boolean, tha: (k: Keo) => Promise<void> | void) => VungProps
  onChon: (c: Chon) => void; onChonChuDe: (id: string) => void
  lam: (viec: () => Promise<unknown>, xong?: string) => Promise<void>
  ganVao: (dich: BdmDich, nhan: string) => (k: Keo) => Promise<void> | undefined
  moGan: (o: BdmO, n: BdmNhom | null) => void
  moLyThuyet: (loai: LoaiNoiDung, id: string, ten: string) => void
}) {
  const { cd, o, chon, sang, vung, lam } = p
  const dangChon = (c: Chon) => !!chon && JSON.stringify(chon) === JSON.stringify(c)
  return (
    <div className="min-w-0 flex-1 overflow-auto bg-[#fafafb] p-6 max-md:min-h-0 max-md:p-2.5">
      {/* min-w-max: khung rộng bằng hàng nhóm ⇒ hết chỗ thì KÉO THANH CUỘN NGANG của ô ngoài (không xuống dòng).
          Điện thoại: bỏ cuộn ngang — nhóm xếp DỌC theo số thứ tự, full bề ngang (đọc trên→dưới thay trái→phải). */}
      <div className="flex min-w-max flex-col items-center gap-6 max-md:min-w-0 max-md:items-stretch max-md:gap-3">
        {/* Box CHUYÊN ĐỀ */}
        <div onClick={() => p.onChon({ loai: 'o' })}
          {...vung(`goc:${o.chuyen_de_id}`, (k) => k.loai === 'dang_cu', p.ganVao({ chuDe: cd.id, chuyenDe: o.chuyen_de_id }, `chuyên đề «${o.ten}»`))}
          className={`w-[360px] cursor-pointer overflow-hidden rounded-xl border bg-white shadow-sm max-md:w-full ${sang(`goc:${o.chuyen_de_id}`)} ${dangChon({ loai: 'o' }) ? 'border-amber-400 ring-2 ring-amber-300' : 'border-sky-200 hover:border-sky-400'}`}>
          <div className="flex items-center gap-2 bg-sky-600 px-4 py-2 text-white">
            <span className="rounded bg-white/25 px-1.5 text-[11px] font-bold">{o.so}</span>
            <span className="flex-1 text-[14px] font-semibold"><MathText>{o.ten}</MathText></span>
            <span className="text-[11px] opacity-80">{o.nhom.length} nhóm</span>
          </div>
          {(HIEN_KHOP_CU || tinhNangBdm().chuaPhan) && o.chua_gan > 0 && (
            <button onClick={(e) => { e.stopPropagation(); p.moGan(o, null) }} title="Câu của dạng cũ gắn vào chuyên đề này mà chưa thuộc dạng bài nào — bấm để gán"
              className="flex w-full items-center gap-1.5 bg-rose-50 px-4 py-1.5 text-left text-[12px] font-semibold text-rose-700 hover:bg-rose-100">
              ⚠ {o.chua_gan} câu chưa gán dạng bài <span className="ml-auto font-normal">gán →</span>
            </button>
          )}
          {HIEN_KHOP_CU && o.dang_cu.length > 0 && <DangCuGan ds={o.dang_cu} />}
          {(o.mo_ta.trim() || o.cung_co_o.length > 0) && (
            <div className="space-y-1 px-4 py-2 text-[12px] text-slate-600">
              {o.mo_ta.trim() && <div className="line-clamp-2">{o.mo_ta}</div>}
              {o.cung_co_o.length > 0 && (
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-slate-400">Cũng có ở:</span>
                  {o.cung_co_o.map((c) => (
                    <span key={c.chu_de_id} className="rounded bg-sky-50 px-1.5 text-[11px] text-sky-800">K{c.khoi} · <TenCT ten={c.ten} /></span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Các NHÓM BÀI theo số thứ tự: trái → phải, MỘT HÀNG NGANG (Thùy 12/10: "hết chỗ thì kéo thanh bar") */}
        {o.nhom.length > 0 && (
          <div className="flex flex-nowrap items-start gap-5 max-md:flex-col max-md:items-stretch max-md:gap-3">
            {o.nhom.map((n) => (
              <div key={n.id} className="w-[280px] shrink-0 max-md:w-full">
                <BoxNhom n={n} cd={cd} o={o} chon={dangChon({ loai: 'nhom', id: n.id })} chonDangBai={chon?.loai === 'dang_bai' ? chon.id : null}
                  sapHa={p.hover === `n:${n.id}` && p.dangKeo === 'nhom'} sang={sang}
                  batDauKeo={p.batDauKeo} ketThucKeo={p.ketThucKeo} vung={vung} onChon={p.onChon} lam={lam}
                  ganVao={p.ganVao} moGan={() => p.moGan(o, n)} moLyThuyet={() => p.moLyThuyet('nhom', n.id, n.ten)} />
              </div>
            ))}
          </div>
        )}

        <ThemNhanh nhan="+ Nhóm bài" goiY="Tên nhóm bài…" rong onThem={(ten) => lam(() => themNhom(cd.id, o.chuyen_de_id, ten), 'Đã thêm nhóm bài')} />
        {o.nhom.length > 1 && <div className="text-[11px] text-slate-400 max-md:hidden">Kéo một nhóm thả vào TRONG nhóm khác = hạ nó thành dạng bài của nhóm đó · ◀ ▶ trên đầu box để đổi thứ tự</div>}
      </div>
    </div>
  )
}

function BoxNhom(p: {
  n: BdmNhom; cd: BdmChuDe; o: BdmO; chon: boolean; chonDangBai: string | null; sapHa: boolean
  sang: (k: string) => string
  batDauKeo: (e: DragEvent, k: Keo) => void; ketThucKeo: () => void
  vung: (key: string, nhan: (k: Keo) => boolean, tha: (k: Keo) => Promise<void> | void) => VungProps
  onChon: (c: Chon) => void
  lam: (viec: () => Promise<unknown>, xong?: string) => Promise<void>
  ganVao: (dich: BdmDich, nhan: string) => (k: Keo) => Promise<void> | undefined
  moGan: () => void
  moLyThuyet: () => void
}) {
  const { n, cd, o, sang, vung, lam } = p
  const cungO = (k: Keo) => k.loai === 'nhom' && k.chuDeId === cd.id && k.chuyenDeId === o.chuyen_de_id && k.id !== n.id
  // ◀ ▶: đổi chỗ với nhóm liền trước / liền sau theo số thứ tự (không còn tiền đề ⇒ mọi nhóm trong chuyên đề là anh em)
  const theoSo = [...o.nhom].sort((a, b) => a.so - b.so)
  const viTri = theoSo.findIndex((x) => x.id === n.id)
  const doiCho = (d: -1 | 1, nhan: string) => {
    const ids = theoSo.map((x) => x.id)
    if (viTri < 0 || viTri + d < 0 || viTri + d >= ids.length) return
    ;[ids[viTri], ids[viTri + d]] = [ids[viTri + d], ids[viTri]]
    void lam(() => sapXep('nhom', ids), nhan)
  }
  // Thả 1 nhóm vào TRONG nhóm này = hạ nhóm kia thành dạng bài ở đây (dạng bài con của nó đi theo)
  const haVaoDay = (k: Keo) => {
    if (k.loai !== 'nhom') return
    const a = o.nhom.find((x) => x.id === k.id)
    if (!a) return
    const con = a.dang_bai.length
    if (!window.confirm(`Hạ «${a.ten}» thành dạng bài của «${n.ten}»?${con ? `\n\n${con} dạng bài đang ở trong «${a.ten}» cũng chuyển sang «${n.ten}».` : ''}\n\nLý thuyết của nhóm thành lý thuyết của dạng bài.`)) return
    return lam(() => haNhom(a.id, n.id), `Đã hạ «${a.ten}» thành dạng bài`)
  }
  return (
    <div draggable onDragStart={(e) => p.batDauKeo(e, { loai: 'nhom', id: n.id, chuDeId: cd.id, chuyenDeId: o.chuyen_de_id })} onDragEnd={p.ketThucKeo}
      data-hop
      {...vung(`n:${n.id}`, (k) => cungO(k) || (k.loai === 'dang_bai' && k.nhomId !== n.id) || k.loai === 'dang_cu', (k) => {
        if (k.loai === 'dang_cu') return p.ganVao({ nhom: n.id }, `nhóm «${n.ten}»`)(k)
        if (k.loai === 'nhom') return haVaoDay(k)
        if (k.loai === 'dang_bai') return lam(() => chuyenDangBai(k.id, n.id, null), 'Đã chuyển dạng bài')
      })}
      onClick={() => p.onChon({ loai: 'nhom', id: n.id })}
      className={`group/nhom cursor-grab overflow-hidden rounded-xl border bg-white shadow-sm active:cursor-grabbing ${p.sapHa ? 'ring-2 ring-violet-500 ring-offset-2' : sang(`n:${n.id}`)} ${p.chon ? 'border-amber-400 ring-2 ring-amber-300' : 'border-slate-200 hover:border-indigo-300'}`}>
      <div className="flex flex-col gap-1 bg-slate-700 px-3 py-2 text-white">
       {/* hàng 1: tên nhóm bài · hàng 2: thao tác + số liệu (Thùy 05/11) */}
       <span className="flex items-start gap-2">
        <span className="mt-px rounded bg-white/20 px-1.5 text-[11px] font-bold">{n.so}</span>
        <span className="flex-1 text-[13px] font-semibold leading-snug"><MathText>{n.ten}</MathText></span>
       </span>
       <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {/* Điện thoại: luôn hiện (không có rê chuột), nhóm xếp dọc nên mũi tên là ▲▼ */}
        <span className="hidden shrink-0 gap-0.5 group-hover/nhom:flex max-md:flex">
          <button onClick={(e) => { e.stopPropagation(); doiCho(-1, 'Đã đưa lên trước') }} disabled={viTri <= 0}
            title="Đổi chỗ với nhóm liền trước" className="rounded px-1 text-[11px] text-white/80 hover:bg-white/20 disabled:opacity-25 max-md:px-1.5 max-md:py-0.5"><span className="max-md:hidden">◀</span><span className="hidden max-md:inline">▲</span></button>
          <button onClick={(e) => { e.stopPropagation(); doiCho(1, 'Đã đưa ra sau') }} disabled={viTri < 0 || viTri >= theoSo.length - 1}
            title="Đổi chỗ với nhóm liền sau" className="rounded px-1 text-[11px] text-white/80 hover:bg-white/20 disabled:opacity-25 max-md:px-1.5 max-md:py-0.5"><span className="max-md:hidden">▶</span><span className="hidden max-md:inline">▼</span></button>
        </span>
        <button onClick={(e) => { e.stopPropagation(); p.moLyThuyet() }} draggable={false}
          title={n.co_ly_thuyet ? 'Xem / sửa lý thuyết' : 'Gán lý thuyết cho nhóm này'}
          className={`shrink-0 rounded px-1.5 py-0.5 text-[11px] font-semibold ${n.co_ly_thuyet ? 'bg-sky-400/30 text-white hover:bg-sky-400/50' : 'bg-white/15 text-white/80 hover:bg-white/30'}`}>
          📖{n.co_ly_thuyet ? '' : ' +LT'}
        </button>
        <button onClick={(e) => { e.stopPropagation(); moKho({ loai: 'nhom', id: n.id, ten: n.ten }) }} draggable={false}
          title="Mở KHO: mọi câu của các dạng bài trong nhóm này" className="shrink-0 rounded bg-white/15 px-1.5 py-0.5 text-[11px] font-semibold text-white/90 hover:bg-white/30">📚</button>
        {n.dang_bai.length > 0 && (
          <span title={`Độ khó trung bình của nhóm = trung bình mức các dạng bài đã đặt (${n.so_co_muc}/${n.dang_bai.length} dạng)`}
            className={`shrink-0 rounded px-1.5 py-0.5 text-[11px] font-semibold ${n.do_kho_tb == null ? 'bg-white/10 text-white/50' : 'bg-white/20 text-white'}`}>
            ⚡ {n.do_kho_tb == null ? 'chưa có độ khó' : String(n.do_kho_tb).replace('.', ',')}{n.do_kho_tb != null && n.so_co_muc < n.dang_bai.length ? ` (${n.so_co_muc}/${n.dang_bai.length})` : ''}
          </span>
        )}
        <TheMcq x={n} toi />
        <span className="ml-auto"><DauTienDo moTa={!!n.mo_ta.trim()} noiDung={n.co_ly_thuyet} nhanNoiDung="lý thuyết" /></span>
       </span>
      </div>
      {p.sapHa && <div className="bg-violet-600 px-3 py-1.5 text-center text-[11.5px] font-semibold text-white">⤵ Thả: hạ thành DẠNG BÀI của nhóm này</div>}
      <div className="flex flex-col gap-1.5 p-2.5">
        {(HIEN_KHOP_CU || tinhNangBdm().chuaPhan) && n.chua_gan > 0 && (
          <button onClick={(e) => { e.stopPropagation(); p.moGan() }} title="Câu của dạng cũ gắn vào nhóm này mà chưa thuộc dạng bài nào — bấm để gán"
            className="flex items-center gap-1 rounded-md bg-rose-50 px-2 py-1 text-left text-[11.5px] font-semibold text-rose-700 hover:bg-rose-100">
            ⚠ {n.chua_gan} câu chưa gán dạng bài <span className="ml-auto font-normal">gán →</span>
          </button>
        )}
        {HIEN_KHOP_CU && n.dang_cu.length > 0 && <DangCuGan ds={n.dang_cu} gon />}
        {n.dang_bai.map((d) => (
          <CardDangBai key={d.id} n={n} d={d} chon={p.chonDangBai === d.id} sang={sang}
            batDauKeo={p.batDauKeo} ketThucKeo={p.ketThucKeo} vung={vung} onChon={p.onChon} lam={lam} ganVao={p.ganVao} />
        ))}
        <ThemNhanh nhan="+ dạng bài" goiY="Tên dạng bài…" onThem={(ten) => lam(() => themDangBai(n.id, ten), 'Đã thêm dạng bài')} />
      </div>
    </div>
  )
}

// MCQ của dạng bài / nhóm bài (08/12): "30/45 · 67%" = 30 câu có MCQ trên tổng số 45 câu. Số + % tính ở DB ngay trong cây (mig 202612081711) — màn chỉ hiện.
const loiMcq = (x: BdmSoMcq) => `${x.so_mcq} câu có MCQ trên tổng số ${x.so_cau} câu`
const choMcq = (x: BdmSoMcq) => (x.mcq_cho ? `${x.mcq_cho} câu có form trắc nghiệm đang chờ duyệt` : '')
function TheMcq({ x, toi }: { x: BdmSoMcq; toi?: boolean }) {
  if (x.so_mcq == null || !x.so_cau) return null   // cây cũ chưa có số / chưa có câu ⇒ không hiện (không ép 0 %)
  const pt = x.pt_mcq ?? 0, muc = pt >= 80 ? 2 : pt > 0 ? 1 : 0
  const mau = toi ? ['bg-white/10 text-white/60', 'bg-amber-400/30 text-white', 'bg-emerald-400/30 text-white'][muc]
    : ['bg-slate-50 text-slate-500 ring-1 ring-slate-200', 'bg-amber-50 text-amber-700 ring-1 ring-amber-200', 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'][muc]
  return (
    <span title={`MCQ: ${loiMcq(x)} — ${pt}%${x.mcq_cho ? ' · ' + choMcq(x) : ''}. Có MCQ = câu trắc nghiệm gốc hoặc có form trắc nghiệm đã duyệt.`}
      className={`shrink-0 whitespace-nowrap rounded px-1.5 ${toi ? 'py-0.5 text-[11px]' : 'text-[10.5px]'} font-semibold ${mau}`}>
      MCQ {x.so_mcq}/{x.so_cau} · {pt}%
    </span>
  )
}
function CardMcq({ x }: { x: BdmSoMcq }) {
  if (x.so_mcq == null) return null
  const pt = x.pt_mcq ?? 0, co = !!x.so_cau
  return (
    <div className={`flex flex-col items-start rounded-md border px-3 py-2 text-[13px] font-semibold ${!co || pt === 0 ? 'border-slate-200 bg-slate-50 text-slate-600' : pt >= 80 ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-amber-200 bg-amber-50 text-amber-700'}`}>
      <span>MCQ{co ? ` ${x.so_mcq}/${x.so_cau} — ${pt}%` : ''}</span>
      <span className="text-[11.5px] font-normal">{co ? `(${loiMcq(x)})${x.mcq_cho ? ' · ' + choMcq(x) : ''}` : 'chưa có câu nào'}</span>
    </div>
  )
}

function CardDangBai(p: {
  n: BdmNhom; d: BdmDangBai; chon: boolean; sang: (k: string) => string
  batDauKeo: (e: DragEvent, k: Keo) => void; ketThucKeo: () => void
  vung: (key: string, nhan: (k: Keo) => boolean, tha: (k: Keo) => Promise<void> | void) => VungProps
  onChon: (c: Chon) => void
  lam: (viec: () => Promise<unknown>, xong?: string) => Promise<void>
  ganVao: (dich: BdmDich, nhan: string) => (k: Keo) => Promise<void> | undefined
}) {
  const { n, d, sang, vung, lam } = p
  const l = useContext(DemLopCtx)[d.id]
  const soLop = l ? l.giang + l.luyen : 0
  const soTest = demCuaDangBai(useContext(DemTestCtx), d.id)?.so ?? 0
  return (
    <div draggable onDragStart={(e) => p.batDauKeo(e, { loai: 'dang_bai', id: d.id, nhomId: n.id })} onDragEnd={p.ketThucKeo}
      {...vung(`d:${d.id}`, (k) => (k.loai === 'dang_bai' && k.id !== d.id) || k.loai === 'dang_cu', (k) => {
        if (k.loai === 'dang_cu') return p.ganVao({ dangBai: d.id }, `dạng bài «${d.ten}»`)(k)
        if (k.loai !== 'dang_bai') return
        const ids = chenTruoc(n.dang_bai.map((x) => x.id), k.id, d.id)
        return lam(() => (k.nhomId === n.id ? sapXep('dang_bai', ids) : chuyenDangBai(k.id, n.id, ids)), k.nhomId === n.id ? 'Đã đổi thứ tự' : 'Đã chuyển dạng bài')
      })}
      onClick={(e) => { e.stopPropagation(); p.onChon({ loai: 'dang_bai', id: d.id }) }}
      className={`flex cursor-grab flex-col gap-1 rounded-lg border px-2 py-1.5 text-[12px] active:cursor-grabbing max-md:py-2 max-md:text-[13px] ${sang(`d:${d.id}`)} ${
        p.chon ? 'border-amber-400 bg-amber-50' : 'border-violet-200 bg-violet-50 hover:border-violet-400'}`}>
      {/* hàng 1: tên dạng bài (Thùy 05/11 — tên đọc liền một dòng, số liệu xuống hàng dưới) */}
      <span className="flex items-start gap-1.5">
        <span className="mt-px shrink-0 text-[10.5px] font-bold text-violet-500">{n.so}.{d.so}</span>
        <span className="flex-1 leading-snug text-violet-950">
          <MathText>{d.ten}</MathText>
          {HIEN_KHOP_CU && d.dang_cu.length > 0 && <span title={'Dạng cũ gắn thẳng vào đây (câu tự về): ' + d.dang_cu.map((x) => x.ten).join(' · ')} className="ml-1 text-[10px] text-amber-600">📦{d.dang_cu.length}</span>}
        </span>
      </span>
      {/* hàng 2: kho câu · MCQ · kho trên lớp · chấm tiến độ — cho xuống dòng khi box hẹp (08/12: thêm card MCQ làm tràn hàng) */}
      <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {d.so_cau > 0 && (
          <button onClick={(e) => { e.stopPropagation(); moKho({ loai: 'dang_bai', id: d.id, ten: d.ten }) }} draggable={false}
            title="Mở KHO: các câu thuộc dạng bài này" className="shrink-0 rounded bg-white px-1.5 text-[10.5px] font-semibold text-violet-700 ring-1 ring-violet-200 hover:bg-violet-100">📚 {d.so_cau}</button>
        )}
        <TheMcq x={d} />
        <BadgeLop d={d} />
        <BadgeTest d={d} />
        <MucHe d={d} lam={lam} />
        <span className="ml-auto"><DauTienDo moTa={!!d.mo_ta.trim()} noiDung={d.co_ly_thuyet} nhanNoiDung="lý thuyết" noiDung2={d.co_vi_du} nhanNoiDung2="ví dụ" lop={tinhNangBdm().khoLop ? soLop : undefined} test={tinhNangBdm().khoTest ? soTest : undefined} /></span>
      </span>
    </div>
  )
}
// Độ khó (mức 1–5) + hệ tối thiểu (dạng dành cho hệ đó trở lên, C dễ nhất → S) của dạng bài — như bản đồ cũ (Thùy 11/11).
// Bấm chip ⇒ bảng chọn nhỏ; mỗi lần chọn ghi đúng 1 dòng (lam ⇒ cây lưu sẵn tự tính lại, TB nhóm cập nhật).
function MucHe({ d, lam }: { d: BdmDangBai; lam: (viec: () => Promise<unknown>, xong?: string) => Promise<void> }) {
  // Dùng MODULE ĐỘ KHÓ DUY NHẤT (DoKhoChon.tsx) — Hình cũng dùng chung, xem spec-ban-do-toan §8.3.
  const chua = d.muc_do == null && !d.bac_toi_thieu
  const dat = (patch: { muc_do?: number | null; bac_toi_thieu?: string | null }) => { void lam(() => suaDangBai(d.id, patch), 'Đã lưu độ khó / hệ') }
  return (
    <DoKhoChon muc={d.muc_do} onMuc={(v) => dat({ muc_do: v })} he={d.bac_toi_thieu} onHe={(v) => dat({ bac_toi_thieu: v })}
      tieuDe="Độ khó (mức 1–5) · hệ tối thiểu — bấm để đặt"
      nutCls={`rounded px-1.5 text-[10.5px] font-semibold ring-1 ${chua ? 'bg-white text-slate-400 ring-slate-200' : 'bg-white text-amber-700 ring-amber-200 hover:bg-amber-50'}`}
      nutNoiDung={chua ? '⚡ chưa đặt' : `⚡ ${d.muc_do ?? '–'} · ${d.bac_toi_thieu ? d.bac_toi_thieu + (d.bac_toi_thieu === 'S' ? '' : '+') : '–'}`} />
  )
}
function BadgeLop({ d }: { d: BdmDangBai }) {
  const n = useContext(DemLopCtx)[d.id]
  if (!n || !(n.giang + n.luyen)) return null
  return (
    <button onClick={(e) => { e.stopPropagation(); moLop({ id: d.id, ten: d.ten }) }} draggable={false}
      title={`Kho trên lớp: ${n.giang} bài giảng · ${n.luyen} luyện trên lớp`} className="shrink-0 rounded bg-white px-1.5 text-[10.5px] font-semibold text-teal-700 ring-1 ring-teal-200 hover:bg-teal-50">🏫 {n.giang + n.luyen}</button>
  )
}
// Chip Kho Test trên thẻ dạng bài — chỉ hiện khi đã có bài (như 🏫); dạng chưa có thì mở từ khung chi tiết dạng bài.
function BadgeTest({ d }: { d: BdmDangBai }) {
  const n = demCuaDangBai(useContext(DemTestCtx), d.id)
  if (!tinhNangBdm().khoTest || !n?.so) return null
  return (
    <button onClick={(e) => { e.stopPropagation(); moTest({ loai: 'dang_bai', id: d.id, ten: d.ten }) }} draggable={false}
      title={`Kho Test: ${n.so} câu (${n.so_chon} họ do người chọn · còn lại tự rơi vì đã nằm trong bài test)`} className="shrink-0 rounded bg-white px-1.5 text-[10.5px] font-semibold text-amber-700 ring-1 ring-amber-200 hover:bg-amber-50">🎯 {n.so}</button>
  )
}

// Chấm tiến độ: mô tả · lý thuyết/ví dụ — xám = chưa có
// ════════════════════════════════════════════════════════════════════════════
// Thanh duyệt nối tiếp trong khung soạn LT/VD dạng bài (CEO 15/10): ◀ Trước · [Lý thuyết | Ví dụ] · Sau ▶,
// kèm ô mô tả + 3 chấm của dạng đang xem. Phím ← → chuyển bước khi con trỏ KHÔNG nằm trong ô soạn.
function ThanhDuyetDangBai({ chuoi, buoc, roiDuoc, onDi, onLuuMoTa }: {
  chuoi: { d: BdmDangBai; n: BdmNhom; o: BdmO }[]; buoc: number; roiDuoc: () => boolean
  onDi: (b: number) => void; onLuuMoTa: (id: string, m: string) => void
}) {
  const c = chuoi[Math.floor(buoc / 2)]
  const laVd = buoc % 2 === 1
  const l = useContext(DemLopCtx)[c.d.id]
  const soLop = l ? l.giang + l.luyen : 0
  const soTest = demCuaDangBai(useContext(DemTestCtx), c.d.id)?.so ?? 0
  const tong = chuoi.length * 2
  const di = (b: number) => { if (b >= 0 && b < tong && b !== buoc && roiDuoc()) onDi(b) }
  const [moTa, setMoTa] = useState(c.d.mo_ta)
  useEffect(() => { setMoTa(c.d.mo_ta) }, [c.d.id, c.d.mo_ta])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.isContentEditable)) return
      if (e.key === 'ArrowRight') { e.preventDefault(); di(buoc + 1) }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); di(buoc - 1) }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })
  const cham = (co: boolean, nhan: string) => (
    <span className={`flex items-center gap-1 text-[11.5px] ${co ? 'text-emerald-700' : 'text-slate-400'}`}>
      <span className={`h-2 w-2 rounded-full ${co ? 'bg-emerald-500' : 'bg-slate-300'}`} />{nhan}
    </span>
  )
  const nut = 'flex h-9 shrink-0 items-center gap-1 rounded-md border px-3 text-[13px] font-semibold disabled:opacity-30'
  return (
    <div className="border-b border-indigo-200 bg-indigo-50/70 px-6 py-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => di(buoc - 1)} disabled={buoc === 0} title="Bước trước (phím ←)" className={`${nut} border-slate-300 bg-white text-slate-600 hover:border-indigo-400`}>◀ Trước</button>
        <div className="flex shrink-0 overflow-hidden rounded-md border border-indigo-300 bg-white">
          <button onClick={() => di(buoc - (laVd ? 1 : 0))} className={`h-9 px-4 text-[13px] font-semibold ${!laVd ? 'bg-indigo-600 text-white' : 'text-indigo-700 hover:bg-indigo-50'}`}>📖 Lý thuyết</button>
          <button onClick={() => di(buoc + (laVd ? 0 : 1))} className={`h-9 px-4 text-[13px] font-semibold ${laVd ? 'bg-indigo-600 text-white' : 'text-indigo-700 hover:bg-indigo-50'}`}>📝 Ví dụ</button>
        </div>
        <button onClick={() => di(buoc + 1)} disabled={buoc >= tong - 1} title="Bước sau (phím →)" className={`${nut} border-indigo-400 bg-indigo-600 text-white hover:bg-indigo-500`}>Sau ▶</button>
        <div className="min-w-0 flex-1 truncate pl-2 text-[12.5px] text-slate-600">
          <span className="text-slate-400"><MathText>{c.o.ten}</MathText> › </span><span className="text-slate-500">#{c.n.so} <MathText>{c.n.ten}</MathText> › </span>
          <b className="text-slate-800">{c.n.so}.{c.d.so} <MathText>{c.d.ten}</MathText></b>
        </div>
        <span className="shrink-0 text-[12px] text-slate-500">dạng bài {Math.floor(buoc / 2) + 1}/{chuoi.length}</span>
      </div>
      <div className="mt-2 flex items-center gap-3">
        <span className="shrink-0 text-[11.5px] font-semibold uppercase tracking-wide text-slate-500">Mô tả</span>
        <input value={moTa} onChange={(e) => setMoTa(e.target.value)} onBlur={() => { if (moTa.trim() !== c.d.mo_ta.trim()) onLuuMoTa(c.d.id, moTa.trim()) }}
          placeholder="— chưa có mô tả nhận biết (gõ để thêm, rời ô là lưu)"
          className={`${inp} h-8 min-w-0 flex-1 text-[13px] ${c.d.mo_ta.trim() ? '' : 'border-amber-300 bg-amber-50'}`} />
        <div className="flex shrink-0 gap-3">{cham(!!c.d.mo_ta.trim(), 'mô tả')}{cham(c.d.co_ly_thuyet, 'lý thuyết')}{cham(c.d.co_vi_du, 'ví dụ')}{tinhNangBdm().khoLop && cham(!!soLop, 'kho trên lớp')}{tinhNangBdm().khoTest && cham(!!soTest, 'Kho Test')}</div>
      </div>
    </div>
  )
}

// Nút tròn lớn hai bên popup dạng bài (ngoài hộp): sang dạng trước/sau mà không phải đóng–mở lại.
// mouseDown giữ mặc định ⇒ ô mô tả/tên đang gõ blur trước ⇒ lưu cho đúng dạng cũ rồi mới chuyển.
function NutChuyenDang({ huong, onBam }: { huong: 'truoc' | 'sau'; onBam: (() => void) | null }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onBam?.() }} disabled={!onBam}
      title={huong === 'truoc' ? 'Dạng bài trước (phím ←)' : 'Dạng bài sau (phím →)'}
      className="flex shrink-0 flex-col items-center gap-1 text-white disabled:invisible">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-3xl font-bold text-violet-700 shadow-xl ring-4 ring-white/30 hover:bg-violet-50">{huong === 'truoc' ? '‹' : '›'}</span>
      <span className="text-[12px] font-semibold drop-shadow">{huong === 'truoc' ? 'Dạng trước' : 'Dạng sau'}</span>
    </button>
  )
}

// Dạng bài có chấm thứ 4 = KHO TRÊN LỚP (Thùy 27/10 "mỗi dạng bài sẽ có 4 dấu chấm tròn thay vì 3").
// Chấm thứ 5 = KHO TEST (Thùy 01/12, mockup docs/mockup-kho-test.html) — chỉ môn có Kho Test.
function DauTienDo({ moTa, noiDung, nhanNoiDung, noiDung2, nhanNoiDung2, lop, test }: { moTa: boolean; noiDung: boolean; nhanNoiDung: string; noiDung2?: boolean; nhanNoiDung2?: string; lop?: number; test?: number }) {
  return (
    <span className="flex shrink-0 gap-0.5">
      <span title={moTa ? 'Đã có mô tả' : 'Chưa có mô tả'} className={`h-2 w-2 rounded-full ${moTa ? 'bg-emerald-400' : 'bg-slate-300'}`} />
      <span title={noiDung ? `Đã có ${nhanNoiDung}` : `Chưa có ${nhanNoiDung}`} className={`h-2 w-2 rounded-full ${noiDung ? 'bg-sky-400' : 'bg-slate-300'}`} />
      {nhanNoiDung2 && <span title={noiDung2 ? `Đã có ${nhanNoiDung2}` : `Chưa có ${nhanNoiDung2}`} className={`h-2 w-2 rounded-full ${noiDung2 ? 'bg-violet-400' : 'bg-slate-300'}`} />}
      {lop !== undefined && <span title={lop ? `Kho trên lớp: ${lop} câu` : 'Chưa có câu kho trên lớp'} className={`h-2 w-2 rounded-full ${lop ? 'bg-teal-500' : 'bg-slate-300'}`} />}
      {test !== undefined && <span title={test ? `Kho Test: ${test} câu` : 'Chưa có bài trong Kho Test'} className={`h-2 w-2 rounded-full ${test ? 'bg-amber-500' : 'bg-slate-300'}`} />}
    </span>
  )
}

function ThemNhanh({ nhan, goiY, onThem, rong }: { nhan: string; goiY: string; onThem: (ten: string) => void; rong?: boolean }) {
  const [mo, setMo] = useState(false)
  const [ten, setTen] = useState('')
  const xong = () => { if (ten.trim()) onThem(ten.trim()); setTen(''); setMo(false) }
  if (!mo) return (
    <button onClick={(e) => { e.stopPropagation(); setMo(true) }}
      className={`shrink-0 self-start rounded-md px-2 py-1 text-left text-[12px] font-medium text-slate-400 hover:bg-slate-100 hover:text-indigo-600 ${rong ? 'self-center border border-dashed border-slate-300' : ''}`}>{nhan}</button>
  )
  return (
    <input autoFocus value={ten} placeholder={goiY} onClick={(e) => e.stopPropagation()}
      onChange={(e) => setTen(e.target.value)}
      onKeyDown={(e) => { if (e.key === 'Enter') xong(); if (e.key === 'Escape') { setTen(''); setMo(false) } }}
      onBlur={xong} className={`${inp} ${rong ? 'w-64 shrink-0 self-center max-md:w-full' : 'py-1 text-[12px]'}`} />
  )
}

// Thêm chủ đề ở môn có nhiều vùng: ô chọn vùng CHỈ hiện trong form tạo (Thùy 03/12: để trần cạnh "Vùng 🔒" thì tưởng là đổi được vùng
// của chủ đề đang xem). Không chọn sẵn vùng — vùng khoá khi chủ đề có nội dung, chọn mặc định là dễ gắn nhầm.
function ThemChuDeCoVung({ onThem }: { onThem: (ten: string, vung: BdmNhanh) => void }) {
  const [mo, setMo] = useState(false)
  const [ten, setTen] = useState('')
  const [vung, setVung] = useState<BdmNhanh | ''>('')
  const dong = () => { setMo(false); setTen(''); setVung('') }
  const xong = () => { if (ten.trim() && vung) { onThem(ten.trim(), vung); dong() } }
  if (!mo) return (
    <button onClick={() => setMo(true)} className="shrink-0 rounded-md px-2 py-1 text-[12px] font-medium text-slate-400 hover:bg-slate-100 hover:text-indigo-600">+ Chủ đề</button>
  )
  return (
    <span className="flex flex-wrap items-center gap-1 rounded-lg border border-sky-300 bg-sky-50 p-1" onKeyDown={(e) => { if (e.key === 'Enter') xong(); if (e.key === 'Escape') dong() }}>
      <span className="px-1 text-[12px] font-semibold text-sky-800">Chủ đề mới</span>
      <input autoFocus value={ten} placeholder="Tên chủ đề…" onChange={(e) => setTen(e.target.value)} className={`${inp} !w-56 py-1 text-[12px]`} />
      <select value={vung} onChange={(e) => setVung(e.target.value as BdmNhanh | '')} title="Vùng của chủ đề mới (khoá sau khi chủ đề có nội dung)" className={`${inp} !w-auto py-1 text-[12px]`}>
        <option value="">— chọn vùng —</option>
        {BDM_NHANH.filter((n) => !n.an).map((n) => <option key={n.id} value={n.id}>{n.nhan}</option>)}
      </select>
      <button onClick={xong} disabled={!ten.trim() || !vung} className="rounded-md bg-indigo-600 px-2.5 py-1 text-[12px] font-medium text-white disabled:opacity-40">Tạo</button>
      <button onClick={dong} className="rounded-md px-2 py-1 text-[12px] text-slate-500 hover:text-slate-800">Huỷ</button>
    </span>
  )
}

// Thêm chuyên đề vào chủ đề: chọn chuyên đề DÙNG CHUNG có sẵn, hoặc tạo mới
function ThemChuyenDe({ cay, cd, onThem }: { cay: BdmCay; cd: BdmChuDe; onThem: (a: { chuyenDeId?: string; tenMoi?: string }) => void }) {
  const [mo, setMo] = useState(false)
  const [q, setQ] = useState('')
  const daCo = new Set(cd.o.map((x) => x.chuyen_de_id))
  const goiY = cay.chuyen_de.filter((c) => !daCo.has(c.id) && (!q.trim() || boDau(c.ten).includes(boDau(q.trim())))).slice(0, 12)
  const trungTen = cay.chuyen_de.some((c) => boDau(c.ten) === boDau(q.trim()))
  const dong = () => { setMo(false); setQ('') }
  return (
    <div className="relative shrink-0">
      <button onClick={() => setMo(!mo)} className="rounded-md border border-dashed border-slate-300 px-2.5 py-1 text-[12.5px] font-medium text-slate-500 hover:border-sky-400 hover:text-sky-700">+ Chuyên đề</button>
      {mo && (
        <div className="absolute left-0 top-full z-30 mt-1 w-80 rounded-lg border border-sky-300 bg-white p-2 shadow-lg max-md:left-auto max-md:right-0 max-md:w-[min(20rem,calc(100vw-1.25rem))]">
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm chuyên đề có sẵn hoặc gõ tên mới…"
            onKeyDown={(e) => { if (e.key === 'Escape') dong() }} className={inp} />
          <div className="mt-1.5 max-h-64 overflow-y-auto">
            {goiY.map((c) => (
              <button key={c.id} onClick={() => { onThem({ chuyenDeId: c.id }); dong() }}
                className="flex w-full items-center gap-2 rounded px-2 py-1 text-left text-[12.5px] hover:bg-sky-50">
                <span className="flex-1"><MathText>{c.ten}</MathText></span>
                <span className="text-[10.5px] text-slate-400">{c.so_chu_de ? `ở ${c.so_chu_de} chủ đề · K${c.khoi.join(',')}` : 'chưa dùng'}</span>
              </button>
            ))}
            {q.trim() && !trungTen && (
              <button onClick={() => { onThem({ tenMoi: q.trim() }); dong() }}
                className="flex w-full items-center gap-1 rounded px-2 py-1 text-left text-[12.5px] font-semibold text-sky-700 hover:bg-sky-50">＋ Tạo chuyên đề mới «{q.trim()}»</button>
            )}
            {!goiY.length && !q.trim() && <div className="px-2 py-1 text-[12px] text-slate-400">Chưa có chuyên đề nào — gõ tên để tạo mới.</div>}
          </div>
          <button onClick={dong} className="mt-1 text-[11.5px] text-slate-400 hover:text-slate-600">Đóng</button>
        </div>
      )}
    </div>
  )
}

// ════════════════════════════════════════════════════════════════════════════
// Khung chi tiết: tên · mô tả · lý thuyết/ví dụ · chuyển · nâng/hạ · gỡ/xoá
// ════════════════════════════════════════════════════════════════════════════
function ChiTiet(p: {
  chon: Chon; cay: BdmCay; cd: BdmChuDe; o: BdmO | null | undefined; khoi: string; onDong: () => void
  lam: (viec: () => Promise<unknown>, xong?: string) => Promise<void>
  moLyThuyet: (loai: LoaiNoiDung, id: string, ten: string) => void
  onDaXoa: () => void
  moGan: (o: BdmO, n: BdmNhom | null) => void
  dieuHuong?: { truoc: (() => void) | null; sau: (() => void) | null; nhan: string }
}) {
  const { chon, cay, cd, o, lam } = p
  const goCu = (dich: BdmDich) => (ma: string, ten: string) => void lam(() => goDoiUngTheoDich(ma, dich), `Đã gỡ gắn «${ten}»`)
  // Nhóm bài / dạng bài: POPUP GIỮA MÀN (CEO 08/10). Chủ đề / chuyên đề: khung phải như cũ.
  const giuaMan = chon.loai === 'nhom' || chon.loai === 'dang_bai'
  const khung = (tieuDe: string, mau: string, noiDung: ReactNode) => giuaMan ? (
    // Điện thoại: popup TOÀN MÀN; nút tròn ‹ › hai bên ẩn (không đủ bề ngang) — thay bằng ‹ › nhỏ trên dải tiêu đề.
    <div className="fixed inset-0 z-40 flex items-center justify-center gap-5 bg-slate-900/40 p-6 max-md:p-0" onClick={p.onDong}>
      {chon.loai === 'dang_bai' && p.dieuHuong && <span className="contents max-md:hidden"><NutChuyenDang huong="truoc" onBam={p.dieuHuong.truoc} /></span>}
      <div className="flex max-h-full w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl max-md:h-dvh max-md:max-w-none max-md:rounded-none" onClick={(e) => e.stopPropagation()}>
        <div className={`flex items-center gap-2 px-5 py-3 text-white max-md:px-3 max-md:py-2 ${mau}`}>
          {chon.loai === 'dang_bai' && p.dieuHuong && <button onClick={() => p.dieuHuong?.truoc?.()} disabled={!p.dieuHuong.truoc} title="Dạng bài trước"
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[18px] font-bold disabled:opacity-30 max-md:flex">‹</button>}
          <span className="flex-1 text-[14px] font-semibold">{tieuDe}</span>
          {chon.loai === 'dang_bai' && p.dieuHuong && <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11.5px] font-medium">{p.dieuHuong.nhan}</span>}
          <span className="text-[11px] text-white/60 max-md:hidden">{chon.loai === 'dang_bai' && p.dieuHuong ? '← → chuyển dạng · Esc để đóng' : 'Esc để đóng'}</span>
          {chon.loai === 'dang_bai' && p.dieuHuong && <button onClick={() => p.dieuHuong?.sau?.()} disabled={!p.dieuHuong.sau} title="Dạng bài sau"
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[18px] font-bold disabled:opacity-30 max-md:flex">›</button>}
          <button onClick={p.onDong} className="text-white/70 hover:text-white max-md:px-1.5 max-md:text-[16px]">✕</button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-5 max-md:p-3.5">{noiDung}</div>
      </div>
      {chon.loai === 'dang_bai' && p.dieuHuong && <span className="contents max-md:hidden"><NutChuyenDang huong="sau" onBam={p.dieuHuong.sau} /></span>}
    </div>
  ) : (
    // Chủ đề / chuyên đề: khung phải 380px — điện thoại thì PHỦ toàn màn (cột phải không có chỗ).
    <div className="flex w-[380px] shrink-0 flex-col border-l border-slate-200 bg-white max-md:fixed max-md:inset-0 max-md:z-40 max-md:w-full max-md:border-l-0">
      <div className={`flex items-center gap-2 px-4 py-2.5 text-white ${mau}`}>
        <span className="flex-1 text-[13px] font-semibold">{tieuDe}</span>
        <button onClick={p.onDong} className="text-white/70 hover:text-white max-md:px-1.5 max-md:text-[16px]">✕</button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 max-md:p-3.5">{noiDung}</div>
    </div>
  )
  // Mọi ô (chủ đề › chuyên đề) trong khối — đích để chuyển
  const moiO = cay.chu_de.flatMap((c) => c.o.map((x) => ({ cd: c, o: x })))

  if (chon.loai === 'chu_de') {
    return khung('Chủ đề', 'bg-indigo-600', <>
      <TruongTen key={cd.id} gt={cd.ten} onLuu={(t) => lam(() => suaChuDe(cd.id, t))} />
      <div className="text-[12px] text-slate-500">Khối <b>{p.khoi}</b> · {cd.o.length} chuyên đề · mã nháp <code>{cd.id}</code></div>
      <ThuTuChuDe cay={cay} cd={cd} lam={lam} />
      {(() => {
        const soNhom = cd.o.reduce((t, x) => t + x.nhom.length, 0) // đếm thứ đang hiển thị — chỉ để hỏi xác nhận
        const soDb = cd.o.reduce((t, x) => t + x.nhom.reduce((u, n) => u + n.dang_bai.length, 0), 0)
        return (
          <NutXoa nhan="Xoá chủ đề (kèm mọi thứ bên trong)" moTa={`Xoá luôn ${cd.o.length} chuyên đề · ${soNhom} nhóm · ${soDb} dạng bài bên trong (lý thuyết, ví dụ, mô tả mất theo). Chuyên đề nào đang dùng chung ở chủ đề khác thì vẫn giữ ở đó.`}
            onXoa={() => { if (window.confirm(`Xoá chủ đề «${cd.ten}» cùng ${cd.o.length} chuyên đề, ${soNhom} nhóm, ${soDb} dạng bài bên trong?\n\nKhông hoàn tác được.`)) void lam(() => xoaChuDeTronGoi(cd.id), `Đã xoá chủ đề «${cd.ten}»`).then(p.onDaXoa) }} />
        )
      })()}
    </>)
  }

  if (!o) return null
  if (chon.loai === 'o') {
    return khung('Chuyên đề (dùng chung)', 'bg-sky-600', <>
      <TruongTen key={o.chuyen_de_id} gt={o.ten} onLuu={(t2) => lam(() => suaChuyenDe(o.chuyen_de_id, { ten: t2 }))} />
      {o.so_chu_de > 1 && <div className="rounded-md bg-sky-50 px-2.5 py-1.5 text-[12px] text-sky-800">Chuyên đề này có mặt ở <b>{o.so_chu_de} chủ đề</b> — đổi tên/mô tả áp cho tất cả.</div>}
      <TruongMoTa key={`mt-${o.chuyen_de_id}`} gt={o.mo_ta} goiY="Mô tả chuyên đề (tuỳ chọn)…" onLuu={(m) => lam(() => suaChuyenDe(o.chuyen_de_id, { mo_ta: m }))} />
      <div className="text-[12px] text-slate-500">Trong chủ đề <b><MathText>{cd.ten}</MathText></b>: thứ {o.so} · {o.nhom.length} nhóm bài · mã nháp <code>{o.chuyen_de_id}</code></div>
      {HIEN_KHOP_CU && <DangCuChiTiet ds={o.dang_cu} chuaGan={o.chua_gan} truongHop="③ câu phải gán vào 1 dạng bài thuộc chuyên đề này"
        onGo={goCu({ chuDe: cd.id, chuyenDe: o.chuyen_de_id })} onGan={() => p.moGan(o, null)} />}
      <ChonDich nhan="⇄ Chuyển sang chủ đề khác" moTa="Chuyển cả chuyên đề cùng các nhóm bài. Chủ đề đích đã có chuyên đề này thì dồn vào."
        lua={cay.chu_de.filter((c) => c.id !== cd.id).map((c) => ({ id: c.id, nhan: c.ten }))}
        onChon={(id) => void lam(() => chuyenO(cd.id, o.chuyen_de_id, id), 'Đã chuyển chuyên đề').then(p.onDaXoa)} />
      <ChonDich nhan="⧉ Gộp vào chuyên đề khác (dùng chung)" moTa="Chuyên đề này biến mất; mọi chủ đề đang dùng nó chuyển sang chuyên đề đích (chủ đề đã có đích thì dồn nhóm vào). Các nhóm bài đi theo."
        lua={cay.chuyen_de.filter((x) => x.id !== o.chuyen_de_id).map((x) => ({ id: x.id, nhan: `${x.ten}${x.so_chu_de ? ` · ở ${x.so_chu_de} chủ đề · K${x.khoi.join(',')}` : ''}` }))}
        onChon={(id) => { const ten = cay.chuyen_de.find((x) => x.id === id)?.ten ?? id; if (window.confirm(`Gộp «${o.ten}» vào «${ten}»? «${o.ten}» sẽ biến mất.`)) void lam(() => gopChuyenDe(o.chuyen_de_id, id), `Đã gộp vào «${ten}»`).then(p.onDaXoa) }} />
      {(() => {
        const soDb = o.nhom.reduce((t, n) => t + n.dang_bai.length, 0) // đếm thứ đang hiển thị — chỉ để hỏi xác nhận
        const conNoiKhac = o.so_chu_de > 1
        return (
          <NutXoa nhan={conNoiKhac ? 'Gỡ khỏi chủ đề này (kèm nhóm bên trong)' : 'Xoá chuyên đề (kèm nhóm bên trong)'}
            moTa={`Xoá luôn ${o.nhom.length} nhóm · ${soDb} dạng bài của chuyên đề này trong chủ đề «${cd.ten}».${conNoiKhac ? ` Chuyên đề vẫn còn ở ${o.so_chu_de - 1} chủ đề khác.` : ''}`}
            onXoa={() => { if (window.confirm(`${conNoiKhac ? 'Gỡ' : 'Xoá'} chuyên đề «${o.ten}» khỏi chủ đề «${cd.ten}» cùng ${o.nhom.length} nhóm, ${soDb} dạng bài bên trong?\n\nKhông hoàn tác được.`)) void lam(() => xoaChuyenDeKhoiChuDe(cd.id, o.chuyen_de_id), conNoiKhac ? 'Đã gỡ khỏi chủ đề' : 'Đã xoá chuyên đề').then(p.onDaXoa) }} />
        )
      })()}
    </>)
  }

  if (chon.loai === 'nhom') {
    const n = o.nhom.find((x) => x.id === chon.id)
    if (!n) return null
    return khung('Nhóm bài (tầng 3)', 'bg-slate-700', <>
      <TruongTen key={n.id} gt={n.ten} onLuu={(t2) => lam(() => suaNhom(n.id, { ten: t2 }))} />
      <div className="text-[12px] text-slate-500"><MathText>{cd.ten}</MathText> › <MathText>{o.ten}</MathText> · thứ <b>{n.so}</b> · mã nháp <code>{n.id}</code></div>
      <TruongMoTa key={`mt-${n.id}`} gt={n.mo_ta} goiY="Dấu hiệu nhận biết: bài thuộc nhóm này trông thế nào, dùng kiến thức/phương pháp gì…"
        nhan="Mô tả nhận biết" chuThich="Claude dựa vào mô tả này để khớp câu cũ vào bản đồ mới." onLuu={(m) => lam(() => suaNhom(n.id, { mo_ta: m }))} />
      <button onClick={() => p.moLyThuyet('nhom', n.id, n.ten)}
        className="flex items-center justify-between rounded-md border border-indigo-200 bg-indigo-50 px-3 py-2 text-[13px] font-semibold text-indigo-700 hover:bg-indigo-100">
        <span>📖 Lý thuyết</span><span className="text-[11.5px] font-normal">{n.co_ly_thuyet ? 'đã có — bấm để sửa' : 'chưa có — bấm để dán'}</span>
      </button>

      <CardMcq x={n} />

      {HIEN_KHOP_CU && <DangCuChiTiet ds={n.dang_cu} chuaGan={n.chua_gan} truongHop="② câu phải gán vào 1 dạng bài của nhóm này"
        onGo={goCu({ nhom: n.id })} onGan={() => p.moGan(o, n)} />}
      <ChonDich nhan="⇄ Chuyển sang chuyên đề khác" moTa="Hoặc kéo box thả lên tên chuyên đề ở cột trái."
        lua={moiO.filter((x) => !(x.cd.id === cd.id && x.o.chuyen_de_id === o.chuyen_de_id)).map((x) => ({ id: oKey(x.cd.id, x.o.chuyen_de_id), nhan: `${x.cd.ten} › ${x.o.ten}` }))}
        onChon={(k) => { const [c, ch] = k.split('|'); void lam(() => chuyenNhom(n.id, c, ch, null), 'Đã chuyển nhóm bài').then(p.onDaXoa) }} />
      <HaNhom cay={cay} n={n} onHa={(dich) => void lam(() => haNhom(n.id, dich), 'Đã hạ thành dạng bài').then(p.onDaXoa)} />
      <NutXoa nhan="Xoá nhóm bài (kèm dạng bài bên trong)" moTa={`Xoá luôn ${n.dang_bai.length} dạng bài bên trong. Lý thuyết, ví dụ, mô tả mất theo.`}
        onXoa={() => { if (window.confirm(`Xoá nhóm bài «${n.ten}»${n.dang_bai.length ? ` cùng ${n.dang_bai.length} dạng bài bên trong` : ''}?\n\nKhông hoàn tác được.`)) void lam(() => xoaNhomTronGoi(n.id), 'Đã xoá nhóm bài').then(p.onDaXoa) }} />
    </>)
  }

  const n = o.nhom.find((x) => x.dang_bai.some((d) => d.id === chon.id))
  const d = n?.dang_bai.find((x) => x.id === chon.id)
  if (!n || !d) return null
  return khung('Dạng bài (tầng 4)', 'bg-violet-600', <>
    <TruongTen key={d.id} gt={d.ten} onLuu={(t2) => lam(() => suaDangBai(d.id, { ten: t2 }))} />
    <div className="text-[12px] text-slate-500"><MathText>{o.ten}</MathText> › <MathText>{n.ten}</MathText> · thứ <b>{n.so}.{d.so}</b> · mã nháp <code>{d.id}</code></div>
    <TruongMoTa key={`mt-${d.id}`} gt={d.mo_ta} goiY="Khuôn đề của dạng bài này: đề cho gì, hỏi gì, khác các dạng bài cùng nhóm ở đâu…"
      nhan="Mô tả nhận biết" chuThich="Claude dựa vào mô tả này để khớp câu cũ vào đúng dạng bài." onLuu={(m) => lam(() => suaDangBai(d.id, { mo_ta: m }))} />
    <div className="grid grid-cols-2 gap-2">
      <button onClick={() => p.moLyThuyet('db_lt', d.id, d.ten)}
        className="flex flex-col items-start rounded-md border border-indigo-200 bg-indigo-50 px-3 py-2 text-[13px] font-semibold text-indigo-700 hover:bg-indigo-100">
        <span>📖 Lý thuyết</span><span className="text-[11.5px] font-normal">{d.co_ly_thuyet ? 'đã có — bấm để sửa' : 'chưa có — bấm để dán'}</span>
      </button>
      <button onClick={() => p.moLyThuyet('db_vd', d.id, d.ten)}
        className="flex flex-col items-start rounded-md border border-violet-200 bg-violet-50 px-3 py-2 text-[13px] font-semibold text-violet-700 hover:bg-violet-100">
        <span>📝 Ví dụ</span><span className="text-[11.5px] font-normal">{d.co_vi_du ? 'đã có — bấm để sửa' : 'chưa có — bấm để dán'}</span>
      </button>
    </div>
    <button onClick={() => moKho({ loai: 'dang_bai', id: d.id, ten: d.ten })} disabled={d.so_cau === 0}
      className="flex flex-col items-start rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-[13px] font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50">
      <span>📚 Kho câu</span><span className="text-[11.5px] font-normal">{d.so_cau > 0 ? `${d.so_cau} câu (kể cả bản sao) — bấm để xem` : 'chưa có câu nào thuộc dạng bài này'}</span>
    </button>
    <CardMcq x={d} />
    {tinhNangBdm().khoLop && <NutKhoLop d={d} />}
    {tinhNangBdm().khoTest && <NutKhoTest d={d} />}
    {HIEN_KHOP_CU && <DangCuChiTiet ds={d.dang_cu} chuaGan={0} truongHop="① mọi câu tự về dạng bài này (nếu dạng cũ chỉ gắn đúng chỗ này)"
      onGo={goCu({ dangBai: d.id })} />}
    <ChonDich nhan="⇄ Chuyển sang nhóm khác" moTa="Hoặc kéo card thả vào box nhóm khác (cùng chuyên đề)."
      lua={moiO.flatMap((x) => x.o.nhom.filter((y) => y.id !== n.id).map((y) => ({ id: y.id, nhan: `${x.cd.ten} › ${x.o.ten} › #${y.so} ${y.ten}` })))}
      onChon={(id) => void lam(() => chuyenDangBai(d.id, id, null), 'Đã chuyển dạng bài').then(p.onDaXoa)} />
    <button onClick={() => { if (window.confirm(`Nâng «${d.ten}» thành nhóm bài (cùng chuyên đề «${o.ten}», thành nhánh mới)? Lý thuyết + ví dụ gộp thành lý thuyết của nhóm mới.`)) void lam(() => nangDangBai(d.id, cd.id, o.chuyen_de_id), 'Đã nâng thành nhóm bài').then(p.onDaXoa) }}
      className="rounded-md border border-slate-200 px-3 py-2 text-left text-[12.5px] font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-700">
      ⬆ Nâng thành nhóm bài <span className="font-normal text-slate-400">(nhánh mới trong cùng chuyên đề)</span>
    </button>
    <NutXoa nhan="Xoá dạng bài" moTa="Lý thuyết, ví dụ và mô tả mất theo."
      onXoa={() => { if (window.confirm(`Xoá dạng bài «${d.ten}»?`)) void lam(() => xoaDangBai(d.id), 'Đã xoá').then(p.onDaXoa) }} />
  </>)
}

function NutKhoLop({ d }: { d: BdmDangBai }) {
  const n = useContext(DemLopCtx)[d.id]
  return (
    <button onClick={() => moLop({ id: d.id, ten: d.ten })}
      className="flex flex-col items-start rounded-md border border-teal-200 bg-teal-50 px-3 py-2 text-[13px] font-semibold text-teal-700 hover:bg-teal-100">
      <span>🏫 Kho trên lớp</span>
      <span className="text-[11.5px] font-normal">{n && n.giang + n.luyen ? `${n.giang} bài giảng · ${n.luyen} luyện trên lớp — bấm để soạn` : 'chưa có — bấm để thêm bài giảng / luyện trên lớp'}</span>
    </button>
  )
}
function NutKhoTest({ d }: { d: BdmDangBai }) {
  const n = demCuaDangBai(useContext(DemTestCtx), d.id)
  return (
    <button onClick={() => moTest({ loai: 'dang_bai', id: d.id, ten: d.ten })}
      className="flex flex-col items-start rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-[13px] font-semibold text-amber-700 hover:bg-amber-100">
      <span>🎯 Kho Test</span>
      <span className="text-[11.5px] font-normal">{n?.so ? `${n.so} câu${n.so_chon ? ` (${n.so_chon} họ do người chọn)` : ' — tự rơi từ bài test'} — bấm để xem` : 'chưa có — bấm để chọn bài tiêu biểu cho ET · MT'}</span>
    </button>
  )
}
function TruongTen({ gt, onLuu }: { gt: string; onLuu: (t: string) => void }) {
  const [v, setV] = useState(gt)
  const luu = () => { if (v.trim() && v.trim() !== gt) onLuu(v.trim()); else setV(gt) }
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[11.5px] font-semibold uppercase tracking-wide text-slate-500">Tên</span>
      <input value={v} onChange={(e) => setV(e.target.value)} onBlur={luu} onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur() }} className={inp} />
    </label>
  )
}

function TruongMoTa({ gt, goiY, onLuu, nhan = 'Mô tả', chuThich }: { gt: string; goiY: string; onLuu: (m: string) => void; nhan?: string; chuThich?: string }) {
  const [v, setV] = useState(gt)
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[11.5px] font-semibold uppercase tracking-wide text-slate-500">{nhan}</span>
      <textarea value={v} onChange={(e) => setV(e.target.value)} onBlur={() => { if (v.trim() !== gt.trim()) onLuu(v.trim()) }}
        rows={6} placeholder={goiY} className={`${inp} resize-y leading-relaxed`} />
      {chuThich && <span className="text-[11px] text-slate-400">{chuThich} Lưu khi rời ô.</span>}
    </label>
  )
}

// Chọn 1 đích trong danh sách rồi bấm — dùng cho chuyển / gộp / hạ
function ChonDich({ nhan, moTa, lua, onChon, goiY = '— chọn —', gon }: { nhan: string; moTa: string; lua: { id: string; nhan: string }[]; onChon: (id: string) => void; goiY?: string; gon?: boolean }) {
  const [v, setV] = useState('')
  if (!lua.length && !gon) return null
  const nut = (
    <div className="mt-1.5 flex gap-1.5">
      <select value={v} onChange={(e) => setV(e.target.value)} className={`${inp} min-w-0 text-[12.5px]`}>
        <option value="">{goiY}</option>
        {lua.map((x) => <option key={x.id} value={x.id}>{x.nhan}</option>)}
      </select>
      <button disabled={!v} onClick={() => { onChon(v); setV('') }} className="shrink-0 rounded-md bg-slate-700 px-3 text-[12.5px] font-semibold text-white disabled:opacity-40">OK</button>
    </div>
  )
  if (gon) return nut
  return (
    <div className="rounded-md border border-slate-200 p-2.5">
      <div className="text-[12.5px] font-medium text-slate-700">{nhan}</div>
      {moTa && <div className="text-[11px] text-slate-400">{moTa}</div>}
      {nut}
    </div>
  )
}

function HaNhom({ cay, n, onHa }: { cay: BdmCay; n: BdmNhom; onHa: (dich: string) => void }) {
  const lua = cay.chu_de.flatMap((cd) => cd.o.flatMap((x) => x.nhom.filter((y) => y.id !== n.id).map((y) => ({ id: y.id, nhan: `${cd.ten} › ${x.ten} › #${y.so} ${y.ten}` }))))
  const con = n.dang_bai.length
  return <ChonDich nhan="⬇ Hạ thành dạng bài của nhóm khác"
    moTa={`Nhanh hơn: kéo box này thả vào TRONG box nhóm đích. Lý thuyết của nhóm thành lý thuyết của dạng bài.${con ? ` ${con} dạng bài bên trong cũng chuyển sang nhóm đích.` : ''}`}
    lua={lua} onChon={(id) => { if (window.confirm(`Hạ «${n.ten}» thành dạng bài?${con ? `\n\n${con} dạng bài bên trong cũng chuyển sang nhóm đích.` : ''}`)) onHa(id) }} />
}

function NutXoa({ nhan, moTa, onXoa }: { nhan: string; moTa: string; onXoa: () => void }) {
  return (
    <div className="mt-2 border-t border-slate-100 pt-3">
      <button onClick={onXoa} className="text-[12.5px] font-semibold text-rose-600 hover:text-rose-700">🗑 {nhan}</button>
      <div className="text-[11px] text-slate-400">{moTa}</div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════════════════
// Khớp bản đồ cũ: ngăn dạng cũ · nhãn dạng cũ trên box · bảng gán câu
// ════════════════════════════════════════════════════════════════════════════

// Nhãn nhỏ trên box: các dạng cũ đang gắn vào đây
function DangCuGan({ ds, gon }: { ds: BdmDangCuRef[]; gon?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-1 ${gon ? '' : 'border-b border-slate-100 px-4 py-1.5'}`} title="Dạng cũ (bản đồ đang chạy) đã gắn vào đây">
      {ds.map((x) => <span key={x.ma} className="max-w-full truncate rounded bg-amber-50 px-1.5 text-[10.5px] text-amber-800">📦 <TenCT ten={x.ten} /></span>)}
    </div>
  )
}

function DangCuChiTiet({ ds, chuaGan, truongHop, onGo, onGan }: {
  ds: BdmDangCuRef[]; chuaGan: number; truongHop: string; onGo: (ma: string, ten: string) => void; onGan?: () => void
}) {
  return (
    <div className="rounded-md border border-amber-200 bg-amber-50/40 p-2.5">
      <div className="text-[12.5px] font-medium text-slate-700">📦 Dạng cũ gắn vào đây</div>
      <div className="text-[11px] text-slate-400">Trường hợp {truongHop}. Kéo dạng cũ từ ngăn «Bản đồ cũ» thả vào box để gắn thêm.</div>
      {ds.length === 0 && <div className="mt-1 text-[11.5px] text-slate-400">Chưa có.</div>}
      {ds.map((x) => (
        <div key={x.ma} className="mt-1 flex items-center gap-2 text-[12.5px]">
          <span className="flex-1"><MathText>{x.ten}</MathText> <span className="text-[10.5px] text-slate-400">{x.ma}</span></span>
          <button onClick={() => onGo(x.ma, x.ten)} className="text-[11.5px] text-rose-500 hover:text-rose-700">gỡ</button>
        </div>
      ))}
      {onGan && chuaGan > 0 && (
        <button onClick={onGan} className="mt-2 w-full rounded-md bg-rose-600 py-1.5 text-[12.5px] font-semibold text-white hover:bg-rose-700">⚠ Gán {chuaGan} câu chưa có dạng bài →</button>
      )}
    </div>
  )
}

// Ngăn trái: dạng cũ của khối — kéo thả vào dạng bài (①) / nhóm (②) / chuyên đề (③)
function NganCu({ ds, batDauKeo, ketThucKeo, onGo, onDong }: {
  ds: BdmDangCu[] | null
  batDauKeo: (e: DragEvent, k: Keo) => void; ketThucKeo: () => void
  onGo: (id: number, ten: string) => void; onDong: () => void
}) {
  const [chiChuaGan, setChiChuaGan] = useState(true)
  const [q, setQ] = useState('')
  const loc = (ds ?? []).filter((x) => (!chiChuaGan || x.dich.length === 0) && (!q.trim() || boDau(x.ten).includes(boDau(q.trim()))))
  // nhóm theo chủ đề › chuyên đề cũ (chỉ để hiển thị)
  const nhom: { khoa: string; ds: BdmDangCu[] }[] = []
  for (const x of loc) {
    const k = `${x.chu_de} › ${x.chuyen_de}`
    const cuoi = nhom[nhom.length - 1]
    if (cuoi && cuoi.khoa === k) cuoi.ds.push(x); else nhom.push({ khoa: k, ds: [x] })
  }
  return (
    <div className="flex w-[300px] shrink-0 flex-col border-r border-amber-200 bg-amber-50/40">
      <div className="flex items-center gap-2 border-b border-amber-200 px-3 py-2">
        <span className="flex-1 text-[13px] font-semibold text-amber-900">📦 Bản đồ cũ</span>
        <button onClick={onDong} className="text-amber-600 hover:text-amber-900">✕</button>
      </div>
      <div className="space-y-1.5 border-b border-amber-200 px-3 py-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm dạng cũ…" className={`${inp} py-1 text-[12.5px]`} />
        <label className="flex items-center gap-1.5 text-[12px] text-slate-600">
          <input type="checkbox" checked={chiChuaGan} onChange={(e) => setChiChuaGan(e.target.checked)} /> Chỉ hiện dạng cũ chưa gắn
        </label>
        <div className="text-[11px] text-slate-400">Kéo thả vào: card dạng bài ① · box nhóm ② · box chuyên đề ③</div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {!ds && <div className="p-2 text-[12px] text-slate-400">Đang tải…</div>}
        {ds && !loc.length && <div className="p-2 text-[12px] text-emerald-600">{chiChuaGan ? '✓ Mọi dạng cũ của khối đã gắn.' : 'Không có.'}</div>}
        {nhom.map((g) => (
          <div key={g.khoa} className="mb-2">
            <div className="px-1 pb-1 text-[10.5px] font-semibold uppercase tracking-wide text-slate-400"><MathText>{g.khoa}</MathText></div>
            {g.ds.map((x) => (
              <div key={x.ma} draggable onDragStart={(e) => batDauKeo(e, { loai: 'dang_cu', ma: x.ma, ten: x.ten })} onDragEnd={ketThucKeo}
                className={`mb-1 cursor-grab rounded-md border bg-white px-2 py-1.5 active:cursor-grabbing ${x.dich.length ? 'border-slate-200' : 'border-rose-300'}`}>
                <div className="text-[12px] font-medium leading-snug text-slate-800"><MathText>{x.ten}</MathText></div>
                <div className="mt-0.5 flex flex-wrap gap-x-2 text-[10.5px] text-slate-400">
                  <span>{x.ma}</span><span>{x.so_cau} câu</span>{x.so_cum > 0 && <span>{x.so_cum} cụm</span>}
                  {x.dich.length > 0 && x.chua_gan > 0 && <span className="text-rose-600">{x.chua_gan} chưa gán</span>}
                </div>
                {x.dich.map((d) => (
                  <div key={d.id} className="mt-0.5 flex items-center gap-1 text-[10.5px] text-emerald-700">
                    <span className="flex-1 truncate">→ <TenCT ten={d.nhan} /></span>
                    <button onClick={() => onGo(d.id, x.ten)} className="text-rose-400 hover:text-rose-600">gỡ</button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

// Bảng gán câu chưa có dạng bài (② ③): gán cả CỤM CŨ hoặc tích chọn từng CÂU GỐC — bản sao đi theo gốc.
// Sau khi gán: vá danh sách TẠI CHỖ (bỏ câu/cụm vừa gán), không tải lại cả bảng (CLAUDE §2 React).
// Tổng "còn N câu" sau khi gán lấy lại từ DB (không tự trừ ở client — §2.0).
function BangGanCau({ g, onDong, onDaGan }: { g: GanMo; onDong: () => void; onDaGan: (thongBao: string) => void }) {
  const [du, setDu] = useState<BdmCauChuaGan | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [chon, setChon] = useState<Set<string>>(new Set())
  const [dich, setDich] = useState('')
  const [dichCum, setDichCum] = useState<Record<string, string>>({})
  const [ban, setBan] = useState(false)
  const TRANG = 200
  useEffect(() => {
    let song = true
    getCauChuaGan(g.dich, TRANG, 0).then((d) => { if (song) setDu(d) }).catch((e) => { if (song) setLoi(String(e.message ?? e)) })
    return () => { song = false }
  }, [g])
  const taiThem = async () => {
    if (!du) return
    try { const d = await getCauChuaGan(g.dich, TRANG, du.cau.length); setDu({ ...du, cau: [...du.cau, ...d.cau] }) }
    catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  // Ghi → vá danh sách tại chỗ → lấy lại 2 con số tổng từ DB (nền)
  async function gan(viec: () => Promise<void>, bo: (d: BdmCauChuaGan) => BdmCauChuaGan, tb: string) {
    setBan(true); setLoi(null)
    try {
      await viec()
      setDu((d) => (d ? bo(d) : d)); setChon(new Set()); onDaGan(tb)
      const moi = await getCauChuaGan(g.dich, 1, 0)
      setDu((d) => (d ? { ...d, tong_cau: moi.tong_cau, tong_goc: moi.tong_goc } : d))
    }
    catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
    finally { setBan(false) }
  }
  const tenDb = (id: string) => g.lua.find((x) => x.id === id)?.nhan ?? id
  const ganChon = () => {
    const ids = [...chon]
    return gan(() => ganCau(ids, dich), (d) => ({ ...d, cau: d.cau.filter((c) => !chon.has(c.ma_cau)) }),
      `Đã gán ${ids.length} câu gốc vào ${tenDb(dich)}`)
  }
  const ganCaCum = (ma: string) => gan(() => ganCum(ma, dichCum[ma]),
    (d) => ({ ...d, cum: d.cum.filter((c) => c.ma_cum !== ma), cau: d.cau.filter((c) => c.ma_cum !== ma) }),
    `Đã gán cả cụm vào ${tenDb(dichCum[ma])}`)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6" onClick={onDong}>
      <div className="flex max-h-[95vh] w-full max-w-[95vw] flex-col overflow-hidden rounded-xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 bg-rose-600 px-4 py-2.5 text-white">
          <span className="flex-1 text-[14px] font-semibold">Gán câu chưa có dạng bài — <MathText>{g.nhan}</MathText></span>
          {du && <span className="text-[12px] opacity-90">còn {du.tong_cau} câu ({du.tong_goc} câu gốc)</span>}
          <button onClick={onDong} className="ml-2 text-white/80 hover:text-white">✕</button>
        </div>
        {loi && <div className="border-b border-rose-200 bg-rose-50 px-4 py-2 text-[13px] text-rose-700">⚠ {loi}</div>}
        {!g.lua.length && <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-[13px] text-amber-800">Chưa có dạng bài nào ở đích này — tạo dạng bài trước rồi mới gán.</div>}
        {!du ? <div className="p-8 text-center text-[13px] text-slate-400">Đang tải câu…</div> : (
          <div className="min-h-0 flex-1 overflow-y-auto">
            {du.cum.length > 0 && (
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
                <div className="mb-1.5 text-[12px] font-semibold uppercase tracking-wide text-slate-500">Gán cả cụm cũ (cả cụm vào 1 dạng bài)</div>
                {du.cum.map((c) => (
                  <div key={c.ma_cum} className="mb-1 flex items-center gap-2 text-[12.5px]">
                    <span className="w-56 truncate font-medium text-slate-700">{c.ten || `Cụm ${c.thu_tu}`} <span className="font-normal text-slate-400">{c.ma_cum} · {c.so_cau} câu</span></span>
                    <select value={dichCum[c.ma_cum] ?? ''} onChange={(e) => setDichCum({ ...dichCum, [c.ma_cum]: e.target.value })} className={`${inp} flex-1 py-1 text-[12.5px]`}>
                      <option value="">— chọn dạng bài —</option>
                      {g.lua.map((x) => <option key={x.id} value={x.id}>{x.nhan}</option>)}
                    </select>
                    <button disabled={!dichCum[c.ma_cum] || ban} onClick={() => void ganCaCum(c.ma_cum)}
                      className="shrink-0 rounded-md bg-slate-700 px-3 py-1 text-[12.5px] font-semibold text-white disabled:opacity-40">Gán cụm</button>
                  </div>
                ))}
              </div>
            )}
            <div className="divide-y divide-slate-100">
              {du.cau.map((c) => (
                <label key={c.ma_cau} className={`flex cursor-pointer items-start gap-3 px-4 py-2 hover:bg-slate-50 ${chon.has(c.ma_cau) ? 'bg-indigo-50' : ''}`}>
                  <input type="checkbox" className="mt-1" checked={chon.has(c.ma_cau)}
                    onChange={(e) => { const s = new Set(chon); if (e.target.checked) s.add(c.ma_cau); else s.delete(c.ma_cau); setChon(s) }} />
                  <div className="min-w-0 flex-1">
                    <div className="mb-0.5 flex flex-wrap gap-x-2 text-[10.5px] text-slate-400">
                      <span>{c.ma_cau}</span><NutBaoSai maCau={c.ma_cau} /><span>{c.loai_cau}</span><span>dạng cũ {c.ma_dang_cu}</span>
                      {c.ma_cum && <span>cụm {c.ma_cum}</span>}
                      {c.so_ban_sao > 0 && <span className="text-indigo-500">+{c.so_ban_sao} bản sao đi theo</span>}
                    </div>
                    <div className="line-clamp-4 text-[13px] leading-relaxed text-slate-800"><MathText>{c.noi_dung}</MathText></div>
                    {c.anh_de && <img src={c.anh_de} alt="" className="mt-1 max-h-28 rounded border border-slate-200" />}
                  </div>
                </label>
              ))}
            </div>
            {du.cau.length < du.tong_goc && (
              <div className="p-3 text-center"><button onClick={() => void taiThem()} className="text-[12.5px] font-medium text-indigo-600 hover:underline">Tải thêm câu ({du.cau.length}/{du.tong_goc} câu gốc)</button></div>
            )}
            {du.tong_cau === 0 && <div className="p-8 text-center text-[13px] text-emerald-600">✓ Mọi câu ở đây đã có dạng bài.</div>}
          </div>
        )}
        <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-4 py-2.5">
          <span className="text-[12.5px] text-slate-600">Đã chọn <b>{chon.size}</b> câu gốc</span>
          <button onClick={() => setChon(new Set(du?.cau.map((c) => c.ma_cau) ?? []))} className="text-[12px] text-indigo-600 hover:underline">chọn hết đang hiện</button>
          <button onClick={() => setChon(new Set())} className="text-[12px] text-slate-400 hover:underline">bỏ chọn</button>
          <select value={dich} onChange={(e) => setDich(e.target.value)} className={`${inp} ml-auto w-80 py-1 text-[12.5px]`}>
            <option value="">— gán vào dạng bài —</option>
            {g.lua.map((x) => <option key={x.id} value={x.id}>{x.nhan}</option>)}
          </select>
          <button disabled={!chon.size || !dich || ban} onClick={() => void ganChon()}
            className="rounded-md bg-rose-600 px-4 py-1.5 text-[13px] font-semibold text-white disabled:opacity-40">Gán</button>
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════════════════
// Màn bọc — mục riêng «Bản đồ mới» trên cây ERP (CEO 08/10). Chọn khối ở đầu màn; nhớ khối gần nhất (sở thích cá nhân).
// ════════════════════════════════════════════════════════════════════════════
const docKhoi = () => {
  try { const k = localStorage.getItem('bdm.khoi'); return k && (KHOI_OPTIONS as readonly string[]).includes(k) ? k : DEFAULT_KHOI } catch { return DEFAULT_KHOI }
}
/** Vùng Hình–Luyện trong Bản đồ mới: nạp lưới Hình của khối rồi mở màn Cây nhánh, lọc theo chủ đề đang chọn. */
function HinhLuyenTrongBanDo({ khoi, chuDeId }: { khoi: string; chuDeId: string }) {
  const [L, setL] = useState<Luoi | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const nap = useCallback(async () => {
    try { setLoi(null); setL(await loadLuoi(khoi)) } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }, [khoi])
  useEffect(() => { void nap() }, [nap])
  if (loi) return <div className="p-8 text-sm text-rose-600">Không tải được lưới Hình: {loi}</div>
  if (!L) return <div className="flex h-full items-center justify-center text-sm text-slate-400">Đang tải mô hình…</div>
  return <div className="h-full min-h-0 overflow-hidden p-5 max-md:p-2"><CayNhanh L={L} khoi={khoi} reload={nap} chuDeId={chuDeId} /></div>
}

// Môn đang soạn (Thùy 29/10: KHTN có bản đồ mới riêng). Nhớ lựa chọn gần nhất (sở thích cá nhân).
const DS_MON_BDM: BdmMon[] = ['Toán', 'KHTN', 'Vật lý', 'Hóa học']
const docMon = (): BdmMon => {
  try { const m = localStorage.getItem('bdm.mon'); return (DS_MON_BDM as string[]).includes(m ?? '') ? (m as BdmMon) : 'Toán' } catch { return 'Toán' }
}
export default function BanDoMoiScreen() {
  const [khoi, setKhoi] = useState<string>(docKhoi)
  // 16/11: môn trên thanh chọn = môn có bản đồ mới ∩ quyền môn; môn nhớ ở máy mà ngoài quyền (hoặc chưa nhớ ⇒ 'Toán') thì lấy môn đầu trong quyền
  const quyenMon = useMonScope()
  const dsMon = DS_MON_BDM.filter((m) => quyenMon.allowed(m))
  const [monChon, setMon] = useState<BdmMon>(docMon)
  const mon: BdmMon = dsMon.includes(monChon) || !dsMon.length ? monChon : dsMon[0]
  datMonBdm(mon)   // đặt TRƯỚC khi màn con tải cây (mọi hàm banDoMoi.ts đọc bộ bảng của môn này)
  useEffect(() => { try { localStorage.setItem('bdm.mon', mon) } catch { /* bỏ qua */ } }, [mon])
  // KHÔNG reset môn khi rời màn bằng effect cleanup: StrictMode chạy cleanup ngay lần dựng đầu ⇒ cây tải nhầm bộ Toán (dính 29/10).
  // Chỗ khác dùng lib này chỉ có KhoTrenLopModal — chỉ mở được trong màn Toán (tn.khoLop).
  useEffect(() => { try { localStorage.setItem('bdm.khoi', khoi) } catch { /* trình duyệt chặn lưu — bỏ qua */ } }, [khoi])
  const chonKhoi = (
    <span className="flex items-center gap-0.5">
      <span className="mr-2 flex shrink-0 gap-0.5 rounded-lg bg-slate-100 p-0.5">
        {dsMon.map((m) => (
          <button key={m} onClick={() => setMon(m)}
            className={`whitespace-nowrap rounded-md px-2.5 py-0.5 text-xs font-semibold ${mon === m ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>{m}</button>
        ))}
      </span>
      <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Khối</span>
      {KHOI_OPTIONS.map((k) => (
        <button key={k} onClick={() => setKhoi(k)}
          className={`h-7 min-w-7 rounded-md px-1.5 text-xs font-semibold transition ${khoi === k
            ? (k.endsWith('T') ? 'bg-violet-600 text-white' : 'bg-indigo-600 text-white')
            : (k.endsWith('T') ? 'text-violet-600 hover:bg-violet-50' : 'text-slate-500 hover:bg-slate-100')}`}>{k}</button>
      ))}
    </span>
  )
  return <div className="h-full min-h-0 bg-[#fafafb]"><BanDoMoi key={mon + khoi} khoi={khoi} dauMan={chonKhoi} /></div>
}

function ThuTuChuDe({ cay, cd, lam }: { cay: BdmCay; cd: BdmChuDe; lam: (viec: () => Promise<unknown>, xong?: string) => Promise<void> }) {
  const ids = cay.chu_de.map((c) => c.id)
  const i = ids.indexOf(cd.id)
  const doi = (d: -1 | 1) => {
    const moi = [...ids]; [moi[i], moi[i + d]] = [moi[i + d], moi[i]]
    void lam(() => sapXep('chu_de', moi), 'Đã đổi thứ tự chủ đề')
  }
  return (
    <div className="flex items-center gap-2 text-[12.5px] text-slate-600">
      <span>Thứ tự trong khối: <b>{i + 1}</b>/{ids.length}</span>
      <button disabled={i <= 0} onClick={() => doi(-1)} className="rounded border border-slate-200 px-2 py-0.5 disabled:opacity-30">▲ lên</button>
      <button disabled={i >= ids.length - 1} onClick={() => doi(1)} className="rounded border border-slate-200 px-2 py-0.5 disabled:opacity-30">▼ xuống</button>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════════════════
// KHO CỦA DẠNG BÀI / NHÓM / RỔ CHƯA KHỚP — danh sách câu thật, phân trang 40 (fn_bdm_kho_cau, mig 202610181756).
// Duyệt/sửa nội dung câu vẫn ở ✅ Duyệt kho và màn Kho. Thùy 27/10: mỗi câu có ↪ Chuyển dạng (sang dạng bài khác, kèm bản sao)
// và 🗑 Xoá (kho rác) — luật chặn ở DB; xong thì vá danh sách tại chỗ + tải ngầm (không trắng màn) + báo bản đồ cập nhật số câu.
// ════════════════════════════════════════════════════════════════════════════
const LOC_KHO: { id: KhoCauLoc; nhan: string }[] = [
  { id: 'tat_ca', nhan: 'Tất cả' }, { id: 'chua_duyet', nhan: 'Chưa duyệt' }, { id: 'da_duyet', nhan: 'Đã duyệt' }, { id: 'kho_chuan', nhan: 'Kho chuẩn' },
]
const KHONG_NHAN: string[] = []   // mảng rỗng CỐ ĐỊNH — bộ lọc nhãn chưa bật
const NHAN_LOAI: Record<string, string> = { trac_nghiem: 'Trắc nghiệm', dung_sai: 'Đúng/Sai', tra_loi_ngan: 'Trả lời ngắn', tu_luan: 'Tự luận' }
function KhoModal({ mo, khoi, cay, onDong, onDaDoi, onDoi }: { mo: KhoMo; khoi: string; cay: BdmCay | null; onDong: () => void; onDaDoi: () => void; onDoi?: (m: KhoMo) => void }) {
  // ◀ Dạng trước / Dạng sau ▶ (Thùy 13/11 "không phải thoát ra bản đồ rồi chuyển dạng"): đi theo thứ tự dạng bài trên cây CẢ KHỐI
  // (chủ đề › chuyên đề › nhóm › dạng bài, đúng thứ tự màn bản đồ). Hình–Học: theo danh sách bài học của vùng mà popup đã mang (mo.hinh.bais).
  const chuoi = useMemo((): { id: string; ten: string; so: string; so_cau: number | null }[] => (mo.loai !== 'dang_bai' ? []
    : mo.hinh ? mo.hinh.bais.map((b, i) => ({ id: b.id, ten: b.ten, so: String(i + 1), so_cau: null }))
    : cay ? cay.chu_de.flatMap((cd) => [...cd.o].sort((a, b) => a.so - b.so).flatMap((o) => o.nhom.flatMap((n) => n.dang_bai.map((d) => ({ id: d.id, ten: d.ten, so: `${n.so}.${d.so}`, so_cau: d.so_cau })))))
    : []), [mo.loai, mo.hinh, cay])
  const viTri = chuoi.findIndex((x) => x.id === mo.id)
  const diToi = (i: number) => { const x = chuoi[i]; if (!x || !onDoi) return; setChuyen(null); setSua(null); onDoi({ loai: 'dang_bai', id: x.id, ten: x.ten, hinh: mo.hinh }) }
  const nhanDi = (i: number) => { const x = chuoi[i]; return x ? `${x.so} ${x.ten}${x.so_cau == null ? '' : ` (${x.so_cau} câu)`}` : undefined }
  const [loc, setLoc] = useState<KhoCauLoc>('tat_ca')
  const [rows, setRows] = useState<KhoCauRow[]>([])
  const [tong, setTong] = useState(0)
  // ── NHÃN LỌC (Thùy 23/11, spec-kho-cau-hoi §14) — chỉ kho của BÀI HỌC Hình–Học; popup kho của Đại / rổ khác không gọi gì.
  // Lọc "đủ mọi nhãn đang bật" chạy ở DB (kho phân trang 40 câu); gán / gỡ vá đúng thẻ tại chỗ, số trên thanh tải nền.
  const coNhan = !!mo.hinh && mo.loai === 'dang_bai'
  const NL = useNhanLoc('hinh_hoc', coNhan ? mo.id : null, coNhan)
  const [batNhan, setBatNhan] = useState<{ id: string; ds: string[] }>({ id: mo.id, ds: [] })
  const nhanBat = coNhan && batNhan.id === mo.id ? batNhan.ds : KHONG_NHAN   // đổi bài học (◀ ▶) ⇒ bộ lọc về rỗng, không tải 2 lần
  const [chonNhieu, setChonNhieu] = useState(false)
  const [tick, setTick] = useState<Set<string>>(new Set())          // mã gốc các bài đang tick
  const [hop, setHop] = useState<{ neo: DOMRect; ma: string[] } | null>(null)
  const [quanLy, setQuanLy] = useState(false)
  useEffect(() => { setChonNhieu(false); setTick(new Set()); setHop(null) }, [mo.id, mo.loai])
  const nhanCua = (ma: string) => rows.find((x) => x.ma_nhan === ma)?.nhan_loc ?? []
  const datNhan = async (ma: string[], n: NhanLoc, bat: boolean) => {
    const doi = await NL.gan(ma, n.id, bat)
    const roi = !bat && nhanBat.includes(n.id)   // gỡ đúng nhãn đang lọc ⇒ bài không còn khớp, rời danh sách
    if (roi) setTong((t) => Math.max(0, t - rows.filter((x) => x.ma_nhan && doi.includes(x.ma_nhan)).length))
    setRows((a) => roi ? a.filter((x) => !(x.ma_nhan && doi.includes(x.ma_nhan)))
      : a.map((x) => (x.ma_nhan && doi.includes(x.ma_nhan) ? { ...x, nhan_loc: doiNhan(x.nhan_loc, n.id, bat) } : x)))
    void NL.tai()
  }
  const dauNhan = (r: KhoCauRow): { tick?: ReactNode; nhan?: ReactNode } => {
    if (!coNhan || !r.ma_nhan) return {}
    const ma = r.ma_nhan, goc = r.la_goc   // bản sao dùng chung nhãn với câu gốc ⇒ chỉ xem, gán / gỡ ở câu gốc
    return {
      tick: chonNhieu && goc ? <OTickBai on={tick.has(ma)} onDoi={() => setTick((s) => { const n = new Set(s); if (n.has(ma)) n.delete(ma); else n.add(ma); return n })} /> : undefined,
      nhan: <NhanCuaBai ds={NL.ds} ids={r.nhan_loc} onGo={goc ? (n) => void datNhan([ma], n, false).catch((e) => setLoi(e instanceof Error ? e.message : String(e))) : undefined}
        onThem={goc ? (neo) => setHop({ neo, ma: [ma] }) : undefined} />,
    }
  }
  const [dang, setDang] = useState(true)
  const [loi, setLoi] = useState<string | null>(null)
  const [tb, setTb] = useState<string | null>(null)
  // ── KHO TEST (Thùy 01/12, spec-kho-cau-hoi §16): dấu ★ + nút ☆ / ★ trên câu GỐC của trang đang hiện. Dấu hỏi DB một lượt cho các mã
  // chưa hỏi (fn_kho_test_cua_ma — kèm quyền + lý do chưa cho vào được); cho vào / bỏ ra đổi dấu cả họ ⇒ hỏi lại dấu cả trang.
  const coTest = tinhNangBdm().khoTest
  const khoHoi = mo.hinh ? 'hinh_hoc' as const : 'toan' as const
  const [dauTest, setDauTest] = useState<Map<string, DauTest>>(new Map())
  const daHoi = useRef<Set<string>>(new Set())
  useEffect(() => {
    if (!coTest) return
    const thieu = rows.map((r) => r.ma_cau).filter((m) => !daHoi.current.has(m)).slice(0, 500)
    if (!thieu.length) return
    thieu.forEach((m) => daHoi.current.add(m))
    dauKhoTest(khoHoi, thieu).then((m) => setDauTest((p) => { const n = new Map(p); m.forEach((v, k) => n.set(k, v)); return n })).catch(() => { /* dấu chỉ để xem — lỗi thì thôi */ })
  }, [rows]) // eslint-disable-line react-hooks/exhaustive-deps
  const doiTest = async (r: KhoCauRow, bat: boolean) => {
    const d = dauTest.get(r.ma_cau); if (!d) return
    try {
      const kq = await ganKhoTest(d.kho, [r.ma_cau], bat)
      if (kq.loi.length) { setLoi(kq.loi.map((x) => `${x.ma}: ${x.loi}`).join(' · ')); return }
      setDauTest(await dauKhoTest(khoHoi, rows.map((x) => x.ma_cau).slice(0, 500)))
      setTb(bat ? `Đã cho ${r.bai_y ?? r.ma_cau} vào Kho Test (kèm bản sao)` : `Đã bỏ ${r.bai_y ?? r.ma_cau} ra khỏi Kho Test`); setTimeout(() => setTb(null), 2500)
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  const dauCauTest = (r: KhoCauRow): ReactNode => {
    const d = coTest ? dauTest.get(r.ma_cau) : undefined
    if (!d) return null
    const co = laCauTest(d)
    return (<>
      {co && <span title={d.chon ? 'Người chọn vào Kho Test (cả họ gốc–bản sao)' : 'Tự vào Kho Test vì đã nằm trong một bài test'}
        className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10.5px] font-semibold text-amber-700">★ Kho Test{d.chon ? '' : ' · từ bài test'}</span>}
      {d.duoc_sua && r.la_goc && (co
        ? <button onClick={() => void doiTest(r, false)} title="Bỏ ra khỏi Kho Test — câu về lại kho bài tập" className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-700 hover:bg-amber-100">★ Bỏ ra</button>
        : <button onClick={() => void doiTest(r, true)} disabled={!!d.loi} title={d.loi ? `Chưa cho vào được: ${d.loi}` : 'Cho vào Kho Test — cả câu gốc và bản sao; câu rời kho luyện của học sinh'}
            className="rounded border border-amber-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-amber-700 hover:bg-amber-50 disabled:opacity-40">☆ Kho Test</button>)}
    </>)
  }
  // ── TAG ⭐ / 🔁 / 🖼 (Thùy 05/12, spec-kho-cau-hoi §17): phạm vi như Kho Test (§17.1) ⇒ cùng cờ registry. Dấu hỏi DB một lượt cho trang
  // đang hiện; nút chỉ khi DB nói được sửa (trưởng khối đúng khối trở lên). Lọc theo tag chạy ở DB (một dạng bài / nhóm / bài học).
  const coTag = coTest
  const TC = useTagCau(coTag ? khoHoi : null, rows.map((r) => r.ma_cau))
  const coSuaTag = useMemo(() => [...TC.dau.values()].some((d) => d.duoc_sua), [TC.dau])
  const coLocTag = coTag && (mo.loai === 'dang_bai' || (!mo.hinh && mo.loai === 'nhom'))
  const [tagLoc, setTagLoc] = useState<{ id: string; t: TagLoc }>({ id: mo.id, t: '' })
  const tagBat: TagLoc = coLocTag && tagLoc.id === mo.id ? tagLoc.t : ''   // đổi dạng (◀ ▶) ⇒ lọc tag về Tất cả
  const [demTag, setDemTag] = useState<{ id: string; d: { standard: number; giai_lai: number; ve_lai: number } } | null>(null)
  const demLai = () => {
    if (!coLocTag) return
    const id = mo.id
    demTagNut(khoHoi, mo.loai as 'dang_bai' | 'nhom', id).then((d) => setDemTag({ id, d })).catch(() => { /* số trên thanh chỉ để xem */ })
  }
  useEffect(demLai, [mo.id, mo.loai, coLocTag]) // eslint-disable-line react-hooks/exhaustive-deps
  const baoTb = (s: string) => { setTb(s); setTimeout(() => setTb(null), 2500); demLai() }
  const baoLoi = (s: string) => setLoi(s)
  const dauThe = (r: KhoCauRow): { tick?: ReactNode; nhan?: ReactNode; hop?: ReactNode } => {
    const x = dauNhan(r), t = dauCauTest(r)
    const d = coTag ? TC.dau.get(r.ma_cau) : undefined
    const o = x.tick ?? (chonNhieu && coSuaTag && r.la_goc ? <OTickBai on={tick.has(khoaTick(r))} onDoi={() => doiTick(khoaTick(r))} /> : undefined)
    return {
      tick: o,
      nhan: x.nhan || t || d ? <>{x.nhan}{t}<DauTagCau d={d} /><NutTagCau d={d} ma={r.ma_cau} laGoc={r.la_goc} api={TC} onLoi={baoLoi} onTb={baoTb}
        onChuyen={r.la_goc && d ? () => setCk({ lo: [{ kho: d.kho, ma: [r.ma_cau] }], nhan: r.bai_y ?? r.ma_cau, tu: laCauTest(dauTest.get(r.ma_cau)) ? 'test' : 'bai_tap' }) : undefined} /></> : undefined,
      hop: d ? <HopTagCau d={d} ma={r.ma_cau} api={TC} onLoi={baoLoi} onTb={baoTb} /> : undefined,
    }
  }
  // Chọn nhiều dùng chung cho nhãn (§14) và tag: khoá = mã gốc của bài (nhãn) hoặc mã câu gốc (Đại / HGT)
  const khoaTick = (r: KhoCauRow) => r.ma_nhan ?? r.ma_cau
  const doiTick = (k: string) => setTick((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n })
  const tagLoat = async (viec: 'st_bat' | 'st_go' | LoaiLamLai, ghiChu?: string) => {
    const ma = [...tick].map((k) => rows.find((x) => x.la_goc && khoaTick(x) === k)?.ma_cau).filter((m): m is string => !!m)
    const theoKho = new Map<KhoTag, string[]>()
    for (const m of ma) { const k = TC.dau.get(m)?.kho; if (k) theoKho.set(k, [...(theoKho.get(k) ?? []), m]) }
    const loi: string[] = []
    try {
      for (const [k, ds] of theoKho) {
        const l = viec === 'st_bat' || viec === 'st_go' ? await TC.standard(k, ds, viec === 'st_bat') : await TC.lamLai(k, ds, viec, true, ghiChu)
        if (l) loi.push(l)
      }
      if (loi.length) setLoi(loi.join(' · '))
      else baoTb(viec === 'st_bat' ? `Đã gắn ⭐ Standard cho ${ma.length} câu` : viec === 'st_go' ? `Đã gỡ ⭐ Standard ở ${ma.length} câu` : `Đã gửi ${ma.length} câu vào hàng ✎ Cần sửa`)
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  // ⇄ CHUYỂN KHO (§17.4): một câu (nút trên thẻ — bài nhiều ý Hình bấm ở đầu thẻ, cả chuỗi đi) hoặc cả loạt đang tick.
  // Xong: câu sang Kho trên lớp ⇒ rời danh sách tại chỗ; Bài tập ⇄ Test ⇒ hỏi lại dấu ★ của trang (giữ mã, câu vẫn ở đây).
  const [ck, setCk] = useState<{ lo: { kho: KhoTag; ma: string[] }[]; nhan: string; tu: DichKho | null } | null>(null)
  const chuyenLoat = () => {
    const ma = [...tick].map((k) => rows.find((x) => x.la_goc && khoaTick(x) === k)?.ma_cau).filter((m): m is string => !!m)
    const theoKho = new Map<KhoTag, string[]>()
    for (const m of ma) { const k = TC.dau.get(m)?.kho; if (k) theoKho.set(k, [...(theoKho.get(k) ?? []), m]) }
    setCk({ lo: [...theoKho].map(([kho, ds]) => ({ kho, ma: ds })), nhan: `${ma.length} mục đã chọn`, tu: null })
  }
  const sauChuyen = (kq: KetQuaChuyen, dich: DichKho) => {
    if (!kq.ok.length) return
    setTick(new Set())
    if (dich === 'lop') {
      const roi = new Set(kq.ok.map((x) => { const r = rows.find((y) => y.ma_cau === x.ma); return r ? khoaTick(r) : x.ma }))
      setTong((t) => Math.max(0, t - rows.filter((x) => roi.has(khoaTick(x))).length))
      setRows((a) => a.filter((x) => !roi.has(khoaTick(x))))
    } else {
      dauKhoTest(khoHoi, rows.map((x) => x.ma_cau).slice(0, 500)).then(setDauTest).catch(() => { /* dấu chỉ để xem */ })
    }
    baoTb(`Đã chuyển ${kq.ok.length} mục sang ${dich === 'lop' ? 'Kho trên lớp' : dich === 'test' ? 'Kho Test' : 'Kho bài tập'}`)
    onDaDoi()
  }
  const [chuyen, setChuyen] = useState<KhoCauRow | null>(null)   // câu đang chọn dạng bài đích
  const [chuyenBai, setChuyenBai] = useState<string | null>(null)   // bài nhiều ý Hình–Học đang chọn bài học đích (cả bài đi, Thùy 16/12)
  // ✎ Sửa (Thùy 08/11 "kho câu cần cho sửa") — mở đúng màn sửa có sẵn: CauModal (câu thường) · DungSaiModal (Đúng/Sai)
  const [sua, setSua] = useState<{ cau: CauHoi; tbl: string } | null>(null)
  const [dsOpts, setDsOpts] = useState<{ id: string; label: string; sub: string }[]>([])
  const [suaY, setSuaY] = useState<KhoCauRow | null>(null)   // ý của bài nhiều ý đang sửa (màn riêng — đề ý do trigger ghép, không sửa thẳng noi_dung)
  const moSua = async (r: KhoCauRow) => {
    if (r.bai_y) { setSuaY(r); return }
    try {
      const x = await layCauDeSua(r.ma_cau, mo.hinh ? 'hinh_hoc_cau_hoi' : undefined)
      if (x.cau.loai_cau === 'dung_sai') setDsOpts(await listDangOptions(x.tbl).catch(() => []))
      setSua(x)
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  // Lưu xong: đọc lại đúng câu đó rồi vá thẻ tại chỗ (CLAUDE.md §2 — không tải lại cả danh sách)
  const daSua = async (maCau: string, tbl: string) => {
    setSua(null)
    try {
      const { cau } = await layCauDeSua(maCau, tbl)
      setRows((a) => a.map((x) => x.ma_cau === maCau ? { ...x, loai_cau: cau.loai_cau, noi_dung: cau.noi_dung, lua_chon: cau.lua_chon ?? null,
        menh_de: (cau as unknown as { menh_de?: KhoCauRow['menh_de'] }).menh_de ?? null, dap_an: cau.dap_an, loi_giai: cau.loi_giai,
        anh_de: cau.anh_de ?? null, anh_dap_an: cau.anh_dap_an ?? null, da_duyet: cau.da_duyet,
        kho_chuan: (cau as unknown as { kho_chuan?: boolean }).kho_chuan ?? x.kho_chuan } : x))
      setTb(`Đã lưu ${maCau}`); setTimeout(() => setTb(null), 2500)
      onDaDoi()
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  // Sau 1 thao tác: bỏ câu khỏi danh sách tại chỗ, tải ngầm trang đầu (bản sao đi theo / tổng mới), báo bản đồ đếm lại
  const xong = (maCau: string, boKhoiDs: boolean, thongBao: string) => {
    if (boKhoiDs) setRows((a) => a.filter((x) => x.ma_cau !== maCau))
    setTb(thongBao); setTimeout(() => setTb(null), 2500)
    tai(0); onDaDoi()
  }
  const doiDang = async (r: KhoCauRow, dangBai: string) => {
    setChuyen(null)
    try {
      const kq = mo.hinh ? await chuyenCauHinhSangBai(r.ma_cau, dangBai, true) : await chuyenCauSangDang(r.ma_cau, dangBai, true)
      const roi = (mo.loai === 'dang_bai' && dangBai !== mo.id) || mo.loai === 'de_xuat' || mo.loai === 'thieu_dang' || mo.loai === 'chua_khop'
      xong(r.ma_cau, roi, `Đã chuyển ${kq.so_cau > 1 ? `${kq.so_cau} câu (kèm bản sao)` : 'câu'} sang «${kq.ten}»`)
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  // ↪ Chuyển cả bài nhiều ý: mọi ý đi cùng (trigger ghép ép ý mang dạng của bài) ⇒ rời danh sách theo bai_y, vá tại chỗ rồi tải ngầm
  const doiDangBai = async (baiY: string, maBai: string) => {
    setChuyenBai(null)
    try {
      const kq = await chuyenBaiYHinhSangBai(baiY, maBai)
      const roi = (mo.loai === 'dang_bai' && maBai !== mo.id) || mo.loai === 'de_xuat' || mo.loai === 'thieu_dang' || mo.loai === 'chua_khop'
      if (roi) setRows((a) => a.filter((x) => x.bai_y !== baiY))
      setTb(`Đã chuyển bài ${baiY} (${kq.so_cau} ý${kq.so_ban_sao ? ` + ${kq.so_ban_sao} bản sao` : ''}) sang «${kq.ten}»`); setTimeout(() => setTb(null), 3500)
      tai(0); onDaDoi()
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  const xoa = async (r: KhoCauRow, caBanSao: boolean) => {
    try {
      const n = mo.hinh ? await xoaCauHinh(r.ma_cau, caBanSao) : await xoaCauKho(r.ma_cau, caBanSao)
      xong(r.ma_cau, true, `Đã đưa ${n} câu vào kho rác (khôi phục được ở Kho rác)`)
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  // Duyệt thẳng trong popup Kho — vá tại chỗ, không roi khỏi danh sách (câu vẫn thuộc dạng này).
  // `kho_chuan` do DB tự tính (generated) nên state không đoán — chờ reload trang thì sẽ đúng.
  const doiDuyet = async (r: KhoCauRow, duyet: boolean) => {
    try {
      await duyetCauAuto(r.ma_cau, duyet)
      setRows((a) => a.map((x) => x.ma_cau === r.ma_cau ? { ...x, da_duyet: duyet } : x))
      setTb(duyet ? `Đã duyệt ${r.ma_cau}` : `Đã bỏ duyệt ${r.ma_cau}`); setTimeout(() => setTb(null), 2500)
      onDaDoi()
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) }
  }
  const req = useRef(0)
  const TRANG = 40
  const tai = (batDau: number) => {
    const my = ++req.current
    setDang(true); setLoi(null)
    ;(tagBat ? (mo.hinh ? getKhoCauHinhTag(mo.id, loc, tagBat, TRANG, batDau, nhanBat) : getKhoCauTag(mo.loai as 'dang_bai' | 'nhom', mo.id, loc, tagBat, TRANG, batDau))
      : mo.hinh ? getKhoCauHinh(mo.loai as 'dang_bai' | 'dung_sai' | 'de_xuat' | 'chua_khop', mo.id, loc, TRANG, batDau, nhanBat) : getKhoCau(mo.loai, mo.id, loc, TRANG, batDau))
      .then((r) => { if (my !== req.current) return; setRows((a) => (batDau === 0 ? r : [...a, ...r])); if (r.length) setTong(r[0].tong) })
      .catch((e) => { if (my === req.current) setLoi(e instanceof Error ? e.message : String(e)) })
      .finally(() => { if (my === req.current) setDang(false) })
  }
  const khoaNhan = nhanBat.join(',')
  useEffect(() => { setRows([]); setTong(0); tai(0) }, [mo.loai, mo.id, loc, khoaNhan, tagBat]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') onDong() }
    window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f)
  }, [onDong])
  const tieuDe = mo.loai === 'dung_sai' ? 'Kho Đúng/Sai của chủ đề' : mo.loai === 'chua_khop' ? 'Chưa khớp dạng bài' : mo.loai === 'de_xuat' ? 'AI đề xuất — chờ duyệt' : mo.loai === 'thieu_dang' ? 'Thiếu dạng bài' : mo.loai === 'nhom' ? 'Kho của nhóm' : 'Kho của dạng bài'
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/40 p-6 max-md:p-0" onClick={onDong}>
      <div className="flex h-full max-h-[95vh] w-full max-w-[95vw] flex-col overflow-hidden rounded-xl bg-slate-50 shadow-2xl max-md:max-h-none max-md:max-w-none max-md:rounded-none" onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-4 py-2.5 max-md:gap-x-2 max-md:gap-y-1.5 max-md:px-3 max-md:py-2">
          <span className="text-[14px] font-semibold text-slate-900">📚 {tieuDe}</span>
          {viTri >= 0 && onDoi && (
            <span className="flex shrink-0 items-center gap-1">
              <button onClick={() => diToi(viTri - 1)} disabled={viTri <= 0} title={viTri > 0 ? `Dạng trước: ${nhanDi(viTri - 1)}` : undefined}
                className="rounded-md border border-slate-300 px-2 py-0.5 text-[12px] font-medium text-slate-600 hover:border-indigo-400 hover:text-indigo-700 disabled:opacity-30">◀ Dạng trước</button>
              <span className="text-[11.5px] text-slate-400">{chuoi[viTri].so} · {viTri + 1}/{chuoi.length}</span>
              <button onClick={() => diToi(viTri + 1)} disabled={viTri >= chuoi.length - 1} title={viTri < chuoi.length - 1 ? `Dạng sau: ${nhanDi(viTri + 1)}` : undefined}
                className="rounded-md border border-slate-300 px-2 py-0.5 text-[12px] font-medium text-slate-600 hover:border-indigo-400 hover:text-indigo-700 disabled:opacity-30">Dạng sau ▶</button>
            </span>
          )}
          <span className="min-w-0 flex-1 truncate text-[13px] text-slate-600 max-md:order-1 max-md:basis-full"><MathText>{mo.ten}</MathText></span>
          <span className="text-[12px] text-slate-500"><b>{tong}</b> câu{rows.length < tong ? ` · đang hiện ${rows.length}` : ''}</span>
          <span className="flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5 max-md:order-2 max-md:w-full max-md:[&>button]:flex-1">
            {LOC_KHO.map((x) => (
              <button key={x.id} onClick={() => setLoc(x.id)}
                className={`rounded-md px-2 py-0.5 text-[12px] font-medium ${loc === x.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>{x.nhan}</button>
            ))}
          </span>
          <button onClick={onDong} className="rounded-md px-2 py-1 text-[13px] text-slate-500 hover:bg-slate-100 max-md:ml-auto">✕</button>
        </div>
        {coNhan && (
          <ThanhNhan className="border-b border-slate-200 bg-white px-4 py-2 max-md:px-3" ds={NL.ds} so={(n) => n.so_bai} bat={nhanBat} onBat={(ds) => setBatNhan({ id: mo.id, ds })}
            phai={<>
              <button onClick={() => { setChonNhieu((v) => !v); setTick(new Set()) }} title="Tick nhiều bài rồi gán / gỡ một nhãn cho cả loạt"
                className={`rounded-md border px-2 py-0.5 text-[12px] font-medium ${chonNhieu ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700'}`}>☑ Chọn nhiều</button>
              <button onClick={() => setQuanLy(true)} title="Danh sách nhãn: đổi tên · đổi màu · xoá" className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[12px] font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-700">⚙ Nhãn</button>
            </>} />
        )}
        {(coLocTag || (coSuaTag && !coNhan)) && (
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-4 py-1.5 max-md:px-3">
            {coLocTag && <ThanhLocTag loc={tagBat} dem={demTag?.id === mo.id ? demTag.d : null} onLoc={(t) => setTagLoc({ id: mo.id, t })} />}
            {coSuaTag && !coNhan && <button onClick={() => { setChonNhieu((v) => !v); setTick(new Set()) }} title="Tick nhiều câu rồi gắn ⭐ / 🔁 / 🖼 cho cả loạt"
              className={`ml-auto rounded-md border px-2 py-0.5 text-[12px] font-medium ${chonNhieu ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700'}`}>☑ Chọn nhiều</button>}
          </div>
        )}
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 max-md:p-2.5">
          {loi && <div className="rounded-md bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi} <button onClick={() => setLoi(null)} className="ml-2 underline">ẩn</button></div>}
          {NL.loi && coNhan && <div className="rounded-md bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">Nhãn lọc: {NL.loi}</div>}
          {tb && <div className="rounded-md bg-emerald-50 px-3 py-2 text-[12.5px] text-emerald-700">✓ {tb}</div>}
          {!dang && !loi && rows.length === 0 && <div className="py-10 text-center text-[13px] text-slate-400">{nhanBat.length ? 'Không bài nào có đủ các nhãn đang bật.' : `Không có câu nào${loc !== 'tat_ca' || tagBat ? ' ở bộ lọc này' : ''}.`}</div>}
          {/* Hình–Học bài nhiều ý (Thùy 09/11): các ý CÙNG BÀI đứng liền nhau (DB xếp sẵn) ⇒ gom 1 thẻ kiểu kho Hình–Luyện; câu thường như cũ */}
          {gomBaiY(rows).map((g) => g.length > 1 || g[0].bai_y
            ? <BaiYKho key={g[0].bai_y + ':' + g[0].ma_cau} ys={g} {...dauThe(g[0])} onChuyen={mo.hinh && g[0].bai_y ? () => setChuyenBai(g[0].bai_y as string) : undefined} onXoa={(r, ca) => void xoa(r, ca)} onDuyet={(r, d) => void doiDuyet(r, d)} onSua={(r) => void moSua(r)}
              onThemY={async (baiY, cauHoi, daBiet, sau) => { try { await themYVaoBai(baiY, cauHoi, daBiet, sau); setTb('Đã thêm ý mới'); setTimeout(() => setTb(null), 2500); tai(0); onDaDoi(); return true } catch (e) { setLoi(e instanceof Error ? e.message : String(e)); return false } }}
              onDoiThuTu={async (baiY, ds) => { try { await doiThuTuYCuaBai(baiY, ds); tai(0); onDaDoi() } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) } }} />
            : <CauKho key={g[0].ma_cau} r={g[0]} {...dauThe(g[0])} nhom={mo.loai === 'nhom'} onChuyen={mo.loai === 'dung_sai' || g[0].loai_cau === 'dung_sai' ? undefined : () => setChuyen(g[0])} onXoa={(ca) => void xoa(g[0], ca)} onDuyet={(d) => void doiDuyet(g[0], d)} onSua={() => void moSua(g[0])} />)}
          {dang && <div className="py-3 text-center text-[12.5px] text-slate-400">Đang tải…</div>}
          {!dang && rows.length < tong && (
            <button onClick={() => tai(rows.length)} className="mx-auto block rounded-md border border-slate-300 bg-white px-4 py-1.5 text-[12.5px] font-medium text-slate-700 hover:border-indigo-300">Tải thêm {Math.min(TRANG, tong - rows.length)} câu</button>
          )}
          {chonNhieu && coSuaTag && (() => {
            const dangHien = [...new Set(rows.filter((x) => x.la_goc).map(khoaTick))]
            return <ThanhChonTag so={tick.size} soHien={dangHien.length} lamLai onTag={tagLoat} onChonHet={() => setTick(new Set(dangHien))} onChuyen={chuyenLoat}
              onBo={() => setTick(new Set())} onXong={() => { setChonNhieu(false); setTick(new Set()) }}
              nhan={coNhan ? <button type="button" disabled={!tick.size} onClick={(e) => setHop({ neo: e.currentTarget.getBoundingClientRect(), ma: [...tick] })}
                className="rounded-md bg-white px-2.5 py-1 text-[12.5px] font-semibold text-slate-900 hover:bg-slate-100 disabled:opacity-40">Gán / gỡ nhãn ▾</button> : undefined} />
          })()}
          {coNhan && chonNhieu && !coSuaTag && (() => {
            const dangHien = [...new Set(rows.filter((x) => x.la_goc && x.ma_nhan).map((x) => x.ma_nhan!))]
            return <ThanhChonNhieu so={tick.size} soHien={dangHien.length} onGan={(neo) => setHop({ neo, ma: [...tick] })} onChonHet={() => setTick(new Set(dangHien))}
              onBo={() => setTick(new Set())} onXong={() => { setChonNhieu(false); setTick(new Set()) }} />
          })()}
        </div>
      </div>
      {hop && <HopGanNhan neo={hop.neo} ds={NL.ds} cua={hop.ma.map(nhanCua)} onDat={(n, bat) => datNhan(hop.ma, n, bat)} onTao={NL.tao} onDong={() => setHop(null)} />}
      {quanLy && <QuanLyNhan kho="hinh_hoc" onDong={() => setQuanLy(false)} onDoi={() => void NL.tai()} />}
      {ck && <HopChuyenKho lo={ck.lo} nhan={ck.nhan} tu={ck.tu} coLop={ck.lo.every((x) => x.kho === 'dai' || x.kho === 'hgt' || x.kho === 'hinh_hoc')} onXong={sauChuyen} onDong={() => setCk(null)} />}
      {suaY && <SuaYModal r={suaY} onClose={() => setSuaY(null)}
        onXong={() => { setSuaY(null); setTb(`Đã lưu ý ${suaY.nhan_y} (${suaY.ma_cau})`); setTimeout(() => setTb(null), 2500); tai(0); onDaDoi() }} />}
      {sua && <div onClick={(e) => e.stopPropagation()}>{sua.cau.loai_cau === 'dung_sai'
        ? <DungSaiModal cau={sua.cau} dangChinhMoi={null} tbl={sua.tbl} dangOpts={dsOpts} onClose={() => setSua(null)} onSaved={() => void daSua(sua.cau.ma_cau, sua.tbl)} />
        : <CauModal editing={sua.cau} cauTbl={sua.tbl} onClose={() => setSua(null)} onSaved={() => void daSua(sua.cau.ma_cau, sua.tbl)} />}</div>}
      {chuyen && mo.hinh && <div onClick={(e) => e.stopPropagation()}><ChonBaiHinh bais={mo.hinh.bais} khac={mo.hinh.khac} hienTai={chuyen.dang_bai_id ?? mo.id} onClose={() => setChuyen(null)} onPick={(id) => void doiDang(chuyen, id)} /></div>}
      {chuyenBai && mo.hinh && <div onClick={(e) => e.stopPropagation()}><ChonBaiHinh tieuDe={`Chuyển bài ${chuyenBai} (cả ${rows.filter((x) => x.bai_y === chuyenBai).length} ý) sang bài học…`} bais={mo.hinh.bais.filter((b) => !b.id.endsWith('000000'))} khac={mo.hinh.khac}
        hienTai={rows.find((x) => x.bai_y === chuyenBai)?.dang_bai_id ?? mo.id} onClose={() => setChuyenBai(null)} onPick={(id) => void doiDangBai(chuyenBai, id)} /></div>}
      {chuyen && !mo.hinh && <div onClick={(e) => e.stopPropagation()}>
        {tinhNangBdm().chonQuaCay
          ? <ChonDangBaiTrenCay cay={cay} onClose={() => setChuyen(null)} onPick={(id) => void doiDang(chuyen, id)} />
          : <DangPickerOne khoi={khoi} mon="Toán" banDoMoi onClose={() => setChuyen(null)}
              onPick={(md) => { if (md.startsWith('NDB')) void doiDang(chuyen, md); else { setChuyen(null); setLoi('Chỉ chuyển được sang dạng bài của bản đồ mới (mã NDB…).') } }} />}
      </div>}
    </div>
  )
}
// Thanh thao tác của 1 câu: ✓ Duyệt / ↩ Bỏ duyệt (Thùy 28/10 — thẳng trong popup Kho) · ↪ Chuyển dạng · 🗑 Xoá
// (hỏi lại ngay trên thẻ; câu gốc chọn "chỉ câu này" hay "kèm bản sao").
function ThaoTacCau({ r, onChuyen, onXoa, onDuyet, onSua }: { r: KhoCauRow; onChuyen?: () => void; onXoa: (caBanSao: boolean) => void; onDuyet?: (duyet: boolean) => void; onSua?: () => void }) {
  const [hoi, setHoi] = useState(false)
  if (hoi) return (
    <span className="ml-auto flex flex-wrap items-center gap-1 text-[11.5px] max-md:ml-0 max-md:basis-full max-md:justify-end max-md:pt-1">
      <span className="text-rose-700">Đưa vào kho rác?</span>
      <button onClick={() => { setHoi(false); onXoa(false) }} className="rounded bg-rose-600 px-2 py-0.5 font-semibold text-white hover:bg-rose-700">{r.la_goc ? 'Chỉ câu này' : 'Xoá'}</button>
      {r.la_goc && <button onClick={() => { setHoi(false); onXoa(true) }} className="rounded bg-rose-700 px-2 py-0.5 font-semibold text-white hover:bg-rose-800">Kèm bản sao</button>}
      <button onClick={() => setHoi(false)} className="rounded px-2 py-0.5 text-slate-500 hover:bg-slate-100">Huỷ</button>
    </span>
  )
  return (
    <span className="ml-auto flex items-center gap-1 max-md:ml-0 max-md:basis-full max-md:justify-end max-md:pt-1">
      {onDuyet && (r.da_duyet
        ? <button onClick={() => onDuyet(false)} title="Bỏ dấu đã duyệt" className="rounded border border-sky-200 bg-sky-50 px-1.5 py-0.5 text-[11px] font-medium text-sky-700 hover:border-sky-300">↩ Bỏ duyệt</button>
        : <button onClick={() => onDuyet(true)} title="Đánh dấu đã duyệt — câu vào kho chuẩn (trừ khi máy nghi đáp số)" className="rounded border border-emerald-300 bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100">✓ Duyệt</button>)}
      {onSua && <button onClick={onSua} title="Sửa đề · đáp án · lời giải · hình"
        className="rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100">✎ Sửa</button>}
      {onChuyen && <button onClick={onChuyen} title={r.la_goc ? 'Chuyển câu (kèm mọi bản sao) sang dạng bài khác' : 'Chuyển câu sang dạng bài khác'}
        className="rounded border border-slate-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-700">↪ Chuyển dạng</button>}
      <button onClick={() => setHoi(true)} title="Đưa câu vào kho rác (khôi phục được ở màn Kho rác)"
        className="rounded border border-slate-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 hover:border-rose-300 hover:text-rose-700">🗑 Xoá</button>
    </span>
  )
}
function CauKho({ r, nhom, tick, nhan, hop, onChuyen, onXoa, onDuyet, onSua }: { r: KhoCauRow; nhom: boolean; tick?: ReactNode; nhan?: ReactNode; hop?: ReactNode; onChuyen?: () => void; onXoa: (caBanSao: boolean) => void; onDuyet?: (duyet: boolean) => void; onSua?: () => void }) {
  const nguonGan = r.nguon_gan === 'chua_khop' || r.nguon_gan === 'thieu_dang' || r.nguon_gan === 'dung_sai' ? null : r.nguon_gan.startsWith('de_xuat') ? 'AI đề xuất (chưa chắc)' : r.nguon_gan.endsWith(':ai') ? 'AI gán' : r.nguon_gan.endsWith(':nguoi') ? 'người gán' : (r.nguon_gan.startsWith('gan_cum') || r.nguon_gan.endsWith(':cum')) ? 'gán theo cụm' : r.nguon_gan.startsWith('doi_ung') ? 'theo dạng cũ' : r.nguon_gan
  const chip = (c: string, t: string) => <span className={`rounded px-1.5 py-0.5 text-[10.5px] font-semibold ${c}`}>{t}</span>
  return (
    <div className={`rounded-lg border bg-white p-3 shadow-sm max-md:p-2.5 ${r.la_goc ? 'border-slate-200' : 'ml-6 border-dashed border-slate-300 max-md:ml-3'}`}>
      <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
        {tick}
        <code className="text-[11px] text-slate-400">{r.ma_cau}</code><NutSoTay maCau={r.ma_cau} />
        {chip('bg-slate-100 text-slate-600', NHAN_LOAI[r.loai_cau] ?? r.loai_cau)}
        {!r.la_goc && chip('bg-slate-100 text-slate-500', 'bản sao')}
        {r.kho_chuan ? chip('bg-emerald-100 text-emerald-700', 'kho chuẩn') : r.da_duyet ? chip('bg-sky-100 text-sky-700', 'đã duyệt') : chip('bg-amber-100 text-amber-700', 'chưa duyệt')}
        {r.kiem_may === 'khop' && chip('bg-emerald-50 text-emerald-700', 'máy kiểm khớp')}
        {r.kiem_may === 'nghi' && chip('bg-rose-100 text-rose-700', 'cần kiểm (máy/AI nghi)')}
        {r.kiem_may === 'khong_kiem_duoc' && chip('bg-slate-100 text-slate-500', 'máy không kiểm được')}
        {nguonGan && chip('bg-violet-50 text-violet-700', nguonGan)}
        {(nhom || r.nguon_gan.startsWith('de_xuat')) && r.dang_bai && <span className="text-[11px] text-violet-600">› <MathText>{r.dang_bai}</MathText></span>}
        {nhan}
        <ThaoTacCau r={r} onChuyen={onChuyen} onXoa={onXoa} onDuyet={onDuyet} onSua={onSua} />
      </div>
      {hop}
      {r.ly_do && <div className="mb-1.5 rounded bg-amber-50 px-2 py-1 text-[12px] text-amber-800">{r.nguon_gan.startsWith('de_xuat') ? 'Lý do đề xuất' : r.nguon_gan === 'thieu_dang' ? 'Vì sao thiếu dạng' : 'Vì sao chưa khớp'}: {r.ly_do}</div>}
      <div className="text-[13.5px] leading-relaxed text-slate-900"><MathText>{r.noi_dung}</MathText></div>
      {r.anh_de && <img src={r.anh_de} alt="" className="mt-2 max-h-56 rounded border border-slate-200" />}
      {r.lua_chon && r.lua_chon.length > 0 && (
        <ul className="mt-1.5 grid grid-cols-1 gap-x-4 gap-y-0.5 text-[13px] text-slate-700 sm:grid-cols-2">
          {r.lua_chon.map((o, i) => <li key={i}><b className="mr-1 text-slate-500">{'ABCD'[i] ?? i + 1}.</b><MathText>{o}</MathText></li>)}
        </ul>
      )}
      {r.menh_de && r.menh_de.length > 0 && (
        <ul className="mt-1.5 space-y-0.5 text-[13px] text-slate-700">
          {r.menh_de.map((m, i) => <li key={i}><b className="mr-1 text-slate-500">{'abcd'[i] ?? i + 1})</b><MathText>{m.noi_dung ?? ''}</MathText> <span className={m.dap_an === 'D' ? 'font-semibold text-emerald-600' : 'font-semibold text-rose-600'}>[{m.dap_an === 'D' ? 'Đúng' : 'Sai'}]</span></li>)}
        </ul>
      )}
      {r.dap_an && <div className="mt-1.5 text-[12.5px] text-slate-600">Đáp án: <b className="text-emerald-700"><MathText>{r.dap_an}</MathText></b></div>}
      {r.loi_giai && (
        <details className="mt-1.5 text-[12.5px] text-slate-600">
          <summary className="cursor-pointer text-indigo-600">Lời giải</summary>
          <LoiGiaiXem raw={r.loi_giai} hinh={r.anh_dap_an} className="mt-1 whitespace-pre-wrap leading-relaxed" />
        </details>
      )}
    </div>
  )
}

// Gom các dòng liền nhau cùng bai_y (ý của 1 bài Hình–Học) thành 1 nhóm; câu thường = nhóm 1 phần tử. Chỉ gom HIỂN THỊ.
function gomBaiY(rows: KhoCauRow[]): KhoCauRow[][] {
  const out: KhoCauRow[][] = []
  for (const r of rows) {
    const cuoi = out[out.length - 1]
    if (r.bai_y && cuoi && cuoi[0].bai_y === r.bai_y) cuoi.push(r); else out.push([r])
  }
  return out
}
// Thẻ BÀI NHIỀU Ý (Hình–Học) — khuôn thẻ kho Hình–Luyện (CayNhanh › Kho bài): mã bài · chuỗi ý a → b → c, hình trái, lời dẫn
// dải xanh, mỗi ý 1 khung (câu hỏi ý + dòng "Đã biết" nếu có) kèm thao tác của câu ý đó; lời giải từng ý mở khi bấm.
// Mỗi ý là 1 câu kho thật (mã HHC riêng) ⇒ duyệt / sửa / xoá theo ý; không "chuyển dạng" lẻ 1 ý (ý luôn thuộc bài học của bài).
function BaiYKho({ ys, tick, nhan, hop, onChuyen, onXoa, onDuyet, onSua, onThemY, onDoiThuTu }: { ys: KhoCauRow[]; tick?: ReactNode; nhan?: ReactNode; hop?: ReactNode; onChuyen?: () => void; onXoa: (r: KhoCauRow, caBanSao: boolean) => void; onDuyet: (r: KhoCauRow, duyet: boolean) => void; onSua: (r: KhoCauRow) => void
  onThemY: (baiY: string, cauHoi: string, daBiet: string | null, sau: string | null) => Promise<boolean>; onDoiThuTu: (baiY: string, dsMaCau: string[]) => Promise<void> }) {
  const [moLg, setMoLg] = useState(false)
  const [them, setThem] = useState<{ cauHoi: string; daBiet: string; sau: string } | null>(null)   // form thêm ý; sau = mã câu ý đứng trước ('' = cuối bài)
  const [ban, setBan] = useState(false)
  const dau = ys[0]
  const baiY = dau.bai_y as string
  const dich = (i: number, j: number) => { const ds = ys.map((y) => y.ma_cau); [ds[i], ds[j]] = [ds[j], ds[i]]; setBan(true); void onDoiThuTu(baiY, ds).finally(() => setBan(false)) }
  const chip = (c: string, t: string) => <span className={`rounded px-1.5 py-0.5 text-[10.5px] font-semibold ${c}`}>{t}</span>
  return (
    <div className={`rounded-xl border bg-white p-4 shadow-sm max-md:p-2.5 ${moLg ? 'border-teal-300' : 'border-slate-200'}`}>
      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
        {tick}
        <span className="font-mono text-[13px] font-semibold text-teal-700">{dau.bai_y}</span>
        {/* 📓 cả bài (mọi ý) vào Sổ tay bài tập — fn_so_tay_them tự lấy đủ ý theo bai_y */}
        <NutSoTay maCau={dau.ma_cau} />
        <span className="text-[12px] text-slate-500">bài nhiều ý · {ys.length} ý = {ys.length} câu</span>
        {onChuyen && <button onClick={onChuyen} title="Bài nằm nhầm bài học ⇒ chuyển CẢ BÀI (mọi ý cùng đi) sang bài học khác"
          className="rounded border border-slate-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-700">↪ Chuyển bài học</button>}
        {nhan}
        <span className="ml-auto flex items-center gap-1">
          {ys.map((y, i) => (
            <span key={y.ma_cau} className="flex items-center gap-1">
              {i > 0 && <span className="text-slate-300">→</span>}
              <span className={`rounded-full border px-2 py-0.5 text-[12px] font-semibold ${y.kho_chuan || y.da_duyet ? 'border-teal-600 bg-teal-600 text-white' : 'border-amber-300 bg-amber-50 text-amber-700'}`}
                title={`Ý ${y.nhan_y} — ${y.ma_cau} · ${y.kho_chuan ? 'kho chuẩn' : y.da_duyet ? 'đã duyệt' : 'chưa duyệt'}`}>{y.nhan_y}</span>
            </span>))}
        </span>
      </div>
      {hop}
      <div className="flex gap-5 max-md:flex-col max-md:gap-3">
        {dau.anh_de
          ? <img src={dau.anh_de} alt="" className="h-48 w-64 shrink-0 self-start rounded-lg border border-slate-200 bg-white object-contain max-md:w-full" />
          : <div className="flex h-48 w-64 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-200 text-[12px] text-slate-300 max-md:hidden">chưa có hình</div>}
        <div className="min-w-0 flex-1 space-y-2">
          {/* đề bài chung trong card tông nhạt (Thùy 07/12, như sổ tay) — vẫn tông xanh của giả thiết (GiaThietY) */}
          {dau.loi_dan && <div className="rounded-lg border-l-4 border-teal-500 bg-teal-50 px-3.5 py-2.5 text-[15px] leading-relaxed text-slate-800"><MathText>{dau.loi_dan}</MathText></div>}
          {ys.map((y, i) => (
            <div key={y.ma_cau} className="rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2">
              <div className="mb-1 flex flex-wrap items-center gap-1.5">
                <code className="text-[11px] text-slate-400">{y.ma_cau}</code><NutSoTay maCau={y.ma_cau} />
                {y.kho_chuan ? chip('bg-emerald-100 text-emerald-700', 'kho chuẩn') : y.da_duyet ? chip('bg-sky-100 text-sky-700', 'đã duyệt') : chip('bg-amber-100 text-amber-700', 'chưa duyệt')}
                <ThaoTacCau r={y} onXoa={(ca) => onXoa(y, ca)} onDuyet={(d) => onDuyet(y, d)} onSua={() => onSua(y)} />
                {ys.length > 1 && (
                  <span className="flex items-center gap-0.5">
                    <button disabled={ban || i === 0} onClick={() => dich(i, i - 1)} title="Đưa ý này lên trước" className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] text-slate-600 hover:border-teal-400 hover:text-teal-700 disabled:opacity-30">▲</button>
                    <button disabled={ban || i === ys.length - 1} onClick={() => dich(i, i + 1)} title="Đưa ý này xuống sau" className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] text-slate-600 hover:border-teal-400 hover:text-teal-700 disabled:opacity-30">▼</button>
                  </span>)}
                <button onClick={() => setThem({ cauHoi: '', daBiet: '', sau: y.ma_cau })} title="Thêm một ý mới ngay sau ý này" className="rounded border border-dashed border-teal-300 px-1.5 py-0.5 text-[11px] font-medium text-teal-700 hover:bg-teal-50">＋ ý sau ý này</button>
              </div>
              <div className="flex gap-2.5 text-[15px] leading-relaxed text-slate-800">
                <b className="shrink-0 text-violet-700">{y.nhan_y})</b>
                <div className="min-w-0 flex-1"><DeY daBiet={y.da_biet} cauHoi={y.cau_hoi_y ?? y.noi_dung} /></div>
              </div>
              {moLg && (y.dap_an || y.loi_giai || y.anh_dap_an) && (
                <div className="mt-2 border-t border-slate-200 pt-2 text-[14px] leading-relaxed text-slate-700">
                  {y.dap_an && <div>Đáp án: <b className="text-emerald-700"><MathText>{y.dap_an}</MathText></b></div>}
                  {/* ảnh lời giải đi cùng lời giải: khuôn Bước ⇒ góc trên phải (như sổ tay K9), kiểu cũ ⇒ dưới lời giải */}
                  <LoiGiaiXem raw={y.loi_giai ?? ''} hinh={y.anh_dap_an} className="whitespace-pre-wrap leading-relaxed" />
                </div>)}
            </div>))}
          {them && (
            <div className="space-y-2 rounded-lg border border-teal-300 bg-teal-50/40 p-3">
              <div className="text-[12.5px] font-semibold text-teal-800">Thêm ý mới {them.sau ? `· đứng sau ý ${ys.find((y) => y.ma_cau === them.sau)?.nhan_y ?? ''}` : '· cuối bài'}</div>
              <textarea autoFocus rows={2} value={them.cauHoi} onChange={(e) => setThem({ ...them, cauHoi: e.target.value })} placeholder="Câu hỏi của ý (vd: Chứng minh $HD \perp OC$.)" className={`${inp} w-full text-[13px]`} />
              <textarea rows={1} value={them.daBiet} onChange={(e) => setThem({ ...them, daBiet: e.target.value })} placeholder="Đã biết (không bắt buộc) — kết quả ý trước cần dùng, vd: Biết $AN/NC = BH/HC$ (ý a)." className={`${inp} w-full text-[13px]`} />
              <div className="flex items-center gap-2">
                <button disabled={ban || !them.cauHoi.trim()} onClick={() => { setBan(true); void onThemY(baiY, them.cauHoi, them.daBiet.trim() || null, them.sau || null).then((ok) => { if (ok) setThem(null) }).finally(() => setBan(false)) }}
                  className="rounded-md bg-teal-600 px-3 py-1 text-[12.5px] font-semibold text-white hover:bg-teal-700 disabled:opacity-40">Thêm ý</button>
                <button onClick={() => setThem(null)} className="rounded-md px-2 py-1 text-[12.5px] text-slate-500 hover:bg-slate-100">Huỷ</button>
                <span className="text-[11.5px] text-slate-400">Ý mới chưa có lời giải / đáp án — bấm ✎ Sửa ở ý đó để điền. Nhãn các ý sau được cấp lại tự động.</span>
              </div>
            </div>)}
          <div className="flex items-center gap-3">
            <button onClick={() => setMoLg((v) => !v)} className="text-[12.5px] font-medium text-teal-700 hover:underline">{moLg ? '▾ Ẩn lời giải' : '▸ Lời giải + hình từng ý'}</button>
            {!them && <button onClick={() => setThem({ cauHoi: '', daBiet: '', sau: '' })} className="text-[12.5px] font-medium text-teal-700 hover:underline">＋ Thêm ý</button>}
          </div>
        </div>
      </div>
    </div>
  )
}

// Màn sửa 1 ý (bài nhiều ý Hình–Học): câu hỏi ý · đã biết · đáp án · lời giải riêng của ý; lời dẫn chung của bài sửa ở ô riêng (đổi là đổi MỌI ý của bài).
function SuaYModal({ r, onClose, onXong }: { r: KhoCauRow; onClose: () => void; onXong: () => void }) {
  const [cauHoi, setCauHoi] = useState(r.cau_hoi_y ?? '')
  const [daBiet, setDaBiet] = useState(r.da_biet ?? '')
  const [dapAn, setDapAn] = useState(r.dap_an ?? '')
  const [loiGiai, setLoiGiai] = useState(r.loi_giai ?? '')
  const [loiDan, setLoiDan] = useState(r.loi_dan ?? '')
  const [dang, setDang] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const luu = async () => {
    setDang(true); setLoi(null)
    try {
      await suaYCuaBai({ maCau: r.ma_cau, baiY: r.bai_y as string, cauHoiY: cauHoi.trim(), daBiet: daBiet.trim() || null, dapAn: dapAn.trim() || null, loiGiai: loiGiai.trim() || null,
        loiDan: loiDan.trim() !== (r.loi_dan ?? '').trim() ? loiDan.trim() : null })
      onXong()
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)); setDang(false) }
  }
  const nhan = 'mb-1 block text-[12px] font-semibold text-slate-600'
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/50 p-4 max-md:p-0" onClick={(e) => { e.stopPropagation(); onClose() }}>
      <div className="flex max-h-[94vh] w-[900px] max-w-full flex-col overflow-hidden rounded-2xl bg-white shadow-2xl max-md:h-dvh max-md:max-h-none max-md:rounded-none" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-3">
          <h3 className="text-[15px] font-semibold text-slate-900">Sửa ý {r.nhan_y})</h3>
          <code className="text-[12px] text-slate-400">{r.ma_cau} · {r.bai_y}</code>
          <button onClick={onClose} className="ml-auto text-slate-400 hover:text-slate-700">✕</button>
        </div>
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-5">
          <div>
            <label className={nhan}>Lời dẫn chung của bài <span className="font-normal text-amber-700">— đổi ở đây là đổi cho MỌI ý của bài {r.bai_y}</span></label>
            <textarea rows={3} value={loiDan} onChange={(e) => setLoiDan(e.target.value)} className={`${inp} w-full text-[13px]`} />
          </div>
          <div>
            <label className={nhan}>Đã biết <span className="font-normal text-slate-400">(không bắt buộc — điều ý trước đã dựng / chứng minh mà ý này dùng)</span></label>
            <textarea rows={2} value={daBiet} onChange={(e) => setDaBiet(e.target.value)} className={`${inp} w-full text-[13px]`} />
          </div>
          <div>
            <label className={nhan}>Câu hỏi của ý {r.nhan_y})</label>
            <textarea rows={3} value={cauHoi} onChange={(e) => setCauHoi(e.target.value)} className={`${inp} w-full text-[13px]`} />
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_2fr]">
            <div>
              <label className={nhan}>Đáp án</label>
              <textarea rows={6} value={dapAn} onChange={(e) => setDapAn(e.target.value)} className={`${inp} w-full text-[13px]`} />
            </div>
            <div>
              <label className={nhan}>Lời giải của ý</label>
              <textarea rows={6} value={loiGiai} onChange={(e) => setLoiGiai(e.target.value)} className={`${inp} w-full font-mono text-[12.5px]`} />
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[13.5px] leading-relaxed text-slate-700">
            <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Xem trước đề ý</div>
            {daBiet.trim() && <div><MathText>{daBiet}</MathText></div>}
            <div><b className="text-violet-700">{r.nhan_y})</b> <MathText>{cauHoi}</MathText></div>
          </div>
        </div>
        {loi && <p className="px-5 pb-1 text-[12.5px] text-rose-600">{loi}</p>}
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-5 py-3">
          <button onClick={onClose} className="rounded-md px-3 py-1.5 text-[13px] text-slate-500 hover:bg-slate-100">Huỷ</button>
          <button onClick={() => void luu()} disabled={dang || !cauHoi.trim()} className="rounded-md bg-teal-600 px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-teal-700 disabled:opacity-40">{dang ? 'Đang lưu…' : 'Lưu'}</button>
        </div>
      </div>
    </div>
  )
}

// Chọn 1 dạng bài trên CÂY đang mở (môn có chonQuaCay — KHTN): chủ đề › chuyên đề › nhóm › dạng bài, ô tìm theo tên.
function ChonDangBaiTrenCay({ cay, onClose, onPick }: { cay: BdmCay | null; onClose: () => void; onPick: (id: string) => void }) {
  const [tim, setTim] = useState('')
  const ds = (cay?.chu_de ?? []).flatMap((cd) => cd.o.flatMap((o) => o.nhom.flatMap((n) => n.dang_bai.map((d) => ({ id: d.id, ten: d.ten, duong: `${cd.ten} › ${o.ten} › ${n.so}. ${n.ten}`, so: `${n.so}.${d.so}` })))))
  const t = tim.trim().toLowerCase()
  const hien = t ? ds.filter((d) => (d.ten + ' ' + d.duong).toLowerCase().includes(t)) : ds
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/40 p-6 max-md:p-0" onClick={onClose}>
      <div className="flex max-h-[80vh] w-[720px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl max-md:h-dvh max-md:max-h-none max-md:w-full max-md:rounded-none" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-2.5">
          <span className="text-[14px] font-semibold text-slate-800">↪ Chuyển sang dạng bài</span>
          <input autoFocus value={tim} onChange={(e) => setTim(e.target.value)} placeholder="Tìm theo tên dạng bài / nhóm…" className={`${inp} ml-2 flex-1 py-1 text-[13px]`} />
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">✕</button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          {hien.length === 0 && <div className="p-4 text-center text-[13px] text-slate-400">Không có dạng bài khớp.</div>}
          {hien.slice(0, 300).map((d) => (
            <button key={d.id} onClick={() => onPick(d.id)} className="flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left hover:bg-violet-50">
              <span className="mt-px shrink-0 text-[11px] font-bold text-violet-500">{d.so}</span>
              <span className="min-w-0 flex-1"><span className="text-[13px] text-slate-800"><MathText>{d.ten}</MathText></span>
                <span className="block truncate text-[11px] text-slate-400"><TenCT ten={d.duong} /></span></span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// Chọn bài học đích khi chuyển câu ở kho Hình–Học (danh sách bài của chủ đề — không có cây 4 tầng như Đại).
// Chọn bài học đích: bài cùng chủ đề trước, rồi bài học ở chủ đề khác cùng khối (nhầm dạng có khi nhầm cả chủ đề — Thùy 16/12); ô lọc theo tên / mã
function ChonBaiHinh({ bais, khac, hienTai, tieuDe, onClose, onPick }: { bais: { id: string; ten: string }[]; khac?: { id: string; ten: string }[]; hienTai?: string; tieuDe?: string; onClose: () => void; onPick: (id: string) => void }) {
  const [tim, setTim] = useState('')
  const t = tim.trim().toLowerCase()
  const loc = (ds: { id: string; ten: string }[]) => (t ? ds.filter((b) => b.ten.toLowerCase().includes(t) || b.id.toLowerCase().includes(t)) : ds)
  const nut = (b: { id: string; ten: string }) => (
    <button key={b.id} disabled={b.id === hienTai} onClick={() => onPick(b.id)} className="flex w-full items-center gap-2 rounded-md border border-slate-200 px-3 py-1.5 text-left text-[13px] hover:border-indigo-300 hover:bg-indigo-50/40 disabled:cursor-default disabled:border-dashed disabled:opacity-50 disabled:hover:bg-transparent">
      <code className="text-[10.5px] text-slate-400">{b.id}</code><span className="min-w-0 flex-1"><MathText>{b.ten}</MathText></span>{b.id === hienTai && <span className="text-[11px] text-slate-400">đang ở đây</span>}
    </button>)
  const a = loc(bais), k = loc(khac ?? [])
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/40 p-4" onClick={onClose}>
      <div className="w-[500px] max-w-[94vw] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="mb-2 text-[14px] font-semibold text-slate-900">{tieuDe ?? 'Chuyển câu sang bài học…'}</h3>
        <input autoFocus value={tim} onChange={(e) => setTim(e.target.value)} placeholder="Lọc theo tên hoặc mã bài học…" className={`${inp} mb-2 w-full text-[13px]`} />
        <div className="max-h-[60vh] space-y-1 overflow-y-auto">
          {a.map(nut)}
          {k.length > 0 && <div className="pt-2 pb-0.5 text-[11.5px] font-semibold uppercase tracking-wide text-slate-400">Chủ đề khác cùng khối</div>}
          {k.map(nut)}
          {!a.length && !k.length && <div className="py-4 text-center text-[12.5px] text-slate-400">Không bài học nào khớp.</div>}
        </div>
        <div className="mt-3 text-right"><button onClick={onClose} className="rounded-md px-3 py-1 text-[13px] text-slate-500 hover:bg-slate-100">Huỷ</button></div>
      </div>
    </div>
  )
}
