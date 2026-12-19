// Quét cả kho Toán 9 tìm câu cực trị, bất đẳng thức THUẦN chữ (không lời văn) chưa có dạng hoặc gán dạng khác. Chỉ đọc DB → p5-quet.json
import { mo } from '../k9-hk2-nguon/db.mjs'
import fs from 'node:fs'
import { SO } from './dang-so.mjs'
const d = await mo()
const r = await d.q(`select q.ma_cau id, coalesce(g.dang_bai_id,x.dang_bai_id) dang, q.loai_cau, q.noi_dung de, q.lua_chon, q.dap_an, q.anh_de anh, q.da_duyet, coalesce(q.loi_giai,q.loi_giai_ai) loi_giai,
  (select jsonb_agg(distinct jsonb_build_object('ten',t.ten,'nam',_de_thi_nam_hoc(t.cau_hinh,t.ten))) from tai_lieu_cau tc join tai_lieu_phan p on p.id=tc.phan_id join tai_lieu t on t.id=p.tai_lieu_id where tc.ma_cau=q.ma_cau and t.loai='de_thi') nguon
  from dai_cau_hoi q left join dai_bdm_gan_cau g on g.ma_cau=q.ma_cau left join dai_bdm_de_xuat x on x.ma_cau=q.ma_cau
  where q.xoa_at is null and q.ma_cau like 'T109%' and q.anh_de is null and length(q.noi_dung)<420 and q.noi_dung ~* '(nhỏ nhất|lớn nhất|GTNN|GTLN|chứng minh|so sánh)'`)
await d.dong()
const co = new Set(Object.entries(SO).filter(([, s]) => s[0] === '5').map(([k]) => k))
const l = r.filter((x) => !co.has(x.dang) && !/sqrt\{?x|Delta|x_1|phương trình|tham số|parabol|cm\}|đồng|mét|km|hình|tam giác|sản phẩm|P_min/i.test(x.de) && (/(nhỏ nhất|lớn nhất|GTNN|GTLN)/i.test(x.de) || /\\g?le?q?|\\ge|\\le|>|</.test(x.de)))
fs.writeFileSync(new URL('p5-quet.json', import.meta.url), JSON.stringify(l, null, 1)); console.log(r.length, l.length, l.filter((x) => x.nguon?.some((n) => /Hà Nội/.test(n.ten))).length)
for (const x of l) console.log(x.id.slice(-4), x.dang ?? '-', x.nguon ? (x.nguon.some((n) => /Hà Nội/.test(n.ten)) ? 'HN' : 'de') : 'kho', x.de.replace(/\s+/g, ' ').slice(0, 230))
