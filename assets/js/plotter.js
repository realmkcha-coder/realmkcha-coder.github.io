/*
  Phase-portrait plotter.
  Draws trajectories of a damped second-order system
      x'' + 2*zeta*omega*x' + omega^2 * x = 0
  in the (x, x') plane, traced like a pen plotter.
  Click or tap anywhere in the square to release a new trajectory
  from that initial condition.
*/
(function () {
  const fig = document.querySelector(".plotter");
  if (!fig) return;
  const canvas = fig.querySelector("canvas");
  const ctx = canvas.getContext("2d");

  const css = getComputedStyle(document.documentElement);
  const INK = css.getPropertyValue("--cobalt").trim() || "#2443B8";
  const HOT = css.getPropertyValue("--madder").trim() || "#A8324A";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const zeta = 0.11;
  const omega = 1.0;
  const dt = 0.02;
  const STEPS_PER_FRAME = 6;
  const MAX_STEPS = 2600;

  let W = 0, H = 0, scale = 1;
  let paths = [];

  function f(s) {
    return [s[1], -2 * zeta * omega * s[1] - omega * omega * s[0]];
  }
  function rk4(s) {
    const k1 = f(s);
    const k2 = f([s[0] + dt / 2 * k1[0], s[1] + dt / 2 * k1[1]]);
    const k3 = f([s[0] + dt / 2 * k2[0], s[1] + dt / 2 * k2[1]]);
    const k4 = f([s[0] + dt * k3[0], s[1] + dt * k3[1]]);
    return [
      s[0] + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
      s[1] + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
    ];
  }

  const toPx = (s) => [W / 2 + s[0] * scale, H / 2 - s[1] * scale];
  const toState = (px, py) => [(px - W / 2) / scale, -(py - H / 2) / scale];

  function newPath(s0, color, width) {
    return { s: s0.slice(), steps: 0, color, width, pts: [toPx(s0)] };
  }

  function seed() {
    paths = [];
    const n = 7;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.35;
      const r = 1.0 + 0.12 * Math.sin(i * 2.3);
      paths.push(newPath([r * Math.cos(a), r * Math.sin(a)], INK, 1));
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.min(W, H) * 0.4;
  }

  function advance(p, n) {
    for (let i = 0; i < n && p.steps < MAX_STEPS; i++) {
      p.s = rk4(p.s);
      p.steps++;
      p.pts.push(toPx(p.s));
    }
  }

  function drawAll() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    for (const p of paths) {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.width;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(p.pts[0][0], p.pts[0][1]);
      for (let i = 1; i < p.pts.length; i++) ctx.lineTo(p.pts[i][0], p.pts[i][1]);
      ctx.stroke();
      // pen head
      if (p.steps < MAX_STEPS) {
        const last = p.pts[p.pts.length - 1];
        ctx.globalAlpha = 1;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(last[0], last[1], 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // equilibrium
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#1C2430";
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  function frame() {
    let active = false;
    for (const p of paths) {
      advance(p, STEPS_PER_FRAME);
      if (p.steps < MAX_STEPS) active = true;
    }
    drawAll();
    if (active) requestAnimationFrame(frame);
    else running = false;
  }

  let running = false;
  function run() {
    if (reduce) {
      for (const p of paths) advance(p, MAX_STEPS);
      drawAll();
      return;
    }
    if (!running) { running = true; requestAnimationFrame(frame); }
  }

  fig.addEventListener("pointerdown", (e) => {
    const rect = canvas.getBoundingClientRect();
    const s0 = toState(e.clientX - rect.left, e.clientY - rect.top);
    paths.push(newPath(s0, HOT, 1.6));
    if (paths.length > 24) paths.splice(0, paths.length - 24);
    run();
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); seed(); run(); }, 150);
  });

  resize();
  seed();
  run();
})();
