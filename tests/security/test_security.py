import base64
import hashlib
import json
import pathlib
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = pathlib.Path(__file__).resolve().parents[2]
MODULES = ROOT / "decky/steamu/py_modules"
if not MODULES.is_dir():
    MODULES = pathlib.Path(__file__).resolve().parents[4] / "decky/steamu/py_modules"
sys.path.insert(0, str(MODULES))
import confiance, eshop, maj, spotpass

DUMMY_ROOT_SEEDS = tuple(hashlib.sha256(b"dummy root" + bytes([i])).digest() for i in range(3))
DUMMY_ROOT = tuple(spotpass.publique(g) for g in DUMMY_ROOT_SEEDS)
DUMMY_SEEDS = tuple(hashlib.sha256(b"dummy signing" + bytes([i])).digest() for i in range(3))
DUMMY_KEYS = tuple(spotpass.publique(g) for g in DUMMY_SEEDS)
DIGEST = "c" * 64


def policy(version=1, allowed=(1,), retired=(0,), expire=None):
    return {"role": "politique-cles", "version": version, "expire": expire,
            "maj": [DUMMY_KEYS[i].hex() for i in allowed], "contenus": [DUMMY_KEYS[i].hex() for i in allowed],
            "retirees": [DUMMY_KEYS[i].hex() for i in retired]}


def signed_policy(p=None, seeds=DUMMY_ROOT_SEEDS[:2], message=None):
    p = policy() if p is None else p
    return json.dumps({"politique": p, "signatures": [
        {"cle": spotpass.publique(g).hex(), "signature": base64.b64encode(spotpass.signer(g, confiance.message(p)
         if message is None else message)).decode()} for g in seeds]}).encode()


def update_signature(seed=DUMMY_SEEDS[1], version="0.3.1", digest=DIGEST, message=None):
    m = maj.message_maj(version, digest) if message is None else message
    return json.dumps({"signature": base64.b64encode(spotpass.signer(seed, m)).decode()}).encode()


class Security(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(); self.addCleanup(self.temp.cleanup)
        self.folder = pathlib.Path(self.temp.name)
        for p in (patch.object(confiance, "RACINE", DUMMY_ROOT), patch.object(confiance, "DOSSIER", self.folder),
                  patch.object(confiance, "_telecharger", return_value=None)):
            p.start(); self.addCleanup(p.stop)
        confiance.oublier(); self.addCleanup(confiance.oublier)
        self.proposal = {"version": "0.3.1", "sha256": DIGEST, "canal": "stable"}

    def refresh(self, data):
        with patch.object(confiance, "_telecharger", return_value=data): return confiance.rafraichir()

    def update(self, signature, proposal=None):
        with patch.object(maj, "_lire_signature", return_value=signature):
            return maj.signee(self.proposal if proposal is None else proposal)

    def test_valid_update(self):
        self.refresh(signed_policy())
        self.assertEqual(self.update(update_signature()), self.proposal)

    def test_modified_version(self):
        self.refresh(signed_policy())
        with self.assertRaises(maj.SignatureRefusee): self.update(update_signature(version="0.3.2"))

    def test_modified_digest(self):
        self.refresh(signed_policy())
        with self.assertRaises(maj.SignatureRefusee): self.update(update_signature(digest="d" * 64))

    def test_modified_filename(self):
        self.assertEqual(maj.publication({"tag_name": "v0.3.1", "draft": False, "prerelease": False,
                         "assets": [{"name": "wrong.zip", "browser_download_url": "https://example.org/wrong.zip",
                                     "digest": "sha256:" + DIGEST}]}), None)

    def test_other_key(self):
        self.refresh(signed_policy())
        with self.assertRaises(maj.SignatureRefusee): self.update(update_signature(DUMMY_SEEDS[2]))

    def test_other_role(self):
        self.refresh(signed_policy())
        with self.assertRaises(maj.SignatureRefusee): self.update(update_signature(message=confiance.message(policy())))

    def test_truncated_signature(self):
        self.refresh(signed_policy())
        with self.assertRaises(maj.SignatureRefusee): self.update(b'{"signature":"YWJj"}')

    def test_stable_excludes_prerelease(self):
        p = dict(self.proposal, version="0.3.2-rc.1", canal="rc")
        with patch.object(maj, "_publications", return_value=[p]): self.assertEqual(maj.verifier_canal("0.3.0", "stable"), {})

    def test_no_older_version(self):
        with patch.object(maj, "_publications", return_value=[self.proposal]):
            self.assertEqual(maj.verifier_canal("0.3.2", "rc"), {})

    def test_revocation(self):
        self.assertTrue(self.refresh(signed_policy())["fraiche"])
        with self.assertRaises(maj.SignatureRefusee): self.update(update_signature(DUMMY_SEEDS[0]))
        self.assertEqual(confiance.cles("contenus"), (DUMMY_KEYS[1],))

    def test_two_compromised_keys(self):
        self.refresh(signed_policy(policy(allowed=(2,), retired=(0, 1))))
        self.assertEqual(self.update(update_signature(DUMMY_SEEDS[2])), self.proposal)
        for seed in DUMMY_SEEDS[:2]:
            with self.assertRaises(maj.SignatureRefusee): self.update(update_signature(seed))

    def test_no_root(self):
        with self.assertRaises(confiance.PolitiqueRefusee): confiance.valider(signed_policy(), racine=())
        with patch.object(confiance, "RACINE", ()), patch.object(confiance, "_telecharger") as download:
            self.assertFalse(confiance.rafraichir()["fraiche"])
            download.assert_not_called()

    def test_threshold(self):
        for seeds in (DUMMY_ROOT_SEEDS[:1], (DUMMY_ROOT_SEEDS[0],) * 2, DUMMY_SEEDS[:2]):
            with self.assertRaises(confiance.PolitiqueRefusee): confiance.valider(signed_policy(seeds=seeds))

    def test_replay(self):
        with self.assertRaises(confiance.PolitiqueRefusee): confiance.valider(signed_policy(), actuelle=policy())

    def test_rollback(self):
        with self.assertRaises(confiance.PolitiqueRefusee): confiance.valider(signed_policy(), actuelle=policy(2))
        with self.assertRaises(confiance.PolitiqueRefusee):
            confiance.valider(signed_policy(policy(2, retired=())), actuelle=policy())
        with patch.object(confiance, "_telecharger", side_effect=[signed_policy(policy(3)), signed_policy(policy(1))]):
            self.assertEqual(confiance.rafraichir()["version"], 3)

    def test_corruption_fails_closed(self):
        (self.folder / confiance.FICHIER).write_bytes(b'{')
        confiance.oublier()
        self.assertEqual(confiance.cles("maj"), ())
        self.assertEqual(confiance.cles("contenus"), ())
        with patch.object(maj, "_lire_signature") as download:
            with self.assertRaises(maj.SignatureRefusee): maj.signee(self.proposal)
            download.assert_not_called()
        self.refresh(signed_policy())
        self.assertEqual(confiance.cles("maj"), (DUMMY_KEYS[1],))

    def test_interrupted_write(self):
        self.refresh(signed_policy())
        previous = (self.folder / confiance.FICHIER).read_bytes()
        with patch.object(confiance.os, "replace", side_effect=OSError("dummy failure")):
            self.assertFalse(self.refresh(signed_policy(policy(2)))["fraiche"])
        self.assertEqual((self.folder / confiance.FICHIER).read_bytes(), previous)
        self.assertEqual(confiance._politique, policy())
        self.assertEqual(list(self.folder.glob(".politique-*")), [])


if __name__ == "__main__":
    unittest.main()
