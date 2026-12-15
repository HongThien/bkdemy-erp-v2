// GHI lượt PHÂN LẠI khối 5 (15/12): chuyển ĐỀ XUẤT của máy từ 18 dạng cũ đã tách sang dạng tách / dạng mới.
//   node kho-rules/dai/lo/k5-ck1-phan-dang/ghi-phan-lai.mjs            (thử: ROLLBACK, in số đếm + thời gian)
//   node kho-rules/dai/lo/k5-ck1-phan-dang/ghi-phan-lai.mjs --ghi      (COMMIT; từ chối 17–22 h giờ VN trừ khi có --ngoai-gio do NGƯỜI quyết)
// Đọc phan-lai/cu.json (dòng đề xuất cũ — bản lùi) + phan-lai/ket_qua.json (trạm bước 2 + kiểm mù) + ban-do-ids.json.
// CHỈ UPDATE dai_bdm_de_xuat, CHỈ dòng nguon='ai' còn y như bản lùi và câu chưa có dòng gán. Không INSERT, không DELETE, không đụng dai_bdm_gan_cau / da_duyet.
// Luật (thận trọng — một câu `cao` sai là lỗi nặng nhất):
//   · ứng viên 1 là dạng cha P: trạm xếp vào dạng tách của P hoặc một dạng MỚI 15/12 ⇒ đổi sang dạng đó; trạm giữ P / để trống / xếp sang dạng CŨ khác ⇒ KHÔNG đổi (ghi vào phan-lai/khong-doi.json).
//     Mức `cao` chỉ khi lượt trước `cao` VÀ lượt này `cao` (đã qua kiểm mù); còn lại `vua`. Mức `vua`: ứng viên 2 = của trạm, không có thì giữ ứng viên 2 cũ.
//   · dạng cha X chỉ là ứng viên 2: giữ nguyên ứng viên 1 và mức; ứng viên 2 đổi sang dạng tách của X (hoặc dạng mới) mà trạm chọn; trạm không chọn dạng nào như vậy ⇒ không đổi.
import fs from 'node:fs'
import path from 'node:path'
import pg from 'pg'
const GHI = process.argv.includes('--ghi'), NGOAI = process.argv.includes('--ngoai-gio')
const dir = path.join('kho-rules', 'dai', 'lo', 'k5-ck1-phan-dang'), luot = path.join(dir, 'phan-lai')
const doc = (f) => JSON.parse(fs.readFileSync(f, 'utf8'))
const IDS = doc(path.join(dir, 'ban-do-ids.json')), CU = doc(path.join(luot, 'cu.json'))
const KQ = new Map(doc(path.join(luot, 'ket_qua.json')).map((r) => [r.ma_cau, r]))
const gioVN = new Date(Date.now() + 7 * 3600e3).getUTCHours()
if (GHI && gioVN >= 17 && gioVN < 22 && !NGOAI) { console.error(`✖ ${gioVN} h giờ VN — lô của máy không ghi trong 17–22 h (CLAUDE §2.0 K22). Chạy sau 22 h, hoặc người quyết thì thêm --ngoai-gio.`); process.exit(1) }

const moi = new Set(IDS.dang.map((r) => r.id))
const con = new Map(); for (const r of IDS.dang) if (r.tach_tu) (con.get(r.tach_tu) ?? con.set(r.tach_tu, new Set()).get(r.tach_tu)).add(r.id)
const cat = (s, n = 300) => (s ?? '').slice(0, n)
const doi = [], khong = []
for (const cu of CU) {
  const kq = KQ.get(cu.ma_cau)
  if (!kq) { khong.push({ ma_cau: cu.ma_cau, vi: 'không có kết quả trạm' }); continue }
  if (cu.cha_1) {
    const P = cu.dang_bai_id, id = kq.dang_bai_id
    if (!id) { khong.push({ ma_cau: cu.ma_cau, cu: P, vi: 'trạm để trống', ly_do: kq.ly_do }); continue }
    if (id === P) { khong.push({ ma_cau: cu.ma_cau, cu: P, vi: 'trạm giữ ở dạng cũ', ly_do: kq.ly_do }); continue }
    if (!(con.get(P)?.has(id) || moi.has(id))) { khong.push({ ma_cau: cu.ma_cau, cu: P, tram: id, tram_chac: kq.chac, vi: 'trạm xếp sang dạng cũ khác — lệch lượt trước', ly_do: kq.ly_do }); continue }
    const chac = cu.chac === 'cao' && kq.chac === 'cao' ? 'cao' : 'vua'
    let id2 = null, ly2 = null
    if (chac === 'vua') {
      if (kq.dang_bai_id_2 && kq.dang_bai_id_2 !== id) { id2 = kq.dang_bai_id_2; ly2 = cat(kq.ly_do_2, 200) }
      else if (cu.dang_bai_id_2 && cu.dang_bai_id_2 !== id) { id2 = cu.dang_bai_id_2; ly2 = cu.ly_do_2 }
    }
    const ghiChu = chac === 'vua' && kq.chac === 'cao' ? '[lượt trước chỉ mức vừa] ' : ''
    doi.push({ ma_cau: cu.ma_cau, cu1: P, cu2: cu.dang_bai_id_2, id, chac, ly_do: cat(ghiChu + (kq.ly_do ?? '')), id2, ly2 })
  } else {
    const X = cu.dang_bai_id_2, hop = (x) => x && x !== cu.dang_bai_id && (con.get(X)?.has(x) || moi.has(x))
    const id2 = hop(kq.dang_bai_id) ? kq.dang_bai_id : hop(kq.dang_bai_id_2) ? kq.dang_bai_id_2 : null
    if (!id2) { khong.push({ ma_cau: cu.ma_cau, cu: cu.dang_bai_id, cu2: X, tram: kq.dang_bai_id, vi: 'dạng cha chỉ là ứng viên 2 — trạm không chọn dạng tách nào của nó', ly_do: kq.ly_do }); continue }
    doi.push({ ma_cau: cu.ma_cau, cu1: cu.dang_bai_id, cu2: X, id: cu.dang_bai_id, chac: cu.chac, ly_do: cu.ly_do, id2, ly2: cat(id2 === kq.dang_bai_id ? kq.ly_do : kq.ly_do_2, 200) })
  }
}
fs.writeFileSync(path.join(luot, 'khong-doi.json'), JSON.stringify(khong, null, 1))
fs.writeFileSync(path.join(luot, 'se-doi.json'), JSON.stringify(doi, null, 1))

const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: env }); await c.connect()
await c.query('begin'); await c.query(`set local statement_timeout = '300s'`)
const dem = async () => (await c.query(`select count(*)::int n, count(*) filter (where nguon='ai')::int ai, md5(string_agg(ma_cau || coalesce(dang_bai_id,'') || chac || coalesce(dang_bai_id_2,''), ',' order by ma_cau)) vt from dai_bdm_de_xuat where not ma_cau = any($1)`, [doi.map((r) => r.ma_cau)])).rows[0]
const gan = async () => (await c.query(`select count(*)::int n, md5(string_agg(ma_cau || dang_bai_id || nguon, ',' order by ma_cau, dang_bai_id)) vt from dai_bdm_gan_cau`)).rows[0]
const t0 = await dem(), g0 = await gan(), bd = Date.now()
const u = await c.query(`
  update dai_bdm_de_xuat x
     set dang_bai_id = t.id, chac = t.chac, ly_do = t.ly_do, dang_bai_id_2 = t.id2, ly_do_2 = t.ly2, at = now()
    from unnest($1::text[], $2::text[], $3::text[], $4::text[], $5::text[], $6::text[], $7::text[], $8::text[]) t(ma_cau, cu1, cu2, id, chac, ly_do, id2, ly2)
   where x.ma_cau = t.ma_cau and x.nguon = 'ai' and x.dang_bai_id = t.cu1 and x.dang_bai_id_2 is not distinct from t.cu2
     and not exists (select 1 from dai_bdm_gan_cau g where g.ma_cau = x.ma_cau)
  returning x.ma_cau`, ['ma_cau', 'cu1', 'cu2', 'id', 'chac', 'ly_do', 'id2', 'ly2'].map((k) => doi.map((r) => r[k])))
const ms = Date.now() - bd
const t1 = await dem(), g1 = await gan()
const daGhi = new Set(u.rows.map((r) => r.ma_cau)), truot = doi.filter((r) => !daGhi.has(r.ma_cau))
const d1 = doi.filter((r) => r.id !== r.cu1), d2 = doi.filter((r) => r.id === r.cu1)
console.log(`${GHI ? 'GHI' : 'THỬ (rollback)'} · ${CU.length} dòng đề xuất cũ → đổi ${doi.length} (ứng viên 1: ${d1.length} — cao ${d1.filter((r) => r.chac === 'cao').length} · vừa ${d1.filter((r) => r.chac === 'vua').length}, trong đó có ứng viên 2: ${d1.filter((r) => r.id2).length} | chỉ đổi ứng viên 2: ${d2.length}) · không đổi ${khong.length}`)
const vi = {}; for (const k of khong) vi[k.vi] = (vi[k.vi] ?? 0) + 1
console.log('  không đổi vì: ' + (Object.entries(vi).map(([k, v]) => `${k} ${v}`).join(' · ') || '—'))
console.log(`  UPDATE ${u.rowCount} dòng trong ${ms} ms · trượt ${truot.length} (dòng đã khác bản lùi / câu vừa có dòng gán): ${truot.slice(0, 8).map((r) => r.ma_cau).join(', ')}`)
console.log(`  dòng đề xuất ngoài danh sách: ${t0.n} → ${t1.n}, vân tay ${t0.vt === t1.vt ? 'không đổi ✔' : 'ĐỔI ✖'} · bảng gán: ${g0.n} → ${g1.n}, vân tay ${g0.vt === g1.vt ? 'không đổi ✔' : 'ĐỔI ✖'}`)
if (t0.vt !== t1.vt || t0.n !== t1.n || g0.vt !== g1.vt || g0.n !== g1.n) { await c.query('rollback'); throw new Error('đụng dòng ngoài phạm vi — đã ROLLBACK') }
const conCha = (await c.query(`select count(*) filter (where dang_bai_id = any($1))::int c1, count(*) filter (where dang_bai_id_2 = any($1) and not dang_bai_id = any($1))::int c2 from dai_bdm_de_xuat where nguon='ai'`, [[...con.keys()]])).rows[0]
console.log(`  sau lượt này, đề xuất máy còn trỏ vào 18 dạng cũ: ứng viên 1 ${conCha.c1} · chỉ ứng viên 2 ${conCha.c2}`)
const theo = {}; for (const r of d1) theo[r.id] = (theo[r.id] ?? 0) + 1
console.log('  theo dạng mới: ' + Object.entries(theo).sort().map(([k, v]) => `${k.slice(3)}:${v}`).join(' '))
await c.query(GHI ? 'commit' : 'rollback'); await c.end()
if (GHI) fs.writeFileSync(path.join(luot, 'da-ghi.json'), JSON.stringify({ luc: new Date().toISOString(), so_dong: u.rowCount, ma_cau: [...daGhi] }, null, 1))
