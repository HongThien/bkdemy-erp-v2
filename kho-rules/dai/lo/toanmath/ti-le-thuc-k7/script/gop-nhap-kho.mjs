import fs from 'fs'
const T = 'C:/Users/Admin/bk-kho-lam-viec/tlt/'
const rd = (f) => JSON.parse(fs.readFileSync(T + f, 'utf8'))
const out = [], bo = [], dem = {}
const DOI_DANG = { 'BTTL-b3-d1-b5': ['NDB03735', 'trung'] }
for (const F of ['gt-1', 'gt-2', 'bttl', 'sgk']) {
  const j = rd(`out/${F}.v2.json`), k = rd(`out/kiem-${F}.json`)
  const km = Object.fromEntries(k.ket.map((x) => [x.id, x]))
  for (const it of j.items) {
    const kk = km[it.id]
    if (it.loai_nguon !== 'bai_tap') { bo.push([it.id, 'không phải bài tập (ví dụ → ô ví dụ dạng)']); continue }
    if (it.giu_lai) { bo.push([it.id, 'giữ lại: ' + it.giu_lai]); continue }
    if (it.trung_voi) { bo.push([it.id, 'trùng ' + it.trung_voi]); continue }
    if (!kk || !kk.dap_an_khop) { bo.push([it.id, 'kiểm không khớp / thiếu']); continue }
    let dang = it.dang_bai, chac = it.dang_bai_chac
    if (DOI_DANG[it.id]) [dang, chac] = DOI_DANG[it.id]
    if (F === 'gt-2' && !dang) { bo.push([it.id, 'ngoài tỉ lệ thức (dang=null) — chờ Thùy']); continue }
    if (kk.dang_hop === false || kk.dang_hop === null || chac === 'thap') dang = null
    const o = {
      khoi: '7', loai_cau: 'tu_luan', noi_dung: it.noi_dung, loi_giai: it.loi_giai,
      ten_de_goc: it.nguon, nguon: it.nguon, nguon_giai: 'ai', giai_method: 'claude_code', ai_model: 'claude-sonnet-5-5',
    }
    if (it.dap_an && !/^Chứng minh/i.test(it.dap_an)) o.dap_an = it.dap_an
    if (dang) { o.dang_bai = dang; o.dang_bai_chac = chac === 'cao' ? 'cao' : 'vua'; o.dang_bai_ly_do = it.dang_bai_ly_do }
    out.push(o); dem[dang || 'cho'] = (dem[dang || 'cho'] || 0) + 1
  }
}
fs.writeFileSync(T + 'out/nhap-kho.json', JSON.stringify(out, null, 1))
fs.writeFileSync(T + 'out/nhap-kho-bo.json', JSON.stringify(bo, null, 1))
console.log('nhap', out.length, 'bo', bo.length); console.log(dem)
