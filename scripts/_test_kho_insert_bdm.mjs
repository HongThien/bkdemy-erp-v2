// Kiểm _kho_insert.mjs ở BẢN ĐỒ MỚI (26/10) — mọi thứ trong 1 transaction rồi ROLLBACK, không ghi gì.
// Chạy từ gốc repo: node scripts/_test_kho_insert_bdm.mjs
import fs from 'fs'
import { createRequire } from 'module'
import { insertCauBatch } from './_kho_insert.mjs'
const pg = createRequire(process.cwd() + '/package.json')('pg')
const env = fs.readFileSync('.env', 'utf8')
const c = new pg.Client({ connectionString: env.match(/^DATABASE_URL=(.*)$/m)[1].trim(), ssl: { rejectUnauthorized: false } })
await c.connect()
const q = async (s, p) => (await c.query(s, p)).rows
let ok = 0, sai = 0
const kiem = (ten, dk, them = '') => { if (dk) ok++; else sai++; console.log(dk ? '  ✔' : '  ✘', ten, them) }
async function loi(fn) { await q('savepoint s'); try { await fn(); await q('release savepoint s'); return null } catch (e) { await q('rollback to savepoint s'); return e.message } }
const tag = 'thu-bdm-' + Date.now()
await q('begin')
try {
  const [db6] = await q(`select ma_dang from bdm_ban_do where khoi='6' and nhanh_bdm='toan' limit 1`)
  const [cu6] = await q(`select ma_dang from dai_ban_do where khoi='6' and ma_dang not like '%000000' and xoa_at is null limit 1`)
  const [cd12] = await q(`select id from dai_bdm_chu_de where khoi='12' and nhanh='toan' limit 1`)
  // khối CHƯA chạy bản đồ mới (08/12: mọi khối Đại đều đã chạy ⇒ thường không còn; có thì mới kiểm "giữ y cũ")
  const [cu4] = await q(`select ma_dang from dai_ban_do where not (khoi = any(public._bdm_ds_khoi_chay())) and ma_dang not like '%000000' and xoa_at is null limit 1`)
  const [dbh] = await q(`select ma_dang from bdm_ban_do where nhanh_bdm='hgt' limit 1`)
  const cauList = [
    { khoi: '6', loai_cau: 'tu_luan', noi_dung: `${tag} a`, dang_bai: db6.ma_dang, dang_bai_ly_do: 'thử' },          // đề xuất
    { dang_chinh: cu6.ma_dang, loai_cau: 'tu_luan', noi_dung: `${tag} b` },                                         // mã cũ ⇒ dạng chờ
    { khoi: '6', loai_cau: 'tu_luan', noi_dung: `${tag} c`, dang_bai: db6.ma_dang, dang_bai_chot: true },           // người chốt ⇒ gán
  ]
  const r = await insertCauBatch({ client: c, subject: 'dai', cauList })
  const rows = await q(`select c.ma_cau, c.dang_chinh, c.dang_ai_de_xuat, x.nguon dx, g.nguon gan from dai_cau_hoi c
      left join dai_bdm_de_xuat x on x.ma_cau = c.ma_cau left join dai_bdm_gan_cau g on g.ma_cau = c.ma_cau where c.ma_cau = any($1) order by c.ma_cau`, [r.maCauList])
  const by = Object.fromEntries(rows.map((x) => [x.ma_cau, x]))
  const [a, b, cc] = r.maCauList.map((m) => by[m])
  kiem('mọi câu K6 vào dạng chờ T106000000', [a, b, cc].every((x) => x.dang_chinh === 'T106000000'), r.maCauList.join(','))
  kiem('dang_bai ⇒ đề xuất nguon ai, không gán', a.dx === 'ai' && !a.gan)
  kiem('mã dạng cũ ⇒ dạng chờ, giữ mã cũ ở dang_ai_de_xuat', b.dang_ai_de_xuat === cu6.ma_dang && r.bdm.doi_dang_cu.length === 1, b.dang_ai_de_xuat)
  kiem('dang_bai_chot ⇒ gán nguoi', cc.gan === 'nguoi' && !cc.dx)
  kiem('mã câu liên tiếp theo luật dạng chờ', /^T106000000\d{3,}$/.test(a.ma_cau) && Number(cc.ma_cau.slice(10)) === Number(a.ma_cau.slice(10)) + 2)

  const r2 = await insertCauBatch({ client: c, subject: 'dai', cauList: [{ khoi: '12', loai_cau: 'dung_sai', noi_dung: `${tag} ds`, chu_de: cd12.id,
    menh_de: [{ noi_dung: 'x', dap_an: 'D', ma_dang: cu6.ma_dang }, { noi_dung: 'y', dap_an: 'S' }] }] })
  const xemDS = async (ma) => (await q(`select (select chu_de_id||':'||nguon from dai_bdm_kho_ds k where k.ma_cau=c.ma_cau) kd,
      (select x.chu_de_id||':'||x.chac||':'||coalesce(x.chu_de_id_2, '')||':'||coalesce(x.ly_do_2, '') from bdm_ds_de_xuat x where x.kho='dai' and x.ma_cau=c.ma_cau) dx,
      (select string_agg(distinct m.dang_chinh, ',') from dai_cau_menh_de m where m.ma_cau_cha=c.ma_cau) md, c.dang_chinh, c.da_duyet from dai_cau_hoi c where ma_cau=$1`, [ma]))[0]
  const ds = await xemDS(r2.maCauList[0])
  // ⭐ 08/12 (Thùy): câu Đ/S của tài liệu nhập CHỈ có đề xuất chủ đề — chưa vào kho Đ/S, chưa duyệt; người duyệt mới đưa vào kho.
  kiem('Đ/S K12 + chu_de ⇒ CHỈ đề xuất chủ đề (vừa), KHÔNG vào kho Đ/S, CHƯA duyệt, mệnh đề dạng chờ',
    ds.kd === null && ds.dx === `${cd12.id}:vua::` && ds.da_duyet === false && ds.md === 'T112000000' && ds.dang_chinh === 'T112000000' && r2.bdm.ds_de_xuat === 1 && r2.bdm.kho_ds === 0, JSON.stringify(ds))
  const [cd12b] = await q(`select id from dai_bdm_chu_de where khoi='12' and nhanh='toan' and id <> $1 limit 1`, [cd12.id])
  const md2 = [{ noi_dung: 'x', dap_an: 'D' }, { noi_dung: 'y', dap_an: 'S' }]
  const r2b = await insertCauBatch({ client: c, subject: 'dai', cauList: [
    { khoi: '12', loai_cau: 'dung_sai', noi_dung: `${tag} ds hai chu de`, chu_de: cd12.id, chu_de_chac: 'vua', chu_de_2: cd12b.id, chu_de_ly_do_2: 'thử 2', menh_de: md2 },
    { khoi: '12', loai_cau: 'dung_sai', noi_dung: `${tag} ds chac`, chu_de: cd12.id, chu_de_chac: 'cao', menh_de: md2 },
    { khoi: '12', loai_cau: 'dung_sai', noi_dung: `${tag} ds nguoi chot`, chu_de: cd12.id, chu_de_chot: true, menh_de: md2 },
  ] })
  const h2 = await xemDS(r2b.maCauList[0]), c1 = await xemDS(r2b.maCauList[1]), nc = await xemDS(r2b.maCauList[2])
  kiem('Đ/S phân vân hai chủ đề ⇒ đề xuất có ứng viên thứ hai + lý do', h2.kd === null && h2.dx === `${cd12.id}:vua:${cd12b.id}:thử 2` && !h2.da_duyet, JSON.stringify(h2))
  kiem('Đ/S đề xuất chắc ⇒ mức cao, vẫn chưa vào kho, chưa duyệt', c1.kd === null && c1.dx === `${cd12.id}:cao::` && !c1.da_duyet, JSON.stringify(c1))
  kiem('Đ/S người đã chốt chủ đề ⇒ kho Đ/S nguồn nguoi, không có dòng đề xuất, không tự duyệt', nc.kd === `${cd12.id}:nguoi` && nc.dx === null && !nc.da_duyet && r2b.bdm.kho_ds === 1 && r2b.bdm.ds_de_xuat === 2, JSON.stringify(nc))
  const eD1 = await loi(() => insertCauBatch({ client: c, subject: 'dai', cauList: [{ khoi: '12', loai_cau: 'dung_sai', noi_dung: `${tag} ds e1`, chu_de: cd12.id, chu_de_chac: 'cao', chu_de_2: cd12b.id, menh_de: md2 }] }))
  kiem('Đ/S hai chủ đề mà mức cao ⇒ lỗi', !!eD1 && /phân vân/.test(eD1), eD1 ?? '')
  const eD2 = await loi(() => insertCauBatch({ client: c, subject: 'dai', cauList: [{ khoi: '12', loai_cau: 'dung_sai', noi_dung: `${tag} ds e2`, chu_de: cd12.id, chu_de_2: cd12.id, menh_de: md2 }] }))
  kiem('Đ/S chủ đề thứ hai trùng chủ đề chính ⇒ lỗi', !!eD2 && /trùng/.test(eD2), eD2 ?? '')

  // câu thường phân vân HAI dạng ⇒ cột dang_bai_id_2 / ly_do_2 của bảng đề xuất
  const [db6b] = await q(`select ma_dang from bdm_ban_do where khoi='6' and nhanh_bdm='toan' and ma_dang <> $1 limit 1`, [db6.ma_dang])
  const r3 = await insertCauBatch({ client: c, subject: 'dai', cauList: [{ khoi: '6', loai_cau: 'tu_luan', noi_dung: `${tag} hai dang`, dang_bai: db6.ma_dang, dang_bai_chac: 'vua', dang_bai_ly_do: 'thử 1', dang_bai_2: db6b.ma_dang, dang_bai_ly_do_2: 'thử 2' }] })
  const [hd] = await q(`select dang_bai_id, chac, dang_bai_id_2, ly_do_2 from dai_bdm_de_xuat where ma_cau = $1`, [r3.maCauList[0]])
  kiem('câu thường phân vân hai dạng ⇒ đề xuất có dạng thứ hai + lý do', hd?.dang_bai_id === db6.ma_dang && hd.chac === 'vua' && hd.dang_bai_id_2 === db6b.ma_dang && hd.ly_do_2 === 'thử 2', JSON.stringify(hd))
  const eH1 = await loi(() => insertCauBatch({ client: c, subject: 'dai', cauList: [{ khoi: '6', loai_cau: 'tu_luan', noi_dung: `${tag} hai dang cao`, dang_bai: db6.ma_dang, dang_bai_chac: 'cao', dang_bai_2: db6b.ma_dang }] }))
  kiem('hai dạng mà mức cao ⇒ lỗi', !!eH1 && /phân vân/.test(eH1), eH1 ?? '')
  const eH2 = await loi(() => insertCauBatch({ client: c, subject: 'dai', cauList: [{ khoi: '6', loai_cau: 'tu_luan', noi_dung: `${tag} hai dang sai nhanh`, dang_bai: db6.ma_dang, dang_bai_2: dbh.ma_dang }] }))
  kiem('dạng thứ hai sai nhánh ⇒ lỗi', !!eH2 && /không thuộc nhánh/.test(eH2), eH2 ?? '')

  // ⭐ Màn đề (Kho đề thi): câu Đ/S chưa duyệt của một đề thật — hàm đọc trả ĐỀ XUẤT chủ đề; trưởng khối bấm Duyệt ⇒ câu mới vào kho Đ/S.
  const [dt] = await q(`select t.id de, t.mon, t.khoi, q.ma_cau from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id = t.id join tai_lieu_cau tc on tc.phan_id = p.id
      join dai_cau_hoi q on q.ma_cau = tc.ma_cau
     where t.loai = 'de_thi' and t.khoi = '12' and q.loai_cau = 'dung_sai' and not q.da_duyet and q.xoa_at is null and q.kiem_may is distinct from 'nghi'
       and not exists (select 1 from dai_bdm_kho_ds k where k.ma_cau in (q.ma_cau, q.parent_ma_cau))
       and not exists (select 1 from bdm_ds_de_xuat x where x.kho = 'dai' and x.ma_cau = q.ma_cau) limit 1`)
  const [tk] = await q(`select tk.id from _khoi_quan_ly() k join tai_khoan tk on tk.nhan_su_id = k.nhan_su_id join nhan_su ns on ns.id = k.nhan_su_id
     where k.mon = 'Toán' and k.khoi = '12' and k.cap = 'truong' and ns.trang_thai = 'dang_lam' limit 1`)
  if (!dt || !tk) console.log('  (bỏ qua phần màn đề: không tìm được đề lớp 12 có câu Đ/S chờ duyệt hoặc tài khoản trưởng khối 12)')
  else {
    await q(`insert into bdm_ds_de_xuat (kho, ma_cau, chu_de_id, chac, ly_do, chu_de_id_2, ly_do_2) values ('dai', $1, $2, 'vua', 'thử 1', $3, 'thử 2')`, [dt.ma_cau, cd12.id, cd12b.id])
    await q(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: tk.id, role: 'authenticated' })])
    const [truoc] = await q(`select loai, id, co_gan, de_xuat, o_kho, duoc_duyet from fn_de_thi_duyet_kho($1, $2)`, [dt.de, dt.ma_cau])
    kiem('màn đề: câu Đ/S chưa có chủ đề, hiện đủ 2 đề xuất chủ đề theo thứ tự', truoc.loai === 'chu_de' && truoc.id === null && !truoc.co_gan && truoc.duoc_duyet
      && truoc.de_xuat.map((x) => x.id).join() === `${cd12.id},${cd12b.id}` && truoc.de_xuat[1].ly_do === 'thử 2', JSON.stringify(truoc).slice(0, 200))
    const eDv = await loi(() => q(`select public.fn_de_thi_duyet_vao_kho($1, $2, $3, 'bai_tap', null)`, [dt.de, dt.ma_cau, cd12b.id]))
    kiem('màn đề: trưởng khối bấm Duyệt với chủ đề đã chọn ⇒ không lỗi', !eDv, eDv ?? '')
    const [sau] = await q(`select (select chu_de_id||':'||nguon from dai_bdm_kho_ds k where k.ma_cau in (c.ma_cau, c.parent_ma_cau) limit 1) kd, c.da_duyet, c.duyet_nguon from dai_cau_hoi c where c.ma_cau = $1`, [dt.ma_cau])
    kiem('sau khi duyệt: câu vào kho Đ/S của chủ đề người chọn (nguồn nguoi), đã duyệt bởi người', sau.kd === `${cd12b.id}:nguoi` && sau.da_duyet && sau.duyet_nguon !== 'ai', JSON.stringify(sau))
    const [sau2] = await q(`select id, co_gan, jsonb_array_length(de_xuat) n from fn_de_thi_duyet_kho($1, $2)`, [dt.de, dt.ma_cau])
    kiem('màn đề sau duyệt: chủ đề đang gán = chủ đề người chọn, đề xuất của máy còn giữ làm vết', sau2.id === cd12b.id && sau2.co_gan && sau2.n === 2, JSON.stringify(sau2))
    await q(`select set_config('request.jwt.claims', '', true)`)
  }

  const e1 = await loi(() => insertCauBatch({ client: c, subject: 'dai', cauList: [{ khoi: '12', loai_cau: 'dung_sai', noi_dung: `${tag} ds2`, dang_bai: db6.ma_dang, menh_de: [{ noi_dung: 'x', dap_an: 'D' }, { noi_dung: 'y', dap_an: 'S' }] }] }))
  kiem('Đ/S + dang_bai ⇒ lỗi', !!e1, e1 ?? '')
  const e2 = await loi(() => insertCauBatch({ client: c, subject: 'dai', cauList: [{ khoi: '6', loai_cau: 'tu_luan', noi_dung: `${tag} sai nhanh`, dang_bai: dbh.ma_dang }] }))
  kiem('dạng bài HGT cho kho Đại ⇒ lỗi', !!e2 && /không thuộc nhánh/.test(e2), e2 ?? '')
  // khối chưa chạy bản đồ mới giữ y cũ
  if (!cu4) console.log('  (bỏ qua 2 mục "khối chưa chạy bản đồ mới": mọi khối Đại đã chạy bản đồ mới)')
  else {
  const r4 = await insertCauBatch({ client: c, subject: 'dai', cauList: [{ dang_chinh: cu4.ma_dang, loai_cau: 'tu_luan', noi_dung: `${tag} 4T` }] })
  const [c4] = await q(`select dang_chinh from dai_cau_hoi where ma_cau=$1`, [r4.maCauList[0]])
  kiem('cấp 1 (4T) giữ mã dạng cũ', c4.dang_chinh === cu4.ma_dang && r4.bdm.khoi.length === 0, c4.dang_chinh)
  const e3 = await loi(() => insertCauBatch({ client: c, subject: 'dai', cauList: [{ dang_chinh: cu4.ma_dang, loai_cau: 'tu_luan', noi_dung: `${tag} 4Tx`, dang_bai: db6.ma_dang }] }))
  kiem('cấp 1 + dang_bai ⇒ lỗi', !!e3 && /chưa chạy bản đồ mới/.test(e3), e3 ?? '')
  }
} catch (e) { sai++; console.log('LỖI', e.message) }
await q('rollback'); await c.end()
console.log(`\n${ok} đạt · ${sai} sai (đã ROLLBACK)`)
