import { z } from "zod";

export const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  age: z.coerce.number().min(18, { message: "You must be at least 18." }).max(120, { message: "Please enter a valid age."}),
  surveyDate: z.date({
    required_error: "A date for the survey is required.",
  }),
  satisfaction: z.string({
    required_error: "Please select a satisfaction level.",
  }),
  comments: z.string().max(500, { message: "Comments must not exceed 500 characters." }).optional().default(''),
});
