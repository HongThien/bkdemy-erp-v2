import test from 'node:test'
import assert from 'node:assert/strict'
import { doiTin, nghiBaoLau } from '../doi-tin.mjs'
const m = (d) => ({ threadId: 'g1', data: { msgId: '1', uidFrom: 'u1', dName: 'A', msgType: 'webchat', ts: '1766100000000', content: 'chào', quote: undefined, ...d } })
test('tin chữ', () => assert.deepEqual(doiTin(m({})), { group_id: 'g1', msg_id: '1', uid: 'u1', ten: 'A', loai: 'webchat', noi_dung: 'chào', co_tep: false, tra_loi_msg: null, gui_ms: 1766100000000 }))
test('ảnh có chú thích', () => { const t = doiTin(m({ content: { title: '', description: 'bài con làm', href: 'x' } })); assert.equal(t.noi_dung, 'bài con làm'); assert.equal(t.co_tep, true) })
test('sticker không có chữ ⇒ null', () => assert.equal(doiTin(m({ content: { id: 5 } })).noi_dung, null))
test('trả lời trích dẫn', () => assert.equal(doiTin(m({ quote: { globalMsgId: '777' } })).tra_loi_msg, '777'))
test('thiếu mã / giờ hỏng ⇒ bỏ', () => { assert.equal(doiTin(m({ msgId: '' })), null); assert.equal(doiTin(m({ ts: 'x' })), null) })
test('ký tự rỗng (Postgres từ chối) bị gỡ', () => assert.equal(doiTin(m({ content: 'a\u0000b' })).noi_dung, 'ab'))
test('nhường chỗ khi người mở Zalo Web; lỗi khác thưa dần, trần 30 phút', () => { assert.equal(nghiBaoLau(3000, 0), 600_000); assert.equal(nghiBaoLau(1006, 0), 60_000); assert.equal(nghiBaoLau(1006, 99), 1_800_000) })
