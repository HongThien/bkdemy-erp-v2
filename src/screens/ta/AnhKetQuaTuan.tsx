// ẢNH KẾT QUẢ TUẦN gửi phụ huynh qua Zalo (Thùy 16/12) — dựng từ tờ TỔNG KẾT tuần đã chốt (fn_mtt_hs, sổ mtt_chot),
// cùng nội dung màn Mục tiêu tuần của app PH: tiến độ · nhóm đạt · việc đã làm · hạng · Bài trên lớp · Ôn tập · Hoạt động.
// App chỉ ĐỊNH DẠNG số DB trả về — không tự tính (CLAUDE §2.0).
// Luật chụp ảnh DOM (memory/V1): màu INLINE hex (không class Tailwind — v4 ra oklch) · canh giữa bằng line-height + text-align,
// không flex-center · dòng hai đầu dùng <table>. Render ở toạ độ THẬT (top:0,left:0 — toạ độ âm làm html2canvas cắt lệch,
// bài học PhieuThongBao) nhưng opacity 0 để người dùng không thấy; bản sao trong html2canvas bật lại opacity 1 (onclone).
import type { CSSProperties } from 'react'
import { NHAN_MUC, TEN_VIEC, congNgay, ngayNgan, thuNgay, type MttNhom, type MttTo, type MttViec } from '../../lib/mucTieuTuan'

const W = 720
const FONT = "'Be Vietnam Pro', system-ui, -apple-system, 'Segoe UI', sans-serif"
const C = {
  chu: '#0f172a', phu: '#475569', mo: '#94a3b8', ke: '#e2e8f0', nen: '#f1f5f9',
  xanh: '#1d4ed8', tim: '#4338ca',
  g: '#047857', gNen: '#ecfdf5', gVien: '#a7f3d0',
  o: '#c2410c', oNen: '#fff7ed', oVien: '#fed7aa',
  r: '#b91c1c', rNen: '#fef2f2', rVien: '#fecaca',
  m: '#64748b', mNen: '#f1f5f9', mVien: '#e2e8f0',
}
type Tone = 'g' | 'o' | 'r' | 'm'
const mauPct = (p: number | null): Tone => (p == null ? 'm' : p >= 80 ? 'g' : p >= 50 ? 'o' : 'r')
const mucTone: Record<string, Tone> = { tot: 'g', tam_on: 'o', chua_tot: 'r' }

function Pill({ tone, children }: { tone: Tone; children: string }) {
  const s: CSSProperties = {
    display: 'inline-block', height: 24, lineHeight: '22px', padding: '0 10px', borderRadius: 12, fontSize: 13, fontWeight: 600,
    textAlign: 'center', whiteSpace: 'nowrap', boxSizing: 'border-box',
    color: C[tone], background: C[`${tone}Nen` as const], border: `1px solid ${C[`${tone}Vien` as const]}`,
  }
  return <span style={s}>{children}</span>
}

function DaiPhan({ ten, mau }: { ten: string; mau: string }) {
  return <div style={{ marginTop: 18, height: 34, lineHeight: '34px', borderRadius: 10, background: mau, color: '#ffffff', fontSize: 16, fontWeight: 700, padding: '0 14px' }}>{ten}</div>
}

// "Tăng 40 → 65%" · "giữ 65%" · "65%" · "chưa có lần đo" — y như app PH (ketQua)
function ketQua(n: MttNhom): string {
  if (n.p == null) return 'chưa có lần đo'
  if (n.p_dau == null || n.p_dau === n.p) return n.p_dau == null ? `${n.p}%` : `giữ ${n.p}%`
  return `${n.p > n.p_dau ? 'Tăng' : 'Giảm'} ${n.p_dau} → ${n.p}%`
}

function Nhom({ n }: { n: MttNhom }) {
  const tone = mauPct(n.p)
  return (
    <div style={{ padding: '10px 2px', borderBottom: `1px solid ${C.nen}` }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}><tbody><tr>
        <td style={{ fontSize: 15, fontWeight: 600, color: C.chu, lineHeight: '22px', paddingRight: 10 }}>{n.ten}</td>
        <td style={{ width: 1, whiteSpace: 'nowrap', textAlign: 'right', verticalAlign: 'top' }}>
          {n.p == null ? <Pill tone="m">Chưa đo</Pill> : n.dat_mt != null ? <Pill tone={n.dat_mt ? 'g' : 'o'}>{n.dat_mt ? 'Đạt' : 'Chưa đạt'}</Pill> : null}
        </td>
      </tr></tbody></table>
      <div style={{ position: 'relative', marginTop: 8, height: 10, borderRadius: 5, background: C.nen }}>
        <div style={{ position: 'absolute', left: 0, top: 0, height: 10, borderRadius: 5, width: `${Math.max(0, Math.min(100, n.p ?? 0))}%`, background: C[tone] }} />
        {n.mt != null && <div style={{ position: 'absolute', top: -2, height: 14, width: 3, borderRadius: 2, left: `calc(${Math.min(100, n.mt)}% - 1px)`, background: C.tim, border: '1px solid #ffffff' }} />}
      </div>
      <div style={{ marginTop: 6, fontSize: 13, color: C.phu, lineHeight: '18px' }}>
        Mục tiêu tuần <b style={{ color: C.chu }}>{n.mt != null ? `${n.mt}%` : '—'}</b> · <b style={{ color: C[tone] }}>{ketQua(n)}</b>
      </div>
    </div>
  )
}

// dòng phụ gọn của 1 việc — y như app PH (moTaGon)
function moTaGon(v: MttViec): string {
  const x: (string | null | undefined)[] = []
  if (v.loai === 'btvn') x.push(v.tt === 'sap_toi' ? (v.han ? `hạn trước buổi ${thuNgay(v.han)}` : null) : v.tt === 'chua_nop' ? 'chưa nộp' : v.tt === 'cho_cham' ? 'đã nộp, đang chấm'
    : v.nop === 'nop_muon' ? 'nộp muộn' : v.nop === 'nop_dung_han' ? 'nộp đúng hạn' : null)
  if (v.loai === 'sau_gio' || v.loai === 'bo_tro') x.push(v.gio, v.phong ? `phòng ${v.phong}` : null)
  if (v.tt === 'vang') x.push('vắng'); if (v.tt === 'xin_phep') x.push('xin phép')
  return x.filter(Boolean).join(' · ')
}

function Viec({ v }: { v: MttViec }) {
  const xong = v.tt === 'xong' || v.tt === 'cho_cham'
  const tone: Tone = xong ? 'g' : v.tt === 'sap_toi' ? 'm' : 'r'
  const phu = moTaGon(v)
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', borderBottom: `1px solid ${C.nen}` }}><tbody><tr>
      <td style={{ width: 34, padding: '9px 0', verticalAlign: 'top' }}>
        <div style={{ width: 24, height: 24, lineHeight: '24px', borderRadius: 12, textAlign: 'center', fontSize: 13, fontWeight: 700, color: C[tone], background: C[`${tone}Nen` as const] }}>{xong ? '✓' : v.tt === 'sap_toi' ? '○' : '!'}</div>
      </td>
      <td style={{ padding: '9px 0', verticalAlign: 'top' }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: C.chu, lineHeight: '22px' }}>{TEN_VIEC[v.loai]} · {thuNgay(v.ngay)}</div>
        {phu && <div style={{ fontSize: 13, color: tone === 'r' ? C.r : C.phu, lineHeight: '18px' }}>{phu}</div>}
        {v.ghi_chu && <div style={{ fontSize: 13, color: v.tt === 'vang' ? C.r : C.o, lineHeight: '18px' }}>{v.ghi_chu}</div>}
      </td>
      <td style={{ width: 1, whiteSpace: 'nowrap', textAlign: 'right', padding: '9px 0', verticalAlign: 'top' }}>
        {v.pct != null && <span style={{ fontSize: 14, fontWeight: 700, color: C.chu, marginRight: 8, lineHeight: '24px' }}>{v.pct}%</span>}
        {v.muc ? <Pill tone={mucTone[v.muc] ?? 'm'}>{NHAN_MUC[v.muc]}</Pill>
          : v.tt !== 'sap_toi' && v.tt !== 'xong' ? <Pill tone={v.tt === 'cho_cham' ? 'm' : 'r'}>{v.tt === 'cho_cham' ? 'Chờ chấm' : v.tt === 'vang' ? 'Vắng' : v.tt === 'xin_phep' ? 'Xin phép' : 'Chưa nộp'}</Pill> : null}
      </td>
    </tr></tbody></table>
  )
}

function O({ nhan, so, phu, mau }: { nhan: string; so: string; phu?: string | null; mau?: string }) {
  return (
    <td style={{ width: '25%', padding: 4, verticalAlign: 'top' }}>
      <div style={{ background: C.nen, borderRadius: 12, padding: '10px 12px', height: 88, boxSizing: 'border-box' }}>
        <div style={{ fontSize: 12.5, color: C.m, lineHeight: '16px' }}>{nhan}</div>
        <div style={{ fontSize: 26, fontWeight: 800, color: mau ?? C.chu, lineHeight: '36px' }}>{so}</div>
        {phu && <div style={{ fontSize: 12, color: C.phu, lineHeight: '16px' }}>{phu}</div>}
      </div>
    </td>
  )
}

export function AnhKetQuaTuan({ to }: { to: MttTo }) {
  const p1 = to.nhom.filter((n) => n.phan === 1)
  const p2 = to.nhom.filter((n) => n.phan === 2)
  const daLam = to.viec.filter((v) => v.tt !== 'sap_toi')
  const chuaToi = to.viec.filter((v) => v.tt === 'sap_toi')
  const d = to.tien_do_d
  const chenh = d == null ? null : d > 0 ? `▲ ${d} so với đầu tuần` : d < 0 ? `▼ ${-d} so với đầu tuần` : '= đầu tuần'
  const nhomDat = to.nhom_dat ?? null, nhomTong = to.nhom_tong ?? null
  return (
    <div style={{ width: W, boxSizing: 'border-box', padding: '28px 30px 22px', background: '#ffffff', fontFamily: FONT, color: C.chu }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}><tbody><tr>
        <td><img src="/Logo.png" alt="BK Academy" style={{ height: 44, width: 'auto', display: 'block' }} /></td>
        <td style={{ textAlign: 'right', fontSize: 14, color: C.phu, lineHeight: '20px' }}>{to.mon}<br />Tuần {ngayNgan(to.tuan)} – {ngayNgan(to.den_ngay)}</td>
      </tr></tbody></table>
      <div style={{ marginTop: 16, fontSize: 28, fontWeight: 800, color: C.xanh, lineHeight: '36px' }}>Kết quả học tập tuần</div>
      <div style={{ marginTop: 4, fontSize: 20, fontWeight: 700, lineHeight: '28px' }}>{to.hs.ten}{to.hs.lop && <span style={{ fontWeight: 500, color: C.phu }}> · Lớp {to.hs.lop}</span>}</div>

      <table style={{ width: 'calc(100% + 8px)', margin: '12px -4px 0', borderCollapse: 'collapse', tableLayout: 'fixed' }}><tbody><tr>
        <O nhan="Tiến độ mục tiêu" so={to.tien_do == null ? '—' : `${Math.round(to.tien_do)}%`} phu={chenh} mau={C.tim} />
        <O nhan="Nhóm đạt mục tiêu" so={nhomDat != null && nhomTong != null ? `${nhomDat}/${nhomTong}` : '—'} />
        <O nhan="Việc đã làm" so={`${to.viec_xong}/${to.viec_tong}`} />
        <O nhan="Xếp hạng tiến độ" so={to.hang ? `#${to.hang}` : '—'} phu={to.hang && to.so_hs ? `trên ${to.so_hs} học sinh` : null} />
      </tr></tbody></table>

      <DaiPhan ten="Bài trên lớp" mau="#2563eb" />
      {p1.length ? p1.map((n) => <Nhom key={n.ma} n={n} />) : <div style={{ padding: '10px 2px', fontSize: 14, color: C.phu }}>Trong tuần không có bài trên lớp.</div>}
      {p2.length > 0 && <><DaiPhan ten="Ôn tập kiến thức" mau="#ea580c" />{p2.map((n) => <Nhom key={n.ma} n={n} />)}</>}

      <DaiPhan ten="Hoạt động trong tuần" mau="#059669" />
      {to.viec.length === 0 && <div style={{ padding: '10px 2px', fontSize: 14, color: C.phu }}>Trong tuần không có việc nào.</div>}
      {daLam.map((v) => <Viec key={v.loai + v.buoi_id} v={v} />)}
      {chuaToi.length > 0 && <div style={{ marginTop: 8, fontSize: 13, fontWeight: 600, color: C.m }}>Chưa tới hạn lúc chốt</div>}
      {chuaToi.map((v) => <Viec key={v.loai + v.buoi_id} v={v} />)}
      <div style={{ padding: '9px 2px', fontSize: 14, color: C.phu, lineHeight: '20px' }}>
        Tự luyện trên app: <b style={{ color: C.chu }}>{to.tu_luyen.so_cau > 0 ? `${to.tu_luyen.so_cau} câu · ${to.tu_luyen.so_luot} lượt` : 'chưa luyện câu nào'}</b>
        {to.tu_luyen.pct != null && ` · đúng ${to.tu_luyen.pct}%`}
      </div>

      <div style={{ marginTop: 12, paddingTop: 10, borderTop: `1px solid ${C.ke}`, fontSize: 12.5, color: C.m, lineHeight: '18px' }}>
        Kết quả chốt 00:00 {thuNgay(congNgay(to.tuan, 7))} · xem chi tiết từng buổi trên app BK Phụ huynh.
      </div>
    </div>
  )
}

// Dựng ảnh PNG (scale 2) từ tờ tổng kết. Gọi trước khi bấm Copy để lúc bấm có sẵn blob — clipboard.write chạy ngay trong cú bấm.
export async function dungAnhKetQuaTuan(to: MttTo): Promise<Blob> {
  try { await document.fonts.load("800 28px 'Be Vietnam Pro'", 'Kết quả'); await document.fonts.load("600 15px 'Be Vietnam Pro'", 'Đạt') } catch { /* font lỗi ⇒ font hệ thống */ }
  const host = document.createElement('div')
  host.id = 'anh-kq-tuan-' + Math.random().toString(36).slice(2)
  host.style.cssText = 'position:fixed;top:0;left:0;z-index:-1;opacity:0;pointer-events:none'
  document.body.appendChild(host)
  const [{ createRoot }, { default: html2canvas }] = await Promise.all([import('react-dom/client'), import('html2canvas-pro')])
  const root = createRoot(host)
  try {
    root.render(<AnhKetQuaTuan to={to} />)
    await new Promise((r) => setTimeout(r, 60))
    const img = host.querySelector('img') as HTMLImageElement | null   // chờ logo
    if (img && !img.complete) await new Promise((r) => { img.onload = r; img.onerror = r; setTimeout(r, 3000) })
    const node = host.firstElementChild as HTMLElement
    const canvas = await html2canvas(node, {
      scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false,
      width: node.scrollWidth, height: node.scrollHeight, windowWidth: node.scrollWidth, windowHeight: node.scrollHeight,
      onclone: (doc) => { const h = doc.getElementById(host.id); if (h) { h.style.opacity = '1'; h.style.zIndex = '1' } },
    })
    return await new Promise<Blob>((ok, loi) => canvas.toBlob((b) => (b ? ok(b) : loi(new Error('Không tạo được ảnh.'))), 'image/png'))
  } finally { root.unmount(); host.remove() }
}
