import { describe, expect, it } from "vitest";

import { findScales } from "@/lib/music/find-scales";
import { noteName } from "@/lib/music/notes";

function found(pitchClasses: number[]): string[] {
  return findScales(pitchClasses).map(
    ({ notes, scale }) => `${noteName(notes[0], "international")} ${scale.id}`,
  );
}

describe("findScales", () => {
  it("finds nothing for no notes", () => {
    expect(findScales([])).toEqual([]);
  });

  it("finds every scale holding all the notes, major first", () => {
    // All seven white keys: C major and its modes.
    expect(found([0, 2, 4, 5, 7, 9, 11])).toEqual([
      "C major",
      "A naturalMinor",
      "D dorian",
      "E phrygian",
      "F lydian",
      "G mixolydian",
      "B locrian",
    ]);
  });

  it("leaves out scales missing one of the notes", () => {
    const names = found([0, 4, 7]);

    expect(names).toContain("C major");
    expect(names).toContain("C majorPentatonic");
    expect(names).not.toContain("C naturalMinor");
  });

  it("finds nothing when no scale has them all", () => {
    expect(found([0, 1, 2, 3, 4])).toEqual([]);
  });
});
