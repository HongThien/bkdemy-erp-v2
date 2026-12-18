// Tab "Đang diễn ra" của màn Xếp bổ trợ yếu (Thùy 21/09): bảng theo dõi MỌI ca bổ trợ yếu trong ngày để OPS xử lý nhanh — ai chưa điểm
// danh, ai đang luyện / im lâu, ca nào đã đóng chờ test, ca nào xong — + IN TÀI LIỆU khi thiếu iPad.
// ⭐ In = ĐÚNG logic đưa câu của app (RPC fn_btyeu_in_sinh dùng chung _btyeu_chon_cau/_kho_snapshot_cau, MCQ tuyệt đối, né câu đã gặp
//   trong ca) — bài in là 1 `bai_test.loai='bo_tro'` có `in_giay_at`, nên tiến độ luyện / test cuối ca thấy nó y như bài app.
// ⭐ Kết quả bài giấy: nhân sự bấm lại đáp án EM KHOANH (A–D), MÁY chấm theo key (fn_btyeu_giay_nhap) — không tự phán đúng/sai.
// Số liệu tổng hợp ở DB (fn_btyeu_ca_theo_doi — §2.0); ở đây chỉ render + đếm item đang hiện cho chip tóm tắt.
import { batPoll } from '../../lib/poll'
import NhanPhan from '../../components/NhanPhan'
import { useEffect, useMemo, useRef, useState } from 'react'
import { caTheoDoi, inSinhBaiGiay, inLayBaiGiay, boTroTrongNgay, type CaTheoDoi, type BaiInGiay, type BuoiNgay, type RetestNgay } from '../../lib/botro_yeu_ca'
import { homNayVN, ddmmVN, thuCuaNgay } from '../../lib/tuan'
import { RETEST_BAT } from '../../lib/botro_yeu' // hold retest 29/09 — ẩn nút lọc Retest (DB cũng trả rỗng)
import { TrangIn, NhapKetQua } from '../ta/PhieuGiayYeuTA'

const POLL_MS = 15000
const hhmm = (t: string | null | undefined) => (t ? String(t).slice(0, 5) : '')
export type TrangThai = 'chua_dd' | 'vang' | 'dang_luyen' | 'im' | 'cho_test' | 'cho_nhan_xet' | 'xong'
export const TT: Record<TrangThai, { ten: string; cls: string }> = {
  chua_dd: { ten: 'Chưa điểm danh', cls: 'bg-slate-100 text-slate-600' },
  vang: { ten: 'Vắng', cls: 'bg-rose-50 text-rose-700' },
  dang_luyen: { ten: 'Đang luyện', cls: 'bg-indigo-50 text-indigo-700' },
  im: { ten: 'Im lâu', cls: 'bg-amber-100 text-amber-800' },
  cho_test: { ten: 'Đã đóng · chờ em làm test', cls: 'bg-violet-50 text-violet-700' },
  cho_nhan_xet: { ten: 'Test xong · chờ nhận xét', cls: 'bg-sky-50 text-sky-700' },
  xong: { ten: 'Hoàn tất', cls: 'bg-emerald-50 text-emerald-700' },
}
export function trangThai(c: CaTheoDoi, now: number): TrangThai {
  if (c.danh_gia_xong_at || c.trang_thai === 'hoan_tat') return 'xong'
  if (c.diem_danh === 'vang' || c.diem_danh === 'vang_phep') return 'vang'
  if (c.diem_danh !== 'co_mat') return 'chua_dd'
  if (c.da_dong) return c.test_da_nop ? 'cho_nhan_xet' : 'cho_test'
  const im = c.cau_cuoi_at ? (now - Date.parse(c.cau_cuoi_at)) / 60000 : null
  return im != null && im >= 5 ? 'im' : 'dang_luyen'
}

// Thùy 24/09: tab này KHÔNG còn ở màn Yếu — nhúng vào Bổ trợ › Lịch phòng (khu "Lịch riêng / đang diễn ra", chung 3 loại). `ngay` điều khiển từ
// ngoài; `anBuoiIds` = buổi đã hiện ở khu ca trực (gắn ca_bo_tro) ⇒ ẩn để không trùng.
export default function TheoDoiCaBoTroTab({ monF, khoiF, ngay: ngayNgoai, anBuoiIds }: { monF: string; khoiF: string; ngay?: string; anBuoiIds?: Set<string> }) {
  const [ngayTrong, setNgay] = useState(ngayNgoai ?? homNayVN())
  const ngay = ngayNgoai ?? ngayTrong
  const [rows, setRows] = useState<CaTheoDoi[]>([])
  const [loading, setLoading] = useState(true)
  const [loi, setLoi] = useState<string | null>(null)
  const [now, setNow] = useState(Date.now())
  const [soCau, setSoCau] = useState(5)
  const [busy, setBusy] = useState<string | null>(null)
  const [inBai, setInBai] = useState<BaiInGiay | null>(null)     // đang mở trang in
  const [nhapBai, setNhapBai] = useState<BaiInGiay | null>(null) // đang nhập kết quả giấy
  const [thongBao, setThongBao] = useState<string | null>(null)
  const ngayRef = useRef(ngay); ngayRef.current = ngay
  // Thùy 23/09: "tất cả bổ trợ liên quan ngày đó, kể cả retest" — yếu (rows) + bù + đuổi + retest; toggle bar lọc 4 loại.
  const [khac, setKhac] = useState<{ bu: BuoiNgay[]; duoi: BuoiNgay[]; retest: RetestNgay[] }>({ bu: [], duoi: [], retest: [] })
  const [loc, setLoc] = useState<Record<'yeu' | 'bu' | 'duoi' | 'retest', boolean>>({ yeu: true, bu: true, duoi: true, retest: true })
  const taiKhac = () => boTroTrongNgay(ngayRef.current).then(setKhac).catch(() => {})

  // Nạp NỀN: giữ rows cũ tới khi có rows mới (không blank khi poll) — CLAUDE.md §2 React.
  const tai = () => caTheoDoi(ngayRef.current).then((r) => { setRows(r); setLoi(null) }).catch((e: any) => setLoi(e?.message ?? String(e))).finally(() => setLoading(false))
  useEffect(() => { setLoading(true); setRows([]); tai(); taiKhac() }, [ngay]) // đổi ngày = đổi ngữ cảnh ⇒ reset là đúng
  useEffect(() => batPoll(() => { setNow(Date.now()); return Promise.all([tai(), taiKhac()]) }, POLL_MS), [])

  const hien = useMemo(() => rows.filter((c) => (!monF || c.mon === monF) && (!khoiF || c.khoi === khoiF) && !anBuoiIds?.has(c.buoi_id)), [rows, monF, khoiF, anBuoiIds])
  const kh = useMemo(() => ({ bu: khac.bu.filter((b) => !anBuoiIds?.has(b.buoi_id)), duoi: khac.duoi.filter((b) => !anBuoiIds?.has(b.buoi_id)), retest: khac.retest }), [khac, anBuoiIds])
  const dem = useMemo(() => { const m: Record<string, number> = {}; for (const c of hien) { const t = trangThai(c, now); m[t] = (m[t] ?? 0) + 1 } return m }, [hien, now])
  const nhom = useMemo(() => {
    const g = new Map<string, CaTheoDoi[]>()
    for (const c of hien) { const k = hhmm(c.gio_bat_dau) || '—'; g.set(k, [...(g.get(k) ?? []), c]) }
    return [...g.entries()]
  }, [hien])

  async function inMoi(c: CaTheoDoi) {
    setBusy(c.buoi_id); setLoi(null); setThongBao(null)
    try {
      const r = await inSinhBaiGiay(c.buoi_id, soCau)
      if (r.dang_khong_co_cau.length) setThongBao(`${c.ho_ten}: ${r.dang_khong_co_cau.length} dạng chưa có câu trắc nghiệm nên không in được (${r.dang_khong_co_cau.join(', ')}).`)
      setInBai(await inLayBaiGiay(r.bai_test_id))
      tai()
    } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }
  async function moBai(id: string, che: 'in' | 'nhap') {
    setBusy(id); setLoi(null)
    try { const b = await inLayBaiGiay(id); if (che === 'in') setInBai(b); else setNhapBai(b) } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white p-3 ring-1 ring-slate-200">
        {!ngayNgoai && <input type="date" value={ngay} onChange={(e) => e.target.value && setNgay(e.target.value)} className="rounded-lg border border-slate-300 px-2 py-1.5 text-[13px] outline-none focus:border-indigo-400" />}
        {!ngayNgoai && <span className="text-[13px] font-semibold text-slate-700">{thuCuaNgay(ngay)} {ddmmVN(ngay)}{ngay === homNayVN() ? ' · hôm nay' : ''}</span>}
        <div className="flex rounded-lg border border-slate-200 bg-white p-0.5 text-[11.5px] font-bold">
          {([['yeu', `Yếu ${hien.length}`], ['bu', `Bù ${kh.bu.length}`], ['duoi', `Đuổi ${kh.duoi.length}`], ['retest', `Retest ${kh.retest.length}`]] as const).filter(([k]) => RETEST_BAT || k !== 'retest').map(([k, ten]) => (
            <button key={k} onClick={() => setLoc((p) => ({ ...p, [k]: !p[k] }))} className={`rounded-md px-2 py-0.5 ${loc[k] ? 'bg-slate-800 text-white' : 'text-slate-400'}`}>{ten}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(TT) as TrangThai[]).filter((k) => dem[k]).map((k) => <span key={k} className={`rounded-full px-2 py-0.5 text-[11.5px] font-bold ${TT[k].cls}`}>{TT[k].ten}: {dem[k]}</span>)}
        </div>
        <label className="ml-auto flex items-center gap-1.5 text-[12px] text-slate-500">In mỗi dạng
          <select value={soCau} onChange={(e) => setSoCau(Number(e.target.value))} className="rounded-md border border-slate-300 px-1.5 py-1 text-[12px]">{[3, 5, 8, 10].map((n) => <option key={n} value={n}>{n} câu</option>)}</select>
        </label>
        <button onClick={() => { tai(); setNow(Date.now()) }} title="Tải lại" className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[12px] text-slate-500 hover:bg-slate-100">↻</button>
      </div>
      {loi && <p className="rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p>}
      {thongBao && <p className="rounded-xl bg-amber-50 px-3 py-2 text-[12.5px] text-amber-800">⚠ {thongBao}</p>}

      {loc.retest && kh.retest.length > 0 && (
        <div className="rounded-2xl bg-white p-3 ring-1 ring-violet-200">
          <h3 className="mb-2 text-[13px] font-bold text-violet-800">📝 Retest đến hạn · {kh.retest.length} <span className="font-normal text-slate-400">— làm sau ET buổi thường, TA lớp đưa iPad</span></h3>
          <div className="grid gap-1.5 md:grid-cols-2">
            {kh.retest.map((r) => (
              <div key={r.bai_test_id} className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-[12.5px] ring-1 ${r.da_nop ? 'bg-emerald-50/50 ring-emerald-200' : r.qua_han ? 'bg-rose-50/50 ring-rose-200' : 'bg-slate-50 ring-slate-200'}`}>
                <span className="font-semibold text-slate-800">{r.ho_ten}</span><span className="text-slate-400">{r.lop ?? ''} · {r.mon}</span>
                <span className="ml-auto text-slate-500">{r.so_cau} câu · TA {r.ta_lop ?? '?'}</span>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${r.da_nop ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{r.da_nop ? `✓ nộp · đúng ${r.so_dung}/${r.so_cau}` : r.qua_han ? 'quá hạn' : 'chờ làm'}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {(['bu', 'duoi'] as const).map((k) => loc[k] && kh[k].length > 0 && (
        <div key={k} className="rounded-2xl bg-white p-3 ring-1 ring-slate-200">
          <h3 className="mb-2 text-[13px] font-bold text-slate-700">{k === 'bu' ? '🔁 Học bù' : '🏃 Học đuổi'} · {kh[k].length} buổi <span className="font-normal text-slate-400">— xử lý ở màn {k === 'bu' ? 'Bù' : 'Đuổi'}</span></h3>
          <div className="space-y-1.5">
            {kh[k].map((b) => (
              <div key={b.buoi_id} className="rounded-xl bg-white px-3 py-2 text-[12.5px] ring-1 ring-slate-300">
                <div className="flex flex-wrap items-center gap-2"><span className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold text-white ${k === 'bu' ? 'bg-orange-500' : 'bg-sky-600'}`}>{k === 'bu' ? 'Bù' : 'Đuổi'}</span><span className="font-semibold text-slate-800">{hhmm(b.gio_bat_dau) || '—'}{b.gio_ket_thuc ? `–${hhmm(b.gio_ket_thuc)}` : ''}</span>{b.phong && <span className="text-slate-500">{b.phong}</span>}<span className="text-slate-500">{b.nguoi ?? 'chưa có người dạy'}</span><span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">{b.so_hs} em · {b.trang_thai}</span></div>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-slate-600">{b.hs.map((h, i) => <span key={i}>{h.ho_ten}{h.khoi ? ` K${h.khoi}` : ''}{(h.lop_goc ?? h.lop) ? ` (${h.lop_goc ?? h.lop})` : ''}{h.diem_danh === 'co_mat' ? ' ✓' : h.diem_danh ? ' ✗' : ''}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
      {!loc.yeu ? null : loading ? <div className="rounded-2xl bg-white p-8 text-center text-[13px] text-slate-400 ring-1 ring-slate-200">Đang tải…</div>
        : hien.length === 0 ? <div className="rounded-2xl bg-white p-8 text-center text-[13px] text-slate-400 ring-1 ring-slate-200">Không có ca bổ trợ yếu nào ngày này{monF || khoiF ? ' (theo filter)' : ''}.</div>
        : nhom.map(([gio, ds]) => (
          <div key={gio} className="rounded-2xl bg-white p-3 ring-1 ring-slate-200">
            <h3 className="mb-2 text-[13px] font-bold text-slate-700">🕒 {gio} <span className="font-normal text-slate-400">· {ds.length} em</span></h3>
            <div className="space-y-2">
              {ds.map((c) => {
                const tt = trangThai(c, now)
                const im = c.cau_cuoi_at ? Math.floor((now - Date.parse(c.cau_cuoi_at)) / 60000) : null
                const dangMo = c.trang_thai === 'mo' && !c.da_dong
                return (
                  <div key={c.buoi_id} className={`rounded-xl border bg-white px-3 py-2 ${tt === 'im' ? 'border-amber-400' : 'border-slate-300'}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-rose-600 px-1.5 py-0.5 text-[11px] font-bold text-white">Yếu</span>
                      <span className="text-[14px] font-semibold text-slate-800">{c.ho_ten}</span>
                      <NhanPhan phan={c.phan} />
                      <span className="text-[11.5px] text-slate-400">{c.ma_hs} · K{c.khoi} · {c.mon} · L{c.level}{c.uu_tien === 3 ? ' · ▲ ưu tiên cao' : ''}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${TT[tt].cls}`}>{TT[tt].ten}{tt === 'im' && im != null ? ` ${im}'` : ''}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${c.che_do === 'giay' ? 'bg-amber-100 text-amber-800' : c.che_do === 'app' ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-50 text-slate-400'}`}>{c.che_do === 'giay' ? '📄 Giấy' : c.che_do === 'app' ? '📱 App' : 'chưa chọn chế độ'}</span>
                      <span className="ml-auto text-[12px] text-slate-500">{c.nguoi_ten ?? 'chưa có người dạy'}{c.phong ? ` · ${c.phong}` : ''}{c.gio_ket_thuc ? ` · tới ${hhmm(c.gio_ket_thuc)}` : ''}</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12px]">
                      <span className="text-slate-500">{c.so_dang} dạng · đã làm <b className={c.so_cau && c.so_dung / c.so_cau >= 0.7 ? 'text-emerald-700' : 'text-slate-700'}>{c.so_dung}/{c.so_cau}</b> câu đúng</span>
                      {c.bai_giay.map((g, i) => (
                        <span key={g.bai_test_id} className="flex items-center gap-1 rounded-lg bg-white px-2 py-0.5 ring-1 ring-slate-200">
                          <span className="text-slate-600">📄 {g.loai === 'bo_tro_test' ? 'TEST cuối ca' : `Phiếu ${i + 1}`} · {g.so_cau} câu{g.loai === 'bo_tro_test' && <> · nhập <b className={g.da_nhap >= g.so_cau ? 'text-emerald-700' : 'text-amber-700'}>{g.da_nhap}/{g.so_cau}</b></>}</span>
                          {/* Thùy 11/12: chỉ bài TEST nhập kết quả — phiếu luyện chỉ in */}
                          {g.loai === 'bo_tro_test' && <button disabled={busy === g.bai_test_id} onClick={() => moBai(g.bai_test_id, 'nhap')}
                            className={`rounded-md px-2 py-0.5 text-[11.5px] font-bold ${g.da_nhap >= g.so_cau ? 'border border-slate-200 bg-white text-slate-600' : 'bg-amber-500 text-white hover:bg-amber-600'}`}>✎ {g.da_nhap >= g.so_cau ? 'Sửa kết quả' : 'Nhập kết quả'}</button>}
                          <button disabled={busy === g.bai_test_id} onClick={() => moBai(g.bai_test_id, 'in')} className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11.5px] text-slate-600 hover:bg-slate-50">🖨 In lại</button>
                        </span>
                      ))}
                      {dangMo && (
                        <button disabled={busy === c.buoi_id} onClick={() => inMoi(c)} className="ml-auto rounded-lg bg-slate-800 px-3 py-1 text-[12px] font-semibold text-white hover:bg-slate-900 disabled:opacity-50">
                          {busy === c.buoi_id ? 'Đang chọn câu…' : '🖨 In tài liệu'}
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

      {inBai && <TrangIn bai={inBai} onDong={() => setInBai(null)} />}
      {nhapBai && <NhapKetQua bai={nhapBai} onDong={() => { setNhapBai(null); tai() }} />}
    </div>
  )
}
