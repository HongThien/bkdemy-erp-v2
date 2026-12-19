// soát PDF: trang trống nhiều, mã còn sót
import {readFileSync} from 'node:fs'
const {getDocument}=await import('pdfjs-dist/legacy/build/pdf.mjs');const p=await getDocument({data:new Uint8Array(readFileSync(process.argv[2])),verbosity:0}).promise
for(let i=1;i<=p.numPages;i++){const t=await p.getPage(i);const y=(await t.getTextContent()).items.filter(x=>x.str.trim()).map(x=>x.transform[5]).filter(v=>v>64&&v<770);const day=Math.min(...y);if(day>64+200)console.log('trang',i,'trống dưới',Math.round((day-62)/8.42)+'%')}
