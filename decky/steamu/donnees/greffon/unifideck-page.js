(() => {
  const O = window.opener || window, CLE = "pcv-groupe-doublons";
  const ORDRE = ["steam", "epic", "gog", "amazon", "ubisoft", "battlenet", "microsoft", "gamevault", "itch", "ea"];
  const XBOX_ONE = /\bxbox\s+one(?:\s+(?:edition|version))?\s*$/i;
  const rang = (b) => {
    const k = ORDRE.indexOf(b);
    return k < 0 ? 1e9 : k;
  };
  const formes = (id) => window.__pcvBridge?.unifideck?.formes(id) || [];
  const ov = (k) => {
    try {
      return O.appStore?.GetAppOverviewByAppID?.(k);
    } catch (e) {
      return null;
    }
  };
  const grouper = (l) => {
    const grp = /* @__PURE__ */ new Map(), rev = /* @__PURE__ */ new Map(), pairs = /* @__PURE__ */ new Map(), groupes = /* @__PURE__ */ new Map(), lignes = [];
    for (const g of l) if (g && g.app_id != null && g.store && g.store !== "steam") {
      const steam = /* @__PURE__ */ new Map();
      for (const v of Array.isArray(g.steam_versions) ? g.steam_versions : []) if (Number(v?.app_id) > 0) steam.set(Number(v.app_id), v.edition_label ? String(v.edition_label) : "");
      if (Number(g.steam_owned_app_id) > 0 && !steam.has(Number(g.steam_owned_app_id))) steam.set(Number(g.steam_owned_app_id), g.steam_owned_edition_label ? String(g.steam_owned_edition_label) : "");
      const e = {
        id: Number(g.app_id),
        store: String(g.store),
        titre: String(g.title || ""),
        edition: g.edition_label ? String(g.edition_label) : "",
        inst: !!g.installed,
        groupe: g.dedupe_group_id ? String(g.dedupe_group_id) : "",
        steam,
        primaire: true
      };
      e.membres = [e];
      lignes.push(e);
      if (e.groupe) (groupes.get(e.groupe) || groupes.set(e.groupe, []).get(e.groupe)).push(e);
    }
    for (const membres of groupes.values()) {
      const steam = /* @__PURE__ */ new Map();
      for (const e of membres) for (const [k, v] of e.steam) if (!steam.has(k)) steam.set(k, v);
      const premiere = [...membres].sort((x, y) => rang(x.store) - rang(y.store))[0], memes = membres.filter((x) => x.store === premiere.store);
      const prim = membres.find((x) => x.inst) || memes.find((x) => !XBOX_ONE.test(x.titre)) || memes[0];
      for (const e of membres) Object.assign(e, { membres, steam, primaire: e === prim });
    }
    for (const e of lignes) {
      for (const id of formes(e.id)) grp.set(id, e);
      for (const k of e.steam.keys()) if (!rev.has(k)) rev.set(k, e);
      if (e.steam.size > 1) for (const k of e.steam.keys()) pairs.set(k, [...e.steam.keys()]);
    }
    const sig = lignes.map((e) => [e.id, e.groupe, e.primaire ? 1 : 0, e.inst ? 1 : 0, e.edition, [...e.steam.keys()].join("+")].join(":")).sort().join("|");
    return { grp, rev, pairs, sig, dispo: lignes.some((e) => e.membres.length > 1 || e.steam.size > 0) };
  };
  const etat = () => {
    const u = O.__pcvUnifideck;
    return u?.ok && u.dbl || null;
  };
  const disponible = () => !!etat()?.dispo;
  const actif = () => {
    try {
      return JSON.parse(localStorage.getItem(CLE)) === true && disponible();
    } catch (e) {
      return false;
    }
  };
  const doublons = (a) => {
    const d = etat(), id = Number(a?.appid), e = d && (d.grp.get(id) || d.rev.get(id));
    if (!e) return [];
    const l = e.membres.map((x) => ({ appid: x.id, store: x.store, titre: x.titre, edition: x.edition, inst: x.inst, steam: false, soi: formes(x.id).includes(id) }));
    for (const [k, ed] of e.steam) l.push({ appid: k, store: "steam", titre: e.titre, edition: ed, inst: ov(k)?.installed === true, steam: true, soi: k === id });
    return l.length > 1 ? l : [];
  };
  const masque = (a) => {
    const d = etat(), id = Number(a?.appid);
    if (!d) return false;
    const e = d.grp.get(id);
    if (e) return !e.inst && ([...e.steam.keys()].some((k) => ov(k)) || !e.primaire);
    const p = d.pairs.get(id);
    if (p && p.length > 1 && !ov(id)?.installed) return (p.find((k) => ov(k)?.installed) ?? Math.max(...p)) !== id;
    return false;
  };
  window.__pcvDoublons = { grouper, disponible, actif, doublons, masque, cle: CLE };
})();
(() => {
  const O = window.opener || window, toaster = O.DeckyPluginLoader?.toaster;
  if (!toaster) return;
  const DE_UNIFIDECK = /\/plugins\/Unifideck\//i, ETAPE = /\bshowStageToast\b/;
  O.__pcvToastUnifideck = (x, pile) => {
    if (!x || x.onClick || x.logo || !ETAPE.test(pile) || !DE_UNIFIDECK.test(pile)) return false;
    const L = window.__pcvLancement, e = L?.etat?.(), B = window.__pcvBridge;
    if (!e?.jeu || B?.unifideck?.etat?.(B.appOverview(e.appid) || { appid: e.appid }) == null) return false;
    return !!L.etape?.(x.body || x.title);
  };
  if (!toaster.__pcvToast0) {
    toaster.__pcvToast0 = toaster.toast;
    toaster.toast = new O.Function("avant", "return function (x) { try { if (window.__pcvToastUnifideck?.(x, String(new Error().stack))) return; } catch (e) {} return avant.call(this, x); }")(toaster.__pcvToast0);
  }
})();
(() => {
  window.__pcvUnifideckUI ||= {};
  const B = () => window.__pcvBridge, O = window.opener || window;
  const CLE_CLOUD = "pcv-masquer-xcloud";
  const masquerCloud = () => {
    try {
      return JSON.parse(localStorage.getItem(CLE_CLOUD)) === true;
    } catch (e) {
      return false;
    }
  };
  let dlPassage = null;
  const telecharges = () => {
    if (dlPassage) return dlPassage;
    try {
      const f = B()?.telech?.file?.();
      dlPassage = new Set([f?.cours, ...f?.suivants || []].filter(Boolean).map((x) => Number(x.appid)));
    } catch (e) {
      dlPassage = /* @__PURE__ */ new Set();
    }
    queueMicrotask(() => {
      dlPassage = null;
    });
    return dlPassage;
  };
  const actif = () => !!O.__pcvUnifideck?.ok;
  Object.assign(window.__pcvUnifideckUI, {
    boutiques: { ea: "EA" },
    source: (exe, options) => {
      const re = /(?:^|[\s"])(epic|gog|amazon|ubisoft|battlenet|itchio|xbox|microsoft|gamevault|ea):[^\s"]/i;
      const b = re.exec(options) || re.exec(exe);
      if (!b) return null;
      return {
        src: b[1].toLowerCase() === "microsoft" ? "xbox" : b[1].toLowerCase(),
        lanceur: "Unifideck",
        auth: /(?:^|[\s"])[a-z]+:(?:[a-z0-9]+-auth(?:-[^\s"\[]*)?|auth-[^\s"\[]*)(?=$|[\s"\[])/i.test(options)
      };
    },
    succes: (store) => ["gog", "epic", "microsoft", "ea"].includes(String(store)),
    actif,
    inconnu: (a, u, lanceur) => u.ok && !u.jeux.has(Number(a.appid)) && lanceur(a),
    onglets: () => actif() ? [{ id: "unifideck", ic: "boutique", c: "--c-import", libelle: "steamu.tab.unifideck" }] : [],
    dessinerReglages: (og, T, ligne) => !actif() ? "" : `<div class="vue unifideck${og === "unifideck" ? " on" : ""}"><h3>${T("steamu.tab.unifideck")}</h3><div class="danger-liste">${window.__pcvUnifideckUI.reglages().map((r, i) => ligne(r, "unifideck:" + i)).join("")}</div></div>`,
    reglages: () => [
      { cle: CLE_CLOUD, def: false, ic: "nuage", nom: "steamu.reg.xcloud", aide: "steamu.reg.xcloud.aide" },
      ...window.__pcvDoublons?.disponible() ? [{ cle: window.__pcvDoublons.cle, def: false, ic: "bibliotheque", nom: "steamu.reg.doublons", aide: "steamu.reg.doublons.aide" }] : []
    ],
    signatureAccueil: () => (masquerCloud() ? "+x" : "") + [...telecharges()].sort().join(","),
    enTelechargement: (a) => (B()?.unifideck?.formes?.(a.appid) || [a.appid]).some((k) => telecharges().has(Number(k))),
    filtrerAccueil: (m) => {
      const u = B()?.unifideck, dl = telecharges();
      for (const [id, a] of m) {
        const enCours = (u?.formes?.(a.appid) || [a.appid]).some((k) => dl.has(Number(k)));
        if (enCours) continue;
        if (u?.inconnu?.(a) || masquerCloud() && u?.nuage?.(a)) m.delete(id);
      }
    },
    plateforme: (a, t) => {
      if (!/\bunifideck-launcher\b/i.test(t)) return null;
      if (/(?:^|\s)ea:/i.test(t)) return { id: "ea", nom: "EA", couleur: "var(--pcv-rouge)", logos: ["editeur-ea"] };
      if (/(?:^|\s)microsoft:/i.test(t)) return { id: "xbox", nom: B()?.unifideck?.nuage?.(a) ? "Xbox Cloud" : "Xbox", couleur: "var(--pcv-vert)", logos: ["xbox"] };
      return null;
    }
  });
  window.__pcvUnifideckUI.bibliotheque = ({ PB, T, loc, modele, rg, taille, val, inter, confirmer, rubriquesDe, estUnifideck }) => {
    const infos = /* @__PURE__ */ new Map(), choix = /* @__PURE__ */ new Map(), notes = /* @__PURE__ */ new Map(), cloudSt = /* @__PURE__ */ new Map(), dlcSt = /* @__PURE__ */ new Map();
    const st = { file: null, tFile: 0, empl: null, majs: null, tMajs: 0 }, xs = { d: null, t: 0, cours: false };
    const NOMS_BOUTIQUES = { epic: "Epic Games", gog: "GOG", amazon: "Amazon Games", ubisoft: "Ubisoft Connect", battlenet: "Battle.net", microsoft: "Xbox", gamevault: "GameVault", ea: "EA" };
    const formes = (id) => {
      const n = Number(id);
      return n > 2147483647 ? [n, n - 4294967296] : n < 0 ? [n, n + 4294967296] : [n];
    };
    const appel = (methode, ...args) => PB().callPlugin("Unifideck", methode, ...args);
    const donnee = (r) => r && typeof r === "object" && !Array.isArray(r) && "success" in r && "data" in r ? r.data : r;
    const reussi = (r) => !!r && r.success !== false && !r.error && !(r.data && r.data.success === false);
    const erreurDe = (r) => String(r?.error || r?.data?.error || r?.message || "?");
    const termine = (d) => ["complete", "failed", "cancelled"].includes(d?.status);
    const rafraichir = () => {
      try {
        if (modele().vue === "fiche" && modele().fiche) modele().rendreFiche();
      } catch (x) {
      }
    };
    const note = (g, t) => {
      if (t) notes.set(g.id, t);
      else notes.delete(g.id);
    };
    const dur = (s) => {
      s = Math.round(s);
      const h = Math.floor(s / 3600), mi = Math.floor(s % 3600 / 60), se = String(s % 60).padStart(2, "0");
      return h ? `${h}:${String(mi).padStart(2, "0")}:${se}` : `${mi}:${se}`;
    };
    const pct = (d) => Math.max(0, Math.min(100, Math.round(+d.progress_percent || +d.progress || 0)));
    const texteProg = (d) => [d.phase_message || "", pct(d) + " %", +d.speed_mbps > 0 ? (+d.speed_mbps).toFixed(1) + " Mo/s" : "", +d.eta_seconds > 0 ? dur(+d.eta_seconds) : ""].filter(Boolean).join(", ");
    const chargerInfo = (g, force = false) => {
      let i = infos.get(g.id);
      if (!i) infos.set(g.id, i = { d: null, cours: false, t: 0, fait: false });
      const ver = window.__pcvBridge?.unifideck?.version?.() ?? 0;
      if (i.cours || !force && (i.fait ? i.ver === ver && Date.now() - i.t < 3e4 : Date.now() - i.t < 5e3)) return i;
      i.cours = true;
      i.t = Date.now();
      i.ver = ver;
      (async () => {
        let d = null;
        for (const f of formes(g.id)) {
          try {
            d = donnee(await appel("get_game_info", f));
          } catch (x) {
            d = null;
          }
          if (d && typeof d === "object" && (d.store_game_id || d.id)) break;
          d = null;
        }
        const avant = JSON.stringify(i.d);
        const tg = d ? (d.tags || d.store_tags || []).map((t) => String(t).toLowerCase()) : [], instD = !!(d && (d.installed ?? d.is_installed)), pc = tg.includes("xbox_pc");
        i.d = d ? { store: String(d.store || ""), gid: String(d.store_game_id ?? d.id), inst: instD, pc, pcm: pc && d.metadata && typeof d.metadata.xbox_pc === "object" ? d.metadata.xbox_pc : null, cloud: tg.includes("xcloud") && !(pc && instD), appId: typeof d.app_id === "number" ? d.app_id : formes(g.id)[0], titre: String(d.title || "") } : null;
        i.cours = false;
        i.fait = !!d;
        if (JSON.stringify(i.d) !== avant && modele().fiche === g) rafraichir();
      })();
      return i;
    };
    const lireFile = async () => {
      try {
        const f = donnee(await appel("get_download_queue"));
        st.file = f && typeof f === "object" ? f : null;
      } catch (x) {
        st.file = null;
      }
      st.tFile = Date.now();
      return st.file;
    };
    const enCours = (g) => {
      const i = infos.get(g.id)?.d, f = st.file;
      if (!i || !f) return null;
      return [f.current, ...f.queued || [], ...f.running || []].find((x) => x && x.game_id === i.gid && x.store === i.store && !termine(x)) || null;
    };
    const etat = (g) => {
      const i = chargerInfo(g).d;
      if (!i) return null;
      if (enCours(g)) return "dl";
      if (i.cloud) return "nuage";
      return i.inst ? "inst" : "absent";
    };
    let minuteur = 0;
    const majProgres = (d) => {
      const r = modele().$(".uf-prog");
      if (!r) return;
      const s = r.querySelector("small"), b = r.querySelector(".uf-w");
      if (s) s.textContent = texteProg(d);
      if (b) b.style.width = pct(d) + "%";
    };
    const suivre = () => {
      if (minuteur) return;
      minuteur = setInterval(async () => {
        const g = modele().fiche;
        if (modele().vue !== "fiche" || !g || !estUnifideck(g.id) || window.__pcvJeuDevant) {
          clearInterval(minuteur);
          minuteur = 0;
          return;
        }
        const avant = enCours(g);
        await lireFile();
        const apres = enCours(g);
        if (avant && !apres) {
          chargerInfo(g, true);
          window.__pcvBridge?.unifideck?.charger?.(true);
          setTimeout(rafraichir, 800);
        } else if (!!avant !== !!apres) rafraichir();
        else if (apres) majProgres(apres);
      }, 1500);
    };
    const chargerEmpl = () => {
      if (st.empl) return st.empl;
      st.empl = { liste: [], def: "internal", pret: false };
      appel("get_storage_locations").then((r) => {
        const d = donnee(r) || {};
        st.empl = { liste: Array.isArray(d.locations) ? d.locations.filter((x) => x && x.available !== false) : [], def: d.default || "internal", pret: true };
        rafraichir();
      }, () => {
        st.empl = null;
      });
      return st.empl;
    };
    const chargerMajs = () => {
      if (Date.now() - st.tMajs < 6e4) return st.majs;
      st.tMajs = Date.now();
      appel("get_available_updates").then((r) => {
        const d = donnee(r);
        st.majs = d && typeof d === "object" ? d : {};
        rafraichir();
      }, () => {
      });
      return st.majs;
    };
    const majDispo = (g) => {
      const i = infos.get(g.id)?.d, M = chargerMajs();
      return !!(i && M && Array.isArray(M[i.store]) && M[i.store].includes(i.gid));
    };
    const listeLangues = async (i) => {
      if (i.store === "gog") return donnee(await appel("get_gog_game_languages", i.gid));
      try {
        const d = donnee(await appel("get_install_languages", i.store, i.gid));
        if (d && Array.isArray(d.languages)) return d;
      } catch (x) {
      }
      return i.store === "epic" ? donnee(await appel("get_epic_game_languages", i.gid)) : null;
    };
    const langues = (g) => {
      const i = infos.get(g.id)?.d, c = choix.get(g.id) || {};
      if (!i || !["gog", "epic", "ea"].includes(i.store)) return null;
      if (!c.langues) {
        choix.set(g.id, { ...c, langues: { liste: [], pret: false } });
        listeLangues(i).then((r) => {
          const d = donnee(r) || {}, cc = choix.get(g.id) || {};
          const liste = Array.isArray(d.languages) ? d.languages : [];
          const pref = String(loc()).slice(0, 2).toLowerCase();
          choix.set(g.id, { ...cc, langues: { liste, labels: d.labels || {}, pret: true }, langue: cc.langue || liste.find((l) => String(l).toLowerCase().startsWith(pref)) || liste[0] });
          if (liste.length > 1) rafraichir();
        }, () => {
        });
      }
      return choix.get(g.id)?.langues || null;
    };
    const exes = /* @__PURE__ */ new Map();
    const chargerExe = (g, force = false) => {
      const i = infos.get(g.id)?.d;
      if (!i) return null;
      const c = exes.get(g.id);
      if (c && (c.cours || !force && Date.now() - c.t < 15e3)) return c;
      exes.set(g.id, { ...c, cours: true, t: Date.now() });
      const fini = (d, err) => {
        exes.set(g.id, { ...exes.get(g.id), cours: false, t: Date.now(), d, err });
        rafraichir();
      };
      appel("list_game_executables", i.store, i.gid).then((r) => {
        const d = donnee(r);
        if (d && Array.isArray(d.candidates)) fini(d, "");
        else fini(null, erreurDe(r));
      }, (x) => fini(null, String(x?.message || x)));
      return exes.get(g.id);
    };
    const choisirExe = async (g, rel) => {
      const i = infos.get(g.id)?.d;
      if (!i) return;
      let r;
      try {
        r = await appel(rel == null ? "reset_game_executable" : "set_game_executable", i.store, i.gid, ...rel == null ? [] : [rel]);
      } catch (x) {
        r = { success: false, error: String(x?.message || x) };
      }
      note(g, reussi(r) ? T(rel == null ? "uf.exe_reinit_ok" : "uf.exe_change") : T("uf.echec", { e: erreurDe(r) }));
      chargerExe(g, true);
      rafraichir();
    };
    const parcourirExe = async (g) => {
      const d = chargerExe(g)?.d, L = O?.DeckyPluginLoader || window.DeckyPluginLoader;
      if (!d?.install_dir || !L?.openFilePicker) return note(g, T("uf.echec", { e: "Decky" })), rafraichir();
      let res = null;
      try {
        res = await L.openFilePicker(0, d.install_dir, true, true, void 0, ["exe"], false, true);
      } catch (x) {
      }
      const abs = res?.realpath || res?.path;
      if (!abs) return;
      const base = d.install_dir.endsWith("/") ? d.install_dir : d.install_dir + "/";
      await choisirExe(g, abs.startsWith(base) ? abs.slice(base.length) : abs);
    };
    const sectionExe = (g) => {
      const E = chargerExe(g), d = E?.d;
      if (!d) return E?.err ? rg("info", T("uf.exe"), T("uf.exe_indispo"), "") : "";
      const cur = d.candidates.find((c) => c.is_current);
      let h = rg("disque", T("uf.exe"), cur ? cur.name : "", val(T(E.ouvert ? "uf.fermer" : "uf.changer")), () => {
        exes.set(g.id, { ...exes.get(g.id), ouvert: !E.ouvert });
        rafraichir();
      });
      if (!E.ouvert) return h;
      for (const c of d.candidates) h += rg("lecture", c.name + (c.is_default ? " " + T("uf.defaut") : ""), c.rel, inter(c.is_current), () => choisirExe(g, c.rel));
      h += rg("boutique", T("uf.parcourir"), "", "", () => parcourirExe(g));
      if (d.override_active) h += rg("reglages", T("uf.exe_reinit"), "", "", () => choisirExe(g, null));
      return h;
    };
    const statutXbox = () => {
      if (!xs.cours && Date.now() - xs.t > 15e3) {
        xs.cours = true;
        xs.t = Date.now();
        appel("get_xbox_pc_status").then((r) => {
          const d = donnee(r);
          xs.d = d && typeof d === "object" ? d : null;
          xs.cours = false;
          rafraichir();
        }, () => {
          xs.d = null;
          xs.cours = false;
        });
      }
      return xs.d;
    };
    const xboxEtat = (i) => {
      const p = i.pcm, S = statutXbox();
      if (p && p.state === "not_supported") return p.reason === "uwp" ? "uf.xbox_uwp" : "uf.xbox_non_supporte";
      if (p && p.state === "choice") return "uf.xbox_choix";
      if (!S) return null;
      if (S.available === false) return "uf.xbox_indispo";
      if (!S.enabled) return "uf.xbox_off";
      if (S.runtime && S.runtime.state === "missing") return "uf.xbox_runtime";
      if (S.account && ["signed_out", "mismatch"].includes(S.account.state)) return "uf.xbox_connexion";
      return null;
    };
    const ligneXbox = (i) => {
      const k = xboxEtat(i);
      return k ? rg("info", T("uf.xbox_pc"), T(k), "") : "";
    };
    const CODES_XBOX = {
      xbox_pc_disabled: "uf.xbox_off",
      xbox_pc_runtime_missing: "uf.xbox_runtime",
      xbox_pc_signin_needed: "uf.xbox_connexion",
      xbox_pc_not_signed_in: "uf.xbox_connexion",
      xbox_pc_account_changed: "uf.xbox_connexion",
      xbox_pc_unsupported_plan: "uf.xbox_non_supporte",
      xbox_pc_unsupported_package: "uf.xbox_non_supporte",
      xbox_pc_no_package: "uf.xbox_non_supporte",
      not_supported: "uf.xbox_non_supporte",
      xbox_pc_needs_choice: "uf.xbox_choix",
      // DLC Xbox PC
      xbox_dlc_unavailable: "uf.dlc_err_indispo",
      xbox_dlc_unknown: "uf.dlc_err_indispo",
      xbox_dlc_remove_failed: "uf.dlc_err_retrait",
      xbox_dlc_incomplete: "uf.dlc_err_incomplet",
      xbox_dlc_failed: "uf.dlc_err_echec",
      xbox_dlc_choice: "uf.dlc_err_choix",
      xbox_dlc_nothing_pending: "uf.dlc_err_rien",
      // EA
      ea_unavailable: "uf.ea_indispo",
      ea_game_not_in_library: "uf.ea_absent"
    };
    const libelle = (code) => CODES_XBOX[code] ? T(CODES_XBOX[code]) : code;
    const installer = async (g) => {
      const i = infos.get(g.id)?.d;
      if (!i) return;
      if (i.pc && !(choix.get(g.id) || {}).dlcVu) {
        const L = await dlcPourInstall(g, i);
        if (L && L.applicable && L.dlc.some((d) => d.large)) {
          choix.set(g.id, { ...choix.get(g.id) || {}, dlcVu: true });
          note(g, T("uf.dlc_gros"));
          const k = rubriquesDe(g).findIndex((r2) => r2[0] === "dlc");
          if (k >= 0) modele().rubrique = k;
          rafraichir();
          return;
        }
      }
      const c = choix.get(g.id) || {}, E = chargerEmpl(), options = { title: i.titre || g.nom };
      const stock = c.stockage || E?.def;
      if (stock) options.storage = stock;
      if (c.langue && (c.langues?.liste?.length || 0) > 1) options.language = c.langue;
      note(g, "");
      let r;
      try {
        r = await appel("install_game", i.store, i.gid, options);
      } catch (x) {
        r = { success: false, error: String(x?.message || x) };
      }
      if (!reussi(r)) note(g, T("uf.echec", { e: libelle(erreurDe(r)) }));
      await lireFile();
      rafraichir();
    };
    const annuler = async (g) => {
      const d = enCours(g);
      if (!d) return;
      let r;
      try {
        r = await appel("cancel_download", d.store, d.game_id);
      } catch (x) {
        r = { success: false, error: String(x?.message || x) };
      }
      note(g, reussi(r) ? "" : T("uf.echec", { e: erreurDe(r) }));
      await lireFile();
      rafraichir();
    };
    const apresChangement = (g) => {
      chargerInfo(g, true);
      window.__pcvBridge?.unifideck?.charger?.(true);
      setTimeout(rafraichir, 800);
    };
    const desinstaller = async (g) => {
      const i = infos.get(g.id)?.d;
      if (!i) return;
      let r;
      try {
        r = await appel("uninstall_game", i.appId, false);
      } catch (x) {
        r = { success: false, error: String(x?.message || x) };
      }
      note(g, reussi(r) ? "" : T("uf.echec", { e: erreurDe(r) }));
      apresChangement(g);
    };
    const reparer = async (g) => {
      const i = infos.get(g.id)?.d;
      if (!i) return;
      let r;
      try {
        r = await appel("repair_xbox_pc_game", i.gid);
      } catch (x) {
        r = { success: false, error: String(x?.message || x) };
      }
      note(g, reussi(r) ? T("uf.xbox_reparer_ok") : T("uf.echec", { e: libelle(erreurDe(r)) }));
      await lireFile();
      rafraichir();
    };
    const lireDlc = async (i) => {
      const d = donnee(await appel("get_xbox_pc_dlc", i.gid, false));
      return d && typeof d === "object" && Array.isArray(d.dlc) ? d : null;
    };
    const dlcDe = (g) => {
      const i = infos.get(g.id)?.d;
      if (!i || !i.pc) return null;
      const c = dlcSt.get(g.id);
      if (c && (c.cours || Date.now() - c.t < 2e4)) return c.d;
      dlcSt.set(g.id, { d: c?.d || null, t: Date.now(), cours: true });
      lireDlc(i).then((d) => {
        const avant = JSON.stringify(dlcSt.get(g.id)?.d);
        dlcSt.set(g.id, { d, t: Date.now(), cours: false });
        if (JSON.stringify(d) !== avant) rafraichir();
      }, () => dlcSt.set(g.id, { d: null, t: Date.now(), cours: false }));
      return c?.d || null;
    };
    const dlcPourInstall = async (g, i) => {
      let attente;
      try {
        const d = await Promise.race([lireDlc(i), new Promise((r) => {
          attente = setTimeout(() => r(null), 15e3);
        })]);
        if (d) dlcSt.set(g.id, { d, t: Date.now(), cours: false });
        return d;
      } catch (x) {
        return null;
      } finally {
        clearTimeout(attente);
      }
    };
    const basculerDlc = async (g, pid) => {
      const i = infos.get(g.id)?.d, c = dlcSt.get(g.id), L = c?.d;
      if (!i || !L || c.occupe) return;
      const choisis = new Set(L.dlc.filter((d2) => d2.chosen).map((d2) => d2.product_id));
      if (!choisis.delete(pid)) choisis.add(pid);
      dlcSt.set(g.id, { ...c, occupe: true });
      let r;
      try {
        r = await appel("set_xbox_pc_dlc", i.gid, [...choisis]);
      } catch (x) {
        r = { success: false, error: String(x?.message || x) };
      }
      choix.set(g.id, { ...choix.get(g.id) || {}, dlcVu: true });
      note(g, reussi(r) ? "" : T("uf.echec", { e: libelle(erreurDe(r)) }));
      let d = null;
      try {
        d = await lireDlc(i);
      } catch (x) {
      }
      dlcSt.set(g.id, { d: d || L, t: d ? Date.now() : 0, cours: false });
      st.tMajs = 0;
      rafraichir();
    };
    const telechargerDlc = async (g) => {
      const i = infos.get(g.id)?.d;
      if (!i) return;
      let r;
      try {
        r = await appel("install_xbox_pc_dlc", i.gid);
      } catch (x) {
        r = { success: false, error: String(x?.message || x) };
      }
      note(g, reussi(r) ? T("uf.dlc_lance") : T("uf.echec", { e: libelle(erreurDe(r)) }));
      await lireFile();
      dlcSt.delete(g.id);
      rafraichir();
    };
    const rubriqueDlc = (g) => {
      const L = dlcDe(g), n = notes.get(g.id);
      if (!L) return rg("info", T("uf.dlc_titre"), T("uf.dlc_charge"), "");
      const attente = L.installed && L.dlc.some((d) => ["selected", "partial", "failed"].includes(d.state));
      let h = (n ? rg("info", n, "", "") : "") + rg("info", T("uf.dlc_titre"), T(L.installed ? "uf.dlc_aide" : "uf.dlc_avant"), "");
      for (const d of L.dlc) {
        const etat2 = d.state && d.state !== "declined" ? T("uf.dlc_etat_" + d.state) : "";
        h += rg("telechargements", d.title || d.product_id, [d.size_bytes == null ? T("uf.dlc_taille_inconnue") : taille(d.size_bytes), etat2].filter(Boolean).join(" , "), inter(d.chosen), () => basculerDlc(g, d.product_id));
      }
      if (attente) h += rg("telechargements", T("uf.dlc_telecharger"), T("uf.dlc_telecharger_s"), val(T("uf.lancer")), () => confirmer(T("uf.dlc_telecharger"), () => telechargerDlc(g)));
      const total = L.dlc.filter((d) => d.chosen).reduce((t, d) => t + (d.size_bytes || 0), 0);
      if (total > 0) h += rg("info", T("uf.dlc_total", { size: taille(total) }), "", "");
      return h;
    };
    const majJeu = async (g) => {
      const i = infos.get(g.id)?.d;
      if (!i) return;
      let r;
      try {
        r = await appel("update_game", i.appId);
      } catch (x) {
        r = { success: false, error: String(x?.message || x) };
      }
      if (reussi(r) && st.majs?.[i.store]) st.majs[i.store] = st.majs[i.store].filter((x) => x !== i.gid);
      note(g, reussi(r) ? "" : T("uf.echec", { e: erreurDe(r) }));
      await lireFile();
      rafraichir();
    };
    const cloud = (g) => {
      const i = infos.get(g.id)?.d;
      if (!i || !["gog", "epic", "ea"].includes(i.store)) return null;
      const c = cloudSt.get(g.id);
      if (c && Date.now() - c.t < 15e3) return c.d;
      if (c?.cours) return c.d;
      cloudSt.set(g.id, { d: c?.d || null, t: c?.t || 0, cours: true });
      appel("get_cloud_save_status", i.store, i.gid).then((r) => {
        const d = donnee(r);
        cloudSt.set(g.id, { d: d && typeof d === "object" ? d : null, t: Date.now(), cours: false });
        rafraichir();
      }, () => cloudSt.set(g.id, { d: null, t: Date.now(), cours: false }));
      return c?.d || null;
    };
    const syncCloud = async (g, sens) => {
      const i = infos.get(g.id)?.d;
      if (!i) return;
      let r;
      try {
        r = await appel(sens === "pull" ? "cloud_save_pull" : "cloud_save_push", i.store, i.gid);
      } catch (x) {
        r = { success: false, error: String(x?.message || x) };
      }
      note(g, reussi(r) ? T("uf.cloud_lance") : T("uf.echec", { e: erreurDe(r) }));
      cloudSt.delete(g.id);
      rafraichir();
    };
    const bloc = (g) => {
      chargerInfo(g);
      suivre();
      if (!st.tFile) lireFile().then(rafraichir);
      const s = etat(g), n = notes.get(g.id);
      let h = n ? rg("info", n, "", "") : "";
      const iX = infos.get(g.id)?.d;
      if (iX?.pc && (s === "absent" || s === "nuage")) h += ligneXbox(iX);
      if (s === "dl") {
        const d = enCours(g);
        return h + `<div class="uf-prog">` + rg("telechargements", T("uf.telecharge"), texteProg(d), "") + `<div style="height:8px;margin:4px 6px 10px;border-radius:4px;background:rgba(127,127,127,.35);overflow:hidden"><i class="uf-w" style="display:block;height:100%;width:${pct(d)}%;background:var(--pcv-vert,#2fbf71)"></i></div></div>` + rg("supprimer", T("uf.annuler"), "", val(T("uf.annuler_court")), () => confirmer(T("uf.annuler"), () => annuler(g), "suppr"));
      }
      if (s === "absent" || s === "nuage" && iX?.pc) {
        if (s === "nuage") h += rg("telechargements", T("uf.xbox_installer"), T("uf.xbox_installer_s"), val(T("biblio.installer")), () => installer(g));
        const E = chargerEmpl(), c = choix.get(g.id) || {}, L = langues(g);
        const cur = E?.liste.find((x) => x.id === (c.stockage || E.def)) || E?.liste[0];
        if (E?.pret && cur) h += rg("disque", T("uf.emplacement"), `${cur.label || cur.id}${cur.free_space_gb != null ? ", " + T("uf.libre", { n: Math.round(cur.free_space_gb) }) : ""}`, E.liste.length > 1 ? val(T("uf.changer")) : "", E.liste.length > 1 ? () => window.__pcvDossiers?.liste?.({ ailleurs: true, titre: T("uf.emplacement"), choix: E.liste.map((x) => x.label || x.id), v: E.liste.indexOf(cur), ok: (k) => {
          choix.set(g.id, { ...choix.get(g.id) || {}, stockage: E.liste[k].id });
          rafraichir();
        } }) : null);
        if (L?.liste.length > 1) h += rg("monde", T("uf.langue"), L.labels?.[c.langue] || c.langue || "", val(T("uf.changer")), () => window.__pcvDossiers?.liste?.({ ailleurs: true, titre: T("uf.langue"), choix: L.liste.map((x) => L.labels?.[x] || x), v: L.liste.indexOf(c.langue), ok: (k) => {
          choix.set(g.id, { ...choix.get(g.id) || {}, langue: L.liste[k] });
          rafraichir();
        } }));
        return h;
      }
      if (s === "inst" && majDispo(g)) h += rg("telechargements", T("uf.maj"), T("uf.maj_s"), val(T("uf.maj")), () => confirmer(T("uf.maj"), () => majJeu(g)));
      return h;
    };
    const rubrique2 = (g) => {
      chargerInfo(g);
      const i = infos.get(g.id)?.d, n = notes.get(g.id);
      if (!i) return rg("info", "Unifideck", T("uf.indisponible"), "");
      let h = (n ? rg("info", n, "", "") : "") + rg("boutique", T("uf.boutique"), NOMS_BOUTIQUES[i.store] || i.store, "");
      if (i.cloud) h += rg("nuage", T(i.pc ? "uf.xbox_stream_aussi" : "uf.streaming"), "", "");
      if (i.pc && !i.inst) h += ligneXbox(i);
      if (i.inst && !i.cloud) {
        h += rg("telechargements", T("uf.maj"), majDispo(g) ? T("uf.maj_s") : T("uf.maj_non"), majDispo(g) ? val(T("uf.maj")) : "", majDispo(g) ? () => confirmer(T("uf.maj"), () => majJeu(g)) : null);
      }
      if (i.inst && !i.cloud && !i.pc) h += sectionExe(g);
      if (i.inst && i.pc) h += rg("reglages", T("uf.xbox_reparer"), T("uf.xbox_reparer_s"), val(T("uf.lancer")), () => confirmer(T("uf.xbox_reparer"), () => reparer(g)));
      const c = cloud(g);
      if (c && c.supported) {
        const sous = c.in_progress ? T("uf.cloud_cours") : c.has_cloud_saves === false ? T("uf.cloud_aucune") : c.has_cloud_saves ? T("uf.cloud_presente") : "";
        h += rg("nuage", T("uf.cloud_recup"), sous, val(T("uf.lancer")), () => confirmer(T("uf.cloud_recup"), () => syncCloud(g, "pull")));
        if (c.has_local_saves !== false) h += rg("nuage", T("uf.cloud_envoi"), "", val(T("uf.lancer")), () => confirmer(T("uf.cloud_envoi"), () => syncCloud(g, "push")));
      }
      return h;
    };
    return { etat, installer, annuler, desinstaller, bloc, rubrique2, dlc: dlcDe, rubriqueDlc };
  };
})();
