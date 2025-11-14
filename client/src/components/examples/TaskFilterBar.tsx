import { TaskFilterBar } from '../TaskFilterBar';

export default function TaskFilterBarExample() {
  const clients = [
    { id: "1", name: "ABC Pvt Ltd" },
    { id: "2", name: "Shree Traders" },
  ];

  return (
    <TaskFilterBar
      clients={clients}
      onSearchChange={(search) => console.log('Search:', search)}
      onClientFilter={(clientId) => console.log('Client filter:', clientId)}
      onModuleFilter={(module) => console.log('Module filter:', module)}
      onStatusFilter={(status) => console.log('Status filter:', status)}
    />
  );
}
