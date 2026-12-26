# Weave Draft / Crossing Grid

[Standalone component](index.html) · [Runtime](weave-draft.js) · [Stylesheet](weave-draft.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#weave`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="weave-draft.css">
<!-- Include the complete existing host with id="weave" from index.html. -->
<script src="weave-draft.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #warp, #weft | Native color input hex values. |
| #grid buttons | 36 native crossing toggles; data-top warp or weft, aria-pressed true when warp above. |
| #count | Actual warp count and complement weft count out of36. |
| #checker, #twill, #undo, #export | Native click actions; no custom event. |

## Control behavior

### Binary crossing model

6×6 digital woven schematic, each cell bool state (true warp on top, false weft). Initial checkerboard from (row+column)%2===0 yields18 warp above and18 weft. Individual cell click records previous full state in history then toggles one bool, updates count. Twill-inspired preset uses (row+column)%3!==0, yields24 warp and12 weft; it is a geometric grid preset, not validated loom threading/liftplan or textile structural design. Checker preset restores alternating grid via same preset logic and records previous snapshot. Undo pops last snapshot for toggles/presets, not palette edits. Repeating a preset records prior even if it produces same grid; no redo, clear-all, custom row/column count or separate physical warp/weft threading instructions. Changing warp/weft colors preserves binary model and doesn't add history; Undo after recolor restores topology only, current colors stay.

### Native DOM and UI state

Keep empty #grid, #warp/#weft native color inputs default#547459/#b66c51, #count,#speech,#status,#checker/#twill/#undo/#export. Script initializes 36 native buttons based on state length, appends once. Render sets grid CSS --warp/--weft, button data-top warp/weft and aria-pressed true for warp, accessible name Crossing row N column M: warp/weft on top using one-based indices. Each cell native click saves snapshot and rerenders. Color input native input and preset/Undo buttons click. Undo disabled if history empty. #count text actual boolean totals. An adapter reads current data-top arrays in DOM row order, color fields, count and existing native controls only; no custom dispatch, state-return event, export method or model setter. Modifying dataset or CSS doesn't modify internal states. Preserve button semantics and generated container.

### Existing vector export

Export builds self-contained SVG viewBox0 0 300 300 with background, 36 cell groups data-top and two vector rectangles per cell. Each cell spans50 units; vertical band at x+11 width28 height50 in warp color, horizontal band y+11 height28 width50 in weft color. Group drawing order sets top thread (warp: horizontal first then vertical; weft: vertical first then horizontal). Thus in-browser cell state matches geometric overlap layering in file, not rendered picture or screenshot. Blob image/svg+xml, temporary anchor suggested atelier-thread-draft.svg, revoke after one second. Includes current two colors and binary drawing, not weave simulation or yarn weight/tension specifications. Existing gallery illustration outside output not embedded. No export performed in this documentation pass; status indicates browser request only. Public code-only package separately needs review of resulting original vector data and raster exclusion; no publication asserted.

### Keyboard, visual and practical troubleshooting

Each button label changes on render to report correct top thread; aria-pressed true means warp, false means weft, not empty/disabled. Native Tab/Space/Enter toggle; count text gives actual distribution even with same colors. Color pickers platform keyboard behavior plus labelled values provide visual change; reduced-motion style retains topology. If warp and weft colors equal and crossing appears identical, state still distinct by aria-label/data-top/count. If one cell toggle changes count by1 in expected direction, correct. If Undo doesn't revert color selection, only topology history recorded; manually change colors back. Twill pattern 24/12 not a balanced 18/18 checker by design. If export appears reversed top bands, examine group draw order; color alone can be ambiguous. For physical textiles this is not a loom plan, fabrication instruction, material strength or textile safety review. All state resets on reload; no files saved unless user explicitly triggers existing download.

## Verification

The existing [component-specific browser test](../tools/test-weave.cjs) contains assertions for:

- Initial18 warp, one toggle17, Undo18, Twill24.
- Existing export confirms24 warp/12 weft and geometry/color data; artwork decode/viewport/error checks.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, physical crafting, material or repair-safety validation, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/atelier-weave-draft`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [loom-artist.webp](assets/loom-artist.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
