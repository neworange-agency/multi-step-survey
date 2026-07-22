import { z } from "zod";

export const parkingValidation = z
  .string()
  .min(1, "Selecteer een parkeeroptie");

export const neighborhoodValidation = z
  .string()
  .min(1, "Selecteer een type buurt");
