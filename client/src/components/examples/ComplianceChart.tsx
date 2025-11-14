import { ComplianceChart } from '../ComplianceChart';

export default function ComplianceChartExample() {
  const data = [
    { clientName: "ABC Pvt Ltd", completionPercentage: 60, totalTasks: 5, completedTasks: 3 },
    { clientName: "Shree Traders", completionPercentage: 40, totalTasks: 5, completedTasks: 2 },
  ];

  return <ComplianceChart data={data} />;
}
