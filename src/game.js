const $=id=>document.getElementById(id),W=8300,H=1400,MW=2000,MH=1400,OX=[0,2100,4200,6300];
const SEPX=1000,SEPY=650,SC=.8,WY=1400,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const KEYS=[['KeyW','KeyS','KeyA','KeyD','KeyE','KeyQ','ShiftLeft'],['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Period','Slash','ShiftRight']];
const TASKS={delivery:'Make an ice cream delivery',recipe:'Give Susana a new recipe',float:'Make a balloon float away',
 conchas:'Fill your plato with 3 conchas',coatis:'Let the coatís into the bakery',sneeze:'Make Don Francisco sneeze',barbacoa:'Order a taco de barbacoa',
 march:'Get the mariachis to play a march',hose:'Put out Syd\'s asador',splash:'Splash Vicky on her camastro',hammock:'Take a siesta for two in the hamaca',
 tortuga:'Get a tortuga to the pond',ufo:'Get something abducted',photo:'Photobomb Syd as an extraterrestre'};
const LISTS=[{name:'La Plaza',tasks:['float','recipe','delivery']},{name:'La Plaza de Comida',tasks:['conchas','coatis','sneeze','barbacoa']},{name:'La Casita',tasks:['march','hose','splash','hammock']},{name:'La Estación de Tortugas',tasks:['tortuga','ufo','photo']}],NEED=3;
const SPAWN=[{x:900,y:1200},{x:420,y:1250},{x:320,y:1150},{x:320,y:900}],BACK=[null,{x:60,y:1250},{x:60,y:1150},{x:60,y:900}],EXIT=[{x:1920,y:700},{x:1920,y:1250},{x:1900,y:1150},null];
let MODE='normal';try{MODE=localStorage.getItem('tt-mode')||'normal'}catch(e){}
const done={},down={};let G,state='menu',ac=null,wasStart=false,muted=false,beat=0,nextT=0;
function audio(){try{ac=ac||new AudioContext();ac.resume()}catch(e){}}
function tone(f,t,len,v,type,slide){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+len);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)}
const sfx=(f,len,v,type,slide)=>ac&&!muted&&tone(f,ac.currentTime,len,v,type,slide);
const pads=()=>{try{return[...navigator.getGamepads()].filter(Boolean)}catch(e){return[]}};
function input(i){const k=KEYS[i].map(c=>!!down[c]);let x=k[3]-k[2],y=k[1]-k[0],grab=k[4],bark=k[5],run=k[6];const p=pads()[i];
 if(p){const b=n=>!!p.buttons[n]?.pressed;if(Math.hypot(p.axes[0],p.axes[1])>.25){x=p.axes[0];y=p.axes[1]}else if(b(12)||b(13)||b(14)||b(15)){x=b(15)-b(14);y=b(13)-b(12)}grab=grab||b(0);bark=bark||b(1)||b(2);run=run||b(7)||b(5)}
 const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}return{x,y,grab,bark,run,any:!!(x||y||grab||bark)}}
addEventListener('keydown',e=>{if(state==='play'&&(e.code.startsWith('Arrow')||e.code==='Slash'))e.preventDefault();if(e.code==='KeyM')muted=!muted;if(e.code==='Escape'&&state==='play'&&$('levels').hidden)return menu('Paused','The town catches its breath.','Resume');down[e.code]=true});
addEventListener('keyup',e=>down[e.code]=false);
function restart(){state='over';$('go').onclick()}
function menu(h,m,b){$('again').hidden=b!=='Resume';state=b==='Resume'?'pause':'over';$('head').textContent=h;$('msg').textContent=m;$('go').textContent=b;$('menu').style.display='block'}
$('go').onclick=()=>{if(G?.dogs)for(const d of G.dogs)d.was=true;audio();if(!G)return;if(state==='over'){for(const k in done)delete done[k];G.scene.restart()}for(const k in down)down[k]=false;$('menu').style.display='none';$('list').style.display='block';$('go').blur();state='play';G.list()};
$('again').onclick=restart;
addEventListener('keydown',e=>{if(e.code==='KeyR'&&state==='pause')restart()});

// original mariachi-style music, written for this game: two trumpets in thirds, vihuela strums, guitarrón bass, 6/8 son swing
const STRONG=[];
function offBeat(){if(ac&&ac.state==='running'&&!muted&&STRONG.length){const t=ac.currentTime;return Math.min(...STRONG.map(s=>Math.abs(s-t)))}const p=performance.now()/1000%.465;return Math.min(p,.465-p)}
const hz=m=>440*2**((m-69)/12);
function horn(m,t,len,v){const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type='sawtooth';o.frequency.value=hz(m);f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(2600,t+.06);
 l.frequency.value=5.5;lg.gain.value=6;l.connect(lg).connect(o.detune);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.setValueAtTime(v,t+len*.7);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(f).connect(g).connect(ac.destination);o.start(t);l.start(t);o.stop(t+len);l.stop(t+len)}
function strum(ch,t,v){ch.forEach((m,i)=>tone(hz(m),t+i*.012,.16,v,'square'))}
// melody in scale degrees of G major over a I-V7 son progression; 0 = rest
const SON=[[67,71,74,0,74,72],[71,0,69,71,72,0],[72,69,66,0,66,69],[74,72,71,69,67,0],[67,71,74,76,74,72],[71,74,79,0,78,76],[74,72,69,66,69,72],[71,0,67,0,0,0]];
const CH=[[55,59,62],[55,59,62],[50,54,57,60],[50,54,57,60],[55,59,62],[55,59,62],[50,54,57,60],[55,59,62]],BASS=[43,43,38,38,43,43,38,43];
function music(fast){if(!ac||ac.state!=='running'||muted||state!=='play'){nextT=0;return}if(nextT<ac.currentTime)nextT=ac.currentTime+.05;
 const st=fast?.12:.155;
 while(nextT<ac.currentTime+.3){const bar=Math.floor(beat/6)%8,n=beat%6,m=SON[bar][n],ch=CH[bar];
  if(m){horn(m,nextT,st*1.6,.045);horn(m-(n%2?3:4),nextT,st*1.6,.03)}
  // sesquialtera: strums on 1,3,5 of the bar, bass on 1 and 4
  if(n===0||n===2||n===4)strum(ch,nextT,n?.018:.026);if(n===0||n===3){tone(hz(n?BASS[bar]+7:BASS[bar]),nextT,.3,.16,'triangle');STRONG.push(nextT);if(STRONG.length>8)STRONG.shift()}
  if(fast&&n%2)tone(hz(ch[0]+24),nextT,.05,.015,'square');
  beat++;nextT+=st}}
class Town extends Phaser.Scene{
 art(key,w,h,fn){if(this.textures.exists(key))return;const t=this.textures.createCanvas(key,w,h),c=t.getContext();c.strokeStyle='#3c2a21';c.lineWidth=3;c.lineJoin=c.lineCap='round';
  const o=(x,y,rx,ry,f,a=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,a,0,7);c.fill();c.stroke()},r=(x,y,w,h,f,rad=6)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,rad);c.fill();c.stroke()},p=(f,...v)=>{c.fillStyle=f;c.beginPath();c.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.closePath();c.fill();c.stroke()};fn(c,o,r,p);t.refresh()}
 makeArt(){
  ['#a4481f'].forEach((col,i)=>this.art('dog'+i,104,60,(c,o,r)=>{for(const x of[22,34,64,76])r(x,40,9,16,col,4);c.lineWidth=7;c.strokeStyle=col;c.beginPath();c.moveTo(16,30);c.quadraticCurveTo(2,26,6,10);c.stroke();c.lineWidth=3;c.strokeStyle='#3c2a21';r(12,22,70,26,col,13);o(80,22,15,14,col);o(94,27,9,7,i?'#c98a54':col);o(101,24,3,3,'#111');o(74,26,7,15,i?'#2a1e1a':'#7d3416',.3);o(85,18,2,2,'#111');r(66,30,8,15,i?'#4a8fd0':'#d8433b',3)}));
  this.art('dog1',224,168,(c)=>{c.scale(2,2);c.strokeStyle='#26232d';c.lineWidth=2;c.lineJoin=c.lineCap='round';
   const grad=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g},dark=grad(14,78,'#5d606a','#33353d'),white='#f4f2ee';
   const furry=(pts,fill,tuft=4,line=true)=>{c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<=pts.length;i++){const[a,b]=pts[i-1],[x,y]=pts[i%pts.length],nx=-(y-b),ny=x-a,l=Math.hypot(nx,ny)||1;c.quadraticCurveTo((a+x)/2+nx/l*tuft,(b+y)/2+ny/l*tuft,x,y)}c.closePath();c.fillStyle=fill;c.fill();if(line)c.stroke()};
   const strands=(list,col)=>{c.save();c.strokeStyle=col;c.lineWidth=1.1;for(const[x,y,dx,dy]of list){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dx*.6,y+dy*.2,x+dx,y+dy);c.stroke()}c.restore()};
   // big plume tail with a white tip
   furry([[34,54],[24,52],[14,46],[8,36],[8,24],[13,14],[20,9],[25,12],[22,20],[20,30],[24,40],[32,46],[40,48]],dark,2.8);
   furry([[8,24],[13,14],[20,9],[25,12],[22,20],[15,24]],white,1.5,false);strands([[14,30,4,6],[18,40,6,4],[11,20,3,5]],'#7c808b');
   // back legs
   for(const x of[38,50]){c.fillStyle='#3a3d45';c.beginPath();c.roundRect(x,58,12,18,6);c.fill();c.stroke()}
   // long-haired body
   furry([[34,48],[38,38],[50,33],[64,32],[78,34],[88,42],[90,54],[82,62],[66,66],[50,66],[38,62]],dark,2.6);
   strands([[48,40,8,3],[60,38,9,2],[52,50,8,4],[66,46,9,3],[42,52,6,5]],'#7c808b');
   // white chest ruff and belly
   furry([[76,44],[86,42],[94,50],[92,60],[84,66],[74,66],[70,58]],white,2.6);strands([[80,52,4,6],[86,50,3,7],[76,58,4,5]],'#c9c7c2');
   // front legs with white socks
   for(const x of[70,82]){c.fillStyle='#3a3d45';c.beginPath();c.roundRect(x,60,12,14,6);c.fill();c.stroke();c.fillStyle=white;c.beginPath();c.roundRect(x-1,70,14,8,4);c.fill();c.stroke()}
   for(const x of[38,50]){c.fillStyle=white;c.beginPath();c.roundRect(x-1,72,14,6,3);c.fill();c.stroke()}
   // ears with peach insides and white tufts
   for(const[x,dx]of[[82,-1],[104,1]]){c.beginPath();c.moveTo(x-9,22);c.quadraticCurveTo(x+dx*1,6,x+dx*5,1);c.quadraticCurveTo(x+8,9,x+9,21);c.closePath();c.fillStyle='#45484f';c.fill();c.stroke();
    c.beginPath();c.moveTo(x-5,19);c.quadraticCurveTo(x+dx*1,9,x+dx*4,6);c.quadraticCurveTo(x+5,12,x+5,18);c.closePath();c.fillStyle='#f0b08a';c.fill();strands([[x,18,dx*2,-8],[x+2,18,dx*1,-7]],'#f4f2ee')}
   // head with fluffy cheeks
   furry([[78,24],[92,17],[108,23],[113,34],[112,45],[104,53],[93,56],[82,53],[74,45],[73,33]],grad(17,56,'#5d606a','#3a3d45'),3.5);
   // white blaze down the nose into the muzzle
   c.beginPath();c.moveTo(93,24);c.quadraticCurveTo(89,32,85,40);c.quadraticCurveTo(80,48,86,54);c.quadraticCurveTo(93,58,100,54);c.quadraticCurveTo(106,48,101,40);c.quadraticCurveTo(97,32,93,24);c.closePath();c.fillStyle=white;c.fill();
   strands([[76,44,-4,4],[110,44,4,4],[75,38,-5,1],[111,38,5,1]],'#7c808b');
   // big amber eyes with two shines
   for(const x of[85,101]){c.beginPath();c.ellipse(x,35,5.2,6,0,0,7);c.fillStyle=grad(29,41,'#f6c25a','#d9822f');c.fill();c.stroke();c.fillStyle='#1d1a2b';c.beginPath();c.ellipse(x,35.5,2.6,4,0,0,7);c.fill();
    c.fillStyle='#fff';c.beginPath();c.ellipse(x+1.7,32.5,1.5,1.7,0,0,7);c.fill();c.beginPath();c.ellipse(x-1.6,38,.8,.9,0,0,7);c.fill()}
   // nose, mouth, whiskers
   c.fillStyle='#f19aae';c.beginPath();c.moveTo(90.5,43);c.lineTo(95.5,43);c.lineTo(93,46);c.closePath();c.fill();c.lineWidth=1.3;c.stroke();
   c.beginPath();c.moveTo(93,46);c.quadraticCurveTo(92,49,89.5,48.5);c.moveTo(93,46);c.quadraticCurveTo(94,49,96.5,48.5);c.stroke();
   c.strokeStyle='#e8e6e2';c.lineWidth=.9;for(const k of[-1,1])for(const dy of[-2.5,0,2.5]){c.beginPath();c.moveTo(93+k*8,46);c.lineTo(93+k*22,45+dy*1.6);c.stroke()}
   c.strokeStyle='#26232d';c.lineWidth=2;c.fillStyle='#4a8fd0';c.beginPath();c.roundRect(79,54,26,5,3);c.fill();c.stroke();c.fillStyle='#f2c14e';c.beginPath();c.moveTo(90,59);c.lineTo(94,59);c.lineTo(92,64);c.closePath();c.fill();c.stroke()});
  const person=(k,shirt,top,extra)=>this.art(k,70,120,(c,o,r,p)=>{r(22,84,11,32,'#5a4a42');r(38,84,11,32,'#5a4a42');r(14,42,42,48,shirt,14);r(5,46,11,32,'#c98d62');r(54,46,11,32,'#c98d62');o(35,24,18,19,'#c98d62');o(35,11,19,9,top);o(29,24,2,2,'#111');o(42,24,2,2,'#111');extra&&extra(c,o,r,p)});
  person('cook','#d8695a','#2a1e1a',(c,o,r)=>r(22,56,26,32,'#fff6dd',3));person('vendor','#6fc2b0','#e6c46a');person('painter','#e9b44c','#4a2f22');person('town','#7d8fc4','#2a1e1a');person('kid','#f08ab0','#2a1e1a');
  this.art('chinelo',110,140,(c,o,r,p)=>{p('#2d4fa0',38,48,72,48,92,134,18,134);for(let y=64;y<130;y+=16)for(let x=40;x<76;x+=14)o(x,y,3,3,'#ffd34d');o(55,34,17,18,'#f3c9a8');p('#1d1a2b',42,40,68,40,55,66);o(49,31,2,2,'#111');o(61,31,2,2,'#111')});
  this.art('hat',96,56,(c,o,r,p)=>{p('#c23b6e',14,46,26,12,70,12,82,46);for(const[x,col]of[[22,'#3fbf74'],[48,'#ffd34d'],[74,'#5fc8ff']])o(x,10,8,10,col);for(let x=24;x<80;x+=14)o(x,32,4,4,'#ffd34d');r(8,42,80,10,'#e9d27a',4)});
  this.art('cart',120,100,(c,o,r,p)=>{r(10,40,90,38,'#6fc2b0');p('#f08ab0',8,28,55,2,102,28);c.beginPath();c.moveTo(20,28);c.lineTo(20,40);c.moveTo(90,28);c.lineTo(90,40);c.stroke();o(30,84,13,13,'#5a4a42');o(84,84,13,13,'#5a4a42');o(108,46,8,9,'#ffd34d')});
  this.art('comal',90,60,(c,o)=>{o(45,34,40,20,'#4a3a34');for(const[x,y]of[[30,30],[56,28],[46,42]])o(x,y,13,8,'#e8c07a')});
  this.art('itacate',40,34,(c,o,r,p)=>p('#e8c07a',20,3,37,30,3,30));
  this.art('mesa',170,110,(c,o,r,p)=>{r(12,40,10,66,'#8a5a32',2);r(148,40,10,66,'#8a5a32',2);p('#3c2a21',40,40,130,40,130,104,40,104);
   p('#d8433b',6,22,164,22,166,76,128,88,122,48,48,48,42,88,4,76);r(10,10,150,20,'#fff6dd',8);for(let x=20;x<160;x+=22)o(x,38,4,4,'#ffd34d');
   o(85,92,30,11,'#4a8fd0');o(85,87,23,6,'#2a1d18')});
  this.art('bush',150,110,(c,o)=>{o(40,64,36,32,'#3f8a4a');o(110,64,36,32,'#3f8a4a');o(75,46,44,38,'#4d9a55');for(let i=0;i<16;i++)o(22+(i*37)%110,24+(i*23)%58,6,6,['#e8478f','#f27fb5','#c23b6e'][i%3])});
  this.art('quesadilla',46,30,(c,o)=>{c.fillStyle='#e8c07a';c.beginPath();c.arc(23,24,20,Math.PI,0);c.closePath();c.fill();c.stroke();for(const[x,a]of[[13,-.5],[23,0],[33,.5]])o(x,19,2.5,6,'#3f8a3a',a)});
  this.art('elote',56,26,(c,o,r)=>{r(14,5,38,16,'#f2cf4a',8);for(let x=20;x<48;x+=6)for(const y of[9,15])o(x,y,2,2,'#e3b52f');c.fillStyle='#6cab3f';c.beginPath();c.moveTo(16,13);c.lineTo(2,2);c.lineTo(6,13);c.lineTo(2,24);c.closePath();c.fill();c.stroke()});
  this.art('tortuga',64,44,(c,o,r)=>{for(const[x,y]of[[16,34],[46,34],[14,14],[46,14]])o(x,y,7,5,'#7fa65a');o(56,24,9,8,'#7fa65a');o(59,22,2,2,'#111');c.beginPath();c.arc(58,26,3,.3,2.6);c.stroke();o(30,24,22,16,'#4f7a32');
   c.lineWidth=2;for(const[x,y]of[[30,24],[20,20],[40,20],[20,30],[40,30]]){c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;c.lineTo(x+Math.cos(a)*5,y+Math.sin(a)*5)}c.closePath();c.fillStyle='#6b9a44';c.fill();c.stroke()}});
  this.art('tank',190,130,(c,o,r)=>{r(6,30,178,94,'#8fd3ee',6);c.fillStyle='#bfe8f5';c.fillRect(12,36,166,20);for(const x of[30,70,150])o(x,108,7,22,'#3f8a4a');r(2,22,186,12,'#8a5a32',3);r(40,2,110,22,'#fff6dd',4);c.fillStyle='#3c2a21';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('TORTUGAS',95,18)});
  this.art('chancla',44,22,(c,o,r)=>{o(22,11,19,9,'#4a8fd0');c.lineWidth=4;c.strokeStyle='#f2c14e';c.beginPath();c.moveTo(14,4);c.lineTo(22,12);c.lineTo(14,18);c.stroke()});
  this.art('gate',100,60,(c,o,r)=>{for(let x=4;x<96;x+=16)r(x,6,12,52,'#8a5a32',3);r(0,14,100,8,'#6b4426',2);r(0,40,100,8,'#6b4426',2)});
  person('beto','#c23b3b','#2a1e1a',(c,o,r)=>r(22,56,26,32,'#fff6dd',3));person('host','#3f8a7a','#5a3a2a');person('prima','#f08ab0','#2a1e1a',(c,o,r)=>r(21,18,30,7,'#111',3));person('abuelo','#e9d9b8','#d9d9d9',(c,o)=>o(35,9,30,7,'#e6c46a'));
  this.art('ufo',220,110,(c,o,r)=>{o(110,40,40,30,'#bfe8f5');o(110,62,104,24,'#9aa3ad');o(110,70,70,10,'#6b7078');for(let i=0;i<7;i++)o(30+i*27,64,6,6,'#7dff8a')});
  this.art('kiosco',260,210,(c,o,r)=>{r(30,170,200,30,'#cdbfae',8);for(const x of[50,105,155,205])r(x-6,80,12,96,'#e8d3b0',3);o(130,74,126,34,'#9aa3ad');o(130,52,60,34,'#bfe8f5');for(let i=0;i<9;i++)o(20+i*27,82,7,7,'#7dff8a')});
  this.art('alien',60,96,(c,o,r)=>{r(10,72,40,22,'#cdbfae',4);r(20,46,20,28,'#6fd38a',8);o(30,30,20,24,'#6fd38a');o(22,30,6,10,'#111',-.4);o(38,30,6,10,'#111',.4);c.beginPath();c.moveTo(24,8);c.lineTo(20,0);c.moveTo(36,8);c.lineTo(40,0);c.stroke();o(20,1,3,3,'#7dff8a');o(40,1,3,3,'#7dff8a')});
  this.art('fgate',34,130,(c,o,r)=>{for(let y=4;y<126;y+=20)r(4,y,26,16,'#8a5a32',3);r(14,0,6,130,'#6b4426',2)});
  this.art('grill',160,100,(c,o,r)=>{r(10,40,140,56,'#b5452f',4);for(let y=48;y<96;y+=12){c.beginPath();c.moveTo(12,y);c.lineTo(148,y);c.stroke()}r(16,24,128,20,'#3c3c3c',3);for(let x=22;x<140;x+=12){c.beginPath();c.moveTo(x,26);c.lineTo(x,42);c.stroke()}});
  this.art('umbrella',150,150,(c,o,r)=>{r(72,40,6,100,'#6b4426',2);o(75,40,70,26,'#f2c14e');for(const a of[-40,0,40])o(75+a,44,14,8,'#d8433b');o(75,118,46,16,'#d9a06b')});
  this.art('hamaca',200,80,(c,o,r)=>{r(4,6,10,70,'#6b4426',3);r(186,6,10,70,'#6b4426',3);c.fillStyle='#e0577f';c.beginPath();c.moveTo(14,14);c.quadraticCurveTo(100,90,186,14);c.quadraticCurveTo(100,58,14,14);c.fill();c.stroke();for(let x=30;x<180;x+=16){c.beginPath();c.moveTo(x,20+(x-30)*.0);c.lineTo(x,38);c.stroke()}});
  this.art('lounger',150,50,(c,o,r)=>{r(6,18,110,16,'#fff6dd',6);r(104,4,40,30,'#fff6dd',6);for(const x of[16,100])r(x,32,6,16,'#9aa3ad',2)});
  this.art('car',210,110,(c,o,r)=>{r(10,40,190,50,'#4a8fd0',16);r(50,14,110,40,'#4a8fd0',14);r(62,20,40,26,'#bfe8f5',6);r(110,20,40,26,'#bfe8f5',6);o(52,92,18,18,'#3c3c3c');o(158,92,18,18,'#3c3c3c')});
  this.art('camita',110,60,(c,o,r)=>{o(55,34,52,22,'#8a5a32');o(55,32,40,15,'#e9d9b8')});
  this.art('keys',36,30,(c,o,r)=>{o(10,12,8,8,'#e6c46a');r(16,9,18,6,'#e6c46a',2);r(28,13,4,8,'#e6c46a',1);o(10,12,3,3,'#3c2a21')});
  this.art('carne',50,28,(c,o)=>{o(25,14,22,11,'#8a3a22');c.lineWidth=2;for(const x of[14,24,34]){c.beginPath();c.moveTo(x,6);c.lineTo(x+6,22);c.stroke()}});
  this.art('dona',96,48,(c,o)=>{o(48,30,44,15,'#7dff8a');o(48,30,26,8,'#7fcbe8');o(48,16,18,12,'#bfe8f5');for(const x of[16,48,80])o(x,32,4,4,'#fff6dd')});
  this.art('cubeta',50,50,(c,o,r)=>{c.fillStyle='#4a8fd0';c.beginPath();c.moveTo(6,10);c.lineTo(44,10);c.lineTo(38,46);c.lineTo(12,46);c.closePath();c.fill();c.stroke();o(25,10,19,5,'#7fcbe8');c.beginPath();c.arc(25,12,18,Math.PI,0);c.stroke()});
  this.art('lever',30,70,(c,o,r)=>{r(8,40,14,28,'#6b7078',3);r(13,4,4,40,'#3c3c3c',2);o(15,6,6,6,'#d8433b')});
  ['#e2b13c','#c9c9c9','#8a5a32'].forEach((ins,i)=>this.art('mari'+i,70,120,(c,o,r)=>{r(22,84,11,32,'#1d1a2b');r(38,84,11,32,'#1d1a2b');r(14,42,42,48,'#1d1a2b',14);for(let y=50;y<86;y+=9)o(35,y,2,2,'#e6c46a');o(35,26,16,17,'#c98d62');o(35,16,32,7,'#2a1e1a');o(35,9,13,9,'#2a1e1a');o(29,27,2,2,'#111');o(41,27,2,2,'#111');
   if(i===0){r(44,40,22,6,ins,3);o(64,43,6,7,ins)}else if(i===1){c.save();c.translate(50,60);c.rotate(-.6);r(-6,-16,14,30,'#8a5a32',6);c.restore()}else o(50,70,16,20,ins)}));
  this.art('palette',60,40,(c,o)=>{o(30,22,27,16,'#d9b48a');for(const[x,col]of[[16,'#d8433b'],[26,'#f2c14e'],[38,'#4a8fd0'],[46,'#3fbf74']])o(x,16,4,4,col);o(42,28,6,5,'#8a5a32')});
  this.art('brush',56,16,(c,o,r)=>{r(2,6,38,5,'#8a5a32',2);r(38,4,8,9,'#9aa3ad',2);o(50,8,6,5,'#d8433b')});
  this.art('antenas',44,40,(c,o,r)=>{c.beginPath();c.arc(22,36,16,Math.PI,0);c.stroke();c.beginPath();c.moveTo(12,26);c.lineTo(6,6);c.moveTo(32,26);c.lineTo(38,6);c.stroke();o(6,6,5,5,'#7dff8a');o(38,6,5,5,'#7dff8a')});
  person('turista','#f2c14e','#c98d62',(c,o,r)=>{r(26,52,18,13,'#3c3c3c',3);o(35,58,4,4,'#9aa3ad')});
  this.art('nozzle',40,20,(c,o,r)=>{r(2,6,26,8,'#3fbf74',3);r(26,4,12,12,'#f2c14e',3)});
  this.art('spigot',30,34,(c,o,r)=>{r(4,10,18,8,'#9aa3ad',3);r(18,12,8,16,'#9aa3ad',2);o(12,8,8,5,'#d8433b')});
  this.art('tacos',60,30,(c,o,r)=>{o(30,20,27,8,'#fff6dd');for(const x of[18,30,42]){c.fillStyle='#e8c07a';c.beginPath();c.arc(x,18,9,Math.PI,0);c.closePath();c.fill();c.stroke();o(x,13,3,2,'#3fbf74')}});
  person('globero','#6fc2b0','#2a1e1a',(c,o,r)=>{r(16,2,38,8,'#f2c14e',3)});
  ['#d8433b','#4a8fd0','#3fbf74'].forEach((col,i)=>this.art('globo'+i,40,40,(c,o)=>{c.fillStyle=col;c.beginPath();c.moveTo(6,28);c.quadraticCurveTo(10,10,22,14);c.quadraticCurveTo(34,18,30,30);c.quadraticCurveTo(18,36,6,28);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(30,30);c.lineTo(36,36);c.stroke()}));
  this.art('globocart',150,190,(c,o,r)=>{r(30,130,90,40,'#e9d9b8',6);o(48,176,11,11,'#5a4a42');o(102,176,11,11,'#5a4a42');r(72,40,5,92,'#8a5a32',2);
   for(const[x,y,col]of[[60,30,'#d8433b'],[90,26,'#f2c14e'],[75,10,'#4a8fd0'],[48,52,'#3fbf74'],[104,48,'#f08ab0'],[76,42,'#c07bff']]){c.beginPath();c.moveTo(75,90);c.lineTo(x,y+14);c.stroke();o(x,y,14,17,col)}});
  this.art('helio',50,90,(c,o,r)=>{r(10,20,30,66,'#9aa3ad',12);r(20,6,10,16,'#6b7078',3);o(25,8,9,4,'#d8433b');r(30,10,16,6,'#6b7078',2)});
  this.art('lechuga',40,36,(c,o)=>{o(20,20,16,13,'#7cc45a');o(14,18,8,8,'#9bd876');o(26,16,8,8,'#9bd876');o(20,22,6,6,'#c6ec9e')});
  this.art('verdu',140,110,(c,o,r)=>{r(10,40,120,54,'#b8864f',4);c.beginPath();c.moveTo(10,60);c.lineTo(130,60);c.stroke();for(let i=0;i<5;i++)o(26+i*22,48,9,7,['#d8433b','#f29a2e','#7cc45a','#d8433b','#f2cf4a'][i]);r(4,4,132,22,'#3fbf74',4);for(let x=8;x<136;x+=22){c.fillStyle='#fff6dd';c.fillRect(x,6,11,18)}});
  this.art('shelf',200,90,(c,o,r)=>{r(4,40,192,46,'#b8864f',4);r(4,30,192,14,'#8a5a32',3)});
  this.art('counter',260,90,(c,o,r)=>{r(4,20,252,66,'#c8702f',6);r(4,14,252,12,'#e9d2ad',4)});
  this.art('table',200,100,(c,o,r)=>{r(10,30,180,40,'#d9b48a',6);r(20,70,10,26,'#8a5a32',2);r(170,70,10,26,'#8a5a32',2);for(const x of[50,100,150])o(x,40,18,9,'#f3dfc0')});
  this.art('oven',220,170,(c,o,r)=>{r(10,30,200,136,'#b5452f',30);r(60,80,100,70,'#3c2a21',40);for(let i=0;i<6;i++)o(80+i*12,135,5,4,'#ff8a2e')});
  this.art('flourshelf',160,70,(c,o,r)=>{r(4,40,152,10,'#8a5a32',2);r(10,48,6,20,'#8a5a32',2);r(144,48,6,20,'#8a5a32',2)});
  this.art('flour',40,48,(c,o,r)=>{r(4,8,32,38,'#f4f2ee',8);c.fillStyle='#c8702f';c.font='bold 9px sans-serif';c.fillText('HARINA',4,30)});
  this.art('openq',64,40,(c,o)=>{o(32,22,28,15,'#ecd08e');c.strokeStyle='#f6e27a';c.lineWidth=3;for(let i=0;i<9;i++){const x=18+(i*7)%30,y=16+(i*5)%12;c.beginPath();c.moveTo(x,y);c.lineTo(x+6,y+3);c.stroke()}});
  this.art('puesto',380,140,(c,o,r)=>{r(6,50,368,70,'#b8864f',6);c.beginPath();c.moveTo(6,84);c.lineTo(374,84);c.stroke();r(20,120,12,18,'#8a5a32',2);r(348,120,12,18,'#8a5a32',2);
   o(80,48,62,22,'#3c3c3c');for(const x of[58,84,106])o(x,44,13,8,'#e8c07a');c.fillStyle='#ffd0a0';for(let i=0;i<5;i++){c.globalAlpha=.4;c.beginPath();c.arc(70+i*10,20-i*3,6,0,7);c.fill()}c.globalAlpha=1;
   for(const[x,col]of[[170,'#d8433b'],[215,'#fff6dd'],[260,'#f29a2e']]){o(x,46,20,10,'#e9d9b8');o(x,42,15,6,col)}
   r(300,34,66,28,'#e9d2ad',4)});
  this.art('calcetin',40,44,(c,o,r)=>{c.fillStyle='#f08ab0';c.beginPath();c.moveTo(12,2);c.lineTo(26,2);c.lineTo(26,26);c.quadraticCurveTo(38,28,36,38);c.lineTo(18,40);c.quadraticCurveTo(10,36,12,26);c.closePath();c.fill();c.stroke();r(10,2,18,6,'#fff6dd',2);o(20,16,3,3,'#4a8fd0');o(22,28,3,3,'#4a8fd0')});
  this.art('nieve',36,48,(c,o)=>{c.fillStyle='#d9a066';c.beginPath();c.moveTo(8,20);c.lineTo(28,20);c.lineTo(18,46);c.closePath();c.fill();c.stroke();o(18,16,11,10,'#d8f2a0');o(14,12,4,3,'#eaffc9')});
  this.art('paleta',30,56,(c,o,r)=>{r(12,34,6,20,'#e9d2ad',2);r(4,4,22,34,'#f08ab0',9);r(4,16,22,8,'#ffd34d',0);o(12,10,2,3,'#fff6dd')});
  this.art('paletero',230,190,(c,o,r)=>{r(112,10,6,90,'#8a5a32',2);c.fillStyle='#f08ab0';c.beginPath();c.moveTo(20,44);c.quadraticCurveTo(115,-20,210,44);c.closePath();c.fill();c.stroke();for(const x of[60,115,170]){c.fillStyle=['#5fc8ff','#ffd34d','#3fbf74'][x%3];c.beginPath();c.moveTo(x-20,40);c.lineTo(x,14);c.lineTo(x+20,40);c.closePath();c.fill()}
   r(30,100,170,60,'#5fc8ff',8);r(30,96,170,10,'#fff6dd',4);o(56,170,15,15,'#5a4a42');o(176,170,15,15,'#5a4a42');r(150,110,44,40,'#fff6dd',4);c.fillStyle='#3c2a21';c.font='bold 8px sans-serif';['FRESA','MANGO','LIMÓN','COCO'].forEach((t,i)=>c.fillText(t,154,122+i*8));r(-4,118,40,12,'#e9d2ad',3)});
  this.art('banca',180,60,(c,o,r)=>{r(6,14,168,14,'#b8864f',4);r(6,30,168,10,'#a0743f',3);r(18,38,10,20,'#6b4426',2);r(152,38,10,20,'#6b4426',2)});
  this.art('frutas',170,100,(c,o,r)=>{r(8,40,154,52,'#b8864f',4);for(let i=0;i<7;i++)o(22+i*21,44,10,8,['#f29a2e','#d8433b','#f2cf4a','#3fbf74'][i%4]);r(2,4,166,22,'#e8478f',4);for(let x=8;x<160;x+=24){c.fillStyle='#fff6dd';c.fillRect(x,6,12,18)}});
  this.art('canasta',70,46,(c,o,r)=>{r(6,18,58,24,'#b8864f',6);for(const x of[18,34,50]){o(x,16,10,8,'#d99a45');o(x,13,8,5,'#f4a9bd')}});
  this.art('scent',40,40,(c)=>{c.strokeStyle='#f2c14e';c.lineWidth=3;c.lineCap='round';for(const dx of[-8,6]){c.beginPath();c.moveTo(20+dx,36);c.bezierCurveTo(10+dx,26,30+dx,18,20+dx,4);c.stroke()}c.fillStyle='#fff1a8';c.beginPath();c.arc(26,8,3,0,7);c.fill()});
  this.art('olla',200,150,(c,o,r)=>{o(100,96,86,52,'#a0522d');o(100,52,80,18,'#7a3e1d');for(const a of[-1,-.4,.3,1]){c.fillStyle='#5f8a45';c.beginPath();c.moveTo(100,50);c.quadraticCurveTo(100+a*60,10,100+a*95,30);c.quadraticCurveTo(100+a*50,40,100,56);c.fill();c.stroke()}r(20,134,160,12,'#6b6e77',4)});
  this.art('mesa2',190,90,(c,o,r)=>{r(10,22,170,26,'#c8a06a',6);r(30,46,10,40,'#8a5a32',2);r(150,46,10,40,'#8a5a32',2)});
  this.art('silla',60,60,(c,o,r)=>{r(8,22,44,12,'#d8433b',5);r(12,34,6,24,'#8a5a32',2);r(42,34,6,24,'#8a5a32',2)});
  this.art('bowl',110,56,(c,o,r)=>{c.fillStyle='#4a8fd0';c.beginPath();c.moveTo(8,18);c.lineTo(102,18);c.lineTo(92,50);c.lineTo(18,50);c.closePath();c.fill();c.stroke();o(55,18,47,9,'#7fb6e6');o(55,18,38,6,'#3d73ad');
   c.fillStyle='#fff6dd';for(const[x,y]of[[49,30],[55,28],[61,30]]){c.beginPath();c.arc(x,y,2.2,0,7);c.fill()}c.beginPath();c.ellipse(55,36,5,4,0,0,7);c.fill()});
  this.art('bolsa',36,44,(c,o,r)=>{r(4,8,28,34,'#e9d2ad',3);c.fillStyle='#c8702f';c.font='bold 7px sans-serif';c.fillText('PAN',9,28)});
  this.art('moneda',26,26,(c,o)=>{o(13,13,10,10,'#f2c14e');o(13,13,6,6,'#e3a92a');c.fillStyle='#fff6dd';c.fillRect(9,7,3,3)});
  this.art('barbastand',420,120,(c,o,r)=>{r(6,40,408,74,'#8a5a32',6);r(6,32,408,14,'#c8a06a',4);for(let i=0;i<6;i++)o(120,40-i*4,26,7,'#e8d6a8');
   o(180,34,20,8,'#e9d9b8');for(let i=0;i<8;i++)o(172+(i*5)%18,31+(i*3)%5,2.5,2,'#fff6dd');o(230,34,20,8,'#e9d9b8');for(let i=0;i<8;i++)o(222+(i*5)%18,31+(i*3)%5,2.5,2,'#3fbf74');
   for(const x of[275,295,315]){c.fillStyle='#7cc45a';c.beginPath();c.arc(x,36,8,Math.PI,0);c.closePath();c.fill();c.stroke()}});
  this.art('caja',70,70,(c,o,r)=>{r(8,24,54,30,'#9aa3ad',5);r(14,6,34,20,'#3c3c3c',3);c.fillStyle='#7dff8a';c.font='bold 14px monospace';c.fillText('$25',16,21);for(let i=0;i<6;i++)r(14+(i%3)*12,30+Math.floor(i/3)*9,9,6,'#fff6dd',2);r(4,52,62,14,'#6b7078',3);o(35,59,4,3,'#f2c14e')});
  this.art('concha',44,36,(c,o)=>{o(22,21,19,13,'#d99a45');o(22,17,16,11,'#f4a9bd');c.lineWidth=2;for(const x of[-9,0,9]){c.beginPath();c.moveTo(22,7);c.quadraticCurveTo(22+x*1.6,13,22+x*1.4,26);c.stroke()}});
  person('baker','#fff6dd','#fff6dd');
  this.art('tray',60,36,(c,o,r)=>{r(3,8,54,24,'#8a5a32');for(let i=0;i<14;i++)o(10+(i*13)%42,15+(i*7)%11,3,3,['#ffd34d','#d8433b','#3fbf74','#2a1e1a'][i%4])});
  this.art('crate',64,52,(c,o,r)=>{for(const x of[18,32,46])o(x,16,9,11,'#4f7a32');r(5,18,54,30,'#b8864f',3);c.beginPath();c.moveTo(6,33);c.lineTo(58,33);c.stroke()});
  this.art('coati',86,56,(c,o,r)=>{c.lineWidth=9;c.strokeStyle='#8a5a3a';c.beginPath();c.moveTo(20,32);c.quadraticCurveTo(2,20,12,4);c.stroke();c.lineWidth=3;c.strokeStyle='#3c2a21';r(18,24,42,22,'#8a5a3a',11);for(const x of[24,48])r(x,40,8,14,'#5a3a2a',3);o(62,26,13,12,'#8a5a3a');o(76,31,9,5,'#e9d9c0');o(84,30,2,2,'#111');o(64,22,3,3,'#111')});
  this.art('chorizo',60,22,(c,o)=>{for(let i=0;i<4;i++)o(10+i*13,11,8,8,'#b8321f')});
 }
 spr(k,x,y){return this.add.image(x,y,k).setOrigin(.5,.9).setDepth(y).setScale(SC)}
 person(name,k,map,x,y,o){x+=OX[map];const n=Object.assign({name,k,map,x,y,hx:x,hy:y,st:'routine',stun:0,immune:0,tripCd:0,carry:null,tgt:null,lost:0,lure:null,lureT:0,huh:0,note:'',search:0,check:0,checkT:3,lureDur:5,chanclaCd:0,sight:250,speed:200,busy:false,human:true,team:null,routine:(n,dt)=>this.walkTo(n,{x:n.hx,y:n.hy},60,dt)},o);
  n.m=this.spr(k,x,y);n.mark=this.add.text(x,y,'',{font:'bold 26px cursive',color:'#d8433b',stroke:'#fff6dd',strokeThickness:6}).setOrigin(.5).setDepth(7000);this.npcs.push(n);return n}
 prop(kind,map,x,y,team,o){x+=OX[map];const p=Object.assign({kind,map,x,y,hx:x,hy:y,team,by:null,stashed:false,locked:false,heavy:false,pri:1},o);p.m=this.spr(o?.tex||kind,x,y);this.props.push(p);return p}
 deco(k,map,x,y){return this.spr(k,x+OX[map],y)}
 bush(map,x,y){this.deco('bush',map,x,y+30);this.bushes.push({map,x:x+OX[map],y})}
 walkTo(n,p,sp,dt){if(MODE==='easy'&&!n.dog)sp*=.82;
  const obs=n.dog?null:(this.obsts||{})[n.map]||null,inside=(b,x,y,m)=>x>b.x-m&&x<b.x+b.w+m&&y>b.y-m&&y<b.y+b.h+m;
  if(obs){if(n.detour&&(Math.hypot(n.detour.x-n.x,n.detour.y-n.y)<10||!obs.some(b=>inside(b,n.x+(p.x-n.x)*.2,n.y+(p.y-n.y)*.2,22))))n.detour=null;
   if(!n.detour){const k=Math.hypot(p.x-n.x,p.y-n.y)||1,lx=n.x+(p.x-n.x)/k*Math.min(k,40),ly=n.y+(p.y-n.y)/k*Math.min(k,40),b=obs.find(b=>inside(b,lx,ly,20)&&!inside(b,n.x,n.y,18));
    if(b){const m=30,cross=c=>{for(let k=1;k<10;k++){const x=n.x+(c.x-n.x)*k/10,y=n.y+(c.y-n.y)*k/10;if(inside(b,x,y,4))return true}return false},cs=[[b.x-m,b.y-m],[b.x+b.w+m,b.y-m],[b.x-m,b.y+b.h+m],[b.x+b.w+m,b.y+b.h+m]].map(([x,y])=>({x,y})).filter(c=>Math.hypot(c.x-n.x,c.y-n.y)>12&&!cross(c));n.detour=cs.sort((c1,c2)=>(Math.hypot(c1.x-n.x,c1.y-n.y)+Math.hypot(p.x-c1.x,p.y-c1.y))-(Math.hypot(c2.x-n.x,c2.y-n.y)+Math.hypot(p.x-c2.x,p.y-c2.y)))[0]||null}}
   if(n.detour){const t=n.detour,dd=Math.hypot(t.x-n.x,t.y-n.y),ss=Math.min(dd,sp*dt);if(Math.abs(t.x-n.x)>3)n.m.setFlipX(t.x<n.x);n.x+=(t.x-n.x)/(dd||1)*ss;n.y+=(t.y-n.y)/(dd||1)*ss;return false}}
  const d=Math.hypot(p.x-n.x,p.y-n.y);if(d<4)return true;const s=Math.min(d,sp*dt);if(Math.abs(p.x-n.x)>3&&n.m)n.m.setFlipX(p.x<n.x);
  let ux=(p.x-n.x)/d,uy=(p.y-n.y)/d;const blocked=(x,y)=>this.dogs?.some(g=>g!==p&&!(p&&p.by===g)&&Math.hypot(g.x-x,g.y-y)<38&&Math.hypot(g.x-n.x,g.y-n.y)>=Math.hypot(g.x-x,g.y-y));
  if(blocked(n.x+ux*s,n.y+uy*s)){n.blockT=(n.blockT||0)+dt;if(n.blockT<1.2)return false;const side=[[-uy,ux],[uy,-ux]].find(([a,b])=>!blocked(n.x+a*s,n.y+b*s));if(!side)return false;[ux,uy]=side}else n.blockT=0;
  n.x+=ux*s;n.y+=uy*s;return false}
 free(p){return!p.by&&!p.locked&&p.m.visible}
 dogHeld(p){return!!p.by?.dog}
 misplaced(p){return!p.stashed&&!p.locked&&p.m.visible&&(this.dogHeld(p)||(!p.by&&dist(p,{x:p.hx,y:p.hy})>45))}
 sees(n,p){if(n.busy||n.sight<=0)return false;if(p.by?.dog&&p.by.hidden)return false;return dist(n,p)<n.sight*(p.pri>=3?1.3:1)}
 pop(x,y,t,col='#d8433b'){const m=this.add.text(x,y,t,{font:'bold 26px cursive',color:col,stroke:'#fff6dd',strokeThickness:6}).setOrigin(.5).setDepth(8000);this.tweens.add({targets:m,y:y-60,alpha:0,duration:1100,onComplete:()=>m.destroy()})}
 knock(d){if(d.item){const p=d.item;d.item=null;p.by=null;p.x=d.x;p.y=d.y+8}}
 say(t,s=4){$('say').textContent=t;this.sayT=s}
 // ---------- ground art for each map ----------
 drawMap(i){const g=this.add.graphics();let s=7+i;const R=(a,b)=>{s=s*16807%2147483647;return a+s/2147483647*(b-a)};const cob=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y+=22)for(let x=x0;x<x0+w;x+=28)g.fillStyle([0xb7a899,0xa99a8c,0xc4b6a6][Math.floor(R(0,3))]).fillRoundedRect(x+(y%44?12:0),y,25,19,7)};
  const grass=(c1,c2,c3)=>{g.fillStyle(c1).fillRect(0,0,MW,MH);for(let k=0;k<220;k++)g.fillStyle(k%2?c2:c3).fillEllipse(R(0,MW),R(0,MH),R(30,130),R(14,50))};
  const hills=()=>{g.fillStyle(0x9fd3ee).fillRect(0,0,MW,80);for(let x=-60;x<MW;x+=150){const t=R(20,110);g.fillStyle(0x8d7360).fillTriangle(x-60,250,x+75,t,x+230,250);g.fillStyle(0x5f8a45).fillEllipse(x+R(30,120),R(220,250),R(100,180),70)}};
  const picado=(y,x0,x1)=>{g.lineStyle(2,0x3c2a21).lineBetween(x0,y,x1,y);for(let x=x0+10,k=0;x<x1-10;x+=34,k++){g.fillStyle([0xf08ab0,0x5fc8ff,0xffd34d,0x3fbf74,0xc07bff][k%5]).fillRect(x,y,26,30);if(k%3===0)g.fillStyle(0x2a1d18).fillEllipse(x+8,y+15,7,11).fillEllipse(x+18,y+15,7,11)}};
  const house=(x,y,c)=>{g.fillStyle(c).fillRect(x-70,y,140,100);g.fillStyle(0xa4481f).fillTriangle(x-85,y,x,y-55,x+85,y);g.fillStyle(0x3c2a21).fillRect(x-16,y+45,32,55)};
  if(i===0){grass(0x8fb261,0x9cbe6b,0x82a657);hills();cob(350,280,1300,850);cob(0,1150,MW,110);
   g.fillStyle(0xcdbfae).fillCircle(300,1170,95);g.fillStyle(0x6db6d6).fillCircle(300,1170,72);
   for(const[x,c]of[[1300,0xd8433b],[1480,0x4a8fd0],[1660,0xe9b44c]]){g.fillStyle(c).fillRect(x-75,330,150,44);for(let k=-75;k<75;k+=30)g.fillTriangle(x+k,374,x+k+15,398,x+k+30,374);g.fillStyle(0x8a5a32).fillRect(x-69,374,6,90).fillRect(x+63,374,6,90)}
   cob(1640,650,360,100);picado(300,360,1640);picado(1090,360,1640);for(const[x,c]of[[150,0xf08a5d],[700,0x5fb3a8],[1150,0xf2c14e],[1650,0xd9637f]])house(x,1290,c)}
  if(i===1){grass(0x7fae58,0x88b862,0x76a34f);g.fillStyle(0x6b8f4a).fillRect(1450,0,550,260);for(let k=0;k<7;k++)g.fillStyle(0x3f7a45).fillEllipse(R(1500,1960),R(30,220),R(90,150),R(60,90));
   cob(0,820,MW,580);cob(1000,250,240,600);
   g.fillStyle(0xf3dfc0).fillRect(120,240,860,560);for(let y=250;y<800;y+=56)for(let x=130;x<980;x+=56)if(((x+y)/56)%2<1)g.fillStyle(0xe9d2ad).fillRect(x,y,56,56);
   g.fillStyle(0xc8702f).fillRect(120,225,860,22).fillRect(120,225,22,575).fillRect(958,225,22,575);for(let x=120,k=0;x<980;x+=30,k++)g.fillStyle(k%2?0xfff6dd:0xc8702f).fillTriangle(x,800,x+30,800,x+15,826);
   g.fillStyle(0xd8b48a).fillRect(1280,320,560,260);g.fillStyle(0x6b8f4a).fillRect(1270,300,580,26);for(let x=1270,k=0;x<1850;x+=29,k++)g.fillStyle(k%2?0x8a5a32:0x3f8a4a).fillTriangle(x,326,x+29,326,x+14,350)}
  if(i===2){grass(0x7fae58,0x88b862,0x76a34f);hills();g.fillStyle(0xcdbfae).fillRect(150,260,330,200);g.fillStyle(0xd8b48a).fillRect(680,300,460,170);picado(300,690,1130);
   g.fillStyle(0xd9a06b).fillRect(1300,170,500,290);for(const x of[1340,1700])g.fillStyle(0x6b4426).fillRect(x,250,60,70);g.fillStyle(0x3c2a21).fillRect(1520,350,60,110);
   g.fillStyle(0xb5452f).fillTriangle(1270,185,1550,40,1830,185);g.fillStyle(0xd8b48a).fillRect(1290,460,520,150);g.fillStyle(0xb5452f).fillRect(1280,440,540,26);for(const x of[1295,1440,1640,1790])g.fillStyle(0x7a4a2a).fillRect(x,440,14,170);
   g.fillStyle(0xe9d9b8).fillRect(360,600,580,400);g.fillStyle(0xbfe8f5).fillRect(400,650,150,300);g.fillStyle(0x7fcbe8).fillRect(550,650,150,300);g.fillStyle(0x3d8fc4).fillRect(700,650,200,300);g.lineStyle(6,0xffffff).strokeRect(400,650,500,300);
   g.lineStyle(2,0xffffff,.6);for(let y=680;y<940;y+=40)for(let x=420;x<880;x+=60)g.lineBetween(x,y,x+24,y+6)}
  if(i===3){grass(0x86b25e,0x92bd68,0x7aa653);hills();g.fillStyle(0xd4b483);for(let x=0;x<MW;x+=40)g.fillEllipse(x,700+Math.sin(x/200)*60,46,30);
   g.fillStyle(0x9c8a6a).fillRect(280,440,400,330);g.fillStyle(0x86b25e).fillRect(296,456,368,298);g.lineStyle(6,0x8a5a32).strokeRect(288,448,384,314);for(let x=300;x<680;x+=40)g.lineBetween(x,448,x,430);
   g.fillStyle(0x7a5232).fillRoundedRect(180,980,360,280,24);g.fillStyle(0x6db6d6).fillEllipse(1520,1030,520,330);g.fillStyle(0x9ad2e8).fillEllipse(1460,980,220,80);for(let k=0;k<14;k++)g.fillStyle(0x3f8a4a).fillRect(1270+R(0,500),860+R(0,40),5,R(30,60))}
  g.generateTexture('g'+i,MW,MH);g.destroy()}
 // ---------- maps ----------
 build0(){const M=0;
  this.deco('kiosco',M,1000,520);this.deco('alien',M,420,430);this.deco('alien',M,1600,1100);for(const[x,y]of[[520,1060],[1830,880],[140,560]])this.bush(M,x,y);
  this.fountain={x:300+OX[0],y:1170};
  // Susana's quesadilla puesto
  this.deco('puesto',M,1400,500).setDepth(470);
  // an open quesadilla on the comal, and some very unexpected ingredients around the plaza
  this.openQ=this.add.image(1515+OX[0],452,'openq').setScale(SC).setDepth(480);this.recipe={state:'open',item:null};
  const line=this.add.graphics().setDepth(640);line.lineStyle(4,0x6b4426).lineBetween(1660+OX[0],550,1660+OX[0],660).lineBetween(1850+OX[0],550,1850+OX[0],660);line.lineStyle(2,0xe9d9b8).lineBetween(1660+OX[0],560,1850+OX[0],560);
  this.sock=this.prop('calcetin',M,1755,600,null,{weird:'calcetín'});  this.qs={phase:'idle',t:0,tortilla:false};this.cheese=this.add.particles(0,0,'spark',{speedY:{min:20,max:60},speedX:{min:-20,max:20},scale:{start:.5,end:.2},tint:0xf6e27a,lifespan:500,emitting:false}).setDepth(490);
  this.onComal=this.add.image(1290+OX[0],450,'quesadilla').setScale(SC*1.1).setDepth(475);this.steam=this.add.particles(0,0,'spark',{x:{min:1250+OX[0],max:1330+OX[0]},y:440,speedY:{min:-50,max:-20},scale:{start:.5,end:0},alpha:.5,tint:0xffffff,lifespan:900,frequency:120}).setDepth(476);
  this.openQ.setVisible(false);this.custs=[0xffffff,0xc0d8ff,0xffd0a0].map(t=>({m:this.add.image(OX[0]+2060,620,'town').setOrigin(.5,.9).setScale(SC).setTint(t).setDepth(620),x:OX[0]+2060,y:620,phase:'off'}));this.custN=0;this.custT=1;
  this.cook=this.person('Susana','cook',M,1515,400,{pers:'annoyed',team:'comal',sight:260,speed:195,lureDur:3.5,routine:(n,dt,now)=>this.susana(n,dt,now)});
  // Vicky's nieves cart
  this.deco('paletero',M,1500,1000);this.paleta=null;this.palT=4;
  this.vendor=this.person('Vicky','vendor',M,1610,960,{pers:'curious',team:'paleta',sight:240,speed:195,lureDur:3,cdBase:3.5,routine:(n,dt,now)=>this.vickyRoutine(n,dt,now)});
  this.pal={phase:'idle',t:0};this.pcusts=[0xffffff,0xd0c0ff].map((t,i)=>{const m=this.add.image(OX[0]+1500,1450,i?'town':'kid').setOrigin(.5,.9).setScale(i?SC:.65*SC).setTint(t).setDepth(1000);
   const b=this.add.container(0,0,[this.add.ellipse(0,0,56,44,0xffffff).setStrokeStyle(3,0x3c2a21),this.add.image(0,0,'paleta').setScale(.6),this.add.circle(-18,26,5,0xffffff).setStrokeStyle(2,0x3c2a21)]).setDepth(7000).setVisible(false);return{m,b,x:OX[0]+1500,y:1450,phase:'off'}});this.pcN=0;this.pcT=2;this.pc=null;
  this.freezerLid=this.add.rectangle(1545+OX[0],925,64,10,0xfff6dd).setStrokeStyle(2,0x3c2a21).setDepth(1001);this.cashBox=this.add.image(1660+OX[0],955,'caja').setOrigin(.5,1).setScale(SC*.9).setDepth(1001);this.drawer=this.add.rectangle(1660+OX[0],951,44,8,0x3fbf74).setStrokeStyle(2,0x3c2a21).setDepth(1002);
  this.kidB=this.add.image(430+OX[0],560,'kid').setOrigin(.5,.9).setScale(.6*SC).setDepth(561);this.bubble=this.add.container(470+OX[0],470,[this.add.ellipse(0,0,70,54,0xffffff).setStrokeStyle(3,0x3c2a21),this.add.image(0,0,'paleta').setScale(.8),this.add.circle(-26,32,7,0xffffff).setStrokeStyle(2,0x3c2a21),this.add.circle(-36,44,4,0xffffff).setStrokeStyle(2,0x3c2a21)]).setDepth(7000);
  this.obsts={};this.obst=this.obsts[0]=[];for(const[x,y]of[[430,580],[700,640],[1000,760],[1250,640],[760,1000],[1180,940]]){this.deco('banca',M,x,y);this.obst.push({x:x-80+OX[0],y:y-34,w:160,h:30,wall:true})}
  for(const[x,y]of[[880,420],[1120,420]]){this.deco('frutas',M,x,y);this.obst.push({x:x-75+OX[0],y:y-60,w:150,h:58})}
  // El globero
  this.deco('globocart',M,820,840);
  this.globero=this.person('El globero','globero',M,900,850,{pers:'patient',sight:0,routine:(n,dt)=>this.walkTo(n,{x:900+OX[0],y:850},70,dt)});
  this.sale={phase:'wait',t:2,n:0,kid:null,globo:null};this.saleKids=[0,1].map(i=>this.add.image(OX[0]+2050,900,'kid').setOrigin(.5,.9).setScale(.6*SC).setTint(i?0xa8d8ff:0xffffff));
  // the plaza's busybody, and Mimi XS dancing as a Chinelo
  const loop=[[500,320],[1500,320],[1500,1080],[500,1080]];
  this.chucho=null;
  this.person('Mimi XS','chinelo',M,1120,720,{sight:0,routine:(n,dt,now)=>{this.walkTo(n,{x:1120+OX[0]+Math.sin(now*.8)*60,y:720},70,dt);n.m.setAngle(Math.sin(now*5)*7)}});}
 build1(){const M=1,o=OX[1];
  this.add.text(550+o,205,'PANATICOS',{fontFamily:'Georgia',fontSize:'30px',color:'#fff6dd',stroke:'#7a3e24',strokeThickness:6}).setOrigin(.5).setDepth(1);
  this.add.text(1560+o,280,'BARBACOA',{font:'bold 28px sans-serif',color:'#fff6dd',stroke:'#5a3a22',strokeThickness:6}).setOrigin(.5).setDepth(1);
  // the bakery
  this.deco('shelf',M,520,770);this.glass=this.add.rectangle(530+OX[1],722,190,62,0xbfe8f5,.45).setStrokeStyle(3,0xffffff).setDepth(740);this.caseOpen=false;[[470,735],[500,732],[530,735],[560,732],[590,735]].forEach(([x,y])=>this.prop('concha',M,x,y,'pan',{pri:3,food:true,caged:true}));
  this.deco('table',M,380,500);this.deco('oven',M,780,360);this.deco('flourshelf',M,590,410);
  this.bk={phase:'none',t:0};this.bcusts=[0xffffff,0xffd0a0].map(t=>({m:this.add.image(OX[1]+1000,1450,'town').setOrigin(.5,.9).setScale(SC).setTint(t).setDepth(900),x:OX[1]+1000,y:1450,phase:'off'}));this.bcN=0;this.bcT=2;this.bcust=null;
  this.obsts[1]=[[120,225,860,22],[120,225,22,575],[958,225,22,575]].map(([x,y,w,h])=>({x:x+o,y,w,h,wall:true}));
  [[560,395],[590,395],[620,395]].forEach(([x,y])=>this.prop('flour',M,x,y,'pan',{pri:1,onShelf:true}));this.clouds=[];
  this.baker=this.person('Don Francisco','baker',M,380,540,{pers:'grumpy',team:'pan',sight:250,speed:205,check:6,lureDur:2.5,cdBase:3.5,routine:(n,dt,now)=>this.bakerRoutine(n,dt,now)});
  // the barbacoa stand and the picnic tables
  this.deco('olla',M,1560,470);this.steam2=this.add.particles(0,0,'spark',{x:{min:1520+o,max:1600+o},y:400,speedY:{min:-50,max:-20},scale:{start:.6,end:0},alpha:.5,tint:0xffffff,lifespan:1000,frequency:100}).setDepth(480);
  this.deco('barbastand',M,1565,640);this.tray={x:1440+o,y:600};this.plate={x:1690+o,y:600};this.add.ellipse(this.tray.x,this.tray.y,52,18,0xb8864f).setStrokeStyle(2,0x3c2a21).setDepth(650);this.add.ellipse(this.plate.x,this.plate.y,64,22,0xfff6dd).setStrokeStyle(2,0x3c2a21).setDepth(650);
  const mb=this.add.graphics().setDepth(300);mb.fillStyle(0x3c2a21).fillRoundedRect(1700+o,340,200,120,8).fillStyle(0x6b4426).fillRect(1795+o,460,10,80);
  this.add.text(1800+o,400,'BARBACOA\nTaco ........ $25\nConsomé ..... $30\nKilo ........ $480',{font:'bold 15px monospace',color:'#fff6dd',align:'left',lineSpacing:4}).setOrigin(.5).setDepth(301);
  this.bq=[];this.bv={phase:'idle',t:0,who:null};this.trayCoins=[];
  this.barba=this.person('El barbacoyero','town',M,1560,545,{pers:'annoyed',sight:0,routine:(n,dt,now)=>this.barbaRoutine(n,dt,now)});this.barba.m.setTint(0xd9a066);
  this.bcs=[0xffffff,0xc0ffd0].map(t=>({m:this.add.image(o+2060,700,'town').setOrigin(.5,.9).setScale(SC).setTint(t).setDepth(700),x:o+2060,y:700,phase:'off'}));this.bcI=0;this.bcTT=3;this.bc=null;
  this.deco('banca',M,1100,1240);this.coin=this.prop('moneda',M,1085,1238,null,{coin:true});this.coin.m.setDepth(1230);this.tweens.add({targets:this.coin.m,alpha:.55,duration:500,yoyo:true,repeat:-1});
  for(const tx of[850,1200,1550])this.deco('mesa2',M,tx,1040);for(const[x,t]of[[760,0xc0d8ff],[1290,0xffd0a0]])this.add.image(x+o,1045,'town').setOrigin(.5,.9).setScale(SC).setDepth(1046).setTint(t);
  this.plato={map:M,x:360+o,y:1000};this.deco('bowl',M,360,1012);this.stashes.push(this.plato);
  for(const[x,y]of[[700,1300],[1350,1320],[1850,720]])this.bush(M,x,y);
  this.coatis=[0,1,2].map(i=>this.person('Los coatís','coati',M,1650+i*70,120+(i%2)*40,{human:false,sight:0,speed:225,routine:(n,dt,now)=>{if(!n.following)this.walkTo(n,{x:1720+o+Math.cos(now*.7+i*2)*120,y:130+Math.sin(now*.9+i*2)*50},110,dt)}}));}
 inBakery(d){const o=OX[1];return d.x>130+o&&d.x<970+o&&d.y>250&&d.y<800}
 inCover(d){const o=OX[1],R=[[290,440,180,85],[520,365,140,60],[420,725,200,70]];return R.some(([x,y,w,h])=>d.x>x+o&&d.x<x+w+o&&d.y>y&&d.y<y+h)}
 bakerSees(n,d){if(!this.inBakery(d)||this.inCover(d)||d.hidden)return false;const dx=d.x-n.x,dy=d.y-n.y,k=Math.hypot(dx,dy);if(k>340)return false;if(k<70)return true;const f=n.fv||{x:n.m.flipX?-1:1,y:0};return (dx*f.x+dy*f.y)/k>.45}
 bakerRoutine(n,dt,now){const o=OX[1],B=this.bk,c=this.bcust,caseSpot={x:520+o,y:680},bags={x:760+o,y:660};n.busy=false;
  const mv=Math.hypot(n.x-(n.lx??n.x),n.y-(n.ly??n.y));if(mv>.5)n.fv={x:(n.x-n.lx)/mv,y:(n.y-n.ly)/mv};n.lx=n.x;n.ly=n.y;
  // shoo animals out of the bakery
  const seen=this.dogs.find(d=>this.bakerSees(n,d));
  if(seen&&!n.shoo){n.shoo=seen;n.shooLost=0;this.pop(n.x,n.y-150,'¡Oigan! ¡Fuera!','#d8433b');sfx(700,.15,.07,'square',900)}
  if(n.shoo){const d=n.shoo;if(!this.inBakery(d)){n.shoo=null;return}n.shooLost=this.bakerSees(n,d)?0:n.shooLost+dt;if(n.shooLost>1.5){n.shoo=null;n.huh=1.5;return}
   n.note='¡Fuera de mi panadería!';this.walkTo(n,d,MODE==='easy'?200:235,dt);
   if(dist(n,d)<48){const door={x:520+o,y:900},k=dist(d,door)||1;d.x+=(door.x-d.x)/k*Math.min(k,160);d.y+=(door.y-d.y)/k*Math.min(k,160);d.stun=.45;this.pop(d.x,d.y-60,'¡Shu!','#d8433b');sfx(200,.15,.1,'square')}return}
  const setCase=v=>{this.caseOpen=v;this.glass.setAlpha(v?.08:1);for(const p of this.props)if(p.kind==='concha'&&p.map===1)p.caged=!v};
  if(B.phase==='none'){if(c&&c.phase==='waiting'){B.phase='case'}else{const cy=now%16,spot=cy<6?{x:380+o,y:540}:cy<11?{x:780+o,y:450}:{x:520+o,y:690};n.note=cy<6?'amasando…':cy<11?'checando el horno…':'acomodando el pan…';if(this.walkTo(n,spot,95,dt))n.fv=cy<11?{x:0,y:-1}:{x:0,y:1}}}
  else if(B.phase==='case'){n.note='¡Ahorita le atiendo!';if(this.walkTo(n,caseSpot,110,dt)){n.fv={x:0,y:1};setCase(true);B.phase='pick';B.t=1}}
  else if(B.phase==='pick'){n.note='a ver… esta';if((B.t-=dt)<=0){B.phase='bag';B.t=2.6}}
  else if(B.phase==='bag'){if(this.walkTo(n,bags,110,dt)){n.busy=true;n.m.setFlipX(false);n.fv={x:1,y:0};n.note='en su bolsita…';if((B.t-=dt)<=0)B.phase='close'}}
  else if(B.phase==='close'){n.note='';if(this.walkTo(n,caseSpot,110,dt)){setCase(false);B.phase='hand';B.t=1}}
  else if(B.phase==='hand'){if((B.t-=dt)<=0){this.pop(n.x,n.y-140,'¡Que la disfrute!','#3c2a21');if(c)c.phase='leave';B.phase='none'}}}
 bakeryCust(dt,now){const o=OX[1],spot={x:520+o,y:880},out={x:1000+o,y:1450};let c=this.bcust;
  if(!c&&(this.bcT-=dt)<=0){c=this.bcust=this.bcusts[this.bcN++%2];c.x=out.x;c.y=out.y;c.phase='walk'}if(!c)return;
  const step=(t,sp)=>{const k=Math.hypot(t.x-c.x,t.y-c.y);if(k<4)return true;const st=Math.min(k,sp*dt);c.x+=(t.x-c.x)/k*st;c.y+=(t.y-c.y)/k*st;c.m.setFlipX(t.x<c.x);return false};
  if(c.phase==='walk'&&step(spot,110)){c.phase='waiting';this.pop(c.x,c.y-130,Phaser.Utils.Array.GetRandom(['¡Una concha, porfa!','Buenas, ¿me da una concha?','¡Una de chocolate!']),'#3c2a21')}
  else if(c.phase==='leave'){if(!c.bag){c.bag=this.add.image(c.x,c.y,'bolsa').setScale(SC).setDepth(c.y+1)}c.bag.setPosition(c.x+22,c.y-45);if(step(out,110)){c.bag.destroy();c.bag=null;c.phase='off';this.bcust=null;this.bcT=4}}
  c.m.setPosition(c.x,c.y-(c.phase==='walk'||c.phase==='leave'?Math.abs(Math.sin(now*9))*3:0)).setDepth(c.y)}
 // El barbacoyero: take the coin from the tray, make the taco at the olla, set it on the serving plate
 barbaRoutine(n,dt,now){const o=OX[1],V=this.bv,home={x:1560+o,y:545},trayS={x:1440+o,y:545},pot={x:1560+o,y:520},plateS={x:1690+o,y:545};n.note='';
  if(V.phase==='idle'){this.walkTo(n,home,80,dt);n.note='¡Barbacoa, consomé!';if(this.bq.length){V.who=this.bq.shift();V.phase='collect'}}
  else if(V.phase==='collect'){if(this.walkTo(n,trayS,100,dt)){const c=this.trayCoins.shift();c?.destroy();sfx(1200,.08,.06,'sine');
    if(V.who==='animal'){const d=this.dogs.reduce((a,b)=>dist(a,n)<dist(b,n)?a:b);n.m.setFlipX(d.x<n.x);V.phase='surprised';V.t=2.6;this.pop(n.x,n.y-150,d.i?'¿…un gatito pagó?':'¿…un perrito pagó?','#3c2a21');this.time.delayedCall(1300,()=>{this.pop(n.x,n.y-150,'*se encoge de hombros* ¡Un cliente es un cliente!','#3c2a21');this.tweens.add({targets:n.m,scaleY:SC*1.08,duration:150,yoyo:true,repeat:1})})}
    else{V.phase='prep';V.t=2.4}}}
  else if(V.phase==='surprised'){if((V.t-=dt)<=0){V.phase='prep';V.t=2.4}}
  else if(V.phase==='prep'){if(this.walkTo(n,pot,100,dt)){n.note='picando la barbacoa…';n.m.setY(n.y+Math.sin(now*14)*2);if(Math.random()<dt*6)this.fx.setParticleTint(0xffffff).emitParticleAt(pot.x,pot.y-60,2);if((V.t-=dt)<=0)V.phase='serve'}}
  else if(V.phase==='serve'){if(this.walkTo(n,plateS,100,dt)){if(V.who==='animal'){this.taco=this.prop('tacos',1,1690,592,null,{food:true});this.pop(n.x,n.y-150,'¡Aquí está su taco, joven!','#3c2a21');this.tick('barbacoa')}else{this.custTaco=this.add.image(this.plate.x,this.plate.y-8,'tacos').setScale(SC).setDepth(660);this.pop(n.x,n.y-150,'¡Su taco!','#3c2a21')}V.phase='idle'}}}
 barbaCust(dt,now){const o=OX[1],out={x:o+2060,y:700};let c=this.bc;
  if(!c&&(this.bcTT-=dt)<=0){c=this.bc=this.bcs[this.bcI++%2];c.x=out.x;c.y=out.y;c.phase='walk'}if(!c)return;
  const step=(t,sp)=>{const k=Math.hypot(t.x-c.x,t.y-c.y);if(k<4)return true;const st=Math.min(k,sp*dt);c.x+=(t.x-c.x)/k*st;c.y+=(t.y-c.y)/k*st;c.m.setFlipX(t.x<c.x);return false};
  if(c.phase==='walk'&&step({x:this.tray.x,y:680},110)){c.phase='pay';const coin=this.add.image(c.x+20,c.y-60,'moneda').setScale(SC).setDepth(670);this.tweens.add({targets:coin,x:this.tray.x,y:this.tray.y-4,duration:400});this.trayCoins.push(coin);sfx(1300,.06,.06,'sine');this.pop(c.x,c.y-130,'¡Uno de barbacoa, por favor!','#3c2a21');this.bq.push('cust')}
  else if(c.phase==='pay'&&this.custTaco){c.phase='pick'}
  else if(c.phase==='pick'&&step({x:this.plate.x,y:680},110)){c.has=this.custTaco;this.custTaco=null;c.phase='leave'}
  else if(c.phase==='leave'){c.has?.setPosition(c.x+22,c.y-55);if(step({x:o+1300,y:1450},110)){c.has?.destroy();c.has=null;c.phase='off';this.bc=null;this.bcTT=7}}
  c.m.setPosition(c.x,c.y-(c.phase==='walk'||c.phase==='leave'||c.phase==='pick'?Math.abs(Math.sin(now*9))*3:0)).setDepth(c.y)}
 build2(){const M=2,o=OX[2];
  this.deco('grill',M,300,440);this.deco('umbrella',M,560,470);this.deco('hamaca',M,1520,600);this.deco('lounger',M,470,625);this.deco('car',M,1700,1250);this.deco('spigot',M,690,310);
  for(const[x,y]of[[200,800],[1150,1150],[1850,700]])this.bush(M,x,y);
  this.fire=this.add.particles(0,0,'spark',{x:{min:240+o,max:360+o},y:395,speedY:{min:-80,max:-30},scale:{start:.9,end:0},tint:[0xff8a2e,0xffd34d,0xd8433b],lifespan:700,frequency:40}).setDepth(450);
  this.nozzle=this.prop('nozzle',M,660,360,null);this.hoseG=this.add.graphics().setDepth(340);this.water=0;
  this.band=[0,1].map(i=>this.deco('mari'+i,M,870+i*70,420));this.groove=0;this.grooved=[0,0];
  this.beto=this.person('Syd','beto',M,400,470,{pers:'patient',sight:0,routine:(n,dt,now)=>this.walkTo(n,{x:400+o+Math.sin(now*.7)*20,y:470},60,dt)});
  this.person('Carlos','host',M,1550,800,{pers:'patient',sight:0,routine:(n,dt,now)=>this.walkTo(n,(now%20)<10?{x:1550+o,y:800}:{x:1550+o,y:1150},70,dt)});
  [0,1].forEach(i=>this.person(['Mimi XS','Mimi XL'][i],'kid',M,620+i*120,760+i*60,{sight:0,routine:(n,dt,now)=>this.walkTo(n,{x:620+o+i*120+Math.sin(now*1.3+i)*40,y:780+i*60+Math.cos(now+i)*30},80,dt)}).m.setScale((i?.95:.6)*SC));
  this.prima=this.person('Vicky','prima',M,470,615,{pers:'annoyed',sight:0,wet:0,routine:(n,dt)=>{n.wet-=dt;if(n.wet>0){this.walkTo(n,{x:1000+o,y:560},90,dt);n.note='¡mi toalla!'}else if(this.walkTo(n,{x:470+o,y:615},90,dt))n.m.setAngle(-80)}});
  this.ab={mode:'nap',t:0};this.siesta=0;
  this.abuelo=this.person('El abuelo','abuelo',M,1520,575,{pers:'grumpy',sight:0,routine:(n,dt)=>{const A=this.ab,spot={x:1520+o,y:575};
   if(A.mode==='away'){A.t-=dt;this.walkTo(n,{x:1550+o,y:440},90,dt);n.m.setAlpha(dist(n,{x:1550+o,y:440})<8?.3:1);n.note='por un cafecito…';if(A.t<=0)A.mode='nap'}
   else{if(this.walkTo(n,spot,90,dt)){n.m.setAngle(-80);n.note='zzz'}if(!done.hammock&&dist(n,spot)<100)for(const d of this.dogs)if(dist(d,{x:1520+o,y:585})<75){const k=dist(d,n)||1;d.x+=(d.x-n.x)/k*90;d.y+=(d.y-n.y)/k*90;d.stun=.4;this.pop(n.x,n.y-120,'¡Fuchi, animalitos!','#3c2a21')}}}});}
 build3(){const M=3,o=OX[3];
  this.add.text(480+o,400,'ESTACIÓN DE TORTUGAS',{font:'bold 22px sans-serif',color:'#fff6dd',stroke:'#3c2a21',strokeThickness:6}).setOrigin(.5).setDepth(5);
  [[400,560],[480,640],[570,560]].forEach(([x,y])=>this.prop('tortuga',M,x,y,'bio',{pri:3}));
  [[250,1050],[330,1060],[420,1050],[290,1150]].forEach(([x,y])=>this.prop('lechuga',M,x,y,'bio',{pri:1,food:true}));
  this.pond={x:1520+o,y:1030};this.deco('alien',M,1500,520);this.deco('verdu',M,1760,380);this.add.text(1760+o,300,'RECUERDOS OVNI',{font:'bold 16px cursive',color:'#7dff8a',stroke:'#1d1a2b',strokeThickness:5}).setOrigin(.5).setDepth(400);
  this.prop('antenas',M,1745,345,null);this.tourist=this.deco('turista',M,1500,380);this.flashT=3;
  for(const[x,y]of[[900,1050],[150,700],[1150,480]])this.bush(M,x,y);
  const ufo=this.add.image(1000+o,80,'ufo').setDepth(8500).setScale(.8);this.beam=this.add.triangle(1000+o,180,0,0,-90,220,90,220,0x7dff8a,0).setDepth(8400);this.tweens.add({targets:ufo,y:62,duration:1400,yoyo:true,repeat:-1,ease:'Sine.inOut'});
  this.keeper=this.person('Mimi XL','painter',M,700,700,{pers:'curious',team:'bio',sight:230,speed:200,check:7,lureDur:2.5,cdBase:3.5,routine:(n,dt,now)=>{const ufo=now%7>5.2;n.busy=ufo;n.note=ufo?'¡un ovni!':'';if(!ufo)this.walkTo(n,(now%18)<9?{x:720+o,y:640}:{x:600+o,y:1000},70,dt)}});this.keeper.m.setTint(0x9ad2ff);}
 // ---------- setup ----------
 create(){G=this;this.makeArt();
  this.npcs=[];this.props=[];this.bushes=[];this.stashes=[];this.sayT=0;this.M=0;this.leaving=false;
  for(let i=0;i<4;i++){if(!this.textures.exists('g'+i))this.drawMap(i);this.add.image(OX[i],0,'g'+i).setOrigin(0).setDepth(-1)}
  this.dogs=[0,1].map(i=>({i,dog:true,x:0,y:0,vx:0,vy:0,face:1,m:this.spr('dog'+i,0,0),act:false,was:false,barkWas:false,press:false,moving:false,item:null,stun:0,hidden:false,barkCd:0}));this.dogs[1].m.setScale(SC*.5);
  this.build0();this.build1();this.build2();this.build3();
  this.backs=BACK.map((e,i)=>e&&this.add.text(OX[i]+e.x+70,e.y-70,'← '+LISTS[i-1].name,{font:'bold 22px cursive',color:'#fff6dd',backgroundColor:'#5f8a45',padding:{x:10,y:6}}).setOrigin(.5).setDepth(7000));
  this.exits=EXIT.map((e,i)=>e&&i>0&&this.add.text(OX[i]+e.x,e.y,'→ '+LISTS[i+1].name,{font:'bold 26px cursive',color:'#fff6dd',backgroundColor:'#a4481f',padding:{x:12,y:8}}).setOrigin(.5).setDepth(7000).setVisible(false));
  this.fx=this.add.particles(0,0,'spark',{speed:{min:60,max:200},scale:{start:.8,end:0},lifespan:600,emitting:false}).setDepth(7000);
  let start=0;while(start<3&&LISTS[start].tasks.filter(k=>done[k]).length>=NEED)start++;this.enter(start);
  this.say('Saturday in Tepoztlán. Something hums above El Tepozteco.')}
 enter(i,at){this.M=i;this.grace=1.5;const s=at||SPAWN[i];this.dogs.forEach((d,k)=>{d.x=OX[i]+s.x+k*90;d.y=s.y;d.item=null;d.stun=0});
  const cam=this.cameras.main;cam.setBounds(OX[i],0,MW,MH).centerOn(OX[i]+s.x,s.y);cam.fadeIn(500);this.list();if(i>0)this.say('¡'+LISTS[i].name+'!',4)}
 list(){let h='';LISTS.forEach((L,i)=>{if(i!==this.M&&L.tasks.filter(k=>done[k]).length>=NEED)h+=`<b>✓ ${L.name}</b><br>`;else if(i===this.M){const n=L.tasks.filter(k=>done[k]).length;h+=`<b>${L.name}</b>`+L.tasks.map(k=>done[k]?`<s>${TASKS[k]}</s><br>`:`${TASKS[k]}${k==='conchas'?` (${this.concN()}/3)`:''}<br>`).join('')+(n<NEED?`<i>${NEED-n} more to move on</i><br>`:i===0?'<i>Something smells delicious…</i><br>':i<3?`<i>→ ${LISTS[i+1].name} is open!</i><br>`:'')}});$('list').innerHTML=h}
 concN(){return this.props?this.props.filter(q=>q.stashed&&q.kind==='concha').length:0}
 tick(k){if(done[k]||!TASKS[k])return;done[k]=true;sfx(523,.15,.1,'square');sfx(784,.4,.08,'sine');this.say('¡Listo! '+TASKS[k],5);this.list();
  const L=LISTS[this.M];if(L.tasks.includes(k)&&L.tasks.filter(q=>done[q]).length===NEED){if(this.M===0)this.time.delayedCall(1200,()=>this.breadWalk());if(this.M>0&&this.M<3){this.time.delayedCall(1400,()=>{this.say('¡Abierto! → '+LISTS[this.M+1].name,6);sfx(392,.3,.1,'triangle');sfx(587,.5,.08,'triangle')})}
   else if(this.M===3)this.time.delayedCall(1800,()=>showEnd())}}
 susana(n,dt,now){const Q=this.qs,o=OX[0],prep={x:1515+o,y:395},comal={x:1290+o,y:395},c=this.cust;n.busy=false;
  const flip=()=>{if(!this.flipping&&Math.random()<dt*1.5){this.flipping=true;this.tweens.add({targets:this.onComal,scaleY:-SC*1.1,y:410,duration:250,yoyo:true,onComplete:()=>{this.flipping=false;this.onComal.setScale(SC*1.1).setY(450)}})}};
  if(Q.phase==='idle'){if(this.walkTo(n,comal,90,dt)){n.busy=true;n.m.setFlipX(true);n.note='';flip()}if(c&&c.phase==='waiting'){Q.phase='prep';Q.t=3}}
  else if(Q.phase==='prep'){if(this.walkTo(n,prep,90,dt)){if(!Q.tortilla){Q.tortilla=true;this.openQ.setTexture('openq').setVisible(true)}n.note='¡Con quesito!';if(Math.random()<dt*10)this.cheese.emitParticleAt(this.openQ.x+Math.random()*30-15,this.openQ.y-30,2);if((Q.t-=dt)<=0){Q.phase='comal';Q.t=4.5}}}
  else if(Q.phase==='comal'){if(this.walkTo(n,comal,90,dt)){n.busy=true;n.m.setFlipX(true);n.note='calentando el comal…';flip();if((Q.t-=dt)<=0){Q.phase='fold';Q.t=1.2}}}
  else if(Q.phase==='fold'){if(this.walkTo(n,prep,90,dt)){n.note='doblando…';if(Q.tortilla){Q.tortilla=false;this.openQ.setVisible(false);this.sockIn?.destroy();this.sockIn=null;
     this.servedQ=this.add.image(1450+o,515,'quesadilla').setScale(SC*1.15).setDepth(490);if(this.recipe.state==='loaded'){this.recipe.state='served';this.sockBit=this.add.image(1466+o,505,'calcetin').setScale(.32).setAngle(55).setDepth(489)}}
    if((Q.t-=dt)<=0){Q.phase='wait';this.pop(n.x,n.y-140,'¡Su orden!','#3c2a21')}}}
  else if(Q.phase==='wait'){this.walkTo(n,prep,90,dt);if(!this.servedQ){Q.phase='idle'}}}
 // customers keep coming to Susana's stand whether or not anyone is up to mischief
 custUpdate(dt,now){const o=OX[0],spot={x:1450+o,y:600},out={x:o+2060,y:620};let c=this.cust;
  if(!c&&(this.custT-=dt)<=0){c=this.cust=this.custs[this.custN++%3];c.x=out.x;c.y=out.y;c.phase='walk'}
  if(!c)return;const step=(t,sp)=>{const k=Math.hypot(t.x-c.x,t.y-c.y);if(k<4)return true;const st=Math.min(k,sp*dt);c.x+=(t.x-c.x)/k*st;c.y+=(t.y-c.y)/k*st;c.m.setFlipX(t.x<c.x);return false};
  if(c.phase==='walk'&&step(spot,110)){c.phase='waiting';this.pop(c.x,c.y-130,Phaser.Utils.Array.GetRandom(['¡Una de queso, porfa!','¡Una quesadilla, Susana!','Una con quesito, ¿sí?']),'#3c2a21')}
  else if(c.phase==='waiting'&&this.servedQ&&this.qs.phase==='wait'){c.phase='eat';c.t=0;c.bad=this.recipe.state==='served';if(c.bad){this.recipe.state='eating';this.eatScene(c)}}
  else if(c.phase==='eat'){c.t+=dt;if(this.servedQ)this.servedQ.setPosition(c.x+22,c.y-62);if(this.sockBit&&!this.sockOut)this.sockBit.setPosition(c.x+36,c.y-70);
   if(!c.bad){if(c.t>.8&&!c.b1){c.b1=1;this.tweens.add({targets:this.servedQ,scale:SC*.9,duration:120,yoyo:true});this.pop(c.x,c.y-130,'ñam','#3c2a21')}
    if(c.t>1.8){c.b1=0;this.servedQ?.destroy();this.servedQ=null;this.pop(c.x,c.y-130,'¡Qué rica!','#3fbf74');c.phase='leave'}}}
  else if(c.phase==='leave'&&step({x:spot.x+80,y:1200},120)){c.phase='off';c.m.setPosition(out.x,out.y);c.x=out.x;c.y=out.y;this.cust=null;this.custT=3}
  c.m.setPosition(c.x,c.y-(c.phase==='walk'||c.phase==='leave'?Math.abs(Math.sin(now*9))*3:0)).setDepth(c.y)}
 eatScene(c){const cook=this.cook,at=(t,f)=>this.time.delayedCall(t,f);
  at(0,()=>this.pop(c.x,c.y-130,'Mmm…','#3c2a21'));
  at(900,()=>{this.tweens.add({targets:this.servedQ,scale:SC*.9,duration:120,yoyo:true});this.pop(c.x,c.y-130,'ñam','#3c2a21');sfx(500,.06,.08,'square')});
  at(1800,()=>this.pop(c.x,c.y-130,'¿…?','#3c2a21'));
  at(2600,()=>{this.sockOut=true;const sb=this.sockBit;sb.setScale(.6).setAngle(0);this.tweens.add({targets:sb,x:c.x+40,y:c.y-150,duration:500});this.tweens.add({targets:c.m,angle:{from:-10,to:10},duration:80,yoyo:true,repeat:5});
   this.pop(c.x,c.y-170,'¡Guácala! ¿¡UN CALCETÍN!?','#d8433b');sfx(300,.5,.14,'sawtooth',90)});
  at(3800,()=>{c.m.setFlipX(cook.x<c.x);this.pop(c.x,c.y-130,'¡¡SUSANA!!','#d8433b')});
  at(4700,()=>{cook.look=2.5;cook.lookAt={x:c.x,y:c.y};cook.m.setFlipX(c.x<cook.x);this.pop(cook.x,cook.y-150,'¿¡Eh!? ¿Cómo llegó eso ahí?','#3c2a21');this.recipe.state='done';this.tick('recipe');
   this.tweens.add({targets:[this.servedQ,this.sockBit],alpha:0,delay:1200,duration:600,onComplete:()=>{this.servedQ?.destroy();this.sockBit?.destroy();this.servedQ=null;this.sockBit=null;this.sockOut=false;c.phase='leave'}});
   const s=this.sock;s.locked=false;s.x=s.hx;s.y=s.hy;s.m.setVisible(true).setAlpha(0);this.tweens.add({targets:s.m,alpha:1,delay:1800,duration:600})})}
 breadWalk(){const o=OX[0];this.walker={m:this.add.image(o+60,700,'baker').setOrigin(.5,.9).setScale(SC).setDepth(700),b:this.add.image(o+60,700,'canasta').setScale(SC).setDepth(701),x:o+60,y:700,path:[{x:o+600,y:760},{x:o+1100,y:700},{x:o+1600,y:700},{x:o+2060,y:700}],i:0,drop:0};
  this.say('Mmm… ¡huele a pan dulce!',6)}
 // ---------- actions ----------
 woof(i){if(!ac||muted)return;const t0=ac.currentTime,base=i?420:560;
  if(!this.noise){const b=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate),c=b.getChannelData(0);for(let k=0;k<c.length;k++)c[k]=Math.random()*2-1;this.noise=b}
  for(const[dt,k]of[[0,1],[.17,.88]]){const t=t0+dt,o=ac.createOscillator(),bp=ac.createBiquadFilter(),g=ac.createGain(),n=ac.createBufferSource(),nf=ac.createBiquadFilter(),ng=ac.createGain();
   o.type='sawtooth';o.frequency.setValueAtTime(base*k*.8,t);o.frequency.linearRampToValueAtTime(base*k*1.25,t+.025);o.frequency.exponentialRampToValueAtTime(base*k*.55,t+.13);
   bp.type='bandpass';bp.frequency.value=base*2.2;bp.Q.value=1.4;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.32,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.15);
   n.buffer=this.noise;nf.type='bandpass';nf.frequency.value=2200;nf.Q.value=.8;ng.gain.setValueAtTime(.12,t);ng.gain.exponentialRampToValueAtTime(.001,t+.07);
   o.connect(bp).connect(g).connect(ac.destination);n.connect(nf).connect(ng).connect(ac.destination);o.start(t);o.stop(t+.16);n.start(t);n.stop(t+.08)}}
 meow(){if(!ac||muted)return;const t=ac.currentTime;
  for(const[d0,f0,f1,f2,len]of[[0,700,1100,620,.42]]){const o=ac.createOscillator(),o2=ac.createOscillator(),bp=ac.createBiquadFilter(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();
   o.type='triangle';o2.type='sawtooth';for(const x of[o,o2]){x.frequency.setValueAtTime(f0,t+d0);x.frequency.exponentialRampToValueAtTime(f1,t+d0+len*.35);x.frequency.exponentialRampToValueAtTime(f2,t+d0+len)}
   l.frequency.value=7;lg.gain.value=18;l.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);
   bp.type='bandpass';bp.Q.value=3;bp.frequency.setValueAtTime(1300,t+d0);bp.frequency.linearRampToValueAtTime(2400,t+d0+len*.35);bp.frequency.linearRampToValueAtTime(1100,t+d0+len);
   const g2=ac.createGain();g2.gain.value=.25;o2.connect(g2).connect(bp);o.connect(bp);bp.connect(g).connect(ac.destination);
   g.gain.setValueAtTime(.0001,t+d0);g.gain.linearRampToValueAtTime(.35,t+d0+.06);g.gain.setValueAtTime(.3,t+d0+len*.6);g.gain.exponentialRampToValueAtTime(.001,t+d0+len);
   for(const x of[o,o2,l]){x.start(t+d0);x.stop(t+d0+len+.02)}}}
 bark(d){if(d.i)this.meow();else this.woof(0);this.pop(d.x+d.face*30,d.y-95,d.i?'¡Miau!':'¡Guau!',d.i?'#6b6e77':'#a4481f');const ring=this.add.circle(d.x+d.face*50,d.y-25,14).setStrokeStyle(5,0xfff6dd).setDepth(6000);this.tweens.add({targets:ring,scale:8,alpha:0,duration:450,onComplete:()=>ring.destroy()});
  if(this.M===2&&dist(d,{x:905+OX[2],y:420})<260){const ok=offBeat()<.12;this.pop(d.x,d.y-70,'♪',ok?'#3fbf74':'#d8433b');if(ok){this.groove++;this.grooved[d.i]++}else this.groove=Math.max(0,this.groove-2);
   if(this.groove>=8&&this.grooved.every(g=>g>=3)&&!done.march){this.tick('march');this.band.forEach(m=>m.setTint(0xfff1a8));this.pop(905+OX[2],300,'Alex y Alejandro: ¡Ándale, una marcha!','#3c2a21')}}
  if(this.M===0&&this.pc&&this.pc.phase==='leave'&&this.pc.has&&dist(d,this.pc)<190&&!this.pc.fumble){const c=this.pc,p=this.paleta;c.has.destroy();c.has=null;c.fumble=true;c.phase='fumbled';c.t=1.2;
   p.team=null;p.locked=false;p.by=null;p.x=c.x+30;p.y=c.y+10;p.m.setVisible(true).setAlpha(1).setScale(SC).setAngle(80);this.pop(c.x,c.y-130,'¡Ay, mi paleta!','#d8433b');sfx(500,.15,.1,'triangle',200)}
  if(this.M===0&&this.sale&&dist(d,this.globero)<330&&!done.float){const S=this.sale;if(S.phase==='hand'){S.phase='float';S.t=0;const b=S.globo;this.tweens.add({targets:b,y:b.y-700,x:b.x+120,angle:25,duration:3500});this.pop(S.kid.x,S.kid.y-120,'¡Mi globo!','#3c2a21');this.pop(this.globero.x,this.globero.y-150,'¡Ay, no!','#3c2a21');this.tick('float')}else if(S.phase==='walk'||S.phase==='pay')this.pop(this.globero.x,this.globero.y-150,'¿Eh?','#3c2a21')}
  if(this.M===2&&this.ab.mode==='nap'&&dist(d,this.abuelo)<230){this.ab.mode='away';this.ab.t=9;this.abuelo.m.setAngle(0);this.abuelo.rcd=4;this.say('El abuelo: "Ya, ya… voy por un cafecito."')}
  for(const n of this.npcs){if(n.map!==this.M)continue;const r=dist(n,d);if(r>340)continue;this.react(n,d,r)}}
 // How a townsperson responds to a bark or meow. Reactions have their own cooldown, so nobody can be stun-locked.
 react(n,d,r){if(n.stun>0)return;
  if(n.rcd>0){n.annoy=(n.annoy||0)+1;if(n.annoy<2)return;const p=n.pers||'annoyed';n.annoy=0;
   if(!n.human){this.pop(n.x,n.y-60,'…','#3c2a21');return}
   if(p==='patient')this.pop(n.x,n.y-140,'…','#3c2a21');
   else if(p==='grumpy'&&r<230&&n.st!=='return'){this.pop(n.x,n.y-140,'¡Fuera de aquí!','#d8433b');n.m.setFlipX(d.x<n.x);const k=r||1;d.x+=(d.x-n.x)/k*90;d.y+=(d.y-n.y)/k*50;d.stun=.35}
   else{this.pop(n.x,n.y-140,'¡Ya, ya!','#3c2a21');n.m.setFlipX(d.x<n.x)}return}
  n.rcd=n.human?4:3;n.annoy=0;
  if(r<190){n.stun=n.human?.9:1.8;this.pop(n.x,n.y-(n.human?140:70),n.human?'¡Ay!':'¡!','#d8433b');
   if(n.carry){const p=n.carry;p.by=null;n.carry=null;p.x=n.x+(n.m.flipX?-30:30);p.y=n.y+15;n.st='fetch';n.tgt=p}
   if(!n.human){const k=r||1;n.x+=(n.x-d.x)/k*90;n.y+=(n.y-d.y)/k*90}return}
  if(n.human&&!n.busy&&(n.st==='routine'||n.st==='lured')){n.look=1.6;n.lookAt={x:d.x,y:d.y};
   if(n.pers==='curious'&&n.lureDur>0){n.st='lured';n.lure={x:d.x,y:d.y};n.lureT=n.lureDur}}}
 drop(p){if(p.by?.dog){p.by.item=null;p.by=null;p.y+=6}sfx(200,.08,.08,'sine');if(p.kind==='flour')this.flourCloud(p.x,p.y)}
 flourCloud(x,y){const c=this.add.ellipse(x,y,200,110,0xffffff,.75).setDepth(2000);this.clouds.push({x,y,t:6,m:c})}
 stash(p){if(p.by?.dog)p.by.item=null;p.by=null;const z=this.stashes.find(z=>dist(p,z)<80);p.stashed=z;const k=this.props.filter(q=>q.stashed===z).length-1;p.x=z.x-36+(k%5)*18;p.y=z.y-Math.floor(k/5)*8;p.m.setScale(.8*SC);sfx(660,.12,.1,'triangle');sfx(990,.3,.06,'sine');
  if(p.kind==='concha'){const n=this.concN();if(n>=3)this.tick('conchas');else this.say(`¡Una concha! ${n}/3 in your plato.`)}this.list()}
 snatch(n,p,h){h.item=null;p.by=n;n.carry=p;n.st='return';n.tgt=null;const k=dist(h,n)||1;h.x+=(h.x-n.x)/k*70;h.y+=(h.y-n.y)/k*70;h.stun=.8;
  if(n.human){this.pop(h.x,h.y-60,'¡PAF!');const m=this.add.image(h.x,h.y-40,'chancla').setDepth(7500);this.tweens.add({targets:m,angle:-120,alpha:0,duration:350,onComplete:()=>m.destroy()})}sfx(180,.25,.14,'sawtooth',90);this.cameras.main.shake(150,.006);
  this.say(`${n.name}: "${Phaser.Utils.Array.GetRandom(['¡Dame eso!','¡Animales traviesos!','Mine. Gracias.','¡Ni lo sueñen!','Nope. ¡Fuera!'])}"`)}
 chancla(n,d){n.chanclaCd=n.cdBase||4;const tx=d.x+d.vx*.25,ty=d.y+d.vy*.25,m=this.add.image(n.x,n.y-70,'chancla').setDepth(7500);sfx(500,.2,.06,'triangle',300);
  this.tweens.add({targets:m,x:tx,y:ty-20,angle:720,duration:500,onComplete:()=>{const hit=this.dogs.find(e=>Math.hypot(e.x-tx,e.y-ty)<45);if(hit){hit.stun=.9;this.knock(hit);this.pop(hit.x,hit.y-60,'¡CHANCLAZO!');sfx(140,.2,.18,'square',70);this.cameras.main.shake(160,.006)}this.tweens.add({targets:m,alpha:0,duration:400,onComplete:()=>m.destroy()})}})}
 calm(n,lost){n.st='routine';n.tgt=null;n.lost=0;if(lost)n.huh=1.5}
 // ---------- frame ----------
 update(t,ms){padStart();music(this.npcs?.some(n=>n.st==='fetch'&&n.map===this.M)||(!!done.march&&this.M===2));if(state!=='play'||this.leaving)return;const dt=Math.min(.05,ms/1000),now=t/1000,M=this.M,o=OX[M];this.sayT-=dt;$('say').style.opacity=this.sayT>0?1:0;
  for(const d of this.dogs){const c=input(d.i);d.ox=d.x;d.oy=d.y;d.stun-=dt;d.barkCd-=dt;d.swim=M===2&&d.x>400+o&&d.x<900+o&&d.y>660&&d.y<950;
   const sp=(c.run?340:220)*(d.item?.78:1)*(d.swim?.6:1);if(d.stun<=0){d.x=clamp(d.x+c.x*sp*dt,o+40,o+MW-40);d.y=clamp(d.y+c.y*sp*dt,110,MH-20)}d.vx=d.stun>0?0:c.x*sp;d.vy=d.stun>0?0:c.y*sp;
   if(c.x)d.face=Math.sign(c.x);d.moving=!!(c.x||c.y)&&d.stun<=0;d.still=d.moving?0:(d.still||0)+dt;d.press=c.grab&&!d.was;d.act=c.grab;d.was=c.grab;
   if(c.bark&&!d.barkWas){if(d.item){this.pop(d.x+d.face*40,d.y-50,'mmf','#3c2a21');sfx(d.i?180:230,.12,.08,'triangle',150)}else this.bark(d)}d.barkWas=c.bark;
   d.hidden=this.bushes.some(h=>h.map===M&&dist(d,h)<70)}
  // Action: drop what you carry, or pick up the nearest thing
  for(const d of this.dogs){if(!d.press)continue;if(d.item){this.drop(d.item);d.press=false;continue}
   const p=this.props.filter(p=>p.map===M&&this.free(p)&&dist(d,p)<75).sort((x,y)=>dist(d,x)-dist(d,y))[0];if(!p)continue;d.press=false;
   if(p.caged){this.pop(p.x,p.y-40,'tink','#7fcbe8');sfx(1400,.05,.05,'sine');continue}
   if(p.stashed){p.stashed=false;p.m.setScale(SC);p.restash=1;this.list()}
   if(p.kind==='flour'&&p.onShelf){p.onShelf=false;this.tweens.add({targets:p,y:p.y+60,duration:280});this.time.delayedCall(290,()=>this.flourCloud(p.x,p.y));sfx(160,.3,.12,'triangle',80);continue}
   if(p.kind==='tortuga'){d.stun=.35;this.pop(p.x,p.y-40,'¡Ay! ¡Muerde!','#3c2a21');sfx(500,.08,.1,'square');continue}p.by=d;d.item=p;sfx(330,.08,.1,'sine')}
  for(const p of this.props){if(p.map!==M)continue;if(p.by?.dog){p.x=p.by.x+p.by.face*50;p.y=p.by.y}else if(p.by){p.x=p.by.x+(p.by.m.flipX?-24:24);p.y=p.by.y}
   if(!p.stashed&&p.kind==='concha'&&(!p.by||p.by.dog)&&this.stashes.some(z=>dist(p,z)<80)&&!(p.by?.dog&&p.restash&&dist(p.by,p)<200&&(p.restash-=dt)>0))this.stash(p);
   if(!p.locked)p.m.setPosition(p.x,p.y-(p.by?.dog?18:p.by?48:4)).setDepth(p.stashed?p.stashed.y+30:p.y+2)}
  // townspeople
  for(const n of this.npcs){if(n.map!==M)continue;n.rcd=(n.rcd||0)-dt;if(n.rcd<=0)n.annoy=0;n.immune-=dt;n.tripCd-=dt;n.huh-=dt;n.lureT-=dt;n.chanclaCd-=dt;n.search-=dt;
   if(n.stun>0){n.stun-=dt;n.m.setAngle(n.tripped?(n.m.flipX?-85:85):Math.sin(now*30)*10);if(n.stun<=0){n.tripped=false;n.m.setAngle(0)}n.m.setPosition(n.x,n.y).setDepth(n.y);n.mark.setText(n.tripped?'@_@':'?!').setFontSize(26).setPosition(n.x,n.y-(n.human?132:70)*SC);continue}
   n.m.setAngle(0).setAlpha(1);n.note='';
   if(n===this.chucho&&n.angry>0){n.angry-=dt;const d=n.at;this.walkTo(n,d,280,dt);n.m.setAngle(Math.sin(now*14)*7);
    if(dist(n,this.fountain)<75){n.angry=0;n.stun=3;n.tripped=true;this.pop(this.fountain.x,this.fountain.y-90,'¡SPLASH!','#4a8fd0');this.pop(n.x,n.y-140,'¡Ay, mis zapatos!','#3c2a21');sfx(300,.5,.12,'sawtooth',80);this.tick('chucho')}
    else if(dist(n,d)<42){n.angry=0;d.stun=.8;this.knock(d);this.pop(d.x,d.y-60,'¡PAF!');sfx(180,.25,.14,'sawtooth',90)}
    n.m.setPosition(n.x,n.y).setDepth(n.y);n.mark.setText('!').setFontSize(28).setPosition(n.x,n.y-132*SC);continue}
   if(n.check&&n.st==='routine'&&!n.busy&&(n.checkT-=dt)<=0){n.checkT=n.check;const p=this.props.find(p=>p.map===M&&p.team===n.team&&p.pri>=2&&this.misplaced(p)&&!this.sees(n,p));if(p){n.alert=p;n.search=3+p.pri*1.5;n.huh=1.2;this.pop(n.x,n.y-150,'¿Y mi '+({concha:'concha',quesadilla:'quesadilla',tortuga:'tortuga'}[p.kind]||'cosa')+'?','#3c2a21')}}
   if(n.st==='lured'){if(n.lureT<=0)n.st='routine';else{n.busy=false;this.walkTo(n,n.lure,120,dt)}}
   if(n.st==='routine'){if(n.look>0){n.look-=dt;n.busy=true;n.m.setFlipX(n.lookAt.x<n.x);n.note='¿?';if(n.look<=0)n.busy=false}else n.routine(n,dt,now)}
   if(n.st==='routine'||n.st==='lured'){const p=this.props.find(p=>p.map===M&&p.team&&p.team===n.team&&this.misplaced(p)&&(this.sees(n,p)||n.alert===p));
    if(p&&(!p.by||this.dogHeld(p))){n.st='fetch';n.tgt=p;n.lost=0;n.alert=null;n.busy=false;n.react=.8;n.chanclaCd=Math.max(n.chanclaCd,2.2);if(n.human)sfx(700,.15,.07,'square',900)}
    if(n===this.chucho&&(this.snitchT=(this.snitchT||0)-dt)<=0){const p=this.props.find(p=>p.map===M&&p.by?.dog&&!p.by.hidden&&p.team&&dist(n,p)<n.sight),w=p&&this.npcs.find(w=>w.map===M&&w.human&&w.team===p.team&&w.st!=='fetch'&&w.st!=='return');if(w){w.alert=p;w.search=4;this.snitchT=8;this.say(`El vecino: "¡Oye, ${w.name}! ¡Se están llevando tus cosas!"`)}}}
   if(n.st==='fetch'){const p=n.tgt;
    if(!p||!this.misplaced(p)||(p.by&&!this.dogHeld(p)))this.calm(n);
    else if(n.react>0){n.react-=dt;n.m.setPosition(n.x,n.y-6).setDepth(n.y);n.mark.setText('!').setFontSize(34).setPosition(n.x,n.y-132*SC);continue}
    else{const knows=this.sees(n,p)||(n.search>0&&!(p.by?.dog&&p.by.hidden));n.lost=knows?0:n.lost+dt;
     if(n.lost>1.5+p.pri*1.2)this.calm(n,true);
     else{const hs=p.by?.dog?[p.by]:[],near=hs.length?hs[0]:p;if(knows)n.seen={x:near.x,y:near.y};const goal=knows?near:(n.seen||near);this.walkTo(n,goal,(n.human?285:300)+8*p.pri,dt);
      if(MODE!=='easy'&&n.human&&hs.length&&n.chanclaCd<=0&&p.pri>=2){const dd=dist(n,goal);if(knows&&dd>90&&dd<270)this.chancla(n,goal)}
      const h=knows&&hs.find(h=>dist(n,h)<42);if(h)this.snatch(n,p,h);else if(!hs.length&&dist(n,p)<30){p.by=n;n.carry=p;n.st='return';n.tgt=null}
      if(n.human&&n.tripCd<=0&&n.st==='fetch'){const q=this.props.find(q=>q.map===M&&this.free(q)&&q!==p&&dist(n,q)<26&&dist(q,{x:q.hx,y:q.hy})>45);if(q){n.stun=2.4;n.tripped=true;n.tripCd=5;sfx(150,.4,.14,'sawtooth',60);this.pop(n.x,n.y-140,'¡Ay, ay, ay!','#3c2a21')}}}}}
   else if(n.st==='return'){const p=n.carry;if(!p)n.st='routine';else if(this.walkTo(n,{x:p.hx,y:p.hy},n.human?120:150,dt)){p.by=null;n.carry=null;p.x=p.hx;p.y=p.hy;if(p.kind==='flour')p.onShelf=true;n.st='routine'}}
   n.m.setPosition(n.x,n.y).setDepth(n.y);
   n.mark.setText(n.st==='fetch'?'!':n.huh>0?'?':n.st==='lured'?'?':n.note).setFontSize(n.st==='fetch'||n.huh>0||n.st==='lured'?28:15).setPosition(n.x,n.y-(n.human?132:70)*SC)}
  this['upd'+M](dt,now,o);
  // exits: forward once 3 tasks are done here, and always back to the previous place
  this.grace=(this.grace||0)-dt;const bk=BACK[M];
  if(bk&&this.grace<=0&&!this.leaving&&this.dogs.some(d=>Math.hypot(d.x-(o+bk.x),d.y-bk.y)<110)){this.leaving=true;this.cameras.main.fadeOut(500);const back=EXIT[M-1];this.time.delayedCall(550,()=>{this.leaving=false;this.enter(M-1,{x:back.x-170,y:back.y})})}
  const ex=EXIT[M],open=LISTS[M].tasks.filter(k=>done[k]).length>=NEED;if(ex){this.exits[M]&&this.exits[M].setVisible(open).setScale(open?1+Math.sin(now*4)*.05:1);
   if(open&&this.grace<=0&&!this.leaving&&this.dogs.some(d=>Math.hypot(d.x-(o+ex.x),d.y-ex.y)<110)){this.leaving=true;this.cameras.main.fadeOut(500);this.time.delayedCall(550,()=>{this.leaving=false;this.enter(M+1)})}}
  this.tether();this.wallClip();
  for(const d of this.dogs)d.m.setPosition(d.x,d.y-(d.moving?Math.abs(Math.sin(now*16))*5:0)).setFlipX(d.face<0).setDepth(d.y).setAlpha(d.hidden?.55:1).setAngle(d.stun>0?Math.sin(now*40)*12:0).setTint(d.stun>0?0xffb0b0:d.swim?0xa8d8ff:0xffffff);
  const[a,b]=this.dogs,cam=this.cameras.main,sw=this.scale.width,sh=this.scale.height,fit=Math.max(sw/MW,sh/MH,Math.min(sw/(SEPX+560),sh/(SEPY+390))),z=Math.max(fit,Math.min(1.45,sw/(Math.abs(a.x-b.x)+560),sh/(Math.abs(a.y-b.y)+390)));
  cam.setZoom(cam.zoom+(z-cam.zoom)*.08);const m=cam.midPoint;cam.centerOn(m.x+((a.x+b.x)/2-m.x)*.12,m.y+((a.y+b.y)/2-m.y)*.12);
  }
 tether(){const[a,b]=this.dogs,over=(x1,y1,x2,y2)=>Math.max(Math.abs(x1-x2)/SEPX,Math.abs(y1-y2)/SEPY);
  for(const d of this.dogs){const e=d===a?b:a,now=over(d.x,d.y,e.x,e.y),before=over(d.ox,d.oy,e.x,e.y);
   if(now>1&&now>before&&d.stun<=0){if(over(d.ox,d.y,e.x,e.y)<=Math.max(1,before))d.x=d.ox;else if(over(d.x,d.oy,e.x,e.y)<=Math.max(1,before))d.y=d.oy;else{d.x=d.ox;d.y=d.oy}}}
  const k=over(a.x,a.y,b.x,b.y);this.tetherG=this.tetherG||this.add.graphics().setDepth(5500);this.tetherG.clear();
  if(k>.85){const n=14;this.tetherG.fillStyle(0xfff6dd,Math.min(.8,(k-.85)*5));for(let i=1;i<n;i++)this.tetherG.fillCircle(a.x+(b.x-a.x)*i/n,a.y-20+(b.y-a.y)*i/n,3)}}
 wallClip(){const W=(this.obsts||{})[this.M];if(!W)return;for(const d of this.dogs){const bad=(x,y)=>W.some(b=>b.wall&&x>b.x-12&&x<b.x+b.w+12&&y>b.y-6&&y<b.y+b.h+30);
  if(bad(d.x,d.y)){if(!bad(d.ox,d.y))d.x=d.ox;else if(!bad(d.x,d.oy))d.y=d.oy;else{d.x=d.ox;d.y=d.oy}}}}
 vickyRoutine(n,dt,now){const P=this.pal,o=OX[0],at={x:1580+o,y:965},freezer={x:1545+o,y:960},ledge={x:1470+o,y:960},cash={x:1650+o,y:965},c=this.pc;n.busy=false;n.note='';
  if(P.phase==='idle'){this.walkTo(n,at,80,dt);n.note='¡Paletas, paletas!';if(c&&c.phase==='wait'){P.phase='freezer';P.t=1.6}}
  else if(P.phase==='freezer'){if(this.walkTo(n,freezer,90,dt)){n.note='a ver… de fresa';this.freezerLid.setAngle(-35);n.m.setY(n.y+Math.sin(now*12)*2);if((P.t-=dt)<=0){this.freezerLid.setAngle(0);P.phase='place'}}}
  else if(P.phase==='place'){if(this.walkTo(n,ledge,90,dt)){const p=this.props.find(q=>q.kind==='paleta'&&q.locked&&q.map===0)||this.prop('paleta',0,1430,930,'paleta',{pri:2,food:true});p.team='paleta';p.locked=false;p.x=p.hx;p.y=p.hy;p.by=null;p.m.setVisible(true).setAlpha(1).setScale(SC).setAngle(0);this.paleta=p;this.pop(n.x,n.y-140,'¡Aquí está!','#3c2a21');P.phase='cash';P.t=2.8}}
  else if(P.phase==='cash'){if(this.walkTo(n,cash,90,dt)){n.busy=true;n.m.setFlipX(false);n.note='guardando el cambio…';this.drawer.setY(951+Math.min(10,(2.8-P.t)*20));if(Math.random()<dt*4)sfx(1300,.04,.04,'sine');if((P.t-=dt)<=0){this.drawer.setY(951);P.phase='hand'}}}
  else if(P.phase==='hand'){if(c)c.phase='collect';P.phase='idle'}}
 palCust(dt,now){const o=OX[0],spot={x:1390+o,y:1010},out={x:1500+o,y:1450};let c=this.pc;
  if(!c&&(this.pcT-=dt)<=0){c=this.pc=this.pcusts[this.pcN++%2];c.x=out.x;c.y=out.y;c.phase='walk'}if(!c)return;
  const step=(t,sp)=>{const k=Math.hypot(t.x-c.x,t.y-c.y);if(k<4)return true;const st=Math.min(k,sp*dt);c.x+=(t.x-c.x)/k*st;c.y+=(t.y-c.y)/k*st;c.m.setFlipX(t.x<c.x);return false};
  if(c.phase==='walk'&&step(spot,110)){c.phase='wait';c.m.setFlipX(false)}
  if(c.phase==='wait')c.b.setVisible(true).setPosition(c.x+34,c.y-(c.m.texture.key==='kid'?110:150)+Math.sin(now*3)*4);else c.b.setVisible(false);
  if(c.phase==='collect'){const p=this.paleta;if(p&&!p.by&&!p.locked&&dist(p,{x:p.hx,y:p.hy})<12){p.locked=true;p.m.setVisible(false);c.has=this.add.image(c.x,c.y,'paleta').setScale(SC).setDepth(c.y+1);this.pop(c.x,c.y-130,'¡Gracias!','#3fbf74')}else this.pop(c.x,c.y-130,'¿Y mi paleta?','#3c2a21');c.phase='leave'}
  if(c.phase==='fumbled'){c.t-=dt;const p=this.paleta;if(p.by?.dog){this.pop(c.x,c.y-130,'¡Oye!','#d8433b');c.phase='leave';c.fumble=false}
   else if(c.t<=0&&step(p,90)){p.locked=true;p.m.setVisible(false).setAngle(0);p.team='paleta';c.has=this.add.image(c.x,c.y,'paleta').setScale(SC).setDepth(c.y+1);c.phase='leave';c.fumble=false}}
  if(c.phase==='leave'){if(c.has)c.has.setPosition(c.x+18,c.y-50);if(step({x:1300+o,y:1450},110)){c.has?.destroy();c.has=null;c.phase='off';this.pc=null;this.pcT=4}}
  c.m.setPosition(c.x,c.y-(c.phase==='walk'||c.phase==='leave'?Math.abs(Math.sin(now*9))*3:0)).setDepth(c.y)}
 // ---------- La Plaza ----------
 upd0(dt,now,o){
  // a new recipe: sneak something odd into the open quesadilla, then let Susana serve it
  const R=this.recipe,cook=this.cook,onTable=p=>p.x>1225+o&&p.x<1575+o&&p.y>370&&p.y<545;this.custUpdate(dt,now);
  if(R.state==='open'||R.state==='done'){const w=this.props.find(p=>p.map===0&&p.weird&&!p.by&&!p.locked&&onTable(p));
   if(w){if(this.qs.tortilla&&R.state==='open'&&!(cook.st==='routine'&&!cook.busy&&cook.stun<=0&&dist(cook,this.openQ)<260)){w.locked=true;w.m.setVisible(false);R.state='loaded';sfx(400,.1,.08,'triangle');this.sockIn=this.add.image(this.openQ.x+10,this.openQ.y-8,'calcetin').setScale(.45).setAngle(70).setDepth(481)}
    else if(cook.st==='routine'&&cook.stun<=0){w.by=cook;cook.carry=w;cook.st='return';cook.tgt=null;this.pop(cook.x,cook.y-140,'¡Eso no va ahí! A su lugar…','#3c2a21')}}}
  const wk=this.walker;if(wk&&wk.i<wk.path.length){const w=wk.path[wk.i],k=Math.hypot(w.x-wk.x,w.y-wk.y),st=Math.min(k,110*dt);wk.x+=(w.x-wk.x)/(k||1)*st;wk.y+=(w.y-wk.y)/(k||1)*st;if(k<4)wk.i++;
   wk.m.setPosition(wk.x,wk.y-Math.abs(Math.sin(now*8))*4).setFlipX(w.x<wk.x);wk.b.setPosition(wk.x+(w.x<wk.x?-26:26),wk.y-50);
   if((wk.drop+=st)>55){wk.drop=0;const sc=this.add.image(wk.x,wk.y-30,'scent').setDepth(650).setAlpha(0);this.tweens.add({targets:sc,alpha:.9,delay:600,duration:500,onComplete:()=>this.tweens.add({targets:sc,y:sc.y-14,alpha:.45,scale:1.15,duration:900+Math.random()*500,yoyo:true,repeat:-1,ease:'Sine.inOut'})})}}
  // paleta customers come and go; Vicky serves each one the same way
  this.palCust(dt,now);
  this.bubble.setY(470+Math.sin(now*2)*6).setVisible(!done.delivery);
  const pl=this.paleta;if(pl&&!done.delivery&&pl.by?.dog&&dist(pl.by,this.kidB)<90){const d=pl.by;d.item=null;pl.by=null;pl.locked=true;pl.m.setVisible(false);this.kidB.setTint(0xfff1a8);this.tweens.add({targets:this.kidB,y:this.kidB.y-30,duration:180,yoyo:true,repeat:3});this.pop(this.kidB.x,this.kidB.y-110,'¡¡UNA PALETA!! ¡Gracias!','#3fbf74');sfx(880,.15,.1,'triangle');sfx(1175,.3,.08,'sine');this.tick('delivery')}
  // El globero gets hungry: a quesadilla left near him becomes his lunch
  const S=this.sale,gl=this.globero,stand={x:990+o,y:860},atCart=gl.st==='routine'&&gl.stun<=0&&dist(gl,{x:900+o,y:850})<25;if(atCart||S.phase==='wait'||S.phase==='leave'||S.phase==='leave2'||S.phase==='float')S.t-=dt;
  if(S.phase==='wait'&&S.t<=0&&gl.st==='routine'&&gl.stun<=0){S.kid=this.saleKids[S.n++%2];S.kid.setPosition(o+2050,900).setDepth(900);S.phase='walk'}
  if(S.phase==='walk'){const k=S.kid,d=Math.hypot(stand.x-k.x,stand.y-k.y);if(d>4){const s=Math.min(d,140*dt);k.x+=(stand.x-k.x)/d*s;k.y+=(stand.y-k.y)/d*s;k.setFlipX(stand.x<k.x).setDepth(k.y)}else{S.phase='pay';S.t=1.6;this.pop(k.x,k.y-90,'¡Uno rojo, porfa!','#3c2a21')}}
  else if(S.phase==='hand'&&!atCart){S.globo?.destroy();S.globo=null;S.phase='pay';S.t=1}
  else if(S.phase==='pay'&&S.t<=0&&atCart){S.phase='hand';S.t=.75;S.globo=this.add.image((gl.x+S.kid.x)/2,gl.y-70,'globo0').setScale(SC*1.6).setDepth(gl.y+5);gl.note='¡Aquí tienes!'}
  else if(S.phase==='hand'&&S.t<=0){S.phase='leave';S.t=4}
  else if(S.phase==='leave'){const k=S.kid;k.x+=150*dt;k.setFlipX(false);S.globo.setPosition(k.x+10,k.y-80);if(S.t<=0){S.globo.destroy();S.globo=null;k.setPosition(o+2050,900);S.phase='wait';S.t=7}}
  else if(S.phase==='float'&&(S.t+=dt)>3.6){S.globo?.destroy();S.globo=null;S.phase='leave2'}
  else if(S.phase==='leave2'){const k=S.kid;k.x+=150*dt;if(k.x>o+2050){S.phase='wait';S.t=7}}
}
 // ---------- Panaticos ----------
 upd1(dt,now,o){this.bakeryCust(dt,now);this.barbaCust(dt,now);
  const cn=this.coin;if(cn&&!cn.locked&&!cn.by&&dist(cn,this.tray)<80){cn.locked=true;cn.m.setVisible(false);const im=this.add.image(this.tray.x,this.tray.y-4,'moneda').setScale(SC).setDepth(670);this.trayCoins.push(im);sfx(1300,.06,.06,'sine');this.bq.push('animal')}
  // flour sacks fall and leave a cloud; Don Francisco can't walk through flour without sneezing
  for(const c of this.clouds){c.t-=dt;c.m.setAlpha(Math.max(0,c.t/6)*.75);if(c.t>0&&!done.sneeze&&this.baker.stun<=0&&Math.abs(this.baker.x-c.x)<100&&Math.abs(this.baker.y-c.y)<60){const b=this.baker;b.stun=3;b.immune=0;for(let k=0;k<3;k++)this.time.delayedCall(k*700,()=>{this.pop(b.x,b.y-140,'¡ACHÚ!','#3c2a21');sfx(400,.15,.12,'sawtooth',150)});this.tick('sneeze')}}
  this.clouds=this.clouds.filter(c=>{if(c.t<=0){c.m.destroy();return false}return true});
  // coatís follow any food and eat it if they catch it
  for(const c of this.coatis){if(c.stun>0)continue;const f=this.props.filter(q=>q.map===1&&q.food&&!q.locked&&!q.stashed&&q.m.visible&&!(q.by&&!q.by.dog)&&!(q.by?.dog&&q.by.hidden)&&dist(q,c)<230).sort((a,b)=>dist(a,c)-dist(b,c))[0];
   if(f){c.following=true;this.walkTo(c,f,MODE==='easy'?170:205,dt);if(dist(c,f)<30){if(f.by?.dog){f.by.item=null;f.by.stun=.4}f.by=null;f.locked=true;f.m.setVisible(false);this.pop(c.x,c.y-50,'¡ñam!','#8a5a3a');sfx(500,.08,.08,'square')}}else c.following=false}
  if(!done.coatis&&this.coatis.filter(c=>c.x>260+o&&c.x<1740+o&&c.y>300&&c.y<1060).length>=2){this.baker.stun=3;this.pop(this.baker.x,this.baker.y-150,'¡Coatís en la panadería!','#d8433b');sfx(700,.4,.1,'sawtooth',300);this.tick('coatis')}}
 // ---------- La Casita ----------
 upd2(dt,now,o){const ob=offBeat();this.band.forEach(m=>m.setY(420-(ob<.08?5:0)));
  const nz=this.nozzle,sp={x:690+o,y:300};this.hoseG.clear().lineStyle(5,0x3fbf74).lineBetween(sp.x,sp.y+10,nz.x,nz.y);
  if(nz.by?.dog&&dist(nz,sp)>720){this.knock(nz.by);this.pop(nz.x,nz.y-40,'¡boing!','#3c2a21')}
  for(const d of this.dogs)if(d.press&&!d.item&&dist(d,sp)<55){d.press=false;this.water=3;sfx(600,.4,.05,'sawtooth',200)}
  if(this.water>0){this.water-=dt;const dx=nz.by?.dog?nz.by.face:1;this.fx2=this.fx2||this.add.particles(0,0,'spark',{speed:{min:120,max:220},angle:{min:-20,max:20},scale:{start:.6,end:0},tint:0x7fcbe8,lifespan:500,emitting:false}).setDepth(7000);this.fx2.emitParticleAt(nz.x+dx*20,nz.y-10,3);
   if(!done.hose&&dist(nz,{x:300+o,y:420})<120){this.fire.stop();this.beto.stun=2;this.pop(300+o,330,'¡Mi asador!','#3c2a21');sfx(200,.8,.1,'sawtooth',60);this.tick('hose')}}
  if(!done.splash){const pr=this.prima;if(pr.wet<=0&&pr.stun<=0&&this.dogs.every(d=>d.x>400+o&&d.x<550+o&&d.y>660&&d.y<950)){pr.wet=9;pr.stun=1.2;pr.m.setAngle(0);this.pop(475+o,660,'¡SPLASH!','#4a8fd0');this.pop(pr.x,pr.y-130,'¡Ay, está helada!','#3c2a21');sfx(300,.5,.12,'sawtooth',80);this.tick('splash')}}
  if(!done.hammock){const ok=this.ab.mode==='away'&&this.dogs.every(d=>dist(d,{x:1520+o,y:585})<75);this.siesta=ok?this.siesta+dt:0;if(ok&&Math.random()<dt*2)this.pop(1520+o,530,'z','#3c2a21');if(this.siesta>3)this.tick('hammock')}}
 // ---------- La Estación de Tortugas ----------
 upd3(dt,now,o){
  for(const t of this.props){if(t.map!==3||t.kind!=='tortuga'||t.locked||t.by)continue;
   const l=this.props.filter(q=>q.map===3&&q.kind==='lechuga'&&!q.locked&&q.m.visible&&!(q.by&&!q.by.dog)&&dist(q,t)<210).sort((a,b)=>dist(a,t)-dist(b,t))[0];
   if(l){if(dist(t,l)>28){this.walkTo(t,l,55,dt);t.m.setAngle(Math.sin(now*10)*6)}else if(!l.by){l.eat=(l.eat||0)+dt;if(Math.random()<dt*3)this.pop(l.x,l.y-30,'crunch','#3fbf74');if(l.eat>3.5){l.locked=true;l.m.setVisible(false)}}}
   if(dist(t,this.pond)<150){t.locked=true;t.n=this.props.filter(q=>q.locked&&q.kind==='tortuga').length;this.tweens.add({targets:t.m,x:this.pond.x+(t.n-1)*60-40,y:this.pond.y,duration:800});sfx(880,.3,.08,'sine',1320);this.pop(this.pond.x,this.pond.y-120,'¡Splash!','#4a8fd0');this.tick('tortuga')}}
  const on=now%7>5.2;this.beam.setFillStyle(0x7dff8a,on?.28:0);
  if(on)for(const p of this.props)if(p.map===3&&!p.by&&!p.locked&&!p.stashed&&p.m.visible&&p.kind!=='tortuga'&&Math.abs(p.x-(1000+o))<75&&Math.abs(p.y-370)<55){p.locked=true;this.tweens.add({targets:p.m,y:70,scale:.2,alpha:0,duration:900});this.pop(1000+o,330,'¡Abducido!','#3fbf74');sfx(400,1,.08,'sine',1400);this.tick('ufo')}
  if((this.flashT-=dt)<=0){this.flashT=6;const fl=this.add.rectangle(1500+o,470,260,200,0xffffff,.8).setDepth(7000);this.tweens.add({targets:fl,alpha:0,duration:300,onComplete:()=>fl.destroy()});sfx(1800,.05,.05,'square');
   if(this.dogs.some(d=>d.item?.kind==='antenas'&&dist(d,{x:1500+o,y:520})<90)){this.pop(1500+o,330,'Syd: 📸 ¡Un extraterrestre!','#3fbf74');this.tick('photo')}}}
}

// the ending
function showEnd(){state='end';$('hud')&&($('hud').style.display='none');$('list').style.display='none';$('say').style.opacity=0;
 try{$('endDory').src=G.textures.getBase64('dog0');$('endFelix').src=G.textures.getBase64('dog1')}catch(e){}
 $('end').hidden=false;$('end').scrollTop=0;if(ac&&!muted)[67,71,74,79,74,79,83].forEach((m,i)=>tone(440*2**((m-69)/12),ac.currentTime+i*.18,.5,.08,'triangle'))}
$('again2').onclick=()=>{$('end').hidden=true;state='over';$('go').onclick()};
let endWas=true;
function slots(){const l=pads();[0,1].forEach(i=>{const e=$('slot'+i),on=!!l[i];e.classList.toggle('on',on);e.querySelector('i').textContent=on?'Controller ✓':'Press any button'})}
addEventListener('gamepadconnected',slots);addEventListener('gamepaddisconnected',slots);
function setMode(m){MODE=m;try{localStorage.setItem('tt-mode',m)}catch(e){}document.querySelectorAll('#diff button').forEach(b=>b.classList.toggle('on',b.dataset.d===m))}
document.querySelectorAll('#diff button').forEach(b=>b.onclick=()=>setMode(b.dataset.d));setMode(MODE);
// menu navigation with a controller: up/down picks a row, left/right changes it, A confirms
let mf=1,mb=0,prevNav={};
function menuNav(){const l=pads(),any=n=>l.some(p=>p.buttons[n]?.pressed),ax=l.reduce((a,p)=>Math.abs(p.axes[0])>.6?p.axes[0]:a,0),ay=l.reduce((a,p)=>Math.abs(p.axes[1])>.6?p.axes[1]:a,0);
 const cur={u:any(12)||ay<0,d:any(13)||ay>0,l:any(14)||ax<0,r:any(15)||ax>0,a:any(0)},was=prevNav,e=k=>cur[k]&&!was[k];prevNav=cur;
 const btns=[$('go'),$('again')].filter(b=>!b.hidden);if(mb>=btns.length)mb=0;
 if(state!=='play'&&l.length){if(e('u'))mf=0;if(e('d'))mf=1;
  if(mf===0&&(e('l')||e('r')))setMode(MODE==='easy'?'normal':'easy');
  if(mf===1&&(e('l')||e('r'))&&btns.length>1)mb=1-mb;
  if(e('a')){if(mf===0)mf=1;else{const b=btns[mb];mf=1;mb=0;b.click()}}}
 const show=state!=='play'&&l.length>0;document.querySelectorAll('#diff button').forEach(b=>b.classList.toggle('focus',show&&mf===0&&b.dataset.d===MODE));btns.forEach((b,i)=>b.classList.toggle('focus',show&&mf===1&&i===mb))}
// secret level select: press both sticks in (L3+R3), or the ` key
let lvSel=0,lvWas=false,lvPrev={};
function drawLevels(){$('lvlist').innerHTML=LISTS.map((L,i)=>`<button data-i="${i}" class="${i===lvSel?'focus':''}">${i+1}. ${L.name}${L.tasks.filter(k=>done[k]).length>=NEED?' ✓':''}</button>`).join('');document.querySelectorAll('#lvlist button').forEach(b=>b.onclick=()=>goLevel(+b.dataset.i))}
function openLevels(){if(state!=='play'||!G)return;state='secret';lvSel=G.M;drawLevels();$('levels').hidden=false}
function closeLevels(){$('levels').hidden=true;state='play'}
function goLevel(i){closeLevels();for(const d of G.dogs)if(d.item){d.item.by=null;d.item=null}G.leaving=false;G.enter(i)}
addEventListener('keydown',e=>{if(e.code==='Backquote'){state==='secret'?closeLevels():openLevels();return}if(state!=='secret')return;e.preventDefault();
 if(e.code==='ArrowUp'||e.code==='KeyW'){lvSel=(lvSel+3)%4;drawLevels()}if(e.code==='ArrowDown'||e.code==='KeyS'){lvSel=(lvSel+1)%4;drawLevels()}if(e.code==='Enter'||e.code==='Space')goLevel(lvSel);if(e.code==='Escape')closeLevels()},true);
function padStart(){const l0=pads(),both=l0.some(p=>p.buttons[10]?.pressed&&p.buttons[11]?.pressed);if(both&&!lvWas){state==='secret'?closeLevels():openLevels()}lvWas=both;
 if(state==='secret'){const any=n=>l0.some(p=>p.buttons[n]?.pressed),ay=l0.reduce((a,p)=>Math.abs(p.axes[1])>.6?p.axes[1]:a,0),cur={u:any(12)||ay<0,d:any(13)||ay>0,a:any(0),b:any(1)},was=lvPrev,e=k=>cur[k]&&!was[k];lvPrev=cur;
  if(e('u')){lvSel=(lvSel+3)%4;drawLevels()}if(e('d')){lvSel=(lvSel+1)%4;drawLevels()}if(e('a'))goLevel(lvSel);if(e('b'))closeLevels();return}lvPrev={u:1,d:1,a:1,b:1};
 if(state==='end'){const pr=pads().some(p=>p.buttons[0]?.pressed||p.buttons[9]?.pressed);if(pr&&!endWas)$('again2').click();endWas=pr;return}endWas=true;menuNav();slots();if(state==='pause'&&pads().some(p=>p.buttons[8]?.pressed))restart();const l=pads(),s=l.some(p=>p.buttons[9]?.pressed);if(s&&!wasStart){if(state==='play')menu('Paused','The town catches its breath.','Resume');else $('go').onclick()}wasStart=s}
if(window.Phaser)new Phaser.Game({type:Phaser.AUTO,parent:'game',scale:{mode:Phaser.Scale.RESIZE,width:'100%',height:'100%'},scene:Town,audio:{noAudio:true},banner:false});
else $('msg').textContent='The game engine did not load. Reload to try again.';
