'use strict';
const $=s=>document.querySelector(s);
const icons={
 play:'M6 3 21 12 6 21Z',pause:'M5 4h5v16H5zM14 4h5v16h-5z', 
 prev:'M6 5v14M18 5 8 12l10 7Z',next:'M18 5v14M6 5l10 7-10 7Z',
 loop:'M3 10V8q0-3 3-3h14m-3-3 3 3-3 3m4 6v2q0 3-3 3H4m3 3-3-3 3-3',
 sound:'M3 9h4l5-4v14l-5-4H3ZM16 8q3 4 0 8M19 5q5 7 0 14',silent:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m-6 0 6-6',
 full:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5',
 wide:'M2 5h20v14H2zM6 9v6m12 0V9',down:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 keys:'M2 5h20v14H2zM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8',
 close:'M5 5l14 14M5 19 19 5',out:'M5 19 19 5M6 5h13v13',
 git:'M9 22v-4c-4.8 1-4-2.7-6-3M15 22v-4q0-1.3-1-2c7.5-.8 8-8 5-10q.4-2-.3-4C17 2 15.4 3 15 3.5q-3-.8-6 0Q7 2 5.3 2q-.7 2-.3 4c-3 2-2.5 9.2 5 10q-1 .7-1 2',
 box:'M2 5h8l2 3h10v12H2z',
 film:'M3 4h18v16H3zM7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4M7 12h10'
};
function icon(el,name){el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" fill="'+(['play','pause'].includes(name)?'currentColor':'none')+'"><path d="'+icons[name]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(e=>icon(e,e.dataset.icon));
const list=(window.NUPLUS_CATALOG||[]).filter(w=>w.published===true&&w.src), v=$('video'),seek=$('#seek'),menu=$('dialog');
let work,raf,duration,frame,chapters=[];
const pad=n=>String(n).padStart(2,'0');
function tc(s,frames=true){let f=Math.round(s*work.fps),t=Math.floor(f/work.fps);return pad(Math.floor(t/60))+':'+pad(t%60)+(frames?':'+pad(Math.floor(f%work.fps)):'')}
function update(){
 const t=v.currentTime||0;
 $('#counter').textContent=tc(t);
 seek.value=t;seek.setAttribute('aria-valuetext',tc(t));
 $('#timeline').style.setProperty('--pct',Math.min(100,t/duration*100)+'%');
 chapters.forEach((c,i)=>c.el.setAttribute('aria-current',t>=c.time && (!chapters[i+1]||t<chapters[i+1].time)));
}
function state(){
 cancelAnimationFrame(raf);
 const live=!v.paused&&!v.ended;
 $('#deck').classList.toggle('playing',live);
 $('#status').textContent=v.error?'ERROR':v.ended?'END':live?'PLAY':v.currentTime?'PAUSE':'READY';
 icon($('#play'),live?'pause':'play');
 const label=v.error?'重试':live?'暂停':'播放';
 $('#play').title=label+' (空格)';
 for(const el of [$('#screen'),$('#play')])el.setAttribute('aria-label',label);
 function tick(){update();if(!v.paused)raf=requestAnimationFrame(tick)}
 tick()
}
function play(){
 if(v.error){$('#issue').hidden=true;v.load()}
 v.play().catch(e=>{if(e.name!=='AbortError'&&!v.error)warn('无法自动播放，请轻触重试')})
}
function toggle(){v.paused?play():v.pause()}
function warn(msg){$('#issue').textContent=msg;$('#issue').hidden=false}
function jump(t){if(v.readyState||!v.error){v.currentTime=Math.max(0,Math.min(duration,t));update()}}
function step(dir){v.pause();jump((Math.round(v.currentTime*work.fps)+dir)/work.fps)}
function load(i){
 const w=list[i];work=w;v.pause();v.poster=w.poster||'';v.src=w.src;v.load();
 duration=w.duration||1;frame=1/w.fps;
 const valid=Number.isFinite(w.width)&&Number.isFinite(w.height)&&w.width>0&&w.height>0;
 $('#stage').style.aspectRatio=valid?(w.width+' / '+w.height):'16 / 9';
 
 $('#issue').hidden=true;$('#clip').textContent='CUT '+pad(i+1);$('#format').textContent=w.width+'×'+w.height+' · '+w.fps+' FPS';
 $('#count').textContent=pad(i+1)+' / '+pad(list.length);
 $('h1').textContent=w.title;$('#desc').textContent=w.description||'';
 const n=$('#notes');n.href=w.notes||'video.md';n.parentElement.hidden=!w.notes;
 $('#flash-note').hidden=!w.flash;
 for(const b of [$('#screen'),$('#play')]) if(w.flash)b.setAttribute('aria-describedby','flash-note');else b.removeAttribute('aria-describedby');
 
 $('#tools').textContent=[w.subtitle,w.year,...(w.tools||[])].filter(Boolean).join('  /  ');
 $('#source').hidden=!w.source;$('#source').href=w.source||'';$('#save').href=w.src;
 const remote=/^https?:/i.test(w.source);
 $('#filelabel').textContent=remote?'查看工程':'下载工程';
 if(remote){$('#source').removeAttribute('download');$('#source').target='_blank';$('#source').rel='noopener noreferrer'}
 else{$('#source').download='';$('#source').removeAttribute('target')}
 seek.max=duration;seek.step=frame;$('#end').textContent='/ '+tc(duration);
 $('#strip').style.backgroundImage=w.filmstrip?'url("'+w.filmstrip+'")':'none';
 $('#numbers').replaceChildren();
 for(let j=0;j<=5;j++){let n=document.createElement('span');n.textContent=tc(duration*j/5,false);$('#numbers').append(n)}
 $('#chapters').replaceChildren();chapters=(w.chapters||[]).map(c=>{
 const el=document.createElement('button'),ts=document.createElement('span'),arr=document.createElement('i');
 if(w.filmstrip){
  const thumb=document.createElement('i');
  const pos=Math.min(11,Math.floor((c.time+0.75)*12/duration));
  thumb.style.backgroundImage='url("'+w.filmstrip+'")';
  thumb.style.backgroundPosition=pos*100/11+'% 50%';
  el.append(thumb)
 }
 ts.textContent=tc(c.time);icon(arr,'play');el.append(ts,c.title,arr.firstChild);el.onclick=()=>{jump(c.time);play()};$('#chapters').append(el);return {...c,el}
 });
 $('#chapters').hidden=!chapters.length;
 [...$('#queue').children].forEach((el,j)=>el.setAttribute('aria-current',i===j));
 document.title=w.title+' · Nuplus Motion';state();
}
list.forEach((w,i)=>{
 const el=document.createElement('button'),img=document.createElement('img'),num=document.createElement('b');
 el.title=w.title;el.setAttribute('aria-label',w.title);img.src=w.poster||'';img.alt='';img.loading='lazy';num.textContent=pad(i+1);
 el.append(img,num);el.onclick=()=>{if(w!==work){load(i);try{history.replaceState(null,'','#'+encodeURIComponent(w.id))}catch{}}else jump(0);if(innerWidth<901)$('#deck').scrollIntoView({block:'nearest'})};$('#queue').append(el)
});
$('#help').onclick=()=>menu.showModal();$('#close').onclick=()=>menu.close();
menu.onclick=e=>{if(e.target===menu&&e.target.getBoundingClientRect().top>e.clientY)menu.close()};
if(!list.length){$('#empty').hidden=false}else{
 $('main').hidden=false;
 for(const event of ['play','pause','ended','loadedmetadata','seeked'])v.addEventListener(event,state);
 v.addEventListener('playing',()=>$('#issue').hidden=true);
 v.addEventListener('error',()=>{warn('视频未能加载，轻触重试');state()});
 $('#play').onclick=$('#screen').onclick=toggle;
 $('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
 seek.oninput=()=>jump(+seek.value);
 seek.onpointermove=e=>{if(e.pointerType==='touch')return;let p=e.offsetX/seek.clientWidth;$('#hint').hidden=false;$('#hint').style.left='clamp(42px, '+p*100+'%, 100% - 42px)';$('#hint').textContent=tc(p*duration)};
 seek.onpointerleave=()=>$('#hint').hidden=true;
 $('#mute').onclick=()=>{v.muted=!v.muted};
 v.onvolumechange=()=>{icon($('#mute'),v.muted?'silent':'sound');$('#mute').setAttribute('aria-pressed',v.muted)};
 $('#loop').onclick=()=>{v.loop=!v.loop;$('#loop').setAttribute('aria-pressed',v.loop)};
 $('#theater').onclick=()=>$('#theater').setAttribute('aria-pressed',document.body.classList.toggle('theater'));
 $('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else throw Error()}catch{warn('当前浏览器不支持全屏')}};
 document.onfullscreenchange=()=>{v.controls=!!document.fullscreenElement};
 document.addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey||menu.open||(document.fullscreenElement&&e.key.toLowerCase()!=="f"))return;
 if(e.target===seek&&e.key.startsWith('Arrow'))return;
 if(e.key===' '&&e.target.closest('button,a')&&e.target.matches(':focus-visible'))return;
 const cmds={' ':toggle,arrowleft:()=>jump(v.currentTime-1),arrowright:()=>jump(v.currentTime+1),',':()=>step(-1),'.':()=>step(1),l:()=>$('#loop').click(),m:()=>$('#mute').click(),t:()=>$('#theater').click(),f:()=>$('#full').click(),escape:()=>document.body.classList.contains('theater')&&$('#theater').click()};
 const key=e.key.toLowerCase();if(Object.hasOwn(cmds,key)){e.preventDefault();cmds[key]()}
 });
 const selectHash=()=>{const i=list.findIndex(w=>encodeURIComponent(w.id)===location.hash.slice(1));const n=Math.max(0,i);if(work!==list[n])load(n)};
 selectHash();window.addEventListener('hashchange',selectHash);
}
if(location.hostname.toLowerCase()==='laplaceyoung.github.io'&&location.pathname.toLowerCase().startsWith('/nuplus-motion/'))$('#github').hidden=false;
