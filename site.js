const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
function closeMenu(){
 toggle.setAttribute('aria-expanded','false');
 toggle.setAttribute('aria-label','Open navigation menu');
 nav.classList.remove('open');
}
toggle.addEventListener('click',()=>{
 if(nav.classList.contains('open')){closeMenu();return}
 toggle.setAttribute('aria-expanded','true');
 toggle.setAttribute('aria-label','Close navigation menu');
 nav.classList.add('open');
});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus()}});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
 },{threshold:.08});
 document.querySelectorAll('.card,.milestone,.skill-row').forEach((card,i)=>{
  card.classList.add('reveal');card.style.transitionDelay=(Math.min(i%4,3)*65)+'ms';observer.observe(card);
 });
}
