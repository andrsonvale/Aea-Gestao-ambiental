import { z } from "zod";

export const formSchema = z.object({
  name: z.string().min(2, { message: "O nome deve ter pelo menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
  age: z.coerce.number().min(18, { message: "Você deve ter pelo menos 18 anos." }).max(120, { message: "Por favor, insira uma idade válida."}),
  surveyDate: z.date({
    required_error: "A data da pesquisa é obrigatória.",
  }),
  productQuality: z.string({
    required_error: "Por favor, selecione um nível de satisfação.",
  }),
  supportRating: z.string({
    required_error: "Por favor, selecione um nível de satisfação.",
  }),
  featureRequest: z.string().max(500, { message: "Os comentários não devem exceder 500 caracteres." }).optional().default(''),
  additionalQuestions: z.array(z.object({
    text: z.string().min(1, { message: "Este campo não pode estar vazio." })
  })).optional(),
});
