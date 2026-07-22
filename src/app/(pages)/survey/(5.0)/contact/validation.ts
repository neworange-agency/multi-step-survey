import { z } from "zod";

export const nameValidation = z.string().min(1, "Naam is verplicht");

export const emailValidation = z.string().email("Ongeldig e-mailadres");

export const phoneValidation = z.string().optional().default("");

export const termsValidation = z.literal(true, {
  message: "U moet akkoord gaan met de voorwaarden",
});
