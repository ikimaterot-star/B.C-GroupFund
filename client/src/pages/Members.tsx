import { MemberCard } from "@/components/MemberCard";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";

export default function Members() {
  const mockMembers = [
    { name: "John Kamau", role: "admin" as const, contributions: 45000, joined: new Date("2024-01-15") },
    { name: "Mary Wanjiku", role: "member" as const, contributions: 42000, joined: new Date("2024-02-20") },
    { name: "Peter Omondi", role: "member" as const, contributions: 38000, joined: new Date("2024-03-10") },
    { name: "Grace Akinyi", role: "member" as const, contributions: 35000, joined: new Date("2024-04-05") },
    { name: "James Mwangi", role: "member" as const, contributions: 32000, joined: new Date("2024-05-12") },
    { name: "Sarah Njeri", role: "viewer" as const, contributions: 0, joined: new Date("2024-09-20") },
    { name: "David Ochieng", role: "pending" as const, contributions: 0, joined: new Date("2024-10-25") },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-1">Members</h1>
          <p className="text-muted-foreground">Manage your group members</p>
        </div>
        <Button data-testid="button-add-member">
          <UserPlus className="mr-2 h-4 w-4" />
          Add Member
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockMembers.map((member, index) => (
          <MemberCard
            key={index}
            name={member.name}
            role={member.role}
            totalContributions={member.contributions}
            joinDate={member.joined}
            onEdit={() => console.log("Edit", member.name)}
            onRemove={() => console.log("Remove", member.name)}
          />
        ))}
      </div>
    </div>
  );
}
