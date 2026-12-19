// Đếm câu Hà Nội của từng dạng trên bản đồ MỚI, bài nhiều ý tính theo TỪNG Ý (bài có mặt ở dạng của mọi ý) ⇒ cay.json. Không đụng DB.
//   node gom.mjs [in]
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { tach } from './tach-y.mjs'
import { THEM, GOP, TEN, THAM_CHIEU, DAU_NHOM, THU_TU, CHUYEN, BO_QUA } from './ban-do-moi.mjs'
const U = (f) => new URL(f, import.meta.url), J = (f) => JSON.parse(readFileSync(U(f), 'utf8'))
const CD = ['NCD00280', 'NCD00281', 'NCD00282', 'NCD00283', 'NCD00279'], LOAI = ['de-gk2', 'de-ck2', 'dc-gk2', 'dc-ck2']
const B = J('ban-do.json'), C = new Map(J('../k8-hk2-loc-trung/cau-loc.json').map((c) => [c.ma_cau, c]))
const DE = new Map([...J('../k8-hk2-nguon/de.json').map((d) => [d.id.slice(0, 8), d]), ...J('../k8-hk2-nguon/de-them.json').map((d) => [d.de8, d])])
const tay = J('sua-tay.json'), KQ = new Map(J('ket_qua.json').map((r) => [r.ma_cau, r])), HK1 = new Map(J('cau-hk1.json').map((x) => [x.ma_cau, x.nhom]))
const HK1_DANG = { LAP_BT: 'NDB01370', PT_MAU: 'M8-NHAN-TU' }, MA = Object.fromEntries(THEM.map((x) => [x.ma_tram, x.dang])), yTay = existsSync(U('y-tay.json')) ? J('y-tay.json') : {}, chon = J('mau-chon.json')
const chuan = (d) => { d = d === 'XET_DAU' ? 'M8-KHAC' : MA[d] ?? d; return GOP[d] ?? d }
// Ý "rút gọn" của một bài còn hỏi tiếp giá trị, tìm x, x nguyên, lớn nhất nhỏ nhất ⇒ dạng Rút gọn biểu thức, dù trong ý chỉ có cộng trừ (giữ ranh giới C#2 đã chốt 07/12 cho phần rút gọn)
const HOI_TIEP = new Set(['NDB03840', 'NDB03849', 'NDB03850', 'NDB03851', 'M8-KHAC']), PHEP = new Set(['NDB03845', 'NDB03846', 'NDB03847'])
const thucTe = (l) => l.some((x) => x.dang === 'NDB03853') ? l.map((x) => x.dang === 'NDB03840' ? { ...x, dang: 'NDB03853' } : x) : l // thay số trong bài thực tế viết phân thức: sổ 03853 đã nhận
const rutGon = (l, hoi) => l.some((x) => HOI_TIEP.has(x.dang)) ? l.map((x, i) => PHEP.has(x.dang) && /rút gọn|thu gọn|chứng (minh|tỏ)|tính|tìm biểu thức|cho|đặt/iu.test(hoi[i]) ? { ...x, dang: 'NDB03848' } : x) : l
// 1. mỗi câu → [{nhan, dang}] (nhan null = câu một ý)
const Y = new Map(); for (let i = 1; i <= 9; i++) for (const x of J(`y/lo-${i}.out.json`)) Y.set(x.ma_cau, x.y)
const loi = [], xep = new Map()
for (const c of C.values()) {
  const t = tach(c.de)
  if (t.y.length >= 2) {
    const y = Y.get(c.ma_cau); if (!y || y.map((x) => x.nhan).join() !== t.y.map((x) => x.nhan).join()) { loi.push(c.ma_cau); continue }
    xep.set(c.ma_cau, rutGon(thucTe(y.map((x) => ({ nhan: x.nhan, dang: chuan(yTay[`${c.ma_cau}/${x.nhan}`] ?? x.dang) }))), t.y.map((x) => x.hoi)))
  } else {
    const h = HK1.get(c.ma_cau), d = BO_QUA.includes(c.ma_cau) ? 'BO_QUA' : CHUYEN[c.ma_cau] ?? (h ? HK1_DANG[h] ?? 'HK1' : (tay[c.ma_cau]?.thieu === 'Phương trình nhiều mẫu số, thêm bớt rồi đặt nhân tử chung' ? 'M8-NHAN-TU' : (tay[c.ma_cau] ?? KQ.get(c.ma_cau))?.dang_bai_id)) ?? 'NGOAI'
    xep.set(c.ma_cau, [{ nhan: null, dang: chuan(d) }])
  }
}
if (loi.length) throw new Error('lệch nhãn: ' + loi.join(' '))
// 2. dựng cây mới
const ten = new Map([...B.map((b) => [b.dang, b.ten]), ...THEM.map((x) => [x.dang, x.ten]), [THAM_CHIEU.dang, THAM_CHIEU.ten], ...Object.entries(TEN)])
const ds = new Map(); for (const [ma, y] of xep) for (const d of new Set(y.map((x) => x.dang))) (ds.get(d) ?? ds.set(d, []).get(d)).push({ ma, nhan: y.filter((x) => x.dang === d).map((x) => x.nhan) })
const dem = (l) => { const n = Object.fromEntries(LOAI.map((k) => [k, 0])), de = new Set(); for (const r of l) { const c = C.get(r.ma); c.de_thi.forEach((d) => de.add(d)); for (const k of new Set(c.de_thi.map((d) => DE.get(d).loai))) n[k]++ } return { n, de: de.size, tong: l.length } }
const diem = (r) => { const c = C.get(r.ma); return (r.nhan[0] === null ? 2 : 0) + (c.co_hinh || /hình (vẽ|bên|dưới)|như hình|biểu đồ|\[Hình/i.test(c.de) ? 0 : 2) + Math.min(c.de_thi.length, 4) / 2 + (c.de_thi.some((d) => /^de-/.test(DE.get(d).loai)) ? 1 : 0) - Math.abs(c.de.length - 220) / 300 }
const nhom = (a, k) => [...Map.groupBy(a, (x) => x[k]).values()]
const xepDang = (l) => { const id = l[0].nhom; let a = l.map((b) => b.dang).filter((d) => !GOP[d]); for (const t of THEM) { const i = a.indexOf(t.sau); if (i >= 0) a.splice(i + 1, 0, t.dang) } if (DAU_NHOM[id]) a = [...DAU_NHOM[id], ...a.filter((d) => !DAU_NHOM[id].includes(d))]; if (THU_TU[id]) { if (THU_TU[id].filter((d) => d !== THAM_CHIEU.dang).sort().join() !== [...a].sort().join()) throw new Error('thứ tự nhóm ' + id); a = THU_TU[id] } return a }
const chu_de = CD.map((cd) => { const b = B.filter((x) => x.cd === cd); return { id: cd, ten: b[0].cd_ten, chuyen_de: nhom(b, 'ch').map((h) => ({ id: h[0].ch, ten: h[0].ch_ten, nhom: nhom(h, 'nhom').map((n) => {
  const dang = xepDang(n).map((d) => { const l = ds.get(d) ?? [], m = l.find((r) => r.ma === chon[d]) ?? [...l].sort((x, y) => diem(y) - diem(x))[0]; return { id: d, ten: ten.get(d), ...dem(l), mau: m ?? null, cau: l } })
  return { id: n[0].nhom, ten: n[0].nhom_ten, tong: dem([...new Map(dang.flatMap((d) => d.cau).map((r) => [r.ma, r])).values()]).tong, dang } }) })) } })
for (const c of chu_de) c.tong = new Set(c.chuyen_de.flatMap((h) => h.nhom).flatMap((n) => n.dang).flatMap((d) => d.cau.map((r) => r.ma))).size
const co = new Set(chu_de.flatMap((c) => c.chuyen_de).flatMap((h) => h.nhom).flatMap((n) => n.dang).map((d) => d.id)), la = [...ds.keys()].filter((d) => !co.has(d) && !['HK1', 'HINH', 'NGOAI', 'BO_QUA', 'XET_DAU'].includes(d)); if (la.length) console.log('MÃ LẠ', la.map((d) => d + ':' + ds.get(d).map((x) => x.ma + '/' + x.nhan)).join(' · '))
const ngoai = [...xep].filter(([, y]) => !y.some((x) => co.has(x.dang))).map(([ma, y]) => ({ ma, dang: y[0].dang })), rieng = Object.fromEntries(['HK1', 'HINH', 'NGOAI', 'BO_QUA', 'XET_DAU'].map((k) => [k, ds.get(k) ?? []]))
writeFileSync(U('cay.json'), JSON.stringify({ chu_de, ngoai, rieng, nhieu_y: [...xep.values()].filter((y) => y.length > 1).length, so_y: [...xep.values()].filter((y) => y.length > 1).flat().length, nhieu_dang: [...xep.values()].filter((y) => new Set(y.map((x) => x.dang).filter((d) => co.has(d))).size > 1).length }, null, 1))
console.log('câu', C.size, '· có dạng', C.size - ngoai.length, '· ngoài', JSON.stringify(Object.fromEntries(Object.entries(Object.groupBy(ngoai, (x) => x.dang)).map(([k, l]) => [k, l.length]))), '· riêng (ý)', Object.entries(rieng).map(([k, l]) => k + ' ' + l.length).join(' '))
if (process.argv[2]) for (const c of chu_de) { console.log('\n#', c.ten, c.tong); for (const n of c.chuyen_de.flatMap((h) => h.nhom)) { console.log(' -', n.ten, n.tong); for (const d of n.dang) console.log('    ', d.id, d.ten, d.tong, '· đề', d.de) } }
