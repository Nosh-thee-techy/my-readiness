import { useTranslation } from "react-i18next";

export default function StrengthsGaps({ strengths, gaps }) {
  const { t } = useTranslation();

  return (
    <section className="grid gap-3">
      <SignalList title={t("score.strengths")} items={strengths} tone="help" />
      <SignalList title={t("score.gaps")} items={gaps} tone="gap" />
    </section>
  );
}

function SignalList({ title, items, tone }) {
  const isHelp = tone === "help";
  return (
    <div className={`rounded-2xl p-4 ${isHelp ? "bg-forest-mint" : "bg-clay-soft"}`}>
      <h2 className={`text-sm font-semibold ${isHelp ? "text-forest-leaf" : "text-clay"}`}>{title}</h2>
      <ul className="mt-2 space-y-1.5">
        {(items || []).map((item) => (
          <li key={item} className="text-base font-medium text-ink">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
