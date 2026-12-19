// Câu cho 25 dạng Phần 5 (bất đẳng thức): đề học kì 2 Hà Nội hầu như không có ⇒ lấy mọi câu kho đã gán / đề xuất đúng dạng, kèm tài liệu có câu đó. Chỉ đọc DB → p5-kho.json
import { mo } from '../k9-hk2-nguon/db.mjs'
import fs from 'node:fs'
import { SO } from './dang-so.mjs'
const ma = Object.entries(SO).filter(([k, s]) => s[0] === '5' && /^NDB/.test(k)).map(([k]) => k), d = await mo()
const r = await d.q(`select q.ma_cau id, coalesce(g.dang_bai_id,x.dang_bai_id) dang, g.nguon gan_nguon, x.chac, q.loai_cau, q.noi_dung de, q.lua_chon, q.dap_an, q.anh_de anh, q.da_duyet, coalesce(q.loi_giai,q.loi_giai_ai) loi_giai, q.parent_ma_cau,
  (select jsonb_agg(distinct jsonb_build_object('ten',t.ten,'loai',t.loai,'nam',_de_thi_nam_hoc(t.cau_hinh,t.ten))) from tai_lieu_cau tc join tai_lieu_phan p on p.id=tc.phan_id join tai_lieu t on t.id=p.tai_lieu_id where tc.ma_cau=q.ma_cau and t.loai='de_thi') nguon
  from dai_cau_hoi q left join dai_bdm_gan_cau g on g.ma_cau=q.ma_cau left join dai_bdm_de_xuat x on x.ma_cau=q.ma_cau
  where q.xoa_at is null and coalesce(g.dang_bai_id,x.dang_bai_id)=any($1)`, [ma])
await d.dong(); fs.writeFileSync(new URL('p5-kho.json', import.meta.url), JSON.stringify(r, null, 1))
for (const m of ma) { const l = r.filter((x) => x.dang === m); console.log(SO[m], m, l.length, 'có đề', l.filter((x) => x.nguon).length, 'Hà Nội', l.filter((x) => x.nguon?.some((n) => /Hà Nội/.test(n.ten))).length, 'duyệt', l.filter((x) => x.da_duyet).length, 'con', l.filter((x) => x.parent_ma_cau).length) }
