import hashlib
import json
import os
import pathlib
import shutil
import threading
import time

PLAFOND = 256 * 1024 * 1024   
REVERIFIER = 24 * 3600        
RESERVE = 128 * 1024 * 1024   
ADRESSE = "http://127.0.0.1:1337/plugins/%s/data/cache/images/" % os.environ.get("DECKY_PLUGIN_NAME", "SteamU")
EXTENSIONS = {"image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp"}

_verrou = threading.Lock()
_en_cours = set()
_total = {}   

def dossier_defaut():
    base = os.environ.get("DECKY_PLUGIN_RUNTIME_DIR")
    return pathlib.Path(base) / "cache" / "images" if base else None

def _cle(url):
    return hashlib.sha256(url.encode("utf-8")).hexdigest()[:40]

def _meta(d, cle):
    try:
        return json.loads((d / (cle + ".json")).read_text())
    except (OSError, ValueError):
        return None

def _ecrire(f, octets):
    tmp = f.with_name(f.name + ".tmp")
    tmp.write_bytes(octets)
    tmp.replace(f)

def _adresse(meta):
    return {"image": ADRESSE + meta["fichier"] + "?v=" + meta["v"]} if meta.get("fichier") else {}

def _taille(d):
    if d not in _total:
        _total[d] = sum(e.stat().st_size for e in os.scandir(d) if e.is_file() and not e.name.endswith((".json", ".tmp")))
    return _total[d]

def _elaguer(d, plafond, garder=None):
    try:
        plafond = min(plafond, max(0, _taille(d) + shutil.disk_usage(d).free - RESERVE))
    except OSError:
        pass
    if _taille(d) <= plafond:
        return
    images = sorted((e for e in os.scandir(d) if e.is_file() and not e.name.endswith((".json", ".tmp"))), key=lambda e: e.stat().st_mtime)
    for e in images:
        if _total[d] <= plafond * 0.9:
            break
        cle = e.name.split(".")[0]
        if cle == garder:
            continue
        taille = e.stat().st_size
        for f in (e.path, os.path.join(d, cle + ".json")):
            try:
                os.remove(f)
            except OSError:
                pass
        _total[d] -= taille

def _garder(d, cle, meta, r, maintenant, plafond):
    with _verrou:
        ancien = meta.get("fichier")
        if r is None:
            meta = {"url": meta["url"], "verifie": maintenant}
        else:
            v = hashlib.sha256(r["octets"]).hexdigest()[:12]
            fichier = cle + EXTENSIONS.get(r["type"], "")
            if v != meta.get("v") or fichier != ancien:
                _taille(d)
                if ancien:
                    try:
                        _total[d] -= (d / ancien).stat().st_size
                        if ancien != fichier:
                            (d / ancien).unlink()
                    except OSError:
                        pass
                _ecrire(d / fichier, r["octets"])
                _total[d] += len(r["octets"])
            meta = {"url": meta["url"], "verifie": maintenant, "fichier": fichier, "v": v, "type": r["type"],
                    "etag": r.get("etag") or "", "lm": r.get("lm") or "", "source": r.get("source") or meta["url"]}
        _ecrire(d / (cle + ".json"), json.dumps(meta).encode())
        _elaguer(d, plafond, cle)
    return meta

def _verifier(d, cle, meta, telecharger, plafond):
    try:
        r = telecharger(meta.get("source") or meta["url"], meta)
        if r == "inchange":
            with _verrou:
                _ecrire(d / (cle + ".json"), json.dumps({**meta, "verifie": time.time()}).encode())
        elif r is not None or not meta.get("fichier"):
            _garder(d, cle, meta, r, time.time(), plafond)
        else:
            with _verrou:
                _ecrire(d / (cle + ".json"), json.dumps({**meta, "verifie": time.time()}).encode())
    except Exception:
        pass   
    finally:
        with _verrou:
            _en_cours.discard((d, cle))

def lire(url, telecharger, dossier=None, reverifier=REVERIFIER, plafond=PLAFOND, maintenant=None, attendre=False):
    d = dossier or dossier_defaut()
    if not d:
        return {}
    d = pathlib.Path(d)
    d.mkdir(parents=True, exist_ok=True)
    maintenant = time.time() if maintenant is None else maintenant
    cle = _cle(url)
    meta = _meta(d, cle)
    if meta and (not meta.get("fichier") or (d / meta["fichier"]).exists()):
        if meta.get("fichier"):
            try:
                os.utime(d / meta["fichier"])   
            except OSError:
                pass
        if reverifier is not None and maintenant - meta.get("verifie", 0) >= reverifier:
            with _verrou:
                nouveau = (d, cle) not in _en_cours
                _en_cours.add((d, cle))
            if nouveau:
                if attendre:
                    _verifier(d, cle, meta, telecharger, plafond)
                    meta = _meta(d, cle) or meta
                else:
                    threading.Thread(target=_verifier, args=(d, cle, meta, telecharger, plafond), daemon=True).start()
        return _adresse(meta)
    r = telecharger(url, None)
    return _adresse(_garder(d, cle, {"url": url}, None if r == "inchange" else r, maintenant, plafond))
