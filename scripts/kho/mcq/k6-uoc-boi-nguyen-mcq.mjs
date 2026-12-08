// ============================================================================
// k6-uoc-boi-nguyen-mcq.mjs — form MCQ cho nhóm K6 «Tìm số nguyên thoả điều kiện chia hết» (NNB01638): NDB04119 · NDB01325 (08/12).
// Máy MCQ chung (mcq-sinh / mcq-auto) không đọc được đáp số là TẬP số nguyên `$x\in\{-54;…;54\}$`, và 18 câu tự luận để trống cột dap_an
// (đáp số nằm ở dòng "Vậy …" của lời giải) ⇒ đường riêng. Mỗi nhiễu = kết quả tính lại THẬT (vét cạn) của một đường sai có tên:
//   · Bội của MỘT số trong khoảng   ($x\vdots k$ và $a<x<b$):      R554 quên bội âm · R555 sót số 0 · R73 nhầm bội ↔ ước · R74 biên · R75 sót số lớn nhất
//   · Ước của MỘT số có điều kiện dấu ($N\vdots x$ và $x<0$ / $x>0$): R554 chỉ ước dương · R541 bỏ điều kiện dấu · D17 sót ±N · D18 sót ±1
//   · Bội CHUNG trong khoảng        ($x\vdots a$; $x\vdots b$; $lo<x<hi$): R554 · R555 · R80 lấy tích làm BCNN (dự phòng; bỏ khi chỉ còn {0}) ·
//                                    R78 chỉ bội của một số · R74 biên · R75 sót số lớn nhất · R64 nhân lại sót một thừa số · R77 dùng ƯCLN
//   · Ước CHUNG                     ($A\vdots x$ và $B\vdots x$):   R554 chỉ ước dương · R541 chỉ xét ước của một số · D17 sót ±ƯCLN · D18 sót ±1
// Phương án đúng = tập máy giải lại từ đề, PHẢI khớp nhân chứng thứ hai (dap_an của kho, hoặc dòng "Vậy $x\in\{…\}$" cuối lời giải đã duyệt);
// lệch ⇒ bỏ câu. KHÔNG làm: câu vốn là trắc nghiệm · câu trả lời ngắn một giá trị (đường sai thật cho ra tập hoặc số ngoài khoảng, không đủ 3 nhiễu
// cùng hình thức) · tập vô hạn ($x<100$).
//   node scripts/kho/mcq/k6-uoc-boi-nguyen-mcq.mjs            # chạy thử: in từng form, ghi trong transaction rồi ROLLBACK
//   node scripts/kho/mcq/k6-uoc-boi-nguyen-mcq.mjs --ghi      # ghi form chờ duyệt (da_duyet=false); câu đã có form ⇒ bỏ qua, chạy lại an toàn
//   node scripts/kho/mcq/k6-uoc-boi-nguyen-mcq.mjs --duyet [--ghi]   # máy ký form CHỜ của đúng lô (chỉ khi có lệnh — 08/12 "Máy ký cả lô"); không --ghi ⇒ ROLLBACK
// ============================================================================
import { readFileSync } from 'node:fs'
import pg from 'pg'
import { loiHinhThuc } from '../../lib/mcq-hinh-thuc.mjs'

const a = process.argv.slice(2), GHI = a.includes('--ghi'), IM = a.includes('--im')
const DANG = ['NDB04119', 'NDB01325']
const MODEL = 'claude-fable-5-2 (k6-uoc-boi-nguyen-mcq)'
const TOI_DA = 10 // phương án nhiễu dài quá 10 phần tử thì bỏ (lệch hẳn hình thức với đáp án)
const env = Object.fromEntries(readFileSync(new URL('../../../.env', import.meta.url), 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))

// ---------- số học ----------
const ucln = (x, y) => { x = Math.abs(x); y = Math.abs(y); while (y) [x, y] = [y, x % y]; return x }
const bcnn = (x, y) => Math.abs(x * y) / ucln(x, y)
const uocDuong = (n) => { n = Math.abs(n); const r = []; for (let d = 1; d <= n; d++) if (n % d === 0) r.push(d); return r }
const uocNguyen = (n) => [...uocDuong(n).map((d) => -d).reverse(), ...uocDuong(n)]
const nguyenTo = (n) => { const r = []; for (let p = 2; n > 1; p++) if (n % p === 0) { r.push(p); while (n % p === 0) n /= p } return r }
const trong = (v, K) => (K.loInc ? v >= K.lo : v > K.lo) && (K.hiInc ? v <= K.hi : v < K.hi)
const boiTrong = (m, K) => { const r = []; for (let v = Math.ceil(K.lo / m) * m; v <= K.hi; v += m) if (trong(v, K)) r.push(v); return r }
const khoa = (s) => s.join('; ')
const fm = (s) => `$x\\in\\{${s.join(';')}\\}$`

// ---------- đọc đề ----------
function docDe(noiDung) {
  const t = String(noiDung).replace(/\$/g, '').replace(/\\left|\\right|\\,|\\ /g, '')
  const so = (s) => Number(s.replace(/[()\s]/g, ''))
  const boi = [], uoc = []
  for (const m of t.matchAll(/(x|\(?-?\d+\)?)\s*\\vdots\s*(x|\(?\s*-?\d+\s*\)?)/g)) {
    if (m[1] === 'x' && m[2] !== 'x') boi.push(Math.abs(so(m[2])))
    else if (m[2] === 'x' && m[1] !== 'x') uoc.push(Math.abs(so(m[1])))
    else return { bo: 'điều kiện chia hết lạ' }
  }
  let K = null, dau = null
  const k2 = t.match(/(-?\d+)\s*(<|\\le|\\leq)\s*x\s*(<|\\le|\\leq)\s*(-?\d+)/)
  if (k2) K = { lo: +k2[1], loInc: k2[2] !== '<', hi: +k2[4], hiInc: k2[3] !== '<' }
  else { const d = t.match(/x\s*([<>])\s*(-?\d+)/); if (d) dau = { chieu: d[1], moc: +d[2] } }
  if (boi.length && uoc.length) return { bo: 'trộn điều kiện ước và bội' }
  if (boi.length === 1 && K) return { ho: 'boi', k: boi[0], K }
  if (boi.length >= 2 && K) return { ho: 'boi-chung', ks: boi, K }
  if (boi.length && !K) return { bo: 'tập vô hạn (không chặn hai phía)' }
  if (uoc.length === 1 && dau && dau.moc === 0) return { ho: 'uoc', N: uoc[0], am: dau.chieu === '<' }
  if (uoc.length === 2 && !dau && !K) return { ho: 'uoc-chung', Ns: uoc }
  return { bo: 'khuôn đề chưa có đường sai' }
}

// ---------- đường sai theo họ: trả { T (tập đúng, tăng dần), ung: [{ s, rule, duong }] theo thứ tự ưu tiên } ----------
function hoBoi({ k, K }) {
  const T = boiTrong(k, K), ung = []
  if (T.some((v) => v < 0)) ung.push({ s: T.filter((v) => v >= 0), rule: 'R554', duong: 'chỉ liệt kê các bội không âm, quên các bội âm' })
  if (T.includes(0)) ung.push({ s: T.filter((v) => v !== 0), rule: 'R555', duong: 'liệt kê sót số 0 (0 chia hết cho mọi số khác 0)' })
  ung.push({ s: uocNguyen(k).filter((v) => trong(v, K)), rule: 'R73', duong: `nhầm bội thành ước: liệt kê các ước của ${k} nằm trong khoảng` })
  ung.push({ s: boiTrong(k, { ...K, loInc: !K.loInc, hiInc: !K.hiInc }), rule: 'R74', duong: 'nhầm biên đóng / mở của khoảng: lấy cả số ở biên' })
  if (T.length >= 2) ung.push({ s: T.slice(0, -1), rule: 'R75', duong: `liệt kê sót số lớn nhất ${T.at(-1)}` })
  return { T, ung }
}
function hoUoc({ N, am }) {
  const duong = uocDuong(N), tat = uocNguyen(N), T = am ? duong.map((d) => -d).reverse() : duong, ung = []
  if (am) ung.push({ s: duong, rule: 'R554', duong: 'chỉ liệt kê các ước dương, quên ước âm (trái điều kiện $x<0$)' })
  ung.push({ s: tat, rule: 'R541', choDai: true, duong: `bỏ sót điều kiện $x${am ? '<' : '>'}0$, liệt kê mọi ước của ${N}` })
  ung.push({ s: T.filter((v) => Math.abs(v) !== N), rule: 'D17', duong: `liệt kê sót ước ${am ? -N : N}` })
  ung.push({ s: T.filter((v) => Math.abs(v) !== 1), rule: 'D18', duong: `liệt kê sót ước ${am ? -1 : 1}` })
  return { T, ung }
}
function hoBoiChung({ ks, K }) {
  const L = ks.reduce(bcnn), g = ks.reduce(ucln), tich = ks.reduce((p, q) => p * q, 1), T = boiTrong(L, K), ung = []
  const lon = Math.max(...ks), kia = ks.filter((k) => k !== lon)
  if (T.some((v) => v < 0)) ung.push({ s: T.filter((v) => v >= 0), rule: 'R554', duong: 'chỉ liệt kê các bội chung không âm, quên các bội âm' })
  if (T.includes(0)) ung.push({ s: T.filter((v) => v !== 0), rule: 'R555', duong: 'liệt kê sót số 0 (0 chia hết cho mọi số khác 0)' })
  if (tich !== L && khoa(boiTrong(tich, K)) !== '0') ung.push({ s: boiTrong(tich, K), rule: 'R80', duong: `lấy tích ${ks.join(' · ')} = ${tich} làm BCNN (đúng là ${L})` })
  if (lon !== L) ung.push({ s: boiTrong(lon, K), rule: 'R78', duong: `chỉ liệt kê bội của ${lon}, quên điều kiện chia hết cho ${kia.join(', ')}` })
  ung.push({ s: boiTrong(L, { ...K, loInc: !K.loInc, hiInc: !K.hiInc }), rule: 'R74', duong: 'nhầm biên đóng / mở của khoảng: lấy cả số ở biên' })
  if (T.length >= 2) ung.push({ s: T.slice(0, -1), rule: 'R75', duong: `liệt kê sót số lớn nhất ${T.at(-1)}` })
  for (const p of nguyenTo(L)) ung.push({ s: boiTrong(L / p, K), rule: 'R64', duong: `tìm BCNN nhân sót thừa số ${p} nên lấy ${L / p} thay cho ${L}` })
  if (g !== L && g > 1) ung.push({ s: boiTrong(g, K), rule: 'R77', duong: `nhầm BCNN thành ƯCLN: liệt kê bội của ${g}` })
  return { T, ung }
}
function hoUocChung({ Ns }) {
  const g = Ns.reduce(ucln), T = uocNguyen(g), ung = []
  ung.push({ s: uocDuong(g), rule: 'R554', duong: 'chỉ liệt kê các ước chung dương, quên ước âm' })
  if (Ns[0] !== g) ung.push({ s: uocNguyen(Ns[0]), rule: 'R541', choDai: true, duong: `chỉ xét ước của ${Ns[0]}, bỏ sót điều kiện ${Ns[1]} chia hết cho $x$` })
  ung.push({ s: T.filter((v) => Math.abs(v) !== g), rule: 'D17', duong: `liệt kê sót ước chung lớn nhất ±${g}` })
  ung.push({ s: T.filter((v) => Math.abs(v) !== 1), rule: 'D18', duong: 'liệt kê sót ước ±1' })
  return { T, ung }
}
const HO = { boi: hoBoi, uoc: hoUoc, 'boi-chung': hoBoiChung, 'uoc-chung': hoUocChung }

// 3 nhiễu: tập khác rỗng, khác đáp án, khác nhau đôi một, 3 rule khác nhau, ≤ 1 dự phòng, không dài quá TOI_DA
function chon3(T, ung, duPhong) {
  const n = [], daV = new Set([khoa(T)]), daR = new Set(); let dp = 0
  for (const o of ung) {
    if (!o.s.length || (!o.choDai && o.s.length > Math.max(TOI_DA, T.length + 3)) || daV.has(khoa(o.s)) || daR.has(o.rule) || (duPhong.has(o.rule) && dp)) continue
    n.push({ text: fm(o.s), dung: false, rule: o.rule, duong_sai: o.duong }); daV.add(khoa(o.s)); daR.add(o.rule); if (duPhong.has(o.rule)) dp++
    if (n.length === 3) return n
  }
  return null
}
// nhân chứng thứ hai: tập ghi trong dap_an của kho, hoặc dòng "Vậy $x\in\{…\}$" cuối cùng của lời giải
function nhanChung(c) {
  const lay = (s) => { const m = [...String(s ?? '').matchAll(/x\s*\\in\s*\\\{([^}]*)\\\}/g)].at(-1); return m ? m[1].split(';').map((x) => Number(x.trim())).sort((p, q) => p - q) : null }
  if (String(c.dap_an ?? '').trim()) return { tu: 'dap_an', s: lay(c.dap_an) }
  const vay = [...String(c.loi_giai ?? '').matchAll(/Vậy[^\n]*/g)].at(-1)
  return { tu: 'lời giải', s: vay ? lay(vay[0]) : null }
}

const db = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } }); await db.connect()
const q = async (s, p) => (await db.query(s, p)).rows
let ma = 0
try {
  await q('begin')
  if (a.includes('--duyet')) {
    // MÁY KÝ form CHỜ của đúng lô này (ai_model của lô + câu thuộc 2 dạng) — chỉ chạy khi có lệnh; form lỗi hình thức không ký
    const forms = await q(`select f.id, f.ma_cau, f.lua_chon, c.noi_dung from dai_cau_form_tn f join bdm_cau_hoi c on c.ma_cau = f.ma_cau
      where c.dang_chinh = any($1) and f.xoa_at is null and not f.da_duyet and f.ai_model = $2 order by f.ma_cau limit 500`, [DANG, MODEL])
    const bad = forms.filter((f) => loiHinhThuc(f.noi_dung, f.lua_chon.map((o) => o.text)).length), dat = forms.filter((f) => !bad.includes(f))
    console.log(`form chờ của lô ${forms.length} · loại vì hình thức ${bad.length} · ký ${dat.length}`)
    const [ad] = await q("select tk.id, tk.nhan_su_id from tai_khoan tk join nhan_su ns on ns.id = tk.nhan_su_id where lower(ns.email) = 'admin@gmail.com' limit 1")
    await q("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: ad.id, role: 'authenticated' })])
    if (dat.length) console.log('duyệt', JSON.stringify((await q(`select fn_mcq_form_duyet_batch('dai', $1::uuid[], $2) r`, [dat.map((x) => x.id), ad.nhan_su_id]))[0].r))
    await q(GHI ? 'commit' : 'rollback'); console.log(GHI ? '■ ĐÃ DUYỆT' : '□ THỬ ⇒ ROLLBACK')
    await db.end(); process.exit(0)
  }
  const rule = new Map((await q('select ma, du_phong from dai_mcq_rule where active')).map((r) => [r.ma, r]))
  const duPhong = new Set([...rule.values()].filter((r) => r.du_phong).map((r) => r.ma))
  const cau = await q(`select c.ma_cau, c.dang_chinh, c.loai_cau, c.noi_dung, c.dap_an, c.loi_giai, c.lua_chon, c.menh_de, c.da_duyet,
      exists (select 1 from dai_cau_form_tn f where f.ma_cau = c.ma_cau and f.xoa_at is null) co_form
    from bdm_cau_hoi c where c.dang_chinh = any($1) and c.kho_goc = 'dai' and c.xoa_at is null order by c.dang_chinh, c.ma_cau limit 500`, [DANG])
  const out = [], bo = []; let vt = 0
  for (const c of cau) {
    const loai = (ly) => bo.push({ ma_cau: c.ma_cau, dang: c.dang_chinh, ly })
    if (c.lua_chon || c.menh_de) { loai('vốn là trắc nghiệm'); continue }
    if (!c.da_duyet) { loai('câu chưa duyệt'); continue }
    if (c.co_form) { loai('đã có form'); continue }
    if (c.loai_cau === 'tra_loi_ngan') { loai('trả lời ngắn một giá trị — không đủ 3 nhiễu cùng hình thức'); continue }
    const d = docDe(c.noi_dung); if (d.bo) { loai(d.bo); continue }
    const { T, ung } = HO[d.ho](d)
    if (!T.length) { loai('giải lại ra tập rỗng'); continue }
    const nc = nhanChung(c)
    if (!nc.s || khoa(nc.s) !== khoa(T)) { loai(`máy giải ${khoa(T)} ≠ ${nc.tu} ${nc.s ? khoa(nc.s) : '(không đọc được)'}`); continue }
    for (const o of ung) if (!rule.has(o.rule)) throw new Error(`rule ${o.rule} chưa có / chưa active trong dai_mcq_rule — áp migration rule trước`)
    const nhieu = chon3(T, ung, duPhong); if (!nhieu) { loai('không đủ 3 đường sai khác nhau'); continue }
    const dungText = String(c.dap_an ?? '').trim() || fm(T)
    const vtri = vt % 4, lc = [...nhieu]; lc.splice(vtri, 0, { text: dungText, dung: true })
    const ht = loiHinhThuc(c.noi_dung, lc.map((o) => o.text)); if (ht.length) { loai('hình thức: ' + ht.join(', ')); continue }
    vt++
    out.push({ ma_cau: c.ma_cau, dang: c.dang_chinh, ho: d.ho, noi_dung: c.noi_dung, dap_an: 'ABCD'[vtri], key: khoa(T), nhan_chung: nc.tu, lua_chon: lc })
  }
  // kiểm máy cả lô trước khi ghi
  for (const o of out) {
    const lc = o.lua_chon, v = lc.map((x) => khoa([...x.text.matchAll(/-?\d+/g)].map((m) => +m[0]).sort((p, r) => p - r))), rs = lc.filter((x) => !x.dung).map((x) => x.rule)
    const loi = []
    if (lc.length !== 4 || lc.filter((x) => x.dung).length !== 1 || !lc['ABCD'.indexOf(o.dap_an)].dung) loi.push('cấu trúc 4 phương án / 1 đúng')
    if (v['ABCD'.indexOf(o.dap_an)] !== o.key) loi.push('phương án đúng ≠ key')
    if (new Set(v).size !== 4) loi.push('giá trị trùng nhau')
    if (new Set(rs).size !== 3 || rs.some((r) => !rule.has(r)) || rs.filter((r) => duPhong.has(r)).length > 1) loi.push('rule')
    if (loi.length) throw new Error(`${o.ma_cau} FAIL: ${loi.join(' · ')}`)
  }
  const dem = { A: 0, B: 0, C: 0, D: 0 }, ruleDem = {}
  for (const o of out) {
    dem[o.dap_an]++; for (const x of o.lua_chon) if (x.rule) ruleDem[x.rule] = (ruleDem[x.rule] || 0) + 1
    if (!IM) { console.log(`\n${o.ma_cau} · ${o.dang} · ${o.ho} · nhân chứng: ${o.nhan_chung}\n  ${o.noi_dung}`); o.lua_chon.forEach((x, i) => console.log(`  ${'ABCD'[i]}${x.dung ? ' ✔' : '  '} ${x.text}${x.dung ? '' : `   ← ${x.rule}: ${x.duong_sai}`}`)) }
    await q(`insert into dai_cau_form_tn (ma_cau, lua_chon, dap_an, key_gia_tri, nguon, ai_model) values ($1, $2::jsonb, $3, $4, 'ai', $5)`,
      [o.ma_cau, JSON.stringify(o.lua_chon), o.dap_an, o.key, MODEL])
  }
  console.log(`\n${GHI ? '■ GHI THẬT' : '□ CHẠY THỬ (ROLLBACK)'} · câu trong 2 dạng ${cau.length} · form mới ${out.length} · bỏ ${bo.length}`)
  console.log('  phân bố đúng', JSON.stringify(dem), '· rule', JSON.stringify(ruleDem))
  const theoDang = {}; for (const o of out) theoDang[o.dang] = (theoDang[o.dang] || 0) + 1; console.log('  form theo dạng', JSON.stringify(theoDang))
  for (const b of bo) console.log(`  ✘ ${b.ma_cau} (${b.dang}): ${b.ly}`)
  await q(GHI ? 'commit' : 'rollback')
} catch (e) { ma = 1; await q('rollback').catch(() => {}); console.error('LỖI — đã rollback:', e.message) } finally { await db.end() }
process.exit(ma)
