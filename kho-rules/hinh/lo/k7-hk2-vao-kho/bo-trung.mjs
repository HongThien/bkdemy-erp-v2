// Đưa bản ghi thừa a272 (HHB003061 + 3 ý) vào kho rác (xoa_at): kho đã có bài này ở HHC019007–HHC019009. Thùy 19/12: "lọc trùng đã".
// Chỉ đụng đúng 4 dòng do nhap.mjs tạo 19/12. Mặc định chạy thử rồi huỷ; --ghi mới ghi. Khôi phục: đặt xoa_at = null cho 4 dòng này.
// node --env-file=.env kho-rules/hinh/lo/k7-hk2-vao-kho/bo-trung.mjs [--ghi]
import pg from 'pg'
const BAI='HHB003061',Y=['HHC027877','HHC027878','HHC027879'],CO=['HHC019007','HHC019008','HHC019009'],GHI=process.argv.includes('--ghi')
const c=new pg.Client({connectionString:process.env.DATABASE_URL,statement_timeout:40000});await c.connect()
try{await c.query('begin')
  const b=(await c.query('select * from hinh_hoc_bai_y where ma_bai_y=$1 for update',[BAI])).rows[0],y=(await c.query('select ma_cau,da_duyet,loi_giai,xoa_at from hinh_hoc_cau_hoi where bai_y=$1 order by 1 for update',[BAI])).rows
  if(b?.xoa_at||b?.ma_cau_goc||b?.dang_chinh!=='HH07000000'||y.map(r=>r.ma_cau).join()!==Y.join()||y.some(r=>r.da_duyet||r.loi_giai||r.xoa_at))throw Error('không còn như lúc ghi')
  const co=(await c.query('select count(*)::int n from hinh_hoc_cau_hoi where ma_cau=any($1) and xoa_at is null and loi_giai is not null',[CO])).rows[0].n;if(co!==3)throw Error('bản giữ lại không đủ 3 câu')
  if((await c.query('select 1 from tai_lieu_cau where ma_cau=any($1) limit 1',[[...Y,BAI]])).rowCount)throw Error('đang nằm trong tài liệu')
  const n1=(await c.query('update hinh_hoc_cau_hoi set xoa_at=now() where ma_cau=any($1) and bai_y=$2 and xoa_at is null',[Y,BAI])).rowCount,n2=(await c.query('update hinh_hoc_bai_y set xoa_at=now() where ma_bai_y=$1 and xoa_at is null',[BAI])).rowCount
  if(n1!==3||n2!==1)throw Error(`số dòng lạ ${n1}/${n2}`)
  await c.query(GHI?'commit':'rollback');console.log(GHI?'đã đưa vào kho rác':'chạy thử, đã huỷ',':',BAI,Y.join(' '))
}catch(e){await c.query('rollback');console.error('HUỶ:',e.message);process.exitCode=1}finally{await c.end()}
