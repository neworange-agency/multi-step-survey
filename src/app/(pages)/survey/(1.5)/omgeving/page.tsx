"use client";

import { FormWrapper } from "@/components/form-wrapper";
import { Select } from "@/components/select";
import { parkingValidation, neighborhoodValidation } from "./validation";

const parkingOptions = [
  { label: "Eigen oprit / garage", value: "eigen" },
  { label: "Parkeervergunning op straat", value: "vergunning" },
  { label: "Betaald parkeren", value: "betaald" },
  { label: "Geen auto", value: "geen-auto" },
];

const neighborhoodOptions = [
  { label: "Binnenstad", value: "binnenstad" },
  { label: "Stadsrand", value: "stadsrand" },
  { label: "Woonwijk", value: "woonwijk" },
  { label: "Nieuwbouwwijk", value: "nieuwbouw" },
];

export default function StepOmgeving() {
  return (
    <FormWrapper>
      <Select
        name="parking"
        title="Hoe is de parkeersituatie?"
        validation={parkingValidation}
        options={parkingOptions}
        placeholder="Kies een optie..."
      />
      <Select
        name="neighborhood"
        title="In wat voor buurt woont u?"
        validation={neighborhoodValidation}
        options={neighborhoodOptions}
        placeholder="Kies een type buurt..."
      />
    </FormWrapper>
  );
}
