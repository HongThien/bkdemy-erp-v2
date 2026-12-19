// Đếm câu trụ, nón, cầu trong kho Hình giải tích của đúng 161 đề Hà Nội (chỉ đọc) → hinh-khoi.json
import fs from 'node:fs'
import { mo } from './db.mjs'
const { q, dong } = await mo(), U = f => new URL(f, import.meta.url), { de } = JSON.parse(fs.readFileSync(U('kho.json'), 'utf8')), M = new Map(de.map(d => [d.id, d]))
const r = await q(`select t.id de, c.kho, c.ma_cau, h.noi_dung, g.dang_bai_id gan from unnest($1::uuid[]) t(id) cross join lateral fn_de_thi_cau(t.id) c left join hgt_cau_hoi h on h.ma_cau=c.ma_cau left join kho_cau_dang g on g.kho='hgt' and g.ma_cau=c.ma_cau where c.kho='hgt'`, [de.map(d => d.id)])
const R = r.rows ?? r, K = new Map(); for (const x of R) if (/hình trụ|hình nón|hình cầu|mặt cầu|quả cầu|hình lon|dạng cầu/i.test(x.noi_dung ?? '')) { if (!K.has(x.ma_cau)) K.set(x.ma_cau, { ma: x.ma_cau, de: x.noi_dung, gan: x.gan, nguon: [] }); K.get(x.ma_cau).nguon.push({ ten: M.get(x.de).ten, loai: M.get(x.de).loai, nam: M.get(x.de).nam }) }
const a = [...K.values()], d = {}; for (const x of a) for (const l of new Set(x.nguon.map(n => n.loai))) d[l] = (d[l] ?? 0) + 1
fs.writeFileSync(U('hinh-khoi.json'), JSON.stringify(a, null, 1)); console.log('hgt', new Set(R.map(x => x.ma_cau)).size, '· trụ nón cầu', a.length, d, '· có dạng', a.filter(x => x.gan).length); await dong()
