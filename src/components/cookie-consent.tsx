import { useEffect, useState } from 'react'
import { Button } from './button'
import { Icon } from './icon'

const STORAGE_KEY = 'ctoolkit.cookie-consent.v1'

type Consent = { essential: true; statistics: boolean; decidedAt: string }

export function useCookieConsent(): { consent: Consent | null; save: (statistics: boolean) => void } {
  const [consent, setConsent] = useState<Consent | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Consent) : null
    } catch {
      return null
    }
  })

  function save(statistics: boolean): void {
    const value: Consent = { essential: true, statistics, decidedAt: new Date().toISOString() }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    setConsent(value)
  }

  return { consent, save }
}

export function CookieConsentBanner(): React.JSX.Element | null {
  const { consent, save } = useCookieConsent()
  const [statistics, setStatistics] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (consent) setStatistics(consent.statistics)
  }, [consent])

  if (consent) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4 animate-rise-in">
      <div className="mx-auto max-w-2xl rounded-2xl border border-outline-variant bg-surface-container-high p-5 shadow-2xl">
        <div className="flex items-start gap-3">
          <Icon name="cookie" className="mt-0.5 shrink-0 text-primary" />
          <div className="flex-1">
            <p className="text-sm text-on-surface">
              This toolkit runs entirely in your browser — we don't send your tool data anywhere. We'd like to use a small amount of local storage for anonymous usage statistics to improve the site.
            </p>
            {expanded ? (
              <div className="mt-3 flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <input type="checkbox" checked disabled />
                  Essential (always on — theme, recent tools, this preference)
                </label>
                <label className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <input type="checkbox" checked={statistics} onChange={(e) => setStatistics(e.target.checked)} />
                  Statistics (anonymous usage analytics)
                </label>
              </div>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-2">
              {!expanded ? (
                <button onClick={() => setExpanded(true)} className="text-sm text-primary hover:underline cursor-pointer">
                  Cookie settings
                </button>
              ) : (
                <Button variant="tonal" onClick={() => save(statistics)}>Save preferences</Button>
              )}
              <div className="ml-auto flex gap-2">
                <Button variant="text" onClick={() => save(false)}>Essential only</Button>
                <Button onClick={() => save(true)}>Accept all</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
