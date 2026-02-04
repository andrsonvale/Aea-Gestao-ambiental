import { z } from "zod";

export const formSchema = z.object({
  questions: z.array(z.object({
    question: z.string().min(1, { message: "A pergunta não pode estar vazia." }),
    answer: z.string().min(1, { message: "A resposta não pode estar vazia." }),
  })).optional(),
});
