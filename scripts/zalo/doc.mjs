// MÁY ĐỌC: nhóm nào có tin mới và đã lặng ⇒ đưa Claude đọc một lượt, lưu cảnh báo. --once = làm hết việc rồi thoát.
import { goi, log, nhip, cho } from './chung.mjs'
import { docTin, MODEL } from './claude.mjs'
const ONCE = process.argv.includes('--once')
const hong = new Map()   // nhóm → {lan, toi}: hỏng thì nghỉ thưa dần, không đốt hạn mức

for (;;) {
  let loiCuoi = null
  try {
    for (const { group_id: g } of await goi('fn_zl_viec_doc', ONCE ? { p_lang: 0, p_cho: 0 } : {})) {
      if ((hong.get(g)?.toi ?? 0) > Date.now()) { loiCuoi = hong.get(g).loi; continue }
      try {
        const goiTin = await goi('fn_zl_goi_doc', { p_group: g })
        if (!goiTin.den_stt) continue
        const { kq, usd, giay } = await docTin(goiTin)
        const n = await goi('fn_zl_luu_luot', { p_group: g, p_tu: goiTin.tu_stt, p_den: goiTin.den_stt, p_model: MODEL, p_kq: kq })
        hong.delete(g)
        log(`đọc ${goiTin.tin.filter((t) => t.moi).length} tin mới → ${n} cảnh báo (${giay}s, tương đương ${usd?.toFixed(3) ?? '?'} USD)`)
      } catch (e) {
        const lan = (hong.get(g)?.lan ?? 0) + 1
        hong.set(g, { lan, loi: e.message, toi: Date.now() + Math.min(60, 2 ** lan) * 60_000 }); loiCuoi = e.message
        log(`✗ lượt đọc hỏng lần ${lan}:`, e.message)
      }
    }
  } catch (e) { loiCuoi = e.message; log('✗', e.message) }
  await nhip('doc', loiCuoi ? 'loi' : 'chay', loiCuoi?.slice(0, 200) ?? null)
  if (ONCE) process.exit(loiCuoi ? 1 : 0)
  await cho(60_000)
}
