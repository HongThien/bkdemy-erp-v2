// Xếp 481 ý của sách bài tập Hình 8 HK2 vào DẠNG BÀI HÌNH (spec-hinh §A4: việc ý đó hỏi + kiến thức quyết định để giải). Xếp bằng đọc từng ý và lời giải, 19/12/2026.
// Mỗi dòng: mã bài rồi mã dạng của ý a, b, c… theo thứ tự. X = chưa thuộc dạng nào. Đây là bản nháp trong tệp, CHƯA ghi nhãn vào kho.
// Ý hỏi hai việc thì lấy việc cuối (việc khó hơn). node kho-rules/hinh/lo/k8-hk2-dang-bai/xep.mjs → đếm và soát với lời giải.
const THO = `
e09 T2 T1 X|d15-1 T3 T1 T5|d12-2 T2 T2 T6|d12-3 T3 T2 H3|d06-2 T1 T1 T2 T1|d16-8 H5 T2 T3|q10-5 T2 T2 T3|d01-10 D1 T2 T6
e07 G1 T3 X|e13 T3 T5 G1|g17-1 G2 T5 T3|e10 G1 G3 H3|g11-1 G1 G1 T5|w05 T4 G2 T6|d15-6 T3 T1 G2|e11 T4 H5 V5|d12-4 T6 T6 H7|g01-1 T4 V1 H5|e12 T4 H5 H3
d03-1 D2 D3 D3|w08 D1 D2 D2|q07-11 D1 D2 D3
c03-1 V1 V4 V5|t02-5 V2 V4 V4|t02-2 V2 D3 H3
d05-2 V4 V4 D2 D9|t01-12 V2 V1 D4 H1|q14-1 V4 V1 D5 H4|q15-1 V4 D2 D9 D5|g18-2 V4 D2 H2 D9|d11-5 V4 D6 H7|q08-3 V2 V4 V1 D4 D9 D9 G2|t03-23 V4 D5 H1 D9
w10 V1 V3 D4|c07-2 V2 V4 D2|c07-1 V2 V4 H1|q09-2 V4 D3 D4|q09-5 V2 V1 D6|d11-4 V2 V4 D6 H5
q02-11 V2 G1 G3 G2|d01-2 V4 V1 G2|t01-5 V1 V2 D3 D6|e01 V2 V1 G2 H1|q07-7 V2 V4 G1 D4|t01-13 V4 G3 D6|q04-12 V2 V1 D9 D4|q13-1 V2 D3 G2|q03-5 V3 H1 H2 D9
w02 V4 T5 H3|c12-1 V2 V4 H3|c16-1 V2 V4 T5|d01-8 V2 D3 D3|g08-1 V2 D3 D7|e06 V4 V3 D5|e15 V1 D3 D7|q04-8 V4 G2 H1 H4|t03-14 T3 H1 H7
d05-3 V2 D1 D6|d01-6 V2 D3 H7|q04-6 V4 D6 D4 H4|q04-1 D3 D4 D6 H1 D4
q02-8 V2 D8 D3 H6|q07-10 D3 D8 D6 V5|q08-1 V1 V2 D8 H1 D3|d01-9 V2 D6 D3|w11 V2 V4 V5|q15-2 D3 D6 D5 H6
t01-3 G1 D3 D4|d11-2 V2 D3 H4|c06-4 V2 D3 D5|e08 G1 T2 G2|d14-14 V1 V3 V4 D4|g17-4 G1 G2 T5|c15-1 V2 G3 H3|q09-4 V1 D3 D4
d01-5 D3 D2 D5 D9|e05 V1 D6 H1
d10-3 V2 D2 V2 D3|t01-2 V2 D3 H1|q14-10 D4 D3 D3 D2 D2 D5 D7|d10-4 D6 D7 G2|e04 V3 D3 D6 H1|q13-2 V2 D6 D7 D4|t03-22 D2 D5 H7|t03-24 D5 T5 H7
q07-8 V2 D3 H3|q12-1 V2 D3 D6 H1|c09-1 V2 D3 H3|q08-2 V2 D3 H4 H6 D9|q04-3 D2 D1 D2|c10-1 V2 D6 D6|q04-5 D3 H1 H1|c19-1 D3 D1 H1
q12-2 D3 D6 G2|w09 D3 G2 H4|c05-1 D3 D6 D7|t03-8 V2 H4 H7|q06-3 D3 D2 G2 H2|q11-6 H1 V2 D6 D3 D5 D7 H2|q13-3 V2 D2 D5 H2|t03-15 D2 D5 H3
q14-9 D3 D3 D3 D2 D9|q01-3 V2 D2 H1|g09-1 V1 G1 T6|q14-6 V1 V4 D1 D3
d13-8 H4 T4 H1|q14-2 V5 D2 D3 D3|q11-7 V4 D4 D6 D5|q04-2 V4 D2 D3 D5 D5|c18-1 V4 D6 H1|d01-7 V2 V4 D6 T5|q04-9 V4 D6 H4 H5|e03 V4 D2 H1
c17-1 V2 D6 D4|d09-6 D1 G2 T3
c13-1 V2 V4 G3|t02-6 V3 V1 H1|t02-16 V2 V4 H3|q02-10 V4 D3 D9|q07-14 V2 V3 D5|q11-4 V3 D3 D4 D6|q07-4 V2 D3 D6|d05-4 V2 D3 T5|q04-10 V2 D3 T5 H3|q07-15 V4 V4 H3|t02-14 V1 V3 T2
d12-1 T2 T1 T2|d03-2 D1 T2 D8|q01-1 D1 T2 H6|q02-9 D1 D3 T2 H6|q07-3 D1 D2 D6|q14-4 V2 V3 D5 T2|q02-2 D8 V2 D5|q11-5 H5 V2 D3 D5
d10-1 D1 D1 T2|d13-4 T2 T2 T2|d03-6 D2 H1 D9 T1|q07-13 H5 D1 D3|d15-2 T2 T2 T5 T6|d10-2 D1 T2 T2`
export const XEP = Object.fromEntries(THO.trim().split(/[\n|]/).map((d) => { const [id, ...k] = d.trim().split(/\s+/); return [id, k] }))
if (process.argv[1]?.endsWith('xep.mjs')) {
  const { SACH } = await import('../k8-hk2-giai/sach.mjs'), { GIAI } = await import('../k8-hk2-giai/de-kho.mjs'), { DANG } = await import('./dang.mjs')
  const lg = new Map(GIAI.map((g) => [g.id + '.' + g.y, g.chu])), so = Object.fromEntries(Object.keys(SACH).map((id, i) => [id, i + 1])), dem = {}, L = []
  for (const [id, b] of Object.entries(SACH)) { if (XEP[id]?.length !== b.y.length) L.push(`${id}: ${XEP[id]?.length} mã / ${b.y.length} ý`); (XEP[id] ?? []).forEach((k, i) => { (dem[k] ??= []).push(`${so[id]}${'abcdefgh'[i]}`); if (k !== 'X' && !DANG[k]) L.push(`${id}: mã lạ ${k}`) }) }
  // Dấu vết trong lời giải phải có của từng dạng: thiếu thì đọc lại (không phải lỗi chắc chắn)
  const VET = { T3: /Thalès đảo|đường trung bình/, T4: /đường trung bình/, G1: /phân giác/, G2: /phân giác|\(ý [a-g]/, G3: /phân giác/, V1: /Pythagore|\^2/, V2: /chung|đối đỉnh/, V3: /phụ|so le|90\^\\circ|đồng vị|180/, V5: /Pythagore/, D5: /\+/, D9: /S_/, D7: /phân giác/, D2: /c\.g\.c|c\.c\.c/, D1: /g\.g|\\parallel/ }
  for (const [id, b] of Object.entries(SACH)) XEP[id].forEach((k, i) => { const t = lg.get(id + '.' + 'abcdefgh'[i]); if (t && VET[k] && !VET[k].test(t)) L.push(`soát ${so[id]}${'abcdefgh'[i]} ${id} ${k}: ${t.split('\n').slice(0, 5).join(' / ').slice(0, 260)}`) })
  for (const k of [...Object.keys(DANG), 'X']) console.log(k, (dem[k] ?? []).length, DANG[k]?.ten ?? 'chưa xếp', '·', (dem[k] ?? []).join(' '))
  console.log(Object.values(dem).flat().length, 'ý\n' + (L.join('\n') || 'không có gì phải soát'))
}
