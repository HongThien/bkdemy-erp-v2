// DỰNG trang đề xuất phân dạng kì 1 lớp 5 từ cau.json + ban-do.json (chup.mjs). Không đọc / ghi DB.
//   node kho-rules/dai/lo/k5-ck1-phan-dang/dung.mjs   ⇒ kho-rules/dai/k5-ck1-phan-dang-de-xuat.html
// Số câu của từng dạng TÁCH là máy đếm theo khuôn chữ của đề (luật ở bảng TACH dưới) — xấp xỉ, để người duyệt thấy cỡ; câu không khớp luật nào rơi vào dòng "chưa xếp".
import fs from 'node:fs'
const dir = new URL('./', import.meta.url)
const { chup_luc, de: DE, cau: CAU } = JSON.parse(fs.readFileSync(new URL('cau.json', dir), 'utf8'))
const BD = JSON.parse(fs.readFileSync(new URL('ban-do.json', dir), 'utf8'))
const tenDang = new Map(BD.map((r) => [r.dang_id, r.dang]))

// ───────── tiện ích chữ
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const gon = (s) => String(s ?? '')   // đề LaTeX → chữ đọc được trên trang (không render công thức)
  .replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/\\times/g, '×').replace(/\\ldots|\\dots/g, '…').replace(/\\left|\\right|\\,|\\;|\\!/g, '')
  .replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\\ /g, ' ').replace(/~/g, ' ').replace(/\^\{?2\}?/g, '²').replace(/\^\{?3\}?/g, '³').replace(/\$/g, '').replace(/\\%/g, '%').replace(/\s+/g, ' ').trim()
const khuon = (s) => String(s ?? '')
  .replace(/\$([^$]*)\$/g, (m, x) => ' ' + x.replace(/\\dfrac\{[^}]*\}\{[^}]*\}/g, 'PS').replace(/\d+,\d+/g, 'TP').replace(/\d+/g, 'N').replace(/\\times/g, '×').replace(/\\ |\\,|~|\\text|\{|\}|\\left|\\right/g, '').replace(/\s+/g, '') + ' ')
  .replace(/\d+,\d+/g, 'TP').replace(/\d+/g, 'N').replace(/\s+/g, ' ').trim()
for (const c of CAU) { c.dang = c.dang_id ?? c.dx ?? null; c.k = khuon(c.noi_dung); c.t = gon(c.noi_dung) }
const bt = (c) => (c.k.match(/[NTPS()]+(?:[×:+\-][NTPS()]+)+/g) ?? []).sort((a, b) => b.length - a.length)[0] ?? ''
const vd = (c, n = 115) => c ? `${esc(c.t.slice(0, n))}${c.t.length > n ? '…' : ''}${c.co_hinh ? ' [có hình]' : ''} <code>${c.ma_cau}</code>` : ''
const cuaDang = (id) => CAU.filter((c) => c.dang === id)

// ───────── luật TÁCH: [mã dạng bản đồ, [[tên dạng tách, mô tả nhận biết, (c) => khớp], …]] — xét từ trên xuống, khớp dòng đầu tiên
const k = (re) => (c) => re.test(c.k), t = (re) => (c) => re.test(c.t), con = () => true
const TACH = [
  ['NDB02107', [
    ['Cộng hai số thập phân', 'Đề ghi "Đặt tính rồi tính" + phép CỘNG hai số thập phân (có thể khác số chữ số phần thập phân).', k(/Đặt tính rồi tính[:.]? TP\+TP/)],
    ['Trừ hai số thập phân', 'Đề ghi "Đặt tính rồi tính" + phép TRỪ hai số thập phân.', k(/Đặt tính rồi tính[:.]? TP-TP/)],
    ['Số tự nhiên trừ số thập phân', 'Số bị trừ là số tự nhiên, số trừ là số thập phân (phải viết thêm ",0…" rồi mới trừ).', k(/Đặt tính rồi tính[:.]? N-TP/)],
    ['Chọn / so kết quả phép cộng, trừ số thập phân (trắc nghiệm)', 'Không yêu cầu đặt tính: chọn phép tính có kết quả lớn nhất, cặp số có hiệu cho trước…', (c) => c.loai_cau === 'trac_nghiem'],
  ]],
  ['NDB02108', [
    ['Nhân số thập phân với số thập phân', '"Đặt tính rồi tính" + tích hai số thập phân (đếm chữ số phần thập phân để đặt dấu phẩy).', k(/TP×TP ?$/)],
    ['Nhân số thập phân với số tự nhiên', 'Một thừa số là số tự nhiên.', k(/TP×N ?$|N×TP ?$/)],
    ['Suy kết quả từ một phép nhân đã biết / chọn tích đúng', 'Cho sẵn một tích, hỏi tích khác chỉ khác vị trí dấu phẩy; hoặc trắc nghiệm chọn tích.', con],
  ]],
  ['NDB02109', [
    ['Tìm thành phần chưa biết của phép nhân, phép chia số thập phân', 'Đề có chỗ trống hoặc chữ x trong phép nhân / chia: "x × 2,5 = 7,5", "12,6 : … = 3".', k(/x|…|\\ldots/)],
    ['Chia số thập phân cho số thập phân', '"Đặt tính rồi tính" + số chia là số thập phân (phải chuyển dấu phẩy ở cả hai số).', k(/TP:TP/)],
    ['Chia số thập phân cho số tự nhiên', 'Số chia là số tự nhiên.', k(/TP:N/)],
    ['Chia số tự nhiên cho số tự nhiên, thương là số thập phân', 'Hai số tự nhiên chia không hết, phải thêm dấu phẩy vào thương.', k(/N:N/)],
  ]],
  ['NDB02110', [
    ['Tìm x khi vế còn lại là một biểu thức', '"Tìm x" mà vế phải còn phép tính: phải tính vế phải trước rồi mới tìm x.', t(/Tìm x|Tìm y|chưa biết|[\d,] ?[+\-×:] ?… ?=|… ?[+\-×:] ?[\d,]+ ?=/)],
    ['So sánh giá trị hai biểu thức số thập phân (điền >, <, =)', 'Mỗi ý có hai vế, ít nhất một vế là phép tính.', t(/dấu|>|</)],
    ['Biểu thức số thập phân có dấu ngoặc', 'Có ngoặc đơn: tính trong ngoặc trước.', k(/\(/)],
    ['Biểu thức số thập phân không có ngoặc', 'Cộng trừ lẫn nhân chia, không ngoặc: nhân chia trước, cộng trừ sau.', con],
  ]],
  ['NDB02111', [
    ['Đặt thừa số chung (nhân một số với một tổng / hiệu)', 'Các số hạng là tích (hoặc thương) có chung một số: a × b + a × c; a : 0,5 + a : 0,25.', (c) => /[×:]/.test(bt(c)) && /[+\-]/.test(bt(c))],
    ['Nhóm thừa số để được số tròn', 'Chỉ có phép nhân: 0,25 × 4; 0,125 × 8; 2,5 × 4.', (c) => /×/.test(bt(c))],
    ['Nhóm số hạng để được số tròn', 'Chỉ có cộng / trừ: ghép các số có tổng tròn.', con],
  ]],
  ['NDB02115', [
    ['Quan hệ giữa thành phần và kết quả phép tính (→ dạng mới, mục 3)', 'Không có bối cảnh thực tế: "gấp thừa số thứ nhất lên 5 lần… tích mới là", "tổng mới là".', t(/thừa số|số hạng|số bị trừ|số trừ|tổng mới|tích mới|hiệu mới/)],
    ['Rút về đơn vị với số thập phân', 'Có "cứ … thì …", "như nhau", "như thế", "cùng loại": tìm giá trị một phần rồi nhân lên.', t(/[Cc]ứ |như nhau|như thế|như vậy|cùng loại/)],
    ['Phép chia có dư trong thực tế', 'Hỏi "nhiều nhất bao nhiêu", "ít nhất bao nhiêu": chia rồi lấy phần nguyên / thêm một.', t(/nhiều nhất|ít nhất/)],
    ['Trung bình với số thập phân', 'Có chữ "trung bình".', t(/trung bình/)],
    ['Tính tiền (giá × số lượng, tổng tiền, tiền thừa)', 'Có đơn vị "đồng".', t(/\d ?đồng|tiền/)],
    ['Chu vi, diện tích hình chữ nhật với số đo thập phân', 'Bối cảnh mảnh đất / tấm bìa hình chữ nhật, số đo là số thập phân.', t(/hình chữ nhật|hình vuông|chu vi|diện tích/)],
    ['Bài hai bước cộng, trừ (nhiều hơn, ít hơn, còn lại, tất cả)', 'Hai đại lượng hơn kém nhau, hỏi tổng / phần còn lại.', t(/nhiều hơn|ít hơn|còn lại|tất cả|cả hai|nặng hơn|dài hơn/)],
    ['Bài một phép nhân / một phép chia (mỗi … có …, chia đều)', 'Một bước: mỗi phần bao nhiêu, có mấy phần.', t(/[Mm]ỗi|chia đều|rót đều|đong/)],
  ]],
  ['NDB02149', [
    ['Bài thực tế hình thang nhiều bước (diện tích rồi sản lượng / phần diện tích / tiền)', 'Sau khi có diện tích còn hỏi thu hoạch, phần đất trồng, tiền.', t(/thu hoạch|[Nn]gười ta|tiền|trồng|lối đi/)],
    ['Diện tích hình thang đọc số đo từ hình vẽ', 'Đề chỉ ghi "như hình vẽ": phải tự nhận ra hai đáy và chiều cao trên hình.', (c) => c.co_hinh && !/đáy lớn \d|đáy bé \d|hai đáy/.test(c.t)],
    ['Diện tích hình thang khi đáy / chiều cao cho gián tiếp', 'Một kích thước cho qua kích thước khác: "đáy bé bằng 2/3 đáy lớn", "kém đáy lớn 4 m", "trung bình cộng hai đáy".', t(/bằng \d+\/\d+|kém đáy|ngắn hơn|dài hơn|[Hh]ơn trung bình|trung bình cộng|chiều cao bằng|gấp/)],
    ['Diện tích hình thang khi cho đủ hai đáy và chiều cao', 'Thay thẳng vào quy tắc (đáy lớn + đáy bé) × chiều cao : 2.', con],
  ]],
  ['NDB02151', [
    ['Bánh xe lăn n vòng (quãng đường = chu vi × số vòng)', 'Có "bánh xe", "lăn", "vòng".', t(/vòng/)],
    ['Nửa hình tròn, hình tạo từ hình tròn', 'Có "nửa hình tròn": chu vi phải cộng thêm đường kính.', t(/nửa/)],
    ['Bài thực tế hình tròn có bước sau', 'Sau chu vi / diện tích còn hỏi số cây, số cá, tiền.', t(/[Nn]gười ta|[Cc]ứ \d|tiền|Hỏi cần/)],
    ['Tính cả chu vi và diện tích hình tròn', 'Một câu hỏi cả hai đại lượng (thường là bảng điền).', (c) => /[Cc]hu vi/.test(c.t) && /[Dd]iện tích/.test(c.t)],
    ['Chu vi hình tròn', 'Cho bán kính hoặc đường kính, hỏi chu vi.', t(/[Cc]hu vi/)],
    ['Diện tích hình tròn', 'Cho bán kính hoặc đường kính, hỏi diện tích.', t(/[Dd]iện tích/)],
  ]],
  ['NDB02147', [
    ['Tam giác nằm trong hình khác (phải tự tìm đáy và chiều cao)', 'Tam giác là một phần của hình thang / hình chữ nhật trong hình vẽ.', t(/hình thang|hình chữ nhật/)],
    ['Diện tích tam giác vuông', 'Hai cạnh góc vuông là đáy và chiều cao.', t(/tam giác vuông/)],
    ['Bài thực tế tam giác có bước sau', 'Sau diện tích còn hỏi phần đất / tiền.', t(/[Nn]gười ta|tiền|\d ?đồng|bằng nhau/)],
    ['Diện tích tam giác — đáy và chiều cao khác đơn vị', 'Đáy cm, chiều cao mm; hoặc đề bắt trả lời theo đơn vị khác.', (c) => /cm.*mm|mm.*cm|dm.*cm|đề-xi-mét|theo đơn vị/.test(c.t)],
    ['Diện tích tam giác khi cho đáy và chiều cao', 'Thay thẳng vào quy tắc đáy × chiều cao : 2.', con],
  ]],
  ['NDB02146', [
    ['Đếm số hình tam giác trong hình', '"Trong hình có bao nhiêu hình tam giác?"', t(/bao nhiêu hình/)],
    ['Xác định / vẽ đường cao của tam giác', 'Hỏi đường cao ứng với một đáy, hoặc yêu cầu vẽ.', t(/[Đđ]ường cao/)],
    ['Nhận diện loại tam giác (vuông, nhọn, tù, đều)', '"Hình nào là tam giác vuông / tù / đều?"', con],
  ]],
  ['NDB02148', [
    ['Đếm số hình thang trong hình', '"Trong hình có bao nhiêu hình thang?"', t(/bao nhiêu hình/)],
    ['Xác định chiều cao hình thang', 'Hỏi đoạn nào là chiều cao (kể cả hình thang vuông).', t(/[Cc]hiều cao/)],
    ['Nhận diện hình thang', '"Hình nào là hình thang?"', con],
  ]],
  ['NDB02152', [
    ['Diện tích phần còn lại sau khi cắt / khoét', 'Hình lớn trừ hình nhỏ bên trong: sân có bồn hoa, bìa bị cắt góc, bồn cỏ có bể nước.', t(/cắt|còn lại|[Ởở] giữa|[Cc]hính giữa|đào|bồn hoa|bể nước/)],
    ['Diện tích hình ghép từ các hình cơ bản', 'Cộng diện tích: chữ nhật + tam giác, vuông + nửa hình tròn.', con],
  ]],
  ['NDB02102', [
    ['Đúng / Sai · so sánh các số đo đại lượng', 'Nhiều ý, mỗi ý một đẳng thức / bất đẳng thức giữa hai số đo.', t(/Đúng ghi|dấu|>|</)],
    ['Tính với số đo đại lượng rồi viết dưới dạng số thập phân', '"Tính: 3 tấn 50 kg + 2,5 tấn = … tấn".', t(/Tính:/)],
    ['Số đo hai đơn vị → số thập phân một đơn vị', '"5 tấn 25 kg = … tấn", "12 m 6 cm = … m".', k(/N ?(tấn|tạ|yến|kg|km|m|dm|cm|l) ?N ?(kg|g|m|dm|cm|mm|ml|yến|tạ)/)],
    ['Số đo thập phân → đơn vị khác (một đơn vị)', '"2,5 km = … m", "350 g = … kg".', con],
  ]],
  ['NDB02141', [
    ['Đúng / Sai · so sánh · nối các số đo diện tích', 'Nhiều ý, hoặc nối cột A với cột B.', t(/Đúng ghi|dấu|Nối/)],
    ['Tính với số đo diện tích', '"Tính: 2,5 km² + 30 ha = … km²".', t(/Tính:/)],
    ['Chọn đơn vị đo diện tích phù hợp', '"Diện tích một xã khoảng 12 … — đơn vị thích hợp là".', t(/[Đđ]ơn vị đo thích hợp|đơn vị nào/)],
    ['Số đo hai đơn vị (km² ha · ha m²) → một đơn vị', '"3 km² 25 ha = … ha".', k(/km\^N ?N ?ha|ha ?N ?m\^N/)],
    ['Đổi km² ↔ ha ↔ m² (một đơn vị)', '"5 km² = … ha", "4,5 ha = … m²".', con],
  ]],
  ['NDB02104', [
    ['Làm tròn kết quả của một phép tính', 'Phải tính (tổng, thương) rồi mới làm tròn.', t(/[Tt]ổng|phép tính|kết quả/)],
    ['Làm tròn số thập phân đến số tự nhiên gần nhất', 'Có "số tự nhiên gần nhất".', t(/số tự nhiên/)],
    ['Làm tròn số thập phân đến hàng phần mười / phần trăm / phần nghìn', 'Nêu rõ hàng cần làm tròn.', con],
  ]],
  ['NDB02106', [
    ['So sánh giá trị của hai chữ số trong một số thập phân', '"Giá trị chữ số 5 này gấp giá trị chữ số 5 kia bao nhiêu lần".', t(/gấp/)],
    ['Giá trị của một chữ số trong số thập phân', '"Chữ số 8 trong số 5,148 có giá trị là".', t(/giá trị/)],
    ['Chữ số thuộc hàng nào · phần nguyên, phần thập phân', '"Chữ số 7 thuộc hàng", "phần nguyên của số … là".', con],
  ]],
  ['NDB02100', [
    ['Viết số thập phân từ cấu tạo hàng', '"Số gồm 2 trăm, 2 đơn vị, 3 phần mười, 3 phần nghìn viết là".', t(/gồm/)],
    ['Đọc số thập phân', '"Số 12,045 đọc là".', t(/đọc là|Đọc/)],
    ['Viết số thập phân từ cách đọc', '"Mười bảy phẩy bốn mươi hai viết là".', con],
  ]],
  ['NDB02099', [
    ['Tìm số lớn nhất / bé nhất trong một nhóm số', 'Cho 4–5 số (có thể lẫn phân số), hỏi số lớn nhất / bé nhất.', t(/lớn nhất|bé nhất|nhỏ nhất/)],
    ['Tìm chữ số / số tự nhiên thoả mãn một so sánh', '"Tìm chữ số x biết 35,8x5 > 35,889", "tìm hai số tự nhiên liên tiếp m < 4,7 < n".', t(/Tìm|bao nhiêu số/)],
    ['Điền dấu >, <, = giữa hai số thập phân', 'So sánh trực tiếp hai số.', con],
  ]],
]

// ───────── đếm
const dem = (L) => ({ tong: L.length, gan: L.filter((c) => c.dang_id).length, chac: L.filter((c) => !c.dang_id && c.dx_chac === 'cao').length, vua: L.filter((c) => !c.dang_id && c.dx && c.dx_chac !== 'cao').length })
const tachRa = TACH.map(([id, luat]) => {
  const L = cuaDang(id), nhom = luat.map(([ten, mo]) => ({ ten, mo, cau: [] })), le = []
  for (const c of L) { const i = luat.findIndex(([, , f]) => f(c)); if (i < 0) le.push(c); else nhom[i].cau.push(c) }
  return { id, ten: tenDang.get(id), tong: L.length, nhom, le }
})
const daTach = new Set(TACH.map(([id]) => id))
const coDang = CAU.filter((c) => c.dang), thieu = CAU.filter((c) => !c.dang)
const tt = { lg: CAU.filter((c) => c.co_lg).length, duyet: CAU.filter((c) => c.da_duyet).length, ...dem(coDang), trung: thieu.filter((c) => c.trung_da_co).length, trong: thieu.filter((c) => !c.trung_da_co).length }
const theoNguon = [...new Set(DE.map((d) => d.nguon))].map((n) => ({ n, de: DE.filter((d) => d.nguon === n).length, cau: CAU.filter((c) => c.nguon === n).length, duyet: CAU.filter((c) => c.nguon === n && c.da_duyet).length }))

// ───────── dạng mới đề xuất (kiểu bài chưa có dạng) — viết tay từ 14 câu để trống + câu lạc trong dạng rộng; mã câu là câu chứng
const timX = CAU.filter((c) => !/^NDB0211[34]$/.test(c.dang ?? '') && !/^(Tính|So sánh)|dấu|Đúng ghi/.test(c.t)
  && (/Tìm x|Tìm y|thành phần chưa biết/.test(c.t) || /[\d,] ?[+\-×:] ?(…|\?\/\?) ?[=)]|(…|\?\/\?|\.{4,}) ?[+\-×:] ?[\d,]+ ?=|[+] ?\.{4,}\/\.{4,} ?=/.test(c.t) || /x[×:+\-]/.test(c.k)))
const timXTheoDang = {}; for (const c of timX) { const key = c.dang ? `${c.dang} ${tenDang.get(c.dang)}` : 'chưa có dạng'; timXTheoDang[key] = (timXTheoDang[key] ?? 0) + 1 }
const C = (ma) => CAU.find((c) => c.ma_cau === ma)
const MOI = [
  ['Tìm thành phần chưa biết của phép tính (tìm x) — phân số', 'Đề có chỗ trống hoặc chữ x trong phép tính PHÂN SỐ: "8/9 + … = 47/36". Giải bằng quy tắc tìm số hạng / thừa số / số bị chia.', 'Phân số › Các phép toán với phân số', ['T105000000460', 'T105000000503'], 'Bản đồ chưa có dạng tìm x nào cho phân số.'],
  ['Tìm thành phần chưa biết của phép tính (tìm x) — số thập phân', 'Như trên nhưng với số thập phân: "x × 2,5 = 7,5", "… + 3,6 = 9,4", "x : 0,5 = 6,2 × 3".', 'Số thập phân › (nhóm mới) Tìm thành phần chưa biết', timX.filter((c) => c.dang && /^NDB021(07|08|09|10)$/.test(c.dang)).slice(0, 4).map((c) => c.ma_cau), `Hiện ${timX.length} câu tìm x của 67 đề đang nằm rải ở: ${Object.entries(timXTheoDang).map(([a, b]) => `${a} (${b})`).join(' · ')}.`],
  ['Tính thuận tiện chỉ có phép nhân số tự nhiên (ghép thừa số tròn)', '"32 × 125 × 25": tách một thừa số rồi ghép 8 × 125, 4 × 25.', 'Số tự nhiên › Các phép tính với số tự nhiên', ['T1050000002596'], '1 câu. Gần nhất là NDB02079 (tổng tích, hiệu tích) — gộp vào đó nếu không muốn thêm dạng.'],
  ['Quan hệ giữa thành phần và kết quả phép tính', 'Hỏi kết quả đổi thế nào khi thay đổi thành phần: "tăng số bị trừ 2,3 và giảm số trừ 1,2 thì hiệu mới là"; "tổng của số bị trừ, số trừ và hiệu là 65,4".', 'Số thập phân › Bài toán về cộng trừ số thập phân', ['T1050000002750', 'T1050000002684', ...CAU.filter((c) => c.dang === 'NDB02115' && /thừa số|số hạng|tổng mới|tích mới|hiệu mới/.test(c.t)).map((c) => c.ma_cau)], 'Hiện các câu này phải xếp tạm vào NDB02115 (lời văn số thập phân) dù không có lời văn thực tế.'],
  ['Tìm số thập phân thoả điều kiện về chữ số', '"Số thập phân lớn nhất bé hơn 10 có hai chữ số ở phần thập phân". Cùng họ với NDB02105 (lập số thập phân từ các chữ số đã cho).', 'Số thập phân › Tính chất của số thập phân', ['T1050000002140'], '1 câu — đề nghị NỚI mô tả NDB02105 để nhận cả kiểu này thay vì thêm dạng.'],
  ['Lập hỗn số lớn nhất / bé nhất từ các thẻ số', '"Cho bốn thẻ 5, 3, 8, 4. Hỗn số lớn nhất có phần phân số nhỏ hơn 1 lập từ cả bốn thẻ".', 'Hỗn số › Tính chất của hỗn số', ['T1050000002094'], '1 câu.'],
  ['Dãy số thập phân: tìm quy luật, tính tổng dãy cách đều', '"0,25; 0,5; 1; 2; 4; … số tiếp theo là"; "0,1 + 0,2 + … + 0,19".', 'Số thập phân › (nhóm mới) Nâng cao — dãy số', ['T1050000002095', 'T1050000002093'], '2 câu, đều là câu cuối đề ôn luyện.'],
  ['So sánh không tính trực tiếp (hai tích, tổng dãy phân số với 1)', '"So sánh A = 1995 × 1995 và B = 1994 × 1996"; "so sánh 1/9 + 1/16 + … + 1/400 với 1".', '(nhóm mới) Nâng cao — so sánh', ['T1050000002010', 'T1050000002025'], '2 câu nâng cao, hai cách làm khác nhau — tách đôi nếu muốn mỗi dạng một cách làm.'],
  ['Chu vi hình tam giác', 'Cho ba cạnh (hoặc cạnh này hơn cạnh kia), hỏi chu vi, có thể đổi đơn vị.', 'Tính diện tích các hình › Diện tích tam giác', ['T1050000001982'], '1 câu. Nhóm tam giác hiện chỉ có dạng diện tích.'],
  ['Điền chữ số còn thiếu vào phép tính số thập phân', 'Phép cộng / trừ viết theo cột có ô trống ở vài chữ số.', 'Số thập phân › Bài toán về cộng trừ số thập phân', ['T1050000002207', ...CAU.filter((c) => c.dang === 'NDB02107' && /ô trống/.test(c.t)).map((c) => c.ma_cau)], 'Câu có hình; một câu đang để ở NDB02107.'],
]
const DE_LOI = ['T1050000002011', 'T1050000002111', 'T1050000002781']

// ───────── HTML
const row = (cells, cls = '') => `<tr${cls ? ` class="${cls}"` : ''}>${cells.map((x) => `<td contenteditable>${x}</td>`).join('')}<td class="no"><button class="x" title="Gạch dòng">✕</button></td></tr>`
const table = (heads, rows) => `<table><thead><tr>${heads.map((h) => `<th contenteditable>${h}</th>`).join('')}<th class="no">✕</th></tr></thead><tbody>${rows.join('')}</tbody></table><button class="add">+ thêm dòng</button>`
const P = (s) => `<p contenteditable>${s}</p>`, LI = (s) => `<p class="li" contenteditable>• ${s}</p>`
let h = ''
const soDangTach = tachRa.reduce((s, d) => s + d.nhom.filter((n) => n.cau.length).length, 0)
h += `<h1 contenteditable>Toán 5 — kì 1: kết quả kiểm 67 đề cuối kì I ⭐ và ĐỀ XUẤT phân dạng (15/12/2026, chờ Thùy chốt)</h1>`
const idsF = new URL('ban-do-ids.json', dir), GHI_BD = fs.existsSync(idsF) ? JSON.parse(fs.readFileSync(idsF, 'utf8')) : null
const daGhi = GHI_BD ? `<b>ĐÃ GHI vào bản đồ khối 5 ngày ${new Date(GHI_BD.ghi_luc).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}</b> (Thùy: "Có, ghi bản đồ"): thêm ${Object.keys(GHI_BD.nhom_moi).length} nhóm và ${GHI_BD.dang.length} dạng (<code>${GHI_BD.dang[0].id}</code> … <code>${GHI_BD.dang[GHI_BD.dang.length - 1].id}</code>, mã từng dạng ở <code>kho-rules/dai/lo/k5-ck1-phan-dang/ban-do-ids.json</code>). ${tachRa.length} dạng cũ giữ nguyên, <b>chưa chuyển câu nào</b> sang dạng mới. Sửa tiếp trên trang này không tự đổi bản đồ.` : `Trang này <b>chưa ghi gì vào DB, chưa sửa bản đồ</b>.`
h += P(`<b>Vai trò:</b> Claude chỉ ĐỀ XUẤT; Thùy / trưởng khối 5 quyết. ${daGhi} Bấm vào chữ để sửa, ✕ để gạch dòng, cuối trang có nút tải bản đã sửa. Số liệu chụp từ kho lúc ${new Date(chup_luc).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}.`)
h += `<h2 contenteditable>1. Kết quả kiểm đề cuối kì I lớp 5</h2>`
h += LI(`<b>Phạm vi:</b> ${DE.length} đề ⭐ Standard khối 5 thuộc kì "Cuối kì I" ở Kho đề thi = <b>${CAU.length} câu</b> khác nhau.`)
h += table(['Nguồn', 'Số đề', 'Số câu', 'Câu đã duyệt vào kho'], theoNguon.map((r) => row([esc(r.n), r.de, r.cau, r.duyet])))
h += LI(`<b>Lời giải:</b> ${tt.lg} / ${CAU.length} câu đã có lời giải — <b>không còn câu nào chờ giải</b>. Lời giải viết trong lượt 11/12 (Sonnet giải, Opus giải mù rồi soát); 218 câu sách Qbooks giải từ 28/10.`)
h += LI(`<b>Phạm vi kiến thức:</b> quét cả đề lẫn lời giải của ${CAU.length} câu: không câu nào hỏi tỉ số phần trăm, vận tốc, thể tích, tỉ lệ bản đồ (kiến thức kì 2); lời giải không gọi ẩn, không lập phương trình, không dùng số âm. Chỗ lệch nhỏ: 1 lời giải viết dấu "≈" (<code>T1050000002662</code>, Đề cương Tây Mỗ số 4 Câu 8) — nên viết bằng lời "làm tròn được 100".`)
h += LI(`<b>Dạng của từng câu:</b> ${tt.gan} câu người duyệt đã chọn dạng · ${tt.chac} câu máy đề xuất chắc một dạng · ${tt.vua} câu máy phân vân (chờ người chọn) · ${tt.trung} câu trùng với câu đã có trong kho (không cần duyệt lại) · <b>${tt.trong} câu để trống</b> vì bản đồ chưa có dạng hoặc đề lỗi (mục 3). Công cụ xuất "câu chờ Claude đề xuất dạng" của khối 5 trả về <b>0 câu</b>.`)
h += LI(`<b>Đã duyệt vào kho:</b> ${tt.duyet} / ${CAU.length} câu — còn ${CAU.length - tt.duyet} câu chờ trưởng khối 5 duyệt trên màn đề.`)
h += LI(`<b>3 câu đề gốc có lỗi, người duyệt cần quyết:</b> ${DE_LOI.map((m) => { const c = C(m); return `${esc(c.de.replace(/ — Toán 5.*| Toán 5 năm học[^—]*— /, ' — '))} ${esc(c.nhan)} <code>${m}</code>` }).join(' · ')} (hai câu trắc nghiệm có hơn một phương án đúng; một đề bị cụt trang).`)

h += `<h2 contenteditable>2. Đề xuất TÁCH ${tachRa.length} dạng đang gom nhiều kỹ năng → ${soDangTach} dạng</h2>`
h += P(`Bản đồ khối 5 có 121 dạng nhưng đề cuối kì I chỉ rơi vào ${new Set(coDang.map((c) => c.dang)).size} dạng, và dồn rất lệch: riêng dạng "Cộng, trừ số thập phân" đã ${cuaDang('NDB02107').length} câu. Em yếu "số tự nhiên trừ số thập phân" và em yếu "cộng hai số thập phân" hiện bị đo chung một ô. Dưới đây mỗi dạng tách là <b>một kỹ năng nhận biết được ngay từ đề</b>. Cột "Số câu" là máy đếm theo khuôn chữ của đề trong 67 đề — xấp xỉ, để thấy cỡ. Dạng nào chị thấy nên gộp lại thì gạch dòng hoặc sửa tên.`)
for (const d of tachRa) {
  h += `<h3 contenteditable>${d.id} — ${esc(d.ten)} (${d.tong} câu)</h3>`
  const rows = d.nhom.filter((n) => n.cau.length).map((n, i) => row([i + 1, esc(n.ten), esc(n.mo), n.cau.length, vd(n.cau[0])]))
  if (d.le.length) rows.push(row(['–', '(chưa xếp được — xem từng câu)', 'Câu không khớp khuôn nào ở trên.', d.le.length, d.le.slice(0, 3).map((c) => vd(c, 70)).join('<br>')]))
  h += table(['#', 'Dạng tách đề xuất', 'Mô tả nhận biết', 'Số câu', 'Ví dụ từ đề'], rows)
}

h += `<h2 contenteditable>3. Đề xuất ${MOI.length} dạng MỚI — kiểu bài có trong đề nhưng bản đồ chưa có dạng</h2>`
h += P(`Nguồn: ${tt.trong} câu máy để trống + các câu "tìm x" đang phải xếp tạm vào dạng phép tính. Dạng chỉ có 1 câu đã ghi rõ ở cột cuối, kèm dạng gần nhất để gộp nếu chị không muốn thêm.`)
h += table(['#', 'Dạng mới đề xuất', 'Mô tả nhận biết', 'Đặt ở (chuyên đề › nhóm)', 'Câu chứng', 'Ghi chú'], MOI.map(([ten, mo, cho, ma, ghi], i) => row([i + 1, esc(ten), esc(mo), esc(cho), ma.map((m) => vd(C(m), 80)).join('<br>'), esc(ghi)])))

h += `<h2 contenteditable>4. Bản đồ khối 5 đối chiếu với đề cuối kì I — dạng nào thật sự được hỏi</h2>`
h += P(`Số câu = đã gán + đề xuất chắc + phân vân (g / c / v). Dạng 0 câu thuộc chuyên đề kì 2 (tỉ số phần trăm, tỉ lệ bản đồ, hình khối, thể tích, thời gian, chuyển động) là đúng; dạng 0 câu thuộc kì 1 thì đề không hỏi tới.`)
let cd = ''
const KI2 = /Tỉ số phần trăm|Tỉ lệ bản đồ|hình khối|Toán chuyển động|Tổng tỉ|Thống kê/
const nhomKi2 = /thể tích|thời gian|quạt|Xác suất/i
for (const cdId of [...new Set(BD.map((r) => r.chu_de_id))]) {
  const R = BD.filter((r) => r.chu_de_id === cdId)
  h += `<h3 contenteditable>${esc(R[0].chu_de)} (${cdId})</h3>`
  h += table(['Chuyên đề › nhóm', 'Dạng (mã · tên bản đồ)', 'Số câu cuối kì I', 'Nhận xét'], R.map((r) => {
    const d = dem(cuaDang(r.dang_id)), ki2 = KI2.test(r.chuyen_de) || KI2.test(r.chu_de) || nhomKi2.test(r.nhom)
    const nx = daTach.has(r.dang_id) ? 'Đề nghị tách — mục 2' : d.tong === 0 ? (ki2 ? 'Kì 2 — đề kì 1 không hỏi' : 'Kì 1 nhưng 67 đề không có câu nào') : d.vua && d.vua === d.tong ? 'Toàn bộ là đề xuất phân vân — chờ người chọn' : ''
    return row([esc(`${r.chuyen_de} › ${r.nhom}`), `<code>${r.dang_id}</code> ${esc(r.dang)}`, d.tong ? `<b>${d.tong}</b> (${d.gan} / ${d.chac} / ${d.vua})` : '0', nx], d.tong ? '' : 'mo')
  }))
}

h += `<h2 contenteditable>5. Việc đang chờ người quyết (không thuộc trang này)</h2>`
h += LI(`<b>${cuaDang('NDB02141').filter((c) => !c.dang_id && c.dx_chac !== 'cao').length} câu đổi km² · ha</b> đang phân vân giữa <code>NDB02141</code> (đúng mô tả bản đồ) và <code>NDB02143</code> (người duyệt trước nay đều chọn) — chị chốt một bên, máy chuyển cả cụm.`)
h += LI(`<b>${cuaDang('NDB02146').length + cuaDang('NDB02148').length} câu nhận diện tam giác / hình thang</b> đều là câu nhìn hình, đề không tả hình nên máy chỉ đề xuất mức phân vân.`)
h += LI(`Trang <code>kho-rules/dai/k5-so-phan-dang-duyet.html</code> (11/12): 31 ranh giới giữa các dạng + 7 kiểu bài thiếu dạng của cả khối 5 — chưa có trả lời.`)
h += LI(`${CAU.length - tt.duyet} câu chờ trưởng khối 5 duyệt trên màn đề ở Kho đề thi (lọc Cuối kì I · ⭐).`)

const KEY = 'k5-ck1-phan-dang-v1'
const css = fs.readFileSync(new URL('../../ban-do-moi-k8-hk2-de-xuat.html', dir), 'utf8').match(/<style>([\s\S]*?)<\/style>/)[1]
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Toán 5 kì 1 — kiểm đề cuối kì I + đề xuất phân dạng</title><style>${css}
tr.mo td{color:var(--mut)}td code{font-size:12px;white-space:nowrap}h3{margin-bottom:4px}</style></head>
<body><div id="doc">
${h}
</div>
<div id="bar"><button id="dl">Tải bản đã sửa (.html)</button><button class="s" id="md">Tải .md</button><button class="s" id="rs">Về bản gốc</button><span id="st">Bấm vào chữ để sửa · ✕ gạch dòng · tự lưu trong trình duyệt</span></div>
<script>
const K='${KEY}',doc=document.getElementById('doc'),st=document.getElementById('st'),orig=doc.innerHTML
try{const s=localStorage.getItem(K);if(s){doc.innerHTML=s;st.textContent='Đã khôi phục bản bạn sửa dở'}}catch(e){}
let t;const save=()=>{clearTimeout(t);t=setTimeout(()=>{try{localStorage.setItem(K,doc.innerHTML);st.textContent='Đã lưu '+new Date().toLocaleTimeString('vi-VN')}catch(e){}},400)}
doc.addEventListener('input',save)
doc.addEventListener('click',e=>{
 if(e.target.classList.contains('x')){e.target.closest('tr').classList.toggle('del');save()}
 if(e.target.classList.contains('add')){const tb=e.target.previousElementSibling.tBodies[0],n=e.target.previousElementSibling.tHead.rows[0].cells.length-1,r=tb.insertRow();for(let i=0;i<n;i++){const c=r.insertCell();c.contentEditable=true;c.textContent=i===1?'(dạng mới)':''}const c=r.insertCell();c.className='no';c.innerHTML='<button class="x" title="Gạch dòng">✕</button>';save()}})
const dl=(n,txt,ty)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:ty}));a.download=n;a.click()}
const NL=String.fromCharCode(10)
document.getElementById('dl').onclick=()=>{const c=document.documentElement.cloneNode(true);c.querySelector('#bar').remove();c.querySelector('script').remove();dl('k5-ck1-phan-dang-da-sua.html','<!doctype html>'+c.outerHTML,'text/html')}
document.getElementById('md').onclick=()=>{let m='';doc.childNodes.forEach(n=>{const T=n.tagName;if(T==='TABLE'){const rs=[...n.rows].filter(r=>!r.classList.contains('del')).map(r=>'| '+[...r.cells].filter(c=>!c.classList.contains('no')).map(c=>c.innerText.trim().split(NL).join(' ')).join(' | ')+' |');if(rs.length){m+=rs[0]+NL+'|'+rs[0].split('|').slice(1,-1).map(()=>'---').join('|')+'|'+NL+rs.slice(1).join(NL)+NL+NL}}else if(T&&T.length===2&&T[0]==='H'){m+='#'.repeat(+T[1])+' '+n.innerText.trim()+NL+NL}else if(T==='P'){m+=n.innerText.trim()+NL+NL}});dl('k5-ck1-phan-dang-da-sua.md',m,'text/markdown')}
document.getElementById('rs').onclick=()=>{if(confirm('Bỏ hết chỗ đã sửa, về bản gốc?')){doc.innerHTML=orig;try{localStorage.removeItem(K)}catch(e){}}}
</script></body></html>`
const ra = new URL('../../k5-ck1-phan-dang-de-xuat.html', dir)
fs.writeFileSync(ra, html)
// danh sách dạng tách + dạng mới đúng như trang hiện (dòng có câu) — nguồn cho ghi-ban-do.mjs
fs.writeFileSync(new URL('tach.json', dir), JSON.stringify({
  tach: tachRa.map((d) => ({ id: d.id, ten: d.ten, nhom: d.nhom.filter((n) => n.cau.length).map((n) => ({ ten: n.ten, mo: n.mo, so_cau: n.cau.length })) })),
  moi: MOI.map(([ten, mo, cho, cau, ghi]) => ({ ten, mo, cho, cau, ghi })),
}, null, 1))

// ───────── in số để điều phối soát
console.log(`✔ ${ra.pathname.slice(1)} · ${(html.length / 1024).toFixed(0)} KB`)
console.log('tình trạng:', JSON.stringify(tt))
for (const d of tachRa) console.log(`${d.id} ${String(d.tong).padStart(4)}  ` + d.nhom.map((n) => n.cau.length).join(' + ') + (d.le.length ? `  · CHƯA XẾP ${d.le.length}` : ''))
console.log('tách:', tachRa.length, 'dạng →', soDangTach, '· tìm x:', timX.length, JSON.stringify(timXTheoDang))
