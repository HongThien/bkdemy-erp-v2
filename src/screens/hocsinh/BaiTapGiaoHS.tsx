// ============================================================================
// BaiTapGiaoHS — "Bài tập bổ trợ" (ô bai_tap_giao). Thùy 11/09 đặt chỗ; 04/12 thành màn thật (spec-luyen-de.md §6.4, §9).
// Trưởng khối giao THÊM nhóm bài cho em (14/12: mọi em, mọi lớp — không còn "lớp giai đoạn luyện đề"). Mỗi nhóm một thẻ, cũ nhất ở trên:
//   các dạng của nhóm → LUYỆN theo dạng (lô 3 câu, có lời giải ngay, bao nhiêu cũng được) → TEST một lượt (nộp 1 lần).
//   Không khoá, không cần có mặt ở trung tâm. Nộp test là nhóm rời danh sách (DB tự đóng — trigger).
//   Thẻ nói VÌ SAO có bài: câu em sai ở đề nào (bấm xem lại bài đó nếu là bài làm kiểu thi).
// Mọi luật (chọn câu, MCQ trước, chừa câu cho test, điều kiện mở test) ở DB — màn chỉ gọi hàm và hiện.
// Dựng bằng skin/KhungHS theo style em đang chọn (design/STYLE-HS.md) — không mã màu gõ tay.
// LamBai / LamET truyền vào qua props (không import ngược HocSinhApp → tránh vòng import), như CaBoTroHS.
// ============================================================================
import { useEffect, useState, type ComponentType, type ReactNode } from 'react'
import { ManHS, DauTrangHS, TheHS, NutHS, NhanHS, NhomHS, TrongHS, MAU, THE, HEAD } from './skin/KhungHS'
import { baiTapCuaToi, sinhLoLuyenBt, sinhTestBt, mauNgayTreo, TEN_THU, type BaiTapDs, type NhomTreo } from '../../lib/baiTapBoTro'
import { layBaiTestCaNhan } from '../../lib/botro_yeu_ca'
import type { BaiTestCuaHS } from '../../lib/testonline'
import { ddmmVN } from '../../lib/tuan'
import { TenCT } from '../kho/ui'

type LamBaiProps = { baiTestId: string; hocSinhId: string; onXong: () => void; doneCaption?: string; doneExtra?: ReactNode; desktop?: boolean }
type LamETProps = { test: BaiTestCuaHS; hocSinhId: string; onXong: () => void }
type Props = { hocSinhId: string; desktop?: boolean; gioiTinh: 'nam' | 'nu' | null; onXong: () => void; LamBai: ComponentType<LamBaiProps>; LamET: ComponentType<LamETProps> }

type View =
  | { kind: 'ds' }
  | { kind: 'the'; id: string }
  | { kind: 'luyen'; id: string; maDang: string; baiTestId: string }
  | { kind: 'lam_et'; id: string | null; test: BaiTestCuaHS }

// Số ngày treo chỉ để nhìn (spec §8): < 5 mờ · 5–8 cảnh báo · ≥ 9 đỏ — màu ngữ nghĩa cố định của skin
const MAU_NGAY = { xam: MAU.muted, vang: MAU.canhBao, do: MAU.sai } as const
const ngayCua = (t: string) => new Date(t).toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' })
const THI = new Set(['et', 'de_thi', 'bo_tro_test', 'retest', 'thi_thu'])

export default function BaiTapGiaoHS({ hocSinhId, desktop, onXong, LamBai, LamET }: Props) {
  const [ds, setDs] = useState<BaiTapDs | undefined>(undefined)   // undefined = đang tải
  const [view, setView] = useState<View>({ kind: 'ds' })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  const tai = async () => { try { setDs(await baiTapCuaToi()) } catch (e: any) { setErr(e?.message ?? String(e)); setDs((d) => d ?? { treo: [], xong: [] }) } }
  useEffect(() => { void tai() }, [])

  async function luyen(t: NhomTreo, maDang: string) {
    setBusy(true); setErr(null)
    try { const r = await sinhLoLuyenBt(t.id, maDang); setView({ kind: 'luyen', id: t.id, maDang, baiTestId: r.bai_test_id }) }
    catch (e: any) { setErr(e?.message ?? String(e)) } finally { setBusy(false) }
  }
  async function moTest(t: NhomTreo) {
    setBusy(true); setErr(null)
    try { const r = await sinhTestBt(t.id); setView({ kind: 'lam_et', id: t.id, test: await layBaiTestCaNhan(r.bai_test_id) }) }
    catch (e: any) { setErr(e?.message ?? String(e)) } finally { setBusy(false) }
  }
  async function xemLai(baiTestId: string, id: string) {
    setBusy(true); setErr(null)
    try { setView({ kind: 'lam_et', id, test: await layBaiTestCaNhan(baiTestId) }) }
    catch (e: any) { setErr(e?.message ?? String(e)) } finally { setBusy(false) }
  }

  // ── đang làm bài: màn bài tự lo khung ──
  if (view.kind === 'lam_et') {
    const v = view
    return <LamET test={v.test} hocSinhId={hocSinhId} onXong={async () => { await tai(); setView(v.id ? { kind: 'the', id: v.id } : { kind: 'ds' }) }} />
  }
  if (view.kind === 'luyen') {
    const v = view
    return (
      <LamBai key={v.baiTestId} baiTestId={v.baiTestId} hocSinhId={hocSinhId} desktop={desktop}
        onXong={async () => { await tai(); setView({ kind: 'the', id: v.id }) }}
        doneCaption="Luyện thêm lô nữa, hoặc về thẻ để làm dạng khác / làm Test."
        doneExtra={
          <div className={`mt-3 flex w-full flex-col gap-2 ${desktop ? 'max-w-sm' : ''}`}>
            {err && <p className="text-[14px]" style={{ color: MAU.sai }}>{err}</p>}
            <NutHS tat={busy} onClick={() => { const t = ds?.treo.find((x) => x.id === v.id); if (t) void luyen(t, v.maDang) }} className="w-full">
              {busy ? 'Đang lấy câu…' : 'Luyện tiếp dạng này →'}
            </NutHS>
            <NutHS phu onClick={async () => { await tai(); setView({ kind: 'the', id: v.id }) }} className="w-full !text-[15.5px] !font-medium">Về thẻ nhóm</NutHS>
          </div>
        } />
    )
  }

  if (ds === undefined) return <ManHS><DauTrangHS tieuDe="Bài tập bổ trợ" onBack={onXong} /><TrongHS>Đang tải…</TrongHS></ManHS>

  // ── một thẻ nhóm ──
  if (view.kind === 'the') {
    const t = ds.treo.find((x) => x.id === view.id)
    if (!t) {   // vừa nộp test ⇒ nhóm đã rời danh sách
      const x = ds.xong.find((y) => y.id === view.id)
      return (
        <ManHS>
          <DauTrangHS tieuDe="Bài tập bổ trợ" onBack={() => setView({ kind: 'ds' })} />
          <TheHS className="p-6 text-center">
            <p className="text-[40px]">🎉</p>
            <p className="mt-1 text-[18px] font-extrabold" style={{ ...HEAD, color: MAU.ink }}>{x ? `Xong nhóm ${x.ten}` : 'Nhóm này đã xong'}</p>
            {x?.dong_kieu === 'test' && x.test_tong != null && <p className="mt-1 text-[15px]" style={{ color: MAU.muted }}>Bài test: {x.test_dung ?? 0}/{x.test_tong} câu đúng.</p>}
            <NutHS className="mt-4" onClick={() => setView({ kind: 'ds' })}>Về danh sách</NutHS>
          </TheHS>
        </ManHS>
      )
    }
    return (
      <ManHS>
        <DauTrangHS tieuDe={t.ten} phu={[t.mon, t.cha].filter(Boolean).join(' · ')} onBack={() => setView({ kind: 'ds' })} />
        {err && <p className="text-[14px]" style={{ color: MAU.sai }}>{err}</p>}

        {t.vi_sao.length > 0 && (
          <TheHS className="p-4">
            <p className="text-[15px] font-bold" style={{ ...HEAD, color: MAU.ink }}>Vì sao có bài này</p>
            <div className="mt-2 flex flex-col gap-2">
              {t.vi_sao.map((v) => {
                const xem = THI.has(v.loai) || !!v.luyen_de
                return (
                  <div key={v.bai_test_id} className="flex items-center gap-3">
                    <span className="min-w-0 flex-1 text-[14px] leading-snug" style={{ color: MAU.ink }}>
                      {ddmmVN(v.ngay)} · {v.ten} — sai {v.so_sai} câu <span style={{ color: MAU.muted }}>(câu {v.cau.join(', ')})</span>
                    </span>
                    {xem && <NutHS phu tat={busy} onClick={() => void xemLai(v.bai_test_id, t.id)} className="!h-9 !px-3 !text-[13.5px]">Xem lại</NutHS>}
                  </div>
                )
              })}
            </div>
          </TheHS>
        )}

        <NhomHS>Luyện theo dạng · mỗi lô 3 câu</NhomHS>
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
          {t.dang.map((d) => (
            <div key={d.ma_dang} className="p-4" style={THE}>
              <div className="flex items-start gap-3">
                <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[16px] text-[26px]" style={{ background: MAU.surface2 }}>{d.tra_loi === 0 ? '🎯' : '📖'}</span>
                <span className="min-w-0 flex-1 pt-0.5">
                  <span className="block text-[16px] font-extrabold leading-tight" style={{ ...HEAD, color: MAU.ink }}><TenCT ten={d.ten ?? d.ma_dang} /></span>
                  <span className="mt-1 block text-[13px]" style={{ color: MAU.muted }}>{d.so_lo ? `${d.so_lo} lô đã luyện` : 'chưa luyện'}</span>
                </span>
                {d.tra_loi > 0 && <NhanHS mau={MAU.dung}>{d.dung}/{d.tra_loi} đúng</NhanHS>}
              </div>
              <NutHS tat={busy} onClick={() => void luyen(t, d.ma_dang)} className="mt-3 w-full">{d.so_lo ? 'Luyện tiếp →' : 'Bắt đầu luyện →'}</NutHS>
            </div>
          ))}
        </div>

        <TheHS className="p-4">
          <p className="text-[16px] font-extrabold" style={{ ...HEAD, color: MAU.ink }}>{t.test ? `Test đang làm dở · ${t.test.tra_loi}/${t.test.so_cau} câu` : 'Bài test của nhóm'}</p>
          <p className="mt-1 text-[13.5px] leading-snug" style={{ color: MAU.muted }}>
            Luyện ít nhất một lô ở mỗi dạng rồi làm Test. Test nộp một lần, đáp án hiện sau khi nộp — nộp xong là nhóm này xong.
          </p>
          <NutHS tat={busy} onClick={() => void moTest(t)} className="mt-3 w-full">{t.test ? 'Làm tiếp test →' : 'Làm test →'}</NutHS>
        </TheHS>
      </ManHS>
    )
  }

  // ── danh sách nhóm ──
  return (
    <ManHS>
      <DauTrangHS tieuDe="Bài tập bổ trợ" phu={ds.treo.length ? `${ds.treo.length} nhóm đang chờ em` : undefined} onBack={onXong} />
      {err && <p className="text-[14px]" style={{ color: MAU.sai }}>{err}</p>}
      {ds.treo.length === 0 ? (
        <TrongHS>Hiện em chưa có bài tập bổ trợ nào. Khi thầy cô giao nhóm bài em cần luyện thêm, bài sẽ hiện ở đây.</TrongHS>
      ) : (
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
          {ds.treo.map((t) => (
            <TheHS key={t.id} onClick={() => { setErr(null); setView({ kind: 'the', id: t.id }) }} className="p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[16px] text-[26px]" style={{ background: MAU.surface2 }}>{t.test ? '📝' : t.so_dang_da_luyen ? '📖' : '📚'}</span>
                <span className="min-w-0 flex-1 pt-0.5">
                  <span className="block text-[16.5px] font-extrabold leading-tight" style={{ ...HEAD, color: MAU.ink }}>{t.ten}</span>
                  <span className="mt-1 block text-[13px]" style={{ color: MAU.muted }}>
                    {[t.mon, `giao ${ddmmVN(ngayCua(t.giao_at))}`, t.lan > 1 ? `nhắc lại · lần ${t.lan}` : null, `đã luyện ${t.so_dang_da_luyen}/${t.dang.length} dạng`].filter(Boolean).join(' · ')}
                  </span>
                </span>
                <span className="shrink-0 text-[13px] font-bold tabular-nums" style={{ color: MAU_NGAY[mauNgayTreo(t.so_ngay)] }}>{t.so_ngay} ngày</span>
              </div>
            </TheHS>
          ))}
        </div>
      )}
      {(ds.buoi ?? []).length > 0 && (
        <>
          <NhomHS>Buổi bổ trợ của lớp</NhomHS>
          <TheHS className="p-4">
            {(ds.buoi ?? []).map((b) => (
              <p key={b.id} className="py-0.5 text-[14px]" style={{ color: MAU.ink }}>
                🗓 <b>{TEN_THU[b.thu]} {b.gio_bat_dau}–{b.gio_ket_thuc}</b>{b.phong ? ` · phòng ${b.phong}` : ''}
                <span style={{ color: MAU.muted }}> — {b.ten_lop} · buổi tới {ddmmVN(b.ngay_ke)}</span>
              </p>
            ))}
            <p className="mt-1 text-[12.5px]" style={{ color: MAU.muted }}>Em muốn được thầy cô chữa nhóm nào thì đến buổi này — không bắt buộc. Nhóm chỉ xong khi em làm Test trên app.</p>
          </TheHS>
        </>
      )}
      {ds.xong.length > 0 && (
        <>
          <NhomHS>Đã xong gần đây</NhomHS>
          <TheHS className="p-4">
            {ds.xong.map((x) => (
              <p key={x.id} className="py-0.5 text-[14px]" style={{ color: MAU.ink }}>
                ✓ <TenCT ten={x.ten} /> <span style={{ color: MAU.muted }}>— {x.dong_kieu === 'test' ? `test ${x.test_dung ?? 0}/${x.test_tong ?? 0}, sau ${x.so_ngay} ngày` : 'thầy cô đã bỏ nhóm này'}</span>
              </p>
            ))}
          </TheHS>
        </>
      )}
    </ManHS>
  )
}
