import { createPortal } from "react-dom";
import { Icon } from "./icon";
import { IconButton } from "./button";
import { useTheme } from "@/theme/theme-store";
import { ColorMode, Density, FontChoice } from "@/theme/theme-types";
import { PRESET_ACCENTS } from "@/theme/dynamic-color";

const MODE_OPTIONS: { id: ColorMode; label: string; icon: string }[] = [
  { id: ColorMode.Light, label: "Light", icon: "light_mode" },
  { id: ColorMode.Dark, label: "Dark", icon: "dark_mode" },
  { id: ColorMode.System, label: "System", icon: "brightness_auto" },
];
const DENSITY_OPTIONS: { id: Density; label: string }[] = [
  { id: Density.Comfortable, label: "Comfortable" },
  { id: Density.Standard, label: "Standard" },
  { id: Density.Compact, label: "Compact" },
];
const FONT_OPTIONS: { id: FontChoice; label: string; sample: string }[] = [
  { id: FontChoice.Default, label: "Default", sample: "font-sans" },
  { id: FontChoice.Serif, label: "Serif", sample: "font-serif" },
  { id: FontChoice.Mono, label: "Mono", sample: "font-mono" },
];

export function CustomizePanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}): React.ReactPortal | null {
  const theme = useTheme();
  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Customize appearance"
    >
      <div className="bg-scrim/40 absolute inset-0" onClick={onClose} />
      <div className="bg-surface-container-low animate-rise-in absolute top-0 right-0 h-full w-full max-w-sm overflow-y-auto shadow-2xl">
        <div className="border-outline-variant flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-on-surface text-lg font-semibold">Customize</h2>
          <IconButton icon="close" label="Close" onClick={onClose} />
        </div>

        <div className="flex flex-col gap-8 p-5">
          <section>
            <h3 className="text-on-surface-variant mb-3 text-sm font-medium">
              Appearance
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {MODE_OPTIONS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => theme.setMode(m.id)}
                  className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl py-3 text-xs transition-colors ${theme.mode === m.id ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"}`}
                >
                  <Icon name={m.icon} size={22} />
                  {m.label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-on-surface-variant mb-3 text-sm font-medium">
              Accent color
            </h3>
            <div className="flex flex-wrap gap-3">
              {PRESET_ACCENTS.map((a) => (
                <button
                  key={a.hex}
                  onClick={() => theme.setAccent(a.hex)}
                  aria-label={a.name}
                  title={a.name}
                  className="ring-offset-surface-container-low h-10 w-10 cursor-pointer rounded-full ring-offset-2 transition-all"
                  style={{
                    backgroundColor: a.hex,
                    outline:
                      theme.accent === a.hex ? `2px solid ${a.hex}` : "none",
                    outlineOffset: 2,
                  }}
                />
              ))}
              <label className="border-outline relative flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed">
                <Icon
                  name="colorize"
                  size={18}
                  className="text-on-surface-variant"
                />
                <input
                  type="color"
                  value={theme.accent}
                  onChange={(e) => theme.setAccent(e.target.value)}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
              </label>
            </div>
          </section>

          <section>
            <h3 className="text-on-surface-variant mb-3 text-sm font-medium">
              Density
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {DENSITY_OPTIONS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => theme.setDensity(d.id)}
                  className={`cursor-pointer rounded-xl py-2.5 text-xs transition-colors ${theme.density === d.id ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"}`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-on-surface-variant mb-3 text-sm font-medium">
              Font
            </h3>
            <div className="flex flex-col gap-2">
              {FONT_OPTIONS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => theme.setFont(f.id)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-colors ${f.sample} ${theme.font === f.id ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"}`}
                >
                  {f.label}
                  <span className="text-xs opacity-70">
                    The quick brown fox
                  </span>
                </button>
              ))}
            </div>
          </section>

          <button
            onClick={theme.reset}
            className="text-primary cursor-pointer self-start text-sm hover:underline"
          >
            Reset to defaults
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
