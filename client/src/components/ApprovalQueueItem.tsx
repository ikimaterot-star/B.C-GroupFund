import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X, Clock } from "lucide-react";

interface ApprovalQueueItemProps {
  requester: string;
  actionType: "withdrawal" | "contribution" | "member_add" | "policy_change";
  amount?: number;
  description: string;
  timestamp: Date;
  requiredApprovals: number;
  currentApprovals: number;
  onApprove?: () => void;
  onReject?: () => void;
}

export function ApprovalQueueItem({
  requester,
  actionType,
  amount,
  description,
  timestamp,
  requiredApprovals,
  currentApprovals,
  onApprove,
  onReject,
}: ApprovalQueueItemProps) {
  const initials = requester
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const getActionBadge = () => {
    const configs = {
      withdrawal: { label: "Withdrawal", className: "bg-warning/10 text-warning border-warning/20" },
      contribution: { label: "Contribution", className: "bg-success/10 text-success border-success/20" },
      member_add: { label: "New Member", className: "bg-info/10 text-info border-info/20" },
      policy_change: { label: "Policy Change", className: "bg-destructive/10 text-destructive border-destructive/20" },
    };

    const config = configs[actionType];
    return (
      <Badge variant="outline" className={config.className}>
        {config.label}
      </Badge>
    );
  };

  return (
    <Card className="p-4" data-testid={`card-approval-${actionType}`}>
      <div className="flex gap-3">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-muted">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h4 className="font-medium">{requester}</h4>
              <div className="flex items-center gap-2 mt-1">
                {getActionBadge()}
                {amount && (
                  <span className="font-mono text-sm font-semibold">
                    KES {amount.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
            <span className="text-xs text-muted-foreground">
              {formatTimestamp(timestamp)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {currentApprovals}/{requiredApprovals} approvals
              </span>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={onReject}
                data-testid="button-reject-approval"
              >
                <X className="h-4 w-4 mr-1" />
                Reject
              </Button>
              <Button
                size="sm"
                onClick={onApprove}
                data-testid="button-approve-approval"
              >
                <Check className="h-4 w-4 mr-1" />
                Approve
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function formatTimestamp(date: Date): string {
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return date.toLocaleDateString();
}
