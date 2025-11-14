import { useState } from "react";
import { DashboardStats } from "@/components/DashboardStats";
import { TasksTable } from "@/components/TasksTable";
import { ComplianceChart } from "@/components/ComplianceChart";
import { WorkloadChart } from "@/components/WorkloadChart";
import { TasksByCategoryChart } from "@/components/TasksByCategoryChart";
import { mockTasks, mockClients } from "@/lib/mockData";
import { isBefore, parseISO } from "date-fns";

export default function Dashboard() {
  // TODO: remove mock functionality
  const [tasks] = useState(mockTasks);
  const [clients] = useState(mockClients);

  const tasksWithClientNames = tasks.map((task) => ({
    ...task,
    clientName: clients.find((c) => c.id === task.clientId)?.name,
  }));

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const overdueTasks = tasks.filter(
    (t) => isBefore(parseISO(t.dueDate), new Date()) && t.status !== "Completed"
  ).length;
  const dueTodayTasks = tasks.filter(
    (t) =>
      parseISO(t.dueDate).toDateString() === new Date().toDateString() &&
      t.status !== "Completed"
  ).length;

  const complianceData = clients.map((client) => {
    const clientTasks = tasks.filter((t) => t.clientId === client.id);
    const clientCompleted = clientTasks.filter((t) => t.status === "Completed").length;
    return {
      clientName: client.name,
      completionPercentage: clientTasks.length > 0
        ? Math.round((clientCompleted / clientTasks.length) * 100)
        : 0,
      totalTasks: clientTasks.length,
      completedTasks: clientCompleted,
    };
  });

  const workloadData = [
    { userName: "Riya", activeTasks: 3, completedTasks: 5, workloadPercentage: 75 },
    { userName: "Arjun", activeTasks: 3, completedTasks: 4, workloadPercentage: 70 },
    { userName: "Meena", activeTasks: 2, completedTasks: 3, workloadPercentage: 50 },
  ];

  const categoryData = [
    { category: "GST", count: 3, color: "hsl(217, 91%, 48%)" },
    { category: "TDS", count: 1, color: "hsl(142, 76%, 36%)" },
    { category: "Income Tax", count: 1, color: "hsl(271, 91%, 48%)" },
    { category: "ROC", count: 1, color: "hsl(43, 96%, 45%)" },
    { category: "Payroll", count: 1, color: "hsl(27, 87%, 47%)" },
    { category: "Accounting", count: 1, color: "hsl(340, 82%, 52%)" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-page-title">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of compliance tasks and team performance
        </p>
      </div>

      <DashboardStats
        totalTasks={totalTasks}
        completedTasks={completedTasks}
        overdueTasks={overdueTasks}
        dueTodayTasks={dueTodayTasks}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <ComplianceChart data={complianceData} />
        <WorkloadChart data={workloadData} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TasksTable
            tasks={tasksWithClientNames.slice(0, 5)}
            onViewTask={(id) => console.log("View task", id)}
          />
        </div>
        <TasksByCategoryChart data={categoryData} />
      </div>
    </div>
  );
}
