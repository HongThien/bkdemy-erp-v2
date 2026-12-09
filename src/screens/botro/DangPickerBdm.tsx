// Bộ chọn MỤC TIÊU đợt đuổi theo BẢN ĐỒ MỚI 4 tầng (Thùy 26/10 "bổ trợ đuổi, học từ đầu chuyển đi").
// Danh sách + thứ tự do DB trả (fn_duoi_dang_chon, xếp theo thu_tu chủ đề → chuyên đề → nhóm → dạng bài); ở đây chỉ nhóm để hiển thị.
// Khác DangPicker cũ: mã đã chọn mà KHÔNG có trong bản đồ mới (dạng bản đồ cũ chưa quy được — mig 202610261821) được GIỮ, hiện riêng
// để người chọn tự bỏ; không âm thầm rụng khi bấm "Dùng".
// 01/12 (Thùy "bổ trợ đuổi chưa chọn được bản đồ hình"): bản đồ mới chỉ gồm Đại + Hình giải tích; bài học HÌNH · HỌC là nhánh RIÊNG
// ngoài bản đồ mới (registry `nhanhNgoaiBdm` = luật DB `_kho_ds_nhanh_khoi`) ⇒ thêm thẻ chuyển bản đồ ngay trong popup, chọn chung MỘT
// danh sách. Phía sau đã nhận sẵn mã bài Hình: fn_duoi_tien_trinh xếp vào "học + chấm trên giấy", fn_duoi_giay_sinh in phiếu từ kho Hình.
// 01/12 chiều (Thùy "thêm cả mô hình"): thêm thẻ HÌNH · LUYỆN — mô hình gốc `MH.nnn` (nhánh DB 'hinh_mo_hinh', spec-bo-tro §7.5a), cũng
// học + chấm trên giấy. Danh sách thẻ ngoài bản đồ mới lấy từ registry `banDoGiayNgoaiBdm` (không gõ tên nhánh ở màn).
import { useEffect, useMemo, useState } from 'react'
import { getSoCauGiayDuoi, type DangChonDuoi } from '../../lib/botro_duoi'
import type { MapRow } from '../../lib/kho/api'
import { banDoGiayNgoaiBdm, NHANH_BDM } from '../../lib/tailieu'
import { TenCT } from '../kho/ui'

type Nhom = { ma: string; ten: string; dangs: DangChonDuoi[] }
type ChuyenDe = { ma: string; ten: string; nhoms: Nhom[] }
type ChuDe = { ma: string; ten: string; chuyenDes: ChuyenDe[] }

const MAU_MUC = ['bg-emerald-500', 'bg-lime-500', 'bg-amber-500', 'bg-orange-500', 'bg-rose-500']

export default function DangPickerBdm({ khoi, mon, dangs, selected, tenCu, onClose, onConfirm }: {
  khoi: string; mon: string; dangs: DangChonDuoi[]; selected: string[]; tenCu: Record<string, string>
  onClose: () => void; onConfirm: (maDangs: string[]) => void
}) {
  const [sel, setSel] = useState<Set<string>>(new Set(selected))
  const [tim, setTim] = useState('')
  // Bản đồ ngoài bản đồ mới (Hình · Học, Hình · Luyện): nạp ngay lúc mở — cần biết mã nào thuộc Hình để KHÔNG xếp nhầm vào khung "dạng bản đồ cũ".
  const nhanhThem = useMemo(() => banDoGiayNgoaiBdm(mon), [mon])
  const [tab, setTab] = useState<string>(NHANH_BDM.ma)
  const [them, setThem] = useState<Record<string, MapRow[]> | null>(null)   // null = đang tải
  const [loiThem, setLoiThem] = useState<Record<string, string>>({})        // lỗi theo TỪNG thẻ — một bản đồ hỏng không kéo thẻ kia
  useEffect(() => {
    let alive = true
    if (nhanhThem.length === 0) { setThem({}); return }
    setThem(null); setLoiThem({})
    Promise.allSettled(nhanhThem.map((n) => n.listMap(khoi))).then((ds) => {
      if (!alive) return
      setThem(Object.fromEntries(nhanhThem.map((n, i) => { const d = ds[i]; return [n.ma, d.status === 'fulfilled' ? d.value : []] })))
      setLoiThem(Object.fromEntries(nhanhThem.flatMap((n, i) => { const d = ds[i]; return d.status === 'rejected' ? [[n.ma, d.reason?.message ?? String(d.reason)]] : [] })))
    })
    return () => { alive = false }
  }, [khoi, nhanhThem])
  // Số câu / bài IN ĐƯỢC của từng mục ở các thẻ giấy (Thùy 01/12 "Có, thêm đi") — MỘT lượt gọi cho mọi thẻ, đếm ở DB cùng điều kiện
  // lúc TA in phiếu. null = chưa có số (đang tải / lỗi) ⇒ không hiện nhãn, KHÔNG coi là 0.
  const [soIn, setSoIn] = useState<Record<string, number> | null>(null)
  useEffect(() => {
    let alive = true
    setSoIn(null)
    if (nhanhThem.length === 0) return
    getSoCauGiayDuoi(mon, khoi, nhanhThem.map((n) => n.ma)).then((d) => { if (alive) setSoIn(d) }).catch(() => {})
    return () => { alive = false }
  }, [khoi, mon, nhanhThem])
  const bdTab = nhanhThem.find((n) => n.ma === tab)   // thẻ ngoài bản đồ mới đang mở (undefined = đang ở Bản đồ mới)
  // Thẻ nào tải lỗi thì CHƯA biết mã nào thuộc nó ⇒ không dám gọi mã lạ là "dạng bản đồ cũ" (tránh người chọn bỏ nhầm).
  const coLoiThem = Object.keys(loiThem).length > 0
  const coTrong = useMemo(() => new Set([...dangs.map((d) => d.ma_dang), ...Object.values(them ?? {}).flat().map((r) => r.leafMa)]), [dangs, them])
  const ngoai = them === null || coLoiThem ? [] : selected.filter((m) => !coTrong.has(m))   // mã cũ đang có trong đợt, không thuộc bản đồ nào đang hiện
  const baiThem = useMemo(() => {   // bài của thẻ nhánh đang mở, gom theo tầng 1, giữ thứ tự bản đồ
    const t = tim.trim().toLowerCase()
    const out: { ma: string; ten: string; bais: MapRow[] }[] = []
    for (const r of them?.[tab] ?? []) {
      if (t && !`${r.leafTen} ${r.t2Ten} ${r.t1Ten} ${r.leafMa}`.toLowerCase().includes(t)) continue
      let g = out[out.length - 1]
      if (!g || g.ma !== r.t1Ma) { g = { ma: r.t1Ma, ten: r.t1Ten, bais: [] }; out.push(g) }
      g.bais.push(r)
    }
    return out
  }, [them, tab, tim])
  const soChon = (ma: string) => (ma === NHANH_BDM.ma ? dangs.map((d) => d.ma_dang) : (them?.[ma] ?? []).map((r) => r.leafMa)).filter((m) => sel.has(m)).length
  const cay = useMemo(() => {
    const t = tim.trim().toLowerCase()
    const out: ChuDe[] = []
    for (const d of dangs) {
      if (t && !`${d.ten_dang} ${d.ten_nhom} ${d.ten_chuyen_de ?? ''} ${d.ten_chu_de}`.toLowerCase().includes(t)) continue
      let cd = out[out.length - 1]
      if (!cd || cd.ma !== d.ma_chu_de) { cd = { ma: d.ma_chu_de, ten: d.ten_chu_de, chuyenDes: [] }; out.push(cd) }
      const maCde = d.ma_chuyen_de ?? '_'
      let cde = cd.chuyenDes[cd.chuyenDes.length - 1]
      if (!cde || cde.ma !== maCde) { cde = { ma: maCde, ten: d.ten_chuyen_de ?? '', nhoms: [] }; cd.chuyenDes.push(cde) }
      let n = cde.nhoms[cde.nhoms.length - 1]
      if (!n || n.ma !== d.ma_nhom) { n = { ma: d.ma_nhom, ten: d.ten_nhom, dangs: [] }; cde.nhoms.push(n) }
      n.dangs.push(d)
    }
    return out
  }, [dangs, tim])
  const toggle = (ma: string) => setSel((s) => { const n = new Set(s); n.has(ma) ? n.delete(ma) : n.add(ma); return n })
  const toggleNhieu = (mas: string[], on: boolean) => setSel((s) => { const n = new Set(s); mas.forEach((m) => (on ? n.add(m) : n.delete(m))); return n })
  return (
    <div className="fixed inset-0 z-[70] bg-slate-900/50 backdrop-blur-sm" onClick={onClose}>
      <div className="absolute inset-x-[14%] inset-y-10 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-3">
          <h3 className="shrink-0 text-base font-semibold text-slate-900">Chọn dạng bài cần đuổi · Khối {khoi}</h3>
          {nhanhThem.length === 0 ? <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-600">{NHANH_BDM.ten}</span> : (
            <div className="flex shrink-0 gap-0.5 rounded-lg bg-slate-100 p-0.5" title="Chọn bản đồ kiến thức để lấy dạng — đã chọn ở bản đồ nào vẫn giữ khi chuyển thẻ">
              {[{ ma: NHANH_BDM.ma as string, ten: NHANH_BDM.ten }, ...nhanhThem.map((n) => ({ ma: n.ma, ten: n.ten }))].map((o) => (
                <button key={o.ma} onClick={() => setTab(o.ma)}
                  className={`whitespace-nowrap rounded-md px-3 py-1 text-[13px] font-medium transition ${tab === o.ma ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                  {o.ten}{soChon(o.ma) > 0 && <span className="ml-1 rounded-full bg-indigo-100 px-1.5 text-[11px] font-semibold text-indigo-600">{soChon(o.ma)}</span>}
                </button>
              ))}
            </div>
          )}
          <span className="shrink-0 text-[13px] text-slate-400">đã chọn <b className="text-indigo-600">{sel.size}</b></span>
          <input value={tim} onChange={(e) => setTim(e.target.value)} placeholder={bdTab ? `Tìm tên ${bdTab.donVi}…` : 'Tìm tên dạng / nhóm…'}
            className="ml-auto w-56 min-w-0 shrink rounded-md border border-slate-200 px-2.5 py-1 text-[13px] outline-none focus:border-indigo-400" />
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto p-5">
          {ngoai.length > 0 && (
            <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50/60 p-2">
              <div className="mb-1 text-[12px] font-semibold text-amber-800">Dạng bản đồ cũ đang có trong đợt (chưa quy được sang dạng bài mới — giữ nếu không bỏ chọn)</div>
              <div className="grid grid-cols-2 gap-1">
                {ngoai.map((m) => (
                  <label key={m} className={`flex cursor-pointer items-start gap-2 rounded-md border px-2.5 py-1.5 ${sel.has(m) ? 'border-amber-300 bg-white' : 'border-slate-100'}`}>
                    <input type="checkbox" checked={sel.has(m)} onChange={() => toggle(m)} className="mt-0.5" />
                    <span className="min-w-0 flex-1 text-[13px] text-slate-700"><TenCT ten={tenCu[m] ?? m} /></span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-400">{m}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          {bdTab ? (
            <>
              <p className="mb-3 rounded-lg bg-sky-50 px-3 py-2 text-[12px] text-sky-800">📄 {bdTab.ten}: em <b>học và chấm trên giấy</b> với TA trong ca đuổi ({bdTab.ghiChu}) — không có lộ trình tự học trên app. Số bên phải = số {bdTab.donViKho} in được; <b>chưa in được</b> thì TA chưa in được phiếu cho {bdTab.donVi} đó.</p>
              {loiThem[tab] ? <p className="text-sm text-rose-600">Không tải được bản đồ: {loiThem[tab]}</p>
                : them === null ? <p className="text-sm text-slate-400">Đang tải…</p>
                : (them[tab] ?? []).length === 0 ? <p className="text-sm text-slate-400">Khối này chưa có {bdTab.donVi} ở bản đồ {bdTab.ten}.</p>
                : baiThem.length === 0 ? <p className="text-sm text-slate-400">Không có {bdTab.donVi} khớp “{tim}”.</p>
                : baiThem.map((g) => (
                  <div key={g.ma} className="mb-4">
                    <div className="mb-1 text-[12px] font-bold uppercase tracking-wide text-slate-500"><TenCT ten={g.ten} /></div>
                    <div className="grid grid-cols-2 gap-1">
                      {g.bais.map((b) => (
                        <label key={b.leafMa} className={`flex cursor-pointer items-start gap-2 rounded-md border px-2.5 py-1.5 ${sel.has(b.leafMa) ? 'border-indigo-300 bg-indigo-50/40' : 'border-slate-100 hover:bg-slate-50'}`}>
                          <input type="checkbox" checked={sel.has(b.leafMa)} onChange={() => toggle(b.leafMa)} className="mt-0.5" />
                          <span className="min-w-0 flex-1 text-[13px] text-slate-700"><TenCT ten={b.leafTen} /></span>
                          {bdTab.hienMa && <span className="shrink-0 font-mono text-[10px] text-slate-400">{b.leafMa}</span>}
                          {soIn && ((soIn[b.leafMa] ?? 0) > 0
                            ? <span className="shrink-0 rounded bg-slate-100 px-1.5 text-[10px] font-medium text-slate-500" title={`${soIn[b.leafMa]} ${bdTab.donViKho} in được phiếu`}>{soIn[b.leafMa]} {bdTab.donViKho}</span>
                            : <span className="shrink-0 rounded bg-amber-100 px-1.5 text-[10px] font-semibold text-amber-700" title={`Kho chưa có ${bdTab.donViKho} nào in được — TA chưa in được phiếu`}>chưa in được</span>)}
                          {b.mucDo != null && <span className={`shrink-0 rounded px-1.5 text-[10px] font-bold text-white ${MAU_MUC[b.mucDo - 1] ?? 'bg-slate-400'}`}>{b.mucDo}</span>}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
            </>
          ) : dangs.length === 0 ? <p className="text-sm text-slate-400">Khối này chưa có dạng bài ở bản đồ mới.</p>
            : cay.length === 0 ? <p className="text-sm text-slate-400">Không có dạng khớp “{tim}”.</p>
            : cay.map((cd) => (
              <div key={cd.ma} className="mb-4">
                <div className="mb-1 text-[12px] font-bold uppercase tracking-wide text-slate-500"><TenCT ten={cd.ten} /></div>
                {cd.chuyenDes.map((cde) => (
                  <div key={cde.ma} className="mb-3 rounded-lg border border-slate-100 p-2">
                    {cde.ten && <div className="mb-1 text-[13px] font-semibold text-sky-700"><TenCT ten={cde.ten} /></div>}
                    {cde.nhoms.map((n) => {
                      const mas = n.dangs.map((d) => d.ma_dang)
                      const allOn = mas.every((m) => sel.has(m))
                      return (
                        <div key={n.ma} className="mb-2">
                          <div className="mb-1 flex items-center gap-2">
                            <span className="text-[12px] font-medium text-slate-600"><TenCT ten={n.ten} /></span>
                            <button onClick={() => toggleNhieu(mas, !allOn)} className="ml-auto rounded px-2 py-0.5 text-[11px] font-medium text-indigo-600 hover:bg-indigo-50">{allOn ? 'Bỏ cả nhóm' : 'Chọn cả nhóm'}</button>
                          </div>
                          <div className="grid grid-cols-2 gap-1">
                            {n.dangs.map((d) => (
                              <label key={d.ma_dang} className={`flex cursor-pointer items-start gap-2 rounded-md border px-2.5 py-1.5 ${sel.has(d.ma_dang) ? 'border-indigo-300 bg-indigo-50/40' : 'border-slate-100 hover:bg-slate-50'}`}>
                                <input type="checkbox" checked={sel.has(d.ma_dang)} onChange={() => toggle(d.ma_dang)} className="mt-0.5" />
                                <span className="min-w-0 flex-1 text-[13px] text-slate-700"><TenCT ten={d.ten_dang} /></span>
                                {d.muc_do != null && <span className={`shrink-0 rounded px-1.5 text-[10px] font-bold text-white ${MAU_MUC[d.muc_do - 1] ?? 'bg-slate-400'}`}>{d.muc_do}</span>}
                              </label>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            ))}
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-200 px-6 py-3">
          <button onClick={onClose} className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">Huỷ</button>
          {/* giữ THỨ TỰ CHỌN như DangPicker (Thùy 07-24): Set giữ thứ tự chèn */}
          <button onClick={() => onConfirm([...sel])} className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500">Dùng {sel.size} dạng</button>
        </div>
      </div>
    </div>
  )
}
