// Đổi tin của zca-js thành dòng cho fn_zl_ghi. Thuần tính — kiểm ở kiem/doi-tin.test.mjs.
export function doiTin(m) {
  const d = m.data, c = d.content
  let chu = null, tep = false
  if (typeof c === 'string') chu = c
  else if (c && typeof c === 'object') {
    tep = true
    chu = [c.title, c.description].filter((x) => typeof x === 'string' && x.trim()).join(' — ') || null   // chú thích ảnh, tên tệp, tiêu đề link
  }
  const ms = Number(d.ts)
  if (!d.msgId || !d.uidFrom || !Number.isFinite(ms) || ms <= 0) return null
  const q = d.quote?.globalMsgId
  return {
    group_id: String(m.threadId), msg_id: String(d.msgId), uid: String(d.uidFrom), ten: d.dName ?? '', loai: String(d.msgType ?? '?'),
    noi_dung: chu?.replaceAll('\u0000', '') ?? null, co_tep: tep, tra_loi_msg: q ? String(q) : null, gui_ms: Math.trunc(ms),
  }
}

// Đứt kết nối thì nghỉ bao lâu. 3000 / 3003 = phiên khác (người mở Zalo Web) chiếm chỗ ⇒ nhường 10 phút, không giành qua lại.
export function nghiBaoLau(ma, lanLienTiep) {
  if (ma === 3000 || ma === 3003) return 10 * 60_000
  return Math.min(30 * 60_000, 60_000 * 2 ** Math.min(lanLienTiep, 5))
}
