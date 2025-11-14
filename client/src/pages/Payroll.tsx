import { useState } from "react";
import { TasksTable } from "@/components/TasksTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { mockTasks, mockClients } from "@/lib/mockData";

export default function Payroll() {
  // TODO: remove mock functionality
  const [tasks] = useState(mockTasks);
  const [clients] = useState(mockClients);

  const payrollTasks = tasks.filter((task) => task.module === "Payroll");
  const tasksWithClientNames = payrollTasks.map((task) => ({
    ...task,
    clientName: clients.find((c) => c.id === task.clientId)?.name,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">Payroll & Statutory</h1>
          <p className="text-muted-foreground">
            Manage payroll and statutory compliance
          </p>
        </div>
        <Button data-testid="button-add-payroll-task">
          <Plus className="h-4 w-4 mr-2" />
          Add Payroll Task
        </Button>
      </div>

      <TasksTable
        tasks={tasksWithClientNames}
        onViewTask={(id) => console.log("View Payroll task", id)}
      />
    </div>
  );
}
