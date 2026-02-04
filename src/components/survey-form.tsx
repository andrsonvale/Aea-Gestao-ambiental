"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import type { z } from "zod";
import { Loader2, Plus, X } from "lucide-react";
import * as React from "react";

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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useOfflineSync } from "@/contexts/offline-sync-context";
import { syncSubmissions } from "@/app/actions";
import { formSchema } from "@/lib/schema";

type SurveyFormValues = z.infer<typeof formSchema>;

const defaultValues: Partial<SurveyFormValues> = {
  questions: [],
};

export function SurveyForm() {
  const { toast } = useToast();
  const { isOnline, addSubmissionToQueue } = useOfflineSync();
  const [newQuestionText, setNewQuestionText] = React.useState("");

  const form = useForm<SurveyFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "questions",
  });

  const handleAddQuestion = () => {
    if (newQuestionText.trim() === "") {
      toast({
        variant: "destructive",
        title: "Pergunta Vazia",
        description: "Por favor, escreva uma pergunta antes de adicionar.",
      });
      return;
    }
    append({ question: newQuestionText, answer: "" });
    setNewQuestionText("");
  };

  const onSubmit = async (data: SurveyFormValues) => {
    if (!data.questions || data.questions.length === 0) {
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
            title: "Enviado com Sucesso!",
            description: "Suas perguntas e respostas foram enviadas.",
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
        <div className="space-y-2">
          <FormLabel>Nova Pergunta</FormLabel>
          <FormDescription>
            Escreva uma nova pergunta e clique no botão para adicioná-la à lista abaixo.
          </FormDescription>
          <div className="flex items-start gap-2 pt-2">
            <Input
              placeholder="Escreva sua nova pergunta aqui..."
              value={newQuestionText}
              onChange={(e) => setNewQuestionText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddQuestion();
                }
              }}
            />
            <Button
              type="button"
              variant="outline"
              onClick={handleAddQuestion}
              className="shrink-0"
            >
              <Plus className="mr-2 h-4 w-4" />
              Adicionar
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {fields.length > 0 && (
            <div className="space-y-2">
                <FormLabel>Perguntas e Respostas</FormLabel>
                <FormDescription>
                Clique em uma pergunta para abrir e preencher a resposta.
                </FormDescription>
            </div>
          )}
          {fields.length > 0 ? (
            <Accordion type="multiple" className="w-full space-y-2">
              {fields.map((field, index) => (
                <AccordionItem value={`item-${index}`} key={field.id} className="rounded-lg border bg-card text-card-foreground shadow-sm">
                  <div className="flex items-center p-4">
                    <AccordionTrigger className="flex-grow p-0 text-left hover:no-underline">
                      <p className="pr-4">{field.question}</p>
                    </AccordionTrigger>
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
                  <AccordionContent className="px-4">
                    <FormField
                      control={form.control}
                      name={`questions.${index}.answer`}
                      render={({ field }) => (
                        <FormItem className="pt-2 border-t">
                          <FormLabel className="pt-4 block">Resposta</FormLabel>
                          <FormControl className="pt-2">
                            <Textarea
                              placeholder="Escreva sua resposta aqui..."
                              className="resize-y"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
             <div className="text-sm text-muted-foreground text-center py-10 border rounded-lg">
                <p>Nenhuma pergunta adicionada.</p>
                <p className="text-xs">Use o campo acima para criar a primeira pergunta.</p>
            </div>
          )}
        </div>

        <Button type="submit" disabled={form.formState.isSubmitting || fields.length === 0} className="w-full md:w-auto">
          {form.formState.isSubmitting && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}
          Enviar Respostas
        </Button>
      </form>
    </Form>
  );
}
