# Glaze Mixer / Digital Palette

[Standalone component](index.html) · [Runtime](glaze-mixer.js) · [Stylesheet](glaze-mixer.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#glaze`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="glaze-mixer.css">
<!-- Include the complete existing host with id="glaze" from index.html. -->
<script src="glaze-mixer.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #a, #b | Native color input values, valid hex from browser. |
| #mix | Native slider0–100, percentage contribution of B. |
| #tile[data-color] and #hex | Computed lowercase hex in data-color; uppercase label text. |
| #mix-out and RGB labels | Percent and actual channel values for A/B/result. |
| #swap, #reset, #export | Native click actions; no synthetic custom change event. |

## Control behavior

### RGB interpolation, not ceramic chemistry

Default A=#b86b51 (RGB184,107,81), B=#607c57 (RGB96,124,87), mix50. The control reads hexadecimal native input values, parses pairs of digits, computes each output channel round(A×(1−t)+B×t) where t=slider/100, and returns hex. At defaults result RGB140,116,84 =#8c7454. At0 result A, at100 B. Pure black and white with B25 gives #404040 because64 replaces rounded63.75. This is straight channel interpolation in encoded RGB, not gamma-correct linear light, perceptual Lab, physical pigment behavior or scientific color mixing. It does not model materials, firing, glaze chemistry, food safety, durability or real-world repair. The kiln-themed artwork is visual metaphor only.

Swap exchanges A and B values and flips slider to100−current contribution. Mathematically preserved mix result, modulo floating-point rounding at exact half boundaries, because weighting contributions swapped. Reset restores exact defaults. No alpha channels, multi-stop mixing, palette import, dye choice validation or physical quantity API.

### DOM and ownership

Keep #a/#b native color input, #mix native range0–100 initial50, #tile, #base-tile, #tint-tile, #hex, #mix-out, #channel-a/#channel-b/#channel-mix, #speech, #status, #swap/#reset/#export. Each input listens to native input, buttons click. Render updates styles and dataset color with derived hex, plus visible text. Inputs expected valid native hex; runtime isn't a general arbitrary color parser. Use supported browser picker rather than supplying invalid string or malformed CSS. An adapter can assign legal values then dispatch native input, read result from #tile.dataset.color and displayed channel labels; native event listener alone doesn't return render's private {a,b,h}. Render result object is used internally by export but not an exposed function. Note source never dispatches CustomEvent, does not expose state beyond DOM and native value fields. Programmatic edit of result background alone not model change.

### Local CSS export

Existing Export click rerenders current palette then generates text stylesheet with :root declarations --glaze-a, --glaze-b, --glaze-mix, exact hex values, braces and newline. It creates text/css Blob, temporary anchor suggested filename atelier-glaze.css then revokes URL after one second. No artwork, digital tile image, physical recipe, color profile, alpha channel or mix percent included in stylesheet. The three variables represent current derived palette, not evidence of material quality. To use a separately saved authorized CSS file, inspect actual variables and apply ordinary CSS custom property references in your own application; documentation does not generate/export file itself. Status downloaded means request issued, not verified save or publication.

### Keyboard/accessibility and troubleshooting

Native browser color controls and mix slider enable keyboard/touch subject to platform picker behavior; hex and channel readouts communicate numeric values without seeing swatches. Story and status report sample and export. Keep native labels and actual channel text; a particular color blend isn't sufficient evidence of contrast compliance. Reduced motion does not change channel calculation. If Swap changes slider but not tile, intended preserve same blend; visually similar colors at midpoint normal. If hex text uppercase but data-color lowercase, compare normalized strings. Reset returns sample values not blank. If browser or image shows differing hues, color management/display factors can affect perceived color without changing numeric code. For actual accessibility contrast, assess text/background pair independently with appropriate standard; this is a palette experiment only. Do not use calculator for chemical proportions or material repair decisions.

## Verification

The existing [component-specific browser test](../tools/test-glaze.cjs) contains assertions for:

- Default #8c7454, black/white interpolation #404040, swap preserves result and inverts percent.
- Existing file test checks suggested CSS filename and --glaze-mix property, reset.
- Illustration decode, viewport fit and page error checks.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, physical crafting, material or repair-safety validation, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/atelier-glaze-mixer`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [glaze-designer.webp](assets/glaze-designer.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
