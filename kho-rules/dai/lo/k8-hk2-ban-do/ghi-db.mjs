// GHI bản đồ Đại 8 HK2 lên ERP. Thùy 19/12: "Ghi bản đồ mới lên ERP: đồng ý" (thêm 4 dạng, đổi tên, xếp thứ tự, dồn và xoá 8 dạng đã nêu).
//   node ghi-db.mjs              thử trong giao dịch rồi ROLLBACK
//   node ghi-db.mjs --ghi        COMMIT (sao lưu db-truoc.json, mã mới ở ma-moi.json)
//   node ghi-db.mjs --xoa-4 [--ghi]   xoá nốt 4 dạng đã trống (CHỈ khi Thùy gật riêng): NDB03866 NDB03833 NDB03834 NDB03837
// Lý thuyết + ví dụ của dạng bị dồn được nối vào dạng nhận, không mất chữ nào. Câu đã gán và đề xuất chuyển theo, giữ nguyên nguồn.
import fs from 'node:fs'
import pg from 'pg'
import { THEM, GOP, TEN, THAM_CHIEU } from './ban-do-moi.mjs'
const GHI = process.argv.includes('--ghi'), XOA4 = process.argv.includes('--xoa-4'), U = (f) => new URL(f, import.meta.url), J = (f) => JSON.parse(fs.readFileSync(U(f), 'utf8'))
const dung = (dk, l) => { if (!dk) throw new Error(l) }
const CHO_GAT = ['NDB03866', 'NDB03833', 'NDB03834', 'NDB03837'], DUYET_XOA = Object.keys(GOP).filter((d) => !CHO_GAT.includes(d))
const MO_TA = {
  NDB03842: 'Những thứ cơ bản nhất của phân thức: nhận biết phân thức (tử, mẫu là đa thức, mẫu khác đa thức 0); hai phân thức bằng nhau (A·D = B·C); nhân hoặc chia cả tử và mẫu cho cùng đa thức, đổi dấu, điền đa thức thích hợp; phân thức đối, phân thức nghịch đảo.',
  NDB03848: 'Biểu thức nhiều phép tính (có ngoặc) ⇒ rút gọn tới dạng tối giản. Gồm cả "chứng minh B = (x+3)/(x−3)" (rút gọn tới kết quả cho sẵn) và "tính P = A·B" (lập tích / thương của hai biểu thức rồi rút gọn). Ý rút gọn của bài còn hỏi tiếp giá trị, tìm x, x nguyên, lớn nhất nhỏ nhất thì ở đây, kể cả chỉ có cộng trừ.',
  NDB03861: 'Một người đi, nghỉ giữa đường, về (hoặc đổi vận tốc) ⇒ tổng thời gian cho trước.',
  NDB03862: 'Hai chuyển động cùng chiều hoặc ngược chiều, gặp nhau hoặc đuổi kịp.',
  NDB03865: 'Công việc làm chung, làm riêng: hai người, hai đội, hai vòi nước.',
  NDB03867: 'Tăng hoặc giảm theo %, hai đại lượng có tổng và tăng giảm theo %, giảm giá, thuế; trộn dung dịch, nồng độ phần trăm.',
  NDB03868: 'Bài toán tìm hai đại lượng chưa biết không cần kiến thức riêng: biết tổng số lượng và tổng giá trị của hai loại (mua hai loại hàng, hai loại vé, câu đúng cộng điểm câu sai trừ điểm, chuyển hàng bằng hai loại xe); tìm số, chữ số theo tổng, hiệu, tỉ số; bài toán tuổi.',
  NDB03875: 'Cho quan hệ y theo x: có phải hàm số không (mỗi x một giá trị y). Nhận biết hàm số bậc nhất y = ax + b có a ≠ 0, nêu hệ số, tìm điều kiện để là hàm số bậc nhất.',
  NDB03888: 'Bài toán thực tế đã có hoặc vừa lập công thức hàm số: cho x tìm y, cho y tìm x, so sánh chi phí hai phương án.',
  NDB03892: 'Chọn ngẫu nhiên một thẻ, một quả bóng đánh số, một số; biến cố nói về số đó: "chia hết cho 5", "chia 6 dư 1", "là số nguyên tố".',
  NDB03895: 'Chọn một vật hoặc một người theo loại: màu bi, nam nữ, lớp, ngày trong tuần.',
  NDB03896: 'Các câu xác suất ít gặp: chọn hai đối tượng (đếm cặp); thêm hoặc bớt bao nhiêu để xác suất bằng giá trị cho trước; lấy ít nhất bao nhiêu để chắc chắn có đủ.',
  NDB03912: 'Vật thật có dạng hình chóp, hoặc ghép hình chóp với hình hộp, lăng trụ (lều, mái nhà, lồng đèn, hộp quà, kim tự tháp): tính diện tích cần dán, sơn, may; tính thể tích chứa, lượng vật liệu, số tiền.',
  NDB03832: 'Nêu cách thu thập dữ liệu (quan sát, phỏng vấn, lập phiếu hỏi, làm thí nghiệm, tra nguồn có sẵn); nói dữ liệu là định tính hay định lượng, rời rạc hay liên tục; chỉ ra giá trị không hợp lí; chọn loại biểu đồ hợp với mục đích.',
  NDB03836: 'Từ biểu đồ hoặc dãy dữ liệu ⇒ lập bảng số liệu. Cho bảng ⇒ vẽ hoặc hoàn thiện biểu đồ.',
  'M8-NHAN-TU': 'Phương trình có nhiều phân thức, mẫu đều là SỐ khác nhau, ví dụ (x+1)/99 + (x+2)/98 = (x+3)/97 + (x+4)/96: cộng hoặc trừ một số vào từng phân thức để tử giống nhau rồi đặt nhân tử chung.',
  'M8-AN-MAU': 'Lệnh "giải phương trình" mà ẩn nằm ở mẫu: đặt điều kiện, quy đồng khử mẫu, giải rồi đối chiếu điều kiện. "Tìm x để A = số" của một biểu thức đã cho thì ở dạng "Tìm x để biểu thức bằng giá trị cho trước".',
  'M8-TIM-M': 'Cho sẵn giao điểm, hoặc tung độ, hoành độ của giao điểm với trục toạ độ hay với đường khác ⇒ thay toạ độ rồi tìm m.',
  'M8-KHAC': 'Câu khó không khớp dạng nào: xét dấu, bất đẳng thức, chứng minh đẳng thức có điều kiện, đồng nhất hệ số, tổng dãy phân thức.',
}
const THU_TU_GOP = { NDB03842: ['NDB03838', 'NDB03841', 'NDB03842'], NDB03875: ['NDB03872', 'NDB03875'] } // nội dung nối theo thứ tự học
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: env }); await c.connect(); const q = async (s, p = []) => (await c.query(s, p)).rows
await c.query('begin'); await c.query("set local statement_timeout='60s'")
const cay = J('cay.json'), NHOM = cay.chu_de.flatMap((x) => x.chuyen_de).flatMap((h) => h.nhom), CD = cay.chu_de.map((x) => x.id)
const doc = () => q(`select d.*, n.chu_de_id from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id where n.chu_de_id = any($1) order by n.thu_tu, d.thu_tu`, [CD])
const demCau = async (ids) => ({ gan: await q(`select * from dai_bdm_gan_cau where dang_bai_id = any($1) order by ma_cau`, [ids]), dx: await q(`select * from dai_bdm_de_xuat where dang_bai_id = any($1) or dang_bai_id_2 = any($1) order by ma_cau`, [ids]) })
const xoa = async (ids) => { const con = await demCau(ids); dung(!con.gan.length && !con.dx.length, 'còn câu ở dạng sắp xoá'); const r = await q(`delete from dai_bdm_dang_bai where id = any($1) returning id, ten`, [ids]); dung(r.length === ids.length, 'xoá thiếu'); return r }
const truoc = await doc(), T = new Map(truoc.map((d) => [d.id, d]))
if (XOA4) { const r = await xoa(CHO_GAT); console.log('xoá', r.map((x) => x.id + ' ' + x.ten).join(' · ')) } else {
  dung(!fs.existsSync(U('ma-moi.json')), 'đã ghi rồi (ma-moi.json)')
  const cu = new Map(J('ban-do.json').map((b) => [b.dang, b.ten])); for (const d of truoc) dung(cu.get(d.id) === d.ten, `${d.id} đã đổi trên ERP từ lúc chụp: ${d.ten}`); dung(cu.size === truoc.length, `số dạng ${cu.size} ≠ ${truoc.length}`)
  const cauTruoc = await demCau([...T.keys()]); if (GHI) fs.writeFileSync(U('db-truoc.json'), JSON.stringify({ luc: new Date().toISOString(), dang: truoc, ...cauTruoc }, null, 1))
  const ma = {} // 1. thêm
  for (const t of THEM) { const nhom = NHOM.find((n) => n.dang.some((d) => d.id === t.dang)).id; dung(!truoc.some((d) => d.ten === t.ten), 'trùng tên ' + t.ten); ma[t.dang] = (await q(`insert into dai_bdm_dang_bai(nhom_id, ten, mo_ta) values ($1,$2,$3) returning id`, [nhom, t.ten, MO_TA[t.dang]]))[0].id }
  // 2. dồn nội dung + câu
  for (const nhan of new Set(Object.values(GOP))) { const tat = THU_TU_GOP[nhan] ?? [nhan, ...Object.keys(GOP).filter((k) => GOP[k] === nhan)], cat = (k) => tat.map((i) => T.get(i)[k].trim()).filter(Boolean).join('\n\n')
    for (const i of tat) dung(!['vi_du_file_url', 'ly_thuyet_file_url'].some((k) => T.get(i)[k]), i + ' có tệp kèm')
    await q(`update dai_bdm_dang_bai set ly_thuyet = $2, vi_du = $3 where id = $1`, [nhan, cat('ly_thuyet'), cat('vi_du')]) }
  for (const [tu, den] of Object.entries(GOP)) { const n = [(await c.query(`update dai_bdm_gan_cau set dang_bai_id = $2 where dang_bai_id = $1`, [tu, den])).rowCount, (await c.query(`update dai_bdm_de_xuat set dang_bai_id = $2 where dang_bai_id = $1`, [tu, den])).rowCount, (await c.query(`update dai_bdm_de_xuat set dang_bai_id_2 = $2 where dang_bai_id_2 = $1`, [tu, den])).rowCount]; console.log('dồn', tu, T.get(tu).ten, '→', den, '· gán', n[0], '· đề xuất', n[1], '+', n[2]) }
  const hai = await c.query(`update dai_bdm_de_xuat set dang_bai_id_2 = null, ly_do_2 = null where dang_bai_id = dang_bai_id_2 and dang_bai_id = any($1)`, [Object.values(GOP)]); console.log('đề xuất hai dạng nay trùng một:', hai.rowCount)
  // 3. tên, mô tả
  for (const id of new Set([...Object.keys(TEN), ...Object.keys(MO_TA)].filter((i) => /^NDB/.test(i)))) { const ten = TEN[id] ?? T.get(id).ten; await q(`update dai_bdm_dang_bai set ten = $2, mo_ta = $3 where id = $1`, [id, ten, MO_TA[id] ?? T.get(id).mo_ta]); if (ten !== T.get(id).ten) console.log('tên', id, '«' + T.get(id).ten + '» → «' + ten + '»') }
  await q(`update dai_bdm_dang_bai d set mo_ta = trim(regexp_replace(d.mo_ta, '\\*\\*[^*]*[Nn]hiều nhất[^*]*\\*\\*', '', 'g')) from dai_bdm_nhom n where n.id = d.nhom_id and n.chu_de_id = any($1) and d.mo_ta ~ '\\*\\*[^*]*[Nn]hiều nhất'`, [CD])
  // 4. xoá 8 dạng đã được duyệt
  console.log('xoá', (await xoa(DUYET_XOA)).map((x) => x.id + ' ' + x.ten).join(' · '))
  // 5. thứ tự
  for (const n of NHOM) { const ds = n.dang.map((d) => ma[d.id] ?? d.id).filter((d) => d !== THAM_CHIEU.dang), con = (await q(`select id from dai_bdm_dang_bai where nhom_id = $1 order by thu_tu`, [n.id])).map((x) => x.id).filter((d) => !ds.includes(d)); dung(con.every((d) => CHO_GAT.includes(d)), 'dạng lạ ở ' + n.id + ': ' + con)
    let i = 0; for (const d of [...ds, ...con]) await q(`update dai_bdm_dang_bai set thu_tu = $2 where id = $1 and thu_tu <> $2`, [d, ++i]) }
  const s = await doc(), cauSau = await demCau(s.map((d) => d.id)); dung(s.length === truoc.length + 4 - 8, 'số dạng sau'); dung(cauSau.gan.length === cauTruoc.gan.length && cauSau.dx.length === cauTruoc.dx.length, 'số câu gán / đề xuất đổi')
  const chu = (l) => l.filter((d) => cu.has(d.id)).reduce((t, d) => t + (d.ly_thuyet + d.vi_du).replace(/\s/g, '').length, 0)
  dung(chu(s) === chu(truoc) + chu(CHO_GAT.map((i) => T.get(i))), 'lý thuyết / ví dụ bị hụt'); dung(CHO_GAT.every((i) => !cauSau.gan.some((g) => g.dang_bai_id === i)), '4 dạng chờ còn câu')
  console.log('dạng', truoc.length, '→', s.length, '· gán', cauSau.gan.length, '· đề xuất', cauSau.dx.length, '· mã mới', JSON.stringify(ma))
  for (const d of s.filter((x) => /[Nn]hiều nhất/.test(x.mo_ta))) console.log('còn ghi chú', d.id, d.mo_ta)
  if (GHI) fs.writeFileSync(U('ma-moi.json'), JSON.stringify(ma, null, 1))
}
await c.query(GHI ? 'commit' : 'rollback'); console.log(GHI ? 'ĐÃ GHI' : 'THỬ (rollback)'); await c.end()
