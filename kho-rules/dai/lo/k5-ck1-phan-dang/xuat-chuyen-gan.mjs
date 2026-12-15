// XUẤT câu của các dòng GÁN do máy (nguon='ai') đang ở 18 dạng đã tách — để trạm xếp sang dạng tách (Thùy "Có, chuyển đi" 15/12). CHỈ ĐỌC DB.
//   node kho-rules/dai/lo/k5-ck1-phan-dang/xuat-chuyen-gan.mjs [cỡ lô = 60]
// Lấy: dai_bdm_gan_cau nguon='ai', dạng ∈ 18 dạng cha, câu chưa xoá VÀ đã duyệt.
//   Câu CHƯA duyệt bị bỏ ra: trigger _bdm_tu_duyet_sau_gan chạy cả khi UPDATE dang_bai_id ⇒ đổi dạng sẽ tự duyệt câu — dây chuyền không được tự duyệt.
// Ghi chuyen-gan/: cu.json (bản lùi: dòng gán cũ nguyên văn) · goc/ · <NCD>/lo-NN.json · b1-ket_qua.json · mau.json — khuôn của buoc2-gop.mjs / kiem-mu.mjs.
import fs from 'node:fs'
import path from 'node:path'
import pg from 'pg'
const co = +(process.argv[2] ?? 60)
const dir = path.join('kho-rules', 'dai', 'lo', 'k5-ck1-phan-dang'), ra = path.join(dir, 'chuyen-gan')
const IDS = JSON.parse(fs.readFileSync(path.join(dir, 'ban-do-ids.json'), 'utf8'))
const cha = [...new Set(IDS.dang.map((r) => r.tach_tu).filter(Boolean))]
if (fs.existsSync(path.join(ra, 'cu.json'))) throw new Error('chuyen-gan/cu.json đã có — không ghi đè bản lùi')
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only'); await c.query(`set local statement_timeout = '120s'`)
const rows = (await c.query(`
  select g.ma_cau, g.dang_bai_id, g.nguon, g.actor, g.at, g.kho, n.chu_de_id cd, q.da_duyet, (q.xoa_at is not null) xoa,
         q.loai_cau loai, q.noi_dung de, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, (q.anh_de is not null) co_hinh
    from dai_bdm_gan_cau g join dai_cau_hoi q on q.ma_cau = g.ma_cau
    join dai_bdm_dang_bai d on d.id = g.dang_bai_id join dai_bdm_nhom n on n.id = d.nhom_id
   where g.nguon = 'ai' and g.dang_bai_id = any($1) order by g.ma_cau`, [cha])).rows
await c.query('rollback'); await c.end()
const lay = rows.filter((r) => !r.xoa && r.da_duyet)
fs.mkdirSync(ra, { recursive: true })
fs.writeFileSync(path.join(ra, 'cu.json'), JSON.stringify(lay.map((r) => ({ ma_cau: r.ma_cau, dang_bai_id: r.dang_bai_id, nguon: r.nguon, actor: r.actor, at: r.at, kho: r.kho, cd: r.cd })), null, 1))
fs.writeFileSync(path.join(ra, 'bo-ra.json'), JSON.stringify(rows.filter((r) => r.xoa || !r.da_duyet).map((r) => ({ ma_cau: r.ma_cau, dang_bai_id: r.dang_bai_id, vi: r.xoa ? 'câu đã xoá' : 'câu chưa duyệt' })), null, 1))
const gon = (r) => { const o = { ma_cau: r.ma_cau, loai: r.loai, de: r.de }; if (r.lua_chon) o.lua_chon = r.lua_chon; if (r.menh_de) o.menh_de = r.menh_de; if (r.dap_an) o.dap_an = r.dap_an; o.loi_giai = r.loi_giai; if (r.co_hinh) o.co_hinh = true; return o }
const chia = (ds, n) => { const k = Math.ceil(ds.length / n), m = Math.ceil(ds.length / k); return Array.from({ length: k }, (_, i) => ds.slice(i * m, (i + 1) * m)) }   // chia đều, không để lô đuôi tí hon
const xuat = (ds, thuMuc) => { fs.mkdirSync(thuMuc, { recursive: true }); const lo = chia(ds, co); lo.forEach((x, i) => fs.writeFileSync(path.join(thuMuc, `lo-${String(i + 1).padStart(2, '0')}.json`), JSON.stringify(x, null, 1))); return lo.map((x) => x.length).join('+') }
xuat(lay.map(gon), path.join(ra, 'goc'))
fs.writeFileSync(path.join(ra, 'b1-ket_qua.json'), JSON.stringify(lay.map((r) => ({ ma_cau: r.ma_cau, cd: r.cd, chac: 'cao', ly_do: 'chủ đề của dạng đang gán' })), null, 1))
fs.writeFileSync(path.join(ra, 'mau.json'), '{}')
const theoCd = {}; for (const r of lay) (theoCd[r.cd] ??= []).push(r)
console.log(`gán máy ở 18 dạng đã tách: ${rows.length} dòng · bỏ ra ${rows.length - lay.length} (đã xoá ${rows.filter((r) => r.xoa).length} · chưa duyệt ${rows.filter((r) => !r.xoa && !r.da_duyet).length}) · xuất ${lay.length}`)
for (const [cd, ds] of Object.entries(theoCd).sort()) console.log(`  ${cd}: ${ds.length} câu → lô ${xuat(ds.map(gon), path.join(ra, cd))}`)
