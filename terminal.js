(()=>{
 const q=id=>document.getElementById(id);
 document.querySelectorAll('.realCode').forEach(button=>button.addEventListener('click',()=>q('barcodeDialog').showModal()));q('barcodeClose').addEventListener('click',()=>q('barcodeDialog').close());
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const motion=q('motionToggle'); motion.checked=!reduce.matches;
 const isMoving=()=>motion.checked&&!document.hidden;
 const palette={ink:'#80FF00',red:'#ffffff',green:'#80FF00',plum:'#80FF00',white:'#ffffff'};
 let glitchTimer;
 function glitch(){if(!isMoving())return;document.body.classList.remove('glitching');void document.body.offsetWidth;document.body.classList.add('glitching');clearTimeout(glitchTimer);glitchTimer=setTimeout(()=>document.body.classList.remove('glitching'),350)}
 for(const id of ['next','prev','sigilTab','imageTab','hybridTab','reset'])q(id)?.addEventListener('click',glitch);
 q('word').addEventListener('change',glitch);
 q('generateNow').addEventListener('click',()=>{refresh();glitch()});
 q('word').addEventListener('keydown',e=>{if(e.key==='Enter'){refresh();glitch()}});
 const gifs=[...document.querySelectorAll('.mast-gifs img,.doll-gif')];gifs.forEach(img=>img.dataset.animated=img.getAttribute('src'));
 function setMotion(){document.body.classList.toggle('motion-off',!motion.checked);gifs.forEach(img=>img.src=motion.checked?img.dataset.animated:img.dataset.animated.replace('.gif','.png'));if(!motion.checked)document.body.classList.remove('glitching')}
 motion.addEventListener('change',setMotion);setMotion();
 if(innerWidth<640)document.querySelector('.advanced').open=false;
 // Technical plate: hand-authored schematic, not an illustration layered over export.
 const circuit=q('circuitCanvas'),cc=circuit.getContext('2d');
 function drawCircuit(){
  cc.clearRect(0,0,560,85);cc.strokeStyle=palette.ink;cc.fillStyle=palette.ink;cc.lineWidth=1;
  const wire=(points)=>{cc.beginPath();points.forEach(([x,y],i)=>i?cc.lineTo(x,y):cc.moveTo(x,y));cc.stroke()};
  const node=(x,y)=>{cc.beginPath();cc.arc(x,y,3,0,Math.PI*2);cc.stroke()};
  cc.font='11px monospace';cc.fillText('INPUT',5,13);cc.fillText('CONVERSION',210,13);cc.fillText('OUTPUT',500,13);
  for(let i=0;i<4;i++){let y=27+i*15;node(12,y);wire([[15,y],[45+i*13,y],[45+i*13,23+i*14],[139,23+i*14]]);node(139,23+i*14);wire([[142,23+i*14],[165,23+i*14],[165,31+i*10],[185,31+i*10]]);}
  cc.strokeRect(185,22,157,49);cc.fillText('⍱ / ⌾ / ⌬',216,51);for(let i=0;i<5;i++){let x=202+i*31;wire([[x,17],[x,22]]);wire([[x,71],[x,78]])}
  for(let i=0;i<4;i++){let y=29+i*12;wire([[342,y],[376+i*14,y],[376+i*14,22+i*16],[514,22+i*16]]);node(517,22+i*16)}
  cc.strokeStyle=palette.red;wire([[75,8],[75,16],[157,16],[157,6],[363,6],[363,17],[458,17],[458,61],[485,61]]);cc.strokeStyle=palette.green;wire([[70,78],[157,78],[157,65],[185,65]]);wire([[342,65],[365,65],[365,78],[489,78]]);
 }
 drawCircuit();
 // Anatomy: region-based drawn thoracic plate. Pointer/touch exposes anatomical labels.
 const ac=q('anatomyCanvas'),a=ac.getContext('2d'),al=q('anatomyLabel');let region=-1;
 const labels=['Ключицы / claviculae','Рёбра / costae','Грудина / sternum','Позвоночник / columna'];
 function drawAnatomy(){
  a.clearRect(0,0,240,280);a.fillStyle='#090d09';a.fillRect(0,0,240,280);a.strokeStyle='#284321';a.lineWidth=.55;
  for(let i=10;i<240;i+=20){a.beginPath();a.moveTo(i,0);a.lineTo(i,280);a.stroke()}for(let i=10;i<280;i+=20){a.beginPath();a.moveTo(0,i);a.lineTo(240,i);a.stroke()}
  const stroke=(section,width=1.5)=>{a.strokeStyle=region===section?palette.red:palette.ink;a.fillStyle=region===section?'#ffffff35':'#80ff000c';a.lineWidth=width};
  function path(fn,fill=false){a.beginPath();fn();if(fill)a.fill();a.stroke()}
  stroke(3,1.3);
  for(let i=0;i<15;i++){let y=31+i*14, w=8+Math.sin(i/15*Math.PI)*4;path(()=>{a.moveTo(120-w,y);a.quadraticCurveTo(120,y-5,120+w,y);a.lineTo(120+w-1,y+9);a.quadraticCurveTo(120,y+13,120-w+1,y+9);a.closePath()},true);a.fillRect(118,y+2,4,5)}
  stroke(0,2);
  for(let side of [-1,1]){path(()=>{a.moveTo(120+side*7,45);a.bezierCurveTo(120+side*31,22,120+side*59,48,120+side*83,40);a.quadraticCurveTo(120+side*88,45,120+side*81,49);a.bezierCurveTo(120+side*53,58,120+side*31,32,120+side*9,54);a.closePath()},true)}
  stroke(1,1.2);
  for(let i=0;i<12;i++){let y=52+i*12.7,w=48+36*Math.sin((i+1)/13*Math.PI),end=62+i*11.4+(i>6?(i-6)*7:0);for(let side of [-1,1]){const x=k=>120+side*k;path(()=>{a.moveTo(x(9),y);a.bezierCurveTo(x(w*.44),y-13,x(w),y-8,x(w),y+9);a.bezierCurveTo(x(w+4),y+27,x(w*.5),end+19,x(i>6?28+(i-7)*7:10),end);a.lineTo(x(i>6?29+(i-7)*7:11),end+4);a.bezierCurveTo(x(w*.5),end+25,x(w+8),y+28,x(w+4),y+8);a.bezierCurveTo(x(w+1),y-13,x(w*.5),y-18,x(9),y-3);a.closePath()},true)}}
  stroke(2,1.8);path(()=>{a.moveTo(111,47);a.lineTo(129,47);a.lineTo(126,65);a.lineTo(125,132);a.lineTo(120,151);a.lineTo(115,132);a.lineTo(114,65);a.closePath()},true);
  a.font='10px monospace';a.fillStyle=palette.ink;a.strokeStyle=palette.ink;a.lineWidth=.7;
  for(const [x,y,tx,ty,t] of [[43,42,12,23,'01'],[48,111,12,102,'02'],[124,94,205,77,'03'],[120,220,207,244,'04']]){path(()=>{a.moveTo(x,y);a.lineTo(tx,ty);a.lineTo(tx+(tx<120?12:-12),ty)});a.fillText(t,tx<120?tx:tx-10,ty-3)}
  a.fillText('THORAX / FRONT',10,270);
 }
 function anatomySelect(event){let b=ac.getBoundingClientRect(),x=(event.clientX-b.left)*240/b.width,y=(event.clientY-b.top)*280/b.height;region=y<63?0:Math.abs(x-120)<13&&y<155?2:Math.abs(x-120)<17&&y>=155?3:1;al.textContent=labels[region];drawAnatomy()}
 ac.addEventListener('pointermove',anatomySelect);ac.addEventListener('pointerdown',anatomySelect);ac.addEventListener('pointerleave',()=>{region=-1;al.textContent='Грудная клетка / наведите курсор';drawAnatomy()});ac.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','Enter',' '].includes(e.key)){e.preventDefault();region=(region+(e.key==='ArrowLeft'?3:1)+4)%4;al.textContent=labels[region];drawAnatomy()}});drawAnatomy();
 // Solid voxel skull: actual 3D surface mesh, lit and perspective-projected
 // onto a deliberately low-resolution pixel canvas.
 const mc=q('modelCanvas'),m=mc.getContext('2d');let yaw=.45,pitch=-.12,drag=null;
 const voxelMap=new Map(),key=(x,y,z)=>x+','+y+','+z;
 const ell=(x,y,z,cx,cy,cz,rx,ry,rz)=>((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2<=1;
 for(let y=-15;y<=15;y++)for(let x=-13;x<=13;x++)for(let z=-12;z<=12;z++){
   // Cranium, cheek bones and upper maxilla.
   let bone=ell(x,y,z,0,4,-2,11.4,11.1,10.6)
      ||ell(x,y,z,0,-1,3.8,10.1,7.8,7.4)
      ||ell(x,y,z,0,-7,5.1,6.8,4.0,5.7)
      ||ell(x,y,z,6.7,-3.6,4.3,3.4,3.2,5.5)
      ||ell(x,y,z,-6.7,-3.6,4.3,3.4,3.2,5.5);
   // Hollow eye orbits carved into the face; nasal aperture and temples.
   if((z>=2&&ell(x,y,z,4.7,1.1,9.0,3.65,3.45,6.4))||
      (z>=2&&ell(x,y,z,-4.7,1.1,9.0,3.65,3.45,6.4))||
      (z>=4&&y>=-6&&y<=-1&&Math.abs(x)<.75+(-y)*.38&&ell(x,y,z,0,-3.6,9,3.3,3.3,6.3)))bone=false;
   // The mandible is an arch, not a solid block: rear rami and curved chin.
   let rami=(ell(x,y,z,7,-8,-.4,2.1,6.0,3.6)||ell(x,y,z,-7,-8,-.4,2.1,6.0,3.6));
   let mandible=y>=-14&&y<=-10&&ell(x,y,z,0,-12,1.8,8.5,2.8,8.0)&&!ell(x,y,z,0,-12,.7,5.4,4.5,5.3);
   let chin=ell(x,y,z,0,-12.1,6.1,5.8,2.35,3.7);
   // Distinct teeth, with narrow incisions and the mouth gap exposed.
   let tooth=(Math.abs(x)<=5&&z>=7&&z<=9&&((y>=-10&&y<=-9)||(y===-12))&&x!==-3&&x!==0&&x!==3);
   if(y<-8&&z>3)bone=false;
   if(bone||rami||mandible||chin||tooth)voxelMap.set(key(x,y,z),tooth?1:0);
 }
 const dirs=[
  {d:[1,0,0],v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},
  {d:[0,1,0],v:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{d:[0,-1,0],v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},
  {d:[0,0,1],v:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]]},{d:[0,0,-1],v:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}
 ];
 const faces=[];
 for(const [k,tooth] of voxelMap){const [x,y,z]=k.split(',').map(Number);for(const {d,v} of dirs){if(voxelMap.has(key(x+d[0],y+d[1],z+d[2])))continue;
   let jitter=((x*29+y*17+z*13)%7+7)%7-3;
   const socket=z>1&&z<10&&((Math.abs(x)-4.7)/3.8)**2+((y-1.1)/3.5)**2<1.17;const nose=z>3&&z<10&&y>=-7&&y<=-1&&Math.abs(x)<.9+(-y)*.39;faces.push({d,tooth,jitter,cavity:socket||nose,v:v.map(([a,b,c])=>[x+a-.5,y+b-.5,z+c-.5])});
 }}
 function renderModel(){
   const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
   const rotate=(x,y,z)=>{let a=x*cy+z*sy,b=-x*sy+z*cy;return [a,y*cp-b*sp,y*sp+b*cp]};
   const project=v=>{let s=140/(46-v[2]);return [64+v[0]*s,59-v[1]*s,v[2]]};
   m.fillStyle='#070b07';m.fillRect(0,0,128,120);
   const visible=[];
   for(const f of faces){let norm=rotate(...f.d);if(norm[2]<=.001)continue;let v=f.v.map(p=>project(rotate(...p))),depth=v.reduce((sum,p)=>sum+p[2],0)/4;
     let light=Math.max(0,(-norm[0]*.39+norm[1]*.64+norm[2]*.66)),base=((f.tooth?100:53)+light*(f.tooth?137:170)+f.jitter*2)*(f.cavity?.23:1);
     visible.push({v,depth,color:'rgb('+Math.round(base*.98)+','+Math.round(base*.94)+','+Math.round(Math.min(255,base*1.04+5))+')'});
   }
   visible.sort((a,b)=>a.depth-b.depth);
   for(const f of visible){m.fillStyle=m.strokeStyle=f.color;m.lineWidth=.25;m.beginPath();f.v.forEach(([x,y],i)=>i?m.lineTo(x,y):m.moveTo(x,y));m.closePath();m.fill();m.stroke()}
   // Crisp raster readout, unobtrusive.
   m.font='6px monospace';m.fillStyle='#80ff00';m.fillText('Y '+(((yaw*180/Math.PI)%360+360)%360).toFixed(0).padStart(3,'0'),4,115);
 }
 mc.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};mc.setPointerCapture(e.pointerId)});
 mc.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-drag.x)*.025;pitch=Math.max(-1.25,Math.min(1.25,pitch+(e.clientY-drag.y)*.025));drag={x:e.clientX,y:e.clientY};renderModel()});
 for(let ev of ['pointerup','pointercancel','lostpointercapture'])mc.addEventListener(ev,()=>drag=null);
 mc.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=(e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0)*.2;pitch=Math.max(-1.25,Math.min(1.25,pitch+(e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0)*.2));renderModel()}});renderModel();
 // Oscillogram generated from the current ASCII matrix and selected alphabet.
 const tc=q('traceCanvas'),t=tc.getContext('2d');let signal={level:0,peaks:0,mode:'line',profile:[],seed:0,valid:false};
 const modeLabels={line:'LINE',density:'DENSITY',binary:'BINARY',code:'CODE',brackets:'BRACKETS',digits:'DIGITS',geometry:'GEOMETRY',apl:'APL',custom:'CUSTOM'};
 function updateSignal(){
   let level=Math.max(0,Math.min(100,Number.parseInt(q('complexityOut').textContent)||0));
   let mode=q('mode').value,txt=q('ascii').textContent,rows=txt.split('\n'),cols=Math.max(1,...rows.map(r=>Array.from(r).length)),profile=new Array(cols).fill(0);
   let valid=!q('asciiTransparent').disabled;
   for(const row of rows){Array.from(row).forEach((ch,j)=>{if(ch.trim())profile[j]+=1})}
   let max=Math.max(1,...profile);profile=profile.map(v=>v/max);
   let seed=0;for(let i=0;i<txt.length;i++)seed=(Math.imul(seed,31)+txt.charCodeAt(i))|0;
   signal={level,peaks:valid?2+Math.floor(level*.16):0,mode,profile,seed:Math.abs(seed%10000)/10000,valid};
   q('traceLabel').textContent=valid?modeLabels[mode]+' / '+signal.peaks+' PEAKS / '+level+'%':'NO SIGNAL';
   tc.setAttribute('aria-label',valid?'Осциллограмма: '+level+'% сложности, '+signal.peaks+' пиков, режим '+modeLabels[mode]:'Нет сигнала');
   trace(performance.now());
 }
 function shape(p,mode,seed){
   let envelope=Math.sin(Math.PI*p),r=2*Math.PI*p;
   switch(mode){
    case 'line': return p<.48?Math.pow(p/.48,2):p<.56?1-(p-.48)/.08*1.72:-.72*Math.pow(1-(p-.56)/.44,2);
    case 'density': return Math.sin(r)*envelope;
    case 'binary': return p<.2?0:p<.48?1:p<.7?-0.8:0;
    case 'code': return p<.15?0:p<.3?.5:p<.48?1:p<.65?-.52:p<.82?-.27:0;
    case 'brackets': return (Math.exp(-Math.pow((p-.27)*12,2))-Math.exp(-Math.pow((p-.73)*12,2)))*envelope*1.35;
    case 'digits': return (1-4*Math.abs(p-.5))*Math.sin(Math.PI*p);
    case 'geometry': return 2/Math.PI*Math.asin(Math.sin(r*2))*envelope;
    case 'apl': return (Math.sin(r)+.5*Math.sin(3*r+seed*3))*envelope*.66;
    case 'custom': return (Math.sin(r+seed*4)+.45*Math.sin(r*(2+Math.floor(seed*4))))*envelope*.65;
    default:return Math.sin(r)*envelope;
   }
 }
 function trace(time){
   let W=350,H=64,mid=32;t.clearRect(0,0,W,H);t.lineWidth=.6;t.strokeStyle='#29401d';
   for(let x=0;x<=W;x+=25){t.beginPath();t.moveTo(x,4);t.lineTo(x,59);t.stroke()}
   for(let y=8;y<H;y+=12){t.beginPath();t.moveTo(0,y);t.lineTo(W,y);t.stroke()}
   t.strokeStyle='#567342';t.beginPath();t.moveTo(0,mid);t.lineTo(W,mid);t.stroke();
   if(!signal.valid)return;
   let {level,peaks,mode,profile,seed}=signal,amp=8+level*.155,drift=isMoving()?Math.sin(time*.0015)*.11:0;
   let lastY=mid;
   for(let x=1;x<W;x++){
     let u=x/(W-1),phase=u*peaks,idx=Math.min(peaks-1,Math.floor(phase)),p=phase-idx;
     let c=Math.min(profile.length-1,Math.floor(u*profile.length)),density=profile[c]||0;
     let sign=idx%3===2&&mode!=='binary'?-1:1,variation=.74+.25*Math.sin(idx*2.7+seed*5+drift);
     let y=mid-sign*shape(p,mode,seed)*amp*variation*(.64+.36*density)+Math.sin(u*19+seed*11)*level*.015;
     t.strokeStyle=Math.abs(y-mid)>amp*.56?'#FF3030':'#80FF00';t.lineWidth=1.35;t.beginPath();t.moveTo(x-1,lastY);t.lineTo(x,y);t.stroke();lastY=y;
   }
 }
 const observer=new MutationObserver(updateSignal);observer.observe(q('ascii'),{childList:true,subtree:true,characterData:true});observer.observe(q('complexityOut'),{childList:true,characterData:true,subtree:true});
 q('mode').addEventListener('change',updateSignal);motion.addEventListener('change',updateSignal);updateSignal();
 let last=0;function loop(now){if(isMoving()&&now-last>45){if(!drag)yaw+=.028;renderModel();trace(now);last=now}requestAnimationFrame(loop)}trace(0);requestAnimationFrame(loop);
 const creatures=[' /\\_/\\\n( o.o )\n > ^ <','  /\\_/\\\n ( -.- )\n  > ^ <','  .---.\n ( o o )\n  |___|','  /|  |\\\n ( ◉  ◉ )\n  \\__/','  (\\_/)\n  (°-°)\n  / >⌾'];let step=0;
 setInterval(()=>{if(!isMoving())return;const c=q('creature');step++;c.textContent=creatures[step%creatures.length];c.style.transform='translate('+((step%3)*12)+'px,'+((step%2)*18)+'px)';q('creatureLabel').textContent=['⌾','⍱','(╥﹏╥)','⍟'][step%4]},2100);
})();
(()=>{
 const kitty=document.getElementById('kittySwitch'),angel=document.getElementById('angelSwitch'),skull=document.getElementById('skullSwitch'),overlay=document.getElementById('fullscreenArt'),ka=document.getElementById('kittyArt'),aa=document.getElementById('angelArt'),panel=document.getElementById('skullPanel');
 document.getElementById('kittyAscii').textContent=String.raw`
          /\                      /\
         /  \             __     /  \
        /    \___________/  \___/    \
       /                 \  /         \
      /                  (==)          \
     /                     /\           \
    /                     /__\           \
   |                                      |
   |                                      |
 --+--       O                   O       --+--
   |                                      |
 --+--                 ___               --+--
   |                  (___)               |
 --+--                                   --+--
    \                                    /
     \                                  /
      \                                /
       '._                          _.'
          '-.____________________.-'

           H E L L O   K I T T Y
`.trimStart();
 let active=null;
 const show=(which)=>{active=active===which?null:which;kitty.setAttribute('aria-pressed',String(active==='kitty'));angel.setAttribute('aria-pressed',String(active==='angel'));ka.hidden=active!=='kitty';aa.hidden=active!=='angel';overlay.hidden=!active;overlay.setAttribute('aria-hidden',String(!active));};
 kitty.addEventListener('click',()=>show('kitty'));angel.addEventListener('click',()=>show('angel'));
 skull.addEventListener('click',()=>{let on=skull.getAttribute('aria-pressed')!=='true';skull.setAttribute('aria-pressed',String(on));panel.classList.toggle('floating-skull',on)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active)show(active)});
})();
