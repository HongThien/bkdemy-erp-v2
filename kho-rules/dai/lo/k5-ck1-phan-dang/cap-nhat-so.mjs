// CẬP NHẬT ba sổ phân dạng khối 5 (NCD00228 · NCD00232 · NCD00235) sau khi bản đồ thêm 79 dạng (ban-do-ids.json) — 15/12. Không đụng DB.
//   node kho-rules/dai/lo/k5-ck1-phan-dang/cap-nhat-so.mjs        (chạy SAU scripts/kho/so-phan-dang/nguon.mjs 5; rồi kiem.mjs 5)
// Cập nhật TẠI CHỖ, không viết lại từ đầu: mọi mục cũ (A · dạng cũ · C chờ Thùy chốt · D) giữ nguyên chữ — trang duyệt
// kho-rules/dai/k5-so-phan-dang-duyet.html đánh số theo mục C của sổ nên không được xáo. Thêm:
//   · một khối cho mỗi dạng mới, đúng thứ tự bản đồ (_nguon): Nhận = mô tả bản đồ · Khác · Mẫu = đề của ví dụ bản đồ;
//   · dòng "Khác (tách 15/12)" ở 18 dạng cũ đã tách + luật đọc cụm tách (xét dạng đặc thù trước, KHÔNG "dạng sau thắng");
//   · sửa chỗ sổ còn nói "tìm x chưa có dạng" (nay đã có), vân tay, dòng thứ tự bản đồ.
import fs from 'node:fs'
import path from 'node:path'
const goc = path.join('kho-rules', 'dai', 'so-phan-dang', 'k5')
const IDS = JSON.parse(fs.readFileSync(path.join('kho-rules', 'dai', 'lo', 'k5-ck1-phan-dang', 'ban-do-ids.json'), 'utf8'))
const VT = JSON.parse(fs.readFileSync(path.join(goc, 'van-tay.json'), 'utf8'))
const moi = new Map(IDS.dang.map((r) => [r.id, r]))
const dung = (dk, loi) => { if (!dk) throw new Error(loi) }
const ma = (id) => '`' + id + '`'

// cụm tách: dạng cha → các dạng tách theo THỨ TỰ ƯU TIÊN (thứ tự ghi trong ban-do-ids = thứ tự bảng TACH của dung.mjs: đặc thù trước, chung sau)
const cum = new Map()
for (const r of IDS.dang) if (r.tach_tu) (cum.get(r.tach_tu) ?? cum.set(r.tach_tu, []).get(r.tach_tu)).push(r.id)
// "Quan hệ thành phần – kết quả" là dòng đầu của cụm NDB02115 trên trang (ghi một lần ở phần dạng mới)
const QH = IDS.dang.find((r) => r.ten === 'Quan hệ giữa thành phần và kết quả phép tính').id
cum.get('NDB02115').unshift(QH)
const T = (ten) => { const r = IDS.dang.find((x) => x.ten.startsWith(ten)); dung(r, 'không thấy dạng ' + ten); return r.id }
const TX_CT = T('Tìm thành phần chưa biết của phép cộng'), TX_NC = T('Tìm thành phần chưa biết của phép nhân'), TX_BT = T('Tìm x khi vế còn lại'), TX_PS = T('Tìm thành phần chưa biết của phép tính (tìm x) — phân số')

// dòng "Khác" viết tay cho dạng mới (ngoài luật cụm tách)
const KHAC = {
  [TX_CT]: `phép nhân / chia ⇒ ${ma(TX_NC)} · vế còn lại còn phép tính ⇒ ${ma(TX_BT)} · phân số ⇒ ${ma(TX_PS)} · ô trống chỉ là MỘT CHỮ SỐ ⇒ ${ma(T('Điền chữ số còn thiếu'))}.`,
  [TX_NC]: `vế còn lại còn phép tính ⇒ ${ma(TX_BT)} · phép cộng / trừ ⇒ ${ma(TX_CT)} · nhân, chia với 10; 100; 0,1… dạng tính nhẩm có ô trống vẫn ở đây.`,
  [TX_BT]: `vế còn lại chỉ là một số ⇒ ${ma(TX_CT)} / ${ma(TX_NC)}.`,
  [TX_PS]: `không có chỗ trống / chữ x, chỉ tính ⇒ ${ma('NDB02085')} / ${ma('NDB02086')} · số thập phân ⇒ ${ma(TX_CT)}, ${ma(TX_NC)}, ${ma(TX_BT)} · nhãn người T105000000208 (ô trống phân số → ${ma('NDB02085')}) gán trước khi có dạng này.`,
  [T('Tính thuận tiện chỉ có phép nhân số tự nhiên')]: `có tổng / hiệu các tích chung thừa số ⇒ ${ma('NDB02079')} · chỉ cộng, trừ ⇒ ${ma('NDB02078')}.`,
  [QH]: `có bối cảnh thực tế (mua bán, đo lường) ⇒ ${ma('NDB02115')} và các dạng tách của nó · "viết nhầm dấu phẩy" rồi tìm số ⇒ ${ma('NDB02115')} (nhãn người T1050000001949).`,
  [T('Điền chữ số còn thiếu')]: `ô trống là CẢ MỘT SỐ (tìm thành phần chưa biết) ⇒ ${ma(TX_CT)} / ${ma(TX_NC)}.`,
  [T('Tìm số thập phân thoả điều kiện về chữ số')]: `cho sẵn THẺ chữ số để lập số ⇒ ${ma('NDB02105')}.`,
  [T('Lập hỗn số lớn nhất')]: `lập số thập phân ⇒ ${ma('NDB02105')} · lập số tự nhiên ⇒ ${ma('NDB02074')}.`,
  [T('Dãy số thập phân')]: `sắp xếp dãy số cho sẵn ⇒ ${ma('NDB02101')} · điền số ở vạch tia số ⇒ ${ma('NDB02097')}.`,
  [T('So sánh hai tích không tính trực tiếp')]: `tính ra kết quả rồi mới so sánh ⇒ ${ma('NDB02073')} / ${ma('NDB02077')}.`,
  [T('So sánh tổng dãy phân số')]: `chỉ tính tổng dãy bằng tách hiệu, không so sánh ⇒ ${ma('NDB02087')}.`,
  [T('Chu vi hình tam giác')]: `hỏi diện tích ⇒ ${ma('NDB02147')} và các dạng tách của nó.`,
}
// dòng thêm vào dạng CŨ (không thuộc 18 dạng cha) vì đã có dạng mới nhận phần việc của nó
const THEM_CU = {
  NDB02085: `  - Khác (15/12): có chỗ trống / chữ x phải TÌM trong phép tính phân số ⇒ ${ma(TX_PS)} (dạng mới; nhãn người T105000000208 gán trước khi có dạng này).`,
  NDB02086: `  - Khác (15/12): tìm thành phần chưa biết với phân số, kể cả qua ≥2 phép ⇒ ${ma(TX_PS)} (dạng mới).`,
  NDB02105: `  - Khác (15/12): không cho thẻ chữ số, chỉ nêu điều kiện ("số thập phân lớn nhất bé hơn 10 có hai chữ số thập phân") ⇒ ${ma(T('Tìm số thập phân thoả điều kiện về chữ số'))} (dạng mới).`,
  NDB02079: `  - Khác (15/12): CHỈ có phép nhân, ghép thừa số ra số tròn ($32\\times125\\times25$) ⇒ ${ma(T('Tính thuận tiện chỉ có phép nhân số tự nhiên'))} (dạng mới).`,
}
// sửa chữ đúng một chỗ trong từng sổ: [tệp, chuỗi cũ (phải có đúng 1 lần), chuỗi mới]
const SUA = [
  ['NCD00228', '- **Tìm thành phần chưa biết** (tìm $x$, điền số vào ô trống trong phép tính) ⇒ dạng của phép tính đó theo loại số và số phép. (đề xuất, C#12)',
    `- **Tìm thành phần chưa biết** (tìm $x$, điền số vào ô trống trong phép tính): từ 15/12 đã có dạng riêng — số thập phân ⇒ ${ma(TX_CT)} (cộng, trừ) · ${ma(TX_NC)} (nhân, chia) · ${ma(TX_BT)} (vế còn lại là biểu thức); phân số ⇒ ${ma(TX_PS)}. Số tự nhiên, hỗn số (chưa có dạng tìm x) ⇒ dạng của phép tính đó theo số phép. (đề xuất, C#12)`],
  ['NCD00228', '| 12 | Tìm thành phần chưa biết ($x$, ô trống) | trống vs dạng phép tính | ⇒ dạng của phép tính đó',
    `| 12 | Tìm thành phần chưa biết ($x$, ô trống) | trống vs dạng phép tính | [15/12: phân số và số thập phân ĐÃ CÓ dạng tìm x riêng ${ma(TX_PS)}, ${ma(TX_CT)}–${ma(TX_BT)}; luật dưới đây chỉ còn áp cho số tự nhiên, hỗn số] ⇒ dạng của phép tính đó`],
  ['NCD00228', '| Tìm thành phần chưa biết (tìm $x$) với phân số, số thập phân | "Tìm $x$", ô trống / "……" đứng trong phép tính có kết quả cho sẵn; giải bằng phép tính ngược | T105000000211, 460, 503, 832, 847 | `NDB02085` / `NDB02086` / `NDB02107` (tạm theo C#12) |\n',
    `\n(15/12: kiểu "tìm thành phần chưa biết với phân số, số thập phân" từng ghi ở đây ĐÃ CÓ dạng — ${ma(TX_PS)}, ${ma(TX_CT)}, ${ma(TX_NC)}, ${ma(TX_BT)}; không còn là "thiếu dạng".)\n`],
]
const LUAT_CUM = `**Dạng tách (15/12).** Dạng có dòng "Khác (tách 15/12)" là dạng CŨ đã được tách nhỏ theo kỹ năng. Câu thuộc dạng cũ ⇒ xếp vào MỘT dạng tách của nó. Trong cùng một cụm tách, xét theo thứ tự ghi ở dòng "Khác (cụm tách)" của từng dạng — dạng đặc thù trước, dạng chung sau — **không áp "dạng sau thắng"**. Chỉ để ở dạng cũ khi câu không khớp dạng tách nào (nêu rõ trong \`ly_do\`). Ranh giới của dạng cũ với các dạng KHÁC (dòng "Khác" của nó, mục A, mục C) áp y nguyên cho mọi dạng tách của nó — luật mục C chưa chốt mà phải dùng tới thì vẫn là \`vua\`.`

const bo = (s) => s.replace(/\s+/g, ' ').trim()
for (const cd of ['NCD00228', 'NCD00232', 'NCD00235']) {
  const nguon = fs.readFileSync(path.join(goc, '_nguon', cd + '.md'), 'utf8')
  // _nguon: thứ tự dạng + nhóm + mô tả + đề của ví dụ
  const N = []; let nhom = ''
  for (const kh of nguon.split(/\n(?=## |### )/)) {
    const h2 = kh.match(/^## ([^\n]*)/); if (h2) { nhom = h2[1].replace(/ \[chuyên đề:[\s\S]*$/, '').replace(/ — [\s\S]*$/, '').trim(); continue }
    const h3 = kh.match(/^### (NDB\d+) · ([^\n]*)/); if (!h3) continue
    N.push({ id: h3[1], ten: h3[2].trim(), nhom, mo: kh.match(/^- Mô tả: (.*)$/m)?.[1] ?? '', vd: kh.match(/^- Ví dụ: ##VD (.*?)\s+Bài giải:/m)?.[1] ?? '', thieu: /^- ⚠/m.test(kh) })
  }
  const f = path.join(goc, cd + '.md')
  let so = fs.readFileSync(f, 'utf8')
  dung(!so.includes('\r'), cd + ': sổ có CRLF')
  dung(![...moi.keys()].some((id) => so.includes(`**${id}**`)), cd + ': sổ đã có dạng mới — đã cập nhật rồi')
  for (const [t, cu, mm] of SUA) if (t === cd) { dung(so.split(cu).length === 2, `${cd}: không thấy đúng một chỗ "${cu.slice(0, 50)}…"`); so = so.replace(cu, () => mm) }
  const L = so.split('\n')
  const iB = L.findIndex((l) => l.startsWith('## B.')), iC = L.findIndex((l) => l.startsWith('## C.'))
  dung(iB > 0 && iC > iB, cd + ': không thấy mục B / C')
  // khối của từng dạng trong mục B: từ dòng "- **NDB" tới trước dòng "- **NDB" / "### " / dòng trống kế tiếp
  const cuoiKhoi = (i) => { let j = i + 1; while (j < iC && L[j].startsWith('  ')) j++; return j }   // chỉ số dòng NGAY SAU khối
  const viTri = new Map(); for (let i = iB; i < iC; i++) { const m = L[i].match(/^- \*\*(NDB\d+)\*\*/); if (m) viTri.set(m[1], i) }
  // chèn (xử từ cuối lên để chỉ số không trượt): gom việc chèn theo dòng
  const chen = new Map()   // chỉ số dòng → [dòng chèn TRƯỚC dòng đó]
  const them = (i, ds) => chen.set(i, [...(chen.get(i) ?? []), ...ds])
  let truoc = null, mocChen = null   // mocChen = chỉ số dòng ngay sau khối của dạng CŨ gần nhất (mọi dạng mới liền sau nó chèn vào đây, đúng thứ tự)
  let nMoi = 0
  for (const d of N) {
    if (viTri.has(d.id)) { truoc = d; mocChen = cuoiKhoi(viTri.get(d.id)); continue }
    const r = moi.get(d.id); dung(r, `${cd}: ${d.id} không có trong sổ cũng không có trong ban-do-ids`)
    dung(!d.thieu, `${cd}: ${d.id} còn cờ ⚠ ở _nguon — điền ví dụ / lý thuyết trước`); dung(d.mo && d.vd, `${cd}: ${d.id} thiếu mô tả / ví dụ ở _nguon`)
    const ds = []
    if (truoc.nhom !== d.nhom) ds.push('', `### ${d.nhom}`)
    ds.push(`- **${d.id}** · ${d.ten}`, `  - Nhận: ${bo(d.mo.replace(/ Tách từ dạng NDB\d+ «[^»]*»\.$/, ''))}${r.tach_tu ? ` (tách từ ${ma(r.tach_tu)})` : ' (dạng mới 15/12)'}`)
    if (r.tach_tu || d.id === QH) {
      const c = cum.get(r.tach_tu ?? 'NDB02115'), i = c.indexOf(d.id)
      if (i > 0) ds.push(`  - Khác (cụm tách ${ma(r.tach_tu ?? 'NDB02115')}): câu khớp cả ${c.slice(0, i).map(ma).join(', ')} ⇒ xếp vào dạng đó (đứng trước trong cụm).`)
    }
    if (KHAC[d.id]) ds.push(`  - Khác: ${KHAC[d.id]}`)
    ds.push(`  - Mẫu: ${bo(d.vd)}`)
    them(mocChen, ds); truoc = d; nMoi++
  }
  // dạng cha: dòng "Khác (tách 15/12)"
  for (const [cha, c] of cum) if (viTri.has(cha)) them(cuoiKhoi(viTri.get(cha)), [`  - Khác (tách 15/12): đã tách thành ${c.map(ma).join(' · ')} (thứ tự ưu tiên) — câu khớp dạng tách nào thì xếp vào dạng tách đó; chỉ giữ ở dạng này khi không khớp dạng tách nào.`])
  for (const [id, dong] of Object.entries(THEM_CU)) if (viTri.has(id)) them(cuoiKhoi(viTri.get(id)), [dong])
  // dạng cha / dạng cũ: dòng thêm phải nằm TRƯỚC các khối dạng mới chèn cùng vị trí ⇒ xếp lại: dòng bắt đầu bằng "  " lên đầu
  const ra = []
  for (let i = 0; i < L.length; i++) {
    if (chen.has(i)) { const ds = chen.get(i); ra.push(...ds.filter((x) => x.startsWith('  - Khác (tách') || x.startsWith('  - Khác (15/12)')), ...ds.filter((x) => !(x.startsWith('  - Khác (tách') || x.startsWith('  - Khác (15/12)')))) }
    ra.push(L[i])
  }
  so = ra.join('\n')
  // đầu sổ + dòng thứ tự + luật cụm tách
  so = so.replace(/^> Vân tay bản đồ: [0-9a-f]{12} · viết 11\/12 · /m, `> Vân tay bản đồ: ${VT[cd]} · viết 11/12, cập nhật 15/12 (thêm ${nMoi} dạng tách / dạng mới) · `)
  dung(so.includes(`Vân tay bản đồ: ${VT[cd]}`), cd + ': không sửa được dòng vân tay')
  const thuTu = `Thứ tự bản đồ (dạng sau thắng): ${N.map((d) => d.id.slice(3)).join(' · ')}.`
  dung(/^Thứ tự bản đồ \(dạng sau thắng\): [^\n]*$/m.test(so), cd + ': không thấy dòng thứ tự')
  so = so.replace(/^Thứ tự bản đồ \(dạng sau thắng\): [^\n]*$/m, () => `${thuTu}\n\n${LUAT_CUM}`)
  fs.writeFileSync(f, so)
  console.log(`✔ ${cd}: +${nMoi} dạng · sổ ${(Buffer.byteLength(so) / 1024).toFixed(1)} KB`)
}
