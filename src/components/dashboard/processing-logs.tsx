"use client";

import { useEffect, useState } from "react";
import { useSupabase } from "@/components/providers/supabase-provider";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { AlertCircle, CheckCircle, Info, Loader2 } from "lucide-react";
import type { ProcessingLog } from "@/types";

interface ProcessingLogsProps {
  episodeId: string;
}

export function ProcessingLogs({ episodeId }: ProcessingLogsProps) {
  const [logs, setLogs] = useState<ProcessingLog[]>([]);
  const [loading, setLoading] = useState(true);
  const { supabase } = useSupabase();

  useEffect(() => {
    const fetchLogs = async () => {
      const { data } = await supabase
        .from("processing_logs")
        .select("*")
        .eq("episode_id", episodeId)
        .order("created_at", { ascending: false });

      if (data) {
        setLogs(data);
      }
      setLoading(false);
    };

    fetchLogs();

    // Subscribe to new logs
    const channel = supabase
      .channel(`logs-${episodeId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "processing_logs",
          filter: `episode_id=eq.${episodeId}`,
        },
        (payload) => {
          setLogs((prev) => [payload.new as ProcessingLog, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, episodeId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="text-center py-12">
        <Info className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
        <p className="text-muted-foreground">No logs yet</p>
      </div>
    );
  }

  const getLogIcon = (level: string) => {
    switch (level) {
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case "warning":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
  };

  return (
    <div className="space-y-2 max-h-96 overflow-y-auto">
      {logs.map((log) => (
        <div
          key={log.id}
          className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
        >
          {getLogIcon(log.level)}
          <div className="flex-1 min-w-0">
            <p className="text-sm">{log.message}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(log.created_at).toLocaleTimeString()}
            </p>
          </div>
          <Badge
            variant={
              log.level === "error"
                ? "destructive"
                : log.level === "warning"
                ? "warning"
                : "secondary"
            }
            className="shrink-0"
          >
            {log.level}
          </Badge>
        </div>
      ))}
    </div>
  );
}
