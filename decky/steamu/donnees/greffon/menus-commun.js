window.__pcvPE = (() => {
  const O = window.opener, d = document, h = d.documentElement;
  const principale = () => O.SteamUIStore.WindowStore.GamepadUIMainWindowInstance;
  const T = (k, vars) => {
    try {
      return (window.__pcvT || principale().m_BrowserWindow.__pcvT)?.(k, vars);
    } catch (e) {
      return null;
    }
  };
  (() => {
    try {
      const Tc = T;
      const V = {
        "--pcv-txt-aucun-telech": Tc("css.aucun_telechargement"),
        "--pcv-txt-alimentation": Tc("home.alimentation"),
        "--pcv-txt-en-ligne": Tc("home.en_ligne"),
        "--pcv-txt-mediatheque": Tc("place.mediatheque"),
        "--pcv-txt-choisir-jeu": Tc("css.choisir_jeu"),
        "--pcv-txt-filtrer": Tc("css.filtrer"),
        "--pcv-txt-boutique": Tc("spaces.boutique.nom"),
        "--pcv-txt-amis-discussions": Tc("css.amis_discussions"),
        "--pcv-txt-continuer": Tc("home.reprendre"),
        "--pcv-txt-reglages-rapides": Tc("acces.titre"),
        "--pcv-txt-notifications": Tc("spaces.notifs.nom"),
        "--pcv-txt-amis": Tc("spaces.amis.nom"),
        "--pcv-txt-performances": Tc("acces.performances"),
        "--pcv-txt-musique": Tc("acces.musique"),
        "--pcv-txt-aide": Tc("acces.aide"),
        "--pcv-txt-luminosite": Tc("acces.luminosite"),
        "--pcv-txt-desactive": Tc("acces.desactive"),
        "--pcv-txt-active": Tc("acces.active"),
        "--pcv-txt-volume": Tc("acces.volume"),
        "--pcv-txt-micro": Tc("acces.micro"),
        "--pcv-txt-mode-avion": Tc("acces.mode_avion"),
        "--pcv-txt-connecte": Tc("acces.connecte_statut")
      };
      for (const k in V) if (V[k]) h.style.setProperty(k, JSON.stringify(V[k]));
    } catch (e) {
    }
  })();
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const req = () => O.__pcvReq ||= (() => {
    let r;
    O.webpackChunksteamui.push([[/* @__PURE__ */ Symbol("pcv")], {}, (q) => {
      r = q;
    }]);
    return r;
  })();
  const magasin = (nom) => {
    if (O[nom]) return O[nom];
    const r = req();
    if (!r) return void 0;
    for (const id of Object.keys(r.m)) {
      if (!String(r.m[id]).includes("window." + nom + "=")) continue;
      let x;
      try {
        x = r(id);
      } catch (e) {
        continue;
      }
      for (const v of Object.values(x || {})) {
        try {
          if (typeof v?.Get === "function" && "s_Singleton" in v) {
            v.Get();
            if (O[nom]) return O[nom];
          }
        } catch (e) {
        }
      }
    }
    return O[nom];
  };
  const trouves = O.__pcvModules ||= {};
  const module = (cle, motif, test) => {
    if (cle in trouves) return trouves[cle];
    const r = req();
    for (const id of Object.keys(r.m)) {
      if (!String(r.m[id]).includes(motif)) continue;
      let x;
      try {
        x = r(id);
      } catch (e) {
        continue;
      }
      if (!x || typeof x !== "object") continue;
      for (const v of Object.values(x)) {
        try {
          if (test(v)) return trouves[cle] = v;
        } catch (e) {
        }
      }
    }
    return trouves[cle] = null;
  };
  const flou = () => module("flou", "SetForceSuppressBlur", (v) => typeof v?.SetForceSuppressBlur === "function" && typeof v?.SetBlurEnabled === "function");
  const gamescope = () => module("gamescope", "SetBlurParams", (v) => typeof v?.SetBlurParams === "function" && typeof v?.GetState === "function");
  const FLOU = (mode) => ({ mode, radius: 32, fade_duration_ms: 300 });
  const unOuvert = () => Object.values(O.__pcvFlouFen || {}).some(Boolean);
  const flouter = (id, oui) => {
    (O.__pcvFlouFen ||= {})[id] = oui;
    const g = gamescope();
    if (!g) return false;
    try {
      g.SetBlurParams(FLOU(unOuvert() ? 2 : 0));
    } catch (e) {
    }
    return true;
  };
  const flouSuspendre = (oui) => {
    try {
      gamescope()?.SetBlurParams(FLOU(oui || !unOuvert() ? 0 : 2));
    } catch (e) {
    }
  };
  let coupeT = 0;
  const flouCoupe = () => {
    const c = () => {
      try {
        gamescope()?.SetBlurParams({ mode: 0, radius: 32, fade_duration_ms: 0 });
      } catch (e) {
      }
    };
    c();
    clearInterval(coupeT);
    coupeT = setInterval(c, 20);
    setTimeout(() => clearInterval(coupeT), 3e3);
    return new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(ok, 30))));
  };
  const flouCoupeFin = () => clearInterval(coupeT);
  const devant = () => {
    try {
      return !!window.__pcvBridge.runningApp() && !!principale().m_BrowserWindow.document.querySelector("{{TransparentBackground@BasicHome}}");
    } catch (e) {
      return false;
    }
  };
  const FLOU_MAQUETTE = 12, LARGEUR_FOND = 480;
  const decky = () => Promise.race([
    O.DeckyBackend?.call("loader/call_plugin_method", window.__pcvGreffon.nom, "instantane", window.__pcvBridge?.runningApp()?.appid || O.__pcvBridge?.runningApp()?.appid || 0) ?? Promise.reject(),
    new Promise((_, non) => setTimeout(non, 6e3))
  ]).then((u) => {
    if (!u) throw 0;
    if (u.startsWith("http")) {
      O.__pcvApercu = u.replace(/\/photo$/, "");
      const c = d.createElement("canvas");
      return brute(u, c).then(() => c);
    }
    const im = new Image();
    im.src = u;
    return im.decode().then(() => im);
  });
  const photo = () => (O.__pcvApercu ? ((c) => brute(O.__pcvApercu + "/fixe", c).then(() => c))(d.createElement("canvas")) : Promise.reject()).catch(decky).then((im) => {
    const p = { toile: im.getContext ? im : null };
    p.pret = (p.toile ? apresEntree() : Promise.resolve()).then(() => {
      const W = im.naturalWidth || im.width, H = im.naturalHeight || im.height;
      let [t, b, g, dr] = [0, 0, 0, 0];
      if (im.bande === void 0) {
        const R = 4, sw = Math.ceil(W / R), sh = Math.ceil(H / R), c = d.createElement("canvas");
        c.width = sw;
        c.height = sh;
        const x = c.getContext("2d", { willReadFrequently: true });
        x.drawImage(im, 0, 0, sw, sh);
        const px = x.getImageData(0, 0, sw, sh).data;
        [t, b, g, dr] = bandes(sw, sh, R, (X, Y) => {
          const i = (Y * sw + X) * 4;
          return px[i] < 8 && px[i + 1] < 8 && px[i + 2] < 8;
        });
      }
      const w = W - g - dr, hh = H - t - b, net = d.createElement("canvas");
      net.width = w;
      net.height = hh;
      net.getContext("2d").drawImage(im, g, t, w, hh, 0, 0, w, hh);
      const blob = (cv, q) => new Promise((ok) => cv.toBlob((b2) => ok(URL.createObjectURL(b2)), "image/jpeg", q));
      return Promise.all([blob(net, 0.9), blob(floue(net), 0.85)]).then(([n, fl]) => {
        adresses.forEach((u) => URL.revokeObjectURL(u));
        adresses = [n, fl];
        Object.assign(p, { net: n, flou: fl, bande: im.bande ?? t / H, rogne: im.rogne || [t / H, b / H, g / W, dr / W] });
      });
    });
    return p;
  });
  const APRES_ENTREE_MS = 450;
  const apresEntree = () => new Promise((ok) => {
    const r = d.getElementById("pcv-home"), t0 = performance.now();
    const f = () => !r || performance.now() - t0 > 1e3 ? ok() : r.classList.contains("anim") ? setTimeout(ok, r.entreeA + APRES_ENTREE_MS - performance.now()) : requestAnimationFrame(f);
    f();
  });
  let adresses = [];
  const bandes = (sw, sh, R, noir) => {
    const bande = (max, pt) => {
      let k = 0;
      while (k < max && [...Array(16)].every((_, j) => pt(k, j))) k++;
      return k;
    };
    const rang = (k, j) => noir(Math.floor(j * (sw - 1) / 15), k), rangBas = (k, j) => noir(Math.floor(j * (sw - 1) / 15), sh - 1 - k);
    const col = (k, j) => noir(k, Math.floor(j * (sh - 1) / 15)), colD = (k, j) => noir(sw - 1 - k, Math.floor(j * (sh - 1) / 15));
    let [t, b, g, dr] = [bande(sh / 3, rang), bande(sh / 3, rangBas), bande(sw / 3, col), bande(sw / 3, colD)];
    if (Math.abs(t - b) > 1) t = b = 0;
    if (Math.abs(g - dr) > 1) g = dr = 0;
    if (t) {
      t = (t + 1) * R;
      b = (b + 1) * R;
    }
    if (g) {
      g = (g + 1) * R;
      dr = (dr + 1) * R;
    }
    return [t, b, g, dr];
  };
  const floue = (src) => {
    const w = src.naturalWidth || src.width, h2 = src.naturalHeight || src.height;
    const f = d.createElement("canvas"), fw = f.width = LARGEUR_FOND, fh = f.height = LARGEUR_FOND * 1200 / 1920, k = Math.max(fw / w, fh / h2) * 1.04, fx = f.getContext("2d");
    fx.filter = `blur(${FLOU_MAQUETTE * LARGEUR_FOND / 1920}px) saturate(1.05)`;
    fx.drawImage(src, (fw - w * k) / 2, (fh - h2 * k) / 2, w * k, h2 * k);
    return f;
  };
  const NOIR_Y = 23;
  const brute = (u, c = d.createElement("canvas"), peindre = () => true, max = null, rogne = null) => fetch(u, { cache: "no-store" }).then(async (r) => {
    if (!r.ok) throw r.status;
    const [w, h2, pas] = ["X-Largeur", "X-Hauteur", "X-Pas"].map((k2) => +r.headers.get(k2)), o = await r.arrayBuffer(), Y = new Uint8Array(o, 0, pas * h2), R = 4;
    const bgrx = r.headers.get("X-Format") === "BGRX", noir = bgrx ? (X, Z) => Y[Z * R * pas + X * R * 4 + 1] < 8 : (X, Z) => Y[Z * R * pas + X * R] < NOIR_Y;
    const pair = (v) => v + (v & 1), [t, b, g, dr] = rogne ? rogne.map((f2, i) => pair(Math.round(f2 * (i < 2 ? h2 : w)))) : bandes(Math.ceil(w / R), Math.ceil(h2 / R), R, noir).map(pair);
    const vw = w - g - dr, vh = h2 - t - b, f = new VideoFrame(o, bgrx ? { format: "BGRX", codedWidth: w, codedHeight: h2, timestamp: 0, layout: [{ offset: 0, stride: pas }] } : {
      format: "NV12",
      codedWidth: w,
      codedHeight: h2,
      timestamp: 0,
      layout: [{ offset: 0, stride: pas }, { offset: pas * h2, stride: pas }],
      colorSpace: { matrix: "smpte170m", primaries: "smpte170m", transfer: "smpte170m", fullRange: false }
    });
    const k = max ? Math.min(1, max.w / vw, max.h / vh) : 1, cw = Math.round(vw * k), ch = Math.round(vh * k);
    try {
      if (!peindre()) return false;
      if (c.width !== cw || c.height !== ch) Object.assign(c, { width: cw, height: ch });
      c.getContext("2d").drawImage(f, g, t, vw, vh, 0, 0, cw, ch);
      c.bande = t / h2;
      c.rogne = [t / h2, b / h2, g / w, dr / w];
    } finally {
      f.close();
    }
    return true;
  });
  const I = window.__pcvIcones;
  const ico = (n) => I.svg(n, { classe: "ico" });
  const pastille = (n, c) => `<span class="pastille"${c ? ` style="color:${c}"` : ""}>${ico(n)}</span>`;
  const pile = (cl = "", cachee = false) => `<span class="pile ${cl}" id="header"${cachee ? " hidden" : ""}></span>`;
  const etat = () => window.__pcvEtat.html("entre", "--d:.15s");
  const bouton = (a, cl, dl, c, p, texte) => `<div class="bouton verre ${cl} entre" style="--d:${dl}s" data-a="${a}">${pastille(p, c)}${texte}</div>`;
  const liste = (e, cfg) => {
    const racine = e.racine, id = "liste-" + cfg.cle, depuis = e.focus(), I2 = window.__pcvIcones;
    let v = racine.querySelector(`[data-liste="${id}"]`);
    if (!v) {
      v = d.createElement("div");
      v.className = "voile liste" + (cfg.pres ? " voile-options" : "");
      v.dataset.liste = id;
      v.innerHTML = cfg.pres ? `<div class="pcv-bulle-options on"></div>` : `<div class="fenetre-liste verre pcv-fenetre"><div class="entete-liste">${pastille(cfg.p, cfg.c)}<span>${esc(cfg.titre)}</span></div><div class="liste-panneau defile"></div></div>`;
      racine.appendChild(v);
    }
    const actuelle = cfg.lire(), premier = cfg.choix.findIndex((x) => x.valeur === actuelle);
    if (cfg.pres) {
      const b = v.querySelector(".pcv-bulle-options");
      b.innerHTML = cfg.choix.map((x, i) => `<button class="${i ? "" : "premier"}" data-a="liste-choix:${id}:${esc(String(x.valeur))}">${I2.rond(x.ic)}${esc(x.texte)}</button>`).join("");
      v.__pcvCfg = cfg;
      v.__pcvDepuis = depuis;
      e.ouvrirVoile(v);
      I2.placerBulle(b, cfg.pres.getBoundingClientRect());
      return;
    }
    v.querySelector(".liste-panneau").innerHTML = cfg.choix.map((x, i) => `<div class="elt-liste${x.valeur === actuelle ? " oui" : ""}${i === Math.max(0, premier) ? " premier" : ""}" data-a="liste-choix:${id}:${esc(String(x.valeur))}">${esc(x.texte)}<span class="coche">\u2713</span></div>`).join("");
    v.__pcvCfg = cfg;
    v.__pcvDepuis = depuis;
    e.ouvrirVoile(v);
  };
  const listeChoisir = (e, idEtValeur) => {
    const i = idEtValeur.indexOf(":"), id = idEtValeur.slice(0, i), val = idEtValeur.slice(i + 1);
    const v = e.racine.querySelector(`[data-liste="${id}"]`);
    if (!v) return;
    try {
      v.__pcvCfg?.ecrire(val);
    } catch (x) {
    }
    const depuis = v.__pcvDepuis;
    e.fermerVoile(v);
    if ([...e.racine.querySelectorAll(".voile:not([hidden])")].length) return e.premier();
    if (depuis?.isConnected && depuis.getBoundingClientRect().width) e.poser(depuis);
    else e.premier();
  };
  const voisin = (de, candidats, dx, dy) => {
    const a = de.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let mieux = null, score = Infinity;
    for (const e of candidats) {
      if (e === de) continue;
      const b = e.getBoundingClientRect();
      if (!b.width) continue;
      if (dx > 0 && b.left < a.right - 8 || dx < 0 && b.right > a.left + 8 || dy > 0 && b.top < a.bottom - 8 || dy < 0 && b.bottom > a.top + 8) continue;
      const bx = b.left + b.width / 2, by = b.top + b.height / 2, s = (bx - ax) * dx + (by - ay) * dy + 2.2 * Math.abs((bx - ax) * dy + (by - ay) * dx);
      if (s < score) {
        score = s;
        mieux = e;
      }
    }
    return mieux;
  };
  const ecran = (o) => {
    const VERROU_MAX_MS = 2500;
    const SORTIE_MAX_MS = 400;
    let termine = false;
    const racine = d.createElement("div");
    racine.id = o.id;
    racine.className = "pcv-pe";
    racine.hidden = true;
    const t = (k) => `<span class="tch" data-t="${k}"></span>`;
    racine.innerHTML = `<div class="fond"></div><div class="nacre"></div>${o.html}<div class="legende entre" style="--d:.46s"><div class="pilule verre epaules-leg">${t(5)}${t(6)}<span class="lb-txt">${T("menus.morceau") || "Morceau"}</span></div><div class="pilule verre epaules-leg">${t(7)}${t(8)}${T("menus.lecteur") || "Lecteur"}</div><div class="pilule verre y-leg" data-a="y">${t(4)}<span class="y-txt">${T("touche.options")}</span></div><div class="pilule verre x-leg" data-a="x">${t(3)}<span class="x-txt">${T("acces.pause_legende") || "Pause"}</span></div><div class="pilule verre" data-a="retour">${t(2)}<span class="retour"></span></div><div class="pilule verre">${t(1)}<span class="a-txt"></span></div></div>`;
    d.body.appendChild(racine);
    const mien = o.id === "pcv-home" ? 1 : 2;
    let fermetureEnAttente = null, delaiVerrou = 0, dansSuite = false;
    let jouees = [];
    const cles = {}, imagesCles = (nom) => {
      if (cles[nom]?.length) return cles[nom];
      for (const s of d.styleSheets) {
        let l = [];
        try {
          l = s.cssRules;
        } catch (e) {
        }
        for (const r of l) if (r instanceof CSSKeyframesRule && r.name === nom) return cles[nom] = [...r.cssRules].map((k) => Object.assign(
          { offset: k.keyText === "from" ? 0 : k.keyText === "to" ? 1 : parseFloat(k.keyText) / 100 },
          ...[...k.style].map((p) => ({ [p.replace(/-([a-z])/g, (x, c) => c.toUpperCase())]: k.style.getPropertyValue(p) }))
        ));
      }
      return [];
    };
    const arreterAnims = () => jouees.splice(0).forEach((a) => a.cancel());
    const delaiD = (el) => (parseFloat(el.style.getPropertyValue("--d")) || 0) * 1e3;
    const jouer = (f) => {
      arreterAnims();
      if (h.classList.contains("pcv-sans-mouvement")) return jouees;
      const cs = getComputedStyle(racine), ms = (v) => {
        const x = cs.getPropertyValue(v).trim();
        return parseFloat(x) * (x.endsWith("ms") ? 1 : 1e3);
      };
      f(cs, ms, (el, nom, t2) => jouees.push(el.animate(imagesCles(nom), { fill: "both", ...t2 })));
      return jouees;
    };
    const entree = () => jouer((cs, ms, a) => {
      const duration = ms("--pcv-panneau-duree"), easing = cs.getPropertyValue("--pcv-panneau-courbe").trim() || "ease", home = o.id === "pcv-home", leger = home && racine.classList.contains("leger"), retrecit = home && racine.classList.contains("retrecit");
      for (const el of racine.querySelectorAll(".entre:not(.deplacee)")) {
        const parait = retrecit && el.matches(".jeu");
        a(el, parait ? "pcv-home-parait" : home && el.matches(".titre") ? "pcv-home-entre-c" : "pcv-home-entre", { duration, easing, delay: leger || parait ? 0 : delaiD(el) });
      }
    });
    const sortie = () => jouer((cs, ms, a) => {
      const duree = ms("--pcv-sortie-duree"), cascade = ms("--pcv-sortie-cascade"), k = parseFloat(cs.getPropertyValue("--pcv-sortie-k"));
      for (const el of racine.querySelectorAll(".entre")) a(
        el,
        o.id === "pcv-home" && el.matches(".titre") ? "pcv-pe-sort-c" : "pcv-pe-sort",
        { duration: duree, delay: Math.max(0, cascade - delaiD(el) * k), easing: "ease-in" }
      );
      for (const el of racine.querySelectorAll(".fond, .nacre")) a(el, "pcv-pe-sort-fond", { duration: cascade + duree });
    });
    const maintenant = () => performance.timeOrigin + performance.now(), verrouille = (ms, n) => Object.entries(ms.__pcvVerrou || {}).some(([k, t2]) => (n == null || +k === n) && t2 > maintenant());
    const verrou = (oui) => {
      let ms;
      try {
        ms = principale().MenuStore;
      } catch (e) {
        return;
      }
      (ms.__pcvVerrou ||= {})[mien] = oui ? maintenant() + VERROU_MAX_MS : 0;
      clearTimeout(delaiVerrou);
      if (oui) {
        delaiVerrou = setTimeout(() => verrou(false), VERROU_MAX_MS);
        return;
      }
      const f = fermetureEnAttente;
      fermetureEnAttente = null;
      if (f) return ms.__pcvVideurs?.[mien]?.(f);
      if (ms.__pcvEnAttente != null && !verrouille(ms)) {
        const n = ms.__pcvEnAttente;
        ms.__pcvEnAttente = null;
        setTimeout(() => {
          try {
            ms.ToggleSideMenu(n);
          } catch (e) {
          }
        });
      }
    };
    try {
      const ms = principale().MenuStore, v = ms.__pcvVideurs ||= {};
      v[mien] = (suite) => {
        if (racine.hidden || d.visibilityState !== "visible" || dansSuite) return suite();
        if (verrouille(ms, mien) && !racine.classList.contains("attente")) {
          fermetureEnAttente = suite;
          return;
        }
        verrou(true);
        cancelAnimationFrame(depart);
        let fait = false;
        const go = () => {
          if (fait) return;
          fait = true;
          dansSuite = true;
          try {
            suite();
          } finally {
            dansSuite = false;
          }
          if (ouvertPourMoi() && montre) montre = false;
          tour();
          verrou(false);
        };
        const vider = () => {
          racine.classList.add("attente");
          racine.classList.remove("fermeture");
          arreterAnims();
          requestAnimationFrame(() => requestAnimationFrame(go));
          setTimeout(go, 120);
        };
        if (racine.classList.contains("glisse") || racine.classList.contains("attente")) return vider();
        racine.classList.remove("anim", "masque-ouverture");
        racine.classList.add("fermeture");
        let vide = false;
        const fin2 = () => {
          if (!vide) {
            vide = true;
            vider();
          }
        };
        Promise.allSettled(sortie().map((a) => a.finished)).then(fin2);
        setTimeout(fin2, SORTIE_MAX_MS);
      };
      if (!ms.__pcvOrig) {
        const orig = ms.__pcvOrig = { CloseSideMenus: ms.CloseSideMenus, ToggleSideMenu: ms.ToggleSideMenu, OpenSideMenu: ms.OpenSideMenu };
        const habille = (nom, ferme) => function(...a) {
          const cur = ms.m_eOpenSideMenu, f = ms.__pcvVideurs?.[cur];
          if (cur && ferme(cur, a[0], a[1]) && f) return f(() => orig[nom].apply(this, a));
          return orig[nom].apply(this, a);
        };
        ms.CloseSideMenus = habille("CloseSideMenus", () => true);
        ms.ToggleSideMenu = habille("ToggleSideMenu", (cur, x, forcer) => x === cur && !forcer);
        ms.OpenSideMenu = habille("OpenSideMenu", (cur, x) => x !== cur);
      }
    } catch (e) {
    }
    const $ = (s) => racine.querySelector(s), voile = () => [...racine.querySelectorAll(".voile:not([hidden], [inert])")].pop() || null;
    const fermerVoiles = () => racine.querySelectorAll(".voile").forEach((v) => {
      v.hidden = true;
    });
    let zoomTheme = 0;
    const echelle = (ev) => {
      if (ev || !zoomTheme) zoomTheme = parseFloat(getComputedStyle(h).zoom) || 1;
      const z = zoomTheme, k = Math.min(innerWidth / 1920, innerHeight / 1200);
      racine.style.zoom = k / z;
      racine.style.width = innerWidth / k + "px";
      racine.style.height = innerHeight / k + "px";
    };
    const peindreEtat = () => {
      try {
        const D = principale().m_BrowserWindow.document, sel = "#header {{HeaderItem@Header}}{{BatteryIcon@HeaderItem}}";
        let s = D.querySelector(sel);
        if (!s) for (const w of principale().m_FocusNavContext.m_rgGamepadNavigationTrees.map((a) => a.m_window)) {
          try {
            if (/^QuickAccess/.test(w.name)) s = [...w.document.querySelectorAll(sel)].find((x) => !x.closest(".pile"));
          } catch (e) {
          }
          if (s) break;
        }
        h.classList.toggle("pcv-bat-bas", D.documentElement.classList.contains("pcv-bat-bas"));
        h.dataset.pcvApparence = D.documentElement.dataset.pcvApparence || "clair";
        const cs = getComputedStyle(D.documentElement);
        for (const v of ["--pcv-accent", "--pcv-accent2", "--pcv-cyan", "--pcv-cyan-plein", "--pcv-verre", "--pcv-fenetre-fond", "--pcv-fenetre-texte", "--pcv-fenetre-texte2", "--pcv-fenetre-texte3", "--pcv-fenetre-verre", "--pcv-fenetre-carte", "--pcv-fenetre-creux"]) {
          const ac = cs.getPropertyValue(v).trim();
          for (const r of [racine, document.documentElement]) if (ac) r.style.setProperty(v, ac);
          else r.style.removeProperty(v);
        }
        const bac = getComputedStyle(D.documentElement).getPropertyValue("--pcv-bat-accent").trim();
        if (bac) racine.style.setProperty("--pcv-bat-accent", bac);
        else racine.style.removeProperty("--pcv-bat-accent");
        window.__pcvEtat.peindre(racine, s);
      } catch (e) {
      }
      try {
        const pers = window.__pcvBridge.compteCourant();
        racine.querySelectorAll(".pseudo").forEach((e) => {
          e.textContent = pers?.nom || "";
        });
        const tete = getComputedStyle(principale().m_BrowserWindow.document.documentElement).getPropertyValue("--pcv-tete-mii").trim();
        racine.style.setProperty("--pcv-pe-tete", tete || `url(${JSON.stringify(pers?.avatar || "")})`);
      } catch (e) {
      }
    };
    let focus = null;
    const zone = () => voile() || racine;
    const visible = (e) => e.getBoundingClientRect().width > 0;
    let famille = "";
    const legende = () => {
      $(".retour").textContent = !voile() && o.legende?.() || T("touche.retour");
      const y = focus?.dataset.y;
      $(".y-leg").classList.toggle("montre", !!y);
      if (y) $(".y-txt").textContent = focus.dataset.yNom || T("menus.reglages") || "R\xE9glages";
      $(".a-txt").textContent = focus?.closest(".confirme") ? focus.textContent.trim() : focus?.dataset.aNom || T("touche.choisir");
      const rg = !rang && focus && o.ranger?.(focus);
      racine.classList.toggle("leg-deplacer", !!rg);
      if (rg) $(".x-txt").textContent = o.options ? T("touche.options") : rg.verbe;
      if (rang) {
        $(".a-txt").textContent = T("touche.poser");
        $(".retour").textContent = T("home.annuler");
      }
      const f = JSON.stringify(window.__pcvIcones?.touche?.(1) || "");
      if (f === famille) return;
      famille = f;
      racine.querySelectorAll(".legende [data-t]").forEach((x) => {
        x.innerHTML = window.__pcvIcones?.touche?.(+x.dataset.t) || "";
      });
    };
    let doigt = false;
    const poser = (el) => {
      focus?.classList.remove("f");
      focus = el || null;
      if (!doigt) focus?.classList.add("f");
      const dl = focus?.closest(":is(.droite, .defile)");
      if (dl) {
        if (focus === dl.querySelector("[data-a]")) dl.scrollTop = 0;
        else focus.scrollIntoView({ block: "nearest" });
      }
      legende();
      o.focus?.(focus);
    };
    const premier = () => poser([...zone().querySelectorAll(voile() ? ".premier" : o.premier)].find(visible));
    const son = (g) => {
      try {
        principale().m_BrowserWindow.__pcvSon?.(g);
      } catch (e) {
      }
    };
    const bouger = ([dx, dy]) => {
      if (!focus || !zone().contains(focus) || !visible(focus)) return premier();
      const impose = o.voisin?.(focus, dx, dy);
      if (impose !== void 0) {
        son(impose ? "bouge" : "bord");
        return impose && poser(impose);
      }
      const mieux = voisin(focus, [...zone().querySelectorAll("[data-a]")].filter((e) => !(e.closest(".legende, [inert]") || e.contains(focus) || focus.contains(e))), dx, dy);
      son(mieux ? "bouge" : "bord");
      if (mieux) poser(mieux);
    };
    const agir = (el) => {
      if (finRang(true)) return;
      const a = el?.dataset.a;
      if (!a) return;
      if (a === "retour") return retour();
      if (a === "y") return focus?.dataset.y && o.y?.(focus);
      if (a === "x") return toucheX(focus);
      const i = a.indexOf(":");
      o.agir(i < 0 ? a : a.slice(0, i), i < 0 ? "" : a.slice(i + 1), el);
    };
    let avant = null;
    const ouvrirVoile = (v) => {
      if (!voile()) avant = focus;
      v.hidden = false;
      window.__pcvApparition(v, false, ".fenetre, .fenetre-liste");
      premier();
    };
    const fermerVoile = (v) => {
      window.__pcvApparition(v, true, ".fenetre, .fenetre-liste");
      v.hidden = true;
    };
    const retour = () => {
      if (finRang(false) || o.avantRetour?.()) return;
      if (voile()) {
        const v = voile(), dep = v.__pcvDepuis;
        fermerVoile(v);
        if (dep?.isConnected && visible(dep)) return poser(dep);
        if (!voile() && avant && visible(avant)) return poser(avant);
        return premier();
      }
      o.retour();
    };
    let rang = null, main = null;
    const rond = (k) => {
      let x;
      try {
        x = principale().m_BrowserWindow.__pcvTouche?.(k);
      } catch (y) {
      }
      const [t2, c, l] = x || ["", "var(--pcv-touche-neutre)", k === 1 ? "A" : "B"];
      return `<u style="background:${c}">${l || esc(t2)}</u>`;
    };
    const aideRang = (p, oui) => {
      racine.classList.toggle("en-rangement", oui);
      if (!p) return;
      p.hidden = !oui;
      p.innerHTML = oui ? `<span>${T("console.rangement")}</span><span>\u2725 ${T("console.deplacer")}</span><span>${rond(1)}${T("console.poser")}</span><span>${rond(2)}${T("console.annuler")}</span>` : "";
    };
    const fantome = (t2) => {
      const r = t2.getBoundingClientRect(), k = racine.offsetWidth / racine.getBoundingClientRect().width || 1, f = t2.cloneNode(true);
      f.removeAttribute("data-a");
      f.classList.remove("f", "porte", "entre");
      f.classList.add("fantome");
      Object.assign(f.style, { left: "0px", top: "0px", width: t2.offsetWidth + "px", height: t2.offsetHeight + "px" });
      (t2.closest(".voile") || t2.parentElement).appendChild(f);
      const o2 = f.getBoundingClientRect();
      Object.assign(f.style, { left: (r.left - o2.left) * k + "px", top: (r.top - o2.top) * k + "px" });
      f.classList.add("porte");
      return { f, k, r };
    };
    const placer = () => {
      const { f, k, r } = rang.fant, b = main ? { left: r.left + main.p.x - main.x, top: r.top + main.p.y - main.y } : rang.l[rang.i].getBoundingClientRect();
      f.style.translate = `${(b.left - r.left) * k}px ${(b.top - r.top) * k}px`;
    };
    const prendreTuile = (el, c) => {
      const l = [...el.parentElement.children].filter((x) => x.matches("[data-a]") && visible(x));
      rang = { ...c, l, i: l.indexOf(el), tous: [...el.parentElement.children], parent: el.parentElement, aide: (el.closest(".voile") || racine).querySelector(".pcv-aide-rangement"), fant: fantome(el) };
      el.classList.add("porte");
      son("prendre");
      aideRang(rang.aide, true);
      poser(el);
    };
    const toucheX = (f) => {
      if (o.options?.(f)) return;
      const c = !rang && f && o.ranger?.(f);
      return c ? prendreTuile(f, c) : o.touche?.(3, f);
    };
    const echangerTuile = (k) => {
      const l = rang.l, n = rang.i + k;
      if (n < 0 || n >= l.length) return false;
      const a = l[rang.i], b = l[n], repere = d.createComment("");
      a.replaceWith(repere);
      b.replaceWith(a);
      repere.replaceWith(b);
      [l[rang.i], l[n]] = [b, a];
      rang.i = n;
      a.classList.add("deplacee");
      b.classList.add("deplacee");
      poser(a);
      placer();
      return true;
    };
    const ligne = () => rang.l.filter((x) => x.offsetTop === rang.l[0].offsetTop).length;
    const finRang = (garder) => {
      if (!rang) return false;
      const r = rang;
      rang = null;
      main = null;
      r.fant.f.remove();
      r.l[r.i].classList.remove("porte");
      if (garder) r.poser(r.l.map((x) => x.dataset.a));
      else r.tous.forEach((x) => {
        if (x.parentNode !== r.parent || r.parent.lastElementChild !== x) {
          x.classList.add("deplacee");
          r.parent.appendChild(x);
        }
      });
      son(garder ? "poser" : "retour");
      aideRang(r.aide, false);
      legende();
      return true;
    };
    const suivreDoigt = (p) => {
      if (!rang || !main) return;
      main.p = p;
      const el = rang.l[rang.i];
      const n = rang.l.findIndex((x) => {
        if (x === el) return false;
        const r = x.getBoundingClientRect();
        return p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
      });
      if (n >= 0) while (rang.i !== n) echangerTuile(n > rang.i ? 1 : -1);
      placer();
    };
    const bordDoigt = () => {
      if (!main || !rang) return;
      const l = rang.parent.closest(".defile"), p = main.p;
      if (l) {
        const r = l.getBoundingClientRect(), v = p.y < r.top + 90 ? -14 : p.y > r.bottom - 90 ? 14 : 0;
        if (v) {
          const s = l.scrollTop;
          l.scrollTop += v;
          if (l.scrollTop !== s) suivreDoigt(p);
        }
      }
      requestAnimationFrame(bordDoigt);
    };
    racine.addEventListener("touchmove", (ev) => {
      if (main) ev.preventDefault();
    }, { passive: false });
    let long = 0, annule = false, x0 = 0, y0 = 0;
    racine.addEventListener("pointerdown", (ev) => {
      if (!doigt) {
        doigt = true;
        focus?.classList.remove("f");
      }
      const el = ev.target.closest("[data-y]");
      clearTimeout(long);
      annule = false;
      x0 = ev.clientX;
      y0 = ev.clientY;
      const t2 = !el && !rang && ev.target.closest("[data-a]"), c = t2 && o.ranger?.(t2), id = ev.pointerId;
      if (el) long = setTimeout(() => {
        annule = true;
        poser(el);
        o.y?.(el);
      }, 600);
      else if (c) long = setTimeout(() => {
        if (!t2.isConnected) return;
        annule = true;
        defile = null;
        if (o.options) {
          poser(t2);
          if (o.options(t2)) return;
        }
        const p = versScene({ clientX: x0, clientY: y0 });
        prendreTuile(t2, c);
        main = { id, x: p.x, y: p.y, p };
        requestAnimationFrame(bordDoigt);
      }, 450);
    });
    racine.addEventListener("pointermove", (ev) => {
      if (main && ev.pointerId === main.id) return suivreDoigt(versScene(ev));
      if (!annule && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 12 && ev.buttons) {
        annule = true;
        clearTimeout(long);
      }
    });
    racine.addEventListener("pointerup", (ev) => {
      clearTimeout(long);
      if (main && ev.pointerId === main.id) finRang(true);
    });
    racine.addEventListener("pointercancel", (ev) => {
      clearTimeout(long);
      if (main && ev.pointerId === main.id) finRang(false);
    });
    const versScene = (ev) => {
      const R = racine.getBoundingClientRect(), k = R.width / innerWidth || 1;
      return { x: R.left + ev.clientX * k, y: R.top + ev.clientY * k };
    };
    let defile = null;
    racine.addEventListener("pointerdown", (ev) => {
      const l = ev.pointerType !== "touch" && ev.target.closest(".defile");
      defile = l ? { l, y: versScene(ev).y, s: l.scrollTop, id: ev.pointerId } : null;
    });
    racine.addEventListener("pointermove", (ev) => {
      if (!defile || ev.pointerId !== defile.id || !ev.buttons) return;
      defile.l.scrollTop = defile.s - (versScene(ev).y - defile.y);
    });
    racine.addEventListener("pointerup", () => {
      defile = null;
    });
    racine.addEventListener("pointercancel", () => {
      defile = null;
    });
    racine.addEventListener("click", (ev) => {
      if (annule) return;
      if (ev.target?.matches?.(".voile.liste") && ev.target === voile()) return retour();
      const el = ev.target.closest("[data-a]");
      if (!el) return;
      if (!el.closest(".legende")) poser(el);
      agir(el);
    });
    const DIRS = { 9: [0, -1], 10: [0, 1], 11: [-1, 0], 12: [1, 0] };
    const touche = (ev) => {
      const b = ev.detail?.button;
      if (racine.hidden || !(b >= 1 && b <= 14) || o.laisser?.(b)) return;
      ev.stopImmediatePropagation();
      ev.preventDefault();
      if (doigt) {
        doigt = false;
        focus?.classList.add("f");
        if (DIRS[b]) return;
      }
      if (rang) {
        if (b === 3) return finRang(true);
        if (DIRS[b] && !echangerTuile(DIRS[b][0] + DIRS[b][1] * ligne())) son("bord");
        if (DIRS[b] || b > 2) return;
      }
      if ((b === 11 || b === 12) && focus && o.pas?.(focus, b === 12 ? 1 : -1)) return;
      if (b !== 1) window.__pcvAuRelacher?.(null);
      if (DIRS[b]) bouger(DIRS[b]);
      else if (b === 1) {
        const f = focus;
        window.__pcvAuRelacher(() => agir(f), f);
      } else if (b === 2) retour();
      else if (b === 4 && focus?.dataset.y) o.y?.(focus);
      else if (b === 3 || b === 13 && o.options) toucheX(focus);
      else o.touche?.(b, focus);
    };
    window.addEventListener("vgp_onbuttondown", touche, true);
    let minute = 0, veille = 0, pret = false, depart = 0, apresEntree2 = null;
    const ouvertPourMoi = () => {
      try {
        return principale().MenuStore.m_eOpenSideMenu === mien;
      } catch (e) {
        return false;
      }
    };
    let montre = null;
    let sonne = false;
    const sonMenu = (vu) => {
      if (vu === sonne) return;
      sonne = vu;
      try {
        principale().m_BrowserWindow.__pcvSon?.(vu ? "home-ouvre" : "home-ferme");
      } catch (e) {
      }
    };
    const finHeure = window.__pcvEtat.suivre(racine, () => {
      peindreEtat();
      if (!racine.hidden) o.batterie?.();
    });
    const tour = () => {
      if (termine) return;
      const vu = ouvertPourMoi() && (d.visibilityState === "visible" || montre === true);
      if (vu === montre) return;
      const avant2 = montre;
      montre = vu;
      sonMenu(vu);
      try {
        const PW = principale().m_BrowserWindow;
        PW.document.body.classList.toggle("pcv-ouvert-" + o.id.slice(4), vu);
        if (!vu) PW.__pcvMenuMarque?.();
      } catch (e) {
      }
      delete h.dataset.pcvPeSous;
      if (!vu) flouter(o.id, false);
      if (!vu) {
        o.avantFermer?.();
        verrou(false);
        racine.classList.remove("fermeture");
        arreterAnims();
        racine.classList.add("attente");
        racine.hidden = true;
        racine.classList.remove("anim", "masque-ouverture");
        fermerVoiles();
        clearInterval(minute);
        finRang(false);
        o.fermer?.();
        pret = false;
        cancelAnimationFrame(depart);
        clearTimeout(apres);
        apres = setTimeout(() => {
          let m = 1;
          try {
            m = principale().MenuStore.m_eOpenSideMenu;
          } catch (e) {
          }
          if (montre) return;
          if (!m) fondJeu();
          premier();
          pret = avant2 === true;
        }, 400);
        return;
      }
      let dv = false;
      const vite = pret && !!o.differer?.();
      pret = false;
      const repeindre = () => {
        racine.querySelectorAll(".deplacee").forEach((x) => x.classList.remove("deplacee"));
        try {
          o.ouvrir?.();
        } catch (e) {
          console.error("pcv", o.id, e);
        }
        peindreEtat();
        echelle();
      };
      try {
        dv = devant();
        racine.classList.toggle("devant", dv);
        racine.classList.remove("photo");
      } catch (e) {
      }
      if (vite) finHeure.maintenant();
      else repeindre();
      fermerVoiles();
      doigt = Date.now() - (window.__pcvParDoigt || 0) < 1500;
      window.__pcvParDoigt = 0;
      racine.classList.remove("anim", "fermeture");
      arreterAnims();
      cancelAnimationFrame(depart);
      if (!doigt) {
        racine.classList.add("masque-ouverture");
        verrou(true);
      }
      racine.hidden = false;
      h.dataset.pcvPe = "";
      entre = false;
      if (vite) focus?.classList.toggle("f", !doigt);
      else premier();
      clearInterval(minute);
      minute = setInterval(() => {
        o.minute?.();
        peindreEtat();
      }, 3e4);
      racine.classList.toggle("attente", !!o.attendre?.());
      if (!racine.classList.contains("attente")) entrer(dv);
      apresEntree2 = vite ? repeindre : null;
      if (vite && !racine.classList.contains("attente") && doigt) {
        apresEntree2 = null;
        setTimeout(() => {
          if (!termine && montre) repeindre();
        });
      }
    };
    let entre = false;
    const entrer = (dv = devant()) => {
      if (termine || entre || !montre) return;
      entre = true;
      racine.classList.remove("attente");
      try {
        flouCoupeFin();
        flouter(o.id, false);
        racine.classList.add("repli");
        fondJeu(false, true);
      } catch (e) {
      }
      if (doigt) {
        racine.classList.remove("masque-ouverture");
        return;
      }
      cancelAnimationFrame(depart);
      depart = requestAnimationFrame(() => {
        depart = requestAnimationFrame(() => {
          depart = 0;
          if (termine || !montre) return;
          racine.entreeA = performance.now();
          racine.classList.add("anim");
          entree();
          racine.classList.remove("masque-ouverture");
          o.entree?.();
          const f = apresEntree2;
          apresEntree2 = null;
          Promise.allSettled(racine.getAnimations({ subtree: true }).filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished)).then(() => {
            if (termine || !montre) return;
            let attendu = !!fermetureEnAttente;
            try {
              attendu ||= principale().MenuStore.__pcvEnAttente != null;
            } catch (e) {
            }
            if (f && !attendu) f();
            verrou(false);
          });
        });
      });
    };
    const decodee = (u) => {
      const i = new Image();
      i.src = u;
      return i.decode().catch(() => {
      });
    };
    const poserPhoto = (p) => {
      racine.style.setProperty("--pcv-jeu-flou", `url(${JSON.stringify(p.flou)})`);
      racine.style.setProperty("--pcv-bande", (p.bande * 100).toFixed(2) + "%");
      racine.classList.toggle("bandes", p.bande > 0);
      racine.classList.add("photo");
    };
    const appid = () => window.__pcvBridge.runningApp()?.appid || 0;
    const enData = async (u) => {
      const b = await (await fetch(u)).blob();
      return new Promise((ok, non) => {
        const f = new FileReader();
        f.onload = () => ok(f.result);
        f.onerror = () => non(f.error);
        f.readAsDataURL(b);
      });
    };
    let photos = 0, enCours = null, apres = 0;
    const fondJeu = (sansFlou, garder) => {
      if (termine) return Promise.resolve(null);
      const a = appid(), vieille = O.__pcvPhotoJeu?.appid === a ? O.__pcvPhotoJeu : null;
      if (!a) {
        delete O.__pcvPhotoJeu;
        racine.classList.remove("photo", "bandes");
        return Promise.resolve(null);
      }
      if (vieille) poserPhoto(vieille);
      else {
        racine.style.setProperty("--pcv-jeu-flou", "linear-gradient(var(--pcv-creux), var(--pcv-creux))");
        racine.classList.add("photo");
        racine.classList.remove("bandes");
      }
      if (garder || !devant() || window.__pcvModes?.coupe("apercus") || o.sansCapture?.()) return Promise.resolve(vieille);
      if (enCours) return enCours;
      const n = ++photos;
      const ici = () => !termine && n === photos && appid() === a;
      return enCours = (sansFlou && !O.__pcvApercu ? flouCoupe().then(photo).finally(flouCoupeFin) : photo()).then((p) => {
        if (!ici()) return null;
        p.pret = p.pret.then(async () => {
          if (!ici()) return;
          await decodee(p.flou);
          if (!ici()) return;
          poserPhoto(p);
          if (p.bande === 0 && vieille?.bande > 0) return;
          const flou2 = await enData(p.flou), net = sansFlou ? await enData(p.net) : vieille?.net;
          if (ici()) O.__pcvPhotoJeu = { appid: a, bande: p.bande, flou: flou2, net };
        }).catch((e) => console.error("pcv", "Enregistrement de la photo du jeu", e));
        return p;
      }, (e) => {
        console.error("pcv", "Capture de la photo du jeu", e);
        return vieille;
      }).finally(() => {
        enCours = null;
      });
    };
    const sous = () => {
      racine.hidden = true;
      delete h.dataset.pcvPe;
      h.dataset.pcvPeSous = "";
    };
    const fin = () => {
      if (termine) return;
      termine = true;
      photos++;
      racine.hidden = true;
      d.removeEventListener("visibilitychange", tour);
      removeEventListener("resize", echelle);
      window.removeEventListener("vgp_onbuttondown", touche, true);
      clearInterval(minute);
      clearInterval(veille);
      clearTimeout(apres);
      clearTimeout(long);
      clearTimeout(tb);
      try {
        pileAbo?.unregister();
      } catch (e) {
      }
      finHeure();
      verrou(false);
      try {
        const PW = principale().m_BrowserWindow;
        for (const t2 of ["pcv-apparence", "pcv-theme"]) PW.removeEventListener(t2, surTheme);
      } catch (e) {
      }
      flouter(o.id, false);
      racine.remove();
      delete h.dataset.pcvPe;
      delete h.dataset.pcvPeSous;
    };
    h.dataset.pcvPe = "";
    d.addEventListener("visibilitychange", tour);
    addEventListener("resize", echelle);
    veille = setInterval(() => {
      if (ouvertPourMoi() !== montre) tour();
    }, 50);
    const surTheme = () => peindreEtat();
    try {
      const PW = principale().m_BrowserWindow;
      for (const t2 of ["pcv-apparence", "pcv-theme"]) PW.addEventListener(t2, surTheme);
    } catch (e) {
    }
    let pileAbo = null;
    try {
      pileAbo = window.__pcvBridge.onBattery(() => {
        peindreEtat();
        if (!racine.hidden) o.batterie?.();
      });
    } catch (e) {
    }
    let tb = 0;
    const bulle = (texte) => {
      let b = $(":scope > .bulle");
      if (!b) {
        b = d.createElement("div");
        b.className = "bulle";
        racine.appendChild(b);
      }
      b.textContent = texte;
      b.classList.add("vue");
      clearTimeout(tb);
      tb = setTimeout(() => b.classList.remove("vue"), 2600);
    };
    return {
      racine,
      $,
      voile,
      ouvrirVoile,
      fermerVoile,
      fermerVoiles,
      premier,
      poser,
      legende,
      bulle,
      focus: () => focus,
      auDoigt: () => doigt,
      // (12/11) une touche prise avant nous (le cadre d'un greffon, acces-rapide.js) : après le doigt, elle montre d'abord la sélection, comme touche()
      montrer: () => {
        if (!doigt) return false;
        doigt = false;
        focus?.classList.add("f");
        return true;
      },
      enRangement: () => !!rang,
      ranger: (el) => {
        const c = o.ranger?.(el);
        if (c) prendreTuile(el, c);
      },
      sous,
      fin,
      demarrer: tour,
      entrer,
      fondJeu,
      versScene
    };
  };
  return { O, principale, devant, esc, req, module, magasin, flou, flouSuspendre, flouCoupe, flouCoupeFin, photo, brute, apresEntree, floue, ico, pastille, pile, etat, bouton, liste, listeChoisir, ecran, voisin };
})();
