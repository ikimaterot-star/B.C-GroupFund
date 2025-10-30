import { FileListItem } from "@/components/FileListItem";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload } from "lucide-react";

export default function Files() {
  const mockFiles = [
    {
      filename: "Group Constitution 2024.pdf",
      category: "constitution" as const,
      fileSize: "245 KB",
      uploadDate: new Date("2024-01-15"),
      uploadedBy: "John Kamau",
    },
    {
      filename: "Monthly Meeting Minutes - October.pdf",
      category: "minutes" as const,
      fileSize: "128 KB",
      uploadDate: new Date("2024-10-20"),
      uploadedBy: "Mary Wanjiku",
    },
    {
      filename: "Monthly Meeting Minutes - September.pdf",
      category: "minutes" as const,
      fileSize: "134 KB",
      uploadDate: new Date("2024-09-20"),
      uploadedBy: "Peter Omondi",
    },
    {
      filename: "Q3 Financial Report.xlsx",
      category: "financial" as const,
      fileSize: "512 KB",
      uploadDate: new Date("2024-09-30"),
      uploadedBy: "John Kamau",
    },
    {
      filename: "Q2 Financial Report.xlsx",
      category: "financial" as const,
      fileSize: "487 KB",
      uploadDate: new Date("2024-06-30"),
      uploadedBy: "John Kamau",
    },
  ];

  const filterByCategory = (category: string) => {
    if (category === "all") return mockFiles;
    return mockFiles.filter(file => file.category === category);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-1">Files</h1>
          <p className="text-muted-foreground">Group documents and records</p>
        </div>
        <Button data-testid="button-upload-file">
          <Upload className="mr-2 h-4 w-4" />
          Upload File
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all">All Files</TabsTrigger>
          <TabsTrigger value="constitution" data-testid="tab-constitution">Constitution</TabsTrigger>
          <TabsTrigger value="minutes" data-testid="tab-minutes">Minutes</TabsTrigger>
          <TabsTrigger value="financial" data-testid="tab-financial">Financial</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3 mt-6">
          {mockFiles.map((file, index) => (
            <FileListItem
              key={index}
              {...file}
              onDownload={() => console.log("Download", file.filename)}
              onView={() => console.log("View", file.filename)}
            />
          ))}
        </TabsContent>

        <TabsContent value="constitution" className="space-y-3 mt-6">
          {filterByCategory("constitution").map((file, index) => (
            <FileListItem key={index} {...file} />
          ))}
        </TabsContent>

        <TabsContent value="minutes" className="space-y-3 mt-6">
          {filterByCategory("minutes").map((file, index) => (
            <FileListItem key={index} {...file} />
          ))}
        </TabsContent>

        <TabsContent value="financial" className="space-y-3 mt-6">
          {filterByCategory("financial").map((file, index) => (
            <FileListItem key={index} {...file} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
