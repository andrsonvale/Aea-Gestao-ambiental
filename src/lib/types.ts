import { z } from "zod";
import { formSchema } from "@/lib/schema";

export type SurveyFormValues = z.infer<typeof formSchema>;
