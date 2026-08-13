import { useTranslation } from "react-i18next";
import { useReadiness } from "../context/ReadinessContext.jsx";

export default function AdvisoryScreen() {
  const { t } = useTranslation();
  const { profile } = useReadiness();

  if (!profile) return null;

  return (
    <div className="space-y-4">
      <header>
        <h1 className="font-display text-2xl text-forest">{t("advisory.title")}</h1>
        <p className="mt-2 text-sm text-ink/70">{t("advisory.zoneHint")}</p>
      </header>

      <section className="rounded-[28px] bg-forest p-5 text-white shadow-card">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M12 4c4 3.2 6.5 6.4 6.5 10.2A6.5 6.5 0 0 1 5.5 14.2C5.5 10.4 8 7.2 12 4Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        </div>
        <p className="text-lg leading-relaxed">{profile.climateAdvisory}</p>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-card">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-forest/55">
          {t("advisory.disbursement")}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-ink/80">
          {profile.disbursementEligible ? t("advisory.eligible") : t("advisory.notEligible")}
        </p>
      </section>
    </div>
  );
}
