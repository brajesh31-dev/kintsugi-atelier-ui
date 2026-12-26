# Architecture

Audited baseline 5dc0c92 contains six independent chapter directories, 60 tracked paths, seven original local WebP and one root source manifest. The gallery is a static browser UI, no backend/runtime dependency. Preserve existing visuals and original source separately from code-only artifacts.

| Path | Responsibility |
|---|---|
| [index.html](../index.html) | Workshop gallery, selected preview and search |
| [gallery.js](../gallery.js) | Six chapter records, card/preview/filter/focus/resize |
| [gallery.css](../gallery.css) | Printed chapter and workshop layout |
| [package.json](../package.json) | Actual umbrella source membership |
| [tools/verify-all.cjs](../tools/verify-all.cjs) | Exact seven browser-test runner |
| [tools/verify-pack.sh](../tools/verify-pack.sh) | Existing artwork-bearing source archive checks |
| [Pages workflow](../.github/workflows/gallery.yml) | Browser/pack verification and gallery deploy |

The gallery builds literal DOM card text/relative image paths from six records. A single selected same-origin iframe opens current standalone chapter. Selection updates title, description, direct link, aria-pressed state, scrolls and focuses preview title; instant scroll under reduced motion. Search trims/lowercases metadata query, hides unmatched cards and shows actual count. Changing filter does not mutate a chapter model. ResizeObserver is disconnected/replaced when iframe loads and measures new main/body; image load and window resize also fit. Direct standalone link loads same source.

```mermaid
flowchart LR
 U[Native input/button] --> L[Closure-local chapter state]
 L --> R[Render]
 R --> D[DOM attributes, text and native values]
 R --> V[Digital vector, grid or color preview]
 L --> X[Explicit local export]
 X --> F[CSS SVG or JSON output]
```

Each chapter enhances native standalone markup with specific scoped DOM IDs and private closure data. Existing scripts attach native event listeners and render; **no CustomEvent or dispatchEvent exists in the six chapter JS**. No generic event API, exported custom-element class or global state accessor. Consumer observes actual native input state/readouts and documented explicit file content, not imaginary custom events. Independent documents mitigate ID collisions; iframe isn't a general security sandbox.

Digital outputs are computed own CSS, explicit/serialized local vector geometry or ledger JSON. Illustration files live separately in chapter/gallery markup, not embedded in those outputs. Browser workflow runs seven existing tests and clean source archive installs, stages actual root manifest art/source and deploys main. Code-only release needs separate provenance and artifact validation; no art/media or actual npm submission. See [integration](integration.md), [testing](testing.md), [release planning](release-planning.md).
