// Effetti di festa: coriandoli su canvas e suoni sintetizzati (nessun file audio).
window.FX = (function () {
  const COLS = ["#ff006e", "#ffbe0b", "#fb5607", "#8338ec", "#3a86ff", "#06d6a0", "#ffffff"];
  let ctx = null;
  const ac = () => { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); } catch (e) {} return ctx; };
  const reduce = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function confetti(ms = 6000, amount = 260) {
    if (reduce()) return;
    const c = document.createElement("canvas"); c.className = "confetti"; document.body.appendChild(c);
    const g = c.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
    const size = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; };
    size(); addEventListener("resize", size);
    const P = [];
    const burst = (x, n) => { for (let i = 0; i < n; i++) P.push({ x: x * c.width, y: c.height * .65, vx: (Math.random() - .5) * 22 * dpr, vy: -(10 + Math.random() * 18) * dpr, r: Math.random() * 6.28, vr: (Math.random() - .5) * .4, w: (6 + Math.random() * 8) * dpr, h: (8 + Math.random() * 10) * dpr, col: COLS[Math.random() * COLS.length | 0] }); };
    burst(.2, amount / 2); burst(.8, amount / 2);
    const rain = setInterval(() => { for (let i = 0; i < 6; i++) P.push({ x: Math.random() * c.width, y: -20, vx: (Math.random() - .5) * 3 * dpr, vy: 2 * dpr, r: 0, vr: (Math.random() - .5) * .3, w: 8 * dpr, h: 12 * dpr, col: COLS[Math.random() * COLS.length | 0] }); }, 60);
    const t0 = performance.now();
    (function f(t) {
      g.clearRect(0, 0, c.width, c.height);
      for (const p of P) { p.vy += .35 * dpr; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.col; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); g.restore(); }
      if (t - t0 < ms) requestAnimationFrame(f); else { clearInterval(rain); c.remove(); removeEventListener("resize", size); }
    })(t0);
    setTimeout(() => clearInterval(rain), ms * .7);
  }
  function noise(dur) { const a = ac(); const b = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(); s.buffer = b; return s; }
  function drumroll(sec = 3) {
    const a = ac(); if (!a) return;
    const t0 = a.currentTime;
    for (let t = 0; t < sec; t += .045) {
      const s = noise(.05), f = a.createBiquadFilter(), g = a.createGain();
      f.type = "bandpass"; f.frequency.value = 900; f.Q.value = .8;
      g.gain.setValueAtTime(.05 + .35 * (t / sec), t0 + t); g.gain.exponentialRampToValueAtTime(.001, t0 + t + .045);
      s.connect(f).connect(g).connect(a.destination); s.start(t0 + t);
    }
  }
  function crash() {
    const a = ac(); if (!a) return;
    const s = noise(2.5), f = a.createBiquadFilter(), g = a.createGain();
    f.type = "highpass"; f.frequency.value = 3000; g.gain.setValueAtTime(.5, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + 2.4);
    s.connect(f).connect(g).connect(a.destination); s.start();
  }
  function tone(freq, start, dur, type = "triangle", vol = .18) {
    const a = ac(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, a.currentTime + start); g.gain.linearRampToValueAtTime(vol, a.currentTime + start + .02); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + start + dur);
    o.connect(g).connect(a.destination); o.start(a.currentTime + start); o.stop(a.currentTime + start + dur + .05);
  }
  function fanfare() { [[523, 0, .18], [659, .18, .18], [784, .36, .18], [1047, .54, .7], [784, .9, .15], [1047, 1.05, 1.1]].forEach(([f, s, d]) => { tone(f, s, d, "square", .09); tone(f / 2, s, d, "triangle", .12); }); }
  function heartbeat(times = 4) { for (let i = 0; i < times; i++) { tone(60, i * .8, .18, "sine", .5); tone(55, i * .8 + .22, .2, "sine", .4); } }
  function sting(kind) {
    if (kind === "double") { [440, 554, 659, 880].forEach((f, i) => tone(f, i * .09, .25, "square", .08)); }
    else if (kind === "h2h") { tone(196, 0, .35, "sawtooth", .1); tone(196, .4, .35, "sawtooth", .1); tone(294, .8, .6, "sawtooth", .12); }
    else if (kind === "good") { tone(784, 0, .12, "triangle", .2); tone(1175, .1, .3, "triangle", .2); }
    else if (kind === "bad") { tone(220, 0, .25, "sawtooth", .1); tone(165, .2, .4, "sawtooth", .1); }
    else if (kind === "buzz") { tone(880, 0, .22, "triangle", .22); }
  }
  return { confetti, drumroll, crash, fanfare, heartbeat, sting, unlock: ac };
})();
