import type { ReactNode } from "react";

import { useTranslation } from "../i18n/use-translation";
import type { KeyboardPrefs } from "../lib/app-settings";
import { keyboardKeys, type PianoKey } from "../lib/music/keyboard";

/** A black key's width, and how far it reaches over the white key on its
 * left, as a share of a white key. */
const BLACK_KEY_WIDTH = 0.66;

export type KeyLook = {
  /** How globals.css paints the key. */
  role: "none" | "scale" | "root" | "idle" | "selected";
  /** The key's accessible name. */
  label: string;
  /** What's written on it. */
  text: ReactNode;
  /** For a key that toggles. */
  pressed?: boolean;
};

/** The piano itself; each screen says how a key looks and what a tap does. */
export function PianoKeys({
  prefs,
  look,
  onPointerDown,
  onClick,
}: {
  prefs: KeyboardPrefs;
  look: (key: PianoKey) => KeyLook;
  onPointerDown?: (key: PianoKey) => void;
  /** `detail` is 0 for Enter/Space: a click with no pointer behind it. */
  onClick: (key: PianoKey, detail: number) => void;
}) {
  const { t } = useTranslation();
  const keys = keyboardKeys(prefs.startOctave, prefs.octaves);
  const whiteCount = keys.filter((key) => !key.black).length;
  const whiteWidth = 100 / whiteCount;

  return (
    // Edge to edge: through the page's side padding, short of the notch.
    <div
      role="group"
      aria-label={t("keyboard")}
      className="mr-[calc(env(safe-area-inset-right)_-_var(--gutter-right))] ml-[calc(env(safe-area-inset-left)_-_var(--gutter-left))] [scrollbar-width:thin] overflow-x-auto overscroll-x-contain"
    >
      <div
        className="relative flex h-44 touch-pan-x select-none landscape:h-32"
        // --white-key-min (globals.css): a roomy tap; the keys widen to
        // fill the screen when they'd leave it partly empty.
        style={{ minWidth: `calc(${whiteCount} * var(--white-key-min))` }}
      >
        {keys.map((key) => {
          const { role, label, text, pressed } = look(key);
          return (
            <button
              key={key.midi}
              type="button"
              data-role={role}
              data-black={key.black || undefined}
              aria-label={label}
              aria-pressed={pressed}
              className="piano-key"
              style={
                key.black
                  ? {
                      left: `${(key.whiteIndex + 1 - BLACK_KEY_WIDTH / 2) * whiteWidth}%`,
                      width: `${BLACK_KEY_WIDTH * whiteWidth}%`,
                    }
                  : undefined
              }
              onPointerDown={() => onPointerDown?.(key)}
              onClick={(event) => onClick(key, event.detail)}
            >
              {/* A span, so the root's can wear its dot (globals.css). */}
              <span>{text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
