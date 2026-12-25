import { PITCH_CLASS_COUNT, pitchClassOf, type SpelledNote } from "./notes";
import { SCALES, spellScale, type Scale } from "./scales";

export type ScaleMatch = {
  /** Pitch class of the root, 0 (C) – 11 (B). */
  root: number;
  scale: Scale;
  notes: SpelledNote[];
};

const ROOTS = Array.from({ length: PITCH_CLASS_COUNT }, (_, pc) => pc);

/**
 * Every scale holding all of the pitch classes, in the scales' own order
 * (major first), each from C up. No notes, no matches.
 */
export function findScales(pitchClasses: number[]): ScaleMatch[] {
  if (pitchClasses.length === 0) return [];
  return SCALES.flatMap((scale) =>
    ROOTS.map((root) => ({ root, scale, notes: spellScale(root, scale) })),
  ).filter(({ notes }) => {
    const inScale = new Set(notes.map(pitchClassOf));
    return pitchClasses.every((pc) => inScale.has(pc));
  });
}
