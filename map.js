"use strict";
/*
  The mind map at the top of the page. It is made from the areas and features in status.js, so there is nothing to edit here
  when the project changes. A new area wants an `icon` and, when its name is long, a `short` one: see ICONS below.

  Everything on the map is one list of items that glide to where they belong. "place" decides where that is: all around the
  middle, or, with one area open, that area in the middle and the others in a row at the bottom. Lines are drawn on a canvas
  behind the buttons.
*/
const ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  weights: '<path d="M8 12h8M8 6.5v11M16 6.5v11M4.5 9v6M19.5 9v6"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4"/>',
  ticket: '<path d="M4 7.5h16v3a1.8 1.8 0 0 0 0 3.6v2.9H4v-2.9a1.8 1.8 0 0 0 0-3.6zM14 8v1.5M14 11.5v1.5M14 15v1.5"/>',
  book: '<path d="M12 6.8C10 5.3 7 5 4 5.4v12.8c3-.4 6-.1 8 1.4 2-1.5 5-1.8 8-1.4V5.4c-3-.4-6-.1-8 1.4zM12 6.8v12.8"/>',
  people: '<circle cx="9" cy="8.5" r="3.3"/><path d="M3 19.5c0-3.6 2.6-5.7 6-5.7s6 2.1 6 5.7M15.5 5.6a3.2 3.2 0 0 1 0 5.9M17.6 14.4c2.1.8 3.4 2.6 3.4 5.1"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17"/>',
  route: '<circle cx="6" cy="18.5" r="2"/><circle cx="18" cy="5.5" r="2"/><path d="M8 18.5h7.5a3.25 3.25 0 0 0 0-6.5h-7a3.25 3.25 0 0 1 0-6.5H16"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.6"/><path d="M11 18h2"/>',
  moon: '<path d="M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7zM17 4.5v3.4M15.3 6.2h3.4"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.8"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2"/>',
  layers: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5zM4 12.5l8 4.3 8-4.3M4 16.3l8 4.2 8-4.2"/>',
  rings: '<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>',
};

function icon(name) {
  const box = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  for (const [key, value] of Object.entries({ viewBox: "0 0 24 24", class: "icon", "aria-hidden": "true" })) box.setAttribute(key, value);
  box.innerHTML = ICONS[name] ?? '<circle cx="12" cy="12" r="3"/>';
  return box;
}

/** A disc with an icon, and a ring that shows how much of the area is built. */
function disc(area) {
  const share = area.features.length ? count(area.features, isBuilt) / area.features.length : 0;
  const ring = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  for (const [key, value] of Object.entries({ viewBox: "0 0 56 56", class: "ring", "aria-hidden": "true" })) ring.setAttribute(key, value);
  ring.innerHTML = `<circle cx="28" cy="28" r="26.5" class="rail"/>${share ? `<circle cx="28" cy="28" r="26.5" class="done" pathLength="100" stroke-dasharray="${share * 100} 100" transform="rotate(-90 28 28)"/>` : ""}`;
  return make("span", { class: "disc" }, ring, icon(area.icon));
}

function showMap(areas, features, together = {}) {
  const box = $("mind"), panel = $("mind-panel"), title = $("mind-title"), tip = $("mind-tip");
  const canvas = box.querySelector("canvas"), pen = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const order = Object.keys(MATURITY);
  let width = 0, height = 0, small = false, stacked = false; // stacked: the text stands below the map, not beside it.
  let open = null, chosen = null, over = null, only = null, wanted = "";
  let focus = 0; // From 0, everything, to 1, inside one area.

  // What stands on the map. x and y are where it is now, toX and toY where it belongs.
  const item = extra => ({ x: 0, y: 0, speedX: 0, speedY: 0, toX: 0, toY: 0, size: 1, toSize: 1, shown: 0, toShown: 1, wait: 0, ...extra });
  const heart = item({ element: make("button", { type: "button", class: "heart", "aria-label": "Show everything" }, make("img", { src: "icon.png", alt: "" })) });
  const nodes = areas.map((area, index) => {
    const number = make("small", {});
    const node = item({ area, index, number, wait: 120 + index * 45, links: new Map(),
      element: make("button", { type: "button", class: "node", "aria-label": `${area.name}: ${count(area.features, isBuilt)} of ${area.features.length} built` },
        disc(area), make("span", { class: "name" }, make("b", {}, area.short ?? area.name), number)) });
    node.leaves = [...area.features].sort((a, b) => order.indexOf(maturity(a)) - order.indexOf(maturity(b))).map((feature, at) => {
      const state = maturity(feature);
      return item({ feature, node, state, wait: 420 + index * 45 + at * 22, phase: index * 1.7 + at * 2.3,
        element: make("button", { type: "button", class: `leaf ${isThere(feature) ? "" : "off"}`, tabindex: "-1" }, sign(state), make("span", {}, feature.name), make("span", { class: "hidden-text" }, `, ${MATURITY[state]}`)) });
    });
    return node;
  });
  const leaves = nodes.flatMap(node => node.leaves), all = [heart, ...nodes, ...leaves];
  for (const node of nodes) $("mind-items").append(make("div", { role: "group", "aria-label": node.area.name }, node.element, ...node.leaves.map(leaf => leaf.element)));
  $("mind-items").prepend(heart.element);

  // Which areas use each other: the parts of "together", each at home in an area.
  const homeOf = name => nodes.find(node => node.area.name === (together.homes?.[name] ?? name));
  for (const { from, to, state } of together.links ?? []) {
    const a = homeOf(from), b = homeOf(to);
    if (!a || !b || a === b) continue;
    for (const [one, other] of [[a, b], [b, a]]) if (one.links.get(other) !== "real") one.links.set(other, state ? "open" : "real");
  }

  /** Points on an oval, spread evenly along its edge. 0 is the top, and 1 is the top again. */
  function oval(radiusX, radiusY) {
    const steps = 720, along = [0];
    const point = step => { const turn = step / steps * Math.PI * 2 - Math.PI / 2; return [Math.cos(turn) * radiusX, Math.sin(turn) * radiusY]; };
    for (let step = 1; step <= steps; step++) { const [a, b] = point(step - 1), [c, d] = point(step); along.push(along[step - 1] + Math.hypot(c - a, d - b)); }
    return { edge: along[steps], at: part => {
      const goal = (part % 1 + 1) % 1 * along[steps];
      let low = 0, high = steps;
      while (low < high) { const half = (low + high) >> 1; if (along[half] < goal) low = half + 1; else high = half; }
      return point(low);
    } };
  }

  function placeAll() {
    const middleX = width / 2, middleY = height / 2 + (small ? 22 : 12);
    const outer = oval(Math.min(width / 2 - (small ? 18 : 44), 540), height / 2 - (small ? 48 : 46));
    const spare = small ? 4 : 7, whole = nodes.reduce((sum, node) => sum + node.leaves.length + spare, 0);
    Object.assign(heart, { toX: middleX, toY: middleY, toSize: small ? .72 : 1, toShown: 1 });
    let start = -(nodes[0].leaves.length + spare) / whole / 2;
    for (const node of nodes) {
      const share = (node.leaves.length + spare) / whole, middle = start + share / 2;
      const [x, y] = outer.at(middle), near = small ? (node.index % 2 ? .74 : .5) : node.index % 2 ? .66 : .52;
      Object.assign(node, { toX: middleX + x * near, toY: middleY + y * near, toSize: small ? .68 : .93, toShown: 1, toward: Math.atan2(y, x) });
      const many = node.leaves.length, gap = Math.min(share * outer.edge * .88 / many, 24) / outer.edge;
      node.leaves.forEach((leaf, at) => {
        const [leafX, leafY] = outer.at(middle + (at - (many - 1) / 2) * gap), far = at % 2 ? .925 : 1;
        Object.assign(leaf, { toX: middleX + leafX * far, toY: middleY + leafY * far, toSize: small ? .62 : .8, toShown: 1, side: leafX < 0 ? -1 : 1 });
      });
      start += share;
    }
    placeNames();
  }

  /** Puts each name under its disc or beside it, wherever it hits nothing. */
  function placeNames() {
    const round = one => { const half = one === heart ? 48 : 28 * one.toSize + 3; return [one.toX - half, one.toY - half, one.toX + half, one.toY + half]; };
    const taken = [heart, ...nodes].map(round);
    const shared = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
    for (const node of nodes) {
      const { toX: x, toY: y } = node, half = 28 * node.toSize, wide = textWidth(node);
      const spots = { "": [x - wide / 2, y + half + 5, x + wide / 2, y + half + 37], east: [x + half + 9, y - 17, x + half + 9 + wide, y + 17], west: [x - half - 9 - wide, y - 17, x - half - 9, y + 17] };
      // Above and below the middle, branches pass through the place under a disc.
      const steep = Math.abs(Math.sin(node.toward)) > .75, outward = x < heart.toX ? "west" : "east", inward = outward === "west" ? "east" : "west";
      const wish = small ? [""] : steep ? [outward, inward, ""] : ["", outward, inward];
      // Lines that would run through the name: the branch to this part, and those to its features.
      const passes = [[heart, node], ...node.leaves.map(leaf => [leaf, node])].flatMap(([from, to]) => [.3, .4, .5, .6, .7, .8].map(t => [from.toX + (to.toX - from.toX) * t, from.toY + (to.toY - from.toY) * t]));
      const hits = wish.map((side, at) => taken.reduce((sum, other) => sum + shared(spots[side], other), 0) + at * 6
        + count(passes, ([px, py]) => px > spots[side][0] && px < spots[side][2] && py > spots[side][1] && py < spots[side][3]) * 12);
      node.beside = wish[hits.indexOf(Math.min(...hits))];
      taken.push(spots[node.beside]);
    }
  }
  const measure = document.createElement("canvas").getContext("2d");
  const textWidth = node => { measure.font = "600 13px system-ui, sans-serif"; return measure.measureText(node.area.short ?? node.area.name).width + 4; };

  function placeOne() {
    const room = stacked ? width : width - panel.offsetWidth - 16, many = open.leaves.length;
    // The others wait in a row at the bottom, the sloth first: it leads back.
    const row = [heart, ...nodes], perRow = small ? 7 : row.length, step = Math.min(small ? 48 : 54, (room - 24) / perRow);
    row.forEach((one, at) => {
      const line = Math.floor(at / perRow), lines = Math.ceil(row.length / perRow), inLine = Math.min(perRow, row.length - line * perRow);
      Object.assign(one, { toX: room / 2 + (at % perRow - (inLine - 1) / 2) * step, toY: height - 36 - (lines - 1 - line) * 46, toSize: one === heart ? .46 : .64, toShown: 1, toward: Math.PI / 2 });
      for (const leaf of one.leaves ?? []) Object.assign(leaf, { toX: one.toX, toY: one.toY, toSize: .2, toShown: 0 });
    });
    const bottom = height - (small ? 116 : 84);
    if (small) {
      Object.assign(open, { toX: 44, toY: 96, toSize: .92 });
      const step = Math.min(38, (bottom - 158) / Math.max(many - 1, 1));
      open.leaves.forEach((leaf, at) => Object.assign(leaf, { toX: 80, toY: 156 + at * step, toSize: 1, toShown: 1, side: 1 }));
      return;
    }
    const middleY = (bottom + 52) / 2, right = Math.ceil(many / 2);
    Object.assign(open, { toX: room / 2, toY: middleY, toSize: 1.5 });
    open.leaves.forEach((leaf, at) => {
      const side = at < right ? 1 : -1, inSide = side > 0 ? right : many - right, place = (side > 0 ? at : at - right) - (inSide - 1) / 2;
      const step = Math.min(52, (bottom - 90) / Math.max(inSide - 1, 1)), bend = Math.cos(place / Math.max(inSide / 2, 2.5) * 1.25);
      Object.assign(leaf, { toX: room / 2 + side * (92 + 62 * Math.max(bend, 0)), toY: middleY + place * step, toSize: 1, toShown: 1, side });
      leaf.element.lastElementChild.previousElementSibling.style.maxWidth = `${Math.max(90, room / 2 - 92 - 62 * Math.max(bend, 0) - 30)}px`;
    });
  }

  const matches = leaf => (only === null || leaf.state === only) && (!wanted || leaf.feature.name.toLowerCase().includes(wanted));

  function update() {
    small = innerWidth <= 680; stacked = innerWidth <= 1240;
    box.classList.toggle("inside", !!open);
    box.classList.toggle("tight", small);
    box.style.height = small ? `${open ? Math.max(540, 150 + open.leaves.length * 36 + 116) : 600}px` : "";
    width = box.clientWidth; height = box.clientHeight;
    const sharp = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(width * sharp) || canvas.height !== Math.round(height * sharp)) { canvas.width = Math.round(width * sharp); canvas.height = Math.round(height * sharp); }
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    if (open) placeOne(); else placeAll();
    for (const node of nodes) {
      const found = count(node.leaves, matches), filtered = only !== null || !!wanted;
      node.number.textContent = filtered ? String(found) : `${count(node.leaves, leaf => isBuilt(leaf.feature))} of ${node.leaves.length}`;
      node.faded = !open && (filtered ? !found : over && over !== node && !over.links.has(node));
      node.lit = open ? open.links.get(node) === "real" : over === node;
      node.element.classList.toggle("faded", node.faded);
      node.element.classList.toggle("open", node === open);
      for (const side of ["west", "east"]) node.element.classList.toggle(side, !open && node.beside === side);
      node.element.classList.toggle("lit", node.lit);
      node.element.setAttribute("aria-expanded", String(node === open));
      for (const leaf of node.leaves) {
        const quiet = !matches(leaf) || (!open && over && over !== node);
        if (leaf.toShown) leaf.toShown = quiet ? .13 : 1;
        leaf.element.tabIndex = node === open ? 0 : -1;
        leaf.element.classList.toggle("left", leaf.side < 0);
        leaf.element.classList.toggle("chosen", chosen === leaf);
      }
    }
    title.replaceChildren(...(open ? [back] : [make("h2", {}, "Map of everything"), make("p", {}, small ? "Tap a part to look inside." : `${features.length} features in ${areas.length} parts. Tap one to look inside.`)]));
    wake();
  }
  const back = make("button", { type: "button", class: "back" }, "‹ Everything");
  back.addEventListener("click", () => go(null));

  function go(node, leaf = null) {
    const moved = open !== node;
    open = node; chosen = leaf; over = null; tip.hidden = true;
    fillPanel();
    update();
    if (moved && !node) heart.element.blur();
    // The map grows on a phone: start at its top.
    if (moved && small && box.getBoundingClientRect().top < 60) box.scrollIntoView({ block: "start" });
  }

  function fillPanel() {
    panel.hidden = !open;
    if (!open) return;
    const { area } = open;
    if (chosen) {
      const { feature, state } = chosen;
      const up = make("button", { type: "button", class: "back" }, `‹ ${area.name}`);
      up.addEventListener("click", () => go(open));
      panel.replaceChildren(up, make("h3", {}, feature.name), make("p", { class: "at" }, sign(state), MATURITY[state] + (feature.size ? ` · ${SIZES[feature.size]} amount of work` : "")),
        make("p", { class: "tells" }, feature.about), make("div", { class: "detail" }, findings(feature)));
    } else {
      const chip = (other, state) => {
        const button = make("button", { type: "button", class: state === "real" ? "" : "open", ...(state === "real" ? {} : { title: "Not yet" }) }, icon(other.area.icon), other.area.short ?? other.area.name);
        button.addEventListener("click", () => go(other));
        return button;
      };
      const linked = [...open.links].sort((a, b) => b[1].localeCompare(a[1]));
      const picture = area.pictures?.[0];
      panel.replaceChildren(make("div", { class: "lead" }, make("div", {}, make("h3", {}, area.name), make("p", { class: "at" }, steps(area.level), LEVELS[area.level] ?? "")), ...(picture ? [phone(picture)] : [])),
        make("p", { class: "tells" }, area.summary ?? ""),
        make("dl", {}, make("dt", {}, "Best at"), make("dd", {}, area.best ?? ""), make("dt", {}, "Weakest at"), make("dd", {}, area.weak ?? "")),
        ...(linked.length ? [make("h4", {}, "Works with", ...(linked.some(([, state]) => state !== "real") ? [make("span", {}, " (dashed: not yet)")] : [])), make("div", { class: "chips" }, ...linked.map(([other, state]) => chip(other, state)))] : []),
        make("a", { class: "more", href: "#" + slug(area.name) }, "All details"));
    }
    panel.scrollTop = 0;
  }

  // Drawing.
  const curveTo = (a, b, bend) => { const middleX = (a.x + b.x) / 2, middleY = (a.y + b.y) / 2; return [middleX - (b.y - a.y) * bend, middleY + (b.x - a.x) * bend]; };
  const onCurve = (a, [x, y], b, t) => [(1 - t) ** 2 * a.x + 2 * (1 - t) * t * x + t * t * b.x, (1 - t) ** 2 * a.y + 2 * (1 - t) * t * y + t * t * b.y];
  function glow(x, y, size, alpha) {
    const light = pen.createRadialGradient(x, y, 0, x, y, size);
    light.addColorStop(0, `rgba(190,212,255,${alpha})`); light.addColorStop(.3, `rgba(122,167,255,${alpha * .45})`); light.addColorStop(1, "rgba(122,167,255,0)");
    pen.fillStyle = light; pen.beginPath(); pen.arc(x, y, size, 0, 7); pen.fill();
  }
  const LINE = { proven: "244,245,247", checked: "122,167,255", unproven: "122,167,255", building: "227,181,103", planned: "160,167,176", missing: "127,135,145" };

  function draw(time) {
    pen.clearRect(0, 0, width, height);
    const wide = 1 - focus;
    if (wide > .02) {
      for (const part of [.3, .62, 1]) {
        pen.strokeStyle = `rgba(160,180,220,${.055 * wide})`; pen.lineWidth = 1;
        pen.beginPath(); pen.ellipse(heart.toX, heart.toY, Math.min(width / 2 - 30, 554) * part, (height / 2 - 32) * part, 0, 0, 7); pen.stroke();
      }
      glow(heart.x, heart.y, 150, .16 * wide);
    }
    if (open) glow(open.x, open.y, 170, .16 * focus);
    for (const node of nodes) {
      const lit = node === open || over === node, bend = node.index % 2 ? .13 : -.13;
      // The branch: thick in the middle of the map, thin at its end.
      const strength = node.shown * wide * (node.faded ? .15 : over === node ? 1 : .55);
      if (strength > .02) {
        const turn = curveTo(heart, node, bend), one = [], other = [];
        for (let step = 0; step <= 14; step++) {
          const t = step / 14, [x, y] = onCurve(heart, turn, node, t), [nextX, nextY] = onCurve(heart, turn, node, t + .01), long = Math.hypot(nextX - x, nextY - y) || 1;
          const half = (small ? 2 : 3.2) * (1 - t) + .8, acrossX = -(nextY - y) / long * half, acrossY = (nextX - x) / long * half;
          one.push([x + acrossX, y + acrossY]); other.unshift([x - acrossX, y - acrossY]);
        }
        pen.fillStyle = `rgba(122,167,255,${.62 * strength})`;
        pen.beginPath(); [...one, ...other].forEach(([x, y], at) => at ? pen.lineTo(x, y) : pen.moveTo(x, y)); pen.fill();
        if (!calm.matches && !node.faded) {
          const t = (time / 5200 + node.index * .381) % 1, [x, y] = onCurve(heart, turn, node, t);
          glow(x, y, 9, Math.sin(t * Math.PI) * strength);
        }
      }
      const flat = node === open ? focus : 0;
      for (const leaf of node.leaves) {
        if (leaf.shown < .03) continue;
        const long = Math.hypot(leaf.x - node.x, leaf.y - node.y), side = leaf.side;
        const outX = Math.cos(node.toward), outY = Math.sin(node.toward);
        const isOpen = !isThere(leaf.feature), bright = leaf === chosen || leaf === hovered;
        pen.strokeStyle = `rgba(${LINE[leaf.state]},${leaf.shown * (bright ? 1 : lit ? .6 : .3)})`;
        pen.lineWidth = bright ? 1.8 : 1.1;
        pen.setLineDash(isOpen ? [3, 4] : []);
        pen.beginPath(); pen.moveTo(node.x, node.y);
        const spreadX = [node.x + outX * long * .5, leaf.x - Math.cos(node.toward) * long * .25], spreadY = [node.y + outY * long * .5, leaf.y - Math.sin(node.toward) * long * .25];
        // Inside a part the lines leave sideways, or on a phone run down and turn to each name.
        const flatX = small ? [node.x, node.x] : [node.x + side * long * .5, leaf.x - side * long * .45], flatY = small ? [leaf.y - 8, leaf.y] : [node.y, leaf.y];
        const mix = (a, b) => a + (b - a) * flat;
        pen.bezierCurveTo(mix(spreadX[0], flatX[0]), mix(spreadY[0], flatY[0]), mix(spreadX[1], flatX[1]), mix(spreadY[1], flatY[1]), leaf.x, leaf.y);
        pen.stroke();
      }
      pen.setLineDash([]);
    }
    // What the part under the pointer works with.
    if (over && !open) for (const [other, state] of over.links) {
      const turn = [(over.x + other.x) / 2 * .45 + heart.x * .55, (over.y + other.y) / 2 * .45 + heart.y * .55];
      pen.strokeStyle = state === "real" ? "rgba(244,245,247,.75)" : "rgba(227,181,103,.7)"; pen.lineWidth = 1.5;
      pen.setLineDash(state === "real" ? [] : [4, 5]);
      pen.beginPath(); pen.moveTo(over.x, over.y); pen.quadraticCurveTo(...turn, other.x, other.y); pen.stroke();
      pen.setLineDash([]);
      if (state === "real" && !calm.matches) glow(...onCurve(over, turn, other, time / 1500 % 1), 10, 1);
    }
  }

  // Moving. It rests when nothing is seen of it.
  let hovered = null, dragged = null, running = false, seen = false, before = 0, began = 0;
  function frame(time) {
    if (!seen) { running = false; return; }
    began ||= time;
    const past = Math.min((time - before) / 1000, .04), still = calm.matches; before = time;
    let moving = false;
    focus = still ? +!!open : focus + ((open ? 1 : 0) - focus) * (1 - Math.exp(-past * 9));
    for (const one of all) {
      if (!still && time - began < one.wait) { moving = true; continue; }
      if (still) Object.assign(one, { x: one.toX, y: one.toY, size: one.toSize, shown: one.toShown, speedX: 0, speedY: 0 });
      else {
        const goalX = one.toX + (dragged && one.node === dragged ? dragged.pulledX * .75 : one === dragged ? dragged.pulledX : 0), goalY = one.toY + (dragged && one.node === dragged ? dragged.pulledY * .75 : one === dragged ? dragged.pulledY : 0);
        const pull = one === dragged ? 400 : 105, brake = one === dragged ? 38 : 16;
        one.speedX += ((goalX - one.x) * pull - one.speedX * brake) * past; one.speedY += ((goalY - one.y) * pull - one.speedY * brake) * past;
        one.x += one.speedX * past; one.y += one.speedY * past;
        const ease = 1 - Math.exp(-past * 10);
        one.size += (one.toSize - one.size) * ease; one.shown += (one.toShown - one.shown) * ease;
        moving ||= Math.abs(one.speedX) + Math.abs(one.speedY) > 2 || Math.abs(one.toShown - one.shown) > .01;
      }
      let x = one.x, y = one.y;
      // The leaves stir a little, as in a light wind.
      if (one.feature && !open && !still) { x += Math.sin(time / 1900 + one.phase) * 2; y += Math.cos(time / 2300 + one.phase) * 2; }
      const style = one.element.style;
      style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
      style.setProperty("--size", one.size.toFixed(3));
      style.opacity = one.feature ? one.shown.toFixed(2) : one.faded ? .3 : one.shown.toFixed(2);
      style.visibility = one.shown < .03 ? "hidden" : "visible";
    }
    draw(time);
    if (still || (open && !moving && focus > .995)) running = false; else requestAnimationFrame(frame);
  }
  function wake() { if (!running && seen) { running = true; before = performance.now(); requestAnimationFrame(frame); } }

  // Pointer and keys.
  function hover(node, leaf = null) {
    if (dragged || (over === node && hovered === leaf)) return;
    hovered = leaf;
    over = open ? null : node;
    tip.hidden = !leaf || !!open;
    if (leaf && !open) {
      tip.replaceChildren(sign(leaf.state), make("span", {}, make("b", {}, leaf.feature.name), make("small", {}, `${leaf.node.area.name} · ${MATURITY[leaf.state]}`)));
      const half = tip.offsetWidth / 2 + 10;
      tip.style.transform = `translate(${Math.min(Math.max(leaf.toX, half), width - half) - tip.offsetWidth / 2}px, ${leaf.toY > height / 2 ? leaf.toY - tip.offsetHeight - 14 : leaf.toY + 14}px)`;
    }
    if (open) wake(); else update();
  }
  const mouse = event => event.pointerType !== "touch";
  for (const node of nodes) {
    const { element } = node;
    let from = null, pulled = false;
    element.addEventListener("pointerenter", event => mouse(event) && hover(node));
    element.addEventListener("pointerleave", event => mouse(event) && hover(null));
    element.addEventListener("focus", () => element.matches(":focus-visible") && hover(node));
    element.addEventListener("blur", () => hover(null));
    // A part can be pulled, and springs back.
    element.addEventListener("pointerdown", event => { pulled = false; if (mouse(event) && event.button === 0 && !open && !calm.matches) from = [event.clientX, event.clientY, event.pointerId]; });
    element.addEventListener("pointermove", event => {
      if (!from) return;
      const byX = event.clientX - from[0], byY = event.clientY - from[1];
      if (!pulled && Math.hypot(byX, byY) < 5) return;
      if (!pulled) { pulled = true; dragged = node; element.setPointerCapture(from[2]); }
      node.pulledX = byX; node.pulledY = byY;
    });
    const drop = () => { from = null; if (dragged === node) dragged = null; };
    element.addEventListener("pointerup", drop);
    element.addEventListener("pointercancel", drop);
    element.addEventListener("click", () => { if (pulled) { pulled = false; return; } go(node); });
    for (const leaf of node.leaves) {
      leaf.element.addEventListener("pointerenter", event => mouse(event) && hover(node, leaf));
      leaf.element.addEventListener("pointerleave", event => mouse(event) && hover(null));
      // On a small screen the text below would be out of sight.
      leaf.element.addEventListener("click", () => open === node && stacked ? openFeature(leaf.feature) : go(node, stacked ? null : leaf));
    }
  }
  heart.element.addEventListener("click", () => go(null));
  box.addEventListener("keydown", event => {
    if (!open || event.target === find) return;
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (event.key === "Escape") { const last = open; go(null); last.element.focus(); }
    else if (by) { event.preventDefault(); go(nodes[(open.index + by + nodes.length) % nodes.length]); open.element.focus(); }
  });

  // Finding a feature by its name.
  const find = $("mind-find"), found = $("mind-found");
  const search = () => {
    wanted = find.value.trim().toLowerCase();
    const hits = wanted ? leaves.filter(leaf => leaf.feature.name.toLowerCase().includes(wanted)).slice(0, 6) : [];
    found.hidden = !wanted;
    found.replaceChildren(...(hits.length ? hits.map(leaf => {
      const button = make("button", { type: "button" }, sign(leaf.state), make("span", {}, leaf.feature.name, make("small", {}, leaf.node.area.name)));
      button.addEventListener("click", () => pickHit(leaf));
      return make("li", {}, button);
    }) : [make("li", { class: "none" }, "Nothing with that name")]));
    update();
    return hits;
  };
  const pickHit = leaf => { find.value = ""; search(); find.blur(); go(leaf.node, stacked ? null : leaf); if (stacked) openFeature(leaf.feature); };
  find.addEventListener("input", search);
  find.addEventListener("keydown", event => {
    if (event.key === "Enter") { const [first] = search(); if (first) pickHit(first); }
    if (event.key === "Escape") { find.value = ""; search(); }
  });

  const buttons = Object.entries(MATURITY).map(([key, label]) => {
    const button = make("button", { type: "button", "aria-pressed": "false" }, sign(key), label, make("span", {}, String(count(leaves, leaf => leaf.state === key))));
    button.addEventListener("click", () => {
      only = only === key ? null : key;
      for (const other of buttons) other.setAttribute("aria-pressed", String(other === button && only !== null));
      update();
    });
    return button;
  });
  $("legend").append(...buttons);

  update();
  for (const one of all) Object.assign(one, { x: heart.toX, y: heart.toY, size: .3 });
  let last = 0;
  new ResizeObserver(() => { if (box.clientWidth !== last || box.clientHeight !== height) { last = box.clientWidth; update(); } }).observe(box);
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; wake(); }).observe(box);
}
