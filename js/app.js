const MAP="assets/map.png",M=D.meta;
const $=id=>document.getElementById(id),hx=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
const ST={cx:0,cz:0,s:1,tx:0,ty:70,tz:0,sel:null};let HM,IM,img=new Image(),rows=[];
async function unz(b64){const a=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));return new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())}
const idx=(x,z)=>{x-=M.x0;z-=M.z0;return x<0||z<0||x>=M.w||z>=M.h?-1:z*M.w+x};
const topH=(x,z)=>{const i=idx(x,z);return i<0?0:HM[i]},topI=(x,z)=>{const i=idx(x,z);return i<0?0:IM[i]};
const NM={};for(const k in D.types)NM[k]=D.types[k].n;
// ---------- текстуры (terrain.png из a1.2.6)
const TER=new Image();let TX=false;
// id: [верх, бок, низ, перед]
const TI={1:[1],2:[0,3,2],3:[2],4:[16],5:[4],7:[17],8:[205],9:[205],10:[237],11:[237],12:[18],13:[19],14:[32],15:[33],16:[34],17:[21,20,21],18:[53],19:[48],20:[49],35:[64],37:[13],38:[12],39:[29],40:[28],41:[23],42:[22],43:[6,5,6],44:[6,5,6],47:[4,35,4],48:[36],49:[37],50:[80],52:[65],53:[4],54:[25,26,25,27],55:[84],56:[50],57:[24],58:[43,59,4],59:[95],60:[87,2,2],61:[62,45,62,44],63:[4],64:[97],65:[83],66:[128],67:[16],68:[4],70:[1],71:[98],73:[51],74:[51],76:[99],78:[66],79:[67],80:[66],81:[69,70,71],82:[72],83:[73],84:[75,74,74],85:[4],86:[102,118,118,119],87:[103],88:[104],89:[105]};
const TINT={2:'#86c24f',18:'#5fa83a'},TC={},MT={},IC={};
function tile(n,tint){const k=n+(tint||'');if(TC[k])return TC[k];const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d'),d=()=>g.drawImage(TER,n%16*16,(n>>4)*16,16,16,0,0,16,16);d();
 if(tint){g.globalCompositeOperation='multiply';g.fillStyle=tint;g.fillRect(0,0,16,16);g.globalCompositeOperation='destination-in';d()}return TC[k]=c}
function topTile(id){const t=TI[id];return t&&tile(t[0],TINT[id])}
function mats(id,xr){const k=id+':'+xr;if(MT[k])return MT[k];const t=TI[id],p=M.pal[id]||[255,0,255];
 const mk=(n,tint,sh)=>{const o={depthTest:!xr};if(t){const x=new THREE.CanvasTexture(tile(n,tint));x.magFilter=x.minFilter=THREE.NearestFilter;o.map=x;o.alphaTest=.3;o.color=new THREE.Color(sh,sh,sh)}else o.color=new THREE.Color(p[0]/255*sh,p[1]/255*sh,p[2]/255*sh);return new THREE.MeshBasicMaterial(o)};
 if(!t){const a=mk(0,0,1),b=mk(0,0,.75);return MT[k]=[b,b,a,b,a,a]}
 const top=t[0],side=t[1]??top,bot=t[2]??top,fr=t[3]??side,tt=TINT[id],st=id==2?0:tt;
 return MT[k]=[mk(side,st,.7),mk(side,st,.7),mk(top,tt,1),mk(bot,st,.5),mk(fr,st,.85),mk(side,st,.85)]}
function icon(id,col){const c=topTile(id);if(!c)return`<i style="background:${col}"></i>`;const t=TI[id];IC[id]=IC[id]||tile(t[3]??t[1]??t[0],id==18?TINT[18]:0).toDataURL();return`<img class="ic" src="${IC[id]}" alt="">`}
// ---------- карта
const cv=$('map'),cx2=cv.getContext('2d');
function fit(){cv.width=cv.clientWidth;cv.height=cv.clientHeight}
function w2s(x,z){return[(x-ST.cx)*ST.s+cv.width/2,(z-ST.cz)*ST.s+cv.height/2]}
function s2w(px,py){return[(px-cv.width/2)/ST.s+ST.cx,(py-cv.height/2)/ST.s+ST.cz]}
let dq=0,rq=0;function draw(){if(!dq)dq=requestAnimationFrame(()=>{dq=0;paint()})}
function paint(){if(window.dimReady)$('conv').textContent=dim?`В обычном мире: X ${ST.tx*8}, Z ${ST.tz*8}`:`В Аду: X ${Math.floor(ST.tx/8)}, Z ${Math.floor(ST.tz/8)}`;cx2.imageSmoothingEnabled=false;cx2.fillStyle='#14161b';cx2.fillRect(0,0,cv.width,cv.height);
 const[ox,oy]=w2s(M.x0,M.z0);cx2.drawImage(img,ox,oy,M.w*ST.s,M.h*ST.s);
 if(TX&&ST.s>=8){const[a,b]=s2w(0,0),[c,d]=s2w(cv.width,cv.height);for(let z=Math.floor(b);z<=d;z++)for(let x=Math.floor(a);x<=c;x++){const id=topI(x,z),t=id&&topTile(id);if(!t)continue;const[px,py]=w2s(x,z),q=Math.ceil(ST.s);cx2.drawImage(t,px,py,q,q);const dh=topH(x,z)-topH(x,z-1);if(dh){cx2.fillStyle=dh>0?'rgba(255,255,255,.12)':'rgba(0,0,0,.2)';cx2.fillRect(px,py,q,q)}}}
 const r=ST.s<1?3:ST.s<4?4:6;
 for(const e of rows){const[px,py]=w2s(e.x,e.z);if(px<-9||py<-9||px>cv.width+9||py>cv.height+9)continue;
  cx2.fillStyle=e.col;cx2.strokeStyle='#000';cx2.lineWidth=1;cx2.beginPath();cx2.arc(px,py,r,0,7);cx2.fill();cx2.stroke()}
 const[tx,tz]=w2s(ST.tx+.5,ST.tz+.5);cx2.strokeStyle='#ffd76a';cx2.lineWidth=2;cx2.beginPath();cx2.arc(tx,tz,11,0,7);cx2.moveTo(tx-18,tz);cx2.lineTo(tx+18,tz);cx2.moveTo(tx,tz-18);cx2.lineTo(tx,tz+18);cx2.stroke();
 for(const[n,p]of[['Игрок',M.player],['Спавн',M.spawn]]){const[a,b]=w2s(p[0],p[2]);cx2.fillStyle='#fff';cx2.fillRect(a-3,b-3,6,6);cx2.font='11px sans-serif';cx2.fillText(n,a+6,b-4)}}
let drag=null;
cv.onmousedown=e=>drag={x:e.clientX,y:e.clientY,cx:ST.cx,cz:ST.cz,m:0};
addEventListener('mouseup',e=>{if(drag&&!drag.m&&e.target===cv){const r=cv.getBoundingClientRect(),[x,z]=s2w(e.clientX-r.left,e.clientY-r.top);goTo(Math.floor(x),null,Math.floor(z),0)}drag=null});
addEventListener('mousemove',e=>{if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>3)drag.m=1;if(drag.m){ST.cx=drag.cx-dx/ST.s;ST.cz=drag.cz-dy/ST.s;draw()}}
 if(e.target===cv){const r=cv.getBoundingClientRect(),[x,z]=s2w(e.clientX-r.left,e.clientY-r.top),X=Math.floor(x),Z=Math.floor(z),i=topI(X,Z);$('hud').textContent=`X ${X}  Z ${Z}  Y ${topH(X,Z)}  ${NM[i]||(i?'блок '+i:'нет данных')}  · масштаб ×${ST.s.toFixed(2)}`}});
cv.onwheel=e=>{e.preventDefault();const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,[x,z]=s2w(px,py);ST.s=Math.min(24,Math.max(.12,ST.s*(e.deltaY<0?1.25:.8)));ST.cx=x-(px-cv.width/2)/ST.s;ST.cz=z-(py-cv.height/2)/ST.s;draw()};
// ---------- каталог объектов
const cat=$('cat');
function mkCat(){const g=(l,o)=>`<optgroup label="${l}">${o}</optgroup>`;
 const sp=[['cand','★ Кандидаты по видео (кактус + дерево)'],['sign','Таблички с текстом'],['spw','Спавнеры (с мобом)'],['chest','Сундуки'],['ent','Мобы и предметы на земле'],['me','Игрок и спавн']].map(a=>`<option value="${a[0]}">${a[1]}</option>`).join('');
 const bl=Object.keys(D.types).sort((a,b)=>D.types[a].n.localeCompare(D.types[b].n,'ru')).map(k=>`<option value="t${k}">${D.types[k].n} — ${D.types[k].t.toLocaleString('ru')}</option>`).join('');
 cat.innerHTML=g('Особые',sp)+g('Все блоки в мире',bl)}
function entries(c){const T=D.types;
 if(c==='cand')return D.cands.map(e=>({t:`Кактус ×${e[3]}, дерево в ${e[4]} бл.`,s:`брёвен рядом: ${e[5]} · до ближайшей шерсти: ${e[6]} бл.`,x:e[0],y:e[1],z:e[2],n:e[3],col:'#33ff66'}));
 if(c==='sign')return D.signs.map(e=>({t:e[3]||'(пусто)',s:'табличка',x:e[0],y:e[1],z:e[2],n:1,col:'#d9b36a',id:63}));
 if(c==='spw')return D.spawners.map(e=>({t:'Спавнер: '+e[3],s:'',x:e[0],y:e[1],z:e[2],n:1,col:'#6aa7ff',id:52}));
 if(c==='chest')return D.chests.map(e=>({t:'Сундук',s:e[3]+' занятых слотов',x:e[0],y:e[1],z:e[2],n:e[3],col:'#e0891a',id:54}));
 if(c==='ent')return D.ents.map(e=>({t:e[0],s:'',x:e[1],y:e[2],z:e[3],n:1,col:'#ff6a6a'}));
 if(c==='me')return[{t:'Игрок (сохранение)',s:'',x:M.player[0]|0,y:M.player[1]|0,z:M.player[2]|0,n:1,col:'#fff'},{t:'Точка спавна',s:'',x:M.spawn[0],y:M.spawn[1],z:M.spawn[2],n:1,col:'#fff'}];
 const k=c.slice(1),t=T[k];return t.c.map(e=>({t:t.n+(e[3]>1?` — ${e[3]} бл. рядом`:''),s:'',x:e[0],y:e[1],z:e[2],n:e[3],col:hx(t.col),id:parseInt(k)}))}
function refresh(){const q=$('q').value.toLowerCase();let a=entries(cat.value);
 if(q)a=a.filter(e=>(e.t+' '+e.s).toLowerCase().includes(q));
 if($('srt').value==='n')a.sort((p,q)=>q.n-p.n);else{const X=ST.tx,Z=ST.tz;a.sort((p,q)=>Math.hypot(p.x-X,p.z-Z)-Math.hypot(q.x-X,q.z-Z))}
 rows=a;$('note').textContent=`Найдено: ${a.length}`+(a.length>300?' (показаны первые 300)':'')+'. Клик по строке — переход на координаты и 3D-превью.';
 $('list').innerHTML=a.slice(0,300).map((e,i)=>`<div class="row" data-i="${i}">${icon(e.id,e.col)}<b>${e.t.replace(/</g,'&lt;')}<small>${e.s}</small></b><code>${e.x} ${e.y} ${e.z}</code></div>`).join('');draw()}
$('list').onclick=e=>{const r=e.target.closest('.row');if(!r)return;document.querySelectorAll('.row.sel').forEach(x=>x.classList.remove('sel'));r.classList.add('sel');const o=rows[+r.dataset.i];goTo(o.x,o.y,o.z,1)};
$('list').addEventListener('click',e=>{const r=e.target.closest('.row');if(r&&R3){const o=rows[+r.dataset.i];select(o.x,o.y,o.z,o.id)}});
cat.onchange=()=>{refresh();if(rows.length){fitRows()}};$('q').oninput=$('srt').onchange=refresh;
function fitRows(){if(rows.length>1&&rows.length<4000){let a=rows.map(e=>e.x),b=rows.map(e=>e.z);const x0=Math.min(...a),x1=Math.max(...a),z0=Math.min(...b),z1=Math.max(...b);ST.cx=(x0+x1)/2;ST.cz=(z0+z1)/2;ST.s=Math.min(2,Math.max(.12,Math.min(cv.width/(x1-x0+80),cv.height/(z1-z0+80))))}draw()}
function goTo(x,y,z,center){ST.tx=x;ST.tz=z;ST.ty=y==null?Math.max(topH(x,z),1):y;if(center){ST.cx=x;ST.cz=z;if(ST.s<3)ST.s=3}
 $('ix').value=x;$('iy').value=ST.ty;$('iz').value=z;F={x:x+.5,y:ST.ty+.5,z:z+.5};build3D();draw()}
$('go').onclick=()=>goTo(+$('ix').value|0,+$('iy').value|0,+$('iz').value|0,1);
$('cp').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(`${ST.tx} ${ST.ty} ${ST.tz}`);
// ---------- 3D
let R3,S3,C3,grp,on=new Set(),cam={th:.0,ph:.95,d:70},legKey='';
function init3(){if(!window.THREE){$('v3').insertAdjacentHTML('beforeend','<p style="padding:20px">Не загрузился three.js (нужен интернет для cdnjs).</p>');return}
 const el=$('v3');R3=new THREE.WebGLRenderer({antialias:false});R3.setPixelRatio(Math.min(devicePixelRatio,1.25));el.prepend(R3.domElement);
 S3=new THREE.Scene();S3.background=new THREE.Color(0x0b0c10);C3=new THREE.PerspectiveCamera(55,1,.5,1000);
 S3.add(new THREE.AmbientLight(0xffffff,.65));const dl=new THREE.DirectionalLight(0xffffff,.7);dl.position.set(.5,1,.3);S3.add(dl);
 let d3=null;const cvs=R3.domElement;cvs.oncontextmenu=e=>e.preventDefault();
 cvs.onpointerdown=e=>{e.preventDefault();document.activeElement.blur();d3={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,th:cam.th,ph:cam.ph,pan:e.button>0||e.shiftKey,m:0};cvs.setPointerCapture(e.pointerId)};
 cvs.onpointermove=e=>{if(!d3)return;const dx=e.clientX-d3.x,dy=e.clientY-d3.y;if(Math.abs(dx)+Math.abs(dy)>4)d3.m=1;if(!d3.m)return;
  if(d3.pan){const k=1.04*cam.d/el.clientHeight,a=C3.matrixWorld.elements,u=d3.lx-e.clientX,v=e.clientY-d3.ly;move((a[0]*u+a[4]*v)*k,(a[1]*u+a[5]*v)*k,(a[2]*u+a[6]*v)*k)}
  else{cam.th=d3.th-dx*.01;cam.ph=Math.min(1.55,Math.max(-1.5,d3.ph+dy*.01));cam3()}d3.lx=e.clientX;d3.ly=e.clientY};
 cvs.onpointerup=e=>{if(d3&&!d3.m&&e.button===0)pick(e);d3=null};cvs.onwheel=e=>{e.preventDefault();cam.d=Math.min(300,Math.max(8,cam.d*(e.deltaY<0?.88:1.14)));cam3()};
 $('top').onclick=()=>{cam.ph=1.55;cam3()};
 const rs=()=>{R3.setSize(el.clientWidth,el.clientHeight);C3.aspect=el.clientWidth/el.clientHeight;C3.updateProjectionMatrix();cam3()};addEventListener('resize',rs);rs()}
function cam3(){if(!R3)return;const c=F;C3.position.set(c.x+cam.d*Math.sin(cam.th)*Math.cos(cam.ph),c.y+cam.d*Math.sin(cam.ph),c.z+cam.d*Math.cos(cam.th)*Math.cos(cam.ph));C3.up.set(0,1,0);C3.lookAt(c.x,c.y,c.z);C3.updateMatrixWorld();if(!rq)rq=requestAnimationFrame(()=>{rq=0;R3.render(S3,C3)})}
function build3D(){if(!R3||!HM)return;if(grp){S3.remove(grp);grp.traverse(o=>{o.geometry&&o.geometry.dispose();o.isInstancedMesh&&o.dispose()})}grp=new THREE.Group();S3.add(grp);
 const Rr=+$('rad').value,x0=ST.tx-Rr,z0=ST.tz-Rr,m=new THREE.Matrix4(),col=new THREE.Color(),L=[];
 for(let z=z0;z<=ST.tz+Rr;z++)for(let x=x0;x<=ST.tx+Rr;x++){const i=topI(x,z);if(!i)continue;const h=topH(x,z),n=Math.min(topH(x-1,z)||h,topH(x+1,z)||h,topH(x,z-1)||h,topH(x,z+1)||h);
  const lo=Math.max(Math.min(h,n+1),h-14);for(let y=lo;y<=h;y++)L.push(x,y,z,i)}
 const g=new THREE.BoxGeometry(1,1,1),by={};for(let k=0;k<L.length;k+=4)(by[L[k+3]]=by[L[k+3]]||[]).push(k);
 for(const id in by){const im=new THREE.InstancedMesh(g,mats(+id,false),by[id].length);im.userData.id=id;by[id].forEach((k,n)=>{m.makeTranslation(L[k]+.5,L[k+1]+.5,L[k+2]+.5);im.setMatrixAt(n,m)});grp.add(im)}
 // объекты в области
 const cnt={},sel=[];
 for(const k in D.types){const t=D.types[k];for(const e of t.c){if(Math.abs(e[0]-ST.tx)<=Rr&&Math.abs(e[2]-ST.tz)<=Rr){cnt[k]=(cnt[k]||0)+1;if(on.has(k))sel.push([e,t.col])}}}
 const key=Object.keys(cnt).sort().join();if(key!==legKey){legKey=key;for(const k of Object.keys(cnt))if(D.types[k].t<=3000&&!on.has('x'+k)){on.add(k);on.add('x'+k)}}
 sel.length=0;for(const k in cnt)if(on.has(k))for(const e of D.types[k].c)if(Math.abs(e[0]-ST.tx)<=Rr&&Math.abs(e[2]-ST.tz)<=Rr)sel.push([e,D.types[k].col]);
 const gm=new THREE.BoxGeometry(1.15,1.15,1.15),mb={};for(const k in cnt)if(on.has(k))mb[k]=D.types[k].c.filter(e=>Math.abs(e[0]-ST.tx)<=Rr&&Math.abs(e[2]-ST.tz)<=Rr);
 for(const k in mb){const mi=new THREE.InstancedMesh(gm,mats(parseInt(k),$('xr').checked),mb[k].length);mi.renderOrder=5;mi.userData.id=parseInt(k);mb[k].forEach((e,n)=>{const q=Math.min(1+Math.log2(e[3]),5);m.makeScale(q,q,q);m.setPosition(e[0]+.5,e[1]+.5,e[2]+.5);mi.setMatrixAt(n,m)});grp.add(mi)}
 const b=new THREE.Mesh(new THREE.BoxGeometry(.25,80,.25),new THREE.MeshBasicMaterial({color:0xffd76a}));b.position.set(ST.tx+.5,ST.ty+40,ST.tz+.5);grp.add(b);
 $('leg').innerHTML='<div><button onclick="allT(1)">все</button> <button onclick="allT(0)">сброс</button></div>'+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).map(k=>`<label><input type="checkbox" ${on.has(k)?'checked':''} onchange="tg('${k}',this.checked)">${icon(parseInt(k),hx(D.types[k].col))}${D.types[k].n} (${cnt[k]})</label>`).join('');
 cam3()}
window.tg=(k,v)=>{v?on.add(k):on.delete(k);build3D()};window.allT=v=>{for(const k of Object.keys(D.types)){v?on.add(k):on.delete(k)}build3D()};
$('rad').oninput=build3D;$('xr').onchange=build3D;
// ---------- управление
let F={x:0,y:70,z:0},SEL=null,BOX=null;
function move(x,y,z){F.x+=x;F.y=Math.min(140,Math.max(0,F.y+y));F.z+=z;
 if(Math.max(Math.abs(F.x-ST.tx),Math.abs(F.z-ST.tz))>+$('rad').value/3){ST.tx=Math.floor(F.x);ST.tz=Math.floor(F.z);ST.ty=Math.floor(F.y);build3D()}else cam3();
 $('ix').value=Math.floor(F.x);$('iy').value=Math.floor(F.y);$('iz').value=Math.floor(F.z);draw()}
function select(x,y,z,id){SEL={x,y,z};if(!BOX){BOX=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.3,1.3,1.3)),new THREE.LineBasicMaterial({color:0xffffff,depthTest:false}));BOX.renderOrder=9;S3.add(BOX)}
 BOX.position.set(x+.5,y+.5,z+.5);$('sel').hidden=false;$('sel').textContent=`${NM[id]||'Объект'}: X ${x}, Y ${y}, Z ${z}. Нажмите E, чтобы приблизить`;cam3()}
function pick(e){const r=R3.domElement.getBoundingClientRect(),rc=new THREE.Raycaster();rc.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},C3);
 const ms=grp.children.filter(o=>o.isInstancedMesh),hit=a=>rc.intersectObjects(a)[0],h=($('xr').checked&&hit(ms.filter(o=>o.renderOrder===5)))||hit(ms);if(!h)return;
 const m=new THREE.Matrix4();h.object.getMatrixAt(h.instanceId,m);const v=new THREE.Vector3().setFromMatrixPosition(m),x=Math.floor(v.x),y=Math.floor(v.y),z=Math.floor(v.z);select(x,y,z,h.object.userData.id)}
function zoomSel(){if(!R3)return;const o=SEL||{x:ST.tx,y:ST.ty,z:ST.tz};F={x:o.x+.5,y:o.y+.5,z:o.z+.5};cam.d=8;move(0,0,0)}
function full(){const v=$('v3');v.classList.toggle('full');dispatchEvent(new Event('resize'))}
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&e.target.type!=='checkbox'&&e.target.type!=='range')return;if(e.ctrlKey||e.metaKey||e.altKey)return;
 const c=e.code,st=Math.max(1,cam.d/20),fx=-Math.sin(cam.th)*st,fz=-Math.cos(cam.th)*st;
 const k={KeyW:[fx,0,fz],KeyS:[-fx,0,-fz],KeyA:[fz,0,-fx],KeyD:[-fz,0,fx],Space:[0,st,0],ShiftLeft:[0,-st,0]}[c];
 if(k){e.preventDefault();move(...k)}else if(c==='KeyE')zoomSel();else if(c==='KeyF')full();else if(c==='Escape'&&$('v3').classList.contains('full'))full()});
// ---------- Ад
let OW=null,NH,NI,dim=0;
for(const k in N.col)M.pal[k]=N.col[k];
function level(n){const s=M.w*M.h;HM=NH.subarray(n*s,(n+1)*s);IM=NI.subarray(n*s,(n+1)*s);const c=document.createElement('canvas');c.width=M.w;c.height=M.h;const g=c.getContext('2d'),d=g.createImageData(M.w,M.h);
 for(let i=0;i<s;i++){if(!IM[i])continue;const p=M.pal[IM[i]]||[255,0,255],k=.55+HM[i]/160;d.data.set([p[0]*k,p[1]*k,p[2]*k,255],i*4)}g.putImageData(d,0,0);img=c}
async function setDim(n){if(!HM||n===dim)return;if(n&&!NH){NH=await unz(N.H);NI=await unz(N.I)}
 if(!OW)OW={D:Object.assign({},D),M:Object.assign({},M),HM,IM,img};dim=n;
 if(n){Object.assign(M,{x0:N.x0,z0:N.z0,w:N.w,h:N.h,player:[1e9,0,1e9],spawn:[1e9,0,1e9]});Object.assign(D,{types:N.types,signs:N.signs,spawners:N.spawners,chests:N.chests,ents:N.ents,cands:[]});level(+$('lvl').value)}
 else{Object.assign(M,OW.M);Object.assign(D,OW.D);D.meta=M;({HM,IM,img}=OW)}
 for(const k in NM)delete NM[k];for(const k in D.types)NM[k]=D.types[k].n;
 mkCat();if(n)cat.querySelectorAll('option[value=cand],option[value=me]').forEach(o=>o.remove());cat.value=n?'t90':'cand';if(!cat.value)cat.selectedIndex=0;
 legKey='';on.clear();SEL=null;if(BOX)BOX.visible=false;$('sel').hidden=true;$('lvl').hidden=!n;$('d0').disabled=!n;$('d1').disabled=!!n;
 const x=Math.floor(n?ST.tx/8:ST.tx*8),z=Math.floor(n?ST.tz/8:ST.tz*8);ST.tx=x;ST.tz=z;refresh();goTo(x,null,z,1)}
window.dimReady=1;$('d0').onclick=()=>setDim(0);$('d1').onclick=()=>setDim(1);
$('lvl').onchange=()=>{level(+$('lvl').value);goTo(ST.tx,null,ST.tz,0);$('lvl').blur()};
// ---------- старт
img.onload=async()=>{fit();mkCat();init3();HM=await unz(OW_H);IM=await unz(OW_I);
 const c=D.cands[0];cat.value='cand';ST.s=.4;ST.cx=c[0];ST.cz=c[2];refresh();goTo(c[0],c[1],c[2],1);ST.s=2;draw()};
TER.onload=()=>{TX=true;img.src=MAP};TER.src="assets/terrain.png";addEventListener('resize',()=>{fit();draw()});
