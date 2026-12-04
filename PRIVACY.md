# Privacy

This page lists every network connection that SteamU itself makes, what it sends, when, and how to turn it off. It
was written by reading the source code in this repository (mainly `decky/steamu/main.py`, `decky/steamu/py_modules/`
and `decky/steamu/donnees/greffon/`). No network capture was made.

## Summary

- SteamU has no telemetry, no analytics, no usage tracking and no account of its own.
- SteamU never sends its diagnostic report anywhere. You decide whether to share it.
- SteamU never sends your Steam account name, Steam ID or friends list to any service. Game names or IDs are sent
  only for the lookups listed below.
- Several features use the network. Each connection is listed below. As with any web request, every service you
  connect to also sees your IP address and the time of the request.
- Settings named below are in Settings → SteamU → Privacy unless stated otherwise. Most of them are also asked once
  in the first-launch guide.

## Connections SteamU makes

| Service | When | What SteamU sends | How to turn it off | Default |
|---|---|---|---|---|
| GitHub (`github.com`, `api.github.com` and GitHub's download servers) | Once when the plugin starts, and again after a failed attempt or a change of update channel | A request for the public list of SteamU releases and for the release's signature file. No identifier. | "Check for updates (GitHub)" | On |
| GitHub and SteamU's own server: key policy | Together with the update check, and again right before installing an update | A request for the same public, signed file from each. No identifier, no version number, nothing about you. | "Check for updates (GitHub)" (no request when it is off; installing an update always checks it) | On |
| GitHub, through Decky Loader | When you choose to install an update | The archive download, done by Decky Loader's installer | Do not install the update | Only on your action |
| SteamU's own server: announcements | At most every 6 hours | The name of your update channel (stable, rc, beta or alpha). The server only adds 1 to an anonymous count per day, per channel and per country (the country is guessed by the hosting provider from the request; the address itself is never stored). These counts are all that is kept, and they help decide which languages to add next; nothing about your console is kept | "Announcements" | On |
| SteamU's own server: SpotPass | When SpotPass is on (see below) | Your SpotPass card, and requests to receive cards, report a card or delete yours | SpotPass (opened from Settings → SteamU → Privacy, or from the Mii Maker) | Off |
| SteamU's own servers: rare visitors and their sounds | When SpotPass is on | Requests for public, signed files. Nothing about you. | SpotPass switch | Off |
| SteamU's own server: plugin shop sources | When you open the plugin shop | A request for a public, signed list of catalogue addresses. Nothing about you. | Do not open the plugin shop | Only on your action |
| LRCLIB (`lrclib.net`), then lrcmux (`api.lrcmux.dev`) if LRCLIB fails or has no result | When the Lyrics view is open | Artist, title, album and duration of the song playing | "Lyrics (send the title to LRCLIB, lrcmux as backup)" | Off |
| Steam store (`store.steampowered.com`) and Steam's image servers | For a non-Steam shortcut without artwork | The shortcut's name | "Look up artwork for non-Steam games" | On |
| Steam store | On the launch screen of a non-Steam game whose publisher is unknown, once per game (the answer is kept) | The game's name | No setting | On |
| Steam store and Steam Web API (public store API, no key, no cookie) | When you use the game shop (its full catalogue is then kept on the console and refreshed in the background), open a game's details, or when the Friends page needs a game's picture | Search text, app IDs, country and language | Do not open these screens | Only on your action |
| GitHub (`raw.githubusercontent.com`, the community titledb dataset) and Nintendo's eShop image server | When you open the details of a Nintendo Switch shortcut | A request for the dataset file of your language, then for the images it lists. The game's ID stays on the console. | No setting | Only on your action |
| Decky Store (`plugins.deckbrew.xyz` and its download server), DeckyHub registry on GitHub, and the image hosts these catalogues list | When you open the plugin shop | Requests for public catalogues and images | Do not open the plugin shop | Only on your action |
| ThemePlaza (`themeplaza.art`) | When you browse or install a 3DS theme | Search text, sort order, page and theme number | Do not open ThemePlaza | Only on your action |
| Themezer (`themezer.net`) | When you browse or install a Wii U or Switch theme | Search text, sort order, page and theme ID | Do not open Themezer | Only on your action |
| InfiniMii (`infinimii.com`) | When you browse the Mii catalogue in the Mii Maker | Search text, page and Mii ID. Your own Miis are not sent. | Do not open the catalogue | Only on your action |
| GitHub (`raw.githubusercontent.com`) and Wikimedia (`upload.wikimedia.org`) | When you press Install for the Mii engine, and after importing the Mii face file | Requests for fixed files, checked against fingerprints shipped in the plugin | Do not press Install | Only on your action |
| The address given by your music app for the cover art (any website), and YouTube or Spotify image servers | When the music player shows the current track | A request for the cover image | No setting | On |
| Discord's image server (`cdn.discordapp.com`) | When the Steamcord panel is shown, only if the Steamcord plugin is installed | Requests for avatars and images | Uninstall Steamcord | Only with Steamcord |

Connections to the local machine only (Steam's debugging connection used by Decky Loader, Decky Loader itself, and a
temporary local server for the HOME menu preview) never leave the device.

## SpotPass

SpotPass is off by default. Turning it on means both sending your card and receiving other players' cards.

When it is on, SteamU sends:

- your card: your Mii, with its name, its creator's name, its console identifiers and its MAC address removed on the
  console before sending; a nickname you choose (not the Mii's name); a short phrase; a region; the IDs of the outfit
  items and pose you picked;
- a public key created on your console the first time. The private part stays in the plugin's settings folder, in a
  file readable only by your user account. Each card, report and deletion is signed with it;
- to receive cards: your public key and your interface language (English, French or Spanish);
- to report a card: the reported card's key and a reason from a fixed list;
- to delete your card: your public key, signed.

Turning SpotPass off sends a request to delete your card. When the server confirms, the local key is deleted too,
and a new one is created if you turn SpotPass on again.

SteamU never sends your Steam account, friends or games through SpotPass. This page describes only what the client
sends. What the server stores is decided by the server, whose code is not in this repository.

## What Steam and other plugins do

SteamU runs inside Steam's interface. Steam itself, Decky Loader and other plugins make their own connections, which
SteamU does not control and this page does not cover. For example, when Decky Loader installs a plugin from an
address, including a SteamU update, its installer also notifies the Decky plugin store with the plugin's name and
version (this is Decky Loader's behaviour, not SteamU's). For example, game artwork shown in SteamU screens is loaded
from Steam's image servers as Steam does, and links or QR codes shown by SteamU open only if you follow them.

## Diagnostic report

- The report is a zip written to your Downloads folder, when you ask for it (Settings → SteamU) or each time SteamU
  enters safe mode. It is never uploaded.
- It contains versions (SteamU, Decky, Steam, system, device model), recent logs, the safety net history, errors seen
  in SteamU's windows, the list of installed Decky plugins, and system state useful to understand a crash (memory,
  processes, input devices, Wi-Fi and battery state).
- Before writing, SteamU removes user names, home folder paths, machine name, Steam account names and IDs, serial
  numbers, IP and MAC addresses, e-mail addresses, Wi-Fi network names and known token formats. This redaction is
  best-effort: open the zip and read it before you share it.
- "Report a problem" writes the same report and shows a QR code that opens a pre-filled GitHub issue with a redacted
  summary. Nothing is sent until you submit the issue yourself from your phone.

## Data kept on your device

- Settings and your Miis: in Steam's local storage for its interface (keys starting with `pcv-`) and in Decky
  Loader's settings folder for SteamU.
- The last accepted key policy (public, signed, no personal data): in Decky Loader's settings folder for SteamU.
- Imported files, caches (lyrics, images, catalogues, game details) and logs: in Decky Loader's data and log folders
  for SteamU.
- Uninstalling SteamU removes the startup video it installed and restores Steam's previous choice. It keeps your
  settings, imported files, logs, and the artwork placed on non-Steam games, so that a reinstall finds them again.
  Settings → SteamU → reset options can clear SteamU's settings or move your imported files aside.

Questions or corrections: open an issue, or see [`SECURITY.md`](SECURITY.md) for anything sensitive.
