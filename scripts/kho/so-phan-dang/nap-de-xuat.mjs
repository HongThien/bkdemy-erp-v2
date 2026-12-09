// SỔ PHÂN DẠNG — NẠP kết quả phân dạng vào DB dưới dạng ĐỀ XUẤT cho người duyệt (Thùy 08/12: máy chỉ đề xuất, không gán — spec-giai-bai §A3, §C6).
//   node scripts/kho/so-phan-dang/nap-de-xuat.mjs <ket_qua.json> [--mau <mau_kiem_dap_an.json>] [--ds <b1-ket_qua.json của lô Đúng/Sai>] [--ghi] [--ngoai-gio]
// Mặc định chạy thử rồi ROLLBACK. Ba ca của câu thường (kho Đại):
//   chắc một dạng  (dang_bai_id, chac = cao)                    → dai_bdm_de_xuat mức cao   (màn duyệt chọn sẵn)
//   phân vân       (dang_bai_id, chac = vua [, dang_bai_id_2])  → dai_bdm_de_xuat mức vừa + ứng viên thứ hai (không chọn sẵn)
//   để trống       (dang_bai_id = null)                         → dai_bdm_cau_thieu_dang (kèm chủ đề bước 1 nếu có) — ô trống, người tự chọn
// --ds: kết quả BƯỚC 1 của lô câu Đúng/Sai [{ma_cau, cd, chac, ly_do}] → bdm_ds_de_xuat (đề xuất CHỦ ĐỀ).
// KHÔNG BAO GIỜ ghi <kho>_bdm_gan_cau / <kho>_bdm_kho_ds, không đụng da_duyet. Không đè: câu đã có dạng / đã có đề xuất / đã ở bảng thiếu dạng thì bỏ qua.
// Thay bdm-b3-nap-de-xuat.mjs + bdm-b3-ghi-de-xuat.mjs (luồng cũ: mức cao gán thẳng) cho lượt đề xuất dạng của đề ⭐ Standard (spec-kho-cau-hoi §19).
import { readFileSync } from 'node:fs'
import pg from 'pg'
import { bien } from '../cau-hinh.mjs'
import { lanDeXuat } from '../trung/lan-de-xuat.mjs'

const args = process.argv.slice(2)
const GHI = args.includes('--ghi')
const coGiaTri = new Set(['--mau', '--ds'])
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null }
const f = args.find((a, i) => !a.startsWith('--') && !coGiaTri.has(args[i - 1]))
if (!f && !opt('--ds')) { console.error('Dùng: node scripts/kho/so-phan-dang/nap-de-xuat.mjs <ket_qua.json> [--mau <file>] [--ds <b1-ket_qua.json>] [--ghi] [--ngoai-gio]'); process.exit(2) }
// Giờ học sinh dùng app (17–22 h VN): không ghi lô (CLAUDE §2.0 K22) — trừ khi người chạy cố ý thêm --ngoai-gio
const gioVN = (new Date().getUTCHours() + 7) % 24
if (GHI && gioVN >= 17 && gioVN < 22 && !args.includes('--ngoai-gio')) { console.error(`Đang ${gioVN} giờ (17–22 h là giờ học sinh dùng app) — không ghi lô lúc này. Chạy thử (bỏ --ghi) thì được.`); process.exit(2) }

const mau = opt('--mau') ? JSON.parse(readFileSync(opt('--mau'), 'utf8')) : {}
const kq = f ? JSON.parse(readFileSync(f, 'utf8')).filter((r) => !(r.ma_cau in mau)) : []
const co = kq.filter((r) => r.dang_bai_id).map((r) => ({ ...r, chac: r.chac === 'cao' ? 'cao' : 'vua' }))
const trong = kq.filter((r) => !r.dang_bai_id && !/^CHƯA CHẠY BƯỚC 2/.test(r.ly_do ?? ''))
const chuaChay = kq.length - co.length - trong.length
const ds = opt('--ds') ? JSON.parse(readFileSync(opt('--ds'), 'utf8')).filter((r) => /^NCD\d+$/.test(r.cd ?? '')) : []
console.log(`câu thường: ${kq.length} — chắc một dạng ${co.filter((r) => r.chac === 'cao').length} · phân vân ${co.filter((r) => r.chac === 'vua').length} (có ứng viên thứ hai ${co.filter((r) => r.chac === 'vua' && r.dang_bai_id_2).length}) · để trống ${trong.length}${chuaChay ? ` · CHƯA CHẠY BƯỚC 2 (bỏ qua) ${chuaChay}` : ''}${opt('--ds') ? ` · Đúng/Sai có chủ đề: ${ds.length}` : ''}`)

const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? bien('DATABASE_URL')?.gia_tri })
await c.connect()
await c.query(`set statement_timeout = '120s'; set lock_timeout = '5s'`)
await c.query('begin')
try {
  const a = await c.query(`
    insert into dai_bdm_de_xuat (ma_cau, dang_bai_id, chac, ly_do, nguon, dang_bai_id_2, ly_do_2)
    select t.ma_cau, t.db, t.chac, t.ly, 'ai', d2.id, case when d2.id is not null then t.ly2 end
      from unnest($1::text[], $2::text[], $3::text[], $4::text[], $5::text[], $6::text[]) t(ma_cau, db, chac, ly, db2, ly2)
      join dai_cau_hoi q on q.ma_cau = t.ma_cau and q.xoa_at is null and q.loai_cau is distinct from 'dung_sai'
      join dai_bdm_dang_bai d on d.id = t.db
      left join dai_bdm_dang_bai d2 on d2.id = t.db2 and t.chac = 'vua' and t.db2 <> t.db
     where not exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = t.ma_cau)
       and not exists (select 1 from dai_bdm_cau_thieu_dang x where x.ma_cau = t.ma_cau)
    on conflict (ma_cau) do nothing`,
    [co.map((x) => x.ma_cau), co.map((x) => x.dang_bai_id), co.map((x) => x.chac), co.map((x) => x.ly_do ?? ''), co.map((x) => x.dang_bai_id_2 ?? null), co.map((x) => x.ly_do_2 ?? '')])
  const b = await c.query(`
    insert into dai_bdm_cau_thieu_dang (ma_cau, ly_do, nguon, chu_de_id)
    select t.ma_cau, coalesce(nullif(btrim(t.ly), ''), 'AI không xếp được'), 'ai', cd.id
      from unnest($1::text[], $2::text[], $3::text[]) t(ma_cau, ly, cd)
      join dai_cau_hoi q on q.ma_cau = t.ma_cau and q.xoa_at is null and q.loai_cau is distinct from 'dung_sai'
      left join dai_bdm_chu_de cd on cd.id = t.cd
     where not exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = t.ma_cau)
       and not exists (select 1 from dai_bdm_de_xuat x where x.ma_cau = t.ma_cau)
    on conflict (ma_cau) do nothing`, [trong.map((x) => x.ma_cau), trong.map((x) => x.ly_do ?? ''), trong.map((x) => x.cd ?? null)])
  const d = await c.query(`
    insert into bdm_ds_de_xuat (kho, ma_cau, chu_de_id, chac, ly_do, nguon)
    select 'dai', t.ma_cau, cd.id, case when t.chac = 'cao' then 'cao' else 'vua' end, t.ly, 'ai'
      from unnest($1::text[], $2::text[], $3::text[], $4::text[]) t(ma_cau, cd, chac, ly)
      join dai_cau_hoi q on q.ma_cau = t.ma_cau and q.xoa_at is null and q.loai_cau = 'dung_sai'
      join dai_bdm_chu_de cd on cd.id = t.cd
     where not exists (select 1 from dai_bdm_kho_ds k where k.ma_cau in (t.ma_cau, coalesce(q.parent_ma_cau, t.ma_cau)))
    on conflict (kho, ma_cau) do nothing`, [ds.map((x) => x.ma_cau), ds.map((x) => x.cd), ds.map((x) => x.chac ?? 'vua'), ds.map((x) => x.ly_do ?? '')])
  const lan = await lanDeXuat(c)   // một nhóm trùng chỉ phân dạng một bản ⇒ lan sang các bản cùng nhóm còn chờ (spec-kho-cau-hoi §20.4)
  if (lan.de_xuat + lan.de_trong + lan.dung_sai) console.log(`lan sang bản trùng: đề xuất dạng ${lan.de_xuat} · để trống ${lan.de_trong} · Đúng/Sai ${lan.dung_sai}`)
  console.log(`nạp: đề xuất dạng ${a.rowCount}/${co.length} · thiếu dạng (để trống) ${b.rowCount}/${trong.length}${opt('--ds') ? ` · đề xuất chủ đề Đúng/Sai ${d.rowCount}/${ds.length}` : ''}  (phần chênh = câu đã có dạng / đã có đề xuất / đã xoá / mã không có trong bản đồ)`)
  const [{ n }] = (await c.query(`select count(*)::int n from dai_bdm_gan_cau g where g.ma_cau = any($1) and g.at = now()`, [kq.map((x) => x.ma_cau)])).rows
  if (n) throw new Error(`có ${n} dòng gán dạng mới sinh trong lượt này — script này không được gán; dừng.`)
  await c.query(GHI ? 'commit' : 'rollback')
  console.log(GHI ? '✔ ĐÃ GHI — người duyệt mở đề ở Kho đề thi để duyệt' : '↩ ROLLBACK (chạy thử) — thêm --ghi để ghi thật')
} catch (e) { await c.query('rollback'); console.error('LỖI → rollback:', e.message); process.exitCode = 1 }
await c.end()
