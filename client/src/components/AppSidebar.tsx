import {
  LayoutDashboard,
  Wallet,
  Users,
  PieChart,
  FileText,
  Settings,
  CheckSquare,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { SyncStatusBadge, type SyncStatus } from "./SyncStatusBadge";

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Contribute",
    url: "/contribute",
    icon: Wallet,
  },
  {
    title: "Members",
    url: "/members",
    icon: Users,
  },
  {
    title: "Profit Distribution",
    url: "/distribution",
    icon: PieChart,
  },
  {
    title: "Approvals",
    url: "/approvals",
    icon: CheckSquare,
  },
  {
    title: "Files",
    url: "/files",
    icon: FileText,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

interface AppSidebarProps {
  syncStatus?: SyncStatus;
  lastSyncTime?: Date;
}

export function AppSidebar({ syncStatus = "synced", lastSyncTime }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">BC</span>
          </div>
          <div>
            <h2 className="font-semibold">B.C GroupFund</h2>
            <p className="text-xs text-muted-foreground">Group Finance</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SyncStatusBadge status={syncStatus} lastSyncTime={lastSyncTime} />
      </SidebarFooter>
    </Sidebar>
  );
}
