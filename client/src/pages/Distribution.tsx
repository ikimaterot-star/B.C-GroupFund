import { ProfitDistributionChart } from "@/components/ProfitDistributionChart";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download } from "lucide-react";

export default function Distribution() {
  const mockMemberShares = [
    { name: "John Kamau", amount: 4500 },
    { name: "Mary Wanjiku", amount: 5200 },
    { name: "Peter Omondi", amount: 3800 },
    { name: "Grace Akinyi", amount: 4200 },
    { name: "James Mwangi", amount: 3300 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Profit Distribution</h1>
        <p className="text-muted-foreground">Track and manage profit sharing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProfitDistributionChart
            totalProfit={100000}
            memberShares={mockMemberShares}
          />
        </div>

        <div className="space-y-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Import from B.C POS</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Connect to B.C POS system to automatically import profit data
            </p>
            <Button className="w-full" variant="outline" data-testid="button-import-profit">
              <Download className="mr-2 h-4 w-4" />
              Import Profit Data
            </Button>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Manual Entry</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="profit-amount">Total Profit (KES)</Label>
                <Input
                  id="profit-amount"
                  type="number"
                  placeholder="0.00"
                  className="font-mono"
                  data-testid="input-profit-amount"
                />
              </div>
              <Button className="w-full" data-testid="button-calculate-distribution">
                Calculate Distribution
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Distribution Rules</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Member Share:</span>
                <span className="font-semibold">30%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reinvestment:</span>
                <span className="font-semibold">70%</span>
              </div>
              <div className="pt-3 border-t text-xs text-muted-foreground">
                Member shares are distributed based on contribution percentage
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
