// ================= Кырк чилтен: сорок незримых всадников, хранители баатыра (Y)
const CHN=40,CHT=20,CHC=75;const CH={g:[],t:0,cd:0,ca:0,ct:9,k:0,on:0};
const chOk=()=>stage>0&&stage<8&&!kb.on&&!at.on&&!ay.on;
function chReset(){CH.g=[];CH.t=CH.ca=CH.k=CH.on=0;CH.ct=9}
SAY.chl=[['Кырк чилтен, колдой көр!','Сорок чилтенов, поддержите меня!']];
function chCall(){if(over||!chOk())return;if(CH.on){hint('Чилтены уже с тобой: '+Math.ceil(Math.max(0,CHT-CH.t))+' с');return}if(CH.cd>0){hint('Кырк чилтен вернутся через '+Math.ceil(CH.cd)+' с');return}
 CH.on=1;CH.t=0;CH.ct=0;CH.cd=CHC+CHT;CH.k=0;CH.g=[];CH.fr=0;pl.sw=null;pl.aim=false;pl.draw=0;const a0=R(6.28);CH.x=pl.x;CH.z=pl.z;
 for(let i=0;i<CHN;i++){const o=i>=16,n=o?24:16,a=a0+(o?i-16+.5:i)/n*6.2832,r=(o?13:7.5)+R(-.5,.5),x=pl.x+Math.sin(a)*r,z=pl.z+Math.cos(a)*r,w=R(.85,1.1);
  CH.g.push({i,v:[0,1,3,0][i%4],team:0,x,z,h:a,sp:0,ph:R(6.28),s:R(.97,1.06),st:'go',t:0,k:i%3,wd:.3,g:0,gt:0,rk:0,lean:0,ds:0,fl:0,dir:1,off:0,horse:1,sit:1,k1:w,k2:[.75,.8,.9],c:[.8*w,.85*w,.95*w],hp:1,mh:1,rear:0,jp:0,dv:1,at0:.35+(o?.45:.1)+(i%8)*.05,w:R(.1,1.1),aw:0,tg:null,tt:0})}
 flash=Math.max(flash,.9);shake=Math.max(shake,.7);say(SAY.chl,'Баатыр',.8,1);for(const[f,w]of[[98,0],[147,.25],[196,.5],[294,.8]])tone(f,f*1.005,3.2,.15,w,'sawtooth');drum(1,.05,.7);drum(1,.55,.7);hiss(2600,2,2.4,.1,.3);title('Кырк чилтен','Сорок незримых хранителей встают рядом',2600)}
// цель: живой враг ближе к баатыру либо место в далёком отряде похода
function chAim(b){let q=null,d=75;for(const u of us){if(!egFoe(u)||u.chq>time)continue;const l=Math.hypot(u.x-pl.x,u.z-pl.z)*.7+Math.hypot(u.x-b.x,u.z-b.z)*.5+R(8);if(l<d){d=l;q=u}}if(q){q.chq=time+1.5;return{u:q}}
 if(big){let r=null,m=120;for(const g of big.regs)if(g.side&&g.n>=1){const l=Math.hypot(g.x-pl.x,g.z-pl.z)-big.ext(g)[0];if(l<m){m=l;r=g}}if(r){let p=null,l=1e9;for(let i=0;i<9;i++){const c=big.slotW(r,Math.random()*Math.ceil(r.n)|0),k=Math.hypot(c[0]-pl.x,c[1]-pl.z);if(k<l){l=k;p=c}}return{r,x:p[0],z:p[1]}}}return null}
const chMote=(b,n,v=1)=>{for(let i=0;i<n;i++)part(b.x+R(-.6,.6),gy(b.x,b.z)+R(.2,2.6),b.z+R(-.6,.6),{vx:R(-.6,.6),vy:R(.6,2.4)*v,vz:R(-.6,.6),s:R(.025,.06),c:[1.1,1.7,2.6],a:.9,l:R(.5,1.2),k:1})};
function chStep(dt){CH.cd=Math.max(0,CH.cd-dt);CH.ct+=dt;CH.ca=over?0:ss(0,.35,CH.ct)*(1-ss(1.5,2.1,CH.ct));if(!CH.on)return;CH.t+=dt;const go=CH.t>CHT||over;if(go&&CH.t<CHT)CH.t=CHT;
 if(!go){pl.hp=Math.min(100,pl.hp+3*dt);CH.fr-=dt;if(CH.fr<0&&CH.t>1){CH.fr=.5;
  // страх: пешие бегут, всадники сворачивают, отряды теряют дух
  for(const u of us)if(egFoe(u)&&u.v!=2&&Math.hypot(u.x-pl.x,u.z-pl.z)<26&&Math.random()<.3){if(u.horse){if(!u.away){u.t=0;u.away=1.6}}else if(u.st=='go')u.fl=Math.max(u.fl||0,R(1.6,3))}
  if(big)for(const r of big.regs)if(r.side&&r.n>=1&&Math.hypot(r.x-pl.x,r.z-pl.z)<big.ext(r)[0]+90)r.mor-=1.6}}
 let al=0;const nr=[];
 for(const b of CH.g){const lt=CH.t-b.at0;b.t+=dt;b.w-=dt;
  // проявление и уход
  b.dv=go?cl((CH.t-CHT-b.i*.03)/1.3):1-cl(lt/.9);if(go&&b.dv<1)al=1;if(!go)al=1;b.jp=go?b.dv*b.dv*3.2:.12;if(go&&Math.random()<dt*9*(1-b.dv))chMote(b,1,1.6);if(!go&&lt>0&&!b.bn){b.bn=1;chMote(b,7,1.5);if(b.i%5==0)hiss(1500+b.i*40,3,.4,.1)}
  b.rear=lt>0&&!go?.62*Math.sin(PI*cl((lt-.15)/1.25))*(b.i%2?1:.55):0;
  let to=b.h,v=0;
  if(lt<1.35+(b.i%5)*.07&&!go){v=0}
  else if(go){v=Math.max(5,b.sp);to=b.h}
  else{const q=b.tg,u=q&&q.u;
   if(b.aw>0){b.aw-=dt;v=14;if(b.st=='str'&&b.t>.4)b.st='go'}
   else if(q){b.tt+=dt;if(u&&!egFoe(u)||b.tt>6||q.r&&q.r.n<1||Math.hypot(b.x-pl.x,b.z-pl.z)>(q.r?170:95)){b.tg=null;b.st='go';b.w=R(.05,.5)}
    else{const x=(u?u.x:q.x),z=(u?u.z:q.z),ox=Math.cos(b.h)*.9,oz=-Math.sin(b.h)*.9,dx=x+ox-b.x,dz=z+oz-b.z,d=Math.hypot(dx,dz);to=Math.atan2(dx,dz);v=d<9&&Math.abs(wrap(to-b.h))>.9?7:15.5;
     if(d<6.5&&b.st=='go'){b.st='wind';b.t=0;b.k=b.i%3}
     if(d<2.5){b.st='str';b.t=0;b.aw=R(.7,1.2);b.tg=null;b.w=R(.2,1);const vv=vol(b.x,b.z);whoosh(vv);if(u){u.im=null;hit(u,u.v==2?13:R(20,36),b.x,b.z,{pw:3.4,big:Math.random()<.4});if(u.st=='dead')CH.k++;for(let k=0;k<6;k++)part(u.x,gy(u.x,u.z)+R(.8,1.8),u.z,{vx:R(-2.5,2.5),vy:R(0,2.5),vz:R(-2.5,2.5),s:R(.02,.05),c:[1.2,1.9,2.8],a:1,l:R(.3,.7),k:1,g:3})}else{const n=5+R(5)|0;big.wound(q.r,n);CH.k+=n;dust(x,z,3,1.2)}}}}
   else{const a=Math.atan2(b.x-pl.x,b.z-pl.z)+.5,r=9+(b.i%4)*2.6,x=pl.x+Math.sin(a)*r,z=pl.z+Math.cos(a)*r,l=Math.hypot(x-b.x,z-b.z);to=Math.atan2(x-b.x,z-b.z);v=l>14?14:7.5;if(b.w<0){b.tg=chAim(b);b.tt=0;if(!b.tg)b.w=R(.5,1.1)}}}
  const df=wrap(to-b.h),tr=cl(df,-3.6*dt,3.6*dt);b.h=wrap(b.h+tr);b.bk=mix(b.bk||0,cl(tr/Math.max(dt,.001)*b.sp*.008,-.3,.3),1-Math.exp(-dt*5));b.sp+=cl(v-b.sp,-16*dt,11*dt);b.x+=Math.sin(b.h)*b.sp*dt;b.z+=Math.cos(b.h)*b.sp*dt;b.ph+=dt*HF(b.sp);
  // друг сквозь друга и сквозь баатыра не скачут
  for(const o of CH.g)if(o.i>b.i){const x=b.x-o.x,z=b.z-o.z,l=Math.hypot(x,z);if(l<1.7&&l>.01){const k=(1.7-l)/l*.5*Math.min(1,dt*9);b.x+=x*k;b.z+=z*k;o.x-=x*k;o.z-=z*k}}{const x=b.x-pl.x,z=b.z-pl.z,l=Math.hypot(x,z);if(l<3.4&&l>.01){const k=(3.4-l)/l*Math.min(1,dt*7);b.x+=x*k;b.z+=z*k}}
  if(b.sp>6&&b.dv<.3&&Math.random()<dt*3.5)part(b.x-Math.sin(b.h)*1.1,gy(b.x,b.z)+R(.3,1.9),b.z-Math.cos(b.h)*1.1,{vx:0,vy:.5,vz:0,s:R(.02,.05),c:[.8,1.35,2.2],a:.8,l:R(.5,1),k:1});
  if(b.dv<.5)nr.push([Math.hypot(b.x-pl.x,b.z-pl.z),b])}
 nr.sort((a,b)=>a[0]-b[0]);for(let i=0;i<Math.min(3,nr.length);i++)hoof(nr[i][1],.3);
 if(!al){CH.on=0;CH.g=[];hint(CH.k?'Чилтены ушли. Они сразили '+CH.k:'Чилтены ушли',3)}}
// свет: столбы на месте появления, волна по траве и вихрь вокруг баатыра
function chFx(){const o=[];if(!CH.on)return o;const t=CH.t,q=(x,y,z,s,a,c=[.55,.95,1.7])=>{if(Math.hypot(x-eyeW[0],y-eyeW[1],z-eyeW[2])>1.3)o.push({x,y,z,s,c,a,k:1,r:0,l:1,m:1})};
 if(t<2.6){const g=gy(pl.x,pl.z)+(pl.jp||0),A=cl(t*4)*cl((2.5-t)*1.5);for(let i=0;i<46;i++){const h=((i*.618)%1+t*.7)%1,a=i*i*1.37+t*(4+i%3)+h*5,r=(1.25-.55*h)*(.75+.5*((i*.37)%1))+(pl.mt?.8:0);q(pl.x+Math.sin(a)*r,g+h*(pl.mt?4:3.1),pl.z+Math.cos(a)*r,.022+.014*(i%3),A*(1-h*.7),[1.5,1.9,2.4])}
  const w=t*13;if(w<20)for(let i=0;i<64;i++){const a=i/64*6.283,x=CH.x+Math.sin(a)*w,z=CH.z+Math.cos(a)*w;q(x,gy(x,z)+.25,z,.5,.2*(1-w/20))}
  for(const b of CH.g){const l=t-b.at0+.15;if(l<0||l>1)continue;const a=Math.sin(l*PI)*.13;for(let j=0;j<5;j++)q(b.x,gy(b.x,b.z)+.4+j*(.8+l*.9),b.z,.55-j*.06,a*(1-j*.15))}}
 return o}
// рисование: сначала глубина, затем свет, чтобы сквозь призрака не было видно его же изнанку
function chDraw(use,VP){if(!CH.on||!MD.on)return;const V=[];for(const b of CH.g){if(b.dv>=1)continue;const dx=b.x-eyeW[0],dz=b.z-eyeW[2],d=Math.hypot(dx,dz),al=dx*lookW[0]+dz*lookW[2];if(d>260||al<-4||d>12&&al<d*.3)continue;poseU(b);const q={u:b,d,c1:[.7,.78,.9],B:B.slice()};HX=b;poseH(b.x,b.z,b.h,b.ph,cl(b.sp/8));q.H=B.slice();V.push(q)}if(!V.length)return;V.sort((a,b)=>b.d-a.d);
 const p=pB;use(p);gl.enable(gl.DEPTH_TEST);gl.uniformMatrix4fv(p.u('VP'),false,VP);p.dep=0;const dr=(m,a,b,fl,bb)=>{gl.uniformMatrix4fv(p.u('B'),false,bb||B);gl.uniform3fv(p.u('c1'),a);gl.uniform3fv(p.u('c2'),b);gl.uniform1f(p.u('flash'),0);MD.draw(p,m)};
 const all=()=>{for(const q of V){const u=q.u,near=ss(1.2,4,q.d);gl.uniform4f(p.u('gho'),.04+.96*near,u.dv,u.i*.37,gy(u.x,u.z)+u.jp);gl.uniform1f(p.u('hum'),1);gl.uniform3f(p.u('fz'),4+u.i%2,0,u.st=='str'?1:u.st=='wind'?.6:0);gl.uniform3f(p.u('fv'),1,0,0);MD.man(dr,p,q,[.8,.86,1],0,false);gl.uniform1f(p.u('hum'),0);dr(MD.m.horse,u.c,q.c1,0,q.H)}};
 gl.colorMask(false,false,false,false);all();gl.colorMask(true,true,true,true);gl.depthFunc(gl.LEQUAL);gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);all();gl.disable(gl.BLEND);gl.depthMask(true);gl.depthFunc(gl.LESS);gl.uniform4f(p.u('gho'),0,0,0,0)}
function chHud(d){const a=CH.on&&CH.t<CHT;d.style.display=chOk()?'':'none';d.style.background=a?'#1f5f8ecc':'';d.children[2].style.height=(a?0:CH.cd/CHC*100)+'%'}
