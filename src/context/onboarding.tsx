import { completedOnboardingSetting, getSettingValue } from "@/lib/settings";
import { SplashScreen } from "expo-router";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

type OnboardingContextValue = {
  onboardingCompleted: boolean;
  setOnboardingCompleted: (completed: boolean) => void;
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export default function OnboardingProvider({ children }: { children: ReactNode }) {
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function loadOnboardingStatus() {
      const completed = await getSettingValue(completedOnboardingSetting)

      if (completed == "true") {
        setOnboardingCompleted(true);
      } else {
        setOnboardingCompleted(false);
      }
      setReady(true);
    }

    loadOnboardingStatus();
  }, []);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;

  return (
    <OnboardingContext.Provider value={{
      onboardingCompleted: onboardingCompleted,
      setOnboardingCompleted: setOnboardingCompleted
    }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export const useOnboardingContext = () => {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error("Must use useOnboardingContext inside the context");
  return ctx;
};