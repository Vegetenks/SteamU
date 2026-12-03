# Security policy

## Supported versions

SteamU is maintained by a single person. Security fixes go into the next release; older releases are not patched.

| Version | Security fixes |
|---|---|
| Latest stable release (0.3.x) | Yes |
| Latest pre-release of each update channel (rc, beta, alpha) | Yes, in the next pre-release |
| 0.2.x and older | No. Please update. |

Releases are published only on [GitHub Releases](https://github.com/Vegetenks/SteamU/releases), each with a
signature file. See [`TRUST.md`](TRUST.md) to verify an archive.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Report it privately through GitHub: open the
[Security tab](https://github.com/Vegetenks/SteamU/security) of this repository and choose **Report a
vulnerability**. Only the maintainer can read the report.

Useful information to include:

- the SteamU version (Settings → SteamU), Decky Loader version, Steam client version and branch, and device;
- what an attacker would need (local access, a crafted file you import, a network position, another plugin);
- the steps to reproduce, with synthetic data;
- what you expected and what happened.

Please do not include real personal data, account tokens or a full diagnostic report in the first message.

## If a signing key is compromised

SteamU's update and content keys can be revoked by a key policy signed with encrypted root keys kept apart (see
[`TRUST.md`](TRUST.md), "Key policy and revocation"). If you believe a SteamU signing key or release has been
compromised, report it privately as above and do not install the suspicious release. When the maintainer confirms an
incident:

1. Publishing stops and the affected key is revoked by a new key policy, published on the project's mirrors.
2. A clean release follows, signed with a key the new policy allows.
3. Affected versions, the steps to follow and the limits are published in the release notes and on this repository.
4. SteamU versions without the key policy, or any case where automatic recovery is not possible, are handled by a
   manual reinstall. The archive fingerprints are then also published outside this repository, so that you can check
   them independently.

This process reduces the impact of a stolen key. It does not make SteamU immune to every compromise.

## Testing rules

- Test on your own devices and your own installations only.
- Do not test against SteamU's online services (SpotPass, announcements, shop sources), other players' cards, or
  third-party services that SteamU connects to. Reproduce server-side issues with your own local setup instead.
- Do not access or keep other people's data.

## What happens next

- Handling is best effort, by a single maintainer. There is no guaranteed response time.
- The maintainer confirms receipt when the report has been read, then tells you whether the issue is confirmed.
- A confirmed issue is fixed in a release. Details are published after the fix is available, at a date agreed with
  you when possible.
- You are credited in the release notes if you wish.

## Scope

In scope: the SteamU plugin code in this repository, its update signing and key policy, and the data it sends (see
[`PRIVACY.md`](PRIVACY.md)).

Out of scope, please report to their own projects: Decky Loader, Steam, other Decky plugins, and the third-party
services listed in [`PRIVACY.md`](PRIVACY.md).
