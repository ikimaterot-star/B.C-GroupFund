import { Cloud, CloudOff, RefreshCw, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export type SyncStatus = "synced" | "syncing" | "offline" | "error";

interface SyncStatusBadgeProps {
  status: SyncStatus;
  lastSyncTime?: Date;
}

export function SyncStatusBadge({ status, lastSyncTime }: SyncStatusBadgeProps) {
  const getStatusConfig = () => {
    switch (status) {
      case "synced":
        return {
          icon: Cloud,
          text: "Synced",
          className: "bg-success/10 text-success border-success/20",
          iconClassName: "",
        };
      case "syncing":
        return {
          icon: RefreshCw,
          text: "Syncing...",
          className: "bg-info/10 text-info border-info/20",
          iconClassName: "animate-spin",
        };
      case "offline":
        return {
          icon: CloudOff,
          text: "Offline",
          className: "bg-warning/10 text-warning border-warning/20",
          iconClassName: "",
        };
      case "error":
        return {
          icon: AlertCircle,
          text: "Sync failed",
          className: "bg-destructive/10 text-destructive border-destructive/20",
          iconClassName: "",
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={`gap-1.5 ${config.className}`}
      data-testid={`badge-sync-${status}`}
    >
      <Icon className={`h-3 w-3 ${config.iconClassName}`} />
      <span className="text-xs font-medium">{config.text}</span>
      {lastSyncTime && status === "synced" && (
        <span className="text-xs opacity-70">
          {formatSyncTime(lastSyncTime)}
        </span>
      )}
    </Badge>
  );
}

function formatSyncTime(date: Date): string {
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
