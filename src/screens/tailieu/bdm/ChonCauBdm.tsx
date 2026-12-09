// Popup "✎ Chọn câu" cho 1 phần của giáo trình bản đồ mới (dạng bài / chưa phân / BTVN nhóm).
// Kho = câu kho chuẩn của NHÓM (fn_tl_bdm_cau), chia theo dạng bài; dạng bài đang soạn lên đầu, câu chưa phân dạng bài cuối.
// Câu đã dùng ở phần khác cùng buổi ⇒ khoá (DB cũng chặn lần nữa khi ghi). Thứ tự = thứ tự bấm (giống KhoPicker cũ).
// 2 NGUỒN (Thùy 22/10): 🏫 Kho trên lớp (bài giảng + luyện trên lớp, dai_cau_lop) · 📚 Kho luyện tập — chọn trộn, 1 danh sách.
// ⭐ Thùy 08/11 "cần 1 chỗ chọn dạng — câu hiện theo từng dạng cho đỡ phải kéo nhiều": hàng nút DẠNG (Tất cả · từng dạng bài · chưa phân,
//   kèm số câu theo nguồn + lọc loại đang mở). Mở sẵn dạng đang soạn (uuTien); BTVN nhóm (không uuTien) mở Tất cả. Chỉ lọc HIỂN THỊ —
//   câu đã tick ở dạng khác vẫn giữ trong lựa chọn.
import { useEffect, useState } from 'react'
import { cauCuaNhom, cauLopCuaNhom, dangBaiCuaNhom, type CauKho, type CauLopKho } from '../../../lib/tailieuBdm'
import { fetchCausCuaTaiLieu, type TaiLieuNhanhCtx } from '../../../lib/tailieu'
import { LOAI_CAU, type CauHoi } from '../../../lib/kho/api'
import { CauPreview } from '../../../components/KhoPicker'
import { dauKhoTest, laCauTest, type DauTest } from '../../../lib/kho/khoTest'
import { TenCT } from '../../kho/ui'

const loaiLabel = (v: string) => LOAI_CAU.find((x) => x.value === v)?.label ?? v

export default function ChonCauBdm({ tl, nhomId, uuTien, selected, khoa, macDinh = 'lop', coKhoLop = true, uuTienTest = false, hienTest = false, onClose, onConfirm }: {
  tl: TaiLieuNhanhCtx
  nhomId: string
  uuTien: string | null                     // dạng bài đang soạn (lên đầu); null = cả nhóm
  selected: string[]
  khoa: string[]                            // câu đã dùng ở phần khác cùng buổi
  macDinh?: 'lop' | 'luyen'                 // tab mở đầu (BTVN ⇒ kho luyện); kho trên lớp của nhóm trống thì về kho luyện
  coKhoLop?: boolean                        // false = chỉ kho luyện (ET: bài ĐO — kho trên lớp không đo, không vào mastery)
  uuTienTest?: boolean                      // ET · MT (spec-kho-cau-hoi §16): câu ★ Kho Test lên đầu mỗi dạng, có dấu ★; giáo trình không bật
  hienTest?: boolean                        // giáo trình / BTVN: chỉ HIỆN dấu ★ (câu Kho Test không được gợi ý nhưng chọn tay vẫn được — §16.1), không đổi thứ tự
  onClose: () => void
  onConfirm: (maCaus: string[]) => Promise<void> | void
}) {
  const [kho, setKho] = useState<CauKho[] | null>(null)
  const [lop, setLop] = useState<CauLopKho[] | null>(null)
  const [nguon, setNguon] = useState<'lop' | 'luyen'>(coKhoLop ? macDinh : 'luyen')
  const [dangBai, setDangBai] = useState<{ id: string; ten: string }[]>([])   // dạng bài của nhóm theo bản đồ (đặt tên nhóm câu)
  const [noiDung, setNoiDung] = useState<Map<string, CauHoi>>(new Map())
  const [err, setErr] = useState<string | null>(null)
  const [sel, setSel] = useState<Set<string>>(new Set(selected))
  const [fLoai, setFLoai] = useState<Set<string>>(new Set())
  const [fDang, setFDang] = useState<string>(uuTien ?? '*')   // '*' = tất cả · '' = chưa phân dạng bài · còn lại = id dạng bài
  const [busy, setBusy] = useState(false)
  const [loiGhi, setLoiGhi] = useState<string | null>(null)
  const [dauTest, setDauTest] = useState<Map<string, DauTest>>(new Map())
  const laTest = (ma: string) => laCauTest(dauTest.get(ma))
  // Kho Test lên đầu mỗi dạng (giữ thứ tự DB trong từng nhóm — sort ổn định), chỉ khi uuTienTest
  const truocTest = <T extends { ma_cau: string }>(ds: T[]): T[] => (uuTienTest && dauTest.size ? [...ds].sort((a, b) => Number(laTest(b.ma_cau)) - Number(laTest(a.ma_cau))) : ds)
  const khoaSet = new Set(khoa.filter((m) => !selected.includes(m)))

  useEffect(() => {
    (async () => {
      try {
        const [k, l, ds] = await Promise.all([cauCuaNhom(nhomId), coKhoLop ? cauLopCuaNhom(nhomId) : Promise.resolve([] as CauLopKho[]), dangBaiCuaNhom(nhomId)])
        setKho(k); setLop(l); setDangBai(ds)
        if (!l.length) setNguon('luyen')
        if (uuTienTest || hienTest) dauKhoTest('toan', k.map((x) => x.ma_cau)).then(setDauTest).catch(() => { /* dấu chỉ để xếp + xem — lỗi thì như cũ */ })
        const rows = await fetchCausCuaTaiLieu(tl, [...l.map((x) => x.ma_cau), ...k.map((x) => x.ma_cau)])
        setNoiDung(new Map(rows.map((c) => [c.ma_cau, c])))
      } catch (e: any) { setErr(e.message ?? String(e)) }
    })()
  }, [nhomId]) // eslint-disable-line

  const toggle = (ma: string) => { if (khoaSet.has(ma)) return; setSel((s) => { const n = new Set(s); n.has(ma) ? n.delete(ma) : n.add(ma); return n }) }
  const toggleLoai = (v: string) => setFLoai((s) => { const n = new Set(s); n.has(v) ? n.delete(v) : n.add(v); return n })

  // Nhóm câu theo dạng bài: dạng bài ưu tiên → các dạng bài khác (thứ tự bản đồ) → chưa phân.
  const thuTu: (string | null)[] = [...(uuTien ? [uuTien] : []), ...dangBai.map((d) => d.id).filter((id) => id !== uuTien)]
  for (const c of kho ?? []) if (c.dang_bai_id && !thuTu.includes(c.dang_bai_id)) thuTu.push(c.dang_bai_id)
  thuTu.push(null)
  const loc = (kho ?? []).filter((c) => !fLoai.size || fLoai.has(c.loai_cau))
  const tenDb = (id: string | null) => (id ? dangBai.find((d) => d.id === id)?.ten ?? id : 'Chưa phân dạng bài')
  const nhomCau = nguon === 'luyen'
    ? thuTu.map((id) => ({ id, ten: tenDb(id), caus: truocTest(loc.filter((c) => c.dang_bai_id === id)) })).filter((g) => g.caus.length > 0)
    // kho trên lớp: theo dạng bài, trong dạng: Bài giảng rồi Luyện trên lớp (đúng chuỗi thứ tự của kho)
    : thuTu.filter((id): id is string => !!id).flatMap((id) => (['giang', 'luyen'] as const).map((vai) => ({
        id, vai, ten: `${tenDb(id)} · ${vai === 'giang' ? '🎓 Bài giảng' : '✏️ Luyện trên lớp'}`,
        caus: (lop ?? []).filter((c) => c.dang_bai_id === id && c.vai === vai && (!fLoai.size || fLoai.has(c.loai_cau))).map((c) => ({ ...c, la_goc: true, cum: c.ma_cau })),
      }))).filter((g) => g.caus.length > 0)
  // số câu từng dạng (đúng nguồn + lọc loại đang mở) cho hàng nút Dạng; nhóm hiện = theo dạng đang chọn
  const demDang = new Map<string, number>()
  for (const g of nhomCau) demDang.set(g.id ?? '', (demDang.get(g.id ?? '') ?? 0) + g.caus.length)
  const nutDang = thuTu.map((id) => ({ k: id ?? '', ten: tenDb(id), n: demDang.get(id ?? '') ?? 0 })).filter((x) => x.n > 0 || x.k === fDang)
  const nhomHien = fDang === '*' ? nhomCau : nhomCau.filter((g) => (g.id ?? '') === fDang)
  const soChon = (ds: { ma_cau: string }[] | null) => (ds ?? []).filter((x) => sel.has(x.ma_cau)).length   // đếm câu đang hiện (badge)

  async function xong() {
    setBusy(true); setLoiGhi(null)
    try { await onConfirm([...sel]) } catch (e) { setLoiGhi((e as { message?: string })?.message ?? String(e)) } finally { setBusy(false) }
  }

  return (
    <div className="fixed inset-0 z-[75] bg-slate-900/50 backdrop-blur-sm" onClick={onClose}>
      <div className="absolute inset-x-[8%] inset-y-8 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl max-md:inset-0 max-md:rounded-none max-md:border-0" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-3 max-md:flex-wrap max-md:gap-2 max-md:px-3 max-md:py-2">
          <h3 className="text-base font-semibold text-slate-900">Chọn câu từ kho</h3>
          <span className="text-[13px] text-slate-400">đã chọn <b className="text-indigo-600">{sel.size}</b></span>
          {coKhoLop && <div className="ml-3 flex gap-0.5 rounded-lg bg-slate-100 p-0.5 max-md:order-last max-md:ml-0 max-md:w-full">
            {([['lop', '🏫 Kho trên lớp', lop], ['luyen', '📚 Kho luyện tập', kho]] as const).map(([k, nhan, ds]) => (
              <button key={k} onClick={() => setNguon(k)} className={`rounded-md px-3 py-1 text-[12.5px] font-medium max-md:flex-1 ${nguon === k ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                {nhan} <span className="text-[11px] text-slate-400">{ds ? ds.length : '…'}{soChon(ds) ? ` · chọn ${soChon(ds)}` : ''}</span>
              </button>
            ))}
          </div>}
          <button onClick={onClose} className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 px-6 py-2 max-md:px-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Lọc loại:</span>
          {LOAI_CAU.map((l) => (
            <button key={l.value} onClick={() => toggleLoai(l.value)} className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition ${fLoai.has(l.value) ? 'bg-indigo-600 text-white shadow-sm' : 'border border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-700'}`}>{l.label}</button>
          ))}
          {fLoai.size > 0 && <button onClick={() => setFLoai(new Set())} className="ml-1 text-[12px] font-medium text-slate-400 hover:text-rose-600">Xoá lọc</button>}
        </div>
        {kho && lop && nutDang.length > 0 && (
          <div className="flex max-h-24 flex-wrap items-center gap-1.5 overflow-auto border-b border-slate-100 px-6 py-2 max-md:px-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Dạng:</span>
            {[{ k: '*', ten: 'Tất cả', n: nhomCau.reduce((s, g) => s + g.caus.length, 0) }, ...nutDang].map((d) => (
              <button key={d.k} onClick={() => setFDang(d.k)} title={d.ten}
                className={`inline-flex max-w-[20rem] items-center gap-1 rounded-md px-2.5 py-1 text-[12px] font-medium transition ${fDang === d.k ? 'bg-indigo-600 text-white shadow-sm' : d.k === '' ? 'border border-dashed border-slate-300 text-slate-500 hover:border-indigo-300' : 'border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-700'}`}>
                <span className="min-w-0 truncate">{d.k === uuTien && d.k ? '★ ' : ''}<TenCT ten={d.ten} /></span>
                <span className={`shrink-0 ${fDang === d.k ? 'text-indigo-100' : 'text-slate-400'}`}>{d.n}</span>
              </button>
            ))}
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-auto p-5 max-md:p-2.5">
          {err ? <p className="text-sm text-rose-600">Lỗi: {err}</p>
            : !kho || !lop ? <p className="text-sm text-slate-400">Đang tải kho…</p>
            : nhomCau.length > 0 && nhomHien.length === 0 ? <p className="text-sm text-slate-400">Dạng này chưa có câu ở {nguon === 'lop' ? 'kho trên lớp' : 'kho luyện tập'}{fLoai.size ? ' khớp lọc' : ''} — chọn dạng khác hoặc <button onClick={() => setFDang('*')} className="font-medium text-indigo-600 underline">xem tất cả</button>.</p>
            : nhomCau.length === 0 ? <p className="text-sm text-slate-400">{nguon === 'lop' ? `Nhóm này chưa có câu ở kho trên lớp${fLoai.size ? ' khớp lọc' : ''} — soạn ở Bản đồ mới › dạng bài › 🏫 Kho trên lớp.` : `Nhóm này chưa có câu kho chuẩn${fLoai.size ? ' khớp lọc' : ''}.`}</p>
            : nhomHien.map((g) => (
              <div key={`${g.id ?? '__chua_phan__'}${'vai' in g ? g.vai : ''}`} className="mb-5">
                <div className="mb-1.5 flex items-center gap-2">
                  <span className={`text-[12.5px] font-semibold ${g.id ? 'text-indigo-700' : 'text-slate-400'}`}>{g.id === uuTien && g.id ? '★ ' : ''}<TenCT ten={g.ten} /></span>
                  <span className="text-[11px] text-slate-400">{g.caus.length} câu</span>
                  {uuTienTest && dauTest.size > 0 && (() => { const n = g.caus.filter((x) => laTest(x.ma_cau)).length   // đếm câu đang hiện (badge)
                    return <span className={`rounded-full px-2 text-[11px] font-semibold ${n ? 'border border-amber-200 bg-amber-50 text-amber-700' : 'text-slate-400'}`}>{n ? `★ ${n} Kho Test` : 'chưa có bài Kho Test'}</span> })()}
                </div>
                <div className="space-y-1">
                  {g.caus.map((k) => {
                    const c = noiDung.get(k.ma_cau)
                    const bi = khoaSet.has(k.ma_cau)
                    return (
                      <label key={k.ma_cau} title={bi ? 'Câu này đã dùng ở phần khác trong buổi' : undefined}
                        className={`flex flex-col gap-2 rounded-md border px-3 py-2 ${bi ? 'cursor-not-allowed border-slate-100 bg-slate-50 opacity-55' : sel.has(k.ma_cau) ? 'cursor-pointer border-indigo-300 bg-indigo-50/40' : 'cursor-pointer border-slate-100 hover:bg-slate-50'}`}>
                        <div className="flex items-start gap-2">
                          <input type="checkbox" checked={sel.has(k.ma_cau)} disabled={bi} onChange={() => toggle(k.ma_cau)} className="mt-1" />
                          <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">{k.ma_cau}</span>
                          <span className="ml-auto flex items-center gap-1.5">
                            {bi ? <span className="shrink-0 rounded bg-rose-100 px-1.5 text-[10px] font-semibold text-rose-600">đã dùng trong buổi</span>
                              : <span className={`shrink-0 rounded px-1.5 text-[10px] font-medium ${k.so_lan_dung > 0 ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>{k.so_lan_dung > 0 ? `dùng ${k.so_lan_dung}×` : 'chưa dùng'}</span>}
                            {laTest(k.ma_cau) && <span className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-1.5 text-[10px] font-semibold text-amber-700">★ Kho Test</span>}
                            {!k.la_goc && <span className="shrink-0 rounded bg-slate-100 px-1.5 text-[10px] text-slate-400">bản sao</span>}
                            <span className="shrink-0 rounded bg-slate-100 px-1.5 text-[10px] font-medium text-slate-500">{loaiLabel(k.loai_cau)}</span>
                          </span>
                        </div>
                        {c ? <CauPreview c={c} /> : <span className="text-[12px] text-slate-300">…</span>}
                      </label>
                    )
                  })}
                </div>
              </div>
            ))}
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 px-6 py-3 max-md:px-3 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {loiGhi && <span className="mr-auto text-[12.5px] text-rose-600 max-md:basis-full">⚠ {loiGhi}</span>}
          <button onClick={onClose} className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">Huỷ</button>
          <button onClick={xong} disabled={busy} className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50 max-md:flex-1 max-md:py-2.5">Dùng {sel.size} câu</button>
        </div>
      </div>
    </div>
  )
}
