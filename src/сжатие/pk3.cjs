// Перекладывает сетки в data/models.js в сжатый вид (z:1) без потерь:
// вершины по 32 байта раскладываются столбцами по байтам, индексы хранятся разностями.
// Игра раскладывает их обратно при загрузке. Запуск из папки игры: node src/сжатие/pk3.cjs
const fs=require('fs'),f='data/models.js',s=fs.readFileSync(f,'utf8'),k=s.indexOf('window.MDLS='),o=JSON.parse(s.slice(k+12).trim().replace(/;$/,''));
if(o.z){console.log('уже сжато');process.exit(0)}
const shV=a=>{const n=a.length/32,r=Buffer.alloc(a.length);for(let i=0;i<n;i++)for(let j=0;j<32;j++)r[j*n+i]=a[i*32+j];return r},
shI=a=>{const n=a.length/2,r=Buffer.alloc(a.length);let p=0;for(let i=0;i<n;i++){const v=a.readUInt16LE(i*2),d=v-p&65535;p=v;r[i]=d&255;r[n+i]=d>>8}return r};
for(const n in o.m){const[v,i]=o.m[n].map(x=>Buffer.from(x,'base64'));o.m[n]=[shV(v).toString('base64'),shI(i).toString('base64')]}
o.z=1;fs.writeFileSync(f,s.slice(0,k)+'window.MDLS='+JSON.stringify(o)+';');console.log('готово',(fs.statSync(f).size/1e6).toFixed(1),'МБ');
