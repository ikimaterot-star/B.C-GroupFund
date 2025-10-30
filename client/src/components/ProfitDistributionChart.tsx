import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface ProfitDistributionChartProps {
  totalProfit: number;
  memberShares: Array<{
    name: string;
    amount: number;
  }>;
}

export function ProfitDistributionChart({
  totalProfit,
  memberShares,
}: ProfitDistributionChartProps) {
  const distributedAmount = totalProfit * 0.3;
  const reinvestedAmount = totalProfit * 0.7;

  const mainData = [
    { name: "Member Distribution (30%)", value: distributedAmount, color: "#3b82f6" },
    { name: "Reinvestment (70%)", value: reinvestedAmount, color: "#22c55e" },
  ];

  return (
    <Card className="p-6" data-testid="card-profit-distribution">
      <h3 className="text-lg font-semibold mb-4">Profit Distribution</h3>
      
      <div className="h-64 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={mainData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name.split(' ')[0]}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {mainData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => `KES ${value.toLocaleString()}`}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center p-3 bg-primary/5 rounded-md">
          <span className="text-sm">Total Profit</span>
          <span className="font-mono font-semibold">
            KES {totalProfit.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between items-center p-3 bg-card rounded-md">
          <span className="text-sm">To Distribute (30%)</span>
          <span className="font-mono font-medium">
            KES {distributedAmount.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between items-center p-3 bg-card rounded-md">
          <span className="text-sm">Reinvested (70%)</span>
          <span className="font-mono font-medium">
            KES {reinvestedAmount.toLocaleString()}
          </span>
        </div>
      </div>

      {memberShares.length > 0 && (
        <div className="mt-4 pt-4 border-t">
          <h4 className="text-sm font-medium mb-3">Member Shares (30%)</h4>
          <div className="space-y-2">
            {memberShares.map((member, index) => (
              <div
                key={index}
                className="flex justify-between items-center text-sm"
              >
                <span className="text-muted-foreground">{member.name}</span>
                <span className="font-mono">KES {member.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
