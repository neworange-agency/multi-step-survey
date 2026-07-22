"use client";

import { FormStepWrapper } from "@/components/form-step-wrapper";
import { Input } from "@/components/input";
import { Checkbox } from "@/components/checkbox";
import {
  nameValidation,
  emailValidation,
  phoneValidation,
  termsValidation,
} from "./validation";

export default function Step4() {
  return (
    <FormStepWrapper>
      <h2 className="text-lg font-semibold text-zinc-900">Contactgegevens</h2>
      <Input
        name="name"
        title="Naam"
        validation={nameValidation}
        placeholder="Jan Jansen"
      />
      <Input
        name="email"
        title="E-mailadres"
        validation={emailValidation}
        placeholder="jan@voorbeeld.nl"
        type="email"
      />
      <Input
        name="phone"
        title="Telefoonnummer (optioneel)"
        validation={phoneValidation}
        placeholder="06-12345678"
        type="tel"
      />
      <Checkbox
        name="terms"
        title="Ik ga akkoord met de algemene voorwaarden"
        validation={termsValidation}
      />
    </FormStepWrapper>
  );
}
