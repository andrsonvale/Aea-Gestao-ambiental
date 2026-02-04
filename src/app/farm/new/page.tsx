"use client"

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';


export default function NewFarmPage() {
    const router = useRouter();
    const { toast } = useToast();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // In a real app, you would save this data to a database.
        toast({
            title: "Fazenda Cadastrada!",
            description: "A nova fazenda foi cadastrada com sucesso.",
        });
        router.push('/');
    }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-lg">
         <div className="mb-8">
             <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4" />
                Voltar para Fazendas
            </Link>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Cadastrar Nova Fazenda</CardTitle>
            <CardDescription>
              Preencha as informações abaixo para adicionar uma nova fazenda.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="farm-name">Nome da Fazenda</Label>
                    <Input id="farm-name" placeholder="Ex: Fazenda Santa Maria" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="farm-location">Localização</Label>
                    <Input id="farm-location" placeholder="Ex: Goiás, BR" required />
                </div>
            </CardContent>
            <CardFooter>
                 <Button type="submit" className="w-full">Salvar Fazenda</Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </main>
  );
}
