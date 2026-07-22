"use client";

import { FormWrapper } from "@/components/form-wrapper";
import { Select } from "@/components/select";
import { financingMethodValidation, timelineValidation } from "./validation";

const financingOptions = [
  { label: "Eigen middelen", value: "eigen" },
  { label: "Hypotheek verhogen", value: "hypotheek" },
  { label: "Persoonlijke lening", value: "lening" },
  { label: "Combinatie", value: "combinatie" },
  { label: "Weet ik nog niet", value: "onbekend" },
];

const timelineOptions = [
  { label: "Binnen 3 maanden", value: "0-3" },
  { label: "3 – 6 maanden", value: "3-6" },
  { label: "6 – 12 maanden", value: "6-12" },
  { label: "Meer dan een jaar", value: "12+" },
];

export default function StepFinanciering() {
  return (
    <FormWrapper>
      <Select
        name="financingMethod"
        title="Hoe wilt u de verbouwing financieren?"
        validation={financingMethodValidation}
        options={financingOptions}
        placeholder="Kies een methode..."
      />
      <Select
        name="timeline"
        title="Wanneer wilt u starten?"
        validation={timelineValidation}
        options={timelineOptions}
        placeholder="Kies een planning..."
      />
    </FormWrapper>
  );
}
