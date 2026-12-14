(function () {
"use strict";

/* Pencil-trail cursor.
   The native pointer stays visible and keeps its arrow; this layer only draws
   the sketch that follows it. Four independent strokes read from a short buffer
   of the pointer's real path, each with its own delay, length, offset and
   wobble, so the shape is a record of how you actually moved — long flowing
   lines on a fast horizontal sweep, a vertical stroke when you move vertically,
   crescents and kinks when you change direction, partial loops when you circle.

   Strokes are rebuilt each frame as Catmull-Rom curves (emitted as cubic
   beziers) and split into three tapering segments. When the pointer stops the
   trail retracts and fades, and a small cracker keeps burning at the nose.

   Skipped on touch/coarse pointers and under prefers-reduced-motion. */

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (!reducedMotion.matches && finePointer.matches) {
  const SVG_NS = "http://www.w3.org/2000/svg";

  /* Per stroke: how far behind the pointer it sits (ms), how much of the path
     it keeps (ms), thickness, ink, base opacity, sideways offset and wobble. */
  const STROKES = [
    { delay: 0, span: 280, width: 3.4, ink: "primary", opacity: 1, offset: 0.9, wobble: 2.2, seed: 0.7 },
    { delay: 34, span: 380, width: 2.6, ink: "primary", opacity: 0.86, offset: 4.2, wobble: 3.2, seed: 2.4 },
    { delay: 68, span: 470, width: 2.2, ink: "soft", opacity: 0.7, offset: 7.4, wobble: 4.2, seed: 4.9 },
    { delay: 104, span: 330, width: 3.0, ink: "primary", opacity: 0.8, offset: -4.8, wobble: 2.8, seed: 6.2 },
  ];

  const root = document.createElement("div");
  root.className = "sketch-trail";
  root.setAttribute("aria-hidden", "true");
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "sketch-trail__canvas");
  svg.setAttribute("focusable", "false");
  root.appendChild(svg);
  document.body.appendChild(root);

  /* One path per stroke: four wide lines in the air at a time, each drawn as a
     single continuous run rather than broken into tapering pieces. */
  const SEGMENTS = [{ from: 0, to: 1, factor: 1 }];

  const layers = STROKES.map((config) => {
    const group = document.createElementNS(SVG_NS, "g");
    group.setAttribute("class", "sketch-trail__stroke");
    const paths = SEGMENTS.map((segment) => {
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", `var(--sketch-ink-${config.ink})`);
      path.setAttribute("stroke-width", String(config.width));
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      path.setAttribute("stroke-opacity", "0");
      path.setAttribute("vector-effect", "non-scaling-stroke");
      path.dataset.segment = String(segment.factor);
      group.appendChild(path);
      return path;
    });
    svg.appendChild(group);
    return { config, group, paths };
  });

  /* Idle state: a small ember at the nose of the pointer. Its outline is a
     jagged polygon that trembles and turns, and the glow behind it is the same
     polygon blurred, so nothing round appears around a stopped cursor. */
  const defs = document.createElementNS(SVG_NS, "defs");
  defs.innerHTML =
    '<filter id="sketch-burn-soft" x="-120%" y="-120%" width="340%" height="340%">' +
    '<feGaussianBlur stdDeviation="2.6"/>' +
    "</filter>";
  svg.appendChild(defs);

  const burn = document.createElementNS(SVG_NS, "g");
  burn.setAttribute("class", "sketch-trail__burn");

  const emberGlow = document.createElementNS(SVG_NS, "path");
  emberGlow.setAttribute("fill", "var(--sketch-ink-primary)");
  emberGlow.setAttribute("filter", "url(#sketch-burn-soft)");
  emberGlow.setAttribute("opacity", "0");
  burn.appendChild(emberGlow);

  const emberCore = document.createElementNS(SVG_NS, "path");
  emberCore.setAttribute("fill", "var(--sketch-ink-primary)");
  emberCore.setAttribute("opacity", "0");
  burn.appendChild(emberCore);

  const SPARK_POOL = 16;
  const sparkNodes = [];
  for (let i = 0; i < SPARK_POOL; i += 1) {
    const node = document.createElementNS(SVG_NS, "circle");
    node.setAttribute("fill", "var(--sketch-ink-primary)");
    node.setAttribute("r", "0");
    node.setAttribute("opacity", "0");
    burn.appendChild(node);
    sparkNodes.push(node);
  }
  svg.appendChild(burn);

  const sparks = [];
  let lastSpark = 0;

  /* Pointer samples: the raw material every stroke is drawn from. */
  const history = [];
  const MAX_HISTORY = 220;
  const MAX_AGE = 900; // ms kept in the buffer

  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let lastX = pointerX;
  let lastY = pointerY;
  let lastMoveTime = performance.now();
  let speed = 0; // px per frame, smoothed
  let frame = 0;
  let burnLevel = 0; // 0 while moving, 1 once the pointer has stopped
  let hoverBoost = 1;
  let hoverTarget = 1;
  let visible = false;

  history.push({ x: pointerX, y: pointerY, t: performance.now() });

  const setVisible = (next) => {
    if (next === visible) return;
    visible = next;
    root.classList.toggle("is-visible", visible);
  };

  /* Catmull-Rom through the sampled points, converted to cubic beziers. */
  const toPath = (points) => {
    if (points.length < 2) return "";
    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i += 1) {
      const p0 = points[i === 0 ? 0 : i - 1];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2] || p2;
      const c1x = p1.x + (p2.x - p0.x) / 6;
      const c1y = p1.y + (p2.y - p0.y) / 6;
      const c2x = p2.x - (p3.x - p1.x) / 6;
      const c2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  };

  /* Pull the samples for one stroke out of the buffer, resample them evenly and
     push each point sideways by its own wobble so the line reads as pencil
     rather than as a smoothed path trace. */
  const buildPoints = (config, now, idle, boost) => {
    /* 0.55 at rest, up to 1.3 when moving fast: responsive without turning a
       quick flick into one long smear. */
    const span = config.span * (0.55 + Math.min(speed / 26, 1) * 0.75) * (1 - idle * 0.32) * boost;
    /* The window is anchored to the last real movement, not to the clock, so a
       stopped pointer keeps its trail on screen (retracting slowly) while the
       opacity fades, instead of the samples sliding out from under the stroke. */
    const anchor = Math.min(now, lastMoveTime);
    const startTime = anchor - config.delay - span;
    const endTime = anchor - config.delay + 1;
    const slice = history.filter((sample) => sample.t >= startTime && sample.t <= endTime);
    if (slice.length < 2) return [];

    /* Even resampling keeps the curve stable no matter how fast the buffer fills. */
    const wanted = Math.max(4, Math.min(28, slice.length));
    const picked = [];
    for (let i = 0; i < wanted; i += 1) {
      const index = Math.round((i / (wanted - 1)) * (slice.length - 1));
      const sample = slice[index];
      if (!picked.length || picked[picked.length - 1].x !== sample.x || picked[picked.length - 1].y !== sample.y) {
        picked.push(sample);
      }
    }
    if (picked.length < 2) return [];

    /* The whole set opens up as the pointer accelerates and over interactive
       elements, so fast moves fan out instead of staying a tight ribbon. */
    const openness = boost * (1 + Math.min(speed / 26, 1) * 0.5);

    return picked.map((sample, index, list) => {
      const previous = list[Math.max(0, index - 1)];
      const next = list[Math.min(list.length - 1, index + 1)];
      let nx = -(next.y - previous.y);
      let ny = next.x - previous.x;
      const length = Math.hypot(nx, ny) || 1;
      nx /= length;
      ny /= length;
      const t = index / (list.length - 1);
      /* Ends are pinned to the real path; the middle bulges, which is what
         produces the crescent look as the direction changes. */
      const belly = Math.sin(t * Math.PI);
      const grow = Math.pow(belly, 0.8);
      /* Four harmonics, deliberately not in tune with each other, so the line
         wavers like a pencil instead of oscillating like a wave. */
      const wobble =
        (Math.sin(t * 6.9 + config.seed) * 0.34 +
          Math.sin(t * 12.7 + config.seed * 2.2) * 0.24 +
          Math.sin(t * 21.3 + config.seed * 3.7) * 0.16 +
          Math.sin(t * 3.1 + config.seed * 1.7) * 0.26) *
        config.wobble;
      const shift = (config.offset * openness + wobble) * grow;
      return { x: sample.x + nx * shift, y: sample.y + ny * shift, t };
    });
  };

  /* Per-frame pseudo-noise for the ember outline. */
  const hashish = (i, now) => {
    const value = Math.sin(i * 91.7 + now * 0.013) * 43758.5453;
    return value - Math.floor(value);
  };

  /* Ember + sparks. Everything is written straight onto pooled SVG nodes, so a
     burning idle costs a handful of attribute writes per frame. */
  const updateBurn = (now, dt) => {
    const flicker = 0.72 + 0.28 * Math.sin(now * 0.019) * Math.sin(now * 0.0057 + 1.3) + 0.12 * Math.sin(now * 0.11);
    const level = burnLevel;

    if (level > 0.01) {
      const jitterX = (Math.sin(now * 0.052) + Math.sin(now * 0.017)) * 0.35;
      const jitterY = (Math.cos(now * 0.043) + Math.cos(now * 0.021)) * 0.35;
      const cx = pointerX + jitterX;
      const cy = pointerY + jitterY;
      /* Seven vertices with uneven radii, re-jittered every frame and turning
         slowly: an ember, not a disc. */
      const base = (2.6 + 1.4 * level) * (0.8 + 0.4 * flicker) * hoverBoost;
      const spin = now * 0.0016;
      const outline = [];
      for (let i = 0; i < 7; i += 1) {
        const angle = spin + (i / 7) * Math.PI * 2;
        const wobble = 0.55 + 0.75 * hashish(i, now);
        const radius = base * wobble;
        outline.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
      }
      const emberPath = outline.map((point, i) => `${i ? "L" : "M"} ${point[0].toFixed(2)} ${point[1].toFixed(2)}`).join(" ") + " Z";
      emberGlow.setAttribute("d", emberPath);
      emberGlow.setAttribute("opacity", (0.3 * level).toFixed(3));
      emberCore.setAttribute("d", emberPath);
      emberCore.setAttribute("opacity", (0.9 * level).toFixed(3));

      /* Sparks: lit from the ember, kicked outwards and slightly upwards. */
      if (now - lastSpark > 55 + Math.random() * 85) {
        lastSpark = now;
        const count = Math.random() > 0.65 ? 2 : 1;
        for (let i = 0; i < count && sparks.length < SPARK_POOL; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const kick = 0.12 + Math.random() * 0.4;
          sparks.push({
            x: cx + Math.cos(angle) * 2.2,
            y: cy + Math.sin(angle) * 2.2,
            vx: Math.cos(angle) * kick,
            vy: Math.sin(angle) * kick - 0.24 - Math.random() * 0.22,
            life: 1,
            /* Short-lived: a cracker spark pops and is gone, it does not drift
               across the page. */
            decay: 0.024 + Math.random() * 0.026,
            size: 0.4 + Math.random() * 0.6,
          });
        }
      }
    } else {
      emberGlow.setAttribute("opacity", "0");
      emberCore.setAttribute("opacity", "0");
    }

    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const spark = sparks[i];
      spark.x += spark.vx * dt;
      spark.y += spark.vy * dt;
      spark.vx *= 0.992;
      spark.vy += 0.016 * dt; // curls back down as it cools
      spark.life -= spark.decay * dt;
      const node = sparkNodes[i];
      if (spark.life <= 0) {
        node.setAttribute("r", "0");
        node.setAttribute("opacity", "0");
        sparks.splice(i, 1);
        continue;
      }
      node.setAttribute("cx", spark.x.toFixed(2));
      node.setAttribute("cy", spark.y.toFixed(2));
      node.setAttribute("r", (spark.size * spark.life).toFixed(2));
      node.setAttribute("opacity", (spark.life * 0.9).toFixed(3));
    }
    for (let i = sparks.length; i < SPARK_POOL; i += 1) {
      const node = sparkNodes[i];
      if (node.getAttribute("opacity") !== "0") {
        node.setAttribute("r", "0");
        node.setAttribute("opacity", "0");
      }
    }
  };

  let lastFrame = 0;

  const render = (now) => {
    const sinceMove = now - lastMoveTime;
    /* Hold the full trail while the pointer is active, then retract and fade it
       over roughly half a second so it never blinks out. */
    const idle = Math.max(0, Math.min(1, (sinceMove - 110) / 420));
    hoverBoost += (hoverTarget - hoverBoost) * 0.2;
    const boost = hoverBoost;

    /* Once the pointer has been still for a moment the trail gives way to the
       burning cracker at the nose; moving again snuffs it out. */
    const burnTarget = sinceMove > 150 ? 1 : 0;
    burnLevel += (burnTarget - burnLevel) * (burnTarget ? 0.09 : 0.35);
    const dt = lastFrame ? Math.max(0.35, Math.min(3, (now - lastFrame) / 16.667)) : 1;
    lastFrame = now;
    updateBurn(now, dt);

    let drew = false;
    layers.forEach((layer) => {
      const points = buildPoints(layer.config, now, idle, boost);
      if (points.length < 2) {
        layer.paths.forEach((path) => path.setAttribute("stroke-opacity", "0"));
      } else {
        drew = true;
        const fade = (1 - idle) * layer.config.opacity * boost;
        layer.paths.forEach((path, index) => {
          const segment = SEGMENTS[index];
          const from = Math.floor(segment.from * (points.length - 1));
          const to = Math.ceil(segment.to * (points.length - 1));
          const slice = points.slice(from, Math.max(from + 1, to + 1));
          if (slice.length < 2) {
            path.setAttribute("stroke-opacity", "0");
            return;
          }
          path.setAttribute("d", toPath(slice));
          path.setAttribute("stroke-opacity", Math.max(0, Math.min(1, fade * segment.factor)).toFixed(3));
          /* The pencil presses a little harder over interactive elements. */
          path.setAttribute("stroke-width", (layer.config.width * (0.9 + (boost - 1) * 0.9)).toFixed(2));
        });
      }
    });

    /* Drop samples that no stroke can still need. */
    const oldest = now - MAX_AGE;
    while (history.length > 2 && history[0].t < oldest) history.shift();
    if (history.length > MAX_HISTORY) history.splice(0, history.length - MAX_HISTORY);

    /* The cracker keeps burning, so the loop only parks when the pointer is
       gone: hidden layer, no ember, no sparks, nothing drawn. */
    const burning = burnLevel > 0.01 || sparks.length > 0;
    const resting = idle >= 1 && Math.abs(hoverTarget - hoverBoost) < 0.004 && !burning;
    if (resting && !drew && !visible) {
      frame = 0;
      return;
    }
    frame = window.requestAnimationFrame(render);
  };

  const kick = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(render);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      const now = performance.now();
      const step = Math.hypot(pointerX - lastX, pointerY - lastY);
      speed += (step - speed) * 0.35;
      lastX = pointerX;
      lastY = pointerY;
      lastMoveTime = now;
      history.push({ x: pointerX, y: pointerY, t: now });
      if (history.length > MAX_HISTORY) history.shift();
      setVisible(true);
      kick();
    },
    { passive: true }
  );

  /* Slightly heavier pencil over anything interactive. */
  document.addEventListener("pointerover", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const over = Boolean(target && target.closest("a, button, [role='button'], input, textarea, select, [data-cursor='grow']"));
    hoverTarget = over ? 1.22 : 1;
    kick();
  });

  /* Clamp the pointer to the window edge when it leaves, then fade out. */
  const fadeOut = () => {
    lastMoveTime = performance.now() - 400;
    kick();
  };
  document.addEventListener("pointerleave", () => setVisible(false));
  window.addEventListener("blur", () => setVisible(false));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) setVisible(false);
  });
  window.addEventListener("pointerout", (event) => {
    if (!event.relatedTarget) fadeOut();
  });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) setVisible(false);
  });
}

})();
