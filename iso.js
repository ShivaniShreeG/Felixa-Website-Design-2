(() => {
  const scallop = Array.from({ length: 40 }, (_, i) => {
    const a = (i * Math.PI) / 20,
      r = i % 2 ? 27 : 31;
    return (32 + r * Math.cos(a)).toFixed(1) + "," + (32 + r * Math.sin(a)).toFixed(1);
  }).join(" ");
  const seal = `<svg viewBox="0 0 64 72" aria-hidden="true">
<path d="M20 48L13 70L22 66L28 72L34 52ZM44 48L51 70L42 66L36 72L30 52Z" fill="#F4821D"/>
<polygon points="${scallop}" fill="#FFCA06"/><circle cx="32" cy="32" r="21" fill="#fff"/>
<text x="32" y="37.500" text-anchor="middle" font-family="Montserrat,Arial" font-weight="800" font-size="15" fill="#242427">ISO</text></svg>`;

  const C = [
    ["9001:2015", "Quality management"],
    ["14001:2015", "Environmental management"],
    ["45001:2018", "Health & safety management"],
  ];
  document.currentScript.insertAdjacentHTML(
    "beforebegin",
    `<section class="iso" id="certifications" aria-label="Our certifications">
<h2>ISO certified<span>builder</span></h2>
<ul>${C.map(([n, d]) => `<li>${seal}<div><b>ISO ${n}</b><small>${d}</small></div></li>`).join("")}</ul></section>`,
  );
})();
