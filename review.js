(() => {
  // Customer videos. The YouTube ID is the part after "watch?v="
  const V = [
    { id: "VjuSIyXNgiI", title: "Real People, Real Plots, Real Stories", name: "", project: "" },
  ];
  // Google reviews. "more:true" means the text is cut; paste the full review and remove it.
  // Add "project" only when you know which project the customer bought in.
  const G = { rating: "5.0", count: 20, url: "https://www.google.com/maps/search/?api=1&query=Felixa+Builder+Private+Limited+Adyar" };
  // Google's own hosted logo
  const GOOGLE_LOGO = "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png";
  const google = `<img class="rv-logo" src="${GOOGLE_LOGO}" alt="Google" onerror="this.outerHTML='<b class=rv-google>Google</b>'">`;
  const R = [
    { name: "Hari Siva", text: "The site is developed gracefully by Felixa." },
    { name: "Venkatesh Shan", project: "Felixa Maplewood", text: "We've recently purchased a plot from felixa Maplewood, It's a Well developed layout, happy to", more: true },
    { name: "Selvaraj Krishnan", text: "Thank you very much to the Felixa team. I was searching for land in Navalur", more: true },
    { name: "gowsalya .s", text: "We are extremely happy to part of felixa family. Regarding the project location and amenities", more: true },
    { name: "praveen jana", project: "Felixa Maplewood", text: "I recently purchased a plot at Felixa Maplewood, and I am extremely satisfied with my", more: true },
  ];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const stars = '<span class="rv-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>';
  const ask = "https://wa.me/917200007879?text=" + encodeURIComponent("Hello Felixa, I would like to share my experience of buying with you.");
  const script = document.currentScript;

  script.insertAdjacentHTML("beforebegin", `<section class="rv" id="reviews">
<header class="rv-fx"><p>Customer stories</p><h2><span class="rv-shine">What our</span> <span class="rv-shine rv-accent">customers say.</span></h2></header>
<div class="rv-grid">
  <div class="rv-video rv-fx">
    <div class="rv-screen"></div>
    <div class="rv-cap"><b></b>${V.length > 1 ? `<div>${V.map((v, i) => `<button type="button" aria-label="Video ${i + 1}">${i + 1}</button>`).join("")}</div>` : ""}</div>
  </div>
  <div class="rv-side rv-fx">
    ${google}
    <a class="rv-score" href="${G.url}" target="_blank" rel="noopener"><strong>${G.rating}</strong>${stars}<small>Based on ${G.count} Google reviews →</small></a>
    <p class="rv-ask">Bought a Felixa home or plot?<a href="${ask}" target="_blank" rel="noopener">Share your experience →</a></p>
  </div>
</div>
<div class="rv-flow rv-fx" tabindex="0" aria-label="Customer reviews"><div class="rv-move">${[0, 1].map((copy) => `<div class="rv-set"${copy ? ' aria-hidden="true"' : ""}>${[...R, ...R].map((r, i) => `<article${i >= R.length ? ' class="rv-dup" aria-hidden="true"' : ""}>
  ${stars}
  <p>${esc(r.text)}${r.more ? "…" : ""}</p>
  ${r.more ? `<a href="${G.url}" target="_blank" rel="noopener"${copy || i >= R.length ? ' tabindex="-1"' : ""}>Read more on Google</a>` : ""}
  <footer><span>${esc(r.name[0].toUpperCase())}</span><div><b>${esc(r.name)}</b><small>${esc(r.project ? r.project + " · Google" : "Google review")}</small></div></footer>
</article>`).join("")}</div>`).join("")}</div></div></section>`);

  const sec = script.previousElementSibling;
  const $ = (s) => sec.querySelector(s);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // video: thumbnail first, YouTube player only after a click
  const picks = [...sec.querySelectorAll(".rv-cap button")];
  function video(i) {
    const v = V[i];
    $(".rv-screen").innerHTML = `<button type="button" aria-label="Play video: ${esc(v.title)}"><img loading="lazy" src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt=""><i></i></button>`;
    $(".rv-screen button").onclick = () => {
      $(".rv-screen").innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(v.id)}?autoplay=1&rel=0" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    };
    $(".rv-cap b").textContent = [v.name || v.title, v.project].filter(Boolean).join(" · ");
    picks.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
  }
  picks.forEach((b, i) => (b.onclick = () => video(i)));
  video(0);

  if (still || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.remove("rv-wait");
    io.unobserve(e.target);
  }), { threshold: 0.15 });
  sec.querySelectorAll(".rv-fx").forEach((el) => { el.classList.add("rv-wait"); io.observe(el); });
})();
