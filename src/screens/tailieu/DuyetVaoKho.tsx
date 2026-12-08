// BẢNG DUYỆT VÀO KHO trên thẻ câu của màn đề (Thùy 08/12 — spec-kho-cau-hoi.md §18, mockup mockups/duyet-vao-kho-tu-de-thi.html).
// Gọn HAI DÒNG: dòng 1 = dạng (đang gán · đề xuất của Claude ≤ 2 · dạng người tự chọn) + "Dạng khác…" + ✓ Duyệt;
// dòng 2 = kho đích (🏫 Lớp · Giảng | Luyện · 📚 Bài tập · 🎯 Test) + nhãn (⭐ Standard · 🔁 Giải lại · 🖼 Vẽ lại hình).
// Không chọn sẵn thay người, trừ khi câu đã có dạng gán hoặc Claude chắc MỘT dạng. Câu đã ở kho ⇒ ô xanh + "✎ Duyệt lại".
// Mọi quyết định (ai được duyệt, câu đang ở kho nào) do DB trả (fn_de_thi_duyet_kho); bấm Duyệt = một RPC, vá đúng câu đó.
// ⭐ / 🔁 / 🖼 dùng lại module nhãn của kho (TagCau) — 🔁 / 🖼 ghi ngay, không chờ Duyệt.
import { useEffect, useMemo, useState } from 'react'
import { duyetVaoKho, type DeThiCau, type DichDuyet, type DuyetKho } from '../../lib/dethi'
import type { DauTag, KhoTag } from '../../lib/kho/tagCau'
import { DauTagCau, HopTagCau, NutTagCau, type TagCauApi } from '../kho/TagCau'

/** Dạng người tự chọn ở hộp "Dạng khác…" — chưa ghi gì, chỉ thành một lựa chọn của bảng duyệt. */
export type DangChon = { id: string; ten: string; phu: string }
type Ung = DangChon & { muc: 'gan' | 'cao' | 'vua' | 'nguoi'; lyDo?: string }

const TEN_KHO: Record<DichDuyet, string> = { lop: 'Kho trên lớp', bai_tap: 'Kho bài tập', test: 'Kho Test' }
const BIEU: Record<DichDuyet, string> = { lop: '🏫', bai_tap: '📚', test: '🎯' }
const MUC: Record<Ung['muc'], [string, string]> = {
  gan: ['đang gán', 'bg-slate-100 text-slate-600'], cao: ['chắc', 'bg-emerald-100 text-emerald-700'],
  vua: ['phân vân', 'bg-amber-100 text-amber-800'], nguoi: ['bạn chọn', 'bg-indigo-100 text-indigo-700'],
}
const loiChu = (e: unknown) => (e instanceof Error ? e.message : typeof e === 'object' && e && 'message' in e ? String((e as { message: unknown }).message) : String(e))
const ngayVN = (s: string | null) => (s ? new Date(s).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit' }).replace(/-/g, '/') : '')

export function BangDuyetKho({ deId, c, dk, them, tag, dau, coHinh, onDangKhac, onXong, onTb }: {
  deId: string; c: DeThiCau; dk: DuyetKho
  them?: DangChon | null                 // dạng vừa chọn ở "Dạng khác…"
  tag: TagCauApi; dau: DauTag | undefined; coHinh: boolean
  onDangKhac: () => void                 // mở hộp chọn dạng (cha giữ hộp, trả về qua `them`)
  onXong: (kq: DuyetKho) => void         // DB đã ghi — cha vá đúng câu này
  onTb: (ok: boolean, t: string) => void
}) {
  const laDS = c.loai_cau === 'dung_sai'
  const ung = useMemo<Ung[]>(() => {
    const ds: Ung[] = []
    if (dk.co_gan && dk.id) ds.push({ id: dk.id, ten: dk.ten ?? dk.id, phu: laDS ? '' : dk.chu_de ?? '', muc: 'gan' })
    const haiUng = dk.de_xuat.length > 1
    for (const x of dk.de_xuat) if (!ds.some((u) => u.id === x.id)) ds.push({ id: x.id, ten: x.ten, phu: [x.chu_de, x.nhom].filter(Boolean).join(' › ') /* câu Đúng/Sai: đề xuất là CHỦ ĐỀ ⇒ không có dòng phụ */, muc: haiUng || x.chac !== 'cao' ? 'vua' : 'cao', lyDo: x.ly_do })
    if (them && !ds.some((u) => u.id === them.id)) ds.push({ ...them, muc: 'nguoi' })
    return ds
  }, [dk, them, laDS])
  // Chọn sẵn: dạng người vừa chọn › dạng đang gán › đúng MỘT đề xuất mức chắc. Phân vân / hai dạng ⇒ để người bấm.
  const macDinh = () => them?.id ?? (dk.co_gan && dk.id ? dk.id : dk.de_xuat.length === 1 && dk.de_xuat[0].chac === 'cao' ? dk.de_xuat[0].id : null)
  const [dang, setDang] = useState<string | null>(macDinh)
  const [dich, setDich] = useState<DichDuyet | null>(dk.o_kho === 'lop' ? null : dk.o_kho)
  const [vai, setVai] = useState<'giang' | 'luyen'>('giang')
  const [st, setSt] = useState(false)       // ⭐ chọn trước khi câu vào kho — gắn ngay sau khi Duyệt xong
  const [mo, setMo] = useState(false)       // câu đã ở kho: mở lại bảng để duyệt lại / đổi dạng / đổi kho
  const [ban, setBan] = useState(false)
  useEffect(() => { if (them) { setDang(them.id); setMo(true) } }, [them?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const choLamLai = !!dau?.giai_lai?.cho.length || !!dau?.ve_lai?.cho.length
  const khoaLop = laDS ? 'Câu Đúng/Sai chưa đưa lên Kho trên lớp được' : c.kho !== 'dai' && c.kho !== 'hgt' ? 'Kho này chưa đưa lên Kho trên lớp được ở màn đề' // câu Hình giải tích lên được từ 08/12 (mig 202612081745)
    : choLamLai ? 'Câu đang chờ Claude giải lại / vẽ lại hình — xong mới chép lên Kho trên lớp' : null
  const thieu = !dk.duoc_duyet ? 'Chỉ trưởng khối đúng khối (hoặc cấp trên) được duyệt câu vào kho'
    : !dang && !dich ? `chọn ${laDS ? 'chủ đề' : 'dạng'} + kho để duyệt` : !dang ? `chọn ${laDS ? 'chủ đề' : 'dạng'} để duyệt` : !dich ? 'chọn kho để duyệt' : null

  async function duyet() {
    if (!dang || !dich || ban) return
    setBan(true)
    try {
      const kq = await duyetVaoKho(deId, c.ma_cau, dang, dich, vai)
      onXong(kq); setMo(false)
      let loiTag: string | null = null
      if (st) {   // ⭐ đã chọn trước: Bài tập / Test ⇒ gắn ở câu (cả họ); Trên lớp ⇒ gắn ở bản chép vừa tạo
        const banChep = kq.lop_ma[kq.lop_ma.length - 1]
        loiTag = dich === 'lop' ? (banChep ? await tag.standard('dai_lop', [banChep], true) : null) : await tag.standard(c.kho as KhoTag, [c.ma_cau], true)
        setSt(false)
      }
      if (loiTag) onTb(false, `${c.ma_cau} đã vào ${TEN_KHO[dich]}, nhưng chưa gắn được ⭐ Standard — ${loiTag}`)
      else onTb(true, `${c.ma_cau} đã vào ${TEN_KHO[dich]}${dich === 'lop' ? ` (${vai === 'giang' ? 'bài Giảng' : 'bài Luyện'})` : ''}`)
    } catch (e) { onTb(false, loiChu(e)) } finally { setBan(false) }
  }
  // ⭐: câu gắn được ngay (đã ở kho chuẩn) ⇒ ghi ngay; chưa ⇒ nhớ lựa chọn, gắn sau khi Duyệt.
  const stNgay = !!dau && (dau.standard || !dau.loi)
  const stBat = dau?.standard || (!stNgay && st)
  async function bamSt() {
    if (!stNgay || !dau) { setSt((v) => !v); return }
    try { const l = await tag.standard(dau.kho, [c.ma_cau], !dau.standard); if (l) onTb(false, l); else onTb(true, dau.standard ? `Đã gỡ ⭐ Standard ở ${c.ma_cau}` : `Đã gắn ⭐ Standard cho ${c.ma_cau}`) }
    catch (e) { onTb(false, loiChu(e)) }
  }
  const nutSt = dk.duoc_duyet && (
    <button type="button" onClick={() => void bamSt()} title={stNgay ? (dau?.standard ? 'Gỡ Standard' : 'Gắn Standard — câu rất hay, dùng trước') : 'Standard — câu rất hay, dùng trước. Gắn ngay sau khi bấm Duyệt.'}
      className={`whitespace-nowrap rounded-full border px-1.5 py-0.5 text-[11.5px] font-medium ${stBat ? 'border-amber-400 bg-amber-100 font-semibold text-amber-800' : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300'}`}>{stBat ? '⭐' : '☆'} Standard</button>
  )
  const nutLamLai = <NutTagCau d={dau} ma={c.ma_cau} laGoc={false} veLai={coHinh} api={tag} onLoi={(s) => onTb(false, s)} onTb={(s) => onTb(true, s)} />
  const hopTag = <HopTagCau d={dau} ma={c.ma_cau} api={tag} onLoi={(s) => onTb(false, s)} onTb={(s) => onTb(true, s)} />

  // ── Câu ĐÃ Ở KHO: ô xanh hai dòng + nút duyệt lại ──
  if (dk.o_kho && !mo) {
    const nguoi = dk.o_kho === 'lop' ? null : dk.duyet_nguon === 'ai' ? 'Claude tự duyệt' : dk.duyet_boi_ten
    return (
      <div className="space-y-1.5">
        <div className="space-y-1 rounded-[10px] border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-[12.5px] text-emerald-800">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <b className="text-[13.5px]">✓ Đã vào {BIEU[dk.o_kho]} {TEN_KHO[dk.o_kho]}</b>
            {dk.o_kho !== 'lop' && dk.lop_ma.length > 0 && <span className="rounded bg-white/70 px-1.5 text-[11px]" title={`Bản chép ở Kho trên lớp: ${dk.lop_ma.join(', ')}`}>+ 🏫 bản chép trên lớp</span>}
            {dk.o_kho === 'lop' && <code className="text-[11px] opacity-80" title="Mã bản chép ở Kho trên lớp">{dk.lop_ma.join(', ')}</code>}
            <DauTagCau d={dau} />
            <span className="ml-auto flex items-center gap-1">
              {dk.o_kho !== 'lop' && nutSt}{nutLamLai}
              {dk.duoc_duyet && <button type="button" onClick={() => setMo(true)} title="Đổi dạng / đổi kho / ký duyệt lại câu này"
                className="whitespace-nowrap rounded-md border border-emerald-300 bg-white px-2 py-0.5 text-[12px] font-medium text-emerald-700 hover:bg-emerald-100">✎ Duyệt lại</button>}
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-2">
            <span className="min-w-0 truncate" title={`${dk.ten ?? ''} · ${dk.chu_de ?? ''} (${dk.id ?? ''})`}>
              {dk.o_kho === 'lop' && !dk.co_gan ? 'Câu gốc chưa vào Kho bài tập — học sinh không luyện câu này'
                : <>{laDS ? 'Chủ đề' : 'Dạng'}: <b className="font-semibold">{dk.ten ?? '—'}</b>{!laDS && dk.chu_de ? <span className="opacity-75"> · {dk.chu_de}</span> : null} <span className="font-mono text-[10.5px] opacity-60">{dk.id}</span></>}
            </span>
            {nguoi && <span className="ml-auto shrink-0 opacity-75">{nguoi}{dk.duyet_at ? ` · ${ngayVN(dk.duyet_at)}` : ''}</span>}
          </div>
        </div>
        {hopTag}
      </div>
    )
  }

  // ── BẢNG DUYỆT hai dòng ──
  const nutKho = (k: DichDuyet, nhan: string, khoa?: string | null, bat = dich === k) => (
    <button type="button" disabled={!!khoa || !dk.duoc_duyet} title={khoa ?? `Vào ${TEN_KHO[k]}`} onClick={() => setDich(k)}
      className={`h-[27px] whitespace-nowrap border px-1.5 text-[12px] font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${bat ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'}`}>{nhan}</button>
  )
  return (
    <div className="space-y-1.5">
      <div className="flex flex-col gap-1.5 rounded-[10px] border border-indigo-200 bg-[#f8f9ff] p-2">
        <div className="flex items-start gap-1.5">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            {ung.length === 0 && (
              <div className="h-[27px] truncate rounded-md border border-dashed border-amber-300 bg-amber-50 px-2 text-[12px] leading-[25px] text-amber-800"
                title="Claude không đề xuất được — người duyệt tự chọn">{laDS ? 'Chưa có chủ đề — bấm “Chọn chủ đề…”' : 'Claude chưa xếp được dạng — bấm “Chọn dạng…”'}</div>
            )}
            {ung.map((u) => (
              <button key={u.id} type="button" disabled={!dk.duoc_duyet} onClick={() => setDang(u.id)}
                title={`${u.ten}${u.phu ? ` — ${u.phu}` : ''} · ${u.id}${u.lyDo ? `\nClaude: ${u.lyDo}` : ''}`}
                className={`flex h-[27px] w-full min-w-0 items-center gap-1.5 rounded-md border px-2 text-left text-[12.5px] ${dang === u.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-white hover:border-indigo-300'}`}>
                <span className={`h-[13px] w-[13px] shrink-0 rounded-full border-2 ${dang === u.id ? 'border-indigo-600 bg-indigo-600 shadow-[inset_0_0_0_2px_#fff]' : 'border-slate-300'}`} />
                <span className="min-w-0 flex-1 truncate"><b className="font-semibold text-slate-800">{u.ten}</b>
                  <small className="ml-1.5 text-[11px] text-slate-400">{u.muc === 'vua' && u.lyDo ? `${u.id} — ${u.lyDo}` : `${u.phu ? `${u.phu} · ` : ''}${u.id}`}</small></span>
                <span className={`shrink-0 rounded px-1.5 text-[10px] font-bold ${MUC[u.muc][1]}`}>{u.muc === 'gan' && dk.dang_nguon === 'ai' ? 'Claude gán' : MUC[u.muc][0]}</span>
              </button>
            ))}
          </div>
          {dk.duoc_duyet && <button type="button" onClick={onDangKhac}
            className="h-[27px] shrink-0 whitespace-nowrap rounded-md border border-indigo-200 bg-white px-2 text-[12px] font-medium text-indigo-700 hover:bg-indigo-50">{ung.length ? (laDS ? 'Chủ đề khác…' : 'Dạng khác…') : (laDS ? 'Chọn chủ đề…' : 'Chọn dạng…')}</button>}
          <button type="button" disabled={!!thieu || ban} title={thieu ?? `Vào thẳng ${TEN_KHO[dich!]}`} onClick={() => void duyet()}
            className="h-[27px] shrink-0 whitespace-nowrap rounded-md bg-emerald-600 px-3.5 text-[12.5px] font-bold text-white hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-300">{ban ? 'Đang ghi…' : '✓ Duyệt'}</button>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <span className="inline-flex" title={khoaLop ?? 'Kho trên lớp — chọn vai: bài Giảng hoặc bài Luyện trên lớp. Câu được CHÉP lên lớp, câu gốc giữ nguyên.'}>
            <button type="button" disabled={!!khoaLop || !dk.duoc_duyet} onClick={() => { setDich('lop'); setVai('giang') }}
              className={`h-[27px] whitespace-nowrap rounded-l-md border px-1.5 text-[12px] font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${dich === 'lop' && vai === 'giang' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'}`}>🏫 Lớp · Giảng</button>
            <button type="button" disabled={!!khoaLop || !dk.duoc_duyet} onClick={() => { setDich('lop'); setVai('luyen') }}
              className={`-ml-px h-[27px] whitespace-nowrap rounded-r-md border px-1.5 text-[12px] font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${dich === 'lop' && vai === 'luyen' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'}`}>Luyện</button>
          </span>
          <span className="inline-flex gap-1 [&>button]:rounded-md">{nutKho('bai_tap', '📚 Bài tập')}{nutKho('test', '🎯 Test')}</span>
          <span className="h-4 w-px bg-slate-300" />
          {nutSt}{nutLamLai}
          {dk.o_kho && <button type="button" onClick={() => setMo(false)} className="ml-auto text-[12px] text-slate-400 hover:text-slate-700">Thôi</button>}
        </div>
        {!dk.duoc_duyet && <div className="text-[11.5px] text-slate-500">Bạn xem được đề xuất; duyệt vào kho là việc của trưởng khối đúng khối.</div>}
      </div>
      {hopTag}
    </div>
  )
}
