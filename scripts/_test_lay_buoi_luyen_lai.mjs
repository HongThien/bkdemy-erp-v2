// Test "📥 Lấy buổi từ lớp khác" chép đủ 3 phần BTVN (mig 202612091531, spec-builder §3.2): MỘT transaction rồi ROLLBACK.
// Không để lại gì trên DB: dựng các giáo trình thử, lấy buổi thật có phần luyện lại sang, mọi thao tác chạy trên bản thử.
// Chạy: node scripts/_test_lay_buoi_luyen_lai.mjs   (thêm --da-ap nếu migration đã áp)
import pg from 'pg'
import fs from 'fs'

const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split('\n').filter((l) => /^[A-Z_]+=/.test(l))
  .map((l) => [l.split('=')[0], l.slice(l.indexOf('=') + 1).trim().replace(/^"|"$/g, '')]))
const MIG = 'supabase/migrations/202612091531_lay_buoi_chep_luyen_lai.sql'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL || env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await c.connect()

let ok = 0, fail = 0
const kiem = (ten, dk, chiTiet = '') => { if (dk) { ok++; console.log('  ✔', ten) } else { fail++; console.log('  ✘', ten, chiTiet) } }
const q = async (sql, args) => (await c.query(sql, args)).rows
const bang = (a, b) => JSON.stringify(a) === JSON.stringify(b)

try {
  await c.query('begin')
  await c.query("set local statement_timeout = '90s'")
  const [ad] = await q("select tk.id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where lower(ns.email) = 'admin@gmail.com' limit 1")
  await q("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: ad.id, role: 'authenticated', email: 'admin@gmail.com' })])

  // Buổi thật N có ô luyện lại CẢ 2 bậc, hai buổi được luyện lại nằm trong chính giáo trình đó
  const [s] = await q(`
    select t.id tl, t.khoi, t.mon, t.nhanh, t.theme, b.id n,
           (select k.lui_buoi from tai_lieu_phan k where k.cha_id = b.id and k.loai_phan = 'ontap_nhom' and k.lui_bac = 1 limit 1) n1,
           (select k.lui_buoi from tai_lieu_phan k where k.cha_id = b.id and k.loai_phan = 'ontap_nhom' and k.lui_bac = 2 limit 1) n2
      from tai_lieu t join tai_lieu_phan b on b.tai_lieu_id = t.id and b.loai_phan = 'buoi'
     where t.ban_do = 'moi' and t.loai = 'giao_trinh' and t.luu_tru_tu is null and t.mon = 'Toán'
       and (select count(distinct k.lui_bac) from tai_lieu_phan k join tai_lieu_phan lb on lb.id = k.lui_buoi and lb.tai_lieu_id = t.id
             where k.cha_id = b.id and k.loai_phan = 'ontap_nhom' and k.lui_bac is not null
               and exists (select 1 from tai_lieu_cau tc where tc.phan_id = k.id)) = 2
       and (select count(distinct k.lui_buoi) from tai_lieu_phan k where k.cha_id = b.id and k.loai_phan = 'ontap_nhom' and k.lui_bac is not null) = 2
     order by t.updated_at desc limit 1`)
  kiem('có buổi thật có ô luyện lại cả 2 bậc', !!s?.n1 && !!s?.n2)
  // ô nguồn: (bậc, nhóm) → câu
  const oNguon = await q(`
    select k.lui_bac bac, k.ref_ma nhom, array(select tc.ma_cau from tai_lieu_cau tc where tc.phan_id = k.id order by tc.thu_tu, tc.id) caus
      from tai_lieu_phan k where k.cha_id = $1 and k.loai_phan = 'ontap_nhom' and k.lui_bac is not null order by k.lui_bac, k.thu_tu, k.id`, [s.n])
  const cauLuiNguon = [...new Set(oNguon.flatMap((o) => o.caus))]
  console.log(`  buổi nguồn K${s.khoi}: ${oNguon.length} ô luyện lại · ${cauLuiNguon.length} câu`)

  const taoTl = async (ten) => (await q(
    `insert into tai_lieu (loai, ten, khoi, mon, nhanh, theme, cau_hinh, ban_do) values ('giao_trinh', $1, $2, $3, $4, $5, '{}', 'moi') returning id`,
    [ten, s.khoi, s.mon, s.nhanh, s.theme]))[0].id
  const lay = async (buoi, tl) => (await q('select * from public.fn_tl_bdm_copy_buoi($1, $2, $3)', [buoi, tl, null]))[0]
  const oDich = async (buoi) => q(`
    select k.lui_bac bac, k.lui_buoi lui, k.ref_ma nhom, k.thu_tu, array(select tc.ma_cau from tai_lieu_cau tc where tc.phan_id = k.id order by tc.thu_tu, tc.id) caus
      from tai_lieu_phan k where k.cha_id = $1 and k.loai_phan = 'ontap_nhom' and k.lui_bac is not null order by k.lui_bac, k.thu_tu, k.id`, [buoi])
  const khung = async (tl, buoi) => (await q('select public.fn_tl_bdm_btvn_khung($1) j', [tl]))[0].j.buoi[buoi]

  // ── TRƯỚC khi áp: hành vi cũ (không chép ô nào) ──
  let phanCu = null
  if (!process.argv.includes('--da-ap')) {
    await c.query('savepoint cu')
    const T0 = await taoTl('[THỬ] trước mig')
    await lay(s.n2, T0); await lay(s.n1, T0)
    const r0 = await lay(s.n, T0)
    phanCu = r0
    kiem('TRƯỚC mig: lấy buổi không chép ô luyện lại nào', (await oDich(r0.buoi_moi_id)).length === 0)
    await c.query('rollback to savepoint cu')
    await c.query(fs.readFileSync(MIG, 'utf8')); console.log('✔ migration áp được (trong transaction)')
    await c.query(fs.readFileSync(MIG, 'utf8')); console.log('✔ áp lần 2 không lỗi (idempotent)')
  }

  // ── A. giáo trình đích có đủ 2 buổi trước (lấy lần lượt N-2, N-1, N) ⇒ đủ 3 phần ──
  const TA = await taoTl('[THỬ] lấy buổi — đủ 2 buổi trước')
  const a2 = (await lay(s.n2, TA)).buoi_moi_id
  const a1 = (await lay(s.n1, TA)).buoi_moi_id
  const rA = await lay(s.n, TA)
  const oA = await oDich(rA.buoi_moi_id)
  kiem('A: số ô luyện lại = số ô của buổi nguồn', oA.length === oNguon.length, `${oA.length} vs ${oNguon.length}`)
  kiem('A: từng ô đúng bậc · nhóm · câu · thứ tự câu như nguồn', bang(oA.map((o) => [o.bac, o.nhom, o.caus]), oNguon.map((o) => [o.bac, o.nhom, o.caus])))
  kiem('A: ô trỏ sang buổi của GIÁO TRÌNH ĐÍCH (bậc 1 = buổi vừa lấy trước, bậc 2 = trước nữa)',
    oA.every((o) => o.lui === (o.bac === 1 ? a1 : a2)))
  kiem('A: thu_tu của ô theo công thức ô soạn tay (900000 + bậc × 1000 + vị trí nhóm)', oA.every((o) => Math.floor(o.thu_tu / 1000) === 900 + o.bac))
  const kA = await khung(TA, rA.buoi_moi_id)
  kiem('A: builder đọc được — không có khối đỏ "không còn khớp"', kA.le.length === 0)
  kiem('A: builder hiện đủ câu ở 2 phần luyện lại', kA.lui.length === 2 && kA.lui.flatMap((l) => l.nhom.flatMap((o) => o.caus)).length === cauLuiNguon.length)
  if (phanCu) kiem('A: số phần / số câu trả về tăng đúng bằng phần luyện lại', rA.so_phan === phanCu.so_phan + oNguon.length && rA.so_cau === phanCu.so_cau + cauLuiNguon.length,
    `${rA.so_phan}/${rA.so_cau} vs ${phanCu.so_phan}+${oNguon.length}/${phanCu.so_cau}+${cauLuiNguon.length}`)
  // cấu hình in theo câu của câu luyện lại đi theo
  const [ch] = await q(`select (select cau_hinh from tai_lieu where id = $1) nguon, (select cau_hinh from tai_lieu where id = $2) dich`, [s.tl, TA])
  const khoaIn = ['btvnLinesByCau', 'colByCau', 'hinhCheDoByCau', 'anhMmByCau', 'anhPctByCau', 'anhPhaiByCau', 'nhanhByCau']
  const coCh = khoaIn.flatMap((k) => cauLuiNguon.filter((m) => ch.nguon?.[k]?.[m] !== undefined).map((m) => [k, m]))
  kiem(`A: cấu hình in theo câu của câu luyện lại được chép (${coCh.length} mục)`, coCh.every(([k, m]) => bang(ch.dich?.[k]?.[m], ch.nguon[k][m])))
  // ô chép dùng được như ô soạn tay: đặt lại đúng bộ câu đó không lỗi, gán lớp đọc theo phần luyện lại của buổi
  const o1 = oA[0]
  await q('select public.fn_tl_bdm_dat_cau_lui($1, $2, $3, $4, $5)', [TA, rA.buoi_moi_id, o1.lui, o1.nhom, o1.caus])
  kiem('A: fn_tl_bdm_dat_cau_lui nhận ô chép như ô soạn tay', bang((await oDich(rA.buoi_moi_id)).map((o) => o.caus), oA.map((o) => o.caus)))

  // ── B. giáo trình đích rỗng ⇒ không có buổi trước ⇒ không chép ô nào (như cũ) ──
  const TB = await taoTl('[THỬ] lấy buổi — đích rỗng')
  const rB = await lay(s.n, TB)
  kiem('B: đích không có buổi trước ⇒ 0 ô luyện lại', (await oDich(rB.buoi_moi_id)).length === 0)

  // ── C. đích chỉ có buổi N-2 ⇒ ô của nhóm buổi N-2 dời lên bậc 1; nhóm chỉ có ở N-1 ⇒ không chép ──
  const TC = await taoTl('[THỬ] lấy buổi — thiếu buổi liền trước')
  const c2 = (await lay(s.n2, TC)).buoi_moi_id
  const rC = await lay(s.n, TC)
  const oC = await oDich(rC.buoi_moi_id)
  const nhomN2 = (await q(`select array_agg(n.ref_ma) a from tai_lieu_phan n where n.cha_id = $1 and n.loai_phan = 'nhom'`, [s.n2]))[0].a ?? []
  const mongNhom = [...new Set(oNguon.filter((o) => nhomN2.includes(o.nhom)).map((o) => o.nhom))].sort()
  kiem('C: chỉ chép ô của nhóm có trong buổi trước của đích', bang([...new Set(oC.map((o) => o.nhom))].sort(), mongNhom), JSON.stringify(oC.map((o) => o.nhom)))
  kiem('C: ô gắn vào buổi đích duy nhất, bậc tính theo giáo trình đích (= 1)', oC.every((o) => o.lui === c2 && o.bac === 1))
  kiem('C: builder không có khối đỏ', (await khung(TC, rC.buoi_moi_id)).le.length === 0)

  // ── D. câu luyện lại đã có sẵn trong giáo trình đích ⇒ bỏ câu đó (học sinh không gặp 2 lần) ──
  const TD = await taoTl('[THỬ] lấy buổi — câu đã có ở đích')
  const d2 = (await lay(s.n2, TD)).buoi_moi_id
  const d1 = (await lay(s.n1, TD)).buoi_moi_id
  const cauTrung = oNguon[0].caus[0]
  await q(`insert into tai_lieu_cau (phan_id, ma_cau, thu_tu)
           select x.id, $2, 9999 from tai_lieu_phan x join tai_lieu_phan n on n.id = x.cha_id where n.cha_id = $1 and x.loai_phan = 'btvn_nhom' order by x.thu_tu limit 1`, [d2, cauTrung])
  const coChen = (await q(`select count(*)::int n from tai_lieu_phan p join tai_lieu_cau tc on tc.phan_id = p.id where p.tai_lieu_id = $1 and tc.ma_cau = $2`, [TD, cauTrung]))[0].n
  const rD = await lay(s.n, TD)
  const oD = await oDich(rD.buoi_moi_id)
  if (coChen === 1) {
    kiem('D: câu đã có trong giáo trình đích không được chép vào ô luyện lại', !oD.flatMap((o) => o.caus).includes(cauTrung))
    kiem('D: các câu còn lại vẫn được chép', oD.flatMap((o) => o.caus).length === cauLuiNguon.length - 1, `${oD.flatMap((o) => o.caus).length} vs ${cauLuiNguon.length - 1}`)
    const [dem] = await q(`select count(*)::int n, count(distinct tc.ma_cau)::int d from tai_lieu_phan p join tai_lieu_cau tc on tc.phan_id = p.id
                            where p.tai_lieu_id = $1 and tc.ma_cau = any($2)`, [TD, cauLuiNguon])
    kiem('D: không câu luyện lại nào xuất hiện 2 lần trong giáo trình đích', dem.n === dem.d, `${dem.n} dòng / ${dem.d} câu`)
  } else console.log('  (bỏ qua D: buổi thử không có phần BTVN nhóm để chèn câu)')
  void d1

  // ── E. đường Nhân bản (bộ chép với map) không đổi: buổi được trỏ tới không nằm trong map ⇒ không chép ô ──
  const TE = await taoTl('[THỬ] bộ chép có map')
  await lay(s.n2, TE); await lay(s.n1, TE)
  const [rE] = await q(`select * from public._tl_bdm_chep_buoi($1, $2, null, '{}'::jsonb)`, [s.n, TE])
  kiem('E: bộ chép với map rỗng (đường Nhân bản) không tự gắn ô theo nhóm', (await oDich(rE.buoi_moi_id)).length === 0)

  // ── F. giáo trình nguồn không bị đụng ──
  const oNguonSau = await q(`
    select k.lui_bac bac, k.ref_ma nhom, array(select tc.ma_cau from tai_lieu_cau tc where tc.phan_id = k.id order by tc.thu_tu, tc.id) caus
      from tai_lieu_phan k where k.cha_id = $1 and k.loai_phan = 'ontap_nhom' and k.lui_bac is not null order by k.lui_bac, k.thu_tu, k.id`, [s.n])
  kiem('F: phần luyện lại của buổi nguồn giữ nguyên', bang(oNguonSau, oNguon))
} catch (e) {
  fail++; console.log('  ✘ LỖI:', e.message)
} finally {
  await c.query('rollback')
  await c.end()
  console.log(`\n${fail === 0 ? '✔' : '✘'} ${ok} đạt · ${fail} hỏng — đã ROLLBACK, DB không đổi`)
  process.exit(fail === 0 ? 0 : 1)
}
