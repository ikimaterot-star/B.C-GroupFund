import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Smartphone, CheckCircle, XCircle, Loader2 } from "lucide-react";

type PaymentStatus = "idle" | "waiting" | "success" | "failed";

interface MPesaPaymentModalProps {
  open: boolean;
  onClose: () => void;
  amount: number;
  phoneNumber: string;
  onSuccess?: () => void;
  onFailed?: () => void;
}

export function MPesaPaymentModal({
  open,
  onClose,
  amount,
  phoneNumber,
  onSuccess,
  onFailed,
}: MPesaPaymentModalProps) {
  const [status, setStatus] = useState<PaymentStatus>("idle");
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (open && status === "idle") {
      setStatus("idle");
      setCountdown(60);
    }
  }, [open]);

  useEffect(() => {
    if (status === "waiting" && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (status === "waiting" && countdown === 0) {
      setStatus("failed");
      onFailed?.();
    }
  }, [status, countdown, onFailed]);

  const handlePushPayment = () => {
    console.log("M-Pesa STK Push initiated:", { amount, phoneNumber });
    setStatus("waiting");
    
    setTimeout(() => {
      setStatus("success");
      onSuccess?.();
    }, 3000);
  };

  const handleClose = () => {
    setStatus("idle");
    setCountdown(60);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-mpesa-payment">
        <DialogHeader>
          <DialogTitle>M-Pesa Payment</DialogTitle>
          <DialogDescription>
            Complete your payment using M-Pesa
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="p-6 bg-muted rounded-lg text-center">
            <p className="text-sm text-muted-foreground mb-2">Amount to Pay</p>
            <p className="text-3xl font-mono font-bold">
              KES {amount.toLocaleString()}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 p-3 bg-card rounded-lg">
              <Smartphone className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Phone Number</p>
                <p className="font-mono font-medium">{phoneNumber}</p>
              </div>
            </div>
          </div>

          {status === "idle" && (
            <Button
              className="w-full h-14"
              size="lg"
              onClick={handlePushPayment}
              data-testid="button-push-payment"
            >
              <Smartphone className="mr-2 h-5 w-5" />
              Push to Phone
            </Button>
          )}

          {status === "waiting" && (
            <div className="space-y-4">
              <div className="flex flex-col items-center gap-3 py-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <div className="text-center">
                  <p className="font-medium">Check your phone</p>
                  <p className="text-sm text-muted-foreground">
                    Enter your M-Pesa PIN to complete payment
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Time remaining</span>
                  <span className="font-mono font-medium">{countdown}s</span>
                </div>
                <Progress value={(countdown / 60) * 100} />
              </div>
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col items-center gap-3 py-6">
              <div className="p-3 rounded-full bg-success/10">
                <CheckCircle className="h-12 w-12 text-success" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-lg">Payment Successful!</p>
                <p className="text-sm text-muted-foreground">
                  Your contribution has been recorded
                </p>
              </div>
              <Button onClick={handleClose} className="mt-4" data-testid="button-close-success">
                Done
              </Button>
            </div>
          )}

          {status === "failed" && (
            <div className="flex flex-col items-center gap-3 py-6">
              <div className="p-3 rounded-full bg-destructive/10">
                <XCircle className="h-12 w-12 text-destructive" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-lg">Payment Failed</p>
                <p className="text-sm text-muted-foreground">
                  Please try again or contact support
                </p>
              </div>
              <Button onClick={() => setStatus("idle")} className="mt-4" data-testid="button-retry-payment">
                Try Again
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
