import { createPortal } from "react-dom";
import { Icon } from "./icon";
import { IconButton } from "./button";
import {
  useTheme,
  ColorMode,
  Density,
  FontChoice,
} from "@/theme/theme-context";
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
      <div className="absolute inset-0 bg-scrim/40" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-surface-container-low shadow-2xl overflow-y-auto animate-rise-in">
        <div className="flex items-center justify-between border-b border-outline-variant px-5 py-4">
          <h2 className="text-lg font-semibold text-on-surface">Customize</h2>
          <IconButton icon="close" label="Close" onClick={onClose} />
        </div>

        <div className="flex flex-col gap-8 p-5">
          <section>
            <h3 className="mb-3 text-sm font-medium text-on-surface-variant">
              Appearance
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {MODE_OPTIONS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => theme.setMode(m.id)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl py-3 text-xs transition-colors cursor-pointer
                    ${theme.mode === m.id ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"}`}
                >
                  <Icon name={m.icon} size={22} />
                  {m.label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-medium text-on-surface-variant">
              Accent color
            </h3>
            <div className="flex flex-wrap gap-3">
              {PRESET_ACCENTS.map((a) => (
                <button
                  key={a.hex}
                  onClick={() => theme.setAccent(a.hex)}
                  aria-label={a.name}
                  title={a.name}
                  className="h-10 w-10 rounded-full ring-offset-2 ring-offset-surface-container-low transition-all cursor-pointer"
                  style={{
                    backgroundColor: a.hex,
                    outline:
                      theme.accent === a.hex ? `2px solid ${a.hex}` : "none",
                    outlineOffset: 2,
                  }}
                />
              ))}
              <label className="relative h-10 w-10 rounded-full overflow-hidden border-2 border-dashed border-outline cursor-pointer flex items-center justify-center">
                <Icon
                  name="colorize"
                  size={18}
                  className="text-on-surface-variant"
                />
                <input
                  type="color"
                  value={theme.accent}
                  onChange={(e) => theme.setAccent(e.target.value)}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </label>
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-medium text-on-surface-variant">
              Density
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {DENSITY_OPTIONS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => theme.setDensity(d.id)}
                  className={`rounded-xl py-2.5 text-xs transition-colors cursor-pointer
                    ${theme.density === d.id ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"}`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-medium text-on-surface-variant">
              Font
            </h3>
            <div className="flex flex-col gap-2">
              {FONT_OPTIONS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => theme.setFont(f.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-colors cursor-pointer ${f.sample}
                    ${theme.font === f.id ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"}`}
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
            className="self-start text-sm text-primary hover:underline cursor-pointer"
          >
            Reset to defaults
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
