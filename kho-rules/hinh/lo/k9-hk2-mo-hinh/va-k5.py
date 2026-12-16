# Sửa 4 chỗ va-k4 gắn lệch một câu (do câu chèn trước đó làm đổi thứ tự). Chạy một lần.
import re
exec(open('va-k.py',encoding='utf8').read().split('# ---- A')[0])
def bo(bt,n,ks):
    j=cau_lines(bt)[n-1]; l=L[j]; m=re.search(r"de: \[([^\]]*)\]",l)
    cur=[x.strip().strip("'") for x in m.group(1).split(',') if x.strip()]
    L[j]=l[:m.start()]+"de: ["+', '.join("'%s'"%x for x in cur if x not in ks)+"]"+l[m.end():]
for bt,a,b,ks in [('A5',4,5,['b84']),('E1',6,7,['b86']),('E3',3,5,['b79']),('B1',4,5,['b44','b83'])]:
    bo(bt,a,ks); them(bt,b,ks)
open(p,'w',encoding='utf8',newline='\n').write('\n'.join(L)); print('ok')
