import math, random, sys
sys.path.insert(0, sys.argv[1])
exec(open(__import__('os').path.dirname(__file__)+'/kiem-toa-do.py',encoding='utf-8').read().split("O=P(0,0); R=1")[0])
O=P(0,0); R=1
for k in range(4):
    random.seed(10+k)
    m=P(random.uniform(1.5,3),0); A=P(1/m.real, math.sqrt(1-1/m.real**2)); B=A.conjugate(); H=(A+B)/2
    # C3: cát tuyến song song dây AN
    t=random.uniform(0.3,2.5); N=P(math.cos(t),math.sin(t))
    d=(N-A)/abs(N-A); C,D=line_circle(m,m+d,O,R)
    if abs(m-C)>abs(m-D): C,D=D,C
    I=(C+D)/2; E=inter(A,B,C,D); Kk=inter(C,D,B,N)
    ok('C3: N,I,B thẳng hàng', col(N,I,B)); ok('C3: EC/EM = EK/ED', abs(E-C)/abs(E-m)-abs(E-Kk)/abs(E-D))
    # D: tiếp tuyến MA, MB, đường kính BD, E = MD∩(O)
    Dd=-B; Ee=second(Dd,m,O,R); F=inter(B,Ee,m,O); Kf=foot(F,B,Dd)
    ok('D5: góc BHK = góc BFK', ang(B,H,Kf)-ang(B,F,Kf)); ok('D5: HK ⊥ HD', ((Kf-H)*(Dd-H).conjugate()).real)
    Kn=foot(A,B,Dd); Nn=2*Kn-A; Ii=foot(Nn,Dd,H); Ff=foot(Kn,Dd,A); ok('D7: F,I,N thẳng hàng', col(Ff,Ii,Nn))
    J=inter(m,Dd,A,B); T=(Ee+B)/2; Q=inter(O,T,A,B); ok('D6: Q trung điểm JB', abs(Q-(J+B)/2))
