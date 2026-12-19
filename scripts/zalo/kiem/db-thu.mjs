// Thử các hàm fn_zl_* bằng dữ liệu GIẢ trong MỘT giao dịch rồi ROLLBACK — không để lại gì.
//   node --env-file=.env scripts/zalo/kiem/db-thu.mjs [file_migration.sql]   (đưa file khi migration CHƯA áp)
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import pg from 'pg'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await c.connect()
const q = async (s, p) => (await c.query(s, p)).rows
const loi = async (s, p, re) => { await c.query('savepoint s'); await assert.rejects(c.query(s, p), re); await c.query('rollback to s') }
const G = 'THU-G1', G2 = 'THU-G2'
const t0 = Date.now() - 3600_000
const tin = (i, uid, noi_dung, them = {}) => ({ group_id: G, msg_id: 'm' + i, uid, ten: 'Tên ' + uid, loai: 'webchat', noi_dung, co_tep: false, gui_ms: t0 + i * 60_000, ...them })
try {
  await c.query("begin; set local lock_timeout='3s'; set local statement_timeout='20s'")
  if (process.argv[2]) await c.query(readFileSync(process.argv[2], 'utf8'))
  await q('select fn_zl_ghi_nhom($1)', [JSON.stringify([{ group_id: G, ten: 'Lớp thử', so_thanh_vien: 5 }, { group_id: G2, ten: 'Nhóm tắt', so_thanh_vien: 3 }])])
  const ghi = async (ds) => (await q('select fn_zl_ghi($1) n', [JSON.stringify(ds)]))[0].n
  assert.equal(await ghi([tin(1, 'ph1', 'x')]), 0, 'nhóm chưa bật thì không ghi')
  assert.equal((await q("select count(*)::int n from zl_nguoi where uid='ph1'"))[0].n, 0, 'cũng không ghi người')
  await q('select fn_zl_dat_theo_doi($1,true)', [G])
  assert.equal(await ghi([tin(1, 'ph1', 'Cô ơi mai con nghỉ ạ'), tin(2, 'ph2', 'Dạo này con học không tiến bộ, gia đình tính cho nghỉ'), tin(3, 'bk1', 'Dạ cô nhận được rồi ạ', { tra_loi_msg: 'm1' }), { ...tin(9, 'ph9', 'lọt'), group_id: G2 }]), 3)
  assert.equal(await ghi([tin(1, 'ph1', 'Cô ơi mai con nghỉ ạ')]), 0, 'ghi lại không trùng')
  await loi("update zl_tin set noi_dung='sửa' where group_id=$1", [G], /bất biến/)
  await q("select fn_zl_dat_vai('bk1','nhan_su')")
  assert.equal((await q('select * from fn_zl_viec_doc(3,15)')).filter((r) => r.group_id === G).length, 0, 'vừa ghi thì chưa tới lượt đọc')
  assert.equal((await q('select * from fn_zl_viec_doc(0,15)')).length >= 0, true)
  await q("select fn_zl_thu_hoi($1,'m3')", [G])
  const goi = (await q('select fn_zl_goi_doc($1) g', [G]))[0].g
  assert.equal(goi.tin.length, 3); assert.equal(goi.tin[2].vai, 'nhan_su'); assert.equal(goi.tin[2].noi_dung, '[tin đã thu hồi]')
  assert.ok(!/Tên |ph1|bk1/.test(JSON.stringify(goi)), 'gói cho Claude không lộ tên / uid')
  const cb = (msg_id, o = {}) => ({ msg_id, loai: 'xin_nghi', muc: 'thap', can_tra_loi: true, tom_tat: 't', goi_y: 'g', ...o })
  const luu = (kq, tu = goi.tu_stt, den = goi.den_stt) => ['select fn_zl_luu_luot($1,$2,$3,$4,$5) n', [G, tu, den, 'thu', JSON.stringify(kq)]]
  await loi(...luu({ canh_bao: [cb('bia')] }), /không có trong đoạn/)
  await loi(...luu({ canh_bao: [cb('m1', { loai: 'bay_ba' })] }), /check constraint/)
  const kq = { canh_bao: [cb('m1'), cb('m2', { loai: 'muon_nghi', muc: 'cao' })], da_tra_loi: [{ msg_goc: 'm1', msg_tra_loi: 'm3' }, { msg_goc: 'm2', msg_tra_loi: 'm1' }, { msg_goc: 'm2', msg_tra_loi: 'bia' }] }
  assert.equal((await q(...luu(kq)))[0].n, 2)
  await loi(...luu(kq), /lượt khác đọc/)
  const b = (await q('select fn_zl_bang(14) b'))[0].b, cua = b.canh_bao.filter((x) => x.nhom === 'Lớp thử')
  assert.deepEqual(cua.map((x) => [x.loai, x.da_tra_loi]), [['muon_nghi', false], ['xin_nghi', true]], 'chưa trả lời đứng trước; trả lời TRƯỚC câu hỏi không tính')
  assert.equal(cua[1].phut_tra_loi, 2)
  await ghi([tin(5, 'bk1', 'Cô gọi cho mẹ nhé', { tra_loi_msg: 'm2' })])
  const g2 = (await q('select fn_zl_goi_doc($1) g', [G]))[0].g
  assert.deepEqual([g2.tin.filter((x) => x.moi).length, g2.dang_cho.length, g2.tu_stt], [1, 1, goi.den_stt])
  await q(...luu({ canh_bao: [], da_tra_loi: [{ msg_goc: 'm2', msg_tra_loi: 'm5' }] }, g2.tu_stt, g2.den_stt))
  assert.equal((await q('select fn_zl_goi_doc($1) g', [G]))[0].g.dang_cho.length, 0)
  await q('select fn_zl_cham($1,true)', [cua[0].id]); await q('select fn_zl_cham($1,false)', [cua[0].id]); await q("select fn_zl_bo_sot($1,'m5')", [G])
  assert.equal((await q('select fn_zl_tin_nhom($1) t', [G]))[0].t.length, 4)
  for (const s of ['chay', 'chay', 'mat_ket_noi']) await q("select fn_zl_nhip('nghe',$1)", [s])
  const so = (await q('select fn_zl_bang(14) b'))[0].b.so; assert.ok(so.sai >= 1 && so.bo_sot >= 1 && so.rot >= 1)
  const quyen = await q("select p.oid::regprocedure::text f from pg_proc p where pronamespace='public'::regnamespace and proname ~ '^_?(fn_)?zl_' and (has_function_privilege('anon',p.oid,'execute') or has_function_privilege('authenticated',p.oid,'execute'))")
  assert.deepEqual(quyen, [], 'app / người chưa đăng nhập không gọi được hàm nào')
  const bang = await q("select relname from pg_class where relnamespace='public'::regnamespace and relname like 'zl\\_%' and relkind='r' and (has_table_privilege('authenticated',oid,'select') or has_table_privilege('anon',oid,'select') or not relrowsecurity)")
  assert.deepEqual(bang, [])
  await loi('delete from zl_tin where group_id=$1', [G], /bất biến/)
  console.log('✔ DB: mọi phép thử đạt')
} finally { await c.query('rollback'); await c.end() }
