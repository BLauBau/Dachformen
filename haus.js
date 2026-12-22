'use strict';
/* Texte: [Gesellen-Version: Erklärung, Für uns Zimmerer, Nicht verwechseln] , [Kompakt] */
const T={
 first:{n:'First',pro:['Der First ist die oberste waagrechte Kante. Dort treffen sich zwei Dachflächen.','Am First stoßen die Sparrenpaare zusammen oder liegen auf der Firstpfette auf. Gedeckt wird er mit Firstziegeln.','Der Grat ist auch eine Außenkante, läuft aber schräg.'],kurz:['Die oberste Kante vom Dach.','Sie ist waagrecht. Hier treffen sich 2 Dachflächen.']},
 grat:{n:'Grat',pro:['Der Grat ist die schräge Schnittlinie zweier Dachflächen an einer Außenecke. Hier liegt er zwischen Walmfläche und Hauptdachfläche. Er bildet einen Rücken und das Wasser läuft nach beiden Seiten ab.','Hier sitzt der Gratsparren. Die Schifter laufen von der Traufe an ihn heran und jeder ist anders lang. Das macht den Abbund aufwendig.','Die Kehle liegt an einer Innenecke und sammelt das Wasser.'],kurz:['Schräge Kante an einer Außenecke.','Sie ist wie ein Rücken. Das Wasser läuft weg. Hier liegt der Gratsparren.']},
 kehle:{n:'Kehle',pro:['Die Kehle ist die schräge Schnittlinie zweier Dachflächen an einer Innenecke. Sie bildet eine Rinne. Das Wasser beider Flächen läuft hier zusammen.','Unter der Kehle liegt ein Kehlsparren oder eine Kehlbohle, an die die Schifter anschließen. Die Kehle wird besonders sorgfältig abgedichtet, oft mit einem Kehlblech.','Der Grat liegt an einer Außenecke und weist das Wasser ab.'],kurz:['Schräge Linie an einer Innenecke.','Sie ist wie eine Rinne. Das Wasser läuft hier zusammen. Sie muss gut dicht sein.']},
 traufe:{n:'Traufe',pro:['Die Traufe ist die untere waagrechte Kante einer Dachfläche. Hier läuft das Wasser vom Dach.','An der Traufe sitzen Traufbohle und Dachrinne. Die Sparren liegen dort auf der Fußpfette auf und bilden den Dachüberstand (im Modell weggelassen).','Der Ortgang ist die schräge Kante am Giebel.'],kurz:['Die untere Kante vom Dach.','Sie ist waagrecht. Hier hängt die Dachrinne.']},
 ortgang:{n:'Ortgang',pro:['Der Ortgang ist die schräge seitliche Kante einer Dachfläche am Giebel.','Hier montieren wir Windbretter oder setzen Ortgangziegel. Die Kante muss sturmsicher sein, weil der Wind dort angreift.','Ortgang ist die Dachkante. Giebel ist die Wand darunter.'],kurz:['Die schräge Kante am Giebel.','Hier greift der Wind an. Alles muss gut befestigt sein.']},
 haupt:{n:'Hauptdachfläche',pro:['Die großen, geneigten Flächen zwischen Traufe und First.','Hier sind viele Sparren gleich lang. Die Südfläche eignet sich für eine PV-Anlage. Im Modell zeigt die Seite mit dem Wiederkehr nach Süden.','Die Walmfläche sitzt an der Stirnseite des Hauses.'],kurz:['Die große schräge Fläche.','Auf der Südseite kann die PV-Anlage liegen.']},
 walm:{n:'Walmfläche',pro:['Die geneigte Dachfläche an der Stirnseite. Sie ersetzt dort den Giebel.','Sie schützt die Wand vor Wetter und steift das Dach gut aus. Dafür brauchen wir zwei Gratsparren und viele Schifter. Unter der Schräge geht Wohnraum verloren.','Beim Krüppelwalm ist nur die Giebelspitze abgewalmt.'],kurz:['Schräge Dachfläche an der kurzen Seite.','Sie schützt die Wand. Der Bau dauert länger.']},
 giebel:{n:'Giebel',pro:['Die Wandfläche unter den Ortgängen, meist als Dreieck.','Im Giebel können normale Fenster sitzen. Die Wand ist dem Wetter ausgesetzt und braucht Schutz durch Überstand oder Verschalung.','Der Giebel ist eine Wand und keine Dachfläche.'],kurz:['Die dreieckige Wand unter dem Dach.','Hier passen Fenster rein. Die Wand bekommt viel Regen ab.']},
 wkehr:{n:'Wiederkehr',pro:['Ein seitlicher Gebäudeflügel mit eigenem Dach, das an das Hauptdach anschließt.','Durch den Wiederkehr entstehen zwei Kehlen. Bei gleicher Traufhöhe und kleinerer Breite liegt sein First tiefer als der Hauptfirst.','Eine Gaube sitzt nur in der Dachfläche und hat keine Außenwände bis zum Boden.'],kurz:['Ein Teil vom Haus steht zur Seite vor. Er hat ein eigenes Dach.','Wo die Dächer sich treffen, entstehen 2 Kehlen.']},
 wand:{n:'Außenwand',pro:['Die Wand trägt das Dach.','Die Lasten gehen vom Dach über die Pfetten oder Sparrenfüße in die Wände und weiter ins Fundament.','An der Traufseite endet die Wand waagrecht, an der Giebelseite läuft sie schräg nach oben.'],kurz:['Die Wand trägt das Dach.','Die Last geht nach unten ins Fundament.']}
};
const ORDER=['first','grat','kehle','traufe','ortgang','haupt','walm','giebel','wkehr'];
const EDGE=['first','grat','kehle','traufe','ortgang'];
const ECOL={first:[200,0,0],grat:[232,130,0],kehle:[130,50,170],traufe:[20,70,200],ortgang:[0,140,70]};

/* ---------- Geometrie (Meter): x nach Osten, y nach oben, z nach Süden ---------- */
const t=Math.tan(38*Math.PI/180), h=3.2, H=h+4*t, Hw=h+2*t;
const A=[0,h,8],B=[7,h,8],P=[9,Hw,6],C=[11,h,8],D=[14,h,8],E=[14,H,4],F=[4,H,4],
      N0=[0,h,0],N1=[14,h,0],G=[7,h,11],J=[11,h,11],I=[9,Hw,11];
const g=p=>[p[0],0,p[2]];
const faces=[];
function face(id,pts,col,wing,tris){faces.push({id,pts,col,wing,tris:tris||pts.slice(2).map((p,i)=>[0,i+1,i+2])});}
const ROOF=[196,88,58],WALM=[172,72,50],WALL=[238,226,204],GIEB=[226,205,170];
face('haupt',[A,B,P,C,D,E,F],ROOF,false,[[0,1,6],[1,2,6],[6,2,5],[2,3,5],[3,4,5]]);
face('haupt',[N1,N0,F,E],ROOF);
face('walm',[N0,A,F],WALM);
face('haupt',[G,B,P,I],WALM,true);
face('haupt',[C,J,I,P],ROOF,true);
face('giebel',[g(D),g(N1),N1,E,D],GIEB);
face('giebel',[g(G),g(J),J,I,G],GIEB,true);
face('wand',[g(N1),g(N0),N0,N1],WALL);
face('wand',[g(N0),g(A),A,N0],WALL);
face('wand',[g(A),g(B),B,A],WALL);
face('wand',[g(C),g(D),D,C],WALL);
face('wand',[g(B),g(G),G,B],WALL,true);
face('wand',[g(J),g(C),C,J],WALL,true);
const ground={id:null,pts:[[-3,-.02,-3],[17,-.02,-3],[17,-.02,14],[-3,-.02,14]],col:[196,219,170],tris:[[0,1,2],[0,2,3]]};
const deco=[];
function win(a,b,c,d){deco.push({id:null,pts:[a,b,c,d],col:[140,178,214],tris:[[0,1,2],[0,2,3]],deco:true});}
for(const x of[1.2,4.2]) win([x,.9,8.02],[x+1.4,.9,8.02],[x+1.4,2.3,8.02],[x,2.3,8.02]);
win([8.2,.9,11.02],[9.8,.9,11.02],[9.8,2.3,11.02],[8.2,2.3,11.02]);
win([14.02,.9,5],[14.02,.9,3],[14.02,2.3,3],[14.02,2.3,5]);
const edges=[['first',F,E],['first',P,I,1],['grat',F,N0],['grat',F,A],['kehle',B,P,1],['kehle',C,P,1],
 ['traufe',N0,N1],['traufe',N0,A],['traufe',A,B],['traufe',C,D],['traufe',B,G,1],['traufe',C,J,1],
 ['ortgang',N1,E],['ortgang',D,E],['ortgang',G,I,1],['ortgang',J,I,1]].map(e=>({id:e[0],a:e[1],b:e[2],wing:!!e[3]}));

/* ---------- Darstellung mit eigenem Tiefenpuffer ---------- */
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let W=0,Hh=0,img,zb,ib,yaw,pitch,zoom=1,sel=null,selFace=null,queued=false,quiz=null,version='pro';
const CENTER=[7,2.6,5];
function home(){yaw=.6;pitch=.5;zoom=1;draw();}
function project(p){
  const x=p[0]-CENTER[0],y=p[1]-CENTER[1],z=p[2]-CENTER[2];
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const X=x*cy+z*sy, Z=-x*sy+z*cy;
  const Y=y*cp-Z*sp, D=y*sp+Z*cp;          // D: groesser = naeher am Betrachter
  const s=Math.min(W/18,Hh/14)*zoom;
  return [W/2+X*s, Hh/2-Y*s, D];
}
function tri(a,b,c,r,gg,bb,id){
  const minx=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),maxx=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],c[0])));
  const miny=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),maxy=Math.min(Hh-1,Math.ceil(Math.max(a[1],b[1],c[1])));
  const den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);
  if(Math.abs(den)<1e-6)return;
  const d=img.data;
  for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){
    const u=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/den,
          v=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/den,w=1-u-v;
    if(u<-.001||v<-.001||w<-.001)continue;
    const z=u*a[2]+v*b[2]+w*c[2],i=y*W+x;
    if(z<=zb[i])continue;
    zb[i]=z;ib[i]=id;const k=i*4;d[k]=r;d[k+1]=gg;d[k+2]=bb;d[k+3]=255;
  }
}
function line(a,b,col,wid,id){
  const p=project(a),q=project(b),n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1]))+1,d=img.data,r=wid/2;
  for(let i=0;i<=n;i++){
    const f=i/n,cx=p[0]+(q[0]-p[0])*f,cy=p[1]+(q[1]-p[1])*f,z=p[2]+(q[2]-p[2])*f+.12;
    for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){
      if(x<0||y<0||x>=W||y>=Hh||(x-cx)**2+(y-cy)**2>r*r)continue;
      const j=y*W+x;if(z<zb[j])continue;
      if(id>=0){ib[j]=id;}
      const k=j*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255;
    }
  }
}
function lit(f){return sel&&(sel===f.id||(sel==='wkehr'&&f.wing))&&(!selFace||selFace===f);}
function normalShade(f){
  const [p,q,r]=f.tris[0].map(i=>f.pts[i]);
  const u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],v=[r[0]-p[0],r[1]-p[1],r[2]-p[2]];
  const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;
  return .72+.28*Math.abs((n[0]*.35+n[1]*.8+n[2]*.5)/l);
}
const faceList=[ground,...faces,...deco];
function render(){
  queued=false;if(W<2||Hh<2)return;
  img=ctx.createImageData(W,Hh);zb=new Float32Array(W*Hh).fill(-1e9);ib=new Int16Array(W*Hh).fill(-1);
  faceList.forEach((f,fi)=>{
    const pts=f.pts.map(project),s=f===ground||f.deco?1:normalShade(f);
    let c=f.col.map(v=>v*s);
    if(lit(f))c=[255,214,60].map(v=>v*(.8+.2*s));
    for(const tr of f.tris)tri(pts[tr[0]],pts[tr[1]],pts[tr[2]],c[0],c[1],c[2],f.id?fi:-1);
  });
  const px=W/cv.clientWidth;
  for(const f of faces){f.pts.forEach((p,i)=>line(p,f.pts[(i+1)%f.pts.length],[70,45,35],1.3*px,-1));}
  edges.forEach((e,i)=>{
    const on=sel&&(sel===e.id||(sel==='wkehr'&&e.wing));
    line(e.a,e.b,on?ECOL[e.id]||[230,150,0]:[70,45,35],(on?6:2.2)*px,100+i);
  });
  ctx.putImageData(img,0,0);
  // Nordpfeil
  const o=project(CENTER),n=project([CENTER[0],CENTER[1],CENTER[2]-1]);
  let dx=n[0]-o[0],dy=n[1]-o[1];const l=Math.hypot(dx,dy);
  if(l>1){dx/=l;dy/=l;const X=44*px,Y=40*px,L=18*px;
    ctx.strokeStyle=ctx.fillStyle='#1d2430';ctx.lineWidth=2.5*px;
    ctx.beginPath();ctx.moveTo(X-dx*L,Y-dy*L);ctx.lineTo(X+dx*L,Y+dy*L);
    ctx.moveTo(X+dx*L-dx*8*px-dy*6*px,Y+dy*L-dy*8*px+dx*6*px);ctx.lineTo(X+dx*L,Y+dy*L);
    ctx.lineTo(X+dx*L-dx*8*px+dy*6*px,Y+dy*L-dy*8*px-dx*6*px);ctx.stroke();
    ctx.font=`bold ${14*px}px system-ui`;ctx.textAlign='center';ctx.fillText('N',X+dx*L*1.6,Y+dy*L*1.6+5*px);}
}
function draw(){if(!queued){queued=true;requestAnimationFrame(render);}}
function resize(){
  const r=Math.min(window.devicePixelRatio||1,2);
  W=cv.width=Math.max(1,Math.round(cv.clientWidth*r));Hh=cv.height=Math.max(1,Math.round(cv.clientHeight*r));draw();
}
new ResizeObserver(resize).observe(cv);

/* ---------- Bedienung ---------- */
const info=document.getElementById('info'),chips=document.getElementById('chips'),seen=new Set();
for(const k of ORDER){
  const b=document.createElement('button');b.textContent=T[k].n;b.dataset.k=k;
  b.onclick=()=>{ if(quiz){answer(k);return;} select(k,null); };
  chips.appendChild(b);
}
function mark(){[...chips.children].forEach(b=>{b.classList.toggle('on',!quiz&&b.dataset.k===sel);b.classList.toggle('seen',seen.has(b.dataset.k));});}
function show(){
  if(quiz)return;
  if(!sel){info.innerHTML=version==='pro'
    ?'<h2>Los geht\'s</h2><p>Drehe das Haus und tippe auf Kanten und Flächen. Finde alle 9 Begriffe. Überlege bei jeder Kante zuerst selbst, wie sie heißt.</p>'
    :'<h2>Los geht\'s</h2><p>Dreh das Haus. Tippe auf eine Kante oder Fläche. Finde alle 9 Wörter.</p>';return;}
  const d=T[sel];
  info.innerHTML=`<h2>${d.n}</h2>`+(version==='pro'
    ?`<p>${d.pro[0]}</p><h3>🔨 Für uns Zimmerer</h3><p>${d.pro[1]}</p><h3>⚠️ Nicht verwechseln</h3><p>${d.pro[2]}</p>`
    :`<p>${d.kurz[0]}</p><p>${d.kurz[1]}</p>`)+`<p style="margin-top:10px;font-size:13px;color:#667">Entdeckt: ${ORDER.filter(k=>seen.has(k)).length} von ${ORDER.length}</p>`;
  info.scrollTop=0;
}
function select(k,f){sel=k;selFace=f;if(k)seen.add(k);mark();show();draw();}

/* Quiz: Begriff genannt, Schüler tippt am Modell */
function ask(){
  const k=quiz.list[quiz.i];sel=null;selFace=null;quiz.open=true;mark();draw();
  info.innerHTML=`<h2>Tippe am Haus auf: ${T[k].n}</h2><p>Aufgabe ${quiz.i+1} von ${quiz.list.length} · richtig: ${quiz.ok}</p>`;
}
function answer(k,f){
  if(!quiz||!quiz.open)return;
  const want=quiz.list[quiz.i],wingFace=f&&f.wing&&want==='wkehr',good=k===want||wingFace||(quiz.wingEdge&&want==='wkehr');
  quiz.open=false;if(good)quiz.ok++;
  sel=want;selFace=null;draw();
  info.innerHTML=`<h2>${good?'✅ Richtig':'❌ Das war: '+T[k].n}</h2><p>${version==='pro'?T[want].pro[0]:T[want].kurz[0]+' '+T[want].kurz[1]}</p><p style="margin-top:10px"><button id="next">Weiter</button></p>`;
  document.getElementById('next').onclick=()=>{quiz.i++;
    if(quiz.i<quiz.list.length)ask();
    else{const ok=quiz.ok,n=quiz.list.length;stopQuiz();info.innerHTML=`<h2>${ok} von ${n} richtig</h2><p>${ok===n?'Stark. Damit kannst du beraten.':'Schau dir die fehlenden Begriffe an und versuch es noch einmal.'}</p>`;}};
}
function stopQuiz(){quiz=null;sel=null;document.getElementById('quiz').textContent='Teste dich';[...chips.children].forEach(b=>b.disabled=false);chips.classList.remove('hidden');mark();draw();}
document.getElementById('quiz').onclick=function(){
  if(quiz){stopQuiz();show();return;}
  quiz={list:[...ORDER].sort(()=>Math.random()-.5),i:0,ok:0};this.textContent='Beenden';chips.classList.add('hidden');ask();
};

function pick(x,y){
  const r=W/cv.clientWidth,cx=Math.round(x*r),cy=Math.round(y*r),R=Math.round(14*r);
  let best=null,bd=1e9;
  for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){
    const X=cx+dx,Y=cy+dy;if(X<0||Y<0||X>=W||Y>=Hh)continue;
    const id=ib[Y*W+X],d=dx*dx+dy*dy;
    if(id>=100&&d<bd){bd=d;best=edges[id-100];}
  }
  let k,f=null,wingEdge=false;
  if(best){k=best.id;wingEdge=best.wing;}
  else{const id=(cx>=0&&cy>=0&&cx<W&&cy<Hh)?ib[cy*W+cx]:-1;if(id<0)return;f=faceList[id];k=f.id;}
  if(quiz){quiz.wingEdge=wingEdge;answer(k,f);}else select(k,f);
}
const ptr=new Map();let moved=0,pinch=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.offsetX,e.offsetY]);if(ptr.size===1)moved=0;else{moved=99;pinch=0;}});
cv.addEventListener('pointermove',e=>{
  const p=ptr.get(e.pointerId);if(!p)return;
  const n=[e.offsetX,e.offsetY];ptr.set(e.pointerId,n);
  if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=Math.min(3,Math.max(.6,zoom*d/pinch));pinch=d;draw();return;}
  moved+=Math.abs(n[0]-p[0])+Math.abs(n[1]-p[1]);
  yaw-=(n[0]-p[0])*.01;pitch=Math.min(1.5708,Math.max(.08,pitch+(n[1]-p[1])*.008));draw();
});
function up(e){if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);pinch=0;if(e.type==='pointerup'&&moved<8&&ptr.size===0)pick(e.offsetX,e.offsetY);}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.min(3,Math.max(.6,zoom*(e.deltaY<0?1.1:.9)));draw();},{passive:false});
document.getElementById('home').onclick=home;
document.getElementById('top').onclick=()=>{yaw=0;pitch=1.5708;zoom=1;draw();};

function setVersion(v){version=v;document.getElementById('ver').textContent=v==='pro'?'Zur Kompakt-Version':'Zur Gesellen-Version';if(!quiz)show();}
document.getElementById('ver').onclick=()=>setVersion(version==='pro'?'kurz':'pro');
document.querySelectorAll('#start button').forEach(b=>b.onclick=()=>{document.getElementById('start').classList.add('hidden');setVersion(b.dataset.v);});
setVersion('pro');home();
