// Lấy đề gốc + tài liệu có câu cho các câu Phần 5 đã chọn mà không nằm trong 1.860 câu đề học kì 2 Hà Nội. Chỉ đọc DB → p5-nguon.json
import { mo } from '../k9-hk2-nguon/db.mjs'
import fs from 'node:fs'
import { M, dai } from './dang-so.mjs'
import { P5, TONG5 } from './chon-p5.mjs'
const ma = [...Object.values(P5).flat(), ...TONG5].map((c) => dai(c[0])).filter((m) => !M.has(m) && !/^S\d/.test(m)), d = await mo()
const r = await d.q(`select q.ma_cau id, q.noi_dung de, q.lua_chon, q.dap_an, q.anh_de anh,
  (select jsonb_agg(distinct jsonb_build_object('ten',t.ten,'nam',_de_thi_nam_hoc(t.cau_hinh,t.ten))) from tai_lieu_cau tc join tai_lieu_phan p on p.id=tc.phan_id join tai_lieu t on t.id=p.tai_lieu_id where tc.ma_cau=q.ma_cau and t.loai='de_thi') nguon
  from dai_cau_hoi q where q.ma_cau=any($1) order by 1`, [ma])
await d.dong(); fs.writeFileSync(new URL('p5-nguon.json', import.meta.url), JSON.stringify(r, null, 1))
console.log(ma.length, r.length, ma.filter((m) => !r.some((x) => x.id === m)).join(' '))
for (const x of r) console.log(x.id, x.dap_an?.slice(0, 40) ?? '', '|', (x.nguon ?? []).map((n) => n.nam + ' ' + n.ten).join(' ; ').slice(0, 220))
