// ================= пока игрок летит беркутом, баатыр сам бежит за ним и рубится
const AV={t:0,sk:0,x:0,z:0,sx:0,sd:1,m:0,wp:-1,u:null,k:0};
function avOn(){return eg.on&&stage>0&&stage<8&&!over&&!won&&!kb.on&&!at.on&&!ay.on}
function avEnd(){if(AV.wp>=0){pl.wp=AV.wp;AV.wp=-1}AV.u=null;AV.on=0}
function avStep(dt){if(!avOn())return;if(!AV.on){AV.on=1;AV.sx=AV.t=0;AV.x=pl.x;AV.z=pl.z;if(pl.wp==1){AV.wp=1;pl.wp=0}}
 AV.m-=dt;AV.sk-=dt;AV.t+=dt;const D=Math.hypot(eg.x-pl.x,eg.z-pl.z),mt=pl.mt,far=D>70,see=far?7:mt?20:17;
 // ближайший враг, при равных — тот, что по пути к беркуту
 let q=null,m=1e9,n3=0,n6=0;const H=PI-pl.yaw;for(const u of us){if(!u.team||u.st=='dead'||u.st=='watch')continue;const dx=u.x-pl.x,dz=u.z-pl.z,d=Math.hypot(dx,dz);if(d<3.3)n3++;if(d<6)n6++;if(d>see)continue;const s=d+Math.abs(wrap(Math.atan2(dx,dz)-H))*(mt?4:.8)+Math.hypot(u.x-eg.x,u.z-eg.z)*.05-(u==AV.u?1.2:0);if(s<m){m=s;q=u}}AV.u=q;
 let gx=eg.x,gz=eg.z,go=0,run=0;
 if(q){const d=Math.hypot(q.x-pl.x,q.z-pl.z),re=(pl.wp==2?3.2:2.45)+(mt?.6:0)+(q.horse?.5:0);gx=q.x;gz=q.z;go=mt||d>re-.35;run=mt?d>9:d>4.5;
  // видит замах: отбивает, а от тяжёлого уходит
  const w=ctFind(.16);if(w&&w!=AV.w){AV.w=w;if(w.heavy&&!mt){key.KeyA=1;pl.dodge=Math.min(pl.dodge,-.3);dodge();key.KeyA=0}else if(!w.heavy&&Math.random()<.85){clang(vol(pl.x,pl.z));sparks((w.x+pl.x)/2,pl.y+1.45,(w.z+pl.z)/2,10);w.st='stag';w.t=0;w.sd=w.v==2?.9:1.3;CT.iv=time+.3}}
  const a=Math.abs(wrap(Math.atan2(q.x-pl.x,-(q.z-pl.z))-pl.yaw));if(AV.sk<0&&!pl.sw&&n6){if(n3>3&&pl.cd[0]<=0){skill(0);AV.sk=.8}else if(n6>4&&pl.cd[1]<=0){skill(1);AV.sk=1}}
  if(!pl.sw&&d<re+.25&&a<(mt?1.2:.55))swing()}
 else{const s=mt?11:6;go=D>s;run=D>(mt?26:13);if(!mt&&D>38&&AV.m<0&&pl.hs){AV.m=2.5;if(!pl.hs.call)mount()}}
 // упёрся — обходит боком
 if(AV.t>1){const l=Math.hypot(pl.x-AV.x,pl.z-AV.z);if(AV.go&&l<.7&&!(q&&!mt)){AV.sx=1.3;AV.sd*=-1}AV.t=0;AV.x=pl.x;AV.z=pl.z}AV.sx-=dt;AV.go=go;
 const to=Math.atan2(gx-pl.x,-(gz-pl.z))+(AV.sx>0?1.3*AV.sd:0),df=wrap(to-pl.yaw);if(go||Math.abs(df)>.3||q)pl.yaw+=cl(df,-dt*(mt?3.2:9),dt*(mt?3.2:9));pl.pit=mix(pl.pit,-.05,Math.min(1,dt*3));
 if(go)key.KeyW=1;if(go&&run)key.ShiftLeft=1}
