// ket_qua.json (buoc2-gop) + sua-tay.json (Claude đọc lại) + ban-do.json → cay.json: số câu Hà Nội từng dạng theo loại đề, số đề có hỏi, câu thật mỗi dạng.
//   node gom.mjs [in]   — không đụng DB
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
const U = (f) => new URL(f, import.meta.url), J = (f) => JSON.parse(readFileSync(U(f), 'utf8'))
const CD = ['NCD00280', 'NCD00281', 'NCD00282', 'NCD00283', 'NCD00279'], LOAI = ['de-gk2', 'de-ck2', 'dc-gk2', 'dc-ck2']
const B = J('ban-do.json'), C = new Map(J('../k8-hk2-loc-trung/cau-loc.json').map((c) => [c.ma_cau, c]))
const DE = new Map([...J('../k8-hk2-nguon/de.json').map((d) => [d.id.slice(0, 8), d]), ...J('../k8-hk2-nguon/de-them.json').map((d) => [d.de8, d])])
const tay = existsSync(U('sua-tay.json')) ? J('sua-tay.json') : {}, chon = existsSync(U('mau-chon.json')) ? J('mau-chon.json') : {}
const KQ = J("ket_qua.json").filter((r) => C.has(r.ma_cau)).map((r) => ({ ...r, ...(tay[r.ma_cau] ?? {}) }))
const ds = new Map(); for (const r of KQ) if (r.dang_bai_id) (ds.get(r.dang_bai_id) ?? ds.set(r.dang_bai_id, []).get(r.dang_bai_id)).push(r)
const dem = (l) => { const n = Object.fromEntries(LOAI.map((k) => [k, 0])), de = new Set(); for (const r of l) { const c = C.get(r.ma_cau); c.de_thi.forEach((d) => de.add(d)); for (const k of new Set(c.de_thi.map((d) => DE.get(d).loai))) n[k]++ } return { n, de: de.size, tong: l.length } }
const diem = (r) => { const c = C.get(r.ma_cau); return (r.chac === 'cao' ? 4 : 0) + (c.noi === 'erp' ? 1 : 0) + (c.co_hinh || /hình (vẽ|bên|dưới)|như hình|biểu đồ|\[Hình/i.test(c.de) ? 0 : 2) + Math.min(c.de_thi.length, 4) / 2 + (c.de_thi.some((d) => /^de-/.test(DE.get(d).loai)) ? 1 : 0) - Math.abs(c.de.length - 220) / 300 - (/menh_de|đúng hay sai/i.test(JSON.stringify(c)) ? 3 : 0) }
const nhom = (a, k) => [...Map.groupBy(a, (x) => x[k]).values()]
const chu_de = CD.map((cd) => { const D = B.filter((d) => d.cd === cd); return { id: cd, ten: D[0].cd_ten, ...dem(D.flatMap((d) => ds.get(d.dang) ?? [])), chuyen_de: nhom(D, 'ch').map((a) => ({ id: a[0].ch, ten: a[0].ch_ten, nhom: nhom(a, 'nhom').map((b) => ({ id: b[0].nhom, ten: b[0].nhom_ten, ...dem(b.flatMap((d) => ds.get(d.dang) ?? [])), dang: b.map((d) => { const l = (ds.get(d.dang) ?? []).sort((x, y) => diem(y) - diem(x)); return { id: d.dang, ten: d.ten, ...dem(l), mau: chon[d.dang] ?? l[0]?.ma_cau ?? null, ma: l.map((r) => r.ma_cau) } }) })) })) } })
const trong = KQ.filter((r) => !r.dang_bai_id && CD.includes(r.cd))
writeFileSync(U('cay.json'), JSON.stringify({ chu_de, trong }, null, 1))
console.log(KQ.length, 'câu ·', chu_de.map((c) => `${c.ten} ${c.tong}`).join(' · '), '· trống', trong.length)
if (process.argv[2] === 'in') for (const c of chu_de) for (const h of c.chuyen_de) for (const n of h.nhom) { console.log('##', n.ten, n.tong); for (const d of n.dang) console.log(d.id, String(d.tong).padStart(3), Object.values(d.n).join('/'), 'đề', d.de, d.ten) }
