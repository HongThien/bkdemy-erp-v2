// Lịch sử bổ trợ 2 tuần của 1 em (tuần trước + tuần này): gom theo TUẦN để đọc. Số từng ca do DB trả (`_btk_lich_su_hs`) — màn không tính.
// Tách khỏi ChatLuongPhong 01/12 để Hồ sơ học tập (ketqua/HoSoMotMan) dùng CHUNG một cách hiện — không chép lại.
import type { CaLichSu } from '../../lib/boTroTk'
import { congNgay, ddmmVN } from '../../lib/tuan'

const TEN_LOAI_CA: Record<string, string> = { bo_tro_nhe: 'sau giờ', bo_tro_yeu: 'ca khối' }

export default function OLichSuBoTro({ ds }: { ds: CaLichSu[] }) {
  if (ds.length === 0) return <span className="text-[12px] text-slate-300">Chưa có ca nào</span>
  const tuan = [...new Set(ds.map((c) => c.tuan))]
  return (
    <div className="min-w-[250px] space-y-1 text-[12px]">
      {tuan.map((t) => (
        <div key={t}>
          <div className="whitespace-nowrap text-[11px] font-semibold text-slate-500">Tuần {ddmmVN(t)}–{ddmmVN(congNgay(t, 6))}</div>
          {ds.filter((c) => c.tuan === t).map((c) => (
            <div key={c.buoi_id} className="whitespace-nowrap leading-snug">
              <b className="text-slate-800">{c.muc ? `L${c.muc} ` : ''}{TEN_LOAI_CA[c.loai] ?? c.loai}</b> <span className="text-slate-500">{ddmmVN(c.ngay)}</span>{' · '}
              {c.diem_danh === 'co_mat' ? (
                c.so_dang === 0 && c.test_tong === 0 ? <span className="text-slate-500">có mặt, chưa ghi dạng đã dạy</span> : <>
                  {c.so_dang > 0 && <span className={c.con_yeu > 0 ? 'font-semibold text-amber-700' : 'font-semibold text-emerald-700'}>hết yếu {c.het_yeu}/{c.so_dang} dạng</span>}
                  {c.so_dang > 0 && c.test_tong > 0 && ' · '}
                  {c.test_tong > 0 && <span className="text-slate-600">test {c.test_dung}/{c.test_tong} câu</span>}
                </>
              ) : c.diem_danh == null ? <span className="text-indigo-600">đã xếp ca, chưa học</span>
                : <span className="font-semibold text-rose-600">{c.diem_danh === 'vang' ? 'vắng' : c.diem_danh}</span>}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
