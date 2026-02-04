'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { ChevronRight, PlusCircle, LogOut } from 'lucide-react';
import { Auth } from '@/components/auth';
import { useUser, useAuth, useCollection, useMemoFirebase, useFirestore } from '@/firebase';
import { collection } from 'firebase/firestore';

function Dashboard() {
  const { user } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();

  const farmsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'users', user.uid, 'farms');
  }, [firestore, user]);

  const { data: farms, isLoading } = useCollection<{name: string, location: string}>(farmsQuery);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">
              A&A GESTÃO AMBIENTAL
            </h1>
            <p className="text-muted-foreground mt-2">
              Gerencie as pesquisas de suas fazendas.
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/farm/new">
              <Button>
                <PlusCircle className="mr-2" />
                Cadastrar Fazenda
              </Button>
            </Link>
            <Button variant="outline" onClick={() => auth.signOut()}>
                <LogOut className="mr-2" />
                Sair
            </Button>
          </div>
        </div>

        {isLoading && <p>Carregando fazendas...</p>}

        <div className="space-y-4">
          {farms && farms.map((farm) => (
            <Link href={`/farm/${farm.id}`} key={farm.id} className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="flex items-center justify-between p-6">
                  <div>
                    <CardTitle className="text-xl">{farm.name}</CardTitle>
                    <CardDescription>{farm.location}</CardDescription>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </CardContent>
              </Card>
            </Link>
          ))}
          {farms && farms.length === 0 && !isLoading && (
            <div className="text-center text-muted-foreground py-10 border rounded-lg">
                <p>Nenhuma fazenda cadastrada.</p>
                <p className="text-xs">Clique em "Cadastrar Fazenda" para começar.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function Home() {
    return (
        <Auth>
            <Dashboard />
        </Auth>
    )
}
