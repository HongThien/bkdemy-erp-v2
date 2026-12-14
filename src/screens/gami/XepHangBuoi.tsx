// 🏆 XẾP HẠNG BUỔI + 🎁 GAME TRONG BUỔI (spec-game-buoi-hoc.md §5b, Thùy 27/09) — là NỘI DUNG tab "Xếp hạng & quay thưởng" (Thùy 28/10: bỏ chấm bài trên lớp mức 1–5; buổi từ 01/10 không còn điểm gợi ý, GV tự chọn).
// Gợi ý hạng từ điểm bài trên lớp của CHÍNH buổi (bằng điểm = cùng hạng) → GV chọn Nhất + Nhì (lớp có mặt >10: tối đa
// 2 Nhì), còn lại Giải 3 → CHỐT (khoá). Sau chốt mỗi bạn có mặt 1 lượt game mang mức giải; GV chọn game, bấm từng bạn:
// DB rút EXP + ghi sổ (fn_buoi_game_choi) → ERP gửi kết quả xuống TV (kênh bk-lop:<buổi>) để diễn. Đã có bạn chơi ⇒ không
// mở lại được. Mọi số ở DB; ở đây chỉ hiển thị + vá tại chỗ từ kết quả RPC trả về (không reload cả khung).
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../../lib/supabase'
import { tinhHinhGiai, chotGiai, moLaiGiai, choiLuot, traoQua, GAME_LOP, linkTV, kenhTV, TEN_GIAI, TEN_QUA, type GiaiBuoi, type KetQuaLuot } from '../../lib/gameLop'
import BanQuaLop from './BanQuaLop'

const NHO_GAME: Record<string, string> = {} // buổi → game GV đã chọn (sống tới F5, đổi tab không mất)

export default function XepHangBuoi({ buoiId, soCoMat }: { buoiId: string; soCoMat: number }) {
  const [tt, setTt] = useState<GiaiBuoi | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [ban, setBan] = useState<string | null>(null)
  const [nhat, setNhat] = useState<string | null>(null)
  const [nhi, setNhi] = useState<string[]>([])
  const [game, setGame] = useState<string>(NHO_GAME[buoiId] ?? 'mo_ruong')
  const [coTv, setCoTv] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  // 2 CHẾ ĐỘ HIỂN THỊ (Thùy 28/09):
  //  · Chế độ 1 — TV RIÊNG: GV làm việc ở ERP (khung này), TV riêng mở trang game + BẢNG LỚP (ERP gửi 'ds' qua kênh) để HS thi đua cả buổi.
  //  · Chế độ 2 — CAST CHUNG: overlay toàn màn = game (iframe ?nhung=1) + danh sách cả lớp theo giải, GV bấm tên ngay đây, cast laptop lên TV.
  const [trinhChieu, setTrinhChieu] = useState(false)
  const chRef = useRef<ReturnType<typeof supabase.channel> | null>(null)
  // Chống lộ kết quả (Thùy 29/09): bạn vừa bấm "Mở" ⇒ GIẤU +EXP / 🧋 tới khi game báo "xong" (TV gửi {loai:'xong', hid}); không có TV ⇒ hiện luôn.
  // Dự phòng 25s (TV rớt mạng). Ref giữ dữ liệu, state chỉ để vẽ lại.
  const dangMoRef = useRef(new Map<string, string | null>()) // hid → tin 🧋 hoãn (null = không có)
  const [, veLai] = useState(0)
  // Thùy 14/12 "không được hiện EXP trước khi animation xong": BỎ đồng hồ dự phòng (25 giây / 3 phút — hết giờ là lộ số khi em mở chậm hoặc
  // nhiều bạn xếp hàng). Số chỉ hiện khi (a) game báo 'xong', (b) game rời kênh (không còn ai diễn), (c) thầy cô nhấp đúp "đang mở…".
  const xongNhieu = (hids: string[]) => {
    const tin: string[] = []; let doi = false
    for (const hid of hids) {
      if (!dangMoRef.current.has(hid)) continue
      const t = dangMoRef.current.get(hid); dangMoRef.current.delete(hid); doi = true; if (t) tin.push(t)
    }
    if (!doi) return
    veLai((x) => x + 1); guiDsRef.current() // bảng lớp trên TV nhận số của các bạn vừa diễn xong
    if (tin.length) bao(tin.join(' · '))
  }
  const xongMo = (hid: string) => xongNhieu([hid])
  const dangMo = (hid: string) => dangMoRef.current.has(hid)
  const coTvRef = useRef(false)
  const [tvCaLop, setTvCaLop] = useState(false) // game đang nối là bản biết diễn "mở cả lớp" (presence ca_lop)
  const ngheTV = useRef<((p: Record<string, unknown>) => void) | null>(null) // tin TV gửi về (Bắn Quà: điểm ván)
  useEffect(() => { NHO_GAME[buoiId] = game }, [buoiId, game])

  // Buổi đã có lượt game ⇒ khoá đúng game đó (mỗi buổi 1 game)
  useEffect(() => { const gd = tt?.hs.find((h) => h.game)?.game; if (gd && gd !== game) setGame(gd) }, [tt]) // eslint-disable-line

  // Lựa chọn ban đầu: đã có Nhất/Nhì lưu (sau Mở lại) thì lấy lại; chưa có thì chỉ tự điền khi gợi ý RÕ RÀNG (không hoà).
  const napLuaChon = (d: GiaiBuoi) => {
    const n1 = d.hs.filter((h) => h.giai === 1).map((h) => h.hoc_sinh_id)
    const n2 = d.hs.filter((h) => h.giai === 2).map((h) => h.hoc_sinh_id)
    if (n1.length || n2.length) { setNhat(n1[0] ?? null); setNhi(n2); return }
    const h1 = d.hs.filter((h) => h.hang_goi_y === 1), h2 = d.hs.filter((h) => h.hang_goi_y === 2)
    setNhat(h1.length === 1 ? h1[0].hoc_sinh_id : null)
    setNhi(h1.length === 1 && h2.length >= 1 && h2.length <= d.toi_da_nhi ? h2.map((h) => h.hoc_sinh_id) : [])
  }
  const tai = async (dauTien = false) => {
    try { const d = await tinhHinhGiai(buoiId); setTt(d); setLoi(null); if (dauTien || !d.da_chot) napLuaChon(d) }
    catch (e) { setLoi((e as Error).message) }
  }
  useEffect(() => { setTt(null); tai(true) }, [buoiId]) // eslint-disable-line
  // Điểm danh đổi (thêm/bớt bạn có mặt) ⇒ quét lại NỀN, giữ khung đang hiện
  const lanDau = useRef(true)
  useEffect(() => { if (lanDau.current) { lanDau.current = false; return } tai() }, [soCoMat]) // eslint-disable-line

  // Kênh xuống TV: chỉ mở khi đã chốt. "Đã nối kênh" ≠ "có TV nghe" ⇒ đọc presence role=tv (bài học tối 26/09).
  const daChot = !!tt?.da_chot
  useEffect(() => {
    if (!daChot) return
    const ch = supabase.channel(kenhTV(buoiId), { config: { broadcast: { self: false } } })
    ch.on('presence', { event: 'sync' }, () => {
      const tv = (Object.values(ch.presenceState()).flat() as { role?: string; ca_lop?: boolean }[]).filter((x) => x.role === 'tv')
      const co = tv.length > 0
      coTvRef.current = co; setCoTv(co); setTvCaLop(tv.some((x) => x.ca_lop === true))
      if (co) window.setTimeout(() => guiDsRef.current(), 300) // TV vừa nối/tải lại ⇒ gửi bảng lớp
      // game rời kênh (đóng trình chiếu, tắt tab) ⇒ không còn ai diễn ⇒ hiện số các bạn đang giấu. Chờ 5 giây phòng mạng chập chờn.
      else window.setTimeout(() => { if (!coTvRef.current) xongNhieu([...dangMoRef.current.keys()]) }, 5000)
    }).on('broadcast', { event: 'mo' }, (m) => {
      const p = (m.payload ?? {}) as Record<string, unknown>
      if (p.loai === 'xong') {
        if (typeof p.hid === 'string') xongMo(p.hid)
        if (Array.isArray(p.hids)) xongNhieu(p.hids.filter((x): x is string => typeof x === 'string')) // mở cả lớp: 1 tin cho mọi bạn
      }
      ngheTV.current?.(p)
    }).subscribe()
    chRef.current = ch
    return () => { chRef.current = null; supabase.removeChannel(ch); coTvRef.current = false; setCoTv(false); setTvCaLop(false) }
  }, [buoiId, daChot])
  const guiTV = (k: KetQuaLuot, hid?: string) => {
    // `game` để TV lọc (2 TV game có thể cùng nghe 1 kênh) · `qua` = quà đặc biệt (🧋) DB đã rút — TV chỉ báo
    chRef.current?.send({ type: 'broadcast', event: 'mo', payload: { ten: k.ho_ten, hid, giai: k.giai, exp: k.exp, min: k.min, max: k.max, game: k.game, qua: k.qua, t: Date.now() } })
  }
  const guiTVTho = (payload: Record<string, unknown>) => { chRef.current?.send({ type: 'broadcast', event: 'mo', payload }) }
  // BẢNG LỚP cho TV riêng (chế độ 1): chỉ số liệu đã có từ DB (tinh_hinh), TV chỉ vẽ. TV tự giấu số của bạn đang mở tới khi diễn xong.
  const guiDs = () => {
    const d = tt; if (!d?.da_chot || !chRef.current) return
    chRef.current.send({ type: 'broadcast', event: 'ds', payload: { game, so_co_mat: d.so_co_mat, so_da_choi: d.so_da_choi,
      // bạn đang diễn dở: KHÔNG gửi số xuống TV (TV tải lại giữa chừng cũng không lộ) — chỉ báo dang_mo
      hs: d.hs.map((h) => (dangMo(h.hoc_sinh_id) ? { ten: h.ho_ten, giai: h.giai, exp: null, qua: null, dang_mo: true } : { ten: h.ho_ten, giai: h.giai, exp: h.exp, qua: h.qua })) } })
  }
  const guiDsRef = useRef(guiDs); guiDsRef.current = guiDs
  useEffect(() => { if (coTv) guiDs() }, [tt, game, coTv]) // eslint-disable-line
  const bao = (t: string) => { setMsg(t); window.setTimeout(() => setMsg((m) => (m === t ? null : m)), 2500) }

  const g = GAME_LOP.find((x) => x.id === game) ?? GAME_LOP[0]
  const moChoBan = async (hid: string) => {
    setBan(hid)
    try {
      const k = await choiLuot(buoiId, hid, game)
      guiTV(k, hid)
      if (coTv && !k.da_choi) dangMoRef.current.set(hid, k.qua ? `🧋 ${k.ho_ten} TRÚNG ${TEN_QUA[k.qua] ?? k.qua}! Trao xong bấm "Đã trao".` : null) // giấu tới khi game báo 'xong' — không còn đồng hồ dự phòng (Thùy 14/12)
      setTt((p) => p && ({ ...p, so_da_choi: p.so_da_choi + (k.da_choi ? 0 : 1), so_qua_chua_trao: p.so_qua_chua_trao + (k.qua && !k.da_choi ? 1 : 0), hs: p.hs.map((x) => (x.hoc_sinh_id === hid ? { ...x, exp: k.exp, game: k.game, qua: k.qua, qua_trao_at: x.qua_trao_at ?? null } : x)) }))
      if (k.qua && !k.da_choi && !dangMo(hid)) bao(`🧋 ${k.ho_ten} TRÚNG ${TEN_QUA[k.qua] ?? k.qua}! Trao xong bấm "Đã trao".`)
    } catch (e) { bao('❌ ' + (e as Error).message) } finally { setBan(null) }
  }
  // ⚡ MỞ CẢ LỚP (Thùy 14/12): 1 lần bấm = mở cho MỌI bạn chưa mở. Mỗi bạn vẫn là 1 lượt fn_buoi_game_choi (DB rút + ghi sổ, bấm lặp không
  // cộng đúp); bạn nào lỗi thì vẫn "chưa mở", bấm lại được. Game nhận MỘT tin {loai:'ca_lop', ds} ⇒ diễn 1 hoạt cảnh chung rồi báo 'xong' {hids}.
  // Game chưa mở / là bản cũ chưa biết diễn cả lớp ⇒ không có hoạt cảnh nào để chờ ⇒ hiện số luôn.
  const moCaLop = async () => {
    const chua = (tt?.hs ?? []).filter((h) => h.exp == null)
    if (!chua.length || ban) return
    setBan('ca_lop')
    try {
      const kq = await Promise.allSettled(chua.map((h) => choiLuot(buoiId, h.hoc_sinh_id, game)))
      const ok = new Map<string, KetQuaLuot>(); let loi = ''
      for (let i = 0; i < kq.length; i++) { const r = kq[i]; if (r.status === 'fulfilled') ok.set(chua[i].hoc_sinh_id, r.value); else loi = (r.reason as Error).message }
      const moi = [...ok].filter(([, k]) => !k.da_choi)
      const tinQua = (k: KetQuaLuot) => (k.qua ? `🧋 ${k.ho_ten} TRÚNG ${TEN_QUA[k.qua] ?? k.qua}! Trao xong bấm "Đã trao".` : null)
      const dien = coTv && tvCaLop && ok.size > 0
      if (dien) {
        moi.forEach(([hid, k]) => dangMoRef.current.set(hid, tinQua(k)))
        guiTVTho({ game, loai: 'ca_lop', ds: [...ok].map(([hid, k]) => ({ ten: k.ho_ten, hid, giai: k.giai, exp: k.exp, qua: k.qua })), t: Date.now() })
      }
      setTt((p) => p && ({ ...p, so_da_choi: p.so_da_choi + moi.length, so_qua_chua_trao: p.so_qua_chua_trao + moi.filter(([, k]) => k.qua).length,
        hs: p.hs.map((x) => { const k = ok.get(x.hoc_sinh_id); return k ? { ...x, exp: k.exp, game: k.game, qua: k.qua, qua_trao_at: x.qua_trao_at ?? null } : x }) }))
      const tin = dien ? [] : moi.map(([, k]) => tinQua(k)).filter((x): x is string => !!x)
      if (loi) bao(`❌ ${chua.length - ok.size} bạn chưa mở được: ${loi}`)
      else if (tin.length) bao(tin.join(' · '))
      else if (!dien && coTv) bao(`✓ Đã mở ${ok.size} bạn — game trên TV là bản cũ, tải lại trang game để xem hoạt cảnh cả lớp`)
      else bao(`✓ Đã mở cho ${ok.size} bạn`)
    } finally { setBan(null) }
  }
  const chieuLai = async (hid: string, gm: string | null) => {
    setBan(hid)
    try { const k = await choiLuot(buoiId, hid, gm ?? game); guiTV(k, hid); bao('↻ Đã chiếu lại') } catch (e) { bao('❌ ' + (e as Error).message) } finally { setBan(null) }
  }
  const soNhiCan = tt ? (tt.so_co_mat >= 2 ? 1 : 0) : 0
  const duChon = !!nhat && nhi.length >= soNhiCan && (!tt || nhi.length <= tt.toi_da_nhi)
  const theoGiai = useMemo(() => (tt ? [1, 2, 3].map((gi) => tt.hs.filter((h) => h.giai === gi)) : []), [tt])
  const soChuaMo = tt ? tt.hs.filter((h) => h.exp == null).length : 0 // số nút "Mở" đang hiện (nhãn nút Mở cả lớp)

  if (loi) return <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">Xếp hạng buổi: {loi}</div>
  if (!tt) return <div className="mb-4 rounded-xl bg-white p-3 text-sm text-slate-400 shadow-sm">Đang tải xếp hạng buổi…</div>
  if (tt.so_co_mat === 0) return (
    <div className="mb-4 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-amber-200">
      <div className="bg-amber-500 px-4 py-2 font-bold text-white">🏆 Xếp hạng buổi</div>
      <div className="p-3 text-sm text-slate-500">Chưa có bạn nào có mặt — điểm danh trước rồi xếp hạng.</div>
    </div>
  )

  const chonNhat = (id: string) => { setNhat((c) => (c === id ? null : id)); setNhi((l) => l.filter((x) => x !== id)) }
  const chonNhi = (id: string) => {
    if (nhat === id) setNhat(null)
    setNhi((l) => (l.includes(id) ? l.filter((x) => x !== id) : tt.toi_da_nhi === 1 ? [id] : [...l, id].slice(-tt.toi_da_nhi)))
  }

  return (
    <div className="mb-4 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-amber-200">
      <div className="flex flex-wrap items-center gap-2 bg-amber-500 px-4 py-2 text-white">
        <span className="font-bold">🏆 Xếp hạng buổi</span>
        <span className="rounded bg-white/20 px-2 py-0.5 text-xs">{tt.da_chot ? `đã chốt ${new Date(tt.chot_at!).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}` : 'chưa chốt'}</span>
        <span className="text-xs opacity-90">{tt.so_co_mat} bạn có mặt · tối đa {tt.toi_da_nhi} Nhì</span>
        <button onClick={() => tai()} className="ml-auto rounded px-2 py-0.5 text-xs hover:bg-white/20" title="Quét lại">↻</button>
      </div>

      {tt.giai_lech.length > 0 && (
        <div className="border-b border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700">
          ⚠ Có bạn được giải nhưng nay không còn "có mặt" (điểm danh bị sửa sau khi chốt). {tt.so_da_choi === 0 ? 'Bấm Mở lại để chọn lại.' : 'Đã có bạn chơi game nên không mở lại được — báo quản lý.'}
        </div>
      )}

      {!tt.da_chot ? (
        <div className="p-3">
          <p className="mb-2 text-xs text-slate-500">{tt.co_du_lieu
            ? 'Gợi ý theo điểm bài trên lớp của buổi này (bằng điểm = cùng hạng — thầy cô chọn). Có thể đổi tuỳ ý.'
            : 'Thầy cô chọn Nhất / Nhì cho buổi này.'} Các bạn còn lại là Giải 3.</p>
          <div className="space-y-1">
            {tt.hs.map((h) => {
              const la1 = nhat === h.hoc_sinh_id, la2 = nhi.includes(h.hoc_sinh_id)
              return (
                <div key={h.hoc_sinh_id} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${la1 ? 'bg-amber-50' : la2 ? 'bg-slate-100' : 'bg-slate-50'}`}>
                  <span className="w-8 text-center text-xs font-bold text-slate-400">{h.hang_goi_y ? `#${h.hang_goi_y}` : '–'}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800">{h.ho_ten}</span>
                  {h.diem != null && <span className="text-xs tabular-nums text-slate-500">{Number(h.diem)} đ</span>}
                  <button onClick={() => chonNhat(h.hoc_sinh_id)} className={`min-h-9 rounded-md px-2.5 text-xs font-bold ${la1 ? 'bg-amber-500 text-white' : 'border border-amber-300 text-amber-700'}`}>🥇 Nhất</button>
                  <button onClick={() => chonNhi(h.hoc_sinh_id)} disabled={tt.so_co_mat < 2} className={`min-h-9 rounded-md px-2.5 text-xs font-bold disabled:opacity-30 ${la2 ? 'bg-slate-600 text-white' : 'border border-slate-300 text-slate-600'}`}>🥈 Nhì</button>
                </div>
              )
            })}
          </div>
          <button disabled={!duChon || ban === 'chot'} onClick={async () => {
            setBan('chot')
            try { const d = await chotGiai(buoiId, nhat!, nhi); setTt(d); bao('✓ Đã chốt xếp hạng buổi') } catch (e) { bao('❌ ' + (e as Error).message) } finally { setBan(null) }
          }} className="mt-3 w-full rounded-xl bg-amber-500 py-2.5 text-sm font-bold text-white disabled:opacity-40">
            ✓ Chốt xếp hạng {nhat ? '' : '(chọn Nhất)'}{nhat && nhi.length < soNhiCan ? '(chọn Nhì)' : ''}
          </button>
        </div>
      ) : (
        <div className="p-3">
          <div className="grid gap-2 sm:grid-cols-3">
            {theoGiai.map((ds, i) => (
              <div key={i} className="rounded-lg bg-slate-50 px-2 py-1.5">
                <div className="text-xs font-bold text-slate-500">{TEN_GIAI[(i + 1) as 1 | 2 | 3]} · {ds.length}</div>
                <div className="text-sm text-slate-800">{ds.map((h) => h.ho_ten).join(', ') || '—'}</div>
              </div>
            ))}
          </div>

          {/* GAME */}
          <div className="mt-3 rounded-xl border border-indigo-200 p-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-indigo-700">🎮 Game của buổi</span>
              <select value={game} disabled={tt.so_da_choi > 0} onChange={(e) => setGame(e.target.value)} className="rounded-md border border-slate-300 px-2 py-1 text-sm disabled:bg-slate-100">
                {GAME_LOP.map((x) => <option key={x.id} value={x.id} disabled={!x.co_luat}>{x.ten}{x.co_luat ? '' : ' (chờ luật)'}</option>)}
              </select>
              <a href={g.co_luat ? linkTV(g.file, buoiId) : undefined} target="_blank" rel="noreferrer"
                className={`rounded-md bg-indigo-600 px-3 py-1 text-sm font-bold text-white ${g.co_luat ? '' : 'pointer-events-none opacity-40'}`}
                title="Mở trang game ở cửa sổ riêng → kéo sang TV. TV hiện game + bảng cả lớp; thầy cô làm việc tiếp trên máy tính">📺 Chế độ 1 · TV riêng</a>
              <button disabled={!g.co_luat} onClick={() => setTrinhChieu(true)} className="rounded-md bg-violet-600 px-3 py-1 text-sm font-bold text-white disabled:opacity-40"
                title="Game + danh sách cả lớp trên 1 màn — cast cả màn laptop lên TV">🖥 Chế độ 2 · Cast chung</button>
              <span className={`rounded px-1.5 text-[11px] ${coTv ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{coTv ? '● game đã nối' : '○ chưa mở game'}</span>
              <span className="ml-auto text-xs text-slate-500">{tt.so_da_choi}/{tt.so_co_mat} bạn đã chơi</span>
            </div>
            {tt.so_qua_chua_trao > 0 && (
              <div className="mt-2 rounded-lg bg-pink-50 px-3 py-1.5 text-sm font-bold text-pink-700">🧋 Có {tt.so_qua_chua_trao} bạn trúng quà đặc biệt chưa trao — trao xong bấm "Đã trao" cạnh tên.</div>
            )}
            {g.ca_lop && (
              <BanQuaLop buoiId={buoiId} coTv={coTv} guiTV={guiTVTho} ngheTV={ngheTV} onXong={() => tai()}
                coMat={tt.hs.map((h) => ({ hoc_sinh_id: h.hoc_sinh_id, ho_ten: h.ho_ten, giai: h.giai }))} />
            )}
            {!g.ca_lop && g.co_luat && soChuaMo > 0 && (
              <button disabled={ban != null} onClick={moCaLop} className="mt-2 min-h-10 w-full rounded-lg bg-amber-500 px-3 text-sm font-black text-white hover:bg-amber-600 disabled:opacity-40"
                title="Mở một lượt cho mọi bạn chưa mở — game diễn chung 1 hoạt cảnh rồi hiện bảng kết quả cả lớp">
                {ban === 'ca_lop' ? 'Đang mở cả lớp…' : `⚡ Mở cả lớp — ${soChuaMo} bạn chưa mở`}</button>
            )}
            <div className="mt-2 space-y-1">
              {tt.hs.filter((h) => !g.ca_lop || h.exp != null).map((h) => (
                <div key={h.hoc_sinh_id} className="flex items-center gap-2 rounded-lg bg-indigo-50/60 px-2 py-1.5">
                  <span className="w-16 shrink-0 text-xs font-bold text-slate-500">{TEN_GIAI[h.giai]}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800">{h.ho_ten}</span>
                  {h.exp != null && dangMo(h.hoc_sinh_id) ? <span onDoubleClick={() => xongMo(h.hoc_sinh_id)} className="cursor-default select-none text-sm font-bold text-amber-600" title="Số hiện khi game diễn xong. Game đã xong mà số chưa hiện ⇒ nhấp đúp vào đây.">🎁 đang mở…</span> : h.exp != null ? (
                    <>
                      <span className="text-sm font-black text-emerald-700">+{h.exp} EXP</span>
                      {h.qua && (h.qua_trao_at
                        ? <span className="rounded bg-slate-100 px-1.5 text-[11px] text-slate-500" title={`đã trao ${new Date(h.qua_trao_at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`}>{TEN_QUA[h.qua] ?? h.qua} ✓</span>
                        : <button disabled={ban === 'qua' + h.hoc_sinh_id} onClick={async () => {
                            setBan('qua' + h.hoc_sinh_id)
                            try { const d = await traoQua(buoiId, h.hoc_sinh_id); setTt(d); bao('✓ Đã ghi trao ' + (TEN_QUA[h.qua!] ?? h.qua)) } catch (e) { bao('❌ ' + (e as Error).message) } finally { setBan(null) }
                          }} className="min-h-9 rounded-md bg-pink-500 px-2.5 text-xs font-bold text-white disabled:opacity-40" title="Trúng quà đặc biệt — bấm khi đã trao tay">{TEN_QUA[h.qua] ?? h.qua} · Đã trao</button>)}
                      {!g.ca_lop && <button disabled={ban === h.hoc_sinh_id} onClick={() => chieuLai(h.hoc_sinh_id, h.game)} className="rounded-md px-2 py-1 text-xs text-indigo-600 hover:bg-white" title="Chiếu lại lên TV (không cộng thêm)">↻ TV</button>}
                    </>
                  ) : (
                    <button disabled={ban === h.hoc_sinh_id || ban === 'ca_lop' || !g.co_luat} onClick={() => moChoBan(h.hoc_sinh_id)} className="min-h-9 rounded-md bg-indigo-600 px-3 text-xs font-bold text-white disabled:opacity-40">{g.ten.split(' ')[0]} Mở cho bạn này</button>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-slate-500">{g.ca_lop ? 'Bắn Quà: cả lớp chơi 1 ván trên TV; hệ thống quay đạn, xếp hạng và cộng EXP khi thầy cô bấm Chốt (nguồn "Trên lớp"). Mỗi buổi 1 game.' : 'Mỗi bạn 1 lượt/buổi. Kết quả do hệ thống rút và cộng EXP ngay (nguồn "Trên lớp"); TV chỉ chiếu lại cho cả lớp xem.'}
              {game === 'chiem_dat' && ' Chiếm Đất: bạn chọn ô bất kì đúng cấp giải trên TV (Giải 3 ★ · Nhì ★★ · Nhất ★★★), thầy cô bấm ô đó.'}
              {!g.ca_lop && ` ⚡ Mở cả lớp: mở một lượt cho mọi bạn chưa mở${game === 'chiem_dat' ? ' (máy tự chọn ô đúng cấp giải cho từng bạn)' : ''}. Số EXP chỉ hiện ở đây sau khi game diễn xong.`}
              {' '}Quà đặc biệt 🧋 trà sữa: rất hiếm, giải càng cao càng dễ trúng; trúng thì ERP báo và có nút "Đã trao".</p>
          </div>

          {tt.so_da_choi === 0 && (
            <button disabled={ban === 'mo'} onClick={async () => {
              if (!confirm('Mở lại xếp hạng buổi để sửa Nhất/Nhì?')) return
              setBan('mo')
              try { const d = await moLaiGiai(buoiId); setTt(d); napLuaChon(d) } catch (e) { bao('❌ ' + (e as Error).message) } finally { setBan(null) }
            }} className="mt-2 rounded-md border border-slate-300 px-3 py-1.5 text-xs text-slate-600">↩ Mở lại để sửa</button>
          )}
        </div>
      )}
      {msg && <div className="border-t border-slate-100 px-4 py-1.5 text-xs font-medium text-slate-600">{msg}</div>}
      {trinhChieu && tt.da_chot && createPortal(
        <TrinhChieu tt={tt} g={g} buoiId={buoiId} ban={ban} coTv={coTv} msg={msg} onMo={moChoBan} onChieuLai={chieuLai} dangMo={dangMo} onMoCaLop={moCaLop} onHien={xongMo} soChuaMo={soChuaMo}
          onDong={() => { setTrinhChieu(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}) }}>
          {g.ca_lop && (
            <BanQuaLop buoiId={buoiId} coTv={coTv} guiTV={guiTVTho} ngheTV={ngheTV} onXong={() => tai()}
              coMat={tt.hs.map((h) => ({ hoc_sinh_id: h.hoc_sinh_id, ho_ten: h.ho_ten, giai: h.giai }))} />
          )}
        </TrinhChieu>, document.body)}
    </div>
  )
}

// ───────── 🖥 MÀN TRÌNH CHIẾU: game (iframe bản lớp) + bảng cả lớp — 1 màn để cast lên TV ─────────
// iframe vẫn là trang game `?che_do=lop` (nghe kênh bk-lop:<buổi>, báo presence) ⇒ không đổi gì phía game.
// Danh sách chữ TO để cả lớp đọc từ TV: nhóm theo giải, ai đã mở thì hiện +EXP (và 🧋 nếu trúng), GV bấm "Mở" ngay trên tên.
function TrinhChieu({ tt, g, buoiId, ban, coTv, msg, onMo, onChieuLai, onDong, dangMo, onMoCaLop, onHien, soChuaMo, children }: {
  tt: GiaiBuoi; g: (typeof GAME_LOP)[number]; buoiId: string; ban: string | null; coTv: boolean; msg: string | null
  onMo: (hid: string) => void; onChieuLai: (hid: string, gm: string | null) => void; onDong: () => void; dangMo: (hid: string) => boolean
  onMoCaLop: () => void; onHien: (hid: string) => void; soChuaMo: number; children?: React.ReactNode
}) {
  const vungRef = useRef<HTMLDivElement | null>(null)
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape' && !document.fullscreenElement) onDong() }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [onDong])
  const nhom = [1, 2, 3].map((gi) => tt.hs.filter((h) => h.giai === gi))
  const MAU: Record<number, string> = { 1: 'from-amber-400 to-yellow-600', 2: 'from-slate-300 to-slate-500', 3: 'from-orange-300 to-amber-700' }
  return (
    <div ref={vungRef} className="fixed inset-0 z-[100] flex bg-[#0b1030] text-white">
      <div className="relative min-w-0 flex-1">
        <iframe src={linkTV(g.file, buoiId) + '&nhung=1'} title="game" className="h-full w-full border-0" allow="autoplay; fullscreen" />
        {!coTv && <div className="pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 rounded-lg bg-amber-500/90 px-3 py-1 text-sm font-bold">Đang nối game…</div>}
      </div>
      <aside className="flex w-[min(34vw,460px)] shrink-0 flex-col border-l border-white/10 bg-[#121a45]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="text-xl font-black">{g.ten}</span>
          <span className="rounded bg-white/10 px-2 py-0.5 text-sm">{tt.so_da_choi}/{tt.so_co_mat} đã chơi</span>
          <button onClick={() => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else vungRef.current?.requestFullscreen().catch(() => {}) }}
            className="ml-auto rounded-md bg-white/10 px-2 py-1 text-sm hover:bg-white/20" title="Toàn màn hình">⛶</button>
          <button onClick={onDong} className="rounded-md bg-white/10 px-2 py-1 text-sm hover:bg-white/20" title="Thoát (Esc)">✕</button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto p-3">
          {children}
          {/* Game trong khung chưa nối kênh (coTv=false) thì bấm Mở sẽ không có hoạt cảnh mà số hiện luôn ⇒ khoá nút tới khi "Đang nối game…" tắt */}
          {!g.ca_lop && soChuaMo > 0 && (
            <button disabled={ban != null || !coTv} onClick={onMoCaLop} title="Mở một lượt cho mọi bạn chưa mở"
              className="mb-3 min-h-12 w-full rounded-xl bg-amber-500 px-4 text-lg font-black text-white shadow hover:bg-amber-400 disabled:opacity-40">
              {ban === 'ca_lop' ? 'Đang mở cả lớp…' : `⚡ Mở cả lớp · ${soChuaMo} bạn`}</button>
          )}
          {!g.ca_lop && nhom.map((ds, i) => ds.length > 0 && (
            <div key={i} className="mb-3">
              <div className={`mb-1.5 inline-block rounded-lg bg-gradient-to-r px-3 py-1 text-base font-black text-white shadow ${MAU[i + 1]}`}>{TEN_GIAI[(i + 1) as 1 | 2 | 3]}</div>
              <div className="space-y-1.5">
                {ds.map((h) => (
                  <div key={h.hoc_sinh_id} className={`flex items-center gap-2 rounded-xl px-3 py-2 ${h.exp != null && !dangMo(h.hoc_sinh_id) ? 'bg-emerald-500/15' : 'bg-white/5'}`}>
                    <span className="min-w-0 flex-1 break-words text-lg font-bold leading-tight">{h.ho_ten}</span>
                    {h.exp != null && dangMo(h.hoc_sinh_id) ? <span onDoubleClick={() => onHien(h.hoc_sinh_id)} className="cursor-default select-none text-lg font-black text-amber-300" title="Số hiện khi game diễn xong. Game đã xong mà số chưa hiện ⇒ nhấp đúp vào đây.">🎁 đang mở…</span> : h.exp != null ? (
                      <>
                        {h.qua && <span className="text-lg" title={TEN_QUA[h.qua] ?? h.qua}>🧋</span>}
                        <span className="text-xl font-black text-emerald-300 tabular-nums">+{h.exp}</span>
                        <button disabled={ban === h.hoc_sinh_id} onClick={() => onChieuLai(h.hoc_sinh_id, h.game)} className="rounded-md px-1.5 text-sm text-white/60 hover:bg-white/10" title="Chiếu lại (không cộng thêm)">↻</button>
                      </>
                    ) : (
                      <button disabled={ban === h.hoc_sinh_id || ban === 'ca_lop' || !coTv} onClick={() => onMo(h.hoc_sinh_id)}
                        className="min-h-10 rounded-lg bg-indigo-500 px-4 text-base font-black text-white hover:bg-indigo-400 disabled:opacity-40">{g.ten.split(' ')[0]} Mở</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        {msg && <div className="border-t border-white/10 px-4 py-2 text-sm font-bold text-amber-200">{msg}</div>}
        <div className="border-t border-white/10 px-4 py-2 text-xs text-white/50">EXP cộng ngay khi bấm Mở (nguồn "Trên lớp"); số chỉ hiện ở cột này sau khi game diễn xong. Esc: thoát trình chiếu.</div>
      </aside>
    </div>
  )
}
