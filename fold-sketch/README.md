# Fold Sketch / Mirror Tile

[Standalone component](index.html) · [Runtime](fold-sketch.js) · [Stylesheet](fold-sketch.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#fold`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="fold-sketch.css">
<!-- Include the complete existing host with id="fold" from index.html. -->
<script src="fold-sketch.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #axis | Native select vertical, horizontal, both, none. |
| #ink | Native color value. |
| #grid buttons | 25 generated native cells, data-original and data-filled strings, aria-pressed original. |
| #count | Number of unique filled cell positions out of25. |
| #undo/#clear/#export | Native click actions, no custom event. |

## Control behavior

### Discrete reflection model

A 5×5 tile of 25 cells indexed in row-major order0–24. Each click toggles a deliberate source mark index in ordered marks array. Reflected filled Set includes all originals plus transforms chosen by axis: vertical maps column c→4−c preserving row; horizontal maps row r→4−r preserving column; both includes originals, both one-axis reflections and combined transform; none originals only. Set removes coincident reflected positions. Mark row1 column2 under vertical produces top-row columns2/4 (indexes1,3); both yields those plus bottom-row columns2/4 (21,23). Center row3 column3 reflects to itself in every mode; a mark along mirror axis can produce fewer than four results. Active fill count is unique spatial positions, not number of source marks or total stamping operations. Clicking a generated mirrored cell adds a new original rather than deleting its originating source mark; filled pattern may remain unchanged until source marks adjusted.

Undo pops latest still-existing original mark (not historical full action stack). If a prior mark toggled off, Undo does not restore it; it just removes last remaining original. Clear empties all marks, no history/redo. Changing axis or ink preserves marks. No reset command or arbitrary grid size, no actual folding/cutting order, material pattern dimensions, stencil guarantee or physical fabrication instruction.

### Actual host and state access

Keep #grid empty container, #axis select with vertical/horizontal/both/none, #ink native color, #count, #speech, #status, #undo, #clear, #export. Script generates25 native buttons with labels Mark row X column Y (1-based row/col); style --stamp-ink and grid data-axis current choice. For each button data-original true if deliberately marked, data-filled true either original or reflection; aria-pressed mirrors original only. Text solid dot for original, small middle dot for reflected-only, blank otherwise. Axis change and ink input render, cells native click. Read state from these attributes/current select after event handler; there is no custom event, exported reflect method or public marks array. Do not select a mirrored position as if it were an independently saved original. Native controls are stable per instance, generated on mount once.

### SVG export representation

Existing Export invokes private reflect on current marks and axis, reads ink, constructs SVG viewBox0 0 250 250 with cream background rect, then one rectangle per unique filled cell in sorted index order, each 50×50 at column×50,row×50. It exports filled composition only, no original versus reflected distinction, grid labels or drawing controls. All empty yields background alone and Export remains available. Uses image/svg+xml Blob and temporary link suggested atelier-fold-sketch.svg, revokes URL after one second and status says downloaded. This isn't a verified file save or print calibration. It doesn't carry external raster gallery art or physical dimensions; digital code-native output requires separate rights review before publishing. No SVG constructed/executed/exported by this documentation pass.

### Accessibility and troubleshooting

Native cell buttons support Tab and Enter/Space, each explicit row/column accessible label. aria-pressed indicates original selection; caption/count/speech clarify original vs unfolded count. Undo/Clear disabled when no originals, not based purely on filled count. Preserve text and data states so reflection isn't differentiated by color alone. Reflect-only accessibility status could require enhanced labels in future; do not claim audited screen-reader representation of every reflected cell. If count remains unchanged after setting both, mark may be on axes or overlaps existing image. If Undo doesn't restore previously toggled-off mark, it removes most recent remaining original by design. If reflected cell clicked becomes pressed without visual count change, correct new original present. Clear no marks doesn't reset axis/ink. SVG is conceptual symmetry tile; not physical cutting instructions, folding material safety or verified fabrication template.

## Verification

The existing [component-specific browser test](../tools/test-fold.cjs) contains assertions for:

- Select row/column, vertical produces2 and both4; expected indices1,3,21,23.
- Existing exported SVG tests background plus four rects and correct cell coordinate; clear empties.
- Artwork decode, viewport fit and page error checks.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, physical crafting, material or repair-safety validation, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/atelier-fold-sketch`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [paper-artist.webp](assets/paper-artist.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
