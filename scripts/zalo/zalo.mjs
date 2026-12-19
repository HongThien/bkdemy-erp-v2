// ============================================================================
// CỬA DUY NHẤT tới zca-js. ⭐ CHỈ ĐỌC (spec-cham-soc-ph.md §3.1): nơi khác KHÔNG được import 'zca-js',
// và đối tượng trả ra chỉ có các hàm ở đây — không có đường gửi tin, kết bạn, vào nhóm, dò số điện thoại.
// kiem/chi-doc.test.mjs gác luật này.
// ============================================================================
import { readFileSync, writeFileSync, renameSync } from 'node:fs'
import { Zalo, ThreadType, LoginQRCallbackEventType } from 'zca-js'
import { TEP_PHIEN, taoThuMuc } from './chung.mjs'

const zalo = () => new Zalo({ selfListen: true, checkUpdate: false, logging: false })

function luuPhien(p) {
  taoThuMuc()
  writeFileSync(TEP_PHIEN + '.moi', JSON.stringify(p), { mode: 0o600 })
  renameSync(TEP_PHIEN + '.moi', TEP_PHIEN)
}

export async function dangNhapQR({ tepQR, khi }) {
  taoThuMuc()
  let thongTin
  const api = await zalo().loginQR({ qrPath: tepQR }, async (e) => {
    const T = LoginQRCallbackEventType
    if (e.type === T.QRCodeGenerated) { await e.actions.saveToFile(tepQR); khi('qr') }
    else if (e.type === T.QRCodeExpired) { khi('het_han'); e.actions.retry() }
    else if (e.type === T.QRCodeScanned) khi('da_quet', e.data.display_name)
    else if (e.type === T.QRCodeDeclined) { khi('tu_choi'); e.actions.abort() }
    else if (e.type === T.GotLoginInfo) thongTin = e.data
  })
  luuPhien({ imei: thongTin.imei, userAgent: thongTin.userAgent, cookie: thongTin.cookie })
  return chiDoc(api)
}

export async function dangNhapLai() {
  let p
  try { p = JSON.parse(readFileSync(TEP_PHIEN, 'utf8')) } catch { throw new Error('Chưa có phiên đăng nhập — chạy: npm run dang-nhap') }
  const api = await zalo().login(p)
  const cookie = api.getContext().cookie?.toJSON()?.cookies
  if (cookie?.length) luuPhien({ ...p, cookie })   // Zalo đổi cookie dần; giữ bản mới nhất
  return chiDoc(api)
}

function chiDoc(api) {
  const l = api.listener
  return Object.freeze({
    /** [{group_id, ten, so_thanh_vien}] mọi nhóm nick đang ở */
    async nhom() {
      const ids = Object.keys((await api.getAllGroups()).gridVerMap ?? {})
      const kq = []
      for (let i = 0; i < ids.length; i += 50) {
        const r = await api.getGroupInfo(ids.slice(i, i + 50))
        for (const [id, g] of Object.entries(r.gridInfoMap ?? {})) kq.push({ group_id: id, ten: g.name, so_thanh_vien: g.totalMember ?? null })
      }
      return kq
    },
    nghe({ tin, tinCu, thuHoi, noi, dut, dong, loi }) {
      l.on('connected', noi); l.on('disconnected', dut); l.on('closed', dong); l.on('error', loi)
      l.on('message', (m) => { if (m.type === ThreadType.Group) tin(m) })           // chat riêng: bỏ ngay tại đây
      l.on('old_messages', (ms, loai) => { if (loai === ThreadType.Group) tinCu(ms) })
      l.on('undo', (u) => { if (u.isGroup) thuHoi(u) })
      l.on('cipher_key', () => l.requestOldMessages(ThreadType.Group))              // có khoá giải mã rồi mới xin tin cũ được
      l.start({ retryOnClose: true })
    },
    dung: () => l.stop(),
  })
}
