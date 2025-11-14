// TODO: remove mock functionality
export const mockClients = [
  { id: "1", name: "ABC Pvt Ltd", type: "Private Limited", gstNumber: "27AABCU9603R1ZM", panNumber: "AABCU9603R", status: "Active" },
  { id: "2", name: "Shree Traders", type: "Partnership", gstNumber: "27AACHS9356F1ZP", panNumber: "AACHS9356F", status: "Active" },
  { id: "3", name: "Maa Infra LLP", type: "LLP", gstNumber: "27AADFM8579A1ZK", panNumber: "AADFM8579A", status: "Active" },
  { id: "4", name: "Digital World Services", type: "Private Limited", gstNumber: "27AAJCD2345B1ZL", panNumber: "AAJCD2345B", status: "Active" },
];

export const mockTasks = [
  { id: "1", title: "GSTR-1 - April 2024", clientId: "1", module: "GST", assignedTo: "Riya", dueDate: "2024-04-11", status: "In Progress", priority: "High", description: "File GSTR-1 for April 2024" },
  { id: "2", title: "GSTR-3B - April 2024", clientId: "2", module: "GST", assignedTo: "Arjun", dueDate: "2024-04-20", status: "Pending", priority: "High", description: "File GSTR-3B for April 2024" },
  { id: "3", title: "TDS 24Q Q1", clientId: "1", module: "TDS", assignedTo: "Meena", dueDate: "2024-07-31", status: "Not Started", priority: "Medium", description: "File TDS 24Q for Q1" },
  { id: "4", title: "ITR Filing - AY 24-25", clientId: "1", module: "Income Tax", assignedTo: "Riya", dueDate: "2024-07-31", status: "Waiting for Client", priority: "High", description: "File Income Tax Return for AY 24-25" },
  { id: "5", title: "AOC-4 Filing", clientId: "1", module: "ROC", assignedTo: "Arjun", dueDate: "2024-05-30", status: "Completed", priority: "Medium", description: "File AOC-4 with ROC" },
  { id: "6", title: "GSTR-1 - March 2024", clientId: "3", module: "GST", assignedTo: "Meena", dueDate: "2024-03-11", status: "Overdue", priority: "Critical", description: "File GSTR-1 for March 2024" },
  { id: "7", title: "PF Returns - March 2024", clientId: "2", module: "Payroll", assignedTo: "Riya", dueDate: "2024-04-15", status: "In Progress", priority: "Medium", description: "File PF returns for March 2024" },
  { id: "8", title: "Books Closing - FY 23-24", clientId: "4", module: "Accounting", assignedTo: "Arjun", dueDate: "2024-05-15", status: "Under Review", priority: "High", description: "Close books for FY 23-24" },
];

export const mockNotices = [
  { id: "1", title: "GST Scrutiny Notice", clientId: "1", receivedDate: "2024-04-05", dueDate: "2024-04-20", assignedTo: "Riya", status: "In Progress", type: "GST" },
  { id: "2", title: "Income Tax Assessment", clientId: "2", receivedDate: "2024-03-15", dueDate: "2024-05-15", assignedTo: "Arjun", status: "Pending", type: "Income Tax" },
];

export const mockDocuments = [
  { id: "1", name: "GST Certificate", clientId: "1", type: "Certificate", expiryDate: null, uploadDate: "2024-01-15" },
  { id: "2", name: "PAN Card", clientId: "1", type: "Certificate", expiryDate: null, uploadDate: "2024-01-15" },
  { id: "3", name: "TAN Certificate", clientId: "1", type: "Certificate", expiryDate: null, uploadDate: "2024-01-15" },
  { id: "4", name: "Bank Statement - March 2024", clientId: "1", type: "Statement", expiryDate: null, uploadDate: "2024-04-01" },
  { id: "5", name: "DSC Certificate", clientId: "1", type: "Certificate", expiryDate: "2025-08-15", uploadDate: "2023-08-15" },
  { id: "6", name: "GST Certificate", clientId: "2", type: "Certificate", expiryDate: null, uploadDate: "2024-01-20" },
];

export const mockAuditPhases = [
  { id: "1", clientId: "1", phase: "Planning", status: "Completed", startDate: "2024-03-01" },
  { id: "2", clientId: "1", phase: "PBC", status: "Completed", startDate: "2024-03-15" },
  { id: "3", clientId: "1", phase: "Execution", status: "In Progress", startDate: "2024-04-01" },
  { id: "4", clientId: "1", phase: "Review", status: "Not Started", startDate: "2024-05-01" },
  { id: "5", clientId: "1", phase: "Closure", status: "Not Started", startDate: "2024-06-01" },
];

export const mockUsers = [
  { id: "1", username: "admin", role: "Admin" },
  { id: "2", username: "riya", role: "Manager" },
  { id: "3", username: "arjun", role: "Accountant" },
  { id: "4", username: "meena", role: "Accountant" },
];

export const getStatusIcon = (status: string) => {
  switch (status.toLowerCase()) {
    case "completed":
      return "🟩";
    case "in progress":
    case "pending":
      return "🟨";
    case "overdue":
    case "critical":
      return "🟥";
    case "waiting for client":
      return "🔵";
    case "not started":
      return "⚪";
    case "under review":
    case "pending internal review":
      return "🟣";
    case "rework required":
      return "🟠";
    default:
      return "⚪";
  }
};

export const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "completed":
      return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
    case "in progress":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
    case "pending":
      return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
    case "overdue":
    case "critical":
      return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
    case "waiting for client":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
    case "not started":
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
    case "under review":
    case "pending internal review":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
    case "rework required":
      return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
  }
};

export const getPriorityColor = (priority: string) => {
  switch (priority?.toLowerCase()) {
    case "critical":
      return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
    case "high":
      return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
    case "medium":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
    case "low":
      return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
  }
};
