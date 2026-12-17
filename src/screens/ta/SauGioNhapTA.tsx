// BỔ TRỢ SAU GIỜ — app TA (Thùy 11/11): "màn hình chính hiện Bổ trợ sau giờ, click vào hiện 1 tab có học sinh và từng câu tương ứng điền DCS".
// 17/12: thẻ có thêm PHIẾU LUYỆN đã in — Đ/C/S lưu từng ô, không nộp (luyện không tính mastery), mig 202612172016.
// TA KHÔNG mở ca (GV/trưởng khối đã mở + in). Mỗi em 1 thẻ: Câu 1…n, mỗi câu 3 nút Đ / C / S (bấm lại ô đang chọn = xoá).
// Lưu TỪNG Ô ngay (fn_btnhe_nhap_dcs), vá tại chỗ. "Xong" = nộp (fn_btyeu_giay_nop: ô trống tính sai, nộp ⇒ xong ca, vào mastery).
// 01/12 (TA báo): (1) TA xem ĐÁP ÁN + lời giải từng câu ngay trong thẻ em (👁) để đối chiếu rồi chấm; (2) nộp xong vẫn SỬA được Đ/C/S
// trong 7 ngày (bấm ✏️ Sửa kết quả → bấm lại ô; không xoá ô được sau nộp) — DB fn_btnhe_nhap_dcs.
// Mọi số ở DB. Class màu literal (luật app TA).
import { useEffect, useState } from 'react'
import { taNhapDs, nhapDcs, ghiChuTaSauGio, taGhiChuSauGio, type EmNhapSauGio, type CauDcs } from '../../lib/botro_nhe'
import { nopTestGiay, inLayBaiGiay, type BaiInGiay } from '../../lib/botro_yeu_ca'
import { MathText } from '../kho/ui'
import { BKTabHeader, MaHS } from '../../components/bk/BKUI'
import { ddmmVN, thuCuaNgay, homNayVN } from '../../lib/tuan'

const NHO: { ds: EmNhapSauGio[] | null } = { ds: null }   // nhớ tới F5 (rời tab quay lại = đúng chỗ cũ)
// Đáp án + lời giải của bài test (lấy lúc bấm 👁, gọi fn_btyeu_in_lay — nhân sự đọc được)
function DapAnTest({ baiTestId }: { baiTestId: string }) {
  const [bai, setBai] = useState<BaiInGiay | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  useEffect(() => { inLayBaiGiay(baiTestId).then(setBai).catch((e) => setLoi(e?.message ?? String(e))) }, [baiTestId])
  if (loi) return <p className="mt-2 rounded-xl bg-[#FFE3EA] px-3 py-2 text-[12px] text-[#C0355A]">{loi}</p>
  if (!bai) return <p className="mt-2 text-[12px] text-[#63709A]">Đang tải đáp án…</p>
  return (
    <div className="mt-2 flex flex-col gap-1.5 rounded-xl bg-[#FFF8E6] p-2.5 ring-1 ring-[#F0DFA8]">
      {bai.caus.map((k) => {
        const dapAn = k.dap_an_key == null || String(k.dap_an_key).trim() === '' ? null : String(k.dap_an_key)
        return (
          <div key={k.id} className="text-[12.5px] text-[#16224D]">
            <b>Câu {k.thu_tu}</b> · {dapAn ? <>Đáp án: <b className="text-[#1E8A52]"><MathText>{dapAn}</MathText></b></> : <span className="text-[#63709A]">chưa có đáp số — xem lời giải</span>}
            <details className="mt-0.5">
              <summary className="cursor-pointer text-[11.5px] font-semibold text-[#2F73F6]">Xem đề{k.loi_giai ? ' + lời giải' : ''}</summary>
              <div className="mt-1 rounded-lg bg-white/80 px-2 py-1.5 text-[12px]">
                {k.noi_dung && <div><MathText>{k.noi_dung}</MathText></div>}
                {k.anh_de && <img src={k.anh_de} alt="hình của câu" className="mt-1 max-h-[200px] max-w-full rounded border border-slate-200 bg-white" />}
                {(k.lua_chon ?? []).length > 0 && <div className="mt-1">{(k.lua_chon ?? []).map((lc, i) => <div key={i}><b>{'ABCDEF'[i]}.</b> <MathText>{lc}</MathText></div>)}</div>}
                {k.loi_giai && <div className="mt-1 border-t border-dashed border-[#D8DEEC] pt-1"><b>Lời giải:</b> <MathText className="lg-dong">{k.loi_giai}</MathText></div>}
              </div>
            </details>
          </div>
        )
      })}
    </div>
  )
}

const MAU: Record<string, string> = { D: 'bg-[#1E8A52] text-white', C: 'bg-[#C27A00] text-white', S: 'bg-[#C0355A] text-white' }

// chiBuoi: nhúng trong màn ca ERP (Thùy 12/11 "làm ra giấy nên kết quả phải là DCS") — chỉ thẻ của buổi đó, không tiêu đề
export default function SauGioNhapTA({ onBack, onDoi, chiBuoi }: { onBack: () => void; onDoi: () => void; chiBuoi?: string }) {
  const [ds0, setDs] = useState<EmNhapSauGio[] | null>(NHO.ds)
  const ds = ds0 && chiBuoi ? ds0.filter((x) => x.buoi_id === chiBuoi) : ds0
  const [loi, setLoi] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [hoiNop, setHoiNop] = useState<string | null>(null)
  const [xemDa, setXemDa] = useState<Record<string, boolean>>({})   // buoi_id → đang mở đáp án
  const [sua, setSua] = useState<string | null>(null)               // buoi_id đang mở khoá sửa sau nộp
  const homNay = homNayVN()
  const vaDs = (f: (x: EmNhapSauGio[]) => EmNhapSauGio[]) => setDs((cu) => { const moi = cu ? f(cu) : cu; NHO.ds = moi; return moi })
  // nền: giữ list cũ tới khi có list mới
  const tai = () => taNhapDs().then((r) => { NHO.ds = r; setDs(r); setLoi(null) }).catch((e) => setLoi(e?.message ?? String(e)))
  useEffect(() => { tai() }, [])
  // Ghi chú cho Trang (Thùy 21/11): TA KHÔNG điểm danh — chỉ ghi em có đến không; Trang tích / sửa dựa trên ghi chú. Lưu khi rời ô.
  const [note, setNote] = useState<Record<string, string>>({})
  const [noteLuu, setNoteLuu] = useState<Record<string, string>>({})   // bản đã lưu (để biết có đổi không)
  const idsKey = (ds ?? []).map((x) => x.buoi_id).join(',')
  useEffect(() => {
    if (!idsKey) return
    ghiChuTaSauGio(idsKey.split(',')).then((r) => {
      const m: Record<string, string> = {}; for (const k of Object.keys(r)) m[k] = r[k].noi_dung
      setNoteLuu(m); setNote((cu) => ({ ...m, ...cu }))
    }).catch(() => {})
  }, [idsKey])
  async function luuNote(buoiId: string) {
    const v = (note[buoiId] ?? '').trim()
    if (v === (noteLuu[buoiId] ?? '')) return
    try { await taGhiChuSauGio(buoiId, v); setNoteLuu((m) => ({ ...m, [buoiId]: v })); setLoi(null) }
    catch (err: any) { setLoi(err?.message ?? String(err)) }
  }

  async function chon(e: EmNhapSauGio, cauId: string, kq: 'D' | 'C' | 'S') {
    const cu = e.caus.find((k) => k.id === cauId)?.kq ?? null
    if (e.da_nop && cu === kq) return   // sau nộp không xoá ô — chỉ đổi sang Đ/C/S khác
    const moi = cu === kq ? null : kq
    vaDs((l) => l.map((x) => x.buoi_id === e.buoi_id ? { ...x, caus: x.caus.map((k) => k.id === cauId ? { ...k, kq: moi } : k) } : x))
    try { await nhapDcs(cauId, moi) }
    catch (err: any) { setLoi(err?.message ?? String(err)); vaDs((l) => l.map((x) => x.buoi_id === e.buoi_id ? { ...x, caus: x.caus.map((k) => k.id === cauId ? { ...k, kq: cu } : k) } : x)) }
  }
  // Phiếu LUYỆN (Thùy 17/12): lưu từng ô như test, không có nộp ⇒ bấm lại ô đang chọn luôn xoá được
  async function chonLuyen(e: EmNhapSauGio, phieuId: string, cauId: string, kq: 'D' | 'C' | 'S') {
    const cu = e.luyen.find((p) => p.bai_test_id === phieuId)?.caus.find((k) => k.id === cauId)?.kq ?? null
    const moi = cu === kq ? null : kq
    const vaO = (v: 'D' | 'C' | 'S' | null) => vaDs((l) => l.map((x) => x.buoi_id !== e.buoi_id ? x : {
      ...x, luyen: x.luyen.map((p) => p.bai_test_id !== phieuId ? p : { ...p, caus: p.caus.map((k) => k.id === cauId ? { ...k, kq: v } : k) }) }))
    vaO(moi)
    try { await nhapDcs(cauId, moi) }
    catch (err: any) { setLoi(err?.message ?? String(err)); vaO(cu) }
  }
  async function nop(e: EmNhapSauGio) {
    if (!e.bai_test_id) return
    setBusy(e.buoi_id); setLoi(null)
    try { await nopTestGiay(e.bai_test_id); vaDs((l) => l.map((x) => x.buoi_id === e.buoi_id ? { ...x, da_nop: true, xong: true } : x)); setHoiNop(null); onDoi() }
    catch (err: any) { setLoi(err?.message ?? String(err)) } finally { setBusy(null) }
  }

  const choNhap = (ds ?? []).filter((x) => x.bai_test_id && !x.da_nop)
  const luoiDcs = (caus: CauDcs[], khoa: boolean, onChon: (cauId: string, v: 'D' | 'C' | 'S') => void) => (
    <div className="grid gap-1.5 [grid-template-columns:repeat(auto-fill,minmax(150px,1fr))]">
      {caus.map((k) => (
        <div key={k.id} className="flex items-center gap-1.5 rounded-xl bg-[#F4F6FB] px-2 py-1.5">
          <span className="w-12 shrink-0 text-[12px] font-bold text-[#16224D]">Câu {k.thu_tu}</span>
          {(['D', 'C', 'S'] as const).map((v) => (
            <button key={v} disabled={khoa} onClick={() => onChon(k.id, v)}
              className={`h-8 w-8 rounded-full text-[13px] font-extrabold transition disabled:opacity-60 ${k.kq === v ? MAU[v] : 'bg-white text-[#63709A] ring-1 ring-[#D8DEEC]'}`}>{v === 'D' ? 'Đ' : v}</button>
          ))}
        </div>
      ))}
    </div>
  )
  return (
    <div>
      {!chiBuoi && <BKTabHeader onBack={onBack} icon="/bk-ui/pr_et.png" title="Bổ trợ sau giờ"
        sub={ds === null ? 'Đang tải…' : choNhap.length ? `${choNhap.length} em chờ nhập kết quả` : 'Không còn em nào chờ nhập ✓'} />}
      <div className="mx-auto flex max-w-[1000px] flex-col gap-2 px-2 pb-6">
        {loi && <p className="rounded-xl bg-[#FFE3EA] px-3 py-2 text-[12.5px] font-semibold text-[#C0355A]">{loi}</p>}
        <p className="px-1 text-[11.5px] text-[#63709A]">Bấm <b className="text-[#1E8A52]">Đ</b> đúng · <b className="text-[#C27A00]">C</b> chưa trọn · <b className="text-[#C0355A]">S</b> sai cho từng câu (bấm lại để xoá) — cả ✏️ phiếu luyện (lưu ngay, không cần nộp) lẫn 📝 bài test. Bấm <b>👁 Xem đáp án</b> để đối chiếu. Đủ thì bấm <b>Xong</b> — nộp nhầm vẫn <b>✏️ Sửa kết quả</b> được trong 7 ngày. TA không điểm danh: em nào không có bài nộp thì hệ thống tự ghi vắng, Trang sửa dựa trên <b>ghi chú</b> của TA.</p>
        {ds !== null && ds.length === 0 && <p className="rounded-[20px] bg-white/80 px-3 py-3 text-[13px] text-[#63709A]">Chưa có phiếu luyện / bài test sau giờ nào — giáo viên in xong thì em hiện ở đây.</p>}
        {(ds ?? []).map((e) => {
          const daNhap = e.caus.filter((k) => k.kq).length
          return (
            <div key={e.buoi_id} className={`rounded-[20px] p-3 ${e.da_nop ? 'bg-[#E4F8EC]' : 'bg-white/90'}`}>
              <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[15px] font-extrabold text-[#16224D]">{e.ho_ten}</span><MaHS ma={e.ma_hs} />
                <span className="text-[12px] text-[#63709A]">{e.ten_lop} · {e.ngay === homNay ? 'hôm nay' : `${thuCuaNgay(e.ngay)} ${ddmmVN(e.ngay)}`}</span>
                <span className="ml-auto text-[12px] font-bold text-[#63709A]">{!e.bai_test_id ? 'chưa in bài test' : e.da_nop ? '✓ Đã xong' : `test ${daNhap}/${e.caus.length} câu`}</span>
              </div>
              {/* Phiếu LUYỆN (Thùy 17/12) — nhập Đ/C/S, lưu từng ô, không nộp; không tính mastery */}
              {e.luyen.map((p, i) => {
                const nhapL = p.caus.filter((k) => k.kq).length
                return (
                  <div key={p.bai_test_id} className="mb-2 rounded-2xl bg-[#EEF3FF]/70 p-2">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2 px-1">
                      <span className="text-[12.5px] font-extrabold text-[#2F73F6]">✏️ Phiếu luyện {e.luyen.length > 1 ? i + 1 : ''}</span>
                      <span className="text-[11.5px] text-[#63709A]">{nhapL}/{p.caus.length} câu đã nhập · không cần nộp</span>
                      <button onClick={() => setXemDa((m) => ({ ...m, [p.bai_test_id]: !m[p.bai_test_id] }))} className="ml-auto rounded-lg bg-white px-2 py-1 text-[11.5px] font-bold text-[#2F73F6] ring-1 ring-[#D8DEEC]">{xemDa[p.bai_test_id] ? 'Ẩn đáp án' : '👁 Đáp án'}</button>
                    </div>
                    {luoiDcs(p.caus, false, (cauId, v) => chonLuyen(e, p.bai_test_id, cauId, v))}
                    {xemDa[p.bai_test_id] && <DapAnTest baiTestId={p.bai_test_id} />}
                  </div>
                )
              })}
              {e.bai_test_id && <>
              {e.luyen.length > 0 && <p className="mb-1.5 px-1 text-[12.5px] font-extrabold text-[#C27A00]">📝 Bài test</p>}
              {luoiDcs(e.caus, e.da_nop && sua !== e.buoi_id, (cauId, v) => chon(e, cauId, v))}
              <div className="mt-2 flex flex-wrap gap-2">
                <button onClick={() => setXemDa((m) => ({ ...m, [e.buoi_id]: !m[e.buoi_id] }))} className="rounded-xl bg-white px-3 py-1.5 text-[12.5px] font-bold text-[#2F73F6] ring-1 ring-[#D8DEEC]">{xemDa[e.buoi_id] ? 'Ẩn đáp án' : '👁 Xem đáp án'}</button>
                {e.da_nop && <button onClick={() => setSua((v) => v === e.buoi_id ? null : e.buoi_id)} className={`rounded-xl px-3 py-1.5 text-[12.5px] font-bold ${sua === e.buoi_id ? 'bg-[#1E8A52] text-white' : 'bg-white text-[#C27A00] ring-1 ring-[#E8D3A0]'}`}>{sua === e.buoi_id ? '✓ Xong sửa' : '✏️ Sửa kết quả'}</button>}
              </div>
              {sua === e.buoi_id && e.da_nop && <p className="mt-1 text-[11.5px] text-[#C27A00]">Đang sửa: bấm Đ / C / S khác để đổi (lưu ngay). Không xoá ô được vì bài đã nộp.</p>}
              {xemDa[e.buoi_id] && <DapAnTest baiTestId={e.bai_test_id} />}
              </>}
              {!e.da_nop && (
                <input value={note[e.buoi_id] ?? ''} maxLength={500} onChange={(ev) => setNote((m) => ({ ...m, [e.buoi_id]: ev.target.value }))} onBlur={() => luuNote(e.buoi_id)}
                  placeholder="Ghi chú cho Trang (vd: em không đến · đến muộn · bố mẹ báo nghỉ)"
                  className="mt-2 w-full rounded-xl bg-[#F4F6FB] px-3 py-2 text-[12.5px] text-[#16224D] outline-none ring-1 ring-[#D8DEEC] placeholder:text-[#9AA4C4] focus:ring-[#2F73F6]" />
              )}
              {e.bai_test_id && !e.da_nop && (hoiNop === e.buoi_id ? (
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px]">
                  <span className="text-[#C27A00]">{daNhap < e.caus.length ? `Còn ${e.caus.length - daNhap} câu chưa nhập — tính SAI. ` : ''}Nộp rồi vẫn sửa được trong 7 ngày (✏️ Sửa kết quả).</span>
                  <button disabled={busy === e.buoi_id} onClick={() => nop(e)} className="rounded-xl bg-[#1E8A52] px-4 py-1.5 font-bold text-white disabled:opacity-50">{busy === e.buoi_id ? '…' : 'Nộp'}</button>
                  <button onClick={() => setHoiNop(null)} className="px-2 text-[#63709A]">Thôi</button>
                </div>
              ) : (
                <button disabled={daNhap === 0} onClick={() => setHoiNop(e.buoi_id)} className="mt-2 w-full rounded-xl bg-[#2F73F6] py-2 text-[13.5px] font-bold text-white disabled:opacity-40">Xong · nộp kết quả</button>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
