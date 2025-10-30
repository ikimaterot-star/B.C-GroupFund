import { MemberCard } from "../MemberCard";

export default function MemberCardExample() {
  return (
    <div className="p-6 space-y-4 max-w-md">
      <MemberCard
        name="John Kamau"
        role="admin"
        totalContributions={45000}
        joinDate={new Date("2024-01-15")}
        onEdit={() => console.log("Edit member")}
        onRemove={() => console.log("Remove member")}
      />
      <MemberCard
        name="Mary Wanjiku"
        role="member"
        totalContributions={38000}
        joinDate={new Date("2024-02-20")}
      />
      <MemberCard
        name="Peter Omondi"
        role="pending"
        totalContributions={0}
        joinDate={new Date("2024-10-25")}
      />
    </div>
  );
}
