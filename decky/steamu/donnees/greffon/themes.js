(() => {
  window.__pcvThemesFin?.();
  const Tr = window.__pcvT || ((c) => c);
  const fins = [];
  window.__pcvThemesFin = () => {
    fins.splice(0).forEach((f) => {
      try {
        f();
      } catch (e) {
      }
    });
  };
  const O = window.opener || window;
  const avantConnexion = !!window.__pcvAvantConnexion?.();
  const lire = (k, d) => {
    try {
      const v = localStorage.getItem(k);
      return v == null ? d : JSON.parse(v);
    } catch (e) {
      return d;
    }
  };
  const ecrire = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
    }
  };
  let reglagesLus = false;
  const reglagesPrets = () => reglagesLus && !!(O?.DeckyBackend || window.DeckyBackend)?.call;
  const appelerBackend = (methode, ...a) => {
    const echec = (e) => {
      if (methode === "themes_reglages") {
        reglagesLus = false;
        window.__pcvRessource?.indisponible?.();
      }
      return { erreur: String(e?.message || e) };
    };
    if (methode === "themes_reglages" && a.length && !reglagesPrets()) return Promise.resolve(echec("r\xE9glages non charg\xE9s"));
    if (methode === "themes_reglages" && !a.length && window.__pcvRessource?.appeler) return window.__pcvRessource.appeler(methode).catch(echec);
    try {
      return Promise.race([
        (O?.DeckyBackend || window.DeckyBackend)?.call("loader/call_plugin_method", window.__pcvGreffon.nom, methode, ...a) ?? Promise.reject(new Error("Decky absent")),
        new Promise((_, non) => setTimeout(() => non(new Error("d\xE9lai")), 8e3))
      ]).catch(echec);
    } catch (e) {
      return Promise.resolve(echec(e));
    }
  };
  const U = (n) => `calc(var(--u) * ${+n.toFixed(2)})`;
  const son = (n) => window.__pcvSon?.(n);
  const echap = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const icoSuppr = () => `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" style="width:60%;height:60%">${window.__pcvIcones?.trace("supprimer") || ""}</svg>`;
  const SYMBOLES = {
    manette: "M6 9h12a5 5 0 0 1 4.8 6.3l-.8 3a2.5 2.5 0 0 1-4.3 1L16 17H8l-1.7 2.3a2.5 2.5 0 0 1-4.3-1l-.8-3A5 5 0 0 1 6 9z",
    sac: "M5 8h14l-1 12.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20.5zM8.6 8V6.6a3.4 3.4 0 0 1 6.8 0V8h-1.8V6.6a1.6 1.6 0 0 0-3.2 0V8z",
    personnes: "M9 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM2.5 20.5a6.5 6.5 0 0 1 13 0zM16.5 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM17 13.2a5.5 5.5 0 0 1 4.5 7.3h-4.4a8.4 8.4 0 0 0-2.5-6.8 5.4 5.4 0 0 1 2.4-.5z",
    reponse: "M14 4l-7 8 7 8v-4.5c4 0 6.5 1.5 8 4.5-.5-5.5-3.5-9-8-9.5z",
    bulle: "M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8.5L7 21v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    alerte: "M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8.5L7 21v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM11 6.6h2v5.6h-2zm0 7h2v2h-2z",
    etoile: "M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z",
    note: "M9 5.5 20 3v12.2a3 3 0 1 1-2-2.8V7.3l-7 1.6v8.3a3 3 0 1 1-2-2.8z",
    rond: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
    coeur: "M12 20.5S3.5 15.4 2.6 10C2 6.6 4.2 4 7.2 4c2 0 3.6 1.1 4.8 2.9C13.2 5.1 14.8 4 16.8 4c3 0 5.2 2.6 4.6 6-.9 5.4-9.4 10.5-9.4 10.5z",
    piece: "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM12 4.6a7.4 7.4 0 1 0 0 14.8 7.4 7.4 0 0 0 0-14.8zM12 5.9a6.1 6.1 0 1 0 0 12.2 6.1 6.1 0 0 0 0-12.2z",
    etiquette: "M3 12.6V4.5A1.5 1.5 0 0 1 4.5 3h8.1l8.4 8.4-9.6 9.6zM7.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z",
    sourire: "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM8.6 8.3a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm6.8 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zM7.2 13.4h9.6a4.8 4.8 0 0 1-9.6 0z",
    cloche: "M12 2.8a1.4 1.4 0 0 1 1.4 1.4v.6a6.2 6.2 0 0 1 4.8 6.2v4.2l1.8 2.4H4l1.8-2.4V11a6.2 6.2 0 0 1 4.8-6.2v-.6A1.4 1.4 0 0 1 12 2.8zM9.8 19.2h4.4a2.2 2.2 0 0 1-4.4 0z",
    enveloppe: "M3.5 5.5h17A1.5 1.5 0 0 1 22 7v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17V7a1.5 1.5 0 0 1 1.5-1.5zM4 7.6v1l8 5.4 8-5.4v-1l-8 5.2z",
    cle: "M14.7 3.3a5 5 0 0 0-5.4 6.6L3.4 15.8a2 2 0 0 0 2.8 2.8l5.9-5.9a5 5 0 0 0 6.6-5.4l-3 3-2.8-.6-.6-2.8z",
    curseurs: "M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3zM14 4.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6zM8 9.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6zM16 14.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z",
    tete: "M12 3c4.4 0 7.5 3.2 7.5 7.6 0 4.9-3.4 8.9-7.5 8.9s-7.5-4-7.5-8.9C4.5 6.2 7.6 3 12 3zM9.3 9.6a1.1 1.4 0 1 0 0 2.8 1.1 1.4 0 0 0 0-2.8zm5.4 0a1.1 1.4 0 1 0 0 2.8 1.1 1.4 0 0 0 0-2.8zM9.4 14.6c1.5 1.3 3.7 1.3 5.2 0l.7.8c-1.9 1.8-4.7 1.8-6.6 0z",
    appareil: "M4 7h3.2l1.6-2.2h6.4L16.8 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM12 9.3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
    photo: "M3 5h18v14H3zM5 7v10h14V7zM6.5 15.5l3.3-4.3 2.4 2.9 2.6-3.4 2.7 4.8zM8.4 8.3a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z",
    etincelle: "M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10z",
    pinceau: "M19.5 3.2a1.3 1.3 0 0 1 1.8 1.8l-8.2 9.2-2.8-2.8zM9.4 12.5l2.6 2.6c-.3 2.9-2.4 5.2-6.9 5.6.9-1.2 1.1-2.5 1.2-3.8.1-2.4 1.4-4.1 3.1-4.4z",
    palette: "M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.1 0-.9.7-1.5 1.6-1.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3zM7.5 9.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zM11 5.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm4.6 1.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z",
    goutte: "M12 2.5s6.5 7.2 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 9.7 12 2.5 12 2.5z",
    badge: "M12 2.5a6.8 6.8 0 1 1 0 13.6 6.8 6.8 0 0 1 0-13.6zM8.3 15.6 6.8 21.5l5.2-2.6 5.2 2.6-1.5-5.9a8.4 8.4 0 0 1-7.4 0z",
    disque: "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM12 9.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2z",
    cartouche: "M6 3h9l3 3v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM7.5 11.5h9v7h-9z",
    play: "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM10 7.8v8.4l6.4-4.2z",
    trophee: "M7 3h10v2h3.5v2.2a4.5 4.5 0 0 1-4.1 4.4 5 5 0 0 1-3.4 2.8V17h3v3.5H8V17h3v-2.6a5 5 0 0 1-3.4-2.8A4.5 4.5 0 0 1 3.5 7.2V5H7zM5.4 7v.2a2.6 2.6 0 0 0 1.7 2.4A8 8 0 0 1 7 8.3V7zM18.6 7H17v1.3a8 8 0 0 1-.1 1.3 2.6 2.6 0 0 0 1.7-2.4z",
    feuille: "M20 4c-9.5 0-15 4.5-15 11 0 1.4.3 2.7.9 3.8L4 21l1.4 1.2 2-2.2c1.2.7 2.6 1 4.1 1 6.4 0 8.5-7.8 8.5-17z",
    lune: "M15.5 3a8.5 8.5 0 1 0 5.5 14.8A9 9 0 0 1 15.5 3z",
    luigi: "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM9.2 6.8h2.6v7.4h4.4v2.6h-7z",
    maison: "M12 3.2 2.5 11.3h2.7V20h5.3v-5.5h3V20h5.3v-8.7h2.7z",
    fantome: "M12 3a7 7 0 0 1 7 7v10.5l-2.3-1.8-2.4 1.8-2.3-1.8-2.3 1.8-2.4-1.8L5 20.5V10a7 7 0 0 1 7-7zM9.5 8.6a1.3 1.6 0 1 0 0 3.2 1.3 1.6 0 0 0 0-3.2zm5 0a1.3 1.6 0 1 0 0 3.2 1.3 1.6 0 0 0 0-3.2z",
    eclair: "M13.5 2 4.5 13.5h6L9.5 22l9-11.5h-6z",
    marche: "M5.89 5.72A9.5 9.5 0 1 0 18.11 5.72L16.69 7.41A7.3 7.3 0 1 1 7.31 7.41zM10.8 2h2.4v10h-2.4z",
    // bouton de mise en marche
    sapin: "M12 2.5 16.5 8.5h-2.3l4.4 5h-3.1l5 5h-6.7v3h-3.6v-3H3.5l5-5H5.4l4.4-5H7.5z",
    cadeau: "M12 7.5C9.4 7.5 6.8 6.8 6.8 5c0-1.4 1.2-2.2 2.5-2.2 1.4 0 2.3 1.4 2.7 2.9.4-1.5 1.3-2.9 2.7-2.9 1.3 0 2.5.8 2.5 2.2 0 1.8-2.6 2.5-5.2 2.5zM9.4 4.2a1 .75 0 1 0 0 1.5 1 .75 0 0 0 0-1.5zm5.2 0a1 .75 0 1 0 0 1.5 1 .75 0 0 0 0-1.5zM4 8.2h6.8v3H3v-2a1 1 0 0 1 1-1zm9.2 0H20a1 1 0 0 1 1 1v2h-7.8zM4.2 12.6h6.6v8.2H5.6a1.4 1.4 0 0 1-1.4-1.4zm9 0h6.6v6.8a1.4 1.4 0 0 1-1.4 1.4h-5.2z",
    sucre: "M12 2.5a5.6 5.6 0 0 0-5.6 5.6v1.6a1.9 1.9 0 0 0 3.8 0V8.1a1.8 1.8 0 0 1 3.6 0v11.6a1.9 1.9 0 0 0 3.8 0V8.1A5.6 5.6 0 0 0 12 2.5zM14.2 10.6l3-1.6v1.6l-3 1.6zm0 3.4 3-1.6v1.6l-3 1.6zm0 3.4 3-1.6v1.6l-3 1.6z",
    biscuit: "M12 2.8a3.4 3.4 0 0 1 2.2 6h4.2a1.6 1.6 0 0 1 0 3.2h-2.8v3.6l2.4 3.6a1.6 1.6 0 1 1-2.7 1.8L12 17.5 8.7 21a1.6 1.6 0 1 1-2.7-1.8l2.4-3.6V12H5.6a1.6 1.6 0 0 1 0-3.2h4.2a3.4 3.4 0 0 1 2.2-6zM10.7 5.2a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5zm2.6 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5zM12 11.4a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6zm0 2.6a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z",
    bougie: "M12 2.4c1.6 2 2.3 3.3 2.3 4.5a2.3 2.3 0 0 1-4.6 0c0-1.2.7-2.5 2.3-4.5zM8.5 10.2c1.2-.5 2.3.4 3.5.4s2.3-.9 3.5-.4a.8.8 0 0 1 .5.7v8.1H8v-8.1a.8.8 0 0 1 .5-.7zM6 20h12a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2z",
    houx: "M12 14.3a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zm-2.1 2.9a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zm4.2 0a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM10.8 13.8C9 15 6.8 15 5 14c.4-1.5-.3-2.6-2-3.4 1.6-1.2 2.2-2.5 1.8-4.2 1.8.6 3.1.2 4.3-1.2 1 1.6 2 3.2 2.2 5.4.1 1.2-.1 2.4-.5 3.2zm2.4 0c1.8 1.2 4 1.2 5.8.2-.4-1.5.3-2.6 2-3.4-1.6-1.2-2.2-2.5-1.8-4.2-1.8.6-3.1.2-4.3-1.2-1 1.6-2 3.2-2.2 5.4-.1 1.2.1 2.4.5 3.2z"
  };
  SYMBOLES.engrenage = (() => {
    let d = "";
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 2 * Math.PI;
      for (const [r, da] of [[7.8, -0.3], [10.4, -0.17], [10.4, 0.17], [7.8, 0.3]]) d += (d ? "L" : "M") + (12 + r * Math.cos(a + da)).toFixed(2) + " " + (12 + r * Math.sin(a + da)).toFixed(2);
    }
    return d + "zM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z";
  })();
  SYMBOLES.fleur = (() => {
    let d = "";
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * 2 * Math.PI - Math.PI / 2, x = 12 + 5.4 * Math.cos(a), y = 12 + 5.4 * Math.sin(a);
      d += `M${x.toFixed(2)} ${(y - 4.2).toFixed(2)}a4.2 4.2 0 1 0 .01 0z`;
    }
    return d + "M12 9.2a2.8 2.8 0 1 0 .01 0z";
  })();
  SYMBOLES.flocon = (() => {
    let d = "";
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 2 * Math.PI - Math.PI / 2;
      for (const [r, da] of [[3, -Math.PI / 6], [5.4, -0.16], [8.1, -0.28], [8.7, -0.19], [7.1, -0.11], [10.2, 0], [7.1, 0.11], [8.7, 0.19], [8.1, 0.28], [5.4, 0.16]])
        d += (d ? "L" : "M") + (12 + r * Math.cos(a + da)).toFixed(2) + " " + (12 + r * Math.sin(a + da)).toFixed(2);
    }
    return d + "zM12 10.3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4z";
  })();
  SYMBOLES.etoile_noel = (() => {
    let d = "";
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * 2 * Math.PI - Math.PI / 2;
      const r = i % 2 ? 2.9 : i % 4 ? 7 : 10.4;
      d += (d ? "L" : "M") + (12 + r * Math.cos(a)).toFixed(2) + " " + (12 + r * Math.sin(a)).toFixed(2);
    }
    return d + "z";
  })();
  const PLEIN = /* @__PURE__ */ new Set(["fleur"]);
  const ESPACES = {
    accueil: { nom: Tr("spaces.accueil.nom"), hotes: ["pcv-console", "pcv-accueil"], pages: ["accueil"] },
    // (26/10) hôtes : nos pages qui remplacent celles de Steam (la bibliothèque, les téléchargements et leur fond, le verrou
    // des fichiers Nintendo, qui prenait déjà ce fond par défaut)
    bibliotheque: { nom: Tr("spaces.bibliotheque.nom"), pages: ["bibliotheque", "telechargements", "recherche"], hotes: ["pcv-biblio-d", "pcv-telech", "pcv-telech-fond", "pcv-verrou"], symboles: ["cartouche", "disque", "manette", "etoile"] },
    fiche: { nom: Tr("spaces.fiche.nom"), pages: ["fiche", "succes"], symboles: ["play", "trophee", "etoile", "manette"] },
    parametres: { nom: Tr("spaces.parametres.nom"), pages: ["parametres", "couleurs", "manette", "clavier", "configurateur", "apropos"], hotes: ["pcv-manettes"], symboles: ["engrenage", "cle", "curseurs"] },
    boutique: { nom: Tr("spaces.boutique.nom"), pages: ["magasin", "web", "atelier"], hotes: ["pcv-eshop", "pcv-eshop-unifie", "pcv-eshop-themes"], symboles: ["sac", "piece", "etiquette", "etoile"] },
    amis: { nom: Tr("spaces.amis.nom"), pages: ["amis", "invitations"], hotes: ["pcv-amis"], symboles: ["sourire", "personnes", "coeur"] },
    spotpass: { nom: Tr("spotpass.nom"), hotes: ["pcv-spotpass-page"], symboles: ["enveloppe", "personnes", "coeur"] },
    notifs: { nom: Tr("spaces.notifs.nom"), hotes: ["pcv-notifs"], symboles: ["cloche", "alerte", "enveloppe"] },
    profil: { nom: Tr("spaces.profil.nom"), hotes: ["pcv-profil"], symboles: ["tete", "etoile", "coeur"] },
    medias: { nom: Tr("spaces.medias.nom"), pages: ["medias"], hotes: ["pcv-medias"], symboles: ["appareil", "photo", "etincelle"] },
    place: { nom: Tr("spaces.place.nom"), hotes: ["pcv-place"], symboles: ["tete", "bulle", "coeur"] },
    themes: { nom: Tr("spaces.themes.nom"), hotes: ["pcv-themes"], symboles: ["pinceau", "palette", "goutte", "etoile"] },
    badges: { nom: Tr("spaces.badges.nom"), hotes: ["pcv-badges"], symboles: ["badge", "etoile", "piece", "etincelle"] },
    // (22/10) le choix du compte et le PIN de Steam (compte.js), et notre écran de bienvenue (connexion.js) : la console qui
    // s'allume, sur les couleurs de l'accueil ; (26/10) ses symboles montent tout droit au lieu de dériver en diagonale
    connexion: { nom: Tr("spaces.connexion.nom"), hotes: ["pcv-compte", "pcv-connexion"], symboles: ["marche", "manette", "etincelle", "play"], sens: [0, -1] }
  };
  const espaceDePage = (p) => Object.keys(ESPACES).find((e) => ESPACES[e].pages?.includes(p));
  const P = (fond, motif, texture) => ({ fond: fond.split(" "), motif, texture: texture ? texture.split(" ") : null });
  const FAMILLES = {
    // Wii U : blanc nacré, symboles de verre flous ; chaque application garde une pointe de sa couleur
    wiiu: {
      nom: Tr("families.wiiu.nom"),
      style: "verre",
      verre: ["#ffffff", "#f1f5fa"],
      ombre: "0 8px 22px rgb(from var(--pcv-ombre-c) r g b / .16)",
      symboles: ["manette", "sac", "personnes", "reponse", "bulle", "etoile", "note", "disque"],
      apps: {
        bibliotheque: P("#fbfcfd #f0f3f6 #e0e6ec", "#a9b8c7"),
        fiche: P("#fbfdfe #edf4f8 #d9e7f0", "#9dbbd0"),
        parametres: P("#f8fbfe #e7f0f8 #cfdfee", "#93afc9"),
        boutique: P("#fffcf7 #fdf0e0 #f7d9b6", "#e6a76a"),
        // eShop : orange
        amis: P("#fffdf5 #fcf2da #f5dda9", "#d9a94f"),
        notifs: P("#f7fcfe #e3f4fa #c6e6f2", "#6fb8d3"),
        // liste d'amis : orangé ; notifications : bleu Wii U
        profil: P("#f9fdfa #e9f6ee #cdebd8", "#87c39c"),
        medias: P("#fafbfe #ecf0fa #d5dbf2", "#97a2d2"),
        // Mii Maker / Miiverse : vert ; album : bleu
        place: P("#fbfdff #e9f3fc #d1e5f7", "#8fb8de"),
        themes: P("#fffafc #fbe9f1 #f3cddd", "#de90b3"),
        // place : ciel ; boutique de thèmes : rose
        badges: P("#fffcf2 #fff0d8 #ffd8e4", "#eb9fb3")
        // Badge Arcade : rose et jaune
      }
    },
    // 3DS : aplats, petites textures et symboles nets qui défilent lentement (comme les thèmes du menu HOME)
    "3ds": {
      nom: Tr("families.ds3.nom"),
      style: "plat",
      verre: ["#ffffff", "#f2f3f5"],
      ombre: "0 6px 14px rgb(from var(--pcv-ombre-c) r g b / .2)",
      symboles: ["cartouche", "etoile", "note", "manette"],
      apps: {
        bibliotheque: P("#f8f9fa #eceff2", "#d3dae1", "grille #e4e8ec"),
        fiche: P("#ffffff #edf0f3", "#d5dce4", "rayures #f3f5f7"),
        parametres: P("#f6f7f8 #e8ebee", "#c6d0da", "rayures #eef1f4"),
        boutique: P("#fffaf2 #ffeedb", "#ffc28a", "rayures #fff3e5"),
        amis: P("#fff9ee #ffedd3", "#ffbd6c", "vichy #ffe5c0"),
        notifs: P("#f4fbf4 #e2f4e3", "#9fd7a5", "rayures #ecf8ed"),
        profil: P("#fffef4 #f6f5e2", "#d8d3a0", "pois #efedcf"),
        medias: P("#f6f8fb #e7ebf3", "#b8c3d9", "grille #e2e7f0"),
        place: P("#eef8ff #ddf1d6", "#a3d196", "pois #e5f4df"),
        themes: P("#fff6fa #ffe6ef", "#ff9fc4", "pois #ffe1ed"),
        badges: P("#fff9e9 #ffe5ee", "#ffafc8", "rayures #fff3cc")
      }
    }
  };
  const THEMES = [
    { id: "verre", ambiance: 1, cat: "wiiu", nom: Tr("themes.verre.nom"), sous: Tr("themes.verre.sous"), accent: "#2fb8ff", fond: P("#fcfdfe #f3f5f8 #e7eaef", "#bcc4cf") },
    { id: "wiiu-ciel", ambiance: 2, cat: "wiiu", nom: Tr("themes.ciel.nom"), sous: Tr("themes.ciel.sous"), accent: "#1fa2e6", fond: P("#f7fbff #e2effb #c8def3", "#9cc1e2"), symboles: ["tete", "bulle", "coeur", "etoile", "reponse"] },
    { id: "wiiu-miiverse", ambiance: 2, cat: "wiiu", nom: Tr("themes.miiverse.nom"), sous: Tr("themes.miiverse.sous"), accent: "#3fb53a", fond: P("#f9fdf6 #e7f5e0 #cce8bf", "#9fcf90"), symboles: ["bulle", "coeur", "tete", "etoile", "reponse"] },
    { id: "wiiu-peche", ambiance: 1, cat: "wiiu", nom: Tr("themes.peche.nom"), sous: Tr("themes.peche.sous"), accent: "#ff8a5c", fond: P("#fffaf6 #fdeadf #f5cdb8", "#e4a48a"), verre: ["#ffffff", "#fdf2ec"] },
    { id: "wiiu-deluxe", sombreSeul: true, ambiance: 3, cat: "wiiu", nom: Tr("themes.deluxe.nom"), sous: Tr("themes.deluxe.sous"), accent: "#2fb8ff", sombre: true, fond: P("#4b5363 #2e3440 #1a1e26", "#7d889b") },
    {
      id: "wiiu-neige",
      ambiance: 1,
      cat: "wiiu",
      nom: Tr("themes.neige.nom"),
      sous: Tr("themes.neige.sous"),
      accent: "#2794c4",
      mouvement: "chute",
      bord: "givre",
      fond: P("#e6f5fa #cbe8f2 #a7d5e6", "#4c91b8", "givre #ffffff"),
      symboles: ["flocon", "flocon", "flocon", "etoile", "etincelle"],
      verre: ["#ffffff", "#e9f6fa"]
    },
    { id: "3ds-blanc", ambiance: 4, cat: "3ds", nom: Tr("themes.blanc.nom"), sous: Tr("themes.blanc.sous"), accent: "#1a9fe0", fond: P("#ffffff #eceff1", "#d6dce2", "grille #e5e9ec") },
    { id: "3ds-aqua", ambiance: 4, cat: "3ds", nom: Tr("themes.aqua.nom"), sous: Tr("themes.aqua.sous"), accent: "#13a3c6", fond: P("#eefafd #d5f0f6", "#8fd2e2", "vichy #c8e9f1"), symboles: ["etoile", "coeur", "note"] },
    { id: "3ds-rouge", ambiance: 4, cat: "3ds", nom: Tr("themes.rouge.nom"), sous: Tr("themes.rouge.sous"), accent: "#e5393f", fond: P("#ffeeed #ffd3d0", "#ff9c96", "rayures #ffe3e1"), symboles: ["etoile", "manette", "note"] },
    { id: "rose", ambiance: 5, cat: "3ds", nom: Tr("themes.rose.nom"), sous: Tr("themes.rose.sous"), accent: "#ff5f95", fond: P("#ffe4ed #ffc9db", "#ffffff", "pois #fff2f6"), symboles: ["coeur", "etoile"], verre: ["#ffffff", "#fff1f6"] },
    { id: "herbe", ambiance: 5, cat: "3ds", nom: Tr("themes.herbe.nom"), sous: Tr("themes.herbe.sous"), accent: "#2fae6c", fond: P("#d8f1d4 #abddaf", "#ffffff", "pois #e9f7e5"), symboles: ["fleur", "feuille"], verre: ["#fffef8", "#f1f7e9"] },
    { id: "3ds-spectres", ambiance: 3, cat: "3ds", nom: Tr("themes.spectres.nom"), sous: Tr("themes.spectres.sous"), accent: "#7d55e8", accent2: "#33cbbb", illustration: "spectres", fond: P("#6a55c4 #4a3a9e", "#b9a8f5") },
    { id: "3ds-jardin", ambiance: 5, cat: "3ds", nom: Tr("themes.jardin.nom"), sous: Tr("themes.jardin.sous"), accent: "#2f9e4f", accent2: "#ff8fb2", illustration: "jardin", fond: P("#b6e39f #7cc56e", "#ffffff") },
    { id: "luigi", ambiance: 5, cat: "3ds", nom: Tr("themes.luigi.nom"), sous: Tr("themes.luigi.sous"), accent: "#1f7a2e", fond: P("#86d18c #62bb6b", "#ffffff", "pois #95d79a"), symboles: ["luigi"] },
    {
      id: "3ds-noel",
      repli: "#1d6b43",
      paramAllege: true,
      ambiance: 5,
      cat: "3ds",
      nom: Tr("themes.noel.nom"),
      sous: Tr("themes.noel.sous"),
      accent: "#d62d38",
      anneau: "#f6d468",
      mouvement: "guirlande",
      fond: P("#c9343b #b42830", "#fff4ea", "tricot #de5056"),
      symboles: ["sapin", "cadeau", "etoile", "sucre"],
      verre: ["#ffffff", "#fdf3f2"]
    },
    { id: "bois", ambiance: 3, cat: "couleurs", partout: true, style: "plat", nom: Tr("themes.bois.nom"), sous: Tr("themes.bois.sous"), accent: "#e48a1a", fond: P("#ddb079 #c79358", "#efd2a6", "planches #b9844c"), symboles: ["feuille", "maison"], verre: ["#fffaf0", "#f3e4c8"] },
    {
      id: "nuit",
      sombreSeul: true,
      ambiance: 3,
      cat: "couleurs",
      partout: true,
      style: "verre",
      nom: Tr("themes.nuit.nom"),
      sous: Tr("themes.nuit.sous"),
      accent: "#8a63ff",
      sombre: true,
      fond: P("#3b4560 #262d3d #161a24", "#a3aee6", "etoiles #ffffff"),
      clair: P("#efeef8 #dedff1 #c7c9e6", "#a3a8db", "etoiles #ffffff"),
      symboles: ["etoile", "lune", "etincelle"],
      verre: ["#ffffff", "#eef0f9"]
    },
    { id: "ocean", ambiance: 2, cat: "couleurs", partout: true, style: "verre", nom: Tr("themes.ocean.nom"), sous: Tr("themes.ocean.sous"), accent: "#1f9bd1", fond: P("#f2fbff #d5eef9 #b3dff2", "#79bfdf", "bulles #ffffff"), symboles: ["goutte", "rond", "etoile"], verre: ["#ffffff", "#eef7fc"] },
    { id: "citron", ambiance: 5, cat: "couleurs", partout: true, style: "plat", nom: Tr("themes.citron.nom"), sous: Tr("themes.citron.sous"), accent: "#e09d00", fond: P("#fffbe4 #fff0b5", "#ffd955", "pois #fff6cd"), symboles: ["etoile", "rond"], verre: ["#fffffb", "#fbf6e0"] },
    { id: "lavande", ambiance: 1, cat: "couleurs", partout: true, style: "verre", nom: Tr("themes.lavande.nom"), sous: Tr("themes.lavande.sous"), accent: "#9a6cf0", fond: P("#fcf9ff #eee7fc #dbcdf6", "#b39ee4"), symboles: ["fleur", "etoile", "coeur"], verre: ["#ffffff", "#f5f1fd"] },
    { id: "menthe", ambiance: 4, cat: "couleurs", partout: true, style: "plat", nom: Tr("themes.menthe.nom"), sous: Tr("themes.menthe.sous"), accent: "#1fb38a", fond: P("#ecfbf4 #d2f2e4", "#91dabb", "vichy #c9efdd"), symboles: ["feuille", "etoile", "coeur"], verre: ["#ffffff", "#eefaf4"] },
    // (12/12, l'auteur) ce ciel de nuit garde des surfaces sombres, même avec le choix Clair.
    {
      id: "nuit-noel",
      sombreSeul: true,
      repli: "sombre",
      ambiance: 3,
      cat: "couleurs",
      partout: true,
      style: "verre",
      nom: Tr("themes.nuit_noel.nom"),
      sous: Tr("themes.nuit_noel.sous"),
      accent: "#945f06",
      anneau: "#e8b948",
      sombre: true,
      mouvement: "scintille",
      fond: P("#223462 #17254a #0f1a36", "#8fb8ea", "etoiles #fff3cc"),
      clair: P("#bcc9e1 #a8b7d4 #95a7c8", "#6d84b0", "etoiles #fff4cc"),
      symboles: ["etoile_noel", "flocon", "etincelle", "etoile"],
      verre: ["#f6f8fd", "#e7edf8"]
    },
    // (12/12, l'auteur) Pain d'épices : version claire glaçage et sucre glace en Clair ; teintes inchangées en Sombre et Noir via sombrir.
    {
      id: "pain-epice",
      repli: "sombre",
      accentSombre: "#9f4e28",
      paramAllege: true,
      ambiance: 3,
      cat: "couleurs",
      partout: true,
      style: "plat",
      nom: Tr("themes.pain_epice.nom"),
      sous: Tr("themes.pain_epice.sous"),
      accent: "#c45e25",
      mouvement: "tourbillon",
      fond: P("#fdf8f0 #f6ebda", "#dc9c74", "feutrine #e3cdb5"),
      clair: P("#fffcf7 #f6ecdd", "#dfc4a4"),
      symboles: ["biscuit", "bougie", "houx", "sapin"],
      verre: ["#ffffff", "#fbf4e8"]
    },
    {
      id: "aurore-boreale",
      sombreSeul: true,
      repli: "#0e7469",
      accentSombre: "#1f9e91",
      ambiance: 3,
      cat: "couleurs",
      partout: true,
      style: "verre",
      nom: Tr("themes.aurore.nom"),
      sous: Tr("themes.aurore.sous"),
      accent: "#0e7469",
      accent2: "#8f67f0",
      anneau: "#5ce8b8",
      sombre: true,
      mouvement: "aurore",
      bord: "aurore",
      fond: P("#132b45 #0b1a30 #060e1d", "#74dbc4", "etoiles #dff6ff"),
      clair: P("#cde4eb #b8d7e3 #a1c9da", "#4d95a6", "etoiles #ffffff"),
      symboles: ["etoile_noel", "etincelle", "etoile", "flocon"],
      verre: ["#f2f9fb", "#e2f0f5"]
    },
    // (12/12, l'auteur) Forêt de sapins : sapins sous la neige de jour en Clair ; veillée nocturne inchangée en Sombre et Noir via sombrir.
    {
      id: "foret-sapins",
      repli: "#1d6b43",
      accentSombre: "#2ea065",
      anneauSombre: "#f0c85a",
      paramAllege: true,
      ambiance: 3,
      cat: "couleurs",
      partout: true,
      style: "plat",
      nom: Tr("themes.foret_sapins.nom"),
      sous: Tr("themes.foret_sapins.sous"),
      accent: "#1d6b43",
      accent2: "#d8a83c",
      mouvement: "veillee",
      bord: "sapins",
      fond: P("#ebf7f1 #cfedde", "#d0a539", "aiguilles #94c7aa"),
      clair: P("#eef7f2 #d9ebe1", "#4e805e", "aiguilles #97be9f"),
      symboles: ["sapin", "etoile_noel", "houx", "bougie"],
      verre: ["#ffffff", "#edf6f0"]
    }
  ];
  const familleDe = (t) => t.famille || (t.cat === "wiiu" ? "wiiu" : t.cat === "3ds" ? "3ds" : t.style === "plat" ? "3ds" : "wiiu");
  THEMES.forEach((t) => {
    t.famille = familleDe(t);
    t.style ||= FAMILLES[t.famille].style;
  });
  const CATS = [["wiiu", Tr("categories.wiiu")], ["3ds", Tr("categories.ds3")], ["couleurs", Tr("categories.couleurs")], ["importes", Tr("categories.importes")], ["musiques", Tr("categories.musiques")]];
  const urls = {};
  const TYPES = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", avif: "image/avif", mp3: "audio/mpeg", ogg: "audio/ogg", json: "application/json" };
  const typeDe = (c) => TYPES[c.split(".").pop().toLowerCase()] || "application/octet-stream";
  const enCharge = {};
  const urlDe = (chemin) => {
    if (!chemin) return Promise.resolve(null);
    if (urls[chemin]) return Promise.resolve(urls[chemin]);
    return enCharge[chemin] ||= Promise.resolve().then(() => window.__pcvRessource?.(chemin, typeDe(chemin))).then((x) => urls[chemin] = x || null).catch(() => null).finally(() => {
      delete enCharge[chemin];
    });
  };
  let pistes = null, mesFonds = [], importes = [], ressourcesPretes = false;
  const joli = (n) => n.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase());
  const accents = lire("pcv-fonds-accents", {});
  const secours = (f) => THEMES.find((t) => t.id === (f === "wiiu" ? "verre" : "3ds-blanc")).fond;
  const themeFond = (nom) => ({ id: "fond:" + nom, cat: "couleurs", famille: "wiiu", style: "verre", nom: joli(nom), sous: Tr("themes.fond_perso"), accent: accents[nom] || "#2fb8ff", image: "fonds/" + nom, fichier: nom, fond: secours("wiiu") });
  const couleurSure = (c, d) => typeof c === "string" && /^#[0-9a-f]{3,8}$/i.test(c) ? c : d;
  const fichierTz = (f) => typeof f === "string" && /^themezer\/[\w-]+\.(png|jpe?g|webp)$/i.test(f) ? "themes/" + f : void 0;
  const ICONES_THEME = ["parametres", "album", "boutique", "manette", "alimentation", "notifications", "dossier", "dossier-ouvert"];
  const fichierIc = (f) => typeof f === "string" && /^(themezer\/)?[\w-]+\.(png|jpe?g|webp)$/i.test(f) ? "themes/" + f : void 0;
  const iconesDe = (o) => Object.fromEntries(ICONES_THEME.filter((a) => fichierIc(o?.[a])).map((a) => [a, fichierIc(o[a])]));
  const CONSOLES = { wiiu: Tr("families.wiiu.nom"), "3ds": Tr("families.ds3.nom"), switch: Tr("families.switch.nom") };
  const consoleImportee = (j) => {
    const c = j.source === "Themezer" ? j.origine : j.famille;
    return Object.hasOwn(CONSOLES, c) ? CONSOLES[c] : "";
  };
  const consoleNom = (t) => t.console ?? FAMILLES[t.famille].nom;
  const themeImporte = (id, j = {}) => {
    const f = j.famille === "wiiu" ? "wiiu" : "3ds", tz = j.source === "Themezer";
    const auto = !couleurSure(j.accent);
    return {
      id: "importe:" + id,
      cat: "importes",
      famille: f,
      console: consoleImportee(j),
      style: FAMILLES[f].style,
      nom: j.nom || joli(id),
      sous: j.sous || Tr("themes.importe_sous"),
      accent: /^hsl\(\d{1,3} 72% 50%\)$/.test(accents["importe:" + id]) ? accents["importe:" + id] : couleurSure(j.accent, "#ff5f95"),
      // (la teinte tirée de l'image, une fois calculée, prime : curseur terne ou étranger) accentAuto: auto, accent2: couleurSure(j.accent2),
      // Themezer : fond « télé » (motif répété s'il l'est sur la Wii U) et fond « manette » (GamePad) gardés séparés, plaque
      // de verre sous la grille de l'accueil, icônes des applis (Switch)
      ...tz ? { tele: fichierTz(j.tele), teleMotif: !!j.teleMotif, manette: fichierTz(j.manette), plaque: true, sons: j.origine === "switch" ? "switch" : void 0 } : {},
      icones: iconesDe(j.icones),
      haut: j.haut && "themes/" + j.haut,
      bas: j.bas && "themes/" + j.bas,
      image: j.image && "themes/" + j.image,
      couleur: couleurSure(j.couleur),
      musiques: j.musique ? { accueil: "themes/" + j.musique } : {},
      // (12/11) « cadrage » : [x, y] en % (0 à 100), le point de l'image à garder quand elle est recadrée ; sinon calculé
      cadrage: Array.isArray(j.cadrage) && j.cadrage.length === 2 && j.cadrage.every((v) => typeof v === "number" && v >= 0 && v <= 100) ? j.cadrage.map(Math.round) : void 0,
      verre: Array.isArray(j.verre) && j.verre.length === 2 && j.verre.every((c) => couleurSure(c)) ? j.verre : void 0,
      fond: secours(f)
    };
  };
  const lireImportes = async (noms) => {
    const groupes = {};
    for (const n of noms) {
      const m = n.match(/^(.+?)(?:-(haut|bas|apercu|dossier|dossier-ouvert))?\.([a-z0-9]+)$/i);
      if (m) (groupes[m[1]] ||= {})[(m[2] ? "-" + m[2] : "") + "." + m[3].toLowerCase()] = n;
    }
    const res = [];
    for (const [id, g] of Object.entries(groupes)) {
      let j = null;
      if (g[".json"]) try {
        const u = await urlDe("themes/" + g[".json"]);
        if (u) j = JSON.parse(await (await fetch(u, { cache: "no-store" })).text());
      } catch (e) {
        j = null;
      }
      if (!j) {
        const im = (k) => ["png", "jpg", "jpeg", "webp"].map((x) => g[k + "." + x]).find(Boolean);
        j = { haut: im("-haut"), bas: im("-bas"), image: im(""), musique: g[".ogg"] || g[".mp3"] };
        if (!j.haut && !j.bas && !j.image && !j.musique) continue;
      }
      res.push(themeImporte(id, j));
    }
    return res;
  };
  const listes = window.__pcvThemesListes ||= { p: null };
  const charger = (forcer) => {
    if (!listes.p || forcer) listes.p = Promise.all(["fonds", "themes", "sons"].map((d) => Promise.resolve(window.__pcvListe?.(d)).then((x) => x || []).catch(() => []))).then(async ([f, th, s]) => ({ fonds: f, themes: await lireImportes(th), sons: s }));
    return listes.p.then((l) => {
      if (!l.sons.length) {
        if (listes.p) listes.p = null;
        if (!listes.relance && (listes.essais = (listes.essais || 0) + 1) <= 8)
          listes.relance = setTimeout(() => {
            listes.relance = 0;
            if (!fini) charger().then(() => musique());
          }, 1500 * listes.essais);
      } else listes.essais = 0;
      pistes = l.sons.length ? l.sons : null;
      mesFonds = l.fonds.filter((n) => /\.(jpe?g|png|webp|gif|avif)$/i.test(n)).map(themeFond);
      importes = l.themes;
      ressourcesPretes = true;
      const voulu = lire("pcv-theme", "verre");
      if (courant && !essai && courant.id !== voulu && tous().some((t) => t.id === voulu)) appliquer(voulu);
      if (l.sons.length && !fini) premierTirage();
      return l;
    });
  };
  const svgURI = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  const alea = (g) => () => (g = Math.imul(g, 1664525) + 1013904223 >>> 0) / 4294967296;
  const graine = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const TEXTURES = {
    // tuile de 240 : chaque période divise 240, la tuile se raccorde sans couture (étoiles et bulles : tirées au hasard, toute taille)
    pois: (c) => {
      let s = "";
      for (let y = 0; y < 240; y += 60) for (let x = 0; x < 240; x += 60) s += `<circle cx="${x + 15}" cy="${y + 15}" r="5.5"/><circle cx="${x + 45}" cy="${y + 45}" r="5.5"/>`;
      return `<g fill="${c}">${s}</g>`;
    },
    vichy: (c) => {
      let s = "";
      for (let k = 0; k < 240; k += 48) s += `<rect x="0" y="${k}" width="240" height="24"/><rect x="${k}" y="0" width="24" height="240"/>`;
      return `<g fill="${c}" fill-opacity=".5">${s}</g>`;
    },
    rayures: (c) => {
      let s = "";
      for (let k = -240; k < 480; k += 40) s += `M${k} 0h20l-240 240h-20z`;
      return `<path fill="${c}" d="${s}"/>`;
    },
    grille: (c) => {
      let s = "";
      for (let k = 20; k < 240; k += 40) s += `M${k} 0v240M0 ${k}h240`;
      return `<path stroke="${c}" stroke-width="2" fill="none" d="${s}"/>`;
    },
    planches: (c) => {
      let s = "";
      for (let k = 0; k < 240; k += 60) s += `<rect x="${k}" width="60" height="240" fill="${c}" fill-opacity="${k % 120 ? 0.28 : 0}"/><rect x="${k + 57}" width="3" height="240" fill="#7a4c22" fill-opacity=".22"/><path d="M${k + 18} 0c4 60-4 120 2 240M${k + 38} 0c-5 80 5 150-1 240" stroke="#7a4c22" stroke-opacity=".08" stroke-width="2" fill="none"/>`;
      return s;
    },
    etoiles: (c, r, l = 240, h = 240) => {
      let s = "";
      for (let i = 0; i < l * h / 2600; i++) s += `<circle cx="${(r() * l).toFixed(1)}" cy="${(r() * h).toFixed(1)}" r="${(0.7 + r() * 1.3).toFixed(1)}" fill-opacity="${(0.35 + r() * 0.55).toFixed(2)}"/>`;
      return `<g fill="${c}">${s}</g>`;
    },
    bulles: (c, r, l = 240, h = 240) => {
      let s = "";
      for (let i = 0; i < l * h / 9e3; i++) {
        const x = 20 + r() * (l - 40), y = 20 + r() * (h - 40), rr = 5 + r() * 10;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}"/>`;
      }
      return `<g fill="${c}" fill-opacity=".18" stroke="${c}" stroke-opacity=".6" stroke-width="1.2">${s}</g>`;
    },
    givre: (c, r, l = 240, h = 240) => {
      let p = "", s = "";
      for (let i = 0; i < l * h / 3200; i++) {
        const x = r() * l, y = r() * h, rad = 3.5 + r() * 7.5;
        for (let k = 0; k < 3; k++) {
          const a = k * Math.PI / 3 + r() * 0.15, dx = rad * Math.cos(a), dy = rad * Math.sin(a);
          p += `M${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`;
        }
      }
      for (let i = 0; i < l * h / 2200; i++) s += `<circle cx="${(r() * l).toFixed(1)}" cy="${(r() * h).toFixed(1)}" r="${(0.7 + r() * 1.2).toFixed(1)}" fill-opacity="${(0.22 + r() * 0.32).toFixed(2)}"/>`;
      return `<path stroke="${c}" stroke-opacity=".36" stroke-width="1" stroke-linecap="round" fill="none" d="${p}"/><g fill="${c}">${s}</g>`;
    },
    tricot: (c, _, l = 240, h = 240) => {
      let a = "", b = "";
      for (let y = 0; y < h; y += 20) for (let x = 0; x < l; x += 16) {
        a += `M${x + 2} ${y + 3}Q${x + 5} ${y + 11} ${x + 7.4} ${y + 16}`;
        b += `M${x + 14} ${y + 3}Q${x + 11} ${y + 11} ${x + 8.6} ${y + 16}`;
      }
      return `<g fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"><path stroke-opacity=".34" d="${a}"/><path stroke-opacity=".22" d="${b}"/></g>`;
    },
    feutrine: (c, r, l = 240, h = 240) => {
      let p = "", s = "";
      for (let i = 0; i < l * h / 950; i++) {
        const x = r() * l, y = r() * h, a = r() * Math.PI, len = 3 + r() * 6.5;
        p += `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len).toFixed(1)}`;
      }
      for (let i = 0; i < l * h / 1600; i++) s += `<circle cx="${(r() * l).toFixed(1)}" cy="${(r() * h).toFixed(1)}" r="${(0.6 + r() * 0.9).toFixed(1)}" fill-opacity="${(0.15 + r() * 0.18).toFixed(2)}"/>`;
      return `<path stroke="${c}" stroke-opacity=".34" stroke-width="1" stroke-linecap="round" fill="none" d="${p}"/><g fill="${c}">${s}</g>`;
    },
    aiguilles: (c, r, l = 240, h = 240) => {
      let s = "";
      for (let y = 0; y < h; y += 60) for (let x = 0; x < l; x += 60) {
        const cx = x + 30 + (y / 60 % 2 ? 7 : -7) + (r() - 0.5) * 10, cy = y + 30 + (r() - 0.5) * 10;
        const a = -0.65 + (r() - 0.5) * 0.6, ca = Math.cos(a), sa = Math.sin(a), dx = ca * 11, dy = sa * 11;
        s += `M${(cx - dx).toFixed(1)} ${(cy - dy).toFixed(1)}L${(cx + dx).toFixed(1)} ${(cy + dy).toFixed(1)}`;
        for (let k = -1; k <= 1; k++) {
          const px = cx + ca * k * 5.2, py = cy + sa * k * 5.2;
          for (const sg of [-1, 1]) {
            const b = a + sg * 0.58;
            s += `M${px.toFixed(1)} ${py.toFixed(1)}l${(Math.cos(b) * 7.2).toFixed(1)} ${(Math.sin(b) * 7.2).toFixed(1)}`;
          }
        }
      }
      return `<path stroke="${c}" stroke-opacity=".22" stroke-width="1.15" stroke-linecap="round" fill="none" d="${s}"/>`;
    }
  };
  const PARAM_ALLEGE = { cote: 440, op: 0.26, zoneHaut: [108, 168], places: [[52, 64], [268, 178], [132, 318]] };
  const tuile = (style2, pal, symboles, g, sombre, allege) => {
    const r = alea(g), sy = symboles.length ? symboles : ["etoile"];
    const sym = (n2, x, y, s2, rot) => `<path fill-rule="${PLEIN.has(n2) ? "nonzero" : "evenodd"}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)} ${12 * s2} ${12 * s2}) scale(${s2.toFixed(2)})" d="${SYMBOLES[n2] || SYMBOLES.etoile}"/>`;
    const enSvg = (l, h, corps) => corps && `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${h}" viewBox="0 0 ${l} ${h}">${corps}</svg>`;
    if (style2 === "plat") {
      const tex2 = pal.texture && TEXTURES[pal.texture[0]] ? TEXTURES[pal.texture[0]](pal.texture[1], r) : "";
      if (allege) {
        const { cote, op, zoneHaut } = PARAM_ALLEGE;
        const places2 = PARAM_ALLEGE.places.map(([x, y], i) => ({ n: sy[i % sy.length], x: x + r() * 20, y: y + r() * 16, s: 1.3 + r() * 0.25, rot: -16 + r() * 32 }));
        const s3 = places2.map((p) => sym(p.n, p.x, p.y, p.s, p.rot)).join("");
        return { l: cote, h: cote, texL: 240, texH: 240, op, zoneHaut, places: places2, svg: enSvg(cote, cote, `<g fill="${pal.motif}" fill-opacity="${op}">${s3}</g>`), texture: enSvg(240, 240, tex2) };
      }
      const places = [[22, 20], [134, 64], [40, 138], [150, 166]].map(([x, y], i) => ({ n: sy[i % sy.length], x: x + r() * 14, y: y + r() * 10, s: 1.75 + r() * 0.45, rot: -18 + r() * 36 }));
      const s2 = places.map((p) => sym(p.n, p.x, p.y, p.s, p.rot)).join("");
      return { l: 240, h: 240, places, svg: enSvg(240, 240, `${tex2}<g fill="${pal.motif}" fill-opacity=".62">${s2}</g>`), texture: enSvg(240, 240, tex2) };
    }
    const tex = pal.texture && TEXTURES[pal.texture[0]] ? TEXTURES[pal.texture[0]](pal.texture[1], r, 640, 480) : "";
    const vides = /* @__PURE__ */ new Set([Math.floor(r() * 12), Math.floor(r() * 12), Math.floor(r() * 12)]);
    let s = "", n = g % sy.length;
    for (let c = 0; c < 12; c++) if (!vides.has(c)) {
      const t = 2 + r() * 1.4;
      s += sym(sy[n++ % sy.length], c % 4 * 160 + 8 + r() * (150 - 24 * t), Math.floor(c / 4) * 160 + 8 + r() * (150 - 24 * t), t, -28 + r() * 56);
    }
    const b = [0, 1, 2, 3, 4].map(() => `<circle cx="${(20 + r() * 600).toFixed(0)}" cy="${(20 + r() * 440).toFixed(0)}" r="${(6 + r() * 10).toFixed(0)}"/>`).join("");
    return { l: 640, h: 480, texture: enSvg(640, 480, tex), svg: enSvg(640, 480, `<defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.3"/></filter></defs>${tex}<g filter="url(#f)" opacity="${sombre ? 0.4 : 0.7}" fill="${pal.verre || "#fff"}" fill-opacity=".62" stroke="${pal.motif}" stroke-opacity=".75" stroke-width=".55">${s}${b}</g>`) };
  };
  const apparenceSombre = () => {
    const a = document.documentElement.dataset.pcvApparence;
    return a === "gris" || a === "noir" ? a : null;
  };
  const enHsl = (c) => {
    const q = /^hsl\(([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\)$/.exec(String(c).trim());
    if (q) return [+q[1], q[2] / 100, q[3] / 100];
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c).trim());
    if (!m) return null;
    const h = m[1].length === 3 ? [...m[1]].map((x) => x + x).join("") : m[1], [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
    const M = Math.max(r, g, b), n = Math.min(r, g, b), l = (M + n) / 2, d = M - n;
    let hu = 0;
    if (d) hu = M === r ? (g - b) / d % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(hu * 60 + 360) % 360, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l];
  };
  const estFaible = (c) => {
    const x = enHsl(c);
    if (!x) return true;
    const [, s, l] = x;
    return l < 0.18 || s < 0.15;
  };
  const teinte = (c, l, smax) => {
    const x = enHsl(c);
    if (!x) return c;
    const s = Math.min(smax, x[1] < 0.08 ? x[1] : x[1] * 0.85 + 0.06);
    return `hsl(${x[0].toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(1)}%)`;
  };
  const PALETTE_SOMBRE = { gris: { fond: [0.2, 0.15, 0.105], motif: 0.42, texture: 0.27, verre: 0.3, smax: 0.5 }, noir: { fond: [0, 0, 0], motif: 0.24, texture: 0.1, verre: 0.14, smax: 0.55 } };
  const CONTRASTE_ACCENT = 3.6;
  const accentSombre = (c) => {
    const x = enHsl(c);
    if (!x) return c;
    const s = x[1] * 0.85;
    const lum = (l2) => {
      const k = s * Math.min(l2, 1 - l2), f = (n) => {
        const m = (n + x[0] / 30) % 12, v = l2 - k * Math.max(-1, Math.min(m - 3, 9 - m, 1));
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(0) + 0.7152 * f(8) + 0.0722 * f(4);
    };
    let l = Math.min(x[2], 0.5);
    while (l > 0.25 && 1.05 / (lum(l) + 0.05) < CONTRASTE_ACCENT) l -= 0.01;
    return `hsl(${x[0].toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(0)}%)`;
  };
  const sombrir = (pal, a) => {
    const k = PALETTE_SOMBRE[a];
    return {
      fond: pal.fond.map((c, i) => a === "noir" ? "#000" : teinte(c, k.fond[Math.min(i, 2)], k.smax)),
      motif: teinte(pal.motif, k.motif, k.smax),
      texture: pal.texture ? [pal.texture[0], teinte(pal.texture[1], k.texture, k.smax)] : null,
      verre: teinte(pal.motif, k.verre, k.smax),
      sombre: true
    };
  };
  const VOILE = { gris: { net: 0.3, doux: 0.55 }, noir: { net: 0.5, doux: 0.75 } };
  const voileImage = (t, a, net) => {
    const c = teinte(t.accent || "#2fb8ff", a === "noir" ? 0.03 : 0.09, 0.45).replace(")", ` / ${VOILE[a][net ? "net" : "doux"]})`);
    return `linear-gradient(${c}, ${c})`;
  };
  const FENETRE = { secondaire: 0.8, faible: 0.65, contraste: 4.5, sombre: 0.2, verre: [[0.62, 0.48], [0.12, 0.07]], carte: [0.8, 0.14], creux: 0.08 };
  const rgbDe = (c, repli = 1) => {
    const x = enHsl(c) || [0, 0, repli], [h, s, l] = x, k = s * Math.min(l, 1 - l);
    return [0, 8, 4].map((n) => {
      const m = (n + h / 30) % 12;
      return 255 * (l - k * Math.max(-1, Math.min(m - 3, 9 - m, 1)));
    });
  };
  const lumRgb = (c) => {
    const [r, g, b] = c.map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ecart = (a, b) => {
    const [x, y] = [lumRgb(a), lumRgb(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const vers = (a, b, p) => a.map((v, i) => v + (b[i] - v) * p);
  const hex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const fenetreDe = (f0, f1, encreClaire) => {
    let a = rgbDe(f0), b = rgbDe(f1);
    const sombre = lumRgb(b) < FENETRE.sombre, blanc = [255, 255, 255], encre = sombre ? blanc : rgbDe(encreClaire, 0);
    const surfaces = () => {
      const [v0, v1] = FENETRE.verre[+sombre];
      return { v: [vers(a, blanc, v0), vers(b, blanc, v1)], carte: vers(b, blanc, FENETRE.carte[+sombre]), creux: vers(b, encre, FENETRE.creux) };
    };
    const pire = () => {
      const s2 = surfaces(), t2 = vers(b, encre, FENETRE.secondaire);
      return Math.min(...[a, b, ...s2.v, s2.carte, s2.creux].map((f) => ecart(t2, f)));
    };
    for (let i = 0; i < 20 && pire() < FENETRE.contraste; i++) {
      a = vers(a, sombre ? [0, 0, 0] : blanc, 0.1);
      b = vers(b, sombre ? [0, 0, 0] : blanc, 0.1);
    }
    const s = surfaces();
    return {
      fond: `linear-gradient(180deg, ${hex(a)}, ${hex(b)})`,
      texte: hex(encre),
      texte2: hex(vers(b, encre, FENETRE.secondaire)),
      texte3: hex(vers(b, encre, FENETRE.faible)),
      verre: `linear-gradient(180deg, ${hex(s.v[0])}, ${hex(s.v[1])})`,
      carte: hex(s.carte),
      creux: hex(s.creux)
    };
  };
  const fenetrePalette = (p) => fenetreDe(p.fond[0], p.fond[1] || p.fond[0], getComputedStyle(document.documentElement).getPropertyValue("--pcv-texte").trim());
  const fenetreCouleur = (c) => {
    const a = apparenceSombre(), im = { fond: [teinte(c, 0.95, 0.45), teinte(c, 0.89, 0.45)] };
    return fenetrePalette(a ? sombrir(im, a) : im);
  };
  const fenetreDuTheme = (t) => aImage(t) ? fenetreCouleur(t.accent) : fenetrePalette(paletteDe(t, "accueil"));
  window.__pcvFenetreAppli = (el) => {
    const c = el.classList.contains("pcv-appli") && getComputedStyle(el).getPropertyValue("--pcv-appli-couleur").trim();
    [...el.style].filter((v) => v.startsWith("--pcv-fenetre-")).forEach((v) => el.style.removeProperty(v));
    if (c) for (const [k, v] of Object.entries(fenetreCouleur(c))) el.style.setProperty(`--pcv-fenetre-${k}`, v);
  };
  const paletteNeutre = () => {
    const s = getComputedStyle(document.documentElement);
    return { fond: s.getPropertyValue("--pcv-fond-base").split(",").map((c) => c.trim()), motif: s.getPropertyValue("--pcv-texte2").trim(), texture: null };
  };
  const paletteDe = (t, e) => {
    const p = paletteClaire(t, e), a = apparenceSombre();
    return a ? sombrir(e === "connexion" ? paletteNeutre() : aImage(t) && e !== "accueil" ? { ...p, fond: t.fond.fond } : p, a) : p;
  };
  const commeAccueil = (t, e) => e === "accueil" || e === "connexion" && !aImage(t);
  const paletteClaire = (t, e) => commeAccueil(t, e) ? t.fond : aImage(t) ? { fond: t.fond.fond.map((c) => `color-mix(in srgb, ${c} 28%, #fff)`), motif: t.accent2 || t.accent, texture: null } : t.partout ? t.clair || t.fond : FAMILLES[t.famille].apps[e] || FAMILLES[t.famille].apps.bibliotheque;
  const styleDe = (t, e) => e !== "accueil" && aImage(t) ? "verre" : e === "accueil" || t.partout ? t.style : FAMILLES[t.famille].style;
  const symbolesDe = (t, e) => e === "accueil" ? t.symboles || FAMILLES[t.famille].symboles : ESPACES[e].symboles;
  const sombreDe = (t, e) => !!apparenceSombre() || !!t.sombre && (commeAccueil(t, e) || !t.clair && t.partout);
  const aImage = (t) => !!(t.image || t.haut || t.bas || t.tele || t.manette || t.illustration);
  const contenuDe = (t) => t.cat === "importes" ? { accueil: aImage(t), place: !!t.tele, musique: !!t.musiques?.accueil } : void 0;
  const fichiersImage = (t) => [t.image, t.haut, t.bas, t.tele, t.manette, ...Object.values(t.icones || {})].filter(Boolean);
  const img = (c) => c && (!anime() && fixes[c] || urls[c]) || null;
  const sourceAccueil = (t) => t.illustration ? illustration(t) : nets[t.id] || img(t.haut) || img(t.image) || img(t.tele) || img(t.manette) || img(t.bas);
  const sourceDouce = (t) => t.illustration ? illustration(t) : img(t.bas) || img(t.manette) || img(t.haut) || img(t.image) || img(t.tele);
  const plaqueDe = (t) => !t.plaque ? null : img(t.manette) ? `linear-gradient(rgba(255,255,255,.12), rgba(255,255,255,.12)), url("${img(t.manette)}") center / cover no-repeat` : typeof doux[t.id] === "string" ? "transparent" : null;
  const FONDS_3DS = { "3ds-blanc": "A", herbe: "B", "3ds-rouge": "C", rose: "D", "3ds-aqua": "E", luigi: "pois" };
  const LUIGI_GRANDS_POIS = false;
  const fond3ds = (t, u) => {
    const v = FONDS_3DS[t.id];
    if (!v || aImage(t)) return null;
    const pal = paletteDe(t, "accueil"), sa = apparenceSombre(), sol = sa ? pal.fond[1] : "#fff";
    const mix = (p) => `color-mix(in srgb, ${t.accent} ${p}%, ${sol})`, carre = (n) => `0 0 / ${u(n)} ${u(n)}`;
    if (v === "pois") {
      const cote = LUIGI_GRANDS_POIS ? 480 : 240;
      return {
        couches: [`linear-gradient(180deg, ${pal.fond[0]}, ${pal.fond[1]})`],
        couleur: pal.fond[1],
        pas: [cote, -cote],
        duree: cote / 4,
        motif: [`${svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">${TEXTURES.pois(pal.texture[1])}</svg>`)} ${carre(cote)}`]
      };
    }
    if (v === "A") {
      const g = sa ? "rgb(255 255 255 / .05)" : "#e8ecef", w = `max(1px, ${u(1.2)})`;
      return { couches: [`linear-gradient(90deg, ${g} ${w}, transparent ${w}) ${carre(32)}`, `linear-gradient(${g} ${w}, transparent ${w}) ${carre(32)}`], couleur: sa ? sol : "#fbfcfc" };
    }
    if (v === "B") return {
      couches: [],
      couleur: mix(sa ? 16 : 13),
      pas: [80, 0],
      duree: 12,
      motif: [`linear-gradient(-45deg, ${mix(sa ? 23 : 20)} 25%, transparent 25% 50%, ${mix(sa ? 23 : 20)} 50% 75%, transparent 75%) ${carre(80)}`]
    };
    if (v === "C") {
      const sy = symbolesDe(t, "accueil"), s = 1.5;
      const corps = [[40, 34, -12], [156, 150, 10]].map(([x, y, r], i) => `<path transform="translate(${x} ${y}) rotate(${r} ${12 * s} ${12 * s}) scale(${s})" d="${SYMBOLES[sy[i % sy.length]] || SYMBOLES.etoile}"/>`).join("");
      const svg = (c) => svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">${c}</svg>`);
      const tex = pal.texture && TEXTURES[pal.texture[0]] ? [`${svg(TEXTURES[pal.texture[0]](pal.texture[1], alea(1)))} ${carre(240)}`] : [];
      return {
        couches: [...tex, `linear-gradient(180deg, ${pal.fond[0]}, ${pal.fond[1]})`],
        couleur: pal.fond[1],
        pas: [240, -240],
        duree: 34,
        motif: [`${svg(`<g fill="${pal.motif}" fill-opacity="${sa ? 0.32 : 0.4}" fill-rule="evenodd">${corps}</g>`)} ${carre(240)}`]
      };
    }
    if (v === "D") {
      const w = sa ? sol : "#fdfdfd";
      return { couches: [`linear-gradient(180deg, transparent 0%, ${w} 62%)`, `conic-gradient(${mix(22)} 25%, ${mix(sa ? 14 : 12)} 0 50%, ${mix(22)} 0 75%, ${mix(sa ? 14 : 12)} 0) ${carre(96)}`], couleur: w };
    }
    if (v === "E") return {
      couches: [],
      couleur: mix(sa ? 12 : 10),
      pas: [200, 0],
      duree: 40,
      motif: [
        `linear-gradient(180deg, ${sa ? "rgb(255 255 255 / .04)" : "rgb(255 255 255 / .6)"}, transparent 70%)`,
        `conic-gradient(from 45deg, transparent 25%, ${mix(sa ? 17 : 16)} 0 50%, transparent 0 75%, ${mix(sa ? 17 : 16)} 0) ${carre(200)}`
      ]
    };
    return null;
  };
  const BORDS = { givre: { clair: "rgba(255,255,255,.66) 84%, rgba(196,232,246,.86) 100%", gris: "rgba(170,224,242,.14) 86%, rgba(190,236,250,.26) 100%", noir: "rgba(155,215,235,.08) 88%, rgba(175,228,245,.15) 100%" } };
  const sapin = (x, b, h, w) => {
    const t = b - h, m1 = t + h * 0.28, m2 = t + h * 0.54, m3 = t + h * 0.78;
    return `M${x} ${t.toFixed(1)}L${(x + w * 0.22).toFixed(1)} ${m1.toFixed(1)}h${(-w * 0.07).toFixed(1)}L${(x + w * 0.36).toFixed(1)} ${m2.toFixed(1)}h${(-w * 0.1).toFixed(1)}L${(x + w * 0.5).toFixed(1)} ${m3.toFixed(1)}h${(-w * 0.12).toFixed(1)}L${(x + w * 0.62).toFixed(1)} ${b}H${(x - w * 0.62).toFixed(1)}L${(x - w * 0.38).toFixed(1)} ${m3.toFixed(1)}h${(-w * 0.12).toFixed(1)}L${(x - w * 0.26).toFixed(1)} ${m2.toFixed(1)}h${(-w * 0.1).toFixed(1)}L${(x - w * 0.15).toFixed(1)} ${m1.toFixed(1)}h${(-w * 0.07).toFixed(1)}Z`;
  };
  const sapinNeige = (x, b, h, w, complet) => {
    const t = b - h, m1 = t + h * 0.28, m2 = t + h * 0.54, m3 = t + h * 0.78;
    const cime = `M${x} ${t.toFixed(1)}L${(x + w * 0.175).toFixed(1)} ${(t + h * 0.22).toFixed(1)}Q${(x + w * 0.085).toFixed(1)} ${(t + h * 0.26).toFixed(1)} ${x} ${(t + h * 0.21).toFixed(1)}Q${(x - w * 0.085).toFixed(1)} ${(t + h * 0.26).toFixed(1)} ${(x - w * 0.175).toFixed(1)} ${(t + h * 0.22).toFixed(1)}Z`;
    if (!complet) return cime;
    const ep = (y0, y1, r0, r1) => [-1, 1].map((s) => `M${(x + s * w * r0).toFixed(1)} ${y0.toFixed(1)}L${(x + s * w * r1).toFixed(1)} ${(y1 - h * 0.01).toFixed(1)}Q${(x + s * w * (r0 + (r1 - r0) * 0.48)).toFixed(1)} ${(y1 - h * 0.02).toFixed(1)} ${(x + s * w * r0).toFixed(1)} ${(y0 + h * 0.055).toFixed(1)}Z`).join("");
    return cime + ep(m1, m2, 0.15, 0.34) + ep(m2, m3, 0.26, 0.48);
  };
  const ARBRES_AURORE = {
    fond: [[30, 62, 42], [96, 78, 48], [164, 54, 38], [234, 46, 34], [308, 40, 30], [386, 48, 36], [462, 66, 44], [534, 74, 46], [602, 58, 40]],
    devant: [[0, 96, 56], [64, 88, 52], [130, 72, 46], [198, 56, 38], [272, 46, 34], [348, 52, 36], [422, 68, 44], [496, 86, 52], [568, 98, 56], [640, 96, 56]]
  };
  const ARBRES_FORET = {
    fond: [[65, 255, 136], [220, 212, 118], [395, 162, 98], [565, 136, 88], [720, 144, 92], [890, 174, 104], [1065, 222, 122], [1215, 262, 138]],
    devant: [[18, 282, 148], [148, 236, 128], [308, 184, 108], [478, 144, 92], [642, 130, 86], [808, 152, 96], [978, 194, 112], [1138, 244, 132], [1266, 278, 146]]
  };
  const LUEURS_FORET = (() => {
    const pts = [
      [0, 0, 0.64, -0.12],
      [0, 0, 0.34, 0.28],
      [0, 1, 0.56, -0.22],
      [0, 2, 0.48, 0.18],
      [0, 3, 0.44, -0.14],
      [0, 4, 0.5, 0.16],
      [0, 5, 0.56, -0.18],
      [0, 6, 0.62, 0.14],
      [0, 6, 0.32, -0.24],
      [0, 7, 0.58, -0.16],
      [1, 0, 0.48, 0.22],
      [1, 1, 0.64, -0.18],
      [1, 1, 0.3, 0.26],
      [1, 2, 0.54, -0.22],
      [1, 2, 0.26, 0.2],
      [1, 3, 0.46, 0.16],
      [1, 4, 0.42, -0.16],
      [1, 5, 0.5, 0.2],
      [1, 6, 0.58, -0.18],
      [1, 6, 0.28, 0.24],
      [1, 7, 0.62, 0.16],
      [1, 8, 0.5, -0.22]
    ];
    return pts.map(([couche, idx, uH, uX], i) => {
      const [tx, th, tw] = (couche ? ARBRES_FORET.devant : ARBRES_FORET.fond)[idx];
      const hw = (1 - uH) * 0.42 * tw;
      return { x: +(tx + uX * hw).toFixed(1), dy: +(th * uH).toFixed(1), c: i % 3 };
    });
  })();
  const LUEURS_COULEURS = ["#ffe58f", "#ffbe55", "#fff4d4"];
  const horizons = /* @__PURE__ */ new Map();
  const horizonURI = (nom, sa, allume) => {
    const cle = `${nom}|${sa || "clair"}|${allume ? 1 : 0}`;
    if (!horizons.has(cle)) {
      const a = sa || "clair";
      if (nom === "aurore") {
        const pal = { clair: ["#0c1d33", "#050c18"], gris: ["#0b1320", "#050911"], noir: ["#070d16", "#02050a"] }[a];
        const f = ARBRES_AURORE.fond.map(([x, h, w]) => sapin(x, 126, h, w)).join("");
        const d = ARBRES_AURORE.devant.map(([x, h, w]) => sapin(x, 126, h, w)).join("");
        horizons.set(cle, svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="126" viewBox="0 0 640 126"><path fill="${pal[0]}" d="M0 112Q160 104 320 112T640 112V126H0Z${f}"/><path fill="${pal[1]}" d="M0 118Q160 113 320 119T640 118V126H0Z${d}"/></svg>`));
      } else {
        const f = ARBRES_FORET.fond.map(([x, h, w]) => sapin(x, 300, h, w)).join("");
        const d = ARBRES_FORET.devant.map(([x, h, w]) => sapin(x, 300, h, w)).join("");
        if (a === "clair") {
          const nf = ARBRES_FORET.fond.map(([x, h, w]) => sapinNeige(x, 300, h, w, false)).join("");
          const nd = ARBRES_FORET.devant.map(([x, h, w]) => sapinNeige(x, 300, h, w, true)).join("");
          horizons.set(cle, svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="300" viewBox="0 0 1280 300" preserveAspectRatio="none"><path fill="#a3ccb5" d="M0 280Q320 268 640 282T1280 278V300H0Z${f}"/><path fill="#f3faf6" fill-opacity=".68" d="${nf}"/><path fill="#5d9976" d="M0 288Q320 282 640 290T1280 286V300H0Z${d}"/><path fill="#fafdfb" fill-opacity=".94" d="${nd}"/><path fill="#f4faf7" d="M0 286Q320 275 640 288T1280 282V300H0Z"/></svg>`));
        } else {
          const pal = { gris: ["#10241b", "#081610"], noir: ["#06110c", "#020805"] }[a];
          const pts = allume ? LUEURS_FORET.filter((_, i) => i % 3 !== 2).map((p) => {
            const col = LUEURS_COULEURS[p.c], cy = (300 - p.dy).toFixed(1), op = a === "noir" ? 0.68 : 0.9;
            return `<circle cx="${p.x}" cy="${cy}" r="11" fill="${col}" fill-opacity="${(op * 0.26).toFixed(2)}"/><circle cx="${p.x}" cy="${cy}" r="3.4" fill="${col}" fill-opacity="${op}"/>`;
          }).join("") : "";
          horizons.set(cle, svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="300" viewBox="0 0 1280 300" preserveAspectRatio="none"><path fill="${pal[0]}" d="M0 280Q320 268 640 282T1280 278V300H0Z${f}"/><path fill="${pal[1]}" d="M0 288Q320 282 640 290T1280 286V300H0Z${d}"/>${pts}</svg>`));
        }
      }
    }
    return horizons.get(cle);
  };
  const bordDe = (t, e, sa, fx, k) => {
    if (!commeAccueil(t, e) || !t.bord) return { base: "", avant: "", apres: "" };
    if (BORDS[t.bord]) {
      const g = `radial-gradient(ellipse 82% 78% at 50% 50%, transparent 56%, ${BORDS[t.bord][sa || "clair"]})${fx}, `;
      return { base: g, avant: "", apres: g };
    }
    if (t.bord === "aurore") {
      const p = `${horizonURI("aurore", sa, false)} 0 100% / ${U(640 * k)} ${U(126 * k)} repeat-x${fx}, `;
      const ka = sa === "noir" ? 0.14 : sa === "gris" ? 0.2 : 0.3;
      const v = `radial-gradient(66% 32% at 34% 24%, rgba(62,235,172,${ka}), transparent 72%)${fx}, radial-gradient(62% 30% at 68% 34%, rgba(146,104,255,${(ka * 0.88).toFixed(2)}), transparent 72%)${fx}, `;
      return { base: p, avant: p, apres: v };
    }
    if (t.bord === "sapins") {
      const sz = `50% 100% / max(100%, ${U(1280 * k)}) ${U(300 * k)} no-repeat${fx}, `;
      return { base: `${horizonURI("sapins", sa, false)} ${sz}`, avant: `${horizonURI("sapins", sa, true)} ${sz}`, apres: "" };
    }
    return { base: "", avant: "", apres: "" };
  };
  const tuiles = /* @__PURE__ */ new Map();
  const fondsDe = (t, e, o = {}) => {
    const k = o.k || 1, fx = o.fixe === false ? "" : " fixed";
    const f3 = e === "accueil" && fond3ds(t, (n) => U(n * k));
    if (f3) {
      const base2 = [...f3.couches.map((c) => c + fx), f3.couleur].join(", ");
      return { base: base2, complet: [...(f3.motif || []).map((c) => c + fx), base2].join(", "), style: "fond3ds" };
    }
    if (e === "accueil" && aImage(t)) {
      const i = o.reduit ? reduits[t.id] : sourceAccueil(t), motif2 = !o.reduit && t.teleMotif && i === img(t.tele);
      const a = !o.reduit && apparenceSombre(), vl = a ? voileImage(t, a, true) + fx + ", " : "";
      const v = `${vl}${i ? `url("${i}") ${motif2 ? `0 0 / ${U(MOTIF_TELE * (o.k || 1))} auto repeat` : `${cadrageDe(t)} / cover no-repeat`}${fx}, ` : ""}${t.couleur || paletteDe(t, e).fond[1]}`;
      return { base: v, complet: v, style: "image" };
    }
    const pal = paletteDe(t, e), st = styleDe(t, e), cle = t.id + "|" + e, allege = e === "parametres" && !!t.paramAllege;
    const cache = cle + "|" + t.famille + "|" + st + "|" + apparenceSombre() + (allege ? "|a" : "");
    if (!tuiles.has(cache)) tuiles.set(cache, tuile(st, pal, symbolesDe(t, e), graine(cle), sombreDe(t, e), allege));
    const tu = tuiles.get(cache);
    tu.uri ||= svgURI(tu.svg);
    if (tu.texture) tu.uriTexture ||= svgURI(tu.texture);
    const taille = `0 0 / ${U(tu.l * k)} ${U(tu.h * k)} repeat${fx}`, tailleTex = tu.texL ? `0 0 / ${U(tu.texL * k)} ${U(tu.texH * k)} repeat${fx}` : taille;
    const motif = `${tu.uri} ${taille}`, texture = tu.texture ? `${tu.uriTexture} ${tailleTex}, ` : "";
    const d = aImage(t) && typeof doux[t.id] === "string" ? doux[t.id] : null;
    const sa = apparenceSombre();
    const bd = bordDe(t, e, sa, fx, k);
    const base = d ? `${sa ? voileImage(t, sa) : "linear-gradient(180deg, rgba(255,255,255,.5), rgba(255,255,255,.36))"}${fx}, url("${d}") center / cover no-repeat${fx}, ${pal.fond[1]}` : st === "verre" ? `radial-gradient(120% 95% at 55% 42%, ${pal.fond[0]} 0%, ${pal.fond[1]} 50%, ${pal.fond[2] || pal.fond[1]} 100%)${fx}` : `linear-gradient(180deg, ${pal.fond[0]}, ${pal.fond[1]})${fx}`;
    const voileHaut = allege && tu.zoneHaut ? `linear-gradient(180deg, ${pal.fond[0]} 0%, color-mix(in srgb, ${pal.fond[0]} 86%, ${pal.fond[1]}) ${U(tu.zoneHaut[0] * k)}, transparent ${U(tu.zoneHaut[1] * k)})${fx}, ` : "";
    return { base: bd.base + texture + base, complet: allege ? `${bd.avant}${texture}${voileHaut}${motif}, ${bd.apres}${base}` : `${bd.avant}${motif}, ${bd.apres}${base}`, tuile: tu, style: st, pal };
  };
  const doux = {}, sombres = {}, reduits = {}, prepares = {}, nets = {}, fixes = {};
  const MOTIF_TELE = 340;
  const NET_LARGEUR = 1600;
  const grossir = async (src) => {
    const im = await createImageBitmap(await (await fetch(src)).blob());
    try {
      if (im.width >= NET_LARGEUR / 2) return null;
      const k = Math.ceil(NET_LARGEUR / im.width), x = toile(im.width * k, im.height * k);
      x.imageSmoothingEnabled = false;
      x.drawImage(im, 0, 0, x.canvas.width, x.canvas.height);
      return await new Promise((ok) => x.canvas.toBlob((b) => ok(b ? URL.createObjectURL(b) : null), "image/png"));
    } finally {
      im.close();
    }
  };
  const appeler = (m, ...a) => {
    try {
      return (O?.DeckyBackend || window.DeckyBackend)?.call("loader/call_plugin_method", window.__pcvGreffon.nom, m, ...a) ?? Promise.reject(new Error("Decky absent"));
    } catch (e) {
      return Promise.reject(e);
    }
  };
  const versionHD = async (t) => {
    const n = t.haut?.replace(/^themes\//, "");
    if (!n || n.includes("/")) return null;
    const hd = await appeler("theme_hd", n).catch(() => null);
    return typeof hd === "string" && /^hd\/[^/]+-hd\.png$/.test(hd) ? urlDe("themes/" + hd) : null;
  };
  let file = Promise.resolve();
  const toile = (l, h) => {
    const c = document.createElement("canvas");
    c.width = l;
    c.height = h;
    return c.getContext("2d", { willReadFrequently: true });
  };
  const couvrir = (x, im, marge = 1) => {
    const l = x.canvas.width, h = x.canvas.height, w = im.naturalWidth || im.width || l, hh = im.naturalHeight || im.height || h, s = Math.max(l / w, h / hh) * marge;
    x.drawImage(im, (l - w * s) / 2, (h - hh * s) / 2, w * s, hh * s);
  };
  const decoder = async (src, vecteur) => {
    if (!vecteur) try {
      return await createImageBitmap(await (await fetch(src)).blob(), { resizeWidth: 1024, resizeQuality: "medium" });
    } catch (e) {
    }
    const i = new Image();
    i.src = src;
    await i.decode();
    return i;
  };
  const foyer = (d, l, h) => {
    const at = (i) => [d[i], d[i + 1], d[i + 2]], lum = (i) => d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
    let f = [0, 0, 0], n = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < l; x++) if (!x || !y || x === l - 1 || y === h - 1) {
      const c2 = at((y * l + x) * 4);
      f = f.map((v, k) => v + c2[k]);
      n++;
    }
    f = f.map((v) => v / n);
    const col = new Float64Array(l), lig = new Float64Array(h);
    for (let y = 0; y < h - 1; y++) for (let x = 0; x < l - 1; x++) {
      const i = (y * l + x) * 4, [r, g, b] = at(i), mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const bord = Math.abs(lum(i) - lum(i + 4)) + Math.abs(lum(i) - lum(i + l * 4)), sat = mx ? (mx - mn) / mx : 0, ecart2 = Math.hypot(r - f[0], g - f[1], b - f[2]) / 441;
      const v = bord / 255 + 0.5 * sat * (mx / 255) + ecart2;
      col[x] += v;
      lig[y] += v;
    }
    const meilleur = (s, c2) => {
      if (c2 >= s.length) return 50;
      let t = 0;
      for (let k = 0; k < c2; k++) t += s[k];
      let m = t, a = 0;
      for (let k = c2; k < s.length; k++) {
        t += s[k] - s[k - c2];
        if (t > m) {
          m = t;
          a = k - c2 + 1;
        }
      }
      return Math.round(a / (s.length - c2) * 100);
    };
    const c = Math.min(l, h);
    return [meilleur(col, c), meilleur(lig, c)];
  };
  const cadrages = lire("pcv-cadrages", {});
  const clesCadrage = {};
  const cadrageDe = (t) => {
    const c = t.cadrage || cadrages[clesCadrage[t.id]];
    return Array.isArray(c) ? `${c[0]}% ${c[1]}%` : "center";
  };
  const calculerCadrage = async (t, src) => {
    if (t.cadrage || !src) return;
    try {
      const b = await (await fetch(src)).blob(), im = await createImageBitmap(b, { resizeWidth: 64, resizeQuality: "low" });
      const cle = (t.haut || t.image || t.tele || t.id) + "|" + b.size;
      clesCadrage[t.id] = cle;
      if (cadrages[cle]) {
        im.close();
        return;
      }
      const x = toile(im.width, im.height);
      x.drawImage(im, 0, 0);
      im.close();
      cadrages[cle] = foyer(x.getImageData(0, 0, x.canvas.width, x.canvas.height).data, x.canvas.width, x.canvas.height);
      ecrire("pcv-cadrages", cadrages);
    } catch (e) {
    }
  };
  const enBlob = (x, q) => new Promise((ok) => x.canvas.toBlob((b) => ok(b ? URL.createObjectURL(b) : null), "image/jpeg", q));
  const traiterImages = async (t) => {
    await Promise.all(fichiersImage(t).map(urlDe));
    for (const c of [t.tele, t.manette]) if (c && /\.webp$/i.test(c) && urls[c] && !fixes[c]) try {
      const im = await createImageBitmap(await (await fetch(urls[c])).blob());
      const x = toile(im.width, im.height);
      x.drawImage(im, 0, 0);
      im.close();
      fixes[c] = await new Promise((ok) => x.canvas.toBlob((b2) => ok(b2 ? URL.createObjectURL(b2) : null), "image/png"));
    } catch (e) {
    }
    const sd = sourceDouce(t), sa = sourceAccueil(t), vecteur = !!t.illustration;
    let a = null, b = null;
    try {
      if (sd) {
        a = await decoder(sd, vecteur);
        const x = toile(480, 300);
        x.filter = "blur(10px)";
        couvrir(x, a, 1.12);
        x.filter = "none";
        try {
          const px = x.getImageData(0, 0, 480, 300).data;
          let l = 0;
          for (let p = 0; p < px.length; p += 400) l += px[p] * 0.3 + px[p + 1] * 0.59 + px[p + 2] * 0.11;
          sombres[t.id] = l / (px.length / 400) / 255 < 0.35;
        } catch (e) {
        }
        x.fillStyle = "#fff";
        x.globalAlpha = sombres[t.id] ? 0.72 : 0.22;
        x.fillRect(0, 0, 480, 300);
        if (sombres[t.id]) {
          x.fillStyle = t.accent;
          x.globalAlpha = 0.1;
          x.fillRect(0, 0, 480, 300);
        }
        doux[t.id] = await enBlob(x, 0.86);
      }
      if (sa && t.cat === "importes" && !vecteur) try {
        nets[t.id] = await versionHD(t) || await grossir(sa);
        if (nets[t.id]) reduits[t.id] = nets[t.id];
      } catch (e) {
      }
      if (sa && t.cat === "importes" && reduits[t.id] && !fini && !(accents[t.id] && !estFaible(accents[t.id]))) {
        b = sa === sd ? a : await decoder(sa, vecteur);
        if (t.accentAuto || estFaible(t.accent) || etrangere(t.accent, b)) accentDe(t, b);
      }
      if (sa && !reduits[t.id]) {
        b = sa === sd ? a : await decoder(sa, vecteur);
        const x = toile(800, 500);
        couvrir(x, b);
        reduits[t.id] = await enBlob(x, 0.85);
        const cle = t.fichier || t.id, dejaBon = accents[cle] && !estFaible(accents[cle]);
        if ((t.fichier || t.accentAuto || estFaible(t.accent) || t.cat === "importes" && etrangere(t.accent, b)) && !dejaBon && !fini) accentDe(t, b);
      }
      if (t.cat === "importes" && reduits[t.id]) await calculerCadrage(t, reduits[t.id]);
    } catch (e) {
    } finally {
      a?.close?.();
      if (b !== a) b?.close?.();
    }
    if (doux[t.id] === void 0) doux[t.id] = null;
  };
  let fini = false;
  fins.push(() => {
    fini = true;
  });
  const chargerImages = (t) => prepares[t.id] ||= file = file.then(() => fini || traiterImages(t)).catch(() => {
  });
  const ILLUSTRATIONS = {
    spectres: {
      fond: ["#5a46b4", "#3c2c8c"],
      taches: ["#8b74e6", "#47c9c0", "#c98ee6", "#2e2378"],
      trait: "#241a62",
      couleurs: ["#9f8cf0", "#55dccb", "#f4a8d8", "#c5b6fa", "#ffe3a3", "#7b64d8"],
      symboles: ["fantome", "lune", "etoile", "fleur", "eclair", "coeur", "fantome", "goutte"],
      petits: ["etincelle", "etoile", "coeur"],
      clair: "#fff2c4"
    },
    jardin: {
      fond: ["#a6dc8d", "#6fbf62"],
      taches: ["#d7f2b6", "#57a94e", "#f6e6a0", "#8ccf74"],
      trait: "#3a7d38",
      couleurs: ["#ffffff", "#ffc9dd", "#fff1a1", "#ff9fbd", "#c7f0b0", "#ffd88c"],
      symboles: ["fleur", "feuille", "fleur", "coeur", "etoile", "goutte", "fleur"],
      petits: ["etincelle", "fleur", "etoile"],
      clair: "#ffffff"
    }
  };
  const illus = {};
  const illustration = (t) => {
    if (illus[t.id]) return illus[t.id];
    const I = ILLUSTRATIONS[t.illustration], r = alea(graine(t.illustration));
    const sym = (n, x, y, taille, rot, attr) => {
      const k = taille / 24;
      return `<path ${attr} fill-rule="${PLEIN.has(n) ? "nonzero" : "evenodd"}" transform="translate(${(x - taille / 2).toFixed(1)} ${(y - taille / 2).toFixed(1)}) rotate(${rot.toFixed(0)} ${taille / 2} ${taille / 2}) scale(${k.toFixed(3)})" d="${SYMBOLES[n]}"/>`;
    };
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800" viewBox="0 0 1280 800"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${I.fond[0]}"/><stop offset="1" stop-color="${I.fond[1]}"/></linearGradient><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter></defs><rect width="1280" height="800" fill="url(#g)"/><g filter="url(#b)" opacity=".7">`;
    for (let i = 0; i < 9; i++) s += `<circle cx="${(r() * 1280).toFixed(0)}" cy="${(r() * 800).toFixed(0)}" r="${(110 + r() * 170).toFixed(0)}" fill="${I.taches[i % I.taches.length]}"/>`;
    s += "</g>";
    for (let y = 0; y < 6; y++) for (let x = 0; x < 9; x++) {
      const t2 = 70 + r() * 80, n = I.symboles[(x * 3 + y * 5 + Math.floor(r() * 3)) % I.symboles.length];
      s += sym(n, x * 160 + y % 2 * 80 - 20 + r() * 50, y * 150 + 20 + r() * 50, t2, -30 + r() * 60, `fill="${I.couleurs[Math.floor(r() * I.couleurs.length)]}" stroke="${I.trait}" stroke-width="${(1.1 * 24 / t2 * 2.4).toFixed(2)}" stroke-linejoin="round"`);
    }
    for (let i = 0; i < 70; i++) {
      const t2 = 10 + r() * 18;
      s += sym(I.petits[i % I.petits.length], r() * 1280, r() * 800, t2, r() * 90, `fill="${I.clair}" fill-opacity="${(0.5 + r() * 0.5).toFixed(2)}"`);
    }
    s += "</svg>";
    return illus[t.id] = URL.createObjectURL(new Blob([s], { type: "image/svg+xml" }));
  };
  const tous = () => [...THEMES, ...mesFonds, ...importes];
  const trouver = (id) => tous().find((t) => t.id === id) || (/^fond:/.test(id) ? Object.assign(themeFond(id.slice(5)), { provisoire: true }) : /^importe:/.test(id) ? Object.assign(themeImporte(id.slice(8)), { provisoire: true }) : null);
  let courant = null, essai = null;
  const style = document.createElement("style");
  style.id = "pcv-themes-style";
  document.head.appendChild(style);
  fins.push(() => style.remove());
  const ROUGE_RESERVE = { debut: 330, fin: 12, satMin: 0.35, lumMax: 0.72 };
  const accentEstRouge = (c) => {
    const x = enHsl(c);
    if (!x) return false;
    const [h, s, l] = x;
    return s >= ROUGE_RESERVE.satMin && l <= ROUGE_RESERVE.lumMax && (h >= ROUGE_RESERVE.debut || h <= ROUGE_RESERVE.fin);
  };
  const themeBoutique = (t) => t && !t.partout && !aImage(t) ? t : trouver("verre");
  const variables = (t) => {
    const F = FAMILLES[t.famille], v = t.verre || F.verre, A = apparenceSombre() ? t.accentSombre || accentSombre(t.accent) : t.accent;
    const batAccent = accentEstRouge(A) ? t.accent2 || "var(--pcv-texte2)" : A;
    let css = `html:root:root { --pcv-cyan-plein: ${A}; --pcv-accent: ${A}; --pcv-cyan: linear-gradient(180deg, color-mix(in srgb, ${A} 60%, #fff), ${A});
      --pcv-accent2: ${t.accent2 || `color-mix(in srgb, ${A} 82%, #fff)`}; --pcv-bat-accent: ${batAccent};
      --pcv-verre: linear-gradient(180deg, ${v[0]} 0%, ${v[1]} 100%); --pcv-ombre: ${F.ombre};`;
    for (const e of Object.keys(ESPACES)) {
      const f = fondsDe(t, e);
      css += `
  --pcv-fond-${e}: ${f.complet}; --pcv-fond-${e}-base: ${f.base};`;
    }
    css += `
  --pcv-fond-attente-eshop: ${fondsDe(themeBoutique(t), "boutique").base};`;
    for (const [k, v2] of Object.entries(fenetreDuTheme(t))) css += `
  --pcv-fenetre-${k}: ${v2};`;
    const pl = plaqueDe(t);
    if (pl) css += `
  --pcv-plaque: ${pl};`;
    const ic = iconesPretes(t);
    if (ic.dossier) css += `
  --pcv-dossier-ferme: url("${ic.dossier}");${ic["dossier-ouvert"] ? ` --pcv-dossier-ouvert: url("${ic["dossier-ouvert"]}");` : ""}`;
    css += `
  --pcv-fond-page: var(--pcv-fond-bibliotheque); }
`;
    for (const [e, d] of Object.entries(ESPACES)) {
      if (d.pages) css += `${d.pages.map((p) => `body[data-pcv-page="${p}"]`).join(", ")} { --pcv-fond-page: var(--pcv-fond-${e}); }
`;
      for (const h of d.hotes || []) css += `#${h} { --pcv-fond-page: var(--pcv-fond-${e}); }
`;
    }
    if (t.repli) css += `:root { ${t.repli !== "sombre" ? `--pcv-repli-base: ${t.repli}; ` : ""}--pcv-repli-haut: clamp(.42, l + .04, .76); --pcv-repli-bas: clamp(.28, l - .11, .55); }
`;
    const an = apparenceSombre() ? t.anneauSombre || t.anneau : t.anneau;
    if (an) css += `#pcv-console { --pcv-anneau-accent: ${an}; }
#pcv-console .titre { text-shadow: 0 1px 3px rgba(0,0,0,.35); }
#pcv-accueil .jaq.sel { --pcv-cyan-plein: ${an}; }
`;
    return css;
  };
  const iconesPretes = (t) => Object.fromEntries(Object.entries(t.icones || {}).filter(([, f]) => urls[f]).map(([n, f]) => [n, urls[f]]));
  const poserIcones = (t) => {
    const ic = iconesPretes(t), D = document.documentElement.dataset;
    if (ic.dossier) D.pcvDossier = "image";
    else delete D.pcvDossier;
    window.__pcvIcones?.theme(ic);
  };
  const appliquer = (id, enEssai = false) => {
    const t = trouver(id) || THEMES[0];
    courant = t;
    if (!enEssai) {
      ecrire("pcv-theme", t.id);
      essai = null;
    }
    style.textContent = variables(t);
    poserIcones(t);
    const D = document.documentElement.dataset;
    D.pcvTheme = t.id;
    D.pcvFamille = t.famille;
    D.pcvFond = aImage(t) ? "image" : "motif";
    if (t.plaque) D.pcvPlaque = "oui";
    else delete D.pcvPlaque;
    if (t.provisoire) charger().then(() => {
      if (courant !== t) return;
      const v = tous().find((x) => x.id === t.id);
      appliquer(v ? v.id : "verre", enEssai || !v);
    });
    else if (aImage(t)) {
      const maj = () => {
        if (courant !== t) return;
        const css = variables(t);
        if (style.textContent !== css) {
          style.textContent = css;
          poserIcones(t);
          verifier();
        }
      };
      Promise.all(fichiersImage(t).map(urlDe)).then(maj);
      chargerImages(t).then(maj);
    }
    window.dispatchEvent(new CustomEvent("pcv-theme", { detail: { id: t.id, famille: t.famille, essai: !!enEssai, sombre: !!t.sombre, sombreSeul: !!t.sombreSeul } }));
    verifier();
    musique();
    return t.id;
  };
  const aleatoire = (o) => Object.assign(o, {
    marques: () => {
      const l = lire(o.cleMarques, []);
      return Array.isArray(l) ? l : [];
    },
    actif: () => lire(o.cleActif, false) === true,
    tirer: () => {
      if (!o.actif() || essai) return;
      const l = o.marques().filter(o.existe), autres = l.filter((id) => id !== o.porte()), p = autres.length ? autres : l;
      if (p.length) o.poser(p[Math.floor(Math.random() * p.length)]);
    },
    // un choix précis (Appliquer, Garder, l'eShop ; Mettre ce disque) : la lecture aléatoire s'arrête
    choisir: (id) => {
      if (o.actif()) garderReglage(o.cleActif, false);
      return o.poser(id);
    }
  });
  const ALEA = aleatoire({ max: 10, cleMarques: "pcv-themes-alea", cleActif: "pcv-theme-alea", existe: (id) => tous().some((t) => t.id === id), porte: () => courant?.id, poser: (id) => appliquer(id) });
  const MUS_ALEA = aleatoire({
    max: ALEA.max,
    cleMarques: "pcv-musiques-alea",
    cleActif: "pcv-musique-alea",
    existe: (id) => disques().some((x) => x.id === id && !x.absent),
    porte: () => "disque:" + disque(),
    poser: (id) => mettreDisque(id.slice(7))
  });
  const { marques, actif: aleaActif, tirer, choisir: choisirTheme } = ALEA;
  const garderReglage = (cle, v) => {
    if (!reglagesPrets()) return;
    ecrire(cle, v);
    appelerBackend("themes_reglages", cle, v);
  };
  const TUILE_ALEA = { id: "aleatoire", alea: true, nom: Tr("themes.aleatoire"), get sous() {
    const A = aleaVu();
    return Tr("themes.aleatoire_sous", { n: A.marques().length, max: A.max });
  } };
  const libreDeChanger = () => {
    try {
      return !O.SteamUIStore?.RunningApps?.length;
    } catch (e) {
      return false;
    }
  };
  const premierTirage = () => {
    if (avantConnexion || listes.tire) return;
    listes.tire = true;
    if (libreDeChanger()) {
      tirer();
      MUS_ALEA.tirer();
    }
  };
  const teintes = (im) => {
    const x = toile(32, 32);
    x.drawImage(im, 0, 0, 32, 32);
    const d = x.getImageData(0, 0, 32, 32).data, poids = new Array(12).fill(0), somme = new Array(12).fill(0);
    for (let p = 0; p < d.length; p += 4) {
      const [R, G, B] = [d[p] / 255, d[p + 1] / 255, d[p + 2] / 255], mx = Math.max(R, G, B), mn = Math.min(R, G, B), s = mx ? (mx - mn) / mx : 0;
      if (s < 0.12 || mx < 0.2) continue;
      let h = mx === mn ? 0 : mx === R ? (G - B) / (mx - mn) : mx === G ? 2 + (B - R) / (mx - mn) : 4 + (R - G) / (mx - mn);
      h = (h * 60 + 360) % 360;
      const k = Math.floor(h / 30), w = s * mx;
      poids[k] += w;
      somme[k] += h * w;
    }
    return { poids, somme };
  };
  const etrangere = (c, im) => {
    const x = enHsl(c);
    if (!x) return false;
    const { poids } = teintes(im), tot = poids.reduce((a, b) => a + b, 0);
    return tot > 0 && poids[Math.floor(x[0] / 30) % 12] / tot < 0.08;
  };
  const teinteDominante = (im) => {
    const { poids, somme } = teintes(im), k = poids.indexOf(Math.max(...poids));
    return poids[k] ? `hsl(${Math.round(somme[k] / poids[k])} 72% 50%)` : null;
  };
  const accentDe = (t, im) => {
    try {
      const d = teinteDominante(im);
      if (!d) return;
      const a = accents[t.fichier || t.id] = d;
      ecrire("pcv-fonds-accents", accents);
      for (const o of [t, courant, vu, ...mesFonds, ...importes]) if (o?.id === t.id) o.accent = a;
      if (courant?.id === t.id) appliquer(t.id, !!essai);
    } catch (e) {
    }
  };
  const decors = /* @__PURE__ */ new Set();
  const renduLogiciel = window.__pcvRenduLogiciel ??= (() => {
    try {
      const g = document.createElement("canvas").getContext("webgl");
      if (!g) return true;
      const e = g.getExtension("WEBGL_debug_renderer_info");
      return /llvmpipe|swiftshader|softpipe|software/i.test(String(e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER)));
    } catch (x) {
      return false;
    }
  })();
  const anime = () => !window.__pcvModes?.coupe("fond") && !renduLogiciel && lire("pcv-fond-anime", true);
  const HOTES = Object.values(ESPACES).flatMap((d) => d.hotes || []);
  const SEL_HOTES = HOTES.map((h) => "#" + h).join(", ") + ", .pcv-panneau";
  const visible = (h) => {
    if (document.hidden || window.__pcvJeuDevant || h.hidden || !h.isConnected || h.classList.contains("pcvth-essai")) return false;
    const r = h.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    for (let e = h; e && e !== document.documentElement; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.visibility === "hidden" || +s.opacity < 0.05) return false;
    }
    if (getComputedStyle(h).pointerEvents === "none") return true;
    const el = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height * 0.55).find((x) => !x.closest(".pcvth-essai")), autre = el?.closest(SEL_HOTES);
    const hh = h.getRootNode().host || h;
    return !autre || autre === hh || autre.contains(hh);
  };
  const pleine = (h) => {
    const r = h.getBoundingClientRect(), u = innerHeight / 800;
    return r.left <= 1 && r.right >= innerWidth - 1 && r.bottom >= innerHeight - 1 && r.top > 0 && r.top <= 99 * u;
  };
  const sprites = /* @__PURE__ */ new Map();
  const toileHors = (w, h) => typeof OffscreenCanvas === "function" ? new OffscreenCanvas(w, h) : Object.assign(document.createElement("canvas"), { width: w, height: h });
  const figer = (c) => c.transferToImageBitmap?.() || c;
  const lutin = (cle, cote, dessin) => {
    if (!sprites.has(cle)) {
      const n = Math.max(4, Math.ceil(cote)), c = toileHors(n, n);
      dessin(c.getContext("2d"), n);
      sprites.set(cle, figer(c));
    }
    return sprites.get(cle);
  };
  const cuire = (nom, flou, lisere, verre = "#fff") => lutin(`v${nom}${flou}${lisere}${verre}`, 96, (x) => {
    x.filter = `blur(${flou}px)`;
    x.translate(12, 12);
    x.scale(3, 3);
    const p = new Path2D(SYMBOLES[nom] || SYMBOLES.etoile), regle = PLEIN.has(nom) ? "nonzero" : "evenodd";
    x.lineJoin = x.lineCap = "round";
    x.fillStyle = verre;
    x.globalAlpha = nom === "rond" ? 0.35 : 0.62;
    x.fill(p, regle);
    x.strokeStyle = verre;
    x.globalAlpha = 0.95;
    x.lineWidth = 1.3;
    x.translate(-0.5, -0.6);
    x.stroke(p);
    x.translate(0.5, 1.2);
    x.globalAlpha = 1;
    x.strokeStyle = lisere;
    x.lineWidth = 0.8;
    x.stroke(p);
  });
  const aplat = (nom, couleur, taille, rot, op = 0.62) => lutin(`p${nom}${couleur}${Math.round(taille)}${Math.round(rot)}_${op}`, taille * 1.45 + 4, (x, c) => {
    x.translate(c / 2, c / 2);
    x.rotate(rot * Math.PI / 180);
    x.scale(taille / 24, taille / 24);
    x.translate(-12, -12);
    x.fillStyle = couleur;
    x.globalAlpha = op;
    x.fill(new Path2D(SYMBOLES[nom] || SYMBOLES.etoile), PLEIN.has(nom) ? "nonzero" : "evenodd");
  });
  const eclat = () => lutin("eclat", 64, (x) => {
    x.shadowColor = "rgba(255,255,255,.9)";
    x.shadowBlur = 10;
    x.fillStyle = "#fff";
    x.translate(12, 12);
    x.scale(5 / 3, 5 / 3);
    x.fill(new Path2D(SYMBOLES.etincelle));
  });
  const etoileCrue = (nom, couleur, halo) => lutin(`e${nom}${couleur}${halo}`, 64, (x) => {
    x.shadowColor = halo;
    x.shadowBlur = 7;
    x.fillStyle = couleur;
    x.translate(12, 12);
    x.scale(5 / 3, 5 / 3);
    x.fill(new Path2D(SYMBOLES[nom] || SYMBOLES.etoile), PLEIN.has(nom) ? "nonzero" : "evenodd");
  });
  const filante = () => {
    const cle = "filante";
    if (!sprites.has(cle)) {
      const c = toileHors(160, 28), x = c.getContext("2d");
      const g = x.createLinearGradient(6, 14, 148, 14);
      g.addColorStop(0, "rgba(255,248,220,0)");
      g.addColorStop(0.65, "rgba(255,244,205,.38)");
      g.addColorStop(1, "rgba(255,252,240,.95)");
      x.strokeStyle = g;
      x.lineWidth = 2.6;
      x.lineCap = "round";
      x.beginPath();
      x.moveTo(6, 14);
      x.lineTo(148, 14);
      x.stroke();
      const h = x.createRadialGradient(148, 14, 0, 148, 14, 11);
      h.addColorStop(0, "rgba(255,255,255,1)");
      h.addColorStop(0.4, "rgba(255,242,190,.65)");
      h.addColorStop(1, "rgba(255,242,190,0)");
      x.fillStyle = h;
      x.beginPath();
      x.arc(148, 14, 11, 0, Math.PI * 2);
      x.fill();
      sprites.set(cle, figer(c));
    }
    return sprites.get(cle);
  };
  const ampoule = (couleur) => lutin(`a${couleur}`, 48, (x) => {
    const g = x.createRadialGradient(24, 27, 1, 24, 27, 21);
    g.addColorStop(0, couleur);
    g.addColorStop(0.32, couleur);
    g.addColorStop(1, "rgba(255,235,175,0)");
    x.fillStyle = g;
    x.globalAlpha = 0.72;
    x.beginPath();
    x.arc(24, 27, 21, 0, Math.PI * 2);
    x.fill();
    x.globalAlpha = 1;
    x.fillStyle = "#5a221c";
    x.fillRect(21.5, 13, 5, 4);
    x.fillStyle = couleur;
    x.beginPath();
    x.ellipse(24, 24, 5.2, 7.2, 0, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = "rgba(255,255,255,.85)";
    x.beginPath();
    x.ellipse(22.6, 22, 1.8, 2.8, -0.2, 0, Math.PI * 2);
    x.fill();
  });
  const AMPOULES = ["#ffe48f", "#ffbe5c", "#fff6df", "#8de3a4"];
  const rubanAurore = (cle, bas, mil, haut) => {
    const k = "aur_" + cle;
    if (!sprites.has(k)) {
      const w = 256, h = 144, src = toileHors(w, h), xs = src.getContext("2d"), r = alea(graine(k));
      const rgba = (rgb, a) => `rgba(${rgb},${a})`;
      for (let i = 0; i < 24; i++) {
        const u = (i + 0.5) / 24, env = Math.sin(u * Math.PI) ** 1.35;
        const rx = 14 + u * (w - 28) + (r() - 0.5) * 6, rw = 14 + r() * 18;
        const top = 20 + r() * 26, bot = 100 + r() * 14, a = env * (0.5 + r() * 0.48);
        const g = xs.createLinearGradient(0, top, 0, bot + 10);
        g.addColorStop(0, rgba(haut, 0));
        g.addColorStop(0.28, rgba(haut, 0.42));
        g.addColorStop(0.62, rgba(mil, 0.62));
        g.addColorStop(0.86, rgba(bas, 0.88));
        g.addColorStop(1, rgba(bas, 0));
        xs.globalAlpha = a;
        xs.fillStyle = g;
        xs.fillRect(rx - rw / 2, top, rw, bot + 10 - top);
      }
      const c = toileHors(w, h), x = c.getContext("2d");
      x.filter = "blur(7px)";
      x.drawImage(src, 0, 0);
      sprites.set(k, figer(c));
    }
    return sprites.get(k);
  };
  const lueurChaude = (c) => lutin(`lc${c}`, 40, (x) => {
    const g = x.createRadialGradient(20, 20, 1, 20, 20, 18);
    g.addColorStop(0, c);
    g.addColorStop(0.28, c);
    g.addColorStop(1, "rgba(255,220,130,0)");
    x.fillStyle = g;
    x.globalAlpha = 0.78;
    x.beginPath();
    x.arc(20, 20, 18, 0, Math.PI * 2);
    x.fill();
    x.globalAlpha = 1;
    x.fillStyle = c;
    x.beginPath();
    x.arc(20, 20, 3.3, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = "#fffdf2";
    x.beginPath();
    x.arc(20, 20, 1.5, 0, Math.PI * 2);
    x.fill();
  });
  const espaceDeDecor = (d) => d.espace || d.hote.dataset.pcvEspace || Object.keys(ESPACES).find((x) => ESPACES[x].hotes?.includes(d.hote.id)) || espaceDePage(document.body.dataset.pcvPage) || "accueil";
  const preparer = (d, t, e, K) => {
    d.objets = [];
    d.places = d.motif = d.mouvement = d.guirlande = d.zoneHaut = null;
    d.sens = ESPACES[e]?.sens || SENS;
    d.anim?.cancel?.();
    d.couche?.remove();
    d.couche = d.anim = null;
    d.css = false;
    const px = K / d.ech, f3 = e === "accueil" && fond3ds(t, (n) => `${(n * px).toFixed(2)}px`);
    if (f3) {
      d.style = "fond3ds";
      d.css = true;
      d.pas = FOND.pasMax;
      if (!f3.motif) return;
      const [dx, dy] = f3.pas.map((n) => n * px), c = d.couche = document.createElement("div");
      c.className = "pcv-fond-motif" + (d.plein ? " pcv-fond-plein" : "");
      c.style.cssText = `position:absolute;inset:${-Math.abs(dy)}px ${-Math.abs(dx)}px;z-index:-1;pointer-events:none;background:${f3.motif.join(", ")}`;
      d.cv.after(c);
      d.anim = c.animate([{ transform: "translate(0, 0)" }, { transform: `translate(${dx}px, ${dy}px)` }], { duration: f3.duree * 1e3, iterations: Infinity });
      return;
    }
    const st = e === "accueil" && aImage(t) ? t.image ? "bulles" : "etincelles" : styleDe(t, e), r = alea(graine(t.id + e + "decor")), pal = paletteDe(t, e);
    d.style = st;
    const mv = e === "accueil" && !aImage(t) ? t.mouvement || null : null;
    if (mv) {
      const sombre2 = sombreDe(t, e), sy2 = symbolesDe(t, e), sa = apparenceSombre();
      d.mouvement = mv;
      if (mv === "chute" || mv === "veillee" && !sa) {
        const jourForet = mv === "veillee";
        d.mouvement = "chute";
        const syChute = jourForet ? ["flocon", "flocon", "etincelle"] : sy2;
        const couches = jourForet ? [[8, 1.3, 18, 10, 0.01, 4e-3, 0.5, 0.46, 0.12], [8, 0.55, 28, 12, 0.018, 6e-3, 0.85, 0.62, 0.14]] : [[12, 2, 26, 12, 0.011, 5e-3, 0.45, 0.3, 0.12], [13, 0.9, 42, 16, 0.02, 8e-3, 0.78, 0.5, 0.15], [9, 0.45, 62, 22, 0.03, 0.01, 1.15, 0.68, 0.16]];
        let idx = 0;
        for (const [n, flou, tMin, tVar, vMin, vVar, prof, aBase, aVar] of couches) for (let i = 0; i < n; i++, idx++) {
          const nom = syChute[idx % syChute.length], ka = sombre2 ? 0.64 : 1;
          d.objets.push({
            m: "chute",
            s: cuire(nom, flou, jourForet ? "#7eb697" : pal.motif, jourForet ? "#ffffff" : pal.verre),
            t: tMin + r() * tVar,
            x: (idx % 8 + r()) * 1340 / 8 - 30,
            y: r() * 900 - 40,
            v: vMin + r() * vVar,
            r: r() * 360,
            vr: (r() < 0.5 ? 1 : -1) * (4e-3 + r() * 8e-3),
            a: (aBase + r() * aVar) * ka,
            ph: r() * 6.28,
            amp: 0.01 + r() * 0.012,
            fr: 8e-4 + r() * 8e-4,
            prof
          });
        }
        d.pas = pasDe(Math.max(...d.objets.map((o) => o.v)) * d.w / 1280 / d.ech);
        return;
      }
      if (mv === "tourbillon") {
        const centres = [[400, 380], [880, 420]], nb2 = 20;
        for (let i = 0; i < nb2; i++) {
          const prof = r(), nom = sy2[i % sy2.length], c = i % 2, [cx, cy] = centres[c];
          const rx = 140 + i * 73 % 380 + r() * 40, ry = 110 + i * 53 % 250 + r() * 30, ang = i / nb2 * 6.28 + r() * 0.35, r0 = -18 + r() * 36;
          d.objets.push({
            m: mv,
            s: aplat(nom, pal.motif, 64, 0),
            t: 46 + prof * 26,
            cx,
            cy,
            rx,
            ry,
            ang,
            va: (c ? -1 : 1) * (7e-5 + prof * 9e-5),
            ph: r() * 6.28,
            bf: 35e-5 + r() * 3e-4,
            x: cx + Math.cos(ang) * rx,
            y: cy + Math.sin(ang) * ry,
            r0,
            r: r0,
            a: (sombre2 ? 0.58 : 0.68) + prof * (sombre2 ? 0.22 : 0.24)
          });
        }
        d.pas = pasDe(Math.max(...d.objets.map((o) => Math.abs(o.va) * Math.max(o.rx, o.ry))) * d.w / 1280 / d.ech);
        return;
      }
      if (mv === "scintille") {
        const noir = sa === "noir", ordre = ["etoile_noel", "etincelle", "etoile"];
        for (let i = 0; i < 18; i++) {
          const nom = ordre[i % 3], or = i % 2 === 0;
          d.objets.push({
            m: mv,
            k: 0,
            s: etoileCrue(nom, or ? "#fff3c8" : "#eef6ff", or ? "rgba(255,226,140,.88)" : "rgba(180,220,255,.82)"),
            t: nom === "etoile_noel" ? 30 + r() * 20 : 16 + r() * 18,
            x: (i % 6 + 0.12 + r() * 0.76) * 1280 / 6,
            y: (Math.floor(i / 6) + 0.12 + r() * 0.76) * 700 / 3,
            r: nom === "etoile_noel" ? 0 : -15 + r() * 30,
            aMin: 0.16 + r() * 0.16,
            aMax: (noir ? 0.68 : 0.94) * (0.8 + r() * 0.2),
            tw: r() * 6.28,
            ws: 1e-3 + r() * 16e-4
          });
        }
        for (let i = 0; i < 2; i++) d.objets.push({
          m: mv,
          k: 1,
          s: filante(),
          t: 150,
          x: 0,
          y: 0,
          r: 0,
          sx: 0,
          sy: 0,
          dx: 0,
          dy: 0,
          delai: 2600 + i * 5600 + r() * 2800,
          vie: 1,
          dur: 780 + r() * 240,
          a: noir ? 0.65 : 0.88,
          seed: graine(t.id + "fil" + i)
        });
        for (let i = 0; i < 14; i++) {
          const prof = r();
          d.objets.push({
            m: mv,
            k: 2,
            s: cuire("flocon", prof > 0.5 ? 0.7 : 1.5, pal.motif, "#eef7ff"),
            t: 22 + prof * 26,
            x: (i % 7 + r()) * 1320 / 7 - 20,
            y: r() * 880 - 40,
            v: 0.011 + prof * 0.013,
            r: r() * 360,
            vr: (r() < 0.5 ? 1 : -1) * (4e-3 + r() * 6e-3),
            a: (noir ? 0.14 : 0.2) + prof * 0.24,
            ph: r() * 6.28,
            amp: 8e-3 + r() * 0.01,
            fr: 8e-4 + r() * 7e-4
          });
        }
        d.pas = FOND.pas;
        return;
      }
      if (mv === "guirlande") {
        const g = d.guirlande = { fil: sombre2 ? "rgba(255,220,180,.28)" : "rgba(75,16,20,.42)", y: 80, amp: 12, n: 5 };
        for (let i = 0; i < 14; i++) {
          const nom = sy2[i % sy2.length], r0 = -14 + r() * 28;
          d.objets.push({
            m: mv,
            k: 0,
            s: aplat(nom, pal.motif, 48, 0),
            t: 48 + r() * 20,
            x: (i % 7 + 0.1 + r() * 0.8) * 1280 / 7,
            y: r() * 860 - 40,
            v: 9e-3 + r() * 7e-3,
            r0,
            r: r0,
            a: (sombre2 ? 0.3 : 0.42) + r() * 0.18,
            ph: r() * 6.28,
            amp: 7e-3 + r() * 8e-3,
            fr: 7e-4 + r() * 6e-4
          });
        }
        const pas = 1280 / g.n, suite = [0, 1, 0, 2, 0, 3, 1, 2];
        for (let i = 0; i < g.n; i++) for (let j = 0; j < 4; j++) {
          const u = (j + 0.5) / 4, idx = i * 4 + j;
          d.objets.push({
            m: mv,
            k: 1,
            s: ampoule(AMPOULES[suite[idx % suite.length]]),
            t: 30,
            x: (i + u) * pas,
            y: g.y + 4 * u * (1 - u) * g.amp + 7.5,
            r: 0,
            ph: idx * 0.58,
            a: sombre2 ? 0.75 : 0.92
          });
        }
        d.pas = FOND.pas;
        return;
      }
      if (mv === "aurore") {
        const noir = sa === "noir", sVert = rubanAurore("v", "86,245,176", "44,210,186", "144,102,255"), sViol = rubanAurore("m", "72,226,184", "130,104,255", "178,108,255");
        const rubans = [
          [sVert, -60, 1400, 52, 255, 16, 4.2, 28e-5, 28, 8.6, -19e-5, 12, 0.4, 22e-5, noir ? 0.44 : sa ? 0.54 : 0.68],
          [sViol, -40, 1360, 122, 232, 16, 3.6, -24e-5, 24, 7.4, 17e-5, 11, 2.5, 18e-5, noir ? 0.36 : sa ? 0.46 : 0.56],
          [sVert, 80, 1120, 18, 172, 12, 5, 21e-5, 18, 9.2, 14e-5, 8, 4.3, 26e-5, noir ? 0.26 : sa ? 0.34 : 0.42]
        ];
        for (const [s, x0, w, y0, h, n, f1, w1, a1, f2, w2, a2, ph, br, a] of rubans)
          d.objets.push({ m: mv, k: 0, s, x: x0, w, y: y0, h, n, f1, w1, a1, f2, w2, a2, ph, br, a, r: 0 });
        for (let i = 0; i < 14; i++) {
          const nom = i % 3 ? "etincelle" : "etoile", aqua = i % 2 === 0;
          d.objets.push({
            m: mv,
            k: 1,
            s: etoileCrue(nom, aqua ? "#dffcf4" : "#eef6ff", aqua ? "rgba(120,242,208,.75)" : "rgba(176,208,255,.72)"),
            t: 9 + r() * 11,
            x: (i % 7 + 0.12 + r() * 0.76) * 1280 / 7,
            y: (Math.floor(i / 7) + 0.12 + r() * 0.76) * 480 / 2 + 24,
            r: 0,
            aMin: 0.16 + r() * 0.14,
            aMax: (noir ? 0.62 : 0.86) * (0.78 + r() * 0.22),
            tw: r() * 6.28,
            ws: 9e-4 + r() * 14e-4
          });
        }
        d.pas = FOND.pas;
        return;
      }
      if (mv === "veillee") {
        const noir = sa === "noir", cyc = 26e3, n = LUEURS_FORET.length;
        const ordre = Array.from({ length: n }, (_, i) => i);
        for (let i = n - 1; i > 0; i--) {
          const j = Math.floor(r() * (i + 1));
          [ordre[i], ordre[j]] = [ordre[j], ordre[i]];
        }
        for (let rang = 0; rang < n; rang++) {
          const p = LUEURS_FORET[ordre[rang]];
          d.objets.push({
            m: mv,
            k: 0,
            s: lueurChaude(LUEURS_COULEURS[p.c]),
            t: 28 + r() * 10,
            x: p.x,
            dy: p.dy,
            y: 0,
            r: 0,
            cyc,
            dec: (cyc + 6200 - rang * 780) % cyc,
            eteint: 16200 + r() * 1800,
            fin: 19200 + r() * 1600,
            ph: r() * 6.28,
            ws: 18e-4 + r() * 12e-4,
            a: noir ? 0.74 : sa ? 0.84 : 0.96
          });
        }
        for (let i = 0; i < 10; i++) {
          const nom = i % 2 ? "etincelle" : "etoile_noel";
          d.objets.push({
            m: mv,
            k: 1,
            s: etoileCrue(nom, "#fff0c4", "rgba(246,204,104,.78)"),
            t: nom === "etoile_noel" ? 18 + r() * 10 : 10 + r() * 8,
            x: (i % 5 + 0.14 + r() * 0.72) * 1280 / 5,
            y: (Math.floor(i / 5) + 0.14 + r() * 0.72) * 340 / 2 + 28,
            r: 0,
            aMin: 0.14 + r() * 0.12,
            aMax: (noir ? 0.52 : 0.72) * (0.8 + r() * 0.2),
            tw: r() * 6.28,
            ws: 9e-4 + r() * 13e-4
          });
        }
        d.pas = FOND.pas;
        return;
      }
    }
    if (st === "plat") {
      const f = fondsDe(t, e), op = f.tuile.op ?? 0.62;
      d.tl = f.tuile.l * K;
      d.th = f.tuile.h * K;
      d.zoneHaut = f.tuile.zoneHaut || null;
      d.places = f.tuile.places.map((p) => {
        const taille = 24 * p.s * K, sp = aplat(p.n, pal.motif, taille, p.rot, op);
        return { sp, x: p.x * K + taille / 2 - sp.width / 2, y: p.y * K + taille / 2 - sp.height / 2 };
      });
      const tuile2 = toileHors(Math.max(1, Math.ceil(d.tl)), Math.max(1, Math.ceil(d.th)));
      const xt = tuile2.getContext("2d");
      for (const p of d.places) xt.drawImage(p.sp, p.x, p.y);
      d.motif = figer(tuile2);
      d.pas = pasDe(Math.hypot(0.014, 9e-3) * K / d.ech);
      return;
    }
    if (st === "etincelles") {
      for (let i = 0; i < 16; i++) d.objets.push({ s: eclat(), t: 14 + r() * 22, x: r() * 1300, y: r() * 820, v: 4e-3 + r() * 6e-3, r: 0, vr: 0, a: 0.55 + r() * 0.4, tw: r() * 6, ws: 15e-4 + r() * 2e-3 });
      d.pas = pasDe(Math.max(...d.objets.map((o) => o.v)) * 1.17 * d.w / 1280 / d.ech);
      return;
    }
    const sombre = sombreDe(t, e), sy = st === "bulles" ? [] : symbolesDe(t, e), nb = st === "bulles" ? 0 : 22;
    for (let i = 0; i < nb + 8; i++) {
      const bulle = i >= nb, prof = r(), nom = bulle ? "rond" : sy[i % sy.length];
      d.objets.push({
        s: cuire(nom, prof > 0.66 ? 1.2 : prof > 0.33 ? 2.4 : 3.6, pal.motif, pal.verre),
        t: bulle ? 18 + r() * 40 : 60 + r() * 80,
        x: (i % 6 + r()) * 1400 / 6 - 60,
        y: r() * 900,
        v: 0.01 + prof * 0.018,
        r: r() * 360,
        vr: (r() < 0.5 ? 1 : -1) * (4e-3 + r() * 6e-3),
        a: (sombre ? 0.12 : 0.2) + prof * (sombre ? 0.14 : 0.22)
      });
    }
    d.pas = pasDe(Math.max(...d.objets.map((o) => o.v)) * 1.17 * d.w / 1280 / d.ech);
  };
  const dessiner = (d, dt) => {
    const t = d.theme?.() || courant;
    if (!t) return;
    const e = espaceDeDecor(d), W = d.w, H = d.h;
    if (!W || !H) return;
    const K = d.apercu ? W / 1280 : innerHeight / 800 * d.ech, cle = `${t.id}|${e}|${W}x${H}|${typeof doux[t.id]}|${document.documentElement.dataset.pcvApparence}`;
    if (cle !== d.cle) {
      if (!d.apercu) d.hote.style.setProperty("--pcv-fond-page", `var(--pcv-fond-${e}-base)`);
      d.cle = cle;
      if (!d.off) {
        d.cv.width = W;
        d.cv.height = H;
      }
      const avant = d.objets, kAvant = d.K;
      preparer(d, t, e, K);
      d.K = K;
      d.W = W;
      d.H = H;
      reprendre(d, avant, kAvant);
      d.force = d.apercu ? 1 : +getComputedStyle(document.documentElement).getPropertyValue("--pcv-decor") || 1;
      if (d.off) fil.postMessage({ id: d.off, W, H, K, force: d.force, css: d.css, sens: d.sens, mouvement: d.mouvement, guirlande: d.guirlande, zoneHaut: d.zoneHaut, motif: d.motif, tl: d.tl, th: d.th, objets: d.objets });
    }
    if (!d.apercu && !d.hote.classList.contains("pcv-fond-vivant")) d.hote.classList.add("pcv-fond-vivant");
    if (d.css || d.off) return;
    peindre(d, dt);
  };
  const peindre = (d, dt) => {
    const x = d.x, W = d.W, H = d.H, K = d.K;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, W, H);
    x.globalAlpha = d.force;
    if (d.motif) {
      d.ox = ((d.ox || 0) + dt * 0.014 * K * d.sens[0]) % d.tl;
      d.oy = ((d.oy || 0) - dt * 0.015 * K * d.sens[1]) % d.th;
      const motif = x.createPattern(d.motif, "repeat");
      motif.setTransform(new DOMMatrix().translate(d.ox, -d.oy));
      x.fillStyle = motif;
      x.fillRect(0, 0, W, H);
      if (d.zoneHaut) {
        const [y0, y1] = d.zoneHaut, g = x.createLinearGradient(0, y0 * K, 0, y1 * K);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        x.save();
        x.globalCompositeOperation = "destination-out";
        x.globalAlpha = 1;
        x.fillStyle = g;
        x.fillRect(0, 0, W, y1 * K);
        x.restore();
      }
      return;
    }
    const k = W / 1280, m = d.mouvement;
    if (!m) {
      for (const o of d.objets) {
        o.x += o.v * dt * d.sens[0];
        o.y += o.v * dt * d.sens[1];
        o.r += o.vr * dt;
        if (o.x > 1350) o.x = -o.t;
        if (o.y < -o.t) o.y = 880;
        const T2 = o.t * k;
        x.save();
        x.globalAlpha = d.force * (o.tw === void 0 ? o.a : o.a * (0.5 + 0.5 * Math.sin(o.tw += dt * o.ws)));
        x.translate(o.x * k, o.y * k);
        x.rotate(o.r * Math.PI / 180);
        x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
        x.restore();
      }
      return;
    }
    const tps = d.tps = (d.tps || 0) + dt;
    if (m === "chute") {
      const brise = Math.max(0, Math.sin(tps * 24e-5) + 0.4 * Math.sin(tps * 61e-5) - 0.55);
      for (const o of d.objets) {
        o.y += o.v * dt;
        o.x += (Math.sin(tps * o.fr + o.ph) * o.amp + brise * 0.045 * o.prof) * dt;
        o.r += o.vr * dt;
        if (o.y > 860) {
          o.y = -60;
          o.x = (o.x + 373) % 1340 - 30;
        }
        if (o.x > 1350) o.x -= 1420;
        else if (o.x < -70) o.x += 1420;
        const T2 = o.t * k;
        x.save();
        x.globalAlpha = d.force * o.a;
        x.translate(o.x * k, o.y * k);
        x.rotate(o.r * Math.PI / 180);
        x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
        x.restore();
      }
      return;
    }
    if (m === "tourbillon") {
      for (const o of d.objets) {
        o.ang += o.va * dt;
        const resp = 1 + 0.05 * Math.sin(tps * o.bf + o.ph);
        o.x = o.cx + Math.cos(o.ang) * o.rx * resp;
        o.y = o.cy + Math.sin(o.ang) * o.ry * resp;
        o.r = o.r0 + Math.sin(tps * o.bf * 1.4 + o.ph) * 10;
        const T2 = o.t * k;
        x.save();
        x.globalAlpha = d.force * o.a;
        x.translate(o.x * k, o.y * k);
        x.rotate(o.r * Math.PI / 180);
        x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
        x.restore();
      }
      return;
    }
    if (m === "scintille") {
      for (const o of d.objets) {
        if (o.k === 0) {
          const p = 0.5 + 0.5 * Math.sin(o.tw += dt * o.ws), T2 = o.t * (0.9 + 0.16 * p) * k;
          x.save();
          x.globalAlpha = d.force * (o.aMin + (o.aMax - o.aMin) * p);
          x.translate(o.x * k, o.y * k);
          x.rotate(o.r * Math.PI / 180);
          x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
          x.restore();
        } else if (o.k === 1) {
          if (o.delai > 0) {
            o.delai -= dt;
            if (o.delai <= 0) {
              const nxt = () => (o.seed = Math.imul(o.seed, 1664525) + 1013904223 >>> 0) / 4294967296;
              o.sx = 120 + nxt() * 820;
              o.sy = 40 + nxt() * 220;
              const len = 260 + nxt() * 200, a = 0.28 + nxt() * 0.26;
              o.dx = Math.cos(a) * len;
              o.dy = Math.sin(a) * len;
              o.r = a;
              o.vie = 0;
            }
            continue;
          }
          o.vie += dt / o.dur;
          if (o.vie >= 1) {
            const nxt = () => (o.seed = Math.imul(o.seed, 1664525) + 1013904223 >>> 0) / 4294967296;
            o.delai = 6500 + nxt() * 7500;
            continue;
          }
          const T2 = o.t * k, th = T2 * (28 / 160);
          x.save();
          x.globalAlpha = d.force * o.a * Math.sin(o.vie * Math.PI);
          x.translate((o.sx + o.dx * o.vie) * k, (o.sy + o.dy * o.vie) * k);
          x.rotate(o.r);
          x.drawImage(o.s, -T2 * 0.85, -th / 2, T2, th);
          x.restore();
        } else {
          o.y += o.v * dt;
          o.x += Math.sin(tps * o.fr + o.ph) * o.amp * dt;
          o.r += o.vr * dt;
          if (o.y > 850) {
            o.y = -45;
            o.x = (o.x + 293) % 1320 - 20;
          }
          const T2 = o.t * k;
          x.save();
          x.globalAlpha = d.force * o.a;
          x.translate(o.x * k, o.y * k);
          x.rotate(o.r * Math.PI / 180);
          x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
          x.restore();
        }
      }
      return;
    }
    if (m === "guirlande") {
      if (d.guirlande) {
        const g = d.guirlande, pas = 1280 / g.n;
        x.save();
        x.globalAlpha = d.force;
        x.strokeStyle = g.fil;
        x.lineWidth = Math.max(1.2, 2.2 * K);
        x.beginPath();
        for (let i = 0; i < g.n; i++) {
          const x0 = i * pas * k, x1 = (i + 1) * pas * k;
          if (!i) x.moveTo(x0, g.y * K);
          x.quadraticCurveTo((x0 + x1) / 2, (g.y + g.amp * 2) * K, x1, g.y * K);
        }
        x.stroke();
        x.restore();
      }
      for (const o of d.objets) {
        if (o.k === 0) {
          o.y += o.v * dt;
          o.x += Math.sin(tps * o.fr + o.ph) * o.amp * dt;
          o.r = o.r0 + Math.sin(tps * o.fr * 0.8 + o.ph) * 12;
          if (o.y > 850) {
            o.y = -45;
            o.x = (o.x + 317) % 1260 + 10;
          }
          const T2 = o.t * k;
          x.save();
          x.globalAlpha = d.force * o.a;
          x.translate(o.x * k, o.y * k);
          x.rotate(o.r * Math.PI / 180);
          x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
          x.restore();
        } else {
          const onde = 0.48 + 0.52 * (0.5 + 0.5 * Math.sin(tps * 16e-4 - o.ph)), T2 = o.t * (0.94 + 0.12 * onde) * K;
          x.save();
          x.globalAlpha = d.force * o.a * onde;
          x.translate(o.x * k, o.y * K);
          x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
          x.restore();
        }
      }
      return;
    }
    if (m === "aurore") {
      x.save();
      x.globalCompositeOperation = "lighter";
      for (const o of d.objets) if (o.k === 0) {
        const resp = 0.76 + 0.24 * Math.sin(tps * o.br + o.ph), sw = o.s.width / o.n, sh = o.s.height;
        const bx = o.x * k, bw = o.w * k, by = o.y * K, bh = o.h * K;
        x.globalAlpha = d.force * o.a * resp;
        let x0 = Math.round(bx), y0 = by + (Math.sin(tps * o.w1 + o.ph) * o.a1 + Math.sin(tps * o.w2 + o.ph * 1.7) * o.a2) * K;
        for (let i = 0; i < o.n; i++) {
          const u1 = (i + 1) / o.n, x1 = Math.round(bx + bw * u1);
          const y1 = by + (Math.sin(u1 * o.f1 + tps * o.w1 + o.ph) * o.a1 + Math.sin(u1 * o.f2 + tps * o.w2 + o.ph * 1.7) * o.a2) * K;
          const dw = x1 - x0;
          if (dw > 0) {
            x.setTransform(1, (y1 - y0) / dw, 0, 1, x0, y0);
            x.drawImage(o.s, i * sw, 0, sw, sh, 0, 0, dw, bh);
          }
          x0 = x1;
          y0 = y1;
        }
      }
      x.restore();
      for (const o of d.objets) if (o.k === 1) {
        const p = 0.5 + 0.5 * Math.sin(o.tw += dt * o.ws), T2 = o.t * (0.88 + 0.2 * p) * k;
        x.save();
        x.globalAlpha = d.force * (o.aMin + (o.aMax - o.aMin) * p);
        x.translate(o.x * k, o.y * K);
        x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
        x.restore();
      }
      return;
    }
    if (m === "veillee") {
      for (const o of d.objets) {
        if (o.k === 0) {
          const u = (tps + o.dec) % o.cyc;
          if (u >= o.fin) continue;
          let v;
          if (u < 1400) {
            const s = u / 1400;
            v = s * s * (3 - 2 * s);
          } else if (u < o.eteint) v = 0.86 + 0.14 * Math.sin(tps * o.ws + o.ph);
          else {
            const s = 1 - (u - o.eteint) / (o.fin - o.eteint);
            v = s * s * (3 - 2 * s);
          }
          const T2 = o.t * (0.85 + 0.18 * v) * K;
          x.save();
          x.globalAlpha = d.force * o.a * v;
          x.translate(o.x * k, H - o.dy * K);
          x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
          x.restore();
        } else {
          const p = 0.5 + 0.5 * Math.sin(o.tw += dt * o.ws), T2 = o.t * (0.9 + 0.14 * p) * k;
          x.save();
          x.globalAlpha = d.force * (o.aMin + (o.aMax - o.aMin) * p);
          x.translate(o.x * k, o.y * K);
          x.drawImage(o.s, -T2 / 2, -T2 / 2, T2, T2);
          x.restore();
        }
      }
    }
  };
  const reprendre = (d, avant, kAvant) => {
    if (avant?.length === d.objets.length && avant[0]?.m === d.objets[0]?.m) d.objets.forEach((o, i) => {
      const a = avant[i];
      o.x = a.x;
      o.y = a.y;
      o.r = a.r;
      o.tw = a.tw;
      if (o.m) {
        o.ang = a.ang;
        o.vie = a.vie;
        o.delai = a.delai;
        o.seed = a.seed;
        o.sx = a.sx;
        o.sy = a.sy;
        o.dx = a.dx;
        o.dy = a.dy;
      }
    });
    if (kAvant) {
      d.ox = (d.ox || 0) * d.K / kAvant;
      d.oy = (d.oy || 0) * d.K / kAvant;
    }
  };
  const FOND = { pas: 33, pasMax: 66, avance: 12 };
  const SENS = [1, -0.6];
  const pasDe = (pxParMs) => (
    // (pixels de l'écran par ms, pas de la toile : en demi-résolution, le même pas visible)
    Math.min(FOND.pasMax, Math.max(FOND.pas, Math.floor(1 / pxParMs) || FOND.pas))
  );
  let boucleId = 0, attente = 0, derImage = 0;
  const filDuDecor = () => {
    const D = /* @__PURE__ */ new Map(), notes = [];
    let raf = 0, att = 0, der = 0, envoi = 0;
    const tour2 = (t) => {
      raf = 0;
      let actif = false, prochaine = Infinity, voulu = Infinity;
      const t0 = performance.now();
      for (const d of D.values()) {
        if (!d.vu || d.css || !d.W) continue;
        actif = true;
        const dt = Math.min(100, t - (d.der || t - d.pas));
        d.der = t;
        peindre(d, dt);
        prochaine = Math.min(prochaine, d.der + d.pas);
        voulu = Math.min(voulu, d.pas);
      }
      if (!actif) {
        der = 0;
        return;
      }
      notes.push([t + DECALAGE, voulu, der && t - der, performance.now() - t0]);
      der = t;
      if (t - envoi > 500) {
        envoi = t;
        postMessage(notes.splice(0));
      }
      att = setTimeout(() => {
        att = 0;
        raf = requestAnimationFrame(tour2);
      }, Math.max(0, prochaine - performance.now() - AVANCE));
    };
    onmessage = ({ data: n }) => {
      let d = D.get(n.id);
      if (n.toile) D.set(n.id, d = { cv: n.toile, x: n.toile.getContext("2d") });
      if (!d) return;
      if (n.fin) return void D.delete(n.id);
      const avant = d.objets, kAvant = d.K;
      Object.assign(d, n);
      if (n.objets) {
        reprendre(d, avant, kAvant);
        d.cv.width = d.W;
        d.cv.height = d.H;
        if (!d.css && d.W) peindre(d, 0);
      }
      if (!raf && !att) raf = requestAnimationFrame(tour2);
    };
  };
  let fil = null, nFil = 0;
  try {
    const url = URL.createObjectURL(new Blob([`"use strict"; const peindre = ${peindre}, reprendre = ${reprendre}, AVANCE = ${FOND.avance}, DECALAGE = performance.timeOrigin - ${performance.timeOrigin}; (${filDuDecor})();`], { type: "text/javascript" }));
    fil = new Worker(url);
    fil.onmessage = (e) => {
      for (const n of e.data) window.__pcvCharge?.noter(...n);
    };
    fins.push(() => {
      fil.terminate();
      URL.revokeObjectURL(url);
    });
  } catch (e) {
    fil = null;
  }
  const montrer = (d, pas) => {
    if (!pas) d.anim?.pause();
    if (d.off && d.montre !== pas) {
      d.montre = pas;
      fil.postMessage({ id: d.off, vu: !!pas, pas });
    }
  };
  const eteindre = (d) => {
    if (d.apercu) return;
    d.hote.classList.remove("pcv-fond-vivant");
    d.hote.style.removeProperty("--pcv-fond-page");
  };
  const boucle = (t) => {
    boucleId = 0;
    let actif = false, prochaine = Infinity, voulu = Infinity;
    const vivant = anime(), R = window.__pcvCharge?.reglage() || {}, t0 = performance.now();
    const sousMenu = /\bpcv-ouvert-(home|ar)\b/.test(document.body.className), lancement = window.__pcvLancement?.etat?.();
    const jeuDevant = window.__pcvJeuDevant === true;
    for (const d of decors) {
      if (!d.cv.isConnected) {
        d.taille.disconnect();
        decors.delete(d);
        eteindre(d);
        d.anim?.cancel?.();
        d.couche?.remove();
        if (d.off) fil.postMessage({ id: d.off, fin: true });
        continue;
      }
      if (sousMenu || jeuDevant || window.__pcvPresentation?.dessous?.(d.hote) || d.hote.closest("[data-pcvp-sous], [data-pcvc-sous]")) {
        d.vu = void 0;
        montrer(d, 0);
        continue;
      }
      const lancNeuf = d.hote.id === "pcv-lancement" && d.vu !== !d.hote.hidden;
      if (!window.__pcvGrilleBouge?.() && (t - d.verif > 500 && !window.__pcvLancement?.etat?.() || d.vu === void 0 || lancNeuf)) {
        d.verif = t;
        d.vu = vivant && visible(d.hote);
        d.ech = d.apercu ? 1 : R.fondEchelle || 1;
        d.w = Math.round(d.largeur * d.ech);
        d.h = Math.round(d.hauteur * d.ech);
        const p = !d.apercu && pleine(d.hote);
        if (p !== d.plein) {
          d.plein = p;
          d.cv.classList.toggle("pcv-fond-plein", p);
          d.cle = "";
        }
        d.cv.style.display = vivant || d.plein ? "" : "none";
        if (!vivant) {
          eteindre(d);
          if (d.off ? d.W !== 0 : d.cv.width) {
            d.cle = "";
            d.W = d.H = 0;
            if (d.off) fil.postMessage({ id: d.off, W: 0, H: 0, objets: [] });
            else d.cv.width = 0;
          }
        }
        if (d.couche) {
          d.couche.style.display = vivant ? "" : "none";
          if (d.vu) d.anim.play();
          else d.anim.pause();
        }
      }
      if (!d.vu || lancement && d.hote.id !== "pcv-lancement") {
        montrer(d, 0);
        continue;
      }
      if (d.css && d.cle) {
        dessiner(d, 0);
        continue;
      }
      const pas = Math.max(d.pas || FOND.pas, R.fondPas || 0);
      if (d.off) {
        dessiner(d, 0);
        montrer(d, pas);
        continue;
      }
      actif = true;
      {
        const dt = Math.min(100, t - (d.der || t - pas));
        d.der = t;
        dessiner(d, dt);
      }
      prochaine = Math.min(prochaine, d.der + pas);
      voulu = Math.min(voulu, pas);
    }
    if (actif) {
      window.__pcvCharge?.noter(t, voulu, t - derImage, performance.now() - t0);
      derImage = t;
    } else derImage = 0;
    if (decors.size && !boucleId) {
      const att = actif ? prochaine - performance.now() - FOND.avance : sousMenu ? 100 : 500;
      attente = setTimeout(() => {
        attente = 0;
        if (!boucleId) boucleId = requestAnimationFrame(boucle);
      }, Math.max(0, att));
    }
  };
  const relancer = () => {
    if (!boucleId) {
      clearTimeout(attente);
      attente = 0;
      boucleId = requestAnimationFrame(boucle);
    }
  };
  const verifier = () => {
    decors.forEach((d) => {
      d.cle = "";
      d.vu = void 0;
    });
    relancer();
  };
  const relire = () => {
    decors.forEach((d) => {
      d.vu = void 0;
    });
    relancer();
  };
  addEventListener("pcv-charge", relire);
  fins.push(() => {
    cancelAnimationFrame(boucleId);
    clearTimeout(attente);
    decors.forEach((d) => {
      d.taille.disconnect();
      d.anim?.cancel?.();
    });
    decors.clear();
    removeEventListener("pcv-charge", relire);
  });
  const monter = (hote2, o = {}) => {
    if (!hote2) return null;
    const dans2 = hote2.shadowRoot || hote2;
    for (const d2 of decors) if (d2.hote === hote2) {
      d2.taille.disconnect();
      montrer(d2, 0);
      d2.anim?.cancel?.();
      decors.delete(d2);
      if (d2.off) fil.postMessage({ id: d2.off, fin: true });
    }
    [...dans2.children].filter((c) => c.matches(".pcv-fond, .pcv-fond-motif")).forEach((c) => c.remove());
    const cv = document.createElement("canvas");
    cv.className = "pcv-fond";
    cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none";
    hote2.style.isolation = "isolate";
    dans2.prepend(cv);
    let off = 0;
    if (fil && cv.transferControlToOffscreen) try {
      const t = cv.transferControlToOffscreen();
      fil.postMessage({ id: off = ++nFil, toile: t }, [t]);
    } catch (e) {
      off = 0;
    }
    const d = { hote: hote2, cv, off, x: off ? null : cv.getContext("2d"), espace: o.espace, theme: o.theme, apercu: o.apercu, cle: "", verif: 0, der: 0 };
    d.largeur = d.hauteur = 0;
    d.taille = new ResizeObserver(([e]) => {
      if (!e) return;
      d.largeur = e.contentRect.width;
      d.hauteur = e.contentRect.height;
      d.vu = void 0;
      relancer();
    });
    d.taille.observe(cv);
    d.plein = !d.apercu && pleine(hote2);
    cv.classList.toggle("pcv-fond-plein", d.plein);
    decors.add(d);
    relancer();
    return d;
  };
  const monFond = (hote2, o) => {
    if (hote2 && ![...decors].some((d) => d.hote === hote2 && d.cv.isConnected)) monter(hote2, o);
  };
  monFond.pcvThemes = true;
  const MUSIQUES = {
    wiiu: {
      spotpass: ["streetpass"],
      accueil: ["wiiu-menu", "home-menu"],
      parametres: ["wiiu-parametres", "initial-setup"],
      boutique: ["wiiu-eshop", "eshop-main"],
      amis: ["wiiu-amis"],
      notifs: ["wiiu-notifications"],
      profil: ["wiiu-mii-maker", "mii-maker-main"],
      medias: ["wiiu-album"],
      place: ["wiiu-place"],
      themes: ["theme-shop"],
      badges: ["badge-arcade"]
    },
    "3ds": {
      spotpass: ["streetpass"],
      accueil: ["home-menu"],
      parametres: ["parametres-3ds", "initial-setup"],
      boutique: ["eshop-main"],
      amis: ["liste-amis"],
      notifs: ["notifications"],
      profil: ["mii-maker-main"],
      medias: ["appareil-photo"],
      place: ["streetpass"],
      themes: ["theme-shop"],
      badges: ["badge-arcade"]
    }
  };
  const piste = (nom) => {
    const f = pistes ? pistes.find((p) => p.replace(/\.[^.]+$/, "") === nom) : sysPresents?.has("sons/" + nom + ".mp3") && nom + ".mp3";
    return f ? "sons/" + f : null;
  };
  let demandee = null;
  const consoleDe = (t) => t?.sons || t?.famille;
  const familleSons = (t = courant) => window.__pcvFamilleSons ? window.__pcvFamilleSons(consoleDe(t)) : consoleDe(t);
  const DISQUE = "pcv-musique-disque", disque = () => String(lire(DISQUE, "theme"));
  const familleMusique = (t = courant, d = disque()) => d === "steamu" || d === "steamu-noel" ? null : window.__pcvSonsSysteme?.[d] ? d : consoleDe(t);
  let sysPresents = null, sysSource = null, sysEssai = 0, sysRelances = 0;
  const lireSys = () => {
    if (!window.__pcvSonsPresents || !sysSource && Date.now() - sysEssai < 5e3) return;
    const p = window.__pcvSonsPresents();
    if (p === sysSource) return;
    sysSource = p;
    sysEssai = Date.now();
    p.then((s) => {
      if (sysSource === p) {
        sysPresents = s;
        musique();
      }
    }, () => {
      if (sysSource !== p) return;
      sysSource = null;
      if (++sysRelances <= 30) {
        sysEssai = 0;
        setTimeout(musique, 1e3);
      }
    });
  };
  const systeme = (chemin) => chemin && sysPresents?.has("sons/" + chemin) ? "sons/" + chemin : null;
  const ECRANS_SONS = {
    "garde-robe": ['pcv-miimaker[data-ecran="editeur"][data-cat="tenue"]'],
    "miimaker-editeur": ['pcv-miimaker[data-ecran="editeur"]'],
    miimaker: ["pcv-miimaker"],
    perso: ["pcv-deco"],
    connexion: ["pcv-connexion"],
    "boutique-attente": ['pcv-lancement[data-appli="eshop"]:not(.pret)'],
    "boutique-souhaits": ['pcv-eshop-unifie[data-ecran="souhaits"]'],
    // (31/10, l'auteur) l'écran de bienvenue des nouveautés (bienvenue.js) : une appli à lui, la musique des Notifications
    // (la Wii U et la 3DS n'ont pas de musique de nouveautés, seulement le jingle « nouveauté » de la 3DS, joué à l'arrivée : musique())
    "notifs-bienvenue": ["pcv-bienvenue"],
    // (12/11, l'auteur) le guide de démarrage, qui est aussi le Mode d'emploi du menu HOME (bienvenue.js) : une musique à lui
    guide: ["pcv-bienvenue.guide"]
  }, PAGES_SONS = ["telechargements", "boutique-reglages", "parametres-controle-parental", "lancement", "accueil-repos", "parametres-internet"];
  const tirages = {};
  const JINGLES = ["boutique-attente", "lancement"];
  const familleEcran = (e, t, d) => JINGLES.includes(e) ? familleSons(t) : familleMusique(t, d);
  const sysMusique = (e, t, d) => {
    const f = window.__pcvSonsSysteme?.[familleEcran(e, t, d)], h = f?.hasard?.[e];
    if (h?.length && h.every(systeme)) return "sons/" + (h.includes(tirages[e]) ? tirages[e] : tirages[e] = h[Math.floor(Math.random() * h.length)]);
    return systeme(window.__pcvVariante?.(f?.variantes?.[e]?.filter(systeme))) || systeme(f?.musiques?.[e]) || f?.replis?.[e]?.map(systeme).find(Boolean) || null;
  };
  let annivJour = "", annivOui = false;
  const anniversaire = () => {
    const d = window.__pcvDateEssai || /* @__PURE__ */ new Date();
    if (d.toDateString() === annivJour) return annivOui;
    annivJour = d.toDateString();
    const a = window.__pcvMiiBase?.moi?.()?.anniversaire;
    return annivOui = !!a && a.mois === d.getMonth() + 1 && a.jour === d.getDate();
  };
  const annivRelire = () => {
    annivJour = "";
  };
  window.addEventListener("pcv-mii-base", annivRelire);
  fins.push(() => window.removeEventListener("pcv-mii-base", annivRelire));
  const musiqueDe = (page, t = courant, d = disque()) => {
    const sys = window.__pcvSonsSysteme?.[familleMusique(t, d)]?.musiques;
    const e = ESPACES[page] || ECRANS_SONS[page] || PAGES_SONS.includes(page) ? page : espaceDePage(page);
    if (!e || !t) return void 0;
    const pack = () => window.__pcvPackMusique?.(e, t.ambiance), parent = e.replace(/-[^-]*$/, "");
    if (!ESPACES[e]) return sysMusique(e, t, d) || (parent !== e && (ESPACES[parent] || ECRANS_SONS[parent]) ? musiqueDe(parent, t, d) : pack() || musiqueDe(espaceDePage(e) || "accueil", t, d));
    if (e === "accueil" && anniversaire()) {
      const a = sysMusique("accueil-anniversaire", t, d);
      if (a) return a;
    }
    const noelPlace = e === "place" && d !== "aucune" && window.__pcvEvenements?.actif("noel");
    if ((d === "steamu-noel" && e === "accueil" || (d === "steamu-noel" || noelPlace) && e === "place") && (e === "accueil" || !demandee || /^place(-2|-visiteur|-bienvenue)?$/.test(demandee))) return "@steamu/noel-" + e + ".ogg";
    const imp = /^importe:/.test(d) && importes.find((x) => x.id === d), m = imp ? imp.musiques : d === "theme" || /^importe:/.test(d) ? t.musiques : null;
    const propre = m?.[e] ?? (["bibliotheque", "fiche"].includes(e) ? m?.accueil : void 0);
    if (propre) return propre;
    if (["place", "badges"].includes(e) && demandee === false) return null;
    if (["place", "badges"].includes(e) && demandee) {
      const d2 = sys && demandee in sys ? systeme(sys[demandee]) : piste(demandee) || (demandee.includes("/") ? "sons/" + demandee + ".mp3" : null);
      if (d2) return d2;
    }
    const c = sysMusique(e, t, d) || sys && (MUSIQUES[window.__pcvSonsSysteme?.[d] ? d : t.famille]?.[e] || []).map(piste).find(Boolean) || pack();
    if (c) return c;
    return e === "accueil" ? null : musiqueDe("accueil", t, d);
  };
  window.__pcvMusiquePrete = (demande) => {
    const avant = demandee;
    demandee = demande;
    const c = musiqueDe("place");
    demandee = avant;
    urlDe(c);
  };
  const L = window.__pcvThemesLecteurs ||= [new Audio(), new Audio()];
  L.forEach((a) => {
    a.loop = true;
    a.preload = "auto";
    if (a.paused) a.volume = 0;
  });
  const etat = window.__pcvThemesMusique ||= { actif: 0, enCours: null, positions: {}, jeton: 0 };
  const cibles = /* @__PURE__ */ new Map(), FONDU = 300;
  let attenuation = 1, attenuationFete = 1;
  const ATTENUATION_VIDEO = 0.06;
  const volMusique = () => lire("pcv-volume-musique", 0.3) * attenuation * attenuationFete;
  let fonduId = 0;
  const viser = (a, v) => {
    cibles.set(a, v);
    if (!fonduId) fonduId = setInterval(() => {
      for (const [l, c] of cibles) {
        const pas = 50 / FONDU * Math.max(0.05, volMusique());
        l.volume = Math.max(0, Math.min(1, l.volume + Math.sign(c - l.volume) * Math.min(pas, Math.abs(c - l.volume))));
        if (Math.abs(l.volume - c) < 1e-3) {
          cibles.delete(l);
          if (c === 0) {
            l.pause();
          }
        }
      }
      if (!cibles.size) {
        clearInterval(fonduId);
        fonduId = 0;
      }
    }, 50);
  };
  fins.push(() => {
    clearInterval(fonduId);
    fonduId = 0;
    for (const [l, c] of cibles) if (c === 0) l.pause();
  });
  const changer = async (chemin) => {
    if (chemin === etat.enCours) {
      const a = L[etat.actif];
      if (!chemin || etat.charge || a.dataset.chemin !== chemin) return;
      for (const b of L) if (b !== a && !b.paused && cibles.get(b) !== 0) viser(b, 0);
      if (a.paused) a.play().catch(() => {
      });
      const v = volMusique();
      if ((cibles.has(a) ? cibles.get(a) : a.volume) !== v) viser(a, v);
      return;
    }
    const j = ++etat.jeton;
    etat.enCours = chemin;
    etat.charge = false;
    for (const a of L) {
      if (a.dataset.chemin && !a.paused) etat.positions[a.dataset.chemin] = a.currentTime;
      if (!a.paused) viser(a, 0);
    }
    if (!chemin) return;
    etat.charge = true;
    const u = await urlDe(chemin);
    if (j !== etat.jeton) return;
    if (jingle) {
      await jingle;
      if (j !== etat.jeton) return;
    }
    if (silenceJusqua > Date.now()) {
      await new Promise((ok) => setTimeout(ok, silenceJusqua - Date.now()));
      if (j !== etat.jeton) return;
    }
    etat.charge = false;
    if (!u) return;
    const neuf = L.find((a) => a.dataset.chemin === chemin) || L.find((a) => a.paused) || (L[0].volume <= L[1].volume ? L[0] : L[1]);
    etat.actif = L.indexOf(neuf);
    if (neuf.dataset.chemin !== chemin) {
      neuf.pause();
      neuf.src = u;
      neuf.dataset.chemin = chemin;
    }
    if (neuf.paused || !(chemin in etat.positions)) try {
      neuf.currentTime = etat.positions[chemin] || 0;
    } catch (e) {
    }
    if (neuf.paused) neuf.volume = 0;
    neuf.play().catch(() => {
    });
    viser(neuf, volMusique());
  };
  let mediasMuets = false;
  const suivreMedias = setInterval(async () => {
    let v = false;
    try {
      const a = O.SteamUIStore?.MainRunningApp?.appid;
      if (a) {
        const l = (await appeler("lecteurs").catch(() => null) || []).filter((x) => O.__pcvMemeJeu?.(x.jeu, a));
        v = l.length > 0 && !l.some((x) => x.statut === "Playing");
      }
    } catch (e) {
    }
    if (v !== mediasMuets) {
      mediasMuets = v;
      musique();
    }
  }, 2e3);
  fins.push(() => clearInterval(suivreMedias));
  const jeuEnCours = () => {
    try {
      return !!O.SteamUIStore?.MainRunningApp && !O.__pcvJeuEnPause?.() && !mediasMuets;
    } catch (e) {
      return false;
    }
  };
  const ouvertEl = (id) => {
    const el = document.querySelector("#" + id);
    return !!el && !el.hidden && (!el.matches(".pcv-panneau, .pcvth-hote") || el.classList.contains("on")) && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  };
  const espaceActuel = () => {
    if (document.body.classList.contains("pcv-compte-ouvert")) return "connexion";
    if (avantConnexion) return null;
    if (ouvert && !essai) return "themes";
    if (ouvertEl("pcv-lancement.jeu") && sysMusique("lancement")) return "lancement";
    for (const e of ["boutique-attente", "boutique-souhaits", "guide", "notifs-bienvenue"]) if (ECRANS_SONS[e].some(ouvertEl)) return e;
    for (const e of ["themes", "badges", "place", "profil", "spotpass", "notifs", "amis", "boutique", "medias", "parametres"]) if ((!essai || e !== "themes") && ESPACES[e].hotes.some(ouvertEl)) return e;
    for (const e in ECRANS_SONS) if (ECRANS_SONS[e].some(ouvertEl)) return e;
    const p = document.body.dataset.pcvPage;
    if (p === "parametres") {
      const route = (/\/settings\/([^/]+)/.exec(window.__pcvBridge?.page?.() || O.location?.pathname || "") || [])[1], R = window.__pcvReglages?.PAGES || {};
      if (route && route === R.eshop) return "boutique-reglages";
      if (route && route === R["controle-parental"]) return "parametres-controle-parental";
      if (route && route === R.internet) return "parametres-internet";
    }
    return PAGES_SONS.includes(p) ? p : espaceDePage(p);
  };
  let silenceJusqua = 0, jingle = null;
  const attendreJingle = (son2) => {
    const p = Promise.resolve(son2).then((d) => {
      if (jingle === p) silenceJusqua = Date.now() + (Number(d) || 0) * 1e3 + (d ? 60 : 0);
    });
    jingle = p;
    for (const a of L) if (!a.paused) {
      if (a.dataset.chemin) etat.positions[a.dataset.chemin] = a.currentTime;
      cibles.delete(a);
      a.pause();
    }
    etat.enCours = void 0;
  };
  const REPOS_MS = 6e4;
  let derniereTouche = Date.now();
  let ecoute = null;
  let prechargee = null, ecranSon = null;
  const musique = () => {
    lireSys();
    if (!courant || !ressourcesPretes || !sysPresents) return;
    let neuve = false;
    const ec = espaceActuel();
    if (ec !== ecranSon) {
      const avant = ecranSon;
      ecranSon = ec;
      delete tirages[avant];
      neuve = ec !== "accueil" && String(ec).split("-")[0] !== String(avant).split("-")[0];
      const vol = +lire("pcv-bruitages", 1) || 0;
      if (avant === "boutique-attente" && ec === "boutique") attendreJingle(vraiSon("pret", vol, true));
      else if (!window.__pcvBienvenue?.decouverte?.() && ec === "notifs-bienvenue") attendreJingle(monSon("nouveaute", true));
      else {
        son("ouverture");
        const o = window.__pcvSonsSysteme?.[familleSons()]?.bruitages?.[ec]?.ouverture;
        if (vol > 0 && o?.d && systeme(o.f)) silenceJusqua = Date.now() + o.d * 1e3;
      }
    }
    const fs = familleSons();
    if (fs !== prechargee && window.__pcvPrechargerSons) {
      prechargee = fs;
      window.__pcvPrechargerSons(fs);
    }
    const libre = !document.hidden && (!jeuEnCours() || ec === "lancement") && (!document.body.classList.contains("pcv-ouvert-home") || O.__pcvJeuEnPause?.()) && (ec !== "accueil" || window.__pcvDemarrage?.connexionPassee?.() !== false) && !window.__pcvDemarrage?.video?.();
    const voulu = !libre || ec === null ? null : ecoute !== null ? ecoute : !lire("pcv-musique", true) || window.__pcvModes?.coupe("musique") ? null : musiqueDe(ec === "accueil" && Date.now() - derniereTouche > REPOS_MS ? "accueil-repos" : ec);
    if (voulu !== void 0) changer(voulu);
    if (neuve) {
      const a = musiqueDe("accueil");
      for (const c in etat.positions) if (c !== a) delete etat.positions[c];
    }
  };
  const maMusique = (p) => {
    demandee = p === false ? false : p || null;
    musique();
  };
  const toucheRepos = () => {
    const repos = Date.now() - derniereTouche > REPOS_MS;
    derniereTouche = Date.now();
    if (repos) musique();
  };
  for (const ev of avantConnexion ? [] : ["vgp_onbuttondown", "keydown", "pointerdown"]) {
    addEventListener(ev, toucheRepos, true);
    fins.push(() => removeEventListener(ev, toucheRepos, true));
  }
  maMusique.pcvThemes = true;
  let sonOrigine = null;
  let espaceSon = { t: -1e9, e: "" };
  const espaceBruitage = () => {
    const t = performance.now();
    if (t - espaceSon.t > 250) espaceSon = { t, e: espaceActuel() };
    return espaceSon.e;
  };
  const vraiSon = (nom, vol, attendre = false) => {
    if (attendre && vol > 0 && !sysPresents) {
      lireSys();
      if (sysSource) return sysSource.then(() => vraiSon(nom, vol, attendre), () => false);
    }
    const b = window.__pcvSonsSysteme?.[familleSons()]?.bruitages;
    if (!b) return false;
    const e = attendre ? espaceActuel() : espaceBruitage();
    for (const n of [nom, ...window.__pcvSonsProches?.[nom] || []]) {
      const s = b[e]?.[n] || b.commun?.[n];
      if (s && sysPresents?.has("sons/" + (s.f || s))) return vol > 0 ? window.__pcvEchantillon?.(s, vol, attendre) : false;
    }
    return false;
  };
  const lanceeParLaMusique = (nom) => {
    if (nom !== "lance" || !lire("pcv-musique", true)) return false;
    const l = document.getElementById("pcv-lancement"), e = l?.classList.contains("jeu") ? "lancement" : l?.dataset.appli === "eshop" ? "boutique-attente" : null;
    return !!e && !!window.__pcvSonsSysteme?.[familleEcran(e)]?.chargements?.includes(e) && !!sysMusique(e);
  };
  const monSon = (nom, attendre = false) => {
    const vol = +lire("pcv-bruitages", 1) || 0;
    if (vol <= 0 || lanceeParLaMusique(nom)) return false;
    const vrai = vraiSon(nom, vol, attendre);
    return vrai?.then ? vrai.then((d) => d || sonOrigine?.(nom, attendre) || false) : vrai || sonOrigine?.(nom, attendre) || false;
  };
  monSon.pcvThemes = true;
  const pictoReg = (d) => `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#5b6676" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const APPARENCES = { clair: Tr("themes.app_clair"), gris: Tr("themes.app_gris"), noir: Tr("themes.app_noir"), auto: Tr("themes.app_auto") };
  const REGLAGES = [
    { cle: "pcv-volume-musique", def: 0.3, ic: pictoReg('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'), nom: Tr("themes.reg.volume"), niveaux: [0.15, 0.3, 0.5, 0.75], noms: ["themes.niv.faible", "themes.niv.moyen", "themes.niv.fort", "themes.niv.tres_fort"] },
    { cle: "pcv-bruitages", def: 1, ic: pictoReg('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'), nom: Tr("themes.reg.bruitages"), niveaux: [0, 0.4, 0.7, 1], noms: ["themes.niv.coupes", "themes.niv.faible", "themes.niv.moyen", "themes.niv.fort"] },
    { cle: "pcv-fond-anime", def: true, ic: pictoReg('<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'), nom: Tr("themes.reg.fond_anime"), val: (v) => v ? Tr("steamu.app.oui") : Tr("steamu.app.non"), suivant: (v) => !v },
    // l'apparence (apparence.js) : Clair, Gris, Noir ou Automatique (sa règle : onglet SteamU des Paramètres)
    {
      cle: "pcv-apparence",
      def: "clair",
      ic: pictoReg('<path d="M12 3a9 9 0 1 0 0 18z" fill="currentColor"/><circle cx="12" cy="12" r="9"/>'),
      nom: Tr("themes.reg.apparence"),
      eff: (v) => courant?.sombreSeul && v === "clair" ? "gris" : v,
      val(v) {
        return APPARENCES[this.eff(v)] || APPARENCES.clair;
      },
      choix: () => Object.keys(APPARENCES),
      nomChoix: (c) => Tr("steamu.app." + c),
      grises: () => courant?.sombreSeul ? [0] : void 0,
      note: () => courant?.sombreSeul ? Tr("steamu.app.info.sombre_seul") : ""
    },
    // bruitages (sons.js, __pcvSonsReglage) : le pack SteamU, ou les vrais sons de la console de la famille du thème (repli sur le
    // pack, emplacement par emplacement) ; « theme » par défaut : la console si ses sons sont importés, sinon SteamU.
    // (12/11, l'auteur) les bruitages seulement : la musique vient du disque (ligne Musique, plus bas)
    {
      cle: "pcv-sons-famille",
      def: "theme",
      nom: Tr("themes.reg.sons"),
      get bulle() {
        return window.__pcvSonsReglage?.nom(consoleDe(courant));
      },
      ic: pictoReg('<path d="M3.5 12h1.5M7.5 8.5v7M11.5 5v14M15.5 8v8M19.5 10.5v3"/>'),
      val: (v) => window.__pcvSonsReglage?.val(v, consoleDe(courant)) ?? "SteamU",
      suivant: (v) => window.__pcvSonsReglage?.suivant(v, consoleDe(courant)) ?? v,
      choix: () => window.__pcvSonsReglage?.choix() || [],
      nomChoix: (c) => window.__pcvSonsReglage?.val(c, consoleDe(courant)) ?? c
    },
    // (12/11, l'auteur) la musique : le disque mis (ou Aléatoire) ; A ouvre l'onglet Musiques sur lui, pas de seconde liste
    {
      cle: DISQUE,
      def: "theme",
      nom: Tr("themes.reg.disque"),
      ic: pictoReg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>'),
      val: () => MUS_ALEA.actif() ? Tr("themes.aleatoire") : disqueMis().nom,
      ouvrir: () => allerAuxMusiques()
    }
  ];
  const PLAQUE = { cote: 30, haut: -12, bas: -10, rayon: 30, fondu: 18 };
  const GRILLE_THEMES = { largeur: 568, colonnes: 4 };
  const CSS = `
    
    .pcvth-hote { --pcv-themes-entete: ${U(98)}; position: fixed; inset: var(--pcv-themes-entete) 0 0 0; z-index: 8600; background: var(--pcv-fond-page); }
    .pcvth-hote.on { transform: none; } .pcvth-hote:not(.on) { display: none; }
    
    .pcvth-essai { background: transparent !important; }
    .pcvth-essai > :is(.pcv-fond, .pcv-fond-motif) { display: none; }
    
    .pcv-fond-motif.pcv-fond-plein { position: fixed !important; }
    canvas.pcv-fond.pcv-fond-plein { position: fixed !important; inset: 0 !important; background: linear-gradient(transparent, transparent), var(--pcv-fond-page); }
    
    html[data-pcv-plaque] #pcv-console:not(.dans-dossier) .zone {
      -webkit-mask: linear-gradient(to right, transparent ${U(PLAQUE.cote)}, #000 ${U(PLAQUE.cote + PLAQUE.fondu)}, #000 calc(100% - ${U(PLAQUE.cote + PLAQUE.fondu)}), transparent calc(100% - ${U(PLAQUE.cote)})); }
    html[data-pcv-plaque] #pcv-console::before { content: ""; position: absolute; z-index: 0;  left: ${U(PLAQUE.cote)}; right: ${U(PLAQUE.cote)};
      top: calc(var(--pcv-zone-haut) + ${U(PLAQUE.haut)}); height: calc(var(--pcv-zone-h) - ${U(PLAQUE.haut + PLAQUE.bas)});
      border-radius: ${U(PLAQUE.rayon)}; background: var(--pcv-plaque, none); pointer-events: none; transition: opacity .25s;
      box-shadow: 0 0 0 ${U(2)} rgba(255,255,255,.55), 0 0 ${U(40)} ${U(4)} color-mix(in srgb, var(--pcv-accent) 55%, transparent), 0 ${U(16)} ${U(40)} rgba(0,0,0,.28); }
    html[data-pcv-plaque] #pcv-console.dans-dossier::before { opacity: 0; }
    .pcvth { position: absolute; inset: 0; z-index: 2; font-family: var(--pcv-police); color: var(--pcv-texte); user-select: none; -webkit-user-select: none; isolation: isolate; }
    .pcvth * { box-sizing: border-box; }
    .pcvth .pf { cursor: pointer; transition: transform .1s, box-shadow .1s; }
    .pcvth .sel:not(.pcv-choix-relief):not(.carte) { box-shadow: 0 0 0 ${U(4)} var(--pcv-anneau-c), 0 0 0 ${U(9)} var(--pcv-cyan-plein), 0 ${U(10)} ${U(24)} rgba(0,0,0,.22) !important; transform: scale(1.04); z-index: 2; }
    .pcvth .onglets { position: absolute; left: 50%; transform: translateX(-50%); width: max-content; max-width: calc(100% - ${U(48)}); top: ${U(10)}; height: ${U(56)}; display: flex; align-items: center; justify-content: center; gap: var(--pcv-ecart-choix); padding: ${U(4)}; border-radius: ${U(28)};
      background: var(--pcv-verre); box-shadow: var(--pcv-reflet), var(--pcv-ombre); }
    .pcvth .onglets b { height: ${U(48)}; padding: 0 ${U(11)}; border-radius: ${U(20)}; display: flex; align-items: center; gap: ${U(6)}; font-size: ${U(15)}; font-weight: 800; white-space: nowrap; }
    .pcvth .onglets b small { min-width: ${U(20)}; height: ${U(20)}; padding: 0 ${U(5)}; border-radius: ${U(10)}; background: rgba(120,135,155,.16); font-size: ${U(11)}; font-weight: 900; display: flex; align-items: center; justify-content: center; }
    
    .pcvth .onglets .defile { position: relative; flex: 0 1 auto; min-width: 0; display: flex; align-items: center; gap: var(--pcv-ecart-choix); overflow-x: auto; scrollbar-width: none; touch-action: pan-x; scroll-behavior: smooth;
      padding: ${U(12)} ${U(26)}; margin: ${U(-12)} 0; }
    .pcvth .onglets .defile.deborde { -webkit-mask: linear-gradient(90deg, transparent, #000 ${U(14)}, #000 calc(100% - ${U(14)}), transparent); mask: linear-gradient(90deg, transparent, #000 ${U(14)}, #000 calc(100% - ${U(14)}), transparent); }
    .pcvth .onglets .defile::-webkit-scrollbar { display: none; }
    .pcvth .onglets [data-eshop] { flex: none; margin-left: ${U(6)}; color: var(--pcv-cyan-plein); } .pcvth .onglets [data-eshop] svg { width: ${U(22)}; height: ${U(22)}; }
    .pcvth .onglets b.actif { background: var(--pcv-cyan); color: var(--pcv-sur-accent); }   
    .pcvth .onglets b.actif small { background: rgba(255,255,255,.22); }
    .pcvth .onglets.vers-eshop b.actif { background: none; color: inherit; } .pcvth .onglets.vers-eshop b.actif small { background: rgba(120,135,155,.16); }
    .pcvth .onglets b.sel { transform: none; background: var(--pcv-cyan-plein); color: var(--pcv-sur-accent); }
    .pcvth .etagere { position: absolute; left: calc(${U(64)} - var(--pcv-marge-ombre)); top: ${U(80)}; width: calc(${U(GRILLE_THEMES.largeur)} + 2 * var(--pcv-marge-ombre)); bottom: ${U(80)}; overflow-y: auto; overflow-x: hidden; padding: ${U(56)} var(--pcv-marge-ombre) ${U(40)};
      
      scroll-padding: ${U(56)} 0 ${U(40)}; scrollbar-width: none; touch-action: pan-y; -webkit-mask: linear-gradient(180deg, transparent, #000 ${U(16)}, #000 calc(100% - ${U(30)}), transparent); }
    .pcvth .etagere::-webkit-scrollbar { display: none; }
    .pcvth .chapeau { margin: 0 ${U(6)} ${U(14)}; font-size: ${U(16)}; font-weight: 800; color: var(--pcv-texte2); }
    .pcvth .chapeau:empty { display: none; }
    .pcvth .rail { position: relative; display: grid; grid-template-columns: repeat(var(--pcv-themes-colonnes), calc(var(--u) * var(--c))); justify-content: center; gap: calc(var(--u) * var(--g) * 2); }
    .pcvth .carte { position: relative; min-width: 0; text-align: center; }
    .pcvth .carte .vig { position: relative; width: 100%; aspect-ratio: 1; border-radius: var(--pcv-tuile-rayon); background: var(--pcv-theme-fond); box-shadow: var(--pcv-tuile-ombre); transition: transform .1s; }
    .pcvth .carte.sel { z-index: 3; }
    .pcvth .carte.sel .vig { transform: scale(var(--sk, var(--pcv-tuile-grandit))); box-shadow: 0 0 0 ${U(4)} var(--pcv-anneau-c), 0 0 0 ${U(9)} var(--pcv-cyan-plein), 0 ${U(10)} ${U(24)} rgba(0,0,0,.22); }
    .pcvth .vig .note { position: absolute; left: ${U(6)}; bottom: ${U(6)}; z-index: 2; width: ${U(24)}; height: ${U(24)}; border-radius: 50%; background: var(--pcv-lisere); color: var(--pcv-texte); display: grid; place-items: center; font-weight: 900; font-size: ${U(14)}; box-shadow: var(--pcv-ombre); }
    .pcvth .vig .note svg { width: 62%; height: 62%; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }   
    
    .pcvth .vig .note.marque { bottom: auto; top: ${U(6)}; }
    .pcvth .vig.alea { background: none; box-shadow: none; --pcv-relief-taille: calc(var(--u) * var(--c)); }
    
    .pcvth .vig.disque { background: var(--pcv-verre); }
    .pcvth .dq { position: absolute; inset: 15%; border-radius: 50%; background: var(--dq); box-shadow: inset 0 0 0 ${U(3)} rgba(255,255,255,.35), 0 ${U(3)} ${U(6)} rgba(0,0,0,.15); }
    .pcvth .dq > i { position: absolute; inset: 20%; border-radius: 50%; background: var(--dq-et); }
    .pcvth .dq > i::after { content: ""; position: absolute; inset: 30%; border-radius: 50%; background: var(--pcv-creux); }
    
    .pcvth .vig.disque .dq { inset: auto; right: 5%; top: 17%; width: 66%; height: 66%; }
    .pcvth .pochette { position: absolute; left: 9%; top: 14%; width: 72%; height: 72%; border-radius: 7%; background: var(--po); box-shadow: 0 ${U(3)} ${U(8)} rgba(0,0,0,.22), inset 0 0 0 ${U(1)} var(--pcv-bord);
      display: grid; place-items: center; overflow: hidden; }
    
    .pcvth .pochette.scellee { left: 14%; }
    .pcvth .pochette.scellee::after { content: ""; position: absolute; inset: 0; pointer-events: none;
      background: linear-gradient(118deg, transparent 28%, rgba(255,255,255,.38) 40%, transparent 50%, transparent 66%, rgba(255,255,255,.2) 73%, transparent 80%); }
    .pcvth .pochette > b { width: 46%; height: 46%; border-radius: 50%; background: var(--pcv-carte); color: var(--dq); display: grid; place-items: center; box-shadow: var(--pcv-ombre); }
    .pcvth .pochette > b:not(.logo) > svg { width: 62%; height: 62%; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
    
    .pcvth .pochette > b.logo, .pcvth .platine em > b.logo { width: 84%; height: auto; padding: 9% 8%; border-radius: ${U(8)}; color: var(--pcv-texte); display: grid; place-items: center; }
    .pcvth .pochette > b.logo > svg, .pcvth .platine em > b.logo > svg { width: 100%; height: auto; max-height: ${U(26)}; }
    
    
    .pcvth :is(.pochette, .platine em) > b.logo.logo:has(.pcv-logo-steamu) { width: auto; padding: 0; background: none; box-shadow: none; font-size: calc(${U(14)} * var(--c, 1) / var(--c0, 1)); }
    .pcvth .platine em > b.logo.logo:has(.pcv-logo-steamu) { font-size: ${U(11)}; }
    .pcvth :is(.pochette, .platine em) > b.logo .pcv-logo-steamu svg { max-height: none; }
    .pcvth :is(.pochette, .platine em) > b.logo.mot { font-size: ${U(13)}; font-weight: 900; white-space: nowrap; }
    .pcvth .platine em { position: absolute; left: 30%; right: 30%; top: 27%; display: grid; place-items: center; font-style: normal; }
    .pcvth .platine em > b.logo { width: 100%; padding: 6% 8%; box-shadow: var(--pcv-ombre); background: var(--pcv-carte); }
    .pcvth .pochette > b.palette > svg { fill: currentColor; stroke: none; }
    .pcvth .pochette > b.barre::after { content: ""; position: absolute; width: 40%; height: ${U(3)}; border-radius: ${U(2)}; background: var(--pcv-texte2); transform: rotate(-45deg); }
    
    .pcvth .ecran.joue .platine { animation: pcvthTourne 4s linear infinite; }
    
    .pcvth .act.joue { color: var(--pcv-cyan-plein); box-shadow: var(--pcv-reflet), var(--pcv-ombre), inset 0 0 0 ${U(3)} var(--pcv-cyan-plein); }
    .pcvth .act .onde { display: none; gap: ${U(3)}; align-items: flex-end; height: ${U(18)}; }
    .pcvth .act.joue .onde { display: flex; }
    .pcvth .act .onde b { width: ${U(4)}; height: 100%; border-radius: ${U(2)}; background: currentColor; transform-origin: bottom; animation: pcvthEq .8s ease-in-out infinite alternate; }
    .pcvth .act .onde b:nth-child(2) { animation-delay: -.3s; } .pcvth .act .onde b:nth-child(3) { animation-delay: -.55s; }
    @keyframes pcvthTourne { to { transform: rotate(1turn); } }
    .pcvth .carte.absent .vig { opacity: .5; }
    .pcvth .vig .apercu { position: absolute; inset: 24%; display: grid; grid-template-columns: repeat(2, 1fr); gap: 14%; }
    .pcvth .vig .apercu i { border-radius: 22%; background: var(--pcv-theme-accent); box-shadow: var(--pcv-reflet); }
    .pcvth .vig .apercu i:nth-child(2), .pcvth .vig .apercu i:nth-child(3) { background: var(--pcv-lisere); }
    .pcvth .carte .nm { display: flex; align-items: center; justify-content: center; height: ${U(38)}; font-size: ${U(15)}; font-weight: 900; white-space: nowrap; }
    .pcvth .carte .nm span { overflow: hidden; text-overflow: ellipsis; }
    .pcvth .petites .carte .nm { display: none; }
    .pcvth .carte.porte .vig::after { content: "\u2713"; position: absolute; z-index: 3; right: ${U(-5)}; top: ${U(-5)}; width: ${U(26)}; height: ${U(26)}; border-radius: 50%; background: var(--pcv-vert); color: var(--pcv-sur-accent);
      display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: ${U(16)}; box-shadow: 0 0 0 ${U(3)} var(--pcv-lisere); }
    .pcvth .vide { grid-column: 1 / -1; padding: ${U(22)} ${U(24)}; border-radius: ${U(22)}; background: var(--pcv-verre); box-shadow: var(--pcv-reflet), var(--pcv-ombre); font-size: ${U(16)}; font-weight: 800; line-height: 1.5; }
    .pcvth .vide b { display: block; font-size: ${U(19)}; margin-bottom: ${U(6)}; }
    .pcvth .vide code { font: 800 ${U(14)} var(--pcv-police); padding: ${U(2)} ${U(8)}; border-radius: ${U(8)}; background: rgba(120,135,155,.14); }
    .pcvth .vitrine { position: absolute; left: ${U(676)}; top: ${U(86)}; width: ${U(540)}; height: ${U(338)}; border-radius: ${U(28)}; padding: ${U(7)}; background: var(--pcv-verre); box-shadow: var(--pcv-reflet), var(--pcv-ombre); }
    .pcvth .ecran { position: relative; width: 100%; height: 100%; border-radius: ${U(22)}; overflow: hidden; isolation: isolate; }
    .pcvth .mini { position: absolute; left: 0; top: 0; width: ${U(1280)}; height: ${U(800)}; transform-origin: 0 0; pointer-events: none; }
    .pcvth .mini .rd { position: absolute; top: ${U(20)}; width: ${U(56)}; height: ${U(56)}; border-radius: 50%; background: var(--pcv-verre); box-shadow: var(--pcv-reflet), var(--pcv-ombre); }
    .pcvth .mini .rd::before { content: ""; position: absolute; inset: ${U(8)}; border-radius: 50%; background: #fff; box-shadow: inset 0 -3px 0 rgba(0,0,0,.08); }
    .pcvth .mini .rd i { position: absolute; inset: ${U(17)}; border-radius: 50%; background: var(--c); opacity: .85; }
    .pcvth .mini .ti { position: absolute; left: ${U(64)}; top: ${U(108)}; font-size: ${U(28)}; font-weight: 900; color: var(--a); text-shadow: 0 1px 0 rgba(255,255,255,.7); white-space: nowrap; }
    .pcvth .mini .tu { position: absolute; top: ${U(158)}; width: ${U(250)}; height: ${U(250)}; border-radius: ${U(45)}; padding: ${U(10)}; background: var(--pcv-verre);
      box-shadow: inset 0 3px 1px #fff, inset 0 -6px 10px rgba(140,160,185,.25), 0 0 0 2px rgba(255,255,255,.8), 0 ${U(10)} ${U(20)} rgba(0,0,0,.16); }
    .pcvth .mini .tu i { display: block; width: 100%; height: 100%; border-radius: ${U(37)}; background: #dfe6ee center 18% / cover; }
    
    .pcvth .mini .tu.s { box-shadow: inset 0 3px 1px #fff, 0 0 0 ${U(5)} #fff, 0 0 0 ${U(10)} var(--a); transform: scale(1.05); transition: transform .3s; }   
    .pcvth .mini .tu.p { width: ${U(104)}; height: ${U(104)}; border-radius: ${U(16)}; padding: ${U(5)}; background: #fff; box-shadow: 0 ${U(3)} ${U(6)} rgba(0,0,0,.22); }
    .pcvth .mini .tu.p i { border-radius: ${U(11)}; }
    .pcvth .mini .tu.p.s { box-shadow: 0 0 0 ${U(4)} #fff, 0 0 0 ${U(9)} var(--a), 0 ${U(6)} ${U(14)} rgba(0,0,0,.25); transform: scale(1.08); }
    .pcvth .mini .bu { position: absolute; top: ${U(452)}; height: ${U(54)}; padding: 0 ${U(22)} 0 ${U(8)}; border-radius: ${U(27)}; display: flex; align-items: center; gap: ${U(10)}; background: var(--pcv-verre); box-shadow: var(--pcv-reflet), var(--pcv-ombre); font-size: ${U(17)}; font-weight: 800; color: var(--pcv-texte); white-space: nowrap; }
    .pcvth .mini .bu i { width: ${U(38)}; height: ${U(38)}; border-radius: 50%; background: var(--k); }
    .pcvth .mini .zo, .pcvth .mini .bs { position: absolute; bottom: ${U(24)}; height: ${U(46)}; border-radius: ${U(23)}; background: var(--pcv-verre); box-shadow: var(--pcv-reflet), var(--pcv-ombre); }
    .pcvth .vitrine .nom { position: absolute; left: ${U(20)}; bottom: ${U(18)}; z-index: 3; display: flex; align-items: baseline; gap: ${U(10)}; padding: ${U(8)} ${U(18)}; border-radius: ${U(20)}; background: color-mix(in srgb, var(--pcv-carte) 94%, transparent);
      box-shadow: 0 ${U(4)} ${U(12)} rgba(0,0,0,.14); font-size: ${U(22)}; font-weight: 900; color: var(--pcv-texte); max-width: calc(100% - ${U(150)}); white-space: nowrap; overflow: hidden; }
    .pcvth .vitrine .nom small { font-size: ${U(14)}; font-weight: 800; color: var(--pcv-texte2); overflow: hidden; text-overflow: ellipsis; }
    .pcvth .vitrine .fam { position: absolute; right: ${U(20)}; bottom: ${U(18)}; z-index: 3; padding: ${U(8)} ${U(14)}; border-radius: ${U(18)}; background: var(--a); color: #fff; font-size: ${U(14)}; font-weight: 900; box-shadow: 0 0 0 ${U(3)} #fff, 0 ${U(4)} ${U(12)} rgba(0,0,0,.16); }
    .pcvth .vitrine .note { position: absolute; right: ${U(20)}; top: ${U(70)}; z-index: 3; display: none; align-items: center; gap: ${U(8)}; padding: ${U(6)} ${U(14)} ${U(6)} ${U(8)}; border-radius: ${U(18)}; background: rgba(255,255,255,.94); font-size: ${U(14)}; font-weight: 900; color: #3a4252; }
    .pcvth .vitrine .note.on { display: flex; }
    .pcvth .vitrine .note i { display: flex; gap: ${U(2)}; align-items: flex-end; height: ${U(16)}; }
    
    .pcvth .vitrine .note i b { width: ${U(3)}; height: 100%; background: var(--a); border-radius: ${U(2)}; transform-origin: bottom; animation: pcvthEq .8s ease-in-out infinite alternate; }
    .pcvth .vitrine .note i b:nth-child(2) { animation-delay: -.3s; } .pcvth .vitrine .note i b:nth-child(3) { animation-delay: -.55s; }
    @keyframes pcvthEq { from { transform: scaleY(.2) } to { transform: none } }
    
    .pcvth .platine { inset: auto; left: calc(50% - ${U(105)}); top: ${U(40)}; width: ${U(210)}; height: ${U(210)};
      box-shadow: inset 0 0 0 ${U(6)} rgba(255,255,255,.3), 0 ${U(4)} ${U(10)} rgba(0,0,0,.25); }
    
    .pcvth .plateau { position: absolute; left: calc(50% - ${U(117)}); top: ${U(28)}; width: ${U(234)}; height: ${U(234)}; border-radius: 50%; background: var(--pcv-pastille);
      box-shadow: inset 0 0 0 ${U(2)} var(--pcv-lisere), inset 0 ${U(4)} ${U(10)} rgba(0,0,0,.18), var(--pcv-ombre); }
    .pcvth .bras { position: absolute; left: calc(50% + ${U(130)}); top: ${U(30)}; width: ${U(40)}; height: ${U(200)}; overflow: visible; transform-origin: ${U(20)} ${U(20)};
      transform: rotate(-4deg); transition: transform .5s cubic-bezier(.3,1.3,.5,1); filter: drop-shadow(0 ${U(3)} ${U(3)} rgba(0,0,0,.25)); }
    .pcvth .bras.pose { transform: rotate(31deg); }
    .pcvth .platine > i { inset: 24%; } .pcvth .platine > i::after { inset: 32.7%; }
    .pcvth .platine::after { content: ""; position: absolute; inset: 14%; border-radius: 50%; border: ${U(2)} solid rgba(255,255,255,.25); }
    .pcvth:not(.musiques) :is(.platine, .plateau, .bras, .texte-disque), .pcvth.musiques :is(.mini, .espaces) { display: none; }
    .pcvth.musiques .ecran { background: radial-gradient(circle at 30% 20%, var(--pcv-carte), var(--pcv-creux)); }
    .pcvth.musiques .vitrine .note { left: ${U(21)}; right: auto; top: ${U(19)}; }
    .pcvth.musiques .vitrine .nom { max-width: calc(100% - ${U(122)}); }   
    .pcvth .texte-disque { position: absolute; left: ${U(676)}; top: ${U(438)}; width: ${U(540)}; font-size: ${U(14)}; font-weight: 800; line-height: 1.4; color: var(--pcv-texte2); }
    .pcvth .espaces { position: absolute; left: ${U(676)}; top: ${U(438)}; width: ${U(540)}; display: grid; grid-template-columns: repeat(6, 1fr); gap: ${U(10)}; }
    .pcvth .esp { text-align: center; font-size: ${U(12)}; font-weight: 900; color: var(--pcv-texte); }
    .pcvth .esp i { display: block; height: ${U(50)}; border-radius: ${U(14)}; box-shadow: inset 0 0 0 ${U(3)} var(--pcv-lisere), 0 ${U(4)} ${U(10)} rgba(0,0,0,.14); margin-bottom: ${U(5)}; }
    
    .pcvth .esp span { display: inline-block; padding: ${U(1)} ${U(7)}; border-radius: ${U(8)}; background: var(--pcv-verre); white-space: nowrap; }
    .pcvth .actions { position: absolute; left: ${U(676)}; top: ${U(524)}; width: ${U(540)}; display: flex; gap: ${U(12)}; }
    .pcvth .act { flex: 1; height: ${U(56)}; border-radius: ${U(28)}; display: flex; align-items: center; justify-content: center; gap: ${U(10)}; background: var(--pcv-verre); box-shadow: var(--pcv-reflet), var(--pcv-ombre); font-size: ${U(17)}; font-weight: 900; white-space: nowrap; }
    .pcvth .act u { text-decoration: none; width: ${U(28)}; height: ${U(28)}; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 50% 35%, #5c6678, #2f3a4a); color: #fff; font-size: ${U(13)}; font-weight: 900; }
    .pcvth :is(.act, .reg).sel { background: var(--pcv-cyan); color: var(--pcv-sur-accent); }
    .pcvth .reg.sel em { color: inherit; }
    .pcvth .act.eteint { opacity: .45; }
    .pcvth .voile { position: absolute; inset: calc(-1 * var(--pcv-themes-entete, 0px)) 0 0; z-index: 30; background: var(--pcv-voile-fort); display: flex; align-items: center; justify-content: center; }
    .pcvth .voile[hidden] { display: none; }
    .pcvth .fenetre { width: ${U(640)}; max-height: 90%; overflow-y: auto; padding: ${U(36)} ${U(40)}; border-radius: ${U(32)}; background: var(--pcv-fenetre-fond); box-shadow: var(--pcv-reflet), var(--pcv-ombre); }
    .pcvth .fenetre h2 { margin: 0 0 ${U(26)}; font-size: ${U(24)}; text-align: center; }
    
    .pcvth .reglages { display: grid; gap: calc(var(--pcv-ecart-choix) * 1.6); }
    .pcvth .reglages .reg { height: ${U(52)}; padding: 0 ${U(18)} 0 ${U(7)}; border-radius: ${U(26)}; gap: ${U(12)}; font-size: ${U(16)}; }
    .pcvth .reglages .reg > i { width: ${U(38)}; height: ${U(38)}; }
    .pcvth .reglages .reg { justify-content: flex-start; }
    .pcvth .reglages .reg > .nm { flex: 1; }
    .pcvth .fenetre .aide { margin-top: ${U(26)}; justify-content: flex-end; }
    .pcvth .reg { height: ${U(42)}; padding: 0 ${U(14)} 0 ${U(5)}; border-radius: ${U(21)}; display: flex; align-items: center; gap: ${U(6)}; background: var(--pcv-verre); box-shadow: var(--pcv-reflet), var(--pcv-ombre); font-size: ${U(14)}; font-weight: 800; white-space: nowrap; }
    .pcvth .reg > i { width: ${U(32)}; height: ${U(32)}; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-style: normal; background: #eef2f6; font-size: ${U(17)}; }
    .pcvth .reg em { font-style: normal; color: var(--pcv-cyan-plein); font-weight: 900; }
    .pcvth .reg .nv { display: flex; gap: ${U(3)}; align-items: flex-end; height: ${U(18)}; }
    .pcvth .reg .nv b { width: ${U(6)}; border-radius: ${U(2)}; background: #d3dae2; }
    .pcvth .reg .nv b.on { background: var(--pcv-cyan-plein); }
    .pcvth .legende { position: absolute; right: ${U(24)}; bottom: ${U(16)}; z-index: 2; }
    .pcvth .bandeau { position: absolute; left: 50%; bottom: ${U(28)}; transform: translate(-50%, ${U(20)}); opacity: 0; pointer-events: none; display: flex; align-items: center; gap: ${U(14)}; padding: ${U(18)} ${U(28)};
      border-radius: ${U(32)}; background: rgba(255,255,255,.97); box-shadow: 0 ${U(12)} ${U(30)} rgba(0,0,0,.25), 0 0 0 ${U(4)} var(--pcv-cyan-plein); font-size: ${U(18)}; font-weight: 900; color: #3a4252; transition: opacity .2s, transform .25s cubic-bezier(.3,1.5,.5,1); white-space: nowrap; }
    .pcvth .bandeau small { color: #7a8494; font-size: ${U(14)}; }
    .pcvth.essai > :not(.bandeau):not(.legende) { opacity: 0; pointer-events: none; }
    .pcvth.essai { background: none; pointer-events: none; }
    .pcvth.essai .bandeau { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
    .pcvth > :not(.bandeau):not(.legende) { transition: opacity .25s; }
    
    .pcvth .act.suppr { flex: none; width: ${U(56)}; }
    .pcvth .act.suppr u { width: ${U(36)}; height: ${U(36)}; }
    .pcvth .act[hidden] { display: none; }
  `;
  const ui = document.createElement("style");
  ui.id = "pcv-themes-ui";
  ui.textContent = CSS;
  document.head.appendChild(ui);
  fins.push(() => ui.remove());
  let ouvert = false, autonome = false, hote = null, racine = null, echelle = 0, cat = "wiiu", sel = 0, zone = "grille", asel = 0, rsel = 0, vu = null, tour = 0, tourId = 0, caches = [];
  const nomsActions = () => cat === "musiques" ? ["mettre", "ecouter"] : ["appliquer", "essayer", "fiche", ...cat === "importes" ? ["supprimer"] : []];
  const $ = (s) => racine?.querySelector(s);
  const IMG = (id, f) => `https://steamloopback.host/assets/${id}/${f}`;
  const jeux = () => {
    try {
      return (O.appStore?.allApps || []).filter((a) => a.app_type === 1 && a.rt_last_time_played).sort((a, b) => b.rt_last_time_played - a.rt_last_time_played).slice(0, 4).map((g) => {
        let v = "";
        try {
          v = O.appStore.GetVerticalCapsuleURLForApp(g) || "";
        } catch (e) {
        }
        return { nom: g.display_name, im: [v, IMG(g.appid, "library_600x900.jpg")].filter(Boolean).map((x) => `url('${String(x).replace(/['\\\n\r]/g, (c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"))}')`).join(",") };
      });
    } catch (e) {
      return [];
    }
  };
  const themesDe = (c) => c === "musiques" ? disques() : tous().filter((t) => t.cat === c);
  const DISQUES = { steamu: ["var(--pcv-bleu-steamu)", "ocean"], wiiu: ["#9aa6b6", "verre"], "3ds": ["#e5393f", "3ds-rouge"] };
  const disques = () => {
    const S = window.__pcvSonsSysteme || {}, importees = window.__pcvSonsReglage?.choix() || [], th = (id) => THEMES.find((t) => t.id === id);
    const d = (cle, nom, sous, couleur, t, texte, absent = false) => ({
      id: "disque:" + cle,
      cle,
      disque: true,
      nom,
      sous,
      couleur,
      etiquette: vignette(t, 0.2),
      texte,
      absent,
      theme: t,
      // (12/11, l'auteur) les sons d'origine portent le logo de leur console : le U de SteamU (icones.js), les logos des
      // plateformes déjà dans le greffon (logos-plateformes.js, comme l'écran de lancement de console.js) ; sinon le nom écrit
      // (11/12, l'auteur) « SteamU Noël » : le logo de SteamU en version de Noël
      ...cle === "steamu" || cle === "steamu-noel" || S[cle] ? { logo: cle.startsWith("steamu") ? window.__pcvIcones?.logoSteamU?.(cle === "steamu-noel") : window.__pcvLogosPlateformes?.[cle], court: cle.startsWith("steamu") ? "SteamU" : S[cle].nom } : {}
    });
    const consoles = Object.keys(S).filter((f) => Object.keys(S[f].musiques || {}).length).map((f) => {
      const [c, t] = DISQUES[f] || DISQUES.steamu, absent = !importees.includes(f);
      return d(f, absent ? Tr("musiques.nom_a_importer", { nom: S[f].nom }) : S[f].nom, Tr("musiques.sous_console", { nom: S[f].nom }), c, th(t), absent ? Tr("musiques.texte_importer", { nom: S[f].nom }) : Tr("musiques.texte_console"), absent);
    });
    return [
      // (12/11, l'auteur) l'ancien « Musique du thème : non » : plus aucune musique de fond (l'ancien réglage pcv-musique, que
      // lisent aussi le casino et sons.js, suit ce disque : mettreDisque)
      d("aucune", Tr("musiques.aucune"), Tr("musiques.aucune_sous"), "#c9ced6", th("verre"), Tr("musiques.texte_aucune")),
      d(
        "theme",
        Tr("musiques.du_theme"),
        Tr("musiques.du_theme_sous"),
        courant?.accent || DISQUES.steamu[0],
        courant || th("verre"),
        Tr("musiques.texte_theme", { nom: courant?.nom || "", console: importees.includes(consoleDe(courant)) ? S[consoleDe(courant)].nom : "SteamU" })
      ),
      d("steamu", "SteamU", Tr("musiques.sous_steamu"), DISQUES.steamu[0], th(DISQUES.steamu[1]), Tr("musiques.texte_console")),
      d("steamu-noel", Tr("musiques.steamu_noel"), Tr("musiques.sous_steamu_noel"), "#c8323c", th("wiiu-neige") || th(DISQUES.steamu[1]), Tr("musiques.texte_steamu_noel")),
      ...consoles.filter((x) => !x.absent),
      ...importes.filter((t) => t.musiques?.accueil).map((t) => d(t.id, t.nom, Tr("musiques.sous_importe"), t.accent, t, Tr("musiques.texte_importe"))),
      ...consoles.filter((x) => x.absent)
    ];
  };
  const disqueMis = () => {
    const l = disques(), d = disque();
    return l.find((x) => x.cle === d && !x.absent) || l.find((x) => x.cle === "theme");
  };
  const mettreDisque = (cle) => {
    garderReglage(DISQUE, cle);
    garderReglage("pcv-musique", cle !== "aucune");
    musique();
  };
  const aleaVu = () => cat === "musiques" ? MUS_ALEA : ALEA;
  const ecouteDe = (x) => x.absent || x.cle === "aucune" ? "" : (x.alea ? musiqueDe("accueil") : x.disque ? musiqueDe("accueil", courant, x.cle) : musiqueDe("accueil", x, "theme")) || "";
  const allerAuxMusiques = () => {
    panneauReglages = false;
    $(".voile").hidden = true;
    zone = "grille";
    cat = "musiques";
    const m = MUS_ALEA.actif() ? null : disqueMis();
    sel = Math.max(0, dans(cat).findIndex((x) => m ? x.id === m.id : x.alea));
    son("onglet");
    regarder(true);
  };
  const dans = (c) => [TUILE_ALEA, ...themesDe(c)];
  const vignette = (t, k) => fondsDe(t, "accueil", { k, fixe: false, reduit: true }).complet;
  const VIDES_3DS = [4, 7, 12, 15, 20, 22, 25];
  const fondTuile = (t) => vignette(t, 0.16);
  const marque = (t) => aleaVu().marques().includes(t.id) ? `<span class="note marque">${window.__pcvIcones?.svg?.("de") || ""}</span>` : "";
  const logoHTML = (x) => x.court ? `<b class="logo${x.logo ? "" : " mot"}">${x.logo || echap(x.court)}</b>` : "";
  const pochetteHTML = (x) => `<span class="pochette${x.cle === "aucune" ? " scellee" : ""}" style="--dq:${echap(x.couleur)};--po:${echap(x.cle === "aucune" ? "var(--pcv-creux)" : x.etiquette)}">${x.court ? logoHTML(x) : x.cle === "theme" ? `<b class="palette"><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${SYMBOLES.palette}"/></svg></b>` : x.cle === "aucune" ? `<b class="barre">${window.__pcvIcones?.svg?.("musique") || "\u266A"}</b>` : ""}</span>`;
  const disqueHTML = (x, c = "") => `<span class="dq${c}" style="--dq:${echap(x.couleur)};--dq-et:${echap(x.etiquette)}"><i></i></span>`;
  const carte = (t, i) => t.alea ? `<div class="carte cel pf${aleaVu().actif() ? " porte" : ""}" data-g="${i}" data-k="${t.id}" aria-label="${echap(t.nom)}">
      <div class="vig alea">${window.__pcvIcones?.relief?.("de", "cyan-plein") || ""}<span class="note">${aleaVu().marques().length}</span></div><div class="nm"><span>${echap(t.nom)}</span></div></div>` : t.disque ? `<div class="carte cel pf${!MUS_ALEA.actif() && t.id === disqueMis().id ? " porte" : ""}${t.absent ? " absent" : ""}" data-g="${i}" data-k="${echap(t.id)}" aria-label="${echap(t.nom)}">
      <div class="vig disque">${t.cle === "aucune" ? "" : disqueHTML(t)}${pochetteHTML(t)}${marque(t)}</div><div class="nm"><span>${echap(t.nom)}</span></div></div>` : `<div class="carte cel pf${!aleaActif() && t.id === courant?.id ? " porte" : ""}" data-g="${i}" data-k="${echap(t.id)}" style="--pcv-theme-accent:${echap(t.accent)};--pcv-theme-fond:${echap(fondTuile(t))}" aria-label="${echap(t.nom)}">
      <div class="vig"><span class="apercu"><i></i><i></i><i></i><i></i></span>${t.musiques?.accueil ? `<span class="note">${window.__pcvIcones?.svg?.("musique") || "\u266A"}</span>` : ""}${marque(t)}</div>
      <div class="nm"><span>${echap(t.nom)}</span></div></div>`;
  const VIDES = {
    importes: `<b>${Tr("categories.importes")}</b>${Tr("themes.importes_texte", { donnees: window.__pcvGreffon?.donnees })}`
  };
  const ESP_APERCU = ["boutique", "amis", "notifs", "parametres", "medias", "profil"];
  const ECRANS_FICHE = ["accueil", ...ESP_APERCU];
  const donnees = {
    nom: "SteamU",
    ecrans: ECRANS_FICHE.map((x) => ESPACES[x].nom),
    etat: () => null,
    ecouter: () => () => {
    },
    theme: (id) => id,
    installe: (id) => tous().some((t) => t.id === id),
    apercu: (id, i = 0) => {
      const t = trouver(id);
      return t ? fondsDe(t, ECRANS_FICHE[i], { k: 0.5, fixe: false }).complet : void 0;
    },
    fiche: (t) => ({ site: "steamu", id: t.id, titre: t.nom, sous: t.sous, console: consoleNom(t), musique: !!musiqueDe("accueil", t, "theme"), contenu: contenuDe(t), ecrans: ECRANS_FICHE.length })
  };
  const reglageHTML = (r) => {
    const v = lire(r.cle, r.def);
    const val = r.niveaux ? `<span class="nv">${r.niveaux.slice(1).map((n, i) => `<b class="${v >= n - 1e-3 ? "on" : ""}" style="height:${40 + i * 30}%"></b>`).join("")}</span>${r.cle === "pcv-bruitages" && !(v > 0) ? `<em>${Tr("steamu.app.non")}</em>` : ""}` : `<em>${r.val(v)}</em>`;
    return `<div class="reg pf" data-pcv-nom="${r.bulle ?? r.nom}"><i>${r.ic}</i><span class="nm">${r.nom} :</span> ${val}</div>`;
  };
  const reglages = () => REGLAGES;
  let reglagesH = "";
  const rendreReglages = () => {
    const h = reglages().map(reglageHTML).join("");
    if (h !== reglagesH) $(".reglages").innerHTML = reglagesH = h;
  };
  let cranThemes = 0, zoomThemes = null, zoomHTML = "", pincementThemes = null, panneauReglages = false;
  const CRANS_THEMES_AJOUTES = 2;
  const cransThemes = () => {
    const base = window.__pcvPresentation.cransGrille(), grand = window.__pcvJeux.zooms[1];
    return [grand, { c: (grand.c + base[0].c) / 2, g: (grand.g + base[0].g) / 2 }, ...base];
  };
  const largeurGrille = () => {
    const z = window.__pcvPresentation.cransGrille()[0];
    return GRILLE_THEMES.colonnes * z.c + (GRILLE_THEMES.colonnes - 1) * z.g * 2;
  };
  const colonnesThemes = () => {
    const z = cransThemes()[cranThemes];
    return Math.floor((largeurGrille() + z.g * 2) / (z.c + z.g * 2));
  };
  const barreZoomThemes = (n) => {
    if (!racine) return;
    const h = window.__pcvIcones.zoom(cransThemes().length, n, [5, 6]);
    if (h !== zoomHTML) $(".zoom").innerHTML = zoomHTML = h;
  };
  const dimensionnerGrille = () => {
    const z = cransThemes()[cranThemes], k = GRILLE_THEMES.largeur / largeurGrille(), cotes = window.__pcvJeux.cotes(z.c * k, z.g * k);
    const rail = $(".rail");
    for (const el of [rail, ...rail.querySelectorAll(".carte")]) for (const [cle, v] of Object.entries(cotes)) el.style.setProperty("--" + cle, v);
    rail.style.setProperty("--pcv-themes-colonnes", colonnesThemes());
    rail.style.setProperty("--c0", window.__pcvPresentation.cransGrille()[0].c * k);
    rail.classList.toggle("petites", cranThemes > CRANS_THEMES_AJOUTES);
    barreZoomThemes(cranThemes);
  };
  const ouvrirReglages = () => {
    panneauReglages = true;
    zone = "reglages";
    rsel = 0;
    $(".voile").hidden = false;
    rendreReglages();
    marquer();
    son("choisir");
  };
  const fermerReglages = () => {
    panneauReglages = false;
    zone = "grille";
    $(".voile").hidden = true;
    marquer();
    son("retour");
  };
  const toucheReglages = (b) => {
    if (b === 2) {
      fermerReglages();
      return true;
    }
    if (b === 1) {
      window.__pcvAppui($(".reglages .sel"));
      basculer();
      return true;
    }
    const suivant = rsel + (b === 9 ? -1 : b === 10 ? 1 : 0);
    if (suivant !== rsel && suivant >= 0 && suivant < reglages().length) {
      rsel = suivant;
      marquer();
      son("bouge");
    } else son("bord");
    return true;
  };
  const ongletSuivant = () => {
    if (!ouvert || panneauReglages || essai || document.body.classList.contains("pcv-barre-main")) return false;
    const i = CATS.findIndex(([c]) => c === cat);
    if (zone === "eshop") {
      zone = "grille";
      changerCat(CATS[0][0]);
      return true;
    }
    if (i === CATS.length - 1) {
      zone = "eshop";
      son("onglet");
      marquer();
      return true;
    }
    changerCat(CATS[i + 1][0]);
    return true;
  };
  (window.__pcvVue ||= {}).themes = ongletSuivant;
  const toucheStart = () => {
    if (!ouvert || essai || document.body.classList.contains("pcv-barre-main")) return false;
    if (panneauReglages) fermerReglages();
    else ouvrirReglages();
    return true;
  };
  (window.__pcvStart ||= {}).themes = toucheStart;
  fins.push(() => {
    delete window.__pcvVue.themes;
    delete window.__pcvStart.themes;
  });
  let jx = [];
  const construire = () => {
    racine = document.createElement("div");
    racine.className = "pcvth";
    echelle = 0;
    reglagesH = "";
    panneauReglages = false;
    zoomHTML = "";
    racine.innerHTML = `<style>${window.__pcvPresentation.cssGrille(".pcvth")} .pcvth .vig { ${window.__pcvJeux.tuileCSS} }</style>${window.__pcvTitreAppli?.("pcv-themes", echap(Tr("themes.titre"))) || ""}<div class="onglets"></div>
      <div class="etagere"><div class="chapeau"></div><div class="rail"></div></div>
      <div class="vitrine"><div class="ecran"><div class="mini"></div><span class="plateau"></span><span class="dq platine"><i></i><em></em></span><svg class="bras" viewBox="0 0 40 200" aria-hidden="true"><rect x="13" y="0" width="14" height="10" rx="3" fill="var(--pcv-texte3)"/><circle cx="20" cy="20" r="14" fill="var(--pcv-carte)" stroke="var(--pcv-lisere)" stroke-width="2.5"/><line x1="20" y1="20" x2="20" y2="172" stroke="var(--pcv-texte2)" stroke-width="4.5" stroke-linecap="round"/><circle cx="20" cy="20" r="5" fill="var(--pcv-texte2)"/><rect x="12" y="166" width="16" height="28" rx="5" fill="var(--pcv-cyan-plein)" stroke="var(--pcv-carte)" stroke-width="2"/></svg></div><div class="note"><i><b></b><b></b><b></b></i>${echap(Tr("themes.musique_du_theme"))}</div><div class="nom"></div><div class="fam"></div></div>
      <div class="espaces"></div><div class="texte-disque"></div>
      <div class="actions"><div class="act pf" data-a="appliquer">${echap(Tr("themes.appliquer"))}</div><div class="act pf" data-a="essayer">${echap(Tr("themes.essayer"))}</div><div class="act pf" data-a="fiche"><span>${echap(Tr("themes.fiche"))}</span></div><div class="act pf suppr" data-a="supprimer" hidden aria-label="${echap(Tr("themes.supprimer"))}" data-pcv-nom="${echap(Tr("themes.supprimer"))}"><u>${icoSuppr()}</u></div><div class="act pf" data-a="mettre" hidden>${echap(Tr("themes.appliquer"))}</div><div class="act pf" data-a="ecouter" hidden><i class="onde"><b></b><b></b><b></b></i><span>${echap(Tr("themes.ecouter"))}</span></div></div>
      <div class="zoom"></div><div class="legende pcv-legende"></div>
      <!-- (11/11) pas de role="dialog" : barre-haut.js (modale) le prend pour une fen\xEAtre de Steam et lui laisse toutes les touches -->
      <div class="voile" hidden><div class="fenetre pcv-fenetre" aria-label="${echap(Tr("themes.reglages"))}"><h2>${echap(Tr("themes.reglages"))}</h2><div class="reglages"></div><div class="aide pcv-legende"></div></div></div>
      <div class="bandeau"><span class="bn"></span></div>`;
    racine.querySelector(".onglets").onclick = (e) => {
      if (e.target.closest("[data-eshop]")) return versEshop();
      const b = e.target.closest("b[data-cat]");
      if (b) {
        zone = "onglets";
        changerCat(b.dataset.cat);
        marquer();
      }
    };
    racine.querySelector(".rail").onclick = (e) => {
      const c = e.target.closest(".carte");
      if (!c || pincementThemes?.deux()) return;
      const i = [...$(".rail").children].indexOf(c);
      if (zone === "grille" && i === sel) return action(cat === "musiques" ? "mettre" : "appliquer");
      zone = "grille";
      sel = i;
      regarder();
      son("bouge");
    };
    racine.querySelector(".actions").onclick = (e) => {
      const a = e.target.closest("[data-a]");
      if (a) {
        zone = "actions";
        asel = nomsActions().indexOf(a.dataset.a);
        marquer();
        action(a.dataset.a);
      }
    };
    racine.querySelector(".voile").onclick = (e) => {
      if (e.target === $(".voile")) fermerReglages();
    };
    racine.querySelector(".zoom").onclick = (e) => {
      const b = e.target.closest("[data-z]");
      if (b && !panneauReglages && !essai) zoomThemes(+b.dataset.z);
    };
    racine.querySelector(".reglages").onclick = (e) => {
      const r = e.target.closest(".reg");
      if (r) {
        zone = "reglages";
        rsel = [...$(".reglages").children].indexOf(r);
        basculer();
      }
    };
    caches = [...hote.children].filter((c) => c.tagName !== "STYLE" && !c.matches(".pcv-fond") && c.style.visibility !== "hidden");
    caches.forEach((c) => c.style.visibility = "hidden");
    hote.appendChild(racine);
    const page = racine;
    zoomThemes = window.__pcvPresentation.commandeZoom({
      cran: () => cranThemes,
      niveaux: cransThemes,
      barre: barreZoomThemes,
      actif: () => ouvert && racine === page && !panneauReglages && !essai,
      piste: $(".rail"),
      boite: $(".etagere"),
      changer: (n) => {
        cranThemes = n;
        ecrire("pcv-themes-grille-zoom", n - CRANS_THEMES_AJOUTES);
        dimensionnerGrille();
        $(".rail .sel")?.scrollIntoView?.({ block: "nearest" });
        marquer();
      }
    });
    pincementThemes = window.__pcvJeux.pincer($(".etagere"), (d) => zoomThemes(d), () => ouvert && !panneauReglages && !essai);
    monter($(".ecran"), { espace: "accueil", theme: () => vu?.fond ? vu : courant, apercu: true });
  };
  const RONDS = [["#5b6676", 24], ["#2fbf71", 90], ["#e5484d", 156], ["#1a9ae6", 222]];
  const vitrine = () => {
    if (cat === "musiques") return vitrineDisque();
    const t = vu?.alea ? courant : vu;
    if (!t || !racine) return;
    $(".actions").querySelectorAll('[data-a]:not([data-a="appliquer"])').forEach((a) => a.classList.toggle("eteint", !!vu.alea));
    const e = $(".ecran"), m = $(".mini"), s = (echelle ||= e.clientWidth / (innerHeight / 800 * 1280)) || 0.42;
    e.style.background = vignette(t, s);
    m.style.transform = `scale(${s})`;
    const v = t.verre || FAMILLES[t.famille].verre;
    e.style.setProperty("--a", t.anneau || t.accent);
    $(".vitrine").style.setProperty("--a", t.accent);
    if (apparenceSombre()) {
      m.style.removeProperty("--pcv-verre");
      m.style.removeProperty("--pcv-ombre");
    } else {
      m.style.setProperty("--pcv-verre", `linear-gradient(180deg, ${v[0]}, ${v[1]})`);
      m.style.setProperty("--pcv-ombre", FAMILLES[t.famille].ombre);
    }
    m.style.setProperty("--a2", t.accent2 || t.accent);
    if (m.dataset.famille !== t.famille) {
      m.dataset.famille = t.famille;
      m.innerHTML = RONDS.map(([c, l]) => `<span class="rd" style="left:${U(l)};--c:${c}"><i></i></span>`).join("") + `<span class="ti">${echap(jx[tour % Math.max(1, Math.min(3, jx.length))]?.nom || Tr("themes.ma_console"))}</span>` + (t.famille === "3ds" ? [...Array(27).keys()].filter((i) => !VIDES_3DS.includes(i)).map((i, n) => `<span class="tu p${n === tour % 3 ? " s" : ""}" style="left:${U(64 + Math.floor(i / 3) * 124)};top:${U(150 + i % 3 * 124)}"><i style="background-image:${echap(jx[i * 7 % Math.max(1, jx.length)]?.im || "none")}"></i></span>`).join("") : [0, 1, 2, 3].map((i) => `<span class="tu${i === tour % 3 ? " s" : ""}" style="left:${U(64 + i * 284)}"><i style="background-image:${echap(jx[i]?.im || "none")}"></i></span>`).join("") + `<span class="bu" style="left:${U(64)}"><i style="--k:#e3f5ff"></i>${Tr("themes.heures_jeu_exemple")}</span><span class="bu" style="left:${U(290)}"><i style="--k:#fff3cf"></i>${Tr("themes.succes_obtenu")}</span><span class="zo" style="left:${U(34)};width:${U(200)}"></span><span class="bs" style="right:${U(34)};width:${U(360)}"></span>`);
    }
    nommer(consoleNom(t));
    const esp = $(".espaces");
    if (!esp.firstChild) esp.innerHTML = ESP_APERCU.map((x) => `<div class="esp"><i></i><span>${ESPACES[x].nom}</span></div>`).join("");
    [...esp.children].forEach((d, i) => {
      d.firstChild.style.background = fondsDe(t, ESP_APERCU[i], { k: 0.22, fixe: false }).complet;
    });
    majEcoute();
  };
  const nommer = (f) => {
    const nm = $(".nom"), fam = $(".fam");
    if (!nm.lastChild) {
      const p = document.createElement("small");
      p.append("");
      nm.append("", p);
      fam.append("");
    }
    nm.firstChild.data = vu.nom;
    nm.lastChild.firstChild.data = vu.sous || "";
    fam.firstChild.data = f;
    fam.hidden = !f;
  };
  const vitrineDisque = () => {
    if (!racine || !vu) return;
    const x = vu.alea ? disqueMis() : disques().find((d) => d.id === vu.id) || vu, p = $(".platine");
    const mis = !vu.alea && !vu.absent && !MUS_ALEA.actif() && vu.id === disqueMis().id, bm = $('.actions [data-a="mettre"]'), tm = Tr(mis ? "themes.applique" : "themes.appliquer");
    if (bm.textContent !== tm) bm.textContent = tm;
    $(".actions").querySelectorAll("[data-a]").forEach((a) => a.classList.toggle("eteint", a.dataset.a === "ecouter" ? !!vu.alea || !!vu.absent || vu.cle === "aucune" : a.dataset.a === "mettre" && mis));
    $(".ecran").style.background = "";
    for (const el of [$(".ecran"), $(".vitrine")]) el.style.setProperty("--a", "var(--pcv-cyan-plein)");
    p.style.setProperty("--dq", x.couleur);
    p.style.setProperty("--dq-et", x.etiquette);
    const lg = logoHTML(x);
    if (p.lastChild.innerHTML !== lg) p.lastChild.innerHTML = lg;
    nommer(Tr("musiques.musique"));
    $(".texte-disque").textContent = vu.alea ? Tr("musiques.texte_alea") : vu.texte + (MUS_ALEA.marques().includes(vu.id) ? " " + Tr("musiques.texte_marque") : "");
    majEcoute();
  };
  const majEcoute = () => {
    if (!racine) return;
    const joue = cat === "musiques" && !!vu && !vu.absent && vu.cle !== "aucune" && (ecoute !== null || (vu.alea ? MUS_ALEA.actif() : !MUS_ALEA.actif() && vu.id === disqueMis().id));
    $(".bras")?.classList.toggle("pose", joue);
    $(".ecran").classList.toggle("joue", joue);
    const be = $('.actions [data-a="ecouter"]'), te = Tr(ecoute !== null && cat === "musiques" ? "themes.arreter" : "themes.ecouter");
    be.classList.toggle("joue", ecoute !== null && cat === "musiques");
    if (be.lastChild.textContent !== te) be.lastChild.textContent = te;
    const n = $(".vitrine .note");
    n.classList.toggle("on", ecoute !== null);
    n.lastChild.textContent = cat === "musiques" ? Tr("musiques.ecoute") : ecoute ? Tr("themes.musique_du_theme") : Tr("themes.pas_musique");
  };
  const ecrireLegende = () => {
    if (!racine) return;
    barreZoomThemes(cranThemes);
    if (panneauReglages) {
      window.__pcvIcones.poser($(".aide"), window.__pcvLegendeDe([[2, Tr("touche.retour")], [1, Tr("touche.choisir")]]));
      return;
    }
    const a = zone === "actions" ? nomsActions()[asel] : "appliquer";
    window.__pcvIcones.poser($(".legende"), window.__pcvLegendeDe(essai ? [[[7, 8], Tr("themes.essai_theme")], [2, Tr("themes.revenir")], [1, Tr("themes.appliquer")]] : [
      [13, Tr("touche.onglets")],
      [14, Tr("themes.reglages")],
      ...cat === "musiques" && vu && !vu.alea && !vu.absent && vu.cle !== "aucune" && (zone === "grille" || zone === "actions") ? [[4, Tr(ecoute !== null ? "themes.arreter" : "themes.ecouter")]] : [],
      [2, Tr("touche.retour")],
      ...vu && !vu.alea && !vu.absent && vu.cle !== "theme" && vu.cle !== "aucune" && (zone === "grille" || zone === "actions") ? [[3, Tr(aleaVu().marques().includes(vu.id) ? "themes.alea_retirer" : "themes.alea_ajouter")]] : [],
      [1, Tr(zone === "grille" ? cat !== "musiques" ? "themes.appliquer" : vu?.absent ? "musiques.importer" : "themes.appliquer" : zone === "actions" ? "themes." + (a === "mettre" ? "appliquer" : a) : "touche.choisir")]
    ]));
  };
  (window.__pcvLegendes ||= {}).themes = () => {
    if (ouvert) ecrireLegende();
  };
  const marquer = () => {
    if (!racine) return;
    const z = document.body.classList.contains("pcv-barre-main") ? "" : zone;
    $(".onglets").querySelectorAll("b[data-cat]").forEach((b) => b.classList.toggle("sel", z === "onglets" && b.dataset.cat === cat));
    $(".onglets [data-eshop]")?.classList.toggle("sel", z === "eshop");
    $(".onglets").classList.toggle("vers-eshop", z === "eshop");
    $(".rail").querySelectorAll(".carte").forEach((c, i) => c.classList.toggle("sel", z === "grille" && i === sel));
    [...$(".reglages").children].forEach((r, i) => r.classList.toggle("sel", panneauReglages && i === rsel));
    [...$(".actions").children].forEach((a) => a.classList.toggle("sel", z === "actions" && a.dataset.a === nomsActions()[asel]));
    $(".zoom").hidden = panneauReglages || !!essai;
    $(".legende").hidden = panneauReglages;
    ecrireLegende();
    apresPeinture();
  };
  const quitterVers = (aller) => {
    const r = retourBoutique, id = vu?.id;
    fermer(false);
    aller(() => ouvrir(null, id, r));
  };
  const versEshop = () => {
    son("choisir");
    quitterVers((r) => window.__pcvEshopThemes?.ouvrir(r));
  };
  const ouvrirFiche = (t) => {
    const l = themesDe(cat).map(donnees.fiche);
    son("choisir");
    quitterVers((r) => window.__pcvEshopThemes?.ouvrirDepuis(r, "", l.find((x) => x.id === t.id), l));
  };
  const OUTILS_TP = {
    U,
    echap,
    son,
    T: (c) => T(c),
    charger: () => charger(true).then(() => {
      if (racine) {
        dessinerOnglets();
        marquer();
      }
    }),
    // le compte des thèmes importés suit
    appliquer: (id) => {
      choisirTheme(id);
    },
    importe: (num) => importes.some((t) => t.id === "importe:themeplaza-" + num),
    importeId: (id) => importes.some((t) => t.id === "importe:" + id)
  };
  let defilement = 0, mesureOnglets = null;
  const apresPeinture = () => {
    cancelAnimationFrame(defilement);
    defilement = requestAnimationFrame(() => {
      defilement = requestAnimationFrame(() => {
        defilement = 0;
        if (!racine) return;
        const page = racine, choisi = $(".rail .sel"), mouvements = (choisi?.getAnimations?.() || []).filter((a) => a.playState !== "finished" && a.playState !== "idle");
        cadrerOnglets();
        if (mouvements.length) {
          window.__pcvPresentation?.bulleNom($(".rail"), null, "");
          Promise.allSettled(mouvements.map((a) => a.finished)).then(() => {
            if (racine === page && $(".rail .sel") === choisi) apresPeinture();
          });
          return;
        }
        if (cranThemes <= CRANS_THEMES_AJOUTES) $(".rail").querySelectorAll(".carte .nm span").forEach((n) => window.__pcvTenirMot?.(n, 5));
        choisi?.scrollIntoView?.({ block: "nearest" });
        window.__pcvPresentation?.bulleNom($(".rail"), cranThemes > CRANS_THEMES_AJOUTES && zone === "grille" && !panneauReglages ? $(".rail .sel .vig") : null, echap(vu?.nom || ""));
      });
    });
  };
  const cadrerOnglets = () => {
    const d = $(".onglets .defile"), a = d.querySelector(".actif");
    const deborde = d.scrollWidth > d.clientWidth + 1;
    const avant = d.scrollLeft;
    let gauche = avant;
    if (a) {
      const x = a.offsetLeft, largeur = a.offsetWidth, visible2 = d.clientWidth;
      if (x < gauche + 10) gauche = x - 10;
      else if (x + largeur > gauche + visible2 - 10) gauche = x + largeur - visible2 + 10;
    }
    d.classList.toggle("deborde", deborde);
    if (avant !== gauche) d.scrollLeft = gauche;
  };
  const dessinerOnglets = () => {
    const bande = $(".onglets");
    if (!bande.firstChild) {
      bande.innerHTML = `<span class="defile">` + CATS.map(([c, n]) => `<b data-cat="${c}" class="pf">${n}${c === "importes" || c === "musiques" ? `<small></small>` : ""}</b>`).join("") + `</span><b data-eshop class="pf">${window.__pcvIcones?.svg?.("boutique") || ""}${echap(Tr("themes.trouver_eshop"))}</b>`;
      mesureOnglets?.disconnect();
      mesureOnglets = new ResizeObserver(() => apresPeinture());
      mesureOnglets.observe(bande);
      bande.querySelectorAll("b").forEach((b) => mesureOnglets.observe(b));
    }
    bande.querySelectorAll("b[data-cat]").forEach((b) => {
      b.classList.toggle("actif", b.dataset.cat === cat);
      const n = b.querySelector("small"), compte = n && String(themesDe(b.dataset.cat).length);
      if (n && n.textContent !== compte) n.textContent = compte;
    });
    apresPeinture();
  };
  const dessinerPanneau = () => {
    if (!racine) return;
    const liste = dans(cat);
    dessinerOnglets();
    $(".chapeau").textContent = cat === "couleurs" ? Tr("themes.couleurs_texte") : "";
    const rail = $(".rail"), bulle = rail.querySelector(".etiq-g");
    rail.innerHTML = liste.map(carte).join("") + (liste.length < 2 ? `<div class="vide">${VIDES[cat] || ""}</div>` : "");
    if (bulle) rail.append(bulle);
    dimensionnerGrille();
    rendreReglages();
    for (const a of $(".actions").children) a.hidden = !nomsActions().includes(a.dataset.a);
    racine.classList.toggle("musiques", cat === "musiques");
    asel = Math.min(asel, nomsActions().length - 1);
    for (const x of liste) {
      const t = x.theme || x;
      if (aImage(t) && doux[t.id] === void 0) chargerImages(t).then(() => rafraichir(t.id));
    }
    marquer();
    vitrine();
  };
  const aRafraichir = /* @__PURE__ */ new Set();
  let rafraichirId = 0;
  const rafraichir = (id) => {
    aRafraichir.add(id);
    rafraichirId ||= requestAnimationFrame(() => {
      rafraichirId = 0;
      const ids = new Set(aRafraichir);
      aRafraichir.clear();
      if (!racine) return;
      const l = dans(cat);
      if (l.some((x) => x.disque && ids.has(x.theme?.id))) return dessinerPanneau();
      $(".rail").querySelectorAll(".carte").forEach((c, i) => {
        const t = l[i];
        if (t && ids.has(t.id)) {
          c.style.setProperty("--pcv-theme-accent", t.accent);
          c.style.setProperty("--pcv-theme-fond", fondTuile(t));
        }
      });
      if (vu && ids.has(vu.id)) vitrine();
    });
  };
  const regarder = (tout) => {
    const l = dans(cat), avant = vu;
    vu = l[Math.max(0, Math.min(sel, l.length - 1))] || vu || courant;
    if (ecoute !== null) {
      ecoute = cat === "musiques" && vu?.id !== avant?.id ? null : ecouteDe(vu);
      musique();
    }
    if (tout) return dessinerPanneau();
    marquer();
    if (vu !== avant) {
      vitrine();
      relancer();
    }
  };
  const changerCat = (c) => {
    if (c === cat) return;
    cat = c;
    sel = 0;
    const p = cat === "musiques" ? disqueMis().id : courant?.id, l = dans(cat), i = l.findIndex((t) => t.id === p);
    if (i >= 0) sel = i;
    son("onglet");
    regarder(true);
  };
  const basculer = () => {
    const r = reglages()[rsel];
    if (!r) return rendreReglages();
    if (r.ouvrir) return r.ouvrir();
    const v = lire(r.cle, r.def);
    const l = r.niveaux || r.choix?.();
    if (l?.length > 2) {
      marquer();
      const k = r.niveaux ? l.findIndex((x) => Math.abs(x - v) < 1e-3) : l.indexOf(r.eff ? r.eff(v) : v);
      if (!window.__pcvDossiers?.liste?.({ ailleurs: true, svg: r.ic.replace(/^<svg[^>]*>|<\/svg>$/g, ""), titre: r.nom, choix: l.map((c, i) => r.noms ? Tr(r.noms[i]) : r.nomChoix(c)), v: k, grises: r.grises?.(), note: r.note?.(), ok: (i) => poser(r, l[i]) })) son("bord");
      return;
    }
    poser(r, r.suivant(v));
    son("choisir");
  };
  const appliquerReglage = (r, n) => {
    if (r.cle === "pcv-sons-famille") window.__pcvFilmSons?.();
    if (r.cle === "pcv-apparence") window.__pcvApparence?.choisir(n);
    if (r.cle === "pcv-volume-musique") L.forEach((a) => {
      if (!a.paused && cibles.get(a) !== 0) viser(a, n);
    });
  };
  const poser = (r, n) => {
    if (!reglagesPrets()) return;
    ecrire(r.cle, n);
    appelerBackend("themes_reglages", r.cle, n);
    appliquerReglage(r, n);
    musique();
    if (racine) {
      rendreReglages();
      marquer();
    }
  };
  const basculerAlea = () => {
    if (!vu || vu.alea || vu.absent || vu.cle === "theme" || vu.cle === "aucune" || essai) return son("bord");
    const A = aleaVu(), l = A.marques(), dedans = l.includes(vu.id);
    if (!dedans && l.length >= A.max) return son("bord");
    garderReglage(A.cleMarques, dedans ? l.filter((id) => id !== vu.id) : [...l, vu.id]);
    son(dedans ? "retour" : "choisir");
    dessinerPanneau();
  };
  const action = (a) => {
    if (!vu || vu.alea && a !== "appliquer" && a !== "mettre") return son("bord");
    if (a === "mettre" && vu.absent) {
      son("choisir");
      window.__pcvSteamU?.ouvrir?.();
      return;
    }
    if (a === "ecouter") {
      if (vu.absent || vu.cle === "aucune") return son("bord");
      ecoute = ecoute === null ? ecouteDe(vu) : null;
      musique();
      majEcoute();
      ecrireLegende();
      son("choisir");
      return;
    }
    if (a === "appliquer" || a === "mettre") {
      const A = aleaVu();
      if (vu.alea) {
        if (!A.marques().length) return son("bord");
        garderReglage(A.cleActif, true);
        A.tirer();
      } else if (a === "mettre") {
        if (!MUS_ALEA.actif() && vu.id === disqueMis().id) return son("bord");
        MUS_ALEA.choisir(vu.id);
      } else choisirTheme(vu.id);
      son("theme");
      dessinerPanneau();
    } else if (a === "essayer") {
      essai = { avant: courant.id };
      appliquer(vu.id, true);
      entrerEssai();
      son("choisir");
    } else if (a === "supprimer" && cat === "importes") supprimerDemander(vu);
    else if (a === "fiche") ouvrirFiche(vu);
  };
  const supprimerDemander = (t) => {
    const id = t.id.replace(/^importe:/, "");
    if (!window.__pcvDossiers?.demander?.({
      titre: Tr("themes.supprimer_titre", { nom: t.nom }),
      texte: Tr("themes.supprimer_texte"),
      non: Tr("themes.annuler"),
      oui: Tr("themes.supprimer"),
      ailleurs: true,
      ok: () => supprimerConfirmer(id)
    })) son("bord");
  };
  const supprimerConfirmer = async (id) => {
    if (!await supprimerTheme(id)) return;
    if (racine) {
      const l = dans(cat);
      if (!l.length) vu = null;
      sel = Math.max(0, Math.min(sel, l.length - 1));
      regarder(true);
    }
    son("retour");
  };
  const supprimerTheme = async (id) => {
    const r = await appelerBackend("theme_supprimer", id);
    if (r?.erreur) {
      son("bord");
      return false;
    }
    if (courant?.id === "importe:" + id) appliquer("verre");
    if (marques().includes("importe:" + id)) garderReglage(ALEA.cleMarques, marques().filter((x) => x !== "importe:" + id));
    const dq = "disque:importe:" + id;
    if (MUS_ALEA.marques().includes(dq)) garderReglage(MUS_ALEA.cleMarques, MUS_ALEA.marques().filter((x) => x !== dq));
    if (lire(DISQUE, "theme") === "importe:" + id) mettreDisque("theme");
    await charger(true);
    return true;
  };
  let basAccueil = null;
  const entrerEssai = () => {
    $(".zoom").hidden = true;
    ecrireLegende();
    racine.classList.add("essai");
    hote.classList.add("pcvth-essai");
    basAccueil = document.querySelector("#pcv-console > .bas");
    if (basAccueil) basAccueil.style.visibility = "hidden";
    $(".bn").innerHTML = `Essai : ${echap(vu.nom)} ${consoleNom(vu) ? `<small>(${consoleNom(vu)})</small>` : ""}`;
    ecoute = null;
    musique();
    majEcoute();
  };
  const sortirEssai = () => {
    racine?.classList.remove("essai");
    hote?.classList.remove("pcvth-essai");
    if (basAccueil) basAccueil.style.visibility = "";
    basAccueil = null;
  };
  const essaiVoisin = (d) => {
    const l = dans(cat);
    if (l.length < 3) return son("bord");
    sel = (sel + d + l.length) % l.length;
    if (l[sel].alea) sel = (sel + d + l.length) % l.length;
    vu = l[sel];
    appliquer(vu.id, true);
    entrerEssai();
    son("bouge");
    document.querySelector("#pcv-console > .zone")?.animate([{ transform: "scale(.97)" }, { transform: "scale(1.012)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.3,1.4,.5,1)" });
    window.__pcvAppui?.($(".bandeau"));
  };
  const garder = () => {
    sortirEssai();
    choisirTheme(vu.id);
    son("theme");
    dessinerPanneau();
  };
  const annulerEssai = () => {
    if (!essai) return;
    const a = essai.avant;
    essai = null;
    sortirEssai();
    appliquer(a);
    son("retour");
    dessinerPanneau();
  };
  const T = (code) => {
    const r = window.__pcvTouche?.(code) || ["?"];
    return r[2] ?? echap(r[0]);
  };
  let retourBoutique = null, preparationThemes = null, themesPreparees = null;
  (window.__pcvPreparer ||= {}).themes = () => preparationThemes;
  const ouvrir = (conteneur, vise = null, retour = null) => {
    if (ouvert) fermer(false);
    retourBoutique = retour;
    autonome = !conteneur;
    hote = conteneur || document.getElementById("pcv-themes");
    if (!hote) {
      hote = document.createElement("div");
      hote.id = "pcv-themes";
      hote.className = "pcvth-hote";
      document.body.appendChild(hote);
    }
    if (autonome) window.__pcvAccentAppli?.(hote);
    if (autonome) {
      hote.hidden = false;
      hote.classList.add("on");
      window.__pcvApparition(hote);
    }
    ouvert = true;
    zone = "grille";
    ecoute = null;
    jx = jeux();
    window.__pcvBarreQuitter?.();
    const v = vise && trouver(vise) || courant;
    cat = v.cat;
    const l = dans(cat);
    sel = Math.max(0, l.findIndex((t) => t.id === v.id));
    vu = l[sel] || courant;
    cranThemes = Math.max(0, Math.min(cransThemes().length - 1, (Math.trunc(+lire("pcv-themes-grille-zoom", 0)) || 0) + CRANS_THEMES_AJOUTES));
    construire();
    monFond(hote);
    dessinerPanneau();
    clearInterval(tourId);
    tour = 0;
    tourId = setInterval(() => {
      if (!racine || essai) return;
      tour++;
      racine.querySelectorAll(".mini .tu").forEach((x, i) => x.classList.toggle("s", i === tour % 3));
      const ti = $(".mini .ti"), v2 = jx[tour % Math.min(3, jx.length)]?.nom || "";
      if (ti && jx.length) ti.firstChild ? ti.firstChild.data = v2 : ti.textContent = v2;
    }, 2600);
    preparationThemes = (themesPreparees || charger(true)).then(() => {
      if (!ouvert) return;
      const l2 = dans(cat);
      const i = l2.findIndex((t) => t.id === v.id);
      if (i >= 0 && sel === 0) sel = i;
      regarder(true);
    });
    themesPreparees = null;
    if (autonome) son("choisir");
    musique();
    return true;
  };
  const fermer = (revenir = true) => {
    if (!ouvert) return false;
    if (essai) {
      const a = essai.avant;
      essai = null;
      appliquer(a);
    }
    pincementThemes = null;
    zoomThemes = null;
    panneauReglages = false;
    sortirEssai();
    ouvert = false;
    ecoute = null;
    clearInterval(tourId);
    cancelAnimationFrame(defilement);
    mesureOnglets?.disconnect();
    mesureOnglets = null;
    if (autonome && hote?.classList.contains("on")) {
      const x = window.__pcvApparition(hote, true);
      if (x) x.id = "";
    }
    racine?.remove();
    racine = null;
    caches.forEach((c) => c.style.visibility = "");
    caches = [];
    if (autonome && hote) hote.classList.remove("on");
    if (autonome) window.__pcvPerso?.rendreZone?.();
    musique();
    const retour = retourBoutique;
    retourBoutique = null;
    if (revenir) retour?.();
    return true;
  };
  fins.push(() => {
    retourBoutique = null;
    fermer();
    delete window.__pcvPreparer.themes;
  });
  const touche = (b) => {
    if (!ouvert) return false;
    if (panneauReglages) return toucheReglages(b);
    if (b === 1) {
      if (!essai) window.__pcvAppui($(".onglets .sel, .rail .sel, .actions .sel"));
    }
    if (essai) {
      if (b === 1) garder();
      else if (b === 2) annulerEssai();
      else if (b === 7 || b === 8) essaiVoisin(b === 8 ? 1 : -1);
      else if (b === 5 || b === 6) window.__pcvZoomAccueil?.(b === 6 ? 1 : -1);
      return true;
    }
    if (b === 2) {
      if (zone !== "grille") {
        zone = "grille";
        son("bouge");
        marquer();
        return true;
      }
      return false;
    }
    if (b === 5 || b === 6) {
      zoomThemes(b === 6 ? 1 : -1);
      return true;
    }
    if (b === 13) return ongletSuivant();
    if (b === 3) {
      basculerAlea();
      return true;
    }
    if (b === 4) {
      action(cat === "musiques" ? "ecouter" : "essayer");
      return true;
    }
    const l = dans(cat), n = l.length, colonnes = colonnesThemes(), col = sel % colonnes;
    const bouge = () => {
      son("bouge");
      marquer();
      return true;
    };
    if (zone === "eshop") {
      if (b === 1) versEshop();
      else if (b === 9) {
        window.__pcvBarreEntrer?.(marquer);
        marquer();
      } else if (b === 11) {
        zone = "onglets";
        return bouge();
      } else if (b === 10) {
        zone = "grille";
        return bouge();
      } else son("bord");
      return true;
    }
    if (zone === "onglets") {
      if (b === 9) {
        window.__pcvBarreEntrer?.(marquer);
        marquer();
        return true;
      }
      if (b === 11 || b === 12) {
        const i = CATS.findIndex(([c]) => c === cat), j = i + (b === 12 ? 1 : -1);
        if (j === CATS.length) {
          zone = "eshop";
          return bouge();
        }
        if (j < 0) {
          son("bord");
          return true;
        }
        changerCat(CATS[j][0]);
        return true;
      }
      if (b === 10 || b === 1) {
        zone = "grille";
        return bouge();
      }
      son("bord");
      return true;
    }
    if (zone === "grille") {
      if (b === 1) {
        if (vu?.absent) return action("mettre"), true;
        if (n) {
          zone = "actions";
          asel = 0;
          return bouge();
        }
        return true;
      }
      if (!n) {
        if (b === 9) zone = "onglets";
        else {
          son("bord");
          return true;
        }
        return bouge();
      }
      if (b === 11) {
        if (col === 0) {
          son("bord");
          return true;
        }
        sel--;
      } else if (b === 12) {
        if (col === colonnes - 1 || sel === n - 1) {
          zone = "actions";
          return bouge();
        }
        sel++;
      } else if (b === 9) {
        if (sel < colonnes) {
          zone = "onglets";
          return bouge();
        }
        sel -= colonnes;
      } else if (b === 10) {
        if (sel + colonnes < n) sel += colonnes;
        else if (Math.floor(sel / colonnes) < Math.floor((n - 1) / colonnes)) sel = n - 1;
        else {
          son("bord");
          return true;
        }
      } else return true;
      son("bouge");
      regarder();
      return true;
    }
    if (zone === "actions") {
      if (b === 1) {
        action(nomsActions()[asel]);
        return true;
      }
      if (b === 11) {
        if (asel === 0) zone = "grille";
        else asel--;
        return bouge();
      }
      if (b === 12) {
        if (asel === nomsActions().length - 1) {
          son("bord");
          return true;
        }
        asel++;
        return bouge();
      }
      if (b === 9) {
        zone = "grille";
        return bouge();
      }
      son("bord");
      return true;
    }
    return true;
  };
  const brancher = () => {
    if (!window.__pcvSon?.pcvThemes) {
      sonOrigine = window.__pcvSon || null;
      window.__pcvSon = monSon;
    } else if (window.__pcvSon !== monSon) {
      sonOrigine = window.__pcvSon.origine || null;
      window.__pcvSon = monSon;
    }
    monSon.origine = sonOrigine;
    if (window.__pcvMusique !== maMusique) {
      maMusique.origine = window.__pcvMusique?.pcvThemes ? window.__pcvMusique.origine : window.__pcvMusique;
      window.__pcvMusique = maMusique;
    }
    if (window.__pcvLecteur && !window.__pcvLecteur.paused) window.__pcvLecteur.pause();
    if (window.__pcvFond !== monFond) window.__pcvFond = monFond;
    if (avantConnexion) return;
    (window.__pcvManette ||= {}).themes = (b) => {
      if (!ouvert || !autonome) return false;
      if (touche(b)) return true;
      if (b === 2) {
        fermer();
        son("retour");
        return true;
      }
      return false;
    };
    if (Array.isArray(window.__pcvOrdre) && !window.__pcvOrdre.includes("themes")) window.__pcvOrdre.unshift("themes");
  };
  const remonter = () => document.querySelectorAll(".pcv-fond").forEach((c) => {
    const h = c.parentElement;
    if (h && ![...decors].some((d) => d.cv === c)) {
      c.remove();
      monter(h);
    }
  });
  if (window.__pcvTouchesThemes) window.removeEventListener("keydown", window.__pcvTouchesThemes, true);
  if (!avantConnexion) window.addEventListener("keydown", window.__pcvTouchesThemes = (e) => {
    if (!ouvert || !autonome || document.activeElement?.matches?.("input,textarea")) return;
    const k = { ArrowLeft: 11, ArrowRight: 12, ArrowUp: 9, ArrowDown: 10, Enter: 1, Escape: 2, x: 3, X: 3, y: 4, Y: 4, PageUp: 5, PageDown: 6, q: 5, e: 6 }[e.key];
    if (k && window.__pcvManette.themes(k)) {
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  }, true);
  fins.push(() => window.removeEventListener("keydown", window.__pcvTouchesThemes, true));
  const ECRANS_IDS = /* @__PURE__ */ new Set([...HOTES, "pcv-miimaker", "pcv-deco", "pcv-connexion", "pcv-lancement", "pcv-bienvenue"]);
  let ecranId = 0;
  const relireEcran = () => {
    ecranId ||= requestAnimationFrame(() => {
      ecranId = 0;
      musique();
    });
  };
  const surEcran = (ms) => {
    if (ecranId) return;
    for (const m of ms) {
      const c = m.target;
      if (c === document.body || c === document.documentElement || ECRANS_IDS.has(c.id) || c.classList?.contains("pcv-panneau") || [...m.addedNodes, ...m.removedNodes].some((n) => ECRANS_IDS.has(n.id) || n.classList?.contains("pcv-panneau"))) {
        relireEcran();
        return;
      }
    }
  };
  const obs = new MutationObserver(surEcran), obsClasses = new MutationObserver(surEcran), CLASSES = { attributes: true, attributeFilter: ["class"] };
  const obsApparence = new MutationObserver(() => {
    surApparence();
    if (racine) {
      regarder(true);
      vitrine();
    }
  });
  obsApparence.observe(document.documentElement, { attributes: true, attributeFilter: ["data-pcv-apparence"] });
  fins.push(() => obsApparence.disconnect());
  const suivreClasses = () => {
    for (const id of ECRANS_IDS) {
      const el = document.getElementById(id);
      if (el) obsClasses.observe(el, CLASSES);
    }
    document.querySelectorAll(".pcv-panneau").forEach((el) => obsClasses.observe(el, CLASSES));
  };
  if (avantConnexion) obsClasses.observe(document.body, CLASSES);
  if (!avantConnexion) {
    obs.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-pcv-page", "hidden", "data-ecran", "data-cat"] });
    for (const el of [document.body, document.documentElement]) obsClasses.observe(el, CLASSES);
    suivreClasses();
  }
  let tic = 0;
  const suivi = setInterval(() => {
    brancher();
    remonter();
    if (!avantConnexion) suivreClasses();
    if (++tic % 5 === 0) relireEcran();
  }, 400);
  fins.push(() => {
    clearInterval(suivi);
    obs.disconnect();
    obsClasses.disconnect();
    cancelAnimationFrame(ecranId);
  });
  if (!avantConnexion) {
    const fs = document.getElementById("pcv-fond-steam") || document.createElement("div");
    fs.id = "pcv-fond-steam";
    fs.style.cssText = "position:fixed;inset:0;z-index:-1;pointer-events:none;background:var(--pcv-fond-page)";
    document.body.prepend(fs);
    const d = monter(fs), pageSteam = () => {
      const p = document.body.dataset.pcvPage;
      fs.hidden = p === "accueil" || p === "clavier" || !espaceDePage(p);
      d.vu = void 0;
      relancer();
    };
    const obsPage = new MutationObserver(pageSteam);
    obsPage.observe(document.body, { attributes: true, attributeFilter: ["data-pcv-page"] });
    pageSteam();
    fins.push(() => {
      obsPage.disconnect();
      fs.remove();
    });
  }
  const visibilite = () => musique();
  document.addEventListener("visibilitychange", visibilite);
  fins.push(() => document.removeEventListener("visibilitychange", visibilite));
  fins.push(() => {
    if (window.__pcvSon === monSon) window.__pcvSon = sonOrigine;
    if (window.__pcvMusique === maMusique) window.__pcvMusique = maMusique.origine;
  });
  appelerBackend("themes_reglages").then((s) => {
    if (fini) return;
    if (!s || s.erreur) {
      reglagesLus = false;
      window.__pcvRessource?.indisponible?.();
      return;
    }
    reglagesLus = true;
    for (const [cle, valeur] of Object.entries(s)) {
      if (JSON.stringify(lire(cle, null)) === JSON.stringify(valeur)) continue;
      ecrire(cle, valeur);
      appliquerReglage({ cle }, valeur);
    }
    if (lire("pcv-musique", true) === false && lire(DISQUE, null) !== "aucune") garderReglage(DISQUE, "aucune");
    const sf = lire("pcv-sons-famille", "theme");
    if (lire(DISQUE, null) === null && sf !== "theme")
      garderReglage(DISQUE, Object.keys(window.__pcvSonsSysteme?.[sf]?.musiques || {}).length ? sf : "steamu");
    musique();
  });
  brancher();
  appliquer(lire("pcv-theme", "verre"));
  remonter();
  charger().then(() => musique());
  const auReveil = () => {
    if (libreDeChanger() && espaceActuel() === "accueil") {
      tirer();
      MUS_ALEA.tirer();
    }
  };
  window.addEventListener("pcv-reveil", auReveil);
  fins.push(() => window.removeEventListener("pcv-reveil", auReveil));
  const surApparence = () => {
    if (!courant) return;
    style.textContent = variables(courant);
    poserIcones(courant);
    verifier();
  };
  window.addEventListener("pcv-apparence", surApparence);
  fins.push(() => window.removeEventListener("pcv-apparence", surApparence));
  window.addEventListener("pcv-jeu-pause", musique);
  fins.push(() => window.removeEventListener("pcv-jeu-pause", musique));
  window.addEventListener("pcv-modes", musique);
  fins.push(() => window.removeEventListener("pcv-modes", musique));
  window.__pcvThemes = {
    teinteDominante: (im) => {
      try {
        return teinteDominante(im);
      } catch (e) {
        return null;
      }
    },
    preparerBoutique: () => themesPreparees ||= charger(true),
    attenuerFete: (on) => {
      attenuationFete = 1 - 0.92 * Math.max(0, Math.min(1, Number(on)));
      musique();
    },
    attenuer: (on) => {
      attenuation = on ? ATTENUATION_VIDEO : 1;
      musique();
    },
    appliquer: (id) => appliquer(id),
    choisir: choisirTheme,
    actuel: () => courant?.id,
    boutique: () => themeBoutique(courant),
    // (l'attente de l'eShop, console.js : ses symboles)
    // (28/10) la sous-page Thèmes de l'eShop (eshop-themes.js) : les outils des sites (themezer.js, themeplaza.js), « Écouter »
    // un thème installé (id ; null : la musique de l'écran revient ; vrai si la musique du thème joue), « Supprimer », et
    // donnees : les thèmes installés lus par sa fiche comme un site de plus
    outils: OUTILS_TP,
    donnees,
    supprimer: supprimerTheme,
    ecouter: (id) => {
      const t = id && trouver(id);
      ecoute = t ? musiqueDe("accueil", t, "theme") || "" : null;
      musique();
      return !!t;
    },
    sombre: () => !!courant?.sombre,
    sombreSeul: () => !!courant?.sombreSeul,
    ouvrir,
    fermer,
    touche,
    musiqueDe: (page) => musiqueDe(page),
    // pour les autres scripts : fond CSS d'un espace (ex. la place 3D, la boutique), et le catalogue complet
    // (echelle : version réduite, attachée à sa boîte, pour une vignette)
    fondDe: (espace, id, echelle2) => {
      const t = id ? trouver(id) : courant;
      return t && ESPACES[espace] ? fondsDe(t, espace, echelle2 ? { k: echelle2, fixe: false } : {}).complet : null;
    },
    liste: () => tous().map((t) => ({ id: t.id, nom: t.nom, cat: t.cat, famille: t.famille, accent: t.accent })),
    // le fond « télé » d'un thème Themezer Wii U (sinon rien) : décor de la place des Mii (place3d.js)
    teleActuel: () => courant?.tele ? img(courant.tele) : null,
    teleMotif: () => !!courant?.teleMotif,
    // (le décor de place se répète seulement si le thème Wii U le demande : « Tiled »)
    manetteActuel: () => courant?.manette ? img(courant.manette) : null
  };
  return "th\xE8mes pr\xEAts";
})();
