// Chép lời giải của bài Hình–Luyện cũ (hinh_cach_giai, MH.061–063) sang ý kho đã chuyển ngày 09/11 (hl-kho-bai-tam-giac-cu.mjs
// chép đề + hình mà KHÔNG chép lời giải). Chỉ điền ô đang TRỐNG, giữ da_duyet nguyên. Chạy từ gốc repo:
//   node --env-file=.env scripts/kho/hl-chep-loi-giai-tam-giac-cu.mjs          # chạy thử (ROLLBACK)
//   node --env-file=.env scripts/kho/hl-chep-loi-giai-tam-giac-cu.mjs --ghi
// Khớp: mã bài cũ = hinh_bai.nguon_ma_cau + (thu_tu − 1). Nhân chứng thứ hai: đề ý phải trùng đề bài cũ (bỏ định dạng).
import pg from 'pg'

const GHI = process.argv.includes('--ghi')
// bỏ khác biệt do chuẩn hoá lúc chuyển ($, \widehat, khoảng trắng, dấu câu)
const gon = (s) => String(s ?? '').replace(/\\[a-zA-Z]+/g, '').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase()

const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await c.connect()
await c.query('begin')
const y = (await c.query(`select y.id, y.thu_tu, y.noi_dung, y.loi_giai, hb.ma_bai, hb.nguon_ma_cau goc
  from hinh_bai hb join hinh_y y on y.bai_id = hb.id where hb.khoi = '7' and hb.nguon like 'Bản đồ cũ%' order by hb.ma_bai, y.thu_tu`)).rows
const cu = new Map((await c.query(`select b.ma, b.phat_bieu, g.loi_giai, g.anh_loi_giai from hinh_baitoan b
  join hinh_mo_hinh m on m.id = b.mo_hinh_id left join hinh_cach_giai g on g.baitoan_id = b.id
 where m.ma in ('MH.061','MH.062','MH.063')`)).rows.map((r) => [r.ma, r]))

const ghi = [], boQua = []
for (const r of y) {
  const [, dau, so] = r.goc.match(/^(.*\.)(\d+)$/)
  const ma = dau + String(+so + r.thu_tu - 1).padStart(2, '0')
  const b = cu.get(ma)
  const bo = (ly) => boQua.push({ bai: r.ma_bai, y: r.thu_tu, bai_cu: ma, ly })
  if ((r.loi_giai ?? '').trim()) bo('ý đã có lời giải')
  else if (!b) bo('không có bài cũ')
  else if (!(b.loi_giai ?? '').trim()) bo('bài cũ chưa có lời giải')
  else if (gon(r.noi_dung) !== gon(b.phat_bieu)) boQua.push({ bai: r.ma_bai, y: r.thu_tu, bai_cu: ma, ly: 'ĐỀ LỆCH', kho: r.noi_dung, cu: b.phat_bieu })
  else ghi.push({ id: r.id, bai: r.ma_bai, y: r.thu_tu, ma, lg: b.loi_giai.trim(), anh: b.anh_loi_giai })
}
let n = 0
for (const g of ghi)
  n += (await c.query(`update hinh_y set loi_giai = $2, anh_loi_giai = coalesce(anh_loi_giai, $3), updated_at = now()
    where id = $1 and coalesce(btrim(loi_giai), '') = ''`, [g.id, g.lg, g.anh])).rowCount
console.log(`khớp đề: ${ghi.length} · update được: ${n} · bỏ qua: ${boQua.length}`)
console.log(JSON.stringify(boQua, null, 1))
if (n !== ghi.length) { await c.query('rollback'); throw new Error('số dòng ghi lệch — đã huỷ') }
await c.query(GHI ? 'commit' : 'rollback')
console.log(GHI ? 'ĐÃ GHI' : 'chạy thử — đã rollback')
await c.end()
