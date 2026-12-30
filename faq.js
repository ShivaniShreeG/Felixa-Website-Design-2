(()=>{
const Q=[
['Who is Felixa Builder Pvt Ltd?','Felixa is a builder of villas and residential plots with offices in Chennai and Coimbatore. It is led by two Managing Directors, R. Ashok Kumar and RG Haribabu.'],
['Why should you buy a villa from Felixa Builder?','We focus on efficient, Vastu-compliant design, good space and ventilation, multi-level quality checks and on-time delivery.'],
['Why should you buy a plot from Felixa Builder?','We look for prime locations, offer options for different budgets and keep documentation transparent.'],
['How does Felixa ensure the quality and maintenance of its secured communities?','Quality is checked at multiple levels, and we hold ISO 9001, ISO 14001 and ISO 45001 certifications. Ask our team about maintenance for the project you are considering.'],
['What is the process of booking a plot with Felixa Builder?','Start with a site visit. Our team will then explain the current booking steps, payments and documents for your chosen plot.'],
['What amenities are provided with Felixa plots?','Amenities differ from project to project. Ask us for the current list for the plot you are interested in.'],
['What after-sales services does Felixa provide?','Contact our team for the after-sales support that applies to your project.'],
['What sets Felixa apart from other builders?','More than 20 years of experience, over 100 projects delivered and about 20 million sq ft built.']];
const script=document.currentScript;
script.insertAdjacentHTML('beforebegin',`<section class="fq" id="faq">
<div class="fq-side"><h2><span class="fq-shine">Questions</span> <span class="fq-shine fq-accent">buyers ask</span></h2>
<p>Still unsure? We’re a call away.</p>
<div class="fq-acts"><a class="fq-call" href="tel:+917200007879">Call +91 72000 07879</a><a href="https://wa.me/917200007879">WhatsApp us</a></div></div>
<div class="fq-list">${Q.map(([q,a],i)=>`<details name="faq" style="--i:${i}"${i?'':' open'}><summary><b>${String(i+1).padStart(2,'0')}</b><span>${q}</span><i aria-hidden="true"></i></summary><p>${a}</p></details>`).join('')}</div></section>`);

const root=script.previousElementSibling;
const items=[...root.querySelectorAll('details')];
// one open at a time, also in older browsers
items.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)items.forEach(o=>{if(o!==d)o.open=false})}));
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const list=root.querySelector('.fq-list');
list.classList.add('wait');
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){list.classList.remove('wait');o.disconnect()}},{threshold:.1}).observe(list);
})();
