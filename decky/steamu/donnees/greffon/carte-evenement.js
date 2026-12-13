(() => {
  const Tr = window.__pcvT || ((c) => c);
  const lire = (k) => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  };
  const gestesInverses = () => !!window.__pcvPlaceGestes?.inverses?.();
  const CARTES = {
    noel: {
      vue: "noel-2026",
      titre: "evenement.noel.titre",
      phrase: "evenement.noel.phrase",
      phraseInverse: "evenement.noel.phrase_inverse",
      avertissement: "evenement.noel.avertissement",
      // la vidéo de la place en fête (donnees/evenements/, main.py « @evenements/ ») ; l'image la remplace tant qu'elle se charge
      video: "@evenements/noel-2026.webm",
      image: "@evenements/noel-2026.jpg",
      themes: ["wiiu-neige", "3ds-noel", "nuit-noel", "pain-epice", "aurore-boreale", "foret-sapins"]
    }
  };
  const ONGLETS = [["wiiu", "categories.wiiu"], ["3ds", "categories.ds3"], ["couleurs", "categories.couleurs"]];
  const CAT_THEME = { "wiiu-neige": "wiiu", "3ds-noel": "3ds", "nuit-noel": "couleurs", "pain-epice": "couleurs", "aurore-boreale": "couleurs", "foret-sapins": "couleurs" };
  const cleVue = (nom) => "pcv-carte-vue-" + CARTES[nom].vue;
  const aMontrer = () => Object.keys(CARTES).find((n) => window.__pcvEvenements?.actif(n) && !lire(cleVue(n))) || null;
  const u = (n) => `calc(var(--u) * ${n})`;
  const STYLE = `
    #pcv-carte-evt { position: absolute; inset: 0; z-index: 30; font-family: var(--pcv-police); }
    #pcv-carte-evt .voile { position: absolute; inset: 0; z-index: 0; background: var(--pcv-voile-fort); backdrop-filter: blur(3px); }
    #pcv-carte-evt .cadre { position: absolute; z-index: 1; inset: ${u(96)} ${u(140)} ${u(110)}; max-width: ${u(840)}; margin: 0 auto; display: flex; align-items: center; justify-content: center; }
    #pcv-carte-evt .presentation { position: relative; flex-shrink: 0; width: 100%; max-height: 100%; overflow: auto; box-sizing: border-box; padding: ${u(22)} ${u(24)}; border-radius: ${u(26)};
      background: var(--pcv-carte); color: var(--pcv-texte); box-shadow: var(--pcv-reflet), 0 ${u(20)} ${u(53.333)} rgba(20, 35, 60, .35); }
    #pcv-carte-evt .haut { display: flex; align-items: center; gap: ${u(22)}; }
    #pcv-carte-evt .video { position: relative; flex: none; width: ${u(352)}; height: ${u(198)}; border-radius: ${u(18)}; overflow: hidden;
      background: var(--pcv-creux) center / cover; box-shadow: 0 0 0 ${u(3)} var(--pcv-lisere), 0 ${u(6)} ${u(16)} rgba(40, 60, 90, .25); }
    #pcv-carte-evt video { width: 100%; height: 100%; object-fit: cover; display: block; }
    #pcv-carte-evt .infos { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: ${u(10)}; }
    #pcv-carte-evt h1 { margin: 0; font-size: ${u(30)}; line-height: 1.1; font-weight: 900; }
    #pcv-carte-evt p { margin: 0; font-size: ${u(15)}; line-height: 1.38; font-weight: 800; color: var(--pcv-texte2); white-space: pre-line; }
    #pcv-carte-evt .geste-bascule { display: flex; align-items: center; gap: ${u(12)}; margin-top: ${u(2)}; padding: ${u(7)} ${u(10)} ${u(7)} ${u(14)}; border-radius: ${u(16)};
      background: var(--pcv-creux); color: var(--pcv-texte); font-size: ${u(14.5)}; font-weight: 900; box-shadow: inset 0 0 0 ${u(1.5)} var(--pcv-lisere); cursor: pointer; }
    #pcv-carte-evt .geste-bascule.f { background: var(--pcv-verre); box-shadow: var(--pcv-reflet), 0 0 0 ${u(3)} var(--pcv-anneau-c), 0 0 0 ${u(6)} var(--pcv-cyan-plein); }
    #pcv-carte-evt .rang { display: flex; align-items: stretch; justify-content: space-between; gap: ${u(12)}; padding: ${u(16)} 0 ${u(18)}; }
    #pcv-carte-evt .groupe { display: flex; flex-direction: column; align-items: center; gap: ${u(8)}; padding: ${u(9)} ${u(12)} ${u(11)}; border-radius: ${u(18)};
      background: var(--pcv-creux); box-shadow: inset 0 0 0 ${u(1.5)} var(--pcv-lisere); }
    #pcv-carte-evt .groupe[data-cat="couleurs"] { flex: 1; }
    #pcv-carte-evt .onglet-nom { font-size: ${u(13)}; font-weight: 900; letter-spacing: .04em; color: var(--pcv-texte2);
      padding: ${u(3)} ${u(11)}; border-radius: 999px; background: var(--pcv-carte); box-shadow: 0 0 0 ${u(1.5)} var(--pcv-lisere); }
    #pcv-carte-evt .groupe-th { display: flex; justify-content: space-around; align-items: flex-start; gap: ${u(10)}; width: 100%; }
    #pcv-carte-evt .th { display: flex; flex-direction: column; align-items: center; gap: ${u(6)}; width: ${u(96)}; }
    #pcv-carte-evt .vig { position: relative; width: ${u(84)}; aspect-ratio: 1; border-radius: var(--pcv-jaquette-rayon); overflow: hidden;
      box-shadow: 0 0 0 ${u(3.5)} var(--pcv-lisere), 0 ${u(5)} ${u(11)} rgba(60, 85, 120, .22); }
    #pcv-carte-evt .apercu { position: absolute; inset: 31%; display: grid; grid-template-columns: repeat(2, 1fr); gap: 12%; }
    #pcv-carte-evt .apercu i { border-radius: 22%; background: var(--a); box-shadow: var(--pcv-reflet); }
    #pcv-carte-evt .apercu i:nth-child(2), #pcv-carte-evt .apercu i:nth-child(3) { background: var(--pcv-lisere); }
    #pcv-carte-evt .nm { font-size: ${u(13.5)}; font-weight: 900; white-space: nowrap; }
    #pcv-carte-evt .avert { margin-top: ${u(30)}; text-align: center; font-size: ${u(12)}; font-weight: 700; opacity: .8; }
    #pcv-carte-evt .onglets { display: flex; justify-content: center; gap: ${u(28)}; padding-top: ${u(2)}; }
    #pcv-carte-evt .pcv-bouton-r { --bt: ${u(18.5)}; box-sizing: border-box; flex: none; min-width: ${u(230)}; }`;
  let enSortie = 0;
  let ouverte = null;
  const son = (n) => window.__pcvSon?.(n);
  const ressource = (chemin) => Promise.resolve((window.opener?.DeckyBackend || window.DeckyBackend)?.call("loader/call_plugin_method", window.__pcvGreffon?.nom, "ressource", chemin)).catch(() => null);
  const choisir = (k = ouverte.k, surInter = ouverte.surInter) => {
    ouverte.k = k;
    ouverte.surInter = !!surInter;
    ouverte.el.querySelectorAll(".pcv-bouton-r").forEach((b, j) => b.classList.toggle("f", !ouverte.surInter && j === k));
    ouverte.el.querySelector(".geste-bascule")?.classList.toggle("f", ouverte.surInter);
  };
  const fermer = () => {
    if (!ouverte) return;
    const o = ouverte;
    ouverte = null;
    enSortie++;
    const fin = () => {
      enSortie--;
      o.taille?.disconnect();
      o.el.remove();
      if (o.url) URL.revokeObjectURL(o.url);
    };
    if (window.__pcvApparition) window.__pcvApparition(o.el, true, ".presentation", fin);
    else fin();
  };
  const ACTIONS = [() => fermer(), () => {
    fermer();
    window.__pcvPlaceMontrer?.(false, false, () => window.__pcvPerso?.ouvrir("themes"));
  }];
  const agir = (k) => {
    son("choisir");
    ACTIONS[k]();
  };
  const majGestes = (el, c) => {
    const inv = gestesInverses(), b = el.querySelector(".geste-bascule");
    el.querySelector("p").textContent = Tr(inv && c.phraseInverse ? c.phraseInverse : c.phrase);
    if (b) {
      b.classList.toggle("oui", inv);
      b.setAttribute("aria-pressed", inv ? "true" : "false");
    }
  };
  const basculerGestes = () => {
    if (!ouverte) return;
    window.__pcvPlaceGestes?.basculer?.();
    majGestes(ouverte.el, CARTES[ouverte.nom]);
    son("choisir");
  };
  const montrer = (nom, racine) => {
    const c = CARTES[nom];
    if (!c || !racine) return false;
    fermer();
    document.getElementById("pcv-carte-evt")?.remove();
    const themes = window.__pcvThemes?.liste?.() || [];
    const installes = c.themes.map((id) => themes.find((t) => t.id === id)).filter(Boolean);
    const groupes = ONGLETS.map(([cat, cle]) => {
      const items = installes.filter((t) => (t.cat || CAT_THEME[t.id] || "couleurs") === cat);
      if (!items.length) return null;
      const g = document.createElement("div");
      g.className = "groupe";
      g.setAttribute("data-cat", cat);
      g.innerHTML = `<div class="onglet-nom"></div><div class="groupe-th"></div>`;
      g.querySelector(".onglet-nom").textContent = Tr(cle);
      g.querySelector(".groupe-th").append(...items.map((t) => {
        const d = document.createElement("div");
        d.className = "th";
        d.innerHTML = `<div class="vig"><span class="apercu"><i></i><i></i><i></i><i></i></span></div><div class="nm"></div>`;
        d.querySelector(".vig").style.cssText = `--a: ${t.accent}; background: ${window.__pcvThemes.fondDe("accueil", t.id, 0.16) || ""}`;
        d.querySelector(".nm").textContent = t.nom;
        return d;
      }));
      return g;
    }).filter(Boolean);
    const el = document.createElement("div");
    el.id = "pcv-carte-evt";
    const inter = c.phraseInverse ? `<div role="button" class="confid-ligne geste-bascule" aria-pressed="false"><span></span><i class="inter"></i></div>` : "";
    el.innerHTML = `<style>${STYLE}</style><div class="voile"></div><div class="cadre"><div class="presentation"><div class="haut"><div class="video"></div><div class="infos"><h1></h1><p></p>${inter}</div></div>
      <div class="rang"></div><div class="onglets"><div role="button" class="pcv-bouton-r blanc"></div><div role="button" class="pcv-bouton-r blanc"></div></div>${c.avertissement ? `<p class="avert"></p>` : ""}</div></div>`;
    el.querySelector("h1").textContent = Tr(c.titre);
    if (c.avertissement) el.querySelector(".avert").textContent = Tr(c.avertissement);
    if (c.phraseInverse) {
      const b = el.querySelector(".geste-bascule");
      b.querySelector("span").textContent = Tr("steamu.place.gestes.inverser");
      b.onclick = (e) => {
        e.stopPropagation();
        if (ouverte?.el === el) basculerGestes();
      };
    }
    majGestes(el, c);
    el.querySelector(".rang").append(...groupes);
    const [bPlace, bThemes] = el.querySelectorAll(".pcv-bouton-r");
    bPlace.textContent = Tr("evenement.voir_place");
    bThemes.textContent = Tr("evenement.voir_themes");
    [bPlace, bThemes].forEach((b, k) => {
      b.onclick = (e) => {
        e.stopPropagation();
        if (ouverte?.el === el) agir(k);
      };
    });
    racine.append(el);
    ouverte = { nom, el, k: 0, surInter: false, url: null };
    choisir(0, false);
    const cadre = el.querySelector(".cadre"), presentation = el.querySelector(".presentation");
    const ajuster = () => {
      if (!cadre.clientHeight) return;
      presentation.style.zoom = "1";
      presentation.style.width = "100%";
      const echelle = Math.min(1, cadre.clientHeight / presentation.scrollHeight);
      presentation.style.zoom = String(echelle);
      presentation.style.width = `${100 / echelle}%`;
      presentation.style.maxHeight = `${cadre.clientHeight / echelle}px`;
    };
    ajuster();
    if (typeof ResizeObserver !== "undefined") {
      ouverte.taille = new ResizeObserver(ajuster);
      ouverte.taille.observe(cadre);
    }
    window.__pcvDerriere?.(el.querySelector(".voile"), () => {
      son("retour");
      fermer();
    });
    window.__pcvApparition?.(el, false, ".presentation");
    son("dialogue");
    const zone = el.querySelector(".video");
    ressource(c.image).then((b) => {
      if (b && ouverte?.el === el) zone.style.backgroundImage = `url(data:image/jpeg;base64,${b})`;
    });
    ressource(c.video).then((b) => {
      if (!b || ouverte?.el !== el) return;
      ouverte.url = URL.createObjectURL(new Blob([Uint8Array.from(atob(b), (x) => x.charCodeAt(0))], { type: "video/webm" }));
      const v = document.createElement("video");
      Object.assign(v, { src: ouverte.url, muted: true, loop: true, autoplay: true, playsInline: true });
      zone.append(v);
    });
    return true;
  };
  const arrivee = (racine) => {
    const nom = aMontrer();
    if (!nom || window.__pcvBienvenue?.affichee?.()) return false;
    try {
      localStorage.setItem(cleVue(nom), "1");
    } catch (e) {
    }
    return montrer(nom, racine);
  };
  (window.__pcvManette ||= {}).carteEvenement = (b) => {
    if (!ouverte) return enSortie > 0;
    if (!ouverte.el.isConnected || ouverte.el.closest("[hidden]")) {
      fermer();
      return false;
    }
    const aInter = !!ouverte.el.querySelector(".geste-bascule");
    if (b === 2) {
      son("retour");
      fermer();
    } else if (b === 1) {
      if (ouverte.surInter) basculerGestes();
      else agir(ouverte.k);
    } else if (b === 9) {
      if (aInter && !ouverte.surInter) {
        choisir(ouverte.k, true);
        son("bouge");
      } else son("bord");
    } else if (b === 10) {
      if (ouverte.surInter) {
        choisir(ouverte.k, false);
        son("bouge");
      } else son("bord");
    } else if (b === 11 || b === 12) {
      if (ouverte.surInter) son("bord");
      else {
        const k = ouverte.k + (b === 12 ? 1 : -1);
        if (k < 0 || k > 1) son("bord");
        else {
          choisir(k, false);
          son("bouge");
        }
      }
    } else son("bord");
    return true;
  };
  window.__pcvCarteEvenement = { arrivee, montrer, fermer, aMontrer, gestesInverses, ouverte: () => ouverte?.nom || null, visible: () => !!ouverte || enSortie > 0, CARTES };
})();
