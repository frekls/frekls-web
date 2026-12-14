(function(){
const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
const nav=$('#nav'), burger=$('#burger');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>10),{passive:true});
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded',false)}));
/* e-mail poskládaný až v prohlížeči – roboti ho v kódu nenajdou */
const MAIL=['hello','ohmyads.cz'].join('@');
$$('.js-mail').forEach(a=>{a.href='mailto:'+MAIL;a.textContent=MAIL});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=((i%3)*0.08)+'s';io.observe(el)});
})();
