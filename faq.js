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
document.currentScript.insertAdjacentHTML('beforebegin',`<section class="fq" id="faq">
<div class="fq-side"><h2>Questions <em>buyers ask</em></h2><p>Still unsure? We’re a call away.</p><a href="tel:+917200007879">Call +91 72000 07879</a></div>
<div class="fq-list">${Q.map(([q,a],i)=>`<details name="faq"${i?'':' open'}><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join('')}</div></section>`);
})();
