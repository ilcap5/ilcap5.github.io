// Copertina: soggiorno dopo cena. Amici sul divano abbracciati, due cantano in piedi con i microfoni,
// sullo sfondo la tavola ancora apparecchiata.
window.coverSVG = function () {
  const W = 1200, H = 700;
  const ln = (p, w, c, extra = "") => `<path d="M${p.map(q => q.join(",")).join(" L")}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

  // ---------- volto ----------
  function face(o) {
    const sk = o.skin, sd = o.skinD, hc = o.hair;
    const back = {
      long: `<path d="M-25,-8 C-31,-36 -16,-40 0,-40 C16,-40 31,-36 25,-8 C31,16 32,40 24,56 C10,62 -10,62 -24,56 C-32,40 -31,16 -25,-8Z" fill="${hc}"/>`,
      bob: `<path d="M-25,-8 C-31,-36 -16,-40 0,-40 C16,-40 31,-36 25,-8 C28,8 28,20 24,26 L-24,26 C-28,20 -28,8 -25,-8Z" fill="${hc}"/>`,
      curly: [[-22, -22], [-12, -34], [2, -38], [16, -33], [25, -20], [-27, -4], [28, -4], [-26, 12], [27, 12], [-22, 26], [23, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${hc}"/>`).join(""),
      pony: `<path d="M14,-30 C40,-28 42,8 30,34 C28,14 24,-6 12,-20Z" fill="${hc}"/>`,
      short: "", buzz: ""
    }[o.style];
    const front = {
      long: `<path d="M-23,-4 C-26,-30 -10,-38 4,-36 C19,-35 27,-24 23,-2 C18,-18 8,-25 -4,-24 C-13,-22 -19,-14 -23,-4Z" fill="${hc}"/><path d="M-4,-33 C6,-30 14,-26 18,-18" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none"/>`,
      bob: `<path d="M-23,-4 C-26,-30 -10,-38 4,-36 C19,-35 27,-24 23,-2 C14,-20 2,-24 -8,-20 C-16,-17 -20,-12 -23,-4Z" fill="${hc}"/>`,
      curly: [[-14, -26], [-2, -30], [10, -28], [19, -20], [-20, -16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${hc}"/>`).join(""),
      pony: `<path d="M-22,-6 C-24,-30 -8,-37 4,-36 C18,-35 26,-26 22,-6 C16,-22 4,-26 -6,-25 C-14,-23 -19,-16 -22,-6Z" fill="${hc}"/>`,
      short: `<path d="M-22,-6 C-25,-28 -12,-37 2,-37 C17,-37 25,-28 22,-6 C21,-17 15,-25 4,-27 C-6,-28 -16,-22 -22,-6Z" fill="${hc}"/><path d="M-10,-35 C0,-41 14,-38 18,-30" stroke="${hc}" stroke-width="6" stroke-linecap="round"/>`,
      buzz: `<path d="M-21,-8 C-23,-28 -10,-35 1,-35 C14,-35 23,-28 21,-8 C16,-22 -16,-22 -21,-8Z" fill="${hc}" opacity=".85"/>`
    }[o.style];
    const eye = x => ({
      open: `<ellipse cx="${x}" cy="-2" rx="4.3" ry="2.8" fill="#fff"/><circle cx="${x + .4}" cy="-1.8" r="2.2" fill="${o.iris || "#4a2f1f"}"/><circle cx="${x + .4}" cy="-1.8" r="1" fill="#120b07"/><circle cx="${x + 1.2}" cy="-2.7" r=".6" fill="#fff"/><path d="M${x - 4.8},-2.4 Q${x},-6.2 ${x + 4.8},-2.4" stroke="#2a1a12" stroke-width="1.5" fill="none"/>`,
      closed: `<path d="M${x - 4.5},-1.5 Q${x},1.8 ${x + 4.5},-1.5" stroke="#2a1a12" stroke-width="1.7" fill="none" stroke-linecap="round"/>`,
      happy: `<path d="M${x - 4.5},-.5 Q${x},-4.5 ${x + 4.5},-.5" stroke="#2a1a12" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    })[o.eyes];
    const lash = o.f && o.eyes !== "open" ? `<path d="M-12,-1 l-2,2 M12,-1 l2,2" stroke="#2a1a12" stroke-width="1.2"/>` : o.f ? `<path d="M-13,-3 l-2,-1.5 M13,-3 l2,-1.5" stroke="#2a1a12" stroke-width="1.2"/>` : "";
    const brow = (x, d) => `<path d="M${x - 5 * d},-${o.eyes === "closed" ? 10 : 9} Q${x},-${o.eyes === "closed" ? 14 : 12.5} ${x + 5 * d},-${o.eyes === "closed" ? 11 : 9.5}" stroke="${o.brow || hc}" stroke-width="${o.f ? 1.8 : 2.6}" fill="none" stroke-linecap="round"/>`;
    const lip = o.f ? "#b8434f" : sd;
    const mouth = {
      sing: `<path d="M-6,14 Q0,11 6,14 Q5.5,25 0,26 Q-5.5,25 -6,14Z" fill="#5c1d1d" stroke="${lip}" stroke-width="1.6"/><path d="M-4.6,14.6 Q0,12.6 4.6,14.6 L4,16.4 Q0,15 -4,16.4Z" fill="#fff"/><ellipse cx="0" cy="22.5" rx="3.4" ry="2" fill="#d96a6a"/>`,
      laugh: `<path d="M-9,12.5 Q0,13.5 9,12.5 Q7,24 0,24.5 Q-7,24 -9,12.5Z" fill="#5c1d1d" stroke="${lip}" stroke-width="1.4"/><path d="M-7.5,13.2 Q0,14.2 7.5,13.2 L7,15.8 Q0,16.6 -7,15.8Z" fill="#fff"/><ellipse cx="0" cy="21.5" rx="4" ry="2" fill="#d96a6a"/>`,
      smile: `<path d="M-7,14 Q0,21 7,14 Q0,17.5 -7,14Z" fill="#fff" stroke="${lip}" stroke-width="1.6" stroke-linejoin="round"/>`
    }[o.mouth];
    return `<g transform="translate(${o.x},${o.y}) rotate(${o.tilt || 0}) scale(${o.s || 1})">
      ${back}
      <path d="M-8,20 L-8,36 Q0,40 8,36 L8,20Z" fill="${sd}"/>
      <ellipse cx="-20.5" cy="2" rx="4" ry="6.5" fill="${sk}"/><ellipse cx="20.5" cy="2" rx="4" ry="6.5" fill="${sk}"/>
      <path d="M0,-27 C14,-27 21.5,-17 21.5,-2 C21.5,14 13,27 0,29 C-13,27 -21.5,14 -21.5,-2 C-21.5,-17 -14,-27 0,-27Z" fill="${sk}"/>
      <path d="M8,-25 C22,-18 24,12 6,28 C16,10 17,-10 8,-25Z" fill="#000" opacity=".09"/>
      ${o.beard ? `<path d="M-21,2 C-20,22 -10,30 0,30 C10,30 20,22 21,2 C17,16 10,20 0,20 C-10,20 -17,16 -21,2Z" fill="${hc}" opacity=".55"/><path d="M-8,11 Q0,8 8,11" stroke="${hc}" stroke-width="3" opacity=".6" fill="none"/>` : ""}
      <circle cx="-13" cy="8" r="4.5" fill="#e0706a" opacity=".22"/><circle cx="13" cy="8" r="4.5" fill="#e0706a" opacity=".22"/>
      ${brow(-8, 1)}${brow(8, -1)}${eye(-8)}${eye(8)}${lash}
      <path d="M-.5,0 Q-3.4,8 -2,10 Q0,11.6 3,10.2" stroke="${sd}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      ${mouth}
      ${front}
      ${o.ear ? `<circle cx="-20" cy="10" r="2" fill="#ffd36b"/><circle cx="20" cy="10" r="2" fill="#ffd36b"/>` : ""}
    </g>`;
  }

  // ---------- pezzi del corpo ----------
  const torsoStand = (c, f) => `<path d="M-38,-262 C-44,-232 -${f ? 30 : 34},-196 -${f ? 28 : 31},-158 L${f ? 28 : 31},-158 C${f ? 30 : 34},-196 44,-232 38,-262 C20,-273 -20,-273 -38,-262Z" fill="${c}"/>
    <path d="M-38,-262 C-44,-232 -34,-196 -31,-158 L-14,-158 C-20,-200 -24,-236 -20,-268Z" fill="#000" opacity=".08"/>`;
  const legsStand = (c, shoe) => `<path d="M-31,-162 L-3,-162 L-6,-6 L-25,-6Z" fill="${c}"/><path d="M3,-162 L31,-162 L26,-6 L7,-6Z" fill="${c}"/>
    <path d="M-1,-150 L1,-150 L1,-40" stroke="#000" opacity=".15" stroke-width="2"/>
    <ellipse cx="-17" cy="-3" rx="17" ry="7" fill="${shoe}"/><ellipse cx="18" cy="-3" rx="17" ry="7" fill="${shoe}"/>`;
  const torsoSeat = c => `<path d="M-34,-128 C-39,-98 -33,-44 -31,-6 L31,-6 C33,-44 39,-98 34,-128 C18,-137 -18,-137 -34,-128Z" fill="${c}"/>
    <path d="M-34,-128 C-39,-98 -33,-44 -31,-6 L-16,-6 C-20,-50 -22,-100 -18,-134Z" fill="#000" opacity=".08"/>`;
  // gambe sedute: cosce che vengono avanti (più larghe verso chi guarda), ginocchia in evidenza, polpacci corti
  const legsSeat = (c, shoe) => `
    <rect x="-28" y="44" width="22" height="50" rx="9" fill="${c}"/><rect x="6" y="44" width="22" height="50" rx="9" fill="${c}"/>
    <rect x="-28" y="44" width="22" height="50" rx="9" fill="#000" opacity=".22"/><rect x="6" y="44" width="22" height="50" rx="9" fill="#000" opacity=".22"/>
    <ellipse cx="-19" cy="96" rx="17" ry="7" fill="${shoe}"/><ellipse cx="19" cy="96" rx="17" ry="7" fill="${shoe}"/>
    <path d="M-30,-10 L-3,-10 L-1,40 Q-17,52 -35,40Z" fill="${c}"/><path d="M3,-10 L30,-10 L35,40 Q17,52 1,40Z" fill="${c}"/>
    <path d="M-30,-10 L-3,-10 L-2,14 L-32,14Z" fill="#fff" opacity=".1"/><path d="M3,-10 L30,-10 L32,14 L2,14Z" fill="#fff" opacity=".1"/>
    <ellipse cx="-18" cy="40" rx="17" ry="9" fill="${c}"/><ellipse cx="18" cy="40" rx="17" ry="9" fill="${c}"/>
    <ellipse cx="-18" cy="37" rx="11" ry="5" fill="#fff" opacity=".14"/><ellipse cx="18" cy="37" rx="11" ry="5" fill="#fff" opacity=".14"/>`;
  // braccio: spalla, gomito, mano; manica corta o lunga
  const arm = (S, E, Hh, sleeve, skin, long) => ln([S, E], 17, sleeve) + (long ? ln([E, Hh], 14, sleeve) : ln([E, Hh], 12.5, skin)) + `<circle cx="${Hh[0]}" cy="${Hh[1]}" r="7.5" fill="${skin}"/>`;
  function mic(Hh, toward) {
    const dx = toward[0] - Hh[0], dy = toward[1] - Hh[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
    const head = [Hh[0] + ux * 20, Hh[1] + uy * 20], tail = [Hh[0] - ux * 16, Hh[1] - uy * 16];
    return ln([tail, head], 7, "#1d1b22") + `<circle cx="${head[0]}" cy="${head[1]}" r="8.5" fill="#8f96a1"/><circle cx="${head[0]}" cy="${head[1]}" r="8.5" fill="none" stroke="#5c626c" stroke-dasharray="2 2"/><circle cx="${head[0] - 2.5}" cy="${head[1] - 3}" r="2.4" fill="#fff" opacity=".7"/>`;
  }
  const wine = (x, y, s, lvl) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-9,-30 L9,-30 C10,-16 6,-6 0,-5 C-6,-6 -10,-16 -9,-30Z" fill="#fff" opacity=".45" stroke="#fff" stroke-opacity=".8"/>${lvl ? `<path d="M-8,${-30 + 25 * (1 - lvl)} L8,${-30 + 25 * (1 - lvl)} C8,-14 5,-7 0,-6 C-5,-7 -8,-14 -8,${-30 + 25 * (1 - lvl)}Z" fill="#7d1430"/>` : ""}<path d="M0,-5 L0,8" stroke="#fff" stroke-width="2" opacity=".8"/><ellipse cx="0" cy="9" rx="7" ry="2" fill="#fff" opacity=".7"/></g>`;
  const plate = (x, y, food) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="9" fill="#fbfbf8" stroke="#d9d4c7"/><ellipse cx="${x}" cy="${y}" rx="19" ry="5.5" fill="#efece4"/>${food}`;

  // ---------- persone ----------
  const SK = { a: ["#f2c9a6", "#c98f68"], b: ["#d9a27a", "#a8704c"], c: ["#8a5a3c", "#5f3a24"], d: ["#f6d7bd", "#d1a080"], e: ["#c18a62", "#8d5b3a"] };

  // in piedi dietro la tavola, balla
  const back6 = (() => {
    const [sk, sd] = SK.d;
    return `<g transform="translate(1092,560) scale(.74)">
      ${torsoStand("#8338ec", true)}
      ${arm([-34, -252], [-74, -300], [-64, -352], "#8338ec", sk)}${arm([34, -252], [72, -298], [58, -350], "#8338ec", sk)}
      ${face({ x: 0, y: -304, skin: sk, skinD: sd, hair: "#d9a441", style: "pony", eyes: "happy", mouth: "sing", f: 1, tilt: 6, ear: 1 })}
    </g>`;
  })();

  // trio sul divano (origine: centro anche sulla seduta)
  const sofaPeople = (() => {
    const s = .92, X = [222, 352, 482], Y = 478;
    const P1 = SK.a, P2 = SK.c, P3 = SK.b;
    const g = (x, inner) => `<g transform="translate(${x},${Y}) scale(${s})">${inner}</g>`;
    const bodies =
      g(X[0], legsSeat("#3c5a8a", "#f3f1ea") + torsoSeat("#fb5607")) +
      g(X[2], legsSeat("#2e2b38", "#7a4a2a") + torsoSeat("#ffbe0b")) +
      g(X[1], legsSeat("#5b6b3a", "#222") + torsoSeat("#ece6dc") + `<path d="M-14,-132 L0,-110 L14,-132" stroke="#d6cdbf" stroke-width="3" fill="none"/>`);
    const d = 130 / s;
    const hugs = g(X[1],
      arm([-32, -122], [-86, -140], [-d - 26, -120], "#ece6dc", P2[0], true) +
      arm([32, -122], [86, -140], [d + 26, -120], "#ece6dc", P2[0], true));
    const heads =
      g(X[0], face({ x: 0, y: -172, skin: P1[0], skinD: P1[1], hair: "#3a2318", style: "long", eyes: "happy", mouth: "laugh", f: 1, tilt: 10, ear: 1 })) +
      g(X[1], face({ x: 0, y: -172, skin: P2[0], skinD: P2[1], hair: "#16110e", style: "short", eyes: "happy", mouth: "laugh", beard: 1, tilt: -3 })) +
      g(X[2], face({ x: 0, y: -172, skin: P3[0], skinD: P3[1], hair: "#2a1a12", style: "curly", eyes: "open", mouth: "sing", f: 1, tilt: -9, iris: "#3a2516" }));
    const hands =
      g(X[0], arm([34, -120], [42, -62], [6, -92], "#fb5607", P1[0]) + arm([-34, -120], [-44, -62], [-6, -96], "#fb5607", P1[0])) +
      g(X[2], arm([-34, -120], [-42, -58], [-84, -16], "#ffbe0b", P3[0], true) + arm([34, -120], [62, -150], [54, -204], "#ffbe0b", P3[0], true) + wine(54, -214, 1.1, .55));
    return bodies + hugs + heads + hands;
  })();

  // due che cantano abbracciati
  const singers = (() => {
    const s = 1.12, XA = 728, XB = 876, Y = 688, d = (XB - XA) / s;
    const A = SK.e, B = SK.d;
    const g = (x, inner) => `<g transform="translate(${x},${Y}) scale(${s})">${inner}</g>`;
    return (
      g(XB, legsStand("#2b3550", "#f4f2ec") + torsoStand("#3a86ff")) +
      g(XB, arm([-34, -252], [-60, -206], [-d - 18, -196], "#3a86ff", B[0])) +
      g(XA, legsStand("#1e2233", "#c8432f") + torsoStand("#ff006e", true) + `<path d="M-20,-268 Q0,-246 20,-268" stroke="#b3004d" stroke-width="3" fill="none"/>`) +
      g(XA, arm([34, -254], [92, -276], [d + 28, -258], "#ff006e", A[0])) +
      g(XB, face({ x: 0, y: -306, skin: B[0], skinD: B[1], hair: "#6b4226", style: "short", eyes: "closed", mouth: "sing", beard: 1, tilt: -8 })) +
      g(XA, face({ x: 0, y: -306, skin: A[0], skinD: A[1], hair: "#1d1410", style: "long", eyes: "closed", mouth: "sing", f: 1, tilt: 7, ear: 1 })) +
      g(XA, arm([-36, -254], [-58, -200], [-20, -268], "#ff006e", A[0]) + mic([-20, -268], [-2, -288])) +
      g(XB, arm([36, -252], [62, -196], [22, -266], "#3a86ff", B[0]) + mic([22, -266], [2, -288]))
    );
  })();

  const bulbs = Array.from({ length: 21 }, (_, i) => {
    const x = 10 + i * 59, y = 34 + Math.sin(i / 20 * Math.PI) * 46;
    return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 10}" stroke="#2b2016" stroke-width="2"/><ellipse cx="${x}" cy="${y + 16}" rx="5.5" ry="7.5" fill="#ffe2a0" class="tw" style="animation-delay:${(i * .37) % 2}s"/><circle cx="${x}" cy="${y + 16}" r="20" fill="#ffd27a" opacity=".2"/>`;
  }).join("");
  const city = Array.from({ length: 40 }, (_, i) => `<rect x="${152 + (i * 37) % 172}" y="${200 + (i * 53) % 90}" width="4" height="5" fill="#ffd98a" opacity="${.4 + (i % 3) * .2}"/>`).join("");

  const flags = Array.from({ length: 24 }, (_, i) => {
    const x = 0 + i * 52, y = 92 + Math.sin(i / 23 * Math.PI) * 44, c = ["#ff006e", "#ffbe0b", "#06d6a0", "#3a86ff", "#fb5607", "#8338ec"][i % 6];
    return `<path d="M${x},${y} L${x + 44},${y + 3} L${x + 20},${y + 40}Z" fill="${c}"/>`;
  }).join("") + `<path d="M0,92 Q600,180 1250,92" stroke="#2b2016" stroke-width="2" fill="none"/>`;
  const balloon = (x, y, c, r) => `<path d="M${x},${y + 52} q-6,30 4,60 q8,30 -2,70" stroke="#f5e6d0" stroke-width="1.5" fill="none" opacity=".8"/><ellipse cx="${x}" cy="${y}" rx="${r * .82}" ry="${r}" fill="${c}"/><ellipse cx="${x - r * .3}" cy="${y - r * .35}" rx="${r * .18}" ry="${r * .3}" fill="#fff" opacity=".35"/><path d="M${x - 5},${y + r} L${x + 5},${y + r} L${x},${y + r - 6}Z" fill="${c}"/>`;
  const balloons = balloon(700, 200, "#ff006e", 40) + balloon(760, 170, "#ffbe0b", 36) + balloon(1150, 210, "#3a86ff", 38) + balloon(40, 400, "#8338ec", 34) + balloon(1185, 280, "#06d6a0", 30);
  const conf = Array.from({ length: 90 }, (_, i) => {
    const x = (i * 211) % W, y = (i * 137) % 560, c = ["#ff006e", "#ffbe0b", "#06d6a0", "#3a86ff", "#fb5607", "#8338ec"][i % 6];
    return i % 3 ? `<rect x="${x}" y="${y}" width="10" height="5" rx="1.5" fill="${c}" transform="rotate(${(i * 53) % 180} ${x} ${y})" opacity=".9"/>` : `<circle cx="${x}" cy="${y}" r="3.5" fill="${c}"/>`;
  }).join("");

  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Giovani amici in soggiorno dopo cena tra vino e dolci: tre sul divano abbracciati, due cantano con il microfono, sullo sfondo la tavola con la torta">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b3f2a"/><stop offset="1" stop-color="#a8653d"/></linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a321c"/><stop offset="1" stop-color="#2e170c"/></linearGradient>
    <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1633"/><stop offset="1" stop-color="#28305e"/></linearGradient>
    <radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd890" stop-opacity=".75"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
    <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0b04" stop-opacity=".55"/></radialGradient>
    <linearGradient id="sofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6f6c"/><stop offset="1" stop-color="#1f4c4a"/></linearGradient>
    <filter id="dof" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.8"/></filter>
    <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#1a0b04" flood-opacity=".45"/></filter>
    <filter id="bk" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></linearGradient>
    <linearGradient id="grade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".22"/><stop offset=".55" stop-color="#ff006e" stop-opacity=".06"/><stop offset="1" stop-color="#3a0ca3" stop-opacity=".28"/></linearGradient>
  </defs>
  <style>.tw{animation:tw 2s ease-in-out infinite alternate}@keyframes tw{to{opacity:.55}}@media (prefers-reduced-motion:reduce){.tw{animation:none}}</style>
  <g filter="url(#dof)">
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <rect y="470" width="${W}" height="16" fill="#3d2214"/>
  <rect y="486" width="${W}" height="${H - 486}" fill="url(#floor)"/>
  ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${500 + i * 24}" x2="${W}" y2="${500 + i * 24}" stroke="#000" opacity=".12"/>`).join("")}
  <!-- finestra -->
  <rect x="140" y="104" width="196" height="210" rx="6" fill="#3d2214"/><rect x="150" y="114" width="176" height="190" fill="url(#night)"/>${city}
  <circle cx="290" cy="150" r="14" fill="#f4efd8" opacity=".9"/>
  <path d="M238,114 L238,304 M150,210 L326,210" stroke="#3d2214" stroke-width="6"/>
  <path d="M118,96 C150,180 140,260 126,330 L170,330 C160,250 166,170 150,96Z" fill="#8a2a2a"/><path d="M358,96 C326,180 336,260 350,330 L306,330 C316,250 310,170 326,96Z" fill="#8a2a2a"/>
  <!-- quadri -->
  <rect x="420" y="130" width="120" height="86" fill="#e9dcc3" stroke="#2b1a10" stroke-width="7"/><path d="M430,200 L460,160 L486,190 L504,172 L530,200Z" fill="#6f8f7a"/><circle cx="512" cy="152" r="9" fill="#e9a23b"/>
  <rect x="560" y="150" width="64" height="64" fill="#2b4a6b" stroke="#2b1a10" stroke-width="6"/><circle cx="592" cy="182" r="18" fill="#d9573b"/>
  <!-- lampada -->
  <circle cx="58" cy="250" r="170" fill="url(#lamp)"/>
  <path d="M30,230 L86,230 L74,190 L42,190Z" fill="#f3d9a6"/><line x1="58" y1="230" x2="58" y2="560" stroke="#2b1a10" stroke-width="5"/><ellipse cx="58" cy="562" rx="26" ry="6" fill="#2b1a10"/>
  ${bulbs}${flags}${balloons}
  <!-- tavola dopo cena -->
  <circle cx="960" cy="380" r="200" fill="url(#lamp)" opacity=".6"/>
  ${[860, 960, 1060, 1160].map(x => `<rect x="${x - 26}" y="330" width="52" height="100" rx="8" fill="#4a2a17"/><rect x="${x - 18}" y="340" width="36" height="12" rx="4" fill="#6a3d22"/>`).join("")}
  ${back6}
  <path d="M790,424 L1200,424 L1200,446 L780,446Z" fill="#f5f0e4"/>
  <path d="M780,446 L1200,446 L1200,512 L786,512Z" fill="#e8dfcc"/>
  ${[820, 880, 940, 1000, 1060, 1120, 1180].map(x => `<path d="M${x},448 Q${x + 6},480 ${x - 2},512" stroke="#cfc3aa" stroke-width="2" fill="none"/>`).join("")}
  ${plate(850, 432, `<path d="M838,430 q6,-4 12,0 q6,-3 10,1" stroke="#c0392b" stroke-width="3" fill="none"/>`)}
  ${plate(1000, 438, `<circle cx="992" cy="436" r="3" fill="#7a9a3a"/><circle cx="1004" cy="434" r="2.5" fill="#d35400"/>`)}
  ${plate(1140, 432, `<path d="M1128,431 l18,-3" stroke="#a5642f" stroke-width="4" stroke-linecap="round"/>`)}
  <path d="M1088,430 l26,10" stroke="#b9bcc2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M1040,404 L1040,368 C1040,362 1052,362 1052,368 L1052,404 C1060,412 1060,436 1052,440 L1040,440 C1032,436 1032,412 1040,404Z" fill="#1f4a2c"/><rect x="1035" y="412" width="22" height="16" fill="#efe3c4"/>
  ${[[930, 432], [1092, 434]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 34}" width="6" height="34" fill="#f8f2df"/><ellipse cx="${x}" cy="${y - 40}" rx="3.5" ry="7" fill="#ffcc4d" class="tw"/><circle cx="${x}" cy="${y - 40}" r="16" fill="#ffcc4d" opacity=".25"/>`).join("")}
  ${wine(900, 438, 1, .3)}${wine(1070, 438, 1, .6)}${wine(1180, 436, 1, 0)}
  <ellipse cx="968" cy="434" rx="44" ry="9" fill="#e6e1d6"/><rect x="966" y="420" width="4" height="14" fill="#b9bcc2"/>
  <path d="M932,430 L932,398 Q968,390 1004,398 L1004,430 Q968,438 932,430Z" fill="#f3d3a6"/>
  <path d="M932,410 Q968,402 1004,410 L1004,416 Q968,408 932,416Z" fill="#7a3b1e"/>
  <path d="M932,398 Q968,390 1004,398 Q968,406 932,398Z" fill="#fff4e6"/>
  <path d="M984,394 L1004,398 L1004,430 L984,426Z" fill="#c9a074"/><path d="M984,410 L1004,410 L1004,416 L984,416Z" fill="#5a2a14"/>
  ${[944,958,972].map(x=>`<circle cx="${x}" cy="396" r="4.5" fill="#d62839"/><path d="M${x},391 l2,-3" stroke="#3a7d2c" stroke-width="2"/>`).join("")}
  <g transform="translate(1016,436)"><ellipse rx="16" ry="4" fill="#e6e1d6"/><path d="M-10,-2 L8,-2 L8,-14 Z" fill="#f3d3a6"/><path d="M-10,-2 L8,-14 L8,-10 L-4,-2Z" fill="#7a3b1e" opacity=".7"/></g>
  <ellipse cx="1112" cy="420" rx="22" ry="8" fill="#c48a3e"/><path d="M1094,418 q18,-14 36,0" fill="#e0b46a"/>
  </g>
  <!-- divano -->
  <ellipse cx="360" cy="640" rx="330" ry="46" fill="#7a2f2f" opacity=".55"/>
  <rect x="96" y="356" width="530" height="132" rx="26" fill="url(#sofa)"/>
  ${[0, 1, 2].map(i => `<rect x="${112 + i * 170}" y="372" width="162" height="104" rx="20" fill="#3a807d"/>`).join("")}
  <rect x="96" y="466" width="530" height="80" rx="18" fill="#245957"/>
  <rect x="104" y="458" width="514" height="30" rx="14" fill="#2f6f6c"/>
  <rect x="66" y="410" width="62" height="140" rx="24" fill="#2a6461"/><rect x="594" y="410" width="62" height="140" rx="24" fill="#2a6461"/>
  <rect x="96" y="546" width="12" height="18" fill="#2b1a10"/><rect x="614" y="546" width="12" height="18" fill="#2b1a10"/>
  <g filter="url(#sh)">${sofaPeople}</g>
  <!-- tavolino -->
  <path d="M190,604 L520,604 L540,626 L170,626Z" fill="#6b3f22"/><rect x="170" y="626" width="370" height="12" fill="#4a2a17"/>
  <rect x="186" y="638" width="10" height="36" fill="#4a2a17"/><rect x="514" y="638" width="10" height="36" fill="#4a2a17"/>
  <rect x="206" y="592" width="62" height="18" rx="4" fill="#f1ece0"/><rect x="210" y="590" width="54" height="10" rx="2" fill="#7a4a2a"/><rect x="210" y="590" width="54" height="3" fill="#5a3218"/>
  ${[220,236,252].map(x=>`<rect x="${x-4}" y="592" width="8" height="6" fill="#efe1c2"/>`).join("")}
  <ellipse cx="296" cy="608" rx="24" ry="7" fill="#e9e2d0"/>${[[284,600,"#f2c14e"],[296,598,"#c24d6b"],[308,600,"#8a5a3a"],[290,594,"#f7e1b5"],[302,593,"#e88aa0"]].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4.5" fill="${c}"/>`).join("")}
  <g transform="translate(436,612)"><path d="M-8,0 L-8,-44 C-8,-50 -4,-54 -3,-62 L-3,-74 L3,-74 L3,-62 C4,-54 8,-50 8,-44 L8,0Z" fill="#5a1020"/><rect x="-8" y="-34" width="16" height="16" fill="#efe3c4"/><rect x="-3" y="-78" width="6" height="6" fill="#c9a24a"/><path d="M-5,-44 L-5,-8" stroke="#fff" stroke-opacity=".25" stroke-width="2"/></g>
  ${wine(330, 612, .9, .4)}${wine(470, 612, .9, .2)}
  <g transform="translate(386,616) rotate(-8)"><rect x="-18" y="-10" width="36" height="20" rx="4" fill="#111"/><circle cx="0" cy="0" r="6" fill="#ff4f3b"/></g>
  <path d="M650,0 L560,700 L1000,700 L910,0Z" fill="url(#beam)" opacity=".75" filter="url(#bk)" style="mix-blend-mode:screen"/>
  <g filter="url(#sh)">${singers}</g>
  ${[[60,640,38,"#ffbe0b"],[150,690,26,"#ff006e"],[1140,620,44,"#3a86ff"],[1060,690,30,"#06d6a0"],[600,40,30,"#ffbe0b"],[980,30,24,"#ff006e"]].map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".45" filter="url(#bk)"/>`).join("")}
  <rect width="${W}" height="${H}" fill="url(#grade)" style="mix-blend-mode:soft-light"/>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
  ${conf}
  </svg>`;
};
