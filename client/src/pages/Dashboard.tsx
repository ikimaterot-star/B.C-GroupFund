import { MetricCard } from "@/components/MetricCard";
import { ContributionCard } from "@/components/ContributionCard";
import { ApprovalQueueItem } from "@/components/ApprovalQueueItem";
import { Wallet, TrendingUp, Users, PiggyBank } from "lucide-react";

export default function Dashboard() {
  const mockContributions = [
    { name: "John Kamau", amount: 35000, percentage: 15, nextDue: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
    { name: "Mary Wanjiku", amount: 42000, percentage: 18, nextDue: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) },
    { name: "Peter Omondi", amount: 28000, percentage: 12, nextDue: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000) },
  ];

  const mockApprovals = [
    {
      requester: "John Kamau",
      actionType: "withdrawal" as const,
      amount: 15000,
      description: "Emergency withdrawal for medical expenses",
      timestamp: new Date(Date.now() - 3600000),
      requiredApprovals: 3,
      currentApprovals: 1,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your group finances</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Recent Contributions</h2>
          {mockContributions.map((contribution, index) => (
            <ContributionCard
              key={index}
              memberName={contribution.name}
              amount={contribution.amount}
              percentage={contribution.percentage}
              nextDueDate={contribution.nextDue}
            />
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Pending Approvals</h2>
          {mockApprovals.map((approval, index) => (
            <ApprovalQueueItem
              key={index}
              {...approval}
              onApprove={() => console.log("Approved")}
              onReject={() => console.log("Rejected")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
