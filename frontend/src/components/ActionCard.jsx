import { useTranslation } from "react-i18next";

export default function ActionCard({ action, onReport }) {
  const { t } = useTranslation();
  const locked = action.verified || action.selfReported;

  return (
    <article className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-card">
      <button
        type="button"
        disabled={locked}
        onClick={() => onReport(action.id)}
        aria-pressed={locked}
        className={`tap mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 ${
          action.verified
            ? "border-forest-leaf bg-forest-leaf text-white"
            : action.selfReported
              ? "border-gold bg-gold-soft text-gold"
              : "border-forest/25 bg-cream"
        }`}
      >
        {(action.verified || action.selfReported) && (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>
      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold text-ink">{action.text}</p>
        <p className="mt-1 text-sm font-medium text-ink/55">
          {action.verified
            ? t("actions.verified")
            : action.selfReported
              ? t("actions.reported")
              : t("actions.report")}
        </p>
      </div>
    </article>
  );
}
