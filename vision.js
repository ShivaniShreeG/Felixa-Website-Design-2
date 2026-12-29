(() => {
  // free photos from unsplash.com (Unsplash License)
  const U = (id, w) => `https://images.unsplash.com/photo-${id}?fm=jpg&q=75&w=${w}&auto=format&fit=crop`;
  const set = (id) => `src="${U(id, 1200)}" srcset="${[600, 1000, 1600].map((w) => `${U(id, w)} ${w}w`).join(", ")}" sizes="(max-width:600px) 85vw, (max-width:860px) 65vw, 800px"`;
  // [title, text, image attributes, image description]
  const T = [
    ["Vision", "To create happy living homes through excellence in product, quality, on-time delivery and customer delight.", set("1758523670969-dd1b1254062d"), "Happy couple moving into their new home"],
    ["Mission", "To enhance customer delight with relentless dedication, and to be a customer-friendly organisation in our industry.", set("1759428679273-11d914866394"), "Hand holding house keys above model houses"],
    ["Quality policy", "Homes filled with happiness, through product excellence, quality assurance, timely delivery and exceeding customer satisfaction.", 'src="quality.png"', "Felixa quality policy"],
  ];
  const script = document.currentScript;
  script.insertAdjacentHTML("beforebegin", `
<section class="pl" id="vision">
  <header><p>What guides us</p><h2><span class="shine">Vision, Mission and</span> <span class="shine accent">Quality.</span></h2></header>
  <div class="pl-row">${T.map((t, i) => `
    <article style="--i:${i}" tabindex="0">
      <img ${t[2]} alt="${t[3]}" loading="lazy" decoding="async">
      <b aria-hidden="true">0${i + 1}</b>
      <div class="pl-glass"><h3>${t[0]}</h3><p>${t[1]}</p></div>
      <u></u>
    </article>`).join("")}
  </div>
  <div class="pl-nav">${T.map((t, i) => `<button type="button" class="dot" aria-label="Show ${t[0]}"></button>`).join("")}
    <button type="button" class="play" aria-label="Pause auto scroll">❚❚</button>
  </div>
</section>`);

  const root = script.previousElementSibling;
  const row = root.querySelector(".pl-row"), cards = [...row.children];
  const dots = [...root.querySelectorAll(".dot")], play = root.querySelector(".play");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slider = matchMedia("(max-width: 860px)");
  root.querySelectorAll("img").forEach((im) => (im.onerror = () => (im.style.visibility = "hidden")));

  let k = 0, timer, settle, visible = false, hover = false, touch = false, paused = false;

  // starts or stops the 5s timer and the progress line together
  function run() {
    clearTimeout(timer);
    root.classList.remove("run");
    if (still || !visible || hover || touch || paused) return;
    void root.offsetWidth; // restart the progress line
    root.classList.add("run");
    timer = setTimeout(() => open((k + 1) % cards.length), 5000);
  }
  function center() {
    if (!slider.matches) return;
    const c = cards[k];
    row.scrollTo({ left: c.offsetLeft - (row.clientWidth - c.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
  }
  function open(i, scroll = true) {
    k = i;
    cards.forEach((c, j) => c.classList.toggle("on", i === j));
    dots.forEach((d, j) => d.setAttribute("aria-current", i === j));
    if (scroll) center();
    run();
  }

  cards.forEach((c, i) => {
    c.onpointerenter = (e) => e.pointerType === "mouse" && !slider.matches && i !== k && open(i);
    c.onfocus = c.onclick = () => i !== k && open(i);
  });
  dots.forEach((d, i) => (d.onclick = () => open(i)));
  play.onclick = () => {
    paused = !paused;
    play.textContent = paused ? "▶" : "❚❚";
    play.setAttribute("aria-label", paused ? "Start auto scroll" : "Pause auto scroll");
    run();
  };

  // pause while the mouse is over the cards or a finger is on them
  row.onpointerenter = (e) => { if (e.pointerType === "mouse") { hover = true; run(); } };
  row.onpointerleave = () => { hover = false; run(); };
  row.addEventListener("touchstart", () => { touch = true; run(); }, { passive: true });
  ["touchend", "touchcancel"].forEach((n) => row.addEventListener(n, () => { touch = false; run(); }, { passive: true }));

  // after a swipe, activate the card nearest the middle
  row.addEventListener("scroll", () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      if (!slider.matches) return;
      const mid = row.scrollLeft + row.clientWidth / 2;
      const gap = (c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      const near = cards.reduce((best, c, i) => (gap(c) < gap(cards[best]) ? i : best), 0);
      if (near !== k) open(near, false);
    }, 140);
  }, { passive: true });
  addEventListener("resize", center);
  open(0, false);

  if (!("IntersectionObserver" in window)) return;
  if (!still) root.classList.add("wait");
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) root.classList.remove("wait");
    run();
  }, { threshold: 0.25 }).observe(row);
})();
