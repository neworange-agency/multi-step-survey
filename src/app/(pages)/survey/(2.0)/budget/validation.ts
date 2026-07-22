import { z } from "zod";

export const budgetValidation = z.string().min(1, "Selecteer een budget");
