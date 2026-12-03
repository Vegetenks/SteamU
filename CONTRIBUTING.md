# Contributing to SteamU

Thank you for taking the time to look at SteamU. Bug reports, reviews and small fixes are all useful. Technical
criticism is welcome, including about how the project is made.

## Who decides

SteamU is maintained by a single person, who decides what goes into the official repository and into each release.
A pull request can be declined or changed before merging, even when it is correct, if it does not fit the project's
direction. Opening an issue before a large change avoids wasted work.

## Reporting a bug

1. Check that you run the latest release (Settings → SteamU shows the version).
2. Try to reproduce the problem after restarting Steam. Note the exact steps.
3. Write a diagnostic report: Settings → SteamU → "Report a problem". It writes a zip to your Downloads folder and
   shows a QR code that opens a pre-filled GitHub issue on your phone. Read the zip before attaching it: the
   personal data removal is best-effort (see [`PRIVACY.md`](PRIVACY.md)).
4. In the issue, give the device, the system, Steam's branch (stable or beta), the Decky Loader version, the steps,
   what you expected and what happened. A screenshot or a short video helps for visual problems.

Security problems go through [`SECURITY.md`](SECURITY.md), not public issues.

## Building the plugin

The plugin is plain JavaScript and Python, with no `npm install` and no build step. To build an installable zip,
follow "Building from source" in the [README](README.md), then install the zip through Decky Loader's Developer tab.
For day-to-day work, Decky Loader also loads a plugin folder placed directly in its plugins folder when Developer
mode is on.

## Small contributions that help

- **Translations**: all texts are in [`translations/`](translations/), one JSON file per language. No code needed;
  see [`translations/README.md`](translations/README.md).
- **Proofreading**: unclear or wrong English or Spanish texts.
- **Steam Deck testing**: SteamU has not been tested on a real Steam Deck yet. Reports from Steam Deck owners
  (what works, what looks wrong, at which screen size) are especially useful.
- **Code review**: reading a module and opening an issue about a bug, an unclear part or a risky pattern. The
  safety net (`decky/steamu/donnees/greffon/secours.js` and the safe mode in `decky/steamu/py_modules/moteur.py`),
  the import tool and the update check are the most important parts.
- **Security review**: see [`SECURITY.md`](SECURITY.md).

## Conventions

- Most identifiers are in French. Keep existing names; English comments are welcome.
- SteamU's own code is published without its comments; bundled third-party code keeps its own.
- Follow the style of the file you edit. Keep changes small and focused, one subject per pull request.
- Do not add telemetry, tracking or new network connections without discussing them first in an issue. Any new
  connection must be added to [`PRIVACY.md`](PRIVACY.md).
- Do not add Nintendo files of any kind (ROMs, firmware, sounds, models, fonts) to the repository.
- Keep the safety-net guarantees described in [`ARCHITECTURE.md`](ARCHITECTURE.md) intact.
