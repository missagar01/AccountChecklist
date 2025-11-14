import { ClientsTable } from '../ClientsTable';

export default function ClientsTableExample() {
  const clients = [
    { id: "1", name: "ABC Pvt Ltd", type: "Private Limited", gstNumber: "27AABCU9603R1ZM", panNumber: "AABCU9603R", status: "Active" },
    { id: "2", name: "Shree Traders", type: "Partnership", gstNumber: "27AACHS9356F1ZP", panNumber: "AACHS9356F", status: "Active" },
  ];

  return <ClientsTable clients={clients} onViewClient={(id) => console.log('View client', id)} />;
}
