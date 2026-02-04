"use client";

import React, { useState, useEffect, useCallback, createContext, useContext } from "react";
import { useToast } from "@/hooks/use-toast";
import * as offlineStore from "@/lib/offline-store";
import { syncSubmissions } from "@/app/actions";
import type { SurveyFormValues } from "@/lib/types";

interface OfflineSyncContextType {
  isOnline: boolean;
  pendingCount: number;
  addSubmissionToQueue: (data: SurveyFormValues) => void;
}

const OfflineSyncContext = createContext<OfflineSyncContextType | undefined>(undefined);

export function OfflineSyncProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [isOnline, setIsOnline] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsOnline(navigator.onLine);
      setPendingCount(offlineStore.getPendingSubmissions().length);
    }
  }, []);

  const syncData = useCallback(async () => {
    const pending = offlineStore.getPendingSubmissions();
    if (pending.length === 0) {
      return;
    }

    toast({
      title: "Sincronizando dados...",
      description: `Tentando sincronizar ${pending.length} envio(s) pendente(s).`,
    });

    try {
      const result = await syncSubmissions(pending);
      if (result.success) {
        offlineStore.clearPendingSubmissions();
        setPendingCount(0);
        toast({
          title: "Sincronização completa!",
          description: result.message,
        });
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Falha na sincronização",
        description: error instanceof Error ? error.message : "Os envios permanecem na fila.",
      });
    }
  }, [toast]);
  
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast({
        title: "De volta online!",
        description: "Sua conexão com a internet foi restaurada.",
      });
      syncData();
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast({
        title: "Você está offline",
        description: "Os envios serão salvos localmente e sincronizados quando você estiver online novamente.",
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    if (typeof navigator !== "undefined" && navigator.onLine) {
        syncData();
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [syncData, toast]);

  const addSubmissionToQueue = (data: SurveyFormValues) => {
    offlineStore.addPendingSubmission(data);
    setPendingCount((prev) => prev + 1);
    toast({
      title: "Pesquisa Salva Offline",
      description: "Seus dados estão salvos e serão enviados automatically quando você estiver online.",
    });
  };
  
  const value = { isOnline, pendingCount, addSubmissionToQueue };

  return (
    <OfflineSyncContext.Provider value={value}>
      {children}
    </OfflineSyncContext.Provider>
  );
}

export const useOfflineSync = (): OfflineSyncContextType => {
  const context = useContext(OfflineSyncContext);
  if (context === undefined) {
    throw new Error("useOfflineSync must be used within an OfflineSyncProvider");
  }
  return context;
};
