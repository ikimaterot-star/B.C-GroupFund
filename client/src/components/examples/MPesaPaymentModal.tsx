import { useState } from "react";
import { MPesaPaymentModal } from "../MPesaPaymentModal";
import { Button } from "@/components/ui/button";

export default function MPesaPaymentModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open M-Pesa Payment</Button>
      <MPesaPaymentModal
        open={open}
        onClose={() => setOpen(false)}
        amount={5000}
        phoneNumber="+254 712 345 678"
        onSuccess={() => console.log("Payment successful")}
        onFailed={() => console.log("Payment failed")}
      />
    </div>
  );
}
