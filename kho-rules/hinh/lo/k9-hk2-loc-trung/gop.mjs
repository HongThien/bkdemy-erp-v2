// Ghép kết luận các trạm (ra/*.json) + chinh.json (điều phối sửa tay) ⇒ ket-qua.json + reports/loc-trung-hinh-9-hk2.html. KHÔNG đụng DB.
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import katex from 'katex'
const R = 'kho-rules/hinh/lo/k9-hk2-loc-trung/', J = (f) => JSON.parse(fs.readFileSync(R + f, 'utf8'))
const { MO_HINH } = await import(pathToFileURL(path.resolve('kho-rules/hinh/lo/k9-hk2-mo-hinh/de-xuat.data.mjs')).href)
const DOI = { w8: 'k87', w19: 'k191', w22: 'k210', w23: 'k211', w24: 'k212', w25: 'k196', w26: 'k200', w27: 'k201', w28: 'k217', w36: 'k37', w37: 'k38', w38: 'g67', w39: 'k46', w40: 'k41', w41: 'k43', w42: 'k44', w43: 'k47', w44: 'k62', w45: 'k65', w46: 'k68', w47: 'k69', k40: 'g67', k49: 'g66', k63: 'g69' }
const bai = J('bai.json'), T = new Map(bai.map((b) => [b.id, b]))
const chinh = fs.existsSync(R + 'chinh.json') ? J('chinh.json') : { bo: [], them: [] } // bo: ids cần tách khỏi mọi nhóm trạm · them: nhóm thay thế
let nhom = [], nghi = []
for (const t of ['A', 'BF', 'CDE', 'X']) { const j = J(`ra/${t}.json`); nhom.push(...j.nhom.map((n) => ({ ...n, tram: t }))); nghi.push(...(j.nghi ?? []).map((n) => ({ ...n, tram: t }))) }
const boN = new Set(chinh.bo ?? []); nhom = nhom.filter((n) => !n.ids.some((i) => boN.has(i))).concat(chinh.them ?? [])
// kiểm
const loi = [], thay = new Map()
for (const n of nhom) for (const i of n.ids) { if (!T.has(i)) loi.push('mã lạ ' + i); if (DOI[i]) loi.push('mã đã đổi ' + i); if (thay.has(i)) loi.push(`${i} ở hai nhóm`); thay.set(i, n) }
// cụm trùng hẳn: DOI + nhóm T + "trung" trong nhóm G
const cha = new Map(bai.map((b) => [b.id, b.id])), tim = (x) => { while (cha.get(x) !== x) x = cha.get(x); return x }, noi = (a, b) => cha.set(tim(a), tim(b))
for (const [a, b] of Object.entries(DOI)) noi(a, b)
for (const n of nhom) for (const c of n.muc === 'T' ? [n.ids] : n.trung ?? []) c.forEach((i) => { if (!n.ids.includes(i)) loi.push('trung lạc ' + i); noi(c[0], i) })
const cum = {}; for (const b of bai) (cum[tim(b.id)] ??= []).push(b.id)
const EP = new Set(chinh.giu ?? []), uu = (i) => { const b = T.get(i); return (EP.has(i) ? 1000 : 0) + (b.ma ? (b.duyet ? 100 : 60) : 0) + (i[0] === 'k' ? 20 : i[0] === 'b' ? 18 : i[0] === 'g' ? 25 : i[0] === 'd' ? 25 : 0) + b.y.length } // bản giữ: đã ở ERP > chép nguyên văn > tóm tắt trên mạng
const giu = new Map(), ds = []
for (const ids of Object.values(cum)) { if (ids.every((i) => i[0] === 'd')) continue; ids.sort((a, b) => uu(b) - uu(a)); ids.forEach((i) => giu.set(i, ids[0])); ds.push({ giu: ids[0], ids, nguon: [...new Set(ids.flatMap((i) => T.get(i).nguon))] }) }
const KD = new Set(chinh.khong_de ?? []); for (let i = ds.length - 1; i >= 0; i--) if (ds[i].ids.every((x) => KD.has(x))) ds.splice(i, 1)
const hk2 = bai.filter((b) => b.id[0] !== 'd' && !KD.has(b.id)).length
const nhomBai = MO_HINH.flatMap((m) => m.bt.map((b) => { const t = new Set(b.cau.flatMap((c) => c.de)); return { m: m.id, mten: m.ten, id: b.id, ten: b.ten, truoc: t.size, sau: new Set([...t].map((i) => giu.get(i) ?? i)).size } }))
const moHinh = MO_HINH.map((m) => { const t = new Set(m.bt.flatMap((b) => b.cau.flatMap((c) => c.de))); return { id: m.id, ten: m.ten, truoc: t.size, sau: new Set([...t].map((i) => giu.get(i) ?? i)).size, bt: nhomBai.filter((b) => b.m === m.id) } })
const tong = new Set(MO_HINH.flatMap((m) => m.bt.flatMap((b) => b.cau.flatMap((c) => c.de))))
const G = nhom.filter((n) => n.muc === 'G').map((n) => ({ ...n, ban: [...new Set(n.ids.map(tim))].map((r) => ds.find((d) => tim(d.giu) === r) ?? { giu: n.ids.find((i) => tim(i) === r), ids: n.ids.filter((i) => tim(i) === r), nguon: T.get(n.ids.find((i) => tim(i) === r)).nguon }) })).filter((n) => n.ban.length > 1)
const TR = ds.filter((d) => d.ids.length > 1).sort((a, b) => b.ids.length - a.ids.length)
const kq = { hk2, duyNhat: ds.length, boDi: hk2 - ds.length, cum: TR.length, erp: ds.filter((d) => d.ids.some((i) => T.get(i).ma)).length, erpD: TR.filter((d) => d.ids.some((i) => i[0] === 'd')).length, moHinhTruoc: tong.size, moHinhSau: new Set([...tong].map((i) => giu.get(i) ?? i)).size, gan: G.length, nghi: nghi.length }
console.log(kq, loi.length ? '\nLỖI: ' + loi.join(' · ') : '\nkhông lỗi'); for (const m of moHinh) console.log(m.id, m.truoc, '→', m.sau, m.bt.map((b) => `${b.id} ${b.truoc}→${b.sau}`).join(' · '))
fs.writeFileSync(R + 'ket-qua.json', JSON.stringify({ kq, trung: TR, gan: G, nghi, moHinh, giu: Object.fromEntries(giu) }, null, 1))
// —— trang xem
const thoat = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const e = (s) => String(s ?? '').split(/(\$[^$]+\$)/).map((x) => /^\$[^$]+\$/.test(x) ? katex.renderToString(x.slice(1, -1), { output: 'mathml', throwOnError: false }) : thoat(x)).join('')
const so = (d) => d.nguon.length
const viTri = (i) => { const b = T.get(i); return b.ma ? `<span class="t erp">${b.bai_y ?? b.ma}${b.duyet ? ' · đã duyệt' : ' · chờ duyệt'}</span>` : '<span class="t">chưa vào ERP</span>' }
const de = (i) => { const b = T.get(i); return `<p>${e(b.gt)}</p>${b.y.map((y) => `<p class="y">${e(y)}</p>`).join('')}` }
const the = (d, n) => `<article><h3>${n}. ${d.nguon.length} nguồn <small>${d.ids.length} bản → 1 bài</small> ${viTri(d.giu)}</h3>${de(d.giu)}<ul>${d.nguon.map((x) => `<li>${e(x)}</li>`).join('')}</ul><details><summary>Xem các bản bị gộp để đối chiếu</summary>${d.ids.slice(1).map((i) => `<div class="b"><b>${i}</b> ${viTri(i)}${de(i)}</div>`).join('')}</details></article>`
const trangG = G.map((n, k) => `<article><h3>${k + 1}. ${e(n.ly_do)}</h3><p class="k">${e(n.khac)}</p>${n.ban.map((d) => `<div class="b"><b>${d.giu}</b> · ${d.nguon.length} nguồn ${viTri(d.giu)}${de(d.giu)}</div>`).join('')}</article>`).join('')
const bang = moHinh.map((m) => `<tr class="m"><td>${m.id}</td><td>${e(m.ten)}</td><td>${m.truoc}</td><td>${m.sau}</td></tr>` + m.bt.map((b) => `<tr><td>${b.id}</td><td>${e(b.ten)}</td><td>${b.truoc}</td><td>${b.sau}</td></tr>`).join('')).join('')
fs.writeFileSync('reports/loc-trung-hinh-9-hk2.html', `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lọc trùng bài Hình 9 kì 2</title>
<style>body{font:16px/1.55 "Segoe UI",system-ui,sans-serif;color:#1c2733;background:#f5f6f8;margin:0}main{max-width:960px;margin:auto;padding:28px 20px 80px}h1{font-size:26px;margin:0 0 6px}h2{font-size:20px;margin:40px 0 12px}nav a{margin-right:18px}a{color:#0b5cad}article{background:#fff;border:1px solid #dde2e8;border-radius:8px;padding:14px 18px;margin:12px 0}h3{font-size:16px;margin:0 0 8px}small{font-weight:400;color:#5a6673}p{margin:4px 0}.y{padding-left:18px}.k{color:#8a4b00}.t{font-size:13px;font-weight:400;color:#5a6673;margin-left:6px}.erp{color:#0b6b3a}ul{margin:8px 0;padding-left:20px;font-size:14px;color:#44505c}.b{border-top:1px solid #e6eaee;padding:8px 0;margin-top:8px}summary{cursor:pointer;font-size:14px;color:#0b5cad}table{border-collapse:collapse;width:100%;background:#fff}td,th{border:1px solid #dde2e8;padding:6px 10px;text-align:left}td:nth-child(n+3),th:nth-child(n+3){text-align:right;white-space:nowrap}.m td{font-weight:600;background:#eef2f6}</style>
<main><h1>Lọc trùng bài Hình 9 kì 2</h1><p>${hk2} bản ghi từ các đề → <b>${ds.length} bài khác nhau</b>. ${TR.length} bài có từ hai bản trở lên, đã gộp về một và giữ đủ nguồn. ${G.length} nhóm gần giống chờ Thùy quyết. Chưa xoá hay ghi gì trên ERP.</p>
<nav><a href="#bang">Số bài theo nhóm</a><a href="#gan">Gần giống, cần quyết</a><a href="#trung">Đã gộp</a></nav>
<h2 id="bang">Số bài theo nhóm</h2><p>Bài nhiều ý được tính ở mọi nhóm mà ý của nó thuộc về, mỗi nhóm một lần.</p><table><tr><th>Mã</th><th>Nhóm bài</th><th>Trước lọc</th><th>Sau lọc</th></tr>${bang}</table>
<h2 id="gan">Gần giống, cần quyết (${G.length} nhóm)</h2><p>Cùng giả thiết và chung ý khó, nhưng có ý thêm, bớt hoặc khác. Em chưa gộp. Mã g, k, b, w là số thứ tự bài trong các tệp nguồn; mã d là bài khác đang có ở ERP.</p>${trangG}
<h2 id="trung">Đã gộp (${TR.length} bài)</h2>${TR.map((d, i) => the(d, i + 1)).join('')}</main></html>`)
