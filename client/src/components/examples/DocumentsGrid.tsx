import { DocumentsGrid } from '../DocumentsGrid';

export default function DocumentsGridExample() {
  const documents = [
    { id: "1", name: "GST Certificate", clientId: "1", clientName: "ABC Pvt Ltd", type: "Certificate", expiryDate: null, uploadDate: "2024-01-15" },
    { id: "5", name: "DSC Certificate", clientId: "1", clientName: "ABC Pvt Ltd", type: "Certificate", expiryDate: "2025-08-15", uploadDate: "2023-08-15" },
  ];

  return <DocumentsGrid documents={documents} onViewDocument={(id) => console.log('View document', id)} />;
}
