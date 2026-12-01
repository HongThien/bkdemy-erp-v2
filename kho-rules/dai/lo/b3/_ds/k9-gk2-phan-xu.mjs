// k9-gk2-phan-xu.mjs — KHÔNG đụng DB. Đợt B3 k9-gk2 (01/12): mẫu (90 câu NGƯỜI đã gán) cho thấy máy mức cao chỉ đúng 45/71 ⇒ KHÔNG đạt ngưỡng 97 % để gán thẳng cả đợt
// (spec-ban-do-toan §3.4). Script này HẠ mức theo hai nhân chứng, chỉ giữ `cao` khi cả hai cùng ủng hộ:
//   (1) dạng máy chọn KHÔNG nằm trong tập "máy cao từng lệch nhãn người" trên mẫu (cả dạng máy chọn lẫn dạng người gán của mỗi ca lệch);
//   (2) trạm soạn đề (lượt độc lập, 27–30/11) đã ghi ĐÚNG dạng đó cho chính câu này (`_ds/k9-gk2-nhan-soan.json`, nối theo tên đề + nhãn câu).
// Câu có dạng mà thiếu một trong hai ⇒ `vua` (vào hàng đề xuất, người duyệt). Câu trống giữ trống. Câu mẫu giữ nguyên (các script nạp tự bỏ câu mẫu).
//   node kho-rules/dai/lo/b3/_ds/k9-gk2-phan-xu.mjs   ⇒ ghi đè kho-rules/dai/lo/b3/k9-gk2/ket_qua.json (bản máy gốc lưu ở ket_qua.may.json) + in thống kê
import fs from 'node:fs'; import path from 'node:path'
const D = 'kho-rules/dai/lo/b3/k9-gk2'
const goc = path.join(D, 'ket_qua.may.json')
if (!fs.existsSync(goc)) fs.copyFileSync(path.join(D, 'ket_qua.json'), goc)
const kq = JSON.parse(fs.readFileSync(goc, 'utf8'))
const mau = JSON.parse(fs.readFileSync('kho-rules/dai/lo/b3/_mau/k9-gk2.json', 'utf8'))
const soan = JSON.parse(fs.readFileSync('kho-rules/dai/lo/b3/_ds/k9-gk2-nhan-soan.json', 'utf8'))
const dich = fs.readFileSync(path.join(D, 'dich.md'), 'utf8'); const ten = (id) => (dich.match(new RegExp('\\*\\*' + id + '\\*\\* · (.*)')) || [])[1] || id
// (1) tập dạng máy-cao từng lệch trên mẫu + thống kê theo dạng
const m = kq.filter((r) => r.ma_cau in mau && r.chac === 'cao')
const theoDang = {}; const lech = new Set(); const cap = {}
for (const r of m) {
  const o = (theoDang[r.dang_bai_id] = theoDang[r.dang_bai_id] || { cao: 0, dung: 0 }); o.cao++
  if (r.dang_bai_id === mau[r.ma_cau]) o.dung++
  else { lech.add(r.dang_bai_id); lech.add(mau[r.ma_cau]); const k = `máy ${r.dang_bai_id} «${ten(r.dang_bai_id).slice(0, 44)}» ↔ người ${mau[r.ma_cau]} «${ten(mau[r.ma_cau]).slice(0, 44)}»`; cap[k] = (cap[k] || 0) + 1 }
}
console.log(`MẪU: máy cao ${m.length} · đúng ${m.filter((r) => r.dang_bai_id === mau[r.ma_cau]).length} · các cặp lệch:`)
for (const [k, n] of Object.entries(cap).sort((a, b) => b[1] - a[1])) console.log(`   ×${n}  ${k}`)
const ngoaiLech = m.filter((r) => !lech.has(r.dang_bai_id)); console.log(`Ngoài tập lệch (${lech.size} dạng): máy cao trên mẫu ${ngoaiLech.length} · đúng ${ngoaiLech.filter((r) => r.dang_bai_id === mau[r.ma_cau]).length}`)
// (2) hạ mức
const dem = { giu_cao: 0, ha_vi_lech: 0, ha_vi_soan_khac: 0, ha_vi_khong_co_soan: 0, vua: 0, trong: 0 }; const soanKhac = []
const ra = kq.map((r) => {
  if (r.ma_cau in mau) return r
  if (!r.dang_bai_id) { dem.trong++; return r }
  if (r.chac !== 'cao') { dem.vua++; return r }
  const s = soan[r.ma_cau]
  if (lech.has(r.dang_bai_id)) { dem.ha_vi_lech++; return { ...r, chac: 'vua', ly_do: `[hạ: dạng máy hay lệch nhãn người trên mẫu] ${r.ly_do}` } }
  if (!s || !/^NDB/.test(s.dang ?? '')) { dem.ha_vi_khong_co_soan++; return { ...r, chac: 'vua', ly_do: `[hạ: không có nhãn trạm soạn đề để đối chiếu] ${r.ly_do}` } }
  if (s.dang !== r.dang_bai_id) { dem.ha_vi_soan_khac++; soanKhac.push(`${r.ma_cau}: B3 ${r.dang_bai_id} «${ten(r.dang_bai_id).slice(0, 40)}» · soạn ${s.dang} «${ten(s.dang).slice(0, 40)}»`); return { ...r, chac: 'vua', ly_do: `[hạ: trạm soạn đề ghi ${s.dang}] ${r.ly_do}` } }
  dem.giu_cao++; return r
})
fs.writeFileSync(path.join(D, 'ket_qua.json'), JSON.stringify(ra, null, 1))
console.log('\nCÂU THẬT (212):', JSON.stringify(dem))
console.log('B3 cao nhưng trạm soạn đề ghi dạng khác:'); for (const l of soanKhac) console.log('   ', l)
const giu = ra.filter((r) => !(r.ma_cau in mau) && r.chac === 'cao'); const td = {}; for (const r of giu) td[r.dang_bai_id] = (td[r.dang_bai_id] || 0) + 1
console.log('\nGIỮ CAO theo dạng:'); for (const [k, n] of Object.entries(td).sort((a, b) => b[1] - a[1])) console.log(`   ×${n} ${k} ${ten(k).slice(0, 70)}${theoDang[k] ? ` · mẫu ${theoDang[k].dung}/${theoDang[k].cao}` : ' · (không có mẫu)'}`)
const tr = ra.filter((r) => !(r.ma_cau in mau) && !r.dang_bai_id); const nh = {}; for (const r of tr) { const k = (r.ly_do.match(/^(THIẾU DẠNG|KHÔNG THUỘC CHỦ ĐỀ|THIẾU HÌNH|ĐỀ LỖI)/) || ['khác'])[0]; nh[k] = (nh[k] || 0) + 1 }
console.log('\nTRỐNG theo nhãn:', JSON.stringify(nh)); for (const r of tr) console.log('   ', r.ma_cau, '|', r.ly_do.slice(0, 110))
