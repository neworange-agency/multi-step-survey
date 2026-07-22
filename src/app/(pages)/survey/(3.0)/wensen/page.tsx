"use client";

import { FormStepWrapper } from "@/components/form-step-wrapper";
import { CheckboxGroup } from "@/components/checkbox-group";
import { Textarea } from "@/components/textarea";
import { wishesValidation, remarksValidation } from "./validation";

const wensOptions = [
  { label: "Zonnepanelen", value: "zonnepanelen" },
  { label: "Isolatie", value: "isolatie" },
  { label: "Warmtepomp", value: "warmtepomp" },
  { label: "Vloerverwarming", value: "vloerverwarming" },
  { label: "Nieuwe keuken", value: "keuken" },
  { label: "Badkamer renovatie", value: "badkamer" },
];

export default function Step3() {
  return (
    <FormStepWrapper>
      <h2 className="text-lg font-semibold text-zinc-900">Uw wensen</h2>
      <CheckboxGroup
        name="wishes"
        title="Wat wilt u laten doen? (kies minimaal 1)"
        validation={wishesValidation}
        options={wensOptions}
      />
      <Textarea
        name="remarks"
        title="Opmerkingen (optioneel)"
        validation={remarksValidation}
        placeholder="Eventuele opmerkingen..."
      />
    </FormStepWrapper>
  );
}
