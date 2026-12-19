// va-hai-de.mjs [--ghi] — Thùy duyệt 19/12: HHC023989 ý c bỏ "diện tích lớn nhất" (không đạt) ⇒ chứng minh S < R²/2; HHC023845 ý b thêm "tam giác ABC nhọn".
import pg from 'pg'
const GHI = process.argv.includes('--ghi'), c = new pg.Client({ connectionString: process.env.DATABASE_URL }); await c.connect(); await c.query('begin')
const thay = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('không khớp: ' + a.slice(0, 60)); return s.replace(a, () => b) }
const SUA = {
  HHC023989: { de: [['tìm vị trí điểm $M$ trên cung nhỏ $BC$ để tam giác $BNC$ có diện tích lớn nhất.', 'diện tích tam giác $BNC$ nhỏ hơn $\\dfrac{R^2}{2}$.']],
    giai: [['\nKhi $M$ tiến dần đến $B$ thì $\\widehat{BAM}$ giảm dần đến $0^\\circ$ nên $CE$ tăng dần,\nsuy ra $S_{BNC}$ tăng dần đến $\\dfrac{R^2}{2}$ nhưng không đạt giá trị này.', ''], ['; $S_{BNC}<\\dfrac{R^2}{2}$ và không có vị trí nào của $M$ để $S_{BNC}$ lớn nhất.', ' và $S_{BNC}<\\dfrac{R^2}{2}$.'], ['Bước 3: So sánh diện tích $\\triangle BNC$ với $\\dfrac{R^2}{2}$', 'Bước 3: $S_{BNC}<\\dfrac{R^2}{2}$']] },
  HHC023845: { de: [['Gọi $D$ là điểm trên cung nhỏ', 'Giả sử tam giác $ABC$ nhọn. Gọi $D$ là điểm trên cung nhỏ']],
    giai: [['Theo hình vẽ, $M$, $N$ lần lượt thuộc hai đoạn $AB$, $AC$.', '$\\triangle ABC$ nhọn nên chân các đường cao $M$, $N$ lần lượt thuộc hai cạnh $AB$, $AC$.']] } }
try {
  for (const [ma, s] of Object.entries(SUA)) {
    const { rows: [r] } = await c.query(`select cau_hoi_y, loi_giai, da_duyet from hinh_hoc_cau_hoi where ma_cau = $1 for update`, [ma]); if (r.da_duyet) throw new Error(ma + ' đã duyệt')
    await c.query(`update hinh_hoc_cau_hoi set cau_hoi_y = $2, loi_giai = $3 where ma_cau = $1`, [ma, s.de.reduce((t, x) => thay(t, ...x), r.cau_hoi_y), s.giai.reduce((t, x) => thay(t, ...x), r.loi_giai)]) }
  for (const r of (await c.query(`select ma_cau, noi_dung, loi_giai from hinh_hoc_cau_hoi where ma_cau in ('HHC023989','HHC023845','HHC023846') order by 1`)).rows) console.log(`\n== ${r.ma_cau}\n${r.noi_dung}\n-- giải\n${r.ma_cau === 'HHC023846' ? '(giữ nguyên)' : r.loi_giai}`)
  await c.query(GHI ? 'commit' : 'rollback'); console.log(GHI ? '\n✔ đã ghi' : '\nthử, đã rollback')
} catch (e) { await c.query('rollback'); console.error('❌', e.message); process.exitCode = 1 } finally { await c.end() }
