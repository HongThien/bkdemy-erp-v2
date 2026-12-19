// KHUÔN SỔ TAY ĐẠI SỐ HỌC KÌ 2 dùng chung (spec-so-tay-kien-thuc.md §2b): tên dạng trong card bo tròn, dòng nguồn câu, dấu hiệu nhận ra, mục lục bốn tầng.
// Tách 19/12 từ kho-rules/dai/lo/k7-hk2-so-tay/xem.mjs khi làm lớp 9. Dùng: sau dungSoTay(), đọc HTML rồi hauKyDai(html).
// Nguồn .md quy ước: "### [CĐ] Tên" = chuyên đề · "### 1.1. Tên" = nhóm · "### 1.1.1. Tên" = dạng · "[[chữ]]" đứng riêng một dòng = nguồn câu · khung "##NX Dấu hiệu nhận ra".
import { dauPhan, CSS_PHAN } from '../../kho-rules/hinh/lo/k8-hk2-so-tay/dau-phan.mjs'
export const CSS_DAI = `${CSS_PHAN}
h2.chuyen-de{display:flex;align-items:center;gap:14px;margin:46px 0 6px;font-size:21px;line-height:1.35;color:var(--m);break-after:avoid;page-break-after:avoid}h2.chuyen-de:after{content:"";flex:1;height:2px;background:color-mix(in srgb,var(--m) 45%,#fff)}h2.chuyen-de small{font-size:13px;font-weight:bold;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:var(--m);border-radius:999px;padding:3px 12px;flex:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h3.dang{display:flex;align-items:center;gap:12px;font-size:18.5px;line-height:1.35;color:#1f3a5f;background:color-mix(in srgb,var(--m) 10%,#fff);border:1.5px solid color-mix(in srgb,var(--m) 45%,#fff);border-radius:14px;padding:9px 16px 9px 10px;margin:38px 0 10px;break-after:avoid;page-break-after:avoid;break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h3.dang>span:first-child{flex:none;background:var(--m);color:#fff;border-radius:9px;padding:3px 11px;font-size:16px;-webkit-print-color-adjust:exact;print-color-adjust:exact}h3.dang>b{font-weight:bold;min-width:0}
.bieu-do{break-inside:avoid;page-break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
p.noi-ra{font:italic 13.5px/1.4 "Times New Roman",serif;color:#6b7785;margin:0 0 2px}
.kh{gap:12px 22px}.kh>span{min-width:0}ul.gach li{margin:9px 0 3px;padding-bottom:6px}.khoi p,.khoi li,.loi-giai p{padding-bottom:6px;margin-bottom:-2px}.loi-giai p{margin-top:4px;padding-top:4px}.khoi.pp li{margin:3px 0}
li.ml-cd{list-style:none;margin:12px 0 2px;font-style:italic}li.ml-cd>a{color:#6b4a12}li.ml-nhom>a{font-weight:bold}li.ml-dang>a{margin-left:14px}
p.dau-hieu{margin:8px 0 10px;padding-bottom:6px;break-after:avoid;page-break-after:avoid}p.dau-hieu b{color:#1fa58c}
.cau>.khoi.vd,.loi-giai>p:first-child{break-after:avoid;page-break-after:avoid}
@media screen and (max-width:640px){.kh{grid-template-columns:1fr;gap:2px}.kh>span:nth-child(even){margin-bottom:10px}}`
export function hauKyDai(html) {
  let mau = '#2f7d5b'
  return dauPhan(html)
    .replace(/<h1[^>]*style="--m:([^"]+)"|<h3( id="[^"]*")>(\d+\.\d+\.\d+)\.\s+([\s\S]*?)<\/h3>|<h3( id="[^"]*")>\[CĐ\] ([\s\S]*?)<\/h3>/g, (m, c, id, so, ten, id2, cd) => (c ? ((mau = c), m) : cd ? `<h2${id2} class="chuyen-de" style="--m:${mau}"><small>Chuyên đề</small><b>${cd}</b></h2>` : `<h3${id} class="dang" style="--m:${mau}"><span>${so}</span><b>${ten}</b></h3>`))
    .replace(/<p>\[\[([^\]]+)\]\]<\/p>/g, '<p class="noi-ra">$1</p>')
    .replace(/<li>(<a href="#m\d+">)((?:(?!<\/li>)[\s\S])*)<\/li>/g, (m, a, t) => (t.includes('[CĐ]') ? `<li class="ml-cd">${a}${t.replace('[CĐ] ', '')}</li>` : /^<i>\d+\.\d+\.<\/i>/.test(t) ? `<li class="ml-nhom">${a}${t}</li>` : /^<i>\d+\.\d+\.\d+\.<\/i>/.test(t) ? `<li class="ml-dang">${a}${t}</li>` : m))
    .replace(/<div class="khoi nx"><span class="tag">Dấu hiệu nhận ra<\/span><p>([\s\S]*?)<\/p><\/div>/g, '<p class="dau-hieu"><b>Dấu hiệu nhận ra:</b> $1</p>').replace(/<p>(?=Vậy )/g, '<p class="ket">')
    .replace('</head>', () => `<style>${CSS_DAI}</style></head>`)
}
