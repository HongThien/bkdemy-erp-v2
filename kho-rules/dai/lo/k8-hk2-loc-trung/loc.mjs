// B3 — lọc câu TRÙNG HẲN (cùng đề, cùng số). Không đụng DB. Cùng khuôn khác số thì GIỮ và đếm riêng ("khuon").
//   node kho-rules/dai/lo/k8-hk2-loc-trung/loc.mjs
// Trùng chữ = giống nhau sau chuẩn hoá (khoaChu) + cùng bộ số + cùng bộ phương án; câu có hình: cùng chữ, chữ dài từ 120 kí tự.
// Trùng toán = cùng loại lệnh, cùng tập hạng tử (khoaToan mạnh) + cùng bộ số.
// Ra: cau-loc.json (một dòng một câu: ma_cau đại diện, trung[], de[] = mọi đề có câu này) · nghi.json (cặp gần giống, để người/Claude đọc)
import { readFileSync, writeFileSync } from 'node:fs'
import { taoChiMuc, khoaChu, khoaToan, khoaKhuon, khoaCongThucDai } from '../../../../scripts/kho/sach/loc-trung.mjs'
const N = new URL('../k8-hk2-nguon/', import.meta.url), doc = (u) => JSON.parse(readFileSync(u, 'utf8'))
const cau = doc(new URL('cau.json', N)), de = new Map([...doc(new URL('de.json', N)).map((d) => [d.id.slice(0, 8), d]), ...doc(new URL('de-them.json', N)).map((d) => [d.de8, d])])
// bỏ lời dẫn chung, nháy cong/thẳng, gạch đầu dòng ⇒ cùng đề khác cách gõ vẫn khớp
const gon0 = (s) => String(s ?? '').replace(/\n?\[Hình:[\s\S]*$/, '').replace(/[“”„"'‘’]/g, '').replace(/[–−—]/g, '-').replace(/^\s*(giải (các )?bài toán( sau)? bằng cách lập phương trình|\*\*[^*]*\*\*)\s*[:.]?\s*/i, '').replace(/\\(quad|text|mathrm|displaystyle|,|;|!)/g, '').replace(/\\ne(q)?\b/g, '\\ne').replace(/\\(;|:)/g, '')
const gon = (s) => gon0(s).replace(/(giải|rút gọn|tính) (các )?(phương trình|biểu thức)( sau)?( đây)?/gi, '$1 $3').replace(/,(?=\d)/g, '{,}').replace(/\{\{,\}\}/g, '{,}')
const boSo = (t) => (String(t ?? '').replaceAll('{,}', ',').replace(/\$/g, '').match(/\d+(?:[.,]\d+)*/g) ?? []).sort().join('|')
const chuan = (s) => khoaChu(gon(s)).replace(/[\\()?_|*-]/g, (c) => (c === '-' || c === '(' || c === ')' ? c : '')).replace(/\?/g, '')
const boPa = (c) => (c.lua_chon ?? c.menh_de ?? []).map((o) => chuan(o) + '#' + boSo(o)).sort().join('¦')
const hinhThuc = (l) => (l === 'tu_luan' || l === 'tra_loi_ngan' ? 'tu_lam' : l), coHinh = (c) => !!(c.co_hinh || c.anh_de)
const khoa = (c) => [hinhThuc(c.loai), chuan(c.de), boSo(gon(c.de)), boPa(c)].join('§')
const cha = new Map(cau.map((c) => [c.ma_cau, c.ma_cau])), tim = (x) => { while (cha.get(x) !== x) x = cha.get(x); return x }, noi = (a, b) => { a = tim(a); b = tim(b); if (a !== b) cha.set(b, a) }
const theo = new Map(cau.map((c) => [c.ma_cau, c])), k1 = new Map(); let n1 = 0, n2 = 0
for (const c of cau) { const k = khoa(c); if (coHinh(c) && chuan(c.de).length < 120) continue; if (k1.has(k)) { noi(k1.get(k), c.ma_cau); n1++ } else k1.set(k, c.ma_cau) }
const k2 = new Map(); for (const c of cau) { if (coHinh(c)) continue; for (const m of khoaToan({ noi_dung: gon(c.de) }).manh) { const k = m + '§' + hinhThuc(c.loai) + '§' + boSo(gon(c.de)) + '§' + boPa(c); if (k2.has(k) && tim(k2.get(k)) !== tim(c.ma_cau)) { noi(k2.get(k), c.ma_cau); n2++ } else if (!k2.has(k)) k2.set(k, c.ma_cau) } }
const ctThuc = (c) => [...gon(c.de).matchAll(/\$([^$]+)\$/g)].map((m) => chuan(m[1])).join('|'), tapTu = (t) => new Set(gon(t).toLowerCase().replace(/\$[^$]*\$/g, ' ').replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(Boolean))
const giong = (a, b) => { const x = tapTu(a), y = tapTu(b); if (!x.size || !y.size) return x.size === y.size ? 1 : 0; let g = 0; for (const w of x) if (y.has(w)) g++; return g / Math.max(x.size, y.size) }
let n3 = 0; const k3 = new Map()
for (const c of cau) { if (coHinh(c)) continue; const ct = ctThuc(c); if (ct.length < 8) continue; const k = [hinhThuc(c.loai), ct, boSo(gon(c.de)), boPa(c)].join('§'); const ds = k3.get(k) ?? k3.set(k, []).get(k); const t = ds.find((d) => giong(d.de, c.de) >= 0.7); if (t) { if (tim(t.ma_cau) !== tim(c.ma_cau)) { noi(t.ma_cau, c.ma_cau); n3++ } } else ds.push(c) }
// kết luận đọc tay các cặp nghi: [[a, b], …] = trùng hẳn
try { for (const [a, b] of doc(new URL('nghi-trung.json', import.meta.url))) if (cha.has(a) && cha.has(b)) noi(a, b) } catch { /* chưa đọc */ }
// nhóm trùng đã ghi ở DB (kho_cau_trung)
const nt = {}; for (const c of cau) if (c.nhom_trung) { if (nt[c.nhom_trung]) noi(nt[c.nhom_trung], c.ma_cau); else nt[c.nhom_trung] = c.ma_cau }
const nhom = new Map(); for (const c of cau) { const g = tim(c.ma_cau); if (!nhom.has(g)) nhom.set(g, []); nhom.get(g).push(c) }
const uu = (c) => (c.da_duyet ? 0 : c.da_gan ? 1 : c.noi === 'erp' ? (c.loi_giai ? 2 : 3) : c.noi === 'pdf' ? 4 : 5)
const ra = [...nhom.values()].map((ds) => { const d = [...ds].sort((a, b) => uu(a) - uu(b))[0]; return { ...d, trung: ds.filter((c) => c !== d).map((c) => c.ma_cau), de_thi: [...new Set(ds.flatMap((c) => c.nguon.map((n) => n.de)))], khuon: hinhThuc(d.loai) + '§' + chuan(d.de).replace(/\d+([.,]\d+)?/g, '#') } })
const dk = {}; for (const c of ra) dk[c.khuon] = (dk[c.khuon] ?? 0) + 1
for (const c of ra) { c.cung_khuon = dk[c.khuon]; delete c.khuon }
// nghi: cùng hình thức, cùng bộ số (≥3 số), chữ giống ≥ 85% theo tập từ — chưa nối
const tu = (s) => new Set(gon(s).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean)), nghi = [], B = new Map()
for (const c of ra) { const k = boSo(gon(c.de)); const ns = k.split('|').length; if (ns < 2 || (ns < 4 && (gon(c.de).length < 110 || /\\(d?frac|begin)/.test(c.de)))) continue; (B.get(k) ?? B.set(k, []).get(k)).push(c) }
for (const ds of B.values()) for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) { const a = tu(ds[i].de), b = tu(ds[j].de); let g = 0; for (const x of a) if (b.has(x)) g++; const tl = g / Math.max(a.size, b.size); if (tl >= 0.6 && hinhThuc(ds[i].loai) === hinhThuc(ds[j].loai)) nghi.push({ a: ds[i].ma_cau, b: ds[j].ma_cau, tl: +tl.toFixed(2), de_a: ds[i].de, de_b: ds[j].de, la: ds[i].loai, lb: ds[j].loai, pa_a: ds[i].lua_chon ?? ds[i].menh_de, pa_b: ds[j].lua_chon ?? ds[j].menh_de }) }
writeFileSync(new URL('cau-loc.json', import.meta.url), JSON.stringify(ra, null, 1)); writeFileSync(new URL('nghi.json', import.meta.url), JSON.stringify(nghi, null, 1))
console.log(`vào ${cau.length} câu · trùng chữ ${n1} · trùng toán ${n2} · trùng công thức ${n3} · còn ${ra.length} câu · cặp nghi ${nghi.length} · câu cùng khuôn khác số ${ra.filter((c) => c.cung_khuon > 1).length} (${Object.values(dk).filter((n) => n > 1).length} khuôn)`)
