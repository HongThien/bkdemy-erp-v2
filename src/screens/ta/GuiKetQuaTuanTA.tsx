// GỬI KẾT QUẢ TUẦN CHO PHỤ HUYNH — app TA (Thùy 16/12).
// 00:00 thứ Hai máy đã chốt sổ kết quả tuần cho mọi em (spec-van-hanh-tuan §4.0). TA: chọn lớp → bấm từng em → app dựng tờ tổng kết
// thành MỘT ảnh → 📋 Copy ảnh (dán Ctrl+V vào Zalo PH trên máy tính) hoặc 📤 Chia sẻ → Zalo (điện thoại / iPad).
// Copy / chia sẻ / tải xong ⇒ ghi dấu "đã gửi" vào DB (mtt_gui_ph) — làm dở quay lại, đổi máy vẫn thấy em nào còn thiếu.
// Ảnh dựng SẴN ngay khi mở em (blob có trước) ⇒ lúc bấm Copy, clipboard.write chạy ngay trong cú bấm (Safari đòi vậy).
// Vá tại chỗ sau mỗi thao tác (CLAUDE §2 React) · nhớ lớp / tuần qua F5 (nhoBen).
import { useEffect, useRef, useState } from 'react'
import { lopChamAi, type LopAi } from '../../lib/btvnnop'
import { mttCuaHs, mttGuiPhDs, mttGuiPhDanhDau, laChuaChot, congNgay, dauTuanNay, ngayNgan, gioPhut, type MttGuiLop, type MttGuiEm, type MttTo } from '../../lib/mucTieuTuan'
import { nhoBen } from '../../lib/nho'
import { BKTabHeader } from '../../components/bk/BKUI'
import { dungAnhKetQuaTuan } from './AnhKetQuaTuan'

const tuanMoiNhat = () => congNgay(dauTuanNay(), -7)   // tuần gần nhất đã chốt sổ
const NHO = nhoBen('ta-gui-kq-tuan', { lop: null as string | null, tuan: null as string | null }, { luu: ['lop'], trongNgay: ['tuan'] })

type Anh = { to: MttTo; blob: Blob; url: string }
const tenFile = (to: MttTo) => `KetQuaTuan_${to.hs.ten.replace(/\s+/g, '')}_${to.hs.lop ?? ''}_${to.tuan}.png`
const coChiaSe = () => {
  try {
    return typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && window.matchMedia('(pointer: coarse)').matches
      && navigator.canShare({ files: [new File([new Blob(['x'], { type: 'image/png' })], 'a.png', { type: 'image/png' })] })
  } catch { return false }
}

export default function GuiKetQuaTuanTA({ onBack }: { onBack: () => void }) {
  const [lops, setLops] = useState<LopAi[] | null>(null)
  const [lop, setLop] = useState<string | null>(NHO.lop)
  const [tuan, setTuan] = useState<string>(NHO.tuan && NHO.tuan <= tuanMoiNhat() ? NHO.tuan : tuanMoiNhat())
  const [ds, setDs] = useState<MttGuiLop | null>(null)
  const [chon, setChon] = useState<string | null>(null)
  const [anh, setAnh] = useState<Anh | null>(null)
  const [dangDung, setDangDung] = useState(false)
  const [busy, setBusy] = useState<string | null>(null)
  const [ok, setOk] = useState<string | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const chonRef = useRef<string | null>(null)   // em đang mở (bỏ kết quả về muộn của em đã rời)
  const cache = useRef(new Map<string, Promise<Anh | string>>())   // khoá hs|tuần → ảnh đã dựng (hoặc câu báo không có tờ)
  const chiaSe = useRef(coChiaSe()).current

  useEffect(() => {
    lopChamAi().then((r) => {
      setLops(r)
      if (!lop || !r.some((l) => l.lop_id === lop)) { const dau = r.find((l) => l.phu_trach) ?? r[0]; if (dau) { setLop(dau.lop_id); NHO.lop = dau.lop_id } }
    }).catch((e) => setLoi(e?.message ?? String(e)))
  }, [])   // eslint-disable-line react-hooks/exhaustive-deps

  // đổi lớp / tuần = đổi ngữ cảnh ⇒ tải lại danh sách
  useEffect(() => {
    if (!lop) return
    chonRef.current = null
    setDs(null); setChon(null); setAnh(null); setOk(null); setLoi(null)
    mttGuiPhDs(lop, tuan).then(setDs).catch((e) => setLoi(e?.message ?? String(e)))
  }, [lop, tuan])

  function layAnh(em: MttGuiEm, mon: string): Promise<Anh | string> {
    const k = `${em.id}|${tuan}`
    let p = cache.current.get(k)
    if (!p) {
      p = (async () => {
        const r = await mttCuaHs(em.id, mon, tuan)
        if (!r || laChuaChot(r)) return 'Em chưa có kết quả tuần này.'
        const blob = await dungAnhKetQuaTuan(r)
        return { to: r, blob, url: URL.createObjectURL(blob) }
      })()
      p.catch(() => cache.current.delete(k))
      cache.current.set(k, p)
    }
    return p
  }

  async function moEm(em: MttGuiEm) {
    if (!ds) return
    chonRef.current = em.id
    setChon(em.id); setAnh(null); setOk(null); setLoi(null); setDangDung(true)
    try {
      const a = await layAnh(em, ds.mon)
      if (chonRef.current !== em.id) return
      if (typeof a === 'string') setLoi(a); else setAnh(a)
      // dựng sẵn ảnh em kế (nền) để bấm "Em tiếp" là có ngay
      const sau = emKe(em.id); if (sau) layAnh(sau, ds.mon).catch(() => {})
    } catch (e: any) { if (chonRef.current === em.id) setLoi(e?.message ?? String(e)) } finally { if (chonRef.current === em.id) setDangDung(false) }
  }

  const dsEm = ds?.em ?? []
  function emKe(id: string): MttGuiEm | undefined {
    const i = dsEm.findIndex((e) => e.id === id)
    const sau = [...dsEm.slice(i + 1), ...dsEm.slice(0, Math.max(0, i))].filter((e) => e.co_to)
    return sau.find((e) => !e.gui_at) ?? sau[0]
  }

  async function danhDau(emId: string, gui: boolean) {
    if (!ds) return
    const r = await mttGuiPhDanhDau(emId, ds.mon, ds.tuan, gui)
    setDs((d) => d && { ...d, em: d.em.map((e) => (e.id === emId ? { ...e, gui_at: r?.gui_at ?? null, gui_boi: r?.gui_boi ?? null } : e)) })
  }
  function taiVe(a: Anh) {
    const el = document.createElement('a'); el.href = a.url; el.download = tenFile(a.to); el.click()
  }
  async function copy() {
    if (!anh || !chon) return
    setBusy('copy'); setOk(null); setLoi(null)
    let daCopy = true
    try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': anh.blob })]) }
    catch { daCopy = false; taiVe(anh) }   // trình duyệt chặn copy ảnh ⇒ tải file về để gửi
    try {
      await danhDau(chon, true)
      setOk(daCopy ? 'Đã copy ảnh — mở Zalo phụ huynh, bấm Ctrl+V (điện thoại: giữ ô chat → Dán).' : 'Máy này không cho copy ảnh — đã tải ảnh về, gửi file đó qua Zalo.')
    } catch (e: any) { setLoi(`${daCopy ? 'Đã copy ảnh' : 'Đã tải ảnh'} nhưng chưa ghi được dấu đã gửi: ${e?.message ?? e}`) }
    finally { setBusy(null) }
  }
  async function share() {
    if (!anh || !chon) return
    setBusy('share'); setOk(null); setLoi(null)
    try {
      await navigator.share({ files: [new File([anh.blob], tenFile(anh.to), { type: 'image/png' })] })
      await danhDau(chon, true); setOk('Đã chia sẻ — đánh dấu đã gửi.')
    } catch (e: any) { if (e?.name !== 'AbortError') setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }
  async function tai() {
    if (!anh || !chon) return
    setBusy('tai'); setOk(null); setLoi(null)
    try { taiVe(anh); await danhDau(chon, true); setOk('Đã tải ảnh về máy — đánh dấu đã gửi.') }
    catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }
  async function boDau() {
    if (!chon) return
    setBusy('bo'); setOk(null); setLoi(null)
    try { await danhDau(chon, false) } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }

  const doiTuan = (so: number) => { const t = congNgay(tuan, so); if (t > tuanMoiNhat()) return; setTuan(t); NHO.tuan = t }
  const doiLop = (id: string) => { setLop(id); NHO.lop = id }
  const emChon = dsEm.find((e) => e.id === chon) ?? null
  const daGui = dsEm.filter((e) => e.gui_at).length        // đếm dòng đang hiện (badge)
  const coTo = dsEm.filter((e) => e.co_to).length
  const phuTrach = (lops ?? []).filter((l) => l.phu_trach)
  const khac = (lops ?? []).filter((l) => !l.phu_trach)
  const keTiep = chon ? emKe(chon) : undefined

  return (
    <div className="pb-6">
      <BKTabHeader icon="/bk-ui/pr_btvn.png" title="Gửi kết quả tuần" onBack={onBack}
        sub={ds ? `Tuần ${ngayNgan(ds.tuan)} – ${ngayNgan(ds.den_ngay)} · đã gửi ${daGui}/${coTo} em` : 'Chọn lớp để gửi phụ huynh qua Zalo'} />
      <div className="mx-auto flex max-w-[1000px] flex-col gap-2 px-2">
        {/* tuần + lớp */}
        <div className="rounded-[18px] bg-white/90 p-2.5">
          <div className="flex items-center gap-2">
            <button onClick={() => doiTuan(-7)} className="h-11 w-11 rounded-full bg-[#EEF3FF] text-[18px] font-bold text-[#2F73F6] active:scale-95" aria-label="Tuần trước">‹</button>
            <p className="flex-1 text-center text-[14px] font-bold text-[#16224D]">Tuần {ngayNgan(tuan)} – {ngayNgan(congNgay(tuan, 6))}</p>
            <button onClick={() => doiTuan(7)} disabled={tuan >= tuanMoiNhat()} className="h-11 w-11 rounded-full bg-[#EEF3FF] text-[18px] font-bold text-[#2F73F6] active:scale-95 disabled:opacity-30" aria-label="Tuần sau">›</button>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {lops === null && <span className="text-[12.5px] text-[#63709A]">Đang tải lớp…</span>}
            {phuTrach.map((l) => (
              <button key={l.lop_id} onClick={() => doiLop(l.lop_id)} className={`min-h-[40px] rounded-full px-3.5 text-[13.5px] font-bold ${lop === l.lop_id ? 'bg-[#2F73F6] text-white' : 'bg-[#EEF3FF] text-[#2F73F6]'}`}>{l.ten_lop} · {l.mon}</button>
            ))}
            {khac.length > 0 && (
              <select value={khac.some((l) => l.lop_id === lop) ? lop ?? '' : ''} onChange={(e) => e.target.value && doiLop(e.target.value)}
                className={`min-h-[40px] rounded-full px-3 text-[13.5px] font-semibold ${khac.some((l) => l.lop_id === lop) ? 'bg-[#2F73F6] text-white' : 'bg-[#F2F4FA] text-[#63709A]'}`}>
                <option value="">{phuTrach.length ? 'Lớp khác…' : 'Chọn lớp…'}</option>
                {khac.map((l) => <option key={l.lop_id} value={l.lop_id}>{l.ten_lop} · {l.mon}</option>)}
              </select>
            )}
          </div>
        </div>

        {loi && !chon && <p className="rounded-xl bg-[#FFE3EA] px-3 py-2 text-[12.5px] text-[#C0355A]">{loi}</p>}

        <div className="grid gap-2 md:grid-cols-[290px_minmax(0,1fr)]">
          {/* danh sách em — điện thoại: ẩn khi đang mở 1 em */}
          <div className={`${chon ? 'hidden md:block' : ''}`}>
            <div className="flex flex-col gap-1 rounded-[18px] bg-white/90 p-2">
              {lop && !ds && !loi && <p className="px-2 py-3 text-[12.5px] text-[#63709A]">Đang tải danh sách…</p>}
              {ds && dsEm.length === 0 && <p className="px-2 py-3 text-[12.5px] text-[#63709A]">Lớp không có em nào trong tuần này.</p>}
              {dsEm.map((e) => (
                <button key={e.id} disabled={!e.co_to} onClick={() => moEm(e)}
                  className={`flex min-h-[48px] items-center gap-2 rounded-xl px-2.5 text-left active:scale-[.99] ${chon === e.id ? 'bg-[#EEF3FF] ring-1 ring-[#2F73F6]' : 'bg-[#F7F9FD]'} disabled:opacity-50`}>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-bold text-[#16224D]">{e.ten}</span>
                    <span className="block text-[11.5px] text-[#63709A]">{!e.co_to ? 'Chưa có kết quả tuần' : `Tiến độ ${e.tien_do == null ? '—' : Math.round(e.tien_do) + '%'} · việc ${e.viec_xong ?? 0}/${e.viec_tong ?? 0}`}</span>
                  </span>
                  {e.gui_at ? <span className="shrink-0 rounded-full bg-[#DDF6E4] px-2 py-0.5 text-[11.5px] font-bold text-[#1E8A52]">✓ đã gửi</span>
                    : e.co_to ? <span className="shrink-0 rounded-full bg-[#FFF1D6] px-2 py-0.5 text-[11.5px] font-bold text-[#C27A00]">chưa gửi</span> : null}
                </button>
              ))}
            </div>
          </div>

          {/* em đang mở: nút + ảnh xem trước (đúng ảnh PH nhận) */}
          {emChon ? (
            <div className="flex flex-col gap-2">
              <div className="sticky top-1 z-10 rounded-[18px] bg-white/95 p-2.5 shadow-sm">
                <div className="flex items-center gap-2">
                  <button onClick={() => { chonRef.current = null; setChon(null); setAnh(null) }} className="h-10 rounded-full bg-[#F2F4FA] px-3 text-[13px] font-bold text-[#63709A] md:hidden">‹ Danh sách</button>
                  <p className="min-w-0 flex-1 truncate text-[14.5px] font-bold text-[#16224D]">{emChon.ten}</p>
                  {emChon.gui_at && <button onClick={boDau} disabled={!!busy} title="Bấm để bỏ dấu nếu gửi nhầm" className="shrink-0 rounded-full bg-[#DDF6E4] px-2.5 py-1 text-[11.5px] font-bold text-[#1E8A52]">✓ {emChon.gui_boi ?? ''} gửi {gioPhut(emChon.gui_at)} · bỏ dấu</button>}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button onClick={copy} disabled={!anh || !!busy} className="min-h-[44px] flex-1 rounded-xl bg-[#2F73F6] px-3 text-[14px] font-bold text-white active:scale-[.98] disabled:opacity-50">{busy === 'copy' ? 'Đang copy…' : '📋 Copy ảnh'}</button>
                  {chiaSe && <button onClick={share} disabled={!anh || !!busy} className="min-h-[44px] flex-1 rounded-xl bg-[#1E9E5A] px-3 text-[14px] font-bold text-white active:scale-[.98] disabled:opacity-50">{busy === 'share' ? '…' : '📤 Chia sẻ Zalo'}</button>}
                  <button onClick={tai} disabled={!anh || !!busy} className="min-h-[44px] rounded-xl bg-[#EEF3FF] px-3 text-[13.5px] font-bold text-[#2F73F6] active:scale-[.98] disabled:opacity-50">⬇ Tải</button>
                  {keTiep && keTiep.id !== emChon.id && <button onClick={() => moEm(keTiep)} disabled={!!busy} className="min-h-[44px] rounded-xl bg-[#16224D] px-3 text-[13.5px] font-bold text-white active:scale-[.98] disabled:opacity-50">Em tiếp ›</button>}
                </div>
                {ok && <p className="mt-1.5 text-[12.5px] font-semibold text-[#1E8A52]">✓ {ok}</p>}
                {loi && <p className="mt-1.5 rounded-lg bg-[#FFE3EA] px-2 py-1 text-[12.5px] text-[#C0355A]">{loi}</p>}
              </div>
              <div className="rounded-[18px] bg-white/90 p-2">
                {dangDung && <p className="px-2 py-8 text-center text-[13px] text-[#63709A]">Đang dựng ảnh…</p>}
                {anh && <img src={anh.url} alt={`Kết quả tuần của ${emChon.ten}`} className="mx-auto block w-full max-w-[720px] rounded-xl ring-1 ring-[#E3E8F3]" />}
              </div>
            </div>
          ) : (
            <div className="hidden items-center justify-center rounded-[18px] bg-white/60 p-6 text-center text-[13px] text-[#63709A] md:flex">
              Bấm tên một em để xem ảnh kết quả tuần, rồi Copy ảnh dán vào Zalo phụ huynh.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
