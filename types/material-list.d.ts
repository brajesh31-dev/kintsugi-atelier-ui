/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read the actual native controls and rendered DOM to build this snapshot.
 */
/** The record shape exists in local JSON export, not a JavaScript getter. */
export interface MaterialRecord { id: number; name: string; required: number; ready: number; }
export interface MaterialListExport { items: MaterialRecord[]; totals: { required: number; ready: number }; }
/** Consumer observation of the rendered checklist and progress element. */
export interface MaterialListDomState { itemCount: number; readyUnits: number; requiredUnits: number; canUndoRemoval: boolean; }
