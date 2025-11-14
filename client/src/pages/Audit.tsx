import { useState } from "react";
import { AuditWorkflowStepper } from "@/components/AuditWorkflowStepper";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockAuditPhases, mockClients } from "@/lib/mockData";

export default function Audit() {
  // TODO: remove mock functionality
  const [phases] = useState(mockAuditPhases);
  const [clients] = useState(mockClients);
  const [selectedClientId, setSelectedClientId] = useState("1");

  const selectedClient = clients.find((c) => c.id === selectedClientId);
  const clientPhases = phases.filter((p) => p.clientId === selectedClientId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">Audit Workflow</h1>
          <p className="text-muted-foreground">
            Manage audit phases from planning to closure
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">Select Client:</span>
        <Select value={selectedClientId} onValueChange={setSelectedClientId}>
          <SelectTrigger className="w-[250px]" data-testid="select-audit-client">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {clients.map((client) => (
              <SelectItem key={client.id} value={client.id}>
                {client.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedClient && (
        <AuditWorkflowStepper
          phases={clientPhases}
          clientName={selectedClient.name}
        />
      )}
    </div>
  );
}
