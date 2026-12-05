// MỤC VĂN BẢN của một Phần trong tài liệu CHUYÊN ĐỀ (Thùy 02/12 — "Sổ tay kiến thức", spec-builder §7c).
// Mỗi mục = tên mục + nội dung gõ theo thẻ lý thuyết (##PP phương pháp · ##VD ví dụ · ##TC kiến thức cần nhớ · ##CY chú ý · ##NX nhận xét
// — spec-ban-do-toan §8.2), xem trước bằng đúng trình hiển thị của ô Lý thuyết trên bản đồ và của bản in.
// Ghi qua RPC (fn_tl_vb_*), mỗi lệnh trả về dòng vừa ghi ⇒ cha vá đúng Phần đó tại chỗ, không tải lại tài liệu (CLAUDE §2).
import { useState } from 'react'
import { vbGhi, vbXoa, vbXep, loiDoc, type NdVanBan } from '../../../lib/tailieuBdm'
import { demViDu } from '../../../lib/lythuyetBlocks'
import { LT_CORE_CSS, LyThuyetBlocksPreview, inp } from '../../kho/ui'

const GOI_Y = 'Gõ nội dung theo thẻ, mỗi khối cách nhau MỘT dòng trống:\n\n##PP\nBước thứ nhất (mỗi dòng là một bước, không gõ "Bước 1")\nBước thứ hai\n\n##VD\nĐề bài của ví dụ (viết liền, không dòng trống)\nBài giải:\nLời giải từng dòng… Công thức đặt trong $…$, ví dụ $\\frac{1}{2}$\n\n##TC Kiến thức cần nhớ · ##CY Chú ý · ##NX Nhận xét\nChèn hình: ![](đường dẫn ảnh) trên một dòng riêng'

type Nhap = { phanId: string | null; tieuDe: string; noiDung: string }

export default function MucVanBan({ buoiId, ds, chiXem, onDoi, cauTruoc = 0 }: {
  buoiId: string; ds: NdVanBan[]; chiXem: boolean
  cauTruoc?: number   // số câu (khung ##VD) của mọi mục đứng trước Phần này — đánh số "Câu N" nối tiếp cả tài liệu
  onDoi: (ds: NdVanBan[]) => void   // danh sách mục MỚI của Phần này (cha vá tại chỗ)
}) {
  const [nhap, setNhap] = useState<Nhap | null>(null)      // mục đang soạn (phanId null = mục mới)
  const [mo, setMo] = useState<Set<string>>(new Set())      // mục đang mở xem đầy đủ
  const [dang, setDang] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)

  const lam = async (f: () => Promise<void>) => { setLoi(null); setDang(true); try { await f() } catch (e) { setLoi(loiDoc(e)) } finally { setDang(false) } }
  const luu = () => nhap && lam(async () => {
    const r = await vbGhi(buoiId, nhap.phanId, nhap.tieuDe, nhap.noiDung)
    onDoi(nhap.phanId ? ds.map((x) => x.phan_id === r.phan_id ? r : x) : [...ds, r])
    setNhap(null)
  })
  const xoa = (m: NdVanBan) => {
    if (!confirm(`Xoá mục "${m.tieu_de}"? Nội dung của mục sẽ mất hẳn.`)) return
    void lam(async () => { await vbXoa(m.phan_id); onDoi(ds.filter((x) => x.phan_id !== m.phan_id)) })
  }
  // Đổi chỗ: vá màn NGAY, ghi nền; lỗi thì trả lại thứ tự cũ (chuẩn chung #1 của builder).
  const doi = (i: number, dir: -1 | 1) => {
    const j = i + dir
    if (j < 0 || j >= ds.length) return
    const moi = [...ds]; [moi[i], moi[j]] = [moi[j], moi[i]]
    setLoi(null); onDoi(moi)
    vbXep(buoiId, moi.map((x) => x.phan_id)).catch((e) => { onDoi(ds); setLoi(loiDoc(e)) })
  }
  const batMo = (id: string) => setMo((s) => { const x = new Set(s); if (x.has(id)) x.delete(id); else x.add(id); return x })
  const thieu = !nhap?.tieuDe.trim() || !nhap?.noiDung.trim()
  // Số câu đứng trước từng mục trong Phần này (chỉ đếm để hiện "Câu N" nối tiếp).
  const truocMuc = (i: number) => cauTruoc + ds.slice(0, i).reduce((s, x) => s + demViDu(x.noi_dung), 0)
  const idxNhap = nhap?.phanId ? ds.findIndex((x) => x.phan_id === nhap.phanId) : ds.length

  const khungSoan = nhap && (
    <div className="rounded-lg border border-teal-300 bg-white p-3 shadow-sm">
      <input autoFocus value={nhap.tieuDe} onChange={(e) => setNhap({ ...nhap, tieuDe: e.target.value })} placeholder="Tên mục — ví dụ: 1.5. Câu hỏi phụ — Dạng 1: Tìm x để P = p"
        className={`${inp} h-9 font-semibold`} />
      <div className="mt-2 grid gap-3 lg:grid-cols-2">
        <textarea value={nhap.noiDung} onChange={(e) => setNhap({ ...nhap, noiDung: e.target.value })} placeholder={GOI_Y}
          className="h-[420px] w-full resize-y rounded-md border border-slate-300 p-3 font-mono text-[13px] leading-relaxed outline-none focus:border-teal-500" />
        <div className="h-[420px] overflow-auto rounded-md border border-slate-200 bg-slate-50/50 p-3 text-[15px] leading-loose text-slate-800">
          {nhap.noiDung.trim() ? <LyThuyetBlocksPreview text={nhap.noiDung} tuyChon={{ nhanViDu: 'Câu', viDuTruoc: truocMuc(idxNhap) }} /> : <span className="text-[13px] text-slate-400">— Xem trước hiện ở đây</span>}
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <button onClick={luu} disabled={thieu || dang} title={thieu ? 'Cần đủ tên mục và nội dung' : ''} className="rounded-md bg-teal-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-teal-500 disabled:opacity-40">{dang ? 'Đang lưu…' : 'Lưu mục'}</button>
        <button onClick={() => { setNhap(null); setLoi(null) }} disabled={dang} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">Huỷ</button>
      </div>
    </div>
  )

  if (chiXem && ds.length === 0) return null
  return (
    <div className="space-y-2">
      <style>{LT_CORE_CSS}</style>
      <div className="flex items-center gap-2">
        <span className="text-[12px] font-bold uppercase tracking-wide text-teal-700">📝 Mục kiến thức{ds.length ? ` (${ds.length})` : ''}</span>
        {!chiXem && !nhap && <button onClick={() => { setLoi(null); setNhap({ phanId: null, tieuDe: '', noiDung: '' }) }} className="rounded-md border border-teal-300 bg-teal-50 px-2.5 py-1 text-[12px] font-medium text-teal-700 hover:bg-teal-100">＋ Thêm mục kiến thức</button>}
      </div>
      {loi && <div className="rounded-md border border-rose-200 bg-rose-50 px-3 py-1.5 text-[13px] text-rose-700">⚠ {loi}</div>}
      {ds.map((m, i) => nhap?.phanId === m.phan_id ? <div key={m.phan_id}>{khungSoan}</div> : (
        <div key={m.phan_id} id={`p-${m.phan_id}`} className="scroll-mt-3 rounded-lg border border-teal-200 bg-teal-50/30">
          <div className="flex items-center gap-2 px-3 py-2">
            <button onClick={() => batMo(m.phan_id)} className="min-w-0 flex-1 truncate text-left text-[14px] font-semibold text-slate-800" title="Bấm để xem / thu gọn nội dung">
              <span className="mr-1.5 text-teal-600">{mo.has(m.phan_id) ? '▾' : '▸'}</span>{m.tieu_de}
            </button>
            {!chiXem && <>
              <button onClick={() => doi(i, -1)} disabled={i === 0} title="Lên" className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[12px] text-slate-500 hover:text-teal-700 disabled:opacity-30">▲</button>
              <button onClick={() => doi(i, 1)} disabled={i === ds.length - 1} title="Xuống" className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[12px] text-slate-500 hover:text-teal-700 disabled:opacity-30">▼</button>
              <button onClick={() => { setLoi(null); setNhap({ phanId: m.phan_id, tieuDe: m.tieu_de, noiDung: m.noi_dung }) }} disabled={!!nhap} className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[12px] text-slate-600 hover:border-teal-300 hover:text-teal-700 disabled:opacity-30">✎ Sửa</button>
              <button onClick={() => xoa(m)} disabled={dang} title="Xoá mục" className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[12px] text-slate-400 hover:border-rose-300 hover:text-rose-600">✕</button>
            </>}
          </div>
          {mo.has(m.phan_id) && <div className="border-t border-teal-100 bg-white px-4 py-3 text-[15px] leading-loose text-slate-800"><LyThuyetBlocksPreview text={m.noi_dung} tuyChon={{ nhanViDu: 'Câu', viDuTruoc: truocMuc(i) }} /></div>}
        </div>
      ))}
      {nhap && nhap.phanId === null && khungSoan}
    </div>
  )
}
