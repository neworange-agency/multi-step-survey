"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

export type Step = { id: string; path: string };

type FormContextType = {
  steps: Step[];
  currentStepIndex: number;
  totalSteps: number;
  formData: Record<string, unknown>;
  isLoaded: boolean;
  updateFormData: (data: Record<string, unknown>) => void;
  goToNext: () => void;
  goToPrevious: () => void;
};

const STORAGE_KEY = "multi-step-survey-data";

const FormContext = createContext<FormContextType | null>(null);

export function useFormSurvey() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("useFormSurvey must be used within FormProvider");
  return ctx;
}

function loadFromStorage(): Record<string, unknown> {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function FormProvider({
  steps,
  children,
}: {
  steps: Step[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const currentStepIndex = steps.findIndex((s) =>
    pathname.endsWith(`/${s.path}`)
  );

  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setFormData(loadFromStorage());
    setIsLoaded(true);
  }, []);

  const updateFormData = useCallback((data: Record<string, unknown>) => {
    setFormData((prev) => {
      const next = { ...prev, ...data };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const goToNext = useCallback(() => {
    if (currentStepIndex < steps.length - 1) {
      router.push(`/survey/${steps[currentStepIndex + 1].path}`);
    } else {
      router.push("/result");
    }
  }, [currentStepIndex, steps, router]);

  const goToPrevious = useCallback(() => {
    if (currentStepIndex > 0) {
      router.push(`/survey/${steps[currentStepIndex - 1].path}`);
    }
  }, [currentStepIndex, steps, router]);

  return (
    <FormContext.Provider
      value={{
        steps,
        currentStepIndex,
        totalSteps: steps.length,
        formData,
        isLoaded,
        updateFormData,
        goToNext,
        goToPrevious,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}
