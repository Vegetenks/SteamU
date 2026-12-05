(() => {
  const regles = [
    ['path[d^="M3 33H10.54"], path.pcv-chemin-wifi', "pcv-chemin-wifi", (e) => e.getAttribute("d")?.startsWith("M3 33H10.54") || false],
    // (lot 17) la pile dont le dessin garde un <rect> dans un <svg> imbriqué (theme-wiiu.src.css) : marquée sur la pile elle-même,
    // plus sur chaque <rect> de la page (chaque icône insérée changeait une classe lue par un :has() et réévaluait html et body)
    ["{{BatteryIcon@LegacySizing}}", "pcv-pile-rect", (e) => !!e.querySelector("svg svg rect")],
    [".DialogContent", "pcv-stockage", (e) => !!e.querySelector('[data-appid][role="button"]')],
    ["{{HeaderItem@Header}}", "pcv-sans-enfant", (e) => !e.firstElementChild],
    ["svg", "pcv-svg-vide", (e) => !e.querySelector('*:not([d=""])')],
    ["{{BasicUiRoot@BasicHome}}", "pcv-fond-transparent", (e) => !!e.querySelector(":scope > * > {{TransparentBackground@BasicHome}}")],
    ["#pcv-ar", "pcv-sous-ouvert", (e) => !!e.querySelector(":scope > .sousecran:not([hidden])")],
    ["#pcv-ar", "pcv-lecteur-ouvert", (e) => !!e.querySelector(":scope > :is(.musique, .paroles):not([hidden])")],
    // Les deux anciens ronds CSS de connexion n'ont aucun enfant pour dessiner le troisième point.
    // On conserve leur boîte et leur état Steam ; seuls ces indicateurs reçoivent le signe commun.
    ["{{LoadingSpinner@LoadAmin}}", "pcv-attente-cercle", (e) => {
      if (!e.querySelector(":scope > .pcv-points")) e.insertAdjacentHTML("beforeend", window.__pcvChargement.html());
      return true;
    }],
    // (25/11, fluidité) ces :has() du thème faisaient recalculer le style de toute la page à chaque insertion, partout
    // (80 à 140 ms par insertion sur la VM, plusieurs fois par ouverture de page) : marqués ici, la règle lit la marque
    [".ModalOverlayContent, .FullModalOverlay", "pcv-steamcord", (e) => !!e.querySelector(".sc-xv-side")],
    ["form", "pcv-liste-comptes", (e) => !!e.querySelector("{{Existing@UserList}}")],
    ["{{AbsoluteDiv@TopLevelTransition}}", "pcv-page-a-part", (e) => !!e.querySelector("{{PagedSettingsDialog@PagedSettingsDialog_PageList}}, #sgdb-wrap")],
    ["{{AbsoluteDiv@TopLevelTransition}}", "pcv-page-sgdb", (e) => !!e.querySelector("#sgdb-wrap")],
    ["#images-container", "pcv-images-pleines", (e) => !!e.querySelector(".asset-box-wrap")],
    [".Panel", "pcv-panneau-filet", (e) => !!e.querySelector(":scope > .Panel > hr")],
    [".Panel", "pcv-panneau-filet-voisin", (e) => !!e.querySelector(":scope > .Panel + hr")],
    [".Panel", "pcv-panneau-filet-voisin", (e) => !!e.querySelector(":scope > .Panel + hr")],
    // (le tracé de la pile Wi-Fi : la même lecture de « d » que la première règle, l'ordre des marques d'un passage n'étant pas garanti)
    ["svg", "pcv-svg-wifi", (e) => !!e.querySelector(':scope > path[d^="M3 33H10.54"]')]
  ];
  const sujets = regles.map(([s]) => s).join(","), marques = new Set(regles.map(([, c]) => c));
  const classesSteam = (texte) => (texte || "").split(/\s+/).filter((c) => c && !marques.has(c)).join(" ");
  const marquer = (e) => {
    for (const [s, c, lire] of regles) if (e.matches(s)) {
      const oui = lire(e);
      if (e.classList.contains(c) !== oui) e.classList.toggle(c, oui);
    }
  };
  window.__pcvRelationsTheme?.disconnect();
  document.querySelectorAll(sujets).forEach(marquer);
  window.__pcvRelationsTheme = new MutationObserver((changements) => {
    const touches = /* @__PURE__ */ new Set();
    for (const m of changements) {
      if (m.attributeName === "class" && classesSteam(m.oldValue) === classesSteam(m.target.getAttribute("class"))) continue;
      for (let e = m.target; e?.nodeType === 1; e = e.parentElement) if (e.matches(sujets)) touches.add(e);
      for (const n of m.addedNodes || []) if (n.nodeType === 1) {
        if (n.matches(sujets)) touches.add(n);
        n.querySelectorAll(sujets).forEach((e) => touches.add(e));
      }
    }
    touches.forEach(marquer);
  });
  window.__pcvRelationsTheme.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeOldValue: true,
    attributeFilter: ["class", "hidden", "data-appid", "role", "d"]
  });
})();
