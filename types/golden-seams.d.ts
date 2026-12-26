/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read the actual native controls and rendered DOM to build this snapshot.
 */
export type SeamId = 'north' | 'east' | 'south' | 'west' | 'inner';
/** Decorative SVG observation; active seams are derived from data-active attributes. */
export interface GoldenSeamsDomState { surfaceColor: string; activeSeams: SeamId[]; }
