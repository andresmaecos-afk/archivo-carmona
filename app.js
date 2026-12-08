(()=>{
const KEY='dlg_a4',API='https://tikwm.com/api',U='dlg_carmona5';
const q=i=>document.getElementById(i);
const enc=encodeURIComponent;
const nf=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+'M':n>=1e3?(n/1e3).toFixed(1).replace('.0','')+'k':''+(n||0);
const fd=t=>{try{return new Date(t*1000).toLocaleDateString('es-MX',{day:'2-digit',month:'short',year:'numeric'})}catch(e){return''}};
const W=u=>'https://images.weserv.nl/?url='+enc(u.replace(/^https?:\/\//,''))+'&output=jpg&w=1000&q=85';
const CP=u=>'https://corsproxy.io/?url='+enc(u);
const AO=u=>'https://api.allorigins.win/raw?url='+enc(u);
const AV='https://p16-common-sign.tiktokcdn-us.com/tos-alisg-avt-0068/f9874beed9edc305c0c7c9e04f358e49~tplv-tiktokx-cropcenter:1080:1080.jpeg?dr=9640&refresh_token=3e3395d6&x-expires=1796882400&x-signature=gnKIx3H6ej3D5mf2J%2FLlVNIME6U%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=useast8';
const IMG1='https://p16-common-sign.tiktokcdn-us.com/tos-alisg-i-photomode-sg/8d82a1a67c4142ea89bcc6076d28c1a1~tplv-photomode-image.jpeg?dr=9616&x-expires=1796882400&x-signature=%2Fsq67xhk0NWLRJftnXQG16wqcCA%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=9b759fb9&idc=useast8&ftpl=1';
const B='https://p16-common-sign.tiktokcdn-us.com/tos-alisg-i-photomode-sg/';
const Q='~tplv-photomode-image.jpeg?dr=9616&x-expires=1796882400&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=9b759fb9&idc=useast8&ftpl=1';
const IMGS=['fc88344d3d194bb3be775aceb5ee21f7'+Q+'&x-signature=v0%2BBLA%2BRhb1pYYTpbOASt9d012E%3D','0e550bd720b947ec8afed506f94bd951'+Q+'&x-signature=jP%2BBOSHFE3ZqU3kF52CvnxlRHiQ%3D','d43f63519fda4044acf6eaab57b8c64f'+Q+'&x-signature=6kjjBmVEgjj7Jiz42IPxyjUlh9I%3D','b5188e06d9e34cbbafd4cc3d5bb11667'+Q+'&x-signature=NULIXsST4Cd8C0Ck%2F8xLF15jrPI%3D','23560f22aff74f0f8e60c3ee0ad53f7e'+Q+'&x-signature=NziCumy2umDuwLi6v092Jxe9Jok%3D','670d1ae88197409abd47d2d2e9f2bc0f'+Q+'&x-signature=f3WBaas9pPMEYbJ3lbH3biH2BEQ%3D'].map(x=>B+x);
const SC='https://p19-common-sign.tiktokcdn-us.com/tos-alisg-p-0037/oAucrFBRcDrYFCENxgnFAhpZQfHG9fBEgnQY2B~tplv-tiktokx-cropcenter-q:300:400:q70.jpeg?dr=8596&x-expires=1796796000&x-signature=9X7rHzwfyn53SzYlUrsiiSOzG4Y%3D&t=bacd0480&ps=933b5bde&shp=d05b14bd&shcp=1d1a97fc&idc=useast5&biz_tag=tt_video&s=AWEME_DETAIL&sc=cover';
const SP='https://v16m-perf.tiktokcdn-us.com/76d5f42eb15873b5c5f46afd3efb2169/6b17f1c8/video/tos/useast8/tos-useast8-ve-0068c799-tx2/okJgijYGAeNE2rcrRauBBMhp1EETIIFXT0lFfD/?a=0&mime_type=video_mp4&vvpl=1&l=20261208060205E1D5C1AA1CB6332179BB&btag=e000b0000';
const SEED={pr:{nk:'𝓔𝓼𝓽𝓻𝓮𝓵𝓵𝓪',sg:'⭐ig:hi_sarahi00',fo:1355,fg:92,lk:5192},
st:[{id:'7716745620685327668',ty:'video',cv:SC,pl:SP,mu:'original sound - onedivsjus_',vw:71,lk:23,ct:1796694862,sn:false}],
po:[{id:'7716784160035212551',ty:'photo',im:[IMG1],cv:IMG1,ti:'#tiktok #Viral #parati',mu:'original sound - olv_alejandro',vw:11,lk:8,cm:2,sh:2,ct:1796703837},
{id:'7670890054448975112',ty:'photo',im:IMGS,cv:IMGS[0],ti:'por si se quieren mudar de planeta🫰 #parati #fyp #Viral #aguascalientes',mu:'original sound - TONY VILLASANA',vw:35909,lk:4252,cm:123,sh:54,ct:1786018276}],ls:0};
let s=load(),sort='new',ft='',vv=null,tts=null,dlm=false,pk=new Set(),busy=false;

function im(el,u,cb){if(!u||!el)return;const L=[W(u),CP(u),AO(u),u];let i=0;el.referrerPolicy='no-referrer';const nx=()=>{if(i>=L.length){cb&&cb();return}el.src=L[i++]};el.onerror=nx;nx()}
function vd(el,u){if(!u||!el)return;const L=[CP(u),AO(u),u];let i=0;const nx=()=>{if(i>=L.length)return;el.src=L[i++]};el.onerror=nx;nx()}
const ext=u=>(String(u).match(/\.(mp4|jpe?g|png|webp)/i)||[,'jpg'])[1].toLowerCase().replace('jpeg','jpg');
const sl=ms=>new Promise(r=>setTimeout(r,ms));
async function save(u,n){for(const x of [W(u),CP(u),AO(u),u]){try{const r=await fetch(x);if(!r.ok)continue;const b=await r.blob();if(b.size<800)continue;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return true}catch(e){}}window.open(u,'_blank');return false}
function load(){try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);o.st=o.st||[];o.po=o.po||[];return o}}catch(e){}const o=JSON.parse(JSON.stringify(SEED));saveLS(o);return o}
function saveLS(o=s){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function toast(m,ok){q('toastTxt').textContent=m;q('toastTxt').className=ok?'ok':'';q('toast').classList.add('on');clearTimeout(window._t);window._t=setTimeout(()=>q('toast').classList.remove('on'),3200)}

function head(){const p=s.pr;q('hn').textContent=p.nk;q('bio').textContent=p.sg;q('sf').textContent=nf(p.fg);q('sg2c').textContent=nf(p.fo);q('slk').textContent=nf(p.lk);q('cst').textContent=s.st.length;q('cpo').textContent=s.po.length;q('ls').textContent=s.ls?'act. '+new Date(s.ls).toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'}):'archivo inicial'}
function stories(){const r=q('rail');r.innerHTML='';q('stn').textContent=s.st.length?'· '+s.st.length:'';if(!s.st.length){r.innerHTML='<div class="em" style="flex:1">Sin historias activas.</div>';return}
s.st.slice().sort((a,b)=>b.ct-a.ct).forEach((x,i)=>{const b=document.createElement('button');b.className='st '+(x.sn?'sn':'un');b.innerHTML='<div class="ph"><img alt=""><span class="tg">'+(x.ty==='video'?'video':'foto')+'</span></div><div class="lb">'+fd(x.ct)+'</div>';im(b.querySelector('img'),x.cv,()=>b.querySelector('.ph').style.opacity=.3);b.onclick=()=>openSt(i);r.appendChild(b)})}
function grid(){const g=q('grid');g.innerHTML='';g.classList.toggle('dlm',dlm);let L=s.po.slice();if(ft.trim()){const k=ft.toLowerCase();L=L.filter(p=>(p.ti||'').toLowerCase().includes(k))}L.sort((a,b)=>sort==='top'?b.lk-a.lk:b.ct-a.ct);q('pon').textContent='· '+L.length;if(!L.length){g.innerHTML='<div class="em" style="grid-column:1/-1">Nada por aquí.</div>';return}
L.forEach(p=>{const c=document.createElement('div');c.className='cd'+(pk.has(p.id)?' pk':'');const n=(p.im||[]).length;
c.innerHTML='<div class="tp">'+(n>1?'<span class="bg"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>'+n+'</span>':'')+(p.ty==='video'?'<span class="bg">video</span>':'')+'</div><div class="sl"><svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg></div><img alt=""><div class="bt"><p>'+(p.ti||'sin descripción').replace(/[<>]/g,'')+'</p><div class="m"><span>♥ '+nf(p.lk)+'</span><span>'+nf(p.vw)+'</span></div></div>';
im(c.querySelector('img'),p.cv||(p.im||[])[0],()=>c.style.opacity=.45);
c.onclick=()=>{if(dlm){if(pk.has(p.id))pk.delete(p.id);else pk.add(p.id);c.classList.toggle('pk');q('dlc').textContent=pk.size;return}openPo(s.po.indexOf(p))};g.appendChild(c)})}
function render(){head();stories();grid();q('dlc').textContent=pk.size}

function view(h){q('main').classList.add('hd3');const v=q('viewer');v.classList.remove('hd3');v.innerHTML=h;scrollTo({top:0,behavior:'smooth'})}
function close(){if(tts){tts.pause();tts=null}const v=document.querySelector('#viewer video');if(v)v.pause();q('viewer').classList.add('hd3');q('viewer').innerHTML='';q('main').classList.remove('hd3');vv=null}

function openSt(i){const L=s.st.slice().sort((a,b)=>b.ct-a.ct);if(!L[i])return;L[i].sn=true;saveLS();vv={k:'st',i,L};drawSt()}
function drawSt(){const i=vv.i,L=vv.L,x=L[i];
const bars=L.map((_,j)=>'<i><b style="width:'+(j<i?100:0)+'%"></b></i>').join('');
view('<div class="vb"><span class="t">Historia '+(i+1)+' de '+L.length+' · '+fd(x.ct)+'</span><button class="ib" id="vdl" aria-label="Descargar"><svg viewBox="0 0 24 24"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16"/></svg></button><button class="ib" id="vcl"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="sg2"><div class="pg">'+bars+'</div><button class="nv l" id="vp"></button><button class="nv r" id="vn"></button><button class="aw l" id="vp2"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="aw r" id="vn2"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>'+(x.ty==='video'?'<video id="vm" playsinline autoplay muted></video>':'<img id="vm" alt="">')+'</div><div class="vf"><p>♪ '+(x.mu||'Historia')+'</p><div class="vm"><span><b>'+nf(x.vw)+'</b> vistas</span><span><b>'+nf(x.lk)+'</b> likes</span></div></div>');
q('vcl').onclick=close;q('vdl').onclick=()=>{const u=x.ty==='video'?x.pl:x.cv;save(u,'historia_'+x.id+'.'+ext(u));toast('Descargando…',true)};
const go=d=>{const n=i+d;if(n<0){vv.i=0;drawSt();return}if(n>=L.length){close();return}vv.i=n;L[n].sn=true;saveLS();drawSt()};
q('vp').onclick=()=>go(-1);q('vn').onclick=()=>go(1);q('vp2').onclick=e=>{e.stopPropagation();go(-1)};q('vn2').onclick=e=>{e.stopPropagation();go(1)};
const bar=document.querySelectorAll('.pg b')[i],m=q('vm');
if(x.ty==='video'){vd(m,x.pl);m.addEventListener('timeupdate',()=>{if(m.duration)bar.style.width=Math.min(100,m.currentTime/m.duration*100)+'%'});m.onended=()=>go(1);m.play().catch(()=>{});m.onclick=()=>{m.muted=!m.muted}}
else{im(m,x.cv,()=>toast('Historia sin cargar'));const t0=Date.now();const iv=setInterval(()=>{const p=Math.min(100,(Date.now()-t0)/5000*100);bar.style.width=p+'%';if(p>=100){clearInterval(iv);go(1)}},60)}}

function openPo(i){if(!s.po[i])return;vv={k:'po',i,j:0};drawPo()}
function drawPo(){const p=s.po[vv.i],ims=p.ty==='video'?[]:(p.im||[]),tot=ims.length||1;
const dots=tot>1?'<div class="dt">'+ims.map((_,k)=>'<i class="'+(k===vv.j?'on':'')+'" data-k="'+k+'"></i>').join('')+'</div>':'';
view('<div class="vb"><span class="t">'+fd(p.ct)+' · '+(tot>1?(vv.j+1)+'/'+tot:(p.ty==='video'?'video':'foto'))+'</span><button class="ib" id="vcl"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="sg2">'+(tot>1?'<button class="aw l" id="vp"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>':'')+(p.ty==='video'?'<video id="vm" controls playsinline></video>':'<img id="vm" alt="">')+(tot>1?'<button class="aw r" id="vn"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>':'')+'</div>'+dots+'<div class="vf"><p>'+(p.ti||'sin descripción').replace(/[<>]/g,'')+'</p><div class="vm"><span><b>'+nf(p.lk)+'</b> likes</span><span><b>'+nf(p.cm)+'</b> comentarios</span><span><b>'+nf(p.vw)+'</b> vistas</span></div><div class="vm" style="margin-top:9px"><button class="btn p" id="vdl">'+(tot>1?'Descargar todo ('+tot+')':'Descargar')+'</button><a class="btn g" href="https://www.tiktok.com/@'+U+'/'+(p.ty==='video'?'video':'photo')+'/'+p.id+'" target="_blank" rel="noopener">abrir en TikTok</a></div></div>');
q('vcl').onclick=close;const step=d=>{const n=vv.j+d;if(n<0||n>=tot)return;vv.j=n;drawPo()};
if(q('vp'))q('vp').onclick=()=>step(-1);if(q('vn'))q('vn').onclick=()=>step(1);
document.querySelectorAll('.dt i').forEach(d=>d.onclick=()=>{vv.j=+d.dataset.k;drawPo()});
q('vdl').onclick=async()=>{const us=p.ty==='video'?[p.pl]:ims;toast('Descargando '+us.length+'…',true);for(let k=0;k<us.length;k++){await save(us[k],p.id+'_'+(k+1)+'.'+ext(us[k]));await sl(450)}toast('Listo: '+us.length+' archivos',true)};
const m=q('vm');if(p.ty==='video')vd(m,p.pl);else im(m,ims[vv.j],()=>toast('No cargó. Pulsa Actualizar.'))}

q('bdl').onclick=()=>{dlm=!dlm;q('dlb').classList.toggle('hd3',!dlm);q('bdl').classList.toggle('p',dlm);grid()};
q('bdx').onclick=()=>{dlm=false;pk.clear();q('dlb').classList.add('hd3');q('bdl').classList.remove('p');grid();q('dlc').textContent=0};
async function run(items){if(busy||!items.length)return;busy=true;let d=0;q('bds').disabled=q('bda').disabled=true;for(const it of items){await save(it.u,it.n);d++;q('dlp').style.width=(d/items.length*100)+'%';q('dlc').textContent=d+'/'+items.length;await sl(400)}toast(d+' archivos enviados a descargas',true);q('bds').disabled=q('bda').disabled=false;q('dlp').style.width='0%';busy=false}
const items=p=>p.ty==='video'?[{u:p.pl,n:p.id+'.mp4'}]:(p.im||[]).map((u,i)=>({u,n:p.id+'_'+(i+1)+'.'+ext(u)}));
q('bds').onclick=()=>{const it=s.po.filter(p=>pk.has(p.id)).flatMap(items);if(!it.length)return toast('No has elegido nada');run(it)};
q('bda').onclick=()=>{const it=s.po.flatMap(items).concat(s.st.map((x,i)=>({u:x.ty==='video'?x.pl:x.cv,n:'historia_'+(i+1)+'.'+ext(x.ty==='video'?x.pl:x.cv)})));if(!it.length)return toast('Archivo vacío');toast('Descargando todo ('+it.length+')',true);run(it)};

async function get(p){for(const u of [API+p,CP(API+p),AO(API+p)]){try{const r=await fetch(u,{cache:'no-store'});if(!r.ok)continue;const j=await r.json();if(j&&j.code===0&&j.data)return j.data}catch(e){}}return null}
let syn=false;
async function sync(man){if(syn)return;syn=true;const b=q('bsy');b.disabled=true;let add=0,ok=false;
const info=await get('/user/info?unique_id='+U);
if(info&&info.user){ok=true;s.pr={nk:info.user.nickname||s.pr.nk,sg:info.user.signature??s.pr.sg,fo:info.stats?.followerCount??s.pr.fo,fg:info.stats?.followingCount??s.pr.fg,lk:info.stats?.heartCount??s.pr.lk}}
const stt=await get('/user/story?unique_id='+U);
if(stt&&Array.isArray(stt.videos)){ok=true;stt.videos.forEach(v=>{if(!v||!v.video_id||s.st.some(x=>x.id===v.video_id))return;s.st.push({id:v.video_id,ty:'video',cv:v.cover||v.origin_cover,pl:v.play,mu:v.music_info?.title||'',vw:v.play_count||0,lk:v.digg_count||0,ct:v.create_time||Math.floor(Date.now()/1000),sn:false});add++})}
const ps=await get('/user/posts?unique_id='+U+'&count=35');
if(ps&&Array.isArray(ps.videos)){ok=true;ps.videos.forEach(v=>{if(!v||!v.video_id||s.po.some(x=>x.id===v.video_id))return;const ii=(v.images&&v.images.length)?v.images:(v.cover?[v.cover]:[]);s.po.push({id:v.video_id,ty:(v.play||'').includes('video_mp4')?'video':'photo',im:ii,cv:ii[0]||v.cover,pl:v.play,ti:v.title||'',mu:v.music_info?.title||'',vw:v.play_count||0,lk:v.digg_count||0,cm:v.comment_count||0,sh:v.share_count||0,ct:v.create_time||Math.floor(Date.now()/1000)});add++})}
if(ok)s.ls=Date.now();saveLS();render();
q('sta').innerHTML=ok?'Sincronizado. <b>'+s.po.length+'</b> publicaciones y <b>'+s.st.length+'</b> historias.':'Sin respuesta. El archivo local sigue intacto.';
if(man||add)toast(add?'+'+add+' nuevos':(ok?'Sin novedades':'Sin conexión'),ok);b.disabled=false;syn=false}

q('bsy').onclick=()=>sync(true);
q('sr').oninput=e=>{ft=e.target.value;grid()};
document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{sort=b.dataset.s;document.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b));grid()});
q('bex').onclick=()=>{const b=new Blob([JSON.stringify(s,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='respaldo.json';a.click();toast('Respaldo exportado',true)};
q('brs').onclick=()=>{if(!confirm('¿Borrar el archivo local?'))return;localStorage.removeItem(KEY);s=load();render();toast('Reiniciado')};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&vv)close();if(!vv)return;if(e.key==='ArrowRight'){const b=q('vn');if(b)b.click()}if(e.key==='ArrowLeft'){const b=q('vp');if(b)b.click()}});
window.onerror=(m)=>{const e=q('err');if(e){e.style.display='block';e.textContent='Error: '+m}};
render();sync(false);setInterval(()=>{if(document.visibilityState==='visible')sync(false)},600000);
})();
