// Đưa bản chép t7–t12 (40 tài liệu người tải 19/12) vào chep/, kèm sửa của điều phối. Nguồn: ngoài repo, thư mục giao/k6-hk2/ra
import fs from 'node:fs'
const R = 'C:/Users/Admin/bk-kho-lam-viec/giao/k6-hk2/ra/', D = new URL('chep/', import.meta.url)
for (const n of [7, 8, 9, 10, 11, 12]) {
  if (!fs.existsSync(R + `t${n}.md`)) continue
  let s = fs.readFileSync(R + `t${n}.md`, 'utf8').replace(/\r/g, '')
  if (n === 9) {
    s = s.replace(/\nGHI: \[\?\][^\n]*/g, '') // hai chỗ n21 trạm ngờ, đọc lại ảnh: chép đúng
    // n25 (Thành Công 2024-2025) trùng n19 ở các câu dưới: ghi lại để đếm đủ nguồn, lọc trùng sẽ gộp
    const khoi = [...s.matchAll(/^### n19\.(\d+) \|[^]*?(?=^#{1,3} |(?![^]))/gm)].filter(m => (+m[1] <= 36 && ![23, 28].includes(+m[1])) || +m[1] === 39).map(m => m[0].replace(/^### n19\.(\d+)/, (_, i) => '### n25.' + (100 + +i)))
    s = s.replace(/(^## n25 [^\n]*\n)/m, (_, d) => d + khoi.join(''))
  }
  fs.writeFileSync(new URL(`t${n}.md`, D), s); console.log('t' + n, (s.match(/^### /gm) || []).length, 'khối,', (s.match(/\[\?\]/g) || []).length, 'chỗ [?]')
}
