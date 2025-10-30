import { ProfitDistributionChart } from "../ProfitDistributionChart";

export default function ProfitDistributionChartExample() {
  return (
    <div className="p-6 max-w-2xl">
      <ProfitDistributionChart
        totalProfit={100000}
        memberShares={[
          { name: "John Kamau", amount: 4500 },
          { name: "Mary Wanjiku", amount: 5200 },
          { name: "Peter Omondi", amount: 3800 },
          { name: "Grace Akinyi", amount: 4200 },
        ]}
      />
    </div>
  );
}
