// Đối chiếu tệp PDF ↔ đề đã nhập kho: số trang, có chữ hay ảnh quét, các dòng "ĐỀ SỐ / MÃ ĐỀ" trong tệp (để tìm mã đề khác chưa nhập).
import fs from 'node:fs'
const S = process.argv[2], de = JSON.parse(fs.readFileSync('kho-rules/dai/lo/k8-hk2-nguon/de.json', 'utf8'))
for (const l of fs.readFileSync(S + '/pdf-ds.txt', 'utf8').trim().split('\n')) { const [b, d, n, c] = l.split('|'); const x = de.filter((t) => t.tep.includes(b))
  const s = fs.readFileSync(`${S}/pdf/${b}.txt`, 'utf8').normalize('NFC'); const h = [...s.matchAll(/(mã đề|đề số|đề thi số|ĐỀ\s*\d|đề ôn|đề minh|đề tham|đề luyện|Đề chính thức)[^\n]{0,25}/gi)].map((m) => m[0].replace(/\s+/g, ' ').trim()); const u = [...new Set(h)].slice(0, 14)
  console.log(`${b.replace(/-toan-8-nam|-truong|-ha-noi/g, '')} | ${n}tr ${c < 800 ? 'ẢNH' : 'chữ'} | kho: ${x.map((t) => t.so_cau + 'c/' + t.dai + 'đ ' + t.tep.replace(/.*\.pdf/, '') + ' ' + (t.ten.match(/\([^()]*[Đđ]ề[^()]*\)/g) ?? []).join('')).join(' ; ')} | ${u.join(' ¦ ')}`) }
