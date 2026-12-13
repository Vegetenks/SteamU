(() => {
  const NOEL = window.__pcvNoelScenes;
  if (!NOEL) return;
  const inscrire = (nom, fabrique) => NOEL.ajouter(nom, (base) => {
    const prets = /* @__PURE__ */ new Map();
    let interrompu = false;
    const verifier = () => {
      if (interrompu || base.detruit()) throw new Error("Sc\xE8ne de No\xEBl interrompue");
    };
    const S = {
      ...base,
      base,
      preter: (choix) => {
        verifier();
        const f = base.preter(choix);
        if (f) prets.set(f, { y: f.m.objet.position.y, vitesse: f.m.vitesse, inclinaison: f.m.inclinaison, roulis: f.m.roulis || 0 });
        return f;
      },
      rendre: (f) => {
        const avant = prets.get(f);
        if (!avant) return;
        prets.delete(f);
        f.m.interrompre?.();
        f.m.horsNeige = false;
        f.m.objet.position.y = avant.y;
        f.m.vitesse = avant.vitesse;
        f.m.inclinaison = avant.inclinaison;
        f.m.roulis = avant.roulis;
        f.m.objet.rotation.z = avant.roulis;
        f.m.salto.rotation.x = 0;
        for (const r of [f.m, f.v]) if (r) {
          delete r.pasN;
          delete r.pasQ;
        }
        base.rendre(f);
      },
      attendre: async (d) => {
        verifier();
        await base.attendre(d);
        verifier();
      },
      marcher: async (...args) => {
        verifier();
        await base.marcher(...args);
        verifier();
      },
      chaque: (fn) => base.chaque(() => !interrompu && !base.detruit() && fn())
    };
    const scene = fabrique(S), jouer = scene.jouer;
    scene.jouer = async () => {
      if (base.sansMii()) return scene.poserResultat?.(true);
      const debut = base.objets.length;
      let surveillance;
      try {
        await Promise.race([jouer(), new Promise((_, rejet) => {
          surveillance = setInterval(() => {
            if (base.detruit()) rejet(new Error("Place ferm\xE9e"));
          }, 50);
        })]);
      } catch (e) {
        interrompu = true;
        for (const o of base.objets.slice(debut)) {
          o.userData.lache = true;
          o.userData.nettoyer?.();
          o.removeFromParent();
        }
        throw e;
      } finally {
        clearInterval(surveillance);
        for (const f of [...prets.keys()]) S.rendre(f);
      }
    };
    return scene;
  });
  const AIDES = /* @__PURE__ */ new WeakMap(), MARQUES = /* @__PURE__ */ new WeakMap();
  const aides = (S) => {
    let A = AIDES.get(S);
    if (A) return A;
    const T = S.T;
    const V = (x, z, y = 0) => new T.Vector3(x, y, z);
    const ajouter = (o) => {
      S.scene.add(o);
      S.objets.push(o);
      return o;
    };
    const g = (x) => S.garder(x);
    const boites = /* @__PURE__ */ new Map();
    const doux = (x, y, z) => {
      const cle = [x, y, z].join();
      if (boites.has(cle)) return boites.get(cle);
      const r = Math.min(x, y, z) * 0.22, forme = new T.Shape(), a = -x / 2, b = -y / 2;
      forme.moveTo(a + r, b);
      forme.lineTo(a + x - r, b);
      forme.quadraticCurveTo(a + x, b, a + x, b + r);
      forme.lineTo(a + x, b + y - r);
      forme.quadraticCurveTo(a + x, b + y, a + x - r, b + y);
      forme.lineTo(a + r, b + y);
      forme.quadraticCurveTo(a, b + y, a, b + y - r);
      forme.lineTo(a, b + r);
      forme.quadraticCurveTo(a, b, a + r, b);
      const geo = g(new T.ExtrudeGeometry(forme, { depth: z - r, steps: 1, bevelEnabled: true, bevelSize: r / 2, bevelThickness: r / 2, bevelSegments: 2, curveSegments: 3 }));
      geo.center();
      boites.set(cle, geo);
      return geo;
    };
    const obstacleTemporaire = (o, r) => {
      const obstacle = { p: o.position, r };
      S.C.obstacles.push(obstacle);
      o.userData.nettoyer = () => {
        const i = S.C.obstacles.indexOf(obstacle);
        if (i >= 0) S.C.obstacles.splice(i, 1);
      };
    };
    const pendant = (d, fn) => new Promise((ok, rejet) => {
      let t = 0;
      S.chaque(() => {
        try {
          t = Math.min(1, t + S.dt() / d);
          fn(t);
          if (t >= 1) {
            ok();
            return false;
          }
          return true;
        } catch (e) {
          rejet(e);
          return false;
        }
      });
    });
    const loin = (f, x, z) => Math.hypot(f.m.objet.position.x - x, f.m.objet.position.z - z);
    const proche = (x, z) => S.preter((l) => l.slice().sort((a, b) => loin(a, x, z) - loin(b, x, z))[0]);
    const H = (x, z) => S.sol(x, z)[0];
    const main = (f, gauche, v = new T.Vector3()) => {
      const r = f.v, o = r?.os?.find((b) => b.name === (gauche ? "wrist_l" : "wrist_r")), p = f.m.objet.position;
      if (!o) return v.set(p.x + Math.sin(f.m.cap) * 0.2 * f.taille, p.y + 0.45 * f.taille, p.z + Math.cos(f.m.cap) * 0.2 * f.taille);
      r.ecrireOs?.();
      r.objet.updateMatrixWorld(true);
      return v.setFromMatrixPosition(o.matrixWorld);
    };
    const pop = (o, d = 0.45) => {
      o.scale.setScalar(0.01);
      return pendant(d, (t) => o.scale.setScalar(Math.max(0.01, t < 0.7 ? S.lisse(t / 0.7) * 1.08 : 1.08 - 0.08 * S.lisse((t - 0.7) / 0.3))));
    };
    const base = S.base || S;
    let marquer = MARQUES.get(base);
    if (!marquer) {
      const neufs = [];
      const tamponner = (e) => e.length === 3 ? base.trace(...e) : base.empreinte(...e);
      base.chaque(() => {
        let budget = 300;
        while (budget > 0 && neufs.length) {
          tamponner(neufs.pop());
          budget--;
        }
        return true;
      });
      marquer = (e) => {
        neufs.push(e);
      };
      MARQUES.set(base, marquer);
    }
    const cable = (n, r, couleur, matiere) => {
      const R = 6, pos = new Float32Array((n + 1) * R * 3), nor = new Float32Array(pos.length), idx = [];
      for (let i = 0; i < n; i++) for (let j = 0; j < R; j++) {
        const a = i * R + j, b = i * R + (j + 1) % R;
        idx.push(a, b, a + R, b, b + R, a + R);
      }
      const geo = g(new T.BufferGeometry());
      geo.setAttribute("position", new T.BufferAttribute(pos, 3));
      geo.setAttribute("normal", new T.BufferAttribute(nor, 3));
      geo.setIndex(idx);
      const m = new T.Mesh(geo, matiere || S.lambert({ vertexColors: false, color: couleur, side: T.DoubleSide }));
      m.frustumCulled = false;
      m.raycast = () => {
      };
      const t = new T.Vector3(), u = new T.Vector3(), w = new T.Vector3(), HAUT = new T.Vector3(0, 1, 0);
      m.userData.poser = (pts) => {
        for (let i = 0; i <= n; i++) {
          const p = pts[i];
          t.subVectors(pts[Math.min(n, i + 1)], pts[Math.max(0, i - 1)]).normalize();
          u.crossVectors(t, HAUT);
          if (u.lengthSq() < 1e-6) u.set(1, 0, 0);
          u.normalize();
          w.crossVectors(u, t);
          for (let j = 0; j < R; j++) {
            const a = j / R * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = (i * R + j) * 3, nx = u.x * c + w.x * s, ny = u.y * c + w.y * s, nz = u.z * c + w.z * s;
            nor[q] = nx;
            nor[q + 1] = ny;
            nor[q + 2] = nz;
            pos[q] = p.x + nx * r;
            pos[q + 1] = p.y + ny * r;
            pos[q + 2] = p.z + nz * r;
          }
        }
        geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
        geo.computeBoundingSphere();
      };
      return m;
    };
    const chainette = (a, b, L, pts) => {
      const n = pts.length - 1, d = a.distanceTo(b), s = d >= L ? 0.015 * L : Math.min(L * 0.5, Math.sqrt(3 * Math.max(d, 0.3) * (L - d) / 8));
      for (let i = 0; i <= n; i++) {
        const t = i / n, p = pts[i].lerpVectors(a, b, t);
        const mou = Math.max(0, 1 - d / L), rayon = L * mou / (Math.PI * 4), enveloppe = Math.sin(Math.PI * t);
        p.x += Math.sin(t * Math.PI * 6) * rayon * enveloppe;
        p.z += Math.sin(t * Math.PI * 6 + Math.PI / 2) * rayon * enveloppe;
        p.y = Math.max(p.y - s * 4 * t * (1 - t), H(p.x, p.z) + 0.015);
      }
      return pts;
    };
    let poudre = null;
    const bouffee = (p, n = 10, f = 1) => {
      if (!poudre) {
        const m = new T.InstancedMesh(g(new T.IcosahedronGeometry(1, 1)), S.lambert({ vertexColors: false, color: 16185853 }), 64);
        m.frustumCulled = false;
        m.count = 0;
        m.raycast = () => {
        };
        ajouter(m);
        poudre = { m, P: [], vit: false };
      }
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, v = (0.4 + Math.random() * 0.8) * f;
        poudre.P.push({ x: p.x, y: p.y, z: p.z, vx: Math.cos(a) * v, vy: (0.8 + Math.random() * 1.2) * f, vz: Math.sin(a) * v, t: 0, d: 0.45 + Math.random() * 0.35, r: (0.025 + Math.random() * 0.03) * (0.6 + 0.4 * f) });
      }
      if (poudre.P.length > 64) poudre.P.splice(0, poudre.P.length - 64);
      if (poudre.vit) return;
      poudre.vit = true;
      const M = new T.Matrix4();
      S.chaque(() => {
        const dt = S.dt();
        let n2 = 0;
        for (let i = 0; i < poudre.P.length; i++) {
          const q = poudre.P[i];
          q.t += dt;
          if (q.t >= q.d) {
            poudre.P.splice(i--, 1);
            continue;
          }
          q.vy -= 7 * dt;
          q.x += q.vx * dt;
          q.y += q.vy * dt;
          q.z += q.vz * dt;
          const s = q.r * (1 - (q.t / q.d) ** 3);
          poudre.m.setMatrixAt(n2++, M.makeScale(s, s, s).setPosition(q.x, q.y, q.z));
        }
        poudre.m.count = n2;
        poudre.m.instanceMatrix.needsUpdate = true;
        if (!n2) poudre.vit = false;
        return n2 > 0;
      });
    };
    A = { T, V, ajouter, g, doux, obstacleTemporaire, pendant, proche, loin, H, main, pop, marquer, cable, chainette, bouffee };
    AIDES.set(S, A);
    return A;
  };
  const rangDe = (S) => {
    const d = S.date(), m = d.getMonth() + 1;
    return (m === 1 ? 13 : m) * 100 + d.getDate();
  };
  const hasard = (graine) => () => {
    graine = graine * 1664525 + 1013904223 >>> 0;
    return graine / 2 ** 32;
  };
  const GUIRLANDE = { n: 36, ampoules: 29 };
  const COULEURS_AMPOULES = [16730685, 16761402, 3854698, 4695295, 16773590];
  const LUEUR_GUIRLANDE = { rEteint: 0.075, rBase: 0.19, rNuit: 0.06, rLoin: 24e-4, rLoinNuit: 1e-3, rMax: 0.36 };
  inscrire("guirlande", (S) => {
    const A = aides(S), T = S.T, { V } = A;
    let guirlande = null, lot = null;
    const K = S.lampadaires, positions = K.positions, paire = [positions[positions.length - 1], positions[0]], autres = [];
    let acteursG = [];
    S.lieu?.("guirlande", () => [...paire.map((p) => new T.Vector3(p.x, K.crochet / 2, p.z)), ...acteursG.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z])], false, { recul: 9.5, hauteur: 5.8, hauteurLibre: 10.5, angle: 0 });
    const uAmp = { uTemps: { value: 0 }, uNuit: { value: 0 } }, L = LUEUR_GUIRLANDE;
    const majAmp = () => {
      uAmp.uTemps.value = S.temps?.() || 0;
      uAmp.uNuit.value = S.nuit?.() ? 1 : 0;
    };
    const geoAmpoule = A.g(new T.PlaneGeometry(2, 2));
    const matAmpoule = S.garder(new T.ShaderMaterial({
      name: "pcv-lanterne",
      uniforms: uAmp,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      fog: false,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader: `varying vec2 vP; varying vec3 vCol; varying float vLit, vPulse;
        uniform float uTemps, uNuit;
        void main() {
          vec3 c = vec3(1.);
          #ifdef USE_INSTANCING_COLOR
          c = instanceColor;
          #endif
          float scale = length(instanceMatrix[0].xyz);
          vec3 wPos = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz;
          vec4 mv = viewMatrix * vec4(wPos, 1.);
          float dist = max(1., -mv.z);
          float bright = max(c.r, max(c.g, c.b));
          float lit = smoothstep(.22, .52, bright);
          float ph = fract(sin(dot(floor(wPos * 5. + .5), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          float pulse = .74 + .26 * sin(uTemps * (1.7 + ph * 1.5) + ph * 62.8318);
          vCol = bright > .001 ? c / bright : vec3(1.);
          vLit = lit; vPulse = mix(1., pulse, lit);
          float r = min(${L.rMax.toFixed(3)}, mix(${L.rEteint.toFixed(3)}, ${L.rBase.toFixed(3)} + ${L.rNuit.toFixed(3)} * uNuit + dist * (${L.rLoin.toFixed(4)} + ${L.rLoinNuit.toFixed(4)} * uNuit), lit)) * step(.001, scale);
          mv.xy += position.xy * r;
          vP = position.xy;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `varying vec2 vP; varying vec3 vCol; varying float vLit, vPulse;
        uniform float uNuit;
        void main() {
          float r = length(vP);
          if (r > 1.) discard;
          vec3 colSrgb = pow(clamp(vCol, 0., 1.), vec3(1. / 2.2));
          vec3 warm = vec3(1., .98, .90);
          vec2 pb = vec2(vP.x, (vP.y + .02) * .84);
          float rb = length(pb);
          float bulb = 1. - smoothstep(.18, .27, rb);
          float hot = 1. - smoothstep(0., .20, rb);
          float gIn = exp(-r * r * 11.) * vLit * vPulse;
          float gOut = pow(max(0., 1. - r), 2.5) * vLit * vPulse;
          float aHalo = (gIn * .34 + gOut * .20) * (1. - uNuit * .84);
          vec3 rgbHalo = mix(colSrgb, warm, gIn * (.22 + .12 * uNuit)) * (gIn * (.58 + .32 * uNuit) + gOut * (.28 + .26 * uNuit));
          vec3 rgbBulb = mix(colSrgb * .34, mix(colSrgb * 1.12, warm, .16 + .76 * hot * hot) * (.92 + .16 * vPulse), vLit);
          gl_FragColor = vec4(mix(rgbHalo, rgbBulb, bulb) + rgbHalo * bulb * .15, clamp(bulb + aHalo * (1. - bulb), 0., 1.));
        }`
    }));
    const matFil = S.lambert({ vertexColors: false, color: 1919531, side: T.DoubleSide });
    const crochet = (s) => {
      const p = paire[s < 0 ? 0 : 1];
      return V(p.x, p.z, K.crochet);
    };
    const faireGuirlande = () => {
      const n = GUIRLANDE.n, fil = A.ajouter(A.cable(n, 0.012, 1919531, matFil)), pts = Array.from({ length: n + 1 }, () => new T.Vector3());
      const am = new T.InstancedMesh(geoAmpoule, matAmpoule, GUIRLANDE.ampoules);
      am.frustumCulled = false;
      am.renderOrder = 4;
      am.onBeforeRender = majAmp;
      am.raycast = () => {
      };
      A.ajouter(am);
      const lum = new Float32Array(GUIRLANDE.ampoules), c = new T.Color(), M = new T.Matrix4(), q = new T.Vector3();
      const teindre = (t) => {
        for (let i = 0; i < lum.length; i++) {
          const sc = 0.16 + 0.84 * lum[i] * (0.78 + 0.22 * Math.sin(t * 1.9 + i * 2.3));
          am.setColorAt(i, c.set(COULEURS_AMPOULES[i % 5]).multiplyScalar(sc));
        }
        am.instanceColor.needsUpdate = true;
      };
      const longueur = crochet(-1).distanceTo(crochet(1)) + 0.4;
      const ptsTendus = Array.from({ length: n + 1 }, () => new T.Vector3());
      const poser = (a, b, accrochee = false) => {
        const tens = typeof accrochee === "number" ? Math.max(0, Math.min(1, accrochee)) : accrochee ? 1 : 0;
        if (tens >= 1) {
          for (let i = 0; i <= n; i++) {
            const t = i / n;
            pts[i].lerpVectors(a, b, t);
            pts[i].y -= K.fleche * 4 * t * (1 - t);
          }
        } else {
          A.chainette(a, b, longueur, pts);
          if (tens > 0) {
            for (let i = 0; i <= n; i++) {
              const t = i / n;
              ptsTendus[i].lerpVectors(a, b, t);
              ptsTendus[i].y -= K.fleche * 4 * t * (1 - t);
              pts[i].lerp(ptsTendus[i], tens);
            }
          }
        }
        fil.userData.poser(pts);
        for (let i = 0; i < lum.length; i++) {
          const u = (i + 0.5) / lum.length * n, j = Math.floor(u), p = q.lerpVectors(pts[j], pts[Math.min(n, j + 1)], u - j);
          am.setMatrixAt(i, M.makeScale(0.038, 0.055, 0.038).setPosition(p.x, p.y - 0.05, p.z));
        }
        am.instanceMatrix.needsUpdate = true;
      };
      teindre(0);
      return guirlande = { fil, am, lum, poser, teindre };
    };
    const retirerTout = () => {
      if (lot) {
        retirerObjet(S, lot.fil);
        retirerObjet(S, lot.am);
        lot = null;
      }
      if (guirlande) {
        for (const g of [guirlande, ...autres]) {
          retirerObjet(S, g.fil);
          retirerObjet(S, g.am);
        }
        guirlande = null;
        autres.length = 0;
      }
    };
    const scintiller = () => {
      const g0 = guirlande;
      let t = 0, pas = 0;
      S.chaque(() => {
        if (!g0 || g0 !== guirlande || !(lot?.am.parent || g0.am.parent)) return false;
        t += S.dt();
        if ((pas += S.dt()) > 0.1) {
          pas = 0;
          for (const g of [g0, ...autres]) g.teindre(t);
        }
        return true;
      });
    };
    const tour = () => {
      if (autres.length) return;
      const premiere = guirlande;
      for (let i = 0; i < positions.length - 1; i++) {
        const a = positions[i], b = positions[i + 1], g = faireGuirlande();
        g.poser(V(a.x, a.z, K.crochet), V(b.x, b.z, K.crochet), true);
        g.lum.fill(1);
        g.teindre(0);
        autres.push(g);
      }
      guirlande = premiere;
      const tous = [premiere, ...autres], geo = A.g(new T.BufferGeometry()), indices = [], M = new T.Matrix4();
      for (const nom of ["position", "normal"]) {
        const valeurs = new Float32Array(tous.reduce((n, g) => n + g.fil.geometry.attributes[nom].array.length, 0));
        let offset = 0;
        for (const g of tous) {
          const a = g.fil.geometry.attributes[nom].array;
          valeurs.set(a, offset);
          offset += a.length;
        }
        geo.setAttribute(nom, new T.BufferAttribute(valeurs, 3));
      }
      let base = 0;
      for (const g of tous) {
        for (const i of g.fil.geometry.index.array) indices.push(base + i);
        base += g.fil.geometry.attributes.position.count;
      }
      geo.setIndex(indices);
      geo.computeBoundingSphere();
      const fil = A.ajouter(new T.Mesh(geo, matFil)), am = A.ajouter(new T.InstancedMesh(geoAmpoule, matAmpoule, tous.length * GUIRLANDE.ampoules));
      lot = { fil, am };
      am.frustumCulled = false;
      am.renderOrder = 4;
      am.onBeforeRender = majAmp;
      fil.raycast = am.raycast = () => {
      };
      tous.forEach((g, j) => {
        for (let i = 0; i < g.am.count; i++) {
          g.am.getMatrixAt(i, M);
          am.setMatrixAt(j * GUIRLANDE.ampoules + i, M);
        }
        const teindre = g.teindre;
        g.teindre = (t) => {
          teindre(t);
          am.instanceColor.array.set(g.am.instanceColor.array, j * GUIRLANDE.ampoules * 3);
          am.instanceColor.needsUpdate = true;
        };
        for (let i = 0; i < g.am.count; i++) {
          const c = new T.Color();
          g.am.getColorAt(i, c);
          am.setColorAt(j * GUIRLANDE.ampoules + i, c);
        }
        retirerObjet(S, g.fil);
        retirerObjet(S, g.am);
      });
      for (const o of [fil, am]) {
        o.updateMatrix();
        o.matrixAutoUpdate = false;
      }
    };
    const poserResultat = () => {
      if (guirlande) return;
      faireGuirlande();
      guirlande.poser(crochet(-1), crochet(1), true);
      guirlande.lum.fill(1);
      tour();
      scintiller();
    };
    return {
      poserResultat,
      retirer: retirerTout,
      jouer: async () => {
        retirerTout();
        const a = A.proche(paire[0].x, paire[0].z - 1);
        if (!a) return poserResultat();
        const b = A.proche(a.m.objet.position.x + 1, a.m.objet.position.z);
        if (!b) {
          S.rendre(a);
          return poserResultat();
        }
        acteursG = [a, b];
        try {
          const P = [[A.g(new T.TorusGeometry(0.15, 0.02, 6, 24).rotateX(Math.PI / 2)), 1919531, S.M4()]], bou = A.g(new T.SphereGeometry(0.03, 8, 6));
          for (let i = 0; i < 10; i++) {
            const t = i / 10 * Math.PI * 2;
            P.push([bou, COULEURS_AMPOULES[i % 5], S.M4(Math.cos(t) * 0.15, -0.02, Math.sin(t) * 0.15)]);
          }
          const rouleau = A.ajouter(S.maillage(P, S.lambert()));
          S.tenir(a, rouleau, 0.4, 0.26);
          const rdv = V(-0.55, paire[0].z - 1);
          await Promise.all([S.marcher(a.m, rdv, { vitesse: 1 }), S.marcher(b.m, V(0.55, paire[0].z - 1), { vitesse: 1 })]);
          S.tourner(a.m, b.m.objet.position);
          S.tourner(b.m, a.m.objet.position);
          await S.attendre(0.4);
          rouleau.userData.lache = true;
          rouleau.removeFromParent();
          faireGuirlande();
          a.m.bras = b.m.bras = "tenir";
          const bouts = [null, null], ma = new T.Vector3(), mb = new T.Vector3();
          let vivant = true, tension = 0;
          S.chaque(() => {
            if (!vivant) return false;
            if (bouts[0] && bouts[1] && tension < 1) tension = Math.min(1, tension + S.dt() / 0.85);
            guirlande.poser(bouts[0] || A.main(a, false, ma), bouts[1] || A.main(b, false, mb), S.lisse(tension));
            return true;
          });
          await S.attendre(0.3);
          const milieu = V((paire[0].x + paire[1].x) * 0.5, (paire[0].z + paire[1].z) * 0.5 - 1.5);
          const accrocherEtRevenir = async (f, s) => {
            const c = crochet(s), pied = V(c.x + s * 0.45, c.z - 0.32);
            await S.marcher(f.m, pied, { vitesse: 1.05, courir: f.m.objet.position.distanceTo(pied) > 4 });
            S.tourner(f.m, c);
            await S.attendre(0.2);
            f.m.bras = "haut";
            const saut = f.m.sauterVers(pied.clone(), { hauteur: Math.max(0.42, K.crochet - 1.25) });
            await S.attendre(0.28);
            bouts[s < 0 ? 0 : 1] = c;
            S.son("poser");
            await saut;
            f.m.bras = null;
            const cible = V(milieu.x + s * 1.4, milieu.z);
            await S.marcher(f.m, cible, { vitesse: 1.05, courir: f.m.objet.position.distanceTo(cible) > 3.5 });
            S.tourner(f.m, V(milieu.x, (paire[0].z + paire[1].z) * 0.5));
            f.m.jouer("repos", { fondu: 0.2 });
          };
          await Promise.all([accrocherEtRevenir(a, -1), accrocherEtRevenir(b, 1)]);
          if (tension < 1) await A.pendant((1 - tension) * 0.85, (q) => guirlande.poser(crochet(-1), crochet(1), S.lisse(tension + (1 - tension) * q)));
          vivant = false;
          guirlande.poser(crochet(-1), crochet(1), 1);
          for (const f of [a, b]) S.tourner(f.m, V(milieu.x, (paire[0].z + paire[1].z) * 0.5));
          await S.attendre(0.35);
          S.son("selection");
          await A.pendant(1.6, (t) => {
            for (let i = 0; i < guirlande.lum.length; i++) guirlande.lum[i] = Math.min(1, Math.max(0, t * (guirlande.lum.length + 3) - i) / 3);
            guirlande.teindre(0);
          });
          S.fonduScene?.(true);
          await S.attendre(0.75);
          tour();
          scintiller();
          S.cadrer?.({ recul: 12.5, hauteur: 7.5, hauteurLibre: 12, angle: 0 });
          S.fonduScene?.(false);
          await S.attendre(0.75);
          a.m.jouer("applaudir", { fondu: 0.2 });
          b.m.jouer("content", { fondu: 0.2 });
          await S.attendre(2);
        } finally {
          S.fonduScene?.(false);
          acteursG = [];
          S.rendre(a);
          S.rendre(b);
        }
      }
    };
  });
  const geste = (f, a, s) => f.m.geste(a, s).catch(() => {
  });
  const surLaNeige = (S, x, z, y) => y - S.decal(x, z);
  const yMii = (S, f) => {
    const p = f.m.objet.position;
    return f.v?.objet?.position ? f.v.objet.position.y : p.y + (f.m.horsNeige ? 0 : S.decal(p.x, p.z));
  };
  const synchroniser = (f) => {
    if (!f.v?.objet) return;
    f.v.objet.position.copy(f.m.objet.position);
    f.v.cap = f.v.capVise = f.m.cap;
    f.v.roulis = f.m.roulis || 0;
    f.v.objet.rotation.set(f.m.inclinaison || 0, f.m.cap, f.v.roulis);
    if (f.v.salto) f.v.salto.rotation.x = f.m.salto.rotation.x;
  };
  const poserAuSol = (S, f, x, z) => {
    f.m.horsNeige = false;
    f.m.objet.position.y = 0;
    if (f.v) f.v.pcvNy = S.decal(x, z);
  };
  const retirerObjet = (S, o) => {
    if (!o) return;
    o.userData.lache = true;
    o.userData.nettoyer?.();
    o.removeFromParent();
    const i = S.objets.indexOf(o);
    if (i >= 0) S.objets.splice(i, 1);
  };
  const lignesBosse = (B) => [
    [[B.x + 0.8, B.z - 1.6], [B.x + B.rx * 0.52, B.z - 3.4], [B.fin + 1.4, B.z - 4.8]],
    [[B.x, B.z - 0.7], [B.x + B.rx * 0.42, B.z - 2.1], [B.x + B.rx * 0.82, B.z - 0.8], [B.fin + 1, B.z - 2.2]],
    [[B.x, B.z], [B.x + B.rx * 0.5, B.z + 0.5], [B.fin, B.z]],
    [[B.x + 0.5, B.z + 1.1], [B.x + B.rx * 0.48, B.z + 2.6], [B.fin + 0.6, B.z + 1.9]],
    [[B.x - 0.6, B.z - 1.5], [B.x + B.rx * 0.45, B.z + 0.4], [B.fin + 1.2, B.z + 3]]
  ];
  const tirerLigne = (lignes, precedent) => {
    const choix = [];
    for (let i = 0; i < lignes.length; i++) if (i !== precedent) choix.push(i);
    return choix[Math.floor(Math.random() * choix.length)] ?? 0;
  };
  const EQUIPES = [[[2, 12.6], [2, 13.9], [2, 15.2]], [[7, 12.6], [7, 13.9], [7, 15.2]]];
  inscrire("boules-de-neige", (S) => {
    const A = aides(S), T = S.T, { V } = A;
    let camps = EQUIPES, enPlace = false, participants = [];
    const placerCamps = () => {
      const [dx, dz] = S.aLaVue?.(EQUIPES.flat(), 1.4) || [0, 0];
      camps = EQUIPES.map((c) => c.map(([x, z]) => [x + dx, z + dz]));
    };
    placerCamps();
    S.lieu?.("boules-de-neige", () => {
      const base = [...camps.flat(), ...camps[0].map((p, i) => [(p[0] + camps[1][i][0]) / 2, (p[1] + camps[1][i][1]) / 2])];
      if (!enPlace && participants.length) return [...base, ...participants.map((f) => [f.m.objet.position.x, f.m.objet.position.z])];
      return base;
    }, false, { recul: 9.5, hauteur: 6.2, hauteurLibre: 11, angle: 0 });
    const sonPouf = /* @__PURE__ */ (() => {
      let ac = null, buf = null;
      const vol = () => {
        try {
          const v = localStorage.getItem("pcv-bruitages");
          return v == null ? 1 : Math.max(0, Math.min(1, Number(JSON.parse(v)) || 0));
        } catch (_) {
          return 0;
        }
      };
      return {
        jouer: () => {
          const v = vol();
          if (!(v > 0)) return;
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          try {
            if (!ac) {
              ac = new AC();
              buf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.14), ac.sampleRate);
              const d = buf.getChannelData(0);
              for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
            }
            if (ac.state === "suspended") ac.resume().catch(() => {
            });
            const t = ac.currentTime, src = ac.createBufferSource(), flt = ac.createBiquadFilter(), g = ac.createGain();
            src.buffer = buf;
            flt.type = "lowpass";
            flt.frequency.setValueAtTime(520, t);
            flt.frequency.exponentialRampToValueAtTime(160, t + 0.12);
            g.gain.setValueAtTime(1e-3, t);
            g.gain.linearRampToValueAtTime(0.18 * v, t + 0.012);
            g.gain.exponentialRampToValueAtTime(1e-3, t + 0.13);
            src.connect(flt);
            flt.connect(g);
            g.connect(ac.destination);
            src.onended = () => {
              src.disconnect();
              flt.disconnect();
              g.disconnect();
            };
            src.start(t);
            src.stop(t + 0.14);
          } catch (_) {
          }
        },
        fermer: () => {
          if (ac) {
            try {
              ac.close().catch(() => {
              });
            } catch (_) {
            }
            ac = null;
            buf = null;
          }
        }
      };
    })();
    return { poserResultat: () => {
    }, jouer: async () => {
      placerCamps();
      enPlace = false;
      const eq = [[], []], pris = [];
      for (let i = 0; i < 3; i++) for (let k = 0; k < 2; k++) {
        const [x, z] = camps[k][i], f = A.proche(x, z);
        if (f) {
          eq[k].push({ f, x, z });
          pris.push(f);
        }
      }
      while (eq[0].length > eq[1].length) {
        const e = eq[0].pop();
        S.rendre(e.f);
        pris.splice(pris.indexOf(e.f), 1);
      }
      while (eq[1].length > eq[0].length) {
        const e = eq[1].pop();
        S.rendre(e.f);
        pris.splice(pris.indexOf(e.f), 1);
      }
      if (eq[0].length < 1) {
        for (const f of pris) S.rendre(f);
        return;
      }
      participants = pris;
      try {
        await Promise.all([...eq[0], ...eq[1]].map((e) => S.marcher(e.f.m, V(e.x, e.z), { vitesse: 2, courir: true })));
        enPlace = true;
        const centre = (l) => V(l.reduce((s, e) => s + e.x, 0) / l.length, l.reduce((s, e) => s + e.z, 0) / l.length);
        for (let k = 0; k < 2; k++) for (const e of eq[k]) S.tourner(e.f.m, centre(eq[1 - k]));
        await S.attendre(0.3);
        const tDebutLancers = S.temps();
        S.chaque(() => {
          if (S.detruit() || !enPlace) return false;
          if (S.temps() - tDebutLancers >= 3.5) {
            S.libererCamera?.();
            return false;
          }
          return true;
        });
        const geo = A.g(new T.SphereGeometry(1, 12, 9)), mat = S.lambert({ vertexColors: false, color: 14412282 }), fin = S.temps() + 30;
        const mainHaute = (f, out) => {
          A.main(f, false, out);
          const p = f.m.objet.position;
          out.y = Math.max(out.y, A.H(p.x, p.z) + 0.55 * f.taille);
          return out;
        };
        const touche = (e) => {
          if (e.occupe) return;
          e.occupe = true;
          geste(e.f, "rattraper", 0.75).then(() => {
            e.occupe = false;
            S.tourner(e.f.m, e.vise);
          });
        };
        const lanceur = async (e, k) => {
          e.vise = centre(eq[1 - k]);
          await S.attendre(Math.random() * 0.9);
          while (S.temps() < fin && !S.detruit()) {
            e.occupe = true;
            e.f.m.jouer("accroupi", { fondu: 0.15 });
            await S.attendre(0.32);
            const m = e.f.m, p = m.objet.position;
            S.trace(p.x + Math.sin(m.cap) * 0.32 * e.f.taille, p.z + Math.cos(m.cap) * 0.32 * e.f.taille, 0.1);
            await S.attendre(0.3);
            const cible = eq[1 - k][Math.floor(Math.random() * eq[1 - k].length)];
            S.tourner(m, cible.f.m.objet.position);
            const b = A.ajouter(new T.Mesh(geo, mat));
            b.scale.setScalar(0.11);
            let tenue = true;
            mainHaute(e.f, b.position);
            S.chaque(() => {
              if (!tenue) return false;
              mainHaute(e.f, b.position);
              return true;
            });
            m.jouer("lancer", { redemarrer: true });
            await S.attendre(0.36);
            tenue = false;
            const de = b.position.clone(), rate = Math.random() < 0.28, cp = cible.f.m.objet.position;
            const mx = cp.x + (Math.random() - 0.5) * 1.8, mz = cp.z + (Math.random() - 0.5) * 1.8;
            const a = rate ? V(mx, mz, A.H(mx, mz) + 0.08) : V(cp.x, cp.z, A.H(cp.x, cp.z) + 0.68 * cible.f.taille);
            const d = Math.hypot(a.x - de.x, a.z - de.z), duree = 0.58 + d * 0.08;
            await A.pendant(duree, (t) => {
              b.position.lerpVectors(de, a, t);
              b.position.y += Math.sin(t * Math.PI) * (1.1 + d * 0.15);
            });
            A.bouffee(b.position, rate ? 8 : 14, rate ? 0.7 : 1);
            retirerObjet(S, b);
            if (rate) {
              S.trace(a.x, a.z, 0.12);
              sonPouf.jouer();
            } else {
              touche(cible);
              sonPouf.jouer();
            }
            await S.attendre(0.35);
            m.jouer("repos", { fondu: 0.2 });
            e.occupe = false;
            await S.attendre(0.5 + Math.random() * 1);
          }
        };
        await Promise.all([...eq[0].map((e) => lanceur(e, 0)), ...eq[1].map((e) => lanceur(e, 1))]);
        for (const e of [...eq[0], ...eq[1]]) {
          e.f.m.bras = null;
          S.tourner(e.f.m, centre(eq[1 - (eq[0].includes(e) ? 0 : 1)]));
          e.f.m.jouer(Math.random() < 0.5 ? "content" : "applaudir", { fondu: 0.2 });
        }
        await S.attendre(2.2);
      } finally {
        sonPouf.fermer();
        participants = [];
        enPlace = false;
        for (const f of pris) S.rendre(f);
      }
    } };
  });
  inscrire("luge", (S) => {
    const A = aides(S), T = S.T, { V } = A;
    const lignes = lignesBosse(S.relief.bosse);
    let indice = 0, chemin = new T.CatmullRomCurve3(lignes[0].map(([x, z]) => V(x, z))), L = chemin.getLength(), acteursLuge = [];
    const choisirPiste = () => {
      indice = tirerLigne(lignes, indice);
      chemin = new T.CatmullRomCurve3(lignes[indice].map(([x, z]) => V(x, z)));
      L = chemin.getLength();
      return chemin;
    };
    const CADRE_MONTEE_BOSSE = { recul: 14, hauteur: 9.5, hauteurLibre: 13.5, angle: 0.15, marge: 2, suivi: 2.4, differee: true };
    const CADRE_DESCENTE_BOSSE = { recul: 9.5, hauteur: 5.8, hauteurLibre: 10.5, angle: 0.12, marge: 1.8, suivi: 4.5 };
    S.lieu?.("luge", () => [chemin.getPointAt(0), chemin.getPointAt(0.5), chemin.getPointAt(1), ...acteursLuge.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z])], false, CADRE_MONTEE_BOSSE);
    const cap = (u) => {
      const t = chemin.getTangentAt(Math.min(0.999, Math.max(0, u)));
      return Math.atan2(t.x, t.z);
    };
    const fabriquer = () => {
      const g = A.g, P = [], courbe = new T.CatmullRomCurve3([V(0, -0.62, 0.03), V(0, 0.35, 0), V(0, 0.58, 0.05), V(0, 0.68, 0.19), V(0, 0.6, 0.3)]);
      const patin = g(new T.TubeGeometry(courbe, 24, 0.024, 6)), jambe = g(new T.CylinderGeometry(0.016, 0.016, 0.12, 6)), planche = A.doux(0.1, 0.028, 1.08), traverse = A.doux(0.5, 0.03, 0.06);
      for (const s of [-1, 1]) {
        P.push([patin, 13644844, S.M4(s * 0.21, 0, 0)]);
        for (const z of [-0.42, 0, 0.36]) P.push([jambe, 13644844, S.M4(s * 0.21, 0.085, z)]);
      }
      for (const x of [-0.165, -0.055, 0.055, 0.165]) P.push([planche, 13802076, S.M4(x, 0.16, -0.02)]);
      for (const z of [-0.45, 0, 0.38]) P.push([traverse, 11038780, S.M4(0, 0.132, z)]);
      const o = new T.Group();
      o.add(S.maillage(P, S.phong({ shininess: 30, specular: 3355443 })));
      o.rotation.order = "YXZ";
      return A.ajouter(o);
    };
    const poser = (o, x, z, c) => {
      const dx = Math.sin(c) * 0.5, dz = Math.cos(c) * 0.5, av = A.H(x + dx, z + dz), ar = A.H(x - dx, z - dz);
      o.position.set(x, (av + ar) / 2 - 0.03, z);
      o.rotation.set(-Math.atan2(av - ar, 1), c, 0);
    };
    const sillonEn = (p, c, tout) => {
      const cx = Math.cos(c), sz = -Math.sin(c);
      A.marquer([p.x, p.z, 0.26], tout);
      for (const s of [-1, 1]) A.marquer([p.x + cx * 0.21 * s, p.z + sz * 0.21 * s, 0.24, 0.075, c, 1], tout);
    };
    const sillon = (u, tout) => sillonEn(chemin.getPointAt(u), cap(u), tout);
    const PORT_LUGE = 0.48, PORT_LUGE_DEVANT = 0.34, PLANCHE_Y = 0.178;
    const ass = new T.Vector3(), asseoir = (o, f, dz) => {
      const m = f.m, c = o.rotation.y, rx = o.rotation.x, hP = 0.42 * f.taille;
      const p = ass.set(0, PLANCHE_Y - hP * (1 - Math.cos(rx)), dz + hP * Math.sin(rx)).applyEuler(o.rotation);
      m.horsNeige = true;
      m.objet.position.set(o.position.x + p.x, o.position.y + p.y, o.position.z + p.z);
      m.salto.rotation.x = rx;
      m.capVise = c;
      synchroniser(f);
    };
    const leverSurLuge = async (o, f, dz) => {
      const m = f.m, c = o.rotation.y, p = ass.set(0, PLANCHE_Y, dz).applyEuler(o.rotation);
      m.objet.position.y = yMii(S, f);
      m.horsNeige = true;
      synchroniser(f);
      await m.sauterVers(V(o.position.x + p.x, o.position.z + p.z, o.position.y + p.y), { hauteur: 0.25 }).catch(() => {
      });
      m.jouer("assisSol", { fondu: 0.18 });
      asseoir(o, f, dz);
    };
    const descendreLuge = async (f, dx, dz) => {
      const m = f.m, p = m.objet.position, lx = p.x + dx, lz = p.z + dz, yFin = S.decal(lx, lz);
      m.salto.rotation.x = 0;
      synchroniser(f);
      await m.sauterVers(V(lx, lz, yFin), { hauteur: 0.3 }).catch(() => {
      });
      poserAuSol(S, f, lx, lz);
    };
    let tracePosee = false, lugeGaree = null;
    const PAS = 0.13, tracer = (tout) => {
      if (tracePosee) return;
      tracePosee = true;
      for (let d = 0; d <= L; d += PAS) sillon(d / L, tout);
    };
    const garer = () => {
      if (lugeGaree || S.affaires.posee("luge")) return;
      const o = lugeGaree = fabriquer(), p = chemin.getPointAt(1);
      poser(o, p.x, p.z, cap(1));
      S.affaires.poser("luge", o, 0.7);
    };
    S.affaires.activite("luge", {
      jour: "12-15",
      rayon: 0.7,
      prise: [PORT_LUGE, PORT_LUGE_DEVANT],
      fabriquer,
      coucher: poser,
      place: () => {
        const p = chemin.getPointAt(1);
        return [p.x, p.z, cap(1)];
      },
      jouer: async (f, a) => {
        const o = a.objet, m = f.m;
        choisirPiste();
        m.bras = "tenir";
        const de = chemin.getPointAt(0), c0 = cap(0);
        await S.marcher(m, V(de.x - Math.sin(c0) * 0.55, de.z - Math.cos(c0) * 0.55), { vitesse: 1.15, courir: true });
        o.userData.lache = true;
        const p0 = o.position.clone(), q0 = o.quaternion.clone();
        poser(o, de.x, de.z, c0);
        const p1 = o.position.clone(), q1 = o.quaternion.clone();
        m.jouer("affaisser", { fondu: 0.2 });
        S.tourner(m, chemin.getPointAt(0.25));
        await A.pendant(0.65, (t) => {
          const k = S.lisse(t), arc = Math.sin(k * Math.PI);
          o.position.lerpVectors(p0, p1, k);
          o.position.x += Math.sin(c0) * 0.35 * arc;
          o.position.z += Math.cos(c0) * 0.35 * arc;
          o.position.y += 0.18 * arc;
          o.quaternion.slerpQuaternions(q0, q1, k);
        });
        S.son("poser");
        await leverSurLuge(o, f, 0.08);
        let assis = true;
        S.chaque(() => {
          if (!assis) return false;
          asseoir(o, f, 0.08);
          return true;
        });
        await S.attendre(0.5);
        m.bras = "tenir";
        let fait = 0, poudre = 0, choc = null;
        S.son("glisse");
        await A.pendant(5.2, (t) => {
          if (choc) return;
          const u = Math.min(1, (1 - Math.cos(Math.PI * Math.pow(t, 0.75))) / 2), p = chemin.getPointAt(u), c = cap(u) + Math.sin(t * Math.PI) * 0.05 + (t > 0.85 ? (t - 0.85) * 1.4 : 0);
          poser(o, p.x, p.z, c);
          asseoir(o, f, 0.08);
          choc = S.collision(p, 0.45, [f], Math.sin(c), Math.cos(c));
          if (choc) {
            assis = false;
            m.salto.rotation.x = 0;
            poserAuSol(S, f, p.x, p.z);
          }
          while (fait <= u * L) {
            sillon(Math.min(1, fait / L), false);
            fait += PAS;
          }
          if ((poudre += S.dt()) > 0.14 && t > 0.1) {
            poudre = 0;
            A.bouffee(V(p.x, p.z, A.H(p.x, p.z) + 0.05), 2, 0.45 * Math.sin(t * Math.PI));
          }
        });
        if (choc) await choc;
        await S.attendre(0.4);
        m.bras = null;
        assis = false;
        const cFin = o.rotation.y;
        await descendreLuge(f, Math.cos(cFin) * 0.75, -Math.sin(cFin) * 0.75);
        S.tourner(m, o.position);
        await geste(f, "content", 1.4);
      }
    });
    return {
      poserResultat: (aujourdhui) => {
        tracer(true);
        if (aujourdhui) garer();
      },
      jouer: async () => {
        choisirPiste();
        const haut = chemin.getPointAt(0), c0 = cap(0);
        const a = A.proche(haut.x, haut.z), b = a && A.proche(a.m.objet.position.x, a.m.objet.position.z);
        if (!a || !b) {
          if (a) S.rendre(a);
          tracer(true);
          if (!S.affaires.posee("luge")) garer();
          return;
        }
        acteursLuge = [a, b];
        S.cadrer?.(CADRE_MONTEE_BOSSE);
        try {
          const ex = S.affaires.prendre("luge");
          if (ex) {
            await S.affaires.ramasser(a, ex, PORT_LUGE, PORT_LUGE_DEVANT);
            ex.objet.userData.lache = true;
          }
          const o = lugeGaree = ex ? ex.objet : fabriquer();
          a.m.bras = "tenir";
          let porte = true;
          const porter = () => {
            if (!porte) return false;
            const m = a.m, p = m.objet.position, fx = Math.sin(m.cap), fz = Math.cos(m.cap);
            o.position.set(p.x + fx * PORT_LUGE_DEVANT * a.taille, yMii(S, a) + PORT_LUGE * a.taille, p.z + fz * PORT_LUGE_DEVANT * a.taille);
            o.rotation.set(0.18, m.cap, 0);
            return true;
          };
          porter();
          S.chaque(porter);
          const bas = chemin.getPointAt(0.85), derriere = (d, l = 0) => V(haut.x - Math.sin(c0) * d + Math.cos(c0) * l, haut.z - Math.cos(c0) * d - Math.sin(c0) * l);
          await Promise.all([S.marcher(a.m, V(bas.x, bas.z + 0.5), { vitesse: 1.15, courir: true }), S.marcher(b.m, V(bas.x + 0.8, bas.z - 0.4), { vitesse: 1.15, courir: true })]);
          S.demarrerCamera?.(CADRE_MONTEE_BOSSE);
          await Promise.all([S.marcher(a.m, derriere(0.2, 0.55), { vitesse: 1.15, courir: true }), S.marcher(b.m, derriere(0.3, -0.7), { vitesse: 1.15, courir: true })]);
          porte = false;
          a.m.bras = null;
          const de = o.position.clone(), r0 = o.rotation.y;
          a.m.jouer("affaisser", { fondu: 0.2 });
          S.tourner(a.m, haut);
          await A.pendant(0.65, (t) => {
            const k = S.lisse(t), arc = Math.sin(k * Math.PI);
            poser(o, haut.x, haut.z, c0);
            const y = o.position.y, rx = o.rotation.x;
            o.position.lerpVectors(de, V(haut.x, haut.z, y), k);
            o.position.x += Math.sin(c0) * 0.35 * arc;
            o.position.z += Math.cos(c0) * 0.35 * arc;
            o.position.y += 0.18 * arc;
            o.rotation.set(rx * k, S.versCap(r0, c0, k), 0);
          });
          A.obstacleTemporaire(o, 0.7);
          S.son("poser");
          await S.attendre(0.3);
          a.m.jouer("repos", { fondu: 0.2 });
          S.suivre?.(o, CADRE_DESCENTE_BOSSE);
          const places = [[a, 0.12], [b, -0.32]];
          for (const [f, dz] of places) await leverSurLuge(o, f, dz);
          let assis = true;
          S.chaque(() => {
            if (!assis) return false;
            for (const [f, dz] of places) asseoir(o, f, dz);
            return true;
          });
          await S.attendre(0.6);
          a.m.bras = "tenir";
          let dernier = 0, poudre = 0, choc = null;
          S.son("glisse");
          await A.pendant(5.6, (t) => {
            if (choc) return;
            const u = Math.min(1, (1 - Math.cos(Math.PI * Math.pow(t, 0.75))) / 2), p = chemin.getPointAt(u), c2 = cap(u) + Math.sin(t * Math.PI) * 0.06 + (t > 0.85 ? (t - 0.85) * 1.6 : 0);
            poser(o, p.x, p.z, c2);
            for (const [f, dz] of places) asseoir(o, f, dz);
            choc = S.collision(p, 0.55, [a, b], Math.sin(c2), Math.cos(c2));
            if (choc) {
              assis = false;
              for (const [f] of places) {
                f.m.salto.rotation.x = 0;
                poserAuSol(S, f, f.m.objet.position.x, f.m.objet.position.z);
              }
            }
            while (dernier <= u * L) {
              sillon(Math.min(1, dernier / L), false);
              dernier += PAS;
            }
            if ((poudre += S.dt()) > 0.12 && t > 0.1) {
              poudre = 0;
              for (const s of [-1, 1]) A.bouffee(V(p.x + Math.cos(c2) * 0.3 * s, p.z - Math.sin(c2) * 0.3 * s, A.H(p.x, p.z) + 0.05), 2, 0.35 + 0.4 * Math.sin(t * Math.PI));
            }
          });
          if (choc) await choc;
          A.bouffee(V(o.position.x + Math.sin(o.rotation.y) * 0.6, o.position.z + Math.cos(o.rotation.y) * 0.6, o.position.y + 0.1), 14, 0.9);
          await S.attendre(0.5);
          a.m.bras = null;
          assis = false;
          tracePosee = true;
          o.userData.nettoyer();
          const c = o.rotation.y;
          S.affaires.poser("luge", o, 0.7);
          await Promise.all([[a, 1], [b, -1]].map(([f, s]) => descendreLuge(f, Math.cos(c) * 0.75 * s, -Math.sin(c) * 0.75 * s)));
          for (const f of [a, b]) S.tourner(f.m, chemin.getPointAt(0));
          await Promise.all([geste(a, "content", 1.6), geste(b, "applaudir", 1.6)]);
        } finally {
          acteursLuge = [];
          S.rendre(a);
          S.rendre(b);
        }
      }
    };
  });
  const ARCHE = { rc: 0.85, r: 1.2, za: -0.95 };
  inscrire("couronne", (S) => {
    const A = aides(S), T = S.T, { V } = A;
    let couronne = null;
    const P = (x, z, y = 0) => S.portailPoint(x, z, y), o0 = P(0, 0), o1 = P(0, 1), cap = Math.atan2(o1.x - o0.x, o1.z - o0.z);
    const ACCROCHE = [0, ARCHE.za + 0.19, ARCHE.rc + ARCHE.r + 0.65];
    let acteursCouronne = [];
    const portailCasse = () => S.C?.etatPortail?.() === "detruit";
    S.lieu?.("couronne", () => [P(...ACCROCHE), P(0, 1.8), ...acteursCouronne.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z])], false, { recul: 7.5, hauteur: 4.5, hauteurLibre: 8.5, angle: cap });
    const fabriquer = () => {
      const g = A.g, Pc = [], h = hasard(1612), s = new T.Shape(), RR = 0.44;
      s.moveTo(0, -0.5);
      const cote = (k) => {
        for (let i = 1; i <= 6; i++) {
          const y = -0.5 + i / 6.5, w = 0.26 * Math.sin(Math.PI * (y + 0.5) / 1.05);
          s.lineTo(k * (w + (i % 2 ? 0.07 : -0.02)), y);
        }
      };
      cote(1);
      s.lineTo(0, 0.5);
      for (let i = 6; i >= 1; i--) {
        const y = -0.5 + i / 6.5, w = 0.26 * Math.sin(Math.PI * (y + 0.5) / 1.05);
        s.lineTo(-(w + (i % 2 ? 0.07 : -0.02)), y);
      }
      s.lineTo(0, -0.5);
      const feuille = g(new T.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 1 }));
      feuille.center();
      const VERTS = [2059066, 2785352, 1530415, 2322237];
      Pc.push([g(new T.TorusGeometry(RR, 0.07, 10, 48)), 1592620, S.M4()]);
      for (let i = 0; i < 96; i++) {
        const a = i / 96 * Math.PI * 2 + h() * 0.06, r = RR + h() * 0.07, e = 0.12 + h() * 0.04;
        Pc.push([feuille, VERTS[i % 4], S.M4(Math.cos(a) * r, Math.sin(a) * r, 0.03 + h() * 0.07, e, e, e, (h() - 0.5) * 0.7, (h() - 0.5) * 0.7, a + Math.PI / 2 + (h() - 0.5) * 1.3)]);
      }
      const baie = g(new T.SphereGeometry(1, 10, 8));
      for (let i = 0; i < 15; i++) {
        const a = (i + 0.3) / 15 * Math.PI * 2 + 0.2, r = RR + (h() - 0.5) * 0.06;
        for (let j = 0; j < 3; j++) {
          const b = a + (j - 1) * 0.07;
          Pc.push([baie, 13836589, S.M4(Math.cos(b) * (r + (j === 1 ? 0.03 : 0)), Math.sin(b) * (r + (j === 1 ? 0.03 : 0)), 0.12, 0.026)]);
        }
      }
      const boucle = g(new T.TorusGeometry(0.065, 0.022, 8, 16));
      for (const k of [-1, 1]) {
        Pc.push([boucle, 12984106, S.M4(k * 0.075, -RR - 0.01, 0.14, 1, 0.62, 1, 0, 0, k * 0.45)]);
        Pc.push([A.doux(0.045, 0.17, 0.014), 11868966, S.M4(k * 0.05, -RR - 0.13, 0.13, 1, 1, 1, 0, 0, k * 0.28)]);
      }
      Pc.push([baie, 12984106, S.M4(0, -RR - 0.01, 0.15, 0.035)]);
      for (let i = 0; i < 9; i++) {
        const a = Math.PI / 2 + (i - 4) * 0.17, r = RR + 0.03;
        Pc.push([baie, 16054525, S.M4(Math.cos(a) * r, Math.sin(a) * r + 0.06, 0.07, 0.075, 0.03, 0.06, 0, 0, a - Math.PI / 2), true]);
      }
      const o = new T.Group();
      o.add(S.maillage(Pc, S.phong({ shininess: 45, specular: 4473924 })));
      const NL = 24, am = new T.InstancedMesh(baie, S.garder(new T.MeshBasicMaterial()), NL), M = new T.Matrix4();
      am.frustumCulled = false;
      am.raycast = () => {
      };
      for (let i = 0; i < NL; i++) {
        const a = (i + 0.5) / NL * Math.PI * 2, r = RR + (i % 2 ? 0.07 : -0.05);
        am.setMatrixAt(i, M.makeScale(0.024, 0.024, 0.024).setPosition(Math.cos(a) * r, Math.sin(a) * r, 0.17));
      }
      const halo = new T.Mesh(g(new T.TorusGeometry(RR + 0.03, 0.09, 8, 48)), S.garder(new T.MeshBasicMaterial({ color: 16761962, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })));
      halo.raycast = () => {
      };
      o.add(am, halo);
      o.userData.lumieres = { am, halo };
      allumer(o, 0, 0);
      return A.ajouter(o);
    };
    const TEINTES = [16773572, 16762954, 16734792, 16773572], tc = new T.Color();
    const allumer = (o, t, k) => {
      const { am, halo } = o.userData.lumieres;
      for (let i = 0; i < am.count; i++) am.setColorAt(i, tc.set(TEINTES[i % 4]).multiplyScalar(0.18 + 0.82 * k * (0.6 + 0.4 * Math.sin(t * 2.3 + i * 1.9))));
      am.instanceColor.needsUpdate = true;
      halo.material.opacity = k * ((S.nuit?.() ? 0.1 : 0.05) + 0.02 * Math.sin(t * 1.4));
    };
    const accrocher = (o) => {
      o.position.copy(P(...ACCROCHE));
      o.rotation.set(0, cap, 0);
      o.scale.setScalar(1);
      let t = 0;
      S.chaque(() => {
        o.visible = !S.C.portailHabille?.() && !portailCasse();
        t += S.dt();
        allumer(o, t, Math.min(1, t / 1.5));
        return !!o.parent;
      });
    };
    const HAUT_E = 2.75, RECUL = 0.7, LE = Math.hypot(HAUT_E, RECUL), PIED = [0.9, ARCHE.za + 0.69], PENTE = -Math.atan2(RECUL, HAUT_E);
    const echelle = () => {
      const g = A.g, Pe = [], mont = A.doux(0.05, LE, 0.045), bar = g(new T.CylinderGeometry(0.018, 0.018, 0.4, 6));
      for (const s of [-1, 1]) Pe.push([mont, 11894342, S.M4(s * 0.2, LE / 2, 0)]);
      for (let y = 0.25; y < LE - 0.1; y += 0.27) Pe.push([bar, 10250810, S.M4(0, y, 0, 1, 1, 1, 0, 0, Math.PI / 2)]);
      const o = new T.Group();
      o.add(S.maillage(Pe, S.phong({ shininess: 20 })));
      o.rotation.order = "YXZ";
      return A.ajouter(o);
    };
    const COUCHEE = [2.25, ARCHE.za + 0.3];
    const coucher = (e, solide = true) => {
      const d = P(0, -1), dx = d.x - o0.x, dz = d.z - o0.z, c = P(...COUCHEE), x0 = c.x - dx * LE / 2, z0 = c.z - dz * LE / 2, x1 = c.x + dx * LE / 2, z1 = c.z + dz * LE / 2, h0 = A.H(x0, z0), h1 = A.H(x1, z1);
      e.position.set(x0, h0 + 0.025, z0);
      e.rotation.set(Math.PI / 2 - Math.atan2(h1 - h0, LE), Math.atan2(dx, dz), 0);
      if (solide) {
        const debut = S.C.obstacles.length;
        for (const k of [-0.35, 0, 0.35]) S.solide(c.x + dx * LE * k, c.z + dz * LE * k, 0.32);
        obstaclesCouchee = S.C.obstacles.slice(debut);
      }
    };
    let couchee = null, obstaclesCouchee = [];
    const auCou = (f, o) => {
      const m = f.m, t = m.taille, p = m.objet.position, fx = Math.sin(m.cap), fz = Math.cos(m.cap), b = 0.6;
      o.position.set(p.x + fx * (0.08 - 0.33 * Math.sin(b)) * t, p.y + (0.5 - 0.33 * Math.cos(b)) * t, p.z + fz * (0.08 - 0.33 * Math.sin(b)) * t);
      o.rotation.set(b, m.cap, 0);
    };
    return {
      bloquee: portailCasse,
      poserResultat: () => {
        if (portailCasse()) {
          S.chaque(() => {
            if (portailCasse()) return true;
            if (!couronne) accrocher(couronne = fabriquer());
            if (!couchee) coucher(couchee = echelle());
            return false;
          });
          return;
        }
        if (!couronne) accrocher(couronne = fabriquer());
        if (!couchee) coucher(couchee = echelle());
      },
      jouer: async () => {
        if (portailCasse()) return;
        const devant = P(0, 3.2);
        const anciens = [couronne, couchee].filter(Boolean);
        if (anciens.length) {
          await A.pendant(0.5, (t) => {
            const s = Math.max(0.01, 1 - S.lisse(t));
            for (const o of anciens) o.scale.setScalar(s);
          });
          for (const o of anciens) retirerObjet(S, o);
        }
        for (const o of obstaclesCouchee) {
          const i = S.C.obstacles.indexOf(o);
          if (i >= 0) S.C.obstacles.splice(i, 1);
        }
        obstaclesCouchee = [];
        couronne = couchee = null;
        const a = A.proche(devant.x, devant.z), b = a && A.proche(devant.x, devant.z);
        if (!a || !b) {
          if (a) S.rendre(a);
          accrocher(couronne = fabriquer());
          coucher(couchee = echelle());
          return;
        }
        acteursCouronne = [a, b];
        try {
          const e = echelle(), c = fabriquer();
          c.rotation.order = "YXZ";
          S.tenir(b, c, 0.62, 0.36);
          let porte = true, cE = null;
          const porter = () => {
            const m = a.m, p = m.objet.position;
            cE = cE == null ? m.cap : S.versCap(cE, m.cap, 1 - Math.exp(-S.dt() * 5));
            e.position.set(p.x - Math.sin(cE) * LE / 2, yMii(S, a) + 1.18 * a.taille, p.z - Math.cos(cE) * LE / 2);
            e.rotation.set(Math.PI / 2, cE, 0);
          };
          porter();
          S.chaque(() => {
            if (!porte) return false;
            porter();
            return true;
          });
          const pied = P(PIED[0], PIED[1]), cote = P(PIED[0] + 0.55, PIED[1] + 0.9);
          await Promise.all([a.m.allerVers(V(cote.x, cote.z), { vitesse: 0.8, anim: "porterMarche", ensuite: "porter" }).catch(() => {
          }), S.attendre(1).then(() => S.marcher(b.m, P(0.2, PIED[1] + 1.4), { vitesse: 0.8 }))]);
          S.tourner(a.m, pied);
          await S.attendre(0.3);
          porte = false;
          const de = e.position.clone(), qa = e.quaternion.clone(), qb = new T.Quaternion().setFromEuler(new T.Euler(PENTE, cap, 0, "YXZ"));
          a.m.jouer("hisser", { fondu: 0.2 });
          await A.pendant(1, (t) => {
            const k = S.lisse(t);
            e.position.lerpVectors(de, pied, k);
            e.position.y += Math.sin(k * Math.PI) * 0.5;
            e.quaternion.slerpQuaternions(qa, qb, k);
          });
          S.son("poser");
          a.m.jouer("repos", { fondu: 0.2 });
          a.m.bras = "tenir";
          A.obstacleTemporaire(e, 0.35);
          const capE = cap + Math.PI, MONTEE = ACCROCHE[2] - 0.475 * b.taille, EC = 0.25;
          await S.marcher(b.m, P(PIED[0], PIED[1] + EC), { vitesse: 0.7 });
          b.m.capVise = capE;
          await S.attendre(0.3);
          c.userData.lache = true;
          b.m.bras = null;
          b.m.jouer("brandir", { fondu: 0.25 });
          {
            const d0 = c.position.clone(), q0 = c.quaternion.clone(), cible = new T.Object3D();
            cible.rotation.order = "YXZ";
            await A.pendant(1, (t) => {
              const k = S.lisse(t);
              auCou(b, cible);
              c.position.lerpVectors(d0, cible.position, k);
              c.position.y += Math.sin(k * Math.PI) * 0.45 * b.taille;
              c.quaternion.slerpQuaternions(q0, cible.quaternion, k);
            });
          }
          let auCouV = true;
          S.chaque(() => {
            if (!auCouV) return false;
            auCou(b, c);
            return true;
          });
          const monte = (k) => {
            const m = b.m, hk = k * MONTEE;
            const q = P(PIED[0], PIED[1] - RECUL * hk / HAUT_E + EC, 0);
            m.objet.position.set(q.x, surLaNeige(S, q.x, q.z, pied.y + hk), q.z);
            m.cap = m.capVise = capE;
            const n = hk / 0.27;
            for (const r of [b.v, m]) if (r) {
              r.pasN = Math.floor(n);
              r.pasQ = n % 1;
            }
          };
          b.m.jouer("grimper", { fondu: 0.2 });
          await A.pendant(0.27 * Math.ceil(MONTEE / 0.27) * 1.5, (t) => monte(t));
          const but = P(...ACCROCHE), bord = P(0.54, ACCROCHE[1] + 0.03, ACCROCHE[2]), OFF = bord.clone().sub(but), mains = new T.Vector3(), w = new T.Vector3();
          const tenue = (o) => o.position.addVectors(A.main(b, true, mains), A.main(b, false, w)).multiplyScalar(0.5).sub(OFF);
          const haut = b.m.objet.position.clone();
          auCouV = false;
          S.tourner(b.m, bord);
          b.m.jouer("brasTendus", { fondu: 0.45 });
          {
            const d0 = c.position.clone(), q0 = c.quaternion.clone(), q1 = new T.Quaternion().setFromEuler(new T.Euler(0, cap, 0, "YXZ")), cible = new T.Object3D();
            await A.pendant(1, (t) => {
              const k = S.lisse(t);
              tenue(cible);
              c.position.lerpVectors(d0, cible.position, k);
              c.position.y += Math.sin(k * Math.PI) * 0.3 * b.taille;
              c.quaternion.slerpQuaternions(q0, q1, k);
            });
          }
          const D = but.clone().sub(tenue(new T.Object3D()));
          await A.pendant(0.9, (t) => {
            b.m.objet.position.copy(haut).addScaledVector(D, S.lisse(t));
            tenue(c);
          });
          accrocher(c);
          couronne = c;
          S.son("poser");
          await S.attendre(0.6);
          b.m.jouer("grimper", { fondu: 0.3 });
          S.tourner(b.m, P(PIED[0], -9));
          const penche = b.m.objet.position.clone();
          await A.pendant(0.5, (t) => {
            b.m.objet.position.lerpVectors(penche, haut, S.lisse(t));
            b.m.cap = b.m.capVise = capE;
          });
          await A.pendant(0.27 * Math.ceil(MONTEE / 0.27) * 1.2, (t) => monte(1 - t));
          b.m.objet.position.y = 0;
          b.m.jouer("repos", { fondu: 0.2 });
          a.m.bras = null;
          const vue = P(0.3, 2.4);
          await S.marcher(b.m, vue, { vitesse: 0.8 });
          S.tourner(b.m, but);
          S.tourner(a.m, but);
          await Promise.all([geste(b, "applaudir", 1.8), geste(a, "content", 1.8)]);
          S.rendre(b);
          S.tourner(a.m, pied);
          await S.attendre(0.2);
          const de2 = e.position.clone(), q2 = e.quaternion.clone();
          a.m.jouer("hisser", { fondu: 0.2 });
          const p0 = a.m.objet.position, qp = new T.Quaternion().setFromEuler(new T.Euler(Math.PI / 2, a.m.cap, 0, "YXZ")), dp = V(p0.x - Math.sin(a.m.cap) * LE / 2, p0.z - Math.cos(a.m.cap) * LE / 2, p0.y + 1.05 * a.taille);
          await A.pendant(1.1, (t) => {
            const k = S.lisse(t);
            e.position.lerpVectors(de2, dp, k);
            e.position.y += Math.sin(k * Math.PI) * 0.4;
            e.quaternion.slerpQuaternions(q2, qp, k * k);
          });
          e.userData.nettoyer?.();
          porte = true;
          cE = e.rotation.y;
          S.chaque(() => {
            if (!porte) return false;
            porter();
            return true;
          });
          const loinC = P(COUCHEE[0] + 0.65, COUCHEE[1] + 1.6), pres = P(COUCHEE[0] + 0.65, COUCHEE[1]);
          await a.m.allerVers(V(loinC.x, loinC.z), { vitesse: 0.9, anim: "porterMarche", ensuite: "porter" }).catch(() => {
          });
          await a.m.allerVers(V(pres.x, pres.z), { vitesse: 0.7, anim: "porterMarche", ensuite: "porter" }).catch(() => {
          });
          porte = false;
          S.tourner(a.m, P(0, COUCHEE[1]));
          a.m.jouer("deposer", { fondu: 0.25 });
          {
            const d0 = e.position.clone(), q0 = e.quaternion.clone(), cible = new T.Object3D();
            cible.rotation.order = "YXZ";
            coucher(cible, false);
            await A.pendant(1, (t) => {
              const k = S.lisse(t);
              e.position.lerpVectors(d0, cible.position, k);
              e.quaternion.slerpQuaternions(q0, cible.quaternion, k);
            });
          }
          coucher(couchee = e);
          S.son("poser");
          await S.attendre(0.4);
          a.m.jouer("repos", { fondu: 0.25 });
          await S.attendre(0.4);
        } finally {
          acteursCouronne = [];
          S.rendre(a);
          S.rendre(b);
        }
      }
    };
  });
  inscrire("ski", (S) => {
    const A = aides(S), T = S.T, { V } = A;
    let tracePosee = false;
    const B = S.relief.bosse, lignes = lignesBosse(B);
    let indice = 2, chemin = new T.CatmullRomCurve3(lignes[2].map(([x, z]) => V(x, z))), L = chemin.getLength(), acteurSki = null;
    const choisirPiste = () => {
      indice = tirerLigne(lignes, indice);
      chemin = new T.CatmullRomCurve3(lignes[indice].map(([x, z]) => V(x, z)));
      L = chemin.getLength();
      return chemin;
    };
    const CADRE_MONTEE_SKI = { recul: 14, hauteur: 9.5, hauteurLibre: 13.5, angle: 0.15, marge: 2, suivi: 2.4, differee: true };
    const CADRE_DESCENTE_SKI = { recul: 9.5, hauteur: 5.8, hauteurLibre: 10.5, angle: 0.12, marge: 1.8, suivi: 4.5 };
    S.lieu?.("ski", () => [chemin.getPointAt(0), chemin.getPointAt(0.5), chemin.getPointAt(1), ...acteurSki?.m?.objet ? [[acteurSki.m.objet.position.x, acteurSki.m.objet.position.z]] : []], false, CADRE_MONTEE_SKI);
    const cap = (u) => {
      const t = chemin.getTangentAt(Math.min(0.999, Math.max(0, u)));
      return Math.atan2(t.x, t.z);
    };
    const traceEn = (p, c, i, tout) => {
      const cx = Math.cos(c), sz = -Math.sin(c);
      for (const s of [-1, 1]) A.marquer([p.x + cx * 0.1 * s, p.z + sz * 0.1 * s, 0.2, 0.07, c, 1], tout);
      if (i % 12 === 0) {
        const s = i / 12 % 2 ? 1 : -1;
        A.marquer([p.x + cx * 0.34 * s, p.z + sz * 0.34 * s, 0.07, 0.07, 0, 1], tout);
      }
    };
    const traces = (d0, d1, tout) => {
      for (let d = d0; d < d1; d += 0.1) {
        const u = d / L;
        traceEn(chemin.getPointAt(u), cap(u), Math.round(d / 0.1), tout);
      }
    };
    const fabriquer = () => {
      const g = A.g, s = new T.Shape();
      s.moveTo(-0.62, 0);
      s.lineTo(0.5, 0);
      s.quadraticCurveTo(0.66, 5e-3, 0.7, 0.1);
      s.lineTo(0.68, 0.11);
      s.quadraticCurveTo(0.62, 0.03, 0.5, 0.025);
      s.lineTo(-0.62, 0.025);
      s.lineTo(-0.62, 0);
      const profil = g(new T.ExtrudeGeometry(s, { depth: 0.075, bevelEnabled: false }));
      profil.translate(0, 0, -0.0375).rotateY(-Math.PI / 2);
      const matSki = S.phong({ shininess: 70, specular: 6710886 }), matBaton = S.lambert(), tige = g(new T.CylinderGeometry(0.01, 0.012, 0.95, 6)), poignee = g(new T.CylinderGeometry(0.02, 0.018, 0.13, 8)), rondelle = g(new T.TorusGeometry(0.045, 8e-3, 4, 12).rotateX(Math.PI / 2));
      const G = A.ajouter(new T.Group());
      const skis = [0, 1].map(() => {
        const o = new T.Group();
        o.add(S.maillage([[profil, 14169131, S.M4()], [A.doux(0.085, 0.04, 0.2), 2830136, S.M4(0, 0.04, -0.02)]], matSki));
        o.rotation.order = "YXZ";
        G.add(o);
        return o;
      });
      const batons = [0, 1].map(() => {
        const o = new T.Group();
        o.add(S.maillage([
          [tige, 10135224, S.M4(0, 0.475, 0)],
          [poignee, 2830136, S.M4(0, 0.9, 0)],
          [rondelle, 2830136, S.M4(0, 0.09, 0)]
        ], matBaton));
        G.add(o);
        return o;
      });
      G.userData.pieces = [...skis, ...batons];
      ranger(G);
      return G;
    };
    const RANGE = [[-0.06, 5e-3, 0, 0], [0.06, 5e-3, 0, 0], [-0.13, 0.05, -0.47, Math.PI / 2], [0.13, 0.05, -0.47, Math.PI / 2]], qR = new T.Quaternion(), eR = new T.Euler(), vR = new T.Vector3();
    const ranger = (G, k = 1, de = null) => G.userData.pieces.forEach((o, i) => {
      const [x, y, z, rx] = RANGE[i];
      qR.setFromEuler(eR.set(rx, 0, 0));
      if (!de) {
        o.position.set(x, y, z);
        o.quaternion.copy(qR);
        return;
      }
      o.position.lerpVectors(de[i][0], vR.set(x, y, z), k);
      o.quaternion.slerpQuaternions(de[i][1], qR, k);
    });
    const coucher = (G, x, z, c) => {
      G.position.set(x, A.H(x, z) + 5e-3, z);
      G.rotation.set(0, c, 0);
      ranger(G);
    };
    const poses = (G) => G.userData.pieces.map((o) => [o.position.clone(), o.quaternion.clone()]);
    const deballer = (G) => {
      G.updateMatrixWorld(true);
      for (const o of G.userData.pieces) o.matrixWorld.decompose(o.position, o.quaternion, o.scale);
      G.position.set(0, 0, 0);
      G.rotation.set(0, 0, 0);
    };
    const remballer = (G, x, z, c) => {
      G.position.set(x, A.H(x, z) + 5e-3, z);
      G.rotation.set(0, c, 0);
      G.updateMatrixWorld(true);
      const inv = G.matrixWorld.clone().invert();
      for (const o of G.userData.pieces) {
        o.updateMatrix();
        o.applyMatrix4(inv);
      }
      const de = poses(G);
      return A.pendant(0.5, (t) => ranger(G, S.lisse(t), de));
    };
    const HAUT = new T.Vector3(0, 1, 0), d3 = new T.Vector3(), w = new T.Vector3();
    const SKI_Y = 0.025, PRISE_SKI = [0.55, 0.26, 0.85], SKI_CARRE_MAX = 0.56, SKI_CARRE_GAIN = 0.82, SKI_CORPS_RATIO = 0.48, SKI_DU = 4e-3;
    const chausser = (f, G) => {
      const m = f.m, [ski0, ski1, bat0, bat1] = G.userData.pieces, skis = [ski0, ski1], batons = [bat0, bat1], de = poses(G), q = new T.Quaternion();
      let k = 0, porte = true, carre = 0;
      m.horsNeige = true;
      const habiller = (roulis) => {
        if (roulis !== void 0) carre = roulis;
        const p = m.objet.position, c = m.cap, cx = Math.cos(c), sz = -Math.sin(c), fx = Math.sin(c), fz = Math.cos(c), h = A.H(p.x, p.z);
        m.objet.position.y = h + SKI_Y;
        synchroniser(f);
        for (let i = 0; i < 2; i++) {
          const s = i ? -1 : 1, nom = i ? "ankle_r" : "ankle_l", o = f.v?.os?.find((b) => b.name === nom);
          let x = p.x + cx * 0.1 * s + fx * 0.04, z = p.z + sz * 0.1 * s + fz * 0.04;
          if (o) {
            f.v.ecrireOs?.();
            f.v.objet.updateMatrixWorld(true);
            d3.setFromMatrixPosition(o.matrixWorld);
            x = d3.x + fx * 0.04;
            z = d3.z + fz * 0.04;
          }
          const a = A.H(x + fx * 0.4, z + fz * 0.4), r = A.H(x - fx * 0.4, z - fz * 0.4);
          skis[i].position.set(x, (a + r) / 2, z);
          skis[i].rotation.set(-Math.atan2(a - r, 0.8), c, carre);
          A.main(f, i === 0, d3);
          w.set(p.x - fx * 0.5 + cx * 0.33 * s, 0, p.z - fz * 0.5 + sz * 0.33 * s);
          w.y = A.H(w.x, w.z) - 0.04;
          const dir = d3.clone().sub(w);
          if (dir.length() > 0.95) w.copy(d3).addScaledVector(dir.normalize(), -0.95);
          batons[i].position.copy(w);
          batons[i].quaternion.setFromUnitVectors(HAUT, d3.clone().sub(w).normalize());
        }
        if (k < 1) {
          k = Math.min(1, k + S.dt() / 0.5);
          const t = S.lisse(k);
          G.userData.pieces.forEach((o, i) => {
            o.position.lerpVectors(de[i][0], o.position, t);
            o.quaternion.copy(q.copy(de[i][1]).slerp(o.quaternion, t));
          });
        }
      };
      habiller();
      S.chaque(() => {
        if (!porte || !G.parent) return false;
        habiller();
        return true;
      });
      return { maj: habiller, fin: () => {
        porte = false;
        carre = 0;
        poserAuSol(S, f, m.objet.position.x, m.objet.position.z);
      } };
    };
    const glisser = async (m, pt, capU, Lp, majSki) => {
      let fait = 0, choc = null, carre = 0;
      const f = S.C.foule().find((g) => g.m === m);
      const p0 = pt(0), p1 = pt(1), descente = A.H(p0.x, p0.z) - A.H(p1.x, p1.z) > 0.1 || Math.hypot((p0.x - B.x) / B.rx, (p0.z - B.z) / B.rz) < 0.5;
      const slalomPt = (u) => {
        const p = pt(u), c = capU(u), env = Math.sin(u * Math.PI), amp = descente ? Math.sin(u * Math.PI * 5) * 0.85 * env : 0;
        return V(p.x + Math.cos(c) * amp, p.z - Math.sin(c) * amp, p.y);
      };
      const slalomCap = (u) => {
        const a = slalomPt(Math.max(0, u - SKI_DU)), b = slalomPt(Math.min(1, u + SKI_DU)), dx = b.x - a.x, dz = b.z - a.z;
        return dx * dx + dz * dz > 1e-10 ? Math.atan2(dx, dz) : capU(u);
      };
      const courbure = (u) => {
        const u0 = Math.max(0, u - SKI_DU), u1 = Math.min(1, u + SKI_DU), a = slalomPt(u0), b = slalomPt(u1), ds = Math.hypot(b.x - a.x, b.z - a.z);
        if (ds < 1e-5) return 0;
        const d = slalomCap(u1) - slalomCap(u0);
        return Math.atan2(Math.sin(d), Math.cos(d)) / ds;
      };
      const cap0 = m.cap;
      m.jouer(descente ? "skier" : "marcher", { fondu: 0.25 });
      m.vitesse = descente ? 1.35 : 0.85;
      await A.pendant(Lp / (descente ? 4.8 : 2.8), (t) => {
        if (choc) return;
        const p = slalomPt(t), avant = m.objet.position.clone(), capT = slalomCap(t);
        m.objet.position.x = p.x;
        m.objet.position.z = p.z;
        m.cap = m.capVise = t < 0.04 ? S.versCap(cap0, capT, S.lisse(t / 0.04)) : capT;
        const fondu = S.lisse(Math.min(1, t / 0.08)) * S.lisse(Math.min(1, (1 - t) / 0.08));
        const cible = descente ? SKI_CARRE_MAX * Math.tanh(-courbure(t) * (SKI_CARRE_GAIN / SKI_CARRE_MAX)) * fondu : 0;
        carre += (cible - carre) * (1 - Math.exp(-S.dt() * 16));
        m.roulis = carre * SKI_CORPS_RATIO;
        m.objet.rotation.z = m.roulis;
        majSki?.(carre);
        choc = S.collision(p, S.rayonMii(f), f ? [f] : [], p.x - avant.x, p.z - avant.z);
        while (fait < t * Lp) {
          const u = fait / Lp;
          traceEn(slalomPt(u), slalomCap(u), Math.round(fait / 0.1), false);
          fait += 0.1;
        }
      });
      m.roulis = 0;
      m.objet.rotation.z = 0;
      majSki?.(0);
      if (choc) await choc;
      m.vitesse = 1;
      m.jouer("repos", { fondu: 0.2 });
    };
    const deposerSkis = async (f, G, ch) => {
      const m = f.m, p = m.objet.position, c = m.cap, x = p.x + Math.cos(c) * 0.6, z = p.z - Math.sin(c) * 0.6;
      ch.fin();
      m.jouer("affaisser", { fondu: 0.2 });
      await remballer(G, x, z, c);
      m.jouer("repos", { fondu: 0.2 });
      S.affaires.poser("ski", G, 0.6);
    };
    const U_FIN = 1;
    const placeSkis = () => {
      const p = chemin.getPointAt(U_FIN), c = cap(U_FIN);
      return [p.x + Math.cos(c) * 0.6, p.z - Math.sin(c) * 0.6, c];
    };
    S.affaires.activite("ski", {
      jour: "12-18",
      rayon: 0.6,
      prise: PRISE_SKI,
      fabriquer,
      coucher,
      place: () => placeSkis(),
      jouer: async (f, a) => {
        const G = a.objet, m = f.m;
        choisirPiste();
        const depart = chemin.getPointAt(0);
        await S.marcher(m, depart, { vitesse: 1.15, courir: true });
        S.tourner(m, chemin.getPointAt(0.25));
        await S.attendre(0.3);
        G.userData.lache = true;
        m.bras = null;
        deballer(G);
        const ch = chausser(f, G);
        await S.attendre(0.6);
        await glisser(m, (u) => chemin.getPointAt(u), (u) => cap(u), L, ch.maj);
        await deposerSkis(f, G, ch);
        await geste(f, "content", 1.2);
      }
    });
    return {
      poserResultat: (aujourdhui) => {
        if (!tracePosee) {
          tracePosee = true;
          traces(0, L * U_FIN, true);
        }
        if (aujourdhui && !S.affaires.posee("ski")) {
          const G = fabriquer();
          coucher(G, ...placeSkis());
          S.affaires.poser("ski", G, 0.6);
        }
      },
      jouer: async () => {
        choisirPiste();
        const ex = S.affaires.prendre("ski"), f = ex ? A.proche(ex.objet.position.x, ex.objet.position.z) : A.proche(-12, 7.5);
        if (!f) {
          if (ex) S.affaires.poser("ski", ex.objet, 0.6);
          if (!tracePosee) {
            tracePosee = true;
            traces(0, L * U_FIN, true);
          }
          return;
        }
        const m = f.m;
        acteurSki = f;
        try {
          let G;
          if (ex) {
            await S.affaires.ramasser(f, ex, ...PRISE_SKI);
            G = ex.objet;
          } else {
            G = fabriquer();
            S.tenir(f, G, PRISE_SKI[0], PRISE_SKI[1], 0, PRISE_SKI[2]);
          }
          const bas = chemin.getPointAt(0.85), depart = chemin.getPointAt(0);
          await S.marcher(m, bas, { vitesse: 1.15, courir: true });
          S.demarrerCamera?.(CADRE_MONTEE_SKI);
          await S.marcher(m, depart, { vitesse: 1.15, courir: true });
          S.tourner(m, chemin.getPointAt(0.25));
          G.userData.lache = true;
          m.bras = null;
          deballer(G);
          const ch = chausser(f, G);
          await S.attendre(0.5);
          S.suivre?.(m.objet, CADRE_DESCENTE_SKI);
          await glisser(m, (u) => chemin.getPointAt(u * U_FIN), (u) => cap(u * U_FIN), L * U_FIN, ch.maj);
          tracePosee = true;
          await deposerSkis(f, G, ch);
          await geste(f, "content", 1.2);
        } finally {
          acteurSki = null;
          S.rendre(f);
        }
      }
    };
  });
  const ANGES = [[6.4, 9.8], [7.9, 10], [9.4, 9.7]];
  inscrire("anges", (S) => {
    const A = aides(S), T = S.T, { V } = A;
    const [dx, dz] = S.aLaVue?.(ANGES, 1.3) || [0, 0], places = ANGES.map(([x, z]) => [x + dx, z + dz]);
    let acteursAnges = [];
    S.lieu?.("anges", () => [...places, ...acteursAnges.filter((f) => f?.m?.objet).map((f) => [f.m.objet.position.x, f.m.objet.position.z])], false, { recul: 7.5, hauteur: 5.8, hauteurLibre: 10, angle: 0, differee: true });
    const ailes = (x, z, t, th0, th1, tout) => {
      for (let th = th0; th <= th1 + 1e-6; th += 0.16) for (const s of [-1, 1]) {
        const dx2 = s * Math.sin(th), dz2 = Math.cos(th), ex = x + s * 0.15 * t, ez = z - 0.4 * t;
        A.marquer([ex + dx2 * 0.24 * t, ez + dz2 * 0.24 * t, 0.46 * t, 0.14 * t, Math.atan2(dx2, dz2), 1], tout);
      }
    };
    const corps = (x, z, t, tout) => {
      A.marquer([x, z - 0.26 * t, 0.62 * t, 0.36 * t, 0, 1], tout);
      A.marquer([x, z - 0.7 * t, 0.46 * t, 0.44 * t, 0, 1], tout);
    };
    const jupe = (x, z, t, tout) => {
      for (let ph = 0; ph <= 0.42; ph += 0.14) for (const s of [-1, 1]) {
        const dx2 = s * Math.sin(ph), dz2 = Math.cos(ph);
        A.marquer([x + s * 0.06 * t + dx2 * 0.26 * t, z + 0.05 * t + dz2 * 0.26 * t, 0.5 * t, 0.15 * t, Math.atan2(dx2, dz2), 1], tout);
      }
    };
    const un = async (f, ex, ez, i) => {
      const e = { x: ex, z: ez }, m = f.m, t = f.taille;
      await S.attendre(i * 0.5);
      await S.marcher(m, V(e.x, e.z), { vitesse: 0.9 });
      const de = m.objet.position.clone();
      await A.pendant(0.25, (k) => {
        m.objet.position.x = de.x + (e.x - de.x) * k;
        m.objet.position.z = de.z + (e.z - de.z) * k;
      });
      S.tourner(m, V(e.x, e.z + 5));
      const cap0 = m.capVise;
      let aTerre = true, zL = e.z;
      S.chaque(() => {
        if (aTerre) {
          m.capVise = cap0;
          m.objet.position.x = e.x;
          m.objet.position.z = zL;
        }
        return aTerre;
      });
      await S.attendre(0.4 + i * 0.25);
      const [h] = S.sol(e.x, e.z), yDebout = yMii(S, f), yC = h - 0.26 * t;
      m.objet.position.y = yDebout;
      m.horsNeige = true;
      synchroniser(f);
      S.lisserNeige?.(e.x, e.z - 0.35, 1.35);
      if (i === 0) S.demarrerCamera?.();
      m.jouer("assisSol", { fondu: 0.55 });
      await A.pendant(0.9, (k) => {
        const q = S.lisse(k);
        m.objet.position.y = yDebout + (h - yDebout) * q;
        synchroniser(f);
      });
      m.jouer("ange", { fondu: 0.9, vitesse: 0 });
      await A.pendant(1.1, (k) => {
        const q = S.lisse(k);
        m.salto.rotation.x = -Math.PI / 2 * q;
        m.objet.position.y = h + (yC - h) * q;
        zL = e.z - 0.32 * t * q;
        synchroniser(f);
      });
      corps(e.x, e.z, t, false);
      A.bouffee(V(e.x, e.z - 0.3, h + 0.05), 8, 0.5);
      m.vitesse = 1;
      let th = 0.3, phJ = 0;
      await A.pendant(4.2, (k) => {
        const q = 0.5 - 0.5 * Math.cos(k * Math.PI * 6), v = 0.3 + 2.45 * q, pj = 0.42 * q;
        if (v > th) {
          ailes(e.x, e.z, t, th, v, false);
          th = v;
        }
        if (pj > phJ + 0.13) {
          jupe(e.x, e.z, t, false);
          phJ = pj;
        }
        synchroniser(f);
      });
      jupe(e.x, e.z, t, false);
      m.jouer("assisSol", { fondu: 0.7 });
      await A.pendant(1.1, (k) => {
        const q = S.lisse(k);
        m.salto.rotation.x = -Math.PI / 2 * (1 - q);
        m.objet.position.y = yC + (h - yC) * q;
        zL = e.z - 0.32 * t * (1 - q);
        synchroniser(f);
      });
      aTerre = false;
      m.salto.rotation.x = 0;
      m.jouer("repos", { fondu: 0.6 });
      const yFin = S.decal(e.x, e.z + 0.45);
      await A.pendant(0.85, (k) => {
        const q = S.lisse(k);
        m.objet.position.z = e.z + 0.45 * q;
        m.objet.position.y = h + (yFin - h) * q;
        synchroniser(f);
      });
      poserAuSol(S, f, e.x, e.z + 0.45);
      await S.marcher(m, V(e.x + (i - 1) * 0.2, e.z + 1), { vitesse: 0.8 });
      S.tourner(m, V(e.x, e.z - 0.3));
      await geste(f, i === 1 ? "content" : "applaudir", 2);
      S.rendre(f);
    };
    return {
      poserResultat: () => {
      },
      // (rien ne reste : l'empreinte s'efface avec la neige)
      jouer: async () => {
        const l = [];
        for (const [x, z] of places) {
          const f = A.proche(x, z - 2);
          if (f) l.push({ f, x, z });
        }
        acteursAnges = l.map((e) => e.f);
        try {
          await Promise.all(l.map((e, i) => un(e.f, e.x, e.z, i)));
        } finally {
          acteursAnges = [];
        }
      },
      // un ange de lui-même : un Mii pris au hasard sur la place, là où il est
      geste: async () => {
        const P = (S.C.foule?.() || []).filter((f2) => f2.actif && f2.v && !f2.prete && f2.etat === "pause"), c = P[Math.floor(Math.random() * P.length)];
        if (!c) return;
        const p = c.m.objet.position, f = A.proche(p.x, p.z);
        if (f) await un(f, f.m.objet.position.x, f.m.objet.position.z - 0.1, 0);
      }
    };
  });
  inscrire("chorale", (S) => {
    const A = aides(S), T = S.T, { V } = A;
    let cadre = [];
    S.lieu?.("chorale", () => cadre, false, { recul: 8.5, hauteur: 5.2, hauteurLibre: 10, angle: 0 });
    const NOTES = [["\u266A", "#e0383b"], ["\u266B", "#2f9e57"], ["\u266A", "#e8a21c"], ["\u266C", "#3d86e0"]];
    const texNote = ([s, c]) => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 96;
      const x = cv.getContext("2d");
      x.font = "bold 76px serif";
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.lineJoin = "round";
      x.lineWidth = 10;
      x.strokeStyle = "#fff";
      x.strokeText(s, 48, 52);
      x.fillStyle = c;
      x.fillText(s, 48, 52);
      const t = new T.CanvasTexture(cv);
      return S.garder(t);
    };
    const carnet = (couleur) => {
      const P = [], cv = A.doux(0.12, 0.012, 0.17), pg = A.doux(0.11, 8e-3, 0.16);
      for (const s of [-1, 1]) {
        P.push([cv, couleur, S.M4(s * 0.055, 0, 0, 1, 1, 1, 0, 0, s * 0.35)]);
        P.push([pg, 16513002, S.M4(s * 0.051, 0.011, 0, 1, 1, 1, 0, 0, s * 0.35)]);
      }
      const o = new T.Group(), m = S.maillage(P, S.lambert());
      m.rotation.x = -1.05;
      o.add(m);
      return A.ajouter(o);
    };
    const chantChorale = () => {
      const lireLS = (k, def) => {
        try {
          const v = typeof localStorage !== "undefined" ? localStorage.getItem(k) : null;
          return v == null ? def : JSON.parse(v);
        } catch (_) {
          return def;
        }
      };
      const volume = () => lireLS("pcv-musique", true) && lireLS("pcv-musique-disque", "theme") !== "aucune" && !window.__pcvModes?.coupe?.("musique") ? Math.max(0, Math.min(1, Number(lireLS("pcv-volume-musique", 0.3)) || 0)) : 0;
      const AC = window.AudioContext || window.webkitAudioContext;
      const AIR = [
        [62, 59, 50, 1, 0],
        [67, 62, 55, 1, 1],
        [67, 62, 55, 0.5, 1],
        [69, 64, 55, 0.5, 1],
        [67, 62, 55, 0.5, 0],
        [66, 62, 54, 0.5, 0],
        [64, 59, 52, 1, 0],
        [64, 59, 52, 1, 0],
        [64, 60, 52, 1, 0],
        [69, 64, 57, 1, 1],
        [69, 64, 57, 0.5, 1],
        [71, 67, 57, 0.5, 1],
        [69, 64, 57, 0.5, 0],
        [67, 64, 55, 0.5, 0],
        [66, 62, 54, 1, 0],
        [62, 57, 50, 1, 0],
        [62, 59, 50, 1, 0],
        [71, 67, 59, 1, 1],
        [71, 67, 59, 0.5, 1],
        [72, 67, 60, 0.5, 1],
        [71, 67, 59, 0.5, 0],
        [69, 64, 57, 0.5, 0],
        [67, 62, 55, 1, 0],
        [64, 59, 52, 1, 0],
        [62, 59, 50, 0.5, 0],
        [62, 59, 50, 0.5, 0],
        [64, 60, 52, 1, 1],
        [69, 64, 57, 1, 1],
        [66, 62, 50, 1, 0],
        [67, 62, 55, 3, 1]
      ];
      const TEMPO = 0.34, voix = /* @__PURE__ */ new Set();
      let ac = null, gain = null, f1 = null, f2 = null, prochaine = 0, idx = 0, ferme = false, fondu = 1;
      const chanterNote = (midi, t, d, force, detune) => {
        const osc = ac.createOscillator(), vib = ac.createOscillator(), vGain = ac.createGain(), env = ac.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(440 * 2 ** ((midi - 69) / 12), t);
        osc.detune.setValueAtTime(detune, t);
        vib.frequency.setValueAtTime(5.2, t);
        vGain.gain.setValueAtTime(3, t);
        vib.connect(vGain);
        vGain.connect(osc.frequency);
        env.gain.setValueAtTime(1e-4, t);
        env.gain.linearRampToValueAtTime(force, t + Math.min(0.045, d * 0.3));
        env.gain.setValueAtTime(force * 0.85, t + Math.max(0.05, d - 0.07));
        env.gain.exponentialRampToValueAtTime(1e-4, t + d);
        osc.connect(env);
        env.connect(f1);
        env.connect(f2);
        voix.add(osc);
        voix.add(vib);
        osc.onended = () => {
          voix.delete(osc);
          voix.delete(vib);
          osc.disconnect();
          vib.disconnect();
          vGain.disconnect();
          env.disconnect();
        };
        osc.start(t);
        vib.start(t);
        osc.stop(t + d + 0.02);
        vib.stop(t + d + 0.02);
      };
      const maj = () => {
        if (ferme || idx >= AIR.length) return;
        const vol = volume();
        if (!ac && AC && vol > 0) {
          try {
            ac = new AC();
            gain = ac.createGain();
            gain.gain.value = 0;
            gain.connect(ac.destination);
            f1 = ac.createBiquadFilter();
            f1.type = "bandpass";
            f1.frequency.value = 450;
            f1.Q.value = 4.2;
            f1.connect(gain);
            f2 = ac.createBiquadFilter();
            f2.type = "bandpass";
            f2.frequency.value = 950;
            f2.Q.value = 5;
            f2.connect(gain);
            prochaine = ac.currentTime + 0.05;
            ac.resume?.().catch?.(() => {
            });
            window.__pcvThemes?.attenuerFete?.(1);
          } catch (_) {
            return;
          }
        }
        if (!ac) return;
        gain.gain.setTargetAtTime(vol * 0.45 * fondu, ac.currentTime, 0.04);
        if (prochaine < ac.currentTime) prochaine = ac.currentTime;
        while (idx < AIR.length && prochaine < ac.currentTime + 0.2) {
          const [sop, alt, bas, dur, voy] = AIR[idx++], d = dur * TEMPO;
          f1.frequency.setTargetAtTime(voy ? 700 : 360, prochaine, 0.03);
          f2.frequency.setTargetAtTime(voy ? 1200 : 820, prochaine, 0.03);
          chanterNote(sop, prochaine, d * 0.92, 0.42, 3);
          chanterNote(alt, prochaine, d * 0.92, 0.28, -4);
          chanterNote(bas, prochaine, d * 0.94, 0.22, 0);
          prochaine += d;
        }
      };
      const attenue = (k) => {
        fondu = Math.max(0, Math.min(1, 1 - k));
        if (ac) window.__pcvThemes?.attenuerFete?.(fondu);
      };
      const finir = () => {
        if (ferme) return;
        ferme = true;
        voix.forEach((o) => {
          try {
            o.stop();
          } catch (_) {
          }
        });
        voix.clear();
        if (ac) {
          try {
            f1?.disconnect();
            f2?.disconnect();
            gain?.disconnect();
            ac.close?.().catch?.(() => {
            });
          } catch (_) {
          }
          ac = null;
          window.__pcvThemes?.attenuerFete?.(false);
        }
      };
      return { maj, attenue, finir };
    };
    const mg = new T.Vector3(), md = new T.Vector3();
    const poserCarnet = (f, k) => {
      const m = f.m, t = f.taille || 1, c = m.cap, fx = Math.sin(c), fz = Math.cos(c);
      if (f.v?.os?.some((b) => b.name === "wrist_l")) {
        A.main(f, true, mg);
        A.main(f, false, md);
        k.position.addVectors(mg, md).multiplyScalar(0.5);
        k.position.x += fx * 0.03 * t;
        k.position.z += fz * 0.03 * t;
        k.position.y += 0.02 * t;
      } else {
        const p = m.objet.position;
        k.position.set(p.x + fx * 0.22 * t, yMii(S, f) + 0.48 * t, p.z + fz * 0.22 * t);
      }
      k.rotation.set(0, c, 0);
    };
    return { poserResultat: () => {
    }, jouer: async () => {
      const sp0 = S.sapin() || [0, -2.4], R = (S.sapin() ? S.rayonSapin() : 1) + 2.1, chanteurs = [];
      const da = Math.max(0.24, 2.4 * (S.rayonMii?.({ taille: 1.15 }) || 0.32) / R);
      const [dx, dz] = S.aLaVue?.([...[0, 1, 2, 3, 4].map((i) => [sp0[0] + Math.sin((i - 2) * da) * R, sp0[1] + Math.cos((i - 2) * da) * R]), [sp0[0], sp0[1] + R + 1.9]]) || [0, 0], sp = [sp0[0] + dx, sp0[1] + dz];
      cadre = [[sp[0] - 3, sp[1] + R], [sp[0] + 3, sp[1] + R + 1.9]];
      for (let i = 0; i < 5; i++) {
        const a = (i - 2) * da, f = A.proche(sp[0] + Math.sin(a) * R, sp[1] + Math.cos(a) * R);
        if (f) chanteurs.push({ f, a, x: sp[0] + Math.sin(a) * R, z: sp[1] + Math.cos(a) * R });
      }
      if (chanteurs.length < 2) {
        for (const c of chanteurs) S.rendre(c.f);
        return;
      }
      const chef = A.proche(sp[0], sp[1] + R + 1.9), carnets = [], chant = chantChorale();
      let tient = true;
      try {
        await Promise.all([...chanteurs.map((c, i) => S.attendre(i * 0.2).then(() => S.marcher(c.f.m, V(c.x, c.z), { vitesse: 1 }))), chef ? S.marcher(chef.m, V(sp[0], sp[1] + R + 1.9), { vitesse: 0.9 }) : null]);
        for (const [i, c] of chanteurs.entries()) {
          c.cap = c.a;
          c.f.m.capVise = c.a;
          c.f.m.jouer("chorale", { fondu: 0.3 });
          const k = carnet(i % 2 ? 3046735 : 11740718);
          poserCarnet(c.f, k);
          A.pop(k, 0.3);
          carnets.push(k);
        }
        S.chaque(() => {
          if (!tient) return false;
          for (let i = 0; i < chanteurs.length; i++) if (carnets[i]?.parent) poserCarnet(chanteurs[i].f, carnets[i]);
          return true;
        });
        if (chef) S.tourner(chef.m, V(sp[0], sp[1] + R));
        await S.attendre(0.6);
        if (chef) chef.m.jouer("saluer", { fondu: 0.2 });
        const tex = NOTES.map(texNote), feuilles = [];
        let t = 0, emis = 0;
        for (let i = 0; i < 12; i++) {
          const s = new T.Sprite(S.garder(new T.SpriteMaterial({ map: tex[i % 4], transparent: true, depthWrite: false })));
          s.visible = false;
          s.renderOrder = 6;
          A.ajouter(s);
          feuilles.push({ s, t: 9 });
        }
        const CHANT = 9.2;
        await new Promise((ok) => S.chaque(() => {
          const dt = S.dt();
          t += dt;
          chant.maj();
          if (t > CHANT - 1.2) chant.attenue((t - (CHANT - 1.2)) / 1.2);
          for (const c of chanteurs) {
            c.f.m.capVise = c.cap + Math.sin(t * 2.2) * 0.1;
          }
          if (t < CHANT && (emis -= dt) <= 0) {
            emis = 0.32;
            const n = feuilles.find((x) => x.t > 2.4);
            if (n) {
              const c = chanteurs[Math.floor(Math.random() * chanteurs.length)], p = c.f.m.objet.position;
              n.t = 0;
              n.o = V(p.x + (Math.random() - 0.5) * 0.3, p.z, yMii(S, c.f) + 1.15 * c.f.taille);
              n.ph = Math.random() * 6;
              n.s.visible = true;
            }
          }
          let vivant = false;
          for (const n of feuilles) {
            if (n.t > 2.4) {
              n.s.visible = false;
              continue;
            }
            vivant = true;
            n.t += dt;
            const k = n.t / 2.4;
            n.s.position.set(n.o.x + Math.sin(n.t * 3 + n.ph) * 0.14, n.o.y + k * 1.3, n.o.z);
            n.s.scale.setScalar(0.3 * Math.min(1, n.t * 5));
            n.s.material.opacity = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
          }
          if (t >= CHANT && !vivant) {
            ok();
            return false;
          }
          return true;
        }));
        chant.finir();
        for (const n of feuilles) retirerObjet(S, n.s);
        if (chef) chef.m.bras = null;
        tient = false;
        for (const k of carnets) A.pendant(0.3, (q) => k.scale.setScalar(Math.max(0.01, 1 - q))).then(() => retirerObjet(S, k));
        for (const c of chanteurs) {
          c.f.m.capVise = c.cap;
          c.f.m.jouer("saluer", { fondu: 0.2 });
        }
        const publics = [];
        for (let i = 0; i < 3; i++) {
          const v = A.proche(sp[0] + (i - 1) * 2.5, sp[1] + R + 3);
          if (v) {
            S.tourner(v.m, V(sp[0], sp[1] + R));
            v.m.jouer("applaudir", { fondu: 0.2 });
            publics.push(v);
          }
        }
        if (chef) {
          chef.m.capVise = chef.m.cap + Math.PI;
          chef.m.jouer("content", { fondu: 0.2 });
        }
        await S.attendre(2.4);
        for (const c of chanteurs) S.rendre(c.f);
        for (const v of publics) S.rendre(v);
        if (chef) S.rendre(chef);
      } finally {
        tient = false;
        chant.finir();
      }
    } };
  });
})();
