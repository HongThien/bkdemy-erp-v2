// Lưới đầu của lọc trùng: đổi tên điểm về A1, A2… theo thứ tự xuất hiện, so cụm 3 từ của giả thiết và của từng ý.
//   node kho-rules/hinh/lo/k8-hk2-loc-trung/so.mjs   ⇒ cum.json (các cụm để người / trạm đọc), không tự kết luận trùng
import fs from 'node:fs'
const B = JSON.parse(fs.readFileSync('kho-rules/hinh/lo/k8-hk2-nguon/bai.json', 'utf8')), D = 'kho-rules/hinh/lo/k8-hk2-loc-trung/'
export const chuan = (s) => { const m = new Map(); return s.normalize('NFC').replace(/^[a-h]\)|\\(widehat|triangle|Delta|dfrac|frac|backsim|sim|parallel|perp|cdot|circ|left|right|text|mathrm)/gm, (x) => ({ '\\triangle': ' tam giác ', '\\Delta': ' tam giác ', '\\parallel': ' song song ', '\\perp': ' vuông góc ', '\\backsim': ' đồng dạng ', '\\sim': ' đồng dạng ', '\\widehat': ' góc ' }[x] ?? ' ')).replace(/[A-Z]/g, (c) => { if (!m.has(c)) m.set(c, m.size + 1); return ` p${m.get(c)} ` }).toLowerCase().replace(/chứng minh( rằng)?|chứng tỏ( rằng)?|đường thẳng|đoạn thẳng|độ dài|lần lượt|của|với|và|là|các|hai|cm\b|rằng/g, ' ').replace(/[^\p{L}\d]+/gu, ' ').trim() }
const cum3 = (s) => { const w = s.split(' '), S = new Set(); for (let i = 0; i < w.length; i++) S.add(w.slice(i, i + 3).join(' ')); return S }
const jac = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1) }
const V = B.map((b) => { const c = chuan(b.gt + ' ¶ ' + b.y.join(' ¶ ')); return { id: b.id, c, g: cum3(chuan(b.gt)), t: cum3(c) } })
const cha = V.map((_, i) => i), goc = (i) => cha[i] === i ? i : (cha[i] = goc(cha[i])), cap = []
for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) { const t = jac(V[i].t, V[j].t); if (t >= 0.8) cha[goc(j)] = goc(i); if (t >= 0.45) cap.push([V[i].id, V[j].id, +t.toFixed(2)]) }
const C = {}; V.forEach((v, i) => (C[goc(i)] ??= []).push(v.id)); const L = Object.values(C)
fs.writeFileSync(D + 'cum.json', JSON.stringify({ cum: L, cap }, null, 0)); console.log(B.length, 'bài ·', L.length, 'cụm ≥0,8 ·', L.filter((x) => x.length > 1).length, 'cụm nhiều bài ·', cap.length, 'cặp ≥0,45')
