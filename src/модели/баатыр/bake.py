exec(open('b2.py',encoding='utf8').read())
import time;T0=time.time()
IM={k:load(f) for k,f in(('F','w/F.png'),('B','w/B.png'),('L','w/L.png'),('R','w/R.png'),('P','ref.png'))}
def samp(im,x,y): # бикубика
    H,W=im.shape[:2];x=np.clip(x,2,W-4);y=np.clip(y,2,H-4);i=x.astype(int);j=y.astype(int);f=x-i;g=y-j
    w=lambda t:(-.5*t**3+t*t-.5*t,1.5*t**3-2.5*t*t+1,-1.5*t**3+2*t*t+.5*t,.5*t**3-.5*t*t);a=w(f);b=w(g);o=0
    for m in range(4):
        for n in range(4): o=o+im[j+m-1,i+n-1]*(a[n]*b[m])[...,None]
    return np.clip(o,0,1)
HEAD=('helm','brow','curtain','guard','tube')
M={}
for n,p in PARTS.items():
    mm=.6 if n in HEAD or n[:3]=='yok' else .95;d=dense(p['P'],mm);M[n]=(d,normal(d,p['flip']))
# глубины по видам
DZ={}
for k in VW:
    pr,ax=VW[k];ax=np.array(ax);s=3 if k=='P' else 1;H,W=IM[k].shape[0]//s+2,IM[k].shape[1]//s+2;z=np.full(H*W,-1e9);who=np.full(H*W,-1);sg=np.sign(ax.sum())
    for q,(n,(d,N)) in enumerate(M.items()):
        x,y=pr(d);i=np.round(x/s).astype(int).ravel();j=np.round(y/s).astype(int).ravel();o=(i>=0)&(j>=0)&(i<W)&(j<H);e=(d@ax).ravel()[o];ix=j[o]*W+i[o];np.maximum.at(z,ix,e)
    z=z.reshape(H,W);m=z.copy()
    m2=z.copy()
    for a in range(-6,7):
        for b in range(-6,7):
            q=np.roll(np.roll(z,a,0),b,1);m2=np.maximum(m2,q)
            if max(abs(a),abs(b))<3: m=np.maximum(m,q)
    DZ[k]=(m,s,m2)
def bgm(im):
    mx,mn=im.max(-1),im.min(-1);c=(mx-mn<.05)&(mx>.60);b=np.zeros_like(c);b[:, :3]=b[:,-3:]=c[:, :3].any();b&=c
    for _ in range(900):
        n=b.copy();n[1:]|=b[:-1];n[:-1]|=b[1:];n[:,1:]|=n[:,:-1];n[:,:-1]|=n[:,1:];n&=c
        if (n==b).all():break
        b=n
    for _ in range(2): n=b.copy();n[1:]|=b[:-1];n[:-1]|=b[1:];n[:,1:]|=b[:,:-1];n[:,:-1]|=b[:,1:];b=n
    return b
BG={k:bgm(IM[k]) for k in IM}
def blur(a,r):
    for ax in(0,1):
        q=min(r,a.shape[ax]-1);p=[(0,0)]*a.ndim;p[ax]=(q+1,q);c=np.cumsum(np.pad(a,p,'edge'),ax);n=a.shape[ax];a=(np.take(c,np.arange(2*q+1,2*q+1+n),ax)-np.take(c,np.arange(0,n),ax))/(2*q+1)
    return a
def fillrows(c,ok):
    h,w=ok.shape
    for j in range(h):
        g=np.flatnonzero(ok[j])
        if len(g)<6: continue
        bad=np.flatnonzero(~ok[j])
        if not len(bad):continue
        k=np.searchsorted(g,bad);l=g[np.clip(k-1,0,len(g)-1)];r=g[np.clip(k,0,len(g)-1)];dl=np.where(k>0,bad-l,1e9);dr=np.where(k<len(g),r-bad,1e9);L=min(len(g)-1,int(w*.18))+1
        def mir(e,d,s): d=np.minimum(d,1e6).astype(int)%(2*L);d=np.where(d>=L,2*L-1-d,d);t=np.clip(e+s*d,0,w-1);return c[j,g[np.clip(np.searchsorted(g,t),0,len(g)-1)]]
        a=mir(l,dl,-1);b=mir(r,dr,1);f=np.clip((dl-dr)/24+.5,0,1)[:,None];c[j,bad]=a*(1-f)+b*f
    gr=np.flatnonzero(ok.sum(1)>=6)
    if len(gr):
        for j in range(h):
            if ok[j].sum()<6:
                e=gr[np.argmin(abs(gr-j))];d=abs(j-e);e2=int(np.clip(e+(e-j if e!=j else 0),gr[0],gr[-1]));c[j]=c[gr[np.argmin(abs(gr-e2))]]
    return c
np.random.seed(1);SAVE={};ROUGH={}
for n,(d,N) in M.items():
    S=0;Wt=0;kd=PARTS[n]['kind'];cols={}
    for k in VW:
        pr,ax=VW[k];ax=np.array(ax)
        if k=='P' and not(n in HEAD or n[:5]=='yokeF' or n=='chest'):continue
        if k=='R' and n[-1]=='L' and n!='helm' or k=='L' and n[-1]=='R':continue
        if k in'LR' and (n in('chest','back','brow') ):continue
        x,y=pr(d);f=N@ax;m,s,m2=DZ[k];m=m2 if n[:4] in('slee','robe','flap','clot','cuir','wais') else m;H,W=IM[k].shape[:2];i=np.clip(np.round(x).astype(int),0,W-1);j=np.clip(np.round(y).astype(int),0,H-1)
        i2=np.clip(np.round(x/s).astype(int),0,m.shape[1]-1);j2=np.clip(np.round(y/s).astype(int),0,m.shape[0]-1)
        vis=(d@ax>=m[j2,i2]-4.5-3.2*np.sqrt(np.maximum(0,1-f*f))/np.maximum(f,.25))&(x>2)&(y>2)&(x<W-3)&(y<H-3)&~BG[k][j,i]
        box=lambda x0,x1,y0,y1:(x>x0)&(x<x1)&(y>y0)&(y<y1)
        if n[:4] in('flap','robe','wais','cuir'):
            if k=='L': vis&=~(box(362,455,625,750)|box(285,324,555,705))
            if k=='R': vis&=~(box(410,505,625,750)|box(542,580,555,705))
            if k=='F': vis&=~box(470,509,585,744)
            if k in'LR' and n[:4]=='flap': vis&=~box(390,480,590,660)
        cc=samp(IM[k],x,y)
        if kd=='cloth':
            red=(cc[...,0]>1.75*cc[...,1])&(cc[...,0]<.62)&(cc[...,1]<.24);hem=(cc.max(-1)<.34)&(d[...,1]>912)&(n=='robe');vis&=(red|hem)
        if n[:4] in('boot','foot'): vis&=(cc[...,0]>1.35*cc[...,2])&(d[...,1]>(974 if n[:4]=='boot' else 0))
        if n=='curtain': vis&=~((cc[...,0]>1.3*cc[...,2])&(d[...,1]<211)&(d[...,2]>0))
        if n=='belt': vis&=cc[...,0]>1.3*cc[...,2]
        w=np.clip((f-.30)/.7,0,1)**(9 if n[:3]=='pad' else 4)*vis
        if k=='P': w=w*40*np.clip((W-16-x)/40,0,1)*np.clip((x-16)/40,0,1)*np.clip((H-12-y)/40,0,1)
        if not (w>0).any():continue
        if kd!='cloth' or k=='F': w=np.where(w>0,blur(w.astype(float),3),0)
        cols[k]=(samp(IM[k],x,y),w)
    if 'P' in cols and 'F' in cols: # портрет к тону вида спереди
        a,wa=cols['P'];b,wb=cols['F'];o=(wa>.05)&(wb>.002)
        if o.sum()>500: cols['P']=(np.clip(a*np.clip(b[o].mean(0)/a[o].mean(0),.7,1.4),0,1),wa)
    if n[:3]=='pad' and 'L' in cols: # ряды пластин бокового вида подгоняются к рядам спереди и сзади
        cl,wl=cols['L'];h_,w_=wl.shape;gl=cl.mean(-1);gl=gl-blur(gl,25);res=[]
        for k in('F','B'):
            g2,w2=cols[k];g2=g2.mean(-1);g2=g2-blur(g2,25);ov=(wl>1e-4)&(w2>1e-4);cn=ov.sum(0);us=np.flatnonzero(cn>h_*.25)
            if not len(us): print('нет шва',k);continue
            uc=int(np.average(us,weights=(np.minimum(wl,w2)*ov).sum(0)[us]+1e-9));band=slice(max(0,uc-22),uc+23);pa=blur(np.where(ov,g2,0)[:,band].mean(1,keepdims=True),2)[:,0];pb=blur(gl[:,band].mean(1,keepdims=True),2)[:,0]
            R=range(-44,45,2);cost=[];ctr=np.arange(0,h_,12)
            for c0 in ctr:
                ii=np.arange(max(0,c0-60),min(h_,c0+61));cost.append([-(pa[ii]*pb[np.clip(ii+d_,0,h_-1)]).sum()/(np.sqrt((pa[ii]**2).sum()*(pb[np.clip(ii+d_,0,h_-1)]**2).sum())+1e-6)+abs(d_)*.002 for d_ in R])
            cost=np.array(cost);A=cost.copy();bk=np.zeros(A.shape,int);RR=np.array(list(R));pen=.03*abs(RR[:,None]-RR[None,:])/2
            for q in range(1,len(A)): t_=A[q-1][None,:]+pen;bk[q]=t_.argmin(1);A[q]+=t_.min(1)
            j_=A[-1].argmin();pth=[j_]
            for q in range(len(A)-1,0,-1): j_=bk[q][j_];pth.append(j_)
            dv=np.interp(np.arange(h_),ctr,RR[pth[::-1]]);res.append((uc,dv));print(n,k,'шов',uc,'сдвиг',dv[::120].round())
        if res:
            res.sort(key=lambda q:q[0]);U_=np.arange(w_);f_=np.clip((U_-res[0][0])/max(1,res[-1][0]-res[0][0]),0,1);DV=res[0][1][:,None]*(1-f_)+res[-1][1][:,None]*f_;jj=np.clip(np.arange(h_)[:,None]+DV,0,h_-1).round().astype(int);cols['L']=(cl[jj,U_[None]],wl[jj,U_[None]])
    for c,w in cols.values(): S=S+c*w[...,None];Wt=Wt+w
    if not cols: print('нет вида',n);SAVE[n]=np.full(d.shape,.3);continue
    ok=Wt>4e-4;c=np.where(ok[...,None],S/np.maximum(Wt,1e-9)[...,None],0);cov=ok.mean();c=fillrows(c,ok)
    if kd=='cloth' or n[:4]=='boot':
        b0=blur(c,9);far=blur((~ok).astype(float),9)[...,None];c=c*(1-far*.75)+b0*far*.75
    # материал: с эскиза берётся рисунок, свет и тени убираются
    h_,w_=c.shape[:2];rs=np.random.default_rng(sum(map(ord,n[:4])))
    def fld(r,s=1.): z=blur(blur(rs.normal(size=(h_,w_)),r),r);return z/max(z.std(),1e-6)*s
    l=c.mean(-1);R_=12 if kd=='steel' else 22;nb=l/np.maximum(blur(blur(l,R_),R_),.03);fine=l-blur(l,2);n1,n2,n3=fld(28),fld(7),rs.normal(size=(h_,w_))
    sat=(c.max(-1)-c.min(-1))/np.maximum(c.max(-1),.02);le=np.clip((sat-.30)/.14,0,1) if kd in('lam','steel') else np.ones((h_,w_))
    nb2=np.clip(nb+1.1*fine/np.maximum(blur(l,8),.05),.25,1.55)
    wear=np.clip((nb2-1.12)/.35,0,1);cav=np.clip((.80-nb2)/.42,0,1);gr=np.clip(.35+.30*n1+.16*n2,0,1)
    st=(.47+.10*(nb2-1)+.16*wear-.05*gr)[...,None]*np.array([1.0,.985,.95]);ru=np.array([.27,.185,.125])*(.85+.25*np.clip(n2,-1,1))[...,None];k=np.clip(cav*.85+np.clip(gr-.72,0,1)*.9,0,.92)[...,None];st=st*(1-k)+ru*k;st*=(1+.03*n3)[...,None];rst=.40+.26*cav-.13*wear+.10*gr+.03*n2
    lh=np.array([.335,.175,.130])*(np.clip(.62+.38*nb2,.35,1.25)*(1+.07*n1+.05*n2))[...,None];rlh=.58-.10*wear+.12*cav
    if kd=='cloth':
        d_=np.clip(nb,.55,1.35)**.30 if n=='robe' else np.ones((h_,w_));c=np.array([.43,.085,.125])*(d_*(1+.05*n1+.035*n2+.03*n3))[...,None];du=np.clip((gr-.55)*.5,0,.25)[...,None];c=c*(1-du)+np.array([.33,.20,.17])*du;ro=np.full((h_,w_),.93)
        if n=='robe': e=int(h_*.960);c[e:]=np.array([.12,.118,.115])*(1+.06*n2[e:])[...,None]
    elif kd=='leather':
        bt=n[:4] in('boot','foot');c=lh*(np.array([1.06,.92,.80]) if bt else 1);ro=rlh-(.08 if bt else 0)
        if n=='tail': e=int(h_*.87);c[e:]=(np.array([.50,.47,.41])*np.clip(nb2[e:],.5,1.3)[...,None]);ro=ro*1.;ro[e:]=.38
    else:
        red_=le*np.clip((c[...,0]/np.maximum(c[...,1],.02)-2.2)/.6,0,1) if kd=='steel' else 0*le;q=le[...,None];lh2=lh*(1-red_[...,None])+np.array([.38,.08,.115])*red_[...,None];c=st*(1-q)+lh2*q;ro=rst*(1-le)+rlh*le
    c=np.clip(c,0,1);ROUGH[n]=np.clip(ro,.18,.97)
    SAVE[n]=c;print(n,c.shape[:2],'видно %.0f%%'%(cov*100))
os.makedirs('w/t',exist_ok=True)
def png(fn,c,al=None):
    H,W=c.shape[:2];i=bpy.data.images.new('x',W,H,alpha=True);i.colorspace_settings.name='Non-Color';a=np.ones((H,W,4),'f4');a[...,:3]=c[::-1]
    if al is not None:a[...,3]=al[::-1]
    i.alpha_mode='CHANNEL_PACKED';i.pixels.foreach_set(a.ravel());i.filepath_raw=D+fn;i.file_format='PNG';i.save();bpy.data.images.remove(i)
for n in list(SAVE): # правая сторона зеркалит левую, полы берём без конца пояса
    if n[-1]=='R' and n[:-1]+'L' in SAVE:
        if n[:4]=='flap': ROUGH[n[:-1]+'L']=ROUGH[n]
        else: ROUGH[n]=ROUGH[n[:-1]+'L']
        if n[:4]=='flap': SAVE[n[:-1]+'L']=SAVE[n]
        else: SAVE[n]=SAVE[n[:-1]+'L']
for n,c in SAVE.items(): png('w/t/'+n+'.png',c,ROUGH.get(n))
# перо: цвет с эскиза, бородки тонкие
h,w=1400,360;v,u=np.meshgrid(np.linspace(0,1,h),np.linspace(-1,1,w),indexing='ij');y=18+v*100
FT=[(18,-2.5,.5),(22,-2.5,5),(30,-1.5,9),(42,1.5,11.5),(60,3.5,12),(78,3.5,10.5),(92,2,9),(103,0,8),(108,0,1),(118,0,1)]
q=np.stack([I(y,FT,1)+u*I(y,FT,2),y],-1);c=samp(IM['F'],CX+q[...,0]*.86,y);c=c*.0+np.where((y<104)[...,None],c,.72);lo=c.copy()
st=np.random.default_rng(5);t=v*h+abs(u)*95;n1=st.random(4000);bar=n1[(t*1.0).astype(int)%4000];bar2=n1[(t/5).astype(int)%4000]
dn=np.clip((y-84)/14,0,1);c=c*(.72+.42*bar+.16*bar2)[...,None];sh=abs(u)*I(y,FT,2)<.75;c=np.where(sh[...,None],np.array([.80,.75,.66]),c)
ed=1-.10*bar2-.05*bar-dn*.55*n1[(t/2.5+np.where(u>0,977,0)).astype(int)%4000];al=((abs(u)<ed)&~((bar2>.95)&(abs(u)>.45)))|sh;al&=(y<106)|sh;png('w/t/feather.png',np.clip(c,0,1),al.astype(float));print('время',time.time()-T0)
