(async()=>{
 const status=document.querySelector('[role=status]'),grid=document.querySelector('#drops');
 const secure=value=>{try{const url=new URL(value);return url.protocol==='https:'?url.href:null}catch{return null}};
 try{
  const res=await fetch('/api/content');
  if(!res.ok)throw Error();
  for(const {kind,body} of await res.json()){
   if(kind!=='merch')continue;
   const url=secure(body.url),image=secure(body.image),card=document.createElement(url?'a':'article');
   if(url)card.href=url;
   if(image){const img=new Image();img.alt='';img.src=image;card.append(img)}
   for(const [tag,text] of [['h2',body.title],['p',body.description],['b',url&&'View product ↗']]){
    if(text){const el=document.createElement(tag);el.textContent=text;card.append(el)}
   }
   grid.append(card);
  }
  status.textContent=grid.childElementCount?'':'No merch is available right now.';
 }catch{status.textContent='The merch catalog is unavailable. Please try again later.'}
})();
