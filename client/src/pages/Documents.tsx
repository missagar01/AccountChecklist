import { useState } from "react";
import { DocumentsGrid } from "@/components/DocumentsGrid";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import { mockDocuments, mockClients } from "@/lib/mockData";

export default function Documents() {
  // TODO: remove mock functionality
  const [documents] = useState(mockDocuments);
  const [clients] = useState(mockClients);

  const documentsWithClientNames = documents.map((doc) => ({
    ...doc,
    clientName: clients.find((c) => c.id === doc.clientId)?.name,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">Document Locker</h1>
          <p className="text-muted-foreground">
            Secure storage for client documents and certificates
          </p>
        </div>
        <Button data-testid="button-upload-document">
          <Upload className="h-4 w-4 mr-2" />
          Upload Document
        </Button>
      </div>

      <DocumentsGrid
        documents={documentsWithClientNames}
        onViewDocument={(id) => console.log("View document", id)}
      />
    </div>
  );
}
