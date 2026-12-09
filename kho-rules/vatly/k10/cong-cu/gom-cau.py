import re,glob,json,sys
Q={}
for f in sorted(glob.glob('bc/A*.md')):
    de=None
    for ln in open(f,encoding='utf-8'):
        s=ln.rstrip()
        if s.startswith('## '):
            m=re.search(r'DE\s*(\d{3})',s); de=m.group(1) if m else None; continue
        m=re.match(r'^- \**C(\d+)([a-z]?)\**\s*\|\s*([^|]*)\|\s*(.*)$',s)
        if m and de:
            parts=[p.strip() for p in m.group(4).split('|')]
            key=f"{de}:{int(m.group(1))}{m.group(2)}"
            Q[key]={'loai':m.group(3).strip(),'de':parts[0],'viec':parts[1] if len(parts)>1 else '','phan':parts[2] if len(parts)>2 else ''}
json.dump(Q,open('Q.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
from collections import Counter
c=Counter(k.split(':')[0] for k in Q)
print(sorted(c.items()), sum(c.values()))
