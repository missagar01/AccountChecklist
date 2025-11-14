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
import type { Client } from "@shared/schema";

interface ClientsTableProps {
  clients: Client[];
  onViewClient?: (clientId: string) => void;
}

export function ClientsTable({ clients, onViewClient }: ClientsTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Client Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>GST Number</TableHead>
            <TableHead>PAN Number</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {clients.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground">
                No clients found
              </TableCell>
            </TableRow>
          ) : (
            clients.map((client) => (
              <TableRow key={client.id} data-testid={`row-client-${client.id}`}>
                <TableCell className="font-medium" data-testid={`text-client-name-${client.id}`}>{client.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{client.type}</Badge>
                </TableCell>
                <TableCell className="font-mono text-sm">{client.gstNumber}</TableCell>
                <TableCell className="font-mono text-sm">{client.panNumber}</TableCell>
                <TableCell>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    {client.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onViewClient?.(client.id)}
                    data-testid={`button-view-client-${client.id}`}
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
