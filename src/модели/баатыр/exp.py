# выгрузка баатыра в игру: сетки, кости, атлас, мимика
import os,sys,json,base64,struct
os.environ['SHOTS']='none'
sr=open('v2.py',encoding='utf8').read()
def rp(a,b):
    global sr
    assert sr.count(a)==1,(sr.count(a),a[:80]);sr=sr.replace(a,b)
# кисть в хвате: пальцы вокруг оси z
rp("j1=b+np.array([1,18,0])*l;j2=j1+np.array([-7,13,-1])*l;j3=j2+np.array([-11,8,-1])*l;","j1=b+np.array([0,16,0])*l;j2=j1+np.array([-17,7,0])*l;j3=j2+np.array([-13,-8,0])*l;")
rp("TIPS.append((j3,r*.76))","tube(j3,j3+np.array([3,-7,0]),r*.76,r*.7,6)")
rp("tube((281,650,34),(266,664,50),15,11.5);tube((266,664,50),(252,676,57),10.5,9);tube((252,676,57),(244,688,57),9,7.4)","tube((281,650,34),(270,664,49),15,11.5);tube((270,664,49),(259,680,50),10.5,9);tube((259,680,50),(259,699,42),9,7.4)")
exec(sr)
GRIP=[276.5,692,18]
from mathutils.bvhtree import BVHTree
G=lambda w:np.stack([w[...,0],w[...,2],-w[...,1]],-1) # Blender -> игра
px=lambda x,y,z:np.array([x*K,(Y0-y)*K,z*K])
# ---------- атлас
SZ=2048;AT=[np.zeros((SZ,SZ,4),'f4') for _ in range(2)];PL={}
def img(fn):
    i=bpy.data.images.load(D+fn,check_existing=True);w,h=i.size;a=np.empty(w*h*4,'f4');i.pixels.foreach_get(a);return a.reshape(h,w,4)[::-1].copy()
def rsz(a,w,h):
    H_,W_=a.shape[:2];fx=max(1,W_/w);fy=max(1,H_/h);k=3;o=0
    for sy in(np.arange(k)+.5)/k-.5:
        for sx in(np.arange(k)+.5)/k-.5:
            X=np.clip((np.arange(w)+.5+sx)*W_/w-.5,0,W_-1.001);Y=np.clip((np.arange(h)+.5+sy)*H_/h-.5,0,H_-1.001);i=X.astype(int);j=Y.astype(int);f=(X-i)[None,:,None];g=(Y-j)[:,None,None];I1=np.minimum(i+1,W_-1);J1=np.minimum(j+1,H_-1)
            o=o+(a[j][:,i]*(1-f)+a[j][:,I1]*f)*(1-g)+(a[J1][:,i]*(1-f)+a[J1][:,I1]*f)*g
    return (o/k/k).astype('f4')
T_={};ALI={}
for n,p in PARTS.items():
    if n[-1]=='R' and n[:-1]+'L' in PARTS and n[:4]!='flap': ALI[n]=n[:-1]+'L';continue
    if n=='flapL': ALI[n]='flapR';continue
    a=img('w/t/'+n+'.png')
    if n in('sleeveL','cloth'): a=rsz(a,256,256)
    if a.shape[1]>1800: a=rsz(a,1800,int(a.shape[0]*1800/a.shape[1]))
    T_[n]=a
fc=img('out/face.png');F0,F1,V0_,V1_=.20,.80,.24,.70
fc=fc[int(V0_*2048):int(V1_*2048),int(F0*2048):int(F1*2048)];fc[...,3]=.46;T_['face']=rsz(fc,1100,int(1100*fc.shape[0]/fc.shape[1]))
e=img('w/t/eye.png');e[...,3]=.2;T_['eye']=rsz(e,400,400)
f=img('w/t/feather.png');f[...,3]=np.where(f[...,3]>.5,.8,0);T_['feather']=f
PAD=6;CL=8;q_=SZ//CL
def fit(sc):
    O=[np.zeros((q_,q_),bool) for _ in AT];R={}
    for n,a in sorted(T_.items(),key=lambda q:-max(q[1].shape[1],q[1].shape[0]*1.5)*1000-q[1].size):
        h,w=[max(8,int(v*sc)) for v in a.shape[:2]];cw=-(-(w+2*PAD)//CL);ch=-(-(h+2*PAD)//CL);ok=False
        for l,o in enumerate(O):
            I2=np.pad(o.astype(int).cumsum(0).cumsum(1),((1,0),(1,0)));
            if cw>q_ or ch>q_: return None
            s_=I2[ch:,cw:]-I2[:-ch,cw:]-I2[ch:,:-cw]+I2[:-ch,:-cw];j=np.argwhere(s_==0)
            if len(j): y,x=j[0];o[y:y+ch,x:x+cw]=True;R[n]=(l,x*CL,y*CL,w,h);ok=True;break
        if not ok: return None
    return R
for sc in(1,.97,.94,.91,.88,.85,.8,.75,.7):
    R=fit(sc)
    if R: break
print('масштаб атласа',sc)
for n,(l,x,y,w,h) in R.items():
    a=T_[n] if sc==1 else rsz(T_[n],w,h);b=np.pad(a,((PAD,PAD),(PAD,PAD),(0,0)),mode='constant' if n=='feather' else 'edge');AT[l][y:y+h+2*PAD,x:x+w+2*PAD]=b;PL[n]=(l,(x+PAD)/SZ,(y+PAD)/SZ,w/SZ,h/SZ)
print('атлас',[(k,v[0]) for k,v in PL.items()])
for k,a in enumerate(AT):
    i=bpy.data.images.new('at',SZ,SZ,alpha=True);i.alpha_mode='CHANNEL_PACKED';i.colorspace_settings.name='Non-Color';i.pixels.foreach_set(np.clip(a[::-1],0,1).ravel());i.filepath_raw=D+'w/at%d.png'%k;i.file_format='PNG';i.save()
# ---------- кости в позе лепки
nz=lambda v:np.array(v)/np.linalg.norm(v)
S_J={s:px(s*161,389,-36) for s in(1,-1)};E_J={s:px(s*242,523,-27) for s in(1,-1)};W_J={s:px(s*283,646,8) for s in(1,-1)}
def frame(a,b): # начало в a, ось -y смотрит на b
    y_=-nz(b-a);z_=np.array([0,0,1.]);z_=nz(z_-y_*(z_@y_));x_=np.cross(y_,z_);m=np.eye(4);m[:3,0]=x_;m[:3,1]=y_;m[:3,2]=z_;m[:3,3]=a;return m
def tr(x,y,z): m=np.eye(4);m[:3,3]=(x,y,z);return m
HX=.115;RB=[tr(0,.95,0),tr(0,1.05,0),tr(0,1.56,.01),frame(S_J[-1],E_J[-1]),frame(E_J[-1],W_J[-1]),np.eye(4),frame(S_J[1],E_J[1]),frame(E_J[1],W_J[1]),np.eye(4),tr(-HX,.93,0),tr(-HX,.47,0),tr(HX,.93,0),tr(HX,.47,0),np.eye(4)]
inv=[np.linalg.inv(m) for m in RB];YH=1.0;R0=.25
o0g=px(281,646,9);grip={s:((px(*GRIP)-o0g)*1.36+px(287,645,9))*[s,1,1] for s in(1,-1)};GL={s:(inv[7 if s>0 else 4]@np.append(grip[s],1))[:3] for s in(1,-1)}
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def W_(n,pairs): # [(кость,вес)] -> 4 влияния
    A=np.zeros((n,14))
    for b,w in pairs: A[:,b]+=w
    i=np.argsort(-A,1)[:,:4];w=np.take_along_axis(A,i,1);w=w/w.sum(1,keepdims=True);q=np.round(w*255).astype(int);q[:,0]+=255-q.sum(1);return i.astype('u1'),q.astype('u1')
def weights(n,p):
    x_,y_,z_=p.T;k=len(p);s=1 if x_.mean()>0 else -1;o=np.ones(k);U_,F_=(6,7) if s>0 else(3,4)
    if n in('helm','brow','tube','face','eye'): return[(2,o)]
    if n in('curtain','guard'): w=.55*ss(1.66,1.50,y_);return[(2,1-w),(1,w)]
    if n[:-1] in('vamb','hand'): return[(F_,o)]
    if n[:-1]=='sleeve':
        d=lambda a,b:np.clip(((p-a)@(b-a))/((b-a)@(b-a)),-9,9);tu=d(S_J[s],E_J[s]);t2=(p-E_J[s])@nz(nz(E_J[s]-S_J[s])+nz(W_J[s]-E_J[s]));w=ss(-.35,.28,tu);f=ss(-.055,.055,t2);return[(1,1-w),(U_,w*(1-f)),(F_,w*f)]
    if n[:-1]=='pad': w=ss(.15,.42,abs(x_))*.72;return[(1,1-w),(U_,w)]
    if n[:-1] in('boot','foot'): w=ss(.53,.42,y_);a,b=(11,12) if s>0 else(9,10);return[(a,1-w),(b,w)]
    w=ss(1.17,1.0,y_);return[(1,1-w),(0,w)]
def wskirt(n,p):
    x_,y_,z_=p.T;k=len(p);o=np.ones(k)
    if n=='feather': w=ss(1.885,1.95,y_);return[(2,1-w),(12,w)]
    if n=='tail': w=ss(1.03,.99,y_);return[(0,1-w),(11,w)]
    a=(np.arctan2(x_,z_)/(pi/4))%8;i=np.floor(a).astype(int)%8;f=a-np.floor(a);w=ss(1.035,.93,y_);t=ss(1.17,1.0,y_);A=[(1,(1-w)*(1-t)),(0,(1-w)*t)]
    for j in range(8): A.append((3+j,w*((i==j)*(1-f)+((i+1)%8==j)*f)))
    return A
# ---------- сбор сеток
OB=[o for o in bpy.data.objects if o.type=='MESH'];base=lambda n:n.split('_')[0]
V=[];F=[];off=0
for o in OB:
    if o.name.startswith('nail') or o.name.startswith('hand') and False: continue
    M_=np.array(o.matrix_world) if o.name!='Torus' else None
    bpy.context.view_layer.update();M_=np.array(o.matrix_world);v=np.array([q.co[:] for q in o.data.vertices])@M_[:3,:3].T+M_[:3,3];V+=v.tolist();F+=[[i+off for i in q.vertices] for q in o.data.polygons];off+=len(v)
BV_=BVHTree.FromPolygons(V,F);rg_=np.random.default_rng(1);RD=rg_.normal(size=(22,3));RD/=np.linalg.norm(RD,axis=1,keepdims=True)
def ao(P,N):
    r=np.ones(len(P))
    for i,(p,n) in enumerate(zip(P,N)):
        v=Vector(n);q=Vector(p)+v*.004;h=0
        for d in RD:
            d=Vector(d);d=(d+v*1.02).normalized();t=BV_.ray_cast(q,d,.22)[3]
            if t is not None: h+=1-(t/.22)**1.5*.9
        r[i]=1-h/len(RD)
    return r
RT=dict(flapL=.27,flapR=.27,sleeveL=.3,sleeveR=.3,cuirass=.34,padL=.34,padR=.34,robe=.3,chest=.36,back=.36,curtain=.6,helm=.6,hand1=.13,eye1=.2,**{'hand-1':.13,'eye-1':.2})
MS={k:[] for k in('body','skirt','face','fpR','fpL')};face_p=None;tri=0
for o in OB:
    n=o.name
    if n.startswith('nail') or base(n)=='cloth' and False: continue
    b='ring' if n=='Torus' else 'hand'+('L' if n=='hand1' else 'R') if n.startswith('hand') else 'eye' if n.startswith('eye') else base(n)
    if n in RT: m=o.modifiers.new('d','DECIMATE');m.ratio=RT[n]
    me=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();me.calc_loop_triangles();M_=np.array(o.matrix_world);nv=len(me.vertices)
    co=np.empty(nv*3);me.vertices.foreach_get('co',co);co=co.reshape(-1,3)@M_[:3,:3].T+M_[:3,3]
    nl=len(me.loops);lv=np.empty(nl,int);me.loops.foreach_get('vertex_index',lv);ln=np.array([q.vector[:] for q in me.corner_normals])@np.linalg.inv(M_[:3,:3]);ln/=np.maximum(np.linalg.norm(ln,axis=1,keepdims=True),1e-9)
    uv=np.zeros((nl,2))
    if me.uv_layers: q=np.empty(nl*2);me.uv_layers[0].data.foreach_get('uv',q);uv=q.reshape(-1,2);uv[:,1]=1-uv[:,1]
    col=None
    if b[:4]=='hand': q=np.empty(nv*4);me.color_attributes['c'].data.foreach_get('color',q);col=q.reshape(-1,4)[:,:3][lv]
    T3=np.array([t.loops[:] for t in me.loop_triangles])
    if b[:4]!='hand' and b not in('face','eye','ring','feather'): ln=-ln;T3=T3[:,::-1]
    vn=np.zeros((nv,3));np.add.at(vn,lv,ln);vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9);flat=b in('face',)
    N3=ln if flat else vn[lv]
    A=ao(co,vn)[lv] if b!='eye' else np.full(nl,.75)
    if b=='ring': mt,c=5,np.tile([.34,.31,.26],(nl,1))
    elif b[:4]=='hand': mt,c=28,col*(.25+.75*A[:,None])
    else:
        t=ALI.get(b,b);l,x0,y0,w,h=PL[t]
        if b=='face': uv=np.stack([(uv[:,0]-F0)/(F1-F0),(uv[:,1]-V0_)/(V1_-V0_)],1)
        uv=np.clip(uv,0,1)*[w,h]+[x0,y0];mt=27 if b=='face' else 29 if b=='eye' else 26;kd=PARTS[b]['kind'] if b in PARTS else 'feather'
        c=np.stack([np.full(nl,9+l+(100 if kd=='cloth' else 0)),np.full(nl,1. if kd in('lam','steel') else 0),A],1)
    p=G(co)[lv];nn=G(N3);key=np.round(np.concatenate([p*2e4,nn*40,uv*8192],1)).astype(int);_,ix,iv=np.unique(key,axis=0,return_index=True,return_inverse=True);iv=iv.ravel()
    R_=dict(n=b,p=p[ix],nn=nn[ix],uv=uv[ix],c=c[ix],m=np.full(len(ix),mt),f=iv[T3]);tri+=len(T3);g='skirt' if b in('robe','flapL','flapR','tail','feather') else 'face' if b in('face','eye') else 'body';MS[g].append(R_)
    if b[:-1] in('vamb','hand','sleeve'): MS['fp'+b[-1]].append(R_)
print('треугольников',tri)
def hf(a): return np.asarray(a,'<f2')
def pack(L,wf,cut=None):
    P=[];I_=[];k=0;out=[]
    for r in L:
        p,nn,f=r['p'],r['nn'],r['f'];bi,bw=W_(len(p),wf(r['n'],p));n=len(p);a=np.zeros((n,32),'u1')
        if cut is not None: p,nn,bi,bw,kp=cut(r['n'],p,nn);f=f[kp[f].all(1)]
        put=lambda i,v:a.__setitem__((slice(None),slice(i,i+v.view('u1').reshape(n,-1).shape[1])),v.view('u1').reshape(n,-1))
        assert abs(p).max()<2.7;put(0,np.ascontiguousarray(np.round(p/2.7*32767).astype('<i2')));put(6,r['m'].astype('<i2').reshape(-1,1));put(8,np.ascontiguousarray(np.round(np.clip(nn,-1,1)*127).astype('i1')));put(12,np.ascontiguousarray(np.round(r['uv']/4*32767).astype('<i2')));put(16,np.ascontiguousarray(hf(r['c'])));a[:,24:28]=bi;a[:,28:32]=bw
        us=np.unique(f);mp=np.full(n,-1);mp[us]=np.arange(len(us));P.append(a[us]);I_.append(mp[f]+k);out.append((r['n'],us));k+=len(us)
    a=np.concatenate(P);f=np.concatenate(I_).ravel();assert len(a)<65536,len(a);d=(np.diff(np.concatenate([[0],f]))&65535).astype('<u2');ib=d.view('u1').reshape(-1,2).T
    return [base64.b64encode(np.ascontiguousarray(a.T).tobytes()).decode(),base64.b64encode(np.ascontiguousarray(ib).tobytes()).decode()],out,len(a),len(f)//3
M={}
for g in('body','skirt','face'):
    M['bt_'+g],o_,nv,nt=pack(MS[g],wskirt if g=='skirt' else weights);print(g,nv,nt)
    if g=='face': fo=o_
# руки от первого лица: кость кисти (хват, y вдоль оружия, z к запястью), кость предплечья (запястье, y от локтя)
def fpc(s):
    F_=RB[7 if s>0 else 4];up=F_[:3,1];zf=F_[:3,2];g=grip[s];Hm=np.stack([np.cross(zf,up),zf,up],1);Am=np.stack([F_[:3,0],-up,-zf],1);w_=g+up*.1
    def cut(n,p,nn):
        h=n[:4]=='hand';B_,o_=(Hm,g) if h else(Am,w_);q=(p-o_)@B_;k=len(p);kp=(q[:,1]>-.24)|h;bi=np.zeros((k,4),'u1');bi[:,0]=(0 if s<0 else 2) if h else(9 if s<0 else 10);bw=np.zeros((k,4),'u1');bw[:,0]=255;return np.clip(q,-2.6,2.6),nn@B_,bi,bw,kp
    return cut
a=pack(MS['fpR'],weights,fpc(-1));b=pack(MS['fpL'],weights,fpc(1));M['bt_fpR']=a[0];M['bt_fpL']=b[0];print('fp',a[2],a[3])
# ---------- мимика: смещения вершин
fa,ff=rd('baF');src=np.load(D+'out/src.npy');p0=fa['p'].astype(float);mo=emo.morphs(p0,src)
fv=[r for r in MS['face'] if r['n']=='face'][0];us=[u for n,u in fo if n=='face'][0];zm=p0[:,2][(src==0)].max()
def fpos(p1): # то же приведение, что в face()
    P=np.stack([p1[:,0]*1.05/K,215-(p1[:,1]-1.72)/K,68+(p1[:,2]-zm)/K],1);rr=np.hypot(P[:,0]/58,P[:,2]/60);k=np.clip((212-P[:,1])/8,0,1)*(src==0)*np.maximum(0,1-1/np.maximum(rr,1e-6));P[:,0]*=1-k;P[:,2]*=1-k;ax_=abs(P[:,0]);P[:,0]=np.where((src==0)&(ax_>38),np.sign(P[:,0])*(38+(ax_-38)*.5),P[:,0]);return np.stack([P[:,0]*K,(Y0-P[:,1])*K,P[:,2]*K],1)
q0=fpos(p0);rage=fpos(emo.apply(p0,src,dict(brow=1.4,squint=.55,sneer=1.3,blink=.06)));from mathutils.kdtree import KDTree
kd=KDTree(len(rage))
for i,p in enumerate(rage):
    if src[i]==0: kd.insert(p,i)
kd.balance();ix=np.array([kd.find(p)[1] for p in fv['p'][us]]);err=max(kd.find(p)[2] for p in fv['p'][us]);print('лицо: вершин',len(us),'ошибка',err)
DL=np.stack([fpos(p0+mo[k])-q0 for k in emo.KEYS])[:,ix];foff=0
for n,u in fo:
    if n=='face': break
    foff+=len(u)
b64=lambda a:base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
FC=dict(o=foff,n=len(us),p=b64(np.round(q0[ix]/2.7*32767).astype('<i2')),d=b64(np.round(DL/.02*32767).clip(-32767,32767).astype('<i2')),k=list(emo.KEYS))
IB=[round(float(x),6) for m in inv for x in m.T.ravel()]
sk=[tr(0,.95,0),tr(0,1.05,0),tr(0,1.56,.01)]+[tr(0,.95,0)]*9+[tr(0,1.56,.01)]+[np.eye(4)]
IS=[round(float(x),6) for m in sk for x in np.linalg.inv(m).T.ravel()]
J=dict(sh=[float(S_J[1][0]),float(S_J[1][1]-1.05),float(S_J[1][2])],ua=float(np.linalg.norm(E_J[1]-S_J[1])),fa=float(np.linalg.norm(W_J[1]-E_J[1])),hx=HX,gr=GL[-1].tolist(),gl=GL[1].tolist(),yh=YH,r0=R0)
json.dump(dict(m=M,ib=IB,isk=IS,j=J,f=FC,eye=PL['eye']),open('w/bt.json','w'));print(J)
