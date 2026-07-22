"use client";

import { type ReactNode, useEffect } from "react";
import {
  useForm,
  FormProvider as HookFormProvider,
  type FieldValues,
} from "react-hook-form";
import { Progress } from "@base-ui/react/progress";
import { useFormSurvey } from "./form-provider";
import clsx from "clsx";

export function FormWrapper({ children }: { children: ReactNode }) {
  const {
    currentStep,
    currentStepIndex,
    totalSteps,
    formData,
    isLoaded,
    updateFormData,
    goToNext,
    goToPrevious,
  } = useFormSurvey();

  const progress = ((currentStepIndex + 1) / totalSteps) * 100;
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;

  const methods = useForm<FieldValues>({
    defaultValues: {},
    mode: "onSubmit",
  });

  // Reset form with persisted data once loaded from localStorage
  useEffect(() => {
    if (isLoaded) {
      methods.reset(formData);
    }
  }, [isLoaded, formData, methods]);

  const onSubmit = methods.handleSubmit((data) => {
    updateFormData(data);
    goToNext();
  });

  const handlePrevious = () => {
    // Save current data without validation
    const currentValues = methods.getValues();
    updateFormData(currentValues);
    goToPrevious();
  };

  return (
    <HookFormProvider {...methods}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
        {/* Progress bar */}
        <Progress.Root
          value={progress}
          className="grid grid-cols-2 gap-y-2"
        >
          <Progress.Label className="text-sm text-zinc-500">
            Stap {currentStepIndex + 1} van {totalSteps}
          </Progress.Label>
          <Progress.Value className="text-right text-sm text-zinc-500" />
          <Progress.Track className="col-span-2 h-2 overflow-hidden rounded-full bg-zinc-200">
            <Progress.Indicator className="h-full rounded-full bg-blue-600 transition-[width] duration-300" />
          </Progress.Track>
        </Progress.Root>

        {/* Question title */}
        {currentStep && (
          <h2 className="text-lg font-semibold text-zinc-900">
            {currentStep.question}
          </h2>
        )}

        {/* Form fields */}
        <div className="flex flex-col gap-6">{children}</div>

        {/* Navigation buttons */}
        <div className="flex justify-between pt-4">
          <button
            type="button"
            onClick={handlePrevious}
            className={clsx(
              "rounded-lg border border-zinc-300 px-6 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50",
              isFirstStep && "invisible"
            )}
          >
            Vorige
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            {isLastStep ? "Versturen" : "Volgende"}
          </button>
        </div>
      </form>
    </HookFormProvider>
  );
}
