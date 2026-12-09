// BTVN + ÔN TẬP cho 1 buổi đã gán lớp — giáo trình BẢN ĐỒ MỚI (riêng, không dùng OnTapConfirmScreen/ontap.ts cũ).
// Giống nhịp cũ: gán buổi chỉ tạo giáo trình buổi; phiếu BTVN làm ở bước này, xem trước rồi Xác nhận mới tạo.
// ⭐ BTVN 3 PHẦN (Thùy 13/11, spec-muc-tieu-tuan.md §8.1 · mig 202611131755): phần LUYỆN LẠI buổi trước / buổi trước nữa được SOẠN
// trong giáo trình gốc (builder, chế độ BTVN). Màn này chỉ CHÉP: bài của buổi này + phần luyện lại đã soạn; GV soát, ✕ bỏ câu nếu cần.
// Ôn tập thêm (GV tick tay): tối đa CAP_NHOM_ON_TAP nhóm cũ hơn, máy gợi ý SO_CAU_ON_TAP câu/nhóm; mặc định không chọn.
import { useEffect, useState } from 'react'
import { noiDung, goiY, onTapXep, trichBuoiBdm, cauCuaBuoi, loiDoc, CAP_NHOM_ON_TAP, SO_CAU_ON_TAP, type NdBuoi, type UngVienXep } from '../../../lib/tailieuBdm'
import { fetchCausCuaTaiLieu, renumberBuoiLop, updateTaiLieu, anhPhaiCua, DEFAULT_BTVN_LINES, type TaiLieuNhanhCtx, type CauHinh } from '../../../lib/tailieu'
import type { CheDoHinh } from '../../../lib/kho/hinhGiaoTrinh'
import { AnhMmEditCtx, AnhMmCtx, AnhPhaiCtx } from '../anhMmCtx'
import type { CauHoi } from '../../../lib/kho/api'
import { useStore } from '../../../store/useStore'
import { cauItemParts, CauFlow, CHROME_CSS } from '../PrintView'
import { KhoiCau, type CfgCau } from './BuilderBanDoMoi'
import ChonCauBdm from './ChonCauBdm'
import { bdmCuaMon } from '../../../lib/kho/banDoMoi'
import { TenCT } from '../../kho/ui'

// Luyện lại + Ôn tập CÓ cấu hình in theo câu như mọi builder (Thùy 26/11, spec §2.7): dòng cả bài · cột · chế độ hình · cỡ ảnh · hình phải.
// Khởi tạo từ cau_hinh của giáo trình gốc (câu cùng giáo trình đã có sẵn), sửa ở đây, GHI vào phiếu BTVN vừa tạo (cau_hinh của phiếu) lúc Xác nhận.
// Mặc định đề xuất SO_CAU_ON_TAP (2) câu / nhóm; GV đổi số theo loại + Gợi ý lại, hoặc ✎ Chọn câu / ✕ như builder.
const SO_ON_TAP_MAC_DINH: Record<string, number> = { trac_nghiem: SO_CAU_ON_TAP, tra_loi_ngan: 0, tu_luan: 0 }
type KhoiLui = { phanId: string; bac: number; buoi: string | null; nhom: string; ten: string | null; caus: string[] }

export default function BtvnOnTapBdm({ tl, masterId, buoiId, tenBuoi, lopId, tenLop, ngay, khoi, onClose, onDone }: {
  tl: TaiLieuNhanhCtx; masterId: string; buoiId: string; tenBuoi: string; lopId: string; tenLop: string; ngay: string; khoi: string
  onClose: () => void; onDone: () => void
}) {
  const [buoi, setBuoi] = useState<NdBuoi | null>(null)
  const [ungVien, setUngVien] = useState<UngVienXep[]>([])
  const [xepTheoMastery, setXepTheoMastery] = useState(false)
  const [chon, setChon] = useState<{ nhom: string; ten: string | null; caus: string[] }[]>([])
  const [cauMap, setCauMap] = useState<Map<string, CauHoi>>(new Map())
  const [gv, setGv] = useState(false)
  const [busy, setBusy] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const [chonCau, setChonCau] = useState<string | null>(null) // nhóm đang mở hộp "✎ Chọn câu"
  // lui = phần luyện lại đã soạn trong giáo trình gốc (GV bỏ bớt câu được trước khi tạo phiếu).
  const [lui, setLui] = useState<KhoiLui[]>([])
  const [ch, setCh] = useState<CauHinh>({})
  const capNhatCh = (f: (x: CauHinh) => CauHinh) => setCh((x) => f(x))
  const cfg: CfgCau = {
    lines: ch.btvnLinesByCau ?? {}, cols: ch.colByCau ?? {}, cheDo: (ch.hinhCheDoByCau ?? {}) as Record<string, CheDoHinh>,
    onLine: (m, n) => capNhatCh((x) => ({ ...x, btvnLinesByCau: { ...(x.btvnLinesByCau ?? {}), [m]: n } })),
    onLineAll: (ms, n) => capNhatCh((x) => { const l = { ...(x.btvnLinesByCau ?? {}) }; ms.forEach((m) => { l[m] = n }); return { ...x, btvnLinesByCau: l } }),
    onCol: (m, n) => capNhatCh((x) => ({ ...x, colByCau: { ...(x.colByCau ?? {}), [m]: n } })),
    onCheDo: (m, v) => capNhatCh((x) => ({ ...x, hinhCheDoByCau: { ...(x.hinhCheDoByCau ?? {}), [m]: v } })),
  }
  const onAnhMm = (m: string, v: { pct: number; mm: number } | null) => capNhatCh((x) => {
    const mm = { ...(x.anhMmByCau ?? {}) }, pct = { ...(x.anhPctByCau ?? {}) }
    if (v && v.mm > 0) { mm[m] = v.mm; pct[m] = v.pct } else { delete mm[m]; delete pct[m] }
    return { ...x, anhMmByCau: mm, anhPctByCau: pct }
  })

  async function napCau(ms: string[]) {
    const can = ms.filter((m) => !cauMap.has(m))
    if (!can.length) return
    const rows = await fetchCausCuaTaiLieu(tl, can)
    setCauMap((m) => { const x = new Map(m); rows.forEach((c) => x.set(c.ma_cau, c)); return x })
  }
  useEffect(() => {
    (async () => {
      try {
        const [nd, uv] = await Promise.all([noiDung(masterId, buoiId), onTapXep(masterId, buoiId, lopId)])
        const b = nd.buoi[0] ?? null
        const l = (b?.on_tap ?? []).filter((o) => o.lui_bac && o.caus.length).map((o) => ({ phanId: o.phan_id, bac: o.lui_bac!, buoi: o.lui_buoi ?? null, nhom: o.id, ten: o.ten, caus: o.caus }))
        setCh((nd.tai_lieu?.cau_hinh ?? {}) as CauHinh)
        setBuoi(b); setUngVien(uv.ds); setXepTheoMastery(uv.xepTheoMastery); setLui(l)
        if (b) await napCau([...b.nhom.flatMap((n) => n.btvn?.caus ?? []), ...l.flatMap((k) => k.caus)])
      } catch (e) { setLoi(loiDoc(e)) }
    })()
  }, [masterId, buoiId, lopId]) // eslint-disable-line

  const cauNay = (n: NdBuoi['nhom'][number]) => n.btvn?.caus ?? []
  const cauLui = lui.flatMap((k) => k.caus)
  const nhomLui = new Set(lui.map((k) => k.nhom))
  const ungVienHien = ungVien.filter((u) => !nhomLui.has(u.nhom))

  // Câu né khi gợi ý ôn tập: mọi câu của buổi (luyện + BTVN) + câu luyện lại + câu ôn tập của nhóm khác đã chọn.
  const tru = (khac: string | null) => [...(buoi ? cauCuaBuoi(buoi) : []), ...cauLui, ...chon.filter((c) => c.nhom !== khac).flatMap((c) => c.caus)]
  async function batNhom(u: UngVienXep) {
    setLoi(null)
    if (chon.some((c) => c.nhom === u.nhom)) { setChon((s) => s.filter((c) => c.nhom !== u.nhom)); return }
    if (chon.length >= CAP_NHOM_ON_TAP) { setLoi(`Tối đa ${CAP_NHOM_ON_TAP} nhóm ôn tập mỗi phiếu.`); return }
    try {
      const ds = await goiYOnTap(u.nhom)
      setChon((s) => [...s, { nhom: u.nhom, ten: u.ten, caus: ds }])
    } catch (e) { setLoi(loiDoc(e)) }
  }
  async function goiYOnTap(nhom: string) {
    const ds = await goiY(nhom, null, { _tong: SO_CAU_ON_TAP }, tru(nhom))
    await napCau(ds)
    return ds
  }
  // "↻ Gợi ý" theo số câu từng loại GV đặt (như builder): lấy câu ÍT DÙNG NHẤT, né câu của buổi + câu đang có ở nhóm này (để ra bộ khác).
  async function goiYLai(nhom: string, so: Record<string, number>) {
    setLoi(null)
    try {
      const cu = chon.find((c) => c.nhom === nhom)?.caus ?? []
      const ds = await goiY(nhom, null, so, [...tru(nhom), ...cu])
      await napCau(ds)
      setChon((s) => s.map((c) => c.nhom === nhom ? { ...c, caus: ds.length ? ds : c.caus } : c))
      if (!ds.length) setLoi('Nhóm này hết câu khác để gợi ý.')
    } catch (e) { setLoi(loiDoc(e)) }
  }
  const xoaCau = (nhom: string, m: string) => setChon((s) => s.map((c) => c.nhom === nhom ? { ...c, caus: c.caus.filter((x) => x !== m) } : c))
  async function datCau(nhom: string, ms: string[]) {
    await napCau(ms)
    setChon((s) => s.map((c) => c.nhom === nhom ? { ...c, caus: ms } : c))
  }
  async function xacNhan() {
    setBusy(true); setLoi(null)
    try {
      const luiCo = lui.filter((k) => k.caus.length > 0)
      const phieu = luiCo.length && buoi ? {
        nay: buoi.nhom.map((n) => ({ nhom: n.id, caus: cauNay(n) })).filter((n) => n.caus.length > 0),
        lui: luiCo.map((k) => ({ bac: k.bac, buoi: k.buoi, nhom: k.nhom, caus: k.caus })),
      } : undefined
      const doc = await trichBuoiBdm(masterId, buoiId, { lopId, ngay, khoi, tenLop, tenBuoi, loai: 'btvn', phieu, onTap: chon.filter((c) => c.caus.length > 0).map((c) => ({ nhom: c.nhom, caus: c.caus })) })
      await updateTaiLieu(doc.id, { cau_hinh: ch })   // cấu hình in (kể cả câu luyện lại / ôn tập vừa chỉnh) theo phiếu
      useStore.getState().enqueueLinkGen(doc.id, doc.loai)
      for (const d of await renumberBuoiLop(lopId)) useStore.getState().enqueueLinkGen(d.id, d.loai)
      onDone()
    } catch (e) { setLoi(loiDoc(e)) } finally { setBusy(false) }
  }

  let bno = 0
  const item = (m: string) => {
    const c = cauMap.get(m)
    if (!c) return null
    bno += 1
    return { key: m, cols: ch.colByCau?.[m] ?? 1, ...cauItemParts({ no: bno, c, gv, lines: gv ? 0 : (ch.btvnLinesByCau?.[m] ?? DEFAULT_BTVN_LINES), cheDoHinh: ch.hinhCheDoByCau?.[m] }) }
  }
  type Items = Parameters<typeof CauFlow>[0]['items']
  const nhomGoc = (buoi?.nhom ?? []).filter((n) => n.btvn?.caus.length)
  const nhomBtvn = nhomGoc.filter((n) => cauNay(n).length)
  const luiHien = lui.filter((k) => k.caus.length)

  return (
    <AnhMmEditCtx.Provider value={{ mm: ch.anhMmByCau ?? {}, pct: ch.anhPctByCau ?? {}, set: onAnhMm, baChe: false, phai: anhPhaiCua(ch, tl.nhanh ?? null), setPhai: (m, v) => capNhatCh((x) => ({ ...x, anhPhaiByCau: { ...(x.anhPhaiByCau ?? {}), [m]: v } })) }}>
    <AnhMmCtx.Provider value={ch.anhMmByCau ?? {}}>
    <AnhPhaiCtx.Provider value={anhPhaiCua(ch, tl.nhanh ?? null)}>
    <div className="fixed inset-0 z-[80] flex flex-col bg-white">
      <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-3">
        <div>
          <p className="text-[15px] font-semibold text-slate-900">BTVN + Ôn tập · {tenLop} · {tenBuoi}</p>
          <p className="text-[12px] text-slate-400">Phiếu = bài của buổi này + phần luyện lại đã soạn trong giáo trình. Soát, bấm Xác nhận mới tạo phiếu BTVN của lớp.</p>
        </div>
        <button onClick={onClose} disabled={busy} className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 overflow-hidden">
        <div className="min-h-0 overflow-auto border-r border-slate-200 bg-[#fafafb] p-5">
          <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-slate-500">Luyện lại buổi trước · {cauLui.length} câu</div>
          <div className="mb-5 space-y-1.5">
            {lui.length === 0
              ? <div className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-[12px] italic text-slate-400">Buổi này chưa soạn phần luyện lại. Soạn ở builder giáo trình: chế độ 📝 BTVN → “Luyện lại buổi trước / buổi trước nữa”.</div>
              : lui.map((k) => (
                <div key={k.phanId} className="rounded-lg border border-slate-200 bg-white">
                  <KhoiCau tieuDe={`${k.bac === 1 ? 'Buổi trước' : 'Buổi trước nữa'} · ${k.ten ?? k.nhom} · ${k.caus.length} câu`} mau="amber" btvn caus={k.caus} cauMap={cauMap} cfg={cfg} chiXem={false}
                    onXoa={(m) => setLui((s) => s.map((x) => x.phanId === k.phanId ? { ...x, caus: x.caus.filter((y) => y !== m) } : x))}
                    onDoi={(ds) => setLui((s) => s.map((x) => x.phanId === k.phanId ? { ...x, caus: ds } : x))} />
                </div>
              ))}
          </div>
          <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-slate-500">Ôn tập thêm · chọn tối đa {CAP_NHOM_ON_TAP} nhóm đã học ở các buổi trước</div>
          <p className="mb-3 text-[12px] text-slate-400">{xepTheoMastery ? 'Xếp theo mức nắm HIỆN TẠI của lớp (mastery ET + MT): nhóm lớp đang yếu lên đầu, nhóm chưa đo ở giữa, nhóm đã đạt ở cuối.' : 'Chưa xếp được theo mức nắm của lớp — GV tự chọn nhóm.'} Mỗi nhóm máy đề xuất {SO_CAU_ON_TAP} câu (đổi số câu từng loại + ↻ Gợi ý, hoặc ✎ Chọn câu / ✕ như giáo trình). Không chọn = phiếu không có ôn tập thêm.</p>
          {ungVienHien.length === 0
            ? <div className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-[12px] italic text-slate-400">Không có nhóm nào ở các buổi trước (hoặc đều đã học lại ở buổi này / đã nằm trong phần luyện lại).</div>
            : <div className="space-y-1.5">
              {ungVienHien.map((u) => {
                const c = chon.find((x) => x.nhom === u.nhom)
                return (
                  <div key={u.nhom} className={`rounded-lg border bg-white px-3 py-2 ${c ? 'border-violet-300 ring-1 ring-violet-200' : 'border-slate-200'}`}>
                    <label className="flex cursor-pointer items-center gap-2">
                      <input type="checkbox" checked={!!c} onChange={() => batNhom(u)} />
                      <span className="min-w-0 flex-1 text-[13px] font-medium text-slate-800"><TenCT ten={u.ten ?? u.nhom} /></span>
                      {xepTheoMastery && (
                        u.diem == null
                          ? <span className="shrink-0 rounded bg-slate-100 px-1.5 text-[10.5px] text-slate-500" title="Lớp chưa có số đo cho nhóm này (không phải yếu)">chưa đo</span>
                          : <span className={`shrink-0 rounded px-1.5 text-[10.5px] font-semibold ${u.muc === 'yeu' ? 'bg-rose-100 text-rose-700' : u.muc === 'can_luyen' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}
                              title={`Điểm nắm TB ${u.diem.toFixed(2)} · ${u.so_hs_do}/${u.so_hs} em đã được đo`}>{u.pct_dat ?? 0}% đạt · {u.muc === 'yeu' ? 'yếu' : u.muc === 'can_luyen' ? 'cần luyện' : 'đạt'}</span>
                      )}
                      <span className="shrink-0 text-[11px] text-slate-400">{u.buoi}</span>
                    </label>
                    {c && (
                      <div className="mt-1.5 rounded-md border border-violet-100 bg-violet-50/30">
                        <KhoiCau tieuDe={`Ôn tập · ${c.caus.length} câu`} mau="sky" btvn caus={c.caus} cauMap={cauMap} cfg={cfg} chiXem={false} soMacDinh={SO_ON_TAP_MAC_DINH}
                          onXoa={(m) => xoaCau(u.nhom, m)}
                          onDoi={(ds) => setChon((s) => s.map((x) => x.nhom === u.nhom ? { ...x, caus: ds } : x))}
                          onGoiY={(so) => goiYLai(u.nhom, so)}
                          onChonCau={() => setChonCau(u.nhom)} />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>}
        </div>
        <div className="flex min-h-0 flex-col overflow-hidden">
          <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2">
            <span className="text-[12px] font-semibold uppercase tracking-wide text-slate-400">Xem trước phiếu BTVN</span>
            <span className="ml-auto flex gap-0.5 rounded-md bg-slate-100 p-0.5">
              <button onClick={() => setGv(false)} className={`rounded px-2 py-0.5 text-[11px] font-medium ${!gv ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}>Bản học sinh</button>
              <button onClick={() => setGv(true)} className={`rounded px-2 py-0.5 text-[11px] font-medium ${gv ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}>Bản GV</button>
            </span>
          </div>
          <div className="min-h-0 flex-1 overflow-auto bg-slate-100 p-5">
            <style>{CHROME_CSS}</style>
            <div className="mx-auto max-w-[640px] rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="pv-bt-head"><div className="pv-bt-titlewrap"><div className="pv-bt-title">{tenBuoi}{gv ? ' · Đáp án' : ''}</div></div></div>
              {!buoi ? <p className="text-center text-[13px] text-slate-400">Đang tải…</p>
                : nhomBtvn.length === 0 && luiHien.length === 0 && chon.length === 0 ? <p className="text-center text-[13px] italic text-slate-400">Phiếu chưa có câu nào.</p>
                : null}
              {nhomBtvn.map((n) => (
                <div key={n.phan_id} className="pv-sec">
                  <h2 className="pv-h-dang">Nhóm {n.stt}: <TenCT ten={n.ten ?? ''} /></h2>
                  <CauFlow items={cauNay(n).map(item).filter(Boolean) as Items} />
                </div>
              ))}
              {luiHien.length > 0 && (
                <div className="pv-sec pv-ontap">
                  <h2 className="pv-h-ontap">LUYỆN LẠI BÀI BUỔI TRƯỚC</h2>
                  {luiHien.map((k) => (
                    <div key={k.phanId} className="pv-sec">
                      <h2 className="pv-h-dang"><TenCT ten={k.ten ?? k.nhom} /></h2>
                      <CauFlow items={k.caus.map(item).filter(Boolean) as Items} />
                    </div>
                  ))}
                </div>
              )}
              {chon.length > 0 && (
                <div className="pv-sec pv-ontap">
                  <h2 className="pv-h-ontap">PHẦN ÔN TẬP</h2>
                  {chon.map((c) => (
                    <div key={c.nhom} className="pv-sec">
                      <h2 className="pv-h-dang"><TenCT ten={c.ten ?? c.nhom} /></h2>
                      <CauFlow items={c.caus.map(item).filter(Boolean) as Items} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {chonCau && (() => {
        const hien = chon.find((c) => c.nhom === chonCau)
        return hien ? (
          <ChonCauBdm hienTest={!!bdmCuaMon(tl.mon)?.khoTest} tl={tl} nhomId={chonCau} uuTien={null} selected={hien.caus} coKhoLop={false} macDinh="luyen"
            khoa={tru(chonCau).filter((m) => !hien.caus.includes(m))}
            onClose={() => setChonCau(null)}
            onConfirm={async (ms) => { await datCau(chonCau, ms); setChonCau(null) }} />
        ) : null
      })()}
      <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-5 py-3">
        {loi && <span className="mr-auto text-[12.5px] text-rose-600">⚠ {loi}</span>}
        <button onClick={onClose} disabled={busy} className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 disabled:opacity-40">Huỷ</button>
        <button onClick={xacNhan} disabled={busy || !buoi} className="rounded-lg bg-violet-600 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-violet-500 disabled:opacity-40">{busy ? 'Đang tạo…' : '✓ Xác nhận · Tạo BTVN'}</button>
      </div>
    </div>
    </AnhPhaiCtx.Provider>
    </AnhMmCtx.Provider>
    </AnhMmEditCtx.Provider>
  )
}
