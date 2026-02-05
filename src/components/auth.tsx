'use client';

import React, { useEffect } from 'react';
import { useUser, useAuth } from '@/firebase';
import { signInAnonymously } from 'firebase/auth';

export function Auth({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  useEffect(() => {
    // When auth is initialized and we confirm there's no user, sign in anonymously.
    if (auth && !user && !isUserLoading) {
      signInAnonymously(auth).catch((error) => {
        console.error("Anonymous sign-in error:", error);
        // Optionally handle the error, e.g., show a message to the user
      });
    }
  }, [auth, user, isUserLoading]);

  // While checking for user or signing in, show a loading indicator.
  if (isUserLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Carregando...</p>
      </div>
    );
  }

  // Once we have a user (anonymous or otherwise), render the app.
  return <>{children}</>;
}
