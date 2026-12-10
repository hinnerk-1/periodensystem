/* Elementbühne: 3D-Atommodell (Canvas). Die Szenen je Element stehen in szenen.js. */
const hs=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const rgba=(h,a)=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return`rgba(${v},${a})`};
function fit(cv){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),W=Math.max(1,Math.round(r.width*d)),H=Math.max(1,Math.round(r.height*d));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.globalCompositeOperation='source-over';c.shadowBlur=0;c.globalAlpha=1;return[c,r.width,r.height]}
const kugel=(c,x,y,r,col,hell=.55)=>{const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(hell*.5,col);g.addColorStop(1,rgba(col,.15));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const glow=(c,x,y,r,col,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};

/* ---------- 3D-Atommodell ---------- */
function atom(cv,e,t,col,schalen){
 const[c,w,h]=fit(cv),cx=w/2,cy=h/2,M=Math.min(w,h)/2,s=schalen,n=s.length;c.clearRect(0,0,w,h);
 glow(c,cx,cy,M*1.05,col,.16);
 for(let i=0;i<70;i++){const x=hs(i)*w+Math.sin(t*.3+i)*8,y=((hs(i+99)+t*.012*(1+hs(i+7)))%1)*h,a=.12+.3*Math.abs(Math.sin(t*.8+i));c.fillStyle=`rgba(220,235,255,${a})`;c.beginPath();c.arc(x,y,.6+hs(i+3)*1.3,0,7);c.fill()}
 const yaw=t*.22,tilt=.38,f=M*3.4;
 const P=(x,y,z)=>{const X=x*Math.cos(yaw)+z*Math.sin(yaw),Z=-x*Math.sin(yaw)+z*Math.cos(yaw),Y=y*Math.cos(tilt)-Z*Math.sin(tilt),Z2=y*Math.sin(tilt)+Z*Math.cos(tilt),q=f/(f+Z2);return[cx+X*q,cy+Y*q,Z2,q]};
 const r0=M*.22,st=(M*.9-r0)/Math.max(1,n);
 const bahn=(i,th)=>{const R=r0+st*(i+1),inc=1.05+.45*Math.sin(i*1.9+.3),nod=i*1.13+.5,x=R*Math.cos(th),y=R*Math.sin(th),y1=y*Math.cos(inc),z1=y*Math.sin(inc);return P(x*Math.cos(nod)-y1*Math.sin(nod),x*Math.sin(nod)+y1*Math.cos(nod),z1)};
 c.lineWidth=1.1;for(let i=0;i<n;i++){const au=i===n-1;let a=bahn(i,0);for(let k=1;k<=72;k++){const b=bahn(i,k/72*Math.PI*2);c.strokeStyle=au?rgba(col,b[2]>0?.18:.5):`rgba(190,215,240,${b[2]>0?.1:.28})`;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();a=b}}
 const el=[];s.forEach((k,i)=>{const om=.9/(1+i*.45);for(let j=0;j<k;j++){const th=om*t*1.6+j/k*Math.PI*2+i;el.push({i,th,p:bahn(i,th),au:i===n-1})}});
 const zeichne=o=>{c.globalCompositeOperation='lighter';const cl=o.au?col:'#bfe3ff';for(let m=1;m<9;m++){const p=bahn(o.i,o.th-m*.045),q=bahn(o.i,o.th-(m-1)*.045);c.strokeStyle=rgba(cl,.5*(1-m/9));c.lineWidth=2.6*p[3];c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}
  glow(c,o.p[0],o.p[1],(o.au?14:9)*o.p[3],cl,.85);c.fillStyle='#fff';c.beginPath();c.arc(o.p[0],o.p[1],(o.au?2.6:1.9)*o.p[3],0,7);c.fill();c.globalCompositeOperation='source-over'};
 el.filter(o=>o.p[2]>0).forEach(zeichne);
 const A=Math.max(1,Math.round(e.mv)),cnt=Math.min(A,64),Rn=r0*(.32+.42*Math.cbrt(cnt/64)),rs=Math.max(r0*.1,Rn*1.05/Math.cbrt(cnt)+1),sp=t*.5,puls=1+.06*Math.sin(t*2.4);
 glow(c,cx,cy,Rn*3.2*puls,'#ff8f78',.35);
 const N=[];for(let i=0;i<cnt;i++){const y=1-2*(i+.5)/cnt,r=Math.sqrt(1-y*y),ph=i*2.39996,rr=Rn*Math.cbrt((i+.6)/cnt),x=Math.cos(ph+sp)*r*rr,z=Math.sin(ph+sp)*r*rr;const p=P(x,y*rr,z);N.push({p,pr:(i*e.z)%A<e.z||cnt===1})}
 N.sort((a,b)=>b.p[2]-a.p[2]).forEach(o=>kugel(c,o.p[0],o.p[1],rs*o.p[3],o.pr?'#ff7a5c':'#a9c8e8'));
 el.filter(o=>o.p[2]<=0).forEach(zeichne)}

