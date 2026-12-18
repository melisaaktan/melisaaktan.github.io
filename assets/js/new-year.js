/* MA v120. Decorative layer, measured against the existing layout. */
(()=>{
 const base=new URL('../images/new-year.png',document.currentScript.src).href;
 let stop=null,timer;
 function sync(){
  clearTimeout(timer);
  const d=new Date(),m=d.getMonth(),day=d.getDate();
  const active=(m===11&&day>=15)||(m===0&&day<=15);
  if(active&&!stop)stop=start();
  if(!active&&stop){stop();stop=null}
  const midnight=new Date(d.getFullYear(),m,day+1);
  timer=setTimeout(sync,Math.max(50,midnight-d+10));
 }
 function start(){
 const head=document.querySelector('[data-ma-header]'),brand=head.querySelector('.brand'),nav=head.querySelector('nav');
 const hero=document.querySelector('.hero-profile'),photo=hero?.querySelector('.hero-pre-open img');
 const layer=document.createElement('div');layer.setAttribute('aria-hidden','true');layer.id='ma-winter';
 layer.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:3;contain:strict';
 const sides=[[216,1456],[216,1456],[1188,144],[330,330]].map(([width,height])=>{
  const el=document.createElement('canvas');Object.assign(el,{width,height});
  el.style.cssText='position:absolute;display:none;pointer-events:none;max-width:none';layer.append(el);return el
 });
 document.body.append(layer);
 let frame,layoutFrame,closed=false;
 const enabled=[false,false,false,false];
 function place(i,x,y,w,h){
  const st=sides[i].style;
  enabled[i]=w>0&&h>0&&y+h>0&&y<innerHeight;
  st.display=enabled[i]?'block':'none';
  if(enabled[i])Object.assign(st,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
 }
 function layout(){
  layoutFrame=0;
  const W=layer.clientWidth,H=layer.clientHeight,r=head.getBoundingClientRect();
  let gap=Math.min(r.left,W-r.right);
  for(const e of document.querySelectorAll('body>main,body>footer')){
   const box=e.getBoundingClientRect();gap=Math.min(gap,box.left,W-box.right)
  }
  const sh=H*.919,sw=gap>=56?Math.min(sh*108/728,gap-8):0;
  place(0,(gap-sw)/2,(H-sh)/2,sw,sh);place(1,W-(gap+sw)/2,(H-sh)/2,sw,sh);
  const l=brand.getBoundingClientRect().right+16,right=nav.getBoundingClientRect().left-16;
  const ww=right-l>=290?Math.min(right-l,594):0,wh=ww*72/594;
  place(2,(l+right-ww)/2,r.top+r.height-wh-5,ww,wh);
  let size=0,x=0,y=0;
  if(photo&&W>760){
   const box=photo.getBoundingClientRect(),rightEdge=box.left-9;
   const textBounds=sel=>{const range=document.createRange();range.selectNodeContents(hero.querySelector(sel));return range.getBoundingClientRect()};
   const left=Math.max(...['.eyebrow','h1','h2'].map(sel=>textBounds(sel).right))+5;
   const top=Math.max(hero.getBoundingClientRect().top+8,box.top-5),bottom=textBounds('p').top-5;
   size=Math.min(110,rightEdge-left,bottom-top);
   if(size<64)size=0;
   x=(left+rightEdge-size)/2;y=top+Math.max(0,Math.min(6,(bottom-top-size)/2));
  }
  place(3,x,y,size,size)
 }
 function requestLayout(){if(!layoutFrame&&!closed)layoutFrame=requestAnimationFrame(layout)}
 const ro=new ResizeObserver(requestLayout);
 for(const el of [head,brand,nav,hero,photo,layer])if(el)ro.observe(el);
 window.addEventListener('scroll',requestLayout,{passive:true});window.addEventListener('resize',requestLayout);
 document.fonts.ready.then(requestLayout);layout();
 const deco=new Image();
let mode=0,t=0,prev=0,c,seed,ink='#363738',accent;
const {sin,cos,PI}=Math,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function year(d){return d.getFullYear()+(d.getMonth()===0?0:1)}
function oval(x,y,w,h,col,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI);c.fillStyle=col;c.fill()}
function line(x,y,X,Y,col,w=.7){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function form(d,col,stroke=ink,w=1){let p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p)}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}return p}
const textures=new Map();function fur(d,col='#faf9f5',angle=0){
 let p=form(d,col);c.save();c.clip(p);
 let lines=textures.get(angle);if(!lines){lines=new Path2D();for(let i=0;i<950;i++){let x=rnd()*100-50,y=rnd()*120-95,a=angle+.025*x+rnd()*.55;lines.moveTo(x,y);lines.lineTo(x+4*sin(a),y+5*cos(a))}textures.set(angle,lines)}c.lineWidth=.48;c.strokeStyle='#282c343d';c.stroke(lines)
 c.restore();c.save();c.translate(.65,-.55);form(d,null,'#44444488',.43);c.restore()
}
function led(x,y,k,color='255,177,38'){
 let f=.5+.5*sin(t*2.9+k*2.4+sin(k+t)),r=5+8*f,g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,'rgba(255,255,232,1)');g.addColorStop(.24,'rgba('+color+','+(.19+.72*f)+')');g.addColorStop(1,'rgba('+color+',0)');oval(x,y,r,r,g);oval(x,y,1.2+f,1.2+f,'#fffce5')
}
function paint(side){
 c=sides[side].getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,108,728);c.save();
 if(side){c.translate(108,0);c.scale(-1,1)}
 let cx=[169,503,844][mode],scale=.472;
 c.drawImage(deco,cx-114,0,228,1536,.2,1,107.6,725);
 let bulbs=[
 [[187,60],[139,133],[176,224],[152,266],[125,356],[182,406],[217,479],[138,526],[196,584],[173,672],[206,736],[156,824],[120,916],[190,988],[155,1056],[142,1162],[160,1230],[196,1322],[157,1398],[173,1502]],
 [[509,40],[476,168],[523,138],[544,238],[477,334],[520,378],[542,461],[466,550],[507,593],[524,695],[473,763],[492,863],[524,938],[531,994],[497,1070],[469,1185],[507,1286],[474,1342],[503,1493]],
 [[829,82],[854,198],[815,264],[878,340],[788,400],[829,449],[870,553],[853,627],[785,671],[806,744],[861,858],[809,963],[852,1033],[839,1090],[786,1140],[813,1210],[873,1292],[824,1406],[841,1470]]
 ][mode];
 bulbs.forEach(([x,y],i)=>led(54+(x-cx)*scale,1+y*scale,i+side,mode===2?'70,169,255':'255,161,8'));c.restore();
 seed=81+side;for(let i=0;i<80;i++){let y=(rnd()*728+t*(17+23*rnd()))%728,x=rnd()*108+7*sin(t+i),r=.6+1.65*rnd();c.globalAlpha=Math.min(1,y/20,(728-y)/20);oval(x,y,r,r,'#9ac3dfaa');oval(x-.3,y-.4,r*.73,r*.73,'white');c.globalAlpha=1}
}
function grad(a,b,x,y,...colors){let g=c.createLinearGradient(a,b,x,y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function star(x,y,r,n,color,ratio=.46){c.beginPath();for(let i=0;i<n*2;i++){let a=i*PI/n-PI/2,R=i%2?r*ratio:r;c.lineTo(x+R*cos(a),y+R*sin(a))}c.closePath();c.fillStyle=color;c.fill()}
function badge(){
 c=sides[3].getContext('2d');c.setTransform(3,0,0,3,165,165);c.clearRect(-55,-55,110,110);
 const gold=grad(-35,-41,31,42,'#b96a05','#ffe680','#fffbd7','#d88a0d','#fff198','#b96906'),tone=['#b6072b','#006554','#312287'][mode],bright=['#ff4250','#00cba4','#4383ff'][mode];
 let g=c.createRadialGradient(-14,-27,1,0,0,48);g.addColorStop(0,bright);g.addColorStop(.75,tone);g.addColorStop(1,['#630821','#002d31','#20154b'][mode]);
 c.save();c.shadowColor='#49331066';c.shadowBlur=8;c.shadowOffsetY=4;
 if(mode===0)star(0,0,52,28,gold,.89);
 if(mode===1){for(let d of [-1,1]){c.save();c.scale(d,1);form('M6 28 L18 53 L27 44 L40 45 L27 18Z','#df1432','#fcbd41',1.5);c.restore()}oval(0,-5,46,46,gold)}
 if(mode===2)star(0,0,53,12,gold,.79);c.restore();
 if(mode===1)c.translate(0,-5);
 oval(0,0,44,44,gold);oval(0,0,41,41,g);oval(0,0,38,38,gold);oval(0,0,37,37,g);
 c.textAlign='center';c.textBaseline='middle';
 let msg='HAPPY NEW YEAR';for(let i=0;i<msg.length;i++){c.save();c.rotate((i-6.5)*.182);c.fillStyle='#fffce2';c.font='bold 8.2px Arial';c.fillText(msg[i],0,-31);c.restore()}
 for(let i=-1;i<=1;i++)star(i*10,-14, i?2.3:4,5,gold);
 if(mode===1){form('M-51 -7 Q0 -4 51 -7 L48 3 L51 16 Q0 21 -51 16 L-48 3Z','#b40c2b',gold,1.6)}
 c.font='bold 30px Georgia,serif';c.fillStyle='#481128';c.fillText(year(new Date()),0,6,67);c.fillStyle=grad(0,-7,0,16,'#ffdb60','#fffde3','#ffe189','#ffb421');c.fillText(year(new Date()),0,4.5,67);
 for(let i=-2;i<=2;i++)star(i*10,27-i*i*1.2,i?2.7:5,mode===2?6:5,gold);
 c.save();c.beginPath();c.arc(0,0,41,0,PI*2);c.clip();let x=(t*45)%207-108;c.fillStyle=grad(x-15,0,x+18,12,'#ffffff00','#ffffff58','#ffffff00');c.fillRect(-44,-44,88,88);c.restore();
 for(let i=0;i<3;i++){let a=i*2.2-1.05;star(42*cos(a),42*sin(a),4+3*sin(t*3+i*2),4,'#fffde1',.23)}
}
let animals,tracks=[],powder=[],life=0,game=null,invite;
const range=(a,b)=>a+Math.random()*(b-a),clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
let waiting,quietAt,clearing,gate,firstDir;
function reset(){
 pup=null;life=0;tracks=[];powder=[];game=null;invite=range(4,5);animals=[];gate=0;clearing=false;quietAt=range(12,15);firstDir=Math.random()<.5?1:-1;
 let ids=[1,0,2],times=[0,range(1.9,3.3),range(6,8)];
 waiting=times.map((due,k)=>({i:ids.splice(k===0?0:Math.floor(Math.random()*ids.length),1)[0],due,dir:k===0?firstDir:k===1?-firstDir:Math.random()<.5?1:-1,first:k}))
}
function stopGame(){
 if(!game)return;
 for(let p of [game.a,game.b]){p.state='wander';decide(p)}
 game=null;invite=life+range(2,4)
}
function depart(p,dir,pace){
 if(game&&(game.a===p||game.b===p))stopGame();
 p.state='exit';p.goal=dir>0?715:-121;p.pace=pace||range(78,121);p.out=dir
}
function leaveTogether(){
 stopGame();clearing=true;
 let dir=animals.reduce((sum,p)=>sum+p.x-297,0)>0?1:-1;
 for(let p of animals)depart(p,dir,range(107,135));
}
function traffic(){
 for(let j=animals.length-1;j>=0;j--){
 let p=animals[j];if(p.state==='exit'&&(p.x< -56||p.x>650)){
 animals.splice(j,1);waiting.push({i:p.i,due:life+range(5,25),dir:Math.random()<.5?1:-1});
 if(!animals.length){pup={x:-58,a:0,step:0,start:life+range(1.15,1.9),speed:range(132,158)};
 clearing=false;quietAt=life+range(32,57);
 waiting.sort((a,b)=>a.due-b.due);
 waiting[0].due=life+range(3,6.8);for(let k=1;k<waiting.length;k++)waiting[k].due=Math.max(waiting[k].due,waiting[0].due+range(2,7))
 }
 }}
 if(life>quietAt&&animals.length&&!clearing)leaveTogether();
 if(clearing||pup)return;
 for(let p of animals){
 if(p.state==='enter'&&(p.dir===1?p.x>94:p.x<500)){p.state='wander';p.until=life+range(1.2,2.6)}
 if(p.state==='exit'||p.state==='enter'||p.leave>life)continue;
 let j=animals.indexOf(p);
 if(j===0||j===animals.length-1){
 let dir=animals.length===1?p.out:j===0?-1:1;
 if(game&&game.leader===p&&game.dir===dir&&Math.random()<.45){let friend=game.friend;depart(p,dir,114);depart(friend,dir,118)}
 else depart(p,dir)
 }else{p.leave=life+range(2,4);let edge=animals[p.x<297?0:2];edge.leave=Math.min(edge.leave,life+1)}
 }
 if(life<gate)return;
 waiting.sort((a,b)=>a.due-b.due);let w=waiting[0];if(!w||w.due>life)return;
 let free=d=>{let e=d===1?animals[0]:animals.at(-1);return !e||((d===1?e.x:594-e.x)>135&&e.state!=='exit')};
 let dir=w.dir;if(!free(dir))dir=-dir;if(!free(dir))return;
 let i=w.i;waiting.shift();gate=life+range(1.3,2.2);
 let p={i,dir,x:dir===1?-55:649,goal:dir===1?range(188,405):range(189,406),v:dir*79,age:range(1,9),state:'enter',pace:[93,79,112][i],energy:1,phase:0,turn:0,pose:0,offset:range(-1,1),dye:['#9c3334','#226252','#405579'][i],until:life+3,leave:life+(w.first===0?range(9,12):range(8,40)),out:Math.random()<.5?1:-1};
 if(dir===1)animals.unshift(p);else animals.push(p);
}
function decide(p){
 let low=p.energy<.31,rest=low||(p.state==='wander'&&Math.random()<.57);
 p.state=rest?'rest':'wander';p.until=life+(rest?(low?range(2,4):range(.65,2.4)):range(1.1,3.6));
 p.goal=rest?p.x:clamp(p.x+range(68,197)*(Math.random()<.5?-1:1),52,542);
 p.pace=[85,58,112][p.i]*range(.72,1.34);
}
function playPair(){
 let pairs=animals.slice(1).map((p,j)=>[animals[j],p]).filter(pair=>pair.every(p=>['wander','rest'].includes(p.state)&&p.energy>.3&&!p.turn));
 if(!pairs.length)return;
 let [a,b]=pairs[Math.floor(Math.random()*pairs.length)],sign=1,mid=clamp((a.x+b.x)/2,110,484);
 game={a,b,sign,mid,until:life+3,part:0};a.state=b.state='meet';a.goal=mid-sign*41;b.goal=mid+sign*41
}
function interact(){
 if(!game){if(life>invite&&animals.length>1)playPair();return}
 let {a,b,sign,part,until}=game,gap=Math.abs(a.x-b.x);
 if(!part&&(gap<88||life>until)){
 game.part=1;game.until=life+range(.52,1.18);a.state=b.state='greet';a.goal=a.x;b.goal=b.x;
 }else if(part===1&&life>until){
 game.part=2;game.until=life+range(1.25,2.45);
 let dir=(sign===1?542-b.x:b.x-52)>88?sign:-sign;
 game.leader=dir===sign?b:a;game.friend=dir===sign?a:b;game.dir=dir;
 game.leader.goal=clamp(game.leader.x+dir*range(104,217),52,542);game.leader.state='dash';game.friend.state='follow'
 }else if(part===2){
 game.friend.goal=game.leader.x-game.dir*93;
 if(life>until){game=null;invite=life+range(2.1,5.6);for(let p of [a,b]){p.state='wander';decide(p)}}
 }
}
function printStep(p){
 let x=p.x-11*p.dir,y=64+p.offset;
 for(let k of (p.i===0?[-1,1]:[Math.sin(p.phase+.1)>0?1:-1]))tracks.push({x,y:y+k*2.25,type:p.i,dir:p.dir,time:life});
 if(Math.abs(p.v)>56)for(let i=0;i<4;i++)powder.push({x,y,dx:-p.dir*range(10,52),dy:-range(14,44),age:0})
}
function move(dt){
 life+=dt;visit(dt);traffic();interact();tracks=tracks.filter(z=>life-z.time<4.8);powder=powder.filter(z=>(z.age+=dt)<.34);
 for(let p of animals){
 if((p.state==='wander'||p.state==='rest')&&life>p.until)decide(p);
 let diff=p.goal-p.x,sg=Math.sign(diff),pace=({meet:93,follow:109,dash:134})[p.state]||p.pace;
 let speed=Math.min(pace*(1+.14*sin(life*3.1+p.age)+.08*sin(life*5+p.age)),Math.sqrt(Math.abs(diff)*430),Math.abs(diff)*4);
 let near=sg?animals[animals.indexOf(p)+sg]:null;if(near)speed=Math.min(speed,Math.max(0,Math.abs(near.x-p.x)-80)*4.2);
 if(near&&speed<4&&Math.abs(diff)>35&&p.state==='wander'){
 p.goal=clamp(p.x-sg*range(65,148),52,542);p.until=life+range(1.2,2.6)
 }
 if(near&&speed<10&&p.state==='dash'&&near.state==='wander')near.goal=clamp(near.x+sg*135,52,542);
 let facing=p.state==='greet'?Math.sign((game.a===p?game.b:game.a).x-p.x):Math.abs(diff)>7?sg:p.dir;
 if(p.turn>0){
 let old=p.turn;p.turn=Math.max(0,p.turn-dt);
 if(old>.26*p.span&&p.turn<=.26*p.span)tracks.push({x:p.x+5*p.dir,y:64+p.offset,type:p.i,dir:p.dir,time:life});
 if(!p.turn)p.dir*=-1;
 }else if(facing!==p.dir&&Math.abs(p.v)<9)pivot(p);
 if(p.turn||p.dir!==sg)speed=0;if(p.turn)p.until+=dt;
 if(p.i===0)speed*=1-.31*cos(p.phase);let rate=p.i===2?440:310;p.v+=clamp(sg*speed-p.v,-rate*dt,rate*dt);
 p.x+=p.v*dt;if(!['enter','exit'].includes(p.state))p.x=clamp(p.x,51,543);
 let stride=[42,38,41][p.i],old=p.phase;
 p.phase+=Math.abs(p.v)*dt*2*PI/stride;
 let cycle=p.i===0?2*PI:PI;
 if(Math.floor(old/cycle)!==Math.floor(p.phase/cycle))printStep(p);
 p.energy=clamp(p.energy+dt*(Math.abs(p.v)<8?.18:-.078),0,1);
 p.pose+=((Math.abs(p.v)<6?1:0)-p.pose)*(1-Math.exp(-dt*5));
 }
 for(let i=0;i<animals.length-1;i++){let a=animals[i],b=animals[i+1];if(b.x-a.x<78){a.x=(a.x+b.x)/2-39;b.x=a.x+78;a.v=Math.min(0,a.v);b.v=Math.max(0,b.v)}}
}
function snow(){let t=life;
 c.save();c.beginPath();c.moveTo(0,72);for(let x=0;x<=594;x+=2)c.lineTo(x,57+1.1*sin(x*.071)+.7*cos(.133*x));c.lineTo(594,72);c.closePath();c.fillStyle=grad(0,55,0,72,'#b5d4e7','#e1f2fc','#f6fbff','#c9e2ef');c.fill();
 seed=21;
 for(let i=0;i<210;i++)oval(rnd()*594,58+rnd()*14,rnd()*1.7,.65,i%3?'#ffffffcc':'#abcee480');
 for(let i=0;i<76;i++){let y=(rnd()*68+t*(6+rnd()*14))%68;oval(rnd()*594+sin(t+i)*5,y,.5+rnd()*.95,1,'#92c2df88')}
 for(let z of tracks){c.save();c.translate(z.x,z.y);c.scale(z.dir,1);c.globalAlpha=.86*Math.min(1,(4.8-t+z.time)/3.8);c.rotate(z.y<64?-.19:.19);
 let col='#678a9f';oval(0,1,3,2,'white');if(!z.type){oval(0,0,3.3,1.35,col);oval(3.6,0,.7,.8,col)}else{oval(-.9,0,z.type===1?1.7:2,1.65,col);for(let i=-1;i<=1;i++)oval(2-Math.abs(i)*.8,i*1.85,z.type===2?1.33:.98,.73,col)}c.restore()}
 c.restore()
}
let pup=null;
function visit(dt){
 if(!pup||life<pup.start)return;
 const d=pup,old=d.x;
 d.x+=dt*d.speed*(1+.065*sin(3*life)+.04*cos(d.a));
 d.a+=(d.x-old)*PI*2/59;
 if(d.a>=d.step){
 let side=d.step%(2*PI)<PI?1:-1;
 tracks.push({x:d.x-9,y:64+side*2.6,type:3,time:life,dir:1});d.step+=PI;
 for(let k=0;k<3;k++)powder.push({x:d.x-9,y:63,dx:-range(15,60),dy:-range(16,42),age:0})
 }
 if(d.x>653){pup=null;gate=life+range(1.1,2.3)}
}
function dog(){
 if(!pup||life<pup.start)return;
 let {x,a}=pup,bounce=2.4+2.3*cos(2*a),white='#fffdf6',dark='#222127',tan='#cb8e53';
 c.save();c.translate(x,64);c.scale(.79,.79);c.lineCap='round';c.lineJoin='round';oval(0,0,27-bounce,2,'#35496026');
 function paw(front,far){
 let q=a+(front?0:PI)+(far?.87:0),root=front?15:-17,foot=root+12*cos(q),bottom=-2.5-10*Math.max(0,-sin(q))-Math.max(0,bounce-3),joint=(root+foot)*.5+(front?-4:5),shade=far?'#b4b2b2':white;
 let path='M'+root+' '+(-22-bounce)+' Q'+joint+' -14 '+foot+' '+bottom+' l4 0';
 form(path,null,ink,6.4);form(path,null,shade,4.7);oval(foot+2,bottom,3.25,2.1,shade)
 }
 paw(false,true);paw(true,true);
 c.save();c.translate(0,-bounce);
 let tail='M-20 -30 Q-34 -30 -37 '+(-44+5*sin(a+.5));form(tail,null,ink,5);form(tail,null,white,3.3);
 fur('M-24 -23 Q-27 -36 -14 -35 Q7 -33 16 -38 L24 -49 L31 -39 Q28 -13 15 -13 Q-3 -20 -15 -14 Q-25 -14 -24 -23Z',white);
 c.restore();paw(false,false);paw(true,false);
 c.translate(23,-43-bounce+.95*sin(a));c.rotate(.073*sin(a-.5));
 let glance=Math.exp(-(((x-300)/84)**2)),f=1-.84*glance;
 c.rotate(-.12*glance);
 for(let side of [-1,1]){
 c.save();c.translate(side*13,-11);c.scale(side,1);c.rotate(.12+.23*sin(a-.65));
 fur('M-6 3 Q-6 -8 1 -6 Q13 -4 8 12 Q6 16 2 6Z',dark);c.restore()}
 fur('M-16 -2 Q-17 -17 0 -16 Q15 -17 17 -4 Q20 13 3 15 Q-15 14 -16 -2Z',dark);
 for(let k of [-1,1]){
 let eye=k*7+6*f,vis=k<0?1:1-.95*f;
 oval(eye,-7.4,3.5*vis,1.85,tan,k*.34);
 oval(eye,-1,4.15*vis,4.3,'#928681');oval(eye+.4,-1,3.8*vis,3.98,'#151419');oval(eye+1.25,-2.6,1.3*vis,1.25,'white');
 oval(k*9+5*f,6,4.3*vis,2.65,tan,-k*.41)}
 oval(11*f,10,9,5,white);oval(11*f,7.3,8,4.3,'#484349');oval(15*f,6,4.4,3.2,'#0c0c10');oval(15*f+1,4.8,1.55,.64,'#acb2bc');
 form('M'+(12*f-4)+' 10 q4 4 8 0',null,dark,1);c.restore()
}

function walk(){
 c=sides[2].getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,594,72);snow();dog();for(let p of animals)drawPet(p);
 for(let z of powder){let u=z.age;oval(z.x+z.dx*u,z.y+z.dy*u+100*u*u,1.3,1.1,'#a4cce6bb')}
}
function pivot(p){
 if(p.turn)return;
 p.span=[range(.4,.8),range(.8,1.5),range(.3,.7)][p.i];p.turn=p.span;
}
function smooth(u){u=clamp(u,0,1);return u*u*(3-2*u)}
function drawPet(p){
 const type=p.i,cat=type===1,sq=type===2,bunny=!cat&&!sq,t=life+p.age,a=p.phase,run=Math.min(1,Math.abs(p.v)/36);
 const u=p.turn?1-p.turn/p.span:0,arc=sin(PI*u)**2,dir=p.dir;
 const yaw=(start,end)=>dir*cos(PI*smooth((u-start)/(end-start)));
 const h=yaw(0,.72),ch=yaw(.07,.81),hip=yaw(.22,.91),tail=yaw(.37,1),front=1-h*h;
 let look=p.pose*(1-arc),stretch=cat?look*(.5+.5*sin(t*3)):0,rise=sq?look*(.8+.2*sin(t*4)):0;
 let hop=bunny?(run*8*Math.max(0,sin(a))**2+10*arc):0,grey=cat?'#222329':sq?'#a9a6a0':'#faf9f4',sz=bunny?.63:sq?.67:.72;
 let bob=run*1.3*cos(2*a)+.5*sin(4*t)+arc*(sq?1:2);
 seed=42;c.save();c.translate(p.x,64+p.offset);c.scale(sz,sz);c.lineCap='round';oval(0,0,30-hop*.6-10*arc,2.2,'#36514a20');
 c.translate(4*dir*arc,-hop);c.translate(-16*dir,0);c.rotate(-rise*.49*dir);c.translate(16*dir,0);
 let rear=-16*hip,shoulder=14*ch;
 c.save();c.translate(rear,-21+bob);
 if(cat){let xt=-34*tail+4*sin(3*t)*tail,xc=-24*tail-9*dir*arc;
 let path='M0 0 Q'+xc+' 0 '+xc+' -17 T'+xt+' -32';form(path,null,ink,7);form(path,null,grey,5)}
 else if(sq){
 let x=-30*tail-6*dir*arc,b=-12*tail;
 let d='M0 0 C'+x+' -5 '+x+' -38 '+b+' -40';
 form(d,null,ink,16);form(d,null,grey,14);
 for(let j=-5;j<=5;j+=2){c.save();c.translate(j,.6*sin(4*t));form(d,null,'#49464655',.6);c.restore()}}
 else{oval(-7*hip,-4,7,7,ink);oval(-7*hip,-4,6,6,'white')}c.restore();
 function leg(f,side){
 let q=bunny?a+(f?PI:0):a+(f?(cat?.44:0):PI)+(side<0?PI:0);
 let v=smooth((u-(f?.09:.28)-(side>0?.11:0))/.54),rot=PI*v;
 let x=(f?shoulder:rear)+side*6*sin(rot),foot=dir*((f?13:-16)*cos(rot)+(run*8*cos(q)+(f?stretch*9:0)))+side*(f?8:11)*sin(rot);
 let y=-2-6*run*Math.max(0,-sin(q))-5*sin(rot)**2+(f?1:-1)*arc,knee=(foot+x)/2+(f?-3:6)*dir*cos(rot)+run*4*sin(q);
 let path='M'+x+' '+(-20+bob)+' Q'+knee+' -12 '+foot+' '+y+' h'+(5*dir*cos(rot));form(path,null,ink,7);form(path,null,side<0?(cat?'#424147':'#aaa9a6'):grey,5.3);oval(foot+2*dir*cos(rot),y,3.8,2.6,cat?'#fffef8':grey);if(cat)line(foot,y-4,foot,y,'#fffef8',4.8)
 }
 leg(false,-1);if(arc<=.1)leg(true,-1);
 c.save();c.translate((rear+shoulder)/2,bob);c.rotate(stretch*.13*dir);let w=15+8*Math.abs((ch+hip)/2);
 fur('M-'+w+' -21 C-'+(w+3)+' -40 '+(w+3)+' -40 '+w+' -22 Q'+w+' -11 0 -12 Q-'+w+' -11 -'+w+' -21Z',grey);c.restore();
 leg(false,1);leg(true,1);if(arc>.1)leg(true,-1);
 c.translate(shoulder+8*ch+4*stretch*dir,-37+bob+10*stretch+(p.state==='greet'?4:0)+look*(bunny?6+5*sin(t*6):0));
 c.rotate(h*(.05*sin(a)-look*(.11+.17*sin(4*t))));
 let dye=p.dye;
 if(cat){form('M-10 7 Q-5 23 2 24 Q11 19 10 7Z','#fffef7',null)}
 else{
 form('M0 10 l'+(-25*hip)+' '+(-4+3*cos(a))+' l'+(4*hip)+' 6 l'+(-3*hip)+' 2 L0 15Z',dye,dye);
 form('M-12 7 Q0 14 12 7 L11 13 Q0 19 -11 13Z',dye,dye);}
 for(let i of [-1,1]){c.save();c.translate(i*(7+front),-8);c.rotate(bunny?-.67*h+i*.26+.16*cos(a)+.11*sin(t*4+i):.25*i);if(bunny){fur('M-4 1 C-8 -33 6 -37 4 -7 L4 1Z');oval(0,-12,2,10,'#d1b6b2')}else{fur('M-6 2 L-4 -13 L6 0Z',grey);form('M-3 -1 L-3 -8 L2 -2Z','#917a76',null)}c.restore()}
 fur('M-15 0 C-15 -19 15 -19 15 0 Q15 13 0 13 Q-15 13 -15 0Z',grey);
 for(let side of [-1,1]){
 let visible=clamp(1.65+side*h*1.65,0,1),ex=side*6.7+h*2;
 let blink=Math.min(3.2,Math.max(.36,Math.abs(sin(t*1.18))*36));
 if(cat){oval(ex,-2,3.45*visible,blink*1.16,'#b2ca81');oval(ex,-2,1.55*visible,blink,'#0a0c0f')}else oval(ex,-2,2.65*visible,blink,ink);oval(ex+.65,-3,.85*visible,blink*.26,'white');
 oval(10*h+side*3,5,5,cat?2.7:4,'#fffdf6');
 for(let i=-1;i<=1;i++)line(8*h+side*4,5+i,6*h+side*17,6+4*i,cat?'#8c8b86':ink,.48)}
 oval(16*h,3,2.25,1.6,ink);form('M'+(12*h-3)+' 7 q3 3 6 0',null,ink,.8);c.restore()
}
const dest=[...sides],layers=[0,1].map(()=>dest.map(v=>v.cloneNode(false)));
function render(){
 if(!enabled.some(Boolean))return;
 let k=Math.floor(t/7)%3,r=(t%7-5.5)/1.5,mix=r<=0?0:r*r*(3-2*r);
 for(let j=0;j<(mix?2:1);j++){
 mode=(k+j)%3;for(let i of [0,1,3])sides[i]=layers[j][i];if(enabled[0]&&deco.naturalWidth){paint(0);paint(1)}if(enabled[3])badge()
 }
 for(let i of [0,1,3]){
 if(!enabled[i]){sides[i]=dest[i];continue}let v=dest[i],ctx=v.getContext('2d');ctx.clearRect(0,0,v.width,v.height);ctx.globalAlpha=1-mix;ctx.drawImage(layers[0][i],0,0);
 if(mix){ctx.globalAlpha=mix;ctx.globalCompositeOperation='lighter';ctx.drawImage(layers[1][i],0,0);ctx.globalCompositeOperation='source-over'}ctx.globalAlpha=1;sides[i]=v
 }
 mode=k;if(enabled[2])walk();}

 function loop(now){
  if(closed)return;
  if(!prev)prev=now;
  let dt=(now-prev)/1000;
  if(dt>=.031){
   prev=now;
   if(!document.hidden){
    if(dt>.5)dt=.033;
    t+=dt;
    if(enabled[2])while(dt>0){const step=Math.min(dt,.016);move(step);dt-=step}
    render()
   }
  }
  frame=requestAnimationFrame(loop)
 }
 reset();deco.src=base;frame=requestAnimationFrame(loop);
 return ()=>{closed=true;cancelAnimationFrame(frame);cancelAnimationFrame(layoutFrame);ro.disconnect();window.removeEventListener('resize',requestLayout);window.removeEventListener('scroll',requestLayout);layer.remove()}
 }
 document.addEventListener('visibilitychange',sync);window.addEventListener('pageshow',sync);sync()
})();
