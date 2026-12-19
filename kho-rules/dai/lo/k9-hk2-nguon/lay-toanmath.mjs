// Lấy phần chữ công khai của bài đăng lớp 9 trên thcs.toanmath.com qua API (robots.txt cho phép; KHÔNG tải thư mục PDF).
// node …/lay-toanmath.mjs → toanmath.json [{id,ngay,muc,link,ten,chu}] chỉ giữ bài Hà Nội từ 01/2025
import fs from 'node:fs'
const MUC = { 67: 'giua_ki_2', 16: 'cuoi_ki_2', 79: 'de_cuong', 13: 'vao_10', 6: 'khao_sat' }
const ngu = ms => new Promise(r => setTimeout(r, ms))
const chu = h => h.replace(/<(br|\/p|\/li|\/h\d|\/div)[^>]*>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const ra = []
for (const [m, loai] of Object.entries(MUC)) for (let p = 1; p < 12; p++) {
  const r = await fetch(`https://thcs.toanmath.com/wp-json/wp/v2/posts?categories=${m}&per_page=100&page=${p}&after=2025-01-01T00:00:00&_fields=id,date,link,title,content`)
  if (!r.ok) break
  const j = await r.json(); for (const x of j) ra.push({ id: x.id, ngay: x.date.slice(0, 10), muc: loai, link: x.link, ten: chu(x.title.rendered), chu: chu(x.content.rendered).trim() })
  if (j.length < 100) break; await ngu(1500)
}
const hn = ra.filter(x => /hà nội|ha-noi|amsterdam/i.test(x.ten + x.link))
fs.writeFileSync(new URL('toanmath.json', import.meta.url), JSON.stringify(hn, null, 1))
console.log(ra.length, 'bài ·', hn.length, 'Hà Nội'); const d = {}; for (const x of hn) (d[x.muc] ??= []).push(x.chu.length); console.log(Object.entries(d).map(([k, v]) => k + ' ' + v.length + ' bài, chữ TB ' + Math.round(v.reduce((a, b) => a + b) / v.length)).join(' · '))
