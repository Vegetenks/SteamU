# SteamU

<p align="center">
  <img src="docs/images/hero.jpg" alt="SteamU: a warm Wii U / 3DS makeover for Steam Big Picture" width="100%">
</p>

SteamU is a [Decky Loader](https://decky.xyz) plugin that gives Steam's Big Picture / gamepad UI a warm,
Wii U / 3DS-inspired makeover: a grid home screen, a HOME menu, full-screen quick settings, a set of complete
themes (day and night), a music player, a 3D "plaza", a Mii Maker, a Switch-style Controllers page, a Friends
page, a badge-collecting casino mini-game, a shop for your games and one for Decky plugins, and more. This is
`v0.3`, not yet a 1.0: expect rough edges, and please open an issue if something looks wrong.
Questions, ideas and sharing your setup are welcome in the [Discussions](https://github.com/Vegetenks/SteamU/discussions).

See [`ARCHITECTURE.md`](ARCHITECTURE.md) for how the plugin works internally.

## Screenshots

<p align="center">
  <img src="docs/images/home-grid.jpg" alt="Home grid" width="32%">
  <img src="docs/images/quick-settings.png" alt="Quick settings" width="32%">
  <img src="docs/images/themes-panel.png" alt="Themes panel" width="32%">
</p>

<details>
<summary>Home grid and HOME menu</summary>
<br>

The grid home screen, and the HOME menu reachable from any screen: your plugins can have their own shortcuts
there, in the order you choose, and a running game shows a live preview. Pause Games is built in: your game
pauses when you open the HOME menu.

<img src="docs/images/home-grid.jpg" alt="Home grid" width="100%">
<img src="docs/images/home-menu.png" alt="HOME menu" width="100%">
</details>

<details>
<summary>Quick settings</summary>
<br>

Full-screen quick settings: brightness, volume, Wi-Fi (including networks with a password), Bluetooth, Do Not
Disturb, Night Mode, performance, power saving, a Power menu (sleep, shut down, restart Steam), and whatever is
currently playing.

<img src="docs/images/quick-settings.png" alt="Quick settings" width="100%">
</details>

<details>
<summary>The plaza and your Mii</summary>
<br>

A 3D plaza in the style of the Wii U and 3DS plazas, with a little island and a portal. A step-by-step
assistant helps you import your own Mii (see [What needs YOUR OWN files](#what-needs-your-own-files)).

</details>

<details>
<summary>Controllers</summary>
<br>

A Switch-style Controllers page with four player places, and a screen to change their order: each player
signals from their own controller.

</details>

<details>
<summary>Friends</summary>
<br>

A Friends page with square tiles sorted into tabs (online, all, requests, chats, add a friend), and a panel for
Steamcord if you use it.

</details>

<details>
<summary>Shop: games and plugins</summary>
<br>

A shop for your games (Steam's catalogue, and through Unifideck the other stores you already own games on) and a
plugin shop that brings the Decky Store and DeckyHub together. Each plugin page says whether its archive was
scanned by an antivirus.

</details>

<details>
<summary>Notifications and updates</summary>
<br>

Notifications stack by app, with a history by day. Project announcements can reach you without an update (you
can turn them off). Settings lets you choose an update channel (stable, release candidate, beta, alpha).

</details>

<details>
<summary>Badge Arcade</summary>
<br>

A Badge Arcade-style casino mini-game: win badges to decorate your home screen. It needs your own files.

</details>

<details>
<summary>Music and lyrics</summary>
<br>

A full-screen music player for whatever is playing on the console (any app exposing MPRIS), with an optional,
opt-in lyrics view synced to playback, fetched from LRCLIB.

<img src="docs/images/music.png" alt="Music player" width="100%">
<img src="docs/images/lyrics.png" alt="Synced lyrics" width="100%">
</details>

<details>
<summary>Themes</summary>
<br>

Complete themes, each with its own day and night look (it can switch automatically at sunset): four of the built-in Wii U family themes shown in both
variants ("Glass", the default, looks much the same idea in a cooler white).

<img src="docs/images/themes-panel.png" alt="Themes panel" width="100%">
<img src="docs/images/theme-ciel-day.png" alt="Sky theme, day" width="49%">
<img src="docs/images/theme-ciel-night.png" alt="Sky theme, night" width="49%">
<img src="docs/images/theme-miiverse-day.png" alt="Miiverse theme, day" width="49%">
<img src="docs/images/theme-miiverse-night.png" alt="Miiverse theme, night" width="49%">
<img src="docs/images/theme-peche-day.png" alt="Peach theme, day" width="49%">
<img src="docs/images/theme-peche-night.png" alt="Peach theme, night" width="49%">
<img src="docs/images/theme-deluxe-day.png" alt="Deluxe theme, day" width="49%">
<img src="docs/images/theme-deluxe-night.png" alt="Deluxe theme, night" width="49%">
</details>

<details>
<summary>Settings</summary>
<br>

SteamU's own settings tab, next to Steam's own Settings app: contributors, importing files, update channels,
and your apps' status.

<img src="docs/images/settings.png" alt="SteamU settings page" width="100%">
</details>

## What works out of the box

Grid home screen, HOME menu, quick settings, themes (light/grey/black variants), the music player, notifications,
the Controllers and Friends pages, the game and plugin shops, update channels, SteamU's own original interface
sounds, and music by temcandoanything (see [Music credits](#music-credits)). No extra files needed.
Unifideck (an optional Decky plugin, installed separately) shows the games you own on other stores
(Epic, GOG, Amazon, Xbox PC, Battle.net) next to your Steam games. SteamU itself sells and downloads no game.

## What needs YOUR OWN files

Real Miis, the Mii Maker, the casino and badges, and Nintendo console sounds all need files that **you** import
from hardware **you** own. SteamU bundles **no Nintendo file of any kind**: no ROM, no firmware, no sound bank,
no 3D model. It does bundle the open-source [FFL.js](https://github.com/ariankordi/FFL.js) bindings (AGPL-3.0,
see `decky/steamu/donnees/mii-moteur/SOURCE.md`) so real Miis need fewer imported files than before. A few
shader/engine files that FFL.js publishes but whose license doesn't cover the Nintendo content inside them are
not bundled either: the "Mii engine" zone in Settings → SteamU → Import has an **Install** button that fetches
exactly those files from the official FFL.js repository (pinned version, checked against fingerprints shipped in
the plugin). SteamU downloads nothing unless you ask, and only from the FFL.js project. The face resource file
and the Mii bodies still need your own import. Settings → SteamU → Import explains exactly what it recognises and
what is still missing. Importing is entirely optional; nothing else depends on it.

Once real Miis are imported, the plaza is never empty: if you have few Miis of your own, a cast of SteamU's own
Miis (made by us, not Nintendo's) fills it. Keep an eye on your home screen too: a few rare visitors may drop by…

## Install

**Prerequisites**: [Decky Loader](https://decky.xyz) installed, and Steam running in Game Mode / Big Picture
(that's the UI SteamU themes; it won't do anything in desktop-mode Steam).

1. **Enable Decky's Developer mode**: open the Decky menu (the plug icon next to Quick Access) → Settings →
   General → turn on "Developer mode".
2. **Install the plugin**: still in Decky, open the new Developer tab, then either:
   - **From a zip**: "Install Plugin from ZIP File" → pick `SteamU-v<version>.zip` (built from
     `decky/steamu/`, see "Building from source" below, or downloaded from a GitHub Release once one
     exists); or
   - **From a URL**: "Install from URL" → paste the direct link to the `SteamU-v<version>.zip` asset of a
     GitHub Release.
3. **First launch**: restart Steam if the interface doesn't change right away (Steam → Power → Restart Steam, or
   just exit and relaunch).

**Updating**: repeat the install step with the new zip/URL. It replaces the old version in place, no need to
uninstall first.

**Uninstalling cleanly**: Decky menu → Developer tab (or the plugin list) → remove "SteamU". This also removes the startup video SteamU installs; nothing else on your system is
touched.

## Known conflicts

SteamU restyles Steam's Big Picture UI by injecting its own stylesheet and scripts into Steam's windows. Any
other plugin doing the same thing to the same windows can visually clash with it. SteamU detects the two it
knows about and shows a one-time notice (Settings → SteamU) when it sees them installed. It never disables
anything on its own, it just tells you:

- **CSS Loader (SDH-CssLoader)**: if you have a CSS Loader theme active on Big Picture, turn it off (or disable
  SteamU): running both at once gives unpredictable results, not a crash.
- **Game Glance**: its game-page replacement and "Spotlight Home" can cover the same screens as SteamU's game
  page and home screen; turn those off in Game Glance while using SteamU.
- **Other Big Picture skin/theme plugins or home-screen replacers SteamU doesn't know about yet**: same advice,
  use one at a time. Please open an issue naming the plugin so it can be added to the detector.

## Building from source

The plugin is plain, unbundled JS/Python: no `npm install` or build step is required. To produce an
installable zip:

```sh
python3 decky/steamu/py_modules/paquet.py --archive SteamU.zip
```

Decky's "Install plugin from ZIP" expects the plugin folder (containing `plugin.json`) at the root of the zip.
The command checks `plugin.json`, `package.json`, `main.py` and the already supplied `dist/index.js` before
creating the archive. Run it from the repository root. Do not install GitHub's "Source code (zip)" directly:
it contains the repository, not the plugin folder at its root. No `npm`, `pnpm` or JavaScript build is needed.
The folder `steamu`, the package name `steamu` and the Decky display name `SteamU` are intentional.

If Decky reports "Failed to fetch dynamically imported module", keep the exact error and Decky version,
restart Steam after installation, and report whether it happens again. Please include the output of the
check command above and the HTTP status and Content-Type of Decky's local `/plugins/SteamU/dist/index.js`
request if available. A missing file, a server startup failure and an unsupported response cannot be
distinguished from this error alone. Do not post account names, avatars or full personal paths.

## If Steam misbehaves

- **Emergency stop**: hold L3 + R3 (click both sticks) for 4 seconds on any Steam screen. SteamU stops and Steam
  reloads its own original interface until the next restart.
- **Turn SteamU off from Decky**: the plugin's own quick-access panel has an "SteamU enabled" switch.
- **Diagnostic report**: Settings → SteamU → the plugin can write a zip to your Downloads folder with logs and
  version info for a bug report; it scrubs usernames, account names/IDs, serial numbers, and IP/MAC addresses
  before writing anything (see `py_modules/diagnostic.py`).
- To go back entirely: uninstall the plugin from Decky.

## Security & trust

- [`TRUST.md`](TRUST.md): what was checked, how to verify a release archive and its signature, and
  what is still open.
- [`SECURITY.md`](SECURITY.md): supported versions and how to report a vulnerability privately.
- [`PRIVACY.md`](PRIVACY.md): every network connection SteamU makes, what it sends, and how to turn it off.
- [`CONTRIBUTING.md`](CONTRIBUTING.md): reporting bugs and contributions.

## Identifiers are mostly French

The development team is French-speaking, and most function/variable names, and the code comments that existed
before this export stripped them, were written in French. Pull requests that keep existing French identifiers
(rather than renaming wholesale) and add English comments are very welcome; full renaming is a larger
conversation best had in an issue first.

## How SteamU was made

SteamU was written with help from AI. Most of the code was generated by Claude (Anthropic's AI model), following
my direction. I designed the features and the look, wrote the texts, then decided what to keep or drop. I tested everything on real
hardware (a Lenovo Legion Go 2 running Bazzite) and on a test machine, and reviewed the parts that matter most
(safety net, import tool, privacy, licenses). Not every line was reviewed by hand, so please treat it as a test
build and report anything odd. Contributions and code reviews are gladly welcome.

## Status and scope

This is a hobby project, built and tested on a Lenovo Legion Go 2 (1920×1200, Bazzite). It has not been tested
on a real Steam Deck yet: reports from Steam Deck owners are very welcome. Expect some screens to look better on one
screen size than another, and some strings to still be French-only. No telemetry, no analytics. Every network
connection SteamU makes, what it sends and how to turn it off is listed in [`PRIVACY.md`](PRIVACY.md); a few are on
by default (update check, announcements, artwork for non-Steam games).

What's planned next (performance first) is in [`ROADMAP.md`](ROADMAP.md); what changed in each version is in
[`CHANGELOG.md`](CHANGELOG.md).

## Contributors

- [@lieserlV](https://github.com/lieserlV): first tester; found the large-library crash (#1) and contributed the scrolling category row for libraries with many categories (#6, in v0.1.6); brought Unifideck into SteamU (other stores in the shop, library, downloads, storage and achievements; pull requests #17, #27, #28 and #29).

## License

AGPL-3.0-or-later, see [`LICENSE`](LICENSE). Third-party code bundled for convenience (a DBus client, a
WebSocket client, a screen-colour sampler) keeps its own license notice in its own files/folder.

Rare visitors are fan-made tributes; all trademarks belong to their respective owners.

### Code and data credits

SteamU builds on the work of these projects. Thank you to their authors!

**Decky plugins**
- [Pause Games](https://github.com/popsUlfr/SDH-PauseGames) by popsUlfr, wynn1212 and AkazaRenn (GPL-3.0): SteamU's built-in game pause reuses its way of freezing games (SteamU's own code).
- [Ambideck](https://github.com/michpalm/ambideck) by michpalm (MIT): the screen-colour sampler behind "LEDs follow the screen". Its files are bundled unchanged except for the output, with their MIT notice (`decky/steamu/py_modules/ambideck/`).
- [HueSync](https://github.com/honjow/HueSync) by honjow: SteamU leaves the LEDs to it when it's installed. The Lenovo LED reports follow those documented by HueSync and [Handheld Daemon](https://github.com/hhd-dev/hhd); no file is copied.
- [Decky Loader](https://github.com/SteamDeckHomebrew/decky-loader) by SteamDeckHomebrew, which makes SteamU possible.

**Libraries**
- [three.js](https://github.com/mrdoob/three.js) (MIT), [planck.js](https://github.com/piqnt/planck.js) by Ali Shakiba, after Box2D by Erin Catto (MIT), [jsQR](https://github.com/cozmo/jsQR) by cozmo (Apache 2.0), [jeepney](https://gitlab.com/takluyver/jeepney) by Thomas Kluyver (MIT), [websocket-client](https://github.com/websocket-client/websocket-client) (Apache 2.0).

**Miis**
- [FFL.js](https://github.com/ariankordi/FFL.js) by Arian Kordi (AGPL-3.0): its JavaScript bindings are bundled. The parts that contain Nintendo code (the shaders and the WebAssembly built from aboood40091's [FFL decompilation](https://github.com/aboood40091/ffl)) are not bundled and must be imported.

**Communities and data**
- [ThemePlaza](https://themeplaza.art) and [Themezer](https://themezer.net) for 3DS and Switch themes, [InfiniMii](https://infinimii.com) for Miis, [titledb](https://github.com/blawar/titledb) by blawar (MIT), [LRCLIB](https://lrclib.net) for synced lyrics, [SteamGridDB](https://www.steamgriddb.com) for game artwork.

**Art and fonts**
- [Input Prompts](https://kenney.nl/assets/input-prompts) by Kenney (CC0): the controller outlines of the HOME menu.
- [Nunito](https://fonts.google.com/specimen/Nunito) by Vernon Adams (SIL Open Font License).
- The xBR pixel-art scaling algorithm by Hyllian.

### Music credits

The menu, app, login, welcome and boot music comes from **The Soundtrack Of Frutiger Aero** and **The Soundtrack Of
Frutiger Aero 2** by **temcandoanything** ([temcandoanything.bandcamp.com](https://temcandoanything.bandcamp.com)),
used with the artist's permission under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The tracks are
**modified** by SteamU: in each one, a sound effect layered over the music is removed (start or end trimmed on a bar,
or bars cut and joined with an 80 ms crossfade), loudness is normalized and the files are re-encoded to Ogg Vorbis;
the boot ambience is an excerpt of "Our Promised Future" stretched into a 2-minute ambient pad. The exact changes, file
by file, are listed in [`decky/steamu/donnees/sons-steamu/SOURCES.md`](decky/steamu/donnees/sons-steamu/SOURCES.md).
The artist does not endorse SteamU. SteamU's interface sounds are original and released under the AGPL-3.0.

## Translations

SteamU speaks English, French and Spanish, and follows Steam's language. All texts are in plain files, one per
language, in [`translations/`](translations/): no coding needed to fix a text or add a language. The short guide
is in [`translations/README.md`](translations/README.md).
