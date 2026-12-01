import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAdsConsent, OPEN_CONSENT_EVENT, setAdsConsent, type AdsConsent } from "@/lib/googleAds";

/**
 * Cookie banner: shown until the visitor chooses, and again from the footer link.
 * Accepting and refusing are offered side by side, with the same weight (CNIL).
 * Rendered only after mount, since the choice lives in the browser.
 */
const CookieConsent = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (getAdsConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (consent: AdsConsent) => {
    setAdsConsent(consent);
    setOpen(false);
  };

  const button =
    "flex-1 rounded-lg border-2 border-primary px-4 py-3 font-heading text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:flex-none";

  return (
    <section
      role="dialog"
      aria-label="Choix des cookies"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border border-border bg-card p-5 shadow-2xl sm:inset-x-6 sm:bottom-6"
    >
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
        <strong className="text-primary">Cookies : </strong>
        avec votre accord, j'utilise un cookie de Google Ads pour savoir si mes annonces amènent des appels et des demandes. Aucun cookie publicitaire n'est déposé si vous refusez, et le site fonctionne de la même façon.{" "}
        <Link to="/mentions-legales#cookies" className="font-semibold text-primary underline underline-offset-2">
          En savoir plus
        </Link>
      </p>
      <div className="flex gap-3">
        <button type="button" onClick={() => choose("denied")} className={button}>
          Tout refuser
        </button>
        <button type="button" onClick={() => choose("granted")} className={button}>
          Tout accepter
        </button>
      </div>
    </section>
  );
};

export default CookieConsent;
