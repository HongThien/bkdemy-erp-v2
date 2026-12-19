// Xuất cây bản đồ Đại lớp 9 (chỉ đọc DB) → ban-do.json [{ncd,chu_de,nch,chuyen_de,nnb,nhom,nhom_lt,ndb,dang,mo_ta,lt,vd}]
import { mo } from './db.mjs'
import fs from 'node:fs'
const d = await mo()
const r = await d.q(`select cd.id ncd, cd.ten chu_de, cd.nhanh, h.id nch, h.ten chuyen_de, n.id nnb, n.ten nhom, n.mo_ta nhom_mt, n.ly_thuyet nhom_lt, b.id ndb, b.ten dang, b.mo_ta, b.ly_thuyet lt, b.vi_du vd,
  (select count(*)::int from bdm_cau_dang x where x.kho='dai' and x.dang_bai_id=b.id) n_cau
  from dai_bdm_chu_de cd join dai_bdm_o o on o.chu_de_id=cd.id join dai_bdm_chuyen_de h on h.id=o.chuyen_de_id left join dai_bdm_nhom n on n.chu_de_id=cd.id and n.chuyen_de_id=h.id left join dai_bdm_dang_bai b on b.nhom_id=n.id
  where cd.khoi='9' and cd.nhanh in ('toan','hgt') order by cd.nhanh desc, cd.thu_tu, o.thu_tu, n.thu_tu, b.thu_tu`)
await d.dong()
fs.writeFileSync(new URL('ban-do.json', import.meta.url), JSON.stringify(r, null, 1))
let a = '', b = '', c = ''
for (const x of r) { if (x.ncd !== a) { console.log(`\n# ${x.ncd} ${x.chu_de} (${x.nhanh})`); a = x.ncd; b = '' } if (x.nch !== b) { console.log(`## ${x.nch} ${x.chuyen_de}`); b = x.nch } if (x.nnb !== c) { console.log(`  - ${x.nnb} ${x.nhom} ${x.nhom_lt?.trim() ? '[LT]' : '[—]'}`); c = x.nnb }
  console.log(`      ${x.ndb} ${x.dang} · ${x.n_cau} câu · lt${x.lt?.trim() ? '✓' : '✗'} vd${x.vd?.trim() ? '✓' : '✗'}`) }
