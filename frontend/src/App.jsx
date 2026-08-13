import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import BottomNav from "./components/BottomNav.jsx";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import { ScoreSkeleton } from "./components/Skeleton.jsx";
import { useReadiness } from "./context/ReadinessContext.jsx";
import ActionsScreen from "./screens/ActionsScreen.jsx";
import AdvisoryScreen from "./screens/AdvisoryScreen.jsx";
import LookupScreen from "./screens/LookupScreen.jsx";
import ScoreScreen from "./screens/ScoreScreen.jsx";

export default function App() {
  const { i18n } = useTranslation();
  const { profile, tab, setTab, loading, lookup, lookupFarmer } = useReadiness();

  useEffect(() => {
    if (lookup && profile) {
      lookupFarmer(lookup);
    }
  }, [i18n.language]);

  if (!profile && !loading) {
    return <LookupScreen />;
  }

  return (
    <div className="leaf-wash min-h-[100dvh]">
      <div className="mx-auto max-w-md px-5 pb-28 pt-6">
        <div className="mb-5 flex justify-end">
          <div className="w-56">
            <LanguageSwitcher compact />
          </div>
        </div>
        {loading && !profile ? (
          <ScoreSkeleton />
        ) : (
          <>
            {tab === "score" && <ScoreScreen />}
            {tab === "actions" && <ActionsScreen />}
            {tab === "advisory" && <AdvisoryScreen />}
          </>
        )}
      </div>
      <BottomNav tab={tab} onChange={setTab} />
    </div>
  );
}
