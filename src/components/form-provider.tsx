"use client";

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

export type StepCondition = {
  field: string;
  values: string[];
};

export type Step = {
  id: string;
  path: string;
  question: string;
  condition?: StepCondition;
};

type FormContextType = {
  steps: Step[];
  activeSteps: Step[];
  currentStep: Step | undefined;
  currentStepIndex: number;
  totalSteps: number;
  formData: Record<string, unknown>;
  isLoaded: boolean;
  updateFormData: (data: Record<string, unknown>) => void;
  goToNext: (newData?: Record<string, unknown>) => void;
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

function isStepActive(
  step: Step,
  formData: Record<string, unknown>
): boolean {
  if (!step.condition) return true;
  const value = formData[step.condition.field];
  const targets = step.condition.values.map((v) => v.toLowerCase());
  if (Array.isArray(value)) {
    return value.some((v) => targets.includes(String(v).toLowerCase()));
  }
  return targets.includes(String(value || "").toLowerCase());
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

  const [formData, setFormData] = useState(loadFromStorage);
  const isLoaded = true;

  const activeSteps = useMemo(
    () => steps.filter((s) => isStepActive(s, formData)),
    [steps, formData]
  );

  const currentStepIndex = activeSteps.findIndex((s) =>
    pathname.endsWith(`/${s.path}`)
  );

  const updateFormData = useCallback((data: Record<string, unknown>) => {
    setFormData((prev) => {
      const next = { ...prev, ...data };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  // Merge the just-submitted data with existing formData so that conditional
  // steps are evaluated against the latest answers. React hasn't re-rendered
  // yet at this point, so without merging we'd navigate based on stale data.
  const goToNext = useCallback(
    (newData?: Record<string, unknown>) => {
      const mergedData = newData ? { ...formData, ...newData } : formData;
      const nextActive = steps.filter((s) => isStepActive(s, mergedData));
      const idx = nextActive.findIndex((s) =>
        pathname.endsWith(`/${s.path}`)
      );
      if (idx < nextActive.length - 1) {
        router.push(`/survey/${nextActive[idx + 1].path}`);
      } else {
        router.push("/result");
      }
    },
    [formData, steps, pathname, router]
  );

  const goToPrevious = useCallback(() => {
    if (currentStepIndex > 0) {
      router.push(`/survey/${activeSteps[currentStepIndex - 1].path}`);
    }
  }, [currentStepIndex, activeSteps, router]);

  return (
    <FormContext.Provider
      value={{
        steps,
        activeSteps,
        currentStep: activeSteps[currentStepIndex],
        currentStepIndex,
        totalSteps: activeSteps.length,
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
