import { z } from "zod";

export const financingMethodValidation = z
  .string()
  .min(1, "Selecteer een financieringsmethode");

export const timelineValidation = z
  .string()
  .min(1, "Selecteer een planning");
