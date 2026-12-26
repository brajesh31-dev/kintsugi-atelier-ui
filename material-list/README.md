# Material List / Project Readiness

[Standalone component](index.html) · [Runtime](material-list.js) · [Stylesheet](material-list.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#ledger`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="material-list.css">
<!-- Include the complete existing host with id="ledger" from index.html. -->
<script src="material-list.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #name | Native required text maxlength45; nonempty after trim. |
| #required,#ready | Whole numeric quantities, required1–99 and ready0–required. |
| #items .item | Generated article data-id and data-ready true only when row fully ready. |
| #count,#progress | Sum ready / required and native progress max=max(required total,1), value=ready total. |
| #undo/#export | Native buttons; no custom event. |

## Control behavior

### Readiness ledger and constraints

Initial two illustrative records id1 Example: paper squares required6 ready3 and id2 Example: thread spools required3 ready3, sum6 ready of9 required. Add new item named from trimmed input, required integer1–99, ready integer>=0 and no more than required. Native form has required fields and min/max constraints; additional runtime check ensures ready<=required. On accepted submit assigns next local numeric id, appends item, resets form to HTML defaults (required4 ready0) and recomputes. Duplicate names allowed, ids unique; no existing name/required edit UI. Each row has native minus/plus modifying ready quantity by1, disabled at0 or required to enforce bounds during supported interaction. Remove saves item object/index into removed stack and deletes from current list. Undo restores most recent removed entry at original index capped by list length, not undo readiness edits or add. New additions and quantity changes don't clear removal history. Reload restores examples; no permanent material records, stock API, shopping action, supplier order or physical quality validation.

Total and ready sums include individual quantities irrespective of item type (units generic, not mass/length/price). Adding Paper flags required5/ready2 results required14 ready8; increasing ready by1 gives9/14. Complete row indicated data-ready true when ready==required. Progress max total if nonempty but minimum1; if no items value0 and text0/0 (not division by zero). Ready count is user-entered checklist status, not physical inspection or safe/complete craft.

### Native DOM interface and forms

Keep #form with #name required maxlength45, #required native number1–99 default4, #ready0–99 default0, #items empty list, #count, #progress native progress, #speech, #status, #undo and #export. Source render rebuilds article.item rows including name via textContent, ready / required label, native plus/minus and remove; button labels Decrease/Increase ready quantity for [name], Remove material [id], data-op remove. Initial render lists sample. Native submit prevents navigation; invalid model entries update status and no new row. For supported input use native form and click enabled controls rather than directly modifying displayed quantity. No custom events or snapshot schema: host can observe native form/button actions and read rendered DOM/outputs afterward. Existing runtime not accessible as public model class. Name may be duplicated, so use data-id for rows. Render replacement can lose button focus; no explicit restoration in current code, so don't claim audited keyboard focus persistence.

### Local JSON export

Export disabled empty list. Existing click computes totals again from current stored items, constructs {items,totals} where items entries {id,name,required,ready} and totals {required,ready}, serializes pretty JSON with newline, uses Blob application/json and temporary link suggested atelier-materials.json, revokes URL after one second. Does not include removed history, unsaved form changes, materials art, purchasing data, cost/units dimensions, safety certifications or real stock. Status downloaded indicates request not verified persisted file. No download or export performed by documentation pass. Treat names/quantities as user-provided data and avoid sharing without consent.

### Access and troubleshooting

Native input controls, labelled plus/minus/Remove and Undo buttons support keyboard/touch; numeric ready/required string and aggregate progress clarify state without color. Row data-ready provides visual distinction and speech text repeats actual totals. At upper bound plus disabled, at zero minus disabled; if no items Export disabled even while undo possible. If form rejects ready>required, lower ready or adjust required legally before submit. If quantity labels appear unchanged after disabled click, correct bound. Removing row reduces totals, Undo restores prior numeric state. If Undo doesn't revert plus/minus, removal-only recovery. Required amount cannot edit existing row; remove and add deliberate replacement (new id). Actual material purchases, craft chemical suitability, repair strength and safety require independent assessment; fictional checklist alone not proof of readiness/suitability.

## Verification

The existing [component-specific browser test](../tools/test-materials.cjs) contains assertions for:

- Initial6/9, add Paper flags2/5 =>8/14, increase to3=>9/14.
- Remove/Undo and existing JSON export exact stored item and totals.
- Artwork decode, viewport fit and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, physical crafting, material or repair-safety validation, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/atelier-material-list`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [workshop-organizer.webp](assets/workshop-organizer.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
