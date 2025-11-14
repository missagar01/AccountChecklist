import { useState } from "react";
import { TasksTable } from "@/components/TasksTable";
import { TaskFilterBar } from "@/components/TaskFilterBar";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { mockTasks, mockClients } from "@/lib/mockData";

export default function Tasks() {
  // TODO: remove mock functionality
  const [tasks] = useState(mockTasks);
  const [clients] = useState(mockClients);
  const [filteredTasks, setFilteredTasks] = useState(tasks);

  const tasksWithClientNames = filteredTasks.map((task) => ({
    ...task,
    clientName: clients.find((c) => c.id === task.clientId)?.name,
  }));

  const handleSearch = (search: string) => {
    console.log("Search:", search);
    const filtered = tasks.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredTasks(filtered);
  };

  const handleClientFilter = (clientId: string) => {
    console.log("Client filter:", clientId);
    if (clientId === "all") {
      setFilteredTasks(tasks);
    } else {
      const filtered = tasks.filter((task) => task.clientId === clientId);
      setFilteredTasks(filtered);
    }
  };

  const handleModuleFilter = (module: string) => {
    console.log("Module filter:", module);
    if (module === "all") {
      setFilteredTasks(tasks);
    } else {
      const filtered = tasks.filter((task) => task.module === module);
      setFilteredTasks(filtered);
    }
  };

  const handleStatusFilter = (status: string) => {
    console.log("Status filter:", status);
    if (status === "all") {
      setFilteredTasks(tasks);
    } else {
      const filtered = tasks.filter((task) => task.status === status);
      setFilteredTasks(filtered);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">Task Manager</h1>
          <p className="text-muted-foreground">
            Manage and track all compliance tasks
          </p>
        </div>
        <Button data-testid="button-add-task">
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </div>

      <TaskFilterBar
        clients={clients}
        onSearchChange={handleSearch}
        onClientFilter={handleClientFilter}
        onModuleFilter={handleModuleFilter}
        onStatusFilter={handleStatusFilter}
      />

      <TasksTable
        tasks={tasksWithClientNames}
        onViewTask={(id) => console.log("View task", id)}
      />
    </div>
  );
}
