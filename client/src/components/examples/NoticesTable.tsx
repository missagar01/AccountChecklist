import { NoticesTable } from '../NoticesTable';

export default function NoticesTableExample() {
  const notices = [
    { id: "1", title: "GST Scrutiny Notice", clientId: "1", clientName: "ABC Pvt Ltd", receivedDate: "2024-04-05", dueDate: "2024-04-20", assignedTo: "Riya", status: "In Progress", type: "GST" },
  ];

  return <NoticesTable notices={notices} onViewNotice={(id) => console.log('View notice', id)} />;
}
