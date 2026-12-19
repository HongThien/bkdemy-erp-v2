// Sau bước 1: để riêng câu học kì 1 (chuyen.json), trộn câu mẫu đã có người gán, xuất lô bước 2 rồi xáo.
import fs from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
const D = 'kho-rules/dai/lo/k9-hk2-ban-do/', J = f => JSON.parse(fs.readFileSync(D + f, 'utf8')), W = (f, x) => fs.writeFileSync(D + f, JSON.stringify(x, null, 1))
const goc = new Map(fs.readdirSync(D + 'goc').filter(f => !/lo-09/.test(f)).flatMap(f => J('goc/' + f)).map(c => [c.ma_cau, c])), mau = J('mau.json')
W('goc/lo-09.json', mau.map(m => ({ ma_cau: m.ma_cau, loai: m.cau.loai_cau, de: m.cau.noi_dung, ...(m.cau.lua_chon ? { lua_chon: m.cau.lua_chon } : {}), ...(m.cau.dap_an ? { dap_an: m.cau.dap_an } : {}), loi_giai: String(m.cau.loi_giai ?? '').slice(0, 1500), ...(m.cau.anh_de ? { co_hinh: true } : {}) })))
W('luot/b1-09.json', mau.map(m => ({ ma_cau: m.ma_cau }))); W('luot/b1-09.out.json', mau.map(m => ({ ma_cau: m.ma_cau, cd: m.ncd, chac: 'cao', ly_do: '' })))
W('mau-dap-an.json', Object.fromEntries(mau.map(m => [m.ma_cau, m.ndb])))
const ch = {}, xem = []
for (let i = 1; i <= 7; i++) for (const r of J(`luot/b1-0${i}.out.json`)) { const c = goc.get(r.ma_cau), de = c.de.replace(/\s+/g, ' ')
  if (r.cd === 'NCD00158') ch[r.ma_cau] = 'HK1-he'; else if (r.cd === 'NCD00160') ch[r.ma_cau] = 'HK1-can'
  else if (r.cd === 'NCD00159') { const van = de.replace(/\$[^$]*\$/g, '').length > 110 && !/^(Giải|Tìm|Nghiệm|Tổng|Điều kiện|Bất phương trình|Phương trình|Cho (phương|bất))[^.:]{0,40}(phương trình|nghiệm|x)/i.test(de.replace(/^Giải (các )?(bài )?toán[^:]{0,90}[:.]?/i, '')); const bpt = /ít nhất|nhiều nhất|tối đa|tối thiểu|không quá|không vượt|lớn nhất|nhỏ nhất/i.test(de); if (!van) { ch[r.ma_cau] = 'HK1-pt'; xem.push('PT ' + de.slice(0, 110)) } else if (bpt) xem.push('BPT? ' + r.ma_cau + ' ' + de.slice(-170)) } }
W('luot/chuyen.json', ch); console.log(xem.join('\n'))
for (const x of fs.readdirSync(D + 'luot').filter(x => /^NCD/.test(x))) for (const f of fs.readdirSync(D + 'luot/' + x)) if (!/out/.test(f)) console.log('đã có', x, f)
console.log(execFileSync('node', ['scripts/kho/so-phan-dang/buoc2-xuat.mjs', D + 'goc', D + 'luot', '72'], { encoding: 'utf8' }))
for (const x of fs.readdirSync(D + 'luot').filter(x => /^NCD/.test(x))) { const fs_ = fs.readdirSync(D + 'luot/' + x).filter(f => /^lo-\d+\.json$/.test(f)).sort(), t = fs_.flatMap(f => J(`luot/${x}/${f}`)), h = s => parseInt(createHash('md5').update(s).digest('hex').slice(0, 8), 16); t.sort((a, b) => h(a.ma_cau) - h(b.ma_cau)); fs_.forEach((f, i) => W(`luot/${x}/${f}`, t.slice(i * 72, i * 72 + 72))); console.log(x, t.length, fs_.length, 'lô', fs_.map(f => (fs.statSync(D + `luot/${x}/${f}`).size / 1024).toFixed(0) + 'KB').join(' ')) }
