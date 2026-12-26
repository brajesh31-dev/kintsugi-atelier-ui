# Native DOM and actual export contracts

Each existing chapter is an independent standalone document with specific expected IDs, native markup, script, stylesheet and local illustration. The six original scripts attach native click/input/change/submit listeners and update scoped model/DOM, but emit **no CustomEvent**, no exported generic constructor or public state setter. Do not invent an event API or treat every UI label as a production integration contract.

```html
<iframe src="../glaze-mixer/index.html" title="Glaze Library digital color study" loading="lazy"></iframe>
```

Example URL is relative to docs/; adjust to consuming page. Independent documents preserve DOM ID and closure lifecycle. Observe documented actual native values and readouts after existing handlers settle. If using a code-only artifact, supply exact compatible native markup; no whole illuminated gallery or artwork is included. Same-origin iframe offers a useful demo boundary but not isolation from untrusted code.

| Chapter/source | Actual native/DOM model surface | Explicit output file |
|---|---|---|
| [Glaze Library](../glaze-mixer/glaze-mixer.js) | Color inputs #a,#b, range #mix, data-color on #tile; channel RGB/status | atelier-glaze.css |
| [Golden Lines](../golden-seams/golden-seams.js) | Native seam buttons aria-pressed, #surface fill, path data-active | atelier-golden-lines.svg |
| [Fold Sketch](../fold-sketch/fold-sketch.js) | Native cell buttons data-original/data-filled, #axis, #ink, count and undo disabled when empty | atelier-fold-sketch.svg |
| [Thread Draft](../weave-draft/weave-draft.js) | Native crossing buttons data-top/aria-pressed, #warp/#weft colors; history for crossing changes/presets | atelier-thread-draft.svg |
| [Block Print](../print-repeat/print-repeat.js) | Native motif/rotation/ink/repeat, #alternate pressed, paths data-angle/count | atelier-block-print.svg |
| [Atelier Ledger](../material-list/material-list.js) | Native form and ready +/- bounded, data-ready, progress/count, remove and undo | atelier-materials.json |

## Exact digital output semantics

Glaze Library reads two native hex colors and a percentage; each channel rounds the linear interpolation. Swap exchanges colors and complements percentage so resulting mix stays equal. Export invokes render and writes :root CSS with --glaze-a, --glaze-b, --glaze-mix; digital color only, not pigment or material recipes.

Golden Lines displays five original vector paths with data-active, selected pressed buttons and current surface tint. Export clones current dish SVG and removes only inactive paths; dashed inactive preview guides aren't in the proof. No real seam repair instructions.

Fold Sketch closure maintains original ordered marks; reflection calculation puts original plus transformed indices into a Set, deduplicating overlap. Axis change keeps originals. Pressed state means original mark, filled state means derived union. Undo pops a remaining original mark (not complete action history), clear empties. Export is self-contained vector rectangles with background and current ink.

Thread Draft closure keeps 36 top-layer Booleans; native buttons toggle, checker/twill preset and each crossing change push snapshot. Undo restores previous crossing grid, not color-change history. Export constructs each cell's own warp/weft rectangles in actual order and marks group data-top. Not a physical loom plan.

Block Print creates n×n original motif paths with explicit translation/rotation/scale. Alternation adds 180° on odd parity cells. Export serializes current sheet including active geometry and ink, exact proof rather than scene screenshot.

Atelier Ledger holds local item records, required whole units1–99 and ready0..required. Actual plus/minus bounds, remove snapshot and undo restore original relative positions. Name literal and fictional; output JSON with actual items and totals required/ready. No real purchases, product advice or material safety.

The generated CSS/SVG/JSON comes from controlled source state. Exported vector has local geometry and controlled colors, not original illustration WebP or arbitrary uploaded SVG; don't infer general CSS/SVG sanitization. Use synthetic records and explicit local download only. No art/media/audio in separate code-only artifact. See [privacy](privacy.md), [testing](testing.md), [release planning](release-planning.md).
