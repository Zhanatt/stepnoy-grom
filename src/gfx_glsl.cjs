// GLSL-куски, вставляются сборщиком
exports.COM=`uniform highp sampler2D skA,skB,shr;uniform highp sampler2DArray mA,mB;uniform float mq,shp;uniform vec4 skq;uniform vec3 sh_[9];
vec3 loc(vec3 d){return vec3(d.x*skq.w+d.z*skq.z,d.y,d.x*skq.z-d.z*skq.w);}
vec3 skT(vec3 d,float l){vec3 q=loc(d);vec2 u=vec2(atan(q.x,q.z)/6.2831853,(.5-asin(clamp(q.y,-1.,1.))/3.14159265)*1.88235);u.y=min(u.y,.945);vec3 a=textureLod(skA,u,l).rgb,b=textureLod(skB,u,l).rgb;return mix(a*a,b*b,skq.y)*4.;}
vec3 shA(vec3 d){vec3 n=loc(d);return max(sh_[0]*.282095+(sh_[1]*n.y+sh_[2]*n.z+sh_[3]*n.x)*.488603+(sh_[4]*n.x*n.y+sh_[5]*n.y*n.z+sh_[7]*n.x*n.z)*1.092548+sh_[6]*.315392*(3.*n.z*n.z-1.)+sh_[8]*.546274*(n.x*n.x-n.y*n.y),vec3(.02));}
`;
// мягкая тень: у земли резкая, дальше от предмета размытая
exports.SHD=`float shd(vec3 P){vec4 q=LV*vec4(P,1.);vec3 p=q.xyz*.5+.5;if(any(greaterThan(abs(q.xy),vec2(.97)))||p.z>1.)return 1.;p.z-=.0012*shk;vec2 tx_=1./vec2(textureSize(shr,0));float a=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),R=clamp(shp*.05,2.*tx_.x,14.*tx_.x),b=0.,n=0.;
for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*R,g=a+float(i)*2.3999632;float z=textureLod(shr,p.xy+r*vec2(cos(g),sin(g)),0.).r;if(z<p.z-r*.6){b+=z;n++;}}
if(n<.5)return 1.;b/=n;float w=clamp((p.z-b)*shp,1.1*tx_.x,14.*tx_.x),s=0.;for(int i=0;i<14;i++){float r=sqrt((float(i)+.5)/14.)*w,g=a+float(i)*2.3999632;s+=texture(shm,vec3(p.xy+r*vec2(cos(g),sin(g)),p.z-r*.6));}s/=14.;return mix(s,1.,smoothstep(.85,.97,max(abs(q.x),abs(q.y))));}`;
// земля: слои 0 степь, 1 трава с корнями, 2 сухая грязь, 3 скала, 4 галька, 5 снег
exports.GRD=`
void smp_(vec2 u,vec2 gx,vec2 gy_,float l,out vec4 A,out vec4 B){float k=no(u*.37+l*9.)*8.,f=fract(k),i=floor(k);vec2 oa=sin(vec2(3.,7.)*i),ob=sin(vec2(3.,7.)*(i+1.));vec4 a=textureGrad(mA,vec3(u+oa,l),gx,gy_),b=textureGrad(mA,vec3(u+ob,l),gx,gy_);f=smoothstep(.2,.8,f-.35*(a.a-b.a));A=mix(a,b,f);B=mix(textureGrad(mB,vec3(u+oa,l),gx,gy_),textureGrad(mB,vec3(u+ob,l),gx,gy_),f);}
vec3 mn_(float l){return textureLod(mA,vec3(.5,.5,l),10.).rgb;}
float hb(float w,float a,float b){return smoothstep(.3,.7,w+(b-a)*2.2*w*(1.-w));}
void rk_(vec3 P,vec3 X,vec3 Y,float s,float w,out vec4 A,out vec4 B,out vec3 t){vec4 a1,b1,a2,b2;smp_(vec2(P.z,-P.y)*s,vec2(X.z,-X.y)*s,vec2(Y.z,-Y.y)*s,3.,a1,b1);smp_(vec2(P.x,-P.y)*s,vec2(X.x,-X.y)*s,vec2(Y.x,-Y.y)*s,3.,a2,b2);A=mix(a2,a1,w);B=mix(b2,b1,w);vec2 q1=b1.xy*2.-1.,q2=b2.xy*2.-1.;t=mix(vec3(q2.x,q2.y,0.),vec3(0.,q1.y,q1.x),w)*1.3;}
void ground(vec3 P,float d,vec3 mc,float wF,float wD,float wR,float wP,float wS,vec3 n0,inout vec3 n,out vec3 c,out float ro,out float ao){vec3 X=dFdx(P),Y=dFdy(P);vec4 A,B,A1,B1;vec3 t=vec3(0.);float h;
smp_(P.xz/2.2,X.xz/2.2,Y.xz/2.2,0.,A,B);c=mix(A.rgb,A.rgb/mn_(0.)*mc,.72);vec2 m=B.xy*2.-1.;h=A.a;ro=B.z;ao=B.w;
if(wF>.02){smp_(P.xz/2.7,X.xz/2.7,Y.xz/2.7,1.,A1,B1);float k=hb(wF,h,A1.a);c=mix(c,mix(A1.rgb,A1.rgb/mn_(1.)*mc,.6),k);m=mix(m,B1.xy*2.-1.,k);h=mix(h,A1.a,k);ro=mix(ro,B1.z,k);ao=mix(ao,B1.w,k);}
if(wD>.02){smp_(P.xz/1.9,X.xz/1.9,Y.xz/1.9,2.,A1,B1);float k=hb(wD,h,A1.a);c=mix(c,A1.rgb*mix(vec3(1.),vec3(.27,.2,.125)/mn_(2.),.75),k);m=mix(m,B1.xy*2.-1.,k);h=mix(h,A1.a,k);ro=mix(ro,B1.z,k);ao=mix(ao,B1.w,k);}
if(wP>.02){smp_(P.xz/1.5,X.xz/1.5,Y.xz/1.5,4.,A1,B1);float k=hb(wP,h,A1.a);c=mix(c,A1.rgb*1.1,k);m=mix(m,B1.xy*2.-1.,k);h=mix(h,A1.a,k);ro=mix(ro,B1.z*.8,k);ao=mix(ao,B1.w,k);}
t=vec3(m.x,0.,-m.y);
if(wR>.02){vec3 b=pow(abs(n0),vec3(4.));b.x+=1e-4;b/=b.x+b.z;float fr=smoothstep(45.,220.,d);vec3 tr=vec3(0.),t2;if(fr<.99)rk_(P,X,Y,1./5.5,b.x,A1,B1,tr);if(fr>.01){vec4 a2,b2;rk_(P,X,Y,1./41.,b.x,a2,b2,t2);A1=fr>.99?a2:mix(A1,a2,fr);B1=fr>.99?b2:mix(B1,b2,fr);tr=fr>.99?t2*1.5:mix(tr,t2*1.5,fr);}
float s3=1./230.;vec3 m3=mix(textureGrad(mA,vec3(P.xy*s3*vec2(1.,-1.),3.),X.xy*s3,Y.xy*s3).rgb,textureGrad(mA,vec3(P.zy*s3*vec2(1.,-1.),3.),X.zy*s3,Y.zy*s3).rgb,b.x);A1.rgb*=mix(1.,clamp(dot(m3,vec3(.333))/dot(mn_(3.),vec3(.333)),.35,1.8),.85);
float k=hb(wR,h,A1.a);c=mix(c,A1.rgb*mix(vec3(1.),vec3(.25,.23,.21)/mn_(3.),.6),k);t=mix(t,tr,k);h=mix(h,A1.a,k);ro=mix(ro,B1.z,k);ao=mix(ao,B1.w,k);}
if(wS>.02){smp_(P.xz/3.1,X.xz/3.1,Y.xz/3.1,5.,A1,B1);float k=hb(wS,h,A1.a);c=mix(c,A1.rgb/mn_(5.)*vec3(.74,.78,.84),k);t=mix(t,vec3(B1.x*2.-1.,0.,1.-B1.y*2.)*.7,k);ro=mix(ro,.55,k);ao=mix(ao,B1.w,k);}
float wt=storm*smoothstep(.62,.3,h+no(P.xz*.5)*.35);c*=1.-storm*.35;ro=mix(ro,mix(.6,.12,wt),storm);t*=1.-wt*.85;
ro=clamp(ro,.12,1.);n=normalize(n+t*1.15);}
`;
exports.BIG=`float ro_=.95,ao_=.8+.2*a.r;if(mq>.5){float hf=smoothstep(45.,130.,hy)*smoothstep(260.,170.,hy);vec3 mc=gb(P.xz);mc=mix(mc,vec3(.085,.125,.042),hf*.8);mc*=.74+.55*mix(.48,a.r,md);float rk1=max(rs,smoothstep(240.,300.,hy)*.8);vec3 n2=normalize(n0-(vec3(1,0,0)*(texture(ns,P.xz/67.+vec2(.004,0.)).r-b.r)+vec3(0,0,1)*(texture(ns,P.xz/67.+vec2(0.,.004)).r-b.r))*4.*md);ground(P,d,mc,clamp(hf+smoothstep(.45,.62,b.g)*.55,0.,1.),clamp(di*1.5+dr*1.05,0.,1.),rk1,smoothstep(.1,.45,q.a),sn,n0,n2,k,ro_,ao_);n=n2;}
`;
exports.ST=`float ro_=mix(.95,.7,storm*.6),ao_=.75+.25*g;if(mq>.5){vec3 mc=gcol(P.xz)*(.8+.4*f)*mix(1.,.72+.95*cl0,.5);vec3 n2=normalize(N);ground(P,d,mc,smoothstep(.5,.72,no(P.xz*.09+21.)),dt*.95*smoothstep(400.,100.,d),max(rk*.95,hi*.5),0.,sn,normalize(N),n2,a,ro_,ao_);n=n2;}
`;
