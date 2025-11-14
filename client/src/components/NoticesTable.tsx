import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { getStatusIcon, getStatusColor } from "@/lib/mockData";
import type { Notice } from "@shared/schema";

interface NoticesTableProps {
  notices: (Notice & { clientName?: string })[];
  onViewNotice?: (noticeId: string) => void;
}

export function NoticesTable({ notices, onViewNotice }: NoticesTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Notice Title</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Received Date</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {notices.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-muted-foreground">
                No notices found
              </TableCell>
            </TableRow>
          ) : (
            notices.map((notice) => (
              <TableRow key={notice.id} data-testid={`row-notice-${notice.id}`}>
                <TableCell className="font-medium" data-testid={`text-notice-title-${notice.id}`}>{notice.title}</TableCell>
                <TableCell>{notice.clientName || notice.clientId}</TableCell>
                <TableCell>
                  <Badge variant="outline">{notice.type}</Badge>
                </TableCell>
                <TableCell>{new Date(notice.receivedDate).toLocaleDateString()}</TableCell>
                <TableCell>{new Date(notice.dueDate).toLocaleDateString()}</TableCell>
                <TableCell>{notice.assignedTo}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(notice.status)}>
                    <span className="mr-1">{getStatusIcon(notice.status)}</span>
                    {notice.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onViewNotice?.(notice.id)}
                    data-testid={`button-view-notice-${notice.id}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
