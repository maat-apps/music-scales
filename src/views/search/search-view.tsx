import { useMemo } from "react";

import { AppBar } from "@maat-apps/ui/app-bar";
import { Button } from "@maat-apps/ui/button";
import { useSmartBack } from "@maat-apps/ui/smart-back";
import { PianoKeys, type KeyLook } from "../../components/piano-keys";
import { SCREEN_CLASS } from "../../components/screen-class";
import { useAppSettings } from "../../hooks/use-app-settings";
import { useTranslation } from "../../i18n/use-translation";
import { setPracticePrefs } from "../../lib/app-settings";
import { findScales, type ScaleMatch } from "../../lib/music/find-scales";
import type { PianoKey } from "../../lib/music/keyboard";
import { noteName, simpleSpellings } from "../../lib/music/notes";
import { synth } from "../../lib/synth";

import { ScaleResults } from "./scale-results";

/**
 * Which scales hold these notes: keys tapped on and off, the matching
 * scales listed below. A note counts in every octave. Tapping a result
 * opens that scale on the main screen.
 */
export function SearchView({
  picked,
  onPick,
}: {
  /** Picked pitch classes, ascending. */
  picked: number[];
  onPick: (picked: number[]) => void;
}) {
  const { t } = useTranslation();
  const { keyboard, notation } = useAppSettings();
  const goBack = useSmartBack("/");
  const matches = useMemo(() => findScales(picked), [picked]);

  /** A black key by both names: "C♯/D♭". */
  function pitchName(pc: number): string {
    return simpleSpellings(pc)
      .map((note) => noteName(note, notation))
      .join("/");
  }

  function look(key: PianoKey): KeyLook {
    const selected = picked.includes(key.pitchClass);
    return {
      role: selected ? "selected" : "idle",
      label: pitchName(key.pitchClass) + key.octave,
      text: selected
        ? noteName(simpleSpellings(key.pitchClass)[0], notation)
        : key.pitchClass === 0 && `C${key.octave}`,
      pressed: selected,
    };
  }

  // On click, not pointer down: a swipe along the keyboard must not pick.
  function toggle(key: PianoKey) {
    if (picked.includes(key.pitchClass)) {
      onPick(picked.filter((pc) => pc !== key.pitchClass));
      return;
    }
    synth.play([key.midi]);
    onPick([...picked, key.pitchClass].sort((a, b) => a - b));
  }

  function open({ root, scale }: ScaleMatch) {
    setPracticePrefs({ root, scale: scale.id });
    goBack();
  }

  return (
    // pt-27: the height of the AppBar, fixed over the top.
    <div className={`${SCREEN_CLASS} pt-27`}>
      <AppBar title={t("findScale")} backLabel={t("back")} onBack={goBack} />
      <PianoKeys prefs={keyboard} look={look} onClick={toggle} />
      {picked.length === 0 ? (
        <p className="text-muted-foreground m-0 text-sm">{t("searchHint")}</p>
      ) : (
        <>
          <div className="flex items-center justify-between gap-3">
            <p className="m-0 font-semibold">
              {t("pickedNotes", { notes: picked.map(pitchName).join(" ") })}
            </p>
            <Button
              variant="outline"
              className="h-11 rounded-xl px-4"
              onClick={() => onPick([])}
            >
              {t("clear")}
            </Button>
          </div>
          <ScaleResults
            matches={matches}
            picked={picked}
            notation={notation}
            onOpen={open}
          />
        </>
      )}
    </div>
  );
}
