import { useTranslation } from "react-i18next";

const TABS = [
  { id: "score", icon: ScoreIcon },
  { id: "actions", icon: ActionsIcon },
  { id: "advisory", icon: AdvisoryIcon },
];

export default function BottomNav({ tab, onChange }) {
  const { t } = useTranslation();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-forest/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <ul className="mx-auto grid max-w-md grid-cols-3">
        {TABS.map(({ id, icon: Icon }) => {
          const active = tab === id;
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onChange(id)}
                className={`tap flex w-full flex-col items-center justify-center gap-1 py-2 text-xs font-semibold ${
                  active ? "text-forest-leaf" : "text-ink/45"
                }`}
              >
                <Icon active={active} />
                {t(`nav.${id}`)}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ScoreIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
      <path d="M12 8v4l2.5 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {active ? <circle cx="12" cy="12" r="2" fill="currentColor" /> : null}
    </svg>
  );
}

function ActionsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 7h14M5 12h14M5 17h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function AdvisoryIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 4c4 3.2 6.5 6.4 6.5 10.2A6.5 6.5 0 0 1 5.5 14.2C5.5 10.4 8 7.2 12 4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
