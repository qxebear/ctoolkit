import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { TopNav } from "@/components/top-nav";
import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
/* import { CookieConsentBanner } from "@/components/cookie-consent"; */
import { IconButton } from "@/components/button";

export function RootLayout(): React.JSX.Element {
  const location = useLocation();
  const isToolsSection = location.pathname.startsWith("/tools");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex min-h-full flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <TopNav
        showMenuButton={isToolsSection}
        onMenuClick={() => setMobileNavOpen(true)}
      />

      <div className="flex flex-1">
        {isToolsSection ? (
          <>
            <aside
              className="border-outline-variant hidden w-72 shrink-0 overflow-y-auto border-r lg:block"
              style={{
                height: "calc(100vh - 4rem)",
                position: "sticky",
                top: "4rem",
              }}
            >
              <SiteNav />
            </aside>

            {mobileNavOpen ? (
              <div
                className="fixed inset-0 z-40 lg:hidden"
                role="dialog"
                aria-modal="true"
              >
                <div
                  className="bg-scrim/40 absolute inset-0"
                  onClick={() => setMobileNavOpen(false)}
                />
                <div className="bg-surface-container-low absolute top-0 left-0 h-full w-72 max-w-[85vw] overflow-y-auto shadow-2xl">
                  <div className="border-outline-variant flex items-center justify-between border-b px-4 py-3">
                    <span className="text-on-surface-variant text-sm font-medium">
                      Tools
                    </span>
                    <IconButton
                      icon="close"
                      label="Close navigation"
                      onClick={() => setMobileNavOpen(false)}
                    />
                  </div>
                  <SiteNav onNavigate={() => setMobileNavOpen(false)} />
                </div>
              </div>
            ) : null}
          </>
        ) : null}

        <main id="main-content" className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>

      <Footer />
      {/* <CookieConsentBanner /> */}
    </div>
  );
}
