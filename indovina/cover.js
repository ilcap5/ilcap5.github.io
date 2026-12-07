// Copertina: amici che cantano con i microfoni, luci da festa, coriandoli e note.
window.coverSVG = function () {
  const W = 1200, H = 620;
  // persona: x, scala, pelle, capelli, tipo capelli, maglia, pantaloni, specchiata, barba
  const P = [
    [170, .92, "#f1c7a3", "#3b2417", "long", "#00a6a6", "#2b2d42", false, false],
    [380, 1.02, "#8d5a3b", "#1b1b1b", "short", "#ffc533", "#3d405b", true, true],
    [600, 1.0, "#f6d2b8", "#c8742c", "bun", "#ff4f3b", "#2b2d42", false, false],
    [815, 1.05, "#c68a5f", "#2a1a12", "curly", "#7b5cff", "#1f2235", true, false],
    [1030, .9, "#f3c9a8", "#e8b04a", "pony", "#ff7aa8", "#3d405b", false, false]
  ];
  function person([x, s, skin, hc, ht, shirt, pants, mirror, beard], i) {
    const back = {
      long: `<path d="M-40,-268 C-46,-320 46,-320 40,-268 L46,-198 C30,-188 -30,-188 -46,-198 Z" fill="${hc}"/>`,
      pony: `<path d="M30,-292 C70,-292 78,-240 58,-205 C52,-230 44,-250 28,-262 Z" fill="${hc}"/>`,
      bun: `<circle cx="0" cy="-310" r="20" fill="${hc}"/>`,
      curly: [-34, -20, 0, 20, 34, -40, 40].map((d, k) => `<circle cx="${d}" cy="${k > 4 ? -268 : -296 + Math.abs(d) * .35}" r="16" fill="${hc}"/>`).join(""),
      short: ""
    }[ht];
    const front = {
      long: `<path d="M-36,-262 C-34,-300 34,-300 36,-262 C20,-280 -10,-284 -36,-262 Z" fill="${hc}"/>`,
      pony: `<path d="M-35,-262 C-34,-302 36,-302 36,-264 C16,-284 -12,-282 -35,-262 Z" fill="${hc}"/>`,
      bun: `<path d="M-35,-262 C-34,-302 36,-302 36,-262 C18,-280 -18,-280 -35,-262 Z" fill="${hc}"/>`,
      curly: `<path d="M-34,-266 C-30,-296 30,-296 34,-266 C14,-280 -14,-280 -34,-266 Z" fill="${hc}"/>`,
      short: `<path d="M-35,-260 C-38,-300 38,-302 35,-262 C28,-276 10,-282 -6,-276 C-18,-272 -28,-270 -35,-260 Z" fill="${hc}"/>`
    }[ht];
    const sleeve = shirt;
    return `<g transform="translate(${x},${H - 20}) scale(${mirror ? -s : s},${s})">
      <g class="bob" style="animation-delay:${i * -0.37}s">
      ${back}
      <ellipse cx="0" cy="2" rx="62" ry="10" fill="#000" opacity=".12"/>
      <rect x="-30" y="-118" width="27" height="118" rx="12" fill="${pants}"/>
      <rect x="3" y="-118" width="27" height="118" rx="12" fill="${pants}"/>
      <ellipse cx="-18" cy="-2" rx="20" ry="9" fill="#fff"/><ellipse cx="18" cy="-2" rx="20" ry="9" fill="#fff"/>
      <path d="M-46,-206 C-48,-226 48,-226 46,-206 L40,-112 C20,-104 -20,-104 -40,-112 Z" fill="${shirt}"/>
      <path d="M-46,-206 C-48,-226 48,-226 46,-206 L44,-186 C20,-196 -20,-196 -44,-186 Z" fill="#fff" opacity=".18"/>
      <rect x="-9" y="-232" width="18" height="18" rx="6" fill="${skin}"/>
      <circle cx="0" cy="-262" r="36" fill="${skin}"/>
      ${beard ? `<path d="M-30,-258 C-28,-218 28,-218 30,-258 C20,-238 -20,-238 -30,-258 Z" fill="${hc}"/>` : ""}
      ${front}
      <path d="M-20,-266 q7,-7 14,0" stroke="#2b1d16" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M6,-266 q7,-7 14,0" stroke="#2b1d16" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="-22" cy="-252" r="6" fill="#ff7a7a" opacity=".45"/><circle cx="22" cy="-252" r="6" fill="#ff7a7a" opacity=".45"/>
      <ellipse cx="0" cy="-242" rx="9" ry="11" fill="#5a1d1d"/><ellipse cx="0" cy="-236" rx="6" ry="4" fill="#ff8a8a"/>
      <path d="M-40,-204 Q-80,-170 -44,-236" stroke="${sleeve}" stroke-width="22" fill="none" stroke-linecap="round"/>
      <circle cx="-40" cy="-240" r="11" fill="${skin}"/>
      <g transform="rotate(-35 -36 -244)"><rect x="-43" y="-262" width="13" height="44" rx="5" fill="#26232f"/><circle cx="-36.5" cy="-266" r="12" fill="#9aa0ab"/><circle cx="-40" cy="-270" r="4" fill="#fff" opacity=".6"/></g>
      <path d="M40,-204 Q88,-236 88,-300" stroke="${sleeve}" stroke-width="22" fill="none" stroke-linecap="round"/>
      <circle cx="88" cy="-306" r="12" fill="${skin}"/>
      </g></g>`;
  }
  const bulbs = Array.from({ length: 19 }, (_, i) => {
    const x = 20 + i * 64, y = 50 + Math.sin(i / 18 * Math.PI) * 60;
    const c = ["#ffc533", "#ff4f3b", "#00a6a6", "#ff7aa8", "#7b5cff"][i % 5];
    return `<circle cx="${x}" cy="${y + 14}" r="10" fill="${c}" class="tw" style="animation-delay:${i * .21}s"/><circle cx="${x}" cy="${y + 14}" r="22" fill="${c}" opacity=".18"/>`;
  }).join("");
  const conf = Array.from({ length: 70 }, (_, i) => {
    const x = (i * 173) % W, y = 110 + (i * 97) % 330, c = ["#ffc533", "#ff4f3b", "#00a6a6", "#ff7aa8", "#7b5cff"][i % 5];
    return `<rect x="${x}" y="${y}" width="9" height="5" rx="1.5" fill="${c}" transform="rotate(${(i * 47) % 180} ${x} ${y})" opacity=".8"/>`;
  }).join("");
  const notes = [[110, 200], [300, 150], [520, 120], [730, 165], [960, 135], [1120, 230]].map(([x, y], i) =>
    `<g class="nt" style="animation-delay:${i * .6}s" fill="${["#ff4f3b", "#00a6a6", "#7b5cff"][i % 3]}"><ellipse cx="${x}" cy="${y + 26}" rx="11" ry="8" transform="rotate(-20 ${x} ${y + 26})"/><rect x="${x + 8}" y="${y - 14}" width="4" height="40"/><path d="M${x + 12},${y - 14} q18,6 14,24 q-2,-12 -14,-12z"/></g>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Amici che cantano con i microfoni a una festa">
    <defs>
      <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1b5c"/><stop offset="1" stop-color="#5b2a86"/></linearGradient>
      <radialGradient id="sp" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
    </defs>
    <style>.tw{animation:tw 1.8s ease-in-out infinite alternate}.bob{animation:bob 1.1s ease-in-out infinite alternate}.nt{animation:nt 3s ease-in-out infinite}
    @keyframes tw{to{opacity:.45}}@keyframes bob{to{transform:translateY(-8px)}}@keyframes nt{50%{transform:translateY(-14px)}}
    @media (prefers-reduced-motion:reduce){.tw,.bob,.nt{animation:none}}</style>
    <rect width="${W}" height="${H}" fill="url(#cg)"/>
    <path d="M300,0 L120,${H} L520,${H} Z" fill="url(#sp)"/><path d="M900,0 L700,${H} L1100,${H} Z" fill="url(#sp)"/>
    <path d="M0,40 Q600,170 1200,40" stroke="#1a1238" stroke-width="3" fill="none"/>
    ${bulbs}${conf}${notes}
    <rect y="${H - 26}" width="${W}" height="26" fill="#1a1238"/>
    ${P.map(person).join("")}
  </svg>`;
};
