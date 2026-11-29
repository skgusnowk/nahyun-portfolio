(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const projects=window.PROJECTS, media=window.MEDIA;
// Start muted videos automatically when they enter view; pause outside the viewport.
// Browsers generally allow muted autoplay but can override it through user settings.
const videoObserver = new IntersectionObserver(entries => {
  for(const entry of entries){
    const v=entry.target;
    if(entry.isIntersecting && !v.closest('.hidden')){
      v.muted=true;
      v.play().catch(()=>{});
    }else{
      v.pause();
    }
  }
}, {threshold:0.12, rootMargin:'100px 0px'});
function prepareAutoVideos(scope=document){
  scope.querySelectorAll('video').forEach(v=>{
    v.muted=true;
    v.defaultMuted=true;
    v.loop=true;
    v.autoplay=true;
    v.playsInline=true;
    v.setAttribute('muted','');
    v.setAttribute('loop','');
    v.setAttribute('autoplay','');
    v.setAttribute('playsinline','');
    if(!v.dataset.autowatched){ v.dataset.autowatched='1'; videoObserver.observe(v); }
  });
}

const titles={memoria:'MEMORIA',standdown:'STAND DOWN',schrodinger:'SCHRÖDINGER’S CURIOSITY',stockwave:'STOCKWAVE',panopticon:'PANOPTICON',vfx:'REAL-TIME VFX',modeling:'3D MODELING & TEXTURING',illustration:'2D ART & ILLUSTRATION',vaast:'VAAST LAB',inman:'INMAN LAB'};
const workOrder=['memoria','schrodinger','stockwave','standdown','panopticon'];
const archiveOrder=['vfx','modeling','illustration'];
const practices=['INTERACTION DESIGN','CREATIVE CODING','HUMAN PERCEPTION','VISUAL STORYTELLING','PHYSICAL PLAY','RESEARCH PRACTICE'];
const matches={'0|1':['memoria','panopticon','schrodinger'],'0|2':['memoria','standdown','panopticon'],'0|3':['panopticon','schrodinger','illustration'],'0|4':['stockwave','schrodinger','memoria'],'0|5':['memoria','vaast','panopticon'],'1|2':['memoria','vaast','vfx'],'1|3':['vfx','schrodinger','modeling'],'1|4':['schrodinger','stockwave','vfx'],'1|5':['vaast','memoria','inman'],'2|3':['standdown','illustration','panopticon'],'2|4':['memoria','standdown','stockwave'],'2|5':['vaast','inman','memoria'],'3|4':['schrodinger','stockwave','illustration'],'3|5':['illustration','panopticon','inman'],'4|5':['stockwave','vaast','modeling']};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
const lookup=(key,frag)=>media[key]?.find(x=>x.src.toLowerCase().endsWith('/'+frag.toLowerCase()+'.png'))||media[key]?.find(x=>x.src.toLowerCase().includes('/'+frag.toLowerCase()+'.'));
const source=(key,term)=>media[key]?.find(x=>x.src.toLowerCase().includes(term.toLowerCase()))?.src||'';
let current='home',previous='work',selected='memoria';
let stopFilmstrip=()=>{};
function show(page){
 if(page!=='case')stopFilmstrip();
 if(page==='about') checkCV();
 if(page==='case'){ $('#case').classList.remove('hidden'); $$('.screen').forEach(e=>e.classList.add('hidden')); }
 else{ $$('.screen').forEach(e=>e.classList.toggle('hidden',e.id!==page)); $('#case').classList.add('hidden'); }
 current=page;$$('.site-head nav button').forEach(b=>b.classList.toggle('active',b.dataset.nav===page));window.scrollTo(0,0);
 if(page==='archive'){prepareAutoVideos($('#archive'));}
 if(page!=='case')$$('#case video').forEach(v=>v.pause());
 prepareAutoVideos(document.querySelector(page==='case'?'#case':'#'+page));
}
$$('[data-nav]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.nav)));
const chosenJamo=new Set();$$('[data-jamo]').forEach(b=>b.addEventListener('click',()=>{
const i=+b.dataset.jamo;chosenJamo.has(i)?chosenJamo.delete(i):chosenJamo.add(i);b.classList.toggle('picked',chosenJamo.has(i));$('#jo').textContent=chosenJamo.has(0)&&chosenJamo.has(1)?'조':'·';$('#hap').textContent=[2,3,4].every(x=>chosenJamo.has(x))?'합':'·';$('#jamo-hint').textContent=chosenJamo.size===5?'조합 / FORMED IN BETWEEN.':`${chosenJamo.size} / 5 COMPONENTS`; }));
$('#jamo-clear').addEventListener('click',()=>{chosenJamo.clear();$$('[data-jamo]').forEach(b=>b.classList.remove('picked'));$('#jo').textContent='·';$('#hap').textContent='·';$('#jamo-hint').textContent='SELECT COMPONENTS TO FORM 조합.'});
function practiceUpdate(){const a=+$('#range-a').value,b=+$('#range-b').value;const left=$('.orb-a'),right=$('.orb-b');if(left&&right){const d=Math.abs(a-b);left.style.transform=`translateX(${-32-d*3}%) translateY(${(a-2.5)*2}px) rotate(${a*9}deg)`;right.style.transform=`translateX(${32+d*3}%) translateY(${(b-2.5)*-2}px) rotate(${-b*9}deg)`;left.style.opacity=String(.76+a*.025);right.style.opacity=String(.73+b*.03)}$('#field-a').innerHTML=esc(practices[a]).replace(' ','<br>');$('#field-b').innerHTML=esc(practices[b]).replace(' ','<br>');const ids=a===b?[]:matches[[a,b].sort((x,y)=>x-y).join('|')]||[];$('#sai-number').textContent=ids.length.toString().padStart(2,'0')+' / CONNECTED WORKS';$('#sai-results').innerHTML=ids.length?ids.map((k,i)=>`<button data-project="${k}"><span class="label">0${i+1} / ${esc(projects[k].type)}</span><strong>${esc(projects[k].name)} ↗</strong><small>${esc(projects[k].headline)}</small></button>`).join(''):'<p>Choose two different practices to discover connections.</p>'};
$('#range-a').addEventListener('input',practiceUpdate);$('#range-b').addEventListener('input',practiceUpdate);practiceUpdate();
function coverHTML(key){
if(key==='schrodinger')return `<img class="bg" src="assets/schrodinger/gametitile_background.gif" alt="Animated game title background"><img class="logo-overlay" src="assets/schrodinger/logo.png" alt="Schrödinger’s Curiosity title logo">`;
let src=key==='standdown'?'assets/stand-down/StandDown_Logo.png':key==='stockwave'?'assets/stockwave/stockwave-logo-cutout.png':key==='memoria'?'assets/memoria/MEMORIA_THUMBNAIL.png':'assets/panopticon/PANOPTICON_LOGO.png';
return `<img src="${src}" alt="${esc(titles[key])} preview">`;
}
function selectWork(k){selected=k;$$('.work-list button').forEach(b=>b.classList.toggle('active',b.dataset.select===k));$('#work-preview-art').className='work-preview-art'+(k==='schrodinger'?' is-animated':'');$('#work-preview-art').innerHTML=coverHTML(k);$('#work-type').textContent=projects[k].type;$('#work-note').textContent=projects[k].headline;}
$('#work-list').innerHTML=workOrder.map((k,i)=>`<button data-select="${k}"><span class="idx">0${i+1}</span><strong>${esc(projects[k].name)}</strong><span>↗</span></button>`).join('');
$$('[data-select]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.select;if(k===selected)openProject(k);else selectWork(k)}));selectWork('memoria');$('#work-open').addEventListener('click',()=>openProject(selected));
const pixel=k=>k==='schrodinger';
const isPoster=m=>m.poster||'';
function pdfTile(m){
 const src=esc(m.src), cap=esc(m.caption);
 return `<figure class="media-tile pdf wide-media"><div class="pdf-head"><strong>${cap}</strong><a href="${src}" target="_blank" rel="noopener">Open PDF ↗</a><a href="${src}" download>Download ↓</a></div><iframe src="${src}#view=FitH&toolbar=1" title="${cap} — embedded PDF" loading="lazy"></iframe><figcaption>Original project document · scroll within the viewer. <a href="${src}" target="_blank" rel="noopener">Open separately if your browser does not display PDFs.</a></figcaption></figure>`;
}
function enlargedImage(m,key){
 return m.type==='image' && ((key==='memoria' && (m.group==='results'||(m.group==='data'&&!m.code))) || key==='illustration' || (key==='schrodinger' && m.group==='production') || key==='stockwave' || key==='standdown' || (key==='panopticon' && ['production','ui','art'].includes(m.group)));
}
function tile(m,key){
 const c=esc(m.caption),src=esc(m.src), extra=(m.wide?' wide-media':'')+(m.compact?' compact-media':'')+(m.pixelMotion?' pixel-motion':'')+(m.planned?' planned-media':'')+(m.code?' code-media':'');
 if(m.type==='pdf')return pdfTile(m);
 if(m.type==='video')return `<figure class="media-tile${extra}"><video controls muted autoplay loop playsinline preload="metadata" ${m.poster?`poster="${esc(m.poster)}"`:''} src="${src}"></video><figcaption>${c}</figcaption>${m.planned?'<p class="media-missing hidden">Gameplay video will appear when the file is added.</p>':''}</figure>`;
 const enlarged=enlargedImage(m,key);
 const dataScroll=key==='memoria'&&m.group==='data'&&!m.code;
 const image=`<img class="${enlarged?'inline-art':'zoomable'} ${pixel(key)&&!enlarged?'pixel':''}" src="${src}" alt="${c}" loading="lazy"${enlarged?'':` data-zoom="${src}" data-caption="${c}"`}${m.fallbacks?` data-fallbacks="${esc(JSON.stringify(m.fallbacks))}"`:''}>`;
 return `<figure class="media-tile${extra}${enlarged?' readable-image':''}">${dataScroll?`<div class="csv-image-scroll" tabindex="0" role="region" aria-label="Round-level data table; scroll horizontally on narrow screens">${image}</div>`:image}<figcaption>${c}</figcaption>${m.planned?'<p class="media-missing hidden">This image will appear when the file is added.</p>':''}</figure>`;
}
function mediaPanel(key,group){
 const featured={memoria:['MEMORIA_THUMBNAIL.png'],standdown:['STANDDOWN_FullGameplay.mp4','StandDown_Logo.png'],schrodinger:['gametitile_background.gif','logo.png'],vfx:[],modeling:['3DModeling_Snorlax3.png'],illustration:['2D_Characters.jpg']};
 const items=(media[key]||[]).filter(m=>m.group===group&&!(featured[key]||[]).some(f=>m.src.endsWith('/'+f)));
 if(!items.length)return '';
 const primary=items.filter(m=>!m.compact), compact=items.filter(m=>m.compact);
 return `<div class="media-module"><div class="media-gallery${primary.length===1?' single':''}">${primary.map(m=>tile(m,key)).join('')}</div>${compact.length?`<div class="asset-grid">${compact.map(m=>tile(m,key)).join('')}</div>`:''}</div>`;
}
function chapterHTML(section,k,i){
 const header=`<div class="chapter-text"><span class="label">${esc(section.tag)}</span><h3>${esc(section.title)}</h3><p>${rich(section.body)}</p></div>`;
 if(k==='memoria'&&section.group==='iteration'){
  const items=(media.memoria||[]).filter(x=>x.group==='iteration');
  const before=items.find(x=>x.src.endsWith('MEMORIA_ORIGINAL_INTERFACE.png')),after=items.find(x=>x.src.endsWith('MEMORIA_ACCESSIBLE_INTERFACE.png'));
  if(before&&after)return `<article class="chapter iteration-feature" id="section-${k}-${i}">${header}<div class="iteration-showcase"><div class="comparison-heading"><strong>ACTUAL PROTOTYPE ITERATION</strong><span>EARLY DESIGN → REVISED ACCESSIBLE INTERFACE</span></div><div class="comparison-grid"><figure class="comparison-image"><div class="compare-top"><span>01 / BEFORE</span><strong>EARLY RECONSTRUCTION UI</strong></div><img src="${esc(before.src)}" alt="Original reconstruction interface" loading="lazy"><figcaption>Original · text-labeled rectangular controls</figcaption></figure><figure class="comparison-image"><div class="compare-top"><span>02 / AFTER</span><strong>ACCESSIBILITY OPTIONS ENABLED</strong></div><img src="${esc(after.src)}" alt="Revised interface with shape icons and color labels" loading="lazy"><figcaption>Revised · shape icons, color labels and flexible settings</figcaption></figure></div><p class="comparison-footnote">Informal peer feedback, not formal participant testing. My friend did not personally struggle with the original interface.</p></div></article>`;
 }
 if(k==='vfx'&&section.group==='effects')return `<article class="chapter visual-chapter vfx-filmstrip-section" id="section-${k}-${i}">${header}<div class="filmstrip-toolbar"><span class="label">09 UNITY MOTION STUDIES / AUTO SCROLL</span><div class="filmstrip-buttons"><button class="light-button filmstrip-toggle" aria-label="Pause automatic scrolling">PAUSE</button><button class="light-button filmstrip-prev" aria-label="Previous VFX video">←</button><button class="light-button filmstrip-next" aria-label="Next VFX video">→</button></div></div><div class="vfx-filmstrip" tabindex="0" aria-label="Nine Unity VFX videos — scroll horizontally">${(media.vfx||[]).map(m=>tile(m,k)).join('')}</div><p class="label filmstrip-hint">AUTO SCROLL · HOVER TO PAUSE · SWIPE OR USE THE ARROWS</p></article>`;
 const body=section.group==='none'?'':mediaPanel(k,section.group);
 return `<article class="chapter ${body?'visual-chapter':'text-chapter'} group-${esc(section.group)}" id="section-${k}-${i}">${header}${body?`<div class="chapter-media">${body}</div>`:''}</article>`;
}
function metaHTML(p){
 const m=p.meta;if(!m)return `<div class="role-line"><span class="label">MY ROLE</span><strong>${esc(p.role)}</strong></div>`;
 const fields=[['Date',m.date],['Type',m.type],['Role',p.role],['Tools',m.tools],['Skills',m.skills],['Team Size',m.teamSize===1?'1 · Solo project':String(m.teamSize)]];
 if(m.team)fields.push(['Team',m.team]);if(m.completion)fields.push(['Expected Completion',m.completion]);
 let people=m.collaborators?.length?`<div class="collaborator-block"><span class="label">COLLABORATORS</span><ul>${m.collaborators.map(a=>`<li><strong>${esc(a.name)}</strong><span>${esc(a.role)}</span></li>`).join('')}</ul></div>`:'';
 return `<dl class="project-meta">${fields.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${people}`;
}
function heroMedia(k){
if(k==='panopticon')return `<div class="hero-media panopticon-logo-hero"><img src="assets/panopticon/PANOPTICON_LOGO.png" alt="Panopticon game logo · team project identity"></div>`;
if(k==='schrodinger')return `<div class="hero-media"><img class="animated-bg" src="assets/schrodinger/gametitile_background.gif" alt="Animated pixel-art title background"><img class="logo-overlay" src="assets/schrodinger/logo.png" alt="Game title logo"></div>`;
if(k==='vfx')return `<div class="hero-media"><video src="assets/vfx/vfx_portal.mp4" poster="assets/vfx/vfx_portal-poster.jpg" muted autoplay loop playsinline controls preload="metadata"></video></div>`;
if(k==='standdown')return `<div class="hero-media"><video src="assets/stand-down/STANDDOWN_FullGameplay.mp4" poster="assets/stand-down/STANDDOWN_FullGameplay-poster.jpg" controls muted autoplay loop playsinline preload="metadata"></video></div>`;
if(k==='vaast'||k==='inman')return '';
let src=k==='stockwave'?'assets/stockwave/stockwave-logo-cutout.png':k==='memoria'?'assets/memoria/MEMORIA_THUMBNAIL.png':k==='modeling'?'assets/modeling/3DModeling_Snorlax3.png':'assets/illustration/2D_Characters.jpg';
return `<div class="hero-media"><img src="${src}" alt="${esc(projects[k].name)} main visual"></div>`;
}
function mainLink(p){return p.link?`<a class="dark-button" href="${esc(p.link[1])}" target="_blank" rel="noopener">${esc(p.link[0])}</a>`:''}
function introMediaHTML(m,k){if(!m)return '';return `<div class="case-intro-media">${tile({...m,type:m.type||((m.src||'').match(/\.(png|jpe?g|webp|gif)$/i)?'image':'video'),wide:true},k)}</div>`;}
function reflectionHTML(p){if(!p.reflection)return '';const r=p.reflection;return `<section class="project-reflection"><span class="label">${r.ongoing?'CURRENT PROGRESS':'PROJECT REFLECTION'}</span><h3>${r.ongoing?'Work in progress.':'Reflection & next steps.'}</h3><div class="reflection-grid">${[[r.ongoing?'WHAT I HAVE LEARNED SO FAR':'WHAT I LEARNED',r.learned],[r.ongoing?'CURRENT LIMITATIONS':'LIMITATIONS',r.limits],[r.ongoing?'NEXT MILESTONE':'WHAT’S NEXT',r.next]].map(([label,body])=>`<article><h4>${label}</h4><p>${rich(body)}</p></article>`).join('')}</div></section>`;}
function openProject(k){
 const p=projects[k];if(!p)return;stopFilmstrip();previous=current==='case'?previous:current;
 const all=media[k]||[], assigned=new Set(p.sections.map(s=>s.group));
 const unassigned=all.filter(m=>!assigned.has(m.group)&&!(k==='panopticon'&&m.group==='team'));
 const appendix=unassigned.length?`<section class="chapter visual-chapter"><div class="chapter-text"><span class="label">SUPPORTING MATERIAL</span><h3>Additional work.</h3></div><div class="media-gallery">${unassigned.map(m=>tile(m,k)).join('')}</div></section>`:'';
 const noArtwork=k==='vaast'||k==='inman';
 $('#case').className='case-screen case-'+k;
 const back=previous==='archive'?'ARCHIVE':previous==='research'?'RESEARCH':previous==='sai'?'SAI':'WORK';
 $('#case-content').innerHTML=`<div class="case-top"><span class="label">${esc(p.kicker)}</span><button id="back-case" class="light-button">← BACK TO ${back}</button></div><div class="case-hero"><div class="case-headline"><span class="label">${esc(p.type)}</span>${p.meta?.status?`<span class="project-status">IN DEVELOPMENT</span>`:''}<h1>${esc(p.name)}</h1><h2>${esc(p.headline)}</h2><p>${rich(p.intro)}</p>${metaHTML(p)}${mainLink(p)}</div>${noArtwork?'':`<div class="case-hero-art">${heroMedia(k)}<p class="label">${k==='panopticon'?'PROJECT IDENTITY / TEAM LOGO':k==='standdown'?'GAMEPLAY / TEAM BUILD':k==='vfx'?'UNITY / PORTAL REAL-TIME STUDY':'SELECTED PROJECT WORK'}</p></div>`}</div><div class="case-intro${p.introMedia?' with-media':''}"><div><span class="label">CONTEXT / DESIGN INTENT</span>${String(p.lead).split(/\n\n/).map(par=>`<p class="case-intro-paragraph">${rich(par)}</p>`).join('')}</div>${p.introMedia&&k!=='schrodinger'?introMediaHTML(p.introMedia,k):''}</div>${k==='schrodinger'&&p.introMedia?`<section class="schrodinger-gameplay"><span class="label">GAMEPLAY / COLLABORATIVE TEAM BUILD</span>${introMediaHTML(p.introMedia,k)}</section>`:''}<div class="case-chapters">${p.sections.map((s,i)=>chapterHTML(s,k,i)).join('')}</div>${appendix}${reflectionHTML(p)}`;
 $('#back-case').addEventListener('click',()=>show(previous));
 // Match both board photographs by intrinsic aspect ratio, without cropping.
 if(k==='stockwave'){
  const board=$('#case .group-board .media-gallery');
  const images=board?[...board.querySelectorAll('figure > img')]:[];
  if(images.length===2){
   const fit=()=>{
    if(images.every(im=>im.naturalWidth>0&&im.naturalHeight>0)){
     board.style.setProperty('--board-ratio-a',`${images[0].naturalWidth/images[0].naturalHeight}fr`);
     board.style.setProperty('--board-ratio-b',`${images[1].naturalWidth/images[1].naturalHeight}fr`);
    }
   };
   images.forEach(im=>im.addEventListener('load',fit,{once:true}));fit();
  }
 }

 $('#case').querySelectorAll('.planned-media img,.planned-media video').forEach(el=>{
   const fallbacks=el.dataset.fallbacks?JSON.parse(el.dataset.fallbacks):[];
   const reveal=()=>{if(fallbacks.length){const next=fallbacks.shift();el.src=next;if(el.hasAttribute('data-zoom'))el.dataset.zoom=next;return;}el.classList.add('hidden');el.closest('figure').querySelector('.media-missing')?.classList.remove('hidden');};
   el.addEventListener('error',reveal);
   if(el.tagName==='IMG'&&el.complete&&!el.naturalWidth)reveal();
   if(el.tagName==='VIDEO'&&el.error)reveal();
 });
 show('case');
 if(k==='vfx'){
  const strip=$('.vfx-filmstrip'), prev=$('.filmstrip-prev'), next=$('.filmstrip-next'), toggle=$('.filmstrip-toggle');
  const step=()=>strip.querySelector('.media-tile').getBoundingClientRect().width+parseFloat(getComputedStyle(strip).gap||'0');
  const max=()=>Math.max(0,strip.scrollWidth-strip.clientWidth);
  const sync=()=>{prev.disabled=strip.scrollLeft<=2;next.disabled=strip.scrollLeft>=max()-2;};
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches, hovering=false, resumeAt=0, last=0, fraction=0, direction=1, frame=0, touching=false;
  const updateToggle=()=>{toggle.textContent=paused?'PLAY':'PAUSE';toggle.setAttribute('aria-label',paused?'Start automatic scrolling':'Pause automatic scrolling');};
  const defer=()=>{resumeAt=performance.now()+3500;fraction=0;};
  toggle.addEventListener('click',()=>{paused=!paused;resumeAt=0;updateToggle();});
  prev.addEventListener('click',()=>{defer();direction=-1;strip.scrollBy({left:-step(),behavior:'smooth'});});
  next.addEventListener('click',()=>{defer();direction=1;strip.scrollBy({left:step(),behavior:'smooth'});});
  strip.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovering=true;});
  strip.addEventListener('pointerleave',()=>{hovering=false;});
  strip.addEventListener('pointerdown',()=>{touching=true;defer();});
  const release=()=>{if(touching){touching=false;defer();}};
  window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
  strip.addEventListener('wheel',defer,{passive:true});strip.addEventListener('keydown',defer);
  strip.addEventListener('scroll',sync,{passive:true});sync();updateToggle();
  function tick(now){
   const dt=last?Math.min(50,now-last):0;last=now;
   const rect=strip.getBoundingClientRect(), limit=max();
   if(!paused&&!hovering&&!touching&&!strip.contains(document.activeElement)&&!document.hidden&&now>=resumeAt&&rect.bottom>0&&rect.top<innerHeight&&limit>2){
    if(direction>0&&strip.scrollLeft>=limit-1){direction=-1;resumeAt=now+1200;fraction=0;}
    else if(direction<0&&strip.scrollLeft<=1){direction=1;resumeAt=now+1200;fraction=0;}
    else{fraction+=dt*.045;const pixels=Math.floor(fraction);if(pixels){strip.scrollLeft=Math.max(0,Math.min(limit,strip.scrollLeft+direction*pixels));fraction-=pixels;}}
   }
   frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
  stopFilmstrip=()=>{cancelAnimationFrame(frame);window.removeEventListener('pointerup',release);window.removeEventListener('pointercancel',release);stopFilmstrip=()=>{};};
 }
}
let cvChecked=false;
async function checkCV(){
 if(cvChecked)return;cvChecked=true;
 const links=[...document.querySelectorAll('[data-cv]')], state=document.querySelector('#cv-state');
 if(!links.length)return;
 // File existence checks need a web server. For file://, leave direct links usable.
 if(location.protocol==='file:'){state.textContent='Academic CV · PDF';return;}
 try{const response=await fetch(links[0].href,{method:'HEAD',cache:'no-store'});if(!response.ok||!(response.headers.get('content-type')||'').includes('pdf'))throw Error('not available');state.textContent='Academic CV · PDF';}
 catch{state.textContent='CV PDF · awaiting upload';links.forEach(a=>{a.setAttribute('aria-disabled','true');a.addEventListener('click',e=>e.preventDefault());});}
}
document.addEventListener('click',ev=>{
 const projectBtn=ev.target.closest('[data-project]');if(projectBtn){openProject(projectBtn.dataset.project);return}
 const img=ev.target.closest('[data-zoom]');if(img){$('#lightbox-image').src=img.dataset.zoom;$('#lightbox-image').alt=img.alt;$('#lightbox-caption').textContent=img.dataset.caption;$('#lightbox').classList.remove('hidden')}
});
$('#lightbox-close').addEventListener('click',()=>$('#lightbox').classList.add('hidden'));
$('#lightbox').addEventListener('click',e=>{if(e.target.id==='lightbox')$('#lightbox').classList.add('hidden')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#lightbox').classList.add('hidden')});
show('home');
})();
