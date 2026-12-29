(()=>{const I='https://felixa.in/_next/image?w=828&q=75&url=%2Fimages%2F';
const phone='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3h3l1.5 4.500-2 1.500a12 12 0 0 0 5.900 5.900l1.500-2 4.500 1.500v3c0 1.400-1.100 2.600-2.600 2.500C10.4 19.400 4.600 13.600 4.100 5.600 4 4.100 5.200 3 6.600 3z"/></svg>';

document.currentScript.insertAdjacentHTML('beforebegin',`<header class="fx-nav"><span class="fxn-glide" aria-hidden="true"></span>
<a class="fxn-logo" href="#"><img src="${I}felixa_logo_r.png" alt="Felixa" onerror="this.replaceWith('FELIXA')"></a>
<nav class="fxn-links" id="fxn-links" aria-label="Main">
<a class="fxn-item" href="#">About us</a>
<a class="fxn-item" href="#">Projects</a>
<a class="fxn-item" href="#">Why Felixa</a>
<a class="fxn-item" href="#">Joint venture</a>
<a class="fxn-item" href="#">Contact</a>
<a class="fxn-item fxn-call" href="#">Call +91 72000 07879</a></nav>
<div class="fxn-end"><a class="fxn-phone" href="#" aria-label="Call +91 72000 07879">${phone}<span>+91 72000 07879</span></a>
<a class="fxn-cta" href="#">Get a quote</a>
<button type="button" class="fxn-menu" aria-label="Menu" aria-controls="fxn-links" aria-expanded="false"><i></i><i></i></button></div></header>`);

const n=document.querySelector('.fx-nav'),menu=n.querySelector('.fxn-menu'),glide=n.querySelector('.fxn-glide'),links=n.querySelector('.fxn-links');
const setMenu=o=>{n.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!n.classList.contains('open'));
n.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
addEventListener('click',e=>{if(!n.contains(e.target))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);if(n.contains(document.activeElement))document.activeElement.blur()}});

n.querySelectorAll('.fxn-item').forEach(a=>a.addEventListener('pointerenter',()=>{glide.style.cssText=`width:${a.offsetWidth}px;height:${a.offsetHeight}px;transform:translate(${a.offsetLeft}px,${a.offsetTop}px);opacity:1`}));
links.addEventListener('pointerleave',()=>glide.style.opacity=0);

const scroll=()=>{n.classList.toggle('on',scrollY>40);const max=document.documentElement.scrollHeight-innerHeight;n.style.setProperty('--p',max>0?Math.min(1,scrollY/max):0)};
addEventListener('scroll',scroll,{passive:true});scroll()})();
