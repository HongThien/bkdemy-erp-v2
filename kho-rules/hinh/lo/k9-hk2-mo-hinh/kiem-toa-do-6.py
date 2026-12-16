import math, random, sys
exec(open(__import__('os').path.dirname(__file__)+'/kiem-toa-do.py',encoding='utf-8').read().split("O=P(0,0); R=1")[0])
for k in range(3):
    random.seed(40+k)
    while True:
        t=[random.uniform(0,2*math.pi) for _ in range(3)]; a,b,c=[P(math.cos(x),math.sin(x)) for x in t]
        if all(ang(*p)<89 for p in [(b,a,c),(a,b,c),(a,c,b)]) and abs(a-b)<abs(a-c): break
    d=foot(a,b,c); e=foot(b,a,c); f=foot(c,a,b); Mx=foot(d,a,b); Nx=foot(d,a,c)
    ok('E1c5: M, trung điểm DF, N thẳng hàng', col(Mx,(d+f)/2,Nx)); ok('E1c5: M, trung điểm DE, N thẳng hàng', col(Mx,(d+e)/2,Nx))
