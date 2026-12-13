# Trust and verification

This page lists what has been checked in SteamU, how you can check it yourself, and what is still open. It is not a
certification and does not claim that SteamU has no vulnerabilities. Each statement below can be checked against the
source code in this repository.

Related documents: [`SECURITY.md`](SECURITY.md) (reporting a vulnerability), [`PRIVACY.md`](PRIVACY.md) (network and
data), [`CONTRIBUTING.md`](CONTRIBUTING.md) (contributions).

## Release identity

| Item | Value |
|---|---|
| Version | 0.3.1 |
| Source commit | `fcfba99` (the tag `v0.3.1` points to `f589ca4`, the first upload; `fcfba99` only fixes the snow shader) |
| Release archive | `SteamU-v0.3.1.zip` |
| SHA-256 of the archive | `0eb1e32d301633020304de85efe2c4194a09d30aaee490e91bba169d55279e2d` |
| Signature file | `SteamU-v0.3.1.zip.sig.json`, attached to the same GitHub release |
| Date of this page (UTC) | 2026-12-13 |

## Verify a release archive yourself

Every release archive comes with a signature file. The signature covers the version, its update channel, the
archive file name and the archive's exact SHA-256. It is an Ed25519 signature made with the project's release key.

Release key (public part, hexadecimal):

```
a1de12f5bbf334150ac663141bb34714376a810183b16f0a6a8be56906a1e064
```

The same value is in `decky/steamu/py_modules/eshop.py` (`CLE_SOURCES`). A second, backup key is also accepted for
updates, for the case where the main key is lost. It is stored separately from the main key. Its public part ships in
`decky/steamu/py_modules/maj.py` (`CLE_SECOURS_MAJ`). On its own, a backup key does not revoke a stolen key: see
"Key policy and revocation" below.

```
98c65cb874be3bbe1c5497352b20bae0dfa411b732582efb878c0dee40383fe6
```

To check an archive with OpenSSL 3 and Python 3, from the folder that contains both files (replace the version, and
use `rc`, `beta` or `alpha` instead of `stable` for a pre-release such as `0.3.1-rc.1`):

```sh
V=0.3.1; CANAL=stable; KEY=a1de12f5bbf334150ac663141bb34714376a810183b16f0a6a8be56906a1e064
ZIP=SteamU-v$V.zip
H=$(sha256sum "$ZIP" | cut -d' ' -f1); echo "$H"
printf 'SteamU mise-a-jour v1\n{"canal":"%s","fichier":"%s","sha256":"%s","version":"%s"}' "$CANAL" "$ZIP" "$H" "$V" > message.bin
python3 -c 'import base64,json,sys; sys.stdout.buffer.write(base64.b64decode(json.load(open(sys.argv[1]))["signature"]))' "$ZIP.sig.json" > signature.bin
python3 -c 'import sys; sys.stdout.buffer.write(bytes.fromhex("302a300506032b6570032100" + sys.argv[1]))' "$KEY" | openssl pkey -pubin -inform DER -out key.pem
openssl pkeyutl -verify -pubin -inkey key.pem -rawin -in message.bin -sigfile signature.bin
```

The last command prints `Signature Verified Successfully` for a valid archive, and fails if one byte of the archive
has changed. If it fails with the release key, try the backup key before concluding. Also compare the printed
SHA-256 with the table above.

## How SteamU handles updates

- SteamU offers an update only when the release has a valid signature from a release key that the current key policy
  allows (by default, the two keys above), for that exact version and that exact SHA-256
  (`decky/steamu/py_modules/maj.py`, `decky/steamu/py_modules/confiance.py`). A release without a valid signature is never
  offered, and the refusal is written to the plugin log.
- Releases are looked up only in the official repository, `Vegetenks/SteamU`, over HTTPS.
- The update is installed only when you choose to install it. Right before handing it to Decky Loader, SteamU checks
  the key policy and the release signature again, so a key revoked in the meantime is refused. The download and
  installation are then done by Decky Loader's own installer, which receives the expected SHA-256 from SteamU and
  compares it before extracting the archive. If the archive does not match, Decky Loader refuses it, but it has
  already removed the installed version at that point: reinstall SteamU by hand in that case.
- Releases made before signing existed (0.2.x and earlier pre-releases) carry no signature, so SteamU 0.3 never
  offers them.
- These checks apply to updates offered inside SteamU. A zip you install by hand through Decky's Developer tab is
  not checked by SteamU: verify it with the procedure above first.
- You can turn the update check off in Settings → SteamU → Privacy.

## Key policy and revocation

A release key can be lost or stolen. SteamU therefore separates two levels of keys:

- **Root keys.** Three independent Ed25519 keys, each encrypted with its own passphrase and stored in a separate
  place; never on SteamU's server, in this repository or in a release archive. Their public parts ship in `decky/steamu/py_modules/confiance.py`
  (`RACINE`). Two of the three must sign. They are used for one thing only: signing the key policy.
- **Release keys.** The keys that sign release archives (role `maj`) and signed content such as announcements
  (role `contenus`).

The **key policy** is a small public JSON file signed by the root keys. It lists the release keys allowed for each
role and the keys that are revoked for good. It carries a version number that only goes up, and may carry an
expiry date. SteamU keeps the last accepted policy on the device, written atomically, and:

- refuses a policy that is not signed by enough root keys, that is older than or the same version as the one it
  already has, or that un-revokes a key;
- refuses a revoked key everywhere: updates, announcements, shop sources, visitors and downloadable resources;
- treats an empty list of update keys as "no update allowed", never as a fallback to the keys built into the code;
- if the kept policy has expired, stops offering updates until a newer one is received; signed content keeps working;
- if the kept policy file is damaged, accepts no signed update or content until a valid policy is received again.

The policy is fetched at the same time as the update check, from two independent mirrors (this GitHub repository
and SteamU's own server). The server only hosts the file: it has no root key and cannot sign, change or choose keys.
If neither mirror answers, nothing else breaks; only installing an update waits until a policy can be confirmed.

This is a small mechanism inspired by [The Update Framework](https://theupdateframework.io/). It is **not** a TUF
implementation and does not have all of TUF's protections. In particular:

- someone who controls both mirrors can delay a new policy (but cannot forge or roll one back); an expiry date only
  limits how long;
- root keys are replaced by a new SteamU release, signed by a release key that is still allowed;
- if two root keys are stolen or lost at the same time, there is no automatic recovery (see below).

### If a key is compromised

- **One release key:** a new policy revokes it; SteamU versions that include the root keys refuse it from their next
  update check, and at the latest right before installing.
- **Both release keys:** a new policy revokes both and allows new ones; these SteamU versions accept a clean release
  signed with the new keys, without reinstalling.
- **Two root keys, or a SteamU version without root keys:** automatic recovery is not possible. The maintainer will
  announce a clean release through channels other than this repository, with its SHA-256 published separately.
  Check the archive with the procedure above against those independently published values, then install it by hand
  through Decky Loader's Developer tab. If a malicious version was already installed, reinstalling the device may be
  the only safe option.

Updates installed by hand, or through other tools such as DeckyHub or Decky's own store, do not go through these
checks.

## Permissions and trust boundary

- SteamU does not ask Decky Loader for root privileges: `decky/steamu/plugin.json` has an empty `flags` list. The
  account the backend actually runs under is decided by Decky Loader.
- Like every Decky plugin, SteamU's interface code runs inside Steam's own interface, and the Python backend can be
  called from there. SteamU's backend therefore checks what it receives instead of trusting the interface: file
  paths are resolved and must stay inside SteamU's own folders, actions come from fixed lists, and external programs
  are started with argument lists, never through a shell built from input.
- SteamU injects its scripts through the local debugging connection that Decky Loader already uses, and only on the
  local machine. It does not open a network port reachable from other machines.

## Imported files

The import tool (Settings → SteamU → Import) reads archives and files that you provide. It is built so that a
crafted archive cannot write outside SteamU's folders:

- names stored inside an archive are never used as destination paths; SteamU chooses the destination names;
- symbolic links, device files and other special files are ignored;
- the amount of data actually read and the number of entries are bounded, so oversized or "bomb" archives stop
  the import instead of filling the disk;
- heavy conversions run in a separate process with memory and file size limits.

See `decky/steamu/py_modules/importer.py` and `decky/steamu/py_modules/extraire.py`.

## Signed content from SteamU's servers

Announcements, the list of plugin shop sources, rare visitors and the downloadable game resources are accepted
only when signed with a key that the key policy allows for content (by default, the release key above), and a
signed file older than the one already kept is refused. Each
kind of content uses its own signed message prefix, so a signature made for one kind is not valid for another.
Cards from other SpotPass players are not signed by the project: SteamU checks their format and shows their text
as plain text. See [`PRIVACY.md`](PRIVACY.md) for what SpotPass sends.

## Diagnostics

SteamU never sends a diagnostic report by itself. The report is a zip written to your Downloads folder, when you ask
for one or after SteamU enters safe mode. "Report a problem" also shows a QR code that opens a pre-filled GitHub
issue on your phone; nothing is sent until you submit it yourself. Before writing, SteamU removes user names, home
folder paths, machine name, Steam account names and IDs, serial numbers, IP and MAC addresses, e-mail addresses,
Wi-Fi network names and known token formats (`decky/steamu/py_modules/diagnostic.py`). This redaction is
best-effort: read the archive before you share it.

## No telemetry

SteamU contains no telemetry, analytics or usage tracking, and creates no account. This was checked by reading the
code, not by capturing network traffic. SteamU does make network connections for some features; each one is listed
in [`PRIVACY.md`](PRIVACY.md), with the setting that turns it off where one exists.

## Automated tests

Every release is checked by an automated test suite before it is published. For this release: 371 test scripts,
0 failures, on the development commit `3b5221ff`. These automated tests use a simulated Steam and Decky. SteamU is also tested by hand on real
hardware: see "Real-device testing" below.

A small, reproducible security test suite is available in this repository, in `tests/security/` (update signatures,
key policy, revocation and rollback). It uses only Python's standard library and dummy keys, and needs no network:
see `tests/security/README.md`. The broader regression suite remains internal, because it depends on the
maintainer's private test setup and files; its results above are reported by the maintainer and cannot be
reproduced from this repository.

## Reviews

How SteamU is made (code largely written with AI, design, texts, testing and decisions by the maintainer) is
explained in the README, under "How SteamU was made".

Before this release, the code was examined by automated code reviews assisted by AI tools, by two different AI
models, reviewing independently; not an independent human audit. No critical or high severity issue was
confirmed. Several confirmed findings were fixed before this release, including update signing, the entry count of
imported archives, and refusing to pause a game when the record needed to resume it cannot be saved. The remaining
findings are summarized in general terms under "What is still open".

## Real-device testing

- Testing was done on a real Lenovo Legion Go 2 running Bazzite, with smoothness checked at a 5 W power limit, and
  in a virtual machine running Steam.
- SteamU has not been tested on a real Steam Deck to date.

## What is still open

- Diagnostic redaction is best-effort and can miss some personal data. Read the archive before sharing it.
- The power-saving options change system settings and restore them afterwards. Whether they take effect, and are
  fully restored, under Decky's actual permissions still has to be verified on hardware.
- Some resource limits of the import tool can still be tightened. Import archives only from sources you trust.
- No independent human security audit has been done. Reviews so far are AI-assisted.
- SteamU versions released before the key policy cannot learn about a revoked key: they need a manual reinstall if a
  release key is ever compromised.
- No testing on a real Steam Deck has been done.
- SteamU relies on Steam's internal interfaces, which Valve can change at any time. A Steam update can break
  SteamU screens until SteamU is updated. The emergency stop (hold L3 + R3 for 4 seconds) returns to Steam's own
  interface.

Found something? See [`SECURITY.md`](SECURITY.md).
