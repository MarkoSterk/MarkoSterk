// The islet in the header: Voronoi cells in a disc. A click starts a calcium wave.
{
  const svg = document.getElementById("islet");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const NS = "http://www.w3.org/2000/svg";
  const R = 290, SPACING = 44;

  let seed = 7; // fixed seed: the same islet on every visit
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Jittered hexagonal grid; points outside the disc only shape the border cells.
  const points = [];
  for (let row = -9; row <= 9; row++)
    for (let col = -9; col <= 9; col++)
      points.push({
        x: (col + (row % 2 ? 0.5 : 0)) * SPACING + (rand() - 0.5) * 24,
        y: row * SPACING * 0.87 + (rand() - 0.5) * 24,
      });
  const edge = (p) => R - 24 + 16 * Math.sin(3 * Math.atan2(p.y, p.x) + 1);
  const cells = points.filter((p) => Math.hypot(p.x, p.y) < edge(p));

  // Cut a square down to the region closer to p than to any other point.
  function polygon(p) {
    let poly = [[-60, -60], [60, -60], [60, 60], [-60, 60]].map(([x, y]) => [p.x + x, p.y + y]);
    for (const q of points) {
      const dx = q.x - p.x, dy = q.y - p.y;
      if (q === p || Math.hypot(dx, dy) > 170) continue;
      const side = ([x, y]) => (x - (p.x + q.x) / 2) * dx + (y - (p.y + q.y) / 2) * dy;
      poly = poly.flatMap((a, i) => {
        const b = poly[(i + 1) % poly.length], sa = side(a), sb = side(b);
        const out = sa <= 0 ? [a] : [];
        if (sa * sb < 0) {
          const t = sa / (sa - sb);
          out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
        }
        return out;
      });
    }
    return poly.map((v) => v.map((n) => n.toFixed(1)).join()).join(" ");
  }

  function add(tag, attrs) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return svg.appendChild(el);
  }

  for (const c of cells) {
    const shape = polygon(c);
    add("polygon", { class: "cell", points: shape }).addEventListener("click", () => wave(c));
    c.glow = add("polygon", { class: "glow", points: shape });
    add("circle", { class: "nucleus", cx: c.x.toFixed(1), cy: c.y.toFixed(1), r: (5 + rand() * 2.5).toFixed(1) });
  }

  function wave(from) {
    for (const c of cells) {
      const d = Math.hypot(c.x - from.x, c.y - from.y);
      if (still.matches) { c.glow.style.opacity = d < 130 ? 1 : 0; continue; }
      c.glow.getAnimations().forEach((a) => a.cancel());
      c.glow.animate([{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }],
        { duration: 1500, delay: d * 4 + Math.random() * 120, easing: "ease-out" });
    }
  }

  wave(cells.reduce((a, b) => (a.x - a.y < b.x - b.y ? a : b)));

  document.getElementById("print").addEventListener("click", () => window.print());
}

// The project list, from projects.js
{
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const list = document.querySelector(".projects");
  for (const { name, about, text, links = {} } of PROJECTS) {
    const item = make("li");
    item.append(make("h3", "", name));
    if (about) item.append(make("p", "meta", about));
    item.append(make("p", "", text));
    const row = make("div", "links");
    for (const [label, address] of Object.entries(links)) {
      const a = make("a", "", label);
      a.href = address;
      row.append(a);
    }
    item.append(row);
    list.append(item);
  }
}
