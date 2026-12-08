// Illustrazioni vettoriali coordinate del gioco: stesso tratto (forme piene, luce in alto a sinistra,
// ombra morbida in basso), stessa tavolozza della festa.
window.ART = (function () {
  const P = { pink: "#ff006e", sun: "#ffbe0b", orange: "#fb5607", purple: "#8338ec", blue: "#3a86ff", mint: "#06d6a0", ink: "#22113f" };
  const sv = (vb, body, cls = "") => `<svg viewBox="${vb}" class="${cls}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

  const trophy = () => sv("0 0 200 220", `
    <defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".45" stop-color="#ffbe0b"/><stop offset="1" stop-color="#d98a00"/></linearGradient>
    <radialGradient id="tglow" cx=".5" cy=".4" r=".5"><stop offset="0" stop-color="#fff3b0" stop-opacity=".8"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>
    <circle cx="100" cy="90" r="100" fill="url(#tglow)"/>
    <path d="M52,40 C10,40 14,104 66,108" fill="none" stroke="url(#tg)" stroke-width="12" stroke-linecap="round"/>
    <path d="M148,40 C190,40 186,104 134,108" fill="none" stroke="url(#tg)" stroke-width="12" stroke-linecap="round"/>
    <path d="M48,26 L152,26 C152,96 130,128 100,132 C70,128 48,96 48,26Z" fill="url(#tg)"/>
    <path d="M62,34 C62,80 74,108 92,120" stroke="#fff" stroke-opacity=".55" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="88" y="130" width="24" height="30" fill="#d98a00"/>
    <path d="M66,160 L134,160 L142,190 L58,190Z" fill="url(#tg)"/>
    <rect x="50" y="190" width="100" height="20" rx="5" fill="${P.ink}"/>
    <path d="M100,52 l8,16 18,3 -13,12 3,18 -16,-9 -16,9 3,-18 -13,-12 18,-3z" fill="#fff" opacity=".9"/>
    ${[[24, 30, P.pink], [176, 24, P.blue], [18, 150, P.mint], [184, 140, P.purple]].map(([x, y, c]) => `<path d="M${x},${y - 9} l3,6 6,3 -6,3 -3,6 -3,-6 -6,-3 6,-3z" fill="${c}"/>`).join("")}`, "art-trophy");

  const double = () => sv("0 0 220 220", `
    <defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#fb5607"/></linearGradient></defs>
    ${Array.from({ length: 16 }, (_, i) => `<path d="M110,110 L${110 + Math.cos(i * Math.PI / 8) * 110},${110 + Math.sin(i * Math.PI / 8) * 110} L${110 + Math.cos((i + .5) * Math.PI / 8) * 110},${110 + Math.sin((i + .5) * Math.PI / 8) * 110}Z" fill="${i % 2 ? P.sun : P.orange}" opacity=".35"/>`).join("")}
    <circle cx="110" cy="110" r="74" fill="url(#dg)" stroke="#fff" stroke-width="8"/>
    <circle cx="110" cy="110" r="60" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="4 6"/>
    <text x="110" y="132" text-anchor="middle" font-family="Lilita One,Impact,sans-serif" font-size="66" fill="#fff" stroke="${P.ink}" stroke-width="3" paint-order="stroke">×2</text>`, "art-badge");

  const mic = (x, y, rot, c) => `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-9" y="0" width="18" height="86" rx="8" fill="${P.ink}"/><rect x="-9" y="0" width="18" height="16" fill="${c}"/><circle cx="0" cy="-14" r="26" fill="#c9cdd6"/><circle cx="0" cy="-14" r="26" fill="none" stroke="#8a909c" stroke-width="2"/><path d="M-20,-24 h40 M-24,-14 h48 M-20,-4 h40" stroke="#8a909c" stroke-width="2"/><ellipse cx="-9" cy="-24" rx="7" ry="5" fill="#fff" opacity=".7"/></g>`;
  const versus = () => sv("0 0 240 200", `
    <circle cx="120" cy="100" r="92" fill="${P.blue}" opacity=".18"/>
    ${mic(78, 70, -28, P.pink)}${mic(162, 70, 28, P.mint)}
    <path d="M120,18 L132,52 L168,40 L146,70 L178,92 L140,96 L148,132 L120,108 L92,132 L100,96 L62,92 L94,70 L72,40 L108,52Z" fill="${P.sun}" opacity=".95"/>
    <text x="120" y="96" text-anchor="middle" font-family="Lilita One,Impact,sans-serif" font-size="40" fill="${P.ink}">VS</text>`, "art-badge");

  const stopwatch = () => sv("0 0 220 220", `
    <circle cx="110" cy="124" r="78" fill="#2a0010"/>
    <rect x="96" y="22" width="28" height="22" rx="6" fill="#c9cdd6"/><rect x="104" y="40" width="12" height="12" fill="#c9cdd6"/>
    <circle cx="110" cy="124" r="70" fill="#fff"/><circle cx="110" cy="124" r="70" fill="none" stroke="#ef233c" stroke-width="10"/>
    <path d="M110,124 L110,62 A62,62 0 0 1 163,93 Z" fill="#ef233c" opacity=".9"/>
    <path d="M110,152 C84,134 80,114 94,106 C102,101 108,106 110,112 C112,106 118,101 126,106 C140,114 136,134 110,152Z" fill="#ef233c"/>
    <circle cx="110" cy="124" r="6" fill="${P.ink}"/>
    ${Array.from({ length: 12 }, (_, i) => `<line x1="${110 + Math.cos(i * Math.PI / 6) * 58}" y1="${124 + Math.sin(i * Math.PI / 6) * 58}" x2="${110 + Math.cos(i * Math.PI / 6) * 64}" y2="${124 + Math.sin(i * Math.PI / 6) * 64}" stroke="${P.ink}" stroke-width="3"/>`).join("")}`, "art-badge");


  const listen = () => sv("0 0 220 200", `
    <circle cx="110" cy="100" r="90" fill="${P.purple}" opacity=".16"/>
    <rect x="58" y="44" width="76" height="120" rx="16" fill="${P.ink}"/>
    <circle cx="96" cy="128" r="26" fill="#3b2a63"/><circle cx="96" cy="128" r="14" fill="${P.pink}"/><circle cx="91" cy="123" r="4" fill="#fff" opacity=".6"/>
    <circle cx="96" cy="72" r="13" fill="#3b2a63"/><circle cx="96" cy="72" r="6" fill="${P.sun}"/>
    ${[22, 40, 58].map((r, i) => `<path d="M${142 + i * 4},${104 - r} A${r + 6},${r + 6} 0 0 1 ${142 + i * 4},${104 + r}" fill="none" stroke="${[P.sun, P.orange, P.pink][i]}" stroke-width="8" stroke-linecap="round"/>`).join("")}
    <g fill="${P.mint}"><ellipse cx="38" cy="74" rx="9" ry="7"/><rect x="45" y="36" width="4" height="38"/><path d="M45,36 q14,4 16,18 q-6,-8 -16,-8z"/></g>
    <g fill="${P.blue}"><ellipse cx="190" cy="40" rx="8" ry="6"/><rect x="196" y="10" width="4" height="30"/></g>`, "art-badge");

  const phone = () => sv("0 0 220 200", `
    <circle cx="110" cy="100" r="90" fill="${P.pink}" opacity=".14"/>
    <rect x="62" y="14" width="96" height="176" rx="18" fill="${P.ink}"/>
    <rect x="70" y="30" width="80" height="146" rx="10" fill="#fff"/>
    <rect x="78" y="40" width="64" height="18" rx="6" fill="${P.blue}"/><rect x="84" y="46" width="34" height="6" rx="3" fill="#fff"/>
    <circle cx="110" cy="114" r="34" fill="#9e0045"/><circle cx="110" cy="108" r="34" fill="${P.pink}"/><ellipse cx="98" cy="96" rx="11" ry="7" fill="#fff" opacity=".45"/>
    <text x="110" y="116" text-anchor="middle" font-family="Lilita One,Impact,sans-serif" font-size="20" fill="#fff">IO!</text>
    ${[[34, 70, -150], [30, 110, 180], [34, 150, 150], [186, 70, -30], [190, 110, 0], [186, 150, 30]].map(([x, y, r]) => `<rect x="${x - 12}" y="${y - 4}" width="24" height="8" rx="4" fill="${P.sun}" transform="rotate(${r} ${x} ${y})"/>`).join("")}`, "art-badge");

  const answer = () => sv("0 0 240 200", `
    <circle cx="120" cy="100" r="90" fill="${P.mint}" opacity=".16"/>
    <path d="M36,30 h168 a18,18 0 0 1 18,18 v76 a18,18 0 0 1 -18,18 h-110 l-30,28 v-28 h-28 a18,18 0 0 1 -18,-18 v-76 a18,18 0 0 1 18,-18z" fill="#fff" stroke="${P.ink}" stroke-width="6"/>
    <circle cx="52" cy="64" r="13" fill="${P.mint}"/><path d="M45,64 l5,5 9,-10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="74" y="56" width="90" height="16" rx="8" fill="${P.purple}"/><text x="178" y="70" font-family="Lilita One,Impact,sans-serif" font-size="18" fill="${P.ink}">+1</text>
    <circle cx="52" cy="104" r="13" fill="${P.mint}"/><path d="M45,104 l5,5 9,-10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="74" y="96" width="70" height="16" rx="8" fill="${P.orange}"/><text x="158" y="110" font-family="Lilita One,Impact,sans-serif" font-size="18" fill="${P.ink}">+1</text>
    <circle cx="200" cy="168" r="26" fill="${P.sun}" stroke="#fff" stroke-width="5"/><text x="200" y="177" text-anchor="middle" font-family="Lilita One,Impact,sans-serif" font-size="24" fill="${P.ink}">+2</text>`, "art-badge");

  const joker = () => sv("0 0 220 220", `
    ${Array.from({ length: 12 }, (_, i) => `<path d="M110,110 L${110 + Math.cos(i * Math.PI / 6) * 108},${110 + Math.sin(i * Math.PI / 6) * 108} L${110 + Math.cos((i + .45) * Math.PI / 6) * 108},${110 + Math.sin((i + .45) * Math.PI / 6) * 108}Z" fill="${[P.sun, P.pink, P.purple][i % 3]}" opacity=".28"/>`).join("")}
    <g transform="rotate(-10 110 110)"><rect x="58" y="34" width="104" height="150" rx="14" fill="${P.ink}" opacity=".35" transform="translate(6 8)"/>
    <rect x="58" y="34" width="104" height="150" rx="14" fill="#fff" stroke="${P.ink}" stroke-width="5"/>
    <rect x="68" y="44" width="84" height="130" rx="9" fill="none" stroke="${P.pink}" stroke-width="3" stroke-dasharray="6 5"/>
    <text x="72" y="70" font-family="Lilita One,Impact,sans-serif" font-size="24" fill="${P.pink}">J</text>
    <text x="148" y="166" text-anchor="end" font-family="Lilita One,Impact,sans-serif" font-size="24" fill="${P.pink}" transform="rotate(180 141 158)">J</text>
    <path d="M110,82 l9,19 21,3 -15,14 4,21 -19,-10 -19,10 4,-21 -15,-14 21,-3z" fill="${P.sun}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>
    <text x="110" y="160" text-anchor="middle" font-family="Lilita One,Impact,sans-serif" font-size="22" fill="${P.purple}">×2</text></g>`, "art-badge");

  // icone delle sezioni delle regole (tratto bianco su fondo colorato)
  const I = (d) => sv("0 0 24 24", `<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</g>`, "ico");
  const sing = () => sv("0 0 220 220", `
    <defs><linearGradient id="mg" x1="0" x2="1"><stop offset="0" stop-color="#ff5ca8"/><stop offset="1" stop-color="#c40055"/></linearGradient>
    <linearGradient id="mh" x1="0" x2="1"><stop offset="0" stop-color="#eae4f5"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#9c8fb8"/></linearGradient></defs>
    <ellipse cx="110" cy="204" rx="54" ry="9" fill="#000" opacity=".18"/>
    <path d="M30,70 q10,-14 20,0 t20,0" fill="none" stroke="${P.sun}" stroke-width="7" stroke-linecap="round"/>
    <path d="M150,48 q10,-14 20,0 t20,0" fill="none" stroke="${P.mint}" stroke-width="7" stroke-linecap="round"/>
    <g transform="rotate(-24 110 110)">
      <rect x="96" y="104" width="28" height="92" rx="12" fill="url(#mg)"/>
      <rect x="102" y="112" width="6" height="70" rx="3" fill="#fff" opacity=".35"/>
      <rect x="90" y="96" width="40" height="16" rx="6" fill="${P.ink}"/>
      <circle cx="110" cy="66" r="38" fill="url(#mh)"/>
      <path d="M80,56 h60 M76,70 h68 M80,84 h60 M96,32 v68 M110,28 v76 M124,32 v68" stroke="#9c8fb8" stroke-width="3" opacity=".7"/>
      <circle cx="96" cy="52" r="9" fill="#fff" opacity=".8"/>
    </g>
    <text x="40" y="150" font-family="Lilita One,sans-serif" font-size="34" fill="${P.sun}">♪</text>
    <text x="168" y="120" font-family="Lilita One,sans-serif" font-size="30" fill="${P.blue}">♫</text>`);

  const icons = {
    win: I(`<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>`),
    len: I(`<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>`),
    lvl: I(`<path d="M5 20v-5"/><path d="M12 20V10"/><path d="M19 20V4"/>`),
    ear: I(`<path d="M6 9a6 6 0 1 1 12 0c0 4-4 5-4 9a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 1 1 4 0"/>`),
    time: I(`<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>`),
    src: I(`<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>`),
    pts: I(`<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>`),
    gen: I(`<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>`),
    mus: I(`<path d="M4 15a8 8 0 0 1 16 0"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>`),
    rule: I(`<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>`),
    joker: I(`<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 8l1.2 2.5 2.8.4-2 2 .5 2.7L12 14.3l-2.5 1.3.5-2.7-2-2 2.8-.4z"/>`),
    mic: I(`<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>`),
    hand: I(`<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L3.5 16a1.6 1.6 0 0 1 2.4-2l2.1 2"/>`),
    more: I(`<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>`),
    team: I(`<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.6"/><path d="M3 20a6 6 0 0 1 12 0M15 14.5a5 5 0 0 1 6 5.5"/>`),
    noapp: I(`<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 18.5h4M3 3l18 18"/>`),
    gift: I(`<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M12 9v12M3 13h18M12 9c-2-5-7-5-7-2s5 2 7 2c2 0 7 1 7-2s-5-3-7 2"/>`)
  };
  const year = () => sv("0 0 220 220", `
    <defs><linearGradient id="yc" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5aa2ff"/><stop offset="1" stop-color="#2563c9"/></linearGradient></defs>
    <ellipse cx="110" cy="204" rx="64" ry="9" fill="#000" opacity=".18"/>
    <g transform="rotate(-6 110 110)">
      <rect x="40" y="46" width="140" height="146" rx="18" fill="#fff" stroke="${P.ink}" stroke-width="6"/>
      <path d="M40,64 a18,18 0 0 1 18,-18 h104 a18,18 0 0 1 18,18 v26 h-140z" fill="url(#yc)" stroke="${P.ink}" stroke-width="6"/>
      <rect x="66" y="30" width="12" height="32" rx="6" fill="${P.ink}"/><rect x="142" y="30" width="12" height="32" rx="6" fill="${P.ink}"/>
      <text x="110" y="160" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="46" fill="${P.ink}">19?</text>
      <path d="M58,182 q52,-10 104,0" stroke="${P.sun}" stroke-width="6" fill="none" stroke-linecap="round"/>
    </g>
    <circle cx="186" cy="52" r="14" fill="${P.sun}" stroke="${P.ink}" stroke-width="5"/><path d="M186,44 v9 l6,4" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  const mystery = () => sv("0 0 220 220", `
    <defs><linearGradient id="gb" x1="0" x2="1"><stop offset="0" stop-color="#ff5ca8"/><stop offset="1" stop-color="#8338ec"/></linearGradient>
    <linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#ff8cc0"/><stop offset="1" stop-color="#a66bff"/></linearGradient></defs>
    <ellipse cx="110" cy="204" rx="66" ry="9" fill="#000" opacity=".2"/>
    ${[[34,46,P.sun],[186,40,P.mint],[22,128,P.blue],[196,120,P.sun]].map(([x,y,c])=>`<path d="M${x},${y-10} l3,7 7,3 -7,3 -3,7 -3,-7 -7,-3 7,-3z" fill="${c}"/>`).join("")}
    <rect x="50" y="108" width="120" height="86" rx="10" fill="url(#gb)" stroke="${P.ink}" stroke-width="6"/>
    <rect x="40" y="88" width="140" height="30" rx="8" fill="url(#gl)" stroke="${P.ink}" stroke-width="6"/>
    <rect x="100" y="88" width="20" height="106" fill="${P.sun}" stroke="${P.ink}" stroke-width="5"/>
    <path d="M110,88 c-14,-30 -46,-30 -42,-10 c3,14 30,10 42,10 c12,0 39,4 42,-10 c4,-20 -28,-20 -42,10z" fill="${P.sun}" stroke="${P.ink}" stroke-width="5"/>
    <circle cx="110" cy="152" r="26" fill="#fff" stroke="${P.ink}" stroke-width="5"/>
    <text x="110" y="168" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="44" fill="${P.pink}">?</text>`);
  return { trophy, double, versus, stopwatch, listen, phone, answer, joker, sing, year, mystery, icons };
})();
