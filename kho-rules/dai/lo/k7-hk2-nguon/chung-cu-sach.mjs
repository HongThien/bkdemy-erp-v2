// Chứng cứ bộ sách của từng tài liệu: chữ trong PDF (tên sách, tên chương), bo_sach ghi lúc soạn, loại câu Hình. → sach-chung-cu.json. Không đụng DB.
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process'
const O = 'kho-rules/dai/lo/k7-hk2-nguon/', doc = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), G = 'C:/Users/Admin/Downloads/'
const soan = new Map(); for (const g of ['kho-rules/dai/lo/toanmath/batch', 'kho-rules/dai/lo/dot-1219-hk2']) { if (!fs.existsSync(g)) continue; for (const f of fs.readdirSync(g, { recursive: true })) if (f.endsWith('.soan.md')) { const s = fs.readFileSync(path.join(g, f), 'utf8').slice(0, 3000), b = s.match(/bo_sach:\s*(.+)/)?.[1].trim(), p = s.match(/([^\/\\\s"]*toan-7[^\/\\\s"]*\.pdf)/)?.[1]; if (p) soan.set(p, { b, f: f.replaceAll('\\', '/'), gc: (fs.readFileSync(path.join(g, f), 'utf8').match(/.*(Cánh [Dd]iều|bộ sách|KNTT).*/g) ?? []).filter((x) => !/^bo_sach/.test(x)).slice(0, 2).join(' / ').slice(0, 300) }) } }
const tim = new Map(); for (const d of ['GKII', 'CKII', 'Đề cương/GKII', 'Đề cương/CKII', '.']) for (const n of fs.readdirSync(G + d)) if (/toan-7.*\.pdf$/.test(n)) tim.set(n, G + d + '/' + n)
const { cau } = doc(O + 'hinh-de.json'), tl = doc(O + 'tai-lieu.json').filter((t) => t.dung), ra = {}
const CH = { VI: /tỉ lệ thức và đại lượng tỉ lệ|tỷ lệ thức và đại lượng tỷ lệ/i, KN8: /làm quen với (biến cố|xác suất)/i, KN9: /quan hệ giữa các yếu tố trong (một )?tam giác/i, CD5: /một số yếu tố thống kê và xác suất/i, CT: /một số yếu tố xác suất/i, trocho: /trong một số trò chơi/i }
const chuPdf = (f) => { const r = spawnSync('pdftotext', ['-enc', 'UTF-8', f, '-'], { encoding: 'utf8', maxBuffer: 2e7 }); return (r.stdout ?? '').normalize('NFC') }
for (const t of [...tl, ...doc(O + 'tai-ve-2023.json').map((x) => ({ ma: x.ma, ten: x.truong, file: x.f }))]) {
  const n = (t.file ?? '').split('/').pop(), f = tim.get(n) ?? (fs.existsSync(t.file ?? '') ? t.file : null), s = f ? chuPdf(f) : ''
  const h = cau.filter((x) => x.de === t.ma).map((x) => x.noi_dung)
  const so = (re) => h.filter((x) => re.test(x)).length
  ra[t.ma] = { pdf: !!f, chu: s.length, ten_sach: [...new Set(s.match(/cánh diều|kết nối tri thức|chân trời sáng tạo/gi) ?? [])].map((x) => x.toLowerCase()), chuong: Object.keys(CH).filter((k) => CH[k].test(s)), soan: soan.get(n)?.b ?? null, gc: soan.get(n)?.gc || undefined, hinh: { n: h.length, khoi: so(/lăng trụ|hộp chữ nhật|lập phương/i), bang_nhau: so(/(tam giác|triangle|Delta|△).{0,90}(bằng nhau|=\s*(\\(triangle|Delta)|△))/is), dong_quy: so(/trọng tâm|trực tâm|trung tuyến|đồng quy|đường cao|phân giác/i), canh: so(/bất đẳng thức tam giác|ba cạnh của|độ dài ba|cạnh lớn nhất|góc lớn nhất|hình chiếu|đường xiên/i) } }
}
fs.writeFileSync(O + 'sach-chung-cu.json', JSON.stringify(ra, null, 1))
for (const [m, r] of Object.entries(ra)) console.log(m, r.pdf ? r.chu : 'KHÔNG PDF', r.ten_sach.join('+') || '-', r.chuong.join(',') || '-', r.soan ?? '-', JSON.stringify(Object.values(r.hinh)), r.gc?.slice(0, 160) ?? '')
