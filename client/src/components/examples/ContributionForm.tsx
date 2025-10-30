import { ContributionForm } from "../ContributionForm";

export default function ContributionFormExample() {
  return (
    <div className="p-6 max-w-md">
      <ContributionForm
        onSubmit={(data) => console.log("Form submitted:", data)}
        onMPesaPay={() => console.log("M-Pesa payment triggered")}
      />
    </div>
  );
}
