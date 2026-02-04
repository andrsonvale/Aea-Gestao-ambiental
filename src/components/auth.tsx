'use client';

import { useUser, useAuth } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn } from 'lucide-react';

export function Auth({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleLogin = () => {
    initiateAnonymousSignIn(auth);
  };

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Carregando...</p>
      </div>
    );
  }

  if (!user) {
    return (
        <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-md">
                <Card>
                    <CardHeader className="text-center">
                        <CardTitle>A&A GESTÃO AMBIENTAL</CardTitle>
                        <CardDescription>Faça login para continuar</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={handleLogin} className="w-full">
                            <LogIn className="mr-2" />
                            Entrar como Anônimo
                        </Button>
                    </CardContent>
                </Card>
            </div>
      </main>
    );
  }

  return <>{children}</>;
}
