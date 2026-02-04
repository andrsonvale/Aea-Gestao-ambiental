"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import type { z } from "zod";
import { Loader2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useOfflineSync } from "@/contexts/offline-sync-context";
import { syncSubmissions } from "@/app/actions";
import { formSchema } from "@/lib/schema";

type SurveyFormValues = z.infer<typeof formSchema>;

const defaultValues: Partial<SurveyFormValues> = {
  additionalQuestions: [],
};

export function SurveyForm() {
  const { toast } = useToast();
  const { isOnline, addSubmissionToQueue } = useOfflineSync();

  const form = useForm<SurveyFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "additionalQuestions",
  });

  const onSubmit = async (data: SurveyFormValues) => {
    if (!data.additionalQuestions || data.additionalQuestions.length === 0) {
      toast({
          variant: "destructive",
          title: "Nenhuma pergunta",
          description: "Adicione pelo menos uma pergunta antes de enviar.",
      });
      return;
    }

    if (isOnline) {
      try {
        const result = await syncSubmissions([data]);
        if (result.success) {
          toast({
            title: "Perguntas Enviadas!",
            description: "Suas perguntas foram enviadas com sucesso.",
          });
          form.reset(defaultValues);
        } else {
          throw new Error(result.message);
        }
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Falha no Envio",
          description: error instanceof Error ? error.message : "Ocorreu um erro desconhecido.",
        });
      }
    } else {
      addSubmissionToQueue(data);
      form.reset(defaultValues);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-4 rounded-lg border p-4">
          <div className="space-y-1">
            <FormLabel>Perguntas ou Comentários Adicionais</FormLabel>
            <FormDescription>
              Use o botão abaixo para adicionar mais perguntas ou comentários.
            </FormDescription>
          </div>
          <div className="space-y-2">
            {fields.map((field, index) => (
              <FormField
                control={form.control}
                key={field.id}
                name={`additionalQuestions.${index}.text`}
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-start gap-2">
                      <FormControl>
                        <Textarea
                          placeholder="Escreva sua pergunta ou comentário aqui..."
                          className="resize-y"
                          {...field}
                        />
                      </FormControl>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => remove(index)}
                        className="shrink-0"
                      >
                        <X className="h-4 w-4" />
                        <span className="sr-only">Remover pergunta</span>
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append({ text: "" })}
          >
            Adicionar Campo
          </Button>
        </div>

        <Button type="submit" disabled={form.formState.isSubmitting} className="w-full md:w-auto">
          {form.formState.isSubmitting && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}
          Enviar Perguntas
        </Button>
      </form>
    </Form>
  );
}
