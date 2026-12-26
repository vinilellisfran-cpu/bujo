// Divide a arte: s (intro e poções), r0..r3 (rostos por humor), b0..b7 (resto)
const fs=require('fs'),{execFileSync}=require('child_process');const A=new Function(fs.readFileSync('bk/v16/arte.js','utf8')+'\n'+fs.readFileSync('bk/v16/arte-h.js','utf8')+'\nreturn ARTE')();
const leve=(k,s,q)=>'data:image/webp;base64,'+execFileSync('python3',['-c',`import sys,base64,io
from PIL import Image
im=Image.open(io.BytesIO(base64.b64decode(sys.stdin.read())));o=io.BytesIO();im.resize((int(im.width*${s}),int(im.height*${s}))).save(o,'WEBP',quality=${q},alpha_quality=60,method=6);print(base64.b64encode(o.getvalue()).decode())`],{input:A[k].split(',')[1],maxBuffer:1e8}).toString().trim();
const S={ib:leve('ib',1,60),id:leve('id',1,62),ie:leve('ie',1,62),f3:leve('f3',.75,60),f0:leve('f0',1,62)};for(const i of[0,1,2,3])S[`po${i}_1`]=leve(`po${i}_1`,1,70);
const grava=(n,o,k)=>{const t=`Object.assign(ARTE,${JSON.stringify(o)});window.arteOk&&arteOk(${JSON.stringify(k)});`;fs.writeFileSync(`site/arte-${n}.js`,t);console.log(n,t.length/1e3|0)};
grava('s',S,'s');for(const k of['ib','id','ie'])delete A[k];for(const i of[0,1,2,3])delete A[`po${i}_1`];
const P=Array.from({length:8},()=>[0,{}]);Object.entries(A).filter(e=>e[1]).sort((a,b)=>b[1].length-a[1].length).forEach(([k,v])=>{P.sort((a,b)=>a[0]-b[0]);P[0][1][k]=v;P[0][0]+=v.length});P.forEach((p,i)=>grava('b'+i,p[1],'b'));
for(const m of[0,1,2,3]){const T=fs.readFileSync(`site/arte-m${m}.js`,'utf8');grava('r'+m,Object.fromEntries([...T.matchAll(/"(r\d_\d+)":"(data:[^"]*)"/g)].map(x=>[x[1],x[2]])),'r')}
