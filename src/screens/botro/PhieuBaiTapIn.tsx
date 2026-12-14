// PHIẾU GIẤY BÀI TẬP BỔ TRỢ (Thùy 14/12, spec-luyen-de.md §6.5; mig 202612141921 fn_bt_phieu_in).
// Thùy: "bài tập bổ trợ chủ yếu là giao điện thoại, in giấy là option hỗ trợ học sinh" · "làm giấy thì ko tính nhập DCS, vì cái này là phát về nhà".
//   ⇒ phiếu này KHÔNG có đường nhập kết quả. Mỗi em một phiếu (sang trang giữa các em): các nhóm → các dạng → mỗi dạng một lô 3 câu.
//   Câu do DB chọn: còn lô chưa làm thì in đúng lô đó (in lại ra y phiếu cũ), nhóm đang treo trên app thì đó cũng là lô em gặp khi bấm Luyện.
//   Số "Câu n" chỉ là số hiển thị đếm lúc in — không lưu, không dùng làm khoá.
// Khuôn trang in theo phiếu ca bổ trợ (ta/PhieuGiayYeuTA.tsx): trang in nằm thẳng dưới <body> (createPortal), ẩn phần còn lại bằng display:none.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { MathText, TenCT } from '../kho/ui'
import { inPhieuBaiTap, type PhieuBaiTap, type PhieuEm } from '../../lib/baiTapBoTro'
import { ddmmVN, thuCuaNgay } from '../../lib/tuan'

const CHU = ['A', 'B', 'C', 'D', 'E', 'F']
// đáp án của câu trả lời ngắn có thể chứa công thức ($…$) ⇒ hiện bằng TenCT, không in chuỗi thô
const dapAn = (k: unknown) => (k == null ? '' : typeof k === 'string' ? k : JSON.stringify(k))
const CSS_IN = `@media print { body > *:not(.bk-print) { display: none !important; } .bk-print { position: static !important; inset: auto !important; width: 100% !important; height: auto !important; overflow: visible !important; } .bk-no-print { display: none !important; } .bk-page-break { break-before: page; } .bk-cau { break-inside: avoid; } }`

export default function PhieuBaiTapIn({ nhom, onDong }: { nhom: string[]; onDong: () => void }) {
  const [d, setD] = useState<PhieuBaiTap | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [kemDapAn, setKemDapAn] = useState(true)
  const khoa = nhom.join(',')
  useEffect(() => {
    let song = true
    setD(null); setLoi(null)
    inPhieuBaiTap(nhom).then((x) => { if (song) setD(x) }).catch((e) => { if (song) setLoi(e?.message ?? String(e)) })
    return () => { song = false }
  }, [khoa])   // eslint-disable-line react-hooks/exhaustive-deps

  const thieu = (d?.phieu ?? []).flatMap((p) => p.nhom.flatMap((n) => n.dang.filter((x) => !x.caus.length).map((x) => `${p.hs.ho_ten} — ${x.ten}`)))
  return createPortal(
    <div className="bk-print fixed inset-0 z-[400] overflow-auto bg-white">
      <style>{CSS_IN}</style>
      <div className="bk-no-print sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[13px] font-semibold text-slate-700">
            Xem trước phiếu bài tập bổ trợ{d ? ` — ${d.phieu.length === 1 ? d.phieu[0].hs.ho_ten : `${d.phieu.length} em`}` : ''}
          </span>
          <label className="flex cursor-pointer items-center gap-1.5 text-[13px] text-slate-600">
            <input type="checkbox" checked={kemDapAn} onChange={(e) => setKemDapAn(e.target.checked)} className="h-4 w-4 accent-indigo-600" />
            Kèm trang đáp án + lời giải
          </label>
          <span className="text-[12px] text-slate-400">Phiếu phát về nhà — không thu lại, không nhập Đúng / Sai.</span>
          <button onClick={() => window.print()} disabled={!d || d.phieu.length === 0} className="ml-auto rounded-lg bg-indigo-600 px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-indigo-700 disabled:opacity-40">🖨 In</button>
          <button onClick={onDong} className="rounded-lg border border-slate-200 px-3 py-1.5 text-[13px] text-slate-600 hover:bg-slate-50">Đóng</button>
        </div>
        {d && d.bo_qua.length > 0 && <p className="mt-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-[12.5px] text-amber-800">Không in: {d.bo_qua.map((b) => `${b.ten} (${b.ly_do})`).join(' · ')}</p>}
        {thieu.length > 0 && <p className="mt-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-[12.5px] text-amber-800">Dạng chưa có câu trong kho nên để trống: {thieu.join(' · ')}</p>}
      </div>
      {loi ? <p className="bk-no-print m-6 rounded-xl bg-rose-50 px-4 py-3 text-[13px] text-rose-700">Không lấy được phiếu: {loi}</p>
        : !d ? <p className="bk-no-print m-6 text-[13px] text-slate-400">Đang lấy câu cho phiếu…</p>
        : d.phieu.length === 0 ? <p className="bk-no-print m-6 text-[13px] text-slate-400">Không có nhóm nào in được.</p>
        : d.phieu.map((p, i) => <div key={`${p.hs.id}|${p.mon}`} className={i > 0 ? 'bk-page-break' : ''}><PhieuEmBody p={p} ngay={d.ngay} kemDapAn={kemDapAn} /></div>)}
    </div>,
    document.body,
  )
}

function PhieuEmBody({ p, ngay, kemDapAn }: { p: PhieuEm; ngay: string; kemDapAn: boolean }) {
  // số câu hiển thị: đếm liền qua các nhóm / dạng của phiếu
  let so = 0
  const nhom = p.nhom.map((n) => ({ ...n, dang: n.dang.map((x) => ({ ...x, caus: x.caus.map((k) => ({ ...k, so: ++so })) })) }))
  const tatCa = nhom.flatMap((n) => n.dang.flatMap((x) => x.caus))
  const coApp = p.nhom.some((n) => !n.giay)
  return (
    <div className="mx-auto max-w-[800px] px-8 py-6 text-[14px] leading-relaxed text-slate-900">
      <div className="mb-4 border-b-2 border-slate-800 pb-2">
        <div className="flex items-baseline justify-between gap-3">
          <h1 className="text-[18px] font-bold">BK ACADEMY — PHIẾU BÀI TẬP BỔ TRỢ · {p.mon}</h1>
          <span className="shrink-0 text-[12px]">{thuCuaNgay(ngay)} {ddmmVN(ngay)}</span>
        </div>
        <div className="mt-1 flex justify-between gap-3 text-[13px]">
          <span>Họ tên: <b>{p.hs.ho_ten}</b>{p.hs.ma_hs ? ` (${p.hs.ma_hs})` : ''}{p.ten_lop ? ` · Lớp ${p.ten_lop}` : ''}</span>
          <span className="shrink-0">{tatCa.length} câu</span>
        </div>
        <p className="mt-1 text-[12px] italic">
          Bài thầy cô giao thêm để em luyện ở nhà. Câu trắc nghiệm: khoanh một đáp án; câu còn lại: ghi đáp số hoặc trình bày lời giải.
          {coApp ? ' Các câu này cũng có trên app của em (ô Bài tập bổ trợ) — làm trên app thì máy chấm và có lời giải ngay; nhóm chỉ xong khi em làm bài Test trên app.' : ''}
        </p>
      </div>
      {nhom.map((n) => (
        <div key={n.id} className="mb-5">
          <h2 className="mb-2 border-b border-slate-400 pb-1 text-[15px] font-bold">Nhóm: <TenCT ten={n.ten} />{n.cha ? <span className="ml-2 text-[12px] font-normal text-slate-600">({n.cha})</span> : null}</h2>
          {n.dang.length === 0 && <p className="text-[13px] italic text-slate-500">Nhóm này chưa có dạng nào.</p>}
          {n.dang.map((x) => (
            <div key={x.ma_dang} className="mb-4">
              <h3 className="mb-2 rounded bg-slate-100 px-2 py-1 text-[13.5px] font-bold">Dạng: <TenCT ten={x.ten} /></h3>
              {x.caus.length === 0 && <p className="pl-2 text-[13px] italic text-slate-500">Dạng này chưa có câu trong kho.</p>}
              {x.caus.map((k) => (
                <div key={k.id} className="bk-cau mb-3">
                  <div><b>Câu {k.so}.</b> <MathText>{k.noi_dung}</MathText></div>
                  {k.anh_de && <img src={k.anh_de} alt="" className="my-1 max-h-[260px] max-w-full" />}
                  <div className="mt-1 grid grid-cols-2 gap-x-6 gap-y-1 pl-4">
                    {(k.lua_chon ?? []).map((lc, i) => <div key={i}><b>{CHU[i]}.</b> <MathText>{lc}</MathText></div>)}
                  </div>
                  {!(k.lua_chon ?? []).length && (k.la_hinh_mh
                    ? <div className="mt-2 pl-4 text-slate-500">Trình bày lời giải:{Array.from({ length: 6 }).map((_, i) => <div key={i} className="mt-3 border-b border-dotted border-slate-400" />)}</div>
                    : <div className="mt-2 pl-4">Đáp số: ...............................................</div>)}
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
      {kemDapAn && tatCa.length > 0 && (
        <div className="bk-page-break pt-4">
          <h2 className="mb-2 border-b border-slate-400 pb-1 text-[15px] font-bold">ĐÁP ÁN VÀ LỜI GIẢI — {p.hs.ho_ten} · {p.mon} · {ddmmVN(ngay)}</h2>
          <p className="mb-2 text-[12px] italic text-slate-600">Em làm xong rồi mới dò. Câu nào sai, đọc lời giải rồi làm lại.</p>
          <div className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">{tatCa.map((k) => <span key={k.id}>{k.so}. <b><TenCT ten={dapAn(k.dap_an_key)} fallback="—" /></b></span>)}</div>
          {tatCa.filter((k) => k.loi_giai).map((k) => (
            <div key={k.id} className="bk-cau mb-2 text-[12.5px]"><b>Câu {k.so}:</b> <MathText className="lg-dong">{k.loi_giai}</MathText></div>
          ))}
        </div>
      )}
    </div>
  )
}
