import { useState } from "react";
import { Button } from "./button";
import { Icon } from "./icon";
import { useCookieConsent } from "@/lib/use-cookie-consent";

export function CookieConsentBanner(): React.JSX.Element | null {
  const { consent, save } = useCookieConsent();
  // This banner only ever renders while consent is null (see the early return below),
  // and the only way consent becomes non-null is this component's own save() call —
  // so `statistics` never needs to be synchronized from an external consent change.
  const [statistics, setStatistics] = useState(false);
  const [expanded, setExpanded] = useState(false);

  if (consent) return null;

  return (
    <div className="animate-rise-in fixed inset-x-0 bottom-0 z-50 p-4">
      <div className="border-outline-variant bg-surface-container-high mx-auto max-w-2xl rounded-2xl border p-5 shadow-2xl">
        <div className="flex items-start gap-3">
          <Icon name="cookie" className="text-primary mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="text-on-surface text-sm">
              This toolkit runs entirely in your browser — we don't send your
              tool data anywhere. We'd like to use a small amount of local
              storage for anonymous usage statistics to improve the site.
            </p>
            {expanded ? (
              <div className="mt-3 flex flex-col gap-2">
                <label className="text-on-surface-variant flex items-center gap-2 text-sm">
                  <input type="checkbox" checked disabled />
                  Essential (always on — theme, recent tools, this preference)
                </label>
                <label className="text-on-surface-variant flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={statistics}
                    onChange={(e) => setStatistics(e.target.checked)}
                  />
                  Statistics (anonymous usage analytics)
                </label>
              </div>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-2">
              {!expanded ? (
                <button
                  onClick={() => setExpanded(true)}
                  className="text-primary cursor-pointer text-sm hover:underline"
                >
                  Cookie settings
                </button>
              ) : (
                <Button variant="tonal" onClick={() => save(statistics)}>
                  Save preferences
                </Button>
              )}
              <div className="ml-auto flex gap-2">
                <Button variant="text" onClick={() => save(false)}>
                  Essential only
                </Button>
                <Button onClick={() => save(true)}>Accept all</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
