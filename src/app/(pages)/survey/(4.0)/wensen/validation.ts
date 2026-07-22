import { z } from "zod";

export const wishesValidation = z
  .array(z.string())
  .min(1, "Selecteer minimaal één optie");

export const remarksValidation = z.string().optional().default("");
