(()=>{
// Images sit in the same folder as index.html
const I='';
const slides=[
['haribabu.png','RG Haribabu, Managing Director of Felixa'],
['ashok.png','R. Ashok Kumar, Managing Director of Felixa']
];

document.currentScript.insertAdjacentHTML('beforebegin',`<section class="tm" id="team">
<header class="tm-head"><h2>The people who <em>answer for it</em></h2><p>Two Managing Directors lead Felixa.</p></header>
<div class="tm-slides">${slides.map(([f,alt])=>`<img src="${I+f}" alt="${alt}" loading="lazy">`).join('')}</div>
</section>`);
})();
