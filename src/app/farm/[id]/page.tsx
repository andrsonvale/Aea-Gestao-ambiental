'use client'; 

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SurveyForm } from "@/components/survey-form";
import { useUser, useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import { doc, collection, orderBy, query } from 'firebase/firestore';
import { Separator } from '@/components/ui/separator';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { Timestamp } from 'firebase/firestore';

interface Survey {
    submittedAt: Timestamp;
    questions: { question: string; answer: string }[];
}

export default function FarmSurveyPage() {
  const params = useParams();
  const id = params.id as string;
  const { user } = useUser();
  const firestore = useFirestore();

  const farmDocRef = useMemoFirebase(() => {
      if (!user || !id) return null;
      return doc(firestore, 'users', user.uid, 'farms', id);
  }, [firestore, user, id]);

  const { data: farm, isLoading: isLoadingFarm } = useDoc<{name: string}>(farmDocRef);

  const surveysQuery = useMemoFirebase(() => {
    if (!user || !id) return null;
    const surveysCollection = collection(firestore, 'users', user.uid, 'farms', id, 'surveys');
    return query(surveysCollection, orderBy('submittedAt', 'desc'));
  }, [firestore, user, id]);

  const { data: surveys, isLoading: isLoadingSurveys } = useCollection<Survey>(surveysQuery);

  if (isLoadingFarm || !id) {
      return <div className="flex items-center justify-center min-h-screen"><p>Carregando fazenda...</p></div>
  }

  if (!farm) {
      return <div className="flex items-center justify-center min-h-screen"><p>Fazenda não encontrada.</p></div>
  }

  return (
    <main className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8">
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
            <p className="text-muted-foreground mt-2">Crie e envie novas pesquisas e veja o histórico.</p>
          </div>
        </div>
        
        <Card className="w-full shadow-lg mb-8">
            <CardHeader>
                <CardTitle>Criar Nova Pesquisa</CardTitle>
                <CardDescription>Adicione perguntas e respostas para registrar uma nova pesquisa.</CardDescription>
            </CardHeader>
            <CardContent>
                <SurveyForm farmId={id} />
            </CardContent>
        </Card>

        <Separator className="my-12" />

        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold">Histórico de Pesquisas</h2>
                <p className="text-muted-foreground mt-2">Veja todas as pesquisas já enviadas para esta fazenda.</p>
            </div>

            {isLoadingSurveys && <p>Carregando pesquisas...</p>}

            {surveys && surveys.length > 0 ? (
                <div className="space-y-6">
                    {surveys.map((survey) => (
                        <Card key={survey.id}>
                            <CardHeader>
                                <CardTitle className="text-lg">Pesquisa de {format(survey.submittedAt.toDate(), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-4">
                                    {survey.questions.map((item, index) => (
                                        <li key={index} className="p-4 border rounded-lg bg-muted/20">
                                            <p className="font-semibold text-primary">{item.question}</p>
                                            <p className="text-foreground mt-2">{item.answer}</p>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : !isLoadingSurveys && (
                 <div className="text-center text-muted-foreground py-16 border rounded-lg bg-card">
                    <p>Nenhuma pesquisa enviada.</p>
                    <p className="text-sm">Use o formulário acima para criar a primeira.</p>
                </div>
            )}
        </div>

      </div>
    </main>
  );
}
