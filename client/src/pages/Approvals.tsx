import { ApprovalQueueItem } from "@/components/ApprovalQueueItem";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Approvals() {
  const mockPendingApprovals = [
    {
      requester: "John Kamau",
      actionType: "withdrawal" as const,
      amount: 15000,
      description: "Emergency withdrawal for medical expenses",
      timestamp: new Date(Date.now() - 3600000),
      requiredApprovals: 3,
      currentApprovals: 1,
    },
    {
      requester: "Mary Wanjiku",
      actionType: "member_add" as const,
      description: "Add Sarah Muthoni as new member",
      timestamp: new Date(Date.now() - 7200000),
      requiredApprovals: 2,
      currentApprovals: 0,
    },
    {
      requester: "Peter Omondi",
      actionType: "policy_change" as const,
      description: "Change contribution frequency from monthly to bi-weekly",
      timestamp: new Date(Date.now() - 10800000),
      requiredApprovals: 4,
      currentApprovals: 2,
    },
  ];

  const mockApprovedHistory = [
    {
      requester: "Grace Akinyi",
      actionType: "contribution" as const,
      amount: 5000,
      description: "Monthly contribution - October 2024",
      timestamp: new Date(Date.now() - 86400000 * 2),
      requiredApprovals: 1,
      currentApprovals: 1,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Approvals</h1>
        <p className="text-muted-foreground">Review and approve group actions</p>
      </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList>
          <TabsTrigger value="pending" data-testid="tab-pending">
            Pending ({mockPendingApprovals.length})
          </TabsTrigger>
          <TabsTrigger value="approved" data-testid="tab-approved">
            Approved
          </TabsTrigger>
          <TabsTrigger value="rejected" data-testid="tab-rejected">
            Rejected
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4 mt-6">
          {mockPendingApprovals.map((approval, index) => (
            <ApprovalQueueItem
              key={index}
              {...approval}
              onApprove={() => console.log("Approved", approval.requester)}
              onReject={() => console.log("Rejected", approval.requester)}
            />
          ))}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4 mt-6">
          {mockApprovedHistory.map((approval, index) => (
            <ApprovalQueueItem key={index} {...approval} />
          ))}
        </TabsContent>

        <TabsContent value="rejected" className="mt-6">
          <div className="text-center py-12 text-muted-foreground">
            No rejected approvals
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
