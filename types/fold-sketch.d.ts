/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read the actual native controls and rendered DOM to build this snapshot.
 */
export type FoldAxis = 'vertical' | 'horizontal' | 'both' | 'none';
/** A consumer observation of the 25 rendered buttons and axis/ink controls. */
export interface FoldDomState { axis: FoldAxis; ink: string; originalCount: number; filledCount: number; }
export interface FoldCellDomState { original: boolean; filled: boolean; }
