import { useTranslation } from "react-i18next";
import BandBadge from "../components/BandBadge.jsx";
import ScoreGauge from "../components/ScoreGauge.jsx";
import VoiceGreeting from "../components/VoiceGreeting.jsx";
import { useReadiness } from "../context/ReadinessContext.jsx";
import StrengthsGaps from "./StrengthsGaps.jsx";

export default function ScoreScreen() {
  const { t, i18n } = useTranslation();
  const { profile, fromCache, reset } = useReadiness();

  if (!profile) return null;

  return (
    <div className="space-y-5">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-forest/60">{profile.memberNumber}</p>
          <h1 className="font-display text-2xl text-forest">{profile.farmerName}</h1>
        </div>
        <button type="button" onClick={reset} className="text-sm font-semibold text-forest-leaf">
          {t("score.changeFarmer")}
        </button>
      </header>

      {fromCache && (
        <p className="rounded-xl bg-gold-soft px-3 py-2 text-sm font-medium text-[#8A6D2A]">
          {t("score.offline")}
        </p>
      )}

      <section className="rounded-[28px] bg-white px-4 py-6 shadow-card">
        <p className="text-center text-sm font-medium text-ink/50">{t("score.yourScore")}</p>
        <ScoreGauge score={profile.score} bandKey={profile.bandKey} />
        <div className="mt-2 flex justify-center">
          <BandBadge bandKey={profile.bandKey} label={profile.band} />
        </div>
      </section>

      <VoiceGreeting text={profile.voiceGreetingText} locale={i18n.language} />

      <section className="rounded-2xl bg-white p-4 shadow-card">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-forest/55">{t("score.why")}</h2>
        <p className="mt-2 text-base leading-relaxed text-ink/80">{profile.why}</p>
      </section>

      <StrengthsGaps strengths={profile.strengths} gaps={profile.gaps} />
    </div>
  );
}
