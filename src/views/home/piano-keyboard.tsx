import { PianoKeys, type KeyLook } from "../../components/piano-keys";
import { useTranslation } from "../../i18n/use-translation";
import type { KeyboardPrefs } from "../../lib/app-settings";
import type { PianoKey } from "../../lib/music/keyboard";
import {
  noteName,
  simpleSpellings,
  type Notation,
  type SpelledNote,
} from "../../lib/music/notes";
import { synth } from "../../lib/synth";

export function PianoKeyboard({
  prefs,
  rootPc,
  scaleNotes,
  notation,
}: {
  prefs: KeyboardPrefs;
  rootPc: number;
  /** The scale's notes by pitch class. */
  scaleNotes: Map<number, SpelledNote>;
  notation: Notation;
}) {
  const { t } = useTranslation();
  function look(key: PianoKey): KeyLook {
    const scaleNote = scaleNotes.get(key.pitchClass);
    const name =
      noteName(scaleNote ?? simpleSpellings(key.pitchClass)[0], notation) +
      key.octave;
    if (!scaleNote) {
      return {
        role: "none",
        label: name,
        text: key.pitchClass === 0 && `C${key.octave}`,
      };
    }
    const isRoot = key.pitchClass === rootPc;
    return {
      role: isRoot ? "root" : "scale",
      label: t(isRoot ? "keyRoot" : "keyInScale", { note: name }),
      text: noteName(scaleNote, notation),
    };
  }

  return (
    <section className="grid gap-2">
      <PianoKeys
        prefs={prefs}
        look={look}
        onPointerDown={(key) => synth.play([key.midi])}
        onClick={(key, detail) => {
          if (detail === 0) synth.play([key.midi]);
        }}
      />
      <div className="text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="piano-swatch" data-role="root" />
          {t("legendRoot")}
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="piano-swatch" data-role="scale" />
          {t("legendScale")}
        </span>
      </div>
    </section>
  );
}
