/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read the actual native controls and rendered DOM to build this snapshot.
 */
export type CrossingTop = 'warp' | 'weft';
/** Consumer observation of the 36 DOM crossing buttons, not a runtime state export. */
export interface WeaveDraftDomState { warp: string; weft: string; warpCount: number; weftCount: number; top: CrossingTop[]; canUndo: boolean; }
