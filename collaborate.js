(() => {
  const wa = (t) => "https://wa.me/917200007879?text=" + encodeURIComponent(t);
  // [class, title, text, tags, button, message, link, link text]
  const P = [
    ["co-land", "Joint Venture", "Own land of 2 grounds or more? Partner with us through space sharing or revenue sharing, with clear deal terms and regular progress updates.",
      ["Space sharing", "Revenue sharing", "Transparent terms", "Progress reports"], "Share my land details",
      "Hello Felixa, I own land and would like to discuss a partnership.", "https://felixa.in/joint-ventures", "How joint ventures work"],
    ["co-invest", "Investors", "Invest in our growth. We work with investors on the basis of integrity, fairness and transparency.",
      ["Integrity", "Fair dealing", "Transparency"], "Talk about investing",
      "Hello Felixa, I am interested in investing in your upcoming developments.", "https://felixa.in/invest-with-us", "Read more"],
  ];
  const script = document.currentScript;
  script.insertAdjacentHTML("beforebegin", `<section class="co" id="collaborate">
<header class="co-head"><h2><span class="co-shine">Let’s</span> <span class="co-shine co-accent">Collaborate</span></h2><p>Bring the land or bring the capital.</p></header>
<div class="co-frame"><img class="co-photo" loading="lazy" src="https://images.unsplash.com/photo-1521790797524-b2497295b8a0?fm=jpg&q=75&w=1920&auto=format&fit=crop" alt="" onerror="this.remove()">
${P.map(([c, h, text, tags, btn, msg, url, more]) => `<article class="${c}">
<div class="co-body"><h3>${h}</h3><p>${text}</p><ul>${tags.map((t) => `<li>${t}</li>`).join("")}</ul>
<div class="co-act"><a class="co-main" target="_blank" rel="noopener" href="${wa(msg)}">${btn} <i aria-hidden="true">→</i></a><a class="co-more" href="${url}">${more}</a></div></div></article>`).join("")}
</div></section>`);

  const frame = script.previousElementSibling;
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  frame.classList.add("wait");
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    frame.classList.add("in");
    o.disconnect();
  }, { threshold: 0.2 }).observe(frame);
})();
