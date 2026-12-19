// Tách bài nhiều ý ⇒ <thư mục giao>/y-N.txt cho trạm xếp dạng TỪNG Ý (Thùy 19/12: 3 ý thì 3 dạng) + y/de.json. Không đụng DB. node …/y-tach.mjs <thư mục giao> [số gói]
import fs from 'node:fs'; import { tach } from '../k8-hk2-ban-do/tach-y.mjs'
const K = new URL('.', import.meta.url), kq = JSON.parse(fs.readFileSync(new URL('ket-qua.json', K), 'utf8')), [ra, so = '3'] = process.argv.slice(2)
const tn = q => /(^|\s)A\s?[.)][\s\S]*\sB\s?[.)]/.test(q.de)
const r = kq.filter(q => q.kieu !== 'trac_nghiem' && !tn(q)).map(q => ({ id: q.id, dang: q.dang, hinh: q.hinh || '', ...tach(q.de) })).filter(x => x.y.length >= 2).sort((a, b) => a.dang.localeCompare(b.dang))
fs.mkdirSync(new URL('y/', K), { recursive: true }); fs.writeFileSync(new URL('y/de.json', K), JSON.stringify(r.map(({ hinh, dang, long, ...x }) => x), null, 1))
console.log('nhiều ý', r.length, 'câu ·', r.reduce((s, x) => s + x.y.length, 0), 'ý · lồng', r.filter(x => x.long).map(x => x.id).join(' '))
const co = Math.ceil(r.length / +so); for (let i = 0; i < +so; i++) { const g = r.slice(i * co, (i + 1) * co); fs.writeFileSync(`${ra}/y-${i + 1}.txt`, g.map(x => `### ${x.id}\n${x.dan}${x.hinh ? '\n[Hình: ' + x.hinh.replace(/\s+/g, ' ').slice(0, 260) + ']' : ''}\n${x.y.map(y => `(${y.nhan}) ${y.hoi}`).join('\n')}`).join('\n\n')); console.log(i + 1, g.length, g.reduce((s, x) => s + x.y.length, 0)) }
