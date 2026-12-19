// Nối mỗi câu đề Hà Nội với dạng của SỔ TAY (1.1.1 … 4.1.3). Đọc cau-dang.json + bốn tệp .md của sổ tay, không đụng DB.
// Sổ tay đã gộp / tách vài dạng so với bản đồ theo kết quả duyệt của Thùy 19/12 ⇒ chỗ nào lệch ghi tay ở TAY và hàm rieng().
import fs from 'node:fs'
const O = 'kho-rules/dai/lo/'
export const CAU = JSON.parse(fs.readFileSync(O + 'k7-hk2-ban-do/cau-dang.json', 'utf8')), M = new Map(CAU.map((x) => [x.id, x]))
export const dai = (m) => (/^\d{4}$/.test(m) ? 'T107000000' + m : m), ngan = (m) => m.replace('T107000000', '')
// cây của sổ tay: PHAN[{so,ten,muc:[{loai:'cd'|'nhom'|'dang',so,ten}]}] và câu mẫu đã in trong sổ
export const CAY = [], MAU = new Set(), TEN = {}
for (const f of ['p1-ti-le-thuc.md', 'p2-da-thuc.md', 'p3-xac-suat.md', 'p4-thong-ke.md']) for (const l of fs.readFileSync(O + 'k7-hk2-so-tay/' + f, 'utf8').split(/\r?\n/)) {
  let m
  if ((m = l.match(/^# PHẦN (\d)\. (.*)/))) CAY.push({ so: m[1], ten: m[2], muc: [] })
  else if ((m = l.match(/^## (?!#)(.*)/))) CAY.at(-1).muc.push({ loai: 'cd', ten: m[1] })
  else if ((m = l.match(/^#{3,4} (\d\.\d+(?:\.\d+)?)\. (.*)/))) { CAY.at(-1).muc.push({ loai: m[1].split('.').length === 2 ? 'nhom' : 'dang', so: m[1], ten: m[2] }); TEN[m[1]] = m[2] }
  else if ((m = l.match(/^@nguồn (\S+)/)) && m[1] !== '-') MAU.add(dai(m[1]))
}
const B = {}; const n = (d, s) => s.split(' ').forEach((x, i) => (B['NDB0' + x] = d[i] ?? d.at(-1)))
const day = (g, k) => Array.from({ length: k }, (_, i) => `${g}.${i + 1}`)
n(['1.1.1', '1.1.2', '1.1.3', '1.2.2', '1.2.4', '1.2.5', '1.2.3', '1.3.1', '1.3.2'], '3723 3724 3725 3726 3727 3728 3729 3730 3731')
n([...day('1.4', 4), ...day('1.5', 4), '1.6.1', '1.7.1', '1.7.2'], '3732 3733 3734 3735 3736 3737 3738 3739 3740 3741 3742')
n(['1.8.2', '1.8.3', '1.8.2', '1.9.3', '1.9.1', '1.9.2', '1.9.3'], '3743 3744 3745 3746 3747 3748 3749')
n([...day('2.1', 4), ...day('2.2', 3), ...day('2.3', 6)], '3977 3978 3979 3980 3981 3982 3983 3984 3985 3986 3987 3988 3989')
n(['2.4.1', '2.4.2', '2.4.2', '2.4.3', '2.4.4', ...day('2.5', 3), ...day('2.6', 5)], '3990 3991 3992 3993 3994 3995 3996 3997 3998 3999 4000 4001 4002')
n([...day('2.7', 4), '2.8.1', '2.8.2', ...day('2.9', 4), '2.10.1', '2.10.2', '2.10.3', '2.4.4', '2.11.1', '2.11.2', ...day('2.12', 4)], '4003 4004 4005 4006 4007 4008 4009 4010 4011 4012 4013 4014 4015 4016 4017 4018 4019 4020 4021 4022')
n([...day('3.1', 4), ...day('3.2', 3), ...day('3.3', 7), ...day('3.4', 3)], '4023 4024 4025 4026 4027 4028 4029 4030 4031 4032 4033 4034 4035 4036 4037 4038 4039')
// câu bản đồ chưa có dạng, hoặc gán sai (5794: rút thẻ)
const TAY = {}; const t = (d, s) => s.split(' ').forEach((x) => (TAY[dai(x)] = [d]))
t('1.2.1', '5000 2859 2860 2861 2862 2911 2912 2913 2914'); t('1.9.3', '3150 dp23c-008 ams23c-006 dtd23dg-044'); t('2.3.1', '4352'); t('2.4.3', '3508 pt23dc-031 yh23dg-043')
t('2.4.2', '3419 tl24-013 tl24-038 hht23dc-036'); t('2.10.2', '3374 5779'); t('2.12.1', 'kt25-027'); t('3.2.1', '4439'); t('3.3.1', 'ns23dc-016'); t('3.3.4', 'ns23dc-020'); t('3.3.6', 'ams23c-004'); t('3.3.3', '5794')
t('1.8.1', '2907'); t('1.2.1', '2956 2803 2815')
const rieng = (x, y) => {
  if (y === 'NDB03724') return /tỉ lệ với|:[a-z]:|[a-z]\+[a-z]\}|[a-z]-[a-z]\}|a-b|b-a|dãy tỉ số|=\\dfrac\{[a-z]\}\{\w\}=/i.test(x.de + Object.values(x.lua_chon ?? {}).join(' ')) ? '1.2.1' : '1.1.2'
  if (y === 'NDB03743') return /chứng minh|chứng tỏ/i.test(x.de) ? '1.8.2' : '1.8.1'
  if (y === 'NDB01349') return null
  return B[y]
}
export const thu = (a, b) => { const p = a.split('.'), q = b.split('.'); for (let i = 0; i < 3; i++) if (+p[i] !== +q[i]) return p[i] - q[i]; return 0 }
for (const x of CAU) {
  const s = TAY[x.id] ?? [...x.y.map((y) => rieng(x, y)), ...(x.y.includes('NDB01349') ? (x.tk?.length ? x.tk : ['TK4C']).map((k) => (k === 'TK4Q' ? '4.1.3' : /TK[1237]/.test(k) ? '4.1.1' : '4.1.2')) : [])]
  x.so = [...new Set(s.filter(Boolean))].sort(thu)
}
// Đề Hà Nội hỏi dạng này mấy lần (mỗi tài liệu tính theo số câu, nguồn ghi ở `nguon`)
export const DEM = Object.fromEntries(Object.keys(TEN).filter((k) => k.split('.').length === 3).map((k) => { const d = { cau: 0, GK2: 0, CK2: 0, DC: 0 }; for (const x of CAU) if (x.so.includes(k)) { d.cau++; for (const g of x.nguon) d[g.loai]++ } return [k, d] }))
