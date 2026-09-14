import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./icon";
import { IconButton } from "./button";
import { SearchBox } from "./search-box";
import { CommandPalette, useCommandPalette } from "./command-palette";
import { CustomizePanel } from "./customize-panel";
import { useTheme, ColorMode } from "@/theme/theme-context";

export function TopNav({
  onMenuClick,
  showMenuButton,
}: {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}): React.JSX.Element {
  const palette = useCommandPalette();
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const theme = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        {showMenuButton ? (
          <IconButton
            icon="menu"
            label="Toggle navigation"
            onClick={onMenuClick}
            className="lg:hidden"
          />
        ) : null}

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-on-primary">
            <Icon name="handyman" size={20} />
          </span>
          <span className="text-lg font-semibold tracking-tight text-on-surface hidden sm:inline">
            cToolKit
          </span>
        </Link>

        <div className="flex-1 flex justify-center px-2">
          <SearchBox onOpen={() => palette.setOpen(true)} />
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <IconButton
            icon={theme.resolvedDark ? "light_mode" : "dark_mode"}
            label="Toggle theme"
            onClick={() =>
              theme.setMode(
                theme.resolvedDark ? ColorMode.Light : ColorMode.Dark,
              )
            }
          />
          <IconButton
            icon="palette"
            label="Customize"
            onClick={() => setCustomizeOpen(true)}
          />
        </div>
      </div>

      <CommandPalette
        open={palette.open}
        onClose={() => palette.setOpen(false)}
      />
      <CustomizePanel
        open={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
      />
    </header>
  );
}
