import math,random
def P(a):return (math.cos(a),math.sin(a))
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def d(a,b):return math.hypot(*sub(a,b))
def inter(p1,p2,p3,p4):
    x1,y1=p1;x2,y2=p2;x3,y3=p3;x4,y4=p4
    den=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4)
    t=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/den
    return (x1+t*(x2-x1),y1+t*(y2-y1))
def cyc(a,b,c,e):
    # 4 điểm cùng đường tròn: định thức
    m=[[p[0],p[1],p[0]**2+p[1]**2,1] for p in (a,b,c,e)]
    import itertools
    def det(M):
        if len(M)==1:return M[0][0]
        return sum((-1)**j*M[0][j]*det([r[:j]+r[j+1:] for r in M[1:]]) for j in range(len(M)))
    return abs(det(m))<1e-9
sai=0
def ok(ten,v):
    global sai
    if not v: sai+=1; print('SAI',ten)
O=(0,0)
for _ in range(4):
    # B6: B,C trên (O); K điểm chính giữa cung BC không chứa A; S đối xứng K
    b=random.uniform(3.6,4.2); c=random.uniform(5.2,5.9); B=P(b); C=P(c); K=P((b+c)/2); S=(-K[0],-K[1])
    A=P(random.uniform(0.5,2.6))
    D=inter(A,K,B,C); M=inter(K,S,B,C)
    ang=lambda X,Y,Z: math.acos(dot(sub(X,Y),sub(Z,Y))/d(X,Y)/d(Z,Y))
    ok('B6 phan giac',abs(ang(B,A,K)-ang(K,A,C))<1e-9)
    ok('B6 M trung diem',abs(d(M,B)-d(M,C))<1e-9)
    ok('B6 ADMS noi tiep',cyc(A,D,M,S))
    ok('B6 KB2=KD.KA',abs(d(K,B)**2-d(K,D)*d(K,A))<1e-9)
    ok('B6 AB.AC=AD.AK',abs(d(A,B)*d(A,C)-d(A,D)*d(A,K))<1e-9)
    # I trên AK, KI=KB => tâm nội tiếp: phân giác góc B
    u=sub(A,K); L=math.hypot(*u); I=(K[0]+u[0]/L*d(K,B),K[1]+u[1]/L*d(K,B))
    ok('B6 I tam noi tiep',abs(ang(A,B,I)-ang(I,B,C))<1e-9)
    # hai dây KX, KY cắt BC tại X',Y' -> tứ giác nội tiếp
    X=P(random.uniform(0.5,2.6)); Y=P(random.uniform(0.5,2.6))
    X1=inter(K,X,B,C); Y1=inter(K,Y,B,C)
    ok('B6 X1Y1YX noi tiep',cyc(X1,Y1,Y,X))
    # C5: A ngoài, d ⊥ OA tại A, M trên d; tiếp tuyến MB, MC; BC cắt OM tại H, OA tại Kk
    a=random.uniform(1.5,3); Aa=(a,0); Mm=(a,random.uniform(-3,3))
    dm=d(O,Mm); t=math.acos(1/dm); phi=math.atan2(Mm[1],Mm[0]); B1=P(phi+t); C1=P(phi-t)
    H=inter(B1,C1,O,Mm); Kk=inter(B1,C1,O,Aa)
    ok('C5 5 diem',cyc(Aa,B1,O,Mm) and cyc(Aa,C1,O,Mm))
    ok('C5 OH.OM=R2',abs(d(O,H)*d(O,Mm)-1)<1e-9)
    ok('C5 OK.OA=R2',abs(d(O,Kk)*a-1)<1e-9)
    # D2: nửa đường tròn AB, M; tiếp tuyến tại M cắt tiếp tuyến tại A,B (x=-1,x=1) tại C,D
    m=random.uniform(0.3,2.8); Mx=P(m)
    def tt(xv): # giao tiếp tuyến tại M với x=xv
        return (xv,(1-Mx[0]*xv)/Mx[1])
    Cc=tt(-1); Dd=tt(1); Ap=(-1,0); Bp=(1,0)
    ok('D2 ACMO',cyc(Ap,Cc,Mx,O)); ok('D2 AC.BD=R2',abs(d(Ap,Cc)*d(Bp,Dd)-1)<1e-9)
    ok('D2 COD vuong',abs(dot(sub(Cc,O),sub(Dd,O)))<1e-9)
    Pp=inter(Cc,Dd,Ap,Bp); ok('D2 PA.PO=PC.PM',abs(d(Pp,Ap)*d(Pp,O)-d(Pp,Cc)*d(Pp,Mx))<1e-9)
    E=inter(Ap,Mx,Bp,Dd); F=inter(Ap,Cc,Bp,Mx)
    ok('D2 E,F,P thang hang',abs((E[0]-F[0])*(Pp[1]-F[1])-(E[1]-F[1])*(Pp[0]-F[0]))<1e-9)
    Hh=(Mx[0],0); I=inter(Bp,Cc,Mx,Hh); ok('D2 I trung diem MH',abs(d(I,Mx)-d(I,Hh))<1e-9)
    # A mới: BC = R√3, AH = R; DH·DA = DB·DC
    b=-math.pi/2-math.pi/3; c=-math.pi/2+math.pi/3; B=P(b); C=P(c); A=P(random.uniform(0.3,2.8))
    Hh=(A[0]+B[0]+C[0],A[1]+B[1]+C[1]); ok('A AH=R',abs(d(A,Hh)-1)<1e-9)
    Dd=inter(A,Hh,B,C); ok('A DH.DA=DB.DC',abs(d(Dd,Hh)*d(Dd,A)-d(Dd,B)*d(Dd,C))<1e-9)
print('xong, SAI =',sai)
