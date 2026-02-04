"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import type { z } from "zod";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon, Loader2, X } from "lucide-react";

import { cn } from "@/lib/utils";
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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { useOfflineSync } from "@/contexts/offline-sync-context";
import { syncSubmissions } from "@/app/actions";
import { formSchema } from "@/lib/schema";

type SurveyFormValues = z.infer<typeof formSchema>;

const defaultValues: Partial<SurveyFormValues> = {
  name: "",
  email: "",
  featureRequest: "",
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
    if (isOnline) {
      try {
        const serializableData = { ...data, surveyDate: data.surveyDate.toISOString() };
        const result = await syncSubmissions([serializableData]);
        if (result.success) {
          toast({
            title: "Pesquisa Enviada!",
            description: "Sua pesquisa foi enviada com sucesso.",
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome Completo</FormLabel>
                <FormControl>
                  <Input placeholder="João da Silva" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="joao.silva@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Idade</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="25" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="surveyDate"
            render={({ field }) => (
              <FormItem className="flex flex-col pt-2">
                <FormLabel>Data da Pesquisa</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP", { locale: ptBR })
                        ) : (
                          <span>Escolha uma data</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date > new Date() || date < new Date("1900-01-01")
                      }
                      initialFocus
                      locale={ptBR}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="productQuality"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Qualidade do Produto</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um nível de satisfação" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="very-satisfied">Muito Satisfeito</SelectItem>
                  <SelectItem value="satisfied">Satisfeito</SelectItem>
                  <SelectItem value="neutral">Neutro</SelectItem>
                  <SelectItem value="dissatisfied">Insatisfeito</SelectItem>
                  <SelectItem value="very-dissatisfied">Muito Insatisfeito</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="supportRating"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Avaliação do Suporte</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um nível de satisfação" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="very-satisfied">Muito Satisfeito</SelectItem>
                  <SelectItem value="satisfied">Satisfeito</SelectItem>
                  <SelectItem value="neutral">Neutro</SelectItem>
                  <SelectItem value="dissatisfied">Insatisfeito</SelectItem>
                  <SelectItem value="very-dissatisfied">Muito Insatisfeito</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="featureRequest"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Sugestão de Funcionalidade</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Que funcionalidade você gostaria de ver melhorada ou adicionada?"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Seu feedback é valioso para nós.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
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
          Enviar Pesquisa
        </Button>
      </form>
    </Form>
  );
}
