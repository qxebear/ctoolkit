import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@/components/icon";
import { Button } from "@/components/button";
import { Surface } from "@/components/surface";
import { ALL_TOOLS } from "@/lib/tool-registry";
import { CommandPalette } from "@/components/command-palette";
import { useCommandPalette } from "@/lib/use-command-palette";

const SUGGESTED_IDS = [
  "json-formatter",
  "regex-tester",
  "password-generator",
  "color-converter",
];

export function NotFound(): React.JSX.Element {
  const navigate = useNavigate();
  const palette = useCommandPalette();
  const suggestions = SUGGESTED_IDS.map((id) =>
    ALL_TOOLS.find((t) => t.id === id),
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="animate-rise-in mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <div className="bg-primary-container text-on-primary-container mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl">
        <Icon name="search_off" size={40} />
      </div>
      <h1 className="text-on-surface text-4xl font-semibold tracking-tight">
        404
      </h1>
      <p className="text-on-surface mt-2 text-lg">This page doesn't exist.</p>
      <p className="text-on-surface-variant mx-auto mt-2 max-w-md">
        The tool or page you're looking for may have moved, or the link might be
        broken. Try searching, or jump back to the home page.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button icon="home" onClick={() => navigate("/")}>
          Go home
        </Button>
        <Button
          variant="tonal"
          icon="search"
          onClick={() => palette.setOpen(true)}
        >
          Search tools
        </Button>
      </div>

      {suggestions.length > 0 ? (
        <div className="mt-14 text-left">
          <h2 className="text-on-surface-variant mb-4 text-sm font-medium tracking-wide uppercase">
            Or try one of these
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {suggestions.map((tool) => (
              <Link key={tool.id} to={`/tools/${tool.sectionId}/${tool.id}`}>
                <Surface
                  tone="low"
                  className="border-outline-variant hover:border-primary/40 flex items-center gap-3 border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="bg-secondary-container text-on-secondary-container flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                    <Icon name={tool.icon} size={20} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-on-surface truncate font-medium">
                      {tool.name}
                    </div>
                    <div className="text-on-surface-variant truncate text-sm">
                      {tool.shortDescription}
                    </div>
                  </div>
                </Surface>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <CommandPalette
        open={palette.open}
        onClose={() => palette.setOpen(false)}
      />
    </div>
  );
}
