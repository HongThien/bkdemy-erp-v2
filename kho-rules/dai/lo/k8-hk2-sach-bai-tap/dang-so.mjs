// Nối mỗi câu đề Hà Nội với dạng của SỔ TAY Đại 8 học kì 2 (1.1.1 … 5.2.2). Đọc cay.json (bản đồ đã duyệt, xếp theo từng ý) + sáu tệp .md của sổ tay. Không đụng DB.
import fs from 'node:fs'
const O = 'kho-rules/dai/lo/', J = (f) => JSON.parse(fs.readFileSync(O + f, 'utf8'))
export const CAU = J('k8-hk2-loc-trung/cau-loc.json'), M = new Map(CAU.map((x) => [x.ma_cau, x]))
// mã viết ngắn: 4 số cuối của T108000000xxxx, hoặc mã đầy đủ
export const dai = (m) => (/^\d{4}$/.test(m) ? 'T108000000' + m : m), ngan = (m) => m.replace('T108000000', '')
export const DE = new Map(J('k8-hk2-ban-do/sach.json').de.map((d) => [d.de, d]))
export const CAY = [], TEN = {}, MAU = new Set()
for (const f of ['p1-phan-thuc.md', 'p2a-phuong-trinh.md', 'p2b-ham-so.md', 'p3-xac-suat.md', 'p4-hinh-chop.md', 'p5-du-lieu.md']) for (const l of fs.readFileSync(O + 'k8-hk2-so-tay/' + f, 'utf8').split(/\r?\n/)) {
  let m
  if ((m = l.match(/^# PHẦN (\d)\. (.*)/))) CAY.push({ so: m[1], ten: m[2], muc: [] })
  else if ((m = l.match(/^## (?!#)(.*)/))) CAY.at(-1).muc.push({ loai: 'cd', ten: m[1] })
  else if ((m = l.match(/^#{3,4} (\d\.\d+(?:\.\d+)?)\. (.*)/))) { const d = m[1].split('.').length === 3; CAY.at(-1).muc.push({ loai: d ? 'dang' : 'nhom', so: m[1], ten: m[2] }); if (d) TEN[m[1]] = m[2] }
  else if ((m = l.match(/^@nguồn (\S+)/)) && m[1] !== '-') MAU.add(M.has(dai(m[1])) ? dai(m[1]) : CAU.find((x) => x.ma_cau.startsWith('T1') && x.ma_cau.endsWith(m[1])).ma_cau)
}
export const thu = (a, b) => { const p = a.split('.'), q = b.split('.'); for (let i = 0; i < 3; i++) if (+p[i] !== +q[i]) return p[i] - q[i]; return 0 }
// bản đồ → số của sổ tay, theo thứ tự (hai bên cùng thứ tự; tên lệch thì dừng)
const so = Object.keys(TEN), bd = J('k8-hk2-ban-do/cay.json').chu_de.flatMap((c) => c.chuyen_de.flatMap((d) => d.nhom.flatMap((n) => n.dang))), gon = (s) => s.replace(/[$\s]/g, '').replace(/–/g, '-')
export const MA_DANG = {}
export const DEM = {}
for (const x of CAU) { x.so = []; x.yso = {} }
for (const d of bd) {
  const k = so.find((s) => gon(TEN[s]) === gon(d.ten)); if (!k) throw Error('sổ tay không có dạng ' + d.ten)
  MA_DANG[k] = d.id; DEM[k] = { cau: d.cau.length, gk: 0, ck: 0, dc: 0 }
  for (const c of d.cau) { const x = M.get(c.ma); x.so.push(k); for (const y of c.nhan) if (y) x.yso[y] = k; for (const t of x.de_thi) { const l = DE.get(t)?.loai ?? ''; DEM[k][l.startsWith('dc') ? 'dc' : l.endsWith('gk2') ? 'gk' : 'ck']++ } }
}
for (const x of CAU) x.so = [...new Set(x.so)].sort(thu)
