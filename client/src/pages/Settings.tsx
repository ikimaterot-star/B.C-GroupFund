import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Settings</h1>
        <p className="text-muted-foreground">Manage your group preferences</p>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Group Information</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="group-name">Group Name</Label>
            <Input
              id="group-name"
              defaultValue="B.C GroupFund"
              data-testid="input-group-name"
            />
          </div>
          <div>
            <Label htmlFor="group-description">Description</Label>
            <Input
              id="group-description"
              defaultValue="Community savings and investment group"
              data-testid="input-group-description"
            />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Contribution Settings</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="min-contribution">Minimum Contribution (KES)</Label>
            <Input
              id="min-contribution"
              type="number"
              defaultValue="1000"
              className="font-mono"
              data-testid="input-min-contribution"
            />
          </div>
          <div>
            <Label htmlFor="contribution-day">Contribution Day</Label>
            <Input
              id="contribution-day"
              type="number"
              defaultValue="25"
              min="1"
              max="31"
              data-testid="input-contribution-day"
            />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Approval Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="require-approval">Require approval for withdrawals</Label>
              <p className="text-sm text-muted-foreground">
                All withdrawal requests must be approved
              </p>
            </div>
            <Switch id="require-approval" defaultChecked data-testid="switch-require-approval" />
          </div>
          <Separator />
          <div>
            <Label htmlFor="approvers-required">Approvers Required</Label>
            <Input
              id="approvers-required"
              type="number"
              defaultValue="3"
              min="1"
              data-testid="input-approvers-required"
            />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Sync Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="auto-sync">Automatic Sync</Label>
              <p className="text-sm text-muted-foreground">
                Sync data automatically when online
              </p>
            </div>
            <Switch id="auto-sync" defaultChecked data-testid="switch-auto-sync" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="offline-mode">Offline Mode</Label>
              <p className="text-sm text-muted-foreground">
                Allow app to work without internet connection
              </p>
            </div>
            <Switch id="offline-mode" defaultChecked data-testid="switch-offline-mode" />
          </div>
        </div>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline" data-testid="button-cancel">Cancel</Button>
        <Button data-testid="button-save-settings">Save Changes</Button>
      </div>
    </div>
  );
}
