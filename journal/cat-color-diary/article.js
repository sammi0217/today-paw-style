const progress=document.getElementById('reading-progress');
const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):100)+'%'};
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
const links=[...document.querySelectorAll('.toc nav a')];
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){for(const link of links){const active=link.hash==='#'+entry.target.id;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}}},{rootMargin:'-10% 0px -65% 0px',threshold:0});for(const link of links){const target=document.querySelector(link.hash);if(target)observer.observe(target)}}
