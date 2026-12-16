// Generi accorpati: da 22 a 13, per lingua, epoca e stile.
// Ogni nuovo genere raccoglie i vecchi elencati; i doppioni si tolgono.
// GENERI_VECCHI serve a convertire le scelte salvate nelle partite precedenti.
(function () {
  const MERGE = {
    "Italiana anni 60, 70 e 80": ["Italiana anni 60 e 70", "Italiana anni 80"],
    "Italiana anni 90 e 2000": ["Italiana anni 90", "Italiana anni 2000"],
    "Italiana di oggi": ["Italiana di oggi"],
    "Cantautori e rock italiano": ["Cantautori", "Rock italiano"],
    "Rap italiano": ["Rap italiano"],
    "Pop internazionale": ["Pop internazionale", "Anni 80 internazionale", "Anni 90 e 2000 internazionale"],
    "Rock e metal": ["Rock", "Metal e hard rock"],
    "Anni 50 e 60, swing e crooner": ["Rock and roll e anni 60", "Jazz, swing e crooner"],
    "Dance ed elettronica": ["Dance ed elettronica"],
    "Soul, R&B, disco e funk": ["Soul e R&B", "Disco e funk"],
    "Rap e hip hop internazionale": ["Rap e hip hop internazionale"],
    "Reggaeton, latina e reggae": ["Reggaeton e latina", "Reggae"],
    "K-pop": ["K-pop"]
  };
  // brani italiani finiti nei generi stranieri: vanno nel genere italiano giusto
  const MOVE = {
    "Raffaella Carrà|Pedro": "Italiana anni 60, 70 e 80",
    "Raffaella Carrà|A far l'amore comincia tu": "Italiana anni 60, 70 e 80",
    "Pino D'Angiò|Ma quale idea": "Italiana anni 60, 70 e 80",
    "Patty Pravo|Pensiero stupendo": "Italiana anni 60, 70 e 80",
    "Pitura Freska|Pin Floi": "Italiana anni 90 e 2000",
    "Paolo Conte|Via con me": "Cantautori e rock italiano",
    "Paolo Conte|Max": "Cantautori e rock italiano",
    "Sergio Cammariere|Tutto quello che un uomo": "Cantautori e rock italiano",
    "Sergio Cammariere|Dalla pace del mare lontano": "Cantautori e rock italiano",
    "Vinicio Capossela|Il ballo di San Vito": "Cantautori e rock italiano"
  };
  const OLD = window.SONGS, key = window.songKey, NEW = {}, oldMap = {};
  for (const [g, from] of Object.entries(MERGE)) {
    const seen = new Set(), out = [];
    for (const f of from) {
      oldMap[f] = g;
      for (const s of OLD[f] || []) {
        if (MOVE[s] && MOVE[s] !== g) continue;
        const k = key(s); if (seen.has(k)) continue; seen.add(k); out.push(s);
      }
    }
    NEW[g] = out;
  }
  for (const [s, g] of Object.entries(MOVE)) if (!NEW[g].some(x => key(x) === key(s))) NEW[g].push(s);
  window.SONGS = NEW;
  window.GENERI_VECCHI = oldMap;
})();
