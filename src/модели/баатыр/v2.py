# рендер v2
BIG=1
exec(open('b2.py',encoding='utf8').read())
from mathutils import Vector
import emo
mode=sys.argv[sys.argv.index('--')+1]
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def W(P): P=np.asarray(P,float);return np.stack([P[...,0]*K,-P[...,2]*K,(Y0-P[...,1])*K],-1)
def mat(n,fn,rough,metal,gain=1,bump=.35,alpha=False,pores=False):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;L=t.links;b=t.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    i=t.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(D+fn,check_existing=True);i.interpolation='Cubic';o=i.outputs[0]
    g=t.nodes.new('ShaderNodeVectorMath');g.operation='SCALE';g.inputs['Scale'].default_value=gain;L.new(o,g.inputs[0]);L.new(g.outputs[0],b.inputs['Base Color'])
    bp=t.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.0022;L.new(o,bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
    if fn.startswith('w/t/') and not alpha and n!='eye':
        i.image.alpha_mode='CHANNEL_PACKED';L.new(i.outputs[1],b.inputs['Roughness']);kd_=PARTS[n]['kind'];tc=t.nodes.new('ShaderNodeTexCoord');b2=t.nodes.new('ShaderNodeBump');L.new(bp.outputs[0],b2.inputs['Normal']);L.new(b2.outputs[0],b.inputs['Normal'])
        if kd_=='cloth':
            wv=t.nodes.new('ShaderNodeTexImage');wv.image=weave();mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(i.image.size[0]*.95/13,i.image.size[1]*.95/13,1);L.new(tc.outputs['UV'],mp.inputs[0]);L.new(mp.outputs[0],wv.inputs[0]);L.new(wv.outputs[0],b2.inputs['Height']);b2.inputs['Strength'].default_value=.55;b2.inputs['Distance'].default_value=.0009;b.inputs['Sheen Weight'].default_value=.25;b.inputs['Sheen Roughness'].default_value=.5;b.inputs['Sheen Tint'].default_value=(.8,.35,.35,1)
        else:
            nz=t.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=420 if kd_=='leather' else 260;nz.inputs['Detail'].default_value=6;L.new(tc.outputs['Object'],nz.inputs[0]);L.new(nz.outputs[0],b2.inputs['Height']);b2.inputs['Strength'].default_value=.30 if kd_=='leather' else .16;b2.inputs['Distance'].default_value=.0009
    if metal: # кожа и шнуры на броне не металл
        h=t.nodes.new('ShaderNodeSeparateColor');h.mode='HSV';L.new(o,h.inputs[0]);r=t.nodes.new('ShaderNodeMapRange');r.inputs[1].default_value=.42;r.inputs[2].default_value=.60;r.inputs[3].default_value=metal;r.inputs[4].default_value=0;L.new(h.outputs[1],r.inputs[0]);L.new(r.outputs[0],b.inputs['Metallic'])
    if alpha: L.new(i.outputs[1],b.inputs['Alpha'])
    if pores:
        nz=t.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=900;nz.inputs['Detail'].default_value=4;tc=t.nodes.new('ShaderNodeTexCoord');L.new(tc.outputs['Object'],nz.inputs[0]);b2=t.nodes.new('ShaderNodeBump');b2.inputs['Strength'].default_value=.35;b2.inputs['Distance'].default_value=.0007;L.new(nz.outputs[0],b2.inputs['Height']);L.new(bp.outputs[0],b2.inputs['Normal']);L.new(b2.outputs[0],b.inputs['Normal']);b.inputs['Subsurface Weight'].default_value=.06;b.inputs['Subsurface Radius'].default_value=(.004,.0015,.001)
    return m
def weave():
    if 'weave' in bpy.data.images: return bpy.data.images['weave']
    N_=256;X,Y=np.meshgrid(np.arange(N_),np.arange(N_));T_=16;a=(X//T_+Y//T_)%2;h=np.where(a>0,np.sin((X%T_+.5)/T_*pi)*(.75+.25*np.cos(Y/T_*2*pi)),np.sin((Y%T_+.5)/T_*pi)*(.75+.25*np.cos(X/T_*2*pi)));h=h*(.9+.1*np.random.default_rng(2).random((N_,N_)));im=bpy.data.images.new('weave',N_,N_);im.colorspace_settings.name='Non-Color';q=np.ones((N_,N_,4),'f4');q[...,:3]=h[...,None];im.pixels.foreach_set(q.ravel());im.pack();return im
def obj(n,V,F,UV,m,N=None,mi=None):
    me=bpy.data.meshes.new(n);me.from_pydata(V.tolist(),[],F.tolist() if hasattr(F,'tolist') else F);u=me.uv_layers.new();ix=np.empty(len(me.loops),int);me.loops.foreach_get('vertex_index',ix);q=UV[ix].copy();q[:,1]=1-q[:,1];u.data.foreach_set('uv',q.ravel().astype('f4'))
    for x in (m if isinstance(m,list) else [m]): me.materials.append(x)
    if mi is not None: me.polygons.foreach_set('material_index',np.array(mi,'i4'))
    me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
    if N is not None: me.normals_split_custom_set_from_vertices(N.tolist())
    o=bpy.data.objects.new(n,me);S.collection.objects.link(o);return o
KD=dict(lam=(.45,1,1.25,.8),steel=(.36,1,1.3,.45),leather=(.6,0,1.1,.5),cloth=(.92,0,1.15,.8))
def quads(h,w,flip): j,i=np.meshgrid(np.arange(h-1),np.arange(w-1),indexing='ij');a=(j*w+i).ravel();q=np.stack([a,a+w,a+w+1,a+1],1);return q[:,::-1] if flip else q
def grid(n,P,fl,m,t=0,rim=''):
    h,w=P.shape[:2];N=normal(P,fl);U,V=np.meshgrid(np.linspace(0,1,w),np.linspace(0,1,h));o=obj(n,W(P).reshape(-1,3),quads(h,w,not fl),np.stack([U,V],-1).reshape(-1,2).astype('f8'),m)
    if rim: # тонкая кромка: край заворачивается внутрь
        for e in rim:
            E,NE,uE=[{'l':q[:,0],'r':q[:,-1],'t':q[0],'b':q[-1]}[e] for q in(P,N,np.stack([U,V],-1))];R=np.stack([E,E-NE*t]);obj(n+'_'+e,W(R).reshape(-1,3),quads(2,E.shape[0],False),np.concatenate([uE,uE]),m)
    return o
for n,p in PARTS.items():
    r,me_,g,b=KD[p['kind']];m=mat(n,'w/t/'+n+'.png',r,me_,g,b);grid(n,p['P'],p['flip'],m,2.0 if p['kind']!='cloth' else 1.2,p['rim'])
# перо
v,u=np.meshgrid(np.linspace(0,1,30),np.linspace(-1,1,9),indexing='ij');y=18+v*100;FT=[(18,-2.5,.5),(22,-2.5,5),(30,-1.5,9),(42,1.5,11.5),(60,3.5,12),(78,3.5,10.5),(92,2,9),(103,0,8),(108,0,1),(118,0,1)]
zc=np.interp(y,[18,40,70,118],[-27,-19,-8,0]);grid('feather',np.stack([I(y,FT,1)+u*I(y,FT,2)*.9,y,zc+4*u*u+5*u],-1),False,mat('feather','w/t/feather.png',.75,0,1.0,.2,alpha=True))
# кисти и лицо из прежней сборки
dt=[('p','<f4',3),('n','<f4',3),('u','<f4',2),('c','<f4',3),('m','<f4'),('b','u1',4),('w','u1',4)]
def rd(n): return np.fromfile(D+'out/'+n+'.vb',dt),np.fromfile(D+'out/'+n+'.ib','<u4').reshape(-1,3).astype(int)
def hands():
    pts=[];TIPS=[] # (x,y,z,r) левая кисть по эскизу
    def tube(A,B,ra,rb,n=14):
        for t in np.linspace(0,1,n): pts.append((*(np.array(A,float)*(1-t)+np.array(B,float)*t),ra+(rb-ra)*t))
    for z in(-2,8,18,28): tube((280,645,z*.75+2),(287,664,z+2),15.5,16.5)
    Z=[41,25.5,10,-5];Lg=[.95,1.05,1.0,.80];R_=[8.3,8.6,8.3,7.3]
    for z,l,r in zip(Z,Lg,R_):
        b=np.array([298,688,z]);tube((288,656,z*.8+6),b,15,10.5);j1=b+np.array([1,18,0])*l;j2=j1+np.array([-7,13,-1])*l;j3=j2+np.array([-11,8,-1])*l;tube(b,j1,10,r);tube(j1,j2,r,r*.93);tube(j2,j3,r*.93,r*.76);pts.append((b[0]+2.6,b[1],b[2],10.4));pts.append((j1[0]+.9,j1[1],j1[2],r+.15));tube((291,660,z*.6+8),b+np.array([5,-2,0]),11.5,8.5);TIPS.append((j3,r*.76))
    tube((281,650,34),(266,664,50),15,11.5);tube((266,664,50),(252,676,57),10.5,9);tube((252,676,57),(244,688,57),9,7.4)
    bm=__import__('bmesh').new()
    for x,y,z,r in pts: __import__('bmesh').ops.create_uvsphere(bm,u_segments=14,v_segments=9,radius=r*K,matrix=__import__('mathutils').Matrix.Translation(W([x,y,z]).tolist()))
    me=bpy.data.meshes.new('h');bm.to_mesh(me);o=bpy.data.objects.new('h',me);S.collection.objects.link(o);bpy.context.view_layer.objects.active=o
    m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=.0021;m.use_smooth_shade=True;m=o.modifiers.new('s','SMOOTH');m.iterations=7;m.factor=.5
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();V=np.array([x.co[:] for x in e.vertices]);N=np.array([x.normal[:] for x in e.vertices]);F=[tuple(p.vertices) for p in e.polygons];bpy.data.objects.remove(o)
    P=np.stack([V[:,0]/K,Y0-V[:,2]/K,-V[:,1]/K],1);n=np.stack([N[:,0],N[:,2],-N[:,1]],1) # n: x,вверх,z
    S_=0;Wt=0
    for k,fn in(('F','w/F.png'),('L','w/L.png'),('B','w/B.png')):
        im=load(fn);pr,ax=VW[k];x,y=pr(P);f=n@np.array(ax);H,Wd=im.shape[:2];i=np.clip(x.round().astype(int),0,Wd-1);j=np.clip(y.round().astype(int),0,H-1);c=im[j,i];sk=(c[:,0]>1.25*c[:,2])&(c[:,0]>.30)&(c[:,1]>.45*c[:,0]);w=np.clip((f-.15)/.85,0,1)**3*sk;S_=S_+c*w[:,None];Wt=Wt+w
    ok=Wt>.01;C=np.where(ok[:,None],S_/np.maximum(Wt,1e-6)[:,None],0);E=np.array([q for f_ in F for q in zip(f_,f_[1:]+f_[:1])])
    for _ in range(60): # закрасить невидимое соседями
        A=np.zeros_like(C);B=np.zeros(len(C));g=ok[E[:,0]];np.add.at(A,E[g,1],C[E[g,0]]);np.add.at(B,E[g,1],1);nw=~ok&(B>0);C[nw]=A[nw]/B[nw,None];ok=ok|nw
    for _ in range(2): A=C.copy();B=np.ones(len(C));np.add.at(A,E[:,1],C[E[:,0]]);np.add.at(B,E[:,1],1);C=A/B[:,None]
    m=bpy.data.materials.new('hand');m.use_nodes=True;t=m.node_tree;bs=t.nodes['Principled BSDF'];bs.inputs['Roughness'].default_value=.5;bs.inputs['Subsurface Weight'].default_value=.06;vc=t.nodes.new('ShaderNodeVertexColor');vc.layer_name='c';t.links.new(vc.outputs[0],bs.inputs['Base Color']);bp=t.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.3;bp.inputs['Distance'].default_value=.002;t.links.new(vc.outputs[0],bp.inputs['Height']);t.links.new(bp.outputs[0],bs.inputs['Normal'])
    tc=t.nodes.new('ShaderNodeTexCoord');last=bp
    for sc_,st_,ds in((75,.35,.0018),(260,.45,.0009),(900,.35,.0004)):
        nz=t.nodes.new('ShaderNodeTexNoise' if sc_!=260 else 'ShaderNodeTexVoronoi');nz.inputs['Scale'].default_value=sc_;t.links.new(tc.outputs['Object'],nz.inputs[0]);b3=t.nodes.new('ShaderNodeBump');b3.inputs['Strength'].default_value=st_;b3.inputs['Distance'].default_value=ds;t.links.new(nz.outputs[0],b3.inputs['Height']);t.links.new(last.outputs[0],b3.inputs['Normal']);last=b3
    t.links.new(last.outputs[0],bs.inputs['Normal'])
    g=np.random.default_rng(6);Lm=C.mean(1);md=np.median(Lm);d_=np.clip(Lm/md,.72,1.22)**.12;base=np.array([.67,.455,.37]);kn=np.zeros(len(P))
    for z in Z: kn=np.maximum(kn,np.exp(-(((P[:,0]-306)/8)**2+((P[:,1]-690)/9)**2+((P[:,2]-z)/8)**2)))
    tip=np.clip((P[:,1]-716)/12,0,1);rd=np.clip(.6*kn+.45*tip,0,1)[:,None];C=base*d_[:,None];C=C*(1-rd*.35)+np.array([.70,.36,.29])*rd*.35;C=np.clip(C,0,1)**2.2
    o0=W([281,646,9]);V=(V-o0)*1.36+W([287,645,9])
    for s in(1,-1):
        me=bpy.data.meshes.new('hand');me.from_pydata((V*[s,1,1]).tolist(),[],F if s>0 else [f[::-1] for f in F]);at=me.color_attributes.new('c','FLOAT_COLOR','POINT');q=np.ones((len(C),4),'f4');q[:,:3]=C;at.data.foreach_set('color',q.ravel());me.materials.append(m);me.polygons.foreach_set('use_smooth',np.ones(len(F),bool));o=bpy.data.objects.new('hand'+str(s),me);S.collection.objects.link(o)
    nm=bpy.data.materials.new('nail');nm.use_nodes=True;nb_=nm.node_tree.nodes['Principled BSDF'];nb_.inputs['Base Color'].default_value=(.50,.27,.20,1);nb_.inputs['Roughness'].default_value=.32
    from mathutils import Matrix
    bpy.ops.mesh.primitive_torus_add(major_segments=48,minor_segments=10,major_radius=1,minor_radius=.13,location=W([37,566,float(ringx(TOR,np.array(37.),np.array(566.),1)[2])+9]).tolist(),rotation=(pi/2,0,.12));rg=bpy.context.object;rg.scale=(12*K,18*K,14*K);rg.data.polygons.foreach_set('use_smooth',np.ones(len(rg.data.polygons),bool));mr_=bpy.data.materials.new('ring');mr_.use_nodes=True;br=mr_.node_tree.nodes['Principled BSDF'];br.inputs['Base Color'].default_value=(.30,.28,.24,1);br.inputs['Metallic'].default_value=1;br.inputs['Roughness'].default_value=.34;rg.data.materials.append(mr_)
    for s in(1,-1):
        for (x,y,z),nx,r in [((b0[0]+r0*.62,b0[1]+1.5,b0[2]),(.80,.60,0),r0) for b0,r0 in TIPS]:
            c_=(Vector((x*K,-z*K,(Y0-y)*K))-Vector(o0))*1.36+Vector(W([287,645,9]));c_.x*=s;dn=Vector((nx[0]*s,0,-nx[1])).normalized();q_=dn.to_track_quat('Z','X');me=bpy.data.meshes.new('nail');bm=__import__('bmesh').new();__import__('bmesh').ops.create_uvsphere(bm,u_segments=16,v_segments=10,radius=1);bm.to_mesh(me);me.materials.append(nm);me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool));o=bpy.data.objects.new('nail',me);S.collection.objects.link(o);o.matrix_world=Matrix.Translation(c_)@q_.to_matrix().to_4x4()@Matrix.Diagonal((.0085,.0072,.0024,1))
    print('кисть вершин',len(V))
hands()
def face(ex):
    fa,ff=rd('baF');src=np.load(D+'out/src.npy');p0=fa['p'].astype(float);p1=emo.apply(p0,src,ex);n1=emo.normals(p0,p1,fa['n'].astype(float),ff,src);z=p1[:,2];zm=p0[:,2][(src==0)].max()
    uv_=fa['u'].astype(float);ey=src==1;sx=np.sign(p0[:,0]);dx=np.clip(p0[:,0]-sx*.0357,-.0125,.0125);yt=.0030*np.sqrt(1-(dx/.0165)**2);dy=np.clip(p0[:,1]-1.7203,-yt*1.1,yt*.85);uv_[ey]=np.stack([.5+(sx*.0357+dx)/.30,.5-(1.7203+dy-1.70)/.30],1)[ey]
    P=np.stack([p1[:,0]*1.05/K,215-(p1[:,1]-1.72)/K,68+(z-zm)/K],1);rr=np.hypot(P[:,0]/58,P[:,2]/60);k=np.clip((212-P[:,1])/8,0,1)*(src==0)*np.maximum(0,1-1/np.maximum(rr,1e-6));P[:,0]*=1-k;P[:,2]*=1-k;ax_=abs(P[:,0]);P[:,0]=np.where((src==0)&(ax_>38),np.sign(P[:,0])*(38+(ax_-38)*.5),P[:,0]);keep=~((P[ff][:,:,2].max(1)<12)|(P[ff][:,:,1].max(1)<188)|((abs(P[ff][:,:,0]).max(1)>43.5)&(P[ff][:,:,1].min(1)<212)));ff=ff[keep&(np.array(src)[ff[:,0]]==0)]
    for o_ in [o for o in bpy.data.objects if o.name.startswith('eye')]: bpy.data.objects.remove(o_)
    for s in(-1,1): # глаз: сфера с радужкой портрета
        zc=p0[ey&(p0[:,0]*s>0)][:,2].max()-.0185;b_,a_=np.meshgrid(np.linspace(-1.25,1.25,41),np.linspace(1.25,-1.25,41));R_=.0179;q=np.stack([1.13*R_*np.sin(b_)*np.cos(a_),R_*np.sin(a_),R_*np.cos(b_)*np.cos(a_)],-1);c_=np.array([s*.0357,1.7203,zc]);ddx=np.clip(q[...,0],-.0125,.0125);yy_=.0030*np.sqrt(1-(ddx/.0165)**2);ddy=np.clip(q[...,1],-yy_*1.1,yy_*.85);g1,g2=ex.get('gx',0),ex.get('gy',0);U_=np.stack([.5+(q[...,0]-R_*np.sin(g1)*1.1)/.06,.5-(q[...,1]-R_*np.sin(g2)*1.1)/.06],-1)
        r=q+c_
        E_=np.stack([r[...,0]*1.05/K,215-(r[...,1]-1.72)/K,68+(r[...,2]-zm)/K],-1);obj('eye%d'%s,W(E_).reshape(-1,3),quads(41,41,False),U_.reshape(-1,2),EM)
    N=np.stack([n1[:,0],-n1[:,2],n1[:,1]],1);mi=np.array(src)[ff[:,0]];return obj('face',W(P),ff,uv_,[FM,EM,LM_],N,mi)
def eyetex():
    n=1024;X,Y=np.meshgrid((np.arange(n)+.5)/n-.5,.5-(np.arange(n)+.5)/n);X=X*.06;Y=Y*.06;r=np.hypot(X,Y);t=np.arctan2(Y,X);g=np.random.default_rng(4);f=g.random(720);f2=g.random(160)
    sc=np.array([.66,.58,.52])*np.ones((n,n,1));e=np.clip((abs(X)-.007)/.009,0,1)[...,None];sc=sc*(1-e*.45)+np.array([.50,.22,.18])*e*.45
    ve=np.zeros((n,n))
    for k in range(26): a=g.random()*6.28;ve+=np.exp(-((t-a+.25*np.sin(r*900+k))*r/.00010)**2)*np.clip((r-.0078)/.004,0,1)*.35*((np.cos(t-a)>0))
    sc=sc*(1-np.clip(ve,0,.5)[...,None]*np.array([.2,.75,.8]))
    R=.0061;ir=(.55*f[((t+pi)/6.2832*719).astype(int)]+.45*f2[((t+pi)/6.2832*159).astype(int)]);q=np.clip(r/R,0,1);ic=np.array([.20,.10,.045])*(.55+.75*ir*np.clip(1.25-q,0,1)+.35*(1-abs(q-.55)*1.6).clip(0))[...,None];ic*=np.clip((1.02-q)/.20,.25,1)[...,None]
    k=np.clip((R-r)/.0005+.5,0,1)[...,None];c=sc*(1-k)+ic*k;p=np.clip((.0023-r)/.0003+.5,0,1)[...,None];c=c*(1-p)+.012*p
    c*=np.clip(1-(Y-.0002)/.0062,.42,1)[...,None];h=np.exp(-(((X+.0021)/.0009)**2+((Y-.0019)/.0010)**2))[...,None];c=c+h*.75;png_('w/t/eye.png',np.clip(c,0,1))
def png_(fn,c):
    H,Wd=c.shape[:2];i=bpy.data.images.new('x',Wd,H);i.colorspace_settings.name='Non-Color';a=np.ones((H,Wd,4),'f4');a[...,:3]=c[::-1];i.pixels.foreach_set(a.ravel());i.filepath_raw=D+fn;i.file_format='PNG';i.save();bpy.data.images.remove(i)
eyetex()
FM=mat('skin','out/face.png',.46,0,1.0,.35,pores=True);EM=mat('eye','w/t/eye.png',.22,0,1.0,0);EM.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.25;LM_=EM
face(dict(brow=1.4,squint=.55,sneer=1.3,blink=.06) if mode!='emo' else emo.ST['calm'])
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;t=w.node_tree;bg=t.nodes['Background'];tc=t.nodes.new('ShaderNodeTexCoord');sp=t.nodes.new('ShaderNodeSeparateXYZ');t.links.new(tc.outputs['Generated'],sp.inputs[0]);cr=t.nodes.new('ShaderNodeValToRGB');mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=-1;t.links.new(sp.outputs[2],mr.inputs[0]);t.links.new(mr.outputs[0],cr.inputs[0]);e=cr.color_ramp.elements;e[0].color=(.05,.045,.04,1);e[1].color=(.42,.50,.62,1)
for p_,c_ in((.44,(.10,.09,.075,1)),(.50,(.62,.60,.56,1)),(.60,(.70,.74,.80,1))): q=e.new(p_);q.color=c_
t.links.new(cr.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.75;b2=t.nodes.new('ShaderNodeBackground');b2.inputs[0].default_value=(.33,.33,.33,1);lp=t.nodes.new('ShaderNodeLightPath');mx=t.nodes.new('ShaderNodeMixShader');t.links.new(lp.outputs[0],mx.inputs[0]);t.links.new(bg.outputs[0],mx.inputs[1]);t.links.new(b2.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],t.nodes['World Output'].inputs[0])
def light(loc,e,size):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=size;o=bpy.data.objects.new('l',l);o.location=loc;S.collection.objects.link(o);o.rotation_euler=(Vector((0,0,1.2))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
light((-2.2,-3.2,3.8),170,1.1);light((3,-2.5,2.2),35,1.5);light((.5,3.5,3.6),150,1.2)
c=bpy.data.cameras.new('c');c.type='ORTHO';co=bpy.data.objects.new('c',c);S.collection.objects.link(co);S.camera=co
S.render.engine='CYCLES';S.cycles.samples=96 if mode=='hi' else 64;S.cycles.use_denoising=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35;S.cycles.denoising_prefilter='ACCURATE'
pr=bpy.context.preferences.addons['cycles'].preferences;pr.compute_device_type='OPTIX';pr.get_devices()
for d in pr.devices:d.use=True
S.cycles.device='GPU'
def shot(fn,ang,z,sc,w_,h_,el=0):
    if os.environ.get('SHOTS') and fn not in os.environ['SHOTS'].split(','): return
    S.render.resolution_x=w_;S.render.resolution_y=h_;c.ortho_scale=sc;R=6;co.location=(math.sin(ang)*R*math.cos(el),-math.cos(ang)*R*math.cos(el),z+R*math.sin(el));co.rotation_euler=(pi/2-el,0,ang);S.render.filepath=D+'w/'+fn;bpy.ops.render.render(write_still=True)
H=1152*K;k=1 if mode!='hi' else 2
if mode!='emo':
    for i,a_ in enumerate((0,pi/2,pi,-pi/2)):
        if mode!='hi' or os.environ.get('PART','0')==str(i//2): shot('r%d.png'%(i+1),a_,(Y0-576)*K,H,720*k,960*k)
    if os.environ.get('PART','0')=='0': shot('rh.png',0,1.70,.56,1000,1000);shot('rq.png',.7,1.42,1.0,1100,1100,.12)

if mode=='emo':
    E=dict(emo.ST);E['rage']=dict(brow=1.4,squint=.55,sneer=1.3,blink=.06)
    for q,e in E.items():
        if q=='blink':continue
        o=bpy.data.objects['face'];o.name='old';bpy.data.objects.remove(o);face(e);shot('e_'+q+'.png',0,1.712,.20,640,520)
if mode=='hi' and os.environ.get('PART','0')=='0':
    bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=D+'w/baatyr2.blend')
