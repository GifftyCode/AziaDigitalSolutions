"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Consent = { necessary: true; preferences: boolean; analytics: boolean; marketing: boolean };
type Ctx = {
  /** null until the visitor decides (or until we have read the saved choice). */
  consent: Consent | null;
  ready: boolean;
  panelOpen: boolean;
  openPanel: () => void;
  closePanel: () => void;
  save: (c: Omit<Consent, "necessary">) => void;
  acceptAll: () => void;
  rejectAll: () => void;
};

const KEY = "azia_consent_v1";
const ConsentContext = createContext<Ctx | null>(null);

export function useConsent() {
  const c = useContext(ConsentContext);
  if (!c) throw new Error("useConsent must be used inside ConsentProvider");
  return c;
}

function read(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw);
    return {
      necessary: true,
      preferences: !!v.preferences,
      analytics: !!v.analytics,
      marketing: !!v.marketing,
    };
  } catch {
    return null;
  }
}

/** Keeps the visitor's cookie choice. Nothing non-essential runs until a choice has been saved. */
export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setConsent(read());
      setReady(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const save = useCallback((c: Omit<Consent, "necessary">) => {
    const next: Consent = { necessary: true, ...c };
    setConsent(next);
    setPanelOpen(false);
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...next, savedAt: new Date().toISOString() }));
      // A readable cookie too, so the server and other tools can see the decision. Lasts six months.
      document.cookie = `azia_consent=${next.analytics ? "a" : ""}${next.marketing ? "m" : ""}${next.preferences ? "p" : ""}n; Max-Age=15552000; Path=/; SameSite=Lax`;
    } catch {}
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      consent,
      ready,
      panelOpen,
      openPanel: () => setPanelOpen(true),
      closePanel: () => setPanelOpen(false),
      save,
      acceptAll: () => save({ preferences: true, analytics: true, marketing: true }),
      rejectAll: () => save({ preferences: false, analytics: false, marketing: false }),
    }),
    [consent, ready, panelOpen, save],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}
