// Thử migration 3 (mô hình vào luồng bổ trợ) trong MỘT giao dịch rồi ROLLBACK. Chỉ gọi hàm ĐỌC + hàm ghi ở nhánh chắc chắn raise trước khi ghi.
// Dùng: node thu5.mjs <file .sql>
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(process.cwd() + '/')
const pg = require('pg')
const env = Object.fromEntries(readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const db = new pg.Client({ connectionString: env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await db.connect()
const sql = readFileSync(process.argv[2], 'utf8')
const J = (x) => JSON.stringify(x)
const in1 = (t, rows) => { console.log('\n### ' + t); console.log((rows ?? []).slice(0, 40).map(J).join('\n') || '(không dòng)') }
const q = async (s, p) => (await db.query(s, p)).rows
try {
  await db.query('begin'); await db.query(`set local statement_timeout = '10min'`)
  // người gọi: một nhân sự có phạm vi Toán K7 + K8 + K9 (chỉ để các hàm ĐỌC có cổng quyền chạy được; mọi thứ rollback)
  let uid = null
  for (const r of await q(`select tk.id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where ns.trang_thai = 'dang_lam' order by tk.created_at limit 60`)) {
    await db.query(`select set_config('request.jwt.claims', $1, true)`, [J({ sub: r.id, role: 'authenticated' })])
    const ok = (await q(`select public._btk_la_tk('Toán','7') and public._btk_la_tk('Toán','8') and public._btk_la_tk('Toán','9') ok`))[0].ok
    if (ok) { uid = r.id; break }
  }
  console.log('người gọi thử có phạm vi Toán K7–K9:', uid ? 'có' : 'KHÔNG TÌM THẤY')
  if (!uid) throw new Error('không có người gọi thử')

  const hsMh = (await q(`select distinct d.hoc_sinh_id from dang_yeu_hien_tai d, jsonb_array_elements(d.nhom) e where d.mon = 'Toán' and e->>'nhom' like 'MH.%'`)).map((r) => r.hoc_sinh_id)
  const hsKhac = (await q(`select d.hoc_sinh_id from dang_yeu_hien_tai d where d.mon = 'Toán' and not (d.nhom::text like '%MH.%') and exists (select 1 from hoc_sinh_lop hl join lop l on l.id = hl.lop_id where hl.hoc_sinh_id = d.hoc_sinh_id and hl.trang_thai = 'dang_hoc' and l.trang_thai = 'dang_hoc' and l.mon = 'Toán') order by d.hoc_sinh_id limit 40`)).map((r) => r.hoc_sinh_id)
  const hsCoLop = (await q(`select distinct hl.hoc_sinh_id from hoc_sinh_lop hl join lop l on l.id = hl.lop_id where hl.hoc_sinh_id = any($1::uuid[]) and hl.trang_thai = 'dang_hoc' and l.trang_thai = 'dang_hoc' and l.mon = 'Toán'`, [hsMh])).map((r) => r.hoc_sinh_id)
  const mau = [...hsCoLop, ...hsKhac]
  const hsL1 = (await q(`select distinct d.hoc_sinh_id from bo_tro_de_xuat d where d.mon = 'Toán' and d.trang_thai = 'da_duyet' and d.muc = 1 and d.duyet_at >= now() - interval '21 days' limit 80`)).map((r) => r.hoc_sinh_id)
  const ma = (await q(`select distinct ma_dang from bo_tro_yeu_dang where created_at >= now() - interval '60 days' union select ma from hinh_baitoan union select ma_bai from hinh_hoc_bai union (select id from dai_bdm_dang_bai limit 300) union (select ma_dang from dai_ban_do limit 300) union (select ma_dang from hgt_ban_do limit 100)`)).map((r) => r.ma_dang)
  console.log(`mẫu: ${hsCoLop.length} em có mô hình yếu + ${hsKhac.length} em khác · ${hsL1.length} em L1 · ${ma.length} mã dạng`)

  const chup = async () => {
    const o = {}
    const t0 = Date.now()
    o.nhanh = J(await q(`select m, public._kho_nhanh_cua_dang('Toán', m) n, public._kho_ten_dang('Toán', m) t from unnest($1::text[]) m order by 1`, [ma]))
    o.t_nhanh = Date.now() - t0
    o.nhom = {}; o.goiy = {}; o.tatca = {}; o.chot = {}; o.dtn = {}
    for (const h of mau) {
      o.nhom[h] = await q(`select ma, ten, cha, round(score, 4) s, n, muc, tin from public._btk_nhom_hs(array[$1::uuid], 'Toán') order by ma`, [h])
      o.goiy[h] = (await q(`select public.fn_btk_goi_y($1, 'Toán') j`, [h]))[0].j
      o.tatca[h] = (await q(`select public.fn_btk_goi_y_tat_ca($1, 'Toán') j`, [h]))[0].j
    }
    for (const h of hsL1) o.chot[h] = J(await q(`select * from public._btnhe_dang_chot($1, 'Toán') order by thu_tu`, [h]))
    o.dtn = J(await q(`select hoc_sinh_id, ma_dang, round(score, 4) s, n, nhom_id from public._btyeu_dang_theo_nhom($1::uuid[], 'Toán', null, null, null) order by 1, 2`, [mau.slice(0, 20)]))
    o.ny = J(await q(`select hoc_sinh_id, nhom, ten_nhom, round(score, 4) s, n from public._nhom_yeu_tai_lo($1::uuid[], 'Toán', null) order by 1, 2`, [mau.slice(0, 20)]))
    o.mastery = J(await q(`select hoc_sinh_id, cap, nut, round(score, 6) s, n, muc, tin from public._mastery_lan_cap(public._mastery_bdm_bat(), $1::uuid[], true, null, null, array['dang','nhom','chuyen_de','chu_de'], 5, 5, 3) order by 1, 2, 3`, [mau.slice(0, 20)]))
    const t1 = Date.now(); o.view = (await q(`select (select count(*) from hmh_ban_do) bd, (select count(*) from hmh_cau_hoi) cau`))[0]; o.t_view = Date.now() - t1
    const t2 = Date.now(); await q(`select * from hmh_cau_hoi where ma_cau = 'BT.08.072.01'`); await q(`select ma_cau from hmh_cau_hoi where dang_chinh = 'BT.08.072.01'`); await q(`select ten_dang from hmh_ban_do where ma_dang = 'BT.08.072.01'`); o.t_tra = Date.now() - t2
    return o
  }
  const cu = await chup()
  await db.query(sql); console.log('đã áp migration 3 trong giao dịch')
  const moi = await chup()

  // ── không hồi quy
  const A = JSON.parse(cu.nhanh), B = JSON.parse(moi.nhanh)
  console.log('\n### KHÔNG HỒI QUY')
  console.log('registry: mã đổi nhánh / tên:', A.filter((x, i) => J(x) !== J(B[i])).length, '/', A.length, `· ${cu.t_nhanh} → ${moi.t_nhanh} ms`)
  console.log('_btnhe_dang_chot đổi:', hsL1.filter((h) => cu.chot[h] !== moi.chot[h]).length, '/', hsL1.length)
  console.log('_btyeu_dang_theo_nhom đổi:', cu.dtn !== moi.dtn, '· _nhom_yeu_tai_lo đổi:', cu.ny !== moi.ny, '· mastery 20 em đổi:', cu.mastery !== moi.mastery)
  let mat = 0, them = 0, themKhongMh = 0, goiyLech = 0
  for (const h of mau) {
    const a = new Map(cu.nhom[h].map((r) => [r.ma, J(r)])), b = new Map(moi.nhom[h].map((r) => [r.ma, J(r)]))
    for (const [k, v] of a) if (b.get(k) !== v) mat++
    for (const k of b.keys()) if (!a.has(k)) { them++; if (!k.startsWith('MH.')) themKhongMh++ }
    // popup: bỏ các mục mô hình ở bản mới rồi so với bản cũ — phần còn lại phải y nguyên (trừ 5 nhóm thấp nhất có thể bị mô hình chen vào)
    const loc = (j) => J((j ?? []).filter((x) => !String(x.ma).startsWith('MH.')))
    if (loc(cu.tatca[h]) !== loc(moi.tatca[h])) goiyLech++
  }
  console.log(`_btk_nhom_hs: dòng cũ mất/đổi ${mat} · dòng thêm ${them} (không phải mô hình: ${themKhongMh}) · fn_btk_goi_y_tat_ca lệch phần không-mô-hình: ${goiyLech}/${mau.length}`)
  console.log('view: ', J(cu.view), '→', J(moi.view), `· đếm cả view ${cu.t_view} → ${moi.t_view} ms · 3 lượt tra theo mã nốt ${cu.t_tra} → ${moi.t_tra} ms`)

  // ── hành vi mới
  console.log('\n### HÀNH VI MỚI')
  in1('kho câu theo mô hình (hmh_cau_hoi)', await q(`select c.dang_chinh, b.ten_dang, count(*) bai, count(*) filter (where c.kho_chuan) dung_duoc, count(*) filter (where c.kho_chuan and c.anh_de is not null) co_hinh, count(*) filter (where c.xoa_at is not null) bo_qua
     from hmh_cau_hoi c join hmh_ban_do b on b.ma_dang = c.dang_chinh where c.dang_chinh like 'MH.%' group by 1, 2 order by 1`))
  const t3 = Date.now(); const chon = (await q(`select public._btyeu_chon_cau_giay('hmh_cau_hoi', m, null, '{}', 2, 2) luyen, public._btyeu_chon_cau_giay('hmh_cau_hoi', m, null, '{}', 2, 0) test, m from unnest(array['MH.128','MH.129','MH.072','MH.085','MH.124','MH.126','MH.132']) m`))
  in1(`chọn bài cho phiếu luyện (2 bài, chừa 2) / test (${Date.now() - t3} ms cho 14 lượt chọn)`, chon)
  in1('mẫu 1 câu = 1 bài kho', await q(`select ma_cau, dang_chinh, loai_cau, kho_chuan, da_duyet, left(noi_dung, 220) noi_dung, left(loi_giai, 160) loi_giai, anh_de is not null co_hinh, anh_dap_an is not null co_hinh_lg from hmh_cau_hoi where ma_cau = $1`, [chon[0].luyen?.[0] ?? 'HLB00813']))
  in1('registry + cờ + quy dạng', await q(`select public._kho_nhanh_cua_dang('Toán','MH.128') nhanh, public._kho_ten_dang('Toán','MH.128') ten, public._btyeu_la_hinh_mh('MH.128') la_hinh, public._btyeu_la_hinh_mh('NDB00001') la_hinh_dai, public._do_o_quy(true, false, 'HLB00813', 'MH.128') quy_dang, public._kho_cau_tbl('Toán', public._kho_nhanh_cua_dang('Toán','MH.128')) cautbl, public._kho_dang_da_xoa_mem('MH.128') xoa_mem`))
  const em = hsCoLop[0]
  if (em) {
    const g = moi.goiy[em]
    console.log(`\n### popup của 1 em có mô hình yếu: so_nhom_do ${g.so_nhom_do} · so_nhom_yeu ${g.so_nhom_yeu} · dang_yeu ${g.dang_yeu} (cũ: ${cu.goiy[em].so_nhom_do} · ${cu.goiy[em].so_nhom_yeu} · ${cu.goiy[em].dang_yeu})`)
    for (const n of g.nhom) console.log('   ', J(n))
    const mh = moi.nhom[em].find((r) => r.ma.startsWith('MH.'))
    in1(`xổ dạng của ${mh.ma} (fn_btk_dang_nhom)`, [(await q(`select public.fn_btk_dang_nhom($1, 'Toán', $2) j`, [em, mh.ma]))[0].j])
    in1('xổ dạng của 1 nhóm Đại (phải như cũ)', [(await q(`select public.fn_btk_dang_nhom($1, 'Toán', $2) j`, [em, (moi.nhom[em].find((r) => r.ma.startsWith('NNB')) ?? {}).ma ?? 'x']))[0].j].map((j) => ({ so_dang: j.length, dau: j[0] })))
    // fn_btk_luu: nhánh RAISE trước khi ghi — chứng minh câu lệnh đã sửa chạy được
    for (const [nhan, nhom] of [['nhóm không có trong bản đồ', ['KHONG_CO']]]) {
      await db.query('savepoint s1')
      try { await db.query(`select public.fn_btk_luu(null, $1, 'Toán', $2::text[], 2, 2, '')`, [em, nhom]); console.log('fn_btk_luu', nhan, ': KHÔNG raise (không mong)') }
      catch (e) { console.log(`fn_btk_luu [${nhan}] →`, e.message) }
      await db.query('rollback to savepoint s1')
    }
    { // fn_btk_luu: chạy riêng câu chụp nhóm (đoạn đã sửa) dưới dạng SELECT thuần
      const dl = (await q(`select pg_get_functiondef('public.fn_btk_luu(uuid,uuid,text,text[],integer,integer,text)'::regprocedure) d`))[0].d
      const a0 = dl.indexOf("select jsonb_agg(jsonb_build_object('ma', x.ma,"), a1 = dl.indexOf('if v_nhom is null then')
      if (a0 < 0 || a1 < 0) throw new Error('không tách được đoạn chụp nhóm của fn_btk_luu')
      const dn = dl.slice(a0, a1).replace(/into v_nhom/, '').replaceAll('p_nhom', '$2::text[]').replaceAll('p_hs', '$1::uuid').replaceAll('p_mon', `'Toán'::text`).replace(/;s*$/, '')
      in1('lưu đề xuất: ảnh chụp nhóm sẽ ghi (tick mô hình + 1 nhóm Đại)', await q(dn, [em, [mh.ma, (moi.nhom[em].find((r) => r.ma.startsWith('NNB')) ?? {}).ma].filter(Boolean)]))
    }
    // _btk_duyet_chay: chạy riêng câu chọn dạng (đoạn đã sửa) dưới dạng SELECT thuần
    const d = (await q(`select pg_get_functiondef('public._btk_duyet_chay(uuid)'::regprocedure) d`))[0].d
    const i0 = d.indexOf('with dg as ('), i1 = d.indexOf(',\n  ins as (')
    if (i0 < 0 || i1 < 0) throw new Error('không tách được đoạn chọn dạng của _btk_duyet_chay')
    const doan = d.slice(i0, i1).replaceAll('v.hoc_sinh_id', '$1::uuid').replaceAll('v_nhom', '$2::text[]').replaceAll('v.mon', `'Toán'::text`) + ' select ma_dang, round(score, 2) s, n, muc, nhom, rn from chon order by nhom, rn'
    const dai = (moi.nhom[em].filter((r) => r.ma.startsWith('NNB')).sort((a, b) => a.s - b.s)[0] ?? {}).ma
    in1(`duyệt: tick [${mh.ma}${dai ? ', ' + dai : ''}] ⇒ dạng đổ vào case`, await q(doan, [em, [mh.ma, dai].filter(Boolean)]))
    in1('tên dạng trong case sẽ hiện', await q(`select public._kho_ten_dang('Toán', $1) ten`, [mh.ma]))
  }
  await db.query('rollback'); console.log('\nĐÃ ROLLBACK — DB không đổi.')
} catch (e) {
  console.log('LỖI:', e.message, e.where ? '\n' + String(e.where).slice(0, 400) : '')
  await db.query('rollback').catch(() => {}); console.log('ĐÃ ROLLBACK.')
}
await db.end()
