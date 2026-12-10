{
const b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b){b.addEventListener('click',()=>{const o=n.classList.toggle('ouvert');b.setAttribute('aria-expanded',o)});}
const els=document.querySelectorAll('.apparait');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{threshold:.08});els.forEach(e=>io.observe(e));}else{els.forEach(e=>e.classList.add('vu'));}

// Visionneuse photos
const v=document.querySelector('.visio');
if(v){
  const img=v.querySelector('img'),cpt=v.querySelector('.compteur');let liste=[],i=0,retour=null;
  const montre=()=>{img.src=liste[i].dataset.grand;img.alt=liste[i].querySelector('img').alt;cpt.textContent=`${i+1} / ${liste.length}`;};
  const ouvre=(btn)=>{liste=[...btn.closest('[data-groupe]').querySelectorAll('button[data-grand]')];i=liste.indexOf(btn);retour=btn;montre();v.classList.add('ouvert');document.body.style.overflow='hidden';v.querySelector('.fermer').focus();};
  const ferme=()=>{v.classList.remove('ouvert');document.body.style.overflow='';img.src='';if(retour)retour.focus();};
  const va=(d)=>{i=(i+d+liste.length)%liste.length;montre();};
  document.querySelectorAll('button[data-grand]').forEach(btn=>btn.addEventListener('click',()=>ouvre(btn)));
  v.querySelector('.fermer').addEventListener('click',ferme);
  v.querySelector('.prec').addEventListener('click',()=>va(-1));
  v.querySelector('.suiv').addEventListener('click',()=>va(1));
  v.addEventListener('click',e=>{if(e.target===v)ferme();});
  document.addEventListener('keydown',e=>{if(!v.classList.contains('ouvert'))return;if(e.key==='Escape')ferme();if(e.key==='ArrowLeft')va(-1);if(e.key==='ArrowRight')va(1);});
  let x0=null;v.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  v.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)va(dx<0?1:-1);x0=null;});
}

// Vidéos : le lecteur YouTube ne se charge qu'au clic
document.querySelectorAll('.lecteur button[data-yt]').forEach(btn=>btn.addEventListener('click',()=>{
  const f=document.createElement('iframe');
  f.src=`https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&rel=0`;
  f.title=btn.getAttribute('aria-label');f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
  btn.replaceWith(f);
}));

// Boutique : vignettes
const grande=document.getElementById('photo-produit');
document.querySelectorAll('.vignettes button').forEach(btn=>btn.addEventListener('click',()=>{
  grande.src=btn.dataset.src;document.querySelectorAll('.vignettes button').forEach(x=>x.setAttribute('aria-pressed',x===btn));
}));

// Formulaires -> messagerie
document.querySelectorAll('form[data-mail]').forEach(f=>f.addEventListener('submit',ev=>{
  ev.preventDefault();const d=new FormData(f);const l=[d.get('message')||'', ''];
  for(const [k,val] of d.entries()){if(k!=='message'&&k!=='objet'&&val)l.push(`${k[0].toUpperCase()+k.slice(1)} : ${val}`);}
  location.href=`mailto:${f.dataset.mail}?subject=${encodeURIComponent('[Rollstool] '+(d.get('objet')||'Contact'))}&body=${encodeURIComponent(l.join('\n'))}`;
}));
}
