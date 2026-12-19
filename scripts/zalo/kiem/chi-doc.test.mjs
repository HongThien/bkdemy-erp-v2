// Gác luật "chỉ đọc" (spec-cham-soc-ph.md §3.1) và cửa vào trang xem.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { taoMay } from '../xem.mjs'
const goc = new URL('../', import.meta.url)
const bo = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '')
test('chỉ zalo.mjs được import zca-js', () => {
  for (const f of readdirSync(goc).filter((f) => f.endsWith('.mjs') && f !== 'zalo.mjs')) assert.doesNotMatch(bo(readFileSync(new URL(f, goc), 'utf8')), /zca-js/, f)
})
test('zalo.mjs chỉ gọi các hàm đọc trong danh sách trắng', () => {
  const s = bo(readFileSync(new URL('zalo.mjs', goc), 'utf8'))
  const goi = [...s.matchAll(/\bapi\s*(?:\?\.|\.)\s*(\w+)/g)].map((m) => m[1])
  assert.deepEqual([...new Set(goi)].sort(), ['getAllGroups', 'getContext', 'getGroupInfo', 'listener'])
  assert.doesNotMatch(s, /\bapi\s*(\?\.)?\[/)
  const nghe = [...s.matchAll(/\bl\.(\w+)/g)].map((m) => m[1])
  assert.deepEqual([...new Set(nghe)].sort(), ['on', 'requestOldMessages', 'start', 'stop'])
})
test('trang xem: sai thẻ / sai Host / việc lạ đều bị chặn', async () => {
  const daGoi = [], cong = 5399
  const may = taoMay({ cong, goi: async (h, t) => { daGoi.push([h, t]); return 1 } })
  await new Promise((r) => may.listen(cong, '127.0.0.1', r))
  const g = `http://127.0.0.1:${cong}`
  try {
    const html = await (await fetch(g)).text(), the = html.match(/THE='(\w+)'/)[1]
    const post = (v, h, x = {}) => fetch(`${g}/viec/${v}`, { method: 'POST', headers: h, body: JSON.stringify(x) }).then((r) => r.status)
    assert.equal(await post('bang', {}), 403)
    assert.equal(await post('constructor', { 'x-the': the }), 404)
    assert.equal(await post('vai', { 'x-the': the }, { uid: 'u', vai: 'sep' }), 500)
    assert.equal(daGoi.length, 0)
    assert.equal(await post('bang', { 'x-the': the }), 200)
    const { request } = await import('node:http')
    const ma = await new Promise((r) => request({ host: '127.0.0.1', port: cong, headers: { host: 'ke-xau.com' } }, (x) => r(x.statusCode)).end())
    assert.equal(ma, 403)
  } finally { may.closeAllConnections(); may.close() }
})
