const {chromium}=require('playwright');const fs=require('fs');const OUT='docs/';
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
const ctx=await b.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
const W=t=>p.waitForTimeout(t),ev=(f,a)=>p.evaluate(f,a),shot=n=>p.screenshot({path:OUT+'screenshots/'+n+'.png'});
await p.goto('file://'+require('path').resolve('index.html'));await W(2000);await shot('00_title_menu');
await p.click('#go');await W(2500);
// textures (taken right after start, before anything changes)
const tex=await ev(()=>G.textures.getTextureKeys().filter(k=>!k.startsWith('__')).map(k=>{const t=G.textures.get(k),s=t.getSourceImage(),cv=document.createElement('canvas');cv.width=s.width;cv.height=s.height;cv.getContext('2d').drawImage(s,0,0);const art=typeof ART_TEXTURES!=='undefined'&&k in ART_TEXTURES,gr=typeof GROUND_TEXTURES!=='undefined'&&k in GROUND_TEXTURES;return{key:k,width:s.width,height:s.height,frames:t.frameTotal-1,kind:art?'ART_TEXTURES (base64 PNG in game.js)':gr?'GROUND_TEXTURES (base64 JPEG in game.js)':s.toDataURL?'CanvasTexture (drawn in code)':'image',png:cv.toDataURL(k.match(/^g\d$/)?'image/jpeg':'image/png',.85)}}));
for(const t of tex){const text=/^[0-9a-f]{8}-/.test(t.key);if(text){t.kind='Phaser Text object internal canvas (in-world label, not art)';t.file=null}else{const ext=t.png.startsWith('data:image/jpeg')?'.jpg':'.png';fs.writeFileSync(OUT+'textures/'+t.key+ext,Buffer.from(t.png.split(',')[1],'base64'));t.file='textures/'+t.key+ext+' (exported copy; the game loads it from game.js)'}delete t.png}
fs.writeFileSync(OUT+'data/textures.json',JSON.stringify(tex,null,1));
const scenes=[{i:0,n:'01_la_plaza',spots:[[900,1200],[1500,600],[1550,1050]]},{i:1,n:'02_plaza_de_comida_panaticos_barbacoa',spots:[[500,700],[1560,760],[1000,1150]]},{i:2,n:'03_la_casita_house',spots:[[500,900],[1100,800],[1600,1000]]},{i:3,n:'04_estacion_de_tortugas',spots:[[400,900],[1000,600],[1500,900]]}];
const objs={};
for(const s of scenes){await ev(i=>goLevel(i),s.i);await W(1500);
 let k=0;for(const[x,y]of s.spots){await ev(([x,y,i])=>{const o=[0,2100,4200,6300][i];const[a,c]=G.dogs;a.x=o+x;a.y=y;c.x=o+x+110;c.y=y+20;for(const d of G.dogs){d.ox=d.x;d.oy=d.y}},[x,y,s.i]);await W(2200);await shot(s.n+'_'+String.fromCharCode(97+k++))}
  for(let f=0;f<60;f++){await p.screenshot({path:OUT+'video/f_'+s.i+'_'+String(f).padStart(3,'0')+'.jpg',type:'jpeg',quality:80});await W(60)}
 objs[s.i]=await ev(i=>{const o=[0,2100,4200,6300][i],r=v=>Math.round(v*100)/100;return G.children.list.filter(g=>g.x>=o-50&&g.x<=o+2050&&g.visible!==false).map(g=>({type:g.type,texture:g.texture?.key&&g.texture.key!=='__DEFAULT'?g.texture.key:undefined,text:g.type==='Text'?g.text.slice(0,60):undefined,x:Math.round(g.x-o),y:Math.round(g.y),display_w:g.displayWidth!==undefined?Math.round(g.displayWidth):undefined,display_h:g.displayHeight!==undefined?Math.round(g.displayHeight):undefined,originX:g.originX,originY:g.originY,scale:g.scaleX!==undefined?r(g.scaleX):undefined,depth:Math.round(g.depth),flipX:g.flipX||undefined,tint:g.tintTopLeft&&g.tintTopLeft!==0xffffff?'#'+g.tintTopLeft.toString(16).padStart(6,'0'):undefined,alpha:g.alpha!==1?r(g.alpha):undefined}))},s.i);
 if(s.i===0)await shot(s.n+'_todo_ui');
}
const world=await ev(()=>({props:G.props.map(p=>({kind:p.kind,map:p.map,x:Math.round(p.x-[0,2100,4200,6300][p.map]),y:Math.round(p.y),texture:p.m.texture.key,flags:Object.fromEntries(Object.entries(p).filter(([k,v])=>['heavy','caged','onShelf','food','weird','coin','team','pri'].includes(k)&&v!==undefined&&v!==false&&v!==null))})),
 npcs:G.npcs.map(n=>({name:n.name,texture:n.k,map:n.map,home:{x:Math.round(n.hx-[0,2100,4200,6300][n.map]),y:Math.round(n.hy)},speed:n.speed,sight:n.sight,personality:n.pers,tint:n.m.tintTopLeft!==0xffffff?'#'+n.m.tintTopLeft.toString(16).padStart(6,'0'):undefined})),
 players:G.dogs.map(d=>({id:d.i?'P2 Felix (cat)':'P1 Dory (dachshund)',texture:d.m.texture.key,display_w:Math.round(d.m.displayWidth),display_h:Math.round(d.m.displayHeight),originX:d.m.originX,originY:d.m.originY})),
 obstacles:Object.fromEntries(Object.entries(G.obsts||{}).map(([m,a])=>[m,a.map(b=>({x:Math.round(b.x-[0,2100,4200,6300][m]),y:b.y,w:b.w,h:b.h,blocks_players:!!b.wall,detours_npcs:true}))])),
 hiding_bushes:G.bushes.map(h=>({map:h.map,x:Math.round(h.x-[0,2100,4200,6300][h.map]),y:h.y,hide_radius:70})),
 camera:{zoom_now:G.cameras.main.zoom,viewport:[G.scale.width,G.scale.height]}}));
fs.writeFileSync(OUT+'data/world.json',JSON.stringify(world,null,1));
fs.writeFileSync(OUT+'data/display_objects_per_map.json',JSON.stringify(objs,null,1));
// per-texture summary of on-screen size/origin
const sum={};for(const[m,l]of Object.entries(objs))for(const g of l)if(g.texture){const s=sum[g.texture]=sum[g.texture]||{uses:0,maps:new Set(),display_sizes:new Set(),origins:new Set(),scales:new Set()};s.uses++;s.maps.add(+m);s.display_sizes.add(g.display_w+'x'+g.display_h);s.origins.add(g.originX+','+g.originY);s.scales.add(g.scale)}
const out=Object.fromEntries(Object.entries(sum).map(([k,v])=>[k,{uses:v.uses,maps:[...v.maps],display_sizes:[...v.display_sizes],origins:[...v.origins],scales:[...v.scales]}]));
fs.writeFileSync(OUT+'data/texture_usage_summary.json',JSON.stringify(out,null,1));
console.log('textures',tex.length,'errors',err);await ctx.close();await b.close()})();
