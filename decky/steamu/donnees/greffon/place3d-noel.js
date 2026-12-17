(() => {
  const CLE = "pcv-place-noel", VARIANTES = ["sobre", "3ds", "mario"], DEFAUT = "3ds";
  const lireCle = () => {
    try {
      const v = localStorage.getItem(CLE);
      return VARIANTES.includes(v) ? v : "";
    } catch (e) {
      return "";
    }
  };
  const voulue = () => {
    const v = lireCle(), E = window.__pcvEvenements;
    if (!E) return v;
    if (E.saison() === "normal") return "";
    return E.actif("noel", { essai: !!v }) || E.actif("hiver") ? v || DEFAUT : "";
  };
  let actif = null;
  const trNoel = (k, def) => {
    const t = window.__pcvT?.(k);
    return t && t !== k ? t : def;
  };
  const fabriquerBonnetNoel = (T, nom) => {
    const sc = new T.Group(), rouge = new T.MeshStandardMaterial({ color: 13771565, name: "bonnet-rouge" }), blanc = new T.MeshStandardMaterial({ color: 16184558, name: "bonnet-blanc" });
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      pts.push(new T.Vector2(29 * Math.pow(1 - t, 1.05) + 2.5 * Math.sin(t * Math.PI) + 0.4, t * 44));
    }
    const cone = new T.LatheGeometry(pts, 28), p = cone.attributes.position, v = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const t = v.y / 44, b = t * t * t;
      p.setXYZ(i, v.x - b * 24, v.y - b * 20, v.z - b * 6);
    }
    cone.computeVertexNormals();
    const c = new T.Mesh(cone, rouge);
    c.position.y = 2;
    sc.add(c);
    sc.add(new T.Mesh(new T.TorusGeometry(29.5, 6.2, 14, 40).rotateX(Math.PI / 2), blanc));
    const pompon = new T.Mesh(new T.SphereGeometry(7.5, 18, 14), blanc);
    pompon.position.set(-24, 28, -6);
    sc.add(pompon);
    sc.scale.z = 1.05;
    return { sc, nom: nom || trNoel("place.noel.cadeau_bonnet_noel", "Bonnet de No\xEBl"), categorie: "chapeau", attache: "tete", position: [0, 46, -5], rotation: [-20, 0, 0], cache_cheveux: "haut" };
  };
  const fabriquerBonnetLutin = (T) => {
    const sc = new T.Group(), vert = new T.MeshStandardMaterial({ color: 2000456, name: "lutin-vert" }), rouge = new T.MeshStandardMaterial({ color: 13575212, name: "lutin-rouge" }), or = new T.MeshStandardMaterial({ color: 15909432, name: "lutin-or" });
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      pts.push(new T.Vector2(28.5 * Math.pow(1 - t, 1.15) + 1.5 * Math.sin(t * Math.PI) + 0.5, t * 48));
    }
    const cone = new T.LatheGeometry(pts, 24), p = cone.attributes.position, v = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const t = v.y / 48, b = t * t;
      p.setXYZ(i, v.x + b * 14, v.y - b * 10, v.z - b * 18);
    }
    cone.computeVertexNormals();
    const c = new T.Mesh(cone, vert);
    c.position.y = 2;
    sc.add(c);
    sc.add(new T.Mesh(new T.TorusGeometry(29.2, 5.2, 12, 36).rotateX(Math.PI / 2), rouge));
    const dentGeo = new T.ConeGeometry(7.5, 13, 4);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2, d = new T.Mesh(dentGeo, rouge);
      d.position.set(Math.sin(a) * 30.5, 5.5, Math.cos(a) * 30.5);
      d.rotation.set(Math.cos(a) * 0.35, a, -Math.sin(a) * 0.35);
      sc.add(d);
    }
    const grelot = new T.Mesh(new T.SphereGeometry(5.6, 14, 12), or);
    grelot.position.set(14.5, 39, -18.5);
    sc.add(grelot);
    sc.scale.z = 1.05;
    return { sc, nom: trNoel("place.noel.cadeau_bonnet_lutin", "Bonnet de lutin"), categorie: "chapeau", attache: "tete", position: [0, 46, -5], rotation: [-20, 0, 0], cache_cheveux: "haut" };
  };
  const fabriquerBonnetHiver = (T, coulBase, coulBande, coulRevers, nom) => {
    const sc = new T.Group(), mBase = new T.MeshStandardMaterial({ color: coulBase, name: "hiver-base" }), mBande = new T.MeshStandardMaterial({ color: coulBande, name: "hiver-bande" }), mRev = new T.MeshStandardMaterial({ color: coulRevers, name: "hiver-revers" });
    const d1 = new T.Mesh(new T.SphereGeometry(29.5, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), mBase);
    d1.scale.set(1, 1.04, 1);
    d1.position.y = 2;
    sc.add(d1);
    const bande = new T.Mesh(new T.TorusGeometry(27.8, 3.6, 10, 36).rotateX(Math.PI / 2), mBande);
    bande.position.y = 11;
    sc.add(bande);
    const revers = new T.Mesh(new T.TorusGeometry(29.6, 6.2, 14, 40).rotateX(Math.PI / 2), mRev);
    revers.scale.set(1, 1.22, 1);
    sc.add(revers);
    const pompon = new T.Mesh(new T.SphereGeometry(8.5, 16, 12), mBande);
    pompon.position.set(0, 36, -2);
    sc.add(pompon);
    sc.scale.z = 1.05;
    return { sc, nom, categorie: "chapeau", attache: "tete", position: [0, 46, -5], rotation: [-20, 0, 0], cache_cheveux: "haut" };
  };
  const fabriquerEcharpeNoel = (T) => {
    const sc = new T.Group(), rouge = new T.MeshStandardMaterial({ color: 13575212, name: "echarpe-rouge" }), creme = new T.MeshStandardMaterial({ color: 16249574, name: "echarpe-creme" }), or = new T.MeshStandardMaterial({ color: 15251774, name: "echarpe-or" });
    const tour = new T.Mesh(new T.TorusGeometry(1.48, 0.48, 12, 32).rotateX(Math.PI / 2), rouge);
    tour.position.y = -0.25;
    sc.add(tour);
    const ray = new T.Mesh(new T.TorusGeometry(1.54, 0.22, 10, 32).rotateX(Math.PI / 2), creme);
    ray.position.y = -0.15;
    sc.add(ray);
    for (const [x, y, z, rx, rz, h] of [[0.75, -1.55, 1.38, 0.22, -0.12, 2.3], [-0.35, -1.2, 1.55, 0.26, 0.16, 1.6]]) {
      const pan = new T.Mesh(new T.BoxGeometry(0.72, h, 0.24), rouge);
      pan.position.set(x, y, z);
      pan.rotation.set(rx, 0, rz);
      sc.add(pan);
      const b1 = new T.Mesh(new T.BoxGeometry(0.75, 0.26, 0.27), creme);
      b1.position.set(x, y - h * 0.28, z + 0.03);
      b1.rotation.set(rx, 0, rz);
      sc.add(b1);
      const fr = new T.Mesh(new T.BoxGeometry(0.72, 0.22, 0.22), or);
      fr.position.set(x, y - h * 0.52, z + 0.05);
      fr.rotation.set(rx, 0, rz);
      sc.add(fr);
    }
    return { sc, nom: trNoel("place.noel.cadeau_echarpe", "\xC9charpe de No\xEBl"), categorie: "accessoire", attache: "cou" };
  };
  const fabriquerPullNoel = (T) => {
    const sc = new T.Group(), vert = new T.MeshStandardMaterial({ color: 1993539, name: "pull-vert" }), rouge = new T.MeshStandardMaterial({ color: 13575212, name: "pull-rouge" }), creme = new T.MeshStandardMaterial({ color: 16184298, name: "pull-creme" }), or = new T.MeshStandardMaterial({ color: 15909432, name: "pull-or" });
    const corps = new T.Mesh(new T.CylinderGeometry(1.85, 2.25, 4.9, 28), vert);
    corps.scale.set(1.12, 1, 0.92);
    corps.position.set(0, 1.05, 0.06);
    sc.add(corps);
    const bandeR = new T.Mesh(new T.CylinderGeometry(2.06, 2.15, 1.05, 28), rouge);
    bandeR.scale.set(1.14, 1, 0.94);
    bandeR.position.set(0, 1.35, 0.06);
    sc.add(bandeR);
    for (const y of [1.92, 0.78]) {
      const l2 = new T.Mesh(new T.TorusGeometry(2.08, 0.12, 8, 32).rotateX(Math.PI / 2), creme);
      l2.scale.set(1.13, 0.93, 1);
      l2.position.set(0, y, 0.06);
      sc.add(l2);
    }
    const col = new T.Mesh(new T.TorusGeometry(1.42, 0.36, 10, 28).rotateX(Math.PI / 2), creme);
    col.position.y = 3.55;
    sc.add(col);
    const bas = new T.Mesh(new T.TorusGeometry(2.22, 0.26, 10, 32).rotateX(Math.PI / 2), creme);
    bas.scale.set(1.12, 0.92, 1);
    bas.position.set(0, -1.42, 0.06);
    sc.add(bas);
    const etoile = new T.Mesh(new T.OctahedronGeometry(0.44, 0), or);
    etoile.scale.set(1, 1, 0.35);
    etoile.position.set(0, 1.35, 2.08);
    sc.add(etoile);
    return { sc, nom: trNoel("place.noel.cadeau_pull", "Pull de No\xEBl"), categorie: "haut", attache: "torse" };
  };
  const CADEAUX_NOEL_IDS = ["noel-bonnet-lutin", "noel-bonnet-hiver", "noel-bonnet-bordeaux", "noel-echarpe", "noel-pull"];
  const inscrireCadeauxGardeRobe = () => {
    const T = window.THREE, G = window.__pcvGardeRobe;
    if (!T || !G?.inscrireCadeau) return;
    G.inscrireCadeau("noel-bonnet-lutin", () => fabriquerBonnetLutin(T));
    G.inscrireCadeau("noel-bonnet-hiver", () => fabriquerBonnetHiver(T, 2842526, 16052196, 1983603, trNoel("place.noel.cadeau_bonnet_hiver", "Bonnet d'hiver bleu")));
    G.inscrireCadeau("noel-bonnet-bordeaux", () => fabriquerBonnetHiver(T, 9315384, 16052196, 2517831, trNoel("place.noel.cadeau_bonnet_bordeaux", "Bonnet d'hiver bordeaux")));
    G.inscrireCadeau("noel-echarpe", () => fabriquerEcharpeNoel(T));
    G.inscrireCadeau("noel-pull", () => fabriquerPullNoel(T));
    if (!fabriquesHiver) fabriquesHiver = fabriquerVetementsHiver(T);
    for (const id of VETEMENTS_HIVER_TOUS) G.inscrireCadeau(id, fabriquesHiver[id]);
  };
  const VETEMENTS_HIVER_H = ["pcv-hiver-h-doudoune", "pcv-hiver-h-parka", "pcv-hiver-h-manteau", "pcv-hiver-h-pull", "pcv-hiver-h-sweat"];
  const VETEMENTS_HIVER_F = ["pcv-hiver-f-manteau-evase", "pcv-hiver-f-cape", "pcv-hiver-f-doudoune", "pcv-hiver-f-duffle", "pcv-hiver-f-robe-pull"];
  const VETEMENTS_HIVER_TOUS = [...VETEMENTS_HIVER_H, ...VETEMENTS_HIVER_F];
  const VETEMENTS_HIVER_SET = new Set(VETEMENTS_HIVER_TOUS);
  const COUL_HIVER = { teint: 13777455, creme: 16052195, sombre: 3422790, bois: 10775352, or: 15252808 };
  const SQ_HIVER = [
    ["skl_root", "", 0, 6.8],
    ["chest", "skl_root", 0, 0],
    ["arm_l1", "chest", 1.2, 3.5],
    ["arm_l2", "arm_l1", 2.4, 0],
    ["wrist_l", "arm_l2", 2.4, 0],
    ["arm_r1", "chest", -1.2, 3.5],
    ["arm_r2", "arm_r1", -2.4, 0],
    ["wrist_r", "arm_r2", -2.4, 0],
    ["head", "chest", 0, 4.1],
    ["hip", "skl_root", 0, 0],
    ["foot_l1", "hip", 0.8, -1.4],
    ["foot_l2", "foot_l1", 0, -2.2],
    ["ankle_l", "foot_l2", 0, -2.2],
    ["foot_r1", "hip", -0.8, -1.4],
    ["foot_r2", "foot_r1", 0, -2.2],
    ["ankle_r", "foot_r2", 0, -2.2]
  ];
  const empreinteVetement = (cle) => {
    let h = 2166136261;
    const s = String(cle ?? "");
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
    h ^= h >>> 16;
    h = Math.imul(h, 2246822507) >>> 0;
    h ^= h >>> 13;
    return h >>> 0;
  };
  const choisirVetementHiver = (cle, sexe) => {
    const liste = sexe === 1 ? VETEMENTS_HIVER_F : VETEMENTS_HIVER_H;
    return liste[empreinteVetement(cle) % liste.length];
  };
  const fabriquerVetementsHiver = (T) => {
    const TAU = Math.PI * 2;
    const borneH = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
    const lisseH = (x) => {
      x = borneH(x);
      return x * x * (3 - 2 * x);
    };
    const normaliserGeo = (g) => {
      if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      return g;
    };
    const fusionH = (geos) => {
      const l2 = geos.map(normaliserGeo), idx = [];
      let nv = 0;
      for (const g of l2) nv += g.attributes.position.count;
      const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2);
      let o = 0;
      for (const g of l2) {
        const c = g.attributes.position.count;
        pos.set(g.attributes.position.array, o * 3);
        nor.set(g.attributes.normal.array, o * 3);
        uv.set(g.attributes.uv.array, o * 2);
        for (const k of g.index.array) idx.push(k + o);
        o += c;
        g.dispose();
      }
      const r = new T.BufferGeometry();
      r.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      r.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
      r.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      r.setIndex(idx);
      return r;
    };
    const tourne = (profil, o = {}) => {
      const nu = o.nu || 16, nv = profil.length - 1, pos = [], uv = [], idx = [];
      for (let j = 0; j <= nv; j++) {
        const [rx0, y, rz0 = rx0 * 0.85, dz = 0.08] = profil[j];
        for (let i = 0; i <= nu; i++) {
          const u = i / nu, th = u * TAU, k = o.onde ? o.onde(th, j, nv) : 1;
          pos.push(rx0 * k * Math.sin(th), y, dz + rz0 * k * Math.cos(th));
          uv.push(u, j / nv);
        }
      }
      const stride = nu + 1;
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const q = j * stride + i, r = q + 1, s = q + stride, t = s + 1;
        idx.push(q, r, t, q, t, s);
      }
      if (o.fermerBas !== false) {
        const [rx0, y0, rz0 = rx0 * 0.85, dz0 = 0.08] = profil[0], c = pos.length / 3;
        pos.push(0, y0 + 0.06, dz0);
        uv.push(0.5, 0);
        for (let i = 0; i < nu; i++) idx.push(c, i, i + 1);
      }
      if (o.fermerHaut !== false) {
        const [, y1, , dz1 = 0.08] = profil[nv], base = nv * stride, c = pos.length / 3;
        pos.push(0, y1, dz1);
        uv.push(0.5, 1);
        for (let i = 0; i < nu; i++) idx.push(c, base + i + 1, base + i);
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    };
    const interProfil = (profil, y) => {
      for (let j = 1; j < profil.length; j++) if (y <= profil[j][1] || j === profil.length - 1) {
        const [rx0, y0, rz0 = rx0 * 0.85, dz0 = 0.08] = profil[j - 1], [rx1, y1, rz1 = rx1 * 0.85, dz1 = 0.08] = profil[j];
        const t = borneH((y - y0) / (y1 - y0 || 1));
        return { rx: rx0 + (rx1 - rx0) * t, rz: rz0 + (rz1 - rz0) * t, dz: dz0 + (dz1 - dz0) * t };
      }
      const [rx, , rz = rx * 0.85, dz = 0.08] = profil[0];
      return { rx, rz, dz };
    };
    const zDevant = (profil, y, x = 0) => {
      const p = interProfil(profil, y), s = borneH(x / (p.rx || 1), -0.96, 0.96);
      return p.dz + p.rz * Math.sqrt(Math.max(0, 1 - s * s));
    };
    const zDerriere = (profil, y, x = 0) => {
      const p = interProfil(profil, y), s = borneH(x / (p.rx || 1), -0.96, 0.96);
      return p.dz - p.rz * Math.sqrt(Math.max(0, 1 - s * s));
    };
    const manche = (s, profil, o = {}) => {
      const nu = o.nu || 10, nv = profil.length - 1, pos = [], uv = [], idx = [];
      for (let j = 0; j <= nv; j++) {
        const [xa, r, dy2 = 0, dz = 0.02] = profil[j];
        for (let i = 0; i <= nu; i++) {
          const a = i / nu * TAU;
          pos.push(s * xa, 10.3 + dy2 + r * Math.sin(a), dz + r * Math.cos(a));
          uv.push(i / nu, j / nv);
        }
      }
      const stride = nu + 1;
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const q = j * stride + i, r = q + 1, sn = q + stride, t = sn + 1;
        if (s > 0) idx.push(q, sn, t, q, t, r);
        else idx.push(q, r, t, q, t, sn);
      }
      const [xa1, , dy1 = 0, dz1 = 0.02] = profil[nv], base = nv * stride, c = pos.length / 3;
      pos.push(s * xa1, 10.3 + dy1, dz1);
      uv.push(0.5, 1);
      for (let i = 0; i < nu; i++) if (s > 0) idx.push(c, base + i + 1, base + i);
      else idx.push(c, base + i, base + i + 1);
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    };
    const deuxManches = (profil, o) => [manche(1, profil, o), manche(-1, profil, o)];
    const profilManche = (r0, r1, r2, matelasse = false) => matelasse ? [[1.05, r0 * 0.95], [1.65, r0 * 1.1], [2.35, r0 * 0.92], [3.05, (r0 + r1) * 0.56], [3.65, r1 * 0.9], [4.3, (r1 + r2) * 0.56], [4.95, r2 * 0.92], [5.42, r2 * 1.05], [5.68, r2 * 0.92]] : [[1.05, r0], [1.9, r0 * 0.98], [3, (r0 + r1) * 0.5], [3.65, r1], [4.75, (r1 + r2) * 0.5], [5.68, r2]];
    const poignets = (r, xa0 = 5.28, xa1 = 5.72, fluff = 0) => [1, -1].map((s) => {
      const p = [[xa0, r * 0.94], [xa0 + (xa1 - xa0) * 0.35, r * (1.06 + fluff)], [xa0 + (xa1 - xa0) * 0.72, r * (1.04 + fluff)], [xa1, r * 0.92]];
      return manche(s, p, { nu: 10 });
    });
    const anneau = (y0, rx, rz, epX, epY = epX, o = {}) => {
      const nu = o.nu || 16, nv = o.nv || 7, dip = o.dip || 0, dz = o.dz ?? 0.08, fluff = o.fluff || 0;
      const pos = [], uv = [], idx = [];
      for (let j = 0; j <= nv; j++) {
        const a = j / nv * TAU;
        for (let i = 0; i <= nu; i++) {
          const u = i / nu, th = u * TAU, f = fluff ? 1 + fluff * Math.sin(10 * th) * Math.cos(a) : 1;
          pos.push((rx + epX * f * Math.cos(a)) * Math.sin(th), y0 - dip * Math.cos(th) + epY * f * Math.sin(a), dz + (rz + epX * f * Math.cos(a)) * Math.cos(th));
          uv.push(u, j / nv);
        }
      }
      const stride = nu + 1;
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const q = j * stride + i, r = q + 1, s = q + stride, t = s + 1;
        idx.push(q, r, t, q, t, s);
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    };
    const bande = (profil, y0, y1, ep = 0.07, nu = 16) => {
      const p0 = interProfil(profil, y0), pm = interProfil(profil, (y0 + y1) * 0.5), p1 = interProfil(profil, y1);
      return tourne([
        [p0.rx, y0, p0.rz, p0.dz],
        [p0.rx + ep, y0 + 0.04, p0.rz + ep, p0.dz],
        [pm.rx + ep, (y0 + y1) * 0.5, pm.rz + ep, pm.dz],
        [p1.rx + ep, y1 - 0.04, p1.rz + ep, p1.dz],
        [p1.rx, y1, p1.rz, p1.dz]
      ], { nu, fermerBas: false, fermerHaut: false });
    };
    const boule = (rx, ry, rz, x, y, z, ls = 10, hs = 8) => {
      const g = new T.SphereGeometry(1, ls, hs);
      g.scale(rx, ry, rz);
      g.translate(x, y, z);
      return g;
    };
    const pave = (sx, sy, sz, x, y, z, rx = 0, ry = 0, rz = 0) => {
      const g = new T.BoxGeometry(sx, sy, sz);
      if (rx) g.rotateX(rx);
      if (ry) g.rotateY(ry);
      if (rz) g.rotateZ(rz);
      g.translate(x, y, z);
      return g;
    };
    const cyl = (r0, r1, h, x, y, z, rx = 0, ry = 0, rz = 0, seg = 10) => {
      const g = new T.CylinderGeometry(r0, r1, h, seg);
      if (rx) g.rotateX(rx);
      if (ry) g.rotateY(ry);
      if (rz) g.rotateZ(rz);
      g.translate(x, y, z);
      return g;
    };
    const capucheDos = (profil, l2 = 1.18, h = 0.72, p = 0.75) => {
      const y = 9.95, zb = zDerriere(profil, y, 0);
      return [boule(l2, h, p, 0, y, zb - p * 0.35, 12, 8), boule(l2 * 0.82, h * 0.6, p * 0.7, 0, y + 0.35, zb - p * 0.12, 10, 8)];
    };
    const assembler = (nom, pieces, opt = {}) => {
      const sc = new T.Group();
      sc.name = nom;
      const os = {}, bones = SQ_HIVER.map(([n, par, x, y], i) => {
        const b = new T.Bone();
        b.name = n;
        b.position.set(x, y, 0);
        (os[n] = b).userData.i = i;
        (par ? os[par] : sc).add(b);
        return b;
      });
      sc.updateMatrixWorld(true);
      const sq = new T.Skeleton(bones);
      const poidsStandard = (p, sansBras) => {
        const ax = Math.abs(p.x), c = p.x > 0 ? "l" : "r";
        const wa = sansBras ? 0 : lisseH((ax - 0.78) / 1.6) * lisseH((p.y - 8.7) / 1.1);
        if (wa > 1e-4) {
          const e = lisseH((ax - 3.25) / 0.7);
          return [["chest", 1 - wa], ["arm_" + c + "1", wa * (1 - e)], ["arm_" + c + "2", wa * e]].filter(([, w]) => w > 1e-4);
        }
        if (p.y < 6.45) {
          const th = lisseH((6.45 - p.y) / 1.05), tj = lisseH((5.95 - p.y) / 1.65) * 0.46, sl = lisseH((p.x + 0.55) / 1.1);
          return [["chest", 1 - th], ["hip", th * (1 - tj)], ["foot_l1", th * tj * sl], ["foot_r1", th * tj * (1 - sl)]].filter(([, w]) => w > 1e-4);
        }
        return [["chest", 1]];
      };
      const creerMat = (coul, teint, tag) => {
        const m = new T.MeshStandardMaterial({ color: coul, name: nom + "-" + tag + (teint ? "-teint" : ""), roughness: 0.85, metalness: 0 });
        if (teint) m.userData.teintable = true;
        return m;
      };
      for (const { tag, coul, teint, geos, sansBras } of pieces) {
        if (!geos.length) continue;
        const g = fusionH(geos), P = g.attributes.position, n = P.count;
        const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), v = new T.Vector3();
        for (let i = 0; i < n; i++) {
          const ws = poidsStandard(v.fromBufferAttribute(P, i), !!sansBras);
          let som = 0;
          for (const [, w] of ws) som += w;
          ws.forEach(([o, w], k) => {
            if (k < 4) {
              si[i * 4 + k] = os[o].userData.i;
              sw[i * 4 + k] = w / (som || 1);
            }
          });
        }
        g.setAttribute("skinIndex", new T.Uint16BufferAttribute(si, 4));
        g.setAttribute("skinWeight", new T.Float32BufferAttribute(sw, 4));
        const sm = new T.SkinnedMesh(g, creerMat(coul, teint, tag));
        sm.name = nom + ":" + tag;
        sm.userData.pcvSqueletteCorps = true;
        sm.bind(sq, new T.Matrix4());
        sc.add(sm);
      }
      return { sc, nom, categorie: "haut", attache: "torse", teinte: "favorite", remplace: "haut", cache_cheveux: "aucun", ...opt };
    };
    const matelasser = (profil, nBoudins, amp) => {
      const y0 = profil[0][1], y1 = 10.45, res = [];
      for (let j = 0; j < profil.length - 1; j++) {
        const a = profil[j], b = profil[j + 1];
        const sous = a[1] < y1 ? 3 : 1;
        for (let s = 0; s < sous; s++) {
          const t = s / sous, y = a[1] + (b[1] - a[1]) * t;
          const rx = a[0] + (b[0] - a[0]) * t, rz = (a[2] ?? a[0] * 0.85) + ((b[2] ?? b[0] * 0.85) - (a[2] ?? a[0] * 0.85)) * t;
          const dz = (a[3] ?? 0.08) + ((b[3] ?? 0.08) - (a[3] ?? 0.08)) * t;
          const k = y >= y0 && y <= y1 ? 1 + amp * Math.sin((y - y0) / (y1 - y0) * nBoudins * Math.PI) ** 2 : 1;
          res.push([rx * k, y, rz * k, dz]);
        }
      }
      res.push(profil[profil.length - 1]);
      return res;
    };
    return {
      // ── 5 vêtements HOMME ──
      "pcv-hiver-h-doudoune": () => {
        const base = [[2.16, 6.72, 1.88, 0.1], [2.22, 7.6, 1.94, 0.1], [2.16, 8.8, 1.88, 0.1], [2.04, 9.9, 1.72, 0.08], [1.56, 10.55, 1.28, 0.05], [0.78, 10.95, 0.72, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const p = matelasser(base, 4, 0.09);
        const teint = [tourne(p), ...deuxManches(profilManche(0.76, 0.66, 0.55, true)), anneau(10.72, 1.06, 0.96, 0.28, 0.38, { dip: 0.22, dz: 0.04 })];
        const sombre = [anneau(6.74, 2.1, 1.82, 0.16, 0.18, { dz: 0.1 }), ...poignets(0.54)];
        for (let y = 7; y <= 10.3; y += 0.55) sombre.push(pave(0.16, 0.62, 0.14, 0, y, zDevant(p, y) + 0.04));
        sombre.push(pave(0.24, 0.32, 0.18, 0, 10.35, zDevant(p, 10.35) + 0.08));
        return assembler(trNoel("place.noel.manteau_doudoune", "Doudoune d'hiver"), [{ tag: "tissu", coul: COUL_HIVER.teint, teint: true, geos: teint }, { tag: "zip", coul: COUL_HIVER.sombre, geos: sombre }]);
      },
      "pcv-hiver-h-parka": () => {
        const p = [[2.28, 5.55, 1.94, 0.1], [2.22, 6.6, 1.88, 0.1], [2.12, 8, 1.8, 0.1], [2.04, 9.5, 1.72, 0.08], [1.55, 10.5, 1.26, 0.04], [0.78, 10.95, 0.7, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const teint = [
          tourne(p),
          ...deuxManches(profilManche(0.74, 0.63, 0.55)),
          ...capucheDos(p, 1.25, 0.74, 0.78),
          pave(0.92, 1.05, 0.28, 1.12, 6.85, zDevant(p, 6.85, 1.12) + 0.02, 0, 0.52),
          pave(0.92, 1.05, 0.28, -1.12, 6.85, zDevant(p, 6.85, -1.12) + 0.02, 0, -0.52),
          pave(0.42, 4.1, 0.16, 0, 8.2, zDevant(p, 8.2) + 0.03)
        ];
        const creme = [anneau(10.65, 1.24, 1.12, 0.42, 0.4, { dip: 0.24, dz: -0.02, fluff: 0.09 }), ...poignets(0.58, 5.22, 5.72, 0.08)];
        const bois = [9.55, 8.45, 7.35].map((y) => cyl(0.15, 0.15, 0.8, 0, y, zDevant(p, y) + 0.16, 0, 0, Math.PI / 2, 8));
        return assembler(trNoel("place.noel.manteau_parka", "Parka \xE0 fourrure"), [{ tag: "tissu", coul: COUL_HIVER.teint, teint: true, geos: teint }, { tag: "fourrure", coul: COUL_HIVER.creme, geos: creme }, { tag: "brandebourgs", coul: COUL_HIVER.bois, geos: bois }]);
      },
      "pcv-hiver-h-manteau": () => {
        const p = [[2.38, 4.55, 2.02, 0.1], [2.25, 5.8, 1.9, 0.1], [2.06, 7.6, 1.76, 0.1], [2.06, 9.4, 1.74, 0.08], [1.56, 10.5, 1.24, 0.04], [0.78, 10.95, 0.7, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const teint = [tourne(p), ...deuxManches(profilManche(0.7, 0.6, 0.52))];
        const sombre = [
          ...poignets(0.54),
          pave(0.62, 1.75, 0.2, 0.62, 9.75, zDevant(p, 9.75, 0.62) + 0.08, -0.12, 0.32, -0.34),
          pave(0.62, 1.75, 0.2, -0.62, 9.75, zDevant(p, 9.75, -0.62) + 0.08, -0.12, -0.32, 0.34),
          anneau(10.55, 1.12, 1, 0.2, 0.22, { dip: 0.32, dz: 0.02 }),
          pave(0.85, 0.26, 0.2, 1.18, 6.85, zDevant(p, 6.85, 1.18) + 0.06, 0, 0.55),
          pave(0.85, 0.26, 0.2, -1.18, 6.85, zDevant(p, 6.85, -1.18) + 0.06, 0, -0.55)
        ];
        const creme = [
          anneau(10.82, 0.88, 0.82, 0.24, 0.32, { dip: 0.12, dz: 0.02 }),
          pave(0.86, 1.05, 0.2, 0, 10.12, zDevant(p, 10.12) + 0.01, -0.18)
        ];
        const bois = [];
        for (const y of [8.7, 7.65]) for (const s of [-1, 1]) bois.push(boule(0.18, 0.18, 0.1, s * 0.46, y, zDevant(p, y, s * 0.46) + 0.08, 8, 6));
        return assembler(trNoel("place.noel.manteau_long", "Manteau long"), [{ tag: "tissu", coul: COUL_HIVER.teint, teint: true, geos: teint }, { tag: "revers", coul: COUL_HIVER.sombre, geos: sombre }, { tag: "col", coul: COUL_HIVER.creme, geos: creme }, { tag: "boutons", coul: COUL_HIVER.bois, geos: bois }]);
      },
      "pcv-hiver-h-pull": () => {
        const p = [[2.06, 6.72, 1.78, 0.1], [2.18, 7.8, 1.88, 0.1], [2.12, 9.1, 1.82, 0.1], [1.96, 10.05, 1.66, 0.08], [1.48, 10.55, 1.22, 0.04], [0.78, 10.95, 0.7, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const teint = [tourne(p), ...deuxManches(profilManche(0.72, 0.62, 0.54))];
        const creme = [
          anneau(10.82, 0.96, 0.9, 0.3, 0.38, { dip: 0.12, dz: 0.02 }),
          bande(p, 8.95, 9.8, 0.08),
          anneau(6.8, 2.04, 1.76, 0.2, 0.22, { dz: 0.1 }),
          ...poignets(0.56)
        ];
        const sombre = [-0.82, 0, 0.82].map((x) => {
          const g = new T.OctahedronGeometry(0.24, 0);
          g.scale(1, 1.1, 0.35);
          g.rotateY(x * 0.42);
          g.translate(x, 9.38, zDevant(p, 9.38, x) + 0.1);
          return g;
        });
        return assembler(trNoel("place.noel.manteau_pull", "Pull tricot\xE9"), [{ tag: "tissu", coul: COUL_HIVER.teint, teint: true, geos: teint }, { tag: "laine", coul: COUL_HIVER.creme, geos: creme }, { tag: "motif", coul: COUL_HIVER.sombre, geos: sombre }]);
      },
      "pcv-hiver-h-sweat": () => {
        const p = [[2.04, 6.68, 1.78, 0.1], [2.2, 7.85, 1.9, 0.1], [2.14, 9.2, 1.84, 0.1], [2, 10.05, 1.68, 0.08], [1.5, 10.55, 1.24, 0.04], [0.78, 10.95, 0.7, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const teint = [
          tourne(p),
          ...deuxManches(profilManche(0.74, 0.64, 0.54)),
          ...capucheDos(p, 1.32, 0.8, 0.85),
          pave(1.85, 1.08, 0.32, 0, 7.75, zDevant(p, 7.75) + 0.05)
        ];
        const creme = [
          anneau(10.65, 1.02, 0.94, 0.18, 0.22, { dip: 0.22, dz: 0.02 }),
          anneau(6.74, 2.02, 1.76, 0.18, 0.22, { dz: 0.1 }),
          ...poignets(0.54)
        ];
        for (const s of [-1, 1]) {
          const z1 = zDevant(p, 9.5, s * 0.42) + 0.12;
          creme.push(cyl(0.07, 0.07, 1.35, s * 0.42, 9.55, z1, -0.08, 0, s * 0.05, 6), boule(0.11, 0.12, 0.11, s * 0.46, 8.85, z1 + 0.06, 6, 6));
        }
        return assembler(trNoel("place.noel.manteau_sweat", "Sweat \xE0 capuche"), [{ tag: "tissu", coul: COUL_HIVER.teint, teint: true, geos: teint }, { tag: "details", coul: COUL_HIVER.creme, geos: creme }]);
      },
      // ── 5 vêtements FEMME (descendent au moins jusqu'à y = 4,6 pour couvrir legs_f) ──
      "pcv-hiver-f-manteau-evase": () => {
        const p = [[2.72, 4.4, 2.34, 0.12], [2.52, 5.4, 2.16, 0.12], [2.14, 6.75, 1.84, 0.1], [1.78, 8.05, 1.54, 0.1], [1.76, 9.35, 1.5, 0.08], [1.44, 10.4, 1.18, 0.04], [0.76, 10.92, 0.68, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const teint = [tourne(p), ...deuxManches(profilManche(0.66, 0.56, 0.48))];
        const creme = [
          anneau(10.55, 1.24, 1.12, 0.35, 0.34, { dip: 0.24, dz: 0.02, fluff: 0.09 }),
          anneau(4.48, 2.74, 2.36, 0.24, 0.28, { dz: 0.12, fluff: 0.07 }),
          ...poignets(0.54, 5.2, 5.72, 0.08)
        ];
        const sombre = [9.55, 8.65, 7.75].map((y) => boule(0.18, 0.18, 0.11, 0, y, zDevant(p, y) + 0.08, 8, 6));
        return assembler(trNoel("place.noel.manteau_evase", "Manteau \xE9vas\xE9"), [{ tag: "tissu", coul: COUL_HIVER.teint, teint: true, geos: teint }, { tag: "fourrure", coul: COUL_HIVER.creme, geos: creme }, { tag: "boutons", coul: COUL_HIVER.sombre, geos: sombre }]);
      },
      "pcv-hiver-f-cape": () => {
        const jupe = [[2.56, 4.6, 2.2, 0.1], [2.28, 5.8, 1.96, 0.1], [1.9, 7.3, 1.64, 0.1], [1.74, 8.8, 1.48, 0.08]];
        const cape = [[2.72, 7.48, 2.28, 0.1], [2.42, 8.5, 2.04, 0.08], [2.02, 9.55, 1.7, 0.06], [1.54, 10.4, 1.26, 0.04], [0.78, 10.92, 0.7, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const teint = [tourne(jupe, { fermerHaut: false }), tourne(cape)];
        const creme = [
          ...deuxManches(profilManche(0.56, 0.48, 0.44)),
          anneau(10.65, 1.14, 1.04, 0.28, 0.28, { dip: 0.22, dz: 0.04 }),
          anneau(7.52, 2.74, 2.3, 0.17, 0.19, { dz: 0.1 }),
          anneau(4.65, 2.56, 2.2, 0.14, 0.16, { dz: 0.1 })
        ];
        const zb = zDevant(cape, 10.12) + 0.12;
        const or = [boule(0.34, 0.22, 0.14, -0.34, 10.12, zb, 8, 6), boule(0.34, 0.22, 0.14, 0.34, 10.12, zb, 8, 6), boule(0.18, 0.2, 0.18, 0, 10.12, zb + 0.06, 8, 6)];
        return assembler(trNoel("place.noel.manteau_cape", "Cape d'hiver"), [
          { tag: "cape", coul: COUL_HIVER.teint, teint: true, geos: teint, sansBras: true },
          { tag: "manches", coul: COUL_HIVER.creme, geos: creme },
          { tag: "fermoir", coul: COUL_HIVER.or, geos: or, sansBras: true }
        ]);
      },
      "pcv-hiver-f-doudoune": () => {
        const base = [[2.48, 4.65, 2.14, 0.1], [2.32, 5.9, 1.98, 0.1], [1.86, 7.75, 1.6, 0.1], [1.94, 9.35, 1.64, 0.08], [1.48, 10.45, 1.22, 0.04], [0.78, 10.92, 0.7, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const p = matelasser(base, 5, 0.085);
        const teint = [tourne(p), ...deuxManches(profilManche(0.72, 0.62, 0.52, true))];
        const creme = [anneau(10.68, 1.1, 1, 0.3, 0.36, { dip: 0.22, dz: 0.02, fluff: 0.06 })];
        const sombre = [bande(p, 7.55, 8.05, 0.1), ...poignets(0.52)];
        for (let y = 5; y <= 10.2; y += 0.65) sombre.push(pave(0.14, 0.7, 0.12, 0, y, zDevant(p, y) + 0.04));
        const or = [pave(0.48, 0.54, 0.2, 0, 7.8, zDevant(p, 7.8) + 0.14)];
        return assembler(trNoel("place.noel.manteau_doudoune_f", "Doudoune cintr\xE9e"), [{ tag: "tissu", coul: COUL_HIVER.teint, teint: true, geos: teint }, { tag: "col", coul: COUL_HIVER.creme, geos: creme }, { tag: "ceinture", coul: COUL_HIVER.sombre, geos: sombre }, { tag: "boucle", coul: COUL_HIVER.or, geos: or }]);
      },
      "pcv-hiver-f-duffle": () => {
        const p = [[2.58, 4.55, 2.2, 0.12], [2.36, 5.8, 2.02, 0.1], [2.04, 7.45, 1.74, 0.1], [1.88, 9.3, 1.6, 0.08], [1.48, 10.45, 1.2, 0.04], [0.78, 10.92, 0.7, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const teint = [
          tourne(p),
          ...deuxManches(profilManche(0.68, 0.58, 0.5)),
          ...capucheDos(p, 1.2, 0.72, 0.76),
          pave(0.84, 0.95, 0.26, 1.12, 6.2, zDevant(p, 6.2, 1.12) + 0.02, 0, 0.52),
          pave(0.84, 0.95, 0.26, -1.12, 6.2, zDevant(p, 6.2, -1.12) + 0.02, 0, -0.52)
        ];
        const creme = [anneau(10.6, 1.14, 1.04, 0.26, 0.26, { dip: 0.22, dz: -0.02 }), ...poignets(0.52)];
        const bois = [];
        for (const y of [9.45, 8.4, 7.35]) {
          const z = zDevant(p, y) + 0.1;
          creme.push(pave(1.25, 0.14, 0.12, 0, y, z));
          bois.push(cyl(0.13, 0.13, 0.66, 0, y, z + 0.09, 0, 0, Math.PI / 2, 8));
        }
        return assembler(trNoel("place.noel.manteau_duffle", "Duffle-coat"), [{ tag: "tissu", coul: COUL_HIVER.teint, teint: true, geos: teint }, { tag: "cordons", coul: COUL_HIVER.creme, geos: creme }, { tag: "brandebourgs", coul: COUL_HIVER.bois, geos: bois }]);
      },
      "pcv-hiver-f-robe-pull": () => {
        const p = [[2.58, 4.6, 2.2, 0.1], [2.36, 5.7, 2.02, 0.1], [1.94, 7.25, 1.66, 0.1], [1.8, 8.85, 1.54, 0.08], [1.46, 10.35, 1.2, 0.04], [0.78, 10.92, 0.7, 0], [0.54, 11.2, 0.52, 0], [0.48, 11.85, 0.48, 0]];
        const teint = [tourne(p), ...deuxManches(profilManche(0.66, 0.56, 0.48))];
        const creme = [
          anneau(10.62, 1.22, 1.14, 0.38, 0.4, { dip: 0.18, dz: 0.05 }),
          pave(0.7, 1.95, 0.22, 0.58, 9.3, zDevant(p, 9.3, 0.58) + 0.14, -0.16, 0.28, -0.12),
          pave(0.62, 0.22, 0.18, 0.72, 8.2, zDevant(p, 8.2, 0.72) + 0.16, -0.16, 0.28, -0.12),
          bande(p, 5.3, 5.85, 0.07),
          anneau(4.68, 2.58, 2.2, 0.18, 0.2, { dz: 0.1 }),
          ...poignets(0.52)
        ];
        return assembler(trNoel("place.noel.manteau_robe_pull", "Robe-pull \xE0 \xE9charpe"), [{ tag: "tissu", coul: COUL_HIVER.teint, teint: true, geos: teint }, { tag: "echarpe", coul: COUL_HIVER.creme, geos: creme }]);
      }
    };
  };
  let fabriquesHiver = null;
  const inscrireHorsCatalogue = (id, fabrique) => {
    const G = window.__pcvGardeRobe;
    if (!G?.prets || G.prets.has(id)) return G;
    const { sc, ...champs } = fabrique(), article = Object.freeze({
      id,
      fichier: "(fabriqu\xE9)",
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      echelle: 1,
      teinte: null,
      cache_cheveux: "aucun",
      remplace: null,
      auteur: "SteamU",
      source: "",
      recette: null,
      ...champs
    }), r = { article, gltf: { scene: sc } };
    G.horsCatalogue.set(id, { dossier: "noel", article });
    G.prets.set(id, r);
    G.modeles?.set(id, Promise.resolve(r));
    return G;
  };
  const preparerVetementsHiver = (T = window.THREE) => {
    const G = window.__pcvGardeRobe;
    if (!T || !G?.prets) return null;
    if (!fabriquesHiver) fabriquesHiver = fabriquerVetementsHiver(T);
    for (const id of VETEMENTS_HIVER_TOUS) inscrireHorsCatalogue(id, fabriquesHiver[id]);
    return G;
  };
  inscrireCadeauxGardeRobe();
  const installer = (C) => {
    const { T, scene } = C;
    const E = window.__pcvEvenements;
    const date = () => E?.maintenant?.() || /* @__PURE__ */ new Date();
    const saisonCourante = () => E?.saison(date()) || "noel";
    let saisonConstruite = null;
    const fonteU = { value: 0 }, fonteActive = { value: false }, fonteOmbre = { value: new T.Vector3() }, sapinSol = { value: new T.Vector3() };
    let variante = "", g = null, flocons = null, bonnets = null, lueurs = null, givre = null, temps = 0, relu = 0, etatPortail = "";
    const jetables = [];
    const garder = (x) => {
      jetables.push(x);
      return x;
    };
    const hasard = (graine) => () => {
      graine = graine * 1664525 + 1013904223 >>> 0;
      return graine / 2 ** 32;
    };
    const M4 = (x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, ry = 0, rx = 0, rz = 0) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, "YXZ")), new T.Vector3(sx, sy, sz));
    const lambert = (o = {}) => garder(C.auMonde(new T.MeshLambertMaterial({ vertexColors: true, ...o })));
    const phong = (o = {}) => garder(C.auMonde(new T.MeshPhongMaterial({ vertexColors: true, ...o })));
    const NEIGE_SOL = { couleur: 14673390, chaud: [1, 0.975, 0.93], froid: [0.7, 0.79, 0.95] };
    const SOUS_SAPIN = { rPente0: 0.66, rNu: 0.76, rBord: 0.96, rPente: 1.56 };
    const neigeMatiere = () => {
      const m = lambert({ color: NEIGE_SOL.couleur, vertexColors: false }), avant = m.onBeforeCompile;
      m.onBeforeCompile = (s, r) => {
        avant(s, r);
        const u = manteauM.userData.u;
        Object.assign(s.uniforms, { tLum: u.tLum, kLum: u.kLum, nuitT: u.nuitT });
        s.vertexShader = s.vertexShader.replace("void main() {", "varying vec3 pcvNeigeP, pcvNeigeN;\nvoid main() {").replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\npcvNeigeP = (modelMatrix * vec4(transformed, 1.)).xyz; pcvNeigeN = inverseTransformDirection(normalize(transformedNormal), viewMatrix);");
        s.fragmentShader = s.fragmentShader.replace("void main() {", `varying vec3 pcvNeigeP, pcvNeigeN; uniform sampler2D tLum; uniform float kLum, nuitT;
          void main() {`).replace("#include <color_fragment>", `#include <color_fragment>
          float k = clamp((dot(normalize(pcvNeigeN), normalize(vec3(-.5, 1., .9))) - .3) / .3, 0., 1.);
          diffuseColor.rgb *= mix(vec3(${NEIGE_SOL.froid.join(",")}), vec3(${NEIGE_SOL.chaud.join(",")}), k);`);
        neigeRelief(s, "pcvNeigeP");
        neigeGrain(s, "pcvNeigeP");
        neigeLumiere(s, "pcvNeigeP.xz");
      };
      m.customProgramCacheKey = () => "pcv-neige-objet-1212";
      return m;
    };
    const RELIEF_RAPIDE = { taille: 512, periode: 64 };
    let reliefRapide = null;
    const preparerReliefRapide = () => {
      if (reliefRapide) return reliefRapide;
      const N = RELIEF_RAPIDE.taille, periode = RELIEF_RAPIDE.periode, donnees = new Uint8Array(N * N * 4), r = hasard(37), grille = Float32Array.from({ length: periode * periode }, r);
      const at = (a, b) => grille[b % periode * periode + a % periode];
      const echantillonRelief = (x, y) => {
        const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
        return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v;
      };
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const u = (x + 0.5) * periode / N, v = (y + 0.5) * periode / N, n = echantillonRelief(u, v), i = (y * N + x) * 4;
        donnees[i] = Math.round(127.5 * (1 + n - echantillonRelief(u + 0.25, v)));
        donnees[i + 1] = Math.round(127.5 * (1 + n - echantillonRelief(u, v + 0.25)));
        donnees[i + 3] = 255;
      }
      reliefRapide = new T.DataTexture(donnees, N, N);
      reliefRapide.wrapS = reliefRapide.wrapT = T.RepeatWrapping;
      reliefRapide.minFilter = reliefRapide.magFilter = T.LinearFilter;
      reliefRapide.needsUpdate = true;
      return reliefRapide;
    };
    const neigeRelief = (s, p, pente = "vec2(0.)", rapide = false) => {
      s.fragmentShader = s.fragmentShader.replace("void main() {", `          float pcvNH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float pcvNV(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
            return mix(mix(pcvNH(i), pcvNH(i + vec2(1., 0.)), f.x), mix(pcvNH(i + vec2(0., 1.)), pcvNH(i + vec2(1., 1.)), f.x), f.y); }
void main() {`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
            { // (11/12, l'auteur) aucune normale issue de l\u2019ancienne couverture \xE0 seuil.
              float pres = 1. - smoothstep(26., 40., length(cameraPosition - ${p}));   // (le d\xE9tail s'efface au length(cameraPosition - ${p}) : jamais de moir\xE9)
              // la poudreuse : un micro-relief doux (deux \xE9chelles de bosses), et les rides du vent
              mat2 R1 = mat2(.8, .6, -.6, .8), R2 = mat2(.39, -.92, .92, .39);
              vec2 a1 = R1 * (${p}.xz) * 1.3, a2 = R2 * (${p}.xz) * 4.1 + 17.3, a3 = R1 * R2 * (${p}.xz) * 11.7 - 5.1;
              vec2 m1 = ${rapide ? "traceRapide > .5 ? texture2D(tRelief, a1 / " + RELIEF_RAPIDE.periode.toFixed(1) + ").rg * 2. - 1. : " : ""}vec2(pcvNV(a1) - pcvNV(a1 + vec2(.25, 0.)), pcvNV(a1) - pcvNV(a1 + vec2(0., .25)));
              vec2 m2 = ${rapide ? "traceRapide > .5 ? texture2D(tRelief, a2 / " + RELIEF_RAPIDE.periode.toFixed(1) + ").rg * 2. - 1. : " : ""}vec2(pcvNV(a2) - pcvNV(a2 + vec2(.25, 0.)), pcvNV(a2) - pcvNV(a2 + vec2(0., .25)));
              vec2 m3 = ${rapide ? "traceRapide > .5 ? texture2D(tRelief, a3 / " + RELIEF_RAPIDE.periode.toFixed(1) + ").rg * 2. - 1. : " : ""}vec2(pcvNV(a3) - pcvNV(a3 + vec2(.25, 0.)), pcvNV(a3) - pcvNV(a3 + vec2(0., .25)));
              vec2 relief = m1 * .35 * pres + m2 * .18 * (1. - smoothstep(14., 26., length(cameraPosition - ${p}))) + m3 * .08 * (1. - smoothstep(7., 14., length(cameraPosition - ${p})));
              vec2 pente = ${pente}; pente *= min(1., .7 / max(length(pente), 1e-4));   // (10/12, l'auteur : \xAB un halo noir, comme de l'eau \xBB) pente born\xE9e : plus de trait sombre au bord des creux
              normal = normalize(normal + (viewMatrix * vec4(pente.x + relief.x, 0., pente.y + relief.y, 0.)).xyz); }`);
    };
    const neigeGrain = (s, p) => {
      s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      diffuseColor.rgb *= (.975 + .05 * pcvNV(mat2(.8, .6, -.6, .8) * ${p}.xz * .13 + 3.7)) * (.97 + .06 * fract(sin(dot(floor(${p} * 70.), vec3(127.1, 311.7, 74.7))) * 43758.5453));`);
    };
    const neigeLumiere = (s, xz) => {
      s.fragmentShader = s.fragmentShader.replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
      if (kLum > 0.) { vec3 lum = min(texture2D(tLum, vec2(.5 + ${xz}.x / 140., .5 - ${xz}.y / 140.)).rgb * kLum, vec3(3.));
        float nu = clamp(dot(normal, normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz)), 0., 1.); vec3 k = mix(vec3(1.), lum, nu * nu);
        reflectedLight.directDiffuse *= k; reflectedLight.indirectDiffuse *= k; }`);
    };
    const fondre = (pieces) => {
      const pos = [], nor = [], col = [], c = new T.Color();
      for (const [geo, couleur, m, ombre] of pieces) {
        const gg = geo.index ? geo.toNonIndexed() : geo.clone();
        gg.applyMatrix4(m);
        c.set(couleur);
        if (m.determinant() < 0) {
          const p2 = gg.attributes.position.array;
          for (let i = 0; i < p2.length; i += 9) for (let k = 0; k < 3; k++) [p2[i + 3 + k], p2[i + 6 + k]] = [p2[i + 6 + k], p2[i + 3 + k]];
          gg.computeVertexNormals();
        }
        const p = gg.attributes.position, n = gg.attributes.normal;
        for (let i = 0; i < p.count; i++) {
          pos.push(p.getX(i), p.getY(i), p.getZ(i));
          nor.push(n.getX(i), n.getY(i), n.getZ(i));
          const k = ombre ? Math.min(1, Math.pow(Math.max(0, 1 - n.getY(i)), 1.4) * 0.85) : 0;
          col.push(c.r + (BLEU.r - c.r) * k, c.g + (BLEU.g - c.g) * k, c.b + (BLEU.b - c.b) * k);
        }
        gg.dispose();
      }
      const out = new T.BufferGeometry();
      out.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      out.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
      out.setAttribute("color", new T.Float32BufferAttribute(col, 3));
      out.computeBoundingSphere();
      return garder(out);
    };
    const maillage = (pieces, m) => {
      const x = new T.Mesh(fondre(pieces), m);
      x.raycast = () => {
      };
      return x;
    };
    const NEIGE = 15857147, NEIGE_BLEU = 15003128, BLEU = new T.Color(12176870);
    let obs = [];
    const solide = (x, z, r) => {
      const o = { p: new T.Vector3(x, 0, z), r }, s = arbre?.corps, d = s ? s.p.distanceTo(o.p) : 0;
      if (s && d < s.r + r) {
        if (d + r > s.r) {
          s.r = d + r;
          degager();
        }
        return s;
      }
      C.obstacles.push(o);
      obs.push(o);
      return o;
    };
    const P0 = C.local(0, 0), devant = C.local(0, 5);
    const loinDuPortail = (x, z, r) => Math.hypot(x - P0.x, z - P0.z) > 4.4 + r && Math.hypot(x - devant.x, z - devant.z) > 2.8 + r;
    const ellipse = (k, a) => [C.rx * k * Math.sin(a), C.rz * k * Math.cos(a) + 0.6];
    const LARGE = { x: -65, z: -50, l: 130, p: 100 };
    const ZONE = { x: -27, z: -16, l: 50, p: 37 }, RT_L = 2048, RT_H = Math.round(RT_L * ZONE.p / ZONE.l);
    const relief = JSON.parse(JSON.stringify(window.__pcvNoelScenes.relief));
    relief.chemin = { x: devant.x, z: devant.z, x2: 0, z2: 0.9, r: 0.75 };
    const pointChemin = (t) => {
      const ch = relief.chemin, dx2 = ch.x2 - ch.x, dz = ch.z2 - ch.z, l2 = Math.hypot(dx2, dz), q = Math.sin(t * Math.PI * 2) * 0.65;
      return [ch.x + dx2 * t - dz / l2 * q, ch.z + dz * t + dx2 / l2 * q];
    };
    const cheminPoints = Array.from({ length: 33 }, (_, i) => pointChemin(i / 32));
    const TRACE = { mince: 0.045, max: 3, bourrelet: 0.04, rayon: 0.62, largeurSillon: 0.3, paroi: 0.4, tampon: 3.4, bordMax: 1.4, bordPas: 0.11, bordSillon: 0.48, epais: 0.143, seuil: 0.07, solNu: 4e-3, seuilMince: 1.35, loin: 0.45 };
    const forceTrace = (v) => Number.isFinite(v) ? Math.max(0, Math.min(TRACE.max, v)) : 0;
    const LIRE_TRACE = `vec4 lireTrace(vec4 t) { return vec4(t.r >= 0. ? min(t.r, 1.) : 0., t.g >= 0. ? min(t.g, 1.) : 0., t.b >= 0. ? min(t.b, 1.) : 0., t.a >= 0. ? min(t.a, 1.) : 0.) * ${TRACE.max.toFixed(1)}; }`;
    const ECONOMIES = [
      { trace: 0, miroir: 0.2, flocons: 1, grille: 512, aura: false },
      { trace: 0, miroir: 0.2, flocons: 1, grille: 384, aura: false },
      { trace: 1 / 30, miroir: 0.3, flocons: 0.7, grille: 256, aura: false },
      { trace: 1 / 12, miroir: 0.4, flocons: 0.45, grille: 192, aura: true },
      { trace: 1 / 10, miroir: 0.5, flocons: 0.25, grille: 128, aura: true }
    ];
    const REFERENCE_BASSE = { trace: 0, miroir: 0.2, flocons: 1, grille: 256, aura: false };
    const economie = () => {
      const p = Math.min(4, Math.max(0, C.palierQualite?.() || 0));
      return (C.limiteTdp?.() ?? 0) >= 15 && p >= 2 ? REFERENCE_BASSE : ECONOMIES[p];
    };
    let traces = null;
    const preparerTraces = () => {
      if (traces) return traces;
      const r = C.rendu();
      if (!r) return null;
      const gl2 = r.capabilities.isWebGL2, flottant = gl2 && r.extensions.has("EXT_color_buffer_float"), plein = flottant && r.extensions.has("EXT_float_blend"), rt = new T.WebGLRenderTarget(RT_L, RT_H, { format: T.RGBAFormat, type: plein ? T.FloatType : flottant ? T.HalfFloatType : T.UnsignedByteType, depthBuffer: false, stencilBuffer: false });
      const cam = new T.OrthographicCamera(0, ZONE.l, ZONE.p, 0, -1, 1), sc = new T.Scene(), N = 512;
      const rt2 = new T.WebGLRenderTarget(1024, 788, { format: T.RGBAFormat, type: plein ? T.FloatType : flottant ? T.HalfFloatType : T.UnsignedByteType, depthBuffer: false, stencilBuffer: false });
      const cam2 = new T.OrthographicCamera(LARGE.x - ZONE.x, LARGE.x - ZONE.x + LARGE.l, LARGE.z - ZONE.z + LARGE.p, LARGE.z - ZONE.z, -1, 1);
      const geo = new T.PlaneGeometry(1, 1), forme = new T.InstancedBufferAttribute(new Float32Array(N), 1), force = new T.InstancedBufferAttribute(new Float32Array(N), 1);
      const bord = new T.InstancedBufferAttribute(new Float32Array(N), 1), canal = new T.InstancedBufferAttribute(new Float32Array(N), 1);
      geo.setAttribute("bord", bord);
      geo.setAttribute("forme", forme);
      geo.setAttribute("force", force);
      geo.setAttribute("canal", canal);
      const tampons = new T.InstancedMesh(geo, new T.ShaderMaterial({
        depthTest: false,
        depthWrite: false,
        blending: T.CustomBlending,
        blendEquation: T.MaxEquation,
        blendSrc: T.OneFactor,
        blendDst: T.OneFactor,
        vertexShader: "attribute float forme, force, bord, canal; varying vec2 vU; varying float vF, vP, vB, vC; void main() { vU = uv * 2. - 1.; vF = forme; vP = force; vB = bord; vC = canal; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",
        fragmentShader: `varying vec2 vU; varying float vF, vP, vB, vC;
          float smin(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
          float smax(float a, float b, float k) { return -smin(-a, -b, k); }
          // distance au bord de la forme (n\xE9gative dedans), avec la place de la l\xE8vre
          float sdf(vec2 u) { u *= ${TRACE.tampon};
            if (vF < .5) { // (12/12, l'auteur) semelle de Mii gauche/droite en miroir : avant-pied galb\xE9, vo\xFBte interne l\xE9g\xE8re, talon net
              float cote = vF > .12 ? 1. : -1., x = u.x * cote;
              float a = length(vec2((x + .05) * .92, (u.y - .28) * 1.24)) - .64, b = length(vec2((x - .03) * 1.22, (u.y + .48) * 1.56)) - .5;
              float s = smin(a, b, .22), voute = length(vec2((x - .68) * 1.35, (u.y + .10) * 1.85)) - .33;
              return smax(s, -voute, .08); }
            // (11/12, l'auteur) balayage continu du Mii : une capsule, sans intersections de tampons ronds en festons.
            if (vF > 2.5) { float a = vF - 3.; return length(vec2(u.x, max(0., abs(u.y) * a - (a - 1.) * ${TRACE.rayon}))) - ${TRACE.rayon}; }
            if (vF < 1.5) return length(u) - ${TRACE.rayon};   // (le doigt)
            vec2 c = vec2(.17, -.48); float f = min(length((u - c) * vec2(1., .9)), length((u - c * vec2(-1., 1.)) * vec2(1., .9))) - .3;   // (l'assise : fesses et deux jambes allong\xE9es)
            vec2 a = vec2(.2, -.2), b = vec2(.24, .82), pa = vec2(abs(u.x), u.y) - a, ba = b - a; float j = length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0., 1.)) - .14;
            return smin(f, j, .18); }
          void main() { float d = sdf(vU), creux = 1. - smoothstep(-vB, vB, d), levre = exp(-pow((d - vB) / max(.1, vB * .5), 2.)) * (vF > 1.5 && vF < 2.5 ? .5 : 1.);
            vec2 val = clamp(vec2(creux, levre) * vP / ${TRACE.max.toFixed(1)}, 0., 1.);
            gl_FragColor = vC < .5 ? vec4(val, 0., 0.) : vec4(0., 0., val); }`
      }), N);
      tampons.frustumCulled = false;
      tampons.count = 0;
      const geo2 = geo.clone(), forme2 = new T.InstancedBufferAttribute(new Float32Array(N), 1), force2 = new T.InstancedBufferAttribute(new Float32Array(N), 1);
      const bord2 = new T.InstancedBufferAttribute(new Float32Array(N), 1), canal2 = new T.InstancedBufferAttribute(new Float32Array(N), 1);
      geo2.setAttribute("bord", bord2);
      geo2.setAttribute("forme", forme2);
      geo2.setAttribute("force", force2);
      geo2.setAttribute("canal", canal2);
      const efface = new T.InstancedMesh(geo2, new T.ShaderMaterial({
        depthTest: false,
        depthWrite: false,
        blending: T.CustomBlending,
        blendEquation: T.AddEquation,
        blendSrc: T.ZeroFactor,
        blendDst: T.OneMinusSrcColorFactor,
        vertexShader: "attribute float bord; varying vec2 vU; varying float vB; void main() { vU = uv * 2. - 1.; vB = bord; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",
        fragmentShader: `varying vec2 vU; varying float vB; void main() { float d = length(vU * ${TRACE.tampon}) - ${TRACE.rayon}, c = 1. - smoothstep(-vB, vB, d); gl_FragColor = vec4(0., 0., c, c); }`
      }), N);
      efface.frustumCulled = false;
      efface.count = 0;
      sc.add(efface);
      sc.add(tampons);
      const cumul = new T.InstancedMesh(geo2, tampons.material.clone(), N);
      cumul.material.blendEquation = T.AddEquation;
      cumul.material.blendDst = T.OneMinusSrcColorFactor;
      cumul.frustumCulled = false;
      cumul.count = 0;
      sc.add(cumul);
      let n2 = 0, nC = 0;
      const ajouts = [], lissages = [];
      const COMBLE = 1 / 120, pasComble = plein ? 0 : flottant ? 0.1 : 1, sc2 = new T.Scene(), voile = new T.Mesh(new T.PlaneGeometry(LARGE.l * 1.1, LARGE.p * 1.1), new T.MeshBasicMaterial({
        color: new T.Color(0, 0, 0),
        opacity: 0,
        depthTest: false,
        depthWrite: false,
        blending: T.CustomBlending,
        blendEquation: flottant ? T.AddEquation : T.ReverseSubtractEquation,
        blendSrc: flottant ? T.ZeroFactor : T.OneFactor,
        blendDst: flottant ? T.OneMinusSrcColorFactor : T.OneFactor
      }));
      const combler = (dt) => flottant ? -Math.expm1(-COMBLE * traces.acceleration * dt) : COMBLE * traces.acceleration * dt / TRACE.max;
      const reglerVoile = (dt) => {
        const k = combler(dt);
        voile.material.color.setScalar(k);
        voile.material.opacity = k;
      };
      voile.position.set(LARGE.x - ZONE.x + LARGE.l / 2, LARGE.z - ZONE.z + LARGE.p / 2, 0);
      sc2.add(voile);
      const centreVoile = voile.position.clone(), BANDES = 4, attente = new Float32Array(BANDES);
      let bande = 0;
      sc.userData.pcvTraces = sc2.userData.pcvTraces = true;
      const dessiner = (s, seule) => {
        const avant = r.getRenderTarget(), auto = r.autoClear;
        r.autoClear = false;
        if (seule !== rt2) {
          r.setRenderTarget(rt);
          r.render(s, cam);
        }
        if (seule !== rt) {
          r.setRenderTarget(rt2);
          r.render(s, cam2);
        }
        r.setRenderTarget(avant);
        r.autoClear = auto;
      };
      for (const x of [rt, rt2]) {
        const avant = r.getRenderTarget(), c = new T.Color();
        r.getClearColor(c);
        const a = r.getClearAlpha();
        r.setRenderTarget(x);
        r.setClearColor(0, 0);
        r.clear(true, false, false);
        r.setClearColor(c, a);
        r.setRenderTarget(avant);
      }
      const m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), s3 = new T.Vector3(), p3 = new T.Vector3();
      let n = 0, comble = 0, horloge = 0, delaiTrace = 0;
      const appuis = [], permanentsAnnee = [];
      const poser = (a, k) => {
        if (n >= N) return;
        m.compose(p3.set(a.x - ZONE.x, a.z - ZONE.z, 0), q.setFromEuler(e.set(0, 0, -a.cap)), s3.set(a.la, a.lg, 1));
        tampons.setMatrixAt(n, m.scale(s3.set(TRACE.tampon, TRACE.tampon, 1)));
        bord.setX(n, a.f < 0.5 ? TRACE.bordPas : a.f > 2.5 ? TRACE.bordSillon : Math.min(TRACE.bordMax, TRACE.paroi / a.la));
        forme.setX(n, a.f);
        force.setX(n, forceTrace(a.prof * k));
        canal.setX(n, a.canal ?? 1);
        n++;
      };
      const attributsTampons = [tampons.instanceMatrix, bord, forme, force, canal], attributsCumul = [forme2, force2, canal2];
      const marquer = (at, count) => {
        if (!count) return;
        at.updateRange.offset = 0;
        at.updateRange.count = count * at.itemSize;
        at.needsUpdate = true;
      };
      return traces = {
        rt,
        rt2,
        acceleration: 1,
        plein,
        // un tampon au point (x, z) : longueur, largeur, cap, forme, profondeur, duree, canal (0 = doigt RG, 1 = Mii BA)
        tampon: (x, z, lg, la, cap, f, prof, duree = 0, c = 1) => {
          appuis.push({ x, z, lg, la, cap, f, prof, t0: horloge, duree, canal: c });
        },
        // un tampon qui s'ajoute à ce qui est là (le doigt) : efface les anciens pas (BA) et creuse/repousse (RG)
        creuser: (x, z, lg, la, prof) => {
          if (ajouts.length < N) ajouts.push({ x, z, lg, la, prof });
        },
        // (12/12 soir, l'auteur) lisser les empreintes Mii (BA) d'une zone avant les anges dans la neige
        lisser: (x, z, r2) => {
          if (lissages.length < N) lissages.push({ x, z, r: r2 });
        },
        // (11/12, l'auteur) exception limitée aux pas des chiffres du 1/01, jamais aux autres empreintes.
        annee: (x, z) => {
          const d = date();
          if (d.getMonth() !== 0 || d.getDate() !== 1 || permanentsAnnee.length >= 300) return;
          const a = { x, z, lg: 0.38, la: 0.38, cap: 0, f: 1, prof: 0.7, t0: horloge, duree: 0.16, canal: 1 };
          permanentsAnnee.push(a);
          appuis.push(a);
        },
        maj: (dt) => {
          horloge += dt;
          delaiTrace += dt;
          if (delaiTrace < economie().trace && !ajouts.length && !lissages.length) return;
          dt = delaiTrace;
          delaiTrace = 0;
          let combleCetteImage = false;
          if (plein) {
            combleCetteImage = true;
            for (let i = 0; i < BANDES; i++) attente[i] += dt;
            reglerVoile(dt);
            dessiner(sc2, rt2);
            voile.scale.set(ZONE.l * 1.02 / (LARGE.l * 1.1), 1 / BANDES * ZONE.p / (LARGE.p * 1.1), 1);
            voile.position.set(ZONE.l / 2, (bande + 0.5) * ZONE.p / BANDES, 0);
            reglerVoile(attente[bande]);
            attente[bande] = 0;
            dessiner(sc2, rt);
            voile.scale.set(1, 1, 1);
            voile.position.copy(centreVoile);
            bande = (bande + 1) % BANDES;
          } else if ((comble += dt) > pasComble) {
            combleCetteImage = true;
            reglerVoile(comble);
            comble = 0;
            dessiner(sc2);
          }
          const jour = permanentsAnnee.length ? date() : null;
          if (jour && (jour.getMonth() !== 0 || jour.getDate() !== 1)) permanentsAnnee.length = 0;
          if (combleCetteImage) for (const a of permanentsAnnee) {
            const k = Math.min(1, (horloge - a.t0) / a.duree);
            poser(a, k * k * (3 - 2 * k));
          }
          for (let i = 0; i < appuis.length; i++) {
            const a = appuis[i], k = a.duree ? Math.min(1, (horloge - a.t0) / a.duree) : 1;
            poser(a, k * k * (3 - 2 * k));
            if (k >= 1) appuis.splice(i--, 1);
          }
          for (const a of ajouts) {
            m.compose(p3.set(a.x - ZONE.x, a.z - ZONE.z, 0), q.identity(), s3.set(a.la * TRACE.tampon, a.lg * TRACE.tampon, 1));
            cumul.setMatrixAt(nC, m);
            efface.setMatrixAt(n2, m);
            bord2.setX(n2, Math.min(TRACE.bordMax, TRACE.paroi / a.la));
            forme2.setX(nC, 1);
            force2.setX(nC, forceTrace(a.prof));
            canal2.setX(nC, 0);
            nC++;
            n2++;
          }
          for (const l2 of lissages) {
            if (n2 >= N) break;
            m.compose(p3.set(l2.x - ZONE.x, l2.z - ZONE.z, 0), q.identity(), s3.set(l2.r * 2 * TRACE.tampon, l2.r * 2 * TRACE.tampon, 1));
            efface.setMatrixAt(n2, m);
            bord2.setX(n2, 0.35);
            n2++;
          }
          ajouts.length = 0;
          lissages.length = 0;
          if (!n && !n2) return;
          tampons.count = n;
          cumul.count = nC;
          efface.count = n2;
          for (const at of attributsTampons) marquer(at, n);
          marquer(cumul.instanceMatrix, nC);
          marquer(efface.instanceMatrix, n2);
          marquer(bord2, n2);
          for (const at of attributsCumul) marquer(at, nC);
          dessiner(sc);
          n = n2 = nC = 0;
        },
        liberer: () => {
          rt.dispose();
          rt2.dispose();
          geo.dispose();
          geo2.dispose();
          tampons.material.dispose();
          cumul.material.dispose();
          efface.material.dispose();
          voile.geometry.dispose();
          voile.material.dispose();
          traces = null;
        }
      };
    };
    const preparerMiroir = () => {
      const r = C.rendu(), gl = r?.getContext();
      if (!traces || !gl?.fenceSync) return null;
      const W = 512, H = Math.round(W * LARGE.p / LARGE.l), rt = new T.WebGLRenderTarget(W, H, { depthBuffer: false, stencilBuffer: false }), sc = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const mat = new T.ShaderMaterial({
        uniforms: { t: { value: null } },
        depthTest: false,
        depthWrite: false,
        blending: T.NoBlending,
        vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }",
        fragmentShader: `uniform sampler2D t; varying vec2 vU; ${LIRE_TRACE} void main() { gl_FragColor = lireTrace(texture2D(t, vU)) / ${TRACE.max.toFixed(1)}; }`
      });
      const quad = new T.Mesh(new T.PlaneGeometry(2, 2), mat), buf = gl.createBuffer(), lu = new Uint8Array(W * H * 4);
      quad.frustumCulled = false;
      sc.add(quad);
      sc.userData.pcvTraces = true;
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, buf);
      gl.bufferData(gl.PIXEL_PACK_BUFFER, lu.length, gl.STREAM_READ);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      let sync = null, attente = 0, ok = false, revision = 0;
      return {
        get revision() {
          return revision;
        },
        maj: (dt) => {
          if (sync && gl.getSyncParameter(sync, gl.SYNC_STATUS) === gl.SIGNALED) {
            gl.deleteSync(sync);
            sync = null;
            gl.bindBuffer(gl.PIXEL_PACK_BUFFER, buf);
            gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, lu);
            gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
            ok = true;
            revision++;
          }
          if (sync || (attente += dt) < economie().miroir) return;
          attente = 0;
          mat.uniforms.t.value = (traces.rt2 || traces.rt).texture;
          const avant = r.getRenderTarget();
          r.setRenderTarget(rt);
          r.render(sc, cam);
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER, buf);
          gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, 0);
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
          sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush?.();
          r.setRenderTarget(avant);
        },
        lire: (x, z) => {
          const fx = (x - LARGE.x) / LARGE.l * W - 0.5, fz = (z - LARGE.z) / LARGE.p * H - 0.5;
          if (!ok || !(fx >= 0 && fz >= 0 && fx < W - 1 && fz < H - 1)) return null;
          const i = Math.floor(fx), j = Math.floor(fz), a = fx - i, b = fz - j, at = (ii, jj, c) => lu[(jj * W + ii) * 4 + c];
          const bil = (c) => ((at(i, j, c) * (1 - a) + at(i + 1, j, c) * a) * (1 - b) + (at(i, j + 1, c) * (1 - a) + at(i + 1, j + 1, c) * a) * b) * TRACE.max / 255;
          return [bil(0), bil(1), bil(2), bil(3)];
        },
        liberer: () => {
          if (sync) gl.deleteSync(sync);
          gl.deleteBuffer(buf);
          rt.dispose();
          mat.dispose();
          quad.geometry.dispose();
        }
      };
    };
    const pas = /* @__PURE__ */ new WeakMap();
    const empreinte = (x, z, lg, la, cap, forme, prof, duree = forme === 2 ? 0.55 : 0.16) => {
      if (!traces) return;
      traces.tampon(x, z, lg, la, cap, forme, prof ?? (forme === 2 ? 0.8 : 1), duree);
    };
    const v3 = new T.Vector3(), NEIGE_LOIN2 = 225;
    const sillons = /* @__PURE__ */ new WeakMap();
    const restante = (x, z, neige = neigeSous(x, z)) => {
      const [h, , c = 0] = neige, y = Math.max(0, h - 65e-4);
      const ep = EP ? Math.max(c, Math.min(y, TRACE.mince)) : Math.min(y, TRACE.mince);
      if (ep <= 0) return 0;
      const [enf, dig] = enfonce(x, z, y, ep, true);
      return Math.max(0, (ep - enf) * (1 - dig));
    };
    const profondeur = (x, z, ep = restante(x, z)) => !EP ? 0 : Math.max(0, Math.min(1, (ep - TRACE.seuil) / TRACE.epais));
    const ouvrir = (r, p, t, k) => {
      let a = sillons.get(r);
      const x = p.x + Math.sin(r.cap) * t * 0.1, z = p.z + Math.cos(r.cap) * t * 0.1, d = a ? Math.hypot(x - a.x, z - a.z) : 0;
      if (!a || d > t * 1.2) {
        sillons.set(r, { x, z });
        traces.tampon(x, z, t * TRACE.largeurSillon, t * TRACE.largeurSillon, r.cap, 4, k, 0.25);
        return;
      }
      if (d < t * 0.05) return;
      const la = t * TRACE.largeurSillon, lg = la + d / TRACE.rayon;
      traces.tampon((a.x + x) / 2, (a.z + z) / 2, lg, la, Math.atan2(x - a.x, z - a.z), 3 + lg / la, k, 0.25);
      a.x = x;
      a.z = z;
    };
    const pied = (f, droit) => {
      if (!variante) return;
      const r = f.v, t = f.taille || 1;
      if (!r || f.m.saut || f.m.enAir || f.m.horsNeige) return;
      const os = !(f.posePas > 1) && r.os?.find((b) => b.name === (droit ? "ankle_r" : "ankle_l"));
      let x, z;
      const cap = f.m.cap;
      if (os) {
        if (r.enFoule) r.ecrireOs?.();
        r.objet.updateMatrixWorld(true);
        v3.setFromMatrixPosition(os.matrixWorld);
        x = v3.x + Math.sin(cap) * t * 0.03;
        z = v3.z + Math.cos(cap) * t * 0.03;
      } else {
        const p = f.m.objet.position, s = droit ? -1 : 1;
        x = p.x + Math.cos(cap) * t * 0.085 * s;
        z = p.z - Math.sin(cap) * t * 0.085 * s;
      }
      const ep = restante(x, z), k = profondeur(x, z, ep);
      if (ep <= TRACE.solNu || k >= 1) return;
      const forcePas = Math.min(1, ep / (EP ? TRACE.seuil : TRACE.mince)) * (1 - k);
      empreinte(x, z, t * 0.25, t * 0.15, cap + (droit ? -0.07 : 0.07), droit ? 0.25 : 0, forcePas);
    };
    const contact = /* @__PURE__ */ new WeakMap(), ASSIS = /* @__PURE__ */ new Set(["assis", "assisSol"]), MARCHE = /* @__PURE__ */ new Set(["marcher", "courir"]);
    const deuxPieds = (p, cap, t, prof = 0.9) => {
      const ep = restante(p.x, p.z);
      if (ep <= TRACE.solNu) return;
      const k = Math.min(1, ep / TRACE.seuil);
      for (const s of [-1, 1]) empreinte(p.x + Math.cos(cap) * t * 0.085 * s, p.z - Math.sin(cap) * t * 0.085 * s, t * 0.25, t * 0.15, cap + (s < 0 ? -0.07 : 0.07), s < 0 ? 0.25 : 0, prof * (0.45 + 0.55 * k));
    };
    const asseoir = () => {
      for (const f of C.foule() || []) {
        if (!f.v || !f.m) continue;
        const m = f.m, p = m.objet.position, t = f.taille || 1, a = m.anim;
        let c = contact.get(f);
        if (!c) contact.set(f, c = { a, y: p.y, assis: false, genoux: false });
        if (!ASSIS.has(a) && a !== "affaisser" && !(c.y > 0.08 && p.y < 0.03) && !(MARCHE.has(c.a) && !MARCHE.has(a) && p.y < 0.03)) {
          c.assis = c.genoux = false;
          c.a = a;
          c.y = p.y;
          continue;
        }
        const ep = restante(p.x, p.z);
        if (ASSIS.has(a) && !c.assis && p.y < 0.06 && ep > TRACE.solNu) {
          c.assis = true;
          empreinte(p.x + Math.sin(m.cap) * t * 0.1, p.z + Math.cos(m.cap) * t * 0.1, t * 0.6, t * 0.5, m.cap, 2);
        }
        if (!ASSIS.has(a)) c.assis = false;
        if (a === "affaisser" && !c.genoux && p.y < 0.06 && ep > TRACE.solNu) {
          c.genoux = true;
          for (const s of [-1, 1]) {
            empreinte(p.x + Math.sin(m.cap) * t * 0.16 + Math.cos(m.cap) * t * 0.09 * s, p.z + Math.cos(m.cap) * t * 0.16 - Math.sin(m.cap) * t * 0.09 * s, t * 0.13, t * 0.13, m.cap, 1, 0.8);
            empreinte(p.x + Math.sin(m.cap) * t * 0.42 + Math.cos(m.cap) * t * 0.13 * s, p.z + Math.cos(m.cap) * t * 0.42 - Math.sin(m.cap) * t * 0.13 * s, t * 0.09, t * 0.09, m.cap, 1, 0.6);
          }
        }
        if (a !== "affaisser") c.genoux = false;
        if (c.y > 0.08 && p.y < 0.03) {
          if (f.etat === "tombe" && ep > TRACE.solNu) empreinte(p.x, p.z, t * 0.66, t * 0.55, m.cap, 2, 1);
          else deuxPieds(p, m.cap, t, 1);
        } else if (MARCHE.has(c.a) && !MARCHE.has(a) && p.y < 0.03 && !ASSIS.has(a)) deuxPieds(p, m.cap, t, 0.7);
        c.a = a;
        c.y = p.y;
      }
    };
    const enPlus = /* @__PURE__ */ new Map();
    const marcher = () => {
      if (!traces) return;
      for (const [m, taille] of enPlus) {
        const p = m?.objet.position;
        if (!p) continue;
        let s = pas.get(m);
        if (!s) {
          pas.set(m, s = { x: p.x, z: p.z, cote: 1 });
          continue;
        }
        const d = Math.hypot(p.x - s.x, p.z - s.z), t = taille || 1;
        if (d > t * 1.2 || p.y > 0.06 || m.objet.visible === false) {
          s.x = p.x;
          s.z = p.z;
          continue;
        }
        if (d < t * 0.2) continue;
        const cap = Math.atan2(p.x - s.x, p.z - s.z);
        s.cote = -s.cote;
        s.x = p.x;
        s.z = p.z;
        const ox = Math.cos(cap) * t * 0.085 * s.cote, oz = -Math.sin(cap) * t * 0.085 * s.cote;
        const ep = restante(p.x + ox, p.z + oz), k = profondeur(p.x + ox, p.z + oz, ep);
        if (ep <= TRACE.solNu || k >= 1) continue;
        const droit = s.cote < 0;
        traces.tampon(p.x + ox, p.z + oz, t * 0.23, t * 0.14, cap + (droit ? -0.07 : 0.07), droit ? 0.25 : 0, Math.min(1, ep / (EP ? TRACE.seuil : TRACE.mince)) * (1 - k));
      }
    };
    let doigt = null;
    const solSous = (x, y) => {
      const cam = C.cam(), toile = C.toile;
      if (!cam || !toile) return null;
      const b = toile.getBoundingClientRect();
      const ray = new T.Raycaster();
      ray.setFromCamera(new T.Vector2((x - b.left) / b.width * 2 - 1, -((y - b.top) / b.height) * 2 + 1), cam);
      const plan = new T.Plane(new T.Vector3(0, 1, 0), 0), p = new T.Vector3();
      for (let i = 0; i < 4; i++) {
        if (!ray.ray.intersectPlane(plan, p)) return null;
        plan.constant = -(variante && sol.H ? neigeSous(p.x, p.z)[0] : 0);
      }
      return { p, u: 2 * cam.position.distanceTo(p) * Math.tan(cam.fov * Math.PI / 360) / b.height };
    };
    let poudre = null;
    const projeter = (p, dx2, dz, n) => {
      if (!poudre) {
        const N = 160, pos = new Float32Array(N * 3).fill(-999), vie = new Float32Array(N), v = new Float32Array(N * 3), tl = new Float32Array(N), geo = garder(new T.BufferGeometry());
        geo.setAttribute("position", new T.BufferAttribute(pos, 3));
        geo.setAttribute("vie", new T.BufferAttribute(vie, 1));
        geo.setAttribute("taille", new T.BufferAttribute(tl, 1));
        const u = { haut: { value: 800 } }, pts = new T.Points(geo, garder(new T.ShaderMaterial({
          uniforms: u,
          transparent: true,
          depthWrite: false,
          vertexShader: "attribute float vie, taille; uniform float haut; varying float a; void main() { a = vie; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = haut * taille * (.6 + .4 * vie) / -mv.z; }",
          fragmentShader: "varying float a; void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; float bord = 1. - smoothstep(.28, .5, d), lum = .9 + .1 * (.5 - q.y); gl_FragColor = vec4(vec3(.95, .97, 1.) * lum, bord * min(1., a * 2.5)); }"
        })));
        const v2 = new T.Vector2();
        pts.onBeforeRender = (rd) => {
          u.haut.value = rd.getDrawingBufferSize(v2).y;
        };
        pts.frustumCulled = false;
        pts.raycast = () => {
        };
        scene.add(pts);
        let k = 0, sale2 = false;
        poudre = {
          emettre: (o, vx, vy, vz, t) => {
            sale2 = true;
            const i = k++ % N;
            pos.set([o.x, o.y, o.z], i * 3);
            vie[i] = 1;
            tl[i] = t;
            v.set([vx, vy, vz], i * 3);
          },
          maj: (dt) => {
            let change = sale2;
            sale2 = false;
            for (let i = 0; i < N; i++) if (vie[i] > 0) {
              change = true;
              vie[i] = Math.max(0, vie[i] - dt * 1.8);
              for (let c = 0; c < 3; c++) pos[i * 3 + c] += v[i * 3 + c] * dt;
              v[i * 3 + 1] -= dt * 4;
              if (pos[i * 3 + 1] < 0) vie[i] = 0;
            }
            if (change) geo.attributes.position.needsUpdate = geo.attributes.vie.needsUpdate = geo.attributes.taille.needsUpdate = true;
          },
          liberer: () => {
            pts.removeFromParent();
          }
        };
        etincellesL.push({ maj: (dt) => {
          poudre?.maj(dt);
          return !!poudre;
        } });
      }
      const h = neigeSous(p.x, p.z)[0] || 0.05, f0 = Math.min(2.2, n * 0.45);
      for (let j = 0, m = Math.round(n); j < m; j++) {
        const cote = j % 2 ? -1 : 1, f = f0 * (0.6 + Math.random() * 0.7);
        poudre.emettre({ x: p.x + (Math.random() - 0.5) * 0.05, y: h, z: p.z + (Math.random() - 0.5) * 0.05 }, (-dz * cote * 0.9 + dx2 * 0.5) * f, (0.5 + Math.random() * 0.7) * f, (dx2 * cote * 0.9 + dz * 0.5) * f, 0.03 + Math.random() * 0.05);
      }
    };
    const sousObjet = (x, z) => obs.some((o) => Math.hypot(x - o.p.x, z - o.p.z) < o.r * 0.9);
    const sillon = (x, y) => {
      const s = solSous(x, y);
      if (!s || !traces) return;
      const r = Math.max(0.04, doigt.r * s.u), a = doigt.dernier || s.p, d = a.distanceTo(s.p), n = Math.min(40, Math.ceil(d / (r * 0.18)) || 1);
      for (let i = 1; i <= n; i++) {
        const t = i / n, x2 = a.x + (s.p.x - a.x) * t, z2 = a.z + (s.p.z - a.z) * t;
        if (sousObjet(x2, z2)) continue;
        traces.tampon(x2, z2, r * 2.4, r * 2.4, 0, 1, EP ? 1 : 0.85, 0, 0);
        if (EP) traces.creuser(x2, z2, r * 2.4, r * 2.4, 0.035 * d / (n * r * 0.18));
      }
      if (d > r * 0.6) projeter(s.p, (s.p.x - a.x) / d, (s.p.z - a.z) / d, Math.min(5, (d / r - 0.6) * 1.5));
      doigt.dernier = s.p;
    };
    const surAppui = (e) => {
      clearTimeout(doigt?.minuterie);
      if (!variante || !traces || !e.isPrimary) {
        doigt = null;
        return;
      }
      const r = e.width > 2 ? Math.max(e.width, e.height) / 2 : 12, inv = !!window.__pcvPlaceGestes?.inverses?.();
      doigt = { id: e.pointerId, x: e.clientX, y: e.clientY, r, actif: false, refus: inv, inv, dernier: null };
      doigt.minuterie = setTimeout(() => {
        if (doigt) doigt.refus = !doigt.inv;
      }, 330);
    };
    const surLacher = (e) => {
      if (doigt && e.pointerId === doigt.id) {
        clearTimeout(doigt.minuterie);
        doigt = null;
      }
    };
    const dessine = (e, surTuile) => {
      if (!doigt || e.pointerId !== doigt.id || surTuile) return false;
      const loin = !doigt.actif && Math.hypot(e.clientX - doigt.x, e.clientY - doigt.y) >= 8;
      if (doigt.refus) {
        if (loin) clearTimeout(doigt.minuterie);
        return false;
      }
      if (!doigt.actif) {
        if (!loin) return false;
        clearTimeout(doigt.minuterie);
        doigt.actif = true;
        sillon(doigt.x, doigt.y);
      }
      sillon(e.clientX, e.clientY);
      return true;
    };
    if (C.toile) {
      C.toile.addEventListener("pointerdown", surAppui, { passive: true });
      C.toile.addEventListener("pointerup", surLacher, { passive: true });
      C.toile.addEventListener("pointercancel", surLacher, { passive: true });
    }
    const EP_VOLUME = 0.26, volumeVoulu = () => {
      const f = lireLS("pcv-noel-volume");
      if (f === "1" || C.aFond?.()) return true;
      if (f === "0") return false;
      return !window.__pcvModes?.coupe?.("place") && (C.limiteTdp?.() ?? Infinity) >= 15;
    };
    let EP = 0;
    let deforme = false, miroir = null;
    const CREUX = { k1: 0.8, k2: 0.45, lvr: 0.5, l0: 0.12, l1: 0.45, d0: 1.2, d1: 1.5, sous: 0.06, epMin: 0.03, epMax: 0.45 };
    const enfonce = (x, z, y, couche, seulementDoigt = false) => {
      const t = miroir?.lire(x, z);
      if (!t) return [0, 0];
      const K = CREUX, nrm = (v) => v >= 0 ? Math.min(v, TRACE.max) : 0, r = nrm(t[0]), g2 = nrm(t[1]), b = seulementDoigt ? 0 : nrm(t[2] || 0), a = seulementDoigt ? 0 : nrm(t[3] || 0);
      const s = (u0, u1, v) => {
        const q = Math.max(0, Math.min(1, (v - u0) / (u1 - u0)));
        return q * q * (3 - 2 * q);
      };
      const ep = Math.max(K.epMin, Math.min(K.epMax, couche)), dig = s(K.d0, K.d1, r);
      const dD0 = (Math.min(1, Math.min(r, 1) * K.k1 + Math.max(0, r - 1) * K.k2) - K.lvr * Math.min(g2, 2) * (1 - s(K.l0, K.l1, r))) * ep;
      const dD = dD0 + (y + K.sous - dD0) * dig;
      const epR = Math.max(0, Math.min(y, couche) - Math.max(0, dD0));
      const dM = b > 0 || a > 0 ? (Math.min(1, b * K.k1) - K.lvr * Math.min(a, 1.5) * (1 - s(K.l0, K.l1, b))) * epR * (1 - dig) : 0;
      const creux = dD + dM;
      return [Math.min(Math.max(0, Math.min(y, couche)) * (1 - dig) + (y + K.sous) * dig, creux < 0 ? creux / (1 - creux / TRACE.bourrelet) : creux), dig];
    };
    const accumulation = { value: 1 }, bourrasque = { value: 0 }, uTempete = { value: 0 }, uDeneige = { value: [new T.Vector4(0, 0, -99, 0), new T.Vector4(0, 0, -99, 0)] };
    const TEMPETE_HAUT = 0.36, TEMPETE_FONDU = 1.8;
    let neigeTempete = 0, neigeTempeteGpu = 0;
    const nettoyesTempete = [];
    const lisse = (a, b, x) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const coucheTempete = (x, z, niv = neigeTempete) => {
      if (!niv) return 0;
      let masque = 1;
      for (const p of nettoyesTempete) masque = Math.min(masque, 1 - p.k * (1 - lisse(p.r, p.r + TEMPETE_FONDU, Math.hypot(x - p.x, z - p.z))));
      return TEMPETE_HAUT * niv * masque;
    };
    const sol = { revision: 0, H: null, N: null, L: 130, P: 100, tex: null };
    const neigeSous = (x, z) => {
      if (!sol.H) return [0, 0];
      const fx = (x / sol.L + 0.5) * 220, fz = (z / sol.P + 0.5) * 170, i = Math.max(0, Math.min(219, Math.floor(fx))), j = Math.max(0, Math.min(169, Math.floor(fz))), a = fx - i, b = fz - j;
      const o = j * 221 + i, bil = (A) => (A[o] * (1 - a) + A[o + 1] * a) * (1 - b) + (A[o + 221] * (1 - a) + A[o + 222] * a) * b;
      const n = bil(sol.N), hBase = bil(sol.H) + (typeof neigeTempeteGpu !== "undefined" && neigeTempeteGpu ? coucheTempete(x, z, neigeTempeteGpu) * n * n : 0);
      const k = E?.couvertureFonte(x, z, fonteU.value, hBase, ...SAPIN_XZ, arbreACentre ? GS.r : 0) ?? 1;
      return [hBase * accumulation.value * k, n * accumulation.value * k, bil(sol.C) * accumulation.value * k];
    };
    const solsMii = /* @__PURE__ */ new WeakMap();
    const surNeige = (r) => {
      if (!variante || !sol.H) return;
      const p = r.objet.position, assis = r.anim === "assisSol" || r.anim === "assis", immersionMax = (r.taille || 1) * 0.32;
      let c = solsMii.get(r);
      const loin = (C.limiteTdp?.() || Infinity) <= 6 && C.cam?.()?.position?.distanceToSquared(p) > NEIGE_LOIN2;
      const change = !c || c.H !== sol.H || c.solRevision !== sol.revision || c.revision !== (miroir?.revision || 0) || c.acc !== accumulation.value || c.fonte !== fonteU.value || c.tempete !== neigeTempeteGpu;
      if (change || (p.x !== c.x || p.z !== c.z) && (!loin || temps - c.t >= 0.1 || Math.hypot(p.x - c.x, p.z - c.z) > 0.5)) {
        const [h2, e2, couche2] = neigeSous(p.x, p.z), [enf2] = enfonce(p.x, p.z, h2 - 65e-4, couche2);
        c = { x: p.x, z: p.z, t: temps, h: h2, e: e2, couche: couche2, enf: enf2, k: profondeur(p.x, p.z, restante(p.x, p.z, [h2, e2, couche2])), H: sol.H, solRevision: sol.revision, revision: miroir?.revision || 0, acc: accumulation.value, fonte: fonteU.value, tempete: neigeTempeteGpu };
        solsMii.set(r, c);
      }
      const { h, e, couche, enf, k } = c;
      const d = e * Math.max(0, h - 65e-4 - Math.min(immersionMax, Math.max(Math.min(couche * 0.8, EP * 0.5), enf))) + (assis ? Math.max(0, couche - enf) * 0.5 : 0);
      r.pcvNy = Math.max(h - 65e-4 - immersionMax, deforme && r.pcvNy != null ? r.pcvNy + (d - r.pcvNy) * Math.min(1, dtImage * 9) : d);
      p.y += r.pcvNy;
      if (traces && !r.saut && p.y - h < 0.05) {
        if (k > 0) ouvrir(r, p, r.taille || 1, k);
        else sillons.delete(r);
      }
      if (k > 0.2 && (r.anim === "marcher" || r.anim === "courir")) {
        const w = performance.now() / 1e3 * 5.5;
        r.objet.rotation.z = Math.sin(w) * 0.09 * k;
        r.objet.rotation.x += 0.12 * k;
      }
    };
    const frein = (x, z) => 1 - 0.5 * profondeur(x, z);
    const manteau = (congere) => {
      const W = 512, H = 400, L = 130, P = 100, cv = document.createElement("canvas");
      cv.width = W;
      cv.height = H;
      const x = cv.getContext("2d"), im = x.createImageData(W, H), r = hasard(3), G = 24, grille = Array.from({ length: (G + 1) * (G + 1) }, r);
      const bruit = (u2, v, f) => {
        u2 *= f;
        v *= f;
        const i = Math.floor(u2), j = Math.floor(v), fu = u2 - i, fv = v - j, s = (a) => a * a * (3 - 2 * a), at = (a, b) => grille[(a % G + G) % G * (G + 1) + (b % G + G) % G];
        return (at(i, j) * (1 - s(fu)) + at(i + 1, j) * s(fu)) * (1 - s(fv)) + (at(i, j + 1) * (1 - s(fu)) + at(i + 1, j + 1) * s(fu)) * s(fv);
      };
      const seg2 = (px, pz, ax, az, bx, bz) => {
        const dx2 = bx - ax, dz = bz - az, l2 = dx2 * dx2 + dz * dz, t = l2 > 0 ? Math.max(0, Math.min(1, ((px - ax) * dx2 + (pz - az) * dz) / l2)) : 0, ex = px - ax - dx2 * t, ez = pz - az - dz * t;
        return ex * ex + ez * ez;
      };
      let chX0 = Infinity, chX1 = -Infinity, chZ0 = Infinity, chZ1 = -Infinity;
      for (const [cx, cz] of cheminPoints) {
        if (cx < chX0) chX0 = cx;
        if (cx > chX1) chX1 = cx;
        if (cz < chZ0) chZ0 = cz;
        if (cz > chZ1) chZ1 = cz;
      }
      const chMarge = relief.chemin.r + 1.85;
      const distanceChemin = (x2, z) => {
        if (x2 < chX0 - chMarge || x2 > chX1 + chMarge || z < chZ0 - chMarge || z > chZ1 + chMarge) return chMarge + 1;
        let d2 = Infinity;
        for (let i = 1; i < cheminPoints.length; i++) {
          const a = cheminPoints[i - 1], b = cheminPoints[i], v = seg2(x2, z, a[0], a[1], b[0], b[1]);
          if (v < d2) d2 = v;
        }
        return Math.sqrt(d2);
      };
      const seg = (px, pz, ax, az, bx, bz) => Math.sqrt(seg2(px, pz, ax, az, bx, bz));
      const bordChemin = (x2, z) => lisse(relief.chemin.r, relief.chemin.r + 1.8, distanceChemin(x2, z));
      const deblais = [], loin = (wx, wz, d) => seg(wx, wz, d.x, d.z, d.x2 + 1e-4, d.z2) - d.r, degage = (wx, wz, a, b) => Math.min(1, ...deblais.map((d) => lisse(a, b, loin(wx, wz, d))));
      const peindre = (i0, j0, i1, j1) => {
        for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
          const u2 = i / W, v = j / H, o = (j * W + i) * 4;
          const dame = 1 - bordChemin((u2 - 0.5) * L, (v - 0.5) * P);
          im.data[o] = 255 - 62 * dame;
          im.data[o + 1] = 255 - 46 * dame;
          im.data[o + 2] = 255 - 20 * dame;
          im.data[o + 3] = 255;
        }
        x.putImageData(im, 0, 0, i0, j0, i1 - i0, j1 - j0);
      };
      peindre(0, 0, W, H);
      const tex = garder(new T.CanvasTexture(cv));
      tex.colorSpace = T.NoColorSpace;
      tex.anisotropy = 4;
      const u = { uTempete, uDeneige, tRelief: { value: (C.limiteTdp?.() ?? Infinity) < 15 ? preparerReliefRapide() : null }, tTrace: { value: traces?.rt.texture || null }, zone: { value: new T.Vector4(ZONE.x, ZONE.z, ZONE.l, ZONE.p) }, traceRapide: { value: 0 }, texel: { value: new T.Vector2(1 / RT_L, 1 / RT_H) }, temps: { value: 0 }, trace: { value: traces ? 1 : 0 }, tLum: { value: null }, kLum: { value: 0 }, nuitT: { value: 0 }, tTrace2: { value: traces?.rt2.texture || null }, EPN: { value: EP ? EP * 0.55 : TRACE.mince }, zone2: { value: new T.Vector4(LARGE.x, LARGE.z, LARGE.l, LARGE.p) } };
      const CUB = `uniform float traceRapide;
          ${LIRE_TRACE}
          // (12/12, l'auteur) lecture bicubique B-spline des 4 canaux \xE0 ~2,4 cm/point : semelles nettes sans cr\xE9nelage, parois lisses
          vec4 tCub4(vec2 uv) { if (traceRapide > .5) return lireTrace(texture2D(tTrace, uv)); vec2 taille = 1. / texel, st = uv * taille - .5, i = floor(st), f = fract(st);
            vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6., w2 = (1. + 3. * f + 3. * f * f - 3. * f * f * f) / 6., w3 = f * f * f / 6.;
            vec2 g0 = w0 + w1, g1 = w2 + w3, h0 = (w1 / g0 - 1. + i + .5) / taille, h1 = (w3 / g1 + 1. + i + .5) / taille;
            return (lireTrace(texture2D(tTrace, vec2(h0.x, h0.y))) * g0.x + lireTrace(texture2D(tTrace, vec2(h1.x, h0.y))) * g1.x) * g0.y + (lireTrace(texture2D(tTrace, vec2(h0.x, h1.y))) * g0.x + lireTrace(texture2D(tTrace, vec2(h1.x, h1.y))) * g1.x) * g1.y; }
          vec2 tCub(vec2 uv) { return tCub4(uv).rg; }
          vec2 tMii(vec2 uv) { return tCub4(uv).ba; }
          float hC(vec2 u) { vec2 t = tCub(u); return t.r - .5 * min(t.g, 2.) * (1. - smoothstep(.12, .45, t.r)); }
          float hM(vec2 u) { vec2 m = tMii(u); return min(1., m.x) - .45 * min(m.y, 1.5) * (1. - smoothstep(.12, .45, m.x)); }
          // (10/12, l'auteur : \xAB \xE0 moiti\xE9 pixelis\xE9 \xBB) la carte grossi\xE8re aussi, en bicubique : plus de marches d'escalier hors de l'anneau
          vec4 tCub2(vec2 uv) { if (traceRapide > .5) return lireTrace(texture2D(tTrace2, uv)); vec2 taille = vec2(1024., 788.), st = uv * taille - .5, i = floor(st), f = fract(st);
            vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6., w2 = (1. + 3. * f + 3. * f * f - 3. * f * f * f) / 6., w3 = f * f * f / 6.;
            vec2 g0 = w0 + w1, g1 = w2 + w3, h0 = (w1 / g0 - 1. + i + .5) / taille, h1 = (w3 / g1 + 1. + i + .5) / taille;
            return (lireTrace(texture2D(tTrace2, vec2(h0.x, h0.y))) * g0.x + lireTrace(texture2D(tTrace2, vec2(h1.x, h0.y))) * g1.x) * g0.y + (lireTrace(texture2D(tTrace2, vec2(h0.x, h1.y))) * g0.x + lireTrace(texture2D(tTrace2, vec2(h1.x, h1.y))) * g1.x) * g1.y; }
`;
      const sommetsFins = (vs) => {
        const K = CREUX;
        return vs.replace("void main() {", `uniform sampler2D tBase, tNorm, tTrace, tTrace2; uniform vec4 fenG, grilleC, zone, zone2; uniform vec2 texel; uniform vec3 froidC, chaudC; uniform float trace, uTempete; uniform vec4 uDeneige[2];
${CUB}
          float masqueTemp(vec2 p) { float m = 1.; for (int di = 0; di < 2; di++) if (uDeneige[di].w > 0.) m = min(m, 1. - uDeneige[di].w * (1. - smoothstep(uDeneige[di].z, uDeneige[di].z + ${TEMPETE_FONDU.toFixed(1)}, distance(p, uDeneige[di].xy)))); return m; }
          vec4 triC(sampler2D t, vec2 g) { vec2 i = min(floor(g), grilleC.xy - 1.), f = g - i; ivec2 a = ivec2(i);
            vec4 A = texelFetch(t, a, 0), B = texelFetch(t, a + ivec2(0, 1), 0), D = texelFetch(t, a + ivec2(1, 0), 0), E = texelFetch(t, a + ivec2(1, 1), 0);
            return f.x + f.y <= 1. ? A + (D - A) * f.x + (B - A) * f.y : E + (B - E) * (1. - f.x) + (D - E) * (1. - f.y); }
          float creuxLarge(vec2 g) {
            vec2 i = min(floor(g), grilleC.xy - 1.), f = g - i; bool premier = f.x + f.y <= 1.;
            float d = 0.;
            for (int j = 0; j < 3; j++) {
              vec2 q = j == 0 ? (premier ? i : i + 1.) : i + (j == 1 ? vec2(1., 0.) : vec2(0., 1.));
              float poids = j == 0 ? (premier ? 1. - f.x - f.y : f.x + f.y - 1.) : j == 1 ? (premier ? f.x : 1. - f.y) : (premier ? f.y : 1. - f.x);
              vec2 p = (q / grilleC.xy - .5) * grilleC.zw; vec4 t = tCub2((p - zone2.xy) / zone2.zw);
              vec4 bQ = texelFetch(tBase, ivec2(q), 0);
              float yQ = bQ.x + uTempete * ${TEMPETE_HAUT.toFixed(2)} * bQ.w * bQ.w * masqueTemp(p);
              float digL = smoothstep(${K.d0}, ${K.d1}, t.r);
              float dL = ${TRACE.loin} * clamp(max(t.r, t.b) - .4 * max(t.g, t.a), 0., 1.) * clamp(bQ.y, ${K.epMin}, ${K.epMax});
              d += poids * mix(dL, yQ + ${K.sous}, digL);
            }
            return d;
          }
void main() {
          vec2 gC = clamp(fenG.xy + position.xz / fenG.z, vec2(0.), grilleC.xy); vec4 bC = triC(tBase, gC); vec3 nB = normalize(triC(tNorm, gC).xyz), cB = mix(froidC, chaudC, bC.z);
          vec2 xz = (gC / grilleC.xy - .5) * grilleC.zw;
          float eB = bC.y, yB = bC.x + uTempete * ${TEMPETE_HAUT.toFixed(2)} * bC.w * bC.w * masqueTemp(xz), ep = clamp(eB, ${K.epMin}, ${K.epMax}), d = 0., dig = 0.;
          if (trace > .5) { vec2 tu = (xz - zone.xy) / zone.zw;
            float bz = smoothstep(0., .06, tu.x) * smoothstep(1., .94, tu.x) * smoothstep(0., .08, tu.y) * smoothstep(1., .92, tu.y);
            if (bz > 0.) { vec2 o = max(grilleC.z / grilleC.x / fenG.z * 2., .02) / zone.zw; vec4 t = vec4(0.);   // (12/12, l'auteur) filtrer \xE0 l\u2019\xE9chelle des mailles, pas des texels : sinon les parois font des dents.
              for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) t += min(lireTrace(texture2D(tTrace, tu + o * vec2(a, b))), vec4(${K.d1} + .1, 2., 1., 2.)) / 9.;
              float dD = (min(1., min(t.r, 1.) * ${K.k1} + max(0., t.r - 1.) * ${K.k2}) - ${K.lvr} * min(t.g, 2.) * (1. - smoothstep(${K.l0}, ${K.l1}, t.r))) * ep;
              float dig1 = smoothstep(${K.d0}, ${K.d1}, t.r);
              float epR = max(0., min(yB, eB) - max(0., dD));
              float dM = (min(1., t.b * ${K.k1}) - ${K.lvr} * min(t.a, 1.5) * (1. - smoothstep(${K.l0}, ${K.l1}, t.b))) * epR * (1. - dig1);
              d = (mix(dD, yB + ${K.sous}, dig1) + dM) * bz; dig = dig1 * bz; }
            if (bz < 1.) { vec4 t2 = tCub2((xz - zone2.xy) / zone2.zw);
              float dD2 = (min(1., min(t2.r, 1.) * ${K.k1} + max(0., t2.r - 1.) * ${K.k2}) - ${K.lvr} * min(t2.g, 2.) * (1. - smoothstep(${K.l0}, ${K.l1}, t2.r))) * ep;
              float dig2 = smoothstep(${K.d0}, ${K.d1}, t2.r);
              float epR2 = max(0., min(yB, eB) - max(0., dD2));
              float dM2 = (min(1., t2.b * ${K.k1}) - ${K.lvr} * min(t2.a, 1.5) * (1. - smoothstep(${K.l0}, ${K.l1}, t2.b))) * epR2 * (1. - dig2);
              d += (1. - bz) * (mix(dD2, yB + ${K.sous}, dig2) + dM2); dig += (1. - bz) * dig2; }   // (12/12, l'auteur) d\xE9blaiement complet aussi hors ZONE sur tout le manteau
            float bordFin = smoothstep(0., max(fenG.w * .04, fenG.z * 1.7), min(min(position.x, position.z), fenG.w - max(position.x, position.z)));
            if (bordFin < 1.) d = mix(creuxLarge(gC), d, bordFin); }   // (au bord du maillage fin, sur un m\xE8tre au moins, plus de creux : il rejoint la couche sans falaise)
          // (11/12, l'auteur) seul le doigt d\xE9passe le bas de couche : pente continue jusqu\u2019aux pav\xE9s, bourrelets toujours born\xE9s.
          // (12/12, l'auteur) bourrelet arrondi : la borne dure faisait une cassure de pente.
          d = min(d < 0. ? d / (1. - d / ${TRACE.bourrelet}) : d, mix(max(0., min(yB, eB)), yB + ${K.sous}, dig));
          vec3 pB = vec3(xz.x, yB - d, xz.y);`).replace("#include <uv_vertex>", "#include <uv_vertex>\nvMapUv = vec2(pB.x / grilleC.z + .5, .5 - pB.z / grilleC.w);").replace("#include <color_vertex>", "vColor = cB;").replace("#include <beginnormal_vertex>", "vec3 objectNormal = nB;").replace("#include <begin_vertex>", "vec3 transformed = pB;").replace("vEp = epais;", "vEp = eB;");
      };
      const matiere = (fin) => {
        const m = C.auMonde(new T.MeshLambertMaterial({ map: tex, color: NEIGE_SOL.couleur, vertexColors: true, alphaTest: 0.5 })), auMonde = m.onBeforeCompile;
        if (fin) m.defines = { PCV_FIN: "" };
        else if (deforme) m.defines = { PCV_TROU: "" };
        m.onBeforeCompile = (s, r2) => {
          auMonde(s, r2);
          Object.assign(s.uniforms, u);
          s.uniforms.pcvAccumulation = accumulation;
          s.uniforms.pcvFonte = fonteU;
          s.uniforms.pcvFonteActive = fonteActive;
          s.uniforms.pcvFonteOmbre = fonteOmbre;
          s.uniforms.pcvSapinSol = sapinSol;
          s.uniforms.pcvSansBrume = { value: new T.Vector2(-1, 0) };
          s.fragmentShader = s.fragmentShader.replace("#include <dithering_fragment>", "if (pcvFonteActive && pcvFonte > 0. && couvertureFonte(nW.xz) < .5) discard;\n#include <dithering_fragment>");
          s.fragmentShader = s.fragmentShader.replace("smoothstep(fogNear, fogFar, vFogDepth)", "smoothstep(fogNear, fogFar + 14. * nuitT, vFogDepth) * (1. - .35 * nuitT)");
          s.vertexShader = s.vertexShader.replace("void main() {", "varying vec3 nW; attribute float epais; varying float vEp;\nvoid main() {").replace("#include <project_vertex>", "#include <project_vertex>\nnW = (modelMatrix * vec4(transformed, 1.)).xyz; vEp = epais;");
          if (fin) s.vertexShader = sommetsFins(s.vertexShader);
          else if (deforme) s.vertexShader = s.vertexShader.replace("void main() {", `attribute float abriS; uniform float uTempete; uniform vec4 uDeneige[2]; uniform sampler2D tTrace, tTrace2; uniform vec4 zone2; uniform vec2 texel; uniform float trace;
${CUB}
          float masqueTemp(vec2 p) { float m = 1.; for (int di = 0; di < 2; di++) if (uDeneige[di].w > 0.) m = min(m, 1. - uDeneige[di].w * (1. - smoothstep(uDeneige[di].z, uDeneige[di].z + ${TEMPETE_FONDU.toFixed(1)}, distance(p, uDeneige[di].xy)))); return m; }
void main() {`).replace("#include <begin_vertex>", `#include <begin_vertex>
          if (uTempete > 0.) transformed.y += uTempete * ${TEMPETE_HAUT.toFixed(2)} * abriS * abriS * masqueTemp(position.xz);
          vec4 large = tCub2((position.xz - zone2.xy) / zone2.zw);
          float digL = smoothstep(${CREUX.d0}, ${CREUX.d1}, large.r);
          float dL = ${TRACE.loin} * clamp(max(large.r, large.b) - .4 * max(large.g, large.a), 0., 1.) * clamp(epais, ${CREUX.epMin}, ${CREUX.epMax});
          transformed.y -= step(.5, trace) * mix(dL, transformed.y + ${CREUX.sous}, digL);`);
          else s.vertexShader = s.vertexShader.replace("void main() {", `attribute float abriS; uniform float uTempete; uniform vec4 uDeneige[2];
          float masqueTemp(vec2 p) { float m = 1.; for (int di = 0; di < 2; di++) if (uDeneige[di].w > 0.) m = min(m, 1. - uDeneige[di].w * (1. - smoothstep(uDeneige[di].z, uDeneige[di].z + ${TEMPETE_FONDU.toFixed(1)}, distance(p, uDeneige[di].xy)))); return m; }
void main() {`).replace("#include <begin_vertex>", `#include <begin_vertex>
          if (uTempete > 0.) transformed.y += uTempete * ${TEMPETE_HAUT.toFixed(2)} * abriS * abriS * masqueTemp(position.xz);`);
          s.fragmentShader = s.fragmentShader.replace("void main() {", `uniform float pcvAccumulation, pcvFonte; uniform bool pcvFonteActive; uniform vec3 pcvFonteOmbre, pcvSapinSol;
          varying vec3 nW;
          float couvertureFonte(vec2 p) { float x = p.x, z = p.y, sx = pcvFonteOmbre.x, sz = pcvFonteOmbre.y, r = pcvFonteOmbre.z, h = max(0., nW.y - .0065) / max(.0001, pcvAccumulation) + .0065; float seuil = ${E?.champFonte || "0.5"}; return 1. - smoothstep(seuil - .08, seuil + .08, pcvFonte); }
          varying float vEp; uniform sampler2D tTrace; uniform vec4 zone, zone2; uniform vec2 texel; uniform float EPN; uniform float temps, trace, kLum, nuitT; uniform sampler2D tTrace2; uniform sampler2D tLum, tRelief;
#ifdef PCV_TROU
          uniform vec4 fenetre;
#endif
          float nH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float nV(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
            return mix(mix(nH(i), nH(i + vec2(1., 0.)), f.x), mix(nH(i + vec2(0., 1.)), nH(i + vec2(1., 1.)), f.x), f.y); }
          // la hauteur des traces (en unit\xE9s de la carte) : RG = doigt (lisse), BA = Mii (net)
${CUB}          float hT(vec2 u) { vec2 t = tCub(u); return min(1., min(t.r, 1.) * ${CREUX.k1} + max(0., t.r - 1.) * ${CREUX.k2}) - .5 * min(t.g, 2.) * (1. - smoothstep(.12, .45, t.r)); }
          float hP(vec2 u) { vec4 t = tCub4(u); float h1 = min(1., min(t.r, 1.) * ${CREUX.k1} + max(0., t.r - 1.) * ${CREUX.k2}) - .5 * min(t.g, 2.) * (1. - smoothstep(.12, .45, t.r));
            float h2 = min(1., t.b) - .45 * min(t.a, 1.5) * (1. - smoothstep(.12, .45, t.b)); return clamp(h1 * .45 + h2 * .75, -.5, 1.2); }
          void main() {
            vec2 nXZ = nW.xz; vec3 vueW = normalize(cameraPosition - nW); float loin = length(cameraPosition - nW);
            float bordSapin = 1.;
            // (12/12, l'auteur) pas de neige sous le sapin (mince, volume et fonte), bord organique doux vers la neige autour
            if (pcvSapinSol.z > 0.) {
              float dS = distance(nXZ, pcvSapinSol.xy) / pcvSapinSol.z;
              if (dS < ${(SOUS_SAPIN.rBord + 0.09).toFixed(2)}) {
              float dOrg = dS + (nV(nXZ * 1.15 + 2.3) - .5) * .13 + (nV(nXZ * 3.6 - 1.1) - .5) * .05;
              if (dOrg < ${SOUS_SAPIN.rNu.toFixed(2)}) discard;
              bordSapin = smoothstep(${SOUS_SAPIN.rNu.toFixed(2)}, ${SOUS_SAPIN.rBord.toFixed(2)}, dOrg); }
            }
#ifdef PCV_TROU
            if (all(greaterThan(nXZ, fenetre.xy)) && all(lessThan(nXZ, fenetre.zw))) discard;   // (le maillage fin est l\xE0)
#endif
`).replace("#include <map_fragment>", `vec4 neigeCarte = texture2D(map, vMapUv); diffuseColor.rgb *= neigeCarte.rgb; float couv = 1.; float mincePlat = 1., profW = 0., rFond = 0.;
#ifdef PCV_FIN
            // (11/12, l'auteur) on retire seulement la neige d\xE9j\xE0 descendue sous le vrai sol : aucun bord suspendu.
            if (nW.y <= 0.) discard;
#endif
            // (10/12, l'auteur : \xAB creuser jusqu'\xE0 voir le sol \xBB) en volume, un creux plein descend jusqu'au sol : la profondeur des creux est l'\xE9paisseur de la couche ici
            float EPL = EPN > .1 ? clamp(vEp, .03, .45) : EPN;
            vec2 tu = (nXZ - zone.xy) / zone.zw, tu0 = tu; float tr = 0., gx = 0., gz = 0., ombreCreux = 0., lvr = 0., tasse = 0., bz = 1.;
            if (trace > .5 && tu.x > 0. && tu.x < 1. && tu.y > 0. && tu.y < 1. && dot(lireTrace(texture2D(tTrace, tu)), vec4(1.)) > .004) {
              // (12/12, l'auteur) densit\xE9 de pi\xE9tinement sur les traces Mii (B) seulement : le doigt (R) ne tasse ni ne gomme jamais les pas
              float dens = 0.; { vec2 r = .14 / zone.zw; for (int k = 0; k < 6; k++) { float a = float(k) * 1.0472; dens += lireTrace(texture2D(tTrace, tu0 + r * vec2(cos(a), sin(a)))).b; } dens /= 6.; }
              tasse = smoothstep(.35, .75, dens) * mix(.85, .25, step(.1, EPN));
#ifndef PCV_FIN
              float pasTrace = traceRapide > .5 ? 1. / 6. : 1. / 28.;
              vec2 pas = -vueW.xz / max(vueW.y, .3) * EPL * (1. - .5 * tasse) / zone.zw * pasTrace; float c = 0., hAvant = hP(tu), hIci = hAvant;
              for (int i = 0; i < 28; i++) { if (traceRapide > .5 && i >= 6) break; hIci = hP(tu); if (hIci <= c) break; hAvant = hIci; tu += pas; c += pasTrace; }
              { float a = hAvant - (c - pasTrace), b = c - hIci, q = clamp(b / max(a + b, 1e-4), 0., 1.); tu -= pas * q; profW = max(0., c - q * pasTrace) * EPL * (1. - .5 * tasse); }
#endif
              vec4 brutT = lireTrace(texture2D(tTrace, tu));
#ifndef PCV_FIN
              rFond = brutT.r;
#endif
              // (12/12, l'auteur) couche doigt (tD) + couche Mii (m) lues ensemble en une seule passe bicubique (4 lectures)
              vec4 t4 = tCub4(tu); vec2 tD = t4.rg, m = t4.ba;
              float resteVis = 1. - smoothstep(${CREUX.d0}, ${CREUX.d1}, tD.r);
              float lvrD = min(tD.g, 1.) * (1. - smoothstep(.12, .45, tD.r));
              float trD = max(min(tD.r, 1.) * .52 - .35 * lvrD, 0.);
              float lvrM = min(m.y, 1.) * (1. - smoothstep(.12, .45, m.x));
              float trM = max(min(m.x, 1.) - .38 * lvrM, 0.);
              vec4 txp = tCub4(tu + vec2(texel.x, 0.)), txm = tCub4(tu - vec2(texel.x, 0.)), tzp = tCub4(tu + vec2(0., texel.y)), tzm = tCub4(tu - vec2(0., texel.y));
              float gxD = ((txp.r - .5 * min(txp.g, 2.) * (1. - smoothstep(.12, .45, txp.r))) - (txm.r - .5 * min(txm.g, 2.) * (1. - smoothstep(.12, .45, txm.r)))) * .7;
              float gzD = ((tzp.r - .5 * min(tzp.g, 2.) * (1. - smoothstep(.12, .45, tzp.r))) - (tzm.r - .5 * min(tzm.g, 2.) * (1. - smoothstep(.12, .45, tzm.r)))) * .7;
              float gxM = ((min(1., txp.b) - .45 * min(txp.a, 1.5) * (1. - smoothstep(.12, .45, txp.b))) - (min(1., txm.b) - .45 * min(txm.a, 1.5) * (1. - smoothstep(.12, .45, txm.b)))) * 1.15;
              float gzM = ((min(1., tzp.b) - .45 * min(tzp.a, 1.5) * (1. - smoothstep(.12, .45, tzp.b))) - (min(1., tzm.b) - .45 * min(tzm.a, 1.5) * (1. - smoothstep(.12, .45, tzm.b)))) * 1.15;
              float h0D = min(tD.r, 1.) - .5 * min(tD.g, 2.) * (1. - smoothstep(.12, .45, tD.r));
              float h0M = min(m.x, 1.) - .45 * min(m.y, 1.5) * (1. - smoothstep(.12, .45, m.x));
              float ombreD = 0., ombreM = 0.; vec2 versSoleil = normalize(vec2(-.5, .9)) / zone.zw * .028;
              for (int k = 1; k <= 4; k++) { if (traceRapide > .5 && k > 2) break; float distanceOmbre = float(k) * (traceRapide > .5 ? 2. : 1.); vec4 s4 = tCub4(tu + versSoleil * distanceOmbre);
                float hSD = min(1., min(s4.r, 1.) * ${CREUX.k1} + max(0., s4.r - 1.) * ${CREUX.k2}) - .5 * min(s4.g, 2.) * (1. - smoothstep(.12, .45, s4.r));
                float hSM = min(1., s4.b) - .45 * min(s4.a, 1.5) * (1. - smoothstep(.12, .45, s4.b));
                ombreD = max(ombreD, clamp((hSD - h0D) * 1.8 - distanceOmbre * .25, 0., 1.));
                ombreM = max(ombreM, clamp((hSM - h0M) * 2.4 - distanceOmbre * .22, 0., 1.)); }
              trM = mix(trM, .24 + .08 * dens, tasse); gxM *= 1. - .88 * tasse; gzM *= 1. - .88 * tasse; ombreM *= 1. - .85 * tasse; lvrM *= 1. - tasse;
              float mince = smoothstep(.45, .85, couv);
              tr = clamp(trD + trM * resteVis, 0., 1.) * mince;
              gx = (gxD + gxM * resteVis) * mince; gz = (gzD + gzM * resteVis) * mince;
              ombreCreux = clamp(max(ombreD * .72, ombreM * resteVis), 0., 1.) * mince;
              lvr = clamp(lvrD + lvrM * resteVis, 0., 1.);
              // (au bord de la carte fine, passage en douceur vers la carte globale rt2)
              bz = smoothstep(0., .06, tu0.x) * smoothstep(1., .94, tu0.x) * smoothstep(0., .08, tu0.y) * smoothstep(1., .92, tu0.y);
              tr *= bz; gx *= bz; gz *= bz; ombreCreux *= bz; lvr *= bz; tasse *= bz; }
            else bz = 0.;
            if (trace > .5 && bz < 1.) { vec2 t2u = (nXZ - zone2.xy) / zone2.zw, e2 = vec2(1. / 1024., 1. / 788.); vec4 t2 = tCub2(t2u); float k = 1. - bz;
              rFond = mix(t2.r, rFond, bz);
              float t2Max = max(t2.r * .55, t2.b), t2Lvr = max(t2.g, t2.a);
              tr += k * min(max(t2Max - .4 * t2Lvr, 0.), 1.) * ${TRACE.loin};
              if (dot(t2, vec4(1.)) > .002) { vec2 e3 = e2 * 1.5;
                vec4 px = tCub2(t2u + vec2(e3.x, 0.)), mx = tCub2(t2u - vec2(e3.x, 0.)), pz = tCub2(t2u + vec2(0., e3.y)), mz = tCub2(t2u - vec2(0., e3.y));
                gx += k * (max(px.r, px.b) - max(mx.r, mx.b)) * .17; gz += k * (max(pz.r, pz.b) - max(mz.r, mz.b)) * .17; } }   // (la pente : seulement l\xE0 o\xF9 il y a une trace)
            // le bord de la couche : une neige plus mince et bleut\xE9e sur quelques centim\xE8tres ; au fond d'un pas, la neige tass\xE9e,
            // plus froide et un peu dans l'ombre ; un pas profond sur une neige mince laisse voir le sol
            float bord = smoothstep(.5, .95, couv);
            diffuseColor.rgb *= mix(vec3(.82, .87, .94), vec3(1.), bord) * mix(vec3(1.), mix(vec3(.84, .88, .95), vec3(.72, .79, .9), mincePlat), tr * (1. - .45 * nuitT)) * mix(vec3(1.), mix(vec3(.76, .82, .91), vec3(.62, .7, .84), mincePlat), ombreCreux * (mix(.6, .8, mincePlat) - .3 * nuitT)) * (1. + .05 * lvr + .05 * tasse);
#ifndef PCV_FIN
            // (11/12 : le maillage fin n'a pas de profondeur de parallaxe, profW reste nul : ce m\xE9lange y valait toujours z\xE9ro)
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .49, .5) * (.9 + .1 * nV(nXZ * 3.1)), smoothstep(1.2, 1.5, rFond) * smoothstep(.85, 1., profW / max(EPL, 1e-3)) * step(.1, EPN));   // (10/12, l'auteur : \xAB sol \xE0 0 puis neige pleine \xBB) le sol au fond du d\xE9blai, sans regarder sous la couche   // (seulement le fond plat, pas les parois : sinon des rayures)   // (le doigt a pouss\xE9 toute la neige : la terre au fond du creux)
#endif
            if (bordSapin < .999) {
              vec3 terreB = vec3(.34, .24, .15) * (.86 + .28 * nV(nXZ * 9.5));
              float epB = smoothstep(.58, .9, nV(nXZ * 24. + vec2(3.1, 7.4)));
              terreB = mix(terreB, vec3(.49, .36, .20), epB * .55);
              diffuseColor.rgb = mix(terreB, diffuseColor.rgb, bordSapin);
            }
            diffuseColor.a = couv;   // (un pas creuse la neige sans jamais la percer : le bord de la couche reste net)
            // de larges variations de clart\xE9, tr\xE8s douces (plus ou moins de lumi\xE8re dans la poudreuse)
            `).replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
            if (nuitT > 0.) {
              float face = clamp(dot(normal, normalize((viewMatrix * vec4(-.3, 1., .5, 0.)).xyz)), 0., 1.);
              reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.36, .44, .62) * (.35 + .65 * face * face) * nuitT; }
            if (pcvSapinSol.z > 0.) {
              float dSap = length(nW.xz - pcvSapinSol.xy);
              float lSap = smoothstep(pcvSapinSol.z * 2.5, pcvSapinSol.z * .85, dSap);
              reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1., .68, .32) * lSap * lSap * (.04 + .26 * clamp(kLum, 0., 1.)); }`).replace("#include <dithering_fragment>", EP ? `#include <dithering_fragment>
#ifndef PCV_FIN
            if (EPN > .1 && profW > .002) { vec4 cl = projectionMatrix * viewMatrix * vec4(nW - vueW * (profW / max(vueW.y, .3)), 1.); gl_FragDepthEXT = cl.z / cl.w * .5 + .5; }
            else gl_FragDepthEXT = gl_FragCoord.z;
#endif
` : "#include <dithering_fragment>").replace("void main() {", "uniform mat4 projectionMatrix;\nvoid main() {");
          neigeRelief(s, "nW", "vec2(gx, gz) * mix(7. - 3.5 * nuitT, 9., mincePlat)", true);
          neigeGrain(s, "nW");
          neigeLumiere(s, "nW.xz");
        };
        m.extensions = { fragDepth: EP > 0 };
        m.customProgramCacheKey = () => "pcv-noel-manteau-p8t" + (fin ? "-fin" : deforme ? "-trou" : !EP ? "-mince" : "");
        return garder(m);
      };
      const geo = garder(new T.PlaneGeometry(L, P, 220, 170).rotateX(-Math.PI / 2)), pp = geo.attributes.position, col = new Float32Array(pp.count * 3), hauteurs = new Float32Array(pp.count), neigeEp = new Float32Array(pp.count), couches = new Float32Array(pp.count), kSol = new Float32Array(pp.count);
      const sommet = (i) => {
        const wx = pp.getX(i), wz = pp.getZ(i), uu = wx / L + 0.5, vv = wz / P + 0.5, e = Math.hypot(wx / C.rx, (wz - 0.6) / C.rz);
        const dp = Math.hypot(wx - P0.x, wz - P0.z);
        const devantP = Math.hypot(wx - devant.x, wz - devant.z) / 3.4;
        const bordPlace = lisse(1.38, 2.1, e) * lisse(4, 9, dp);
        const piedPortail = Math.exp(-(((dp - 4.5) / 2.8) ** 2)) * lisse(0.7, 1.7, devantP);
        const ds = arbreACentre ? Math.hypot(wx - SAPIN_XZ[0], wz - SAPIN_XZ[1]) : 99;
        const abriSapin = arbreACentre ? lisse(GS.r * SOUS_SAPIN.rPente0, GS.r * SOUS_SAPIN.rPente, ds) : 1;
        const piedSapin = Math.exp(-(((ds - GS.r - 1.3) / 3) ** 2)) * abriSapin;
        const basse = 1.15 + 0.75 * lisse(1, 2.8, e);
        const couche = EP * basse * (0.9 + 0.2 * bruit(uu, vv, 5));
        const normal = couche + congere * (bordPlace * (0.14 + 0.3 * bruit(uu, vv, 4)) + piedPortail * 0.12 + piedSapin * 0.1);
        const B = relief.bosse, dB = Math.hypot((wx - B.x) / B.rx, (wz - B.z) / B.rz);
        const passage = bordChemin(wx, wz);
        const parvis = lisse(2.5, 6, dp), k = degage(wx, wz, 0, 3);
        const bourrelet = 0.08 * degage(wx, wz, 0, 0.8) * Math.max(0, ...deblais.map((d) => Math.exp(-(((loin(wx, wz, d) - 1.5) / 0.8) ** 2))));
        const h = ((typeof coucheTempete === "function" ? coucheTempete(wx, wz) : 0) + 0.035 + (Math.max(0.05, normal) + B.h * lisse(1, 0, dB) - 0.035) * (passage * parvis * k) + bourrelet) * abriSapin;
        couches[i] = couche * (passage * parvis * k) * abriSapin;
        hauteurs[i] = (65e-4 + h) * abriSapin;
        neigeEp[i] = abriSapin;
      };
      for (let i = 0; i < pp.count; i++) sommet(i);
      sol.H = hauteurs;
      sol.N = neigeEp;
      sol.C = couches;
      sol.L = L;
      sol.P = P;
      if (sol.tex) sol.tex.dispose();
      sol.tex = garder(new T.DataTexture(new Float32Array(pp.count), 221, 171, T.RedFormat, T.FloatType));
      geo.setAttribute("color", new T.BufferAttribute(col, 3));
      geo.setAttribute("epais", new T.BufferAttribute(couches, 1));
      geo.setAttribute("abriS", new T.BufferAttribute(neigeEp, 1));
      const mesh = new T.Mesh(geo, matiere(false));
      const soleil = new T.Vector3(-0.5, 1, 0.9).normalize(), chaud = new T.Color(...NEIGE_SOL.chaud), froid = new T.Color(...NEIGE_SOL.froid), c = new T.Color();
      const relire = () => {
        for (let i = 0; i < pp.count; i++) pp.setY(i, hauteurs[i] - 65e-4);
        geo.computeVertexNormals();
        const n = geo.attributes.normal;
        for (let i = 0; i < pp.count; i++) {
          pp.setY(i, hauteurs[i] - 65e-4);
          const k = Math.max(0, Math.min(1, (n.getX(i) * soleil.x + n.getY(i) * soleil.y + n.getZ(i) * soleil.z - 0.3) / 0.3));
          kSol[i] = k;
          c.copy(froid).lerp(chaud, k);
          col.set([c.r, c.g, c.b], i * 3);
          sol.tex.image.data[i] = hauteurs[i] * neigeEp[i];
        }
        pp.needsUpdate = geo.attributes.color.needsUpdate = geo.attributes.epais.needsUpdate = geo.attributes.abriS.needsUpdate = sol.tex.needsUpdate = true;
        mesh.userData.relirePleine?.();
      };
      relire();
      mesh.userData.tempete = (zone) => {
        if (zone) {
          const m = zone.r + TEMPETE_FONDU + 1;
          for (let i = 0; i < pp.count; i++) if (Math.abs(pp.getX(i) - zone.x) < m && Math.abs(pp.getZ(i) - zone.z) < m) sommet(i);
        } else for (let i = 0; i < pp.count; i++) sommet(i);
        relire();
      };
      mesh.userData.deblayer = (dx2, dz, r2, x2, z2) => {
        if (deblais.some((e) => e.x === dx2 && e.z === dz && e.r === r2 && e.x2 === x2 && e.z2 === z2)) return;
        sol.revision++;
        deblais.push({ x: dx2, z: dz, r: r2, x2, z2 });
        const m = r2 + 3.5, px = (w, l2, nb) => Math.max(0, Math.min(nb, Math.round((w / l2 + 0.5) * nb)));
        const x0 = Math.min(dx2, x2) - m, x12 = Math.max(dx2, x2) + m, z0 = Math.min(dz, z2) - m, z1 = Math.max(dz, z2) + m;
        for (let i = 0; i < pp.count; i++) if (pp.getX(i) > x0 && pp.getX(i) < x12 && pp.getZ(i) > z0 && pp.getZ(i) < z1) sommet(i);
        peindre(px(x0, L, W), px(z0, P, H), px(x12, L, W), px(z1, P, H));
        tex.needsUpdate = true;
        relire();
      };
      mesh.position.set(0, 65e-4, 0);
      mesh.raycast = () => {
      };
      mesh.userData.u = u;
      mesh.renderOrder = -1;
      if (deforme) couchePleine(mesh, u, matiere(true), pp, geo.attributes.normal, kSol, couches, froid, chaud, L, P);
      return mesh;
    };
    const couchePleine = (mesh, u, mat, pp, n, kSol, couches, froid, chaud, L, P) => {
      const base = new Float32Array(pp.count * 4), nor = new Float32Array(pp.count * 4);
      const tex = (d) => {
        const t = garder(new T.DataTexture(d, 221, 171, T.RGBAFormat, T.FloatType));
        t.needsUpdate = true;
        return t;
      }, tB = tex(base), tN = tex(nor);
      (mesh.userData.relirePleine = () => {
        for (let i = 0; i < pp.count; i++) {
          base.set([pp.getY(i), couches[i], kSol[i], sol.N[i]], i * 4);
          nor.set([n.getX(i), n.getY(i), n.getZ(i), 0], i * 4);
        }
        tB.needsUpdate = tN.needsUpdate = true;
      })();
      Object.assign(u, {
        tBase: { value: tB },
        tNorm: { value: tN },
        froidC: { value: froid },
        chaudC: { value: chaud },
        grilleC: { value: new T.Vector4(220, 170, L, P) },
        fenG: { value: new T.Vector4(0, 0, 8, 1) },
        fenetre: { value: new T.Vector4() }
      });
      const fin = new T.Mesh(void 0, mat);
      fin.frustumCulled = false;
      fin.raycast = () => {
      };
      fin.renderOrder = -1;
      mesh.add(fin);
      const CL = L / 220, CP = P / 170, v = new T.Vector3();
      let G = 0, k = 0;
      mesh.userData.cadrer = (palier) => {
        const cam = C.cam();
        if (!cam) return;
        const g2 = economie().grille;
        if (g2 !== G) {
          G = g2;
          k = 0;
          fin.geometry.dispose();
          fin.geometry = garder(new T.PlaneGeometry(G, G, G, G).rotateX(-Math.PI / 2).translate(G / 2, 0, G / 2));
          fin.geometry.deleteAttribute("normal");
          fin.geometry.deleteAttribute("uv");
        }
        const c0 = cam.position, haut = C.toile?.clientHeight || 800, sol0 = (a, b, m) => {
          v.set(a, b, 0.5).unproject(cam).sub(c0).normalize();
          const t = v.y < -1e-3 ? Math.min(-c0.y / v.y, m) : m;
          return [c0.x + v.x * t, c0.z + v.z * t, t];
        }, ta = sol0(0, 0, 80)[2];
        let x0 = LARGE.x + LARGE.l, z0 = LARGE.z + LARGE.p, x12 = LARGE.x, z1 = LARGE.z;
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1], [0, 1]]) {
          const [x, z] = sol0(a, b, ta * 2.5);
          x0 = Math.min(x0, x);
          x12 = Math.max(x12, x);
          z0 = Math.min(z0, z);
          z1 = Math.max(z1, z);
        }
        x0 = Math.max(x0, LARGE.x);
        z0 = Math.max(z0, LARGE.z);
        x12 = Math.max(x0 + 1, Math.min(x12, LARGE.x + LARGE.l));
        z1 = Math.max(z0 + 1, Math.min(z1, LARGE.z + LARGE.p));
        const kv = Math.max(Math.ceil(G / 170), Math.min(48, Math.round(CL / (2.5 * 2 * ta * Math.tan(cam.fov * Math.PI / 360) / haut)), Math.floor(G / Math.max((x12 - x0) / CL, (z1 - z0) / CP))));
        if (!k || kv < k || kv > k * 1.2) k = kv;
        const W = G / k, cx = Math.max(LARGE.x + W * CL / 2, Math.min(LARGE.x + LARGE.l - W * CL / 2, (x0 + x12) / 2)), cz = Math.max(LARGE.z + W * CP / 2, Math.min(LARGE.z + LARGE.p - W * CP / 2, (z0 + z1) / 2));
        const ox = Math.max(0, Math.min(220 - W, Math.round(cx / CL + 110 - W / 2))), oz = Math.max(0, Math.min(170 - W, Math.round(cz / CP + 85 - W / 2)));
        u.fenG.value.set(ox, oz, k, G);
        u.fenetre.value.set((ox - 110) * CL + 2e-3, (oz - 85) * CP + 2e-3, (ox + W - 110) * CL - 2e-3, (oz + W - 85) * CP - 2e-3);
      };
    };
    const portailEnneige = () => {
      const R = C.portail.r, RC = C.portail.rc, ZA = C.portail.za, grp = new T.Group();
      grp.position.set(C.portail.x, 0, C.portail.z);
      grp.rotation.y = C.portail.dir;
      const neige = [];
      const haut = garder(new T.TorusGeometry(R, 0.13, 10, 48, Math.PI * 0.66));
      {
        const p = haut.attributes.position, v = new T.Vector3();
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i);
          const a = Math.atan2(v.y, v.x), d = Math.hypot(v.x, v.y) - R;
          if (d < 0 && v.z * v.z < 0.01) p.setXYZ(i, v.x * (1 + 0.02 * Math.sin(a * 23)), v.y * (1 + 0.02 * Math.sin(a * 23)), v.z);
        }
        haut.computeVertexNormals();
      }
      neige.push([haut, NEIGE, M4(0, RC + 0.075, ZA, 1, 1, 1.3, 0, 0, Math.PI * 0.17), true]);
      const arche = maillage(neige, neigeMatiere());
      grp.add(arche);
      grp.userData.arche = [arche.geometry];
      return grp;
    };
    const etage = (r0, h, festons, haut, rond) => {
      const pts = [];
      pts.push(new T.Vector2(1e-3, -h * 0.1), new T.Vector2(r0 * 0.3, -h * 0.1), new T.Vector2(r0 * 0.82, -h * 0.06));
      for (let i = 12; i >= 0; i--) {
        const t = i / 12, y = h * (1 - t), rr = rond ? r0 * Math.sin(Math.min(1, t * 1.15) * Math.PI / 2) ** 0.8 : r0 * t ** 0.9 * (1 + 0.12 * Math.sin(t * Math.PI));
        pts.push(new T.Vector2(Math.max(1e-3, rr), y));
      }
      const geo = garder(new T.LatheGeometry(pts, 40)), p = geo.attributes.position, v = new T.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const a = Math.atan2(v.x, v.z), bas = Math.max(0, 1 - v.y / (h * 0.35)), k = 1 + 0.07 * Math.sin(a * festons + haut) * bas;
        p.setXYZ(i, v.x * k, v.y - 0.05 * h * bas * (0.5 + 0.5 * Math.sin(a * festons + haut)), v.z * k);
      }
      geo.computeVertexNormals();
      return geo;
    };
    const calotte = (r0, h, festons, haut, rond) => {
      const pts = [];
      for (let i = 9; i >= 0; i--) {
        const t = i / 9 * 0.62, y = h * (1 - t), rr = rond ? r0 * Math.sin(Math.min(1, t * 1.15) * Math.PI / 2) ** 0.8 : r0 * t ** 0.9 * (1 + 0.12 * Math.sin(t * Math.PI));
        pts.push(new T.Vector2(Math.max(1e-3, rr * 1.045 + 0.012), y + 0.025));
      }
      const geo = garder(new T.LatheGeometry(pts, 40)), p = geo.attributes.position, v = new T.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const a = Math.atan2(v.x, v.z), bas = Math.max(0, 1 - (v.y - h * 0.38) / (h * 0.2)), goutte = Math.max(0, Math.sin(a * festons * 0.5 + haut * 2)) ** 3;
        p.setXYZ(i, v.x, v.y - h * 0.13 * bas * goutte, v.z);
      }
      geo.computeVertexNormals();
      return geo;
    };
    const sapin = (pieces, x, z, h, rond, ry = 0) => {
      const n = rond ? 3 : 4;
      pieces.push([garder(new T.CylinderGeometry(0.1, 0.15, 1, 10)), 8079914, M4(x, h * 0.07, z, h, h * 0.14, h)]);
      for (let i = 0; i < n; i++) {
        const t = i / n, base = h * (0.12 + t * 0.63), hh = h * (rond ? 0.4 : 0.34), r0 = h * (0.37 - t * 0.23), f = 9 - i;
        pieces.push([etage(r0, hh, f, i * 1.7, rond), i % 2 ? 3115596 : 2785093, M4(x, base, z, 1, 1, 1, ry)]);
        pieces.push([calotte(r0, hh, f, i * 1.7, rond), NEIGE, M4(x, base, z, 1, 1, 1, ry), true]);
      }
      if (rond) pieces.push([garder(new T.SphereGeometry(h * 0.085, 14, 10)), NEIGE, M4(x, h * 1.04, z), true]);
      solide(x, z, h * 0.37 + 0.15);
      return Array.from({ length: n }, (_, i) => {
        const t = i / n, base = h * (0.12 + t * 0.63), hh = h * (rond ? 0.4 : 0.34), r0 = h * (0.37 - t * 0.23);
        return { base, hh, r0 };
      });
    };
    const boite = /* @__PURE__ */ (() => {
      let geo = null;
      return () => geo ||= (() => {
        const s = new T.Shape(), r = 0.1, a = 0.5 - r;
        s.moveTo(-a, -0.5);
        s.lineTo(a, -0.5);
        s.quadraticCurveTo(0.5, -0.5, 0.5, -a);
        s.lineTo(0.5, a);
        s.quadraticCurveTo(0.5, 0.5, a, 0.5);
        s.lineTo(-a, 0.5);
        s.quadraticCurveTo(-0.5, 0.5, -0.5, a);
        s.lineTo(-0.5, -a);
        s.quadraticCurveTo(-0.5, -0.5, -a, -0.5);
        const x = garder(new T.ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 4 }));
        x.center();
        x.rotateX(Math.PI / 2);
        return x;
      })();
    })();
    const cadeau = (pieces, x0, z, s, papier, ruban, a, haut = 1, ou = [x0, z]) => {
      const x = x0, yN = ou ? neigeSous(ou[0], ou[1])[0] * 0.8 : 0;
      const b = garder(new T.BoxGeometry(1, 1, 1)), n = garder(new T.TorusGeometry(0.2, 0.065, 8, 16)), k = garder(new T.SphereGeometry(0.09, 10, 8));
      const h = s * haut, y = h / 2 + yN, largeurRuban = s * 1.12, bande = s * 0.16;
      pieces.push([boite(), papier, M4(x, y, z, s, h, s, a)]);
      pieces.push([b, ruban, M4(x, y, z, largeurRuban, h * 1.02, bande, a)], [b, ruban, M4(x, y, z, bande, h * 1.04, largeurRuban, a)]);
      pieces.push([n, ruban, M4(x, yN + h * 1.08 + s * 0.06, z, s, s, s * 1.4, a + 0.9, 0, 0.35)], [n, ruban, M4(x, yN + h * 1.08 + s * 0.06, z, s, s, s * 1.4, a - 0.9 + Math.PI, 0, 0.35)], [k, ruban, M4(x, yN + h * 1.06, z, s, s * 0.8, s)]);
      if (ou) solide(ou[0], ou[1], s * 0.78);
    };
    const CADEAUX_BASE = [[-0.45, 3.15, 0.74, 1, 0], [0.12, 3.25, 0.5, 1.3, 1], [0.62, 3.1, 0.66, 0.8, 2], [-1.05, 3.05, 0.48, 1.1, 3], [1.25, 3, 0.56, 0.9, 4]];
    const placesPaquets = /* @__PURE__ */ new Map();
    const reserverCadeau = (cle, x, z, taille) => {
      if (placesPaquets.has(cle)) return placesPaquets.get(cle).slice(0, 2);
      const r = taille * 0.8;
      const libre = (px, pz) => [...placesPaquets.values()].every(([qx, qz, qr]) => Math.hypot(px - qx, pz - qz) >= r + qr + 0.08);
      const x0 = x, z0 = z;
      for (let d = 0.2; !libre(x, z); d += 0.2) {
        for (let k = 0; k < 32; k++) {
          const a = k * Math.PI / 16, px = x0 + Math.sin(a) * d, pz = z0 + Math.cos(a) * d;
          if (libre(px, pz) && (d >= 6 || !C.invisible?.(px, pz))) {
            x = px;
            z = pz;
            break;
          }
        }
      }
      placesPaquets.set(cle, [x, z, r]);
      return [x, z];
    };
    const PAPIERS = [[14232370, 16106818], [3112928, 16777215], [3450963, 14232370], [16249834, 14232370], [15764004, 3105737], [15231921, 16777215], [9329622, 16106818]];
    const lireLS = (k) => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    };
    const MODELE = !(+lireLS("pcv-noel-sapin") > 0);
    const GS = MODELE ? { h: +lireLS("pcv-noel-sapin-h") || 11.2, r: 0, pied: 0.75 } : { h: 8.4, r: 2.75, pied: 0.75 };
    if (MODELE) GS.r = GS.h * 0.3;
    const SAPIN_XZ = [0, MODELE ? +(lireLS("pcv-noel-sapin-z") || -1.8) : -2.4];
    const assombrirDessous = (g2, k = 0.5) => {
      if (!g2.attributes.normal) g2.computeVertexNormals();
      const n = g2.attributes.normal, c = g2.attributes.color;
      for (let i = 0; i < n.count; i++) {
        const f = k + (1 - k) * Math.min(1, Math.max(0, (n.getY(i) + 0.25) / 0.75));
        c.setXYZ(i, c.getX(i) * f, c.getY(i) * f, c.getZ(i) * f);
      }
    };
    const geoCouleurs = (P, Cc, I) => {
      const g2 = garder(new T.BufferGeometry());
      g2.setAttribute("position", new T.Float32BufferAttribute(P, 3));
      g2.setAttribute("color", new T.Float32BufferAttribute(Cc, 3));
      if (I) g2.setIndex(I);
      g2.computeVertexNormals();
      return g2;
    };
    const maillageCouleurs = (g2, o) => {
      const m = new T.Mesh(g2, lambert(o));
      m.raycast = () => {
      };
      return m;
    };
    const PROFIL_J = [0.365, 0.316, 0.287, 0.26, 0.223, 0.21, 0.174, 0.145, 0.126, 0.104, 0.074, 0.034, 0];
    const sapinModele = (H, R) => {
      const grp = new T.Group(), k = R / (PROFIL_J[0] * H), S = H / 8.4;
      const rAt = (y) => {
        const f = Math.min(11.999, Math.max(0, y / H * 12)), i = Math.floor(f), t = f - i;
        return (PROFIL_J[i] + (PROFIL_J[i + 1] - PROFIL_J[i]) * t) * H * k;
      };
      const enneiger = (mat) => {
        const avant = mat.onBeforeCompile;
        mat.onBeforeCompile = (sh, r2) => {
          avant(sh, r2);
          sh.uniforms.pcvAccumulation = accumulation;
          sh.uniforms.bourrasque = bourrasque;
          sh.vertexShader = sh.vertexShader.replace("void main() {", "varying vec3 pcvNeigeP; varying float pcvNeigeY;\nvoid main() {").replace(
            "#include <beginnormal_vertex>",
            "#include <beginnormal_vertex>\npcvNeigeY = normalize(mat3(modelMatrix) * objectNormal).y; pcvNeigeP = (modelMatrix * vec4(position, 1.)).xyz;"
          );
          sh.fragmentShader = sh.fragmentShader.replace("void main() {", "uniform float bourrasque, pcvAccumulation; varying vec3 pcvNeigeP; varying float pcvNeigeY;\nvoid main() {").replace(
            "#include <map_fragment>",
            `#include <map_fragment>
          // (12/12, l'auteur) retire le fond plat vert du GLB vu de l'int\xE9rieur : le vrai sol terre/aiguilles/feuilles appara\xEEt au pied du tronc
          if (!gl_FrontFacing && pcvNeigeP.y < .08 && pcvNeigeY < -.65) discard;
          { vec3 q = pcvNeigeP * 2.3; float n = .5 + .25 * sin(q.x + 1.7 * sin(q.z * .8)) * sin(q.z * 1.3 + q.y * .9) + .25 * sin(q.x * 2.9 - q.y * 2.1 + q.z * 1.7);
            float k = smoothstep(.62, .9, pcvNeigeY) * smoothstep(.42, .62, n) * smoothstep(.6, .8, distance(pcvNeigeP.xz, vec2(${SAPIN_XZ[0].toFixed(2)}, ${SAPIN_XZ[1].toFixed(2)})) / (${(R * 1.05).toFixed(2)} * max(.05, 1. - pcvNeigeP.y / ${H.toFixed(2)}))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .96, 1.), min(1., k + bourrasque * smoothstep(-.05, .55, pcvNeigeY) * .95) * .92 * pcvAccumulation * float(gl_FrontFacing)); }`
          );
        };
      };
      {
        const bois = [], cyl = garder(new T.CylinderGeometry(0.55, 1, 1, 10).translate(0, 0.5, 0)), haut = new T.Vector3(0, 1, 0), dir = new T.Vector3();
        const rLit = hasard(53);
        bois.push([cyl, 5978658, M4(0, 0, 0, 0.34 * S, 0.8 * H, 0.34 * S)]);
        for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) {
          const y = (0.1 + i * 0.14) * H, a = j / 6 * Math.PI * 2 + i * 0.55, L = rAt(y) * 0.62;
          dir.set(Math.sin(a), 0.35, Math.cos(a)).normalize();
          bois.push([cyl, 5124637, new T.Matrix4().compose(new T.Vector3(0, y, 0), new T.Quaternion().setFromUnitVectors(haut, dir), new T.Vector3(0.09 * S, L, 0.09 * S))]);
        }
        const feuilleGeo = garder(new T.CircleGeometry(1, 5).rotateX(-Math.PI / 2));
        const FEUILLES_3D = [10902058, 13078324, 7554084, 7304506, 12086574];
        const rZone = R * SOUS_SAPIN.rNu * 0.92;
        for (let i = 0; i < 48; i++) {
          const rr = 0.42 * S + Math.sqrt(rLit()) * Math.max(0.2, rZone - 0.42 * S), a = rLit() * Math.PI * 2;
          const sx = (0.045 + rLit() * 0.055) * S, sz = sx * (0.52 + rLit() * 0.35);
          bois.push([feuilleGeo, FEUILLES_3D[i % FEUILLES_3D.length], M4(Math.sin(a) * rr, 0.02 + rLit() * 8e-3, Math.cos(a) * rr, sx, 1, sz, rLit() * Math.PI * 2, (rLit() - 0.5) * 0.22, (rLit() - 0.5) * 0.22)]);
        }
        for (let i = 0; i < 36; i++) {
          const rr = 0.38 * S + Math.sqrt(rLit()) * Math.max(0.2, rZone - 0.38 * S), a = rLit() * Math.PI * 2;
          const lg = (0.09 + rLit() * 0.11) * S, epB = 8e-3 * S;
          bois.push([cyl, i % 3 === 0 ? 3892022 : 6044706, M4(Math.sin(a) * rr, 0.019, Math.cos(a) * rr, epB, lg, epB, rLit() * Math.PI * 2, Math.PI / 2 + (rLit() - 0.5) * 0.12, 0)]);
        }
        grp.add(maillage(bois, lambert()));
        const cv = document.createElement("canvas");
        cv.width = cv.height = 512;
        const x2 = cv.getContext("2d"), r = hasard(53), g2 = x2.createRadialGradient(256, 256, 0, 256, 256, 256);
        g2.addColorStop(0, "rgba(74,50,30,1)");
        g2.addColorStop(0.68, "rgba(92,65,40,1)");
        g2.addColorStop(0.84, "rgba(96,70,44,.82)");
        g2.addColorStop(1, "rgba(104,78,52,0)");
        x2.fillStyle = g2;
        x2.fillRect(0, 0, 512, 512);
        x2.globalCompositeOperation = "source-atop";
        for (let i = 0; i < 140; i++) {
          const px = r() * 512, py = r() * 512, rad = 10 + r() * 28, t = r();
          const gt = x2.createRadialGradient(px, py, 0, px, py, rad);
          gt.addColorStop(0, t < 0.5 ? "rgba(56,36,20,.26)" : "rgba(116,86,54,.22)");
          gt.addColorStop(1, "rgba(80,56,34,0)");
          x2.fillStyle = gt;
          x2.fillRect(px - rad, py - rad, rad * 2, rad * 2);
        }
        x2.lineWidth = 1.45;
        for (let i = 0; i < 9500; i++) {
          const ang = r() * Math.PI * 2, dist = Math.pow(r(), 0.75) * 246;
          const px = 256 + Math.cos(ang) * dist, py = 256 + Math.sin(ang) * dist, a = r() * Math.PI, l2 = 3.5 + r() * 7.5, t = r();
          x2.strokeStyle = t < 0.42 ? "rgba(154,104,50,.92)" : t < 0.76 ? "rgba(116,78,40,.92)" : t < 0.92 ? "rgba(72,102,52,.88)" : "rgba(180,132,68,.85)";
          x2.beginPath();
          x2.moveTo(px, py);
          x2.lineTo(px + Math.cos(a) * l2, py + Math.sin(a) * l2);
          x2.stroke();
        }
        const FEUILLES_2D = ["rgba(172,94,42,.92)", "rgba(198,144,54,.90)", "rgba(130,74,38,.90)", "rgba(118,124,62,.86)", "rgba(186,112,48,.88)"];
        for (let i = 0; i < 220; i++) {
          const ang = r() * Math.PI * 2, dist = 26 + Math.sqrt(r()) * 212;
          const cx = 256 + Math.cos(ang) * dist, cy = 256 + Math.sin(ang) * dist, a = r() * Math.PI * 2, L = 4.5 + r() * 6.5, Wf = L * (0.42 + r() * 0.2);
          const ca2 = Math.cos(a), sa2 = Math.sin(a), nx2 = -sa2, ny2 = ca2;
          x2.fillStyle = FEUILLES_2D[i % FEUILLES_2D.length];
          x2.beginPath();
          x2.moveTo(cx + ca2 * L, cy + sa2 * L);
          x2.lineTo(cx + ca2 * L * 0.2 + nx2 * Wf, cy + sa2 * L * 0.2 + ny2 * Wf);
          x2.lineTo(cx - ca2 * L, cy - sa2 * L);
          x2.lineTo(cx + ca2 * L * 0.2 - nx2 * Wf, cy + sa2 * L * 0.2 - ny2 * Wf);
          x2.fill();
        }
        const tex = garder(new T.CanvasTexture(cv));
        tex.colorSpace = T.SRGBColorSpace;
        const sol2 = new T.Mesh(garder(new T.CircleGeometry(R * SOUS_SAPIN.rBord, 48).rotateX(-Math.PI / 2)), garder(C.auMonde(new T.MeshLambertMaterial({ map: tex, transparent: true, depthWrite: false }))));
        sol2.position.y = 0.012;
        sol2.raycast = () => {
        };
        grp.add(sol2);
      }
      const mesurerSurface = (obj) => {
        const NY = 40, NA = 48, grille = new Float32Array(NY * NA), v = new T.Vector3(), TAU = Math.PI * 2;
        obj.updateMatrixWorld(true);
        obj.traverse((m) => {
          if (!m.isMesh || !m.geometry?.attributes?.position) return;
          const p = m.geometry.attributes.position;
          for (let i = 0; i < p.count; i++) {
            v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld);
            const iy = Math.min(NY - 1, Math.max(0, Math.floor(v.y / H * NY)));
            let a = Math.atan2(v.x, v.z);
            if (a < 0) a += TAU;
            const ia = Math.floor(a / TAU * NA) % NA, rr = Math.hypot(v.x, v.z);
            if (rr > grille[iy * NA + ia]) grille[iy * NA + ia] = rr;
          }
        });
        for (let iy = 0; iy < NY; iy++) for (let ia = 0; ia < NA; ia++) if (!grille[iy * NA + ia])
          grille[iy * NA + ia] = Math.max(grille[iy * NA + (ia + NA - 1) % NA], grille[iy * NA + (ia + 1) % NA]);
        return (y, a) => {
          const fy = Math.min(NY - 1.001, Math.max(0, y / H * NY - 0.5)), y0 = Math.floor(fy), y1 = Math.min(NY - 1, y0 + 1), ty = fy - y0;
          let aa = a % TAU;
          if (aa < 0) aa += TAU;
          const fa = aa / TAU * NA, a0 = Math.floor(fa) % NA, a1 = (a0 + 1) % NA, ta = fa - Math.floor(fa);
          const g00 = grille[y0 * NA + a0], g01 = grille[y0 * NA + a1], g10 = grille[y1 * NA + a0], g11 = grille[y1 * NA + a1];
          const r0 = Math.max(g00, g01) * 0.55 + (g00 * (1 - ta) + g01 * ta) * 0.45;
          const r1 = Math.max(g10, g11) * 0.55 + (g10 * (1 - ta) + g11 * ta) * 0.45;
          return r0 * (1 - ty) + r1 * ty;
        };
      };
      let surSurface = null, surfacePrete = null;
      const chargerModele = async (essai = 0) => {
        const nom = "@evenements/noel-sapin.glb";
        try {
          const url = await window.__pcvRessource?.(nom, "model/gltf-binary");
          if (!url) throw "mod\xE8le pas encore lisible";
          const oct = await (await fetch(url)).arrayBuffer();
          URL.revokeObjectURL(url);
          if (window.__pcvBlobs?.[nom] === url) delete window.__pcvBlobs[nom];
          const gl = await new Promise((ok, ko) => new window.__pcvESM.GLTFLoader().parse(oct, "", ok, ko));
          gl.scene.traverse((m) => {
            if (!m.isMesh) return;
            const v = m.material;
            garder(m.geometry);
            m.raycast = () => {
            };
            m.material = garder(C.auMonde(new T.MeshLambertMaterial({ map: v.map && garder(v.map), normalMap: v.normalMap && garder(v.normalMap), side: T.DoubleSide })));
            v.dispose();
            enneiger(m.material);
          });
          const bb = new T.Box3().setFromObject(gl.scene), e = H / (bb.max.y - bb.min.y);
          gl.scene.scale.set(e * k, e, e * k);
          gl.scene.position.set(-(bb.min.x + bb.max.x) / 2 * e * k, -bb.min.y * e, -(bb.min.z + bb.max.z) / 2 * e * k);
          surfacePrete = mesurerSurface(gl.scene);
          figerDecor(gl.scene);
          grp.add(gl.scene);
          if (grp.parent && surSurface) surSurface(surfacePrete);
        } catch (e) {
          if (essai < 5) setTimeout(() => chargerModele(essai + 1), 1e4 * (essai + 1));
          else console.warn("sapin de No\xEBl : mod\xE8le illisible", e);
        }
      };
      chargerModele();
      const boules = [], N = 70;
      for (let i = 0; i < N; i++) {
        const t = (i + 0.5) / N, y = (0.05 + t * 0.85) * H, a = i * 2.399;
        const rr = rAt(y) * 0.9;
        boules.push([Math.sin(a) * rr, y - 0.1 * S, Math.cos(a) * rr, (0.2 - t * 0.1) * S]);
      }
      return {
        maillages: [grp],
        boules,
        brins: 6,
        echarpes: 4,
        sansPied: true,
        quandSurface: (fn) => {
          surSurface = fn;
          if (surfacePrete && grp.parent) fn(surfacePrete);
        },
        enveloppe: (t) => {
          const y = (0.06 + t * 0.84) * H;
          return { y, r: rAt(y) * 0.93 };
        }
      };
    };
    const FORMES_SAPIN = [
      // recette 1 : le cèdre à couronnes découpées. Quatre couronnes dodues qui se chevauchent ; le bord de chacune : 12 branches
      // arrondies au bout, séparées de creux en V (plus courts de 20 % et remontés : la découpe existe en plan et en hauteur) ;
      // le dessous replié vers le tronc, sombre ; couronnes tournées de 15° l'une sur l'autre ; neige en plaques sur les branches
      (H, y0, R, MONO) => {
        const S = H / 4, P = [], Cc = [], I = [], cv = new T.Color(), HAUT2 = new T.Color(5215587), MIL = new T.Color(3700044), DES = new T.Color(2181428), NEI = new T.Color(15857147), NEO = new T.Color(13622509);
        const COUR = [[0.4, 1.75, 1.2], [1.15, 2.5, 0.97], [1.9, 3.2, 0.74], [2.6, 3.75, 0.5], [3.2, 4.05, 0.3]], SEG = 144, NS = 12, boules = [], cour = [];
        COUR.forEach(([b0, h0, r0], i) => {
          const yb = b0 * S, yh = h0 * S, Rm = r0 * S * R / (1.2 * S), h = yh - yb, rot = i * Math.PI / 12, n = 12, base = P.length / 3;
          const lg = Array.from({ length: n }, (_, k) => 1 + 0.07 * Math.sin(k * 2.3 + i * 1.7));
          const bord = (a) => {
            const u = (a - rot) * n / (2 * Math.PI), k = (Math.round(u) % n + n) % n;
            return { g: Math.pow(Math.abs(Math.cos(u * Math.PI)), 0.7), L: lg[k], k };
          };
          for (let j = 0; j <= NS + 2; j++) for (let q = 0; q <= SEG; q++) {
            const a = q / SEG * Math.PI * 2, { g: g2, L, k } = bord(a), creux = (1 - g2) * 0.13 * S;
            let r, y;
            const Rp = (s2) => Rm * (1 + (L - 1) * s2) * (1 - 0.22 * (1 - g2) * Math.min(1, Math.max(0, (s2 - 0.72) / 0.28)));
            if (j <= NS) {
              const s2 = j / NS;
              r = Rp(s2) * (0.1 + 0.9 * Math.pow(s2, 0.85));
              y = yh - (h - creux * Math.min(1, Math.max(0, (s2 - 0.72) / 0.28))) * (s2 * 0.92 + 0.08 * Math.pow(s2, 4));
              cv.copy(HAUT2).lerp(MIL, s2);
              if (!MONO && i < 4 && s2 > 0.45 && s2 < 0.86 && g2 > 0.5 && (k + i) % 3) cv.lerp(NEI, Math.min(1, (g2 - 0.45) * 3.5) * (s2 < 0.53 ? (s2 - 0.45) / 0.08 : s2 > 0.78 ? (0.86 - s2) / 0.08 : 1)).lerp(NEO, 0.25 * s2);
            } else {
              const s2 = (j - NS) / 2;
              r = Rp(1) * (1 - 0.5 * s2);
              y = yb + creux + s2 * 0.14 * h;
              cv.copy(DES);
            }
            if (MONO) cv.set(3832400);
            P.push(Math.sin(a) * r, y, Math.cos(a) * r);
            Cc.push(cv.r, cv.g, cv.b);
          }
          for (let j = 0; j < NS + 2; j++) for (let q = 0; q < SEG; q++) {
            const a0 = base + j * (SEG + 1) + q, a1 = a0 + SEG + 1;
            I.push(a0, a1, a0 + 1, a0 + 1, a1, a1 + 1);
          }
          cour.push({ yb, yh, h, Rm });
          for (let k = 0; k < n; k++) if ((k * 5 + i * 3) % (i < 2 ? 2 : 3) === 0) {
            const a = rot + k / n * Math.PI * 2, rr = Rm * lg[k] * 0.97;
            boules.push([Math.sin(a) * rr, yb + 0.06 * S, Math.cos(a) * rr, (0.085 - i * 0.01) * S]);
          }
        });
        const rAt = (y) => {
          let m = 0;
          for (const c of cour) if (y >= c.yb && y <= c.yh) m = Math.max(m, c.Rm * (0.1 + 0.9 * Math.pow((c.yh - y) / c.h, 0.85)));
          return m;
        };
        return {
          maillages: [maillageCouleurs(geoCouleurs(P, Cc, I))],
          boules,
          brins: 4,
          enveloppe: (t) => {
            const y = (0.5 + t * 3.3) * S;
            return { y, r: rAt(y) * 1.06 };
          }
        };
      },
      // recette 2 : le sapin à bouquets de branches coiffés de neige. Cinq verticilles de bouquets (cônes à six pans couchés, la
      // pointe vers l'extérieur et un peu tombante) qui se recouvrent près du tronc et laissent des encoches au bout ; une cime ;
      // des calottes de neige en deux lobes sur le dessus de 14 bouquets, arrêtées avant le bout vert
      (H, y0, R, MONO) => {
        const S = H / 4, F = [], N = [], boules = [], cone = garder(new T.ConeGeometry(1, 1, 6, 3)), lentille = garder(new T.SphereGeometry(1, 12, 7));
        const VERT = 2975316, NV = [[0.8, 7, 1.25], [1.4, 7, 1.05], [2, 6, 0.82], [2.6, 5, 0.61], [3.2, 4, 0.38]], k0 = R / (1.25 * S);
        let nNeige = 0;
        NV.forEach(([yv, n, L0], i) => {
          for (let k = 0; k < n; k++) {
            const a = (k + i % 2 * 0.5) / n * Math.PI * 2 + i * 0.5, L = L0 * S * k0 * (1 + 0.08 * Math.sin(k * 2.1 + i)), w = L * (0.56 - i * 0.015), ep = L * 0.3, c = 0.2 + 0.03 * i;
            const m = new T.Matrix4().makeTranslation(0, yv * S, 0).multiply(new T.Matrix4().makeRotationY(a)).multiply(new T.Matrix4().makeRotationX(Math.PI / 2 + c)).multiply(new T.Matrix4().makeScale(w, L, ep)).multiply(new T.Matrix4().makeTranslation(0, 0.5, 0));
            F.push([cone, MONO ? 3832400 : VERT, m]);
            if (!MONO && (i < 3 && k % 2 === 0 || i >= 3 && k % 3 === 0) && nNeige < 16) {
              nNeige++;
              for (const [f, sc] of [[0.3, 1], [0.52, 0.78]]) {
                const dir = new T.Vector3(Math.sin(a) * Math.cos(c), -Math.sin(c), Math.cos(a) * Math.cos(c)), up = new T.Vector3(Math.sin(a) * Math.sin(c), Math.cos(c), Math.cos(a) * Math.sin(c));
                const ctr = new T.Vector3(0, yv * S, 0).addScaledVector(dir, L * f).addScaledVector(up, ep * 0.5 * (1 - f) * 0.9);
                N.push([lentille, 15791343, new T.Matrix4().makeTranslation(ctr.x, ctr.y, ctr.z).multiply(new T.Matrix4().makeRotationY(a)).multiply(new T.Matrix4().makeRotationX(c)).multiply(new T.Matrix4().makeScale(w * 0.5 * (1 - f) * 1.5 * sc, ep * 0.32, L * 0.2 * sc))]);
              }
            }
            if ((k + i) % 2 === 0) {
              const d = new T.Vector3(Math.sin(a) * Math.cos(c), -Math.sin(c), Math.cos(a) * Math.cos(c));
              boules.push([d.x * L * 0.9, yv * S + d.y * L * 0.9 - 0.14 * S * 0.5, d.z * L * 0.9, (0.1 - i * 8e-3) * S]);
            }
          }
        });
        F.push([cone, MONO ? 3832400 : VERT, M4(0, 3.45 * S, 0, 0.3 * S, 1.1 * S, 0.3 * S)], [garder(new T.CylinderGeometry(0.05, 0.15, 1, 8)), 7029286, M4(0, 1.8 * S, 0, S, 3.6 * S, S)]);
        const feuil = maillage(F, lambert());
        assombrirDessous(feuil.geometry, 0.48);
        const neige = N.length ? maillage(N, lambert()) : null;
        if (neige) assombrirDessous(neige.geometry, 0.8);
        const rAt = (y) => {
          const v = y / S;
          if (v <= 0.8) return 1.25 * S * k0 * 0.9;
          for (let i = 0; i < NV.length - 1; i++) if (v <= NV[i + 1][0]) {
            const t = (v - NV[i][0]) / (NV[i + 1][0] - NV[i][0]);
            return (NV[i][2] + (NV[i + 1][2] - NV[i][2]) * t) * S * k0 * 0.9;
          }
          return Math.max(0, 0.38 * S * k0 * (1 - (v - 3.2) / 0.8));
        };
        return { maillages: [feuil, ...neige ? [neige] : []], boules, brins: 3, enveloppe: (t) => {
          const y = (0.75 + t * 2.75) * S;
          return { y, r: rAt(y) * 0.66 };
        } };
      },
      // recette 3 : le sapin graphique à pans pleins. Un profil de demi-sapin en zigzag (quatre branches, des creux nets),
      // épaissi en pan, six pans à 60° ; faces vert sauge, chants vert foncé, facettes franches ; neige en bandes épaisses sur le
      // haut de quelques branches, arrêtées avant les creux ; pastilles bombées sur les pans
      (H, y0, R, MONO) => {
        const S = H / 4, k0 = R / (1.1 * S), PR = [[0, 0.75], [1.1, 0.6], [0.55, 1.2], [0.88, 1.15], [0.4, 1.85], [0.66, 1.8], [0.26, 2.5], [0.45, 2.45], [0.12, 3.1], [0.25, 3.05], [0, 4]];
        const forme = new T.Shape();
        PR.forEach(([r, y], i) => i ? forme.lineTo(r * S * k0, y * S) : forme.moveTo(r * S * k0, y * S));
        forme.lineTo(0, 0.75 * S);
        const ep = 0.11 * S, pan = new T.ExtrudeGeometry(forme, { depth: ep, bevelEnabled: true, bevelThickness: 0.02 * S, bevelSize: 0.015 * S, bevelSegments: 1 }).toNonIndexed();
        pan.translate(0, 0, -ep / 2);
        pan.computeVertexNormals();
        const FACE = new T.Color(MONO ? 3832400 : 5146208), CHANT = new T.Color(MONO ? 3832400 : 3234371), cc = [], nn = pan.attributes.normal;
        for (let i = 0; i < nn.count; i++) {
          const c = Math.abs(nn.getZ(i)) > 0.7 ? FACE : CHANT;
          cc.push(c.r, c.g, c.b);
        }
        pan.setAttribute("color", new T.Float32BufferAttribute(cc, 3));
        garder(pan);
        const F = [], N = [], boules = [], barre = garder(new T.BoxGeometry(1, 1, 1));
        const PP = [], PC = [], src = pan.attributes.position, v = new T.Vector3();
        for (let k = 0; k < 6; k++) {
          const a = k * Math.PI / 3 + 0.2, mr = new T.Matrix4().makeRotationY(a - Math.PI / 2);
          for (let i = 0; i < src.count; i++) {
            v.fromBufferAttribute(src, i).applyMatrix4(mr);
            PP.push(v.x, v.y, v.z);
            PC.push(cc[i * 3], cc[i * 3 + 1], cc[i * 3 + 2]);
          }
          for (let b = 0; b < 4; b++) {
            if (true) continue;
            const mx = x1 + dx * 0.3 + Math.sin(an) * 0.03 * S, my = Y1 + dy * 0.3 - Math.cos(an) * 0.03 * S;
            N.push([barre, 15857147, new T.Matrix4().makeRotationY(a - Math.PI / 2).multiply(new T.Matrix4().makeTranslation(mx, my, 0)).multiply(new T.Matrix4().makeRotationZ(an)).multiply(new T.Matrix4().makeScale(l, 0.06 * S, ep + 0.05 * S))]);
          }
          for (let b = 0; b < 5; b++) if ((k * 3 + b) % 3 === 0 || b === 0 && k % 2 === 0) {
            const [r1, y1] = PR[1 + b * 2], rr = r1 * S * k0 * 0.72, yy = y1 * S + 0.12 * S, cs = Math.cos(a - Math.PI / 2), sn = Math.sin(a - Math.PI / 2);
            const lx = rr, lz = ep / 2 + 0.05 * S;
            boules.push([lx * cs + lz * sn, yy, -lx * sn + lz * cs, (0.09 - b * 8e-3) * S]);
          }
        }
        F.push([garder(new T.CylinderGeometry(0.1, 0.12, 1, 8)), 7029286, M4(0, 0.4 * S, 0, S, 0.8 * S, S)], [garder(new T.ConeGeometry(1, 1, 6)), MONO ? 3832400 : 3234371, M4(0, 2.35 * S, 0, 0.42 * S * k0, 3.3 * S, 0.42 * S * k0, 0.2)]);
        const pans = maillageCouleurs(geoCouleurs(PP, PC), { flatShading: true }), feuil = maillage(F, lambert());
        const neige = N.length ? maillage(N, lambert({ flatShading: true })) : null;
        const tips = [[0, 1.1], [0.6, 1.1], [1.15, 0.88], [1.8, 0.66], [2.45, 0.45], [3.05, 0.25], [4, 0]];
        const rAt = (y) => {
          const v2 = y / S;
          for (let i = 0; i < tips.length - 1; i++) if (v2 <= tips[i + 1][0]) {
            const t = (v2 - tips[i][0]) / (tips[i + 1][0] - tips[i][0]);
            return (tips[i][1] + (tips[i + 1][1] - tips[i][1]) * t) * S * k0;
          }
          return 0;
        };
        return { maillages: [pans, feuil, ...neige ? [neige] : []], boules, brins: 2, enveloppe: (t) => {
          const y = (0.7 + t * 2.9) * S;
          return { y, r: rAt(y) * 0.75 };
        } };
      }
    ];
    const grandSapin = (x, z) => {
      const r = hasard(41), grp = new T.Group(), q = new T.Matrix4(), c = new T.Color(), H = GS.h, R = GS.r, y0 = GS.pied;
      grp.position.set(x, 0, z);
      const VAR = +(lireLS("pcv-noel-sapin") || 0), MONO = lireLS("pcv-noel-sapin-mono") === "1", UNI = new T.Color(3832400);
      const autre = VAR >= 1 && VAR <= 3 ? FORMES_SAPIN[VAR - 1](H, y0, R, MONO) : MODELE ? sapinModele(H, R) : null;
      const NE = 9, SEG = 120, RANGS = 16;
      const etg = Array.from({ length: NE }, (_, i) => {
        const t = i / (NE - 1), yb = y0 + 0.1 + t * (H - y0 - 1.15) * 0.97, rr = R * (1 - t * 0.86) * (1 + 0.04 * Math.sin(i * 1.7)), h = (H - y0) / NE * 1.9 * (1 - t * 0.25);
        return { yb, r: rr, h, lobes: Math.round(9 + rr * 3.2), dec: i * 0.77 };
      });
      const rayonE = (e, a) => {
        const l2 = Math.pow(Math.abs(Math.cos(a * e.lobes / 2 + e.dec)), 0.55);
        return e.r * (0.9 + 0.12 * l2);
      };
      const ici = (e, a, s) => {
        const rr = rayonE(e, a) * s, y = e.yb + e.h * (1 - Math.pow(s, 1.7)) - 0.12 * e.h * Math.pow(s, 6);
        return [Math.sin(a) * rr, y, Math.cos(a) * rr];
      };
      const fpos = [], cols = [], idx = [];
      const cv = new T.Color(), cS = new T.Color(), FONCE = new T.Color(1526316), MOYEN = new T.Color(2915655), CLAIR = new T.Color(5680482), ECLAT = new T.Color(10476682), NEIGE_T = new T.Color(15988732), NEIGE_O = new T.Color(13228268);
      const grille = (f, lignes, couleur) => {
        const base = fpos.length / 3;
        for (let j = 0; j <= lignes; j++) for (let k = 0; k <= SEG; k++) {
          const a = k / SEG * Math.PI * 2, [px, py, pz] = f(a, j / lignes);
          fpos.push(px, py, pz);
          couleur(a, j / lignes, cv);
          cols.push(cv.r, cv.g, cv.b);
        }
        for (let j = 0; j < lignes; j++) for (let k = 0; k < SEG; k++) {
          const a0 = base + j * (SEG + 1) + k, a1 = a0 + SEG + 1;
          idx.push(a0, a1, a0 + 1, a0 + 1, a1, a1 + 1);
        }
      };
      etg.forEach((e, i) => {
        const t = i / (NE - 1);
        grille((a, s) => ici(e, a, Math.max(0.02, s)), RANGS, (a, s, c2) => {
          const l2 = Math.pow(Math.abs(Math.cos(a * e.lobes / 2 + e.dec)), 0.55);
          c2.copy(FONCE).lerp(MOYEN, Math.min(1, s * 1.6)).lerp(CLAIR, Math.max(0, s - 0.55) * 2).lerp(ECLAT, Math.max(0, s - 0.9) * 7 * l2 * 0.55);
          c2.multiplyScalar(0.92 + 0.14 * t);
        });
        grille((a, s) => {
          const [px, py, pz] = ici(e, a, 1);
          const k = 1 - s;
          return [px * (k * 0.97 + 0.03), py - 0.02 - s * e.h * 0.12, pz * (k * 0.97 + 0.03)];
        }, 4, (a, s, c2) => c2.copy(FONCE).multiplyScalar(0.7));
        if (i < NE) grille(
          (a, s) => {
            const l2 = Math.pow(Math.abs(Math.cos(a * e.lobes / 2 + e.dec)), 0.55), fin = 0.5 + 0.16 * l2 + 0.05 * Math.sin(a * 3 + i), ss = s * fin, [px, py, pz] = ici(e, a, Math.max(0.02, ss));
            const ep = (0.05 + 0.04 * (1 - s)) * e.h * (1 - Math.pow(s, 4)) + 0.012;
            return [px * 1.012, py + ep - (s > 0.92 ? (s - 0.92) * e.h * 0.5 : 0), pz * 1.012];
          },
          7,
          (a, s, c2) => c2.copy(NEIGE_T).lerp(NEIGE_O, Math.pow(s, 3) * 0.7)
        );
      });
      const feuil = new T.BufferGeometry();
      feuil.setAttribute("position", new T.Float32BufferAttribute(fpos, 3));
      feuil.setAttribute("color", new T.Float32BufferAttribute(cols, 3));
      feuil.setIndex(idx);
      feuil.computeVertexNormals();
      garder(feuil);
      const jupe = garder(new T.LatheGeometry([new T.Vector2(0.35, 0.42), new T.Vector2(1.2, 0.2), new T.Vector2(2.05, 0.07), new T.Vector2(2.25, 0.02), new T.Vector2(2.2, 1e-3)], 64));
      {
        const p = jupe.attributes.position, v = new T.Vector3();
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i);
          const a = Math.atan2(v.x, v.z), k = 1 + 0.035 * Math.sin(a * 11) * Math.min(1, Math.hypot(v.x, v.z) / 2);
          p.setXYZ(i, v.x * k, v.y + 0.02 * Math.sin(a * 11), v.z * k);
        }
        jupe.computeVertexNormals();
      }
      if (MONO) {
        const cc = feuil.attributes.color;
        for (let i = 0; i < cc.count; i++) cc.setXYZ(i, UNI.r, UNI.g, UNI.b);
      }
      if (autre) for (const m of autre.maillages) grp.add(m);
      else {
        const fm = new T.Mesh(feuil, lambert());
        fm.raycast = () => {
        };
        grp.add(fm);
      }
      if (!autre?.sansPied) grp.add(maillage([[garder(new T.CylinderGeometry(0.24, 0.32, y0 + 0.5, 14)), 7029286, M4(0, (y0 + 0.5) / 2, 0)], ...MONO ? [] : [
        [jupe, 11739179, M4()],
        [garder(new T.TorusGeometry(2.2, 0.09, 10, 96).rotateX(Math.PI / 2)), 16052714, M4(0, 0.06, 0)]
      ]], lambert()));
      const enveloppe = autre ? autre.enveloppe : (t) => {
        const f = t * (NE - 1), i = Math.min(NE - 2, Math.floor(f)), k = f - i, A = etg[i], B = etg[i + 1];
        return { y: A.yb + (B.yb - A.yb) * k, r: A.r + (B.r - A.r) * k };
      };
      const pb = autre ? autre.boules : [];
      if (!autre) etg.forEach((e, i) => {
        for (let k = 0; k < e.lobes; k++) {
          if ((k + i) % 2) continue;
          const a = k / e.lobes * Math.PI * 2 - e.dec * 2 / e.lobes, [px, py, pz] = ici(e, a, 0.97);
          pb.push([px * 1.02, py - 0.14 * (1 - i / NE) - 0.05, pz * 1.02, 0.1 + 0.07 * (1 - i / NE)]);
        }
      });
      const boules = new T.InstancedMesh(garder(new T.SphereGeometry(1, 16, 12)), garder(C.auMonde(new T.MeshPhongMaterial({ shininess: 120, specular: 16777215 }))), pb.length), BC = [13114923, 14723370, 14212582, 2772904];
      pb.forEach(([bx, by, bz, bs], i) => {
        boules.setMatrixAt(i, q.makeScale(bs, bs, bs).setPosition(bx, by, bz));
        boules.setColorAt(i, c.set(BC[i % BC.length]));
      });
      if (!MONO) grp.add(boules);
      const amp = [], ACH = MODELE ? [16730698, 4906602, 16765498, 4891391, 16743126, 16753210] : [16765066, 16765066, 16760944, 16769712, 16765066, 16751186];
      const BR = autre?.brins || 6;
      for (let b = 0; b < (MONO ? 0 : BR); b++) {
        const n = Math.round(840 / BR);
        for (let i = 0; i < n; i++) {
          const s = i / n, t = Math.min(0.985, (b + s) / BR), a = b * 2.3 + s * 1.3 * Math.PI * 2, E2 = enveloppe(t), sag = 0.12 * Math.sin(s * n / 7 * Math.PI) ** 2;
          const rr = E2.r * 0.9 + 0.08;
          amp.push([Math.sin(a) * rr, E2.y + 0.15 - sag, Math.cos(a) * rr, ACH[(i * 5 + b) % ACH.length], a, r()]);
        }
      }
      const geo = garder(new T.BufferGeometry());
      const remplirPoints = (rSurf, extras = []) => {
        const tot = amp.length + extras.length;
        const pos = new Float32Array(tot * 3), col = new Float32Array(tot * 3), ph = new Float32Array(tot), tai = new Float32Array(tot), seul = new Float32Array(tot);
        amp.forEach(([ax, ay, az, cc, a, p0], i) => {
          const rBase = Math.hypot(ax, az), rFin = rSurf ? Math.max(rBase, rSurf(ay, a) + 0.065) : rBase;
          pos.set([Math.sin(a) * rFin, ay, Math.cos(a) * rFin], i * 3);
          c.set(cc);
          col.set([c.r, c.g, c.b], i * 3);
          ph[i] = p0;
          tai[i] = 1;
          seul[i] = 0;
        });
        extras.forEach(([ex, ey, ez, _rad, cc], k) => {
          const i = amp.length + k;
          pos.set([ex, ey, ez], i * 3);
          c.set(cc);
          col.set([c.r, c.g, c.b], i * 3);
          ph[i] = (Math.sin(Math.floor(ex * 7) * 12.9898 + Math.floor(ey * 7) * 78.233 + Math.floor(ez * 7) * 37.719) * 43758.5453 % 1 + 1) % 1;
          tai[i] = 2.65;
          seul[i] = 1;
        });
        geo.setAttribute("position", new T.BufferAttribute(pos, 3));
        geo.setAttribute("color", new T.BufferAttribute(col, 3));
        geo.setAttribute("ph", new T.BufferAttribute(ph, 1));
        geo.setAttribute("aTaille", new T.BufferAttribute(tai, 1));
        geo.setAttribute("aSeulHalo", new T.BufferAttribute(seul, 1));
        geo.computeBoundingSphere();
      };
      remplirPoints(null);
      const u = { temps: { value: 0 }, haut: { value: 800 }, taille: { value: 0.095 }, nuit: { value: 0 }, eclat: { value: 1 } };
      const points = (lueur) => {
        const p = new T.Points(geo, garder(new T.ShaderMaterial({
          name: "pcv-lanterne",
          uniforms: u,
          transparent: true,
          depthWrite: false,
          ...lueur ? { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor } : { blending: T.NormalBlending },
          // (11/12, l'auteur : « une lumière à moitié blanche bizarre ») caméra au ras du sapin : un halo devenait un disque plus grand que l écran ; (11/12, réveillon) l éclat de la fête grossit aussi ampoules et halos ; (12/12) ces commentaires étaient dans le GLSL et masquaient la fin de main()
          vertexShader: `attribute float ph, aTaille, aSeulHalo; attribute vec3 color; uniform float temps, haut, taille, nuit, eclat; varying vec3 vC; varying float vA;
          void main() { float s = .68 + .32 * sin(temps * (1.2 + ph * 1.8) + ph * 40.); vC = color * eclat; vA = s;
            vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
            float dist = max(1., -mv.z);
            ${lueur ? "gl_PointSize = min(haut * (.036 + .042 * aSeulHalo), haut * taille * aTaille * (3.8 + 1.4 * nuit) * (1. + (eclat - 1.) * nuit * 1.4) / dist);" : "gl_PointSize = aSeulHalo > .5 ? 0. : min(haut * .018, haut * taille * (1. + (eclat - 1.) * nuit * .8) / dist);"} }`,
          fragmentShader: `uniform float nuit; varying vec3 vC; varying float vA; void main() { float d = length(gl_PointCoord - .5);
          if (d > .5) discard;
          vec3 cs = pow(clamp(vC, 0., 1.), vec3(1. / 2.2));
          vec3 warm = vec3(1., .98, .90);
          ${lueur ? "float r = d * 2.; float gIn = exp(-r * r * 10.); float gOut = pow(max(0., 1. - r), 2.55); float f = (.46 + .32 * nuit) * vA; vec3 rgb = mix(cs, warm, gIn * (.20 + .12 * nuit)) * (gIn * .68 + gOut * .34) * f; float a = (gIn * .26 + gOut * .15) * (1. - nuit * .84) * vA; gl_FragColor = vec4(rgb, a);" : "float edge = 1. - smoothstep(.36, .5, d); float hot = 1. - smoothstep(0., .30, d); gl_FragColor = vec4(mix(cs * 1.12, warm, .16 + hot * .78) * (.86 + .20 * vA), edge);"} }`
        })));
        const v2 = new T.Vector2();
        p.onBeforeRender = (rendu) => {
          u.haut.value = rendu.getDrawingBufferSize(v2).y;
        };
        p.frustumCulled = false;
        return p;
      };
      const ampoules = points(false), halo = points(true);
      halo.renderOrder = 5;
      grp.add(ampoules, halo);
      const PALETTE_GUIR = [16727890, 16765494, 3715839, 4445292, 16747822, 16740036];
      const FRANGES_GAIES = [
        [12858992, 16739508, 16766700],
        [12749330, 16765494, 16774576],
        [2002774, 5038214, 12778720],
        [1864900, 4899583, 13430527],
        [12868118, 16749112, 16767669]
      ];
      const GUIRLANDES = {
        S: H / 8.4,
        segs: 14,
        cotesFil: 4,
        brinsFrange: 5,
        etages: [
          { y: 0.23, festons: 8, fleche: 0.46, dec: 0.25, type: "gourmande", fil: 14234949, baies: [16774885, 16727890], pasBaie: 0.24 },
          { y: 0.41, festons: 7, fleche: 0.42, dec: 0.95, type: "ampoules", fil: 2051887, pasAmpoule: 0.34, couleurs: PALETTE_GUIR },
          { y: 0.59, festons: 6, fleche: 0.35, dec: 0.55, type: "franges", fil: 15116334, teintes: FRANGES_GAIES },
          { y: 0.75, festons: 5, fleche: 0.27, dec: 1.25, type: "perles", fil: 14856770, perles: PALETTE_GUIR, inter: 16774102, etoiles: PALETTE_GUIR, ech: 0.94 }
        ],
        margeAttache: 0.022,
        margeBranche: 0.058,
        margeBoule: 0.058,
        rFilFranges: 0.018,
        rFilPerles: 0.015,
        rFilAmpoules: 0.017,
        pasFrange: 0.082,
        longFrange: 0.125,
        longPendante: 0.16,
        largFrange: 0.03,
        pasPerle: 0.152,
        rPerle: 0.064,
        rInter: 0.04,
        rBaie: 0.044,
        rAmpoule: 0.104,
        chuteAmpoule: 0.142,
        hautSujet: 0.46,
        rEtoile: 0.215
      };
      const echarpes = new T.Group(), nGuir = MONO ? 0 : autre?.echarpes || 0;
      if (nGuir > 0) {
        const matFranges = garder(C.auMonde(new T.MeshPhongMaterial({ vertexColors: true, shininess: 110, specular: 16775388, side: T.DoubleSide })));
        const avantF = matFranges.onBeforeCompile;
        matFranges.onBeforeCompile = (sh, r2) => {
          avantF(sh, r2);
          sh.uniforms.pcvTemps = u.temps;
          sh.uniforms.pcvNuit = u.nuit;
          sh.uniforms.pcvEclat = u.eclat;
          sh.vertexShader = sh.vertexShader.replace("void main() {", "attribute float aScint; varying float pcvScint; varying vec3 pcvGuirP;\nvoid main() {").replace("#include <begin_vertex>", "#include <begin_vertex>\npcvScint = aScint; pcvGuirP = position;");
          sh.fragmentShader = sh.fragmentShader.replace("void main() {", "uniform float pcvTemps, pcvNuit, pcvEclat; varying float pcvScint; varying vec3 pcvGuirP;\nvoid main() {").replace(
            "#include <opaque_fragment>",
            `if (pcvScint > .01) { vec3 cl = floor(pcvGuirP * 11.); float ph = fract(sin(dot(cl, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
                float sc = pow(.5 + .5 * sin(pcvTemps * (2.2 + ph * 2.6) + ph * 62.8318), 10.);
                outgoingLight += diffuseColor.rgb * (.16 + .24 * pcvNuit) * pcvScint * pcvEclat;
                outgoingLight += mix(diffuseColor.rgb, vec3(1., .98, .9), .72) * pcvScint * sc * (.48 + .38 * pcvNuit) * pcvEclat; }
              #include <opaque_fragment>`
          );
        };
        const geoPerle = garder(new T.SphereGeometry(1, 10, 8));
        const matPerle = garder(C.auMonde(new T.MeshPhongMaterial({ shininess: 140, specular: 16777215 })));
        const geoAmpoule = garder(new T.LatheGeometry([
          new T.Vector2(0.01, -1.05),
          new T.Vector2(0.58, -0.92),
          new T.Vector2(0.95, -0.52),
          new T.Vector2(1, -0.05),
          new T.Vector2(0.84, 0.46),
          new T.Vector2(0.54, 0.82),
          new T.Vector2(0.44, 1)
        ], 10));
        const matAmpoule = garder(C.auMonde(new T.MeshPhongMaterial({ name: "pcv-lanterne", shininess: 160, specular: 16777215 })));
        const avantA = matAmpoule.onBeforeCompile;
        matAmpoule.onBeforeCompile = (sh, r2) => {
          avantA(sh, r2);
          sh.uniforms.pcvTemps = u.temps;
          sh.uniforms.pcvNuit = u.nuit;
          sh.uniforms.pcvEclat = u.eclat;
          sh.vertexShader = sh.vertexShader.replace("void main() {", "varying vec3 pcvAmpP;\nvoid main() {").replace("#include <begin_vertex>", "#include <begin_vertex>\n#ifdef USE_INSTANCING\npcvAmpP = (instanceMatrix * vec4(0., 0., 0., 1.)).xyz;\n#else\npcvAmpP = position;\n#endif");
          sh.fragmentShader = sh.fragmentShader.replace("void main() {", "uniform float pcvTemps, pcvNuit, pcvEclat; varying vec3 pcvAmpP;\nvoid main() {").replace(
            "#include <opaque_fragment>",
            `{ float ph = fract(sin(dot(floor(pcvAmpP * 7.), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
                float puls = .76 + .24 * sin(pcvTemps * (1.6 + ph * 1.8) + ph * 62.8318);
                float coeur = pow(clamp(abs(normal.z), 0., 1.), 2.4);
                vec3 teinte = mix(diffuseColor.rgb * 1.18, vec3(1., .98, .90), .12 + .78 * coeur);
                outgoingLight = outgoingLight * .25 + teinte * (.66 + .48 * pcvNuit) * puls * pcvEclat;
                outgoingLight += teinte * (.14 + .22 * pcvNuit) * coeur * puls * pcvEclat; }
              #include <opaque_fragment>`
          );
        };
        const rSurfDefaut = (y) => enveloppe(Math.min(1, Math.max(0, (y / H - 0.06) / 0.84))).r * 1.16;
        let geoFilsCourante = null;
        const construireGuirlandes = (rSurf) => {
          if (geoFilsCourante) {
            geoFilsCourante.dispose();
            geoFilsCourante = null;
          }
          echarpes.clear();
          const S = GUIRLANDES.S, TAU = Math.PI * 2, posF = [], norF = [], colF = [], sciF = [], perles = [], ampoulesG = [];
          const ca = new T.Color(), cb = new T.Color(), cc = new T.Color();
          const tri = (ax, ay, az, bx, by, bz, cx, cy, cz, nx, ny, nz, cA, cB, cC, sA, sB, sC) => {
            posF.push(ax, ay, az, bx, by, bz, cx, cy, cz);
            norF.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
            colF.push(cA.r, cA.g, cA.b, cB.r, cB.g, cB.b, cC.r, cC.g, cC.b);
            sciF.push(sA, sB, sC);
          };
          const ajouterFil = (pts, rad, hex) => {
            ca.set(hex);
            const n = pts.length, cf = GUIRLANDES.cotesFil;
            const anneaux = pts.map((p, i) => {
              const pm = pts[(i + n - 1) % n], pp = pts[(i + 1) % n];
              let tx = pp.x - pm.x, ty = pp.y - pm.y, tz = pp.z - pm.z, tl = Math.hypot(tx, ty, tz) || 1;
              tx /= tl;
              ty /= tl;
              tz /= tl;
              const rn = Math.hypot(p.x, p.z) || 1;
              let ux = p.x / rn, uy = 0, uz = p.z / rn, dot = ux * tx + uz * tz;
              ux -= dot * tx;
              uy -= dot * ty;
              uz -= dot * tz;
              const ul = Math.hypot(ux, uy, uz) || 1;
              ux /= ul;
              uy /= ul;
              uz /= ul;
              const vx = ty * uz - tz * uy, vy = tz * ux - tx * uz, vz = tx * uy - ty * ux;
              const ring = [];
              for (let k = 0; k < cf; k++) {
                const ang = k / cf * TAU, cs = Math.cos(ang), sn = Math.sin(ang);
                const nx = ux * cs + vx * sn, ny = uy * cs + vy * sn, nz = uz * cs + vz * sn;
                ring.push([p.x + nx * rad, p.y + ny * rad, p.z + nz * rad, nx, ny, nz]);
              }
              return ring;
            });
            for (let i = 0; i < n; i++) {
              const A = anneaux[i], B = anneaux[(i + 1) % n];
              for (let k = 0; k < cf; k++) {
                const k2 = (k + 1) % cf, a0 = A[k], a1 = A[k2], b0 = B[k], b1 = B[k2];
                const nx = (a0[3] + a1[3] + b0[3] + b1[3]) * 0.25, ny = (a0[4] + a1[4] + b0[4] + b1[4]) * 0.25, nz = (a0[5] + a1[5] + b0[5] + b1[5]) * 0.25;
                tri(a0[0], a0[1], a0[2], b0[0], b0[1], b0[2], a1[0], a1[1], a1[2], nx, ny, nz, ca, ca, ca, 0, 0, 0);
                tri(a1[0], a1[1], a1[2], b0[0], b0[1], b0[2], b1[0], b1[1], b1[2], nx, ny, nz, ca, ca, ca, 0, 0, 0);
              }
            }
          };
          const repereSujet = (px, py, pz, tilt) => {
            const rn = Math.hypot(px, pz) || 1, fx = px / rn, fz = pz / rn;
            const rx0 = -fz, rz0 = fx, ct = Math.cos(tilt), st = Math.sin(tilt);
            const rx = rx0 * ct, ry = st, rz = rz0 * ct;
            const ux = -rx0 * st, uy = ct, uz = -rz0 * st;
            return { pt: (lx, ly, lz) => [px + rx * lx + ux * ly + fx * lz, py + ry * lx + uy * ly + 0, pz + rz * lx + uz * ly + fz * lz], fx, fz, rx, ry, rz, ux, uy, uz };
          };
          const ajouterMedaillon = (rep, cx, cy, cz, ex, ey, ez, hex, nPans = 8, scint = 0) => {
            ca.set(hex);
            cb.copy(ca).multiplyScalar(0.82);
            const fC = rep.pt(cx, cy, cz + ez), bC = rep.pt(cx, cy, cz - ez);
            const av = [], ar = [];
            for (let k = 0; k < nPans; k++) {
              const a = k / nPans * TAU, dx2 = Math.cos(a) * ex, dy2 = Math.sin(a) * ey;
              av.push(rep.pt(cx + dx2, cy + dy2, cz + ez * 0.55));
              ar.push(rep.pt(cx + dx2, cy + dy2, cz - ez * 0.55));
            }
            for (let k = 0; k < nPans; k++) {
              const k2 = (k + 1) % nPans, a0 = av[k], a1 = av[k2], b0 = ar[k], b1 = ar[k2];
              tri(fC[0], fC[1], fC[2], a0[0], a0[1], a0[2], a1[0], a1[1], a1[2], rep.fx, 0, rep.fz, ca, ca, ca, scint, scint, scint);
              tri(bC[0], bC[1], bC[2], b1[0], b1[1], b1[2], b0[0], b0[1], b0[2], -rep.fx, 0, -rep.fz, cb, cb, cb, 0, 0, 0);
              const am = (k + 0.5) / nPans * TAU, cxn = Math.cos(am), syn = Math.sin(am);
              const nx = rep.rx * cxn + rep.ux * syn, ny = rep.ry * cxn + rep.uy * syn, nz = rep.rz * cxn + rep.uz * syn;
              tri(a0[0], a0[1], a0[2], b0[0], b0[1], b0[2], a1[0], a1[1], a1[2], nx, ny, nz, cb, cb, cb, 0, 0, 0);
              tri(a1[0], a1[1], a1[2], b0[0], b0[1], b0[2], b1[0], b1[1], b1[2], nx, ny, nz, cb, cb, cb, 0, 0, 0);
            }
          };
          const ajouterSucreOrge = (px, py, pz, tilt) => {
            const h = GUIRLANDES.hautSujet * S, rep = repereSujet(px, py, pz, tilt), rad = h * 0.125, cotes = 6;
            const epine = [
              [0.25, -0.24],
              [0.21, -0.04],
              [0.07, 0.04],
              [-0.1, 0.03],
              [-0.21, -0.06],
              [-0.24, -0.22],
              [-0.24, -0.46],
              [-0.24, -0.72],
              [-0.24, -0.98]
            ].map(([x0, y02]) => [x0 * h, y02 * h]);
            const rings = epine.map((p, i) => {
              const pm = epine[Math.max(0, i - 1)], pp = epine[Math.min(epine.length - 1, i + 1)];
              let dx2 = pp[0] - pm[0], dy2 = pp[1] - pm[1], dl = Math.hypot(dx2, dy2) || 1;
              dx2 /= dl;
              dy2 /= dl;
              const nx2 = -dy2, ny2 = dx2, ring = [];
              for (let k = 0; k < cotes; k++) {
                const a = k / cotes * TAU, cs = Math.cos(a), sn = Math.sin(a);
                const pt = rep.pt(p[0] + nx2 * cs * rad, p[1] + ny2 * cs * rad, sn * rad);
                const nx = rep.rx * nx2 * cs + rep.ux * ny2 * cs + rep.fx * sn;
                const ny = rep.ry * nx2 * cs + rep.uy * ny2 * cs;
                const nz = rep.rz * nx2 * cs + rep.uz * ny2 * cs + rep.fz * sn;
                ring.push([pt[0], pt[1], pt[2], nx, ny, nz]);
              }
              return ring;
            });
            for (let i = 0; i < rings.length - 1; i++) {
              ca.set(i % 2 === 0 ? 15871550 : 16775922);
              const A = rings[i], B = rings[i + 1];
              for (let k = 0; k < cotes; k++) {
                const k2 = (k + 1) % cotes, a0 = A[k], a1 = A[k2], b0 = B[k], b1 = B[k2];
                const nx = (a0[3] + a1[3] + b0[3] + b1[3]) * 0.25, ny = (a0[4] + a1[4] + b0[4] + b1[4]) * 0.25, nz = (a0[5] + a1[5] + b0[5] + b1[5]) * 0.25;
                tri(a0[0], a0[1], a0[2], b0[0], b0[1], b0[2], a1[0], a1[1], a1[2], nx, ny, nz, ca, ca, ca, 0, 0, 0);
                tri(a1[0], a1[1], a1[2], b0[0], b0[1], b0[2], b1[0], b1[1], b1[2], nx, ny, nz, ca, ca, ca, 0, 0, 0);
              }
            }
          };
          const ajouterPainEpice = (px, py, pz, tilt, idx2) => {
            const h = GUIRLANDES.hautSujet * S, rep = repereSujet(px, py, pz, tilt), ep = h * 0.095;
            const BISCUIT = 14059586, GLACAGE = 16775920, ACCENT = PALETTE_GUIR[idx2 * 3 % PALETTE_GUIR.length];
            ajouterMedaillon(rep, 0, -0.04 * h, 0, 0.06 * h, 0.06 * h, ep * 0.5, 15871550, 6);
            ajouterMedaillon(rep, 0, -0.22 * h, 0, 0.21 * h, 0.2 * h, ep, BISCUIT, 8);
            ajouterMedaillon(rep, 0, -0.54 * h, 0, 0.24 * h, 0.24 * h, ep, BISCUIT, 8);
            ajouterMedaillon(rep, -0.3 * h, -0.47 * h, 0, 0.16 * h, 0.1 * h, ep * 0.85, BISCUIT, 6);
            ajouterMedaillon(rep, 0.3 * h, -0.47 * h, 0, 0.16 * h, 0.1 * h, ep * 0.85, BISCUIT, 6);
            ajouterMedaillon(rep, -0.13 * h, -0.84 * h, 0, 0.115 * h, 0.165 * h, ep * 0.85, BISCUIT, 6);
            ajouterMedaillon(rep, 0.13 * h, -0.84 * h, 0, 0.115 * h, 0.165 * h, ep * 0.85, BISCUIT, 6);
            ajouterMedaillon(rep, -0.075 * h, -0.19 * h, ep * 0.95, 0.045 * h, 0.045 * h, ep * 0.35, GLACAGE, 6, 0.18);
            ajouterMedaillon(rep, 0.075 * h, -0.19 * h, ep * 0.95, 0.045 * h, 0.045 * h, ep * 0.35, GLACAGE, 6, 0.18);
            ajouterMedaillon(rep, 0, -0.29 * h, ep * 0.95, 0.095 * h, 0.04 * h, ep * 0.3, GLACAGE, 6, 0.18);
            ajouterMedaillon(rep, 0, -0.41 * h, ep * 1, 0.125 * h, 0.055 * h, ep * 0.35, ACCENT, 6, 0.18);
            ajouterMedaillon(rep, 0, -0.54 * h, ep * 1, 0.055 * h, 0.055 * h, ep * 0.35, GLACAGE, 6, 0.18);
            ajouterMedaillon(rep, 0, -0.65 * h, ep * 1, 0.055 * h, 0.055 * h, ep * 0.35, ACCENT, 6, 0.18);
          };
          const ajouterDouille = (px, py, pz) => {
            const r2 = GUIRLANDES.rAmpoule * S * 0.56, h = GUIRLANDES.chuteAmpoule * S * 0.55, cotes = 6;
            ca.set(2643510);
            cb.set(14725688);
            const y02 = py, y1 = py - h * 0.7, y2 = py - h;
            for (let k = 0; k < cotes; k++) {
              const a0 = k / cotes * TAU, a1 = (k + 1) / cotes * TAU;
              const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
              const nx = Math.cos((a0 + a1) * 0.5), nz = Math.sin((a0 + a1) * 0.5);
              tri(px + c0 * r2 * 0.75, y02, pz + s0 * r2 * 0.75, px + c0 * r2, y1, pz + s0 * r2, px + c1 * r2 * 0.75, y02, pz + s1 * r2 * 0.75, nx, 0.2, nz, ca, ca, ca, 0, 0, 0);
              tri(px + c1 * r2 * 0.75, y02, pz + s1 * r2 * 0.75, px + c0 * r2, y1, pz + s0 * r2, px + c1 * r2, y1, pz + s1 * r2, nx, 0.2, nz, ca, ca, ca, 0, 0, 0);
              tri(px + c0 * r2, y1, pz + s0 * r2, px + c0 * r2 * 0.92, y2, pz + s0 * r2 * 0.92, px + c1 * r2, y1, pz + s1 * r2, nx, 0, nz, cb, cb, cb, 0, 0, 0);
              tri(px + c1 * r2, y1, pz + s1 * r2, px + c0 * r2 * 0.92, y2, pz + s0 * r2 * 0.92, px + c1 * r2 * 0.92, y2, pz + s1 * r2 * 0.92, nx, 0, nz, cb, cb, cb, 0, 0, 0);
            }
          };
          const ajouterEtoilePapier = (px, py, pz, hex, tilt) => {
            const R0 = GUIRLANDES.rEtoile * S, r0 = R0 * 0.44, ep = R0 * 0.34, rep = repereSujet(px, py, pz, tilt);
            ca.set(hex);
            cb.copy(ca).lerp(cc.set(16777215), 0.32);
            const cy = -R0 * 0.92, fC = rep.pt(0, cy, ep), bC = rep.pt(0, cy, -ep), ptsE = [];
            for (let k = 0; k < 10; k++) {
              const a = k / 10 * TAU + Math.PI / 2, rr = k % 2 === 0 ? R0 : r0;
              ptsE.push(rep.pt(Math.cos(a) * rr, cy + Math.sin(a) * rr, 0));
            }
            for (let k = 0; k < 10; k++) {
              const A = ptsE[k], B = ptsE[(k + 1) % 10];
              tri(fC[0], fC[1], fC[2], A[0], A[1], A[2], B[0], B[1], B[2], rep.fx, 0, rep.fz, cb, ca, ca, 0.5, 0.28, 0.28);
              tri(bC[0], bC[1], bC[2], B[0], B[1], B[2], A[0], A[1], A[2], -rep.fx, 0, -rep.fz, ca, ca, ca, 0.18, 0.18, 0.18);
            }
          };
          const ajouterFranges = (pts, teintes, segsParFeston) => {
            const n = pts.length, pas2 = GUIRLANDES.pasFrange * S, larg = GUIRLANDES.largFrange * S;
            for (let i = 0; i < n; i++) {
              const p0 = pts[i], p1 = pts[(i + 1) % n];
              const teinte = teintes[Math.floor(i / Math.max(1, Math.round(segsParFeston * 0.5))) % teintes.length];
              ca.set(teinte[0]);
              cb.set(teinte[1]);
              cc.set(teinte[2]);
              const dx2 = p1.x - p0.x, dy2 = p1.y - p0.y, dz = p1.z - p0.z, segL = Math.hypot(dx2, dy2, dz) || 1;
              const tx = dx2 / segL, ty = dy2 / segL, tz = dz / segL, nSt = Math.max(1, Math.round(segL / pas2));
              for (let st = 0; st < nSt; st++) {
                const u0 = st / nSt, px = p0.x + dx2 * u0, py = p0.y + dy2 * u0, pz = p0.z + dz * u0;
                const rn = Math.hypot(px, pz) || 1, ox = px / rn, oz = pz / rn, idx2 = i * GUIRLANDES.brinsFrange + st;
                for (let f = 0; f < GUIRLANDES.brinsFrange; f++) {
                  const ang = f / GUIRLANDES.brinsFrange * TAU + idx2 * 0.7;
                  let bx = ox * (0.45 + 0.55 * Math.cos(ang)) + tx * Math.sin(ang) * 0.45;
                  let by = Math.sin(ang) * 0.65 - 0.55;
                  let bz = oz * (0.45 + 0.55 * Math.cos(ang)) + tz * Math.sin(ang) * 0.45;
                  const bl = Math.hypot(bx, by, bz) || 1;
                  bx /= bl;
                  by /= bl;
                  bz /= bl;
                  let sx = by * tz - bz * ty, sy = bz * tx - bx * tz, sz = bx * ty - by * tx;
                  let sl = Math.hypot(sx, sy, sz);
                  if (sl < 0.1) {
                    sx = -oz;
                    sy = 0;
                    sz = ox;
                    sl = 1;
                  } else {
                    sx /= sl;
                    sy /= sl;
                    sz /= sl;
                  }
                  let nx = by * sz - bz * sy, ny = bz * sx - bx * sz, nz = bx * sy - by * sx;
                  const nl = Math.hypot(nx, ny, nz) || 1;
                  nx /= nl;
                  ny /= nl;
                  nz /= nl;
                  if (nx * ox + nz * oz < 0) {
                    nx = -nx;
                    ny = -ny;
                    nz = -nz;
                  }
                  const L = (f === 0 ? GUIRLANDES.longPendante : GUIRLANDES.longFrange) * S;
                  const mx = px + bx * L * 0.46, my = py + by * L * 0.46, mz = pz + bz * L * 0.46;
                  const ex = px + bx * L, ey = py + by * L, ez = pz + bz * L;
                  const lx = mx - sx * larg, ly = my - sy * larg, lz = mz - sz * larg;
                  const rx = mx + sx * larg, ry = my + sy * larg, rz = mz + sz * larg;
                  tri(px, py, pz, lx, ly, lz, rx, ry, rz, nx, ny, nz, ca, cb, cb, 0, 0.35, 0.35);
                  tri(lx, ly, lz, ex, ey, ez, rx, ry, rz, nx, ny, nz, cb, cc, cb, 0.35, 1, 0.35);
                }
              }
            }
          };
          const ecarterBoules = (px, py, pz, rad) => {
            const mBl = GUIRLANDES.margeBoule * S;
            for (const [bx, by, bz, bs] of pb) {
              const d = Math.hypot(px - bx, py - by, pz - bz), besoin = bs + rad + mBl;
              if (d < besoin) {
                const pousse = besoin - d + 0.02, rn = Math.hypot(px, pz) || 1;
                px += px / rn * pousse;
                pz += pz / rn * pousse;
              }
            }
            return [px, py, pz];
          };
          for (let b = 0; b < nGuir; b++) {
            const cfg = GUIRLANDES.etages[b % GUIRLANDES.etages.length], nf = cfg.festons, yBase = cfg.y * H, fleche = cfg.fleche * S;
            const mAtt = GUIRLANDES.margeAttache * S, mBr = GUIRLANDES.margeBranche * S, mBl = GUIRLANDES.margeBoule * S;
            const demi = (cfg.type === "franges" ? GUIRLANDES.longFrange * 0.55 : cfg.type === "ampoules" ? GUIRLANDES.rAmpoule * 1.35 : GUIRLANDES.rPerle * (cfg.ech || 1)) * S;
            const ancres = [];
            for (let f = 0; f < nf; f++) {
              const a0 = cfg.dec + f / nf * TAU, yk = yBase + Math.sin(f * 2.1 + b * 1.7) * 0.14 * S;
              let bestA = a0, bestR = rSurf(yk, a0);
              for (let st = -3; st <= 3; st++) {
                const aa = a0 + st * 0.04, rr = rSurf(yk, aa);
                if (rr > bestR) {
                  bestR = rr;
                  bestA = aa;
                }
              }
              ancres.push({ a: bestA, y: yk, r: bestR + mAtt });
            }
            const ptsR = [];
            for (let f = 0; f < nf; f++) {
              const A = ancres[f], B = ancres[(f + 1) % nf];
              let da = B.a - A.a;
              if (da <= 0) da += TAU;
              for (let j = 0; j < GUIRLANDES.segs; j++) {
                const u0 = j / GUIRLANDES.segs, a = A.a + da * u0, sag = 4 * u0 * (1 - u0);
                const y = A.y + (B.y - A.y) * u0 - fleche * sag, rChord = A.r + (B.r - A.r) * u0;
                const r2 = Math.max(rChord * (1 - 0.08 * sag), rSurf(y, a) + mBr * (0.45 + 0.55 * sag));
                ptsR.push({ a, y, r: r2, attache: j === 0, creux: j === Math.floor(GUIRLANDES.segs / 2), jFeston: j });
              }
            }
            for (let passe = 0; passe < 2; passe++) {
              const nxt = ptsR.map((p, i) => {
                const pm = ptsR[(i + ptsR.length - 1) % ptsR.length], pp = ptsR[(i + 1) % ptsR.length];
                return Math.max((pm.r + p.r * 2 + pp.r) * 0.25, rSurf(p.y, p.a) + mAtt);
              });
              for (let i = 0; i < ptsR.length; i++) ptsR[i].r = nxt[i];
            }
            const pts = ptsR.map((p) => {
              let px = Math.sin(p.a) * p.r, py = p.y, pz = Math.cos(p.a) * p.r;
              for (const [bx, by, bz, bs] of pb) {
                const d = Math.hypot(px - bx, py - by, pz - bz), besoin = bs + demi + mBl;
                if (d < besoin) {
                  const pousse = besoin - d + 0.015, rn = Math.hypot(px, pz) || 1;
                  px += px / rn * pousse;
                  pz += pz / rn * pousse;
                }
              }
              return { x: px, y: py, z: pz, attache: p.attache, creux: p.creux, jFeston: p.jFeston };
            });
            if (cfg.type === "gourmande") {
              ajouterFil(pts, GUIRLANDES.rFilPerles * S, cfg.fil);
              let sIdx = 0, bIdx = 0, acc = 0;
              const pasB = cfg.pasBaie * S;
              for (let i = 0; i < pts.length; i++) {
                const p0 = pts[i], p1 = pts[(i + 1) % pts.length];
                if (p0.jFeston === 3 || p0.jFeston === 7 || p0.jFeston === 11) {
                  const rn = Math.hypot(p0.x, p0.z) || 1, rOut = Math.max(rn + 0.12 * S, rSurf(p0.y - 0.2 * S, Math.atan2(p0.x, p0.z)) + 0.14 * S);
                  const [sx, sy, sz] = ecarterBoules(p0.x / rn * rOut, p0.y - 0.2 * S, p0.z / rn * rOut, 0.17 * S);
                  const tilt = (sIdx % 3 - 1) * 0.13;
                  if (sIdx % 2 === 0) ajouterSucreOrge(sx, sy + 0.2 * S, sz, tilt);
                  else ajouterPainEpice(sx, sy + 0.2 * S, sz, tilt, sIdx);
                  sIdx++;
                }
                const dx2 = p1.x - p0.x, dy2 = p1.y - p0.y, dz = p1.z - p0.z, segL = Math.hypot(dx2, dy2, dz);
                let d = pasB - acc;
                while (d < segL) {
                  const u0 = d / segL, rad = GUIRLANDES.rBaie * S;
                  const [bx2, by2, bz2] = ecarterBoules(p0.x + dx2 * u0, p0.y + dy2 * u0, p0.z + dz * u0, rad);
                  perles.push([bx2, by2, bz2, rad, cfg.baies[bIdx % cfg.baies.length]]);
                  bIdx++;
                  d += pasB;
                }
                acc = segL - (d - pasB);
              }
            } else if (cfg.type === "ampoules") {
              ajouterFil(pts, GUIRLANDES.rFilAmpoules * S, cfg.fil);
              const pas2 = cfg.pasAmpoule * S, rad = GUIRLANDES.rAmpoule * S, chute = GUIRLANDES.chuteAmpoule * S;
              let acc = 0, ai = 0;
              for (let i = 0; i < pts.length; i++) {
                const p0 = pts[i], p1 = pts[(i + 1) % pts.length];
                const dx2 = p1.x - p0.x, dy2 = p1.y - p0.y, dz = p1.z - p0.z, segL = Math.hypot(dx2, dy2, dz);
                let d = pas2 - acc;
                while (d < segL) {
                  const u0 = d / segL;
                  const ax0 = p0.x + dx2 * u0, ay0 = p0.y + dy2 * u0, az0 = p0.z + dz * u0;
                  const [ax, ay, az] = ecarterBoules(ax0, ay0 - chute, az0, rad);
                  ajouterDouille(ax, ay + chute, az);
                  ampoulesG.push([ax, ay, az, rad, cfg.couleurs[ai % cfg.couleurs.length]]);
                  ai++;
                  d += pas2;
                }
                acc = segL - (d - pas2);
              }
            } else if (cfg.type === "franges") {
              ajouterFil(pts, GUIRLANDES.rFilFranges * S, cfg.fil);
              ajouterFranges(pts, cfg.teintes, GUIRLANDES.segs);
            } else {
              ajouterFil(pts, GUIRLANDES.rFilPerles * S, cfg.fil);
              const ech = cfg.ech || 1, pas2 = GUIRLANDES.pasPerle * S;
              let acc = 0, bi = 0, ei = 0;
              for (let i = 0; i < pts.length; i++) {
                const p0 = pts[i], p1 = pts[(i + 1) % pts.length];
                if (p0.attache || p0.creux) {
                  const rn = Math.hypot(p0.x, p0.z) || 1, [ex, ey, ez] = ecarterBoules(p0.x + p0.x / rn * 0.04 * S, p0.y - GUIRLANDES.rEtoile * S * 0.8, p0.z + p0.z / rn * 0.04 * S, GUIRLANDES.rEtoile * S * 0.75);
                  ajouterEtoilePapier(ex, ey + GUIRLANDES.rEtoile * S * 0.8, ez, cfg.etoiles[ei % cfg.etoiles.length], (ei % 3 - 1) * 0.15);
                  ei++;
                  if (p0.attache) acc = 0;
                }
                const dx2 = p1.x - p0.x, dy2 = p1.y - p0.y, dz = p1.z - p0.z, segL = Math.hypot(dx2, dy2, dz);
                let d = pas2 - acc;
                while (d < segL) {
                  const u0 = d / segL, grande = bi % 2 === 0;
                  const rad = (grande ? GUIRLANDES.rPerle : GUIRLANDES.rInter) * S * ech;
                  const hex = grande ? cfg.perles[Math.floor(bi / 2) % cfg.perles.length] : cfg.inter;
                  const [px2, py2, pz2] = ecarterBoules(p0.x + dx2 * u0, p0.y + dy2 * u0, p0.z + dz * u0, rad);
                  perles.push([px2, py2, pz2, rad, hex]);
                  bi++;
                  d += pas2;
                }
                acc = segL - (d - pas2);
              }
            }
          }
          const geoFils = new T.BufferGeometry();
          geoFils.setAttribute("position", new T.Float32BufferAttribute(posF, 3));
          geoFils.setAttribute("normal", new T.Float32BufferAttribute(norF, 3));
          geoFils.setAttribute("color", new T.Float32BufferAttribute(colF, 3));
          geoFils.setAttribute("aScint", new T.Float32BufferAttribute(sciF, 1));
          geoFils.computeBoundingSphere();
          geoFilsCourante = garder(geoFils);
          const mFils = new T.Mesh(geoFils, matFranges);
          mFils.raycast = () => {
          };
          echarpes.add(mFils);
          if (perles.length) {
            const mPerles = new T.InstancedMesh(geoPerle, matPerle, perles.length);
            mPerles.raycast = () => {
            };
            perles.forEach(([px, py, pz, pr, hex], i) => {
              mPerles.setMatrixAt(i, q.makeScale(pr, pr, pr).setPosition(px, py, pz));
              mPerles.setColorAt(i, c.set(hex));
            });
            mPerles.instanceMatrix.needsUpdate = true;
            if (mPerles.instanceColor) mPerles.instanceColor.needsUpdate = true;
            echarpes.add(mPerles);
          }
          if (ampoulesG.length) {
            const mAmp = new T.InstancedMesh(geoAmpoule, matAmpoule, ampoulesG.length);
            mAmp.raycast = () => {
            };
            ampoulesG.forEach(([px, py, pz, pr, hex], i) => {
              mAmp.setMatrixAt(i, q.makeScale(pr, pr * 1.12, pr).setPosition(px, py, pz));
              mAmp.setColorAt(i, c.set(hex));
            });
            mAmp.instanceMatrix.needsUpdate = true;
            if (mAmp.instanceColor) mAmp.instanceColor.needsUpdate = true;
            echarpes.add(mAmp);
          }
          remplirPoints(rSurf, ampoulesG);
          figerDecor(echarpes);
        };
        construireGuirlandes(rSurfDefaut);
        autre?.quandSurface?.(construireGuirlandes);
      }
      grp.add(echarpes);
      const flaque = (rayonF, couleur, force) => {
        const m = new T.Mesh(
          garder(new T.PlaneGeometry(rayonF * 2, rayonF * 2).rotateX(-Math.PI / 2)),
          garder(new T.MeshBasicMaterial({ map: garder(rondDoux()), color: couleur, transparent: true, opacity: force, blending: T.AdditiveBlending, depthWrite: false, fog: false }))
        );
        m.position.y = 0.06;
        m.renderOrder = 2;
        m.visible = !EP;
        return m;
      };
      const pied2 = flaque(5.5, 16756832, 0.22);
      grp.add(pied2);
      const ES = Math.max(1, H / 8.4), etoile = new T.Group();
      etoile.position.set(0, H + 0.55 * ES, 0);
      etoile.scale.setScalar(ES);
      etoile.visible = false;
      const fac = (() => {
        const P = [], d = 0.26, pts = Array.from({ length: 10 }, (_, i) => {
          const rr = i % 2 ? 0.4 : 1, a = i / 10 * Math.PI * 2;
          return new T.Vector3(Math.sin(a) * rr, Math.cos(a) * rr, 0);
        });
        for (let i = 0; i < 10; i++) {
          const A = pts[i], B = pts[(i + 1) % 10];
          P.push(0, 0, d, ...A.toArray(), ...B.toArray(), 0, 0, -d, ...B.toArray(), ...A.toArray());
        }
        const gg = garder(new T.BufferGeometry());
        gg.setAttribute("position", new T.Float32BufferAttribute(P, 3));
        gg.computeVertexNormals();
        return gg;
      })();
      const or = new T.Mesh(fac, garder(new T.MeshPhongMaterial({ color: 16766554, emissive: 13142544, specular: 16777215, shininess: 140, flatShading: true, fog: false })));
      const couleurEtoile = or.material.color.clone(), couleurEteinte = new T.Color(10195581), emissionEtoile = or.material.emissive.clone();
      or.scale.setScalar(1.15);
      etoile.add(or);
      const coeurE = new T.Mesh(fac, garder(new T.MeshBasicMaterial({ color: 16774872, fog: false })));
      coeurE.scale.set(0.42, 0.42, 1.2);
      etoile.add(coeurE);
      const rayons = (() => {
        const cv2 = document.createElement("canvas");
        cv2.width = cv2.height = 256;
        const x2 = cv2.getContext("2d"), d = x2.createRadialGradient(128, 128, 0, 128, 128, 128);
        d.addColorStop(0, "rgba(255,246,214,1)");
        d.addColorStop(0.12, "rgba(255,226,150,.75)");
        d.addColorStop(0.4, "rgba(255,200,110,.18)");
        d.addColorStop(1, "rgba(255,190,100,0)");
        x2.fillStyle = d;
        x2.fillRect(0, 0, 256, 256);
        x2.translate(128, 128);
        for (let i = 0; i < 12; i++) {
          x2.rotate(Math.PI / 6);
          const l2 = i % 2 ? 80 : 124, g2 = x2.createLinearGradient(0, 0, l2, 0);
          g2.addColorStop(0, "rgba(255,240,200,.85)");
          g2.addColorStop(1, "rgba(255,220,160,0)");
          x2.fillStyle = g2;
          x2.beginPath();
          x2.moveTo(0, -3);
          x2.lineTo(l2, 0);
          x2.lineTo(0, 3);
          x2.fill();
        }
        return garder(new T.CanvasTexture(cv2));
      })();
      const eclat = new T.Mesh(garder(new T.PlaneGeometry(1, 1)), garder(new T.MeshBasicMaterial({ map: rayons, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false, opacity: 0.9, side: T.DoubleSide })));
      eclat.scale.setScalar(4.2);
      etoile.add(eclat);
      const lumEtoile = flaque(8, 16767120, 0.3);
      lumEtoile.visible = false;
      grp.add(etoile, lumEtoile);
      const corps = solide(x, z, R + 0.35);
      let allumageEtoile = 1;
      const appliquerAllumageEtoile = (k) => {
        allumageEtoile = Math.max(0, Math.min(1, Number(k) || 0));
        etoile.userData.allumage = allumageEtoile;
        etoile.userData.eteinte = allumageEtoile <= 0.01;
        or.material.color.copy(couleurEteinte).lerp(couleurEtoile, allumageEtoile);
        or.material.emissive.copy(emissionEtoile).multiplyScalar(allumageEtoile);
        coeurE.visible = allumageEtoile > 0.02;
        coeurE.scale.set(0.42 * allumageEtoile, 0.42 * allumageEtoile, 1.2 * allumageEtoile);
        eclat.visible = allumageEtoile > 0.02;
        lumEtoile.visible = etoile.visible && allumageEtoile > 0.02 && !EP;
      };
      const api2 = {
        grp,
        u,
        etoile,
        pos: [x, z],
        corps,
        sommet: () => new T.Vector3(x, H + 0.55 * ES, z),
        montrerEtoile: (oui, eteinte = false, kAllumage = eteinte ? 0 : 1) => {
          etoile.visible = !!oui;
          appliquerAllumageEtoile(oui ? eteinte ? 0 : kAllumage : 0);
        },
        allumerEtoile: (k) => {
          if (etoile.visible) appliquerAllumageEtoile(k);
        },
        maj: (t, nuit) => {
          u.temps.value = t;
          u.nuit.value = Number(nuit);
          pied2.material.opacity = 0.16 + 0.29 * Number(nuit);
          if (etoile.visible) {
            etoile.rotation.set(-0.2, 0, 0);
            const a = allumageEtoile;
            eclat.material.opacity = (0.5 + 0.45 * Number(nuit)) * a;
            eclat.rotation.z = t * 0.12;
            const k = 1 + 0.06 * Math.sin(t * 1.7);
            eclat.scale.setScalar(4.2 * k * (etoile.userData.flash || 1) * (0.25 + 0.75 * a));
            or.rotation.y = a > 0.02 ? Math.sin(t * 0.5) * 0.3 : 0;
            lumEtoile.material.opacity = (0.2 + 0.3 * Number(nuit)) * k * a;
          }
        }
      };
      for (const o of grp.children) if (o !== etoile) figerDecor(o);
      grp.updateMatrix();
      grp.matrixAutoUpdate = false;
      return api2;
    };
    const rondDoux = () => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 64;
      const x = cv.getContext("2d"), d = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      d.addColorStop(0, "rgba(255,255,255,1)");
      d.addColorStop(0.35, "rgba(255,255,255,.35)");
      d.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = d;
      x.fillRect(0, 0, 64, 64);
      return new T.CanvasTexture(cv);
    };
    const REPOS = 2.5, HAUT = 22;
    const neiger = (n, vitesse) => {
      const nBase = n;
      n *= 4;
      const r = hasard(11), p = new Float32Array(n * 3), ph = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        p[i * 3] = (r() - 0.5) * 64;
        p[i * 3 + 1] = r() * HAUT;
        p[i * 3 + 2] = -30 + r() * 46;
        ph[i] = r();
      }
      const geo = garder(new T.BufferGeometry());
      geo.setAttribute("position", new T.BufferAttribute(p, 3));
      geo.setAttribute("ph", new T.BufferAttribute(ph, 1));
      geo.setDrawRange(0, nBase);
      const u = { bourrasque, uTempete, pcvAccumulation: accumulation, pcvSapinSol: sapinSol, t: { value: 0 }, haut: { value: 800 }, v: { value: vitesse }, tSol: { value: sol.tex }, solLP: { value: new T.Vector2(sol.L, sol.P) }, lum: { value: 1 } };
      const m = new T.Points(geo, garder(new T.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        vertexShader: `attribute float ph; uniform float bourrasque, uTempete, t, haut, v, pcvAccumulation; uniform vec3 pcvSapinSol; uniform sampler2D tSol; uniform vec2 solLP; varying float a;
          vec2 balance(float tt) { return vec2(sin(tt * (.5 + ph * .8) + ph * 40.) * (.5 + .7 * bourrasque), cos(tt * (.4 + ph * .6) + ph * 23.) * (.35 + .45 * bourrasque)); }
          void main() { float c = v * (1. + 1.1 * bourrasque) * (.7 + .6 * ph), cycle = ${HAUT.toFixed(1)} + ${REPOS.toFixed(1)} * c, s = mod(position.y - t * c, cycle);
            float repos = ${REPOS.toFixed(1)} * c, age = max(0., (repos - s) / c); vec3 q = position;
            q.xz += balance(t - age);
            vec2 uv = (q.xz / solLP + .5); float sol = (texture2D(tSol, vec2(uv.x, uv.y)).r + uTempete * ${TEMPETE_HAUT.toFixed(2)}) * pcvAccumulation + .01;
            q.y = s > repos ? max(sol, s - repos) : sol;
            vec4 mv = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * mv;
            float fond = 1. - smoothstep(0., ${REPOS.toFixed(1)}, age);
            gl_PointSize = min(34., haut * (.09 + .1 * ph * ph) * (1. + .2 * bourrasque) * (.6 + .4 * fond) / max(1., -mv.z));
            a = fond * (1. - smoothstep(55., 80., -mv.z));
            if (pcvSapinSol.z > 0.) {
              float dS = distance(q.xz, pcvSapinSol.xy);
              float hAbri = ${GS.h.toFixed(2)} * max(0., 1. - dS / (pcvSapinSol.z * ${SOUS_SAPIN.rBord.toFixed(2)}));
              a *= smoothstep(hAbri - .35, hAbri + .15, q.y);
            } }`,
        fragmentShader: `varying float a; uniform float lum;
          void main() { float d = length(gl_PointCoord - .5); if (d > .5) discard;
            gl_FragColor = vec4(vec3(.97, .98, 1.) * lum, a * (1. - smoothstep(.3, .5, d)) * (.55 + .45 * lum)); }`
      })));
      const v2 = new T.Vector2();
      m.onBeforeRender = (rendu) => {
        u.haut.value = rendu.getDrawingBufferSize(v2).y;
      };
      const suivis = [];
      for (let i = 0; i < n; i += 10) suivis.push({ i, s: 99 });
      m.userData.atterrir = (t, poser) => {
        const limite = Math.min(Math.round(suivis.length * (1 + 3 * bourrasque.value) / 4), Math.ceil(m.geometry.drawRange.count / 10));
        for (let j = 0; j < limite; j++) {
          const f = suivis[j], i = f.i, k = ph[i], c = vitesse * (0.7 + 0.6 * k), cycle = HAUT + REPOS * c, repos = REPOS * c, s = ((p[i * 3 + 1] - t * c) % cycle + cycle) % cycle;
          if (f.s > repos && s <= repos) {
            const tt = t - (repos - s) / c, fx = p[i * 3] + Math.sin(tt * (0.5 + k * 0.8) + k * 40) * 0.5, fz = p[i * 3 + 2] + Math.cos(tt * (0.4 + k * 0.6) + k * 23) * 0.35;
            if (!(sapinSol.value.z > 0 && Math.hypot(fx - sapinSol.value.x, fz - sapinSol.value.y) < sapinSol.value.z * SOUS_SAPIN.rBord)) poser(fx, fz, 0.02 + 0.015 * k);
          }
          f.s = s;
        }
      };
      m.frustumCulled = false;
      m.renderOrder = 6;
      m.raycast = () => {
      };
      m.userData.u = u;
      m.userData.base = nBase;
      return m;
    };
    const bonnetGeo = () => {
      const P = [], pts = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        pts.push(new T.Vector2(0.98 * (1 - t) ** 1.15 + 0.04, t * 0.95));
      }
      const cone = garder(new T.LatheGeometry(pts, 20)), p = cone.attributes.position, v = new T.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const t = v.y / 0.95, b = t * t * t;
        p.setXYZ(i, v.x + b * 0.55, v.y - b * 0.38, v.z);
      }
      cone.computeVertexNormals();
      P.push([cone, 14165550, M4(0, 0.08, 0)]);
      P.push([garder(new T.TorusGeometry(1, 0.2, 10, 28).rotateX(Math.PI / 2)), 16447730, M4(0, 0.06, 0, 1.02, 1.05, 1.02)]);
      P.push([garder(new T.SphereGeometry(0.21, 12, 10)), 16447730, M4(0.6, 0.62, 0)]);
      return fondre(P);
    };
    const CHAPEAUX = 10, choisis = /* @__PURE__ */ new Map();
    const poserBonnet = (r, n, q, b, k = 1) => {
      const cm = r.tete;
      if (!cm?.meshes || !cm.boundingBox) return false;
      r.ecrireOs?.();
      r.objet.updateMatrixWorld(true);
      b.copy(cm.boundingBox);
      const haut = b.max.y - b.min.y, larg = (b.max.x - b.min.x) / 2 * k;
      q.copy(cm.meshes.matrixWorld).multiply(M4((b.min.x + b.max.x) / 2, b.min.y + haut * 0.7, (b.min.z + b.max.z) / 2 - larg * 0.08, larg * 0.98, larg * 1.05, larg * 0.98, 0, -0.2));
      bonnets.setMatrixAt(n, q);
      return true;
    };
    const BONNET = "pcv-noel-bonnet";
    const BONNETS_FOULE = [BONNET, "pcv-noel-bonnet-lutin", "pcv-noel-bonnet-hiver-bleu", "pcv-noel-bonnet-hiver-bordeaux"];
    const inscrireArticle = inscrireHorsCatalogue;
    const preparerBonnet = () => {
      const G = window.__pcvGardeRobe;
      if (!G?.prets) return null;
      inscrireArticle(BONNET, () => fabriquerBonnetNoel(T));
      inscrireArticle("pcv-noel-bonnet-lutin", () => fabriquerBonnetLutin(T));
      inscrireArticle("pcv-noel-bonnet-hiver-bleu", () => fabriquerBonnetHiver(T, 2842526, 16052196, 1983603, "Bonnet d'hiver bleu"));
      inscrireArticle("pcv-noel-bonnet-hiver-bordeaux", () => fabriquerBonnetHiver(T, 9315384, 16052196, 2517831, "Bonnet d'hiver bordeaux"));
      return G;
    };
    const chapeauDe = (G, id) => (G.prets.get(id)?.article || G.horsCatalogue.get(id)?.article)?.categorie === "chapeau";
    const hautDe = (G, id) => (G.prets.get(id)?.article || G.horsCatalogue.get(id)?.article)?.categorie === "haut";
    const coiffesFoule = /* @__PURE__ */ new Map();
    const vetusFoule = /* @__PURE__ */ new Map();
    const eligibleVetement = (G, f, r) => {
      if (!variante || !f || !r || f.qui?.rare) return false;
      if (G.porte(r).some((id) => hautDe(G, id))) return false;
      const idMii = G.idDe?.(f.qui?.donnees ?? r.charInfo);
      const tenueSauvee = idMii != null ? G.tenue?.(idMii) || [] : [];
      if (f.qui?.moi) {
        const tenueJoueur = [...f.qui?.tenue || [], ...tenueSauvee];
        if (tenueJoueur.some((id) => hautDe(G, id))) return false;
        return true;
      }
      if (f.qui?.tenue?.length || tenueSauvee.length) return false;
      return true;
    };
    const habillerFoule = (f, r) => {
      if (!variante) return false;
      const G = preparerVetementsHiver(T);
      if (!G || !eligibleVetement(G, f, r)) {
        if (f) vetusFoule.set(f, false);
        return false;
      }
      const idVet = choisirVetementHiver(f.cle ?? f.qui?.cle ?? f.qui?.nom ?? "", r.charInfo?.gender ?? r.d?.sexe ?? 0);
      G.habiller(r, [...G.porte(r), idVet]);
      vetusFoule.set(f, idVet);
      return true;
    };
    const vetementsFoule = () => {
      if (!variante) return;
      const G = preparerVetementsHiver(T);
      if (!G) return;
      let faits = 0;
      for (const f of C.foule() || []) {
        if (faits >= 6) break;
        const r = f.v;
        if (!r || !f.actif || f.prete || vetusFoule.has(f)) continue;
        if (!eligibleVetement(G, f, r)) {
          vetusFoule.set(f, false);
          continue;
        }
        const idVet = choisirVetementHiver(f.cle ?? f.qui?.cle ?? f.qui?.nom ?? "", r.charInfo?.gender ?? r.d?.sexe ?? 0);
        C.vetirFoule?.(f, [...G.porte(r), idVet]);
        vetusFoule.set(f, idVet);
        faits++;
      }
    };
    const oterLot = (carte, filtre, max = 6) => {
      const G = window.__pcvGardeRobe;
      if (!G) {
        carte.clear();
        return;
      }
      let faits = 0;
      for (const [f, v] of [...carte]) {
        if (faits >= max) break;
        carte.delete(f);
        if (v && f.v) {
          try {
            C.vetirFoule?.(f, G.porte(f.v).filter((id) => !filtre(id)));
          } catch (e) {
          }
          faits++;
        }
      }
    };
    const oterVetements = () => oterLot(vetusFoule, (id) => VETEMENTS_HIVER_SET.has(id), 6);
    const bonnetsFoule = () => {
      const G = variante === "3ds" && saisonCourante() === "noel" && preparerBonnet();
      if (!G) return;
      let n = 0, faits = 0;
      for (const v of coiffesFoule.values()) if (v) n++;
      for (const f of C.foule() || []) {
        if (n >= CHAPEAUX || faits >= 2) break;
        const r = f.v;
        if (!r || !f.actif || f.qui?.rare || f.prete || coiffesFoule.has(f)) continue;
        let h = 7;
        for (const ch of String(f.cle)) h = h * 31 + ch.charCodeAt(0) >>> 0;
        if (h % 5 !== 2) continue;
        const porte = G.porte(r);
        if (porte.some((id) => chapeauDe(G, id))) {
          coiffesFoule.set(f, false);
          continue;
        }
        const idBonnet = BONNETS_FOULE[(h >>> 3) % BONNETS_FOULE.length];
        C.vetirFoule?.(f, [...porte, idBonnet]);
        coiffesFoule.set(f, idBonnet);
        n++;
        faits++;
      }
    };
    const oterBonnets = () => oterLot(coiffesFoule, (id) => BONNETS_FOULE.includes(id), 4);
    const coiffes = /* @__PURE__ */ new Set();
    const herbe = (sous) => {
      for (const o of C.herbePortail?.() || []) if (o.visible === sous) o.visible = !sous;
    };
    const HIVER = new T.Color(12571624);
    let cielAvant = null, cielHiver = null;
    const ciel = (rendre = false) => {
      const r = C.rendu?.(), f = scene.fog;
      if (!r || !f) return;
      if (C.feteNuit?.() && !rendre) return;
      if (cielHiver && !f.color.equals(cielHiver)) cielAvant = cielHiver = null;
      if (rendre || C.nuit?.()) {
        if (cielAvant) {
          f.color.copy(cielAvant);
          r.setClearColor(cielAvant, 1);
          cielAvant = cielHiver = null;
        }
        return;
      }
      cielAvant ||= f.color.clone();
      cielHiver ||= new T.Color();
      cielHiver.copy(cielAvant).lerp(HIVER, accumulation.value);
      if (!f.color.equals(cielHiver)) {
        f.color.copy(cielHiver);
        r.setClearColor(cielHiver, 1);
      }
    };
    const vider = (liberation = false) => {
      placesPaquets.clear();
      poudre?.liberer();
      poudre = null;
      if (liberation) {
        coiffesFoule.clear();
        vetusFoule.clear();
      }
      {
        const o = C.ombres?.();
        if (o) {
          o.position.y = 0.012;
          o.visible = true;
        }
      }
      calendrier?.liberer();
      calendrier = null;
      ciel(true);
      herbe(false);
      C.neigePortail?.(null);
      C.givreHerbe?.(0);
      enPlus.clear();
      coiffes.clear();
      for (const e of etincellesL) e.p?.removeFromParent();
      etincellesL.length = 0;
      for (const o of obs) {
        const i = C.obstacles.indexOf(o);
        if (i >= 0) C.obstacles.splice(i, 1);
      }
      obs = [];
      g?.removeFromParent();
      g = flocons = bonnets = lueurs = givre = null;
      choisis.clear();
      for (const x of jetables.splice(0)) x.dispose();
    };
    const degager = () => {
      for (const f of C.foule() || []) for (const p of [f.m?.objet.position, f.but]) {
        if (!p) continue;
        for (const o of obs) {
          const dx2 = p.x - o.p.x, dz = p.z - o.p.z, d = Math.hypot(dx2, dz) || 1e-3;
          if (d < o.r + 0.3) {
            p.x = o.p.x + dx2 / d * (o.r + 0.35);
            p.z = o.p.z + dz / d * (o.r + 0.35);
          }
        }
      }
    };
    let manteauM = null, arbre = null, calendrier = null, dtImage = 0, arbreACentre = false;
    const derriere = (x, z, h = 0.7, E2 = C.oeil?.()) => {
      if (!arbre?.grp.visible || !E2) return false;
      const [sx, sz] = arbre.pos;
      for (let i = 0; i <= 48; i++) {
        const t = i / 48, y = h + (E2.y - h) * t;
        if (y > GS.h) return false;
        if (Math.hypot(x + (E2.x - x) * t - sx, z + (E2.z - z) * t - sz) < GS.r * (1 - y / GS.h)) return true;
      }
      return false;
    };
    const etincellesL = [];
    const etincelles = () => {
      const N = 240, pos = new Float32Array(N * 3).fill(-999), vie = new Float32Array(N), v = new Float32Array(N * 3), geo = garder(new T.BufferGeometry());
      geo.setAttribute("position", new T.BufferAttribute(pos, 3));
      geo.setAttribute("vie", new T.BufferAttribute(vie, 1));
      const u = { haut: { value: 800 } }, p = new T.Points(geo, garder(new T.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        vertexShader: "attribute float vie; uniform float haut; varying float a; void main() { a = vie; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = haut * (.05 + .09 * vie) / -mv.z; }",
        fragmentShader: "varying float a; void main() { float d = length(gl_PointCoord - .5); float k = 1. - smoothstep(0., .5, d); gl_FragColor = vec4(vec3(1., .9, .6) * k * k * a * 1.3, 1.); }"
      })));
      const v2 = new T.Vector2();
      p.onBeforeRender = (rd) => {
        u.haut.value = rd.getDrawingBufferSize(v2).y;
      };
      p.frustumCulled = false;
      p.renderOrder = 7;
      scene.add(p);
      let k = 0, fin = false;
      const e = {
        p,
        emettre: (o) => {
          if (!p.parent) return;
          for (let j = 0; j < 2; j++) {
            sale = true;
            const i = k++ % N;
            pos.set([o.x, o.y, o.z], i * 3);
            vie[i] = 1;
            v.set([(Math.random() - 0.5) * 0.8, (Math.random() - 0.3) * 0.6, (Math.random() - 0.5) * 0.8], i * 3);
          }
        },
        finir: () => {
          fin = true;
        },
        maj: (dt) => {
          let vivant = false;
          for (let i = 0; i < N; i++) if (vie[i] > 0) {
            vivant = true;
            vie[i] = Math.max(0, vie[i] - dt * 1.1);
            for (let c = 0; c < 3; c++) pos[i * 3 + c] += v[i * 3 + c] * dt;
            v[i * 3 + 1] -= dt * 0.5;
          }
          geo.attributes.position.needsUpdate = geo.attributes.vie.needsUpdate = true;
          if (fin && !vivant) {
            p.removeFromParent();
            return false;
          }
          return true;
        }
      };
      etincellesL.push(e);
      return e;
    };
    const avecCadeauxNoel = (d = date()) => saisonCourante() === "noel" && d.getMonth() === 11 && d.getDate() < 31;
    const retirerCadeauxBase = () => {
      if (!g) return;
      for (const o of [...g.children]) if (o.userData?.cadeauBase) o.removeFromParent();
      if (arbre?.corps) arbre.corps.r = GS.r + 0.35;
    };
    const outils = {
      reserverCadeau,
      retirerCadeauxBase,
      // (12/12, l'auteur) tempête 100 % GPU (uniformes uTempete / bourrasque / uDeneige) : zéro recalcul CPU de la grille.
      tempete: (k, raz = false, vent = k) => {
        const n = Math.max(0, Math.min(1, k)), v = Math.max(0, Math.min(1, vent));
        if (raz || n === 0) {
          nettoyesTempete.length = 0;
          for (const d of uDeneige.value) d.set(0, 0, -99, 0);
        }
        neigeTempeteGpu = n;
        uTempete.value = n;
        bourrasque.value = v;
        if (flocons?.userData.base) {
          const mult = EP ? 3 : 1.5;
          flocons.geometry.setDrawRange(0, Math.round(flocons.userData.base * (1 + mult * v)));
        }
      },
      deneiger: (x, z, r, k = 1) => {
        sol.revision++;
        let idx = nettoyesTempete.findIndex((p) => Math.hypot(p.x - x, p.z - z) < 0.15);
        if (idx < 0) {
          idx = nettoyesTempete.length;
          nettoyesTempete.push({ x, z, r, k });
        } else {
          nettoyesTempete[idx].r = Math.max(nettoyesTempete[idx].r, r);
          nettoyesTempete[idx].k = Math.max(nettoyesTempete[idx].k, k);
        }
        if (idx < uDeneige.value.length) {
          const e = nettoyesTempete[idx];
          uDeneige.value[idx].set(e.x, e.z, e.r, e.k);
        }
      },
      debloquerCadeauxNoel: () => window.__pcvGardeRobe?.debloquerCadeaux?.(CADEAUX_NOEL_IDS) || [],
      debloquerManteauxHiver: () => {
        preparerVetementsHiver(T);
        inscrireCadeauxGardeRobe();
        return window.__pcvGardeRobe?.debloquerCadeaux?.(VETEMENTS_HIVER_TOUS) || [];
      },
      T,
      C,
      scene,
      garder,
      lambert,
      phong,
      neigeMatiere,
      maillage,
      M4,
      solide,
      etincelles,
      dt: () => dtImage,
      sapin: () => arbre?.grp.visible ? arbre.pos : null,
      sapinObjet: () => arbre?.grp,
      rayonSapin: () => GS.r + 0.35,
      sommet: () => arbre?.sommet(),
      etoileObjet: () => arbre?.etoile,
      etoile: (oui, eteinte = false, k) => arbre?.montrerEtoile(oui, eteinte, k),
      allumerEtoile: (k) => arbre?.allumerEtoile(k),
      eclat: (k) => {
        if (arbre) arbre.u.eclat.value = k;
      },
      cadeauSeul: (x, z, s, k, a, h, auSol = true) => {
        const P = [];
        cadeau(P, 0, 0, s, ...PAPIERS[k % PAPIERS.length], a, h, auSol ? [x, z] : null);
        const m = maillage(P, phong({ shininess: 35, specular: 3355443 }));
        m.position.set(x, 0, z);
        if (auSol) scene.add(m);
        return m;
      },
      traceAnnee: (x, z) => traces?.annee(x, z),
      lisserNeige: (x, z, r) => traces?.lisser?.(x, z, r),
      trace: (x, z, r) => traces?.tampon(x, z, r * 2, r * 2, 0, 1, 0.7),
      sillonPatins: (x, z, cap, l2, ecart) => {
        for (let i = -10; i <= 10; i++) for (const s of [-1, 1]) {
          const u = i / 10 * l2 / 2;
          traces?.tampon(x + Math.cos(cap) * u + Math.sin(cap) * ecart * s, z - Math.sin(cap) * u + Math.cos(cap) * ecart * s, 0.16, 0.16, 0, 1, 0.55);
        }
      },
      pas: (m, taille) => enPlus.set(m, taille),
      article: inscrireArticle,
      // le bonnet (sauf s'il a déjà un chapeau), et une tenue d'articles déjà inscrits (le Père Noël)
      coiffer: (r, tenue = []) => {
        if (coiffes.has(r)) return;
        coiffes.add(r);
        const G = preparerBonnet();
        if (!G) return;
        const p = G.porte(r);
        const dejaChapeau = [...p, ...tenue].some((id) => chapeauDe(G, id));
        G.habiller(r, [...p, ...dejaChapeau ? [] : [BONNET], ...tenue]);
      },
      relief,
      portailPoint: (x, z, y) => C.local(x, z, y),
      neige: (x, z) => neigeSous(x, z),
      deblayer: (x, z, r, x2 = x, z2 = z) => {
        manteauM?.userData.deblayer(x, z, r, x2, z2);
      },
      // (10/12) la hauteur où surNeige pose un Mii en (x, z) : les scènes qui placent leurs Mii à la main suivent la même règle (volume compris)
      decal: (x, z) => {
        const r = { objet: { position: { x, y: 0, z } }, anim: "repos", saut: true };
        surNeige(r);
        return r.objet.position.y;
      },
      empreinte: (x, z, lg, la, cap, forme) => empreinte(x, z, lg, la, cap, forme)
    };
    const figerDecor = (o) => {
      o.traverse((m) => {
        m.updateMatrix();
        m.matrixAutoUpdate = false;
      });
    };
    const construire = (v) => {
      vider();
      neigeTempete = neigeTempeteGpu = bourrasque.value = uTempete.value = 0;
      nettoyesTempete.length = 0;
      for (const d of uDeneige.value) d.set(0, 0, -99, 0);
      variante = v;
      saisonConstruite = saisonCourante();
      fonteU.value = 0;
      fonteActive.value = false;
      accumulation.value = 1;
      EP = v && volumeVoulu() ? EP_VOLUME : 0;
      miroir?.liberer();
      miroir = null;
      deforme = EP > 0 && lireLS("pcv-noel-neige") !== "parallaxe";
      if (!v) {
        traces?.liberer();
        manteauM = arbre = null;
        return;
      }
      if (preparerTraces()) traces.acceleration = EP ? 3 : 1;
      miroir = preparerMiroir();
      g = new T.Group();
      g.name = "pcv-noel";
      const neige = [], vert = [], papier = [];
      arbreACentre = v === "3ds" && saisonConstruite === "noel";
      fonteOmbre.value.set(...SAPIN_XZ, arbreACentre ? GS.r : 0);
      sapinSol.value.set(...SAPIN_XZ, arbreACentre ? GS.r : 0);
      g.add(manteauM = manteau(v === "mario" ? 1.6 : 1));
      {
        const ch = relief.chemin, dx2 = ch.x2 - ch.x, dz = ch.z2 - ch.z, longueur = Math.hypot(dx2, dz), cap = Math.atan2(dx2, dz);
        for (let d = 0.6, i = 0; d < longueur; d += 0.55, i++) {
          const t = d / longueur, droit = i % 2 === 1, cote = droit ? -0.1 : 0.1;
          const [x, z] = pointChemin(t);
          empreinte(x + Math.cos(cap) * cote, z - Math.sin(cap) * cote, 0.24, 0.14, cap + (droit ? -0.07 : 0.07), droit ? 0.25 : 0);
        }
      }
      g.add(givre = portailEnneige());
      arbre = null;
      if (v === "3ds" && saisonConstruite === "noel") {
        const [sx, sz] = SAPIN_XZ;
        arbre = grandSapin(sx, sz);
        g.add(arbre.grp);
        const piecesCadeaux = [];
        for (const [a, d0, s2, hh, k] of avecCadeauxNoel() ? CADEAUX_BASE : []) {
          const d = d0 + GS.r - 2.75;
          const [x, z] = reserverCadeau("base-" + k, sx + Math.sin(a) * d, sz + Math.cos(a) * d, s2);
          cadeau(piecesCadeaux, x, z, s2, ...PAPIERS[k], a * 2.1, hh, [x, z]);
        }
        if (piecesCadeaux.length) {
          const paquet = maillage(piecesCadeaux, phong({ shininess: 35, specular: 3355443 }));
          paquet.userData.cadeauBase = true;
          g.add(paquet);
        }
      }
      if (v === "mario") {
        const r = hasard(23);
        for (let i = 0; i < (saisonConstruite === "noel" ? 10 : 0); i++) {
          const a = Math.PI * (0.38 + i / 9 * 1.24) + (r() - 0.5) * 0.12, [x, z] = ellipse(1.62 + r() * 0.4, a);
          if (loinDuPortail(x, z, 1.6)) sapin(vert, x, z, 3.4 + r() * 1.8, true, r() * 6);
        }
        const boule = garder(new T.SphereGeometry(1, 28, 18));
        for (let i = 0; i < 6; i++) {
          const a = Math.PI * (0.5 + i / 5) + (r() - 0.5) * 0.3, [x, z] = ellipse(1.36 + r() * 0.1, a), s = 0.55 + r() * 0.45;
          if (!loinDuPortail(x, z, s)) continue;
          neige.push([boule, NEIGE, M4(x, s * 0.9, z, s), true]);
          solide(x, z, s * 1.02);
        }
      }
      const amas = maillage(neige, lambert());
      amas.userData.fonte = true;
      g.add(amas);
      if (vert.length) g.add(maillage(vert, lambert()));
      if (papier.length) g.add(maillage(papier, phong({ shininess: 35, specular: 3355443 })));
      bonnets = new T.InstancedMesh(bonnetGeo(), lambert(), CHAPEAUX + 2);
      bonnets.count = 0;
      bonnets.frustumCulled = false;
      g.add(bonnets);
      g.add(flocons = neiger(v === "mario" ? 1300 : v === "3ds" ? 800 : 550, v === "mario" ? 1.4 : 1.05));
      for (const o of g.children) if (o !== arbre?.grp) figerDecor(o);
      g.updateMatrix();
      g.matrixAutoUpdate = false;
      g.traverse((o) => {
        o.raycast = () => {
        };
      });
      scene.add(g);
      degager();
      etatPortail = "";
      actualiserFonte();
      calendrier = window.__pcvPlaceNoelCalendrier?.(outils) || null;
      actualiserFonte();
    };
    const actualiserFonte = (saison = saisonCourante()) => {
      if (!g || saison === "noel") return;
      const f = E.fonte(date());
      accumulation.value = f.epaisseur;
      fonteU.value = f.plaques;
      fonteActive.value = true;
      manteauM.scale.y = Math.max(1e-4, f.epaisseur);
      manteauM.updateMatrix();
      if (arbre) {
        arbre.grp.visible = false;
        const i = C.obstacles.indexOf(arbre.corps);
        if (i >= 0) C.obstacles.splice(i, 1);
        const j = obs.indexOf(arbre.corps);
        if (j >= 0) obs.splice(j, 1);
      }
      for (const o of g.children) if (o.userData.fonte) {
        o.scale.y = Math.max(1e-4, f.epaisseur);
        o.visible = f.epaisseur > 0;
        o.updateMatrix();
      }
      flocons.visible = saison === "hiver";
      bonnets.visible = false;
      if (givre) {
        givre.scale.y = Math.max(1e-4, f.epaisseur);
        givre.updateMatrix();
      }
    };
    const regler = (v) => {
      v = VARIANTES.includes(v) ? v : "";
      try {
        v ? localStorage.setItem(CLE, v) : localStorage.removeItem(CLE);
      } catch (e) {
      }
      const w = voulue();
      if (w !== variante) construire(w);
      return w;
    };
    construire(voulue());
    const hauteurPortail = (x, z) => neigeSous(x, z)[0];
    const poserFlocon = (x, z, r) => traces?.tampon(x, z, r * 2, r * 2, 0, 1, 0.35);
    const api = {
      partiesGpu: () => ({ neige: [manteauM], flocons: [flocons], sapin: [arbre?.grp, ...g?.children.filter((o) => o.userData.cadeauBase) || []], portail: [givre], lampadaires: [lueurs] }),
      auraReduite: () => !!g && economie().aura,
      regler,
      dessine,
      pied,
      sol: surNeige,
      dessus: (x, z) => variante && sol.H ? neigeSous(x, z)[0] : 0,
      frein,
      derriere,
      habillerFoule,
      oublier: (f) => {
        coiffesFoule.delete(f);
        vetusFoule.delete(f);
      },
      refaire: () => construire(voulue()),
      plafond: () => EP > 0 ? 60 : 0,
      // (la neige en volume : 60 i/s au plus, sauf « tout à fond »)
      fermer: () => {
        if (calendrier?.etat().enCours && variante) construire(variante);
      },
      ouvrir: () => {
        const w = voulue();
        if (w !== variante || saisonConstruite !== saisonCourante() && !(saisonConstruite === "hiver" && saisonCourante() === "fonte") || w && EP > 0 !== volumeVoulu()) construire(w);
      },
      // (12/12, l'auteur) saison relue aussi après une nuit place fermée ; hiver -> fonte en continu sans reconstruction.
      maj: (dt) => {
        temps += dt;
        const saison = saisonCourante();
        if ((relu += dt) > 1) {
          relu = 0;
          const w = voulue();
          if (w !== variante || saisonConstruite !== saison && !(saisonConstruite === "hiver" && saison === "fonte") || w && EP > 0 !== volumeVoulu()) construire(w);
          actualiserFonte();
          if (variante) {
            vetementsFoule();
            if (saison === "noel" && variante === "3ds") bonnetsFoule();
            else if (coiffesFoule.size) oterBonnets();
          } else {
            if (vetusFoule.size) oterVetements();
            if (coiffesFoule.size) oterBonnets();
          }
          {
            const o = C.ombres?.();
            if (o) {
              o.position.y = 0.012;
              o.visible = !EP;
            }
          }
          const ep = C.etatPortail?.() || "normal";
          if (givre && ep !== etatPortail) {
            etatPortail = ep;
            givre.visible = ep !== "detruit";
          }
        }
        if (!g) return;
        if (saison === "fonte") actualiserFonte(saison);
        herbe(accumulation.value > 0);
        C.neigePortail?.(hauteurPortail);
        ciel(accumulation.value === 0);
        C.givreHerbe?.(accumulation.value);
        {
          const L = C.lumSol?.(), uu = manteauM.userData.u;
          uu.tLum.value = L?.carte || null;
          uu.kLum.value = L ? L.k : 0;
        }
        asseoir();
        const multFlocons = EP ? 3 : 1.5;
        flocons.geometry.setDrawRange(0, Math.round(flocons.userData.base * (1 + multFlocons * bourrasque.value) * economie().flocons));
        flocons.userData.u.t.value = temps;
        if (traces) flocons.userData.atterrir(temps, poserFlocon);
        manteauM.userData.u.temps.value = temps;
        manteauM.userData.u.traceRapide.value = (C.limiteTdp?.() ?? Infinity) < 15 && (C.palierQualite?.() || 0) >= 2 ? 1 : 0;
        if (manteauM.userData.u.traceRapide.value) manteauM.userData.u.tRelief.value = preparerReliefRapide();
        arbre?.maj(temps, C.nuit?.());
        if (flocons) flocons.material.uniforms.lum.value = C.nuit?.() ? 0.62 : 1;
        if (traces) {
          manteauM.userData.u.tTrace.value = traces.rt.texture;
          manteauM.userData.u.tTrace2.value = traces.rt2.texture;
          manteauM.userData.u.trace.value = 1;
          marcher();
          traces.maj(dt);
        }
        miroir?.maj(dt);
        if (deforme) manteauM.userData.cadrer?.(C.palierQualite?.() || 0);
        if (givre) givre.visible = accumulation.value > 0 && C.etatPortail?.() !== "detruit" && !C.portailHabille?.();
        if (saison !== "noel") bonnets.visible = false;
        dtImage = dt;
        calendrier?.maj(dt, saison);
        for (let i = 0; i < etincellesL.length; i++) if (!etincellesL[i].maj(dt)) etincellesL.splice(i--, 1);
      },
      // (12/12, l'auteur) place devant le sapin toujours hors de son obstacle agrandi par les cadeaux.
      centre: () => arbre ? new T.Vector3(arbre.pos[0], 0, arbre.pos[1] + Math.max(GS.r + 1.5, (arbre.corps?.r ?? GS.r) + 1)) : null,
      jouer: (nom) => calendrier?.jouer(nom),
      jouerDuJour: () => calendrier?.jouerDuJour(),
      boule: () => calendrier?.grosseBoule?.jouer(),
      liberer: () => {
        vider(true);
        traces?.liberer();
        miroir?.liberer();
        miroir = null;
        clearTimeout(doigt?.minuterie);
        if (C.toile) {
          C.toile.removeEventListener("pointerdown", surAppui);
          C.toile.removeEventListener("pointerup", surLacher);
          C.toile.removeEventListener("pointercancel", surLacher);
        }
        reliefRapide?.dispose();
        reliefRapide = null;
        if (actif === api) actif = null;
      },
      combleEssai: (k) => {
        if (traces) traces.acceleration = k;
        return traces?.plein;
      },
      // (essais : le comblement accéléré, pour le filmer)
      etat: () => ({ calendrier: calendrier?.etat() ?? null, variante, obstacles: obs.length, bonnets: bonnets?.count ?? 0, flocons: flocons?.geometry.attributes.position.count ?? 0, traces: !!traces, doigt: !!doigt?.actif }),
      // essais (banc) : un sillon tracé comme au doigt, d'un point de l'écran à l'autre
      creuserEssai: (x, z, l2 = 1, k = 0.5) => {
        if (!traces) return false;
        traces.creuser(x, z, l2, l2, k);
        return true;
      },
      // essais : un tampon du doigt en (x, z)
      sillonEssai: (x0, y0, x12, y1, r = 12) => {
        const d = doigt;
        doigt = { id: -1, r, actif: true, dernier: null };
        sillon(x0, y0);
        for (let i = 1; i <= 8; i++) sillon(x0 + (x12 - x0) * i / 8, y0 + (y1 - y0) * i / 8);
        doigt = d;
      }
    };
    return actif = api;
  };
  window.__pcvPlaceNoel = {
    installer,
    // essais : changer de variante à chaud ("sobre", "3ds", "mario" ; "" retire l'essai)
    regler: (v) => actif ? actif.regler(v) : (() => {
      try {
        VARIANTES.includes(v) ? localStorage.setItem(CLE, v) : localStorage.removeItem(CLE);
      } catch (e) {
      }
      return v;
    })(),
    etat: () => actif?.etat() ?? null,
    refaire: () => actif?.refaire(),
    // essais : le décor et le calendrier refaits (après un changement de date d'essai)
    jouer: (nom) => actif?.jouer(nom),
    boule: () => actif?.boule?.(),
    // (essais : la grosse boule tout de suite)
    jouerDuJour: () => actif?.jouerDuJour?.(),
    // essais : la scène du jour (date réelle ou pcv-evenements-date) tout de suite   // essais : une scène du calendrier tout de suite ("bonhomme", "cadeau", "etoile", "pere-noel", "nouvel-an"…)
    vetementsHiver: Object.freeze({ H: VETEMENTS_HIVER_H, F: VETEMENTS_HIVER_F, tous: VETEMENTS_HIVER_TOUS, choisir: choisirVetementHiver, preparer: preparerVetementsHiver }),
    get essai() {
      return actif;
    }
  };
})();
