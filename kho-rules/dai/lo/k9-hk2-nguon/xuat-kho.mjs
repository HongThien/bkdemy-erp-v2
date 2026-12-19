// Xuất MỌI câu Đại của đề Hà Nội lớp 9 học kì 2 + vào 10 ở Kho đề thi (chỉ đọc DB) → kho.json
// Mỗi câu một dòng theo ma_cau, ghi đủ các đề có câu đó, nhãn dạng đang có (gan / de_xuat / thieu), nhóm trùng đã đánh dấu.
import { mo } from './db.mjs'
import fs from 'node:fs'
const d = await mo()
const de = (await d.q(`select t.id, t.ten, _de_thi_nam_hoc(t.cau_hinh,t.ten) nam from tai_lieu t where t.loai='de_thi' and t.mon='Toán' and t.khoi='9' and _de_thi_nam_hoc(t.cau_hinh,t.ten)>=2024`))
  .filter(x => !/học kì (1|I)\b|đề cương/i.test(x.ten))
const loai = t => /giữa học kì 2/i.test(t) ? 'gk2' : /(cuối )?học kì 2/i.test(t) ? 'ck2' : /tuyển sinh/i.test(t) && !/tham khảo|thử/i.test(t) ? 'v10' : /vào lớp 10|thử Toán 9/i.test(t) ? 'thu10' : null
const chuyen = t => /chuyên Toán|Toán chuyên|chuyên Tin/i.test(t) && !/Toán chung/i.test(t)
const la = de.filter(x => !loai(x.ten)); if (la.length) console.log('KHÔNG XẾP LOẠI:', la.map(x => x.ten).join('\n'))
const D = de.filter(x => loai(x.ten)).map(x => ({ id: x.id, ten: x.ten, nam: x.nam, loai: loai(x.ten), chuyen: chuyen(x.ten) }))
const r = await d.q(`select t.id de, c.kho, c.ma_cau, q.loai_cau, q.noi_dung, q.lua_chon, q.menh_de, q.dap_an, coalesce(q.loi_giai,q.loi_giai_ai) loi_giai, q.anh_de, q.da_duyet, q.parent_ma_cau, q.bai_y,
    g.dang_bai_id gan, g.nguon gan_nguon, x.dang_bai_id dx, x.chac, x.dang_bai_id_2 dx2, th.ly_do thieu, tr.nhom trung
  from unnest($1::uuid[]) t(id) cross join lateral fn_de_thi_cau(t.id) c join dai_cau_hoi q on q.ma_cau=c.ma_cau
  left join dai_bdm_gan_cau g on g.ma_cau=q.ma_cau left join dai_bdm_de_xuat x on x.ma_cau=q.ma_cau left join dai_bdm_cau_thieu_dang th on th.ma_cau=q.ma_cau
  left join kho_cau_trung tr on tr.kho='dai' and tr.ma_cau=q.ma_cau and tr.go_at is null
  where c.kho='dai' and not c.xoa and q.xoa_at is null`, [D.map(x => x.id)])
await d.dong()
const m = new Map(); for (const x of r) { const { de, kho, ...o } = x; if (!m.has(o.ma_cau)) m.set(o.ma_cau, { ...o, de: [] }); m.get(o.ma_cau).de.push(de) }
const C = [...m.values()].sort((a, b) => a.ma_cau < b.ma_cau ? -1 : 1)
fs.writeFileSync(new URL('kho.json', import.meta.url), JSON.stringify({ de: D, cau: C }, null, 1))
const dem = {}; for (const x of D) { const k = x.loai + ' ' + x.nam + (x.chuyen ? ' chuyên' : ''); dem[k] = (dem[k] ?? 0) + 1 }
console.log(dem, 'câu', C.length, 'lượt', r.length, 'đã gán', C.filter(x => x.gan).length, 'đề xuất', C.filter(x => x.dx).length, 'thiếu', C.filter(x => x.thieu).length, 'ảnh đề', C.filter(x => x.anh_de).length, 'trùng', C.filter(x => x.trung).length, 'đ/s', C.filter(x => x.loai_cau === 'dung_sai').length)
