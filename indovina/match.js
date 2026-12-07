// Confronto tollerante tra la risposta scritta e il brano: accetta piccoli errori di battitura,
// accenti mancanti, articoli e parti tra parentesi.
(function () {
  const ART = /^(il|lo|la|i|gli|le|l|un|una|uno|the|a|an|el|los|las)\s+/;
  function clean(s, isTitle) {
    s = String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    s = s.replace(/[\(\[].*?[\)\]]/g, " ");
    if (isTitle) s = s.replace(/\s-\s.*$/, "");
    s = s.replace(/\b(feat|ft|featuring)\b.*$/, "").replace(/&/g, " e ").replace(/'/g, " ");
    s = s.replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    return s.replace(ART, "").replace(/ /g, "");
  }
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
  function close(ans, real) {
    if (!ans || !real) return false;
    if (ans === real) return true;
    if (ans.length >= 4 && real.includes(ans) && ans.length / real.length >= .55) return true;
    if (real.length >= 4 && ans.includes(real)) return true;
    const tol = real.length <= 4 ? 0 : real.length <= 8 ? 1 : real.length <= 14 ? 2 : 3;
    return lev(ans, real) <= tol;
  }
  function artistOk(ans, real) {
    const a = clean(ans);
    if (!a) return false;
    if (close(a, clean(real))) return true;
    const parts = String(real).split(/\s*(?:&|,|\bx\b|\be\b|\band\b|\bfeat\.?|\bft\.?)\s*/i).map(p => clean(p)).filter(p => p.length > 1);
    if (parts.some(p => close(a, p) || a.includes(p))) return true;
    // basta il cognome o il nome d'arte (parola di almeno 4 lettere)
    const words = String(real).split(/[\s&,.]+/).map(w => clean(w)).filter(w => w.length >= 4);
    return words.some(w => close(a, w));
  }
  window.judgeAnswer = function (t, a, realT, realA) {
    const okT = close(clean(t, true), clean(realT, true));
    const okA = !!realA && artistOk(a, realA);
    return okT && okA ? "both" : okT ? "title" : okA ? "artist" : "wrong";
  };
})();
