import { useState } from "react";
import { NoticesTable } from "@/components/NoticesTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { mockNotices, mockClients } from "@/lib/mockData";

export default function Notices() {
  // TODO: remove mock functionality
  const [notices] = useState(mockNotices);
  const [clients] = useState(mockClients);

  const noticesWithClientNames = notices.map((notice) => ({
    ...notice,
    clientName: clients.find((c) => c.id === notice.clientId)?.name,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">Notices & Assessment</h1>
          <p className="text-muted-foreground">
            Track and manage government notices and assessments
          </p>
        </div>
        <Button data-testid="button-add-notice">
          <Plus className="h-4 w-4 mr-2" />
          Add Notice
        </Button>
      </div>

      <NoticesTable
        notices={noticesWithClientNames}
        onViewNotice={(id) => console.log("View notice", id)}
      />
    </div>
  );
}
