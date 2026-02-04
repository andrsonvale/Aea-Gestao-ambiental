import { z } from "zod";

export const formSchema = z.object({
  additionalQuestions: z.array(z.object({
    text: z.string().min(1, { message: "Este campo não pode estar vazio." })
  })).optional(),
});
