import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SurveyForm } from "@/components/survey-form";
import { StatusIndicator } from "@/components/status-indicator";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">
              Criador de Perguntas Dinâmico
            </h1>
            <p className="text-muted-foreground mt-2">Adicione e envie suas perguntas de forma fácil, mesmo offline.</p>
          </div>
          <StatusIndicator />
        </div>
        <Card className="w-full shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Crie Suas Perguntas</CardTitle>
            <CardDescription>Adicione quantos campos de pergunta forem necessários.</CardDescription>
          </CardHeader>
          <CardContent>
            <SurveyForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
