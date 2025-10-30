import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Shield, User, Eye } from "lucide-react";

export type MemberRole = "admin" | "member" | "viewer" | "pending";

interface MemberCardProps {
  name: string;
  role: MemberRole;
  totalContributions: number;
  joinDate: Date;
  onEdit?: () => void;
  onRemove?: () => void;
}

export function MemberCard({
  name,
  role,
  totalContributions,
  joinDate,
  onEdit,
  onRemove,
}: MemberCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const getRoleBadge = () => {
    const configs = {
      admin: { icon: Shield, variant: "default" as const, label: "Admin" },
      member: { icon: User, variant: "secondary" as const, label: "Member" },
      viewer: { icon: Eye, variant: "outline" as const, label: "Viewer" },
      pending: { icon: User, variant: "outline" as const, label: "Pending" },
    };

    const config = configs[role];
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  return (
    <Card className="p-4" data-testid={`card-member-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary text-primary-foreground">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-1">
            <h4 className="font-medium">{name}</h4>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" data-testid={`button-member-menu-${name.toLowerCase().replace(/\s+/g, '-')}`}>
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onEdit} data-testid="menu-item-edit">
                  Edit Role
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onRemove} className="text-destructive" data-testid="menu-item-remove">
                  Remove Member
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="flex items-center gap-2 mb-2">
            {getRoleBadge()}
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Total: <span className="font-mono">KES {totalContributions.toLocaleString()}</span>
            </span>
            <span className="text-muted-foreground text-xs">
              Joined {joinDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
