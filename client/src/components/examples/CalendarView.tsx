import { CalendarView } from '../CalendarView';

export default function CalendarViewExample() {
  const tasks = [
    { id: "1", title: "GSTR-1", clientId: "1", module: "GST", assignedTo: "Riya", dueDate: "2024-04-11", status: "In Progress", priority: "High", description: "" },
    { id: "2", title: "GSTR-3B", clientId: "2", module: "GST", assignedTo: "Arjun", dueDate: "2024-04-20", status: "Pending", priority: "High", description: "" },
  ];

  return <CalendarView tasks={tasks} />;
}
