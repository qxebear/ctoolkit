import { Link } from "react-router-dom";
import { Icon } from "./icon";
import { useCookieConsent } from "./cookie-consent";

export function Footer(): React.JSX.Element {
  const { save, consent } = useCookieConsent();

  return (
    <footer className="border-t border-outline-variant mt-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="flex items-start flex-col text-left gap-2">
          <div className="flex gap-1 items-center">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-on-primary">
              <Icon name="handyman" size={16} />
            </span>
            <span className="font-bold text-lg">cToolKit</span>
          </div>
          <span className="text-sm text-on-surface-variant">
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
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-on-surface-variant">
          <Link to="/about" className="hover:text-on-surface">
            About
          </Link>
          <Link to="/privacy" className="hover:text-on-surface">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-on-surface">
            Terms of Service
          </Link>
          <button
            onClick={() => save(!(consent?.statistics ?? false))}
            className="hover:text-on-surface cursor-pointer"
          >
            Cookie Settings
          </button>
        </nav>
      </div>
    </footer>
  );
}
