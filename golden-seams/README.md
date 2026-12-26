# Golden Seams / Decorative Proof

[Standalone component](index.html) · [Runtime](golden-seams.js) · [Stylesheet](golden-seams.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#seams`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="golden-seams.css">
<!-- Include the complete existing host with id="seams" from index.html. -->
<script src="golden-seams.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #surface-color | Native color value for decorative dish surface. |
| #choices buttons | Native toggle clicks; five seams North/East/South/West/Inner and aria-pressed state. |
| #paths [data-active] | Five rebuilt SVG paths, active true/false string, data-seam lowercased name. |
| #count | Current active seam count of five. |
| #reset, #export | Native buttons, no custom event. |

## Control behavior

### Decorative seam state

Five fixed original SVG path shapes named North, East, South, West, Inner. Each toggle adds/removes index in private Set; initial North and South enabled. All five paths appear in on-screen proof, active gold color #e6bc65 and stroke5 solid, inactive muted #879680 narrow1.5 dashed5 7. The dish surface fill comes from native color input default#b3c7ab, independent of selected paths. Enabling seam doesn't modify path geometry or imply actual crack joining. Inner is a fixed path between existing points, not validation of connection continuity. Count selected paths, not physical cracks repaired, material strength or complete coverage. Reset restores North+South and original color; all paths can be disabled. No arbitrary seam drawing, image upload, fracture analysis, ceramic repair instructions, lacquer/adhesive chemistry, food safety validation or physical process.

### Native host and state wiring

Keep #dish inline SVG viewBox0 0 340 340, width/height340 role img with title #dish-title, #surface fillable shape, #paths empty group, #choices empty container, #surface-color native color, #count, #speech, #status, #reset/#export. Runtime inserts five native text seam buttons and each render reconstructs five SVG paths using constant path data. Buttons aria-pressed reflects active state. Read actual selected state from button pressed or #paths [data-active=true] dataset.seam after action. Native color input listens to input; buttons click. The model is private Set and shape array. No custom events, no exported toggle or shape API; host should not inject paths into generated group because render replaces children. Modifying stroke/dash directly doesn't change active set. Preserve original host coordinates and SVG title to maintain intended decorative proof composition.

### Actual SVG export boundary

Existing Export clones entire #dish, removes descendant [data-active=false] paths from clone (not live preview), XMLSerializer serializes SVG, creates image/svg+xml Blob with suggested filename atelier-golden-lines.svg and temporary object URL revoked after one second. Thus file contains only selected golden paths, surface/color and remaining standalone SVG geometry, unlike on-screen guides showing inactive dashed paths. All-off export still decorative surface with no seam paths; no raster illustration from separate gallery figure gets included. No new SVG generated or download executed by documentation activity. Status downloaded reports browser request, not guaranteed persisted file or external sharing. Export generated from original SVG shapes is not a physical pattern/repair plan or safety guarantee. Any code-only packaging must distinguish original executable/style code from gallery raster/host artwork, and review original vector rights separately before public distribution; do not infer gallery art included or licensed by package name.

### Keyboard and state explanation

Native seam buttons and browser color input support labels/keyboard activation; aria-pressed gives active status independently of gold hue and dashed muted guides. Count reports number active, speech repeats count and state text decorative proof ready. SVG role image has original title; preserve native controls because shape preview alone isn't fully descriptive. Reduced motion does not change active paths. If a path remains visible after toggle off, it's dashed guide, not active output. If SVG export contains fewer paths than on-screen proof, this is intentional inactive-guide removal. If count same after modifying surface color, seam selection independent. If all seams deselected, count0 and empty active export path group valid. Any application should treat these as digital craft decorations and avoid using as evidence of physical vessel integrity or instructions to repair material.

## Verification

The existing [component-specific browser test](../tools/test-seams.cjs) contains assertions for:

- Initial 2 active, change surface color, toggle additional seam to3.
- Existing SVG file test checks active count3, no data-active=false and exact new fill.
- Reset to2, artwork decode, layout and errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, physical crafting, material or repair-safety validation, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/atelier-golden-seams`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [ceramic-artist.webp](assets/ceramic-artist.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
