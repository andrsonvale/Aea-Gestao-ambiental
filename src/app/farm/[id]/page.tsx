import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { SurveyForm } from "@/components/survey-form";
import { StatusIndicator } from "@/components/status-indicator";

// Mock data, in a real app this would be fetched based on the ID.
const farms: { [key: string]: { name: string } } = {
  '1': { name: 'Fazenda Santa Maria' },
  '2': { name: 'Fazenda Boa Esperança' },
  '3': { name: 'Fazenda Água Limpa' },
};

export default function FarmSurveyPage({ params }: { params: { id: string } }) {
  const farm = farms[params.id] || { name: "Fazenda Desconhecida" };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl">
        <div className="mb-8">
             <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4" />
                Voltar para Fazendas
            </Link>
        </div>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">
              Pesquisa: {farm.name}
            </h1>
            <p className="text-muted-foreground mt-2">Crie e envie suas perguntas para esta fazenda.</p>
          </div>
          <StatusIndicator />
        </div>
        <Card className="w-full shadow-lg">
          <CardContent className="pt-6">
            <SurveyForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
