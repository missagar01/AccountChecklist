import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

interface TaskFilterBarProps {
  onSearchChange?: (search: string) => void;
  onClientFilter?: (clientId: string) => void;
  onModuleFilter?: (module: string) => void;
  onStatusFilter?: (status: string) => void;
  clients?: Array<{ id: string; name: string }>;
}

export function TaskFilterBar({
  onSearchChange,
  onClientFilter,
  onModuleFilter,
  onStatusFilter,
  clients = [],
}: TaskFilterBarProps) {
  return (
    <div className="flex flex-wrap gap-4">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search tasks..."
          className="pl-9"
          onChange={(e) => onSearchChange?.(e.target.value)}
          data-testid="input-search-tasks"
        />
      </div>
      <Select onValueChange={onClientFilter}>
        <SelectTrigger className="w-[180px]" data-testid="select-client-filter">
          <SelectValue placeholder="All Clients" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Clients</SelectItem>
          {clients.map((client) => (
            <SelectItem key={client.id} value={client.id}>
              {client.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select onValueChange={onModuleFilter}>
        <SelectTrigger className="w-[180px]" data-testid="select-module-filter">
          <SelectValue placeholder="All Modules" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Modules</SelectItem>
          <SelectItem value="GST">GST</SelectItem>
          <SelectItem value="TDS">TDS/TCS</SelectItem>
          <SelectItem value="Income Tax">Income Tax</SelectItem>
          <SelectItem value="ROC">ROC/MCA</SelectItem>
          <SelectItem value="Payroll">Payroll & Statutory</SelectItem>
          <SelectItem value="Accounting">Accounting</SelectItem>
        </SelectContent>
      </Select>
      <Select onValueChange={onStatusFilter}>
        <SelectTrigger className="w-[180px]" data-testid="select-status-filter">
          <SelectValue placeholder="All Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="Not Started">Not Started</SelectItem>
          <SelectItem value="In Progress">In Progress</SelectItem>
          <SelectItem value="Waiting for Client">Waiting for Client</SelectItem>
          <SelectItem value="Under Review">Under Review</SelectItem>
          <SelectItem value="Completed">Completed</SelectItem>
          <SelectItem value="Overdue">Overdue</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
