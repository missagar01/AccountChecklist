import { AuditWorkflowStepper } from '../AuditWorkflowStepper';

export default function AuditWorkflowStepperExample() {
  const phases = [
    { id: "1", clientId: "1", phase: "Planning", status: "Completed", startDate: "2024-03-01" },
    { id: "2", clientId: "1", phase: "PBC", status: "Completed", startDate: "2024-03-15" },
    { id: "3", clientId: "1", phase: "Execution", status: "In Progress", startDate: "2024-04-01" },
    { id: "4", clientId: "1", phase: "Review", status: "Not Started", startDate: "2024-05-01" },
    { id: "5", clientId: "1", phase: "Closure", status: "Not Started", startDate: "2024-06-01" },
  ];

  return <AuditWorkflowStepper phases={phases} clientName="ABC Pvt Ltd" />;
}
