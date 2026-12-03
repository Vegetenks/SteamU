# Modifications SteamU : retrait des bords noirs avant analyse ; (27/11) analyse et fondu réécrits : une couleur pour
# toute l'image (les deux anneaux du Go 2 n'en ont qu'une), grandes zones plutôt que petits détails saturés, fondu en
# OKLab calculé à chaque écriture, flash d'une image ignoré, luminosité douce.
# Repris d'Ambideck v1.1.0 (Michael Palma, licence MIT : voir __init__.py).
"""Image → mesure (couleur OKLab de la scène, niveau 0..1) ; Lisseur : mesures (≈ 5 par s) → couleur des LED à tout instant."""
from __future__ import annotations

import math

SPEEDS = {"smooth": (0.6, 15.0), "balanced": (0.25, 15.0), "fast": (0.1, 30.0)}  # (tau seconds, analysis Hz)
_OFFSETS = {"bgrx": (2, 1, 0), "rgba": (0, 1, 2)}  # r, g, b byte offsets within a 4-byte pixel

PAS = 4                 # un pixel sur 4 dans chaque sens : 32 × 18 = 576 points d'une image 128 × 72
NOIR = 24               # pixel plus sombre que ça (sur 255) : compte pour la luminosité, pas pour la couleur
CASES = 4               # 4 × 4 × 4 familles de couleurs ; poids d'une famille = sa part de l'image AU CARRÉ :
                        # un HUD de 2 % pèse 400 fois moins qu'un décor de 40 %
GRIS = 0.35             # un pixel gris compte 0,35, un pixel saturé jusqu'à 1,35 (on penche vers la couleur sans l'inventer)
NIVEAU_MIN = 0.3        # scène noire : lueur douce, jamais éteinte
CHROMA = 1.3            # les LED délavent : un peu plus de couleur qu'à l'écran
SEUIL = 0.12            # écart (OKLab + niveau) au-delà duquel une mesure est un « saut » à confirmer
CONFIRMER = 2           # un saut n'est suivi qu'après 2 mesures de suite (≈ 0,4 s) : un flash d'une image est ignoré
TAU_COULEUR, TAU_NIVEAU = 0.25, 0.4  # fondu à deux étages (s) : démarre et finit en douceur, ≈ 1,2 s pour un
                                     # changement de scène complet, jamais plus d'≈ 15 % du chemin par écriture
REPOS = 0.004           # assez proche de la cible : plus besoin d'écrire

LINEAIRE = [((c / 255) / 12.92 if c <= 10 else ((c / 255 + 0.055) / 1.055) ** 2.4) for c in range(256)]
_CASE = [c * CASES // 256 for c in range(256)]


def contenu_image(frame, width, height, stride, order="bgrx"):
    """Retire seulement des lignes/colonnes entièrement quasi noires, jamais toute l'image."""
    offsets = _OFFSETS[order]
    def noir(x, y):
        return max(frame[y * stride + x * 4 + c] for c in offsets) <= 8
    x0, y0, x1, y1 = 0, 0, width, height
    while y0 < y1 and all(noir(x, y0) for x in range(width)): y0 += 1
    if y0 == y1: return 0, 0, width, height
    while y1 > y0 and all(noir(x, y1 - 1) for x in range(width)): y1 -= 1
    while x0 < x1 and all(noir(x0, y) for y in range(y0, y1)): x0 += 1
    while x1 > x0 and all(noir(x1 - 1, y) for y in range(y0, y1)): x1 -= 1
    return x0, y0, x1, y1


def oklab(rgb):
    r, g, b = rgb
    l = (0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b) ** (1 / 3)
    m = (0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b) ** (1 / 3)
    s = (0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b) ** (1 / 3)
    return (0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
            1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s)


def lineaire(lab):
    L, a, b = lab
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960771 * l - 0.7034186147 * m + 1.7076147010 * s)


def mesure(frame, width, height, stride, order="bgrx"):
    """(couleur, niveau) : couleur = OKLab de la teinte dominante ramenée à pleine intensité, ou None (image noire) ;
    niveau = clarté perçue de toute l'image (bords noirs retirés), entre NIVEAU_MIN et 1."""
    ro, go, bo = _OFFSETS[order]
    x0, y0, x1, y1 = contenu_image(frame, width, height, stride, order)
    poids, somme = {}, {}
    y_total, n = 0.0, 0
    for y in range(y0, y1, PAS):
        row = y * stride
        for x in range(x0, x1, PAS):
            i = row + x * 4
            r, g, b = frame[i + ro], frame[i + go], frame[i + bo]
            lr, lg, lb = LINEAIRE[r], LINEAIRE[g], LINEAIRE[b]
            y_total += 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
            n += 1
            mx = max(r, g, b)
            if mx < NOIR: continue
            w = GRIS + (mx - min(r, g, b)) / mx
            k = (_CASE[r] * CASES + _CASE[g]) * CASES + _CASE[b]
            poids[k] = poids.get(k, 0.0) + w
            s = somme.get(k)
            if s is None: somme[k] = [lr * w, lg * w, lb * w]
            else: s[0] += lr * w; s[1] += lg * w; s[2] += lb * w
    niveau = NIVEAU_MIN + (1 - NIVEAU_MIN) * (y_total / n) ** (1 / 3) if n else NIVEAU_MIN
    if not poids: return None, niveau
    # moyenne des familles pondérée par leur poids (Σ somme_k · poids_k / Σ poids_k²) : continue, sans bascule brutale
    tot = sum(p * p for p in poids.values())
    rgb = [sum(somme[k][c] * poids[k] for k in poids) / tot for c in range(3)]
    mx = max(rgb)
    return (oklab([c / mx for c in rgb]) if mx > 0 else None), niveau


def _ecart(a, b):
    ca, cb = a[0] or b[0], b[0] or a[0]   # couleur inconnue (image noire) : seul le niveau compte
    return math.dist(ca, cb) + abs(a[1] - b[1]) if ca else abs(a[1] - b[1])


class Lisseur:
    """Mesures → couleur des LED. Petits écarts : suivis en douceur ; grand écart : suivi seulement s'il dure
    (CONFIRMER mesures) ; le fondu se calcule à l'instant demandé, plus souvent que les mesures n'arrivent."""

    def __init__(self) -> None:
        self.reset()

    def reset(self) -> None:
        self.cible = self.actuel = self.milieu = self.candidat = None
        self.vus, self.t = 0, None

    def recevoir(self, m) -> None:
        couleur, niveau = m
        if self.cible is None:
            if couleur is None: couleur = oklab((1.0, 1.0, 1.0))
            self.cible = (couleur, niveau); self.actuel = self.milieu = (list(couleur), niveau)
            return
        m = (couleur, niveau)
        if _ecart(m, self.cible) < SEUIL: self.cible, self.candidat, self.vus = self._garder(m), None, 0; return
        if self.candidat is not None and _ecart(m, self.candidat) < SEUIL: self.vus += 1
        else: self.candidat, self.vus = m, 1
        if self.vus >= CONFIRMER: self.cible, self.candidat, self.vus = self._garder(m), None, 0

    def _garder(self, m):
        return (m[0] or self.cible[0], m[1])

    def valeur(self, t: float):
        """(r, g, b) 0..255 à l'instant t, et True si le fondu est fini."""
        if self.actuel is None: return None, True
        dt = 0.0 if self.t is None else max(0.0, t - self.t)
        self.t = t
        ac, an = 1 - math.exp(-dt / TAU_COULEUR), 1 - math.exp(-dt / TAU_NIVEAU)
        def vers(de, a):
            return [v + (c - v) * ac for v, c in zip(de[0], a[0])], de[1] + (a[1] - de[1]) * an
        self.milieu = vers(self.milieu, self.cible)   # milieu suit la cible, actuel suit le milieu
        self.actuel = col, niv = vers(self.actuel, self.milieu)
        cc, cn = self.cible
        fini = math.dist(col, cc) < REPOS and abs(niv - cn) < REPOS
        L, a, b = col
        rgb = [max(0.0, c) for c in lineaire((L, a * CHROMA, b * CHROMA))]
        mx = max(1.0, max(rgb))   # pas de renormalisation au milieu d'un fondu : le cyan entre vert et bleu sauterait
        return tuple(int(round(255 * niv * c / mx)) for c in rgb), fini
