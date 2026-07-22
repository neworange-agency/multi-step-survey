import { z } from "zod";

export const addressValidation = z.string().min(1, "Adres is verplicht");

export const zipcodeValidation = z
  .string()
  .regex(/^\d{4}\s?[A-Za-z]{2}$/, "Ongeldige postcode (bijv. 1234 AB)");

export const cityValidation = z.string().min(1, "Plaats is verplicht");
