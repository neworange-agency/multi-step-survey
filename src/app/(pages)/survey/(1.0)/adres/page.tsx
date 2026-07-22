"use client";

import { FormWrapper } from "@/components/form-wrapper";
import { Input } from "@/components/input";
import {
  addressValidation,
  zipcodeValidation,
  cityValidation,
} from "./validation";

export default function Step1() {
  return (
    <FormWrapper>
      <h2 className="text-lg font-semibold text-zinc-900">Adresgegevens</h2>
      <Input
        name="address"
        title="Adres"
        validation={addressValidation}
        placeholder="Keizersgracht 1"
      />
      <Input
        name="zipcode"
        title="Postcode"
        validation={zipcodeValidation}
        placeholder="1234 AB"
      />
      <Input
        name="city"
        title="Plaats"
        validation={cityValidation}
        placeholder="Amsterdam"
      />
    </FormWrapper>
  );
}
