import { useTranslation } from "react-i18next";
import { persistLocale } from "../i18n/index.js";

const LOCALES = [
  { id: "en", label: "English" },
  { id: "sw", label: "Kiswahili" },
];

export default function LanguageSwitcher({ compact = false }) {
  const { i18n, t } = useTranslation();

  return (
    <div className={compact ? "" : "w-full"}>
      {!compact && (
        <p className="mb-2 text-sm font-medium text-forest/70">{t("lookup.language")}</p>
      )}
      <div className="flex gap-2">
        {LOCALES.map((locale) => {
          const active = i18n.language.startsWith(locale.id);
          return (
            <button
              key={locale.id}
              type="button"
              onClick={() => persistLocale(locale.id)}
              className={`tap flex-1 rounded-full px-3 text-sm font-semibold ${
                active ? "bg-forest text-white" : "bg-white text-forest ring-1 ring-forest/15"
              }`}
            >
              {locale.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
