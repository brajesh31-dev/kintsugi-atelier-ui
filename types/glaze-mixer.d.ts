/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read the actual native controls and rendered DOM to build this snapshot.
 */
/** Digital RGB interpolation only, not physical glaze chemistry. */
export interface GlazeDomState { a: string; b: string; mixPercent: number; mixedHex: string; }
