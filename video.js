(() => {
  const [id, title] = ["RJR83H_H7yc", "Inside Felixa"];
  const script = document.currentScript;
  const ring = "WATCH THE FILM • WATCH THE FILM • ";

  script.insertAdjacentHTML("beforebegin", `<section class="vd" id="video">
<header class="vd-head"><h2><span class="vd-shine">Inside</span> <span class="vd-shine vd-accent">Felixa</span></h2><p>Top 5 reasons to choose Felixa</p></header>
<div class="vd-screen">
<button type="button" class="vd-play" aria-label="Play video: ${title}">
<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="">
<span class="vd-orb" aria-hidden="true">
<svg viewBox="0 0 200 200"><path id="vd-ring" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" fill="none"/><text><textPath href="#vd-ring" textLength="474">${ring}</textPath></text></svg>
<b><svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.87l10.5-6.5a1 1 0 0 0 0-1.74L9.500 4.630A1 1 0 0 0 8 5.5Z"/></svg></b>
</span>
</button>
</div></section>`);

  const section = script.previousElementSibling,
    screen = section.querySelector(".vd-screen"),
    btn = screen.querySelector(".vd-play"),
    img = btn.querySelector("img"),
    orb = btn.querySelector(".vd-orb");

  img.onerror = () => { img.onerror = null; img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; };

  // heading animates in when it scrolls into view
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const head = section.querySelector(".vd-head");
    head.classList.add("wait");
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return;
      head.classList.add("in");
      o.disconnect();
    }, { threshold: 0.5 }).observe(head);
  }

  // the play circle follows the mouse
  const move = (x, y) => { orb.style.setProperty("--x", `${x}px`); orb.style.setProperty("--y", `${y}px`); };
  btn.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = btn.getBoundingClientRect();
    move(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
  });
  btn.addEventListener("pointerleave", () => move(0, 0));

  // the frame grows as it scrolls into view
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const grow = () => {
    const p = still ? 1 : Math.min(1, Math.max(0, (innerHeight - screen.getBoundingClientRect().top) / (innerHeight * 0.8)));
    screen.style.setProperty("--p", p.toFixed(3));
  };
  addEventListener("scroll", grow, { passive: true });
  addEventListener("resize", grow);
  grow();

  btn.onclick = () => {
    screen.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" title="${title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  };
})();
