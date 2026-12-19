// Soát bản PDF thật: mỗi dòng mục lục là một liên kết tới tiêu đề ⇒ trang đích phải bằng số in ở mục lục (chép từ ../k9-hk2-so-tay/xuat-pdf.mjs).
import { readFileSync } from 'node:fs'
export const soatMucLuc = async (dich) => {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const pdf = await getDocument({ data: new Uint8Array(readFileSync(dich)), verbosity: 0 }).promise
  let dung = 0, sai = 0
  for (let i = 1; i <= 8 && i <= pdf.numPages; i++) {
    const tr = await pdf.getPage(i), chu = (await tr.getTextContent()).items.filter((x) => /^\d{1,3}$/.test(x.str.trim()))
    for (const a of (await tr.getAnnotations()).filter((a) => a.subtype === 'Link' && a.dest)) {
      const d = typeof a.dest === 'string' ? await pdf.getDestination(a.dest) : a.dest; if (!d) continue
      const that = (await pdf.getPageIndex(d[0])) + 1
      const so = chu.filter((x) => x.transform[4] > a.rect[0] && x.transform[4] < a.rect[2] + 2 && x.transform[5] >= a.rect[1] - 2 && x.transform[5] <= a.rect[3] + 2).at(-1)
      if (!so) continue
      if (+so.str === that) dung++; else { sai++; if (sai <= 5) console.log('⚠ mục lục ghi', so.str, 'nhưng thật ở trang', that) }
    }
  }
  console.log(`Soát mục lục: ${dung} dòng đúng trang, ${sai} dòng sai · ${pdf.numPages} trang`)
  if (sai || !dung) process.exit(1)
}
