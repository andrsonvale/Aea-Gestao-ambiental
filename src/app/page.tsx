import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { ChevronRight, PlusCircle } from 'lucide-react';

const farms = [
  { id: '1', name: 'Fazenda Santa Maria', location: 'Goiás, BR' },
  { id: '2', name: 'Fazenda Boa Esperança', location: 'Minas Gerais, BR' },
  { id: '3', name: 'Fazenda Água Limpa', location: 'São Paulo, BR' },
];

export default function Home() {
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
          <Link href="/farm/new">
            <Button>
              <PlusCircle className="mr-2" />
              Cadastrar Fazenda
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          {farms.map((farm) => (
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
        </div>
      </div>
    </main>
  );
}
