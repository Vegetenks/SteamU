(() => {
  const R = window.__pcvArrivees ||= {};
  const d = () => window.THREE;
  const F = (e, a = {}) => new (d()).MeshLambertMaterial({ color: e, ...a });
  const B = (e, a = {}) => new (d()).MeshBasicMaterial({ color: e, ...a });
  const je = (e, a, t, r, n, o = 0, l = 0, p = 0) => {
    const c = new (d()).Mesh(new (d()).BoxGeometry(t, r, n), a);
    c.position.set(o, l, p);
    e.add(c);
    return c;
  };
  const O = (e, a, t, r, n, o = 0, l = 0, p = 0, c = 16) => {
    const f = new (d()).Mesh(new (d()).CylinderGeometry(t, r, n, c), a);
    f.position.set(o, l, p);
    e.add(f);
    return f;
  };
  const le = (e, a, t = 0) => {
    e.position.copy(a);
    e.rotation.y = t;
    e.updateMatrixWorld(true);
    const r = new (d()).Box3().setFromObject(e);
    if (Number.isFinite(r.min.y)) e.position.y += a.y - r.min.y;
    return e;
  };
  const U = (e) => {
    e.m.objet.rotation.order = "YXZ";
    if (e.v) e.v.objet.rotation.order = "YXZ";
  };
  const X = { rayon: 0.2, marge: 0.025 };
  const N = (e) => {
    const a = e.taille * e.m.objet.scale.y / e.m.objet.scale.x, t = e.m.objet.position, r = Math.min(a / 2, (e.rayon ?? X.rayon) * e.taille);
    return { p: t, bas: t.y + (e.pied || 0) + r, haut: t.y + (e.pied || 0) + a - r, r };
  };
  const _ = (e, a, t) => {
    const r = N(a), n = N(t), o = Math.max(0, r.bas - n.haut, n.bas - r.haut), l = r.r + n.r + X.marge * e.h;
    if (o >= l) return;
    const p = n.p.clone().sub(r.p).setY(0), c = p.length(), f = Math.sqrt(l * l - o * o);
    if (c < f) {
      if (!c) p.copy(e.local(1, 0).sub(e.local(0, 0)));
      p.normalize().multiplyScalar(f - c);
      t.m.objet.position.add(p);
      t.v?.objet.position.add(p);
    }
  };
  const A = (e, a, t, r, n, o, l = () => []) => {
    a.fixer(t, r, n, o);
    if (t.userData.protege) return t;
    t.userData.protege = true;
    t.updateMatrixWorld(true);
    const p = t.matrixWorld.clone().invert(), c = new (d()).Box3(), f = c.clone(), h = new (d()).Vector3(), b = h.clone(), i = h.clone();
    t.traverse((u) => {
      if (u.isMesh && !u.userData.sansVolume) {
        if (!u.geometry.boundingBox) u.geometry.computeBoundingBox();
        c.union(u.geometry.boundingBox.clone().applyMatrix4(p.clone().multiply(u.matrixWorld)));
      }
    });
    const s = a.suivre;
    a.suivre = () => {
      s();
      if (!t.visible || !t.userData.porte && !a.fixes.some((u) => u.o === t) || c.isEmpty()) return;
      t.updateMatrixWorld(true);
      f.copy(c).applyMatrix4(t.matrixWorld);
      for (const u of l()) {
        if (!u.m.objet.visible) continue;
        const m = N(u), w = m.r + X.marge * e.h;
        h.set(m.p.x, Math.max(m.bas, Math.min(m.haut, (f.min.y + f.max.y) / 2)), m.p.z);
        f.clampPoint(h, b);
        const M = h.distanceTo(b);
        if (M >= w) continue;
        const j = Math.hypot(h.x - b.x, h.z - b.z), g = Math.sqrt(Math.max(0, w * w - (h.y - b.y) ** 2));
        i.subVectors(h, b).setY(0);
        if (i.lengthSq() < 1e-8) i.copy(m.p).sub(a.m.objet.position).setY(0);
        if (i.lengthSq() < 1e-8) i.copy(e.local(1, 0).sub(e.local(0, 0)));
        i.normalize();
        const V = Math.max(0, Math.min(i.x > 0 ? (f.max.x - h.x) / i.x : i.x < 0 ? (f.min.x - h.x) / i.x : Infinity, i.z > 0 ? (f.max.z - h.z) / i.z : i.z < 0 ? (f.min.z - h.z) / i.z : Infinity));
        i.multiplyScalar(j > 0 ? g - j : V + g);
        u.m.objet.position.add(i);
        u.v?.objet.position.add(i);
      }
    };
    return t;
  };
  const Z = (e, a = false, t = false) => {
    e.m.bras = "tenir";
    if (!a && !t) return e;
    let r = null;
    const n = e.suivre;
    e.suivre = () => {
      n();
      if (e.lache || !a && !e.m.bras) return;
      const o = e.v;
      if (!o?.pose || !o.ecrireOs) return;
      o.ecrireOs();
      o.objet.updateMatrixWorld(true);
      const l = o.os[9];
      if (a && !r) {
        let h = null;
        o.objet.traverse((u) => {
          if (!h && u.isSkinnedMesh && /^(lame|epee0)$/.test(u.name)) h = u;
        });
        if (!h) return;
        const b = l.matrixWorld.clone().invert(), i = new (d()).Box3(), s = new (d()).Vector3();
        for (let u = 0; u < h.geometry.attributes.position.count; u++) {
          h.getVertexPosition(u, s);
          i.expandByPoint(s.applyMatrix4(h.matrixWorld).applyMatrix4(b));
        }
        r = i.getCenter(s).normalize().clone();
      }
      const p = (h, b, i) => {
        const s = o.os[h].parent.getWorldQuaternion(new (d()).Quaternion()), u = new (d()).Quaternion().setFromUnitVectors(b, i);
        o.pose.q[h].premultiply(s.clone().invert().multiply(u).multiply(s));
        o.ecrireOs();
        o.objet.updateMatrixWorld(true);
      };
      const c = typeof t === "function" ? t() : t;
      const f = new (d()).Vector3(c ? -1 : 0, c && e.m.bras === "haut" ? 0.1 : 0, c ? 0.1 : 1).applyAxisAngle(new (d()).Vector3(0, 1, 0), e.m.cap).normalize();
      p(7, o.os[8].getWorldPosition(new (d()).Vector3()).sub(o.os[7].getWorldPosition(new (d()).Vector3())).normalize(), f);
      p(8, l.getWorldPosition(new (d()).Vector3()).sub(o.os[8].getWorldPosition(new (d()).Vector3())).normalize(), f);
      if (a) p(9, r.clone().applyQuaternion(l.getWorldQuaternion(new (d()).Quaternion())).normalize(), new (d()).Vector3().crossVectors(f, new (d()).Vector3(0, 1, 0)).multiplyScalar(0.5).addScaledVector(f, 0.75).setY(1).normalize());
      n();
    };
    return e;
  };
  const E = (e, a, t, r, n = {}) => a.m.allerVers(e.local(t, r), n);
  const K = async (e, a, t = 1.1, r = "bleu") => {
    const n = a.m;
    n.objet.position.copy(e.local(0, -0.8));
    n.cap = n.capVise = e.cap(0);
    n.jouer("repos", { fondu: 0 });
    n.objet.visible = true;
    const o = n.objet.scale.x;
    let l = 0;
    e.portail("tele", 0, r);
    e.chaque(() => {
      l += e.dt;
      const p = Math.min(1, l / t), c = e.lisse(p / 0.65);
      e.portail(p < 1 ? "tele" : "allume", p, r);
      n.objet.scale.set(o * (0.35 + 0.65 * c), o * (0.15 + 0.85 * c), o * (0.35 + 0.65 * c));
      if (p >= 1) {
        n.objet.scale.setScalar(o);
        return false;
      }
    });
    await e.attendre(t);
  };
  const ce = async (e, a, t = 0.7) => {
    const r = a.m, n = r.objet.scale.x;
    let o = 0;
    e.portail("tele", 1);
    e.chaque(() => {
      o += e.dt;
      const l = Math.min(1, o / t);
      e.portail("tele", 1 - l);
      r.objet.scale.set(n * (1 - 0.65 * l), n * (1 - 0.85 * l), n * (1 - 0.65 * l));
      if (l >= 1) {
        r.objet.visible = false;
        return false;
      }
    });
    await e.attendre(t);
  };
  R.s3 = (e) => {
    const a = [-2.1, 1];
    const t = le(e.objet("o1", true), e.local(a[0], a[1]), e.cap(0.35));
    e.obstacle(t.position, 0.75 * e.h);
    if (e.deja) return null;
    const r = new (d()).Box3().setFromObject(t).max.y, n = r - 1.25 * e.h;
    const o = (s, u, m) => {
      const w = s.objet.position.y;
      let M = 0;
      return new Promise((j) => e.chaque(() => {
        M = Math.min(1, M + e.dt / m);
        s.objet.position.y = w + (u - w) * e.lisse(M);
        if (M >= 1) {
          j();
          return false;
        }
      }));
    };
    const l = t.position.y;
    let p = 0.6;
    e.chaque(() => {
      const s = performance.now() / 1e3, u = Math.max(0, Math.sin(s * 1.3)) ** 6;
      t.rotation.z = Math.sin(s * 31) * 0.012 * p * u;
      t.position.y = l + Math.abs(Math.sin(s * 23)) * 8e-3 * p * u;
      t.rotation.y = e.cap(0.35) + Math.sin(s * 17) * 0.01 * p * u;
    });
    const c = e.heros, f = c.m;
    f.objet.visible = false;
    c.cacher(/^lame$/);
    let h = null;
    const b = e.h;
    const i = e.preparerFigurant(0).then((s) => {
      h = Z(e.figurant(s || { graine: 4211, pantalon: "#6f767e" }), true);
      U(h);
    });
    return async () => {
      await i;
      await K(e, h);
      h.m.capVise = e.vers(h, t.position);
      e.suivreCamera(e.local(a[0] * 0.55, a[1] * 0.7, 0.6), 0.35);
      await E(e, h, a[0] + 1.05, a[1] - 0.1, { vitesse: 0.7 });
      h.m.capVise = e.vers(h, t.position);
      h.m.jouer("pencher", { fondu: 0.2 });
      await e.attendre(1);
      c.rayon = h.rayon = 0.28;
      f.objet.position.copy(e.local(a[0] + 0.25 * b, a[1])).setY(n);
      f.capVise = f.cap = e.vers(c, h.m.objet.position);
      f.objet.visible = true;
      f.jouer("pousser", { fondu: 0 });
      await o(f, r - 0.62 * b, 0.22);
      h.lache = true;
      h.m.bras = null;
      h.m.plonge = 0;
      h.m.jouer("affaisser", { fondu: 0.08, redemarrer: true });
      p = 3;
      e.bruit?.("lame");
      c.cacher(/^lame$/, false);
      e.chaque(() => {
        if (f.objet.visible && h.m.objet.visible) _(e, c, h);
      });
      const s = h.m.objet.position.clone(), u = e.local(a[0] - 0.05 * b, a[1]), m = 0.45 * b, w = f.objet.position.clone(), M = e.local(a[0] - 0.35 * b, a[1]);
      let j = 0;
      await new Promise((g) => e.chaque(() => {
        j = Math.min(1, j + e.dt / 1.1);
        h.m.inclinaison = 0;
        const V = e.lisse(j);
        h.m.plonge = e.lisse((j - 0.3) / 0.55);
        h.m.objet.position.lerpVectors(s, u, V);
        h.m.objet.position.y = Math.sin(Math.min(1, V * 1.7) * Math.PI / 2) * m;
        f.objet.position.x = w.x + (M.x - w.x) * V;
        f.objet.position.z = w.z + (M.z - w.z) * V;
        f.objet.position.y = r - 0.62 * b - (r - 0.62 * b - n) * e.lisse((j - 0.7) / 0.3);
        if (j >= 1) {
          g();
          return false;
        }
      }));
      f.objet.visible = false;
      c.cacher(/^lame$/);
      h.m.plonge = 1;
      h.m.inclinaison = 0;
      e.bruit?.("botte");
      p = 6;
      await o(h.m, n, 0.65);
      h.m.objet.visible = false;
      f.objet.visible = false;
      p = 9;
      await e.attendre(1.2);
      p = 0;
      h.liberer?.();
      f.objet.visible = true;
      f.capVise = f.cap = e.cap(-0.4);
      f.jouer("sauter", { fondu: 0 });
      await o(f, r - 0.3 * b, 0.3);
      await f.sauterVers(e.local(a[0] + 1.1, a[1] + 0.9), { hauteur: 0.95, salto: true, ensuite: "atterrir" });
      e.portail("repos");
      e.suivreCamera(null);
      await e.attendre(0.6);
      f.jouer("repos", { fondu: 0.2 });
      f.capVise = e.vers(c, e.camera());
      await e.attendre(0.5);
    };
  };
  R.s1 = (e) => {
    if (e.deja) return null;
    const a = e.heros, t = a.m, r = t.bras;
    t.objet.visible = false;
    const n = e.h;
    let o = null;
    const l = e.preparerFigurant(Math.random() < 0.5 ? 0 : 1).then((m) => m || e.preparerFigurant(0)).then((m) => {
      o = e.figurant({ ...m || { graine: 9123, pantalon: "#363944" }, taille: 1.25 });
      U(o);
      o.rayon = 0.35;
      a.rayon = X.rayon;
      o.m.inclinaison = 0.14;
    });
    const p = e.objet(null), c = new (d()).MeshPhongMaterial({ color: 10134187, shininess: 90, specular: 16777215 }), f = new (d()).MeshPhongMaterial({ color: 4080716, shininess: 40 });
    O(p, f, 0.03 * n, 0.03 * n, 0.16 * n, 0, 0, 0, 12);
    {
      const m = new (d()).Mesh(new (d()).TorusGeometry(0.12 * n, 0.022 * n, 8, 24, Math.PI), c);
      m.rotation.set(0, Math.PI / 2, Math.PI / 2);
      m.position.z = 0.03 * n;
      p.add(m);
    }
    const h = new (d()).Group();
    p.add(h);
    const b = B(5031679, { transparent: true, opacity: 0.96, depthWrite: false, side: d().DoubleSide }), i = B(1731839, { transparent: true, opacity: 0.45, depthWrite: false, side: d().DoubleSide });
    const s = (m) => {
      const w = new (d()).Shape();
      w.moveTo(0, -0.02 * n * m);
      w.lineTo(0, 0.075 * n * m);
      w.quadraticCurveTo(0.38 * n, 0.095 * n * m, 0.86 * n, -0.03 * n);
      w.quadraticCurveTo(0.45 * n, -4e-3 * n, 0, -0.02 * n * m);
      w.closePath();
      return w;
    };
    const u = (m) => {
      const w = new (d()).Shape();
      w.moveTo(0, -0.02 * n * m);
      w.lineTo(0, 0.045 * n * m);
      w.lineTo(-0.15 * n, 0.065 * n * m);
      w.closePath();
      return w;
    };
    for (const m of [1, -1]) for (const [w, M, j] of [[s(1), b, 6e-3], [s(1.9), i, 0.02], [u(1), b, 6e-3], [u(1.9), i, 0.02]]) {
      const g = new (d()).Mesh(new (d()).ExtrudeGeometry(w, { depth: j * n, bevelEnabled: false }), M);
      g.geometry.translate(0, 0, -j * n / 2);
      g.rotation.set(0, -Math.PI / 2, 0);
      g.scale.set(1, m, 1);
      g.position.set(0, m * 0.11 * n, 0.03 * n);
      h.add(g);
    }
    h.scale.set(1, 1, 1e-3);
    h.visible = false;
    p.visible = false;
    return async () => {
      await l;
      const m = t.deuxMains;
      t.deuxMains = null;
      if (a.v) a.v.deuxMains = null;
      Z(a, false, true);
      a.cacher(/^fusil/);
      o.m.objet.position.copy(e.local(-0.35, -0.05));
      o.m.cap = o.m.capVise = e.cap(Math.PI);
      o.m.objet.visible = true;
      o.m.jouer("garde", { fondu: 0 });
      t.objet.position.copy(e.local(0.15, -0.85));
      t.cap = t.capVise = e.cap(0);
      t.objet.visible = true;
      t.jouer("repos", { fondu: 0 });
      const w = [t.objet.scale.x, o.m.objet.scale.x];
      let M = 0;
      e.portail("tele", 0);
      e.chaque(() => {
        M += e.dt;
        const v = Math.min(1, M / 1.1), y = e.lisse(v / 0.65);
        e.portail(v < 1 ? "tele" : "allume", v);
        for (const [x, z] of [[t.objet, w[0]], [o.m.objet, w[1]]]) x.scale.set(z * (0.35 + 0.65 * y), z * (0.15 + 0.85 * y), z * (0.35 + 0.65 * y));
        return v < 1;
      });
      await e.attendre(1.1);
      A(e, a, p, 9, [0, -0.01, 0.04], [0, 0.15, 0]);
      e.chaque(() => {
        if (o.m.objet.visible) _(e, a, o);
      });
      const j = e.local(0, 0.75), g = e.camera().sub(j).setY(0).normalize(), V = new (d()).Vector3(-g.z, 0, g.x), q = (v) => j.clone().addScaledVector(V, v).addScaledVector(g, -0.1);
      e.suivreCamera(e.local(0, 0.7, 0.75), 0.38);
      {
        const v = o.m.objet.position.clone(), y = q(-1.1), x = t.objet.position.clone(), z = q(1.1);
        let P = 0;
        o.m.jouer("marcher", { vitesse: -0.8 });
        t.jouer("marcher");
        e.chaque(() => {
          P = Math.min(1, P + e.dt / 1.2);
          const T = e.lisse(P);
          o.m.objet.position.lerpVectors(v, y, T);
          t.objet.position.lerpVectors(x, z, T);
          if (P >= 1) {
            o.m.jouer("garde", { fondu: 0.15 });
            t.jouer("garde", { fondu: 0.15 });
          }
          t.capVise = e.vers(a, o.m.objet.position);
          o.m.capVise = e.vers(o, t.objet.position);
          return P < 1;
        });
        await e.attendre(1.35);
      }
      h.visible = true;
      let I = 0;
      e.bruit?.("epee-ouvre") || e.son("choisir");
      e.chaque(() => {
        I = Math.min(1, I + e.dt / 0.09);
        h.scale.z = I;
        return I < 1;
      });
      await e.attendre(0.55);
      t.jouer("projeter", { redemarrer: true, fondu: 0.06 });
      {
        const v = t.objet.position.clone(), y = t.objet.position.clone().lerp(o.m.objet.position, 0.8), x = new (d()).Vector3(), z = new (d()).Vector3();
        let P = 0, T = false;
        await new Promise((Y) => e.chaque(() => {
          if (!T) {
            P = Math.min(1, P + e.dt / 0.22);
            t.objet.position.lerpVectors(v, y, P);
          }
          p.updateMatrixWorld(true);
          const C = N(o);
          for (const k of [1, -1]) {
            p.localToWorld(x.set(0, k * 0.08 * n, 0.9 * n));
            z.set(C.p.x, Math.max(C.bas, Math.min(C.haut, x.y)), C.p.z);
            if (x.distanceTo(z) < C.r * 0.3) T = true;
          }
          if (T || P >= 1) {
            Y();
            return false;
          }
        }));
      }
      e.bruit?.("coup");
      o.m.jouer("peur", { fondu: 0.1 });
      {
        let v = 0;
        e.chaque(() => {
          v = Math.min(1, v + e.dt / 0.3);
          o.m.inclinaison = 0.14 - 0.44 * e.lisse(v);
          return v < 1;
        });
      }
      await e.attendre(0.7);
      e.bruit?.("epee-ferme");
      a.fixer(p, null);
      p.visible = false;
      t.bras = r;
      t.jouer("garde", { fondu: 0.15 });
      await e.attendre(0.3);
      t.capVise = e.vers(a, o.m.objet.position);
      t.jouer("pousser", { fondu: 0.12 });
      {
        const v = t.objet.position.clone(), y = v.clone().sub(o.m.objet.position).setY(0).normalize(), x = o.m.objet.position.clone().addScaledVector(y, N(a).r + N(o).r + X.marge * n);
        let z = 0;
        e.chaque(() => {
          z = Math.min(1, z + e.dt / 0.3);
          t.objet.position.lerpVectors(v, x, e.lisse(z));
          return z < 1;
        });
      }
      await e.attendre(0.35);
      t.capVise = e.vers(a, e.local(0, -0.95));
      e.bruit?.("elite-cri");
      t.jouer("projeter", { fondu: 0.08, redemarrer: true });
      {
        const v = o.m.objet.position.clone(), y = e.local(0, -0.95);
        let x = 0;
        await new Promise((z) => e.chaque(() => {
          x = Math.min(1, x + e.dt / 0.85);
          o.m.objet.position.lerpVectors(v, y, x);
          o.m.objet.position.y += Math.sin(Math.PI * x) * 1.5 * n;
          o.m.inclinaison = -0.3 + Math.PI * 2 * x;
          o.m.cap = o.m.capVise = e.cap(x * Math.PI * 2);
          if (x >= 1) {
            z();
            return false;
          }
        }));
      }
      await ce(e, o, 0.45);
      o.m.inclinaison = 0;
      e.portail("repos");
      t.capVise = e.cap(0);
      t.jouer("repos", { fondu: 0.25 });
      e.suivreCamera(null);
      await e.attendre(0.5);
      await e.attendre(0.5);
      t.deuxMains = m;
      if (a.v) a.v.deuxMains = m;
      t.capVise = e.vers(a, e.camera());
      await e.attendre(0.4);
      a.cacher(/^fusil/, false);
    };
  };
  R.s2 = (e) => {
    if (e.deja) return null;
    const a = e.heros, t = a.m;
    t.objet.visible = false;
    return async () => {
      const r = e.h, n = e.objet("o8"), o = e.local(0, -0.8), l = e.local(3, 2.4), p = e.local(3.8, 2.95);
      n.position.copy(o).setY(0.38 * r);
      n.visible = false;
      let c = 0;
      e.chaque(() => {
        c += e.dt;
        const s = Math.min(1, c / 0.55);
        e.portail(s < 1 ? "tele" : "allume", s);
        return s < 1;
      });
      await e.attendre(0.45);
      e.bruit?.("spin-dash");
      n.visible = true;
      const f = n.children[0]?.children[0]?.userData.rouler;
      let h = 0;
      e.suivreCamera(() => (t.objet.visible ? t.objet.position : n.position).clone().setY(0.5));
      e.chaque(() => {
        h = Math.min(1, h + e.dt / 0.55);
        n.position.lerpVectors(o, l, h).setY(0.38 * r);
        n.rotation.y = Math.atan2(l.x - o.x, l.z - o.z);
        f?.(e.dt * 22);
        return h < 1;
      });
      await e.attendre(0.55);
      n.visible = false;
      t.objet.position.copy(l);
      t.cap = t.capVise = Math.atan2(l.x - o.x, l.z - o.z);
      t.objet.visible = true;
      e.bruit?.("derapage");
      t.jouer("glisse", { fondu: 0.05, redemarrer: true });
      let b = 0;
      const i = [];
      e.chaque(() => {
        b = Math.min(1, b + e.dt / 0.6);
        t.objet.position.lerpVectors(l, p, 1 - (1 - b) ** 2);
        t.inclinaison = -0.32 * Math.sin(Math.min(1, b * 1.2) * Math.PI);
        if (i.length < 7 && b > i.length / 8) {
          const s = e.objet("o18");
          s.position.copy(t.objet.position).setY(0.1 * r);
          s.scale.setScalar(0.12);
          s.userData.t = 0;
          i.push(s);
        }
        return b < 1;
      });
      e.chaque(() => {
        for (const s of i) {
          s.userData.t += e.dt;
          const u = s.userData.t / 0.9;
          s.scale.setScalar(0.12 + u * 0.2);
          s.position.y += e.dt * 0.25;
          s.traverse((m) => {
            if (m.material) m.material.opacity = Math.max(0, 0.9 * (1 - u));
          });
          s.visible = u < 1;
        }
      });
      e.portail("repos");
      await e.attendre(0.7);
      t.inclinaison = 0;
      t.capVise = e.vers(a, e.camera());
      t.jouer("doigt", { fondu: 0.15, redemarrer: true });
      await e.attendre(1.5);
      t.jouer("repos", { fondu: 0.2 });
      e.suivreCamera(null);
      await e.attendre(0.2);
    };
  };
  const L = { r: 0.92, fin: [-2.35, 4.3] };
  const ee = (e) => {
    const a = e.objet(null, true), t = new (d()).IcosahedronGeometry(L.r, 3), r = t.attributes.position, n = new (d()).Vector3();
    for (let l = 0; l < r.count; l++) {
      n.fromBufferAttribute(r, l);
      const p = Math.sin(n.x * 5.1 + 1.3) * Math.sin(n.y * 4.3 + 0.7) * Math.sin(n.z * 3.7 + 2.1);
      n.multiplyScalar(1 + 0.06 * p + 0.025 * Math.sin(n.x * 13 + n.z * 11));
      r.setXYZ(l, n.x, n.y, n.z);
    }
    t.computeVertexNormals();
    const o = new (d()).Mesh(t, F(9075302, { flatShading: true }));
    o.position.y = L.r;
    a.add(o);
    a.userData.boule = o;
    return a;
  };
  const te = (e) => new (d()).CatmullRomCurve3([e.local(0, -0.75), e.local(0, 1.2), e.local(-0.4, 2.8), e.local(-1.4, 3.8), e.local(...L.fin)].map((a) => a.clone().setY(0)));
  const oe = (e, a, t, r, n) => {
    const o = e.h, l = L.r, p = 0.25 * o, c = 0.54 * o, f = r.clone().setY(l);
    if (!t.pivot) {
      const m = f.clone().sub(a.position).setY(0), w = m.length();
      if (w > l + p) return;
      t.dir = m.normalize().negate();
      t.axe = new (d()).Vector3(t.dir.z, 0, -t.dir.x);
      t.pivot = e.objet(null, true);
      t.pivot.position.copy(a.position).addScaledVector(t.dir, p);
      t.pivot.attach(a);
      t.a = 0;
      e.son?.("choisir");
    }
    if (t.a < Math.PI / 2) {
      t.a = Math.min(Math.PI / 2, t.a + n * 4.5);
      t.pivot.quaternion.setFromAxisAngle(t.axe, t.a);
      t.pivot.position.y = 0.095 * o * Math.sin(t.a);
    }
    const h = t.pivot.position.clone().setY(p * 0.9), b = h.clone().addScaledVector(t.dir, c * Math.sin(t.a)), i = new (d()).Line3(h, b), s = i.closestPointToPoint(f, true, new (d()).Vector3()), u = s.distanceTo(f);
    if (u < l + p * 0.9) {
      const m = l + p * 0.9 - u;
      t.pivot.position.addScaledVector(t.dir, m);
    }
  };
  R.s8 = (e) => {
    const a = e.local(...L.fin), t = e.h;
    const r = [0.45, 2.1], n = e.objet(null, true), o = F(12102546), l = {};
    O(n, o, 0.2 * t, 0.24 * t, 0.45 * t, 0, 0.225 * t, 0, 8);
    O(n, o, 0.27 * t, 0.27 * t, 0.06 * t, 0, 0.48 * t, 0, 8);
    n.position.copy(e.local(...r));
    n.rotation.y = e.cap(0);
    if (e.deja) {
      const i = ee(e);
      i.position.copy(a);
      i.userData.boule.rotation.set(0.4, 1.1, 0.2);
      e.obstacle(a, L.r);
      const s = te(e);
      for (let u = 0; u <= 600; u++) oe(e, n, l, s.getPointAt(u / 600), 1 / 30);
      if (l.pivot) e.obstacle(l.pivot.position, 0.3 * t);
      return null;
    }
    const p = e.heros, c = p.m, f = c.bras;
    c.objet.visible = false;
    const h = e.objet(null), b = new (d()).MeshPhongMaterial({ color: 14723370, shininess: 90, specular: 16773296, emissive: 3810304 });
    {
      const i = new (d()).Mesh(new (d()).SphereGeometry(0.075 * t, 14, 10), b);
      i.position.y = 0.2 * t;
      i.scale.set(1.1, 0.95, 1);
      h.add(i);
      O(h, b, 0.06 * t, 0.085 * t, 0.15 * t, 0, 0.08 * t, 0, 10);
      for (const s of [-1, 1]) {
        const u = new (d()).Mesh(new (d()).SphereGeometry(0.016 * t, 8, 6), F(2759168));
        u.position.set(s * 0.03 * t, 0.21 * t, 0.072 * t);
        h.add(u);
      }
    }
    h.position.copy(n.position).setY(0.51 * t);
    h.rotation.y = e.cap(0);
    return async () => {
      c.objet.position.copy(e.local(0, -0.8));
      c.cap = c.capVise = e.cap(0);
      c.objet.visible = true;
      c.jouer("repos", { fondu: 0 });
      const i = c.objet.scale.x;
      let s = 0;
      e.chaque(() => {
        s += e.dt;
        const x = Math.min(1, s / 1.1), z = e.lisse(x / 0.65);
        if (x < 1) e.portail("tele", x);
        c.objet.scale.set(i * (0.35 + 0.65 * z), i * (0.15 + 0.85 * z), i * (0.35 + 0.65 * z));
        return x < 1;
      });
      await e.attendre(1.1);
      e.portail("repos");
      await E(e, p, r[0], r[1] - 0.5, { vitesse: 0.8 });
      c.capVise = e.cap(0);
      Z(p, false, () => c.anim !== "pencher");
      c.jouer("pencher", { fondu: 0.2 });
      await e.attendre(0.9);
      A(e, p, h, 9, [0, 0.02, 0.03], [0, 0, 0.5]);
      await e.attendre(0.2);
      c.bras = "haut";
      e.bruit?.("idole");
      c.jouer("brandir", { fondu: 0.15, redemarrer: true });
      await e.attendre(1.1);
      e.bruit?.("rocher");
      const u = ee(e), m = u.userData.boule, w = e.local(0, -0.75);
      u.position.copy(w);
      u.scale.setScalar(0.01);
      let M = 0;
      e.chaque(() => {
        M = Math.min(1, M + e.dt / 0.8);
        e.portail(M < 1 ? "tele" : "allume", M);
        u.scale.setScalar(Math.max(0.01, e.lisse(M)));
        u.position.x = w.x + Math.sin(M * 60) * 0.015 * (1 - M);
        return M < 1;
      });
      c.capVise = e.cap(Math.PI);
      c.jouer("peur", { fondu: 0.1 });
      await e.attendre(0.9);
      c.capVise = e.cap(1.1);
      c.jouer("courir", { fondu: 0.1 });
      const j = c.allerVers(e.local(4.6, 4.2), { courir: true, vitesse: 1.15 });
      e.suivreCamera(() => c.objet.position.clone().lerp(u.position, 0.75).setY(0.6));
      await e.attendre(0.35);
      const g = te(e), V = g.getLength();
      let q = 0, I = 4.2;
      const v = new (d()).Vector3(), y = new (d()).Vector3();
      await new Promise((x) => e.chaque(() => {
        I = Math.max(0.25, I - e.dt * (q > V * 0.55 ? 3.2 : 0.4));
        const z = Math.min(V - q, I * e.dt);
        q += z;
        const P = q / V, T = g.getPointAt(P);
        y.copy(g.getTangentAt(P));
        u.position.copy(T);
        v.set(y.z, 0, -y.x).normalize();
        m.rotateOnWorldAxis(v, z / L.r);
        oe(e, n, l, T, e.dt);
        if (q >= V - 1e-4) {
          x();
          return false;
        }
      }));
      e.portail("repos");
      e.obstacle(a, L.r);
      if (l.pivot) e.obstacle(l.pivot.position, 0.3 * t);
      e.suivreCamera(a.clone().setY(0.6), 0.15);
      await Promise.race([j, e.attendre(1.2)]);
      p.fixer(h, null);
      h.visible = false;
      c.bras = f;
      c.jouer("repos", { fondu: 0.2 });
    };
  };
  const ae = async (e, a = 0, t = 1.3, r = {}) => {
    const n = e.heros;
    await K(e, n, r.duree ?? 1.1);
    if (r.eteindre !== false) e.portail("repos");
    if (a != null) await E(e, n, a, t, { vitesse: r.vitesse ?? 0.9 });
  };
  const ue = (e, a, t = "#e8322f") => {
    const r = document.createElement("canvas");
    r.width = r.height = 128;
    const n = r.getContext("2d");
    n.font = "900 112px Nunito, sans-serif";
    n.textAlign = "center";
    n.textBaseline = "middle";
    n.lineWidth = 14;
    n.strokeStyle = "#fff";
    n.strokeText(a, 64, 70);
    n.fillStyle = t;
    n.fillText(a, 64, 70);
    const o = new (d()).CanvasTexture(r);
    o.colorSpace = d().SRGBColorSpace;
    const l = e.objet(null), p = new (d()).Sprite(new (d()).SpriteMaterial({ map: o, depthTest: false, transparent: true }));
    p.renderOrder = 10;
    l.add(p);
    return l;
  };
  const pe = (e) => {
    const a = d(), t = e.objet(null, true), r = new a.Group(), n = new a.Group(), o = 0.55, l = 0.18, p = 0.28, c = 0.022, f = p / 2;
    const h = new a.MeshPhongMaterial({ color: "#d99a4c", shininess: 18 }), b = new a.MeshPhongMaterial({ color: "#bb7e35", shininess: 12 }), i = new a.MeshPhongMaterial({ color: "#333b36", shininess: 45 }), s = new a.MeshLambertMaterial({ color: "#30241d" }), u = new a.MeshPhongMaterial({ color: "#778071", shininess: 65 });
    {
      const v = document.createElement("canvas");
      v.width = 256;
      v.height = 128;
      const y = v.getContext("2d");
      y.fillStyle = "#ffffff";
      y.fillRect(0, 0, 256, 128);
      for (let x = 0; x < 34; x++) {
        y.strokeStyle = x % 3 ? "#d6bd9c" : "#af8a62";
        y.lineWidth = x % 3 ? 1 : 2;
        y.beginPath();
        for (let z = 0; z <= 256; z += 8) {
          const P = x * 4 + Math.sin(z * 0.035 + x * 1.7) * 1.8;
          if (z) y.lineTo(z, P);
          else y.moveTo(z, P);
        }
        y.stroke();
      }
      h.map = b.map = new a.CanvasTexture(v);
    }
    const m = (v, y, x, z) => {
      const P = new a.Mesh(new a.SphereGeometry(0.0115, 10, 6), u);
      P.position.set(y, x, z);
      v.add(P);
    };
    const w = (v, y, x, z, P, T, Y, C) => {
      const k = new a.Mesh(new a.BoxGeometry(y, x, z), C);
      k.position.set(P, T, Y);
      v.add(k);
      return k;
    };
    w(r, o, c, p, 0, c / 2, 0, s);
    for (const v of [-1, 1]) {
      for (let y = 0; y < 3; y++) w(r, o, l / 3 - 2e-3, c, 0, c + (y + 0.5) * (l - c) / 3, v * (p - c) / 2, y % 2 ? b : h);
      w(r, c, l, p - 2 * c, v * (o - c) / 2, l / 2, 0, b);
    }
    for (const v of [-o / 2 + 0.018, o / 2 - 0.018]) for (const y of [-p / 2, p / 2]) w(r, 0.043, l, 0.025, v, l / 2, y, i);
    for (const v of [0.014, l - 0.01]) {
      for (const y of [-p / 2, p / 2]) w(r, o, 0.03, 0.025, 0, v, y, i);
      for (const y of [-o / 2, o / 2]) w(r, 0.025, 0.03, p, y, v, 0, i);
    }
    for (const v of [-o * 0.27, o * 0.27]) for (const y of [-p / 2, p / 2]) w(r, 0.036, l, 0.025, v, l / 2, y, i);
    for (const v of [-p / 2 - 0.014, p / 2 + 0.014]) for (const y of [-o / 2 + 0.018, -o * 0.27, o * 0.27, o / 2 - 0.018]) for (const x of [0.022, 0.09, l - 0.015]) m(r, y, x, v);
    for (const v of [-o / 2 - 0.014, o / 2 + 0.014]) for (const y of [-0.095, 0, 0.095]) for (const x of [0.022, l - 0.015]) m(r, v, x, y);
    n.position.set(0, l, -f);
    r.add(n);
    const M = (v, y, x, z, P, T, Y) => {
      const C = new a.Shape();
      C.moveTo(z * Math.cos(P), z * Math.sin(P));
      for (let G = 1; G <= 8; G++) {
        const D = P + (T - P) * G / 8;
        C.lineTo(z * Math.cos(D), z * Math.sin(D));
      }
      for (let G = 8; G >= 0; G--) {
        const D = P + (T - P) * G / 8;
        C.lineTo(x * Math.cos(D), x * Math.sin(D));
      }
      C.closePath();
      const k = new a.ExtrudeGeometry(C, { depth: y, bevelEnabled: false });
      k.rotateY(Math.PI / 2);
      k.translate(v - y / 2, 0, f);
      n.add(new a.Mesh(k, Y));
    };
    for (let v = 0; v < 16; v++) M(0, o, f - c, f, v * Math.PI / 16, (v + 1) * Math.PI / 16, v % 3 ? h : b);
    for (const v of [-o / 2 + c / 2, o / 2 - c / 2]) {
      const y = new a.Shape();
      y.moveTo(-f, 0);
      for (let z = 0; z <= 32; z++) {
        const P = Math.PI - z * Math.PI / 32;
        y.lineTo(f * Math.cos(P), f * Math.sin(P));
      }
      y.lineTo(-f, 0);
      const x = new a.ExtrudeGeometry(y, { depth: c, bevelEnabled: false });
      x.rotateY(Math.PI / 2);
      x.translate(v - c / 2, 0, f);
      n.add(new a.Mesh(x, b));
    }
    for (const v of [-o / 2 + 0.014, -o * 0.27, o * 0.27, o / 2 - 0.014]) {
      M(v, 0.036, f - 2e-3, f + 0.014, 0, Math.PI, i);
      for (const y of [0.12, 0.65, 1.25, 1.9, 2.5, 3.02]) m(n, v, (f + 0.015) * Math.sin(y), f + (f + 0.015) * Math.cos(y));
    }
    for (const v of [0, 2 * f]) w(n, o, 0.025, 0.025, 0, 5e-3, v, i);
    {
      const v = new a.Shape(), y = [[-0.049, 0.045], [0.049, 0.045], [0.06, 0.025], [0.06, -0.035], [0.036, -0.052], [-0.036, -0.052], [-0.06, -0.035], [-0.06, 0.025]];
      v.moveTo(...y[0]);
      for (const z of y.slice(1)) v.lineTo(...z);
      v.closePath();
      const x = new a.ExtrudeGeometry(v, { depth: 0.014, bevelEnabled: true, bevelSize: 3e-3, bevelThickness: 3e-3, bevelSegments: 1, steps: 1 });
      x.translate(0, l - 0.033, p / 2 + 0.019);
      r.add(new a.Mesh(x, i));
    }
    w(r, 0.018, 0.028, 6e-3, 0, l - 0.032, p / 2 + 0.038, s);
    for (const v of [-0.039, 0.039]) m(r, v, l - 0.016, p / 2 + 0.039);
    for (const v of [-0.17, 0.17]) w(r, 0.065, 0.025, 0.032, v, l, -f, i);
    r.scale.setScalar(e.h);
    t.add(r);
    const j = e.objet(null), g = document.createElement("canvas");
    g.width = 64;
    g.height = 256;
    {
      const v = g.getContext("2d"), y = v.createImageData(64, 256);
      for (let x = 0; x < 256; x++) for (let z = 0; z < 64; z++) {
        const P = (x * 64 + z) * 4;
        y.data[P] = 255;
        y.data[P + 1] = 248;
        y.data[P + 2] = 186;
        y.data[P + 3] = 145 * (x / 255) ** 1.4 * Math.sin(Math.PI * z / 63) ** 2;
      }
      v.putImageData(y, 0, 0);
    }
    const V = new a.MeshBasicMaterial({ map: new a.CanvasTexture(g), transparent: true, opacity: 0, blending: a.AdditiveBlending, depthWrite: false, side: a.DoubleSide }), q = new a.Group();
    q.scale.setScalar(e.h);
    j.add(q);
    for (let v = 0; v < 3; v++) {
      const y = new a.Mesh(new a.PlaneGeometry(0.4 + v * 0.035, 0.62), V);
      y.position.set(0, l + 0.29, 0);
      y.rotation.y = v * Math.PI / 3;
      q.add(y);
    }
    const I = new a.Mesh(new a.PlaneGeometry(0.44, 0.21), new a.MeshBasicMaterial({ color: "#fff3b0", transparent: true, opacity: 0, blending: a.AdditiveBlending, depthWrite: false, side: a.DoubleSide }));
    I.rotation.x = -Math.PI / 2;
    I.position.y = l - 0.015;
    q.add(I);
    t.userData.H = l * e.h;
    t.userData.ouvrir = (v) => {
      n.rotation.x = -1.9 * v;
      j.position.copy(t.position);
      j.rotation.copy(t.rotation);
      const y = 0.85 * Math.sin(Math.min(1, v) * Math.PI);
      V.opacity = y;
      I.material.opacity = y + 0.15 * v;
      j.visible = v > 0;
    };
    t.userData.ouvrir(0);
    return t;
  };
  R.s5 = (e) => {
    const a = [1.15, 1.75], t = pe(e);
    t.position.copy(e.local(...a));
    t.rotation.y = e.cap(-0.5);
    e.obstacle(t.position, 0.5 * e.h);
    if (e.deja) {
      t.userData.ouvrir(1);
      return null;
    }
    e.heros.m.objet.visible = false;
    const r = e.heros, n = r.m, o = e.h;
    return async () => {
      await ae(e, a[0] - 0.55, a[1] - 0.5);
      n.capVise = e.vers(r, t.position);
      n.jouer("pencher", { fondu: 0.2 });
      await e.attendre(0.6);
      e.bruit?.("coffre");
      let l = 0;
      e.chaque(() => {
        l = Math.min(1, l + e.dt / 0.9);
        t.userData.ouvrir(e.lisse(l));
        return l < 1;
      });
      await e.attendre(1);
      const p = e.objet(null), c = new (d()).MeshPhongMaterial({ color: 2348117, emissive: 743970, specular: 14221280, shininess: 120, transparent: true, opacity: 0.78 });
      {
        const b = new (d()).Shape(), i = 0.075 * o, s = 0.17 * o;
        b.moveTo(0, s);
        b.lineTo(i, s * 0.55);
        b.lineTo(i, -s * 0.55);
        b.lineTo(0, -s);
        b.lineTo(-i, -s * 0.55);
        b.lineTo(-i, s * 0.55);
        b.closePath();
        const u = new (d()).ExtrudeGeometry(b, { depth: 0.025 * o, bevelEnabled: true, bevelSize: 0.022 * o, bevelThickness: 0.02 * o, bevelSegments: 1 });
        u.translate(0, 0, -0.0125 * o);
        p.add(new (d()).Mesh(u, c));
        const m = new (d()).Shape();
        m.moveTo(0, s * 0.55);
        m.lineTo(i * 0.45, s * 0.3);
        m.lineTo(i * 0.45, -s * 0.3);
        m.lineTo(0, -s * 0.55);
        m.lineTo(-i * 0.45, -s * 0.3);
        m.lineTo(-i * 0.45, s * 0.3);
        m.closePath();
        const w = new (d()).Mesh(new (d()).ShapeGeometry(m), new (d()).MeshBasicMaterial({ color: 12124104, transparent: true, opacity: 0.55, side: d().DoubleSide }));
        w.position.z = 0.036 * o;
        p.add(w);
        const M = w.clone();
        M.position.z = -0.036 * o;
        p.add(M);
      }
      p.position.copy(t.position).setY(t.userData.H + 0.1 * o);
      n.capVise = e.vers(r, e.camera());
      n.jouer("brandir", { fondu: 0.15, redemarrer: true });
      e.bruit?.("objet") || e.son("choisir");
      const f = p.position.clone();
      let h = 0;
      await new Promise((b) => e.chaque(() => {
        h = Math.min(1, h + e.dt / 0.55);
        const i = r.os(3).add(new (d()).Vector3(0, 0.62 * o, 0));
        p.position.lerpVectors(f, i, e.lisse(h));
        p.position.y += Math.sin(h * Math.PI) * 0.25 * o;
        p.rotation.y = e.vers(r, e.camera()) + Math.sin(performance.now() / 400) * 0.35;
        if (h >= 1) {
          b();
          return false;
        }
      }));
      A(e, r, p, 3, [0, 0.62, 0]);
      e.chaque(() => {
        p.rotation.y += Math.sin(performance.now() / 400) * 4e-3;
        return p.visible;
      });
      e.suivreCamera(n.objet.position.clone().setY(0.9), 0.3);
      await e.attendre(1.8);
      r.fixer(p, null);
      p.visible = false;
      n.jouer("repos", { fondu: 0.2 });
      e.suivreCamera(null);
      await e.attendre(0.3);
    };
  };
  R.s6 = (e) => {
    const a = [-0.9, 2], t = e.h;
    e.obstacle(e.local(a[0] - 1, a[1] + 0.1), 0.6 * e.h);
    if (e.deja) {
      const o = e.objet("o3", true);
      o.position.copy(e.local(a[0] - 1, a[1] + 0.1));
      o.rotation.y = e.cap(0.3);
      return null;
    }
    const r = e.heros, n = r.m;
    n.objet.visible = false;
    return async () => {
      const o = e.objet("o3", true), l = e.local(0, -0.75);
      o.position.copy(l);
      o.rotation.y = e.cap(0);
      o.scale.setScalar(0.01);
      let p = 0;
      e.chaque(() => {
        p += e.dt;
        const V = Math.min(1, p / 1);
        e.portail(V < 1 ? "tele" : "allume", V);
        o.scale.setScalar(Math.max(0.01, e.lisse(V / 0.7)));
        return V < 1;
      });
      await e.attendre(1);
      e.portail("repos");
      const c = e.local(...a), f = o.position.clone();
      let h = 0;
      e.suivreCamera(e.local(a[0] * 0.6, a[1] * 0.7, 0.7), 0.3);
      e.chaque(() => {
        h = Math.min(1, h + e.dt / 2.4);
        const V = (h * 3 + Math.sin(h * 3 * Math.PI * 2) / (Math.PI * 2)) / 3;
        o.position.lerpVectors(f, c, V);
        o.rotation.y = e.cap(-0.25 * Math.sin(h * Math.PI));
        o.position.y = Math.abs(Math.sin(h * 3 * Math.PI)) * 0.015;
        return h < 1;
      });
      await e.attendre(2.6);
      o.position.y = 0;
      const b = ue(e, "!");
      b.position.copy(c).setY(1.45 * t);
      let i = 0;
      e.chaque(() => {
        i += e.dt;
        const V = i < 0.12 ? i / 0.12 * 1.3 : 1.3 - 0.3 * Math.min(1, (i - 0.12) / 0.1);
        b.scale.setScalar(0.75 * t * V);
        return i < 1.2;
      });
      e.bruit?.("alerte") || e.son("choisir");
      await e.attendre(0.9);
      b.visible = false;
      o.userData.porte = true;
      A(e, r, o, null);
      const s = n.objet.scale.x;
      n.objet.position.copy(c);
      n.objet.scale.y = s * 0.28;
      n.cap = n.capVise = e.vers(r, e.camera());
      n.jouer("brandir", { fondu: 0, redemarrer: true });
      n.objet.visible = true;
      let u = 0;
      const m = e.local(a[0] - 1, a[1] + 0.1), w = c.clone().setY(1.12 * t);
      await new Promise((V) => e.chaque(() => {
        u = Math.min(1, u + e.dt / 0.9);
        const q = e.lisse(u);
        o.position.lerpVectors(c, w, q);
        n.objet.scale.y = s * (0.28 + 0.72 * q);
        if (u >= 1) {
          V();
          return false;
        }
      }));
      n.objet.position.y = 0;
      n.capVise = e.vers(r, m);
      n.jouer("projeter", { fondu: 0.1, redemarrer: true });
      await e.attendre(0.18);
      const M = new (d()).Box3().setFromObject(o).getCenter(new (d()).Vector3()).sub(o.position);
      let j = 0;
      await new Promise((V) => e.chaque(() => {
        j = Math.min(1, j + e.dt / 0.85);
        o.position.lerpVectors(w, m, j);
        o.position.y += Math.sin(Math.PI * j) * 0.75 * t;
        o.rotation.set(0, e.cap(0.3 * j), Math.PI * 2 * j);
        o.position.add(M).sub(M.clone().applyEuler(o.rotation));
        if (j >= 1) {
          V();
          return false;
        }
      }));
      e.bruit?.("carton");
      let g = 0;
      await new Promise((V) => e.chaque(() => {
        g = Math.min(1, g + e.dt / 0.4);
        o.position.y = Math.sin(Math.PI * g) * 0.1 * t;
        if (g >= 1) {
          o.rotation.set(0, e.cap(0.3), 0);
          o.position.copy(m);
          V();
          return false;
        }
      }));
      o.userData.porte = false;
      n.jouer("repos", { fondu: 0.25 });
      e.suivreCamera(null);
      await e.attendre(0.4);
    };
  };
  const de = () => {
    const e = d();
    const a = (o, l, p) => {
      const c = [], f = [];
      for (let i = 0; i <= p; i++) for (let s = 0; s <= l; s++) c.push(...o(s / l, i / p));
      for (let i = 0; i < p; i++) for (let s = 0; s < l; s++) {
        const u = i * (l + 1) + s, m = u + l + 1;
        f.push(u, m, u + 1, u + 1, m, m + 1);
      }
      const h = new e.BufferGeometry();
      h.setAttribute("position", new e.Float32BufferAttribute(c, 3));
      h.setIndex(f);
      h.computeVertexNormals();
      const b = h.attributes.normal;
      for (let i = 0; i <= p; i++) {
        const s = i * (l + 1), u = s + l, m = new e.Vector3().fromBufferAttribute(b, s).add(new e.Vector3().fromBufferAttribute(b, u)).normalize();
        b.setXYZ(s, m.x, m.y, m.z);
        b.setXYZ(u, m.x, m.y, m.z);
      }
      return h;
    };
    const t = (o, l, p, c = 16, f = 10) => {
      const h = new e.SphereGeometry(1, c, f);
      h.scale(...l);
      h.translate(...o);
      return new e.Mesh(h, p);
    };
    const r = (o, l, p = 1, c = 12, f = 10) => {
      const h = new e.CatmullRomCurve3(o.map((s) => new e.Vector3(...s)));
      const b = a((s, u) => {
        const m = h.getPoint(u), w = h.getTangent(u), M = Math.abs(w.y) > 0.95 ? new e.Vector3(0, 0, 1) : new e.Vector3(0, 1, 0), j = new e.Vector3().crossVectors(M, w).normalize(), g = new e.Vector3().crossVectors(w, j).normalize(), V = u === 0 || u === 1 ? 0 : l(u), q = s * Math.PI * 2;
        return m.addScaledVector(j, Math.cos(q) * V).addScaledVector(g, Math.sin(q) * V * p).toArray();
      }, c, f);
      const i = b.index.array;
      for (let s = 0; s < i.length; s += 3) {
        const u = i[s];
        i[s] = i[s + 1];
        i[s + 1] = u;
      }
      b.computeVertexNormals();
      return b;
    };
    const n = (o, l, p, c = 6, f = 12) => new e.Mesh(r(o, (h) => l * Math.sin(Math.PI * h) ** 0.2, 1, c, f), p);
    return { maille: a, ell: t, fuseau: r, trait: n };
  };
  const re = 0.066, H = -0.02;
  const fe = (e) => {
    const a = e.objet(null), t = e.h, r = new (d()).Group();
    a.add(r);
    const n = d(), { maille: o, ell: l, fuseau: p, trait: c } = de(), f = 0.26;
    const h = new n.MeshPhongMaterial({ color: 16777215, emissive: 3158064, shininess: 22 }), b = new n.MeshPhongMaterial({ color: 1118747, shininess: 55 }), i = new n.MeshLambertMaterial({ color: 6819107, side: n.BackSide }), s = new n.MeshPhongMaterial({ color: 16729981, shininess: 35 });
    const u = (m) => {
      const w = 0.211 * Math.cos(m), M = -0.052 + 0.015 * Math.cos(m) + (Math.sin(m) > 0 ? 0.046 : 0.143) * Math.sin(m);
      return new n.Vector3(w, M, Math.sqrt(f * f - w * w - M * M));
    };
    r.add(new n.Mesh(o((m, w) => {
      const M = m * 2 * Math.PI, j = u(M), g = -0.061, V = j.clone().sub(new n.Vector3(0, g, 0)).normalize(), q = Math.acos(V.z), I = Math.atan2(V.y, V.x), v = q + (Math.PI - q) * w, y = Math.sin(v) * Math.cos(I), x = Math.sin(v) * Math.sin(I), z = Math.cos(v), P = -g * x + Math.sqrt(f * f - g * g + g * g * x * x);
      return [y * P, g + x * P, z * P];
    }, 44, 22), h));
    r.add(new n.Mesh(o((m, w) => {
      const M = u(m * 2 * Math.PI), j = 1 - w;
      return [M.x * j, -0.066 + (M.y + 0.066) * j, 0.065 + (M.z - 0.065) * j * j];
    }, 44, 4), i));
    for (const m of [-1, 1]) {
      const w = m * re, M = l([w, 0.098, 0.247], [0.018, 0.035, 0.018], b, 12, 8);
      M.geometry.translate(-w, -0.098, -0.233);
      M.geometry.rotateZ(-m * 0.29);
      M.geometry.translate(w, 0.098, 0.247);
      r.add(M);
      r.add(l([m * (re - 3e-3), 0.11, 0.274], [5e-3, 9e-3, 4e-3], h, 8, 6));
      r.add(c([[m * (0.032 + H), 0.151, 0.229], [m * (0.075 + H), 0.137, 0.247], [m * (0.118 + H), 0.15, 0.226], [m * (0.151 + H), 0.183, 0.185]], 6e-3, b, 6, 10));
      r.add(new n.Mesh(p([[m * 0.2, -0.01, 0.02], [m * 0.275, 0.01, 0.04], [m * 0.35, 0.075, 0.045]], (j) => 0.063 * Math.sin(Math.PI * j) ** 0.55, 0.85, 12, 8), h));
    }
    for (const m of [1, -1]) for (const w of m === 1 ? [-0.16, -0.08, 0, 0.08, 0.16] : [-0.14, -0.065, 0.13]) {
      const M = m === 1 ? Math.acos(w / 0.211) : 2 * Math.PI - Math.acos(w / 0.211), j = u(M), g = new n.ConeGeometry(m === 1 ? 0.027 : 0.023, m === 1 ? 0.075 : 0.06, 3);
      if (m === 1) g.rotateZ(Math.PI);
      g.translate(w, j.y - m * 0.025, j.z + 4e-3);
      r.add(new n.Mesh(g, h));
    }
    r.add(new n.Mesh(p([[0.04, -0.09, 0.14], [0.065, -0.17, 0.26], [0.085, -0.29, 0.31], [0.075, -0.39, 0.29]], (m) => 0.077 * Math.sin(Math.PI * m) ** 0.28, 0.6, 12, 14), s));
    r.add(c([[0.065, -0.19, 0.303], [0.085, -0.28, 0.35], [0.08, -0.35, 0.325]], 2e-3, new n.MeshPhongMaterial({ color: 13189228 })));
    r.traverse((m) => {
      if (!m.isMesh) return;
      const w = m.geometry.attributes.position;
      for (let M = 0; M < w.count; M++) {
        const j = w.getY(M), g = w.getZ(M), V = Math.max(0, (-g - 0.12) / 0.14);
        w.setXYZ(M, w.getX(M) * (1 + 0.2 * j) * (1 - 0.55 * V * V), j + 0.075 * V * V, g * 1.08 - 0.13 * V * V);
      }
      m.geometry.computeVertexNormals();
    });
    r.scale.setScalar(t);
    a.userData.i = r;
    return a;
  };
  R.s7 = (e) => {
    if (e.deja) return null;
    const a = e.heros, t = a.m, r = e.h, n = t.bras;
    t.objet.visible = false;
    Z(a);
    const o = e.objet(null);
    O(o, F(2899599), 0.035 * r, 0.045 * r, 0.16 * r, 0, 0, 0, 10);
    o.children[0].rotation.x = Math.PI / 2;
    const l = new (d()).Mesh(new (d()).ConeGeometry(0.13 * r, 1.2 * r, 20, 1, true), B(16774848, { transparent: true, opacity: 0.12, blending: d().AdditiveBlending, depthWrite: false, side: d().DoubleSide }));
    l.rotation.x = -Math.PI / 2 - 0.12;
    l.position.set(0, 0.07 * r, 0.68 * r);
    l.userData.sansVolume = true;
    o.add(l);
    A(e, a, o, 9, [0, 0, 0.05], [0, 0, 0], () => [i()]);
    const p = e.objet(null);
    O(p, F(10135459), 0.09 * r, 0.09 * r, 0.24 * r, 0, 0, 0, 16);
    O(p, F(5069399), 0.095 * r, 0.095 * r, 0.04 * r, 0, 0.07 * r, 0, 16);
    const c = new (d()).Mesh(new (d()).CircleGeometry(0.035 * r, 16), F(15921382));
    c.position.set(0, 0.03 * r, -0.095 * r);
    c.rotation.y = Math.PI;
    p.add(c);
    a.fixer(p, 2, [0, 0.03, -0.34]);
    const f = e.objet(null);
    O(f, F(5069399), 0.03 * r, 0.06 * r, 0.22 * r, 0, 0, 0, 12);
    f.children[0].rotation.x = Math.PI / 2;
    a.fixer(f, 6, [0, 0, 0.08]);
    const h = (u = 0) => f.position.clone().add(new (d()).Vector3(0, 0, 0.11 * r + u + X.marge * r).applyQuaternion(f.quaternion));
    const b = fe(e), i = () => ({ taille: 0.6 * r * b.scale.y, pied: -0.3 * r * b.scale.y, rayon: 0.5, m: { objet: b } }), s = () => _(e, { m: a.m, taille: a.taille, rayon: b.userData.libre ? X.rayon : 0.45 }, i());
    b.visible = false;
    return async () => {
      let u = true;
      e.chaque(() => {
        if (u && t.objet.visible) t.objet.position.x += Math.sin(performance.now() / 18) * 4e-3;
      });
      await K(e, a, 1.1);
      t.jouer("peur", { fondu: 0.2 });
      await e.attendre(0.5);
      const m = E(e, a, 0.3, 1.9, { vitesse: 0.7 });
      await e.attendre(0.6);
      e.bruit?.("rire");
      b.visible = true;
      let w = 0;
      e.chaque(() => {
        w = Math.min(1, w + e.dt / 0.5);
        const y = t.objet.position, x = e.local(0, 0).sub(e.local(0, 1)).normalize();
        const z = performance.now() / 1e3, P = e.local(-1, 0).sub(e.local(0, 0)), T = y.clone().addScaledVector(x, 0.9 * r).addScaledVector(P, Math.sin(z * 1.6) * 0.75 * r).setY(0.7 * r + Math.sin(z * 3.1) * 0.08 * r);
        b.userData.i.rotation.z = Math.sin(z * 1.6 + 1.2) * 0.25;
        b.position.lerp(w < 1 ? e.local(0, -0.6, 0.7 * r) : T, w < 1 ? 1 : Math.min(1, e.dt * 3));
        b.scale.setScalar(Math.max(0.01, w));
        s();
        b.lookAt(y.clone().setY(b.position.y));
        return !b.userData.libre;
      });
      await m;
      t.jouer("peur", { fondu: 0.15 });
      await e.attendre(0.7);
      b.userData.libre = true;
      u = false;
      l.visible = false;
      t.capVise = e.vers(a, b.position);
      e.bruit?.("peur");
      t.jouer("sauter", { fondu: 0.05, redemarrer: true });
      let M = 0;
      e.chaque(() => {
        M = Math.min(1, M + e.dt / 0.35);
        t.objet.position.y = Math.sin(M * Math.PI) * 0.18 * r;
        return M < 1;
      });
      await e.attendre(0.45);
      e.bruit?.("aspire");
      t.jouer("viser", { fondu: 0.1 });
      e.suivreCamera(t.objet.position.clone().lerp(b.position, 0.5).setY(0.6), 0.3);
      const j = b.position.clone();
      let g = 0;
      e.chaque(() => {
        g = Math.min(1, g + e.dt / 1.5);
        const y = e.lisse(g);
        b.userData.i.rotation.z = g * 9;
        b.scale.set(Math.max(0.01, 1 - y) * (1 + 0.3 * Math.sin(g * 30)), Math.max(0.01, 1 - y), Math.max(0.01, 1 - y) * (1 + 0.5 * y));
        b.position.lerpVectors(j, h(0.3 * r * b.scale.y), y * y);
        s();
        return g < 1;
      });
      await e.attendre(1.6);
      b.visible = false;
      t.capVise = e.vers(a, e.local(0, -0.8));
      await e.attendre(0.4);
      e.bruit?.("relache");
      t.jouer("projeter", { fondu: 0.08, redemarrer: true });
      b.visible = true;
      const V = h(3e-3 * r), q = e.local(0, -0.85, 0.8);
      let I = 0;
      e.portail("allume");
      e.chaque(() => {
        I = Math.min(1, I + e.dt / 0.55);
        b.position.lerpVectors(V, q, I);
        b.scale.setScalar(Math.max(0.01, I < 0.3 ? I / 0.3 : I < 0.7 ? 1 : 1 - (I - 0.7) / 0.3 * 0.9));
        b.userData.i.rotation.z += e.dt * 14;
        s();
        return I < 1;
      });
      await e.attendre(0.6);
      b.visible = false;
      let v = 0;
      e.chaque(() => {
        v = Math.min(1, v + e.dt / 0.6);
        e.portail("tele", 1 - v);
        return v < 1;
      });
      await e.attendre(0.65);
      e.portail("repos");
      t.capVise = e.vers(a, e.camera());
      t.jouer("content", { fondu: 0.2 });
      e.suivreCamera(null);
      await e.attendre(1.1);
      for (const y of [o, p, f]) {
        a.fixer(y, null);
        y.visible = false;
      }
      t.bras = n;
      t.jouer("repos", { fondu: 0.2 });
    };
  };
  const ne = [[-0.32, 0.4, -0.34], [0, 0, -Math.PI * 0.71]];
  R.s10 = (e) => {
    const a = e.heros, t = a.m, r = t.bras, n = "haut";
    const o = e.objet("o11", true);
    if (e.deja) {
      A(e, a, o, 2, ...ne);
      return null;
    }
    const l = -new (d()).Box3().setFromObject(o).min.y / (2 * e.h);
    Z(a, false, true);
    const p = (c, f = false) => {
      t.bras = f ? n : "tenir";
      const h = new (d()).Vector3(0, l, 0).applyEuler(new (d()).Euler(...c)).toArray();
      return A(e, a, o, 9, h, c);
    };
    t.objet.visible = false;
    o.visible = false;
    t.bras = n;
    return async () => {
      t.objet.position.copy(e.local(0, -0.75));
      t.cap = t.capVise = e.cap(0);
      let c = 0;
      e.chaque(() => {
        c += e.dt;
        const f = Math.min(1, c / 0.7);
        e.portail(f < 1 ? "tele" : "allume", f);
        return f < 1;
      });
      await e.attendre(0.55);
      t.objet.visible = true;
      o.visible = true;
      p([0.25, 0, 0.9], true);
      e.suivreCamera(e.local(0, 1.2, 0.9), 0.25);
      await t.sauterVers(e.local(0.1, 1.9), { hauteur: 1.1, prep: 0.05, ensuite: "garde" });
      e.portail("repos");
      p([0.35, 0, 0.9]);
      t.capVise = e.vers(a, e.camera());
      t.jouer("garde", { fondu: 0.1 });
      await e.attendre(1.1);
      e.bruit?.("epee");
      t.jouer("brandir", { fondu: 0.15, redemarrer: true });
      p([0.25, 0, 0.9], true);
      await e.attendre(0.45);
      e.bruit?.("rangee") || e.son("choisir");
      A(e, a, o, 2, ...ne);
      t.bras = r;
      t.jouer("repos", { fondu: 0.2 });
      await e.attendre(0.9);
      e.bruit?.("victoire") || e.son("choisir");
      t.jouer("victoire", { fondu: 0.2, redemarrer: true });
      await e.attendre(0.9);
      e.suivreCamera(null);
      await e.attendre(0.3);
    };
  };
  R.s12 = (e) => {
    if (e.deja) return null;
    const a = e.heros, t = a.m, r = e.h;
    t.objet.visible = false;
    let n = 0;
    const o = (l, p) => {
      e.bruit?.(l);
      t.expression("parle");
      n = e.t + p;
      const c = n;
      e.chaque(() => {
        if (e.t < c) return true;
        if (e.t >= n) t.expression(null);
        return false;
      });
    };
    return async () => {
      let l = 0;
      e.chaque(() => {
        l += e.dt;
        const q = Math.min(1, l / 0.6);
        e.portail(q < 1 ? "tele" : "allume", q);
        return q < 1;
      });
      await e.attendre(0.5);
      const p = document.createElement("canvas");
      p.width = p.height = 128;
      const c = p.getContext("2d"), f = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      f.addColorStop(0, "rgba(235,250,255,1)");
      f.addColorStop(0.3, "rgba(110,200,255,1)");
      f.addColorStop(0.62, "rgba(30,110,255,.95)");
      f.addColorStop(0.85, "rgba(20,70,220,.5)");
      f.addColorStop(1, "rgba(20,60,200,0)");
      c.fillStyle = f;
      c.fillRect(0, 0, 128, 128);
      const h = new (d()).CanvasTexture(p), b = e.objet(null), i = new (d()).Sprite(new (d()).SpriteMaterial({ map: h, transparent: true, depthWrite: false }));
      b.add(i);
      const s = new (d()).Sprite(i.material);
      s.scale.setScalar(0.6);
      s.position.set(0, 0, 0);
      b.add(s);
      const u = e.local(0, -0.6, 0.55 * r), m = e.local(0, 5.5, 0.55 * r), w = m.clone().sub(u).normalize();
      b.position.copy(u);
      e.suivreCamera(e.local(0, 1.2, 0.7), 0.3);
      t.objet.position.copy(e.local(0, -0.6));
      t.cap = t.capVise = e.cap(0);
      t.objet.visible = true;
      t.jouer("projeter", { fondu: 0.1, redemarrer: true });
      o("boule", 1.031);
      let M = 0;
      e.chaque(() => {
        M = Math.min(1, M + e.dt / 0.8);
        b.position.lerpVectors(u, m, M);
        const q = (0.75 + 0.12 * Math.sin(M * 60)) * Math.min(1, M * 6) * (M > 0.85 ? (1 - M) / 0.15 : 1) * r;
        i.scale.setScalar(q);
        s.scale.setScalar(q * 0.7);
        s.position.copy(w).multiplyScalar(-q * 0.45);
        b.visible = M < 1;
        return M < 1;
      });
      await e.attendre(0.55);
      t.objet.position.copy(e.local(0, -0.6));
      t.objet.visible = true;
      o("tatsumaki", 1.16);
      t.jouer("coupPied", { fondu: 0, redemarrer: true });
      const j = e.local(0, -0.6), g = e.local(0, 1.7);
      let V = 0;
      e.chaque(() => {
        V = Math.min(1, V + e.dt / 0.9);
        t.objet.position.lerpVectors(j, g, V);
        t.objet.position.y = Math.sin(V * Math.PI) * 0.3 * r + 0.15 * r * (1 - V);
        t.cap = t.capVise = e.cap(V * Math.PI * 6);
        return V < 1;
      });
      await e.attendre(0.9);
      t.objet.position.y = 0;
      e.portail("repos");
      t.cap = t.capVise = e.vers(a, e.camera());
      t.jouer("atterrir", { fondu: 0.05, redemarrer: true });
      await e.attendre(0.35);
      t.jouer("garde", { fondu: 0.15 });
      await e.attendre(1.3);
      t.jouer("repos", { fondu: 0.2 });
      e.suivreCamera(null);
      await e.attendre(0.2);
    };
  };
  R.s13 = (e) => {
    if (e.deja) {
      e.casserPortail(false);
      return null;
    }
    const a = e.heros, t = a.m, r = e.h;
    t.objet.visible = false;
    return async () => {
      await ae(e, 0, 1.15);
      t.capVise = e.cap(0);
      e.bruit?.("pose");
      t.jouer("deposer", { fondu: 0.15, redemarrer: true });
      await e.attendre(0.35);
      const n = e.objet("o15"), o = n.children[0]?.children[0], l = e.local(0, 1.75);
      n.position.copy(l);
      n.rotation.y = e.cap(0);
      let p = 0;
      e.chaque(() => {
        p = Math.min(1, p + e.dt / 0.25);
        n.scale.setScalar(0.7 + 0.3 * e.lisse(p));
        return p < 1;
      });
      await e.attendre(0.35);
      await E(e, a, 1.2, 1, { courir: true, vitesse: 1.1 });
      await E(e, a, 2.1, 2.6, { courir: true, vitesse: 1.1 });
      e.suivreCamera(l.clone().lerp(e.local(2.1, 2.6), 0.35).setY(0.5), 0.25);
      const c = new (d()).Sprite(new (d()).SpriteMaterial({ color: 16765498, transparent: true, blending: d().AdditiveBlending, depthWrite: false }));
      n.add(c);
      let f = 0;
      e.chaque(() => {
        f = Math.min(1, f + e.dt / 1.4);
        o?.userData.rougir?.(f);
        n.scale.setScalar(1 + 0.12 * f + 0.05 * Math.sin(f * 50) * f);
        c.position.set(0, 0.78 * r, 0);
        c.scale.setScalar(0.12 * r * (1 + 0.5 * Math.sin(f * 90)));
        return f < 1;
      });
      await e.attendre(1.45);
      n.visible = false;
      const h = (Y) => {
        const C = document.createElement("canvas");
        C.width = C.height = 64;
        const k = C.getContext("2d"), G = k.createRadialGradient(32, 32, 0, 32, 32, 32);
        for (const [D, W] of Y) G.addColorStop(D, W);
        k.fillStyle = G;
        k.fillRect(0, 0, 64, 64);
        return new (d()).CanvasTexture(C);
      };
      const b = h([[0, "rgba(255,255,236,1)"], [0.22, "rgba(255,240,140,1)"], [0.45, "rgba(255,176,40,1)"], [0.7, "rgba(240,80,20,.95)"], [0.86, "rgba(200,40,10,.55)"], [1, "rgba(180,30,0,0)"]]);
      const i = h([[0, "rgba(112,106,100,.8)"], [0.6, "rgba(126,120,114,.45)"], [1, "rgba(140,134,128,0)"]]), s = h([[0, "rgba(196,184,160,.75)"], [0.6, "rgba(200,190,168,.4)"], [1, "rgba(205,196,176,0)"]]);
      const u = e.objet(null), m = [], w = 26, M = [1.45, 1.45, 1.45, 2.95];
      const j = (Y, C, k) => {
        const G = new (d()).Sprite(new (d()).SpriteMaterial({ map: Y, transparent: true, depthWrite: false, fog: false }));
        G.position.copy(C);
        G.scale.setScalar(0.01);
        return G;
      };
      u.position.copy(l);
      u.rotation.y = e.cap(0);
      const g = (Y, C, k, G) => {
        const D = j(b, new (d()).Vector3(Y, 0.3 * r, C));
        D.material.rotation = m.length * 1.3;
        u.add(D);
        m.push({ sp: D, d: Math.hypot(Y, C), taille: k, fin: G, ph: m.length * 1.7 });
      };
      g(0, 0, 1.3 * r, 0.8);
      M.forEach((Y, C) => {
        const k = Math.ceil(Y / 0.27), G = C * Math.PI / 2;
        for (let D = 1; D <= k; D++) {
          const W = Y * D / k;
          g(Math.cos(G) * W, Math.sin(G) * W, (D === k ? 0.72 : 0.6) * r, 0.52 + 0.24 * (1 - D / k));
        }
      });
      const V = e.objet(null), q = [], I = (Y, C, k, G, D) => {
        const W = j(Y, C);
        V.add(W);
        q.push({ sp: W, retard: k, monte: G, grand: D });
      };
      for (let Y = 0; Y < 7; Y++) I(i, l.clone().add(new (d()).Vector3(Math.cos(Y * 2.4) * 0.3, 0.25 * r, Math.sin(Y * 2.4) * 0.3)), 0.42 + Y * 0.04, 0.5, 1.1 * r);
      const v = [], y = new (d()).BoxGeometry(1, 1, 1), x = B(16769658);
      for (let Y = 0; Y < 14; Y++) {
        const C = new (d()).Mesh(y, x), k = Y * 2.4;
        C.scale.setScalar(0.035 * r);
        V.add(C);
        v.push({ o: C, v: new (d()).Vector3(Math.cos(k) * (1.4 + Y % 3 * 0.5), 2.2 + Y % 4 * 0.6, Math.sin(k) * (1.4 + Y % 3 * 0.5)) });
      }
      const z = l.clone().lerp(e.local(2.1, 2.6), 0.35).setY(0.5);
      let P = 0, T = 0;
      e.bruit?.("explosion") || e.son("choisir");
      e.chaque(() => {
        P += e.dt;
        for (const C of m) {
          const k = C.d / w, G = Math.min(1, (P - k) / 0.05), D = P < k ? 0 : P > C.fin ? Math.max(0, 1 - (P - C.fin) / 0.1) : G;
          C.sp.visible = D > 0;
          C.sp.scale.setScalar(C.taille * Math.max(0.01, D) * (1 + 0.1 * Math.sin(P * 41 + C.ph)));
          C.sp.material.rotation += e.dt * (C.ph % 2 ? 2 : -2);
        }
        const Y = M[3] / w;
        if (P >= Y && T < 4) {
          const C = Math.floor((P - Y) / 0.055);
          if (C > T) {
            T = C;
            if (T < 4) e.portail(T % 2 ? "repos" : "allume");
            else {
              e.portail("repos");
              e.casserPortail(true);
              for (let k = 0; k < 6; k++) I(s, e.local(Math.cos(k * 1.1) * 1.1, -0.7 + Math.sin(k * 1.1) * 0.5, 0.25), 0.02 + k * 0.05, 0.35, 1.4 * r);
            }
          }
        }
        for (const C of q) {
          const k = (P - C.retard) / 1.5;
          C.sp.visible = k > 0 && k < 1;
          if (!C.sp.visible) continue;
          C.sp.scale.setScalar(C.grand * (0.35 + 0.65 * Math.sqrt(k)));
          C.sp.position.y += e.dt * C.monte;
          C.sp.material.opacity = Math.min(1, k * 6) * (1 - k);
        }
        for (const C of v) {
          const k = P - 0.03;
          C.o.visible = k > 0 && k < 0.8;
          if (!C.o.visible) continue;
          C.o.position.set(l.x + C.v.x * k, Math.max(0.02, 0.3 * r + C.v.y * k - 4.5 * k * k), l.z + C.v.z * k);
          C.o.rotation.set(k * 9, k * 7, 0);
        }
        if (P < 0.4) e.suivreCamera(z.clone().add(new (d()).Vector3(Math.sin(P * 97), Math.sin(P * 73) * 0.6, Math.sin(P * 61)).multiplyScalar(0.09 * (1 - P / 0.4))), 0.25);
        if (P < 2.6) return;
        for (const C of m) C.sp.material.dispose();
        for (const C of q) C.sp.material.dispose();
        V.visible = u.visible = false;
        y.dispose();
        x.dispose();
        b.dispose();
        i.dispose();
        s.dispose();
        return false;
      });
      await e.attendre(0.6);
      e.suivreCamera(z, 0.25);
      t.capVise = e.vers(a, e.camera());
      t.jouer("victoire", { fondu: 0.15, redemarrer: true });
      await e.attendre(1.6);
      t.jouer("repos", { fondu: 0.2 });
      e.suivreCamera(null);
      await e.attendre(0.2);
    };
  };
  const he = (e, a, t) => {
    const r = [];
    a.v?.objet.traverse((i) => {
      if (i.isMesh && !i.isSkinnedMesh && i.userData.pcvArticle) {
        for (const s of [].concat(i.material)) if (s.color) r.push(s);
      }
    });
    const n = (i, s) => {
      let u = null, m = -1e9;
      for (const w of r) {
        const M = i(w.color);
        if (M > m) {
          m = M;
          u = w;
        }
      }
      return u ? u.clone() : F(s);
    };
    const o = { rouge: n((i) => i.r - i.g, "#b8341c"), or: n((i) => i.g - i.b + i.r * 0.2, "#e59a1d"), noir: n((i) => -(i.r + i.g + i.b), "#2a2420") }, l = [], p = e.objet(null), c = new (d()).Group();
    p.add(c);
    p.visible = false;
    const f = (i, s) => {
      const u = 10, m = 6, w = new (d()).SphereGeometry(t, u, m, i, Math.PI / 3 - 0.07, s, Math.PI / 3 - 0.07), M = w.attributes.position, j = M.count, g = (t - 0.043 * t) / t, V = Array.from(M.array), q = Array.from(w.index.array);
      for (let y = 0; y < j; y++) V.push(M.getX(y) * g, M.getY(y) * g, M.getZ(y) * g);
      for (let y = 0; y < w.index.count; y += 3) q.push(w.index.getX(y) + j, w.index.getX(y + 2) + j, w.index.getX(y + 1) + j);
      const I = (y, x) => q.push(y, y + j, x, x, y + j, x + j);
      for (let y = 0; y < u; y++) {
        I(y + 1, y);
        const x = m * (u + 1) + y;
        I(x, x + 1);
      }
      for (let y = 0; y < m; y++) {
        const x = y * (u + 1);
        I(x, x + u + 1);
        I(x + 2 * u + 1, x + u);
      }
      const v = new (d()).BufferGeometry();
      v.setAttribute("position", new (d()).Float32BufferAttribute(V, 3));
      v.setIndex(q);
      v.computeVertexNormals();
      w.dispose();
      l.push(v);
      return v;
    };
    const h = new (d()).Mesh(new (d()).SphereGeometry(t * 0.94, 24, 16), o.noir);
    l.push(h.geometry);
    c.add(h);
    const b = [];
    for (let i = 0; i < 3; i++) for (let s = 0; s < 6; s++) {
      const u = new (d()).Mesh(f(s * Math.PI / 3 + 0.035, i * Math.PI / 3 + 0.035), i === 1 ? o.or : o.rouge), m = (s + 0.5) * Math.PI / 3, w = (i + 0.5) * Math.PI / 3;
      u.userData.dir = new (d()).Vector3(Math.sin(w) * Math.sin(m), Math.cos(w), Math.sin(w) * Math.cos(m));
      c.add(u);
      b.push(u);
    }
    for (const i of [0, Math.PI / 2]) {
      const s = new (d()).Mesh(new (d()).TorusGeometry(t * 0.995, 0.032 * t, 6, 48), o.or);
      s.rotation.y = i;
      l.push(s.geometry);
      c.add(s);
      b.push(s);
    }
    return { g: p, i: c, ouvrir: (i) => {
      for (const s of b) {
        if (s.userData.dir) s.position.copy(s.userData.dir).multiplyScalar(i * 0.6 * t);
        s.scale.setScalar(Math.max(0.01, 1 - i));
      }
      h.scale.setScalar(Math.max(0.01, 1 - i));
    }, liberer: () => {
      for (const i of l) i.dispose();
      for (const i of Object.values(o)) i.dispose();
    } };
  };
  const me = (e, a, t) => {
    const r = e.objet(null), n = 0.09 * t, o = new (d()).Mesh(new (d()).SphereGeometry(n * 0.55, 12, 8), B(16774856)), l = new (d()).Mesh(new (d()).SphereGeometry(n, 14, 10), B(16754470, { transparent: true, opacity: 0.7, depthWrite: false }));
    r.add(o, l);
    r.position.copy(a).setY(n);
    let p = 0, c = -1;
    const f = document.createElement("canvas");
    f.width = f.height = 64;
    {
      const s = f.getContext("2d"), u = s.createRadialGradient(32, 32, 0, 32, 32, 32);
      u.addColorStop(0, "rgba(255,255,240,1)");
      u.addColorStop(0.35, "rgba(255,226,120,.95)");
      u.addColorStop(0.7, "rgba(255,150,40,.6)");
      u.addColorStop(1, "rgba(255,120,20,0)");
      s.fillStyle = u;
      s.fillRect(0, 0, 64, 64);
    }
    const h = new (d()).CanvasTexture(f), b = new (d()).Sprite(new (d()).SpriteMaterial({ map: h, transparent: true, depthWrite: false, fog: false })), i = new (d()).Mesh(new (d()).RingGeometry(0.8, 1, 32), B(16761418, { transparent: true, depthWrite: false, side: d().DoubleSide }));
    b.visible = i.visible = false;
    i.rotation.x = -Math.PI / 2;
    i.position.y = -n + 0.01;
    r.add(b, i);
    e.chaque(() => {
      p += e.dt;
      if (c < 0) {
        const u = 0.5 + 0.5 * Math.sin(p * (14 + 30 * p));
        l.scale.setScalar(0.85 + 0.25 * u);
        l.material.opacity = 0.45 + 0.4 * u;
        return;
      }
      const s = (p - c) / 0.32;
      b.scale.setScalar(t * (0.3 + 1.3 * Math.sin(Math.min(1, s) * Math.PI / 2)));
      b.material.opacity = 1 - Math.max(0, (s - 0.4) / 0.6);
      i.scale.setScalar(t * (0.15 + 0.7 * s));
      i.material.opacity = Math.max(0, 0.9 * (1 - s));
      if (s >= 1) {
        r.visible = false;
        for (const u of [o, l, i]) {
          u.geometry.dispose();
          u.material.dispose();
        }
        b.material.dispose();
        h.dispose();
        return false;
      }
    });
    return { exploser: () => {
      c = p;
      o.visible = l.visible = false;
      b.visible = i.visible = true;
      e.bruit?.("explosion") || e.son("choisir");
    } };
  };
  R.s11 = (e) => {
    if (e.deja) return null;
    const a = e.heros, t = a.m, r = e.h;
    t.objet.visible = false;
    return async () => {
      const n = 0.3 * r, o = he(e, a, n), l = o.g, p = e.local(0.15, 1).sub(e.local(0, -0.75)).normalize(), c = new (d()).Vector3(0, 1, 0).cross(p).normalize();
      const f = (M, j, g) => {
        const V = M.distanceTo(j);
        let q = 0;
        return new Promise((I) => e.chaque(() => {
          const v = Math.min(V - q, g(q / V) * e.dt);
          q += v;
          l.position.lerpVectors(M, j, q / V).setY(n);
          o.i.rotateOnWorldAxis(c, v / n);
          if (q >= V) {
            I();
            return false;
          }
        }));
      };
      let h = 0;
      e.chaque(() => {
        h += e.dt;
        const M = Math.min(1, h / 0.7);
        e.portail(M < 1 ? "tele" : "allume", M);
        return M < 1;
      });
      await e.attendre(0.55);
      e.suivreCamera(() => l.position.clone().setY(0.55), 0.25);
      const b = e.local(0, -0.75), i = e.local(0.12, 0.85);
      l.position.copy(b).setY(n);
      l.visible = true;
      e.bruit?.("boule");
      await f(b, i, (M) => 3.2 * (1 - 0.8 * e.lisse((M - 0.55) / 0.45)) + 0.2);
      e.portail("repos");
      const s = async (M, j, g) => {
        const V = Math.sign(j), q = me(e, l.position.clone().addScaledVector(c, -0.33 * r * V).setY(0), r);
        e.bruit?.("bombe");
        await e.attendre(0.55);
        q.exploser();
        const I = l.position.clone(), v = I.clone().addScaledVector(c, j * r), y = Math.sqrt(2 * M * r / (9 * r)) * 2;
        let x = 0;
        await new Promise((z) => e.chaque(() => {
          x = Math.min(1, x + e.dt / y);
          l.position.lerpVectors(I, v, x).setY(n + 4 * M * r * x * (1 - x));
          o.i.rotateOnWorldAxis(p, -j * r / y * e.dt / n);
          if (g && x >= 0.5) {
            z();
            return false;
          }
          if (x >= 1) {
            z();
            return false;
          }
        }));
      };
      await s(0.5, 0.3);
      await e.attendre(0.2);
      await s(1, -0.3, true);
      t.objet.position.copy(l.position);
      t.cap = t.capVise = e.vers(a, e.camera());
      t.jouer("boule", { fondu: 0, redemarrer: true });
      const u = t.objet.scale.x;
      t.objet.visible = true;
      let m = 0;
      await new Promise((M) => e.chaque(() => {
        m = Math.min(1, m + e.dt / 0.3);
        const j = e.lisse(m), g = 0.3 + 0.7 * j;
        o.ouvrir(j);
        t.objet.scale.setScalar(u * g);
        t.objet.position.y = l.position.y - 0.3 * r * g;
        if (m >= 1) {
          l.visible = false;
          o.liberer();
          M();
          return false;
        }
      }));
      e.suivreCamera(null);
      await t.sauterVers(l.position.clone().setY(0), { hauteur: 0.05, ensuite: "atterrir" });
      t.objet.scale.setScalar(u);
      await e.attendre(0.45);
      t.jouer("viser", { fondu: 0.2 });
      await e.attendre(1.1);
      e.suivreCamera(t.objet.position.clone().setY(0.8), 0.35);
      t.jouer("brandir", { fondu: 0.15, redemarrer: true });
      await e.attendre(0.45);
      const w = a.retirerChapeau();
      if (w) {
        const M = e.objet(null);
        M.add(w.copie);
        w.copie.position.set(0, 0, 0);
        w.copie.quaternion.identity();
        w.copie.scale.multiplyScalar(0.9);
        A(e, a, M, 6, [0.22, -0.02, 0.14]);
        t.jouer("repos", { fondu: 0.25 });
        await e.attendre(0.4);
        t.jouer("content", { fondu: 0.2, redemarrer: true });
        await e.attendre(1.6);
        t.jouer("brandir", { fondu: 0.15, redemarrer: true });
        await e.attendre(0.4);
        a.fixer(M, null);
        M.visible = false;
        await w.remettre();
      }
      t.jouer("repos", { fondu: 0.2 });
      e.suivreCamera(null);
      await e.attendre(0.3);
    };
  };
  R.s4 = (e) => {
    if (e.deja) return null;
    const a = e.heros, t = a.m, r = e.h;
    t.objet.visible = false;
    return async () => {
      const n = e.local(0, -0.95), o = e.objet(null), l = B(16777215, { transparent: true, depthWrite: false }), p = B(2795775, { transparent: true, opacity: 0.9, depthWrite: false }), c = B(5818623, { transparent: true, opacity: 0.45, blending: d().AdditiveBlending, depthWrite: false });
      const f = 0.95 * r;
      for (const [i, s] of [[0.035, l], [0.075, p], [0.13, c]]) {
        const u = new (d()).Mesh(new (d()).CapsuleGeometry(i * r, f, 6, 12), s);
        o.add(u);
      }
      o.position.copy(n).setY(5.5);
      o.scale.set(1.4, 1, 1.4);
      e.suivreCamera(n.clone().setY(0.9), 0.25);
      await new Promise((i) => e.chaque(() => {
        o.position.y = Math.max(f / 2, o.position.y - e.dt * 9.5);
        if (o.position.y <= f / 2) {
          i();
          return false;
        }
      }));
      e.bruit?.("teleport") || e.son("choisir");
      e.onde();
      let h = 0;
      await new Promise((i) => e.chaque(() => {
        h += e.dt;
        const s = Math.min(1, h / 0.28);
        o.scale.set(1.4 + 1.8 * s, 1 - 0.82 * s, 1.4 + 1.8 * s);
        o.position.y = f / 2 * (1 - 0.82 * s);
        if (s >= 1) {
          i();
          return false;
        }
      }));
      t.objet.position.copy(n);
      t.cap = t.capVise = e.vers(a, e.camera());
      t.jouer("garde", { fondu: 0, redemarrer: true });
      let b = 0;
      await new Promise((i) => e.chaque(() => {
        b += e.dt;
        t.objet.visible = b > 0.16 || Math.floor(b * 30) % 2 === 0;
        o.visible = b < 0.12;
        if (b >= 0.3) {
          t.objet.visible = true;
          i();
          return false;
        }
      }));
      await E(e, a, 0, 1.25, { vitesse: 0.9 });
      e.portail("repos");
      await e.attendre(1.1);
      t.jouer("viser", { fondu: 0.2 });
      await e.attendre(0.8);
      t.jouer("repos", { fondu: 0.2 });
      e.suivreCamera(null);
      await e.attendre(0.3);
    };
  };
  const Q = (e, a) => {
    const t = document.createElement("canvas");
    t.width = t.height = e;
    a(t.getContext("2d"), e);
    const r = new (d()).CanvasTexture(t);
    r.magFilter = r.minFilter = d().NearestFilter;
    r.generateMipmaps = false;
    r.colorSpace = d().SRGBColorSpace;
    return r;
  };
  let J = 7;
  const $ = () => (J = J * 48271 % 2147483647) / 2147483647;
  const ie = (e) => {
    const a = new (d()).Group(), t = 0.6, r = -0.95;
    J = 7;
    const n = Q(16, (i) => {
      for (let s = 0; s < 16; s++) for (let u = 0; u < 16; u++) {
        const m = $();
        i.fillStyle = m > 0.93 ? "#5b3b8c" : m > 0.8 ? "#2c1d45" : m > 0.45 ? "#140f20" : "#0b0812";
        i.fillRect(u, s, 1, 1);
      }
    });
    const o = new (d()).MeshLambertMaterial({ map: n, emissive: 853528 }), l = new (d()).BoxGeometry(t, t, t);
    for (let i = 0; i < 4; i++) for (let s = 0; s < 5; s++) if (i === 0 || i === 3 || s === 0 || s === 4) {
      const u = new (d()).Mesh(l, o);
      u.position.set((i - 1.5) * t, (s + 0.5) * t - 0.12, r);
      a.add(u);
    }
    const p = Q(32, (i) => {
      for (let s = 0; s < 32; s++) for (let u = 0; u < 32; u++) {
        const m = 0.5 + 0.5 * Math.sin(u * 0.55 + Math.sin(s * 0.4) * 2.2) * Math.cos(s * 0.35 - u * 0.2);
        i.fillStyle = `rgba(${130 + 90 * m | 0},${30 + 40 * m | 0},${200 + 55 * m | 0},${0.6 + 0.35 * m})`;
        i.fillRect(u, s, 1, 1);
      }
    });
    p.wrapS = p.wrapT = d().RepeatWrapping;
    const c = new (d()).Mesh(new (d()).PlaneGeometry(2 * t, 3 * t), new (d()).MeshBasicMaterial({ map: p, transparent: true, opacity: 0.85, side: d().DoubleSide, depthWrite: false, fog: false }));
    c.position.set(0, 2.5 * t - 0.12, r);
    a.add(c);
    const f = performance.now();
    c.onBeforeRender = () => {
      const i = (performance.now() - f) / 1e3;
      p.offset.set(Math.sin(i * 0.7) * 0.1, i * 0.12);
      c.material.opacity = 0.8 + 0.08 * Math.sin(i * 2.3);
    };
    const h = Q(8, (i) => {
      i.fillStyle = "#e9b6ff";
      i.fillRect(2, 2, 4, 4);
      i.fillStyle = "#b25cff";
      i.fillRect(3, 3, 2, 2);
    }), b = [];
    for (let i = 0; i < 18; i++) {
      const s = new (d()).Sprite(new (d()).SpriteMaterial({ map: h, transparent: true, depthWrite: false, fog: false }));
      s.scale.setScalar(0.07);
      a.add(s);
      b.push({ sp: s, x: ($() - 0.5) * 1.4, y: $() * 2.4, z: r + ($() - 0.5) * 0.8, v: 0.2 + $() * 0.35 });
    }
    c.onAfterRender = () => {
      const i = (performance.now() - f) / 1e3;
      for (const s of b) {
        const u = (s.y + i * s.v) % 2.6;
        s.sp.position.set(s.x + Math.sin(i + s.v * 9) * 0.05, u, s.z);
        s.sp.material.opacity = Math.min(1, (2.6 - u) / 0.8);
      }
    };
    return a;
  };
  const be = (e) => {
    const a = e.objet(null, true), t = e.h, r = 0.5 * t;
    const n = Q(16, (c) => {
      c.fillStyle = "#a0763f";
      c.fillRect(0, 0, 16, 16);
      c.fillStyle = "#6b4a22";
      for (let f = 0; f < 16; f++) {
        c.fillRect(f, 0, 1, 1);
        c.fillRect(0, f, 1, 1);
        c.fillRect(f, 15, 1, 1);
        c.fillRect(15, f, 1, 1);
      }
      c.fillStyle = "#4a3317";
      for (const f of [5, 10]) {
        c.fillRect(2, f, 12, 1);
        c.fillRect(f, 2, 1, 12);
      }
      c.fillStyle = "#c49a5a";
      c.fillRect(3, 3, 2, 2);
      c.fillRect(11, 11, 2, 2);
    });
    const o = Q(16, (c) => {
      c.fillStyle = "#8a6131";
      c.fillRect(0, 0, 16, 16);
      c.fillStyle = "#6b4a22";
      for (const f of [0, 4, 8, 12]) c.fillRect(0, f, 16, 1);
      c.fillStyle = "#3a3a3a";
      c.fillRect(3, 6, 2, 6);
      c.fillRect(2, 5, 4, 2);
      c.fillStyle = "#8f8f8f";
      c.fillRect(10, 6, 2, 7);
      c.fillStyle = "#5a3d22";
      c.fillRect(9, 5, 4, 2);
      c.fillStyle = "#a0763f";
      c.fillRect(0, 0, 16, 3);
    });
    const l = (c) => new (d()).MeshLambertMaterial({ map: c });
    const p = new (d()).Mesh(new (d()).BoxGeometry(r, r, r), [l(o), l(o), l(n), l(o), l(o), l(o)]);
    p.position.y = r / 2;
    a.add(p);
    return a;
  };
  const se = (e, a, t, r) => {
    const n = new (d()).Group(), o = r / 16, l = new (d()).BoxGeometry(o, o, o * 1.2), p = {};
    a.forEach((c, f) => [...c].forEach((h, b) => {
      if (h === ".") return;
      const i = new (d()).Mesh(l, p[h] ||= new (d()).MeshLambertMaterial({ color: t[h], emissive: new (d()).Color(t[h]).multiplyScalar(0.15) }));
      i.position.set((b - 7.5) * o, (7.5 - f) * o, 0);
      n.add(i);
    }));
    return n;
  };
  const we = ["..............kk", ".............kcK", "............kcck", "...........kcck.", "..........kcck..", ".........kcck...", "........kcck....", ".k.....kcck.....", ".kk...kcck......", "..kk.kcck.......", "...kkcck........", "...kbkk.........", "..kbbkk.........", ".kbb..kk........", "kbb.............", "kk.............."];
  const Me = ["................", "................", "................", "................", "................", "......kk........", ".....kyyk.......", "....kyYyyk......", "....kyyyYk......", ".....kyyk.......", "......kk........", "................", "................", "................", "................", "................"];
  const ye = (e, a, t) => {
    const r = e.objet(null), n = B(16777215, { depthWrite: false, fog: false }), o = B(8020991, { transparent: true, opacity: 0.8, depthWrite: false, fog: false });
    const l = new (d()).BoxGeometry(1, 1, 1), p = new (d()).Vector3(0, 1, 0), c = [], f = new (d()).Quaternion(), h = new (d()).Vector3();
    const b = (w, M, j) => {
      for (const [g, V] of [[n, j], [o, j * 3.2]]) {
        const q = new (d()).Mesh(l, g);
        h.subVectors(M, w);
        q.scale.set(V, h.length() + V, V);
        q.position.copy(w).add(M).multiplyScalar(0.5);
        q.quaternion.copy(f.setFromUnitVectors(p, h.normalize()));
        r.add(q);
        c.push(q);
      }
    };
    const i = document.createElement("canvas");
    i.width = i.height = 64;
    {
      const w = i.getContext("2d"), M = w.createRadialGradient(32, 32, 0, 32, 32, 32);
      M.addColorStop(0, "rgba(255,255,255,1)");
      M.addColorStop(0.25, "rgba(235,230,255,.85)");
      M.addColorStop(1, "rgba(200,190,255,0)");
      w.fillStyle = M;
      w.fillRect(0, 0, 64, 64);
    }
    const s = new (d()).Sprite(new (d()).SpriteMaterial({ map: new (d()).CanvasTexture(i), transparent: true, depthWrite: false, fog: false }));
    s.position.copy(a);
    r.add(s);
    const u = (w, M, j, g) => {
      const V = [w.clone()];
      for (let q = 1; q <= M; q++) V.push(w.clone().add(new (d()).Vector3((Math.random() - 0.5) * g, -j * q, (Math.random() - 0.5) * g)));
      return V;
    };
    const m = () => {
      for (const g of c) g.removeFromParent();
      c.length = 0;
      r.visible = true;
      const w = a.clone().setY(a.y + t), M = 12, j = u(w, M, t / M, 1.1);
      j[M].copy(a);
      for (let g = 0; g < M; g++) b(j[g], j[g + 1], 0.12);
      for (const g of [3, 6]) {
        const V = u(j[g], 4, t / M * 0.8, 1.6);
        for (let q = 0; q < 4; q++) b(V[q], V[q + 1], 0.07);
      }
      s.scale.setScalar(3.2);
      s.material.opacity = 1;
    };
    e.chaque(() => {
      if (!r.visible) return;
      s.material.opacity = Math.max(0, s.material.opacity - e.dt * 4);
      s.scale.multiplyScalar(1 + e.dt * 2);
    });
    return { frapper: m, eteindre: () => {
      r.visible = false;
    }, finir: () => {
      r.visible = false;
      for (const w of c) w.removeFromParent();
      l.dispose();
      s.material.map.dispose();
      s.material.dispose();
    } };
  };
  R.s9 = (e) => {
    const a = e.h, t = [1.15, 1.15], r = be(e);
    r.position.copy(e.local(...t));
    r.rotation.y = e.cap(-0.3);
    r.visible = !!e.deja;
    if (e.deja) {
      e.habillerPortail(ie(e));
      e.obstacle(r.position, 0.35 * a);
      return null;
    }
    const n = e.heros, o = n.m;
    o.objet.visible = false;
    let l = null;
    const p = e.preparerFigurant(0).then((c) => {
      l = Z(e.figurant(c || { graine: 3311, pantalon: "#5a3d22" }), true);
      U(l);
    });
    return async () => {
      await p;
      const c = (P, T, Y, C) => {
        const k = e.cible?.clone?.() || P.clone(), G = e.pres || 0, D = e.haut || 0;
        let W = 0;
        return new Promise((ve) => e.chaque(() => {
          W = Math.min(1, W + e.dt / C);
          const S = e.lisse(W);
          e.suivreCamera(k.clone().lerp(P, S), G + (T - G) * S, D + (Y - D) * S);
          if (W >= 1) {
            ve();
            return false;
          }
        }));
      };
      const f = e.local(0, -0.95, 2.75);
      await c(e.local(0, -0.95, 2.4), -0.28, 0.9, 1.3);
      await e.attendre(0.35);
      const h = ye(e, f, 16);
      for (const [P, T] of [[0.09, 0.07], [0.08, 0.1], [0.22, 0]]) {
        h.frapper();
        if (!e.habit) {
          e.habillerPortail(ie(e));
          e.portail("repos");
          e.bruit?.("portail") || e.son("choisir");
          e.bruit?.("eclair") || e.son("choisir");
        }
        await e.attendre(P);
        h.eteindre();
        if (T) await e.attendre(T);
      }
      h.finir();
      await e.attendre(0.5);
      const b = c(e.local(0.2, -0.4, 0.95), 0.42, 0, 1.3);
      await e.attendre(0.45);
      const i = 0.48;
      o.objet.position.copy(e.local(0, -1.2, i));
      o.cap = o.capVise = e.cap(0);
      o.objet.visible = true;
      o.jouer("repos", { fondu: 0 });
      await E(e, n, 0, -0.78, { vitesse: 0.8 });
      await e.attendre(0.15);
      await o.sauterVers(e.local(0.1, 0.35), { hauteur: 0.35, ensuite: "repos" });
      await b;
      e.suivreCamera(e.local(0.4, 0.6, 0.8), 0.3);
      await E(e, n, 0.1, 0.65, { vitesse: 0.9 });
      o.capVise = e.vers(n, r.position);
      o.jouer("deposer", { fondu: 0.15, redemarrer: true });
      await e.attendre(0.3);
      r.visible = true;
      let s = 0;
      e.chaque(() => {
        s = Math.min(1, s + e.dt / 0.18);
        r.scale.setScalar(0.3 + 0.7 * s);
        return s < 1;
      });
      e.bruit?.("table") || e.son("choisir");
      e.obstacle(r.position, 0.35 * a);
      await e.attendre(0.5);
      for (let P = 0; P < 3; P++) {
        o.jouer("frapper", { fondu: 0.08, redemarrer: true });
        await e.attendre(0.3);
      }
      const u = e.objet(null);
      u.add(se(e, we, { k: "#1b3c3a", c: "#4fe3df", K: "#2fb4ae", b: "#6b4a22" }, 0.5 * a));
      u.position.copy(r.position).setY(0.85 * a);
      let m = 0;
      e.chaque(() => {
        m += e.dt;
        if (u.userData.prise) return false;
        u.rotation.y = m * 2.2;
        u.position.y = (0.85 + 0.05 * Math.sin(m * 4)) * a;
      });
      e.bruit?.("craft") || e.son("choisir");
      await e.attendre(1);
      o.jouer("brandir", { fondu: 0.15, redemarrer: true });
      await e.attendre(0.3);
      u.userData.prise = true;
      u.rotation.set(0, 0, 0);
      A(e, n, u, 9, [-0.12, 0.2, 0.18], [0, 0, Math.PI / 4], () => l ? [l] : []);
      await e.attendre(0.6);
      o.jouer("repos", { fondu: 0.2 });
      l.m.objet.position.copy(e.local(-0.2, -1.2, i));
      l.m.cap = l.m.capVise = e.cap(0);
      l.m.objet.visible = true;
      e.bruit?.("piglin");
      l.m.jouer("marcher");
      o.capVise = e.vers(n, e.local(-0.3, 0.2));
      e.suivreCamera(e.local(-0.1, 0.3, 0.8), 0.3);
      await E(e, l, -0.2, -0.78, { vitesse: 0.6 });
      await l.m.sauterVers(e.local(-0.55, 0.25), { hauteur: 0.3, ensuite: "marcher" });
      await E(e, l, -0.85, 0.45, { vitesse: 0.6 });
      l.m.capVise = e.vers(l, o.objet.position);
      const w = e.objet(null), M = new (d()).Sprite(new (d()).SpriteMaterial({ color: 16719904, transparent: true, opacity: 0, depthWrite: false, fog: false }));
      w.add(M);
      for (let P = 0; P < 2; P++) {
        o.capVise = e.vers(n, l.m.objet.position);
        o.jouer("trancher", { fondu: 0.05, redemarrer: true });
        await e.attendre(0.18);
        e.bruit?.("coup") || e.son("choisir");
        w.position.copy(l.m.objet.position).setY(0.55 * a);
        M.scale.set(0.7 * a, 1.1 * a, 1);
        let T = 0;
        const Y = l.m.objet.position.clone().sub(o.objet.position).setY(0).normalize().multiplyScalar(0.28), C = l.m.objet.position.clone();
        e.chaque(() => {
          T += e.dt;
          l.m.objet.position.lerpVectors(C, C.clone().add(Y), Math.min(1, T / 0.2));
          l.m.objet.position.y = Math.sin(Math.min(1, T / 0.3) * Math.PI) * 0.12 * a;
          return T < 0.35;
        });
        await e.attendre(0.55);
      }
      let j = 0;
      e.chaque(() => {
        j = Math.min(1, j + e.dt / 0.3);
        l.m.inclinaison = -1.45 * e.lisse(j);
        return j < 1;
      });
      await e.attendre(0.4);
      const g = [];
      for (let P = 0; P < 5; P++) {
        const T = e.objet("o18");
        T.position.copy(l.m.objet.position).add(new (d()).Vector3(Math.cos(P * 1.3) * 0.2, 0.15 * a, Math.sin(P * 1.3) * 0.2));
        T.scale.setScalar(0.01);
        g.push(T);
      }
      let V = 0;
      e.chaque(() => {
        V += e.dt;
        for (const P of g) {
          P.scale.setScalar(Math.min(0.45, V * 0.9));
          P.position.y += e.dt * 0.3;
          P.traverse((T) => {
            if (T.material) T.material.opacity = Math.max(0, 0.9 - V / 1.2);
          });
        }
        return V < 1.2;
      });
      await e.attendre(0.15);
      l.m.objet.visible = false;
      const q = e.objet(null);
      q.add(se(e, Me, { k: "#7a5a10", y: "#f2c230", Y: "#fff3a0" }, 0.3 * a));
      q.position.copy(l.m.objet.position).setY(0.15 * a);
      let I = 0;
      e.chaque(() => {
        I += e.dt;
        if (q.userData.prise) return false;
        q.rotation.y = I * 2.5;
        q.position.y = (0.15 + 0.04 * Math.sin(I * 4)) * a;
      });
      await e.attendre(0.9);
      const v = q.position.clone(), y = o.objet.position.clone().sub(v).setY(0).normalize().multiplyScalar(0.35 * a);
      o.jouer("marcher");
      await o.allerVers(v.clone().add(y).setY(0), { vitesse: 0.8 });
      q.userData.prise = true;
      const x = q.position.clone();
      let z = 0;
      e.chaque(() => {
        z = Math.min(1, z + e.dt / 0.25);
        q.position.lerpVectors(x, o.objet.position.clone().setY(0.5 * a), z);
        q.scale.setScalar(1 - z * 0.9);
        if (z >= 1) {
          q.visible = false;
          return false;
        }
      });
      e.bruit?.("pepite") || e.son("choisir");
      await e.attendre(0.4);
      o.capVise = e.vers(n, e.camera());
      o.jouer("content", { fondu: 0.2, redemarrer: true });
      await e.attendre(1.2);
      n.fixer(u, null);
      u.visible = false;
      o.jouer("repos", { fondu: 0.2 });
      e.suivreCamera(null);
      await e.attendre(0.3);
    };
  };
  for (const [e, a] of Object.entries(R)) if (!a.__souffle) {
    R[e] = Object.assign((t) => {
      const r = a(t);
      return r && (async () => {
        await t.attendre(0.7);
        t.portail("allume");
        await t.attendre(1.5);
        return r();
      });
    }, { __souffle: true });
  }
})();
