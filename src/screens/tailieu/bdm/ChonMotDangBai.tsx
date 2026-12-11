// Chọn MỘT dạng bài trên BẢN ĐỒ MỚI — cùng bố cục bộ chọn của builder ET / giáo trình (BoChonNhom), Thùy 09/12:
//   · một chỗ chọn CHỦ ĐỀ (đầu hộp) · cột trái = CHUYÊN ĐỀ của chủ đề đó · giữa = NHÓM BÀI + các DẠNG BÀI (bấm dạng = chọn + đóng).
// Câu Đúng/Sai chỉ gắn CHỦ ĐỀ (kho Đ/S cấp chủ đề) ⇒ giữa là danh sách chủ đề, không có cột chuyên đề.
// Cây đọc cùng hàm của builder (fn_tl_bdm_cay_chon — số câu đọc bản lưu sẵn); bộ chọn KHÔNG ghi gì, người gọi quyết định ghi hay chỉ nhớ lựa chọn.
// Câu Đại / Hình giải tích: hiện chủ đề của CẢ HAI kho (Thùy 11/12 — K10 Véc tơ, K12 Toạ độ không gian là kho Hình giải tích, câu Đ/S
// nằm kho Đại không chọn được). Chủ đề của kho kia có nhãn "kho … · chuyển kho"; chọn nó ⇒ onPick báo kho mới, người gọi chuyển kho câu.
import { useEffect, useMemo, useState } from 'react'
import { cayChon, type ChonChuDe } from '../../../lib/tailieuBdm'
import { KHOI_OPTIONS } from '../../../lib/kho/api'
import { norm } from '../../../components/SearchSelect'
import type { Kho } from '../../../lib/dethi'
import { TenCT } from '../../kho/ui'

// Nhánh bản đồ mới của kho câu (cùng luật fn_de_thi_dich_moi: Đại → 'toan', Hình giải tích → 'hgt'; kho khác chưa có bản đồ mới).
const nhanhBdmCuaKho = (kho: Kho): string | null => (kho === 'dai' ? 'toan' : kho === 'hgt' ? 'hgt' : null)
type KhoBdm = 'dai' | 'hgt'
const TEN_KHO_BDM: Record<KhoBdm, string> = { dai: 'kho Đại số', hgt: 'kho Hình giải tích' }
type ChuDeKho = ChonChuDe & { kho: KhoBdm }

export default function ChonMotDangBai({ khoi: khoiDe, kho, laDS, hien, onClose, onPick }: {
  khoi: string; kho: Kho; laDS: boolean
  hien: string | null                     // dạng bài (hoặc chủ đề với câu Đ/S) đang chọn — tô sáng + mở sẵn đúng chỗ
  onClose: () => void
  onPick: (id: string, ten?: string, phu?: string, khoMoi?: KhoBdm) => void   // khoMoi: mục thuộc kho KHÁC kho của câu
}) {
  const nhanh = nhanhBdmCuaKho(kho)
  const [khoi, setKhoi] = useState(khoiDe)
  const [cay, setCay] = useState<ChuDeKho[] | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [chuDe, setChuDe] = useState<string | null>(null)
  const [chuyenDe, setChuyenDe] = useState<string | null>(null)
  const [tim, setTim] = useState('')

  useEffect(() => {
    let song = true
    setCay(null); setLoi(null)
    if (!nhanh) { setCay([]); return }
    // Kho của câu đứng trước, kho kia sau (chỉ Đại ↔ Hình giải tích).
    const hai: [KhoBdm, string][] = kho === 'hgt' ? [['hgt', 'hgt'], ['dai', 'toan']] : [['dai', 'toan'], ['hgt', 'hgt']]
    Promise.all(hai.map(([k, nh]) => cayChon(khoi, nh).then((r) => r.map((x): ChuDeKho => ({ ...x, kho: k }))))).then((ab) => {
      if (!song) return
      const c = ab.flat()
      setCay(c)
      // Mở sẵn chỗ của lựa chọn hiện tại; không có thì chủ đề đầu · chuyên đề đầu.
      let cd = c[0], ch = c[0]?.chuyen_de[0]
      if (hien) {
        for (const x of c) {
          if (x.id === hien) { cd = x; ch = x.chuyen_de[0]; break }
          const y = x.chuyen_de.find((y) => y.nhom.some((n) => n.dang_bai.some((d) => d.id === hien)))
          if (y) { cd = x; ch = y; break }
        }
      }
      setChuDe(cd?.id ?? null); setChuyenDe(ch?.id ?? null)
    }).catch((e) => { if (song) setLoi(e?.message ?? String(e)) })
    return () => { song = false }
  }, [khoi, nhanh]) // eslint-disable-line react-hooks/exhaustive-deps

  const cdDang = cay?.find((x) => x.id === chuDe) ?? null
  const khac = (cd: ChuDeKho) => (cd.kho !== kho ? cd.kho : undefined)   // mục của kho kia ⇒ trả kho mới cho người gọi
  const nhanKhac = (cd: ChuDeKho) => cd.kho !== kho && (
    <span className="ml-1.5 whitespace-nowrap rounded bg-amber-100 px-1.5 py-px text-[10.5px] font-semibold text-amber-800" title={`Chủ đề của ${TEN_KHO_BDM[cd.kho]} — chọn thì câu được chuyển sang ${TEN_KHO_BDM[cd.kho]} (mã mới)`}>{TEN_KHO_BDM[cd.kho]} · chuyển kho</span>
  )
  const chonChuDe = (id: string) => { setChuDe(id); setChuyenDe(cay?.find((x) => x.id === id)?.chuyen_de[0]?.id ?? null); setTim('') }

  // Ô tìm: tìm XUYÊN chủ đề theo tên nhóm / dạng bài / mã (bỏ dấu). Có chữ ⇒ bỏ qua chủ đề · chuyên đề đang chọn.
  const q = norm(tim.trim())
  const hienGiua = useMemo(() => {
    if (!cay) return []
    if (!q) {
      const ch = cdDang?.chuyen_de.find((y) => y.id === chuyenDe)
      return cdDang && ch ? [{ cd: cdDang, ch, nhom: ch.nhom }] : []
    }
    const ra: { cd: ChuDeKho; ch: ChonChuDe['chuyen_de'][number]; nhom: ChonChuDe['chuyen_de'][number]['nhom'] }[] = []
    for (const cd of cay) for (const ch of cd.chuyen_de) {
      const nhom = ch.nhom
        .map((n) => (norm(n.ten).includes(q) ? n : { ...n, dang_bai: n.dang_bai.filter((d) => norm(`${d.ten} ${d.id}`).includes(q)) }))
        .filter((n) => n.dang_bai.length > 0)
      if (nhom.length) ra.push({ cd, ch, nhom })
    }
    return ra
  }, [cay, cdDang, chuyenDe, q])

  const chonKhoi = (
    <select value={khoi} onChange={(e) => setKhoi(e.target.value)} title="Khối của bản đồ"
      className="h-8 rounded-md border border-slate-300 bg-white px-2 text-[13px] outline-none focus:border-indigo-500">
      {KHOI_OPTIONS.map((k) => <option key={k} value={k}>Khối {k}</option>)}
    </select>
  )

  return (
    <div className="fixed inset-0 z-[70] bg-slate-900/50 backdrop-blur-sm" onClick={onClose}>
      <div className="absolute inset-x-6 inset-y-6 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl max-md:inset-0 max-md:rounded-none max-md:border-0" onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 px-6 py-3 max-md:gap-2 max-md:px-3 max-md:py-2">
          <h3 className="text-base font-semibold text-slate-900 max-md:text-[15px]">{laDS ? 'Chọn chủ đề (kho Đúng/Sai)' : 'Chọn dạng bài'}</h3>
          {chonKhoi}
          {!laDS && cay && cay.length > 0 && (
            <label className="flex min-w-0 items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-slate-500">
              Chủ đề
              <select value={q ? '' : chuDe ?? ''} onChange={(e) => chonChuDe(e.target.value)}
                className="h-8 max-w-[340px] rounded-md border border-indigo-300 bg-indigo-50 px-2 text-[13px] font-semibold normal-case tracking-normal text-indigo-800 outline-none focus:border-indigo-500">
                {q && <option value="">— đang tìm trên mọi chủ đề —</option>}
                {cay.map((cd) => <option key={cd.id} value={cd.id}>{cd.ten}{cd.kho !== kho ? ` — ${TEN_KHO_BDM[cd.kho]} (chuyển kho)` : ''}</option>)}
              </select>
            </label>
          )}
          {!laDS && <input autoFocus value={tim} onChange={(e) => setTim(e.target.value)} placeholder="Tìm nhóm / dạng bài / mã…"
            className="ml-auto h-8 w-64 rounded-md border border-slate-300 px-2.5 text-[13px] outline-none focus:border-indigo-500 max-md:order-last max-md:ml-0 max-md:h-9 max-md:w-full" />}
          <button onClick={onClose} className={`flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 ${laDS ? 'ml-auto' : ''}`}>✕</button>
        </div>

        {loi ? <p className="p-6 text-sm text-rose-600">Không tải được: {loi}</p>
          : !cay ? <p className="p-6 text-sm text-slate-400">Đang tải bản đồ…</p>
          : cay.length === 0 ? <p className="p-6 text-sm text-slate-400">Khối {khoi} chưa có {laDS ? 'chủ đề' : 'dạng bài'} nào trên bản đồ mới.</p>
          : laDS ? (
            <div className="min-h-0 flex-1 overflow-auto p-4">
              <p className="mb-3 text-[12px] text-slate-500">Câu Đúng/Sai có 4 ý thuộc nhiều dạng khác nhau nên chỉ gắn CHỦ ĐỀ, không gắn dạng bài.</p>
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
                {cay.map((cd) => (
                  <button key={cd.id} onClick={() => onPick(cd.id, cd.ten, '', khac(cd))}
                    className={`rounded-xl border px-3 py-2.5 text-left text-[13.5px] ${cd.id === hien ? 'border-indigo-400 bg-indigo-50 font-semibold text-indigo-900 ring-1 ring-indigo-200' : 'border-slate-200 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40'}`}>
                    <TenCT ten={cd.ten} /> <span className="ml-1 font-mono text-[11px] font-normal text-slate-400">{cd.id}</span>{nhanKhac(cd)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid min-h-0 flex-1 grid-cols-[260px_1fr] overflow-hidden max-md:flex max-md:flex-col">
              {/* Chuyên đề của chủ đề đang chọn */}
              <aside title={q ? 'Đang tìm trên mọi chủ đề — bấm một chuyên đề để thôi tìm' : undefined}
                className={`min-h-0 overflow-auto border-r border-slate-200 bg-slate-50/60 p-2 max-md:flex ${q ? 'opacity-50' : ''} max-md:shrink-0 max-md:gap-1 max-md:overflow-x-auto max-md:border-b max-md:border-r-0 max-md:p-1.5`}>
                {(cdDang?.chuyen_de ?? []).map((ch) => {
                  const bat = !q && chuyenDe === ch.id
                  const coHien = !!hien && ch.nhom.some((n) => n.dang_bai.some((d) => d.id === hien))
                  return (
                    <button key={ch.id} onClick={() => { setChuyenDe(ch.id); setTim('') }}
                      className={`mb-0.5 flex w-full items-start gap-2 rounded-md px-2.5 py-2 text-left text-[13px] max-md:mb-0 max-md:w-auto max-md:shrink-0 max-md:whitespace-nowrap max-md:py-1.5 ${bat ? 'bg-indigo-600 font-semibold text-white' : 'text-slate-700 hover:bg-white'}`}>
                      <span className={`shrink-0 font-semibold ${bat ? 'text-white/80' : 'text-slate-400'}`}>{ch.so}.</span>
                      <span className="min-w-0 flex-1"><TenCT ten={ch.ten} /></span>
                      {coHien && <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${bat ? 'bg-white' : 'bg-indigo-500'}`} title="Dạng đang chọn nằm ở chuyên đề này" />}
                    </button>
                  )
                })}
              </aside>

              {/* Nhóm bài → dạng bài */}
              <div className="min-h-0 overflow-auto p-4 max-md:flex-1 max-md:p-2.5">
                {hienGiua.length === 0 && <p className="text-sm text-slate-400">{q ? `Không có nhóm / dạng bài khớp “${tim}”.` : 'Chuyên đề này chưa có nhóm bài.'}</p>}
                {hienGiua.map(({ cd, ch, nhom }) => (
                  <section key={`${cd.id}:${ch.id}`} className="mb-5">
                    <div className="mb-2 text-[12px] font-semibold text-slate-500">{q && <span className="uppercase tracking-wide"><TenCT ten={cd.ten} /> › </span>}{ch.so}. <TenCT ten={ch.ten} />{nhanKhac(cd)}</div>
                    <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
                      {nhom.map((n) => {
                        const coHien = !!hien && n.dang_bai.some((d) => d.id === hien)
                        return (
                          <div key={n.id} className={`overflow-hidden rounded-xl border ${coHien ? 'border-indigo-300 ring-1 ring-indigo-200' : 'border-slate-200'}`}>
                            <div className="flex w-full items-center gap-2 bg-indigo-50 px-3 py-2 text-indigo-900">
                              <span className="min-w-0 flex-1 text-[13.5px] font-semibold"><TenCT ten={n.ten} /></span>
                              <span className={`shrink-0 text-[10.5px] ${n.co_ly_thuyet ? 'text-emerald-600' : 'text-amber-600'}`}>{n.co_ly_thuyet ? '✓ LT' : 'chưa LT'}</span>
                            </div>
                            <div className="space-y-1 bg-white p-2">
                              {n.dang_bai.length === 0
                                ? <div className="px-1 text-[12px] italic text-slate-400">Nhóm chưa chia dạng bài — chưa chọn được</div>
                                : n.dang_bai.map((d) => {
                                  const on = d.id === hien
                                  return (
                                    <button key={d.id} onClick={() => onPick(d.id, d.ten, `${cd.ten} › ${n.ten}`, khac(cd))} title={`${d.ten} · ${d.id}`}
                                      className={`flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-left text-[12.5px] ${on ? 'border-indigo-400 bg-indigo-50 font-semibold text-indigo-900' : 'border-slate-100 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40'}`}>
                                      <span className={`h-[13px] w-[13px] shrink-0 rounded-full border-2 ${on ? 'border-indigo-600 bg-indigo-600 shadow-[inset_0_0_0_2px_#fff]' : 'border-slate-300'}`} />
                                      <span className="min-w-0 flex-1"><TenCT ten={d.ten} /></span>
                                      <span className={`shrink-0 text-[10.5px] ${d.so_cau === 0 ? 'text-rose-500' : 'text-slate-400'}`}>{d.so_cau} câu</span>
                                      <span className="shrink-0 font-mono text-[10px] text-slate-300">{d.id}</span>
                                    </button>
                                  )
                                })}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  )
}
