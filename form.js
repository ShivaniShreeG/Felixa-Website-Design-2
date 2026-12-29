(()=>{
const I='https://felixa.in/_next/image?w=828&q=75&url=%2Fimages%2F';
const src=v=>/^(https?:|\/)/.test(v)?v:I+v;
// [name, type · location, image]. Vistas photo link '' kulla podunga
const P=[
['Felixa Raveraa','Villas · Kelambakkam','projects%2Fraveraa%2Fgallery%2Fclubhouseday.webp'],
['Felixa Sky Milano','Villas · Navalur','project-sky-milano.webp'],
['Felixa Elora','Apartments · GN Mills, Coimbatore','https://elora.felixa.in/_next/image?url=%2Fimages%2Fhero.webp&w=828&q=75'],
['Felixa Vistas','Plots · Padappai','']];
document.currentScript.insertAdjacentHTML('beforebegin',`<section class="eq" id="enquire">
<header class="eq-head"><h2>Visit before <span>you decide</span></h2><p>Fill in your visit pass and submit. We’ll arrange the site visit.</p></header>
<form id="form" class="eq-pass">
<div class="eq-main">
<fieldset><legend>Where would you like to go?</legend><div class="eq-picks">${P.map(([n,,img],i)=>`<label><input type="radio" name="p" value="${n}"${i?'':' checked'}><span>${img?`<img src="${src(img)}" alt="" loading="lazy" onerror="this.remove()">`:''}<b>${n}</b></span></label>`).join('')}</div></fieldset>
<div class="eq-fields">
<label><span>Your name</span><input name="n" autocomplete="name" required></label>
<label><span>Mobile number</span><input name="t" type="tel" autocomplete="tel" pattern="[0-9+ \\-]{10,16}" title="Enter a mobile number with at least 10 digits" required></label>
<label><span>Site Visit (optional)</span><input name="d" type="date"></label></div></div>
<aside class="eq-stub">
<div class="eq-view"><img alt="" onload="this.hidden=false" onerror="this.hidden=true"></div>
<p class="eq-kind">Site visit request</p><h3 data-o="p"></h3><p data-o="w"></p>
<dl><div><dt>Visitor</dt><dd data-o="n"></dd></div><div><dt>Mobile</dt><dd data-o="t"></dd></div><div><dt>Day</dt><dd data-o="d"></dd></div></dl>
<button type="submit">Submit <i aria-hidden="true">→</i></button></aside></form>
<p class="eq-help">Prefer to talk? Call <a href="tel:+917200007879">+91 72000 07879</a></p></section>`);

const form=document.getElementById('form'),view=form.querySelector('.eq-view img'),out=k=>form.querySelector(`[data-o="${k}"]`);
const now=new Date();form.elements.d.min=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const day=v=>v?new Date(v+'T00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';
let shown;
function fill(){const f=new FormData(form),p=P.find(x=>x[0]===f.get('p'));
out('p').textContent=p[0];out('w').textContent=p[1];
out('n').textContent=f.get('n')||'Your name';out('t').textContent=f.get('t')||'Your number';out('d').textContent=day(f.get('d'))||'Any day';
if(shown!==p[2]){shown=p[2];view.hidden=true;if(p[2])view.src=src(p[2]);else view.removeAttribute('src')}}
form.addEventListener('input',fill);form.addEventListener('change',fill);fill();
form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form),d=day(f.get('d'));
open('https://wa.me/917200007879?text='+encodeURIComponent(`Site visit request: ${f.get('p')}. Name: ${f.get('n')}. Mobile: ${f.get('t')}${d?'. Preferred day: '+d:''}`),'_blank')});
})();
