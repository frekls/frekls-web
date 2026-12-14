(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const kc=n=>n.toLocaleString('cs-CZ')+' Kč';

/* nav */
const nav=$('#nav'), burger=$('#burger');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>10),{passive:true});
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded',false)}));

/* hero words */
requestAnimationFrame(()=>{$$('.hero .slogan .w').forEach((w,i)=>w.style.transitionDelay=(i*0.12)+'s');$('#hero').classList.add('on')});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=((i%3)*0.08)+'s';io.observe(el)});

/* e-mail poskládaný až v prohlížeči – roboti ho v kódu nenajdou */
const MAIL=window.FREKLS_CENY.email.join('@');
$$('.js-mail').forEach(a=>{a.href='mailto:'+MAIL;a.textContent=MAIL});
const loadedAt=Date.now();

/* calculator */
const C=window.FREKLS_CENY, opts=$('#opts'), picked=new Set();
let freq='m';
function pick(id){const s=C.sluzby.find(x=>x.id===id);if(!s)return;if(s.skupina)C.sluzby.filter(x=>x.skupina===s.skupina).forEach(x=>picked.delete(x.id));picked.add(id)}
C.sluzby.forEach(s=>{
  const b=document.createElement('button');b.type='button';b.className='opt';b.dataset.id=s.id;b.setAttribute('aria-pressed','false');
  b.innerHTML=`<span class="bx" aria-hidden="true"></span><span><b>${s.nazev}</b>${s.popis?`<em>${s.popis}</em>`:''}<small>orientačně od ${s.cena?kc(s.cena):'— Kč'} ${s.typ==='mesicne'?'<span class="t-m">měsíčně</span>':'<span class="t-j">jednorázově</span>'}</small></span>`;
  b.addEventListener('click',()=>{if(picked.has(s.id))picked.delete(s.id);else{pick(s.id)}calc();guideReact('premysli')});
  opts.appendChild(b);
});
$$('#freq button').forEach(b=>b.addEventListener('click',()=>{freq=b.dataset.f;$$('#freq button').forEach(x=>x.setAttribute('aria-pressed',x===b));calc()}));
$$('#aipick button').forEach(b=>b.addEventListener('click',()=>$$('#aipick button').forEach(x=>x.setAttribute('aria-pressed',x===b))));
let shown=0;
function animateTo(v){
  const el=$('#total'); if(v===null){el.textContent='— Kč';shown=0;return}
  if(reduce){el.textContent=kc(v);shown=v;return}
  const from=shown,t0=performance.now();
  (function step(t){const p=Math.min(1,(t-t0)/500),e=1-Math.pow(1-p,3);el.textContent=kc(Math.round(from+(v-from)*e));if(p<1)requestAnimationFrame(step)})(t0);
  shown=v;
}
function calc(){
  $$('.opt').forEach(b=>b.setAttribute('aria-pressed',picked.has(b.dataset.id)));
  const sel=C.sluzby.filter(s=>picked.has(s.id)), lines=$('#lines');
  lines.innerHTML=sel.length?sel.map(s=>`<li><span>${s.nazev}</span><b>orientačně od ${s.cena?kc(s.cena):'— Kč'}</b></li>`).join(''):'<li class="empty">Zatím nic nevybráno</li>';
  const monthly=sel.filter(s=>s.typ==='mesicne'), once=sel.filter(s=>s.typ!=='mesicne');
  const known=sel.every(s=>typeof s.cena==='number');
  const onlyOnce=sel.length>0&&monthly.length===0;
  $$('#freq button').forEach(b=>{b.disabled=onlyOnce;b.setAttribute('aria-pressed',!onlyOnce&&b.dataset.f===freq)});
  $('#freqnote').hidden=!onlyOnce;
  let total=null, sub='měsíčně, orientačně';
  if(sel.length&&known){
    const m=monthly.reduce((a,s)=>a+s.cena,0), o=once.reduce((a,s)=>a+s.cena,0);
    const mm=freq==='12'?Math.round(m*(1-C.sleva12mesicu)):m;
    if(m){total=mm;sub=`měsíčně${freq==='12'?' při smlouvě na 12 měsíců':''}${o?' + '+kc(o)+' jednorázově':''}, orientačně`}
    else{total=o;sub='jednorázově, orientačně'}
  } else if(sel.length){sub='přesná cena po domluvě'}
  $('#totalsub').textContent=sub; animateTo(total);
}
$$('[data-pick]').forEach(a=>a.addEventListener('click',()=>{pick(a.dataset.pick);calc()}));
$('#poptavka').addEventListener('submit',e=>{
  e.preventDefault();
  if($('#web').value || Date.now()-loadedAt<4000) return; // robot: vyplnil skryté pole nebo odeslal moc rychle
  const sel=C.sluzby.filter(s=>picked.has(s.id)).map(s=>'- '+s.nazev).join('\n')||'- (nic nevybráno)';
  const f={'m':'Měsíčně','12':'Na 12 měsíců (smlouva na 12 měsíců)'}[freq];
  const ai=$$('#aipick button').find(b=>b.getAttribute('aria-pressed')==='true').textContent;
  const body=`Dobrý den,\n\nchci se domluvit na přesné nabídce.\n\nSlužby:\n${sel}\nFrekvence: ${f}\nAI: ${ai}\nMůj e-mail: ${$('#email').value}\n`;
  location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Poptávka z webu Frekls')}&body=${encodeURIComponent(body)}`;
  guideReact('radost','Díky! <b>Brzy se ozveme</b> ✦');
});
calc();

/* portfolio */
const track=$('#track');
$$('#filters button').forEach(b=>b.addEventListener('click',()=>{
  $$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const c=b.dataset.cat; $$('.case',track).forEach(k=>k.classList.toggle('hide',c!=='vse'&&!k.dataset.cat.split(' ').includes(c)));
  track.scrollTo({left:0,behavior:reduce?'auto':'smooth'});
}));
$('#prev').addEventListener('click',()=>track.scrollBy({left:-340,behavior:'smooth'}));
$('#next').addEventListener('click',()=>track.scrollBy({left:340,behavior:'smooth'}));
const lb=$('#lb');
$$('.case').forEach(k=>k.addEventListener('click',()=>{
  const im=k.dataset.img; $('#lbph').hidden=!!im; $('#lbshot').hidden=!im;
  if(im){$('#lbimg').src=im;$('#lbimg').alt=k.dataset.t;$('#lbshot').scrollTop=0}else{$('#lbph').style.background=k.dataset.bg;$('#lbph').textContent=k.dataset.t}
  $('#lbt').innerHTML='<b>'+k.dataset.t+'</b> – '+k.dataset.d;lb.classList.add('on');$('#lbx').focus()}));
const closeLb=()=>lb.classList.remove('on');
$('#lbx').addEventListener('click',closeLb);lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeLb()});

/* AI toggle */
$$('#tog button').forEach(b=>b.addEventListener('click',()=>{
  $$('#tog button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const h=b.dataset.p==='human'; $('#p-human').hidden=!h; $('#p-ai').hidden=h;
  guideReact(h?'bryle':'zakladni', h?'Čistě lidsky? <b>Beru brýle a tužku.</b>':'S AI to <b>jde rychleji</b> ✦');
}));

/* robot guide: shows only at a few sections, each bubble once, can be switched off */
const G=$('#guide'), gimg=$('#gimg'), gb=$('#gbub'), gt=$('#gtext'), R='/assets/img/robot/robot-';
let off=false; try{off=localStorage.getItem('frekls-robot')==='off'}catch(e){}
const said=new Set(); let hideT, bubT;
function show(pose,text){
  if(off)return;
  gimg.src=R+pose+'.svg'; G.classList.add('on');
  if(text){gt.innerHTML=text;gb.classList.add('on');clearTimeout(bubT);bubT=setTimeout(()=>gb.classList.remove('on'),4000)}
  clearTimeout(hideT); hideT=setTimeout(()=>G.classList.remove('on'),6000);
}
function guideReact(pose,text){ if(G.classList.contains('on')||text) show(pose,text) }
$('#gno').addEventListener('click',()=>{off=true;G.classList.remove('on');try{localStorage.setItem('frekls-robot','off')}catch(e){}});
gimg.addEventListener('click',()=>show('mrka','Ahoj ✦ Kdyby něco, <b>napiš nám</b>.'));
const gio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return; const s=e.target, id=s.id;
  if(said.has(id)) show(s.dataset.robot); else {said.add(id); show(s.dataset.robot,s.dataset.say)}
}),{threshold:.35});
$$('section[data-robot]').forEach(s=>gio.observe(s));
const heroIo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){G.classList.remove('on')}}),{threshold:.3});
$$('[data-robot-skip]').forEach(s=>heroIo.observe(s));
})();
