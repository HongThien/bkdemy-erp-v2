// lot.mjs <nhóm…> → in ds JSON [{ma,k,L}] các đề của nhóm đã có tệp soạn
import fs from 'node:fs'; const T = 'kho-rules/dai/lo/dot-1219-tuyentap/', G = JSON.parse(fs.readFileSync(T + 'nhom.json', 'utf8')), X = JSON.parse(fs.readFileSync(T + 'ds-go.json', 'utf8'))
const m = process.argv.slice(2).flatMap((g) => G[g]); console.log(JSON.stringify(X.filter((v) => m.includes(v.ma) && fs.existsSync(`kho-rules/dai/lo/dot-1219-hk2/soan/${v.ma}.soan.md`)).map(({ ma, k, L }) => ({ ma, k, L }))))
