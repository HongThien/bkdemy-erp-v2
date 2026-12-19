// chuan-ten.mjs <ds.json> — đề K7 không in trường ⇒ một mẫu tên duy nhất: «… — đề tham khảo số NN, tuyển tập tailieumontoan <tt>[ (mã đề X)]»
import fs from 'node:fs'; const T = 'kho-rules/dai/lo/dot-1219-tuyentap/', X = Object.fromEntries(JSON.parse(fs.readFileSync(T + 'ds-go.json', 'utf8')).map((v) => [v.ma, v]))
for (const { ma, k } of JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))) { if (k !== '7') continue
  const p = `kho-rules/dai/lo/dot-1219-hk2/soan/${ma}.soan.md`, s = fs.readFileSync(p, 'utf8'), m = s.match(/^# ĐỀ \| (.*?)\r?$/m); if (!/đề tham khảo/.test(m[1]) || X[ma].truong) { if (/đề tham khảo/.test(m[1])) console.log('? có trường mà tên đề tham khảo', ma, m[1]); continue }
  const [, tt, nn] = ma.match(/^T(\d+)-(\d+)$/), md = /mã đề|đề 70\d/.test(X[ma].de_so ?? '') ? ` (mã đề ${X[ma].de_so.match(/\d{3}/)?.[0]})` : ''
  const ten = `Đề kiểm tra ${/cuối|học kì 2 Toán|học kì II/.test(m[1]) && X[ma].ki === 'ck2' ? 'cuối' : 'giữa'} học kì 2 Toán 7 năm ${X[ma].nam ?? '2023-2024'} (Kết nối tri thức) — đề tham khảo số ${nn}, tuyển tập tailieumontoan ${tt}${md}`
  if (ten !== m[1]) { fs.writeFileSync(p, s.replace(m[0], '# ĐỀ | ' + ten)); console.log(ma, X[ma].ki, X[ma].truong ?? '', '⇒', ten) } }
