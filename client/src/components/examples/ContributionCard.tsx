import { ContributionCard } from "../ContributionCard";

export default function ContributionCardExample() {
  return (
    <div className="p-6 space-y-4 max-w-md">
      <ContributionCard
        memberName="John Kamau"
        amount={35000}
        percentage={15}
        nextDueDate={new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)}
        avatarColor="bg-primary"
      />
      <ContributionCard
        memberName="Mary Wanjiku"
        amount={42000}
        percentage={18}
        nextDueDate={new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)}
        avatarColor="bg-chart-2"
      />
    </div>
  );
}
