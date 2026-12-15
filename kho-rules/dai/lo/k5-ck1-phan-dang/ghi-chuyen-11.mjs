// CHUYỂN 11 dòng GÁN do máy từ NDB02147 (diện tích tam giác) sang NDB02675 (kéo dài đáy tam giác, diện tích tăng) — Thùy "Có, chuyển 11 câu" 15/12.
//   node kho-rules/dai/lo/k5-ck1-phan-dang/ghi-chuyen-11.mjs [--ghi]      (mặc định thử rồi ROLLBACK; --ghi từ chối 17–22 h giờ VN trừ khi có --ngoai-gio do NGƯỜI quyết)
// Nguồn danh sách: chuyen-gan/khong-doi.json — câu đang gán NDB02147 mà trạm xếp VÀ trạm kiểm mù đều ra NDB02675 mức cao (lượt chuyen-gan cố ý không tự sửa).
// CHỈ UPDATE cột dang_bai_id; nguon / actor / at giữ nguyên. Rào như ghi-chuyen-gan.mjs: dòng nguon='ai' còn đúng NDB02147, câu đã duyệt và chưa xoá.
import fs from 'node:fs'
import path from 'node:path'
import pg from 'pg'
const GHI = process.argv.includes('--ghi'), NGOAI = process.argv.includes('--ngoai-gio')
const luot = path.join('kho-rules', 'dai', 'lo', 'k5-ck1-phan-dang', 'chuyen-gan')
const TU = 'NDB02147', SANG = 'NDB02675'
const ds = JSON.parse(fs.readFileSync(path.join(luot, 'khong-doi.json'), 'utf8')).filter((r) => r.cu === TU && r.tram === SANG && r.tram_chac === 'cao')
const k2 = new Map(); for (const f of fs.readdirSync(path.join(luot, 'kiem2')).filter((x) => x.endsWith('.out.json'))) for (const r of JSON.parse(fs.readFileSync(path.join(luot, 'kiem2', f), 'utf8'))) k2.set(r.ma_cau, r)
const ma = ds.map((r) => r.ma_cau)
if (ma.length !== 11) throw new Error(`mong 11 câu, thấy ${ma.length}`)
for (const m of ma) { const k = k2.get(m); if (!(k && k.dang_bai_id === SANG && k.chac === 'cao')) throw new Error(`${m}: trạm kiểm mù không ra ${SANG} mức cao`) }
const gioVN = new Date(Date.now() + 7 * 3600e3).getUTCHours()
if (GHI && gioVN >= 17 && gioVN < 22 && !NGOAI) { console.error(`✖ ${gioVN} h giờ VN — lô của máy không ghi trong 17–22 h (CLAUDE §2.0 K22). Chạy sau 22 h, hoặc người quyết thì thêm --ngoai-gio.`); process.exit(1) }
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: env }); await c.connect()
await c.query('begin'); await c.query(`set local statement_timeout = '120s'`)
const dich = (await c.query(`select d.id, d.ten, n.ten nhom, n.chu_de_id from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id where d.id = any($1) order by d.id`, [[TU, SANG]])).rows
for (const d of dich) console.log(`  ${d.id} · ${d.ten} · nhóm «${d.nhom}» · ${d.chu_de_id}`)
if (dich.length !== 2) throw new Error('không thấy đủ hai dạng trong bản đồ')
const chup = async () => ({
  gan: (await c.query(`select count(*)::int n, md5(string_agg(ma_cau || dang_bai_id || nguon, ',' order by ma_cau)) vt from dai_bdm_gan_cau where not ma_cau = any($1)`, [ma])).rows[0],
  trong: (await c.query(`select count(*)::int n, md5(string_agg(ma_cau || nguon || coalesce(actor::text,'') || at::text, ',' order by ma_cau)) vt from dai_bdm_gan_cau where ma_cau = any($1)`, [ma])).rows[0],
  dx: (await c.query(`select count(*)::int n, md5(string_agg(ma_cau || coalesce(dang_bai_id,'') || chac || coalesce(dang_bai_id_2,''), ',' order by ma_cau)) vt from dai_bdm_de_xuat`)).rows[0],
  duyet: (await c.query(`select count(*) filter (where da_duyet)::int n, max(duyet_at) m from dai_cau_hoi`)).rows[0],
})
const t0 = await chup(), bd = Date.now()
const u = await c.query(`
  update dai_bdm_gan_cau g set dang_bai_id = $2
   where g.ma_cau = any($1) and g.nguon = 'ai' and g.dang_bai_id = $3
     and exists (select 1 from dai_cau_hoi q where q.ma_cau = g.ma_cau and q.da_duyet and q.xoa_at is null)
  returning g.ma_cau`, [ma, SANG, TU])
await c.query('set constraints all immediate')
const ms = Date.now() - bd, t1 = await chup()
const ok = Object.keys(t0).every((k) => JSON.stringify(t0[k]) === JSON.stringify(t1[k]))
console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'} · ${TU} → ${SANG}: UPDATE ${u.rowCount}/${ma.length} dòng trong ${ms} ms · dòng gán khác, nguồn / người gán / giờ gán, bảng đề xuất, số câu đã duyệt: ${ok ? 'không đổi ✔' : 'ĐỔI ✖'}`)
console.log('  ' + u.rows.map((r) => r.ma_cau).sort().join(' '))
if (!ok || u.rowCount !== ma.length) { await c.query('rollback'); throw new Error('số dòng không khớp hoặc đụng thứ ngoài phạm vi — đã ROLLBACK') }
await c.query(GHI ? 'commit' : 'rollback'); await c.end()
if (GHI) fs.writeFileSync(path.join(luot, 'da-ghi-11.json'), JSON.stringify({ luc: new Date().toISOString(), tu: TU, sang: SANG, ma_cau: ma }, null, 1))
