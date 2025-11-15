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

  // ---------------------------------------
  // ✅ Dummy Data for Testing
  // ---------------------------------------
  const dummyNotices = [
    {
      id: "1",
      title: "Income Tax Notice 143(1)",
      clientName: "Rahul Sharma",
      type: "Tax",
      receivedDate: new Date().toISOString(),
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      assignedTo: "Amit",
      status: "Pending",
    },
    {
      id: "2",
      title: "GST Late Fee Notice",
      clientName: "Global Traders",
      type: "GST",
      receivedDate: new Date().toISOString(),
      dueDate: new Date(Date.now() + 2 * 86400000).toISOString(),
      assignedTo: "Neha",
      status: "Completed",
    },
  ];

  // If your original notices array is empty → show dummy data
  const finalNotices = notices.length ? notices : dummyNotices;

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
            <TableHead>Reply</TableHead> 
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {finalNotices.map((notice) => (
            <TableRow key={notice.id}>
              <TableCell className="font-medium">{notice.title}</TableCell>

              <TableCell>{notice.clientName || notice.clientId}</TableCell>

              <TableCell>
                <Badge variant="outline">{notice.type}</Badge>
              </TableCell>

              <TableCell>
                {new Date(notice.receivedDate).toLocaleDateString()}
              </TableCell>

              <TableCell>
                {new Date(notice.dueDate).toLocaleDateString()}
              </TableCell>

              <TableCell>{notice.assignedTo}</TableCell>

              <TableCell>
                <Badge className={getStatusColor(notice.status)}>
                  <span className="mr-1">{getStatusIcon(notice.status)}</span>
                  {notice.status}
                </Badge>
              </TableCell>

              {/* ✅ SHOW PLAIN TEXT INSTEAD OF BUTTON */}
              <TableCell>test</TableCell>

              {/* Actions column */}
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onViewNotice?.(notice.id)}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
