import { z } from "zod";

export const propertyTypeValidation = z
  .string()
  .min(1, "Selecteer een woningtype");

export const buildYearValidation = z
  .string()
  .min(1, "Selecteer een bouwjaar");

export const energyLabelValidation = z
  .string()
  .min(1, "Selecteer een energielabel");
