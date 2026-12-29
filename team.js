(() => {
  // Content from felixa.in. Keep haribabu.png and ashok.png in the same folder as the page.
  const T = [
    { img: "haribabu.png", name: "RG Haribabu", degree: "B.Com, Madras University",
      paras: [
        "Mr. R G Haribabu completed his B.Com at Madras University and started his career as an Accountant. Later, with his consistent efforts and knowledge, he became the head of business operations, a top level management team member and finally Senior Vice President. He has 20 years of work experience with elite real estate companies like Casagrand Builders, Isha homes and Kochar homes.",
        "Through this overwhelming work experience, he knows how to run a successful business, built a lavish to budget friendly living space and end to end project management.",
      ],
      tags: ["Casagrand Builders", "Isha Homes", "Kochar Homes"] },
    { img: "ashok.png", name: "R. Ashok Kumar", degree: "M.Com, Madras University",
      paras: [
        "Mr. Ashok Kumar completed his M.Com (Madras University) is an Intellectual Professional of having around 20 years of work experience. He worked for a period of 15 years with one of the leading real estate companies of South India, Casagrand Builder Pvt Ltd, as Chief Operating Officer (COO), second in command, and contributed a lot to increase the company’s turnover from 50 crores to 2000 crores. He was handling all crucial works right from Land acquisition to project management and delivery.",
        "With this profound knowledge gained through his long term experience, he wishes to build a professional and process driven company that delivers better quality solutions.",
      ],
      quote: "His main focus is to deliver the best living space for all the customers.",
      tags: ["Land acquisition", "Project delivery"] },
  ];
  const CLOSING = "Felixa is proud to have these cognitive managing directors who have standard level of experience and are doubtlessly capable of leading a successful business and to gain profit within a short space.";
  const DELAY = 15000; // time on each director, in milliseconds
  const script = document.currentScript;

  script.insertAdjacentHTML("beforebegin", `
<section class="tm paused" id="team" tabindex="0" aria-roledescription="carousel" aria-label="Management team. Use left and right arrow keys to change director.">
  <header><p>Management Team</p><h2><span class="tm-shine">The people</span> <span class="tm-shine tm-accent">behind Felixa.</span></h2></header>
  <div class="tm-window"><div class="tm-track">
  ${T.map((m) => `<article class="tm-row">
    <div class="tm-person">
      <b aria-hidden="true">FELIXA</b><i aria-hidden="true"></i>
      <img src="${m.img}" alt="${m.name}, Managing Director of Felixa" draggable="false">
    </div>
    <div class="tm-glass">
      <h3>${m.name}</h3>
      <p class="tm-role">Managing Director</p>
      <div class="tm-facts"><div><strong data-to="20">20</strong><span>years of experience</span></div><small>${m.degree}</small></div>
      ${m.paras.map((p) => `<p>${p}</p>`).join("")}
      ${m.quote ? `<blockquote>${m.quote}</blockquote>` : ""}
      <ul>${m.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
    </div>
  </article>`).join("")}
  </div></div>
  <p class="tm-closing">${CLOSING}</p>
</section>`);

  const root = script.previousElementSibling;
  const track = root.querySelector(".tm-track");
  const slides = [...root.querySelectorAll(".tm-row")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;
  let now = 0, elapsed = 0, frame;

  // stagger the lines inside each glass panel
  slides.forEach((r) => [...r.querySelector(".tm-glass").children].forEach((el, i) => el.style.setProperty("--i", i)));
  if (!still && "IntersectionObserver" in window) root.classList.add("anim");
  // gentle depth movement with the mouse
  slides.forEach((r) => {
    r.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const b = r.getBoundingClientRect();
      r.style.setProperty("--x", ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
    });
    r.addEventListener("pointerleave", () => r.style.setProperty("--x", 0));
  });

  const count = (slide) => {
    const n = slide.querySelector("[data-to]");
    let start;
    cancelAnimationFrame(frame);
    const tick = (t) => {
      start ??= t;
      const k = Math.min(1, (t - start) / 1400);
      n.textContent = Math.round(n.dataset.to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    if (!still) frame = requestAnimationFrame(tick);
  };

  const go = (i) => {
    now = (i + slides.length) % slides.length;
    elapsed = 0;
    track.style.translate = `${-100 * now}% 0`;
    slides.forEach((s, k) => { s.classList.toggle("in", k === now); s.inert = k !== now; });
    count(slides[now]);
  };

  // auto slide: waits while off screen, being read with the mouse, or keyboard focused
  if (!still) setInterval(() => {
    const reading = canHover && root.querySelector(".tm-glass:hover");
    if (root.classList.contains("paused") || reading || root.matches(":focus-visible")) return;
    elapsed += 250;
    if (elapsed >= DELAY) go(now + 1);
  }, 250);

  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(now + 1);
    if (e.key === "ArrowLeft") go(now - 1);
  });

  // swipe on touch screens, drag with a mouse
  let x = null;
  track.addEventListener("pointerdown", (e) => (x = e.clientX));
  track.addEventListener("pointerup", (e) => {
    if (x !== null && Math.abs(e.clientX - x) > 50) go(now + (e.clientX < x ? 1 : -1));
    x = null;
  });
  track.addEventListener("pointercancel", () => (x = null));

  if (!("IntersectionObserver" in window)) { root.classList.remove("paused"); return go(0); }
  // play only while the section is on screen
  let started = false;
  new IntersectionObserver(([e]) => {
    root.classList.toggle("paused", !e.isIntersecting);
    if (e.isIntersecting && !started) { started = true; go(0); }
  }, { threshold: 0.3 }).observe(root);
})();
