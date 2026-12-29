# Pitwall Guru public site

The Astro site at https://pitwall.guru, with the privacy and support pages the
store listings link to. The app is in dhuelin/f1-prediction-platform.

Follows the shared policies in
[dhuelin/app-ci POLICIES.md](https://github.com/dhuelin/app-ci/blob/main/POLICIES.md),
with one difference: there is only `main`. Work on `feature/` or `bugfix/`
branches and open draft pull requests into `main`.

- **A merge publishes nothing.** The Deploy workflow, started by hand, updates
  pitwall.huelin.dev; the next production deploy of the app's repository copies
  it to pitwall.guru. Start it only with the owner's go.
- Privacy text for a new feature is published before the release that turns the
  feature on.
- https://preview.pitwall.guru shows the pull request that was pushed last.
- Always "Pitwall Guru" in full. No "F1", "Formula 1" or "Grand Prix" in the
  name, logo or keywords; no team names, team logos or driver photos. Keep the
  "unofficial" disclaimer.
- Texts are in `src/content.ts`, links and switches in `src/config.ts`.
- This repository is public: no security details in issues, pull requests or
  commits.
- Before opening a pull request: `npm run lint` and `npm run build`.
