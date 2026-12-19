// Nối mỗi câu đề Hà Nội với dạng của SỔ TAY Đại 9 học kì 2 (1.1.1 … 6.4.2). Đọc kết quả xếp dạng ở k9-hk2-ban-do (bài nhiều ý xếp theo từng ý) + các tệp .md của sổ tay. Không đụng DB.
import fs from 'node:fs'
import { ap } from '../k9-hk2-ban-do/ban-do-moi.mjs'
const J = (f) => JSON.parse(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'))
export const CAU = J('k9-hk2-loc-trung/chinh.json'), M = new Map(CAU.map((x) => [x.id, x]))
// mã viết ngắn: 4 số cuối của T109000000xxxx, hoặc mã đầy đủ
export const dai = (m) => (/^\d{4}$/.test(m) ? 'T109000000' + m : m), ngan = (m) => m.replace('T109000000', '')
export const SACH = new Map(J('k9-hk2-nguon/sach.json').tai_lieu.map((t) => [t.ten, t.sach]))
const TEN_MA = new Map(J('k9-hk2-ban-do/cay.json').phan.flatMap((p) => p.chuyen_de).flatMap((c) => c.nhom).flatMap((n) => n.dang.map((d) => [d.ndb, d.ten])))
TEN_MA.set('NDB03695', 'Tính biểu thức đối xứng của hai nghiệm')
export const CAY = [], TEN = {}, SO = {}, MAU = new Set()
let P = 0, n = 0, d = 0
for (const f of ['p1-ham-so.md', 'p1-viete.md', 'p2-lap-phuong-trinh.md', 'p3-tan-so.md', 'p4-xac-suat.md', 'p5-bat-dang-thuc.md', 'p6-thuc-te.md']) for (const l of fs.readFileSync(new URL('../k9-hk2-so-tay/' + f, import.meta.url), 'utf8').split(/\r?\n/)) {
  let m
  if ((m = l.match(/^# PHẦN (\d)\. (.*)/))) { P++; n = 0; CAY.push({ so: m[1], ten: m[2], muc: [] }) }
  else if ((m = l.match(/^## (?!#)(.*)/))) CAY.at(-1).muc.push({ loai: 'cd', ten: m[1] })
  else if ((m = l.match(/^### (.*)/))) { n++; d = 0; CAY.at(-1).muc.push({ loai: 'nhom', so: `${P}.${n}`, ten: m[1] }) }
  else if ((m = l.match(/^#### (.*)/))) { d++; const so = `${P}.${n}.${d}`; SO[m[1]] = so; TEN[so] = TEN_MA.get(m[1]); CAY.at(-1).muc.push({ loai: 'dang', so, ma: m[1], ten: TEN[so] }) }
  else if ((m = l.match(/^@nguồn (\S+)/))) MAU.add(m[1])
}
export const thu = (a, b) => { const p = a.split('.'), q = b.split('.'); for (let i = 0; i < 3; i++) if (+p[i] !== +q[i]) return p[i] - q[i]; return 0 }
const tay = J('k9-hk2-ban-do/sua-tay.json')
const { KQ, them, DC } = ap({ B: J('k9-hk2-nguon/ban-do.json'), KQ: J('k9-hk2-ban-do/luot/ket_qua.json').filter((r) => M.has(r.ma_cau)).map((r) => ({ ...r, ...(tay[r.ma_cau] ?? {}) })), them: J('k9-hk2-ban-do/y/them.json'), DC: J('k9-hk2-ban-do/dc/dang.json') })
const xep = new Map()
for (const r of KQ) xep.set(r.ma_cau, [r.dang_bai_id, ...(them[r.ma_cau] ?? [])])
for (const r of DC) xep.set(r.id, [...(xep.get(r.id) ?? []), ...r.dang])
for (const x of CAU) x.so = [...new Set((xep.get(x.id) ?? []).map((k) => SO[k]).filter(Boolean))].sort(thu)
export const LOAI = { gk2: 'GK', ck2: 'CK', v10: 'V10', thu10: 'V10', ks: 'KS', dc: 'DC' }
export const DEM = Object.fromEntries(Object.keys(TEN).map((k) => { const e = { cau: 0, GK: 0, CK: 0, V10: 0, KS: 0, DC: 0 }; for (const x of CAU) if (x.so.includes(k)) { e.cau++; for (const g of x.nguon) if (LOAI[g.loai]) e[LOAI[g.loai]]++ } return [k, e] }))
if (process.argv[1]?.endsWith('dang-so.mjs')) { let t = 0; for (const p of CAY) for (const k of p.muc) if (k.loai === 'nhom') console.log('## ' + k.so, k.ten); else if (k.loai === 'dang') { const l = CAU.filter((x) => x.so.at(-1) === k.so && !MAU.has(x.id)); t += l.length; console.log(k.so, k.ma, JSON.stringify(DEM[k.so]).replace(/"/g, ''), 'đặt được', l.length, 'TN', l.filter((x) => x.lua_chon).length, TEN[k.so].slice(0, 60)) } console.log(t) }
