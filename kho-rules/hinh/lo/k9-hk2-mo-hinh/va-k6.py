# Thùy 16/12 "Bỏ các bài học kì 1. chỉ tính từ kì 2 trở đi": bỏ b# của đề Bộ đề 9 thi tháng 8 → 12/2024 (BD9-01..33,
# trừ BD9-03, BD9-04 là đề khảo sát tháng 5 năm 2023-2024 = nội dung kì 2). Bài HK I mà cũng nằm ở đề HK II (trường 'trung') thì giữ, đổi nhãn sang đề HK II.
# Đánh số lại b# và đổi mọi tham chiếu trong de-xuat.data.mjs. Chạy một lần.
import json,re
HK1={'BD9-%02d'%i for i in range(1,34)}-{'BD9-03','BD9-04'}
dd={x['ma']:x for x in json.load(open('C:/Users/WBPC/bk-kho-lam-viec/de-thi/_bo-de-9/de-duy-nhat.json',encoding='utf8'))}
b=json.load(open('nguon-bo-de-9.json',encoding='utf8'))
moi=[]; doi={}
for i,x in enumerate(b):
    if x['ma'] in HK1:
        hk2=[m for m in x.get('trung',[]) if m not in HK1]
        if not hk2: continue
        y=dd[hk2[0]]
        x['ghi_chu']=((x.get('ghi_chu') or '')+f" [Bài cũng có ở {x['ma']} (HK I) — tính theo {hk2[0]}.]").strip()
        x['trung']=[x['ma']]+[m for m in x['trung'] if m!=hk2[0]]; x['ma']=hk2[0]
        x['nguon']=f"{y['don_vi']} – {y['lan']} ({y['nam_hoc']})"
    doi['b%d'%(i+1)]='b%d'%(len(moi)+1); moi.append(x)
json.dump(moi,open('nguon-bo-de-9.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
p='de-xuat.data.mjs'; s=open(p,encoding='utf8').read()
def thay(m):
    ds=[t.strip() for t in m.group(1).split(',') if t.strip()]
    ra=[]
    for t in ds:
        k=t.strip("'")
        if k.startswith('b'):
            if k not in doi: continue
            k=doi[k]
        ra.append("'%s'"%k)
    return 'de: ['+', '.join(ra)+']'
s=re.sub(r"de: \[([^\]]*)\]",thay,s)
open(p,'w',encoding='utf8',newline='\n').write(s)
print(len(b),'→',len(moi),'bỏ',len(b)-len(moi))
