"use client";

import { FormWrapper } from "@/components/form-wrapper";
import { Select } from "@/components/select";
import {
  propertyTypeValidation,
  buildYearValidation,
  energyLabelValidation,
} from "./validation";

const propertyTypeOptions = [
  { label: "Appartement", value: "appartement" },
  { label: "Tussenwoning", value: "tussenwoning" },
  { label: "Hoekwoning", value: "hoekwoning" },
  { label: "Twee-onder-een-kap", value: "twee-onder-een-kap" },
  { label: "Vrijstaand", value: "vrijstaand" },
];

const buildYearOptions = [
  { label: "Voor 1950", value: "voor-1950" },
  { label: "1950 – 1970", value: "1950-1970" },
  { label: "1970 – 1990", value: "1970-1990" },
  { label: "1990 – 2010", value: "1990-2010" },
  { label: "Na 2010", value: "na-2010" },
];

const energyLabelOptions = [
  { label: "A of hoger", value: "A" },
  { label: "B", value: "B" },
  { label: "C", value: "C" },
  { label: "D", value: "D" },
  { label: "E of lager", value: "E" },
  { label: "Onbekend", value: "onbekend" },
];

export default function StepWoning() {
  return (
    <FormWrapper>
      <Select
        name="propertyType"
        title="Wat voor type woning heeft u?"
        validation={propertyTypeValidation}
        options={propertyTypeOptions}
        placeholder="Kies een woningtype..."
      />
      <Select
        name="buildYear"
        title="Wanneer is uw woning gebouwd?"
        validation={buildYearValidation}
        options={buildYearOptions}
        placeholder="Kies een bouwperiode..."
      />
      <Select
        name="energyLabel"
        title="Wat is het huidige energielabel?"
        validation={energyLabelValidation}
        options={energyLabelOptions}
        placeholder="Kies een energielabel..."
      />
    </FormWrapper>
  );
}
