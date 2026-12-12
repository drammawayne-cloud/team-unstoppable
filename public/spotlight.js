(()=>{
 const spot=document.querySelector('.spot'),panel=spot.querySelector('.ensemble'),photo=spot.querySelector('#portrait'),link=spot.querySelector('a');
 const roster=[...document.querySelectorAll('.key-member-grid .member-card')];
 const slides=roster.map((card,i)=>{
   const img=card.querySelector('img'), copy=img.cloneNode();
   copy.className='';copy.loading='eager';copy.alt='';panel.append(copy);
   return {src:i?img.src:photo.src,alt:i?img.alt:photo.alt,name:card.querySelector('h3').textContent.split(' / ')[0],href:card.href};
 });
 const [back,toggle,next]=spot.querySelectorAll('button'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 let n=0,run=!motion.matches,timer;
 function schedule(){
   clearTimeout(timer);
   toggle.textContent=run?'Ⅱ':'▶';
   toggle.setAttribute('aria-label',run?'Pause slideshow':'Start slideshow');
   if(run&&!document.hidden) timer=setTimeout(()=>show(1),6500);
 }
 function show(step){
   n=(n+step+slides.length+1)%(slides.length+1);
   const item=slides[n-1];
   spot.classList.toggle('group',!n);
   if(item){photo.src=item.src;photo.alt=item.alt}
   link.href=item?.href||'#team';
   link.firstElementChild.textContent=n?'IN FOCUS   '+n+' / '+slides.length:'THE LINEUP';
   link.lastElementChild.textContent=(item?.name||'Meet the team')+' ↗';
   if(!motion.matches)(n?photo:panel).animate([{opacity:.45,transform:'scale(1.025)'},{opacity:1,transform:'scale(1)'}],{duration:700,easing:'ease-out'});
   schedule();
 }
 back.onclick=()=>show(-1);next.onclick=()=>show(1);
 toggle.onclick=()=>{run=!run;schedule()};
 link.onfocus=()=>{run=false;schedule()};
 motion.onchange=()=>{run=!motion.matches;schedule()};
 document.addEventListener('visibilitychange',schedule);
 schedule();
})();
