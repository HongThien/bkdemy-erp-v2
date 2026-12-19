// GHI bản đồ Đại 9 HK2 lên ERP. Thùy 19/12: "Ghi lên ERP" (câu hỏi: ghi bản đồ này, gồm cả xoá 8 dạng đã dồn).
//   node ghi-db.mjs              thử trong giao dịch rồi ROLLBACK
//   node ghi-db.mjs --ghi        COMMIT (sao lưu db-truoc.json, mã mới ở ma-moi.json)
// HOÃN 3 dạng NDB00512, NDB00737, NDB01207: lúc xin phép Claude chưa biết chúng có lịch sử làm bài và ca bổ trợ đang mở ⇒ giữ nguyên dạng lẫn câu, hỏi Thùy riêng.
// Hai nhóm biến nguyên NNB01080, NNB01082 cũng giữ tới lúc đó. Lý thuyết + ví dụ của dạng bị dồn nối vào dạng nhận.
import fs from 'node:fs'
import pg from 'pg'
import { THEM, GOP, TEN, TEN_NHOM, NHOM_SANG } from './ban-do-moi.mjs'
const GHI = process.argv.includes('--ghi'), U = f => new URL(f, import.meta.url), dung = (dk, l) => { if (!dk) throw new Error(l) }
export const HOAN = ['NDB00512', 'NDB00737', 'NDB01207']
const DON = Object.fromEntries(Object.entries(GOP).filter(([k]) => !HOAN.includes(k)).map(([k, [v]]) => [k, v])), XOA = Object.keys(DON)
const LOI_NHUAN = 'T109000000105 T1090000002493 T109000000383 T109000000409 T109000000442 T109000000571 T109000000644 T1090000003213 T1090000003220 T1090000003264 T1090000003387 T109000000804 T109000000815'.split(' ') // đọc 49 câu của NDB01203: 13 câu hỏi lợi nhuận
const MO_TA = {
  NDB03678: 'Đường thẳng chứa tham số m: chứng minh (d) luôn cắt (P) tại hai điểm phân biệt, hoặc tìm m để (d) cắt (P) tại hai điểm phân biệt, tiếp xúc, không cắt. Xét Δ của phương trình hoành độ giao điểm. Có thêm hệ thức giữa hai hoành độ thì thuộc dạng Tìm m để (d) cắt (P) thoả hệ thức hoành độ.',
  NDB03692: 'Cho biết một nghiệm của phương trình bậc hai: thay vào tìm tham số, dùng tổng hoặc tích Viète tìm nghiệm còn lại, hoặc tính giá trị một biểu thức chứa nghiệm còn lại.',
  NDB03695: 'x₁²+x₂², (x₁−x₂)², x₁³+x₂³, 1/x₁+1/x₂, 3x₁²x₂+3x₁x₂²,… biến đổi về S và P. Gồm cả câu trắc nghiệm hỏi thẳng tổng, tích hai nghiệm và câu tìm hệ số trong biểu thức khi phương trình đã cho sẵn số.',
  NDB03697: 'Điều kiện Δ > 0, rồi x₁²+x₂² = 20 / x₁x₂ = m… biến đổi theo S, P. Tìm m xong có thể hỏi tiếp giá trị một biểu thức khác của hai nghiệm.',
  NDB00729: 'Một hoặc hai đối tượng đi với hai vận tốc không đổi: cùng chiều (xe đến trước, đến sau), ngược chiều, đi rồi về; biết chênh lệch thời gian. Gồm cả đường về khác đường đi và câu đã cho cả hai vận tốc, hỏi quãng đường. Vận tốc đổi trong cùng một lượt đi thì thuộc dạng thay đổi giữa chừng.',
  NDB00734: 'Mọi bài về lãi suất: gửi tiết kiệm, vay ngân hàng; tìm lãi suất, tiền gốc hoặc tiền lãi. Tiền lãi = gốc × lãi suất; lãi nhập gốc thì mỗi kì nhân thêm (1 + lãi suất).',
  NDB04113: 'Hình chữ nhật, tam giác, thùng, khu vườn cho biết diện tích (hoặc diện tích thay đổi khi tăng / giảm cạnh), hoặc cho đường chéo, cạnh huyền (dùng định lí Pythagore). Đặt MỘT cạnh làm ẩn và giải bằng phương trình bậc hai; gồm cả câu chỉ hỏi phương trình lập được. Bài cho chu vi và giải bằng hệ phương trình bậc nhất thuộc chủ đề lập hệ.',
  NDB04115: 'Dạng bài có một tổng cố định hoặc thay đổi đem chia đều (hàng chở trên xe, ghế trong các dãy, cây mỗi người trồng, vòng quay trên quãng đường); số xe / số dãy / số người thay đổi làm mỗi phần thay đổi, lập phương trình chứa ẩn ở mẫu quy về bậc hai.',
  NDB03709: 'Từ hai hành động trở lên: lấy hai đối tượng (đồng thời hoặc liên tiếp), gieo hai lần, gieo ba đồng xu, xếp ba người vào ba chỗ. Liệt kê mọi kết quả rồi đếm.',
  NDB01203: 'Đổi giá bán hoặc giá thuê kéo theo số khách đổi (giảm giá thêm khách, tăng giá bớt khách, bỏ trống phòng, ghế), hoặc thêm số lượng thì mỗi phần thu được giảm; hỏi DOANH THU, tổng tiền thu lớn nhất. Hỏi lợi nhuận thì thuộc dạng Lợi nhuận lớn nhất.',
  NDB01204: 'Hỏi LỢI NHUẬN lớn nhất: có giá nhập, giá vốn, chi phí và giá bán thay đổi kéo theo số lượng bán; hoặc thêm một đơn vị (xe, phòng, sản phẩm) thì lợi nhuận mỗi đơn vị giảm một lượng cố định. Có thể phải xét số nguyên.',
  NDB01205: 'Tổng chi phí gồm một phần tăng, một phần giảm theo cùng một đại lượng, dạng ax + b/x: số máy và tiền giám sát theo giờ, tốc độ tàu và chi phí mỗi giờ, số hàng đặt mỗi lần và phí lưu kho. Hỏi chi phí thấp nhất.',
  NDB01211: 'Cắt góc rồi gấp tấm bìa, hoặc gấp, gò tấm tôn, tấm bạt (hình vuông hay chữ nhật) thành hộp, máng nước, lều. Hỏi chỗ cắt, chỗ gấp để thể tích, diện tích xung quanh hoặc diện tích mặt cắt lớn nhất.',
  NDB01212: 'Hình chữ nhật có đỉnh nằm trên các cạnh của một tam giác (vuông, đều hoặc thường), hoặc thanh tựa qua đỉnh của một hình chữ nhật đặt ở góc vuông. Dùng hai tam giác đồng dạng để viết cạnh này theo cạnh kia rồi tìm diện tích lớn nhất hoặc nhỏ nhất.',
  NDB00513: 'Thuê xe, mua hoặc sản xuất HAI loại với nhiều giới hạn cùng lúc (số người và số tấn hàng, số xe tối đa, thời gian, nguyên liệu). Tìm số lượng mỗi loại để chi phí thấp nhất hoặc tiền lãi lớn nhất; phương án tốt nhất nằm ở chỗ hai giới hạn cùng đạt, tìm bằng hệ phương trình.',
  NDB00514: 'Thuê hai loại xe (hoặc mua hai loại đồ) vừa đủ một số lượng; số xe là số tự nhiên nên phải thử, xét các giá trị nguyên để chi phí thấp nhất.',
  'bt-khong-doi-xung': 'Biểu thức của hai nghiệm mà đổi chỗ x₁, x₂ thì khác đi, ví dụ x₁² + 3x₂. Dùng chính phương trình để thay x₁² theo x₁ rồi đưa về tổng và tích.',
  'hai-nghiem-theo-m': 'Phương trình chứa m nhẩm được hai nghiệm, ví dụ x² − (m+2)x + 2m = 0 có nghiệm 2 và m. Viết hai nghiệm theo m, rồi xét từng trường hợp nghiệm nào là x₁.',
  'dk-khac': 'Tìm m để hai nghiệm thoả điều kiện không phải hệ thức, không phải xét dấu: cùng lớn hơn hoặc nhỏ hơn một số khác 0, một số nằm giữa hai nghiệm, là số nguyên, là độ dài hai cạnh của tam giác vuông.',
  'm-cuc-tri': 'Tìm m để một biểu thức của hai nghiệm (như x₁² + x₂²) lớn nhất hoặc nhỏ nhất: dùng Viète đưa về biểu thức của m, nhớ đối chiếu điều kiện có nghiệm.',
  'pd-dien-tich': 'Parabol và đường thẳng cắt nhau tại A, B: tính diện tích tam giác OAB, hoặc tìm m để diện tích bằng một số cho trước.',
  'cd-giua-chung': 'Trong cùng một lượt đi, vận tốc đổi ở giữa đường, có thể có nghỉ, hỏng xe hoặc đổi phương tiện; đến đúng hẹn, sớm, muộn, hoặc cho tổng thời gian. Chia quãng đường thành hai đoạn.',
  'tim-tong-so': 'Biết số người của một nhóm và tỉ lệ (tần số tương đối) của nhóm đó đọc từ bảng hoặc biểu đồ, tìm tổng số hoặc số người của nhóm khác.',
  'xs-bang': 'Chọn ngẫu nhiên một người, một vật từ mẫu đã cho bằng bảng hoặc biểu đồ thống kê; đọc bảng để đếm số kết quả thuận lợi và tổng số.',
  'xs-nguoc': 'Cho sẵn xác suất, tìm số bi, số thẻ, số người có trong hộp hoặc phải thêm, bớt.',
  'hcn-tron': 'Bài tìm giá trị lớn nhất, nhỏ nhất có hình chữ nhật đi cùng hình tròn: cắt từ hình tròn, nửa hình tròn (đường chéo hoặc bán kính cố định), cửa sổ vòm, mảnh vườn chữ nhật nằm trong hình tròn.',
  'duong-ngan': 'Tìm vị trí điểm để đường đi ngắn nhất, nhanh nhất hoặc rẻ nhất: chèo thuyền vào bờ, kéo dây điện ra đảo, xây cầu qua sông, giăng dây giữa hai cọc.',
  'toi-uu-khac': 'Bài thực tế tìm giá trị lớn nhất, nhỏ nhất không khớp dạng nào ở trên: hộp biết chu vi đáy, cắt dây uốn thành nhiều hình, buộc dê trên vườn cỏ, mức thuế, gấp góc tờ giấy.',
  'cuc-tri-khac': 'Câu khó cuối đề không khớp dạng nào ở trên: giá trị lớn nhất, nhỏ nhất của biểu thức hai, ba biến có điều kiện, bất đẳng thức nhiều biến, giải phương trình bằng đánh giá.',
}
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: env }); await c.connect(); const q = async (s, p = []) => (await c.query(s, p)).rows
const t0 = Date.now()
await c.query('begin'); await c.query("set local statement_timeout='60s'"); await c.query("set local lock_timeout='5s'")
const CD = ['NCD00159', 'NCD00161', 'NCD00162', 'NCD00163', 'NCD00165', 'NCD00192']
const doc = () => q(`select d.*, n.chu_de_id, n.chuyen_de_id from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id where n.chu_de_id = any($1) order by n.chu_de_id, n.chuyen_de_id, n.thu_tu, d.thu_tu`, [CD])
const docNhom = () => q(`select * from dai_bdm_nhom where chu_de_id = any($1) order by id`, [CD])
const demCau = async ids => ({ gan: await q(`select * from dai_bdm_gan_cau where dang_bai_id = any($1) order by ma_cau`, [ids]), dx: await q(`select * from dai_bdm_de_xuat where dang_bai_id = any($1) or dang_bai_id_2 = any($1) order by ma_cau`, [ids]), lop: await q(`select ma_cau, dang_bai_id from dai_cau_lop where dang_bai_id = any($1) order by ma_cau`, [ids]) })
dung(!fs.existsSync(U('ma-moi.json')), 'đã ghi rồi (ma-moi.json)')
const truoc = await doc(), nhomTruoc = await docNhom(), T = new Map(truoc.map(d => [d.id, d])), cauTruoc = await demCau([...T.keys()])
// bản đồ trên ERP phải còn y như lúc chụp
const chup = JSON.parse(fs.readFileSync(U('../k9-hk2-nguon/ban-do.json'), 'utf8')).filter(b => b.ndb && CD.includes(b.ncd)); dung(chup.length === truoc.length, `số dạng ${chup.length} ≠ ${truoc.length}`)
for (const b of chup) dung(T.get(b.ndb)?.ten === b.dang && T.get(b.ndb).nhom_id === b.nnb, b.ndb + ' đã đổi trên ERP từ lúc chụp')
// dạng sắp xoá không được có lịch sử làm bài, ca bổ trợ, đối ứng cũ
for (const [t, k] of [['bai_test_cau', 'ma_dang'], ['gami_session_problems', 'ma_dang'], ['bt_grades', 'ma_dang'], ['bo_tro_yeu_dang', 'ma_dang'], ['bo_tro_duoi_dang', 'ma_dang'], ['buoi_danh_gia_dang', 'ma_dang'], ['canh_bao_yeu', 'ma_dang'], ['tu_luyen_dang_lan', 'ma_dang'], ['ca_test_cau', 'ma_dang'], ['hoc_tu_dau_dang', 'ma_dang'], ['hs_mo_dang', 'ma_dang'], ['mastery_luu_san', 'nut'], ['dai_bdm_doi_ung', 'dich_dang_bai'], ['dai_bdm_doi_ung_cum', 'dang_bai_id'], ['dai_bdm_kiem_mau', 'dang_bai_ai_id'], ['dai_bdm_tu_choi', 'dang_bai_ai_id'], ['hgt_bdm_gan_cau', 'dang_bai_id'], ['hgt_bdm_de_xuat', 'dang_bai_id']]) { const r = await q(`select ${k} d, count(*)::int n from ${t} where ${k} = any($1) group by 1`, [XOA]); dung(!r.length, `${t} còn trỏ dạng sắp xoá: ` + JSON.stringify(r)) }
const maCau = [...cauTruoc.gan, ...cauTruoc.dx].map(r => r.ma_cau), duyet = async () => JSON.stringify(await q(`select ma_cau, da_duyet from dai_cau_hoi where ma_cau = any($1) order by 1`, [maCau])), duyet0 = await duyet()
if (GHI) fs.writeFileSync(U('db-truoc.json'), JSON.stringify({ luc: new Date().toISOString(), dang: truoc, nhom: nhomTruoc, ...cauTruoc }, null, 1))
// 1. thêm dạng (và một nhóm)
const ma = {}, thuTu = new Map(); for (const d of truoc) { if (!thuTu.has(d.nhom_id)) thuTu.set(d.nhom_id, []); thuTu.get(d.nhom_id).push(d.id) }
for (const t of THEM) { const s = ma[t.sau] ?? t.sau, goc = [...thuTu].find(([, l]) => l.includes(s)); let nhom = goc[0]
  if (t.nhom_moi) { const g = nhomTruoc.find(n => n.id === nhom); nhom = (await q(`insert into dai_bdm_nhom(chu_de_id, chuyen_de_id, ten) values ($1,$2,$3) returning id`, [g.chu_de_id, g.chuyen_de_id, t.nhom_moi]))[0].id; thuTu.set(nhom, []); ma['nhom-' + t.ma] = nhom }
  const ten = t.ten.replace(/\$m\$/g, 'm'); dung(!/\$/.test(ten) && MO_TA[t.ma], t.ma); dung(!truoc.some(d => d.ten === ten), 'trùng tên ' + ten)
  const id = (await q(`insert into dai_bdm_dang_bai(nhom_id, ten, mo_ta) values ($1,$2,$3) returning id`, [nhom, ten, MO_TA[t.ma]]))[0].id; ma[t.ma] = id; const l = thuTu.get(nhom); l.splice(t.nhom_moi ? 0 : l.indexOf(s) + 1, 0, id); console.log('thêm', id, ten) }
// 2. dồn nội dung + câu
for (const nhan of new Set(Object.values(DON))) { const tat = [nhan, ...XOA.filter(k => DON[k] === nhan)]; for (const i of tat) dung(!['vi_du_file_url', 'ly_thuyet_file_url'].some(k => T.get(i)[k]), i + ' có tệp kèm')
  const cat = k => tat.map(i => T.get(i)[k].trim()).filter(Boolean).join('\n\n'); await q(`update dai_bdm_dang_bai set ly_thuyet = $2, vi_du = $3 where id = $1`, [nhan, cat('ly_thuyet'), cat('vi_du')]) }
for (const [tu, den] of Object.entries(DON)) { const n = []; for (const [t, k] of [['dai_bdm_gan_cau', 'dang_bai_id'], ['dai_bdm_de_xuat', 'dang_bai_id'], ['dai_bdm_de_xuat', 'dang_bai_id_2'], ['dai_cau_lop', 'dang_bai_id']]) n.push((await c.query(`update ${t} set ${k} = $2 where ${k} = $1`, [tu, den])).rowCount); console.log('dồn', tu, '→', den, '· gán', n[0], '· đề xuất', n[1], '+', n[2], '· câu lớp', n[3]) }
// 3. lợi nhuận tách khỏi doanh thu
{ const n = []; for (const t of ['dai_bdm_gan_cau', 'dai_bdm_de_xuat']) n.push((await c.query(`update ${t} set dang_bai_id = 'NDB01204' where dang_bai_id = 'NDB01203' and ma_cau = any($1)`, [LOI_NHUAN])).rowCount); console.log('lợi nhuận: gán', n[0], '· đề xuất', n[1]); dung(n[0] + n[1] === LOI_NHUAN.length, 'câu lợi nhuận') }
console.log('đề xuất hai dạng nay trùng một:', (await c.query(`update dai_bdm_de_xuat set dang_bai_id_2 = null, ly_do_2 = null where dang_bai_id = dang_bai_id_2 and dang_bai_id = any($1)`, [[...Object.values(DON), 'NDB01204']])).rowCount)
// 4. tên, mô tả
for (const id of new Set([...Object.keys(TEN), ...Object.keys(MO_TA)].filter(i => /^NDB/.test(i)))) { const ten = (TEN[id]?.[0] ?? T.get(id).ten).replace(/\$m\$/g, 'm'); dung(!/\$/.test(ten), ten); await q(`update dai_bdm_dang_bai set ten = $2, mo_ta = $3 where id = $1`, [id, ten, MO_TA[id] ?? T.get(id).mo_ta]); if (ten !== T.get(id).ten) console.log('tên', id, '«' + T.get(id).ten + '» → «' + ten + '»') }
for (const [id, ten] of Object.entries(TEN_NHOM)) await q(`update dai_bdm_nhom set ten = $2 where id = $1`, [id, ten])
// 5. nhóm Parabol và đường thẳng sang sau Viète
for (const [n, cd] of Object.entries(NHOM_SANG)) await q(`select fn_bdm_chuyen_nhom($1, $2, $3, null)`, [n, 'NCD00161', cd])
// 6. xoá dạng đã trống
{ const con = await demCau(XOA); dung(!con.gan.length && !con.dx.length && !con.lop.length, 'còn câu ở dạng sắp xoá'); const r = await q(`delete from dai_bdm_dang_bai where id = any($1) returning id, ten`, [XOA]); dung(r.length === XOA.length, 'xoá thiếu'); console.log('xoá', r.map(x => x.id + ' ' + x.ten).join(' · ')) }
// 7. thứ tự
for (const l of thuTu.values()) { let i = 0; for (const d of l.filter(d => !XOA.includes(d))) await q(`update dai_bdm_dang_bai set thu_tu = $2 where id = $1 and thu_tu <> $2`, [d, ++i]) }
// kiểm
const s = await doc(), cauSau = await demCau(s.map(d => d.id)); dung(s.length === truoc.length + THEM.length - XOA.length, 'số dạng sau')
for (const k of ['gan', 'dx', 'lop']) dung(JSON.stringify(cauSau[k].map(r => r.ma_cau)) === JSON.stringify(cauTruoc[k].map(r => r.ma_cau)), 'câu đổi ở ' + k)
const chu = l => l.reduce((t, d) => t + (d.ly_thuyet + d.vi_du).replace(/\s/g, '').length, 0); dung(chu(s) === chu(truoc), 'lý thuyết / ví dụ bị hụt')
for (const i of HOAN) dung(JSON.stringify(s.find(d => d.id === i).ten) === JSON.stringify(T.get(i).ten), i); dung(await duyet() === duyet0, 'trạng thái duyệt của câu bị đổi')
console.log('dạng', truoc.length, '→', s.length, '· gán', cauSau.gan.length, '· đề xuất', cauSau.dx.length, '· mã mới', JSON.stringify(ma))
await c.query('set constraints all immediate'); console.log('mất', Date.now() - t0, 'ms')
await c.query(GHI ? 'commit' : 'rollback'); if (GHI) fs.writeFileSync(U('ma-moi.json'), JSON.stringify(ma, null, 1)); console.log(GHI ? 'ĐÃ GHI' : 'THỬ (rollback)'); await c.end()
