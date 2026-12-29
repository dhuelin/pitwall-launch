# Pitwall Guru public site

The Astro site at https://pitwall.guru, with the privacy and support pages the
store listings link to. The app is in dhuelin/f1-prediction-platform.

Follows the shared policies in
[dhuelin/app-ci POLICIES.md](https://github.com/dhuelin/app-ci/blob/main/POLICIES.md),
with one difference: there is only `main`. Work on `feature/` or `bugfix/`
branches, open draft pull requests into `main`, and merge only with the
owner's go.

- **A merge publishes nothing.** The Deploy workflow, started by hand, updates
  pitwall.huelin.dev; the next production deploy of the app's repository copies
  it to pitwall.guru. Start it only with the owner's go.
- Privacy text for a new feature is published before the release that turns the
  feature on.
- https://preview.pitwall.guru shows the pull request that was pushed last.
- Always "Pitwall Guru" in full. No "F1", "Formula 1" or "Grand Prix" in the
  name, logo or keywords; no team names, team logos or driver photos. Keep the
  "unofficial" disclaimer.
- Landing page texts are in `src/content.ts`, links and switches in
  `src/config.ts`. Privacy and support texts are in `src/pages/`; keep
  `privacy.astro` in step with `mobile/docs/privacy-policy.md` in
  dhuelin/f1-prediction-platform.
- The Deploy workflow writes the `gh-pages` branch; never edit it.
- This repository is public: no security details in issues, pull requests or
  commits.
- Before opening a pull request: `npm run lint` and `npm run build`.
