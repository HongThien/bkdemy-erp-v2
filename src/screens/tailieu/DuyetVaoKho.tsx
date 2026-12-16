// BẢNG DUYỆT VÀO KHO trên thẻ câu của màn đề (Thùy 08/12 — spec-kho-cau-hoi.md §18, mockup mockups/duyet-vao-kho-tu-de-thi.html).
// Gọn HAI DÒNG: dòng 1 = dạng (đang gán · đề xuất của Claude ≤ 2 · dạng người tự chọn) + "Dạng khác…" + ✓ Duyệt;
// dòng 2 = kho đích (🏫 Lớp · Giảng | Luyện · 📚 Bài tập · 🎯 Test) + nhãn (⭐ Standard · 🔁 Giải lại · 🖼 Vẽ lại hình).
// Không chọn sẵn thay người, trừ khi câu đã có dạng gán hoặc Claude chắc MỘT dạng. Câu đã ở kho ⇒ ô xanh + "✎ Duyệt lại".
// Mọi quyết định (ai được duyệt, câu đang ở kho nào) do DB trả (fn_de_thi_duyet_kho); bấm Duyệt = một RPC, vá đúng câu đó.
// ⭐ / 🔁 / 🖼 dùng lại module nhãn của kho (TagCau) — 🔁 / 🖼 ghi ngay, không chờ Duyệt.
import { useEffect, useMemo, useState } from 'react'
import { duyetVaoKho, duyetHinhVaoKho, goKhoiKho, goTrungCau, khoDichCuaDe, chuyenKhoCauHinh, type DeThiCau, type DichDuyet, type DuyetKho, type DuyetHinh, type KhoDichDe, type LoaiHinh } from '../../lib/dethi'
import { moHinhLuyenCuaKhoi, type MoHinhLuyen } from '../../lib/kho/hinhCay'
import { ChonMoHinh } from '../duyetloigiai/HinhLuyenChuaPhanTab'
import type { DauTag, KhoTag } from '../../lib/kho/tagCau'
import { DauTagCau, HopTagCau, NutTagCau, type TagCauApi } from '../kho/TagCau'
import { TenCT } from '../kho/ui'

/** Dạng người tự chọn ở hộp "Dạng khác…" — chưa ghi gì, chỉ thành một lựa chọn của bảng duyệt. */
export type DangChon = { id: string; ten: string; phu: string }
type Ung = DangChon & { muc: 'gan' | 'cao' | 'vua' | 'nguoi'; lyDo?: string }

const TEN_KHO: Record<DichDuyet, string> = { lop: 'Kho trên lớp', bai_tap: 'Kho bài tập', test: 'Kho Test' }
const BIEU: Record<DichDuyet, string> = { lop: '🏫', bai_tap: '📚', test: '🎯' }
const MUC: Record<Ung['muc'], [string, string]> = {
  gan: ['đang gán', 'bg-slate-100 text-slate-600'], cao: ['chắc', 'bg-emerald-100 text-emerald-700'],
  vua: ['phân vân', 'bg-amber-100 text-amber-800'], nguoi: ['bạn chọn', 'bg-indigo-100 text-indigo-700'],
}
// Câu TRÙNG đề bài giữa các đề (Thùy 09/12, spec-kho-cau-hoi §20): ai kết luận là trùng
const TRUNG_KIEU: Record<string, string> = { chu: 'máy so: cùng đề', toan: 'máy so: cùng biểu thức', claude: 'Claude so từng cặp', nguoi: 'người đánh dấu' }
const TRUNG_GIAI: Record<string, string> = {
  chu: 'Hai đề giống nhau sau khi bỏ lời dẫn, dấu cách, cách gõ công thức', toan: 'Cùng loại yêu cầu và biểu thức bằng nhau về mặt toán (máy thay số kiểm)',
  claude: 'Máy chỉ nghi; Claude đọc từng cặp và kết luận cùng đề bài', nguoi: 'Người duyệt đánh dấu',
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
    // câu đã ở kho mà DB chưa cho gắn ⇒ báo lý do (không nhớ tạm — nhớ tạm chỉ có nghĩa khi còn bước Duyệt phía sau)
    if (dau && !stNgay && dk.o_kho && dk.o_kho !== 'lop' && !mo) { onTb(false, `Chưa gắn được ⭐ Standard cho ${c.ma_cau} — ${dau.loi}`); return }
    if (!stNgay || !dau) { const v = !st; setSt(v); onTb(true, v ? `⭐ sẽ gắn cho ${c.ma_cau} ngay khi bấm ✓ Duyệt (chưa lưu)` : `Bỏ ⭐ đã chọn ở ${c.ma_cau}`); return }
    try { const l = await tag.standard(dau.kho, [c.ma_cau], !dau.standard); if (l) onTb(false, l); else onTb(true, dau.standard ? `Đã gỡ ⭐ Standard ở ${c.ma_cau}` : `Đã gắn ⭐ Standard cho ${c.ma_cau}`) }
    catch (e) { onTb(false, loiChu(e)) }
  }
  const nutSt = dk.duoc_duyet && (
    <button type="button" onClick={() => void bamSt()} title={stNgay ? (dau?.standard ? 'Gỡ Standard' : 'Gắn Standard — câu rất hay, dùng trước') : 'Standard — câu rất hay, dùng trước. Gắn ngay sau khi bấm Duyệt.'}
      className={`whitespace-nowrap rounded-full border px-1.5 py-0.5 text-[11.5px] font-medium ${stBat ? 'border-amber-400 bg-amber-100 font-semibold text-amber-800' : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300'}`}>{stBat ? '⭐' : '☆'} Standard</button>
  )
  const nutLamLai = <NutTagCau d={dau} ma={c.ma_cau} laGoc={false} veLai={coHinh} api={tag} onLoi={(s) => onTb(false, s)} onTb={(s) => onTb(true, s)} />
  const hopTag = <HopTagCau d={dau} ma={c.ma_cau} api={tag} onLoi={(s) => onTb(false, s)} onTb={(s) => onTb(true, s)} />

  // ── "Bỏ tick": gỡ câu khỏi kho, câu vẫn ở trong đề (Cường 12/12 — mig 202612121530) ──
  async function goKho() {
    if (ban || !confirm(`Gỡ câu ${c.ma_cau} khỏi kho?\nCâu vẫn nằm trong đề, về trạng thái CHƯA DUYỆT (dạng đang gán giữ nguyên). Bản chép Trên lớp và dấu Kho Test bị gỡ.`)) return
    setBan(true)
    try { onXong(await goKhoiKho(deId, c.ma_cau)); setMo(false); onTb(true, `${c.ma_cau} đã ra khỏi kho — chọn lại dạng rồi ✓ Duyệt nếu muốn đưa vào`) }
    catch (e) { onTb(false, loiChu(e)) } finally { setBan(false) }
  }
  // ── Câu TRÙNG mà kho ĐÃ CÓ bản khác (Thùy 09/12, §20): không duyệt thêm bản lặp — chỉ báo + nút gỡ khi máy đánh dấu nhầm ──
  const tr = dk.trung
  async function goTrung() {
    if (ban) return
    setBan(true)
    try { onXong(await goTrungCau(deId, c.ma_cau)); onTb(true, `${c.ma_cau}: đã gỡ đánh dấu trùng — duyệt như câu thường`) }
    catch (e) { onTb(false, loiChu(e)) } finally { setBan(false) }
  }
  if (tr?.da_co && !dk.o_kho) {
    return (
      <div className="space-y-1 rounded-[10px] border border-sky-200 bg-sky-50 px-2.5 py-2 text-[12.5px] text-sky-900">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <b className="text-[13.5px]">✓ Câu này đã có trong kho</b>
          <code className="rounded bg-white/70 px-1.5 text-[11px]" title="Mã câu đang ở kho — cùng đề bài với câu này">{tr.ma_trong_kho}</code>
          <span className="text-[11.5px] opacity-75" title={TRUNG_GIAI[tr.kieu]}>{TRUNG_KIEU[tr.kieu]}</span>
          {dk.duoc_duyet && <button type="button" disabled={ban} onClick={() => void goTrung()} title="Hai câu KHÁC đề bài (máy đánh dấu nhầm) ⇒ gỡ; câu này hiện lại bảng duyệt như câu thường"
            className="ml-auto whitespace-nowrap rounded-md border border-sky-300 bg-white px-2 py-0.5 text-[12px] font-medium text-sky-800 hover:bg-sky-100 disabled:opacity-50">Không phải trùng</button>}
        </div>
        <div className="min-w-0 truncate opacity-85">
          {tr.dang_trong_kho ? <>Câu kho thuộc dạng: <b className="font-semibold"><TenCT ten={tr.dang_trong_kho} /></b> · </> : null}Không cần duyệt lại — đề vẫn giữ nguyên văn câu này.
        </div>
      </div>
    )
  }
  const ghiChuTrung = tr && !tr.da_co && !dk.o_kho && tr.ban_khac.length > 0 && (
    <div className="flex flex-wrap items-center gap-x-2 rounded-md border border-sky-200 bg-sky-50 px-2 py-1 text-[11.5px] text-sky-900" title={`Cùng đề bài: ${tr.ban_khac.join(', ')}`}>
      <span>🔁 Trùng với <b>{tr.ban_khac.length}</b> câu chờ duyệt khác — duyệt MỘT bản, các bản còn lại tự thành “đã có trong kho”.</span>
      {dk.duoc_duyet && <button type="button" disabled={ban} onClick={() => void goTrung()} className="ml-auto whitespace-nowrap text-sky-700 underline decoration-dotted hover:text-sky-900 disabled:opacity-50">Không phải trùng</button>}
    </div>
  )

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
              {dk.duoc_duyet && <button type="button" disabled={ban} onClick={() => void goKho()} title="Bỏ duyệt: câu ra khỏi kho, vẫn nằm trong đề"
                className="whitespace-nowrap rounded-md border border-rose-300 bg-white px-2 py-0.5 text-[12px] font-medium text-rose-700 hover:bg-rose-50 disabled:opacity-50">↩ Gỡ khỏi kho</button>}
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-2">
            <span className="min-w-0 truncate" title={`${dk.ten ?? ''} · ${dk.chu_de ?? ''} (${dk.id ?? ''})`}>
              {dk.o_kho === 'lop' && !dk.co_gan ? 'Câu gốc chưa vào Kho bài tập — học sinh không luyện câu này'
                : <>{laDS ? 'Chủ đề' : 'Dạng'}: <b className="font-semibold"><TenCT ten={dk.ten ?? '—'} /></b>{!laDS && dk.chu_de ? <span className="opacity-75"> · <TenCT ten={dk.chu_de} /></span> : null} <span className="font-mono text-[10.5px] opacity-60">{dk.id}</span></>}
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
      {ghiChuTrung}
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
                <span className="min-w-0 flex-1 truncate"><b className="font-semibold text-slate-800"><TenCT ten={u.ten} /></b>
                  <small className="ml-1.5 text-[11px] text-slate-400">{u.muc === 'vua' && u.lyDo ? `${u.id} — ${u.lyDo}` : <>{u.phu ? <><TenCT ten={u.phu} /> · </> : ''}{u.id}</>}</small></span>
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

// ════════ BẢNG DUYỆT CÂU HÌNH (Thùy 08/12 tối, spec-kho-cau-hoi §18.6) ════════
// Người duyệt chọn TRƯỚC "Hình học" hay "Hình luyện" (không chọn sẵn thay người):
//   · Hình học  → chọn BÀI HỌC (đang xếp · Claude đề xuất · "Bài học khác…") + kho 🏫 Lớp · 📚 Bài tập · 🎯 Test
//   · Hình luyện → chọn MÔ HÌNH (dùng lại ô ChonMoHinh của kho Hình–Luyện) + kho 📚 Bài tập · 🎯 Test (Hình–Luyện chưa có Kho trên lớp)
// MỘT câu MỘT đường (Thùy 11/12, mig 202612111601): duyệt đường này thì DB gỡ đường kia trong cùng lượt ghi. Trạng thái do DB trả (fn_de_thi_duyet_hinh).
const MH_NHO = new Map<string, Promise<MoHinhLuyen[]>>()   // mô hình luyện theo khối: hỏi MỘT lần cho cả màn, lúc có người bấm "Hình luyện"
function moHinhCuaKhoi(khoi: string) {
  let p = MH_NHO.get(khoi)
  if (!p) { p = moHinhLuyenCuaKhoi(khoi); p.catch(() => MH_NHO.delete(khoi)); MH_NHO.set(khoi, p) }
  return p
}
// ⇄ "Không phải Hình" (Thùy 11/12): câu Claude xếp nhầm vào kho Hình (vd lượng giác) ⇒ chuyển sang kho Đại số / Hình giải tích.
// Kho đích của "lượng giác" khác theo khối (K9 ở Hình giải tích · K11 ở Đại số) ⇒ hiện chủ đề của từng kho để người chọn đúng.
const KHO_DICH_NHO = new Map<string, Promise<KhoDichDe[]>>()   // theo đề: hỏi MỘT lần, lúc có người mở hộp
function khoDichCua(deId: string) {
  let p = KHO_DICH_NHO.get(deId)
  if (!p) { p = khoDichCuaDe(deId); p.catch(() => KHO_DICH_NHO.delete(deId)); KHO_DICH_NHO.set(deId, p) }
  return p
}
const TEN_KHO_DICH: Record<KhoDichDe['kho'], string> = { dai: 'Đại số · Giải tích', hgt: 'Hình giải tích' }

function HopKhongPhaiHinh({ deId, c, onThoi, onDoiKho, onTb }: {
  deId: string; c: DeThiCau; onThoi: () => void
  onDoiKho: (maMoi: string) => void; onTb: (ok: boolean, t: string) => void
}) {
  const [ds, setDs] = useState<KhoDichDe[] | null>(null)
  const [chon, setChon] = useState<KhoDichDe['kho'] | null>(null)
  const [ban, setBan] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)   // lỗi hiện NGAY trong hộp (Thùy 11/12: "click vào ko làm được gì" — lỗi chỉ hiện ở thanh báo xa chỗ bấm)
  useEffect(() => {
    let song = true
    khoDichCua(deId).then((r) => { if (song) setDs(r) }).catch((e) => { if (song) onTb(false, `Không tải được kho đích — ${loiChu(e)}`) })
    return () => { song = false }
  }, [deId]) // eslint-disable-line react-hooks/exhaustive-deps
  async function chuyen() {
    if (!chon || ban) return
    setBan(true); setLoi(null)
    try {
      const kq = await chuyenKhoCauHinh(deId, c.ma_cau, chon)
      onTb(true, `${c.ma_cau} đã sang kho ${TEN_KHO_DICH[chon]} — mã mới ${kq.ma_moi}. Chọn dạng rồi duyệt như câu ${TEN_KHO_DICH[chon]}.`)
      onDoiKho(kq.ma_moi)
    } catch (e) { setLoi(loiChu(e)); onTb(false, loiChu(e)); setBan(false) }
  }
  return (
    <div className="space-y-1.5 rounded-md border border-amber-300 bg-amber-50/60 p-2 text-[12.5px]">
      <div className="flex items-center gap-2">
        <b className="text-amber-900">Câu này không phải Hình — chuyển sang kho:</b>
        <button type="button" onClick={onThoi} className="ml-auto text-[12px] text-slate-400 hover:text-slate-700">Thôi</button>
      </div>
      {!ds ? <div className="text-slate-500">Đang tải…</div> : ds.map((k) => (
        <button key={k.kho} type="button" disabled={!k.co_kho || ban} onClick={() => { setChon(k.kho); setLoi(null) }}
          title={k.co_kho ? `Chủ đề của kho ${TEN_KHO_DICH[k.kho]} ở khối này: ${k.chu_de.join(' · ') || '—'}` : 'Khối này chưa có kho này'}
          className={`flex w-full min-w-0 items-start gap-1.5 rounded-md border px-2 py-1 text-left disabled:cursor-not-allowed disabled:opacity-45 ${chon === k.kho ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-white hover:border-indigo-300'}`}>
          <span className={`mt-[3px] h-[13px] w-[13px] shrink-0 rounded-full border-2 ${chon === k.kho ? 'border-indigo-600 bg-indigo-600 shadow-[inset_0_0_0_2px_#fff]' : 'border-slate-300'}`} />
          <span className="min-w-0 flex-1">
            <b className="font-semibold text-slate-800">{TEN_KHO_DICH[k.kho]}</b>
            <span className="ml-1.5 text-[11.5px] text-slate-500">{k.co_kho ? k.chu_de.join(' · ') || '—' : 'khối này chưa có kho này'}</span>
          </span>
        </button>
      ))}
      <div className="flex items-center gap-2">
        <span className="min-w-0 flex-1 text-[11.5px] text-slate-500">{chon ? 'Câu nhận mã mới ở kho đích (chưa duyệt, chưa có dạng); đề thi / đề cương trỏ sang mã mới. Câu Hình cũ vào kho rác — hoặc giữ lại (bỏ duyệt) nếu đã dùng ở BTVN / buổi học / app, để lịch sử không mất.' : 'Chọn kho đích ở trên rồi bấm ⇄ Chuyển kho.'}</span>
        <button type="button" disabled={!chon || ban} onClick={() => void chuyen()}
          className="h-[27px] shrink-0 whitespace-nowrap rounded-md bg-amber-600 px-3 text-[12.5px] font-bold text-white hover:bg-amber-500 disabled:cursor-not-allowed disabled:bg-slate-300">{ban ? 'Đang chuyển…' : '⇄ Chuyển kho'}</button>
      </div>
      {loi && <div className="rounded border border-rose-200 bg-rose-50 px-2 py-1 text-[12px] text-rose-700">Chưa chuyển được: {loi}</div>}
    </div>
  )
}

const NHAN_BAI: Record<'gan' | 'vua' | 'nguoi', [string, string]> = {
  gan: ['đang xếp', 'bg-slate-100 text-slate-600'], vua: ['Claude đề xuất', 'bg-amber-100 text-amber-800'], nguoi: ['bạn chọn', 'bg-indigo-100 text-indigo-700'],
}
const NHAN_MH: Record<'gan' | 'cao' | 'vua' | 'nguoi', [string, string]> = {
  gan: ['bản luyện đang gán', 'bg-slate-100 text-slate-600'], cao: ['Claude đề xuất', 'bg-emerald-100 text-emerald-800'],
  vua: ['Claude phân vân', 'bg-amber-100 text-amber-800'], nguoi: ['bạn chọn', 'bg-indigo-100 text-indigo-700'],
}

export function BangDuyetHinh({ deId, khoi, c, dk, them, tag, dau, coHinh, onBaiKhac, onXong, onDoiKho, onTb }: {
  deId: string; khoi: string; c: DeThiCau; dk: DuyetHinh
  them?: DangChon | null                 // bài học vừa chọn ở "Bài học khác…"
  tag: TagCauApi; dau: DauTag | undefined; coHinh: boolean
  onBaiKhac: () => void                  // mở hộp chọn bài học (cha giữ hộp, trả về qua `them`)
  onXong: (kq: DuyetHinh) => void        // DB đã ghi — cha vá đúng câu này
  onDoiKho: (maMoi: string) => void      // câu đã chuyển sang kho Đại / Hình giải tích (mã mới) — cha tải lại đề ở nền
  onTb: (ok: boolean, t: string) => void
}) {
  const laDS = c.loai_cau === 'dung_sai'
  const duocLuyen = c.loai_cau === 'tu_luan' || c.loai_cau === 'tra_loi_ngan'
  const oHoc = dk.hoc_kho, oLuyen = dk.luyen?.o_kho ?? null
  const khoCua = (l: LoaiHinh | null): DichDuyet | null => (l === 'hoc' ? (oHoc && oHoc !== 'lop' ? oHoc : null) : l === 'luyen' ? oLuyen : null)
  // Câu chưa vào kho + Claude CHẮC một mô hình ⇒ chọn sẵn Hình luyện + mô hình đó (như dạng chắc của câu Đại); phân vân ⇒ chỉ hiện hai lựa chọn
  const dxMh = dk.de_xuat_mh ?? []
  const mhChac = dxMh.length === 1 && dxMh[0].chac === 'cao' ? dxMh[0].id : null
  const loaiDau: LoaiHinh | null = them ? 'hoc' : oHoc ? 'hoc' : oLuyen ? 'luyen' : mhChac || dxMh.length ? 'luyen' : null
  const [loai, setLoai] = useState<LoaiHinh | null>(loaiDau)
  const [bai, setBai] = useState<string | null>(them?.id ?? (!dk.bai_cho ? dk.bai_hoc : null))
  const [mh, setMh] = useState<string | null>(oLuyen ? dk.luyen?.mo_hinh_id ?? null : mhChac ?? (dxMh.length ? null : dk.luyen?.mo_hinh_id ?? null))
  const [dsMh, setDsMh] = useState<MoHinhLuyen[] | null>(null)
  const [dich, setDich] = useState<DichDuyet | null>(khoCua(loaiDau))
  const [vai, setVai] = useState<'giang' | 'luyen'>('giang')
  const [st, setSt] = useState(false)
  const [mo, setMo] = useState(false)
  const [ban, setBan] = useState(false)
  async function goKho() {   // "Bỏ tick" (Cường 12/12): câu ra khỏi kho, vẫn ở trong đề
    if (ban || !confirm(`Gỡ câu ${c.ma_cau} khỏi kho?\nCâu vẫn nằm trong đề, về trạng thái CHƯA DUYỆT. Bản chép Trên lớp và dấu Kho Test bị gỡ. (Câu đang ở Hình luyện thì gỡ ở kho Hình–Luyện trước.)`)) return
    setBan(true)
    try { onXong(await goKhoiKho(deId, c.ma_cau)); setMo(false); onTb(true, `${c.ma_cau} đã ra khỏi kho`) }
    catch (e) { onTb(false, loiChu(e)) } finally { setBan(false) }
  }
  const [khac, setKhac] = useState(false)  // hộp "Không phải Hình" đang mở
  useEffect(() => { if (them) { setLoai('hoc'); setBai(them.id); setMo(true) } }, [them?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (loai !== 'luyen' || dsMh) return
    let song = true
    moHinhCuaKhoi(khoi).then((r) => { if (song) setDsMh(r) }).catch((e) => { if (song) onTb(false, `Không tải được mô hình luyện — ${loiChu(e)}`) })
    return () => { song = false }
  }, [loai, khoi]) // eslint-disable-line react-hooks/exhaustive-deps
  const chonLoai = (l: LoaiHinh) => { setLoai(l); setDich((d) => (l === 'luyen' && d === 'lop' ? null : d ?? khoCua(l))) }

  const ungBai = useMemo(() => {
    const ds: { id: string; ten: string; muc: 'gan' | 'vua' | 'nguoi' }[] = []
    if (!dk.bai_cho) ds.push({ id: dk.bai_hoc, ten: dk.bai_hoc_ten ?? dk.bai_hoc, muc: 'gan' })
    if (dk.de_xuat && !ds.some((u) => u.id === dk.de_xuat!.id)) ds.push({ ...dk.de_xuat, muc: 'vua' })
    if (them && !ds.some((u) => u.id === them.id)) ds.push({ id: them.id, ten: them.ten, muc: 'nguoi' })
    return ds
  }, [dk, them])
  const mhChon = mh ? dsMh?.find((m) => m.id === mh) ?? dxMh.find((m) => m.id === mh) ?? (dk.luyen?.mo_hinh_id === mh ? { id: mh, ma: dk.luyen.mo_hinh_ma ?? '', ten: dk.luyen.mo_hinh_ten ?? mh } : null) : null
  // lựa chọn mô hình hiện thành hàng: đề xuất của Claude + mô hình bản luyện đang gán + mô hình người vừa chọn
  const ungMh = useMemo(() => {
    const ds: { id: string; ma: string; ten: string; muc: 'gan' | 'cao' | 'vua' | 'nguoi'; lyDo?: string | null }[] = []
    if (dk.luyen?.mo_hinh_id && !dk.luyen.bo_qua) ds.push({ id: dk.luyen.mo_hinh_id, ma: dk.luyen.mo_hinh_ma ?? '', ten: dk.luyen.mo_hinh_ten ?? '', muc: 'gan' })
    for (const x of dxMh) { const o = ds.find((u) => u.id === x.id); if (o) { o.muc = x.chac; o.lyDo = x.ly_do } else ds.push({ id: x.id, ma: x.ma, ten: x.ten, muc: x.chac, lyDo: x.ly_do }) }
    if (mh && !ds.some((u) => u.id === mh)) { const m = dsMh?.find((u) => u.id === mh); if (m) ds.push({ id: m.id, ma: m.ma, ten: m.ten, muc: 'nguoi' }) }
    return ds
  }, [dk, mh, dsMh]) // eslint-disable-line react-hooks/exhaustive-deps

  const choLamLai = !!dau?.giai_lai?.cho.length || !!dau?.ve_lai?.cho.length
  const khoaLop = loai === 'luyen' ? 'Hình–Luyện chưa có Kho trên lớp — chọn Kho bài tập hoặc Kho Test' : laDS ? 'Câu Đúng/Sai chưa đưa lên Kho trên lớp được'
    : choLamLai ? 'Câu đang chờ Claude giải lại / vẽ lại hình — xong mới chép lên Kho trên lớp' : null
  const dichId = loai === 'hoc' ? bai : loai === 'luyen' ? mh : null
  const thieu = !dk.duoc_duyet ? 'Chỉ trưởng khối đúng khối (hoặc cấp trên) được duyệt câu vào kho'
    : !loai ? 'chọn Hình học hay Hình luyện trước' : !dichId ? (loai === 'hoc' ? 'chọn bài học để duyệt' : 'chọn mô hình để duyệt') : !dich ? 'chọn kho để duyệt' : null

  async function duyet() {
    if (!loai || !dichId || !dich || ban) return
    setBan(true)
    try {
      const kq = await duyetHinhVaoKho(deId, c.ma_cau, loai, dichId, dich, vai)
      onXong(kq); setMo(false)
      let loiTag: string | null = null
      if (st && loai === 'hoc') {   // ⭐ đã chọn trước: Bài tập / Test ⇒ gắn ở câu; Trên lớp ⇒ gắn ở bản chép vừa tạo
        const banChep = kq.lop_ma[kq.lop_ma.length - 1]
        loiTag = dich === 'lop' ? (banChep ? await tag.standard('hinh_hoc_lop', [banChep], true) : null) : await tag.standard('hinh_hoc', [c.ma_cau], true)
        setSt(false)
      }
      const noi = loai === 'hoc' ? `Hình học · ${TEN_KHO[dich]}${dich === 'lop' ? ` (${vai === 'giang' ? 'bài Giảng' : 'bài Luyện'})` : ''}` : `Hình luyện · ${TEN_KHO[dich]}${kq.luyen ? ` (bài ${kq.luyen.ma_bai})` : ''}`
      if (loiTag) onTb(false, `${c.ma_cau} đã vào ${noi}, nhưng chưa gắn được ⭐ Standard — ${loiTag}`)
      else onTb(true, `${c.ma_cau} đã vào ${noi}`)
    } catch (e) { onTb(false, loiChu(e)) } finally { setBan(false) }
  }
  // ⭐ (chỉ đường Hình học — dấu của câu Hình–Học): câu gắn được ngay ⇒ ghi ngay; chưa ⇒ nhớ, gắn sau khi Duyệt.
  const stNgay = !!dau && (dau.standard || !dau.loi)
  const stBat = dau?.standard || (!stNgay && st)
  async function bamSt() {
    // câu đã ở kho mà DB chưa cho gắn ⇒ báo lý do (không nhớ tạm — nhớ tạm chỉ có nghĩa khi còn bước Duyệt phía sau)
    if (dau && !stNgay && oHoc && oHoc !== 'lop' && !mo) { onTb(false, `Chưa gắn được ⭐ Standard cho ${c.ma_cau} — ${dau.loi}`); return }
    if (!stNgay || !dau) { const v = !st; setSt(v); onTb(true, v ? `⭐ sẽ gắn cho ${c.ma_cau} ngay khi bấm ✓ Duyệt (chưa lưu)` : `Bỏ ⭐ đã chọn ở ${c.ma_cau}`); return }
    try { const l = await tag.standard(dau.kho, [c.ma_cau], !dau.standard); if (l) onTb(false, l); else onTb(true, dau.standard ? `Đã gỡ ⭐ Standard ở ${c.ma_cau}` : `Đã gắn ⭐ Standard cho ${c.ma_cau}`) }
    catch (e) { onTb(false, loiChu(e)) }
  }
  const nutSt = dk.duoc_duyet && loai !== 'luyen' && (
    <button type="button" onClick={() => void bamSt()} title={stNgay ? (dau?.standard ? 'Gỡ Standard' : 'Gắn Standard — câu rất hay, dùng trước') : 'Standard — câu rất hay, dùng trước. Gắn ngay sau khi bấm Duyệt (đường Hình học).'}
      className={`whitespace-nowrap rounded-full border px-1.5 py-0.5 text-[11.5px] font-medium ${stBat ? 'border-amber-400 bg-amber-100 font-semibold text-amber-800' : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300'}`}>{stBat ? '⭐' : '☆'} Standard</button>
  )
  const nutLamLai = <NutTagCau d={dau} ma={c.ma_cau} laGoc={false} veLai={coHinh} api={tag} onLoi={(s) => onTb(false, s)} onTb={(s) => onTb(true, s)} />
  const hopTag = <HopTagCau d={dau} ma={c.ma_cau} api={tag} onLoi={(s) => onTb(false, s)} onTb={(s) => onTb(true, s)} />
  const chipLuyen = dk.luyen && !dk.luyen.bo_qua && (
    <span className="text-[11px] opacity-80" title="Bản luyện của câu này ở kho Hình–Luyện">{dk.luyen.ma_bai} · {dk.luyen.so_y} ý{dk.luyen.can_tach_tay ? ' · cần tách ý' : ''}</span>
  )

  // ── Câu ĐÃ Ở KHO (một hoặc cả hai đường): ô xanh + nút duyệt lại ──
  if ((oHoc || oLuyen) && !mo) {
    const nguoiHoc = oHoc === 'lop' ? null : dk.duyet_nguon === 'ai' ? 'Claude tự duyệt' : dk.duyet_boi_ten
    return (
      <div className="space-y-1.5">
        <div className="space-y-1 rounded-[10px] border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-[12.5px] text-emerald-800">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <b className="text-[13.5px]">✓ Đã vào kho</b>
            <DauTagCau d={dau} />
            <span className="ml-auto flex items-center gap-1">
              {oHoc && oHoc !== 'lop' && nutSt}{nutLamLai}
              {dk.duoc_duyet && <button type="button" onClick={() => setMo(true)} title="Đổi bài học / mô hình / kho, đổi đường Hình học ⇄ Hình luyện (đường cũ được gỡ), hoặc chuyển câu không phải Hình sang kho Đại số / Hình giải tích"
                className="whitespace-nowrap rounded-md border border-emerald-300 bg-white px-2 py-0.5 text-[12px] font-medium text-emerald-700 hover:bg-emerald-100">✎ Duyệt lại</button>}
              {dk.duoc_duyet && <button type="button" disabled={ban} onClick={() => void goKho()} title="Bỏ duyệt: câu ra khỏi kho, vẫn nằm trong đề"
                className="whitespace-nowrap rounded-md border border-rose-300 bg-white px-2 py-0.5 text-[12px] font-medium text-rose-700 hover:bg-rose-50 disabled:opacity-50">↩ Gỡ khỏi kho</button>}
            </span>
          </div>
          {oHoc && (
            <div className="flex min-w-0 items-center gap-2">
              <span className="min-w-0 truncate" title={`${dk.bai_hoc_ten ?? ''} (${dk.bai_hoc})`}>
                <b className="font-semibold">Hình học · {BIEU[oHoc]} {TEN_KHO[oHoc]}</b>
                {oHoc === 'lop' ? <> <code className="text-[11px] opacity-80" title="Mã bản chép ở Kho trên lớp">{dk.lop_ma.join(', ')}</code> — câu gốc chưa vào Kho bài tập</>
                  : <> — <TenCT ten={dk.bai_hoc_ten ?? '—'} /> <span className="font-mono text-[10.5px] opacity-60">{dk.bai_hoc}</span>{dk.lop_ma.length > 0 && <span className="ml-1 rounded bg-white/70 px-1.5 text-[11px]" title={`Bản chép ở Kho trên lớp: ${dk.lop_ma.join(', ')}`}>+ 🏫 bản chép trên lớp</span>}</>}
              </span>
              {nguoiHoc && <span className="ml-auto shrink-0 opacity-75">{nguoiHoc}{dk.duyet_at ? ` · ${ngayVN(dk.duyet_at)}` : ''}</span>}
            </div>
          )}
          {oLuyen && dk.luyen && (
            <div className="flex min-w-0 items-center gap-2">
              <span className="min-w-0 truncate" title={`${dk.luyen.mo_hinh_ma ?? ''} ${dk.luyen.mo_hinh_ten ?? ''}`}>
                <b className="font-semibold">Hình luyện · {BIEU[oLuyen]} {TEN_KHO[oLuyen]}</b> — mô hình <TenCT ten={dk.luyen.mo_hinh_ten ?? '—'} /> <span className="font-mono text-[10.5px] opacity-60">{dk.luyen.mo_hinh_ma}</span> {chipLuyen}
              </span>
              {dk.luyen.duyet_boi_ten && <span className="ml-auto shrink-0 opacity-75">{dk.luyen.duyet_boi_ten}{dk.luyen.duyet_at ? ` · ${ngayVN(dk.luyen.duyet_at)}` : ''}</span>}
            </div>
          )}
        </div>
        {hopTag}
      </div>
    )
  }

  // ── BẢNG DUYỆT ──
  const nutLoai = (l: LoaiHinh, nhan: string, khoa?: string | null) => (
    <button type="button" disabled={!!khoa || !dk.duoc_duyet} title={khoa ?? (l === 'hoc' ? 'Hình học: câu về một BÀI HỌC' : 'Hình luyện: bài vào một MÔ HÌNH')} onClick={() => chonLoai(l)}
      className={`h-[27px] whitespace-nowrap border px-2.5 text-[12.5px] font-bold first:rounded-l-md last:-ml-px last:rounded-r-md disabled:cursor-not-allowed disabled:opacity-40 ${loai === l ? (l === 'hoc' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-teal-600 bg-teal-600 text-white') : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'}`}>{nhan}</button>
  )
  const nutKho = (k: DichDuyet, nhan: string) => (
    <button type="button" disabled={!dk.duoc_duyet} title={`Vào ${TEN_KHO[k]}`} onClick={() => setDich(k)}
      className={`h-[27px] whitespace-nowrap rounded-md border px-1.5 text-[12px] font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${dich === k ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'}`}>{nhan}</button>
  )
  const nutLop = (v: 'giang' | 'luyen', nhan: string, bo: string) => (
    <button type="button" disabled={!!khoaLop || !dk.duoc_duyet} onClick={() => { setDich('lop'); setVai(v) }}
      className={`${bo} h-[27px] whitespace-nowrap border px-1.5 text-[12px] font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${dich === 'lop' && vai === v ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'}`}>{nhan}</button>
  )
  return (
    <div className="space-y-1.5">
      <div className="flex flex-col gap-1.5 rounded-[10px] border border-indigo-200 bg-[#f8f9ff] p-2">
        <div className="flex items-start gap-1.5">
          <span className="inline-flex shrink-0">{nutLoai('hoc', 'Hình học')}{nutLoai('luyen', 'Hình luyện', duocLuyen ? null : 'Kho Hình–Luyện chỉ nhận bài tự luận / trả lời ngắn')}</span>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            {!loai && <div className="h-[27px] truncate rounded-md border border-dashed border-amber-300 bg-amber-50 px-2 text-[12px] leading-[25px] text-amber-800">Chọn Hình học hay Hình luyện trước</div>}
            {loai === 'hoc' && ungBai.length === 0 && <div className="h-[27px] truncate rounded-md border border-dashed border-amber-300 bg-amber-50 px-2 text-[12px] leading-[25px] text-amber-800">Câu chưa có bài học — bấm “Chọn bài học…”</div>}
            {loai === 'hoc' && ungBai.map((u) => (
              <button key={u.id} type="button" disabled={!dk.duoc_duyet} onClick={() => setBai(u.id)} title={`${u.ten} · ${u.id}`}
                className={`flex h-[27px] w-full min-w-0 items-center gap-1.5 rounded-md border px-2 text-left text-[12.5px] ${bai === u.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-white hover:border-indigo-300'}`}>
                <span className={`h-[13px] w-[13px] shrink-0 rounded-full border-2 ${bai === u.id ? 'border-indigo-600 bg-indigo-600 shadow-[inset_0_0_0_2px_#fff]' : 'border-slate-300'}`} />
                <span className="min-w-0 flex-1 truncate"><b className="font-semibold text-slate-800"><TenCT ten={u.ten} /></b><small className="ml-1.5 text-[11px] text-slate-400">{u.id}</small></span>
                <span className={`shrink-0 rounded px-1.5 text-[10px] font-bold ${NHAN_BAI[u.muc][1]}`}>{NHAN_BAI[u.muc][0]}</span>
              </button>
            ))}
            {loai === 'luyen' && ungMh.length === 0 && (
              <div className="flex h-[27px] min-w-0 items-center gap-1.5 rounded-md border border-dashed border-amber-300 bg-amber-50 px-2 text-[12.5px] text-amber-800">
                <span className="min-w-0 flex-1 truncate">{!dsMh ? 'Đang tải mô hình…' : 'Claude chưa đề xuất mô hình — bấm “Chọn mô hình…”'}</span>
              </div>
            )}
            {loai === 'luyen' && ungMh.map((u) => (
              <button key={u.id} type="button" disabled={!dk.duoc_duyet} onClick={() => setMh(u.id)} title={`${u.ma} ${u.ten}${u.lyDo ? ` — Claude: ${u.lyDo}` : ''}`}
                className={`flex h-[27px] w-full min-w-0 items-center gap-1.5 rounded-md border px-2 text-left text-[12.5px] ${mh === u.id ? 'border-teal-500 bg-teal-50' : 'border-slate-200 bg-white hover:border-teal-300'}`}>
                <span className={`h-[13px] w-[13px] shrink-0 rounded-full border-2 ${mh === u.id ? 'border-teal-600 bg-teal-600 shadow-[inset_0_0_0_2px_#fff]' : 'border-slate-300'}`} />
                <span className="min-w-0 flex-1 truncate"><b className="font-semibold text-slate-800"><TenCT ten={u.ten} /></b><small className="ml-1.5 text-[11px] text-slate-400">{u.ma}</small>{u.lyDo && <small className="ml-1.5 text-[11px] text-slate-500">· {u.lyDo}</small>}</span>
                <span className={`shrink-0 rounded px-1.5 text-[10px] font-bold ${NHAN_MH[u.muc][1]}`}>{NHAN_MH[u.muc][0]}</span>
              </button>
            ))}
            {loai === 'luyen' && <div className="truncate text-[11px] text-slate-500" title={dk.luyen && !dk.luyen.bo_qua ? `Câu đã có bản luyện ${dk.luyen.ma_bai} (${dk.luyen.so_y} ý) — duyệt sẽ dùng lại bài đó` : 'Câu chưa có bản luyện — duyệt sẽ chép nguyên bài sang kho Hình–Luyện (một ý; đề nhiều ý thì tách ý sau ở kho Hình–Luyện)'}>
              {dk.luyen && !dk.luyen.bo_qua ? <>Bản luyện: {chipLuyen}</> : 'Chưa có bản luyện — duyệt sẽ chép sang kho Hình–Luyện'}</div>}
          </div>
          {dk.duoc_duyet && loai === 'hoc' && <button type="button" onClick={onBaiKhac}
            className="h-[27px] shrink-0 whitespace-nowrap rounded-md border border-indigo-200 bg-white px-2 text-[12px] font-medium text-indigo-700 hover:bg-indigo-50">{ungBai.length ? 'Bài học khác…' : 'Chọn bài học…'}</button>}
          {dk.duoc_duyet && loai === 'luyen' && dsMh && <span className="shrink-0 [&>div>button]:h-[27px]"><ChonMoHinh moHinhs={dsMh} disabled={ban} nhan={mhChon ? 'Mô hình khác…' : 'Chọn mô hình…'} neoPhai onChon={setMh} /></span>}
          <button type="button" disabled={!!thieu || ban} title={thieu ?? `Vào thẳng ${TEN_KHO[dich!]}`} onClick={() => void duyet()}
            className="h-[27px] shrink-0 whitespace-nowrap rounded-md bg-emerald-600 px-3.5 text-[12.5px] font-bold text-white hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-300">{ban ? 'Đang ghi…' : '✓ Duyệt'}</button>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <span className="inline-flex" title={khoaLop ?? 'Kho trên lớp — chọn vai: bài Giảng hoặc bài Luyện trên lớp. Câu được CHÉP lên lớp, câu gốc giữ nguyên.'}>
            {nutLop('giang', '🏫 Lớp · Giảng', 'rounded-l-md')}{nutLop('luyen', 'Luyện', '-ml-px rounded-r-md')}
          </span>
          <span className="inline-flex gap-1">{nutKho('bai_tap', '📚 Bài tập')}{nutKho('test', '🎯 Test')}</span>
          <span className="h-4 w-px bg-slate-300" />
          {nutSt}{nutLamLai}
          {dk.duoc_duyet && !khac && <button type="button" onClick={() => setKhac(true)} title="Câu bị xếp nhầm vào kho Hình (vd câu lượng giác) — chuyển sang kho Đại số / Hình giải tích"
            className="ml-auto whitespace-nowrap rounded-md border border-amber-300 bg-white px-2 py-0.5 text-[12px] font-medium text-amber-800 hover:bg-amber-50">⇄ Không phải Hình…</button>}
          {(oHoc || oLuyen) && <button type="button" onClick={() => setMo(false)} className={`${dk.duoc_duyet && !khac ? '' : 'ml-auto '}text-[12px] text-slate-400 hover:text-slate-700`}>Thôi</button>}
        </div>
        {khac && <HopKhongPhaiHinh deId={deId} c={c} onThoi={() => setKhac(false)} onDoiKho={onDoiKho} onTb={onTb} />}
        {loai && (loai === 'luyen' ? oHoc : oLuyen) && <div className="text-[11.5px] text-amber-700">⚠ Câu đang ở {loai === 'luyen' ? 'Hình học' : 'Hình luyện'} — bấm ✓ Duyệt thì câu được gỡ khỏi {loai === 'luyen' ? 'Hình học' : 'Hình luyện'} (mỗi câu chỉ ở một đường).</div>}
        {loai === 'luyen' && dk.luyen?.bo_qua && <div className="text-[11.5px] text-rose-600">Bài luyện {dk.luyen.ma_bai} của câu này đang “bỏ qua” — khôi phục ở kho Hình–Luyện rồi mới duyệt được.</div>}
        {!dk.duoc_duyet && <div className="text-[11.5px] text-slate-500">Bạn xem được trạng thái; duyệt vào kho là việc của trưởng khối đúng khối.</div>}
      </div>
      {hopTag}
    </div>
  )
}
