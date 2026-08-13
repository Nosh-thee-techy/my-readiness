import { useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";
import { useReadiness } from "../context/ReadinessContext.jsx";

export default function LookupScreen() {
  const { t } = useTranslation();
  const { lookupFarmer, loading, error } = useReadiness();
  const [value, setValue] = useState("");

  function onSubmit(event) {
    event.preventDefault();
    if (!value.trim() || loading) return;
    lookupFarmer(value);
  }

  return (
    <main className="leaf-wash flex min-h-[100dvh] flex-col px-5 pb-10 pt-12">
      <header className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">{t("lookup.kicker")}</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-forest">{t("lookup.headline")}</h1>
        <p className="mt-3 max-w-sm text-base leading-relaxed text-ink/70">{t("lookup.sub")}</p>
      </header>

      <form onSubmit={onSubmit} className="mt-auto space-y-5">
        <LanguageSwitcher />
        <label className="block">
          <span className="sr-only">{t("lookup.placeholder")}</span>
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            inputMode="text"
            autoCapitalize="characters"
            autoComplete="off"
            placeholder={t("lookup.placeholder")}
            className="h-14 w-full rounded-2xl border-0 bg-white px-4 text-lg text-ink shadow-card outline-none ring-1 ring-forest/10 placeholder:text-ink/35 focus:ring-2 focus:ring-forest-leaf"
          />
        </label>
        {error && (
          <p className="text-sm font-medium text-clay">{t(`errors.${error}`)}</p>
        )}
        <button
          type="submit"
          disabled={loading || !value.trim()}
          className="tap h-14 w-full rounded-2xl bg-forest text-lg font-semibold text-white shadow-card disabled:opacity-50"
        >
          {loading ? t("lookup.checking") : t("lookup.button")}
        </button>
        <p className="text-center text-sm text-ink/45">{t("lookup.hint")}</p>
      </form>
    </main>
  );
}
