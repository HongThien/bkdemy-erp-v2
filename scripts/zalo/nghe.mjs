// MÁY NGHE: giữ phiên nick phụ, ghi tin của nhóm đang bật theo dõi vào DB ngay lúc đến. Không gửi gì.
import { goi, log, nhip, cho } from './chung.mjs'
import { dangNhapLai } from './zalo.mjs'
import { doiTin, nghiBaoLau } from './doi-tin.mjs'

// Hàng chờ trong bộ nhớ: DB lỗi tạm thời thì giữ lại, gửi lại lượt sau (fn_zl_ghi bỏ tin trùng).
let hang = [], dangDay = false
async function day() {
  if (dangDay || !hang.length) return
  dangDay = true
  const lo = hang.slice(0, 200)
  try { const n = await goi('fn_zl_ghi', { p_tin: lo }); hang = hang.slice(lo.length); if (n) log(`ghi ${n} tin`) }
  catch (e) { log(`chưa ghi được, giữ ${hang.length} tin trong hàng chờ:`, e.message) }
  finally { dangDay = false }
}
const nhan = (ms) => { hang.push(...ms.map(doiTin).filter(Boolean)); void day() }

let trangThai = 'mat_ket_noi', ghiChu = 'đang khởi động'
const dat = (t, g = null) => { trangThai = t; ghiChu = g; return nhip('nghe', t, g) }
setInterval(() => { void nhip('nghe', trangThai, ghiChu); void day() }, 60_000)

let lan = 0
for (;;) {
  let z
  try { z = await dangNhapLai() } catch (e) {
    // Lỗi mạng thì thử lại thưa dần; còn lại là phiên hỏng ⇒ DỪNG chờ người quét QR (spec §3.8), không đăng nhập dồn dập.
    const mang = /fetch failed|ENOTFOUND|ETIMEDOUT|ECONN|EAI_AGAIN|network/i.test(`${e.message} ${e.cause?.code ?? ''}`)
    if (!mang) { log('✗ cần đăng nhập lại:', e.message); await dat('can_dang_nhap', e.message.slice(0, 200)); process.exit(3) }
    const ms = nghiBaoLau(0, lan++); log(`mất mạng, thử lại sau ${ms / 60000} phút`); await dat('mat_ket_noi', 'mất mạng'); await cho(ms); continue
  }
  try { await goi('fn_zl_ghi_nhom', { p_nhom: await z.nhom() }) } catch (e) { log('không đọc được danh sách nhóm:', e.message) }
  const ma = await new Promise((xong) => {
    z.nghe({
      noi: () => { lan = 0; log('● đã nối, đang nghe'); void dat('chay') },
      dut: (code) => { log(`đứt (mã ${code})`); void dat('mat_ket_noi', `mã ${code}`) },
      tin: (m) => nhan([m]), tinCu: nhan,
      thuHoi: (u) => { const g = u.data.content?.globalMsgId; if (g) goi('fn_zl_thu_hoi', { p_group: String(u.threadId), p_msg: String(g) }).catch((e) => log('thu hồi:', e.message)) },
      dong: (code) => xong(code), loi: (e) => log('lỗi kết nối:', e?.message ?? e),
    })
  })
  const ms = nghiBaoLau(ma, lan++)
  log(`○ đứt kết nối (mã ${ma}), nối lại sau ${ms / 60000} phút`)
  await dat('mat_ket_noi', ma === 3000 || ma === 3003 ? 'có người mở Zalo Web bằng nick này' : `mã ${ma}`)
  await cho(ms)
}
