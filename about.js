(() => {
  const I = "https://felixa.in/_next/image?w=1920&q=75&url=%2Fimages%2F";
  const S = (f) => `https://felixa.in/_next/image?w=640&q=70&url=%2Fimages%2F${f}`;
  // flying photos: [image, left%, top%, width%, fly-in from x, from y, tilt]
  const F = [
    [S("projects%2Fraveraa%2Fhero-elevation.webp"), 4, 8, 24, "-70vw", "-30vh", -8],
    [S("project-sky-milano.webp"), 38, 3, 22, "0vw", "-80vh", 4],
    [S("projects%2Fraveraa%2Fgallery%2Fclubhouseday.webp"), 72, 9, 24, "70vw", "-30vh", 8],
    [S("project-felixa-arcobaleno.jpeg"), 2, 40, 21, "-80vw", "0vh", 6],
    [S("project-silver-springs.webp"), 76, 42, 21, "80vw", "0vh", -6],
    [S("about-2.jpg"), 8, 70, 23, "-60vw", "60vh", 7],
    ["https://elora.felixa.in/hero.webp", 39, 74, 22, "0vw", "80vh", -4],
    [S("project-sky-milano.webp"), 69, 70, 23, "60vw", "60vh", -8],
  ];
  const script = document.currentScript;
  script.insertAdjacentHTML("beforebegin", `
<section class="ab" id="about">
  <div class="ab-fly" aria-hidden="true">${F.map((f, i) => `
    <div style="left:${f[1]}%;top:${f[2]}%;width:${f[3]}%;--x:${f[4]};--y:${f[5]};--r:${f[6]}deg;--i:${i}"><img src="${f[0]}" alt="" onerror="this.remove()"></div>`).join("")}
  </div>
  <div class="ab-top">
    <div class="ab-text">
      <p class="ab-tag ab-rise" style="--n:0">About Felixa</p>
      <h2 class="ab-rise" style="--n:1"><span class="ab-shine">Building homes.</span><br><span class="ab-shine accent">Creating happy living.</span></h2>
      <p class="ab-rise" style="--n:2">Felixa Builder Pvt. Ltd. is a Chennai-based real estate company creating quality homes through meticulous construction, thoughtful design and customer-centric practices.</p>
      <a class="ab-btn ab-rise" style="--n:3" href="">Our story <span aria-hidden="true">→</span></a>
    </div>
    <div class="ab-num ab-rise" style="--n:2">
      <b style="background-image:url('${I}about-2.jpg'),linear-gradient(135deg,#F4821D,#FFCB04)">20+</b>
      <span>Years of experience</span>
    </div>
  </div>
</section>`);

  const s = script.previousElementSibling, num = s.querySelector(".ab-num b");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  s.classList.add("wait");

  // start once the section is well inside the screen
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    s.classList.add("play");
    num.textContent = "0+";
    setTimeout(() => { // count up to 20 as the content arrives
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / 1400);
        num.textContent = Math.round(20 * (1 - (1 - t) ** 3)) + "+";
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 2100);
  }, { rootMargin: "0px 0px -35% 0px" }).observe(s);
})();
