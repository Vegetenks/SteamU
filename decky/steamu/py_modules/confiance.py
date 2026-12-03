import base64
import json
import os
import pathlib
import re
import tempfile
import threading
import time
import urllib.request

import spotpass

RACINE = (bytes.fromhex("0b575321356d6c09cbd3e8be1091cec0af17b508a16518a303489599d4188dfb"), bytes.fromhex("f4515cd88b843b41b882e096f8e1c791e7b61236e5838bc17e4e92f50b0fc9e9"), bytes.fromhex("37f864dc6d88bdcfa946c5d04748d897a4bc4e0062002b2723e304f9e263655d"))   
SEUIL = 2
PREFIXE = b"SteamU politique-cles v1\n"
FICHIER = "politique-cles.json"
SOURCES = ("https://raw.githubusercontent.com/Vegetenks/SteamU/main/release/politique-cles.json", spotpass.BASE + "/politique-cles")
TAILLE_MAX = 16 * 1024
CLES_MAX = 16
SIGNATURES_MAX = 8
ROLES = ("maj", "contenus")
DOSSIER = None
_charge = False
_politique = None
_corrompue = False
_verrou = threading.Lock()

class PolitiqueRefusee(ValueError):
    pass

def message(politique):
    return PREFIXE + json.dumps(politique, sort_keys=True, separators=(",", ":"), ensure_ascii=True).encode()

def _objet(paires):
    objet = {}
    for k, v in paires:
        if k in objet: raise PolitiqueRefusee("champ répété")
        objet[k] = v
    return objet

def _constante(valeur):
    raise PolitiqueRefusee("nombre interdit")

def _hex(cle):
    return isinstance(cle, str) and re.fullmatch("[0-9a-f]{64}", cle) is not None

def lire(brut):
    try:
        if not isinstance(brut, bytes) or len(brut) > TAILLE_MAX: raise ValueError()
        f = json.loads(brut, object_pairs_hook=_objet, parse_constant=_constante)
        if not isinstance(f, dict) or set(f) != {"politique", "signatures"}: raise ValueError()
        p = f["politique"]
        if not isinstance(p, dict) or set(p) != {"role", "version", "expire", "maj", "contenus", "retirees"}: raise ValueError()
        if p["role"] != "politique-cles" or type(p["version"]) is not int or not 1 <= p["version"] <= 2**31: raise ValueError()
        if p["expire"] is not None and (type(p["expire"]) is not int or p["expire"] <= 0): raise ValueError()
        for role in (*ROLES, "retirees"):
            l = p[role]
            if not isinstance(l, list) or len(l) > CLES_MAX or not all(_hex(k) for k in l) or len(set(l)) != len(l): raise ValueError()
        if set(p["retirees"]) & set(p["maj"] + p["contenus"]): raise ValueError()
        if not isinstance(f["signatures"], list) or len(f["signatures"]) > SIGNATURES_MAX: raise ValueError()
        for s in f["signatures"]:
            if not isinstance(s, dict) or set(s) != {"cle", "signature"} or not _hex(s["cle"]): raise ValueError()
            if not isinstance(s["signature"], str) or len(base64.b64decode(s["signature"], validate=True)) != 64: raise ValueError()
        return f
    except (ValueError, TypeError, UnicodeError, RecursionError) as e:
        raise PolitiqueRefusee("politique illisible") from e

def valider(brut, actuelle=None, racine=None, seuil=None, maintenant=None):
    racine = RACINE if racine is None else racine
    seuil = SEUIL if seuil is None else seuil
    if not racine or seuil < 1 or seuil > len(racine): raise PolitiqueRefusee("racine inactive")
    f = lire(brut); p = f["politique"]; m = message(p)
    bonnes = {bytes.fromhex(s["cle"]) for s in f["signatures"]
              if bytes.fromhex(s["cle"]) in racine and spotpass.verifier(bytes.fromhex(s["cle"]), m, base64.b64decode(s["signature"]))}
    if len(bonnes) < seuil: raise PolitiqueRefusee("seuil non atteint")
    if actuelle and (p["version"] <= actuelle["version"] or not set(actuelle["retirees"]) <= set(p["retirees"])):
        raise PolitiqueRefusee("retour en arrière")
    if p["expire"] is not None and p["expire"] <= (time.time() if maintenant is None else maintenant):
        raise PolitiqueRefusee("politique expirée")
    return p

def _charger():
    global _charge, _politique, _corrompue
    if _charge: return
    _politique = None; _corrompue = False
    try:
        if DOSSIER is not None:
            _politique = lire((pathlib.Path(DOSSIER) / FICHIER).read_bytes())["politique"]
    except FileNotFoundError: pass
    except Exception: _corrompue = True
    _charge = True

def oublier():
    global _charge, _politique, _corrompue
    with _verrou:
        _charge = False; _politique = None; _corrompue = False

def cles(role):
    if role not in ROLES: return ()
    with _verrou:
        _charger()
        if _corrompue: return ()
        if _politique is not None:
            if role == "maj" and _politique["expire"] is not None and _politique["expire"] <= time.time(): return ()
            return tuple(bytes.fromhex(k) for k in _politique[role])
    import eshop, maj
    return (eshop.CLE_SOURCES, maj.CLE_SECOURS_MAJ) if role == "maj" else (eshop.CLE_SOURCES,)

def signe_par(role, message, signature):
    return any(spotpass.verifier(k, message, signature) for k in cles(role))

def _ecrire(brut):
    temporaire = None
    try:
        fd, temporaire = tempfile.mkstemp(dir=DOSSIER, prefix=".politique-")
        with os.fdopen(fd, "wb") as f:
            f.write(brut); f.flush(); os.fsync(f.fileno())
        os.replace(temporaire, pathlib.Path(DOSSIER) / FICHIER)
        try:
            fd = os.open(DOSSIER, os.O_RDONLY | os.O_DIRECTORY)
            try: os.fsync(fd)
            finally: os.close(fd)
        except OSError: pass
    except Exception:
        if temporaire is not None: pathlib.Path(temporaire).unlink(missing_ok=True)
        raise

class _SansRedirection(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def _telecharger(url):
    try:
        import infinimii
        ouvreur = urllib.request.build_opener(urllib.request.ProxyHandler({}),
                                            urllib.request.HTTPSHandler(context=infinimii._contexte()), _SansRedirection())
        with ouvreur.open(urllib.request.Request(url, headers={"User-Agent": "SteamU"}), timeout=8) as r:
            brut = r.read(TAILLE_MAX + 1)
        return brut if len(brut) <= TAILLE_MAX else None
    except Exception: return None

def rafraichir():
    global _politique, _corrompue
    if not RACINE or DOSSIER is None: return {"version": 0, "fraiche": False}
    recus = [_telecharger(url) for url in SOURCES]   
    with _verrou:
        fraiche = False
        try:
            _charger()
            actuelle = _politique if not _corrompue else None
            meilleure, fichier = actuelle, None
            for brut in recus:
                try:
                    p = valider(brut)
                    if actuelle:
                        if p == actuelle: fraiche = True; continue
                        valider(brut, actuelle=actuelle)
                    fraiche = True
                    if meilleure is None or p["version"] > meilleure["version"]: meilleure, fichier = p, brut
                except Exception: continue
            if fichier is not None:
                _ecrire(fichier)
                _politique = meilleure; _corrompue = False
        except Exception: fraiche = False
        return {"version": _politique["version"] if _politique is not None else 0, "fraiche": fraiche}
