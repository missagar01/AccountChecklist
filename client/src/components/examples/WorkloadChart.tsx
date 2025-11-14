import { WorkloadChart } from '../WorkloadChart';

export default function WorkloadChartExample() {
  const data = [
    { userName: "Riya", activeTasks: 3, completedTasks: 5, workloadPercentage: 75 },
    { userName: "Arjun", activeTasks: 2, completedTasks: 4, workloadPercentage: 60 },
  ];

  return <WorkloadChart data={data} />;
}
