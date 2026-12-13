(() => {
  const CALENDRIER = {
    "12-13": { scene: "guirlande", reste: true },
    "12-14": { scene: "boules-de-neige" },
    "12-15": { scene: "luge" },
    "12-16": { scene: "couronne", reste: true },
    "12-17": { scene: "bonhomme", reste: true },
    "12-18": { scene: "ski" },
    "12-19": { scene: "anges" },
    "12-20": { scene: "chorale" },
    "12-21": { scene: "cadeau", reste: true },
    "12-22": { scene: "snowboard" },
    "12-23": { scene: "cadeau-2", reste: true },
    "12-24": { scene: "etoile", reste: true },
    "12-25": { scene: "pere-noel", reste: true, journee: true },
    "12-26": { scene: "jouets", reste: true },
    "12-27": { scene: "igloo", reste: true },
    "12-28": { scene: "patinoire", reste: true },
    "12-29": { scene: "tempete", reste: true },
    "12-30": { scene: "lanternes", reste: true },
    "12-31": { scene: "reveillon" },
    "01-01": { scene: "nouvel-an", journee: true }
  };
  const RELIEF = {
    bosse: { x: -27, z: 16, rx: 12, rz: 7, h: 3.2, fin: -11 },
    // (11/12, l'auteur : trop près de l igloo et de l anneau) plus loin en bas à gauche
    igloo: { x: -16.5, z: -2.5, r: 2 },
    lac: { x: 13.5, z: 4.5, rx: 2.8, rz: 2.25 }
  };
  const REGISTRE = window.__pcvNoelScenesRegistre ||= /* @__PURE__ */ new Map();
  const heureReveillon = (d = /* @__PURE__ */ new Date()) => {
    const m = d.getMonth() + 1, j = d.getDate(), h = d.getHours(), mn = d.getMinutes();
    if (m === 12 && j === 31) return h === 23 && mn === 59 ? "decompte" : "jour-31";
    if (m === 1 && j === 1) return h === 0 && mn < 10 ? "fete-directe" : "jour-1";
    return "normal";
  };
  window.__pcvNoelScenes = { ajouter: (nom, fabrique) => {
    if (typeof fabrique === "function") REGISTRE.set(String(nom), fabrique);
  }, noms: () => [...REGISTRE.keys()], relief: RELIEF, CALENDRIER, heureReveillon };
  const rang = (m, j) => (m === 1 ? 13 : m) * 100 + j;
  const rangCle = (k) => {
    const [m, j] = k.split("-").map(Number);
    return rang(m, j);
  };
  window.__pcvPlaceNoelCalendrier = (O) => {
    const { T, C, scene } = O, E = window.__pcvEvenements, M = window.__pcvMii3D;
    const objets = [], acteurs = [], taches = [];
    const lieux = /* @__PURE__ */ new Map(), pretsScene = /* @__PURE__ */ new Set(), CADRAGE = { fondu: 2, minimum: 12, marge: 1.3 };
    let cadrage = null;
    const lieu = (nom, points, mobile = false, reglage = null) => lieux.set(nom, { points, mobile, reglage });
    const suivre = (objet, reglage) => {
      if (!cadrage) return;
      cadrage.cible = objet;
      if (reglage !== void 0) cadrage.reglage = reglage;
    };
    const cadrer = (reglage) => {
      if (cadrage) cadrage.reglage = reglage;
    };
    const demarrerCamera = (reglage) => {
      if (!cadrage) return;
      if (reglage !== void 0) cadrage.reglage = reglage;
      if (cadrage.attenteCamera) {
        cadrage.attenteCamera = false;
        cadrage.debutCamera = temps;
      }
    };
    const libererCamera = () => {
      if (!cadrage || cadrage.reprise) return;
      if (cadrage.retour == null) cadrage.retour = temps;
    };
    const immersion = (camera, interfaceK = 0, cacher = true, hauteur = 3, recul = 1.45) => {
      if (!cadrage?.reprise) C.immersionFete?.(camera, interfaceK, cacher, hauteur, recul, cadrage);
    };
    let enCours = null, joueDuJour = null, temps = 0, detruit = false;
    const attendre = (s) => new Promise((ok) => {
      const fin = temps + s;
      taches.push(() => {
        if (temps < fin && !detruit) return true;
        ok();
        return false;
      });
    });
    const chaque = (fn) => {
      taches.push(fn);
    };
    const lisse = (t) => t * t * (3 - 2 * t);
    const versCap = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
    const preter = (choix) => {
      const l = (C.foule() || []).filter((f2) => f2.v && f2.actif && !f2.qui?.rare && !f2.arrivee && !f2.portail && f2.etat !== "intro" && f2.etat !== "dehors" && f2.etat !== "porteParole" && f2.m?.objet?.visible !== false && !f2.prete);
      const f = choix ? choix(l) : l[Math.floor(Math.random() * l.length)];
      if (!f) return null;
      if (enCours) pretsScene.add(f);
      f.prete = true;
      f.m.interrompre?.();
      f.etat = "porteParole";
      f.t = 0;
      f.pivot = null;
      f.vit = 0;
      return f;
    };
    const rendre = (f) => {
      if (!f) return;
      pretsScene.delete(f);
      f.prete = false;
      f.m.horsNeige = false;
      f.m.bras = null;
      f.etat = "pause";
      f.t = 1 + Math.random() * 2;
      f.m.jouer("repos", { fondu: 0.3 });
    };
    const leJoueur = () => preter((l) => l.find((f) => f.qui?.moi) || l.find((f) => f.heros) || l[0]);
    const yPied = (f) => {
      const p = f.m.objet.position;
      return f.v?.objet?.position ? f.v.objet.position.y : p.y + (f.m.horsNeige ? 0 : O.decal ? O.decal(p.x, p.z) : O.neige?.(p.x, p.z)?.[0] || 0);
    };
    const marcher = async (m, but, o = {}) => {
      const p = m.objet.position, S = O.sapin(), via = [];
      if (S) {
        const c = new T.Vector3(S[0], 0, S[1]), r = O.rayonSapin() + 0.8, ab = but.clone().sub(p), t = Math.max(0, Math.min(1, c.clone().sub(p).dot(ab) / Math.max(1e-6, ab.lengthSq()))), q = p.clone().add(ab.multiplyScalar(t));
        if (q.distanceTo(c) < r && t > 0 && t < 1) {
          const d = q.clone().sub(c);
          if (d.lengthSq() < 1e-4) d.set(1, 0, 0);
          via.push(c.clone().add(d.setY(0).normalize().multiplyScalar(r + 0.4)));
        }
      }
      const vit = o.vitesse || 0.9;
      for (const v of [...via, but]) {
        m.vitesse = vit;
        await m.allerVers(v.clone().setY(0), { vitesse: vit, courir: o.courir, anim: o.anim, ensuite: o.ensuite }).catch(() => {
        });
      }
      m.vitesse = 1;
    };
    const aLaVue = (pts, marge = 0.4) => {
      const ok = (dx, dz) => pts.every(([x, z]) => !C.invisible?.(x + dx, z + dz) && C.obstacles.every((o) => Math.hypot(x + dx - o.p.x, z + dz - o.p.z) > o.r + marge));
      for (let d = 0; d <= 30; d += 0.5) for (let k = 0; k < (d ? 16 : 1); k++) {
        const a = k / 16 * Math.PI * 2;
        if (ok(Math.sin(a) * d, Math.cos(a) * d)) return [Math.sin(a) * d, Math.cos(a) * d];
      }
      throw new Error("Aucun lieu d\xE9gag\xE9 pour la sc\xE8ne de No\xEBl");
    };
    const tourner = (m, vers) => {
      m.capVise = Math.atan2(vers.x - m.objet.position.x, vers.z - m.objet.position.z);
    };
    const tenir = (f, o, h = 0.42, devant = 0.24, prise = 0, rx = o.rotation.x) => {
      f.m.bras = "tenir";
      const v = new T.Vector3(), p0 = o.position.clone(), q0 = o.quaternion.clone(), q1 = new T.Quaternion(), e = new T.Euler();
      let k = prise ? 0 : 1;
      const suivre2 = () => {
        if (!o.parent || o.userData.lache) return false;
        const m = f.m, t = m.taille, fx = Math.sin(m.cap), fz = Math.cos(m.cap);
        v.set(m.objet.position.x + fx * devant * t, yPied(f) + h * t, m.objet.position.z + fz * devant * t);
        if (k < 1) {
          k = Math.min(1, k + O.dt() / prise);
          const s = lisse(k), arc = h > 0.9 ? Math.sin(s * Math.PI) : 0;
          o.position.lerpVectors(p0, v, s);
          if (arc) {
            o.position.x += fx * 0.45 * t * arc;
            o.position.z += fz * 0.45 * t * arc;
            o.position.y += 0.18 * t * arc;
          }
          o.quaternion.slerpQuaternions(q0, q1.setFromEuler(e.set(rx, m.cap, 0, o.rotation.order)), s);
          return true;
        }
        o.position.copy(v);
        o.rotation.set(rx, m.cap, 0, o.rotation.order);
        return true;
      };
      suivre2();
      chaque(suivre2);
    };
    const poser = (o, x, z) => {
      o.userData.lache = true;
      o.position.set(x, 0, z);
    };
    const deposer = (o, x, z, ry, y = 0) => {
      o.userData.lache = true;
      const de = o.position.clone(), r0 = o.rotation.y, s0 = o.scale.x;
      let t = 0;
      return new Promise((ok) => chaque(() => {
        t = Math.min(1, t + O.dt() / 0.45);
        const k = lisse(t);
        o.position.set(de.x + (x - de.x) * k, de.y + (y - de.y) * k + Math.sin(k * Math.PI) * 0.25, de.z + (z - de.z) * k);
        o.scale.setScalar(s0 + (1 - s0) * k);
        o.rotation.y = versCap(r0, ry, k);
        if (t >= 1) {
          ok();
          return false;
        }
        return true;
      }));
    };
    const solide = (x, z, r) => {
      const n = C.obstacles.length;
      O.solide(x, z, r);
      ecarter(x, z, r);
      return C.obstacles.length > n ? C.obstacles[C.obstacles.length - 1] : null;
    };
    const ecarter = (x, z, r) => {
      for (const f of C.foule() || []) {
        if (f.prete || !f.m) continue;
        const p = f.m.objet.position, dx = p.x - x, dz = p.z - z, e = Math.hypot(dx, dz), ro = r + rayonMii(f);
        if (e < ro) {
          const k = ro / Math.max(e, 1e-4), bx = e > 1e-4 ? x + dx * k : x + ro, bz = e > 1e-4 ? z + dz * k : z, x0 = p.x, z0 = p.z;
          let t = 0;
          chaque(() => {
            t = Math.min(1, t + O.dt() / 0.4);
            const s = lisse(t);
            p.x = x0 + (bx - x0) * s;
            p.z = z0 + (bz - z0) * s;
            return t < 1 && !detruit;
          });
        }
      }
    };
    const vEcran = new T.Vector3(), dansEcran = (x, z) => {
      const cam = C.cam?.();
      if (!cam) return true;
      vEcran.set(x, O.neige?.(x, z)?.[0] || 0, z).project(cam);
      return Math.abs(vEcran.x) < 0.88 && vEcran.y > -0.8 && vEcran.y < 0.7 && vEcran.z < 1;
    };
    const reperes = /* @__PURE__ */ new Map(), chutes = /* @__PURE__ */ new Set(), empreintesChute = /* @__PURE__ */ new WeakMap();
    const rayonMii = C.rayonMii || window.__pcvPlacePhysique?.rayonMii || ((f) => 0.28 * (f?.m?.taille || f?.taille || 1));
    const placesArc = C.placesArc || window.__pcvPlacePhysique?.placesArc || ((n, r0, arc, pas, dr = Math.max(0.85, pas)) => {
      const complet = arc >= Math.PI * 2 - 1e-3, res = [];
      let reste = n, rang2 = 0;
      while (reste > 0) {
        const r = r0 + rang2 * dr, da = 2 * Math.asin(Math.min(0.99, pas / (2 * Math.max(r, pas * 0.51)))), cap = complet ? Math.max(1, Math.floor(Math.PI * 2 / da)) : Math.max(1, Math.floor(arc / da) + 1), m = Math.min(reste, cap);
        for (let j = 0; j < m; j++) res.push([complet ? j / m * Math.PI * 2 : m > 1 ? (j / (m - 1) - 0.5) * Math.min(arc, (m - 1) * Math.max(da, arc / Math.max(1, cap - 1))) : 0, r, rang2, j, m]);
        reste -= m;
        rang2++;
      }
      return res;
    });
    const marquerChutes = () => {
      for (const f of C.foule() || []) {
        const m = f?.m;
        if (!m) continue;
        const tombe = m.anim === "tomber" && !m.enAir && m.objet.position.y < 0.08 && (m.t == null || m.t >= 0.28);
        if (tombe && !empreintesChute.get(f)) {
          empreintesChute.set(f, true);
          const p = m.objet.position, t = f.taille || m.taille || 1, s = m.sensChute || ((m.ph || 0) % 2 > 1 ? 1 : -1), lg = t * 1.45, la = t * 0.46;
          O.empreinte?.(p.x + Math.sin(m.cap) * s * t * 0.42, p.z + Math.cos(m.cap) * s * t * 0.42, lg, la, m.cap, 3 + lg / la);
        } else if (m.anim !== "tomber") empreintesChute.delete(f);
      }
    };
    const animer = (d, fn) => new Promise((ok) => {
      let t = 0;
      chaque(() => {
        if (detruit) {
          ok();
          return false;
        }
        t = Math.min(1, t + O.dt() / d);
        fn(t);
        if (t === 1) ok();
        return t < 1;
      });
    });
    let geoNeige, matNeige;
    const neigeGeo = () => {
      if (!geoNeige) {
        geoNeige = O.garder(new T.SphereGeometry(1, 16, 12));
        const p = geoNeige.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = 1 + 0.035 * Math.sin(x * 13 + y * 9) * Math.cos(z * 11);
          p.setXYZ(i, x * r, y * r, z * r);
        }
        geoNeige.computeVertexNormals();
      }
      return geoNeige;
    };
    const neigeMat = () => matNeige ||= O.neigeMatiere ? O.neigeMatiere() : O.garder(O.lambert({ color: 15922939, vertexColors: false }));
    const morceaux = async (x, z, r) => {
      const g = neigeGeo(), mat = neigeMat(), bouts = [];
      for (let i = 0; i < 10; i++) {
        const b = new T.Mesh(g, mat);
        b.position.set(x, (O.neige?.(x, z)?.[0] || 0) + r, z);
        b.scale.setScalar(r * 0.22);
        scene.add(b);
        objets.push(b);
        bouts.push(b);
      }
      await animer(1.2, (t) => bouts.forEach((b, i) => {
        const a = i * Math.PI * 2 / bouts.length, d = r * 1.5 * lisse(t);
        b.position.set(x + Math.sin(a) * d, (O.neige?.(b.position.x, b.position.z)?.[0] || 0) + r * (1 - t) + Math.sin(t * Math.PI) * 0.5, z + Math.cos(a) * d);
        b.scale.setScalar(r * 0.22 * (1 - t));
      }));
      bouts.forEach((b) => {
        b.removeFromParent();
        objets.splice(objets.indexOf(b), 1);
      });
    };
    const repere = (nom, objet, r, obstacles = []) => {
      const { x, z } = objet.position, e = {
        nom,
        x,
        z,
        r,
        objet,
        obstacles,
        existe: true,
        casser: async () => {
          e.existe = false;
          objet.visible = false;
          for (const o of obstacles) {
            const i = C.obstacles.indexOf(o);
            if (i >= 0) C.obstacles.splice(i, 1);
          }
          await morceaux(x, z, r);
        },
        refaire: async () => {
          if (E?.fonte && E.fonte()[nom] < 1) return;
          for (const o of obstacles) {
            if (!C.obstacles.includes(o)) C.obstacles.push(o);
            ecarter(o.p.x, o.p.z, o.r);
          }
          const f = preter((l) => l.find((g) => !chutes.has(g)));
          if (!f) {
            objet.visible = true;
            e.existe = true;
            return;
          }
          try {
            const [dx, dz] = aLaVue([[x + r + 0.5, z]]);
            await marcher(f.m, new T.Vector3(x + r + 0.5 + dx, 0, z + dz));
            tourner(f.m, objet.position);
            f.m.jouer("frotter", { fondu: 0.2 });
            objet.scale.setScalar(0.01);
            objet.visible = true;
            await animer(4, (t) => objet.scale.setScalar(Math.max(0.01, lisse(t))));
            e.existe = true;
            f.m.jouer("applaudir", { fondu: 0.2 });
            await attendre(1);
          } finally {
            rendre(f);
          }
        }
      };
      reperes.set(nom, e);
      return e;
    };
    const collision = (p, r, mobiles = [], dx = 0, dz = 1) => {
      const victime = (C.foule() || []).find((f) => f.actif && f.v && !f.prete && !chutes.has(f) && Math.hypot(p.x - f.m.objet.position.x, p.z - f.m.objet.position.z) < r + rayonMii(f));
      if (!victime) return null;
      const v = preter((l) => l.includes(victime) ? victime : null);
      if (!v) return null;
      const tous = [.../* @__PURE__ */ new Set([...mobiles, v])], n = Math.hypot(dx, dz) || 1;
      tous.forEach((f) => {
        chutes.add(f);
        f.m.interrompre?.();
        f.m.enAir = false;
        f.m.sensChute = Math.sin(f.m.cap) * dx + Math.cos(f.m.cap) * dz >= 0 ? 1 : -1;
        f.m.jouer("tomber", { fondu: 0.08, redemarrer: true });
      });
      return (async () => {
        try {
          const departs = tous.map((f) => f.m.objet.position.clone());
          await animer(0.65, (t) => tous.forEach((f, i) => {
            const q = departs[i], x = q.x + dx / n * 0.55 * lisse(t), z = q.z + dz / n * 0.55 * lisse(t);
            if (!C.invisible?.(x, z) && C.obstacles.every((o) => Math.hypot(x - o.p.x, z - o.p.z) > o.r + 0.25)) {
              f.m.objet.position.x = x;
              f.m.objet.position.z = z;
            }
          }));
          await attendre(0.8);
          tous.forEach((f) => f.m.jouer("frotter", { fondu: 0.25 }));
          await attendre(1.4);
        } finally {
          tous.forEach((f) => chutes.delete(f));
          rendre(v);
        }
      })();
    };
    const posPoint = (p) => Array.isArray(p) ? new T.Vector3(p[0], (O.neige?.(p[0], p[1])?.[0] || 0) + 0.6, p[1]) : p?.m ? new T.Vector3(p.m.objet.position.x, yPied(p) + 0.6, p.m.objet.position.z) : p?.isObject3D ? new T.Vector3(p.position.x, Math.max(p.position.y, O.neige?.(p.position.x, p.position.z)?.[0] || 0) + 0.6, p.position.z) : p.clone();
    const cadrerVie = async (sujets, fn) => {
      if (!C.immersionFete || cadrage) return fn();
      const debut = temps;
      const action = {
        reprise: false,
        fondu: CADRAGE.fondu,
        cinematique: false,
        cible: null,
        visibles: (oeil) => action.sujets?.every((p) => !C.invisible?.(p.x, p.z, p.y, oeil)) ?? true,
        points: () => {
          const pts = action.cible ? [posPoint(action.cible)] : sujets().map(posPoint);
          action.sujets = pts;
          return pts.flatMap((p) => [p.clone().add(new T.Vector3(-CADRAGE.marge, -0.6, -CADRAGE.marge)), p.clone().add(new T.Vector3(CADRAGE.marge, 1.8, CADRAGE.marge))]);
        }
      };
      cadrage = action;
      C.immersionFete(0, 0, false, 3, 1.45, action);
      chaque(() => {
        if (cadrage !== action || detruit) return false;
        if (!action.reprise) C.immersionFete(lisse(Math.min(1, (temps - debut) / CADRAGE.fondu)) * (action.retour == null ? 1 : 1 - lisse(Math.min(1, (temps - action.retour) / CADRAGE.fondu))), 0, false, 3, 1.45, action);
        return true;
      });
      try {
        return await fn(action);
      } finally {
        if (!detruit && !action.reprise) {
          action.retour = temps;
          await attendre(CADRAGE.fondu);
        }
        if (cadrage === action) {
          cadrage = null;
          if (!action.reprise) C.immersionFete(null);
        }
      }
    };
    const toucheTuile = (x, z, r) => {
      const rt = C.rayonTuile ?? 1.5;
      return (C.tuiles?.() || []).some((ic) => ic?.objet?.visible !== false && Math.hypot(x - ic.pos.x, z - ic.pos.z) < rt + r);
    };
    const PAUSE_BOULE = [360, 600], tirage = ([a, b]) => a + Math.random() * (b - a);
    const grosseBoule = (() => {
      let occupe = false, prochaine = tirage(PAUSE_BOULE);
      const libre = (x, z, r, cible) => !toucheTuile(x, z, r) && [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].every(([dx, dz]) => dansEcran(x + dx, z + dz) && !C.invisible?.(x + dx, z + dz)) && C.obstacles.every((o) => o.boule || cible && Math.hypot(o.p.x - cible.x, o.p.z - cible.z) < cible.r + 0.7 || Math.hypot(x - o.p.x, z - o.p.z) > o.r + r);
      const jouer2 = async () => {
        if (occupe || enCours || joueDuJour || affaires.occupe() || detruit || C.sansMii?.()) return false;
        const d = E?.maintenant?.() || /* @__PURE__ */ new Date();
        if (rang(d.getMonth() + 1, d.getDate()) < rang(12, 12)) return false;
        const candidats = [...reperes.values()].filter((e) => e.existe && e.objet.parent && !C.invisible?.(e.x, e.z) && !(e.nom === "bonhomme" && (E?.saison?.() || "noel") !== "noel"));
        const cible = candidats[Math.floor(Math.random() * candidats.length)], passant = !cible && (C.foule() || []).find((g) => g.actif && !g.prete && g.etat !== "dehors" && g.m?.objet?.visible !== false && !C.invisible?.(g.m.objet.position.x, g.m.objet.position.z));
        let haut = null, bas = null;
        const fin = cible ? new T.Vector3(cible.x, 0, cible.z) : passant ? passant.m.objet.position.clone().setY(0) : null;
        if (!fin) return false;
        for (let i = 0; i < 72; i++) {
          const a = i % 24 / 24 * Math.PI * 2, d2 = 6 + Math.floor(i / 24) * 1.5, x = fin.x + Math.sin(a) * d2, z = fin.z + Math.cos(a) * d2, h = O.neige?.(x, z)?.[0] || 0;
          let ok = true;
          for (let j = 0; j <= 20; j++) {
            const t = j / 20;
            if (!libre(x + (fin.x - x) * t, z + (fin.z - z) * t, t > 0.8 ? 0.3 : 0.7, cible)) {
              ok = false;
              break;
            }
          }
          if (ok && (!haut || h > haut.y)) {
            haut = new T.Vector3(x, h, z);
            bas = fin;
          }
        }
        if (!haut) return false;
        const f = preter((l) => l.find((g) => g !== passant && !C.invisible?.(g.m.objet.position.x, g.m.objet.position.z)));
        if (!f) return false;
        occupe = true;
        const aides = [], b = new T.Mesh(neigeGeo(), neigeMat()), direction = bas.clone().sub(haut).setY(0).normalize(), axe = new T.Vector3(direction.z, 0, -direction.x);
        const depart = bas.clone().addScaledVector(direction, -2.6);
        b.scale.setScalar(0.15);
        b.position.copy(depart);
        b.position.y = (O.neige?.(depart.x, depart.z)?.[0] || 0) + 0.15;
        scene.add(b);
        objets.push(b);
        const obstacle = { p: b.position, r: 0.15, boule: true };
        C.obstacles.push(obstacle);
        const rouler = (p, r) => {
          obstacle.r = r;
          const distance = Math.hypot(p.x - b.position.x, p.z - b.position.z);
          const sens = (p.x - b.position.x) * direction.x + (p.z - b.position.z) * direction.z;
          b.rotateOnWorldAxis(axe, Math.sign(sens) * distance / r);
          b.position.set(p.x, (O.neige?.(p.x, p.z)?.[0] || 0) + r, p.z);
          b.scale.setScalar(r);
          O.trace(p.x, p.z, r * 0.6);
        };
        const fondreBoule = async () => {
          await morceaux(b.position.x, b.position.z, b.scale.x);
          const reste = b.scale.x, hauteur = b.position.y;
          await animer(1.2, (t) => {
            const k = lisse(t);
            b.scale.set(reste * (1 - k * 0.5), reste * (1 - k), reste * (1 - k * 0.5));
            b.position.y = hauteur - reste * k;
          });
          b.visible = false;
        };
        try {
          await cadrerVie(() => [b, f], async () => {
            await marcher(f.m, depart.clone().addScaledVector(direction, 0.55));
            tourner(f.m, b.position);
            f.m.jouer("pousser", { fondu: 0.2 });
            const debut = depart.clone(), sommet = haut.clone().setY(0);
            let bloquee = false;
            await animer(12, (t) => {
              if (bloquee) return;
              const p = debut.clone().lerp(sommet, lisse(t)), r = 0.15 + 0.85 * lisse(t);
              if (toucheTuile(p.x, p.z, r)) {
                bloquee = true;
                return;
              }
              rouler(p, r);
              f.m.objet.position.copy(p).addScaledVector(direction, r + 0.4).setY(0);
              f.m.capVise = Math.atan2(-direction.x, -direction.z);
            });
            if (!bloquee) {
              f.m.jouer("hisser", { fondu: 0.2 });
              await attendre(1.5);
              f.m.jouer("courir", { fondu: 0.12 });
              let choc = null;
              await animer(4, (t) => {
                if (bloquee) return;
                const p = sommet.clone().lerp(bas, t * t);
                if (toucheTuile(p.x, p.z, 1)) {
                  bloquee = true;
                  return;
                }
                rouler(p, 1);
                const q = p.clone().addScaledVector(direction, 1.4);
                if (t > 0.7) q.addScaledVector(axe, lisse((t - 0.7) / 0.3) * 1.8);
                if (!choc && libre(q.x, q.z, 0.3, cible)) f.m.objet.position.copy(q).setY(0);
                f.m.capVise = Math.atan2(direction.x, direction.z);
                if (!choc) choc = collision(b.position, 1, [f], direction.x, direction.z);
              });
              if (choc) await choc;
            }
            f.m.jouer("repos", { fondu: 0.2 });
            tourner(f.m, b.position);
            if (bloquee) {
              await fondreBoule();
            } else if (cible?.nom === "patinoire") {
              for (let i = 0; i < 6; i++) {
                const a = i / 6 * Math.PI * 2, q = b.position.clone().add(new T.Vector3(Math.sin(a) * 1.5, 0, Math.cos(a) * 1.5)).setY(0);
                if (!libre(q.x, q.z, 0.3, cible)) continue;
                const aide = preter();
                if (!aide) break;
                aides.push(aide);
                await marcher(aide.m, q);
                tourner(aide.m, b.position);
                aide.m.jouer(i < 3 ? "pousser" : "balayer", { fondu: 0.2 });
                if (i === 2) await animer(3, (t) => {
                  b.position.x += Math.sin(t * Math.PI * 6) * 1e-3;
                });
              }
              for (let i = 0; i < 4; i++) {
                await attendre(0.8);
                await morceaux(b.position.x, b.position.z, 0.35);
                const r = b.scale.x;
                await animer(0.45, (t) => b.scale.setScalar(r * (1 - 0.28 * lisse(t))));
              }
              await fondreBoule();
            } else if (cible?.nom === "bonhomme") {
              await cible.casser();
              await fondreBoule();
              const io = C.obstacles.indexOf(obstacle);
              if (io >= 0) C.obstacles.splice(io, 1);
              suivre([BONHOMME.x, BONHOMME.z]);
              await attendre(0.8);
              await cible.refaire();
            } else if (cible) {
              await cible.casser();
              await attendre(2);
              await cible.refaire();
              await fondreBoule();
            } else {
              await fondreBoule();
            }
          });
        } finally {
          const i = C.obstacles.indexOf(obstacle);
          if (i >= 0) C.obstacles.splice(i, 1);
          b.removeFromParent();
          objets.splice(objets.indexOf(b), 1);
          [f, ...aides].forEach(rendre);
          occupe = false;
          prochaine = temps + tirage(PAUSE_BOULE);
        }
        return true;
      };
      return { jouer: jouer2, occupe: () => occupe, maj: () => {
        if (temps >= prochaine) {
          prochaine = temps + tirage(PAUSE_BOULE);
          jouer2().catch((e) => console.warn("no\xEBl : boule interrompue", e));
        }
      }, bientot: () => {
        prochaine = temps;
      } };
    })();
    const affaires = /* @__PURE__ */ (() => {
      const types = {}, posees = /* @__PURE__ */ new Map(), CLE = "pcv-noel-affaires", PAUSE = [210, 360];
      let prochaine = null, occupe = false;
      const places = () => {
        try {
          return JSON.parse(lire(CLE) || "{}") || {};
        } catch (e) {
          return {};
        }
      };
      const libre = (x, z, marge = 0.6) => !C.invisible?.(x, z) && C.obstacles.every((o) => Math.hypot(x - o.p.x, z - o.p.z) > o.r + marge) && [...posees.values()].every((a) => Math.hypot(x - a.x, z - a.z) > 1.5);
      const poser2 = (type, objet, r = 0.6) => {
        const { x, z } = objet.position, a = { type, objet, x, z, ob: { p: new T.Vector3(x, 0, z), r } };
        C.obstacles.push(a.ob);
        ecarter(x, z, r);
        posees.set(type, a);
        const l = places();
        l[type] = [+x.toFixed(2), +z.toFixed(2), +objet.rotation.y.toFixed(2)];
        ecrire(CLE, JSON.stringify(l));
        return a;
      };
      const prendre = (type) => {
        const a = posees.get(type);
        if (!a) return null;
        posees.delete(type);
        const i = C.obstacles.indexOf(a.ob);
        if (i >= 0) C.obstacles.splice(i, 1);
        return a;
      };
      const piste = (L, pres = null) => {
        let mieux = null, n = 0;
        for (let i = 0; i < 120 && n < 5; i++) {
          const a = Math.random() * Math.PI * 2, k = Math.sqrt(Math.random()) * 1.3, c = Math.random() * Math.PI * 2;
          const x0 = C.rx * k * Math.sin(a), z0 = C.rz * k * Math.cos(a) + 0.6, x1 = x0 + Math.sin(c) * L, z1 = z0 + Math.cos(c) * L;
          if (Math.hypot(x1 / C.rx, (z1 - 0.6) / C.rz) > 1.3 || Math.min(z0, z1) < -1) continue;
          let ok = true;
          for (let j = 0; ok && j <= 10; j++) ok = libre(x0 + (x1 - x0) * j / 10, z0 + (z1 - z0) * j / 10, 0.9);
          for (const [dx, dz] of [[0.45, 0], [-0.45, 0], [0, 0.45], [0, -0.45]]) ok = ok && !C.invisible?.(x1 + dx, z1 + dz) && !C.invisible?.(x0 + dx, z0 + dz);
          if (!ok) continue;
          n++;
          const a0 = new T.Vector3(x0, 0, z0), a1 = new T.Vector3(x1, 0, z1), d0 = pres ? a0.distanceTo(pres) : 0, d1 = pres ? a1.distanceTo(pres) : 1;
          const d = Math.min(d0, d1);
          if (!mieux || d < mieux[2]) mieux = d1 < d0 ? [a1, a0, d] : [a0, a1, d];
          if (!pres) break;
        }
        return mieux && mieux.slice(0, 2);
      };
      const ramasser = async (f, a, h = 0.42, devant = 0.24, rx = 0) => {
        const o = a.objet, p = o.position, m = f.m, q = m.objet.position, d = Math.hypot(q.x - p.x, q.z - p.z) || 1;
        await marcher(m, new T.Vector3(p.x + (q.x - p.x) / d * 0.6, 0, p.z + (q.z - p.z) / d * 0.6));
        tourner(m, p);
        m.jouer("affaisser", { fondu: 0.2 });
        await attendre(0.4);
        o.userData.lache = false;
        const t = types[a.type];
        if (t?.porter) {
          t.porter(f, o, 0.5);
          await attendre(0.55);
          m.jouer("repos", { fondu: 0.2 });
        } else {
          tenir(f, o, h, devant, 0.5, rx);
          await attendre(0.55);
          m.jouer(h > 0.9 ? "porter" : "repos", { fondu: 0.2 });
        }
      };
      const restaurer = () => {
        const d = E?.maintenant?.() || /* @__PURE__ */ new Date(), auj = rang(d.getMonth() + 1, d.getDate()), l = places();
        for (const [type, o] of Object.entries(types)) {
          if (posees.has(type) || !(rangCle(o.jour) < auj)) continue;
          const v = l[type] && libre(l[type][0], l[type][1]) ? l[type] : o.place(), ob = o.fabriquer();
          o.coucher(ob, v[0], v[1], v[2]);
          poser2(type, ob, o.rayon);
        }
      };
      const maj = () => {
        if (occupe || enCours || joueDuJour || detruit || grosseBoule.occupe() || C.sansMii?.()) return;
        prochaine ??= temps + PAUSE[0] + Math.random() * (PAUSE[1] - PAUSE[0]);
        if (temps < prochaine) return;
        prochaine = temps + PAUSE[0] + Math.random() * (PAUSE[1] - PAUSE[0]);
        const l = [...posees.values()].filter((a2) => types[a2.type]?.jouer && !C.invisible?.(a2.x, a2.z)), a = l[Math.floor(Math.random() * l.length)], t = a && types[a.type];
        if (!a) return;
        const loin2 = (g) => g.m.objet.position.distanceTo(a.objet.position), f = preter((v) => v.filter((g) => !g.qui?.moi && !C.invisible?.(g.m.objet.position.x, g.m.objet.position.z)).sort((g, h) => loin2(g) - loin2(h))[0]);
        if (!f) return;
        prendre(a.type);
        occupe = true;
        (async () => {
          try {
            await ramasser(f, a, ...t.prise || []);
            await t.jouer(f, a);
          } catch (e) {
            console.warn("no\xEBl : affaire interrompue", a.type, e);
          } finally {
            const o = a.objet;
            if (!detruit && !posees.has(a.type) && o.parent) {
              if (!o.userData.lache) {
                const { x, z } = o.position;
                await deposer(o, x, z, o.rotation.y, O.neige?.(x, z)?.[0] ?? 0).catch(() => {
                });
              }
              poser2(a.type, o, t.rayon);
            }
            if (!detruit) rendre(f);
            occupe = false;
          }
        })();
      };
      const liberer = () => {
        for (const a of posees.values()) {
          const i = C.obstacles.indexOf(a.ob);
          if (i >= 0) C.obstacles.splice(i, 1);
        }
        posees.clear();
      };
      return {
        activite: (type, o) => {
          types[type] = o;
        },
        poser: poser2,
        prendre,
        piste,
        ramasser,
        restaurer,
        maj,
        liberer,
        occupe: () => occupe,
        posee: (type) => posees.get(type) || null,
        bientot: () => {
          prochaine = temps;
        },
        etat: () => ({ occupe, posees: [...posees.values()].map((a) => [a.type, +a.x.toFixed(2), +a.z.toFixed(2)]) })
      };
    })();
    const BONHOMME = { x: -6.5, z: 8.6 };
    const bonhomme = (x, z, k = 3, cache = false) => {
      const P = [], lots = [], NB = 15922939, boule = O.garder(new T.SphereGeometry(1, 28, 20)), petit = O.garder(new T.SphereGeometry(1, 10, 8));
      const R = [0.5, 0.36, 0.27], Y = [0.45, 1.12, 1.62];
      for (let i = 0; i < Math.min(k, 3); i++) P.push([boule, NB, O.M4(0, Y[i], 0, R[i], R[i] * 0.94, R[i]), true]);
      lots.push(P.length);
      if (k >= 3) {
        for (const s of [-1, 1]) P.push([petit, 2369067, O.M4(s * 0.09, 1.68, 0.235, 0.035)]);
        lots.push(P.length);
        for (const y of [1.03, 1.16, 1.29]) P.push([petit, 2369067, O.M4(0, y, 0.35 - (y - 1.12) * (y - 1.12) * 2, 0.032)]);
        lots.push(P.length);
        P.push([O.garder(new T.ConeGeometry(0.045, 0.26, 10).rotateX(Math.PI / 2)), 15759902, O.M4(0, 1.6, 0.37)]);
        lots.push(P.length);
        for (let i = -2; i <= 2; i++) {
          const x2 = i * 0.045, y = 1.5 + i * i * 0.011, zz = Math.sqrt(Math.max(0, 0.27 * 0.27 - x2 * x2 - (y - 1.62) * (y - 1.62))) - 5e-3;
          P.push([petit, 2369067, O.M4(x2, y, zz, 0.022)]);
        }
        lots.push(P.length);
        const haut = O.garder(new T.CylinderGeometry(0.15, 0.16, 0.26, 20)), bord = O.garder(new T.CylinderGeometry(0.26, 0.26, 0.025, 24)), bande = O.garder(new T.CylinderGeometry(0.17, 0.17, 0.06, 20));
        P.push([bord, 2763827, O.M4(0.03, 1.86, -0.02, 1, 1, 1, 0, -0.08, -0.14)], [haut, 2763827, O.M4(0.05, 1.99, -0.03, 1, 1, 1, 0, -0.08, -0.14)], [bande, 13777458, O.M4(0.04, 1.9, -0.025, 1, 1, 1, 0, -0.08, -0.14)]);
        lots.push(P.length);
        const brin = O.garder(new T.CylinderGeometry(0.018, 0.024, 1, 5));
        for (const s of [-1, 1]) {
          P.push([brin, 6964006, O.M4(s * 0.55, 1.25, 0, 1, 0.5, 1, 0, 0, s * -1.05)]);
          P.push([brin, 6964006, O.M4(s * 0.74, 1.42, 0, 1, 0.16, 1, 0, 0, s * -0.35)]);
        }
        lots.push(P.length);
        P.push([O.garder(new T.TorusGeometry(0.27, 0.07, 10, 24).rotateX(Math.PI / 2)), 13777458, O.M4(0, 1.4, 0, 1, 1, 1)]);
        P.push([O.garder(new T.BoxGeometry(0.13, 0.34, 0.05)), 13777458, O.M4(0.14, 1.25, 0.26, 1, 1, 1, 0.3, 0, 0.12)]);
      }
      lots.push(P.length);
      const m = new T.Group();
      let debut = 0;
      for (const fin of lots) {
        if (!debut && k >= 3) {
          const corps = new T.Group();
          for (const piece of P.slice(0, fin)) corps.add(O.maillage([piece], neigeMat()));
          corps.visible = !cache;
          m.add(corps);
        } else {
          const acc = O.maillage(P.slice(debut, fin), debut === 0 ? neigeMat() : O.lambert());
          acc.visible = !cache;
          m.add(acc);
        }
        debut = fin;
      }
      m.position.set(x, O.neige?.(x, z)?.[0] || 0, z);
      scene.add(m);
      objets.push(m);
      if (k >= 3) {
        const ob = solide(x, z, 0.62);
        const r = repere("bonhomme", m, 0.62, ob ? [ob] : []);
        r.refaire = () => construireBonhomme(true);
      }
      return m;
    };
    const CADEAUX_JOURS = { cadeau: [[0.35, 3.45, 0.62, 1.1, 5]], "cadeau-2": [[0.95, 3.3, 0.5, 1, 6], [-0.75, 3.35, 0.44, 1.3, 1]], "pere-noel": [[1.6, 3, 0.7, 0.85, 0], [-1.5, 3.05, 0.64, 1, 2], [0.4, 3.6, 0.4, 1.4, 4]] };
    const loin = (d) => d + (O.rayonSapin?.() ?? 3.1) - 3.1;
    const placesCadeaux = /* @__PURE__ */ new Map(), cadeauxPlaces = (nom) => {
      const pret = (C.tuiles?.()?.length ?? 1) > 0;
      if (!placesCadeaux.has(nom)) {
        const s = O.sapin();
        if (!s) return [];
        const pts = CADEAUX_JOURS[nom].map(([a, d]) => [s[0] + Math.sin(a) * loin(d), s[1] + Math.cos(a) * loin(d)]);
        let dx = 0, dz = 0;
        if (pts.some(([x, z]) => C.invisible?.(x, z))) {
          for (let d = 0.5; d <= 6 && pts.some(([x, z]) => C.invisible?.(x + dx, z + dz)); d += 0.5)
            for (let k = 0; k < 16; k++) {
              const a = k / 16 * Math.PI * 2, ux = Math.sin(a) * d, uz = Math.cos(a) * d;
              if (pts.every(([x, z]) => !C.invisible?.(x + ux, z + uz))) {
                dx = ux;
                dz = uz;
                break;
              }
            }
        }
        const res = pts.map(([x, z], i) => [...O.reserverCadeau(nom + i, x + dx, z + dz, CADEAUX_JOURS[nom][i][2]), ...CADEAUX_JOURS[nom][i]]);
        if (pret) placesCadeaux.set(nom, res);
        return res;
      }
      return placesCadeaux.get(nom);
    };
    const cadeauxPoses = /* @__PURE__ */ new Map();
    const retirerCadeaux = (nom) => {
      const l = cadeauxPoses.get(nom);
      if (!l) return;
      for (const e of l) {
        e.o.removeFromParent();
        const io = objets.indexOf(e.o);
        if (io >= 0) objets.splice(io, 1);
        if (e.ob) {
          const iob = C.obstacles.indexOf(e.ob);
          if (iob >= 0) C.obstacles.splice(iob, 1);
        }
      }
      cadeauxPoses.delete(nom);
    };
    const cadeauxDe = (nom) => {
      if (cadeauxPoses.has(nom)) return;
      const l = [];
      for (const [x, z, a, d, taille, h, k] of cadeauxPlaces(nom)) {
        const o = O.cadeauSeul(x, z, taille, k, a * 2.1, h);
        o.updateMatrix();
        o.matrixAutoUpdate = false;
        objets.push(o);
        l.push({ o, ob: null });
      }
      cadeauxPoses.set(nom, l);
    };
    const offrirManteauxNoel = () => {
      const gagnes = O.debloquerManteauxHiver?.() || [];
      if (gagnes.length) {
        const msg = Tr2("place.noel.manteaux_gagnes");
        window.__pcvToast?.(msg && msg !== "place.noel.manteaux_gagnes" ? msg : "Manteaux d'hiver ajout\xE9s \xE0 ta garde-robe !");
      }
    };
    const RESULTATS = {
      bonhomme: () => {
        if (!reperes.has("bonhomme")) bonhomme(BONHOMME.x, BONHOMME.z);
      },
      cadeau: () => cadeauxDe("cadeau"),
      "cadeau-2": () => cadeauxDe("cadeau-2"),
      etoile: () => O.etoile(true),
      "pere-noel": (aujourdhui2) => {
        cadeauxDe("pere-noel");
        offrirManteauxNoel();
        if (aujourdhui2) perenoelPose();
      },
      // (le 25 : lui et son traîneau restent toute la journée, et les manteaux d'hiver sont gagnés)
      "nouvel-an": (aujourdhui2) => {
        if (aujourdhui2) {
          feux(false);
          eclatsJour();
          tracerAnnee(true);
        }
      }
    };
    let acteursBonhomme = [];
    lieu("bonhomme", () => {
      const vivants = acteursBonhomme.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z]);
      return [[BONHOMME.x, BONHOMME.z], ...vivants];
    }, false, { recul: 7.5, hauteur: 4.8, angle: 0 });
    const construireBonhomme = async (reconstruction = false) => {
      if (reconstruction && E?.fonte && E.fonte().bonhomme < 1) return;
      const ancien = reperes.get("bonhomme");
      if (ancien) {
        if (ancien.existe && ancien.objet.visible) await animer(0.55, (t) => ancien.objet.scale.setScalar(Math.max(0.01, 1 - lisse(t))));
        ancien.objet.removeFromParent();
        const io = objets.indexOf(ancien.objet);
        if (io >= 0) objets.splice(io, 1);
        for (const o of ancien.obstacles) {
          const i = C.obstacles.indexOf(o);
          if (i >= 0) C.obstacles.splice(i, 1);
        }
        reperes.delete("bonhomme");
      }
      if (C.sansMii?.()) {
        bonhomme(BONHOMME.x, BONHOMME.z);
        return;
      }
      const cibleB = new T.Vector3(BONHOMME.x, 0, BONHOMME.z);
      const procheB = (l) => l.slice().sort((a, b) => a.m.objet.position.distanceTo(cibleB) - b.m.objet.position.distanceTo(cibleB))[0];
      const f = preter(procheB), h0 = f && preter(procheB);
      if (!f) {
        if (!reconstruction) bonhomme(BONHOMME.x, BONHOMME.z);
        return;
      }
      const h = h0 || f, equipe = h0 ? [f, h0] : [f];
      acteursBonhomme = equipe;
      const B = new T.Vector3(BONHOMME.x, O.neige?.(BONHOMME.x, BONHOMME.z)?.[0] || 0, BONHOMME.z);
      const fini = bonhomme(B.x, B.z, 3, true);
      const boules = [], rayons = [0.5, 0.36, 0.27], hauteurs = [0.45, 1.12, 1.62];
      const departs = [[-1.6, 1.5], [1.5, 1.55], [-1.3, 1.8]], arrives = [[0, 0], [0.78, 0.55], [-0.75, 0.58]];
      try {
        for (let i = 0; i < 3; i++) {
          const pousse = i % 2 ? h : f, aide = i % 2 ? f : h, m = pousse.m;
          const de = B.clone().add(new T.Vector3(departs[i][0], 0, departs[i][1])), but = B.clone().add(new T.Vector3(arrives[i][0], 0, arrives[i][1]));
          const dir = but.clone().sub(de).setY(0).normalize(), posteAide = B.clone().add(new T.Vector3(i % 2 ? -0.82 : 0.82, 0, 0.58));
          if (h0) await Promise.all([marcher(m, de.clone().addScaledVector(dir, -0.42)), marcher(aide.m, posteAide)]);
          else await marcher(m, de.clone().addScaledVector(dir, -0.42));
          tourner(m, but);
          if (h0) {
            tourner(aide.m, B);
            aide.m.jouer("accroupi", { fondu: 0.25 });
          }
          m.jouer("pousser", { fondu: 0.25 });
          const boule = new T.Mesh(neigeGeo(), neigeMat());
          boule.scale.setScalar(0.1);
          boule.position.copy(de).setY((O.neige?.(de.x, de.z)?.[0] || 0) + 0.1);
          scene.add(boule);
          objets.push(boule);
          boules.push(boule);
          await animer(2.3, (t) => {
            const r = 0.1 + (rayons[i] - 0.1) * lisse(t);
            boule.position.lerpVectors(de, but, t);
            boule.position.y = (O.neige?.(boule.position.x, boule.position.z)?.[0] || 0) + r;
            boule.scale.setScalar(r);
            boule.rotation.x += O.dt() / Math.max(r, 0.1);
            m.objet.position.copy(boule.position).addScaledVector(dir, -r - 0.28).setY(0);
            O.trace(boule.position.x, boule.position.z, r * 1.3);
          });
          tourner(m, B);
          if (i === 0) {
            m.jouer("frotter", { fondu: 0.2 });
            if (h0) aide.m.jouer("frotter", { fondu: 0.2 });
            await animer(0.7, (t) => {
              const k = lisse(t);
              boule.position.y = B.y + rayons[0] * (1 - 0.1 * k);
              boule.scale.set(rayons[0], rayons[0] * (1 - 0.06 * k), rayons[0]);
            });
            O.son?.("poser");
          } else {
            m.jouer("hisser", { fondu: 0.25 });
            if (h0) aide.m.jouer("hisser", { fondu: 0.25 });
            const origine = boule.position.clone(), cible = B.clone().add(new T.Vector3(0, hauteurs[i], 0));
            await animer(1.25, (t) => {
              const k = lisse(t);
              boule.position.lerpVectors(origine, cible, k);
              boule.position.y += Math.sin(k * Math.PI) * 0.32;
              boule.scale.set(rayons[i], rayons[i] * (1 - 0.06 * k), rayons[i]);
            });
            O.son?.("poser");
          }
        }
        for (const boule of boules) {
          fini.attach(boule);
          const ib = objets.indexOf(boule);
          if (ib >= 0) objets.splice(ib, 1);
        }
        if (h0) await Promise.all([marcher(f.m, B.clone().add(new T.Vector3(-0.82, 0, 0.75))), marcher(h0.m, B.clone().add(new T.Vector3(0.82, 0, 0.75)))]);
        else await marcher(f.m, B.clone().add(new T.Vector3(-0.82, 0, 0.75)));
        for (const acteur of equipe) tourner(acteur.m, B);
        const centreAcc = (o, yDef) => {
          if (o.geometry) {
            o.geometry.computeBoundingBox();
            if (o.geometry.boundingBox) return o.geometry.boundingBox.getCenter(new T.Vector3());
          }
          return new T.Vector3(0, yDef, 0);
        };
        const ETAPES = [[7, 1.35, "deposer"], [5, 1.9, "hisser"], [3, 1.6, "brasTendus"], [2, 1.16, "deposer"], [6, 1.3, "brasTendus"], [1, 1.68, "hisser"], [4, 1.52, "brasTendus"]];
        for (let idx = 0; idx < ETAPES.length; idx++) {
          const [ci, yDef, anim] = ETAPES[idx], o = fini.children[ci], acteur = idx % 2 ? h : f, m = acteur.m;
          if (!o) continue;
          tourner(m, B);
          m.jouer(anim, { fondu: 0.25 });
          const centre = centreAcc(o, yDef), mainLocal = new T.Vector3(m.objet.position.x + Math.sin(m.cap) * 0.25 * acteur.taille, yPied(acteur) + 0.62 * acteur.taille, m.objet.position.z + Math.cos(m.cap) * 0.25 * acteur.taille).sub(B);
          const s0 = 0.35;
          o.visible = true;
          await animer(0.95, (t) => {
            const k = lisse(t), s = s0 + (1 - s0) * k;
            o.scale.setScalar(s);
            o.position.lerpVectors(mainLocal, centre, k).addScaledVector(centre, -s);
            o.position.y += Math.sin(k * Math.PI) * 0.12;
          });
          o.position.set(0, 0, 0);
          o.scale.setScalar(1);
          O.son?.("poser");
          m.jouer("repos", { fondu: 0.2 });
        }
        for (const acteur of equipe) {
          tourner(acteur.m, B);
          acteur.m.jouer("applaudir", { fondu: 0.25 });
        }
        await attendre(1.6);
      } finally {
        acteursBonhomme = [];
        for (const acteur of equipe) rendre(acteur);
      }
    };
    const sceneBonhomme = () => construireBonhomme(false);
    const sceneCadeau = (nom) => {
      let porteurs = [];
      lieu(nom, () => {
        const s = O.sapin();
        const centre = s ? [[s[0], s[1] + O.rayonSapin() * 0.65]] : [];
        const dests = cadeauxPlaces(nom).map(([x, z]) => [x, z]);
        const actifs = porteurs.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z]);
        return actifs.length ? [...centre, ...actifs, ...dests] : [...centre, ...dests];
      }, false, { recul: 10, hauteur: 6.2, hauteurLibre: 11, marge: 1.5, angle: 0 });
      return async () => {
        const S = O.sapin();
        if (!S) return;
        const places = cadeauxPlaces(nom);
        retirerCadeaux(nom);
        const choisir = (x, z) => preter((l) => {
          const visibles = l.filter((g) => !C.invisible?.(g.m.objet.position.x, g.m.objet.position.z));
          const pool = visibles.length ? visibles : l;
          return pool.slice().sort((a, b) => {
            const da = Math.hypot(a.m.objet.position.x - x, a.m.objet.position.z - z);
            const db = Math.hypot(b.m.objet.position.x - x, b.m.objet.position.z - z);
            const fa = Math.abs(da - 5.5) + (a.m.objet.position.z < S[1] + 1 ? 8 : 0);
            const fb = Math.abs(db - 5.5) + (b.m.objet.position.z < S[1] + 1 ? 8 : 0);
            return fa - fb;
          })[0];
        });
        const equipe = [];
        for (const [x, z] of places) {
          const f = choisir(x, z);
          if (f) equipe.push(f);
        }
        if (!equipe.length) {
          cadeauxDe(nom);
          return;
        }
        porteurs = equipe;
        const poses = [];
        try {
          const livrer = async (f, place) => {
            const [x, z, a, d0, s, h, k] = place, m = f.m;
            const o = O.cadeauSeul(0, 0, s, k, 0, h, false);
            o.scale.setScalar(0.78);
            scene.add(o);
            objets.push(o);
            tenir(f, o, 0.46, 0.36 + s * 0.18);
            const devant = new T.Vector3(x + Math.sin(a) * (s * 0.5 + 0.55), 0, z + Math.cos(a) * (s * 0.5 + 0.55));
            await marcher(m, devant, { vitesse: 1 });
            tourner(m, new T.Vector3(x, 0, z));
            m.bras = null;
            m.jouer("deposer", { fondu: 0.2 });
            await attendre(0.35);
            await deposer(o, x, z, a * 2.1, (O.neige?.(x, z)?.[0] || 0) * 0.8);
            O.son?.("poser");
            const ob = solide(x, z, s * 0.78);
            poses.push({ o, ob });
            O.trace(x, z, s * 0.6);
            m.jouer("repos", { fondu: 0.2 });
            await attendre(0.25);
          };
          if (equipe.length === places.length) await Promise.all(places.map((p, i) => livrer(equipe[i], p)));
          else {
            for (const p of places) await livrer(equipe[0], p);
          }
          cadeauxPoses.set(nom, poses);
          for (const f of equipe) f.m.jouer("applaudir", { fondu: 0.2 });
          await attendre(2);
        } finally {
          porteurs = [];
          for (const f of equipe) rendre(f);
        }
      };
    };
    const CADRE_PORTEUR_ETOILE = { recul: 9.2, hauteur: 5.2, hauteurLibre: 9.5, marge: 1.4, angle: 0, garderLieu: false, suivi: 3.5 };
    const CADRE_SAPIN_ETOILE = { recul: 15.5, hauteur: 8.5, hauteurLibre: 13.5, marge: 1.5, angle: 0, garderLieu: true };
    lieu("etoile", () => {
      const s = O.sommet(), r = O.rayonSapin() + 1.5;
      return s ? [new T.Vector3(s.x, 0, s.z), new T.Vector3(s.x, s.y + 1.2, s.z), new T.Vector3(s.x - r, 0, s.z + 1), new T.Vector3(s.x + r, 0, s.z + 1)] : [];
    }, false, CADRE_SAPIN_ETOILE);
    const sceneEtoile = async () => {
      const S = O.sapin();
      if (!S) return;
      const f = preter((l) => l.find((f2) => f2.qui?.moi) || l.find((f2) => f2.heros));
      const et = O.etoileObjet(), sommet = O.sommet();
      if (!f) {
        O.etoile(true, true);
        const etincelles2 = O.etincelles?.();
        await attendre(0.4);
        await animer(2.2, (k) => {
          const q = lisse(k);
          O.etoile(true, false, q);
          O.allumerEtoile?.(q);
          if (etincelles2 && Math.random() < 0.35) etincelles2.emettre(sommet);
        });
        O.etoile(true, false, 1);
        O.son?.("etoile");
        let t2 = 0;
        await new Promise((ok) => chaque(() => {
          t2 += O.dt();
          if (et) et.userData.flash = 1 + 2.2 * Math.exp(-t2 * 2.4);
          O.eclat(1 + 0.9 * Math.exp(-Math.max(0, t2 - 0.25) * 1.2));
          if (t2 > 4) {
            if (et) et.userData.flash = 1;
            O.eclat(1);
            ok();
            return false;
          }
          return true;
        }));
        etincelles2?.finir();
        return;
      }
      O.etoile(false);
      const m = f.m;
      const petite = et.clone(true);
      petite.visible = true;
      petite.scale.setScalar(0.35);
      const pOr = petite.children[0], pCoeur = petite.children[1], pEclat = petite.children[2];
      let cAllume = null, cEteint = null, eAllume = null;
      if (pOr?.material?.clone) {
        pOr.material = pOr.material.clone();
        cAllume = new T.Color(16766554);
        cEteint = new T.Color(10195581);
        eAllume = new T.Color(13142544);
      }
      if (pEclat?.material?.clone) pEclat.material = pEclat.material.clone();
      const reglerPetite = (k) => {
        const a = Math.max(0, Math.min(1, k));
        petite.userData.allumage = a;
        if (pOr?.material?.color && cAllume) pOr.material.color.copy(cEteint).lerp(cAllume, a);
        if (pOr?.material?.emissive && eAllume) pOr.material.emissive.copy(eAllume).multiplyScalar(a);
        if (pCoeur) {
          pCoeur.visible = a > 0.02;
          pCoeur.scale.set(0.42 * a, 0.42 * a, 1.2 * a);
        }
        if (pEclat) {
          pEclat.visible = a > 0.02;
          if (pEclat.material) pEclat.material.opacity = 0.65 * a;
          pEclat.scale.setScalar(4.2 * (0.25 + 0.75 * a));
        }
      };
      reglerPetite(0.12);
      scene.add(petite);
      objets.push(petite);
      tenir(f, petite, 0.55, 0.32);
      suivre(m.objet, CADRE_PORTEUR_ETOILE);
      const devant = new T.Vector3(S[0] + Math.sin(-0.75) * (O.rayonSapin() + 1.3), 0, S[1] + Math.cos(-0.75) * (O.rayonSapin() + 1.3));
      await marcher(m, devant, { vitesse: 1 });
      tourner(m, new T.Vector3(S[0], 0, S[1]));
      await attendre(0.35);
      cadrer?.(CADRE_SAPIN_ETOILE);
      suivre(m.objet);
      const rayonSpirale = O.rayonSapin() + 1.3, depart = m.objet.position.clone();
      const etincelles = O.etincelles();
      let t = 0;
      m.horsNeige = true;
      m.jouer("marcher", { fondu: 0.2 });
      const spirale = (k) => {
        const a = -0.75 + k * Math.PI * 4;
        m.objet.position.set(S[0] + Math.sin(a) * rayonSpirale, depart.y + (sommet.y - 0.6 - depart.y) * k, S[1] + Math.cos(a) * rayonSpirale);
        m.capVise = a + Math.PI / 2;
        etincelles.emettre(petite.position);
      };
      await animer(9, (k) => spirale(lisse(k)));
      m.jouer("repos");
      m.bras = "haut";
      petite.userData.lache = true;
      const main = petite.position.clone(), ech0 = petite.scale.x, ech1 = et.scale?.x || 1, rot0 = petite.rotation.clone();
      await animer(1.45, (k) => {
        const q = lisse(k), qLum = lisse(Math.max(0, (k - 0.12) / 0.88));
        petite.position.lerpVectors(main, sommet, q);
        petite.position.y += Math.sin(q * Math.PI) * 0.45;
        petite.scale.setScalar(ech0 + (ech1 - ech0) * q);
        petite.rotation.set(rot0.x + (-0.2 - rot0.x) * q, rot0.y * (1 - q), rot0.z * (1 - q));
        reglerPetite(0.12 + 0.58 * qLum);
        if (k < 0.95) etincelles.emettre(petite.position);
      });
      petite.removeFromParent();
      if (pOr?.material?.dispose) pOr.material.dispose();
      if (pEclat?.material?.dispose) pEclat.material.dispose();
      O.etoile(true, false, 0.7);
      O.son?.("etoile");
      let tAll = 0;
      chaque(() => {
        tAll += O.dt();
        const q = Math.min(1, tAll / 0.75);
        O.allumerEtoile?.(0.7 + 0.3 * lisse(q));
        return q < 1;
      });
      m.bras = null;
      m.enAir = true;
      m.jouer("sauter", { fondu: 0.08 });
      const hautChute = m.objet.position.clone(), ySol = O.decal?.(depart.x, depart.z) ?? 0;
      const dureeChute = Math.sqrt(2 * Math.max(1, hautChute.y - ySol) / 14);
      await animer(dureeChute, (k) => {
        const y = hautChute.y - (hautChute.y - ySol) * (k * k);
        m.objet.position.set(hautChute.x + (depart.x - hautChute.x) * k, Math.max(ySol, y), hautChute.z + (depart.z - hautChute.z) * k);
      });
      m.enAir = false;
      m.horsNeige = false;
      m.objet.position.copy(depart).setY(0);
      O.trace?.(depart.x, depart.z, 0.32);
      O.son?.("poser");
      m.jouer("atterrir", { fondu: 0.05 });
      await attendre(0.45);
      m.jouer("repos", { fondu: 0.2 });
      O.allumerEtoile?.(1);
      t = 0;
      await new Promise((ok) => chaque(() => {
        t += O.dt();
        et.userData.flash = 1 + 2.2 * Math.exp(-t * 2.4);
        O.eclat(1 + 0.9 * Math.exp(-Math.max(0, t - 0.25) * 1.2));
        if (t > 4) {
          et.userData.flash = 1;
          O.eclat(1);
          ok();
          return false;
        }
        return true;
      }));
      m.bras = null;
      m.jouer("applaudir", { fondu: 0.2 });
      const voisins = [];
      for (let i = 0; i < 4; i++) {
        const v = preter((l) => l.slice().sort((a, b) => a.m.objet.position.distanceTo(devant) - b.m.objet.position.distanceTo(devant))[0]);
        if (v) {
          tourner(v.m, sommet);
          v.m.jouer("applaudir", { fondu: 0.2 });
          voisins.push(v);
        }
      }
      await attendre(2.5);
      voisins.forEach(rendre);
      rendre(f);
      etincelles.finir();
    };
    let pn = null;
    const baseMii = () => {
      const lireB = () => {
        try {
          const b2 = JSON.parse(localStorage.getItem("pcv-mii-hasard") || "{}")["pcv-pere-noel"];
          return b2 ? Uint8Array.from(atob(b2), (c) => c.charCodeAt(0)) : null;
        } catch (e) {
          return null;
        }
      };
      let b = lireB();
      if (!b) {
        try {
          M.creer({ graine: "pcv-pere-noel", rendu: C.rendu(), resolution: 64 }).liberer?.();
        } catch (e) {
        }
        b = lireB();
      }
      return b;
    };
    const COULEURS_PERE_NOEL = { rouge: 13770260, blanc: 16184558, noir: 1841953, peau: 15776665 };
    const costume = () => {
      const mat = (color, name, side = T.FrontSide) => new T.MeshStandardMaterial({ color, name, side });
      const blanc = mat(COULEURS_PERE_NOEL.blanc, "fourrure"), noir = mat(COULEURS_PERE_NOEL.noir, "cuir", T.DoubleSide), or = mat(15251774, "boucle"), maille = (geo, m, x = 0, y = 0, z = 0) => {
        const o = new T.Mesh(geo, m);
        o.position.set(x, y, z);
        return o;
      };
      O.article("pcv-noel-veste", () => {
        const sc = new T.Group(), Y = -0.45;
        sc.add(maille(new T.SphereGeometry(1, 32, 20).scale(2.15, 1.35, 2.3), mat(COULEURS_PERE_NOEL.rouge, "teint-ventre"), 0, Y, 0.5));
        sc.add(maille(new T.TorusGeometry(1, 0.17, 12, 40).rotateX(Math.PI / 2).scale(2.65, 2.2, 2.3), blanc, 0, -1.65, 0.2));
        sc.add(maille(new T.TorusGeometry(0.96, 0.58, 14, 32).rotateX(Math.PI / 2), blanc, 0, 4.05, 0));
        sc.add(maille(new T.CylinderGeometry(0.92, 1.16, 1.25, 24), blanc, 0, 4.18, 0));
        sc.add(maille(new T.TubeGeometry(new T.CatmullRomCurve3([[0, 3.85, 0.95], [0, 2.2, 1.3], [0, 1.2, 1.65], [0, 0.4, 2.3], [0, -0.45, 2.75], [0, -1.2, 2.45], [0, -1.6, 2.35]].map((p) => new T.Vector3(...p))), 24, 0.26, 8).scale(1.4, 1, 1), blanc));
        sc.add(maille(new T.CylinderGeometry(1, 1, 0.55, 40, 1, true).scale(2.28, 1, 2.4), noir, 0, Y, 0.55));
        for (const [l, h, x, y] of [[0.95, 0.14, 0, 0.3], [0.95, 0.14, 0, -0.3], [0.14, 0.74, 0.4, 0], [0.14, 0.74, -0.4, 0]]) sc.add(maille(new T.BoxGeometry(l, h, 0.12), or, x, Y + y, 2.97));
        return { sc, nom: "Veste du P\xE8re No\xEBl", categorie: "haut", attache: "torse", teinte: "favorite" };
      });
      for (const [c, s] of [["g", 1], ["d", -1]]) {
        O.article("pcv-noel-gant-" + c, () => {
          const sc = new T.Group();
          sc.add(maille(new T.TorusGeometry(0.72, 0.3, 10, 24).rotateY(Math.PI / 2), blanc, -0.15 * s), maille(new T.SphereGeometry(0.82, 16, 12), noir, 0.62 * s));
          return { sc, nom: "Gant du P\xE8re No\xEBl", categorie: "accessoire", attache: c === "g" ? "wrist_l" : "wrist_r" };
        });
        O.article("pcv-noel-botte-" + c, () => ({ sc: maille(new T.SphereGeometry(1, 20, 12).scale(0.85, 0.5, 1.3), noir, 0, -0.6, 0.45), nom: "Botte du P\xE8re No\xEBl", categorie: "accessoire", attache: c === "g" ? "ankle_l" : "ankle_r" }));
        O.article("pcv-noel-tige-" + c, () => ({ sc: maille(new T.CylinderGeometry(0.84, 0.78, 3, 20), noir, 0, -1.35), nom: "Botte du P\xE8re No\xEBl", categorie: "accessoire", attache: c === "g" ? "foot_l2" : "foot_r2" }));
      }
      O.article("pcv-noel-chapeau-pere-noel", () => {
        const sc = new T.Group(), velours = mat(11539481, "chapeau-velours"), fourrure = mat(16513524, "chapeau-fourrure");
        const pts = [];
        for (let i = 0; i <= 18; i++) {
          const t = i / 18;
          pts.push(new T.Vector2(30 * Math.pow(1 - t, 0.92) + 5.5 * Math.sin(t * Math.PI) + 0.5, t * 56));
        }
        const cone = new T.LatheGeometry(pts, 32), p = cone.attributes.position, v = new T.Vector3();
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i);
          const t = v.y / 56, b = t * t * (1.2 - 0.2 * t);
          p.setXYZ(i, v.x + b * 32, v.y - b * 27 + Math.sin(t * Math.PI * 2) * 2.2, v.z - b * 7);
        }
        cone.computeVertexNormals();
        const c = new T.Mesh(cone, velours);
        c.position.y = 3;
        sc.add(c);
        const lisere = new T.Mesh(new T.TorusGeometry(30.4, 1.8, 10, 40).rotateX(Math.PI / 2), or);
        lisere.position.y = 6.2;
        sc.add(lisere);
        sc.add(new T.Mesh(new T.TorusGeometry(29.8, 7.6, 16, 40).rotateX(Math.PI / 2), fourrure));
        const touffe = new T.SphereGeometry(8.2, 12, 10);
        for (let i = 0; i < 16; i++) {
          const a = i / 16 * Math.PI * 2, s = 0.88 + i % 2 * 0.22;
          const m = new T.Mesh(touffe, fourrure);
          m.position.set(Math.sin(a) * 30.2, 0.5 + (i % 3 - 1) * 1.1, Math.cos(a) * 30.2);
          m.scale.set(s, s * 0.92, s);
          sc.add(m);
        }
        const pompon = new T.Mesh(new T.SphereGeometry(10.5, 18, 14), fourrure);
        pompon.position.set(34, 27, -7.5);
        sc.add(pompon);
        sc.scale.z = 1.06;
        return { sc, nom: "Chapeau du P\xE8re No\xEBl", categorie: "chapeau", attache: "tete", position: [0, 46, -5], rotation: [-18, 0, 0], cache_cheveux: "haut" };
      });
      O.article("pcv-noel-barbe", () => {
        const sc = new T.Group();
        const gBarbe = new T.SphereGeometry(1, 28, 22), bp = gBarbe.attributes.position, bv = new T.Vector3();
        for (let i = 0; i < bp.count; i++) {
          bv.fromBufferAttribute(bp, i);
          const u = (bv.y + 1) * 0.5;
          const larg = (22.5 * Math.pow(Math.max(0, u), 0.52) + 5.5 * (1 - u)) * (1 + 0.06 * Math.sin(u * Math.PI));
          const x = bv.x * larg;
          const y = -18 + u * 30 - (1 - Math.abs(bv.x)) * (1 - u) * 3.5;
          const courbe = Math.cos(Math.min(1.25, Math.abs(x) / 26) * 1.15);
          const ep = 6.5 + 4.5 * Math.sin(u * Math.PI);
          const onde = bv.z > 0 ? 0.95 * Math.cos(bv.x * Math.PI * 3.5) * Math.sin(u * Math.PI) : 0;
          const z = 14.5 + courbe * 13.5 + bv.z * ep + onde;
          bp.setXYZ(i, x, y, z);
        }
        gBarbe.computeVertexNormals();
        sc.add(new T.Mesh(gBarbe, blanc));
        for (const s of [-1, 1]) {
          const fav = new T.TubeGeometry(new T.CatmullRomCurve3([
            new T.Vector3(s * 21.5, 4, 15.5),
            new T.Vector3(s * 24.5, 16, 12.5),
            new T.Vector3(s * 24.5, 29, 9.5)
          ]), 12, 5.2, 10, false);
          sc.add(new T.Mesh(fav, blanc));
        }
        for (const s of [-1, 1]) {
          const courbeM = new T.CatmullRomCurve3([
            new T.Vector3(s * 1.2, 14.2, 31.2),
            new T.Vector3(s * 7.2, 14.6, 30.8),
            new T.Vector3(s * 13, 12, 27.6),
            new T.Vector3(s * 16.5, 13, 24.2)
          ]);
          const gM = new T.TubeGeometry(courbeM, 16, 3.6, 10, false), mp = gM.attributes.position;
          for (let i = 0; i < mp.count; i++) {
            const x = mp.getX(i), y = mp.getY(i), z = mp.getZ(i);
            const tM = Math.min(1, Math.abs(x) / 16.5), fus = 1 - 0.38 * tM * tM;
            const c = courbeM.getPoint(tM);
            mp.setXYZ(i, c.x + (x - c.x) * fus, c.y + (y - c.y) * fus * 0.82, c.z + (z - c.z) * fus * 0.75);
          }
          gM.computeVertexNormals();
          sc.add(new T.Mesh(gM, blanc));
        }
        return { sc, nom: Tr2("miimaker.barbe"), categorie: "accessoire", attache: "tete" };
      });
      return ["pcv-noel-chapeau-pere-noel", "pcv-noel-barbe", "pcv-noel-veste", ...["g", "d"].flatMap((c) => ["pcv-noel-gant-" + c, "pcv-noel-botte-" + c, "pcv-noel-tige-" + c])];
    };
    const perenoelMii = () => {
      if (pn) return pn;
      if (!M?.creer) return null;
      const b = baseMii();
      if (!b || b.length !== 288) return null;
      const ci = b.slice(), v = new DataView(ci.buffer, ci.byteOffset);
      v.setInt32(120, 1, true);
      v.setInt32(124, 5, true);
      v.setInt32(132, 6, true);
      v.setInt32(136, 10, true);
      v.setInt32(236, 0, true);
      v.setInt32(172, 70, true);
      v.setInt32(176, 127, true);
      v.setInt32(140, 0, true);
      v.setInt32(16, 1, true);
      const pantin = M.pantin({});
      let r = null;
      try {
        r = M.creer({ donnees: ci, couleursSwitch: { cheveux: 99, barbe: 99, sourcils: 98 }, pantalon: "rouge", rendu: C.rendu(), resolution: 256, qualite: "haute", expressions: ["neutre", "sourire", "joie", "parle"] });
      } catch (e) {
        console.warn("no\xEBl : P\xE8re No\xEBl refus\xE9", e);
        return null;
      }
      const t = r.D.haut * 1.4 * 1.08, tenue = costume();
      pantin.regler(t);
      pantin.expression?.("sourire");
      r.regler(t);
      scene.add(r.objet, r.ombre);
      acteurs.push({ pantin, r });
      r.ombre.scale.setScalar(t * 0.6);
      let prevX = null, prevZ = null;
      chaque(() => {
        if (!r.objet.parent) return false;
        const dt = O.dt(), px = pantin.objet.position.x, pz = pantin.objet.position.z;
        if (prevX != null && pantin.anim !== "assis" && !pantin.saut && dt > 1e-4) {
          const depl = Math.hypot(px - prevX, pz - prevZ);
          if (depl > 3e-3) {
            const cad = Math.max(0.6, Math.min(2.2, depl / dt / ((M?.FOULEE?.marcher || 0.66) * t)));
            if (pantin.anim === "repos") pantin.jouer("marcher", { fondu: 0.1, vitesse: cad });
            else if (pantin.anim === "marcher") pantin.vitesse = cad;
          }
        }
        prevX = px;
        prevZ = pz;
        pantin.maj(dt);
        r.suivre(pantin, dt);
        if (pantin.anim !== "assis") r.objet.position.y += O.neige?.(r.objet.position.x, r.objet.position.z)?.[0] || 0;
        r.ombre.position.set(pantin.objet.position.x, (O.neige?.(pantin.objet.position.x, pantin.objet.position.z)?.[0] || 0) + 0.02, pantin.objet.position.z);
        O.pas(pantin, t);
        O.coiffer?.(r, tenue);
        return true;
      });
      return pn = { pantin, r, taille: t };
    };
    const traineau = () => {
      const P = [], c = (geo) => O.garder(geo), V = (x, y) => new T.Vector2(x, y);
      const flanc = new T.Shape();
      flanc.moveTo(-0.95, 0.3);
      flanc.lineTo(0.62, 0.3);
      flanc.bezierCurveTo(0.95, 0.3, 1.12, 0.5, 1.08, 0.74);
      flanc.bezierCurveTo(1.05, 0.92, 0.84, 0.94, 0.82, 0.8);
      flanc.bezierCurveTo(0.8, 0.7, 0.7, 0.62, 0.55, 0.6);
      flanc.lineTo(-0.4, 0.6);
      flanc.bezierCurveTo(-0.55, 0.62, -0.58, 0.95, -0.66, 1.18);
      flanc.bezierCurveTo(-0.74, 1.42, -1.05, 1.46, -1.13, 1.26);
      flanc.bezierCurveTo(-1.18, 1.1, -1, 1.02, -0.94, 1.14);
      flanc.bezierCurveTo(-1, 0.9, -1.02, 0.55, -0.95, 0.3);
      const fg = c(new T.ExtrudeGeometry(flanc, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 4, curveSegments: 18 }));
      for (const z of [0.4, -0.47]) P.push([fg, 13115435, O.M4(0, 0, z)]);
      const jonc = c(new T.TubeGeometry(new T.CatmullRomCurve3([[-0.95, 1.16], [-1.04, 1.1], [-1.15, 1.24], [-1.08, 1.4], [-0.82, 1.42], [-0.66, 1.2], [-0.56, 0.9], [-0.4, 0.63], [0.55, 0.63], [0.8, 0.72], [0.84, 0.84], [0.96, 0.93], [1.08, 0.82], [1.1, 0.62], [1, 0.45]].map(([x, y]) => new T.Vector3(x, y, 0))), 90, 0.03, 8));
      for (const z of [0.51, -0.51]) P.push([jonc, 15251774, O.M4(0, 0, z)]);
      const coussin = (l, h, p) => {
        const g2 = c(new T.CapsuleGeometry(h / 2, l - h, 6, 12).rotateZ(Math.PI / 2));
        g2.scale(1, 1, p / h);
        return g2;
      };
      P.push([c(new T.BoxGeometry(1.6, 0.08, 0.86)), 10229794, O.M4(-0.15, 0.33, 0)], [c(new T.BoxGeometry(0.08, 0.32, 0.86)), 13115435, O.M4(0.62, 0.46, 0, 1, 1, 1, 0, 0, -0.35)]);
      P.push([coussin(0.8, 0.2, 0.82), 8002080, O.M4(-0.15, 0.56, 0)], [coussin(0.62, 0.2, 0.82), 8002080, O.M4(-0.6, 0.9, 0, 1, 1, 1, 0, 0, 1.25)]);
      for (const z of [-0.25, 0, 0.25]) P.push([c(new T.SphereGeometry(0.025, 8, 6)), 15251774, O.M4(-0.62, 0.92, z)]);
      const spirale = new T.CatmullRomCurve3([[-1.15, 0.08], [-0.9, 0.03], [0.7, 0.03], [1.15, 0.1], [1.42, 0.34], [1.46, 0.62], [1.32, 0.74], [1.2, 0.62], [1.26, 0.52], [1.35, 0.58]].map(([x, y]) => new T.Vector3(x, y, 0)));
      const patin = c(new T.TubeGeometry(spirale, 80, 0.04, 8));
      for (const z of [-0.44, 0.44]) {
        P.push([patin, 15251774, O.M4(0, 0, z)]);
        for (const x of [-0.7, 0.1, 0.7]) P.push([c(new T.CylinderGeometry(0.028, 0.028, 0.27, 8)), 15251774, O.M4(x, 0.17, z)]);
      }
      const m = O.maillage(P, O.phong({ shininess: 60, specular: 5592405 }));
      const g = new T.Group();
      g.add(m);
      const profil = [[0, 0], [0.2, 0.01], [0.31, 0.07], [0.36, 0.2], [0.34, 0.36], [0.25, 0.48], [0.13, 0.55], [0.1, 0.6], [0.13, 0.65], [0.17, 0.69], [0.16, 0.72]].map(([r, y]) => V(r, y));
      const sac = c(new T.LatheGeometry(profil, 40)), sp = sac.attributes.position, teinte = [], toile = new T.Color(11831896);
      for (let i = 0; i < sp.count; i++) {
        const a = Math.atan2(sp.getZ(i), sp.getX(i)), y = sp.getY(i), ventre = Math.sin(Math.min(1, y / 0.55) * Math.PI);
        const pli = 1 - 0.11 * Math.pow(Math.abs(Math.sin(a * 3.5 + y * 2.5)), 6) * ventre - 0.04 * Math.sin(a * 7 + 1.3) * ventre;
        const col = y > 0.58 ? 1 + 0.14 * Math.sin(a * 11) * (y - 0.58) / 0.15 : 1;
        sp.setX(i, sp.getX(i) * pli * col);
        sp.setZ(i, sp.getZ(i) * pli * col);
        const k = 0.78 + 0.22 * Math.min(1, (pli - 0.85) / 0.15) - (y > 0.55 && y < 0.62 ? 0.12 : 0);
        teinte.push(toile.r * k, toile.g * k, toile.b * k);
      }
      sac.computeVertexNormals();
      sac.setAttribute("color", new T.Float32BufferAttribute(teinte, 3));
      const toileM = new T.Mesh(sac, O.lambert({}));
      toileM.raycast = () => {
      };
      const H = [[c(new T.TorusGeometry(0.105, 0.026, 6, 18).rotateX(Math.PI / 2)), 13115435, O.M4(0, 0.6, 0)], [c(new T.SphereGeometry(0.035, 8, 6)), 13115435, O.M4(0.1, 0.55, 0.06)]];
      for (const [x, y, z, l, h, k, a] of [[0.02, 0.72, 0.03, 0.22, 0.2, 3112928, 0.5], [-0.08, 0.74, -0.07, 0.16, 0.26, 3450963, -0.3], [0.09, 0.7, -0.08, 0.14, 0.14, 15778874, 0.9]]) {
        H.push([c(new T.BoxGeometry(l, h, l)), k, O.M4(x, y, z, 1, 1, 1, a, 0.18, -0.12)], [c(new T.BoxGeometry(l + 0.01, h + 0.01, 0.035)), 16777215, O.M4(x, y, z, 1, 1, 1, a, 0.18, -0.12)]);
      }
      const hotte = new T.Group();
      hotte.add(toileM, O.maillage(H, O.lambert({})));
      hotte.position.set(-0.3, 0.62, 0.2);
      hotte.rotation.y = 0.3;
      g.add(hotte);
      scene.add(g);
      objets.push(g);
      return g;
    };
    let parking = null;
    const PK = () => parking ||= (() => {
      const P = { x: 6.2, z: 3.4, cap: -1.9 }, l = 1.3, [dx, dz] = aLaVue([[P.x, P.z], [P.x + Math.sin(P.cap) * l, P.z + Math.cos(P.cap) * l], [P.x - Math.sin(P.cap) * l, P.z - Math.cos(P.cap) * l]], 1.45);
      return { ...P, x: P.x + dx, z: P.z + dz };
    })();
    const marcherPereNoel = async (m, but, vitesse = 0.75, arrete = () => false, opt = {}) => {
      const obstacles = C.obstacles.filter((o) => o.p && !o.sceneDuJour).map((o) => ({ x: o.p.x, z: o.p.z, r: o.r + 0.4 }));
      if (opt.eviterTuiles) {
        const rt = (C.rayonTuile ?? 1.5) + 0.4;
        for (const ic of C.tuiles?.() || []) if (ic?.objet?.visible !== false && ic.pos) obstacles.push({ x: ic.pos.x, z: ic.pos.z, r: rt });
      }
      const libre = (a, b) => obstacles.every((o) => {
        const dx = b.x - a.x, dz = b.z - a.z;
        const t = Math.max(0, Math.min(1, ((o.x - a.x) * dx + (o.z - a.z) * dz) / Math.max(1e-8, dx * dx + dz * dz)));
        return Math.hypot(a.x + dx * t - o.x, a.z + dz * t - o.z) >= o.r;
      });
      const points = [m.objet.position.clone(), but];
      for (const o of obstacles) for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6, r = (o.r + 0.05) / Math.cos(Math.PI / 12);
        const p = new T.Vector3(o.x + Math.sin(a) * r, 0, o.z + Math.cos(a) * r);
        if (libre(p, p)) points.push(p);
      }
      const distances = points.map(() => Infinity), avant = [], vus = /* @__PURE__ */ new Set();
      distances[0] = 0;
      for (; ; ) {
        let u = -1;
        for (let i = 0; i < points.length; i++) if (!vus.has(i) && (u < 0 || distances[i] < distances[u])) u = i;
        if (u < 0 || !Number.isFinite(distances[u])) return false;
        if (u === 1) break;
        vus.add(u);
        for (let v = 1; v < points.length; v++) if (!vus.has(v) && libre(points[u], points[v])) {
          const d = distances[u] + Math.hypot(points[u].x - points[v].x, points[u].z - points[v].z);
          if (d < distances[v]) {
            distances[v] = d;
            avant[v] = u;
          }
        }
      }
      const route = [];
      for (let i = 1; i; i = avant[i]) route.unshift(points[i]);
      for (const cible of route) {
        let bloque = 0, enArret = false;
        const arrive = await new Promise((ok) => chaque(() => {
          if (detruit || arrete()) {
            ok(false);
            return false;
          }
          const dt = O.dt(), p = m.objet.position, dx = cible.x - p.x, dz = cible.z - p.z, d = Math.hypot(dx, dz), pas = Math.min(d, dt * vitesse);
          if (d < 0.02) {
            m.jouer("repos");
            ok(true);
            return false;
          }
          const x = p.x + dx / d * pas, z = p.z + dz / d * pas;
          const marge = enArret ? 0.52 : 0.35;
          if (!opt.ignorerMii && (C.foule() || []).some((f) => f.m !== m && Math.hypot(f.m.objet.position.x - x, f.m.objet.position.z - z) < rayonMii(f) + marge)) {
            enArret = true;
            m.jouer("repos");
            bloque += dt;
            if (bloque > 4) {
              ok(false);
              return false;
            }
            return true;
          }
          enArret = false;
          bloque = 0;
          const cadence = Math.max(0.6, pas / Math.max(dt, 1e-4) / (0.66 * (m.taille || 1)));
          m.jouer("marcher", { fondu: 0.14, vitesse: cadence });
          m.vitesse = cadence;
          m.capVise = Math.atan2(dx, dz);
          p.set(x, 0, z);
          return true;
        }));
        if (!arrive) return false;
      }
      return true;
    };
    let promenade = null, promenadeJeton = 0, traineauObj = null;
    const arreterPromenade = () => {
      promenadeJeton++;
      promenade = null;
    };
    const faceCamera = (m, instant = false) => {
      const ref = C.cam?.()?.position || C.oeil?.() || new T.Vector3(0, 0, 26);
      const cap = Math.atan2(ref.x - m.objet.position.x, ref.z - m.objet.position.z);
      m.capVise = cap;
      if (instant) m.cap = cap;
      m.regarder?.(ref);
    };
    const perenoelPose = () => {
      const p = perenoelMii();
      if (traineauObj) {
        traineauObj.removeFromParent();
      }
      const tr = traineauObj = traineau();
      tr.position.set(PK().x, O.neige?.(PK().x, PK().z)?.[0] || 0, PK().z);
      tr.rotation.y = PK().cap;
      solide(PK().x, PK().z, 1.45);
      O.sillonPatins(PK().x, PK().z, PK().cap, 2.6, 0.42);
      if (p) {
        p.pantin.objet.position.set(PK().x - 2.1, 0, PK().z + 0.6);
        faceCamera(p.pantin, true);
        p.pantin.jouer("repos");
        promener(p);
      }
    };
    const promener = (p) => {
      if (promenade) return;
      const jeton = ++promenadeJeton;
      promenade = true;
      (async () => {
        const tour = [[-4.8, 4.6], [-6.6, 0.6], [-2.2, 5.2], [3, 5], [6.8, 0.6], [PK().x - 2.1, PK().z + 0.6]].map(([x, z]) => {
          const [dx, dz] = aLaVue([[x, z]]);
          return [x + dx, z + dz];
        });
        for (let i = 0; !detruit && jeton === promenadeJeton; i = (i + 1) % tour.length) {
          const [x, z] = tour[i];
          await marcherPereNoel(p.pantin, new T.Vector3(x, 0, z), 0.75, () => jeton !== promenadeJeton, { eviterTuiles: true });
          if (detruit || jeton !== promenadeJeton) break;
          faceCamera(p.pantin);
          await attendre(0.25);
          await p.pantin.geste(i % 2 ? "saluer" : "content", 1.6).catch(() => {
          });
          await attendre(1.5 + Math.random() * 2);
        }
      })();
    };
    lieu("pere-noel", () => [[PK().x, PK().z]], false, { recul: 11.5, hauteur: 6.8, hauteurLibre: 12, marge: 2, angle: 0.12, garderLieu: true, suivi: 3.5 });
    const scenePereNoel = async () => {
      arreterPromenade();
      if (traineauObj) {
        traineauObj.removeFromParent();
        const io = objets.indexOf(traineauObj);
        if (io >= 0) objets.splice(io, 1);
      }
      const tr = traineauObj = traineau(), p = perenoelMii(), S = O.sapin(), et = O.etincelles();
      retirerCadeaux("pere-noel");
      suivre(tr, { recul: 11.5, hauteur: 6.8, hauteurLibre: 12, marge: 2, angle: 0.12, garderLieu: true, suivi: 3.5 });
      const chemin = new T.CatmullRomCurve3([
        new T.Vector3(PK().x + 4.5, 12.5, PK().z + 2.5),
        new T.Vector3(PK().x + 2.2, 8.6, PK().z + 1.2),
        new T.Vector3(PK().x + 0.6, 5.2, PK().z + 0.35),
        new T.Vector3(PK().x, O.neige?.(PK().x, PK().z)?.[0] || 0, PK().z)
      ]);
      solide(PK().x, PK().z, 1.45);
      O.portailEclat?.(true);
      O.son?.("portail");
      if (p) {
        p.r.objet.visible = false;
        p.pantin.objet.visible = false;
      }
      let t = 0, cap = null, tangage = 0, vu = false;
      const D = 7.5, v = new T.Vector3(), q = new T.Vector3(), siege = new T.Vector3();
      await new Promise((ok) => chaque(() => {
        t = Math.min(1, t + O.dt() / D);
        const k = t < 0.9 ? t / 0.95 : 1 - (1 - t) ** 2 / 0.19;
        chemin.getPointAt(k, v);
        chemin.getPointAt(Math.min(1, k + 0.01), q);
        tr.position.copy(v);
        tr.scale.setScalar(Math.min(1, t * 8));
        const dir = q.clone().sub(v);
        if (dir.lengthSq() > 1e-6) {
          const c = Math.atan2(dir.x, dir.z) - Math.PI / 2;
          cap = cap == null ? c : versCap(cap, c, 1 - Math.exp(-O.dt() * 6));
          tangage = Math.atan2(dir.y, Math.hypot(dir.x, dir.z)) * 0.8;
        }
        const pose = lisse(Math.max(0, (t - 0.85) / 0.15));
        if (cap != null) {
          tr.rotation.y = versCap(cap, PK().cap, pose);
          tr.rotation.z = tangage * (1 - pose);
        }
        if (v.y > 0.3) et.emettre(v.clone().add(new T.Vector3(0, 0.1, 0)));
        if (p) {
          p.r.objet.visible = p.pantin.objet.visible = vu;
          vu = true;
          tr.updateMatrixWorld();
          p.pantin.objet.position.copy(tr.localToWorld(siege.set(-0.1, 0.64, -0.2)));
          p.pantin.cap = p.pantin.capVise = tr.rotation.y + Math.PI / 2;
          if (p.pantin.anim !== "assis") p.pantin.jouer("assis");
        }
        if (t > 0.12) O.portailEclat?.(false);
        if (t >= 1) {
          ok();
          return false;
        }
        return true;
      }));
      et.finir();
      tr.rotation.set(0, PK().cap, 0);
      O.sillonPatins(PK().x, PK().z, PK().cap, 2.6, 0.42);
      if (!p) {
        cadeauxDe("pere-noel");
        offrirManteauxNoel();
        return;
      }
      await p.pantin.sauterVers(new T.Vector3(PK().x - 2.1, 0, PK().z + 0.6), { hauteur: 0.5 }).catch(() => {
      });
      p.pantin.jouer("repos");
      suivre(p.pantin.objet, { recul: 9.5, hauteur: 5.5, hauteurLibre: 11, marge: 1.8, angle: 0, garderLieu: false, suivi: 3.5 });
      faceCamera(p.pantin, true);
      p.pantin.geste("saluer", 1.8).catch(() => {
      });
      await attendre(1.9);
      const posesPN = [];
      const listePN = cadeauxPlaces("pere-noel");
      for (let idxC = 0; idxC < listePN.length; idxC++) {
        const [x, z, a, d0, s, h, k] = listePN[idxC];
        const o = O.cadeauSeul(0, 0, s, k, 0, h, false);
        o.scale.setScalar(0.76);
        scene.add(o);
        objets.push(o);
        tenir({ m: p.pantin }, o, 0.42 - s * 0.15, 0.36);
        const obSap = S && C.obstacles.find((ob2) => ob2.p && !ob2.sceneDuJour && Math.hypot(ob2.p.x - S[0], ob2.p.z - S[1]) < 0.25);
        const ux = S ? x - S[0] : Math.sin(a), uz = S ? z - S[1] : Math.cos(a), ul = Math.hypot(ux, uz) || 1;
        const dCible = Math.max(ul + s * 0.78 + 0.55, (obSap ? obSap.r : O.rayonSapin()) + 0.58);
        const pose = new T.Vector3((S ? S[0] : x) + ux / ul * dCible, 0, (S ? S[1] : z) + uz / ul * dCible);
        ecarter(pose.x, pose.z, 0.95);
        const ok = await marcherPereNoel(p.pantin, pose, 1.15, () => false, { eviterTuiles: true, ignorerMii: true });
        if (!ok && !detruit) await marcher(p.pantin, pose, { vitesse: 1.15 });
        if (detruit) {
          o.userData.lache = true;
          o.removeFromParent();
          break;
        }
        tourner(p.pantin, new T.Vector3(x, 0, z));
        p.pantin.bras = null;
        p.pantin.jouer("deposer", { fondu: 0.2 });
        await attendre(0.32);
        await deposer(o, x, z, a * 2.1, (O.neige?.(x, z)?.[0] || 0) * 0.8);
        const ob = solide(x, z, s * 0.78);
        posesPN.push({ o, ob });
        O.son?.("poser");
        await attendre(0.4);
        if (idxC === 0) {
          faceCamera(p.pantin);
          await attendre(0.4);
          libererCamera();
        }
      }
      if (posesPN.length) cadeauxPoses.set("pere-noel", posesPN);
      offrirManteauxNoel();
      faceCamera(p.pantin);
      p.pantin.geste("content", 1.5).catch(() => {
      });
      await attendre(1.6);
      promener(p);
    };
    const CHIFFRES_POL = {
      "0": [[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]],
      "1": [[0.5, 0], [0.5, 1], [0.2, 0.78]],
      "2": [[0, 1], [1, 1], [1, 0.5], [0, 0.5], [0, 0], [1, 0]],
      "3": [[0, 1], [1, 1], [1, 0.5], [0.25, 0.5], [1, 0.5], [1, 0], [0, 0]],
      "4": [[0, 1], [0, 0.5], [1, 0.5], [1, 1], [1, 0]],
      "5": [[1, 1], [0, 1], [0, 0.5], [1, 0.5], [1, 0], [0, 0]],
      "6": [[1, 1], [0, 1], [0, 0], [1, 0], [1, 0.5], [0, 0.5]],
      "7": [[0, 1], [1, 1], [0.3, 0]],
      "8": [[0, 0], [0, 1], [1, 1], [1, 0], [0, 0], [0, 0.5], [1, 0.5]],
      "9": [[1, 0.5], [0, 0.5], [0, 1], [1, 1], [1, 0], [0, 0]]
    };
    const chiffresDeAnnee = (d = E?.maintenant?.() || /* @__PURE__ */ new Date()) => {
      const an = String(d.getFullYear() + (d.getMonth() === 11 ? 1 : 0));
      return [...an].map((c) => CHIFFRES_POL[c] || CHIFFRES_POL["0"]);
    };
    let feuxEnCours = null, audioFete = null, eclatsEnCours = null;
    const feux = (minuit) => {
      if (feuxEnCours) {
        if (minuit) feuxEnCours.gerbe();
        return;
      }
      const SLOTS = 12, N = 220, TOTAL = SLOTS * N;
      const pos = new Float32Array(TOTAL * 3), dirs = new Float32Array(TOTAL * 3), slot = new Float32Array(TOTAL), meta = new Float32Array(TOTAL * 4);
      let gH = 2027;
      const rnd = () => {
        gH = gH * 1664525 + 1013904223 >>> 0;
        return gH / 4294967296;
      };
      const FUSEE = 8;
      for (let s = 0; s < SLOTS; s++) {
        const type = s % 6;
        for (let i = 0; i < N; i++) {
          const k2 = s * N + i;
          if (i < FUSEE) {
            dirs.set([(rnd() - 0.5) * 0.08, i / FUSEE, (rnd() - 0.5) * 0.08], k2 * 3);
            slot[k2] = s + 0.5;
            meta.set([1 - i / FUSEE, 0, 0, i / FUSEE], k2 * 4);
            continue;
          }
          const j = i - FUSEE, M2 = N - FUSEE, u2 = j / M2;
          let x = 0, y = 0, z = 0, vit = 1, grav = 0.42, crep = 0, phase = rnd();
          if (type === 0) {
            const phi = Math.acos(1 - 2 * ((j + 0.5) / M2)), th = j * 2.399963;
            const r = u2 < 0.25 ? 0.45 + rnd() * 0.2 : 0.85 + rnd() * 0.22;
            x = Math.sin(phi) * Math.cos(th) * r;
            y = Math.cos(phi) * r;
            z = Math.sin(phi) * Math.sin(th) * r;
            vit = 1.05;
            grav = 0.34;
          } else if (type === 1) {
            const branches = 24, b = j % branches, t = Math.floor(j / branches) / Math.ceil(M2 / branches);
            const phi = Math.acos(1 - 2 * ((b + 0.5) / branches)), th = b * 2.399963;
            const r = 0.25 + t * 0.92;
            x = Math.sin(phi) * Math.cos(th) * r;
            y = Math.cos(phi) * r + 0.15;
            z = Math.sin(phi) * Math.sin(th) * r;
            vit = 0.95 + t * 0.25;
            grav = 0.82;
            phase = t;
          } else if (type === 2) {
            const palmes = 7, b = j % palmes, t = Math.floor(j / palmes) / Math.ceil(M2 / palmes);
            const az = b / palmes * Math.PI * 2 + 0.3, el = 0.32 + b % 2 * 0.28;
            const r = 0.2 + t * 1.15;
            x = Math.cos(az) * Math.cos(el) * r + (rnd() - 0.5) * 0.06;
            y = Math.sin(el) * r + 0.2 + (rnd() - 0.5) * 0.06;
            z = Math.sin(az) * Math.cos(el) * r + (rnd() - 0.5) * 0.06;
            vit = 1.15;
            grav = 0.68;
            phase = t;
          } else if (type === 3) {
            if (u2 < 0.65) {
              const a = u2 / 0.65 * Math.PI * 2, tilt = 0.48;
              const rx = Math.cos(a), rz = Math.sin(a);
              x = rx;
              y = rz * Math.sin(tilt);
              z = rz * Math.cos(tilt);
              vit = 1.1;
              grav = 0.26;
              phase = 1;
            } else {
              const phi = Math.acos(1 - 2 * rnd()), th = rnd() * Math.PI * 2, r = 0.42 + rnd() * 0.15;
              x = Math.sin(phi) * Math.cos(th) * r;
              y = Math.cos(phi) * r;
              z = Math.sin(phi) * Math.sin(th) * r;
              vit = 0.8;
              grav = 0.28;
              phase = 0;
            }
          } else if (type === 4) {
            const phi = Math.acos(1 - 2 * ((j + 0.5) / M2)), th = j * 2.399963;
            const r = 0.7 + rnd() * 0.4;
            x = Math.sin(phi) * Math.cos(th) * r;
            y = Math.cos(phi) * r;
            z = Math.sin(phi) * Math.sin(th) * r;
            vit = 1.15;
            grav = 0.45;
            crep = 1;
          } else {
            const nC = 6, b = j % nC, sub = Math.floor(j / nC), subN = Math.ceil(M2 / nC);
            const az = b / nC * Math.PI * 2, el = b % 2 ? 0.38 : -0.18;
            const bx = Math.cos(az) * Math.cos(el) * 0.65, by = Math.sin(el) * 0.65 + 0.15, bz = Math.sin(az) * Math.cos(el) * 0.65;
            const sa = sub / subN * Math.PI * 2, sp = Math.acos(1 - 2 * (sub * 7 % subN + 0.5) / subN);
            const sr = 0.22 + sub % 3 * 0.12;
            x = bx + Math.sin(sp) * Math.cos(sa) * sr;
            y = by + Math.cos(sp) * sr;
            z = bz + Math.sin(sp) * Math.sin(sa) * sr;
            vit = 1.05;
            grav = 0.48;
            crep = 0.5;
            phase = sub / subN;
          }
          dirs.set([x, y, z], k2 * 3);
          slot[k2] = s;
          meta.set([vit, grav, crep, phase], k2 * 4);
        }
      }
      const geo = O.garder(new T.BufferGeometry());
      geo.setAttribute("position", new T.BufferAttribute(pos, 3));
      geo.setAttribute("dir", new T.BufferAttribute(dirs, 3));
      geo.setAttribute("slot", new T.BufferAttribute(slot, 1));
      geo.setAttribute("meta", new T.BufferAttribute(meta, 4));
      const u = {
        temps: { value: 0 },
        haut: { value: 800 },
        jour: { value: 0 },
        debut: { value: new Array(SLOTS).fill(-99) },
        monteeD: { value: new Array(SLOTS).fill(1) },
        centre: { value: Array.from({ length: SLOTS }, () => new T.Vector3()) },
        depart: { value: Array.from({ length: SLOTS }, () => new T.Vector3()) },
        teinte: { value: Array.from({ length: SLOTS }, () => new T.Color()) },
        teinte2: { value: Array.from({ length: SLOTS }, () => new T.Color()) },
        taille: { value: new Array(SLOTS).fill(1) }
      };
      const mat = O.garder(new T.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        vertexShader: `attribute vec3 dir; attribute float slot; attribute vec4 meta;
          uniform float temps, haut, debut[${SLOTS}], monteeD[${SLOTS}], taille[${SLOTS}];
          uniform vec3 centre[${SLOTS}], depart[${SLOTS}], teinte[${SLOTS}], teinte2[${SLOTS}];
          varying vec3 vC; varying float vA;
          void main() {
            int s = int(slot);
            float dm = max(.4, monteeD[s]);
            float age = temps - debut[s], t = age - dm;
            vec3 c = centre[s], d0 = depart[s], p;
            float sz = .22;
            if (fract(slot) > .1) {
              float m = clamp((age - dir.y * .14) / dm, 0., 1.);
              float k = 1. - (1. - m) * (1. - m);
              p = mix(d0, c, k) + vec3(dir.x, 0., dir.z) * (1. - m) * 1.4;
              vA = (age > 0. && t < .05) ? meta.x * .95 : 0.;
              vC = mix(vec3(1., .75, .35), vec3(1., .97, .85), meta.x);
              sz = .14 + .18 * meta.x;
            } else {
              float tt = max(t, 0.);
              float expK = 1. - exp(-tt * 3.8);
              float chute = meta.y * tt * tt * 1.15;
              p = c + dir * (taille[s] * meta.x * expK * 3.1) - vec3(0., chute, 0.);
              float vie = 2.0 + meta.y * 1.6;
              float fade = 1. - smoothstep(vie * .45, vie, tt);
              float scint = meta.z > .1 ? (.45 + .55 * step(.55, fract(sin(tt * 28. + meta.w * 91.7 + dir.x * 37.) * 43758.5))) : (.82 + .18 * sin(tt * 22. + meta.w * 40.));
              float flashCrep = meta.z > .6 ? smoothstep(vie * .45, vie * .62, tt) * (1. - smoothstep(vie * .78, vie, tt)) : 0.;
              vA = t < 0. ? 0. : clamp(fade * scint + flashCrep * scint * .9, 0., 1.);
              vec3 baseC = mix(teinte[s], teinte2[s], clamp(meta.w * .65 + tt / vie * .6, 0., 1.));
              vC = mix(baseC, vec3(1., .98, .92), exp(-tt * 6.5) + flashCrep * .55);
              sz = (.16 + .16 * (1. - tt / vie)) * (1. + flashCrep * .45);
            }
            vec4 mv = modelViewMatrix * vec4(p, 1.);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = min(46., haut * sz * 1.35 / max(1., -mv.z));
          }`,
        fragmentShader: "uniform float jour; varying vec3 vC; varying float vA; void main() { float d = length(gl_PointCoord - .5); if (d > .5) discard; float a = 1. - smoothstep(.05, .5, d); a = a * a * vA; if (jour > .5) { if (a < .02) discard; gl_FragColor = vec4(vC * .94, min(1., a * 1.85)); } else gl_FragColor = vec4(vC * a * 2.1, 1.); }"
      }));
      const pts = new T.Points(geo, mat);
      pts.frustumCulled = false;
      pts.renderOrder = 7;
      const v2 = new T.Vector2();
      pts.onBeforeRender = (rd) => {
        u.haut.value = rd.getDrawingBufferSize(v2).y;
      };
      scene.add(pts);
      objets.push(pts);
      const PALETTES = [
        [16731226, 16765286],
        [5032447, 15923711],
        [16765516, 16743209],
        [7208850, 13959014],
        [16740569, 8042751],
        [16769162, 16777215],
        [16735802, 16758861],
        [9206527, 7271423]
      ];
      let prochain = 0, k = 0, salveN = 0;
      const vCiel = new T.Vector3();
      const viserCiel = (ndcX, ndcY, zCible) => {
        const cam = C.cam?.();
        if (cam?.isCamera) {
          cam.updateMatrixWorld?.();
          vCiel.set(ndcX, ndcY, 0.5).unproject(cam).sub(cam.position);
          if (vCiel.z < -0.05) {
            const t = (zCible - cam.position.z) / vCiel.z;
            const x = cam.position.x + vCiel.x * t, y = cam.position.y + vCiel.y * t;
            if (Number.isFinite(x) && Number.isFinite(y) && t > 2) {
              return [Math.max(-22, Math.min(22, x)), Math.max(3, Math.min(11.5, y)), zCible];
            }
          }
        }
        return [ndcX * 15, 4.2 + (ndcY + 0.15) * 4.2, zCible];
      };
      const tirer = (x, y, z, taille = 1.1, dureeMontee = 0.8 + Math.random() * 0.35) => {
        const s = k++ % SLOTS, pal = PALETTES[Math.floor(Math.random() * PALETTES.length)];
        const type = s % 6, crep = type === 4 || type === 5;
        (audioFete ||= musiqueFete(false, true)).fusee(dureeMontee, crep);
        u.debut.value[s] = temps;
        u.monteeD.value[s] = dureeMontee;
        u.depart.value[s].set(x + (Math.random() - 0.5) * 3, 0.4, z + (Math.random() - 0.5) * 1.8);
        u.centre.value[s].set(x, y, z);
        u.teinte.value[s].set(pal[0]);
        u.teinte2.value[s].set(pal[1]);
        u.taille.value[s] = taille * (C.nuit?.() ? 1.05 : 0.88);
      };
      const tirerCiel = (echelle = 1.05) => {
        const [x, y, z] = viserCiel(-0.62 + Math.random() * 1.24, 0.08 + Math.random() * 0.4, -9 - Math.random() * 6);
        tirer(x, y, z, echelle * (0.82 + Math.random() * 0.42), 0.7 + Math.random() * 0.4);
      };
      chaque(() => {
        if (!pts.parent) return false;
        u.temps.value = temps;
        audioFete?.maj();
        const j = C.nuit?.() ? 0 : 1;
        if (u.jour.value !== j) {
          u.jour.value = j;
          mat.blending = j ? T.NormalBlending : T.AdditiveBlending;
          mat.needsUpdate = true;
        }
        if (temps > prochain) {
          prochain = temps + (C.nuit?.() ? 1.1 + Math.random() * 1.4 : 2.2 + Math.random() * 2.8);
          tirerCiel(C.nuit?.() ? 1.12 : 0.95);
        }
        return true;
      });
      feuxEnCours = {
        flash: () => {
          let force = 0, indice = 0;
          for (let i = 0; i < SLOTS; i++) {
            const age = temps - u.debut.value[i] - u.monteeD.value[i], f = age >= 0 ? Math.exp(-age * 5.5) : 0;
            if (f > force) {
              force = f;
              indice = i;
            }
          }
          return { c: u.teinte.value[indice], k: force };
        },
        finir: () => {
          pts.removeFromParent();
          feuxEnCours = null;
          audioFete?.finir();
          audioFete = null;
        },
        gerbe: (mode = "salve") => {
          salveN++;
          const n = mode === "bouquet" ? 8 : mode === "paire" ? 2 : 3 + salveN % 3;
          for (let i = 0; i < n; i++) {
            const delai = temps + i * (mode === "bouquet" ? 0.14 : 0.22);
            chaque(() => {
              if (detruit || !pts.parent) return false;
              if (temps < delai) return true;
              const ndcX = mode === "paire" ? (i === 0 ? -0.44 : 0.44) + (Math.random() - 0.5) * 0.16 : -0.64 + i / Math.max(1, n - 1) * 1.28 + (Math.random() - 0.5) * 0.12;
              const ndcY = 0.08 + Math.random() * 0.38, zCible = -9 - Math.random() * 5.5;
              const [x, y, z] = viserCiel(ndcX, ndcY, zCible);
              tirer(x, y, z, mode === "bouquet" ? 1.18 + Math.random() * 0.28 : 0.96 + Math.random() * 0.32, 0.65 + Math.random() * 0.35);
              return false;
            });
          }
        }
      };
      if (minuit) feuxEnCours.gerbe("bouquet");
    };
    const eclatsJour = () => {
      if (eclatsEnCours) return;
      const B = 5, M2 = 28, N = B * M2;
      const pos = new Float32Array(N * 3), dir = new Float32Array(N * 3), sl = new Float32Array(N), col = new Float32Array(N * 3);
      const c = new T.Color(), TEINTES = [16767050, 16772986, 16758832, 16739208, 6080767, 7790732];
      for (let b = 0; b < B; b++) for (let i = 0; i < M2; i++) {
        const k = b * M2 + i, a = i / M2 * Math.PI * 2 + Math.random() * 0.4, el = 0.25 + Math.random() * 1.15, sp = 0.7 + Math.random() * 0.8;
        dir.set([Math.cos(a) * Math.cos(el) * sp, Math.sin(el) * sp + 0.4, Math.sin(a) * Math.cos(el) * sp], k * 3);
        sl[k] = b;
        c.set(TEINTES[i % 3 === 0 ? 0 : i % TEINTES.length]);
        col.set([c.r, c.g, c.b], k * 3);
      }
      const geo = O.garder(new T.BufferGeometry());
      geo.setAttribute("position", new T.BufferAttribute(pos, 3));
      geo.setAttribute("dir", new T.BufferAttribute(dir, 3));
      geo.setAttribute("sl", new T.BufferAttribute(sl, 1));
      geo.setAttribute("color", new T.BufferAttribute(col, 3));
      const u = { temps: { value: 0 }, haut: { value: 800 }, debut: { value: new Array(B).fill(-99) }, centre: { value: Array.from({ length: B }, () => new T.Vector3()) } };
      const mat = O.garder(new T.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        vertexColors: true,
        vertexShader: `attribute vec3 dir; attribute float sl; uniform float temps, haut, debut[${B}]; uniform vec3 centre[${B}]; varying vec3 vC; varying float vA;
          void main() { int b = int(sl); float t = temps - debut[b];
            vec3 p = centre[b] + dir * (1. - exp(-max(0., t) * 4.2)) * 1.65 - vec3(0., 1.15 * max(0., t) * max(0., t), 0.);
            vC = color; vA = t < 0. ? 0. : (1. - smoothstep(.55, 1.55, t));
            vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = min(22., haut * .14 / max(1., -mv.z)); }`,
        fragmentShader: "varying vec3 vC; varying float vA; void main() { float d = length(gl_PointCoord - .5); if (d > .5) discard; float a = (1. - smoothstep(.15, .5, d)) * vA; if (a < .02) discard; gl_FragColor = vec4(vC, a); }"
      }));
      const pts = new T.Points(geo, mat);
      pts.frustumCulled = false;
      pts.renderOrder = 7;
      const v2 = new T.Vector2();
      pts.onBeforeRender = (rd) => {
        u.haut.value = rd.getDrawingBufferSize(v2).y;
      };
      scene.add(pts);
      objets.push(pts);
      let idx = 0, proch = temps + 0.8;
      chaque(() => {
        if (!pts.parent || detruit) return false;
        u.temps.value = temps;
        if (temps >= proch) {
          proch = temps + 1.4 + Math.random() * 2.2;
          const b = idx++ % B, a = Math.random() * Math.PI * 2, r = 4 + Math.random() * 11;
          const x = Math.cos(a) * r, z = Math.sin(a) * r * 0.7;
          u.debut.value[b] = temps;
          u.centre.value[b].set(x, (O.neige?.(x, z)?.[0] || 0) + 1.3 + Math.random() * 1.6, z);
        }
        return true;
      });
      eclatsEnCours = { finir: () => {
        pts.removeFromParent();
        eclatsEnCours = null;
      } };
    };
    const POLICE_STEEMU_DEFAUT = "'Nunito', 'Motiva Sans', 'Noto Sans CJK JP', 'Noto Sans CJK SC', 'Noto Sans CJK KR', 'Source Han Sans', sans-serif";
    const policeSteamU = () => {
      try {
        const v = typeof getComputedStyle === "function" && document?.documentElement ? getComputedStyle(document.documentElement).getPropertyValue("--pcv-police").trim() : "";
        if (v) return v;
      } catch (_) {
      }
      return POLICE_STEEMU_DEFAUT;
    };
    const dessinerTextePanneau = (cv, texte, couleur) => {
      const x = cv.getContext("2d"), pol = policeSteamU();
      x.clearRect?.(0, 0, cv.width, cv.height);
      let px = texte.length > 5 ? 112 : 150;
      x.font = `900 ${px}px ${pol}`;
      const larg = x.measureText?.(texte)?.width || 0;
      if (larg > cv.width * 0.88) {
        px = Math.max(48, Math.floor(px * (cv.width * 0.88) / larg));
        x.font = `900 ${px}px ${pol}`;
      }
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.lineJoin = "round";
      x.lineWidth = Math.round(px * 0.17);
      x.strokeStyle = "rgba(255,255,255,.95)";
      x.strokeText(texte, cv.width / 2, cv.height * 0.52);
      x.fillStyle = couleur;
      x.fillText(texte, cv.width / 2, cv.height * 0.52);
    };
    const panneau = (texte, taille = 1, couleur = "#e23b3b") => {
      const cv = document.createElement("canvas");
      cv.width = 1024;
      cv.height = 256;
      dessinerTextePanneau(cv, texte, couleur);
      const tex = O.garder(new T.CanvasTexture(cv));
      tex.colorSpace = T.SRGBColorSpace;
      try {
        document.fonts?.load?.("900 120px Nunito")?.then?.(() => {
          if (!detruit) {
            dessinerTextePanneau(cv, texte, couleur);
            tex.needsUpdate = true;
          }
        });
      } catch (_) {
      }
      const sp = new T.Sprite(O.garder(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, fog: false })));
      sp.scale.set(8 * taille, 2 * taille, 1);
      sp.renderOrder = 8;
      return sp;
    };
    const CHAPEAU = "pcv-noel-chapeau-fete";
    const chapeauFete = () => {
      const G = window.__pcvGardeRobe;
      if (!G?.prets) return null;
      if (G.prets.has(CHAPEAU)) return G;
      const cone = new T.ConeGeometry(17, 44, 24, 6, true), p = cone.attributes.position, col = [], c = new T.Color();
      const BANDES = [14826299, 16765503, 3112928, 3453802];
      for (let i = 0; i < p.count; i++) {
        c.set(BANDES[Math.floor((p.getY(i) + 22) / 9) % BANDES.length]);
        col.push(c.r, c.g, c.b);
      }
      cone.setAttribute("color", new T.Float32BufferAttribute(col, 3));
      const g = new T.Group(), m = new T.Mesh(cone, new T.MeshStandardMaterial({ vertexColors: true, name: "fete" }));
      m.position.y = 22;
      g.add(m);
      const pompon = new T.Mesh(new T.SphereGeometry(5, 14, 10), new T.MeshStandardMaterial({ color: 16777215, name: "pompon" }));
      pompon.position.y = 46;
      g.add(pompon);
      const article = Object.freeze({
        id: CHAPEAU,
        nom: "Chapeau de f\xEAte",
        categorie: "chapeau",
        fichier: "(fabriqu\xE9)",
        attache: "tete",
        position: [3, 66, -2],
        rotation: [-8, 0, -12],
        echelle: 1,
        teinte: null,
        cache_cheveux: "aucun",
        remplace: null,
        auteur: "SteamU",
        source: "",
        recette: null
      });
      const r = { article, gltf: { scene: g } };
      G.horsCatalogue.set(CHAPEAU, { dossier: "noel", article });
      G.prets.set(CHAPEAU, r);
      G.modeles?.set(CHAPEAU, Promise.resolve(r));
      return G;
    };
    const mirliton = () => {
      const g = new T.Group(), P = [];
      P.push([O.garder(new T.CylinderGeometry(0.025, 0.025, 0.34, 10).rotateZ(Math.PI / 2)), 16765503, O.M4(0.17, 0, 0)], [O.garder(new T.ConeGeometry(0.06, 0.1, 12).rotateZ(-Math.PI / 2)), 14826299, O.M4(0.38, 0, 0)]);
      g.add(O.maillage(P, O.phong({ shininess: 60 })));
      scene.add(g);
      objets.push(g);
      return g;
    };
    const chiffreFete = (texte) => {
      const g = new T.Group(), sp = panneau(texte, 1, "#f2b705");
      sp.scale.set(8, 2, 1);
      sp.renderOrder = 100;
      g.add(sp);
      g.scale.setScalar(0);
      scene.add(g);
      objets.push(g);
      return g;
    };
    const confettis = (centre) => {
      const N = 144, geo = O.garder(new T.PlaneGeometry(0.09, 0.16)), mat = O.garder(new T.MeshBasicMaterial({ side: T.DoubleSide }));
      const pluie = O.garder(new T.InstancedMesh(geo, mat, N)), pose = new T.Object3D(), couleurs = [16765503, 15227504, 5618156, 6672282];
      const bouts = Array.from({ length: N }, (_, i) => {
        const a = i * 2.39996, r = 0.5 + Math.random() * 6;
        pluie.setColorAt(i, new T.Color(couleurs[i % couleurs.length]));
        return { x: centre.x + Math.sin(a) * r, z: centre.z + Math.cos(a) * r, phase: Math.random() * 6.28, h: 2 + Math.random() * 2 };
      });
      let t = 0;
      const image = () => {
        bouts.forEach((b, i) => {
          const k = Math.min(1, t / (4 + b.h)), sol = O.neige?.(b.x, b.z)?.[0] || 0;
          pose.position.set(b.x + Math.sin(t * 3 + b.phase) * 0.18 * (1 - k), sol + 0.025 + (1 - k) * (b.h + Math.sin(k * Math.PI) * 2), b.z);
          pose.rotation.set(-Math.PI / 2 + (1 - k) * t * 3, 0, b.phase + (1 - k) * t);
          pose.scale.setScalar(Math.min(1, t * 5) * Math.min(1, Math.max(0, (25 - t) / 3)));
          if (i >= 96) pose.scale.y *= 7;
          pose.updateMatrix();
          pluie.setMatrixAt(i, pose.matrix);
        });
        pluie.instanceMatrix.needsUpdate = true;
      };
      image();
      scene.add(pluie);
      objets.push(pluie);
      chaque(() => {
        if (detruit || !pluie.parent) return false;
        t += O.dt();
        image();
        if (t >= 25) {
          pluie.removeFromParent();
          return false;
        }
        return true;
      });
      return pluie;
    };
    const MUSIQUE_REVEILLON = "@steamu/profil.ogg";
    const musiqueFete = (rebours, effetsSeuls = false) => {
      const lire2 = (k, def) => {
        try {
          return JSON.parse(localStorage.getItem(k)) ?? def;
        } catch (_) {
          return def;
        }
      };
      const volume = () => lire2("pcv-musique", true) && lire2("pcv-musique-disque", "theme") !== "aucune" && !window.__pcvModes?.coupe("musique") ? Math.max(0, Math.min(1, lire2("pcv-volume-musique", 0.3))) : 0;
      const volEffets = () => Math.max(0, Math.min(1, +lire2("pcv-bruitages", 1) || 0));
      const AC = window.AudioContext || window.webkitAudioContext;
      let ac, gain, effets, bruitRose, bruitBlanc, lect = null, lectPret = false, fete2 = !rebours, ferme = false, fondu = 1, tBattement = 0;
      const voix = /* @__PURE__ */ new Set(), TEMPO = 0.48;
      const chargerPiste = () => {
        if (effetsSeuls || lectPret || ferme || volume() <= 0 || typeof Audio === "undefined" || typeof window.__pcvRessource !== "function") return;
        lectPret = true;
        Promise.resolve(window.__pcvRessource(MUSIQUE_REVEILLON, "audio/ogg")).then((url) => {
          if (!url || ferme) return;
          lect = new Audio(url);
          lect.loop = true;
          lect.volume = 0;
          if (fete2) lect.play().catch(() => {
          });
        }).catch(() => {
        });
      };
      const creerBruits = () => {
        const sr = ac.sampleRate, len = Math.floor(sr * 1.4);
        bruitBlanc = ac.createBuffer(1, len, sr);
        const wb = bruitBlanc.getChannelData(0);
        for (let i = 0; i < len; i++) wb[i] = Math.random() * 2 - 1;
        bruitRose = ac.createBuffer(1, len, sr);
        const pb = bruitRose.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
        for (let i = 0; i < len; i++) {
          const w = wb[i];
          b0 = 0.99765 * b0 + w * 0.099046;
          b1 = 0.963 * b1 + w * 0.2965164;
          b2 = 0.57 * b2 + w * 1.0526913;
          b3 = w * 0.1848;
          pb[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + b3) * 0.22));
        }
      };
      const attacher = (src, fin, ...noeuds) => {
        voix.add(src);
        src.onended = () => {
          voix.delete(src);
          try {
            src.disconnect();
          } catch (_) {
          }
          for (const n of noeuds) try {
            n.disconnect();
          } catch (_) {
          }
        };
        src.start(fin[0]);
        src.stop(fin[1]);
      };
      const maj = () => {
        if (ferme) return;
        const vm = volume(), ve = volEffets();
        if (!ac && AC && (vm > 0 || ve > 0)) {
          try {
            ac = new AC();
            gain = ac.createGain();
            gain.gain.value = 0;
            gain.connect(ac.destination);
            effets = ac.createGain();
            effets.connect(ac.destination);
            creerBruits();
            ac.resume().catch(() => {
            });
            if (!effetsSeuls && vm > 0) window.__pcvThemes?.attenuerFete?.(true);
          } catch (_) {
            return;
          }
        }
        chargerPiste();
        if (lect) {
          const cible = fete2 ? vm * fondu : 0;
          lect.volume = Math.max(0, Math.min(1, cible));
          if (fete2 && lect.paused && cible > 1e-3) lect.play().catch(() => {
          });
        }
        if (!ac) return;
        effets.gain.setTargetAtTime(ve, ac.currentTime, 0.02);
        gain.gain.setTargetAtTime(vm * 0.22 * fondu, ac.currentTime, 0.03);
        tBattement = ac.currentTime;
      };
      const fusee = (dureeMontee = 0.95, crepitant = true) => {
        maj();
        if (!ac || ferme || volEffets() <= 0) return;
        const t = ac.currentTime, tBoom = t + dureeMontee;
        {
          const osc = ac.createOscillator(), env = ac.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(115, t);
          osc.frequency.exponentialRampToValueAtTime(38, t + 0.12);
          env.gain.setValueAtTime(0.22, t);
          env.gain.exponentialRampToValueAtTime(1e-3, t + 0.14);
          osc.connect(env);
          env.connect(effets);
          attacher(osc, [t, t + 0.15], env);
        }
        {
          const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), env = ac.createGain();
          src.buffer = bruitBlanc;
          src.loop = true;
          bp.type = "bandpass";
          bp.frequency.setValueAtTime(950 + Math.random() * 250, t);
          bp.frequency.exponentialRampToValueAtTime(2400 + Math.random() * 500, tBoom);
          if (bp.Q) bp.Q.value = 9;
          env.gain.setValueAtTime(1e-3, t);
          env.gain.linearRampToValueAtTime(0.11, t + 0.12);
          env.gain.exponentialRampToValueAtTime(1e-3, tBoom + 0.04);
          src.connect(bp);
          bp.connect(env);
          env.connect(effets);
          attacher(src, [t, tBoom + 0.05], bp, env);
        }
        {
          const osc = ac.createOscillator(), env = ac.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(125, tBoom);
          osc.frequency.exponentialRampToValueAtTime(26, tBoom + 0.32);
          env.gain.setValueAtTime(0.55, tBoom);
          env.gain.exponentialRampToValueAtTime(1e-3, tBoom + 0.38);
          osc.connect(env);
          env.connect(effets);
          attacher(osc, [tBoom, tBoom + 0.4], env);
        }
        {
          const src = ac.createBufferSource(), lp = ac.createBiquadFilter(), env = ac.createGain();
          src.buffer = bruitRose;
          src.loop = true;
          lp.type = "lowpass";
          lp.frequency.setValueAtTime(900, tBoom);
          lp.frequency.exponentialRampToValueAtTime(140, tBoom + 0.85);
          env.gain.setValueAtTime(0.75, tBoom);
          env.gain.exponentialRampToValueAtTime(1e-3, tBoom + 0.92);
          src.connect(lp);
          lp.connect(env);
          env.connect(effets);
          attacher(src, [tBoom, tBoom + 0.95], lp, env);
        }
        const nbPop = crepitant ? 12 : 5;
        for (let i = 0; i < nbPop; i++) {
          const dt = 0.12 + i * (0.06 + Math.random() * 0.05), d = 0.028 + Math.random() * 0.025;
          const src = ac.createBufferSource(), hp = ac.createBiquadFilter(), env = ac.createGain();
          src.buffer = bruitBlanc;
          hp.type = "bandpass";
          hp.frequency.setValueAtTime(2600 + Math.random() * 3400, tBoom + dt);
          if (hp.Q) hp.Q.value = 3.5;
          const amp = (0.12 + Math.random() * 0.14) * (1 - i / (nbPop + 2));
          env.gain.setValueAtTime(amp, tBoom + dt);
          env.gain.exponentialRampToValueAtTime(1e-3, tBoom + dt + d);
          src.connect(hp);
          hp.connect(env);
          env.connect(effets);
          attacher(src, [tBoom + dt, tBoom + dt + d + 0.01], hp, env);
        }
      };
      const chiffre = (n) => {
        maj();
        if (!ac || ferme || volEffets() <= 0) return;
        const t = ac.currentTime;
        const osc = ac.createOscillator(), env = ac.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(n === 1 ? 880 : 587.3, t);
        env.gain.setValueAtTime(0.18, t);
        env.gain.exponentialRampToValueAtTime(1e-3, t + 0.38);
        osc.connect(env);
        env.connect(effets);
        attacher(osc, [t, t + 0.4], env);
      };
      return {
        maj,
        fusee,
        battement: () => tBattement / TEMPO,
        chiffre,
        fondu: (k) => {
          fondu = 1 - k;
          if (lect) lect.volume = Math.max(0, Math.min(1, volume() * fondu));
          if (ac) window.__pcvThemes?.attenuerFete?.(1 - k);
        },
        minuit: () => {
          fete2 = true;
          maj();
          if (lect && volume() > 0) {
            lect.currentTime = 0;
            lect.volume = volume();
            lect.play().catch(() => {
            });
          }
          if (ac && volEffets() > 0) {
            const t = ac.currentTime;
            for (const f of [261.6, 329.6, 392, 523.25]) {
              const osc = ac.createOscillator(), env = ac.createGain();
              osc.type = "triangle";
              osc.frequency.setValueAtTime(f, t);
              env.gain.setValueAtTime(0.14, t);
              env.gain.exponentialRampToValueAtTime(1e-3, t + 1.4);
              osc.connect(env);
              env.connect(effets);
              attacher(osc, [t, t + 1.45], env);
            }
          }
        },
        finir: () => {
          if (ferme) return;
          ferme = true;
          if (lect) {
            try {
              lect.pause();
              lect.src = "";
            } catch (_) {
            }
            lect = null;
          }
          voix.forEach((o) => {
            try {
              o.stop();
            } catch (_) {
            }
          });
          voix.clear();
          if (ac) {
            gain.disconnect();
            effets.disconnect();
            ac.close().catch(() => {
            });
            if (!effetsSeuls) window.__pcvThemes?.attenuerFete?.(false);
          }
        }
      };
    };
    const nettoyagesFete = /* @__PURE__ */ new Set(), SPECTATEURS_FETE = 12;
    const fete = async (rebours) => {
      const S = O.sapin(), G = chapeauFete(), coiffes = [], invites = [], accessoires = [];
      const centre = S ? new T.Vector3(S[0], 0, S[1] + O.rayonSapin() + 2.4) : new T.Vector3(0, 0, 3);
      const place = (i, n) => {
        const a = (i / Math.max(1, n - 1) - 0.5) * 2.2;
        const r = Math.max(3.1, n * 0.42);
        return [centre.x + Math.sin(a) * r, centre.z + Math.cos(a) * r];
      };
      for (let i = 0; i < Math.min(SPECTATEURS_FETE, C.foule().length); i++) {
        const f = preter((l) => l.slice().sort((a, b) => a.m.objet.position.distanceTo(centre) - b.m.objet.position.distanceTo(centre))[0]);
        if (!f) break;
        invites.push(f);
      }
      if (!invites.length) return;
      audioFete?.finir();
      const musique = audioFete = musiqueFete(rebours);
      const lumieres = scene.children.filter((o) => o.isLight), intensites = lumieres.map((o) => o.intensity);
      const rd = C.rendu?.(), fond = rd?.getClearColor(new T.Color()).clone(), brume = scene.fog?.color.clone(), bleu = new T.Color(132631), lune = new T.Color(7838426), mats = /* @__PURE__ */ new Map(), emissifs = /* @__PURE__ */ new Map(), specs = /* @__PURE__ */ new Map();
      const duSapin = /* @__PURE__ */ new Set();
      O.sapinObjet?.()?.traverse((o) => [].concat(o.material || []).forEach((m) => duSapin.add(m)));
      const duEtoile = /* @__PURE__ */ new Set();
      O.etoileObjet?.()?.traverse?.((o) => [].concat(o.material || []).forEach((m) => duEtoile.add(m)));
      const couleursLum = lumieres.map((o) => [o.color.clone(), o.groundColor?.clone()]);
      if (rebours) scene.traverse((o) => {
        if (!o.isMesh || o.isSprite) return;
        for (const m of [].concat(o.material || [])) {
          if (m.name === "pcv-lanterne" || m.blending === T.AdditiveBlending || duEtoile.has(m) || m.isShaderMaterial) continue;
          if (m.emissive?.getHex() && m.emissive.r + m.emissive.g + m.emissive.b > 1.35) continue;
          if (m.color && !mats.has(m)) mats.set(m, m.color.clone());
          if (m.emissive?.getHex() && !emissifs.has(m)) emissifs.set(m, m.emissive.clone());
          if (m.specular?.getHex() && !specs.has(m)) specs.set(m, m.specular.clone());
        }
      });
      let nuitPrecedente = -1;
      const nuit = (k) => {
        if (!rebours) return;
        const flash = feuxEnCours?.flash();
        if (fond) {
          const c = fond.clone().lerp(bleu, k);
          if (flash) c.lerp(flash.c, flash.k * k * 0.18);
          rd.setClearColor(c, 1);
        }
        if (brume) {
          scene.fog.color.copy(brume).lerp(bleu, k);
          if (flash) scene.fog.color.lerp(flash.c, flash.k * k * 0.12);
        }
        if (k === nuitPrecedente) return;
        nuitPrecedente = k;
        C.nuitFete?.(k);
        mats.forEach((c, m) => m.color.copy(c).multiplyScalar(1 - (duSapin.has(m) ? 0.35 : 0.8) * k));
        emissifs.forEach((c, m) => m.emissive.copy(c).multiplyScalar(1 - (duSapin.has(m) ? 0.35 : 0.88) * k));
        specs.forEach((c, m) => m.specular.copy(c).multiplyScalar(1 - 0.78 * k));
        lumieres.forEach((o, i) => {
          o.intensity = intensites[i] * (1 - 0.9 * k);
          o.color.copy(couleursLum[i][0]).lerp(lune, k);
          if (o.groundColor) o.groundColor.copy(couleursLum[i][1]).lerp(bleu, k);
        });
      };
      const faisceaux = O.garder(new T.InstancedMesh(
        O.garder(new T.ConeGeometry(1.2, 8, 12, 1, true)),
        O.garder(new T.MeshBasicMaterial({ transparent: true, opacity: 0.09, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })),
        6
      ));
      const poseFaisceau = new T.Object3D(), couleursFete = [16765503, 15227504, 5618156, 6672282];
      for (let i = 0; i < 6; i++) faisceaux.setColorAt(i, new T.Color(couleursFete[i % couleursFete.length]));
      const peindreFaisceaux = (t) => {
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          poseFaisceau.position.set(Math.sin(a) * 8, 3.5, Math.cos(a) * 5);
          poseFaisceau.rotation.set(Math.sin(t * 0.7 + a) * 0.5, a, Math.cos(t * 0.5 + a) * 0.45);
          poseFaisceau.updateMatrix();
          faisceaux.setMatrixAt(i, poseFaisceau.matrix);
        }
        faisceaux.instanceMatrix.needsUpdate = true;
      };
      peindreFaisceaux(0);
      scene.add(faisceaux);
      objets.push(faisceaux);
      accessoires.push(faisceaux);
      let ambiance = true, age = 0, retour = 0, debutRebours = null;
      let retourCamera = 0, interfaceFete = 0;
      chaque(() => {
        if (!ambiance) return false;
        age += O.dt();
        if (rebours && debutRebours !== null) immersion(lisse(Math.min(1, (age - debutRebours) / 5)) * (1 - lisse(Math.min(1, retourCamera))), interfaceFete, retourCamera < 1, 4.6, 1.45);
        peindreFaisceaux(age);
        nuit(lisse(Math.min(1, age / 2.8)) * (1 - retour));
        const eclat = 1.3 + 0.7 * Math.max(0, Math.sin(musique.battement() * Math.PI * 2));
        O.eclat(eclat);
        if (rebours && O.etoileObjet?.()) O.etoileObjet().userData.flash = eclat;
        musique.maj();
        return true;
      });
      const nettoyer = () => {
        if (!ambiance) return;
        if (rebours) immersion(null);
        ambiance = false;
        nuit(0);
        C.nuitFete?.(false);
        musique.finir();
        if (audioFete === musique) audioFete = null;
        if (rebours) feuxEnCours?.finir();
        O.eclat(1);
        if (rebours && O.etoileObjet?.()) O.etoileObjet().userData.flash = 1;
        lumieres.forEach((o, i) => o.intensity = intensites[i]);
        for (const o of accessoires) o.removeFromParent();
        for (const f of coiffes) if (f.v) {
          try {
            C.vetirFoule?.(f, G.porte(f.v).filter((id) => id !== CHAPEAU));
          } catch (e) {
            console.warn("no\xEBl : chapeau non retir\xE9", e);
          }
        }
        invites.forEach(rendre);
        nettoyagesFete.delete(nettoyer);
      };
      nettoyagesFete.add(nettoyer);
      try {
        const d0 = E?.maintenant?.() || /* @__PURE__ */ new Date(), d0Ms = d0.getTime(), tDepart = temps;
        const enDirect = rebours && d0.getMonth() === 11 && d0.getDate() === 31 && d0.getHours() === 23 && d0.getMinutes() === 59;
        const minuitTs = enDirect ? new Date(d0.getFullYear(), 11, 31, 24, 0, 0, 0).getTime() : 0;
        const restantInit = rebours ? enDirect ? Math.max(0, (minuitTs - d0Ms) / 1e3) : 60 : 0;
        const restantSecondes = () => {
          if (!rebours) return 0;
          const dNow = E?.maintenant?.() || /* @__PURE__ */ new Date();
          if (enDirect && Math.abs(dNow.getTime() - d0Ms) > 50) return Math.max(0, (minuitTs - dNow.getTime()) / 1e3);
          return Math.max(0, restantInit - (temps - tDepart));
        };
        let rassemblementFini = false;
        const rassemblement = Promise.all(invites.map(async (f, i) => {
          const [x, z] = place(i, invites.length);
          await marcherPereNoel(f.m, new T.Vector3(x, 0, z), 1.15, () => rassemblementFini);
          if (detruit) return;
          tourner(f.m, new T.Vector3(centre.x, 0, centre.z - 12));
          f.m.jouer("repos", { fondu: 0.2 });
          if (G && f.v && !G.porte(f.v).some((id) => (G.prets.get(id)?.article || G.horsCatalogue.get(id)?.article)?.categorie === "chapeau")) {
            coiffes.push(f);
            C.vetirFoule?.(f, [...G.porte(f.v), CHAPEAU]);
          }
          if (i % 2 === 0) {
            const o = mirliton();
            accessoires.push(o);
            tenir(f, o, 0.55, 0.16);
          }
        }));
        const haut = centre.clone().setY(5);
        const cadrerPanneau = (o, y) => {
          const cam = C.cam?.();
          if (!cam?.isCamera) {
            o.position.copy(haut);
            return;
          }
          cam.updateMatrixWorld();
          o.position.set(0, y, 0.5).unproject(cam);
          o.quaternion.copy(cam.quaternion);
          const distance = o.position.distanceTo(cam.position), h = 2 * distance * Math.tan(cam.fov * Math.PI / 360);
          o.userData.tailleCadre = h * 0.15;
        };
        if (rebours) {
          debutRebours = age;
          if (restantSecondes() > 5.05) {
            const cvMin = document.createElement("canvas");
            cvMin.width = 512;
            cvMin.height = 192;
            const texMin = O.garder(new T.CanvasTexture(cvMin));
            texMin.colorSpace = T.SRGBColorSpace;
            const spMin = new T.Sprite(O.garder(new T.SpriteMaterial({ map: texMin, transparent: true, depthWrite: false, depthTest: false, fog: false })));
            spMin.renderOrder = 100;
            scene.add(spMin);
            objets.push(spMin);
            accessoires.push(spMin);
            let secAff = -1, tSec = 0;
            await new Promise((ok) => chaque(() => {
              if (detruit) {
                ok();
                return false;
              }
              const rest = restantSecondes();
              if (!rassemblementFini && temps - tDepart >= 4.5) {
                rassemblementFini = true;
                invites.forEach((f) => f.m.interrompre?.());
              }
              interfaceFete = lisse(Math.min(1, (age - debutRebours) / 2.5));
              if (rest <= 5) {
                ok();
                return false;
              }
              const sec = Math.max(6, Math.ceil(rest));
              if (sec !== secAff) {
                secAff = sec;
                tSec = 0;
                const txt = sec >= 60 ? "1:00" : `0:${String(sec).padStart(2, "0")}`;
                dessinerTextePanneau(cvMin, txt, "#f6d24a");
                texMin.needsUpdate = true;
              }
              tSec += O.dt();
              cadrerPanneau(spMin, 0.38);
              const tC = spMin.userData.tailleCadre || 2, puls = 1 + 0.06 * Math.exp(-tSec * 8);
              spMin.scale.set(4.6 * tC * 0.55 * puls, 1.72 * tC * 0.55 * puls, 1);
              return true;
            }));
            spMin.removeFromParent();
          }
          rassemblementFini = true;
          invites.forEach((f) => f.m.interrompre?.());
          await rassemblement;
          if (detruit) return;
          for (const n of [5, 4, 3, 2, 1]) {
            if (detruit) return;
            const durN = Math.max(0.2, Math.min(1.02, restantSecondes() - (n - 1)));
            interfaceFete = lisse(Math.min(1, (age - debutRebours) / 2));
            musique.chiffre(n);
            const chiffre = chiffreFete(String(n));
            accessoires.push(chiffre);
            cadrerPanneau(chiffre, 0.36);
            const taille = chiffre.userData.tailleCadre || 2;
            O.son?.("pop");
            invites.forEach((f) => {
              f.m.sauterVers(f.m.objet.position.clone(), { hauteur: 0.18, ensuite: "content" }).catch(() => {
              });
            });
            await animer(durN, (t) => {
              const k = Math.min(1, t / 0.32), sortie = Math.max(0, (t - 0.8) / 0.2);
              cadrerPanneau(chiffre, 0.36);
              interfaceFete = lisse(Math.min(1, (age - debutRebours) / 2));
              chiffre.position.y += taille * 0.25 * (1 - lisse(k));
              chiffre.scale.setScalar(taille * Math.min(1.15, t / 0.12) * (1 - lisse(sortie)));
            });
            chiffre.removeFromParent();
          }
        } else {
          await Promise.race([attendre(4), rassemblement]);
          rassemblementFini = true;
          invites.forEach((f) => f.m.interrompre?.());
          await rassemblement;
        }
        if (detruit) return;
        musique.minuit();
        feux(true);
        const pluie = confettis(centre);
        accessoires.push(pluie);
        const date = E?.maintenant?.() || /* @__PURE__ */ new Date(), annee = chiffreFete(String(date.getFullYear() + (date.getMonth() === 11 ? 1 : 0)));
        accessoires.push(annee);
        cadrerPanneau(annee, -0.05);
        const fin = panneau(Tr2("place.noel.bonne_annee"), 0.8);
        cadrerPanneau(fin, 0.32);
        fin.scale.set(8 * (fin.userData.tailleCadre || 1) * 0.5, fin.userData.tailleCadre || 1, 1);
        fin.renderOrder = 101;
        fin.material.opacity = 0;
        scene.add(fin);
        objets.push(fin);
        accessoires.push(fin);
        invites.forEach((f) => {
          f.m.bras = null;
          f.m.sauterVers(f.m.objet.position.clone(), { hauteur: 0.5, ensuite: "applaudir" }).catch(() => {
          });
        });
        const duree = rebours ? 32 : 22;
        let dernier = -1;
        await animer(duree, (t) => {
          const secondes = t * duree;
          retour = lisse(Math.max(0, (secondes - duree + 3.5) / 3.5));
          retourCamera = Math.max(0, (secondes - duree + 3.5) / 2);
          interfaceFete = 1 - lisse(Math.max(0, (secondes - duree + 2) / 2));
          cadrerPanneau(annee, -0.05);
          cadrerPanneau(fin, 0.32);
          faisceaux.material.opacity = 0.09 * (1 - retour);
          musique.fondu(retour);
          const k = Math.min(1, secondes / 1.8) * Math.min(1, (duree - secondes) / 3.5);
          annee.scale.setScalar(k * (annee.userData.tailleCadre || 1) * 1.1);
          fin.material.opacity = k;
          const pasSalve = rebours ? 2.2 : 2.2, battement = Math.floor(secondes / pasSalve);
          if (battement !== dernier) {
            dernier = battement;
            if (rebours && secondes > duree - 9 && secondes < duree - 4) {
              feuxEnCours?.gerbe("bouquet");
              O.son?.("pop");
            } else {
              feuxEnCours?.gerbe(battement % 3 === 0 ? "paire" : "salve");
              O.son?.("pop");
            }
            invites.forEach((f) => f.m.jouer(secondes < 8 ? "applaudir" : "danser", { fondu: 0.3 }));
          }
        });
      } finally {
        nettoyer();
      }
    };
    const sceneReveillon = () => fete(true);
    lieu("nouvel-an", () => [[-10, -4], [10, -4], [-8, 6], [8, 6]], false, { recul: 19, hauteur: 7.8, hauteurLibre: 13, angle: 0, marge: 1.5 });
    let chiffresNeige = null, anneeTracee = false;
    const cheminsAnnee = () => {
      if (chiffresNeige) return chiffresNeige;
      const chiffres = chiffresDeAnnee();
      const posL = C.lampadaires?.positions;
      let mx = 3.84, mz = 11.16, ux = 0.986, uz = -0.163;
      if (posL?.length >= 2) {
        const a = posL[posL.length - 1], b = posL[0], d = Math.hypot(b.x - a.x, b.z - a.z) || 1;
        mx = (a.x + b.x) / 2;
        mz = (a.z + b.z) / 2;
        ux = (b.x - a.x) / d;
        uz = (b.z - a.z) / d;
      }
      const nx = -uz, nz = ux, pas = 1.65, larg = 1.15, haut = 1.85, s0 = -((chiffres.length - 1) * pas + larg) / 2;
      return chiffresNeige = chiffres.map((ps, d) => ps.map(([x, y]) => {
        const s = s0 + d * pas + x * larg, n = 0.15 - y * haut;
        return [mx + ux * s + nx * n, mz + uz * s + nz * n];
      }));
    };
    const tracerAnnee = async (resultat = false) => {
      if (anneeTracee) return;
      anneeTracee = true;
      for (const ps of cheminsAnnee()) {
        for (let i = 1; i < ps.length; i++) {
          const [a, b] = ps[i - 1], [x, z] = ps[i], n = Math.max(1, Math.ceil(Math.hypot(x - a, z - b) / 0.18));
          for (let j = 0; j <= n; j++) O.traceAnnee?.(a + (x - a) * j / n, b + (z - b) * j / n);
        }
      }
    };
    const sceneNouvelAn = async () => {
      await tracerAnnee(true);
      eclatsJour();
      if (!detruit) await fete(false);
    };
    const Tr2 = (k) => (window.__pcvT || ((c) => c))(k);
    const PATINS = ["pcv-noel-patin-g", "pcv-noel-patin-d"];
    const patins = (f, oui) => {
      const G = window.__pcvGardeRobe;
      if (!G || !f?.v) return;
      const cuir = new T.MeshStandardMaterial({ color: 16052714, name: "patin-cuir" }), lame = new T.MeshStandardMaterial({ color: 13226972, metalness: 0.8, roughness: 0.25, name: "patin-lame" });
      for (const c of ["g", "d"]) O.article("pcv-noel-patin-" + c, () => {
        const sc = new T.Group(), m = (geo, mt, x, y, z) => {
          const o = new T.Mesh(geo, mt);
          o.position.set(x, y, z);
          sc.add(o);
        };
        m(new T.SphereGeometry(1, 20, 12).scale(0.9, 0.55, 1.35), cuir, 0, -0.6, 0.45);
        m(new T.CylinderGeometry(0.82, 0.86, 1.6, 20), cuir, 0, 0.1, 0);
        m(new T.BoxGeometry(0.12, 0.34, 2.7), lame, 0, -1.3, 0.45);
        m(new T.TorusGeometry(0.32, 0.06, 8, 16, Math.PI).rotateY(Math.PI / 2), lame, 0, -1.02, 1.8);
        return { sc, nom: "Patin \xE0 glace", categorie: "accessoire", attache: c === "g" ? "ankle_l" : "ankle_r" };
      });
      const sans = G.porte(f.v).filter((id) => !PATINS.includes(id));
      C.vetirFoule?.(f, oui ? [...sans, ...PATINS] : sans);
    };
    const camDefaut = (() => {
      const c = new T.PerspectiveCamera(35, 1.6, 0.1, 200);
      const oeil = C.oeil?.();
      if (oeil) c.position.copy(oeil);
      else c.position.set(0, 24.87, 26.58);
      c.lookAt(0, 0.6, 0);
      c.updateMatrixWorld(true);
      return c;
    })();
    const dansEcranFixe = (x, z) => {
      vEcran.set(x, O.neige?.(x, z)?.[0] || 0, z).project(camDefaut);
      return Math.abs(vEcran.x) < 0.88 && vEcran.y > -0.8 && vEcran.y < 0.7 && vEcran.z < 1;
    };
    const endroitHors = (cote, r, note, marge = 1.1) => {
      let best = null, bn = Infinity;
      for (let x = cote * 3; Math.abs(x) < 19.5; x += cote * 0.5) for (let z = -12; z <= 13; z += 0.5) {
        if ((x / (C.rx + r + marge)) ** 2 + (z / (C.rz + r + marge)) ** 2 <= 1) continue;
        const bord = Array.from({ length: 8 }, (_, i) => [x + Math.sin(i * 0.785) * r, z + Math.cos(i * 0.785) * r]);
        if (!bord.every(([a, b]) => dansEcranFixe(a, b))) continue;
        const n = note(x, z);
        if (n < bn) {
          bn = n;
          best = [x, z];
        }
      }
      return best;
    };
    const contexte = {
      tempete: (k, raz, vent) => O.tempete?.(k, raz, vent),
      deneiger: (x, z, r, k) => O.deneiger?.(x, z, r, k),
      lisserNeige: (x, z, r) => O.lisserNeige?.(x, z, r),
      relief: O.relief || JSON.parse(JSON.stringify(RELIEF)),
      T,
      scene,
      C,
      O,
      lieu,
      suivre,
      cadrer,
      demarrerCamera,
      libererCamera,
      fonduScene: (on) => C.fonduScene?.(on),
      zoneCamera: (x, z, r) => C.zoneCamera?.(x, z, r),
      debloquerCadeauxNoel: () => O.debloquerCadeauxNoel?.() || [],
      preter,
      rendre,
      leJoueur,
      marcher,
      tourner,
      tenir,
      poser,
      deposer,
      versCap,
      attendre,
      chaque,
      lisse,
      objets,
      dt: () => O.dt(),
      temps: () => temps,
      date: () => E?.maintenant?.() || /* @__PURE__ */ new Date(),
      nuit: () => !!C.nuit?.(),
      aFond: () => !!C.aFond?.(),
      sansMii: () => !!C.sansMii?.(),
      saison: () => E?.saison?.() || "noel",
      lampadaires: C.lampadaires,
      // (11/12, l'auteur) mêmes attaches que la place permanente
      sapin: () => O.sapin(),
      rayonSapin: () => O.rayonSapin(),
      sommet: () => O.sommet(),
      sol: (x, z) => O.neige?.(x, z) ?? [0, 0, 0],
      // (10/12, revue) ce que la place ajoute à la hauteur d'un vrai Mii sur la neige (surNeige de place3d-noel.js) : à retrancher
      // pour poser des pieds à une hauteur donnée ; sans O.decal, l'ancienne règle (neige mince)
      decal: (x, z) => {
        if (O.decal) return O.decal(x, z);
        const [h = 0, e = 0, c = 0] = O.neige?.(x, z) || [];
        return e * Math.max(0, h - 65e-4 - c);
      },
      trace: (x, z, r) => O.trace(x, z, r),
      deblayer: (x, z, r, x2, z2) => O.deblayer?.(x, z, r, x2, z2),
      aLaVue,
      empreinte: (x, z, lg, la, cap, forme = 0) => O.empreinte?.(x, z, lg, la, cap, forme),
      solide: (x, z, r) => solide(x, z, r),
      garder: O.garder,
      lambert: O.lambert,
      phong: O.phong,
      maillage: O.maillage,
      M4: O.M4,
      etincelles: O.etincelles,
      cadeauSeul: O.cadeauSeul,
      reserverCadeau: O.reserverCadeau,
      retirerCadeauxReveillon: () => {
        for (const k of ["cadeau", "cadeau-2", "pere-noel"]) retirerCadeaux(k);
        externes.jouets?.retirer?.();
        O.retirerCadeauxBase?.();
      },
      retirerGuirlandeNoel: () => externes.guirlande?.retirer?.(),
      portailPoint: (x, z, y) => O.portailPoint(x, z, y),
      son: (n) => window.__pcvSon?.(n),
      feux: (minuit) => feux(minuit),
      detruit: () => detruit,
      patins: (f, oui) => patins(f, oui),
      affaires,
      endroitHors,
      reperes,
      repere,
      collision,
      rayonMii
    };
    const externes = {};
    for (const [nom, fab] of REGISTRE) {
      try {
        const r = fab(contexte);
        if (r && (r.jouer || r.poserResultat)) externes[nom] = r;
      } catch (e) {
        console.warn("no\xEBl : sc\xE8ne refus\xE9e", nom, e);
      }
    }
    const externesAnimes = Object.values(externes).filter((r) => r.maj);
    const SCENES = { bonhomme: sceneBonhomme, cadeau: sceneCadeau("cadeau"), "cadeau-2": sceneCadeau("cadeau-2"), etoile: sceneEtoile, "pere-noel": scenePereNoel, "nouvel-an": sceneNouvelAn, reveillon: sceneReveillon };
    const cleJour = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const VU = "pcv-noel-scene-vue";
    const lire = (k) => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    };
    const ecrire = (k, v) => {
      try {
        v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
      } catch (e) {
      }
    };
    for (const [nom, r] of Object.entries(externes)) {
      if (r.jouer && !SCENES[nom]) SCENES[nom] = r.jouer;
      if (r.poserResultat && !RESULTATS[nom]) RESULTATS[nom] = (auj) => r.poserResultat(auj);
    }
    const sceneAutorisee = (nom) => (E?.saison?.(E?.maintenant?.() || /* @__PURE__ */ new Date()) || "noel") === "noel";
    const sceneBloquee = (nom) => externes[nom]?.bloquee?.() === true;
    const objetsHiver = /* @__PURE__ */ new Set(["bonhomme", "igloo", "patinoire", "tempete"]);
    const decorReveillonActif = (d = E?.maintenant?.() || /* @__PURE__ */ new Date()) => {
      const m = d.getMonth() + 1, j = d.getDate();
      return m === 12 && j >= 30 || m === 1 && j < 5;
    };
    const jouer = async (nom) => {
      if (!sceneAutorisee(nom) || sceneBloquee(nom)) return false;
      if (detruit || enCours || grosseBoule.occupe() || affaires.occupe() || !SCENES[nom]) return false;
      enCours = nom;
      C.sceneEnCours?.(true);
      const debut = temps, reserves = [], special = nom === "reveillon";
      if (cadrage) {
        cadrage = null;
        C.immersionFete?.(null);
      }
      const description = lieux.get(nom), initial = () => description?.points() || [...pretsScene].map((f) => f.m.objet.position.clone());
      const differee = !!(typeof description?.reglage === "object" && description.reglage?.differee);
      const action = {
        reprise: false,
        fondu: CADRAGE.fondu,
        cinematique: special,
        cible: null,
        reglage: description?.reglage || null,
        attenteCamera: differee,
        debutCamera: debut,
        visibles: (oeil) => action.sujets?.every((p) => !C.invisible?.(p.x, p.z, p.y, oeil)) ?? true,
        points: () => {
          const reg = typeof action.reglage === "function" ? action.reglage() : action.reglage;
          const marge = reg?.marge ?? CADRAGE.marge;
          let pts = initial().map(posPoint);
          if (action.cible) pts = reg?.garderLieu ? [...pts, posPoint(action.cible)] : [posPoint(action.cible)];
          else if (description?.mobile && pretsScene.size && [...pretsScene].every((f) => pts.some((p) => p.distanceTo(f.m.objet.position) < 3))) {
            action.acteurs = [...pretsScene];
          }
          if (!action.cible && action.acteurs?.length) pts = action.acteurs.map((f) => posPoint(f));
          action.sujets = pts;
          return pts.flatMap((p) => [p.clone().add(new T.Vector3(-marge, -0.6, -marge)), p.clone().add(new T.Vector3(marge, 1.8, marge))]);
        }
      };
      const reglageActuel = () => (typeof action.reglage === "function" ? action.reglage() : action.reglage) || null;
      action.reglageCourant = reglageActuel;
      cadrage = action;
      if (!special) {
        if (!differee) C.immersionFete?.(0, 0, false, 3, 1.45, action);
        chaque(() => {
          if (cadrage !== action || detruit) return false;
          const pts = initial();
          for (let i = 0; i < pts.length; i++) {
            const p = pts[i], x = Array.isArray(p) ? p[0] : p.x, z = Array.isArray(p) ? p[1] : p.z;
            if (!reserves[i]) {
              const o = { p: new T.Vector3(x, 0, z), r: CADRAGE.marge, sceneDuJour: true };
              reserves.push(o);
              C.obstacles.push(o);
              ecarter(x, z, o.r);
            } else if (Math.hypot(reserves[i].p.x - x, reserves[i].p.z - z) > 0.1) {
              reserves[i].p.set(x, 0, z);
              ecarter(x, z, reserves[i].r);
            }
          }
          if (!action.reprise && !action.attenteCamera) {
            const kIn = lisse(Math.min(1, (temps - action.debutCamera) / CADRAGE.fondu));
            const kOut = action.retour == null ? 1 : 1 - lisse(Math.min(1, (temps - action.retour) / CADRAGE.fondu));
            if (action.retour != null && kOut <= 0) {
              C.immersionFete?.(null);
              action.liberee = true;
            } else if (!action.liberee) C.immersionFete?.(kIn * kOut, 0, false, 3, 1.45, action);
          }
          return true;
        });
      }
      try {
        await SCENES[nom]();
        if (!special && !detruit && !action.liberee) await attendre(Math.max(0, CADRAGE.minimum - (temps - debut)));
      } catch (e) {
        console.warn("no\xEBl : sc\xE8ne interrompue", nom, e);
      } finally {
        C.fonduScene?.(false);
        if (!special && !detruit && !action.reprise && !action.attenteCamera && !action.liberee) {
          if (action.retour == null) action.retour = temps;
          await attendre(Math.max(0, CADRAGE.fondu - (temps - action.retour)));
        }
        if (cadrage === action) {
          cadrage = null;
          if (!action.reprise) C.immersionFete?.(null);
        }
        for (const o of reserves) {
          const i = C.obstacles.indexOf(o);
          if (i >= 0) C.obstacles.splice(i, 1);
        }
        for (const f of [...pretsScene]) rendre(f);
        enCours = null;
        C.sceneEnCours?.(false);
      }
      return true;
    };
    const preparer = () => {
      const d = E?.maintenant?.() || /* @__PURE__ */ new Date(), m = d.getMonth() + 1, j = d.getDate(), auj = rang(m, j), cleAuj = `${String(m).padStart(2, "0")}-${String(j).padStart(2, "0")}`;
      const force = lire("pcv-noel-scene"), f2 = force === "jour" ? CALENDRIER[cleAuj]?.scene : force;
      const sansCadeauxReveillon = auj >= rang(12, 31) || auj === rang(12, 30) && lire(VU) === cleJour(d) + ":lanternes";
      const CADEAUX_SUPPR = /* @__PURE__ */ new Set(["cadeau", "cadeau-2", "pere-noel", "jouets", "guirlande"]);
      for (const [k, e] of Object.entries(CALENDRIER)) {
        const rk = rangCle(k);
        if ((E?.saison?.(d) || "noel") !== "noel" && !objetsHiver.has(e.scene) && !(e.scene === "lanternes" && decorReveillonActif(d))) continue;
        if (sansCadeauxReveillon && CADEAUX_SUPPR.has(e.scene) && e.scene !== f2) continue;
        try {
          if (rk < auj && e.reste && RESULTATS[e.scene] && e.scene !== f2) RESULTATS[e.scene](false);
        } catch (x) {
          console.warn("no\xEBl : r\xE9sultat refus\xE9", e.scene, x);
        }
        if (rk === auj && SCENES[e.scene] && e.scene !== f2) {
          if (C.sansMii?.()) {
            if (e.scene === "etoile" && lire(VU) !== cleJour(d) + ":etoile") {
              if (typeof O !== "undefined") O.etoile?.(true, true);
              joueDuJour = { nom: e.scene, cle: cleJour(d) + ":etoile", dans: 2.5 };
            } else {
              try {
                RESULTATS[e.scene]?.(true);
              } catch (x) {
              }
            }
            continue;
          }
          if (e.scene === "reveillon") {
            const h = d.getHours(), mn = d.getMinutes();
            if (h === 23 && mn === 59 && lire(VU) !== cleJour(d) + ":reveillon") joueDuJour = { nom: "reveillon", cle: cleJour(d) + ":reveillon", dans: 0.2 };
            continue;
          }
          if (e.scene === "nouvel-an") {
            const h = d.getHours(), mn = d.getMinutes();
            if (lire(VU) === cleJour(d) + ":nouvel-an") RESULTATS["nouvel-an"]?.(true);
            else joueDuJour = { nom: "nouvel-an", cle: cleJour(d) + ":nouvel-an", dans: h === 0 && mn < 10 ? 1.2 : 4 };
            continue;
          }
          if (lire(VU) === cleJour(d) + ":" + e.scene) RESULTATS[e.scene]?.(true);
          else joueDuJour = { nom: e.scene, cle: cleJour(d) + ":" + e.scene, dans: 4 };
        }
      }
      if (C.sansMii?.() && (E?.saison?.(d) || "noel") === "noel" && auj < rang(12, 24) && typeof O !== "undefined") O.etoile?.(true, true);
      if (f2 && SCENES[f2] && sceneAutorisee(f2)) joueDuJour = { nom: f2, dans: 3, essai: true };
      return cleAuj;
    };
    const aujourdhui = preparer();
    for (const r of Object.values(externes)) r.preparer?.();
    affaires.restaurer();
    let prochainGeste = null, gesteEnCours = false;
    const REJOUABLES = /* @__PURE__ */ new Set(["boules-de-neige", "luge", "ski", "anges", "chorale", "snowboard"]), REJOUER = 300, CLE_REJOUER = "pcv-noel-rejouer";
    const PAUSE_GESTE = [180, 360];
    const debloquees = Object.entries(CALENDRIER).filter(([k, e]) => rangCle(k) <= rangCle(aujourdhui) && sceneAutorisee(e.scene) && REJOUABLES.has(e.scene) && SCENES[e.scene]).map(([, e]) => e.scene);
    const etatsFonte = /* @__PURE__ */ new WeakMap();
    let delaiFonte = 1;
    const actualiserFonte = () => {
      if (!E?.fonte || E.saison() === "noel") return;
      const f = E.fonte();
      for (const nom of ["patinoire", "bonhomme", "igloo"]) {
        const e = reperes.get(nom);
        if (!e) continue;
        const o = e.objet, k = f[nom];
        if (!etatsFonte.has(o)) etatsFonte.set(o, { position: o.position.clone(), scale: o.scale.clone(), rayons: e.obstacles.map((v) => v.r) });
        const base = etatsFonte.get(o);
        o.visible = k > 0 && e.existe;
        o.position.y = Math.max(65e-4, (O.neige?.(e.x, e.z)?.[0] || 0) - (nom === "igloo" ? 0.04 : 0));
        if (nom === "patinoire") {
          o.scale.copy(base.scale).multiplyScalar(Math.max(1e-4, Math.sqrt(k)));
          o.scale.y = base.scale.y * Math.max(1e-4, k);
          const [glace, eau] = o.children, g = Math.max(0, k * 2 - 1), w = Math.min(1, k * 2);
          if (!glace.material.transparent) {
            glace.material.transparent = true;
            glace.material.needsUpdate = true;
          }
          glace.material.opacity = g;
          glace.visible = g > 0;
          if (eau) {
            eau.visible = w > 0 && g < 1;
            eau.material.opacity = 0.92 * w;
          }
        }
        if (nom === "igloo") {
          const sXZ = Math.max(1e-4, 0.35 + 0.65 * Math.sqrt(k)), sY = Math.max(1e-4, k * k);
          o.scale.set(base.scale.x * sXZ, base.scale.y * sY, base.scale.z * sXZ);
          o.rotation.z = (1 - k) * 0.12;
        }
        if (nom === "bonhomme" && k < 1) {
          const aff = 1 - k;
          o.scale.copy(base.scale);
          o.rotation.z = Math.sin(aff * Math.PI * 0.75) * 0.22;
          o.rotation.x = aff * 0.08;
          const s0 = Math.max(0, Math.min(1, k / 0.85));
          const s1 = Math.max(0, Math.min(1, (k - 0.18) / 0.72));
          const s2 = Math.max(0, Math.min(1, (k - 0.42) / 0.58));
          const hautBase = 0.9 * s0 * s0, hautTorse = hautBase + 0.65 * s1 * s1, hautTete = hautTorse + 0.45 * s2 * s2;
          const boules = o.children[0]?.children || [];
          const scalesB = [s0, s1, s2], yOrig = [0.45, 1.12, 1.62], yCib = [hautBase * 0.48, hautBase + 0.32 * s1 * s1, hautTorse + 0.22 * s2 * s2];
          boules.forEach((b, i) => {
            const s = scalesB[i] ?? 0;
            b.visible = s > 0.02;
            const sy = Math.max(1e-4, s * s), sx = Math.max(1e-4, Math.sqrt(s) * (1 + (i === 0 ? 0.24 : 0.12) * (1 - s)));
            b.scale.set(sx, sy, sx);
            b.position.y = yCib[i] - yOrig[i] * sy;
          });
          const yAcc = [1.68, 1.16, 1.6, 1.5, 1.9, 1.28, 1.38];
          const appui = [hautTete, hautTorse, hautTete, hautTete, hautTete + 0.18 * s2, hautTorse, hautTorse + 0.1 * s1];
          const gardeFin = [false, false, true, false, true, true, true];
          const fadeFin = Math.max(0, Math.min(1, k / 0.12));
          o.children.slice(1).forEach((a, i) => {
            const tombe = Math.max(0, Math.min(1, appui[i] < 0.14 ? 1 : (yAcc[i] - appui[i]) / Math.max(0.2, yAcc[i] - 0.06)));
            const yActuel = Math.max(0.04, appui[i]);
            a.position.y = yActuel - yAcc[i];
            const auSol = yActuel <= 0.12;
            a.rotation.z = auSol ? (i === 4 ? 0.55 : i === 5 ? 0.35 : 0.25) * tombe : tombe * 0.12;
            a.rotation.x = auSol ? i === 2 ? 0.4 : 0.25 : 0;
            a.visible = gardeFin[i] ? k > 0.02 : k > 0.28;
            a.scale.setScalar(gardeFin[i] ? k < 0.12 ? fadeFin : 1 : Math.max(1e-4, Math.min(1, (k - 0.2) / 0.35)));
          });
        }
        e.obstacles.forEach((obstacle, j) => {
          obstacle.r = base.rayons[j] * Math.sqrt(k);
          if (k <= 0 || nom === "patinoire" && k < 1) {
            const i = C.obstacles.indexOf(obstacle);
            if (i >= 0) C.obstacles.splice(i, 1);
          }
        });
        if (k <= 0) e.existe = false;
      }
    };
    actualiserFonte();
    let attente = +(lire(CLE_REJOUER) || 0) || 0, derniere = null, garde = 0;
    return {
      maj: (dt, saisonImage) => {
        temps += dt;
        const saison = saisonImage || E?.saison?.() || "noel";
        for (let i = 0; i < taches.length; i++) if (!taches[i]()) taches.splice(i--, 1);
        marquerChutes();
        if (saison === "noel" || saison === "hiver") {
          grosseBoule.maj();
          affaires.maj();
        }
        if (saison === "noel") for (const r of externesAnimes) r.maj(dt);
        if (saison === "fonte" || (delaiFonte += dt) >= 1) {
          delaiFonte = 0;
          actualiserFonte();
        }
        if (enCours || joueDuJour || affaires.occupe() || grosseBoule.occupe()) attente = 0;
        else if (debloquees.length && (attente += dt) >= REJOUER) {
          const l = debloquees.filter((n) => n !== derniere), nom = l[Math.floor(Math.random() * l.length)] || debloquees[0];
          derniere = nom;
          attente = 0;
          ecrire(CLE_REJOUER, "0");
          jouer(nom);
        }
        if ((garde += dt) > 10) {
          garde = 0;
          ecrire(CLE_REJOUER, String(Math.round(attente)));
        }
        if (saison === "noel" && externes.anges?.geste && !enCours && !grosseBoule.occupe() && !affaires.occupe() && !joueDuJour && !gesteEnCours && !C.sansMii?.() && (prochainGeste ??= temps + tirage(PAUSE_GESTE)) < temps) {
          prochainGeste = temps + tirage(PAUSE_GESTE);
          gesteEnCours = true;
          externes.anges.geste().catch(() => {
          }).finally(() => {
            gesteEnCours = false;
          });
        }
        if (!enCours && !joueDuJour && !C.enIntro?.() && !C.sansMii?.()) {
          const dNow = E?.maintenant?.() || /* @__PURE__ */ new Date();
          if (heureReveillon(dNow) === "decompte" && lire(VU) !== cleJour(dNow) + ":reveillon") {
            const cleR = cleJour(dNow) + ":reveillon";
            jouer("reveillon").then((ok) => {
              if (ok && !detruit) ecrire(VU, cleR);
            });
          }
        }
        if (joueDuJour && !C.enIntro?.() && !grosseBoule.occupe() && !affaires.occupe() && !sceneBloquee(joueDuJour.nom) && (joueDuJour.dans -= dt) <= 0) {
          const j = joueDuJour;
          joueDuJour = null;
          jouer(j.nom).then((ok) => {
            if (ok && !detruit) {
              if (!j.essai) ecrire(VU, j.cle);
              else ecrire("pcv-noel-scene", null);
            }
          });
        }
      },
      liberer: () => {
        detruit = true;
        C.sceneEnCours?.(false);
        C.fonduScene?.(false);
        feuxEnCours?.finir();
        eclatsEnCours?.finir();
        audioFete?.finir();
        audioFete = null;
        cadrage = null;
        C.immersionFete?.(null);
        for (const nettoyer of nettoyagesFete) nettoyer();
        taches.length = 0;
        affaires.liberer();
        for (const e of reperes.values()) for (const o of e.obstacles) {
          const i = C.obstacles.indexOf(o);
          if (i >= 0) C.obstacles.splice(i, 1);
        }
        reperes.clear();
        for (let i = C.obstacles.length - 1; i >= 0; i--) if (C.obstacles[i].boule || C.obstacles[i].sceneDuJour) C.obstacles.splice(i, 1);
        for (const o of objets) o.removeFromParent();
        for (const a of acteurs) {
          a.r.objet.removeFromParent();
          a.r.ombre?.removeFromParent();
          a.r.liberer?.();
          a.pantin.liberer?.();
        }
        for (const f of C.foule() || []) if (f.prete) rendre(f);
      },
      affaires,
      grosseBoule,
      reperes,
      collision,
      jouer,
      jouerDuJour: () => {
        const d = E?.maintenant?.() || /* @__PURE__ */ new Date(), k = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        return jouer(CALENDRIER[k]?.scene);
      },
      etat: () => ({ externes: Object.keys(externes), aujourdhui, enCours, aVenir: joueDuJour?.nom || null, objets: objets.length, pereNoel: !!pn }),
      CALENDRIER
    };
  };
})();
