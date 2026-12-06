// BOX "NOTICE BOARD" (Trang chính, góc trái trên — trước 16/10 tên "Việc hôm nay"). Box nổi bật nhất nên là chỗ ghim thông báo;
// MỖI NGƯỜI TỰ CHỌN tab nào hiện + thứ tự (⚙ Tuỳ chỉnh → nhan_su.home_bo_cuc.notice — Thùy 16/10). Thêm loại tab mới = thêm 1 dòng
// vào NOTICE_TAB + 1 nhánh render bên dưới. Các tab hiện có:
//   ⚙ Vận hành  — việc ERP tự đo (chấm BTVN, ET, đánh giá…): là SHORTCUT sang "Việc của tôi". Ô tick do HỆ THỐNG
//                 đánh (hết việc của khâu đó = xong), người dùng không tick tay được. Mỗi khâu báo "N quá hạn" (đỏ) và
//                 "N sắp đến hạn" (vàng, hạn trong 24 giờ tới — kể cả việc của ngày mai) — Hoàng Đạt 06/12.
//   📝 Nhắc việc — việc tôi TỰ GHI cho mình, tick tay, không liên quan hệ thống, reset mỗi ngày (lib/homeViec.ts).
//   🗂 Kế hoạch  — MyPlan (Thùy 16/10, lib/myPlan.ts): ghi nhanh 1 dòng + các thẻ Đang làm / Sẽ làm gần hạn nhất, tick là xong;
//                 màn đầy đủ 4 cột ở leaf 'myplan'. Đặt TRONG box này (không thêm box) để chạy được cả ở "cảnh" có ô cố định.
import { useEffect, useMemo, useState } from 'react'
import { useStore } from '../../store/useStore'
import { getMyTasks, type MyTask } from '../../lib/gami'
import { homNayVN, nhanConLai } from '../../lib/tuan'
import { listNhacViec, themNhacViec, xoaNhacViec, datXongHomNay, type NhacViec } from '../../lib/homeViec'
import { listPlan, themThePlan, suaThePlan, type ThePlan } from '../../lib/myPlan'
import { HEAD, THE } from './khung'

type Che = 'van_hanh' | 'nhac' | 'ke_hoach'
// Danh mục tab của Notice Board (thứ tự = mặc định khi người dùng chưa chỉnh). Id lưu vào home_bo_cuc.notice — đổi id = mất lựa chọn đã lưu.
export const NOTICE_TAB: { id: Che; ten: string; moTa: string }[] = [
  { id: 'van_hanh', ten: '⚙ Vận hành', moTa: 'Việc ERP tự sinh: chấm bài, ET, điểm danh, đánh giá…' },
  { id: 'nhac', ten: '📝 Nhắc việc', moTa: 'Việc tự ghi cho mình, lặp lại mỗi ngày' },
  { id: 'ke_hoach', ten: '🗂 Kế hoạch', moTa: 'Thẻ Kế hoạch của tôi: đang làm, sắp tới hạn' },
]
/** Tab đang bật của 1 người, đúng thứ tự họ chọn. Id lạ (tab đã bỏ) thì lờ đi; không còn gì ⇒ mặc định đủ tab. */
export function noticeTabCua(chon: string[] | null | undefined): Che[] {
  const ds = (chon ?? []).filter((id): id is Che => NOTICE_TAB.some((t) => t.id === id))
  return ds.length ? ds : NOTICE_TAB.map((t) => t.id)
}
const KHOA_CHE = 'erp.home.viecHomNay'
const docChe = (): Che | null => { try { const v = localStorage.getItem(KHOA_CHE); return NOTICE_TAB.some((t) => t.id === v) ? v as Che : null } catch { return null } }

const ngayVN = (ts: number) => new Date(ts).toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })
// BTVN tính theo NGÀY HẠN (hạn nằm ở buổi kế), còn lại theo ngày buổi — cùng luật màn "Việc của tôi".
const ngayCuaViec = (t: MyTask) => (t.tab === 'btvn' && t.deadline != null ? ngayVN(t.deadline) : t.ngay)

const Tick = ({ on, tuDong }: { on: boolean; tuDong?: boolean }) => (
  <span aria-hidden className={`flex size-[18px] shrink-0 items-center justify-center border text-[12px] font-black leading-none ${on ? 'border-[var(--sk-acc)] bg-[var(--sk-acc)] text-[var(--sk-acc-ink)]' : 'border-[var(--sk-line)] bg-[var(--sk-surface2)]'} ${tuDong ? 'opacity-90' : ''}`}
    style={{ borderRadius: 5 }}>{on ? '✓' : ''}</span>
)

// "Sắp đến hạn" = chưa xong, chưa quá hạn, hạn rơi trong SAP_HAN_GIO giờ tới (Hoàng Đạt 06/12: Notice Board trước chỉ báo quá hạn).
const SAP_HAN_GIO = 24

type NhomVanHanh = { label: string; tong: number; xong: number; no: number; sap: number; hanGanNhat: number | null }
/** Gom việc theo khâu cho tab ⚙ Vận hành (chỉ gom/đếm các dòng đang hiện — badge, §2.0). */
export function gomVanHanh(tasks: MyTask[], hom: string, now: number): NhomVanHanh[] {
  const m = new Map<string, NhomVanHanh>()
  for (const t of tasks) {
    const ngay = ngayCuaViec(t)
    const quaHan = !t.done && (t.deadline != null ? t.deadline < now : ngay < hom)
    const sapHan = !t.done && t.deadline != null && t.deadline >= now && t.deadline - now <= SAP_HAN_GIO * 3600000
    if (t.done ? ngay !== hom : (ngay > hom && !sapHan && !quaHan)) continue
    const g = m.get(t.label) ?? { label: t.label, tong: 0, xong: 0, no: 0, sap: 0, hanGanNhat: null }
    g.tong++
    if (t.done) g.xong++
    else if (quaHan) g.no++
    else if (sapHan) { g.sap++; if (g.hanGanNhat == null || t.deadline! < g.hanGanNhat) g.hanGanNhat = t.deadline }
    m.set(t.label, g)
  }
  // Khâu có việc quá hạn lên đầu, rồi khâu có việc sắp hạn (hạn gần nhất trước), còn lại theo tên.
  const hang = (g: NhomVanHanh) => (g.no > 0 ? 0 : g.sap > 0 ? 1 : 2)
  return [...m.values()].sort((a, b) => hang(a) - hang(b) || (a.hanGanNhat ?? Infinity) - (b.hanGanNhat ?? Infinity) || a.label.localeCompare(b.label, 'vi'))
}

function VanHanh({ onMo, gioiHan }: { onMo: () => void; gioiHan?: number }) {
  const [tasks, setTasks] = useState<MyTask[] | null>(null)
  const [loi, setLoi] = useState(false)
  useEffect(() => { getMyTasks().then(setTasks).catch(() => { setLoi(true); setTasks([]) }) }, [])
  const hom = homNayVN()
  // Theo khâu: việc tới hạn hôm nay + việc quá hạn + việc SẮP đến hạn (kể cả buổi ngày mai). Khâu xong khi hết việc chưa làm.
  // Quá hạn / sắp hạn đo theo GIỜ HẠN thật (cùng thước mucDeadline của "Việc của tôi"); việc không có giờ hạn ⇒ theo ngày như cũ.
  const { nhom, now } = useMemo(() => { const now = Date.now(); return { nhom: gomVanHanh(tasks ?? [], hom, now), now } }, [tasks, hom])

  if (tasks === null) return <p className="text-[12.5px] text-[var(--sk-muted)]">Đang tải…</p>
  if (loi) return <p className="text-[12.5px] text-[var(--sk-muted)]">Chưa tải được việc vận hành.</p>
  if (!nhom.length) return <p className="text-[12.5px] text-[var(--sk-muted)]">Không có việc vận hành nào quá hạn, tới hạn hôm nay hay sắp đến hạn. ✓</p>
  const hien = gioiHan ? nhom.slice(0, gioiHan) : nhom
  return (
    <>
    <ul className="space-y-1">
      {hien.map((g) => (
        <li key={g.label}>
          <button onClick={onMo} className="flex w-full items-center gap-2.5 px-1 py-1 text-left hover:bg-[var(--sk-surface2)]" style={{ borderRadius: 8 }}>
            <Tick on={g.xong === g.tong} tuDong />
            <span className={`min-w-0 flex-1 truncate text-[13.5px] font-semibold ${g.xong === g.tong ? 'text-[var(--sk-muted)] line-through' : 'text-[var(--sk-ink)]'}`}>{g.label}</span>
            {g.no > 0 && <span className="shrink-0 text-[11px] font-bold text-rose-500">{g.no} quá hạn</span>}
            {g.sap > 0 && <span className="shrink-0 text-[11px] font-bold text-amber-600" title={`Hạn gần nhất: ${nhanConLai(g.hanGanNhat, now)}`}>{g.sap} sắp đến hạn</span>}
            <span className="shrink-0 text-[12.5px] font-bold tabular-nums text-[var(--sk-muted)]">{g.xong}/{g.tong}</span>
          </button>
        </li>
      ))}
    </ul>
    {gioiHan && nhom.length > gioiHan && <p className="mt-1 px-1 text-[11.5px] text-[var(--sk-muted)]">… và {nhom.length - gioiHan} việc nữa</p>}
    </>
  )
}

function NhacViecCuaToi({ gioiHan, onMoRong }: { gioiHan?: number; onMoRong?: () => void }) {
  const nhanSuId = useStore((s) => s.me?.nhanSu.id)
  const [ds, setDs] = useState<NhacViec[] | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [moi, setMoi] = useState('')
  useEffect(() => {
    listNhacViec().then(setDs).catch((e) => { setLoi(e?.message ?? String(e)); setDs([]) })
  }, [])

  if (!nhanSuId) return <p className="text-[12.5px] text-[var(--sk-muted)]">Tài khoản chưa gắn hồ sơ nhân sự nên chưa lưu được nhắc việc.</p>
  const vaDong = (id: string, p: Partial<NhacViec>) => setDs((c) => (c ?? []).map((x) => (x.id === id ? { ...x, ...p } : x)))
  const tick = (v: NhacViec) => {
    vaDong(v.id, { xong: !v.xong })
    datXongHomNay(v.id, !v.xong).catch((e) => { vaDong(v.id, { xong: v.xong }); alert(`Chưa lưu được: ${e?.message ?? e}`) })
  }
  const them = async () => {
    const nd = moi.trim()
    if (!nd) return
    setMoi('')
    try {
      const v = await themNhacViec(nhanSuId, nd, (ds ?? []).reduce((m, x) => Math.max(m, x.thu_tu), 0) + 1)
      setDs((c) => [...(c ?? []), v])
    } catch (e: any) { setMoi(nd); alert(`Chưa thêm được: ${e?.message ?? e}`) }
  }
  const xoa = (v: NhacViec) => {
    const cu = ds
    setDs((c) => (c ?? []).filter((x) => x.id !== v.id))
    xoaNhacViec(v.id).catch((e) => { setDs(cu); alert(`Chưa xoá được: ${e?.message ?? e}`) })
  }
  return (
    <div>
      {loi && <p className="mb-1.5 text-[12px] text-rose-500">Chưa đọc được sổ nhắc việc ({loi}).</p>}
      {ds === null ? <p className="text-[12.5px] text-[var(--sk-muted)]">Đang tải…</p> : (
        <ul className="space-y-0.5">
          {(gioiHan ? ds.slice(0, gioiHan) : ds).map((v) => (
            <li key={v.id} className="group flex items-center gap-2.5 px-1 py-1 hover:bg-[var(--sk-surface2)]" style={{ borderRadius: 8 }}>
              <button onClick={() => tick(v)} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                <Tick on={v.xong} />
                <span className={`min-w-0 flex-1 truncate text-[13.5px] font-semibold ${v.xong ? 'text-[var(--sk-muted)] line-through' : 'text-[var(--sk-ink)]'}`}>{v.noi_dung}</span>
              </button>
              <button onClick={() => xoa(v)} title="Xoá khỏi danh sách nhắc" className="shrink-0 px-1 text-[16px] leading-none text-[var(--sk-muted)] opacity-0 hover:text-rose-500 group-hover:opacity-100">×</button>
            </li>
          ))}
        </ul>
      )}
      {gioiHan ? (
        <button onClick={onMoRong} className="mt-1.5 px-1 text-[12px] font-semibold text-[var(--sk-acc)] hover:underline">
          {ds && ds.length > gioiHan ? `… và ${ds.length - gioiHan} việc nữa · ` : ''}＋ Thêm / hiện tất cả ▾
        </button>
      ) : (
      <form onSubmit={(e) => { e.preventDefault(); them() }} className="mt-2 flex gap-2">
        <input value={moi} onChange={(e) => setMoi(e.target.value)} maxLength={200} placeholder="Thêm việc nhắc mình… (lặp lại mỗi ngày)"
          className="min-w-0 flex-1 border border-[var(--sk-line)] bg-[var(--sk-surface2)] px-2.5 py-1.5 text-[13px] text-[var(--sk-ink)] outline-none focus:border-[var(--sk-acc)]" style={{ borderRadius: 8 }} />
        <button type="submit" disabled={!moi.trim()} className="shrink-0 bg-[var(--sk-acc)] px-3 text-[13px] font-bold text-[var(--sk-acc-ink)] disabled:opacity-40" style={{ borderRadius: 8 }}>Thêm</button>
      </form>
      )}
      {!gioiHan && <p className="mt-1.5 text-[11px] text-[var(--sk-muted)]">Chỉ mình bạn thấy · ô tick tự về trống mỗi ngày mới.</p>}
    </div>
  )
}

// Tab 🗂 Kế hoạch: Đang làm trước, rồi Sẽ làm theo hạn gần nhất (thẻ không hạn xếp sau) — sắp xếp hiển thị thuần tuý.
const xepKeHoach = (a: ThePlan, b: ThePlan) =>
  (a.trang_thai === 'dang_lam' ? 0 : 1) - (b.trang_thai === 'dang_lam' ? 0 : 1)
  || (a.han ?? '9999').localeCompare(b.han ?? '9999') || a.thu_tu - b.thu_tu
function KeHoachNho({ gioiHan, onMoRong, onMoKeHoach }: { gioiHan?: number; onMoRong?: () => void; onMoKeHoach?: () => void }) {
  const nhanSuId = useStore((s) => s.me?.nhanSu.id)
  const [ds, setDs] = useState<ThePlan[] | null>(null)
  const [moi, setMoi] = useState('')
  const [vao, setVao] = useState<'se_lam' | 'y_tuong'>('se_lam')
  const [bao, setBao] = useState<string | null>(null)
  useEffect(() => {
    listPlan().then((r) => setDs(r.filter((x) => x.trang_thai === 'dang_lam' || x.trang_thai === 'se_lam'))).catch(() => setDs([]))
  }, [])
  if (!nhanSuId) return <p className="text-[12.5px] text-[var(--sk-muted)]">Tài khoản chưa gắn hồ sơ nhân sự nên chưa có Kế hoạch của tôi.</p>
  const hom = homNayVN()
  const sap = [...(ds ?? [])].sort(xepKeHoach)
  const xong = (t: ThePlan) => {
    const cu = ds
    setDs((c) => (c ?? []).filter((x) => x.id !== t.id))
    suaThePlan(t.id, { trang_thai: 'xong' }).catch((e) => { setDs(cu); alert(`Chưa lưu được: ${e?.message ?? e}`) })
  }
  const them = async () => {
    const nd = moi.trim()
    if (!nd) return
    setMoi('')
    try {
      const dau = (ds ?? []).filter((x) => x.trang_thai === vao).reduce((m, x) => Math.min(m, x.thu_tu), 1)
      const t = await themThePlan(nd, vao, dau - 1)
      if (vao === 'se_lam') setDs((c) => [...(c ?? []), t])
      setBao(vao === 'se_lam' ? null : '✓ Đã lưu vào Ý tưởng')
    } catch (e: any) { setMoi(nd); alert(`Chưa thêm được: ${e?.message ?? e}`) }
  }
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); them() }} className="mb-2 flex gap-1.5">
        <input value={moi} onChange={(e) => { setMoi(e.target.value); setBao(null) }} maxLength={500} placeholder="Ghi nhanh… rồi Enter"
          className="min-w-0 flex-1 border border-[var(--sk-line)] bg-[var(--sk-surface2)] px-2.5 py-1.5 text-[13px] text-[var(--sk-ink)] outline-none focus:border-[var(--sk-acc)]" style={{ borderRadius: 8 }} />
        <button type="button" onClick={() => setVao(vao === 'se_lam' ? 'y_tuong' : 'se_lam')} title="Đổi chỗ lưu: Sẽ làm / Ý tưởng"
          className="shrink-0 border border-[var(--sk-line)] px-2 text-[12px] font-bold text-[var(--sk-muted)] hover:text-[var(--sk-ink)]" style={{ borderRadius: 8 }}>{vao === 'se_lam' ? '📌 Sẽ làm' : '💡 Ý tưởng'}</button>
      </form>
      {bao && <p className="mb-1 px-1 text-[11.5px] font-semibold text-[var(--sk-acc)]">{bao}</p>}
      {ds === null ? <p className="text-[12.5px] text-[var(--sk-muted)]">Đang tải…</p>
        : sap.length === 0 ? <p className="px-1 text-[12.5px] text-[var(--sk-muted)]">Chưa có thẻ nào đang làm / sẽ làm.</p> : (
        <ul className="space-y-0.5">
          {(gioiHan ? sap.slice(0, gioiHan) : sap).map((t) => (
            <li key={t.id} className="flex items-center gap-2.5 px-1 py-1 hover:bg-[var(--sk-surface2)]" style={{ borderRadius: 8 }}>
              <button onClick={() => xong(t)} title="Đánh dấu đã xong" className="shrink-0"><Tick on={false} /></button>
              <button onClick={onMoKeHoach} className="min-w-0 flex-1 truncate text-left text-[13.5px] font-semibold text-[var(--sk-ink)]">
                {t.trang_thai === 'dang_lam' && <span className="mr-1">🔨</span>}{t.noi_dung}
              </button>
              {t.han && <span className={`shrink-0 text-[11px] font-bold ${t.han < hom ? 'text-rose-500' : 'text-[var(--sk-muted)]'}`}>{t.han < hom ? 'quá hạn ' : ''}{t.han.slice(8, 10)}/{t.han.slice(5, 7)}</span>}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-1.5 flex items-center gap-3 px-1">
        {gioiHan && sap.length > gioiHan && <button onClick={onMoRong} className="text-[12px] font-semibold text-[var(--sk-acc)] hover:underline">… và {sap.length - gioiHan} thẻ nữa</button>}
        {onMoKeHoach && <button onClick={onMoKeHoach} className="ml-auto text-[12px] font-semibold text-[var(--sk-acc)] hover:underline">Mở Kế hoạch của tôi ▸</button>}
      </div>
    </div>
  )
}

// compact = bảng nhỏ ở góc trên trái Trang chính: mặc định chỉ 5 việc đầu; bấm "Hiện tất cả" ⇒ xổ đủ danh sách NGAY TẠI CHỖ, bấm "Thu gọn" ⇒ về 5 việc.
const SO_DONG_NHO = 5

export default function ViecHangNgay({ onMoVietCuaToi, onMoKeHoach, compact = false, tabs }: { onMoVietCuaToi: () => void; onMoKeHoach?: () => void; compact?: boolean; tabs?: string[] }) {
  const bat = noticeTabCua(tabs)
  const [cheNho, setChe] = useState<Che | null>(docChe)
  const che: Che = cheNho && bat.includes(cheNho) ? cheNho : bat[0]   // tab nhớ trên máy đã bị tắt ⇒ về tab đầu
  const [rong, setRong] = useState(false)
  const doi = (c: Che) => { setChe(c); try { localStorage.setItem(KHOA_CHE, c) } catch { /* không lưu được thì thôi */ } }
  const nut = (c: Che, ten: string) => (
    <button onClick={() => doi(c)}
      className={`px-3 py-1 text-[12.5px] font-bold ${che === c ? 'bg-[var(--sk-acc)] text-[var(--sk-acc-ink)]' : 'text-[var(--sk-muted)] hover:text-[var(--sk-ink)]'}`}
      style={{ borderRadius: 'var(--sk-radius-pill)' }}>{ten}</button>
  )
  const khung = (
    <div style={THE} className="p-3.5">
      <div className="mb-2.5 flex flex-wrap items-center gap-2">
        <h3 className="text-[15px] font-bold text-[var(--sk-ink)]" style={HEAD}>📌 Notice Board{bat.length === 1 ? ` · ${NOTICE_TAB.find((t) => t.id === bat[0])!.ten.replace(/^\S+\s/, '')}` : ''}</h3>
        {bat.length > 1 && (
          <div className="ml-auto inline-flex gap-0.5 border border-[var(--sk-line)] p-0.5" style={{ borderRadius: 'var(--sk-radius-pill)' }}>
            {bat.map((id) => <span key={id}>{nut(id, NOTICE_TAB.find((t) => t.id === id)!.ten)}</span>)}
          </div>
        )}
      </div>
      {che === 'van_hanh'
        ? <VanHanh onMo={onMoVietCuaToi} gioiHan={compact && !rong ? SO_DONG_NHO : undefined} />
        : che === 'ke_hoach'
        ? <KeHoachNho gioiHan={compact && !rong ? SO_DONG_NHO : undefined} onMoRong={() => setRong(true)} onMoKeHoach={onMoKeHoach} />
        : <NhacViecCuaToi gioiHan={compact && !rong ? SO_DONG_NHO : undefined} onMoRong={() => setRong(true)} />}
      {compact && (
        <button onClick={() => setRong(!rong)} className="mt-2 w-full text-right text-[12px] font-semibold text-[var(--sk-acc)] hover:underline">{rong ? '▴ Thu gọn' : 'Hiện tất cả ▾'}</button>
      )}
    </div>
  )
  return khung
}
