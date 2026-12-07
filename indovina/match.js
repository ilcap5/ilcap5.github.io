// Confronto tollerante tra risposta scritta e brano.
// - accetta errori di battitura (circa una lettera sbagliata ogni quattro), accenti, articoli, parti tra parentesi
// - accetta titoli scritti a metà se si riconosce la maggior parte delle parole
// - gestisce i brani con più cantanti: dice quali sono stati indovinati
(function () {
  const ART = /^(il|lo|la|i|gli|le|l|un|una|uno|the|a|an|el|los|las)\s+/;
  // nomi di gruppo che contengono "&" o "," ma sono un solo artista
  const ONE = ["earth, wind & fire", "simon & garfunkel", "hall & oates", "kool & the gang", "mumford & sons", "florence + the machine", "sly & the family stone", "crosby, stills & nash"];
  function base(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[\(\[].*?[\)\]]/g, " ").replace(/&/g, " e ").replace(/'/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }
  const squash = (s, isTitle) => {
    let b = base(isTitle ? String(s || "").replace(/\s-\s.*$/, "") : s);
    b = b.replace(/\b(feat|ft|featuring)\b.*$/, "").trim();
    return b.replace(ART, "").replace(/ /g, "");
  };
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const tol = len => len <= 3 ? 0 : len <= 5 ? 1 : Math.max(2, Math.floor(len * .25));
  function close(ans, real) {
    if (!ans || !real) return false;
    if (ans === real) return true;
    if (lev(ans, real) <= tol(real.length)) return true;
    // scritto a metà o con parole in più
    if (ans.length >= 5 && real.startsWith(ans.slice(0, Math.max(5, Math.floor(real.length * .7)))) && ans.length >= real.length * .7) return true;
    if (real.length >= 5 && ans.includes(real)) return true;
    return false;
  }
  // confronto parola per parola: basta riconoscere i 2/3 delle parole significative
  function wordsClose(ans, real) {
    const rw = base(real).split(" ").filter(w => w.length > 2), aw = base(ans).split(" ").filter(w => w.length > 1);
    if (rw.length < 2 || !aw.length) return false;
    const hit = rw.filter(w => aw.some(a => lev(a, w) <= tol(w.length))).length;
    return hit / rw.length >= .66;
  }
  function titleOk(ans, real) {
    const a = squash(ans, true), r = squash(real, true);
    return close(a, r) || wordsClose(String(ans).replace(/\s-\s.*$/, ""), String(real).replace(/\s-\s.*$/, "").replace(/[\(\[].*?[\)\]]/g, ""));
  }
  function splitArtists(a) {
    const s = String(a || "").trim();
    if (!s) return [];
    if (ONE.includes(s.toLowerCase())) return [s];
    return s.split(/\s*&\s*|\s*,\s*|\s+feat\.?\s+|\s+ft\.?\s+|\s+x\s+|\s+\+\s+/i).map(x => x.trim()).filter(Boolean);
  }
  // nomi d'arte con forme alternative (si accettano tutte)
  const ALIAS = { "gue": ["gue pequeno", "guepequeno"], "jax": ["j ax"], "the weeknd": ["weeknd"], "maneskin": ["i maneskin"], "883": ["max pezzali", "883 max pezzali"], "pooh": ["i pooh"] };
  function oneArtistOk(chunk, artist) {
    const c = squash(chunk), r = squash(artist);
    if (!c) return false;
    if (close(c, r)) return true;
    const ra = base(artist).replace(ART, ""), ca = base(chunk).replace(ART, "");
    if ((ALIAS[ra] || []).some(x => close(c, x.replace(/ /g, "")))) return true;
    // tutte le parole del nome vero compaiono nella risposta (anche con parole in più: "gue pequeno" per "Guè")
    const rw = ra.split(" ").filter(Boolean), cwa = ca.split(" ");
    if (rw.length && rw.every(w => cwa.some(x => w.length <= 3 ? x === w : lev(x, w) <= tol(w.length)))) return true;
    // basta il cognome o il nome d'arte (parola di almeno 4 lettere)
    const words = base(artist).split(" ").filter(w => w.length >= 4);
    const cw = base(chunk).split(" ");
    return words.some(w => cw.some(x => x.length >= 3 && lev(x, w) <= tol(w.length)));
  }
  // quali cantanti (indici) sono stati nominati nella risposta
  function artistsHit(ans, artists) {
    if (!String(ans || "").trim()) return [];
    const chunks = String(ans).split(/\s*&\s*|\s*,\s*|\s+e\s+|\s+and\s+|\s+feat\.?\s+|\s+x\s+|\s+\+\s+|\s+con\s+/i).filter(Boolean);
    chunks.push(ans);
    return artists.map((a, i) => chunks.some(c => oneArtistOk(c, a)) ? i : -1).filter(i => i >= 0);
  }
  window.Match = { splitArtists, titleOk, artistsHit };
  // compatibilità: verdetto semplice
  window.judgeAnswer = function (t, a, realT, realA) {
    const okT = titleOk(t, realT), arts = splitArtists(realA), hit = artistsHit(a, arts);
    const okA = arts.length && hit.length === arts.length;
    return okT && okA ? "both" : okT ? "title" : hit.length ? "artist" : "wrong";
  };
})();
