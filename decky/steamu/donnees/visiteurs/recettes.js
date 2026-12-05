(() => {
  const f = window.__pcvVisiteursFabrique.V;
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#5f6f3d", z = "#4d5b31", V = "#6e7f48", I = "#2f3330", S = "#232624", A = "#3a3e39";
    const x = (o) => {
      o = o.index ? o.toNonIndexed() : o;
      o.computeVertexNormals();
      return o;
    };
    const w = [[71.6, 0, 0, 0], [70, 9, 7, -11], [68, 20, 19, -23], [63, 27, 27, -30.5], [56, 30.5, 31, -33.5], [46, 32, 33, -35], [34, 32, 34, -35], [24, 30.5, 33.5, -33], [14, 26.5, 32.5, -29], [6, 21, 30, -24], [0, 16, 26, -19]];
    const r = 3.4, y = (o) => {
      const u = Math.cos(o), a = Math.sin(o);
      return 1 / Math.pow(Math.abs(u) ** r + Math.abs(a) ** r, 1 / r);
    };
    const m = (o) => {
      for (let u = 0; u < w.length - 1; u++) {
        const [a] = w[u], [p] = w[u + 1];
        if (o <= a && o >= p) {
          const b = (a - o) / (a - p);
          return w[u].map((d, n) => d + (w[u + 1][n] - d) * b);
        }
      }
      return o > w[0][0] ? w[0] : w[w.length - 1];
    };
    const e = (o, u, a = 0, p = new t.Vector3()) => {
      const [, b, d, n] = m(u), T = y(o), C = Math.cos(o) >= 0 ? d : -n;
      if (b < 0.1) return p.set(0, u + 2.6 * X((u - 50) / 8) + a, 0);
      let _ = Math.sin(o) * b * T, E = Math.cos(o) * C * T;
      const k = 2.6 * X((u - 50) / 8) * Math.exp(-((_ / 6) ** 4)) * (E > 0 ? 1 : X((E + 30) / 10));
      const N = new t.Vector3(_ / (b * b), 0, E / (C * C)).normalize();
      if (u > 60) N.y = (u - 58) / 10;
      N.normalize();
      return p.set(_, u, E).addScaledVector(N, a + k);
    };
    const M = () => {
      const o = new t.Group();
      const u = 32, a = [71.6, 70, 68, 66, 63, 60, 56, 51, 46, 40, 34, 29, 24, 19, 14, 10, 6, 3, 0];
      const p = x(U((B, G, Y) => e(B * P, a[Math.round(G * (a.length - 1))], 0, Y), u, a.length - 1, { fermeU: true, sens: -1 }));
      o.add(new t.Mesh(p, g("coque", R, { rugosite: 0.5 })));
      o.add(new t.Mesh(U((B, G, Y) => {
        const j = B * P;
        Y.set(Math.sin(j) * (19 - 2 * G), -1 - 4 * G, -1 + Math.cos(j) * (21 - 2 * G));
      }, 24, 2, { fermeU: true, sens: -1 }), g("cou", S)));
      const b = 1.15, d = (B) => 27 + 4.5 * Math.abs(B) ** 1.6 - 2.5 * Math.exp(-((B / 0.25) ** 2)), n = (B) => 50 - 4 * Math.abs(B) ** 3;
      const T = (B, G) => U((Y, j, D) => {
        const W = (Y - 0.5) * 2, K = W * (b + G * 0.03), ee = d(W) - G + (n(W) + G - (d(W) - G)) * j;
        e(K, ee, B + 1.4 * Math.sin(j * L) * (1 - 0.6 * W * W), D);
      }, 36, 10);
      const C = T(0.7, 2.4);
      o.add(new t.Mesh(C, g("biseau", A, { rugosite: 0.4 })));
      const _ = f.toile(128, (B) => {
        const G = B.createLinearGradient(0, 0, 0, 128);
        G.addColorStop(0, "#7a4206");
        G.addColorStop(0.35, "#c9780f");
        G.addColorStop(0.65, "#f4b52c");
        G.addColorStop(0.88, "#ffe08a");
        G.addColorStop(1, "#d98a14");
        B.fillStyle = G;
        B.fillRect(0, 0, 128, 128);
        B.globalAlpha = 0.55;
        B.fillStyle = "#fff6d0";
        B.beginPath();
        B.moveTo(18, 128);
        B.lineTo(34, 128);
        B.lineTo(70, 0);
        B.lineTo(54, 0);
        B.fill();
        B.globalAlpha = 0.35;
        B.beginPath();
        B.moveTo(40, 128);
        B.lineTo(46, 128);
        B.lineTo(82, 0);
        B.lineTo(76, 0);
        B.fill();
        B.globalAlpha = 1;
      });
      const E = T(1.25, 0);
      o.add(new t.Mesh(E, g("visiere", "#ffffff", { map: _, rugosite: 0.15 })));
      const k = x(U((B, G, Y) => {
        const j = (B - 0.5) * 2, D = j * 0.8, W = 25 - 24 * G;
        const K = 5 * (1 - Math.abs(j) ** 1.6) * (0.55 + 0.45 * Math.sin(Math.min(1, G * 1.1 + 0.1) * L)) + 1.6;
        e(D, W, K, Y);
      }, 10, 6, { sens: -1 }));
      const N = x(U((B, G, Y) => {
        const j = (B - 0.5) * 2, D = j * 0.86, W = 26 - 26 * G;
        const K = 5 * (1 - Math.abs(j) ** 1.6) * (0.55 + 0.45 * Math.sin(Math.min(1, G * 1.1 + 0.1) * L)) + 1;
        e(D, W, K, Y);
      }, 10, 6, { sens: -1 }));
      o.add(new t.Mesh(k, g("menton", "#56663a", { rugosite: 0.5 })), new t.Mesh(N, g("menton-bord", I)));
      const F = x(f.plaque((B, G, Y) => {
        const j = (B - 0.5) * 2, D = j * (b + 0.05);
        e(D, n(j) + 1.5 + 3.5 * G, 2.6 * (1 - G) + 0.4 + (Math.abs(j) < 0.1 ? -1.2 : 0), Y);
      }, () => 2.2, 24, 3));
      o.add(new t.Mesh(F, g("sourcil", z, { rugosite: 0.5 })));
      const J = (B, G, Y, j, D = 0) => {
        const W = new t.BoxGeometry(Y, j, 3);
        W.rotateY(D);
        const K = e(Math.asin(Math.max(-1, Math.min(1, B / 34))), G, 6.8);
        W.translate(K.x, K.y, K.z);
        return W;
      };
      o.add(new t.Mesh(v([J(-8.5, 15, 8, 2.6, -0.3), J(8.5, 15, 8, 2.6, 0.3), J(-7.5, 9.5, 6.5, 2.4, -0.25), J(7.5, 9.5, 6.5, 2.4, 0.25), J(0, 19.5, 3, 6, 0)].map(f.indexee)), g("events", S)));
      for (const B of [24, 15]) o.add(new t.Mesh(U((G, Y, j) => {
        const D = L + (G - 0.5) * 2.2;
        e(D, B + 1.6 * Y, 0.35, j);
      }, 24, 1), g("rainure-nuque", I)));
      for (const B of [-1, 1]) {
        const G = new t.BoxGeometry(5, 11, 9);
        G.rotateY(B * 0.35);
        const Y = e(B * 1.45, 25, 2);
        G.translate(Y.x, Y.y, Y.z);
        o.add(new t.Mesh(x(G), g("filtre", I)));
        for (let j = 0; j < 3; j++) {
          const D = new t.BoxGeometry(5.6, 1.1, 7);
          D.rotateY(B * 0.35);
          D.translate(Y.x + B * 0.2, Y.y - 3 + j * 3, Y.z);
          o.add(new t.Mesh(D, g("rainure", A)));
        }
      }
      return o;
    };
    const i = (o, u, a, p) => {
      if (p === "hands") return S;
      const b = Math.abs(o.x);
      if (p === "legs") {
        if (o.y < 1.05) return z;
        if (o.y > 3 && o.y < 3.55) return I;
        if (o.y > 5.6 && o.y < 6.1) return I;
        if (o.y > 6.1) return z;
        return R;
      }
      if (b > 1.6) {
        if (b > 5.2) return S;
        if (b > 3.4 && b < 3.75) return I;
        return b > 3.75 ? R : I;
      }
      if (o.y < 7.55) return I;
      if (Math.abs(o.y - 8.05) < 0.12 || Math.abs(o.y - 8.55) < 0.12) return I;
      if (o.y < 8.65 && b < 0.1) return I;
      return R;
    };
    const c = (o, u, a, p, b, d, n = 0, T = 0, C = 0) => {
      const _ = new t.BoxGeometry(o, u, a, 1, 1, 1);
      _.rotateX(n);
      _.rotateY(T);
      _.rotateZ(C);
      _.translate(p, b, d);
      return _;
    };
    const l = (o, u, a, p, b, d, n = {}) => {
      const T = new t.BoxGeometry(o, u, a, 2, 2, 2), C = T.attributes.position, _ = n.biseau ?? 0.22;
      for (let E = 0; E < C.count; E++) {
        const k = C.getX(E) / (o / 2), N = C.getY(E) / (u / 2), F = C.getZ(E) / (a / 2), J = (Math.abs(k) > 0.99) + (Math.abs(N) > 0.99) + (Math.abs(F) > 0.99);
        if (J >= 2) {
          const B = 1 - _ * (J - 1) * 0.5;
          C.setXYZ(E, C.getX(E) * (Math.abs(k) > 0.99 ? B : 1), C.getY(E) * (Math.abs(N) > 0.99 ? B : 1), C.getZ(E) * (Math.abs(F) > 0.99 ? B : 1));
        }
        if (n.bombe && F > 0.99) C.setZ(E, C.getZ(E) + n.bombe * (1 - k * k * 0.7) * (1 - N * N * 0.5));
      }
      T.rotateX(n.rx || 0);
      T.rotateY(n.ry || 0);
      T.rotateZ(n.rz || 0);
      T.translate(p, b, d);
      return x(T);
    };
    const s = async () => {
      const o = [], u = g("plaque", R, { rugosite: 0.45 }), a = g("plaque2", z, { rugosite: 0.45 }), p = g("joint", I), b = g("plaque3", V, { rugosite: 0.45 });
      const d = async (n, T, C, _) => o.push([n, await f.lier(T, C), _]);
      await d("plastron", l(4.7, 2.3, 3.25, 0, 9.7, 0.3, { bombe: 0.42 }), "chest", u);
      await d("dos", l(4.2, 2.2, 1.6, 0, 9.8, -1.05, { bombe: 0.25, ry: L }), "chest", a);
      await d("col", l(2.4, 0.75, 2.2, 0, 10.95, -0.05, { biseau: 0.3 }), "chest", a);
      await d("boucle", l(0.8, 0.38, 0.3, 0, 7.36, 1.72), "hip", a);
      for (const n of [-1, 1]) {
        const T = n > 0 ? "arm_l1" : "arm_r1";
        await d("epaule" + n, l(2.4, 1.5, 2.6, n * 2.45, 10.65, 0, { rz: -n * 0.22, bombe: 0.3 }), T, u);
        await d("epaule2-" + n, l(1.9, 0.75, 2.3, n * 2.95, 9.85, 0, { rz: -n * 0.3 }), T, a);
        await d("avbras" + n, l(2, 1.15, 1.25, n * 4.75, 10.32, 0.02, { bombe: 0.12 }), n > 0 ? "arm_l2" : "arm_r2", u);
        await d("bras" + n, l(1.5, 1, 1.1, n * 3, 10.3, 0), T, a);
        const C = n * 0.82, _ = n > 0 ? "foot_l1" : "foot_r1", E = n > 0 ? "foot_l2" : "foot_r2", k = n > 0 ? "ankle_l" : "ankle_r";
        await d("cuisse" + n, l(1.5, 1.9, 1.7, C * 1.06, 4.75, 0.15, { bombe: 0.15 }), _, u);
        await d("tibia" + n, l(1.35, 1.7, 1.55, C, 2.1, 0.18, { bombe: 0.12 }), E, u);
        await d("botte" + n, l(1.4, 0.72, 2.1, C, 0.36, 0.35, { biseau: 0.3 }), k, a);
        await d("genou" + n, l(0.8, 0.62, 0.55, n * 0.82, 3.27, 0.7, { biseau: 0.35 }), n > 0 ? "foot_l2" : "foot_r2", a);
      }
      return o;
    };
    const h = async () => {
      const o = g("fusil", "#2c302d", { rugosite: 0.5 }), u = g("fusil2", "#474c47", { rugosite: 0.5 }), a = g("compteur", "#49c8ff"), p = [];
      const b = new t.Vector3(-6.2, 10.3, 0);
      const d = (C, _, E, k, N, F, J, B) => {
        const G = l(C * 1.3, _ * 1.3, E * 1.3, k * 1.3, N * 1.3, F * 1.3, B || { biseau: 0.2 });
        G.rotateX(0.64);
        G.rotateY(0);
        G.translate(b.x, b.y, b.z);
        p.push([G, J]);
      };
      d(0.85, 1.15, 3.6, 0, 0.55, 1.3, o);
      d(0.7, 0.75, 1.6, 0, 0.45, 3.75, u);
      d(0.3, 0.3, 0.8, 0, 0.5, 4.9, o, { biseau: 0.1 });
      d(0.6, 1.1, 0.55, 0, -0.5, 1.9, o, { rx: 0.2 });
      d(0.7, 1, 1.5, 0, 0.25, -1.05, u);
      d(0.45, 0.8, 0.45, 0, -0.25, 0.2, o, { rx: -0.3 });
      d(0.5, 0.3, 0.3, 0, 1.2, 0.9, a, { biseau: 0 });
      const n = [];
      let T = 0;
      for (const [C, _] of p) n.push(["fusil" + T++, await f.lier(C, "wrist_r"), _]);
      return n;
    };
    f.ARTICLES["x24a77859"] = { nom: "casque", categorie: "chapeau", attache: "tete", cache_cheveux: "tout", modele: M };
    f.ARTICLES["117-2"] = { nom: "armure", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands", "legs"], i, { sub: 1, gonfle: 0.09, coupes: { body: [(o) => o.x - 1.6, (o) => -o.x - 1.6, (o) => o.x - 3.4, (o) => -o.x - 3.4, (o) => o.x - 3.75, (o) => -o.x - 3.75, (o) => o.x - 5.2, (o) => -o.x - 5.2, (o) => o.y - 7.55, (o) => o.y - 7.93, (o) => o.y - 8.17, (o) => o.y - 8.43, (o) => o.y - 8.67, (o) => o.x - 0.1, (o) => -o.x - 0.1], legs: [(o) => o.y - 1.05, (o) => o.y - 3, (o) => o.y - 3.55, (o) => o.y - 5.6, (o) => o.y - 6.1] } }), ...await s(), ...await h()] };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#1f5fd8", z = "#174bb0", V = "#f1c9a0", I = "#f4d2a2", S = "#f4f4f2", A = "#d42a24", x = "#a81d1a", w = "#e8b923";
    const r = (i, c, l, s, h = 0.25, o = 18, u = 10) => {
      c = c.clone().normalize();
      const a = new t.Vector3(0, 1, 0), p = new t.Vector3().crossVectors(c, a).normalize(), b = new t.Vector3().crossVectors(p, c).normalize();
      return U((d, n, T) => {
        const C = d * P, _ = s * (1 - n) ** 1.1 * (1 + 0.05 * Math.sin(C * 2)), E = i.clone().addScaledVector(c, l * n).addScaledVector(b, h * l * n * n);
        T.copy(E).addScaledVector(p, Math.cos(C) * _).addScaledVector(b, Math.sin(C) * _ * 0.8);
      }, o, u, { fermeU: true });
    };
    const y = () => {
      const i = new t.Group(), c = 35, l = 41, s = 37, h = 35;
      const o = (G) => 0.5 + 0.5 * Math.sin(G / 2);
      const u = (G) => Math.max(0, 1 - ((G - h) / l) ** 2) ** 0.35;
      const a = (G, Y) => 1.1 * Math.exp(-((G / (5 + 0.22 * Math.max(0, Y - 19))) ** 4)) * X((Y - 18) / 12) * X((68 - Y) / 15);
      const p = (G, Y) => s * Math.sqrt(Math.max(0, u(Y) ** 2 - (G / c) ** 2)) + a(G, Y);
      const b = P * 14 / 88, d = L * 16 / 48;
      const n = [[b - 0.04, d], [b - 0.1, d + 0.23], [b - 0.3, d + 0.045]];
      const T = (G) => {
        const Y = (G % 1 + 1) % 1 * 6, j = Math.floor(Y / 2), D = Y % 1;
        const W = n[j], K = n[(j + 1) % 3], ee = n[(j + 2) % 3], ne = (H, te, ae) => H.map((se, he) => se + (te[he] - se) * ae);
        const ce = ne(W, K, 0.12), Q = ne(K, W, 0.12);
        return Math.floor(Y) % 2 === 0 ? ne(ce, Q, D) : Q.map((H, te) => (1 - D) ** 2 * H + 2 * (1 - D) * D * K[te] + D * D * ne(K, ee, 0.12)[te]);
      };
      const C = f.toile(1024, (G, Y) => {
        const j = (Q, H) => [Y * o(Math.asin(Z(Q / (c * u(H)), -1, 1))), Y * Math.acos(Z((H - h) / l, -1, 1)) / L];
        const D = (Q, H) => G.lineTo(...j(Q, H));
        let W;
        const K = (Q, H) => {
          G.beginPath();
          G.moveTo(...j(Q, H));
          W = [Q, H];
        };
        const ee = (Q, H, te, ae, se, he) => {
          const [le, fe] = W;
          for (let de = 1; de <= 32; de++) {
            const ie = de / 32, ue = 1 - ie;
            D(ue ** 3 * le + 3 * ue * ue * ie * Q + 3 * ue * ie * ie * te + ie ** 3 * se, ue ** 3 * fe + 3 * ue * ue * ie * H + 3 * ue * ie * ie * ae + ie ** 3 * he);
          }
          W = [se, he];
        };
        const ne = (Q) => {
          G.closePath();
          G.fillStyle = Q;
          G.fill();
        };
        const ce = (Q, H, te, ae, se, he = 0) => {
          G.beginPath();
          for (let le = 0; le <= 80; le++) {
            const fe = P * le / 80, de = te * Math.cos(fe), ie = ae * Math.sin(fe), ue = j(Q + de + he * ie, H + ie);
            if (le) G.lineTo(...ue);
            else G.moveTo(...ue);
          }
          ne(se);
        };
        G.fillStyle = R;
        G.fillRect(0, 0, Y, Y);
        K(0, 17);
        ee(-7, 19, -8, 34, -15, 38.5);
        ee(-21, 43, -26, 33, -24.2, 24);
        ee(-23.5, 17, -21, 14, -16, 13.5);
        ee(-7, 12.8, 7, 12.8, 16, 13.5);
        ee(21, 14, 23.5, 17, 24.2, 24);
        ee(26, 33, 21, 43, 15, 38.5);
        ee(8, 34, 7, 19, 0, 17);
        ne(S);
        for (const Q of [-1, 1]) {
          const H = Q * 8.2, te = 21.6, ae = Q * 0.055;
          ce(H, te, 2.85, 7, "#153d35", ae);
          const se = G.createLinearGradient(...j(H, te + 7), ...j(H, te - 7));
          se.addColorStop(0, "#246d35");
          se.addColorStop(0.6, "#43af3d");
          se.addColorStop(1, "#a4e15b");
          ce(H, te, 2.4, 6.5, se, ae);
          ce(H, te + 0.65, 1.5, 5.6, "#101e27", ae);
          ce(H - 0.7, te - 1.6, 0.7, 1.35, "#ffffff", ae);
          ce(H + 0.7, te + 4.4, 0.3, 0.55, "#d8f4cb", ae);
        }
        K(-17, 48);
        ee(-11, 37, -7, 24, -3, 20);
        ee(-1.5, 18.3, 1.5, 18.3, 3, 20);
        ee(7, 24, 11, 37, 17, 48);
        ne(R);
        K(-22, 14.3);
        ee(-21, 18, -16, 14.8, -10, 14.3);
        ee(-4, 13.8, 4, 13.8, 10, 14.3);
        ee(16, 14.8, 21, 18, 22, 14.3);
        ee(26, 8, 13, 0, 0, 0);
        ee(-13, 0, -26, 8, -22, 14.3);
        ne(I);
        K(2.5, 5.8);
        ee(6.8, 3.5, 13.5, 5.5, 16, 10.3);
        G.strokeStyle = "#252737";
        G.lineWidth = Y / 410;
        G.lineCap = "round";
        G.lineJoin = "round";
        G.stroke();
        K(14.8, 10.3);
        ee(16.4, 11.8, 17.8, 11.1, 18, 9.7);
        G.stroke();
        for (const Q of [-1, 1]) {
          G.beginPath();
          for (let H = 0; H <= 72; H++) {
            const te = T(H / 72), ae = [Y * o(Q * te[0]), Y * te[1] / L];
            if (H) G.lineTo(...ae);
            else G.moveTo(...ae);
          }
          ne(I);
        }
      });
      const _ = g("visage du h\xE9risson", "#ffffff", { map: C, rugosite: 0.7 });
      const E = [];
      for (const G of [-1, 1]) E.push([G * 1.32, 2.32, 0.42, 0.64, G, -18, -8], [G * 2.05, 1.4, 0.58, 0.52, G * 9, -7, -14], [G * 2.15, 2.05, 0.64, 0.55, G * 8, -14, -16]);
      E.push([L, 1.1, 0.7, 0.52, 0, -2, -21], [L, 1.92, 0.74, 0.58, 0, -16, -20]);
      const k = (G, Y) => Math.abs(G) >= Y ? 0 : (1 - (G / Y) ** 2) ** 3;
      const N = (G) => G >= 1 ? 0 : ((Math.sqrt(1.0144) - Math.sqrt(G * G + 0.0144)) / (Math.sqrt(1.0144) - 0.12)) ** 2;
      const F = U((G, Y, j) => {
        const D = (G - 0.5) * P, W = (1 - Y) * L, K = Math.max(0, Math.sin(W)) ** 0.7;
        const ee = c * K * Math.sin(D), ne = h + l * Math.cos(W);
        j.set(ee, ne, s * K * Math.cos(D) + a(ee, ne) * k(D, 1.2));
        for (const [ce, Q, H, te, ae, se, he] of E) {
          const le = Math.atan2(Math.sin(D - ce), Math.cos(D - ce)), fe = k(le, H) * k(W - Q, te);
          j.x += ae * fe;
          j.y += se * fe;
          j.z += he * fe;
        }
        for (const ce of [-1, 1]) {
          const Q = ce * D - b, H = W - d, te = N(Math.hypot(Q / 0.38, H / 0.4));
          j.x += ce * 6 * te;
          j.y += 16 * te;
          j.z -= 6 * te;
          j.z -= 1.1 * k(Q + 0.15, 0.18) * k(H - 0.08, 0.25);
        }
      }, 72, 44, { fermeU: true });
      const J = F.attributes.uv;
      for (let G = 0; G < J.count; G++) J.setX(G, o((J.getX(G) - 0.5) * P));
      i.add(new t.Mesh(F, _));
      const B = new t.SphereGeometry(1, 20, 12);
      B.scale(2, 2.55, 2.3);
      B.translate(0, 14.7, p(0, 14.7) + 1.2);
      i.add(new t.Mesh(B, g("truffe", "#0c1321", { rugosite: 0.18 })));
      i.traverse((G) => {
        if (G.isMesh && !G.material.map) G.geometry.deleteAttribute("uv");
      });
      return i;
    };
    const m = (i, c, l, s) => {
      if (s === "hands") return S;
      if (s === "legs") return R;
      if ((l.startsWith("arm") || l.startsWith("wrist")) && Math.abs(i.x) > 1.55) return Math.abs(i.x) > 5.05 ? S : V;
      return R;
    };
    const e = async () => {
      const i = [];
      for (const l of [-1, 1]) {
        const s = l > 0 ? "ankle_l" : "ankle_r", h = l * 0.8;
        const o = new t.SphereGeometry(1, 24, 14);
        o.scale(1.05, 0.75, 1.95);
        o.translate(h * 1.1, 0.62, 0.85);
        const u = new t.CylinderGeometry(1, 1, 0.22, 24);
        u.scale(1.08, 1.2, 1.98);
        u.translate(h * 1.1, 0.1, 0.85);
        const a = new t.CylinderGeometry(1, 1, 0.34, 24, 1, true);
        a.scale(1.08, 1.3, 1.1);
        a.translate(h * 1.1, 0.85, 0.45);
        const p = new t.BoxGeometry(0.3, 0.26, 0.1);
        p.scale(1.4, 1.4, 1);
        p.translate(h * 1.1 + l * 1.12, 0.85, 0.6);
        const b = new t.CylinderGeometry(0.55, 0.62, 0.5, 18);
        b.translate(h, 1.35, 0);
        i.push(["pied" + l, await f.lier(o, s), g("pied", A, { rugosite: 0.45 })], ["semelle" + l, await f.lier(u, s), g("semelle", S)], ["bande" + l, await f.lier(a, s), g("bande", S, { side: t.DoubleSide })], ["boucle" + l, await f.lier(p, s), g("boucle", w, { rugosite: 0.3 })], ["chaussette" + l, await f.lier(b, s), g("chaussette", S)]);
      }
      for (const l of [-1, 1]) {
        const s = new t.CylinderGeometry(0.42, 0.5, 0.45, 18);
        s.rotateZ(L / 2);
        s.translate(l * 5.15, 10.3, 0);
        i.push(["manchette" + l, await f.lier(s, l > 0 ? "wrist_l" : "wrist_r"), g("manchette", S)]);
      }
      const c = v([r(new t.Vector3(-0.45, 10, -0.6), new t.Vector3(-0.2, -0.4, -1), 1.3, 0.45, 0.1), r(new t.Vector3(0.45, 10, -0.6), new t.Vector3(0.2, -0.4, -1), 1.3, 0.45, 0.1)]);
      i.push(["dos", await f.lier(c, "chest"), g("dos", R)]);
      return i;
    };
    const M = async () => {
      const i = await f.corps(), c = i.peaux.body, l = c.geometry.attributes.position, s = c.geometry.index.array, h = new t.Ray(), o = [], u = new t.Vector3();
      for (let b = 0; b < s.length; b += 3) o.push([0, 1, 2].map((d) => new t.Vector3().fromBufferAttribute(l, s[b + d])));
      const a = (b, d) => {
        h.origin.set(b, d, 9);
        h.direction.set(0, 0, -1);
        let n = null;
        for (const [T, C, _] of o) if (h.intersectTriangle(T, C, _, false, u) && (n === null || u.z > n)) n = u.z;
        return n;
      };
      const p = U((b, d, n) => {
        const T = b * P, C = d;
        const _ = Math.sin(T) * 1 * C, E = 8.55 + Math.cos(T) * 1.3 * C;
        n.set(_, E, (a(_, E) ?? 0.9) + 0.075 + 0.03 * (1 - C));
      }, 32, 6, { fermeU: true, sens: -1 });
      p.computeVertexNormals();
      return [["ventre", await f.lier(p, "chest"), g("ventre", V, { side: t.DoubleSide })]];
    };
    f.ARTICLES["herisson-3"] = { nom: "jambes", categorie: "bas", attache: "bassin", remplace: "bas", peau: true, modele: async () => f.combinaison(["legs"], m, { sub: 1 }) };
    f.ARTICLES["x06fbb67d"] = { nom: "t\xEAte du h\xE9risson", categorie: "chapeau", attache: "tete", cache_cheveux: "tout", modele: y };
    f.ARTICLES["herisson-2"] = { nom: "corps", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands"], m, { sub: 1, gonfle: 0.03, coupes: { body: [(i) => i.x - 5.05, (i) => -i.x - 5.05, (i) => i.x - 1.55, (i) => -i.x - 1.55] } }), ...await e(), ...await M()] };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#ebe7de", z = "#7f7a72", V = "#9e2027", I = "#5e3d26", S = "#3f2b1e", A = "#b9bec4", x = "#55504b";
    const w = new t.Vector3(0, 36, -2.5), r = new t.Vector3(31.6, 31, 34.5);
    const y = (o) => {
      const u = Math.abs(Math.atan2(Math.sin(o), Math.cos(o)));
      if (u <= 0.5) return 45.5 + 5 * X(u / 0.5) - 2.5 * Math.exp(-((u / 0.12) ** 2));
      if (u <= 1.2) return 50.5 - 44 * X((u - 0.5) / 0.7);
      return 6.5 - 6 * X((u - 1.2) / 1.1);
    };
    const m = (o, u, a, p) => {
      const b = y(o), d = w.y + r.y, n = d + (b - d) * u;
      const T = (n - w.y) / r.y, C = (1 - Math.cos(o)) / 2;
      const _ = n >= w.y ? Math.sqrt(Math.max(0, 1 - T * T)) : 1 - X((w.y - n) / 34) * (0.06 + 0.2 * C * C);
      const E = 1 + X((w.y + 18 - n) / 30) * (0.018 * Math.sin(6 * o + 0.7) + 0.012 * Math.sin(11 * o + 2.1)) + 0.02 * Math.exp(-(((Math.abs(o) - L) / 0.25) ** 2)) * X((w.y - n) / 20);
      let k = Math.sin(o) * (r.x * _ * E + a), N = w.z + Math.cos(o) * (r.z * _ * E + a);
      const F = Math.exp(-((Math.atan2(Math.sin(o), Math.cos(o)) / 0.3) ** 2)) * X((n - 38) / 10) * (1 - X((n - 58) / 9));
      N += 7 * F;
      const J = n - 3 * F;
      return p.set(k, J, N);
    };
    const e = () => {
      const o = new t.Group(), u = 1.8;
      const a = U((d, n, T) => m(d * P, n, 0, T), 120, 36, { fermeU: true, sens: -1 });
      const p = U((d, n, T) => m(d * P, n, -u, T), 80, 24, { fermeU: true });
      const b = U((d, n, T) => m(d * P, 1, -u * n, T), 120, 1, { fermeU: true, sens: -1 });
      o.add(new t.Mesh(v([a, b]), g("capuche", R)), new t.Mesh(p, g("capuche-dedans", z)));
      return o;
    };
    const M = (o, u, a, p) => {
      if (p === "hands") return S;
      if (p === "legs") return o.y < 2.4 ? I : x;
      const b = Math.abs(o.x);
      if (a.startsWith("arm") || a.startsWith("wrist")) {
        if (b > 4.3) return I;
        return R;
      }
      if (o.y < 7.75 && o.y > 7.5) return I;
      if (o.y < 8.7) return V;
      return R;
    };
    const i = async () => f.combinaison(["body", "hands", "legs"], M, { sub: 1, coupes: { body: [(o) => o.y - 7.5, (o) => o.y - 7.75, (o) => o.y - 8.7, (o) => o.x - 4.3, (o) => -o.x - 4.3], legs: [(o) => o.y - 2.4] } });
    const c = async () => {
      const o = (p, b, d, n) => {
        const T = L * (0.28 + 1.72 * p) - L, C = b;
        const _ = (0.18 + 1.64 * p) * L;
        const E = 1.72 + 0.62 * C - d, k = 1.45 + 0.68 * C - d, N = 7.6 - 3.7 * b - (Math.cos(_) < 0 ? 0.6 * b * -Math.cos(_) : 0);
        return n.set(Math.sin(_) * E, N, 0.25 + Math.cos(_) * k);
      };
      const u = U((p, b, d) => o(p, b, 0, d), 90, 10, { sens: -1 }), a = U((p, b, d) => o(p, b, 0.07, d), 90, 10);
      return [["pans", await f.lier(u, "hip"), g("pans", R, { side: t.DoubleSide })], ["doublure", await f.lier(a, "hip"), g("doublure", V, { side: t.DoubleSide })]];
    };
    const l = async () => {
      const o = U((a, p, b) => {
        const d = a * P, n = p * P;
        const T = 1.76 + 0.07 * Math.cos(n), C = 1.5 + 0.07 * Math.cos(n);
        b.set(Math.sin(d) * T, 7.63 + 0.13 * Math.sin(n), 0.22 + Math.cos(d) * C);
      }, 64, 8, { fermeU: true });
      const u = new t.CylinderGeometry(0.26, 0.26, 0.08, 16);
      u.rotateX(L / 2);
      u.scale(1, 1.25, 1);
      u.translate(0, 7.63, 1.82);
      return [["ceinture", await f.lier(o, "hip"), g("ceinture", S)], ["boucle", await f.lier(u, "hip"), g("boucle", A, { rugosite: 0.4 })]];
    };
    const s = async () => {
      const o = (a, p, b, d) => {
        const n = (0.22 + 0.78 * a) * L, T = 1.2 + 0.75 * p + b;
        return d.set(0.55 + Math.sin(n) * T * 0.95, 10.4 - 4.6 * p + 0.35 * Math.sin(a * L) * p * p, -0.05 + Math.cos(n) * T * (0.95 + 0.25 * p));
      };
      const u = v([U((a, p, b) => o(a, p, 0, b), 24, 12, { sens: -1 }), U((a, p, b) => o(a, p, -0.05, b), 24, 12)]);
      return [["cape", await f.lier(u, "chest"), g("cape", V, { side: t.DoubleSide })]];
    };
    const h = async () => {
      const o = new t.BoxGeometry(0.9, 0.07, 0.16);
      o.translate(5.5, 10.02, 0);
      return [["lame", await f.lier(o, "arm_l2"), g("lame", A, { rugosite: 0.35 })]];
    };
    f.ARTICLES["x3d946d9f"] = { nom: "capuche", categorie: "chapeau", attache: "tete", cache_cheveux: "tout", modele: e };
    f.ARTICLES["firenze-2"] = { nom: "tenue", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await i(), ...await c(), ...await l(), ...await s(), ...await h()] };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#1f55d6", z = "#3db1f2", V = "#68d6f5", I = "#f2c218";
    const S = new t.Vector3(0, 35, -2.5), A = new t.Vector3(30.5, 31, 32.5);
    const x = (e) => {
      const M = Math.abs(Math.atan2(Math.sin(e), Math.cos(e)));
      if (M < 0.55) return 46 + 3.5 * X(M / 0.55) - 5.5 * Math.max(0, 1 - M / 0.2);
      if (M < 1.25) return 49.5 - 40 * X((M - 0.55) / 0.7);
      return 9.5 - 3 * X((M - 1.25) / 1.5);
    };
    const w = (e, M, i, c) => {
      const l = x(e), s = S.y + A.y, h = s + (l - s) * M, o = (h - S.y) / A.y;
      const u = h >= S.y ? Math.sqrt(Math.max(0, 1 - o * o)) : 1 - 0.07 * X((S.y - h) / 25);
      return c.set(Math.sin(e) * (A.x * u + i), h, S.z + Math.cos(e) * (A.z * u + i));
    };
    const r = () => {
      const e = new t.Group(), M = 1.6;
      e.add(new t.Mesh(v([U((l, s, h) => w(l * P, s, 0, h), 96, 32, { fermeU: true, sens: -1 }), U((l, s, h) => w(l * P, 1, -M * s, h), 96, 1, { fermeU: true, sens: -1 })]), g("casque", R, { rugosite: 0.35 })));
      e.add(new t.Mesh(U((l, s, h) => w(l * P, s, -M, h), 64, 20, { fermeU: true }), g("dedans", "#173f9e")));
      const i = f.plaque((l, s, h) => {
        const o = (l - 0.5) * 0.22, u = 0.02 + 0.36 * s, a = new t.Vector3();
        w(o, u, 1.1, a);
        h.copy(a);
      }, () => 1.6, 8, 20);
      const c = f.plaque((l, s, h) => {
        const o = (l - 0.5) * 0.42, u = 51 + 8.5 * s, a = new t.Vector3(), p = (S.y + A.y - u) / (S.y + A.y - x(o));
        w(o, Math.max(0, p), 1.2, a);
        h.copy(a);
      }, () => 1.8, 10, 6);
      e.add(new t.Mesh(v([i, c]), g("crete", V, { rugosite: 0.35 })));
      for (const l of [-1, 1]) {
        const s = new t.CylinderGeometry(9.5, 10, 4.5, 28);
        s.rotateZ(L / 2);
        s.translate(l * (A.x + 1.2), 26, S.z - 1);
        e.add(new t.Mesh(s, g("oreille", V, { rugosite: 0.35 })));
        const h = new t.TorusGeometry(9.8, 1.3, 8, 28);
        h.rotateY(L / 2);
        h.translate(l * (A.x + 3.5), 26, S.z - 1);
        e.add(new t.Mesh(h, g("oreille-bord", R)));
      }
      return e;
    };
    const y = (e, M, i, c) => {
      if (c === "hands") return R;
      if (c === "legs") return e.y < 2.6 ? R : z;
      const l = Math.abs(e.x);
      if (l > 3.9) return R;
      if (e.y > 10.55 && l < 1.05) return R;
      return z;
    };
    const m = async () => {
      const e = [], M = g("canon", R, { rugosite: 0.35 });
      const i = U((h, o, u) => {
        const a = h * P, p = -4.6 - 3.2 * o, b = 0.95 + 0.32 * Math.sin(Math.min(1, o * 1.25) * L * 0.75) - 0.4 * X((o - 0.82) / 0.18);
        u.set(p, 10.3 + Math.sin(a) * b, Math.cos(a) * b * 1.05);
      }, 28, 16, { fermeU: true });
      const c = new t.CylinderGeometry(0.55, 0.62, 0.5, 20);
      c.rotateZ(L / 2);
      c.translate(-8, 10.3, 0);
      const l = new t.CylinderGeometry(0.34, 0.34, 0.52, 16);
      l.rotateZ(L / 2);
      l.translate(-8.05, 10.3, 0);
      const s = new t.BoxGeometry(1.4, 0.18, 0.14);
      s.translate(-6.4, 10.3, 1.33);
      e.push(["canon", await f.lier(i, "wrist_r"), M], ["bout", await f.lier(c, "wrist_r"), g("bout", "#1a3c90")], ["trou", await f.lier(l, "wrist_r"), g("trou", "#0b1022")], ["voyants", await f.lier(s, "wrist_r"), g("voyants", I, { rugosite: 0.3 })]);
      return e;
    };
    f.ARTICLES["xa77d997e"] = { nom: "casque", categorie: "chapeau", attache: "tete", cache_cheveux: "tout", modele: r };
    f.ARTICLES["robot-bleu-2"] = { nom: "combinaison", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands", "legs"], y, { sub: 1, coupes: { body: [(e) => e.x - 3.9, (e) => -e.x - 3.9, (e) => e.y - 10.55, (e) => e.x - 1.05, (e) => -e.x - 1.05], legs: [(e) => e.y - 2.6] } }), ...await m()] };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#2f9a3a", z = "#23772c", V = "#efe6cf", I = "#7a4a22", S = "#553218", A = "#e2b12c", x = "#ffd2ac";
    const w = () => {
      const e = new t.Group(), M = g("bonnet", R, { rugosite: 0.85, side: t.DoubleSide });
      const i = new t.Vector3(0, 40, -2), c = new t.Vector3(31.5, 26, 33.5);
      const l = (d) => {
        const n = Math.abs(Math.atan2(Math.sin(d), Math.cos(d)));
        return 47 + 1.5 * X(n / 1) - 14 * X((n - 1.1) / 1.6);
      };
      const s = i.y + c.y;
      const h = (d, n, T, C) => {
        const _ = l(d), E = s + (_ - s) * n, k = (E - i.y) / c.y, N = E >= i.y ? Math.sqrt(Math.max(0, 1 - k * k)) : 1;
        return C.set(Math.sin(d) * (c.x * N + T), E, i.z + Math.cos(d) * (c.z * N + T));
      };
      const o = U((d, n, T) => h(d * P, n, 0, T), 80, 24, { fermeU: true, sens: -1 });
      const u = new t.Vector3(0, 52, -14), a = new t.Vector3(0, 60, -52), p = new t.Vector3(0, 12, -70);
      const b = U((d, n, T) => {
        const C = d * P, _ = 1 - n, E = new t.Vector3().addScaledVector(u, _ * _).addScaledVector(a, 2 * _ * n).addScaledVector(p, n * n);
        const k = new t.Vector3().addScaledVector(a.clone().sub(u), 2 * _).addScaledVector(p.clone().sub(a), 2 * n).normalize(), N = new t.Vector3(1, 0, 0), F = new t.Vector3().crossVectors(k, N).normalize();
        const J = 23 * (1 - n) ** 1.2 + 0.3;
        T.copy(E).addScaledVector(N, Math.cos(C) * J * 1.05).addScaledVector(F, Math.sin(C) * J * 0.9);
      }, 40, 24, { fermeU: true });
      e.add(new t.Mesh(v([o, b]), M));
      return e;
    };
    const r = () => {
      const e = new t.Group();
      for (const M of [-1, 1]) {
        const i = U((c, l, s) => {
          const h = c * P, o = 4.2 * (1 - l) ** 0.9;
          s.set(M * (26 + 13 * l), 27 + 7 * l + Math.sin(h) * o * 0.5, -2 - 2 * l + Math.cos(h) * o);
        }, 16, 8, { fermeU: true, sens: M });
        e.add(new t.Mesh(i, g("oreille", x)));
      }
      return e;
    };
    const y = (e, M, i, c) => {
      if (c === "hands") return I;
      if (c === "legs") return e.y < 2.5 ? S : V;
      const l = Math.abs(e.x);
      if (l > 4.4) return I;
      if (l > 2.6) return V;
      if (e.y < 7.95 && e.y > 7.45) return I;
      return R;
    };
    const m = async () => {
      const e = [];
      const M = U((a, p, b) => {
        const d = a * P, n = 1.75 + 0.5 * p, T = 1.45 + 0.52 * p;
        b.set(Math.sin(d) * n, 7.55 - 2.3 * p, 0.25 + Math.cos(d) * T);
      }, 48, 6, { fermeU: true, sens: -1 });
      e.push(["pans", await f.lier(M, "hip"), g("pans", R, { side: t.DoubleSide })]);
      const i = U((a, p, b) => {
        const d = a * P, n = p * P;
        b.set(Math.sin(d) * (1.8 + 0.06 * Math.cos(n)), 7.7 + 0.15 * Math.sin(n), 0.25 + Math.cos(d) * (1.5 + 0.06 * Math.cos(n)));
      }, 48, 6, { fermeU: true });
      const c = new t.BoxGeometry(0.6, 0.45, 0.12);
      c.translate(0, 7.7, 1.85);
      e.push(["ceinture", await f.lier(i, "hip"), g("ceinture", S)], ["boucle", await f.lier(c, "hip"), g("boucle", A, { rugosite: 0.3 })]);
      const l = f.toile(128, (a) => {
        a.fillStyle = "#c9ced6";
        a.fillRect(0, 0, 128, 128);
        a.fillStyle = "#2148a8";
        a.beginPath();
        a.moveTo(10, 10);
        a.lineTo(118, 10);
        a.lineTo(118, 70);
        a.quadraticCurveTo(110, 108, 64, 122);
        a.quadraticCurveTo(18, 108, 10, 70);
        a.closePath();
        a.fill();
        a.fillStyle = "#c32a2a";
        a.beginPath();
        a.moveTo(64, 58);
        a.lineTo(30, 46);
        a.lineTo(40, 64);
        a.lineTo(52, 66);
        a.lineTo(64, 100);
        a.lineTo(76, 66);
        a.lineTo(88, 64);
        a.lineTo(98, 46);
        a.closePath();
        a.fill();
        a.fillStyle = "#e9c03a";
        a.beginPath();
        a.moveTo(64, 20);
        a.lineTo(80, 44);
        a.lineTo(48, 44);
        a.closePath();
        a.fill();
      });
      const s = new t.Shape();
      s.moveTo(-1.3, 1.55);
      s.lineTo(1.3, 1.55);
      s.lineTo(1.3, 0.2);
      s.quadraticCurveTo(1.15, -1.1, 0, -1.6);
      s.quadraticCurveTo(-1.15, -1.1, -1.3, 0.2);
      s.closePath();
      const h = new t.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.05, bevelSegments: 2 });
      const o = h.attributes.uv, u = h.attributes.position;
      for (let a = 0; a < u.count; a++) o.setXY(a, (u.getX(a) + 1.3) / 2.6, (u.getY(a) + 1.6) / 3.15);
      h.rotateY(L);
      h.rotateZ(0.25);
      h.translate(0.1, 9.1, -1.25);
      e.push(["bouclier", await f.lier(h, "chest"), g("bouclier", "#ffffff", { map: l, rugosite: 0.4 })]);
      return e;
    };
    f.ARTICLES["x92ab6441"] = { nom: "bonnet", categorie: "chapeau", attache: "tete", cache_cheveux: "haut", modele: w };
    f.ARTICLES["xcd51bf7b"] = { nom: "oreilles", categorie: "visage", attache: "tete", modele: r };
    f.ARTICLES["heros-vert-3"] = { nom: "tunique", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands", "legs"], y, { sub: 1, coupes: { body: [(e) => e.x - 4.4, (e) => -e.x - 4.4, (e) => e.x - 2.6, (e) => -e.x - 2.6, (e) => e.y - 7.45, (e) => e.y - 7.95], legs: [(e) => e.y - 2.5] } }), ...await m()] };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#20242c", z = "#4a5361", V = "#39414c", I = "#1b1d21", S = "#2a2e35";
    const A = () => {
      const r = new t.Group(), y = g("bandeau", R, { rugosite: 0.95, side: t.DoubleSide });
      const m = -3, e = [35.6, 35.4, 34.6, 33.2, 31.4, 31.4, 30.2, 29.8, 30.2, 31.2, 32.3, 32.6, 32.7];
      const M = (p, b) => {
        const d = Math.abs(Math.atan2(Math.sin(p), Math.cos(p))) / L * 12, n = Math.min(11, Math.floor(d));
        return e[n] + (e[n + 1] - e[n]) * (d - n) - 0.35 - (b - 47) * 0.22;
      };
      const i = (p) => 46.5 - 7 * (1 - Math.cos(p)) / 2;
      const c = 6.2, l = U((p, b, d) => {
        const n = p * P, T = i(n) + c * b, C = 1 + 0.012 * Math.sin(n * 9 + b * 3) * Math.sin(b * L);
        const _ = M(n, T) * C + 0.5 * Math.sin(b * L);
        d.set(Math.sin(n) * _, T, m + Math.cos(n) * _);
      }, 96, 6, { fermeU: true, sens: -1 });
      const s = i(L) + c / 2, h = m - M(L, s) - 1.5;
      const o = new t.SphereGeometry(3, 14, 10);
      o.scale(1.1, 1, 0.8);
      o.translate(0, s, h);
      const u = (p) => {
        const b = new t.TorusGeometry(3.2, 1.5, 8, 16);
        b.scale(1, 0.7, 0.5);
        b.rotateZ(p * 0.25);
        b.translate(p * 4.2, s + 0.5, h - 0.2);
        return b;
      };
      const a = (p, b, d, n) => U((T, C, _) => {
        const E = 8.5 * (1 - 0.6 * C ** 1.5) + 0.6, k = (T - 0.5) * E;
        const N = p * (1 + 10 * C + 3 * Math.sin(C * 4 + n) * C), F = s - d * C * C + 2.5 * Math.sin(C * 6 + n), J = h + 1 - b * C;
        const B = 0.6 * Math.sin(C * 5 + n);
        _.set(N + k * Math.sin(B) * 0.6, F + k * Math.cos(B), J + k * Math.sin(B) * 0.4);
      }, 3, 20);
      r.add(new t.Mesh(v([l, o, a(1, 30, 36, 0), a(-1, 25, 30, 1.7)].map(f.indexee)), y));
      return r;
    };
    const x = (r, y, m, e) => {
      if (e === "hands") return I;
      if (e === "legs") {
        if (r.y < 1.7) return I;
        return z;
      }
      const M = Math.abs(r.x);
      if (M > 5) return I;
      if (r.y < 7.55 && r.y > 7.1) return S;
      if (M > 0.55 && M < 0.85 && r.y > 7.5) return S;
      if (M > 1.6) return V;
      return z;
    };
    const w = async () => {
      const r = [];
      const y = U((l, s, h) => {
        const o = l * P;
        h.set(Math.sin(o) * (0.75 + 0.1 * s), 10.5 + 0.75 * s, Math.cos(o) * (0.68 + 0.1 * s));
      }, 32, 4, { fermeU: true, sens: -1 });
      r.push(["col", await f.lier(y, "chest"), g("col", z, { side: t.DoubleSide })]);
      const m = g("sangle", S), e = g("poche", "#2b2f36");
      const M = U((l, s, h) => {
        const o = l * P;
        h.set(Math.sin(o) * 1.42, 9.35 + 0.32 * s, 0.12 + Math.cos(o) * 1.18);
      }, 40, 1, { fermeU: true, sens: -1 });
      r.push(["sangle-poitrine", await f.lier(M, "chest"), g("sangle2", S, { side: t.DoubleSide })]);
      const i = new t.BoxGeometry(0.42, 0.42, 0.12);
      i.translate(0, 9.51, 1.32);
      r.push(["boucle-poitrine", await f.lier(i, "chest"), g("boucle", "#7d838c", { rugosite: 0.4 })]);
      for (const [l, s, h] of [[-1.15, 1.25, 0.5], [-0.45, 1.5, 0.1], [0.45, 1.5, -0.1], [1.15, 1.25, -0.5], [-1.65, 0.2, 1.5], [1.65, 0.2, -1.5]]) {
        const o = new t.BoxGeometry(0.55, 0.62, 0.38);
        o.rotateY(h);
        o.translate(l, 7.1, s);
        r.push(["poche" + l + s, await f.lier(o, "hip"), e]);
      }
      const c = new t.BoxGeometry(0.6, 1.15, 0.42);
      c.translate(-1.5, 5.15, 0.35);
      r.push(["etui", await f.lier(c, "foot_r1"), g("etui", I)]);
      for (const l of [-1, 1]) {
        const s = new t.SphereGeometry(0.56, 14, 10);
        s.scale(1, 1.15, 0.62);
        s.translate(l * 0.8, 3.2, 0.58);
        r.push(["genou" + l, await f.lier(s, l > 0 ? "foot_l2" : "foot_r2"), g("genou", I)]);
        const h = new t.SphereGeometry(0.42, 12, 8);
        h.scale(1.1, 0.9, 0.8);
        h.translate(l * 3.6, 10.3, -0.38);
        r.push(["coude" + l, await f.lier(h, l > 0 ? "arm_l2" : "arm_r2"), g("coude", I)]);
      }
      return r;
    };
    f.ARTICLES["xdf786c54"] = { nom: "bandeau", categorie: "chapeau", attache: "tete", cache_cheveux: "aucun", modele: A };
    f.ARTICLES["carton-2"] = { nom: "tenue", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands", "legs"], x, { sub: 1, gonfle: 0.045, coupes: { body: [(r) => r.x - 5, (r) => -r.x - 5, (r) => r.y - 7.55, (r) => r.y - 7.1, (r) => r.x - 0.55, (r) => -r.x - 0.55, (r) => r.x - 0.85, (r) => -r.x - 0.85, (r) => r.x - 1.6, (r) => -r.x - 1.6], legs: [(r) => r.y - 1.7] } }), ...await w()] };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#f2c49e", z = "#3e9e9b", V = "#7b5a3b", I = "#4a3222", S = "#2f2118", A = "#3a2a1e", x = "#22201f", w = "#5b6066", r = "#4a2c18";
    const y = { sexe: "M" };
    const m = () => {
      const i = new t.Group(), c = g("tresse", r, { rugosite: 0.7 }), l = g("lien", "#2b1a0e");
      const s = new t.Vector3(0, 26, -33.5), h = 9;
      for (let a = 0; a < h; a++) {
        const p = a / (h - 1), b = 6.2 * (1 - 0.45 * p), d = new t.SphereGeometry(1, 14, 10);
        d.scale(b * 1.05, b * 1.25, b * 0.85);
        d.rotateZ((a % 2 ? 1 : -1) * 0.35);
        d.translate(s.x + 0.6 * a + (a % 2 ? 1.2 : -1.2), s.y - a * 6.3, s.z - 3 + a * 0.4);
        i.add(new t.Mesh(d, c));
      }
      const o = new t.CylinderGeometry(2.4, 2.4, 2.4, 12);
      o.translate(s.x + 0.6 * h, s.y - h * 6.3 + 2.5, s.z - 3 + h * 0.4 - 1);
      i.add(new t.Mesh(o, l));
      const u = new t.ConeGeometry(2.6, 7, 10);
      u.rotateX(L);
      u.translate(s.x + 0.6 * h, s.y - h * 6.3 - 2.5, s.z - 3 + h * 0.4 - 1);
      i.add(new t.Mesh(u, c));
      return i;
    };
    const e = (i, c, l, s) => {
      if (s === "hands") return A;
      if (s === "legs") {
        if (i.y < 2.6) return S;
        if (i.y > 4.2) return V;
        return R;
      }
      const h = Math.abs(i.x);
      if (l.startsWith("arm") || l.startsWith("wrist") || h > 1.75 || i.y > 10.6 && h > 1) return h > 5.3 ? A : R;
      if (i.y < 7) return V;
      if (i.y > 10.45 && h < 1) return R;
      return z;
    };
    const M = async () => {
      const i = [], c = async (l, s, h, o) => i.push([l, await f.lier(s, h, y), o]);
      await c("ceinture", U((l, s, h) => {
        const o = l * P;
        h.set(Math.sin(o) * 1.8, 7 + 0.3 * s, 0.2 + Math.cos(o) * 1.55);
      }, 40, 1, { fermeU: true, sens: -1 }), "hip", g("ceinture", S, { side: t.DoubleSide }));
      for (const l of [-1, 1]) {
        const s = l > 0 ? "foot_l1" : "foot_r1";
        await c("sangle" + l, U((u, a, p) => {
          const b = u * P;
          p.set(l * 0.85 + Math.sin(b) * 0.86, 4.5 + 0.22 * a, 0.12 + Math.cos(b) * 0.82);
        }, 24, 1, { fermeU: true, sens: -1 }), s, g("sangle", S, { side: t.DoubleSide }));
        const h = new t.BoxGeometry(0.5, 1.25, 0.8);
        h.translate(l * 1.75, 4.8, 0.2);
        await c("etui" + l, h, s, g("etui", I));
        const o = new t.BoxGeometry(0.38, 0.75, 0.42);
        o.rotateX(-0.3);
        o.translate(l * 1.8, 5.75, -0.1);
        await c("crosse" + l, o, s, g("pistolet", x));
      }
      {
        const l = new t.SphereGeometry(1, 14, 10);
        l.scale(0.62, 0.75, 0.8);
        l.translate(0, 5.25, 0.15);
        await c("fond", l, "hip", g("fond", V));
      }
      for (const l of [-1, 1]) {
        const s = new t.CylinderGeometry(0.62, 0.66, 1.6, 16);
        s.translate(l * 0.8, 1.85, 0.05);
        await c("tige" + l, s, l > 0 ? "foot_l2" : "foot_r2", g("botte", S));
      }
      return i;
    };
    f.ARTICLES["xd0c05b05"] = { nom: "tresse", categorie: "accessoire", attache: "tete", modele: m };
    f.ARTICLES["pilleuse-2"] = { nom: "tenue", categorie: "haut", attache: "torse", remplace: "haut", peau: true, sexe: "M", modele: async () => [...await f.combinaison(["body", "hands"], e, { sexe: "M", sub: 1, gonfle: 0.02, coupes: { body: [(i) => i.y - 7, (i) => i.y - 10.45, (i) => i.x - 1.75, (i) => -i.x - 1.75, (i) => i.y - 10.6, (i) => i.x - 5.3, (i) => -i.x - 5.3, (i) => i.x - 1, (i) => -i.x - 1] } }), ...await M()] };
    f.ARTICLES["pilleuse-3"] = { nom: "jambes", categorie: "bas", attache: "bassin", remplace: "bas", peau: true, sexe: "M", modele: async () => f.combinaison(["legs"], e, { sexe: "M", sub: 1, gonfle: 0.02, coupes: { legs: [(i) => i.y - 2.6, (i) => i.y - 4.2] }, gonfle: 0.05 }) };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#c6916b", z = "#2fb1b8", V = "#3f3a9a", I = "#5a5a5a", S = "#3b2614";
    const A = (y, m = 16) => {
      const e = f.toile(m, (M) => {
        for (let i = 0; i < m; i++) for (let c = 0; c < m; c++) {
          M.fillStyle = y[(i * 7 + c * 13 + i * c % 5) % y.length];
          M.fillRect(i, c, 1, 1);
        }
      });
      e.magFilter = t.NearestFilter;
      e.minFilter = t.NearestFilter;
      e.generateMipmaps = false;
      return e;
    };
    const x = (y, m, e, M) => {
      if (M === "hands") return R;
      if (M === "legs") return y.y < 0.9 ? I : V;
      const i = Math.abs(y.x);
      if (i > 2.6) return R;
      if (y.y < 7.1) return V;
      return z;
    };
    const w = async () => {
      const y = [], m = g("bois", "#7a5530"), e = g("bois2", "#5a3d22"), M = g("diamant", "#4fe3df", { rugosite: 0.35 }), i = g("diamant2", "#2fb4ae", { rugosite: 0.35 }), c = g("contour", "#163c3a");
      const l = new t.Vector3(-6.2, 10.3, 0), s = 0.42;
      const h = (d, n, T) => {
        const C = new t.BoxGeometry(s, s, s * 1.2);
        C.translate(d * s, n * s, 0);
        return [C, T];
      };
      const o = [];
      for (let d = 0; d < 9; d++) o.push(h(d - 4, d - 4, d % 2 ? m : e));
      const u = [[1, 5], [2, 5], [3, 5], [4, 4], [5, 3], [5, 2], [5, 1], [0, 5], [-1, 5], [5, 0], [5, -1], [4, 5], [5, 4]];
      u.forEach(([d, n], T) => o.push(h(d, n, T % 3 ? M : i)));
      for (const [d, n] of [[0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [-2, 5], [5, -2]]) o.push(h(d, n, c));
      const a = v(o.map(([d]) => f.indexee(d)));
      const p = /* @__PURE__ */ new Map();
      for (const [d, n] of o) {
        if (!p.has(n)) p.set(n, []);
        p.get(n).push(f.indexee(d));
      }
      let b = 0;
      for (const [d, n] of p) {
        const T = v(n);
        T.translate(s * 3, s * 3, 0);
        T.rotateZ(-L / 4);
        T.rotateX(-0.35);
        T.translate(l.x - 0.4, l.y, l.z + 0.75);
        y.push(["pioche" + b++, await f.lier(T, "wrist_r"), d]);
      }
      return y;
    };
    const r = () => {
      const y = new t.Group();
      const m = { c: "#3b2614", c2: "#2f1d0f", p: "#c6916b", p2: "#b07a56", b: "#ffffff", y: "#4b3d9e", n: "#8a5a3c", m: "#6b3f2a", r: "#4a2a1b" };
      const e = (b) => {
        const d = f.toile(8, (n) => {
          b.forEach((T, C) => [...T].forEach((_, E) => {
            n.fillStyle = m[_];
            n.fillRect(E, C, 1, 1);
          }));
        });
        d.magFilter = d.minFilter = t.NearestFilter;
        d.generateMipmaps = false;
        return d;
      };
      const M = e(["cccccccc", "cccccccc", "cppppppc", "pppppppp", "pbypypbp", "ppppnppp", "ppmrrmpp", "pprrrrpp"].map((b) => b.replace(/y/g, "y")));
      const i = (b) => b.map((d) => d.replace("pbypypbp", "pbyppybp"));
      const c = e(i(["cccccccc", "cccccccc", "cppppppc", "pppppppp", "pbypypbp", "pppnnppp", "ppmmmmpp", "ppmppmpp"]));
      const l = e(["cccccccc", "cccccccc", "ccccccpp", "ccccpppp", "ccccpppp", "cccppppp", "cccppppp", "cccppppp"]);
      const s = e(["cccccccc", "cccccccc", "ppcccccc", "ppppcccc", "ppppcccc", "pppppccc", "pppppccc", "pppppccc"]);
      const h = e(["cccccccc", "cccccccc", "cccccccc", "cccccccc", "cccccccc", "cccccccc", "cccccccc", "cccccccc"]);
      const o = e(["cccccccc", "cccccccc", "cccccccc", "cccccccc", "cccccccc", "cccccccc", "cccccccc", "cccccccc"]);
      const u = e(["pppppppp", "pppppppp", "pppppppp", "pppppppp", "pppppppp", "pppppppp", "pppppppp", "pppppppp"]);
      const a = (b) => g("cube", "#ffffff", { map: b, rugosite: 0.9 });
      const p = new t.BoxGeometry(62, 62, 62);
      p.translate(0, 31, -2);
      y.add(new t.Mesh(p, [a(s), a(l), a(o), a(u), a(c), a(h)]));
      return y;
    };
    f.ARTICLES["x219cd39d"] = { nom: "tete", categorie: "chapeau", attache: "tete", cache_cheveux: "tout", modele: r };
    f.ARTICLES["mineur-2"] = { nom: "tenue", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands"], x, { sub: 1, gonfle: 0.02, coupes: { body: [(y) => y.x - 2.6, (y) => -y.x - 2.6, (y) => y.y - 7.1] } })] };
    f.ARTICLES["mineur-3"] = { nom: "jambes", categorie: "bas", attache: "bassin", remplace: "bas", peau: true, modele: async () => f.combinaison(["legs"], x, { sub: 1, gonfle: 0.02, coupes: { legs: [(y) => y.y - 0.9] } }) };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#3c3f73", z = "#2c2f4f", V = "#f3cfa8", I = "#5a3a22", S = "#242424", A = "#b9bec6", x = "#2b2b33";
    const w = (e, M, i, c) => {
      if (c === "hands") return x;
      if (c === "legs") return e.y < 1.9 ? I : z;
      const l = Math.abs(e.x);
      if (l > 4.9) return x;
      if (l > 1.9) return V;
      if (e.y < 7.35) return z;
      return R;
    };
    const r = (e, M, i, c, l, s, h = [0, 0, 0]) => {
      const o = new t.BoxGeometry(e, M, i);
      o.rotateX(h[0]);
      o.rotateY(h[1]);
      o.rotateZ(h[2]);
      o.translate(c, l, s);
      return o;
    };
    const y = async () => {
      const e = [], M = async (c, l, s, h) => e.push([c, await f.lier(l, s), h]);
      for (const c of [-1, 1]) await M("baudrier" + c, U((l, s, h) => {
        const o = (l - 0.5) * 2.4, u = 7.9 + c * Math.sin(o) * 0.35;
        h.set(Math.sin(o) * 1.62, u + 0.42 * s, 0.18 + Math.cos(o) * 1.42);
      }, 24, 1, { sens: -1 }), "chest", g("baudrier", I, { side: t.DoubleSide }));
      await M("ceinture", U((c, l, s) => {
        const h = c * P;
        s.set(Math.sin(h) * 1.82, 7.25 + 0.3 * l, 0.2 + Math.cos(h) * 1.6);
      }, 40, 1, { fermeU: true, sens: -1 }), "hip", g("ceinture", I, { side: t.DoubleSide }));
      await M("sangle", U((c, l, s) => {
        const h = c * P;
        s.set(0.6 + Math.sin(h) * 1.25, 9.6 + Math.cos(h) * 1.25 * 0.2 + 0.3 * l + (Math.sin(h) > 0 ? 0.9 * Math.sin(h) : 0), Math.cos(h) * 1.15);
      }, 32, 1, { fermeU: true, sens: -1 }), "chest", g("sangle", I, { side: t.DoubleSide }));
      const i = new t.SphereGeometry(1, 20, 12, 0, P, 0, L * 0.5);
      i.scale(1.15, 0.75, 1.05);
      i.rotateZ(-0.55);
      i.translate(1.55, 10.5, 0);
      await M("epauliere", i, "chest", g("epauliere", A, { rugosite: 0.3 }));
      await M("brassard", r(1.3, 0.75, 0.8, 4.2, 10.3, 0), "arm_l2", g("brassard", "#6e7380", { rugosite: 0.4 }));
      for (const c of [-1, 1]) await M("botte" + c, r(1.05, 1.4, 1.2, c * 0.8, 1.25, 0.1), c > 0 ? "foot_l2" : "foot_r2", g("botte", I));
      return e;
    };
    const m = () => {
      const e = new t.Group(), M = g("pointes", "#e7bf5c", { rugosite: 0.6 }), i = [];
      const c = (l, s, h, o) => {
        s = s.clone().normalize();
        const u = new t.Vector3().crossVectors(s, new t.Vector3(0, 0, 1));
        if (u.lengthSq() < 1e-4) u.set(1, 0, 0);
        u.normalize();
        const a = new t.Vector3().crossVectors(u, s).normalize();
        i.push(U((p, b, d) => {
          const n = p * P, T = o * (1 - b) ** 0.8;
          d.copy(l).addScaledVector(s, h * b).addScaledVector(u, Math.cos(n) * T).addScaledVector(a, Math.sin(n) * T * 0.42);
        }, 10, 4, { fermeU: true }));
      };
      for (const [l, s, h, o, u, a, p, b] of [[0, 56, 4, 0, 1, 0.4, 30, 15], [-15, 54, 0, -0.6, 1, 0.2, 28, 14], [15, 54, 0, 0.6, 1, 0.2, 28, 14], [-8, 56, -12, -0.35, 0.9, -0.8, 30, 15], [8, 56, -12, 0.35, 0.9, -0.8, 30, 15], [0, 50, -22, 0, 0.6, -1, 28, 14], [-22, 48, -10, -1, 0.7, -0.4, 24, 12], [22, 48, -10, 1, 0.7, -0.4, 24, 12]]) c(new t.Vector3(l * 0.7, s - 12, h * 0.7), new t.Vector3(o, u, a), p + 12, b * 1.15);
      e.add(new t.Mesh(v(i), M));
      return e;
    };
    f.ARTICLES["xe33a4103"] = { nom: "pointes", categorie: "accessoire", attache: "tete", modele: m };
    f.ARTICLES["ex-soldat-2"] = { nom: "tenue", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands"], w, { sub: 1, gonfle: 0.02, coupes: { body: [(e) => e.x - 4.9, (e) => -e.x - 4.9, (e) => e.x - 1.9, (e) => -e.x - 1.9, (e) => e.y - 7.35] } }), ...await y()] };
    f.ARTICLES["ex-soldat-3"] = { nom: "jambes", categorie: "bas", attache: "bassin", remplace: "bas", peau: true, modele: async () => f.combinaison(["legs"], w, { sub: 1, gonfle: 0.05, coupes: { legs: [(e) => e.y - 1.9] } }) };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#b8341c", z = "#e59a1d", V = "#c97c12", I = "#5fe04a", S = "#1c6a2a", A = "#5a5450", x = "#2a2420";
    const w = new t.Vector3(0, 30, -1), r = new t.Vector3(34, 37.5, 36.5);
    const y = (c, l, s, h) => {
      const o = l * L * 0.93, u = Math.sin(o), a = Math.cos(o), p = r.x * u * Math.sin(c), b = w.y + r.y * a, d = r.z * u * Math.cos(c);
      const n = new t.Vector3(p / r.x ** 2, (b - w.y) / r.y ** 2, d / r.z ** 2).normalize();
      return h.set(p, b, w.z + d).addScaledVector(n, s);
    };
    const m = () => {
      const c = new t.Group();
      c.add(new t.Mesh(U((o, u, a) => y(o * P, u, 0, a), 72, 36, { fermeU: true, sens: -1 }), g("coque", R, { rugosite: 0.35 })));
      const l = U((o, u, a) => {
        const p = (o - 0.5) * 2, b = p * 1.05, d = 21 + 22 * u - 7 * (1 - Math.min(1, Math.abs(p) * 2.2)) * (1 - u) * 0, n = 24 - 9 * Math.max(0, 1 - Math.abs(p) * 1.8), T = n + (43 - n) * u;
        const C = Math.acos(Z((T - w.y) / r.y, -1, 1)) / (L * 0.93);
        y(b, C, 1 + 1.2 * Math.sin(u * L), a);
      }, 36, 10);
      const s = f.toile(64, (o) => {
        const u = o.createLinearGradient(0, 0, 0, 64);
        u.addColorStop(0, "#1f7a2a");
        u.addColorStop(0.5, "#5fe04a");
        u.addColorStop(1, "#c9ff8a");
        o.fillStyle = u;
        o.fillRect(0, 0, 64, 64);
        o.globalAlpha = 0.5;
        o.fillStyle = "#fff";
        o.fillRect(10, 0, 6, 64);
        o.globalAlpha = 1;
      });
      c.add(new t.Mesh(l, g("visiere", "#ffffff", { map: s, rugosite: 0.15 })));
      const h = U((o, u, a) => {
        const p = (o - 0.5) * 2, b = p * 1.12, d = 22.5 - 9 * Math.max(0, 1 - Math.abs(p) * 1.8), n = d + (45 - d) * u;
        const T = Math.acos(Z((n - w.y) / r.y, -1, 1)) / (L * 0.93);
        y(b, T, 0.5, a);
      }, 36, 8);
      c.add(new t.Mesh(h, g("cadre", x)));
      for (const o of [-1, 1]) {
        const u = new t.SphereGeometry(1, 16, 10);
        u.scale(7, 10, 6);
        const a = y(o * 1.25, 0.62, 1.5, new t.Vector3());
        u.translate(a.x, a.y, a.z);
        c.add(new t.Mesh(u, g("joue", z, { rugosite: 0.3 })));
      }
      return c;
    };
    const e = (c, l, s, h) => {
      if (h === "hands") return V;
      if (h === "legs") {
        if (c.y < 1.2) return R;
        if (c.y > 3 && c.y < 3.5) return R;
        return z;
      }
      const o = Math.abs(c.x);
      if (o > 2.4) return z;
      if (o > 1.6) return R;
      if (c.y < 7.5) return A;
      if (c.y < 8.6) return V;
      return R;
    };
    const M = (c, l, s, h) => {
      c.translate(l, s, h);
      return c;
    };
    const i = async () => {
      const c = [], l = async (a, p, b, d) => c.push([a, await f.lier(p, b), d]);
      for (const a of [-1, 1]) {
        const p = new t.SphereGeometry(1, 24, 16);
        p.scale(1.75, 1.45, 1.6);
        p.translate(a * 2.5, 10.5, 0);
        await l("epaule" + a, p, a > 0 ? "arm_l1" : "arm_r1", g("epaule", z, { rugosite: 0.3 }));
      }
      const s = new t.SphereGeometry(1, 20, 12);
      s.scale(1.8, 1.25, 1.2);
      s.translate(0, 9.6, 0.35);
      await l("plastron", s, "chest", g("plastron", R, { rugosite: 0.35 }));
      const h = new t.CylinderGeometry(0.85, 1.05, 0.6, 16);
      h.translate(0, 10.8, 0);
      await l("col", h, "chest", g("col", V));
      const o = U((a, p, b) => {
        const d = a * P, n = 0.78 + 0.12 * Math.sin(p * L);
        b.set(-4.4 - 3.3 * p, 10.3 + Math.sin(d) * n, Math.cos(d) * n);
      }, 24, 8, { fermeU: true });
      await l("canon", o, "wrist_r", g("canon", "#2f7d39", { rugosite: 0.35 }));
      for (const a of [-5.4, -6.4]) {
        const p = new t.TorusGeometry(0.92, 0.12, 8, 20);
        p.rotateY(L / 2);
        p.translate(a, 10.3, 0);
        await l("bague" + a, p, "wrist_r", g("bague", "#c9c64a"));
      }
      const u = new t.CylinderGeometry(0.55, 0.55, 0.1, 16);
      u.rotateZ(L / 2);
      u.translate(-7.72, 10.3, 0);
      await l("bout", u, "wrist_r", g("bout", x));
      for (const a of [-1, 1]) {
        const p = new t.SphereGeometry(0.62, 14, 10);
        p.translate(a * 0.82, 3.25, 0.45);
        await l("genou" + a, p, a > 0 ? "foot_l2" : "foot_r2", g("genou", R));
        const b = new t.CylinderGeometry(0.72, 0.8, 1.3, 16);
        b.translate(a * 0.8, 0.75, 0.1);
        await l("botte" + a, b, a > 0 ? "ankle_l" : "ankle_r", g("botte", R));
      }
      return c;
    };
    f.ARTICLES["x963179ef"] = { nom: "casque", categorie: "chapeau", attache: "tete", cache_cheveux: "tout", modele: m };
    f.ARTICLES["chasseuse-2"] = { nom: "armure", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands"], e, { sub: 1, gonfle: 0.04, coupes: { body: [(c) => c.x - 2.4, (c) => -c.x - 2.4, (c) => c.x - 1.6, (c) => -c.x - 1.6, (c) => c.y - 7.5, (c) => c.y - 8.6] } }), ...await i()] };
    f.ARTICLES["chasseuse-3"] = { nom: "jambes", categorie: "bas", attache: "bassin", remplace: "bas", peau: true, modele: async () => f.combinaison(["legs"], e, { sub: 1, gonfle: 0.06, coupes: { legs: [(c) => c.y - 1.2, (c) => c.y - 3, (c) => c.y - 3.5] } }) };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#f1efe8", z = "#d9d5ca", V = "#e2a878", I = "#1e1d1f", S = "#c8221c";
    const A = (r, y, m, e) => {
      if (e === "hands") return S;
      if (e === "legs") return r.y < 0.95 ? V : R;
      const M = Math.abs(r.x);
      if (M > 5.2) return S;
      if (M > 2.15) return V;
      if (y.z > 0.3 && r.y > 8.2 && M < (r.y - 8.2) * 0.55) return V;
      return R;
    };
    const x = async () => {
      const r = [], y = async (e, M, i, c) => r.push([e, await f.lier(M, i), c]);
      await y("ceinture", U((e, M, i) => {
        const c = e * P;
        i.set(Math.sin(c) * 1.85, 7.2 + 0.35 * M, 0.2 + Math.cos(c) * 1.62);
      }, 40, 1, { fermeU: true, sens: -1 }), "hip", g("ceinture", I, { side: t.DoubleSide }));
      const m = new t.SphereGeometry(0.28, 10, 8);
      m.scale(1.3, 1, 0.8);
      m.translate(0.35, 7.35, 1.85);
      await y("noeud", m, "hip", g("noeud", I));
      for (const [e, M] of [[0.25, 0.25], [0.5, -0.15]]) {
        const i = new t.BoxGeometry(0.25, 1.1, 0.06);
        i.translate(0, -0.55, 0);
        i.rotateZ(M);
        i.translate(e, 7.3, 1.9);
        await y("pan" + e, i, "hip", g("pan", I));
      }
      return r;
    };
    const w = () => {
      const r = new t.Group(), y = g("bandeau", S, { rugosite: 0.9, side: t.DoubleSide }), m = -3;
      const e = [35.6, 35.4, 34.6, 33.2, 31.4, 31.4, 30.2, 29.8, 30.2, 31.2, 32.3, 32.6, 32.7];
      const M = (p, b) => {
        const d = Math.abs(Math.atan2(Math.sin(p), Math.cos(p))) / L * 12, n = Math.min(11, Math.floor(d));
        return e[n] + (e[n + 1] - e[n]) * (d - n) + 0.3 - (b - 47) * 0.22;
      };
      const i = (p) => 36.5 - 2 * (1 - Math.cos(p)) / 2, c = 7.5, l = (p) => Math.cos(p) < 0 ? 3.5 * Math.min(1, -Math.cos(p) * 2) : 0;
      const s = U((p, b, d) => {
        const n = p * P, T = i(n) + c * b, C = M(n, T) + l(n) + 0.4 * Math.sin(b * L);
        d.set(Math.sin(n) * C, T, m + Math.cos(n) * C);
      }, 96, 5, { fermeU: true, sens: -1 });
      const h = i(L) + c / 2, o = m - M(L, h) - 3.5 - 1.2;
      const u = (p, b, d) => U((n, T, C) => {
        const _ = (n - 0.5) * (5 * (1 - 0.4 * T) + 0.5);
        C.set(p * (2 + 9 * T) + 2 * Math.sin(T * 5 + d), h - 2 - 20 * T * T + _ + 2 * Math.sin(T * 6 + d), o - b * T);
      }, 3, 16);
      const a = new t.SphereGeometry(2.6, 12, 8);
      a.scale(1.2, 1, 0.8);
      a.translate(0, h, o);
      r.add(new t.Mesh(v([s, a, u(1, 34, 0), u(-1, 28, 1.6)].map(f.indexee)), y));
      return r;
    };
    f.ARTICLES["x25940e6f"] = { nom: "bandeau", categorie: "chapeau", attache: "tete", cache_cheveux: "aucun", modele: w };
    f.ARTICLES["errant-2"] = { nom: "tenue", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands"], A, { sub: 2, gonfle: 0.03, coupes: { body: [(r) => r.x - 5.2, (r) => -r.x - 5.2, (r) => r.x - 2.15, (r) => -r.x - 2.15, (r) => r.x - (r.y - 8.2) * 0.55, (r) => -r.x - (r.y - 8.2) * 0.55] } }), ...await x()] };
    f.ARTICLES["errant-3"] = { nom: "jambes", categorie: "bas", attache: "bassin", remplace: "bas", peau: true, modele: async () => f.combinaison(["legs"], A, { sub: 1, gonfle: 0.12, coupes: { legs: [(r) => r.y - 0.95] } }) };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#f6f6f2", z = "#2f63d6", V = "#f04a8e", I = "#f6c32a";
    const S = new t.Vector3(0, 28, -1), A = new t.Vector3(33.5, 37, 35);
    const x = (m) => m.z > 5 && (m.x / 23.5) ** 2 + ((m.y - 24) / 19) ** 2 < 1;
    const w = () => {
      const m = new t.Group();
      let e = new t.SphereGeometry(1, 56, 36);
      e.scale(A.x, A.y, A.z);
      e.translate(S.x, S.y, S.z);
      e.deleteAttribute("uv");
      e = f.couper(e.toNonIndexed(), [(n) => n.z > 0 ? (n.x / 23.5) ** 2 + ((n.y - 24) / 19) ** 2 - 1 : 1]);
      const M = e.attributes.position, i = [], c = new t.Vector3();
      for (let n = 0; n < M.count / 3; n++) {
        c.set(0, 0, 0);
        for (let T = 0; T < 3; T++) c.add(new t.Vector3().fromBufferAttribute(M, n * 3 + T));
        c.multiplyScalar(1 / 3);
        if (!x(c) && c.y > -9) i.push(n);
      }
      const l = f.indexer(f.extraire(e, i));
      m.add(new t.Mesh(l, g("casque", R, { rugosite: 0.35, side: t.DoubleSide })));
      const s = U((n, T, C) => {
        const _ = n * P, E = Math.sin(_) * 23.5, k = 24 + Math.cos(_) * 19, N = Math.sqrt(Math.max(0, 1 - (E / A.x) ** 2 - ((k - S.y) / A.y) ** 2)) * A.z + S.z;
        C.set(E * (1 - 0.03 * T), k - (k - 24) * 0.03 * T, N - 2.5 + 2.2 * T);
      }, 64, 2, { fermeU: true });
      m.add(new t.Mesh(s, g("bord", "#dcdcd8", { side: t.DoubleSide })));
      const h = f.toile(256, (n) => {
        n.fillStyle = "#f7b98c";
        n.fillRect(0, 0, 256, 256);
        const T = n.createRadialGradient(128, 150, 20, 128, 140, 170);
        T.addColorStop(0, "rgba(255,255,255,.18)");
        T.addColorStop(1, "rgba(120,40,20,.25)");
        n.fillStyle = T;
        n.fillRect(0, 0, 256, 256);
        n.fillStyle = "#151515";
        for (const C of [88, 168]) {
          n.beginPath();
          n.ellipse(C, 112, 21, 46, 0, 0, P);
          n.fill();
        }
        n.fillStyle = "rgba(255,255,255,.85)";
        for (const C of [80, 160]) {
          n.beginPath();
          n.ellipse(C, 92, 6, 10, 0, 0, P);
          n.fill();
        }
      });
      const o = U((n, T, C) => {
        const _ = n * P, E = T, k = Math.sin(_) * 23.8 * E, N = 24 + Math.cos(_) * 19.3 * E, F = Math.sqrt(Math.max(0, 1 - (k / (A.x - 1.2)) ** 2 - ((N - S.y) / (A.y - 1.2)) ** 2)) * (A.z - 1.2) + S.z;
        C.set(k, N, F);
      }, 48, 12, { fermeU: true });
      const u = o.attributes.uv, a = o.attributes.position;
      for (let n = 0; n < u.count; n++) u.setXY(n, 0.5 + a.getX(n) / 48, 0.5 + (a.getY(n) - 24) / 48);
      m.add(new t.Mesh(o, g("visage", "#ffffff", { map: h, rugosite: 0.6 })));
      const p = new t.TorusGeometry(15, 4, 10, 32);
      p.rotateX(L / 2);
      p.translate(0, -7, S.z);
      m.add(new t.Mesh(p, g("col", R, { rugosite: 0.35 })));
      const b = new t.CylinderGeometry(1.4, 1.4, 12, 10);
      b.translate(0, S.y + A.y + 5, S.z);
      m.add(new t.Mesh(b, g("tige", "#c9c9c4")));
      const d = new t.SphereGeometry(7, 20, 14);
      d.translate(0, S.y + A.y + 14, S.z);
      m.add(new t.Mesh(d, g("pompon", V, { rugosite: 0.5 })));
      return m;
    };
    const r = (m, e, M, i) => {
      if (i === "hands") return V;
      if (i === "legs") return m.y < 1.25 ? V : R;
      const c = Math.abs(m.x);
      if (c > 4.9) return V;
      if (c > 1.65) return R;
      if (m.y < 7.6) return I;
      if (m.y < 7) return R;
      return z;
    };
    const y = async () => {
      const m = [], e = async (i, c, l, s) => m.push([i, await f.lier(c, l), s]);
      const M = new t.BoxGeometry(0.8, 0.55, 0.2);
      M.translate(0, 7.35, 1.72);
      await e("boucle", M, "hip", g("boucle", "#f3e27a"));
      for (const i of [-1, 1]) {
        const c = new t.SphereGeometry(1, 16, 10);
        c.scale(0.78, 0.58, 1.15);
        c.translate(i * 0.85, 0.5, 0.4);
        await e("botte" + i, c, i > 0 ? "ankle_l" : "ankle_r", g("botte", V, { rugosite: 0.5 }));
        const l = new t.SphereGeometry(1, 14, 10);
        l.scale(0.6, 0.6, 0.6);
        l.translate(i * 5.9, 10.3, 0);
        await e("gant" + i, l, i > 0 ? "wrist_l" : "wrist_r", g("gant", V, { rugosite: 0.5 }));
      }
      return m;
    };
    f.ARTICLES["x7f39ac3b"] = { nom: "casque", categorie: "chapeau", attache: "tete", cache_cheveux: "tout", modele: w };
    f.ARTICLES["bombeur-2"] = { nom: "tenue", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await f.combinaison(["body", "hands"], r, { sub: 1, gonfle: 0.03, coupes: { body: [(m) => m.x - 4.9, (m) => -m.x - 4.9, (m) => m.x - 1.65, (m) => -m.x - 1.65, (m) => m.y - 7.6, (m) => m.y - 7] } }), ...await y()] };
    f.ARTICLES["bombeur-3"] = { nom: "jambes", categorie: "bas", attache: "bassin", remplace: "bas", peau: true, modele: async () => f.combinaison(["legs"], r, { sub: 1, gonfle: 0.03, coupes: { legs: [(m) => m.y - 1.25] } }) };
  })();
  (() => {
    const { T: t, PI: L, TAU: P, borne: Z, lisse: X, mat: g, surface: U, fusion: v } = f;
    const R = "#aab2bb", z = "#7d858e", V = "#16181b", I = "#efece4", S = "#b3141c", A = "#8c939b", x = "#6f767e", w = "#4b3322", r = "#35241a";
    const y = (a) => {
      a = a.index ? a.toNonIndexed() : a;
      a.computeVertexNormals();
      return a;
    };
    const m = [[76, 18, 19, -21], [75, 27, 28, -30], [72, 31.5, 32.5, -34], [64, 33.5, 34.5, -36], [46, 34, 35.5, -36.5], [28, 34, 35.5, -36], [12, 33, 35, -35], [0, 32, 34, -34], [-4, 31.5, 33.5, -33.5]];
    const e = 2.6, M = (a) => {
      const p = Math.cos(a), b = Math.sin(a);
      return 1 / Math.pow(Math.abs(p) ** e + Math.abs(b) ** e, 1 / e);
    };
    const i = (a) => {
      for (let p = 0; p < m.length - 1; p++) {
        const [b] = m[p], [d] = m[p + 1];
        if (a <= b && a >= d) {
          const n = (b - a) / (b - d);
          return m[p].map((T, C) => T + (m[p + 1][C] - T) * n);
        }
      }
      return a > m[0][0] ? m[0] : m[m.length - 1];
    };
    const c = (a, p, b = 0, d = new t.Vector3()) => {
      const [, n, T, C] = i(p), _ = M(a), E = Math.cos(a) >= 0 ? T : -C;
      const k = Math.sin(a) * n * _, N = Math.cos(a) * E * _;
      const F = new t.Vector3(k / (n * n), 0, N / (E * E)).normalize();
      return d.set(k, p, N).addScaledVector(F, b);
    };
    const l = () => {
      const a = new t.Group(), p = g("heaume", R, { rugosite: 0.32 }), b = g("fente", V, { rugosite: 0.9 }), d = g("renfort", z, { rugosite: 0.35 });
      const n = [76, 75, 74, 72, 68, 64, 56, 46, 36, 28, 20, 12, 6, 0, -4];
      a.add(new t.Mesh(U((E, k, N) => c(E * P, n[Math.round(k * (n.length - 1))], 0, N), 40, n.length - 1, { fermeU: true, sens: -1 }), p));
      a.add(new t.Mesh(U((E, k, N) => {
        const F = c(E * P, 76, 0, N);
        return N.set(F.x * (1 - k), 76 + 2.2 * Math.sin((1 - k) * L / 2) * k, F.z * (1 - k));
      }, 40, 4, { fermeU: true, sens: 1 }), p));
      a.add(new t.Mesh(U((E, k, N) => {
        const F = E * P;
        N.set(Math.sin(F) * (31.5 - 9 * k), -4 - 1 * k, Math.cos(F) * (33 - 9 * k) - 1);
      }, 32, 2, { fermeU: true }), d));
      const T = (E, k, N, F, J, B, G) => {
        const Y = U((j, D, W) => c(E + (k - E) * j, N + (F - N) * D, J, W), 16, 2);
        a.add(new t.Mesh(Y, B));
        Y.name = G;
      };
      T(-1.05, -0.13, 41, 45.5, 0.5, b);
      T(0.13, 1.05, 41, 45.5, 0.5, b);
      T(-0.13, 0.13, 6, 58, 1.6, d);
      T(-1.1, 1.1, 46.5, 49.5, 1.2, d);
      const C = [];
      for (let E = 0; E < 3; E++) for (let k = 0; k < 4; k++) {
        const N = new t.CylinderGeometry(1, 1, 3, 8);
        N.rotateX(L / 2);
        const F = -0.35 - k * 0.17, J = c(F, 30 - E * 6, 0.3);
        N.rotateY(F);
        N.translate(J.x, J.y, J.z);
        C.push(f.indexee(N));
      }
      a.add(new t.Mesh(v(C), b));
      const _ = [];
      for (let E = 0; E < 18; E++) {
        const k = E / 18 * P, N = c(k, 70, 0.6), F = new t.SphereGeometry(0.9, 6, 4);
        F.translate(N.x, N.y, N.z);
        _.push(f.indexee(F));
      }
      a.add(new t.Mesh(v(_), d));
      return a;
    };
    const s = (a, p, b, d) => {
      if (d === "hands") return w;
      if (d === "legs") return a.y < 1.05 ? r : a.y < 1.4 ? w : Math.floor(a.y * 4) % 2 ? A : x;
      const n = Math.abs(a.x);
      if (n > 1.65) return n > 5.25 ? w : Math.floor(n * 4) % 2 ? A : x;
      if (a.y > 7.48 && a.y < 7.78) return r;
      if (a.y > 10.75) return Math.floor(a.y * 5) % 2 ? A : x;
      if (n < 0.36 && a.y > 7.78 && a.y < 10.4 || Math.abs(a.y - 9.55) < 0.25 && n < 1.25) return S;
      return I;
    };
    const h = async () => f.combinaison(["body", "hands", "legs"], s, { sub: 1, coupes: { body: [(a) => a.x - 1.65, (a) => -a.x - 1.65, (a) => a.x - 5.25, (a) => -a.x - 5.25, (a) => a.y - 7.48, (a) => a.y - 7.78, (a) => a.y - 10.75, (a) => a.x - 0.36, (a) => -a.x - 0.36, (a) => a.y - 9.3, (a) => a.y - 9.8, (a) => a.x - 1.25, (a) => -a.x - 1.25, (a) => a.y - 10.4], legs: [(a) => a.y - 1.05, (a) => a.y - 1.4] } });
    const o = async () => {
      const a = [];
      for (const d of [0, 1]) {
        const n = (C, _, E, k) => {
          const N = (d ? L : 0) + (C - 0.5) * 2.3, F = 1.74 + 0.45 * _ - E, J = 1.5 + 0.5 * _ - E;
          return k.set(Math.sin(N) * F, 7.5 - 3.6 * _, 0.2 + Math.cos(N) * J);
        };
        const T = v([U((C, _, E) => n(C, _, 0, E), 30, 8, { sens: -1 }), U((C, _, E) => n(C, _, 0.06, E), 30, 8)]);
        a.push(["pan" + d, await f.lier(T, "hip"), g("pan", I, { side: t.DoubleSide })]);
        if (!d) {
          const C = U((_, E, k) => n(0.44 + 0.12 * _, E * 0.55, -0.012, k), 4, 6, { sens: -1 });
          a.push(["croix-bas", await f.lier(C, "hip"), g("croix", S, { side: t.DoubleSide })]);
        }
      }
      const p = U((d, n, T) => {
        const C = d * P, _ = n * P;
        T.set(Math.sin(C) * (1.8 + 0.07 * Math.cos(_)), 7.63 + 0.14 * Math.sin(_), 0.22 + Math.cos(C) * (1.54 + 0.07 * Math.cos(_)));
      }, 64, 8, { fermeU: true });
      a.push(["ceinture", await f.lier(p, "hip"), g("ceinture", r)]);
      const b = new t.BoxGeometry(0.5, 0.36, 0.1);
      b.translate(0, 7.63, 1.86);
      a.push(["boucle", await f.lier(b, "hip"), g("boucle", z, { rugosite: 0.4 })]);
      return a;
    };
    const u = async () => {
      const a = [], p = new t.Vector3(-6.45, 10.3, 0.1);
      const b = new t.Shape();
      b.moveTo(-0.28, 0);
      b.lineTo(0.28, 0);
      b.lineTo(0.22, 5.6);
      b.lineTo(0, 6.5);
      b.lineTo(-0.22, 5.6);
      b.closePath();
      const d = new t.ExtrudeGeometry(b, { depth: 0.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.04, bevelSegments: 1 });
      d.translate(0, 0.95, -0.05);
      const n = new t.BoxGeometry(2.1, 0.26, 0.34);
      n.translate(0, 0.82, 0);
      const T = new t.CylinderGeometry(0.17, 0.19, 1.1, 10);
      T.translate(0, 0.17, 0);
      const C = new t.SphereGeometry(0.32, 12, 8);
      C.translate(0, -0.5, 0);
      const _ = (E) => {
        E.rotateZ(-L / 2);
        E.rotateY(-1.3);
        E.translate(p.x, p.y, p.z);
        return E;
      };
      a.push(["lame", await f.lier(_(y(d)), "wrist_r"), g("lame", "#dde3ea", { rugosite: 0.25 })]);
      a.push(["garde", await f.lier(_(y(n)), "wrist_r"), g("garde", "#a8873a", { rugosite: 0.4 })]);
      a.push(["fusee", await f.lier(_(T), "wrist_r"), g("fusee", r)], ["pommeau", await f.lier(_(C), "wrist_r"), g("pommeau", "#a8873a", { rugosite: 0.4 })]);
      return a;
    };
    f.ARTICLES["xe2ab1595"] = { nom: "heaume", categorie: "chapeau", attache: "tete", cache_cheveux: "tout", modele: l };
    f.ARTICLES["soldat-2"] = { nom: "surcot", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => [...await h(), ...await o(), ...await u()] };
  })();
  (() => {
    const t = f.T;
    const L = (z, V, I) => {
      const S = [], A = [];
      for (let r = 0; r <= I; r++) for (let y = 0; y <= V; y++) S.push(...z(y / V, r / I));
      for (let r = 0; r < I; r++) for (let y = 0; y < V; y++) {
        const m = r * (V + 1) + y, e = m + V + 1;
        A.push(m, e, m + 1, m + 1, e, e + 1);
      }
      const x = new t.BufferGeometry();
      x.setAttribute("position", new t.Float32BufferAttribute(S, 3));
      x.setIndex(A);
      x.computeVertexNormals();
      const w = x.attributes.normal;
      for (let r = 0; r <= I; r++) {
        const y = r * (V + 1), m = y + V, e = new t.Vector3().fromBufferAttribute(w, y).add(new t.Vector3().fromBufferAttribute(w, m)).normalize();
        w.setXYZ(y, e.x, e.y, e.z);
        w.setXYZ(m, e.x, e.y, e.z);
      }
      return x;
    };
    const P = (z, V, I, S = 16, A = 10) => {
      const x = new t.SphereGeometry(1, S, A);
      x.scale(...V);
      x.translate(...z);
      return new t.Mesh(x, I);
    };
    const Z = (z, V, I = 1, S = 12, A = 10) => {
      const x = new t.CatmullRomCurve3(z.map((y) => new t.Vector3(...y)));
      const w = L((y, m) => {
        const e = x.getPoint(m), M = x.getTangent(m), i = Math.abs(M.y) > 0.95 ? new t.Vector3(0, 0, 1) : new t.Vector3(0, 1, 0), c = new t.Vector3().crossVectors(i, M).normalize(), l = new t.Vector3().crossVectors(M, c).normalize(), s = m === 0 || m === 1 ? 0 : V(m), h = y * Math.PI * 2;
        return e.addScaledVector(c, Math.cos(h) * s).addScaledVector(l, Math.sin(h) * s * I).toArray();
      }, S, A);
      const r = w.index.array;
      for (let y = 0; y < r.length; y += 3) {
        const m = r[y];
        r[y] = r[y + 1];
        r[y + 1] = m;
      }
      w.computeVertexNormals();
      return w;
    };
    const X = (z, V, I, S = 6, A = 12) => new t.Mesh(Z(z, (x) => V * Math.sin(Math.PI * x) ** 0.2, 1, S, A), I);
    const g = (z) => {
      const V = z.attributes.position, I = z.index ? Array.from(z.index.array) : Array.from({ length: V.count }, (w, r) => r), S = (w) => [V.getX(w), V.getY(w), V.getZ(w)].map((r) => r.toFixed(4)).join(","), A = /* @__PURE__ */ new Map();
      for (let w = 0; w < I.length; w += 3) for (let r = 0; r < 3; r++) {
        const y = I[w + r], m = I[w + (r + 1) % 3], e = S(y), M = S(m);
        if (e === M) continue;
        const i = [e, M].sort().join("|");
        if (A.has(i)) A.delete(i);
        else A.set(i, [y, m]);
      }
      const x = new Map([...A.values()].map(([w, r]) => [S(w), [w, r]]));
      while (x.size) {
        const w = x.values().next().value, r = [w[0]];
        let y = w;
        while (y) {
          x.delete(S(y[0]));
          if (S(y[1]) === S(r[0])) break;
          r.push(y[1]);
          y = x.get(S(y[1]));
        }
        for (let m = 1; m < r.length - 1; m++) I.push(r[0], r[m + 1], r[m]);
      }
      z.setIndex(I);
      return z;
    };
    const U = ["#2b50b6", "#86a8f2", "#1f3c8c"];
    const v = async () => {
      const z = new t.Group(), [V, I, S] = U, A = f.mat("coque", V, { rugosite: 0.3 }), x = f.mat("liser\xE9", I, { rugosite: 0.4 }), w = f.mat("joint", S), r = f.mat("peau", "#554f47"), y = f.mat("gueule", "#170f15"), m = f.mat("ivoire", "#d8cdb2"), e = f.mat("ambre", "#ffad24");
      const M = (s, h, o, u = 20, a = 12) => {
        const p = P(s, h, o, u, a);
        z.add(p);
        return p;
      };
      M([0, 10, 0], [16, 22, 17], r);
      M([0, 34, -2], [12.5, 15, 28], r, 20, 12);
      const i = L((s, h) => {
        const o = s * Math.PI * 2, u = 1 - h;
        return [8 * Math.cos(o) * u, 25 + 7 * Math.sin(o) * u, 18 + 7 * u * u];
      }, 24, 8);
      const c = i.index.array;
      for (let s = 0; s < c.length; s += 3) {
        const h = c[s];
        c[s] = c[s + 1];
        c[s + 1] = h;
      }
      i.computeVertexNormals();
      const l = L((s, h) => {
        const o = s * Math.PI * 2, u = 1 - h;
        return [8 * Math.cos(o) * u, 25 + 7 * Math.sin(o) * u, 16 + 9 * u];
      }, 24, 2);
      z.add(new t.Mesh(f.fusion([f.indexee(i), f.indexee(l)]), y));
      z.add(new t.Mesh(Z([[0, 44, -48], [0, 53, -25], [0, 55, 1], [0, 43, 25], [0, 29, 47]], (s) => 13.4 * Math.sin(Math.PI * s) ** 0.65, 1.05, 16, 14), A));
      z.add(new t.Mesh(Z([[0, 49, -44], [0, 65, -20], [0, 66, 1], [0, 48, 30], [0, 30, 46]], (s) => 3.1 * Math.sin(Math.PI * s) ** 0.5, 0.8, 10, 14), x));
      for (const s of [-1, 1]) {
        M([s * 13, 35, 24], [3, 2.2, 4], w, 12, 8);
        M([s * 13.4, 35.6, 26], [2.3, 1.5, 2.5], e, 12, 8);
        z.add(X([[s * 9, 39, 30], [s * 14, 38, 25], [s * 16, 36, 17]], 1.8, r));
        for (const h of [-1, 1]) {
          const o = [[s * 7, 25 + h * 5, 22], [s * 14, 25 + h * 10, 31], [s * 23, 25 + h * 17, 40], [s * 28, 25 + h * 20, 44]];
          z.add(new t.Mesh(Z(o, (u) => (h > 0 ? 4.7 : 5.7) * Math.sin(Math.PI * u) ** 0.6 * (1 - 0.5 * u), 0.7, 12, 10), r));
          z.add(new t.Mesh(Z(o.map((u) => [u[0] + s * 1.6, u[1], u[2] - 1]), (u) => 2.9 * Math.sin(Math.PI * u) ** 0.65 * (1 - 0.5 * u), 0.55, 10, 10), A));
          for (let u = 0; u < 3; u++) {
            const a = 31 + u * 4, p = s * (14 + u * 4.5), b = 25 + h * (10 + u * 3.5), d = new t.ConeGeometry(1.3, 4, 5);
            d.rotateZ(h > 0 ? Math.PI : 0);
            d.translate(p, b - h * 3, a);
            z.add(new t.Mesh(d, m));
          }
        }
        z.add(X([[s * 11, 43, -26], [s * 14, 48, -5], [s * 11, 40, 24], [s * 4, 33, 41]], 0.65, x));
      }
      return z;
    };
    const R = async () => {
      const [z, V, I] = U, S = f.mat("armure", z, { rugosite: 0.35 }), A = f.mat("bord", V), x = f.mat("joint", I), w = await f.combinaison(["body", "hands", "legs"], () => "#292c33", { sub: 1 });
      for (const e of w) {
        g(e[1]);
        const M = e[1].attributes.position;
        for (let i = 0; i < M.count; i++) {
          const c = M.getY(i), l = c > 7 ? 1.28 : 1.1;
          M.setXYZ(i, Math.round(M.getX(i) * l * 1e4) / 1e4, c, Math.round(M.getZ(i) * (c > 7 ? 1.35 : 1) * 1e4) / 1e4);
        }
        e[1].computeVertexNormals();
      }
      const r = async (e, M, i, c) => w.push([e, await f.lier(M, i), c]);
      const y = async (e, M, i, c, l) => {
        const s = P(M, i, l, 16, 10);
        await r(e, s.geometry, c, l);
      };
      const m = async (e, M, i, c, l, s) => {
        const h = new t.Shape();
        h.moveTo(...M[0]);
        for (const u of M.slice(1)) h.lineTo(...u);
        h.closePath();
        const o = new t.ExtrudeGeometry(h, { depth: c, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 1, steps: 1 });
        o.translate(0, 0, i);
        await r(e, o, l, s);
      };
      await y("thorax", [0, 8.8, 0.35], [2.5, 2.1, 1.7], "chest", S);
      for (const e of [-1, 1]) {
        await m("plastron" + e, [[e * 0.15, 8.6], [e * 1.8, 9], [e * 1.85, 10.45], [e * 0.65, 10.85], [e * 0.18, 10.2]], 0.8, 0.85, "chest", S);
        await y("collier" + e, [e * 1.05, 10.65, 0.3], [0.95, 0.65, 1.05], "chest", x);
        await m("epaule" + e, [[e * 1.9, 10.15], [e * 2.1, 11.8], [e * 3, 13.3], [e * 4.2, 11.7], [e * 4.45, 10.1], [e * 3, 9.85]], -0.85, 2.15, "chest", S);
        await y("rebord" + e, [e * 3.6, 10.1, 0.05], [0.7, 0.2, 1.05], "chest", A);
        await m("cuisse" + e, [[e * 0.3, 6.25], [e * 1.3, 6.35], [e * 1.55, 4.7], [e * 0.9, 4.3], [e * 0.35, 4.8]], 0.15, 1, e > 0 ? "foot_l1" : "foot_r1", S);
        const M = P([e * 0.82, 2.45, -0.45], [0.72, 1.3, 0.8], x, 14, 10).geometry;
        M.rotateX(-0.27);
        await r("tibia" + e, M, e > 0 ? "foot_l2" : "foot_r2", x);
        await y("genou" + e, [e * 0.85, 3.9, 0.75], [0.6, 0.55, 0.65], e > 0 ? "foot_l2" : "foot_r2", S);
        for (const i of [-0.27, 0.27]) await y("sabot" + e + i, [e * 0.82 + i, 0.45, 0.55], [0.32, 0.45, 0.9], e > 0 ? "ankle_l" : "ankle_r", x);
        await y("avant-bras" + e, [e * 4.75, 10.3, 0], [0.8, 0.65, 0.7], e > 0 ? "arm_l2" : "arm_r2", S);
      }
      await m("bosse", [[-1.4, 9], [-1.7, 11], [-0.7, 12], [0.7, 12], [1.7, 11], [1.4, 9]], -2.1, 1.5, "chest", x);
      await y("jonction", [0, 9.8, 1.65], [0.18, 1.1, 0.18], "chest", A);
      return w;
    };
    f.ARTICLES["xf6d8c53f"] = { nom: "casque", categorie: "chapeau", attache: "tete", cache_cheveux: "tete", modele: v };
    f.ARTICLES["guerrier-2"] = { nom: "armure", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: R };
  })();
  (() => {
    const t = f.T;
    const L = (z, V, I) => {
      const S = [], A = [];
      for (let r = 0; r <= I; r++) for (let y = 0; y <= V; y++) S.push(...z(y / V, r / I));
      for (let r = 0; r < I; r++) for (let y = 0; y < V; y++) {
        const m = r * (V + 1) + y, e = m + V + 1;
        A.push(m, e, m + 1, m + 1, e, e + 1);
      }
      const x = new t.BufferGeometry();
      x.setAttribute("position", new t.Float32BufferAttribute(S, 3));
      x.setIndex(A);
      x.computeVertexNormals();
      const w = x.attributes.normal;
      for (let r = 0; r <= I; r++) {
        const y = r * (V + 1), m = y + V, e = new t.Vector3().fromBufferAttribute(w, y).add(new t.Vector3().fromBufferAttribute(w, m)).normalize();
        w.setXYZ(y, e.x, e.y, e.z);
        w.setXYZ(m, e.x, e.y, e.z);
      }
      return x;
    };
    const P = (z, V, I, S = 16, A = 10) => {
      const x = new t.SphereGeometry(1, S, A);
      x.scale(...V);
      x.translate(...z);
      return new t.Mesh(x, I);
    };
    const Z = (z, V, I = 1, S = 12, A = 10) => {
      const x = new t.CatmullRomCurve3(z.map((y) => new t.Vector3(...y)));
      const w = L((y, m) => {
        const e = x.getPoint(m), M = x.getTangent(m), i = Math.abs(M.y) > 0.95 ? new t.Vector3(0, 0, 1) : new t.Vector3(0, 1, 0), c = new t.Vector3().crossVectors(i, M).normalize(), l = new t.Vector3().crossVectors(M, c).normalize(), s = m === 0 || m === 1 ? 0 : V(m), h = y * Math.PI * 2;
        return e.addScaledVector(c, Math.cos(h) * s).addScaledVector(l, Math.sin(h) * s * I).toArray();
      }, S, A);
      const r = w.index.array;
      for (let y = 0; y < r.length; y += 3) {
        const m = r[y];
        r[y] = r[y + 1];
        r[y + 1] = m;
      }
      w.computeVertexNormals();
      return w;
    };
    const X = (z, V, I, S = 6, A = 12) => new t.Mesh(Z(z, (x) => V * Math.sin(Math.PI * x) ** 0.2, 1, S, A), I);
    const g = (z) => {
      const V = z.attributes.position, I = z.index ? Array.from(z.index.array) : Array.from({ length: V.count }, (w, r) => r), S = (w) => [V.getX(w), V.getY(w), V.getZ(w)].map((r) => r.toFixed(4)).join(","), A = /* @__PURE__ */ new Map();
      for (let w = 0; w < I.length; w += 3) for (let r = 0; r < 3; r++) {
        const y = I[w + r], m = I[w + (r + 1) % 3], e = S(y), M = S(m);
        if (e === M) continue;
        const i = [e, M].sort().join("|");
        if (A.has(i)) A.delete(i);
        else A.set(i, [y, m]);
      }
      const x = new Map([...A.values()].map(([w, r]) => [S(w), [w, r]]));
      while (x.size) {
        const w = x.values().next().value, r = [w[0]];
        let y = w;
        while (y) {
          x.delete(S(y[0]));
          if (S(y[1]) === S(r[0])) break;
          r.push(y[1]);
          y = x.get(S(y[1]));
        }
        for (let m = 1; m < r.length - 1; m++) I.push(r[0], r[m + 1], r[m]);
      }
      z.setIndex(I);
      return z;
    };
    const U = ["#ae292d", "#ee7970", "#681c28"];
    const v = async () => {
      const z = new t.Group(), [V, I, S] = U, A = f.mat("coque", V, { rugosite: 0.3 }), x = f.mat("liser\xE9", I, { rugosite: 0.4 }), w = f.mat("joint", S), r = f.mat("peau", "#554f47"), y = f.mat("gueule", "#170f15"), m = f.mat("ivoire", "#d8cdb2"), e = f.mat("ambre", "#ffad24");
      const M = (s, h, o, u = 20, a = 12) => {
        const p = P(s, h, o, u, a);
        z.add(p);
        return p;
      };
      M([0, 10, 0], [16, 22, 17], r);
      M([0, 34, -2], [12.5, 15, 28], r, 20, 12);
      const i = L((s, h) => {
        const o = s * Math.PI * 2, u = 1 - h;
        return [8 * Math.cos(o) * u, 25 + 7 * Math.sin(o) * u, 18 + 7 * u * u];
      }, 24, 8);
      const c = i.index.array;
      for (let s = 0; s < c.length; s += 3) {
        const h = c[s];
        c[s] = c[s + 1];
        c[s + 1] = h;
      }
      i.computeVertexNormals();
      const l = L((s, h) => {
        const o = s * Math.PI * 2, u = 1 - h;
        return [8 * Math.cos(o) * u, 25 + 7 * Math.sin(o) * u, 16 + 9 * u];
      }, 24, 2);
      z.add(new t.Mesh(f.fusion([f.indexee(i), f.indexee(l)]), y));
      z.add(new t.Mesh(Z([[0, 44, -48], [0, 53, -25], [0, 55, 1], [0, 43, 25], [0, 29, 47]], (s) => 13.4 * Math.sin(Math.PI * s) ** 0.65, 1.05, 16, 14), A));
      z.add(new t.Mesh(Z([[0, 49, -44], [0, 65, -20], [0, 66, 1], [0, 48, 30], [0, 30, 46]], (s) => 3.1 * Math.sin(Math.PI * s) ** 0.5, 0.8, 10, 14), x));
      for (const s of [-1, 1]) {
        M([s * 13, 35, 24], [3, 2.2, 4], w, 12, 8);
        M([s * 13.4, 35.6, 26], [2.3, 1.5, 2.5], e, 12, 8);
        z.add(X([[s * 9, 39, 30], [s * 14, 38, 25], [s * 16, 36, 17]], 1.8, r));
        for (const h of [-1, 1]) {
          const o = [[s * 7, 25 + h * 5, 22], [s * 14, 25 + h * 10, 31], [s * 23, 25 + h * 17, 40], [s * 28, 25 + h * 20, 44]];
          z.add(new t.Mesh(Z(o, (u) => (h > 0 ? 4.7 : 5.7) * Math.sin(Math.PI * u) ** 0.6 * (1 - 0.5 * u), 0.7, 12, 10), r));
          z.add(new t.Mesh(Z(o.map((u) => [u[0] + s * 1.6, u[1], u[2] - 1]), (u) => 2.9 * Math.sin(Math.PI * u) ** 0.65 * (1 - 0.5 * u), 0.55, 10, 10), A));
          for (let u = 0; u < 3; u++) {
            const a = 31 + u * 4, p = s * (14 + u * 4.5), b = 25 + h * (10 + u * 3.5), d = new t.ConeGeometry(1.3, 4, 5);
            d.rotateZ(h > 0 ? Math.PI : 0);
            d.translate(p, b - h * 3, a);
            z.add(new t.Mesh(d, m));
          }
        }
        z.add(X([[s * 11, 43, -26], [s * 14, 48, -5], [s * 11, 40, 24], [s * 4, 33, 41]], 0.65, x));
      }
      z.scale.set(1.12, 1.08, 1.03);
      return z;
    };
    const R = async () => {
      const [z, V, I] = U, S = f.mat("armure", z, { rugosite: 0.35 }), A = f.mat("bord", V), x = f.mat("joint", I), w = await f.combinaison(["body", "hands", "legs"], () => "#292c33", { sub: 1 });
      for (const e of w) {
        g(e[1]);
        const M = e[1].attributes.position;
        for (let i = 0; i < M.count; i++) {
          const c = M.getY(i), l = c > 7 ? 1.28 : 1.1;
          M.setXYZ(i, Math.round(M.getX(i) * l * 1e4) / 1e4, c, Math.round(M.getZ(i) * (c > 7 ? 1.35 : 1) * 1e4) / 1e4);
        }
        e[1].computeVertexNormals();
      }
      const r = async (e, M, i, c) => w.push([e, await f.lier(M, i), c]);
      const y = async (e, M, i, c, l) => {
        const s = P(M, i, l, 16, 10);
        await r(e, s.geometry, c, l);
      };
      const m = async (e, M, i, c, l, s) => {
        const h = new t.Shape();
        h.moveTo(...M[0]);
        for (const u of M.slice(1)) h.lineTo(...u);
        h.closePath();
        const o = new t.ExtrudeGeometry(h, { depth: c, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 1, steps: 1 });
        o.translate(0, 0, i);
        await r(e, o, l, s);
      };
      await y("thorax", [0, 8.8, 0.35], [2.5, 2.1, 1.7], "chest", S);
      for (const e of [-1, 1]) {
        await m("plastron" + e, [[e * 0.15, 8.6], [e * 1.8, 9], [e * 1.85, 10.45], [e * 0.65, 10.85], [e * 0.18, 10.2]], 0.8, 0.85, "chest", S);
        await y("collier" + e, [e * 1.05, 10.65, 0.3], [0.95, 0.65, 1.05], "chest", x);
        await m("epaule" + e, [[e * 1.9, 10.15], [e * 2.1, 11.8], [e * 3, 13.3], [e * 4.2, 11.7], [e * 4.45, 10.1], [e * 3, 9.85]], -0.85, 2.15, "chest", S);
        await y("rebord" + e, [e * 3.6, 10.1, 0.05], [0.7, 0.2, 1.05], "chest", A);
        await m("cuisse" + e, [[e * 0.3, 6.25], [e * 1.3, 6.35], [e * 1.55, 4.7], [e * 0.9, 4.3], [e * 0.35, 4.8]], 0.15, 1, e > 0 ? "foot_l1" : "foot_r1", S);
        const M = P([e * 0.82, 2.45, -0.45], [0.72, 1.3, 0.8], x, 14, 10).geometry;
        M.rotateX(-0.27);
        await r("tibia" + e, M, e > 0 ? "foot_l2" : "foot_r2", x);
        await y("genou" + e, [e * 0.85, 3.9, 0.75], [0.6, 0.55, 0.65], e > 0 ? "foot_l2" : "foot_r2", S);
        for (const i of [-0.27, 0.27]) await y("sabot" + e + i, [e * 0.82 + i, 0.45, 0.55], [0.32, 0.45, 0.9], e > 0 ? "ankle_l" : "ankle_r", x);
        await y("avant-bras" + e, [e * 4.75, 10.3, 0], [0.8, 0.65, 0.7], e > 0 ? "arm_l2" : "arm_r2", S);
      }
      await m("bosse", [[-1.4, 9], [-1.7, 11], [-0.7, 12], [0.7, 12], [1.7, 11], [1.4, 9]], -2.1, 1.5, "chest", x);
      await y("jonction", [0, 9.8, 1.65], [0.18, 1.1, 0.18], "chest", A);
      return w;
    };
    f.ARTICLES["xc6bf50d7"] = { nom: "casque", categorie: "chapeau", attache: "tete", cache_cheveux: "tete", modele: v };
    f.ARTICLES["guerrier2-2"] = { nom: "armure", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: R };
  })();
  (() => {
    const t = f.T;
    const L = () => {
      const Z = new t.Group(), X = { peau: ["#d09880", "#e1aa90", "#ba806c", "#eab89e"], brun: ["#65402d", "#754832", "#543829", "#84563c"], or: ["#e6bd42", "#f3d66a", "#b78b27"] };
      const g = {};
      const U = (x) => g[x] ||= (function() {
        const w = document.createElement("canvas");
        w.width = w.height = 16;
        const r = w.getContext("2d"), y = X[x];
        for (let e = 0; e < 16; e++) for (let M = 0; M < 16; M++) {
          r.fillStyle = y[(M * 17 + e * 31 + M * e % 7) % 13 < 3 ? 1 : (M * 7 + e * 11) % 17 === 0 ? 2 : 0];
          r.fillRect(M, e, 1, 1);
        }
        const m = new t.CanvasTexture(w);
        m.magFilter = m.minFilter = t.NearestFilter;
        m.generateMipmaps = false;
        return new t.MeshLambertMaterial({ map: m });
      })();
      const v = (x) => new t.MeshLambertMaterial({ color: x });
      const R = (x, w, r, y, m, e, M, i) => {
        const c = new t.Mesh(new t.BoxGeometry(w, r, y), typeof i === "string" ? U(i) : i);
        c.position.set(m, e, M);
        x.add(c);
        return c;
      };
      const z = (x, w, r, y) => {
        const m = new t.Group();
        m.name = x;
        m.position.set(w, r, y);
        Z.add(m);
        return m;
      };
      const V = z("tete", 0, 24, 0);
      R(V, 10, 8, 8, 0, 4, 0, "peau");
      R(V, 4, 3, 2, 0, 2, 5, "peau");
      const I = v("#613b31"), S = v("#f3e7bf");
      for (const x of [-1, 1]) {
        R(V, 1, 1, 0.12, x, 2, 6.07, I);
        R(V, 1, 2, 1, x * 2, 1, 5.2, S);
        R(V, 2, 1, 0.15, x * 3, 4.5, 4.08, v("#eee5da"));
        R(V, 1, 1, 0.18, x * 3.5, 4.5, 4.12, v("#241d1a"));
        R(V, 2, 1, 0.2, x * 3, 5.6, 4.1, I);
        const w = R(V, 3, 4, 1, x * 6, 3.2, 0, "peau");
        w.rotation.z = x * (x === 1 ? 0.45 : 0.2);
      }
      R(V, 10, 1, 8.03, 0, 7, 0, "or");
      const A = new t.Group();
      Z.add(A);
      A.position.set(0, -11, 2);
      A.rotation.x = 1;
      for (let x = 0; x < 10; x++) for (let w = 0; w < 2; w++) R(A, 1, 1, 0.6, w - 0.5, x + 2, 0, "or");
      R(A, 1, 1, 0.6, 0, 12, 0, "or");
      R(A, 6, 1, 0.8, 0, 2, 0, "or");
      R(A, 1, 3, 0.8, 0, 0, 0, "brun");
      return { tete: V, epee: A };
    };
    f.ARTICLES["x65c65291"] = { nom: "tete", categorie: "chapeau", attache: "tete", cache_cheveux: "tete", modele: async () => {
      const Z = L().tete;
      Z.removeFromParent();
      Z.position.set(0, 0, -2);
      Z.scale.setScalar(6);
      return Z;
    } };
    const P = (Z, X, g, U) => {
      const v = ["#ce916e", "#d99e85", "#c58b76"][(Math.floor(Z.x * 2) * 7 + Math.floor(Z.y * 2) * 11 + Math.floor(Z.z * 2) * 3 & 15) < 3 ? 1 : 0];
      if (U === "hands") return v;
      if (U === "legs") return Z.y > 4.8 ? "#65402d" : v;
      if (Z.y < 7.8) return "#65402d";
      if (Z.y < 8.2) return "#e6bd42";
      if (Math.abs(Z.x) > 2.5) return v;
      return "#754832";
    };
    f.ARTICLES["porcin-2"] = { nom: "corps", categorie: "haut", attache: "torse", remplace: "haut", peau: true, modele: async () => {
      const Z = await f.combinaison(["body", "hands"], P, { sub: 1 });
      const X = L().epee;
      X.position.set(0, 0, 0);
      X.updateMatrix();
      X.traverse((v) => {
        if (v.isMesh) v.updateMatrixWorld(true);
      });
      const g = /* @__PURE__ */ new Map();
      for (const v of X.children) {
        v.updateMatrix();
        const R = v.geometry.clone();
        R.applyMatrix4(v.matrix);
        R.applyMatrix4(X.matrix);
        R.scale(0.35, 0.35, 0.35);
        R.translate(-6.2, 10, 0);
        if (!g.has(v.material)) g.set(v.material, []);
        g.get(v.material).push(R);
      }
      for (const [v, R] of g) Z.push(["epee", await f.lier(f.fusion(R), "wrist_r"), v]);
      const U = f.mat("or", "#e6bd42", { rugosite: 0.35 });
      for (const v of [-4.3, 4.3]) {
        const R = new t.BoxGeometry(0.45, 1.15, 1.15);
        R.translate(v, 10.3, 0);
        Z.push(["brassard", await f.lier(R, v < 0 ? "arm_r1" : "arm_l1"), U]);
      }
      for (let v = -2; v <= 2; v++) {
        const R = new t.BoxGeometry(0.34, 0.34, 0.25);
        R.translate(v * 0.38, 9.4 + Math.abs(v) * 0.18, 1.65);
        Z.push(["chaine", await f.lier(R, "chest"), U]);
      }
      return Z;
    } };
    f.ARTICLES["porcin-3"] = { nom: "jambes", categorie: "bas", attache: "bassin", remplace: "bas", peau: true, modele: () => f.combinaison(["legs"], P, { sub: 1 }) };
  })();
  (() => {
    const t = window.THREE, L = window.__pcvESM;
    const P = { blanc: 16053230, gilet: 1841953, bouton: 15382842, noeud: 1873462 };
    const Z = /* @__PURE__ */ new Set(["skl_root", "chest", "hip"]);
    const X = 0.07;
    const g = (S) => new Promise((A, x) => {
      const w = new XMLHttpRequest();
      w.open("GET", S);
      w.responseType = "arraybuffer";
      w.onload = () => (w.status === 200 || w.status === 0) && w.response ? A(w.response) : x(new Error("absent : " + S));
      w.onerror = () => x(new Error("absent : " + S));
      w.send();
    });
    const U = (S, A, x = false) => {
      const w = new t.MeshStandardMaterial({ name: S, color: new t.Color(A), roughness: 0.8, metalness: 0 });
      if (x) w.userData.teintable = true;
      return w;
    };
    const v = (S) => {
      let A = "";
      const x = new Uint8Array(S);
      for (let w = 0; w < x.length; w += 32768) A += String.fromCharCode(...x.subarray(w, w + 32768));
      return btoa(A);
    };
    const R = (S) => {
      const A = [], x = [];
      for (const r of S) {
        const y = r.index ? r.toNonIndexed() : r;
        A.push(...y.attributes.position.array);
        x.push(...y.attributes.normal.array);
      }
      const w = new t.BufferGeometry();
      w.setAttribute("position", new t.Float32BufferAttribute(A, 3));
      w.setAttribute("normal", new t.Float32BufferAttribute(x, 3));
      return w;
    };
    const z = async () => {
      const S = (await f.corps("M")).gltf;
      const A = S.scene;
      A.updateMatrixWorld(true);
      let x = null;
      A.traverse((q) => {
        if (!x && q.isSkinnedMesh && q.skeleton.bones.some((O) => O.name === "chest")) x = q;
      });
      const w = x.skeleton, r = x.geometry;
      const y = (q) => w.bones.findIndex((O) => O.name === q), m = y("chest");
      const e = new Set(w.bones.map((q, O) => Z.has(q.name) ? O : -1).filter((q) => q >= 0));
      const M = r.attributes.position, i = r.attributes.normal, c = r.attributes.skinIndex, l = r.attributes.skinWeight;
      const s = (q) => {
        let O = 0, $ = -1;
        for (let re = 0; re < 4; re++) {
          const oe = l.getComponent(q, re);
          if (oe > $) {
            $ = oe;
            O = c.getComponent(q, re);
          }
        }
        return O;
      };
      const h = w.boneInverses[m].clone().multiply(x.bindMatrix), o = h.clone().invert();
      const u = r.index ? r.index.array : Array.from({ length: M.count }, (q, O) => O);
      const a = /* @__PURE__ */ new Map(), p = [];
      for (let q = 0; q < u.length; q += 3) {
        const O = [u[q], u[q + 1], u[q + 2]];
        if (O.every(($) => e.has(s($)))) p.push(O);
      }
      const b = [], d = [], n = [], T = [], C = [], _ = new t.Vector3(), E = new t.Vector3();
      const k = (q) => {
        if (a.has(q)) return a.get(q);
        const O = b.length / 3;
        a.set(q, O);
        _.fromBufferAttribute(M, q);
        E.fromBufferAttribute(i, q);
        _.addScaledVector(E, X);
        b.push(_.x, _.y, _.z);
        d.push(E.x, E.y, E.z);
        for (let $ = 0; $ < 4; $++) {
          n.push(c.getComponent(q, $));
          T.push(l.getComponent(q, $));
        }
        return O;
      };
      for (const q of p) C.push(...q.map(k));
      const N = new t.BufferGeometry();
      N.setAttribute("position", new t.Float32BufferAttribute(b, 3));
      N.setAttribute("normal", new t.Float32BufferAttribute(d, 3));
      N.setAttribute("skinIndex", new t.Uint16BufferAttribute(n, 4));
      N.setAttribute("skinWeight", new t.Float32BufferAttribute(T, 4));
      N.setIndex(C);
      const F = p.map((q) => q.map((O) => new t.Vector3().fromArray(b, a.get(O) * 3).applyMatrix4(h)));
      let J = -1e9, B = 1e9, G = 0;
      for (const q of F) for (const O of q) {
        J = Math.max(J, O.y);
        B = Math.min(B, O.y);
        G = Math.max(G, Math.abs(O.x));
      }
      const Y = new t.Ray(), j = new t.Vector3();
      const D = (q, O) => {
        Y.origin.set(q, O, 50);
        Y.direction.set(0, 0, -1);
        let $ = null;
        for (const [re, oe, pe] of F) {
          if (Y.intersectTriangle(re, oe, pe, false, j) && ($ === null || j.z > $)) $ = j.z;
        }
        return $;
      };
      const W = J - B;
      let K = J;
      while (K > B && D(0, K) === null) K -= W * 0.01;
      const ee = (q) => {
        q.applyMatrix4(o);
        const O = q.attributes.position.count;
        q.setAttribute("skinIndex", new t.Uint16BufferAttribute(new Array(O * 4).fill(0).map(($, re) => re % 4 ? 0 : m), 4));
        q.setAttribute("skinWeight", new t.Float32BufferAttribute(new Array(O * 4).fill(0).map(($, re) => re % 4 ? 0 : 1), 4));
        return q;
      };
      const ne = K - W * 0.42, ce = G * 0.36, Q = new t.PlaneGeometry(1, 1, 8, 10), H = Q.attributes.position;
      for (let q = 0; q < H.count; q++) {
        const O = H.getX(q) + 0.5, $ = H.getY(q) + 0.5, re = ne + (K - ne) * $, oe = (O - 0.5) * 2 * ce * $ ** 0.9;
        const pe = D(oe, Math.min(re, K - W * 5e-3)) ?? D(0, K - W * 0.02) ?? 0;
        H.setXYZ(q, oe, re, pe + 0.025);
      }
      Q.computeVertexNormals();
      const te = [], ae = (q) => D(0, q) ?? 0;
      for (let q = 0; q < 2; q++) {
        const O = ne - W * (0.09 + q * 0.17), $ = new t.SphereGeometry(W * 0.055, 12, 8);
        $.scale(1, 1, 0.45);
        $.translate(0, O, ae(O) + 0.02);
        te.push($);
      }
      const se = K - W * 0.27, he = (D(0, se) ?? D(0, K - W * 0.03) ?? 0) + W * 0.09, le = W * 0.33;
      const fe = [-1, 1].map((q) => {
        const O = new t.ConeGeometry(le * 0.55, le, 12, 1);
        O.rotateZ(q * Math.PI / 2);
        O.scale(1, 1, 0.45);
        O.translate(q * le * 0.55, se, he);
        return O;
      });
      const de = new t.SphereGeometry(le * 0.28, 12, 8);
      de.scale(1, 1.1, 0.7);
      de.translate(0, se, he + le * 0.05);
      const ie = [];
      A.traverse((q) => {
        if (q.isSkinnedMesh) ie.push(q);
      });
      const ue = 0.012;
      const be = (q) => {
        const O = q.geometry.clone();
        for (const oe of Object.keys(O.attributes)) if (!["position", "normal", "skinIndex", "skinWeight"].includes(oe)) O.deleteAttribute(oe);
        const $ = O.attributes.position, re = O.attributes.normal;
        for (let oe = 0; oe < $.count; oe++) $.setXYZ(oe, $.getX(oe) + re.getX(oe) * ue, $.getY(oe) + re.getY(oe) * ue, $.getZ(oe) + re.getZ(oe) * ue);
        if (q.skeleton.bones.some((oe, pe) => oe !== w.bones[pe])) throw new Error("tenue : " + q.name + " n'a pas le squelette du haut");
        return O;
      };
      const me = ie.slice(0, -1).map((q) => [q === x ? "chemise" : "gants", be(q)]);
      return { gilet: [...me.map(([q, O]) => [q, O, U(q, P.blanc)]), ["gilet", N, U("gilet", P.gilet)], ["plastron", ee(Q), U("plastron", P.blanc)], ["boutons", ee(R(te)), U("boutons", P.bouton)]], noeud: [["noeud", ee(R([...fe, de])), U("noeud", P.noeud, true)]] };
    };
    let V = null;
    const I = () => V ||= z();
    f.ARTICLES["joueur-2-2"] = { peau: true, brut: true, sexe: "M", modele: async () => (await I()).gilet };
    f.ARTICLES["joueur-2-3"] = { peau: true, brut: true, sexe: "M", modele: async () => (await I()).noeud };
  })();
})();
