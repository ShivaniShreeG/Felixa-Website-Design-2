(() => {
  // figures from https://felixa.in/about-us
  // [number, suffix, label]
  const M = [
    [20, "+", "Years of industry experience"],
    [100, "+", "Projects delivered"],
    [20, "M+", "Sq. ft. of residential space developed"],
    [3, "", "ISO certifications"],
  ];

  const script = document.currentScript;
  script.insertAdjacentHTML(
    "beforebegin",
    `<section class="ms" id="milestones">
  <h2>Our milestones</h2>
  <ul class="ms-row">${M.map(
    ([n, x, label]) =>
      `<li><strong><b data-to="${n}">${n}</b><em>${x}</em></strong><span>${label}</span></li>`,
  ).join("")}</ul>
  <p class="ms-note">Experience and delivery figures reflect the track record of Felixa and its promoters.</p>
</section>`,
  );

  const s = script.previousElementSibling;
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  )
    return;

  const nums = [...s.querySelectorAll("[data-to]")];
  nums.forEach((e) => (e.textContent = 0));

  const count = (el) => {
    const to = +el.dataset.to;
    let start;
    const step = (t) => {
      start ??= t;
      const p = Math.min((t - start) / 1500, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const o = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      nums.forEach(count);
      o.disconnect();
    },
    { threshold: 0.4 },
  );
  o.observe(s);
})();
