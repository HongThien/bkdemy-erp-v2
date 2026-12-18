// ═══════════ ĐỀ THI · GIAO ĐỀ + LƯỢT THI (spec-de-thi.md §9.3) ═══════════
// Màn sửa + duyệt đề đã GỘP vào KhoDeThi.tsx (DeThiSoan, 01/10/2026). File này giữ phần GIAO đề cho lớp (gán vào buổi thành
// Giáo trình / BTVN, hoặc mở bài kiểm tra), bảng "đã gán vào buổi" và bảng kết quả từng lượt thi.
// Snapshot + chấm + kết quả đều ở Postgres (fn_de_thi_*) — client chỉ gọi + hiển thị.
import { useEffect, useState } from 'react'
import { tenPhanHienThi } from '../../lib/phanTuLuan'
import { moDeThi, ganDeThi, listDeDaGan, listLuotThi, ketQuaLuot, thuBaiLuot, datKhoaDapAn, kiemLuyenDe, giaoLuyenDe, listLuotLuyenDe, phieuNhapThay, nhapThayLuyenDe, TEN_LOAI_GAN, type DeThi, type LuotThi, type KetQuaLuot, type KetQuaHS, type LoaiGan, type DeDaGan, type KiemLuyenDe, type DuongLuyenDe, type LuotLuyenDe, type PhieuNhapThay, type DapAnNhapThay } from '../../lib/dethi'
import { phatHanhTest, moToanBo, type CheDoPhatHanh } from '../../lib/testonline'
import { listLop, type Lop } from '../../lib/nhansu'
import { useStore } from '../../store/useStore'
import { inp } from '../kho/ui'
import SearchSelect from '../../components/SearchSelect'
import BuoiNgaySelect from '../../components/BuoiNgaySelect'
import PrintView from './PrintView'
import { homNayVN } from '../../lib/tuan'

// ═══════════ GIAO ĐỀ CHO LỚP — 1 đề, 3 cách (spec-de-thi.md §10.7) ═══════════
// Bài trên lớp / BTVN = GÁN đề vào buổi ⇒ thành tài liệu Giáo trình buổi / BTVN của lớp (đúng khuôn tài liệu sẵn có:
// in phiếu, chấm, mở app đi đường cũ). Kiểm tra = lượt thi tính giờ, giấu đáp án (fn_de_thi_mo).
type CachGiao = LoaiGan | 'kiem_tra'
const CACH: { v: CachGiao; ten: string; mo_ta: string }[] = [
  { v: 'giao_trinh_buoi', ten: '📘 Bài trên lớp', mo_ta: 'Đề thành Giáo trình của buổi. Chọn bên dưới: chỉ in phiếu · làm từng câu trên app · hay làm cả đề trên điện thoại rồi nộp một lần.' },
  { v: 'btvn', ten: '📝 BTVN', mo_ta: 'Đề thành BTVN của buổi; hạn nộp tính theo buổi kế tiếp của lớp như mọi BTVN. Chọn bên dưới: chỉ in phiếu · làm từng câu trên app · hay làm cả đề trên điện thoại rồi nộp một lần.' },
  { v: 'kiem_tra', ten: '⏱ Kiểm tra', mo_ta: 'Thi trên app: tính giờ, giấu đáp án, chấm ở máy chủ, mỗi em nộp 1 lần. Không tạo tài liệu của buổi.' },
]
// Học sinh làm thế nào (bài trên lớp / BTVN) — chọn theo TỪNG LƯỢT giao, lớp nào cũng như nhau (Thùy 14/12 bỏ "giai đoạn luyện đề" của lớp):
// in = chỉ in phiếu · tung_cau = mở trên app làm từng câu (đường cũ, phatHanhTest) · ca_de = làm CẢ ĐỀ trên điện thoại, nộp một lần (fn_luyen_de_giao).
type CachLam = 'in' | 'tung_cau' | 'ca_de'
export function GiaoDeModal({ de, thoiGianMacDinh, onClose, onDone }: { de: DeThi; thoiGianMacDinh: number | null; onClose: () => void; onDone: () => void }) {
  const [lops, setLops] = useState<Lop[]>([])
  const [cach, setCach] = useState<CachGiao>('giao_trinh_buoi')
  const [lopId, setLopId] = useState<string | null>(null)
  const [ngay, setNgay] = useState('')
  const [phut, setPhut] = useState<string>(String(thoiGianMacDinh ?? 90))
  const [khoa, setKhoa] = useState(true)
  const [cachLam, setCachLam] = useState<CachLam>('in')
  // 2 chế độ phát hành của bài trên lớp (CEO 02/10): từng phần = buổi học (mặc định) · toàn bộ = luyện tập
  const [cheDo, setCheDo] = useState<CheDoPhatHanh>('tung_phan')
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<{ ok: boolean; msg: string; inId?: string } | null>(null)
  const [inId, setInId] = useState<string | null>(null)
  // Chỉ lớp CÙNG MÔN với đề (tài liệu học tập mang nhãn môn — §1.6; DB cũng chặn); lớp cùng khối xếp trước.
  useEffect(() => {
    listLop().then((ls) => setLops(ls.filter((l) => l.mon === de.mon).sort((a, b) => Number(b.khoi === de.khoi) - Number(a.khoi === de.khoi))))
  }, [de.mon, de.khoi])
  const lop = lops.find((l) => l.id === lopId)
  const lopTen = lop?.ten_lop ?? ''
  // ⭐ LÀM CẢ ĐỀ TRÊN ĐIỆN THOẠI (spec-luyen-de.md §0a, §2): lớp nào cũng giao được, chọn theo từng lượt — không còn "lớp ở giai đoạn luyện đề".
  // "Bài trên lớp" = bản gán vào buổi (in đề) + học sinh làm CẢ ĐỀ trên app (đồng hồ theo đề, máy chủ chấm, nộp xong thấy đáp án, tính như
  // bài test) — một lượt gọi fn_luyen_de_giao. "BTVN" = bản gán BTVN của buổi + bài làm cả đề rồi nộp một lần, không khoá giờ, hạn và cách
  // tính như mọi BTVN. Chỉ nhận đề đúng khuôn 12 – 4 – 6 (fn_luyen_de_kiem_de) — đề khác khuôn thì lựa chọn này khoá, kèm lý do.
  const laThi = cach === 'kiem_tra'
  const laLuyenDe = !laThi && cachLam === 'ca_de'
  const moApp = !laThi && cachLam === 'tung_cau'
  const duongLD: DuongLuyenDe = cach === 'btvn' ? 'btvn' : 'tren_lop'
  const [kiem, setKiem] = useState<KiemLuyenDe | null>(null)
  useEffect(() => { if (de.duyet_at) kiemLuyenDe(de.id).then(setKiem).catch(() => {}) }, [de.id, de.duyet_at])
  async function xacNhan() {
    if (!lopId || !ngay) return
    setBusy(true)
    try {
      if (laLuyenDe) {
        const kq = await giaoLuyenDe(de.id, lopId, ngay, duongLD)
        const st = useStore.getState()
        st.enqueueLinkGen(kq.taiLieuId, duongLD === 'btvn' ? 'btvn' : 'giao_trinh_buoi')
        for (const d of kq.doiTen) if (d.id !== kq.taiLieuId) st.enqueueLinkGen(d.id, d.loai)
        if (duongLD === 'btvn') {
          const han = kq.hanNop ? `Hạn nộp ${new Date(kq.hanNop).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}; nộp sau hạn vẫn được, tính nộp muộn.`
            : '⚠ Không tính được hạn nộp (lớp chưa có buổi kế tiếp trên thời khoá biểu) — bài sẽ không tự hết hạn, BTVN của buổi phải đóng tay.'
          setRes({ ok: true, inId: kq.taiLieuId, msg: `Đã giao đề làm BTVN buổi ${ngay.split('-').reverse().join('/')} của lớp ${lopTen}: học sinh làm cả đề ở ô "BTVN" trên app — không khoá giờ, nộp một lần, máy chấm, nộp xong thấy đáp án. ${han} Tính như BTVN; không ai phải chấm.` })
        } else setRes({ ok: true, inId: kq.taiLieuId, msg: `Đã giao đề cho buổi ${ngay.split('-').reverse().join('/')} của lớp ${lopTen}: học sinh làm cả đề trên app ở ô "Bài tập trên lớp" — ${kq.thoiGianPhut} phút, máy chấm, nộp xong thấy đáp án, tính như bài test. Buổi này không cần ET. Theo dõi và thu bài ở bảng "Các lượt thi trên app".` })
      } else if (laThi) {
        await moDeThi(de.id, lopId, ngay, phut.trim() ? Math.max(1, Math.round(+phut)) : null, khoa)
        setRes({ ok: true, msg: `Đã mở bài kiểm tra cho lớp ${lopTen} — học sinh thấy ở ô "Làm đề thi thử".` })
      } else {
        const loaiGan: LoaiGan = cach === 'btvn' ? 'btvn' : 'giao_trinh_buoi'
        const kq = await ganDeThi(de.id, lopId, ngay, loaiGan)
        // Bản gán đủ nội dung ngay ⇒ dựng link in luôn; các buổi bị dồn số cũng dựng lại (như gán giáo trình).
        const st = useStore.getState()
        st.enqueueLinkGen(kq.taiLieuId, loaiGan)
        for (const d of kq.doiTen) if (d.id !== kq.taiLieuId) st.enqueueLinkGen(d.id, d.loai)
        let msg = `Đã gán thành ${TEN_LOAI_GAN[loaiGan]} buổi ${ngay.split('-').reverse().join('/')} của lớp ${lopTen}.`
        if (moApp) {
          try {
            const tungPhan = loaiGan === 'giao_trinh_buoi' && cheDo === 'tung_phan'
            const ph = await phatHanhTest(kq.taiLieuId, null, { cheDo: loaiGan === 'giao_trinh_buoi' ? cheDo : 'toan_bo' })
            const han = ph.baiTest.deadline ? ` Hạn nộp ${new Date(ph.baiTest.deadline).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}.` : ''
            msg += (tungPhan ? ` Đã đưa ${ph.added} câu lên app theo TỪNG PHẦN: phần đầu đang mở, thầy cô mở phần kế ở tab Live của buổi.` : ` Đã mở toàn bộ ${ph.added} câu trên app.`) + `${han}${ph.skipped.length ? ` ${ph.skipped.length} câu tự luận chỉ có trên phiếu in.` : ''}${ph.canhBao ? ` ⚠ ${ph.canhBao}` : ''}`
          } catch (e: any) { msg += ` ⚠ Chưa mở được trên app: ${e.message ?? String(e)} — mở lại ở bảng "Đã gán vào buổi".` }
        }
        setRes({ ok: true, msg, inId: kq.taiLieuId })
      }
      onDone()
    } catch (e: any) { setRes({ ok: false, msg: e.message ?? String(e) }) } finally { setBusy(false) }
  }
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/30 px-4" onClick={onClose}>
      <div className="w-[520px] max-w-full rounded-2xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <p className="text-[15px] font-semibold text-slate-900">Giao đề cho lớp</p>
        {!de.duyet_at ? (
          <>
            <p className="mt-3 text-[13px] text-rose-600">Đề chưa duyệt. Bấm "✅ Duyệt đề" trước — duyệt là xác nhận nội dung và đáp án đúng; câu chưa có dạng không cản việc duyệt.</p>
            <div className="mt-4 text-right"><button onClick={onClose} className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white">Đóng</button></div>
          </>
        ) : res ? (
          <>
            <p className={`mt-3 text-[13px] ${res.ok ? 'text-emerald-700' : 'text-rose-600'}`}>{res.msg}</p>
            <div className="mt-4 flex justify-end gap-2">
              {res.inId && <button onClick={() => setInId(res.inId!)} className="rounded-lg border border-indigo-300 px-3 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50">🖨 In phiếu</button>}
              {!res.ok && <button onClick={() => setRes(null)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600">Sửa lại</button>}
              <button onClick={onClose} className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white">Đóng</button>
            </div>
          </>
        ) : (
          <>
            <div className="mt-3 grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
              {CACH.map((c) => (
                <button key={c.v} onClick={() => { setCach(c.v); setNgay(c.v === 'kiem_tra' ? homNayVN() : '') }}
                  className={`rounded-md px-2 py-1.5 text-[13px] font-medium ${cach === c.v ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{c.ten}</button>
              ))}
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-slate-500">{CACH.find((c) => c.v === cach)!.mo_ta}</p>
            <label className="mt-3 block text-[12px] font-medium text-slate-600">Lớp <span className="font-normal text-slate-400">(môn {de.mon})</span></label>
            <div className="mt-1"><SearchSelect value={lopId} onChange={(v) => { setLopId(v); if (!laThi) setNgay('') }} placeholder="Chọn lớp…" options={lops.map((l) => ({ id: l.id, label: l.ten_lop, sub: `${l.mon}${l.khoi ? ' · K' + l.khoi : ''}` }))} /></div>
            {laThi ? (
              <>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div><label className="block text-[12px] font-medium text-slate-600">Ngày thi</label><input type="date" value={ngay} onChange={(e) => setNgay(e.target.value)} className={`${inp} mt-1 w-full`} /></div>
                  <div><label className="block text-[12px] font-medium text-slate-600">Thời gian làm bài (phút)</label><input type="number" min={1} value={phut} onChange={(e) => setPhut(e.target.value)} placeholder="để trống = không giới hạn" className={`${inp} mt-1 w-full`} /></div>
                </div>
                <label className="mt-3 flex items-center gap-2 text-[13px] text-slate-700">
                  <input type="checkbox" checked={khoa} onChange={(e) => setKhoa(e.target.checked)} /> Khoá đáp án + điểm tới khi thầy/cô mở
                </label>
              </>
            ) : (
              <>
                <label className="mt-3 block text-[12px] font-medium text-slate-600">Buổi học <span className="font-normal text-slate-400">(theo thời khoá biểu của lớp)</span></label>
                <BuoiNgaySelect lopId={lopId} value={ngay} onChange={setNgay} className={`${inp} mt-1 w-full disabled:bg-slate-50 disabled:text-slate-300`} defaultToday />
                <div className="mt-3 text-[12px] font-medium text-slate-600">Học sinh làm thế nào</div>
                <div className="mt-1 space-y-1.5">
                  {([['in', 'Chỉ in phiếu', 'Làm trên giấy. Mở trên app sau cũng được, ở bảng "Đã gán vào buổi của lớp".'],
                     ['tung_cau', 'Mở trên app · làm từng câu', 'Học sinh làm trên app, làm tới đâu biết đúng sai tới đó.'],
                     ['ca_de', '📱 Làm cả đề trên điện thoại · nộp một lần', cach === 'btvn'
                       ? 'Không khoá giờ, máy chấm, nộp xong thấy đáp án. Hạn nộp và cách tính như mọi BTVN; không ai phải chấm. Vẫn in được đề giấy.'
                       : 'Có đồng hồ theo đề, máy chấm, nộp xong thấy đáp án. Tính như bài test; buổi này không cần ET. Vẫn in được đề giấy.']] as [CachLam, string, string][]).map(([v, ten, moTa]) => {
                    const khoa = v === 'ca_de' && !kiem?.hop_le   // đề không đúng khuôn 12 – 4 – 6 (hoặc chưa kiểm xong) ⇒ chưa chọn được
                    return (
                      <label key={v} className={`flex items-start gap-2 text-[13px] ${khoa ? 'cursor-not-allowed text-slate-400' : 'cursor-pointer text-slate-700'}`}>
                        <input type="radio" name="cach_lam" className="mt-0.5" disabled={khoa} checked={cachLam === v} onChange={() => setCachLam(v)} />
                        <span><b className="font-medium">{ten}</b><span className={`block text-[12px] ${khoa ? 'text-slate-400' : 'text-slate-500'}`}>{moTa}</span></span>
                      </label>
                    )
                  })}
                </div>
                {!kiem ? <p className="ml-6 mt-1 text-[12px] text-slate-400">Đang kiểm khuôn của đề…</p> : !kiem.hop_le && <LyDoLuyenDe k={kiem} />}
                {moApp && cach === 'giao_trinh_buoi' && (
                  <div className="ml-6 mt-2 space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                    {([['tung_phan', 'Phát hành từng phần', 'Buổi học: chỉ Phần I mở. Thầy cô bấm mở Phần II, III… ở tab Live của buổi khi dạy tới.'],
                       ['toan_bo', 'Phát hành toàn bộ', 'Luyện tập: mở sẵn cả đề, học sinh làm theo nhịp của mình.']] as [CheDoPhatHanh, string, string][]).map(([v, ten, moTa]) => (
                      <label key={v} className="flex cursor-pointer items-start gap-2 text-[13px] text-slate-700">
                        <input type="radio" name="che_do_phat_hanh" className="mt-0.5" checked={cheDo === v} onChange={() => setCheDo(v)} />
                        <span><b className="font-medium">{ten}</b><span className="block text-[12px] text-slate-500">{moTa}</span></span>
                      </label>
                    ))}
                  </div>
                )}
              </>
            )}
            <p className="mt-3 text-[12px] text-slate-400">Trên app: trắc nghiệm, đúng/sai và trả lời ngắn (ô 4 ký tự như phiếu thi). Câu tự luận chỉ có trên phiếu in.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={onClose} className="rounded-lg border border-slate-300 px-3 py-1.5 text-[13px] text-slate-600">Huỷ</button>
              <button disabled={!lopId || !ngay || busy || (laLuyenDe && !kiem?.hop_le)} onClick={xacNhan} className="rounded-lg bg-emerald-600 px-4 py-1.5 text-[13px] font-medium text-white disabled:opacity-40">{busy ? 'Đang giao…' : laLuyenDe ? (duongLD === 'btvn' ? 'Giao BTVN · làm cả đề' : 'Giao trên lớp · làm cả đề') : laThi ? 'Mở bài kiểm tra' : `Gán làm ${cach === 'btvn' ? 'BTVN' : 'bài trên lớp'}`}</button>
            </div>
          </>
        )}
      </div>
      {inId && <div onClick={(e) => e.stopPropagation()}><PrintView id={inId} onClose={() => setInId(null)} /></div>}
    </div>
  )
}

// Vì sao một đề chưa giao LÀM CẢ ĐỀ trên điện thoại được (fn_luyen_de_kiem_de) — nói rõ câu nào vướng để người sửa đề biết sửa gì.
// Hiện ngay dưới lựa chọn bị khoá; màu nhạt vì với đề có tự luận đây là chuyện thường, không phải lỗi (vẫn in / làm từng câu được).
function LyDoLuyenDe({ k }: { k: KiemLuyenDe }) {
  const d: string[] = []
  if (k.loi.includes('chua_duyet')) d.push('Đề chưa duyệt.')
  if (k.loi.includes('thieu_du_lieu')) d.push('Đề đang thiếu đáp án / phương án — mở đề để xử lý.')
  if (k.loi.includes('sai_khuon')) d.push(`Không đúng khuôn 12 – 4 – 6: đề có ${k.so.trac_nghiem} trắc nghiệm · ${k.so.dung_sai} đúng/sai · ${k.so.tra_loi_ngan} trả lời ngắn${k.so.khac ? ` · ${k.so.khac} câu loại khác` : ''}${k.so.dung_sai_khong_du_4_y ? ` · ${k.so.dung_sai_khong_du_4_y} câu đúng/sai không đủ 4 ý` : ''}.`)
  if (k.loi.includes('dap_so_khong_to_duoc')) d.push(`Đáp số không tô được trên 4 ô: ${k.khong_to_duoc.map((c) => `câu ${c.stt} (${c.dap_an?.trim() || 'trống'})`).join(', ')}.`)
  return (
    <div className="ml-6 mt-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[12px] leading-relaxed text-slate-500">
      <b className="font-medium text-slate-600">Đề này chưa làm cả đề trên điện thoại được</b> (chỉ đề đúng khuôn 12 trắc nghiệm – 4 đúng/sai – 6 trả lời ngắn):
      <ul className="mt-0.5 list-disc pl-5">{d.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  )
}

// ═══════════ ĐỀ ĐÃ GÁN VÀO NHỮNG BUỔI NÀO ═══════════
// Mỗi dòng = 1 tài liệu Giáo trình buổi / BTVN của lớp (bản chép của đề). In phiếu + mở app ngay tại đây;
// xoá / đổi ngày thì làm ở Kho tài liệu như mọi tài liệu của buổi.
export function DaGanPanel({ deId, lamMoi }: { deId: string; lamMoi: number }) {
  const [rows, setRows] = useState<DeDaGan[] | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [msg, setMsg] = useState<{ id: string; ok: boolean; text: string } | null>(null)
  const [inId, setInId] = useState<string | null>(null)
  useEffect(() => { listDeDaGan(deId).then(setRows).catch(() => setRows([])) }, [deId, lamMoi])
  // Buổi luyện đề (fn_luyen_de_giao): bài làm cả đề nối với bản gán bằng MÃ TÀI LIỆU của buổi (fn_luyen_de_luot trả sẵn) —
  // hiện trạng thái, ẩn nút mở từng câu; BTVN làm cả đề có bảng kết quả ngay tại dòng.
  const [luyenDe, setLuyenDe] = useState<Map<string, LuotLuyenDe>>(new Map())
  const [moKq, setMoKq] = useState<string | null>(null)
  useEffect(() => { listLuotLuyenDe(deId).then((ls) => setLuyenDe(new Map(ls.filter((l) => l.tai_lieu_id).map((l) => [l.tai_lieu_id!, l])))).catch(() => {}) }, [deId, lamMoi])
  if (!rows || !rows.length) return null
  const ldCua = (r: DeDaGan) => luyenDe.get(r.tai_lieu_id)
  const laLD = (r: DeDaGan) => !!ldCua(r)
  async function moApp(r: DeDaGan, cheDo: CheDoPhatHanh) {
    setBusy(r.tai_lieu_id); setMsg(null)
    try {
      const ph = await phatHanhTest(r.tai_lieu_id, null, { cheDo })
      // vá đúng dòng vừa mở — không tải lại cả bảng
      setRows((s) => s?.map((x) => (x.tai_lieu_id === r.tai_lieu_id ? { ...x, bai_test_id: ph.baiTest.id, so_da_lam: 0 } : x)) ?? s)
      setMsg({ id: r.tai_lieu_id, ok: true, text: (cheDo === 'tung_phan' ? `Đã đưa ${ph.added} câu lên app theo từng phần — phần đầu đang mở, mở phần kế ở tab Live của buổi` : `Đã mở toàn bộ ${ph.added} câu trên app`) + `${ph.skipped.length ? ` · ${ph.skipped.length} câu tự luận chỉ có trên phiếu` : ''}.` })
    } catch (e: any) { setMsg({ id: r.tai_lieu_id, ok: false, text: e.message ?? String(e) }) } finally { setBusy(null) }
  }
  // Bài trên lớp đang mở từng phần → mở nốt cả đề (đã mở hết thì không đổi gì)
  async function moHet(r: DeDaGan) {
    if (!r.bai_test_id) return
    setBusy(r.tai_lieu_id); setMsg(null)
    try { await moToanBo(r.bai_test_id); setMsg({ id: r.tai_lieu_id, ok: true, text: 'Đã mở toàn bộ câu của bài cho học sinh.' }) }
    catch (e: any) { setMsg({ id: r.tai_lieu_id, ok: false, text: e.message ?? String(e) }) } finally { setBusy(null) }
  }
  const nutMo = 'rounded border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[12px] font-medium text-emerald-700 hover:bg-emerald-100 disabled:opacity-40'
  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
      <p className="mb-2 font-semibold text-slate-800">Đã gán vào buổi của lớp</p>
      <div className="space-y-1.5">
        {rows.map((r) => (
          <div key={r.tai_lieu_id} className="rounded-lg border border-slate-100 px-3 py-2">
            <div className="flex flex-wrap items-center gap-2 text-[13px]">
              <span className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${r.loai === 'btvn' ? 'bg-violet-50 text-violet-700' : 'bg-sky-50 text-sky-700'}`}>{r.loai === 'btvn' ? 'BTVN' : 'Bài trên lớp'}</span>
              <span className="font-medium text-slate-800">{r.lop_ten}</span>
              <span className="text-slate-500">{r.ngay.split('-').reverse().join('/')}</span>
              {ldCua(r)?.luyen_de === 'btvn'
                ? <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] text-emerald-700">luyện đề · làm cả đề rồi nộp · {ldCua(r)!.so_nop} em đã nộp{ldCua(r)!.so_dang_lam ? ` · ${ldCua(r)!.so_dang_lam} em đang làm` : ''}</span>
                : laLD(r)
                ? <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] text-emerald-700">luyện đề · làm cả đề trên app (xem ở "Các lượt thi trên app")</span>
                : r.bai_test_id
                ? <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] text-emerald-700">đang mở trên app · {r.so_da_lam} em đã làm</span>
                : <span className="text-[12px] text-slate-400">chưa mở trên app</span>}
              <span className="ml-auto flex gap-1.5">
                {/* Bài trên lớp: 2 chế độ (từng phần cho buổi học · toàn bộ cho luyện tập). BTVN luôn mở cả bài. */}
                {!r.bai_test_id && r.loai === 'btvn' && <button disabled={busy === r.tai_lieu_id} onClick={() => moApp(r, 'toan_bo')} className={nutMo}>{busy === r.tai_lieu_id ? '…' : '📱 Mở trên app'}</button>}
                {!r.bai_test_id && r.loai !== 'btvn' && !laLD(r) && <>
                  <button disabled={busy === r.tai_lieu_id} onClick={() => moApp(r, 'tung_phan')} title="Buổi học: chỉ phần đầu mở, mở phần kế ở tab Live của buổi" className={nutMo}>{busy === r.tai_lieu_id ? '…' : '📱 Mở từng phần'}</button>
                  <button disabled={busy === r.tai_lieu_id} onClick={() => moApp(r, 'toan_bo')} title="Luyện tập: mở sẵn cả đề" className={nutMo}>📱 Mở toàn bộ</button>
                </>}
                {ldCua(r)?.luyen_de === 'btvn' && <button onClick={() => setMoKq(moKq === r.tai_lieu_id ? null : r.tai_lieu_id)} className="rounded border border-slate-300 px-2 py-0.5 text-[12px] text-slate-700 hover:border-indigo-300">{moKq === r.tai_lieu_id ? 'Ẩn kết quả' : 'Kết quả'}</button>}
                {r.bai_test_id && r.loai !== 'btvn' && <button disabled={busy === r.tai_lieu_id} onClick={() => moHet(r)} title="Mở mọi câu của bài cho học sinh (bài đang mở từng phần)" className={nutMo}>{busy === r.tai_lieu_id ? '…' : '▶▶ Mở toàn bộ'}</button>}
                <button onClick={() => setInId(r.tai_lieu_id)} className="rounded border border-slate-300 px-2 py-0.5 text-[12px] text-slate-700 hover:border-indigo-300">🖨 In phiếu</button>
              </span>
            </div>
            {msg?.id === r.tai_lieu_id && <p className={`mt-1 text-[12px] ${msg.ok ? 'text-emerald-700' : 'text-rose-600'}`}>{msg.text}</p>}
            {moKq === r.tai_lieu_id && ldCua(r) && (
              <KetQuaBang luot={{ id: ldCua(r)!.bai_test_id, khoa_reveal: ldCua(r)!.khoa_reveal }}
                onKhoa={(k) => setLuyenDe((m) => new Map(m).set(r.tai_lieu_id, { ...ldCua(r)!, khoa_reveal: k }))} />
            )}
          </div>
        ))}
      </div>
      {inId && <PrintView id={inId} onClose={() => setInId(null)} />}
    </div>
  )
}

// ═══════════ CÁC LƯỢT THI CỦA ĐỀ ═══════════
export function LuotThiPanel({ deId, lamMoi }: { deId: string; lamMoi: number }) {
  const [luots, setLuots] = useState<LuotThi[] | null>(null)
  const [mo, setMo] = useState<string | null>(null)
  useEffect(() => { listLuotThi(deId).then(setLuots).catch(() => setLuots([])) }, [deId, lamMoi])
  if (!luots || !luots.length) return null
  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
      <p className="mb-2 font-semibold text-slate-800">Các lượt thi trên app</p>
      <div className="space-y-2">
        {luots.map((l) => (
          <div key={l.id} className="rounded-lg border border-slate-100">
            <div className="flex flex-wrap items-center gap-2 px-3 py-2 text-[13px]">
              <span className="font-medium text-slate-800">{l.lop_ten}</span>
              <span className="text-slate-500">{l.ngay.split('-').reverse().join('/')}</span>
              <span className="text-slate-500">{l.thoi_gian_phut ? `${l.thoi_gian_phut} phút` : 'không giới hạn'}</span>
              <span className="text-slate-500">{l.so_cau} câu</span>
              {l.luyen_de === 'tren_lop' && <span className="rounded bg-sky-50 px-1.5 py-0.5 text-[11px] text-sky-700">bài trên lớp · làm cả đề</span>}
              <span className={`rounded px-1.5 py-0.5 text-[11px] ${l.khoa_reveal ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>{l.khoa_reveal ? 'đáp án đang khoá' : 'đã mở đáp án'}</span>
              <button onClick={() => setMo(mo === l.id ? null : l.id)} className="ml-auto rounded border border-slate-300 px-2 py-0.5 text-[12px] text-slate-700 hover:border-indigo-300">{mo === l.id ? 'Ẩn kết quả' : 'Kết quả'}</button>
            </div>
            {mo === l.id && <KetQuaBang luot={l} onKhoa={(k) => setLuots((s) => s?.map((x) => (x.id === l.id ? { ...x, khoa_reveal: k } : x)) ?? s)} />}
          </div>
        ))}
      </div>
    </div>
  )
}

function KetQuaBang({ luot, onKhoa }: { luot: Pick<LuotThi, 'id' | 'khoa_reveal'>; onKhoa: (khoa: boolean) => void }) {
  const [kq, setKq] = useState<KetQuaLuot | null>(null)
  const [nhap, setNhap] = useState<KetQuaHS | null>(null) // em đang được nhập thay
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const tai = () => ketQuaLuot(luot.id).then(setKq).catch((e) => setMsg(e.message ?? String(e)))
  useEffect(() => { tai() }, [luot.id]) // eslint-disable-line
  async function thuBai() {
    if (!confirm('Thu bài: mọi bài đang làm dở của lượt này sẽ được nộp + chấm ngay. Tiếp tục?')) return
    setBusy(true)
    try { const n = await thuBaiLuot(luot.id); setMsg(`Đã thu ${n} bài.`); await tai() } catch (e: any) { setMsg(e.message ?? String(e)) } finally { setBusy(false) }
  }
  async function doiKhoa() {
    setBusy(true)
    try { await datKhoaDapAn(luot.id, !luot.khoa_reveal); onKhoa(!luot.khoa_reveal) } catch (e: any) { setMsg(e.message ?? String(e)) } finally { setBusy(false) }
  }
  if (!kq) return <p className="px-3 pb-3 text-[12px] text-slate-400">{msg ?? 'Đang tải…'}</p>
  const tt = { chua_lam: 'Chưa làm', dang_lam: 'Đang làm', da_nop: 'Đã nộp' }
  return (
    <div className="border-t border-slate-100 px-3 pb-3 pt-2">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-[12px]">
        <span className="text-slate-500">Tối đa {kq.toi_da} đ · quy về thang 10</span>
        {msg && <span className="text-indigo-600">{msg}</span>}
        <span className="ml-auto" />
        {/* BTVN làm cả đề không khoá giờ, nộp muộn vẫn nhận ⇒ không có "thu bài" */}
        {kq.luyen_de !== 'btvn' && <button disabled={busy} onClick={thuBai} className="rounded border border-slate-300 px-2 py-0.5 text-slate-700 disabled:opacity-40">📥 Thu bài</button>}
        <button disabled={busy} onClick={doiKhoa} className={`rounded px-2 py-0.5 font-medium text-white disabled:opacity-40 ${luot.khoa_reveal ? 'bg-emerald-600' : 'bg-slate-500'}`}>{luot.khoa_reveal ? '🔓 Mở đáp án cho HS' : '🔒 Khoá lại'}</button>
      </div>
      <table className="w-full text-[12px]">
        <thead><tr className="text-left text-slate-500">
          <th className="py-1 font-medium">Học sinh</th><th className="font-medium">Trạng thái</th><th className="font-medium">Điểm /10</th>
          {kq.phan.map((p) => <th key={p.phan} className="font-medium">{p.phan || 'Câu'} <span className="text-slate-400">/{p.toi_da}</span></th>)}
          {kq.luyen_de === 'tren_lop' && <th />}
        </tr></thead>
        <tbody>
          {kq.hs.map((h) => (
            <tr key={h.hoc_sinh_id} className="border-t border-slate-100">
              <td className="py-1 text-slate-800">{h.ho_ten}</td>
              <td className={h.trang_thai === 'da_nop' ? 'text-emerald-700' : h.trang_thai === 'dang_lam' ? 'text-amber-700' : 'text-slate-400'}>
                {tt[h.trang_thai]}
                {h.nhap_thay_at && <span className="ml-1.5 rounded bg-violet-50 px-1.5 py-0.5 text-[11px] text-violet-700" title="Bài nhập thay theo bài giấy của em">nhập thay · {h.nhap_thay ?? 'nhân sự'}</span>}
              </td>
              <td className="font-semibold text-slate-800">{h.diem_10 ?? '—'}</td>
              {kq.phan.map((p) => <td key={p.phan} className="text-slate-600">{h.theo_phan ? h.theo_phan[p.phan] ?? 0 : '—'}</td>)}
              {kq.luyen_de === 'tren_lop' && <td className="text-right">
                {h.trang_thai !== 'da_nop' && <button onClick={() => setNhap(h)} title="Em không có máy: nhập đáp án theo bài giấy của em rồi nộp thay" className="rounded border border-violet-300 px-2 py-0.5 text-[11.5px] text-violet-700 hover:bg-violet-50">✍ Nhập thay</button>}
              </td>}
            </tr>
          ))}
        </tbody>
      </table>
      {nhap && <NhapThayModal baiTestId={luot.id} hs={nhap} onClose={() => setNhap(null)}
        onXong={(r) => { setMsg(`Đã nộp thay cho ${nhap.ho_ten}: ${r.so_cau} câu, ${r.diem_10 ?? '—'}/10.`); setNhap(null); void tai() }} />}
    </div>
  )
}

// ═══════════ NHẬP THAY (spec-luyen-de.md §3) ═══════════
// Em không có máy trong buổi luyện đề ⇒ trợ giảng nhập đáp án theo bài giấy của em rồi nộp thay. Phiếu = khung câu của bài (không đề,
// không đáp án đúng) + phần em đã tô dở trên máy nếu có. Kiểm dạng, nộp, chấm và ghi người nhập đều ở Postgres (fn_luyen_de_nhap_thay).
function NhapThayModal({ baiTestId, hs, onClose, onXong }: {
  baiTestId: string; hs: KetQuaHS; onClose: () => void; onXong: (r: { so_cau: number; diem_10: number | null }) => void
}) {
  const [ph, setPh] = useState<PhieuNhapThay | null>(null)
  const [da, setDa] = useState<Record<string, DapAnNhapThay>>({})
  const [busy, setBusy] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  useEffect(() => {
    setPh(null); setDa({}); setLoi(null)
    phieuNhapThay(baiTestId, hs.hoc_sinh_id).then((p) => { if (!p) throw new Error('Không mở được phiếu của bài này.'); setPh(p); setDa(p.da_luu ?? {}) }).catch((e) => setLoi(e.message ?? String(e)))
  }, [baiTestId, hs.hoc_sinh_id])
  const coDapAn = (v: DapAnNhapThay | undefined) => v != null && (Array.isArray(v) ? v.some((x) => x != null) : typeof v === 'string' ? v.trim() !== '' : true)
  const caus = ph?.cau ?? []
  const tenPhan = tenPhanHienThi(caus.map((c) => c.phan))   // các phần "Tự luận - Câu N" hiện thành một phần
  const phanCua = (c: { phan: string | null }) => tenPhan.get(c.phan ?? '') ?? c.phan ?? ''
  const phans = [...new Set(caus.map(phanCua))]
  const soDaNhap = caus.filter((c) => coDapAn(da[c.id])).length
  async function nop() {
    if (!ph || !soDaNhap) return
    if (!confirm(`Nộp thay cho ${hs.ho_ten}: đã nhập ${soDaNhap}/${caus.length} câu. Nộp xong máy chấm ngay và KHÔNG sửa được nữa. Tiếp tục?`)) return
    setBusy(true); setLoi(null)
    try {
      const gui: Record<string, DapAnNhapThay> = {}
      for (const c of caus) { const v = da[c.id]; if (coDapAn(v)) gui[c.id] = typeof v === 'string' ? v.trim() : v! }
      onXong(await nhapThayLuyenDe(baiTestId, hs.hoc_sinh_id, gui))
    } catch (e: any) { setLoi(e.message ?? String(e)) } finally { setBusy(false) }
  }
  const nut = (on: boolean) => `h-7 min-w-7 rounded border px-1.5 text-[12.5px] font-medium ${on ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-300 bg-white text-slate-600 hover:border-violet-400'}`
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/30 px-4" onClick={onClose}>
      <div className="flex max-h-[92vh] w-[640px] max-w-full flex-col rounded-2xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="border-b border-slate-100 px-5 py-3">
          <p className="text-[15px] font-semibold text-slate-900">Nhập thay · {hs.ho_ten}</p>
          <p className="mt-0.5 text-[12px] text-slate-500">Nhập đúng theo bài giấy của em. Bài sẽ ghi rõ người nhập thay.{ph?.trang_thai === 'dang_lam' && Object.keys(ph.da_luu ?? {}).length > 0 ? ` Em đã tô dở ${Object.keys(ph.da_luu).length} câu trên máy — đã nạp sẵn bên dưới.` : ''}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-3">
          {!ph ? <p className="text-[13px] text-slate-400">{loi ?? 'Đang tải phiếu…'}</p> : phans.map((pn) => {
            const ds = caus.filter((c) => phanCua(c) === pn)
            return (
              <div key={pn} className="mb-4">
                <p className="mb-1.5 text-[12.5px] font-semibold text-slate-700">{pn || 'Câu hỏi'}</p>
                <div className={ds[0]?.loai_cau === 'dung_sai' ? 'space-y-1.5' : 'grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2'}>
                  {ds.map((c, i) => (
                    <div key={c.id} className="flex items-center gap-2 text-[12.5px]">
                      <span className="w-12 shrink-0 text-slate-500">Câu {i + 1}</span>
                      {c.loai_cau === 'trac_nghiem' ? (
                        <span className="flex gap-1">{Array.from({ length: c.so_lua_chon ?? 4 }, (_, k) => (
                          <button key={k} onClick={() => setDa((s) => ({ ...s, [c.id]: k }))} className={nut(da[c.id] === k)}>{'ABCDEF'[k]}</button>
                        ))}</span>
                      ) : c.loai_cau === 'dung_sai' ? (
                        <span className="flex flex-wrap gap-x-4 gap-y-1">{Array.from({ length: c.so_y ?? 4 }, (_, k) => {
                          const cur = (Array.isArray(da[c.id]) ? da[c.id] : Array.from({ length: c.so_y ?? 4 }, () => null)) as ('D' | 'S' | null)[]
                          const dat = (v: 'D' | 'S') => setDa((s) => { const n = [...cur]; n[k] = v; return { ...s, [c.id]: n } })
                          return (
                            <span key={k} className="flex items-center gap-1">
                              <span className="text-slate-400">{'abcdef'[k]})</span>
                              <button onClick={() => dat('D')} className={nut(cur[k] === 'D')}>Đ</button>
                              <button onClick={() => dat('S')} className={nut(cur[k] === 'S')}>S</button>
                            </span>
                          )
                        })}</span>
                      ) : c.loai_cau === 'tra_loi_ngan' ? (
                        <input value={typeof da[c.id] === 'string' ? (da[c.id] as string) : ''} maxLength={c.kieu_nhap === 'phieu_4o' ? 4 : 40}
                          onChange={(e) => setDa((s) => ({ ...s, [c.id]: e.target.value }))} placeholder={c.kieu_nhap === 'phieu_4o' ? '4 ô' : 'đáp số'}
                          className={`${inp} w-24 font-mono`} />
                      ) : <span className="text-slate-400">câu chỉ có trên giấy</span>}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-3">
          <span className="text-[12.5px] text-slate-500">{ph ? `Đã nhập ${soDaNhap}/${caus.length} câu` : ''}</span>
          {ph && loi && <span className="text-[12.5px] text-rose-600">{loi}</span>}
          <button onClick={onClose} className="ml-auto rounded-lg border border-slate-300 px-3 py-1.5 text-[13px] text-slate-600">Huỷ</button>
          <button disabled={!ph || !soDaNhap || busy} onClick={nop} className="rounded-lg bg-violet-600 px-4 py-1.5 text-[13px] font-medium text-white disabled:opacity-40">{busy ? 'Đang nộp…' : 'Nộp thay'}</button>
        </div>
      </div>
    </div>
  )
}
