import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calendar } from "lucide-react";

interface ContributionCardProps {
  memberName: string;
  amount: number;
  percentage: number;
  nextDueDate?: Date;
  avatarColor?: string;
}

export function ContributionCard({
  memberName,
  amount,
  percentage,
  nextDueDate,
  avatarColor = "bg-primary",
}: ContributionCardProps) {
  const initials = memberName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="p-4 hover-elevate" data-testid={`card-contribution-${memberName.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start gap-4">
        <Avatar className="h-10 w-10">
          <AvatarFallback className={avatarColor}>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h4 className="font-medium">{memberName}</h4>
              <p className="text-lg font-mono font-semibold">
                KES {amount.toLocaleString()}
              </p>
            </div>
            <span className="text-sm text-muted-foreground">{percentage}%</span>
          </div>
          <Progress value={percentage} className="h-2 mb-2" />
          {nextDueDate && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>Next: {nextDueDate.toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
