// SỔ PHÂN DẠNG — KIỂM MÙ lần hai cho câu mức CAO (Thùy 07/12: "chỉ phân dạng những câu Claude cực kì tự tin"). Không đụng DB.
//   node scripts/kho/so-phan-dang/kiem-mu.mjs xuat <thư mục lượt> [cỡ lô = 60] [--goc <thư mục lô gốc, mặc định <lượt>/goc>]
//     đọc <lượt>/ket_qua.json (sau buoc2-gop) + lô gốc <lượt>/goc/lo-NN.json ⇒ ghi <lượt>/kiem2/<NCD>-NN.json: câu mức cao, KHÔNG kèm dạng của trạm trước.
//   node scripts/kho/so-phan-dang/kiem-mu.mjs gop <thư mục lượt>
//     so <lượt>/kiem2/*.out.json với ket_qua.json: cùng dạng VÀ trạm kiểm chắc 'cao' ⇒ giữ cao; khác ⇒ hạ 'vua' (ly_do ghi dạng của trạm kiểm).
//     Ghi đè <lượt>/ket_qua.json (bản trước giữ ở ket_qua.truoc-kiem.json) + <lượt>/kiem2-lech.json; in số đo mẫu (mau_kiem_dap_an.json) sau kiểm.
import fs from 'node:fs'
import path from 'node:path'

const argv = process.argv.slice(2), iG = argv.indexOf('--goc'), gocDir = iG >= 0 ? argv.splice(iG, 2)[1] : null
const [lenh, luot, coArg] = argv
if (!['xuat', 'gop'].includes(lenh) || !luot) { console.error('Dùng: kiem-mu.mjs xuat|gop <thư mục lượt> [cỡ lô]'); process.exit(2) }
const doc = (f) => JSON.parse(fs.readFileSync(path.join(luot, f), 'utf8'))
const d2 = path.join(luot, 'kiem2')

if (lenh === 'xuat') {
  const co = +(coArg ?? 60)
  const kq = doc('ket_qua.json')
  const goc = new Map()
  const gocThuc = gocDir ?? path.join(luot, 'goc') // 13/12: --goc trước đây đọc mà không dùng
  for (const f of fs.readdirSync(gocThuc).filter((x) => /^lo-\d+\.json$/.test(x)))
    for (const c of JSON.parse(fs.readFileSync(path.join(gocThuc, f), 'utf8'))) goc.set(c.ma_cau, c)
  const theoCd = new Map()
  for (const r of kq) if (r.chac === 'cao' && r.dang_bai_id) (theoCd.get(r.cd) ?? theoCd.set(r.cd, []).get(r.cd)).push(r.ma_cau)
  fs.mkdirSync(d2, { recursive: true })
  const ds = []
  for (const [cd, ma] of [...theoCd].sort()) {
    for (let i = 0, n = 0; i < ma.length; i += co) {
      const lo = ma.slice(i, i + co).map((m) => { const c = goc.get(m); const o = { ma_cau: m, loai: c.loai, de: c.de }; for (const k of ['lua_chon', 'menh_de', 'dap_an', 'loi_giai', 'co_hinh']) if (c[k]) o[k] = c[k]; return o })
      const f = `${cd}-${String(++n).padStart(2, '0')}.json`
      fs.writeFileSync(path.join(d2, f), JSON.stringify(lo, null, 1)); ds.push(`${f} ${lo.length}`)
    }
  }
  console.log(`✔ kiểm mù: ${[...theoCd.values()].flat().length} câu cao → ${ds.length} lô · ${ds.join(' · ')}`)
} else {
  const kq = doc('ket_qua.json')
  const mau = fs.existsSync(path.join(luot, 'mau_kiem_dap_an.json')) ? doc('mau_kiem_dap_an.json') : {}
  const k2 = new Map(), thieu = []
  for (const f of fs.readdirSync(d2).filter((x) => /^NCD\d+-\d+\.json$/.test(x))) {
    const fo = path.join(d2, f.replace('.json', '.out.json'))
    if (!fs.existsSync(fo)) { thieu.push(f); continue }
    for (const r of JSON.parse(fs.readFileSync(fo, 'utf8'))) k2.set(r.ma_cau, r)
  }
  if (thieu.length) { console.error('Chưa có .out.json: ' + thieu.join(', ')); process.exit(1) }
  if (!fs.existsSync(path.join(luot, 'ket_qua.truoc-kiem.json'))) fs.copyFileSync(path.join(luot, 'ket_qua.json'), path.join(luot, 'ket_qua.truoc-kiem.json'))
  const lech = []
  let giu = 0, ha = 0
  for (const r of kq) {
    if (r.chac !== 'cao') continue
    const k = k2.get(r.ma_cau)
    if (k && k.dang_bai_id === r.dang_bai_id && k.chac === 'cao') { giu++; continue }
    lech.push({ ma_cau: r.ma_cau, tram: r.dang_bai_id, kiem: k?.dang_bai_id ?? null, kiem_chac: k?.chac ?? null, kiem_ly_do: k?.ly_do ?? 'không có kết quả kiểm' })
    r.chac = 'vua'
    r.ly_do = `[kiểm mù: ${k?.dang_bai_id ?? 'trống'}${k?.chac === 'vua' ? ' vừa' : ''}] ${r.ly_do ?? ''}`.slice(0, 300)
    ha++
  }
  fs.writeFileSync(path.join(luot, 'ket_qua.json'), JSON.stringify(kq, null, 1))
  fs.writeFileSync(path.join(luot, 'kiem2-lech.json'), JSON.stringify(lech, null, 1))
  const caoMau = kq.filter((r) => r.ma_cau in mau && r.chac === 'cao')
  const dungMau = caoMau.filter((r) => r.dang_bai_id === mau[r.ma_cau]).length
  const that = kq.filter((r) => !(r.ma_cau in mau))
  const dem = (ch) => that.filter((r) => r.chac === ch).length
  console.log(`✔ kiểm mù: giữ cao ${giu} · hạ vừa ${ha}`)
  console.log(`  câu thật ${that.length}: cao ${dem('cao')} · vừa ${dem('vua')} · trống ${that.filter((r) => !r.dang_bai_id).length}`)
  console.log(`  MẪU (nhãn người) ${Object.keys(mau).length} câu: cao ${caoMau.length}, đúng ${dungMau} (${caoMau.length ? (100 * dungMau / caoMau.length).toFixed(1) : '-'}%)` +
    (caoMau.length > dungMau ? ' · lệch: ' + caoMau.filter((r) => r.dang_bai_id !== mau[r.ma_cau]).map((r) => `${r.ma_cau} máy ${r.dang_bai_id} ≠ người ${mau[r.ma_cau]}`).join(' · ') : ''))
}
