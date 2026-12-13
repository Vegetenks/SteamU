(() => {
  if (!window.__pcvNoelScenes) return;
  const outils = (S) => {
    const { T } = S;
    const V = (x, z, y = 0) => new T.Vector3(x, y, z);
    const proche = (x, z) => S.preter((l) => l.slice().sort((a, b) => a.m.objet.position.distanceTo(V(x, z)) - b.m.objet.position.distanceTo(V(x, z)))[0]);
    const anim = (duree, fn) => new Promise((ok) => {
      let t = 0;
      S.chaque(() => {
        if (S.detruit()) {
          ok();
          return false;
        }
        t = Math.min(1, t + S.dt() / duree);
        fn(t);
        if (t >= 1) {
          ok();
          return false;
        }
        return true;
      });
    });
    const ajouter = (o) => {
      S.scene.add(o);
      S.objets.push(o);
      return o;
    };
    const haut = (x, z) => S.sol(x, z)[0] || 0;
    const decalMii = (x, z) => S.decal(x, z);
    const poserMii = (m, x, ySurf, z) => {
      m.objet.position.set(x, Math.max(0, ySurf - decalMii(x, z)), z);
    };
    const yMii = (f) => {
      const p = f.m.objet.position;
      return f.v?.objet?.position ? f.v.objet.position.y : p.y + (f.m.horsNeige ? 0 : decalMii(p.x, p.z));
    };
    const synchroniser = (f) => {
      if (f.v?.objet) f.v.objet.position.copy(f.m.objet.position);
    };
    const poserAuSol = (f, x, z) => {
      f.m.horsNeige = false;
      f.m.objet.position.set(x, 0, z);
      if (f.v) f.v.pcvNy = decalMii(x, z);
    };
    const poserSol = (o, x, z, dy = 0) => {
      o.userData.lache = true;
      o.position.set(x, haut(x, z) + dy, z);
    };
    const glisser = (o, poser, duree) => {
      const p0 = o.position.clone(), q0 = o.quaternion.clone();
      poser();
      const p1 = o.position.clone(), q1 = o.quaternion.clone();
      o.position.copy(p0);
      o.quaternion.copy(q0);
      return anim(duree, (q) => {
        const k = S.lisse(q);
        o.position.lerpVectors(p0, p1, k);
        o.quaternion.slerpQuaternions(q0, q1, k);
      });
    };
    const lisseur = (vitesse = 14) => {
      let v = null;
      return (x) => v = v == null ? x : v + (x - v) * (1 - Math.exp(-S.dt() * vitesse));
    };
    const libererMii = (f) => {
      if (!f) return;
      f.m.horsNeige = false;
      f.m.objet.position.y = 0;
      f.m.salto?.rotation.set(0, 0, 0);
      f.m.sens = 1;
      S.rendre(f);
    };
    const SOLEIL = new T.Vector3(-0.5, 1, 0.9).normalize(), CHAUD = new T.Color(0.87, 0.89, 0.91), FROID = new T.Color(0.54, 0.66, 0.86);
    const teindreNeige = (geo, variation = 0) => {
      geo.computeVertexNormals();
      const n = geo.attributes.normal, col = new Float32Array(n.count * 3), c = new T.Color();
      for (let i = 0; i < n.count; i++) {
        const d = n.getX(i) * SOLEIL.x + n.getY(i) * SOLEIL.y + n.getZ(i) * SOLEIL.z;
        const k = Math.max(0, Math.min(1, (d - 0.2) / 0.58));
        c.copy(FROID).lerp(CHAUD, k);
        if (variation) c.offsetHSL(0, 0, variation);
        col.set([c.r, c.g, c.b], i * 3);
      }
      geo.setAttribute("color", new T.BufferAttribute(col, 3));
      return geo;
    };
    const maillageNeige = (pieces) => {
      const pos = [], nor = [], col = [], c = new T.Color();
      for (const [geo, varL, m] of pieces) {
        const gg = geo.index ? geo.toNonIndexed() : geo.clone();
        gg.applyMatrix4(m);
        gg.computeVertexNormals();
        const p = gg.attributes.position, n = gg.attributes.normal;
        for (let i = 0; i < p.count; i++) {
          pos.push(p.getX(i), p.getY(i), p.getZ(i));
          nor.push(n.getX(i), n.getY(i), n.getZ(i));
          const d = n.getX(i) * SOLEIL.x + n.getY(i) * SOLEIL.y + n.getZ(i) * SOLEIL.z, k = Math.max(0, Math.min(1, (d - 0.18) / 0.6));
          c.copy(FROID).lerp(CHAUD, k);
          if (varL) c.offsetHSL(0, 0, varL);
          col.push(c.r, c.g, c.b);
        }
        gg.dispose();
      }
      const out = S.garder(new T.BufferGeometry());
      out.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      out.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
      out.setAttribute("color", new T.Float32BufferAttribute(col, 3));
      out.computeBoundingSphere();
      const mesh = new T.Mesh(out, S.lambert());
      mesh.raycast = () => {
      };
      return mesh;
    };
    let _rond = null;
    const rondDoux = () => {
      if (_rond) return _rond;
      const cv = document.createElement("canvas");
      cv.width = cv.height = 64;
      const x = cv.getContext("2d"), d = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      d.addColorStop(0, "rgba(255,255,255,1)");
      d.addColorStop(0.45, "rgba(255,255,255,.45)");
      d.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = d;
      x.fillRect(0, 0, 64, 64);
      return _rond = S.garder(new T.CanvasTexture(cv));
    };
    const poudre = () => {
      const N = 40, g = S.garder(new T.IcosahedronGeometry(1, 1)), m = new T.InstancedMesh(g, S.lambert({ vertexColors: false, color: 16054525 }), N), P = [], q = new T.Matrix4();
      m.frustumCulled = false;
      m.count = N;
      for (let i = 0; i < N; i++) {
        P.push({ p: new T.Vector3(), v: new T.Vector3(), vie: 0, r: 0, sol: 0 });
        m.setMatrixAt(i, q.makeScale(0, 0, 0));
      }
      ajouter(m);
      let k = 0, vivant = false;
      const maj = () => {
        if (S.detruit()) return false;
        let n = 0;
        const dt = S.dt();
        for (let i = 0; i < N; i++) {
          const a = P[i];
          if (a.vie <= 0) {
            m.setMatrixAt(i, q.makeScale(0, 0, 0));
            continue;
          }
          n++;
          a.vie -= dt * 1.45;
          a.v.y -= dt * 4.4;
          a.p.addScaledVector(a.v, dt);
          if (a.p.y < a.sol) {
            a.p.y = a.sol;
            a.v.multiplyScalar(0.4);
          }
          const s = a.r * Math.max(0, Math.min(1, a.vie * 1.6));
          m.setMatrixAt(i, q.makeScale(s, s, s).setPosition(a.p));
        }
        m.instanceMatrix.needsUpdate = true;
        if (!n) {
          vivant = false;
          return false;
        }
        return true;
      };
      return { emettre: (p, dir, n = 6, force = 1) => {
        const ySol = haut(p.x, p.z) + 0.02;
        for (let j = 0; j < n; j++) {
          const a = P[k++ % N];
          a.sol = ySol;
          a.p.set(p.x, Math.max(p.y, ySol + 0.03), p.z);
          a.vie = 0.65 + Math.random() * 0.35;
          a.r = 0.045 + Math.random() * 0.05;
          a.v.set(dir.x * force + (Math.random() - 0.5) * 1, 1 + Math.random() * 1.3, dir.z * force + (Math.random() - 0.5) * 1);
        }
        if (!vivant) {
          vivant = true;
          S.chaque(maj);
        }
      } };
    };
    const cap = (dx, dz) => Math.atan2(dx, dz);
    const viser = (m, c) => {
      m.cap = m.capVise = c;
    };
    const boiteRonde = (biseau = 0.14, seg = 2) => {
      const r = 0.5 - biseau, s = new T.Shape();
      s.moveTo(-r, -0.5);
      s.lineTo(r, -0.5);
      s.quadraticCurveTo(0.5, -0.5, 0.5, -r);
      s.lineTo(0.5, r);
      s.quadraticCurveTo(0.5, 0.5, r, 0.5);
      s.lineTo(-r, 0.5);
      s.quadraticCurveTo(-0.5, 0.5, -0.5, r);
      s.lineTo(-0.5, -r);
      s.quadraticCurveTo(-0.5, -0.5, -r, -0.5);
      const g = new T.ExtrudeGeometry(s, { depth: 1 - 2 * biseau, bevelEnabled: true, bevelThickness: biseau, bevelSize: biseau * 0.98, bevelSegments: seg, curveSegments: 4 });
      g.translate(0, 0, -0.5 + biseau);
      return S.garder(g);
    };
    return { V, proche, anim, ajouter, haut, decalMii, poserMii, yMii, synchroniser, poserAuSol, poserSol, glisser, lisseur, libererMii, teindreNeige, maillageNeige, rondDoux, poudre, cap, viser, boiteRonde };
  };
  window.__pcvNoelScenes.ajouter("snowboard", (S) => {
    const { T } = S, U = outils(S);
    const B = S.relief.bosse, Z = B.z, DEPART = B.x, ARRET = B.fin, PLANTE = [B.fin, Z - 0.85];
    let acteurSnow = null;
    const CADRE_MONTEE_SNOW = { recul: 14, hauteur: 9.5, hauteurLibre: 13.5, angle: 0.15, marge: 2, suivi: 2.4, differee: true };
    const CADRE_DESCENTE_SNOW = { recul: 9.5, hauteur: 5.8, hauteurLibre: 10.5, angle: 0.12, marge: 1.8, suivi: 4.5 };
    S.lieu?.("snowboard", () => [[DEPART, Z], [(DEPART + ARRET) / 2, Z], [ARRET, Z], ...acteurSnow?.m?.objet ? [[acteurSnow.m.objet.position.x, acteurSnow.m.objet.position.z]] : []], false, CADRE_MONTEE_SNOW);
    const penteBosse = (x, z) => Math.atan2(U.haut(x + 0.12, z) - U.haut(x - 0.12, z), 0.24);
    const planche = (t) => {
      const L = 0.86 * t, l = 0.24 * t, P = [], b = U.boiteRonde(0.3, 3);
      P.push(
        [b, 2521571, S.M4(0, 0.022 * t, 0, l, 0.038 * t, L)],
        [b, 16120060, S.M4(0, 0.039 * t, 0, l * 0.78, 0.012 * t, L * 0.22)],
        [b, 15906354, S.M4(0, 0.041 * t, 0, l * 0.82, 0.01 * t, L * 0.06)]
      );
      for (const s of [-1, 1]) P.push(
        [b, 2521571, S.M4(0, 0.048 * t, s * L * 0.47, l * 0.95, 0.034 * t, 0.14 * t, 0, s * -0.58)],
        [b, 2369327, S.M4(0, 0.062 * t, s * 0.14 * t, l * 0.88, 0.052 * t, 0.08 * t)]
      );
      return U.ajouter(S.maillage(P, S.phong({ shininess: 65, specular: 4868682 })));
    };
    const PORT_PLANCHE = { cote: 0.28, haut: 0.48, devant: 0.08, pitch: -0.22 };
    const porterPlanche = (f, p, duree = 0) => {
      const id = p.userData.portId = (p.userData.portId || 0) + 1;
      p.userData.lache = false;
      f.m.bras = "tenir";
      p.rotation.order = "YXZ";
      const v = new T.Vector3(), p0 = p.position.clone(), q0 = p.quaternion.clone(), q1 = new T.Quaternion(), e = new T.Euler();
      let k = duree > 0 ? 0 : 1;
      const suivre = () => {
        if (!p.parent || p.userData.lache || p.userData.portId !== id) return false;
        const m = f.m, t = f.taille || m.taille || 1, fx = Math.sin(m.cap), fz = Math.cos(m.cap), cx = Math.cos(m.cap), sz = -Math.sin(m.cap);
        v.set(m.objet.position.x - cx * PORT_PLANCHE.cote * t + fx * PORT_PLANCHE.devant * t, U.yMii(f) + PORT_PLANCHE.haut * t, m.objet.position.z - sz * PORT_PLANCHE.cote * t + fz * PORT_PLANCHE.devant * t);
        e.set(PORT_PLANCHE.pitch, m.cap, Math.PI / 2, "YXZ");
        if (k < 1) {
          k = Math.min(1, k + S.dt() / duree);
          const s = S.lisse(k);
          p.position.lerpVectors(p0, v, s);
          p.quaternion.slerpQuaternions(q0, q1.setFromEuler(e), s);
          return true;
        }
        p.position.copy(v);
        p.quaternion.setFromEuler(e);
        return true;
      };
      suivre();
      S.chaque(suivre);
    };
    let pose = null;
    const resteDuJour = () => {
      if (pose) return;
      pose = true;
      const p = planche(1), y = U.haut(PLANTE[0], PLANTE[1]);
      p.position.set(PLANTE[0], y + 0.34, PLANTE[1]);
      p.rotation.set(Math.PI / 2 - 0.15, 0.45, 0);
      S.affaires.poser("snowboard", p, 0.28);
    };
    const scene = {
      poserResultat: (aujourdhui) => {
        if (aujourdhui) resteDuJour();
      },
      jouer: async (prete = null, affaire = null) => {
        pose = true;
        const ex = affaire || S.affaires.prendre("snowboard"), f = prete || U.proche(ex?.objet.position.x ?? DEPART, ex?.objet.position.z ?? Z);
        if (!f) {
          if (ex) {
            S.affaires.poser("snowboard", ex.objet, 0.28);
            return;
          }
          pose = null;
          return resteDuJour();
        }
        const m = f.m, t = f.taille || 1, p = ex?.objet || planche(t);
        acteurSnow = f;
        try {
          if (ex && !affaire) await S.affaires.ramasser(f, ex);
          porterPlanche(f, p, affaire ? 0 : 0);
          if (!prete) {
            await S.marcher(m, U.V(ARRET - 1, Z), { vitesse: 1.15, courir: true });
            S.demarrerCamera?.(CADRE_MONTEE_SNOW);
          }
          await S.marcher(m, U.V(DEPART, Z), { vitesse: 1.15, courir: true });
          S.tourner(m, U.V(DEPART + 1, Z));
          m.bras = null;
          const xDep = DEPART + 0.42;
          m.jouer("deposer", { fondu: 0.15 });
          await U.glisser(p, () => {
            U.poserSol(p, xDep, Z, 0.03);
            p.rotation.set(-penteBosse(xDep, Z), Math.PI / 2, 0, "YXZ");
          }, 0.42);
          S.suivre?.(m.objet, CADRE_DESCENTE_SNOW);
          m.objet.position.y = U.yMii(f);
          m.horsNeige = true;
          U.synchroniser(f);
          const saut = m.sauterVers(U.V(xDep, Z, U.haut(xDep, Z) + 0.03 + 0.04 * t), { hauteur: 0.28 });
          m.capVise = 0;
          await saut.catch(() => {
          });
          const pf = U.poudre();
          let x = xDep, v = 0, choc = null;
          const pente = U.lisseur();
          const surPlanche = (y, c, pitch = 0, zCur = Z) => {
            m.horsNeige = true;
            m.objet.position.set(x, y + 0.04 * t, zCur);
            U.synchroniser(f);
            p.position.set(x, y, zCur);
            m.capVise = c;
            p.rotation.set(-pente(pitch), c + Math.PI / 2, 0, "YXZ");
          };
          m.sens = 1;
          m.jouer("pencher", { fondu: 0.18 });
          surPlanche(U.haut(x, Z) + 0.03, 0, penteBosse(x, Z));
          const span = Math.max(1, ARRET - 1.35 - xDep);
          await new Promise((ok) => S.chaque(() => {
            if (S.detruit()) {
              ok();
              return false;
            }
            if (choc) {
              ok();
              return false;
            }
            v = Math.min(7.2, v + S.dt() * 4.2);
            x = Math.min(ARRET - 1.35, x + v * S.dt());
            const u = (x - xDep) / span, carve = Math.sin(u * Math.PI * 3) * 0.55 * Math.sin(u * Math.PI);
            const zCur = Z + carve, vir = Math.cos(u * Math.PI * 3) * 0.25 * Math.sin(u * Math.PI);
            surPlanche(U.haut(x, zCur) + 0.03, vir, penteBosse(x, zCur), zCur);
            S.trace(x, zCur, 0.13);
            choc = S.collision?.(p.position, 0.45, [f], 1, 0);
            if (choc) {
              U.poserAuSol(f, x, zCur + 0.45);
              ok();
              return false;
            }
            if (x >= ARRET - 1.35) {
              ok();
              return false;
            }
            return true;
          }));
          if (choc) {
            await choc;
          } else {
            const yRec = U.haut(x, Z) + 0.03;
            m.jouer("atterrir", { fondu: 0.06 });
            pf.emettre(U.V(x, Z, yRec + 0.06), U.V(1, 0.3), 14, 1.3);
            S.trace(x, Z, 0.22);
            S.son?.("poser");
            v = 3.2;
            const freinage = Math.min(1.35, ARRET - x);
            await new Promise((ok) => S.chaque(() => {
              if (S.detruit()) {
                ok();
                return false;
              }
              const dt = S.dt();
              const reste = Math.max(0, ARRET - x), k = Math.max(0, Math.min(1, 1 - reste / freinage));
              v = Math.max(0.22, 3.2 * (1 - k * k));
              x = Math.min(ARRET, x + v * dt);
              const y = U.haut(x, Z) + 0.03, braq = -k * 1.15;
              surPlanche(y, braq, -0.08 * k);
              S.trace(x, Z, 0.13 + 0.12 * k);
              if (k > 0.15) pf.emettre(U.V(x + 0.22, Z + 0.12, y + 0.05), U.V(1.2, 0.45), 2, 1.5 * k);
              if (k > 0.25 && m.anim !== "pencher") {
                m.sens = -1;
                m.jouer("pencher", { fondu: 0.14 });
              }
              choc = S.collision?.(p.position, 0.45, [f], 1, 0);
              if (choc) {
                U.poserAuSol(f, x, Z + 0.45);
                ok();
                return false;
              }
              if (x >= ARRET) {
                ok();
                return false;
              }
              return true;
            }));
            if (choc) await choc;
            else {
              m.sens = 1;
              m.jouer("content", { fondu: 0.18 });
              S.son?.("gagne");
              await S.attendre(1.6);
            }
          }
          const zCote = Z + 0.55;
          if (m.horsNeige) {
            await m.sauterVers(U.V(x, zCote, S.decal(x, zCote)), { hauteur: 0.22 }).catch(() => {
            });
            U.poserAuSol(f, x, zCote);
          }
          S.tourner(m, p.position);
          m.jouer("affaisser", { fondu: 0.18 });
          await S.attendre(0.28);
          porterPlanche(f, p, 0.35);
          await S.attendre(0.38);
          m.jouer("repos", { fondu: 0.18 });
          await S.marcher(m, U.V(PLANTE[0] - 0.52, PLANTE[1] - 0.12), {});
          S.tourner(m, U.V(PLANTE[0], PLANTE[1]));
          m.bras = null;
          m.jouer("deposer", { fondu: 0.15 });
          p.userData.lache = true;
          const de = p.position.clone(), r0 = p.rotation.y, yPl = U.haut(PLANTE[0], PLANTE[1]) + 0.34;
          await U.anim(0.42, (q) => {
            const k = S.lisse(q);
            p.position.set(de.x + (PLANTE[0] - de.x) * k, de.y + (yPl - de.y) * k, de.z + (PLANTE[1] - de.z) * k);
            p.rotation.set(Math.PI / 2 - 0.15 * k, S.versCap(r0, 0.45, k), 0);
          });
          S.affaires.poser("snowboard", p, 0.28);
          S.trace(PLANTE[0], PLANTE[1], 0.14);
          m.jouer("repos", { fondu: 0.2 });
          await S.attendre(0.5);
        } finally {
          acteurSnow = null;
          if (!prete) U.libererMii(f);
        }
      }
    };
    S.affaires.activite("snowboard", {
      jour: "12-22",
      rayon: 0.28,
      prise: [PORT_PLANCHE.haut, PORT_PLANCHE.devant],
      porter: porterPlanche,
      fabriquer: () => planche(1),
      coucher: (p, x, z, c) => {
        p.position.set(x, U.haut(x, z) + 0.34, z);
        p.rotation.set(Math.PI / 2 - 0.15, c, 0);
      },
      place: () => [PLANTE[0], PLANTE[1], 0.45],
      jouer: (f, a) => scene.jouer(f, a)
    });
    return scene;
  });
  window.__pcvNoelScenes.ajouter("igloo", (S) => {
    const { T } = S, U = outils(S);
    let { x: CX, z: CZ } = S.relief.igloo;
    const AZ = 0.5;
    let acteursIgloo = [];
    S.lieu?.("igloo", () => [[CX - 1.6, CZ], [CX + 1.6, CZ + 1.4], ...acteursIgloo.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z])], false, { recul: 8.5, hauteur: 5.5, hauteurLibre: 10.5, angle: -0.35 });
    let place = () => {
      place = () => {
      };
      CX = S.relief.igloo.x;
      CZ = S.relief.igloo.z;
      S.zoneCamera?.(CX, CZ, 0.35);
      S.deblayer?.(CX, CZ, S.relief.igloo.r);
    };
    const bGeo = U.boiteRonde(0.24, 2), capGeo = S.garder(new T.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55));
    const planBlocs = () => {
      const L = [], rot = (x, y, z, rx, ry, rz, sx, sy, sz, geo = bGeo, varL = 0) => {
        const ca = Math.cos(AZ), sa = Math.sin(AZ);
        const wx = x * ca + z * sa, wz = -x * sa + z * ca;
        L.push({ geo, varL, wx, wy: y, wz, m: S.M4(wx, y, wz, sx, sy, sz, ry + AZ, rx, rz) });
      };
      const assises = [
        { y: 0.13, r: 1.12, n: 12, tilt: 0.14, w: 0.62, h: 0.3, d: 0.36, saut: 0.46, off: 0 },
        { y: 0.4, r: 1, n: 11, tilt: 0.38, w: 0.6, h: 0.3, d: 0.34, saut: 0.35, off: 0.5 },
        { y: 0.66, r: 0.8, n: 9, tilt: 0.68, w: 0.58, h: 0.28, d: 0.32, saut: 0, off: 0 },
        { y: 0.88, r: 0.5, n: 6, tilt: 1.02, w: 0.52, h: 0.26, d: 0.28, saut: 0, off: 0.5 }
      ];
      let idx = 0;
      for (const a of assises) for (let i = 0; i < a.n; i++) {
        const ang = (i + a.off) / a.n * Math.PI * 2;
        const norm = Math.atan2(Math.sin(ang), Math.cos(ang));
        if (a.saut && Math.abs(norm) < a.saut) continue;
        const varL = (idx++ * 37 % 5 - 2) * 0.014;
        rot(Math.sin(ang) * a.r, a.y, Math.cos(ang) * a.r, -a.tilt, ang, 0, a.w, a.h, a.d, bGeo, varL);
      }
      for (const tz of [1.14, 1.46]) {
        for (const s of [-1, 1]) {
          rot(s * 0.38, 0.15, tz, 0, 0, s * -0.08, 0.26, 0.32, 0.34, bGeo, -0.01);
          rot(s * 0.32, 0.42, tz, 0, 0, s * 0.42, 0.26, 0.3, 0.34, bGeo, 0.01);
        }
        rot(0, 0.57, tz, 0, 0, 0, 0.44, 0.24, 0.36, bGeo, 0.015);
      }
      rot(0, 0.98, 0, 0, 0, 0, 0.48, 0.24, 0.48, capGeo, 0.01);
      return L;
    };
    const poserFini = () => {
      const y0 = U.haut(CX, CZ) - 0.04, grp = new T.Group();
      grp.position.set(CX, y0, CZ);
      const blocs = planBlocs();
      const ig = U.maillageNeige(blocs.map((b) => [b.geo, b.varL, b.m]));
      grp.add(ig);
      const gInt = S.garder(new T.SphereGeometry(0.86, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2));
      const gPorte = S.garder(new T.CylinderGeometry(0.25, 0.28, 0.66, 12).rotateX(Math.PI / 2));
      const mInt = S.garder(new T.MeshBasicMaterial({ color: 2505556 }));
      const intD = new T.Mesh(gInt, mInt), intP = new T.Mesh(gPorte, mInt);
      intD.position.y = 0.04;
      intP.position.set(Math.sin(AZ) * 1.15, 0.26, Math.cos(AZ) * 1.15);
      intP.rotation.y = AZ;
      const mFlaq = S.garder(new T.MeshBasicMaterial({ map: U.rondDoux(), color: 16756298, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
      const flaq = new T.Mesh(S.garder(new T.PlaneGeometry(1.7, 1.7).rotateX(-Math.PI / 2)), mFlaq);
      flaq.position.set(Math.sin(AZ) * 1.65, 0.07, Math.cos(AZ) * 1.65);
      flaq.renderOrder = 2;
      grp.add(intD, intP, flaq);
      U.ajouter(grp);
      S.chaque(() => {
        if (!grp.parent) return false;
        const n = S.nuit();
        mInt.color.setHex(n ? 16760418 : 2505556);
        mInt.fog = !n;
        mFlaq.opacity = n ? 0.34 + 0.04 * Math.sin(S.temps() * 2.4) : 0;
        return true;
      });
      S.solide(CX, CZ, 1.32);
      S.solide(CX + Math.sin(AZ) * 1.25, CZ + Math.cos(AZ) * 1.25, 0.58);
      obsIgloo = S.C.obstacles.slice(-2);
      S.repere("igloo", grp, 1.32, obsIgloo);
      iglooGrp = grp;
      return grp;
    };
    let pose = false, iglooGrp = null, obsIgloo = [];
    const retirerIgloo = () => {
      if (iglooGrp) {
        iglooGrp.removeFromParent();
        const io = S.objets.indexOf(iglooGrp);
        if (io >= 0) S.objets.splice(io, 1);
        iglooGrp = null;
      }
      for (const o of obsIgloo) {
        const i = S.C.obstacles.indexOf(o);
        if (i >= 0) S.C.obstacles.splice(i, 1);
      }
      obsIgloo = [];
      S.reperes?.delete?.("igloo");
      pose = false;
    };
    return {
      poserResultat: () => {
        if (pose) return;
        pose = true;
        place();
        poserFini();
      },
      jouer: async () => {
        if (pose) retirerIgloo();
        pose = true;
        place();
        S.solide(CX, CZ, 1.32);
        const obstacleDepart = S.C.obstacles[S.C.obstacles.length - 1];
        const f1 = U.proche(CX - 1.5, CZ + 0.6), f2 = U.proche(CX + 1.5, CZ + 0.6);
        if (!f1) {
          const i = S.C.obstacles.indexOf(obstacleDepart);
          if (i >= 0) S.C.obstacles.splice(i, 1);
          poserFini();
          return;
        }
        acteursIgloo = f2 ? [f1, f2] : [f1];
        try {
          const p1 = U.V(CX - 1.55, CZ + 0.55), p2 = U.V(CX + 1.55, CZ + 0.55);
          const courir1 = f1.m.objet.position.distanceTo(p1) > 4.5, courir2 = f2 && f2.m.objet.position.distanceTo(p2) > 4.5;
          await Promise.all([S.marcher(f1.m, p1, { vitesse: 1, courir: courir1 }), f2 ? S.marcher(f2.m, p2, { vitesse: 1, courir: courir2 }) : null]);
          S.tourner(f1.m, U.V(CX, CZ));
          if (f2) S.tourner(f2.m, U.V(CX, CZ));
          const y0 = U.haut(CX, CZ) - 0.04, blocs = planBlocs(), temps = new T.Group(), pf = U.poudre();
          temps.position.set(CX, y0, CZ);
          U.ajouter(temps);
          const gBlocCol = U.teindreNeige(bGeo.clone()), gCapCol = U.teindreNeige(capGeo.clone()), mat = S.lambert();
          S.garder(gBlocCol);
          S.garder(gCapCol);
          const poserUn = async (b, f, son) => {
            const m = new T.Mesh(b.geo === capGeo ? gCapCol : gBlocCol, mat);
            m.raycast = () => {
            };
            const pos = new T.Vector3(), quat = new T.Quaternion(), scl = new T.Vector3();
            b.m.decompose(pos, quat, scl);
            m.quaternion.copy(quat);
            temps.add(m);
            const de = f ? f.m.objet.position.clone().sub(U.V(CX, CZ, y0)).add(new T.Vector3(0, 0.55, 0)) : pos.clone().add(new T.Vector3(0, 0.8, 0));
            if (f) {
              S.tourner(f.m, U.V(CX + b.wx, CZ + b.wz));
              f.m.jouer(b.wy > 0.5 ? "hisser" : "deposer", { fondu: 0.1 });
            }
            await U.anim(0.26, (q) => {
              const k = S.lisse(q);
              m.position.lerpVectors(de, pos, k);
              m.position.y += Math.sin(k * Math.PI) * 0.32;
              const s = 0.35 + 0.65 * (k < 0.8 ? k / 0.8 * 1.08 : 1.08 - 0.08 * (k - 0.8) / 0.2);
              m.scale.copy(scl).multiplyScalar(s);
            });
            m.position.copy(pos);
            m.scale.copy(scl);
            if (son) {
              S.son?.("poser");
              pf.emettre(U.V(CX + pos.x, CZ + pos.z, y0 + pos.y), U.V(0, 0), 4, 0.5);
            }
          };
          for (let i = 0; i < blocs.length; i += 2) {
            if (S.detruit()) break;
            const bA = blocs[i], bB = blocs[i + 1];
            const t1 = poserUn(bA, f1, i % 4 === 0);
            const t2 = bB ? poserUn(bB, f2 || f1, false) : null;
            await Promise.all([t1, t2]);
          }
          temps.removeFromParent();
          const iObstacle = S.C.obstacles.indexOf(obstacleDepart);
          if (iObstacle >= 0) S.C.obstacles.splice(iObstacle, 1);
          poserFini();
          S.son?.("gagne");
          pf.emettre(U.V(CX, CZ, y0 + 1.05), U.V(0, 0), 12, 0.9);
          const devant1 = U.V(CX + Math.sin(AZ) * 2.1 - 0.55, CZ + Math.cos(AZ) * 2.1);
          const devant2 = U.V(CX + Math.sin(AZ) * 2.1 + 0.55, CZ + Math.cos(AZ) * 2.1);
          await Promise.all([S.marcher(f1.m, devant1, { vitesse: 0.95 }), f2 ? S.marcher(f2.m, devant2, { vitesse: 0.95 }) : null]);
          S.tourner(f1.m, U.V(CX, CZ));
          f1.m.jouer("applaudir", { fondu: 0.18 });
          if (f2) {
            S.tourner(f2.m, U.V(CX, CZ));
            f2.m.jouer("content", { fondu: 0.18 });
          }
          await S.attendre(2);
        } finally {
          acteursIgloo = [];
          U.libererMii(f1);
          U.libererMii(f2);
        }
      }
    };
  });
  window.__pcvNoelScenes.ajouter("lanternes", (S) => {
    const { T } = S, U = outils(S), K = S.lampadaires, positions = K.positions;
    const attaches = positions.map((p) => new T.Vector3(p.x, K.crochet, p.z));
    const objets = [], fils = [], hauteur = K.crochet, montee = Math.max(0.35, hauteur - 0.95), hautBanniere = 0.56, largBanniere = 3.8, segments = 24;
    const ajouter = (o) => {
      objets.push(U.ajouter(o));
      return o;
    };
    const LUEUR_REVEILLON = { rBase: 0.2, rNuit: 0.065, rLoin: 25e-4, rLoinNuit: 1e-3, rMax: 0.38 };
    const uAmp = { uTemps: { value: 0 }, uNuit: { value: 0 }, uCoul: { value: new T.Color(K.couleur ?? 16767372) } };
    const majAmp = () => {
      uAmp.uTemps.value = S.temps?.() || 0;
      uAmp.uNuit.value = S.nuit?.() ? 1 : 0;
    };
    const filMat = S.garder(new T.MeshBasicMaterial({ color: K.fer ?? K.couleur }));
    const ampMat = S.garder(new T.ShaderMaterial({
      name: "pcv-lanterne",
      uniforms: uAmp,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      fog: false,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader: `varying vec2 vP; varying float vPulse, vNuance;
        uniform float uTemps, uNuit;
        void main() {
          float scale = length(instanceMatrix[0].xyz);
          vec3 wPos = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz;
          vec4 mv = viewMatrix * vec4(wPos, 1.);
          float dist = max(1., -mv.z);
          float ph = fract(sin(dot(floor(wPos * 5. + .5), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          vPulse = .76 + .24 * sin(uTemps * (1.5 + ph * 1.4) + ph * 62.8318);
          vNuance = ph;
          float r = min(${LUEUR_REVEILLON.rMax.toFixed(3)}, ${LUEUR_REVEILLON.rBase.toFixed(3)} + ${LUEUR_REVEILLON.rNuit.toFixed(3)} * uNuit + dist * (${LUEUR_REVEILLON.rLoin.toFixed(4)} + ${LUEUR_REVEILLON.rLoinNuit.toFixed(4)} * uNuit)) * step(.001, scale);
          mv.xy += position.xy * r;
          vP = position.xy;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `varying vec2 vP; varying float vPulse, vNuance;
        uniform float uNuit; uniform vec3 uCoul;
        void main() {
          float r = length(vP);
          if (r > 1.) discard;
          vec3 baseSrgb = pow(clamp(uCoul, 0., 1.), vec3(1. / 2.2));
          vec3 orChaud = mix(vec3(1., .66, .16), vec3(1., .86, .44), vNuance);
          vec3 col = mix(baseSrgb, orChaud, .65);
          vec3 warm = vec3(1., .98, .88);
          vec2 pb = vec2(vP.x, (vP.y + .02) * .88);
          float rb = length(pb);
          float bulb = 1. - smoothstep(.18, .27, rb);
          float hot = 1. - smoothstep(0., .20, rb);
          float gIn = exp(-r * r * 11.) * vPulse;
          float gOut = pow(max(0., 1. - r), 2.55) * vPulse;
          float aHalo = (gIn * .32 + gOut * .18) * (1. - uNuit * .86);
          vec3 rgbHalo = mix(col, warm, gIn * (.24 + .12 * uNuit)) * (gIn * (.54 + .30 * uNuit) + gOut * (.26 + .24 * uNuit));
          vec3 rgbBulb = mix(col * 1.10, warm, .22 + .72 * hot * hot) * (.92 + .16 * vPulse);
          gl_FragColor = vec4(mix(rgbHalo, rgbBulb, bulb) + rgbHalo * bulb * .15, clamp(bulb + aHalo * (1. - bulb), 0., 1.));
        }`
    }));
    const ampGeo = S.garder(new T.PlaneGeometry(2, 2));
    const idxA = attaches.length - 1, idxB = 0;
    const attA = attaches[idxA], attB = attaches[idxB];
    let cadre = [attA, attB], acteursLanternes = [];
    S.lieu?.("lanternes", () => [...cadre.flatMap((p) => [p, new T.Vector3(p.x, 0, p.z)]), ...acteursLanternes.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z])], false, { recul: 11.5, hauteur: 6.8, hauteurLibre: 12, angle: 0 });
    let pose = false, banniere;
    const anneeBanniere = () => {
      const d = S.date?.() || /* @__PURE__ */ new Date();
      return String(d.getFullYear() + (d.getMonth() === 11 ? 1 : 0));
    };
    const creerBanniere = () => {
      const toile = document.createElement("canvas");
      toile.width = 1024;
      toile.height = 256;
      const x = toile.getContext("2d");
      const grad = x.createLinearGradient?.(0, 0, 0, 256);
      if (grad?.addColorStop) {
        grad.addColorStop(0, "#13264d");
        grad.addColorStop(0.5, "#1d3d78");
        grad.addColorStop(1, "#112244");
      }
      x.fillStyle = grad || "#19356a";
      x.fillRect(0, 0, 1024, 256);
      x.strokeStyle = "#f4cb54";
      x.lineWidth = 10;
      x.strokeRect(14, 14, 996, 228);
      x.strokeStyle = "rgba(255, 232, 150, 0.55)";
      x.lineWidth = 3;
      x.strokeRect(28, 28, 968, 200);
      const etoile = (cx, cy, r) => {
        x.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.44 : r;
          i ? x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
        }
        x.closePath();
        x.fill();
      };
      x.fillStyle = "#ffe074";
      etoile(135, 128, 34);
      etoile(889, 128, 34);
      x.fillStyle = "rgba(255, 236, 168, 0.85)";
      etoile(215, 76, 14);
      etoile(215, 180, 14);
      etoile(809, 76, 14);
      etoile(809, 180, 14);
      const texte = anneeBanniere();
      const pol = (() => {
        try {
          const v = typeof getComputedStyle === "function" && document?.documentElement ? getComputedStyle(document.documentElement).getPropertyValue("--pcv-police").trim() : "";
          if (v) return v;
        } catch (_) {
        }
        return "'Nunito', 'Motiva Sans', 'Noto Sans CJK JP', 'Noto Sans CJK SC', 'Noto Sans CJK KR', 'Source Han Sans', sans-serif";
      })();
      const peindreAnnee = () => {
        x.font = `900 164px ${pol}`;
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.lineJoin = "round";
        x.lineWidth = 14;
        x.strokeStyle = "#0b1530";
        x.strokeText(texte, 512, 134);
        const tGrad = x.createLinearGradient?.(0, 56, 0, 204);
        if (tGrad?.addColorStop) {
          tGrad.addColorStop(0, "#fff5ba");
          tGrad.addColorStop(0.55, "#ffd44c");
          tGrad.addColorStop(1, "#e8a522");
        }
        x.fillStyle = tGrad || "#ffd44c";
        x.fillText(texte, 512, 134);
      };
      peindreAnnee();
      const tex = S.garder(new T.CanvasTexture(toile));
      tex.colorSpace = T.SRGBColorSpace;
      try {
        document.fonts?.load?.("900 164px Nunito")?.then?.(() => {
          if (!S.detruit?.()) {
            peindreAnnee();
            tex.needsUpdate = true;
          }
        });
      } catch (_) {
      }
      const geo = S.garder(new T.PlaneGeometry(largBanniere, hautBanniere, 24, 6));
      const pp = geo.attributes.position;
      for (let i = 0; i < pp.count; i++) {
        const px = pp.getX(i), py = pp.getY(i), u = px / largBanniere + 0.5, v = py / hautBanniere + 0.5;
        const affaisse = -(0.045 + 0.065 * (1 - v)) * (1 - (2 * u - 1) ** 2);
        const pli = 0.038 * Math.sin(u * Math.PI * 7) * (1 - v * 0.55) + 0.022 * Math.sin(u * Math.PI) * (1 - v);
        pp.setXYZ(i, px, py + affaisse, pli);
      }
      geo.computeVertexNormals();
      const mat = S.garder(new T.MeshLambertMaterial({ name: "pcv-lanterne", map: tex, emissiveMap: tex, emissive: new T.Color(16770216), emissiveIntensity: 0.35, side: T.DoubleSide, fog: false }));
      const m = ajouter(new T.Mesh(geo, mat));
      m.onBeforeRender = () => {
        mat.emissiveIntensity = S.nuit?.() ? 0.64 : 0.16;
      };
      m.position.copy(attA).lerp(attB, 0.5);
      m.position.y = hauteur - K.fleche - hautBanniere / 2 + 0.04;
      m.rotation.y = Math.atan2(-(attB.z - attA.z), attB.x - attA.x);
      return m;
    };
    const construire = () => {
      if (pose) return;
      pose = true;
      S.retirerGuirlandeNoel?.();
      for (let i = 0; i < attaches.length; i++) {
        const a = attaches[i], b = attaches[(i + 1) % attaches.length], points = [];
        for (let j = 0; j <= segments; j++) {
          const t = j / segments;
          points.push(a.clone().lerp(b, t).add(new T.Vector3(0, -K.fleche * 4 * t * (1 - t), 0)));
        }
        const groupe = ajouter(new T.Group());
        fils.push(groupe);
        groupe.add(new T.Mesh(S.garder(new T.TubeGeometry(new T.CatmullRomCurve3(points), segments, 0.012, 4, false)), filMat));
        const ampoules = new T.InstancedMesh(ampGeo, ampMat, segments - 1), matrice = new T.Matrix4();
        ampoules.frustumCulled = false;
        ampoules.renderOrder = 4;
        ampoules.onBeforeRender = majAmp;
        ampoules.raycast = () => {
        };
        for (let j = 1; j < segments; j++) {
          const t = j / segments;
          if (i === idxA && t > 0.3 && t < 0.7) ampoules.setMatrixAt(j - 1, matrice.makeScale(0, 0, 0));
          else ampoules.setMatrixAt(j - 1, matrice.makeTranslation(points[j].x, points[j].y - 0.06, points[j].z));
        }
        ampoules.instanceMatrix.needsUpdate = true;
        groupe.add(ampoules);
      }
      banniere = creerBanniere();
    };
    const retirer = () => {
      for (const o of objets) {
        o.removeFromParent();
        const i = S.objets.indexOf(o);
        if (i >= 0) S.objets.splice(i, 1);
      }
      objets.length = fils.length = 0;
      pose = false;
    };
    const decorReveillonVisible = () => {
      const s = S.saison?.() || "noel";
      if (s === "noel") return true;
      if (s !== "hiver") return false;
      const d = S.date?.();
      return !!d && d.getMonth() === 0 && d.getDate() < 5;
    };
    S.chaque(() => {
      if (!pose) return true;
      if (decorReveillonVisible()) return true;
      retirer();
      return false;
    });
    return {
      poserResultat: () => {
        if ((S.saison?.() || "noel") === "noel") S.deneigerInstant?.();
        S.retirerCadeauxReveillon?.();
        construire();
      },
      jouer: async () => {
        retirer();
        const zonesDeb = S.zonesDeneigement?.();
        if (zonesDeb?.length) cadre = zonesDeb.map(([x, z]) => new T.Vector3(x, 1.4, z));
        await S.deneigement?.();
        if (S.detruit()) return;
        construire();
        fils.forEach((o) => {
          o.visible = false;
        });
        banniere.visible = false;
        const nbPose = Math.min(2, attaches.length);
        cadre = [attaches[0], attaches[1], attaches[Math.min(2, attaches.length - 1)]];
        const miis = [U.proche(attaches[0].x, attaches[0].z), U.proche(attaches[1].x, attaches[1].z)].filter(Boolean);
        acteursLanternes = miis;
        const echelle = ajouter(new T.Group()), bois = S.garder(new T.MeshBasicMaterial({ color: K.or ?? K.couleur }));
        try {
          const barre = (w, h, x, y) => {
            const m = new T.Mesh(S.garder(new T.BoxGeometry(w, h, 0.065)), bois);
            m.position.set(x, y, 0);
            echelle.add(m);
          };
          for (const cote of [-1, 1]) barre(0.06, hauteur, cote * 0.24, hauteur / 2);
          for (let y = 0.25; y < hauteur; y += 0.3) barre(0.48, 0.045, 0, y);
          for (let i = 0; i < nbPose; i++) {
            if (S.detruit()) break;
            const p = attaches[i];
            echelle.position.set(p.x, U.haut(p.x, p.z), p.z + 0.35);
            echelle.rotation.x = -0.12;
            await Promise.all(miis.map((f2, j) => S.marcher(f2.m, U.V(p.x + j * 0.7, p.z + 0.6), { vitesse: 1.25 })));
            const f = miis[0];
            if (f) {
              S.tourner(f.m, p);
              f.m.jouer("deposer", { fondu: 0.15 });
              await U.anim(0.65, (q) => {
                f.m.objet.position.y = Math.sin(q * Math.PI / 2) * montee;
              });
            }
            fils[i].visible = true;
            S.son?.("poser");
            await S.attendre(0.25);
            if (f) await U.anim(0.65, (q) => {
              f.m.objet.position.y = (1 - S.lisse(q)) * montee;
            });
          }
          if (S.detruit()) return;
          S.fonduScene?.(true);
          await S.attendre(0.7);
          fils.forEach((o) => {
            o.visible = true;
          });
          S.retirerCadeauxReveillon?.();
          cadre = [attA, attB];
          const pB = banniere.position;
          echelle.position.set(pB.x, U.haut(pB.x, pB.z), pB.z + 0.35);
          miis.forEach((f, j) => {
            f.m.objet.position.set(pB.x + (j ? 0.85 : -0.85), 0, pB.z + 0.75);
            S.tourner(f.m, pB);
          });
          S.fonduScene?.(false);
          await S.attendre(0.65);
          if (miis[0]) {
            S.tourner(miis[0].m, pB);
            miis[0].m.jouer("deposer", { fondu: 0.15 });
            await U.anim(0.65, (q) => {
              miis[0].m.objet.position.y = S.lisse(q) * montee;
            });
          }
          banniere.visible = true;
          S.son?.("poser");
          await S.attendre(0.5);
          if (miis[0]) await U.anim(0.65, (q) => {
            miis[0].m.objet.position.y = (1 - S.lisse(q)) * montee;
          });
          echelle.removeFromParent();
          for (const f of miis) {
            S.tourner(f.m, pB);
            f.m.jouer("applaudir", { fondu: 0.15 });
          }
          await S.attendre(1.6);
        } finally {
          S.fonduScene?.(false);
          echelle.removeFromParent();
          acteursLanternes = [];
          for (const f of miis) U.libererMii(f);
        }
      }
    };
  });
  window.__pcvNoelScenes.ajouter("tempete", (S) => {
    const U = outils(S);
    const IGLOO_AZ = 0.5;
    const zonesADeblair = () => {
      const p = S.reperes?.get("patinoire"), ig = S.reperes?.get("igloo");
      const px = p?.x ?? S.relief.lac.x, pz = p?.z ?? S.relief.lac.z, pr = S.relief.lac.rx * 1.25;
      const ix = (ig?.x ?? S.relief.igloo.x) + Math.sin(IGLOO_AZ) * 1.6, iz = (ig?.z ?? S.relief.igloo.z) + Math.cos(IGLOO_AZ) * 1.6;
      return [[px, pz, pr], [ix, iz, 1.15]];
    };
    S.lieu?.("tempete", () => [[-14, -7], [14, -7], [-14, 9], [14, 9]], false, { recul: 26, hauteur: 16, hauteurLibre: 22, angle: 0, marge: 2 });
    const jourTempeteHiver = (d) => d.getMonth() === 0 && d.getDate() >= 2 && d.getDate() <= 24 && ((d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) * 2654435761 >>> 0) % 4 === 0;
    const appliquerJour = () => {
      const d = S.date(), m = d.getMonth(), j = d.getDate();
      if (m === 11 && j === 29) S.tempete?.(1, false, 1);
      else if (m === 11 && j === 30) S.tempete?.(1, false, 0);
      else if (m === 11 && j > 30 || m === 0 && j === 1) S.tempete?.(0, true, 0);
      else if (jourTempeteHiver(d)) S.tempete?.(0.85, false, 0.85);
      else S.tempete?.(0, true, 0);
    };
    const deneigerInstant = () => {
      for (const [x, z, r] of zonesADeblair()) S.deneiger?.(x, z, r, 1);
      S.tempete?.(0, true, 0);
    };
    const deneiger = async () => {
      const lieux = zonesADeblair(), pf = U.poudre();
      let faitTotal = 0;
      const totalEtapes = lieux.length * 4;
      await Promise.all(lieux.map(async ([x, z, r]) => {
        const f = U.proche(x, z + r + 0.7);
        if (!f) {
          S.deneiger?.(x, z, r, 1);
          faitTotal += 4;
          return;
        }
        try {
          const etapes = 4;
          for (let i = 1; i <= etapes; i++) {
            if (S.detruit()) return;
            const a = ((i - 1) / etapes - 0.3) * Math.PI * 0.75;
            const poste = U.V(x + Math.sin(a) * (r + 0.65), z + Math.cos(a) * (r + 0.65));
            await S.marcher(f.m, poste, { vitesse: 1.05 });
            S.tourner(f.m, U.V(x, z));
            f.m.jouer("balayer", { fondu: 0.2 });
            S.son?.("glisse");
            await U.anim(0.95, (q) => {
              if (Math.random() < 0.35) pf.emettre(U.V(x + Math.sin(a) * r * 0.4, z + Math.cos(a) * r * 0.4, U.haut(x, z) + 0.05), U.V(Math.sin(a) * 0.5, Math.cos(a) * 0.5), 2, 0.7);
            });
            S.deneiger?.(x, z, r, i / etapes);
            faitTotal++;
            S.tempete?.(Math.max(0, 1 - faitTotal / totalEtapes), false, 0);
          }
          f.m.jouer("content", { fondu: 0.18 });
          await S.attendre(0.9);
        } finally {
          U.libererMii(f);
        }
      }));
      S.tempete?.(0, true, 0);
    };
    S.deneigement = deneiger;
    S.deneigerInstant = deneigerInstant;
    S.zonesDeneigement = zonesADeblair;
    let faite = false;
    return {
      poserResultat: () => {
        if (faite) return;
        faite = true;
        appliquerJour();
      },
      jouer: async () => {
        faite = true;
        S.tempete?.(0, true, 0);
        await U.anim(8, (k) => S.tempete?.(S.lisse(k)));
        S.tempete?.(1, false, 1);
      },
      preparer: () => {
        if (faite) return;
        const d = S.date(), m = d.getMonth(), j = d.getDate();
        if (m === 11 && j >= 29 || m === 0 && (j === 1 || jourTempeteHiver(d))) {
          faite = true;
          appliquerJour();
        }
      }
    };
  });
  window.__pcvNoelScenes.ajouter("patinoire", (S) => {
    const { T } = S, U = outils(S);
    const CX = S.relief.lac.x, CZ = S.relief.lac.z, RX = S.relief.lac.rx, RZ = S.relief.lac.rz;
    const R_GLACE = RX * 1.18;
    let acteursPatinoire = [];
    S.lieu?.("patinoire", () => [[CX - RX * 1.15, CZ - RZ * 0.95], [CX + RX * 1.15, CZ + RZ * 1.15], ...acteursPatinoire.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z])], false, { recul: 10.4, hauteur: 6.5, hauteurLibre: 11.5, angle: 0.18, marge: 1.5 });
    const contour = (a) => {
      const k = 1 + 0.1 * Math.cos(a * 2 - 0.4) + 0.06 * Math.sin(a * 3);
      return [Math.cos(a) * RX * k, Math.sin(a) * RZ * k];
    };
    const texGlace = () => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 256;
      const x = cv.getContext("2d");
      const g = x.createRadialGradient(128, 128, 10, 128, 128, 128);
      g.addColorStop(0, "#8ad4f7");
      g.addColorStop(0.62, "#b5e4fc");
      g.addColorStop(0.88, "#dcf2fd");
      g.addColorStop(1, "#f2f8fd");
      x.fillStyle = g;
      x.fillRect(0, 0, 256, 256);
      x.save();
      x.translate(128, 128);
      x.rotate(-0.45);
      x.fillStyle = "rgba(255,255,255,.35)";
      x.fillRect(-150, -48, 300, 22);
      x.fillStyle = "rgba(255,255,255,.22)";
      x.fillRect(-150, 10, 300, 12);
      x.restore();
      x.strokeStyle = "rgba(255,255,255,.52)";
      x.lineWidth = 1.5;
      for (const [cx, cy, r, a0, a1] of [[112, 122, 66, 0.2, 2], [146, 134, 54, 2.3, 4.5], [126, 118, 42, -0.5, 1.3], [116, 148, 50, 3.3, 5.2], [136, 112, 32, 0.8, 2.7]]) {
        x.beginPath();
        x.arc(cx, cy, r, a0, a1);
        x.stroke();
      }
      return S.garder(new T.CanvasTexture(cv));
    };
    const texEau = () => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 128;
      const x = cv.getContext("2d");
      const g = x.createRadialGradient(64, 64, 8, 64, 64, 64);
      g.addColorStop(0, "#102b3d");
      g.addColorStop(0.7, "#1a425b");
      g.addColorStop(0.92, "#2c5f7a");
      g.addColorStop(1, "#4c7b91");
      x.fillStyle = g;
      x.fillRect(0, 0, 128, 128);
      return S.garder(new T.CanvasTexture(cv));
    };
    const construire = () => {
      S.zoneCamera?.(CX, CZ, 0.4);
      S.deblayer?.(CX, CZ, RX * 1.25);
      const grp = new T.Group();
      const yIce = U.haut(CX, CZ) + 0.035;
      grp.position.set(CX, yIce, CZ);
      const sh = new T.Shape();
      const N = 44;
      for (let i = 0; i <= N; i++) {
        const [px, pz] = contour(i / N * Math.PI * 2);
        i ? sh.lineTo(px, -pz) : sh.moveTo(px, -pz);
      }
      const gGlace = S.garder(new T.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.04, bevelSegments: 2 }));
      gGlace.rotateX(-Math.PI / 2);
      gGlace.translate(0, -0.04, 0);
      const pp = gGlace.attributes.position, uv = new Float32Array(pp.count * 2);
      for (let i = 0; i < pp.count; i++) {
        uv[i * 2] = pp.getX(i) / (RX * 2.2) + 0.5;
        uv[i * 2 + 1] = pp.getZ(i) / (RZ * 2.2) + 0.5;
      }
      gGlace.setAttribute("uv", new T.BufferAttribute(uv, 2));
      const mEau = S.phong({ vertexColors: false, map: texEau(), specular: 10079487, shininess: 85, emissive: 464934, transparent: true, opacity: 0 });
      const eauMesh = new T.Mesh(gGlace, mEau);
      eauMesh.position.y = -4e-3;
      eauMesh.raycast = () => {
      };
      const mGlace = S.phong({ vertexColors: false, map: texGlace(), specular: 16777215, shininess: 145, emissive: 1456214, transparent: true, opacity: 0 });
      const glace = new T.Mesh(gGlace, mGlace);
      glace.raycast = () => {
      };
      grp.add(glace, eauMesh);
      U.ajouter(grp);
      const debut = S.C.obstacles.length;
      S.solide(CX, CZ, R_GLACE);
      S.repere("patinoire", grp, R_GLACE, S.C.obstacles.slice(debut));
      return { grp, glace, eauMesh, yIce };
    };
    let pose = false, lac = null, forceGlace = false, dernierCle = "";
    const evolution = () => {
      const d = S.date(), m = d.getMonth();
      if (m !== 11 && m !== 0) return { eau: 0, gel: 0 };
      const jour = m === 0 ? 32 : d.getDate() + (d.getHours() + d.getMinutes() / 60) / 24;
      return { eau: Math.max(0, Math.min(1, (jour - 23) / 2)), gel: Math.max(0, Math.min(1, (jour - 25) / 3)) };
    };
    const appliquer = (eau, gel) => {
      const cle = `${Math.round(eau * 200)}:${Math.round(gel * 200)}`;
      if (lac && cle === dernierCle) return;
      if (!lac && eau <= 0 && gel <= 0) return;
      if (!lac) lac = construire();
      dernierCle = cle;
      const eK = S.lisse(eau), gK = S.lisse(gel);
      const scEau = 0.55 + 0.45 * eK;
      lac.grp.scale.set(scEau, 1, scEau);
      lac.eauMesh.visible = gK < 1 && eK > 0;
      lac.eauMesh.material.opacity = eK * 0.92 * (1 - gK * 0.8);
      lac.glace.visible = gK > 0;
      lac.glace.scale.set(0.86 + 0.14 * gK, 1, 0.86 + 0.14 * gK);
      const tr = gK < 1;
      if (lac.glace.material.transparent !== tr) {
        lac.glace.material.transparent = tr;
        lac.glace.material.needsUpdate = true;
      }
      lac.glace.material.opacity = gK;
      lac.glace.material.shininess = 70 + gK * 75;
    };
    const actualiser = () => {
      const { eau, gel } = forceGlace ? { eau: 1, gel: 1 } : evolution();
      appliquer(eau, gel);
    };
    const poserSurGlace = (m, x, y, z, cap, penche = 0, lisserRoulis = null, capDirect = false) => {
      m.objet.position.set(x, y, z);
      const r = lisserRoulis ? lisserRoulis(penche) : penche;
      m.roulis = r;
      m.objet.rotation.z = r;
      if (capDirect || m.cap == null) U.viser(m, cap);
      else {
        const k = 1 - Math.exp(-Math.max(1e-3, S.dt()) * 9);
        m.cap = m.capVise = S.versCap(m.cap, cap, k);
      }
    };
    return {
      preparer: actualiser,
      maj: actualiser,
      poserResultat: () => {
        pose = true;
        forceGlace = true;
        actualiser();
      },
      jouer: async () => {
        pose = true;
        const depart = forceGlace ? { eau: 1, gel: 1 } : evolution();
        appliquer(Math.max(0.85, depart.eau), Math.max(0.35, depart.gel));
        const { yIce } = lac;
        const bord1 = U.V(CX - R_GLACE - 0.45, CZ + 0.65), bord2 = U.V(CX + R_GLACE + 0.45, CZ + 0.55);
        const f1 = U.proche(bord1.x, bord1.z), f2 = U.proche(bord2.x, bord2.z);
        if (!f1) {
          forceGlace = true;
          actualiser();
          return;
        }
        acteursPatinoire = f2 ? [f1, f2] : [f1];
        const m1 = f1.m, m2 = f2?.m, ySurf = yIce + 0.022;
        const lissR1 = U.lisseur(6.5), lissR2 = U.lisseur(6.5);
        lissR1(0);
        lissR2(0);
        let et = null;
        try {
          const c1 = m1.objet.position.distanceTo(bord1) > 4.5, c2 = m2 && m2.objet.position.distanceTo(bord2) > 4.5;
          await Promise.all([S.marcher(m1, bord1, { vitesse: 1.05, courir: c1 }), m2 ? S.marcher(m2, bord2, { vitesse: 1.05, courir: c2 }) : null]);
          S.tourner(m1, U.V(CX, CZ));
          m1.jouer("balayer", { fondu: 0.14 });
          if (m2) {
            S.tourner(m2, U.V(CX, CZ));
            m2.jouer("repos", { fondu: 0.15 });
          }
          const pf = U.poudre();
          et = S.etincelles?.();
          S.son?.("glisse");
          const e0 = Math.max(0.85, depart.eau), g0 = Math.max(0.35, depart.gel);
          await U.anim(1.7, (q) => {
            const k = S.lisse(q);
            appliquer(e0 + (1 - e0) * k, g0 + (1 - g0) * k);
            if (Math.random() < 0.35) {
              const a = q * Math.PI * 5, [px, pz] = contour(a);
              pf.emettre(U.V(CX + px * 0.85, CZ + pz * 0.85, yIce + 0.04), U.V(px * 0.3, pz * 0.3), 2, 0.65);
              et?.emettre(U.V(CX + px * 0.55, CZ + pz * 0.55, yIce + 0.12));
            }
          });
          forceGlace = true;
          actualiser();
          S.son?.("poser");
          for (const f of [f1, f2]) if (f) {
            f.m.jouer("frotter", { fondu: 0.14 });
            S.patins?.(f, true);
          }
          await S.attendre(0.9);
          const y01 = U.yMii(f1), y02 = f2 ? U.yMii(f2) : ySurf;
          const p01 = m1.objet.position.clone(), p02 = m2?.objet.position.clone();
          const in1 = [CX - RX * 0.58, CZ + 0.1], in2 = [CX + RX * 0.58, CZ - 0.1];
          m1.horsNeige = true;
          m1.objet.position.y = y01;
          U.synchroniser(f1);
          m1.jouer("marcher", { fondu: 0.14 });
          if (m2) {
            m2.horsNeige = true;
            m2.objet.position.y = y02;
            U.synchroniser(f2);
            m2.jouer("marcher", { fondu: 0.14 });
          }
          await U.anim(0.75, (q) => {
            const k = S.lisse(q);
            poserSurGlace(m1, p01.x + (in1[0] - p01.x) * k, y01 + (ySurf - y01) * k, p01.z + (in1[1] - p01.z) * k, U.cap(in1[0] - p01.x, in1[1] - p01.z), 0, lissR1);
            if (m2) poserSurGlace(m2, p02.x + (in2[0] - p02.x) * k, y02 + (ySurf - y02) * k, p02.z + (in2[1] - p02.z) * k, U.cap(in2[0] - p02.x, in2[1] - p02.z), 0, lissR2);
          });
          m1.sens = 1;
          m1.jouer("pencher", { fondu: 0.22 });
          if (m2) {
            m2.sens = -1;
            m2.jouer("pencher", { fondu: 0.22 });
          }
          S.son?.("glisse");
          let tombe = false, assis = false, chute0 = null, pos1Fin = [in1[0], in1[1]], pos2Fin = [in2[0], in2[1]], cap1Fin = null;
          const a1Start = Math.atan2(in1[1] - CZ, in1[0] - CX);
          const a2Start = Math.atan2(in2[1] - CZ, in2[0] - CX);
          await U.anim(6, (q) => {
            if (q < 0.72) {
              const u = q / 0.72, a1 = a1Start + u * Math.PI * 2.15;
              const x1 = CX + Math.cos(a1) * RX * 0.58, z1 = CZ + Math.sin(a1) * RZ * 0.56;
              const cap1 = U.cap(-Math.sin(a1) * RX, Math.cos(a1) * RZ);
              const env = S.lisse(Math.min(1, u / 0.14)) * (1 - 0.35 * S.lisse(Math.max(0, (u - 0.85) / 0.15)));
              const bal = (0.16 + Math.sin(q * 22) * 0.06) * env;
              poserSurGlace(m1, x1, ySurf, z1, cap1, bal, lissR1);
              pos1Fin = [x1, z1];
              cap1Fin = m1.cap;
              if (Math.random() < 0.22) pf.emettre(U.V(x1, z1, ySurf + 0.02), U.V(Math.sin(a1) * 0.3, -Math.cos(a1) * 0.3), 1, 0.45);
            } else {
              const u = S.lisse((q - 0.72) / 0.28);
              const x1 = pos1Fin[0] + (CX - 0.65 - pos1Fin[0]) * u, z1 = pos1Fin[1] + (CZ + 0.55 - pos1Fin[1]) * u;
              const baseCap = cap1Fin ?? 0;
              const capVers2 = U.cap(pos2Fin[0] - x1, pos2Fin[1] - z1);
              const enTour = u < 0.75;
              const cap1 = enTour ? baseCap + u / 0.75 * Math.PI * 2 : capVers2;
              poserSurGlace(m1, x1, ySurf, z1, cap1, (1 - u) * 0.09, lissR1, enTour);
              if (enTour && Math.random() < 0.3) et?.emettre(U.V(x1, z1, ySurf + 0.15));
            }
            if (!m2) return;
            if (q < 0.52) {
              const u = q / 0.52, a2 = a2Start + u * Math.PI * 1.45;
              const x2 = CX + Math.cos(a2) * RX * 0.56, z2 = CZ + Math.sin(a2) * RZ * 0.54;
              const cap2 = U.cap(-Math.sin(a2) * RX, Math.cos(a2) * RZ);
              const env = S.lisse(Math.min(1, u / 0.18));
              const bal = (0.15 + Math.sin(q * 22 + Math.PI) * 0.06) * env;
              poserSurGlace(m2, x2, ySurf, z2, cap2, bal, lissR2);
              pos2Fin = [x2, z2];
              if (Math.random() < 0.22) pf.emettre(U.V(x2, z2, ySurf + 0.02), U.V(Math.sin(a2) * 0.3, -Math.cos(a2) * 0.3), 1, 0.45);
            } else if (q < 0.74) {
              if (!tombe) {
                tombe = true;
                const aC = a2Start + Math.PI * 1.45, tx = -Math.sin(aC) * RX, tz = Math.cos(aC) * RZ, tl = Math.hypot(tx, tz) || 1;
                const capC = m2.cap ?? U.cap(tx, tz);
                let ex = pos2Fin[0] + tx / tl * 1.15, ez = pos2Fin[1] + tz / tl * 1.15;
                const er = Math.hypot((ex - CX) / (RX * 0.76), (ez - CZ) / (RZ * 0.76));
                if (er > 1) {
                  ex = CX + (ex - CX) / er;
                  ez = CZ + (ez - CZ) / er;
                }
                chute0 = { x0: pos2Fin[0], z0: pos2Fin[1], x1: ex, z1: ez, cap0: capC };
                m2.enAir = false;
                m2.sensChute = -1;
                m2.jouer("tomber", { fondu: 0.14, redemarrer: true });
                S.son?.("rate");
                pf.emettre(U.V(chute0.x0, chute0.z0, ySurf + 0.04), U.V(tx / tl * 0.6, tz / tl * 0.6), 8, 0.9);
              }
              const u = (q - 0.52) / 0.22, frein = 1 - (1 - u) * (1 - u);
              const x2 = chute0.x0 + (chute0.x1 - chute0.x0) * frein, z2 = chute0.z0 + (chute0.z1 - chute0.z0) * frein;
              poserSurGlace(m2, x2, ySurf, z2, chute0.cap0 + frein * Math.PI * 0.85, 0, lissR2, true);
              pos2Fin = [x2, z2];
              if (u < 0.85 && Math.random() < 0.35) pf.emettre(U.V(x2, z2, ySurf + 0.03), U.V(0, 0), 1, 0.6);
            } else {
              if (!assis) {
                assis = true;
                m2.jouer("frotter", { fondu: 0.22 });
              }
              poserSurGlace(m2, pos2Fin[0], ySurf, pos2Fin[1], U.cap(CX - 0.65 - pos2Fin[0], CZ + 0.55 - pos2Fin[1]), 0, lissR2);
            }
          });
          m1.jouer("applaudir", { fondu: 0.22 });
          await U.anim(0.35, () => {
            poserSurGlace(m1, m1.objet.position.x, ySurf, m1.objet.position.z, m1.capVise ?? m1.cap ?? 0, 0, lissR1);
            if (m2) poserSurGlace(m2, m2.objet.position.x, ySurf, m2.objet.position.z, m2.capVise ?? m2.cap ?? 0, 0, lissR2);
          });
          await S.attendre(0.95);
          if (m2) {
            m2.jouer("repos", { fondu: 0.22 });
            await S.attendre(0.45);
          }
          const fin1 = m1.objet.position.clone(), fin2 = m2?.objet.position.clone();
          const rive1 = [CX - RX * 0.84, CZ + 0.38], rive2 = [CX + RX * 0.84, CZ + 0.32];
          m1.sens = 1;
          m1.jouer("pencher", { fondu: 0.2 });
          if (m2) {
            m2.sens = -1;
            m2.jouer("pencher", { fondu: 0.2 });
          }
          S.son?.("glisse");
          await U.anim(1.15, (q) => {
            const k = S.lisse(q), env = Math.sin(q * Math.PI);
            const x1 = fin1.x + (rive1[0] - fin1.x) * k, z1 = fin1.z + (rive1[1] - fin1.z) * k;
            poserSurGlace(m1, x1, ySurf, z1, U.cap(rive1[0] - fin1.x, rive1[1] - fin1.z), 0.11 * env, lissR1);
            if (Math.random() < 0.2) pf.emettre(U.V(x1, z1, ySurf + 0.02), U.V(0, 0), 1, 0.4);
            if (m2) {
              const x2 = fin2.x + (rive2[0] - fin2.x) * k, z2 = fin2.z + (rive2[1] - fin2.z) * k;
              poserSurGlace(m2, x2, ySurf, z2, U.cap(rive2[0] - fin2.x, rive2[1] - fin2.z), -0.11 * env, lissR2);
            }
          });
          const yOut1 = U.haut(bord1.x, bord1.z), yOut2 = U.haut(bord2.x, bord2.z);
          const dMarche1 = Math.hypot(bord1.x - rive1[0], bord1.z - rive1[1]);
          const dMarche2 = Math.hypot(bord2.x - rive2[0], bord2.z - rive2[1]);
          const durMarche = Math.max(0.75, Math.max(dMarche1, dMarche2) / 1.05);
          m1.jouer("marcher", { fondu: 0.18, vitesse: Math.max(0.7, dMarche1 / (durMarche * 0.66 * (m1.taille || 1))) });
          if (m2) m2.jouer("marcher", { fondu: 0.18, vitesse: Math.max(0.7, dMarche2 / (durMarche * 0.66 * (m2.taille || 1))) });
          await U.anim(durMarche, (q) => {
            const k = S.lisse(q);
            poserSurGlace(m1, rive1[0] + (bord1.x - rive1[0]) * k, ySurf + (yOut1 - ySurf) * k, rive1[1] + (bord1.z - rive1[1]) * k, U.cap(bord1.x - rive1[0], bord1.z - rive1[1]), 0, lissR1);
            if (m2) poserSurGlace(m2, rive2[0] + (bord2.x - rive2[0]) * k, ySurf + (yOut2 - ySurf) * k, rive2[1] + (bord2.z - rive2[1]) * k, U.cap(bord2.x - rive2[0], bord2.z - rive2[1]), 0, lissR2);
          });
          for (const f of [f1, f2]) if (f) {
            f.m.horsNeige = false;
            f.m.objet.position.y = 0;
            f.m.roulis = 0;
            f.m.objet.rotation.z = 0;
            f.m.jouer("frotter", { fondu: 0.16 });
            S.patins?.(f, false);
          }
          await S.attendre(0.45);
          for (const f of [f1, f2]) if (f) f.m.jouer("content", { fondu: 0.18 });
          await S.attendre(0.65);
        } finally {
          et?.finir();
          for (const f of [f1, f2]) if (f) {
            f.m.horsNeige = false;
            f.m.objet.position.y = 0;
            f.m.roulis = 0;
            f.m.objet.rotation.z = 0;
            S.patins?.(f, false);
          }
          acteursPatinoire = [];
          U.libererMii(f1);
          U.libererMii(f2);
        }
      }
    };
  });
  window.__pcvNoelScenes.ajouter("jouets", (S) => {
    const { T } = S, U = outils(S);
    const ANGLES = [-0.68, -0.16, 0.58], TAILLE_BOITE = 0.56;
    const PAPIERS_OUV = [[14232370, 16106818], [3112928, 16777215], [3450963, 14232370]];
    let placesCache = null, acteursCadrage = [];
    const bienVisible = (x, z) => [[0, 0], [0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].every(([ox, oz]) => !S.C?.invisible?.(x + ox, z + oz));
    const calculerPlaces = () => {
      const pret = (S.C?.tuiles?.()?.length ?? 1) > 0;
      if (placesCache && pret) return placesCache;
      const s = S.sapin?.();
      let pts;
      if (s) {
        const R = Math.max(S.rayonSapin?.() || 3.1, 3.1) + 1.15;
        pts = ANGLES.map((a) => [s[0] + Math.sin(a) * R, s[1] + Math.cos(a) * R]);
      } else pts = [[-1.8, 2.6], [0.5, 3], [2.4, 2.3]];
      let dx = 0, dz = 0;
      if (pts.some(([x, z]) => !bienVisible(x, z))) {
        for (let d = 0.4; d <= 3.2 && pts.some(([x, z]) => !bienVisible(x + dx, z + dz)); d += 0.4)
          for (let k = 0; k < 16; k++) {
            const a = k / 16 * Math.PI * 2, ux = Math.sin(a) * d, uz = Math.cos(a) * d;
            if (pts.every(([x, z]) => bienVisible(x + ux, z + uz) && (!s || Math.hypot(x + ux - s[0], z + uz - s[1]) < 7.2))) {
              dx = ux;
              dz = uz;
              break;
            }
          }
      }
      const res = pts.map(([x, z], i) => S.reserverCadeau("jouets" + i, x + dx, z + dz, TAILLE_BOITE * 1.4));
      if (pret) placesCache = res;
      return res;
    };
    const offrirCadeauxJoueur = () => {
      const gagnes = S.debloquerCadeauxNoel?.() || [];
      if (gagnes.length) {
        const msg = window.__pcvT?.("place.noel.cadeaux_gagnes");
        window.__pcvToast?.(msg && msg !== "place.noel.cadeaux_gagnes" ? msg : "Cadeaux de No\xEBl ajout\xE9s \xE0 la garde-robe !");
      }
    };
    S.lieu?.("jouets", () => {
      const pts = calculerPlaces();
      const vivants = acteursCadrage.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z]);
      return vivants.length ? [...pts, ...vivants] : pts;
    }, false, { recul: 8.5, hauteur: 5.5, hauteurLibre: 10.5, marge: 1.6, angle: 0 });
    const mBril = S.phong({ shininess: 85, specular: 6710886 });
    const mPapier = S.phong({ shininess: 38, specular: 3684408 });
    const Y_SOL = { ballon: 0.2, voiture: -5e-3, toupieDebout: 0, toupieCouchee: 0.085 };
    const faireBallon = () => {
      const g = S.garder(new T.SphereGeometry(0.22, 24, 14)), gg = g.index ? g.toNonIndexed() : g.clone();
      const p = gg.attributes.position, col = new Float32Array(p.count * 3), c = new T.Color();
      const Q = [15219515, 16251388, 3116008, 16251388, 16106550, 16251388];
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        if (Math.abs(y) > 0.185) c.setHex(16251388);
        else {
          const a = (Math.atan2(z, x) + Math.PI) / (Math.PI * 2);
          c.setHex(Q[Math.floor(a * 6) % 6]);
        }
        col.set([c.r, c.g, c.b], i * 3);
      }
      gg.setAttribute("color", new T.BufferAttribute(col, 3));
      S.garder(gg);
      const m = new T.Mesh(gg, mBril);
      m.raycast = () => {
      };
      return U.ajouter(m);
    };
    const faireVoiture = () => {
      const b = U.boiteRonde(0.28, 3), r = S.garder(new T.CylinderGeometry(0.095, 0.095, 0.075, 14).rotateZ(Math.PI / 2));
      const j = S.garder(new T.CylinderGeometry(0.05, 0.05, 0.082, 10).rotateZ(Math.PI / 2)), ph = S.garder(new T.SphereGeometry(0.042, 8, 6));
      const P = [
        [b, 14825528, S.M4(0, 0.14, 0, 0.34, 0.16, 0.54)],
        [b, 16250091, S.M4(0, 0.26, -0.03, 0.27, 0.14, 0.3)],
        [b, 7653109, S.M4(0, 0.25, 0.02, 0.285, 0.09, 0.24)],
        [ph, 16773296, S.M4(-0.1, 0.16, 0.26)],
        [ph, 16773296, S.M4(0.1, 0.16, 0.26)]
      ];
      for (const sx of [-0.17, 0.17]) for (const sz of [-0.15, 0.15]) P.push([r, 2764085, S.M4(sx, 0.095, sz)], [j, 16041274, S.M4(sx, 0.095, sz)]);
      const grp = new T.Group();
      grp.add(S.maillage(P, mBril));
      const gCle = S.garder(new T.TorusGeometry(0.055, 0.016, 6, 14)), gTige = S.garder(new T.CylinderGeometry(0.014, 0.014, 0.1, 8).rotateX(Math.PI / 2));
      const cle = S.maillage([[gTige, 15250746, S.M4(0, 0, -0.04)], [gCle, 15250746, S.M4(-0.045, 0, -0.1)], [gCle, 15250746, S.M4(0.045, 0, -0.1)]], mBril);
      cle.position.set(0, 0.2, -0.26);
      grp.add(cle);
      grp.userData.cle = cle;
      return U.ajouter(grp);
    };
    const faireToupie = () => {
      const pts = [
        new T.Vector2(0, 0),
        new T.Vector2(0.025, 0.03),
        new T.Vector2(0.12, 0.11),
        new T.Vector2(0.17, 0.17),
        new T.Vector2(0.15, 0.22),
        new T.Vector2(0.05, 0.25),
        new T.Vector2(0.032, 0.32),
        new T.Vector2(0.045, 0.36),
        new T.Vector2(0, 0.38)
      ];
      const g = S.garder(new T.LatheGeometry(pts, 20)), gg = g.index ? g.toNonIndexed() : g.clone();
      const p = gg.attributes.position, col = new Float32Array(p.count * 3), c = new T.Color();
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i);
        c.setHex(y < 0.07 ? 14267266 : y < 0.14 ? 2012053 : y < 0.2 ? 16105528 : y < 0.25 ? 15023421 : 15782568);
        col.set([c.r, c.g, c.b], i * 3);
      }
      gg.setAttribute("color", new T.BufferAttribute(col, 3));
      S.garder(gg);
      const m = new T.Mesh(gg, mBril);
      m.raycast = () => {
      };
      return U.ajouter(m);
    };
    const gBox = S.garder(new T.BoxGeometry(1, 1, 1)), gNoeud = S.garder(new T.TorusGeometry(0.11, 0.035, 8, 14)), gCoeur = S.garder(new T.SphereGeometry(0.05, 8, 6));
    const faireBoiteOuvrable = (x, z, [papier, ruban], s = TAILLE_BOITE) => {
      const ySol = U.haut(x, z), grp = new T.Group(), ecartRuban = 8e-3;
      grp.position.set(x, ySol, z);
      grp.add(S.maillage([[gBox, papier, S.M4(0, 0.015, 0, s, 0.03, s)]], mPapier));
      const pans = [];
      const defs = [
        { pos: [0, 0.02, s / 2], axe: "x", signe: 1, dim: [s, s, 0.028], rub: [s * 0.18, s + ecartRuban, 0.036] },
        { pos: [0, 0.02, -s / 2], axe: "x", signe: -1, dim: [s, s, 0.028], rub: [s * 0.18, s + ecartRuban, 0.036] },
        { pos: [s / 2, 0.02, 0], axe: "z", signe: -1, dim: [0.028, s, s], rub: [0.036, s + ecartRuban, s * 0.18] },
        { pos: [-s / 2, 0.02, 0], axe: "z", signe: 1, dim: [0.028, s, s], rub: [0.036, s + ecartRuban, s * 0.18] }
      ];
      for (const d of defs) {
        const piv = new T.Group();
        piv.position.set(...d.pos);
        piv.add(S.maillage([[gBox, papier, S.M4(0, s / 2, 0, ...d.dim)], [gBox, ruban, S.M4(0, s / 2, 0, ...d.rub)]], mPapier));
        grp.add(piv);
        pans.push({ piv, axe: d.axe, signe: d.signe });
      }
      const couv = new T.Group();
      couv.position.set(0, s + 0.04, 0);
      couv.add(S.maillage([
        [gBox, papier, S.M4(0, 0, 0, s * 1.08, 0.08, s * 1.08)],
        [gBox, ruban, S.M4(0, 6e-3, 0, s * 1.1, 0.09, s * 0.18)],
        [gBox, ruban, S.M4(0, 6e-3, 0, s * 0.18, 0.1, s * 1.1)],
        [gNoeud, ruban, S.M4(-0.07, 0.09, 0, s * 1.1, s * 1.1, s * 1.1, 0.5, 0, 0.3)],
        [gNoeud, ruban, S.M4(0.07, 0.09, 0, s * 1.1, s * 1.1, s * 1.1, -0.5, 0, -0.3)],
        [gCoeur, ruban, S.M4(0, 0.08, 0, s, s * 0.8, s)]
      ], mPapier));
      grp.add(couv);
      U.ajouter(grp);
      return { grp, pans, couv, s, ySol };
    };
    const retirerObjet = (o) => {
      if (!o) return;
      o.removeFromParent();
      const io = S.objets.indexOf(o);
      if (io >= 0) S.objets.splice(io, 1);
    };
    let pose = false, objsJouets = [], obsJouets = [];
    const retirerJouets = () => {
      for (const o of objsJouets) retirerObjet(o);
      for (const o of obsJouets) {
        const i = S.C.obstacles.indexOf(o);
        if (i >= 0) S.C.obstacles.splice(i, 1);
      }
      objsJouets = [];
      obsJouets = [];
      pose = false;
    };
    const poserResultat = () => {
      if (pose) return;
      pose = true;
      offrirCadeauxJoueur();
      const [POS_BAL, POS_VOIT, POS_TOUP] = calculerPlaces();
      const debutObs = S.C.obstacles.length;
      const b = faireBallon();
      b.position.set(POS_BAL[0], U.haut(POS_BAL[0], POS_BAL[1]) + Y_SOL.ballon, POS_BAL[1]);
      b.rotation.set(0.3, 0.7, 0.2);
      const v = faireVoiture();
      v.position.set(POS_VOIT[0], U.haut(POS_VOIT[0], POS_VOIT[1]) + Y_SOL.voiture, POS_VOIT[1]);
      v.rotation.y = 0.65;
      const tp = faireToupie();
      tp.position.set(POS_TOUP[0], U.haut(POS_TOUP[0], POS_TOUP[1]) + Y_SOL.toupieCouchee, POS_TOUP[1]);
      tp.rotation.set(1.15, 0.4, 0.3);
      S.solide(POS_BAL[0], POS_BAL[1], 0.3);
      S.solide(POS_VOIT[0], POS_VOIT[1], 0.36);
      S.solide(POS_TOUP[0], POS_TOUP[1], 0.26);
      objsJouets = [b, v, tp];
      obsJouets = S.C.obstacles.slice(debutObs);
    };
    return {
      poserResultat,
      retirer: retirerJouets,
      jouer: async () => {
        if (pose) retirerJouets();
        pose = true;
        const [POS_BAL, POS_VOIT, POS_TOUP] = calculerPlaces();
        const places = [POS_BAL, POS_VOIT, POS_TOUP];
        const equipe = [];
        const joueur = S.leJoueur?.();
        if (joueur) equipe.push(joueur);
        for (const [x, z] of places) {
          if (equipe.length >= 3) break;
          const f = U.proche(x, z);
          if (f) equipe.push(f);
        }
        if (!equipe.length) {
          pose = false;
          return poserResultat();
        }
        acteursCadrage = equipe;
        const pf = U.poudre(), et = S.etincelles?.();
        const boites = places.map(([x, z], i) => faireBoiteOuvrable(x, z, PAPIERS_OUV[i]));
        const bal = faireBallon(), voit = faireVoiture(), toup = faireToupie();
        const jouets = [bal, voit, toup];
        objsJouets = [...jouets];
        for (let i = 0; i < 3; i++) {
          const [x, z] = places[i];
          jouets[i].position.set(x, U.haut(x, z) + 0.16, z);
          jouets[i].scale.setScalar(0.01);
          jouets[i].visible = false;
        }
        try {
          const postes = places.map(([x, z], i) => {
            const a = ANGLES[i];
            return U.V(x + Math.sin(a) * 0.78, z + Math.cos(a) * 0.78);
          });
          await Promise.all(equipe.map((f, i) => S.marcher(f.m, postes[i], { vitesse: 1.1 })));
          for (let i = 0; i < equipe.length; i++) S.tourner(equipe[i].m, U.V(places[i][0], places[i][1]));
          const deballer = async (i) => {
            await S.attendre(i * 0.35);
            const f = equipe[i] || equipe[0], m = f.m, [x, z] = places[i], bt = boites[i], j = jouets[i];
            if (!equipe[i]) await S.marcher(m, postes[i], { vitesse: 1.1 });
            S.tourner(m, U.V(x, z));
            m.jouer("deposer", { fondu: 0.18 });
            await S.attendre(0.45);
            m.jouer("frotter", { fondu: 0.15 });
            await S.attendre(0.35);
            S.son?.("poser");
            const c0 = bt.couv.position.clone(), dxC = i === 0 ? -0.52 : 0.52, dzC = 0.22;
            const yFin = [Y_SOL.ballon, Y_SOL.voiture, Y_SOL.toupieDebout][i];
            j.visible = true;
            await U.anim(0.85, (q) => {
              const k = S.lisse(q);
              for (const pan of bt.pans) pan.piv.rotation[pan.axe] = pan.signe * (Math.PI / 2) * k;
              bt.couv.position.set(c0.x + dxC * k, c0.y * (1 - k) + 0.04 * k + Math.sin(k * Math.PI) * 0.55, c0.z + dzC * k);
              bt.couv.rotation.set(k * 1.1, k * 0.8, k * 0.4);
              const s = Math.max(0.01, 0.2 + 0.8 * k);
              j.scale.setScalar(s);
              j.position.set(x, U.haut(x, z) + yFin + Math.sin(k * Math.PI) * 0.42, z);
              if (q > 0.25 && q < 0.7 && Math.random() < 0.35) et?.emettre(U.V(x, z, U.haut(x, z) + 0.35));
            });
            j.scale.setScalar(1);
            j.position.set(x, U.haut(x, z) + yFin, z);
            pf.emettre(U.V(x, z, U.haut(x, z) + 0.05), U.V(0, 0), 6, 0.7);
            S.trace(x, z, 0.22);
            m.jouer("content", { fondu: 0.16 });
          };
          if (equipe.length === 3) await Promise.all([0, 1, 2].map(deballer));
          else {
            for (let i = 0; i < 3; i++) await deballer(i);
          }
          offrirCadeauxJoueur();
          const animBallon = async () => {
            const [x, z] = POS_BAL, f = equipe[0];
            S.tourner(f.m, U.V(x, z));
            f.m.jouer("coupPied", { fondu: 0.1 });
            S.son?.("frappe");
            await S.attendre(0.12);
            await U.anim(1.1, (q) => {
              const reb = q < 0.6 ? Math.sin(q / 0.6 * Math.PI) * 0.75 : Math.sin((q - 0.6) / 0.4 * Math.PI) * 0.28;
              bal.position.set(x, U.haut(x, z) + Y_SOL.ballon + reb, z);
              bal.rotation.z -= S.dt() * 7;
            });
            bal.position.set(x, U.haut(x, z) + Y_SOL.ballon, z);
            bal.rotation.set(0.3, 0.7, 0.2);
          };
          const animVoiture = async () => {
            const [cx, cz] = POS_VOIT, f = equipe[1] || equipe[0];
            f.m.jouer("applaudir", { fondu: 0.16 });
            await U.anim(2.2, (q) => {
              const a = q * Math.PI * 2, vx = cx + Math.sin(a) * 0.32, vz = cz + (1 - Math.cos(a)) * 0.22;
              voit.position.set(vx, U.haut(vx, vz) + Y_SOL.voiture, vz);
              voit.rotation.y = Math.atan2(Math.cos(a) * 0.32, Math.sin(a) * 0.22);
              voit.userData.cle.rotation.z += S.dt() * 14 * (1 - q * 0.5);
              S.trace(vx, vz, 0.08);
            });
            voit.position.set(cx, U.haut(cx, cz) + Y_SOL.voiture, cz);
            voit.rotation.y = 0.65;
          };
          const animToupie = async () => {
            const [tx, tz] = POS_TOUP, f = equipe[2] || equipe[0];
            f.m.jouer("applaudir", { fondu: 0.16 });
            S.son?.("glisse");
            await U.anim(2.4, (q) => {
              const x = tx + Math.sin(q * Math.PI * 4) * 0.08 * (1 - q), z = tz + Math.cos(q * Math.PI * 4) * 0.08 * (1 - q);
              toup.rotation.y += S.dt() * 20 * (1 - q * 0.75);
              const incl = q < 0.72 ? 0.14 * Math.sin(q * 16) : 0.14 + 1.01 * S.lisse((q - 0.72) / 0.28);
              toup.rotation.x = incl;
              const yT = q < 0.72 ? Y_SOL.toupieDebout : Y_SOL.toupieCouchee * S.lisse((q - 0.72) / 0.28);
              toup.position.set(x, U.haut(x, z) + yT, z);
              if (q < 0.6 && Math.random() < 0.2) et?.emettre(toup.position.clone().add(new T.Vector3(0, 0.24, 0)));
            });
            toup.position.set(tx, U.haut(tx, tz) + Y_SOL.toupieCouchee, tz);
            toup.rotation.set(1.15, 0.4, 0.3);
          };
          await Promise.all([animBallon(), animVoiture(), animToupie()]);
          await U.anim(0.45, (q) => {
            const s = Math.max(0.01, 1 - S.lisse(q));
            for (const bt of boites) bt.grp.scale.setScalar(s);
          });
          for (const bt of boites) retirerObjet(bt.grp);
          const debutObsJ = S.C.obstacles.length;
          S.solide(POS_BAL[0], POS_BAL[1], 0.3);
          S.solide(POS_VOIT[0], POS_VOIT[1], 0.36);
          S.solide(POS_TOUP[0], POS_TOUP[1], 0.26);
          obsJouets = S.C.obstacles.slice(debutObsJ);
          S.son?.("gagne");
          for (const f of equipe) {
            f.m.jouer("applaudir", { fondu: 0.18 });
          }
          await S.attendre(1.4);
        } finally {
          for (const bt of boites) retirerObjet(bt.grp);
          if (!S.detruit()) {
            const fins = [[POS_BAL, Y_SOL.ballon, [0.3, 0.7, 0.2]], [POS_VOIT, Y_SOL.voiture, [0, 0.65, 0]], [POS_TOUP, Y_SOL.toupieCouchee, [1.15, 0.4, 0.3]]];
            jouets.forEach((j, i) => {
              const [pos, yS, rot] = fins[i];
              j.visible = true;
              j.scale.setScalar(1);
              j.position.set(pos[0], U.haut(pos[0], pos[1]) + yS, pos[1]);
              j.rotation.set(...rot);
            });
          }
          et?.finir();
          acteursCadrage = [];
          for (const f of equipe) U.libererMii(f);
        }
      }
    };
  });
  window.__pcvNoelScenes.ajouter("skateboard", (S) => {
    const { T } = S, U = outils(S);
    const piste = [[-9, 12], [-7.25, 12], [-5.6, 12]], [dx, dz] = S.aLaVue?.(piste, 0.8) || [0, 0];
    const Z = piste[0][1] + dz, DEPART = piste[0][0] + dx, TREMPLIN = piste[1][0] + dx, ARRET = piste[2][0] + dx, POSE = [ARRET - 0.35, Z - 0.17];
    S.lieu?.("skateboard", () => [[DEPART, Z], [TREMPLIN, Z], [ARRET, Z]], true);
    const mBois = S.phong({ shininess: 40, specular: 3815994 }), mSkate = S.phong({ shininess: 75, specular: 5592405 });
    const tremplin = () => {
      const s = new T.Shape();
      s.moveTo(-0.46, 0);
      s.quadraticCurveTo(0, 0.06, 0.42, 0.27);
      s.quadraticCurveTo(0.46, 0.28, 0.46, 0.23);
      s.lineTo(0.46, 0);
      s.lineTo(-0.46, 0);
      const g = S.garder(new T.ExtrudeGeometry(s, { depth: 0.58, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.045, bevelSegments: 3, curveSegments: 10 }));
      g.translate(0, 0, -0.29);
      const b = U.boiteRonde(0.24, 2), P = [[g, 14197603, S.M4()], [b, 15225914, S.M4(0.18, 0.12, 0.33, 0.42, 0.06, 0.025)], [b, 15225914, S.M4(0.18, 0.12, -0.33, 0.42, 0.06, 0.025)]];
      const m = U.ajouter(S.maillage(P, mBois));
      m.position.set(TREMPLIN, U.haut(TREMPLIN, Z) - 0.02, Z);
      S.solide(TREMPLIN, Z, 0.58);
      return m;
    };
    const hautTremplin = (x) => {
      const u = (x - (TREMPLIN - 0.46)) / 0.92;
      return u > 0 && u < 1 ? U.haut(TREMPLIN, Z) - 0.02 + 0.28 * u * u : 0;
    };
    const skate = (t) => {
      const L = 0.74 * t, l = 0.23 * t, b = U.boiteRonde(0.3, 3);
      const roue = S.garder(new T.CylinderGeometry(0.05 * t, 0.05 * t, 0.042 * t, 12).rotateZ(Math.PI / 2));
      const axe = S.garder(new T.CylinderGeometry(0.018 * t, 0.018 * t, l * 0.86, 8).rotateZ(Math.PI / 2));
      const P = [
        [b, 14394206, S.M4(0, 0.076 * t, 0, l, 0.03 * t, L)],
        [b, 2500914, S.M4(0, 0.092 * t, 0, l * 0.82, 0.016 * t, L * 0.82)],
        [b, 15225914, S.M4(0, 0.068 * t, 0, l * 0.95, 0.018 * t, L * 0.26)]
      ];
      for (const s of [-1, 1]) {
        P.push(
          [b, 15225914, S.M4(0, 0.096 * t, s * L * 0.47, l * 0.92, 0.026 * t, 0.13 * t, 0, s * -0.42)],
          [axe, 13160666, S.M4(0, 0.048 * t, s * L * 0.28)]
        );
        for (const sx of [-1, 1]) P.push([roue, 2077608, S.M4(sx * l * 0.44, 0.048 * t, s * L * 0.28)]);
      }
      return U.ajouter(S.maillage(P, mSkate));
    };
    let pose = false;
    const resteDuJour = () => {
      if (pose) return;
      pose = true;
      tremplin();
      const sk = skate(1);
      sk.position.set(POSE[0], U.haut(POSE[0], POSE[1]) + 0.01, POSE[1]);
      sk.rotation.set(0, 0.95, 0.12);
      S.solide(POSE[0], POSE[1], 0.3);
    };
    return {
      poserResultat: (aujourdhui) => {
        if (aujourdhui) resteDuJour();
      },
      jouer: async () => {
        if (pose) return;
        pose = true;
        tremplin();
        const f = U.proche(DEPART, Z);
        if (!f) {
          pose = false;
          return resteDuJour();
        }
        const m = f.m, t = f.taille || 1, sk = skate(t), pf = U.poudre();
        for (let x2 = DEPART; x2 <= ARRET; x2 += 0.26) S.trace(x2, Z, 0.14);
        S.tenir(f, sk, 0.42, 0.24);
        sk.rotation.x = Math.PI / 2;
        await S.marcher(m, U.V(DEPART, Z), { vitesse: 1.05 });
        S.tourner(m, U.V(DEPART + 1, Z));
        m.bras = null;
        const xDep = DEPART + 0.36;
        m.jouer("deposer", { fondu: 0.14 });
        await U.glisser(sk, () => {
          U.poserSol(sk, xDep, Z, 0.01);
          sk.rotation.set(0, Math.PI / 2, 0);
        }, 0.38);
        const saut = m.sauterVers(U.V(xDep, Z), { hauteur: 0.25 });
        m.capVise = 0;
        await saut.catch(() => {
        });
        let x = xDep, v = 0;
        const pente = U.lisseur();
        const surSkate = (y, c, pitch = 0, flip = 0) => {
          U.poserMii(m, x, y + 0.095 * t, Z);
          sk.position.set(x, y, Z);
          U.viser(m, c);
          sk.rotation.set(-pente(pitch), c + Math.PI / 2, flip, "YXZ");
        };
        m.sens = 1;
        m.jouer("pencher", { fondu: 0.16 });
        await new Promise((ok) => S.chaque(() => {
          if (S.detruit()) {
            ok();
            return false;
          }
          const dt = S.dt();
          v = Math.min(3.9, v + dt * 3.6);
          x += v * dt;
          const ySol = U.haut(x, Z) + 0.01, yT = hautTremplin(x), sur = yT > ySol;
          surSkate(sur ? yT + 0.01 : ySol, 0, sur ? 0.42 : 0, 0);
          S.trace(x, Z, 0.09);
          if (x >= TREMPLIN + 0.44) {
            ok();
            return false;
          }
          return true;
        }));
        const x0 = x, x1 = TREMPLIN + 1.35, y0 = Math.max(U.haut(x0, Z) + 0.01, hautTremplin(x0)), y1 = U.haut(x1, Z) + 0.01, H = 1.05;
        m.jouer("brandir", { fondu: 0.08 });
        S.son?.("glisse");
        await U.anim(0.95, (q) => {
          x = x0 + (x1 - x0) * q;
          const y = y0 * (1 - q) + y1 * q + 4 * H * q * (1 - q);
          const flip = Math.PI * 2 * S.lisse(Math.min(1, q * 1.12));
          U.poserMii(m, x, y + 0.1 * t, Z);
          U.viser(m, 0.15 * Math.sin(q * Math.PI));
          sk.position.set(x, y - 0.04 * Math.sin(q * Math.PI), Z);
          sk.rotation.set(-pente(0.25 * (1 - 2 * q)), Math.PI / 2, flip, "YXZ");
        });
        const yRec = U.haut(x, Z) + 0.01;
        m.jouer("atterrir", { fondu: 0.06 });
        pf.emettre(U.V(x, Z, yRec + 0.05), U.V(0.8, 0.2), 9, 1);
        S.son?.("poser");
        v = 2.4;
        await new Promise((ok) => S.chaque(() => {
          if (S.detruit()) {
            ok();
            return false;
          }
          const dt = S.dt();
          const reste = Math.max(0, ARRET - x), k = Math.max(0, Math.min(1, 1 - reste / 0.8));
          v = Math.max(0.2, 2.4 * (1 - k * k));
          x += v * dt;
          surSkate(U.haut(x, Z) + 0.01, -k * 0.45, k * 0.42, 0);
          S.trace(x, Z, 0.1 + 0.06 * k);
          if (k > 0.3 && m.anim !== "pencher") {
            m.sens = -1;
            m.jouer("pencher", { fondu: 0.14 });
          }
          if (k > 0.35 && Math.random() < 0.45) pf.emettre(U.V(x + 0.15, Z, U.haut(x, Z) + 0.05), U.V(1, 0.2), 1, 1.1 * k);
          if (x >= ARRET) {
            ok();
            return false;
          }
          return true;
        }));
        m.sens = 1;
        m.jouer("content", { fondu: 0.16 });
        S.son?.("gagne");
        await S.attendre(1.3);
        await m.sauterVers(U.V(ARRET + 0.25, Z + 0.35), { hauteur: 0.22 }).catch(() => {
        });
        const de = sk.position.clone(), r0 = sk.rotation.clone(), yP = U.haut(POSE[0], POSE[1]) + 0.01;
        await U.anim(0.35, (q) => {
          const k = S.lisse(q);
          sk.position.set(de.x + (POSE[0] - de.x) * k, de.y + (yP - de.y) * k, de.z + (POSE[1] - de.z) * k);
          sk.rotation.set(r0.x * (1 - k), S.versCap(r0.y, 0.95, k), r0.z + (0.12 - r0.z) * k);
        });
        S.solide(POSE[0], POSE[1], 0.3);
        m.jouer("repos", { fondu: 0.2 });
        await S.attendre(0.4);
        U.libererMii(f);
      }
    };
  });
})();
