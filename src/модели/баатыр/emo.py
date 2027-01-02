# Мимика: смещения вершин лица. Ключи: brow (сдвинуты вниз) inner (внутр. края вверх) up (брови вверх) blink squint sneer wide gx gy
import numpy as np
KEYS=('brow','inner','up','blink','squint','sneer','wide')
ST=dict(calm=dict(brow=.25),rage=dict(brow=1,squint=.55,sneer=.9,blink=.2),pain=dict(brow=.75,inner=.8,blink=.72,squint=1,sneer=.8),effort=dict(brow=1,squint=1,sneer=1,blink=.3),tired=dict(inner=.9,blink=.48,brow=.1,gy=-.18),blink=dict(brow=.25,blink=1),alert=dict(up=1,wide=1,gx=.35))
EX,EYY,HW=.0355,1.7198,.0160
g=lambda a,c,s:np.exp(-((a-c)/s)**2)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def morphs(p,src):
    x,y,z=p.T;ax=np.abs(x);sg=np.sign(x);o={};k=(src!=1).astype(float);sk=(src==0).astype(float)
    def D(dx,dy,dz,w=None): w=k if w is None else w;return np.stack([dx*w*np.ones_like(x),dy*w*np.ones_like(x),dz*w*np.ones_like(x)],1)
    lid=sm(1.7235,1.731,y) # брови не тянут веко
    b=g(ax,.016,.016)*g(y,1.737,.011)*lid;b2=g(ax,.038,.018)*g(y,1.739,.010)*lid
    o['brow']=D(-sg*.0030*b,-.0068*b-.0030*b2,.0026*b)
    o['inner']=D(-sg*.0012*b,.0062*b-.0016*b2,.0008*b)
    o['up']=D(0,.0055*b+.0070*b2,0)
    dx=(ax-EX)/HW;ap=np.sqrt(np.clip(1-dx**2,0,1));top=EYY+.0042*ap;bot=EYY-.0040*ap;near=1-sm(.95,1.25,np.abs(dx))
    fall=(1-sm(0,.0095,y-top))*sm(-.0006,.0012,y-EYY)*near;zf=.0
    o['blink']=D(0,-(top-bot)*.97*fall,.0011*fall*ap)
    lo=sm(-.010,0,y-bot)*(1-sm(-.0012,.0004,y-EYY))*near;ch=g(ax,.037,.020)*g(y,1.700,.011)
    o['squint']=D(0,.0021*lo*ap+.0030*ch,.0022*ch)
    nw=g(ax,.0155,.0085)*g(y,1.680,.010);br=g(ax,.006,.009)*g(y,1.714,.012)
    o['sneer']=D(sg*.0020*nw,.0030*nw+.0016*br,.0010*br,sk)
    o['wide']=D(0,.0016*fall*ap-.0008*lo*ap,0)
    return o
def apply(p,src,e):
    o=morphs(p,src);q=p.copy()
    for k in KEYS:
        if e.get(k): q+=o[k]*e[k]
    for s in(-1,1): # взгляд
        m=(src==1)&(p[:,0]*s>0);c=np.array([s*EX,EYY,p[m][:,2].max()-.0185]);a,b=e.get('gx',0),-e.get('gy',0);R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])@np.array([[1,0,0],[0,np.cos(b),-np.sin(b)],[0,np.sin(b),np.cos(b)]]);q[m]=(p[m]-c)@R.T+c
    return q
def normals(p,q,n,f,src):
    def N(P):
        key={};ix=np.array([key.setdefault((tuple((v*1e5).round().astype(int)),s),len(key)) for v,s in zip(p,src)]);A=np.zeros((len(key),3));fn=np.cross(P[f[:,1]]-P[f[:,0]],P[f[:,2]]-P[f[:,0]]);[np.add.at(A,ix[f[:,k]],fn) for k in range(3)];A=A[ix];return A/np.maximum(np.linalg.norm(A,axis=1,keepdims=True),1e-12)
    r=n+(N(q)-N(p));r/=np.maximum(np.linalg.norm(r,axis=1,keepdims=True),1e-9);r[src==2]=n[src==2];return r
