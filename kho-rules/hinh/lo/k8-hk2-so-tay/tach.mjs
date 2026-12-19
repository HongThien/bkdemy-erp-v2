// Tách một file soạn gộp (mỗi bài toán mở bằng dòng "@@ a1") thành a1.md, a2.md…  node tach.mjs <file>
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const D = dirname(fileURLToPath(import.meta.url))
for (const k of fs.readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n').split(/^@@ /m).slice(1)) { const i = k.indexOf('\n'); fs.writeFileSync(join(D, k.slice(0, i).trim() + '.md'), k.slice(i + 1).trim() + '\n'); console.log(k.slice(0, i).trim(), (k.match(/^##VD/gm) ?? []).length) }
