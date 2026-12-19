// Danh sách chỗ nên sửa trên bản đồ Đại 6 HK2 (số câu tự đếm từ ket-qua.json). Dùng bởi trang.mjs. Không đụng DB.
import fs from 'node:fs'
const K = new URL('.', import.meta.url), kq = JSON.parse(fs.readFileSync(new URL('ket-qua.json', K), 'utf8'))
const tach = JSON.parse(fs.readFileSync(new URL('tach.json', K), 'utf8')) // {mã câu: nhánh} cho các dạng đề nghị tách
const thieu = JSON.parse(fs.readFileSync(new URL('../k6-hk2-nguon/cay.json', K), 'utf8')).filter(x => x.cd === 'NCD00288' && (!x.lt || !x.vd)).length
const c = m => kq.filter(q => q.dangs.includes(m)), n = (...m) => new Set(m.flatMap(c)).size // bài nhiều ý đếm ở dạng của mọi ý
const g = m => kq.filter(q => q.dang_goc === m).length // số câu trạm xếp trước khi gộp dạng nhỏ
const soDe = (...m) => new Set(m.flatMap(c).flatMap(q => q.nguon_ds).filter(x => x.loai === 'DE' && !x.id.startsWith('x')).map(x => x.id.split('.')[0])).size
const cc = (...m) => `${n(...m)} câu Hà Nội, ${soDe(...m)} đề thi có hỏi`
const nh = t => c('NDB04082').filter(q => q.nguon_ds.some(x => tach[x.id] === t)).length
const loc = (m, f) => c(m).filter(q => f(q.de)).length
// cùng mẫu: mọi phân số trong câu (bỏ phần phương án) có cùng một mẫu
const cungMau = d => { const a = [...d.split(/ A[.)]\s/)[0].matchAll(/\\dfrac\{[^{}]*\}\{\s*-?(\d+)\s*\}/g)].map(x => x[1]); return a.length > 1 && new Set(a).size === 1 }
const doi = d => /số đối|phân số đối|đối của|đối nhau/i.test(d), nghich = d => /nghịch đảo/i.test(d)
const T = (ma, ten, dang, dat, cau, them = '') => ({ loai: 1, ten: `Thêm dạng "${ten}"`, dang, sua: dat, can: cc(ma) + them, cau })
const B = (ma, ten, dang, sua, can = 'Không có câu nào trong số đã gom.') => ({ loai: 2, ten, dang, sua, can: n(ma) ? `Chỉ ${cc(ma)}.` : can })
export const SUA = [
  T('PSX-1', 'Chứng minh tổng dãy phân số lớn hơn, nhỏ hơn một số', 'Nhóm "Dãy phân số dạng tích - hiệu" chỉ có bài tính ra kết quả. Câu cuối đề thường bắt chứng minh tổng lớn hơn, nhỏ hơn một số, hoặc không phải số tự nhiên.', 'Thêm vào nhóm đó (chuyên đề Nâng cao), ngay sau các dạng tính tổng.', ['B082-05.019', 'c153.13']),
  T('PSX-10', 'Tổng dãy luỹ thừa cùng cơ số', 'Chưa có dạng nào dùng cách nhân cả tổng với cơ số rồi trừ.', 'Thêm vào cùng nhóm dãy phân số, sau dạng chứng minh ở trên.', ['g187.19']),
  T('PSX-2', 'Tỉ số của hai tổng dãy phân số', 'Chưa có chỗ cho bài cho hai tổng dài rồi hỏi $\\dfrac{A}{B}$.', 'Thêm vào cùng nhóm, để cuối vì khó nhất.', ['vNL02.14']),
  T('PSX-8', 'Tích dãy phân số có quy luật', 'Bản đồ chỉ có tổng dãy, chưa có tích dãy.', 'Thêm vào cùng nhóm, trước các dạng chứng minh.', ['vLTV02.14']),
  T('PSX-5', 'Tìm x có luỹ thừa với phân số', 'Nhóm Tìm x chưa có bài $x$ nằm trong bình phương, lập phương.', 'Thêm vào nhóm "Tìm x tính toán kết hợp", để cuối nhóm.', ['vVH02.13']),
  T('PSX-7', 'Toán làm chung công việc, vòi nước', 'Đang nằm lẫn trong "Toán phân số thực tế" với bài tính phần còn lại. Hai loại nghĩ khác nhau: một bên phải tự viết ra mỗi giờ làm $\\dfrac{1}{a}$ công việc.', 'Tách thành dạng riêng cùng nhóm, đứng sau.', ['B086-06.050']),
  T('PSX-12', 'Toán chuyển động, giờ phút viết thành phân số giờ', 'Chưa có dạng nào. Muốn xếp câu phải để tạm ở "Toán thực tế tổng hợp".', 'Thêm vào cuối nhóm Toán thực tế của chuyên đề Tính toán.', ['vNBK02.64']),
  T('PSX-11', 'Đổi đơn vị đo bằng phân số, hỗn số', 'Câu chỉ đổi phút ra giờ, giờ ra phút chưa có chỗ rõ.', 'Thêm vào nhóm Hỗn số, để cuối.', ['vNTT02.1']),
  T('PSX-6', 'Tìm n để phân số lớn nhất, nhỏ nhất', 'Nhóm "Áp dụng tính chia hết" chỉ có giá trị nguyên và rút gọn được.', 'Thêm vào cuối nhóm đó.', ['B082-01.016']),
  T('PSX-K', 'Các bài toán nâng cao khác', 'Vài kiểu bài khó, mỗi kiểu chỉ 3 đến 6 câu: cộng thêm 1 vào mỗi phân số rồi tìm $x$, phân số có tử và mẫu cùng cấu trúc, tìm số để tích là số tự nhiên, tỉ số thay đổi khi thêm bớt.', 'Gom vào một dạng ở cuối chuyên đề Nâng cao, không mở dạng riêng cho từng kiểu.', ['n21.66', 'B085-06.077', 'n26.56']),

  B('NDB04046', 'Dạng "So sánh phần bù, phần hơn" (NDB04046)', 'Có trên bản đồ, đề Hà Nội gần như không hỏi.', 'Giữ. Sách đưa vào phần nâng cao, vì cần nó trước khi học so sánh hai phân số luỹ thừa.'),
  B('NDB04051', 'Dạng "Tìm x, y thỏa mãn điều kiện so sánh" (NDB04051)', 'Gần trùng với "x bất phương trình" (NDB04076).', 'Bỏ khỏi sách học kì 2; trên bản đồ gộp vào NDB04076.'),
  B('NDB04086', 'Dạng "Hiệu - tích biến đổi tử: bất quy tắc" (NDB04086)', 'Có trên bản đồ.', 'Giữ trên bản đồ, chỉ đưa vào sách một bài ở phần nâng cao.'),
  B('NDB04088', 'Dạng "Dãy số bình phương liên tiếp" (NDB04088)', 'Có trên bản đồ.', 'Giữ trên bản đồ, chỉ đưa vào sách một bài ở phần nâng cao.'),
  B('NDB04067', 'Dạng "Chứa nhóm có kết quả bằng 0" (NDB04067)', 'Có trên bản đồ.', 'Giữ làm bài khó cuối nhóm Tính thuận tiện.'),

  { loai: 3, ten: 'Tách "Toán thực tế tổng hợp" (NDB04082) thành ba dạng', dang: 'Một dạng đang chứa mọi bài nhiều bước, dù ba kiểu dưới đây nghĩ khác nhau.', sua: 'Dạng a: biết cả, lần lượt tính từng phần và phần còn lại. Dạng b: biết một phần hoặc phần cuối, tìm cả (đọc nốt, bán nốt). Dạng c: phần này bằng mấy phần của phần kia, phải tính phần này rồi mới ra phần kia.', can: `${cc('NDB04082')}. Chia ra: a ${nh('a')} câu, b ${nh('b')} câu, c ${nh('c')} câu.`, cau: ['B082-03.020', 'B086-02.085', 'B085-07.149'] },
  { loai: 3, ten: 'Tách "Nhận biết phân số, số đối, số nghịch đảo" (NDB04040)', dang: 'Ba việc khác nhau nằm chung một dạng, và số nghịch đảo học sau số đối.', sua: 'Dạng a: nhận biết phân số. Dạng b: số đối của phân số. Dạng c: số nghịch đảo.', can: `${cc('NDB04040')}. Số đối ${loc('NDB04040', d => doi(d) && !nghich(d))} câu, số nghịch đảo ${loc('NDB04040', nghich)} câu, còn lại là nhận biết.` },
  { loai: 3, ten: 'Tách "Cộng trừ phân số" (NDB04057) thành cùng mẫu và khác mẫu', dang: 'Đây là dạng đông câu nhất. Bài cùng mẫu không cần quy đồng, là bước đầu cho em yếu.', sua: 'Dạng a: cộng, trừ phân số cùng mẫu. Dạng b: cộng, trừ phân số khác mẫu.', can: `${cc('NDB04057')}. Cùng mẫu ${loc('NDB04057', cungMau)} câu, khác mẫu ${loc('NDB04057', d => !cungMau(d))} câu.` },
  { loai: 3, ten: 'Luỹ thừa của phân số trong phép tính để ở "Thứ tự thực hiện phép tính" (NDB04061)', dang: 'Hai dạng thứ tự phép tính không nói tới luỹ thừa.', sua: 'Không mở dạng mới, ghi thêm vào mô tả của NDB04061: tính luỹ thừa trước, rồi nhân chia, rồi cộng trừ.', can: `Chỉ ${g('PSX-9')} câu Hà Nội.`, cau: ['c139.9'] },
  { loai: 3, ten: 'Hai chủ đề mới: gộp các dạng nhỏ lại', dang: 'Bản trước tách 58 dạng, nhiều dạng chỉ vài câu và quá dễ.', sua: 'Còn 44 dạng. Đã gộp: đổi qua lại giữa phân số, số thập phân, phần trăm · ước lượng vào làm tròn · tính không ngoặc và có ngoặc · tỉ lệ xích vào tỉ số khác đơn vị · lãi lỗ vào giảm giá, tăng giá · nồng độ vào bài phần trăm khó · dữ liệu không hợp lí vào thu thập dữ liệu · lập bảng và vẽ biểu đồ · trung bình vào tỉ số, phần trăm từ biểu đồ · hai hành động vào kết quả có thể.', can: 'Theo cách Thùy chốt cho lớp 8: dữ liệu quá dễ thì gộp dạng nhỏ lại.' },
  { loai: 3, ten: 'Gộp hai dạng tìm số nguyên để phân số có giá trị nguyên', dang: 'NDB01328 "Phân số có giá trị nguyên" ở chủ đề Số nguyên (học kì 1) và NDB04091 ở chủ đề Phân số hỏi cùng một việc.', sua: 'Chỉ dùng NDB04091 cho câu viết dưới dạng phân số. NDB01328 thôi nhận câu mới, câu cũ chuyển sang.', can: `Câu học kì 2 đang ở NDB01328: ${n('NDB01328')}. Ở NDB04091: ${n('NDB04091')}.`, cau: ['c172.17'] },
  { loai: 3, ten: 'Đưa bài chứng minh phân số tối giản vào chủ đề Phân số', dang: 'Đang ở NDB00391, chủ đề Tính chia hết (học kì 1). Đề học kì 2 vẫn hỏi.', sua: 'Thêm dạng "Chứng minh phân số tối giản" vào nhóm "Áp dụng tính chia hết" của Phân số, đứng trước dạng rút gọn được.', can: cc('NDB00391') },
  { loai: 3, ten: 'Nhóm "Chứa biểu thức bằng 0" (NDB04093) nhận cả tích có số thập phân', dang: `Vài câu tích bằng $0$ có số thập phân, phần trăm chưa có chỗ bên Số thập phân.`, sua: 'Không lập dạng mới vì quá ít. Để các câu này ở NDB04093 và ghi rõ trong mô tả.', can: `${loc('NDB04093', d => /\d\{,\}\d|%/.test(d))} câu trong đề cuối kì 2.`, cau: ['c093.6'] },

  { loai: 4, ten: 'Đưa "So sánh phân số" xuống sau "Phân số bằng nhau" và "Rút gọn phân số"', dang: 'Chuyên đề Tính chất cơ bản đang xếp: nhận biết, so sánh, bằng nhau, rút gọn, hỗn số. Muốn quy đồng để so sánh thì phải biết phân số bằng nhau trước.', sua: 'Xếp lại: nhận biết, bằng nhau, rút gọn, so sánh, hỗn số. Đúng thứ tự sách Kết nối tri thức (Bài 23 rồi Bài 24).', can: 'Thứ tự bài trong sách giáo khoa.' },
  { loai: 4, ten: 'Số đối, số nghịch đảo chuyển sang đầu chuyên đề Tính toán', dang: 'Đang ở dạng đầu tiên của chủ đề.', sua: 'Sau khi tách, để "số đối" ngay trước phép trừ và "số nghịch đảo" ngay trước phép chia.', can: 'Sách giáo khoa dạy số đối ở bài phép cộng, phép trừ và số nghịch đảo ở bài phép nhân, phép chia.' },
  { loai: 4, ten: 'Phần Nâng cao của Phân số để không bắt buộc', dang: 'Nếu đi đúng thứ tự cây, em phải học xong dãy phân số rồi mới tới số thập phân.', sua: 'Bản đồ giữ nguyên. Trong sách, ghi rõ phần nâng cao không bắt buộc, em học chắc phần trước là sang Số thập phân được.', can: 'Các dạng này thường chỉ là câu cuối của đề.' },

  { loai: 5, ten: 'Tên hai dạng NDB04091, NDB04092', dang: '"Tìm x để (ax+b)/(cx+d) có giá trị nguyên" và "… đã cho rút gọn được".', sua: 'Đổi thành "Tìm số nguyên để phân số có giá trị nguyên" và "Tìm số tự nhiên để phân số rút gọn được".', can: 'Tên cũ dài, có công thức viết trên một dòng.' },
  { loai: 5, ten: 'Tên ba dạng dãy phân số NDB04083, NDB04084, NDB04085', dang: '"Hiệu - tích dạng chuẩn", "… biến đổi tử: Nhân thêm", "… Nhân và chia". Đọc tên không biết bài nào.', sua: 'Đổi thành "Tổng dãy, tử bằng hiệu hai thừa số ở mẫu", "… tử nhỏ hơn hiệu", "… tử lớn hơn hiệu". Mô tả thêm: mẫu có thể viết sẵn là $2; 6; 12; \\dots$, phải tự viết thành tích.', can: cc('NDB04083', 'NDB04084', 'NDB04085'), cau: ['B085-06.144'] },
  { loai: 5, ten: 'Tên dạng NDB04076 "x bất phương trình"', dang: 'Lớp 6 chưa học từ "bất phương trình".', sua: 'Đổi thành "Tìm số nguyên x nằm giữa hai phân số".', can: cc('NDB04076') },
  { loai: 5, ten: 'Tên hai dạng tìm x NDB04074, NDB04075', dang: '"x là thành phần số hạng - số trừ" nhưng mô tả nói số hạng và số bị trừ. Tên và mô tả trái nhau.', sua: 'Đổi thành "Tích có x là số hạng hoặc số bị trừ" và "Tích có x là số trừ". Mô tả thêm kiểu $a:x$.', can: cc('NDB04074', 'NDB04075'), cau: ['c129.12'] },
  { loai: 5, ten: 'Ranh giới giữa "Cộng trừ phân số" (NDB04057) và "Tính thuận tiện" (NDB04063)', dang: 'Câu ba phân số có hai phân số cùng mẫu có thể xếp vào cả hai.', sua: 'Ghi vào mô tả: có từ hai cặp nhóm được, hoặc nhóm ra số nguyên thì là tính thuận tiện; còn lại là cộng trừ.', can: 'Khi xếp câu vào dạng, nhiều câu ba phân số phải phân vân giữa hai dạng này.' },
  { loai: 5, ten: 'Mô tả dạng "Tìm x là số hạng - số bị trừ" (NDB04069)', dang: 'Chưa nói tới câu chỉ cần tính vế phải, như $x=\\dfrac{1}{7}+\\dfrac{4}{5}$.', sua: 'Ghi thêm kiểu này vào mô tả.', can: `${loc('NDB04069', d => /\$x\s*=/.test(d))} câu Hà Nội.` },
]
const moi = kq.filter(q => q.dangs.some(m => /^PSX|NDB01328|NDB00391/.test(m))).length, yy = kq.filter(q => q.y)
export const CAU_MAU = { 'DL-A4.2': 'c089.8', 'DL-B2.4': 'c153.3' }
export const MO_DAU = S => [
  `Đã gom ${S.de + S.dc} tài liệu Hà Nội (${S.de} đề thi, ${S.dc} đề cương) từ năm học 2023–2024, còn ${S.loc.toLocaleString('vi')} câu Đại học kì 2 sau khi bỏ câu trùng. Chia theo chủ đề: Phân số ${S.ps.toLocaleString('vi')} câu (${moi} câu trong đó chưa có dạng đúng chỗ), Số thập phân ${S.tp} câu, Dữ liệu và xác suất ${S.dl} câu; ${n('THIEU', 'HK1')} câu đố và câu học kì 1 để ngoài.`,
  'Phân số đã có trên bản đồ, trang này soát lại. Số thập phân và Dữ liệu, xác suất chưa có, trang này đề xuất dựng mới cả hai. Chưa ghi gì vào ERP.',
  `Theo bộ sách: ${S.sach['Kết nối']} tài liệu của trường học Kết nối, ${S.sach['Cánh Diều']} tài liệu Cánh Diều, ${S.sach['chưa rõ']} tài liệu chưa rõ (hầu hết là đề cuối kì không ghi sách). Mỗi dạng có số đếm riêng cho từng bộ.`,
  `Bài nhiều ý xếp theo từng ý: ${yy.length} bài, ${yy.reduce((s, q) => s + Object.keys(q.y).length, 0).toLocaleString('vi')} ý. Bài có ba ý ba dạng thì được đếm ở cả ba dạng, nên cộng số câu các dạng lại sẽ lớn hơn tổng số câu.`,
  thieu ? `Có ${thieu} dạng Phân số thiếu lý thuyết hoặc ví dụ, đánh dấu trong cây.` : 'Mọi dạng Phân số đang có đều đủ mô tả, lý thuyết và ví dụ. Dạng thêm mới ở cả ba chủ đề chưa có lý thuyết, sẽ viết sau khi duyệt.',
]
