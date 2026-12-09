// ============================================================================
// NutMoChoHS — nút "📱 Mở cho HS" trên thanh trên của màn đề (Kho đề thi), Thùy 09/12.
// Chỉ hiện với ĐỀ CƯƠNG. Bật ⇒ HS đúng khối thấy đề ở ô "Ôn thi học kì I" trên app (xem đề + đáp án + lời giải, luyện).
// KHÔNG duyệt câu, KHÔNG đưa vào kho (khác nút Duyệt đề). Quyền + trạng thái do DB trả (fn_de_thi_mo_hs / _dat, mig 202612091549);
// bấm = một RPC, vá đúng nút này tại chỗ.
// ============================================================================
import { useEffect, useState } from 'react'
import { moChoHsCuaDe, datMoChoHs, type MoChoHs } from '../../lib/onthi'

const ngay = (s?: string | null) => {
  if (!s) return ''
  const d = new Date(s)
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`
}

export default function NutMoChoHS({ deId, onBao }: { deId: string; onBao: (ok: boolean, t: string) => void }) {
  const [s, setS] = useState<MoChoHs | null>(null)
  const [dang, setDang] = useState(false)
  useEffect(() => {
    let song = true
    setS(null)
    moChoHsCuaDe(deId).then((r) => { if (song) setS(r) }).catch(() => {})
    return () => { song = false }
  }, [deId])

  if (!s?.ap_dung || (!s.duoc_mo && !s.mo)) return null
  const tieuDe = s.mo
    ? `HS đúng khối đang thấy đề cương này ở ô "Ôn thi học kì I" (xem + luyện)${s.boi_ten ? ` — ${s.boi_ten} mở` : ''}${s.at ? ` ${ngay(s.at)}` : ''}.${s.duoc_mo ? ' Bấm để tắt.' : ''}`
    : 'Mở đề cương này cho HS đúng khối: xem đề + đáp án + lời giải và luyện ở ô "Ôn thi học kì I". Không duyệt câu, không đưa vào kho.'
  return (
    <button disabled={!s.duoc_mo || dang} title={tieuDe}
      onClick={async () => {
        setDang(true)
        try { const r = await datMoChoHs(deId, !s.mo); setS(r); onBao(true, r.mo ? 'Đã mở đề cương cho HS' : 'Đã tắt — HS không còn thấy đề cương này') }
        catch (e: any) { onBao(false, e?.message ?? String(e)) } finally { setDang(false) }
      }}
      className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[12px] font-semibold disabled:cursor-default ${s.mo ? 'border-sky-300 bg-sky-50 text-sky-700' : 'border-slate-200 bg-white text-slate-500 hover:border-sky-300 hover:text-sky-600'}`}>
      {dang ? 'Đang lưu…' : s.mo ? `📱 Đang mở cho HS${s.at ? ` · ${ngay(s.at)}` : ''}` : '📱 Mở cho HS'}
    </button>
  )
}
