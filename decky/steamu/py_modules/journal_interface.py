import json
import os
import pathlib
import threading
import time

DUREE = 10 * 60
TAILLE = 256 * 1024
FICHIER = "interface.jsonl"
LOT = 256
VERROU = threading.Lock()
CHOIX = {
    "page": {"page": {"eshop", "album", "perso", "casino", "miimaker", "accueil", "bibliotheque", "magasin", "contacts", "medias", "telechargements", "parametres", "alimentation", "library", "library/app", "library/home", "apprunning", "store", "settings", "autre"}},
    "lancement": {"jeu": {"jeu Steam", "jeu non Steam", "jeu Unifideck", "appli"}, "raison": {"action", "route", "appli", "essai"}},
    "fermeture": {"jeu": {"jeu Steam", "jeu non Steam", "jeu Unifideck"}, "raison": {"demande", "fin-running", "route"}},
    "erreur": {"message": {"Error", "TypeError", "ReferenceError", "SyntaxError", "RangeError", "URIError", "EvalError", "erreur caviardée"}},
    "recherche": {"cle": {"flou", "gamescope", "steamos", "audioDirection", "navigation", "notifications", "plateauNotifications", "fileToasts", "contenuToast", "souhaits", "preferencesMagasin", "menuCapture", "partageCapture", "invitations", "chatAmi", "sonsNavigation", "typesSons", "bt", "settingsWriter", "perf", "activer", "veille", "libraryContextMenu", "libraryContextOptions", "showContextMenu", "reactCreateElement", "etapeTelech", "cacheMagasin", "audio", "createRoot", "global:settingsStore", "global:SystemStoragStore", "global:SystemPowerStore", "global:SystemNetworkStore"}},
    "running": {}, "image-lente": {}, "rechargement": {}, "session": {},
}
def pour_greffon():
    return {"recherches": sorted(CHOIX["recherche"]["cle"]), "lot": LOT, "pages": sorted(CHOIX["page"]["page"] - {"autre"}), "jeux": sorted(CHOIX["lancement"]["jeu"]),
            "raisons": {k: sorted(CHOIX[k]["raison"]) for k in ("lancement", "fermeture")},
            "erreurs": sorted(CHOIX["erreur"]["message"] - {"erreur caviardée"})}

NOMBRES = {"running": {"nombre", "debuts", "fins"}, "image-lente": {"ms"}, "erreur": {"ligne"}}

def filtrer(e, maintenant):
    if not isinstance(e, dict) or not isinstance(e.get("type"), str) or e.get("type") not in CHOIX: return None
    t = e.get("t")
    if type(t) not in (int, float) or not maintenant - DUREE * 1000 <= t <= maintenant: return None
    genre = e["type"]
    r = {"t": int(t), "type": genre}
    for k, choix in CHOIX[genre].items():
        r[k] = e.get(k) if isinstance(e.get(k), str) and e[k] in choix else ("autre" if k == "page" else "erreur caviardée" if k == "message" else "jeu Steam" if k == "jeu" else "demande")
    for k in NOMBRES.get(genre, ()):
        v = e.get(k)
        if type(v) is int and 0 <= v <= 100000: r[k] = v
    if genre == "recherche":
        if not isinstance(e.get("cle"), str) or e["cle"] not in CHOIX["recherche"]["cle"] or type(e.get("trouve")) is not bool: return None
        r["trouve"] = e["trouve"]
    if genre == "erreur":
        f = e.get("fichier")
        if isinstance(f, str) and f in FICHIERS: r["fichier"] = f
    if genre == "session":
        if e.get("mode") in ("jeu", "bureau", "inconnu"): r["mode"] = e["mode"]
        v = e.get("steam")
        if type(v) is int and 1000000000 <= v <= 9999999999: r["steam"] = v
    return r

FICHIERS = frozenset(p.name for p in (pathlib.Path(__file__).parents[1] / "donnees/greffon").glob("*.js"))

def _lire(dossier, maintenant):
    try:
        with (pathlib.Path(dossier) / FICHIER).open("rb") as f:
            f.seek(0, os.SEEK_END); f.seek(max(0, f.tell() - TAILLE))
            texte = f.read(TAILLE).decode("utf-8", errors="replace")
    except FileNotFoundError: return []
    lignes = []
    for l in texte.splitlines():
        try: e = filtrer(json.loads(l), maintenant)
        except (ValueError, TypeError): continue
        if e: lignes.append(e)
    return lignes

def lire(dossier, maintenant=None):
    with VERROU: return _lire(dossier, maintenant if maintenant is not None else time.time() * 1000)

def ajouter(dossier, evenements):
    if not isinstance(evenements, list): return False
    maintenant = time.time() * 1000
    nouveaux = [r for e in evenements[:LOT] if (r := filtrer(e, maintenant))]
    for r in nouveaux:
        if r["type"] == "session": r.pop("steam", None); r.pop("mode", None)
    if any(r["type"] == "rechargement" for r in nouveaux):
        import sys
        moteur = sys.modules.get("moteur")
        steam = getattr(moteur, "classes_perdues", {}).get("steam")
        try: steam = int(steam)
        except (ValueError, TypeError): steam = None
        from diagnostic import session
        mode = session()["mode"]
        session = filtrer({"t": int(maintenant), "type": "session", "steam": steam, "mode": mode}, maintenant)
        nouveaux.append(session)
    if not nouveaux: return True
    with VERROU:
        lignes = _lire(dossier, maintenant) + nouveaux
        lignes.sort(key=lambda e: e["t"])
        texte, taille = [], 0
        for e in reversed(lignes):
            l = json.dumps(e, ensure_ascii=False, separators=(",", ":")) + "\n"
            n = len(l.encode())
            if taille + n > TAILLE: break
            texte.append(l); taille += n
        dossier = pathlib.Path(dossier); dossier.mkdir(parents=True, exist_ok=True)
        cible = dossier / FICHIER
        tmp = cible.with_suffix(".tmp")
        with tmp.open("w", encoding="utf-8") as f:
            f.write("".join(reversed(texte))); f.flush(); os.fsync(f.fileno())
        os.replace(tmp, cible)
    return True
