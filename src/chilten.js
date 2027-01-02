// ================= Кырк чилтен (Y): сорок копий баатыра, такие же сильные; враги их не видят и ранить не могут
const CHN=40,CHT=40,CHC=60;const CH={g:[],t:0,cd:0,ca:0,ct:9,k:0,on:0};
const chOk=()=>stage>0&&stage<8&&!kb.on&&!at.on&&!ay.on;
// новый этап чилтенов не отнимает: они встают рядом с героем на новом месте
function chReset(){CH.ca=0;CH.ct=9;if(CH.on&&stage<8&&CH.t<CHT){CH.re=1;return}CH.g=[];CH.t=CH.k=CH.on=0}
SAY.chl=[['Кырк чилтен, колдой көр!','Сорок чилтенов, поддержите меня!']];
// место в строю: два крыла по двадцать по бокам от героя, за спиной у камеры свободно
function chSlot(b){const mt=pl.mt&&pl.hs,h=mt?pl.hs.h:HR.by,s=b.i%2?1:-1,k=b.i>>1,x=s*((mt?3.6:2.6)+(k%5)*(mt?2.5:1.6)),z=(mt?3.5:2.2)-(k/5|0)*(mt?3.8:2)-(k%5)*(mt?.7:.45);return[pl.x+Math.cos(h)*x+Math.sin(h)*z,pl.z-Math.sin(h)*x+Math.cos(h)*z,h]}
function chCall(){if(over||!chOk())return;if(CH.on){hint('Чилтены уже с тобой: '+Math.ceil(Math.max(0,CHT-CH.t))+' с');return}if(CH.cd>0){hint('Кырк чилтен вернутся через '+Math.ceil(CH.cd)+' с');return}
 CH.on=1;CH.t=0;CH.ct=0;CH.cd=CHC+CHT;CH.k=0;CH.g=[];CH.fr=0;pl.sw=null;pl.aim=false;pl.draw=0;CH.x=pl.x;CH.z=pl.z;
 for(let i=0;i<CHN;i++){const b={i,x:0,z:0,h:0,sp:0,ph:R(6.28),rear:0,br:0,bk:0,jp:0,c:pl.hs?pl.hs.c:[.3,.16,.08],mt:!!pl.mt,dv:1,at0:.45+(i>>1)*.045,tg:null,tt:0,w:R(.1,.8),aw:0,sw:null,n:i,vx:0,vz:0,fp:0,c_:{p:{wp:0,pit:0,blk:0,dodge:0,draw:0,aim:false,cool:0,buf:0,noSp:0,jw:0,jl:0,jf:0,jon:0,jp:0,kick:0},s:{by:0,ph:R(6),A:0,cv:null,dw:0,sD:null,hit:0}}};const q=chSlot(b);b.x=q[0];b.z=q[1];b.h=q[2];CH.g.push(b)}
 flash=Math.max(flash,.9);shake=Math.max(shake,.7);say(SAY.chl,'Баатыр',.8,1);for(const[f,w]of[[98,0],[147,.25],[196,.5],[294,.8]])tone(f,f*1.005,3.2,.15,w,'sawtooth');drum(1,.05,.7);drum(1,.55,.7);hiss(2600,2,2.4,.1,.3);title('Кырк чилтен','Сорок незримых хранителей встают рядом',2600)}
// цель: живой враг ближе к баатыру либо место в далёком отряде похода
function chAim(b){let q=null,d=75;for(const u of us){if(!egFoe(u)||u.chq>time&&u.chb!=b.i)continue;const l=Math.hypot(u.x-pl.x,u.z-pl.z)*.6+Math.hypot(u.x-b.x,u.z-b.z)*.6+R(5);if(l<d){d=l;q=u}}if(q){q.chq=time+.5;q.chb=b.i;return{u:q}}
 if(big){let r=null,m=120;for(const g of big.regs)if(g.side&&g.n>=1){const l=Math.hypot(g.x-pl.x,g.z-pl.z)-big.ext(g)[0];if(l<m){m=l;r=g}}if(r){let p=null,l=1e9;for(let i=0;i<9;i++){const c=big.slotW(r,Math.random()*Math.ceil(r.n)|0),k=Math.hypot(c[0]-pl.x,c[1]-pl.z);if(k<l){l=k;p=c}}return{r,x:p[0],z:p[1]}}}return null}
const chMote=(b,n,v=1)=>{for(let i=0;i<n;i++)part(b.x+R(-.6,.6),gy(b.x,b.z)+R(.2,2.6),b.z+R(-.6,.6),{vx:R(-.6,.6),vy:R(.6,2.4)*v,vz:R(-.6,.6),s:R(.025,.06),c:[1.1,1.7,2.6],a:.9,l:R(.5,1.2),k:1})};
// удар копии: тот же взмах, тот же урон и тот же охват, что у героя
function chLand(b){const w=b.sw,mt=b.mt,rc=(w.rc||2.65)+(mt?.9:.2),tol=w.tl||(mt?1.7:1),dm=(w.dm||37)*(w.fin?1.35:1)*(mt?1+b.sp/12:1);let n=0;for(const u of us){if(!egFoe(u)||n>=(w.mx||3))continue;const dx=u.x-b.x,dz=u.z-b.z,d=Math.hypot(dx,dz);if(d>rc||Math.abs(wrap(Math.atan2(dx,dz)-b.face))>tol)continue;n++;const y=gy(u.x,u.z)+1.4;hit(u,dm,b.x,b.z,w.fin||w.big||mt?{big:1,pw:4.2}:{});sparks((u.x+b.x)/2,y,(u.z+b.z)/2,5);if(u.st=='dead')CH.k++}const q=b.tg;if(q&&q.r&&Math.hypot(q.x-b.x,q.z-b.z)<rc+1.5){const k=5+R(5)|0;big.wound(q.r,k);CH.k+=k;dust(q.x,q.z,2,1);b.tg=null;b.w=R(.1,.4)}}
const CHM=['cutR','cutL','rise','leap','lunge','spin','cutR','low'];
function chSwing(b){b.n++;const mi=HR.MI[CHM[b.n%8]];b.sw=b.mt?{k:b.n%2?1:2,t:0,d:.5,hit:0}:{...mi,mv:CHM[b.n%8],t:0,hit:0};whoosh(.6*vol(b.x,b.z))}
function chStep(dt){CH.pw=(CH.pw||0)*Math.exp(-dt*5);CH.cd=Math.max(0,CH.cd-dt);CH.ct+=dt;CH.ca=over?0:ss(0,.35,CH.ct)*(1-ss(1.5,2.1,CH.ct));if(!CH.on)return;if(CH.re){CH.re=0;for(const b of CH.g){const q=chSlot(b);b.x=q[0];b.z=q[1];b.h=q[2];b.sp=0;b.tg=b.sw=null;b.mt=!!pl.mt;b.c_.lp=null}}
 CH.t+=dt;if(over&&CH.t<CHT)CH.t=CHT;const go=CH.t>=CHT;
 if(!go){pl.hp=Math.min(100,pl.hp+3*dt);CH.fr-=dt;if(CH.fr<0&&CH.t>1){CH.fr=.5;for(const u of us)if(egFoe(u)&&u.v!=2&&!u.horse&&u.st=='go'&&Math.hypot(u.x-pl.x,u.z-pl.z)<20&&Math.random()<.12)u.fl=Math.max(u.fl||0,R(1,2));if(big)for(const r of big.regs)if(r.side&&r.n>=1&&Math.hypot(r.x-pl.x,r.z-pl.z)<big.ext(r)[0]+90)r.mor-=1.6}}
 let al=0;const nr=[],hv=pl.mt&&pl.hs?pl.hs.sp:Math.hypot(pl.vx||0,pl.vz||0),C=HR.tpc()?HR.ce:eyeW;
 for(const b of CH.g){const lt=CH.t-b.at0;b.w-=dt;b.dv=go?cl((CH.t-CHT-b.i*.02)/1.1):1-cl(lt/.9);if(!go||b.dv<1)al=1;if(!go&&lt>0&&!b.bn){b.bn=1;chMote(b,4,1.4)}if(go&&b.dv<1&&Math.random()<dt*4)chMote(b,1,1.5);
  // герой сел на коня или сошёл: копии повторяют
  if(b.mt!=!!pl.mt){b.mw=(b.mw||0)+dt;if(b.mw>.15+b.i*.025){b.mt=!!pl.mt;b.mw=0;b.sw=null;b.sp=Math.min(b.sp,5);chMote(b,5);if(pl.hs)b.c=pl.hs.c}}else b.mw=0;
  const mt=b.mt,VM_=mt?16.5:7.4,T_=mt?3.4:9;let to=b.h,v=0,tx=null,tz;b.face=b.h;
  if(b.sw){const w=b.sw;w.t+=dt;if(!w.hit&&w.t>w.d*.44){w.hit=1;chLand(b)}if(w.t>=w.d)b.sw=null}
  const q=b.tg,u=q&&q.u;if(q&&(u&&!egFoe(u)||q.r&&q.r.n<1||(b.tt+=dt)>9||Math.hypot(b.x-pl.x,b.z-pl.z)>(q.r?170:80))){b.tg=null;b.w=R(0,.25)}
  if(go||lt<.9){v=go?b.sp*(1-dt):0}
  else if(b.aw>0){b.aw-=dt;v=VM_*.85}
  else if(b.tg){const x=u?u.x:q.x,z=u?u.z:q.z,dx=x-b.x,dz=z-b.z,d=Math.hypot(dx,dz)||.01,a=Math.atan2(dx,dz);b.face=a;
   if(mt){const sd=b.i%2?1:-1,ox=Math.cos(a)*1.3*sd,oz=-Math.sin(a)*1.3*sd;to=Math.atan2(dx+ox,dz+oz);v=d<10&&Math.abs(wrap(to-b.h))>.9?6.5:VM_;if(d<4.6&&!b.sw&&Math.abs(wrap(a-b.h))<1.5)chSwing(b);if(d<2.4){b.aw=R(.7,1.1);b.tg=null;b.w=b.aw+.05}}
   else{to=a;if(d>2.3)v=Math.min(VM_,2.2+(d-2)*2.5);if(d<2.9&&!b.sw&&Math.abs(wrap(a-b.h))<.7)chSwing(b);if(b.sw&&b.sw.go>0&&b.sw.t<b.sw.d*.5&&d>1.7)v=Math.max(v,b.sw.go)}}
  else{if(b.w<0){b.tg=chAim(b);b.tt=0;b.w=R(.25,.6)}const s=chSlot(b),dx=s[0]-b.x,dz=s[1]-b.z,d=Math.hypot(dx,dz);if(d>(b.in?2.6:1)){b.in=0;to=Math.atan2(dx,dz);v=Math.min(VM_,hv+d*(mt?1.1:1.8));if(mt&&Math.abs(wrap(to-b.h))>1.2)v=Math.min(v,4)}else{b.in=1;to=s[2];v=hv;const k=Math.min(1,dt*1.4);b.x+=dx*k;b.z+=dz*k}}
  const df=wrap(to-b.h),tr=cl(df*Math.min(1,dt*9),-T_*dt,T_*dt);b.h=wrap(b.h+tr);b.bk=mix(b.bk||0,mt?cl(tr/Math.max(dt,.001)*b.sp*.008,-.25,.25):0,1-Math.exp(-dt*5));b.sp+=cl(v-b.sp,-(mt?15:26)*dt,(mt?11:22)*dt);b.vx=Math.sin(b.h)*b.sp;b.vz=Math.cos(b.h)*b.sp;b.x+=b.vx*dt;b.z+=b.vz*dt;b.ph+=dt*HF(b.sp);
  // не толпятся, не заслоняют камеру
  let px=0,pz=0;const rr=mt?2:1.05,P=(x,z,r,k)=>{const a=b.x-x,c=b.z-z,l=Math.hypot(a,c);if(l<r&&l>.01){const m=(r-l)/l*k;px+=a*m;pz+=c*m}};for(const o of CH.g)if(o!=b)P(o.x,o.z,rr,.5);P(pl.x,pl.z,mt?2.9:1.7,1);if(C)P(C[0],C[2],mt?3:1.9,1);for(const o of us)if(!o.horse&&o.st!='dead'&&o.st!='watch'&&Math.abs(o.x-b.x)<1.2)P(o.x,o.z,1,.7);{const l=Math.hypot(px,pz),m=Math.min(1,dt*7)*(l>1?1/l:1);b.x+=px*m;b.z+=pz*m}
  if(mt&&b.sp>7&&Math.random()<dt*3)dust(b.x,b.z,1,1.2,.25);if(mt&&b.dv<.5)nr.push([Math.hypot(b.x-pl.x,b.z-pl.z),b]);
  const c=b.c_,p=c.p;if(!mt)c.s.ph+=b.sp*dt*mix(4.1,2.25,ss(1.7,3.4,b.sp))+dt*.4*(b.sp<.3)}
 nr.sort((a,b)=>a[0]-b[0]);for(let i=0;i<Math.min(3,nr.length);i++)hoof(nr[i][1],.3);
 if(!al){CH.on=0;CH.g=[];hint(CH.k?'Чилтены ушли. Они сразили '+CH.k:'Чилтены ушли',3)}}
// в кадр: поза считается тем же кодом, что и у героя; далеко за спиной не считаем
function chVis(vis){if(!CH.on||!HR.on||big&&big.mapO)return;const dt=cl(time-(CH.tv??time),0,.05);CH.tv=time;for(const b of CH.g){if(b.dv>=1)continue;const dx=b.x-eyeW[0],dz=b.z-eyeW[2],d=Math.hypot(dx,dz),al=dx*lookW[0]+dz*lookW[2],bh=al<-3||d>12&&al<d*.3;if(d>320||bh&&d>22)continue;const y=gy(b.x,b.z),c=b.c_;Object.assign(c.p,{mt:b.mt,hs:b.mt?b:null,x:b.x,y,z:b.z,vx:b.vx,vz:b.vz,sp:b.mt?0:b.sp,sw:b.sw,yaw:PI-(b.face??b.h)});c.s.by=b.h;const q=HR.copy(c,d<16?dt:0),o={u:{},hr:2,d,b:bh,so:d<(b.mt?1.5:.8),dv:b.dv,i:b.i,y,B:q.B,S:q.S,W:q.W};if(b.mt){HX=b;poseH(b.x,b.z,b.h,b.ph,cl(b.sp/8));o.H=B.slice();o.hc=b.c}vis.push(o)}}
// свет: столбы на месте появления, волна по траве и вихрь вокруг баатыра
function chFx(){const o=[];if(!CH.on)return o;const t=CH.t,q=(x,y,z,s,a,c=[.55,.95,1.7])=>{if(Math.hypot(x-eyeW[0],y-eyeW[1],z-eyeW[2])>1.3)o.push({x,y,z,s,c,a,k:1,r:0,l:1,m:1})};
 if(t<2.6){const g=gy(pl.x,pl.z)+(pl.jp||0),A=cl(t*4)*cl((2.5-t)*1.5);for(let i=0;i<46;i++){const h=((i*.618)%1+t*.7)%1,a=i*i*1.37+t*(4+i%3)+h*5,r=(1.25-.55*h)*(.75+.5*((i*.37)%1))+(pl.mt?.8:0);q(pl.x+Math.sin(a)*r,g+h*(pl.mt?4:3.1),pl.z+Math.cos(a)*r,.022+.014*(i%3),A*(1-h*.7),[1.5,1.9,2.4])}
  const w=t*13;if(w<20)for(let i=0;i<64;i++){const a=i/64*6.283,x=CH.x+Math.sin(a)*w,z=CH.z+Math.cos(a)*w;q(x,gy(x,z)+.25,z,.5,.2*(1-w/20))}
  for(const b of CH.g){const l=t-b.at0+.15;if(l<0||l>1)continue;const a=Math.sin(l*PI)*.13;for(let j=0;j<5;j++)q(b.x,gy(b.x,b.z)+.4+j*(.8+l*.9),b.z,.55-j*.06,a*(1-j*.15))}}
 return o}
// урон и убийства героя ускоряют перезарядку всех сил: удар — до 2 с, убийство — ещё 5 с
function chPow(d,k){const s=Math.min(2,d*.05)+(k?5:0);CH.pw=Math.min(1,(CH.pw||0)+(k?1:.45));if(!CH.on)CH.cd=Math.max(0,CH.cd-s);if(!eg.fk.length)eg.fc=Math.max(0,eg.fc-s);if(!(eg.tw>0))eg.tc=Math.max(0,eg.tc-s);if(!eg.st)eg.cd=Math.max(0,eg.cd-s);pl.cd=pl.cd.map(v=>v-s*.5)}
function chHud(d){{const g=CH.pw>.03?CH.pw:0;if(g!=d.g_){d.g_=g;d.parentNode.style.filter=g?'brightness('+(1+g*.9).toFixed(2)+')':''}}const a=CH.on&&CH.t<CHT;d.style.display=chOk()?'':'none';d.style.background=a?'#1f5f8ecc':'';d.children[2].style.height=(a?0:CH.cd/CHC*100)+'%'}
