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
 dach:{n:'Dachfläche',pro:['Die geneigte oder ebene Fläche, die das Haus nach oben abschließt.'],kurz:['Die Fläche oben auf dem Haus.','Sie hält Regen ab.']},
 attika:{n:'Attika',pro:['Die niedrige Aufkantung rund um ein Flachdach.'],kurz:['Ein kleiner Rand um das Flachdach.','Er steht etwas höher als das Dach.']},
 knick:{n:'Knick',pro:['Hier ändert das Mansarddach seine Neigung. Unten ist es steil, oben flach.'],kurz:['Hier ändert sich die Neigung.','Unten steil, oben flach.']},
 wand:{n:'Außenwand',pro:['Die Wand trägt das Dach.','Die Lasten gehen vom Dach über die Pfetten oder Sparrenfüße in die Wände und weiter ins Fundament.','An der Traufseite endet die Wand waagrecht, an der Giebelseite läuft sie schräg nach oben.'],kurz:['Die Wand trägt das Dach.','Die Last geht nach unten ins Fundament.']}
};
const ORDER=['first','grat','kehle','traufe','ortgang','haupt','walm','giebel','wkehr'];
const ECOL={first:[200,0,0],grat:[232,130,0],kehle:[130,50,170],traufe:[20,70,200],ortgang:[0,140,70],knick:[0,150,170],attika:[20,70,200]};

/* ---------- Geometrie (Meter): x nach Osten, y nach oben, z nach Süden ---------- */
const ROOF=[196,88,58],WALM=[172,72,50],WALL=[238,226,204],GIEB=[226,205,170],FLAT=[150,155,160];
const h=3.2;
const g=p=>[p[0],0,p[2]];
let faces=[],edges=[],deco=[],faceList=[],ground,CENTER=[7,2.6,5],FIT=[18,14];
function face(id,pts,col,wing,tris){faces.push({id,pts,col,wing,tris:tris||pts.slice(2).map((p,i)=>[0,i+1,i+2])});}
function edge(id,a,b,wing){edges.push({id,a,b,wing:!!wing});}
function win(a,b,c,d){deco.push({id:null,pts:[a,b,c,d],col:[140,178,214],tris:[[0,1,2],[0,2,3]],deco:true});}
function reset(x0,x1,z0,z1){faces=[];edges=[];deco=[];ground={id:null,pts:[[x0,-.02,z0],[x1,-.02,z0],[x1,-.02,z1],[x0,-.02,z1]],col:[196,219,170],tris:[[0,1,2],[0,2,3]]};}

/* Station 2: Haus mit Walm und Wiederkehr */
function buildHaus(){
  reset(-3,17,-3,14);CENTER=[7,2.6,5];FIT=[18,14];
  const t=Math.tan(38*Math.PI/180), H=h+4*t, Hw=h+2*t;
  const A=[0,h,8],B=[7,h,8],P=[9,Hw,6],C=[11,h,8],D=[14,h,8],E=[14,H,4],F=[4,H,4],
        N0=[0,h,0],N1=[14,h,0],G=[7,h,11],J=[11,h,11],I=[9,Hw,11];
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
  for(const x of[1.2,4.2]) win([x,.9,8.02],[x+1.4,.9,8.02],[x+1.4,2.3,8.02],[x,2.3,8.02]);
  win([8.2,.9,11.02],[9.8,.9,11.02],[9.8,2.3,11.02],[8.2,2.3,11.02]);
  win([14.02,.9,5],[14.02,.9,3],[14.02,2.3,3],[14.02,2.3,5]);
  edge('first',F,E);edge('first',P,I,1);edge('grat',F,N0);edge('grat',F,A);edge('kehle',B,P,1);edge('kehle',C,P,1);
  edge('traufe',N0,N1);edge('traufe',N0,A);edge('traufe',A,B);edge('traufe',C,D);edge('traufe',B,G,1);edge('traufe',C,J,1);
  edge('ortgang',N1,E);edge('ortgang',D,E);edge('ortgang',G,I,1);edge('ortgang',J,I,1);
}

/* Station 1: sechs Dachformen auf demselben Grundriss 10 m x 8 m */
function buildForm(k,deg){
  reset(-3,13,-3,11);CENTER=[5,3.7,4];FIT=[14,12];
  const t=Math.tan(deg*Math.PI/180);
  const N0=[0,h,0],N1=[10,h,0],S0=[0,h,8],S1=[10,h,8];
  const walls=(ns)=>{face('wand',[g(S0),g(S1),S1,S0],WALL);if(ns)face('wand',[g(N1),g(N0),N0,N1],WALL);};
  let top=h;
  if(k==='sattel'){
    const H=top=h+4*t,W=[0,H,4],E=[10,H,4];
    face('haupt',[S0,S1,E,W],ROOF);face('haupt',[N1,N0,W,E],WALM);walls(true);
    face('giebel',[g(N0),g(S0),S0,W,N0],GIEB);face('giebel',[g(S1),g(N1),N1,E,S1],GIEB);
    edge('first',W,E);edge('traufe',N0,N1);edge('traufe',S0,S1);
    for(const [a,b] of[[N0,W],[S0,W],[N1,E],[S1,E]])edge('ortgang',a,b);
  }else if(k==='walm'){
    const H=top=h+4*t,W=[4,H,4],E=[6,H,4];
    face('haupt',[S0,S1,E,W],ROOF);face('haupt',[N1,N0,W,E],ROOF);face('walm',[N0,S0,W],WALM);face('walm',[S1,N1,E],WALM);
    walls(true);face('wand',[g(N0),g(S0),S0,N0],WALL);face('wand',[g(S1),g(N1),N1,S1],WALL);
    edge('first',W,E);edge('grat',N0,W);edge('grat',S0,W);edge('grat',N1,E);edge('grat',S1,E);
    edge('traufe',N0,N1);edge('traufe',S0,S1);edge('traufe',N0,S0);edge('traufe',N1,S1);
  }else if(k==='krueppel'){
    const R=4*t,H=top=h+R,y=h+.65*R,W=[1.4,H,4],E=[8.6,H,4];
    const a=[0,y,2.6],b=[0,y,5.4],c=[10,y,2.6],d=[10,y,5.4];
    face('haupt',[S0,S1,d,E,W,b],ROOF);face('haupt',[N1,N0,a,W,E,c],ROOF);face('walm',[a,b,W],WALM);face('walm',[d,c,E],WALM);
    walls(true);face('giebel',[g(N0),g(S0),S0,b,a,N0],GIEB);face('giebel',[g(S1),g(N1),N1,c,d,S1],GIEB);
    edge('first',W,E);edge('grat',a,W);edge('grat',b,W);edge('grat',c,E);edge('grat',d,E);
    edge('traufe',N0,N1);edge('traufe',S0,S1);edge('traufe',a,b);edge('traufe',c,d);
    for(const [p,q] of[[N0,a],[S0,b],[N1,c],[S1,d]])edge('ortgang',p,q);
  }else if(k==='pult'){
    const H=top=h+8*t,A=[0,H,0],B=[10,H,0];
    face('dach',[S0,S1,B,A],ROOF);face('wand',[g(S0),g(S1),S1,S0],WALL);face('wand',[g(N1),g(N0),A,B],WALL);
    face('giebel',[g(N0),g(S0),S0,A],GIEB);face('giebel',[g(S1),g(N1),B,S1],GIEB);
    edge('first',A,B);edge('traufe',S0,S1);edge('ortgang',A,S0);edge('ortgang',B,S1);
  }else if(k==='flach'){
    const y=h+.5,a=[0,y,0],b=[10,y,0],c=[10,y,8],d=[0,y,8],r=8*t;
    face('dach',[[.3,h+.1+r,.3],[.3,h+.1,7.7],[9.7,h+.1,7.7],[9.7,h+.1+r,.3]],FLAT);
    face('wand',[g(d),g(c),c,d],WALL);face('wand',[g(b),g(a),a,b],WALL);face('wand',[g(a),g(d),d,a],WALL);face('wand',[g(c),g(b),b,c],WALL);
    for(const [p,q] of[[a,b],[b,c],[c,d],[d,a]])edge('attika',p,q);
    top=h+.5;
  }else{
    const y=h+3.3,H=top=y+2.8*Math.tan(30*Math.PI/180),a=[0,y,1.2],b=[0,y,6.8],c=[10,y,1.2],d=[10,y,6.8],W=[0,H,4],E=[10,H,4];
    face('haupt',[S0,S1,d,b],WALM);face('haupt',[b,d,E,W],ROOF);face('haupt',[N1,N0,a,c],WALM);face('haupt',[c,a,W,E],ROOF);
    walls(true);face('giebel',[g(N0),g(S0),S0,b,W,a,N0],GIEB);face('giebel',[g(S1),g(N1),N1,c,E,d,S1],GIEB);
    edge('first',W,E);edge('knick',a,c);edge('knick',b,d);edge('traufe',N0,N1);edge('traufe',S0,S1);
    for(const [p,q] of[[N0,a],[a,W],[W,b],[b,S0],[N1,c],[c,E],[E,d],[d,S1]])edge('ortgang',p,q);
  }
  for(const x of[1.5,4.3,7.1]) win([x,.9,8.02],[x+1.4,.9,8.02],[x+1.4,2.3,8.02],[x,2.3,8.02]);
  return top-h;
}

/* ---------- Darstellung mit eigenem Tiefenpuffer ---------- */
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let W=0,Hh=0,img,zb,ib,yaw,pitch,zoom=1,station=1,form='sattel',tip=null,sel=null,selFace=null,queued=false,quiz=null,version='pro';
function home(){yaw=.6;pitch=.42;zoom=1;draw();}
function project(p){
  const x=p[0]-CENTER[0],y=p[1]-CENTER[1],z=p[2]-CENTER[2];
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const X=x*cy+z*sy, Z=-x*sy+z*cy;
  const Y=y*cp-Z*sp, D=y*sp+Z*cp;          // D: groesser = naeher am Betrachter
  const s=Math.min(W/FIT[0],Hh/FIT[1])*zoom;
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
function render(){
  queued=false;if(W<2||Hh<2)return;
  faceList=[ground,...faces,...deco];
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
    const on=sel&&(sel===e.id||(sel==='wkehr'&&e.wing)||(sel==='dach'&&false));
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

/* ---------- Dachformen: nur beschreiben, nicht bewerten ---------- */
/* je Form: Name, Neigung [von,bis,Start], Gesellen-Text [Erkennen, Abbund, Unter dem Dach, Wetter, Frage], Kompakt-Text */
const FORMS={
 sattel:{n:'Satteldach',deg:[20,55,38],
  pro:['Zwei geneigte Flächen treffen sich am First. An beiden Stirnseiten steht ein Giebel.','Die Sparren einer Seite haben dieselbe Länge und dieselben Kerven.','Der Raum läuft über die ganze Hauslänge durch. Im Giebel sitzen normale Fenster.','Die Giebelwände stehen frei bis unter den First.','Was ändert sich im Dachraum, wenn du die Neigung flacher stellst?'],
  kurz:['2 schräge Flächen, 2 Giebel.','Die Sparren sind gleich lang.','Fenster im Giebel.','Die Giebelwände bekommen Wetter ab.','Schieb den Regler. Was passiert mit der Höhe?']},
 walm:{n:'Walmdach',deg:[20,45,30],
  pro:['Vier geneigte Flächen. Auch die Stirnseiten haben Dachflächen, es gibt keinen Giebel.','Vier Gratsparren. Daran laufen Schifter, die paarweise verschieden lang sind. Die schrägen Schnitte lassen Reststücke übrig.','An allen vier Seiten kommt die Schräge herunter.','Die Traufe läuft rundum. Der Wind trifft nirgends auf eine hohe Wand.','Vergleiche die Zahl der Grate und Sparrenlängen mit dem Satteldach.'],
  kurz:['4 schräge Flächen, kein Giebel.','4 Gratsparren. Viele Sparren sind verschieden lang.','Schrägen auf allen 4 Seiten.','Rundum geschützt.','Zähl die Grate.']},
 krueppel:{n:'Krüppelwalmdach',deg:[30,55,45],
  pro:['Ein Satteldach, bei dem nur die Giebelspitzen abgewalmt sind.','Vier kurze Gratsparren mit wenigen Schiftern.','Unter der kleinen Walmfläche bleibt ein Giebel mit Platz für Fenster.','Die hohe Giebelspitze fehlt. Dort greift der Wind sonst am stärksten an.','Was hat dieses Dach vom Satteldach und was vom Walmdach?'],
  kurz:['Satteldach, nur die Spitzen sind schräg.','4 kurze Gratsparren.','Fenster im Giebel.','Die Spitze ist geschützt.','Was ist wie beim Satteldach?']},
 pult:{n:'Pultdach',deg:[5,25,15],
  pro:['Eine einzige geneigte Fläche. Eine Wand ist hoch, die gegenüber niedrig.','Alle Sparren gleich. Die Giebelwände werden schräg abgebunden.','Auf der hohen Seite entsteht ein hoher Raum, zur Traufe hin wird er niedriger.','Die Dachfläche wird oft zur Wetterseite gelegt. Die hohe Wand bekommt dann große Fenster zur Sonne.','Wohin soll die Dachfläche zeigen, wenn eine PV-Anlage drauf soll?'],
  kurz:['1 schräge Fläche.','Alle Sparren sind gleich.','Eine Seite ist hoch, eine niedrig.','Die Fläche zeigt oft zum Wetter.','Wohin muss die Fläche für PV zeigen?']},
 flach:{n:'Flachdach',deg:[0,5,2],
  pro:['Höchstens 5° Neigung. Rundum steht meist eine Attika.','Deckenbalken mit Gefälle, darauf Schalung oder Platten und eine durchgehende Abdichtung.','Alle Räume haben gerade Wände. Ein Dachraum entsteht nicht.','Wasser läuft langsam ab. Die Abdichtung muss dicht sein und kontrolliert werden.','Was passiert bei 0° mit dem Wasser?'],
  kurz:['Fast eben. Höchstens 5°.','Balken mit etwas Gefälle und Folie.','Gerade Wände, kein Dachboden.','Wasser läuft langsam ab.','Was passiert bei 0°?']},
 mansard:{n:'Mansarddach',deg:null,
  pro:['Jede Dachseite ist geknickt. Unten steil, oben flach.','Zwei Sparrenlagen je Seite und ein zusätzliches Auflager am Knick.','Durch die steile untere Fläche steht man fast bis zur Außenwand aufrecht.','Der Knick ist eine Fuge, an der sorgfältig gedeckt und abgedichtet werden muss.','Vergleiche die nutzbare Breite mit dem Satteldach.'],
  kurz:['Geknickt. Unten steil, oben flach.','2 Sparren je Seite. 1 Auflager am Knick.','Viel Platz zum Stehen.','Der Knick muss dicht sein.','Wo ist mehr Platz als beim Satteldach?']}
};
const FK=Object.keys(FORMS),DEG={};for(const k of FK)DEG[k]=FORMS[k].deg?FORMS[k].deg[2]:0;
const HK=['first','grat','kehle','traufe','ortgang','haupt','walm','giebel','wkehr'];

/* ---------- Bedienung ---------- */
const $=id=>document.getElementById(id);
const info=$('info'),chips=$('chips'),seen=new Set(),seenF=new Set();
let rise=0;
function buildScene(){if(station===1)rise=buildForm(form,DEG[form]);else buildHaus();}
function chipList(){return station===1?FK:HK;}
function fillChips(){
  chips.innerHTML='';
  for(const k of chipList()){
    const b=document.createElement('button');b.textContent=station===1?FORMS[k].n:T[k].n;b.dataset.k=k;
    b.onclick=()=>{ if(quiz){answer(k);return;} if(station===1)selectForm(k);else select(k,null); };
    chips.appendChild(b);
  }
}
function mark(){const set=station===1?seenF:seen,act=station===1?form:sel;
  [...chips.children].forEach(b=>{b.classList.toggle('on',!quiz&&b.dataset.k===act);b.classList.toggle('seen',!quiz&&set.has(b.dataset.k));});}
function slider(){
  const f=FORMS[form],box=$('slider');
  box.classList.toggle('hidden',station!==1||!f.deg||!!quiz);
  if(f.deg){const r=$('deg');r.min=f.deg[0];r.max=f.deg[1];r.value=DEG[form];}
  readout();
}
function readout(){$('out').innerHTML=station===1&&FORMS[form].deg&&form!=='flach'
  ?`<b>${DEG[form]}°</b> · höchste Stelle <b>${rise.toFixed(2).replace('.',',')} m</b> über der Außenwand`
  :station===1&&form==='flach'?`<b>${DEG[form]}°</b> Gefälle`:'';}
$('deg').oninput=e=>{DEG[form]=+e.target.value;rise=buildForm(form,DEG[form]);readout();draw();};
function showForm(){
  if(quiz)return;
  const f=FORMS[form],v=version==='pro';
  const head=v?['Woran du es erkennst','🔨 Beim Abbund','🏠 Unter dem Dach','🌧️ Wind und Wetter','🤔 Denk nach']:['Form','🔨 Abbund','🏠 Innen','🌧️ Wetter','🤔 Frage'];
  const txt=v?f.pro:f.kurz;
  info.innerHTML=`<h2>${f.n}</h2>`+(tip?`<p class="tip">👆 ${T[tip].n}. ${T[tip].kurz[0]}</p>`:'')
    +head.map((h,i)=>`<h3>${h}</h3><p>${txt[i]}</p>`).join('')
    +`<p class="count">Angesehen: ${seenF.size} von ${FK.length}</p>`+(seenF.size===FK.length?'<p><button id="go">Weiter zu Station 2</button></p>':'');
  const go=$('go');if(go)go.onclick=()=>setStation(2);
}
function selectForm(k){form=k;tip=null;sel=null;selFace=null;seenF.add(k);buildScene();slider();mark();showForm();$('side').scrollTop=0;draw();}
function show(){
  if(quiz)return;
  if(station>2){showTask();return;}
  if(station===1){showForm();return;}
  if(!sel){info.innerHTML=version==='pro'
    ?'<h2>Das Haus mit Wiederkehr</h2><p>Tippe auf Kanten und Flächen. Überlege bei jeder zuerst selbst, wie sie heißt. Finde alle 9 Begriffe.</p>'
    :'<h2>Haus mit Wiederkehr</h2><p>Tippe auf eine Kante oder Fläche. Finde alle 9 Wörter.</p>';return;}
  const d=T[sel];
  info.innerHTML=`<h2>${d.n}</h2>`+(version==='pro'
    ?`<p>${d.pro[0]}</p><h3>🔨 Für uns Zimmerer</h3><p>${d.pro[1]}</p><h3>⚠️ Nicht verwechseln</h3><p>${d.pro[2]}</p>`
    :`<p>${d.kurz[0]}</p><p>${d.kurz[1]}</p>`)+`<p class="count">Entdeckt: ${HK.filter(k=>seen.has(k)).length} von ${HK.length}</p>`;
  $('side').scrollTop=0;
}
function select(k,f){sel=k;selFace=f;if(k)seen.add(k);mark();show();draw();}
function setStation(n){
  if(quiz)stopQuiz();
  station=n;sel=null;selFace=null;tip=null;
  for(const i of [1,2,3,4])$('s'+i).classList.toggle('on',n===i);
  $('main').classList.toggle('hidden',n>2);$('task').classList.toggle('hidden',n<3);
  if(n>2){showTask();$('task').scrollTop=0;return;}
  fillChips();if(n===1)seenF.add(form);buildScene();slider();mark();home();show();$('side').scrollTop=0;
}
for(const i of [1,2,3,4])$('s'+i).onclick=()=>setStation(i);

/* ---------- Station 3 und 4: ordnen, zuordnen, begründen ---------- */
const KEY='zim10dach_v3';
let A={rank:[],why1:'',why6:'',cases:{},name:''};
try{A=Object.assign(A,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(A));}catch(e){}};
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* Vertretbare Reihenfolge: links soll vor rechts stehen */
const RULES=[['sattel','walm'],['sattel','mansard'],['sattel','krueppel'],['pult','walm'],['pult','mansard'],['pult','krueppel'],['krueppel','walm']];
const CASES=[
 {id:'berg',who:'⛰️ Haus auf der windigen Höhe',pro:'„Bei uns pfeift der Wind. Trotzdem wollen wir unterm Dach ein Fenster an der Stirnseite.“',kurz:'Viel Wind. Ein Fenster im Giebel.',ok:['krueppel'],geht:{sattel:'Das Fenster passt. Die hohe Giebelspitze steht aber voll im Wind. Gibt es etwas Besseres?',mansard:'Das Fenster passt. Die große Giebelwand steht aber voll im Wind.'},no:'Prüfe, ob es noch einen Giebel mit Fenster gibt und wie viel der Wind angreifen kann.'},
 {id:'platz',who:'👨‍👩‍👧‍👦 Große Familie',pro:'„Unterm Dach wollen wir fast bis zur Außenwand aufrecht stehen.“',kurz:'Viel Platz zum Stehen unter dem Dach.',ok:['mansard'],geht:{},no:'Vergleiche, wie steil die Fläche direkt über der Außenwand ist.'},
 {id:'werk',who:'🔧 Werkstatt mit kleinem Budget',pro:'„Es muss schnell stehen und wenig kosten. Auf das Dach soll eine große PV-Anlage.“',kurz:'Schnell und billig. Große PV-Anlage.',ok:['pult','sattel'],geht:{flach:'Schnell geht es. Module müssten aber aufgeständert und das Dach gewartet werden.'},no:'Denk an gleiche Sparren und an eine große Fläche Richtung Süden.'},
 {id:'sturm',who:'🌧️ Haus am Feldrand',pro:'„Das Wetter kommt von allen Seiten. Keine Wand soll hoch im Regen stehen.“',kurz:'Alle Wände sollen geschützt sein.',ok:['walm'],geht:{krueppel:'Die Spitzen sind geschützt. Die Giebelwände stehen aber noch.'},no:'Such ein Dach, bei dem die Traufe rundum läuft.'},
 {id:'terr',who:'🪴 Garage neben dem Haus',pro:'„Oben auf der Garage möchten wir sitzen.“',kurz:'Auf dem Dach sitzen.',ok:['flach'],geht:{},no:'Auf welchem Dach kann ein Tisch stehen?'}
];
function judge(c){const v=A.cases[c.id]||{};if(!v.d)return null;
  if(c.ok.includes(v.d))return ['good','✅ Passt. Begründe jetzt, womit der Kunde leben muss.'];
  if(c.geht[v.d])return ['mid','🟡 '+c.geht[v.d]];
  return ['bad','❌ '+c.no];}
function rankHint(){
  const pos=k=>A.rank.indexOf(k),bad=RULES.filter(([a,b])=>pos(a)>pos(b));
  if(!bad.length)return ['good','✅ Diese Reihenfolge kannst du gut vertreten. Beim Flachdach darf man streiten.'];
  const [a,b]=bad[0];
  return ['mid',`🟡 Vergleiche noch einmal ${FORMS[a].n} und ${FORMS[b].n}. Schau in Station 1 auf die Zeile „Abbund“.`];
}
function showTask(){
  const el=$('task'),pro=version==='pro';
  if(station===3){
    const full=A.rank.length===FK.length;
    el.innerHTML=`<h2>Was ist schnell abgebunden, was macht Arbeit?</h2><p>${pro?'Tippe die Dächer der Reihe nach an. Beginne mit dem kleinsten Aufwand. Antippen in der Liste nimmt ein Dach zurück.':'Tippe die Dächer an. Zuerst das einfachste.'}</p>
    <ol id="list">${A.rank.map(k=>`<li><button data-r="${k}">${FORMS[k].n}</button></li>`).join('')}</ol>
    <div class="row">${FK.filter(k=>!A.rank.includes(k)).map(k=>`<button data-a="${k}">${FORMS[k].n}</button>`).join('')}</div>`
    +(full?`<label>Warum steht <b>${FORMS[A.rank[0]].n}</b> ganz vorne?<textarea data-t="why1" rows="3">${esc(A.why1)}</textarea></label>
      <label>Warum steht <b>${FORMS[A.rank[5]].n}</b> ganz hinten?<textarea data-t="why6" rows="3">${esc(A.why6)}</textarea></label>
      <p><button id="check">Prüfen</button></p><p id="hintR"></p><p><button id="nx">Weiter zu den Kunden</button></p>`:'');
    el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{A.rank.push(b.dataset.a);store();showTask();});
    el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{A.rank=A.rank.filter(k=>k!==b.dataset.r);store();showTask();});
    if(full){$('check').onclick=()=>{const [c,t]=rankHint();$('hintR').className=c;$('hintR').textContent=t;};$('nx').onclick=()=>setStation(4);}
  }else{
    el.innerHTML=`<h2>Fünf Kunden fragen uns</h2><p>${pro?'Wähle für jeden ein Dach. Schreib dazu, womit der Kunde dann leben muss. Manchmal geht mehr als eines.':'Wähle ein Dach. Was ist daran nicht so gut?'}</p>`
    +CASES.map(c=>{const v=A.cases[c.id]||{},j=judge(c);return `<section><h3>${c.who}</h3><p>${pro?c.pro:c.kurz}</p>
      <select data-c="${c.id}"><option value="">Dach wählen</option>${FK.map(k=>`<option value="${k}"${v.d===k?' selected':''}>${FORMS[k].n}</option>`).join('')}</select>
      <p class="${j?j[0]:''}" id="j_${c.id}">${j?j[1]:''}</p>
      <label>Der Kunde muss damit leben, dass …<textarea data-w="${c.id}" rows="2">${esc(v.w||'')}</textarea></label></section>`;}).join('')
    +`<p><button id="sum">Unser Ergebnis zeigen</button></p>`;
    el.querySelectorAll('[data-c]').forEach(x=>x.onchange=()=>{const id=x.dataset.c;A.cases[id]=Object.assign(A.cases[id]||{},{d:x.value});store();
      const j=judge(CASES.find(c=>c.id===id)),p=$('j_'+id);p.className=j?j[0]:'';p.textContent=j?j[1]:'';});
    el.querySelectorAll('[data-w]').forEach(x=>x.oninput=()=>{const id=x.dataset.w;A.cases[id]=Object.assign(A.cases[id]||{},{w:x.value});store();});
    $('sum').onclick=summary;
  }
  el.querySelectorAll('[data-t]').forEach(x=>x.oninput=()=>{A[x.dataset.t]=x.value;store();});
}
function summary(){
  const el=$('task'),n=k=>FORMS[k]?FORMS[k].n:'–';
  el.innerHTML=`<h2>Unser Ergebnis</h2><h3>Aufwand, von wenig nach viel</h3><ol>${A.rank.map(k=>`<li>${n(k)}</li>`).join('')||'<li>noch offen</li>'}</ol>
  <p><b>Vorne:</b> ${esc(A.why1)||'–'}</p><p><b>Hinten:</b> ${esc(A.why6)||'–'}</p><h3>Unsere Kunden</h3>`
  +CASES.map(c=>{const v=A.cases[c.id]||{};return `<p><b>${c.who}</b><br>${n(v.d)}. ${esc(v.w||'')}</p>`;}).join('')
  +`<p><button id="back">Zurück</button> <button id="wipe">Alles löschen</button></p>`;
  el.scrollTop=0;$('back').onclick=showTask;
  $('wipe').onclick=()=>{if(confirm('Wirklich alle Antworten löschen?')){A={rank:[],why1:'',why6:'',cases:{}};store();setStation(3);}};
}

/* Teste dich: Station 1 = Form erkennen, Station 2 = Begriff am Haus antippen */
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function ask(){
  const k=quiz.list[quiz.i];sel=null;selFace=null;quiz.open=true;
  const count=`<p>Aufgabe ${quiz.i+1} von ${quiz.list.length} · richtig: ${quiz.ok}</p>`;
  if(station===1){form=k;buildScene();home();info.innerHTML='<h2>Welches Dach ist das?</h2>'+count;}
  else info.innerHTML=`<h2>Tippe am Haus auf: ${T[k].n}</h2>`+count;
  mark();draw();
}
function answer(k,f){
  if(!quiz||!quiz.open)return;
  const want=quiz.list[quiz.i];
  const good=k===want||(want==='wkehr'&&((f&&f.wing)||quiz.wingEdge));
  quiz.open=false;if(good)quiz.ok++;
  let text;
  if(station===1){const f2=FORMS[want];text=`<h2>${good?'✅ Richtig':'❌ Das ist ein '+f2.n}</h2><p>${version==='pro'?f2.pro[0]:f2.kurz[0]}</p>`;}
  else{sel=want;selFace=null;draw();text=`<h2>${good?'✅ Richtig':'❌ Das war: '+T[k].n}</h2><p>${version==='pro'?T[want].pro[0]:T[want].kurz.join(' ')}</p>`;}
  info.innerHTML=text+'<p style="margin-top:10px"><button id="next">Weiter</button></p>';
  $('next').onclick=()=>{quiz.i++;
    if(quiz.i<quiz.list.length)ask();
    else{const ok=quiz.ok,n=quiz.list.length;stopQuiz();info.innerHTML=`<h2>${ok} von ${n} richtig</h2><p>${ok===n?'Stark. Damit kannst du beraten.':'Schau dir die fehlenden noch einmal an.'}</p>`;}};
}
function stopQuiz(){quiz=null;sel=null;$('quiz').textContent='Teste dich';chips.classList.toggle('hidden',false);slider();mark();draw();}
$('quiz').onclick=function(){
  if(quiz){stopQuiz();show();return;}
  quiz={list:shuffle(station===1?FK:HK),i:0,ok:0};this.textContent='Beenden';
  if(station===2)chips.classList.add('hidden');slider();ask();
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
  if(quiz){if(station===2){quiz.wingEdge=wingEdge;answer(k,f);}}
  else if(station===2)select(k,f);
  else{tip=k;sel=k;selFace=f;showForm();$('side').scrollTop=0;draw();}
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
document.querySelectorAll('#start button').forEach(b=>b.onclick=()=>{document.getElementById('start').classList.add('hidden');setVersion(b.dataset.v);setStation(1);});
setVersion('pro');setStation(1);
