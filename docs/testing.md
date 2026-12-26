# Verification and evidence

Audited source baseline 5dc0c92 contains six existing source chapters and seven original local WebP; 60 tracked paths. Existing test assertions describe source coverage, not new hosted/browser pass. No runtime/art changes in this maintenance, no audio generated/played or physical craft instructions.

## Actual entry points

```sh
node --check gallery.js
PLAYWRIGHT_MODULE=playwright node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The aggregate runner enumerates exactly seven test-[a-z]+ scripts, executes each with current environment and stops on failure. The existing [Pages workflow](../.github/workflows/gallery.yml) installs pinned Playwright 1.56.0 and Chromium in runner temp, uses PLAYWRIGHT_MODULE, performs browser/source archive gates then stages root manifest paths and deploys main after success. If browser unavailable, report exact limitation rather than claim pass.

Existing pack script checks root+six source-review archives, installs each offline with lifecycle scripts disabled in temporary directories, validates package metadata, expected HTML/JS/CSS/README/LICENSE/WebP or umbrella standalone paths. This is source gallery packaging with art, not original-code-only artifact eligibility.

## Source-specific existing regression targets

| Actual test | Assertions in supplied source |
|---|---|
| [test-glaze.cjs](../tools/test-glaze.cjs) | Actual rounded hex blend, swap percentage complement preserving blend, CSS custom mix var, reset |
| [test-seams.cjs](../tools/test-seams.cjs) | Selected two→three, tint, SVG active count and no data-active=false, reset |
| [test-fold.cjs](../tools/test-fold.cjs) | Original/reflected count and exact deduplicated indices [1,3,21,23], four output cells plus background, clear |
| [test-weave.cjs](../tools/test-weave.cjs) | Checker18, toggle17, undo18, twill24, exact 24 warp/12 weft groups and actual layer order |
| [test-print.cjs](../tools/test-print.cjs) | 9→16 paths, 8 alternating 225° transforms, serialized count/rotation, reset |
| [test-materials.cjs](../tools/test-materials.cjs) | 6/9 initial, add/count8/14→9/14, removal/restore and exact exported items/totals |
| [test-gallery.cjs](../tools/test-gallery.cjs) | Six real cards, search/filter, selected Thread Draft preview and direct link |

Existing browser suite tests desktop and narrow viewports, actual keyboard/pointer/model status, image dimensions/decoding, export bytes/geometry and page errors/overflow. Actual current-run metrics require execution; static checks alone not browser validation. Manual accessible focus, text labels, normal/reduced motion and screen-reader review remain separate. Use fictional values and no physical recipes or material claims. SVG tests compare geometry, not actual physical structure or manufacturing output.

## Hosted and artifact evidence

Only deploy main after existing browser/pack workflow gates. Verify exact hosted run and actual public URLs/current model behavior before claiming live. Code-only artifacts separately need eligible code, explicit path/hash inspection, appropriate markup consumer verification and authorized release evidence; no art/media or npm submission. Record exact revision, run/command, scope, failure/skipped cases. No music/audio generated or played. See [governance](governance.md) and [release planning](release-planning.md).

## Verified exact-source evidence

For commit `8e3f225c01ce92574f3e2d76a26ffc7f295f3839`, [source and gallery browser checks/Pages](https://github.com/brajesh31-dev/kintsugi-atelier-ui/actions/runs/51980465900), [docs and strict types](https://github.com/brajesh31-dev/kintsugi-atelier-ui/actions/runs/51980465965), [offline archives and installed-browser tests](https://github.com/brajesh31-dev/kintsugi-atelier-ui/actions/runs/51980466013), and [default CodeQL](https://github.com/brajesh31-dev/kintsugi-atelier-ui/actions/runs/51980465238) passed. Six native DOM observation contracts exercise 22 actions, 28 state snapshots, 196 exact assertions in source and both package layouts; no invented custom events. Existing local CSS/SVG/JSON export regressions are preserved. All 21 archive installations and 108 exact installed original file checks passed. Seven canonical sitemap routes verified. Zero open code-scanning, secret and dependency alerts observed at verification. No generated audio or physical material safety claims. These checks are dated evidence, not a blanket security or physical suitability warranty.
