# Kintsugi Atelier UI

**An independent sunlit craft-workshop manga collection by Brajesh Kumar.** Six existing functional browser-native digital studies make tangible workbench objects the interface: ceramic-inspired color tiles, drawn seam proof, folded-paper grid, crossing draft, repeating block print and local material checklist. Original character artwork supports actual local model results rather than a decorative dashboard.

[Interactive workshop](https://brajesh31-dev.github.io/kintsugi-atelier-ui/) · [Design principles](DESIGN.md) · [Developer documentation](docs/README.md)

![Original craft atelier cover](art/atelier-cover.webp)

## Contents

- [Current source](#current-source)
- [Six chapters](#six-chapters)
- [Digital craft design](#digital-craft-design)
- [Get started](#get-started)
- [Local source packages](#local-source-packages)
- [Integration and accessibility](#integration-and-accessibility)
- [Verification and exports](#verification-and-exports)
- [Privacy and security](#privacy-and-security)
- [Maintenance and rights](#maintenance-and-rights)

## Current source

| Audited baseline 5dc0c92 | Count |
|---|---:|
| Existing independent chapter directories | 6 |
| Root umbrella source manifest | 1 |
| Local original WebP files including cover | 7 |
| Baseline tracked paths | 60 |
| New controls in current maintenance | 0 |
| Public npm availability asserted | 0 |

All six original titles, runtime, artwork and visual gallery remain intact. Current source coverage is not a fresh live deployment or release claim. Existing local source-review archives contain chapter artwork. Separate original-code-only artifacts are reviewed independently, with six potential code candidates and no artwork/media/gallery. No public npm submission.

## Six chapters

| Chapter | Actual digital behavior | Standalone | Usage |
|---|---|---|---|
| Glaze Library | Two digital RGB colors, interpolation ratio, swap/reset and actual CSS palette | [Demo](glaze-mixer/index.html) | [Guide](glaze-mixer/README.md) |
| Golden Lines | Five pre-drawn decorative seam paths and tint; export active paths only | [Demo](golden-seams/index.html) | [Guide](golden-seams/README.md) |
| Fold Sketch | 5×5 original marks, reflected set with vertical/horizontal/both/none, undo/clear | [Demo](fold-sketch/index.html) | [Guide](fold-sketch/README.md) |
| Thread Draft | 6×6 digital crossing top order, two colors, checker/twill and undo | [Demo](weave-draft/index.html) | [Guide](weave-draft/README.md) |
| Block Print | Repeat three geometric motifs, ink, rotation and optional alternating +180° | [Demo](print-repeat/index.html) | [Guide](print-repeat/README.md) |
| Atelier Ledger | Fictional material counts with 1–99 required, ready0..required, remove/undo and JSON totals | [Demo](material-list/index.html) | [Guide](material-list/README.md) |

## Digital craft design

![Original glaze designer](glaze-mixer/assets/glaze-designer.webp)

Warm paper, moss green, terracotta and subdued gold printing frame a sunny fictional craft atelier. The paper, tile, dish, thread and checklist themselves carry real state. Glaze Library interpolates digital RGB channels, not physical pigments. Golden Lines selects pre-drawn decorative vector seams; it is not repair advice. Fold Sketch reflects marked grid positions. Thread Draft orders digital layered crossings. Block Print transforms original vector motifs into a repeat sheet. Atelier Ledger counts local fictional units and actual ready/required totals.

![Original block-print workshop scene](print-repeat/assets/block-printer.webp)

These are decorative, geometric and editorial interface models—not physical craft instructions, chemical/material formulations, restoration/safety guidance, loom/printing equipment operation, purchasing or financial advice. Numerical values and decorative output are digital only. Character speech, text counts, input bounds and actual vectors reinforce functional state without relying solely on motion or color. See [DESIGN](DESIGN.md), [motion](docs/motion.md), [privacy](docs/privacy.md).

## Get started

Review in an authorized local checkout, without external frontend dependencies.

```sh
git clone https://github.com/brajesh31-dev/kintsugi-atelier-ui.git
cd kintsugi-atelier-ui
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ for illustrated chapter search and one selected real preview iframe, or http://127.0.0.1:8000/glaze-mixer/index.html for direct standalone. Stop server after reviewing. Existing chapter folders have own HTML/CSS/JS, dedicated local illustration, README/license and manifest. No shared custom-element runtime required.

```text
kintsugi-atelier-ui/
  index.html, gallery.css, gallery.js
  art/                         original cover
  glaze-mixer/
    index.html, glaze-mixer.js, glaze-mixer.css
    assets/                    local original WebP
    README.md, LICENSE, package.json
  <five other standalone chapters>
  tools/                       seven browser test scripts and archive checks
  docs/                        developer and maintenance guidance
```

## Local source packages

Existing source archive manifests include artwork and full standalone demo HTML. Local pack commands inspect authorized source, not a code-only release or public registry availability claim.

| Chapter | Local pack command |
|---|---|
| Glaze Library | `npm pack ./glaze-mixer --offline --ignore-scripts` |
| Golden Lines | `npm pack ./golden-seams --offline --ignore-scripts` |
| Fold Sketch | `npm pack ./fold-sketch --offline --ignore-scripts` |
| Thread Draft | `npm pack ./weave-draft --offline --ignore-scripts` |
| Block Print | `npm pack ./print-repeat --offline --ignore-scripts` |
| Atelier Ledger | `npm pack ./material-list --offline --ignore-scripts` |
| Umbrella source | `npm pack . --offline --ignore-scripts` |

Inspect archive contents, then install a local archive into an authorized disposable consumer with `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. Actual npm staging/submission deferred. Separately reviewed code-only artifacts require compatible native markup and exclude existing gallery illustrations/media and full illustrated HTML. See [release planning](docs/release-planning.md).

## Integration and accessibility

The exact existing chapter scripts enhance component-specific DOM via native handlers, closure-local state and render functions. They **do not dispatch custom chapter events** or expose a general custom-element API. Observe actual native inputs, DOM state/readout, validated outputs or explicit local exports; do not invent events/properties. Closure state is not a global API. Use exact documented markup, unique IDs and isolated documents for independent chapter instances. [Integration](docs/integration.md) lists actual observation surfaces and output contracts.

Native labeled controls, pressed state, keyboard/touch, bounded quantities, visible focus, status and reset/undo should remain available. Fold Sketch distinguishes original pressed cells from derived filled reflections. Weave Draft includes actual top-layer names in accessible labels. Golden Lines solid active vectors and dashed inactive guides reflect selected state; export removes inactive guides. Material Ledger reports actual count and native progress. [Accessibility](docs/accessibility.md) and [motion](docs/motion.md).

## Verification and exports

The existing [verify-all runner](tools/verify-all.cjs) checks exactly seven browser scripts (six chapters and gallery). [Archive checker](tools/verify-pack.sh) verifies root and six artwork-bearing source-review archive installs offline. [Pages workflow](.github/workflows/gallery.yml) installs pinned Playwright 1.56.0, runs browser and clean install gates then stages source and deploys main on success. Actual current run must be verified before claiming hosted pass/live.

| Existing output | Actual content |
|---|---|
| atelier-glaze.css | Current A/B and interpolated hex colors as CSS custom properties |
| atelier-golden-lines.svg | Clone of current drawn dish with inactive dashed seam paths removed |
| atelier-fold-sketch.svg | Own vector background and reflected cell rectangles in exact deduplicated positions |
| atelier-thread-draft.svg | Own vector layers per cell with matching top crossing order and current digital colors |
| atelier-block-print.svg | Serialized actual repeat proof with explicit transforms and ink |
| atelier-materials.json | All current local items (id,name,required,ready) plus exact totals |

These supplied decorative CSS/SVG/JSON downloads are not scene WebP artwork, physical recipes or material advice. No external art/media or music/audio output. Existing tests inspect actual output data and SVG geometry. [Testing](docs/testing.md) records source checks and limitations; no new test result implied from a source assertion.

## Privacy and security

Only local digital state. Materials list is fictional/session-only and loses records on reload; deliberate JSON export includes current records. Never enter private material/customer details or real purchase information. Vector and CSS built from actual controlled inputs, not arbitrary uploaded artwork or guaranteed sanitizer for arbitrary CSS/SVG. Inspect exported files before sharing. Do not apply model output to chemical/glaze recipes, real repair, structural/material safety, physical instruments or machinery. See [privacy](docs/privacy.md), [SECURITY](SECURITY.md).

## Maintenance and rights

The existing original code [MIT license](LICENSE) retains authorship. Generated original scene artwork stays in existing gallery source. No copied franchise art, new illustration or audio. Six plausible original-code-only candidates reviewed independently, with no art/media or gallery content included; no npm actual submission.

- [CONTRIBUTING](CONTRIBUTING.md), [SUPPORT](SUPPORT.md), [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md) — genuine scope, reproducible reports and respectful review.
- [CHANGELOG](CHANGELOG.md), [governance](docs/governance.md) — factual source/verification state.
- [Release planning](docs/release-planning.md) — separate local source vs original-code artifact boundaries.

## Installable original-code previews

The [distribution guide](docs/DISTRIBUTION.md) covers the six individual atelier-prefixed packages, umbrella entry points, native DOM observation types, exact archive verification and public npm staging deferral. The original illustrated gallery remains separate; no invented event API or physical material guidance is included. Availability is asserted only after publication verification.

### Verified v0.1.0 original-code distribution

All six original atelier-prefixed control packages and umbrella are verified public through GitHub Packages. [Seven named prereleases](https://github.com/brajesh31-dev/kintsugi-atelier-ui/releases) have all 21 exact attachments verified. [Publication run](https://github.com/brajesh31-dev/kintsugi-atelier-ui/actions/runs/51981332634) · [Durable archive inventory](docs/STAGING-INVENTORY.md) · [Distribution guide](docs/DISTRIBUTION.md). Fourteen public npm archives remain stage-ready only, none submitted. Type-only observations document the actual native DOM, not invented events. Original source/art unchanged; CDN bytes unverified.
