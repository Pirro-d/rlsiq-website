const header=document.getElementById('header');addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>20),{passive:true});const toggle=document.getElementById('menuToggle'),nav=document.getElementById('nav');toggle.addEventListener('click',()=>{let open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));document.getElementById('year').textContent=new Date().getFullYear();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
// Animate numbers once when the statistics bar enters the viewport.
const stats=document.querySelector('.stats');
const counters=[...stats.querySelectorAll('[data-target]')];
let counted=false;
counters.forEach(el=>{el.textContent='0'});
function startStatsCounters(){
 if(counted)return;
 counted=true;
 counters.forEach(el=>{
  const target=Number(el.dataset.target);
  if(reduced){el.textContent=String(target);return}
  let startTime=null;
  const duration=1900;
  function tick(now){
   if(startTime===null)startTime=now;
   const progress=Math.min((now-startTime)/duration,1);
   el.textContent=String(Math.min(target,Math.floor(target*progress)));
   if(progress<1)requestAnimationFrame(tick);
   else el.textContent=String(target);
  }
  requestAnimationFrame(tick);
 });
}
if('IntersectionObserver' in window){
 const statObserver=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
   startStatsCounters();statObserver.disconnect();
  }
 },{threshold:0,rootMargin:'0px 0px -15% 0px'});
 statObserver.observe(stats);
}else startStatsCounters();
const heroImages=['assets/hero.webp','assets/hospital.webp','assets/extinguisher.webp'];
let heroIndex=0, heroTimer, paused=reduced; const photo=document.querySelector('.hero-photo'), pause=document.getElementById('pauseHero');
heroImages.forEach(src=>{const i=new Image();i.src=src});
function changeHero(dir){heroIndex=(heroIndex+dir+heroImages.length)%heroImages.length;photo.style.backgroundImage=`url('${heroImages[heroIndex]}')`;if(!reduced&&photo.animate)photo.animate([{opacity:.55},{opacity:1}],{duration:450});}
function scheduleHero(){clearInterval(heroTimer);if(!paused&&!document.hidden)heroTimer=setInterval(()=>changeHero(1),5000);}
function updatePause(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');}
['prevHero','nextHero'].forEach((id,i)=>document.getElementById(id).addEventListener('click',()=>{changeHero(i?1:-1);scheduleHero()}));pause.addEventListener('click',()=>{paused=!paused;updatePause();scheduleHero()});document.addEventListener('visibilitychange',scheduleHero);updatePause();scheduleHero();
const quotes=['Safety first, always.','Tell the truth.','Own the outcome.','Make it clear.','Keep learning.','Respect every person.'];let quoteIndex=0,quoteTimer,quotePaused=reduced;const quoteText=document.getElementById('testimonialText'),quotePause=document.getElementById('quotePause');function quote(dir){quoteIndex=(quoteIndex+dir+quotes.length)%quotes.length;quoteText.innerHTML=`“${quotes[quoteIndex]}”<small><a href="culture.html">Explore our culture →</a></small>`;if(!reduced&&quoteText.animate)quoteText.animate([{opacity:0},{opacity:1}],{duration:400});}function scheduleQuote(){clearInterval(quoteTimer);if(!quotePaused&&!document.hidden)quoteTimer=setInterval(()=>quote(1),6000);}function updateQuotePause(){quotePause.textContent=quotePaused?'▶':'Ⅱ';quotePause.setAttribute('aria-label',quotePaused?'Play commitment slideshow':'Pause commitment slideshow');}document.getElementById('quotePrev').addEventListener('click',()=>{quote(-1);scheduleQuote()});document.getElementById('quoteNext').addEventListener('click',()=>{quote(1);scheduleQuote()});quotePause.addEventListener('click',()=>{quotePaused=!quotePaused;updateQuotePause();scheduleQuote()});document.addEventListener('visibilitychange',scheduleQuote);updateQuotePause();scheduleQuote();
document.getElementById('requestForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('formNote').textContent='Demo only: your information has not been sent. We will connect this form before launch.'});

// V11: animate cards when they enter the viewport on touch devices.
(function(){
 const touch=matchMedia('(max-width: 950px)').matches;
 if(!touch || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const cards=document.querySelectorAll('.step-card,.service-card,.portfolio-card');
 if(!('IntersectionObserver' in window))return;
 const cardObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(!entry.isIntersecting)return;
   entry.target.classList.add('mobile-inview');cardObserver.unobserve(entry.target);
  });
 },{threshold:0.08,rootMargin:'0px 0px -3% 0px'});
 cards.forEach(card=>cardObserver.observe(card));
})();
