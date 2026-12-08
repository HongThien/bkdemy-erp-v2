// Kiểm: câu HÌNH GIẢI TÍCH duyệt được lên Kho trên lớp ở màn đề (Thùy 08/12, mig 202612081745) — mọi thứ trong 1 transaction rồi ROLLBACK.
// Chạy từ gốc repo: node scripts/_test_duyet_hgt_len_lop.mjs [--mig <tệp .sql>]
//   --mig: áp tệp migration NGAY TRONG giao dịch thử (dùng trước khi áp thật) và so hàm đọc cũ–mới từng dòng.
import fs from 'fs'
import { createRequire } from 'module'
const pg = createRequire(process.cwd() + '/package.json')('pg')
const env = fs.readFileSync('.env', 'utf8')
const c = new pg.Client({ connectionString: env.match(/^DATABASE_URL=(.*)$/m)[1].trim(), ssl: { rejectUnauthorized: false } })
await c.connect()
await c.query("set statement_timeout = '30s'; set lock_timeout = '3s'")
const q = async (s, p) => (await c.query(s, p)).rows
let ok = 0, sai = 0
const kiem = (ten, dk, them = '') => { if (dk) ok++; else sai++; console.log(dk ? '  ✔' : '  ✘', ten, them) }
async function loi(fn) { await q('savepoint s'); try { await fn(); await q('release savepoint s'); return null } catch (e) { await q('rollback to savepoint s'); return e.message } }
const iMig = process.argv.indexOf('--mig'), MIG = iMig >= 0 ? process.argv[iMig + 1] : null
const KHOI = '10'
const t0 = Date.now()
await q('begin')
try {
  // đề lớp 10 có câu Hình giải tích (không phải Đúng/Sai, chưa có bản chép ở Kho trên lớp) + một câu Đại + (nếu có) một câu Đ/S Hình giải tích
  const [de] = await q(`select t.id, t.mon,
        (select tc.ma_cau from tai_lieu_phan p join tai_lieu_cau tc on tc.phan_id = p.id join hgt_cau_hoi h on h.ma_cau = tc.ma_cau
          where p.tai_lieu_id = t.id and h.xoa_at is null and h.loai_cau <> 'dung_sai'
            and not exists (select 1 from dai_cau_lop l where l.nguon_ma_cau = h.ma_cau and l.xoa_at is null)
            and not exists (select 1 from kho_nhan_xet n where n.doi_tuong = 'cau' and n.ma = h.ma_cau and not exists (select 1 from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id)) limit 1) hgt,
        (select tc.ma_cau from tai_lieu_phan p join tai_lieu_cau tc on tc.phan_id = p.id join hgt_cau_hoi h on h.ma_cau = tc.ma_cau
          where p.tai_lieu_id = t.id and h.xoa_at is null and h.loai_cau = 'dung_sai' limit 1) hgt_ds,
        (select tc.ma_cau from tai_lieu_phan p join tai_lieu_cau tc on tc.phan_id = p.id join dai_cau_hoi h on h.ma_cau = tc.ma_cau
          where p.tai_lieu_id = t.id and h.xoa_at is null and h.loai_cau <> 'dung_sai'
            and not exists (select 1 from dai_cau_lop l where l.nguon_ma_cau = h.ma_cau and l.xoa_at is null)
            and not exists (select 1 from kho_nhan_xet n where n.doi_tuong = 'cau' and n.ma = h.ma_cau and not exists (select 1 from kho_nhan_xet_xu_ly x where x.nhan_xet_id = n.id)) limit 1) dai
      from tai_lieu t where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = $1
       and exists (select 1 from tai_lieu_phan p join tai_lieu_cau tc on tc.phan_id = p.id join hgt_cau_hoi h on h.ma_cau = tc.ma_cau where p.tai_lieu_id = t.id and h.xoa_at is null and h.loai_cau <> 'dung_sai')
       and exists (select 1 from tai_lieu_phan p join tai_lieu_cau tc on tc.phan_id = p.id join dai_cau_hoi h on h.ma_cau = tc.ma_cau where p.tai_lieu_id = t.id and h.xoa_at is null and h.loai_cau <> 'dung_sai')
     order by t.created_at desc limit 1`, [KHOI])
  const dang = async (nhanh) => (await q(`select d.id from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id where cd.khoi = $1 and cd.nhanh = $2 order by d.id limit 1`, [KHOI, nhanh]))[0]?.id
  const dHgt = await dang('hgt'), dDai = await dang('toan')
  const [tk] = await q(`select tk.id from _khoi_quan_ly() k join tai_khoan tk on tk.nhan_su_id = k.nhan_su_id join nhan_su ns on ns.id = k.nhan_su_id
     where k.mon = 'Toán' and k.khoi = $1 and k.cap = 'truong' and ns.trang_thai = 'dang_lam' limit 1`, [KHOI])
  if (!de?.hgt || !de?.dai || !dHgt || !dDai || !tk) throw new Error('thiếu dữ liệu thử: ' + JSON.stringify({ de, dHgt, dDai, tk: !!tk }))
  console.log(`đề ${de.id} · câu Hình giải tích ${de.hgt} · câu Đại ${de.dai} · dạng hgt ${dHgt} · dạng toan ${dDai}`)
  await q(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: tk.id, role: 'authenticated' })])
  const doc = async () => q(`select * from fn_de_thi_duyet_kho($1)`, [de.id])

  if (MIG) {
    const cu = await doc()
    const eCu = await loi(() => q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'lop', 'giang')`, [de.id, de.hgt, dHgt]))
    kiem('TRƯỚC migration: câu Hình giải tích bị chặn lên Kho trên lớp', /chưa có Kho trên lớp/.test(eCu ?? ''), eCu ?? '(không lỗi)')
    const t1 = Date.now(); await c.query(fs.readFileSync(MIG, 'utf8')); console.log(`  (áp ${MIG.split(/[\\/]/).pop()} trong giao dịch: ${Date.now() - t1} ms)`)
    const moi = await doc()
    kiem(`hàm đọc cũ = mới từng dòng (${cu.length} câu)`, JSON.stringify(cu) === JSON.stringify(moi))
  }

  const [truoc] = await q(`select da_duyet, kho_chuan, (select count(*) from hgt_bdm_gan_cau g where g.ma_cau = h.ma_cau)::int gan from hgt_cau_hoi h where ma_cau = $1`, [de.hgt])
  const e1 = await loi(() => q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'lop', 'giang')`, [de.id, de.hgt, dHgt]))
  kiem('câu Hình giải tích + dạng nhánh hgt ⇒ lên Kho trên lớp không lỗi', !e1, e1 ?? '')
  const lop = await q(`select l.ma_cau, l.vai, l.da_duyet, l.dang_bai_id, l.noi_dung = h.noi_dung as dung_de, l.loi_giai is not distinct from h.loi_giai as dung_giai, l.dap_an is not distinct from h.dap_an as dung_da
      from dai_cau_lop l join hgt_cau_hoi h on h.ma_cau = l.nguon_ma_cau where l.nguon_ma_cau = $1 and l.xoa_at is null`, [de.hgt])
  kiem('đúng MỘT bản chép: dạng đã chọn, vai giảng, đã duyệt, đề + lời giải + đáp án y câu gốc',
    lop.length === 1 && lop[0].dang_bai_id === dHgt && lop[0].vai === 'giang' && lop[0].da_duyet && lop[0].dung_de && lop[0].dung_giai && lop[0].dung_da, JSON.stringify(lop))
  const [sauGoc] = await q(`select da_duyet, kho_chuan, (select count(*) from hgt_bdm_gan_cau g where g.ma_cau = h.ma_cau)::int gan from hgt_cau_hoi h where ma_cau = $1`, [de.hgt])
  kiem('câu gốc ở lại đề, không đổi (duyệt · kho chuẩn · gán dạng)', JSON.stringify(truoc) === JSON.stringify(sauGoc), JSON.stringify(sauGoc))
  const [r1] = await q(`select o_kho, lop_ma from fn_de_thi_duyet_kho($1, $2)`, [de.id, de.hgt])
  kiem('màn đề: câu hiện "đã ở Kho trên lớp" kèm mã câu lớp', r1.lop_ma.length === 1 && r1.lop_ma[0] === lop[0]?.ma_cau && (r1.o_kho === 'lop' || truoc.kho_chuan), JSON.stringify(r1))
  // ⭐ Standard cho bản chép (màn gọi ngay sau khi duyệt, khoá kho 'dai_lop' theo mã LOP…) — phải chạy được cả với dạng nhánh hgt
  const eTag = await loi(() => q(`select public.fn_kho_tag_gan('dai_lop', $1::text[], 'standard', true)`, [[lop[0]?.ma_cau]]))
  const [{ co_sao }] = await q(`select exists (select 1 from kho_cau_tag t where t.kho = 'dai_lop' and t.ma = $1 and t.tag = 'standard') co_sao`, [lop[0]?.ma_cau])
  kiem('gắn ⭐ Standard cho bản chép của câu Hình giải tích', !eTag && co_sao, eTag ?? '')
  await loi(() => q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'lop', 'giang')`, [de.id, de.hgt, dHgt]))
  const [{ n }] = await q(`select count(*)::int n from dai_cau_lop where nguon_ma_cau = $1 and xoa_at is null`, [de.hgt])
  kiem('bấm lần hai không đẻ bản chép thứ hai', n === 1, String(n))

  const e2 = await loi(() => q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'lop', 'luyen')`, [de.id, de.hgt, dDai]))
  kiem('câu Hình giải tích + dạng Đại số ⇒ chặn', /không thuộc bản đồ mới \(Hình giải tích\)/.test(e2 ?? ''), e2 ?? '(không lỗi)')
  const e3 = await loi(() => q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'lop', 'luyen')`, [de.id, de.dai, dHgt]))
  kiem('câu Đại số + dạng Hình giải tích ⇒ chặn', /không thuộc bản đồ mới \(Đại số\)/.test(e3 ?? ''), e3 ?? '(không lỗi)')
  const e4 = await loi(() => q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'lop', 'luyen')`, [de.id, de.dai, dDai]))
  const [{ nd }] = await q(`select count(*)::int nd from dai_cau_lop where nguon_ma_cau = $1 and dang_bai_id = $2 and vai = 'luyen' and da_duyet and xoa_at is null`, [de.dai, dDai])
  kiem('câu Đại số vẫn lên Kho trên lớp như cũ', !e4 && nd === 1, e4 ?? String(nd))
  if (de.hgt_ds) {
    const [cdHgt] = await q(`select id from dai_bdm_chu_de where khoi = $1 and nhanh = 'hgt' limit 1`, [KHOI])
    const e5 = await loi(() => q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'lop', 'giang')`, [de.id, de.hgt_ds, cdHgt.id]))
    kiem('câu Đúng/Sai Hình giải tích vẫn chưa lên Kho trên lớp', /Đúng\/Sai chưa đưa lên Kho trên lớp/.test(e5 ?? ''), e5 ?? '(không lỗi)')
  } else console.log('  (đề thử không có câu Đúng/Sai Hình giải tích — bỏ qua mục đó)')
  const e6 = await loi(() => q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'lop', null)`, [de.id, de.hgt, dHgt]))
  kiem('thiếu vai Giảng / Luyện ⇒ chặn', /Chọn vai/.test(e6 ?? ''), e6 ?? '(không lỗi)')
} catch (e) { sai++; console.log('LỖI', e.message) }
await q('rollback'); await c.end()
console.log(`\n${ok} đạt · ${sai} sai (đã ROLLBACK · ${Date.now() - t0} ms)`)
