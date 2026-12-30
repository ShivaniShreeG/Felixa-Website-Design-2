(()=>{
const I='';
const src=v=>/^(https?:|\/|data:)/.test(v)?v:I+v;
// [name, type · location, image]. Add the Vistas photo link between the last ''
const P=[
['Felixa Raveraa','Villas · Kelambakkam','https://felixa.in/_next/image?url=%2Fimages%2Fprojects%2Fraveraa%2Fhero-elevation.webp&w=1920&q=75'],
['Felixa Sky Milano','Villas · Navalur','https://felixa.in/_next/image?w=1920&q=80&url=%2Fimages%2Fproject-sky-milano.webp'],
['Felixa Elora','Apartments · GN Mills, Coimbatore','https://elora.felixa.in/_next/image?url=%2Fimages%2Fhero.webp&w=1080&q=75'],
['Felixa Vistas','Plots · Padappai','https://images.unsplash.com/photo-1747854805840-9be7d5e360e6?fm=jpg&q=80&w=1920&auto=format&fit=crop']];
const script=document.currentScript;
script.insertAdjacentHTML('beforebegin',`<section class="vs" id="enquire"><div class="vs-box">
<div class="vs-side">
  <p class="vs-tag">Site visit</p>
  <h2>Schedule a visit to your <em>future address</em></h2>
  <p class="vs-lead">Share your details and our team will arrange the visit.</p>
  <form>
    <label class="vs-wide"><span>Project</span><select name="p">${P.map(([n,w])=>`<option value="${n}">${n} (${w})</option>`).join('')}</select></label>
    <label><span>Full name</span><input name="n" autocomplete="name" required></label>
    <label><span>Mobile number</span><input name="t" type="tel" autocomplete="tel" pattern="[0-9+ \\-]{10,16}" title="Enter a mobile number with at least 10 digits" required></label>
    <label class="vs-wide"><span>Preferred date (optional)</span><input name="d" type="date"></label>
    <button type="submit" class="vs-wide">Request site visit</button>
  </form>
  <p class="vs-help">Your request opens in WhatsApp. Or call <a href="tel:+917200007879">+91 72000 07879</a></p>
</div>
<div class="vs-photo">
  ${P.map(([n,,img])=>`<div class="vs-shot">${img?`<img src="${src(img)}" alt="${n}" onerror="this.remove()">`:''}</div>`).join('')}
  <div class="vs-tabs">${P.map(([n,w],i)=>`<button type="button" data-i="${i}"><b>${n}</b><span>${w}</span></button>`).join('')}</div>
</div></div></section>`);

const root=script.previousElementSibling;
const form=root.querySelector('form'),shots=[...root.querySelectorAll('.vs-shot')],tabs=[...root.querySelectorAll('.vs-tabs button')];
const now=new Date();form.elements.d.min=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
function show(i){
  form.elements.p.selectedIndex=i;
  shots.forEach((s,j)=>s.classList.toggle('on',i===j));
  tabs.forEach((t,j)=>t.setAttribute('aria-pressed',i===j));
}
tabs.forEach(t=>t.onclick=()=>show(+t.dataset.i));
form.elements.p.onchange=()=>show(form.elements.p.selectedIndex);
show(0);
form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);
const d=f.get('d')?new Date(f.get('d')+'T00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';
open('https://wa.me/917200007879?text='+encodeURIComponent(`Site visit request: ${f.get('p')}. Name: ${f.get('n')}. Mobile: ${f.get('t')}${d?'. Preferred day: '+d:''}`),'_blank')});
})();
