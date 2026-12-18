/* MA v124. Decorative layer, measured against the existing layout. */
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
const tracks=[], sizes=[.72,.72,.91];
let life=0;
const clamp=(v,l,h)=>Math.min(h,Math.max(l,v));
function smooth(x){x=clamp(x,0,1);return x*x*(3-2*x)}
function pulse(x,l,r,f=.38){return smooth((x-l)/f)*smooth((r-x)/f)}
function route(i,t){
let start=[245,57,537][i],step=[102,121,-118][i],len=[2.25,2.91,1.58][i],rest=[3.35,3.8,4.9][i],turn=.85,period=len+rest+turn;
let enter=[3,1.1,1.3][i],edge=i===2?635:-49,end=4*period-turn;
if(t< -enter||t>end+enter)return;
let j=Math.min(3,Math.max(0,Math.floor(t/period))),back=j%2,s=t-j*period,r=s-len,u=smooth((r-rest)/turn),dir=Math.sign(step)*(back?-1:1),v=clamp(s/len,0,1),x=start+step*(back?1-smooth(v):smooth(v));
if(t<0||t>end){v=t<0?1+t/enter:(t-end)/enter;x=start+(edge-start)*(t<0?(1-v)**1.45:v**1.45);u=0}
let run=Math.min(1,6*v,6*(1-v)),phase=2*PI*(j*6+6*smooth(v));
if(t<0||t>end){phase=2*PI*(x-start)*dir/20;run=t<0?1-v**4:1-(1-v)**4}
return {i,x,dir,run,phase,back,rest,u,r,age:i?3.2:1,stride:29,flight:0,tuck:0}
}
// White dwarf hamster: independently posed torso, head, ears and paws.
function hamster(p){
 const {x,dir,u,run,r}=p,t=life,step=x*.57;
 const rise=pulse(r,1,4.65,.49),wash=pulse(r,2.6,4.33,.37),sniff=pulse(r,.02,1.35,.22);
 const d=dir*cos(PI*u),h=dir*cos(PI*smooth(u*1.5))*(1-rise)+rise*cos((r-1.35)*3.4)*(1-wash)*.54;
 const bob=.38*sin(4*t)+.85*run*sin(2*step),w=1-.26*rise-.14*(1-d*d);
 const pink='#cf8f87',peach='#ffd5c7',shade='#887e7c';
 c.save();c.translate(x,64);c.scale(.91,.91);c.lineCap='round';
 oval(0,0,21*w,2.5,'#38527136');
 function toes(xx,yy,size){
  oval(xx,yy,3.4*size,1.68*size,pink);
  for(let j=-1;j<=1;j++)oval(xx+j*1.65*size,yy-.34,.78*size,1.32*size,peach,-j*.26)
 }
 for(let k of [-1,1]){
  const q=step+k*PI/2;
  toes(-12*d+5*k+run*3*cos(q),-1.7-run*2.6*Math.max(0,sin(q)),1);
  if(rise<.9)toes(10*d+4*k-run*3*cos(q),-1.7-13*rise-run*2.6*Math.max(0,-sin(q)),1-rise)
 }
 c.save();c.translate(-3*d,-2+bob);c.scale(w,1+.26*rise);
 let white=grad(0,-31,0,0,'#c7c2c2','#f5f2f1','#fffefd','#f8f6f5','#bcb5b5');
 let body='M-20 -9 C-21 -21 -12 -32 0 -32 C12 -32 21 -21 20 -9 C19 -1 11 0 0 0 C-11 0 -19 -2 -20 -9Z';
 form(body,white,shade,.76);
 seed=711;
 for(let i=0;i<68;i++){
  let a=PI*rnd(),xx=20*cos(a),yy=-10-21.7*sin(a);
  line(xx*.94,yy+1,xx*1.015,yy-.38+rnd(),i%3?'#ffffff88':'#9b939358',.42)
 }
 c.restore();
 c.translate(11*d*(1-rise),-14-18*rise+bob+sniff*(2.3+.6*sin(t*14))+1.2*wash);
 c.rotate(h*(.16+.05*sin(t*5)+.09*sniff));
 for(let k of [-1,1]){
  let tw=Math.max(0,cos(t*3.7+k))**14*sin(t*33);
  let ex=k*8.8-3*h,ey=-9.5+tw;
  oval(ex,ey,4.2,5,shade,k*.4);oval(ex,ey,3.6,4.5,'#f9f7f5',k*.4);
  oval(ex,ey+.2,2.7,3.1,grad(ex,ey-2,ex,ey+3,'#865b53','#eab2a4','#fff1e4'),k*.4)
 }
 let nx=h*11,ny=7.2+.7*sniff*sin(31*t);
 if(h<0)c.scale(-1,1);
 let face='M-13 -2 C-13 -17 10 -19 13 -4 Q'+(14+Math.abs(nx)*.25)+' 8 '+Math.abs(nx)+' 10 Q-14 12 -13 -2Z';
 form(face,grad(0,-13,0,11,'#dedbd9','#fcfaf9','#fffdfc','#ebe6e4'),null);
 if(h<0)c.scale(-1,1);
 for(let j=-4;j<=4;j++)line(j+h*4,-12+Math.abs(j)*.45,nx*.77+j*.35,2,'#aaa29e40',.68);
 const blink=1-.94*Math.max(0,cos(t*2.9+.6*sin(t*2)))**90;
 for(let k of [-1,1]){
  let ex=6.6*k+5*h,v=clamp(1-k*h*.87,0,1);
  oval(ex,.1,3.9*v,3.95*blink,'#b9aaa4');oval(ex,0,3.32*v,3.6*blink,'#17161b');
  oval(ex-.85,-1.38*blink,1.05*v,.92*blink,'#fff');oval(ex+.97,1.45*blink,.53*v,.4*blink,'#939daf');
  for(let j=-1;j<=1;j++)line(nx-k*1.5,ny-1+j*.7,nx+k*11,ny-1+j*3.2+sin(t*33+j)*sniff,'#716660bb',.49);
 }
 oval(nx,ny,2.3,1.57,'#c67f7c');oval(nx,ny-.45,1.75,.88,'#ffbdb7');
 if(rise>0)for(let k of [-1,1]){
  let ax=k*(5-wash)+nx*.4,ay=14-10*wash+wash*4*sin(14*t+k*.6);
  line(k*8,18,ax,ay,'#c6bcba',5*rise);line(k*8,18,ax,ay,'#fffdfa',4.2*rise);
  toes(ax,ay,.84*rise)
 }
 c.restore()
}
function drawPet(p){
 if(p.i===2)return hamster(p);
 const {i:type,dir,u,run,phase:a,r,rest,flight,tuck}=p;
 const cat=true,sq=false,bunny=false,t=life+p.age,arc=sin(PI*u)**2;
 const yaw=(start,end)=>dir*cos(PI*smooth((u-start)/(end-start)));
 const ch=yaw(.06,.87),hip=yaw(.17,.96),tail=yaw(.23,1);
 const look=pulse(r,.02,rest,.54),stretch=cat&&!p.back?look:0;
 const sit=sq&&p.back?look:0,sniff=sq&&!p.back?look:0;
 const lick=sit*pulse(r,.72,3.55,.52);
 const h=yaw(0,.75)*(1-(cat&&p.back?.76:bunny?.24:0)*look);
 const front=1-h*h,hop=flight*12,grey=type?'#222329':'#edaa50',sz=.72;
 const bob=.42*sin(2.8*t)+run*.95*sin(2*a)+2.4*tuck+(bunny?4:0);
 const sink=7*sit, dip=6*stretch+3*sniff;
 seed=42;c.save();c.translate(p.x,64);c.scale(sz,sz);c.lineCap='round';c.lineJoin='round';
 oval(0,0,28-hop*.64-11*arc,2.2,'#36514a20');
 c.translate(0,-hop);
 let rear=-16*hip,shoulder=14*ch;
 c.save();c.translate(rear,-21+bob+sink);
 let x=0,y=0;
 const beat=t*(type?2.15:1.74)+.45*sin(t*1.35),sway=sin(beat)*.46+.21*sin(beat*.57);
 for(let j=1;j<=18;j++){
 let f=j/18,ang=.48+1.51*f+sway*sin(f*2.1)+.36*f*sin(beat*1.56-4*f)+.22*run*sin(a-3*f)+.33*f*f*sin(beat*3.3);
 let X=x-2.48*cos(ang)*tail-arc*dir*.46,Y=y-2.48*sin(ang);
 line(x,y,X,Y,ink,7.3-2*f);line(x,y,X,Y,!type&&j%5<2?'#c87b33':grey,6-2*f);x=X;y=Y}
 c.restore();
 function leg(f,side){
 const root=f?shoulder:rear;
 const q=(a/(2*PI)+(f?.21:0)+(side<0?.5:0))%1;
 const stance=.59, swing=clamp((q-stance)/(1-stance),0,1);
 const step=(stance/2-q+smooth(swing))*p.stride;
 const turn=smooth((u-(f?.02:.31)-(side>0?.16:0))/.5);
 const rot=PI*turn,axis=dir*cos(rot),spread=sin(rot);
 let foot=(f?14:-16)*axis+side*9*spread;
 let y=-2.55-(side<0?1:0);
 if(bunny){
   foot+=dir*(f?4*flight:6-10*flight);y-=flight*(f?3:5);
 }else{
   foot+=dir*(run*step+(f?stretch*8:sit*7));
   y-=run*6*sin(PI*swing)**2;
 }
 y-=2.8*sin(2*rot)**2;
 if(f&&side===1){foot+=dir*13*lick;y-=15*lick}
 const x=root+side*5*spread,knee=(foot+x)/2+(f?-4:7)*axis;
 const start=-20+bob+(f?dip:sink);
 if(!f&&(bunny||sit>.01))oval(x,-13+bob*.5+sink*.42,bunny?9:5+4*sit,9,grey);
 let path='M'+x+' '+start+' Q'+knee+' -12 '+foot+' '+y+' h'+(5*dir*cos(rot));form(path,null,ink,7);form(path,null,side<0?(type?'#424147':'#bb7639'):grey,5.3);oval(foot+2*dir*cos(rot),y,3.8,2.6,cat?'#fffef8':grey);if(cat)line(foot,y-4,foot,y,'#fffef8',4.8)
 }
 leg(false,-1);leg(true,-1);
 c.save();c.translate((rear+shoulder)/2,bob+(sink+dip)*.5);c.rotate((dip-sink)*dir/31);let w=15+8*Math.abs((ch+hip)/2);
 fur('M-'+w+' -21 C-'+(w+3)+' -40 '+(w+3)+' -40 '+w+' -22 Q'+w+' -11 0 -12 Q-'+w+' -11 -'+w+' -21Z',grey);c.restore();
 leg(false,1);leg(true,1);
 const nod=lick*(1.4+1.4*sin(10*t));
 c.translate(shoulder+8*ch+4*stretch*dir,-37+bob+10*stretch+sniff*(15+1.2*sin(7*t))+sit*6+nod+(bunny?look*(6+1.5*sin(t*5)):0));
 c.rotate(h*(.035*run*sin(a)+.24*sniff+.24*lick+.1*stretch-.09*look*cos(t*2)));
 let dye=p.dye;
 if(cat){form('M-10 7 Q-5 23 2 24 Q11 19 10 7Z','#fffef7',null)}
 else{
 form('M0 10 l'+(-25*hip)+' '+(-4+3*run*cos(a))+' l'+(4*hip)+' 6 l'+(-3*hip)+' 2 L0 15Z',dye,dye);
 form('M-12 7 Q0 14 12 7 L11 13 Q0 19 -11 13Z',dye,dye);}
 for(let i of [-1,1]){c.save();c.translate(i*(7+front),-8);c.rotate(bunny?-.67*h+i*.26+.16*run*cos(a)+.11*sin(t*4+i):.25*i);if(bunny){fur('M-4 1 C-8 -33 6 -37 4 -7 L4 1Z');oval(0,-12,2,10,'#d1b6b2')}else{fur('M-6 2 L-4 -13 L6 0Z',grey);form('M-3 -1 L-3 -8 L2 -2Z','#917a76',null)}c.restore()}
 fur('M-15 0 C-15 -19 15 -19 15 0 Q15 13 0 13 Q-15 13 -15 0Z',grey);
 for(let side of [-1,1]){
 let visible=clamp(1.65+side*h*1.65,0,1),ex=side*6.7+h*2;
 let blink=Math.min(3.2,Math.max(.36,Math.abs(sin(t*1.18))*36));
 if(cat){oval(ex,-2,3.45*visible,blink*1.16,'#b2ca81');oval(ex,-2,1.55*visible,blink,'#0a0c0f')}else oval(ex,-2,2.65*visible,blink,ink);oval(ex+.65,-3,.85*visible,blink*.26,'white');
 oval(10*h+side*3,5,5,cat?2.7:4,'#fffdf6');
 for(let i=-1;i<=1;i++)line(8*h+side*4,5+i,6*h+side*17,6+4*i,cat?'#8c8b86':ink,.48)}
 oval(16*h,3+(bunny?.8*sin(t*19):0),2.25,1.6,ink);form('M'+(12*h-3)+' 7 q3 3 6 0',null,ink,.8);c.restore()
}
let animals=[],powder=[],pup=null,gate=0,cycle=0;
const range=(a,b)=>a+Math.random()*(b-a);
function reset(){life=0;cycle=0;pup=null;tracks.length=powder.length=0;animals=[]}
function move(dt){
 life+=dt;
 const local=life-cycle*45;
 if(local>=45)cycle++;
 const offset=[-3.3,-6,-1.6];
 const clock=life-cycle*45;
 if(!pup&&clock>=(cycle?38:34)&&clock<(cycle?39:35))pup={x:-58,a:0,step:0,start:life,speed:150};
 visit(dt);
 while(tracks.length&&life-tracks[0].time>=4.8)tracks.shift();
 powder=powder.filter(z=>(z.age+=dt)<.34);
 const next=[];
 for(const i of [1,0,2]){
   const p=route(i,clock+offset[i]);if(!p)continue;
   const last=animals.find(q=>q.i===i);
   if(last && p.run>.12 && Math.floor(last.x/(i===2?6:11))!==Math.floor(p.x/(i===2?6:11))){
     const side=Math.floor(p.x/(i===2?6:11))%2?1:-1;
     tracks.push({x:p.x-10*p.dir,y:64+side*(i===2?1.4:2.3),type:i===2?0:1,dir:p.dir,time:life});
   }
   next.push(p)
 }
 animals=next;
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
 const clockKey='ma-winter-124';
 function remember(){
  try{sessionStorage.setItem(clockKey,JSON.stringify([Date.now(),life,t]))}catch{}
 }
 function resume(){
  try{
   const data=JSON.parse(sessionStorage.getItem(clockKey));
   if(!Array.isArray(data)||data.length!==3||!data.every(Number.isFinite))return;
   const [stamp,elapsed,elapsedDecor]=data,delta=(Date.now()-stamp)/1000;
   if(delta<0||delta>30||elapsed<0)return;
   const target=elapsed+delta;
   reset();t=elapsedDecor+delta;prev=0;
   life=Math.max(0,target-6);cycle=Math.floor(life/45);
   while(target-life>0.00001)move(Math.min(.016,target-life));
   if(enabled[2])walk();
  }catch{}
 }
 function restore(e){if(e.persisted)resume()}
 window.addEventListener('pagehide',remember);
 window.addEventListener('pageshow',restore);
 reset();resume();deco.src=base;frame=requestAnimationFrame(loop);

 return ()=>{closed=true;window.removeEventListener("pagehide",remember);window.removeEventListener("pageshow",restore);cancelAnimationFrame(frame);cancelAnimationFrame(layoutFrame);ro.disconnect();window.removeEventListener('resize',requestLayout);window.removeEventListener('scroll',requestLayout);layer.remove()}
 }
 document.addEventListener('visibilitychange',sync);window.addEventListener('pageshow',sync);sync()
})();
