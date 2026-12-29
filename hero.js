(() => {
  const N = "https://felixa.in/_next/image?w=1920&q=75&url=%2Fimages%2F";
  // To add a project, add one line: name, place, image URL, page link
  const P = [
    ["Felixa Raveraa", "Villas · Kelambakkam", N + "projects%2Fraveraa%2Fhero-elevation.webp", "felixa-raveraa-kelambakkam"],
    ["Sky Milano", "Villas · Navalur", N + "project-sky-milano.webp", "villas-for-sale-omr-navalur-chennai-felixa-sky-milano"],
  ];
  const COLS = 7, HOLD = 6500;

  document.currentScript.insertAdjacentHTML("beforebegin", `
<section class="rx" aria-roledescription="carousel">
  <div class="rx-stage"></div><div class="rx-shade"></div>
  <div class="rx-text" aria-live="polite"><p></p><h1></h1>
    <div class="rx-acts"><a class="rx-btn rx-go">Explore project →</a><a class="rx-btn rx-wa" href="https://wa.me/917200007879">WhatsApp us</a></div></div>
  <div class="rx-nav">${P.map((p, i) => `<button type="button" data-i="${i}"><img src="${p[2]}" alt=""><span><b>${p[0]}</b><small>${p[1]}</small></span><u></u></button>`).join("")}</div>
</section>`);

  const root = document.currentScript.previousElementSibling;
  const $ = (s) => root.querySelector(s);
  const stage = $(".rx-stage"), tabs = [...root.querySelectorAll(".rx-nav button")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = 0, timer;

  function show(n) {
    cur = n;
    clearTimeout(timer);
    const [name, place, src, link] = P[n];

    // New slide: one image cut into columns that rise left to right
    const slide = document.createElement("div");
    slide.className = "rx-slide";
    slide.setAttribute("role", "img");
    slide.setAttribute("aria-label", name);
    for (let i = 0; i < COLS; i++)
      slide.insertAdjacentHTML("beforeend",
        `<div class="rx-col" style="--i:${i};left:${(i * 100) / COLS}%;width:calc(${100 / COLS}% + 1px)">
           <div class="rx-pic" style="left:${-i * 100}%;width:${COLS * 100}%"><img src="${src}" alt=""></div><i></i></div>`);
    stage.append(slide);
    while (stage.children.length > 2) stage.firstChild.remove();

    // Text slides in from the left, word by word
    $(".rx-text p").textContent = place;
    $(".rx-text h1").innerHTML = name.split(" ").map((w, i) => `<span style="--w:${i}">${w}</span>`).join(" ");
    $(".rx-go").href = link;
    const text = $(".rx-text");
    text.classList.remove("in"); void text.offsetWidth; text.classList.add("in");

    tabs.forEach((t, i) => { t.classList.remove("on"); t.setAttribute("aria-pressed", i === n); });
    void tabs[n].offsetWidth;
    tabs[n].classList.add("on");
    if (!still) timer = setTimeout(() => show((cur + 1) % P.length), HOLD);
  }

  tabs.forEach((t) => (t.onclick = () => show(+t.dataset.i)));
  root.style.setProperty("--hold", HOLD + "ms");
  show(0);
})();
