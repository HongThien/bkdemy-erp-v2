// lap-bang.mjs — cắt 12 tuyển tập tailieumontoan thành từng đề (trang đề + trang đáp án), tính độ giống với đề đã có ở ERP và giữa các đề với nhau. Chỉ đọc DB. Ra bang.json
import { execFileSync as x } from 'node:child_process'; import fs from 'node:fs'; import pg from 'pg'
const T = 'kho-rules/dai/lo/dot-1219-tuyentap/', A = 'kho-rules/hinh/lo/k8-hk2-nguon/tailieumontoan/', K = 'C:/Users/Admin/bk-kho-lam-viec/de-thi/tailieumontoan/k7-hk2/'
const NG = [['3755', '7', 'gk2', K + '3755.pdf'], ['3756', '7', 'ck2', K + '3756.pdf'], ['3784', '7', 'gk2', K + '3784.pdf'], ['3853', '7', 'ck2', K + '3853.pdf'], ['4168', '7', 'gk2', K + '4168.pdf'], ['4262', '7', 'ck2', K + '4262.pdf'],
  ['3581', '8', 'gk2', A + '3581-de-cuong-gk2-kntt.pdf'], ['3596', '8', 'gk2', A + '3596-de-gk2-kntt.pdf'], ['3620', '8', 'ck2', A + '3620-de-ck2-kntt.pdf'], ['4166', '8', 'gk2', A + '4166-de-gk2-2024-2025.pdf'], ['4263', '8', 'ck2', A + '4263-de-ck2-2024-2025.pdf'], ['4339', '8', 'hsg', A + '4339-30-de-hsg-toan-8.pdf']]
const DAU = /(ĐỀ|BÀI)\s*(KIỂM TRA|KHẢO SÁT|THI|KSCL|CHÍNH THỨC|KIỂM|ĐỊNH|HỌC KÌ|HỌC KỲ|CUỐI|GIỮA)|(KIỂM TRA|ĐÁNH GIÁ)\s*(GIỮA|CUỐI|HỌC|CHẤT|ĐÁNH|KHẢO)|KHẢO SÁT|THỜI GIAN|Thời gian|HỌC SINH GIỎI|ĐỀ SỐ \d+/i
const KHAC = /MA TRẬN|ĐẶC TẢ|HƯỚNG DẪN CHẤM|HƯỚNG DẪN GIẢI|ĐÁP ÁN|BIỂU ĐIỂM|THANG ĐIỂM|BẢNG TRẢ LỜI|LỜI GIẢI|Mức độ|Nội dung kiến thức/i
const tu = (s) => new Set(s.normalize('NFC').toLowerCase().replace(/\$[^$]*\$/g, ' ').replace(/[^\p{L}]+/gu, ' ').split(' ').filter((w) => w.length > 1).reduce((a, w, i, r) => { if (i + 3 < r.length) a.push(r.slice(i, i + 4).join(' ')); return a }, []))
const bang = []
for (const [ma, k, ki, f] of NG) {
  const p = x('pdftotext', ['-enc', 'UTF-8', '-layout', f, '-'], { maxBuffer: 1e9 }).toString().normalize('NFC').split('\f'); p.pop()
  const L = p.map((t) => t.split('\n').map((s) => s.trim().replace(/\s+/g, ' ')).filter((s) => s && !/tailieumontoan|^Website|^Điện thoại/i.test(s)))
  const loai = L.map((l, i) => { const d = l.slice(0, 11).join(' / '); return i === 0 ? 'B' : KHAC.test(l.slice(0, 14).join(' / ')) ? 'A' : DAU.test(d) && !/^(Câu|Bài) \d/.test(l[0] || '') ? 'D' : '-' })
  let cur = null
  loai.forEach((t, i) => { if (t === 'D') { cur = { ma: `${ma}-${String(bang.filter((b) => b.ng === ma).length + 1).padStart(2, '0')}`, ng: ma, k, ki, f, a: i + 1, b: i + 1, da: [], dau: L[i].slice(0, 9).join(' / ').slice(0, 260) }; bang.push(cur); cur.mo = 1 } else if (t === '-' && cur) { if (cur.mo) cur.b = i + 1; else cur.da.push(i + 1) } else if (t === 'A' && cur) { cur.mo = 0; cur.da.push(i + 1) } })
  for (const b of bang.filter((b) => b.ng === ma)) { b.txt = p.slice(b.a - 1, b.b).join('\n'); b.s = tu(b.txt) }
}
const c = new pg.Client({ connectionString: process.env.DATABASE_URL }); await c.connect()
const E = (await c.query(`select t.id,t.ten,t.khoi,string_agg(coalesce(d.noi_dung,g.noi_dung,h.noi_dung),' ') s from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id=t.id join tai_lieu_cau x on x.phan_id=p.id left join dai_cau_hoi d on d.ma_cau=x.ma_cau left join hgt_cau_hoi g on g.ma_cau=x.ma_cau left join hinh_hoc_cau_hoi h on h.ma_cau=x.ma_cau where t.khoi in ('7','8') group by 1`)).rows.map((r) => ({ ...r, s: tu(r.s || '') })); await c.end()
const giong = (a, b) => { let n = 0; for (const w of a) if (b.has(w)) n++; return n / Math.max(1, Math.min(a.size, b.size)) }
for (const b of bang) { const e = E.filter((e) => e.khoi === b.k && e.s.size > 60).map((e) => [giong(b.s, e.s), e.ten, e.id.slice(0, 8)]).sort((u, v) => v[0] - u[0])[0]; b.erp = e ? [+e[0].toFixed(2), e[1], e[2]] : null
  const o = bang.filter((y) => y !== b && y.k === b.k).map((y) => [giong(b.s, y.s), y.ma]).sort((u, v) => v[0] - u[0])[0]; b.noi = o ? [+o[0].toFixed(2), o[1]] : null }
fs.writeFileSync(T + 'bang.json', JSON.stringify(bang.map(({ s, mo, ...r }) => ({ ...r, tu: s.size })), null, 0).replace(/\},\{/g, '},\n{'))
for (const [ma] of NG) { const b = bang.filter((y) => y.ng === ma); console.log(ma, 'đề', b.length, 'trang đề', b.reduce((s, y) => s + y.b - y.a + 1, 0), 'ERP≥0.6:', b.filter((y) => y.erp?.[0] >= 0.6).length, 'nội bộ≥0.6:', b.filter((y) => y.noi?.[0] >= 0.6).length) }
