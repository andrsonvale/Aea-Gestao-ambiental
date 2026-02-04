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
              Pesquisa Offline-First
            </h1>
            <p className="text-muted-foreground mt-2">Seus dados estão seguros, online ou offline.</p>
          </div>
          <StatusIndicator />
        </div>
        <Card className="w-full shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Feedback do Cliente</CardTitle>
            <CardDescription>Por favor, preencha o formulário abaixo para nos ajudar a melhorar.</CardDescription>
          </CardHeader>
          <CardContent>
            <SurveyForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
