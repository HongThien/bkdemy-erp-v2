// Danh sách bài của SÁCH BÀI TẬP HÌNH 9 HK2 (mô hình A–F): gom đề, nhãn câu sổ tay, hình; xếp bài vào nhóm. Chỉ đọc file.
// Nguồn: ../k9-hk2-quyen-bai-tap/a.md (74 bài mô hình A) · de/p1…p8, p10.md (bài gõ thêm cho sách; p9 chỉ có hình) · nhan/p1…p7.txt (nhãn cho bài đã ở kho, đề lấy ở ../k9-hk2-giai/goc.mjs)
// Nhãn: A1.8 = hỏi đúng câu 8 của bài toán A1 trong sổ tay · ~A1.8 = làm được ngay từ câu đó · - = ngoài chuỗi
import fs from 'node:fs'
import { DE, HINH as HK } from '../k9-hk2-giai/goc.mjs'
import { veBai } from '../k9-hk2-vao-kho-2/may.mjs'
import { veBai as veA, BAI as HA } from '../k9-hk2-vao-kho/hinh.mjs'   // lô trực tâm: bộ vẽ riêng, ký hiệu (O) khác may.mjs
import { docDe } from './kiem.mjs'
const D = new URL('./', import.meta.url), doc = (f) => fs.readFileSync(new URL(f, D), 'utf8').replace(/\r/g, ''), co = (f) => fs.existsSync(new URL(f, D))
// ---- câu của sổ tay: số câu chạy suốt cuốn (bổ đề đếm riêng)
export const cau = new Map(), nhom = [], moHinh = {}
{ let n = 0, bt = null, k = 0
  for (const f of ['bo-de', 'a1', 'a2', 'a7', 'b1', 'b2', 'b7', 'c', 'c6', 'd', 'd3', 'ef']) for (const d of doc(`../k9-hk2-so-tay/${f}.md`).split(/\n[ \t]*\n/).map((x) => x.trim())) {
    let h
    if ((h = d.match(/^# PHẦN \d+\. MÔ HÌNH ([A-F]) — (.*)/))) { const s = h[2].toLowerCase(); moHinh[h[1]] = s[0].toUpperCase() + s.slice(1); continue }
    if ((h = d.match(/^### [\d.]+ Bài toán ([A-F]\d) — (.*)/))) { bt = h[1]; k = 0; nhom.push({ id: bt, ten: h[2], bai: [] }); continue }
    if (d === '[ĐẾM CÂU LẠI]') { n = 0; continue }
    if (bt && /^##TC Đề bài/.test(d)) nhom.at(-1).de = d.split('\n').slice(1).join(' ')
    if (/^##VD[ \t]*(\n|$)/.test(d)) { n++; k++; if (bt) cau.set(`${bt}.${k}`, { so: n, sao: /\(Nâng cao\)/.test(d), chu: d.split('\n').slice(1).join(' ').split('Bài giải:')[0].replace('(Nâng cao) ', '').trim() }) } } }
// ---- hình: kho + hình gõ thêm
const HM = {}; for (let i = 1; i < 11; i++) if (co(`hinh/p${i}.mjs`)) Object.assign(HM, (await import(`./hinh/p${i}.mjs`)).BAI)
export const hinh = (id) => { if (HM[id]) return veBai(HM, id).svg; if (HA[id]) return veA(id); const h = HK[id]; if (!h) throw new Error('không có hình ' + id); return veBai({ [id]: [h[0], h[1], '', h[2]] }, id).svg }
// ---- bài
const ds = [], them = (id, nhomGoc, nguon, loi_dan, y, chuyen) => ds.push({ id, nhomGoc, nguon, loi_dan, y, chuyen })
const THEM_NHAN = { t16353: { c: 'A7.8' }, b7: { c: 'A7.5' }, k45: { c: 'A7.6' }, t16024: { c: '~A7.6' }, s51: { c: '~A7.5' }, s55: { c: '~A7.4' }, t19347: { b: '~A7.4' } }   // quyển trực tâm làm trước khi có bài toán A7
{ let n = '', b = null, ch = false
  for (const l of doc('../k9-hk2-quyen-bai-tap/a.md').split('\n')) { let m
    if ((m = l.match(/^## (\w+) \|/))) { n = m[1]; ch = false } else if (/^\+\+\+/.test(l)) ch = true
    else if ((m = l.match(/^=== (\S+) \| (.*)$/))) { them(m[1], n, m[2], '', [], ch); b = ds.at(-1) }
    else if ((m = l.match(/^([a-d])\) (.*) \{([^}]*)\}$/))) { const t = THEM_NHAN[b.id]?.[m[1]]; b.y.push({ ten: m[1], chu: m[2], nhan: [...m[3].split(',').filter((x) => !(t && x === '-')), ...(t ? [t] : [])] }) }
    else if (l.trim()) b.loi_dan += (b.loi_dan ? ' ' : '') + l.trim() } }
const noi = (y) => (y.da_biet ? y.da_biet.trim() + ' ' : '') + y.hoi, laChuyen = (s) => /chuyên(?! đề)/i.test(s)
for (const i of [1, 2, 3, 4, 5, 6, 7, 8, 10]) if (co(`de/p${i}.md`)) for (const b of docDe('p' + i)) them(b.id, b.nhom, b.nguon, b.loi_dan.replace(/\n/g, ' '), b.y.map((y) => ({ ten: y.nhan, chu: noi(y), nhan: y.cau })), laChuyen(b.nguon))
const A7 = { l184122: 'a=A1.1 b=A2.1,A2.4 c=A7.1', l185532: 'a=A1.2 b=~A1.4 c=~A7.6', l185733: 'a=A1.1 b=~A1.7 c=A7.8', t13551: 'a=A1.2 b=~A7.8 c=A7.8', t20036: 'a=~A1.3 b=~A7.6 c=-' }
const nhanKho = new Map(Object.entries(A7)); for (let i = 1; i < 8; i++) if (co(`nhan/p${i}.txt`)) for (const l of doc(`nhan/p${i}.txt`).split('\n').filter((x) => x.trim())) { const [id, ...r] = l.trim().split(/\s+/); nhanKho.set(id, r.join(' ')) }
for (const [id, s] of nhanKho) { const b = DE.get(id); if (!b) throw new Error('nhãn cho bài lạ ' + id); const o = Object.fromEntries(s.split(' ').map((x) => x.split('='))); const y = b.y.map((v) => { if (!o[v.nhan]) throw new Error(`${id} ý ${v.nhan} chưa có nhãn`); return { ten: v.nhan, chu: noi(v), nhan: o[v.nhan].split(',') } }); if (Object.keys(o).length !== y.length) throw new Error(id + ': số ý lệch'); them(id, A7[id] ? 'A7' : b.nhom, b.nguon, b.loi_dan.replace(/\n/g, ' '), y, laChuyen(b.nguon)) }
// ---- nhãn, xếp nhóm: bài kéo nhiều nhóm đứng ở nhóm học sau cùng (spec-hinh §A6b.4)
const bac = new Map(nhom.map((n, i) => [n.id, i])), tach = (k) => k.replace('~', '').split('.')
const BO = new Set((co('bo.txt') ? doc('bo.txt') : '').split('\n').map((x) => x.split(' ')[0]).filter(Boolean))   // bài không đưa vào sách, kèm lí do
const thay = new Set()
for (const b of ds) { if (thay.has(b.id)) throw new Error('trùng bài ' + b.id); thay.add(b.id); if (BO.has(b.id)) continue
  for (const y of b.y) { y.b = b; for (const k of y.nhan) if (k !== '-' && !cau.has(k.replace('~', ''))) throw new Error(`${b.id} ${y.ten}: không có câu ${k}`)
    y.cau = y.nhan.filter((k) => /^[A-F]/.test(k)); y.mo = y.nhan.filter((k) => k[0] === '~').map((k) => k.slice(1)); y.sao = y.cau.some((k) => cau.get(k).sao) || (!y.cau.length && y === b.y.at(-1) && b.y.length > 1) }
  const c = b.y.flatMap((y) => y.cau.map((k) => tach(k)[0])), goc = bac.get(b.nhomGoc) ?? 0, sau = Math.max(...c.map((x) => bac.get(x)), -1)
  b.n = nhom[b.nhomGoc[0] === 'A' && sau < bac.get('A7') ? goc : Math.max(sau, c.length ? -1 : goc)]
  b.xa = Math.max(0, ...b.y.flatMap((y) => y.nhan).filter((k) => k !== '-' && tach(k)[0] === b.n.id).map((k) => +tach(k)[1])); b.n.bai.push(b) }
for (const n of nhom) if (!/^A[1-6]$/.test(n.id)) n.bai.sort((x, y) => x.chuyen - y.chuyen || x.y.filter((v) => !v.cau.length).length - y.y.filter((v) => !v.cau.length).length || x.xa - y.xa)
else n.bai.sort((x, y) => x.chuyen - y.chuyen)
let so = 0; for (const n of nhom) for (const b of n.bai) b.so = ++so
// hai câu sổ tay là một phát biểu ⇒ hỏi câu này cũng là luyện câu kia
const CUNG = {}; for (const [a, b] of [['A5.2', 'B4.8'], ['A2.1', 'A3.2'], ['A1.3', 'A5.3'], ['A1.11', 'A5.9']]) { (CUNG[a] ??= []).push(b); (CUNG[b] ??= []).push(a) }
export const moiY = nhom.flatMap((n) => n.bai).flatMap((b) => b.y); for (const y of moiY) y.gom = new Set(y.cau.flatMap((k) => [k, ...(CUNG[k] ?? [])]))
export const hoi = (k) => moiY.filter((y) => y.gom.has(k)), moRong = (k) => moiY.filter((y) => !y.gom.has(k) && y.mo.includes(k))
if (process.argv[1]?.replace(/\\/g, '/').endsWith('k9-hk2-sach-bai-tap/bai.mjs')) {
  console.log(so, 'bài', moiY.length, 'ý ·', nhom.map((n) => `${n.id} ${n.bai.length}b/${n.bai.reduce((s, b) => s + b.y.length, 0)}ý`).join(' · '))
  const l = (f) => [...cau.keys()].filter(f); console.log('chưa hỏi:', l((k) => !hoi(k).length).map((k) => k + (moRong(k).length ? '(~' + moRong(k).length + ')' : '')).join(' ')); console.log('1 lần:', l((k) => hoi(k).length === 1).join(' '))
}
