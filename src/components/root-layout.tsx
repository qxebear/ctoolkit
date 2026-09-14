import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { TopNav } from '@/components/top-nav'
import { SiteNav } from '@/components/site-nav'
import { Footer } from '@/components/footer'
import { CookieConsentBanner } from '@/components/cookie-consent'
import { IconButton } from '@/components/button'

export function RootLayout(): React.JSX.Element {
  const location = useLocation()
  const isToolsSection = location.pathname.startsWith('/tools')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="flex min-h-full flex-col">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <TopNav showMenuButton={isToolsSection} onMenuClick={() => setMobileNavOpen(true)} />

      <div className="flex flex-1">
        {isToolsSection ? (
          <>
            <aside className="hidden lg:block w-72 shrink-0 border-r border-outline-variant overflow-y-auto" style={{ height: 'calc(100vh - 4rem)', position: 'sticky', top: '4rem' }}>
              <SiteNav />
            </aside>

            {mobileNavOpen ? (
              <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
                <div className="absolute inset-0 bg-scrim/40" onClick={() => setMobileNavOpen(false)} />
                <div className="absolute left-0 top-0 h-full w-72 max-w-[85vw] bg-surface-container-low shadow-2xl overflow-y-auto">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant">
                    <span className="text-sm font-medium text-on-surface-variant">Tools</span>
                    <IconButton icon="close" label="Close navigation" onClick={() => setMobileNavOpen(false)} />
                  </div>
                  <SiteNav onNavigate={() => setMobileNavOpen(false)} />
                </div>
              </div>
            ) : null}
          </>
        ) : null}

        <main id="main-content" className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>

      <Footer />
      <CookieConsentBanner />
    </div>
  )
}
