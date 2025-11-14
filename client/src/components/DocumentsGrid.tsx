import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, Eye, AlertTriangle } from "lucide-react";
import type { Document } from "@shared/schema";
import { isAfter, isBefore, addDays, parseISO } from "date-fns";

interface DocumentsGridProps {
  documents: (Document & { clientName?: string })[];
  onViewDocument?: (documentId: string) => void;
}

export function DocumentsGrid({ documents, onViewDocument }: DocumentsGridProps) {
  const isExpiringSoon = (expiryDate: string | null) => {
    if (!expiryDate) return false;
    const expiry = parseISO(expiryDate);
    const today = new Date();
    const thirtyDaysFromNow = addDays(today, 30);
    return isAfter(expiry, today) && isBefore(expiry, thirtyDaysFromNow);
  };

  const isExpired = (expiryDate: string | null) => {
    if (!expiryDate) return false;
    return isBefore(parseISO(expiryDate), new Date());
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {documents.length === 0 ? (
        <div className="col-span-full text-center text-muted-foreground py-8">
          No documents found
        </div>
      ) : (
        documents.map((doc) => (
          <Card key={doc.id} data-testid={`card-document-${doc.id}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <CardTitle className="text-sm font-medium line-clamp-1" data-testid={`text-document-name-${doc.id}`}>
                    {doc.name}
                  </CardTitle>
                </div>
                {doc.expiryDate && isExpired(doc.expiryDate) && (
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                )}
                {doc.expiryDate && isExpiringSoon(doc.expiryDate) && !isExpired(doc.expiryDate) && (
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <Badge variant="outline" className="text-xs">{doc.type}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Client:</span>
                  <span className="font-medium">{doc.clientName || doc.clientId}</span>
                </div>
                {doc.expiryDate && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Expiry:</span>
                    <span className={`font-medium ${isExpired(doc.expiryDate) ? 'text-red-500' : isExpiringSoon(doc.expiryDate) ? 'text-yellow-600' : ''}`}>
                      {new Date(doc.expiryDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Uploaded:</span>
                  <span>{new Date(doc.uploadDate).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => onViewDocument?.(doc.id)}
                  data-testid={`button-view-document-${doc.id}`}
                >
                  <Eye className="h-3 w-3 mr-1" />
                  View
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  data-testid={`button-download-document-${doc.id}`}
                >
                  <Download className="h-3 w-3 mr-1" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
