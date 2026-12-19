// Bóc câu từ 33 tệp soạn giữa kì 2 lớp 6 (B081 B082 B085 B086) → soan.json. node kho-rules/dai/lo/k6-hk2-nguon/boc-soan.mjs
import fs from 'node:fs'
const goc = new URL('../toanmath/batch/', import.meta.url), out = [], thua = {}
for (const b of ['B081', 'B082', 'B085', 'B086']) {
  for (const d of JSON.parse(fs.readFileSync(new URL(b + '/ds-de.json', goc), 'utf8'))) {
    const t = fs.readdirSync(new URL(b + '/', goc)).filter(f => new RegExp('^' + d.ma + '(\\.k\\d)?\\.soan\\.md$').test(f)).sort()
    const khuc = t.filter(f => /\.k\d/.test(f)), tep = khuc.length ? khuc : t
    if (!tep.length) { console.log('KHÔNG CÓ TỆP', d.ma); continue }
    let i = 0
    for (const f of tep) {
      const s = fs.readFileSync(new URL(b + '/' + f, goc), 'utf8').replace(/\r/g, '')
      let phan = ''
      for (const m of s.split(/^(?=##+ )/m)) {
        const dau = m.split('\n')[0]
        if (/^## /.test(dau)) { phan = dau.slice(3); continue }
        if (!/^### /.test(dau)) continue
        const at = Object.fromEntries([...dau.matchAll(/\| *(\w+)=([^|]*)/g)].map(x => [x[1], x[2].trim()]))
        const than = m.slice(dau.length + 1)
        const de = (than.match(/\*\*Đề:\*\*([\s\S]*?)(?=\n\*\*(?:Ghi chú|Chưa chắc|Phần 1|Phần 2|Hình|Đọc hình|Đáp án|Mấu chốt)|$)/) || [])[1]?.trim() || ''
        const ghi = (than.match(/\*\*Ghi chú:\*\*([\s\S]*?)(?=\n\n\*\*|$)/) || [])[1]?.trim() || ''
        i++
        out.push({ id: d.ma + '.' + String(i).padStart(3, '0'), ki: 'GK2', loai: d.loai === 'de_cuong' ? 'DC' : 'DE', nam: d.nam, truong: d.don_vi, ten_bai: d.ten_bai, nhan: dau.slice(4).split('|')[0].trim(), phan, kieu: at.loai, kho: at.kho, dang: at.dang, dap_an: at.dap_an, de, thieu: (ghi.match(/THIẾU DẠNG:?([^\n]*)/) || [])[1]?.trim() || '', hinh: /!\[|\[\[/.test(than) })
        if (!de) console.log('không có đề', f, dau)
      }
    }
    console.log(d.ma, d.ten_bai.slice(0, 80), i)
  }
}
fs.writeFileSync(new URL('soan.json', import.meta.url), JSON.stringify(out, null, 0))
const dem = k => { const c = {}; for (const x of out) { const v = k(x); c[v] = (c[v] || 0) + 1 } return c }
console.log(out.length, dem(x => x.loai + ' ' + x.kho), dem(x => x.kieu), dem(x => x.dang ? 'dang ' + (x.dang === '—' ? 'trống' : 'có') : 'x'))
