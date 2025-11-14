import { useState } from "react";
import { ClientsTable } from "@/components/ClientsTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { mockClients } from "@/lib/mockData";

export default function Clients() {
  // TODO: remove mock functionality
  const [clients] = useState(mockClients);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">Clients</h1>
          <p className="text-muted-foreground">
            Manage client information and compliance status
          </p>
        </div>
        <Button data-testid="button-add-client">
          <Plus className="h-4 w-4 mr-2" />
          Add Client
        </Button>
      </div>

      <ClientsTable
        clients={clients}
        onViewClient={(id) => console.log("View client", id)}
      />
    </div>
  );
}
