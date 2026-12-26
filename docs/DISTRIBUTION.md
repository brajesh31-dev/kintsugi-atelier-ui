# Original code-only distribution and verification

## Original illustrated digital craft source and separate archives

Kintsugi Atelier preserves six independent digital craft controls and seven original WebP illustrations. All six original runtime/style paths and individually authored DOM state observation types qualify for code-only preview archives under the original software's MIT notice. Separate gallery art, illustrated HTML, source preview screenshots, external media and fonts are not bundled. The original illustration and code remain unchanged.

The controls are digital design exercises, not instructions for mixing physical glazing chemicals, restoring real objects, applying adhesive, operating looms or establishing material safety. Glaze Library uses RGB color interpolation and exports CSS. Golden Lines selects predefined decorative seam geometry; Fold Sketch reflects digital cells; Thread Draft chooses crossing order in a small model grid; Block Print repeats three original vector motifs; Atelier Ledger edits bounded quantities and exports local JSON. Four controls serialize original internal vector geometry, not external artwork. Review local exported state before sharing.

## Exact preview scope

| Destination | Scope | Archives |
|---|---|---:|
| GitHub Packages | @brajesh31-dev | 7 |
| Named preview releases | This repository | 7 |
| Personal npm stage-ready | @brajesh31 | 7 |
| Organization npm stage-ready | @brajesh31-dev | 7 |

Version 0.1.0 is verified public on GitHub Packages only. Existing component package names intentionally use the `atelier-` prefix; the umbrella is `kintsugi-atelier-ui`. Confirm each exact scoped package version is actually available before installing. GitHub Packages and public npm are separate registries; public npm submission remains deferred.

| Component and guide | Umbrella subpath | Individual GitHub Packages install |
|---|---|---|
| [Glaze Library](../glaze-mixer/README.md) | `./glaze-mixer` | `npm install @brajesh31-dev/atelier-glaze-mixer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Golden Lines](../golden-seams/README.md) | `./golden-seams` | `npm install @brajesh31-dev/atelier-golden-seams@0.1.0 --registry=https://npm.pkg.github.com` |
| [Fold Sketch](../fold-sketch/README.md) | `./fold-sketch` | `npm install @brajesh31-dev/atelier-fold-sketch@0.1.0 --registry=https://npm.pkg.github.com` |
| [Thread Draft](../weave-draft/README.md) | `./weave-draft` | `npm install @brajesh31-dev/atelier-weave-draft@0.1.0 --registry=https://npm.pkg.github.com` |
| [Block Print](../print-repeat/README.md) | `./print-repeat` | `npm install @brajesh31-dev/atelier-print-repeat@0.1.0 --registry=https://npm.pkg.github.com` |
| [Atelier Ledger](../material-list/README.md) | `./material-list` | `npm install @brajesh31-dev/atelier-material-list@0.1.0 --registry=https://npm.pkg.github.com` |


When the exact version is confirmed public, use `npm install @brajesh31-dev/kintsugi-atelier-ui@0.1.0 --registry=https://npm.pkg.github.com`. For the [Glaze Library guide](../glaze-mixer/README.md), after preparing the documented native markup:

```js
import "@brajesh31-dev/kintsugi-atelier-ui/glaze-mixer";
import "@brajesh31-dev/kintsugi-atelier-ui/glaze-mixer/style.css";
```

The individual package has its own root and stylesheet export. Use a compatible bundler for CSS imports or load the documented stylesheet separately. Each script is a side-effect native DOM enhancer with fixed element IDs, not a custom element, reusable mount function or framework component. It should be loaded once after the exact required markup exists. The type declarations are consumer observation and JSON-export shapes only: **no CustomEvent, public runtime methods, event-detail API, or runtime export is invented.** Native input/click/change/submit and rendered DOM are the integration boundary. Consumer code supplies compatible markup and may observe the documented DOM state. Original gallery visuals are separate.

## Reproducible exact archive evidence

Use Node 24.24.0 and npm 11.21.3. Choose fresh output directory outside source and replace EXACT_SHA with exact reviewed main.

```sh
node tools/prepare-code-only.mjs . /tmp/kintsugi-personal brajesh31 npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/kintsugi-org brajesh31-dev npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/kintsugi-github brajesh31-dev github EXACT_SHA
```

The reviewed roster binds all six source runtime/style/observation-type bytes by SHA-256, verifies original package names, licenses and no dependencies, rejects external media references and unlisted files, packs offline with scripts disabled, compares exact tar entries and content bytes, and installs seven packages offline in a clean consumer. Standard SVG namespace and four exact local export filenames are not external asset paths. The original source-review packages contain gallery HTML/art and are distinct from these new artifacts.

Hosted tests exercise six native DOM contracts across 22 native actions, 28 state snapshots and 196 concrete assertions (attributes, native input values, text, counts and status), with zero fabricated custom-event emissions. Source and installed modes verify loaded JS/CSS byte provenance and use original markup/artwork solely as local test fixtures. The original browser regression suite checks actual local CSS, SVG and JSON export behavior as well as gallery interactions. No audio generation or playback occurs.

## GitHub-only release and Pages

Exact-main gallery/Pages, documentation/type and staging archive checks must succeed before the manual GitHub-only publication. Confirm actual CodeQL default analysis and open alerts. Six named individual tags plus limited umbrella v0.1.0 are planned; each release attaches exact tarball, evidence JSON and checksum. Verify public package names, release tag/target and all asset hashes/sizes. Reconcile partial publication before retrying.

Pages retains original source gallery and adds canonical and social metadata, sitemap, robots and noindex 404 in output only. There are seven canonical routes. No visual or runtime changes are introduced.

## Public npm deferral

The owner requested that actual public npm submissions wait because of staging reservation capacity. Archive preparation does not submit or publish to either npm scope. When requested later, rebuild exact reviewed commit, check every durable archive hash, submit only through official staged publishing within available capacity and let the owner personally handle required approval and 2FA.

## Privacy, security and rights

The material list holds local user-entered labels/counts, and decorative proof exports contain local selected geometry/text. Do not enter sensitive or real procurement information into examples; inspect exports before sharing. The color and craft controls do not determine physical material properties or safety. [Security](../SECURITY.md) · [Privacy](privacy.md) · [Integration](integration.md) · [Testing](testing.md) · [Governance](governance.md). Only the code and derived observation declarations are included under the original MIT software license. Exact integrity does not establish unrelated rights or physical material suitability.

## Verified publication

Exact source commit `8e3f225c01ce92574f3e2d76a26ffc7f295f3839` passed all four hosted quality checks. Seven public GitHub Packages linked to this repository and seven named prereleases were verified. Every one of the 21 release attachment hashes and sizes matched local evidence, and the [publication run](https://github.com/brajesh31-dev/kintsugi-atelier-ui/actions/runs/51981332634) passed all eight jobs. The [durable archive inventory](STAGING-INVENTORY.md) stores the 21 exact archives, including fourteen unsubmitted public npm scope archives. Seven live sitemap and canonical routes verified; direct CDN bytes remain unverified because of network policy.
