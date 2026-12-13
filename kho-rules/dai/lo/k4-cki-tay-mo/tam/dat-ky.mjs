// Đặt kỳ ck1 cho de.json của đề (tên "Đề ôn tập cuối học kì I…" — đặt tay cho chắc, như k4-ghi-het.sh). Không đụng DB.
//   node kho-rules/dai/lo/k4-cki-tay-mo/tam/dat-ky.mjs <LV>...
import fs from 'node:fs'
for (const lv of process.argv.slice(2)) {
  const f = lv + '/de.json', d = JSON.parse(fs.readFileSync(f, 'utf8'))
  d.ky = 'ck1'
  // đề in "PHẦN I. TRẮC NGHIỆM (4 điểm – mỗi câu 0,5 điểm)"; dung-de-tu-soan mặc định 0,25 ⇒ đặt đúng như đề
  for (const p of d.phan) if (p.dang_thuc === 'trac_nghiem') p.diem_moi_cau = 0.5
  fs.writeFileSync(f, JSON.stringify(d, null, 1))
  console.log('ky=ck1', d.ten)
}
