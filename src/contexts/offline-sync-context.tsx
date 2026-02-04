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
      title: "Syncing data...",
      description: `Attempting to sync ${pending.length} pending submission(s).`,
    });

    try {
      const result = await syncSubmissions(pending);
      if (result.success) {
        offlineStore.clearPendingSubmissions();
        setPendingCount(0);
        toast({
          title: "Sync complete!",
          description: result.message,
        });
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Sync failed",
        description: error instanceof Error ? error.message : "Submissions remain queued.",
      });
    }
  }, [toast]);
  
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast({
        title: "Back Online!",
        description: "Your internet connection was restored.",
      });
      syncData();
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast({
        title: "You are offline",
        description: "Submissions will be saved locally and synced when you're back online.",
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
      title: "Submission Saved Offline",
      description: "Your data is saved and will be submitted automatically when you're online.",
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
