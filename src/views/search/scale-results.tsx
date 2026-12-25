import { SCALE_LABELS } from "../../components/scale-labels";
import { useTranslation } from "../../i18n/use-translation";
import type { ScaleMatch } from "../../lib/music/find-scales";
import { noteName, pitchClassOf, type Notation } from "../../lib/music/notes";

/** The found scales, each with its notes, the picked ones standing out. */
export function ScaleResults({
  matches,
  picked,
  notation,
  onOpen,
}: {
  matches: ScaleMatch[];
  picked: number[];
  notation: Notation;
  onOpen: (match: ScaleMatch) => void;
}) {
  const { t } = useTranslation();

  return (
    <section
      aria-label={t("scalesFound", { count: matches.length })}
      className="grid gap-2 pb-[calc(20px+env(safe-area-inset-bottom))]"
    >
      <h2 aria-live="polite" className="font-heading m-0 text-lg font-bold">
        {matches.length === 0
          ? t("noScalesFound")
          : t("scalesFound", { count: matches.length })}
      </h2>
      <ul className="m-0 grid list-none gap-2 p-0 landscape:grid-cols-2">
        {matches.map((match) => (
          <li key={`${match.root}-${match.scale.id}`}>
            <button
              type="button"
              className="border-border active:bg-muted grid w-full gap-1 rounded-2xl border px-4 py-3 text-left"
              onClick={() => onOpen(match)}
            >
              <span className="font-semibold">
                {t("scaleTitle", {
                  root: noteName(match.notes[0], notation),
                  scale: t(SCALE_LABELS[match.scale.id]),
                })}
              </span>
              <span className="text-muted-foreground flex flex-wrap gap-x-3 text-sm">
                {match.notes.map((note) => (
                  <span
                    key={note.letter + note.accidental}
                    className={
                      picked.includes(pitchClassOf(note))
                        ? "text-foreground font-bold"
                        : undefined
                    }
                  >
                    {noteName(note, notation)}
                  </span>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
