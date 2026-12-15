// CHUYỂN dòng GÁN do máy (nguon='ai') từ 18 dạng cũ đã tách sang dạng tách — Thùy ra lệnh riêng cho lô này 15/12 ("Có, chuyển đi").
//   node kho-rules/dai/lo/k5-ck1-phan-dang/ghi-chuyen-gan.mjs           (thử: ROLLBACK, in số đếm + thời gian)
//   node kho-rules/dai/lo/k5-ck1-phan-dang/ghi-chuyen-gan.mjs --ghi     (COMMIT; từ chối 17–22 h giờ VN trừ khi có --ngoai-gio do NGƯỜI quyết)
// Đọc chuyen-gan/cu.json (bản lùi) + chuyen-gan/ket_qua.json (trạm bước 2 + kiểm mù) + ban-do-ids.json.
// CHỈ UPDATE cột dang_bai_id của dai_bdm_gan_cau; nguon / actor / at giữ nguyên (vết đổi nằm ở dai_bdm_log do trigger ghi). Không INSERT, không DELETE.
// Luật: chỉ chuyển khi trạm xếp vào dạng tách của đúng dạng cha (hoặc một dạng MỚI 15/12) Ở MỨC CAO và trạm kiểm mù cũng ra đúng dạng đó ở mức cao.
//   Còn lại (vừa · giữ dạng cũ · trống · sang dạng cũ khác) ⇒ để nguyên ở dạng cũ, ghi chuyen-gan/khong-doi.json cho người xem.
// Rào: chỉ dòng nguon='ai' còn đúng dạng như bản lùi, câu ĐÃ duyệt và chưa xoá (trigger _bdm_tu_duyet_sau_gan chạy cả khi UPDATE dang_bai_id —
//   câu chưa duyệt mà đổi dạng sẽ bị tự duyệt). Trong transaction so trước–sau: dòng gán ngoài danh sách, bảng đề xuất, số câu đã duyệt.
import fs from 'node:fs'
import path from 'node:path'
import pg from 'pg'
const GHI = process.argv.includes('--ghi'), NGOAI = process.argv.includes('--ngoai-gio')
const dir = path.join('kho-rules', 'dai', 'lo', 'k5-ck1-phan-dang'), luot = path.join(dir, 'chuyen-gan')
const doc = (f) => JSON.parse(fs.readFileSync(f, 'utf8'))
const IDS = doc(path.join(dir, 'ban-do-ids.json')), CU = doc(path.join(luot, 'cu.json'))
const KQ = new Map(doc(path.join(luot, 'ket_qua.json')).map((r) => [r.ma_cau, r]))
const gioVN = new Date(Date.now() + 7 * 3600e3).getUTCHours()
if (GHI && gioVN >= 17 && gioVN < 22 && !NGOAI) { console.error(`✖ ${gioVN} h giờ VN — lô của máy không ghi trong 17–22 h (CLAUDE §2.0 K22). Chạy sau 22 h, hoặc người quyết thì thêm --ngoai-gio.`); process.exit(1) }
const moi = new Set(IDS.dang.map((r) => r.id))
const con = new Map(); for (const r of IDS.dang) if (r.tach_tu) (con.get(r.tach_tu) ?? con.set(r.tach_tu, new Set()).get(r.tach_tu)).add(r.id)
const doi = [], khong = []
for (const cu of CU) {
  const kq = KQ.get(cu.ma_cau), P = cu.dang_bai_id
  const bo = (vi) => khong.push({ ma_cau: cu.ma_cau, cu: P, tram: kq?.dang_bai_id ?? null, tram_chac: kq?.chac ?? null, tram_2: kq?.dang_bai_id_2 ?? null, vi, ly_do: kq?.ly_do ?? '' })
  if (!kq) bo('không có kết quả trạm')
  else if (!kq.dang_bai_id) bo('trạm để trống')
  else if (kq.dang_bai_id === P) bo('trạm giữ ở dạng cũ')
  else if (!(con.get(P)?.has(kq.dang_bai_id) || moi.has(kq.dang_bai_id))) bo('trạm xếp sang dạng cũ khác — lệch lần gán trước')
  else if (kq.chac !== 'cao') bo('có dạng tách nhưng chỉ mức vừa (trạm phân vân hoặc kiểm mù không trùng)')
  else doi.push({ ma_cau: cu.ma_cau, cu: P, id: kq.dang_bai_id })
}
fs.writeFileSync(path.join(luot, 'khong-doi.json'), JSON.stringify(khong, null, 1))
fs.writeFileSync(path.join(luot, 'se-doi.json'), JSON.stringify(doi, null, 1))

const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: env }); await c.connect()
await c.query('begin'); await c.query(`set local statement_timeout = '300s'`)
const ma = doi.map((r) => r.ma_cau)
const chup = async () => ({
  gan: (await c.query(`select count(*)::int n, md5(string_agg(ma_cau || dang_bai_id || nguon, ',' order by ma_cau)) vt from dai_bdm_gan_cau where not ma_cau = any($1)`, [ma])).rows[0],
  ganTrong: (await c.query(`select count(*)::int n, md5(string_agg(ma_cau || nguon || coalesce(actor::text,'') || at::text, ',' order by ma_cau)) vt from dai_bdm_gan_cau where ma_cau = any($1)`, [ma])).rows[0],
  dx: (await c.query(`select count(*)::int n, md5(string_agg(ma_cau || coalesce(dang_bai_id,'') || chac || coalesce(dang_bai_id_2,''), ',' order by ma_cau)) vt from dai_bdm_de_xuat`)).rows[0],
  duyet: (await c.query(`select count(*) filter (where da_duyet)::int n, max(duyet_at) m from dai_cau_hoi`)).rows[0],
})
const giong = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const t0 = await chup(), bd = Date.now()
const u = await c.query(`
  update dai_bdm_gan_cau g set dang_bai_id = t.id
    from unnest($1::text[], $2::text[], $3::text[]) t(ma_cau, cu, id)
   where g.ma_cau = t.ma_cau and g.nguon = 'ai' and g.dang_bai_id = t.cu
     and exists (select 1 from dai_cau_hoi q where q.ma_cau = g.ma_cau and q.da_duyet and q.xoa_at is null)
  returning g.ma_cau`, [ma, doi.map((r) => r.cu), doi.map((r) => r.id)])
await c.query('set constraints all immediate')
const ms = Date.now() - bd, t1 = await chup()
const daGhi = new Set(u.rows.map((r) => r.ma_cau)), truot = doi.filter((r) => !daGhi.has(r.ma_cau))
console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'} · ${CU.length} dòng gán máy ở 18 dạng cũ → chuyển ${doi.length} · để nguyên ${khong.length}`)
const vi = {}; for (const k of khong) vi[k.vi] = (vi[k.vi] ?? 0) + 1
console.log('  để nguyên vì: ' + (Object.entries(vi).map(([k, v]) => `${k} ${v}`).join(' · ') || '—'))
console.log(`  UPDATE ${u.rowCount} dòng trong ${ms} ms · trượt ${truot.length}: ${truot.slice(0, 8).map((r) => r.ma_cau).join(', ')}`)
const ok = { 'dòng gán ngoài danh sách': giong(t0.gan, t1.gan), 'nguồn / người gán / giờ gán của dòng đã chuyển': giong(t0.ganTrong, t1.ganTrong) || truot.length > 0, 'bảng đề xuất': giong(t0.dx, t1.dx), 'số câu đã duyệt': giong(t0.duyet, t1.duyet) }
console.log('  ' + Object.entries(ok).map(([k, v]) => `${k}: ${v ? 'không đổi ✔' : 'ĐỔI ✖'}`).join(' · ') + ` (gán ngoài danh sách ${t0.gan.n}, đề xuất ${t0.dx.n}, câu đã duyệt ${t0.duyet.n})`)
if (Object.values(ok).some((v) => !v)) { await c.query('rollback'); throw new Error('đụng thứ ngoài phạm vi — đã ROLLBACK') }
const conLai = (await c.query(`select nguon, count(*)::int n from dai_bdm_gan_cau where dang_bai_id = any($1) group by 1 order by 1`, [[...con.keys()]])).rows
console.log('  sau lượt này, gán còn ở 18 dạng cũ: ' + conLai.map((r) => `${r.nguon} ${r.n}`).join(' · '))
const theo = {}; for (const r of doi) theo[r.id] = (theo[r.id] ?? 0) + 1
console.log('  theo dạng mới: ' + Object.entries(theo).sort().map(([k, v]) => `${k.slice(3)}:${v}`).join(' '))
await c.query(GHI ? 'commit' : 'rollback'); await c.end()
if (GHI) fs.writeFileSync(path.join(luot, 'da-ghi.json'), JSON.stringify({ luc: new Date().toISOString(), so_dong: u.rowCount, ma_cau: [...daGhi] }, null, 1))
