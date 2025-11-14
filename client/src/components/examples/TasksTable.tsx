import { TasksTable } from '../TasksTable';

export default function TasksTableExample() {
  const tasks = [
    { id: "1", title: "GSTR-1 - April 2024", clientId: "1", clientName: "ABC Pvt Ltd", module: "GST", assignedTo: "Riya", dueDate: "2024-04-11", status: "In Progress", priority: "High", description: "" },
    { id: "2", title: "GSTR-3B - April 2024", clientId: "2", clientName: "Shree Traders", module: "GST", assignedTo: "Arjun", dueDate: "2024-04-20", status: "Pending", priority: "High", description: "" },
  ];

  return <TasksTable tasks={tasks} onViewTask={(id) => console.log('View task', id)} />;
}
