import { useState } from "react";
import { TasksTable } from "@/components/TasksTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { mockTasks, mockClients } from "@/lib/mockData";

export default function ROC() {
  // TODO: remove mock functionality
  const [tasks] = useState(mockTasks);
  const [clients] = useState(mockClients);

  const rocTasks = tasks.filter((task) => task.module === "ROC");
  const tasksWithClientNames = rocTasks.map((task) => ({
    ...task,
    clientName: clients.find((c) => c.id === task.clientId)?.name,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">ROC/MCA Module</h1>
          <p className="text-muted-foreground">
            Manage ROC filings and MCA compliance
          </p>
        </div>
        <Button data-testid="button-add-roc-task">
          <Plus className="h-4 w-4 mr-2" />
          Add ROC Task
        </Button>
      </div>

      <TasksTable
        tasks={tasksWithClientNames}
        onViewTask={(id) => console.log("View ROC task", id)}
      />
    </div>
  );
}
