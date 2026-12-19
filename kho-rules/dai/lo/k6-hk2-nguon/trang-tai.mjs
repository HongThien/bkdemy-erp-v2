// Trang danh sách đề Toán 6 HK2 Hà Nội (toanmath) chưa lấy được toàn văn ⇒ nhờ người tải. node …/trang-tai.mjs <tm.json lần đầu>
// Lần đầu rút danh sách bài từ tm.json (API công khai của toanmath) vào ds-toanmath.json, sau đó chỉ đọc tệp này.
import fs from 'node:fs'
const D = new URL('.', import.meta.url), fd = new URL('ds-toanmath.json', D)
if (process.argv[2]) { const t = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).filter(x => /ha-noi|hà nội/i.test(x.slug + x.ten) && /20(23|24|25).{1,12}20(24|25|26)/.test(x.slug + x.ten)).filter(x => !/(kì|kỳ) 1|HK ?1|HKI\b|học kì 1/i.test(x.ten))
  fs.writeFileSync(fd, JSON.stringify(t.map(x => ({ loai: x.loai, ten: x.ten.replace(/&#8211;/g, '–').replace(/&#038;/g, '&'), link: x.link })), null, 1)) }
const ds = JSON.parse(fs.readFileSync(fd, 'utf8')), phu = JSON.parse(fs.readFileSync(new URL('phu.json', D), 'utf8'))
const k = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]/g, '')
const CO_TAY = { 'de-hoc-ky-2-toan-6-nam-2023-2024-truong-thcs-le-quy-don-ha-noi': 1 }
const ra = []
for (const x of ds) {
  const m = x.ten.match(/20(\d\d)\s*[–-]\s*20(\d\d)/), nam = `20${m[1]}-20${m[2]}`, ki = /giữa/i.test(x.ten) ? 'GK2' : 'CK2', loai = x.loai === 'DC' ? 'DC' : 'DE'
  const tr = x.ten.replace(/^.*?20\d\d\s*[–-]\s*20\d\d\s*/, '').replace(/\s*[–-]\s*Hà Nội$/, '').replace(/^trường |^hệ thống GD /i, '').trim(), kt = k(tr.replace(/^THCS |^THPT |^phòng GD&ĐT /i, ''))
  const phuD = phu.filter(p => !p.ma.startsWith('x')); const co = phuD.find(p => p.ki === ki && p.loai === loai && p.nam === nam && k(p.truong).includes(kt)) || phuD.find(p => p.ki === ki && p.loai === loai && p.nam === nam && kt === 'mvlomonoxop' && k(p.truong).includes('lomonoxop')) || Object.keys(CO_TAY).some(s => x.link.includes(s))
  ra.push({ ...x, nam, ki, loai, tr, co: !!co })
}
const thieu = ra.filter(x => !x.co && x.loai !== 'KS')
fs.writeFileSync(new URL('can-tai.json', D), JSON.stringify(thieu, null, 1))
const nhom = [['CK2', 'DE', 'Đề cuối kì 2', 'Cần nhất: đây là chỗ mỏng nhất, nhất là hai năm học gần đây.'], ['CK2', 'DC', 'Đề cương cuối kì 2', 'Mỗi đề cương thường có 50 đến 150 câu, bù được nhiều nhất cho Số thập phân và tỉ số phần trăm.'], ['GK2', 'DE', 'Đề giữa kì 2', 'Đã có nhiều, tải thêm nếu tiện.'], ['GK2', 'DC', 'Đề cương giữa kì 2', 'Đã có nhiều, tải thêm nếu tiện.']]
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
let h = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Đề Toán 6 học kì 2 cần người tải</title><style>body{font:16px/1.55 system-ui;max-width:860px;margin:32px auto;padding:0 20px;color:#1c2430}h1{font-size:24px}h2{font-size:18px;margin:28px 0 4px}p{margin:6px 0}li{margin:5px 0}a{color:#1454b8}small{color:#5b6675}</style><h1>Đề Toán 6 học kì 2 cần người tải (${thieu.length} tệp)</h1><p>Đề của các trường Hà Nội từ năm học 2023–2024 mà máy chưa có toàn văn. Trang toanmath không cho máy tải tệp nên phải bấm tay.</p><p>Mở từng đề, tải PDF (hoặc Word nếu có), <b>giữ nguyên tên tệp</b>, bỏ vào thư mục <b>Downloads/Đề HK2 tải thêm/Lớp 6</b>.</p>`
for (const [ki, l, t, g] of nhom) { const a = thieu.filter(x => x.ki === ki && x.loai === l).sort((a, b) => b.nam.localeCompare(a.nam)); if (!a.length) continue; h += `<h2>${t} (${a.length})</h2><p><small>${g}</small></p><ol>${a.map(x => `<li><a target="_blank" href="${x.link}">${esc(x.tr)}</a> <small>${x.nam.replace('-', '–')}</small></li>`).join('')}</ol>` }
fs.writeFileSync(new URL('../../../../reports/de-dai-6-hk2-can-nguoi-tai.html', D), h)
console.log('có', ra.filter(x => x.co).length, '· cần tải', thieu.length); for (const x of ra) console.log(x.co ? '✓' : ' ', x.ki, x.loai, x.nam, x.tr)
