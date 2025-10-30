import { FileListItem } from "../FileListItem";

export default function FileListItemExample() {
  return (
    <div className="p-6 space-y-4 max-w-2xl">
      <FileListItem
        filename="Group Constitution 2024.pdf"
        category="constitution"
        fileSize="245 KB"
        uploadDate={new Date("2024-01-15")}
        uploadedBy="John Kamau"
        onDownload={() => console.log("Download file")}
        onView={() => console.log("View file")}
      />
      <FileListItem
        filename="Monthly Meeting Minutes - October.pdf"
        category="minutes"
        fileSize="128 KB"
        uploadDate={new Date("2024-10-20")}
        uploadedBy="Mary Wanjiku"
      />
      <FileListItem
        filename="Q3 Financial Report.xlsx"
        category="financial"
        fileSize="512 KB"
        uploadDate={new Date("2024-09-30")}
        uploadedBy="Peter Omondi"
      />
    </div>
  );
}
