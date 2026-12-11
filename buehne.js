/* Elementbühne: Schalenmodell (Canvas). Die Szenen je Element stehen in szenen.js. */
const hs=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const rgba=(h,a)=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return`rgba(${v},${a})`};
function fit(cv){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),W=Math.max(1,Math.round(r.width*d)),H=Math.max(1,Math.round(r.height*d));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.globalCompositeOperation='source-over';c.shadowBlur=0;c.globalAlpha=1;return[c,r.width,r.height]}
const kugel=(c,x,y,r,col,hell=.55)=>{const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(hell*.5,col);g.addColorStop(1,rgba(col,.15));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const glow=(c,x,y,r,col,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};

/* ---------- Schalenmodell (statisch, zum Zählen) ----------
   Jede Schale hat bei allen Elementen denselben Radius (Platz für 7 Schalen).
   Die Elektronen stehen gleichmäßig verteilt, das erste immer oben (12 Uhr), weiter im Uhrzeigersinn.
   So lassen sich Elemente direkt vergleichen. Die Außenschale trägt die Familienfarbe. */
function atomZ(c,cx,cy,M,e,s,col){const n=s.length,r0=M*.13,st=(M-r0)/7;
 s.forEach((k,i)=>{const R=r0+st*(i+1),au=i===n-1;
  c.strokeStyle=au?rgba(col,.75):'rgba(200,220,240,.5)';c.lineWidth=au?2:1.4;c.beginPath();c.arc(cx,cy,R,0,Math.PI*2);c.stroke();
  const re=Math.max(2,Math.min(st*.2,6.5,Math.PI*R/k*.62));
  for(let j=0;j<k;j++){const a=-Math.PI/2+j/k*Math.PI*2,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);
   c.fillStyle=au?col:'#e8f1fa';c.beginPath();c.arc(x,y,re,0,Math.PI*2);c.fill();c.strokeStyle='rgba(3,9,18,.9)';c.lineWidth=1.2;c.stroke()}});
 c.fillStyle='#ff8f78';c.beginPath();c.arc(cx,cy,r0,0,Math.PI*2);c.fill();
 const fs=Math.max(9,Math.min(r0*.62,22));c.fillStyle='#2a0e06';c.font=`700 ${fs}px Inter,system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(e.z+'+',cx,cy+1)}
/* P = Vergleichspartner {e,s,col} oder null: dann zwei Atome im selben Maßstab nebeneinander */
function atom(cv,e,t,col,schalen,P){
 const[c,w,h]=fit(cv);c.clearRect(0,0,w,h);
 if(!P){atomZ(c,w/2,h/2,Math.min(w,h)/2*.94,e,schalen,col);return}
 const top=30,M=Math.min(w/2,h-top)/2*.94,cy=top+(h-top)/2;
 [[e,schalen,col,w/4],[P.e,P.s,P.col,w*3/4]].forEach(([x,sx,cx_,cx])=>{atomZ(c,cx,cy,M,x,sx,cx_);
  c.fillStyle=cx_;c.font='600 20px Fraunces,Georgia,serif';c.textAlign='center';c.textBaseline='top';c.fillText(x.s,cx,2)})}

