// Chữ đề để hiện trên trang (cùng phép gọn chữ với trang sách bài tập): { dan, y }
const gon = (s) => { let x = s.replace(/\s+/g, ' ').replace(/\$[^$]+\$/g, (m) => m.replace(/(\d)(?:\\,|\s)*(?:\\text\{\s*(cm|dm|m)\s*\}|(cm|dm|m)(?![a-z]))/g, (_, a, b, c) => `${a}\\,\\text{${b ?? c}}`).replace(/([A-Z]{2})\.(?=[A-Z]{2})/g, '$1\\cdot ')).replace(/(?<=[A-Z]\$\)?) (?=(Lấy|Chứng minh) )/g, (_, w, i, all) => (w === 'Lấy' || /\)$/.test(all.slice(0, i)) ? '. ' : ' ')).replace(/;\s*$/, '.').replace(/(\d)\$ ?(cm|dm|m)(?![a-zà-ỹ])/g, '$1$$\u00a0$2').replace(/ ([;,.:?])/g, '$1').replace(/Chứng minh( rằng)?\s*:/g, 'Chứng minh$1').replace(/([a-zà-ỹ$)]):? *$/u, (m, a) => (/:\s*$/.test(m) ? m.trim() : a + '.')).trim(); return x.replace(/([.?])\.$/, "$1").replace(/minh Đường/g, "minh đường") }
export const dep = (b) => {
  let dan = b.dan, y = [...b.y]
  if (/\s*Chứng minh(?: rằng)?\s*:?\s*\.?$/.test(dan)) { dan = dan.replace(/\s*Chứng minh(?: rằng)?\s*:?\s*\.?$/, ''); y = y.map((x) => /Chứng (minh|tỏ)|^Tính/.test(x) ? x : 'Chứng minh ' + x.replace(/^[A-ZĐ](?=[a-zà-ỹđ])/, (c) => c.toLowerCase())) }
  return { dan: gon(dan), y: y.map(gon) }
}
