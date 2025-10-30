import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileText, Download, Eye } from "lucide-react";

export type FileCategory = "constitution" | "minutes" | "financial" | "other";

interface FileListItemProps {
  filename: string;
  category: FileCategory;
  fileSize: string;
  uploadDate: Date;
  uploadedBy: string;
  onDownload?: () => void;
  onView?: () => void;
}

export function FileListItem({
  filename,
  category,
  fileSize,
  uploadDate,
  uploadedBy,
  onDownload,
  onView,
}: FileListItemProps) {
  const getCategoryBadge = () => {
    const configs = {
      constitution: { label: "Constitution", className: "bg-primary/10 text-primary border-primary/20" },
      minutes: { label: "Minutes", className: "bg-info/10 text-info border-info/20" },
      financial: { label: "Financial", className: "bg-success/10 text-success border-success/20" },
      other: { label: "Other", className: "bg-muted text-muted-foreground" },
    };

    const config = configs[category];
    return (
      <Badge variant="outline" className={config.className}>
        {config.label}
      </Badge>
    );
  };

  return (
    <Card className="p-4 hover-elevate" data-testid={`card-file-${filename.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-muted">
          <FileText className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1 min-w-0">
              <h4 className="font-medium truncate">{filename}</h4>
              <div className="flex items-center gap-2 mt-1">
                {getCategoryBadge()}
              </div>
            </div>
            <div className="flex gap-1 ml-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={onView}
                data-testid="button-view-file"
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={onDownload}
                data-testid="button-download-file"
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>{fileSize}</span>
            <span>•</span>
            <span>{uploadDate.toLocaleDateString()}</span>
            <span>•</span>
            <span>By {uploadedBy}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
