/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read the actual native controls and rendered DOM to build this snapshot.
 */
export type PrintMotif = 'leaf' | 'diamond' | 'petal';
/** Consumer observation of the repeat inputs, SVG impression count and data-angle attributes. */
export interface PrintRepeatDomState { motif: PrintMotif; ink: string; repeat: number; rotation: number; alternate: boolean; impressions: number; }
