# Accessibility acceptance

Existing controls use native choice/input/button semantics and source-specific literal state rather than one shared custom event. Decorative imagery, line motifs, color and motion supplement readable actual control state. Source notes below are review criteria, not new hosted/manual assistive technology certification.

| Chapter | Meaningful native state |
|---|---|
| Glaze Library | Native color fields and mix range, textual RGB/hex, swap/reset/export |
| Golden Lines | Named seam buttons aria-pressed, tint input and selected count, dashed inactive guides independent of color |
| Fold Sketch | 25 labeled row/column buttons with aria-pressed for original marks; data-filled for reflected result, visible count, undo/clear |
| Thread Draft | 36 named row/column crossings, labels identify top warp/weft, pressed state and textual counts, actual preset/undo |
| Block Print | Native motif/rotation/ink/repeat, alt pressed, impression count and actual exported vector |
| Atelier Ledger | Native add form, per-item decrease/increase labels and disabled limits, textual ready/required and native progress, remove/undo/export |

Review at 930,390,320 CSS px; no horizontal overflow, clipped focus, unavailable controls or illegible value. Keyboard Tab/Shift+Tab, Space/Enter, applicable input/range keys; restore focus or document limitations after dynamic DOM updates. In Fold Sketch distinguish original selected from reflected cells (pressed refers to original), not all filled dots. For Thread Draft retain explicit top-layer label rather than infer from color. Golden Lines export intentionally excludes dashed inactive paths; this is actual state contract.

Check gallery search count, pressed active chapter and preview title focus; instant scrolling when reduced motion. Test native control, text/status and model outcome in normal and reduced motion; transitions must not obscure actual choice or invalid state. Manual screen-reader/keyboard review is separate from browser role assertions. Use synthetic material list names, no physiological/chemical/material guidance or audio. See [testing](testing.md), [support](../SUPPORT.md).
