(()=>{const F='',P=F+'projects/';
const L=a=>a.map(([t,h])=>`<a href="${h}">${t}</a>`).join('');
const projects=[
['Felixa Raveraa','Villas · Kelambakkam','felixa-raveraa-kelambakkam'],
['Felixa Sky Milano','Villas · Navalur','villas-for-sale-omr-navalur-chennai-felixa-sky-milano'],
['Felixa Arcobaleno','Plots · Navalur','plot-for-sale-omr-navalur-chennai-felixa-arcobaleno'],
['Silver Springs','Plots · Guduvancheri','plot-for-sale-guduvancheri-chennai-felixa-silver-springs']
].map(([n,w,s])=>`<a href="${P+s}"><strong>${n}</strong><small>${w}</small><i aria-hidden="true">→</i></a>`).join('');

const social=[
['Facebook','https://www.facebook.com/Felixabuilder','<path d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.900 1.4-3.900 4v2.2H8v3h2.600V21z"/>'],
['Instagram','https://www.instagram.com/felixabuilder/','<g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.2"/>'],
['YouTube','https://www.youtube.com/@felixabuilder','<path fill-rule="evenodd" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.200 0-7.800.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/>'],
['LinkedIn','https://www.linkedin.com/company/felixa-builder/','<path d="M4 9h3.600v11H4zM5.800 3.700a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.200zM10 9h3.400v1.5c.5-.9 1.7-1.8 3.400-1.800 3.600 0 4.200 2.3 4.200 5.3v6h-3.600v-5.300c0-1.3 0-2.900-1.800-2.900s-2 1.4-2 2.800V20H10z"/>']
].map(([n,h,p])=>`<a href="${h}" aria-label="${n}" title="${n}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${p}</svg></a>`).join('');

document.currentScript.insertAdjacentHTML('beforebegin',`<footer class="fx-foot">
<div class="fx-hero">
<div class="fx-top"><h2>Your Felixa address is waiting</h2>
<div class="fx-act"><p>Villas and plots in Chennai. Call or message us to arrange a site visit.</p><div><a class="fx-solid" href="tel:+917200007879">Call +91 72000 07879</a><a href="https://wa.me/917200007879">WhatsApp us</a></div></div></div>
<nav class="fx-list" aria-label="Projects">${projects}</nav></div>
<div class="fx-cols">
<div><h3>Company</h3><div class="fx-two">${L([['About us',F+'about-us'],['Why choose us',F+'why-choose-us'],['Press releases',F+'press'],['Blogs',F+'blogs'],['Careers',F+'careers'],['Contact us',F+'contact-us']])}</div></div>
<div><h3>Chennai</h3><p>New No. 14, First Floor, Balaraman Road, Adyar, Chennai 600 020</p><a href="tel:+914443327989">044 4332 7989</a></div>
<div><h3>Coimbatore</h3><p>New No. 24, Chinnammal Street, Saibaba Colony, K.K. Pudur, Coimbatore 641038</p><a href="tel:+914224788866">042 2478 8866</a></div>
<div><h3>Say hello</h3><a href="mailto:contact@felixa.in">contact@felixa.in</a><div class="fx-social">${social}</div></div></div>
<div class="fx-word" aria-hidden="true">FELIXA</div>
<div class="fx-base"><span>© 2026 Felixa Builder Pvt. Ltd.</span><a href="${F}">Privacy policy, terms of use and site map</a><button type="button" class="fx-up">Back to top ↑</button></div></footer>`);

const foot=document.currentScript.previousElementSibling,word=foot.querySelector('.fx-word');
word.addEventListener('pointermove',e=>{const r=word.getBoundingClientRect();word.style.setProperty('--mx',e.clientX-r.left+'px');word.style.setProperty('--my',e.clientY-r.top+'px')});
foot.querySelector('.fx-up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
})();
