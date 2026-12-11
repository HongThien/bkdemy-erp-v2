// ============================================================================
// kiem-trung.mjs — KIỂM TRÙNG câu Đại của đề thi / đề cương với kho và với nhau (Thùy 09/12, spec-kho-cau-hoi §20).
//   "1 bài có thể thuộc nhiều đề cương - đề thi của nhiều trường nên nó sẽ trùng. Claude sẽ cần check trùng."
//
//   node scripts/kho/trung/kiem-trung.mjs <khối> <thư mục lượt> [--standard] [--ghi]     # BƯỚC MÁY: trùng chắc ⇒ nhóm trùng · cặp nghi ⇒ nghi-NN.json
//   node scripts/kho/trung/kiem-trung.mjs <khối> <thư mục lượt> --nap-nghi [--ghi]       # sau trạm Claude: đọc nghi-NN.out.json ⇒ nhóm trùng kiểu 'claude'
// Mặc định CHẠY THỬ rồi ROLLBACK; --ghi mới ghi. Chạy TRƯỚC bước đề xuất dạng (so-phan-dang/xuat-de-thi.mjs --standard tự bỏ câu kho đã có).
//
// Câu xét = câu Đại CHƯA duyệt nằm trong đề (--standard: chỉ đề ⭐) của khối. So với MỌI câu Đại còn sống của khối (đã duyệt lẫn chưa).
// TRÙNG CHẮC (máy tự ghi) = cùng hình thức câu (tự luận ≡ trả lời ngắn; trắc nghiệm; Đúng/Sai) VÀ một trong hai:
//   · trùng CHỮ  — đề giống nhau sau khi bỏ lời dẫn nguồn, dấu cách, $, \left \right, dấu câu (khoaChu của sach/loc-trung.mjs)
//   · trùng TOÁN — cùng loại lệnh và biểu thức bằng nhau về mặt toán (máy thay số: bắt đổi thứ tự hạng tử, đổi tên biến)
// NGHI (máy KHÔNG tự ghi) = cùng khuôn chữ khác số + cùng đáp án, hoặc chung một công thức dài ⇒ xuất cho trạm Claude đọc từng cặp (brief-nghi.md).
// Ghi = bảng kho_cau_trung (NHÓM trùng). Không xoá, không sửa câu, không sửa đề, không gán dạng, không đụng da_duyet.
// Câu đã bị người gỡ ("Không phải trùng" — go_at) không bao giờ được đánh dấu lại.
// ============================================================================
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import pg from 'pg'
import { taoChiMuc, khoaChu, khoaToan, khoaNghi } from '../sach/loc-trung.mjs'
import { lanDeXuat } from './lan-de-xuat.mjs'

const a = process.argv.slice(2), KHOI = a[0], LUOT = a[1]
if (!KHOI || !LUOT || KHOI.startsWith('--') || LUOT.startsWith('--')) { console.error('Dùng: node scripts/kho/trung/kiem-trung.mjs <khối> <thư mục lượt> [--standard] [--nap-nghi] [--ghi]'); process.exit(2) }
// hình thức câu: tự luận và trả lời ngắn là MỘT (đều tự làm, không phương án — cùng một bài); trắc nghiệm / Đúng–Sai là hình thức riêng
const hinhThuc = (l) => (l === 'tu_luan' || l === 'tra_loi_ngan' ? 'tu_lam' : l)
const GHI = a.includes('--ghi'), STD = a.includes('--standard'), NAP = a.includes('--nap-nghi'), CO_LO = 50, TOI_DA_UV = 4
const env = (k) => readFileSync('.env', 'utf8').match(new RegExp(`^\\s*${k}\\s*=\\s*(.+?)\\s*$`, 'm'))?.[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env('DATABASE_URL') }); await c.connect()
await c.query(`set statement_timeout = '120s'; set lock_timeout = '5s'`)
await c.query('begin')
try {
  const tienTo = 'T1' + String(KHOI).padStart(2, '0') + '%'
  const { rows: kho } = await c.query(`select ma_cau, noi_dung, dap_an, da_duyet, coalesce(loai_cau, 'tu_luan') loai, anh_de is not null as co_hinh, lua_chon from dai_cau_hoi where xoa_at is null and ma_cau like $1 order by ma_cau`, [tienTo])
  const { rows: trongDe } = await c.query(`
    select distinct c.ma_cau from tai_lieu t
      ${STD ? `join tai_lieu_tag g on g.tai_lieu_id = t.id and g.tag = 'standard'` : ''}
      cross join lateral public.fn_de_thi_cau(t.id) c
     where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = $1 and c.kho = 'dai' and not c.xoa and not c.da_duyet`, [KHOI])
  const { rows: daCo } = await c.query(`select ma_cau, nhom, go_at is not null as go from kho_cau_trung where kho = 'dai' and ma_cau like $1`, [tienTo])
  const theoMa = new Map(kho.map((r) => [r.ma_cau, r]))
  const daGo = new Set(daCo.filter((r) => r.go).map((r) => r.ma_cau)), nhomCu = new Map(daCo.filter((r) => !r.go).map((r) => [r.ma_cau, r.nhom]))
  const xet = trongDe.map((r) => r.ma_cau).filter((m) => theoMa.has(m) && !daGo.has(m)).sort()
  console.log(`K${KHOI}: kho Đại ${kho.length} câu (đã duyệt ${kho.filter((r) => r.da_duyet).length}) · câu chờ duyệt trong đề${STD ? ' ⭐' : ''}: ${xet.length} (đã có nhóm trùng ${xet.filter((m) => nhomCu.has(m)).length}) · người đã gỡ ${daGo.size}`)

  // ── gom cặp trùng ──
  const cap = []   // { a: câu xét, b: bạn trùng, kieu, ly_do }
  let nghi = []
  if (!NAP) {
    const ds = kho.map((r) => ({ id: r.ma_cau, noi_dung: r.noi_dung ?? '', dap_an: r.dap_an }))
    const cm = taoChiMuc(ds), theoDs = new Map(ds.map((x) => [x.id, x]))
    const hopLe = (x, id) => id !== x && !daGo.has(id) && hinhThuc(theoMa.get(id).loai) === hinhThuc(theoMa.get(x).loai)
      && !theoMa.get(x).co_hinh && !theoMa.get(id).co_hinh   // cùng hình thức câu; không kéo câu người đã gỡ
    // 11/12 (K5): khoaChu bỏ dấu phẩy ⇒ '95,2 : 68' ≡ '9,52 : 68'; và không xét phương án ⇒ cùng câu hỏi khác phương án bị ghép. Hai điều kiện thêm:
    // cùng bộ SỐ (giữ dấu phẩy thập phân) và — câu trắc nghiệm — cùng bộ PHƯƠNG ÁN (không kể thứ tự).
    const boSo = (t) => (String(t ?? '').replace(/\\[ ,;!]/g, ' ').replaceAll('{,}', ',').replace(/\$/g, '').match(/\d+(?:[.,]\d+)*/g) ?? []).sort().join('|')
    const boPa = (r) => Array.isArray(r.lua_chon) ? r.lua_chon.map((o) => khoaChu(String(o)) + '#' + boSo(o)).sort().join('¦') : ''
    const cungBai = (x, id) => { const p = theoMa.get(x), q = theoMa.get(id); return boSo(p.noi_dung) === boSo(q.noi_dung) && boPa(p) === boPa(q) }
    // ↑ 11/12: câu CÓ HÌNH không ghép trùng — 'Hình nào dưới đây là tam giác vuông?' mỗi đề một hình, đáp án khác (đợt K5 5A); máy không so được hình
    const uuTien = (ids) => [...new Set(ids)].sort((p, q) => (theoMa.get(q).da_duyet - theoMa.get(p).da_duyet) || (p < q ? -1 : 1))   // câu đã ở kho trước
    for (const x of xet) {
      if (nhomCu.has(x)) continue
      const d = theoDs.get(x)
      const chu = (cm.chu.get(khoaChu(d.noi_dung)) ?? []).filter((id) => hopLe(x, id) && cungBai(x, id))
      const toan = khoaToan(d).manh.flatMap((k) => cm.toan.get(k) ?? []).filter((id) => hopLe(x, id) && cungBai(x, id) && !chu.includes(id))
      if (chu.length || toan.length) {
        for (const id of uuTien(chu)) cap.push({ a: x, b: id, kieu: 'chu', ly_do: 'máy: cùng đề sau khi chuẩn hoá chữ' })
        for (const id of uuTien(toan)) cap.push({ a: x, b: id, kieu: 'toan', ly_do: 'máy: cùng loại lệnh, biểu thức bằng nhau' })
        continue
      }
      const uv = uuTien(khoaNghi(d).flatMap((k) => cm.khuon.get(k) ?? []).filter((id) => hopLe(x, id))).slice(0, TOI_DA_UV)
      if (uv.length) nghi.push({ ma_cau: x, de: d.noi_dung, lua_chon: theoMa.get(x).lua_chon ?? null, dap_an: d.dap_an ?? null, ung_vien: uv.map((id) => ({ ma_cau: id, de: theoMa.get(id).noi_dung, lua_chon: theoMa.get(id).lua_chon ?? null, dap_an: theoMa.get(id).dap_an ?? null, trong_kho: theoMa.get(id).da_duyet })) })
    }
    // một cặp nghi chỉ hỏi MỘT lần (A nghi B và B nghi A ⇒ giữ dòng của câu mã nhỏ)
    const daHoi = new Set()
    nghi = nghi.map((n) => ({ ...n, ung_vien: n.ung_vien.filter((u) => { const k = [n.ma_cau, u.ma_cau].sort().join('|'); if (daHoi.has(k)) return false; daHoi.add(k); return true }) })).filter((n) => n.ung_vien.length)
    mkdirSync(LUOT, { recursive: true })
    writeFileSync(join(LUOT, 'may.json'), JSON.stringify(cap, null, 1))
    for (let i = 0, lo = 1; i < nghi.length; i += CO_LO, lo++) writeFileSync(join(LUOT, `nghi-${String(lo).padStart(2, '0')}.json`), JSON.stringify(nghi.slice(i, i + CO_LO), null, 1))
  } else {
    // ── nạp kết luận của trạm Claude: [{ma_cau, trung_voi: "<mã ứng viên>" | null, ly_do}] — chỉ nhận mã nằm trong ứng viên đã xuất ──
    const uvCua = new Map()
    for (const f of readdirSync(LUOT).filter((x) => /^nghi-\d+\.json$/.test(x))) for (const n of JSON.parse(readFileSync(join(LUOT, f), 'utf8'))) uvCua.set(n.ma_cau, new Set(n.ung_vien.map((u) => u.ma_cau)))
    let tong = 0, sai = 0
    for (const f of readdirSync(LUOT).filter((x) => /^nghi-\d+\.out\.json$/.test(x))) {
      if (!existsSync(join(LUOT, f.replace('.out', '')))) continue
      for (const r of JSON.parse(readFileSync(join(LUOT, f), 'utf8'))) {
        tong++
        if (!r.trung_voi) continue
        if (!uvCua.get(r.ma_cau)?.has(r.trung_voi) || !theoMa.has(r.ma_cau) || !theoMa.has(r.trung_voi)) { sai++; console.log(`  ✘ bỏ ${r.ma_cau} ↔ ${r.trung_voi}: không nằm trong ứng viên đã xuất`); continue }
        if (daGo.has(r.ma_cau) || daGo.has(r.trung_voi)) continue
        cap.push({ a: r.ma_cau, b: r.trung_voi, kieu: 'claude', ly_do: String(r.ly_do ?? '').slice(0, 300) || 'Claude: cùng đề bài' })
      }
    }
    console.log(`trạm Claude: ${tong} câu nghi đã đọc · kết luận trùng ${cap.length}${sai ? ` · bỏ ${sai} dòng sai mã` : ''}`)
  }

  // ── gộp thành NHÓM (cả nhóm cũ) ──
  const cha = new Map(), tim = (x) => { while (cha.get(x) !== x) { cha.set(x, cha.get(cha.get(x))); x = cha.get(x) } return x }
  const them = (x) => { if (!cha.has(x)) cha.set(x, x) }, noi = (x, y) => { them(x); them(y); const p = tim(x), q = tim(y); if (p !== q) cha.set(p < q ? q : p, p < q ? p : q) }
  const nhomCuTv = new Map(); for (const [m, n] of nhomCu) { if (!nhomCuTv.has(n)) nhomCuTv.set(n, []); nhomCuTv.get(n).push(m) }
  const dinh = new Set(cap.flatMap((p) => [p.a, p.b]))
  for (const [, tv] of nhomCuTv) if (tv.some((m) => dinh.has(m))) for (const m of tv) noi(tv[0], m)
  for (const p of cap) noi(p.a, p.b)
  const kieuCua = new Map(), lyDoCua = new Map()
  for (const p of cap) for (const m of [p.a, p.b]) if (!kieuCua.has(m) || (kieuCua.get(m) !== 'chu' && p.kieu === 'chu')) { kieuCua.set(m, p.kieu); lyDoCua.set(m, `${p.ly_do} (${m === p.a ? p.b : p.a})`) }
  const cum = new Map(); for (const m of cha.keys()) { const g = tim(m); if (!cum.has(g)) cum.set(g, []); cum.get(g).push(m) }
  const moi = [], doiNhom = []
  for (const tv of cum.values()) {
    const nhan = [...new Set(tv.map((m) => nhomCu.get(m)).filter(Boolean))].sort()
    const nhom = nhan[0] ?? [...tv].sort()[0]
    for (const cu of nhan.slice(1)) doiNhom.push([cu, nhom])
    for (const m of tv) if (!nhomCu.has(m)) moi.push({ ma_cau: m, nhom, kieu: kieuCua.get(m) ?? 'chu', ly_do: lyDoCua.get(m) ?? null })
  }
  for (const [cu, nhom] of doiNhom) await c.query(`update kho_cau_trung set nhom = $2 where kho = 'dai' and nhom = $1`, [cu, nhom])
  const ghi = await c.query(`
    insert into kho_cau_trung (kho, mon, ma_cau, nhom, kieu, ly_do, nguon)
    select 'dai', 'Toán', t.ma, t.nhom, t.kieu, t.ly, 'ai' from unnest($1::text[], $2::text[], $3::text[], $4::text[]) t(ma, nhom, kieu, ly)
    on conflict (kho, ma_cau) do nothing`, [moi.map((x) => x.ma_cau), moi.map((x) => x.nhom), moi.map((x) => x.kieu), moi.map((x) => x.ly_do)])
  const lan = await lanDeXuat(c)

  // ── báo cáo (đọc lại từ view — đúng cái màn đề sẽ hiện) ──
  const { rows: [tk] } = await c.query(`
    select count(*) filter (where v.da_co)::int da_co, count(*) filter (where not v.da_co)::int cho,
           count(distinct v.nhom) filter (where not v.da_co and v.ma_trong_kho is null)::int nhom_cho
      from kho_cau_trung_v v where v.kho = 'dai' and v.ma_cau = any($1)`, [xet])
  console.log(`${NAP ? 'nạp kết luận Claude' : 'bước máy'}: ${cap.length} cặp (chữ ${cap.filter((p) => p.kieu === 'chu').length} · toán ${cap.filter((p) => p.kieu === 'toan').length} · Claude ${cap.filter((p) => p.kieu === 'claude').length}) ⇒ thêm ${ghi.rowCount} dòng nhóm${doiNhom.length ? ` · gộp ${doiNhom.length} nhóm cũ` : ''}`)
  console.log(`câu chờ duyệt trong đề${STD ? ' ⭐' : ''} sau lượt này: ĐÃ CÓ TRONG KHO ${tk.da_co} · trùng nhau, chưa bản nào ở kho ${tk.cho} câu / ${tk.nhom_cho} nhóm (duyệt một bản là đủ)`)
  console.log(`lan đề xuất sang bản trùng: dạng ${lan.de_xuat} · để trống ${lan.de_trong} · Đúng/Sai ${lan.dung_sai}`)
  if (!NAP) console.log(`cặp NGHI chờ Claude đọc: ${nghi.length} câu → ${Math.ceil(nghi.length / CO_LO)} lô ${join(LUOT, 'nghi-NN.json')} (brief: scripts/kho/trung/brief-nghi.md)`)
  const { rows: [{ n }] } = await c.query(`select count(*)::int n from dai_bdm_gan_cau g where g.at = now()`)
  if (n) throw new Error(`có ${n} dòng gán dạng mới sinh trong lượt này — script này không được gán; dừng.`)
  await c.query(GHI ? 'commit' : 'rollback')
  console.log(GHI ? '✔ ĐÃ GHI' : '↩ ROLLBACK (chạy thử) — thêm --ghi để ghi thật')
} catch (e) { await c.query('rollback'); console.error('LỖI → rollback:', e.message); process.exitCode = 1 }
await c.end()
