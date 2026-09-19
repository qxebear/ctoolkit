import { useState } from "react";

const STORAGE_KEY = "ctoolkit.cookie-consent.v1";

export type Consent = {
  essential: true;
  statistics: boolean;
  decidedAt: string;
};

export function useCookieConsent(): {
  consent: Consent | null;
  save: (statistics: boolean) => void;
} {
  const [consent, setConsent] = useState<Consent | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Consent) : null;
    } catch {
      return null;
    }
  });

  function save(statistics: boolean): void {
    const value: Consent = {
      essential: true,
      statistics,
      decidedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    setConsent(value);
  }

  return { consent, save };
}
