import { Link } from "react-router-dom";
import { Icon } from "./icon";
/* import { useCookieConsent } from "./cookie-consent"; */

export function Footer(): React.JSX.Element {
  /*   const { save, consent } = useCookieConsent(); */

  return (
    <footer className="border-outline-variant mt-16 border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="flex flex-col items-start gap-2 text-left">
          <div className="flex items-center gap-1">
            <span className="bg-primary text-on-primary flex h-8 w-8 items-center justify-center rounded-lg">
              <Icon name="handyman" size={16} />
            </span>
            <span className="text-lg font-bold">cToolKit</span>
          </div>
          <span className="text-on-surface-variant text-sm">
            © {new Date().getFullYear()} cToolKit by{" "}
            <a
              href="https://www.cutebear.in.th"
              target="_blank"
              className="text-primary underline"
            >
              CuteBear
            </a>
            . All rights reserved.
          </span>
        </div>
        <nav className="text-on-surface-variant flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <Link to="/about" className="hover:text-on-surface">
            About
          </Link>
          <Link to="/privacy" className="hover:text-on-surface">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-on-surface">
            Terms of Service
          </Link>
          {/* <button
            onClick={() => save(!(consent?.statistics ?? false))}
            className="hover:text-on-surface cursor-pointer"
          >
            Cookie Settings
          </button> */}
        </nav>
      </div>
    </footer>
  );
}
