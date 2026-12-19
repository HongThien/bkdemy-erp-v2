// Kiểm bảng xếp: đủ bài, đủ ý; in số bài theo nhóm / câu.  node k7-hk2-mo-hinh/kiem-xep.mjs
import fs from 'node:fs'
export const B=JSON.parse(fs.readFileSync(new URL('../k7-hk2-loc-trung/bai-chot.json',import.meta.url)))
export const X=new Map(fs.readFileSync(new URL('xep.txt',import.meta.url),'utf8').split(/\r?\n/).filter(l=>l&&l[0]!='#').map(l=>{const[a,b]=l.split('|');return[a,b.trim().split(/\s+/)]}))
if(process.argv[1]?.endsWith('kiem-xep.mjs')){for(const b of B){const x=X.get(b.id);if(!x)console.log('THIẾU',b.id);else if(x.length!==b.y.length)console.log('lệch ý',b.id,x.length,'≠',b.y.length,b.y.map(s=>s.slice(0,28)).join(' ¦ '))}
for(const k of X.keys())if(!B.some(b=>b.id==k))console.log('không có bài',k)
const c={};for(const b of B)for(const o of X.get(b.id)||[])for(const k of o.split('+'))if(/\./.test(k)){c[k]??=[];c[k].push(b.id)}
console.log(Object.keys(c).sort((a,b)=>a.localeCompare(b,'vi',{numeric:true})).map(k=>k+':'+c[k].length).join(' '))}
