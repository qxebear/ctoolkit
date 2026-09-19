import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./icon";
import { IconButton } from "./button";
import { SearchBox } from "./search-box";
import { CommandPalette } from "./command-palette";
import { useCommandPalette } from "@/lib/use-command-palette";
import { CustomizePanel } from "./customize-panel";
import { useTheme } from "@/theme/theme-store";
import { ColorMode } from "@/theme/theme-types";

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
    <header className="border-outline-variant bg-surface/85 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        {showMenuButton ? (
          <IconButton
            icon="menu"
            label="Toggle navigation"
            onClick={onMenuClick}
            className="lg:hidden"
          />
        ) : null}

        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="bg-primary text-on-primary flex h-9 w-9 items-center justify-center rounded-xl">
            <Icon name="handyman" size={20} />
          </span>
          <span className="text-on-surface hidden text-lg font-semibold tracking-tight sm:inline">
            cToolKit
          </span>
        </Link>

        <div className="flex flex-1 justify-center px-2">
          <SearchBox onOpen={() => palette.setOpen(true)} />
        </div>

        <div className="flex shrink-0 items-center gap-1">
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

      {palette.open ? (
        <CommandPalette
          open={palette.open}
          onClose={() => palette.setOpen(false)}
        />
      ) : null}
      <CustomizePanel
        open={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
      />
    </header>
  );
}
