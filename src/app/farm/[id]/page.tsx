'use client'; // Needs to be a client component for hooks

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { SurveyForm } from "@/components/survey-form";
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase'; // new imports
import { doc } from 'firebase/firestore'; // new import

export default function FarmSurveyPage({ params }: { params: { id: string } }) {
  const { user } = useUser();
  const firestore = useFirestore();

  const farmDocRef = useMemoFirebase(() => {
      if (!user) return null;
      return doc(firestore, 'users', user.uid, 'farms', params.id);
  }, [firestore, user, params.id]);

  const { data: farm, isLoading } = useDoc<{name: string}>(farmDocRef);

  if (isLoading) {
      return <div className="flex items-center justify-center min-h-screen"><p>Carregando fazenda...</p></div>
  }

  if (!farm) {
      return <div className="flex items-center justify-center min-h-screen"><p>Fazenda não encontrada.</p></div>
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl">
        <div className="mb-8">
             <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4" />
                Voltar
            </Link>
        </div>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">
              Pesquisa: {farm.name}
            </h1>
            <p className="text-muted-foreground mt-2">Crie e envie suas perguntas para esta fazenda.</p>
          </div>
          {/* StatusIndicator removed */}
        </div>
        <Card className="w-full shadow-lg">
          <CardContent className="pt-6">
            <SurveyForm farmId={params.id} />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
