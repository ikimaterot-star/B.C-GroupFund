import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Smartphone } from "lucide-react";

const contributionSchema = z.object({
  amount: z.string().min(1, "Amount is required"),
  frequency: z.enum(["daily", "weekly", "monthly"]),
  paymentMethod: z.enum(["mpesa", "bank", "cash"]),
});

type ContributionFormData = z.infer<typeof contributionSchema>;

interface ContributionFormProps {
  onSubmit: (data: ContributionFormData) => void;
  onMPesaPay?: () => void;
}

export function ContributionForm({ onSubmit, onMPesaPay }: ContributionFormProps) {
  const form = useForm<ContributionFormData>({
    resolver: zodResolver(contributionSchema),
    defaultValues: {
      amount: "",
      frequency: "monthly",
      paymentMethod: "mpesa",
    },
  });

  const handleSubmit = (data: ContributionFormData) => {
    console.log("Contribution form submitted:", data);
    onSubmit(data);
    if (data.paymentMethod === "mpesa" && onMPesaPay) {
      onMPesaPay();
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount (KES)</FormLabel>
              <FormControl>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    KES
                  </span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    className="pl-14 font-mono text-lg h-14"
                    {...field}
                    data-testid="input-amount"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="frequency"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contribution Frequency</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger data-testid="select-frequency">
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="paymentMethod"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Payment Method</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger data-testid="select-payment-method">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="mpesa">M-Pesa</SelectItem>
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full h-14" size="lg" data-testid="button-submit-contribution">
          {form.watch("paymentMethod") === "mpesa" ? (
            <>
              <Smartphone className="mr-2 h-5 w-5" />
              Pay with M-Pesa
            </>
          ) : (
            <>
              <Calendar className="mr-2 h-5 w-5" />
              Schedule Contribution
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
