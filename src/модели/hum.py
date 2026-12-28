import bpy,math,struct,os,json,sys
import numpy as np
from mathutils import Vector,Matrix,noise
from mathutils.bvhtree import BVHTree
D=os.getcwd()+'/'
# ---------- основа MakeHuman
V=[];UV=[];F=[];grp=None;GR={}
for l in open(D+'mh/base.obj'):
    t=l.split()
    if not t: continue
    if t[0]=='v': V.append([float(x) for x in t[1:4]])
    elif t[0]=='vt': UV.append([float(x) for x in t[1:3]])
    elif t[0]=='g': grp=t[1]
    elif t[0]=='f':
        q=[tuple(int(a) for a in s.split('/')[:2]) for s in t[1:]];F.append((grp,[a-1 for a,_ in q],[b-1 for _,b in q]));GR.setdefault(grp,set()).update(a-1 for a,_ in q)
V=np.array(V);UV=np.array(UV)
def tgt(V,n,k):
    for l in open(D+'mh/t/'+n+'.target'):
        if l[0]=='#' or not l.strip(): continue
        a=l.split();V[int(a[0])]+=k*np.array([float(x) for x in a[1:4]])
W0=json.load(open(D+'mh/default_weights.mhw'))['weights']
def bone(n):
    s=n[-1] if n[-2:] in('.L','.R') else ''
    b=n.split('.')[0]
    a={'R':0,'L':1}.get(s,0)
    if b.startswith(('upperarm',)): return 3+a*3
    if b.startswith(('lowerarm','wrist','metacarpal','finger')): return 4+a*3
    if b.startswith('upperleg'): return 9+a*2
    if b.startswith(('lowerleg','foot','toe')): return 10+a*2
    if b.startswith(('pelvis','root','spine05','spine04')): return 0
    if b.startswith(('spine','clavicle','shoulder','breast')): return 1
    if b.startswith('neck01'): return 1
    return 2
nV=len(V);WB=np.zeros((nV,14));FW={}
for n,L in W0.items():
    for i,w in L: WB[i,bone(n)]+=w
    if n.startswith('finger') or n.startswith('metacarpal'): FW[n]=L
WB/=np.maximum(WB.sum(1,keepdims=True),1e-9)
def J(V,n): return V[sorted(GR['joint-'+n])].mean(0)
def R_(ax,a):
    return np.array(Matrix.Rotation(a,3,Vector(ax)))
def align(d,e): # поворот d→e
    return np.array(Vector(d).rotation_difference(Vector(e)).to_matrix())
G={'hip':.095,'sh':.205}
def build(age,musc=.7,kind=None):
    V1=V.copy()
    if kind:
        for n in kind: tgt(V1,n,1)
    elif age<=0: tgt(V1,'asian-male-young',1);tgt(V1,'universal-male-young-averagemuscle-averageweight',1-musc);tgt(V1,'universal-male-young-maxmuscle-averageweight',musc)
    else:
        tgt(V1,'asian-male-young',1-age);tgt(V1,'asian-male-old',age);tgt(V1,'universal-male-young-maxmuscle-averageweight',musc*(1-age*.5))
    top=V1[sorted(GR['body'])][:,1].max();bot=V1[sorted(GR['body'])][:,1].min();k=1.8/(top-bot);V1=(V1-[0,bot,0])*k
    Jt=lambda n:J(V1,n)
    # сжать пальцы в кулак вокруг древка
    X=V1.copy()
    for s,sg in(('l',1),('r',-1)):
        S='.L' if s=='l' else '.R';h=Jt(s+'-hand');kn=[Jt('%s-finger-%d-1'%(s,i)) for i in range(2,6)];across=kn[3]-kn[0];across/=np.linalg.norm(across);fd=Jt(s+'-finger-3-2')-h;pn=np.cross(across,fd);pn/=np.linalg.norm(pn)
        if pn[1]>0: pn=-pn   # ладонь смотрит вниз
        for f in range(1,6):
            P=[Jt('%s-finger-%d-%d'%(s,f,i)) for i in range(1,5)];M=np.eye(4);T=[];
            for i in range(3):
                d=P[i+1]-P[i];d/=np.linalg.norm(d)
                if f==1: ax=np.cross(d,pn*.8+fd/np.linalg.norm(fd)*.0+across*.45);a=[.35,.55,.7][i]
                else: ax=np.cross(d,pn);a=[1.15,1.5,.85][i]+(f-3)*.04
                ax/=np.linalg.norm(ax);r=R_(ax,a);m=np.eye(4);m[:3,:3]=r;m[:3,3]=P[i]-r@P[i];M=M@m;T.append(M.copy())
            for i in range(3):
                for vi,w in FW.get('finger%d-%d%s'%(f,i+1,S),[]):
                    p=np.append(V1[vi],1);X[vi]+=w*((T[i]@p)[:3]-V1[vi])
    # распрямить в позу скелета игры
    H=np.hstack([X,np.ones((nV,1))]);out=np.zeros((nV,3));TR={}
    def seg(a,b,ga,gb,tw=0):
        d=b-a;e=gb-ga;r=align(d/np.linalg.norm(d),e/np.linalg.norm(e));sc=np.linalg.norm(e)/np.linalg.norm(d);u=e/np.linalg.norm(e);st=np.eye(3)+(sc-1)*np.outer(u,u)
        if tw: r=R_(u,tw)@r
        M=np.eye(4);M[:3,:3]=st@r;M[:3,3]=ga-M[:3,:3]@a;return M
    pel=(Jt('l-upper-leg')+Jt('r-upper-leg'))/2;ne=Jt('neck');hx=abs(Jt('l-upper-leg')[0])
    sy=(1.45-.93)/((Jt('l-shoulder')[1]+Jt('r-shoulder')[1])/2-pel[1]);M=np.diag([1.02,sy,1.02,1.]);M[:3,3]=[0,.93-sy*pel[1],-1.02*pel[2]];TR[0]=TR[1]=M
    n1=(M@np.append(ne,1))[:3];HM=np.eye(4);HM[:3,:3]*=1.0;HM[:3,3]=np.array([0,n1[1],n1[2]])-ne;TR[2]=HM
    for a,s,x in((0,'r',-1),(1,'l',1)):
        sh,el,wr=Jt(s+'-shoulder'),Jt(s+'-elbow'),Jt(s+'-hand');g0=np.array([x*G['sh'],1.45,0]);g1=g0-[0,.29,0];g2=g1-[0,.235,0]
        TR[3+a*3]=seg(sh,el,g0,g1);TR[4+a*3]=seg(el,wr,g1,g2,-x*.0)
        # ладонь внутрь: поворот кисти вокруг предплечья
        f2=TR[4+a*3][:3,:3]@(Jt(s+'-finger-2-1')-Jt(s+'-finger-5-1'));ang=math.atan2(f2[0],f2[2]);TR[4+a*3]=seg(el,wr,g1,g2,ang)
        up,kn,an=Jt(s+'-upper-leg'),Jt(s+'-knee'),Jt(s+'-ankle');h0=np.array([x*G['hip'],.93,0]);h1=h0-[0,.46,0];h2=np.array([x*G['hip'],an[1],0]);TR[9+a*2]=seg(up,kn,h0,h1);TR[10+a*2]=seg(kn,an,h1,h2)
    TR[5]=TR[8]=TR[13]=np.eye(4)
    for b in TR: out+=WB[:,b:b+1]*(H@TR[b].T)[:,:3]
    return out,{'neck':n1,'k':k}
# ---------- выход
class Mesh_:
    def __init__(s): s.t=[]
    def add(s,p,n,u,c,m,w): s.t.append((tuple(p),tuple(n),tuple(u),tuple(c),m,w))
    def save(s,name):
        ix={};vb=bytearray();ib=[]
        for p,n,u,c,mt,w in s.t:
            q=sorted(w.items(),key=lambda x:-x[1])[:4];t=sum(x[1] for x in q) or 1;q=[(b,x/t) for b,x in q]+[(0,0)]*(4-len(q));iw=[int(round(x*255)) for b,x in q];iw[0]+=255-sum(iw)
            k=struct.pack('<8f3f f4B4B',*p,*n,*u,*c,mt,*[int(b) for b,_ in q],*iw)
            if k not in ix: ix[k]=len(ix);vb+=k
            ib.append(ix[k])
        open(D+'out/'+name+'.vb','wb').write(vb);open(D+'out/'+name+'.ib','wb').write(struct.pack('<%dI'%len(ib),*ib));print(name,'вершин',len(ix),'треуг',len(ib)//3)
def wd(row): return {i:float(x) for i,x in enumerate(row) if x>.01}
def normals(P,faces):
    N=np.zeros_like(P)
    for f in faces:
        n=np.cross(P[f[1]]-P[f[0]],P[f[2]]-P[f[0]])
        if len(f)>3: n+=np.cross(P[f[2]]-P[f[0]],P[f[3]]-P[f[0]])
        for i in f: N[i]+=n
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
BODY=[f for f in F if f[0]=='body']
def proxy(path,P):
    o=[];rd=False;sc=[1,1,1];mh=[x for x in os.listdir(D+'mhassets/'+path) if x.endswith('.mhclo')][0]
    for l in open(D+'mhassets/'+path+'/'+mh,encoding='utf8',errors='ignore'):
        t=l.split()
        if not t: continue
        if t[0] in('x_scale','y_scale','z_scale'): i='xyz'.index(t[0][0]);sc[i]=abs(P[int(t[1])][i]-P[int(t[2])][i])/float(t[3])
        elif t[0]=='verts': rd=True
        elif rd and (t[0].lstrip('-').isdigit()):
            if len(t)==1: o.append(P[int(t[0])])
            elif len(t)>=9:
                a=[int(x) for x in t[:3]];w=[float(x) for x in t[3:6]];d=np.array([float(x) for x in t[6:9]])*sc;o.append(sum(P[a[i]]*w[i] for i in range(3))+d)
        elif t[0] in('delete_verts','weights'): rd=False
    ob=[x for x in os.listdir(D+'mhassets/'+path) if x.endswith('.obj')][0];uv=[];fc=[]
    for l in open(D+'mhassets/'+path+'/'+ob):
        t=l.split()
        if not t: continue
        if t[0]=='vt': uv.append([float(t[1]),float(t[2])])
        elif t[0]=='f': q=[s.split('/') for s in t[1:]];fc.append(([int(a[0])-1 for a in q],[int(a[1])-1 for a in q]))
    return np.array(o),uv,fc
def ss(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
def nz(p,f,s=0): return noise.noise(Vector((p[0]*f+s,p[1]*f,p[2]*f)))
def facepart(o,P,N,age,beard,hair,layer,L=9):
    P=P.copy()
    for v in GR['body']:
        if WB[v,4]+WB[v,7]<.3 and P[v][1]<1.55: P[v]-=N[v]*.028*ss(1.535,1.49,P[v][1])
    keep=lambda f:np.mean([WB[i,2] for i in f[1]])>.35 or np.mean([P[i][1] for i in f[1]])>1.47 and np.mean([WB[i,3]+WB[i,6] for i in f[1]])<.2
    hands=lambda f:np.mean([WB[i,4]+WB[i,7] for i in f[1]])>.6 and np.mean([P[i][1] for i in f[1]])<.985
    HF=[]
    for f in BODY:
        h=keep(f);a=hands(f)
        if not(h or a): continue
        if h: HF.append(f)
        for tr in((0,1,2),(0,2,3)) if len(f[1])>3 else((0,1,2),):
            for i in tr: v=f[1][i];u=UV[f[2][i]];o.add(P[v],N[v],(u[0],1-u[1]),(layer,1,1),24,wd(WB[v]))
    # глаза, ресницы, брови (в атласе: глаз слева сверху, брови справа сверху, ресницы слева снизу)
    for path,ox,oy,mt in(('eyes/low-poly',0,0,23),('eyebrows/eyebrow%03d'%(4 if age<.5 else 8),.5,0,25),('eyelashes/eyelashes01',0,.5,25)):
        q,uv,fc=proxy(path,P);n=normals(q,[f[0] for f in fc])
        for a,b in fc:
            for tr in((0,1,2),(0,2,3)) if len(a)>3 else((0,1,2),):
                for i in tr: u=uv[b[i]];pp=q[a[i]]+n[a[i]]*(.0006 if mt==25 else 0);o.add(pp,n[a[i]],(ox+.5*u[0],oy+.5*(1-u[1])),(7,.03 if age<.8 else .3,1),mt,{2:1})
    if hair:
        q,uv,fc=proxy('hair/'+hair,P);n=normals(q,[f[0] for f in fc]);ny=np.mean([P[i][1] for i in range(nV) if WB[i,2]>.9 and P[i][2]>.1])
        for a,b in fc:
            for tr in((0,1,2),(0,2,3)) if len(a)>3 else((0,1,2),):
                for i in tr: u=uv[b[i]];o.add(q[a[i]],n[a[i]],(u[0],1-u[1]),(8 if hair=='short02' else 6,.03 if age<.8 else .45,1),25,{2:1})
    # борода и усы: слои «меха» по коже
    if beard:
        ch=np.array([v for v in P[sorted(GR['body'])] if abs(v[0])<.012 and v[2]>.05 and v[1]>1.5]);MO=J_m['mouth'];x0=MO
        def bw(p):
            x,y,z=abs(p[0]),p[1]-x0[1],p[2]-x0[2];lip=ss(.0,.009,abs(y+.002)+max(0,x-.024)*.6)
            m=ss(.034,.02,x)*ss(.006,.011,y)*ss(.027,.019,y);c=ss(-.012,-.022,y)*ss(.05,.028,x)*ss(-.075,-.03,z);j=ss(.0,-.03,y+x*.1-.0)*ss(-.11,-.05,z)*.9 if beard>1 else 0
            side=ss(.045,.06,x)*ss(.05,-.01,y)*ss(-.095,-.06,z)*ss(-.02,-.045,z) if beard>1 else 0
            m*=ss(.012,.004,z)*ss(.026,.018,y)
            return min(1,max(m*1.0,c,j,side))*lip*ss(-.088,-.06,y+max(0,-z-.04)*.45)*ss(.075,.045,y)
        ln=.012+.012*beard
        for k in range(1,L+1):
            t=k/L
            for f in HF:
                w=[bw(P[i]) for i in f[1]]
                if max(w)<.12: continue
                for tr in((0,1,2),(0,2,3)):
                    for i in tr:
                        v=f[1][i];g=w[i];dw=Vector((0,-1,.25));q=P[v]+N[v]*ln*.45*t*g+np.array(dw)*ln*t*t*g*(1.3 if beard>1 else .8);u=UV[f[2][i]];o.add(q,N[v],(P[v][0]*1.0+P[v][2]*.6,P[v][1]),(.032 if age<.8 else .42,t,g),22,wd(WB[v]))
J_m={}
def cloth(o,P,tm,v):
    armor=v in(0,3,2);civ=v>3;CV=(-1,0,0) if v>4 else (.62,.58,.5);LA=1;AC=(-2,0,0) if v==4 else(-1,0,0) if civ else {0:(.62,.6,.55),1:(.34,.2,.11),2:(.42,.33,.2),3:(.62,.6,.55)}[v] if not tm else {0:(.13,.13,.16),1:(.1,.075,.06),2:(.42,.33,.2),3:(.13,.13,.16)}[v];LE=(.16,.08,.04);FU=(.33,.26,.18) if v!=2 else(.13,.095,.07);C1=(-1,0,0);C2=(-2,0,0)
    f0=[f[1] for f in BODY if np.mean([WB[i,3]+WB[i,4]+WB[i,6]+WB[i,7] for i in f[1]])<.45];VT=[Vector(p) for p in P];TT=BVHTree.FromPolygons(VT,f0)
    TA=[BVHTree.FromPolygons(VT,[f[1] for f in BODY if np.mean([WB[i,3+a*3]+WB[i,4+a*3]+WB[i,1]*.0 for i in f[1]])>.35]) for a in(0,1)];TL=[BVHTree.FromPolygons(VT,[f[1] for f in BODY if np.mean([WB[i,9+a*2]+WB[i,10+a*2] for i in f[1]])>.4]) for a in(0,1)]
    def surf(rows,mat,col,wf,uvk=None,cl=True):
        n=len(rows[0]);R=[[Vector(p) for p in r] for r in rows];N=[]
        for i in range(len(R)):
            q=[]
            for j in range(n):
                a=R[min(len(R)-1,i+1)][j]-R[max(0,i-1)][j];jm,jp=(j-1,j+1);jm=(n-2 if cl else 0) if j==0 else jm;jp=(1 if cl else n-1) if j==n-1 else jp;b=R[i][jp]-R[i][jm];m=a.cross(b);q.append(m.normalized() if m.length>1e-12 else Vector((0,1,0)))
            N.append(q)
        c=sum((p for r in R for p in r),Vector())/(len(R)*n);s=sum((R[i][j]-Vector((sum(p.x for p in R[i])/n,R[i][j].y,sum(p.z for p in R[i])/n))).dot(N[i][j]) for i in range(len(R)) for j in range(n))
        if s<0: N=[[-x for x in q] for q in N]
        U=[];ln=0;mr=max(sum((r[j+1]-r[j]).length for j in range(n-1)) for r in R)
        for i in range(len(R)):
            if i: ln+=sum((R[i][j]-R[i-1][j]).length for j in range(n))/n
            U.append([(j/(n-1)*mr,ln) for j in range(n)])
        for i in range(len(R)-1):
            for j in range(n-1):
                for a,b in((i,j),(i+1,j),(i+1,j+1),(i,j),(i+1,j+1),(i,j+1)): o.add(R[a][b],N[a][b],U[a][b],col,mat,wf(R[a][b]))
    def cast(T,c,d,m=.6,df=.1):
        h=T.ray_cast(c+d*m,-d,m);return (h[0]-c).length if h[0] else df
    def torso(ys,off,na=44,a0=-math.pi,a1=math.pi,sm=3,yT=None,df=.13):
        # радиусы тела, сглаженные (ткань не облегает каждую мышцу)
        rr=[]
        for y in ys:
            c=Vector((0,y,-.01));rr.append([cast(TT,c,Vector((math.sin(a),0,math.cos(a))),.5,df) for a in[a0+(a1-a0)*j/na for j in range(na+1)]])
        A=np.array(rr);full=a1-a0>6.2
        for _ in range(sm):
            B=np.pad(A[:,:-1],((0,0),(1,1)),mode='wrap') if full else np.pad(A,((0,0),(1,1)),mode='edge');B=(B[:,:-2]+2*B[:,1:-1]+B[:,2:])/4;A=np.hstack([B,B[:,:1]]) if full else B
            C=np.pad(A,((1,1),(0,0)),mode='edge');A=(C[:-2]+2*C[1:-1]+C[2:])/4
        r=[]
        for i,y in enumerate(ys):
            row=[]
            for j in range(na+1):
                a=a0+(a1-a0)*j/na;q=A[i][j]+(off(y,a) if callable(off) else off);row.append((math.sin(a)*q,y,-.01+math.cos(a)*q))
            r.append(row)
        return r
    def wT(p):
        t=ss(1.02,1.14,p.y);b=ss(1.3,1.44,p.y)*ss(.11,.21,abs(p.x))*.6;w={0:1-t,1:t*(1-b)}
        if b: w[6 if p.x>0 else 3]=t*b
        return w
    def wS(p): # полы: идут за бёдрами
        t=ss(.98,.72,p.y)*.82;s=ss(-.07,.07,p.x);return {0:1-t,11:t*s,9:t*(1-s)}
    lin=lambda a,b,n:[a+(b-a)*i/n for i in range(n+1)]
    # полы чапана
    def sk(y,a):
        t=ss(1.05,.42,y);pl=math.sin(a*11+1.3*math.sin(a*2.3))*.5+.5*math.sin(a*17+2);return .03+.05*t+.014*t*pl+.012*t*noise.noise(Vector((math.sin(a)*3,y*4,math.cos(a)*3)))
    def skirt(y0,y1,add,mat,col,n=14,na=60):
        base=torso([1.0],0,na)[0];r=[]
        for y in lin(y0,y1,n):
            row=[]
            for j in range(na+1):
                a=-math.pi+2*math.pi*j/na;b0=math.hypot(base[j][0],base[j][2]+.01);b0=b0*.5+.075+.0*a;q=b0+sk(y,a)+add;q*=1+.05*ss(1.0,.5,y)*abs(math.sin(a));gap=.02*ss(.85,.5,y)*math.exp(-(a/.13)**2);row.append((math.sin(a)*q*1.06,y+.012*math.sin(a*5)*ss(.7,.45,y),math.cos(a)*(q-gap)-.01))
            r.append(row)
        return r
    yb={4:.1,5:.6,6:.36}.get(v,.43);surf(skirt(1.06,yb,0,0,C1,20 if civ else 14),0,C1,wS);r=skirt(yb+.03,yb-.005,.006,8,0,2);surf(r,0 if civ else 2 if v!=2 else 8,(.6,.45,.2) if v==4 else LE if v!=2 else(.62,.45,.18),wS)
    if armor: # латная юбка до середины бедра
        surf(skirt(1.075,.71,.018,1,AC,10),LA,AC,wS);surf(skirt(.722,.69,.024,2,LE,2),2,LE,wS)
    elif not civ: surf(skirt(1.075,.8,.014,2,AC,8),2,AC,wS);surf(skirt(.83,.77,.024,3,FU,3),3,FU,wS)
    # торс
    ys=lin(1.03,1.485,20);o1=lambda y,a:.03+.012*ss(1.1,1.3,y)+(.004*noise.noise(Vector((a*3,y*14,1)))+.005*math.sin(y*70+a*2)*ss(1.2,1.06,y) if not armor else .004*ss(.2,0,abs(math.sin(a*.5)))+.0);tr=torso(ys,o1)
    for i,y in enumerate(ys):
        k=ss(1.41,1.49,y);tr[i]=[(p[0]*(1-.38*k),p[1]+.03*k*abs(p[0])*0,p[2]*(1-.2*k)) for p in tr[i]]
    surf(tr,LA if armor else 0 if civ else 2,AC,wT)
    # пояс
    b=torso(lin(1.035,1.095,4),lambda y,a:.043+.006*ss(.03,.0,abs(y-1.065)));surf(b,2,LE,wT)
    for i in((0,) if civ else(-2,-1,0,1,2)):
        a=i*.27;c=Vector((math.sin(a),0,math.cos(a)));q=min(b[2],key=lambda p:(p[0]-c.x*.17)**2+(p[2]-c.z*.14)**2);disc(o,Vector(q)+c*.004,c,.021 if i else .03,8,(.62,.45,.18) if v==2 or i==0 else(.42,.4,.37),wT)
    # ворот из меха: слои
    if civ: # ворот-стойка
        r=[[(math.sin(q)*(.075+.05*t)*1.15,1.56-.075*t,math.cos(q)*(.078+.05*t)-.005) for q in[-math.pi+2*math.pi*j/28 for j in range(29)]] for t in(0,.25,.5,.75,1)];surf(r,0,(.6,.45,.2) if v==4 else LE,lambda p:{1:1})
    for k in range(1,1 if civ else 11):
        t=k/10;rw=[]
        for y in lin(0,1,6):
            row=[]
            for j in range(41):
                a=-math.pi+2*math.pi*j/40;rad=.08+.075*math.sin(y*1.75)**.9;fl=.05*t;yy=1.535-.105*y*y-.0*t+.02*math.cos(a)*-1*(1-y);x=math.sin(a)*(rad*1.22+fl*math.sin(y*1.6));z=math.cos(a)*(rad*.92+fl*math.sin(y*1.6))-.02;row.append((x,yy+fl*(1-y)*.8+.012*t-t*t*.02*y,z))
            rw.append(row)
        surf_f(o,rw,FU,t,lambda p:{1:.85,(6 if p[0]>0 else 3):.15*ss(.1,.2,abs(p[0])),0:0})
    # руки
    for a,x in((0,-1),(1,1)):
        T=TA[a];ax=x*G['sh']
        def arm(y0,y1,off,mat,col,n=18,na=18,cup=False):
            rr=[]
            for y in lin(y0,y1,n):
                c=Vector((ax,y,0));row=[cast(T,c,Vector((math.sin(q),0,math.cos(q))),.3,.05) for q in[2*math.pi*j/na for j in range(na+1)]];m=sum(row)/len(row);rr.append([min(.5*m+.5*v_,.085) for v_ in row])
            A=np.array(rr);C=np.pad(A,((1,1),(0,0)),mode='edge');A=(C[:-2]+2*C[1:-1]+C[2:])/4;r=[]
            for i,y in enumerate(lin(y0,y1,n)): dm=math.sqrt(max(0,1-max(0,(y-1.395)/.1)**2));r.append([(ax-x*.02*(1-dm)+math.sin(q)*(A[i][j]+off(y,q))*dm,y,math.cos(q)*(A[i][j]+off(y,q))*dm) for j,q in enumerate([2*math.pi*j/na for j in range(na+1)])])
            surf(r,mat,col,lambda p:aw(p));return r
        def aw(p):
            e=ss(1.215,1.105,p.y);u=ss(1.5,1.4,p.y)*(1-.35*ss(.17,.1,abs(p.x)));w={3+a*3:(1-e)*u,4+a*3:e,1:(1-e)*(1-u)};return w
        arm(1.494,1.0,lambda y,q:.016+.005*math.sin(y*75+math.sin(q)*2.2+a)*ss(1.33,1.2,y)*ss(1.02,1.1,y)+.007*noise.noise(Vector((math.sin(q)*2,y*22,math.cos(q)*2+a*7))),0,CV if civ else C2,26)
        if civ: arm(.995,.955,lambda y,q:.021,0,(.6,.45,.2),3)
        else: arm(1.115,.955,lambda y,q:.024,2,LE,8)
        for yy in(() if civ else(1.09,1.03,.97)): arm(yy+.007,yy-.007,lambda y,q:.029,8,(.62,.45,.18) if v==2 else(.42,.4,.37),2)
        if armor: # наплечник
            r=[]
            for i in range(9):
                t=i/8;row=[]
                for j in range(17):
                    q=(-1.45+2.9*j/16);R_a=.03+.082*math.sin(min(1,t*1.6)*1.57)+.012*t;y=1.515-.2*t+.0*math.cos(q);row.append((ax+x*(math.cos(q)*R_a-.02+.01*t),y,math.sin(q)*(R_a+.018)))
                r.append(row)
            surf(r,LA,AC,lambda p:{3+a*3:.75,1:.25},cl=False)
        # ноги: штаны и сапоги
        T=TL[a];lx=x*G['hip']
        def leg(y0,y1,off,mat,col,n=12,na=18,cz=0):
            r=[]
            for y in lin(y0,y1,n):
                c=Vector((lx,y,cz));rw=[cast(T,c,Vector((math.sin(q),0,math.cos(q))),.3,.06) for q in[2*math.pi*j/na for j in range(na+1)]];m=sum(rw)/len(rw);r.append([(lx+math.sin(q)*(.4*m+.6*v_+off(y,q)),y,cz+math.cos(q)*(.4*m+.6*v_+off(y,q))) for q,v_ in zip([2*math.pi*j/na for j in range(na+1)],rw)])
            surf(r,mat,col,lw)
        def lw(p): e=ss(.54,.4,p.y);return {9+a*2:1-e,10+a*2:e}
        leg(.86,.36,lambda y,q:.016+.006*noise.noise(Vector((math.sin(q)*2,y*16,math.cos(q)*2)))+.012*ss(.5,.38,y),0,(.17,.14,.12))
        leg(.42,.1,lambda y,q:.014+.004*math.sin(y*60+q)*ss(.24,.12,y),2,LE,14,18,-.01);leg(.43,.395,lambda y,q:.022,3,FU,2)
        # стопа: выпуклая оболочка с загнутым носком
        import bmesh
        bm=bmesh.new()
        for i in sorted(GR['body']):
            if WB[i,10+a*2]>.5 and P[i][1]<.13:
                p=P[i];z=p[2];q=(lx+(p[0]-lx)*1.12,max(p[1]*1.06,-.004)+(.03*ss(.1,.19,z)),z*1.07+.01);bm.verts.new(q)
        bmesh.ops.convex_hull(bm,input=bm.verts);bmesh.ops.delete(bm,geom=[v_ for v_ in bm.verts if not v_.link_faces],context='VERTS');bmesh.ops.triangulate(bm,faces=bm.faces);bm.normal_update()
        for f in bm.faces:
            for v_ in f.verts: o.add(v_.co,v_.normal,(v_.co.x*2+v_.co.z,v_.co.y+v_.co.z),LE,2,{10+a*2:1})
        bm.free()
    # перевязь и плащ вождя
    if v==2:
        r=[]
        for i in range(17):
            t=i/16;y=1.5-1.12*t;r.append([(math.sin(q)*(.2+.2*t)*(1+.05*math.sin(q*13+t*2)*t),y,-.03-.16*t*.6+math.cos(q)*(.17+.13*t)*(1+.09*math.sin(q*11)*t)) for q in[math.pi*.56+math.pi*.88*j/30 for j in range(31)]])
        surf(r,0,(.2,.025,.02),lambda p:{1:ss(.7,1.3,p.y),0:1-ss(.7,1.3,p.y)},cl=False)
def surf_f(o,rows,col,t,wf):
    n=len(rows[0]);R=[[Vector(p) for p in r] for r in rows]
    for i in range(len(R)-1):
        for j in range(n-1):
            for a,b in((i,j),(i+1,j),(i+1,j+1),(i,j),(i+1,j+1),(i,j+1)):
                p=R[a][b];nn=Vector((p.x,.25,p.z+.02)).normalized();o.add(p,nn,(b/(n-1)*.95,a/(len(R)-1)*.16),(col[0]+1,t,1),22,wf(p))
def disc(o,c,n,r,mat,col,wf):
    u=n.cross(Vector((0,1,0))).normalized();v=n.cross(u);K=10;w=wf(c)
    for i in range(K):
        a,b=[2*math.pi*(i+q)/K for q in(0,1)];p=c+(u*math.cos(a)+v*math.sin(a))*r;q=c+(u*math.cos(b)+v*math.sin(b))*r;e=(u*math.cos(a)+v*math.sin(a));g=(u*math.cos(b)+v*math.sin(b));t=c+n*r*.4
        for x,m,uu in((t,n,(0,0)),(p,(n*.6+e).normalized(),(math.cos(a)*r,math.sin(a)*r)),(q,(n*.6+g).normalized(),(math.cos(b)*r,math.sin(b)*r))): o.add(x,m,uu,col,mat,w)
if __name__=='__main__':
    info={}
    A={}
    for i,(age,beard,hair,layer) in enumerate([(0,0,'short04',3),(.0,1,'short04',3),(.45,2,'short04',4),(1,2,'short04',5)]):
        P,inf=build(age);N=normals(P,[f[1] for f in BODY]);J_m['mouth']=P[sorted(GR['body'])][0]*0
        c=[p for j in sorted(GR['body']) for p in[P[j]] if abs(p[0])<.004 and p[2]>.06 and WB[j,2]>.8]
        # рот: joint-mouth
        m=P[sorted(GR['joint-mouth'])].mean(0).copy();m[1]-=.038;m[2]=max(p[2] for p in c if abs(p[1]-m[1])<.012);J_m['mouth']=m
        o=Mesh_();facepart(o,P,N,age,beard,hair,layer);o.save('head%d'%i);o=Mesh_();facepart(o,P,N,age,beard,hair,layer,3);o.save('head%dL'%i);hd=P[[j for j in GR['body'] if WB[j,2]>.9]];print('голова',i,hd.min(0).round(3),hd.max(0).round(3),'шея',inf['neck'].round(3),'рот',m.round(3));A[i]=P
    hf=P[[j for j in GR['body'] if WB[j,4]>.9 and P[j][1]<.95]];print('кисть R',hf.min(0).round(3),hf.max(0).round(3),hf.mean(0).round(3))
    for nm,kd,hv,ly in(('F',('asian-female-young','universal-female-young-averagemuscle-averageweight'),4,8),('C',('asian-male-child','universal-male-child-averagemuscle-averageweight'),5,3)):
        P,inf=build(0,.7,kd);N=normals(P,[f[1] for f in BODY]);m=P[sorted(GR['joint-mouth'])].mean(0);o=Mesh_();facepart(o,P,N,0,0,'short04',ly);o.save('head'+nm);hd=P[[j for j in GR['body'] if WB[j,2]>.9]];print('голова',nm,hd.min(0).round(3),hd.max(0).round(3));o=Mesh_();cloth(o,P,0,hv);o.save('cl%d'%hv)
    o=Mesh_();cloth(o,A[3],0,6);o.save('cl6')
    # кисти для вида от первого лица: рукоять вдоль Y через начало координат
    P=A[1];N=normals(P,[f[1] for f in BODY]);nb=[i for f in range(2,6) for s in(2,3) for i,w in FW['finger%d-%d.R'%(f,s)] if w>.6];kn=[i for f in range(2,6) for i,w in FW['finger%d-1.R'%f] if w>.6];g=(P[nb].mean(0)+P[kn].mean(0))/2;print('центр хвата R',g.round(3))
    o=Mesh_()
    for f in BODY:
        if np.mean([WB[i,4] for i in f[1]])<.6 or np.mean([P[i][1] for i in f[1]])>.955: continue
        for sd in(0,1):
            for tr in((0,1,2),(0,2,3)):
                for i in tr:
                    v=f[1][i];p=P[v]-g;n=N[v];u=UV[f[2][i]];q=[-p[0],p[2],p[1]];tt=ss(.035,.1,q[2]);cc=.029*tt;q[0]=cc+(q[0]-cc)*(1-.22*tt)-.017*tt;q[1]*=1-.22*tt;w=[-n[0],n[2],n[1]]
                    if sd: q[0]*=-1;w[0]*=-1
                    o.add(q,w,(u[0],1-u[1]),(3,1,1),24,{2*sd:1})
    o.save('hands')
    for tm in(0,1):
        for v in(0,1,2,3): o=Mesh_();cloth(o,A[0],tm,v);o.save('cl%d%d'%(tm,v))
