// junta arte.js e arte-h.js e divide em 8 partes parecidas
const fs=require('fs');const A=new Function(fs.readFileSync('bk/v16/arte.js','utf8')+'\n'+fs.readFileSync('bk/v16/arte-h.js','utf8')+'\nreturn ARTE')();
const P=Array.from({length:8},()=>[0,{}]);Object.entries(A).sort((a,b)=>JSON.stringify(b[1]).length-JSON.stringify(a[1]).length).forEach(([k,v])=>{P.sort((a,b)=>a[0]-b[0]);P[0][1][k]=v;P[0][0]+=JSON.stringify(v).length});
P.forEach((p,i)=>fs.writeFileSync(`site/arte-b${i}.js`,`Object.assign(ARTE,${JSON.stringify(p[1])});`));console.log(Object.keys(A).length,P.map(p=>p[0]))
