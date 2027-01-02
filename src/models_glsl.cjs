exports.V=`mat4 X;vec3 q_=p;vec2 uv_=uv;if(skn>.5){q_*=2.7;uv_*=4.;if(m>21.5&&jaw>0.){float j=smoothstep(mth+.002,mth-.005,q_.y)*smoothstep(.05,.13,q_.z)*(1.-smoothstep(.02,.075,abs(q_.x)))*smoothstep(1.55,1.59,q_.y);q_.y-=.017*jaw*j;q_.z-=.005*jaw*j;}
X=(B[int(bi.x+.5)]*IB[int(bi.x+.5)])*bw.x;if(bw.y>0.)X+=(B[int(bi.y+.5)]*IB[int(bi.y+.5)])*bw.y;if(bw.z>0.)X+=(B[int(bi.z+.5)]*IB[int(bi.z+.5)])*bw.z;if(bw.w>0.)X+=(B[int(bi.w+.5)]*IB[int(bi.w+.5)])*bw.w;}else X=B[int(b+.5)];vec4 w=X*vec4(q_,1.);`;
exports.F=`if(m>19){float px=max(length(fwidth(PE))*.7,1e-6);
if(m==20){vec3 d=texture(md,vec3(U,0.)).rgb;float L=lum(d)/.05,w_=smoothstep(.05,.16,min(d.r,min(d.g,d.b)));a=Cc*(.25+.85*min(L,2.4));a=mix(a,vec3(.42,.38,.33)*min(L*.45,1.6),w_*.85);a*=mix(.62,1.08,smoothstep(-.7,.4,n.y));
vec3 q1=dFdx(PE),q2=dFdy(PE);vec2 s1=dFdx(U),s2=dFdy(U);vec3 T_=q1*s2.y-q2*s1.y,B_=q2*s1.x-q1*s2.x;float ll=max(dot(T_,T_),dot(B_,B_));vec3 nm=pow(texture(md,vec3(U,1.)).rgb,vec3(1./2.2))*2.-1.;if(ll>0.&&nm.z>.1){float iv=1./sqrt(ll);n=normalize(T_*iv*nm.x*1.3-B_*iv*nm.y*1.3+n*nm.z);}
float s=no(vec2(U.x*900.,U.y*900.));h=s*.0004*fd;r=.56;tr=.12;a*=.9+.2*s;}
else if(m==21){float L=lum(texture(md,vec3(U,2.)).rgb);a=Cc*(.25+L*3.2);h=sqrt(L)*.006*fd;r=.62;tr=.4;ao=.5+.5*smoothstep(.02,.2,L);}
else if(m==22){float cz=Cc.x>.9?1.:0.,F_=cz>.5?420.:1500.;F_*=exp2(-floor(max(0.,log2(px*F_*2.2))));vec2 q=U*vec2(F_,F_*.4),id=floor(q),f=fract(q)-.5;float k=h1(id+7.),t_=Cc.y,c_=1.-t_;if(k<t_*.72||length(f+(vec2(h1(id),h1(id+3.))-.5)*.5)>.2+.5*c_||h1(id+19.)>Cc.z*1.7)discard;a=(cz>.5?(Cc.x-1.)*vec3(1.,.8,.56):Cc.x*vec3(1.,.86,.76))*(.3+.95*t_)*(.7+.6*h1(id+31.));if(cz>.5)a*=.65+.7*fb(U*14.);r=.8;tr=.45;ao=.35+.65*t_;}
else if(m==23){a=texture(md,vec3(U,7.)).rgb*vec3(.62,.6,.58);r=.08;if(fz.y>.45){a=vec3(.3,.17,.115)*fv.x;r=.6;}}
else if(m==24){vec3 d=texture(md,vec3(U,floor(Cc.x+.5))).rgb;float L=lum(d);a=d*vec3(.7,.56,.5)*fv.x;a*=.92+.16*fb(U*160.);float hd_=smoothstep(.0,1.,U.x);h=(sqrt(L)*.0016+no(U*1500.)*.00016)*fd;r=.5+.1*no(U*300.);tr=.16;}
else if(m==28){a=Cc*vec3(.8,.72,.68);r=.5;tr=.12;}
else if(m>25){float ct=step(50.,Cc.x),ly=floor(Cc.x-ct*100.+.5);vec4 d=texture(md,vec3(m==29?U+gz:U,ly));if(m==26&&d.a<.1)discard;a=d.rgb;ao=mix(.35,1.,Cc.z);
if(m==29){a*=.85;r=.12;}else if(m==27){h=sqrt(lum(a))*.0016*fd;a*=.9*mix(.6,1.,ao);r=.5;tr=.14;}
else{float mx=max(d.r,max(d.g,d.b)),st=(mx-min(d.r,min(d.g,d.b)))/max(mx,.01)*smoothstep(.012,.09,mx),k=Cc.y*(1.-smoothstep(.42,.6,st));mt=k*.75;r=mix(d.a,max(d.a,.38),k);a=mix(a,a*1.12,k)*mix(.7,1.,ao);h=sqrt(lum(d.rgb))*.0011*fd;if(ct>.5){vec2 q=U*3200.;float wf=1./(1.+px*px*4e6);h+=sin(q.x)*sin(q.y)*.00012*wf;a*=.9+.2*no(U*700.);tr=.2;}}}
else{float ly=floor(Cc.x+.5);vec4 d=texture(md,vec3(U,ly));float al=clamp((d.a-.42)/max(fwidth(d.a),.0001)+.5,0.,1.);if(al<.5)discard;float L=lum(d.rgb);a=Cc.y*vec3(1.,.86,.76)*(ly>6.5&&ly<7.5?.55:.35+min(L/.03,2.2)*.75);h=sqrt(L)*.004*fd;r=.55;tr=.3;}}
else `;
