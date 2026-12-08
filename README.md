# Aaditya Mandal · Editorial portfolio

The final hybrid is prepared on `feat/final-hybrid-portfolio`. The original editorial and card-stack candidates remain on their own branches.

## Local preview

Use Ruby 3.3 and Bundler 2.5.22 in this worktree.

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 4206
```

Open [the hybrid preview](http://127.0.0.1:4206/).

## Maintaining the portfolio

Jekyll renders all eight project rows, featured evidence and case study links from `_data/projects.yml`. The homepage uses responsive WebP renditions of the original images in `assets/img/previews/`. Each thumbnail links to its original file. Project pages retain the full-resolution visuals and the Credit Risk dashboard zoom.

Shared theme tokens follow the system color scheme unless a visitor selects a theme. The pre-style bootstrap applies a saved preference, and the local script updates the toggle and browser toolbar. Links, verified metric values, images and the résumé remain available without JavaScript.

After editing TypeScript, run `npm ci` and `npm run build:ui`, then commit the updated browser bundle.

## Production release after approval

The existing GitHub Pages deployment source is `main` at the repository root. From the original checkout on a clean `main`:

```sh
git fetch origin
git switch main
git merge --ff-only origin/main
git merge --ff-only feat/final-hybrid-portfolio
git push origin main
```

If the feature branch cannot fast-forward, integrate the updated `main` in the hybrid worktree and repeat the production checks before publishing. Wait for the Pages workflow, then check the homepage and all eight projects in both themes, the résumé, About and contact. Verify the separate NCAA visualization at its current URL.

## Credits

The editorial portfolio adapts Dean Attali’s [Beautiful Jekyll](https://github.com/daattali/beautiful-jekyll). It uses Mona Sans under the SIL Open Font License. The compact proof overview and persistent access draw on the separate Pocket Portfolio experiment credited to Kedhareswer Naidu. [Third-party notices](THIRD-PARTY-NOTICES.md)
