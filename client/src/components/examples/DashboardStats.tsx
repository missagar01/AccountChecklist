import { DashboardStats } from '../DashboardStats';

export default function DashboardStatsExample() {
  return (
    <DashboardStats
      totalTasks={8}
      completedTasks={1}
      overdueTasks={1}
      dueTodayTasks={0}
    />
  );
}
