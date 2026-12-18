// Bóc MỌI bài Hình chứng minh trong phần trích dẫn của các bài đăng "Đề tuyển sinh lớp 10 môn Toán" (thcs.toanmath.com, mục 13), gom bài trùng.
// node kho-rules/hinh/lo/k9-hk2-toanmath/boc.mjs <tat-ca.json>   → bai.json [{id, ten, ngay, link, chuyen, hong, de, nguon:[…], kho: mã bài trùng trong k9-hk2-loc-trung | null}]
// tat-ca.json = [{id,ngay,link,ten,chu}] lấy từ API công khai wp-json/wp/v2/posts?categories=13 (robots.txt CẤM máy tải thư mục PDF ⇒ chỉ có phần trích, không đủ cả đề).
import fs from 'node:fs'
const O = f => new URL(f, import.meta.url)
const R = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).filter(r => r.ngay >= '2017'), out = []
const hinh = /(đường tròn|tam giác|tứ giác|[∆Δ]|hình (vuông|thang|bình hành|chữ nhật|thoi))/i, yRe = /(?:^|[\s.;:])([a-e]|[1-5])\s?[).:]\s?(?=[\p{Lu}])/gu
for (const r of R) {
  // mỗi "+" / "Câu n" / đoạn rời là một bài; đoạn mở bằng a) 1) … là ý của bài đứng trước
  const doan = []
  for (const k0 of r.chu.replace(/TẢI XUỐNG[\s\S]*$/, '').split(/\n\s*\+\s+|\n\s*(?=(?:Câu|Bài) \d)|\n\s*\n/)) {
    const k = k0.replace(/\[ads\]/g, '').replace(/\s+/g, ' ').trim(); if (!k) continue
    if (/^([a-e]|\d)\s?[).:]/.test(k) && doan.length) doan[doan.length - 1] += ' ' + k; else doan.push(k) }
  let n = 0
  for (const t of doan) if (hinh.test(t) && /chứng minh|c\/m|CMR/i.test(t) && t.length >= 110 && !/^.{0,70}(Bài toán (hình|chứng)|điểm\):|Hình học phẳng)/i.test(t))
    out.push({ id: 't' + r.id + (n++ ? 'bcde'[n - 2] : ''), ten: r.ten, ngay: r.ngay, link: r.link, chuyen: /chuyên|vòng 2|năng khiếu|PTNK/i.test(r.ten) && !/không chuyên|\(chung\)|đề chung|toán chung/i.test(r.ten), hong: /[\u{1D400}-\u{1D7FF}]/u.test(t), de: t })
}
// ---- trùng: so cặp từ liền nhau, bỏ tên điểm (đổi chữ cái vẫn nhận ra)
const tu = s => s.replace(/\\(widehat|triangle|perp|parallel|cdot|backsim|sim|dfrac|frac|sqrt)/g, ' ').normalize('NFC').split(/[^\p{L}]+/u).filter(w => w.length > 1 && !/^[A-Z]+$/.test(w)).map(w => w.toLowerCase())
const gr = s => { const w = tu(s), o = new Set(); for (let i = 0; i + 1 < w.length; i++) o.add(w[i] + ' ' + w[i + 1]); return o }
const so = (a, b) => { let c = 0; for (const w of a) if (b.has(w)) c++; return c / (a.size + b.size - c) }
const kho = JSON.parse(fs.readFileSync(O('../k9-hk2-loc-trung/bai.json'), 'utf8')).map(x => ({ id: x.id, g: gr(x.gt + ' ' + x.y.join(' ')), t: x.gt + ' ' + x.y.join(' ') }))
// Trùng mà máy bỏ sót (chữ khác, ký hiệu rơi): Claude đọc từng cặp ngày 19/12. bài bỏ → bài giữ (bản đủ ý hơn; mã không bắt đầu bằng t = đã có trong kho lọc trùng).
const GOP = { t4982: 't4980', t4679: 't9888', t4690: 't10573', t10723: 'k119', t10549: 't4668', t4505: 't1958', t1321: 't1958', t4945: 't7265', t15923: 'k180', t13903: 'k180', t17160: 'k180', t4550: 't10104', t13455: 't10104', t10480: 'k181', t1308: 'k181', t7389: 't4719', t4444: 't16305', t13806: 't1965', t9914: 'k33', t51: 't40', t1955: 't4472', t10042: 't4432', t12814: 't7449', t1234: 'k98', t7446b: 't13949', t13776: 'k1', t13897: 'k193', t12916: 'g5', t13987: 't7315', t9800: 't7319', t7455: 'd011601', t10384: 't74', t10370: 't1960', t13788: 't13060', t13537: 'k147', t13909: 'w34', t7353: 'k127', t7375: 'k131', t19996: 'k184' }
const NG = .85, giu = [], nghi = []
for (const x of out) { x.g = gr(x.de)
  const t = giu.map(y => [so(x.g, y.g), y]).sort((a, b) => b[0] - a[0])[0]
  if (t?.[0] >= NG) { t[1].nguon.push({ ten: x.ten, link: x.link }); if (!x.chuyen) t[1].chuyen = false; continue }
  if (t?.[0] >= .7) nghi.push([t[0], x.id, t[1].id])
  x.nguon = [{ ten: x.ten, link: x.link }]; const k = kho.map(y => [so(x.g, y.g), y]).sort((a, b) => b[0] - a[0])[0]
  x.kho = k[0] >= NG ? k[1].id : null; if (!x.kho && k[0] >= .7) nghi.push([k[0], x.id, k[1].id]); giu.push(x) }
for (const [bo, gi] of Object.entries(GOP)) { const i = giu.findIndex(x => x.id === bo); if (i < 0) { console.log('GOP không thấy', bo); continue }
  if (gi[0] !== 't') { giu[i].kho = gi; continue } const g = giu.find(x => x.id === gi); if (!g) { console.log('GOP không thấy bài giữ', gi); continue } g.nguon.push(...giu[i].nguon); if (!giu[i].chuyen) g.chuyen = false; giu.splice(i, 1) }
for (const x of giu) delete x.g
fs.writeFileSync(O('bai.json'), JSON.stringify(giu, null, 1)); fs.writeFileSync(O('nghi-trung.json'), JSON.stringify(nghi.sort((a, b) => b[0] - a[0])))
console.log(out.length, 'bài Hình trong', new Set(out.map(x => x.link)).size, '/', R.length, 'đề · còn', giu.length, 'bài khác nhau · đã có trong kho', giu.filter(x => x.kho).length, '· chuyên', giu.filter(x => x.chuyen).length, '· chữ hỏng', giu.filter(x => x.hong).length, '· cặp nghi', nghi.length)
