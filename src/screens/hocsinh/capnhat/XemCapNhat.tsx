// Trang soi bài giới thiệu cập nhật (hs.html?xem=cap_nhat · &gd=<skin>) — không đăng nhập, không ghi gì.
import { useEffect } from 'react'
import { GD_MAC_DINH, useApSkinGoc } from '../skin/KhungHS'
import type { GiaoDien, SkinId } from '../skin/kieu'
import BaiCapNhatHS from './BaiCapNhatHS'
import { BAI_GAME_THU } from './noiDungCapNhat'

export default function XemCapNhat() {
  const q = new URLSearchParams(location.search)
  const gd: GiaoDien = { ...GD_MAC_DINH, skin: (q.get('gd') as SkinId | null) ?? GD_MAC_DINH.skin, hinh_nen: '' }
  useApSkinGoc(gd)
  useEffect(() => { document.title = 'Có gì mới trong app' }, [])
  return <BaiCapNhatHS bai={BAI_GAME_THU} onDong={(h) => { document.title = h ? 'Đã đọc hết' : 'Đóng sớm' }} />
}
