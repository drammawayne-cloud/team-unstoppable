(()=>{
 const roster=[...document.querySelectorAll('.key-member-grid .member-card')];
 const picture=document.querySelector('#portrait'),link=document.querySelector('.switch a');
 const first={src:picture.src,alt:picture.alt};
 let index=0;
 document.querySelectorAll('.switch button').forEach((button,i)=>{
  button.onclick=()=>{
   index=(index+(i?1:-1)+roster.length)%roster.length;
   const card=roster[index],image=index?card.querySelector('img'):first;
   picture.src=image.src;
   picture.alt=image.alt;
   link.href=card.href;
   link.firstElementChild.textContent='IN FOCUS   '+String(index+1).padStart(2,'0')+' / '+String(roster.length).padStart(2,'0');
   link.lastElementChild.textContent=card.querySelector('h3').textContent.split(' / ')[0]+' ↗';
  };
 });
})();
