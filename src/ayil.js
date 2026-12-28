// ================= айыл: люди живут своей жизнью и говорят друг с другом; чүкө, күрөш, кыз куумай
const ay={on:0,md:'walk',want:0,cv:[],cam:null,t:0,N:null,pl:9,ret:0};WX[9]={...WX[0]};TT[9]=['Айыл','Подойди к человеку или к игре и нажми F'];
Object.assign(SAY,{
// слова хану: по роду занятий
ayu:[['Арыба, ханым! Темир кызып турат.','Не уставай, мой хан! Железо раскалено.'],['Кылычты курч, найзаны бекем кылам.','Сабля будет острой, копьё крепким.']],
ayw:[['Арыба, ханым! Кымыз ичип кет.','Не уставай, мой хан! Выпей кымыза.'],['Шырдак тойго чейин бүтөт.','Шырдак будет готов к тою.']],
ayk:[['Мен да хандай чабам!','Я тоже буду скакать, как хан!'],['Чүкө ойнойлу, байке!','Давай играть в чүкө!']],
aye:[['Элиң тынч болсун, балам.','Пусть народ твой живёт в мире, сынок.'],['Эл бирикмейинче, душман тынбайт.','Пока народ не объединится, враг не уймётся.']],
aym:[['Аттар семиз, жайыт жакшы.','Кони сыты, пастбище хорошее.'],['Чакырсаң, жигиттер даяр!','Позовёшь — джигиты готовы!']],
ayz:[['Кармап көр, жигит!','Попробуй догони, джигит!']],ayo:[['Мага жеттиң, жигит!','Догнал ты меня, джигит!']],ayj:[['Эми сен кач!','А теперь ты убегай!']],
ayb:[['Белинен бекем карма!','Крепче держи за пояс!'],['Көтөр, көтөр!','Поднимай, поднимай!'],['Жамбашка ал!','Бери на бедро!']],ayc:[['Ханды атты!','Хана выбил!'],['Мээлеп ат!','Целься лучше!']]});
// разговоры: [кто, кто, когда, реплики по очереди]
const AYD=[
['e','m',0,[['Мал-жан аманбы, балам?','Целы ли скот и люди, сынок?'],['Баары аман, ата.','Все целы, отец.'],['Жайытты үнөмдөгүлө, кыш узун.','Берегите пастбище, зима длинная.']]],
['w','w',0,[['Кызың чоңоюп калыптыр.','Дочка-то твоя выросла.'],['Ооба, быйыл он сегизге чыкты.','Да, в этом году восемнадцать.'],['Кыз куумайда бир жигит жетип калыптыр!','В кыз куумай её один джигит почти догнал!'],['Камчы жегенин айтпайсыңбы!','А про то, как он камчу получил, молчишь!']]],
['c','c',0,[['Менин томпоюм сеникинен оор!','Мой томпой тяжелее твоего!'],['Жүр, чүкө атабыз!','Пошли играть в чүкө!'],['Утулсаң, бир чүкөңдү бересиң.','Проиграешь — отдашь один альчик.'],['Макул, бирок алдабайсың!','Ладно, только без обмана!']]],
['w','c',0,[['Балам, козуларды карадыңбы?','Сынок, за ягнятами присмотрел?'],['Карадым, апа, баары короодо.','Присмотрел, мама, все в загоне.'],['Азамат! Кел, каймак же.','Молодец! Иди, поешь сливок.']]],
['m','u',0,[['Уста, кылычым мокоп калды.','Мастер, сабля моя затупилась.'],['Калтыр, кечке чейин курчутуп берем.','Оставь, до вечера наточу.'],['Акысына эмне берейин?','Что дать за работу?'],['Бир кой жетет, дос.','Одной овцы хватит, друг.']]],
['m','m',0,[['Күрөшкө чыгасыңбы?','Выйдешь бороться?'],['Чыгам. Курумду бекем байладым.','Выйду. Пояс уже крепко завязал.'],['Белинен алсаң, дароо көтөр!','Возьмёшь за пояс — сразу поднимай!'],['Көрөбүз, ким жыгылаарын!','Посмотрим, кто упадёт!']]],
['e','c',0,[['Жети атаңды билесиңби, балам?','Знаешь ли своих семерых предков, сынок?'],['Билем, ата! Санап берейинби?','Знаю, дедушка! Перечислить?'],['Сана, каралдым.','Перечисли, родной.'],['Ой, бирөөнүн атын унутуп калдым...','Ой, одного имя забыл...']]],
['w','e',0,[['Кымыз ичиңиз, ата.','Выпейте кымыза, отец.'],['Даамы жакшы экен, кызым.','Вкусный, дочка.'],['Жаңы эле бышып бүттү.','Только что взбили.'],['Колуң берекелүү болсун.','Пусть руки твои приносят достаток.']]],
['w','w',0,[['Бул оюм эмнени билдирет?','Что значит этот узор?'],['Кочкор мүйүз — берекенин белгиси.','Бараний рог — знак достатка.'],['Кызылын көбүрөөк кошолу.','Давай добавим побольше красного.'],['Макул, тойго чейин бүтүрөбүз.','Хорошо, до тоя закончим.']]],
['m','m',0,[['Карышкыр көрүндүбү?','Волков видел?'],['Түндө экөө келди, иттер кууп жиберди.','Ночью двое приходили, собаки прогнали.'],['Бүгүн мен да кайтарам.','Сегодня и я посторожу.'],['Жакшы, от жагып коёбуз.','Хорошо, костёр разожжём.']]],
['e','e',0,[['Белиң кандай, курдаш?','Как спина, ровесник?'],['Атка минсем, оорубайт.','Когда на коне, не болит.'],['Жаш кезибизде улакты биз алчубуз!','В молодости улак мы забирали!'],['Эми балдар алсын.','Теперь пусть берут дети.']]],
['u','c',0,[['Жакын келбе, учкун чачырайт!','Не подходи, искры летят!'],['Мен да уста болом!','Я тоже стану кузнецом!'],['Анда көрүктү басып тур.','Тогда качай мехи.']]],
// чем живёт держава
['m','m','war',[['Душман чек арага келиптир.','Говорят, враг подошёл к границе.'],['Атымды токуп койдум.','Я коня уже оседлал.'],['Хан чакырса, даярбыз.','Позовёт хан — мы готовы.']]],
['w','m','war',[['Согушка барасыңбы?','На войну пойдёшь?'],['Барам. Элди ким коргойт?','Пойду. Кто защитит народ?'],['Аман кел.','Возвращайся живым.']]],
['e','m','win',[['Мал арыктап баратат.','Скот худеет.'],['Кар калың түштү, ата.','Снег глубокий выпал, отец.'],['Жылуу өрөөнгө көчүш керек.','Надо кочевать в тёплую долину.'],['Хан айтса, эртең эле көчөбүз.','Скажет хан — завтра же откочуем.']]],
['w','w','hun',[['Азык азайып калды.','Еды осталось мало.'],['Балдарга сүт жетсин.','Лишь бы детям молока хватило.'],['Хан кампаны ачат дешет.','Говорят, хан откроет амбар.']]],
['w','e','brn',[['Хандын үйүндө бала төрөлүптүр!','В доме хана ребёнок родился!'],['Өмүрү узун болсун!','Пусть живёт долго!'],['Бешик той болобу?','Будет праздник колыбели?'],['Болот, эл чогулат.','Будет, народ соберётся.']]],
['e','m','new',[['Жаңы хан такка отурду.','Новый хан сел на престол.'],['Атасындай акылдуу болсо экен.','Был бы мудрым, как отец.'],['Элди бириктирсе, калганы оңолот.','Объединит народ — остальное наладится.']]],
['m','w','spr',[['Нооруз келди, сүмөлөк бышабы?','Нооруз пришёл, сүмөлөк варите?'],['Түнү бою аралаштырдык.','Всю ночь мешали.'],['Жыты айылга жайылды!','Запах на весь айыл!']]],
['m','m','baz',[['Кербен келиптир.','Караван пришёл.'],['Жибек алып келишкенби?','Шёлк привезли?'],['Жибек да, туз да бар.','И шёлк, и соль есть.'],['Кийизге алмашалы.','Обменяем на войлок.']]],
['e','c','tas',[['Ташта эмне жазылганын окуй аласыңбы?','Прочтёшь, что на камне написано?'],['«Элиме тойбодум» деп жазылыптыр.','Написано: «Народом своим не насладился».'],['Аны бабаң калтырган, унутпа.','Это оставил твой предок, не забывай.']]]];
AYD.forEach((d,i)=>SAY['ayd'+i]=d[3]);
const ayC={kur:[-8,19],chu:[9,20],kyz:[23,24],atc:[-24,24],kbo:[0,13]},AYS=[['kur','Күрөш: выйти на пояса'],['chu','Чүкө атуу: сыграть'],['kyz','Кыз куумай: догнать девушку'],['atc','Ат чабыш: скачки'],['kbo','Көк бөрү']];
const L0_=[[.02,.08,.07],[.02,.08,.07]],LX_=[[1.45,2.3,.8],[1.45,2.3,.8]],LK_=[[.92,2.45,.14],[.92,2.45,.14]],LW_=[[.42,.5,.24],[-.1,.45,.24]];
const AYH=()=>{// вещи айыла
 const m={},g=(k)=>m[k]=mk();ball(5,0,-.02,.28,.045,.05,.09,5,[.12,.12,.13],{n:8});tube(5,[[0,0,-.12],[0,0,.3]],.013,6,WD);g('ham');
 loft(0,[[-.2,.24],[.42,.2],[.44,0]],6,[.3,.2,.12],{n:12});loft(0,[[.44,.09],[.52,.07],[.6,.08],[.66,.17],[.72,.18],[.725,0]],5,[.1,.1,.11],{n:8});tube(0,[[.1,.69,0],[.42,.7,0]],t=>.07*(1-t)+.01,5,[.1,.1,.11]);tube(0,[[-.12,.745,.02],[.2,.745,.02]],.018,5,[2.6,.7,.12]);g('anv');
 loft(0,[[0,.3],[.12,.36],[.6,.3],[.95,.17],[1.1,.13],[1.12,.1]],2,[.3,.17,.09],{n:18});for(const y of[.35,.72])loft(0,[[y,.355-y*.08],[y+.04,.36-y*.08],[y+.06,.35-y*.08]],2,[.14,.07,.04],{n:18});g('sab');tube(0,[[0,.2,0],[0,1.75,0]],.02,6,WD);ball(0,0,1.76,0,.035,.035,.035,6,[.6,.12,.06]);g('stk');
 tube(0,[[-1.5,0,0],[1.5,0,0]],.17,7,[.66,.58,.46],{n:16});for(let i=-3;i<4;i++)loft(0,[[i*.45,.172],[i*.45+.03,.18],[i*.45+.06,.172]],2,[.3,.18,.1],{n:14,m:RZ(PI/2)});g('rol');
 {const rug=(w,l,c,b)=>{const P=[],U=[];for(let j=0;j<=6;j++)for(let i=0;i<=6;i++){P.push([(i/6-.5)*w,.035+Math.sin(i*2+j)*.006,(j/6-.5)*l]);U.push([i*w/6,j*l/6])}grid(P,U,6,6,7,c,0);for(const s of[-1,1]){tube(0,[[s*w/2,.03,-l/2],[s*w/2,.03,l/2]],.03,7,b,{n:6});tube(0,[[-w/2,.03,s*l/2],[w/2,.03,s*l/2]],.03,7,b,{n:6})}
  for(let j=0;j<3;j++)for(const s of[-1,1]){const z=(j-1)*l*.29,q=[];for(let k=0;k<=12;k++){const a=k/12*5.2,r=.2*(1-k/15);q.push([s*(.34+Math.sin(a)*r)*w/2.2,.05,z+Math.cos(a)*r])}tube(0,q,.03,7,b,{n:5,fl:.5});tube(0,[[0,.05,z-.2],[s*.2*w/2.2,.05,z],[0,.05,z+.2]],.026,7,b,{n:5,fl:.5})}};rug(2.4,1.6,[.5,.05,.035],[.75,.68,.55]);g('rug');rug(2,1.3,[.06,.1,.26],[.72,.45,.14]);g('rg2')}
 // чүкө: косточка с перехватом; томпой; хан
 const bone=(s,c)=>{loft(0,[[0,0],[.012,.3],[.12,.36],[.3,.3],[.42,.34],[.5,.3],[.52,0]].map(q=>[q[0]*s,q[1]*s,q[1]*s*1.65]),6,c,{n:8});for(const e of[-1,1])ball(0,0,.3*s,e*.44*s,.27*s,.24*s,.2*s,6,c,{n:8})};bone(.17,[.86,.78,.6]);g('b0');bone(.2,[.62,.09,.05]);g('b1');bone(.23,[.2,.13,.08]);g('b2');
 {const q=[];for(let i=0;i<=48;i++){const a=i/48*2*PI;q.push([Math.sin(a),0,Math.cos(a)])}m.ring=(R0,x,z,c)=>{tube(0,q.map(v=>[x+v[0]*R0,gy(x+v[0]*R0,z+v[2]*R0)+.02,z+v[2]*R0]),.035,12,c,{n:6,fl:.5});return mk()}}
 m.r1=m.ring(2,...ayC.chu,[.8,.75,.66]);m.r2=m.ring(4.2,...ayC.kur,[.55,.08,.05]);
 {const[x,z]=ayC.kyz,y=gy(x,z);tube(0,[[x,y-.3,z],[x,y+3.6,z]],.035,6,WD);const A=[],B_=[];for(let j=0;j<=4;j++)for(let i=0;i<=8;i++){A.push([x+.03+i*.13,y+3.5-j*.19,z+Math.sin(i*.8)*.08]);B_.push([i*.13,j*.19])}grid(A,B_,8,4,9,[.75,.12,.3],0);m.fl=mk()}
 kalpak();m.kp=mk();return m};
let AYM=null;
function ayStart(){if(ay.on)ayLeave();ay.on=1;ay.N=npcs;ay.t=0;ay.cv=[];ay.cam=null;ay.md='walk';ay.K=ay.G=null;ay.pl=9;ay.sp=0;ay.nx=2;if(!AYM)AYM=AYH();
 const pc=[[.42,.06,.05],[.1,.2,.28],[.4,.26,.09],[.26,.08,.17],[.12,.23,.13],[.36,.31,.24]],vs=[[.12,.05,.05],[.1,.12,.2],[.3,.2,.1],[.45,.4,.32]];let id=0;const N=npcs=[],
 add=(ro,nm,k,x,z,h,o={})=>{const n={tm:0,k,ro,nm,px:x,pz:z,ph_:h,x,z,hx:x,hz:z,h,r:1,ph:R(6),sp:0,t:R(4,14),s:k==1?R(.6,.7):R(.95,1.03),c1:pc[id%6],c2:vs[id%4],say:9,cr:0,st:'post',k1:R(.7,1.2),id:id++,...o};N.push(n);return n},to=(x,z,a,b)=>Math.atan2(a-x,b-z);
 const cir=(x,z,r,a)=>{const X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r;return[X,Z,to(X,Z,x,z)]};
 add('u','Токтогул уста',3,-5.4,32.6,PI/2,{jb:'ham',fix:1});add('w','Бермет',0,4.7,31.5,0,{jb:'felt',fix:1});add('w','Гүлайым',0,5.7,31.5,0,{jb:'felt',fix:1});add('w','Айша',0,6.7,31.5,0,{jb:'felt',mai:1});add('w','Сайкал',0,16.6,36.6,-1.2,{jb:'churn'});
 add('w','Каныкей апа',0,...cir(11,42,1.7,2.6),{jb:'cook'});
 for(const[i,nm]of['Жакып ата','Көкө ата','Байбура ата'].entries())add('e',nm,2,...cir(-13,39,2.1,1.9+i*.85),{jb:'sit',fix:i<2});
 add('e','Манасчы Ырамандын уулу',2,...cir(11,42,2.2,PI+.3),{jb:'man',fix:1});
 for(const[i,nm]of['Эркин','Темир','Айбек'].entries())add('c',nm,1,...cir(...ayC.chu,2.7,1.4+i*1.1),{jb:'kid'});add('c','Алтынай',1,2,36,0,{jb:'run'});add('c','Бекзат',1,-2,35,0,{jb:'run'});
 for(const[i,nm]of['Чубак','Сыргак','Алмаз','Кубат'].entries())add('m',nm,3,...cir(...ayC.kur,5,2.2+i*.75),{jb:'idle'});
 add('m','Малчы Дөөлөт',3,27,28,-1,{jb:'idle'});add('m','Семетей',3,-12,28,.6,{jb:'idle'});add('w','Жаңыл',0,-7,40,1,{jb:'idle',mai:1});
 ay.wa=add('m','Балбан Күчтүү',3,ayC.kur[0]+.45,ayC.kur[1],-PI/2,{jb:'gr',fix:1,mut:1});ay.wb=add('m','Балбан Мендирман',3,ayC.kur[0]-.45,ayC.kur[1],PI/2,{jb:'gr',fix:1,mut:1});ay.op=N.find(n=>n.nm=='Чубак');
 us=[];pl.mt=false;pl.eh=0;pl.x=0;pl.z=27;pl.yaw=PI;pl.pit=-.06;pl.y=gy(0,27);Object.assign(pl.hs,{x:3.6,z:25,h:.6,sp:0,call:0});sheep.forEach((q,i)=>{q.x=27+(i%4)*1.7+R(-.6,.6);q.z=29+(i>>2)*1.8+R(-.6,.6)});
 if(ay.want){const w=ay.want;ay.want=0;ayGame(w)}}
function ayLeave(){if(!ay.on)return;ay.on=0;npcs=ay.N;ay.cam=null;for(const i of['ayh','ayk'])$(i).style.display='none';document.querySelectorAll('.ayb').forEach(b=>b.style.display='none')}
// ---- о чём говорят: зависит от дел державы
function ayCond(c){if(!c)return 1;const S=DL.S;if(!S||!S.dy)return 0;return c=='war'?Object.keys(S.W).some(k=>k.split('|').includes('kg')):c=='win'?DL.season()==3:c=='spr'?DL.season()==0:c=='hun'?S.hun!=null&&S.t-S.hun<3:c=='brn'?S.born!=null&&S.t-S.born<4:c=='new'?S.nk!=null&&S.t-S.nk<4:c=='baz'?DL.all('baz')>0:c=='tas'?DL.all('tas')>0:0}
function ayPick(a,b){const L=[];AYD.forEach((d,i)=>{if(!ayCond(d[2]))return;const w=(d[2]?3:1)/(1+(d.u||0)*2);if(d[0]==a.ro&&d[1]==b.ro)L.push([i,a,b,w]);else if(d[0]==b.ro&&d[1]==a.ro)L.push([i,b,a,w])});let s=L.reduce((x,l)=>x+l[3],0)*Math.random();for(const l of L)if((s-=l[3])<=0)return l;return L[0]}
const ayFree=n=>!n.cv&&!n.mut&&n.st=='post'&&!(n.tl>time);
function ayTalkStep(dt){ay.nx-=dt;if(ay.nx<0&&ay.md=='walk'){ay.nx=R(1.2,2.6);if(ay.cv.length<5){const M_=npcs.filter(n=>ayFree(n)&&!n.fix&&n.t<0).sort(()=>Math.random()-.5);for(const a of M_){const B_=npcs.filter(n=>n!=a&&ayFree(n)&&Math.hypot(n.x-a.x,n.z-a.z)<30&&ayPick(a,n)).sort(()=>Math.random()-.5);if(!B_.length)continue;const b=B_[0],[i,p,q]=ayPick(a,b);AYD[i].u=(AYD[i].u||0)+1;const c={i,p,q,a,b,k:-1,t:0};a.cv=b.cv=c;a.st='go';a.lt=0;ay.cv.push(c);break}}}
 for(const c of ay.cv){const{a,b}=c,L=AYD[c.i][3];if(c.k<0){const d=Math.hypot(a.x-b.x,a.z-b.z);a.lt+=dt;a.tx=b.x+Math.sin(b.h)*1.15;a.tz=b.z+Math.cos(b.h)*1.15;if(d<1.75){c.k=0;c.t=.7;a.st='cv';c.n=0}else if(a.lt>26)c.end=1}else if((c.t-=dt)<0){if(c.n<L.length){const n=c.n%2?c.q:c.p,l=L[c.n++];n.l=l;c.t=1.5+l[0].length*.062;n.lt_=time+c.t;c.sp=n;if(!TEST&&play&&Math.hypot(n.x-pl.x,n.z-pl.z)<7&&ay.md=='walk')voPlay(l[0],n.nm)}else c.end=1}
  if(c.end){for(const n of[a,b]){n.cv=0;n.t=R(9,24);if(n.st!='post')n.st='back'}}}ay.cv=ay.cv.filter(c=>!c.end)}
function ayStep(dt){if(!ay.on||dt<=0)return;ay.t+=dt;for(const n of npcs){n.t-=dt;let sp=0,h=n.h;const me=n.tl>time;
  if(me)h=Math.atan2(pl.x-n.x,pl.z-n.z);else if(n.st=='go'||n.st=='back'||n.st=='rn'){const X=n.st=='back'?n.px:n.tx,Z=n.st=='back'?n.pz:n.tz,x=X-n.x,z=Z-n.z,d=Math.hypot(x,z);if(d<(n.st=='back'?.18:.3)){if(n.st!='go'){n.st='post';n.t=n.jb=='run'?R(.4,3):R(6,20)}}else{h=Math.atan2(x,z);sp=(n.k==1?n.jb=='run'?2.9:1.7:n.k==2?.85:1.25)*Math.min(1,d*1.5+.25)}}
  else if(n.cv&&n.cv.k>=0){const o=n.cv.a==n?n.cv.b:n.cv.a;h=Math.atan2(o.x-n.x,o.z-n.z)}else if(n.st=='post'){h=n.ph_;if(n.jb=='run'&&n.t<0&&!n.cv&&Math.random()<.8){const a=R(6.28),r=R(2,7);n.tx=n.px+Math.sin(a)*r;n.tz=n.pz+Math.cos(a)*r;n.st='rn'}}
  // те, кто сидит за делом, поворачивают только голову
  n.lk=wrap(h-n.h);if(!(n.fix&&n.jb!='ham')||me&&n.jb=='idle')n.h+=cl(wrap(h-n.h)*5,-4,4)*dt;n.sp=mix(n.sp,sp,Math.min(1,dt*6));n.x+=Math.sin(n.h)*n.sp*dt;n.z+=Math.cos(n.h)*n.sp*dt;n.ph+=dt*(n.sp*2.6/n.s+.5);if(n.sp>.2&&n.st!='post')obs(n,.3);
  const d=Math.hypot(n.x-pl.x,n.z-pl.z);if(n.jb=='ham'&&!n.cv&&!me){n.hq=(n.hq||0)+dt*.95;if(n.hq>=1){n.hq-=1;sparks(n.x+.85,gy(n.x,n.z)+.78,n.z,d<30?7:2);const v=.5/(1+d*.14),k=R(.96,1.04);[2350,3710,5480].forEach((f,i)=>tone(f*k,f*k*.99,.34-i*.08,.07*v/(1+i*.6)))}}
  if(n.jb=='churn'&&n.st=='post'&&d<14){const b=Math.floor(time*1.15);if(b!=n.cb){n.cb=b;hiss(420,1.2,.22,.1/(1+d*.3))}}}
 ayTalkStep(dt);if(ay.md=='walk')ayWalk(dt);else if(ay.md=='chu')chuStep(dt);else kurStep(dt)}
function ayWalk(dt){let b=null,bd=2.3;ay.nr=null;for(const[k,t]of AYS){const d=Math.hypot(ayC[k][0]-pl.x,ayC[k][1]-pl.z)-(k=='kur'?4:k=='chu'?1.9:0);if(d<(k=='kur'||k=='chu'?1.1:1.8)&&!pl.mt)ay.nr=[k,t]}for(const n of npcs){const d=Math.hypot(n.x-pl.x,n.z-pl.z);if(!n.mut&&d<bd&&!pl.mt){bd=d;b=n}}ay.np=b}
// хан заговорил с человеком
function ayAsk(n){const k={u:'ayu',w:'ayw',c:'ayk',e:'aye',m:'aym'}[n.ro],L=SAY[k],l=L[(n.ai=(n.ai??-1)+1)%L.length];if(n.cv){n.cv.end=1}n.l=l;n.lt_=time+2+l[0].length*.06;n.tl=n.lt_;if(!TEST&&play)voPlay(l[0],n.nm)}
function ayGame(k){audio();if(k=='chu')chuStart();else if(k=='kur')kurStart(0);else if(k=='kyz'){at.kzq=1;at.ry=1;begin(9);wx={...wxT(8)}}else if(k=='atc'){at.ry=1;begin(9);wx={...wxT(8)}}else if(k=='kbo'){begin(8);wx={...wxT(7)}}}
function ayKey(c){if(c=='KeyP')return mTog();if(ay.md!='walk'){if(c=='KeyF'&&!DM.ty)return ayBack();if(ay.md=='kur')kurKey(c);return}if(c=='KeyF'){if(ay.nr&&!(ay.np&&Math.hypot(ay.np.x-pl.x,ay.np.z-pl.z)<1.3))ayGame(ay.nr[0]);else if(ay.np)ayAsk(ay.np);else mount()}if(c=='Space')dodge()}
function ayMouse(b,d){if(ay.md=='chu')chuMouse(b,d);else if(ay.md=='kur'&&d&&!b)kurKey('Space')}
function ayBack(){const c=ay.md=='chu'?ayC.chu:ayC.kur;ay.md='walk';ay.cam=null;ay.K=ay.G=null;for(const n of npcs)if(n.kp){n.kp=0;n.x=n.px;n.z=n.pz;n.h=n.ph_;n.st='post'}pl.x=c[0]+(ay.md0=='kur'?0:3);pl.z=c[1]+5.6;pl.yaw=PI;pl.pit=-.05;pl.y=gy(pl.x,pl.z);pl.vx=pl.vz=0}
// конец игры: место уходит на карту или остаёмся в айыле
function ayEnd(p){ay.pl=p;if(DM.ty){won=true;stT=9}else ayBack()}
// ---- позы за делом
const ayR=(n,H,o)=>{const y=gy(n.x,n.z)+H*n.s;poseW(M(T(n.x,y,n.z),RY(n.h),S(n.s)),{sp:0,nm:1,ph:0,a:0,lean:.05,tw:0,hip:0,hy:0,nod:0,arm:[.12,.14,.25,0,0],sh:[.12,.14,.25,0,0],lg2:L0_,...o})};
function ayPose(n){if(n.kp){kurPose(n);return 1}if(n.sp>.12)return 0;const t=time,p=n.id*1.7,sp=n.lt_>t,cv=n.cv&&n.cv.k>=0,at_=n.tl>t,talk=cv||at_,g=sp?1:0;n.g_=mix(n.g_||0,g,.12);const q=n.g_,ls=talk&&!sp,hy=cl(n.lk||0,-1,1)*.85+Math.sin(t*.5+p)*.08*(talk?0:1),nod=(ls?.07*Math.max(0,Math.sin(t*2.3+p)):0)+q*.05*Math.sin(t*5+p),
 A=[mix(.15,.95+.38*Math.sin(t*2.6+p),q),mix(.14,.2+.18*Math.sin(t*1.9+p),q),mix(.3,1.25+.35*Math.sin(t*3.1+p),q),0,0],B_=[mix(.15,.6+.3*Math.sin(t*2.1+p+1),q),mix(.14,.22,q),mix(.3,1.1+.3*Math.sin(t*2.7+p),q),0,0],j=n.jb,post=n.st=='post';
 if(j=='ham'&&!cv&&!at_){const h=n.hq||0,u=h<.62?ss(0,.62,h):1-Math.pow((h-.62)/.38,2.4);ayR(n,.93,{lean:.3+.1*(1-u),tw:-.2*u,nod:.2,arm:[mix(.72,2.35,u),.12,mix(.55,1.45,u),0,0],sh:[.95,.1,.5,0,0],lg2:LW_});n.hm=bm(5);return 1}n.hm=null;
 if(post&&j=='felt'){const w=Math.sin(t*2.2+Math.floor(p)*0);ayR(n,.34,{lean:.42+.2*w,hy:hy*.6,nod:.1+nod,arm:q>.3?A:[1.35+.25*w,.12,.45-.3*w,0,0],sh:[1.35+.25*w,.12,.45-.3*w,0,0],lg2:LK_});return 1}
 if(post&&j=='churn'&&!talk){const w=Math.sin(t*1.15*2*PI);ayR(n,.94,{lean:.16+.06*w,nod:.12,arm:[1.25+.3*w,.0,.85-.35*w,0,0],sh:[1.1+.3*w,.02,.95-.35*w,0,0]});return 1}
 if(post&&j=='cook'){const w=t*1.6;ayR(n,.93,{lean:.3,hy:hy*.7,nod:.15+nod,arm:q>.4?A:[.95+.1*Math.sin(w),.05+.12*Math.cos(w),.55+.1*Math.sin(w),0,0],sh:q>.4?B_:[.3,.2,.9,0,0]});return 1}
 if(post&&j=='sit'){ayR(n,.15,{lean:.12+.03*Math.sin(t*.8+p),hy,nod,arm:q>.05?A:[.75,.2,.85,0,0],sh:q>.05?B_:[.75,.2,.85,0,0],lg2:LX_});return 1}
 // манасчы: качается и ведёт рассказ руками
 if(j=='man'){const w=Math.sin(t*1.9),v=Math.sin(t*.63+1);ayR(n,.15,{lean:.1+.12*w,tw:.18*v,hy:.3*v,nod:-.08+.08*w,arm:[1.25+.55*Math.sin(t*1.3),.25+.3*v,.7+.4*Math.sin(t*1.9+1),0,0],sh:[1.1+.5*Math.sin(t*1.3+2),.25-.25*v,.8+.4*w,0,0],lg2:LX_});return 1}
 if(post&&j=='kid'){ayR(n,.34,{lean:.32,hy,nod:.12+nod,arm:q>.05?A:[.9+.15*Math.sin(t*1.4+p),.1,.7,0,0],sh:[.6,.2,.9,0,0],lg2:LK_});return 1}
 if(j=='gr'){const w=Math.sin(t*1.5)*.18*(n==ay.wa?1:-1);n.sw=w;grip(n,w,0);return 1}
 const hp=(n.id%2?1:-1)*.07;ayR(n,.94,{lean:.05+q*.06,tw:.1*Math.sin(t*.6+p),hip:hp,hy,nod,arm:q>.05?A:n.id%3?[.12,.14,.25,0,0]:[.5,.05,1.5,-.4,0],sh:q>.05?B_:n.id%3==1?[.1,.45,1.2,.6,0]:n.id%3?[.12,.14,.25,0,0]:[.5,.05,1.5,.4,0],lg2:0});return 1}
// ---- күрөш: держатся за пояса, раскачивают и бросают на спину
function grip(n,s,dp){// s — крен корпуса вперёд, dp — присел
 const w=Math.sin(time*2.3+n.id);ayR(n,.86-.16*dp,{lean:.52+s*.55+.12*dp,nod:-.25,hy:.25,tw:.06*w,arm:[.98-s*.2,.05,.62,0,0],sh:[.92-s*.2,-.02,.7,0,0],lg2:[[.5+s*.5+.35*dp,.62+.6*dp,.2],[-.12+s*.5+.45*dp,.5+.75*dp,.2]]})}
function kurStart(r){if(r==0)ay.K={r:0,me:0};const K=ay.K;Object.assign(K,{r,s:0,v:0,ph:'in',t:0,st:1,os:1,na:R(5,7),dip:0,hold:0,tt:0,w:0,sg:0});ay.md=ay.md0='kur';const[x,z]=ayC.kur;const M_=npcs.filter(n=>n.ro=='m'&&!n.mut);for(const n of npcs)if(n.kp){n.kp=0;n.x=n.px;n.z=n.pz;n.h=n.ph_;n.st='post'}
 for(const n of[ay.wa,ay.wb]){n.x=-9999}const o=[M_[0],M_[2],ay.wa][r];for(const c of ay.cv)if(c.a==o||c.b==o)c.end=1;K.o=o;K.p=ay.wb;for(const[n,e]of[[K.p,-1],[o,1]]){n.kp=e;n.x=x+e*.46;n.z=z;n.h=e<0?PI/2:-PI/2;n.sp=0;n.st='post';n.t=99;n.cv=0}K.p.nm='Ты';
 pl.mt=false;title(['Биринчи беттеш','Экинчи беттеш','Финал'][r],'Соперник: '+(r==2?'Балбан Күчтүү':o.nm),2600)}
const kurS=()=>[1.35,1.85,2.3][ay.K.r]*[.85,1,1.15][kb.lv];
function kurStep(dt){const K=ay.K,[x,z]=ayC.kur;K.t+=dt;const a=Math.sin(ay.t*.13)*.16;ay.cam={e:[x+Math.sin(a)*3.1,gy(x,z)+1.32+(K.ph=='thr'?-.25*ss(0,.6,K.t):0),z+Math.cos(a)*3.1+.1],l:[x+(K.ph=='thr'||K.ph=='end'?K.w*.35:0),gy(x,z)+(K.ph=='thr'||K.ph=='end'?mix(1,.62,ss(0,.6,K.ph=='end'?1:K.t)):1.02),z]};pl.x=x;pl.z=z+5.4;pl.vx=pl.vz=0;
 if((K.sg-=dt)<0&&K.ph=='go'){K.sg=R(6,9);say(SAY.ayb,'Болельщик',.9)}
 if(K.ph=='in'){if(K.t>1.7){K.ph='go';K.t=0;drum(1);if(!K.r)hint('Раскачивай соперника: A и D в такт. На сильном наклоне — пробел',5)}return}
 if(K.ph=='go'){const f=(key.KeyD?1:0)-(key.KeyA?1:0),lo=key.KeyS;K.st=cl(K.st+dt*(lo?-.05:f?-.035:.09));K.os=Math.max(.45,K.os-dt*.02);const op=kurS()*K.os;K.v+=(-13.7*K.s-.9*K.v+(lo?.25:1)*f*4*(.55+.45*K.st)-Math.sign(K.v)*Math.min(op,Math.abs(K.v)*6)-(lo?K.v*2.5:0)+Math.sin(ay.t*2.1+K.r)*.6)*dt;K.s=cl(K.s+K.v*dt,-1.15,1.15);
  if(Math.abs(K.s)>.55&&Math.random()<dt*7)dust(x+K.s*.6,z,1,.5);
  if(K.dip>0){K.dip-=dt;if(lo)K.hold+=dt;if(K.dip<=0){if(K.hold>.34){hint('Удержался. Соперник потерял силы',1.8);K.os-=.14;hiss(500,1,.2,.4);K.na=R(4,6.5)}else throw_(-1)}}
  else if((K.na-=dt)<0){K.dip=[1.15,.95,.8][K.r];K.hold=0;hint('Он садится под бросок! Держи S',1.1);hiss(300,1,.25,.4)}return}
 if(K.ph=='thr'){if(!K.th&&K.t>.62){K.th=1;thud(1);shake=.9;dust(x+K.w*.7,z,14,1.3);drum(1)}if(K.t>1.35){K.ph='end';K.t=0;const w=K.w>0;if(w)K.me++;title(w?'Таза жеңиш!':'Жыгылдың',w?(K.r==2?'Ты — балбан всего айыла':'Соперник на лопатках'):'Тебя бросили на спину',2600)}return}
 if(K.ph=='end'&&K.t>2.7){if(K.w>0&&K.r<2)kurStart(K.r+1);else{const p=K.w>0?1:3-K.r+1;ayEnd(p)}}}
function throw_(w){const K=ay.K;K.ph='thr';K.t=0;K.w=w;K.th=0;slowT=.55;whoosh()}
function kurKey(c){const K=ay.K;if(c!='Space'||!K||K.ph!='go'||K.cd>ay.t)return;K.cd=ay.t+.5;if(Math.abs(K.s)>.58&&K.st>.12)throw_(1);else{K.st=Math.max(0,K.st-.22);K.v*=.4;hint(K.st<.15?'Нет сил. Переведи дух':'Рано: раскачай сильнее',1.3);hiss(350,1,.15,.35)}}
function kurPose(n){const K=ay.K,e=n.kp;if(!K)return ayR(n,.94,{});const w=K.w*-e>0;// w: этот бросает
 if(K.ph=='in'){const q=ss(.3,1.4,K.t);n.x=ayC.kur[0]+e*mix(1.5,.46,q);if(q<.95){ayR(n,.93,{lean:.1+.4*q,arm:[.3+.7*q,.25-.2*q,.5,0,0],sh:[.3+.6*q,.25-.25*q,.5,0,0],lg2:[[.3+.2*Math.sin(K.t*6),.4,.15],[.05-.2*Math.sin(K.t*6),.4,.15]]});return}}
 if(K.ph=='in'||K.ph=='go'){const s=K.s*-e;n.x=ayC.kur[0]+e*.46+K.s*.2;grip(n,s*.8,e>0?ss(0,.25,K.dip>0?.3:0)*(K.dip>0?1:0):key.KeyS?.8:0);return}
 const t=K.ph=='end'?1.35:K.t,u=ss(0,.62,t),x0=ayC.kur[0]+e*.46;if(w){n.x=x0+K.w*-0*.1;const b=Math.sin(cl(t/.62)*PI);ayR(n,.88-.18*b,{lean:mix(.55,1.0,u)-.75*b,tw:-.9*u*(1-ss(.9,1.3,t)*.6),arm:[mix(.98,1.5,b)-.5*u,.1,.6,0,0],sh:[mix(.92,1.5,b)-.5*u,.05,.6,0,0],lg2:LW_})}
 else{const b=Math.sin(cl(t/.62)*PI),y=gy(n.x,n.z)+mix(.86,.19,u*u)+.62*b,X=x0-e*u*.25;n.x=x0;poseW(M(T(X+K.w*.35*u,y,ayC.kur[1]+.25*b),RY(n.h+u*.9),RX(-1.52*u),RZ(.9*b),S(n.s)),{sp:0,nm:1,ph:0,a:0,lean:mix(.5,.02,u),tw:.3*b,hy:.3*u,nod:.25*u,hip:0,arm:[mix(1,1.5,b)-.6*u,.2+.7*u,.6*(1-u)+.2,0,0],sh:[mix(1,1.4,b)-.7*u,.2+.75*u,.6*(1-u)+.25,0,0],lg2:[[.5+1*b+.15*u,.5+.9*b,.2+.2*u],[.1+.8*b+.35*u,.45+.8*b+.3*u,.2+.15*u]]})}}
// ---- чүкө: выбить косточки и хана из круга
const chR=2,chXY=(x,z)=>[ayC.chu[0]+x,gy(ayC.chu[0]+x,ayC.chu[1]+z),ayC.chu[1]+z];
function chuStart(){ay.md=ay.md0='chu';const D=[{x:0,z:0,r:.075,m:1.3,k:1,a:R(6)}];for(let i=0;i<6;i++){const a=i*PI/3;D.push({x:Math.sin(a)*.24,z:Math.cos(a)*.24,r:.062,m:1,k:0,a:R(6)})}for(let i=0;i<12;i++){const a=i*PI/6+.2;D.push({x:Math.sin(a)*.52,z:Math.cos(a)*.52,r:.062,m:1,k:0,a:R(6)})}for(const d of D)d.vx=d.vz=d.av=0;
 const o=npcs.find(n=>n.nm=='Эркин'),e=npcs.find(n=>n.nm=='Байбура ата');for(const c of ay.cv)if(c.a==e||c.b==e)c.end=1;ay.G={D,sc:[0,0],tn:0,ph:'aim',an:0,ch:0,dn:0,t:0,sk:null,o:e,hit:0,f:0};Object.assign(e,{kc:1});pl.mt=false;pl.yaw=0;pl.pit=-.46;title('Чүкө атуу','Выбей косточки из круга. Хан в середине стоит пять',3200);hint('A и D — вдоль круга. Зажми мышь и отпусти',4.5)}
function chuMouse(b,d){const G=ay.G;if(!G||b||G.tn||G.ph!='aim')return;if(d)G.dn=1;else if(G.dn){G.dn=0;const f=[Math.sin(pl.yaw),-Math.cos(pl.yaw)];chuThrow(f,2.6+G.ch*6.2);G.ch=0}}
function chuThrow(f,v){const G=ay.G,a=G.tn?G.oa:G.an;G.sk={x:Math.sin(a)*(chR+.12),z:Math.cos(a)*(chR+.12),vx:f[0]*v,vz:f[1]*v,r:.085,m:2.1,a:0,av:R(-14,14),y:.5};G.ph='fly';G.t=0;G.n0=G.sc[G.tn];G.hit=0;whoosh(.6)}
function chuStep(dt){const G=ay.G,[cx,cz]=ayC.chu;G.t+=dt;G.f=Math.max(0,G.f-dt);
 // хан ходит по кругу и целится
 if(!G.tn&&G.ph=='aim'){const s=(key.KeyD?1:0)-(key.KeyA?1:0);if(s){G.an+=s*dt*.7;pl.yaw-=s*dt*.7}if(G.dn){G.ch=Math.min(1,G.ch+dt/1.1)}}
 {const a=G.an,r=chR+.55,x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;pl.x=x+Math.sin(a)*.0;pl.z=z;pl.vx=pl.vz=0;pl.sp=0;pl.pit=cl(pl.pit,-1.1,.2);const e=[x,gy(x,z)+1.16,z],f=[Math.sin(pl.yaw)*Math.cos(pl.pit),Math.sin(pl.pit),-Math.cos(pl.yaw)*Math.cos(pl.pit)];ay.cam={e,l:e.map((v,i)=>v+f[i])}}
 {const o=G.o,a=G.oa??(G.oa=G.an+2.2),r=chR+.75;o.x=cx+Math.sin(a)*r;o.z=cz+Math.cos(a)*r;o.h=a+PI;o.st='post';o.t=99}
 if(G.ph=='fly'){const L=G.sk?[...G.D,G.sk]:G.D;for(let q=0;q<4;q++){const h=dt/4;let mv=0;for(const d of L){const v=Math.hypot(d.vx,d.vz);if(v>.02){const k=Math.max(0,1-(d.y>0?0:3.4)*h/v);d.vx*=k;d.vz*=k;d.x+=d.vx*h;d.z+=d.vz*h;d.a+=d.av*h;d.av*=1-2*h;mv=1}else d.vx=d.vz=0;if(d.y>0){d.y-=h*2.6;if(d.y<=0){d.y=0;hiss(900,1,.05,.3);dust(cx+d.x,cz+d.z,1,.25,.2)}}}
   for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.y>.16||b.y>.16)continue;const x=b.x-a.x,z=b.z-a.z,d=Math.hypot(x,z),m=a.r+b.r;if(d<m&&d>1e-5){const nx=x/d,nz=z/d,o=(m-d)/2;a.x-=nx*o;a.z-=nz*o;b.x+=nx*o;b.z+=nz*o;const u=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz;if(u>0){const p=1.72*u/(1/a.m+1/b.m);a.vx-=p/a.m*nx;a.vz-=p/a.m*nz;b.vx+=p/b.m*nx;b.vz+=p/b.m*nz;a.av+=R(-6,6)*u;b.av+=R(-6,6)*u;if(u>.25){const f=R(1500,2100);tone(f,f*.8,.045,Math.min(.35,u*.09));hiss(3200,1,.03,Math.min(.3,u*.08))}}}}
   for(const d of G.D)if(!d.o&&Math.hypot(d.x,d.z)>chR){d.o=1;const p=d.k?5:1;G.sc[G.tn]+=p;G.hit+=p;if(d.k){say(SAY.ayc[0],'Бала',1.6,1);hint(G.tn?'Он выбил хана':'Хан выбит! +5',2)}}
   if(!mv&&G.t>.5){G.ph='wait';G.t=0;break}}if(G.t>6)G.ph='wait'}
 else if(G.ph=='wait'&&G.t>.5){for(const d of G.D)if(d.o)d.y=0;G.D=G.D.filter(d=>!d.o);G.sk=null;const lf=G.D.reduce((a,d)=>a+(d.k?5:1),0);if(!lf||G.sc[0]>11||G.sc[1]>11){G.ph='end';G.t=0;const w=G.sc[0]>G.sc[1];title(w?'Уттуң!':'Утулдуң',G.sc[0]+' : '+G.sc[1],2600);if(w)drum(1);return}if(!G.hit){G.tn^=1;hint(G.tn?'Мимо. Бросает '+G.o.nm:'Твой бросок',1.6)}else if(!G.tn)hint('Попал: бросай ещё',1.4);G.ph='aim';G.t=0;if(G.tn)G.oa+=R(-.9,.9)}
 else if(G.ph=='aim'&&G.tn&&G.t>1.2){// старик целится в ближнюю к краю кость или в хана
  const a=G.oa,p=[Math.sin(a)*(chR+.12),Math.cos(a)*(chR+.12)],c=G.D.slice().sort((q,w)=>Math.hypot(q.x-p[0],q.z-p[1])-(q.k?1:0)-Math.hypot(w.x-p[0],w.z-p[1])+(w.k?1:0))[0],h=Math.atan2(c.x-p[0],c.z-p[1])+R(-1,1)*[.2,.135,.08][kb.lv];G.f=.5;chuThrow([Math.sin(h),Math.cos(h)],R(4.6,7.2))}
 else if(G.ph=='end'&&G.t>2.8){const w=G.sc[0]>G.sc[1];G.o.kc=0;ayEnd(w?1:G.sc[0]>6?2:4);G.o.x=G.o.px;G.o.z=G.o.pz;G.o.h=G.o.ph_}}
// ---- кыз куумай: у девушки фора, у флага роли меняются
const KZF=430,KZE=850;
function kzStart(){const g=us[0],hs=pl.hs;us=[g];Object.assign(g,{gz:1,sk:1.0,nm:'Айчүрөк',team:0,c:[.5,.47,.42],c1_:[.5,.04,.05],c2_:[.62,.55,.4],lane:1.5,E:1});at.kz=1;at.cq=0;at.hits=0;at.kp='';const pos=(o,s,d)=>{const p=atXY(s,d);Object.assign(o,{x:p[0],z:p[1],h:p[2],sp:0,si:null,pr:null})};pos(g,14,1.4);pos(hs,-2,-1.2);at.p0=[hs.x,hs.z,hs.h];pl.x=hs.x;pl.z=hs.z;pl.yaw=PI-hs.h;title('Кыз куумай','Догони девушку до красного флага',3200)}
function kzStep(dt){const hs=pl.hs,g=us[0],LN=ATP.L;at.pt+=dt;at.wt+=dt;at.cd-=dt;
 if(at.ph=='line'){hs.sp=0;const p=at.p0;pl.x=p[0]-Math.sin(p[2])*.12;pl.z=p[1]-Math.cos(p[2])*.12;hs.x=p[0];hs.z=p[1];hs.h=p[2];const n=Math.ceil(3.6-at.pt);if(n!=at.cn&&n<4&&n>0){at.cn=n;hint(['','Бир','Эки','Үч'][n],.9);drum(.9)}if(at.pt>3.6){at.ph='run';at.kp='a';at.t=0;say(SAY.ayz,'Айчүрөк',1.35,1);for(const u of atR()){u.rT=time+.35;u.rA=.16}hint('Чап! W и Shift',2.2)}}
 for(const o of atR()){const s=atS(o);if(o.pr==null)o.pr=s>LN/2?s-LN:s;else{let q=s-((o.pr%LN)+LN)%LN;q-=Math.round(q/LN)*LN;o.pr+=q}if(at.ph!='line')atWall(o,dt)}
 if(at.ph!='line'){at.t+=dt;const gap=g.pr-hs.pr,side=(g.d||0)-(hs.d||0),lv=[-.55,0,.4][kb.lv];let v;
  if(at.kp=='a'){v=14.35+lv+cl((20-gap)*.05,-.6,.9)+Math.sin(at.t*.8)*.35;if(gap<7&&(g.lt=(g.lt||0)-dt)<0){g.lt=R(1.1,2);g.lane=cl((g.d||0)+(side>0?1:-1)*R(2.4,4.6),-7,7)}
   if(Math.abs(gap)<2.1&&Math.abs(side)<1.9){at.cq+=dt;if(at.cq>.45){at.kp='kiss';at.pl=1;at.ph='end';at.pt=0;slowT=1.2;slow=.35;title('Жеттиң!','Догнал и поцеловал. Айыл шумит',4200);say(SAY.ayo,'Айчүрөк',1.35,1)}}else at.cq=Math.max(0,at.cq-dt);
   if(at.kp=='a'&&g.pr>KZF){at.kp='t';at.tt=0;title('Эми сен кач!','Теперь она гонит тебя. Уходи до ворот',3000);say(SAY.ayj,'Айчүрөк',1.35,1)}}
  else if(at.kp=='t'){v=8;at.tt+=dt;g.lane=side>0?Math.max(3,(hs.d||0)+3):Math.min(-3,(hs.d||0)-3);if(gap<-9||at.tt>5&&gap<-5||at.tt>9)at.kp='b'}
  else if(at.kp=='b'){v=15.1+lv+cl((-gap-3)*.09,-.5,1.1);if(-gap<9)g.lane=cl((hs.d||0)+(side>0?1.35:-1.35),-8,8);else g.lane=0;if(Math.abs(gap)<3.1&&Math.abs(side)<2.4&&!(g.wh<1.25)){g.wh=0;atWh(g);at.hits++;setTimeout(()=>{if(at.kz&&play){zv1('k1',.7);hurt=.7;shake=.7}},150);hs.sp*=.965;hint(['Камча! Уходи','Ещё раз! Гони коня','Зрители хохочут'][Math.min(2,at.hits-1)],1.2)}if(hs.pr>KZE){at.kp='z';at.ph='end';at.pt=0;at.pl=at.hits<2?2:at.hits<5?3:4;title(at.hits?'Камчы: '+at.hits:'Ушёл без единой камчи',at.hits<2?'Догнать не смог, но ушёл красиво':'Она отыгралась на тебе',4200)}}
  else v=Math.max(5,g.sp-3*dt);
  g.E=Math.max(.3,g.E);const s=atS(g),la=Math.max(7,g.sp*.95),p=atXY(s+la,g.lane),df=wrap(Math.atan2(p[0]-g.x,p[1]-g.z)-g.h),w=Math.min(1.8,8.5/Math.max(1,g.sp));g.h+=cl(df*3.2,-w,w)*dt;const a=v-g.sp;g.sp+=cl(a*1.6,-5,mix(5,1.6,cl(g.sp/16)))*dt;g.x+=Math.sin(g.h)*g.sp*dt;g.z+=Math.cos(g.h)*g.sp*dt;g.wh=(g.wh??9)+dt;g.bo=0;g.nr_=1;
  {const x=g.x-hs.x,z=g.z-hs.z,d=Math.hypot(x,z);if(d<1.05&&d>.01){g.x+=x/d*(1.05-d);g.z+=z/d*(1.05-d)}}}
 atBr(g,dt);atBr(hs,dt);if(at.ph!='line'&&hs.sp>3){const p=ATP[hs.si],q=ATP[(hs.si+6)%ATN],c=wrap(q[2]-p[2])/(6*LN/ATN);pl.yaw-=c*hs.sp*dt}
 for(const n of npcs){n.tx=null;n.t=9;const o=(g.x-n.x)**2+(g.z-n.z)**2,b=(hs.x-n.x)**2+(hs.z-n.z)**2,u=o<b?g:hs,bd=Math.min(o,b);if(bd<1600)n.h+=cl(wrap(Math.atan2(u.x-n.x,u.z-n.z)-n.h),-1.2,1.2)*Math.min(1,dt*4);n.ch_=mix(n.ch_||0,bd<900?1:0,Math.min(1,dt*3))}
 if(at.ph=='end'&&at.pt>5&&!won){slow=1;won=true;stT=6}}
function kzHud(){for(const i of['sk','wpn','cn','cap','atr'])$(i).style.display='none';$('hp').parentNode.style.visibility=$('st').parentNode.style.visibility='hidden';const hs=pl.hs,g=us[0],q=$('ats'),e=$('ate');q.style.display=e.style.display=at.ph=='end'?'none':'block';const b=at.kp=='b'||at.kp=='t',gap=Math.abs(g.pr-hs.pr)||0,s='<b>'+gap.toFixed(0)+'<i> м</i></b><span>'+(b?'Она гонит тебя':'До девушки')+'</span><span>'+(b?'До ворот ':'До флага ')+Math.max(0,Math.round(((b?KZE:KZF)-(b?hs.pr:g.pr))/10)*10)+' м</span>'+(b?'<small>Камча: '+at.hits+'</small>':'');if(at.h_!=s)q.innerHTML=at.h_=s;const n=hs.E<.03?'Конь выдохся':'Силы коня';if(e.firstChild.textContent!=n)e.firstChild.textContent=n;const w=e.lastChild.firstChild;w.style.width=hs.E*100+'%';w.style.background=hs.E<.2?'#c8452c':'#d8a35a'}
// ---- вещи в кадре
function ayDraw(dr){const o=AYM,D=(m,x,z,a=0,y=0,...r)=>{put(0,M(T(x,gy(x,z)+y,z),RY(a),...r));dr(m,C1T[0],C2T[0])};for(const m of[o.r1,o.r2,o.fl]){put(0,I);dr(m,C1T[0],C2T[0])}D(o.anv,-4.5,32.6,PI/2);D(o.sab,16.05,36.8);D(o.stk,16.05,36.8,0,.12*Math.sin(time*1.15*2*PI)+.12);D(o.rug,2.2,33.6,.2);D(o.rg2,-9.6,36.6,1.1);{const w=Math.sin(time*2.2);D(o.rol,5.7,32.25+w*.09,0,.17,RX(w*.5))}
 for(const n of npcs)if(n.hm){put(0,I);put(5,n.hm);dr(o.ham,C1T[0],C2T[0])}
 const L=ay.G?ay.G.D:ayIdle;for(const d of L)D(d.k?o.b1:o.b0,ayC.chu[0]+d.x,ayC.chu[1]+d.z,d.a||0,(d.y||0)+.01);if(ay.G&&ay.G.sk){const s=ay.G.sk;D(o.b2,ayC.chu[0]+s.x,ayC.chu[1]+s.z,s.a,(s.y||0)+.01)}}
const ayIdle=[...Array(13)].map((_,i)=>({x:i?Math.sin(i*2.4)*.13*Math.sqrt(i)*1.1:0,z:i?Math.cos(i*2.4)*.13*Math.sqrt(i)*1.1:0,a:i*1.7,k:i==0}));
// ---- подписи и облачка речи
function ayHud(){if(!ay.on)return;for(const i of['sk','wpn','cn','cap','mm'])$(i).style.display='none';$('hp').parentNode.style.visibility=$('st').parentNode.style.visibility='hidden';const h=$('ayh'),k=$('ayk'),G=ay.G,K=ay.K;let s='',t='',w=null;
 if(ay.md=='walk'){t=ay.nr?'F — '+ay.nr[1]:ay.np&&!(ay.np.tl>time)?'F — поговорить: '+ay.np.nm:''}
 else if(G){s='<b>'+G.sc[0]+' : '+G.sc[1]+'</b><span>до 12 очков</span><span>'+(G.tn?'Бросает '+G.o.nm:'Твой бросок')+'</span>';w=G.tn?0:G.ch;t=DM.ty?'':'F — закончить игру'}
 else if(K){s='<b>'+(K.r+1)+' / 3</b><span>A, D — раскачать</span><span>пробел — бросок</span><span>S — устоять</span>';w=K.st;t=K.dip>0?'Держи S':Math.abs(K.s)>.58&&K.ph=='go'?'Пробел!':''}
 if(ay.h_!=s)h.innerHTML=ay.h_=s;h.style.display=s?'block':'none';if(ay.k_!=t+(w!=null)){ay.k_=t+(w!=null);k.firstChild.textContent=t}k.style.display=t||w!=null?'block':'none';k.lastChild.style.display=w!=null?'block':'none';if(w!=null)k.lastChild.firstChild.style.width=w*100+'%';
 const L=kVP?npcs.filter(n=>n.lt_>time&&n.l).map(n=>[Math.hypot(n.x-pl.x,n.z-pl.z),n]).filter(q=>q[0]<15&&ay.md=='walk').sort((a,b)=>a[0]-b[0]).slice(0,4):[],E=document.querySelectorAll('.ayb');E.forEach((e,i)=>{const q=L[i];if(!q){e.style.display='none';return}const n=q[1],y=gy(n.x,n.z)+(n.jb=='sit'||n.jb=='man'?1.15:n.st=='post'&&/felt|kid/.test(n.jb)?1.3:1.98)*n.s+.12,v=kVP,c=v[3]*n.x+v[7]*y+v[11]*n.z+v[15];if(c<.3){e.style.display='none';return}const X=((v[0]*n.x+v[4]*y+v[8]*n.z+v[12])/c*.5+.5)*innerWidth,Y=(.5-(v[1]*n.x+v[5]*y+v[9]*n.z+v[13])/c*.5)*innerHeight,k=cl(1.15-q[0]*.045,.55,1);if(e.t_!=n.l[0]+n.nm){e.t_=n.l[0]+n.nm;e.innerHTML='<i>'+n.nm+'</i>'+n.l[0]+'<small>'+n.l[1]+'</small>'}e.style.display='block';e.style.opacity=cl((15-q[0])/4);e.style.transform='translate('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px) scale('+k.toFixed(3)+') translate(-50%,-100%)'})}
