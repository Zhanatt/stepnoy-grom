# Баатыр v2: тонкие оболочки по контурам эскизов + перенос рисунка с 4 видов и портрета
import numpy as np,sys,os,math,bpy
D=os.getcwd()+'/';sys.path.insert(0,D);K=.00189;CX=431.5;ZL=433.;ZR=436.;Y0=1122.;pi=math.pi
def load(n):
    i=bpy.data.images.load(D+n,check_existing=True);i.colorspace_settings.name='Non-Color';a=np.empty(i.size[0]*i.size[1]*4,'f4');i.pixels.foreach_get(a);return a.reshape(i.size[1],i.size[0],4)[::-1,:,:3].copy()
I=lambda y,t,k=1:np.interp(y,[q[0] for q in t],[q[k] for q in t])
# всё ниже в пикселях эскиза: x от оси (+ левая рука), y вниз, z вперёд
TOR=[(285,55,42,58),(310,80,55,85),(335,118,76,112),(360,136,92,126),(400,141,105,130),(430,143,113,130),(465,143,119,128),(500,139,123,124),(545,135,122,118),(575,135,121,118),(605,140,121,120)]
SKI=[(596,139,119,120),(700,160,127,131),(800,181,132,143),(906,195,136,152)]
def ring(T,a,y,o=0,e=.88):
    W,F,B=I(y,T,1),I(y,T,2),I(y,T,3);s,c=np.sin(a),np.cos(a);return np.stack([(W+o)*np.sign(s)*abs(s)**e,y+0*a,(np.where(c>0,F,B)+o)*np.sign(c)*abs(c)**e],-1)
def ringx(T,x,y,sg,o=0,e=.88): # точка на кольце по x
    W,F,B=I(y,T,1),I(y,T,2),I(y,T,3);s=np.clip(abs(x)/(W+o),0,1)**(1/e);return np.stack([x+0*y,y+0*x,sg*((F if sg>0 else B)+o)*np.sqrt(1-s*s)**e],-1)
def uv(nu,nv): return np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv))
PARTS={}
def part(n,P,kind,tile=None,flip=False,rim='',bone=None): PARTS[n]=dict(P=np.asarray(P,float),kind=kind,tile=tile,flip=flip,rim=rim)
def curve(pts,t): # сглаженная кривая по точкам
    p=np.array(pts,float);n=len(p)-1;q=np.clip(t,0,1)*n;i=np.minimum(q.astype(int),n-1);f=(q-i)[...,None];g=lambda k:p[np.clip(k,0,n)];a,b,c,d=g(i-1),g(i),g(i+1),g(i+2);a=np.where((i==0)[...,None],2*b-c,a);d=np.where((i==n-1)[...,None],2*c-b,d)
    return .5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f*f+(-a+3*b-3*c+d)*f**3)
# --- тело
u,v=uv(97,16);part('cloth',ring(TOR,(u*2-1)*pi,285+v*190,-5),'cloth')
u,v=uv(145,22);part('cuirass',ring(TOR,(u*2-1)*pi,466+v*82,0),'lam',tile=1,rim='')
ARM=[(338,104),(360,110),(400,113),(430,122),(450,132),(466,143)]
for n,sg in(('chest',1),('back',-1)):
    u,v=uv(61,30);y=338+v*128;x=(u*2-1)*I(y,ARM);y=y+(1-v)*6*(1-(u*2-1)**2);part(n,ringx(TOR,x,y,sg,0),'lam',flip=sg<0,rim='lrt')
u,v=uv(145,5);part('waist',ring(TOR,(u*2-1)*pi,574+v*31,1),'lam',tile=1,rim='b')
a=(u*2-1)*pi;part('belt',ring(TOR,a,545+v*31,3+2.0*np.sin(v*pi)**.5),'leather',rim='tb')
# --- полы доспеха: лев/прав; внутренние края по эскизу
for s in(-1,1):
    u,v=uv(73,40);yy=598+v*(892-598);gi=np.interp(yy,[598,905],[9,55] if s>0 else [9,51]);W=I(yy,SKI,1)
    a0=np.arcsin(np.clip(gi/W,0,1)**(1/.88));a=a0+(pi-2*a0)*u;y=yy+v*14*np.clip(1-np.sin(a),0,1)**1.3
    P=ring(SKI,s*a,y,2);P[...,2]+=np.sign(np.cos(a))*6*v*(1-np.sin(a));part('flap'+'RL'[s>0],P,'lam',flip=s<0,rim='lrb')
# халат под полами
u,v=uv(241,40);a=(u*2-1)*pi;y=590+v*(367-13*abs(np.sin(a))**1.5);R=ring(SKI,a,np.minimum(y,900),-9);t=np.clip((y-880)/75,0,1);w=(np.sin(a*23)+.5*np.sin(a*37+1))*3.6*t;n=ring([(0,1,1,1)],a,y*0);R[...,0]+=n[...,0]*(w-4*t);R[...,2]+=n[...,2]*(w-4*t);R[...,1]=y+np.cos(a*23)*1.5*t-5*abs(np.sin(a))*t;part('robe',R,'cloth',rim='b')
# --- руки
AX=[((70,318,-25),54),((112,350,-32),55),((145,381,-38),55),((173,415,-40),54),((200,460,-39),51.5),((220,500,-36),48),((239,540,-23),44.5),((259,580,-15),39),((274,616,-1),36.5),((281,648,9),35)]
if globals().get('BIG'): AX=[((x+[0,2,4,6,8,8,8,7,6,6][i],y,z),r*[1.08,1.14,1.18,1.2,1.2,1.19,1.19,1.21,1.22,1.24][i]) for i,((x,y,z),r) in enumerate(AX)]
def arm(t,a,s,o=0):
    c=curve([q[0] for q in AX],t);d=curve([q[0] for q in AX],t+.01)-curve([q[0] for q in AX],t-.01);d/=np.linalg.norm(d,axis=-1,keepdims=True);r=curve([(q[1],) for q in AX],t)[...,0];e=np.cross(d,[0,0,1.]);e/=np.linalg.norm(e,axis=-1,keepdims=True);e*=np.sign(e[...,:1]);f=np.cross(d,e);f*=np.sign(f[...,2:])
    P=c+e*((r+o)*np.sin(a))[...,None]+f*((r*.93+o)*np.cos(a))[...,None];return P*[s,1,1]
for s in(-1,1):
    S='RL'[s>0];u,v=uv(97,170);a=(u*2-1)*pi;f1=1-2*abs(np.sin(v*27+1.1*np.sin(a+.6)+.7*np.sin(a*2+v*5)))**.7;f2=1-2*abs(np.sin(v*43-1.3*np.sin(a-1)+.8*np.sin(a*3+v*9)))**.8;fold=(f1*(1.5+.9*np.sin(a*1+v*6))+.8*f2)*2.5*np.clip((v-.12)*4,0,1)*np.clip((1-v)*12,0,1);part('sleeve'+S,arm(v,a,s,fold),'cloth',flip=s<0,rim='b')
    # наруч: наружная сторона, верх мысом
    u,v=uv(41,40);q=(u*2-1);top=.53+.07*abs(q)**1.7;tt=top+(.945-top)*v;part('vamb'+S,arm(tt,pi/2+q*1.12,s,4.5+1.5*np.sin(v*pi)),'steel',flip=s<0,rim='lrtb')
    # наплечник
    C=[(107,279),(132,287),(161,307),(193,340),(220,379),(256,418)];E=[(86,333),(112,346),(141,364),(168,391),(189,424),(201,455)]
    if globals().get('BIG'): C=[(x+(x-100)*.09,y-4*(x-100)/150) for x,y in C];E=[(x+(x-80)*.05,y+(x-80)*.05) for x,y in E]
    u,v=uv(61,44);q=(u*2-1);c=curve(C,v);e=curve(E,v);h=abs(q)*pi/2;zc=-38.;zf=np.interp(v,[0,1],[53,28+(8 if globals().get('BIG') else 0)]);zb=np.interp(v,[0,1],[-127,-112-(8 if globals().get('BIG') else 0)]);k=(1-np.cos(h))[...,None];xy=c+(e-c)*k;z=zc+np.where(q>0,zf-zc,zb-zc)*np.sin(h)**.95;part('pad'+S,np.concatenate([xy*[s,1],z[...,None]],-1),'lam',flip=s>0,rim='lrtb')
    # погоны у шеи
    for n,sg in(('F',1),('B',-1)):
        u,v=uv(13,18);tl,tr,br,bl=[np.array(q,float) for q in((58,284),(106,278),(107,365),(39,344))];xy=(tl*(1-u[...,None])+tr*u[...,None])*(1-v[...,None])+(bl*(1-u[...,None])+br*u[...,None])*v[...,None];T=ringx(TOR,xy[...,0],np.maximum(xy[...,1],300),sg,7);k=np.sin(np.clip(v*1.25,0,1)*pi/2);P=np.stack([xy[...,0]*s,xy[...,1],T[...,2]*k-12*(1-k)],-1);part('yoke'+n+S,P,'lam',flip=(s*sg<0),rim='lrb')
    # сапоги
    u,v=uv(37,40);a=(u*2-1)*pi;LG=[(890,93,46,46),(960,94.7,46.5,43),(1000,98,41,42),(1026,100.5,36.5,40),(1050,102,38.5,42),(1080,103,38,43),(1098,103,36,44)]
    y=890+v*208;c=I(y,LG,1);rx=I(y,LG,2);rz=I(y,LG,3);f=1.6*np.sin(y*.21+1.5*np.sin(a*2+s))*np.clip((y-975)/25,0,1)*np.clip((1085-y)/20,0,1);part('boot'+S,np.stack([s*(c+(rx+f)*np.sin(a)),y,-38+(rz+f)*np.cos(a)],-1),'leather',flip=s<0)
    u,v=uv(37,44);a=(u*2-1)*pi;z=np.array([-84,-83,-76,-60,-30,0,25,50,70,83,88,89.]);g=np.linspace(0,1,len(z));Z=np.interp(v,g,z);wd=np.interp(v,g,[2,16,30,37,38,38,40,40,34,22,10,1]);ht=np.interp(v,g,[6,42,60,74,80,68,50,36,28,22,14,4]);cx=97+np.interp(Z,[-84,-20,89],[3,6,42]);yy=np.cos(a);part('foot'+S,np.stack([s*(cx+wd*np.sign(np.sin(a))*abs(np.sin(a))**.8),1121-np.where(yy>0,8+(ht-8)*yy**.9,8+8*np.maximum(yy*1.6,-1)),Z],-1),'leather',flip=s>0)
# --- голова
u,v=uv(97,30);a=(u*2-1)*pi;y=134+v*62;r=np.interp(y,[134,134.6,136,138,142,146.6,152,158,165,173,181,188,196],[0,5,10.5,16,25.5,33,41,47.5,53,57.5,60.5,62.2,63])/63;part('helm',np.stack([(62.5*r+1)*np.sin(a),y+np.where(y>185,1,0)*(-0),(64*r+1)*np.cos(a)],-1),'steel')
# обод над лицом с мыском
u,v=uv(61,8);a=(u*2-1)*.745;q=abs(np.sin(a))*64.2;low=np.interp(q,[0,5,10,16,24,30,35,40,43.5],[204,201.5,199,196,194,194.6,196.5,200.5,207]);y=183+(low-183)*v;rb=61.8+2.6*np.clip((y-184)/8,0,1);part('brow',np.stack([rb*np.sin(a),y,(rb+1.4)*np.cos(a)],-1),'steel',rim='b')
TC=[(41.5,41),(52,32),(60,14),(63,-4),(58,-32),(36,-55),(0,-65)];BC=[(84,20),(93,8),(101,-10),(107,-35),(98,-75),(60,-103),(0,-113)]
u,v=uv(121,30);q=abs(u*2-1);sg=np.sign(u*2-1);tc,bc=curve(TC,1-q),curve(BC,1-q);k=(v**(1.75+2.2*np.clip(1-(1-q)/.22,0,1)))[...,None];xz=tc*(1-k)+bc*k;part('curtain',np.stack([xz[...,0]*sg,190+v*np.interp(1-q,[0,.15,.5,1],[88,91,106,117]),xz[...,1]],-1),'lam',rim='lrb')
u,v=uv(65,26);x=u*2-1;W=71+10*v;yt=247-7*abs(x)**2;yb=325-22*abs(x)**2.2;a=x*1.25;part('guard',np.stack([np.sin(a)/math.sin(1.25)*W,yt+(yb-yt)*v,18+(np.cos(a)-math.cos(1.25))/(1-math.cos(1.25))*(57+2*v)],-1),'lam',rim='lrtb')
pr=[(139,18),(136,11),(133,6.6),(130,4.5),(125,3.6),(120,3.4),(119.6,4.5),(117,4.5)];u,v=uv(25,8);a=(u*2-1)*pi;part('tube',np.stack([np.interp(v,np.linspace(0,1,8),[p[1] for p in pr][::-1])*np.sin(a),np.interp(v,np.linspace(0,1,8),[p[0] for p in pr][::-1]),np.interp(v,np.linspace(0,1,8),[p[1] for p in pr][::-1])*np.cos(a)],-1),'steel')
# --- конец пояса и узел
u,v=uv(7,24);y=572+v*164;w=np.interp(v,[0,.1,.86,.9,1],[10,12,11,12,1.5]);cx=np.interp(v,[0,1],[69,59]);T=ringx(SKI,cx+0*y,y,1)[...,2];part('tail',np.stack([cx+(u*2-1)*w,y,T+np.interp(v,[0,.3,1],[9,8,9])],-1),'leather',rim='lrb')
u,v=uv(25,9);xk=34+u*56;yk=561+u*10+(v*2-1)*(11.5+1.5*np.sin(u*pi));part('knot',np.stack([xk,yk,ringx(TOR,xk,566+0*yk,1)[...,2]+5+6*np.sin(u*pi)**.6+1.5*(1-(v*2-1)**2)],-1),'leather',rim='tblr')
# ряды пластин: верхний край каждого ряда выступает, даёт ступеньки по силуэту
def steps(n,nv,rows,amp,fade=None):
    p=PARTS[n];P=p['P'];v=np.linspace(0,1,nv);P2=np.stack([np.stack([np.interp(v,np.linspace(0,1,P.shape[0]),P[:,i,c]) for i in range(P.shape[1])],1) for c in range(3)],-1);N=normal(P2,False)
    if outward(n,dict(P=P2)): N=-N
    ph=rows(P2,v);d=(1-ph%1)*amp;d=np.where(ph%1<.10,(ph%1)/.10*amp,d);p['P']=P2+N*d[...,None]
# ---------- нормали, плотная сетка
def dense(P,mm=1.0):
    d=lambda ax:np.linalg.norm(np.diff(P,axis=ax),axis=-1);w=int(np.clip(d(1).sum(1).max()*K*1000/mm,8,2600));h=int(np.clip(d(0).sum(0).max()*K*1000/mm,8,1400))
    U=np.linspace(0,P.shape[1]-1,w);V=np.linspace(0,P.shape[0]-1,h);i=np.minimum(U.astype(int),P.shape[1]-2);j=np.minimum(V.astype(int),P.shape[0]-2);f=(U-i)[None,:,None];g=(V-j)[:,None,None]
    return (P[j][:,i]*(1-f)+P[j][:,i+1]*f)*(1-g)+(P[j+1][:,i]*(1-f)+P[j+1][:,i+1]*f)*g
def normal(P,flip):
    N=np.cross(np.gradient(P,axis=1),np.gradient(P,axis=0));N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-9);return -N if flip else N
def outward(n,p): # знак нормали: наружу от оси
    P=p['P'];N=normal(P,False);S='LR' ;c=P.reshape(-1,3).mean(0)
    if n[:-1] in('sleeve','vamb','strap0','strap1'): 
        s=1 if n[-1]=='L' else -1;ax=curve([q[0] for q in AX],np.linspace(0,1,60))*[s,1,1];f=P.reshape(-1,3);i=np.argmin(((f[:,None,:]-ax[None])**2).sum(-1),1);d=f-ax[i]
    elif n[:-1]=='pad': d=P.reshape(-1,3)-[(1 if n[-1]=='L' else -1)*130,400,-38]
    elif n[:4]=='yoke': d=np.zeros((P.shape[0]*P.shape[1],3));d[:,2]=1 if n[4]=='F' else -1
    elif n[:-1] in('boot','foot'): d=P.reshape(-1,3)-[c[0],1085 if n[:4]=='foot' else 0,0];d[:,1]*=(n[:4]=='foot');d[:,2]-=(-38 if n[:4]=='boot' else 0);d[:,2]*=(n[:4]=='boot')
    elif n in('tail','knot'): d=np.zeros((P.shape[0]*P.shape[1],3));d[:,2]=1
    else: d=P.reshape(-1,3)*[1,0,1]
    return (N.reshape(-1,3)*d).sum()<0
ST_=27.6
for n in('cuirass','chest','back'): steps(n,90 if n=='cuirass' else 110,lambda P,v:(P[...,1]-391)/ST_+20,2.6)
for q in'LR': steps('flap'+q,180,lambda P,v:v[:,None]*8.0+.0*P[...,0]+.02,2.8);steps('pad'+q,150,lambda P,v:v[:,None]*6.6+.0*P[...,0]+.3,2.6)
for n,p in PARTS.items(): p['flip']=bool(outward(n,p))
VW={'F':(lambda p:(CX+p[...,0],p[...,1]),[0,0,1.]),'B':(lambda p:(CX-p[...,0],p[...,1]),[0,0,-1.]),'L':(lambda p:(ZL-p[...,2],p[...,1]),[1.,0,0]),'R':(lambda p:(ZR+p[...,2],p[...,1]),[-1.,0,0])}
# портрет: 1826 px/м, линия глаз y=215
PS=3.28;VW['P']=(lambda p:(513+p[...,0]*PS,519+(p[...,1]-215)*3.45),[0,0,1.])
