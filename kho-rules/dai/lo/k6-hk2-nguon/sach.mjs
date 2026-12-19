// Nhãn sách cho từng TÀI LIỆU Đại 6 HK2 (spec-so-tay-kien-thuc §2b.2) → sach.json {mã: {sach, vi}}. Không đụng DB. Chạy sau gop.mjs.
// Chứng cứ theo thứ tự: 1 chữ in trên đề, ma trận, đề cương · 2 chương mà đề GIỮA KÌ 2 hỏi · 3 đề khác của cùng trường. Không đủ ⇒ 'chưa rõ'.
// Lớp 6: Cánh Diều học chương IV "Một số yếu tố thống kê và xác suất" ngay đầu học kì 2; Kết nối để "Dữ liệu và xác suất thực nghiệm" ở chương IX cuối năm
// ⇒ đề giữa kì 2 có cả câu dữ liệu và câu xác suất ⇒ Cánh Diều; không có câu nào, phân số là chính ⇒ Kết nối.
import fs from 'node:fs'
const D = new URL('.', import.meta.url), doc = f => JSON.parse(fs.readFileSync(new URL(f, D), 'utf8'))
const phu = doc('phu.json').filter(p => p.ma[0] !== 'x'), cau = [...doc('cau.json'), ...doc('cau-hk1.json')], kqF = new URL('../k6-hk2-ban-do/ket-qua.json', D)
const dang = new Map(fs.existsSync(kqF) ? JSON.parse(fs.readFileSync(kqF, 'utf8')).flatMap(q => q.nguon_ds.map(n => [n.id, q.dang])) : [])
const KN = 'Kết nối', CD = 'Cánh Diều', IN = {
  g010: [CD, 'tên đề ghi Cánh Diều'], g014: [CD, 'tên đề ghi Cánh Diều'], n37: [KN, 'đề cương ghi "SGK Toán 6 bộ Kết nối tri thức với cuộc sống"'], n34: [CD, 'đề cương ghi đúng tên chương IV sách Cánh Diều'],
  n19: [KN, 'đề cương ghi chương VI đến IX đúng sách Kết nối'], n25: [KN, 'đề cương ghi chương VI đến IX đúng sách Kết nối'], n40: [KN, 'đề cương ghi chương VI, VII là phân số, số thập phân'],
  n07: [KN, 'ma trận ghi tên bài đúng sách Kết nối'], n11: [KN, 'ma trận ghi tên chương đúng sách Kết nối'], n27: [KN, 'đề cương liệt kê tên bài đúng sách Kết nối'], n29: [KN, 'đề cương liệt kê tên bài đúng sách Kết nối'],
}
// tên trường chuẩn hoá; hai trường trùng tên khác quận giữ quận để không suy nhầm
const BO = /thcs|thpt|và|trường|phòng gd&đt|school|\(.*?\)|đề.*$/gi
const HAI = /nguyễn trãi|chu văn an|vạn phúc/i
const ten = t => { const a = t.replace(/\([^)]*\)?/g, '').split(/\s*[,;]\s*/), h = a.find(x => /thcs|thpt|trường|school|ban mai/i.test(x)) || ''; let k = h.replace(BO, '').replace(/ (quận|huyện|phường|xã) .*/i, '').replace(/[^\p{L}\d]+/gu, ' ').trim().toLowerCase().replace('bình khiêm', 'bỉnh khiêm'); if (!k || /…/.test(h)) return ''; if (HAI.test(k)) { const q = (t.match(/Hà Đông|Thanh Xuân|Tây Hồ|Thanh Trì|Long Biên/i) || [])[0]; return q ? k + ' ' + q.toLowerCase() : '' } return k }
const loai = q => { const d = dang.get(q.id) || ''; return q.phan || (/^STP/.test(d) ? 'TP' : /^DL-A/.test(d) ? 'TK' : /^DL-B/.test(d) ? 'XS' : 'PS') }
const ra = {}
for (const p of phu) { if (IN[p.ma]) { ra[p.ma] = { sach: IN[p.ma][0], vi: IN[p.ma][1], bac: 1 }; continue } if (p.ki !== 'GK2') continue
  const a = cau.filter(q => q.id.startsWith(p.ma + '.')), tk = a.filter(q => loai(q) === 'TK').length, xs = a.filter(q => loai(q) === 'XS').length, ps = a.filter(q => ['PS', 'TP'].includes(loai(q))).length
  if (tk && xs || xs > 1) ra[p.ma] = { sach: CD, vi: `giữa kì 2 đã hỏi ${tk} câu dữ liệu, ${xs} câu xác suất`, bac: 2 }
  else if (!tk && !xs && ps >= 5) ra[p.ma] = { sach: KN, vi: 'giữa kì 2 chỉ hỏi phân số, số thập phân', bac: 2 }
  else ra[p.ma] = { sach: 'chưa rõ', vi: `giữa kì 2 có ${tk} câu dữ liệu, ${xs} câu xác suất`, bac: 0 } }
const truong = {}; for (const p of phu) { const r = ra[p.ma], k = ten(p.truong); if (k && r && r.bac) (truong[k] ??= []).push([p.ma, r.sach]) }
const mauThuan = Object.entries(truong).filter(([, v]) => new Set(v.map(x => x[1])).size > 1)
for (const p of phu) if (!ra[p.ma] || !ra[p.ma].bac) { const v = truong[ten(p.truong)]; if (v && new Set(v.map(x => x[1])).size === 1) ra[p.ma] = { sach: v[0][1], vi: 'theo tài liệu khác cùng trường: ' + v.map(x => x[0]).join(', '), bac: 3 }; else ra[p.ma] ??= { sach: 'chưa rõ', vi: v ? 'các tài liệu cùng trường không thống nhất' : 'đề cuối kì, không có chữ ghi sách, chưa có đề khác cùng trường', bac: 0 } }
fs.writeFileSync(new URL('sach.json', D), JSON.stringify(ra, null, 1))
const t = {}; for (const p of phu) { const k = `${p.ki} ${p.loai}`; (t[k] ??= {})[ra[p.ma].sach] = (t[k][ra[p.ma].sach] || 0) + 1 } console.table(t)
console.log('trường mâu thuẫn:', JSON.stringify(mauThuan)); if (process.argv[2]) for (const p of phu) console.log(p.ma, p.ki, p.truong.slice(0, 50), '|', ten(p.truong), '→', ra[p.ma].sach, ra[p.ma].bac, ra[p.ma].vi)
