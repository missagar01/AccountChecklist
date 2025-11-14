import { useState } from "react";
import { TasksTable } from "@/components/TasksTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { mockTasks, mockClients } from "@/lib/mockData";

export default function IncomeTax() {
  // TODO: remove mock functionality
  const [tasks] = useState(mockTasks);
  const [clients] = useState(mockClients);

  const incomeTaxTasks = tasks.filter((task) => task.module === "Income Tax");
  const tasksWithClientNames = incomeTaxTasks.map((task) => ({
    ...task,
    clientName: clients.find((c) => c.id === task.clientId)?.name,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">Income Tax Module</h1>
          <p className="text-muted-foreground">
            Manage Income Tax returns and assessments
          </p>
        </div>
        <Button data-testid="button-add-income-tax-task">
          <Plus className="h-4 w-4 mr-2" />
          Add Income Tax Task
        </Button>
      </div>

      <TasksTable
        tasks={tasksWithClientNames}
        onViewTask={(id) => console.log("View Income Tax task", id)}
      />
    </div>
  );
}
