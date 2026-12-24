/* The sky duel: two fighters drawn as light trails in 3D space over a low sun. Plain canvas, so it runs on every phone */
(function(){
var c=document.getElementById('sky'),x=c.getContext('2d'),W,H,D,ca='#ffc545',cb='#ff5a2c',N=46,ta=[],tb=[],sp=[],rings=[],last=0,clk=0,hit=0,vis=true,bg;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function rgb(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)}).join(',')}
function size(){D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;paint()}
function paint(){bg=document.createElement('canvas');bg.width=c.width;bg.height=c.height;var g=bg.getContext('2d');g.scale(D,D);var hz=H*.8,l=g.createLinearGradient(0,0,0,hz);
 l.addColorStop(0,'#0d0907');l.addColorStop(.45,'#3b1a0b');l.addColorStop(.75,'#a8461a');l.addColorStop(1,'#ffb04a');g.fillStyle=l;g.fillRect(0,0,W,H);
 var r=Math.min(W*.3,H*.3);g.fillStyle='#ffe0a0';g.beginPath();g.arc(W*.5,hz-r*.16,r,0,7);g.fill();
 /* cel-drawn cloud bands */
 [[.52,.12,'#c25a22'],[.6,.62,'#d8742c'],[.68,.2,'#ee9238'],[.735,.7,'#ffb657']].forEach(function(b,k){g.fillStyle=b[2];for(var i=0;i<4;i++){var y=H*b[0]+Math.sin(i*2.3+k)*6,cx=W*((b[1]+i*.37)%1.25-.1),w=W*(.2+.09*((i+k)%3));g.beginPath();g.moveTo(cx-w,y);g.quadraticCurveTo(cx-w*.2,y-11,cx+w,y-1);g.quadraticCurveTo(cx+w*.1,y+7,cx-w,y);g.fill()}});
 /* ridge */
 g.fillStyle='#0d0a08';g.beginPath();g.moveTo(0,H);[[0,.79],[.08,.765],[.17,.77],[.25,.79],[.3,.85],[.38,.865],[.46,.88],[.56,.875],[.64,.86],[.7,.84],[.75,.785],[.84,.765],[.93,.775],[1,.76]].forEach(function(p){g.lineTo(W*p[0],H*p[1])});g.lineTo(W,H);g.fill();
 man(g,W*.165,H*.772,1);man(g,W*.835,H*.768,-1)}
function man(g,X,Y,d){var s=Math.min(1.25,H/560);g.save();g.translate(X,Y);g.scale(d*s,s);g.fillStyle='#0d0a08';
 var P=function(a){g.beginPath();a.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.fill()};
 P([[-9,0],[-3,-24],[0,-34],[5,-24],[13,0],[8,0],[1,-19],[-4,0]]);P([[-7,-33],[-8,-56],[-1,-60],[7,-55],[6,-32]]);
 P([[-7,-56],[-22,-40],[-40,-34],[-31,-28],[-45,-17],[-27,-18],[-31,-6],[-14,-15],[-6,-30]]);
 P([[5,-55],[15,-42],[23,-45],[24,-41],[14,-36],[4,-47]]);
 if(d>0){g.beginPath();g.arc(0,-66,6.5,0,7);g.fill();P([[-5,-70],[-17,-73],[-26,-66],[-15,-66],[-20,-58],[-6,-62]]);P([[20,-42],[62,-60],[63,-57],[21,-39]])}
 else{g.beginPath();g.arc(0,-66,7,0,7);g.fill();P([[-5,-70],[-12,-85],[-1,-72]]);P([[4,-71],[13,-85],[7,-68]]);P([[21,-10],[24,-10],[25,-82],[22,-82]]);P([[23,-84],[41,-74],[39,-54],[24,-62]])}
 g.restore()}
/* smooth 3D path; the pair meets every 2.8 seconds */
function pos(t,s){var u=t/2.8,p=u-Math.floor(u),k=Math.floor(u),w=Math.sin(p*Math.PI),q=k*2.4,a=q+p*Math.PI*1.5*(k%2?1:-1)+(s?Math.PI:0);
 var mx=Math.sin(q*1.7)*.3*(1-w)+0,my=Math.cos(q*1.3)*.22;return [Math.cos(a)*w*1.15+mx,my+Math.sin(a*1.35+q)*w*.62,Math.sin(a)*w*1.1]}
function meet(k){var q=k*2.4;return[Math.sin(q*1.7)*.3,Math.cos(q*1.3)*.22,0]}
function proj(p,r){var cs=Math.cos(r),sn=Math.sin(r),X=p[0]*cs-p[2]*sn,Z=p[0]*sn+p[2]*cs,f=2.7/(3.2+Z),R=Math.min(W*.4,H*.36);return[W*.5+X*R*f,H*.36+p[1]*R*f,f]}
function trail(a,col,r){var n=a.length;if(n<6)return;var q=a.map(function(p){return proj(p,r)});
 [[1,'rgb('+col+')',9],[.3,'#fffaf0',9]].forEach(function(l){var L=[],K=[];for(var i=1;i<n-1;i++){var k=i/(n-1),dx=q[i+1][0]-q[i-1][0],dy=q[i+1][1]-q[i-1][1],d=Math.hypot(dx,dy)||1,w=l[2]*l[0]*q[i][2]*Math.pow(k,1.5)*Math.min(1,(1-k)/.16);L.push([q[i][0]-dy/d*w,q[i][1]+dx/d*w]);K.unshift([q[i][0]+dy/d*w*.35,q[i][1]-dx/d*w*.35])}
  x.fillStyle=l[1];x.beginPath();x.moveTo(q[0][0],q[0][1]);L.forEach(function(p){x.lineTo(p[0],p[1])});x.lineTo(q[n-1][0],q[n-1][1]);K.forEach(function(p){x.lineTo(p[0],p[1])});x.fill()});}
function draw(dt){clk+=dt;var k0=Math.floor((clk-dt)/2.8),k=Math.floor(clk/2.8),r=Math.sin(clk*.23)*.7,ra=rgb(ca),rb=rgb(cb);
 for(var s=0;s<3;s++){var t=clk-dt+dt*(s+1)/3;ta.push(pos(t,0));tb.push(pos(t,1))}while(ta.length>N*3){ta.shift();tb.shift()}
 if(k!==k0){hit=1;var m=meet(k);rings.push({p:m,t:0});for(var i=0;i<30;i++){var a=Math.random()*6.28,v=.5+Math.random()*1.9;sp.push({p:m.slice(),v:[Math.cos(a)*v,Math.sin(a)*v*.8,(Math.random()-.5)*v],t:0,c:i%2?ra:rb})}}
 hit=Math.max(0,hit-dt*3.4);var z=1+hit*hit*.05;
 x.setTransform(D,0,0,D,0,0);x.drawImage(bg,0,0,W,H);x.save();x.translate(W/2,H*.36);x.scale(z,z);x.translate(-W/2,-H*.36);
 trail(ta,ra,r);trail(tb,rb,r);x.globalCompositeOperation='lighter';
 rings=rings.filter(function(o){o.t+=dt*1.5;if(o.t>1)return false;var p=proj(o.p,r),R=Math.min(W,H)*.52*(1-Math.pow(1-o.t,3));x.strokeStyle='rgba(255,236,190,'+(1-o.t)*.8+')';x.lineWidth=7*(1-o.t);x.beginPath();x.ellipse(p[0],p[1],R,R*.36,-.12,0,7);x.stroke();return true});
 sp=sp.filter(function(o){o.t+=dt*1.25;if(o.t>1)return false;var p=proj(o.p,r);for(var i=0;i<3;i++)o.p[i]+=o.v[i]*dt;o.v[1]+=dt*.9;var q=proj(o.p,r),h=(1-o.t),dx=(q[0]-p[0])*5,dy=(q[1]-p[1])*5;x.fillStyle='rgba('+o.c+','+h+')';x.beginPath();x.moveTo(q[0]+dx,q[1]+dy);x.lineTo(q[0]-dy*.12-1.2,q[1]+dx*.12);x.lineTo(q[0]+dy*.12+1.2,q[1]-dx*.12);x.fill();return true});
 /* impact star, drawn as sharp flat shapes */
 if(hit>.35){var p=proj(meet(k),r),R=Math.min(W,H)*.36*hit;x.globalCompositeOperation='source-over';[[1,'rgb('+(k%2?ra:rb)+')'],[.62,'#fffaf0']].forEach(function(l){x.fillStyle=l[1];x.beginPath();for(var i=0;i<18;i++){var a=i*Math.PI/9+k,q=(i%2?.16:(.55+.45*Math.abs(Math.sin(i*3.1+k))))*R*l[0];x.lineTo(p[0]+Math.cos(a)*q,p[1]+Math.sin(a)*q)}x.fill()})}
 x.restore();x.globalCompositeOperation='source-over'}
function loop(t){if(!vis){last=0;return}var dt=last?Math.min(.05,(t-last)/1000):.016;last=t;draw(dt);requestAnimationFrame(loop)}
window.duel=function(a,b){ca=a;cb=b;if(still)one()};
window.duelAt=function(t){vis=false;clk=t-1.4;ta=[];tb=[];sp=[];rings=[];for(var i=0;i<110;i++)draw(1.4/110)};
function one(){duelAt(5.72)}
size();var lw=innerWidth;addEventListener('resize',function(){if(innerWidth!==lw){lw=innerWidth;size();if(still)one()}});
if(still)one();else{requestAnimationFrame(loop);if('IntersectionObserver'in window)new IntersectionObserver(function(r){var v=r[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(loop)}vis=v}).observe(c)}
})();
