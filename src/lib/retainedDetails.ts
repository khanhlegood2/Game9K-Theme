import type { AnatomyFigure, GameConcept } from "@/lib/catalog";

// These figures use animated WebGL layers; destroying their frames can block
// client-side navigation on software renderers. Keep only the costly details,
// so visiting other concepts does not add more persistent iframe documents.
const retainedFigures: ReadonlySet<AnatomyFigure> = new Set(["raptor-engine", "ripple-tank"]);

export function shouldRetainGameDetail(game: GameConcept): boolean {
  return retainedFigures.has(game.anatomy);
}
