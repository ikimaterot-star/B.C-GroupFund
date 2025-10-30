import { SyncStatusBadge } from "../SyncStatusBadge";

export default function SyncStatusBadgeExample() {
  return (
    <div className="p-6 space-y-4">
      <SyncStatusBadge status="synced" lastSyncTime={new Date(Date.now() - 120000)} />
      <SyncStatusBadge status="syncing" />
      <SyncStatusBadge status="offline" />
      <SyncStatusBadge status="error" />
    </div>
  );
}
