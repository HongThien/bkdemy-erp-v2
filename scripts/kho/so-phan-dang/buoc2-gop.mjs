// SỔ PHÂN DẠNG — GỘP bước 2 + đo mẫu + so lượt cũ. Không đụng DB.
//   node scripts/kho/so-phan-dang/buoc2-gop.mjs <khoi> <thư mục lượt> <mẫu.json> [ket_qua lượt cũ]
// Đọc <lượt>/b1-ket_qua.json + <lượt>/<NCD>/lo-NN(.out).json (lai-NN.out.json ghi đè — lượt xếp lại).
// Ghi <lượt>/ket_qua.json (đủ mọi câu; ghi DB bằng so-phan-dang/nap-de-xuat.mjs — chỉ ĐỀ XUẤT, Thùy 08/12) · mau_kiem_dap_an.json · lech-mau.json · tra-ve.json.
import fs from 'node:fs'
import path from 'node:path'
const [khoi, luot, fMau, fCu] = process.argv.slice(2)
const so = path.join('kho-rules', 'dai', 'so-phan-dang', 'k' + khoi)
const maCua = {} // NDB → NCD (mục B của sổ)
for (const f of fs.readdirSync(so).filter((x) => /^NCD\d+\.md$/.test(x))) {
  const B = fs.readFileSync(path.join(so, f), 'utf8').split('## B.')[1].split('## C.')[0]
  for (const m of B.matchAll(/^- \*\*(NDB\d+)\*\*/gm)) maCua[m[1]] = f.slice(0, -3)
}
const b1 = JSON.parse(fs.readFileSync(path.join(luot, 'b1-ket_qua.json'), 'utf8'))
const ra = new Map(), loi = []
// mọi lô thường trước, lô xếp lại (lai-) sau ⇒ kết quả xếp lại ghi đè, bất kể thư mục chủ đề nào
const tepAll = fs.readdirSync(luot).filter((x) => /^NCD\d+$/.test(x)).flatMap((cd) => fs.readdirSync(path.join(luot, cd)).filter((x) => /^(lo|lai)-\d+\.json$/.test(x)).map((f) => ({ cd, f })))
  .sort((x, y) => (x.f.startsWith('lai') - y.f.startsWith('lai')) || (x.cd + x.f).localeCompare(y.cd + y.f))
{
  for (const { cd, f } of tepAll) {
    const d = path.join(luot, cd)
    const vao = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8'))
    const fo = path.join(d, f.replace('.json', '.out.json'))
    if (!fs.existsSync(fo)) { loi.push(`${cd}/${f}: chưa có .out.json`); continue }
    const o = new Map(JSON.parse(fs.readFileSync(fo, 'utf8')).map((r) => [r.ma_cau, r]))
    for (const v of vao) {
      const r = o.get(v.ma_cau)
      if (!r) { loi.push(`${cd}/${f}: thiếu ${v.ma_cau}`); continue }
      let id = r.dang_bai_id ?? null, chac = id ? r.chac : null
      if (id && maCua[id] !== cd) { loi.push(`${cd}/${f}: ${v.ma_cau} mã ${id} không thuộc sổ ${cd} ⇒ trống`); id = null; chac = null }
      if (id && !['cao', 'vua'].includes(chac)) chac = 'vua'
      // ứng viên thứ hai (spec-giai-bai §A3, Thùy 08/12): chỉ khi mức vừa, khác ứng viên thứ nhất, mã có trong sổ của KHỐI (được khác chủ đề: câu nằm ở ranh hai chủ đề — 09/12, K9 T109000000027)
      const id2 = id && chac === 'vua' && r.dang_bai_id_2 && r.dang_bai_id_2 !== id && maCua[r.dang_bai_id_2] ? r.dang_bai_id_2 : null
      if (r.dang_bai_id_2 && !id2) loi.push(`${cd}/${f}: ${v.ma_cau} bỏ ứng viên thứ hai ${r.dang_bai_id_2} (không hợp lệ / không phải mức vừa)`)
      ra.set(v.ma_cau, { ma_cau: v.ma_cau, dang_bai_id: id, chac, ly_do: r.ly_do ?? '', cd, ...(id2 ? { dang_bai_id_2: id2, ly_do_2: r.ly_do_2 ?? '' } : {}) })
    }
  }
}
const kq = b1.map((r) => ra.get(r.ma_cau) ?? (/^NCD/.test(r.cd)
  ? (loi.push(`${r.ma_cau}: chủ đề ${r.cd} chưa có kết quả bước 2`), { ma_cau: r.ma_cau, dang_bai_id: null, chac: null, ly_do: 'CHƯA CHẠY BƯỚC 2', cd: r.cd })
  : { ma_cau: r.ma_cau, dang_bai_id: null, chac: null, ly_do: `KHÔNG THUỘC CHỦ ĐỀ: ${r.cd === 'HINH' ? 'Hình học' : 'ngoài bản đồ K' + khoi} — ${r.ly_do}`, cd: r.cd }))
// bước 1 chỉ "vừa" chắc chủ đề ⇒ không để mức cao
for (const r of kq) { const c1 = b1.find((x) => x.ma_cau === r.ma_cau); if (c1.chac === 'vua' && r.chac === 'cao') { r.chac = 'vua'; r.ly_do = `[chủ đề chưa chắc: ${c1.ly_do}] ${r.ly_do}` } }
// câu rơi vào chỗ sổ tự mâu thuẫn (người gộp ghi ở ha-muc.json: {ma_cau: lý do}) ⇒ không để mức cao
const fHa = path.join(luot, 'ha-muc.json')
const ha = fs.existsSync(fHa) ? JSON.parse(fs.readFileSync(fHa, 'utf8')) : {}
for (const r of kq) if (ha[r.ma_cau] && r.chac === 'cao') { r.chac = 'vua'; r.ly_do = `[${ha[r.ma_cau]}] ${r.ly_do}` }
fs.writeFileSync(path.join(luot, 'ket_qua.json'), JSON.stringify(kq, null, 1))
// trả về chủ đề khác: mã NCD trong lý do; trạm ghi KHAC mà có nêu mã dạng ⇒ suy chủ đề từ mã dạng đó
const veDau = (ly) => ly.match(/NCD\d+/)?.[0] ?? maCua[ly.match(/NDB\d+/)?.[0]] ?? null
const traVe = kq.filter((r) => /^KHÔNG THUỘC CHỦ ĐỀ/.test(r.ly_do) && /^NCD/.test(r.cd)).map((r) => ({ ma_cau: r.ma_cau, tu: r.cd, ve: veDau(r.ly_do), ly_do: r.ly_do }))
fs.writeFileSync(path.join(luot, 'tra-ve.json'), JSON.stringify(traVe, null, 1))

const mau = JSON.parse(fs.readFileSync(fMau, 'utf8'))
fs.writeFileSync(path.join(luot, 'mau_kiem_dap_an.json'), JSON.stringify(mau, null, 1))
const m = kq.filter((r) => r.ma_cau in mau), mc = m.filter((r) => r.chac === 'cao')
const dung = (r) => r.dang_bai_id === mau[r.ma_cau]
const lech = mc.filter((r) => !dung(r)).map((r) => ({ ma_cau: r.ma_cau, may: r.dang_bai_id, nguoi: mau[r.ma_cau], ly_do: r.ly_do }))
fs.writeFileSync(path.join(luot, 'lech-mau.json'), JSON.stringify(lech, null, 1))

const that = kq.filter((r) => !(r.ma_cau in mau))
const dem = (a, f) => a.filter(f).length
if (loi.length) console.log(loi.slice(0, 30).join('\n') + (loi.length > 30 ? `\n… ${loi.length} lỗi` : ''))
console.log(`câu thật ${that.length}: cao ${dem(that, (r) => r.chac === 'cao')} · vừa ${dem(that, (r) => r.chac === 'vua')} · trống ${dem(that, (r) => !r.dang_bai_id)} · trả về chủ đề khác ${traVe.length}`)
console.log(`MẪU ${m.length}: đúng ${dem(m, dung)} · mức cao ${mc.length}, đúng ${dem(mc, dung)} = ${(100 * dem(mc, dung) / Math.max(1, mc.length)).toFixed(1)}% · vừa ${dem(m, (r) => r.chac === 'vua')} (đúng ${dem(m, (r) => r.chac === 'vua' && dung(r))}) · trống ${dem(m, (r) => !r.dang_bai_id)}`)
if (fCu && fs.existsSync(fCu)) {
  const cu = new Map(JSON.parse(fs.readFileSync(fCu, 'utf8')).map((r) => [r.ma_cau, r]))
  const caoCa2 = that.filter((r) => r.chac === 'cao' && cu.get(r.ma_cau)?.chac === 'cao')
  console.log(`so lượt cũ (câu thật, cả hai mức cao ${caoCa2.length}): trùng dạng ${dem(caoCa2, (r) => cu.get(r.ma_cau).dang_bai_id === r.dang_bai_id)}`)
}
