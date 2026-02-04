"use client";

import { Wifi, WifiOff } from "lucide-react";
import { useOfflineSync } from "@/contexts/offline-sync-context";
import { Badge } from "@/components/ui/badge";

export function StatusIndicator() {
  const { isOnline, pendingCount } = useOfflineSync();

  return (
    <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
      {pendingCount > 0 && (
        <Badge variant="secondary">{pendingCount} pendente(s)</Badge>
      )}
      <div className="flex items-center gap-2">
        {isOnline ? (
          <Wifi className="h-5 w-5 text-green-500" />
        ) : (
          <WifiOff className="h-5 w-5 text-gray-500" />
        )}
        <span className="hidden md:inline">{isOnline ? "Online" : "Offline"}</span>
      </div>
    </div>
  );
}
