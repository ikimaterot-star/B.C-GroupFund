import { useState } from "react";
import { ContributionForm } from "@/components/ContributionForm";
import { MPesaPaymentModal } from "@/components/MPesaPaymentModal";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function Contribute() {
  const [showMPesa, setShowMPesa] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const { toast } = useToast();

  const handleContribution = (data: any) => {
    const amount = parseFloat(data.amount);
    setPaymentAmount(amount);
    
    if (data.paymentMethod === "mpesa") {
      setShowMPesa(true);
    } else {
      toast({
        title: "Contribution Scheduled",
        description: `Your ${data.frequency} contribution of KES ${amount.toLocaleString()} has been scheduled.`,
      });
    }
  };

  const handlePaymentSuccess = () => {
    toast({
      title: "Payment Successful",
      description: "Your contribution has been recorded successfully.",
    });
    setShowMPesa(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Make a Contribution</h1>
        <p className="text-muted-foreground">Add funds to your group account</p>
      </div>

      <Card className="p-6">
        <ContributionForm
          onSubmit={handleContribution}
          onMPesaPay={() => setShowMPesa(true)}
        />
      </Card>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Your Contribution History</h2>
        <div className="grid gap-3">
          {[
            { date: "Oct 25, 2024", amount: 5000, method: "M-Pesa" },
            { date: "Sep 25, 2024", amount: 5000, method: "M-Pesa" },
            { date: "Aug 25, 2024", amount: 5000, method: "Bank" },
          ].map((item, index) => (
            <Card key={index} className="p-4" data-testid={`card-history-${index}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                  <p className="font-mono font-semibold">KES {item.amount.toLocaleString()}</p>
                </div>
                <span className="text-sm text-muted-foreground">{item.method}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <MPesaPaymentModal
        open={showMPesa}
        onClose={() => setShowMPesa(false)}
        amount={paymentAmount}
        phoneNumber="+254 712 345 678"
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
