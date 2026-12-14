(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EN=document.documentElement.lang==='en';
const kc=n=>EN?'€'+n.toLocaleString('en-GB'):n.toLocaleString('cs-CZ')+' Kč';
const P=s=>EN?s.eur:s.cena;
const NA=EN?'€ —':'— Kč';
const T=EN?{od:'from',m:'monthly',j:'one-off',none:'Nothing selected yet',msub:'monthly, estimate',m12:' with a 12-month contract',plus:' one-off',est:', estimate',jsub:'one-off, estimate',deal:'exact price on request',
 fm:'Monthly',f12:'12 months (12-month contract)',nic:'- (nothing selected)',
 body:(s,f,ai,e)=>`Hello,\n\nI'd like an exact quote.\n\nServices:\n${s}\nCommitment: ${f}\nAI: ${ai}\nMy e-mail: ${e}\n`,subj:'Enquiry from the Frekls website (EN)',
 thx:'Thanks! <b>We’ll be in touch soon</b> ✦',hum:'Purely human? <b>Glasses and pencil it is.</b>',ai:'AI makes it <b>faster</b> ✦',hi:'Hi ✦ If you need anything, <b>drop us a line</b>.'}
:{od:'orientačně od',m:'měsíčně',j:'jednorázově',none:'Zatím nic nevybráno',msub:'měsíčně, orientačně',m12:' při smlouvě na 12 měsíců',plus:' jednorázově',est:', orientačně',jsub:'jednorázově, orientačně',deal:'přesná cena po domluvě',
 fm:'Měsíčně',f12:'Na 12 měsíců (smlouva na 12 měsíců)',nic:'- (nic nevybráno)',
 body:(s,f,ai,e)=>`Dobrý den,\n\nchci se domluvit na přesné nabídce.\n\nSlužby:\n${s}\nFrekvence: ${f}\nAI: ${ai}\nMůj e-mail: ${e}\n`,subj:'Poptávka z webu Frekls',
 thx:'Díky! <b>Brzy se ozveme</b> ✦',hum:'Čistě lidsky? <b>Beru brýle a tužku.</b>',ai:'S AI to <b>jde rychleji</b> ✦',hi:'Ahoj ✦ Kdyby něco, <b>napiš nám</b>.'};
const nm=s=>EN&&s.en?s.en:s.nazev, ds=s=>EN?(s.popis_en||''):(s.popis||'');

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
const C=window.FREKLS_CENY, opts=$('#opts'), picked=new Set(), varSel={};
const V=s=>s.varianty?(s.varianty.find(v=>v.id===varSel[s.id])||s.varianty[0]):null;
const PS=s=>{const v=V(s);return v?P(v):P(s)};
const PMIN=s=>s.varianty?Math.min(...s.varianty.map(P)):P(s);
const NS=s=>{const v=V(s);return v?`${nm(s)} – ${EN?(v.kratce_en||v.en):(v.kratce||v.nazev)}`:nm(s)};
let freq='m';
function pick(id){const s=C.sluzby.find(x=>x.id===id);if(!s)return;if(s.skupina)C.sluzby.filter(x=>x.skupina===s.skupina).forEach(x=>picked.delete(x.id));picked.add(id)}
C.sluzby.forEach(s=>{
  const w=document.createElement('div');w.className='optw';
  const b=document.createElement('button');b.type='button';b.className='opt';b.dataset.id=s.id;b.setAttribute('aria-pressed','false');
  b.innerHTML=`<span class="bx" aria-hidden="true"></span><span><b>${nm(s)}</b>${ds(s)?`<em>${ds(s)}</em>`:''}<small>${T.od} ${PMIN(s)?kc(PMIN(s)):NA} ${s.typ==='mesicne'?`<span class="t-m">${T.m}</span>`:`<span class="t-j">${T.j}</span>`}</small></span>`;
  b.addEventListener('click',()=>{if(picked.has(s.id))picked.delete(s.id);else{pick(s.id)}calc();guideReact('premysli')});
  w.appendChild(b);
  if(s.varianty){
    if(s.varianty.length) b.setAttribute('aria-expanded','false');
    const vs=document.createElement('div');vs.className='vars';vs.dataset.for=s.id;vs.setAttribute('role','radiogroup');vs.setAttribute('aria-label',nm(s));
    s.varianty.forEach((v,i)=>{
      const vb=document.createElement('button');vb.type='button';vb.className='var';vb.dataset.v=v.id;vb.setAttribute('role','radio');vb.setAttribute('aria-checked',i===0);
      vb.innerHTML=`<span class="dot" aria-hidden="true"></span><span>${EN?v.en:v.nazev}<small>${T.od} ${kc(P(v))}</small></span>`;
      vb.addEventListener('click',()=>{varSel[s.id]=v.id;calc()});
      vs.appendChild(vb);
    });
    w.appendChild(vs);
  }
  opts.appendChild(w);
});
$$('#freq button').forEach(b=>b.addEventListener('click',()=>{freq=b.dataset.f;$$('#freq button').forEach(x=>x.setAttribute('aria-pressed',x===b));calc()}));
$$('#aipick button').forEach(b=>b.addEventListener('click',()=>$$('#aipick button').forEach(x=>x.setAttribute('aria-pressed',x===b))));
let shown=0;
function animateTo(v){
  const el=$('#total'); if(v===null){el.textContent=NA;shown=0;return}
  if(reduce){el.textContent=kc(v);shown=v;return}
  const from=shown,t0=performance.now();
  (function step(t){const p=Math.min(1,(t-t0)/500),e=1-Math.pow(1-p,3);el.textContent=kc(Math.round(from+(v-from)*e));if(p<1)requestAnimationFrame(step)})(t0);
  shown=v;
}
function calc(){
  $$('.opt').forEach(b=>{const on=picked.has(b.dataset.id);b.setAttribute('aria-pressed',on);if(b.hasAttribute('aria-expanded'))b.setAttribute('aria-expanded',on)});
  $$('.vars').forEach(vs=>{const s=C.sluzby.find(x=>x.id===vs.dataset.for),on=picked.has(s.id);vs.classList.toggle('open',on);vs.querySelectorAll('.var').forEach(vb=>{vb.setAttribute('aria-checked',vb.dataset.v===V(s).id);vb.tabIndex=on?0:-1})});
  const sel=C.sluzby.filter(s=>picked.has(s.id)), lines=$('#lines');
  lines.innerHTML=sel.length?sel.map(s=>`<li><span>${NS(s)}</span><b>${T.od} ${PS(s)?kc(PS(s)):NA}</b></li>`).join(''):`<li class="empty">${T.none}</li>`;
  const monthly=sel.filter(s=>s.typ==='mesicne'), once=sel.filter(s=>s.typ!=='mesicne');
  const known=sel.every(s=>typeof PS(s)==='number');
  const onlyOnce=sel.length>0&&monthly.length===0;
  $$('#freq button').forEach(b=>{b.disabled=onlyOnce;b.setAttribute('aria-pressed',!onlyOnce&&b.dataset.f===freq)});
  $('#freqnote').hidden=!onlyOnce;
  let total=null, sub=T.msub;
  if(sel.length&&known){
    const m=monthly.reduce((a,s)=>a+PS(s),0), o=once.reduce((a,s)=>a+PS(s),0);
    const mm=freq==='12'?(EN?Math.ceil(m*(1-C.sleva12mesicu)/10)*10:Math.round(m*(1-C.sleva12mesicu))):m;
    if(m){total=mm;sub=`${T.m}${freq==='12'?T.m12:''}${o?' + '+kc(o)+T.plus:''}${T.est}`}
    else{total=o;sub=T.jsub}
  } else if(sel.length){sub=T.deal}
  $('#totalsub').textContent=sub; animateTo(total);
}
$$('[data-pick]').forEach(a=>a.addEventListener('click',()=>{const [id,v]=a.dataset.pick.split(':');pick(id);if(v)varSel[id]=v;calc()}));
$('#poptavka').addEventListener('submit',e=>{
  e.preventDefault();
  if($('#web').value || Date.now()-loadedAt<4000) return; // robot: vyplnil skryté pole nebo odeslal moc rychle
  const sel=C.sluzby.filter(s=>picked.has(s.id)).map(s=>'- '+NS(s)).join('\n')||T.nic;
  const f={'m':T.fm,'12':T.f12}[freq];
  const ai=$$('#aipick button').find(b=>b.getAttribute('aria-pressed')==='true').textContent;
  const body=T.body(sel,f,ai,$('#email').value);
  location.href=`mailto:${MAIL}?subject=${encodeURIComponent(T.subj)}&body=${encodeURIComponent(body)}`;
  guideReact('radost',T.thx);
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
  guideReact(h?'bryle':'zakladni', h?T.hum:T.ai);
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
gimg.addEventListener('click',()=>show('mrka',T.hi));
const gio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return; const s=e.target, id=s.id;
  if(said.has(id)) show(s.dataset.robot); else {said.add(id); show(s.dataset.robot,s.dataset.say)}
}),{threshold:.35});
$$('section[data-robot]').forEach(s=>gio.observe(s));
const heroIo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){G.classList.remove('on')}}),{threshold:.3});
$$('[data-robot-skip]').forEach(s=>heroIo.observe(s));
})();
