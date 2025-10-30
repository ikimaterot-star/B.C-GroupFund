import { ApprovalQueueItem } from "../ApprovalQueueItem";

export default function ApprovalQueueItemExample() {
  return (
    <div className="p-6 space-y-4 max-w-2xl">
      <ApprovalQueueItem
        requester="John Kamau"
        actionType="withdrawal"
        amount={15000}
        description="Emergency withdrawal for medical expenses"
        timestamp={new Date(Date.now() - 3600000)}
        requiredApprovals={3}
        currentApprovals={1}
        onApprove={() => console.log("Approved")}
        onReject={() => console.log("Rejected")}
      />
      <ApprovalQueueItem
        requester="Mary Wanjiku"
        actionType="member_add"
        description="Add Sarah Muthoni as new member"
        timestamp={new Date(Date.now() - 7200000)}
        requiredApprovals={2}
        currentApprovals={0}
      />
    </div>
  );
}
