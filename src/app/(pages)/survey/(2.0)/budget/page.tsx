"use client";

import { FormStepWrapper } from "@/components/form-step-wrapper";
import { Select } from "@/components/select";
import { budgetValidation } from "./validation";

const budgetOptions = [
  { label: "< €10.000", value: "< 10000" },
  { label: "€10.000 – €25.000", value: "10000-25000" },
  { label: "€25.000 – €50.000", value: "25000-50000" },
  { label: "€50.000 – €100.000", value: "50000-100000" },
  { label: "> €100.000", value: "> 100000" },
];

export default function Step2() {
  return (
    <FormStepWrapper>
      <h2 className="text-lg font-semibold text-zinc-900">Budget</h2>
      <Select
        name="budget"
        title="Wat is uw budget?"
        validation={budgetValidation}
        options={budgetOptions}
        placeholder="Kies een budget..."
      />
    </FormStepWrapper>
  );
}
