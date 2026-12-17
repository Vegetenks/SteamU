(() => {
  const CLE = "pcv-evenements";
  const lire = (k) => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  };
  const PERIODES = { noel: { debut: [12, 1], fin: [1, 1] }, hiver: { debut: [1, 2], fin: [1, 31] }, nouvelan: { debut: [1, 1], fin: [1, 1] } };
  const OUVERTS = /* @__PURE__ */ new Set(["noel", "nouvelan"]);
  let essaiCle = null, decalage = 0;
  const maintenant = () => {
    const d = lire("pcv-evenements-date");
    if (!d) {
      essaiCle = null;
      return /* @__PURE__ */ new Date();
    }
    if (d !== essaiCle) {
      const t = new Date(d).getTime();
      essaiCle = d;
      decalage = isNaN(t) ? 0 : t - Date.now();
    }
    return new Date(Date.now() + decalage);
  };
  const cle = (m, j) => m * 100 + j;
  const dans = (nom, d) => {
    const p = PERIODES[nom];
    if (!p) return false;
    const k = cle(d.getMonth() + 1, d.getDate()), a = cle(...p.debut), b = cle(...p.fin);
    return a <= b ? k >= a && k <= b : k >= a || k <= b;
  };
  const borner = (x) => Math.max(0, Math.min(1, x));
  const avancementFonte = (d = maintenant()) => d.getMonth() === 0 ? borner((d - new Date(d.getFullYear(), 0, 25)) / (new Date(d.getFullYear(), 1, 1) - new Date(d.getFullYear(), 0, 25))) : d.getMonth() === 11 ? 0 : 1;
  const saison = (d = maintenant()) => coupe() ? "normal" : dans("noel", d) ? "noel" : d.getMonth() === 0 ? d.getDate() < 25 ? "hiver" : "fonte" : "normal";
  const fonte = (d = maintenant()) => {
    const f = avancementFonte(d), phase = (a, b) => borner((f * 7 - a) / (b - a));
    return { avancement: f, epaisseur: (1 - phase(0, 4) * 0.88) * (1 - phase(4, 7)), plaques: phase(4, 7), patinoire: 1 - phase(0, 2), bonhomme: 1 - phase(2, 4), igloo: 1 - phase(4, 7) };
  };
  const seuilFonte = (x, z, h, sx, sz, r) => 0.22 + 0.16 * Math.sin(x * 0.37) * Math.cos(z * 0.29) + 0.55 * Math.min(1, h) + 0.2 * Math.exp(-((x - sx) * (x - sx) + (z - sz) * (z - sz)) / Math.max(1e-4, r * r));
  const champFonte = seuilFonte.toString().split("=>")[1].trim().replace(/Math\./g, "").replace(/\d+(?:\.\d*)?(?:e[-+]?\d+)?|\.\d+(?:e[-+]?\d+)?/gi, (n) => /[.e]/i.test(n) ? n : n + ".");
  const couvertureFonte = (x, z, plaques, h = 0.3, sx = 0, sz = 0, r = 0) => {
    if (plaques <= 0) return 1;
    const t = borner((plaques - seuilFonte(x, z, h, sx, sz, r) + 0.08) / 0.16);
    return 1 - t * t * (3 - 2 * t);
  };
  const coupe = () => ["0", "false"].includes(lire(CLE));
  const actif = (nom, o = {}) => {
    if (coupe()) return false;
    if (o.essai || lire("pcv-evenement-essai") === nom) return true;
    return dans(nom, maintenant()) && (OUVERTS.has(nom === "hiver" ? "noel" : nom) || !!lire("pcv-evenements-date"));
  };
  window.__pcvEvenements = { cle: CLE, actif, maintenant, dans: (nom, d = maintenant()) => !coupe() && dans(nom, d), coupe, PERIODES, saison, avancementFonte, fonte, champFonte, couvertureFonte };
})();
