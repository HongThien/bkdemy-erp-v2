import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import {
  listCauByDang, updateCau, duyetCau, boDuyetCau,
  buildClonePrompt, parseCloneJson, saveCloneBatch,
  buildOcrGocPrompt, parseGocJson, buildCloneFromGocPrompt, parseVariantsJson, GOC_SCHEMA,
  buildBatchPrompt, parseBatchJson, parseStructuredText, saveCauBatch, callGeminiJson,
  CLONE_SCHEMA, BATCH_SCHEMA, callGeminiRich, buildIngestPrompt, parseIngestJson, INGEST_SCHEMA,
  uploadKhoImage, LOAI_CAU, CUM_TBL, callAiClone, saveCloneVariants, AI_MODELS,
  createYeuCauClone,
  type CauHoi, type MapRow,
} from '../../lib/kho/api'
import { listNguLieuCuaCau, DANG_DE_ANH, type NguLieu, type CauAnhThem } from '../../lib/kho/api'
import CumBaiTab from './CumBaiTab'
import TienDeBox from './TienDeBox'
import { fileToCanvases, canvasToJpegBase64, cropCanvasBox } from '../../lib/pdfRender'
import PdfCropper from '../../components/PdfCropper'
import { moBaoSai } from '../../components/BaoSaiCau'
import { NutSoTay } from '../../components/SoTayDay'
import { ImgInsertBar, insertImageAtCursor } from '../../components/ImgInsertBar'
import { myNhanSuId } from '../../lib/nhansu'

const SAMPLE_TEXT = `Câu 1.
Đề bài: Tìm số tự nhiên nhỏ nhất chia hết cho cả 3 và 5.
Đáp án: 15
Lời giải chi tiết: BCNN(3, 5) = 15.

Câu 2.
Đề bài: Tính $\\frac{2}{3} + \\frac{1}{6}$.
Đáp án: $\\frac{5}{6}$
Lời giải chi tiết: Quy đồng: $\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$.`
import type { BranchConfig } from './branches'
import { BacChip, Code, inp, mucDoTone, MathText, TextAnh, NguLieuBlock, readClipboardImageFile, TenCT } from './ui'
import { MathTextarea } from '../../components/math/MathTextarea'

const loaiLabel = (v: string) => LOAI_CAU.find((x) => x.value === v)?.label ?? v
const ta = `${inp} min-h-[72px] resize-y leading-relaxed`
const sel = 'h-[34px] rounded-md border border-slate-300 bg-white px-2 text-[13px] outline-none focus:border-indigo-500'

export default function DangHub({ d, config, chuan, allDang, onClose, onEditDang, onDeleteDang, onChanged }: {
  d: MapRow; config: BranchConfig; chuan?: number
  allDang?: MapRow[]              // để chọn TIỀN ĐỀ dạng↔dạng (cùng nhánh)
  onClose: () => void; onEditDang: () => void; onDeleteDang: () => void; onChanged: () => void
}) {
  const hasCau = !!config.cauTbl                 // nhánh có quản lý câu (Đại/KHTN); Hình chưa → placeholder
  const cauTbl = config.cauTbl ?? 'dai_cau_hoi'  // bảng câu theo môn
  const coCum = !!CUM_TBL[cauTbl]                // nhánh đã có CỤM BÀI (Đại/KHTN); hgt chưa → chỉ kho phẳng
  // Tiếng Anh: câu nhập từ tài liệu GV qua cổng 2 bên kiểm — KHÔNG có Clone/Nhập AI (prompt viết cho Toán, chèn câu thiếu
  // dang_de NOT NULL); chữ hiển thị bằng TextAnh (gạch chân, không công thức); câu thuộc ngữ liệu hiện kèm đoạn văn.
  const laAnh = cauTbl === 'anh_cau_hoi'
  const [anhThem, setAnhThem] = useState<{ cau: Record<string, CauAnhThem>; nguLieu: Record<string, NguLieu> }>({ cau: {}, nguLieu: {} })
  const Chu = laAnh ? TextAnh : MathText
  const [caus, setCaus] = useState<CauHoi[]>([])
  const [loading, setLoading] = useState(hasCau)
  const [err, setErr] = useState<string | null>(null)
  const [cauModal, setCauModal] = useState<null | { editing: CauHoi }>(null)
  const [importMode, setImportMode] = useState<'clone' | 'batch' | null>(null)
  const [cloneTu, setCloneTu] = useState<CauHoi | null>(null)   // clone TỪ BÀI CÓ SẴN trong kho
  const [tab, setTab] = useState<'cum' | 'chua' | 'kho'>('cum')
  const [moTienDe, setMoTienDe] = useState(false)
  // ⭐ 20/08 (Thùy: "nhãn đã/chưa kiểm duyệt") — lọc "chỉ câu chưa duyệt" ngay ở đây, vì nhãn không có ý
  // nghĩa gì nếu không có chỗ lọc-ra-làm-tiếp (hàng đợi duyệt), không chỉ là badge trang trí.
  const [chiChuaDuyet, setChiChuaDuyet] = useState(false)
  const tone = mucDoTone(d.mucDo)
  // Câu GỐC = mọi câu KHÔNG do AI sinh (nguon ≠ 'clone'). Biến thể AI = nguon 'clone'.
  const laGoc = (c: CauHoi) => c.nguon !== 'clone'
  const gocCount = caus.filter(laGoc).length
  const chuaPhanCumCount = caus.filter((c) => laGoc(c) && !c.ma_cum).length
  const chuaDuyetCount = caus.filter((c) => !c.da_duyet).length
  const shown = chiChuaDuyet ? caus.filter((c) => !c.da_duyet) : caus
  const tabBtn = (on: boolean) => `h-7 rounded-full px-3.5 text-[12px] font-semibold transition ${on ? 'bg-slate-800 text-white' : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-800'}`

  async function reload() {
    if (!hasCau) return
    setLoading(true); setErr(null)
    try {
      const ds = await listCauByDang(d.leafMa, cauTbl, { tatCa: true }) // màn KHO: xem cả câu chưa/không vào kho chuẩn
      if (laAnh) {   // ngữ liệu + dạng đề theo lô 100 mã (tránh URL .in() quá dài)
        const them = { cau: {} as Record<string, CauAnhThem>, nguLieu: {} as Record<string, NguLieu> }
        for (let i = 0; i < ds.length; i += 100) {
          const x = await listNguLieuCuaCau(ds.slice(i, i + 100).map((c) => c.ma_cau))
          Object.assign(them.cau, x.cau); Object.assign(them.nguLieu, x.nguLieu)
        }
        setAnhThem(them)
      }
      setCaus(ds)
    }
    catch (e: any) { setErr(e.message ?? String(e)) }
    finally { setLoading(false) }
    onChanged()
  }
  useEffect(() => { reload() }, [d.leafMa]) // eslint-disable-line

  async function onDelCau(c: CauHoi) {
    // Xoá câu kho = BÁO SAI trước rồi mới xoá (Thùy 21/11, mig 202611210816) — chỉ trưởng khối đúng khối xoá được; người khác chỉ báo.
    moBaoSai(c.ma_cau, { mode: 'xoa', onXong: () => { void reload() } })
  }
  async function onToggleDuyet(c: CauHoi) {
    try { await (c.da_duyet ? boDuyetCau(c.ma_cau, cauTbl) : duyetCau(c.ma_cau, cauTbl)); await reload() }
    catch (e: any) { alert(e.message ?? e) }
  }

  return (
    <div className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}>
      <div className="absolute inset-4 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#fafafb] shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-3 border-b border-slate-200 bg-white px-6 py-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-xl font-semibold text-slate-900"><TenCT ten={d.leafTen} /></h2>
              <Code>{d.leafMa}</Code>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-slate-500">
              {config.hasMucDo && d.mucDo != null && (
                <span className={`rounded-md px-2 py-0.5 text-[12px] font-semibold ring-1 ring-inset ${tone.chip}`}>Mức độ {d.mucDo}</span>
              )}
              <BacChip bac={d.bac} size="sm" />
              <span className="text-slate-400"><TenCT ten={d.t1Ten} /> › <TenCT ten={d.t2Ten} /></span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {coCum && allDang && (
              <button onClick={() => setMoTienDe((v) => !v)}
                className={`rounded-md border px-3 py-1.5 text-[13px] font-medium ${moTienDe ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-700'}`}>
                🔗 Tiền đề dạng
              </button>
            )}
            <button onClick={onEditDang} className="rounded-md border border-slate-200 px-3 py-1.5 text-[13px] font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-700">Sửa dạng</button>
            <button onClick={onDeleteDang} className="rounded-md border border-slate-200 px-3 py-1.5 text-[13px] font-medium text-slate-500 hover:border-rose-300 hover:text-rose-600">Xoá</button>
            <button onClick={onClose} className="ml-1 flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {!hasCau ? (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">Bài/Ý của nhánh Hình — dựng sau.</div>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-[15px] font-semibold uppercase tracking-wider text-slate-600">Kho câu hỏi</h3>
                  <span className={`text-sm font-semibold ${chuan && caus.length >= chuan ? 'text-emerald-600' : 'text-slate-500'}`}>
                    {caus.length}{chuan ? `/${chuan}` : ''} câu{chuan && caus.length >= chuan ? ' ✓' : ''}
                  </span>
                </div>
                {!laAnh && <div className="flex gap-2">
                  <button onClick={() => setImportMode('clone')} className="rounded-md bg-indigo-600 px-3 py-1.5 text-[13px] font-medium text-white shadow-sm hover:bg-indigo-500">✨ Clone biến thể</button>
                  <button onClick={() => setImportMode('batch')} className="rounded-md border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[13px] font-medium text-indigo-700 hover:bg-indigo-100" title="Dán văn bản / JSON, HOẶC ảnh-PDF (tự tách câu + cắt hình)">📥 Nhập chuỗi câu</button>
                </div>}
                {laAnh && (
                  <label className="flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-amber-700">
                    <input type="checkbox" checked={chiChuaDuyet} onChange={(e) => setChiChuaDuyet(e.target.checked)} />
                    Chỉ câu chưa duyệt <span className="opacity-70">({chuaDuyetCount})</span>
                  </label>
                )}
              </div>

              {chuan && (
                <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${caus.length >= chuan ? 'bg-emerald-500' : 'bg-indigo-500'}`} style={{ width: `${Math.min(100, Math.round((caus.length / chuan) * 100))}%` }} />
                </div>
              )}

              {moTienDe && allDang && (
                <div className="mb-4">
                  <TienDeBox nut={d.leafMa} tang="dang" cauTbl={cauTbl} nhan="dạng"
                    ungVien={allDang.map((r) => ({ ma: r.leafMa, ten: `${r.t2Ten} › ${r.leafTen}` }))} />
                </div>
              )}

              {!loading && !err && coCum && (
                <div className="mb-4 flex items-center gap-1.5">
                  <button onClick={() => setTab('cum')} className={tabBtn(tab === 'cum')}>Cụm bài</button>
                  <button onClick={() => setTab('chua')} className={tabBtn(tab === 'chua')}>
                    Chưa phân cụm <span className="opacity-60">{chuaPhanCumCount}</span>
                  </button>
                  <button onClick={() => setTab('kho')} className={tabBtn(tab === 'kho')}>Toàn bộ kho <span className="opacity-60">{caus.length}</span></button>
                  <span className="ml-1 text-[12px] text-slate-400">{gocCount} gốc · {caus.length - gocCount} biến thể AI</span>
                  {/* ⭐ 20/08: hàng đợi duyệt — chỉ áp cho danh sách phẳng "Toàn bộ kho" (Cụm bài có bộ lọc
                      riêng, khác mục đích: nhóm tương đương, không phải soát chất lượng nội dung). */}
                  {tab === 'kho' && (
                    <label className="ml-auto flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-amber-700">
                      <input type="checkbox" checked={chiChuaDuyet} onChange={(e) => setChiChuaDuyet(e.target.checked)} />
                      Chỉ câu chưa duyệt <span className="opacity-70">({chuaDuyetCount})</span>
                    </label>
                  )}
                </div>
              )}

              {!loading && !err && coCum && tab !== 'kho' && caus.length > 0 ? (
                <CumBaiTab maDang={d.leafMa} caus={caus} cauTbl={cauTbl} view={tab}
                  onEditCau={(c) => setCauModal({ editing: c })} onCloneCau={setCloneTu} onChanged={reload} />
              ) : loading ? <p className="text-sm text-slate-400">Đang tải…</p>
                : err ? <p className="text-sm text-rose-600">Lỗi: {err}</p>
                : caus.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 py-14 text-center text-sm text-slate-400">
                    {laAnh ? <>Chưa có câu nào ở điểm kiến thức này.</> : <>Chưa có câu nào. <b>Clone biến thể</b> (sinh từ 1 bài mẫu) hoặc <b>Nhập chuỗi câu</b> (cả file câu có sẵn).</>}
                  </div>
                ) : (
                  <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2 2xl:grid-cols-3">
                    {shown.map((c, i) => (
                      <li key={c.ma_cau} className="rounded-xl border border-slate-200 bg-white p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-bold text-slate-400">#{i + 1}</span>
                            <Code>{c.ma_cau}</Code><NutSoTay maCau={c.ma_cau} />
                            <span className="rounded bg-slate-100 px-2 py-0.5 text-[12px] font-medium text-slate-600">{loaiLabel(c.loai_cau)}</span>
                            {laAnh && anhThem.cau[c.ma_cau] && <span className="rounded bg-sky-50 px-2 py-0.5 text-[12px] font-medium text-sky-700">{DANG_DE_ANH[anhThem.cau[c.ma_cau].dang_de] ?? anhThem.cau[c.ma_cau].dang_de}{anhThem.cau[c.ma_cau].unit_sgk ? ` · ${anhThem.cau[c.ma_cau].unit_sgk}` : ''}</span>}
                            <span className={`rounded px-2 py-0.5 text-[12px] font-medium ${c.nguon === 'clone' ? 'bg-violet-50 text-violet-600' : 'bg-emerald-50 text-emerald-600'}`}>{c.nguon === 'clone' ? 'clone' : 'gốc'}</span>
                            {c.nguon_giai === 'ai' && <span className="rounded bg-amber-50 px-2 py-0.5 text-[12px] font-medium text-amber-700" title="Lời giải do AI tạo — cần duyệt">🤖 AI giải</span>}
                            {/* ⭐ 20/08 (Thùy): nhãn chất lượng — bấm để duyệt/bỏ duyệt tại chỗ, không cần mở Sửa. */}
                            <button onClick={() => onToggleDuyet(c)}
                              title={c.da_duyet ? `Đã duyệt${c.duyet_at ? ' · ' + new Date(c.duyet_at).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }) : ''} — bấm để bỏ duyệt` : 'Chưa duyệt — bấm để duyệt'}
                              className={`rounded px-2 py-0.5 text-[12px] font-medium ${c.da_duyet ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-rose-50 text-rose-600 hover:bg-rose-100'}`}>
                              {c.da_duyet ? '✓ Đã duyệt' : '○ Chưa duyệt'}
                            </button>
                          </div>
                          <div className="flex gap-3">
                            {!laAnh && <button onClick={() => setCloneTu(c)} className="text-[13px] font-medium text-slate-500 hover:text-violet-600" title="Sinh biến thể từ chính bài này (không cần ảnh)">✨ Clone</button>}
                            <button onClick={() => setCauModal({ editing: c })} className="text-[13px] font-medium text-slate-500 hover:text-indigo-600">Sửa</button>
                            <button onClick={() => onDelCau(c)} className="text-[13px] font-medium text-slate-500 hover:text-rose-600">Xoá</button>
                          </div>
                        </div>
                        {laAnh && anhThem.cau[c.ma_cau]?.ngu_lieu && anhThem.nguLieu[anhThem.cau[c.ma_cau].ngu_lieu!] && (
                          <NguLieuBlock nl={anhThem.nguLieu[anhThem.cau[c.ma_cau].ngu_lieu!]} thuTu={anhThem.cau[c.ma_cau].thu_tu_trong_ngu_lieu} gon />
                        )}
                        <div className="text-[16px] leading-loose text-slate-800"><Chu>{c.noi_dung}</Chu></div>
                        {c.anh_de && <img src={c.anh_de} alt="" className="mx-auto mt-2 block max-h-44 w-auto max-w-full rounded-lg border border-slate-200" />}
                        {c.lua_chon && c.lua_chon.length ? (
                          <div className="mt-1.5 space-y-0.5 text-[14px]">
                            {c.lua_chon.map((o, oi) => {
                              const letter = String.fromCharCode(65 + oi)
                              const correct = (c.dap_an ?? '').trim().toUpperCase() === letter
                              return <div key={oi} className={correct ? 'font-medium text-emerald-700' : 'text-slate-600'}><b>{letter}.</b> <Chu>{o}</Chu>{correct ? ' ✓' : ''}</div>
                            })}
                          </div>
                        ) : c.dap_an ? <div className="mt-1.5 text-[13px] text-slate-500">Đáp án: <span className="font-medium text-slate-700"><MathText>{c.dap_an}</MathText></span></div> : null}
                      </li>
                    ))}
                  </ul>
                )}
            </>
          )}
        </div>
      </div>

      {cauModal && (
        <CauModal editing={cauModal.editing} cauTbl={cauTbl} onClose={() => setCauModal(null)} onSaved={async () => { setCauModal(null); await reload() }} />
      )}
      {importMode && (
        <AiImportModal mode={importMode} dangChinh={d.leafMa} tenDang={d.leafTen} cauTbl={cauTbl}
          onClose={() => setImportMode(null)} onSaved={async () => { setImportMode(null); await reload() }} />
      )}
      {cloneTu && (
        <AiImportModal mode="clone" dangChinh={d.leafMa} tenDang={d.leafTen} cauTbl={cauTbl} presetGoc={cloneTu}
          onClose={() => setCloneTu(null)} onSaved={async () => { setCloneTu(null); await reload() }} />
      )}
    </div>
  )
}

// ── Sửa 1 câu — preview giống lúc duyệt; bấm ✎ Sửa để chỉnh code ── (export: tái dùng ở Tìm câu)
export function CauModal({ editing, cauTbl, onClose, onSaved }: { editing: CauHoi; cauTbl: string; onClose: () => void; onSaved: () => void }) {
  const [item, setItem] = useState<ReviewItem>(() => toRI(editing))
  const [loai, setLoai] = useState(editing.loai_cau)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // ⭐ 20/08 (Thùy): duyệt là hành động RIÊNG khỏi Lưu (soát xong nội dung mới duyệt, không phải cứ bấm
  // Lưu là tự coi như đã duyệt). Gọi onSaved() để đóng + refresh list ngay — cùng độ "xong việc" như Lưu,
  // nên KHÔNG cần state cục bộ phản ánh lại (component unmount ngay sau khi thành công).
  const [duyeting, setDuyeting] = useState(false)
  async function toggleDuyet() {
    setDuyeting(true)
    try { await (editing.da_duyet ? boDuyetCau(editing.ma_cau, cauTbl) : duyetCau(editing.ma_cau, cauTbl)); onSaved() }
    catch (e: any) { setError(e.message ?? String(e)); setDuyeting(false) }
  }
  async function save() {
    if (!item.noi_dung.trim()) return
    setSaving(true); setError(null)
    try {
      const c = toCND(item)
      await updateCau(editing.ma_cau, { loai_cau: loai, noi_dung: c.noi_dung, dap_an: c.dap_an, loi_giai: c.loi_giai, lua_chon: c.lua_chon, anh_de: c.anh_de, anh_dap_an: c.anh_dap_an }, cauTbl)
      onSaved()
    } catch (e: any) { setError(e.message ?? String(e)); setSaving(false) }
  }
  // stopPropagation ở CHÍNH backdrop này (không chỉ hộp trắng bên trong) — CauModal KHÔNG dùng createPortal
  // nên nằm LỒNG trong backdrop của DangHub hub (vẫn cố ý giữ click-ra-ngoài-đóng vì là popup xem). Thiếu
  // dòng này thì click ra ngoài CauModal nổi bong bóng lên đóng luôn cả hub.
  return (
    <div className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm" onClick={(e) => e.stopPropagation()}>
      <div className="absolute inset-x-[6%] inset-y-8 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-3.5">
          <h3 className="text-base font-semibold text-slate-900">Sửa câu</h3>
          <Code>{editing.ma_cau}</Code>
          <div className="ml-2 flex items-center gap-1.5">
            <span className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">Loại</span>
            <select value={loai} onChange={(e) => setLoai(e.target.value)} className={sel}>
              {LOAI_CAU.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}
            </select>
          </div>
          <button onClick={onClose} className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
        </div>
        <div className="min-h-0 flex-1 p-5">
          <CauEditor item={item} fill onChange={(p) => setItem((x) => ({ ...x, ...p }))} />
        </div>
        {error && <p className="px-6 pb-1 text-xs text-rose-600">{error}</p>}
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-6 py-4">
          <button onClick={toggleDuyet} disabled={duyeting}
            className={`mr-auto rounded-md px-3 py-1.5 text-sm font-medium disabled:opacity-40 ${editing.da_duyet ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-rose-50 text-rose-600 hover:bg-rose-100'}`}>
            {duyeting ? 'Đang lưu…' : editing.da_duyet ? '✓ Đã duyệt — bấm để bỏ' : '○ Chưa duyệt — bấm để duyệt'}
          </button>
          <button onClick={onClose} className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">Huỷ</button>
          <button onClick={save} disabled={!item.noi_dung.trim() || saving} className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40">{saving ? 'Đang lưu…' : 'Lưu'}</button>
        </div>
      </div>
    </div>
  )
}

// ── NHẬP KHO (AI) — 1 màn: nhập (manual JSON / auto ảnh) → preview gốc trái → Clone → biến thể phải ──
export type ReviewItem = { noi_dung: string; dap_an: string; loi_giai: string; luaChon: string[] | null; anhDe: string | null; anhDapAn: string | null; nguonGiai: string; approved: boolean; isGoc: boolean }
type UpFile = { name: string; mimeType: string; dataBase64: string; isImage: boolean }
const toCND = (r: ReviewItem) => ({ noi_dung: r.noi_dung.trim(), dap_an: r.dap_an.trim() || null, loi_giai: r.loi_giai.trim() || null, lua_chon: r.luaChon && r.luaChon.length ? r.luaChon : null, anh_de: r.anhDe, anh_dap_an: r.anhDapAn, nguon_giai: r.nguonGiai })
const toRI = (c: { noi_dung: string; dap_an: string | null; loi_giai: string | null; lua_chon?: string[] | null; anh_de?: string | null; anh_dap_an?: string | null }, isGoc = false): ReviewItem =>
  ({ noi_dung: c.noi_dung, dap_an: c.dap_an ?? '', loi_giai: c.loi_giai ?? '', luaChon: c.lua_chon ?? null, anhDe: c.anh_de ?? null, anhDapAn: c.anh_dap_an ?? null, nguonGiai: 'nguoi', approved: true, isGoc })
// CHỈ FLASH — CEO chốt 19/09/2026 bỏ hẳn Pro. Google gỡ `gemini-2.5-pro` (404), bản thay
// `gemini-3.1-pro-preview` đắt ~7× Flash VÀ không tắt nghĩ được ⇒ không đáng. Muốn thêm lại
// thì đọc `thinkingCfgOf` trong lib/kho/api.ts trước (Gemini 3 từ chối thinkingBudget: 0).
const MODELS = [
  { value: 'gemini-2.5-flash-lite', label: 'Flash-Lite', sub: 'nhanh nhất' },
  { value: 'gemini-2.5-flash', label: 'Flash', sub: 'cân bằng (đề xuất)' },
]
function fileToBase64(f: File): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader()
    r.onload = () => { const s = String(r.result); res(s.slice(s.indexOf(',') + 1)) }
    r.onerror = rej
    r.readAsDataURL(f)
  })
}

function AiImportModal({ mode, dangChinh, tenDang, cauTbl, presetGoc, onClose, onSaved }: {
  mode: 'clone' | 'batch'; dangChinh: string; tenDang: string; cauTbl: string
  presetGoc?: CauHoi          // clone TỪ BÀI CÓ SẴN trong kho → bỏ qua bước ① OCR, chỉ đẻ biến thể
  onClose: () => void; onSaved: () => void
}) {
  const isClone = mode === 'clone'
  const [method, setMethod] = useState<'manual' | 'auto' | 'text'>(mode === 'clone' ? 'auto' : 'text')
  // Nhà AI cho CLONE (DeepSeek/Claude) — tách hẳn khỏi `model` (Gemini) vốn lo OCR/nhập chuỗi.
  const [modelClone, setModelClone] = useState(AI_MODELS[0].value)
  const [textInput, setTextInput] = useState('')
  const [loai, setLoai] = useState(presetGoc?.loai_cau ?? 'tra_loi_ngan')
  const [ghiChu, setGhiChu] = useState('')
  const [soBienThe, setSoBienThe] = useState(5)
  const [model, setModel] = useState('gemini-2.5-flash')
  const [hasHinh, setHasHinh] = useState(true) // batch auto: tài liệu có hình → cắt hình; tắt → tách chữ thuần (rẻ/nhanh)
  const [giaiAI, setGiaiAI] = useState(false)  // batch auto: false = bóc lời giải có sẵn (người); true = AI tự giải (cần duyệt)
  const [json, setJson] = useState('')
  const [files, setFiles] = useState<UpFile[]>([])
  const [shareImgDe, setShareImgDe] = useState<string | null>(null) // ảnh đề dùng chung: gắn cho gốc + MỌI biến thể (dán 1 lần)
  const [goc, setGoc] = useState<ReviewItem | null>(presetGoc ? toRI(presetGoc, true) : null)
  const [items, setItems] = useState<ReviewItem[]>([])
  const [showVariants, setShowVariants] = useState(false)
  const [vi, setVi] = useState(0)  // biến thể đang xem
  // Q5/Q11 (Thùy chốt 17–18/11): BỎ "Duyệt luôn" — clone luôn lưu chưa duyệt, qua bước kiểm (nhân chứng thứ hai) rồi mới vào kho.
  // Hằng false giữ nguyên chữ ký saveClone* (tham số daDuyet) cho đường khác, không còn ai bật từ màn này.
  const duyetLuon = false as boolean
  const [parseErr, setParseErr] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [showPrompt, setShowPrompt] = useState(false)
  const [promptDraft, setPromptDraft] = useState('')
  const [promptTouched, setPromptTouched] = useState(false)
  const [busy, setBusy] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const buildPrompt = () => isClone
    ? buildClonePrompt({ soBienThe, ghiChu: ghiChu.trim(), tenDang, loaiCau: loai })
    : buildBatchPrompt({ ghiChu: ghiChu.trim(), tenDang, loaiCau: loai, giaiAI })
  const effPrompt = () => (promptTouched ? promptDraft : buildPrompt())

  function applyJson(text: string) {
    setJson(text)
    if (!text.trim()) { setGoc(null); setItems([]); setParseErr(null); setShowVariants(false); return }
    try {
      let note: string | null = null
      if (isClone) {
        const { goc, variants } = parseCloneJson(text)
        const capped = variants.slice(0, soBienThe) // AI hay sinh DƯ → cap cứng theo số đã chọn
        const withImg = (ri: ReviewItem) => (shareImgDe && !ri.anhDe ? { ...ri, anhDe: shareImgDe } : ri) // gắn ảnh đề chung
        setGoc(withImg(toRI(goc, true))); setItems(capped.map((v) => withImg({ ...toRI(v), nguonGiai: 'ai' }))); setShowVariants(false); setVi(0) // biến thể = AI giải
        if (variants.length > soBienThe) note = `AI sinh ${variants.length} biến thể → đã lấy ${soBienThe} đầu (đúng số bạn chọn).`
      } else {
        setGoc(null); setItems(parseBatchJson(text).map((v) => ({ ...toRI(v), nguonGiai: giaiAI ? 'ai' : 'nguoi' }))); setVi(0)
      }
      setParseErr(note)
    } catch (e: any) { setGoc(null); setItems([]); setParseErr(e.message ?? String(e)) }
  }

  async function addFiles(list: FileList | File[]) {
    const arr = Array.from(list).filter((f) => f.type.startsWith('image/') || f.type === 'application/pdf')
    const loaded = await Promise.all(arr.map(async (f) => ({ name: f.name, mimeType: f.type, dataBase64: await fileToBase64(f), isImage: f.type.startsWith('image/') })))
    setFiles((p) => [...p, ...loaded])
  }
  async function pasteClip() {
    try { const f = await readClipboardImageFile(); if (f) addFiles([f]); else alert('Clipboard không có ảnh — copy ảnh trước.') }
    catch (e: any) { alert(e?.message ?? String(e)) }
  }
  useEffect(() => {
    if (method !== 'auto') return
    const onPaste = (e: ClipboardEvent) => {
      const fs = Array.from(e.clipboardData?.files ?? []).filter((f) => f.type.startsWith('image/') || f.type === 'application/pdf')
      if (fs.length) addFiles(fs)
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [method]) // eslint-disable-line

  // Dán ảnh đề chung SAU khi đã sinh → gắn cho gốc + biến thể nào chưa có ảnh.
  useEffect(() => {
    if (!shareImgDe) return
    setGoc((g) => (g && !g.anhDe ? { ...g, anhDe: shareImgDe } : g))
    setItems((a) => a.map((x) => (x.anhDe ? x : { ...x, anhDe: shareImgDe })))
  }, [shareImgDe])

  async function copyPrompt() { try { await navigator.clipboard.writeText(effPrompt()); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* */ } }
  async function runAuto() {
    setError(null); setBusy(true)
    // ⚠ CAP CỨNG Ở CODE (đừng tin UI): CLONE = đẻ biến thể từ text, KHÔNG bao giờ cần Pro.
    // Pro chỉ hợp lệ ở luồng OCR khó (batch). Vụ cháy 920k là do clone lỡ chạy Pro → ép Flash.
    // CLONE = generation (cần suy luận) → Flash + thinking; NHẬP CHUỖI chữ thuần = extraction → 0, gửi cả file 1 call.
    const safeModel = isClone && model.includes('pro') ? 'gemini-2.5-flash' : model
    // bật suy luận khi GENERATION: clone, hoặc batch "AI tự giải". Bóc-nguyên = extraction → 0.
    try { applyJson(await callGeminiJson(effPrompt(), { model: safeModel, think: (isClone || giaiAI) ? 8192 : 0, schema: isClone ? CLONE_SCHEMA : BATCH_SCHEMA, files: files.map((f) => ({ mimeType: f.mimeType, dataBase64: f.dataBase64 })) })) }
    catch (e: any) { setError(e.message ?? String(e)) } finally { setBusy(false) }
  }
  // ── CLONE 2 BƯỚC (Thùy 07-31) — bước 1 CHỈ bóc bài gốc để CHỐT; bước 2 clone TỪ TEXT gốc đã chốt. ──
  const withImgShare = (ri: ReviewItem) => (shareImgDe && !ri.anhDe ? { ...ri, anhDe: shareImgDe } : ri) // gắn ảnh đề chung
  async function runOcrGoc() {
    setError(null); setParseErr(null); setBusy(true)
    try {
      const text = await callGeminiJson(buildOcrGocPrompt({ tenDang, loaiCau: loai }), { model, think: 0, schema: GOC_SCHEMA, files: files.map((f) => ({ mimeType: f.mimeType, dataBase64: f.dataBase64 })) })
      setGoc(withImgShare(toRI(parseGocJson(text), true))); setItems([]); setShowVariants(false); setVi(0)
    } catch (e: any) { setError(e.message ?? String(e)) } finally { setBusy(false) }
  }
  async function runCloneFromGoc() {
    if (!goc) { setError('Chưa có bài gốc — bấm “① Nhận bài gốc” trước.'); return }
    setError(null); setBusy(true)
    try {
      // Clone TỪ TEXT gốc đã chốt (KHÔNG gửi lại ảnh) → hết phụ thuộc OCR, nên đổi nhà AI được thoải mái.
      // Gemini clone kém (Thùy 14/08) ⇒ bước này chạy DeepSeek/Claude; Gemini chỉ còn lo đọc ảnh.
      const text = await callAiClone(buildCloneFromGocPrompt({ goc: toCND(goc), soBienThe, ghiChu: ghiChu.trim(), tenDang, loaiCau: loai }), modelClone)
      const variants = parseVariantsJson(text).slice(0, soBienThe)
      setItems(variants.map((v) => withImgShare({ ...toRI(v), nguonGiai: 'ai' }))); setShowVariants(true); setVi(0)
      if (!variants.length) setError('AI không sinh được biến thể nào — thử lại hoặc sửa bài gốc.')
    } catch (e: any) { setError(e.message ?? String(e)) } finally { setBusy(false) }
  }
  // Hàng đợi (26/08) — thay vì gọi API ngay, đưa yêu cầu vào hàng đợi cho Claude Code xử lý sau
  // (quota subscription, không tốn API). Chỉ áp dụng khi clone TỪ 1 câu có sẵn (presetGoc) — câu
  // "gốc" phải đã tồn tại thật trong dai_cau_hoi để hàng đợi FK vào đúng.
  async function queueClone() {
    if (!presetGoc) return
    setBusy(true); setError(null)
    try {
      const nguoiYeuCau = await myNhanSuId()
      await createYeuCauClone({ maCauGoc: presetGoc.ma_cau, soBienThe, ghiChu: ghiChu.trim(), nguoiYeuCau })
      onSaved()
    } catch (e: any) { setError(e.message ?? String(e)); setBusy(false) }
  }
  // NHẬP CHUỖI CÂU từ ảnh/PDF = nhập chuỗi câu + PHÂN TÍCH HÌNH: render trang DPI cao → AI tách câu + bbox hình
  // → cắt hình gắn anh_de → vào ĐÚNG màn preview từng câu (CauEditor) như nhập chuỗi câu. Đa trang gộp hết.
  async function runAutoIngest() {
    setError(null); setParseErr(null); setBusy(true)
    try {
      const acc: ReviewItem[] = []
      for (const f of files) {
        for (const c of await fileToCanvases(f.mimeType, f.dataBase64)) {
          const { text } = await callGeminiRich(buildIngestPrompt({ tenDang, loaiCau: loai, giaiAI }), { model, schema: INGEST_SCHEMA, think: giaiAI ? 8192 : 0, files: [{ mimeType: 'image/jpeg', dataBase64: canvasToJpegBase64(c) }] })
          for (const cau of parseIngestJson(text)) {
            // Hình ĐỀ và hình ĐÁP ÁN giờ là 2 box RIÊNG do AI tự phân theo ranh giới "Giải/Lời giải/Bài
            // giải" (xem prompt ở buildIngestPrompt) — không còn gộp mọi hình phát hiện được vào anh_de.
            let anhDe: string | null = null, anhDapAn: string | null = null
            if (cau.coHinhDe && cau.boxDe) { const blob = await (await fetch(cropCanvasBox(c, cau.boxDe))).blob(); anhDe = await uploadKhoImage(new File([blob], 'fig-de.png', { type: 'image/png' })) }
            if (cau.coHinhDapAn && cau.boxDapAn) { const blob = await (await fetch(cropCanvasBox(c, cau.boxDapAn))).blob(); anhDapAn = await uploadKhoImage(new File([blob], 'fig-dap-an.png', { type: 'image/png' })) }
            acc.push({ noi_dung: cau.noi_dung, dap_an: cau.dap_an ?? '', loi_giai: cau.loi_giai ?? '', luaChon: cau.lua_chon ?? null, anhDe, anhDapAn, nguonGiai: giaiAI ? 'ai' : 'nguoi', approved: true, isGoc: false })
          }
        }
      }
      setGoc(null); setItems(acc); setVi(0)
      if (!acc.length) setParseErr('AI không tách được câu nào — thử ảnh nét hơn / cắt nhỏ từng trang / đổi model.')
    } catch (e: any) { setError(e.message ?? String(e)) } finally { setBusy(false) }
  }
  function parseText() {
    setParseErr(null)
    try {
      const cnds = parseStructuredText(textInput)
      if (!cnds.length) throw new Error('Không tách được câu — cần có "Câu N." và nhãn Đề bài/Đáp án/Lời giải chi tiết.')
      setGoc(null); setItems(cnds.map((c) => toRI(c))); setVi(0)
    } catch (e: any) { setParseErr(e.message ?? String(e)) }
  }
  async function save() {
    setSaving(true); setError(null)
    try {
      if (isClone) {
        if (!goc) throw new Error('Chưa có bài gốc.')
        const variants = items.filter((v) => v.approved && v.noi_dung.trim())
        if (presetGoc) {
          // Clone từ bài CÓ SẴN: không đẻ gốc mới, biến thể bám vào câu đó + thừa kế cụm của nó.
          const n = await saveCloneVariants({ goc: presetGoc, variants: variants.map(toCND), daDuyet: duyetLuon }, cauTbl)
          alert(`Đã lưu ${n} biến thể cho ${presetGoc.ma_cau}${presetGoc.ma_cum ? ' (cùng cụm bài)' : ''}${duyetLuon ? ' — đã duyệt.' : ' — chờ hậu kiểm.'}`)
        } else {
          const res = await saveCloneBatch({ dangChinh, loaiCau: loai, goc: toCND(goc), variants: variants.map(toCND), daDuyet: duyetLuon }, cauTbl)
          alert(`Đã lưu: 1 gốc + ${res.soClone} biến thể${duyetLuon ? ' — đã duyệt.' : ' — chờ hậu kiểm.'}`)
        }
      } else {
        const n = await saveCauBatch({ dangChinh, loaiCau: loai, items: items.filter((v) => v.approved && v.noi_dung.trim()).map(toCND) }, cauTbl)
        alert(`Đã lưu ${n} câu.`)
      }
      onSaved()
    } catch (e: any) { setError(e.message ?? String(e)); setSaving(false) }
  }

  // Người tự chốt ranh giới câu (sửa khi AI tách lệch)
  const blank = (): ReviewItem => ({ noi_dung: '', dap_an: '', loi_giai: '', luaChon: null, anhDe: null, anhDapAn: null, nguonGiai: 'nguoi', approved: true, isGoc: false })
  const patchItem = (i: number, p: Partial<ReviewItem>) => setItems((a) => a.map((x, idx) => (idx === i ? { ...x, ...p } : x)))
  const removeItem = (i: number) => setItems((a) => a.filter((_, idx) => idx !== i))
  const insertAfter = (i: number) => setItems((a) => [...a.slice(0, i + 1), blank(), ...a.slice(i + 1)])
  const mergeUp = (i: number) => setItems((a) => {
    if (i <= 0) return a
    const p = a[i - 1], c = a[i]
    const join = (x: string, y: string, sep: string) => [x, y].filter((s) => s.trim()).join(sep)
    const merged: ReviewItem = { ...p, noi_dung: join(p.noi_dung, c.noi_dung, '\n'), dap_an: join(p.dap_an, c.dap_an, '; '), loi_giai: join(p.loi_giai, c.loi_giai, '\n') }
    return [...a.slice(0, i - 1), merged, ...a.slice(i + 1)]
  })

  const parsed = isClone ? !!goc : items.length > 0
  const nApproved = (isClone && goc ? 1 : 0) + items.filter((i) => i.approved).length
  const canSave = isClone ? !!goc : items.some((i) => i.approved)
  const bIdx = items.length ? Math.min(vi, items.length - 1) : 0 // câu đang xem (batch), clamp khi xoá/gộp

  return (
    <div className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm" onClick={(e) => e.stopPropagation()}>
      <div className="absolute inset-4 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-4 border-b border-slate-200 px-6 py-3.5">
          <h3 className="text-base font-semibold text-slate-900">
            {isClone ? (presetGoc ? `✨ Clone từ ${presetGoc.ma_cau}` : '✨ Clone biến thể') : '📥 Nhập chuỗi câu'} · <TenCT ten={tenDang} />
          </h3>
          {!presetGoc && (
            <div className="flex gap-0.5 rounded-lg bg-slate-100 p-0.5">
              {!isClone && <MethodBtn active={method === 'text'} onClick={() => setMethod('text')}>Văn bản (cấu trúc)</MethodBtn>}
              <MethodBtn active={method === 'auto'} onClick={() => setMethod('auto')}>Tự động (ảnh → API)</MethodBtn>
              <MethodBtn active={method === 'manual'} onClick={() => setMethod('manual')}>Thủ công (dán JSON)</MethodBtn>
            </div>
          )}
          <button onClick={onClose} className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col p-6">
          <div className="shrink-0">
          {/* ── Input strip — 1 hàng ngang ── */}
          <div className="flex flex-wrap items-end gap-2.5 rounded-xl border border-slate-200 bg-slate-50/50 p-3">
            <Cell label="Loại câu">
              <select value={loai} onChange={(e) => setLoai(e.target.value)} className={sel}>
                {LOAI_CAU.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}
              </select>
            </Cell>
            {isClone && (
              <Cell label="Số biến thể">
                <select value={soBienThe} onChange={(e) => setSoBienThe(Number(e.target.value))} className={sel}>
                  {[3, 5, 10, 20].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </Cell>
            )}
            {/* CLONE dùng NHÀ KHÁC (DeepSeek/Claude) — Gemini clone kém. Ô Gemini chỉ còn cho bước
                ĐỌC ẢNH: ① nhận bài gốc (clone) và tách câu (nhập chuỗi). */}
            {isClone && (
              <Cell label="Nhà AI clone">
                <select value={modelClone} onChange={(e) => setModelClone(e.target.value)} className={sel}>
                  {AI_MODELS.map((m) => <option key={m.value} value={m.value}>{m.label} · {m.sub}</option>)}
                </select>
              </Cell>
            )}
            {method === 'auto' && !presetGoc && (
              <Cell label={isClone ? 'Gemini (đọc ảnh)' : 'Model'}>
                {/* CLONE: ẩn Pro hẳn (đọc bài gốc không cần Pro). Pro chỉ hiện ở batch/OCR khó. */}
                <select value={model} onChange={(e) => setModel(e.target.value)} className={sel}>
                  {MODELS.filter((m) => !(isClone && m.value.includes('pro'))).map((m) => <option key={m.value} value={m.value}>{m.label} · {m.sub}</option>)}
                </select>
              </Cell>
            )}
            {method !== 'text' && (
              <Cell label="Ghi chú cho AI" className="min-w-[150px] flex-1">
                <input value={ghiChu} onChange={(e) => setGhiChu(e.target.value)} placeholder={isClone ? 'vd: số chia hết cho 5' : 'vd: giữ thứ tự'} className={`${inp} text-[13px]`} />
              </Cell>
            )}
            {isClone && (
              <Cell label="Ảnh đề (gắn gốc + mọi biến thể)">
                <ImageSlot url={shareImgDe} label="Dán ảnh đề" onChange={setShareImgDe} />
              </Cell>
            )}
            {method === 'text' && <div className="flex-1" />}

            {method === 'manual' ? (
              <>
                <button onClick={copyPrompt} className="h-[34px] rounded-md bg-slate-800 px-3 text-[13px] font-medium text-white hover:bg-slate-700">📋 {copied ? 'Đã copy' : 'Copy prompt'}</button>
                <button onClick={() => { if (!showPrompt && !promptTouched) setPromptDraft(buildPrompt()); setShowPrompt((s) => !s) }} title="Sửa prompt" className="h-[34px] rounded-md border border-slate-200 bg-white px-2.5 text-[13px] font-medium text-slate-500 hover:text-indigo-700">✎</button>
                <Cell label="JSON từ Gemini" className="min-w-[200px] flex-1">
                  <input value={json} onChange={(e) => applyJson(e.target.value)} className={`${inp} font-mono text-[12px]`} placeholder='Dán JSON…' />
                </Cell>
              </>
            ) : method === 'auto' ? (
              <>
                {/* Clone từ bài CÓ SẴN: đề đã nằm trong kho → không cần ảnh, không cần bước ①. */}
                {!presetGoc && (
                <Cell label="Ảnh/PDF">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => fileRef.current?.click()} title="Chọn ảnh/PDF từ máy" className="h-[34px] whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 text-[13px] font-medium text-slate-600 hover:border-indigo-400">📎 Chọn</button>
                    <button onClick={pasteClip} title="Dán ảnh từ clipboard (Ctrl+V)" className="h-[34px] whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 text-[13px] font-medium text-slate-600 hover:border-indigo-400">📋 Dán</button>
                  </div>
                  <input ref={fileRef} type="file" accept="image/*,application/pdf" multiple hidden onChange={(e) => e.target.files && addFiles(e.target.files)} />
                </Cell>
                )}
                {files.length > 0 && (
                  <div className="flex items-end gap-1.5 pb-0.5">
                    {files.map((f, i) => (
                      <div key={i} className="relative h-10 w-12 shrink-0 overflow-hidden rounded border border-slate-200 bg-slate-50">
                        {f.isImage ? <img src={`data:${f.mimeType};base64,${f.dataBase64}`} alt="" className="h-full w-full object-cover" />
                          : <div className="flex h-full items-center justify-center text-[9px] font-medium text-slate-500">PDF</div>}
                        <button onClick={() => setFiles((p) => p.filter((_, idx) => idx !== i))} className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded bg-white/90 text-[10px] text-rose-600">✕</button>
                      </div>
                    ))}
                  </div>
                )}
                {!isClone && (
                  <Cell label="Lời giải">
                    <div className="flex h-[34px] gap-0.5 rounded-md bg-slate-100 p-0.5" title="Bóc sẵn = tài liệu CÓ lời giải, chỉ bóc (người giải). AI giải = tài liệu chỉ có đề/đáp án, AI tự giải (cần duyệt).">
                      <button onClick={() => setGiaiAI(false)} className={`rounded px-2 text-[12px] font-medium ${!giaiAI ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>📄 Bóc sẵn</button>
                      <button onClick={() => setGiaiAI(true)} className={`rounded px-2 text-[12px] font-medium ${giaiAI ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-500'}`}>🤖 AI giải</button>
                    </div>
                  </Cell>
                )}
                {!isClone && (
                  <label className="flex h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-[13px] font-medium text-slate-600" title="Có hình → render trang & tự cắt hình (mỗi trang 1 lần gọi); Tắt → tách chữ thuần (rẻ/nhanh hơn)">
                    <input type="checkbox" checked={hasHinh} onChange={(e) => setHasHinh(e.target.checked)} />📐 Có hình
                  </label>
                )}
                {isClone ? (
                  <>
                    {/* 2 BƯỚC: ① bóc bài gốc để CHỐT chuẩn → ② clone theo gốc đã chốt (không phụ thuộc OCR nữa).
                        Clone từ bài có sẵn thì bỏ hẳn bước ① — đề đã chuẩn trong kho rồi. */}
                    {!presetGoc && (
                      <button onClick={runOcrGoc} disabled={!files.length || busy} className="h-[34px] rounded-md bg-slate-700 px-4 text-[13px] font-medium text-white shadow-sm hover:bg-slate-600 disabled:opacity-40" title="Bước 1: AI chỉ bóc BÀI GỐC từ ảnh — sửa/chốt cho chuẩn trước khi clone">{busy ? '⏳…' : '① Nhận bài gốc'}</button>
                    )}
                    <button onClick={runCloneFromGoc} disabled={!goc || busy} className="h-[34px] rounded-md bg-indigo-600 px-4 text-[13px] font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40" title={goc ? 'Bước 2: sinh biến thể theo BÀI GỐC đã chốt (dùng text gốc, không đọc lại ảnh)' : 'Nhận & chốt bài gốc trước đã'}>{busy ? '⏳…' : `② Clone theo bài gốc${goc ? '' : ' (chốt gốc trước)'}`}</button>
                  </>
                ) : (
                  <button onClick={hasHinh ? runAutoIngest : runAuto} disabled={!files.length || busy} className="h-[34px] rounded-md bg-indigo-600 px-4 text-[13px] font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40" title={hasHinh ? 'Tách câu + tự cắt & gắn hình' : 'Tách câu (chữ thuần)'}>{busy ? '⏳ Đang gọi…' : hasHinh ? '🪄 Tách câu + hình' : '🪄 Tách câu'}</button>
                )}
              </>
            ) : null}
          </div>
          {method === 'text' && (
            <div className="mt-2">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[12px] text-slate-400">Dán văn bản theo mẫu (Câu N. · Đề bài: · Đáp án: · Lời giải chi tiết:) — tách bằng code, không cần AI.</span>
                <button onClick={() => setTextInput(SAMPLE_TEXT)} className="text-[12px] font-medium text-indigo-600 hover:underline">Chèn mẫu</button>
              </div>
              <textarea value={textInput} onChange={(e) => setTextInput(e.target.value)} className={`${inp} h-32 font-mono text-[12px] leading-relaxed`} placeholder={'Câu 1.\nĐề bài: …\nĐáp án: …\nLời giải chi tiết: …'} />
              <button onClick={parseText} disabled={!textInput.trim()} className="mt-2 rounded-md bg-indigo-600 px-4 py-2 text-[13px] font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40">✂ Tách câu →</button>
            </div>
          )}
          {method === 'manual' && showPrompt && (
            <textarea value={promptDraft} onChange={(e) => { setPromptDraft(e.target.value); setPromptTouched(true) }} className={`${inp} mt-2 h-40 font-mono text-[12px] leading-relaxed`} />
          )}
          {parseErr && <p className="mt-1 text-[12px] text-amber-600">⚠ {parseErr}</p>}
          </div>

          {/* ── Preview / duyệt — chiếm hết chiều cao còn lại ── */}
          <div className="mt-1 flex min-h-0 flex-1 flex-col">
          {!parsed ? (
            <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-400">
              {method === 'text' ? 'Dán văn bản có cấu trúc rồi bấm “Tách câu”.' : method === 'manual' ? 'Dán JSON ở trên để xem trước.' : isClone ? 'Chọn ảnh bài gốc rồi bấm “① Nhận bài gốc”.' : 'Chọn ảnh/PDF rồi “Tách câu”.'}
            </div>
          ) : isClone ? (
            <div className="grid min-h-0 flex-1 grid-cols-2 gap-6">
              <div className="flex min-h-0 flex-col">
                <div className="mb-2 flex items-center gap-2">
                  <span className="rounded bg-indigo-50 px-2 py-0.5 text-[12px] font-semibold text-indigo-700" title="Dạng">📁 <TenCT ten={tenDang} /></span>
                  <span className="text-[13px] font-bold uppercase tracking-wide text-slate-700">Bài gốc</span>
                </div>
                <div className="min-h-0 flex-1">{goc && <CauEditor item={goc} fill onChange={(p) => setGoc((g) => g ? { ...g, ...p } : g)} />}</div>
              </div>
              <div className="flex min-h-0 flex-col">
                {showVariants ? (
                  <>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="text-[13px] font-bold uppercase tracking-wide text-slate-700">Biến thể {vi + 1}/{items.length}</span>
                        <label className="flex items-center gap-1.5 text-[13px] font-medium text-slate-600">
                          <input type="checkbox" checked={items[vi]?.approved ?? false} onChange={(e) => setItems((a) => a.map((x, idx) => idx === vi ? { ...x, approved: e.target.checked } : x))} />lấy câu này
                        </label>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => setVi((v) => Math.max(0, v - 1))} disabled={vi === 0} className="rounded-md border border-slate-200 px-2.5 py-1 text-[13px] font-medium text-slate-600 hover:border-indigo-300 disabled:opacity-30">← Trước</button>
                        <button onClick={() => setVi((v) => Math.min(items.length - 1, v + 1))} disabled={vi >= items.length - 1} className="rounded-md border border-slate-200 px-2.5 py-1 text-[13px] font-medium text-slate-600 hover:border-indigo-300 disabled:opacity-30">Sau →</button>
                      </div>
                    </div>
                    <div className="min-h-0 flex-1">
                      {items[vi] && <CauEditor item={items[vi]} fill onChange={(p) => setItems((a) => a.map((x, idx) => idx === vi ? { ...x, ...p } : x))} />}
                    </div>
                  </>
                ) : items.length === 0 ? (
                  /* Đã chốt gốc, CHƯA clone → nhắc bước ② + nút clone ngay tại chỗ. */
                  <div className="flex min-h-0 flex-1 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 px-6 text-center">
                    <span className="text-3xl">✍️</span>
                    <span className="mt-2 text-sm font-semibold text-slate-600">Sửa &amp; chốt bài gốc bên trái</span>
                    <span className="mt-0.5 text-[12px] text-slate-400">chuẩn rồi bấm nút dưới để sinh <b>{soBienThe}</b> biến thể theo đúng bài gốc.</span>
                    <div className="mt-3 flex gap-2">
                      <button onClick={runCloneFromGoc} disabled={busy} className="rounded-md bg-indigo-600 px-4 py-2 text-[13px] font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40">{busy ? '⏳ Đang clone…' : '② Clone ngay (API)'}</button>
                      {presetGoc && (
                        <button onClick={queueClone} disabled={busy} title="Không gọi API ngay — Claude Code xử lý theo lô sau, rẻ hơn, kết quả vào Chờ duyệt" className="rounded-md border border-violet-300 bg-violet-50 px-4 py-2 text-[13px] font-medium text-violet-700 shadow-sm hover:bg-violet-100 disabled:opacity-40">{busy ? '⏳…' : '📥 Đưa vào hàng đợi'}</button>
                      )}
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setShowVariants(true)} className="flex min-h-0 flex-1 flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 text-indigo-700 transition hover:bg-indigo-50">
                    <span className="text-3xl">✨</span>
                    <span className="mt-2 text-sm font-semibold">Clone — bày {items.length} biến thể</span>
                    <span className="text-[12px] text-indigo-400">bấm để duyệt & sửa từng câu →</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col">
              {/* Pager 1-câu: chỉ hiện câu đang xem + Trước/Sau */}
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="rounded bg-indigo-50 px-2 py-0.5 text-[12px] font-semibold text-indigo-700" title="Dạng">📁 <TenCT ten={tenDang} /></span>
                  <span className="text-[13px] font-bold uppercase tracking-wide text-slate-700">Câu {bIdx + 1}/{items.length}</span>
                  <label className="flex items-center gap-1.5 text-[13px] font-medium text-slate-600">
                    <input type="checkbox" checked={items[bIdx]?.approved ?? false} onChange={(e) => patchItem(bIdx, { approved: e.target.checked })} /> lấy câu này
                  </label>
                  <span className="text-[12px] text-slate-400">· <b className="text-slate-600">{nApproved}</b> sẽ lưu</span>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setVi(bIdx - 1)} disabled={bIdx === 0} className="rounded-md border border-slate-200 px-2.5 py-1 text-[13px] font-medium text-slate-600 hover:border-indigo-300 disabled:opacity-30">← Trước</button>
                  <button onClick={() => setVi(bIdx + 1)} disabled={bIdx >= items.length - 1} className="rounded-md border border-slate-200 px-2.5 py-1 text-[13px] font-medium text-slate-600 hover:border-indigo-300 disabled:opacity-30">Sau →</button>
                </div>
              </div>
              <div className="min-h-0 flex-1">
                {items[bIdx] && <CauEditor item={items[bIdx]} fill onChange={(p) => patchItem(bIdx, p)} />}
              </div>
              {/* Sửa ranh giới câu khi AI tách lệch */}
              <div className="mt-2 flex shrink-0 flex-wrap items-center gap-3 px-1 text-[12px] font-medium text-slate-400">
                {bIdx > 0 && <button onClick={() => { mergeUp(bIdx); setVi(bIdx - 1) }} title="Nhập câu này vào câu trên" className="hover:text-indigo-600">⬆ Gộp vào câu trên</button>}
                <button onClick={() => { insertAfter(bIdx); setVi(bIdx + 1) }} title="Chèn 1 câu trống ngay dưới (tách tay)" className="hover:text-indigo-600">+ Tách câu dưới</button>
                <button onClick={() => { setItems((a) => [...a, blank()]); setVi(items.length) }} className="hover:text-indigo-600">+ Thêm câu cuối</button>
                <button onClick={() => removeItem(bIdx)} className="ml-auto hover:text-rose-600">Xoá câu này</button>
              </div>
            </div>
          )}
          {error && <p className="mt-2 shrink-0 text-xs text-rose-600">{error}</p>}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-6 py-4">
          {parsed && <span className="mr-auto text-[13px] text-slate-500"><b>{nApproved}</b> câu sẽ lưu</span>}
          {isClone && (
            <span className="text-[12px] text-slate-500" title="spec-kho-cau-hoi §8 Q5/Q11 (Thùy 17–18/11): clone không còn đường duyệt thẳng — lưu chưa duyệt, qua bước kiểm (Claude giải độc lập, đáp số có nhân chứng thứ hai) rồi mới vào kho.">
              Clone lưu ở trạng thái chờ kiểm
            </span>
          )}
          <button onClick={onClose} className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">Huỷ</button>
          <button onClick={save} disabled={!canSave || saving} className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40">{saving ? 'Đang lưu…' : duyetLuon ? `Lưu & duyệt ${nApproved} câu` : `Lưu ${nApproved} câu`}</button>
        </div>
      </div>
    </div>
  )
}

// Card preview + sửa trực tiếp 1 câu (đề · đáp án · đáp án chi tiết)
export function CauEditor({ item, label, onChange, onToggle, fill }: {
  item: ReviewItem; label?: string; onChange: (p: Partial<ReviewItem>) => void; onToggle?: (v: boolean) => void; fill?: boolean
}) {
  const [edit, setEdit] = useState(false)
  const dim = onToggle && !item.approved
  const cls = `rounded-xl border p-4 ${item.isGoc ? 'border-emerald-200 bg-emerald-50/40' : dim ? 'border-slate-200 bg-slate-50 opacity-60' : 'border-slate-200 bg-white'}`
  const lbl = 'mb-1 block text-[13px] font-bold uppercase tracking-wide text-slate-700'
  const hasOpts = !!(item.luaChon && item.luaChon.length)
  const letterOf = (i: number) => String.fromCharCode(65 + i)
  const isCorrect = (i: number) => item.dap_an.trim().toUpperCase() === letterOf(i)
  const setOpt = (i: number, v: string) => { const arr = [...(item.luaChon ?? [])]; arr[i] = v; onChange({ luaChon: arr }) }
  const optsEdit = (
    <div>
      <label className={lbl}>Phương án (bấm chữ cái = đáp án đúng)</label>
      <div className="grid grid-cols-2 gap-2">
        {(item.luaChon ?? []).map((opt, i) => (
          <div key={i} className="flex items-center gap-2">
            <button onClick={() => onChange({ dap_an: letterOf(i) })} className={`h-8 w-8 shrink-0 rounded-md text-[13px] font-bold ${isCorrect(i) ? 'bg-emerald-500 text-white' : 'border border-slate-300 text-slate-500 hover:border-emerald-400'}`}>{letterOf(i)}</button>
            <input value={opt} onChange={(e) => setOpt(i, e.target.value)} className={inp} />
          </div>
        ))}
      </div>
    </div>
  )

  const header = (
    <div className="mb-1 flex items-center justify-between gap-2">
      {onToggle
        ? <label className="flex items-center gap-1.5 text-[13px] font-medium text-slate-600"><input type="checkbox" checked={item.approved} onChange={(e) => onToggle(e.target.checked)} />{label}</label>
        : <span className="text-[13px] font-bold uppercase tracking-wide text-slate-700">{label ?? ''}</span>}
      <button onClick={() => setEdit((v) => !v)} className="rounded-md px-2 py-0.5 text-[12px] font-medium text-slate-400 hover:bg-slate-100 hover:text-indigo-600">{edit ? '✓ Xong' : '✎ Sửa'}</button>
    </div>
  )

  if (!edit) {
    const box = 'rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2 text-[16px] leading-loose'
    const ilbl = 'mr-2 text-[11px] font-bold uppercase tracking-wide text-slate-400'
    const deBox = <div className={`${box} text-slate-800`}><span className={ilbl}>Đề</span><MathText>{item.noi_dung}</MathText></div>
    const deImg = <ImageSlot url={item.anhDe} label="Ảnh đề" onChange={(v) => onChange({ anhDe: v })} />
    const dapAn = hasOpts ? (
      <div>
        <div className="mb-1 text-[12px] font-bold uppercase tracking-wide text-slate-600">Phương án — đúng: <span className="text-emerald-700">{item.dap_an || '?'}</span></div>
        <div className="grid grid-cols-2 gap-2">
          {item.luaChon!.map((opt, i) => (
            <div key={i} className={`flex items-center gap-2 rounded-md border px-3 py-2 text-[16px] leading-relaxed ${isCorrect(i) ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 bg-slate-50/50'}`}>
              <span className={`font-bold ${isCorrect(i) ? 'text-emerald-700' : 'text-slate-500'}`}>{letterOf(i)}.</span>
              <span className="min-w-0 flex-1 text-slate-800"><MathText>{opt}</MathText></span>
              {isCorrect(i) && <span className="text-emerald-600">✓</span>}
            </div>
          ))}
        </div>
      </div>
    ) : (
      <div className={`${box} text-slate-800`}><span className={ilbl}>Đáp án</span><MathText>{item.dap_an || '—'}</MathText></div>
    )
    const lgImg = <ImageSlot url={item.anhDapAn} label="Ảnh giải" onChange={(v) => onChange({ anhDapAn: v })} />
    const lgBox = (full: boolean) => <div className={`lg-dong ${box} text-slate-700 ${full ? 'min-h-0 flex-1 overflow-auto' : ''}`}><span className={ilbl}>Lời giải</span><MathText>{item.loi_giai || '—'}</MathText></div>
    // Quy tắc ảnh: ảnh đề DƯỚI đề–TRÊN đáp án · ảnh giải TRÊN CÙNG phần lời giải.
    // FILL: trái = đề + ảnh đề + đáp án · phải = ảnh giải + lời giải (tận dụng bề ngang)
    if (fill) return (
      <div className={`flex h-full flex-col ${cls}`}>
        {header}
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-3">
          <div className="flex min-h-0 flex-col gap-2 overflow-auto pr-1">{deBox}{deImg}{dapAn}</div>
          <div className="flex min-h-0 flex-col gap-2">{lgImg}{lgBox(true)}</div>
        </div>
      </div>
    )
    return (
      <div className={cls}>
        {header}{deBox}
        <div className="mt-2">{deImg}</div>
        <div className="mt-2">{dapAn}</div>
        <div className="mt-2 flex flex-col gap-2">{lgImg}{lgBox(false)}</div>
      </div>
    )
  }

  // EDIT mode
  if (fill) {
    return (
      <div className={`flex h-full flex-col ${cls}`}>
        {header}
        <div className="flex min-h-0 flex-1 flex-col gap-2.5">
          <div className="shrink-0">
            <label className={lbl}>Đề</label>
            <MathTextarea rows={1} autoMaxPx={200} value={item.noi_dung} onChange={(v) => onChange({ noi_dung: v })} className={`${inp} w-full resize-none leading-relaxed`} />
            <div className="mt-1.5"><ImageSlot url={item.anhDe} label="Ảnh đề" onChange={(v) => onChange({ anhDe: v })} /></div>
          </div>
          <div className="shrink-0">
            {hasOpts ? optsEdit : (<><label className={lbl}>Đáp án</label><input value={item.dap_an} onChange={(e) => onChange({ dap_an: e.target.value })} className={inp} /></>)}
          </div>
          <div className="flex min-h-0 flex-1 flex-col">
            <label className={lbl}>Đáp án chi tiết</label>
            <div className="mb-1.5"><ImageSlot url={item.anhDapAn} label="Ảnh giải" onChange={(v) => onChange({ anhDapAn: v })} /></div>
            <SolutionField value={item.loi_giai} onChange={(v) => onChange({ loi_giai: v })} wrapClassName="min-h-0 flex-1" taClassName={`${inp} min-h-0 flex-1 resize-none leading-relaxed`} />
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className={cls}>
      {header}
      <label className={lbl}>Đề</label>
      <MathTextarea value={item.noi_dung} onChange={(v) => onChange({ noi_dung: v })} className={`${ta} min-h-[80px]`} />
      {hasOpts ? (
        <>
          <div className="mt-2">{optsEdit}</div>
          <div className="mt-2"><label className={lbl}>Đáp án chi tiết</label><SolutionField value={item.loi_giai} onChange={(v) => onChange({ loi_giai: v })} taClassName={`${ta} min-h-[44px]`} /></div>
        </>
      ) : (
        <div className="mt-2 grid grid-cols-2 gap-3">
          <div><label className={lbl}>Đáp án</label><input value={item.dap_an} onChange={(e) => onChange({ dap_an: e.target.value })} className={inp} /></div>
          <div><label className={lbl}>Đáp án chi tiết</label><SolutionField value={item.loi_giai} onChange={(v) => onChange({ loi_giai: v })} taClassName={`${ta} min-h-[44px]`} /></div>
        </div>
      )}
    </div>
  )
}

function Cell({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col ${className ?? ''}`}>
      <span className="mb-1 text-[12px] font-bold uppercase tracking-wide text-slate-700">{label}</span>
      {children}
    </div>
  )
}

function MethodBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} className={`rounded-md px-3 py-1 text-[13px] font-medium transition ${active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{children}</button>
  )
}

// Textarea tự co cao theo nội dung (đề ngắn → thấp), tối đa maxPx rồi cuộn.
// 09-03: ô Đề đã chuyển sang MathTextarea (prop autoMaxPx làm cùng việc) → KHÔNG còn chỗ dùng trong file này.
// Giữ + export chờ Thùy gật mới xoá (Luật xoá).
export function AutoTextarea({ value, onChange, className, maxPx }: { value: string; onChange: (v: string) => void; className?: string; maxPx?: number }) {
  const ref = useRef<HTMLTextAreaElement>(null)
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, maxPx ?? 100000)}px`
  }, [value, maxPx])
  return <textarea ref={ref} rows={1} value={value} onChange={(e) => onChange(e.target.value)} className={className} />
}

// Ô "Đáp án chi tiết" (lời giải) + CHÈN ẢNH INLINE: upload / dán clipboard / cắt-PDF → chèn markdown
// ![](url) NGAY TẠI CON TRỎ trong lời giải. MathText render ![](url) sẵn (màn + preview) → hình hiện
// thẳng trong bài giải. Dùng khi clone bài có hình rồi bổ sung hình vào lời giải sau ("upload ảnh xong
// lấy link đặt vào bài giải"). Chèn được NHIỀU hình, ở bất kỳ vị trí nào trong lời giải.
export function SolutionField({ value, onChange, taClassName, wrapClassName }: { value: string; onChange: (v: string) => void; taClassName: string; wrapClassName?: string }) {
  const taRef = useRef<HTMLTextAreaElement>(null)
  return (
    <div className={`flex min-h-0 flex-col ${wrapClassName ?? ''}`}>
      <ImgInsertBar taRef={taRef} value={value} onChange={onChange} className="mb-1" />
      <MathTextarea ref={taRef} value={value} onChange={onChange} wrapClassName="flex min-h-0 flex-1 flex-col"
        onPaste={(e) => { const f = Array.from(e.clipboardData.files).find((x) => x.type.startsWith('image/')); if (f) { e.preventDefault(); e.stopPropagation(); void insertImageAtCursor(f, taRef, value, onChange).catch((err: any) => alert('Upload ảnh lỗi: ' + (err?.message ?? err))) } }}
        className={taClassName} />
    </div>
  )
}

// Ảnh đề/đáp án: click chọn file HOẶC bấm vào ô rồi Ctrl+V dán ảnh → UPLOAD Supabase Storage, DB chỉ lưu URL.
export function ImageSlot({ url, label, onChange }: { url: string | null; label: string; onChange: (v: string | null) => void }) {
  const ref = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [crop, setCrop] = useState(false)
  const load = async (f: File | null | undefined) => {
    if (!f || !f.type.startsWith('image/')) return
    setBusy(true)
    try { onChange(await uploadKhoImage(f)) }
    catch (e: any) { alert('Upload ảnh lỗi: ' + (e?.message ?? e)) }
    finally { setBusy(false) }
  }
  const onPaste = (e: React.ClipboardEvent) => {
    const f = Array.from(e.clipboardData.files).find((x) => x.type.startsWith('image/'))
    if (f) { e.preventDefault(); e.stopPropagation(); void load(f) } // stopPropagation: KHÔNG để listener ảnh-AI ngoài cùng cũng nuốt
  }
  async function pasteClip() {
    try { const f = await readClipboardImageFile(); if (f) void load(f); else alert('Clipboard không có ảnh — copy ảnh trước.') }
    catch (e: any) { alert(e?.message ?? String(e)) }
  }
  if (url) return (
    <div className="relative inline-block max-w-full self-center">
      <img src={url} alt={label} className="max-h-52 w-auto max-w-full rounded-lg border border-slate-200 bg-white" />
      <button onClick={() => onChange(null)} title="Gỡ ảnh" className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-[12px] text-rose-500 shadow hover:bg-rose-50">✕</button>
    </div>
  )
  return (
    <div className="inline-flex shrink-0 items-center gap-1 self-start" onPaste={onPaste}>
      <button type="button" onClick={() => !busy && ref.current?.click()} disabled={busy}
        title={`${label} — chọn ảnh từ máy`}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-dashed border-slate-300 px-2.5 py-1 text-[12px] font-medium text-slate-400 transition hover:border-indigo-400 hover:text-indigo-500 disabled:opacity-60">
        <span>{busy ? '⏳' : '🖼'}</span><span>{busy ? 'Đang tải ảnh…' : `${label} — chọn`}</span>
      </button>
      <button type="button" onClick={() => !busy && pasteClip()} disabled={busy} title="Dán ảnh từ clipboard (Ctrl+V)"
        className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-dashed border-slate-300 px-2 py-1 text-[12px] font-medium text-slate-400 transition hover:border-indigo-400 hover:text-indigo-500 disabled:opacity-60">📋 Dán</button>
      <button type="button" onClick={() => !busy && setCrop(true)} disabled={busy} title="Cắt hình từ PDF/ảnh (render DPI cao, kéo khoanh vùng)"
        className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-dashed border-slate-300 px-2 py-1 text-[12px] font-medium text-slate-400 transition hover:border-indigo-400 hover:text-indigo-500 disabled:opacity-60">✂️ Cắt PDF</button>
      <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => { void load(e.target.files?.[0]); e.target.value = '' }} />
      {crop && <PdfCropper title={`${label} — cắt từ PDF/ảnh`} onClose={() => setCrop(false)} onCrop={async (f) => { await load(f); setCrop(false) }} />}
    </div>
  )
}
