// Câu trong kho của BKdemy thuộc các dạng ít câu đề Hà Nội (bù cho đủ khoảng 30 bài một nhóm). Chỉ đọc DB → them-kho.json
import { mo } from '../k9-hk2-nguon/db.mjs'
import fs from 'node:fs'
import { SO, M } from './dang-so.mjs'
const NHOM = ['1.2', '1.4', '1.5', '1.6', '1.8', '2.3', '2.4', '2.5', '2.7', '5.2', '5.3', '5.4', '6.1', '6.2', '6.3', '6.7', '6.8']
const ma = Object.entries(SO).filter(([k, s]) => /^NDB/.test(k) && NHOM.includes(s.split('.').slice(0, 2).join('.'))).map(([k]) => k), d = await mo()
const r = (await d.q(`select q.ma_cau id, coalesce(g.dang_bai_id,x.dang_bai_id) dang, g.nguon gan, q.loai_cau, q.noi_dung de, q.lua_chon, q.dap_an, q.anh_de anh, q.da_duyet, q.parent_ma_cau cha
  from dai_cau_hoi q left join dai_bdm_gan_cau g on g.ma_cau=q.ma_cau left join dai_bdm_de_xuat x on x.ma_cau=q.ma_cau
  where q.xoa_at is null and coalesce(g.dang_bai_id,x.dang_bai_id)=any($1) order by q.ma_cau`, [ma])).filter((x) => !M.has(x.id))
await d.dong(); fs.writeFileSync(new URL('them-kho.json', import.meta.url), JSON.stringify(r, null, 1)) // bản đang lưu chỉ giữ câu đã dùng ở them.mjs
const n = {}; for (const x of r) n[SO[x.dang]] = (n[SO[x.dang]] ?? 0) + 1; console.log(r.length, n)
