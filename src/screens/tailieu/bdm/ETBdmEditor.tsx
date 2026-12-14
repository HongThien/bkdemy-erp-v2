// ET THEO BẢN ĐỒ MỚI (Thùy 20/10: "builder mới phải có cả ET · bản mới, tách khỏi bản cũ cho chắc · dựng dựa trên cái cũ nhưng trỏ
// sang bản đồ mới"). Khuôn = ETEditor cũ (ETScreen.tsx — KHÔNG sửa): gán LỚP + NGÀY · kế hoạch nhiều dạng × số câu · mỗi hàng 1 câu
// (đổi/chọn tay) · form in · 2 cột · 3 mã đề · gán mã đề theo HS · in · lưu. Khác:
//   · chọn theo NHÓM / DẠNG BÀI bản đồ mới (BoChonNhom) — hàng ET giữ id dạng bài (NDB…), không giữ dạng cũ;
//   · kế hoạch tự ĐIỀN SẴN dạng bài của giáo trình buổi (bản đồ mới) của lớp hôm đó (fn_tl_bdm_et_de_xuat);
//   · gợi ý câu (fn_tl_bdm_goi_y) + đề 2/3 (fn_tl_bdm_et_ma_de) tính ở DB, không tính ở client như bản cũ.
// Lưu Y KHUÔN ET cũ (tai_lieu loai='et' + ban_do='moi', 1 phần câu + cau_hinh.etMaDe/etFormByCau/hsMaDe) ⇒ Chấm ET, in, ET online,
// đo đọc như cũ. DB chặn trộn ET bản cũ/bản mới trong cùng buổi (trg_et_khong_tron_ban_do).
// ⭐ Thùy 28/10 "ET chưa làm được ET hình và lượng giác": 1 ET chọn dạng bài của cả 3 nhánh — Đại · Lượng giác (HGT) · Hình
//   (bài học = dạng bài, Thùy 28/10). Câu nhớ NHÁNH KHO ở cau_hinh.nhanhByCau (khuôn MT; chỉ câu khác Đại) ⇒ chấm/in/đo đọc
//   đúng bảng.
// ⭐ Thùy 08/11 "ET chưa chọn được hình luyện": thêm khối HÌNH – LUYỆN (bài mô hình nhiều ý, mỗi ý 1 ô chấm). Chọn bằng ĐÚNG
//   popup của MT (ChonYTuCay: mô hình gốc → tick ý trong chuỗi | lấy nguyên bài trong kho). Lưu vào buổi Hình (lớp,ngày)
//   phan='et' (saveBuoiSelectionPhan) — đúng chỗ tab Chấm ET vốn đọc (loadHinhForBuoiPhase 'et'), không thêm đường chấm mới.
//   Mã đề 2/3 = bài khác có sẵn (khuôn MT: bài kho khác cùng mô hình cùng số ý / bản khác cùng node), thiếu thì dùng lại bài gốc.
//   In: ETPrintView in thêm phần Hình sau các câu Đại, cùng mã đề của HS (hsMaDe của ET).
// ⭐ Thùy 03/11 "luồng làm ET … theo bản đồ mới cho KHTN giống với Toán": MÔN = môn của LỚP (registry BDM_MON). KHTN một vùng
//   ('khtn', kho khtn_cau_hoi); hàm fn_tl_bdm_* đi theo môn (mig 202611031655). Lá ET cũ KHTN vẫn chạy song song.
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  createET, updateET, getETMoiByBuoi, getTaiLieuFull, coKhoHinh, setETCaus, getETByBuoi, fetchCausCuaTaiLieu, maET, ET_FORMS, etFormOf, etGroupOf, etDongCaBai, etChiaDong, etYChungBai, sortETCaus,
  type CauHinh, type ETForm as ETFormKind, type TaiLieuFull,
} from '../../../lib/tailieu'
import { oTrongMaDe, usedMoiDe as usedMoiDeLib, setVarInCh } from '../../../lib/made'
import { listLop, type Lop } from '../../../lib/nhansu'
import { hsCuaBuoiEt, type HsBuoiEt } from '../../../lib/gami'
import { LOAI_CAU, tachLoiDanY, type CauHoi } from '../../../lib/kho/api'
import { cayChon, etDeXuat, etViTri, etMaDe, goiYDangBai, loiDoc, type ChonBuoi } from '../../../lib/tailieuBdm'
import { MathText, TenCT, DeY } from '../../kho/ui'
import ETPrintView, { sigPickHinh, type EtHinh } from '../ETPrintView'
import SearchSelect from '../../../components/SearchSelect'
import BuoiNgaySelect from '../../../components/BuoiNgaySelect'
import BoChonNhom from './BoChonNhom'
import ChonCauBdm from './ChonCauBdm'
import { ChonBaiHoc, ChonCauHoc } from './ChuyenDeHinhBuilder'
import { hhCayChon, hhGoiYBai } from '../../../lib/chuyenDeHinh'
import { AnhXem, AnhMmCtl, CheDoHinhBtn } from '../TaiLieuBuilder'
import { AnhMmEditCtx } from '../anhMmCtx'
import type { CheDoHinh } from '../../../lib/kho/hinhGiaoTrinh'
import { useStore, type PickItem } from '../../../store/useStore'
import { loadLuoi, chuoiKetNoi, type Luoi } from '../../../lib/kho/hinh'
import { findHinhGtBuoi, ensureHinhGtBuoiForBuoi, loadBuoiPicksPhan, saveBuoiSelectionPhan, getHinhCauHinh, patchHinhCauHinh, applyBanToPick, CHE_DO_HINH, cheDoKe, type HinhBanRef } from '../../../lib/kho/hinhGiaoTrinh'
import ChonYTuCay from '../../kho/hinh/ChonYTuCay'
import { banInTheoMoHinh, goiYMaDeChoBai, goiYMaDeBaiKho, DONG_BTVN, type Ban } from '../../kho/hinh/SoanTaiLieu'
import type { MucIn } from '../../kho/hinh/HinhPrintView'
import { bdmCuaMon, type BdmMon } from '../../../lib/kho/banDoMoi'
import { dauKhoTest, laCauTest, type DauTest } from '../../../lib/kho/khoTest'
import type { ETView } from '../ETScreen'

const loaiLabel = (v: string) => LOAI_CAU.find((x) => x.value === v)?.label ?? v
const DEFAULT_ROWS = 5
const SO_CAU_MAC_DINH = 1                      // kế hoạch điền sẵn từ giáo trình buổi: 1 câu / dạng bài (GV tăng nếu cần)
type Row = { db: string | null; maCau: string | null }   // db = id dạng bài bản đồ mới
type Plan = { db: string; soCau: number }
// Nhánh của dạng bài: 'toan' Đại · 'hgt' lượng giác (Hình giải tích) · 'hinh_hoc' Hình (bài học = nhóm = dạng bài) · 'khtn' KHTN (một vùng)
type Nh = 'toan' | 'hgt' | 'hinh_hoc' | 'khtn' | 'vatly' | 'hoahoc'
const KHO_NH: Record<Nh, string | null> = { toan: null, hgt: 'hinh_gt', hinh_hoc: 'hinh_hoc', khtn: null, vatly: null, hoahoc: null }   // nhánh KHO (khoCuaMon) của câu
const TEN_NH: Record<Nh, string> = { toan: 'Đại', hgt: 'Hình giải tích', hinh_hoc: 'Hình', khtn: 'KHTN', vatly: 'Vật lý', hoahoc: 'Hóa học' }
const DS_NH: Nh[] = ['toan', 'hgt', 'hinh_hoc', 'khtn', 'vatly', 'hoahoc']
// nhánh THÊM ngoài vùng chính (BDM_MON.nhanhTl) của môn: Toán có lượng giác + Hình; KHTN không có
const NH_PHU: Partial<Record<BdmMon, Nh[]>> = { 'Toán': ['hgt', 'hinh_hoc'] }
type DbInfo = { id: string; ten: string; nhom_id: string; nhom_ten: string; so_cau: number; nh: Nh }
const blankRows = (): Row[] => Array.from({ length: DEFAULT_ROWS }, () => ({ db: null, maCau: null }))
// Nháp tạo-mới sống tới F5 (rời màn rồi quay lại không mất) — riêng bản mới, không đụng nháp ET cũ trong store.
// nh = nhánh kho từng câu (nhRef) — PHẢI theo nháp: thiếu nó, quay lại màn rồi Lưu ⇒ mất nhanhByCau ⇒ câu Hình rụng (02/11, ET 7S2).
let NHAP: { lopId: string | null; ngay: string; savedId: string | null; rows: Row[]; cau: Record<string, CauHoi>; ch: CauHinh; plan: Plan[]; nh: Record<string, string>; hinh: EtHinh } | null = null
const HINH_TRONG: EtHinh = { picks: [], cheDo: {}, soDong: {}, maDe: {} }
const banCuaPick = (p: PickItem): Ban => p.kind === 'ghep' ? { kind: 'ghep', luaId: p.luaId } : p.kind === 'bienthe' ? { kind: 'bienthe', bienTheId: p.bienTheId } : p.kind === 'bai' ? { kind: 'bai', baiId: p.baiId, moHinhId: p.moHinhId } : { kind: 'y', yId: p.yId }

export default function ETBdmEditor({ et, onClose }: { et?: ETView; onClose?: () => void }) {
  const editing = !!et
  const nhap0 = !et ? NHAP : null
  const [lops, setLops] = useState<Lop[]>([])
  const [lopId, setLopId] = useState<string | null>(et?.lop_id ?? nhap0?.lopId ?? null)
  const [ngay, setNgay] = useState<string>(et?.ngay ?? nhap0?.ngay ?? '')
  const [rows, setRows] = useState<Row[]>(() => nhap0?.rows ?? blankRows())
  const [cau, setCau] = useState<Record<string, CauHoi>>(() => nhap0?.cau ?? {})
  const [ch, setCh] = useState<CauHinh>(() => nhap0?.ch ?? {})
  const [plan, setPlan] = useState<Plan[]>(() => nhap0?.plan ?? [])
  const [dbs, setDbs] = useState<Map<string, DbInfo>>(new Map())          // dạng bài của khối (tên, nhóm, số câu)
  const [chonPlan, setChonPlan] = useState<Nh | null>(null)              // bộ chọn kế hoạch đang mở ở nhánh nào
  const [chonHang, setChonHang] = useState<{ i: number; nh: Nh } | null>(null)   // chọn dạng bài cho 1 hàng
  const nhRef = useRef<Record<string, string>>({ ...(nhap0?.nh ?? {}) })  // mã câu → nhánh kho (chỉ câu khác Đại) — lưu vào nhanhByCau
  const [chonCau, setChonCau] = useState<number | null>(null)             // ✎ chọn tay câu của 1 hàng
  const [chonVar, setChonVar] = useState<{ base: string; v: number; db: string; form: ETFormKind } | null>(null)
  // Cả lớp + trạng thái điểm danh (Thùy 20/11: ET làm trước khi HS đến; rải mã đề cả lớp, IN chỉ em có mặt)
  const [roster, setRoster] = useState<HsBuoiEt[]>([])
  const [classPrint, setClassPrint] = useState<{ id: string; ho_ten: string; maDe: number }[] | null>(null)
  const [printing, setPrinting] = useState(false)
  const [savedId, setSavedId] = useState<string | null>(et?.id ?? nhap0?.savedId ?? null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [bulkBusy, setBulkBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [flash, setFlash] = useState<string | null>(null)
  const [deXuatTu, setDeXuatTu] = useState<string | null>(null)           // "đã điền sẵn từ giáo trình buổi"
  // HÌNH – LUYỆN: bài của ET = picks phan='et' của buổi Hình (lớp,ngày); cheDo/soDong theo key pick; maDe theo sigPickHinh
  const [hinh, setHinh] = useState<EtHinh>(() => nhap0?.hinh ?? HINH_TRONG)
  const [hinhL, setHinhL] = useState<Luoi | null>(null)
  const [hinhMuc, setHinhMuc] = useState<Record<string, MucIn>>({})          // preview đề từng bài (đúng engine in)
  const [hinhPicker, setHinhPicker] = useState<{ i: number | null } | null>(null)   // i = bài đang đổi; null = thêm bài
  const hinhKeyRef = useRef(nhap0?.hinh.picks.length ? `${nhap0.lopId}|${nhap0.ngay}` : '')
  const hinhNapRef = useRef(hinhKeyRef.current)   // (lớp|ngày) mà bài Hình đã nạp XONG — chưa nạp xong thì không ghi (tránh ghi đè rỗng)

  const lop = lops.find((l) => l.id === lopId) ?? null
  const khoi = lop?.khoi ?? et?.khoi ?? ''
  const mon = (lop?.mon ?? et?.mon ?? 'Toán') as BdmMon   // môn của lớp ⇒ bộ bảng bản đồ mới + kho câu
  const nhChinh = (bdmCuaMon(mon)?.nhanhTl ?? 'toan') as Nh
  const tenDb = (id: string | null) => (id ? dbs.get(id)?.ten ?? id : '')
  const nhCuaDb = (db: string | null): Nh => (db ? dbs.get(db)?.nh ?? nhChinh : nhChinh)
  const tlCua = (db: string | null) => ({ mon, nhanh: KHO_NH[nhCuaDb(db)], cau_hinh: {} as CauHinh })
  const ghiNh = (mas: (string | null | undefined)[], db: string | null) => {   // câu vào đề ⇒ nhớ nhánh kho của nó
    const k = KHO_NH[nhCuaDb(db)]
    for (const m of mas) if (m) { if (k) nhRef.current[m] = k; else delete nhRef.current[m] }
  }
  // ── KHO TEST (spec-kho-cau-hoi §16): cờ "★ Kho Test / ngoài Kho Test" trên từng hàng câu + dòng tổng. Dấu hỏi DB cho câu CHƯA hỏi
  // (đổi câu ⇒ chỉ hỏi câu mới); Kho Test chỉ có ở môn bật cờ registry.
  const coTest = !!bdmCuaMon(mon)?.khoTest
  const [dauTest, setDauTest] = useState<Map<string, DauTest>>(new Map())
  const daHoiTest = useRef<Set<string>>(new Set())
  useEffect(() => {
    if (!coTest) return
    const moi = rows.filter((r) => r.maCau && !daHoiTest.current.has(r.maCau))
    if (!moi.length) return
    moi.forEach((r) => daHoiTest.current.add(r.maCau!))
    const hh = moi.filter((r) => nhCuaDb(r.db) === 'hinh_hoc').map((r) => r.maCau!), dai = moi.filter((r) => nhCuaDb(r.db) !== 'hinh_hoc').map((r) => r.maCau!)
    void Promise.all([dauKhoTest('toan', dai), dauKhoTest('hinh_hoc', hh)])
      .then(([a, b]) => setDauTest((p) => { const n = new Map(p); a.forEach((v, k) => n.set(k, v)); b.forEach((v, k) => n.set(k, v)); return n }))
      .catch(() => { /* cờ chỉ để xem — lỗi thì thôi */ })
  }, [rows, coTest]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── nạp ── (câu nạp theo NHÁNH của từng câu: nhRef; câu không có key = kho Đại)
  async function napNoiDung(mas: string[], bank = cau): Promise<Record<string, CauHoi>> {
    const can = [...new Set(mas)].filter((m) => m && !bank[m])
    if (!can.length) return bank
    const nhom = new Map<string, string[]>()
    for (const m of can) { const k = nhRef.current[m] ?? ''; nhom.set(k, [...(nhom.get(k) ?? []), m]) }
    const next = { ...bank }
    for (const [k, ms] of nhom) for (const c of await fetchCausCuaTaiLieu({ mon, nhanh: k || null, cau_hinh: {} }, ms)) next[c.ma_cau] = c
    setCau(next)
    return next
  }
  async function fillFromET(docId: string, khoiDoc: string) {
    const full = await getTaiLieuFull(docId)
    const caus = full.phans.find((p) => p.loai_phan === 'custom')?.caus ?? []
    const ch0 = full.taiLieu.cau_hinh ?? {}
    nhRef.current = { ...(ch0.nhanhByCau ?? {}) }
    const bank: Record<string, CauHoi> = Object.fromEntries(caus.map((c) => [c.ma_cau, c]))
    const them = Object.values(ch0.etMaDe ?? {}).flat().filter((m): m is string => !!m && !bank[m])
    if (them.length) for (const c of await fetchCausCuaTaiLieu({ mon: full.taiLieu.mon, nhanh: null, cau_hinh: ch0 }, them)) bank[c.ma_cau] = c
    const vt = new Map((await etViTri(khoiDoc, caus.map((c) => c.ma_cau))).map((v) => [v.ma_cau, v.dang_bai_id]))
    setCau(bank); setCh(ch0)
    // câu Hình học: dạng bài = bài học của câu (dang_chinh); Đại / lượng giác: theo vị trí trên bản đồ mới
    const r: Row[] = caus.map((c) => ({ db: vt.get(c.ma_cau) ?? (nhRef.current[c.ma_cau] === 'hinh_hoc' ? c.dang_chinh : null), maCau: c.ma_cau }))
    while (r.length < DEFAULT_ROWS) r.push({ db: null, maCau: null })
    setRows(r)
  }
  useEffect(() => {
    (async () => {
      setLoading(true)
      try {
        const ls = await listLop()
        setLops(ls.filter((l) => !!bdmCuaMon(l.mon)))   // lớp của môn đã có bản đồ mới (Toán · KHTN)
        if (et) await fillFromET(et.id, et.khoi)
      } catch (e) { setErr(loiDoc(e)) } finally { setLoading(false) }
    })()
  }, []) // eslint-disable-line

  // dạng bài của khối (đổi khi đổi lớp khác khối)
  useEffect(() => {
    if (!khoi) { setDbs(new Map()); return }
    const phu = NH_PHU[mon] ?? []
    Promise.all([cayChon(khoi, nhChinh), phu.includes('hgt') ? cayChon(khoi, 'hgt') : [], phu.includes('hinh_hoc') ? hhCayChon(khoi) : []]).then(([chinh, hgt, hh]) => {
      const m = new Map<string, DbInfo>()
      for (const [cay, nh] of [[chinh, nhChinh], [hgt, 'hgt']] as const)
        for (const cd of cay) for (const chd of cd.chuyen_de) for (const n of chd.nhom) for (const d of n.dang_bai) m.set(d.id, { id: d.id, ten: d.ten, nhom_id: n.id, nhom_ten: n.ten, so_cau: d.so_cau, nh })
      for (const b of hh) m.set(b.ma_bai, { id: b.ma_bai, ten: b.ten, nhom_id: b.ma_bai, nhom_ten: b.chu_de ?? 'Hình', so_cau: b.so_cau, nh: 'hinh_hoc' })
      setDbs(m)
    }).catch((e) => setErr(loiDoc(e)))
  }, [khoi, mon]) // eslint-disable-line react-hooks/exhaustive-deps

  const coHinh = coKhoHinh(mon)
  useEffect(() => {
    if (!khoi || !coHinh) { setHinhL(null); return }
    let alive = true
    loadLuoi(khoi).then((L) => { if (alive) setHinhL(L) }).catch(() => { if (alive) setHinhL(null) })
    return () => { alive = false }
  }, [khoi, coHinh])
  // (lớp + ngày) đổi ⇒ nạp bài Hình – Luyện đã lưu của buổi đó (không tạo buổi Hình khi chỉ xem)
  useEffect(() => {
    const key = lopId && ngay ? `${lopId}|${ngay}` : ''
    if (hinhKeyRef.current === key) return
    hinhKeyRef.current = key
    hinhNapRef.current = ''
    if (!key || !coHinh) { setHinh(HINH_TRONG); return }
    let alive = true
    ;(async () => {
      const bid = await findHinhGtBuoi(lopId!, ngay)
      if (!bid) { if (alive) { setHinh(HINH_TRONG); hinhNapRef.current = key }; return }
      const [nhap, c2] = await Promise.all([loadBuoiPicksPhan(bid, 'et'), getHinhCauHinh(bid, 'et')])
      if (alive) { setHinh({ ...nhap, maDe: c2.maDe ?? {}, anhMm: c2.anhMm ?? {}, anhPct: c2.anhPct ?? {} }); hinhNapRef.current = key }
    })().catch((e) => { if (alive) setErr(loiDoc(e)) })
    return () => { alive = false }
  }, [lopId, ngay, coHinh]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!hinhL || !hinh.picks.length) { setHinhMuc({}); return }
    let alive = true
    ;(async () => {
      const out: Record<string, MucIn> = {}
      for (const p of hinh.picks) { const m = (await banInTheoMoHinh('ET', 'et', [p], hinhL, hinh.cheDo, hinh.soDong)).mucs[0]; if (m) out[p.key] = m }
      if (alive) setHinhMuc(out)
    })().catch(() => { /* preview thôi — in thật dựng lại ở ETPrintView */ })
    return () => { alive = false }
  }, [hinhL, hinh.picks, hinh.cheDo, hinh.soDong])

  // ── AUTO: (lớp + ngày) đã có ET ⇒ nạp lại (bản mới) / báo (bản cũ); chưa có ⇒ điền sẵn kế hoạch theo giáo trình buổi ──
  const autoRef = useRef('')
  useEffect(() => {
    if (et || !lopId || !ngay || !khoi) return
    const key = lopId + '|' + ngay
    if (autoRef.current === key) return
    if (rows.some((r) => r.maCau) && !savedId) return            // đang có nội dung chưa lưu ⇒ không đè
    autoRef.current = key
    let alive = true
    ;(async () => {
      const doc = await getETByBuoi(lopId, ngay)
      if (!alive) return
      if (doc && doc.ban_do !== 'moi') { setErr('Buổi này đã có ET soạn theo bản đồ CŨ — sửa ở mục "ET". Không tạo thêm ET bản mới cho cùng buổi.'); return }
      if (doc && doc.id !== savedId) {
        await fillFromET(doc.id, khoi); if (!alive) return
        setSavedId(doc.id); setFlash('Đã nạp ET có sẵn của buổi này — sửa rồi Lưu để cập nhật (3 mã đề & gán HS giữ nguyên).'); return
      }
      if (!doc && plan.length === 0) {
        const dx = await etDeXuat(lopId, ngay); if (!alive) return
        if (dx.dang_bai.length) { setPlan(dx.dang_bai.map((d) => ({ db: d.id, soCau: SO_CAU_MAC_DINH }))); setDeXuatTu(`${dx.dang_bai.length} dạng bài của giáo trình buổi này`) }
      }
    })().catch((e) => { if (alive) setErr(loiDoc(e)) })
    return () => { alive = false }
  }, [lopId, ngay, khoi]) // eslint-disable-line

  useEffect(() => {
    if (et) return
    const trong = !lopId && !ngay && rows.every((r) => !r.maCau) && !plan.length && !hinh.picks.length
    NHAP = trong ? null : { lopId, ngay, savedId, rows, cau, ch, plan, nh: nhRef.current, hinh }
  }, [et, lopId, ngay, savedId, rows, cau, ch, plan, hinh])
  // đổi LỚP ⇒ câu thuộc khối khác ⇒ reset (không reset lúc mount / lần chọn lớp đầu)
  const lopRef = useRef(lopId)
  useEffect(() => {
    if (lopRef.current === lopId) return
    const prev = lopRef.current; lopRef.current = lopId
    if (prev == null) return
    setRows(blankRows()); setCau({}); setCh({}); setPlan([]); setNgay(''); setRoster([]); setClassPrint(null); setDeXuatTu(null); setErr(null); nhRef.current = {}
    setHinh(HINH_TRONG)
    if (!et) setSavedId(null)
  }, [lopId]) // eslint-disable-line
  useEffect(() => { if (!flash) return; const t = setTimeout(() => setFlash(null), 3000); return () => clearTimeout(t) }, [flash])
  useEffect(() => {
    if (!lopId || !ngay) { setRoster([]); return }
    let alive = true
    hsCuaBuoiEt(lopId, ngay).then((r) => { if (alive) setRoster(r) }).catch(() => { if (alive) setRoster([]) })
    return () => { alive = false }
  }, [lopId, ngay])

  // ── soạn ──
  const usedExcept = (idx: number) => rows.filter((_, i) => i !== idx).map((r) => r.maCau).filter((m): m is string => !!m)
  // câu đã dùng NGOÀI khúc hàng [dau..cuoi] (bài nhiều ý = một khúc hàng)
  const usedNgoai = (dau: number, cuoi: number) => rows.filter((_, i) => i < dau || i > cuoi).map((r) => r.maCau).filter((m): m is string => !!m)
  // gợi ý N câu ít dùng của 1 dạng bài (Hình học: theo bài học) — tính ở DB
  async function goiYN(db: string, n: number, tru: string[]): Promise<string[]> {
    const info = dbs.get(db); if (!info) return []
    // Kho Test trước (spec-kho-cau-hoi §16) + bài lớp này chưa thi trước — xếp ở DB
    const ms = info.nh === 'hinh_hoc' ? await hhGoiYBai(db, n, tru, lopId) : await goiYDangBai(info.nhom_id, db, n, tru, null, lopId)
    ghiNh(ms, db)
    return ms
  }
  async function goiY1(db: string, tru: string[]): Promise<string | null> {
    const [m] = await goiYN(db, 1, tru)
    if (m) await napNoiDung([m])
    return m ?? null
  }
  // cuoi > idx = hàng đầu của một bài nhiều ý: đổi dạng bài là thay CẢ khúc hàng của bài bằng 1 câu gợi ý mới
  async function datDangHang(idx: number, db: string, cuoi = idx) {
    try { const m = await goiY1(db, usedNgoai(idx, cuoi)); setRows((rs) => [...rs.slice(0, idx), { db, maCau: m }, ...rs.slice(cuoi + 1)]) }
    catch (e) { setErr(loiDoc(e)) }
  }
  async function doiCau(idx: number) {
    const r = rows[idx]; if (!r.db) return
    try {
      const m = await goiY1(r.db, [...usedExcept(idx), ...(r.maCau ? [r.maCau] : [])])
      if (!m) { setFlash('Hết câu khác cho dạng bài này (đã dùng hết trong đề).'); return }
      setRows((rs) => rs.map((x, i) => (i === idx ? { ...x, maCau: m } : x)))
    } catch (e) { setErr(loiDoc(e)) }
  }
  async function sinhTheoKeHoach() {
    const ps = plan.filter((p) => p.soCau > 0)
    if (!ps.length) return
    setBulkBusy(true); setErr(null)
    try {
      const used = rows.map((r) => r.maCau).filter((m): m is string => !!m)
      const moi: Row[] = []; const thieu: string[] = []
      for (const p of ps) {
        const info = dbs.get(p.db); if (!info) { thieu.push(`${p.db}: không còn trên bản đồ`); continue }
        const got = await goiYN(p.db, p.soCau, used)
        got.forEach((m) => { used.push(m); moi.push({ db: p.db, maCau: m }) })
        if (got.length < p.soCau) thieu.push(`${info.ten}: chỉ được ${got.length}/${p.soCau} câu`)
      }
      await napNoiDung(moi.map((r) => r.maCau!))
      setRows((rs) => [...rs.filter((r) => r.db || r.maCau), ...moi])
      setPlan([]); setDeXuatTu(null)
      if (thieu.length) setErr(`Thiếu câu ở vài dạng bài (kho hết câu chưa dùng trong đề):\n${thieu.join('\n')}`)
    } catch (e) { setErr(loiDoc(e)) } finally { setBulkBusy(false) }
  }
  const themHang = () => setRows((rs) => [...rs, { db: null, maCau: null }])
  const xoaHang = (idx: number) => setRows((rs) => rs.filter((_, i) => i !== idx))
  const xoaKhuc = (dau: number, cuoi: number) => setRows((rs) => rs.filter((_, i) => i < dau || i > cuoi))
  // Cấu hình in nhận MỘT mã câu hoặc MỌI ý của một bài nhiều ý (Thùy 14/12): cấu hình của bài ghi vào mọi ý ⇒ ý nào đứng đầu khi in,
  // và đề 2/3 (kế thừa theo từng ý) đều đọc ra cùng một giá trị.
  const dsMa = (m: string | string[]) => (Array.isArray(m) ? m : [m])
  const setLines = (m: string, n: number) => setCh((c) => ({ ...c, btvnLinesByCau: { ...(c.btvnLinesByCau ?? {}), [m]: n } }))
  const setLinesBai = (maY: string[], n: number) => setCh((c) => ({ ...c, btvnLinesByCau: { ...(c.btvnLinesByCau ?? {}), ...etChiaDong(maY, n) } }))   // ô "dòng cả bài"
  const setForm = (m: string | string[], f: ETFormKind) => setCh((c) => ({ ...c, etFormByCau: { ...(c.etFormByCau ?? {}), ...Object.fromEntries(dsMa(m).map((x) => [x, f])) } }))
  const setColCau = (m: string | string[], n: number) => setCh((c) => ({ ...c, colByCau: { ...(c.colByCau ?? {}), ...Object.fromEntries(dsMa(m).map((x) => [x, n])) } }))
  // Hình của câu khi IN (như builder giáo trình — Thùy 28/10): chế độ hiện/ô trống/bỏ + cỡ % ảnh gốc; đề 2/3 kế thừa câu gốc lúc in
  const setCheDo = (m: string | string[], v: CheDoHinh) => setCh((c) => ({ ...c, hinhCheDoByCau: { ...(c.hinhCheDoByCau ?? {}), ...Object.fromEntries(dsMa(m).map((x) => [x, v])) } }))
  const setAnhMm = (m: string | string[], v: { pct: number; mm: number } | null) => setCh((c) => {
    const mm = { ...(c.anhMmByCau ?? {}) }, pct = { ...(c.anhPctByCau ?? {}) }
    for (const x of dsMa(m)) { if (v && v.mm > 0) { mm[x] = v.mm; pct[x] = v.pct } else { delete mm[x]; delete pct[x] } }
    return { ...c, anhMmByCau: mm, anhPctByCau: pct }
  })
  const setAnhPhai = (m: string | string[], v: boolean) => setCh((c) => ({ ...c, anhPhaiByCau: { ...(c.anhPhaiByCau ?? {}), ...Object.fromEntries(dsMa(m).map((x) => [x, v])) } }))

  // ── 3 mã đề — tính ở DB ──
  const baseRows = () => rows.filter((r) => r.maCau && r.db).map((r) => ({ maDang: r.db!, maCau: r.maCau! }))
  async function tinhMaDe(chGoc: CauHinh, bank: Record<string, CauHoi>): Promise<CauHinh> {
    const rs = baseRows()
    const base = rs.map((b) => ({ ma_cau: b.maCau, dang_bai: b.maDang, form: bank[b.maCau] ? etFormOf(bank[b.maCau], chGoc) : 'tra_loi_ngan' }))
    const kq = await etMaDe(khoi, base)
    // ⭐ Bài Hình–Học nhiều ý: 3 mã đề DÙNG CHUNG một bài (Thùy 14/12 "làm như MT") — đề 2 / 3 của mỗi ý = chính ý đó, bỏ câu DB vừa chọn cho ý.
    //   Vẫn gửi các ý lên DB để hàm coi chúng là câu đã dùng (không lấy ý của bài này làm đề 2 / 3 cho câu khác cùng dạng bài).
    const chung = etYChungBai(rs.map((b) => bank[b.maCau]).filter((c): c is CauHoi => !!c))
    const etm: Record<string, string[]> = { ...kq.etMaDe }
    for (const m of chung) etm[m] = [m, m]
    const dung = new Set([...rs.map((b) => b.maCau), ...Object.values(etm).flat()])
    for (const b of rs) ghiNh(etm[b.maCau] ?? [], b.maDang)   // đề 2/3 cùng dạng bài ⇒ cùng nhánh với câu gốc
    await napNoiDung(Object.values(etm).flat().filter((m): m is string => !!m), bank)
    return { ...chGoc, etMaDe: etm, etFormByCau: { ...(chGoc.etFormByCau ?? {}), ...Object.fromEntries(Object.entries(kq.etFormByCau).filter(([m]) => dung.has(m))) } }
  }
  // Thẻ bài nhiều ý của ET lưu TRƯỚC 14/12 (đề 2 / 3 còn đổi theo từng ý): một nút đưa cả bài về "3 mã đề dùng chung", không phải sinh lại cả đề.
  const dungChungBai = (maY: string[]) => setCh((c) => ({ ...c, etMaDe: { ...(c.etMaDe ?? {}), ...Object.fromEntries(maY.map((m) => [m, [m, m]])) } }))
  // Mã đề 2/3 của bài Hình (khuôn MT): bài kho ⇒ bài kho khác cùng mô hình, cùng số ý; chuỗi ⇒ bản khác cùng node.
  //   Thiếu bản khác ⇒ dùng lại bài gốc (Thùy 24/08 — không để trống chặn in). chiThieu = chỉ bài chưa có mã đề.
  async function tinhMaDeHinh(h: EtHinh, chiThieu: boolean): Promise<EtHinh> {
    if (!h.picks.length) return { ...h, maDe: {} }
    const L = hinhL ?? await loadLuoi(khoi)
    const maDe: EtHinh['maDe'] = {}
    for (const p of h.picks) {
      const sig = sigPickHinh(p), cu = h.maDe[sig]
      if (chiThieu && cu?.[0] && cu[1]) { maDe[sig] = cu; continue }
      const goc = banCuaPick(p)
      const opts = p.kind === 'bai' ? await goiYMaDeBaiKho(p.moHinhId, p.baiId, 2) : await goiYMaDeChoBai(chuoiKetNoi(L, p.nodeIds[0]), goc, 2)
      maDe[sig] = [(opts[0]?.ban ?? goc) as HinhBanRef, (opts[1]?.ban ?? goc) as HinhBanRef]
    }
    return { ...h, maDe }
  }
  async function sinhMaDe() {
    if (!baseRows().length && !hinh.picks.length) return
    try {
      if (baseRows().length) setCh(await tinhMaDe(ch, cau))
      if (hinh.picks.length) setHinh(await tinhMaDeHinh(hinh, false))
    } catch (e) { setErr(loiDoc(e)) }
  }
  const chonHinh = (i: number | null, p: PickItem) => setHinh((h) => {
    if (i == null) return { ...h, picks: [...h.picks, p] }
    const cu = h.picks[i]; if (!cu) return h
    const cheDo = { ...h.cheDo, [p.key]: h.cheDo[cu.key] ?? 'hien' }, soDong = { ...h.soDong }
    if (h.soDong[cu.key] != null) soDong[p.key] = h.soDong[cu.key]
    return { ...h, picks: h.picks.map((x, j) => (j === i ? p : x)), cheDo, soDong }
  })
  const xoaHinh = (i: number) => setHinh((h) => ({ ...h, picks: h.picks.filter((_, j) => j !== i) }))
  // cỡ ảnh khi in của 1 bài (khoá = sig bài) — cùng ô AnhMmCtl của câu Đại / Hình–Học
  const setAnhHinh = (sig: string, v: { pct: number; mm: number } | null) => setHinh((h) => {
    const mm = { ...(h.anhMm ?? {}) }, pct = { ...(h.anhPct ?? {}) }
    if (v && v.mm > 0) { mm[sig] = v.mm; pct[sig] = v.pct } else { delete mm[sig]; delete pct[sig] }
    return { ...h, anhMm: mm, anhPct: pct }
  })
  // ↻ Đổi = bản khác ít dùng nhất (bài kho: bài khác cùng mô hình, cùng số ý) — giữ key ⇒ giữ chế độ hình / số dòng
  async function doiHinh(i: number) {
    const p = hinh.picks[i]; if (!p) return
    try {
      const L = hinhL ?? await loadLuoi(khoi)
      const opts = p.kind === 'bai' ? await goiYMaDeBaiKho(p.moHinhId, p.baiId, 1) : await goiYMaDeChoBai(chuoiKetNoi(L, p.nodeIds[0]), banCuaPick(p), 1)
      if (!opts.length) { setFlash(p.kind === 'bai' ? 'Kho của mô hình chưa có bài khác cùng số ý.' : 'Kho chưa có bản khác cho bài này (cùng node).'); return }
      setHinh((h) => ({ ...h, picks: h.picks.map((x, j) => (j === i ? applyBanToPick(x, opts[0].ban as HinhBanRef) : x)) }))
    } catch (e) { setErr(loiDoc(e)) }
  }
  const setVar = (base: string, v: number, m: string, form: ETFormKind) => setCh((c) => setVarInCh(c, base, v, m, form))
  const usedMoiDe = () => usedMoiDeLib(baseRows(), ch)
  const oTrong = (chk: CauHinh = ch) => oTrongMaDe(baseRows(), chk)
  const hinhDu = hinh.picks.every((p) => { const m = hinh.maDe[sigPickHinh(p)]; return !!(m?.[0] && m[1]) })
  const deReady = (baseRows().length > 0 || hinh.picks.length > 0) && (baseRows().length === 0 || (!!ch.etMaDe && oTrong().length === 0)) && hinhDu
  const setHsMa = (hsId: string, maDe: number) => setCh((c) => ({ ...c, hsMaDe: { ...(c.hsMaDe ?? {}), [hsId]: maDe } }))
  const vang = (hs: HsBuoiEt) => hs.diem_danh === 'vang' || hs.diem_danh === 'vang_phep'
  const coMat = roster.filter((hs) => hs.diem_danh === 'co_mat')
  const chuaDanh = roster.filter((hs) => hs.diem_danh === null)
  // Rải xoay vòng 1·2·3 cho em CHƯA vắng (em vắng để trống — gán tay khi học bù)
  const raiTuDong = () => setCh((c) => { const m = { ...(c.hsMaDe ?? {}) }; roster.filter((hs) => !vang(hs)).forEach((hs, i) => { m[hs.id] = (i % 3) + 1 }); return { ...c, hsMaDe: m } })
  async function inTheoHS(list: HsBuoiEt[]) {
    const id = await persistET(); if (!id) return
    setClassPrint(list.map((hs) => ({ id: hs.id, ho_ten: hs.ho_ten, maDe: ch.hsMaDe?.[hs.id] ?? 1 })))
  }
  const previewFull = useMemo<TaiLieuFull>(() => {
    const chon = rows.filter((r) => r.maCau && cau[r.maCau!])
    const baseCaus = sortETCaus(chon.map((r) => cau[r.maCau!]), ch)
    const ten = lop && ngay ? `ET ${lop.ten_lop} · ${ngay.split('-').reverse().join('/')}` : (et?.ten ?? 'ET')
    return {
      taiLieu: { ...(et ?? {}), id: et?.id ?? 'preview', ten, loai: 'et', mon, nhanh: null, khoi, lop_id: lopId, ngay, cau_hinh: { ...ch, nhanhByCau: { ...(ch.nhanhByCau ?? {}), ...nhRef.current } }, ban_do: 'moi' } as any,
      phans: [{ id: 'custom', tai_lieu_id: 'preview', thu_tu: 0, loai_phan: 'custom', ref_ma: null, tieu_de: 'ET', noi_dung: null, hien_lt: false, caus: baseCaus } as any],
    } as TaiLieuFull
  }, [rows, cau, ch, lop, ngay, khoi, lopId, et])

  // ── lưu (create / update) — giữ nguyên khuôn ET cũ: câu theo thứ tự in, mã đề phủ đúng bộ câu gốc ──
  // ⭐ 17/11 (Thùy: "1 buổi chỉ có 1 ET"): 4 buổi tháng 11 có 2 ET giống hệt tạo cách nhau 1–2 giây — hai lượt lưu chạy chồng
  //   (Lưu + In, hoặc bấm đúp trước khi `busy` kịp vẽ lại) cùng thấy "chưa có id" ⇒ cùng tạo mới. Một lượt lưu tại một thời điểm:
  //   lượt đến sau nhận đúng kết quả của lượt đang chạy. Lưới cuối = unique index ở DB (mig 202611171950).
  const dangLuuRef = useRef<Promise<string | null> | null>(null)
  function persistET(): Promise<string | null> {
    if (dangLuuRef.current) return dangLuuRef.current
    const p = persistETThat().finally(() => { dangLuuRef.current = null })
    dangLuuRef.current = p
    return p
  }
  async function persistETThat(): Promise<string | null> {
    if (!lop) { setErr('Chọn lớp.'); return null }
    if (!ngay) { setErr('Chọn ngày buổi học.'); return null }
    const chon = rows.filter((r) => r.maCau) as { db: string | null; maCau: string }[]
    if (!chon.length && !hinh.picks.length) { setErr('ET cần ít nhất 1 câu hoặc 1 bài Hình – Luyện.'); return null }
    if (!chon.length && (savedId ?? et?.id)) { setErr('ET này đã lưu câu Đại/Hình học — muốn bỏ hết câu thì xoá ET ở Kho tài liệu; còn không, giữ lại ít nhất 1 câu.'); return null }
    if (chon.some((r) => !r.db)) { setErr('Có câu chưa thuộc dạng bài nào của bản đồ mới — chọn lại dạng bài cho hàng đó.'); return null }
    if (coHinh && hinhNapRef.current !== `${lop.id}|${ngay}`) { setErr('Bài Hình – Luyện của buổi chưa tải xong — đợi vài giây rồi Lưu lại.'); return null }
    setBusy(true); setErr(null)
    try {
      if (!chon.length) { await luuHinh(lop.id, ngay, ch.hsMaDe); return 'preview' }   // ET chỉ có Hình – Luyện: không có tài liệu ET Đại
      const bank = await napNoiDung(chon.map((r) => r.maCau))
      const conThieu = chon.filter((r) => !bank[r.maCau]).map((r) => r.maCau)
      if (conThieu.length) { setErr(`Không nạp được nội dung câu: ${conThieu.join(', ')} — chưa lưu.`); return null }
      const baseSet = chon.map((r) => r.maCau)
      const cur = ch.etMaDe ?? {}
      const lech = baseSet.some((m) => !cur[m]) || Object.keys(cur).some((k) => !baseSet.includes(k))
      const chSave: CauHinh = { ...(lech ? await tinhMaDe(ch, bank) : ch) }
      if (lech) setCh(chSave)
      // nhánh kho của từng câu (gốc + đề 2/3) — chỉ câu khác Đại (khuôn MT); chấm/in/đo đọc qua đây.
      // ⭐ 02/11: suy LẠI từ dạng bài của hàng (khoá thật, luôn có) ngay lúc lưu — không tin riêng nhRef (bộ nhớ tạm, từng mất
      //   khi rời màn ⇒ ET 7S2 02/11 lưu câu Hình không nhánh ⇒ mở lại câu rụng im lặng). Dạng bài chưa tải ⇒ không đoán, dừng.
      if (!dbs.size) { setErr('Bản đồ dạng bài của khối chưa tải xong — đợi vài giây rồi Lưu lại.'); return null }
      for (const r of chon) if (r.db && dbs.has(r.db)) ghiNh([r.maCau, ...(chSave.etMaDe?.[r.maCau] ?? [])], r.db)
      const dung = new Set([...baseSet, ...Object.values(chSave.etMaDe ?? {}).flat().filter((m): m is string => !!m)])
      const nbc = Object.fromEntries(Object.entries(nhRef.current).filter(([m]) => dung.has(m)))
      if (Object.keys(nbc).length) chSave.nhanhByCau = nbc; else delete chSave.nhanhByCau
      const soTrong = baseSet.filter((m) => { const a = chSave.etMaDe?.[m]; return !a || !a[0] || !a[1] }).length
      if (soTrong) { setErr(`Mã đề 2/3 còn ${soTrong} ô TRỐNG — bấm ✎ ở đề 2/đề 3 để chọn tay rồi lưu lại. Chưa lưu.`); return null }
      const maCaus = sortETCaus(chon.map((r) => bank[r.maCau]), chSave).map((c) => c.ma_cau)
      const ten = `ET ${lop.ten_lop} · ${ngay.split('-').reverse().join('/')}`
      const id = savedId ?? et?.id ?? null
      // tạo mới mà buổi đã có ET bản đồ mới ⇒ DỪNG (không tạo bản thứ hai, cũng không lưu đè im lặng lên ET có thể đã chấm)
      if (!id && await getETMoiByBuoi(lop.id, ngay)) { setErr(`Buổi ${ngay.split('-').reverse().join('/')} của ${lop.ten_lop} đã có ET — mở ET đó ở Kho tài liệu để sửa. Mỗi buổi chỉ một ET.`); return null }
      if (id && await updateET(id, { ten, lop_id: lop.id, ngay, cau_hinh: chSave })) {
        await setETCaus(id, maCaus)
        useStore.getState().enqueueLinkGen(id, 'et')
        await luuHinh(lop.id, ngay, chSave.hsMaDe)
        return id
      }
      const created = await createET({ lopId: lop.id, ngay, ten, khoi: lop.khoi ?? '', mon: lop.mon, nhanh: null, banDo: 'moi' })
      await setETCaus(created.id, maCaus)
      if (Object.keys(chSave).length) await updateET(created.id, { cau_hinh: chSave })
      useStore.getState().enqueueLinkGen(created.id, 'et')
      await luuHinh(lop.id, ngay, chSave.hsMaDe)
      setSavedId(created.id)
      return created.id
    } catch (e) { setErr(loiDoc(e)); return null } finally { setBusy(false) }
  }
  // Bài Hình – Luyện ⇒ buổi Hình (lớp,ngày) phan='et'. Không có bài và buổi chưa từng có ⇒ không tạo buổi Hình rỗng.
  async function luuHinh(lId: string, ng: string, hsMaDe: CauHinh['hsMaDe']) {
    if (!coHinh) return
    if (hinhNapRef.current !== `${lId}|${ng}`) throw new Error('Bài Hình – Luyện của buổi chưa tải xong — đợi vài giây rồi Lưu lại.')
    const bid = hinh.picks.length ? await ensureHinhGtBuoiForBuoi(lId, ng) : await findHinhGtBuoi(lId, ng)
    if (!bid) return
    const h = await tinhMaDeHinh(hinh, true)
    setHinh(h)
    await saveBuoiSelectionPhan(bid, 'et', { picks: h.picks.map((p) => ({ ...p, phan: 'et' as const })), cheDo: h.cheDo, soDong: h.soDong })
    // cỡ ảnh chỉ giữ cho bài còn trong ET
    const con = new Set(h.picks.map(sigPickHinh))
    const loc = (r?: Record<string, number>) => Object.fromEntries(Object.entries(r ?? {}).filter(([k]) => con.has(k)))
    await patchHinhCauHinh(bid, 'et', { maDe: h.maDe, hsMaDe: hsMaDe ?? {}, anhMm: loc(h.anhMm), anhPct: loc(h.anhPct) })
  }
  async function luu() {
    const id = await persistET(); if (!id) return
    if (editing) { onClose?.(); return }
    setLopId(null); setNgay(''); setRows(blankRows()); setCau({}); setCh({}); setPlan([]); setSavedId(null); setDeXuatTu(null); autoRef.current = ''
    setHinh(HINH_TRONG); hinhKeyRef.current = ''; hinhNapRef.current = ''
    setFlash('Đã lưu ET vào Kho tài liệu. Form đã reset để tạo ET mới.')
  }

  // nhánh có dạng bài ở khối này (ẩn nút nhánh trống)
  const nhCo = DS_NH.filter((nh) => [...dbs.values()].some((d) => d.nh === nh))
  // kế hoạch: thay phần của 1 nhánh, giữ nguyên các nhánh khác
  function datPlanNhanh(nh: Nh, ids: string[]) {
    const cu = new Map(plan.map((p) => [p.db, p.soCau]))
    setPlan([...plan.filter((p) => nhCuaDb(p.db) !== nh), ...ids.map((db) => ({ db, soCau: cu.get(db) ?? SO_CAU_MAC_DINH }))])
  }
  // cuoi > i = đang chọn lại cho một bài nhiều ý ⇒ thay CẢ khúc hàng [i..cuoi] của bài bằng các ý vừa chọn
  async function chotCauHang(i: number, ms: string[], cuoi = i) {
    const used = new Set(usedNgoai(i, cuoi))
    // Hình – Học bài nhiều ý (Thùy 09/11): chọn được NHIỀU ý trong 1 lần ⇒ ý đầu vào hàng này, các ý sau thêm hàng NGAY DƯỚI, cùng dạng bài
    // (1 ý = 1 câu = 1 hàng, chấm từng ý). Câu thường vẫn 1 câu/hàng như cũ.
    let picks = ms.filter((m) => !used.has(m))
    const db = rows[i]?.db ?? null
    if (picks.length) {
      ghiNh(picks, db)
      const bk = await napNoiDung(picks)
      if (picks.every((m) => bk[m])) picks = sortETCaus(picks.map((m) => bk[m]), ch).map((c) => c.ma_cau)   // ý cùng bài theo nhãn a → b → c
    }
    const pick = picks[0] ?? null
    setRows((rs) => [...rs.slice(0, i), { ...rs[i], maCau: pick }, ...picks.slice(1).map((m) => ({ db, maCau: m })), ...rs.slice(cuoi + 1)])
    setChonCau(null)
  }
  async function chotCauDe(ms: string[]) {
    if (!chonVar) return
    const used = usedMoiDe()
    const pick = ms.find((m) => !used.has(m)) ?? ms[0] ?? null
    if (pick) { ghiNh([pick], chonVar.db); await napNoiDung([pick]); setVar(chonVar.base, chonVar.v, pick, chonVar.form) }
    setChonVar(null)
  }
  if (loading) return <div className="p-8 text-sm text-slate-400">Đang tải…</div>
  const soCauDai = rows.filter((r) => r.maCau).length
  const soCau = soCauDai + hinh.picks.length   // câu + bài Hình – Luyện (mỗi bài 1 ô Đ/C/S đầu phiếu)
  const daChonPlan: ChonBuoi = (() => {
    const m = new Map<string, string[]>()
    for (const p of plan) { const d = dbs.get(p.db); if (d && d.nh === chonPlan) m.set(d.nhom_id, [...(m.get(d.nhom_id) ?? []), p.db]) }
    return [...m.entries()].map(([nhom, dang_bai]) => ({ nhom, dang_bai }))
  })()

  // ── Hình–Học BÀI NHIỀU Ý (Thùy 14/12 "3 ý cùng 1 bài hình thì không hiện thành 3 câu mà ghép thành 1 trên builder — dòng chung tổng
  // cả 3 ý, hiện 3 ý rồi hiện dòng"): các hàng ý CÙNG BÀI (bai_y) liền nhau, cùng dạng bài, cùng nhóm in ⇒ vẽ MỘT thẻ, MỘT ô "dòng cả bài".
  // Chỉ gom HIỂN THỊ — dữ liệu vẫn 1 ý = 1 hàng = 1 câu (chấm từng ý, số câu trên phiếu không đổi). Điều kiện gom khớp bản in
  // (yCungBai của ETPrintView: cùng bài, cùng nhóm in, tách được lời dẫn).
  const cauHang = (i: number) => (rows[i]?.maCau ? cau[rows[i].maCau!] ?? null : null)
  const khoiY = (() => {
    const dau = new Map<number, number>(); const sau = new Set<number>()
    for (let i = 0; i < rows.length; i++) {
      const c = cauHang(i)
      if (!c?.bai_y || tachLoiDanY(c) === null) continue
      let j = i
      for (; j + 1 < rows.length; j++) { const n = cauHang(j + 1); if (!n || n.bai_y !== c.bai_y || rows[j + 1].db !== rows[i].db || etGroupOf(n, ch) !== etGroupOf(c, ch)) break }
      if (j > i) { dau.set(i, j); for (let t = i + 1; t <= j; t++) sau.add(t); i = j }
    }
    return { dau, sau }
  })()
  const cuoiKhoi = (i: number) => khoiY.dau.get(i) ?? i
  // 1 dòng "Mã đề 2 / 3" của câu gốc c. Bài nhiều ý: nhan = "a)" — chỉ còn hiện cho ET lưu trước 14/12 (đề 2/3 đổi theo TỪNG ý), kèm ý thay thuộc bài nào.
  const hangMaDe = (c: CauHoi, db: string | null, v: number, nhan?: string) => {
    const vm = ch.etMaDe?.[c.ma_cau]?.[v] ?? null
    const vc = vm ? cau[vm] : null
    return (
      <div key={`${c.ma_cau}:${v}`} className="flex items-center gap-2 text-[12px]">
        <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">{nhan && <b className="mr-1 text-violet-700">{nhan}</b>}Mã đề {v + 2}</span>
        {vm ? (<>
          <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">{vm}</span>
          {vm === c.ma_cau && <span className="shrink-0 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-700" title="Cụm của câu này không còn câu khác cùng form — đề này dùng lại câu gốc. Bấm ✎ để chọn tay câu khác cùng dạng bài nếu muốn.">= câu gốc</span>}
          {nhan && vc?.bai_y && vc.cau_hoi_y && <span className="shrink-0 font-mono text-[10.5px] text-teal-700" title="Ý thay thuộc bài này">{vc.bai_y} · {vc.nhan_y})</span>}
          <span className="min-w-0 flex-1 line-clamp-2 text-slate-600">{!vc ? '…' : <MathText>{nhan && vc.bai_y && vc.cau_hoi_y ? vc.cau_hoi_y : vc.noi_dung}</MathText>}</span>
        </>) : <span className="min-w-0 flex-1 font-medium text-rose-500">⚠ TRỐNG — bấm Sinh đề 2 &amp; 3 hoặc chọn tay</span>}
        {db && <button onClick={() => setChonVar({ base: c.ma_cau, v, db, form: etFormOf(c, ch) })}
          className="shrink-0 rounded-md border border-slate-300 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:border-violet-400">✎ {vm ? 'Đổi' : 'Chọn'}</button>}
      </div>
    )
  }
  // Thẻ của MỘT bài nhiều ý = khúc hàng [i..j]: lời dẫn + hình 1 lần → các ý a) b) c) → ô "dòng cả bài" (đúng thứ tự phiếu in).
  const theBai = (i: number, j: number) => {
    const r = rows[i]
    const info = r.db ? dbs.get(r.db) : null
    // ý theo nhãn a → b → c = thứ tự in (sortETCaus xếp lúc lưu); idx = hàng của ý trong rows
    const ys = rows.slice(i, j + 1).map((x, t) => ({ idx: i + t, c: cau[x.maCau!] })).sort((a, b) => (a.c.nhan_y ?? '').localeCompare(b.c.nhan_y ?? '') || a.idx - b.idx)
    const dau = ys[0].c, mas = ys.map((y) => y.c.ma_cau)
    const form = etFormOf(dau, ch)
    const formOpts = ET_FORMS.filter((f) => f.v !== 'trac_nghiem' || ys.every((y) => !!(y.c.lua_chon && y.c.lua_chon.length)))
    const cheDo = ch.hinhCheDoByCau?.[dau.ma_cau] ?? 'hien'
    const soDong = etDongCaBai(ch, mas)   // tổng dòng các ý — ET cũ đặt dòng từng ý thì hiện đúng tổng đó
    // 3 mã đề dùng chung bài (Thùy 14/12 "làm như MT"): đề 2 / 3 của mọi ý = chính ý đó. ET lưu trước đó còn đổi theo từng ý ⇒ hiện từng ý + nút đưa về chung.
    const chungDe = mas.every((m) => { const a = ch.etMaDe?.[m]; return !!a && a[0] === m && a[1] === m })
    const coDe = mas.some((m) => !!ch.etMaDe?.[m])
    return (
      <div key={`bai:${dau.bai_y}:${i}`} className="rounded-xl border border-slate-200 border-l-4 border-l-amber-300 bg-white p-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="shrink-0 text-center text-[13px] font-bold text-violet-600" title="Mỗi ý vẫn là 1 câu chấm riêng">{i + 1}–{j + 1}</span>
          <button onClick={() => khoi && setChonHang({ i, nh: info?.nh ?? nhChinh })} disabled={!khoi} title={info ? `${TEN_NH[info.nh]} · ${info.nhom_ten} › ${info.ten}` : undefined}
            className="min-w-[14rem] max-w-[26rem] shrink rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-left text-[13px] hover:border-indigo-400 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-300">
            <span className="line-clamp-2 text-slate-700">{info && info.nh !== nhChinh && <span className="mr-1 rounded bg-sky-50 px-1 text-[10.5px] font-semibold text-sky-700">{TEN_NH[info.nh]}</span>}<TenCT ten={tenDb(r.db)} /></span>
          </button>
          <span className="shrink-0 rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800" title="Bài nhiều ý — các ý in chung lời dẫn + hình, một khối dòng kẻ sau ý cuối; mỗi ý vẫn chấm riêng"><span className="font-mono">{dau.bai_y}</span> · bài {ys.length} ý</span>
          {r.db && <button onClick={() => setChonCau(i)} title="Chọn lại bài / các ý của bài" className="shrink-0 rounded-md border border-slate-300 px-2 py-1 text-[12px] font-medium text-slate-600 hover:border-indigo-400">✎ Chọn</button>}
          {coTest && dauTest.has(dau.ma_cau) && (laCauTest(dauTest.get(dau.ma_cau))
            ? <span title={dauTest.get(dau.ma_cau)!.chon ? 'Bài trưởng khối chọn vào Kho Test' : 'Câu đã nằm trong một bài test trước'} className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">★ Kho Test</span>
            : <span title="Dạng này chưa đủ bài trong Kho Test — câu lấy từ kho bài tập" className="shrink-0 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-orange-700">ngoài Kho Test</span>)}
          <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
            {dau.anh_de && (
              // hình là của CẢ BÀI ⇒ một bộ chỉnh, ghi vào mọi ý
              <AnhMmEditCtx.Provider value={{ mm: ch.anhMmByCau ?? {}, pct: ch.anhPctByCau ?? {}, set: (_m, v) => setAnhMm(mas, v), baChe: info?.nh === 'hinh_hoc',
                phai: (m) => ch.anhPhaiByCau?.[m] ?? nhRef.current[m] === 'hinh_hoc', setPhai: (_m, v) => setAnhPhai(mas, v) }}>
                <CheDoHinhBtn cur={cheDo} onChange={(v) => setCheDo(mas, v)} />
                {cheDo !== 'khong' && <AnhMmCtl ma={dau.ma_cau} url={dau.anh_de} />}
              </AnhMmEditCtx.Provider>
            )}
            <label className="flex shrink-0 items-center gap-1 text-[11px] text-slate-500" title="Tích = các ý in 2 cột cạnh nhau (ý ngắn); khối dòng kẻ chung vẫn trải hết bề ngang">
              <input type="checkbox" checked={mas.every((m) => (ch.colByCau?.[m] ?? 1) === 2)} onChange={(e) => setColCau(mas, e.target.checked ? 2 : 1)} className="h-3.5 w-3.5 accent-sky-600" />
              2 cột
            </label>
            <button onClick={() => xoaKhuc(i, j)} title="Bỏ cả bài khỏi ET" className="shrink-0 px-1 text-[13px] text-slate-300 hover:text-rose-600">✕</button>
          </div>
        </div>
        <div className="ml-8 mt-2">
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1 text-[14px] leading-relaxed text-slate-800">
              <MathText>{tachLoiDanY(dau) ?? ''}</MathText>
              <div className="mt-1.5 space-y-1">
                {ys.map(({ idx, c: y }) => (
                  <div key={y.ma_cau} className="flex items-start gap-2 rounded-md border border-slate-100 bg-slate-50/60 px-2 py-1">
                    <b className="shrink-0 text-violet-700">{y.nhan_y})</b>
                    <div className="min-w-0 flex-1"><DeY daBiet={y.da_biet} cauHoi={y.cau_hoi_y ?? ''} /></div>
                    <span className="mt-0.5 shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500" title="Mã câu của ý">{y.ma_cau}</span>
                    <button onClick={() => xoaHang(idx)} title="Bỏ ý này" className="shrink-0 px-1 text-[12px] text-slate-300 hover:text-rose-600">✕</button>
                  </div>
                ))}
              </div>
              {form === 'tu_luan' && (
                // dòng kẻ chung của cả bài — nằm SAU các ý, đúng chỗ nó được in
                <label className="mt-1.5 flex items-center gap-2 rounded-md border border-dashed border-slate-300 px-2 py-1.5 text-[12px] text-slate-500" title="Tổng số dòng kẻ chung cho cả bài — in MỘT khối sau ý cuối (bản in)">
                  <span>▤ Dòng kẻ chung cả bài</span>
                  <input type="number" min={0} max={100} value={soDong} onChange={(e) => setLinesBai(mas, Math.max(0, Math.min(100, +e.target.value || 0)))} className="h-7 w-14 rounded border border-slate-300 px-1 text-center text-[12px] text-slate-800" />
                  <span>dòng — in một khối sau ý {ys[ys.length - 1].c.nhan_y})</span>
                </label>
              )}
            </div>
            {dau.anh_de && (
              <AnhMmEditCtx.Provider value={{ mm: ch.anhMmByCau ?? {}, pct: ch.anhPctByCau ?? {}, set: setAnhMm, baChe: false }}>
                <div className="shrink-0"><AnhXem ma={dau.ma_cau} url={dau.anh_de} cheDo={cheDo} /></div>
              </AnhMmEditCtx.Provider>
            )}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] text-slate-400">kho: {loaiLabel(dau.loai_cau)} · in dạng (cả bài):</span>
            <div className="flex gap-0.5">
              {formOpts.map((f) => (
                <button key={f.v} onClick={() => setForm(mas, f.v)} title="Form hiển thị trong đề — đặt cho mọi ý của bài"
                  className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${form === f.v ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{f.lbl}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="ml-8 mt-2 space-y-1 border-t border-dashed border-slate-100 pt-2 text-[12px]">
          {chungDe ? (
            <div className="flex items-center gap-2">
              <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">Mã đề 2 · 3</span>
              <span className="text-slate-600">dùng chung bài này — ba mã đề cùng một bài, cùng các ý</span>
            </div>
          ) : coDe ? (<>
            {ys.flatMap(({ c: y }) => [0, 1].map((v) => hangMaDe(y, r.db, v, `${y.nhan_y})`)))}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-amber-700">Đề 2 · 3 đang đổi theo từng ý ⇒ các ý rơi vào bài khác nhau, phiếu in thành câu rời.</span>
              <button onClick={() => dungChungBai(mas)} className="shrink-0 rounded-md border border-violet-300 bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-700 hover:border-violet-500">Dùng chung bài này cho 3 mã đề</button>
            </div>
          </>) : (
            <span className="text-amber-700">Mã đề 2 · 3: chưa sinh — bấm 🎲 Sinh đề 2 &amp; 3 hoặc Lưu ET (bài nhiều ý: ba mã đề dùng chung bài này)</span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-[#fafafb]">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-5 py-2.5">
        {onClose && <button onClick={onClose} className="text-[13px] font-medium text-slate-400 hover:text-indigo-600">← Kho tài liệu</button>}
        <span className="text-sm font-semibold text-slate-900">{editing ? 'Sửa ET' : 'Tạo ET'}</span>
        <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700" title="ET chọn câu theo bản đồ kiến thức mới (nhóm bài · dạng bài)">🆕 Bản đồ mới</span>
        <div className="ml-2 flex items-center gap-1.5 text-[12px] text-slate-500">Lớp
          <div className="w-44"><SearchSelect value={lopId} onChange={setLopId} placeholder="chọn lớp…"
            options={lops.map((l) => ({ id: l.id, label: l.ten_lop, sub: `${l.mon}${l.khoi ? ' · K' + l.khoi : ''}` }))} /></div>
        </div>
        <div className="flex items-center gap-1.5 text-[12px] text-slate-500">Ngày
          <BuoiNgaySelect lopId={lopId} value={ngay} onChange={setNgay} defaultToday />
        </div>
        {lop && ngay && <span className="font-mono text-[11px] text-violet-500">{maET(lop.ten_lop, ngay)}</span>}
        <span className="ml-auto text-[12px] text-slate-400">{soCauDai} câu{hinh.picks.length > 0 && ` · ${hinh.picks.length} bài Hình – Luyện`}</span>
        {soCau > 0 && <button onClick={() => setPrinting(true)} className="rounded-md border border-slate-300 px-3 py-1.5 text-[13px] font-medium text-slate-600 hover:border-indigo-400">🖨 Xem / In (3 mã đề)</button>}
        <button onClick={luu} disabled={busy || !lop || !ngay || !soCau} className="rounded-md bg-indigo-600 px-4 py-1.5 text-[13px] font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40">{busy ? 'Đang lưu…' : '💾 Lưu ET'}</button>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="min-h-0 flex-1 overflow-auto p-5">
          <div className="mx-auto max-w-[1100px]">
            {flash && <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[13px] font-medium text-emerald-700">✓ {flash}</div>}
            {err && <div className="mb-3 whitespace-pre-line rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[13px] text-rose-600">{err} <button onClick={() => setErr(null)} className="ml-2 text-rose-400 hover:text-rose-700">✕</button></div>}
            <p className="mb-3 text-[12px] text-slate-400">Mỗi câu thuộc 1 <b>dạng bài</b> của bản đồ mới → hệ gợi ý câu <b>ít dùng nhất</b> (đổi được). Câu không trùng nhau trong đề.{!khoi && <span className="text-amber-600"> Chọn <b>lớp</b> trước.</span>}</p>

            {khoi && (
              <div className="mb-3 rounded-xl border border-indigo-100 bg-indigo-50/40 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13px] font-semibold text-indigo-700">⚡ Kế hoạch ET — nhiều dạng bài, mỗi dạng N câu</span>
                  {deXuatTu && <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">điền sẵn từ {deXuatTu}</span>}
                </div>
                <div className="mt-2 space-y-1.5">
                  {plan.length === 0
                    ? <div className="rounded-md border border-dashed border-indigo-200 bg-white px-3 py-4 text-center text-[12px] italic text-slate-400">
                        {lopId && ngay ? 'Buổi này chưa có giáo trình theo bản đồ mới — ' : ''}bấm <b>+ Chọn dạng bài</b> để chọn nhiều dạng bài cùng lúc.</div>
                    : plan.map((p, i) => {
                      const info = dbs.get(p.db)
                      return (
                        <div key={p.db} className="flex items-center gap-2">
                          <span className="w-6 shrink-0 text-center text-[12px] font-bold text-violet-600">{i + 1}</span>
                          <span className="min-w-0 flex-1 truncate rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[13px] text-slate-700" title={info ? `${info.nhom_ten} › ${info.ten}` : p.db}>
                            {info ? <>{info.nh !== nhChinh && <span className="mr-1 rounded bg-sky-50 px-1 text-[10.5px] font-semibold text-sky-700">{TEN_NH[info.nh]}</span>}{info.nh !== 'hinh_hoc' && <span className="text-slate-400"><TenCT ten={info.nhom_ten} /> › </span>}<TenCT ten={info.ten} /></> : p.db}
                          </span>
                          {info && <span className={`shrink-0 text-[11px] ${info.so_cau < p.soCau ? 'font-medium text-rose-600' : 'text-slate-400'}`}>kho {info.so_cau}</span>}
                          <span className="text-[12px] text-slate-400">×</span>
                          <input type="number" min={1} max={50} value={p.soCau}
                            onChange={(e) => { const v = Math.max(1, Math.min(50, +e.target.value || 1)); setPlan((ps) => ps.map((x) => (x.db === p.db ? { ...x, soCau: v } : x))) }}
                            className="h-8 w-16 rounded border border-slate-300 px-1 text-center text-[13px]" />
                          <span className="text-[12px] text-slate-400">câu</span>
                          <button onClick={() => setPlan((ps) => ps.filter((x) => x.db !== p.db))} title="Bỏ dạng bài" className="text-[13px] text-slate-300 hover:text-rose-600">✕</button>
                        </div>
                      )
                    })}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-[12px] font-medium text-indigo-600">+ Chọn dạng bài:</span>
                    {nhCo.map((nh) => (
                      <button key={nh} onClick={() => setChonPlan(nh)} className="rounded-md border border-dashed border-indigo-300 px-2.5 py-1 text-[12px] font-medium text-indigo-600 hover:bg-indigo-50">{TEN_NH[nh]}</button>
                    ))}
                    <button onClick={sinhTheoKeHoach} disabled={bulkBusy || !plan.length}
                      className="ml-auto rounded-md bg-indigo-600 px-3 py-1.5 text-[12px] font-medium text-white hover:bg-indigo-500 disabled:opacity-40">
                      {bulkBusy ? 'Đang sinh…' : `⚡ Sinh ${plan.reduce((s, p) => s + p.soCau, 0)} câu`}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {soCau > 0 && (() => { const t = oTrong().length; const gen = !!(ch.etMaDe && Object.keys(ch.etMaDe).length) || Object.keys(hinh.maDe).length > 0
              return (
                <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-violet-100 bg-violet-50/40 px-3 py-2">
                  <span className="text-[12px] font-semibold text-violet-700">🧩 3 mã đề</span>
                  <span className="text-[11px] text-slate-500">Đề gốc = các câu dưới; đề 2 &amp; 3 tự sinh — cùng dạng bài + cùng cụm + cùng form, khác câu (mỗi HS 1 mã).</span>
                  <button onClick={sinhMaDe} className="ml-auto rounded-md border border-violet-300 bg-white px-2.5 py-1 text-[11px] font-medium text-violet-700 hover:bg-violet-100">🎲 {gen ? 'Sinh lại' : 'Sinh'} đề 2 &amp; 3</button>
                  {t ? <span className="rounded bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-600">{t} ô trống — chọn tay trước khi lưu</span>
                    : !hinhDu ? <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700" title="Bấm Sinh — hoặc Lưu ET, hệ tự lấy bài khác có sẵn (thiếu thì dùng lại bài gốc)">bài Hình chưa có đề 2 &amp; 3</span>
                    : gen ? <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600">✓ đủ 3 mã đề</span> : null}
                </div>
              ) })()}
            {coTest && soCauDai > 0 && (() => {   // đếm hàng đang hiện (badge) — dấu lấy từ DB
              const co = rows.filter((r) => r.maCau && dauTest.has(r.maCau)), test = co.filter((r) => laCauTest(dauTest.get(r.maCau!))).length
              return co.length > 0 && (
                <div className="mb-2 flex flex-wrap items-center gap-2 text-[12px] text-slate-600">
                  <span>{co.length} câu:</span>
                  <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 font-semibold text-amber-700">★ {test} Kho Test</span>
                  {co.length - test > 0 && <span className="rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 font-medium text-orange-700">{co.length - test} ngoài Kho Test</span>}
                </div>)
            })()}
            <p className="mb-3 text-[11px] text-slate-400">🧱 Tích <b>2 cột</b> ở từng câu. Các câu tích 2 cột <b>liền nhau</b> tự xếp cạnh nhau; câu ngắn nên để 2 cột cho tiết kiệm giấy.</p>

            <div className="space-y-2">
              {rows.map((r, i) => {
                if (khoiY.sau.has(i)) return null                       // ý sau của bài nhiều ý — đã vẽ trong thẻ của bài
                if (khoiY.dau.has(i)) return theBai(i, khoiY.dau.get(i)!)
                const c = r.maCau ? cau[r.maCau] : null
                const form = c ? etFormOf(c, ch) : null
                const formOpts = ET_FORMS.filter((f) => f.v !== 'trac_nghiem' || !!(c?.lua_chon && c.lua_chon.length))
                const info = r.db ? dbs.get(r.db) : null
                return (
                  <div key={i} className="rounded-xl border border-slate-200 bg-white p-3">
                    {/* ⭐ 02/11 (Thùy: "ET hình bị lỗi cấu trúc hiển thị… phóng to khu vực chọn câu"): 2 tầng như CauRow của builder —
                        dòng 1 = số · dạng bài · mọi nút; dòng 2 = ĐỀ trải hết bề ngang + hình bên phải (trước: đề bị ép còn ~100px
                        giữa dãy nút, `truncate` cắt cụt câu nhiều ý a/b/c). */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-6 shrink-0 text-center text-[13px] font-bold text-violet-600">{i + 1}</span>
                      <button onClick={() => khoi && setChonHang({ i, nh: info?.nh ?? nhChinh })} disabled={!khoi} title={info ? `${TEN_NH[info.nh]} · ${info.nhom_ten} › ${info.ten}` : undefined}
                        className="min-w-[14rem] max-w-[26rem] shrink rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-left text-[13px] hover:border-indigo-400 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-300">
                        {r.db ? <span className="line-clamp-2 text-slate-700">{info && info.nh !== nhChinh && <span className="mr-1 rounded bg-sky-50 px-1 text-[10.5px] font-semibold text-sky-700">{TEN_NH[info.nh]}</span>}<TenCT ten={tenDb(r.db)} /></span>
                          : r.maCau ? <span className="text-amber-600">⚠ câu chưa thuộc dạng bài mới</span>
                          : <span className={khoi ? 'text-indigo-500' : ''}>{khoi ? '+ chọn dạng bài…' : 'chọn lớp trước'}</span>}
                      </button>
                      {r.db && (
                        <div className="flex shrink-0 gap-1">
                          <button onClick={() => doiCau(i)} title="Đổi câu khác (Kho Test trước, rồi ít dùng kế tiếp)" className="rounded-md bg-indigo-50 px-2 py-1 text-[12px] font-medium text-indigo-700 hover:bg-indigo-100">↻ Đổi</button>
                          <button onClick={() => setChonCau(i)} className="rounded-md border border-slate-300 px-2 py-1 text-[12px] font-medium text-slate-600 hover:border-indigo-400">✎ Chọn</button>
                        </div>
                      )}
                      {coTest && r.maCau && dauTest.has(r.maCau) && (laCauTest(dauTest.get(r.maCau))
                        ? <span title={dauTest.get(r.maCau)!.chon ? 'Bài trưởng khối chọn vào Kho Test' : 'Câu đã nằm trong một bài test trước'} className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">★ Kho Test</span>
                        : <span title="Dạng này chưa đủ bài trong Kho Test — câu lấy từ kho bài tập" className="shrink-0 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-orange-700">ngoài Kho Test</span>)}
                      <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
                        {c && form === 'tu_luan' && (
                          <label className="flex shrink-0 items-center gap-1 text-[11px] text-slate-400" title="Số dòng kẻ cho HS viết (bản in)">dòng
                            <input type="number" min={0} max={100} value={ch.btvnLinesByCau?.[c.ma_cau] ?? 4} onChange={(e) => setLines(c.ma_cau, Math.max(0, Math.min(100, +e.target.value || 0)))} className="h-7 w-12 rounded border border-slate-300 px-1 text-center text-[12px]" />
                          </label>
                        )}
                        {c && c.anh_de && (
                          // 3 chế độ (có ô trống cho HS vẽ) chỉ ở câu Hình học, như builder; Đại / HGT: hiện ↔ bỏ
                          <AnhMmEditCtx.Provider value={{ mm: ch.anhMmByCau ?? {}, pct: ch.anhPctByCau ?? {}, set: setAnhMm, baChe: info?.nh === 'hinh_hoc',
                            phai: (m) => ch.anhPhaiByCau?.[m] ?? nhRef.current[m] === 'hinh_hoc', setPhai: setAnhPhai }}>
                            <CheDoHinhBtn cur={ch.hinhCheDoByCau?.[c.ma_cau] ?? 'hien'} onChange={(v) => setCheDo(c.ma_cau, v)} />
                            {(ch.hinhCheDoByCau?.[c.ma_cau] ?? 'hien') !== 'khong' && <AnhMmCtl ma={c.ma_cau} url={c.anh_de} />}
                          </AnhMmEditCtx.Provider>
                        )}
                        {c && (
                          <label className="flex shrink-0 items-center gap-1 text-[11px] text-slate-500" title="Tích = in 2 cột — các câu 2 cột LIỀN NHAU tự xếp cạnh nhau">
                            <input type="checkbox" checked={(ch.colByCau?.[c.ma_cau] ?? 1) === 2} onChange={(e) => setColCau(c.ma_cau, e.target.checked ? 2 : 1)} className="h-3.5 w-3.5 accent-sky-600" />
                            2 cột
                          </label>
                        )}
                        <button onClick={() => xoaHang(i)} title="Xoá hàng" className="shrink-0 px-1 text-[13px] text-slate-300 hover:text-rose-600">✕</button>
                      </div>
                    </div>
                    <div className="ml-8 mt-2">
                      {c ? (
                        <div className="flex items-start gap-4">
                          <div className="min-w-0 flex-1 text-[14px] leading-relaxed text-slate-800"><MathText>{c.noi_dung}</MathText></div>
                          {c.anh_de && (
                            <AnhMmEditCtx.Provider value={{ mm: ch.anhMmByCau ?? {}, pct: ch.anhPctByCau ?? {}, set: setAnhMm, baChe: false }}>
                              <div className="shrink-0"><AnhXem ma={c.ma_cau} url={c.anh_de} cheDo={ch.hinhCheDoByCau?.[c.ma_cau] ?? 'hien'} /></div>
                            </AnhMmEditCtx.Provider>
                          )}
                        </div>
                      ) : r.db ? <span className="text-[12px] italic text-slate-400">chưa có câu</span>
                        : <span className="text-[12px] italic text-slate-300">chọn dạng bài để hệ gợi ý câu</span>}
                      {c && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500" title="Mã câu">{c.ma_cau}</span>
                          <span className="text-[10px] text-slate-400">kho: {loaiLabel(c.loai_cau)} · in dạng:</span>
                          <div className="flex gap-0.5">
                            {formOpts.map((f) => (
                              <button key={f.v} onClick={() => setForm(c.ma_cau, f.v)} title="Form hiển thị trong đề (khác loại kho)"
                                className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${form === f.v ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{f.lbl}</button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    {c && (
                      <div className="ml-8 mt-2 space-y-1 border-t border-dashed border-slate-100 pt-2">
                        {[0, 1].map((v) => hangMaDe(c, r.db, v))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <button onClick={themHang} className="mt-3 w-full rounded-xl border-2 border-dashed border-violet-200 bg-violet-50/40 py-2.5 text-[14px] font-medium text-violet-700 transition hover:bg-violet-50">+ Thêm câu</button>

            {coHinh && khoi && (
              <div className="mt-5">
                <div className="mb-2 flex flex-wrap items-baseline gap-2">
                  <span className="text-[13px] font-semibold text-amber-800">📐 Hình – Luyện</span>
                  <span className="text-[11px] text-slate-400">Bài mô hình nhiều ý — mỗi ý 1 ô chấm ở tab Chấm ET. In thành phần riêng sau các câu trên.</span>
                </div>
                <div className="space-y-2">
                  {hinh.picks.map((p, i) => {
                    const m = hinhMuc[p.key]
                    const cd = CHE_DO_HINH.find((x) => x.ma === (hinh.cheDo[p.key] ?? 'hien'))!
                    const md = hinh.maDe[sigPickHinh(p)]
                    const tenBai = p.kind === 'bai' ? ((m as { ma?: string | null } | undefined)?.ma ?? 'bài kho')
                      : p.nodeIds.map((nid) => hinhL?.baiToan.find((b) => b.id === nid)?.ma).filter(Boolean).join(' → ') || `${p.nodeIds.length} ý`
                    return (
                      <div key={p.key} className="rounded-xl border border-amber-200 bg-amber-50/30 p-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="shrink-0 text-[13px] font-bold text-amber-700">Bài {i + 1}</span>
                          <button onClick={() => setHinhPicker({ i })} title="Chọn bài Hình khác" className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-left text-[13px] hover:border-indigo-400">
                            <span className="font-mono text-[12px] text-slate-700">{tenBai}</span>
                          </button>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">{p.kind === 'bai' ? 'Bài trong kho' : p.kind === 'ghep' ? (p.luaId ? 'Lứa (đổi đỉnh)' : 'Tạo từ chuỗi') : p.kind === 'bienthe' ? 'Biến thể' : 'Ý thật'}</span>
                          <span className="text-[10px] text-slate-300">hình vẽ:</span>
                          <button onClick={() => setHinh((h) => ({ ...h, cheDo: { ...h.cheDo, [p.key]: cheDoKe(h.cheDo[p.key] ?? 'hien') } }))} title={`${cd.goi} — bấm để đổi (hiện → ô trống → không)`}
                            className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 hover:bg-slate-200">{cd.icon} {cd.nhan}</button>
                          {m && m.kieu === 'de' && m.anhDe && (hinh.cheDo[p.key] ?? 'hien') !== 'khong' && (
                            <AnhMmEditCtx.Provider value={{ mm: hinh.anhMm ?? {}, pct: hinh.anhPct ?? {}, set: setAnhHinh, baChe: true }}>
                              <AnhMmCtl ma={sigPickHinh(p)} url={m.anhDe} />
                            </AnhMmEditCtx.Provider>
                          )}
                          <label className="ml-auto flex shrink-0 items-center gap-1 text-[11px] text-slate-400" title="Số dòng kẻ mỗi ý cho HS viết (bản in)">dòng
                            <input type="number" min={0} max={100} value={hinh.soDong[p.key] ?? DONG_BTVN}
                              onChange={(e) => { const v = Math.max(0, Math.min(100, +e.target.value || 0)); setHinh((h) => ({ ...h, soDong: { ...h.soDong, [p.key]: v } })) }}
                              className="h-7 w-12 rounded border border-slate-300 px-1 text-center text-[12px]" />
                          </label>
                          <button onClick={() => void doiHinh(i)} title={p.kind === 'bai' ? 'Đổi sang bài kho khác cùng mô hình, cùng số ý (ít dùng nhất)' : 'Đổi bản khác (cùng node, ít dùng nhất)'} className="rounded-md bg-indigo-50 px-2 py-1 text-[12px] font-medium text-indigo-700 hover:bg-indigo-100">↻ Đổi</button>
                          <button onClick={() => setHinhPicker({ i })} className="rounded-md border border-slate-300 px-2 py-1 text-[12px] font-medium text-slate-600 hover:border-indigo-400">✎ Chọn</button>
                          <button onClick={() => xoaHinh(i)} title="Bỏ bài khỏi ET" className="shrink-0 px-1 text-[13px] text-slate-300 hover:text-rose-600">✕</button>
                        </div>
                        <div className="ml-8 mt-2 flex items-start gap-4 max-md:ml-0 max-md:flex-col">
                          {m && m.kieu === 'de' ? (<>
                            <div className="min-w-0 flex-1 text-[13.5px] leading-relaxed text-slate-800">
                              {m.deBai && <div><MathText>{m.deBai}</MathText></div>}
                              {m.ys.map((y, yi) => (
                                <div key={yi} className="mt-1">{y.nhan && <b>{y.nhan}) </b>}<MathText>{y.giaThietPhu ? `${y.giaThietPhu}. ${y.noiDung}` : y.noiDung}</MathText></div>
                              ))}
                            </div>
                            {m.anhDe && (hinh.anhMm?.[sigPickHinh(p)]
                              ? <img src={m.anhDe} alt="" style={{ width: `${hinh.anhMm[sigPickHinh(p)]}mm` }} className="h-auto max-w-[45%] shrink-0 rounded border border-slate-200 bg-white object-contain" />
                              : <img src={m.anhDe} alt="" className="max-h-40 w-auto max-w-[280px] shrink-0 rounded border border-slate-200 bg-white object-contain" />)}
                          </>) : <span className="text-[12px] italic text-slate-400">{hinhL ? 'đang dựng đề…' : 'đang tải kho Hình…'}</span>}
                        </div>
                        <div className="ml-8 mt-2 flex flex-wrap items-center gap-2 border-t border-dashed border-amber-100 pt-2 text-[11px] text-slate-500">
                          {md?.[0] && md[1]
                            ? <>Mã đề 2 · 3: <span className="text-slate-600">{[md[0], md[1]].map((b) => (b.kind === 'bai' && p.kind === 'bai' && b.baiId === p.baiId) || (b.kind === 'ghep' && p.kind === 'ghep' && b.luaId === p.luaId) ? 'dùng lại bài gốc' : 'bài khác có sẵn').join(' · ')}</span></>
                            : <span className="text-amber-700">Mã đề 2 · 3: chưa sinh — bấm 🎲 Sinh đề 2 &amp; 3 hoặc Lưu ET (thiếu bài khác thì dùng lại bài gốc)</span>}
                        </div>
                      </div>
                    )
                  })}
                </div>
                <button onClick={() => setHinhPicker({ i: null })} disabled={!lopId || !ngay}
                  className="mt-2 w-full rounded-xl border-2 border-dashed border-amber-200 bg-amber-50/40 py-2.5 text-[14px] font-medium text-amber-800 transition hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-50">
                  {lopId && ngay ? '+ Thêm bài Hình – Luyện' : '+ Thêm bài Hình – Luyện (chọn lớp + ngày trước)'}</button>
              </div>
            )}
          </div>
        </div>

        {soCau > 0 && (
          <div className="w-80 shrink-0 overflow-auto border-l border-slate-200 bg-white p-4">
            <div className="mb-2 text-[13px] font-semibold text-slate-800">👥 Gán mã đề theo HS</div>
            {!deReady ? (
              <p className="text-[12px] italic text-slate-400">Bấm <b>🎲 Sinh đề 2 &amp; 3</b> (đủ 3 mã đề, không còn ô trống) rồi gán mã đề cho từng HS ở đây.</p>
            ) : roster.length === 0 ? (
              <p className="text-[12px] italic text-slate-400">Chưa chọn lớp / ngày, hoặc lớp chưa có học sinh đang học.</p>
            ) : (<>
              <div className="mb-2 flex items-center gap-2">
                <button onClick={raiTuDong} className="rounded-md border border-violet-300 bg-white px-2.5 py-1 text-[11px] font-medium text-violet-700 hover:bg-violet-100">🎲 Rải tự động</button>
                {coMat.length > 0
                  ? <button onClick={() => inTheoHS(coMat)} title="In phiếu cho các em ĐÃ ĐIỂM DANH CÓ MẶT" className="ml-auto rounded-md bg-indigo-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-indigo-500">🖨 In {coMat.length} em có mặt</button>
                  : <button onClick={() => { if (window.confirm(`Chưa em nào được điểm danh có mặt. In phiếu cho ${chuaDanh.length} em chưa điểm danh?`)) inTheoHS(chuaDanh) }} disabled={!chuaDanh.length} title="Chưa có em nào có mặt — chờ điểm danh, hoặc in tạm cho các em chưa điểm danh" className="ml-auto rounded-md border border-indigo-300 bg-white px-2.5 py-1 text-[11px] font-medium text-indigo-700 hover:bg-indigo-50 disabled:opacity-40">🖨 In (chưa điểm danh)</button>}
              </div>
              <p className="mb-2 text-[11px] text-slate-500">✅ {coMat.length} có mặt · ⏳ {chuaDanh.length} chưa điểm danh · ⛔ {roster.length - coMat.length - chuaDanh.length} vắng</p>
              <ol className="space-y-1">
                {roster.map((hs) => { const cur = ch.hsMaDe?.[hs.id]
                  return (
                    <li key={hs.id} className={`flex items-center gap-2 rounded-md border px-2 py-1.5 ${vang(hs) ? 'border-rose-100 bg-rose-50/40' : 'border-slate-100'}`}>
                      <span className="shrink-0 text-[12px]" title={hs.diem_danh === 'co_mat' ? 'Có mặt' : vang(hs) ? 'Vắng' : 'Chưa điểm danh'}>{hs.diem_danh === 'co_mat' ? '✅' : vang(hs) ? '⛔' : '⏳'}</span>
                      <span className={`min-w-0 flex-1 truncate text-[12px] ${vang(hs) ? 'text-slate-400' : 'text-slate-700'}`} title={hs.ma_hs ?? ''}>{hs.ho_ten}</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3].map((n) => (
                          <button key={n} onClick={() => setHsMa(hs.id, n)} title={`Mã đề ${n}`}
                            className={`h-6 w-6 rounded text-[12px] font-bold ${cur === n ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{n}</button>
                        ))}
                      </div>
                      <button onClick={() => inTheoHS([hs])} title="In lại phiếu HS này (học bù)" className="shrink-0 text-[13px] text-slate-400 hover:text-indigo-600">🖨</button>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-2 text-[11px] text-slate-400">Rải tự động = xoay vòng 1·2·3 cho các em chưa vắng. Làm ET trước khi HS đến được; <b>nút In chỉ in các em có mặt</b>. Gán xong bấm <b>Lưu ET</b> để dùng lại khi học bù.</p>
            </>)}
          </div>
        )}
      </div>

      {printing && <ETPrintView id={savedId ?? et?.id ?? 'preview'} fullOverride={previewFull} varCauOverride={cau} hinhOverride={coHinh ? hinh : undefined} onClose={() => setPrinting(false)} />}
      {classPrint && <ETPrintView id={savedId ?? et?.id ?? 'preview'} fullOverride={previewFull} varCauOverride={cau} hinhOverride={coHinh ? hinh : undefined} perHS={classPrint} onClose={() => setClassPrint(null)} />}
      {hinhPicker && (hinhL
        ? <ChonYTuCay L={hinhL} khoi={khoi} phan="et"
            chonSan={(() => { const p = hinhPicker.i != null ? hinh.picks[hinhPicker.i] : undefined; return p?.kind === 'ghep' && !p.luaId ? p.nodeIds : undefined })()}
            baiSan={(() => { const p = hinhPicker.i != null ? hinh.picks[hinhPicker.i] : undefined; return p?.kind === 'bai' ? { baiId: p.baiId, moHinhId: p.moHinhId } : undefined })()}
            onClose={() => setHinhPicker(null)} onPick={(pk) => { const i = hinhPicker.i; setHinhPicker(null); chonHinh(i, { ...pk, phan: 'et' }) }} />
        : <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40" onClick={() => setHinhPicker(null)}><div className="rounded-xl bg-white px-5 py-3 text-sm text-slate-600">Đang tải kho Hình khối {khoi}… (bấm lại sau giây lát)</div></div>)}
      {chonPlan && (<>
        <TabNhanh co={nhCo} nh={chonPlan} onDoi={setChonPlan} />
        {chonPlan === 'hinh_hoc'
          ? <ChonBaiHoc khoi={khoi} ghiChu="Hình: mỗi bài học = 1 dạng bài · thứ tự bấm = thứ tự trong kế hoạch"
              daChon={plan.filter((p) => nhCuaDb(p.db) === 'hinh_hoc').map((p) => p.db)} onClose={() => setChonPlan(null)}
              onConfirm={(mas) => { datPlanNhanh('hinh_hoc', mas); setChonPlan(null) }} />
          : <BoChonNhom key={chonPlan} khoi={khoi} nhanh={chonPlan} daChon={daChonPlan} onClose={() => setChonPlan(null)}
              onConfirm={(c) => { datPlanNhanh(chonPlan, c.flatMap((x) => x.dang_bai)); setChonPlan(null) }} />}
      </>)}
      {chonHang !== null && (<>
        <TabNhanh co={nhCo} nh={chonHang.nh} onDoi={(nh) => setChonHang({ ...chonHang, nh })} />
        {chonHang.nh === 'hinh_hoc'
          ? <ChonBaiHoc khoi={khoi} ghiChu="Chọn 1 bài học cho hàng này" daChon={rows[chonHang.i]?.db && nhCuaDb(rows[chonHang.i].db) === 'hinh_hoc' ? [rows[chonHang.i].db!] : []}
              onClose={() => setChonHang(null)}
              onConfirm={async (mas) => {
                const db = mas.find((d) => d !== rows[chonHang.i]?.db) ?? mas[0]
                const i = chonHang.i, cuoi = cuoiKhoi(i); setChonHang(null)
                if (db && !(cuoi > i && db === rows[i]?.db)) await datDangHang(i, db, cuoi)   // bài nhiều ý: chọn lại đúng bài học cũ ⇒ giữ nguyên
              }} />
          : <BoChonNhom key={chonHang.nh} khoi={khoi} nhanh={chonHang.nh}
              daChon={rows[chonHang.i]?.db && nhCuaDb(rows[chonHang.i].db) === chonHang.nh ? [{ nhom: dbs.get(rows[chonHang.i].db!)?.nhom_id ?? '', dang_bai: [rows[chonHang.i].db!] }].filter((x) => x.nhom) : []}
              onClose={() => setChonHang(null)}
              onConfirm={async (c) => {
                const db = c.flatMap((x) => x.dang_bai).find((d) => d !== rows[chonHang.i]?.db) ?? c.flatMap((x) => x.dang_bai)[0]
                const i = chonHang.i; setChonHang(null)
                if (db) await datDangHang(i, db, cuoiKhoi(i))
              }} />}
      </>)}
      {chonCau !== null && rows[chonCau]?.db && dbs.get(rows[chonCau].db!) && (nhCuaDb(rows[chonCau].db) === 'hinh_hoc'
        // bài nhiều ý: mở sẵn MỌI ý đang chọn của bài, xác nhận là thay cả khúc hàng của bài
        ? <ChonCauHoc uuTienTest={coTest} maBai={rows[chonCau].db!} ten={tenDb(rows[chonCau].db)}
            daChon={rows.slice(chonCau, cuoiKhoi(chonCau) + 1).map((x) => x.maCau).filter((m): m is string => !!m)} khoa={usedNgoai(chonCau, cuoiKhoi(chonCau))}
            onClose={() => setChonCau(null)}
            onConfirm={async (ms) => { await chotCauHang(chonCau, ms, cuoiKhoi(chonCau)) }} />
        : <ChonCauBdm uuTienTest={coTest} tl={tlCua(rows[chonCau].db)} coKhoLop={false} nhomId={dbs.get(rows[chonCau].db!)!.nhom_id} uuTien={rows[chonCau].db}
            selected={rows[chonCau].maCau ? [rows[chonCau].maCau!] : []} khoa={usedExcept(chonCau)}
            onClose={() => setChonCau(null)}
            onConfirm={async (ms) => { await chotCauHang(chonCau, ms) }} />
      )}
      {chonVar && dbs.get(chonVar.db) && (nhCuaDb(chonVar.db) === 'hinh_hoc'
        ? <ChonCauHoc uuTienTest={coTest} maBai={chonVar.db} ten={`${tenDb(chonVar.db)} · đề ${chonVar.v + 2}`} daChon={ch.etMaDe?.[chonVar.base]?.[chonVar.v] ? [ch.etMaDe[chonVar.base][chonVar.v]!] : []}
            khoa={[...usedMoiDe()]} onClose={() => setChonVar(null)} onConfirm={async (ms) => { await chotCauDe(ms) }} />
        : <ChonCauBdm uuTienTest={coTest} tl={tlCua(chonVar.db)} coKhoLop={false} nhomId={dbs.get(chonVar.db)!.nhom_id} uuTien={chonVar.db}
            selected={ch.etMaDe?.[chonVar.base]?.[chonVar.v] ? [ch.etMaDe[chonVar.base][chonVar.v]!] : []}
            khoa={[...usedMoiDe()]} onClose={() => setChonVar(null)} onConfirm={async (ms) => { await chotCauDe(ms) }} />
      )}
    </div>
  )
}

// Thanh đổi nhánh nổi trên bộ chọn dạng bài (bộ chọn mỗi nhánh là 1 modal riêng)
function TabNhanh({ co, nh, onDoi }: { co: Nh[]; nh: Nh; onDoi: (nh: Nh) => void }) {
  if (co.length < 2) return null
  return (
    <div className="fixed left-1/2 top-1 z-[90] flex -translate-x-1/2 gap-0.5 rounded-lg bg-white p-0.5 shadow-lg ring-1 ring-slate-200">
      {co.map((x) => (
        <button key={x} onClick={() => onDoi(x)} className={`rounded-md px-3 py-1 text-[13px] font-semibold ${x === nh ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{TEN_NH[x]}</button>
      ))}
    </div>
  )
}
