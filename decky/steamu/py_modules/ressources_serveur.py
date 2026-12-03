import hashlib, json, os, pathlib, re, time, urllib.request

import spotpass

HOTE = "steamu-ressources.steamu.workers.dev"
BASE = "https://" + HOTE   
INDEX = "ressources-serveur.json"   
BRUITAGES = "bruitages-visiteurs"   
ARTICLES = "visiteurs"              
FICHIERS_ARTICLE = {"modele.glb": b"glTF", "article.json": b"{"}   
INDEX_MAX = 64 * 1024
BRUITAGE_MAX = 256 * 1024           
FICHIER_MAX = 4 * 1024 * 1024       
EVENEMENTS_MAX = 16                 
RELIRE_S = 24 * 3600
NOM = re.compile(r"[a-z0-9-]{1,32}\Z")
SHA = re.compile(r"[0-9a-f]{64}\Z")
message_ressources = spotpass.message_signe(b"SteamU ressources v1\n")
_lu = 0

def _shas(d, noms):
    return {k: x["sha256"] for k, x in (d.items() if isinstance(d, dict) else ())
            if noms(k) and isinstance(x, dict) and isinstance(x.get("sha256"), str) and SHA.match(x["sha256"])}

def options():
    l = spotpass._lire_json(spotpass.LIVRES.parent / "index.json").get("visiteurs")
    return {i for v in (l if isinstance(l, list) else []) if isinstance(v, dict) for i in v.get("tenue_option") or () if isinstance(i, str) and NOM.match(i)}

def index_bon(donnees):
    d = donnees if isinstance(donnees, dict) else {}
    b, a, ids = d.get("bruitages"), d.get("articles"), options()
    b = {v: dict(list(_shas(e, NOM.match).items())[:EVENEMENTS_MAX]) for v, e in (b.items() if isinstance(b, dict) else ()) if v in spotpass.LOCAUX}
    a = {i: _shas(f, FICHIERS_ARTICLE.__contains__) for i, f in (a.items() if isinstance(a, dict) else ()) if i in ids}
    return {"bruitages": {v: e for v, e in b.items() if e}, "articles": {i: f for i, f in a.items() if len(f) == len(FICHIERS_ARTICLE)}}

def _lire(chemin, maximum):
    from infinimii import _contexte   
    o = urllib.request.build_opener(urllib.request.HTTPSHandler(context=_contexte()), spotpass._SansRedirection())
    try:
        with o.open(urllib.request.Request(BASE + chemin, headers={"User-Agent": spotpass.AGENT}), timeout=spotpass.DELAI_S) as r:
            d = r.read(maximum + 1)
    except (OSError, ValueError):
        return None
    return d if len(d) <= maximum else None

def _ecrire(p, octets):
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_name(p.name + ".tmp")
    tmp.write_bytes(octets)
    os.replace(tmp, p)

def _bon(p, sha):
    return p.is_file() and hashlib.sha256(p.read_bytes()).hexdigest() == sha

def _recevoir(p, sha, maximum, relire):
    if _bon(p, sha):
        return True
    d = _lire("/f/" + sha, maximum) if relire else None
    if not d or hashlib.sha256(d).hexdigest() != sha:
        return False
    _ecrire(p, d)
    return True

def ressources(dossier, prive, reseau=True):
    global _lu
    fichier, prive = pathlib.Path(dossier) / INDEX, pathlib.Path(prive)
    garde = spotpass._lire_json(fichier)
    avant = index_bon(garde.get("donnees"))
    relire = reseau and time.time() - _lu >= RELIRE_S
    if relire:
        _lu = time.time()
        try:
            r = json.loads(_lire("/index", INDEX_MAX))
            spotpass._verifier_signe(r, message_ressources, garde.get("date") if isinstance(garde.get("date"), int) else 0)
            _ecrire(fichier, json.dumps(r, ensure_ascii=False).encode())
            garde = r
        except Exception:
            pass   
    index = index_bon(garde.get("donnees"))
    cache = prive / "sons" / BRUITAGES
    bons = {s for s in {s for e in index["bruitages"].values() for s in e.values()} if _recevoir(cache / s, s, BRUITAGE_MAX, relire)}
    for p in cache.iterdir() if cache.is_dir() else ():
        if p.name not in bons:
            p.unlink()
    for i, f in avant["articles"].items():
        for n, s in f.items():
            if index["articles"].get(i, {}).get(n) != s and _bon(prive / ARTICLES / i / n, s):
                (prive / ARTICLES / i / n).unlink()
    for i, f in index["articles"].items():
        d = prive / ARTICLES / i
        if all(not (d / n).exists() or _bon(d / n, s) for n, s in f.items()):
            all(_recevoir(d / n, f[n], FICHIER_MAX, relire) for n in FICHIERS_ARTICLE)   
    return {"bruitages": {v: {k: BRUITAGES + "/" + s for k, s in e.items() if s in bons} for v, e in index["bruitages"].items()}}
