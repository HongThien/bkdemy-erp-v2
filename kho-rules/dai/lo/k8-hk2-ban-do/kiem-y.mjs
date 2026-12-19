// Kiểm mù nhãn từng ý: node kiem-y.mjs xuat  → kiem-y/de.json (120 bài-ý, không nhãn) · node kiem-y.mjs so → so với cay.json, ghi kiem-y.json
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const U = (f) => new URL(f, import.meta.url), J = (f) => JSON.parse(readFileSync(U(f), 'utf8'))
if (process.argv[2] === 'xuat') {
  let A = []; for (let i = 1; i <= 9; i++) for (const x of J(`y/lo-${i}.json`)) x.y.forEach((y, k) => A.push({ ma_cau: x.ma_cau, nhan: y.nhan, dan: x.dan, cac_y: x.y.map((q) => `${q.nhan}) ${q.hoi.slice(0, 120)}`), hoi: y.hoi }))
  let s = 20261219; const r = () => (s = (s * 48271) % 2147483647) / 2147483647
  mkdirSync(U('kiem-y/'), { recursive: true }); writeFileSync(U('kiem-y/de.json'), JSON.stringify(A.map((x) => [r(), x]).sort((a, b) => a[0] - b[0]).slice(0, 120).map((x) => x[1]), null, 1))
} else {
  const N = new Map(); for (const d of J('cay.json').chu_de.flatMap((c) => c.chuyen_de).flatMap((h) => h.nhom).flatMap((n) => n.dang)) for (const r of d.cau) for (const n of r.nhan) N.set(r.ma + '/' + n, d.id)
  const M = { PT_NHAN_TU: 'M8-NHAN-TU', PT_AN_MAU: 'M8-AN-MAU', TIM_M_GIAO: 'M8-TIM-M', NANG_CAO: 'M8-KHAC', XET_DAU: 'M8-KHAC', NDB03838: 'NDB03842', NDB03841: 'NDB03842', NDB03913: 'NDB03912' }
  const D = new Map(J('kiem-y/de.json').map((x) => [x.ma_cau + '/' + x.nhan, x])), K = J('kiem-y/ra.json'); let tr = 0; const le = []
  for (const x of K) { const k = x.ma_cau + '/' + x.nhan, a = N.get(k) ?? 'ngoài', b = M[x.dang] ?? x.dang; if (a === b || (a === 'ngoài' && ['HK1', 'HINH', 'NGOAI'].includes(b))) tr++; else le.push(`${k} mình ${a} · kiểm ${b} | ${D.get(k).dan.slice(0, 90)} → ${D.get(k).hoi.slice(0, 130)}`.replace(/\n/g, ' ')) }
  console.log(K.length, 'ý, trùng', tr); console.log(le.join('\n')); writeFileSync(U('kiem-y.json'), JSON.stringify({ n: K.length, trung: tr, lech: le, chu: J('kiem-y.json').chu }, null, 1))
}
