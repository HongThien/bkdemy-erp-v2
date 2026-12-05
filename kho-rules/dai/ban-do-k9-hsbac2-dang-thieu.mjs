// Dựng ban-do-k9-hsbac2-dang-thieu.html — ĐỀ XUẤT xử lý câu sách chương 6 (K9) chưa có dạng. CHỈ ĐỌC DB.
//   node kho-rules/dai/ban-do-k9-hsbac2-dang-thieu.mjs <chua-dang.json> <dang-cua-de-thi.json?>
// Phân đích từng câu (khoá = ma_cau) viết tay ở dưới; script kiểm: mọi câu chưa dạng đúng MỘT đích, không sót không thừa.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'
const R = process.cwd()
const pg = createRequire(path.join(R, 'package.json'))('pg')
const env = Object.fromEntries(fs.readFileSync(R + '/.env', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const c = new pg.Client({ connectionString: env.DATABASE_URL_RO || env.DATABASE_URL }); await c.connect(); await c.query('begin read only')
const q = async (s, p = []) => (await c.query(s, p)).rows
const cau = await q(`select k.ma_cau, k.ten_de_goc, k.noi_dung from dai_cau_hoi k where k.ten_de_goc like 'Sách Toán 9 KNTT Chương 6 — %' and k.xoa_at is null
  and not exists (select 1 from dai_bdm_de_xuat x where x.ma_cau = k.ma_cau) and not exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = k.ma_cau) order by k.ma_cau`)
// câu sách đã có đề xuất vào dạng LẬP HỆ (chủ đề 1) — nếu mở dạng lập PT bậc hai thì cần phân lại
const vaoHe = await q(`select k.ma_cau, k.noi_dung, k.loi_giai, d.id dang, d.ten, x.chac from dai_bdm_de_xuat x join dai_cau_hoi k on k.ma_cau = x.ma_cau
  join dai_bdm_dang_bai d on d.id = x.dang_bai_id join dai_bdm_nhom n on n.id = d.nhom_id
  where k.ten_de_goc like 'Sách Toán 9 KNTT Chương 6 — %' and k.xoa_at is null and n.chu_de_id = 'NCD00158' order by d.id, k.ma_cau`)
// bằng chứng: câu đề thi (kho) dùng làm ví dụ cho dạng đề xuất
const maDeThi = ['T1090000001150', 'T1090000001835', 'T1090000002047', 'T1090000001080', 'T1090000001151', 'T1090000002046', 'T1090000002586', 'T1090000001152', 'T1090000001179', 'T1090000001233', 'T1090000001782', 'T1090000002257', 'T1090000002459', 'T1090000002521', 'T1090000002547', 'T1090000001217', 'T1090000002161']
const deThi = Object.fromEntries((await q(`select ma_cau, ten_de_goc, noi_dung from dai_cau_hoi where ma_cau = any($1) and xoa_at is null`, [maDeThi])).map((r) => [r.ma_cau, r]))
await c.query('rollback'); await c.end()

const duoi = (s) => s.split(' ').map((x) => 'T109000000' + x)
// ── PHÂN ĐÍCH (theo 4 số cuối mã câu) ──────────────────────────────────────
const MOI = [
  { id: 'M1', ten: 'Lập phương trình — kích thước hình khi biết diện tích', mo: 'Hình chữ nhật, tam giác, thùng tôn, khu vườn: biết diện tích (hoặc diện tích đổi khi tăng / giảm cạnh) ⇒ đặt một cạnh làm ẩn, ra phương trình bậc hai. Gồm cả câu chỉ hỏi "lập được phương trình nào".', cau: duoi('2831 3011 3010 3012 3020 3021 3022 3023 3027 3030 3179 3038 3039 3049 3175'), bc: ['T1090000001150', 'T1090000001835', 'T1090000002047', 'T1090000001080'], muc: 'Nên thêm' },
  { id: 'M2', ten: 'Lập phương trình — hình biết đường chéo (Pythagore)', mo: 'Biết đường chéo (cạnh huyền) và hiệu / tổng hai cạnh ⇒ dùng Pythagore, ra phương trình bậc hai.', cau: duoi('3055 3105 3110'), bc: ['T1090000001151', 'T1090000002046', 'T1090000002586'], muc: 'Nên thêm — hoặc gộp vào M1' },
  { id: 'M3', ten: 'Lập phương trình — chia đều khi số phần thay đổi (số xe, dãy ghế, số cây)', mo: 'Một tổng cố định chia đều; số xe / số dãy / số người thay đổi làm mỗi phần thay đổi ⇒ phương trình chứa ẩn ở mẫu, quy về bậc hai.', cau: duoi('3051 3052 3056 3107'), bc: ['T1090000001179', 'T1090000001233', 'T1090000001782', 'T1090000002257', 'T1090000002521', 'T1090000002547', 'T1090000002459', 'T1090000001152'], muc: 'Nên thêm (bằng chứng đề thi mạnh nhất)' },
  { id: 'M4', ten: 'Lập phương trình — bài toán về số (hai số, số liên tiếp, số có hai chữ số)', mo: 'Tìm số khi biết tổng / hiệu / tích / tổng bình phương, hai số liên tiếp, số có hai chữ số ⇒ phương trình bậc hai.', cau: duoi('3001 3002 3003 3019 3031 3032 3033 3035 3044 3170 3176'), bc: ['T1090000001217', 'T1090000002161'], muc: 'Nên thêm (đề thi ít)' },
  { id: 'M5', ten: 'Tìm tham số theo số giao điểm của (P) và (d)', mo: 'Tìm m để (d) cắt (P) tại hai điểm phân biệt / tiếp xúc / không cắt (không kèm hệ thức giữa hai hoành độ — có hệ thức thì thuộc NDB03679).', cau: duoi('2742 3132 3139 3182 3183'), bc: [], muc: 'Cân nhắc — đề thật hỏi ít (1 câu trong kho, vài đề vào 10)', nhom: 'NNB02332 Parabol và đường thẳng' },
]
const CO = [
  { dang: 'NDB03684', ten: 'Giải phương trình bậc hai bằng công thức nghiệm (Δ, Δ′)', ly: 'Phương trình khuyết b / c, đưa về tích, a² = b², nhẩm nghiệm: đều là "giải phương trình". Ngày 30/11 bạn đã chuyển câu khuyết c sang dạng này. Đề nghị thêm vào mô tả: "gồm cả phương trình khuyết, đưa về tích, nhẩm nghiệm".', cau: duoi('2820 2822 2837 2838 2839 2840 2841 2845 2846 2847 2848 2849 2850 2851 2852 2904 2905 2970 2971 3117') },
  { dang: 'NDB03675', ten: 'Nhận biết tính chất và vị trí đồ thị', ly: 'Đồng biến / nghịch biến của y = ax² và nhận biết hàm dạng ax² là tính chất của hàm số. Đề thật không hỏi riêng (0 đề) nên không mở dạng mới.', cau: duoi('2735 2736 2737 3154') },
  { dang: 'NDB00729', ten: 'Chuyển động: cùng quãng đường, hiệu thời gian khi vận tốc khác nhau', ly: 'Đổi vận tốc giữa chừng, đường về khác đường đi là biến thể của dạng này. Đề nghị thêm vào mô tả.', cau: duoi('3004 3018 3040 3103 3173') },
]
const KHONG = [
  { ten: 'Nhận biết phương trình bậc hai, đưa về dạng ax² + bx + c = 0, đọc hệ số', ly: 'Nhóm này bạn đã bỏ ngày 30/11.', cau: duoi('2816 2817 2818 3115 3116 2834 2835 2836 2769 2770 2771 2772 2778 2779') },
  { ten: 'Tính tổng, tích hai nghiệm; phát biểu hệ thức Viète', ly: 'Dạng tính tổng – tích đã bỏ ngày 30/11.', cau: duoi('2890 2891 2892 2893 2894 2895 2896 2897 2945 2949') },
  { ten: 'Phân tích tam thức thành nhân tử, rút gọn phân thức', ly: 'Phân tích nhân tử đã bỏ ngày 30/11. Hai câu rút gọn có thể chuyển sang chủ đề căn thức / phân thức nếu bạn muốn giữ.', cau: duoi('2916 2917 2918 2919') },
  { ten: 'Đồ thị nâng cao: giải bất phương trình / biện luận nghiệm bằng đồ thị, GTLN–GTNN trên đoạn, đồ thị y = x|x|, quỹ tích', ly: 'Không thấy đề thật nào hỏi (0 đề). KNTT cũng không dạy giải bất phương trình bằng đồ thị.', cau: duoi('2697 2703 2704 2705 2734 2740 2741 2752 2754') },
  { ten: 'Diện tích tam giác có đỉnh trên parabol, viết đường thẳng qua hai điểm của (P), tìm m từ một điểm chung', ly: 'Không thấy đề thật hỏi kiểu này. Câu 2720 (tìm m biết hoành độ giao điểm) có thể xếp NDB03677 nếu bạn muốn.', cau: duoi('2720 2722 2763 2874') },
  { ten: 'Bài một kiểu, không đủ đề để mở dạng: khối lượng riêng, nồng độ, đa giác, rađa, viên đá rơi', ly: 'Khối lượng riêng chỉ 1 đề thật; còn lại 0.', cau: duoi('3016 3109 3108 3057 3017 3048 2814 2815') },
  { ten: 'Lẻ: chứng minh vô nghiệm với ba cạnh tam giác, cực trị biểu thức nghiệm, diện tích hình bình hành lớn nhất, số bước giải toán', ly: 'Mỗi kiểu một câu. Cực trị biểu thức nghiệm (2999) có thể gộp vào NDB03697.', cau: duoi('2889 2999 3050 3119') },
]
// ── kiểm phủ đúng một lần ───────────────────────────────────────────────────
const dem = new Map()
for (const g of [...MOI, ...CO, ...KHONG]) for (const m of g.cau) dem.set(m, (dem.get(m) ?? 0) + 1)
const sot = cau.filter((k) => !dem.has(k.ma_cau)).map((k) => k.ma_cau.slice(-4)), thua = [...dem.keys()].filter((m) => !cau.some((k) => k.ma_cau === m)).map((m) => m.slice(-4)), lap = [...dem].filter(([, n]) => n > 1).map(([m]) => m.slice(-4))
if (sot.length || thua.length || lap.length) { console.error('❌ phân đích chưa khớp', { so_cau: cau.length, sot, thua, lap }); process.exit(1) }

// ── HTML (khuôn ban-do-moi-k9-hk2-de-xuat.html) ─────────────────────────────
const khuon = fs.readFileSync(path.join(R, 'kho-rules/dai/ban-do-moi-k9-hk2-de-xuat.html'), 'utf8')
const style = khuon.slice(khuon.indexOf('<style>'), khuon.indexOf('</style>') + 8)
let duoiTrang = khuon.slice(khuon.lastIndexOf('<div id="bar">'))
if (khuon.lastIndexOf('<div id="bar">') < 0) duoiTrang = khuon.slice(khuon.lastIndexOf('</div>'))
duoiTrang = duoiTrang.replaceAll('k9hk2-de-xuat-v3', 'k9-hsbac2-dang-thieu-v1').replaceAll('ban-do-k9-hk2', 'k9-hsbac2-dang-thieu')
// bản này có bảng nằm trong <details> (đang gập) ⇒ xuất .md phải đi vào trong và đọc textContent (innerText của phần gập là rỗng)
const xuatMd = `document.getElementById('md').onclick=()=>{let m='';const chu=x=>x.textContent.trim().split(NL).join(' ');const di=n=>{const T=n.tagName;if(!T)return;if(T==='TABLE'){const rs=[...n.rows].filter(r=>!r.classList.contains('del')).map(r=>'| '+[...r.cells].filter(c=>!c.classList.contains('no')).map(chu).join(' | ')+' |');if(rs.length){m+=rs[0]+NL+'|'+rs[0].split('|').slice(1,-1).map(()=>'---').join('|')+'|'+NL+rs.slice(1).join(NL)+NL+NL}}else if(T==='DETAILS'){[...n.children].forEach(di)}else if(T.length===2&&T[0]==='H'){m+='#'.repeat(+T[1])+' '+chu(n)+NL+NL}else if(T==='BLOCKQUOTE'){m+='> '+chu(n)+NL+NL}else if(T==='P'){m+=chu(n)+NL+NL}};[...doc.children].forEach(di);window.__md=m;dl('k9-hsbac2-dang-thieu-da-sua.md',m,'text/markdown')}`
if (!/^document\.getElementById\('md'\)\.onclick=.*$/m.test(duoiTrang)) throw new Error('khuôn đổi: không thấy đoạn xuất .md')
duoiTrang = duoiTrang.replace(/^document\.getElementById\('md'\)\.onclick=.*$/m, () => xuatMd)
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const gon = (s, n = 170) => { const t = String(s).replace(/\s+/g, ' ').replace(/\$/g, '').replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\\sqrt\{([^{}]*)\}/g, '√($1)').replace(/\\(left|right|,|;)/g, '').replace(/\\times|\\cdot/g, '·').replace(/\\ne\b/g, '≠').replace(/\^\{?2\}?/g, '²').replace(/\{,\}/g, ',').replace(/\\ /g, ' '); return e(t.length > n ? t.slice(0, n) + '…' : t) }
const theoMa = Object.fromEntries(cau.map((k) => [k.ma_cau, k]))
const tenDe = (s) => s.replace('Sách Toán 9 KNTT Chương 6 — ', '')
const td = (h) => `<td contenteditable>${h}</td>`
const bang = (dau, hang) => `<table><thead><tr>${dau.map((d) => `<th contenteditable>${d}</th>`).join('')}<th class="no">✕</th></tr></thead><tbody>${hang.map((h) => `<tr>${h.map(td).join('')}<td class="no"><button class="x">✕</button></td></tr>`).join('')}</tbody></table><button class="add">+ thêm dòng</button>`
const bangCau = (ds) => `<details><summary>${ds.length} câu — bấm để xem</summary>${bang(['Mã câu', 'Nguồn', 'Đề (rút gọn)'], ds.map((m) => [m.slice(-4), e(tenDe(theoMa[m].ten_de_goc)), gon(theoMa[m].noi_dung)]))}</details>`
const tong = (g) => g.reduce((a, x) => a + x.cau.length, 0)
let h = `<!doctype html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>K9 Hàm số bậc hai — dạng còn thiếu</title>${style}<style>summary{cursor:pointer;color:var(--acc);margin:4px 0}</style></head><body><div id="doc">
<h1 contenteditable>K9 · Hàm số bậc hai – Viète: ${cau.length} câu sách chưa có dạng — đề xuất xử lý</h1>
<p contenteditable>Claude chỉ <b>đề xuất</b>; bạn / trưởng khối quyết. <b>Chưa ghi gì vào DB.</b> Bấm vào chữ để sửa, bấm ✕ để gạch dòng, xong tải .md gửi lại.</p>
<blockquote contenteditable><b>Đính chính điều mình nói trước đó:</b> phần lớn câu "chưa có dạng" không phải do bản đồ thiếu. Ngày 30/11 bạn đã chốt chỉ giữ dạng có trong đề thi và bỏ các dạng nhận biết, tổng – tích, phân tích nhân tử… Bản này giữ nguyên quyết định đó và chỉ đề xuất dạng mới khi đề thật có hỏi.</blockquote>
${bang(['Nhóm xử lý', 'Số câu', 'Ý nghĩa'], [
  ['A. Mở dạng mới', String(tong(MOI)), `${MOI.length} dạng đề xuất`],
  ['B. Xếp vào dạng đang có', String(tong(CO)), 'chỉ nới mô tả'],
  ['C. Không xếp dạng', String(tong(KHONG)), 'để ở dạng chờ, không tính vào đo năng lực'],
])}
<p class="li" contenteditable>• <b>Cách đếm bằng chứng:</b> 199 đề K9 đã có trong kho (2.735 câu Đại) và 68 đề PDF có lớp chữ (cuối kì II, giữa kì II, thi thử vào 10). Đếm theo từ khoá, <b>chưa đọc từng đề</b>; đề scan không đếm được nên số là cận dưới. Kho đề thi chỉ có 4 đề nhắc tới parabol.</p>
<h2 contenteditable>A. Dạng mới đề xuất</h2>
<p contenteditable>M1–M4 đề nghị đặt ở Chủ đề 2 › chuyên đề <b>Giải toán bằng cách lập phương trình</b> (NCH00308), thành nhóm mới cạnh 4 nhóm đang có (năng suất, chuyển động, công việc, lãi suất). M5 đặt ở nhóm Parabol và đường thẳng.</p>`
for (const g of MOI) {
  h += `<h3 contenteditable>${g.id}. ${e(g.ten)} — ${g.cau.length} câu sách</h3>
${bang(['Mục', 'Nội dung'], [['Mô tả nhận biết', e(g.mo)], ['Đề xuất', e(g.muc)], ...(g.nhom ? [['Nhóm', e(g.nhom)]] : [])])}`
  if (g.bc.length) h += `<p contenteditable><b>Bằng chứng đề thi (trong kho):</b></p>${bang(['Đề', 'Câu'], g.bc.filter((m) => deThi[m]).map((m) => [e(deThi[m].ten_de_goc.slice(0, 80)), gon(deThi[m].noi_dung, 190)]))}`
  h += bangCau(g.cau)
}
h += `<h2 contenteditable>B. Xếp vào dạng đang có</h2>`
for (const g of CO) h += `<h3 contenteditable>${g.dang} · ${e(g.ten)} — ${g.cau.length} câu</h3><p contenteditable>${e(g.ly)}</p>${bangCau(g.cau)}`
h += `<h2 contenteditable>C. Không xếp dạng</h2><p contenteditable>Câu vẫn ở trong kho (dạng chờ). Muốn giữ nhóm nào thì ghi tên dạng bạn muốn vào bảng.</p>`
for (const g of KHONG) h += `<h3 contenteditable>${e(g.ten)} — ${g.cau.length} câu</h3><p contenteditable>${e(g.ly)}</p>${bangCau(g.cau)}`
h += `<h2 contenteditable>D. Câu đã có đề xuất vào dạng LẬP HỆ — ${vaoHe.length} câu</h2>
<p contenteditable>Các câu sách này đang được máy đề xuất vào dạng của chuyên đề lập <b>hệ</b> phương trình (chủ đề 1), nhiều câu thật ra giải bằng một phương trình bậc hai. Nếu bạn chốt M1–M4 thì nên phân lại nhóm này luôn.</p>
${bang(['Mã câu', 'Dạng đang đề xuất', 'Mức', 'Đề (rút gọn)'], vaoHe.map((r) => [r.ma_cau.slice(-4), `${r.dang} · ${e(r.ten)}`, e(r.chac), gon(r.noi_dung, 140)]))}
<h2 contenteditable>E. Cần bạn quyết</h2>
${bang(['#', 'Câu hỏi', 'Trả lời'], [
  ['1', 'Thêm M1, M2, M3, M4? (M2 có thể gộp vào M1)', ''],
  ['2', 'M5 (số giao điểm theo m): thêm hay xếp vào NDB03677?', ''],
  ['3', 'M1–M4 đặt ở chủ đề 2 (cạnh lập phương trình đang có) hay mở chuyên đề trong chủ đề 4?', ''],
  ['4', 'Đồng ý xếp 3 nhóm ở mục B vào dạng đang có và nới mô tả?', ''],
  ['5', 'Mục C giữ nguyên "không xếp dạng", hay có nhóm nào muốn giữ?', ''],
])}
</div>
`
fs.writeFileSync(path.join(R, 'kho-rules/dai/ban-do-k9-hsbac2-dang-thieu.html'), h + duoiTrang)
console.log('✔ chưa dạng', cau.length, '| mới', tong(MOI), '· dạng có', tong(CO), '· không xếp', tong(KHONG), '| đề xuất vào lập hệ', vaoHe.length, '| bằng chứng đề thi', Object.keys(deThi).length)
console.log('đuôi trang bắt đầu:', duoiTrang.slice(0, 120).replace(/\s+/g, ' '))
