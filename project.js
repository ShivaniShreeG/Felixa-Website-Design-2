(() => {
  const I = "https://felixa.in/_next/image?w=1920&q=75&url=%2Fimages%2F",
    PHONE = "917200007879";

  // DUMMY page links. Replace this one line with your real page address later.
  const link = (page, id = "") => `#/${page}${id ? "/" + id : ""}`;

  // status: "ongoing", "upcoming" or "completed". Change it to move a project to another tab.
  // Countdown: add completion: "YYYY-MM-DD" to an ongoing project.
  // Optional: brochure: "brochures/raveraa.pdf"  and  handover: "Handover in 6 months"
  const P = [
    {
      id: "elora",
      status: "ongoing",
      type: "Apartments",
      name: "Felixa Elora",
      config: "2 & 3 BHK, 1,212 to 1,566 sq.ft",
      tags: ["Clubhouse", "Swimming pool", "Gym", "Coworking space"],
      place: "G.N. Mills, Coimbatore",
      price: "₹85 L*",
      note: "onwards",
      img: "https://elora.felixa.in/hero.webp",
    },
    {
      id: "raveraa",
      status: "ongoing",
      type: "Villas",
      name: "Felixa Raveraa",
      config: "3 BHK red brick villas",
      tags: ["Private garden", "2 car parks", "Clubhouse", "50+ amenities"],
      place: "Kelambakkam, OMR",
      price: "₹1.44 Cr*",
      note: "onwards",
      rera: "TNRERA/35/BLG/0128/2026",
      img: "projects%2Fraveraa%2Fhero-elevation.webp",
    },
    {
      id: "milano",
      status: "ongoing",
      type: "Villas",
      name: "Felixa Sky Milano",
      config: "3 BHK red brick villas",
      tags: [
        "Private green yard",
        "Vaastu compliant",
        "Clubhouse",
        "15+ amenities",
      ],
      place: "Navalur, OMR",
      price: "₹2.2 Cr*",
      note: "onwards",
      img: "project-sky-milano.webp",
    },
    {
      id: "arco",
      status: "completed",
      type: "Plots",
      name: "Felixa Arcobaleno",
      config: "574 to 1,480 sq.ft plots",
      tags: [
        "DTCP & RERA approved",
        "Gated community",
        "24/7 CCTV",
        "Play area",
      ],
      place: "Navalur, OMR",
      price: "₹5,299*",
      note: "per sq.ft",
      rera: "TN/35/Layout/0115/2025",
      img: "project-felixa-arcobaleno.jpeg",
    },
    {
      id: "silver",
      status: "completed",
      type: "Plots",
      name: "Silver Springs",
      config: "694 to 1,750 sq.ft plots",
      tags: [
        "DTCP & RERA approved",
        "Gated community",
        "6 ft compound wall",
        "Play area",
      ],
      place: "Guduvancheri",
      price: "₹2,499*",
      note: "per sq.ft",
      rera: "TNRERA/35/LO/4395/2025",
      img: "project-silver-springs.webp",
    },
    {
      id: "maplewood",
      status: "completed",
      type: "Plots",
      name: "Felixa Maplewood",
      config: "Plotted enclave",
      tags: ["Sold out"],
      place: "Navalur",
      price: "Sold out",
      note: "",
      rera: "TN/35/Layout/1471/2024",
      handover: "Sold out",
    },
    {
      id: "regio",
      status: "completed",
      type: "Plots",
      name: "Felixa Regio",
      config: "Plotted layout",
      tags: ["Sold out"],
      place: "Perumbakkam",
      price: "Sold out",
      note: "",
      handover: "Sold out",
    },
  ];
  const TABS = [
    ["ongoing", "Ongoing"],
    ["upcoming", "Upcoming"],
    ["completed", "Completed"],
  ];
  const icon = (d) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const pin = icon(
    "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z",
  );
  const phone = icon(
    "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.3.6 3.6.6.5 0 .9.4.9 1V20c0 .5-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.500-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.400 0 .8-.2 1.100z",
  );
  const chat = icon(
    "M12 3a9 9 0 0 0-7.8 13.500L3 21l4.600-1.200A9 9 0 1 0 12 3z",
  );
  const wa = (t) => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
  const count = (s) => P.filter((p) => p.status === s).length;

  const card = (
    p,
    i,
  ) => `<article class="pj-card" id="${p.id}" data-status="${p.status}" style="--d:${(i % 3) * 0.12}s">
<a class="pj-img" href="${link("project", p.id)}" aria-label="${p.name}"><em>${p.name}</em>${p.img ? `<img loading="lazy" src="${p.img.startsWith("http") ? p.img : I + p.img}" alt="${p.name}" onerror="this.remove()">` : ""}<span>${p.handover || TABS.find((t) => t[0] === p.status)[1]}</span></a>
<div class="pj-body"><h3><a href="${link("project", p.id)}">${p.name}</a></h3>
<div class="pj-row"><p class="pj-place">${pin}${p.place}</p>
<div class="pj-icons"><a href="${wa("I am interested in " + p.name)}" aria-label="WhatsApp about ${p.name}">${chat}</a><a href="tel:+${PHONE}" aria-label="Call about ${p.name}">${phone}</a></div></div>
<dl><div><dt>Type</dt><dd>${p.type}</dd></div><div><dt>Configuration</dt><dd>${p.config}</dd></div></dl>
<div class="pj-acts"><a class="pj-btn" href="${link("project", p.id)}">View project</a><a class="pj-btn" href="${p.brochure || link("brochure", p.id)}">Download brochure</a><a class="pj-btn solid" href="${link("enquire", p.id)}">Enquire now</a></div>
${p.rera ? `<small>RERA: ${p.rera}</small>` : ""}</div></article>`;

  document.currentScript.insertAdjacentHTML(
    "beforebegin",
    `<section class="pj" id="projects">
<div class="pj-head"><h2>Pride in <span>every project</span></h2><p>Homes and plots from Felixa, in Chennai and Coimbatore.</p>
<div class="pj-tabs">${TABS.map(([k, n], i) => `<button type="button" data-tab="${k}" aria-pressed="${!i}">${n} <i>${count(k)}</i></button>`).join("")}</div></div>
<div class="pj-grid">${P.map(card).join("")}</div>
<p class="pj-empty" hidden></p>
<div class="pj-foot"><a class="pj-btn solid" href="${link("projects")}">View all projects</a></div></section>`,
  );

  const s = document.getElementById("projects"),
    btns = [...s.querySelectorAll(".pj-tabs button")],
    empty = s.querySelector(".pj-empty");

  const tick = () =>
    s.querySelectorAll(".pj-count").forEach((el) => {
      const t =
        Math.max(0, new Date(el.dataset.end + "T23:59:59+05:30") - Date.now()) /
        1000;
      el.innerHTML = [
        ["Days", t / 86400],
        ["Hrs", (t / 3600) % 24],
        ["Min", (t / 60) % 60],
        ["Sec", t % 60],
      ]
        .map(([n, v]) => `<b>${Math.floor(v)}<i>${n}</i></b>`)
        .join("");
    });
  tick();
  if (s.querySelector(".pj-count")) setInterval(tick, 1000);

  const show = (k) => {
    btns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.tab === k));
    s.querySelectorAll(".pj-card").forEach((c) => {
      c.hidden = c.dataset.status !== k;
    });
    empty.hidden = count(k) > 0;
    empty.innerHTML = `No ${k} projects are listed here yet. <a href="https://wa.me/${PHONE}">Ask us on WhatsApp</a>`;
  };
  btns.forEach((b) => (b.onclick = () => show(b.dataset.tab)));
  show("ongoing");
})();
/* ===== paste at the very BOTTOM of your projects JS (after the last "})();") ===== */
(() => {
  const s = document.getElementById("projects");
  const head = s.querySelector(".pj-head"), tabs = s.querySelector(".pj-tabs");
  const btns = [...tabs.querySelectorAll("button")], cards = [...s.querySelectorAll(".pj-card")];

  // heading
  head.querySelector("h2").innerHTML = '<span class="pj-shine">Pride in</span> <span class="pj-shine accent">every project</span>';
  head.insertAdjacentHTML("afterbegin", '<p class="pj-eyebrow">Our projects</p>');

  // sliding pill behind the active tab
  const pill = document.createElement("span");
  pill.className = "pj-pill";
  tabs.prepend(pill);
  const move = () => {
    const b = tabs.querySelector('[aria-pressed="true"]');
    pill.style.width = b.offsetWidth + "px";
    pill.style.transform = `translateX(${b.offsetLeft}px)`;
  };
  move();
  addEventListener("resize", move);
  document.fonts?.ready.then(move);

  // cards rise in on scroll, and again on every tab change
  const animate = "IntersectionObserver" in window;
  const io = animate && new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.replace("pj-wait", "pj-in");
    io.unobserve(e.target);
  }), { threshold: 0.12 });
  const replay = () => animate && cards.forEach((c) => {
    io.unobserve(c);
    c.classList.remove("pj-in");
    c.classList.add("pj-wait");
    io.observe(c);
  });
  replay();
  btns.forEach((b) => b.addEventListener("click", () => { move(); replay(); }));
})();
