import { MetricCard } from "../MetricCard";
import { Wallet, TrendingUp, Users, PiggyBank } from "lucide-react";

export default function MetricCardExample() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <MetricCard
        title="Total Contributions"
        value="KES 245,000"
        icon={Wallet}
        trend={{ value: 12.5, direction: "up" }}
      />
      <MetricCard
        title="Active Members"
        value="8"
        icon={Users}
        iconBgColor="bg-success/10"
      />
      <MetricCard
        title="Monthly Profit"
        value="KES 45,800"
        icon={TrendingUp}
        trend={{ value: 8.2, direction: "up" }}
        iconBgColor="bg-info/10"
      />
      <MetricCard
        title="Reinvestment Fund"
        value="KES 150,000"
        icon={PiggyBank}
        iconBgColor="bg-warning/10"
      />
    </div>
  );
}
