import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import ActionCard from "../components/ActionCard.jsx";
import { useReadiness } from "../context/ReadinessContext.jsx";

export default function ActionsScreen() {
  const { t } = useTranslation();
  const { profile, reportAction, toast, setToast } = useReadiness();

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 4000);
    return () => clearTimeout(timer);
  }, [toast, setToast]);

  if (!profile) return null;

  return (
    <div className="space-y-4">
      <header>
        <h1 className="font-display text-2xl text-forest">{t("actions.title")}</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">{t("actions.selfReportNote")}</p>
      </header>

      {toast && (
        <p
          className={`rounded-xl px-3 py-2 text-sm font-medium ${
            toast === "success" ? "bg-forest-mint text-forest" : "bg-clay-soft text-clay"
          }`}
        >
          {t(`actions.${toast}`)}
        </p>
      )}

      <div className="space-y-3">
        {profile.actions.map((action) => (
          <ActionCard key={action.id} action={action} onReport={reportAction} />
        ))}
      </div>
    </div>
  );
}
